/* ==========================================================================
   Song Writer 3.5 — PICTURES BESIDE THE OPTIONS (2026-12-20, the user)

   "So many of these toggles could have a picture right above it change
   along with the option." Each choice in Sound/Look and Options gets a
   small drawing to the right of its name that shows what the choice does,
   and changes when the choice does: a quarter note lit for Light up, the
   notes with their names, melody vs. chords, the keyboard's lit keys.

   SW.optionPics.mount(el, kind, state, ctx) draws `kind` in `state` into
   el (an .opt-pic span; settings.js calls it from its syncs). When the
   state is not the one drawn last time, the new picture fades in.
   SW.optionPics.glyph('melody' | 'chords') is the small mark beside the
   Melody and Chords sound cards.

   Pictures are 96 × 48 (viewBox units = CSS px). Colours are the app's:
   heads in their letter's colour (core.js LETTER_COLORS), the selection's
   yellow box and Do-coloured glow (staff.js markBox / glowAt), the section
   colours (core.js LINE_COLORS), the keyboard's lit keys (keyboard-dock.js
   paint: a melody key full colour with its lamp, a chord's keys a pale
   wash with a full-colour lip). The layout's switches got theirs on
   2026-12-21, when Layout settings became Look → Style's On the page and
   Look → Detail (LOOK → STYLE: ON THE PAGE and LOOK → DETAIL, below).
   ========================================================================== */
