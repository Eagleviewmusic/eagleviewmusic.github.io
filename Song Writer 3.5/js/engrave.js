/* ==========================================================================
   Song Writer — engrave.js
   --------------------------------------------------------------------------
   SW.engrave draws the two pictures the note-value preview needs:

     value(id)      one note value on its own — the picture on a Value
                    circle and the mark in a Pitch block
     tied(ids)      note values in a row, tied — one sound (pitch-marks.js)
     staff(spec)    a treble staff with one block written on it: the right
                    letter on the right line, ledger lines, accidental,
                    stem, flag, dot or rest — "a quarter-note G"

   and (2.5) the Chord Progression window's Pre-built rhythms:

     rhythm(cells, opts)   a rhythm on one line, beamed and tied
     spellBeats(n, comp)   n whole beats in the meter family's values

   Both use the Leland glyphs every Eagle View notation app uses
   (lib/notation/glyphs-leland.js, copied from notation assets/). The
   rhythm engine in that folder draws rhythm on a single line; pitch on a
   staff is new here, so it gets its own small drawing code instead of
   bending the rhythm engine to a job it was not built for.

   Glyph outlines are in font units, 360 to a staff space, y pointing down,
   with the glyph's own origin at (0, 0). `at()` puts that origin at a
   point; `boxAt()` puts the top-left of the outline's box there.
   ========================================================================== */
