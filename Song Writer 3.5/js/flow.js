/* ==========================================================================
   Song Writer 3.5 — flow.js
   --------------------------------------------------------------------------
   SW.flow   Rhythm Poetry's flow, for a melody (SONG-WRITER-RHYTHM-PLAN.md
             §3–§5, phases P2–P3).

   THE IDEA. A line has two things in it that Song Writer used to weld
   together inside each column:
     TIME     where the sounds begin, how long they last, where it is
              silent — ONSETS, read from the columns, always whole beats
              of the line's grid (timing.js)
     MELODY   the line's pitches in order, each carrying its word — the
              STREAM. A syllable keeps its notes together (a melisma stays
              a melisma); a word is never moved off its pitch here.
   A rhythm tool changes the onsets and then POURS the stream into them:
   the k-th sounding onset takes the k-th item of the stream, as Rhythm
   Poetry's words pour into its notes.

   TWO SEQUENCES (2026-12-26, the user: "the pitch is like a long string of
   sequences and the rhythm is its own sequence of fast and slow moments";
   until then a rhythm tap made and deleted notes of the melody, and the
   only way to be rid of one was the Pitch page). A line is
     PITCHES  the string the Pitch page shows: one block a pitch, on its
              word or on none. A tie is one pitch; a rest is none.
     RHYTHM   the onsets the Rhythm page shows.
   and the k-th sounding onset sounds the k-th pitch. Neither page changes
   the other's sequence; the Notation page is the two together, and there
   a note is added, moved or taken away with its pitch and its time. The
   two need not be as long as each other:
     • a pitch with no onset left WAITS (`cols[].wait`): it stays on the
       Pitch page with its word, takes no time, and is neither drawn on
       the staff nor heard. The next onset made is its own. Notation and
       Rhythm say so at the line's corner (components/waiting.js)
     • an onset with no pitch left is OPEN (`cols[].open`): a beat of the
       rhythm whose pitch nobody has chosen. It sounds the pitch before
       it, is drawn grey, and is not on the Pitch page. A pitch or a word
       given to it (Notation), or a pitch added on the Pitch page, makes
       it a note like any other.

   THE STREAM (stream()). Walking the line's columns in time:
     • an ITEM — a column with a pitch (or a tie chain, the same pitches
       held on: one sound — over a bar line too, onto the word's own "-"
       syllable there), or a rest the user put a word on (the first column
       of a worded syllable): the melody's own; it flows. A waiting pitch
       is an item with no time (`wait`)
     • an OPEN onset after the last item — the rhythm's own. (One with an
       item after it is an item: the string has no holes.)
     • a GAP — a rest with no word (any other rest): the rhythm's own;
       rhythm tools make, move and remove these
   A syllable is "worded" if it has a word or a lane chord.

   THE RULES (plan §4) this file keeps:
     R1  no word and no pitch is deleted by a rhythm: every item is kept,
         waiting when it has no onset
     R2  A RHYTHM MAKES NO PITCH. The circles' gestures (Rhythm page) make
         what they show: a sounding onset past the melody's last pitch is
         an OPEN one, and tapped away it is gone. The Edit box's value
         circles and Tie make none: a note made shorter leaves silence.
         They are used on Notation, where a note never loses its time, so
         there a pitch left over waits as a beat at the line's end — a
         block, written as the beat it is — and not out of time.
         A lesson that locks the melody or the words
         (settings.can('structure')) keeps the old rule: an onset with no
         pitch is silence.
         History: 2026-10-01 a GHOST note (the pitch before, hollow and
         dashed); 2026-10-25 a TIE from the note before, which made the
         circles unanswerable; 2026-10-26 silence, which left nowhere to go
         when the words ran out; 2026-11-04 a new note on a "-", and a
         left-over pitch as a beat at the line's end — both of them notes
         the Pitch page then had to be cleared of. A song saved with ghosts
         still reads them as silence (score.js normalizeScore).
     R3  the flow stays inside the line
     R6  every tool is one changed() — one Undo step
     R8  the stream moves by identity: an item is the same column objects
         wherever it lands; nothing is matched by index
   And the CONTRACT: pour(line, onsets(line)) gives the line back exactly
   (checked in SW.flow.selfTest()).

   POUR, item by item:
     • a sounding onset takes the next item. Same length as before: its
       columns exactly as they were. A new length: written as the fewest
       values that make it (tied when it takes more than one — a sound
       stays one sound). On a BLOCK onset it becomes a block (the rhythm
       is the onset's, the pitch the item's).
     • a rest onset: the gap that was there before (same place and
       length), or a new wordless rest column on the word before it (D3) —
       at the line's start, a "-" syllable of its own.
     • a sounding onset with no item left: the open onset that was there
       (same place and length), or with opts.grow a new one (R2); past
       those, silence — a rest where something follows it, nothing at the
       line's end.
     • items with no onset left wait (opts.wait), or stand at the line's
       end as blocks (R2); one that was waiting goes on waiting.

   API
     SW.flow.stream(lineModel) · onsets(lineModel)
     SW.flow.pour(lineModel, onsets, fixed, opts)  → { model, firstCol: Map(item → n), fresh: [n] }
     SW.flow.rhythmOf(line) / restring(line, rhythm)   the Pitch page: a line's rhythm kept while its pitches change
     SW.flow.settle(line)               the two sequences put in step after any other edit
     SW.flow.soundStacks(stack)         every column of the sound a column is part of (a tie is one)
     SW.flow.pitchHeads(line)           the columns the Pitch page shows, one a pitch
     SW.flow.sounds(line)               every pitch that has a beat: its columns (a tie's, in order)
     SW.flow.waiting(line) / seatWaiting / dropWaiting   the pitches with no beat: which, give each one, delete them
     SW.flow.apply(line, onsets, focusItem, reason, fixed, opts)   pour into the page
     SW.flow.fillState() / fillBar()    the selected note to the bar line
     SW.flow.writeValue / tie / untie / restPart / insertRest   the Edit box's rhythm
                                        tools, as cell gestures (below)
     SW.flow.restAtEnd / noteOnRest     a note put in on the line's last rest
     SW.flow.rhythmAlone() / turnRest(stack, v)   a note to a rest and back where the pitches stay as they are
     SW.flow.selfTest()                 the contract, on every line on screen
   ========================================================================== */
