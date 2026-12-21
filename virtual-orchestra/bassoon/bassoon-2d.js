/*
 * bassoon-2d.js: the flat drawing of the bassoon. A bassoon has two working faces, so it is drawn twice, side by
 * side, the way makers photograph it: the FRONT (the finger side, which the audience sees) on the left and the BACK
 * (the thumb side, which the player sees) on the right, at the same scale and height.
 *
 * Nothing is placed here: every part comes from bassoon-shape.js (millimetres measured on a photograph of a real
 * bassoon, the design document's photo A), so the drawing can be laid over the photograph to check it
 * (_tools/overlay.html).
 *
 * Bassoon2D.create(svg, { face }) draws it once (face: 'front' or 'back' draws that face alone, in its own
 * millimetres, for the overlay) and returns:
 *   setKeys(keys, note)   keys: a Set of the shape file's key ids ('L1h', 'L2h' = half-holes); note: { color, upperColor } or null
 *   setLabels(mode)       'keys' (no words) | 'fingers' | 'names'
 *   setView(mode)         'whole' | 'close'
 *   setTall(on)           a tall window
 *   fitLighting()         after the picture changes size
 */
(function (global) {
  'use strict';
  const S = global.BassoonShape;
  const n = v => Math.round(v * 100) / 100;

  // A smooth path through a list of points; a point with a third value of 1 is a corner
  function smooth(pts, closed = true, tension = 0.5) {
    const N = pts.length;
    const at = i => closed ? pts[(i + N) % N] : pts[Math.max(0, Math.min(N - 1, i))];
    let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
    const segs = closed ? N : N - 1;
    for (let i = 0; i < segs; i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      const t1 = p1[2] ? 0 : tension / 3 * 2, t2 = p2[2] ? 0 : tension / 3 * 2;
      const c1 = [p1[0] + (p2[0] - p0[0]) * t1 / 2, p1[1] + (p2[1] - p0[1]) * t1 / 2];
      const c2 = [p2[0] - (p3[0] - p1[0]) * t2 / 2, p2[1] - (p3[1] - p1[1]) * t2 / 2];
      d += `C${n(c1[0])} ${n(c1[1])} ${n(c2[0])} ${n(c2[1])} ${n(p2[0])} ${n(p2[1])}`;
    }
    return d + (closed ? 'Z' : '');
  }
  const poly = pts => 'M' + pts.map(p => `${n(p[0])} ${n(p[1])}`).join('L') + 'Z';
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const circlePath = (x, y, r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
  const ellipsePath = (x, y, rx, ry) => `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`;
  const rectPath = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;

  // ----- paint -----
  function stops(list) { return list.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join(''); }
  const lin = (id, x1, y1, x2, y2, list) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(list)}</linearGradient>`;
  const rad = (id, cx, cy, r, list, fx, fy) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx !== undefined ? ` fx="${fx}" fy="${fy}"` : ''}>${stops(list)}</radialGradient>`;
  const ROD = [[0, '#4f4d47'], [.08, '#9d9b93'], [.22, '#e9e8e3'], [.4, '#fbfbf9'], [.58, '#d5d4ce'], [.68, '#8b8a84'], [.74, '#3a3936'], [.8, '#6f6e68'], [.9, '#c9c8c2'], [1, '#5f5e58']];
  // Red-stained maple under gloss: deep red, a broad bright band left of the middle, dark at the edges
  const WOOD = [[0, '#3d0811'], [.05, '#5a101b'], [.14, '#7f1c2c'], [.27, '#9b2737'], [.36, '#ac3141'], [.46, '#a52c3c'], [.6, '#932436'], [.74, '#7e1b2c'], [.88, '#621220'], [.96, '#4a0b16'], [1, '#380710']];

  // Polished plating: the shape's outline is turned into a rounded surface and lit from the upper left, then a curve
  // maps that light to what a mirror shows (worked out for the clarinet and the oboe). Slopes are measured in device
  // pixels, so surfaceScale follows the drawing's size: fitLighting.
  function chromeFilter(id, sigma, scale, domeScale) {
    const R = '.15 .16 .19 .24 .30 .37 .45 .54 .62 .70 .76 .81 .85 .87 .88 .89 .90 .93 .97 1 1';
    const B = '.18 .19 .22 .27 .33 .40 .48 .56 .64 .71 .77 .82 .85 .87 .88 .89 .90 .93 .97 1 1';
    return `<filter id="${id}" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="${sigma}" result="edge"/>
      <feDiffuseLighting class="lit" data-s="${scale}" in="edge" surfaceScale="${scale}" diffuseConstant="1" lighting-color="#fff" result="e0"><feDistantLight azimuth="232" elevation="55"/></feDiffuseLighting>
      <feGaussianBlur in="e0" stdDeviation="${n(sigma * .16)}" result="e"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="${n(sigma * 4.4)}" result="dome"/>
      <feDiffuseLighting class="lit" data-s="${domeScale}" in="dome" surfaceScale="${domeScale}" diffuseConstant="1" lighting-color="#fff" result="d0"><feDistantLight azimuth="232" elevation="55"/></feDiffuseLighting>
      <feGaussianBlur in="d0" stdDeviation="${n(sigma * 1.6)}" result="d"/>
      <feComposite in="e" in2="d" operator="arithmetic" k1="1.22" k2="0" k3="0" k4="0" result="l"/>
      <feComponentTransfer in="l" result="c"><feFuncR type="table" tableValues="${R}"/><feFuncG type="table" tableValues="${R}"/><feFuncB type="table" tableValues="${B}"/></feComponentTransfer>
      <feComposite in="c" in2="SourceAlpha" operator="in"/>
    </filter>`;
  }
  // A key cup is spun, so its dark reflections are wedges meeting at the centre
  function wedgeSym(id, list) {
    const P = (r, deg) => `${n(Math.cos(deg * Math.PI / 180) * r)} ${n(Math.sin(deg * Math.PI / 180) * r)}`;
    const paths = list.map(([a, b]) => {
      const d = b - a, big = d > 180 ? 1 : 0;
      return `<path d="M0 0Q${P(58, a + d * .26)} ${P(100, a)}A100 100 0 ${big} 1 ${P(100, b)}Q${P(58, b - d * .26)} 0 0Z" fill="url(#bn-wedge)"/>`;
    }).join('');
    return `<g id="${id}"><g filter="url(#bn-cone)">${paths}</g></g>`;
  }

  function defsMarkup() {
    return `<defs>
      ${lin('bn-rodV', 0, 0, 1, 0, ROD)}
      ${lin('bn-rodH', 0, 0, 0, 1, ROD)}
      ${lin('bn-wood', 0, 0, 1, 0, WOOD)}
      ${lin('bn-woodSheen', 0, 0, 1, 0, [[0, '#fff', 0], [.22, '#ffd8dc', .03], [.3, '#ffe2e5', .14], [.34, '#fff', .36], [.375, '#ffe2e5', .16], [.45, '#fff', .03], [.6, '#fff', 0], [.79, '#ffd0d6', .04], [.84, '#fff', .13], [.88, '#ffd0d6', .03], [1, '#fff', 0]])}
      ${lin('bn-collar', 0, 0, 1, 0, [[0, '#6b6a64'], [.05, '#b9b8b2'], [.14, '#ecebe8'], [.3, '#fbfbf9'], [.42, '#e3e2de'], [.5, '#c9c8c3'], [.58, '#e9e8e4'], [.72, '#dcdbd6'], [.84, '#c2c1bb'], [.94, '#a3a29c'], [1, '#63625c']])}
      ${lin('bn-cream', 0, 0, 1, 0, [[0, '#b9ab93'], [.1, '#ded3bd'], [.3, '#f6efdf'], [.5, '#f2e9d6'], [.78, '#e2d6bf'], [.94, '#c4b69c'], [1, '#a59880']])}
      ${lin('bn-rose', 0, 0, 1, 0, [[0, '#5a2a22'], [.3, '#8a4a3c'], [.55, '#7a3e35'], [.85, '#5e2c25'], [1, '#42201b']])}
      ${rad('bn-wedge', 0, 0, 100, [[0, '#2c2e35'], [.55, '#4b4e56'], [1, '#6f7178']])}
      ${rad('bn-ballG', .4, .32, .82, [[0, '#ffffff'], [.3, '#ecebe7'], [.58, '#bfbeb8'], [.84, '#7b7a73'], [1, '#55544e']])}
      ${rad('bn-softSh', .5, .5, .5, [[0, '#000', .8], [.74, '#000', .66], [.9, '#000', .24], [1, '#000', 0]])}
      ${rad('bn-cupFace', .5, .5, .5, [[0, '#f2f2ef'], [.7, '#dddcd7'], [.92, '#c3c2bc'], [1, '#9d9c96']])}
      ${rad('bn-discFace', .42, .42, .7, [[0, '#f6f6f3'], [.45, '#dcdbd6'], [.8, '#b6b5af'], [1, '#85847e']])}
      ${lin('bn-plate', 0, 0, 1, 1, [[0, '#fbfbf9'], [.4, '#e9e8e4'], [.7, '#d2d1cc'], [1, '#aeada7']])}
      ${rad('bn-fingerShade', .5, .46, .56, [[0, '#fff', .2], [.55, '#fff', 0], [.82, '#000', .05], [1, '#000', .4]])}
      ${lin('bn-arm', 0, 0, 1, 1, [[0, '#fdfdfb'], [.36, '#e9e8e4'], [.7, '#c6c5bf'], [1, '#97968f']])}
      ${lin('bn-flat', 0, 0, 1, 0, [[0, '#a3a29c'], [.2, '#e6e5e1'], [.6, '#f4f4f1'], [1, '#9b9a94']])}
      ${lin('bn-edgeG', 0, 0, 1, 1, [[0, '#8d8c86'], [.45, '#77766f'], [1, '#3f3f3c']])}
      ${lin('bn-cork', 0, 0, 1, 1, [[0, '#d2b083'], [.5, '#b98f5c'], [1, '#8a6539']])}
      ${lin('bn-cane', 0, 0, 0, 1, [[0, '#f3e6b4'], [.5, '#e8d79a'], [1, '#c9ab63']])}
      ${lin('bn-bark', 0, 0, 0, 1, [[0, '#ecdca6'], [.5, '#dcc587'], [1, '#b79a55']])}
      ${lin('bn-thread', 0, 0, 0, 1, [[0, '#d9473c'], [.45, '#b52a25'], [1, '#6e1717']])}
      ${lin('bn-pad', 0, 0, 1, 1, [[0, '#dcb07a'], [1, '#a4743f']])}
      ${lin('bn-black', 0, 0, 1, 1, [[0, '#4a4446'], [.4, '#2a2526'], [1, '#141112']])}
      <linearGradient id="bn-note" x1="0" y1="0" x2="1" y2="0"><stop class="bn-nf0" offset="0" stop-color="#888"/><stop class="bn-nf1" offset="1" stop-color="#888"/></linearGradient>
      ${chromeFilter('bn-chrome', .34, 3.4, 3.8)}
      ${chromeFilter('bn-chromeFlat', .2, 2.4, 2.4)}
      <filter id="bn-cone" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2"/></filter>
      <filter id="bn-shCrisp" x="-8%" y="-3%" width="116%" height="106%"><feGaussianBlur stdDeviation=".35"/></filter>
      <filter id="bn-shBroad" x="-8%" y="-3%" width="116%" height="106%"><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id="bn-soft" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="1.4"/></filter>
      <filter id="bn-flame" x="-2%" y="-1%" width="104%" height="102%"><feGaussianBlur stdDeviation=".32"/></filter>
      <g id="bn-ball">
        <circle r="20" fill="url(#bn-ballG)"/>
        <path d="M-16.2 8.4C-10.6 15.6 9.6 16.4 16.8 7.6C17.6 2 16.6 -5 13 -11C15.4 -3 13.6 4 9.6 7.4C3 11.4 -9.6 11.4 -16.2 8.4Z" fill="#23252b" opacity=".86"/>
        <path d="M-13.6 14C-7.6 18.8 7.6 18.8 13.8 13.6C7.6 16.4 -7.6 16.6 -13.6 14Z" fill="#f4f4f1" opacity=".85"/>
        <ellipse cx="-7.5" cy="-9" rx="4.2" ry="2.4" fill="#fff" transform="rotate(-28 -7.5 -9)"/>
        <circle r="19.6" fill="none" stroke="#55544e" stroke-width=".9"/>
      </g>
      ${wedgeSym('bn-cw1', [[-62, -18], [70, 118]])}
      ${wedgeSym('bn-cw2', [[-44, 40]])}
      ${wedgeSym('bn-cw3', [[-30, 8]])}
      ${wedgeSym('bn-cwA', [[13, 40], [-40, -13], [152, 169], [191, 208]])}
    </defs>`;
  }

  // ----- shadows: every part leaves its outline here, and they are drawn once on the wood -----
  let SIL = [];
  const sil = d => { SIL.push(d); return d; };

  // ----- building blocks (millimetres; x across as the face shows it, y down the screen = -H) -----
  const ball = (x, y, r) => { sil(circlePath(x, y, r)); return `<use href="#bn-ball" transform="translate(${n(x)} ${n(y)}) scale(${n(r / 20)})"/>`; };
  const rodV = (x, r, y1, y2) => { sil(rectPath(x - r, y1, 2 * r, y2 - y1)); return `<rect x="${n(x - r)}" y="${n(y1)}" width="${n(2 * r)}" height="${n(y2 - y1)}" fill="url(#bn-rodV)"/>`; };
  const rodH = (y, r, x1, x2) => { sil(rectPath(x1, y - r, x2 - x1, 2 * r)); return `<rect x="${n(x1)}" y="${n(y - r)}" width="${n(x2 - x1)}" height="${n(2 * r)}" fill="url(#bn-rodH)"/>`; };
  const screw = (x, y, r, a = 35) => {
    sil(circlePath(x, y, r));
    const c = Math.cos(a * Math.PI / 180) * r * .78, s = Math.sin(a * Math.PI / 180) * r * .78;
    return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#bn-ballG)" stroke="#55544e" stroke-width=".1"/><path d="M${n(x - c)} ${n(y + s)}L${n(x + c)} ${n(y - s)}" stroke="#16161a" stroke-width="${n(r * .22)}"/>`;
  };
  function box(x0, x1, y0, y1, o = {}) {
    const a = Math.min(x0, x1), b = Math.max(x0, x1);
    sil(rectPath(a, y0, b - a, y1 - y0));
    if (o.black) return `<rect x="${n(a)}" y="${n(y0)}" width="${n(b - a)}" height="${n(y1 - y0)}" rx=".6" fill="url(#bn-black)"/><rect x="${n(a + (b - a) * .22)}" y="${n(y0 + .5)}" width="${n((b - a) * .16)}" height="${n(y1 - y0 - 1)}" fill="#fff" opacity=".2"/>`;
    return `<rect x="${n(a)}" y="${n(y0)}" width="${n(b - a)}" height="${n(y1 - y0)}" rx="${o.flat ? Math.min(1.6, (b - a) / 2) : .5}" fill="url(#bn-flat)" stroke="#6f6b60" stroke-width=".12"/>`;
  }
  // a short round-ended stub standing out sideways
  const stub = (x0, x1, y, r) => {
    const a = Math.min(x0, x1), b = Math.max(x0, x1);
    sil(rectPath(a, y - r, b - a, 2 * r));
    return `<rect x="${n(a)}" y="${n(y - r)}" width="${n(b - a)}" height="${n(2 * r)}" rx="${n(r * .55)}" fill="url(#bn-rodH)"/>`;
  };
  // a black roller between two touches
  function roller(p0, p1, th) {
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, px = -dy / l * th / 2, py = dx / l * th / 2;
    const d = poly([[p0[0] + px, p0[1] + py], [p1[0] + px, p1[1] + py], [p1[0] - px, p1[1] - py], [p0[0] - px, p0[1] - py]]);
    sil(d);
    const up = py > 0 ? -1 : 1;                      // the light falls on its upper side
    return `<path d="${d}" fill="url(#bn-black)" stroke="#0e0c0d" stroke-width=".25" stroke-linejoin="round"/>` +
      `<path d="M${n(p0[0] + up * px * .45 + dx / l * .5)} ${n(p0[1] + up * py * .45 + dy / l * .5)}L${n(p1[0] + up * px * .45 - dx / l * .5)} ${n(p1[1] + up * py * .45 - dy / l * .5)}" stroke="#8f8789" stroke-width="${n(th * .16)}" stroke-linecap="round" opacity=".8"/>`;
  }

  // A flat arm along a line: w0 wide at its start, w1 at its end; pointed where `tip` says
  function catmull(pts, k) {
    const out = [], N = pts.length, at = i => pts[Math.max(0, Math.min(N - 1, i))];
    for (let i = 0; i < N - 1; i++) for (let j = 0; j < k; j++) {
      const t = j / k, p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(c => 0.5 * ((2 * p1[c]) + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)));
    }
    out.push(pts[N - 1].slice(0, 2));
    return out;
  }
  function armOutline(pts, w0, w1, o = {}) {
    let P = pts.map(p => [p[0], p[1]]);
    if (!o.corner && P.length > 2) P = catmull(P, 8);
    const D = [P[0]];
    for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), k = Math.max(1, Math.ceil(d / 0.8)); for (let j = 1; j <= k; j++) D.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * j / k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * j / k]); }
    const N = D.length, L = [0]; for (let i = 1; i < N; i++) L[i] = L[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1]);
    const tot = L[N - 1] || 1, tip = o.tip || '', up = [], dn = [];
    for (let i = 0; i < N; i++) {
      const t = L[i] / tot;
      let half = (w0 + (w1 - w0) * t) / 2;
      if (tip.includes('a')) half *= Math.min(1, L[i] / (1.15 * w0 + 0.01));
      if (tip.includes('b')) half *= Math.min(1, (tot - L[i]) / (1.15 * w1 + 0.01));
      const a = D[Math.max(0, i - 1)], b = D[Math.min(N - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      let k = 1;
      if (o.corner && i > 0 && i < N - 1) {
        const d1 = [D[i][0] - a[0], D[i][1] - a[1]], d2 = [b[0] - D[i][0], b[1] - D[i][1]], l1 = Math.hypot(d1[0], d1[1]) || 1, l2 = Math.hypot(d2[0], d2[1]) || 1;
        const c = (d1[0] * d2[0] + d1[1] * d2[1]) / (l1 * l2);
        if (c < 0.999) k = 1 / Math.sqrt(Math.max(0.2, (1 + c) / 2));
      }
      up.push([D[i][0] - dy * half * k, D[i][1] + dx * half * k]);
      dn.unshift([D[i][0] + dy * half * k, D[i][1] - dx * half * k]);
    }
    return { d: poly(up.concat(dn)), mid: D, len: tot };
  }
  function arm(pts, w0, w1, o = {}) {
    const A = armOutline(pts, w0, w1, o);
    sil(A.d);
    const N = A.mid.length, cut = Math.max(1, Math.round(N * 0.14)), R = A.mid.slice(cut, N - cut);
    const ridge = R.length > 1 ? `<path d="M${R.map(p => `${n(p[0] - .12)} ${n(p[1] - .14)}`).join('L')}" fill="none" stroke="#fff" stroke-width="${n(Math.min(w0, w1) * .2 + .05)}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>` : '';
    return `<g class="arm"><path d="${A.d}" transform="translate(.13 .17)" fill="#4f4e49"/><path d="${A.d}" fill="url(#bn-arm)" stroke="#6f6b60" stroke-width=".1" stroke-linejoin="round"/>${ridge}<path class="tint" d="${A.d}" fill="url(#bn-note)"/></g>`;
  }

  const shadowE = (cx, cy, rx, ry) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#bn-softSh)"/>`;
  // A round pad cup seen face on: a shallow cone with a turned double rim. padAt: where round its rim the leather of
  // its pad shows (screen degrees: 0 right, 90 down)
  function cupFront(id, cx, cy, r, rot, wedges, padAt) {
    sil(circlePath(cx, cy, r));
    const a = padAt != null ? padAt * Math.PI / 180 : 0, px = Math.cos(a) * 1.25, py = Math.sin(a) * 1.25;
    const leather = padAt != null ? `<circle cx="${n(cx + px)}" cy="${n(cy + py)}" r="${n(r - .25)}" fill="url(#bn-pad)" stroke="#6b4a26" stroke-width=".12"/>` : '';
    return `<g class="cup" data-cup="${id}">
      <g class="up">${shadowE(cx + 1.3, cy + 1, r + 2, r + 2)}<circle cx="${n(cx + .55)}" cy="${n(cy + .36)}" r="${n(r)}" fill="#c9995f"/><circle cx="${n(cx + .3)}" cy="${n(cy + .2)}" r="${n(r - .05)}" fill="#121115"/></g>
      <g class="down">${shadowE(cx + .6, cy + .6, r + 1, r + 1)}</g>
      ${leather}
      <g class="face">
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#bn-cupFace)"/>
        <g class="cwg" opacity="${wedges === 'bn-cwA' ? .5 : .7}" transform="translate(${n(cx)} ${n(cy)}) rotate(${n(rot)}) scale(${n(r * .94 / 100)})"><use href="#${wedges}"/></g>
        <circle class="tint" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#bn-note)"/>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .5)}" fill="none" stroke="#8d897d" stroke-width=".12"/>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .25)}" fill="none" stroke="#fff" stroke-width=".26"/>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .04)}" fill="none" stroke="#6a665b" stroke-width=".14"/>
      </g>
      <circle class="vring" cx="${n(cx)}" cy="${n(cy)}" r="${n(r + .9)}" fill="none"/>
    </g>`;
  }
  // A pad cup on the SIDE of the tube, seen at an angle: an oval, the leather of its pad showing on the side toward
  // its hole (dir: +1 the viewer's right, -1 left, 0 hidden), a stem out to `nip`. It stands off the wood when open.
  function mush(id, cx, cy, rx, ry, dir, nip, restOpen) {
    sil(ellipsePath(cx, cy, rx + .8, ry));
    const toward = dir || 1;
    const stem = nip != null ? `<rect x="${n(Math.min(cx, nip))}" y="${n(cy - 1.1)}" width="${n(Math.abs(nip - cx))}" height="2.2" rx="1" fill="url(#bn-rodH)"/>` : '';
    const leather = dir ? `<ellipse cx="${n(cx + dir * rx * .62)}" cy="${n(cy)}" rx="${n(rx * .86)}" ry="${n(ry * .95)}" fill="url(#bn-pad)" stroke="#6b4a26" stroke-width=".12"/>` : '';
    return `<g class="cup mush" data-cup="${id}" style="--mv:${toward * (restOpen ? 1 : -1)}">
      <g class="face">${stem}${leather}
        <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#bn-discFace)"/>
        <ellipse cx="${n(cx - toward * rx * .18)}" cy="${n(cy - ry * .2)}" rx="${n(rx * .42)}" ry="${n(ry * .56)}" fill="#fff" opacity=".6"/>
        <ellipse class="tint" cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#bn-note)"/>
        <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx - .05)}" ry="${n(ry - .05)}" fill="none" stroke="#55544e" stroke-width=".14"/>
      </g>
      <ellipse class="vring" cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx + 1.5)}" ry="${n(ry + 1.2)}" fill="none"/>
    </g>`;
  }
  // The end of an arm lying on its cup: a flat bar across the cup's back, narrowing, its end round
  function spine(from, cx, cy, w, reach) {
    const dx = cx - from[0], dy = cy - from[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, px = -uy, py = ux;
    const L = l + reach, w1 = w * .5, pts = [];
    for (let k = 0; k <= 8; k++) { const t = k / 8, hw = (w + (w1 - w) * t) / 2; pts.push([from[0] + ux * L * t + px * hw, from[1] + uy * L * t + py * hw]); }
    for (let k = 1; k < 6; k++) { const a = Math.PI / 2 - Math.PI * k / 6; pts.push([from[0] + ux * L + ux * Math.cos(a) * w1 / 2 + px * Math.sin(a) * w1 / 2, from[1] + uy * L + uy * Math.cos(a) * w1 / 2 + py * Math.sin(a) * w1 / 2]); }
    for (let k = 8; k >= 0; k--) { const t = k / 8, hw = (w + (w1 - w) * t) / 2; pts.push([from[0] + ux * L * t - px * hw, from[1] + uy * L * t - py * hw]); }
    const d = poly(pts);
    return `<g class="arm"><path d="${d}" transform="translate(.11 .15)" fill="#4f4e49" opacity=".8"/><path d="${d}" fill="url(#bn-arm)"/><path d="M${n(from[0] - px * .1)} ${n(from[1] - py * .1)}L${n(from[0] + ux * L * .86)} ${n(from[1] + uy * L * .86)}" stroke="#fff" stroke-width="${n(w * .18)}" opacity=".85" stroke-linecap="round"/><path class="tint" d="${d}" fill="url(#bn-note)"/></g>`;
  }
  // An open tone hole with its metal bushing; covered, the fingertip hides it; half-holed, the finger has rolled DOWN
  // and the top of the hole is open
  let CID = 0;
  function fingerMark(cx, cy, rx, ry, cls, clip) {
    const e = `cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}"`;
    return `<g class="${cls}"${clip ? ` clip-path="url(#${clip})"` : ''}><ellipse ${e} fill="url(#bn-note)"/><ellipse ${e} fill="url(#bn-fingerShade)"/><ellipse ${e} fill="none" stroke="var(--note-edge, #333)" stroke-width=".22"/></g>`;
  }
  function hole(id, cx, cy, rx, ry, hx, hy) {
    sil(ellipsePath(cx, cy, rx, ry));
    const cid = 'bn-hc' + (++CID), fr = [rx + 1.5, ry + 1.5];
    return `<g class="hole" data-k="${id}">
      <ellipse cx="${n(cx + .35)}" cy="${n(cy + .45)}" rx="${n(rx + .9)}" ry="${n(ry + .9)}" fill="#2a0409" opacity=".55"/>
      <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#bn-plate)" stroke="#55544e" stroke-width=".14"/>
      <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx - .4)}" ry="${n(ry - .4)}" fill="none" stroke="#fff" stroke-width=".28" opacity=".9"/>
      <ellipse class="bore" cx="${n(cx)}" cy="${n(cy)}" rx="${n(hx)}" ry="${n(hy)}" fill="#12050a" stroke="#6a665b" stroke-width=".12"/>
      <path class="bore" d="M${n(cx - hx * .8)} ${n(cy + hy * .55)}A${n(hx)} ${n(hy)} 0 0 0 ${n(cx + hx * .8)} ${n(cy + hy * .55)}A${n(hx * 1.3)} ${n(hy * 1.3)} 0 0 1 ${n(cx - hx * .8)} ${n(cy + hy * .55)}Z" fill="#4a1a22"/>
      ${fingerMark(cx, cy, fr[0], fr[1], 'finger')}
      <clipPath id="${cid}"><rect x="${n(cx - fr[0] - 1)}" y="${n(cy - hy * .1)}" width="${n(2 * fr[0] + 2)}" height="${n(fr[1] + hy + 2)}"/></clipPath>
      ${fingerMark(cx, cy + fr[1] * .12, fr[0], fr[1], 'fingerHalf', cid)}
    </g>`;
  }
  // A ring key round an open hole: the fingertip covers the hole and presses the ring
  function ringKey(id, cx, cy, r, h) {
    sil(circlePath(cx, cy, r));
    return `<g class="hole ringk" data-k="${id}">
      <g class="up">${shadowE(cx + .9, cy + .7, r + 1.3, r + 1.3)}</g>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#bn-plate)"/>
      <g class="cwg" opacity=".4" transform="translate(${n(cx)} ${n(cy)}) rotate(${n(20 + (cy * 53) % 70)}) scale(${n(r * .9 / 100)})"><use href="#bn-cw2"/></g>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .5)}" fill="none" stroke="#fff" stroke-width=".3" opacity=".9"/>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .05)}" fill="none" stroke="#55544e" stroke-width=".14"/>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(h + 2.1)}" fill="#8d897d" opacity=".55"/>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(h + 1.2)}" fill="url(#bn-plate)" stroke="#55544e" stroke-width=".12"/>
      <circle class="bore" cx="${n(cx)}" cy="${n(cy)}" r="${n(h)}" fill="#12050a"/>
      <path class="bore" d="M${n(cx - h * .75)} ${n(cy + h * .66)}A${n(h)} ${n(h)} 0 0 0 ${n(cx + h * .75)} ${n(cy + h * .66)}A${n(h * 1.25)} ${n(h * 1.25)} 0 0 1 ${n(cx - h * .75)} ${n(cy + h * .66)}Z" fill="#4a1a22"/>
      <circle class="tint" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#bn-note)"/>
      ${fingerMark(cx, cy, r - .6, r - .6, 'finger')}
    </g>`;
  }
  // A touch piece: polished plating with a thin edge
  function touch(d, o = {}) {
    sil(d);
    const cid = 'bn-tc' + (++CID);
    const rim = o.flat ? `<clipPath id="${cid}"><path d="${d}"/></clipPath><g clip-path="url(#${cid})"><path d="${d}" fill="none" stroke="#55544e" stroke-width="1.1" opacity=".38"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".36" opacity=".8" transform="translate(.16 .2)"/></g>` : '';
    return `<g class="tp"><path d="${d}" transform="translate(.16 .22)" fill="#3f3f3c" opacity=".55"/><path d="${d}" fill="#fff" filter="url(#${o.flat ? 'bn-chromeFlat' : 'bn-chrome'})"/>${rim}
      <path class="tint" d="${d}" fill="url(#bn-note)"/>
      <path d="${d}" fill="none" stroke="url(#bn-edgeG)" stroke-width=".16" opacity=".92" stroke-linejoin="round"/></g>`;
  }

  // ----- the body -----
  const faceSign = face => face === 'front' ? -1 : 1;        // which way +X runs across this face
  // both edges of a round tube, up its axis: profile = [[H, diameter], ...]
  function tubePath(ax, profile) {
    const L = profile.map(([H, d]) => [ax - d / 2, -H]), R = profile.map(([H, d]) => [ax + d / 2, -H]).reverse();
    return 'M' + L.concat(R).map(p => `${n(p[0])} ${n(p[1])}`).join('L') + 'Z';
  }
  function wingPath(face) {
    const sg = faceSign(face), W = S.wing, seam = S.seam[face];
    const inner = seam.map(([H, X]) => [sg * X, -H]);
    let d = `M${n(sg * W.outer)} -408L${n(sg * W.outer)} -836L${n(sg * W.outer)} ${-W.top}L${n(sg * W.ringTop[0])} ${-W.top}L${n(inner[inner.length - 1][0])} -836`;
    // down the inner edge, as a smooth curve
    const pts = inner.slice().reverse();
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[Math.max(0, i - 2)], p1 = pts[i - 1], p2 = pts[i], p3 = pts[Math.min(pts.length - 1, i + 1)];
      d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`;
    }
    return { d: d + 'Z', inner };
  }
  // the flames of the maple: soft dark bands ACROSS the tube, a millimetre or two thick, every five to eight
  // millimetres, most of them the tube's whole width and none quite straight; a few hairlines between
  function flames(x0, x1, yTop, yBot, seed) {
    const r = rng(seed), B = [[], [], []], w = x1 - x0;
    let y = yTop + r() * 5;
    while (y < yBot) {
      const full = r() < 0.8, a = full ? x0 - 1 : x0 + r() * w * 0.42, b = full ? x1 + 1 : Math.min(x1 + 1, a + w * (0.42 + r() * 0.5));
      const q = r(), k = q < 0.46 ? 0 : q < 0.84 ? 1 : 2, dy = () => (r() - 0.5) * 2.3;
      B[k].push(`M${n(a)} ${n(y + dy())}C${n(a + (b - a) * (0.26 + r() * 0.1))} ${n(y + dy())} ${n(a + (b - a) * (0.62 + r() * 0.1))} ${n(y + dy())} ${n(b)} ${n(y + dy())}`);
      y += (k === 2 ? 2.2 : 4.4) + r() * 4;
    }
    const line = (list, sw, op) => list.length ? `<path d="${list.join('')}" fill="none" stroke="#35060f" stroke-width="${sw}" stroke-linecap="round" opacity="${op}"/>` : '';
    return `<g filter="url(#bn-flame)">${line(B[0], 1.45, .36)}${line(B[1], 2.2, .42)}</g>${line(B[2], .45, .5)}`;
  }
  function woodPart(id, d, x0, x1, yTop, yBot, seed) {
    return `<clipPath id="bn-clip-${id}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="url(#bn-wood)"/>
      <g clip-path="url(#bn-clip-${id})">${flames(x0, x1, yTop, yBot, seed)}<path d="${d}" fill="url(#bn-woodSheen)"/></g>
      <path d="${d}" fill="none" stroke="#2a0409" stroke-width=".3" opacity=".7"/>`;
  }
  // a plated band round a tube
  function band(x0, x1, y0, y1, o = {}) {
    const a = Math.min(x0, x1), b = Math.max(x0, x1), sag = o.sag != null ? o.sag : 1.1;
    const d = `M${n(a)} ${n(y0)}Q${n((a + b) / 2)} ${n(y0 + sag)} ${n(b)} ${n(y0)}L${n(b)} ${n(y1)}Q${n((a + b) / 2)} ${n(y1 + sag)} ${n(a)} ${n(y1)}Z`;
    const arc = (y, inset) => `M${n(a + inset)} ${n(y)}Q${n((a + b) / 2)} ${n(y + sag)} ${n(b - inset)} ${n(y)}`;
    return `<path d="${d}" fill="url(#bn-collar)"/>` +
      `<path d="${arc(y0 + .35, .1)}" fill="none" stroke="#fff" stroke-width=".4" opacity=".9"/>` +
      `<path d="${arc(y1 - .3, .1)}" fill="none" stroke="#57534a" stroke-width=".3" opacity=".7"/>` +
      `<path d="${arc(y1 + .5, 0)}" fill="none" stroke="#000" stroke-width=".9" opacity=".4"/>` +
      `<path d="${d}" fill="none" stroke="#6f6b60" stroke-width=".18"/>`;
  }
  // the bocal: a thin plated tube swept along its centre line, narrowing to the reed
  function bocalMarkup(sg) {
    const B = S.bocal, P = catmull(B.path.map(([X, H]) => [sg * X, -H]), 6);
    const L = [0]; for (let i = 1; i < P.length; i++) L[i] = L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    const tot = L[L.length - 1], up = [], dn = [], hi = [], lo = [];
    for (let i = 0; i < P.length; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
      const hw = (B.od[0] + (B.od[1] - B.od[0]) * L[i] / tot) / 2;
      up.push([P[i][0] + nx * hw, P[i][1] + ny * hw]); dn.unshift([P[i][0] - nx * hw, P[i][1] - ny * hw]);
      // the light is at the upper left: the bright line lies toward it and the dark one away, each sliding across
      // the tube as it turns (so neither jumps from one side to the other at the crown)
      const s = nx * -0.6 + ny * -0.8;
      hi.push([P[i][0] + s * nx * hw * .5, P[i][1] + s * ny * hw * .5]); lo.push([P[i][0] - s * nx * hw * .62, P[i][1] - s * ny * hw * .62]);
    }
    const d = poly(up.concat(dn)), line = pts => 'M' + pts.map(p => `${n(p[0])} ${n(p[1])}`).join('L');
    const nub = B.nub;
    // the reed, on the bocal's end, seen from its edge (its blades are level)
    const e = P[P.length - 1], e0 = P[P.length - 3], dl = Math.hypot(e[0] - e0[0], e[1] - e0[1]) || 1, ux = (e[0] - e0[0]) / dl, uy = (e[1] - e0[1]) / dl, vx = -uy, vy = ux;
    const R = S.reed, at = (t, th) => [e[0] + ux * t + vx * th / 2, e[1] + uy * t + vy * th / 2];
    const outline = list => poly(list.map(([t, th]) => at(t, th)).concat(list.slice().reverse().map(([t, th]) => at(t, -th))));
    const tube = outline(R.tube), blade = outline(R.blade);
    const wrapPts = [[R.wrap[0], 8.6], [R.wrap[0] + 1.6, 10.4], [R.wrap[0] + 4, 11.4], [(R.wrap[0] + R.wrap[1]) / 2 + 1, 11.5], [R.wrap[1] - 2.6, 10.6], [R.wrap[1], 8.4]];
    const wrap = smooth(wrapPts.map(([t, th]) => at(t, th)).concat(wrapPts.slice().reverse().map(([t, th]) => at(t, -th))), true, .5);
    const wire = t => { const th = t < 19 ? 8.2 - (t / 19) * 1.8 - .5 : 5.9, a = at(t, th + .5), b = at(t, -th - .5); return `<path d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}" stroke="#b08a3a" stroke-width=".8"/><path d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}" stroke="#f1dc9a" stroke-width=".25"/>`; };
    const tipA = at(48.5, 1.2), tipB = at(48.5, -1.2), mid0 = at(19, 0), mid1 = at(48.5, 0);
    const reed = `<g class="reed">
      <path d="${tube}" fill="url(#bn-bark)" stroke="#6f5524" stroke-width=".15" stroke-linejoin="round"/>
      <path d="${blade}" fill="url(#bn-cane)" stroke="#8f7034" stroke-width=".15" stroke-linejoin="round"/>
      <path d="M${n(mid0[0])} ${n(mid0[1])}L${n(mid1[0])} ${n(mid1[1])}" stroke="#7a5a20" stroke-width=".22" opacity=".75"/>
      ${wire(11)}${wire(19)}
      <path d="${wrap}" fill="url(#bn-thread)" stroke="#5c1212" stroke-width=".15" stroke-linejoin="round"/>
      <path d="M${n(tipA[0])} ${n(tipA[1])}L${n(tipB[0])} ${n(tipB[1])}" stroke="#fff8d8" stroke-width=".3"/>
    </g>`;
    sil(d);
    return `<g class="bocal">
      <path d="${d}" transform="translate(.5 .7)" fill="#000" opacity=".14"/>
      <path d="${d}" fill="#d3d1cc" stroke="#4f4d47" stroke-width=".32" stroke-linejoin="round"/>
      <path d="${line(lo)}" fill="none" stroke="#5f5d57" stroke-width="1.05" opacity=".8" stroke-linecap="round"/>
      <path d="${line(hi)}" fill="none" stroke="#fff" stroke-width="1.15" opacity=".95" stroke-linecap="round"/>
      <circle cx="${n(sg * nub[0])}" cy="${n(-nub[1])}" r="1.5" fill="url(#bn-ballG)" stroke="#55544e" stroke-width=".12"/>
      ${reed}
    </g>`;
  }
  function handRestMarkup(sg) {
    const R = S.handRest, pts = R.wood.map(([X, H]) => [sg * X, -H]), d = smooth(pts, true, .5), id = 'bn-clip-rest' + (sg > 0 ? 'b' : 'f');
    const xs = pts.map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), r = rng(91);
    let grain = '';
    for (let i = 0; i < 16; i++) { const x = x0 + (x1 - x0) * (i + .5) / 16 + (r() - .5); grain += `M${n(x)} -372C${n(x + (r() - .5) * 5)} -350 ${n(x - 6 * sg + (r() - .5) * 4)} -320 ${n(x - 9 * sg)} -296`; }
    const st = R.stem, sc = R.screw, a = Math.min(sg * st[0], sg * st[1]), b = Math.max(sg * st[0], sg * st[1]);
    sil(d); sil(rectPath(a, -st[2] - st[3], b - a, 2 * st[3]));
    return `<g class="rest">
      <rect x="${n(a)}" y="${n(-st[2] - st[3])}" width="${n(b - a)}" height="${n(2 * st[3])}" rx=".8" fill="url(#bn-rodH)" stroke="#6f6b60" stroke-width=".12"/>
      <rect x="${n(sg * sc.X - 1.3)}" y="${n(-sc.H1)}" width="2.6" height="${n(sc.H1 - sc.H0)}" fill="url(#bn-rodV)"/>
      <rect x="${n(Math.min(sg * sc.disc[0], sg * sc.disc[1]))}" y="${n(-sc.disc[3])}" width="${n(Math.abs(sc.disc[1] - sc.disc[0]))}" height="${n(sc.disc[3] - sc.disc[2])}" rx=".5" fill="url(#bn-rodH)" stroke="#55544e" stroke-width=".12"/>
      <clipPath id="${id}"><path d="${d}"/></clipPath>
      <path d="${d}" transform="translate(.7 .9)" fill="#000" opacity=".18"/>
      <path d="${d}" fill="url(#bn-rose)" stroke="#34150f" stroke-width=".3"/>
      <g clip-path="url(#${id})"><path d="${grain}" fill="none" stroke="#3a1712" stroke-width=".4" opacity=".5"/>
        <path d="${d}" fill="none" stroke="#e8b9a4" stroke-width="2.2" opacity=".28" transform="translate(-1.4 -1.6)"/></g>
      <circle cx="${n(sg * 64.6)}" cy="-336.4" r=".7" fill="#e9e8e4"/>
    </g>`;
  }
  function bodyMarkup(face) {
    const sg = faceSign(face), f = face[0], ax = sg * S.axes.long;
    const longD = tubePath(ax, S.longProfile), W = wingPath(face);
    const bootD = (() => { const L = S.bootProfile.map(([H, w]) => [-w / 2, -H]), R = S.bootProfile.map(([H, w]) => [w / 2, -H]).reverse(); return 'M' + L.concat(R).map(p => `${n(p[0])} ${n(p[1])}`).join('L') + 'Z'; })();
    const ringD = (() => { const L = S.bellRing.map(([H, d]) => [ax - d / 2, -H]), R = S.bellRing.map(([H, d]) => [ax + d / 2, -H]).reverse(); return smooth(L.concat(R), true, .5); })();
    const wx = [sg * S.wing.outer, ...W.inner.map(p => p[0])], wx0 = Math.min(...wx) - 1, wx1 = Math.max(...wx) + 1;
    const seamLine = 'M' + W.inner.map(p => `${n(p[0])} ${n(p[1])}`).join('L');
    const bands = S.bands.map(([H0, H1, X0, X1, name]) => name === 'boot cap' ? '' : band(sg * X0, sg * X1, -H1, -H0, { sag: name === 'boot ring' ? 1.6 : 1 })).join('');
    // the carving that shows on the front: the two ramps where the wing's swell begins and ends (the wood slopes up
    // to the ridge there, so it catches the light), and the hollows cut under the right hand's B♭ and G touches
    let carve = '', hollows = '';
    if (face === 'front') {
      const seam = S.seam.front, xAt = H => { for (let i = 1; i < seam.length; i++) if (H <= seam[i][0]) { const t = (H - seam[i - 1][0]) / (seam[i][0] - seam[i - 1][0]); return seam[i - 1][1] + (seam[i][1] - seam[i - 1][1]) * t; } return seam[seam.length - 1][1]; };
      for (const [H0, H1] of S.ramps) {
        const edge = [], inner = [];
        for (let k = 0; k <= 12; k++) { const H = H0 + (H1 - H0) * k / 12, X = xAt(H), d = 8.5 * Math.sin(Math.PI * k / 12); edge.push([sg * X, -H]); inner.push([sg * (X + d), -H]); }
        const d = 'M' + edge.concat(inner.reverse()).map(p => `${n(p[0])} ${n(p[1])}`).join('L') + 'Z';
        carve += `<path d="${d}" fill="#ffd9de" opacity=".2"/><path d="M${inner.map(p => `${n(p[0])} ${n(p[1])}`).join('L')}" fill="none" stroke="#2a0409" stroke-width=".5" opacity=".4"/>`;
      }
      carve = `<g clip-path="url(#bn-clip-wing${f})">${carve}</g>`;
      hollows = `<g clip-path="url(#bn-clip-boot${f})" filter="url(#bn-soft)">` + S.hollows.map(([X, H, rx, ry]) => `<ellipse cx="${n(sg * X)}" cy="${n(-H)}" rx="${rx}" ry="${ry}" fill="#1f0206" opacity=".5"/>`).join('') + '</g>';
    }
    // the boot cap: plated, its bottom corners rounded, two small feet under it
    const cap = `<path d="M-30 -53Q0 -51.4 30 -53L30 -3.4Q30 -.4 27 -.4L-27 -.4Q-30 -.4 -30 -3.4Z" fill="url(#bn-collar)" stroke="#6f6b60" stroke-width=".18"/>
      <path d="M-29.8 -52.6Q0 -51 29.8 -52.6" fill="none" stroke="#fff" stroke-width=".4" opacity=".9"/>
      <path d="M-29.6 -5.4Q0 -3.6 29.6 -5.4" fill="none" stroke="#57534a" stroke-width=".35" opacity=".55"/>
      <rect x="-27.6" y="-2.6" width="4.6" height="2.6" rx="1" fill="#8f8e88"/><rect x="23" y="-2.6" width="4.6" height="2.6" rx="1" fill="#8f8e88"/>`;
    // the wing ring's socket, dark where the bocal goes in
    const socket = `<path d="M${n(sg * 15.4)} ${-S.wing.top - 1.5}L${n(sg * 32)} ${-S.wing.top - 1.5}L${n(sg * 33.4)} ${-S.wing.top + .2}L${n(sg * 14)} ${-S.wing.top + .2}Z" fill="#1b1012"/>`;
    return {
      clip: `<clipPath id="bn-clip-all${f}"><path d="${longD}"/><path d="${W.d}"/><path d="${bootD}"/></clipPath>`,
      under: `
        ${woodPart('long' + f, longD, ax - 30, ax + 30, -1332, -400, face === 'front' ? 11 : 29)}
        <path d="${ringD}" fill="url(#bn-cream)" stroke="#7d725e" stroke-width=".25"/>
        <path d="M${n(ax - 33)} -1341.4L${n(ax + 33)} -1341.4" fill="none" stroke="#fff" stroke-width="1" opacity=".6" stroke-linecap="round"/>
        <g clip-path="url(#bn-clip-long${f})"><path d="M${n(ax - 31)} -1334.4L${n(ax + 31)} -1334.4" fill="none" stroke="#1f0206" stroke-width="3.4" opacity=".4" filter="url(#bn-soft)"/></g>
        ${bocalMarkup(sg)}
        <g clip-path="url(#bn-clip-long${f})"><path d="${seamLine}" fill="none" stroke="#000" stroke-width="5" opacity=".34" filter="url(#bn-soft)" transform="translate(${-sg * 1.6} 0)"/></g>
        ${woodPart('wing' + f, W.d, wx0, wx1, -840, -400, face === 'front' ? 47 : 63)}
        <path d="${seamLine}" fill="none" stroke="#1f0206" stroke-width=".7" opacity=".7"/>
        ${socket}
        ${carve}
        ${woodPart('boot' + f, bootD, -37, 37, -372, -50, face === 'front' ? 5 : 83)}
        ${hollows}
        ${handRestMarkup(sg)}`,
      over: bands + cap,
    };
  }

  // ----- the keywork, from the shape file -----
  // Each piece is drawn into a layer (rods under arms under cups under holes under posts under touches), so the
  // crossings come out as in the photograph.
  const LAYERS = 8;
  function keywork(face) {
    const sg = faceSign(face), T = p => [sg * p[0], -p[1], p[2]];
    const lay = Array.from({ length: LAYERS }, () => []), put = (i, z, html) => lay[i].push({ z, html });
    const wrapKey = (k, cls, html) => `<g class="${cls}" data-k="${k.id}">${html}</g>`;
    let order = 0;
    for (const [, f, X, H0, H1, r] of S.rods) if (f === face) put(1, order++, rodV(sg * X, r, -H1, -H0));
    for (const [, f, H, X0, X1, r] of S.axles) if (f === face) put(1, order++, rodH(-H, r, Math.min(sg * X0, sg * X1), Math.max(sg * X0, sg * X1)));
    for (const [f, X, H, r] of S.posts) if (f === face) put(5, order++, ball(sg * X, -H, r));
    for (const k of S.keys) {
      if (k.face !== face) continue;
      const cls = k.kind === 'fixed' ? 'fix' : 'key';
      const arms = k.pieces.filter(p => p[0] === 'arm');
      const anyOver = arms.some(p => (p[4] || {}).over);
      const cupId = k.kind === 'pad' ? k.id : k.carries || k.id;
      for (const p of k.pieces) {
        const t = p[0]; order++;
        if (t === 'arm') {
          const [, pts, w0, w1, o = {}] = p;
          put(o.over ? 6 : 2, order, wrapKey(k, cls, arm(pts.map(T), w0, w1, o)));
        } else if (t === 'cup') {
          const [, X, H, r, o = {}] = p, cx = sg * X, cy = -H;
          // the arm that carries it (the nearest arm end), which lies across its back
          let best = null;
          if (!anyOver) for (const a of arms) for (const e of [a[1][0], a[1][a[1].length - 1]]) { const q = T(e), d = Math.hypot(q[0] - cx, q[1] - cy); if (d < r * 1.75 && (!best || d < best.d)) best = { d, e: q, w: Math.min(a[2], a[3]) }; }
          let html = best ? cupFront(cupId, cx, cy, r, Math.atan2(cy - best.e[1], cx - best.e[0]) * 180 / Math.PI, 'bn-cwA', o.pad)
            : cupFront(cupId, cx, cy, r, (H * 37) % 360, ['bn-cw1', 'bn-cw2', 'bn-cw3'][Math.round(H) % 3], o.pad);
          if (best) html += spine(best.e, cx, cy, Math.min(best.w, r * .62), r * .72);
          put(3, order, `<g class="${cls}" data-k="${k.id}">${html}</g>`);
        } else if (t === 'mush') {
          const [, X, H, rx, ry, o = {}] = p;
          put(3, order, `<g class="${cls}" data-k="${k.id}">${mush(cupId, sg * X, -H, rx, ry, (o.pad || 0) * sg, o.nip != null ? sg * o.nip : null, !!S.restOpen[cupId])}</g>`);
        } else if (t === 'hole') put(4, order, hole(k.id, sg * p[1], -p[2], p[3], p[4], p[5], p[6]));
        else if (t === 'ring') put(4, order, ringKey(k.id, sg * p[1], -p[2], p[3], p[4]));
        else if (t === 'shape') {
          const [, pts, o = {}] = p;
          put(o.under ? 2 : 6, order, wrapKey(k, cls, touch(smooth(pts.map(T), true, .5), { flat: !!o.flat })));
        } else if (t === 'disc') put(6, order, wrapKey(k, cls, touch(ellipsePath(sg * p[1], -p[2], p[3], p[4]), { flat: !!(p[5] || {}).flat })));
        else if (t === 'roller') put(7, order, roller(T(p[1]), T(p[2]), p[3]));
        else if (t === 'under') { const d = smooth(p[1].map(T), true, .5); sil(d); put(3, order, `<path d="${d}" fill="url(#bn-cork)" stroke="#c9c8c2" stroke-width=".5" stroke-linejoin="round"/>`); }
        else if (t === 'dark') { const d = poly(p[1].map(T)); sil(d); put(3, order, `<path d="${d}" fill="url(#bn-black)" stroke="#d9d8d3" stroke-width=".6" stroke-linejoin="round"/>`); }
        else if (t === 'ball') put(5, order, ball(sg * p[1], -p[2], p[3]));
        else if (t === 'screw') put(7, order, screw(sg * p[1], -p[2], p[3], (p[2] * 71) % 180));
        else if (t === 'stub') put(2, order, wrapKey(k, cls, stub(sg * p[1], sg * p[2], -p[3], p[4])));
        else if (t === 'box') put((p[5] || {}).flat ? 2 : 3, order, wrapKey(k, cls, box(sg * p[1], sg * p[2], -p[4], -p[3], p[5] || {})));
      }
    }
    return lay.map(l => l.sort((a, b) => a.z - b.z).map(x => x.html).join('')).join('');
  }
  function castShadow(paths) {
    const d = paths.join('');
    return `<g transform="translate(1.3 1.8)" filter="url(#bn-shBroad)" opacity=".5"><path d="${d}" fill="#000"/></g><g transform="translate(.9 .7)" filter="url(#bn-shCrisp)" opacity=".66"><path d="${d}" fill="#000"/></g>`;
  }
  function faceMarkup(face) {
    SIL = [];
    const body = bodyMarkup(face), bodySil = SIL; SIL = [];
    const keys = keywork(face), keySil = SIL; SIL = [];
    void bodySil;
    return `${body.clip}${body.under}
      <g clip-path="url(#bn-clip-all${face[0]})">${castShadow(keySil)}</g>
      ${body.over}${keys}`;
  }

  // ----- the words beside the keys -----
  const SHORT = {
    L_hiE: 'High E key', L1: '1st hole', L_Eb: 'E♭ key', L2: '2nd hole', L3: '3rd finger ring', LP_Eb: 'Low E♭ key', LP_Cs: 'Low C♯ key',
    R_CsTr: 'C♯ trill key', R1: '1st hole', R2: '2nd finger ring', R_Bb: 'B♭ key', R3: 'G key', RP_F: 'Low F key', RP_Fs: 'F♯ key', RP_Ab: 'A♭ key',
    LT_Bb: 'Low B♭ key', LT_B: 'Low B key', LT_C: 'Low C key', LT_D: 'Low D key', LT_hiD: 'High D key', LT_hiC: 'High C key', LT_hiA: 'High A key',
    LT_Cs: 'C♯ key', LT_W: 'Whisper key', RT_Bb: 'B♭ thumb key', RT_E: 'Low E key', RT_Fs: 'F♯ thumb key', RT_Ab: 'A♭ thumb key',
    RT_AbBbTr: 'A♭–B♭ trill', RT_WLock: 'Whisper lock',
  };
  function labelsMarkup(faces, FX) {
    let out = '';
    const one = (face, X, H, id, fname, kname, LH) => {
      const sg = faceSign(face), ax = FX[face] + sg * X, ay = -H;
      out += `<g class="lab" data-k="${id}" data-fname="${fname}" data-kname="${kname}" data-side="${face === 'front' ? 'L' : 'R'}" data-ax="${n(ax)}" data-ay="${n(ay)}" data-ly="${n(LH != null ? -LH : ay)}">
        <path class="lead" fill="none" stroke="#6b7280"/><circle class="pt" cx="${n(ax)}" cy="${n(ay)}" fill="#6b7280"/><text class="labt"></text></g>`;
    };
    for (const k of S.keys) if (k.at && faces.includes(k.face)) one(k.face, k.at[0], k.at[1], k.id, S.fingerNames[k.finger] || '', SHORT[k.id] || k.name);
    for (const [face, X, H, words, LH] of S.parts) if (faces.includes(face)) one(face, X, H, '', '', words, LH);
    return out;
  }

  const STYLE = `
    .bn2d .tint { display: none; mix-blend-mode: multiply; pointer-events: none; }
    .bn2d .on > .tint, .bn2d .on .tp > .tint, .bn2d .on .arm > .tint, .bn2d .hole.on > .tint, .bn2d .cup.lit .tint { display: inline; }
    .bn2d .arm > .tint { opacity: .8; }
    .bn2d .hole > .tint { opacity: .5; }
    .bn2d .finger, .bn2d .fingerHalf { display: none; }
    .bn2d .hole.on:not(.half) .finger { display: inline; }
    .bn2d .hole.on.half .fingerHalf { display: inline; }
    .bn2d .hole.on:not(.half) .bore { visibility: hidden; }
    .bn2d .ringk .up { display: inline; }
    .bn2d .ringk.on .up { display: none; }
    .bn2d .cup .up { display: none; }
    .bn2d .cup .down { display: inline; }
    .bn2d .cup.isopen .up { display: inline; }
    .bn2d .cup.isopen .down { display: none; }
    .bn2d .mush.moved .face { transform: translateX(calc(var(--mv) * 1.6px)); }
    .bn2d .cup.lit .cwg { opacity: .3; }
    .bn2d .vring { display: none; stroke: var(--note, #2563eb); stroke-width: .7px; }
    .bn2d .cup.vent .vring { display: inline; }
    .bn2d .labels { display: none; font-family: Arial, Helvetica, sans-serif; }
    .bn2d.show-labels .labels { display: inline; }
    .bn2d .lab { display: none; }
    .bn2d .lab.shown { display: inline; }
    .bn2d .labt { fill: #374151; font-weight: 700; }
    .bn2d .lab.down .labt { fill: #111827; }
    .bn2d .cap { font-family: Arial, Helvetica, sans-serif; font-weight: 700; fill: #374151; }
    .bn2d .capbg { fill: #fff; opacity: .86; }
  `;

  // where the two faces stand, and what each view shows: [x, y, width, height] in millimetres (y = -H)
  const FACE_X = { front: -62, back: 62 };
  // (close: both hands' keys, from the boot's big pads up past the thumb keys; in a tall window, up to the whisper pad)
  const VIEWS = { whole: [-330, -1396, 660, 1412], close: [-215, -748, 430, 603], wholeTall: [-330, -1396, 660, 1412], closeTall: [-165, -884, 330, 786] };
  const LABEL_X = { whole: 198, close: 163 };
  const CAPTION = { front: 'Front · fingers', back: 'Back · thumbs' };

  function sceneMarkup(only) {
    CID = 0;
    const faces = only ? [only] : ['front', 'back'], FX = only ? { [only]: 0 } : FACE_X;
    return `<style>${STYLE}</style>${defsMarkup()}` +
      faces.map(f => `<g class="bn-face bn-${f}" transform="translate(${FX[f]} 0)">${faceMarkup(f)}</g>`).join('') +
      (only ? '' : faces.map(f => `<g class="capg" data-face="${f}"><rect class="capbg" rx="3"/><text class="cap">${CAPTION[f]}</text></g>`).join('')) +
      `<g class="labels">${labelsMarkup(faces, FX)}</g>`;
  }

  function create(svg, opts = {}) {
    const only = opts.face === 'front' || opts.face === 'back' ? opts.face : null;
    svg.classList.add('bn2d');
    svg.innerHTML = sceneMarkup(only);
    const byKey = {}, cupEls = {}, labEls = [];
    svg.querySelectorAll('[data-k]').forEach(el => { if (!el.classList.contains('lab')) (byKey[el.dataset.k] = byKey[el.dataset.k] || []).push(el); });
    svg.querySelectorAll('.cup[data-cup]').forEach(el => { (cupEls[el.dataset.cup] = cupEls[el.dataset.cup] || []).push(el); });
    svg.querySelectorAll('.lab').forEach(el => labEls.push(el));
    const nf0 = svg.querySelectorAll('.bn-nf0'), nf1 = svg.querySelectorAll('.bn-nf1'), lit = svg.querySelectorAll('.lit'), caps = svg.querySelectorAll('.capg');
    let current = new Set(), currentNote = null;

    function setKeys(keys, note) {
      keys = keys instanceof Set ? keys : new Set(keys || []);
      current = keys;
      if (note) {
        currentNote = note;
        nf0.forEach(el => el.setAttribute('stop-color', note.color));
        nf1.forEach(el => el.setAttribute('stop-color', note.upperColor || note.color));
        svg.style.setProperty('--note-edge', note.edge || '#333');
        svg.style.setProperty('--note', note.mid || note.color);
      }
      const L = S.linkage(keys);
      for (const id of Object.keys(byKey)) {
        const pressed = L.down.has(id) && !S.pads.includes(id);
        byKey[id].forEach(el => {
          el.classList.toggle('on', !!note && pressed);
          if (el.classList.contains('hole')) el.classList.toggle('half', !!L.half[id]);
        });
      }
      for (const id of Object.keys(cupEls)) {
        const linked = id in L.open, restOpen = !!S.restOpen[id], open = linked ? !!L.open[id] : restOpen;
        for (const el of cupEls[id]) {
          el.classList.toggle('isopen', open);
          el.classList.toggle('moved', open !== restOpen);
          el.classList.toggle('lit', !!note && restOpen && !open);         // an open pad this fingering closes
          el.classList.toggle('vent', !!note && !restOpen && open);        // a closed pad this fingering opens
        }
      }
      labEls.forEach(el => el.classList.toggle('down', !!el.dataset.k && L.down.has(el.dataset.k)));
    }

    let labelMode = 'keys', viewMode = 'whole', tall = false;
    const mark = w => w.replace(/♭/g, '<tspan dx="-.2em">♭</tspan>').replace(/♯/g, '<tspan dx="-.06em">♯</tspan>');
    function setLabels(mode) {
      labelMode = mode === 'fingers' || mode === 'names' ? mode : 'keys';
      svg.classList.toggle('show-labels', labelMode !== 'keys');
      layoutLabels();
    }
    // Words stay the same size on the screen whatever the view: they spread out down each side of the picture, the
    // front's on the left, the back's on the right
    function layoutLabels() {
      const boxR = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      if (!boxR.width || !vb.width) return;
      const pxPerMM = Math.min(boxR.width / vb.width, boxR.height / vb.height);
      const font = 12 / pxPerMM, line1 = font * 1.3;
      // what is really in sight: the picture is fitted into its box, so there is often more of it beside or above the view
      const vis = { w: boxR.width / pxPerMM, h: boxR.height / pxPerMM };
      vis.x = vb.x - (vis.w - vb.width) / 2; vis.y = vb.y - (vis.h - vb.height) / 2;
      // the two captions sit at the top of whatever is in view
      caps.forEach(g => {
        // (side by side about the middle, so they never run into each other however small the picture is)
        const front = g.dataset.face === 'front', t = g.querySelector('text'), bg = g.querySelector('rect'), x = front ? -font * .9 : font * .9, y = vis.y + font * 1.5;
        const w = t.textContent.length * font * .6;
        t.setAttribute('x', n(x)); t.setAttribute('y', n(y)); t.setAttribute('font-size', n(font * 1.05)); t.setAttribute('text-anchor', front ? 'end' : 'start');
        bg.setAttribute('x', n(front ? x - w - font * .3 : x - font * .3)); bg.setAttribute('y', n(y - font * 1.15)); bg.setAttribute('width', n(w + font * .6)); bg.setAttribute('height', n(font * 1.6));
      });
      const hide = tall && viewMode === 'close';                 // (no room beside the picture)
      const colX = only ? (vb.x + vb.width) : LABEL_X[viewMode] || LABEL_X.whole;
      const room = vis.w / 2 - colX;                              // millimetres beside the column
      const two = !only && room < font * 9.4;                    // too narrow for one line: the words go on two
      const sides = { L: [], R: [] };
      labEls.forEach(el => {
        const ay = Number(el.dataset.ay), words = labelMode === 'fingers' ? el.dataset.fname : el.dataset.kname;
        const visible = labelMode !== 'keys' && !hide && !!words && ay > vis.y + font * 2.4 && ay < vis.y + vis.h - font;
        el.classList.toggle('shown', visible);
        if (visible) sides[el.dataset.side].push({ el, ax: Number(el.dataset.ax), ay, ly: Number(el.dataset.ly), words });
      });
      Object.keys(sides).forEach(side => {
        const list = sides[side].sort((p, q) => p.ly - q.ly), line = two ? line1 * 2.05 : line1;
        list.forEach((it, i) => { it.y = i ? Math.max(it.ly, list[i - 1].y + line) : it.ly; });
        // pull a crowded run back up, so no word wanders far below its key
        for (let i = list.length - 2; i >= 0; i--) { const want = (list[i].ly + list[i].y) / 2; list[i].y = Math.min(list[i].y, list[i + 1].y - line, Math.max(want, i ? list[i - 1].y + line : -1e9)); }
        list.forEach((it, i) => { if (i) it.y = Math.max(it.y, list[i - 1].y + line); });
        const limit = vis.y + vis.h - font * (two ? 1.6 : 1);
        if (list.length && list[list.length - 1].y > limit) { list[list.length - 1].y = limit; for (let i = list.length - 2; i >= 0; i--) list[i].y = Math.min(list[i].y, list[i + 1].y - line); }
        const sign = side === 'R' ? 1 : -1, tx = only ? (side === 'R' ? vb.x + vb.width - font * 7 : vb.x + font * 7) : sign * colX;
        list.forEach(it => {
          const t = it.el.querySelector('text'), cut = two ? it.words.indexOf(' ', Math.floor(it.words.length / 2) - 3) : -1;
          t.setAttribute('x', n(tx)); t.setAttribute('y', n(it.y + font * .36 - (cut > 0 ? font * .55 : 0))); t.setAttribute('font-size', n(font));
          t.innerHTML = cut > 0 ? `<tspan x="${n(tx)}">${mark(it.words.slice(0, cut))}</tspan><tspan x="${n(tx)}" dy="1.1em">${mark(it.words.slice(cut + 1))}</tspan>` : mark(it.words);
          t.setAttribute('text-anchor', side === 'R' ? 'start' : 'end');
          const lead = it.el.querySelector('.lead');
          lead.setAttribute('d', `M${n(it.ax)} ${it.ay}L${n(tx - sign * font * .35)} ${n(it.y)}`);
          lead.setAttribute('stroke-width', n(.8 / pxPerMM));
          it.el.querySelector('.pt').setAttribute('r', n(1.3 / pxPerMM));
        });
      });
    }

    let viewNow = VIEWS.whole.slice(), anim = 0;
    function setView(mode, instant) {
      if (only) return;
      viewMode = mode === 'close' ? 'close' : 'whole';
      const target = (tall ? VIEWS[viewMode + 'Tall'] : VIEWS[viewMode]) || VIEWS.whole;
      cancelAnimationFrame(anim);
      if (instant) { viewNow = target.slice(); svg.setAttribute('viewBox', viewNow.join(' ')); fitLighting(); return; }
      const from = viewNow.slice(), t0 = performance.now(), dur = 260;
      const step = now => {
        const t = Math.min(1, (now - t0) / dur), e = t * t * (3 - 2 * t);
        viewNow = from.map((v, i) => v + (target[i] - v) * e);
        svg.setAttribute('viewBox', viewNow.map(v => v.toFixed(2)).join(' '));
        if (t < 1) anim = requestAnimationFrame(step); else fitLighting();
      };
      anim = requestAnimationFrame(step);
    }
    function setTall(on) { if (tall === !!on) return; tall = !!on; setView(viewMode, true); }

    // Lighting filters measure slope in device pixels: keep the plating's roundness the same at every size
    function fitLighting() {
      const boxR = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      if (boxR.width && vb.width) {
        const pxPerMM = Math.min(boxR.width / vb.width, boxR.height / vb.height) * (window.devicePixelRatio || 1);
        lit.forEach(el => el.setAttribute('surfaceScale', n(Number(el.dataset.s) * pxPerMM / 8.2)));
      }
      layoutLabels();
    }
    const onResize = () => requestAnimationFrame(fitLighting);
    window.addEventListener('resize', onResize);
    if (!only) svg.setAttribute('viewBox', VIEWS.whole.join(' '));
    requestAnimationFrame(fitLighting);
    setKeys(new Set(), null);

    return { setKeys, setLabels, setView, setTall, fitLighting, get keys() { return current; }, get note() { return currentNote; },
      dispose() { window.removeEventListener('resize', onResize); cancelAnimationFrame(anim); } };
  }

  global.Bassoon2D = { create, VIEWS, FACE_X, smooth, armOutline };
})(typeof window !== 'undefined' ? window : globalThis);
