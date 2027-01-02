/* pic.js — the drawing toolkit.

   Everything in the Everything File is drawn by code, never stored as a picture. A Pic is a flat list of
   shapes (absolute M/L/C/Z paths), so the same drawing can be any size, any colour, with or without a
   white edge, and its true edges are always known: every PNG is trimmed exactly.

   Colours can be names that are only looked up at the end (see paint()):
     ink          the colour the teacher picked
     n:C  n:F#    the note's own colour when "Note colours" is on, otherwise ink
     N:C          always the note's own colour      on:C   black or white, whichever reads on N:C
     skin skin2   the hand colour and its darker line                                            */
(function () {
  'use strict';
  const r2 = n => Math.round(n * 100) / 100;

  /* ------------------------------------------------ paths */
  const cache = new Map();
  function parse(d) {
    if (cache.has(d)) return cache.get(d);
    const out = []; let x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, prev = '';
    const re = /([MLHVCSQTAZmlhvcsqtaz])([^MLHVCSQTAZmlhvcsqtaz]*)/g, need = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
    const curve = (a, b, c, e, f, g) => { out.push(['C', a, b, c, e, f, g]); px = c; py = e; x = f; y = g; };
    let m;
    while ((m = re.exec(d))) {
      const up = m[1].toUpperCase(), rel = m[1] !== up, n = (m[2].match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || []).map(Number);
      if (up === 'Z') { out.push(['Z']); x = sx; y = sy; prev = 'Z'; continue; }
      let cmd = up;
      for (let i = 0; i + need[up] <= n.length && need[up]; i += need[up]) {
        const a = n.slice(i, i + need[up]), ox = rel ? x : 0, oy = rel ? y : 0;
        if (cmd === 'M') { x = a[0] + ox; y = a[1] + oy; sx = x; sy = y; out.push(['M', x, y]); cmd = 'L'; prev = 'M'; continue; }
        if (cmd === 'L') { x = a[0] + ox; y = a[1] + oy; out.push(['L', x, y]); }
        else if (cmd === 'H') { x = a[0] + ox; out.push(['L', x, y]); }
        else if (cmd === 'V') { y = a[0] + oy; out.push(['L', x, y]); }
        else if (cmd === 'C') curve(a[0] + ox, a[1] + oy, a[2] + ox, a[3] + oy, a[4] + ox, a[5] + oy);
        else if (cmd === 'S') { const c = prev === 'C' || prev === 'S'; curve(c ? 2 * x - px : x, c ? 2 * y - py : y, a[0] + ox, a[1] + oy, a[2] + ox, a[3] + oy); }
        else if (cmd === 'Q' || cmd === 'T') {
          const q = prev === 'Q' || prev === 'T', cx = cmd === 'Q' ? a[0] + ox : q ? 2 * x - px : x, cy = cmd === 'Q' ? a[1] + oy : q ? 2 * y - py : y;
          const ex = a[cmd === 'Q' ? 2 : 0] + ox, ey = a[cmd === 'Q' ? 3 : 1] + oy;
          curve(x + 2 / 3 * (cx - x), y + 2 / 3 * (cy - y), ex + 2 / 3 * (cx - ex), ey + 2 / 3 * (cy - ey), ex, ey); px = cx; py = cy;
        } else if (cmd === 'A') arc(x, y, a[0], a[1], a[2], a[3], a[4], a[5] + ox, a[6] + oy, curve);
        prev = cmd;
      }
    }
    cache.set(d, out); return out;
  }
  function arc(x1, y1, rx, ry, rot, large, sweep, x2, y2, curve) {
    if (!rx || !ry || (x1 === x2 && y1 === y2)) return curve(x1, y1, x2, y2, x2, y2);
    rx = Math.abs(rx); ry = Math.abs(ry);
    const f = rot * Math.PI / 180, c = Math.cos(f), s = Math.sin(f), dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, ax = c * dx + s * dy, ay = -s * dx + c * dy;
    const l = ax * ax / (rx * rx) + ay * ay / (ry * ry); if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
    const q = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * ay * ay - ry * ry * ax * ax) / (rx * rx * ay * ay + ry * ry * ax * ax))) * (!!large === !!sweep ? -1 : 1);
    const ux = q * rx * ay / ry, uy = -q * ry * ax / rx, cx = c * ux - s * uy + (x1 + x2) / 2, cy = s * ux + c * uy + (y1 + y2) / 2;
    const t1 = Math.atan2((ay - uy) / ry, (ax - ux) / rx); let dt = Math.atan2((-ay - uy) / ry, (-ax - ux) / rx) - t1;
    if (sweep && dt < 0) dt += 2 * Math.PI; if (!sweep && dt > 0) dt -= 2 * Math.PI;
    const k = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-6)), st = dt / k, h = 4 / 3 * Math.tan(st / 4);
    const at = (u, v) => [cx + c * rx * u - s * ry * v, cy + s * rx * u + c * ry * v];
    for (let i = 0; i < k; i++) {
      const a = t1 + i * st, b = a + st, p = at(Math.cos(a) - h * Math.sin(a), Math.sin(a) + h * Math.cos(a)), q2 = at(Math.cos(b) + h * Math.sin(b), Math.sin(b) - h * Math.cos(b)), e = i === k - 1 ? [x2, y2] : at(Math.cos(b), Math.sin(b));
      curve(p[0], p[1], q2[0], q2[1], e[0], e[1]);
    }
  }
  const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  const ID = [1, 0, 0, 1, 0, 0];
  const xf = (segs, m) => segs.map(s => { const o = [s[0]]; for (let i = 1; i < s.length; i += 2) o.push(m[0] * s[i] + m[2] * s[i + 1] + m[4], m[1] * s[i] + m[3] * s[i + 1] + m[5]); return o; });
  const str = segs => { let s = ''; for (const g of segs) { s += g[0]; for (let i = 1; i < g.length; i++) s += (i > 1 ? ' ' : '') + r2(g[i]); } return s; };
  function grow(b, segs, pad) {
    let x = 0, y = 0; const put = (u, v) => { if (u - pad < b[0]) b[0] = u - pad; if (v - pad < b[1]) b[1] = v - pad; if (u + pad > b[2]) b[2] = u + pad; if (v + pad > b[3]) b[3] = v + pad; };
    for (const s of segs) {
      if (s[0] === 'Z') continue;
      if (s[0] === 'C') for (const k of [0, 1]) {
        const p0 = k ? y : x, p1 = s[1 + k], p2 = s[3 + k], p3 = s[5 + k], a = -p0 + 3 * p1 - 3 * p2 + p3, bb = 2 * (p0 - 2 * p1 + p2), c = p1 - p0, ts = [];
        if (Math.abs(a) < 1e-9) { if (Math.abs(bb) > 1e-9) ts.push(-c / bb); } else { const D = bb * bb - 4 * a * c; if (D >= 0) ts.push((-bb + Math.sqrt(D)) / (2 * a), (-bb - Math.sqrt(D)) / (2 * a)); }
        for (const t of ts) if (t > 0 && t < 1) { const u = 1 - t, v = u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3; k ? put(s[5], v) : put(v, s[6]); }
      }
      x = s[s.length - 2]; y = s[s.length - 1]; put(x, y);
    }
  }

  /* ------------------------------------------------ the drawing */
  class Pic {
    constructor() { this.el = []; this.b = [Infinity, Infinity, -Infinity, -Infinity]; this.m = ID; }
    /* draw inside fn with everything moved, scaled (s or [sx, sy]) and turned (degrees) */
    at(x, y, s, rot, fn) { const keep = this.m, a = (rot || 0) * Math.PI / 180, sx = Array.isArray(s) ? s[0] : s == null ? 1 : s, sy = Array.isArray(s) ? s[1] : sx, c = Math.cos(a), i = Math.sin(a); this.m = mul(this.m, [c * sx, i * sx, -i * sy, c * sy, x, y]); fn(this); this.m = keep; return this; }
    with(m, fn) { const keep = this.m; this.m = mul(this.m, m); fn(this); this.m = keep; return this; }
    path(d, o) {
      o = o || {}; const m = this.m, segs = xf(typeof d === 'string' ? parse(d) : d, m), k = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));
      const e = { s: segs, fill: o.fill === undefined ? (o.stroke ? 'none' : 'ink') : o.fill, stroke: o.stroke || 'none', sw: (o.sw || 0) * k };
      if (o.cap) e.cap = o.cap; if (o.join) e.join = o.join; if (o.op != null && o.op < 1) e.op = o.op; if (o.dash) e.dash = o.dash.map(n => n * k); if (o.rule) e.rule = o.rule; if (o.det) e.det = 1; if (o.bare) e.bare = 1;
      this.el.push(e); if (!o.free) grow(this.b, segs, e.stroke !== 'none' ? e.sw / 2 : 0); return this;
    }
    line(x1, y1, x2, y2, sw, col, o) { return this.path([['M', x1, y1], ['L', x2, y2]], Object.assign({ stroke: col || 'ink', sw: sw, fill: 'none' }, o)); }
    rect(x, y, w, h, r, o) {
      if (!r) return this.path([['M', x, y], ['L', x + w, y], ['L', x + w, y + h], ['L', x, y + h], ['Z']], o);
      const q = Array.isArray(r) ? r : [r, r, r, r], k = .4477, X = x + w, Y = y + h;   // corners: top left, top right, bottom right, bottom left
      return this.path([['M', x + q[0], y], ['L', X - q[1], y], ['C', X - q[1] * k, y, X, y + q[1] * k, X, y + q[1]], ['L', X, Y - q[2]], ['C', X, Y - q[2] * k, X - q[2] * k, Y, X - q[2], Y], ['L', x + q[3], Y], ['C', x + q[3] * k, Y, x, Y - q[3] * k, x, Y - q[3]], ['L', x, y + q[0]], ['C', x, y + q[0] * k, x + q[0] * k, y, x + q[0], y], ['Z']], o);
    }
    ellipse(x, y, rx, ry, o) { const k = .5523; return this.path([['M', x + rx, y], ['C', x + rx, y + ry * k, x + rx * k, y + ry, x, y + ry], ['C', x - rx * k, y + ry, x - rx, y + ry * k, x - rx, y], ['C', x - rx, y - ry * k, x - rx * k, y - ry, x, y - ry], ['C', x + rx * k, y - ry, x + rx, y - ry * k, x + rx, y], ['Z']], o); }
    circle(x, y, r, o) { return this.ellipse(x, y, r, r, o); }
    poly(pts, o) { const s = pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]); if (!o || !o.open) s.push(['Z']); return this.path(s, o); }
    /* a music symbol: 10 units are one staff space */
    glyph(name, x, y, s, fill, o) { const g = window.BRAVURA[name]; if (!g) throw new Error('no symbol ' + name); const k = .04 * (s || 1); return this.at(x, y, k, 0, p => p.path(g.d, Object.assign({ fill: fill || 'ink' }, o))); }
    /* words, as outlines: size is the height of the letters' em, y the line they stand on */
    text(t, x, y, size, o) {
      o = o || {}; const f = FONTS[o.font || 'plain'] || FONTS.plain, k = size / 1000, w = textWidth(t, size, o); let cx = x - (o.align === 'right' ? w : o.align === 'left' ? 0 : w / 2);
      const chars = [...String(t)];
      chars.forEach((c, i) => { if (SIGN[c]) { const s = size * .032; this.glyph(SIGN[c], cx + size * .03, y - size * (c === '♭' ? .22 : .33), s, o.fill || 'ink'); cx += signW(c, size); return; } const g = f.g[c.codePointAt(0)] || FONTS.plain.g[c.codePointAt(0)]; if (!g) return; if (g[1]) this.at(cx, y, k, 0, p => p.path(g[1], { fill: o.fill || 'ink', stroke: o.stroke, sw: o.sw ? o.sw / k : 0, join: 'round', dash: o.dash && o.dash.map(n => n / k), cap: o.dash ? 'round' : undefined, op: o.op })); cx += (g[0] + (f.k[c + chars[i + 1]] || 0)) * k + (o.track || 0); });
      return this;
    }
    /* keep this much room even when nothing is drawn there */
    room(x, y, w, h) { grow(this.b, xf([['M', x, y], ['L', x + w, y], ['L', x + w, y + h], ['L', x, y + h]], this.m), 0); return this; }
    image(id, x, y, w, h) { const m = this.m, a = xf([['M', x, y], ['L', x + w, y + h]], m); this.el.push({ img: id, x: a[0][1], y: a[0][2], w: a[1][1] - a[0][1], h: a[1][2] - a[0][2] }); grow(this.b, a, 0); return this; }
    add(pic, x, y, s) { return this.at(x || 0, y || 0, s == null ? 1 : s, 0, () => { pic.el.forEach(e => { if (e.img) this.image(e.img, e.x, e.y, e.w, e.h); else this.path(e.s, Object.assign({}, e, { stroke: e.stroke === 'none' ? undefined : e.stroke })); }); if (isFinite(pic.b[0])) this.room(pic.b[0], pic.b[1], pic.b[2] - pic.b[0], pic.b[3] - pic.b[1]); }); }
    get w() { return this.b[2] - this.b[0]; } get h() { return this.b[3] - this.b[1]; }
    /* shapes written as ordinary SVG: groups, transforms and all become plain paths */
    svg(markup, x, y, s) {
      const doc = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + markup.replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g, '') + '</svg>', 'image/svg+xml');
      const num = (n, a, d) => { const v = parseFloat(n.getAttribute(a)); return isNaN(v) ? d || 0 : v; };
      const walk = (n, st, p) => {
        if (n.nodeType !== 1) return;
        const o = Object.assign({}, st); for (const a of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'stroke-dasharray', 'fill-rule', 'data-det']) if (n.hasAttribute(a)) o[a] = n.getAttribute(a);
        const draw = q => {
          const t = n.tagName, opt = { fill: o.fill || '#000', stroke: o.stroke && o.stroke !== 'none' ? o.stroke : undefined, sw: parseFloat(o['stroke-width'] || 1), cap: o['stroke-linecap'], join: o['stroke-linejoin'], op: o.opacity ? +o.opacity : undefined, dash: o['stroke-dasharray'] && o['stroke-dasharray'] !== 'none' ? o['stroke-dasharray'].split(/[ ,]+/).map(Number) : undefined, rule: o['fill-rule'], det: o['data-det'] };
          if (t === 'path') q.path(n.getAttribute('d'), opt);
          else if (t === 'circle') q.circle(num(n, 'cx'), num(n, 'cy'), num(n, 'r'), opt);
          else if (t === 'ellipse') q.ellipse(num(n, 'cx'), num(n, 'cy'), num(n, 'rx'), num(n, 'ry'), opt);
          else if (t === 'rect') q.rect(num(n, 'x'), num(n, 'y'), num(n, 'width'), num(n, 'height'), Math.min(num(n, 'rx', num(n, 'ry')), num(n, 'width') / 2, num(n, 'height') / 2), opt);
          else if (t === 'line') q.line(num(n, 'x1'), num(n, 'y1'), num(n, 'x2'), num(n, 'y2'), opt.sw, opt.stroke, { cap: opt.cap, op: opt.op, dash: opt.dash });
          else if (t === 'polygon' || t === 'polyline') { const a = n.getAttribute('points').trim().split(/[ ,]+/).map(Number), pts = []; for (let i = 0; i < a.length; i += 2) pts.push([a[i], a[i + 1]]); q.poly(pts, Object.assign(opt, { open: t === 'polyline' })); }
          else if (t === 'g' || t === 'svg') [...n.childNodes].forEach(c => walk(c, o, q));
        };
        const tr = n.getAttribute('transform'); tr ? p.with(matrix(tr), draw) : draw(p);
      };
      return this.at(x || 0, y || 0, s == null ? 1 : s, 0, p => walk(doc.documentElement, {}, p));
    }
  }
  function matrix(t) {
    let m = ID; const re = /(\w+)\(([^)]*)\)/g; let g;
    while ((g = re.exec(t))) { const a = g[2].trim().split(/[ ,]+/).map(Number), r = a[0] * Math.PI / 180;
      if (g[1] === 'translate') m = mul(m, [1, 0, 0, 1, a[0], a[1] || 0]);
      else if (g[1] === 'scale') m = mul(m, [a[0], 0, 0, a.length > 1 ? a[1] : a[0], 0, 0]);
      else if (g[1] === 'rotate') { const R = [Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), 0, 0]; m = a.length > 1 ? mul(mul(mul(m, [1, 0, 0, 1, a[1], a[2]]), R), [1, 0, 0, 1, -a[1], -a[2]]) : mul(m, R); }
      else if (g[1] === 'skewX') m = mul(m, [1, 0, Math.tan(r), 1, 0, 0]);
      else if (g[1] === 'matrix') m = mul(m, a); }
    return m;
  }
  const FONTS = window.FONTS = window.FONTS || {};
  const SIGN = { '♯': 'sharp', '♭': 'flat', '♮': 'natural' }, signW = (c, size) => window.BRAVURA[SIGN[c]].a * .04 * size * .032 + size * .07;
  function textWidth(t, size, o) { const f = FONTS[(o && o.font) || 'plain'] || FONTS.plain, c = [...String(t)]; let w = 0; c.forEach((ch, i) => { if (SIGN[ch]) { w += signW(ch, size); return; } const g = f.g[ch.codePointAt(0)] || FONTS.plain.g[ch.codePointAt(0)]; if (g) w += (g[0] + (f.k[ch + c[i + 1]] || 0)) * size / 1000 + (i < c.length - 1 && o && o.track || 0); }); return w; }

  /* ------------------------------------------------ colours */
  const rgb = h => { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const hex = a => '#' + a.map(n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const p = rgb(a), q = rgb(b); return hex(p.map((n, i) => n + (q[i] - n) * t)); };
  const light = h => { const c = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const SHARP = { C: 'D', D: 'E', F: 'G', G: 'A', A: 'B' };
  /* the colour of a letter in the teacher's set of note colours; a sharp sits between its neighbours */
  function noteColor(n, look) { const P = look.notes, L = n[0]; if (n[1] === '#') return mix(P[L], P[SHARP[L] || L], .5); if (n[1] === 'b') { const dn = { D: 'C', E: 'D', G: 'F', A: 'G', B: 'A' }[L]; return dn ? mix(P[dn], P[L], .5) : P[L]; } return P[L]; }
  const readOn = c => light(c) > .36 ? '#16181d' : '#ffffff';
  function paint(c, look) {
    if (!c || c === 'none') return 'none'; if (c === 'ink') return look.ink; if (c[0] === '#') return c;
    if (c === 'white') return '#ffffff'; if (c === 'black') return '#16181d'; if (c === 'skin') return look.skin || '#e8bf97'; if (c === 'skin2') return mix(look.skin || '#e8bf97', '#16181d', .82);
    if (c === 'skinline') return look.skin === '#16181d' ? '#ffffff' : '#16181d'; if (c === 'heart') return look.ink !== '#16181d' ? look.ink : '#d3222a'; if (c === 'pressed') return look.ink === '#16181d' || look.ink === '#ffffff' ? '#2f6fe4' : look.ink; if (c === 'frame') return look.ink === '#16181d' ? '#5d636b' : look.ink; if (c === 'onink') return readOn(look.ink); if (c === 'pale') return mix(look.ink, '#ffffff', .78);
    const k = c.slice(0, 2), n = c.slice(2);
    if (k === 'n:') return look.rainbow ? noteColor(n, look) : look.ink; if (k === 'N:') return noteColor(n, look); if (k === 'p:') return mix(noteColor(n, look), '#ffffff', .58); if (k === 'd:') return mix(noteColor(n, look), '#000000', .35);
    if (c.startsWith('on:')) return readOn(noteColor(c.slice(3), look)); if (c.startsWith('onn:')) return readOn(look.rainbow ? noteColor(c.slice(4), look) : look.ink);
    return c;
  }

  /* ------------------------------------------------ a finished picture: { svg, w, h } in drawing units
     opt.art    color · line (to colour in) · shadow (one solid shape)   opt.src  where a photo-like picture is loaded from */
  function finish(pic, look, opt) {
    opt = opt || {}; const art = opt.art || 'color', U = opt.unit || 10;
    const b = pic.b.slice(); let body = '', under = ''; const W = look.edge ? look.edgeW * U * .12 : 0, line = art === 'line', shade = art === 'shadow';
    for (const e of pic.el) {
      if (e.img) { body += `<image href="${opt.src ? opt.src(e.img) : ''}" x="${r2(e.x)}" y="${r2(e.y)}" width="${r2(e.w)}" height="${r2(e.h)}" preserveAspectRatio="none"${W ? ` filter="url(#edge${look.edge.slice(1)})"` : ''}/>`; if (W) under += `<filter id="edge${look.edge.slice(1)}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${r2(W)}" result="a"/><feFlood flood-color="${look.edge}"/><feComposite in2="a" operator="in" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`; continue; }
      let f = paint(e.fill, look), s = paint(e.stroke, look);
      if (line) { const dark = c => c !== 'none' && light(c) < .045; f = f === 'none' ? f : dark(f) ? '#111111' : '#ffffff'; s = s === 'none' ? s : light(s) > .8 ? s : light(s) > .045 && (!e.det || e.sw >= 3) ? '#ffffff' : '#111111'; }   // a wide colored line is a stick or an arm: white, to be colored in
      if (shade) { if (e.det) continue; f = f === 'none' ? f : look.ink; s = s === 'none' ? s : look.ink; }
      const d = str(e.s), w = s === 'none' ? 0 : e.sw, extra = (e.cap ? ` stroke-linecap="${e.cap}"` : '') + (e.join ? ` stroke-linejoin="${e.join}"` : '') + (e.rule ? ` fill-rule="${e.rule}"` : '');
      body += `<path d="${d}" fill="${f}"` + (w ? ` stroke="${s}" stroke-width="${r2(w)}"${extra}${e.dash ? ` stroke-dasharray="${e.dash.map(r2).join(' ')}"` : ''}` : e.rule ? ` fill-rule="${e.rule}"` : '') + (e.op ? ` opacity="${e.op}"` : '') + '/>';
      if (W && !e.bare) under += `<path d="${d}" fill="${f === 'none' ? 'none' : look.edge}" stroke="${look.edge}" stroke-width="${r2(w + 2 * W)}" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    if (!isFinite(b[0])) { b[0] = b[1] = 0; b[2] = b[3] = 10; }
    b[0] -= W; b[1] -= W; b[2] += W; b[3] += W;
    /* the name, printed under the picture */
    if (look.label && opt.name) {
      const w = b[2] - b[0], words = String(opt.name).split(' '), size = Math.max(opt.labelSize || U * .95, 0); let rows = [''];
      const fit = Math.max(w * 1.15, size * 6.5); words.forEach(x => { const t = rows[rows.length - 1]; const n = t ? t + ' ' + x : x; if (t && textWidth(n, size, { font: 'round' }) > fit) rows.push(x); else rows[rows.length - 1] = n; });
      const p = new Pic(), c = look.card && look.card !== 'none' ? readOn(look.cardColor) : light(look.ink) > .75 ? look.ink : '#16181d', cx = (b[0] + b[2]) / 2; let y = b[3] + size * 1.05;
      rows.forEach(t => { p.text(t, cx, y, size, { font: 'round', fill: c }); y += size * .98; });
      p.el.forEach(e => { const d = str(e.s); if (W) under += `<path d="${d}" fill="${look.edge}" stroke="${look.edge}" stroke-width="${r2(W * 1.4)}" stroke-linejoin="round"/>`; body += `<path d="${d}" fill="${e.fill}"/>`; });
      b[0] = Math.min(b[0], p.b[0]); b[2] = Math.max(b[2], p.b[2]); b[3] = Math.max(b[3], p.b[3]);
    }
    let back = '';
    if (look.card && look.card !== 'none') {
      let w = b[2] - b[0], h = b[3] - b[1]; const pad = Math.max(U * .7, Math.min(w, h) * .12), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2; w += 2 * pad; h += 2 * pad;
      if (look.card === 'square' || look.card === 'circle') w = h = look.card === 'circle' ? Math.hypot(w - pad, h - pad) : Math.max(w, h);
      const p = new Pic(), o = { fill: look.cardColor, stroke: look.cardLine ? mix(look.cardColor, '#000000', .45) : undefined, sw: U * .14 };
      look.card === 'circle' ? p.circle(cx, cy, w / 2, o) : p.rect(cx - w / 2, cy - h / 2, w, h, Math.min(w, h) * .09, o);
      const e = p.el[0]; back = `<path d="${str(e.s)}" fill="${o.fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${r2(o.sw)}"` : ''}/>`; b[0] = p.b[0]; b[1] = p.b[1]; b[2] = p.b[2]; b[3] = p.b[3];
    }
    const pad = opt.pad == null ? U * .04 : opt.pad; b[0] -= pad; b[1] -= pad; b[2] += pad; b[3] += pad;
    const w = b[2] - b[0], h = b[3] - b[1], box = `${r2(b[0])} ${r2(b[1])} ${r2(w)} ${r2(h)}`;
    return { w, h, box, inner: back + under + body, svg: (pw, ph) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${pw}" height="${ph}">${back}${under}${body}</svg>` };
  }

  window.Pic = Pic;
  window.Draw = { parse, str, grow, textWidth, mix, light, readOn, noteColor, paint, finish, rgb, hex, r2 };
})();