(function () {
  'use strict';
  const SW = window.SW;
  const G = (typeof GLYPHS_LELAND !== 'undefined') ? GLYPHS_LELAND : null;
  const UNITS = 360;
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

  const n2 = v => Number(Number(v).toFixed(2));

  function at(name, x, y, k, cls) {
    const g = G && G[name];
    if (!g) return '';
    return '<path class="' + (cls || name) + '" transform="translate(' + n2(x) + ' ' + n2(y) + ') scale(' + n2(k * 1000) / 1000 + ')" d="' + g.d + '"/>';
  }
  function boxAt(name, x, y, k, cls, vScale) {
    const g = G && G[name];
    if (!g) return '';
    const sy = vScale === undefined ? k : k * vScale;
    return '<path class="' + (cls || name) + '" transform="translate(' + n2(x) + ' ' + n2(y) + ') scale(' + n2(k * 1e5) / 1e5 + ' ' + n2(sy * 1e5) / 1e5 + ') translate(' + n2(-g.x0) + ' ' + n2(-g.y0) + ')" d="' + g.d + '"/>';
  }
  const gw = (name, k) => (G && G[name] ? G[name].w * k : 0);
  const gh = (name, k) => (G && G[name] ? G[name].h * k : 0);

  function headFor(v) {
    return v.base === 'w' ? 'noteheadWhole' : v.base === 'h' ? 'noteheadHalf' : 'noteheadBlack';
  }
  function flagsFor(v) { return v.base === 'e' ? 1 : v.base === 's' ? 2 : 0; }
  function restFor(v) {
    return { w: 'restWhole', h: 'restHalf', q: 'restQuarter', e: 'rest8th', s: 'rest16th' }[v.base];
  }

  function svg(w, h, body, cls) {
    return '<svg class="' + (cls || 'engraving') + '" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n2(w) + ' ' + n2(h) +
      '" width="' + n2(w) + '" height="' + n2(h) + '" fill="currentColor" stroke="none" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  /* ---------------------------------------------------------------
     value(id, { height, rest }) — a note value with an up-stem, or its
     rest, standing alone. Height is the whole picture's height in px.
     --------------------------------------------------------------- */
  function value(id, opts) {
    if (!G) return '';
    const o = opts || {};
    const v = SW.values.byId(id);
    const H = o.height || 30;
    const SS = H / 4.6;
    const k = SS / UNITS;
    const parts = [];
    let W;

    if (o.rest) {
      const name = restFor(v);
      const rw = gw(name, k), rh = gh(name, k);
      const cy = H * 0.55;
      W = rw + (v.dotted ? SS * 1.1 : 0) + 4;
      parts.push(boxAt(name, 2, cy - rh / 2, k));
      if (v.dotted) parts.push(boxAt('augmentationDot', 2 + rw + SS * 0.35, cy - SS * 0.55 - gh('augmentationDot', k) / 2, k));
      return svg(W, H, parts.join(''), 'engraving value-pic');
    }

    const one = noteParts(v, 2, H, SS, k);
    return svg(one.end, H, one.parts.join(''), 'engraving value-pic');
  }
  /* a note with its stem, flag and dot, its head's left edge at x: { parts, hw, noteY, end } */
  function noteParts(v, x, H, SS, k) {
    const parts = [];
    const head = headFor(v);
    const hw = gw(head, k);
    const noteY = H - SS * 0.62;
    parts.push(at(head, x, noteY, k));
    const flags = flagsFor(v);
    let W = x + hw + 2;
    if (v.base !== 'w') {
      const stemW = Math.max(1.3, SS * 0.16);
      const stemTop = noteY - SS * 3.2;
      const stemX = x + hw - stemW;
      parts.push('<rect x="' + n2(stemX) + '" y="' + n2(stemTop) + '" width="' + n2(stemW) + '" height="' + n2(noteY - stemTop) + '"/>');
      if (flags) {
        const fname = flags === 2 ? 'flag16thUp' : 'flag8thUp';
        const room = (noteY - SS * 0.5) - stemTop;
        const vs = Math.min(1, room / gh(fname, k));
        parts.push(boxAt(fname, stemX, stemTop, k, 'flag', vs));
        W = Math.max(W, stemX + gw(fname, k) + 2);
      }
    }
    if (v.dotted) {
      const dx = x + hw + SS * 0.35;
      parts.push(boxAt('augmentationDot', dx, noteY - SS * 0.12 - gh('augmentationDot', k) / 2, k));
      W = Math.max(W, dx + gw('augmentationDot', k) + 2);
    }
    return { parts, hw, noteY, end: W };
  }

  /* ---------------------------------------------------------------
     tied(ids, { height }) — the values of one sound in a row, each tied to
     the next. `height` is a note's own, as in value(); the arcs hang below
     it, so with more than one value the picture is TIE_ROOM taller. One
     value alone is value()'s picture. Drawn in a box narrower than itself
     it shrinks onto its foot.
     --------------------------------------------------------------- */
  const TIE_ROOM = 0.9 / 4.6;               // of a note's height (style.css .value-mark.tied)
  function tied(ids, opts) {
    if (!G) return '';
    const H = (opts && opts.height) || 30;
    const SS = H / 4.6, k = SS / UNITS;
    const parts = [], heads = [];
    let end = 2;
    ids.forEach((id, i) => {
      const x = i ? end + SS * 0.25 : 2;
      const one = noteParts(SW.values.byId(id), x, H, SS, k);
      parts.push(one.parts.join(''));
      heads.push({ x: x + one.hw / 2, y: one.noteY });
      end = one.end;
    });
    for (let i = 1; i < heads.length; i++) {
      const a = heads[i - 1], b = heads[i], y = a.y + SS * 0.72, m = (a.x + b.x) / 2;
      parts.push('<path class="tie" d="M' + n2(a.x) + ' ' + n2(y) + 'Q' + n2(m) + ' ' + n2(y + SS * 1.5) + ' ' + n2(b.x) + ' ' + n2(y) +
        'Q' + n2(m) + ' ' + n2(y + SS * 0.95) + ' ' + n2(a.x) + ' ' + n2(y) + 'Z"/>');
    }
    return svg(end, H * (ids.length > 1 ? 1 + TIE_ROOM : 1), parts.join(''), 'engraving value-pic')
      .replace('<svg ', '<svg preserveAspectRatio="xMidYMax meet" ');
  }

  /* ---------------------------------------------------------------
     staff({ notes: [{letter, alter, octave}], value, rest, ss })

     A treble staff wide enough for the clef and one chord. `notes` are
     spelled pitches (SW.music.spellNote) — several make a harmony stack
     on one stem. Accidentals are written on every altered note: the
     preview has no key signature, so it spells each pitch in full.
     --------------------------------------------------------------- */
  function step(letter, octave) { return LETTERS.indexOf(letter) + 7 * octave; }
  const E4 = step('E', 4);          // bottom line
  const B4 = step('B', 4);          // middle line
  const ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };

  function staff(spec) {
    if (!G) return '';
    const s = spec || {};
    const SS = s.ss || 6;
    const k = SS / UNITS;
    const v = SW.values.byId(s.value || 'q');
    const notes = (s.notes || []).slice().sort((a, b) => step(a.letter, a.octave) - step(b.letter, b.octave));

    const steps = notes.map(n => step(n.letter, n.octave));
    const lo = steps.length ? Math.min.apply(null, steps) : B4;
    const hi = steps.length ? Math.max.apply(null, steps) : B4;
    const stemDown = !s.rest && steps.length && ((lo + hi) / 2) >= B4;

    // room above and below the staff for ledger lines and stems
    const above = Math.max(4.2, (hi - (E4 + 8)) / 2 + (stemDown ? 1.5 : 4.2));
    const below = Math.max(2.4, (E4 - lo) / 2 + (stemDown ? 4.2 : 1.6));
    const H = (above + 4 + below) * SS;
    const bottomLine = (above + 4) * SS;
    const yOf = st => bottomLine - (st - E4) * SS / 2;

    const clefX = SS * 0.6;
    const clefW = gw('gClef', k);
    const accW = notes.some(n => n.alter) ? SS * 1.5 : 0;
    const noteX = clefX + clefW + SS * 1.2 + accW;
    const head = s.rest ? null : headFor(v);
    const hw = head ? gw(head, k) : gw(restFor(v), k);
    const W = s.width || (noteX + hw + SS * 4.2);

    const parts = [];
    // staff lines
    const lineW = Math.max(0.8, SS * 0.13);
    for (let i = 0; i < 5; i++) {
      const y = bottomLine - i * SS;
      parts.push('<rect class="staff-line" x="0" y="' + n2(y - lineW / 2) + '" width="' + n2(W) + '" height="' + n2(lineW) + '"/>');
    }
    // clef: its origin sits on the G line
    parts.push(at('gClef', clefX, yOf(step('G', 4)), k, 'clef'));

    if (s.rest || !notes.length) {
      const name = restFor(v);
      const originY = name === 'restWhole' ? yOf(step('D', 5)) : yOf(B4);
      parts.push(at(name, noteX, originY, k, 'rest'));
      if (v.dotted) parts.push(boxAt('augmentationDot', noteX + gw(name, k) + SS * 0.4, yOf(B4) - SS * 0.5 - gh('augmentationDot', k) / 2, k));
      return svg(W, H, parts.join(''), 'engraving staff-pic');
    }

    // ledger lines
    const ledgerW = hw + SS * 0.9;
    const ledgerAt = st => '<rect class="ledger" x="' + n2(noteX - SS * 0.45) + '" y="' + n2(yOf(st) - lineW / 2) + '" width="' + n2(ledgerW) + '" height="' + n2(lineW) + '"/>';
    for (let st = E4 - 2; st >= lo; st -= 2) parts.push(ledgerAt(st));
    for (let st = E4 + 10; st <= hi; st += 2) parts.push(ledgerAt(st));

    // noteheads — a second in a stack steps aside so both heads show
    let prev = null;
    const heads = notes.map((n, i) => {
      const st = steps[i];
      let dx = 0;
      if (prev !== null && st - prev.st === 1 && !prev.moved) dx = stemDown ? -hw + SS * 0.1 : hw - SS * 0.1;
      const h = { st, dx, moved: dx !== 0, n };
      prev = h;
      return h;
    });
    heads.forEach(h => {
      parts.push(at(head, noteX + h.dx, yOf(h.st), k, 'head'));
      const acc = ACC[String(h.n.alter)] || '';
      if (acc) {
        parts.push('<text class="acc" x="' + n2(noteX - SS * 0.35) + '" y="' + n2(yOf(h.st) + SS * 0.62) +
          '" font-size="' + n2(SS * 2.3) + '" text-anchor="end" font-family="\'Noto Serif\', \'Times New Roman\', serif">' + acc + '</text>');
      }
      if (v.dotted) {
        const dotY = (h.st % 2 === E4 % 2) ? yOf(h.st) - SS * 0.5 : yOf(h.st);
        parts.push(boxAt('augmentationDot', noteX + hw + SS * 0.45 + Math.max(0, h.dx), dotY - gh('augmentationDot', k) / 2, k));
      }
    });

    // stem and flag
    if (v.base !== 'w') {
      const stemW = Math.max(1.2, SS * 0.14);
      const flags = flagsFor(v);
      if (stemDown) {
        const stemX = noteX;
        const top = yOf(hi);
        const bottom = yOf(lo) + SS * 3.4;
        parts.push('<rect class="stem" x="' + n2(stemX) + '" y="' + n2(top) + '" width="' + n2(stemW) + '" height="' + n2(bottom - top) + '"/>');
        if (flags) {
          const fname = flags === 2 ? 'flag16thDown' : 'flag8thDown';
          parts.push(boxAt(fname, stemX, bottom - gh(fname, k), k, 'flag'));
        }
      } else {
        const stemX = noteX + hw - stemW;
        const bottom = yOf(lo);
        const top = yOf(hi) - SS * 3.4;
        parts.push('<rect class="stem" x="' + n2(stemX) + '" y="' + n2(top) + '" width="' + n2(stemW) + '" height="' + n2(bottom - top) + '"/>');
        if (flags) {
          const fname = flags === 2 ? 'flag16thUp' : 'flag8thUp';
          parts.push(boxAt(fname, stemX, top, k, 'flag'));
        }
      }
    }
    return svg(W, H, parts.join(''), 'engraving staff-pic');
  }

  /* The pitch a spelled note reads as, for captions: "G4", "F♯5". */
  function pitchName(n) {
    return n.letter + (ACC[String(n.alter)] || '') + n.octave;
  }

  /* ---------------------------------------------------------------
     rhythm(cells, { perBeat, barCells, compound, top, bottom, ss })

     A rhythm on one line, as a percussion part is written. `cells` is
     track.js's string, a sixteenth to a cell: X a strike, O ringing on,
     R silence. It is written the way a reader expects — a note from a
     beat that lasts whole beats is one value (𝅗𝅥, 𝅗𝅥., ♩. in compound),
     ♩. ♪ in simple time stays dotted, the off-beat quarter of ti-ta-ti
     stays one note, anything else over a beat line is tied; a beat's
     eighths and sixteenths are beamed together; a silent bar is a whole
     rest. Beats are spaced evenly, so the lines of a list line up beat
     under beat. `top`/`bottom`: the time signature at its start.
     The Rhythm page (2026-10-25, rhythm-page.js) places the pieces on its
     circles instead: `xAt(cell)` → the centre x of the slot holding that
     cell, `width` the box; then no bar lines are drawn (the page has its
     own), and every piece's parts come wrapped in <g data-a="cell">, so
     the page can colour a head by its pitch; `from`: pieces starting
     before that cell are left out (a pick-up bar's open part); `tiedIn` /
     `tiedOut`: a note held over the bar line before / after — a tie arc
     from the picture's left edge into the first head, or from the last
     head out to the right edge.
     PITCH ON THE LINE (2026-12-16, the user: "the notes will go up and
     down, but … 75% less than they do on the real staff"): `yAt(cell)` →
     how far above the line the note starting on that cell sits, in staff
     spaces (below: negative). Its head, stem, flag, dot and ties move with
     it; rests stay on the line. A beam runs from its first stem to its
     last, sloped with the tune but never more than half a staff space,
     flat over a hill (an inner note above both ends), and lifted until no
     stem is shorter than an unbeamed one. No `yAt`: every head on the line
     and every beam flat — the picture is exactly what it was.
     The chord rhythms (2026-10-27, components/rhythm-box.js): `lead` —
     the cells start that many cells into their first bar (a chord from
     beat 2: its bar lines fall where the song's do, and the line starts
     at its first note); `to` — pieces from that cell on are left out (a
     chord that ends inside its last bar).
     --------------------------------------------------------------- */
  const CELL_TICKS = 6;
  const ORDER = ['w.', 'w', 'h.', 'h', 'q.', 'q', 'e.', 'e', 's'];
  const cellsOf = id => SW.values.byId(id).ticks / CELL_TICKS;
  function spellCells(n) {
    const out = [];
    let t = n * CELL_TICKS;
    while (t >= CELL_TICKS) {
      const id = ORDER.find(v => SW.values.byId(v).ticks <= t);
      out.push(id);
      t -= SW.values.byId(id).ticks;
    }
    return out;
  }
  /* whole beats, in the values a beat family has: 3 beats of 9/8 are 𝅗𝅥. ⁀ ♩., never 𝅝 ⁀ ♪ */
  const BEAT_VALUES = { simple: [[4, 'w'], [3, 'h.'], [2, 'h'], [1, 'q']], compound: [[4, 'w.'], [2, 'h.'], [1, 'q.']] };
  function spellBeats(n, comp) {
    const list = BEAT_VALUES[comp ? 'compound' : 'simple'];
    const out = [];
    while (n > 0) {
      const [b, id] = list.find(x => x[0] <= n);
      out.push(id);
      n -= b;
    }
    return out;
  }
  /* the written values: [{ a (cell), id, rest, tie (to the next), bar (a whole-bar rest) }] */
  /* cuts: cells where a run of rests must break — where the drawing begins
     (a lead, a pick-up's start: rhythm()). The silence before them is
     dropped from the drawing, and one rest spelled across both was dropped
     with it (a half-note pick-up whose first beat is a rest showed only its
     quarter note: bug report M6, 2026-11-22) */
  function rhythmPieces(cells, pb, bar, comp, cuts) {
    const n = cells.length;
    const pieces = [];
    const put = (a, ids, rest) => { ids.forEach(id => { pieces.push({ a, id, rest }); a += cellsOf(id); }); return a; };
    const cut = new Set((cuts || []).filter(c => c > 0));
    for (let i = 0; i < n;) {
      const rest = cells[i] === 'R';
      let j = i + 1;
      while (j < n && (rest ? cells[j] === 'R' : cells[j] === 'O') && !(rest && cut.has(j))) j++;
      const first = pieces.length;
      let a = i;
      while (a < j) {
        const z = Math.min(j, (Math.floor(a / bar) + 1) * bar);          // never over a bar line
        const off = a % pb, len = z - a;
        if (rest && a % bar === 0 && len === bar) { pieces.push({ a, id: 'w', rest, bar: true }); a = z; continue; }
        if (off === 0) {
          const one = spellCells(len);
          if (!comp && !rest && one.length === 1 && len > pb && len < 2 * pb) { a = put(a, one, rest); continue; }   // ♩.
          const whole = Math.floor(len / pb);
          a = put(a, whole ? spellBeats(whole, comp) : spellCells(len), rest);
          continue;
        }
        if (!comp && !rest && off === pb / 2 && len === pb) { a = put(a, ['q'], rest); continue; }       // ti-ta-ti
        a = put(a, spellCells(Math.min(z, a - off + pb) - a), rest);       // to the end of its beat
      }
      if (!rest) for (let q = first; q < pieces.length - 1; q++) pieces[q].tie = true;
      i = j;
    }
    return pieces;
  }
  function timeSigAt(top, bottom, x, lineY, SS, k) {
    const digits = s => String(s).split('').map(ch => 'timeSig' + ch);
    const widthOf = list => list.reduce((w, name) => w + gw(name, k), 0);
    const t = digits(top), b = digits(bottom);
    const W = Math.max(widthOf(t), widthOf(b));
    const row = (list, y) => {
      let xx = x + (W - widthOf(list)) / 2;
      return list.map(name => { const s = at(name, xx, y, k, 'timesig'); xx += gw(name, k); return s; }).join('');
    };
    return { svg: row(t, lineY - SS) + row(b, lineY + SS), w: W };
  }
  function rhythm(cells, opts) {
    if (!G) return '';
    const o = opts || {};
    // `lead` (2026-10-27): the cells string starts that far into its first bar (a chord from beat 2) — the bar lines fall where they do
    const lead = Math.max(0, Math.round(o.lead || 0));
    const str = 'R'.repeat(lead) + String(cells || '');
    const pb = o.perBeat || 4, bar = o.barCells || pb * 4, comp = !!o.compound;
    const SS = o.ss || 7, k = SS / UNITS;
    let pieces = rhythmPieces(str, pb, bar, comp, [lead, o.from || 0]);
    if (lead) pieces = pieces.filter(p => p.a >= lead);
    if (o.from) pieces = pieces.filter(p => p.a >= o.from);          // the Rhythm page: cells before a line's pick-up are not silence, they are before the line
    if (o.to !== undefined) pieces = pieces.filter(p => p.a < o.to);  // and nothing after a chord's end
    const nBeats = Math.max(1, Math.ceil(str.length / pb));
    const nBars = Math.ceil(str.length / bar);
    let dense = 0;
    for (let b = 0; b < nBeats; b++) dense = Math.max(dense, pieces.filter(p => !p.bar && p.a >= b * pb && p.a < (b + 1) * pb).length);
    const Wb = Math.max(SS * (comp ? 7.6 : 6.2), dense * SS * 2.1 + SS * 1.2);
    const lineY = SS * 4.6, H = lineY + SS * 2.3;
    const lineW = Math.max(0.9, SS * 0.13);
    const parts = [];

    let x0 = SS * 0.5;
    if (o.top && o.bottom) {
      const ts = timeSigAt(o.top, o.bottom, SS * 0.4, lineY, SS, k);
      parts.push(ts.svg);
      x0 = SS * 0.4 + ts.w + SS * 1.1;
    }
    const pad = SS * 0.9, barGap = SS * 0.6;
    const beatX0 = beat => x0 + Math.floor(beat * pb / bar) * barGap + beat * Wb;
    const shift = lead ? beatX0(Math.floor(lead / pb)) - x0 : 0;                     // the room the lead's beats would take: none
    const beatX = beat => beatX0(beat) - shift;                                         // where a beat's room starts
    const barEnd = bi => x0 + bi * barGap + ((bi + 1) * bar / pb) * Wb - shift;
    const hw = gw('noteheadBlack', k);
    // where each sits: by its time in the beat, but never nearer than a head and a little to the one before it or the next beat
    const minGap = hw + SS * 0.9;
    const inBeat = new Map();
    pieces.forEach(p => { if (p.bar) return; const b = Math.floor(p.a / pb); if (!inBeat.has(b)) inBeat.set(b, []); inBeat.get(b).push(p); });
    inBeat.forEach((list, b) => {
      const off = list.map(p => (p.a % pb) / pb * Wb);
      for (let i = 1; i < off.length; i++) off[i] = Math.max(off[i], off[i - 1] + minGap);
      for (let i = off.length - 1; i >= 0; i--) off[i] = Math.max(0, Math.min(off[i], (i + 1 < off.length ? off[i + 1] : Wb) - minGap));
      list.forEach((p, i) => { p.x = beatX(b) + pad + off[i]; });
    });
    const placed = typeof o.xAt === 'function';
    if (placed) pieces.forEach(p => { if (!p.bar) p.x = o.xAt(p.a) - hw / 2; });     // on the page's circles: x is the head's left
    const W = placed ? (o.width || barEnd(nBars - 1)) : barEnd(nBars - 1) + SS * 0.3 + lineW + SS * 0.3;

    // the line, and a bar line after each bar
    parts.push('<rect class="rl-line" x="0" y="' + n2(lineY - lineW / 2) + '" width="' + n2(placed ? W : W - SS * 0.3) + '" height="' + n2(lineW) + '"/>');
    if (!placed) for (let bi = 0; bi < nBars; bi++) {
      parts.push('<rect class="rl-bar" x="' + n2(barEnd(bi) + SS * 0.3) + '" y="' + n2(lineY - SS * 2) + '" width="' + n2(lineW * 1.2) + '" height="' + n2(SS * 4) + '"/>');
    }

    const stemW = Math.max(1.5, SS * 0.18);   // 30% heavier than before (user, 2026-10-25) — the Rhythm page's stems
    const stemLen = SS * 3.4;
    const dotH = gh('augmentationDot', k);
    const beamH = SS * 0.72;        // beams: print's 0.5, +20% and +20% again (user, 2026-10-25)
    // each head's height (PITCH ON THE LINE): a rest, or no yAt, sits on the line
    pieces.forEach(p => {
      const lift = (typeof o.yAt === 'function' && !p.rest && !p.bar) ? Number(o.yAt(p.a)) || 0 : 0;
      p.y = lineY - lift * SS;
    });
    // beam groups: a beat's flagged notes, side by side (a rest or a beat line ends one)
    const flagged = p => !p.rest && !p.bar && (SW.values.byId(p.id).base === 'e' || SW.values.byId(p.id).base === 's');
    const groups = [];
    pieces.forEach((p, i) => {
      if (!flagged(p)) return;
      const prev = pieces[i - 1];
      const g = groups[groups.length - 1];
      if (g && prev && g[g.length - 1] === prev && flagged(prev) && Math.floor(prev.a / pb) === Math.floor(p.a / pb)) g.push(p);
      else groups.push([p]);
    });
    const beamed = new Set();
    groups.forEach(g => { if (g.length > 1) g.forEach(p => beamed.add(p)); });
    // where each beam runs (PITCH ON THE LINE): g.at(x) = its top edge at x
    const stemX = p => p.x + hw - stemW;
    const natTop = p => p.y - stemLen;                 // an unbeamed stem's top
    const beamOf = new Map();
    groups.forEach(g => {
      if (g.length < 2) return;
      const f = g[0], l = g[g.length - 1];
      const x1 = stemX(f), x2 = stemX(l) + stemW;
      let slope = x2 > x1 ? (natTop(l) - natTop(f)) / (x2 - x1) : 0;
      if (g.slice(1, -1).some(p => natTop(p) < Math.min(natTop(f), natTop(l)) - 0.01)) slope = 0;   // a hill: flat
      const maxRise = SS * 0.5;
      if (Math.abs(slope * (x2 - x1)) > maxRise) slope = Math.sign(slope) * maxRise / (x2 - x1);
      let y0 = natTop(f);
      const short = Math.max(0, ...g.map(p => y0 + slope * (stemX(p) - x1) - natTop(p)));
      y0 -= short;                                      // no stem shorter than an unbeamed one
      const b = { x1, slope, at: x => y0 + slope * (x - x1) };
      g.forEach(p => beamOf.set(p, b));
    });
    const topOf = p => { const b = beamOf.get(p); return b ? b.at(stemX(p) + stemW / 2) : natTop(p); };
    // a beam from xa to xb, its top edge `dy` under the group's: a rect when flat (the old picture), else sloped
    const beamPiece = (b, xa, xb, dy) => {
      if (!b.slope) return '<rect class="beam" x="' + n2(xa) + '" y="' + n2(b.at(xa) + dy) + '" width="' + n2(xb - xa) + '" height="' + n2(beamH) + '"/>';
      const ya = b.at(xa) + dy, yb = b.at(xb) + dy;
      return '<path class="beam" d="M' + n2(xa) + ' ' + n2(ya) + ' L' + n2(xb) + ' ' + n2(yb) + ' L' + n2(xb) + ' ' + n2(yb + beamH) + ' L' + n2(xa) + ' ' + n2(ya + beamH) + 'Z"/>';
    };
    // a tie arc under two heads, from (sx, sy) to (ex, ey)
    const tieArc = (sx, sy, ex, ey) => {
      const mx = (sx + ex) / 2, my = (sy + ey) / 2;
      return '<path class="tie" d="M' + n2(sx) + ' ' + n2(sy) + ' Q' + n2(mx) + ' ' + n2(my + SS * 1.05) + ' ' + n2(ex) + ' ' + n2(ey) +
        ' Q' + n2(mx) + ' ' + n2(my + SS * 0.75) + ' ' + n2(sx) + ' ' + n2(sy) + 'Z"/>';
    };
    const tieY = p => p.y + SS * 0.55;

    pieces.forEach((p, i) => {
      const v = SW.values.byId(p.id);
      const x = p.x;
      const own = [];                       // this piece's parts, grouped when placed
      if (p.rest) {
        const name = restFor(v);
        if (p.bar) {
          const bi = Math.floor(p.a / bar);
          let cx;
          if (placed) cx = (o.xAt(bi * bar) + o.xAt(bi * bar + bar - 1)) / 2;
          else cx = (beatX(bi * bar / pb) + barEnd(bi)) / 2;
          own.push(at(name, cx - gw(name, k) / 2, lineY, k, 'rest'));
        } else {
          const rx = placed ? x + hw / 2 - gw(name, k) / 2 : x;      // a placed rest is centred on its circle
          own.push(at(name, rx, lineY, k, 'rest'));
          if (v.dotted) own.push(boxAt('augmentationDot', rx + gw(name, k) + SS * 0.35, lineY - SS * 0.5 - dotH / 2, k));
        }
      } else {
        const head = headFor(v);
        // the stem first, so the head sits over it (as on the Notation page — user, 2026-10-26)
        if (v.base !== 'w') {
          const sx = stemX(p), top = topOf(p);
          own.push('<rect class="stem" x="' + n2(sx) + '" y="' + n2(top) + '" width="' + n2(stemW) + '" height="' + n2(p.y - top) + '"/>');
          const flags = flagsFor(v);
          if (flags && !beamed.has(p)) own.push(boxAt(flags === 2 ? 'flag16thUp' : 'flag8thUp', sx, top, k, 'flag'));
        }
        own.push(at(head, x, p.y, k, 'head'));
        if (v.dotted) own.push(boxAt('augmentationDot', x + gw(head, k) + SS * 0.3, p.y - SS * 0.5 - dotH / 2, k));
        if (p.tie && pieces[i + 1]) {
          const q = pieces[i + 1];
          own.push(tieArc(x + hw * 0.8, tieY(p), q.x + hw * 0.2, tieY(q)));
        }
      }
      if (placed) parts.push('<g class="piece' + (p.rest ? ' is-rest' : '') + '" data-a="' + p.a + '">' + own.join('') + '</g>');
      else parts.push(own.join(''));
    });
    // a note held over the bar line, in or out (the Rhythm page draws one picture per bar)
    if (placed && o.tiedIn && pieces.length && !pieces[0].rest) {
      const first = pieces[0];
      parts.push(tieArc(Math.max(0, first.x - SS * 2.2), tieY(first), first.x + hw * 0.2, tieY(first)));
    }
    if (placed && o.tiedOut && pieces.length && !pieces[pieces.length - 1].rest) {
      const last = pieces[pieces.length - 1];
      parts.push(tieArc(last.x + hw * 0.8, tieY(last), Math.min(W, last.x + hw + SS * 2.2), tieY(last)));
    }
    // the beams: one across the group, a second over its sixteenths (a lone one gets a stub)
    groups.forEach(g => {
      if (g.length < 2) return;
      const b = beamOf.get(g[0]);
      const a = stemX(g[0]), z = stemX(g[g.length - 1]) + stemW;
      parts.push(beamPiece(b, a, z, 0));
      const dy2 = beamH + SS * 0.28;
      const sixteenth = p => SW.values.byId(p.id).base === 's';
      g.forEach((p, i) => {
        if (!sixteenth(p)) return;
        const next = g[i + 1], prev = g[i - 1];
        if (next && sixteenth(next)) {
          parts.push(beamPiece(b, stemX(p), stemX(next) + stemW, dy2));
        } else if (!(prev && sixteenth(prev))) {
          const stub = SS * 1.1;
          const sx = next ? stemX(p) : stemX(p) + stemW - stub;
          parts.push(beamPiece(b, sx, sx + stub, dy2));
        }
      });
    });
    return svg(W, H, parts.join(''), 'engraving rhythm-line');
  }

  SW.engrave = { value, tied, staff, rhythm, spellBeats, pitchName, available: !!G };
})();
