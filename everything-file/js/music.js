/* music.js — writes music onto a Pic. One staff space is 10 units everywhere, so every notation picture
   is in the same scale: a quarter note always fits the staff it is laid on. */
(function () {
  'use strict';
  const gw = n => window.BRAVURA[n].a * .04, tw = window.Draw.textWidth;
  const STEM = 1.35, BEAM = 5.2, GAP = 2.6, LINE = 1.35, LEDGER = 1.8, LET = 'CDEFGAB';
  const BOTTOM = { treble: 30, bass: 18, alto: 24, tenor: 22, treble8: 23 };
  const TICKS = { w: 96, h: 48, q: 24, e: 12, s: 6, t: 3, x: 1.5, b: 192 }, LEVEL = { e: 1, s: 2, t: 3, x: 4 };
  const HEAD = { b: 'headBreve', w: 'headWhole', h: 'headHalf' };
  const headOf = (v, set) => set && set !== 'round' ? { x: v === 'w' || v === 'h' ? 'headXCircle' : 'headX', diamond: v === 'w' ? 'headDiamondWhole' : v === 'h' ? 'headDiamondHalf' : 'headDiamond', slash: 'headSlash' }[set] || set : HEAD[v] || 'headBlack';
  /* 'F#5' -> its parts; step() is the height above the staff's bottom line, in half spaces */
  const pitch = s => { const m = /^([A-G])(##|bb|#|b|n)?(-?\d)$/.exec(s); return { L: m[1], acc: m[2] || '', oct: +m[3], dia: +m[3] * 7 + LET.indexOf(m[1]), key: m[1] + (m[2] === '#' || m[2] === 'b' ? m[2] : '') }; };
  const step = (s, clef) => pitch(s).dia - BOTTOM[clef || 'treble'];
  const ACC = { '#': 'sharp', b: 'flat', n: 'natural', '##': 'dsharp', bb: 'dflat' };
  const pretty = s => s.replace('##', '𝄪').replace('#', '♯').replace(/b$/, '♭');

  /* ---------------------------------------------- single symbols */
  /* one note; x is the head's left edge, y its middle */
  function note(p, x, y, v, o) {
    o = o || {}; const col = o.col || 'ink', h = headOf(v, o.head), w = gw(h) * (o.hs || 1), up = o.stem !== 'down', L = (o.len || 35), lev = LEVEL[v] || 0;
    if (!o.noHead) { if (o.letter) letterHead(p, x, y, v, o.letter, col, o.key); else p.glyph(h, x, y, o.hs || 1, col); }
    const W = o.letter ? 15 : w;
    if (v !== 'w' && v !== 'b' && !o.noStem) {
      const sx = up ? x + W - STEM / 2 : x + STEM / 2, ext = { s: 0, t: up ? 3.8 : 4.5, x: up ? 11.7 : 12.4 }[v] || 0, LL = L + ({ t: 3, x: 6 }[v] || 0), d = { x: 4.4, slash: 9.5, shMoon: 4, shMoonW: 4, shTriUp: -4.4, shTriUpW: -4.4 }[o.head] || 1.6;
      p.line(sx, up ? y - (o.noHead ? 0 : d) : y + (o.noHead ? 0 : d), sx, up ? y - LL - ext : y + LL + ext, STEM, col);
      if (lev && !o.noFlag) p.glyph('flag' + { e: 8, s: 16, t: 32, x: 64 }[v] + (up ? 'Up' : 'Down'), sx - STEM / 2, up ? y - LL : y + LL, 1, col);
    }
    for (let i = 0; i < (o.dots || 0); i++) p.circle(x + W + (lev && up && !o.noFlag ? 7 : 5) + i * 6.5, y + (o.dotY || 0), 2.1, { fill: col });
    return W;
  }
  function letterHead(p, x, y, v, t, col, key) {
    const open = v === 'h' || v === 'w', cx = x + 7.5, on = col.slice(0, 2) === 'n:' ? 'onn:' + col.slice(2) : col === 'ink' ? 'onink' : 'black';
    p.at(cx, y, 1, -16, q => q.ellipse(0, 0, open ? 6.9 : 7.6, open ? 5.3 : 6, open ? { fill: 'white', stroke: col, sw: 1.5 } : { fill: col }));
    const acc = t.length > 1, s = acc ? 7.4 : 8.6; p.text(t, cx, y + s * .33, s, { font: 'plain', fill: open ? 'black' : on });
  }
  function rest(p, x, y, v, o) {
    o = o || {}; const n = { b: 'restBreve', w: o.line ? 'restWholeL' : 'restWhole', h: o.line ? 'restHalfL' : 'restHalf', q: 'rest4', e: 'rest8', s: 'rest16', t: 'rest32', x: 'rest64' }[v], col = o.col || 'ink';
    p.glyph(n, x, v === 'w' ? y - 10 : y, 1, col); const w = gw(n);
    for (let i = 0; i < (o.dots || 0); i++) p.circle(x + w + 4.5 + i * 6.5, y - 5, 2.1, { fill: col }); return w;
  }
  /* y is always the top line of the staff */
  function staff(p, x, y, w, o) {
    o = o || {}; const n = o.lines || 5, g = o.gap || 10, off = n === 1 ? 20 : 0;
    for (let i = 0; i < n; i++) p.line(x, y + off + i * g, x + w, y + off + i * g, o.colors ? 2.2 : o.sw || LINE, o.colors ? o.colors[i] : o.col || 'ink', o.cap ? { cap: 'round' } : null);
  }
  const CLEF = { treble: ['gClef', 30], bass: ['fClef', 10], alto: ['cClef', 20], tenor: ['cClef', 10], treble8: ['gClef8vb', 30], perc: ['percClef1', 20], perc2: ['percClef2', 20], tab: ['tab6', 20], tab4: ['tab4', 20] };
  const clef = (p, c, x, y, col, s) => { const [g, dy] = CLEF[c]; p.glyph(g, x, y + dy, s || 1, col || 'ink'); return gw(g) * (s || 1); };
  const SH = { treble: [8, 5, 9, 6, 3, 7, 4], bass: [6, 3, 7, 4, 1, 5, 2], alto: [7, 4, 8, 5, 2, 6, 3], tenor: [2, 6, 3, 7, 4, 8, 5] }, FL = { treble: [4, 7, 3, 6, 2, 5, 1], bass: [2, 5, 1, 4, 0, 3, -1], alto: [3, 6, 2, 5, 1, 4, 0], tenor: [5, 8, 4, 7, 3, 6, 2] };
  const ORDER = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
  /* n sharps (> 0) or flats (< 0) */
  function keysig(p, n, c, x, y, o) {
    o = o || {}; const a = n > 0 ? SH : FL, g = n > 0 ? 'sharp' : 'flat', k = Math.abs(n), w = gw(g) + (n > 0 ? .6 : 1.2); let at = x; c = c === 'treble8' ? 'treble' : a[c] ? c : 'treble';
    for (let i = 0; i < k; i++) { const L = n > 0 ? ORDER[i] : ORDER[6 - i]; p.glyph(g, at, y + 40 - a[c][i] * 5, 1, o.pitched ? 'n:' + L + (n > 0 ? '#' : 'b') : 'ink'); at += w; }
    return k * w;
  }
  const keyAcc = n => { const m = {}; for (let i = 0; i < Math.abs(n || 0); i++) m[n > 0 ? ORDER[i] : ORDER[6 - i]] = n > 0 ? '#' : 'b'; return m; };
  const digits = (p, t, cx, y, s, col) => { const c = [...String(t)], w = c.reduce((a, d) => a + gw('ts' + d) * s, 0); let x = cx - w / 2; c.forEach(d => { p.glyph('ts' + d, x, y, s, col || 'ink'); x += gw('ts' + d) * s; }); return w; };
  const digitW = t => [...String(t)].reduce((a, d) => a + gw('ts' + d), 0);
  function time(p, t, x, y, col) {
    if (t === 'C' || t === 'cut') { const g = t === 'C' ? 'tsCommon' : 'tsCut'; p.glyph(g, x, y + 20, 1, col || 'ink'); return gw(g); }
    const [a, b] = t.split('/'), w = Math.max(digitW(a), digitW(b)); digits(p, a, x + w / 2, y + 10, 1, col); digits(p, b, x + w / 2, y + 30, 1, col); return w;
  }
  function bar(p, kind, x, y, h, o) {
    h = h || 40; const t = 1.7, T = 5.2, col = (o && o.col) || 'ink', c = { fill: col }, dots = X => { p.circle(X, y + h / 2 - 5, 2.1, c); p.circle(X, y + h / 2 + 5, 2.1, c); };
    if (kind === 'single') { p.rect(x, y, t, h, 0, c); return t; }
    if (kind === 'double') { p.rect(x, y, t, h, 0, c); p.rect(x + t + 3.6, y, t, h, 0, c); return 2 * t + 3.6; }
    if (kind === 'dashed') { for (let i = 0; i < 5; i++) p.rect(x, y + i * h / 4.6, t, h / 9, 0, c); return t; }
    if (kind === 'thick') { p.rect(x, y, T, h, 0, c); return T; }
    if (kind === 'final') { p.rect(x, y, t, h, 0, c); p.rect(x + t + 3.6, y, T, h, 0, c); return t + 3.6 + T; }
    if (kind === 'start') { p.rect(x, y, T, h, 0, c); p.rect(x + T + 3.6, y, t, h, 0, c); dots(x + T + 3.6 + t + 5); return T + 3.6 + t + 7.1; }
    if (kind === 'end') { dots(x + 2.1); p.rect(x + 7.1, y, t, h, 0, c); p.rect(x + 7.1 + t + 3.6, y, T, h, 0, c); return 7.1 + t + 3.6 + T; }
    if (kind === 'both') { dots(x + 2.1); p.rect(x + 7.1, y, t, h, 0, c); p.rect(x + 12.4, y, T, h, 0, c); p.rect(x + 21.2, y, t, h, 0, c); dots(x + 27.9); return 30; }
    return 0;
  }
  /* a slur or tie from one point to another; h < 0 curves up */
  function slur(p, x1, y1, x2, y2, h, col, thick) { const T = thick || 2.4, dx = x2 - x1, s = Math.sign(h); p.path([['M', x1, y1], ['C', x1 + dx * .25, y1 + h, x2 - dx * .25, y2 + h, x2, y2], ['C', x2 - dx * .25, y2 + h - s * T, x1 + dx * .25, y1 + h - s * T, x1, y1], ['Z']], { fill: col || 'ink', stroke: col || 'ink', sw: .5, join: 'round' }); }
  const hairpin = (p, x, y, w, h, open, col) => p.poly(open ? [[x + w, y - h / 2], [x, y], [x + w, y + h / 2]] : [[x, y - h / 2], [x + w, y], [x, y + h / 2]], { open: true, stroke: col || 'ink', sw: 1.7, fill: 'none', join: 'miter', cap: 'round' });
  const DYN = { p: 'dynP', m: 'dynM', f: 'dynF', r: 'dynR', s: 'dynS', z: 'dynZ', n: 'dynN' };
  function dyn(p, t, x, y, col) { [...t].forEach(c => { p.glyph(DYN[c], x, y, 1, col || 'ink'); x += gw(DYN[c]) - (c === 'f' ? .6 : 0); }); return x; }
  const dynW = t => [...t].reduce((a, c) => a + gw(DYN[c]) - (c === 'f' ? .6 : 0), 0);

  /* ---------------------------------------------- rhythm */
  /* "q e e -q h. e3 e3 e3" : w h q e s t, dot, - rest, 3 triplet, 5 quintuplet, ~ tied to the next, > accent */
  function parse(str) {
    let at = 0; return str.trim().split(/\s+/).filter(Boolean).map((t, i) => {
      const m = /^(-?)([bwhqestx])(\.{0,2})([356]?)(~?)(>?)$/.exec(t); if (!m) throw new Error('rhythm? ' + t);
      const k = m[4] === '3' ? 2 / 3 : m[4] === '5' ? 4 / 5 : m[4] === '6' ? 2 / 3 : 1, n = TICKS[m[2]] * (m[3].length === 2 ? 1.75 : m[3] ? 1.5 : 1) * k;
      const e = { i, rest: !!m[1], v: m[2], dots: m[3].length, tup: m[4], tie: !!m[5], accent: !!m[6], ticks: n, start: at }; at = Math.round((at + n) * 1000) / 1000; return e; });
  }
  const length = ev => ev.length ? ev[ev.length - 1].start + ev[ev.length - 1].ticks : 0;
  /* beams over a run of notes: pts = [{ x (stem), lev, start }], top(x) = where the first beam lies */
  function beams(p, pts, top, up, col) {
    const s = up ? 1 : -1, seg = (a, b, l) => { const o = s * (l - 1) * (BEAM + GAP), A = top(a) + o, B = top(b) + o; p.poly([[a, A], [b, B], [b, B + s * BEAM], [a, A + s * BEAM]], { fill: col || 'ink' }); };
    const h = STEM / 2; seg(pts[0].x - h, pts[pts.length - 1].x + h, 1);
    for (let l = 2; l <= 4; l++) for (let i = 0; i < pts.length; i++) {
      if (pts[i].lev < l) continue; let j = i; while (j + 1 < pts.length && pts[j + 1].lev >= l) j++;
      if (j > i) seg(pts[i].x - h, pts[j].x + h, l);
      else { const right = i === 0 || (i < pts.length - 1 && pts[i].start % 12 === 0); seg(right ? pts[i].x - h : pts[i].x - 7.5, right ? pts[i].x + 7.5 : pts[i].x + h, l); }
      i = j;
    }
  }
  /* notes that share a beam: inside one beat, rests only in the middle */
  function groups(ev, beat, from) {
    const out = []; let cur = null; const end = () => { if (cur) { while (cur.length && cur[cur.length - 1].rest) cur.pop(); if (cur.filter(e => !e.rest).length > 1) out.push(cur.filter(e => !e.rest)); } cur = null; };
    ev.forEach(e => { const b = Math.floor((e.start + (from || 0) + 1e-6) / beat), ok = LEVEL[e.v] && !e.bar; if (!ok || (cur && cur.beat !== b)) end(); if (!ok) return; if (e.rest) { if (cur) cur.push(e); return; } if (!cur) { cur = []; cur.beat = b; } cur.push(e); }); end(); return out;
  }
  const BOX = { q: '#a6f6ff', ee: '#b9b6ff', e: '#ffc9fb', s: '#cdfc7c', t: '#e3f59a', h: '#fff596', 'h.': '#ffc9bd', w: '#b2fb84', 'q.': '#ffdc66', 'e.': '#ffd3a1', 't3': '#98f7cd', rest: '#cfd2d6', long: '#bcc1c6' };
  function boxColor(e, ev, beat) {
    if (e.rest) return e.ticks > 24 ? BOX.long : BOX.rest; if (e.tup) return BOX.t3; if (beat === 36 && e.v === 'e' && !e.dots && ev.filter(x => x.v === 'e' && !x.rest && Math.floor(x.start / 36) === Math.floor(e.start / 36)).length === 3) return BOX.t3;
    if (e.v === 'e' && !e.dots && beat === 24) { const mate = ev.find(x => x !== e && !x.rest && x.v === 'e' && !x.dots && Math.floor(x.start / 24) === Math.floor(e.start / 24)); if (mate) return BOX.ee; }
    return BOX[e.v + (e.dots ? '.' : '')] || BOX[e.v] || BOX.q;
  }
  const BW = 60;
  /* o: box none|outline|color · syll · sticks · beat 24|36 · from (ticks into the beat where the picture starts) · first (beat number) · beatNo(tick) */
  function rhythm(p, str, o) {
    o = o || {}; const ev = typeof str === 'string' ? parse(str) : str, beat = o.beat || 24, from = o.from || 0, k = (o.bw || BW) / 24, len = length(ev), X = t => (o.x || 0) + t * k, Y = o.y || 0;
    const boxed = o.box && o.box !== 'none', colors = o.box === 'color', big = ev.some(e => e.tup), T = Y - (big ? 52 : 46), B = Y + 11.5;
    ev.forEach(e => { const into = (e.start + from) % beat, room = beat - into, slot = beat === 36 ? (e.ticks >= 36 && into === 0 ? 36 : Math.min(e.ticks, 12)) : Math.min(e.ticks, into ? Math.min(room, 12) : beat); e.cx = X(e.start + (e.tup ? e.ticks : slot) / 2); if (boxed === false && e.ticks > beat) e.cx = X(e.start + beat / 2); });
    /* the beat boxes, each coloured by the notes inside it */
    if (boxed) for (let b = Math.floor((from + 1e-6) / beat); b * beat - from < len - 1e-6; b++) {
      const a = Math.max(0, b * beat - from), z = Math.min(len, (b + 1) * beat - from), openL = b * beat - from < -1e-6, openR = (b + 1) * beat - from > len + 1e-6, r = 6, cor = [openL ? 0 : r, openR ? 0 : r, openR ? 0 : r, openL ? 0 : r], st = o.boxLine || '#5b6068';
      if (colors) { const seg = []; ev.forEach(e => { const s = Math.max(a, e.start), f = Math.min(z, e.start + e.ticks); if (f - s < 1e-6) return; const c = boxColor(e, ev, beat), l = seg[seg.length - 1]; if (l && l.c === c) l.f = f; else seg.push({ s, f, c }); });
        seg.forEach((g, i) => p.rect(X(g.s), T, X(g.f) - X(g.s), B - T, [i ? 0 : cor[0], i < seg.length - 1 ? 0 : cor[1], i < seg.length - 1 ? 0 : cor[2], i ? 0 : cor[3]], { fill: g.c })); }
      else p.rect(X(a), T, X(z) - X(a), B - T, cor, { fill: '#ffffff' });
      const L = X(a), R = X(z), sw = { stroke: st, sw: 1, fill: 'none', det: 1 };
      if (!openL && !openR) p.rect(L, T, R - L, B - T, r, sw);
      else if (openR) p.path(`M${R} ${T}H${L + r}Q${L} ${T} ${L} ${T + r}V${B - r}Q${L} ${B} ${L + r} ${B}H${R}`, sw);
      else p.path(`M${L} ${T}H${R - r}Q${R} ${T} ${R} ${T + r}V${B - r}Q${R} ${B} ${R - r} ${B}H${L}`, sw);
    }
    const g = groups(ev, beat, from), inBeam = new Map(); g.forEach(q => q.forEach(e => inBeam.set(e, q)));
    ev.forEach(e => {
      const col = o.col ? o.col(e) : 'ink';
      if (e.rest) { const w = gw({ w: 'restWholeL', h: 'restHalfL', q: 'rest4', e: 'rest8', s: 'rest16', t: 'rest32' }[e.v]); e.w = w; const mid = (T + B) / 2 + 1; rest(p, e.cx - w / 2, mid, e.v, { line: true, dots: e.dots, col }); return; }
      const solid = e.v !== 'w' && e.v !== 'h', stick = o.sticks && solid, w = gw(headOf(e.v, o.head)); e.w = w; const x = stick ? e.cx - w + STEM / 2 : e.cx - w / 2; e.sx = x + w - STEM / 2; e.hx = x;
      note(p, x, Y, e.v, { dots: e.dots, noFlag: inBeam.has(e), noHead: stick, head: o.head, col });
      if (boxed && e.ticks > beat && (e.v === 'h' || e.v === 'w')) p.line(x + w + (e.dots ? 12 : 4), Y + 1, X(e.start + e.ticks) - 7, Y + 1, 2.8, col, { cap: 'round' });
      if (e.accent) p.glyph('accentB', e.cx - gw('accentB') / 2, Y + 8, 1, col);
    });
    g.forEach(q => beams(p, q.map(e => ({ x: e.sx, lev: LEVEL[e.v], start: e.start + from })), () => Y - 35, true));
    ev.forEach((e, i) => { const n = ev[i + 1]; if (e.tie && n) slur(p, e.hx + 7, Y + 6.5, n.hx + 5, Y + 6.5, 9); });
    /* the 3 over a triplet */
    for (let i = 0; i < ev.length; i++) if (ev[i].tup) { let j = i, sum = 0; const unit = ev[i].tup === '5' || LEVEL[ev[i].v] ? 24 : ev[i].v === 'q' ? 48 : 96; while (j < ev.length && ev[j].tup && sum < unit - .01) sum += ev[j++].ticks; const a = ev[i], z = ev[j - 1], n = a.v === 's' && ev[i].tup === '6' ? '6' : a.tup, L = a.sx != null ? a.sx : a.cx - 5, R = z.sx != null ? z.sx : z.cx + 5, c = (L + R) / 2;
      const joined = inBeam.has(a) && inBeam.get(a).length === j - i; p.text(n, c, Y - (joined ? 38.5 : 37), 12, { font: 'italic' });
      if (!joined) { const y = Y - 41; p.path(`M${L - 2} ${y + 5}V${y}H${c - 6}M${c + 6} ${y}H${R + 2}V${y + 5}`, { stroke: 'ink', sw: 1.2, fill: 'none' }); } i = j - 1; }
    if (o.syll && o.syll !== 'none') words(p, ev, Object.assign({}, o, { beat, from, X, y: (boxed ? B : Y + 7) + 13 }));
    return { ev, w: X(len) - X(0), T, B };
  }
  /* ---------------------------------------------- what is said under the notes
     The counting tables are the ones Rhythm Poetry, Ostinato Builder and the video studio use. */
  const V = s => s.split(' '), T4 = (a, b, c, d, q) => ({ a: [a, b, c, d], q });
  const SAY = {
    kodaly: { one: 'Ta', two: V('Ti ti'), four: V('Ti ki ti ki'), three: V('Ti ti ti'), six: V('Ti ki ti ki ti ki'), hold: { 48: V('To e'), 72: V('To e o'), 96: V('To e o e'), 36: V('Ta i') }, rest: 'Shh' },
    beat: { one: 'Ta', two: V('Ta ti'), four: V('Ta ka ti ki'), three: V('Ti da di'), six: V('Ti ri da ri di ri'), rest: 'Shh' },
    gordon: { one: 'Du', two: V('Du de'), four: V('Du ta de ta'), three: V('Du da di'), six: V('Du ta da ta di ta'), rest: 'Shh' },
    takadimi: { one: 'Ta', two: V('Ta di'), four: V('Ta ka di mi'), three: V('Ta ki da'), six: V('Ta va ki di da ma'), rest: 'Shh' },
    fruit: { one: 'Pie', two: V('Ap ple'), four: V('Wa ter mel on'), three: V('Pine ap ple'), six: V('Ap ple Cher ry Lem on'), hold: { 48: ['Or', 'ange'], 72: V('O re o'), 96: V('Ba ha hon ey') }, rest: 'Shh',
      mix: { '4:1110': V('Co co nut'), '4:1011': V('Blue ber ry'), '4:1101': V('Ba na na'), '4:1001': V('Grape fruit'), '4:1100': V('Man go'), '3:101': V('Le mon'), '3:110': V('Yo gurt'), '3:011': V('Spi cy') } },
    count: {}
  };
  function words(p, ev, o) {
    const S = SAY[o.syll], out = [], beat = o.beat;
    const beats = {}; ev.forEach(e => { const b = Math.floor((e.start + o.from + 1e-6) / beat); (beats[b] = beats[b] || []).push(e); });
    Object.keys(beats).forEach(b => {
      const inb = beats[b], off = inb.map(e => e.start + o.from - b * beat); let n = [1, 2, 3, 4, 6, 8, 12].find(k => off.every(x => Math.abs(x * k / beat - Math.round(x * k / beat)) < .01)) || 1;
      const wide = inb.some(e => e.tup && e.v === 'q');
      inb.forEach((e, i) => {
        let s = Math.round(off[i] * n / beat), t = '', hold = null; const no = o.beatNo ? o.beatNo(e.start + o.from) : +b + 1;
        if (o.syll === 'count') {
          if (beat === 36) { const q = (e.start + o.from) / 12, w = Math.floor(q + 1e-6); t = Math.abs(q - w) < .01 ? String((o.beatNo ? o.beatNo(e.start + o.from) : w % 6 + 1)) : '&'; }
          else if (e.tup && !wide) t = e.tup === '3' && e.v === 'e' ? [String(no), 'trip', 'let'][s * 3 / n] || '' : s ? '' : String(no); else t = n <= 1 ? String(no) : n === 2 ? [String(no), '&'][s] : n === 4 ? [String(no), 'e', '&', 'a'][s] : s ? '' : String(no);
          if (e.rest) t = t ? '(' + t + ')' : ''; else if (beat === 24 && e.ticks > beat && off[i] === 0) hold = Array.from({ length: Math.ceil(e.ticks / beat - .01) }, (_, h) => String(h ? (o.beatNo ? o.beatNo(e.start + o.from + h * beat) : no + h) : t));
        } else if (e.rest) t = e.ticks >= 24 ? S.rest : e.ticks >= 12 ? 'Sh' : '';
        else {
          const real = inb.filter(x => !x.rest), on = Array(n).fill(0); real.forEach(x => { on[Math.round((x.start + o.from - b * beat) * n / beat)] = 1; }); const mix = S.mix && S.mix[n + ':' + on.join('')];
          if (mix && !inb.some(x => x.rest)) t = mix[i]; else if (beat === 36 && n <= 3) t = n === 1 || (n === 3 && e.ticks >= 36) ? S.one : S.three[s]; else t = n === 1 ? (beat === 24 && e.ticks < 24 && !e.tup ? S.two[0] : S.one) : n === 2 ? (o.syll === 'kodaly' && e.ticks > 12 && e.ticks < 36 ? 'ta' : S.two[s]) : n === 3 ? S.three[s] : n === 4 ? S.four[s] : n === 6 ? S.six[s] : '';
          if (o.syll === 'kodaly' && beat === 24 && s === 0 && n === 4 && e.v === 'e' && e.dots) t = 'Ti';
          if (o.syll === 'kodaly' && beat === 24 && off[i] === 0 && e.ticks >= 24 && e.ticks <= 36) t = 'Ta';
          if (o.syll === 'fruit' && e.ticks >= 24 && off[i] === 0 && !e.tup) t = S.one; if (beat === 24 && e.ticks > 24 && !e.tup) { const H = off[i] === 0 && S.hold && S.hold[e.ticks], k = Math.ceil((e.ticks + off[i]) / 24 - .01); hold = H || (o.syll === 'fruit' ? null : Array.from({ length: k }, (_, h) => h ? (/[aeiou]/.exec(t.split('').reverse().join('')) || [''])[0] : t)); }
        }
        if (o.caps !== false && t && off[i] < .01 && o.syll !== 'count') t = t[0].toUpperCase() + t.slice(1);
        const nx = inb[i + 1]; out.push({ x: e.cx, t: hold ? hold[0] : t, join: !!(nx && !nx.rest && !e.rest && o.syll !== 'count') || (!!hold && o.syll !== 'count') });
        if (hold) hold.slice(1).forEach((h, q) => out.push({ x: (a => o.X((a + Math.min(a + beat, e.start + o.from + e.ticks)) / 2 - o.from))((+b + q + 1) * beat), t: h, join: q < hold.length - 2 && o.syll !== 'count', soft: o.syll === 'count' }));
      });
    });
    const list = out.filter(w => w.t); let size = 13;
    for (let i = 1; i < list.length; i++) { const a = list[i - 1], b = list[i], need = (tw(a.t, 13) + tw(b.t, 13)) / 2 + (a.join ? 3.6 : 2.4); size = Math.min(size, 13 * (b.x - a.x) / need); }
    size = Math.max(size, 7.5);
    list.forEach((w, i) => { p.text(w.soft ? '(' + w.t + ')' : w.t, w.x, o.y, size, { font: 'plain' }); const n = list[i + 1]; if (w.join && n) { const L = w.x + tw(w.t, size) / 2, R = n.x - tw(n.t, size) / 2; if (R - L > 2.4) { const c = (L + R) / 2, h = Math.min(4, (R - L) * .5) / 2; p.line(c - h, o.y - size * .24, c + h, o.y - size * .24, 1.1, 'ink'); } } });
  }

  /* ---------------------------------------------- notes on a staff
     o: clef · key (sharps + / flats -) · time · names none|in|below|solfa · els [{ p:'C4'|['C4','E4'], v, dots, below, above, col } | { rest, v } | { bar } | { gap }]
        noStaff · noClef · width · tonic (for solfège) · gap (extra space between notes) */
  const SOL = ['Do', 'Re', 'Mi', 'Fa', 'So', 'La', 'Ti'];
  function onStaff(p, o) {
    const c = o.clef || 'treble', y0 = o.y || 0; let x = o.x || 0; const x0 = x, els = o.els || [], q = new window.Pic(), ka = keyAcc(o.key); x += 4;
    if (!o.noClef) { clef(q, c, x, y0); x += gw(CLEF[c][0]) + 7; } if (o.key) x += keysig(q, o.key, c, x, y0, { pitched: o.pitched }) + 7; if (o.time) x += time(q, o.time, x, y0) + 9; else if (!o.noClef) x += 3;
    const SP = { b: 40, w: 32, h: 26, q: 20, e: 15, s: 12, t: 11, x: 11 }, big = o.names === 'in', GAPX = o.gap || 0, place = []; let mem = {}, at = 0, low = 40, lowest = y0 + 40;
    els.forEach(e => {
      if (e.bar) { mem = {}; x += 3; place.push({ bar: e.bar, x, e }); x += { single: 1.7, double: 7, final: 10.5, start: 17.6, end: 17.6, both: 30 }[e.bar] + 9; at = 0; return; }
      if (e.gap) { x += e.gap; return; }
      const ticks = TICKS[e.v] * (e.dots ? 1.5 : 1);
      if (e.rest) { place.push({ rest: 1, e, x, v: e.v, start: at, ticks }); x += gw({ w: 'restWhole', h: 'restHalf', q: 'rest4', e: 'rest8', s: 'rest16', t: 'rest32' }[e.v] || 'rest4') + (e.dots ? 8 : 0) + SP[e.v] + GAPX; at += ticks; return; }
      const ps = [].concat(e.p).map(s => ({ s, ...pitch(s), st: step(s, c) })).sort((a, b) => a.st - b.st);
      const accs = ps.filter(n => { if (o.allAcc) return n.acc; const now = mem[n.L + n.oct] !== undefined ? mem[n.L + n.oct] : ka[n.L] || '', want = n.acc === 'n' ? '' : n.acc; mem[n.L + n.oct] = want; return want !== now; }).map(n => ({ n, g: ACC[n.acc || 'n'] })); let aw = 0; accs.forEach((a, i) => { a.col = accs.length > 1 ? (accs.length - 1 - i) % 2 : 0; aw = Math.max(aw, (a.col + 1) * 9.5); });
      x += aw; const w = big ? 15 : gw(HEAD[e.v] || 'headBlack'), N = { e, ps, accs, x, w, v: e.v, dots: e.dots, start: at, ticks, lev: LEVEL[e.v] || 0 };
      N.down = e.stem ? e.stem === 'down' : (ps[0].st - 4) + (ps[ps.length - 1].st - 4) >= 0; place.push(N); x += w + (e.dots ? 8 : 0) + SP[e.v] + GAPX; at += ticks;
    });
    const Yof = st => y0 + 40 - st * 5, g = o.noBeam ? [] : groups(place.map(n => n.ps || n.rest ? n : { v: 'q', bar: 1, start: n.start || 0 }), o.time && /\/8$/.test(o.time) && !/^(3|2|4)\//.test(o.time) ? 36 : 24, 0), beamed = new Set(); g.forEach(G => G.forEach(n => beamed.add(n)));
    const color = n => 'n:' + n.L + (n.acc === '#' || n.acc === 'b' ? n.acc : '');
    place.forEach(n => {
      if (n.bar) return bar(q, n.bar, n.x, y0); if (n.rest) return rest(q, n.x, y0 + 20, n.v, { dots: n.dots || n.e.dots });
      const lo = n.ps[0], hi = n.ps[n.ps.length - 1], wid = n.w; n.lo = lo; n.hi = hi;
      for (let s = -2; s >= lo.st; s -= 2) q.line(n.x - 4.5, Yof(s), n.x + wid + 4.5, Yof(s), LEDGER, 'ink'); for (let s = 10; s <= hi.st; s += 2) q.line(n.x - 4.5, Yof(s), n.x + wid + 4.5, Yof(s), LEDGER, 'ink');
      n.accs.forEach(a => q.glyph(a.g, n.x - 9.5 * (a.col + 1) + (a.g === 'flat' ? 1 : 0), Yof(a.n.st), 1, color(a.n)));
      n.ps.forEach((z, i) => { let hx = n.x; const pr = n.ps[i - 1]; z.off = pr && z.st - pr.st === 1 && !pr.off; if (z.off) hx += n.down ? -wid + 1.3 : wid - 1.3; note(q, hx, Yof(z.st), n.v, { noStem: true, dots: n.dots, dotY: z.st % 2 === 0 ? -5 : 0, col: n.e.col || color(z), letter: big ? (o.say ? o.say(z) : pretty(z.key)) : '', noFlag: true }); });
      if (n.v !== 'w' && n.v !== 'b' && !beamed.has(n)) { const sx = n.down ? n.x + STEM / 2 : n.x + wid - STEM / 2, a = Yof(n.down ? hi.st : lo.st), z = Yof(n.down ? lo.st : hi.st); let tip = n.down ? z + 35 : z - 35; if (n.down && tip < y0 + 20) tip = y0 + 20; if (!n.down && tip > y0 + 20) tip = y0 + 20; const col = n.ps.length === 1 ? color(lo) : 'ink'; q.line(sx, a + (n.down ? 1.6 : -1.6), sx, tip, STEM, n.e.col || col); if (n.lev) q.glyph('flag' + { e: 8, s: 16, t: 32, x: 64 }[n.v] + (n.down ? 'Down' : 'Up'), sx - STEM / 2, tip, 1, n.e.col || col); }
      lowest = Math.max(lowest, Yof(lo.st) + 6);
    });
    g.forEach(G => {
      const far = G.reduce((a, n) => a + n.ps[0].st + n.ps[n.ps.length - 1].st - 8, 0), down = far >= 0, tip = n => Yof(down ? n.ps[0].st : n.ps[n.ps.length - 1].st), sx = n => down ? n.x + STEM / 2 : n.x + n.w - STEM / 2, a = G[0], z = G[G.length - 1];
      const sl = Math.max(-9, Math.min(9, (tip(z) - tip(a)) * .45)) / Math.max(1, sx(z) - sx(a)); let b = down ? -Infinity : Infinity; G.forEach(n => { const k = tip(n) + (down ? 30 : -30) - sl * (sx(n) - sx(a)); b = down ? Math.max(b, k) : Math.min(b, k); });
      const top = X => b + sl * (X - sx(a)); G.forEach(n => q.line(sx(n), Yof(down ? n.ps[n.ps.length - 1].st : n.ps[0].st) + (down ? 1.6 : -1.6), sx(n), top(sx(n)), STEM, color(n.ps[0]))); beams(q, G.map(n => ({ x: sx(n), lev: n.lev, start: n.start })), top, !down); if (down) lowest = Math.max(lowest, top(sx(a)) + 2, top(sx(z)) + 2);
    });
    place.forEach((n, i) => { if (!n.ps) return; const nx = place.slice(i + 1).find(m => m.ps); if (n.e.tie && nx) slur(q, n.x + n.w * .7, Yof(n.ps[0].st) + (n.down ? -7 : 7), nx.x + nx.w * .3, Yof(nx.ps[0].st) + (n.down ? -7 : 7), n.down ? -8 : 8); });
    const endX = Math.max(x - (els.length && els[els.length - 1].bar ? 9 : 2), o.width ? x0 + o.width : 0);
    if (!o.noStaff) staff(p, x0, y0, endX - x0, { colors: o.lineColors, col: o.lineCol }); if (o.openBar) bar(p, 'single', x0, y0); p.add(q);
    const ly = Math.max(lowest, y0 + 46) + 12;
    place.forEach(n => { if (!n.ps) return; const t = n.e.below != null ? n.e.below : o.names === 'below' ? n.ps.map(z => pretty(z.key)).join(' ') : o.names === 'solfa' ? (o.say ? o.say(n.ps[0]) : SOL[((n.ps[0].dia - LET.indexOf(o.tonic || 'C')) % 7 + 7) % 7]) : ''; if (t) p.text(t, n.x + n.w / 2, ly, 12.5, { font: 'plain', fill: n.ps.length === 1 ? 'ink' : 'ink' }); if (n.e.above) p.text(n.e.above, n.x + n.w / 2, Math.min(y0, Yof(n.ps[n.ps.length - 1].st) - 6) - 7, 12, { font: 'plain' }); });
    return { place, end: endX, y0, lowest };
  }
  function grand(p, x, y, w, o) { staff(p, x, y, w); staff(p, x, y + 100, w); const h = 140; p.at(x - 11, y + h, [3, h / 39.9], 0, q => q.glyph('brace', 0, 0, 1)); bar(p, 'single', x - .6, y, h); if (!(o && o.noClef)) { clef(p, 'treble', x + 5, y); clef(p, 'bass', x + 5, y + 100); } if (o && o.end) bar(p, 'single', x + w - 1, y, h); }

  /* d: toks · time ('' for none) · per (measures on a line) · box · syll · sticks · line (one-line staff) */
  const METER = t => { const [a, b] = t.split('/').map(Number); return { len: a * 96 / b, beat: b === 8 ? 36 : 24 }; };
  function rhythmLine(p, d) {
    const ev = parse(d.toks || ''), T = d.time ? METER(d.time) : null, len = T ? T.len : 96 * 2, beat = T ? T.beat : 24, ms = [[]]; let at = 0;
    ev.forEach(e => { if (at >= len - 1e-6) { ms.push([]); at = 0; } ms[ms.length - 1].push(Object.assign({}, e, { start: at })); at = Math.round((at + e.ticks) * 1000) / 1000; });
    const boxed = d.box && d.box !== 'none', rowH = (d.syll && d.syll !== 'none' ? 98 : 76), B = T ? 9 : 0, lead = T ? 34 : 0, per = d.per || 4, full = T && at >= len - 1e-6, rows = []; ms.forEach((m, i) => { const r = Math.floor(i / per); (rows[r] = rows[r] || []).push(m); });
    rows.forEach((row, r) => { let x = 0; const y = r * rowH, q = new window.Pic(); if (T && r === 0) time(q, d.time, 0, y - 37); x = lead; row.forEach((m, i) => { if (m.length) { const k = rhythm(q, m, { x, y, box: d.box, syll: d.syll, sticks: d.sticks, beat }); x += k.w; } if (T) { x += B; const last = r === rows.length - 1 && i === row.length - 1; x += bar(q, last ? (full ? 'final' : 'single') : 'single', x, y - 37) + (last ? 0 : B); } }); if (d.line && !boxed) p.line(lead ? lead - 8 : 0, y, x, y, LINE); p.add(q); });
    return { left: T ? len - (at % len || (ev.length ? len : 0)) : Infinity, measures: ms.length };
  }

  window.Music = { rhythmLine, METER, gw, note, rest, staff, clef, keysig, keyAcc, time, digits, digitW, bar, slur, hairpin, dyn, dynW, parse, length, rhythm, onStaff, grand, pitch, step, pretty, letterHead, SAY, BOX, TICKS, LEVEL, STEM, LINE, BW, SOL, LET, BOTTOM, CLEF, beams };
})();
