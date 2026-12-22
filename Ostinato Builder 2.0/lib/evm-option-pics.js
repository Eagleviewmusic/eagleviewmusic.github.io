/* ==========================================================================
   evm-option-pics.js — PICTURES BESIDE THE OPTIONS (2026-12-20, the user)

   Song Writer 3.5's Sound/Look and Options choices each got a small drawing
   to the right of the option's name that changes with the choice (Song
   Writer's own js/components/option-pics.js). This file brings the same
   layer to Rhythm Poetry 2.0 and Ostinato Builder 2.0, whose pages are the
   same kind of thing — rhythm notation with no staff, a box of circles
   over each beat — so one set of drawings serves both, each in its own
   palette (read from the page's CSS variables: RP warm orange, OB indigo;
   never the same colours, see the palette note in each style.css).

   Authoritative copy: Claude Apps/EVM Library/evm-option-pics.js (+ .css);
   byte-identical copies in each app's lib/, checked by check-copies.sh.

   window.EVMOptionPics
     .head(labelEl)    wraps an option's name (or a heading) in a row with a
                       picture to its right; returns the picture's span. A
                       heading's other classes move to the row, so whatever
                       hides the row (a lesson) still hides all of it.
     .onSwitch(rowEl)  a picture on a switch row (class has-pic; each app's
                       CSS puts the switch under the name, the picture right)
     .bind(root, specs) draws each spec { el, kind, state(), ctx() } and
                       redraws it when its state changes — it watches the
                       popover for class / hidden changes, input and change,
                       so it needs no hook in the app's own code. A new
                       state fades in.
     .draw(kind, state, ctx) the picture as an SVG string

   Pictures are 96 × 48 (viewBox units = CSS px).
   ========================================================================== */