(function () {
  'use strict';
  const M = SW.music;

  const INK = '#2B1D38', SOFT = '#5C4E6B', LINE = '#A99DB6', MUTE = '#B4A9C0';
  const ACCENT = '#9C168E', CHORD = '#9F4FFF', EDIT = '#F08A00';
  const SECTIONS = M.LINE_COLORS || ['#e3f2fd', '#fff8e1'];
  const W = 96, H = 48;
  const col = l => M.LETTER_COLORS[l] || INK;
  const n2 = v => Math.round(v * 100) / 100;

  const svg = (body, attrs) => '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (attrs || '') + ' aria-hidden="true" focusable="false">' + body + '</svg>';

  /* ---- a staff and its notes ---- */
  // five lines, `g` apart, the top one at `top`
  function staff(x0, x1, top, g, extra) {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const y = n2(top + i * g);
      s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="' + LINE + '" stroke-width=".8"' + (extra || '') + '/>';
    }
    return s;
  }
  // a step on the treble staff: E4 (the bottom line) is 0, F4 1, G4 2 …
  const yAt = (top, g, p) => top + 4 * g - p * g / 2;
  // a filled head, a stem, and the ledger lines it needs
  function note(cx, p, top, g, fill, o) {
    o = o || {};
    const k = g / 5;
    const cy = yAt(top, g, p);
    let s = ledgers(cx, p, top, g);
    if (o.whole) {
      s += '<ellipse cx="' + n2(cx) + '" cy="' + n2(cy) + '" rx="' + n2(4 * k) + '" ry="' + n2(2.8 * k) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width=".6" stroke-opacity=".55"/>'
        + '<ellipse cx="' + n2(cx) + '" cy="' + n2(cy) + '" rx="' + n2(1.8 * k) + '" ry="' + n2(1.15 * k) + '" transform="rotate(40 ' + n2(cx) + ' ' + n2(cy) + ')" fill="#fff"/>';
      return s;
    }
    s += '<ellipse cx="' + n2(cx) + '" cy="' + n2(cy) + '" rx="' + n2(3.3 * k) + '" ry="' + n2(2.5 * k) + '" transform="rotate(-20 ' + n2(cx) + ' ' + n2(cy) + ')" fill="' + fill + '" stroke="' + INK + '" stroke-width=".6" stroke-opacity=".55"/>';
    if (o.stem !== false) {
      const len = (o.len || 14) * k;
      const up = o.down ? false : true;
      const x = n2(up ? cx + 3 * k : cx - 3 * k);
      s += '<line x1="' + x + '" y1="' + n2(up ? cy - 0.6 : cy + 0.6) + '" x2="' + x + '" y2="' + n2(up ? cy - len : cy + len) + '" stroke="' + INK + '" stroke-width="' + n2(Math.max(0.7, 0.9 * k)) + '"/>';
    }
    return s;
  }
  function ledgers(cx, p, top, g) {
    let s = '';
    const k = g / 5;
    for (let q = -2; q >= p; q -= 2) s += hline(cx - 5.4 * k, cx + 5.4 * k, yAt(top, g, q));
    for (let q = 10; q <= p; q += 2) s += hline(cx - 5.4 * k, cx + 5.4 * k, yAt(top, g, q));
    return s;
  }
  const hline = (x0, x1, y) => '<line x1="' + n2(x0) + '" y1="' + n2(y) + '" x2="' + n2(x1) + '" y2="' + n2(y) + '" stroke="' + LINE + '" stroke-width=".8"/>';
  // a small dot of a note, for pictures of whole lines of music
  const dot = (cx, cy, fill, r) => '<ellipse cx="' + n2(cx) + '" cy="' + n2(cy) + '" rx="' + n2(r || 1.9) + '" ry="' + n2((r || 1.9) * 0.74) + '" transform="rotate(-20 ' + n2(cx) + ' ' + n2(cy) + ')" fill="' + fill + '"/>';
  const label = (x, y, t, size, fill, extra) => '<text x="' + n2(x) + '" y="' + n2(y) + '" text-anchor="middle" font-family="Nunito, system-ui, sans-serif" font-size="' + size + '" font-weight="800" fill="' + fill + '"' + (extra || '') + '>' + t + '</text>';
  const arrowHead = (x, y, dir, fill) => {
    const d = { down: [[-3, -3.5], [3, -3.5]], up: [[-3, 3.5], [3, 3.5]], left: [[3.5, -3], [3.5, 3]], right: [[-3.5, -3], [-3.5, 3]] }[dir];
    return '<path d="M' + n2(x) + ' ' + n2(y) + ' L' + n2(x + d[0][0]) + ' ' + n2(y + d[0][1]) + ' L' + n2(x + d[1][0]) + ' ' + n2(y + d[1][1]) + 'Z" fill="' + fill + '"/>';
  };
  // the speaker in a corner of the Sound pictures: waves when it is heard, a cross when not
  function speaker(on, cy) {
    cy = cy || 24;
    const c = on ? ACCENT : MUTE;
    let s = '<path d="M76 ' + (cy - 4) + 'h3.4l4.6-4v16l-4.6-4H76z" fill="' + c + '"/>';
    if (on) {
      s += '<path d="M87 ' + (cy - 3.5) + 'a5 5 0 0 1 0 7" fill="none" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>'
        + '<path d="M90 ' + (cy - 6.5) + 'a9 9 0 0 1 0 13" fill="none" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>';
    } else {
      s += '<path d="M87 ' + (cy - 3) + 'l6 6M93 ' + (cy - 3) + 'l-6 6" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round"/>';
    }
    return s;
  }
  const faded = (on, body) => on ? body : '<g opacity=".3">' + body + '</g>';

  /* ================= LOOK ================= */

  /* Scale: Justify width stretches the music to the window's edges; Fixed
     keeps it the size on the slider (ctx.pct) */
  function scale(state, ctx) {
    if (state === 'auto') {
      const g = 3.4, top = 21 - 2 * g;
      let s = staff(4, 92, top, g);
      [[12, 2, 'G'], [26, 3, 'A'], [40, 4, 'B'], [54, 3, 'A'], [68, 2, 'G'], [82, 0, 'E']].forEach(([x, p, l]) => { s += note(x, p, top, g, col(l), { len: 12 }); });
      s += '<line x1="6" y1="41" x2="90" y2="41" stroke="' + ACCENT + '" stroke-width="1.5"/>' + arrowHead(3, 41, 'left', ACCENT) + arrowHead(93, 41, 'right', ACCENT);
      return svg(s);
    }
    const k = Math.max(0.5, Math.min(1.6, (ctx.pct || 100) / 100));
    const g = 3.4 * k, top = 22 - 2 * g;
    const w = 50 * k;
    let s = staff(4, 4 + w, top, g);
    [[0.18, 2, 'G'], [0.46, 3, 'A'], [0.74, 4, 'B']].forEach(([f, p, l]) => { s += note(4 + w * f, p, top, g, col(l), { len: 12 }); });
    return svg(s);
  }

  /* Light up Selection (was "selected/played"): Note · Box · Both · Off — the middle note is
     the selected one (ctx.glow = Do's colour, settings.lightColour) */
  function light(state, ctx) {
    const top = 8, g = 5, sel = 48;
    const glow = ctx.glow || ACCENT;
    let s = '';
    if (state === 'box' || state === 'both') {
      const r = ' x="36.5" y="2.5" width="23" height="43" rx="6"';
      s += '<rect' + r + ' fill="none" stroke="rgba(255,215,0,.5)" stroke-width="4" opacity=".6"/><rect' + r + ' fill="rgba(255,215,0,.30)"/>';
    }
    if (state === 'note' || state === 'both') {
      const cy = n2(yAt(top, g, 3));
      s += '<circle cx="' + sel + '" cy="' + cy + '" r="8.5" fill="' + glow + '" opacity=".2"/><circle cx="' + sel + '" cy="' + cy + '" r="5.8" fill="' + glow + '" opacity=".45"/>';
    }
    s += staff(4, 92, top, g);
    s += note(22, 3, top, g, col('A')) + note(sel, 3, top, g, col('A')) + note(74, 2, top, g, col('G'));
    s += label(22, 44, 'lit', 8.5, SOFT) + label(sel, 44, 'tle', 8.5, SOFT) + label(74, 44, 'star', 8.5, SOFT);
    return svg(s);
  }

  /* Follow along as song plays: the window (the purple frame) goes down
     with the music, or stays where it was while the music plays on below */
  function follow(state) {
    const on = state === 'on';
    const rows = [4, 19, 34];
    const g = 1.8;
    const notes = [[2, 'G', 4], [4, 'B', 1], [3, 'A', 2], [1, 'F', 3], [0, 'E', 0], [5, 'C', 2]];
    let s = '';
    rows.forEach((top, ri) => {
      s += staff(6, 90, top, g);
      for (let i = 0; i < 5; i++) {
        const [p, l] = notes[(i + ri * 2) % notes.length];
        s += dot(16 + i * 15, yAt(top, g, p + 1), col(l), 2);
      }
    });
    // the music is playing here: the third line
    s += '<line x1="54" y1="31.5" x2="54" y2="44.5" stroke="' + ACCENT + '" stroke-width="1.8" stroke-linecap="round"/>';
    // what the window shows (the rest is off the screen)
    const vy = on ? 30.5 : 0.5;
    s += '<path d="M0 0H96V48H0Z M2 ' + vy + 'V' + (vy + 15) + 'H94V' + vy + 'Z" fill="#fff" fill-opacity=".74" fill-rule="evenodd"/>';
    s += '<rect x="2" y="' + vy + '" width="92" height="15" rx="4" fill="none" stroke="' + ACCENT + '" stroke-width="1.6"/>';
    if (on) {
      s += '<rect x="2" y="0.5" width="92" height="15" rx="4" fill="none" stroke="' + ACCENT + '" stroke-width="1" stroke-dasharray="2.5 2" opacity=".4"/>';
      s += '<line x1="48" y1="17" x2="48" y2="25.5" stroke="' + ACCENT + '" stroke-width="1.5"/>' + arrowHead(48, 29, 'down', ACCENT);
    }
    return svg(s);
  }

  /* Background Section Colors: a pastel band behind each section's lines, or none */
  function colours(state) {
    const on = state === 'on';
    let s = '';
    [[2, 'A', 0], [25, 'B', 1]].forEach(([y, name, i]) => {
      s += '<rect x="2" y="' + y + '" width="92" height="21" rx="4" fill="' + (on ? SECTIONS[i] : '#fff') + '"' + (on ? '' : ' stroke="#E2D8E8" stroke-width="1"') + '/>';
      s += '<rect x="5" y="' + (y + 6.5) + '" width="9" height="8" rx="2" fill="#fff" stroke="#E2D8E8" stroke-width=".6"/>' + label(9.5, y + 13, name, 6.5, SOFT);
      const top = y + 10.5 - 5.2, g = 2.6;
      s += staff(18, 90, top, g);
      const ps = i ? [[1, 'F'], [3, 'A'], [2, 'G'], [0, 'E'], [1, 'F']] : [[0, 'E'], [2, 'G'], [4, 'B'], [3, 'A'], [2, 'G']];
      ps.forEach(([p, l], j) => { s += dot(30 + j * 13, yAt(top, g, p), col(l), 2.1); });
    });
    return svg(s);
  }

  /* When the key is changed: Transpose moves the whole line into the new
     key (its signature at the start); Create Key Change keeps the notes
     before the change and starts the new key part way (the tinted part is
     what the change touches) */
  function keyMode(state) {
    const top = 10, g = 5;
    const sharp = (x, p) => '<text x="' + x + '" y="' + n2(yAt(top, g, p) + 3.6) + '" text-anchor="middle" font-family="\'Noto Serif\', Georgia, serif" font-size="11" font-weight="700" fill="' + ACCENT + '">♯</text>';
    let s = '';
    if (state === 'change') {
      s += '<rect x="47" y="3" width="47" height="34" rx="4" fill="' + ACCENT + '" opacity=".09"/>';
      s += staff(4, 92, top, g);
      s += note(15, 0, top, g, col('E'), { len: 13 }) + note(31, 1, top, g, col('F'), { len: 13 });
      s += '<line x1="43" y1="' + top + '" x2="43" y2="' + (top + 4 * g) + '" stroke="' + INK + '" stroke-width=".9"/><line x1="45.5" y1="' + top + '" x2="45.5" y2="' + (top + 4 * g) + '" stroke="' + INK + '" stroke-width=".9"/>';
      s += sharp(53, 8) + sharp(59, 5);
      s += note(71, 1, top, g, col('F'), { len: 13 }) + note(85, 3, top, g, col('A'), { len: 13 });
      s += label(70, 45, 'new key here', 7, ACCENT);
    } else {
      s += '<rect x="2" y="3" width="92" height="34" rx="4" fill="' + ACCENT + '" opacity=".09"/>';
      s += staff(4, 92, top, g);
      s += sharp(10, 8) + sharp(16, 5);
      s += note(30, 1, top, g, col('F'), { len: 13 }) + note(46, 2, top, g, col('G'), { len: 13 }) + note(62, 3, top, g, col('A'), { len: 13 }) + note(78, 4, top, g, col('B'), { len: 13 });
      s += label(48, 45, 'the whole song moves', 7, ACCENT);
    }
    return svg(s);
  }

  /* Display Note Names: Off · Letters · Solfège, under do re mi */
  function names(state) {
    const top = 6, g = 5;
    const ns = [[24, -2, 'C', 'do'], [48, -1, 'D', 're'], [72, 0, 'E', 'mi']];
    let s = staff(4, 92, top, g);
    const halo = ' paint-order="stroke" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"';
    ns.forEach(([x, p, l, sol]) => {
      s += note(x, p, top, g, col(l), { len: 15 });
      if (state === 'letter') s += label(x, 45, l, 10.5, col(l), halo);
      if (state === 'sol') s += label(x, 45, sol, 10, col(l), halo);
    });
    return svg(s);
  }

  /* ================= SOUND ================= */

  /* Melody: the song's notes, one at a time */
  function melody(state) {
    const on = state === 'on', top = 11, g = 5;
    let m = staff(4, 70, top, g);
    [[14, -2, 'C'], [28, -1, 'D'], [42, 0, 'E'], [56, 2, 'G']].forEach(([x, p, l]) => { m += note(x, p, top, g, col(l), { len: 14 }); });
    return svg(faded(on, m) + speaker(on));
  }

  /* Chords: the notes stacked, played together, with their names over them */
  function chords(state) {
    const on = state === 'on', top = 13, g = 5;
    let m = staff(4, 70, top, g);
    [[-2, 'C'], [0, 'E'], [2, 'G']].forEach(([p, l]) => { m += note(22, p, top, g, col(l), { whole: true }); });
    [[1, 'F'], [3, 'A'], [5, 'C']].forEach(([p, l]) => { m += note(50, p, top, g, col(l), { whole: true }); });
    m += label(22, 9, 'C', 9.5, CHORD) + label(50, 9, 'F', 9.5, CHORD);
    return svg(faded(on, m) + speaker(on));
  }

  /* Steady beat: a tick on every beat, 1 2 3 4 */
  function beat(state) {
    const on = state === 'on';
    let m = '<line x1="4" y1="27" x2="68" y2="27" stroke="' + LINE + '" stroke-width=".8"/>';
    [12, 28, 44, 60].forEach((x, i) => {
      m += '<circle cx="' + x + '" cy="27" r="3.4" fill="' + (on ? ACCENT : SOFT) + '"/>';
      m += '<path d="M' + (x - 5.5) + ' 22.5a6.5 6.5 0 0 0 0 9M' + (x + 5.5) + ' 22.5a6.5 6.5 0 0 1 0 9" fill="none" stroke="' + (on ? ACCENT : SOFT) + '" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>';
      m += label(x, 43, String(i + 1), 8.5, SOFT);
    });
    return svg(faded(on, m) + speaker(on, 24));
  }

  /* Hear hidden parts: a part you have hidden (eye shut, dashed) still sounds, or is silent */
  function hearHidden(state) {
    const on = state === 'on', g = 2.6;
    const eye = (cy, shut) => '<path d="M3 ' + cy + 's3-4.6 7-4.6 7 4.6 7 4.6-3 4.6-7 4.6-7-4.6-7-4.6Z" fill="none" stroke="' + SOFT + '" stroke-width="1.1"/>'
      + '<circle cx="10" cy="' + cy + '" r="1.8" fill="' + SOFT + '"/>'
      + (shut ? '<line x1="3.5" y1="' + (cy + 5) + '" x2="16.5" y2="' + (cy - 5) + '" stroke="' + SOFT + '" stroke-width="1.3" stroke-linecap="round"/>' : '');
    let s = eye(11, false) + staff(20, 70, 6, g);
    [[28, 2, 'G'], [40, 4, 'B'], [52, 3, 'A'], [64, 5, 'C']].forEach(([x, p, l]) => { s += dot(x, yAt(6, g, p), col(l), 2.1); });
    let hid = eye(35, true) + staff(20, 70, 30, g, ' stroke-dasharray="2 1.6"');
    [[28, 0, 'E'], [40, 1, 'F'], [52, 0, 'E'], [64, -1, 'D']].forEach(([x, p, l]) => { hid += dot(x, yAt(30, g, p), col(l), 2.1); });
    s += '<g opacity="' + (on ? '.55' : '.3') + '">' + hid + '</g>';
    return svg(s + speaker(on, 35));
  }

  /* At the end: Stop · Go round (back to where Play began) · This line (over and over) */
  function atEnd(state) {
    const rows = [8, 22, 36];
    let s = '';
    if (state === 'line') s += '<rect x="9" y="17" width="66" height="10" rx="3" fill="rgba(255,215,0,.35)"/>';
    const cs = ['C', 'E', 'G', 'A', 'F', 'D', 'B'];
    rows.forEach((y, ri) => {
      s += '<rect x="12" y="' + (y - 2.5) + '" width="60" height="5" rx="2.5" fill="#E9DFEE"/>';
      for (let i = 0; i < 5; i++) s += '<circle cx="' + (18 + i * 12) + '" cy="' + y + '" r="1.6" fill="' + col(cs[(i + ri * 2) % cs.length]) + '"/>';
    });
    // where Play began
    s += '<path d="M3 4.5v7l6-3.5z" fill="' + SOFT + '"/>';
    const path = d => '<path d="' + d + '" fill="none" stroke="' + ACCENT + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';
    if (state === 'stop') {
      s += path('M74 36H81') + '<rect x="83" y="32" width="8" height="8" rx="1.5" fill="' + ACCENT + '"/>';
    } else if (state === 'round') {
      s += path('M74 36H85Q91 36 91 30V7Q91 2 86 2H12') + arrowHead(9, 2, 'left', ACCENT);
    } else {
      s += path('M76 22H83Q88 22 88 18.5V17.5Q88 14.5 85 14.5H8Q5.5 14.5 5.5 17V19') + arrowHead(5.5, 22.5, 'down', ACCENT);
    }
    return svg(s);
  }

  /* Text size: the words under the notes, as big as the slider says (ctx.pct), in the lyric font (ctx.font) */
  function textSize(state, ctx) {
    const top = 4, g = 3.2;
    const size = Math.max(5.5, Math.min(19, 8.2 * (ctx.pct || 100) / 100));
    const font = String(ctx.font || 'Nunito, sans-serif').replace(/"/g, "'");
    const word = (x, t) => '<text x="' + x + '" y="' + n2(24.5 + size * 0.78) + '" text-anchor="middle" font-family="' + font + '" font-size="' + n2(size) + '" font-weight="700" fill="' + INK + '">' + t + '</text>';
    let s = staff(4, 92, top, g);
    s += note(28, 1, top, g, col('F'), { len: 12 }) + note(66, 3, top, g, col('A'), { len: 12 });
    s += word(28, 'Twin') + word(66, 'kle');
    return svg(s);
  }

  /* ================= LOOK → STYLE: ON THE PAGE (Layout settings' first card until 2026-12-21) ================= */

  /* Section titles: the A, B … name at the top of each line, or no name */
  function sectionTitles(state) {
    const on = state === 'on';
    const top = 24, g = 3.4;
    let s = '<rect x="2" y="5" width="92" height="39" rx="5" fill="' + SECTIONS[0] + '"/>';
    if (on) s += '<rect x="6" y="8.5" width="15" height="10.5" rx="3" fill="#fff" stroke="' + ACCENT + '" stroke-width="1.1"/>' + label(13.5, 16.6, 'A', 8, ACCENT);
    s += staff(8, 90, top, g);
    [[18, 0, 'E'], [34, 2, 'G'], [50, 4, 'B'], [66, 3, 'A'], [82, 2, 'G']].forEach(([x, p, l]) => { s += dot(x, yAt(top, g, p), col(l), 2.4); });
    return svg(s);
  }

  /* Bar numbers: a small number over the first note of each bar */
  function barNumbers(state) {
    const on = state === 'on';
    const top = 17, g = 5;
    const bar = x => '<line x1="' + x + '" y1="' + top + '" x2="' + x + '" y2="' + (top + 4 * g) + '" stroke="' + INK + '" stroke-width=".9"/>';
    let s = staff(4, 92, top, g) + bar(48) + bar(91.5);
    s += note(14, 0, top, g, col('E'), { len: 12 }) + note(32, 2, top, g, col('G'), { len: 12 });
    s += note(60, 3, top, g, col('A'), { len: 12 }) + note(78, 1, top, g, col('F'), { len: 12 });
    if (on) s += label(12, 9.5, '1', 9, ACCENT) + label(58, 9.5, '2', 9, ACCENT);
    return svg(s);
  }

  /* Letter keys on the chord panel: the F D S … each chord is played with, on its block or not */
  function keycaps(state) {
    const on = state === 'on';
    let s = '';
    [[5, 'C', 'I', 'F'], [35, 'G', 'V', 'D'], [65, 'F', 'IV', 'S']].forEach(([x, l, roman, key]) => {
      s += '<rect x="' + x + '" y="9" width="26" height="31" rx="6" fill="' + col(l) + '"/>';
      s += '<text x="' + (x + 13) + '" y="' + (on ? 33 : 29.5) + '" text-anchor="middle" font-family="\'Noto Serif\', Georgia, serif" font-size="12" font-weight="700" fill="#fff">' + roman + '</text>';
      if (on) s += '<rect x="' + (x + 7.5) + '" y="12" width="11" height="10" rx="2.6" fill="#fff" fill-opacity=".94"/>' + label(x + 13, 19.8, key, 7.5, INK);
    });
    return svg(s);
  }

  /* ================= LOOK → DETAIL (the Layout settings sheet until 2026-12-21) ================= */

  /* Pick-up (first line): one note before bar 1, or the song starts on bar 1 */
  function pickup(state) {
    const on = state === 'on';
    const top = 17, g = 5;
    const bar = x => '<line x1="' + x + '" y1="' + top + '" x2="' + x + '" y2="' + (top + 4 * g) + '" stroke="' + INK + '" stroke-width=".9"/>';
    const x0 = on ? 36 : 16;
    let s = '';
    if (on) s += '<rect x="5" y="' + (top - 9) + '" width="19" height="' + (4 * g + 16) + '" rx="5" fill="' + EDIT + '" opacity=".16"/>';
    s += staff(4, 92, top, g);
    if (on) s += note(13, 2, top, g, col('G'), { len: 12 }) + bar(26);
    s += label(x0 - 2, 9.5, '1', 9, SOFT);
    s += note(x0, 4, top, g, col('B'), { len: 12, down: true }) + note(x0 + 19, 3, top, g, col('A'), { len: 12 }) + note(x0 + 38, 1, top, g, col('F'), { len: 12 });
    s += bar(91.5);
    return svg(s);
  }

  // an accidental in front of a note, in the accent colour
  const sign = (x, top, g, p, t) => '<text x="' + x + '" y="' + n2(yAt(top, g, p) + (t === '♭' ? 3 : 3.7)) + '" text-anchor="middle" font-family="\'Noto Serif\', Georgia, serif" font-size="12" font-weight="700" fill="' + ACCENT + '">' + t + '</text>';

  /* Sharps and flats: the ♯ ♭ buttons, or the plain notes of the key */
  function accidentals(state) {
    const on = state === 'on';
    const top = 13, g = 5;
    let s = staff(4, 92, top, g);
    s += note(30, 1, top, g, col('F'), { len: 13 }) + note(72, 4, top, g, col('B'), { len: 13, down: true });
    if (on) s += sign(19.5, top, g, 1, '♯') + sign(62, top, g, 4, '♭');
    return svg(s);
  }

  /* Rests: a silence between the notes, or notes only */
  function rests(state) {
    const on = state === 'on';
    const top = 13, g = 5;
    let s = staff(4, 92, top, g);
    s += note(20, 0, top, g, col('E'), { len: 13 }) + note(76, 2, top, g, col('G'), { len: 13 });
    // a quarter rest, drawn
    const r = '<path d="M45.5 15.5l5 6.2-3.6 4.6 4.4 5.4q-5.2-1.6-5.6 2.6" fill="none" stroke="' + (on ? ACCENT : INK) + '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>';
    s += on ? r : '<g opacity=".16">' + r + '</g>';
    return svg(s);
  }

  /* Harmony: notes stacked on the same beat, or one note at a time */
  function harmony(state) {
    const on = state === 'on';
    const top = 14, g = 5;
    let s = staff(4, 92, top, g);
    const pair = (x, p, l, p2, l2) => {
      let m = note(x, p, top, g, col(l), { len: on ? 20 : 13 });
      const up = note(x, p2, top, g, col(l2), { stem: false });
      return m + (on ? up : '<g opacity=".16">' + up + '</g>');
    };
    s += pair(26, 0, 'E', 2, 'G') + pair(66, 1, 'F', 3, 'A');
    return svg(s);
  }

  /* Connected notes: several notes on one syllable, or a note for each */
  function connected(state) {
    const on = state === 'on';
    const top = 6, g = 4.6;
    let s = staff(4, 92, top, g);
    s += note(22, 2, top, g, col('G'), { len: 12 });
    const second = note(44, 3, top, g, col('A'), { len: 12 });
    s += on ? second : '<g opacity=".16">' + second + '</g>';
    s += note(74, 1, top, g, col('F'), { len: 12 });
    if (on) {
      const y = yAt(top, g, 2) + 4.5;
      s += '<path d="M22 ' + n2(y) + 'Q33 ' + n2(y + 6.5) + ' 44 ' + n2(y - 1) + '" fill="none" stroke="' + ACCENT + '" stroke-width="1.5" stroke-linecap="round"/>';
      s += '<line x1="31" y1="42.5" x2="47" y2="42.5" stroke="' + SOFT + '" stroke-width="1" stroke-linecap="round"/>';
    }
    s += label(22, 45, 'Glo', 9, SOFT) + label(74, 45, 'ry', 9, SOFT);
    return svg(s);
  }

  /* Melody follows the scale: C major to C minor turns mi into me, or the notes stay */
  function scaleMorph(state) {
    const on = state === 'on';
    const top = 6, g = 5;
    const halo = ' paint-order="stroke" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"';
    let s = staff(4, 92, top, g);
    s += note(22, -2, top, g, col('C'), { len: 15 }) + note(46, -1, top, g, col('D'), { len: 15 }) + note(74, 0, top, g, col('E'), { len: 15 });
    if (on) s += sign(63.5, top, g, 0, '♭');
    s += label(22, 45, 'do', 10, col('C'), halo) + label(46, 45, 're', 10, col('D'), halo) + label(74, 45, on ? 'me' : 'mi', 10, on ? ACCENT : col('E'), halo);
    return svg(s);
  }

  /* ================= THE LOCK, STAGING (Options' until 2026-12-21) ================= */

  /* Lock the score unless the Edit box is open: locked, the notes stay put;
     open, a note can be moved */
  function lock(state) {
    const on = state === 'on', top = 12, g = 5;
    let s = staff(4, 64, top, g);
    s += note(14, 3, top, g, col('A'), { len: 13 }) + note(32, 2, top, g, col('G'), { len: 13 }) + note(50, 0, top, g, col('E'), { len: 13 });
    if (!on) {
      // the middle note can be moved
      const cy = yAt(top, g, 2);
      s += '<line x1="24" y1="' + (cy - 8) + '" x2="24" y2="' + (cy + 8) + '" stroke="' + EDIT + '" stroke-width="1.4"/>' + arrowHead(24, cy - 10, 'up', EDIT) + arrowHead(24, cy + 10, 'down', EDIT);
    }
    const c = on ? ACCENT : MUTE;
    s += '<rect x="72" y="22" width="18" height="14" rx="2.5" fill="' + c + '"/>';
    s += on
      ? '<path d="M75.5 22v-4.5a5.5 5.5 0 0 1 11 0V22" fill="none" stroke="' + c + '" stroke-width="2.4"/>'
      : '<path d="M75.5 22v-8.5a5.5 5.5 0 0 1 11 0v1.5" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<circle cx="81" cy="28" r="1.8" fill="#fff"/><rect x="80.3" y="28.5" width="1.4" height="3.6" rx=".7" fill="#fff"/>';
    return svg(s);
  }

  /* Keyboard notes light up the: Melody · Chords · Both · Neither.
     The chord C E G is in hand; the melody's note is the C above it.
     ctx.kbColors / ctx.kbColor: the keyboard's colours (rainbow · played · single) */
  function mixHex(c, base, share) {
    const rgb = h => { const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h || ''); return m ? [1, 2, 3].map(i => parseInt(m[i], 16)) : null; };
    const a = rgb(c), b = rgb(base);
    if (!a || !b) return base;
    return '#' + a.map((v, i) => Math.round(v * share + b[i] * (1 - share)).toString(16).padStart(2, '0')).join('');
  }
  function kbLights(state, ctx) {
    const letters = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C', 'D', 'E'];
    const KW = 9.3, X0 = 1.5, Y0 = 1.5, KH = 45, BW = 5.4, BH = 27;
    const mode = ctx.kbColors || 'rainbow';
    const lightOf = l => mode === 'single' ? (ctx.kbColor || ACCENT) : col(l);
    const chord = (state === 'chords' || state === 'both') ? [0, 2, 4] : [];
    const mel = (state === 'melody' || state === 'both') ? [7] : [];
    let s = '';
    letters.forEach((l, i) => {
      const x = n2(X0 + i * KW), w = n2(KW - 0.6);
      const isMel = mel.indexOf(i) > -1, isChord = chord.indexOf(i) > -1;
      const c = lightOf(l);
      s += '<rect x="' + x + '" y="' + Y0 + '" width="' + w + '" height="' + KH + '" rx="1.4" fill="' + (isMel ? c : '#FEFDFF') + '" stroke="#ADA8B8" stroke-width=".5"/>';
      if (!isMel && mode === 'rainbow') s += '<rect x="' + x + '" y="' + Y0 + '" width="' + w + '" height="' + (KH / 2) + '" fill="' + col(l) + '"/>';
      if (isChord) {
        s += '<rect x="' + x + '" y="' + (Y0 + KH / 2) + '" width="' + w + '" height="' + (KH / 2) + '" fill="' + mixHex(c, '#FEFDFF', 0.42) + '"/>';
        s += '<rect x="' + x + '" y="' + (Y0 + KH - 3.2) + '" width="' + w + '" height="3.2" fill="' + c + '"/>';
      }
      if (isMel) s += '<circle cx="' + n2(X0 + i * KW + KW / 2 - 1.6) + '" cy="' + (Y0 + BH + 5) + '" r="1.8" fill="#fff" stroke="rgba(0,0,0,.15)" stroke-width=".6"/>';
    });
    [0, 1, 3, 4, 5, 7, 8].forEach(i => {
      s += '<rect x="' + n2(X0 + (i + 1) * KW - BW / 2 - 0.3) + '" y="' + Y0 + '" width="' + BW + '" height="' + BH + '" rx="1" fill="#141217"/>';
    });
    return svg(s);
  }

  /* Chords bend the keyboard: V/V in C is D F♯ A — on, the F♯ key takes
     F's colour and a white ring (fa plays F♯); off, the keyboard keeps to
     the scale and fa stays F */
  function chordBend(state) {
    const on = state === 'on';
    const letters = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    const KW = 13.3, X0 = 1.5, Y0 = 1.5, KH = 45, BW = 7.6, BH = 27;
    const lit = on ? ['D', 'A'] : ['D', 'F', 'A'];
    let s = '';
    letters.forEach((l, i) => {
      const x = n2(X0 + i * KW), w = n2(KW - 0.7);
      const c = col(l), isLit = lit.indexOf(l) > -1;
      s += '<rect x="' + x + '" y="' + Y0 + '" width="' + w + '" height="' + KH + '" rx="1.6" fill="#FEFDFF" stroke="#ADA8B8" stroke-width=".5"/>';
      if (isLit) {
        s += '<rect x="' + x + '" y="' + Y0 + '" width="' + w + '" height="' + KH + '" rx="1.6" fill="' + mixHex(c, '#FEFDFF', 0.42) + '"/>';
        s += '<rect x="' + x + '" y="' + (Y0 + KH - 3.6) + '" width="' + w + '" height="3.6" fill="' + c + '"/>';
      }
    });
    [0, 1, 3, 4, 5].forEach(i => {
      const x = n2(X0 + (i + 1) * KW - BW / 2 - 0.35);
      const bent = on && i === 3;      // F♯
      s += '<rect x="' + x + '" y="' + Y0 + '" width="' + BW + '" height="' + BH + '" rx="1.2" fill="' + (bent ? col('F') : '#141217') + '"' + (bent ? ' stroke="#fff" stroke-width="1.5"' : '') + '/>';
    });
    return svg(s);
  }

  const DRAW = { scale, textSize, light, follow, colours, keyMode, names, melody, chords, beat, hearHidden, atEnd, lock, kbLights,
    sectionTitles, barNumbers, keycaps, pickup, accidentals, rests, harmony, connected, scaleMorph, chordBend };
  const DARK = { kbLights: true, chordBend: true };

  const last = {};
  function mount(el, kind, state, ctx) {
    if (!el || !DRAW[kind]) return;
    el.innerHTML = DRAW[kind](state, ctx || {});
    el.classList.add('opt-pic');
    el.classList.toggle('dark', !!DARK[kind]);
    el.setAttribute('aria-hidden', 'true');
    const was = last[kind];
    last[kind] = state;
    if (was !== undefined && was !== state) {
      el.classList.remove('swap');
      void el.offsetWidth;          // start the fade again
      el.classList.add('swap');
    }
  }

  /* the little mark beside the Melody and Chords sound cards: one note after
     another, or three at once */
  function glyph(kind) {
    const h = (cx, cy, l) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="3.3" ry="2.5" transform="rotate(-20 ' + cx + ' ' + cy + ')" fill="' + col(l) + '" stroke="' + INK + '" stroke-width=".6" stroke-opacity=".5"/>';
    let s;
    if (kind === 'chords') s = h(12, 17, 'C') + h(12, 11.5, 'E') + h(12, 6, 'G') + '<line x1="15.1" y1="5.5" x2="15.1" y2="-2" stroke="' + INK + '" stroke-width=".9"/>';
    else s = '<path d="M5 16L12 11.5L19 7" fill="none" stroke="' + LINE + '" stroke-width="1" stroke-dasharray="1.5 1.5"/>' + h(5, 16, 'C') + h(12, 11.5, 'E') + h(19, 7, 'G');
    return '<svg viewBox="0 -2 24 22" aria-hidden="true" focusable="false">' + s + '</svg>';
  }

  SW.optionPics = { mount, glyph, draw: (kind, state, ctx) => DRAW[kind] ? DRAW[kind](state, ctx || {}) : '' };
})();
