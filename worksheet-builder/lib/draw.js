/* draw.js — the music pictures for the worksheet sampler, all SVG.

   rhythm('q q e2 h | w ||', {time:'4/4'})   a rhythm on one line
   staff('C4w E4w G4w', {time:'4/4'})        notes on a treble staff
   dancer('plie')                            a stick-figure ballet pose
   face('happy')                             a face for self-checks
   noteIcon('h')                             one note or rest on its own

   Music symbols are Bravura (glyphs-bravura.js, SIL OFL), so they look
   engraved, not drawn. Every function returns an SVG string. */
(function () {
  'use strict';
  const G = GLYPHS_BRAVURA, U = 360;
  const f = n => +(+n).toFixed(2);

  /* Places a glyph's own origin at (x, y). ss = one staff space in px. */
  function glyph(name, x, y, ss, extra) {
    return `<path${extra ? ' ' + extra : ''} transform="translate(${f(x)} ${f(y)}) scale(${+(ss / U).toFixed(5)})" d="${G[name].d}"/>`;
  }
  const gw = (name, ss) => G[name].w * ss / U;
  const gx0 = (name, ss) => G[name].x0 * ss / U;

  function svg(w, h, body, cls, label) {
    return `<svg class="${cls || 'pic'}" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}" height="${f(h)}"`
      + ` xmlns="http://www.w3.org/2000/svg"${label ? ` role="img" aria-label="${label}"` : ''}>${body}</svg>`;
  }

  function timeSig(t, x, midY, ss) {
    const [a, b] = String(t).split('/');
    const na = 'timeSig' + a, nb = 'timeSig' + b;
    const w = Math.max(gw(na, ss), gw(nb, ss));
    return {
      w,
      svg: glyph(na, x + (w - gw(na, ss)) / 2 - gx0(na, ss), midY - ss, ss)
         + glyph(nb, x + (w - gw(nb, ss)) / 2 - gx0(nb, ss), midY + ss, ss)
    };
  }

  /* ---------------------------------------------------------------- rhythm
     Tokens: q quarter · e2 two beamed eighths · e eighth · h half
             dh dotted half · w whole · qr hr wr er rests
             | bar line · || final bar line
             [n] empty box n beats wide · [n?] the same with a ?
     A suffix marks the token (answer keys): @ circle · # box · _ underline · ^ star
     Options: time, ss (staff space px), beat (px per beat), counts:'blank'|'key',
              line:false (no staff line), measureNums, overlay(info) → svg string */
  const BEATS = { q: 1, e2: 1, e: .5, s: .25, er: .5, qr: 1, h: 2, hr: 2, dh: 3, w: 4, wr: 4 };

  function countName(p) {
    const whole = Math.floor(p + 1e-6), frac = p - whole;
    return frac > .4 ? '&' : String(whole + 1);
  }

  function rhythm(src, o) {
    o = o || {};
    const ss = o.ss || 8, B = o.beat || 4.6 * ss;
    const toks = Array.isArray(src) ? src : src.trim().split(/\s+/);
    const lineY = (o.top || 0) + 4.2 * ss;
    const countY = lineY + 2.7 * ss + 12;
    const H = o.counts ? countY + 9 : lineY + 2.4 * ss + (o.bottom || 0);
    const stemW = Math.max(1.1, .13 * ss), stemLen = 3.3 * ss, pad = .5 * ss;
    const P = [], marks = [], heads = [], items = [], bars = [], measures = [];
    let x = 3, pos = 0, mStart, mi = 0;

    if (o.time) { const t = timeSig(o.time, x + 2, lineY, ss); P.push(t.svg); x += t.w + 2 + .9 * ss; }
    mStart = x;

    const stem = (hx, w) => {
      const sx = hx + w - stemW;
      P.push(`<rect x="${f(sx)}" y="${f(lineY - stemLen)}" width="${f(stemW)}" height="${f(stemLen - .15 * ss)}"/>`);
      return sx;
    };
    const closeMeasure = (bx) => { measures.push({ x0: mStart, x1: bx, i: mi++ }); };

    toks.forEach((raw, ti) => {
      const mk = (raw.match(/[@#_^]+$/) || [''])[0];
      const t = raw.slice(0, raw.length - mk.length);
      if (t === '|') {
        x += .2 * ss; bars.push(x); closeMeasure(x);
        P.push(`<rect x="${f(x)}" y="${f(lineY - 2 * ss)}" width="1.3" height="${f(4 * ss)}"/>`);
        x += 1.1 * ss; pos = 0; mStart = x; return;
      }
      if (t === '||') {
        x += .2 * ss; bars.push(x); closeMeasure(x);
        P.push(`<rect x="${f(x)}" y="${f(lineY - 2 * ss)}" width="1.3" height="${f(4 * ss)}"/>`
             + `<rect x="${f(x + .45 * ss)}" y="${f(lineY - 2 * ss)}" width="${f(.5 * ss)}" height="${f(4 * ss)}"/>`);
        x += 1.2 * ss; pos = 0; mStart = x; return;
      }
      const box = t.match(/^\[(\d+)(\?)?\]$/);
      if (box) {
        const n = +box[1], w = n * B - .5 * ss;
        P.push(`<rect x="${f(x + .1 * ss)}" y="${f(lineY - 3.7 * ss)}" width="${f(w)}" height="${f(5.6 * ss)}" rx="5" fill="#fff" stroke="#111" stroke-width="1.4" stroke-dasharray="4 3"/>`);
        if (box[2]) P.push(`<text x="${f(x + .1 * ss + w / 2)}" y="${f(lineY + .55 * ss)}" text-anchor="middle" font-size="${f(2.4 * ss)}" font-weight="700" fill="#888">?</text>`);
        items.push({ t: 'box', x: x + .1 * ss + w / 2, x0: x, x1: x + w, pos, beats: n, i: ti });
        x += n * B; pos += n; return;
      }
      const beats = BEATS[t];
      if (beats == null) throw new Error('rhythm: unknown token ' + raw);
      const hx = x + pad;
      let cx, ex0 = hx, ex1;
      if (t === 'q' || t === 'h' || t === 'dh' || t === 'e' || t === 's') {
        const name = t === 'h' || t === 'dh' ? 'noteheadHalf' : 'noteheadBlack', w = gw(name, ss);
        P.push(glyph(name, hx, lineY, ss));
        const sx = stem(hx, w);
        if (t === 'e') P.push(glyph('flag8thUp', sx, lineY - stemLen + 13 * ss / U, ss));
        if (t === 's') P.push(glyph('flag16thUp', sx, lineY - stemLen + 3 * ss / U, ss));
        if (t === 'dh') P.push(glyph('augmentationDot', hx + w + .35 * ss, lineY - .5 * ss, ss));
        cx = hx + w / 2; ex1 = hx + w + (t === 'e' || t === 's' ? 1.1 * ss : t === 'dh' ? .8 * ss : 0);
        heads.push({ x: cx, pos, beats, t });
      } else if (t === 'w') {
        const w = gw('noteheadWhole', ss);
        P.push(glyph('noteheadWhole', hx, lineY, ss));
        cx = hx + w / 2; ex1 = hx + w; heads.push({ x: cx, pos, beats, t });
      } else if (t === 'e2') {
        const w = gw('noteheadBlack', ss), h2 = hx + B / 2;
        P.push(glyph('noteheadBlack', hx, lineY, ss), glyph('noteheadBlack', h2, lineY, ss));
        const s1 = stem(hx, w), s2 = stem(h2, w);
        P.push(`<rect x="${f(s1)}" y="${f(lineY - stemLen)}" width="${f(s2 + stemW - s1)}" height="${f(.5 * ss)}"/>`);
        heads.push({ x: hx + w / 2, pos, beats: .5, t: 'e' }, { x: h2 + w / 2, pos: pos + .5, beats: .5, t: 'e' });
        cx = (hx + h2 + w) / 2; ex1 = h2 + w;
      } else {
        const name = { qr: 'restQuarter', er: 'rest8th', hr: 'restHalf', wr: 'restWhole' }[t];
        P.push(glyph(name, hx, lineY, ss));
        cx = hx + gw(name, ss) / 2; ex1 = hx + gw(name, ss);
        heads.push({ x: cx, pos, beats, t, rest: true });
      }
      items.push({ t, x: cx, x0: ex0, x1: ex1, pos, beats, i: ti });
      if (mk) {
        const rx = (ex1 - ex0) / 2 + .75 * ss, cy = lineY - 1.35 * ss;
        for (const c of mk) {
          if (c === '@') marks.push(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(2.85 * ss)}"/>`);
          if (c === '#') marks.push(`<rect x="${f(ex0 - .6 * ss)}" y="${f(lineY - 4 * ss)}" width="${f(ex1 - ex0 + 1.2 * ss)}" height="${f(5.3 * ss)}" rx="2"/>`);
          if (c === '_') marks.push(`<line x1="${f(ex0 - .3 * ss)}" x2="${f(ex1 + .3 * ss)}" y1="${f(lineY + 1.75 * ss)}" y2="${f(lineY + 1.75 * ss)}"/>`);
          if (c === '^') marks.push(`<text x="${f(cx)}" y="${f(lineY - 3.6 * ss)}" text-anchor="middle" font-size="${f(1.8 * ss)}" stroke="none" fill="currentColor">★</text>`);
        }
      }
      x += beats * B; pos += beats;
    });

    const W = x + 3;
    if (o.line !== false) P.unshift(`<rect x="1" y="${f(lineY - .6)}" width="${f(W - 2)}" height="1.2" fill="#555"/>`);
    if (o.measureNums) measures.forEach(m => P.push(`<text x="${f(m.x0)}" y="${f(lineY - 3.7 * ss)}" font-size="10" fill="#666">${m.i + 1}</text>`));

    if (o.counts) {
      heads.forEach(h => {
        const wide = h.beats >= 1 ? Math.min(h.beats * B - .9 * ss, 34) : B / 2 - 3;
        if (o.counts === 'blank') {
          P.push(`<rect x="${f(h.x - wide / 2)}" y="${f(countY)}" width="${f(wide)}" height="1" fill="#555"/>`);
        } else {
          let held = '';
          for (let k = 1; k < h.beats; k++) held += ' ' + countName(h.pos + k);
          const main = countName(h.pos);
          const txt = h.rest ? `(${main}${held})` : main + (held ? ` <tspan fill="#888">(${held.trim()})</tspan>` : '');
          P.push(`<text x="${f(h.x)}" y="${f(countY - 3)}" text-anchor="middle" font-size="12" font-weight="600" class="key-ink">${txt}</text>`);
        }
      });
    }

    const info = { lineY, ss, B, heads, items, bars, measures, w: W, h: H };
    const over = o.overlay ? o.overlay(info) : '';
    const mkSvg = marks.length ? `<g class="mark" fill="none" stroke-width="2">${marks.join('')}</g>` : '';
    return Object.assign(info, { svg: svg(W, H, P.join('') + mkSvg + over, 'music ' + (o.cls || ''), o.label || 'rhythm') });
  }

  /* ---------------------------------------------------------------- staff
     Tokens like C4w E4h G4q (letter, octave, w/h/q), | and ||.
     Options: time, clef:false, ss, gap (px per note), blanks (a line under
     each note), letters (print the letter: answer key), contour (join the
     noteheads), overlay(info), width (stretch the lines). */
  function staff(src, o) {
    o = o || {};
    const ss = o.ss || 9, gap = o.gap || 3.6 * ss;
    const toks = Array.isArray(src) ? src : src.trim().split(/\s+/);
    const y0 = o.top != null ? o.top : 3.4 * ss, yB = y0 + 4 * ss;
    const yOf = step => yB - step * ss / 2;
    const stemW = Math.max(1.1, .13 * ss);
    const P = [], heads = [], bars = [], info = { ss, y0, yB };
    let x = 3;
    if (o.clef !== false) { info.clefX = x + 2; P.push(glyph('gClef', x + 2, yB - ss, ss)); x += 2 + gw('gClef', ss) + .7 * ss; info.clefX1 = x; }
    if (o.time) { const t = timeSig(o.time, x, y0 + 2 * ss, ss); info.timeX = x; info.timeX1 = x + t.w; P.push(t.svg); x += t.w + ss; }
    x += .5 * ss;
    toks.forEach((raw, i) => {
      if (raw === '|') { x -= .4 * ss; bars.push(x); P.push(`<rect x="${f(x)}" y="${f(y0)}" width="1.3" height="${f(4 * ss)}"/>`); x += 1.4 * ss; return; }
      if (raw === '||') {
        x -= .4 * ss; bars.push(x);
        P.push(`<rect x="${f(x)}" y="${f(y0)}" width="1.3" height="${f(4 * ss)}"/><rect x="${f(x + .45 * ss)}" y="${f(y0)}" width="${f(.5 * ss)}" height="${f(4 * ss)}"/>`);
        x += 1.2 * ss; info.end = x; return;
      }
      const m = raw.match(/^([A-G])(\d)([qhw]?)$/);
      if (!m) throw new Error('staff: bad note ' + raw);
      const step = (+m[2] * 7 + 'CDEFGAB'.indexOf(m[1])) - 30, d = m[3] || o.dur || 'w';
      const y = yOf(step);
      const name = d === 'w' ? 'noteheadWhole' : d === 'h' ? 'noteheadHalf' : 'noteheadBlack';
      const w = gw(name, ss), hx = x + .3 * ss;
      const ledger = ly => P.push(`<rect x="${f(hx - .45 * ss)}" y="${f(ly - .6)}" width="${f(w + .9 * ss)}" height="1.2"/>`);
      for (let s = -2; s >= step; s -= 2) ledger(yOf(s));
      for (let s = 10; s <= step; s += 2) ledger(yOf(s));
      P.push(glyph(name, hx, y, ss));
      if (d !== 'w') {
        if (step < 4) P.push(`<rect x="${f(hx + w - stemW)}" y="${f(y - 3.5 * ss)}" width="${f(stemW)}" height="${f(3.33 * ss)}"/>`);
        else P.push(`<rect x="${f(hx)}" y="${f(y + .17 * ss)}" width="${f(stemW)}" height="${f(3.33 * ss)}"/>`);
      }
      heads.push({ x: hx + w / 2, y, letter: m[1], step, i });
      x += gap;
    });
    const W = Math.max(o.width || 0, (info.end || x) + 3);
    for (let k = 0; k < 5; k++) P.unshift(`<rect x="1" y="${f(y0 + k * ss - .6)}" width="${f(W - 2)}" height="1.2" fill="#444"/>`);
    const lowest = Math.max(yB, ...heads.map(h => h.y));
    const ly = lowest + 2.6 * ss + 10;
    let H = yB + 2.2 * ss + (o.bottom || 0);
    if (o.blanks || o.letters) {
      H = ly + 10;
      heads.forEach(h => {
        if (o.letters) P.push(`<text x="${f(h.x)}" y="${f(ly - 3)}" text-anchor="middle" font-size="15" font-weight="700" class="key-ink">${h.letter}</text>`);
        else P.push(`<rect x="${f(h.x - 11)}" y="${f(ly)}" width="22" height="1.2" fill="#555"/>`);
      });
    }
    if (o.contour) P.push(`<polyline class="key-line" points="${heads.map(h => f(h.x) + ',' + f(h.y)).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" opacity=".85"/>`);
    Object.assign(info, { heads, bars, w: W, h: H });
    const over = o.overlay ? o.overlay(info) : '';
    return Object.assign(info, { svg: svg(W, H, P.join('') + over, 'music ' + (o.cls || ''), o.label || 'notes on a staff') });
  }

  /* One note or rest by itself, centred in a small box (for picture choices,
     tables, cards). */
  function noteIcon(t, o) {
    o = o || {};
    const ss = o.ss || 8, beats = BEATS[t] || 1;
    const r = rhythm([t], { ss, line: o.line === true, beat: t === 'e2' ? 3.6 * ss : 2.4 * ss });
    // trim the width to what the symbol needs
    const it = r.items[0];
    const w = (it.x1 - it.x0) + 1.6 * ss, h = r.h;
    const dx = -(it.x0 - .8 * ss);
    const inner = r.svg.replace(/^<svg[^>]*>|<\/svg>$/g, '');
    return svg(w, h, `<g transform="translate(${f(dx)} 0)">${inner}</g>`, 'music icon', o.label || t);
  }

  /* Any single glyph centred in its own small box. */
  function symbol(name, o) {
    o = o || {};
    const ss = o.ss || 8, g = G[name], k = ss / U, pad = o.pad || 6;
    const w = g.w * k + pad * 2, h = Math.max(g.h * k + pad * 2, o.minH || 0);
    return svg(w, h, glyph(name, pad - g.x0 * k, (h - g.h * k) / 2 - g.y0 * k, ss), 'music icon', o.label || name);
  }

  /* ---------------------------------------------------------------- dancers
     Joints in a 100 × 116 box, floor at y 112. la/ra = elbow, hand from the
     shoulder; ll/rl = knee, ankle, toe from the hip. */
  const POSES = {
    first:     { head: [50, 17], neck: [50, 27], hip: [50, 62], la: [[41, 45], [45, 58]], ra: [[59, 45], [55, 58]], ll: [[47, 85], [46, 108], [39, 109]], rl: [[53, 85], [54, 108], [61, 109]] },
    plie:      { head: [50, 29], neck: [50, 39], hip: [50, 73], la: [[36, 46], [22, 50]], ra: [[64, 46], [78, 50]], ll: [[34, 89], [44, 108], [36, 109]], rl: [[66, 89], [56, 108], [64, 109]] },
    releve:    { head: [50, 13], neck: [50, 23], hip: [50, 57], la: [[38, 13], [47, 2]], ra: [[62, 13], [53, 2]], ll: [[48, 79], [47, 100], [47, 110]], rl: [[52, 79], [53, 100], [53, 110]] },
    arabesque: { head: [35, 22], neck: [40, 31], hip: [47, 62], sh: [41, 35], la: [[28, 31], [14, 28]], ra: [[53, 40], [65, 43]], ll: [[47, 85], [47, 108], [54, 109]], rl: [[68, 60], [89, 57], [96, 57]] },
    jete:      { head: [53, 12], neck: [52, 22], hip: [50, 52], sh: [52, 26], la: [[40, 16], [31, 6]], ra: [[64, 20], [77, 14]], ll: [[29, 52], [9, 52], [3, 51]], rl: [[71, 58], [91, 62], [97, 60]], air: true },
    pirouette: { head: [50, 15], neck: [50, 25], hip: [50, 58], la: [[38, 40], [48, 48]], ra: [[62, 40], [52, 48]], ll: [[50, 80], [50, 100], [50, 110]], rl: [[67, 70], [53, 79], [50, 81]], spin: true },
    saute:     { head: [50, 8], neck: [50, 18], hip: [50, 52], la: [[37, 32], [26, 40]], ra: [[63, 32], [74, 40]], ll: [[48, 74], [47, 93], [47, 100]], rl: [[52, 74], [53, 93], [53, 100]], hop: true },
    reverence: { head: [30, 30], neck: [37, 39], hip: [48, 64], sh: [39, 42], la: [[28, 54], [22, 64]], ra: [[52, 50], [63, 56]], ll: [[46, 86], [46, 108], [38, 109]], rl: [[60, 86], [70, 106], [78, 109]] },
    stand:     { head: [50, 17], neck: [50, 27], hip: [50, 62], la: [[40, 44], [36, 60]], ra: [[60, 44], [64, 60]], ll: [[48, 85], [47, 108], [41, 109]], rl: [[52, 85], [53, 108], [59, 109]] }
  };
  const NAMES = { first: 'first position', plie: 'plié', releve: 'relevé', arabesque: 'arabesque', jete: 'grand jeté', pirouette: 'pirouette', saute: 'sauté', reverence: 'révérence (bow)', stand: 'standing' };

  function dancer(pose, o) {
    o = o || {};
    const p = POSES[pose];
    const sh = p.sh || [p.neck[0] + (p.hip[0] - p.neck[0]) * .12, p.neck[1] + (p.hip[1] - p.neck[1]) * .12];
    const pl = a => a.map(q => q.join(',')).join(' ');
    let s = '';
    if (o.floor !== false) s += `<line x1="6" y1="112" x2="94" y2="112" stroke="#999" stroke-width="1.5"/>`;
    if (p.air) s += `<ellipse cx="50" cy="112" rx="20" ry="2.6" fill="#ccc" stroke="none"/>`;
    if (p.hop) s += `<ellipse cx="50" cy="112" rx="10" ry="2" fill="#ccc" stroke="none"/><path d="M40 104 l-3 4 M60 104 l3 4 M50 104 v5" stroke-width="1.6"/>`;
    if (p.spin) s += `<path d="M28 64 C 30 72, 70 72, 74 63" stroke-width="1.8"/><path d="M74 63 l-6 1 M74 63 l-2 6" stroke-width="1.8"/>`;
    s += `<polyline points="${pl([p.neck, p.hip])}"/>`;
    s += `<polyline points="${pl([sh, ...p.la])}"/><polyline points="${pl([sh, ...p.ra])}"/>`;
    s += `<polyline points="${pl([p.hip, ...p.ll])}"/><polyline points="${pl([p.hip, ...p.rl])}"/>`;
    s += `<circle cx="${p.head[0]}" cy="${p.head[1]}" r="8" fill="#fff"/>`;
    const w = o.w || 86, h = w * 116 / 100;
    const ink = o.ghost ? '#c8c8c8' : '#111';
    return `<svg class="dancer" viewBox="0 0 100 116" width="${f(w)}" height="${f(h)}" role="img" aria-label="dancer: ${NAMES[pose]}">`
      + `<g fill="none" stroke="${ink}" stroke-width="${o.ghost ? 2.4 : 3.2}" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`;
  }

  /* ---------------------------------------------------------------- faces */
  function face(kind, size) {
    const s = size || 34;
    const mouth = {
      happy: 'M11 22 Q20 31 29 22',
      ok: 'M12 25 H28',
      unsure: 'M11 26 Q15.5 22 20 26 T29 26'
    }[kind];
    return `<svg class="face" viewBox="0 0 40 40" width="${s}" height="${s}" role="img" aria-label="${kind} face"><g fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round">`
      + `<circle cx="20" cy="20" r="17.5"/><circle cx="14" cy="15" r="1.6" fill="#111"/><circle cx="26" cy="15" r="1.6" fill="#111"/><path d="${mouth}"/></g></svg>`;
  }

  window.Draw = { glyph, svg, rhythm, staff, noteIcon, symbol, dancer, face, timeSig, BEATS, POSES, NAMES, f };
})();