(function () {
  'use strict';
  if (window.EVMOptionPics) return;

  const W = 96, H = 48;
  const n2 = v => Math.round(v * 100) / 100;

  /* ---- the page's colours ---- */
  function pal() {
    const cs = getComputedStyle(document.documentElement);
    const v = (name, fb) => (cs.getPropertyValue(name) || '').trim() || fb;
    return {
      ink: v('--notation', '') || v('--ink', '#1D2B45'),
      ink2: v('--ink-2', '#55637C'),
      ink3: v('--ink-3', '#8A96AB'),
      hair: v('--hairline-2', '#D6C9B4'),
      paper: v('--paper', '#FDF8F0'),
      paper2: v('--paper-2', '#F6EFE3'),
      sound: v('--sound', '#E0642F'),
      soft: v('--sound-soft', '#F6D9C9'),
      rest: v('--rest', '#C6CEDB'),
      accent: v('--accent', '#E0642F')
    };
  }

  const svg = body => '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true" focusable="false">' + body + '</svg>';
  const rect = (x, y, w, h, r, attrs) => '<rect x="' + n2(x) + '" y="' + n2(y) + '" width="' + n2(w) + '" height="' + n2(h) + '" rx="' + r + '" ' + attrs + '/>';
  const line = (x1, y1, x2, y2, stroke, w, extra) => '<line x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '" stroke="' + stroke + '" stroke-width="' + (w || 1) + '"' + (extra || '') + '/>';
  const text = (x, y, t, size, fill, extra) => '<text x="' + n2(x) + '" y="' + n2(y) + '" text-anchor="middle" font-family="Nunito, system-ui, sans-serif" font-size="' + size + '" font-weight="800" fill="' + fill + '"' + (extra || '') + '>' + t + '</text>';
  const arrowHead = (x, y, dir, fill) => {
    const d = { down: [[-3, -3.5], [3, -3.5]], up: [[-3, 3.5], [3, 3.5]], left: [[3.5, -3], [3.5, 3]], right: [[-3.5, -3], [-3.5, 3]] }[dir];
    return '<path d="M' + n2(x) + ' ' + n2(y) + ' L' + n2(x + d[0][0]) + ' ' + n2(y + d[0][1]) + ' L' + n2(x + d[1][0]) + ' ' + n2(y + d[1][1]) + 'Z" fill="' + fill + '"/>';
  };

  /* ---- rhythm notation, as the two apps draw it: no staff, stems up ---- */
  function head(x, y, fill, k) {
    k = k || 1;
    return '<ellipse cx="' + n2(x) + '" cy="' + n2(y) + '" rx="' + n2(3.4 * k) + '" ry="' + n2(2.6 * k) + '" transform="rotate(-20 ' + n2(x) + ' ' + n2(y) + ')" fill="' + fill + '"/>';
  }
  // notes on one beat: heads at xs, stems up to `top`, `beams` beams (0 = a quarter)
  function notes(xs, y, top, beams, ink, k) {
    k = k || 1;
    const sx = x => x + 3.1 * k;
    let s = '';
    xs.forEach(x => { s += head(x, y, ink, k) + line(sx(x), y - 0.6 * k, sx(x), top, ink, n2(1.1 * k)); });
    for (let b = 0; b < beams && xs.length > 1; b++) {
      const by = top + b * 4 * k;
      s += '<path d="M' + n2(sx(xs[0]) - 0.55 * k) + ' ' + n2(by) + 'H' + n2(sx(xs[xs.length - 1]) + 0.55 * k) + 'v' + n2(2.6 * k) + 'H' + n2(sx(xs[0]) - 0.55 * k) + 'Z" fill="' + ink + '"/>';
    }
    return s;
  }
  // a rest (a quarter rest's zigzag), for a beat with nothing in it
  function rest(x, y, ink) {
    return '<path d="M' + (x - 1.5) + ' ' + (y - 8) + 'l3.4 4.2-2.6 3 3.2 4.4c-2.6-1.3-4.4.2-2.4 2.8-3.6-2-2.4-5.6 1-4.2l-3-3.6 2.4-2.8z" fill="' + ink + '"/>';
  }
  // the box of circles over a beat; lit = the beat that is sounding
  function dotsBox(cx, y, n, P, lit, filled) {
    const w = 8 + n * 9.5, h = 11;
    let s = rect(cx - w / 2, y, w, h, 5.5, lit
      ? 'fill="' + P.soft + '" stroke="' + P.sound + '" stroke-width="1.6"'
      : 'fill="#fff" stroke="' + P.hair + '" stroke-width="1"');
    for (let i = 0; i < n; i++) {
      const on = !filled || filled[i];
      s += '<circle cx="' + n2(cx - w / 2 + 8.75 + i * 9.5) + '" cy="' + n2(y + h / 2) + '" r="3.1" fill="' + (on ? P.sound : P.rest) + '"/>';
    }
    return s;
  }
  // the speaker in a corner of the Sound pictures: waves when heard, a cross when not
  function speaker(on, cy, P, x) {
    x = x == null ? 76 : x;
    const c = on ? P.accent : P.rest;
    let s = '<path d="M' + x + ' ' + (cy - 4) + 'h3.4l4.6-4v16l-4.6-4H' + x + 'z" fill="' + c + '"/>';
    if (on) {
      s += '<path d="M' + (x + 11) + ' ' + (cy - 3.5) + 'a5 5 0 0 1 0 7" fill="none" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>'
        + '<path d="M' + (x + 14) + ' ' + (cy - 6.5) + 'a9 9 0 0 1 0 13" fill="none" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>';
    } else {
      s += '<path d="M' + (x + 11) + ' ' + (cy - 3) + 'l6 6M' + (x + 17) + ' ' + (cy - 3) + 'l-6 6" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round"/>';
    }
    return s;
  }
  const faded = (on, body) => on ? body : '<g opacity=".3">' + body + '</g>';
  // a run of little bars, for the pictures of how lines are laid out
  function bars(x0, y, widths, P, h) {
    h = h || 9;
    let s = '', x = x0;
    widths.forEach(w => {
      s += rect(x, y, w, h, 2.5, 'fill="' + P.paper2 + '" stroke="' + P.hair + '" stroke-width=".8"');
      const dots = Math.max(1, Math.min(4, Math.floor((w - 3) / 6)));
      for (let i = 0; i < dots; i++) s += '<circle cx="' + n2(x + (w / (dots + 1)) * (i + 1)) + '" cy="' + n2(y + h / 2) + '" r="1.5" fill="' + P.sound + '"/>';
      x += w + 2;
    });
    return s;
  }
  const even = (n, total, gap) => Array.from({ length: n }, () => (total - (n - 1) * gap) / n);

  /* ================= LOOK ================= */

  /* Light up while it plays: Notes · Dots · Both · Off — the first beat is sounding */
  function light(state) {
    const P = pal();
    const dotsLit = state === 'dots' || state === 'both';
    const notesLit = state === 'notes' || state === 'both';
    let s = '';
    if (notesLit) s += rect(9, 16, 34, 29, 6, 'fill="' + P.soft + '" stroke="' + P.sound + '" stroke-width="1.6"');
    s += dotsBox(26, 2.5, 2, P, dotsLit) + dotsBox(70, 2.5, 2, P, false);
    s += notes([19, 31], 37, 21, 1, P.ink) + notes([63, 75], 37, 21, 1, P.ink);
    return svg(s);
  }

  /* Follow along: the window (the frame) goes down with the music, or stays
     where it was while the music plays on below */
  function follow(state) {
    const P = pal();
    const on = state === 'on';
    let s = '';
    [9, 24, 39].forEach(y => {
      for (let b = 0; b < 4; b++) {
        const x = 12 + b * 21;
        s += b % 2 ? notes([x], y + 3, y - 5, 0, P.ink, 0.62) : notes([x - 3, x + 4], y + 3, y - 5, 1, P.ink, 0.62);
      }
    });
    s += line(50, 31, 50, 46, P.sound, 1.8, ' stroke-linecap="round"');
    const vy = on ? 31 : 1;
    s += '<path d="M0 0H96V48H0Z M2 ' + vy + 'V' + (vy + 15) + 'H94V' + vy + 'Z" fill="#fff" fill-opacity=".74" fill-rule="evenodd"/>';
    s += rect(2, vy, 92, 15, 4, 'fill="none" stroke="' + P.accent + '" stroke-width="1.6"');
    if (on) {
      s += rect(2, 1, 92, 15, 4, 'fill="none" stroke="' + P.accent + '" stroke-width="1" stroke-dasharray="2.5 2" opacity=".45"');
      s += line(88, 17.5, 88, 25.5, P.accent, 1.5) + arrowHead(88, 29, 'down', P.accent);
    }
    return svg(s);
  }

  /* Scale: Justify width stretches the music to the window's edges; Fixed
     keeps it the size on the slider (ctx.pct) */
  function scale(state, ctx) {
    const P = pal();
    if (state === 'auto') {
      let s = '';
      [12, 34, 56, 78].forEach((x, i) => { s += i % 2 ? notes([x], 27, 9, 0, P.ink) : notes([x - 5, x + 6], 27, 9, 1, P.ink); });
      s += line(6, 41, 90, 41, P.accent, 1.5) + arrowHead(3, 41, 'left', P.accent) + arrowHead(93, 41, 'right', P.accent);
      return svg(s);
    }
    const k = Math.max(0.45, Math.min(1.5, ((ctx && ctx.pct) || 100) / 100));
    let s = '';
    const y = 24 + 9 * k;
    [0, 1].forEach(i => {
      const x = 8 + i * 22 * k;
      s += i % 2 ? notes([x + 4 * k], y, y - 18 * k, 0, P.ink, k) : notes([x, x + 11 * k], y, y - 18 * k, 1, P.ink, k);
    });
    return svg(s);
  }

  /* Counting system: two beats — two eighths, four sixteenths — under their
     syllables in the system picked (ctx.s2 / ctx.s4, the app's own tables) */
  function counting(state, ctx) {
    const P = pal();
    ctx = ctx || {};
    const x8 = [13, 29], x16 = [48, 61.5, 75, 88.5];
    let s = notes(x8, 26, 9, 1, P.ink) + notes(x16, 26, 9, 2, P.ink);
    // a syllable wider than its note's room is squeezed to fit, so neighbours never run together
    const say = (xs, syl) => (syl || []).forEach((t, i) => {
      if (!t || t === '-' || xs[i] == null) return;
      const size = i ? 8 : 8.5, room = (xs.length > 2 ? xs[1] - xs[0] : 16) - 1.5;
      const fit = t.length * size * 0.6 > room ? ' textLength="' + n2(room) + '" lengthAdjust="spacingAndGlyphs"' : '';
      s += text(xs[i] + 1, 42, t.replace(/&/g, '&amp;').replace(/</g, '&lt;'), size, P.ink, fit);
    });
    if (state !== 'off') { say(x8, ctx.s2); say(x16, ctx.s4); }
    return svg(s);
  }

  /* Bars on a line: Auto, or at most 1–8 bars to each line */
  function perLine(state) {
    const P = pal();
    let s = '';
    if (state === 'auto') {
      // as many as fit: the bars keep their own widths, so the lines differ
      s += bars(4, 5, [30, 18, 36], P) + bars(4, 19.5, [20, 22, 20, 22], P) + bars(4, 34, [34, 26], P);
    } else {
      const n = Math.max(1, Math.min(8, parseInt(state, 10) || 4));
      const ws = even(n, 88, 2);
      s += bars(4, 5, ws, P) + bars(4, 19.5, ws, P) + bars(4, 34, n > 1 ? ws.slice(0, Math.ceil(n / 2)) : ws, P);
    }
    return svg(s);
  }

  /* If a line is too wide: Scroll across (it runs off the side) · Wrap to fit
     (the edges are walls; the bars go on underneath) */
  function overflow(state) {
    const P = pal();
    let s = '';
    if (state === 'wrap') {
      s += line(2.5, 4, 2.5, 44, P.accent, 2.4, ' stroke-linecap="round"') + line(93.5, 4, 93.5, 44, P.accent, 2.4, ' stroke-linecap="round"');
      s += bars(7, 9, [26, 26, 26], P, 11) + bars(7, 28, [26, 26], P, 11);
    } else {
      s += bars(6, 14, [26, 26, 26, 26], P, 11);
      s += rect(6, 38, 84, 4, 2, 'fill="' + P.paper2 + '"') + rect(6, 38, 40, 4, 2, 'fill="' + P.ink3 + '"');
      s += line(80, 30.5, 88, 30.5, P.accent, 1.5) + arrowHead(91, 30.5, 'right', P.accent);
    }
    return svg(s);
  }

  /* ================= SOUND ================= */

  /* Steady beat / Metronome: a tick on every beat, 1 2 3 4 */
  function beat(state) {
    const P = pal();
    const on = state === 'on';
    let m = line(4, 27, 68, 27, P.hair, 0.8);
    [12, 28, 44, 60].forEach((x, i) => {
      const c = on ? P.accent : P.ink2;
      m += '<circle cx="' + x + '" cy="27" r="3.4" fill="' + c + '"/>';
      m += '<path d="M' + (x - 5.5) + ' 22.5a6.5 6.5 0 0 0 0 9M' + (x + 5.5) + ' 22.5a6.5 6.5 0 0 1 0 9" fill="none" stroke="' + c + '" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>';
      m += text(x, 43, String(i + 1), 8.5, P.ink2);
    });
    return svg(faded(on, m) + speaker(on, 24, P));
  }

  /* Rhythm: the notes you wrote, sounding or not */
  function rhythm(state) {
    const P = pal();
    const on = state === 'on';
    const m = notes([10], 32, 12, 0, P.ink) + notes([24, 36], 32, 12, 1, P.ink) + notes([50, 59, 68], 32, 12, 2, P.ink);
    return svg(faded(on, m) + speaker(on, 24, P));
  }

  /* Rhythm sound: Pitch (a tone) or Drum */
  function rhythmSound(state) {
    const P = pal();
    let s = notes([10], 30, 12, 0, P.ink) + notes([24, 36], 30, 12, 1, P.ink);
    s += '<path d="M44 24h4" stroke="' + P.ink3 + '" stroke-width="1.4" stroke-linecap="round"/>' + arrowHead(51, 24, 'right', P.ink3);
    if (state === 'drum') {
      s += drum(73, 22, 11, 9, P);
      s += line(60, 6, 70, 18, '#B07A47', 2.4, ' stroke-linecap="round"') + line(87, 6, 77, 18, '#B07A47', 2.4, ' stroke-linecap="round"');
    } else {
      s += '<path d="M55 24c3-9 6-9 8 0s5 9 8 0 5-9 8 0 5 9 8 0" fill="none" stroke="' + P.accent + '" stroke-width="2.2" stroke-linecap="round"/>';
    }
    return svg(s);
  }
  // a drum seen a little from above: the head, the shell
  function drum(cx, top, rx, h, P) {
    const ry = rx * 0.32;
    return '<path d="M' + (cx - rx) + ' ' + top + 'v' + h + 'a' + rx + ' ' + ry + ' 0 0 0 ' + (2 * rx) + ' 0v-' + h + '" fill="' + P.accent + '" opacity=".85"/>'
      + '<ellipse cx="' + cx + '" cy="' + top + '" rx="' + rx + '" ry="' + n2(ry) + '" fill="#FFF6E5" stroke="' + P.ink + '" stroke-width=".8"/>';
  }

  /* Strength ×1 ×2 ×3: Pitch — the note, then the octave above, then the one
     above that (each quieter: RP's OCTAVE_LEVELS 1 · .55 · .3). Drum — tom and
     shaker, then + snare, then + claves (RP's PERCUSSION_STACK). state 'pitch-2' … */
  function strength(state) {
    const P = pal();
    const parts = String(state).split('-');
    const mode = parts[0], n = Math.max(1, Math.min(3, parseInt(parts[1], 10) || 1));
    let s = '';
    if (mode === 'drum') {
      const kit = [tom, shaker, snare, claves].slice(0, n + 1);
      const gap = 92 / kit.length;
      kit.forEach((f, i) => { s += f(2 + gap * (i + 0.5), P); });
      return svg(s);
    }
    const levels = [1, 0.55, 0.3];
    const ys = [38, 25, 12];
    for (let i = 0; i < n; i++) {
      s += '<g opacity="' + levels[i] + '">' + head(44, ys[i], P.accent, 1.35) + '</g>';
      if (i) s += text(60, ys[i] + 3, '+8', 8, P.ink3);
    }
    s += line(48.3, ys[0] - 1, 48.3, ys[n - 1] - 13, P.ink, 1.3);
    return svg(s);
  }
  function tom(cx, P) { return drum(cx, 20, 10, 12, P); }
  function snare(cx, P) {
    return '<path d="M' + (cx - 10) + ' 24v7a10 3.2 0 0 0 20 0v-7" fill="#D9DDE6" stroke="' + P.ink + '" stroke-width=".7"/>'
      + '<path d="M' + (cx - 8) + ' 29l3 2.5 3-2.5 3 2.5 3-2.5 3 2.5" fill="none" stroke="' + P.ink3 + '" stroke-width=".9"/>'
      + '<ellipse cx="' + cx + '" cy="24" rx="10" ry="3.2" fill="#fff" stroke="' + P.ink + '" stroke-width=".8"/>';
  }
  function shaker(cx, P) {
    return '<ellipse cx="' + cx + '" cy="25" rx="6" ry="9" transform="rotate(22 ' + cx + ' 25)" fill="' + P.accent + '" opacity=".8"/>'
      + '<path d="M' + (cx + 9) + ' 14l3-2M' + (cx + 10) + ' 19l4-1M' + (cx - 10) + ' 33l-3 2" stroke="' + P.ink3 + '" stroke-width="1.2" stroke-linecap="round"/>';
  }
  function claves(cx, P) {
    return line(cx - 9, 15, cx + 9, 35, '#B07A47', 3.2, ' stroke-linecap="round"') + line(cx + 9, 15, cx - 9, 35, '#C68E57', 3.2, ' stroke-linecap="round"');
  }

  /* Instrument sounds (Ostinato Builder): turned off, a line stays on the
     page in full — someone plays it live — it is only not heard.
     on · off · partial (some instruments on) */
  function voices(state) {
    const P = pal();
    let s = '';
    [[4, state !== 'off'], [26, state === 'on']].forEach(([y, heard]) => {
      s += rect(3, y + 1, 16, 16, 4, 'fill="#fff" stroke="' + P.hair + '" stroke-width="1"');
      s += '<circle cx="11" cy="' + (y + 9) + '" r="4.6" fill="' + P.accent + '" opacity=".75"/>';
      s += notes([26], y + 15, y + 2, 0, P.ink, 0.8) + notes([38, 47], y + 15, y + 2, 1, P.ink, 0.8) + notes([58], y + 15, y + 2, 0, P.ink, 0.8);
      s += speaker(heard, y + 9, P, 72);
    });
    return svg(s);
  }

  /* ================= OSTINATO BUILDER'S PAGE ================= */

  /* Layout: Pages (a few bars to a page, the page turns) · Lines (runs across
     and starts again underneath) · Scroll (one long line). ctx.n = bars on a
     page / on a line */
  function layout(state, ctx) {
    const P = pal();
    const n = Math.max(1, Math.min(8, (ctx && ctx.n) || 4));
    let s = '';
    if (state === 'scroll') {
      s += bars(6, 14, [24, 24, 24, 24], P, 11);
      s += rect(6, 38, 84, 4, 2, 'fill="' + P.paper2 + '"') + rect(6, 38, 32, 4, 2, 'fill="' + P.ink3 + '"');
      s += line(80, 30.5, 88, 30.5, P.accent, 1.5) + arrowHead(91, 30.5, 'right', P.accent);
      return svg(s);
    }
    if (state === 'systems') {
      const ws = even(n, 88, 2);
      s += bars(4, 5, ws, P) + bars(4, 19.5, ws, P) + bars(4, 34, ws.slice(0, Math.max(1, Math.ceil(n / 2))), P);
      return svg(s);
    }
    // pages: the page in front with its bars, the next one behind it
    s += rect(66, 6, 26, 38, 3, 'fill="' + P.paper2 + '" stroke="' + P.hair + '" stroke-width="1"');
    s += rect(4, 3, 62, 42, 4, 'fill="#fff" stroke="' + P.ink3 + '" stroke-width="1.2"');
    const rows = n <= 2 ? 1 : 2, cols = Math.ceil(n / rows);
    const bh = rows === 1 ? 20 : 14;
    for (let r = 0; r < rows; r++) {
      const count = Math.min(cols, n - r * cols);
      s += bars(8, rows === 1 ? 14 : 8 + r * 18, even(count, 54, 2), P, bh);
    }
    s += '<path d="M70 22q8-6 16 0" fill="none" stroke="' + P.accent + '" stroke-width="1.5" stroke-linecap="round"/>' + arrowHead(88, 23.5, 'right', P.accent);
    return svg(s);
  }

  /* Bar numbers: the bar's number over its first beat */
  function barNumbers(state) {
    const P = pal();
    const on = state === 'on';
    let s = '';
    [[6, 1], [52, 2]].forEach(([x0, num]) => {
      if (on) s += text(x0 + 2, 9, String(num), 9, P.ink3);
      s += dotsBox(x0 + 13, 12, 1, P, false) + dotsBox(x0 + 31, 12, 1, P, false);
      s += notes([x0 + 11], 40, 26, 0, P.ink) + notes([x0 + 29], 40, 26, 0, P.ink);
    });
    s += line(48, 12, 48, 44, P.ink, 1.4) + line(92, 12, 92, 44, P.ink, 1.4);
    return svg(s);
  }

  /* Beat numbers: 1 2 3 4 over the boxes of dots — or, with ctx.under
     (Rhythm Poetry), as a count line under the notes */
  function beatNumbers(state, ctx) {
    const P = pal();
    const on = state === 'on';
    const under = !!(ctx && ctx.under);
    let s = '';
    [13, 36, 59, 82].forEach((x, i) => {
      const filled = i % 2 ? [true, false] : [true, true];
      if (under) {
        s += dotsBox(x, 2, 2, P, false, filled);
        s += i % 2 ? notes([x - 3], 30, 18, 0, P.ink) : notes([x - 6, x + 3], 30, 18, 1, P.ink);
        if (on) s += text(x, 45, String(i + 1), 9, P.ink3);
        return;
      }
      if (on) s += text(x, 9, String(i + 1), 9, P.ink3);
      s += dotsBox(x, 12, 2, P, false, filled);
      s += i % 2 ? notes([x - 3], 40, 28, 0, P.ink) : notes([x - 6, x + 3], 40, 28, 1, P.ink);
    });
    return svg(s);
  }

  /* Beat dots (Rhythm Poetry): the box of circles over each beat, there or
     not — the notes stay where they are */
  function beatDots(state) {
    const P = pal();
    let s = '';
    if (state === 'on') s += dotsBox(26, 4, 2, P, false) + dotsBox(70, 4, 2, P, false, [true, false]);
    s += notes([19, 31], 39, 23, 1, P.ink) + notes([63], 39, 23, 0, P.ink);
    return svg(s);
  }

  /* Each line's own words: the words someone wrote under the notes, or the
     counting syllables (ctx.s2 / ctx.s4) */
  function words(state, ctx) {
    if (state === 'on') return counting('on', { s2: ['Pea', 'nut'], s4: ['but', 'ter', 'jel', 'ly'] });
    return counting(ctx && (ctx.s2 || ctx.s4) ? 'on' : 'off', ctx);
  }

  /* ================= OPTIONS ================= */

  /* Line split buttons (Rhythm Poetry): the ↵ on the bar line that starts a
     new line there, shown or not */
  function lineTools(state) {
    const P = pal();
    const on = state === 'on';
    let s = notes([10, 22], 40, 24, 1, P.ink) + notes([34], 40, 24, 0, P.ink) + notes([60], 40, 24, 0, P.ink) + notes([72, 84], 40, 24, 1, P.ink);
    s += line(48, 18, 48, 44, P.ink, 1.4);
    if (on) {
      s += '<circle cx="48" cy="10" r="7.5" fill="#fff" stroke="' + P.accent + '" stroke-width="1.3"/>';
      s += '<g transform="translate(42.5 4.5) scale(.46)" fill="none" stroke="' + P.accent + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5v6a3 3 0 0 1-3 3H5"/><path d="m9 10-4 4 4 4"/></g>';
    }
    return svg(s);
  }

  /* ================= WHAT CAN BE WRITTEN (Rhythm Poetry's Look → Detail, 2026-12-21) ================= */

  /* Simple time · Compound time: the note that is one beat, and what it is
     counted in — two eighths, or three. ctx.on false = no meter of that
     kind is offered */
  function beatOf(state, ctx) {
    const P = pal();
    const compound = state === 'compound';
    const xs = compound ? [50, 62, 74] : [56, 68];
    let s = notes([15], 39, 22, 0, P.ink);
    if (compound) s += '<circle cx="22.6" cy="39.6" r="1.5" fill="' + P.ink + '"/>';
    s += line(31, 29, 38, 29, P.ink3, 1.5, ' stroke-linecap="round"') + line(31, 33, 38, 33, P.ink3, 1.5, ' stroke-linecap="round"');
    s += dotsBox(63, 4, xs.length, P, false) + notes(xs, 39, 22, 1, P.ink);
    return svg(faded(!ctx || ctx.on !== false, s));
  }

  /* Pickup bar: one note before bar 1, or the piece starts on bar 1 */
  function pickup(state) {
    const P = pal();
    const on = state === 'on';
    const x0 = on ? 31 : 20;
    let s = '';
    if (on) s += notes([9], 40, 24, 0, P.accent) + line(21.5, 17, 21.5, 44, P.ink, 1.4);
    s += text(x0, 11, '1', 9, P.ink3);
    s += notes([x0], 40, 24, 0, P.ink) + notes([x0 + 15, x0 + 27], 40, 24, 1, P.ink) + notes([x0 + 43], 40, 24, 0, P.ink);
    s += line(x0 + 56, 17, x0 + 56, 44, P.ink, 1.4);
    return svg(s);
  }

  /* How a beat can divide: the + or − beside the beat, and what the beat
     splits into. ctx.which sixteenths · tuplets · subTuplets; ctx.compound =
     a beat counted in three (six sixteenths · a duplet · four). Off: the
     button is gone and the division with it */
  function divide(state, ctx) {
    const P = pal();
    const on = state === 'on';
    ctx = ctx || {};
    const c = !!ctx.compound;
    const spec = {
      sixteenths: { n: c ? 6 : 4, beams: 2, plus: true },
      tuplets: { n: c ? 2 : 3, beams: 1, num: c ? 2 : 3 },
      subTuplets: { n: c ? 4 : 6, beams: 2, num: c ? 4 : 6 }
    }[ctx.which] || { n: 4, beams: 2, plus: true };
    const cx = 58, gap = 9.5;                       // the circles' own spacing: each note under its circle
    const xs = Array.from({ length: spec.n }, (_, i) => cx - 1.5 - (spec.n - 1) * gap / 2 + i * gap);
    let m = dotsBox(cx, 3, spec.n, P, false) + notes(xs, 41, spec.num ? 27 : 24, spec.beams, P.ink, spec.n > 4 ? 0.85 : 1);
    if (spec.num) m += text(cx, 24, String(spec.num), 8, P.ink2);
    let s = faded(on, m);
    if (on) {
      // the pair of buttons beside a beat, the one this switch gives in the accent
      const hi = P.accent, lo = P.rest;
      s += rect(5.5, 3, 13, 26, 6.5, 'fill="#fff" stroke="' + P.hair + '" stroke-width="1"');
      s += line(8.9, 10, 15.1, 10, spec.plus ? hi : lo, 1.7, ' stroke-linecap="round"') + line(12, 6.9, 12, 13.1, spec.plus ? hi : lo, 1.7, ' stroke-linecap="round"');
      s += line(8.9, 22, 15.1, 22, spec.plus ? lo : hi, 1.7, ' stroke-linecap="round"');
    }
    return svg(s);
  }

  /* Joining beats: a note tied over the bar line */
  function tie() {
    const P = pal();
    let s = notes([14], 35, 19, 0, P.ink) + notes([33], 35, 19, 0, P.ink) + line(48, 12, 48, 41, P.ink, 1.4)
      + notes([60], 35, 19, 0, P.ink) + notes([79], 35, 19, 0, P.ink);
    s += '<path d="M34 40.5q13 6.5 26 0" fill="none" stroke="' + P.accent + '" stroke-width="1.7" stroke-linecap="round"/>';
    return svg(s);
  }

  /* Easy mode: a row of coloured circles over a beat; one tap writes a whole
     rhythm. state = how many circles (1–5); ctx.colours = the app's own */
  function easy(state, ctx) {
    const P = pal();
    const cols = ctx && ctx.colours && ctx.colours.length ? ctx.colours : ['#E5484D', '#F59E0B', '#22A55B', '#2E90D9', '#8E4EC6'];
    const n = Math.max(1, Math.min(cols.length, parseInt(state, 10) || cols.length));
    const gap = 12.5, x0 = 48 - (n - 1) * gap / 2;
    const lit = Math.min(1, n - 1);
    let s = rect(x0 - 9, 3, (n - 1) * gap + 18, 15, 7.5, 'fill="#fff" stroke="' + P.hair + '" stroke-width="1"');
    for (let i = 0; i < n; i++) s += '<circle cx="' + n2(x0 + i * gap) + '" cy="10.5" r="4.6" fill="' + cols[i] + '"' + (i === lit ? '' : ' opacity=".3"') + '/>';
    s += notes([41, 53], 42, 27, 1, P.ink);
    return svg(s);
  }

  /* ================= THE SECTIONS (Ostinato Builder's Look → Style, 2026-12-21) ================= */

  /* How the sections follow one another. state: one (a single section, and
     the way to a second) · continuous (1 → 2 → 3) · loop (the one on screen
     goes round and round) · arranged (an order: 1 ×2 → 2 → 1). ctx.n = how
     many sections (2–4); ctx.end 'repeat' | 'stop' (continuous, arranged);
     ctx.order = [[section, times], …] (arranged; at most four are drawn) */
  function sections(state, ctx) {
    const P = pal();
    ctx = ctx || {};
    const Y = 13, BH = 16, cy = Y + BH / 2, yb = Y + BH;
    const draw1 = (x, w, label, on, times) => {
      let s = rect(x, Y, w, BH, 4.5, on
        ? 'fill="' + P.soft + '" stroke="' + P.sound + '" stroke-width="1.5"'
        : 'fill="#fff" stroke="' + P.hair + '" stroke-width="1.1"');
      s += text(x + w / 2, Y + 11.8, label, 10, on ? P.accent : P.ink2);
      if (times > 1) s += text(x + w / 2, Y - 3, '×' + times, 7.5, P.accent);
      return s;
    };
    if (state === 'one') {
      return svg(draw1(24, 16, '1', true)
        + rect(56, Y, 16, BH, 4.5, 'fill="none" stroke="' + P.ink3 + '" stroke-width="1.2" stroke-dasharray="3 2.4"')
        + text(64, Y + 12.2, '+', 11, P.ink3));
    }
    let steps;                                       // [label, times]
    if (state === 'arranged' && ctx.order && ctx.order.length) {
      steps = ctx.order.slice(0, 4).map(st => [String(st[0] + 1), st[1]]);
      if (ctx.order.length > 4) steps[3] = ['…', 1];
    } else {
      steps = Array.from({ length: Math.max(2, Math.min(4, ctx.n || 2)) }, (_, i) => [String(i + 1), 1]);
    }
    const BW = steps.length > 3 ? 14 : 16, GAP = steps.length > 3 ? 7 : 9;
    const total = steps.length * BW + (steps.length - 1) * GAP;
    const stops = state !== 'loop' && ctx.end === 'stop';
    const x0 = (W - total - (stops ? 10 : 0)) / 2;       // (room for the stop square after the last one)
    let s = '';
    steps.forEach((st, i) => {
      const x = x0 + i * (BW + GAP);
      s += draw1(x, BW, st[0], state === 'loop' ? i === 0 : true, st[1]);
      if (state !== 'loop' && i < steps.length - 1) {
        s += line(x + BW + 1.5, cy, x + BW + GAP - 4.5, cy, P.accent, 1.4, ' stroke-linecap="round"') + arrowHead(x + BW + GAP - 1, cy, 'right', P.accent);
      }
    });
    const curve = d => '<path d="' + d + '" fill="none" stroke="' + P.accent + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';
    if (state === 'loop') {
      // the section on screen comes back round to its own start
      const cx = x0 + BW / 2;
      s += curve('M' + n2(cx + 6) + ' ' + (yb + 2.5) + 'v2a6 6 0 0 1 -12 0v-.5') + arrowHead(cx - 6, yb + 1.5, 'up', P.accent);
    } else if (stops) {
      s += rect(x0 + total + 3, cy - 3.5, 7, 7, 1.6, 'fill="' + P.accent + '"');
    } else {
      // round again: from the last one's end back under the row to the first
      const xl = x0, xr = x0 + total;
      s += curve('M' + n2(xr + 1.5) + ' ' + cy + 'h2.5q3.5 0 3.5 3.5v9q0 3.5 -3.5 3.5H' + n2(xl - 4) + 'q-3.5 0 -3.5 -3.5v-9q0 -3.5 3.5 -3.5h.5')
        + arrowHead(xl - 0.5, cy, 'right', P.accent);
    }
    return svg(s);
  }

  const DRAW = { light, follow, scale, counting, perLine, overflow, beat, rhythm, rhythmSound, strength, voices, layout, barNumbers, beatNumbers, beatDots, words, lineTools, beatOf, pickup, divide, tie, easy, sections };

  function draw(kind, state, ctx) { return DRAW[kind] ? DRAW[kind](state, ctx || {}) : ''; }

  function picSpan(extra) {
    const pic = document.createElement('span');
    pic.className = 'opt-pic' + (extra ? ' ' + extra : '');
    pic.setAttribute('aria-hidden', 'true');
    return pic;
  }
  function head_(label) {
    if (!label || !label.parentNode) return null;
    const wrap = document.createElement('div');
    wrap.className = 'pic-head';
    if (label.classList.contains('popover-title')) {
      wrap.classList.add('pic-head-title');
      Array.from(label.classList).forEach(c => {
        if (c === 'popover-title') return;
        wrap.classList.add(c);
        label.classList.remove(c);
      });
      if (label.id) wrap.id = label.id + '-head';
    }
    label.parentNode.insertBefore(wrap, label);
    wrap.appendChild(label);
    const pic = picSpan();
    wrap.appendChild(pic);
    return pic;
  }
  function onSwitch(row) {
    if (!row) return null;
    row.classList.add('has-pic');
    const pic = picSpan('switch-pic');
    row.appendChild(pic);
    return pic;
  }

  function bind(root, specs) {
    if (!root) return { refresh() {} };
    specs = specs.filter(s => s && s.el);
    const drawn = new Map();
    function refresh() {
      specs.forEach(s => {
        if (!s.el.isConnected) return;
        let st;
        try { st = s.state(); } catch (e) { return; }
        if (st == null) return;
        const ctx = s.ctx ? s.ctx() || {} : {};
        const key = st + '|' + JSON.stringify(ctx);
        if (drawn.get(s) === key) return;
        const was = drawn.has(s) ? String(drawn.get(s)).split('|')[0] : null;
        drawn.set(s, key);
        s.el.innerHTML = draw(s.kind, st, ctx);
        if (was !== null && was !== String(st)) {
          s.el.classList.remove('swap');
          void s.el.offsetWidth;          // start the fade again
          s.el.classList.add('swap');
        }
      });
    }
    // the app's own code sets the buttons' classes; whatever sets them, the pictures follow
    new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ['class', 'hidden'], subtree: true });
    root.addEventListener('input', refresh);
    root.addEventListener('change', refresh);
    refresh();
    return { refresh };
  }

  window.EVMOptionPics = { draw, head: head_, onSwitch, bind };
})();
