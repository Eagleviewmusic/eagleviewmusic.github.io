/* ==========================================================================
   COMPONENT — the Rhythm page (2026-10-25)                     #rhythm-stage
   --------------------------------------------------------------------------
   Rhythm Poetry's circle system over the song (RHYTHM-PAGE.md). Out while
   the top switch says Rhythm; the score (#score) stays laid out but unseen
   under it, and is still the song: this page only READS it (score.readLine
   → flow.cellsOf) and writes back through the flow engine (flow.applyCells
   → pour → replaceLine → changed), so the melody, the words and the chord
   track are untouched and every gesture is one Undo step.

      1 ┌ ● ○ ┐⛓┌ ● ● ┐ ┌ ● ○ ┐ ┌ ● ● ┐ │ 2 ┌ ● ○ ┐ …
        ♩      ♫      ♩      ♫                  ♩
        Twin   kle twin kle   lit  tle         star

   One Rhythm Poetry line = one song line (each song line starts a new bar).
   A bar is a measure of `mt.beats` pills; each pill is one beat's slots:
   2 (eighths) or 4 (sixteenths, after +) in simple time, 3 or 6 in
   compound. A slot wears the cell at its start: orange a note starts,
   yellow it goes on, grey silence (a word's own rest is grey with a ring,
   its word under it: tap it and the word sounds). A tap changes the rhythm
   and never the pitches (flow.js TWO SEQUENCES): the pitches run through
   the notes in their order, one a note; a note past the last of them is
   drawn grey (no pitch yet), and a pitch with no note left waits
   (components/waiting.js). The bar's rhythm is engraved once
   under its pills (SW.engrave.rhythm, placed on the circles' centres) and
   the words sit under their start slot.

   API  SW.rhythmPage.render()
   ========================================================================== */