(function () {
  'use strict';
  const SW = window.SW;
  const S = SW.state;
  const V = SW.values;
  /* a block lasts one beat: a quarter, or a dotted quarter in 6/8 9/8 12/8 */
  const blockTicks = () => SW.meters.byId(S.meter).beatTicks;

  const clone = o => JSON.parse(JSON.stringify(o));
  const isRestCol = c => c.notes.every(n => n.rest);
  const worded = sy => (sy.text && sy.text !== '-') || !!sy.chord;
  const colTicks = c => c.v ? V.byId(c.v).ticks : blockTicks();
  const meter = () => SW.meters.byId(S.meter);
  function shiftOf(lineModel) {
    const mt = meter();
    const P = lineModel.pickup && V.isValid(lineModel.pickup) ? V.byId(lineModel.pickup).ticks : 0;
    return P && P < mt.barTicks ? mt.barTicks - P : 0;
  }
  function allowed() {
    return SW.settings && SW.settings.allowedValues ? SW.settings.allowedValues() : null;
  }
  /* may a rhythm gesture make an open onset? (R2; a lesson can lock that) */
  const canGrow = () => !SW.settings || !SW.settings.can || SW.settings.can('structure');

  /* ================= THE STREAM ================= */
  /* the same sounding pitches (a tie holds only what both columns share — timing.js TIES) */
  const pitchKey = c => c.notes.filter(n => !n.rest).map(n => n.n + '|' + (n.acc || 'natural')).sort().join(',');
  const sameNotes = (a, b) => pitchKey(a) === pitchKey(b);
  function stream(lineModel) {
    const flat = [];
    (lineModel.syllables || []).forEach((sy, si) => sy.cols.forEach((c, ci) => flat.push({ c, si, ci })));
    const all = [], gaps = [];
    let t = 0;
    for (let i = 0; i < flat.length; i++) {
      const f = flat[i];
      const sy = lineModel.syllables[f.si];
      const melody = f.ci === 0 && worded(sy);             // the first column of a worded syllable
      const rest = isRestCol(f.c);
      if (f.c.wait) { all.push({ cols: [f.c], sis: [f.si], si: f.si, start: t, ticks: 0, rest, block: false, wait: true }); continue; }
      if (!melody && rest) { gaps.push({ col: f.c, si: f.si, start: t, ticks: colTicks(f.c) }); t += colTicks(f.c); continue; }
      const item = { cols: [f.c], sis: [f.si], si: f.si, start: t, rest, block: !f.c.v, open: !!f.c.open && !melody };
      let ticks = colTicks(f.c);
      // a tie chain — the same pitches held on — is one sound: inside the syllable, or onto a
      // syllable with no word (its notes past a bar line stand on a "-" there, score.js splitAtBarLines)
      const on = n => !!n && (n.si === item.sis[item.sis.length - 1] || (n.ci === 0 && !worded(lineModel.syllables[n.si])));
      while (!rest && f.c.v && item.cols[item.cols.length - 1].tie && on(flat[i + 1])
             && flat[i + 1].c.v && !flat[i + 1].c.wait && !isRestCol(flat[i + 1].c) && sameNotes(item.cols[item.cols.length - 1], flat[i + 1].c)) {
        i++;
        item.cols.push(flat[i].c);
        item.sis.push(flat[i].si);
        ticks += colTicks(flat[i].c);
      }
      item.ticks = ticks;
      all.push(item);
      t += ticks;
    }
    // open onsets are the rhythm's while no pitch follows them; one that a pitch follows has its place in the string
    let last = -1;
    all.forEach((it, i) => { if (!it.open && !it.wait) last = i; });
    const items = [], opens = [];
    all.forEach((it, i) => { if (it.open && i > last) opens.push(it); else { it.open = false; items.push(it); } });
    return { items, gaps, opens, total: t };
  }

  /* The line's time: every onset in order. { start, ticks, rest, block,
     silent (an item that is a rest), item, open (an open onset's entry) }.
     A waiting pitch has none. */
  function onsets(lineModel, st) {
    st = st || stream(lineModel);
    const out = [];
    st.items.forEach(it => { if (!it.wait) out.push({ start: it.start, ticks: it.ticks, rest: false, block: it.block, silent: it.rest, item: it }); });
    st.opens.forEach(it => out.push({ start: it.start, ticks: it.ticks, rest: false, block: it.block, silent: false, open: it }));
    st.gaps.forEach(g => out.push({ start: g.start, ticks: g.ticks, rest: true, block: !g.col.v }));
    out.sort((a, b) => a.start - b.start);
    return out;
  }

  /* ================= POUR ================= */
  const bare = c => { delete c.v; delete c.tie; return unmark(c); };
  function unmark(c) { delete c.wait; delete c.open; return c; }
  function pour(lineModel, ons, fixed, opts) {
    const o = opts || {};
    const st = stream(lineModel);
    const syls = lineModel.syllables || [];
    const mt = meter();
    // opts.unpick: the × on the pick-up's bar — the line starts on the downbeat (H8)
    const shift = o.unpick ? 0 : shiftOf(lineModel);
    const ok = allowed();
    const emitted = [];                       // { si, col }
    const firstCol = new Map();               // item → index of its first column in the line
    const fresh = [];                         // the open onsets (R2): the index of each one's first column
    let made = 0;                             // … the new ones among them, each on a "-" of its own
    let k = 0;
    let lastSi = null;                        // the syllable written into last ('lead' at the start)
    let lastPitch = null;                     // the last column with a pitch, for the rests' kept pitch
    const used = new Set();

    // R2: a sounding onset past the melody's last item is an open one when the line had it
    // or the gesture may make it (never a block, nor a word's own rest). Else it is
    // silence, and at the line's end it is not written at all: the line ends with its last
    // note, and the bar is finished with drawn rests.
    const room = st.items.length + (o.grow ? Infinity : st.opens.length);
    let sounding = 0;
    ons = ons.map(on => {
      if (on.rest) return on;
      if (sounding < st.items.length) { sounding++; return on; }
      if (sounding < room && !on.silent && (!on.block || on.open)) { sounding++; return on; }
      return Object.assign({}, on, { rest: true, over: true });
    });
    while (ons.length && ons[ons.length - 1].over) ons.pop();

    const emit = (si, col) => { emitted.push({ si, col }); lastSi = si; if (!isRestCol(col)) lastPitch = col; };
    const isNew = si => typeof si === 'string' && si !== 'lead';   // an open onset's own "-" syllable
    const rank = si => si === 'lead' ? -1 : isNew(si) ? Infinity : si;
    // may a column go back into syllable si without breaking the order of the words? (A word begins
    // with its own note: a rest put back into it before that note took the word, and left the note
    // standing after it as one more — 2026-12-26)
    const canUse = si => {
      if (si === lastSi) return true;
      if (worded(syls[si])) return false;
      if (lastSi !== null && rank(si) < rank(lastSi)) return false;
      return k >= st.items.length || st.items[k].si >= si;
    };
    const pitchSource = () => lastPitch || (st.items.find(it => !it.rest) || st.opens[0] || st.gaps[0] && { cols: [st.gaps[0].col] } || { cols: [{ notes: [{ n: 'do' }] }] }).cols[0];
    const restNotes = () => pitchSource().notes.map(n => { const m = clone(n); m.rest = true; delete m.alt; delete m.step; return m; });
    // a stretch of time written as values (tied when a sound takes more than one)
    const spelled = (on, rest) => SW.timing.spell(on.ticks, on.start + shift, mt, rest, ok);
    // reuse the rhythm's own column (a gap) that sat exactly here before
    const reuse = (list, on) => {
      const g = list.find(x => !used.has(x) && x.start === on.start && x.ticks === on.ticks && canUse(x.si));
      if (g) used.add(g);
      return g;
    };
    const home = () => lastSi === null ? 'lead' : lastSi;

    ons.forEach(on => {
      if (on.rest) {
        const g = reuse(st.gaps, on);
        if (g) { emit(g.si, g.col); return; }
        const si = home();
        if (on.block) { emit(si, { notes: restNotes() }); return; }
        spelled(on, true).forEach(id => emit(si, { v: id, notes: restNotes() }));
        return;
      }
      if (k < st.items.length) {
        const it = st.items[k++];
        firstCol.set(it, emitted.length);
        const first = it.cols[0];
        // the onset as the line had it, when another pitch was on it: this one is written the way that beat was
        // (q ⁀ e stays q ⁀ e, never a dotted quarter), so pitches moving along change nothing on the staff but the heads
        const had = on.item || on.open;
        const asWas = had && had !== it && !had.block && !had.rest && !it.rest && had.ticks === on.ticks && had.cols.every(c => c.v) ? had.cols.map(c => c.v) : null;
        if (on.block) {
          emit(it.si, bare(clone(first)));
        } else if (fixed && fixed.index === k - 1 && fixed.cols.reduce((a, c) => a + colTicks(c), 0) === on.ticks) {
          fixed.cols.forEach(c => emit(it.si, unmark(clone(c))));      // written as asked (Tie keeps its chain in view)
        } else if (!it.block && !it.wait && on.ticks === it.ticks && (!asWas || asWas.join() === it.cols.map(c => c.v).join())) {
          it.cols.forEach((c, j) => emit(it.sis[j], c.open ? unmark(clone(c)) : c));   // as it was
        } else {
          const ids = asWas || spelled(on, it.rest);
          const lastTie = !!it.cols[it.cols.length - 1].tie;
          ids.forEach((id, j) => {
            const src = it.cols[Math.min(j, it.cols.length - 1)];
            const c = unmark(clone(j < it.cols.length ? src : first));
            if (j > 0) delete c.key;                     // a key change stays on the sound's first piece (keys.js)
            c.v = id;
            if (j < ids.length - 1 && !it.rest) c.tie = true; else if (lastTie && !it.rest) c.tie = true; else delete c.tie;
            emit(it.si, c);
          });
        }
        return;
      }
      // R2: past the melody, an open onset — the one that was there, or a new one:
      // the pitch before it, on a "-" of its own
      fresh.push(emitted.length);
      const was = reuse(st.opens, on);
      if (was && was.block === !!on.block) { was.cols.forEach((c, j) => emit(was.sis[j], c)); return; }
      const src = pitchSource().notes;
      const sounds = src.filter(n => !n.rest);
      const notes = (sounds.length ? sounds : src).map(n => { const m = clone(n); delete m.rest; return m; });
      // a tie left on the note before would swallow its attack: the same pitch
      const end = emitted[emitted.length - 1];
      if (end && end.col.tie) {
        const c = Object.assign({}, end.col);
        delete c.tie;
        emitted[emitted.length - 1] = { si: end.si, col: c };
      }
      const si = 'new' + made++;
      if (fixed && fixed.index === k + fresh.length - 1 && fixed.cols.reduce((a, c) => a + colTicks(c), 0) === on.ticks) {
        fixed.cols.forEach(c => emit(si, Object.assign(clone(c), { open: true })));    // (Tie on an open one)
        return;
      }
      const ids = on.block ? [null] : spelled(on, false);
      ids.forEach((id, j) => {
        const c = { notes: clone(notes), open: true };
        if (id) c.v = id;
        if (j < ids.length - 1) c.tie = true;
        emit(si, c);
      });
    });
    // the melody outran the onsets: what is left waits out of time, or stands at the end as beats (R2)
    while (k < st.items.length) {
      const it = st.items[k++];
      firstCol.set(it, emitted.length);
      const c = bare(clone(it.cols[0]));
      if (it.wait || o.wait) c.wait = true;
      emit(it.si, c);
    }

    // the syllables again, in order, each with its new columns
    const out = [];
    let cur = null, curSi = undefined;
    emitted.forEach(({ si, col }) => {
      if (si !== curSi) {
        cur = (si === 'lead' || isNew(si)) ? { text: '-', cols: [] } : Object.assign({}, syls[si], { cols: [] });
        out.push(cur);
        curSi = si;
      }
      cur.cols.push(col);
    });
    const model = Object.assign({}, lineModel, { syllables: out });
    if (o.unpick) delete model.pickup;
    return { model, firstCol, fresh, stream: st };
  }

  /* ================= INTO THE PAGE ================= */
  const lineEl = stack => stack && stack.closest('.notation-line');
  function stacksOf(line) { return Array.from(line.querySelectorAll('.harmony-stack')); }

  const allLines = () => Array.from(document.querySelectorAll('#score .notation-line'));
  const lineIndexOf = line => allLines().indexOf(line);
  const lineAt = i => (i >= 0 ? allLines()[i] : null) || null;
  /* where a column object sits among the line's columns (-1: not there) */
  function flatIndex(model, col) {
    let n = 0, at = -1;
    model.syllables.forEach(sy => sy.cols.forEach(c => { if (c === col) at = n; n++; }));
    return at;
  }
  /* Pour new onsets into a line on the page, put the selection on the
     item asked for (or where it was), and make it one edit. `fixed`
     ({ index, cols }): that item's columns written as given when its
     onset is as long as they are. `opts`: pour's. A focusIndex past the
     stream means the open onsets, in order. */
  let emptied = false;                        // the last apply would have left its line empty, so did nothing
  function apply(line, ons, focusIndex, reason, fixed, opts) {
    const model = SW.score.readLine(line);
    const res = pour(model, ons, fixed, opts);
    // a line is never poured empty (× on its only bar, bug report 1f): all its pitches would
    // wait, with nothing to show or tap — deleting a line is the Edit box's
    const timed = m => m.syllables.some(sy => sy.cols.some(c => !c.wait));
    emptied = !timed(res.model) && timed(model);
    if (emptied) return false;
    const before = JSON.stringify([model.syllables, model.pickup || null]);
    const after = JSON.stringify([res.model.syllables, res.model.pickup || null]);
    if (before === after) return false;
    SW.score.replaceLine(line, res.model);
    const items = res.stream.items;
    const f = focusIndex || 0;
    let n = 0;
    if (f >= items.length && res.fresh.length) n = res.fresh[Math.min(f - items.length, res.fresh.length - 1)];
    else {
      // (an item that went — R2 — leaves the selection on the nearest one before it)
      for (let j = Math.max(0, Math.min(items.length - 1, f)); j >= 0; j--) {
        if (res.firstCol.has(items[j])) { n = res.firstCol.get(items[j]); break; }
      }
    }
    const stack = stacksOf(line)[n] || stacksOf(line)[0];
    const note = stack && stack.querySelector('.note');
    if (note) SW.score.setNoteAsActive(note, false);
    SW.score.changed(reason || 'rhythm');
    return true;
  }

  /* ================= THE EDIT BOX, THE CIRCLES' WAY (2026-10-26) =================
     The value circles, Dotted, Tie, Rest and Fill bar used to rewrite one
     column and slide every column after it — an eighth taken off a note
     put every later note on the off-beat and tied it over every bar line
     (the user: "it can destroy a simple song so quick"; a half note made
     here moved bar 2's eighths, made with the circles it did not). Now
     they are gestures on the line's cells, as the circles are: the column
     takes its length from where it starts and the grid of onsets after it
     STAYS — what it covers is absorbed, what it cuts into starts anew
     where it ends — and the melody pours (words and pitches move; the
     rhythm of the later beats does not; past the melody, R2).
       setLength(stack, ticks, block)  the column lasts `ticks` (a block: the beat)
       writeValue(stack, v)            the column's value (null: a block)
       tie(stack)                      the note goes on an eighth, written as a tie
       untie(stack)                    the held part after the column goes quiet (⛓ apart)
       insertRest(stack, v)            a rest that long right after the column
       fillBar()                       the selected note to the bar line
     One changed() each; the selection stays on the note (on the rest, for
     insertRest). Inside a tie chain a column's OWN piece is what changes. */
  function cellEdit(stack) {
    const line = lineEl(stack);
    if (!line) return null;
    const model = SW.score.readLine(line);
    const n = stacksOf(line).indexOf(stack);
    const at = n >= 0 ? flatAt(model, n) : null;
    if (!at) return null;
    const col = model.syllables[at.si].cols[at.ci];
    if (col.wait) return null;                              // no beat yet: nothing here to shape
    const cs = cellsOf(model);
    const sounds = cs.st.items.concat(cs.st.opens);         // an open onset is shaped as any note is
    const item = sounds.find(x => x.cols.indexOf(col) !== -1) || null;
    const gap = item ? null : cs.st.gaps.find(g => g.col === col) || null;
    if (!item && !gap) return null;
    let start = item ? item.start : gap.start;
    if (item) for (const c of item.cols) { if (c === col) break; start += colTicks(c); }
    return { line, model, cells: cs.cells.slice(), item, gap, n, col, st: cs.st, shift: cs.shift,
             s: start / CELL, own: colTicks(col) / CELL, chained: !!(item && item.cols[0] !== col),
             index: item ? sounds.indexOf(item) : -1 };
  }
  /* cells [s, s+len) become one span of `kind` ('sound' | 'block' | 'rest' |
     'silent'; `chained`: it carries the sound before it on); at s+len what
     it cut into starts anew */
  function lay(cells, s, len, kind, chained, base) {
    while (cells.length < s + len) cells.push({ t: 'fill' });
    for (let i = s; i < s + len; i++) {
      const first = i === s && !chained;
      const t = kind === 'sound' ? (first ? 'on' : 'hold') : kind === 'block' ? (first ? 'bon' : 'bhold') : (first ? 'reston' : 'rest');
      cells[i] = { t, on: base.on, item: kind === 'rest' ? null : base.item, silent: kind === 'silent' };
    }
    const e = s + len;
    if (e < cells.length) {
      const t = cells[e].t;
      if (t === 'hold') setT(cells, e, 'on');
      else if (t === 'bhold') setT(cells, e, 'bon');
      else if (t === 'rest') setT(cells, e, 'reston');
    }
    return cells;
  }
  function pourEdit(ed, cells, reason, fixed, keepTail) {
    const ons = onsetsFromCells(cells, keepTail ? null : { bar: meter().barTicks, shift: ed.shift });
    const focus = ed.index >= 0 ? ed.index : Math.max(0, ed.st.items.filter(it => it.start < ed.s * CELL).length - 1);
    // on the Rhythm page the rhythm is all that changes: a pitch left over waits. On Notation a note
    // never loses its time: it goes on as a beat at the line's end (R2)
    return apply(ed.line, ons, focus, reason || 'value', fixed, { wait: document.body.classList.contains('page-rhythm') });
  }
  function selectAt(line, n) {
    const st = stacksOf(line)[n];
    const note = st && st.querySelector('.note');
    if (note) SW.score.setNoteAsActive(note, false);
  }
  function setLength(stack, ticks, block, reason) {
    const ed = cellEdit(stack);
    if (!ed) return false;
    if (block && ed.item && ed.item.open) return false;                          // an open onset is a rhythm or nothing
    const len = (block ? blockTicks() : ticks) / CELL;
    if (len === ed.own && !!block === !ed.col.v) return false;               // as it is
    const kind = ed.gap ? 'rest' : ed.item.rest ? 'silent' : block ? 'block' : 'sound';
    const cells = lay(ed.cells, ed.s, len, kind, ed.chained, ed.cells[ed.s]);
    if (!pourEdit(ed, cells, reason)) return false;
    if (ed.gap) selectAt(ed.line, ed.n);                                      // the rest written, not the note before it
    return true;
  }
  function writeValue(stack, v) {
    const block = !v || !V.isValid(v);
    return setLength(stack, block ? 0 : V.byId(v).ticks, block, 'value');
  }
  /* the note goes on for an eighth (or the nearest length Layout settings
     offer), written as a tie: its chain, the last column tied into a new one */
  function tie(stack) {
    const ed = cellEdit(stack);
    if (!ed || !ed.item || ed.item.rest || ed.item.block) return false;
    const vals = allowed() || V.LIST.map(x => x.id);
    const id = vals.indexOf('e') !== -1 ? 'e'
      : vals.slice().sort((a, b) => Math.abs(V.byId(a).ticks - 12) - Math.abs(V.byId(b).ticks - 12))[0];
    if (!id) return false;
    const endCell = (ed.item.start + ed.item.ticks) / CELL;
    const cells = lay(ed.cells, endCell, V.byId(id).ticks / CELL, 'sound', true, ed.cells[ed.s]);
    const cols = ed.item.cols.map(c => clone(c));
    cols[cols.length - 1].tie = true;
    cols.push({ v: id, notes: clone(cols[cols.length - 1].notes) });
    return pourEdit(ed, cells, 'tie', { index: ed.index, cols });
  }
  /* the held part after this column goes quiet — as ⛓ parts two beats */
  function untie(stack) {
    const ed = cellEdit(stack);
    if (!ed || !ed.item) return false;
    const e = ed.s + ed.own, end = (ed.item.start + ed.item.ticks) / CELL;
    if (e >= end) return false;
    const cells = ed.cells;
    for (let i = e; i < end; i++) cells[i] = { t: i === e ? 'reston' : 'rest', on: cells[i].on, item: null, silent: false };
    return pourEdit(ed, cells, 'tie');
  }
  /* One part of a tied note goes quiet (the lit value circle on it): its
     first part, and the note starts that much later; a held part, and the
     note ends there. Either way it is still one pitch. */
  function restPart(stack) {
    const ed = cellEdit(stack);
    if (!ed || !ed.item || ed.item.cols.length < 2) return false;
    const end = (ed.item.start + ed.item.ticks) / CELL;
    const cells = lay(ed.cells, ed.s, ed.chained ? end - ed.s : ed.own, 'rest', false, ed.cells[ed.s]);
    return pourEdit(ed, cells, 'rest');
  }
  /* a rest `v` long right after the column: what it cuts into starts anew
     after it (kept even at the line's end — the user asked for it) */
  function insertRest(stack, v) {
    const ed = cellEdit(stack);
    if (!ed || !V.isValid(v)) return false;
    const cells = lay(ed.cells, ed.s + ed.own, V.byId(v).ticks / CELL, 'rest', false, ed.cells[ed.s]);
    if (!pourEdit(ed, cells, 'rest', null, true)) return false;
    selectAt(ed.line, ed.n + 1);
    return true;
  }

  /* THE RHYTHM ALONE (2026-12-26, found checking the student versions). The lit
     value makes a note a rest and a rest a note, and that wrote the column
     itself: a pitch went quiet, or the one a rest remembers sounded as one
     more. On Notation, which changes both sequences, that is right. Where
     only the rhythm may change — the Rhythm page, or a lesson that keeps the
     pitches — it is a beat taken or given, as the circles do it: a note goes
     quiet and its pitch moves on to the next beat (one left over waits, or on
     Notation stands at the line's end); a silence takes the next pitch, or is
     an open beat past the last (R2).
     → true: done; false: nothing could change; null: not for this (a word's
     own rest, a pitch with no beat: the caller goes on as before). */
  const rhythmAlone = () => document.body.classList.contains('page-rhythm') || !!(SW.settings && SW.settings.can && !SW.settings.can('pitch'));
  function turnRest(stack, v) {
    const ed = cellEdit(stack);
    if (!ed || (ed.item && ed.item.rest)) return null;
    if (ed.item) {
      if (!pourEdit(ed, lay(ed.cells, ed.s, ed.own, 'rest', false, ed.cells[ed.s]), 'rest', null, true)) return false;
      selectAt(ed.line, ed.n);                                                // the rest it left, not the note that moved on
      return true;
    }
    const len = v && V.isValid(v) ? V.byId(v).ticks / CELL : ed.own;
    const ons = onsetsFromCells(lay(ed.cells, ed.s, len, 'sound', false, ed.cells[ed.s]), { bar: meter().barTicks, shift: ed.shift });
    const k = ons.filter(o => !o.rest && o.start < ed.s * CELL).length;
    return apply(ed.line, ons, k, v ? 'value' : 'rest', null, { grow: canGrow(), wait: document.body.classList.contains('page-rhythm') });
  }

  /* ================= A NOTE ON THE LAST REST (2026-11-04) =================
     A rest with no note after it in its line is room the song has not
     used yet, not a rest anyone is keeping: a note can go in right there
     — a value circle, the lit circle, a letter key, the keyboard, ↑ ↓, or
     the + (rhythm-panel.js, score.js). The rest becomes a note on a "-"
     syllable of its own (so a word can land on it), at the pitch the rest
     kept, as long as `v` (its own length when none is given; a rest that
     was longer leaves the time after it silent again, a shorter one takes
     what it needs from the silence after it). Nothing before it moves:
     no word is poured, as the note is the stream's new last item. One
     changed(). A rest with music after it is a different thing (it holds
     the notes after it apart): restAtEnd is false, and these leave it to
     the caller. */
  function restAtEnd(stack) {
    if (!S.editing || !canGrow()) return false;
    const ed = cellEdit(stack);
    return !!(ed && ed.gap && !ed.st.items.concat(ed.st.opens).some(it => !it.wait && it.start > ed.gap.start));
  }
  function noteOnRest(stack, v, reason) {
    if (!restAtEnd(stack)) return false;
    const line = lineEl(stack);
    const model = SW.score.readLine(line);
    const at = flatAt(model, stacksOf(line).indexOf(stack));
    if (!at) return false;
    const sy = model.syllables[at.si];
    const col = sy.cols[at.ci];
    col.notes.forEach(n => { delete n.rest; });
    // a new attack: no tie runs into it
    const flat = [].concat(...model.syllables.map(y => y.cols));
    const prev = flat[flat.indexOf(col) - 1];
    if (prev) delete prev.tie;
    if (at.ci > 0) {
      const own = { text: '-', cols: sy.cols.splice(at.ci) };
      if (sy.hy) own.hy = true;                      // inside a word it is a syllable of that word, as + is
      model.syllables.splice(at.si + 1, 0, own);
    }
    const cs = cellsOf(model);
    const cells = cs.cells.slice();
    const item = cs.st.items.find(it => it.cols[0] === col);
    if (!item) return false;
    if (v && V.isValid(v)) {
      const s = item.start / CELL;
      lay(cells, s, V.byId(v).ticks / CELL, 'sound', false, cells[s]);
    }
    const res = pour(model, onsetsFromCells(cells, { bar: meter().barTicks, shift: cs.shift }));
    SW.score.replaceLine(line, res.model);
    const poured = res.stream.items.find(it => it.cols[0] === col);
    const now = stacksOf(line)[poured && res.firstCol.has(poured) ? res.firstCol.get(poured) : 0];
    const note = now && now.querySelector('.note');
    if (note) SW.score.setNoteAsActive(note, false);
    SW.score.changed(reason || 'value');
    return true;
  }

  /* ================= FILL BAR =================
     The selected note runs on to the bar line after the beat it starts
     on: longer when the bar has room left, shorter when it crosses the
     line — the later beats stay where they are (above). */
  function selected() {
    const note = SW.score.getActiveNote();
    const stack = note && note.closest('.harmony-stack');
    const line = lineEl(stack);
    return line ? { note, stack, line } : null;
  }
  function fillState() {
    const sel = selected();
    if (!sel || !S.editing) return { can: false, why: 'none' };
    const ed = cellEdit(sel.stack);
    if (!ed || !ed.item) return { can: false, why: 'rhythm' };
    const mt = meter();
    const pos = ed.s * CELL + ed.shift;
    const end = (Math.floor(pos / mt.barTicks) + 1) * mt.barTicks - ed.shift;
    const ticks = end - ed.s * CELL;
    if (ed.item.block) return { can: true, ticks, why: 'block' };
    if (ticks === ed.own * CELL) return { can: false, why: 'fits', ticks };
    return { can: true, ticks, why: ticks > ed.own * CELL ? 'grow' : 'shrink' };
  }
  function fillBar() {
    if (!S.editing || !SW.settings.can('values')) return false;
    const fs = fillState();
    if (!fs.can) {
      if (fs.why === 'fits') SW.ui.toast('This note already ends on the bar line');
      return false;
    }
    const sel = selected();
    return setLength(sel.stack, fs.ticks, false, 'value');
  }

  /* TAP IT IN (P3, 2026-10-01) — Play the line in the rhythm in your head, one
     press per note — lost its button on 2026-10-26 and nothing called it
     after; its engine (flow.tap, onsetsFromTake) was taken out on 2026-11-22
     (bug report L17: dead, and every note landed one tap late). */

  /* ================= CELLS (the beat strip, P4) =================
     A line's time in sixteenths (6 ticks): each cell is one of
       on / hold        a sound starts here / goes on
       bon / bhold      a block (one beat, rhythm undecided) starts / goes on
       reston / rest    a silence starts here / goes on
       fill             after the line's music, to the end of its bar
     A rest the user put a WORD on (a silent item) is rest cells too
     (`silent`, carrying its item): it looks and reads as the silence it
     is, and its word sits under it; the page makes it a note again when
     its first cell is tapped (score.js unrestColumn), as a rest cannot
     be poured into.
     Every gesture is TIME-ALIGNED: it changes only the cells of its own
     beat (or the two beats it joins), so the rest of the line keeps its
     rhythm; then the melody is poured into the new onsets (Rhythm
     Poetry's EASY path — not its +/− stream shift, which moved every
     later beat). */
  const CELL = 6;
  function cellsOf(lineModel) {
    const st = stream(lineModel);
    const ons = onsets(lineModel, st);
    const mt = meter();
    const shift = shiftOf(lineModel);
    const total = ons.reduce((a, o) => Math.max(a, o.start + o.ticks), 0);
    const end = total + (((-(total + shift)) % mt.barTicks) + mt.barTicks) % mt.barTicks;
    const cells = [];
    for (let i = 0; i < end / CELL; i++) cells.push({ t: 'fill' });
    ons.forEach(o => {
      const a = o.start / CELL, m = o.ticks / CELL;
      for (let i = 0; i < m; i++) {
        const t = (o.rest || o.silent) ? (i ? 'rest' : 'reston') : o.block ? (i ? 'bhold' : 'bon') : (i ? 'hold' : 'on');
        cells[a + i] = { t, on: o, silent: !!o.silent, item: o.item || null, open: !!o.open };
      }
    });
    return { cells, ons, st, total, end, shift, mt };
  }
  const START = { on: 1, bon: 1, reston: 1 };
  const SOUND = { on: 1, hold: 1 };
  /* Cells → onsets. Silence runs together (two rest cells that each
     began are one rest — print spells it); a worded rest's cells are its
     own onset (silent, not a rest: its item is poured into it). With
     `opts` { bar, shift } (ticks), the silence after the line's last
     sound inside that sound's bar is not written — the line ends with
     its last note (R2) and the staff finishes the bar; whole bars of
     silence after it stay (an empty bar put in with +), and so does a
     rest the line already had there, as it was (a Rest put in at the
     line's end — the next tap used to drop it).
     A WORD'S OWN REST is one onset, from where it begins (bug report H7):
     once a note, a value or a bar line has cut into it, what is left of
     it is plain silence — as a second onset of its own it took the next
     word, and every later word slid. */
  function onsetsFromCells(cells, opts) {
    let last = cells.length - 1;
    while (last >= 0 && cells[last].t === 'fill') last--;
    const out = [];
    let cur = null;
    const seen = new Set();                    // the words' rests that have their onset
    for (let i = 0; i <= last; i++) {
      const c = cells[i];
      const t = c.t;
      let kind = (t === 'on' || t === 'hold') ? 'sound' : (t === 'bon' || t === 'bhold') ? 'block' : (c.silent && t !== 'fill') ? 'silent' : 'rest';
      const sameRest = kind === 'silent' && !!cur && cur.kind === 'silent' && cur.item === c.item;
      if (kind === 'silent' && seen.has(c.item) && !(sameRest && !START[t])) kind = 'rest';
      const starts = (START[t] || (kind === 'silent' && !sameRest)) && !(kind === 'rest' && cur && cur.kind === 'rest');
      const fits = cur && !starts && cur.kind === kind && !(kind === 'block' && cur.ticks >= blockTicks());
      if (fits) { cur.ticks += CELL; continue; }
      cur = { start: i * CELL, ticks: CELL, rest: kind === 'rest', block: kind === 'block', kind };
      if (kind === 'silent') { cur.silent = true; cur.item = c.item; seen.add(c.item); cur.blockItem = !!(c.on && c.on.block); }
      out.push(cur);
    }
    out.forEach(o => {
      // a block is a beat: a cut one is written as what is left of it
      if (o.block && o.ticks !== blockTicks()) o.block = false;
      if (o.silent && o.blockItem && o.ticks === blockTicks()) o.block = true;
      delete o.kind; delete o.blockItem; delete o.item;
    });
    if (opts && opts.bar) {
      let L = -1;
      out.forEach((o, i) => { if (!o.rest) L = i; });
      // a rest made only of the line's own rest columns, each whole (cellsOf's gaps): kept
      const own = o => {
        for (let t = o.start; t < o.start + o.ticks; t += CELL) {
          const c = cells[t / CELL];
          if (!(c && c.on && c.on.rest && c.on.start >= o.start && c.on.start + c.on.ticks <= o.start + o.ticks)) return false;
        }
        return true;
      };
      if (L >= 0) {
        const end = out[L].start + out[L].ticks;
        const shift = opts.shift || 0;
        const barEnd = Math.ceil((end + shift) / opts.bar) * opts.bar - shift;
        for (let i = out.length - 1; i > L; i--) {
          const o = out[i];
          if (o.start >= barEnd || own(o)) continue;
          if (o.start + o.ticks <= barEnd) out.splice(i, 1);
          else { o.ticks -= barEnd - o.start; o.start = barEnd; }
        }
      }
    }
    return out;
  }
  /* Does a note of the melody start at cell i or after it — is there a
     pitch left for a note started at i? (R2: when not, a tap on silence
     makes an open onset; where a lesson locks the notes it cannot start
     one — unless a pitch is waiting for it: tapSlot's `spare`.) */
  function noteLeft(cells, i) {
    return cells.some((c, j) => j >= i && c.item && c.on && c.on.start === j * CELL);
  }
  /* a block under cell i becomes a written quarter (so a tap can cut it) */
  function writeBlockAt(cells, i) {
    if (cells[i].t !== 'bon' && cells[i].t !== 'bhold') return;
    let a = i;
    while (a > 0 && cells[a].t === 'bhold') a--;
    cells[a] = Object.assign({}, cells[a], { t: 'on' });
    for (let j = a + 1; j < cells.length && cells[j].t === 'bhold'; j++) cells[j] = Object.assign({}, cells[j], { t: 'hold' });
  }
  const setT = (cells, i, t) => { cells[i] = Object.assign({}, cells[i], { t }); };

  /* A dot tapped: cells [i, i+span) are the slot, inside the beat [b0, b1).
     `spare`: how many pitches of the line wait for a beat. */
  function tapSlot(cells, i, span, b0, b1, spare) {
    cells = cells.slice();
    // a slot past the line's own bars (a bar the song's other parts make it run on to, or an
    // empty line) is the silence after its end: it threw here (bug report M2, 1f)
    while (cells.length < Math.max(i + 1, b1)) cells.push({ t: 'fill' });
    const wasBlock = cells[i].t === 'bon' || cells[i].t === 'bhold';
    writeBlockAt(cells, i);
    if (wasBlock && i === b0) return cells;                      // the block is written as it was: a quarter
    const t = cells[i].t;
    const prevSound = i > b0 && SOUND[cells[i - 1].t];
    if (t === 'on') {
      // off: the note before holds on (inside the beat), else a silence
      if (prevSound) setT(cells, i, 'hold');
      else {
        setT(cells, i, 'reston');
        for (let j = i + 1; j < cells.length && cells[j].t === 'hold'; j++) setT(cells, j, 'rest');
      }
    } else if (t === 'hold') {
      setT(cells, i, 'on');                                       // a new note: the next pitch comes in
    } else if (!canGrow() && !spare && !noteLeft(cells, i)) {
      // a lesson that locks the notes: past the melody's last note no note
      // can start (R2). Right after that note, the time is the note's: it
      // goes on through the slot to the end of its beat (the user,
      // 2026-10-25). Elsewhere nothing changes, and the page says why.
      if (!(i > 0 && SOUND[cells[i - 1].t])) return cells;
      let j = i;
      for (; j < b1 && (cells[j].t === 'rest' || cells[j].t === 'reston' || cells[j].t === 'fill'); j++) setT(cells, j, 'hold');
      if (j < cells.length && cells[j].t === 'rest') setT(cells, j, 'reston');
      return cells;
    } else {
      // a silence (or the end of the line) becomes a note, held to its beat's end
      setT(cells, i, 'on');
      let j = i + 1;
      for (; j < b1 && (cells[j].t === 'rest' || cells[j].t === 'fill'); j++) setT(cells, j, 'hold');
      if (j < cells.length && cells[j].t === 'rest') setT(cells, j, 'reston');
      // a silence that had begun before it keeps its own start
    }
    for (let j = i + 1; j < i + span && j < b1; j++) {
      // a slot is one dot: anything finer inside it follows the dot
      if (cells[j].t === 'on' && cells[i].t !== 'reston') setT(cells, j, 'hold');
    }
    return cells;
  }
  /* Is the sound at the end of beat [b0,b1) carried over into the next? */
  function joined(cells, b1) {
    return b1 < cells.length && cells[b1].t === 'hold';
  }
  function canJoin(cells, b1) {
    return b1 > 0 && b1 < cells.length && (SOUND[cells[b1 - 1].t] || cells[b1 - 1].t === 'bon' || cells[b1 - 1].t === 'bhold');
  }
  function toggleJoin(cells, b1, b2) {
    cells = cells.slice();
    if (joined(cells, b1)) {
      // apart: what was carried over becomes a silence
      setT(cells, b1, 'reston');
      for (let j = b1 + 1; j < cells.length && cells[j].t === 'hold'; j++) setT(cells, j, 'rest');
      return cells;
    }
    if (!canJoin(cells, b1)) return cells;
    writeBlockAt(cells, b1 - 1);
    writeBlockAt(cells, b1);
    // together: the sound goes on through the next beat's opening (a note
    // there is taken in — its pitch moves on to the next note — and a
    // silence there is filled)
    setT(cells, b1, 'hold');
    for (let j = b1 + 1; j < b2 && (cells[j].t === 'rest' || cells[j].t === 'fill'); j++) setT(cells, j, 'hold');
    return cells;
  }
  /* − on a beat: every sixteenth boundary moves onto the eighth before it */
  function coarsen(cells, b0, b1) {
    cells = cells.slice();
    for (let o = b0 + 1; o < b1; o += 2) {
      const e = o - 1;
      if (!cells[o] || !cells[e]) continue;                  // past the line's cells (or before a pick-up)
      const t = cells[o].t;
      if (t !== 'on' && t !== 'reston') continue;
      if (START[cells[e].t]) setT(cells, o, SOUND[cells[e].t] || cells[e].t === 'bon' ? 'hold' : 'rest');
      else { setT(cells, e, t); setT(cells, o, t === 'on' ? 'hold' : 'rest'); }
    }
    return cells;
  }
  function needsSixteenths(cells, b0, b1) {
    for (let o = b0 + 1; o < b1; o += 2) if (cells[o] && START[cells[o].t]) return true;
    return false;
  }
  /* EASY: a whole rhythm written over beats [b0, b0 + n·beat): `pattern`
     a string of X (a note starts), O (held) and R (silent), one per
     cell; or a rest of the same length when `rest` */
  function writePattern(cells, b0, pattern, rest) {
    cells = cells.slice();
    while (cells.length < b0 + pattern.length) cells.push({ t: 'fill' });
    for (let j = 0; j < pattern.length; j++) {
      const c = b0 + j;
      writeBlockAt(cells, c);
      const ch = rest ? 'R' : pattern[j];
      const restStarts = j === 0 || (rest ? false : pattern[j - 1] !== 'R');
      setT(cells, c, ch === 'X' ? 'on' : ch === 'O' ? 'hold' : restStarts ? 'reston' : 'rest');
    }
    // what comes after: a sound that was held into it from before is cut off cleanly
    const after = b0 + pattern.length;
    if (after < cells.length && cells[after].t === 'hold') setT(cells, after, 'on');
    if (after < cells.length && cells[after].t === 'rest') setT(cells, after, 'reston');
    if (after < cells.length && cells[after].t === 'bhold') writeBlockAt(cells, after);
    return cells;
  }
  /* A CIRCLE TAPPED TWICE GIVES THE LINE BACK (bug report 1e). The pitches
     are safe whatever is tapped (they wait), but the pour is not always its
     own way back for the rhythm: a half note tapped off and on again comes
     back a beat long. So the page remembers the line as it was before each
     gesture, for as long as nothing else has changed it: a gesture that
     brings the circles back to just what they showed before the last one
     brings that line back whole (and the one before that, gesture by
     gesture). The circles are compared as the page shows them — orange,
     yellow, grey, a word's rest's ring, up to the last that is not the
     bar's filler after the line — so a rest that began anew still counts as
     the same, and a bar put in with + does not. (Until 2026-12-26 the
     pitches a tap left over stood at the line's end as beats, and a second
     memory here gave them their time back: THE WAITING NOTES.) */
  let back = [];                              // the way back for one line: [{ line, model, before, after, key }]
  const lineKey = model => JSON.stringify(model.syllables);
  function shownKey(cells) {
    let end = cells.length;
    while (end > 0 && cells[end - 1].t === 'fill') end--;
    return cells.slice(0, end).map((c, i) => (c.t === 'on' || c.t === 'bon') ? 'O' : (c.t === 'hold' || c.t === 'bhold') ? 'y'
      : (c.silent && c.item && c.on && c.on.start === i * CELL) ? 's' : '.').join('');
  }
  function tapBack(line, model0, cells, focus) {
    const top = back[back.length - 1];
    // another line, or this one changed some other way since: the way back is gone
    if (top && (top.line !== line || top.key !== lineKey(model0) || top.after !== shownKey(cellsOf(model0).cells))) back = [];
    const b = back[back.length - 1];
    if (!b || b.before !== shownKey(cells)) return false;
    back.pop();
    SW.score.replaceLine(line, clone(b.model));
    // the selection on the note at the tapped cell (or the one sounding there)
    const items = stream(b.model).items.filter(it => !it.wait && it.start <= (focus || 0) * CELL);
    const it = items[items.length - 1] || stream(b.model).items[0];
    selectAt(line, it ? Math.max(0, flatIndex(b.model, it.cols[0])) : 0);
    SW.score.changed('rhythm');
    return true;
  }
  /* Pour cells into a line on the page; the selection goes to the note
     that now starts at cell `focus` (or the one sounding there). The
     rhythm becomes what the cells show and the pitches stay as they are:
     one left over waits, an onset past them is open (R1, R2). opts.unpick
     (the × on a pick-up's bar, bug report H8): the line's pick-up goes
     too, so it starts on the downbeat and its beats stay on the beat. */
  function applyCells(line, cells, focus, opts) {
    const model0 = SW.score.readLine(line);
    const unpick = !!(opts && opts.unpick);
    if (!unpick && tapBack(line, model0, cells, focus)) return true;
    const ons = onsetsFromCells(cells, { bar: meter().barTicks, shift: unpick ? 0 : shiftOf(model0) });
    let k = 0;
    for (const o of ons) {
      if (o.start >= (focus || 0) * CELL) break;
      if (!o.rest) k++;
    }
    const at = ons.find(o => o.start === (focus || 0) * CELL);
    if (!(at && !at.rest)) k = Math.max(0, k - 1);
    const did = apply(line, ons, k, 'rhythm', null, { grow: canGrow(), wait: true, unpick });
    if (did) {
      if (unpick) back = [];
      else {
        const now = SW.score.readLine(line);
        back.push({ line, model: model0, before: shownKey(cellsOf(model0).cells), after: shownKey(cellsOf(now).cells), key: lineKey(now) });
        if (back.length > 32) back.shift();
      }
    }
    return did;
  }
  /* the page's column (harmony-stack) for a column object of `model`, the
     model the line was last read as */
  function stackAt(line, model, col) {
    const n = flatIndex(model, col);
    return n >= 0 ? stacksOf(line)[n] || null : null;
  }

  /* ================= THE STRING OF PITCHES (2026-12-26) =================
     What the Pitch page and the note tools ask of a line, with no word
     about time (the head of this file, TWO SEQUENCES). */
  const colsOf = model => [].concat(...model.syllables.map(sy => sy.cols));
  /* a line drawn from what a pour made of it, the selection on the same note */
  function redraw(line, model, res) {
    if (JSON.stringify(res.model.syllables) === JSON.stringify(model.syllables)) return false;
    const stacks = stacksOf(line);
    const sel = document.querySelector('#score .note.selected-note');
    const n = sel ? stacks.indexOf(sel.closest('.harmony-stack')) : -1;
    const which = n >= 0 ? Array.from(stacks[n].querySelectorAll('.note')).indexOf(sel) : 0;
    const col = n >= 0 ? colsOf(model)[n] : null;
    SW.score.replaceLine(line, res.model);
    if (!col) return true;
    let to = flatIndex(res.model, col);
    if (to < 0) {
      const it = res.stream.items.find(x => x.cols.indexOf(col) !== -1);
      const j = it ? -1 : res.stream.opens.findIndex(x => x.cols.indexOf(col) !== -1);
      to = it && res.firstCol.has(it) ? res.firstCol.get(it) : j >= 0 && res.fresh.length ? res.fresh[Math.min(j, res.fresh.length - 1)] : Math.min(n, colsOf(res.model).length - 1);
    }
    const st = stacksOf(line)[to];
    const notes = st ? st.querySelectorAll('.note') : [];
    if (notes.length) SW.score.setNoteAsActive(notes[which] || notes[0], false);
    return true;
  }
  const marked = line => !!line.querySelector('.harmony-stack[data-wait], .harmony-stack[data-open]');
  /* The two sequences in step again after an edit that is not a rhythm's:
     a waiting pitch takes an open onset, or the next one when music came to
     stand after it (Join up); an open onset that was given a word, or that
     a pitch now follows, is a note like any other. Part of the edit. */
  function settle(line) {
    if (!line || !marked(line)) return false;
    const model = SW.score.readLine(line);
    return redraw(line, model, pour(model, onsets(model), null, { wait: true }));
  }
  /* THE PITCH PAGE KEEPS THE RHYTHM (score.js onString). Before the edit:
     rhythmOf(line). After it: restring — the line's onsets as they were, the
     string of pitches as it is now poured into them. One pitch more than
     there were beats and the rhythm goes on for a beat (a block, a quarter
     until it is chosen) — unless pitches were waiting already: then the
     rhythm is meant to be shorter, and one more waits. One fewer and the last
     beat goes with it; it is remembered (`let`), so the next pitch put in
     finds the rhythm as it was. */
  const letGo = new WeakMap();                // line → { key: the rhythm it was let go from, chunks: [onsets] }
  const soundsIn = ons => ons.filter(o => !o.rest).length;
  const onsKey = ons => ons.map(o => o.start + (o.rest ? 'r' : o.block ? 'b' : 's') + o.ticks).join(' ');
  function rhythmOf(line) {
    const model = SW.score.readLine(line);
    const st = stream(model);
    return { ons: onsets(model, st), waits: st.items.filter(it => it.wait).length, opens: st.opens.length, shift: shiftOf(model) };
  }
  /* a beat more after the last sound, in place of the silence there: the next whole beat of the bar */
  function addBeat(ons, shift) {
    const beat = blockTicks();
    let L = -1;
    ons.forEach((o, i) => { if (!o.rest) L = i; });
    const head = ons.slice(0, L + 1), tail = ons.slice(L + 1);
    const from = L >= 0 ? ons[L].start + ons[L].ticks : 0;
    const into = (from + shift) % beat;
    const start = from + (into ? beat - into : 0), end = start + beat;
    if (into) head.push({ start: from, ticks: start - from, rest: true, block: false });
    head.push({ start, ticks: beat, rest: false, block: true, silent: false });
    tail.forEach(o => {
      const z = o.start + o.ticks;
      if (z > end) head.push(o.start >= end ? o : { start: end, ticks: z - end, rest: true, block: false });
    });
    return head;
  }
  function restring(line, was) {
    if (!line || !was || !document.contains(line)) return false;
    const model = SW.score.readLine(line);
    const n = stream(model).items.length;
    let ons = was.ons.slice();
    const mem = letGo.get(line);
    let chunks = mem && mem.key === onsKey(ons) ? mem.chunks.slice() : [];
    const had = soundsIn(ons);
    if (n > had && !was.waits) {
      while (soundsIn(ons) < n) {
        const c = chunks.pop();
        if (c) {
          // the silence after the last sound is the chunk's own again
          while (ons.length && ons[ons.length - 1].rest) ons.pop();
          ons = ons.concat(c);
        } else ons = addBeat(ons, was.shift);
      }
    } else if (n < had - was.opens && n > 0) {
      while (soundsIn(ons) > n + was.opens) {
        let j = ons.length - 1;
        while (ons[j].rest) j--;
        while (j > 0 && ons[j - 1].rest) j--;
        chunks.push(ons.splice(j));
      }
    }
    const res = pour(model, ons, null, { wait: true });
    const did = redraw(line, model, res);
    if (chunks.length) letGo.set(line, { key: onsKey(ons), chunks });
    else letGo.delete(line);
    return did;
  }
  /* the pitches of one line model in the rhythm of another, a beat more for each it is short of (Lyrics) */
  function intoRhythm(model, of) {
    let ons = onsets(of);
    const n = stream(model).items.length;
    while (soundsIn(ons) < n) ons = addBeat(ons, shiftOf(of));
    return pour(model, ons, null, { wait: true }).model;
  }
  /* every column of the sound a column is part of: a tie's, all of them */
  function soundStacks(stack) {
    const line = lineEl(stack);
    if (!line || !(stack.dataset.tie || line.querySelector('.harmony-stack[data-tie]'))) return [stack];
    const model = SW.score.readLine(line);
    const stacks = stacksOf(line), cols = colsOf(model);
    const col = cols[stacks.indexOf(stack)];
    const st = stream(model);
    const it = st.items.concat(st.opens).find(x => x.cols.indexOf(col) !== -1);
    return it ? it.cols.map(c => stacks[cols.indexOf(c)]) : [stack];
  }
  /* the columns the Pitch page shows: { heads: one a pitch, silent: the
     words that have none (a word's own rest) }, as sets of stacks */
  function pitchHeads(line) {
    const model = SW.score.readLine(line);
    const stacks = stacksOf(line), cols = colsOf(model);
    const heads = new Set(), silent = new Set();
    stream(model).items.forEach(it => { const st = stacks[cols.indexOf(it.cols[0])]; if (st) (it.rest ? silent : heads).add(st); });
    return { heads, silent };
  }
  /* the pitches that have a beat, each as its columns: [[stack, …], …] (components/pitch-marks.js draws their rhythm) */
  function sounds(line) {
    const model = SW.score.readLine(line);
    const stacks = stacksOf(line), cols = colsOf(model);
    return stream(model).items.filter(it => !it.rest && !it.wait)
      .map(it => it.cols.map(c => stacks[cols.indexOf(c)]).filter(Boolean)).filter(a => a.length);
  }
  /* a pitch's place in its line's string, and back (it outlives a redraw: the string keeps its order) */
  function placeInString(stack) {
    const line = lineEl(stack);
    if (!line) return null;
    const model = SW.score.readLine(line);
    const col = colsOf(model)[stacksOf(line).indexOf(stack)];
    const i = stream(model).items.findIndex(it => it.cols.indexOf(col) !== -1);
    return i < 0 ? null : { line, i };
  }
  function stackInString(at) {
    if (!at || !document.contains(at.line)) return null;
    const model = SW.score.readLine(at.line);
    const it = stream(model).items[at.i];
    return it ? stacksOf(at.line)[flatIndex(model, it.cols[0])] || null : null;
  }

  /* THE PITCHES WITH NO BEAT (components/waiting.js) */
  function waiting(line) {
    if (!line || !line.querySelector('.harmony-stack[data-wait]')) return [];
    const model = SW.score.readLine(line);
    return stream(model).items.filter(it => it.wait).map(it => {
      const sy = model.syllables[it.si];
      return { col: it.cols[0], text: sy.cols[0] === it.cols[0] && sy.text !== '-' ? sy.text : '' };
    });
  }
  /* each gets a beat, at the line's end */
  function seatWaiting(line) {
    const was = rhythmOf(line);
    if (!was.waits) return false;
    const model = SW.score.readLine(line);
    let ons = was.ons;
    const n = stream(model).items.length;
    while (soundsIn(ons) < n) ons = addBeat(ons, was.shift);
    if (!redraw(line, model, pour(model, ons, null, { wait: true }))) return false;
    SW.score.changed('rhythm');
    return true;
  }
  /* … or goes, with its word */
  function dropWaiting(line) {
    const model = SW.score.readLine(line);
    if (!model.syllables.some(sy => sy.cols.some(c => c.wait))) return false;
    const out = [];
    model.syllables.forEach(sy => {
      const cols = sy.cols.filter(c => !c.wait);
      if (cols.length) { out.push(Object.assign({}, sy, { cols })); return; }
      // a word's last syllable gone: the one before it ends the word now
      if (out.length && !sy.hy) delete out[out.length - 1].hy;
    });
    if (!out.length) return false;
    SW.score.replaceLine(line, Object.assign({}, model, { syllables: out }));
    selectAt(line, colsOf({ syllables: out }).length - 1);
    SW.score.changed('syllable');
    return true;
  }

  /* ================= DRAWN PIECES, MADE REAL (2.5) =================
     The staff draws two things no column stands for (staff.js P1): the
     PIECES of a note that crosses a bar line (a half on beat 4 → ♩ ⁀ ♩)
     and the FILLERS, the rests that finish a line's last bar. Everything
     drawn must be selectable and changeable (the user's rule), so:
       • selecting one (a tap on it, or ← → in Edit) REALIZES it: the
         note becomes the tied columns it is drawn as (the rest, rest
         columns; the fillers, wordless rest columns after the line's
         last note) — it looks and sounds exactly the same — and the
         piece asked for is selected
       • an EDIT then keeps it (any score:changed); Undo takes the edit
         and the split back together (the split itself is not a step)
       • moving on WITHOUT an edit folds it back, so looking round never
         changes the song
     ================================================================== */
  let pending = null;            // { lineIndex, before (model JSON), after, at, added }
  let reverting = false;

  /* the pieces drawn for a column, in the staff's order: its own split
     (after the first) and then, on a line's last column, the fillers */
  function piecesOf(stack) {
    const line = lineEl(stack);
    if (!line || !line.classList.contains('has-staff')) return { list: [], split: [], fills: [] };
    const le = SW.timing.lineEvents(line);
    const ev = le.events.find(e => e.stack === stack);
    if (!ev || !ev.notated) return { list: [], split: [], fills: [] };
    const split = SW.timing.barPieces(ev, le) || [];
    const fills = ev === le.events[le.events.length - 1] ? SW.timing.fillPieces(le) : [];
    const list = split.slice(1).map(p => Object.assign({ filler: false }, p)).concat(fills.map(p => Object.assign({ filler: true }, p)));
    return { list, split, fills, ev, le, line };
  }
  function flatAt(model, n) {
    let k = 0;
    for (let si = 0; si < model.syllables.length; si++) {
      const cols = model.syllables[si].cols;
      if (n < k + cols.length) return { si, ci: n - k };
      k += cols.length;
    }
    return null;
  }

  /* Make piece `k` of a column real; returns the column now standing for it. */
  function realize(stack, k) {
    if (!S.editing) return null;
    let line = lineEl(stack);
    if (!line) return null;
    const lineIndex = lineIndexOf(line);
    let n = stacksOf(line).indexOf(stack);
    // one at a time: an earlier, unedited one folds back first
    if (pending) {
      const adj = revert();
      if (adj && adj.lineIndex === lineIndex) n = adj.map(n);
      line = lineAt(lineIndex);
      stack = stacksOf(line)[n];
      if (!stack) return null;
    }
    const pc = piecesOf(stack);
    const want = pc.list[k];
    if (!want) return null;
    const model = SW.score.readLine(line);
    const before = JSON.stringify(model);
    const at = flatAt(model, n);
    const sy = model.syllables[at.si];
    const col = sy.cols[at.ci];
    let added, target;
    if (!want.filler) {
      // the note as the tied notes it is drawn as
      const parts = pc.split.map((p, j) => {
        const c = clone(col);
        c.v = p.id;
        if (!pc.ev.rest && (j < pc.split.length - 1 || col.tie)) c.tie = true; else delete c.tie;
        return c;
      });
      sy.cols.splice(at.ci, 1, ...parts);
      added = parts.length - 1;
      target = n + 1 + k;
    } else {
      // the rests that finish the bar, as rest columns on the last word
      const pitch = col.notes.filter(x => !x.rest);
      const notes = (pitch.length ? pitch : col.notes).map(x => { const m = clone(x); m.rest = true; delete m.alt; delete m.step; return m; });
      const rests = pc.fills.map(p => ({ v: p.id, notes: clone(notes) }));
      sy.cols.splice(at.ci + 1, 0, ...rests);
      added = rests.length;
      target = n + 1 + (k - (pc.split.length ? pc.split.length - 1 : 0));
    }
    SW.score.replaceLine(line, model);
    pending = { lineIndex, before, after: JSON.stringify(SW.score.readLine(line)), at: n, added };
    return stacksOf(line)[target] || null;
  }

  /* Fold an unedited realized piece back. Returns how a column index in
     that line moves ({ lineIndex, map(n) }), or null. */
  function revert() {
    const p = pending;
    pending = null;
    if (!p) return null;
    const line = lineAt(p.lineIndex);
    if (!line || JSON.stringify(SW.score.readLine(line)) !== p.after) return null;   // edited since: it stays
    reverting = true;
    try { SW.score.replaceLine(line, JSON.parse(p.before)); } finally { reverting = false; }
    return {
      lineIndex: p.lineIndex,
      map: n => n <= p.at ? n : n <= p.at + p.added ? p.at : n - p.added
    };
  }
  const inPending = (line, n) => pending && lineIndexOf(line) === pending.lineIndex && n >= pending.at && n <= pending.at + pending.added;

  // moving the selection off a realized piece (not onto another part of it) folds it back
  SW.bus.on('selection', d => {
    if (!pending || reverting) return;
    const stack = d && d.stack;
    const line = stack && lineEl(stack);
    if (line && inPending(line, stacksOf(line).indexOf(stack))) return;
    const li = line ? lineIndexOf(line) : -1;
    const n = line ? stacksOf(line).indexOf(stack) : -1;
    const noteIdx = stack ? Array.from(stack.querySelectorAll('.note')).indexOf(d.note) : 0;
    const adj = revert();
    if (!adj || adj.lineIndex !== li) { if (adj) SW.staff.schedule(); return; }
    // the selection was in the line that was redrawn: put it back on the same column
    const st = stacksOf(lineAt(li))[adj.map(n)];
    if (st) {
      reverting = true;
      try { SW.score.setNoteAsActive(st.querySelectorAll('.note')[Math.max(0, noteIdx)] || st.querySelector('.note'), false); }
      finally { reverting = false; }
    }
  });
  SW.bus.on('score:changed', () => { pending = null; });       // an edit keeps it
  SW.bus.on('score:loaded', () => { pending = null; });
  SW.bus.on('mode:changed', () => { if (!S.editing && pending) { revert(); SW.staff.schedule(); } });

  /* ← → in Edit step onto drawn pieces too: from a column into its first
     piece (→), or from the column after into the previous one's last (←).
     Returns the column to select, or null for the ordinary step. */
  function stepPiece(stack, dir) {
    if (!S.editing || !stack) return null;
    const line = lineEl(stack);
    if (!line) return null;
    const n = stacksOf(line).indexOf(stack);
    if (inPending(line, n)) {
      // inside a realized piece the columns are real: only its end can lead on into fillers
      return null;
    }
    if (dir > 0) {
      const pc = piecesOf(stack);
      return pc.list.length ? realize(stack, 0) : null;
    }
    const prev = stacksOf(line)[n - 1];
    if (!prev) return null;
    const pc = piecesOf(prev);
    if (!pc.list.length) return null;
    // ← lands on the last piece of the split (fillers come after the column, so they are reached with →)
    const last = pc.split.length > 1 ? pc.split.length - 2 : -1;
    return last >= 0 ? realize(prev, last) : null;
  }

  /* ================= THE CONTRACT =================
     Every line poured into its own onsets comes back unchanged. */
  function selfTest() {
    const bad = [];
    document.querySelectorAll('#score .notation-line').forEach((line, i) => {
      const m = SW.score.readLine(line);
      const res = pour(m, onsets(m));
      if (JSON.stringify(res.model) !== JSON.stringify(m)) bad.push(i);
    });
    return { ok: bad.length === 0, bad };
  }

  SW.flow = {
    stream, onsets, pour, apply, fillState, fillBar, selfTest, shiftOf,
    setLength, writeValue, tie, untie, restPart, insertRest, restAtEnd, noteOnRest, rhythmAlone, turnRest, canGrow,
    CELL, cellsOf, onsetsFromCells, noteLeft, tapSlot, joined, canJoin, toggleJoin, coarsen, needsSixteenths, writePattern, applyCells, stackAt,
    emptied: () => emptied,
    settle, rhythmOf, restring, intoRhythm, soundStacks, pitchHeads, sounds, placeInString, stackInString, waiting, seatWaiting, dropWaiting,
    piecesOf, realize, stepPiece, pendingPiece: () => pending
  };
})();