(function () {
  'use strict';
  const SW = window.SW;
  const S = SW.state;
  const F = SW.flow;
  const el = document.getElementById('rhythm-stage');
  if (!el || !F) return;
  const CELL = F.CELL;
  const meter = () => SW.meters.byId(S.meter);
  const perBeat = () => meter().beatTicks / CELL;
  const fine = new Set();                   // beats shown in sixteenths: 'line:c0'
  let typing = null;                        // a word being typed: { stack, value, sel } (TYPING A WORD)
  let redrawing = false;                    // its box is being taken out by a redraw: the blur keeps nothing
  let tapOpenAt = 0;                        // when a double tap opened it: the tap's own mousedown and click are not for the page
  const stage = document.getElementById('stage');

  const lines = () => Array.from(document.querySelectorAll('#score .notation-line'));
  const shown = () => !!(SW.settings.view && SW.settings.view.rhythmPage);
  // the circles take taps while the notes can change: with the score locked they are away
  // (style.css body.notes-locked) or, in Present, drawn frozen (2026-10-31, the user)
  const live = () => SW.settings.can('values') && S.editing;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const bs = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bs')) || 1;

  const NO_NOTE_MSG = 'Every note of this line is placed — this lesson keeps to the notes it has';
  const CHAIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>';

  /* ================= reading a line ================= */
  function lineData(line) {
    const model = SW.score.readLine(line);
    const cs = F.cellsOf(model);
    const mt = cs.mt;
    const shiftC = cs.shift / CELL;
    const BAR = mt.barTicks / CELL;
    const nBars = Math.max(1, Math.round((cs.end + cs.shift) / mt.barTicks));
    // the word that starts on a cell (a syllable's first column), and the pitch colour of each onset
    const wordAt = new Map();
    let prev = null;
    cs.ons.forEach(o => {
      if (!o.item) return;
      const sy = model.syllables[o.item.si];
      if (sy && sy.cols[0] === o.item.cols[0] && sy.text && sy.text !== '-') wordAt.set(o.start / CELL, prev = spelled(sy.text, sy.hy, prev));
    });
    // the key each column is in (KEY CHANGES, js/keys.js — from the first beat of a trigger's bar):
    // the model's columns are the line's, in order
    const keyOfCol = new Map();
    const els = Array.from(line.querySelectorAll('.harmony-stack'));
    const cols = [];
    model.syllables.forEach(sy => sy.cols.forEach(c => cols.push(c)));
    if (SW.keys && cols.length === els.length) cols.forEach((c, i) => keyOfCol.set(c, SW.keys.at(els[i])));
    // where the line's time ends (the song's length for it — timing.js SHARED LENGTHS, PADDING): before a
    // pick-up line, part of the way into a bar (render)
    const padded = SW.timing.lineEvents(line, { pitches: false }).padded;
    const endC = padded > 0 ? padded / CELL : Infinity;
    return { line, model, cs, cells: cs.cells, mt, shiftC, BAR, nBars, wordAt, keyOfCol, endC };
  }
  function colourOf(cell, keyOfCol) {
    const item = cell && cell.item;
    if (!item) return null;
    const n = item.cols[0].notes.find(x => !x.rest);
    return (n && SW.music.noteColour(n.n, keyOfCol && keyOfCol.get(item.cols[0]))) || null;
  }
  /* PITCH ON THE LINE (2026-12-16, the user: "make it like the staff in the
     sense that the notes will go up and down, but … about 75% less … C would
     appear where the E would be in relation to the F, but E and D are in that
     space between"). A head sits above or below the rhythm line by its letter
     step, a third of the staff's: three steps here are one step there (on the
     staff a step is half a staff space; here it is a sixth). The line is the
     middle of the range — of the whole song, so a pitch has one height on every
     line; each other part shown has its own middle. A range so wide that it
     would reach past MAX_LIFT staff spaces from the line is squeezed to fit.
     The head's step is its colour's note (colourOf): the first sounding note
     of the column. */
  const PITCH_STEP = 1 / 6;                 // staff spaces a letter step: the staff's 1/2, a third of it
  const MAX_LIFT = 1.1;                     // the farthest a head goes from the line, in staff spaces
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  function stepOf(cell, keyOfCol) {
    const item = cell && cell.item;
    if (!item) return null;
    const col = item.cols[0];
    const n = col.notes.find(x => !x.rest);
    if (!n) return null;
    const sp = SW.music.withKey(keyOfCol && keyOfCol.get(col), () => SW.music.spellNote(n.n, n.acc || 'natural'));
    return sp ? LETTERS.indexOf(sp.letter) + 7 * sp.octave : null;
  }
  /* steps → a lift in staff spaces, centred on the range's middle */
  function lifter(steps) {
    const list = steps.filter(s => typeof s === 'number' && isFinite(s));
    if (!list.length) return () => 0;
    const lo = Math.min(...list), hi = Math.max(...list);
    const mid = (lo + hi) / 2, half = (hi - lo) / 2;
    const per = half * PITCH_STEP > MAX_LIFT ? MAX_LIFT / half : PITCH_STEP;
    return s => (typeof s === 'number' && isFinite(s)) ? (s - mid) * per : 0;
  }
  /* the cell where a word's own rest begins (a silent item — flow.js CELLS) */
  const silentStart = (cell, c) => !!(cell && cell.silent && cell.item && cell.on && cell.on.start === c * CELL);
  const SILENCE = { rest: 1, reston: 1, fill: 1 };

  /* ================= drawing ================= */
  function render() {
    const on = shown();
    el.hidden = !on;
    if (!on) { typing = null; return; }
    // a block is a beat here, so the page's opening makes it one for good (score.js writeAllBlocks):
    // the edit redraws everything through score:changed, and this render comes round again
    if (live() && SW.score.writeAllBlocks(meter().beatValue)) return;
    const sg = SW.timing.song();
    const mt = sg.meter;
    const PB = perBeat();
    const liveNow = live();
    // no head row: the RHYTHM title, its hint and Dots | Easy went (user, 2026-10-26)
    let html = '';
    if (!sg.lines.length) html += '<div class="rp-empty">Add a line to the song to shape its rhythm</div>';
    const g = SW.track ? SW.track.grid(sg) : null;
    const chordEvs = g && SW.settings.shows('lane') ? SW.track.events(g).filter(e => e.id) : [];
    const others = partCells();                        // PARTS: the other parts turned on, over and under each bar
    const f = SW.parts ? SW.parts.focused() : 0;
    sg.lines.forEach((le, li) => {
      if (le.bars) { html += restHtml(le, li, g, chordEvs); return; }
      const d = lineData(le.line);
      // the song's length for this line (PARTS: timing.js SHARED LENGTHS). Before a pick-up line it runs on
      // into the bar that pick-up finishes (timing.js PADDING): that bar is drawn up to where the pick-up
      // begins, as the pick-up's own bar is drawn from where it begins — not rounded to a whole bar more
      // (grey circles in the next line's time, which threw when tapped) or less (the numbers jumped), M2
      d.nBars = Math.max(d.nBars, Math.ceil((le.padded + d.cs.shift) / mt.barTicks));
      d.lastLine = li === sg.lines.length - 1;
      d.six = (c0, c1) => sixteenthsIn(d, le, li, c0, c1, others);
      const label = d.model.label;
      const bg = le.line.style.backgroundColor;
      html += '<div class="rp-line" data-line="' + li + '"' + (bg ? ' style="--line-bg:' + bg + '"' : '') + '>';
      if (label) html += '<div class="rp-label">' + esc(label) + '</div>';
      for (let k = 0; k < d.nBars; k++) {
        const pickup = d.cs.shift > 0 && k === 0;
        const barC0 = k * d.BAR - d.shiftC;
        const songBar = pickup ? 0 : Math.round((le.at + le.barStart(k) - sg.pickup) / mt.barTicks) + 1;
        let beats = '', words = '', n = 0;
        for (let b = 0; b < mt.beats; b++) {
          const c0 = barC0 + b * PB, c1 = c0 + PB;
          if (c1 <= 0) continue;                           // wholly before the line starts (a short pick-up)
          if (c0 >= d.endC) continue;                      // wholly in the next line's pick-up
          beats += beatHtml(d, li, c0, c1, b, n, liveNow);
          words += wordsHtml(d, li, c0, c1, n);
          n++;
        }
        // PARTS: the page's bar and the other parts' same bar — one stack, wrapping as one, in the
        // song's order (Part 1 on top, whichever is on the page: its circles sit right over its own notes)
        // CHORDS: on top of it all, as on the other pages (filled in by layout: fillChords); the bar's number over them
        const number = pickup ? '' : '<span class="rp-measure-number">' + songBar + '</span>';
        const above = others.filter(p => p.part < f), below = others.filter(p => p.part > f);
        const chordsHere = chordEvs.length > 0;
        html += (others.length || chordsHere ? '<div class="rp-stack">' : '');
        if (chordsHere) {
          const a = le.at + Math.max(0, barC0) * CELL, z = Math.min(le.at + (barC0 + d.BAR) * CELL, le.at + le.padded);
          html += '<div class="rp-chords" data-line="' + li + '" data-bar="' + k + '" data-at="' + le.at + '" data-a="' + a + '" data-z="' + z + '">' + number + '</div>';
        }
        const numbered = chordsHere ? '' : number;
        above.forEach((p, j) => { html += partBarHtml(p, le, d, li, k, mt, PB, j === 0 ? numbered : ''); });
        html +=
          '<div class="rp-bar"><div class="rp-measure' + (pickup ? ' rp-pickup' : '') + '" data-line="' + li + '" data-bar="' + k + '" data-c0="' + barC0 + '" data-c1="' + Math.min(barC0 + d.BAR, d.endC) + '" style="--beats:' + n + '">' +
          (above.length ? '' : numbered) +
          beats + '<div class="rp-notes" data-line="' + li + '" data-bar="' + k + '"></div>' + words +
        '</div>';
        // the bar line after it: + a bar after, × this bar — the end-of-song double bar only after the
        // song's last bar (it closed every line, bug report M1)
        const last = k === d.nBars - 1 && d.lastLine;
        html += '<div class="rp-divider' + (last ? ' final' : '') + '">' +
          (liveNow ? '<button type="button" class="rp-bar-btn rp-add" data-line="' + li + '" data-bar="' + k + '" title="Add an empty bar after this one" aria-label="Add a bar">+</button>' +
                     '<button type="button" class="rp-bar-btn rp-del" data-line="' + li + '" data-bar="' + k + '" title="Take this bar out" aria-label="Take this bar out">×</button>' : '') +
        '</div></div>';
        below.forEach(p => { html += partBarHtml(p, le, d, li, k, mt, PB, ''); });
        if (others.length || chordsHere) html += '</div>';
      }
      html += '</div>';
    });
    // a word being typed lives through the redraw (its box is put back, as it was)
    const box = el.querySelector('.rp-word-input');
    if (typing && box) { typing.value = box.value; typing.sel = [box.selectionStart, box.selectionEnd]; }
    redrawing = true;
    el.innerHTML = html;
    redrawing = false;
    layout();
    mark();
    if (typing) openBox();
    hyphens();
    if (SW.waiting) SW.waiting.draw();
  }

  /* ================= PARTS (2026-11-03, js/parts.js) =================
     The other parts turned on (parts.js SHOWN) over and under each bar of
     the page's part — Part 1 always on top, so the page's circles sit
     between the part above and its own notes (the user) — bar for bar, in
     this page's idiom (components/part-rows.js does the same on the
     Notation page): its rhythm engraved per bar, no circles, its words
     under (engraveParts) — read from the part's model (SW.timing.songOf) by ABSOLUTE tick, so the
     page's bar k shows what that part does in those very ticks whatever
     its own lines are. Each bar of the page and the other parts' same
     bar are one stack (.rp-stack), so they wrap together and bar k sits
     over bar k; the pills take the widths of the page's pills (sizeParts),
     so the notes line up. A tap puts that part on the page; the player
     lights its notes ('part:sounding'). */
  function partCells() {
    const out = [];
    if (!SW.parts || SW.parts.count() < 2) return out;
    for (let i = 0; i < SW.parts.count(); i++) {
      if (i === SW.parts.focused() || !SW.parts.isShown(i)) continue;
      const cell = new Map();                       // absolute tick → { t: 'on' | 'hold' | 'reston' | 'rest', word, at, colour }
      SW.parts.song(i).lines.forEach(le => {
        let prev = null;                              // the word before, in this line (THE OLD HYPHENS)
        le.events.forEach(ev => {
          const colour = ev.pitches && ev.pitches.length ? ev.pitches[0].color : null;
          const step = ev.pitches && ev.pitches.length ? ev.pitches[0].step : null;     // PITCH ON THE LINE: the colour's note
          const word = ev.word ? spelled(ev.word.text, ev.word.hy, prev) : null;
          if (word) prev = word;
          for (let c = 0; c * CELL < ev.ticks; c++) {
            cell.set(ev.at + c * CELL, { t: ev.rest ? (c ? 'rest' : 'reston') : (c ? 'hold' : 'on'), word: c ? null : word, at: ev.at, colour, step });
          }
        });
      });
      out.push({ part: i, label: SW.parts.label(i), cell });
    }
    return out;
  }
  function partBarHtml(p, le, d, li, k, mt, PB, number) {
    let h = '';
    {
      const barC0 = k * d.BAR - d.shiftC;
      let beats = '', words = '', n = 0;
      for (let b = 0; b < mt.beats; b++) {
        const c0 = barC0 + b * PB, c1 = c0 + PB;
        if (c1 <= 0 || c0 >= d.endC) continue;
        // the same slots as the pill above (so the same width)
        const sixteenths = d.six(c0, c1);
        const slots = sixteenths ? PB : PB / 2, span = PB / slots;
        // no circles on a part off the page (the user): its rhythm is engraved on the slots' centres (engraveParts); the words sit under
        words += '<div class="rp-words" data-b="' + n + '" style="--slots:' + slots + ';grid-column:' + (n + 1) + '">';
        for (let i = 0; i < slots; i++) {
          const c = c0 + i * span;
          if (c < 0) continue;
          const T = le.at + c * CELL;
          let cell = null;
          for (let j = 0; j < span && !cell; j++) { const x = p.cell.get(T + j * CELL); if (x && (x.t === 'on' || x.t === 'reston') && x.word) cell = x; }
          if (cell) words += '<span class="rp-word" data-col="' + (i + 1) + '"' + (cell.word.hy ? ' data-hy="1"' : '') + ' style="grid-column:' + (i + 1) + '">' + esc(cell.word.text) + '</span>';
        }
        words += '</div>';
        n++;
      }
      const t0 = le.at + barC0 * CELL;
      h += '<div class="rp-bar rp-part" data-part="' + p.part + '" role="button" title="Put ' + esc(p.label) + ' on the page">' +
        '<div class="rp-measure rp-part-measure" data-line="' + li + '" data-bar="' + k + '" data-part="' + p.part + '" data-t0="' + t0 + '" style="--beats:' + n + '">' +
        (number || '') + (k === 0 ? '<span class="rp-part-tag">' + esc(p.label) + '</span>' : '') +
        '<div class="rp-notes rp-part-notes" data-line="' + li + '" data-bar="' + k + '"></div>' + words +
        '</div><div class="rp-divider' + (k === d.nBars - 1 && d.lastLine ? ' final' : '') + '"></div></div>';
    }
    return h;
  }
  /* SIXTEENTHS in a beat: + asked for them, or a note (or a rest) starts on one —
     in this page's part, or in another part shown with it, whose pills take these
     pills' widths (bug report M7: its sixteenths under eighths here fell two on one
     slot, and a word was lost); in a pick-up's open beat too (M3: a short pick-up's
     first note sits on a sixteenth, and had no circle) */
  function sixteenthsIn(d, le, li, c0, c1, others) {
    if (fine.has(li + ':' + c0) || F.needsSixteenths(d.cells, c0, Math.min(c1, d.cells.length))) return true;
    return others.some(p => {
      for (let o = c0 + 1; o < c1; o += 2) {
        const x = o >= 0 && p.cell.get(le.at + o * CELL);
        if (x && (x.t === 'on' || x.t === 'reston')) return true;
      }
      return false;
    });
  }
  /* THE OLD HYPHENS (bug report L14): a syllable typed with its dash — "ear-" "-ly",
     "proud- -ly", as the built-in Star-Spangled Banner has them — is drawn as the
     newer `hy` is: the word without the dash, and one hyphen centred between the two
     (hyphens, below). `prev` is the word before it in the line (a dash in front gives
     it the hyphen). */
  function spelled(text, hy, prev) {
    let t = String(text).trim();
    if (/[^-]-+$/.test(t)) { t = t.replace(/-+$/, ''); hy = true; }
    if (prev && /^-+[^-]/.test(t)) { t = t.replace(/^-+/, ''); prev.hy = true; }
    return { text: t, hy: !!hy };
  }
  /* the pills of a part take the widths of the pills above them */
  function sizeParts() {
    el.querySelectorAll('.rp-part-measure').forEach(pm => {
      const twin = el.querySelector('.rp-measure:not(.rp-part-measure)[data-line="' + pm.dataset.line + '"][data-bar="' + pm.dataset.bar + '"]');
      if (!twin) return;
      pm.style.paddingLeft = twin.style.paddingLeft;
      pm.style.paddingRight = twin.style.paddingRight;
      pm.querySelectorAll('.rp-circles, .rp-words').forEach(x => {
        const tw = twin.querySelector((x.classList.contains('rp-circles') ? '.rp-circles' : '.rp-words') + '[data-b="' + x.dataset.b + '"]');
        if (!tw) return;
        x.style.setProperty('--slot-w', tw.style.getPropertyValue('--slot-w'));
        x.style.setProperty('--gap', tw.style.getPropertyValue('--gap'));
      });
    });
  }
  /* a part's bars engraved (layout step 3 calls this once the page's circles have their places):
     the same picture as the page's, drawn from the part's cells by absolute tick on the centres
     the pills above it have — the pills' widths are the page's (sizeParts), so they line up */
  function engraveParts(others, ss, ring, picH, noteH, PB, BAR, mt) {
    if (!others.length) return;
    const byPart = new Map(others.map(p => [p.part, p]));
    // PITCH ON THE LINE: each part on its own middle
    const liftOf = new Map(others.map(p => [p.part, lifter(Array.from(p.cell.values()).map(c => c.step))]));
    el.querySelectorAll('.rp-part-measure').forEach(pm => {
      const p = byPart.get(Number(pm.dataset.part));
      const twin = el.querySelector('.rp-measure:not(.rp-part-measure)[data-line="' + pm.dataset.line + '"][data-bar="' + pm.dataset.bar + '"]');
      const box = pm.querySelector('.rp-notes');
      if (!p || !twin || !box) return;
      const tb = twin.querySelector('.rp-notes');
      const tr = (tb || twin).getBoundingClientRect();
      const barC0 = Number(twin.dataset.c0);
      const t0 = Number(pm.dataset.t0);
      const centres = new Map();
      twin.querySelectorAll('.rp-circles').forEach(c => {
        const c0 = Number(c.dataset.c0);
        const circles = Array.from(c.querySelectorAll('.rp-circle'));
        const span = PB / circles.length;
        circles.forEach((circ, i) => {
          const r = circ.getBoundingClientRect();
          const x = r.left + r.width / 2 - tr.left;
          for (let j = 0; j < span; j++) centres.set(c0 + i * span + j, x);
        });
      });
      const cellAt = a => (a >= 0 ? p.cell.get(t0 + (a - barC0) * CELL) : null);
      let str = '';
      const stop = Math.min(barC0 + BAR, Number(twin.dataset.c1));     // a line's last bar, cut where the next line's pick-up begins
      for (let a = barC0; a < stop; a++) {
        const cell = cellAt(a);
        const t = cell ? cell.t : 'fill';
        str += t === 'on' ? 'X' : t === 'hold' ? 'O' : 'R';
      }
      const xAt = a => { const v = centres.get(barC0 + a); return v === undefined ? 0 : v; };
      const lift = liftOf.get(p.part);
      const yAt = a => { const c = cellAt(barC0 + a); return c ? lift(c.step) : 0; };
      const held = c => !!(c && c.t === 'hold');
      box.innerHTML = SW.engrave.rhythm(str, {
        perBeat: PB, barCells: BAR, compound: mt.compound, ss, xAt, yAt, width: tr.width, from: Math.max(0, -barC0),
        tiedIn: barC0 > 0 && held(cellAt(barC0)),
        tiedOut: held(cellAt(barC0 + BAR))
      });
      const svg = box.firstElementChild;
      if (!svg) return;
      svg.setAttribute('width', tr.width);
      svg.setAttribute('height', picH);
      svg.style.top = ((noteH - picH) / 2) + 'px';
      svg.style.setProperty('--ring', ring.toFixed(1));
      svg.querySelectorAll('g[data-a]').forEach(g => {
        const cell = cellAt(barC0 + Number(g.dataset.a));
        if (cell && cell.colour) g.style.setProperty('--c', cell.colour);
        if (cell && cell.at !== undefined) g.dataset.at = cell.at;
      });
    });
  }
  SW.bus.on('part:sounding', d => {
    if (el.hidden || !d) return;
    el.querySelectorAll('.rp-part-measure[data-part="' + d.part + '"] g.lit').forEach(g => g.classList.remove('lit'));
    if (d.rest) return;
    const g = el.querySelector('.rp-part-measure[data-part="' + d.part + '"] g[data-at="' + d.at + '"]');
    if (g) g.classList.add('lit');
  });
  SW.bus.on('play:changed', d => { if (!(d && d.playing)) el.querySelectorAll('.rp-part-measure g.lit').forEach(g => g.classList.remove('lit')); });
  el.addEventListener('click', e => {
    const part = e.target.closest('.rp-part');
    if (!part) return;
    e.stopPropagation();
    const g = e.target.closest('g[data-at]');
    const m = part.querySelector('.rp-part-measure');
    const at = g ? Number(g.dataset.at) : m ? Number(m.dataset.t0) : undefined;
    SW.parts.focus(Number(part.dataset.part), at === undefined || isNaN(at) ? undefined : { at });
  });

  /* AN INSTRUMENTAL LINE (score.js INSTRUMENTAL LINES): no rhythm to shape — its bars, numbered,
     with the chords that sound in them */
  function restHtml(le, li, g, evs) {
    const label = le.line.querySelector('.line-label');
    const bg = le.line.style.backgroundColor;
    let html = '<div class="rp-line rp-rest" data-line="' + li + '"' + (bg ? ' style="--line-bg:' + bg + '"' : '') + '>' +
      (label && label.value.trim() ? '<div class="rp-label">' + esc(label.value.trim()) + '</div>' : '') + '<div class="rp-rest-bars">';
    const L1 = le.at + le.padded;
    for (let k = 0; k < le.bars && g; k++) {
      const b = g.barAt(le.at) + k;
      const a = Math.max(0, g.T(b)), z = g.T(b + 1), lim = k === le.bars - 1 ? Math.min(z, L1) : z;
      const pct = t => ((t - a) / (z - a) * 100).toFixed(2);
      html += '<div class="rp-rest-bar"><span class="rp-measure-number">' + b + '</span>' +
        evs.filter(e => e.end > a && e.at < lim).map(e => {
          const st = Math.max(e.at, a), en = Math.min(e.end, lim);
          const d = SW.chords.isKnown(e.id) ? SW.chords.describeVoiced(e.id, e.voice) : null;
          const name = d && d.known ? SW.chords.nameOf(d) : e.id;
          const c = d && d.known ? d.color : '#B9AEC4';
          return '<i style="left:' + pct(st) + '%;width:calc(' + pct(en) + '% - ' + pct(st) + '% - 4px);--c:' + c + ';--ck:' + SW.chordStrip.inkOn(c) + '">' + (e.at >= a ? SW.chords.labelHTML(name) : '') + '</i>';
        }).join('') + '</div>';
    }
    return html + '</div></div>';
  }

  /* The hyphens between a word's syllables (score.js WORDS IN SYLLABLES):
     halfway across the white to the next word on the same row, or just
     after the word when it runs on to the next row or line — as
     components/lyric-hyphens.js does on the Notation page. */
  function hyphens() {
    el.querySelectorAll('.rp-hyphen').forEach(h => h.remove());
    el.querySelectorAll('.rp-line').forEach(line => {
      // each part's words on their own (PARTS): the word after one at a bar's end is that part's next
      // word, not the first word of the part under it (bug report L15)
      const groups = [Array.from(line.querySelectorAll('.rp-measure:not(.rp-part-measure) .rp-word'))];
      const parts = new Set(Array.from(line.querySelectorAll('.rp-part-measure')).map(pm => pm.dataset.part));
      parts.forEach(p => groups.push(Array.from(line.querySelectorAll('.rp-part-measure[data-part="' + p + '"] .rp-word'))));
      groups.forEach(words => {
        if (!words.some(w => w.dataset.hy)) return;
        const lr = line.getBoundingClientRect();
        words.forEach((a, i) => {
          if (!a.dataset.hy || a.hidden || !a.offsetWidth) return;
          const b = words[i + 1];
          if (b && (b.hidden || !b.offsetWidth)) return;
          const ar = a.getBoundingClientRect();
          const cs = getComputedStyle(a);
          const pad = parseFloat(cs.paddingRight) || 0;
          const br = b ? b.getBoundingClientRect() : null;
          const sameRow = br && Math.abs(br.top - ar.top) < ar.height / 2 && br.left >= ar.right - 2 * pad;
          const x = sameRow ? (ar.right + br.left) / 2 : ar.right - pad + parseFloat(cs.fontSize) * 0.45;
          const h = document.createElement('span');
          h.className = 'rp-hyphen';
          h.setAttribute('aria-hidden', 'true');
          h.textContent = '-';
          h.style.cssText = 'left:' + (x - lr.left).toFixed(1) + 'px;top:' + (ar.top - lr.top).toFixed(1) + 'px;height:' + ar.height.toFixed(1) + 'px';
          line.appendChild(h);
        });
      });
    });
  }

  function beatHtml(d, li, c0, c1, b, n, liveNow) {
    const cells = d.cells, PB = perBeat();
    const before = c0 < 0;
    const sixteenths = d.six(c0, c1);
    const slots = sixteenths ? PB : PB / 2;
    const span = PB / slots;
    const first = c0 >= 0 ? cells[c0] : null;
    const block = !!(first && (first.t === 'bon' || first.t === 'bhold'));
    let h = '<div class="rp-circles' + (block ? ' block' : '') + (liveNow ? '' : ' frozen') + (before ? ' before' : '') +
      '" data-line="' + li + '" data-c0="' + c0 + '" data-c1="' + c1 + '" data-b="' + n + '" style="--slots:' + slots + ';grid-column:' + (n + 1) + '">';
    if (liveNow && !before) {
      h += '<div class="rp-sub"><button type="button" class="rp-plus' + (sixteenths ? ' active' : '') + '" data-fine="' + c0 + '" title="' +
        (sixteenths ? 'Back to eighths — sixteenths move onto the eighth before them' : 'Split this beat into sixteenths') + '" aria-label="Sixteenths">+</button></div>';
    }
    if (liveNow && !before && b < d.mt.beats - 1 && c1 < cells.length) {
      const j = F.joined(cells, c1), can = j || F.canJoin(cells, c1);
      if (can) h += '<button type="button" class="rp-link' + (j ? ' active' : '') + '" data-join="' + c1 + '" data-end="' + (c1 + PB) + '" title="' +
        (j ? 'Joined — the note goes on over the beat line; tap to part them' : 'Join to the next beat — the note goes on over the beat line') + '">' + CHAIN + '</button>';
    }
    for (let i = 0; i < slots; i++) {
      const c = c0 + i * span;
      // before the line (the pick-up's open part), or after it (the next line's pick-up)
      if (c < 0 || c >= d.endC) { h += '<span class="rp-circle off" aria-hidden="true"></span>'; continue; }
      const cell = cells[c] || { t: 'fill' };
      let cls = 'rp-circle', title;
      switch (cell.t) {
        case 'on': case 'bon': cls += ' active'; title = 'A note starts here — tap to stop it'; break;
        case 'hold': case 'bhold': cls += ' sustain'; title = 'The note goes on — tap to start a new note here'; break;
        default:
          if (silentStart(cell, c)) { cls += ' silent'; title = 'This word rests — tap and it sounds'; }
          else title = 'Silence — tap for a note';
      }
      if (liveNow) h += '<button type="button" class="' + cls + '" data-cell="' + c + '" data-span="' + span + '" title="' + title + '"></button>';
      else h += '<span class="' + cls + '"></span>';
    }
    return h + '</div>';
  }

  function wordsHtml(d, li, c0, c1, n) {
    const PB = perBeat();
    const sixteenths = d.six(c0, c1);
    const slots = sixteenths ? PB : PB / 2;
    const span = PB / slots;
    let h = '<div class="rp-words" data-b="' + n + '" style="--slots:' + slots + ';grid-column:' + (n + 1) + '">';
    for (let i = 0; i < slots; i++) {
      const c = c0 + i * span;
      let text = null;
      for (let j = c; j < c + span && j < c1; j++) if (d.wordAt.has(j)) { text = d.wordAt.get(j); break; }
      if (text !== null) h += '<span class="rp-word" data-col="' + (i + 1) + '"' + (text.hy ? ' data-hy="1"' : '') + ' style="grid-column:' + (i + 1) + '">' + esc(text.text) + '</span>';
    }
    return h + '</div>';
  }

  /* ================= layout: columns, then the notation on the circles ================= */
  /* Only the room the music needs (the user, 2026-10-26: one bar a row,
     because every beat's pill was as wide as its widest word in EVERY
     slot, plus a broad gutter). Now a pill hugs its circles — a slot is a
     circle and a breath — and the words take what they need from there:
       • two words in one pill: that pill's slots widen (its circles stay
         evenly spaced);
       • two words in different pills: the space BETWEEN the pills grows,
         shared evenly by the bar lines of the beats between them (a held
         beat stretches with them);
       • the bar's first and last words: the bar is padded at its ends.
     A word hangs past its slot freely when nothing is beside it. Worked
     on the model of the pills (their gutters, borders and margins read
     from the CSS), so it is one pass, then one write. */
  function layout() {
    const k = bs();
    const GAP = 5 * k;                       // between two words (each word's box has 3 px of its own each side)
    const HY_GAP = 22 * k;                   // a syllable whose word goes on keeps room for its hyphen
    const WALL = 4 * k;                      // how far a bar's first / last word may hang over the bar's end
    const measures = Array.from(el.querySelectorAll('.rp-measure:not(.rp-part-measure)'));   // the parts' pills copy these (sizeParts)
    const dot = el.querySelector('.rp-circle');
    const U = ((dot && dot.offsetWidth) || 26 * k) + 4 * k;     // a slot: a circle and a breath
    const pillCs = el.querySelector('.rp-circles');
    const px = (cs, p) => parseFloat(cs.getPropertyValue(p)) || 0;
    const ch = pillCs ? getComputedStyle(pillCs) : null;
    const GL = ch ? px(ch, 'padding-left') : 18, GR = ch ? px(ch, 'padding-right') : 6;
    const BW = ch ? px(ch, 'border-left-width') : 1.5;
    const ML = ch ? px(ch, 'margin-left') : 2, MR = ML;   // --gap not yet written: the base margins
    // a pill at its smallest is 15% wider than its circles alone would make it (the user, same day):
    // the extra goes to its slots (the circles spread a little; the + keeps its gutter)
    const uMin = n => (1.15 * (2 * BW + GL + GR + n * U) - (2 * BW + GL + GR)) / n;
    // 1. per bar: the pills, their words, and the room each needs
    const plans = measures.map(m => {
      const pills = Array.from(m.querySelectorAll('.rp-circles')).map(c => {
        const w = m.querySelector('.rp-words[data-b="' + c.dataset.b + '"]');
        const slots = Number(getComputedStyle(c).getPropertyValue('--slots')) || 2;
        return { c, w, slots, u: uMin(slots), gap: 0 };
      });
      // the words' rows: this bar's own, and (PARTS) each other part's same bar under or over it —
      // its pills take these widths (sizeParts), so its words need their room here too (bug report M7)
      const rowOf = w => {
        const out = [];
        pills.forEach((p, b) => {
          const ws = w(p, b);
          if (ws) ws.querySelectorAll('.rp-word').forEach(x => out.push({ b, j: Number(x.dataset.col) - 1, w: x.offsetWidth, hy: !!x.dataset.hy }));
        });
        return out.sort((a, z) => a.b - z.b || a.j - z.j);
      };
      const rows = [rowOf(p => p.w)];
      el.querySelectorAll('.rp-part-measure[data-line="' + m.dataset.line + '"][data-bar="' + m.dataset.bar + '"]').forEach(pm => {
        rows.push(rowOf(p => pm.querySelector('.rp-words[data-b="' + p.c.dataset.b + '"]')));
      });
      const outer = p => ML + 2 * BW + GL + GR + p.slots * p.u + MR + p.gap;
      const centre = (b, j) => {
        let x = 0;
        for (let i = 0; i < b; i++) x += outer(pills[i]);
        return x + ML + BW + GL + (j + 0.5) * pills[b].u;
      };
      const room = (a, z) => a.w / 2 + z.w / 2 + (a.hy ? HY_GAP : GAP);
      // words in the same pill: its slots widen
      rows.forEach(words => {
        for (let i = 1; i < words.length; i++) {
          const a = words[i - 1], z = words[i];
          if (a.b === z.b) pills[z.b].u = Math.max(pills[z.b].u, room(a, z) / (z.j - a.j));
        }
      });
      // words in different pills: the bar lines of the beats between them part
      rows.forEach(words => {
        for (let i = 1; i < words.length; i++) {
          const a = words[i - 1], z = words[i];
          if (a.b === z.b) continue;
          const short = room(a, z) - (centre(z.b, z.j) - centre(a.b, a.j));
          if (short > 0) for (let b = a.b; b < z.b; b++) pills[b].gap += short / (z.b - a.b);
        }
      });
      // the bar's ends
      let padL = 0, padR = 0;
      rows.forEach(words => {
        if (!words.length) return;
        const f = words[0], l = words[words.length - 1];
        padL = Math.max(padL, f.w / 2 - WALL - centre(f.b, f.j));
        const width = pills.reduce((s, p) => s + outer(p), 0);
        padR = Math.max(padR, centre(l.b, l.j) + l.w / 2 + (l.hy ? HY_GAP / 2 : 0) - WALL - width);
      });
      return { m, pills, padL, padR };
    });
    // 2. write them
    plans.forEach(({ m, pills, padL, padR }) => {
      m.style.paddingLeft = padL ? padL.toFixed(1) + 'px' : '';
      m.style.paddingRight = padR ? padR.toFixed(1) + 'px' : '';
      pills.forEach(p => [p.c, p.w].forEach(x => {
        if (!x) return;
        x.style.setProperty('--slot-w', p.u.toFixed(1) + 'px');
        x.style.setProperty('--gap', p.gap.toFixed(1) + 'px');
      }));
    });
    sizeParts();
    // 3. read the circles' centres and engrave each bar on them
    const mt = meter(), PB = perBeat(), BAR = mt.barTicks / CELL;
    // the notes box's own height (--rp-note-h is a calc(), which parseFloat cannot read)
    const firstBox = el.querySelector('.rp-measure:not(.rp-part-measure) .rp-notes') || el.querySelector('.rp-notes');
    const noteH = (firstBox && firstBox.offsetHeight) || 104 * k;
    // the engraver's picture is 6.9 staff spaces tall (room for flags above, ties below);
    // the box is 5.2 of them, so the picture overflows it a little. --rp-note-h makes the
    // staff space the Notation page's (20 px × --bs): the notes read as big there as here
    const ss = noteH / 5.2;
    // the ink ring round every head, the Notation page's too (staff.js E.outline: 0.055 S, never under 1 px), in glyph units
    const ring = Math.max(1, ss * 0.055) * 360 / ss;
    const picH = ss * 6.9;
    const all = lines();
    const dataCache = new Map();
    engraveParts(partCells(), ss, ring, picH, noteH, PB, BAR, mt);
    fillChords(PB);
    // PITCH ON THE LINE: every line read first, so the song's whole range sets the middle
    measures.forEach(m => {
      const li = Number(m.dataset.line);
      if (all[li] && !dataCache.has(li)) dataCache.set(li, lineData(all[li]));
    });
    dataCache.forEach(d => {
      // (a beat with no pitch yet stays at the height of the note before it)
      let last = null;
      d.steps = d.cells.map(c => { const s = stepOf(c, d.keyOfCol); if (s !== null) last = s; return s === null && c.open ? last : s; });
    });
    const lift = lifter([].concat(...Array.from(dataCache.values()).map(d => d.steps)));
    measures.forEach(m => {
      const li = Number(m.dataset.line);
      const d = dataCache.get(li);
      if (!d) return;
      const barC0 = Number(m.dataset.c0);
      const box = m.querySelector('.rp-notes');
      if (!box) return;
      const br = box.getBoundingClientRect();
      // centre x of the slot holding each cell
      const centres = new Map();
      m.querySelectorAll('.rp-circles').forEach(c => {
        const c0 = Number(c.dataset.c0);
        const circles = Array.from(c.querySelectorAll('.rp-circle'));
        const span = PB / circles.length;
        circles.forEach((circ, i) => {
          const r = circ.getBoundingClientRect();
          const x = r.left + r.width / 2 - br.left;
          for (let j = 0; j < span; j++) centres.set(c0 + i * span + j, x);
        });
      });
      let str = '';
      const stop = Math.min(barC0 + BAR, Number(m.dataset.c1));        // a line's last bar, cut where the next line's pick-up begins
      for (let a = barC0; a < stop; a++) {
        const cell = a >= 0 ? d.cells[a] : null;
        const t = cell ? cell.t : 'fill';
        str += (t === 'on' || t === 'bon') ? 'X' : (t === 'hold' || t === 'bhold') ? 'O' : 'R';
      }
      const xAt = a => { const v = centres.get(barC0 + a); return v === undefined ? 0 : v; };
      const yAt = a => { const i = barC0 + a; return i >= 0 ? lift(d.steps[i]) : 0; };
      const held = c => { const t = c && c.t; return t === 'hold' || t === 'bhold'; };
      box.innerHTML = SW.engrave.rhythm(str, {
        perBeat: PB, barCells: BAR, compound: mt.compound, ss, xAt, yAt, width: br.width, from: Math.max(0, -barC0),
        tiedIn: barC0 > 0 && held(d.cells[barC0]),                 // the note before the bar line goes on into this bar
        tiedOut: held(d.cells[barC0 + BAR])                         // the bar's last note goes on into the next
      });
      const svg = box.firstElementChild;
      if (!svg) return;
      svg.setAttribute('width', br.width);
      svg.setAttribute('height', picH);
      svg.style.top = ((noteH - picH) / 2) + 'px';
      svg.style.setProperty('--ring', ring.toFixed(1));
      svg.querySelectorAll('g[data-a]').forEach(g => {
        const a = barC0 + Number(g.dataset.a);
        const cell = d.cells[a];
        const col = colourOf(cell, d.keyOfCol);
        if (col) g.style.setProperty('--c', col);
        if (cell && cell.open) g.classList.add('open');              // no pitch chosen yet: grey (style.css)
        if (cell && (cell.t === 'bon' || cell.t === 'bhold')) g.classList.add('block');
      });
    });
    systems();
  }

  /* THE SYSTEM LINE (2026-11-03, the user: the parts joined here too, as
     on the Notation page — part-rows.js systems — but a rhythm is one
     line, so it joins those lines). At the start of every row of a song
     line (the first bar's stack of each wrap), a line from the top part's
     line (.rl-line) down to the bottom part's, at their left end, as thick
     and as dark as they are. It may cross the page's circles: it is behind
     them (the first thing in the .rp-line, positioned with no z-index, so
     every pill, picture and button after it paints over it). */
  function systems() {
    el.querySelectorAll('.rp-system').forEach(x => x.remove());
    if (!SW.parts || SW.parts.shownParts().length < 2) return;
    el.querySelectorAll('.rp-line').forEach(line => {
      const lr = line.getBoundingClientRect();
      let prevLeft = Infinity;
      line.querySelectorAll(':scope > .rp-stack').forEach(stack => {
        const left = stack.getBoundingClientRect().left;
        const first = left < prevLeft - 1;                    // the first stack, or one that wrapped back to the left
        prevLeft = left;
        if (!first) return;
        const marks = Array.from(stack.querySelectorAll('.rl-line'));
        const rs = marks.map(r => r.getBoundingClientRect()).filter(r => r.height > 0);
        if (rs.length < 2) return;
        const top = Math.min(...rs.map(r => r.top)), bottom = Math.max(...rs.map(r => r.bottom));
        const x = Math.min(...rs.map(r => r.left));
        const w = Math.max(1, rs[0].height);
        const d = document.createElement('div');
        d.className = 'rp-system';
        d.setAttribute('aria-hidden', 'true');
        d.style.cssText = 'left:' + (x - lr.left - line.clientLeft).toFixed(1) + 'px;top:' + (top - lr.top - line.clientTop).toFixed(1) + 'px;width:' + w.toFixed(1) + 'px;height:' + (bottom - top).toFixed(1) + 'px;background:' + getComputedStyle(marks[0]).fill;
        line.insertBefore(d, line.firstChild);
      });
    });
  }

  /* ================= CHORDS (2026-11-03, the user: chords on this page too, above
     the circles — on top of the bar's stack, whichever part is on the page) =================
     The song's chords (js/track.js) over each bar, drawn as the chord track draws them
     (chord-track.js chip), laid on this page's own time: a chord runs from the left edge
     of the beat pill it starts in (or its share of it) to where it ends, its strikes as
     dots under the circles they sound with. Shown while the chords are (the Chords switch,
     the part strip's Chords tab); a tap hears one; the player lights the one sounding. */
  function fillChords(PB) {
    const lanes = el.querySelectorAll('.rp-chords');
    if (!lanes.length || !SW.ctrack || !SW.ctrack.chip) return;
    const evs = SW.track.events(SW.track.grid()).filter(e => e.id);
    lanes.forEach(lane => {
      lane.querySelectorAll('.cbar').forEach(b => b.remove());
      const twin = el.querySelector('.rp-measure:not(.rp-part-measure)[data-line="' + lane.dataset.line + '"][data-bar="' + lane.dataset.bar + '"]');
      if (!twin) return;
      const lr = lane.getBoundingClientRect();
      const at0 = Number(lane.dataset.at), a = Number(lane.dataset.a), z = Number(lane.dataset.z);
      // the beats' pills (their edges) and their circles (their centres), in ticks
      const pills = [], slots = [];
      twin.querySelectorAll('.rp-circles').forEach(c => {
        const r = c.getBoundingClientRect();
        const t0 = at0 + Number(c.dataset.c0) * CELL;
        pills.push({ t0, t1: t0 + PB * CELL, x0: r.left - lr.left, x1: r.right - lr.left });
        const circles = Array.from(c.querySelectorAll('.rp-circle'));
        circles.forEach((circ, i) => { const cr = circ.getBoundingClientRect(); slots.push({ t: t0 + i * PB / circles.length * CELL, x: cr.left + cr.width / 2 - lr.left }); });
      });
      if (!pills.length) return;
      pills.sort((p, q) => p.t0 - q.t0);
      slots.sort((p, q) => p.t - q.t);
      const edgeAt = t => {
        for (const p of pills) {
          if (t <= p.t0) return p.x0;
          if (t < p.t1) return p.x0 + (t - p.t0) / (p.t1 - p.t0) * (p.x1 - p.x0);
        }
        return pills[pills.length - 1].x1;
      };
      // a strike on its circle, or at its time between two circles: a chord that starts on a sixteenth
      // in a beat of eighths has no circle of its own, and the one before it lies left of the chord's
      // start (on the beat's last sixteenth its first dot fell outside the chord, unseen)
      const dotAt = t => {
        if (!slots.length) return 0;
        let i = 0;
        while (i + 1 < slots.length && slots[i + 1].t <= t) i++;
        const s = slots[i], nx = slots[i + 1];
        return !nx || t <= s.t ? s.x : s.x + (t - s.t) / (nx.t - s.t) * (nx.x - s.x);
      };
      let html = '';
      evs.filter(e => e.end > a && e.at < z).forEach(e => {
        const st = Math.max(e.at, a), en = Math.min(e.end, z);
        const x1 = edgeAt(st), x2 = en >= z ? pills[pills.length - 1].x1 : edgeAt(en) - 3;
        html += SW.ctrack.chip(e, { left: x1, width: Math.max(6, x2 - x1), height: lane.clientHeight, held: e.at < a, st, en, dotAt });
      });
      lane.insertAdjacentHTML('beforeend', html);
    });
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('.rp-chords .cbar');
    if (!b) return;
    e.stopPropagation();
    if (SW.ctrack && SW.ctrack.playAtTick) SW.ctrack.playAtTick(Number(b.dataset.at));
  }, true);

  /* ================= selection and playback ================= */
  function beatElFor(stack) {
    const line = stack && stack.closest('.notation-line');
    if (!line) return null;
    const li = lines().indexOf(line);
    const ev = SW.timing.lineEvents(line).events.find(e => e.stack === stack);
    if (!ev) return null;
    const c = ev.start / CELL;
    return Array.from(el.querySelectorAll('.rp-circles[data-line="' + li + '"]')).find(b => c >= Number(b.dataset.c0) && c < Number(b.dataset.c1)) || null;
  }
  /* The glow behind the selected (or sounding) note itself — a beat's
     pill often holds several notes, so the ring on the pill alone does
     not say which (the user, 2026-10-26). Drawn as the Notation page
     draws it (staff.js: two soft discs of Do's colour under the ink),
     and under the same switch, View → Light up selected/played: Note or
     Both; Box and Off leave only the pill's ring. */
  function glowNote(beat, stack) {
    const light = SW.settings.view ? SW.settings.view.playLight : 'note';
    if (light !== 'note' && light !== 'both') return;
    const m = beat.closest('.rp-measure');
    const svg = m && m.querySelector('.rp-notes svg');
    if (!svg) return;
    const line = stack.closest('.notation-line');
    const ev = SW.timing.lineEvents(line).events.find(e => e.stack === stack);
    if (!ev) return;
    const c = ev.start / CELL - Number(m.dataset.c0);
    // the piece drawn at the column's start, or the one it is inside (a tie chain drawn as one sound)
    const pieces = Array.from(svg.querySelectorAll('g[data-a]'));
    let g = pieces.find(p => Number(p.dataset.a) === c);
    if (!g) g = pieces.filter(p => Number(p.dataset.a) < c).pop();
    if (!g) return;
    const ink = g.querySelector('.head') || g;
    const r = ink.getBoundingClientRect();
    if (!r.width) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const pt = new DOMPoint(r.left + r.width / 2, r.top + r.height / 2).matrixTransform(ctm.inverse());
    const vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.height;
    const ss = (vb || parseFloat(svg.getAttribute('height')) || 0) / 6.9;        // the picture is 6.9 staff spaces tall
    if (!ss) return;
    const colour = SW.settings.lightColour ? SW.settings.lightColour() : '#9C168E';
    const NS = 'http://www.w3.org/2000/svg';
    [[1.7, 0.2], [1.15, 0.45]].forEach(([k, op]) => {
      const disc = document.createElementNS(NS, 'circle');
      disc.setAttribute('class', 'rp-glow');
      disc.setAttribute('cx', pt.x.toFixed(1));
      disc.setAttribute('cy', pt.y.toFixed(1));
      disc.setAttribute('r', (ss * k).toFixed(1));
      disc.setAttribute('fill', colour);
      disc.setAttribute('opacity', String(op));
      svg.insertBefore(disc, svg.firstChild);                                   // behind every piece of ink
    });
  }
  let aim = null, aimAt = 0;                 // where the last follow scroll was sent (mark)
  function mark() {
    if (el.hidden) return;
    el.querySelectorAll('.rp-circles.sel, .rp-circles.playing').forEach(b => b.classList.remove('sel', 'playing'));
    el.querySelectorAll('.rp-notes .rp-glow').forEach(d => d.remove());
    const note = SW.score.getActiveNote();
    const stack = note && note.closest('.harmony-stack');
    const beat = beatElFor(stack);
    if (!beat) return;
    beat.classList.add(S.playing ? 'playing' : 'sel');
    glowNote(beat, stack);
    if (S.playing && stage && SW.settings.view && SW.settings.view.followScroll !== false) {
      // PARTS / CHORDS (the user, 2026-11-03: the whole system stays in view while it plays): the
      // bar's stack — its chords, every part over and under the circles — is what must be seen
      const box = beat.closest('.rp-stack');
      const sr = stage.getBoundingClientRect(), H = stage.clientHeight;
      const b = beat.getBoundingClientRect();
      if (!box) {
        if (b.top < sr.top + 8 || b.bottom > sr.top + H - 8) stage.scrollTo({ top: stage.scrollTop + (b.top - sr.top) - sr.height * 0.3, behavior: 'smooth' });
      } else {
        const r = box.getBoundingClientRect(), h = r.bottom - r.top;
        const fits = h <= H;
        // too tall for the stage: from its top, unless that hides the circles playing
        if (fits ? r.top < sr.top - 1 || r.bottom > sr.top + H + 1 : b.top < sr.top + 8 || b.bottom > sr.top + H - 8) {
          let at = h + 16 <= H ? Math.max(8, Math.min(H * 0.3, (H - h) * 0.4)) : fits ? (H - h) / 2 : 8;   // the stack's top this far down
          if (!fits && b.bottom - r.top + at > H - 8) at = H - 8 - (b.bottom - r.top);
          const top = Math.round(stage.scrollTop + (r.top - sr.top) - at), now = performance.now();
          if (aim === null || Math.abs(top - aim) > 2 || now - aimAt >= 700) {      // not again while a smooth scroll is on its way there
            aim = top;
            aimAt = now;
            stage.scrollTo({ top, behavior: 'smooth' });
          }
        }
      }
    }
  }

  /* ================= gestures ================= */
  function current(li) {
    const line = lines()[li];
    return line ? lineData(line) : null;
  }
  function pour(d, cells, focus, opts) {
    const changedIt = F.applyCells(d.line, cells, focus, opts);
    const note = SW.score.getActiveNote();
    if (changedIt && note && !note.classList.contains('rest-note')) SW.score.soundNote(note);
    if (!changedIt) render();
    return changedIt;
  }
  /* the beats shown in sixteenths go with their bars when a bar is put in (`by` > 0)
     or taken out (`by` < 0) at cell `from`: the beats after it are other cells now */
  function moveFine(li, from, by) {
    const moved = [];
    fine.forEach(key => {
      const [l, c] = key.split(':').map(Number);
      if (l !== li || c < Math.min(from, from + by)) return;
      fine.delete(key);
      if (c >= from) moved.push(li + ':' + (c + by));                    // a taken-out bar's own beats go
    });
    moved.forEach(key => fine.add(key));
  }
  /* an empty bar (a bar of rests) put in at cell `at`; a sound held into there is cut cleanly */
  function insertBar(cells, at, BAR) {
    cells = cells.slice();
    while (cells.length < at) cells.push({ t: 'fill' });
    const bar = [];
    for (let i = 0; i < BAR; i++) bar.push({ t: i ? 'rest' : 'reston' });
    cells.splice(at, 0, ...bar);
    const after = at + BAR;
    if (after < cells.length && cells[after].t === 'hold') cells[after] = Object.assign({}, cells[after], { t: 'on' });
    if (after < cells.length && cells[after].t === 'bhold') cells[after] = Object.assign({}, cells[after], { t: 'bon' });
    return cells;
  }
  function deleteBar(cells, at, BAR) {
    cells = cells.slice();
    const a = Math.max(0, at);                // a pick-up bar begins before the line: only its own cells go
    cells.splice(a, BAR - (a - at));
    at = a;
    if (at < cells.length && cells[at] && cells[at].t === 'hold') cells[at] = Object.assign({}, cells[at], { t: 'on' });
    if (at < cells.length && cells[at] && cells[at].t === 'bhold') cells[at] = Object.assign({}, cells[at], { t: 'bon' });
    if (at < cells.length && cells[at] && cells[at].t === 'rest') cells[at] = Object.assign({}, cells[at], { t: 'reston' });
    return cells;
  }

  /* ================= typing a word (2026-10-26) =================
     A double-click (a double tap) on a note, or in the words' row under
     it, opens its word in a box under it, as on the Notation page: Enter
     or a click elsewhere keeps it, Esc lets it go, Space at its end keeps
     it and opens the next word. The words are the song's (score.js
     setWordAt), so a word given to a connected note makes it a syllable
     of its own. Live whenever the words may change, hat or not, like the
     circles. */
  const ownWord = stack => {
    const syl = stack.closest('.syllable');
    const first = syl && syl.querySelector('.notes-container > .harmony-stack') === stack;
    const t = first ? ((syl.querySelector('.text') || {}).textContent || '').trim() : '';
    return t === '-' ? '' : t;
  };
  /* the column (harmony-stack) of the note drawn nearest x in a bar, or null
     (none within `reach` px, 40 × bs if not given); a tied piece belongs to the
     note it goes on from; `rests`: a rest counts too (its rest column) */
  function stackNear(m, clientX, rests, reach) {
    const line = lines()[Number(m.dataset.line)];
    if (!line) return null;
    let best = null, bd = Infinity;
    m.querySelectorAll('.rp-notes g[data-a]' + (rests ? '' : ':not(.is-rest)')).forEach(g => {
      const r = (g.querySelector('.head') || g).getBoundingClientRect();
      const d = Math.abs(clientX - (r.left + r.width / 2));
      if (d < bd) { bd = d; best = g; }
    });
    if (!best || bd > (reach || 40 * bs())) return null;
    const at = (Number(m.dataset.c0) + Number(best.dataset.a)) * CELL;
    const rest = best.classList.contains('is-rest');
    const evs = SW.timing.lineEvents(line).events.filter(ev => ev.start <= at && (rest || !ev.rest));
    const ev = evs[evs.length - 1];
    return ev && !!ev.rest === rest ? ev.stack : null;          // a rest after the line's music has no column
  }
  /* where a column's word goes: the words' row and grid column of the slot its note starts on */
  function wordSlot(stack) {
    const line = stack.closest('.notation-line');
    const li = lines().indexOf(line);
    const ev = li >= 0 && SW.timing.lineEvents(line).events.find(x => x.stack === stack);
    if (!ev) return null;
    const c = ev.start / CELL;
    const circ = Array.from(el.querySelectorAll('.rp-circles[data-line="' + li + '"]')).find(b => c >= Number(b.dataset.c0) && c < Number(b.dataset.c1));
    const row = circ && circ.parentElement.querySelector('.rp-words[data-b="' + circ.dataset.b + '"]');
    if (!row) return null;
    const span = perBeat() / (Number(circ.style.getPropertyValue('--slots')) || 2);
    return { row, col: Math.floor((c - Number(circ.dataset.c0)) / span) + 1 };
  }
  function openWord(e) {
    // as on the Notation page: in Edit, with the words free — the lock with the box shut, and
    // Present, end Edit (bug report M9: the word was saved past both)
    if (!S.editing || !SW.settings.can('words')) return false;
    const t = document.elementFromPoint(e.clientX, e.clientY) || e.target;     // the page may have been redrawn under the pointer
    const m = t.closest('.rp-measure');
    if (!m || !t.closest('.rp-notes, .rp-words') || t.closest('.rp-word-input')) return false;
    const stack = stackNear(m, e.clientX);
    if (!stack) return false;
    if (typing) keepWord(false);
    typing = { stack, value: ownWord(stack) };
    SW.bus.emit('words:typing', { on: true });
    openBox();
    return true;
  }
  function openBox() {
    const slot = typing && document.contains(typing.stack) && wordSlot(typing.stack);
    if (!slot) { typing = null; SW.bus.emit('words:typing', { on: false }); return; }   // its note is gone
    const word = slot.row.querySelector('.rp-word[data-col="' + slot.col + '"]');
    if (word) word.hidden = true;
    const box = document.createElement('input');
    box.type = 'text';
    box.className = 'rp-word-input';
    box.style.gridColumn = String(slot.col);
    box.value = typing.value;
    box.setAttribute('aria-label', 'The word for this note');
    const fit = () => { box.size = Math.max(3, box.value.length + 1); };
    fit();
    slot.row.appendChild(box);
    box.focus();
    if (typing.sel) box.setSelectionRange(typing.sel[0], typing.sel[1]);
    else box.select();
    box.addEventListener('input', fit);
    box.addEventListener('blur', () => { if (!redrawing) keepWord(false); });
    box.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); keepWord(false); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); dropWord(); }
      else if (e.key === ' ' && box.selectionStart === box.value.length && box.selectionEnd === box.value.length) { e.preventDefault(); keepWord(true); }
    });
  }
  /* the box taken out (its blur keeps nothing): what was typed in it */
  function takeBox(t) {
    const box = el.querySelector('.rp-word-input');
    if (!box) return t.value;
    redrawing = true;
    box.remove();
    redrawing = false;
    return box.value;
  }
  /* the word goes into the song; `next`: the next word opens */
  function keepWord(next) {
    const t = typing;
    if (!t) return;
    typing = null;
    const value = takeBox(t);
    const syl = S.editing && SW.settings.can('words') ? SW.score.setWordAt(t.stack, value) : null;
    if (next && syl) {
      const all = Array.from(SW.score.getAllSyllables());
      const after = all[all.indexOf(syl) + 1];
      const stack = after && after.querySelector('.notes-container > .harmony-stack');
      if (stack) typing = { stack, value: ownWord(stack) };
    }
    if (!typing) SW.bus.emit('words:typing', { on: false });
    render();
  }
  function dropWord() {
    if (!typing) return;
    takeBox(typing);
    typing = null;
    SW.bus.emit('words:typing', { on: false });
    render();
  }

  el.addEventListener('dblclick', e => {
    if (performance.now() - tapOpenAt < 600) return;           // already opened by the double tap
    if (openWord(e)) e.stopPropagation();
  });
  /* a double tap (a finger, a pen): the browser sends no dblclick for touches everywhere */
  let lastTap = null;
  el.addEventListener('pointerup', e => {
    if (e.pointerType === 'mouse') return;
    if (!e.target.closest('.rp-notes, .rp-words') || e.target.closest('.rp-word-input')) { lastTap = null; return; }
    const now = performance.now();
    if (lastTap && now - lastTap.t < 420 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 28) {
      lastTap = null;
      if (openWord(e)) tapOpenAt = now;
    } else lastTap = { t: now, x: e.clientX, y: e.clientY };
  });

  el.addEventListener('mousedown', e => {
    // a button keeps the focus where it is; so does the tap that just opened a word (its mousedown would close it)
    if (e.target.closest('button') || performance.now() - tapOpenAt < 500) e.preventDefault();
  });
  el.addEventListener('click', e => {
    e.stopPropagation();
    if (performance.now() - tapOpenAt < 500 || e.target.closest('.rp-word-input')) return;
    // what this click shuts first (a word being typed, a menu): then it does only that
    const shutSomething = !!typing || (SW.ui.isPopoverOpen && SW.ui.isPopoverOpen());
    if (typing) keepWord(false);                               // a button does not take the focus: the word is kept here
    SW.ui.closeAllPopovers();
    const b = e.target.closest('button');
    if (!b) {
      // a note, or the word under it: that note is selected and sounds, as on the
      // other pages (it used to be the bar's first note — user, 2026-10-26); Play starts there
      const m = e.target.closest('.rp-measure');
      if (m && e.target.closest('.rp-notes, .rp-words')) {
        const stack = stackNear(m, e.clientX, true, Infinity);
        const note = stack && stack.querySelector('.note');
        if (note) SW.score.setNoteAsActive(note, true);
        return;
      }
      // anywhere else on the page that nothing takes: the selected note lets go (score.js A TAP ON NOTHING LETS GO)
      if (!shutSomething && SW.score.tapOnNothing) SW.score.tapOnNothing(e);
      return;
    }
    if (b.disabled) return;
    if (!live()) return;
    const holder = b.closest('[data-line]');
    const li = Number(holder ? holder.dataset.line : -1);
    const d = current(li);
    if (!d) return;
    const cells = d.cells, PB = perBeat();
    if (b.dataset.fine !== undefined) {
      const c0 = Number(b.dataset.fine), key = li + ':' + c0;
      if (fine.has(key) || F.needsSixteenths(cells, c0, c0 + PB)) {
        fine.delete(key);
        if (F.needsSixteenths(cells, c0, c0 + PB)) pour(d, F.coarsen(cells, c0, c0 + PB), c0);
        else render();
      } else { fine.add(key); render(); }
      return;
    }
    if (b.dataset.join !== undefined) {
      const c1 = Number(b.dataset.join);
      pour(d, F.toggleJoin(cells, c1, Number(b.dataset.end)), c1 - 1);
      return;
    }
    if (b.dataset.cell !== undefined) {
      const c = Number(b.dataset.cell), span = Number(b.dataset.span) || 1;
      const circ = b.closest('.rp-circles');
      const c0 = Math.max(0, Number(circ.dataset.c0)), c1 = Number(circ.dataset.c1);
      const cell = cells[c] || { t: 'fill' };
      // where a word's own rest begins: the word sounds again (the pitch its rest kept)
      if (silentStart(cell, c)) {
        const stack = F.stackAt(d.line, d.model, cell.item.cols[0]);
        if (stack && SW.score.unrestColumn(stack)) return;
      }
      const wasBlock = cell.t === 'bon' || cell.t === 'bhold';
      const spare = d.cs.st.items.filter(it => it.wait).length;                // pitches waiting for a beat
      let next = F.tapSlot(cells, c, span, c0, c1, spare);
      if (wasBlock && c === c0) next = F.tapSlot(next, c, span, c0, c1, spare);     // written, then the tap itself: one tap does both
      // a lesson that locks the notes: silence past the melody's last note, with nothing to lengthen (flow.js R2)
      if (SILENCE[cell.t] && next.every((x, i) => x.t === (cells[i] || { t: 'fill' }).t)) { SW.ui.toast(NO_NOTE_MSG); return; }
      if (!pour(d, next, c) && F.emptied()) SW.ui.toast('This is the line\'s only note — delete the line in Edit instead');
      return;
    }
    if (b.classList.contains('rp-add') || b.classList.contains('rp-del')) {
      const k = Number(b.dataset.bar);
      const at = k * d.BAR - d.shiftC;
      if (b.classList.contains('rp-add')) {
        // after a line's last bar cut short by the next line's pick-up: in where the pick-up begins (one bar more, not two)
        const ins = Math.max(0, Math.min(at + d.BAR, d.endC));
        if (pour(d, insertBar(cells, ins, d.BAR), ins)) moveFine(li, ins, d.BAR);
      } else {
        const a = Math.max(0, at), z = at + d.BAR;
        // nothing of the line outside this bar: there would be nothing left (bug report 1f — flow.js apply
        // will not pour a line empty)
        const alone = !cells.some((c, i) => (i < a || i >= z) && c.t !== 'fill');
        // the pick-up's bar: the pick-up goes with it, as the staff's × takes it, so the line starts on
        // the downbeat and its beats stay on the beat (bug report H8: they all moved onto the "and")
        const unpick = k === 0 && d.cs.shift > 0;
        if (pour(d, deleteBar(cells, at, d.BAR), a, { unpick })) moveFine(li, z, a - z);
        else if (alone || F.emptied()) SW.ui.toast('This is the line\'s only bar — delete the line in Edit instead');
      }
    }
  });

  /* ================= when to redraw ================= */
  let timer = 0;
  function schedule() { clearTimeout(timer); timer = setTimeout(render, 20); }
  ['score:changed', 'score:loaded', 'view:changed', 'layout:changed', 'meter:changed', 'policy:changed', 'key:changed', 'scale:changed', 'present:changed', 'mode:changed', 'parts:shown'].forEach(evt => SW.bus.on(evt, schedule));
  SW.bus.on('score:loaded', () => fine.clear());
  SW.bus.on('mode:changed', () => { if (typing && !S.editing) dropWord(); });     // Edit ended (the lock, Present): the word is let go (M9)
  SW.bus.on('selection', mark);
  SW.bus.on('play:changed', mark);
  window.addEventListener('resize', () => { if (!el.hidden) schedule(); });

  render();
  SW.rhythmPage = { render };
})();
