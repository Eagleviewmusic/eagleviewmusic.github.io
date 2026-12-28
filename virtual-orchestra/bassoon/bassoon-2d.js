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
  // Red-stained maple under gloss, in the colours sampled across photo A's long joint: a thin dark edge, a broad
  // lighter band left of the middle, a deep clear crimson on the shaded side, and a little light coming back at
  // the far edge (the white studio)
  const WOOD = [[0, '#3d0811'], [.025, '#5e121c'], [.07, '#801d2c'], [.18, '#941a2b'], [.3, '#9f1f32'], [.4, '#a82539'], [.47, '#a52236'], [.56, '#9b1b30'],
    [.66, '#941328'], [.77, '#8f0b22'], [.86, '#840f23'], [.93, '#6c1220'], [.975, '#500c16'], [1, '#380710']];

  // Polished plating: the shape's outline is turned into a rounded surface and lit from the upper left, then a curve
  // maps that light to what a mirror shows (worked out for the clarinet and the oboe). Slopes are measured in device
  // pixels, so surfaceScale follows the drawing's size: fitLighting.
  function chromeFilter(id, sigma, scale, domeScale) {
    const R = '.29 .30 .32 .35 .39 .44 .50 .57 .64 .71 .77 .82 .85 .87 .88 .89 .90 .93 .97 1 1';
    const B = '.32 .33 .35 .38 .42 .47 .53 .59 .66 .72 .78 .83 .85 .87 .88 .89 .90 .93 .97 1 1';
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
      ${lin('bn-woodSheen', 0, 0, 1, 0, [[0, '#ffd9dd', .1], [.02, '#ffd9dd', .04], [.06, '#fff', 0], [.2, '#ffc4cb', 0], [.3, '#ffc4cb', .06], [.385, '#ffd3d8', .19], [.42, '#ffe4e7', .27], [.455, '#ffd3d8', .19], [.54, '#ffc4cb', .06],
        [.64, '#ffc4cb', 0], [.79, '#ffd0d6', 0], [.855, '#ffe0e3', .1], [.91, '#ffd0d6', .02], [.965, '#fff', 0], [.99, '#ffd9dd', .16], [1, '#ffd9dd', .08]])}
      ${lin('bn-woodGloss', 0, 0, 1, 0, [[0, '#fff', 0], [.38, '#fff', 0], [.405, '#fff', .1], [.42, '#fff', .15], [.435, '#fff', .1], [.46, '#fff', 0], [1, '#fff', 0]])}
      ${lin('bn-collar', 0, 0, 1, 0, [[0, '#6b6665'], [.035, '#b3adac'], [.1, '#e7e3e2'], [.2, '#d3cecd'], [.29, '#e3dfde'], [.4, '#f6f4f3'], [.47, '#fbfaf9'], [.56, '#ece9e8'], [.68, '#d6d1d0'], [.8, '#e7e3e2'], [.9, '#cfcac9'], [.96, '#a7a1a0'], [1, '#625d5c']])}
      ${lin('bn-collarV', 0, 0, 0, 1, [[0, '#a8525c', .14], [.08, '#a8525c', .03], [.18, '#a8525c', 0], [.82, '#8a3c46', 0], [.93, '#8a3c46', .05], [1, '#7a2e38', .2]])}
      ${lin('bn-collarT', 0, 0, 0, 1, [[0, '#a8525c', .14], [.06, '#a8525c', .03], [.14, '#a8525c', 0], [1, '#a8525c', 0]])}
      ${lin('bn-creamV', 0, 0, 0, 1, [[0, '#fff', .55], [.3, '#fff', .1], [.55, '#fff', 0], [.7, '#6b5a3c', .08], [1, '#5a4a30', .42]])}
      ${lin('bn-cupWall', 0, 0, 0, 1, [[0, '#d9d8d3'], [.3, '#f4f4f1'], [.55, '#a9a8a2'], [.8, '#6f6e68'], [1, '#98978f']])}
      ${rad('bn-domeShade', .36, .34, .78, [[0, '#fff', 0], [.55, '#000', 0], [.82, '#000', .12], [1, '#000', .42]])}
      ${lin('bn-cream', 0, 0, 1, 0, [[0, '#b9ab93'], [.1, '#ded3bd'], [.3, '#f6efdf'], [.5, '#f2e9d6'], [.78, '#e2d6bf'], [.94, '#c4b69c'], [1, '#a59880']])}
      ${lin('bn-rose', 0, 0, 1, 0, [[0, '#5e2b24'], [.28, '#93503f'], [.5, '#84453a'], [.8, '#663029'], [1, '#48221c']])}
      ${rad('bn-wedge', 0, 0, 100, [[0, '#30323a'], [.55, '#51545c'], [1, '#777980']])}
      ${rad('bn-ballG', .4, .32, .82, [[0, '#ffffff'], [.3, '#ecebe7'], [.58, '#bfbeb8'], [.84, '#7b7a73'], [1, '#55544e']])}
      ${rad('bn-softSh', .5, .5, .5, [[0, '#000', .8], [.74, '#000', .66], [.9, '#000', .24], [1, '#000', 0]])}
      ${rad('bn-cupFace', .5, .5, .5, [[0, '#f2f2ef'], [.7, '#dddcd7'], [.92, '#c3c2bc'], [1, '#9d9c96']])}
      ${rad('bn-discFace', .42, .42, .7, [[0, '#f6f6f3'], [.45, '#dcdbd6'], [.8, '#b6b5af'], [1, '#85847e']])}
      ${lin('bn-plate', 0, 0, 1, 1, [[0, '#fbfbf9'], [.4, '#e9e8e4'], [.7, '#d2d1cc'], [1, '#aeada7']])}
      ${rad('bn-fingerShade', .5, .46, .56, [[0, '#fff', .2], [.55, '#fff', 0], [.82, '#000', .05], [1, '#000', .4]])}
      ${lin('bn-arm', 0, 0, 1, 1, [[0, '#efeeeb'], [.4, '#dfded9'], [.75, '#c9c8c2'], [1, '#a9a8a1']])}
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
      <filter id="bn-flame" x="-2%" y="-1%" width="104%" height="102%"><feGaussianBlur stdDeviation=".9"/></filter>
      <filter id="bn-carve" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.5"/></filter>
      <filter id="bn-tube" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation=".42"/></filter>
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
      ${wedgeSym('bn-cwA', [[14, 44], [-44, -14]])}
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
    if (o.flat) return `<rect x="${n(a)}" y="${n(y0)}" width="${n(b - a)}" height="${n(y1 - y0)}" rx="${Math.min(1.6, (b - a) / 2)}" fill="url(#bn-flat)" stroke="#6f6b60" stroke-width=".12"/>`;
    // (a sleeve or collar round a rod: a short polished cylinder, a turned rim at each end; it stands off the wood)
    const w = b - a, h = y1 - y0, up = h >= w, rx = Math.min(1.5, Math.min(w, h) * .24);
    const rim = t => up ? `M${n(a + .35)} ${n(y0 + t)}H${n(b - .35)}M${n(a + .35)} ${n(y1 - t)}H${n(b - .35)}` : `M${n(a + t)} ${n(y0 + .35)}V${n(y1 - .35)}M${n(b - t)} ${n(y0 + .35)}V${n(y1 - .35)}`;
    return `<rect x="${n(a + .5)}" y="${n(y0 + .7)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" fill="#1b0306" opacity=".45"/>
      <rect x="${n(a)}" y="${n(y0)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" fill="url(#${up ? 'bn-rodV' : 'bn-rodH'})" stroke="#4f4d47" stroke-width=".14"/>
      <path d="${rim(1.5)}" fill="none" stroke="#4f4d47" stroke-width=".22" opacity=".55"/><path d="${rim(1.05)}" fill="none" stroke="#fff" stroke-width=".3" opacity=".8"/>`;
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
    return { d: poly(up.concat(dn)), mid: D, up, len: tot };
  }
  // The light is at the upper left (LIGHT points toward it on the screen). A polished bar shows it as a bright line
  // along the side toward the light and a dark reflection along the side away; both slide across the bar as it turns.
  const LIGHT = [-0.6, -0.8];
  function arm(pts, w0, w1, o = {}) {
    const A = armOutline(pts, w0, w1, o);
    sil(A.d);
    const N = A.mid.length, cut = Math.max(1, Math.round(N * 0.1)), hi = [], lo = [];
    for (let i = cut; i < N - cut; i++) {
      const c = A.mid[i], ex = A.up[i][0] - c[0], ey = A.up[i][1] - c[1], l = Math.hypot(ex, ey) || 1, dot = (ex * LIGHT[0] + ey * LIGHT[1]) / l, s = dot / Math.sqrt(dot * dot + 0.03);
      hi.push([c[0] + ex * 0.36 * s, c[1] + ey * 0.36 * s]); lo.push([c[0] - ex * 0.56 * s, c[1] - ey * 0.56 * s]);
    }
    const w = Math.min(w0, w1), path = P => 'M' + P.map(p => `${n(p[0])} ${n(p[1])}`).join('L');
    const lines = hi.length > 1 ? `<path d="${path(lo)}" fill="none" stroke="#6d6c65" stroke-width="${n(w * .24 + .05)}" stroke-linecap="round" stroke-linejoin="round" opacity=".78"/><path d="${path(hi)}" fill="none" stroke="#fff" stroke-width="${n(w * .3 + .05)}" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>` : '';
    return `<g class="arm"><path d="${A.d}" transform="translate(.13 .17)" fill="#4f4e49"/><path d="${A.d}" fill="url(#bn-arm)" stroke="#5f5b52" stroke-width=".13" stroke-linejoin="round"/>${lines}<path class="tint" d="${A.d}" fill="url(#bn-note)"/></g>`;
  }

  // A post's FOOT, where it is fastened to the wood. Photo A is taken from close by, at about the middle of the
  // instrument, so it looks up at a post high on the bell (its foot shows BELOW its ball) and down on one low on the
  // boot (its foot shows above); and a post off its tube's middle line leans outward, so its foot shows toward the
  // middle. (x, y) the ball on the screen, (fx, fy) the foot.
  function postFoot(x, y, fx, fy, r) {
    const rf = r * .92, d = Math.hypot(x - fx, y - fy) || 1, ux = (x - fx) / d, uy = (y - fy) / d;
    sil(ellipsePath(fx, fy, rf, rf * .8));
    return `<ellipse cx="${n(fx)}" cy="${n(fy)}" rx="${n(rf)}" ry="${n(rf * .8)}" fill="url(#bn-discFace)" stroke="#4f4d47" stroke-width=".13"/>
      <ellipse cx="${n(fx + ux * rf * .22)}" cy="${n(fy + uy * rf * .22)}" rx="${n(rf * .5)}" ry="${n(rf * .42)}" fill="#6f6e68" opacity=".7"/>
      <path d="M${n(fx)} ${n(fy)}L${n(x)} ${n(y)}" stroke="#8d8c86" stroke-width="${n(r * .95)}" stroke-linecap="round"/>
      <path d="M${n(fx - uy * r * .14)} ${n(fy + ux * r * .14)}L${n(x - uy * r * .14)} ${n(y + ux * r * .14)}" stroke="#f1f0ed" stroke-width="${n(r * .4)}" stroke-linecap="round"/>`;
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
        <g class="cwg" opacity="${wedges === 'bn-cwA' ? .4 : .66}" transform="translate(${n(cx)} ${n(cy)}) rotate(${n(rot)}) scale(${n(r * .94 / 100)})"><use href="#${wedges}"/></g>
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
    const leather = dir ? `<ellipse cx="${n(cx + dir * rx * .7)}" cy="${n(cy)}" rx="${n(rx * .86)}" ry="${n(ry * .94)}" fill="url(#bn-pad)" stroke="#6b4a26" stroke-width=".12"/>` : '';
    // (the cup's own wall, between its dome and its pad)
    const wall = dir ? `<ellipse cx="${n(cx + dir * rx * .34)}" cy="${n(cy)}" rx="${n(rx * .95)}" ry="${n(ry * .985)}" fill="url(#bn-cupWall)" stroke="#55544e" stroke-width=".1"/>` : '';
    return `<g class="cup mush" data-cup="${id}" style="--mv:${toward * (restOpen ? 1 : -1)}">
      <g class="face">${stem}${leather}${wall}
        <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#bn-discFace)"/>
        <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#bn-domeShade)"/>
        <path d="M${n(cx + rx * .56)} ${n(cy - ry * .42)}A${n(rx * .7)} ${n(ry * .72)} 0 0 1 ${n(cx - rx * .1)} ${n(cy + ry * .7)}" fill="none" stroke="#5d5c56" stroke-width="${n(Math.min(rx, ry) * .2)}" stroke-linecap="round" opacity=".42"/>
        <ellipse cx="${n(cx - rx * .24)}" cy="${n(cy - ry * .3)}" rx="${n(rx * .34)}" ry="${n(ry * .4)}" fill="#fff" opacity=".9" transform="rotate(-14 ${n(cx - rx * .24)} ${n(cy - ry * .3)})"/>
        <ellipse class="tint" cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#bn-note)"/>
        <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx - .05)}" ry="${n(ry - .05)}" fill="none" stroke="#4c4b46" stroke-width=".16"/>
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
  // The flames of the maple, as photo A has them: thin dark lines ACROSS the tube, about a millimetre at their
  // thickest and tapering to nothing, one every four to nine millimetres, most of them the tube's whole width and
  // none quite straight; some stop part way, some come in pairs. Under each strong one the wood is a shade darker
  // and between some it is a shade lighter (the ripple of the figure), so the lines sit IN the wood.
  // bare: [yTop, yBot] where the wood is carved across its figure and shows no flames (the wing's ridge).
  function flames(x0, x1, yTop, yBot, seed, bare) {
    const r = rng(seed), w = x1 - x0, strong = [], mid = [], faint = [], shade = [], glow = [];
    // a tapered line from a to b: thickest near its middle, with a slow wave
    const lens = (a, b, y, th) => {
      const l = b - a, y0 = y + (r() - .5) * 1.5, y1 = y + (r() - .5) * 1.5, ya = y + (r() - .5) * 2, yb = y + (r() - .5) * 2, k = th * .68;
      const xa = a + l * (.28 + r() * .1), xb = a + l * (.62 + r() * .1);
      return `M${n(a)} ${n(y0)}C${n(xa)} ${n(ya - k)} ${n(xb)} ${n(yb - k)} ${n(b)} ${n(y1)}C${n(xb)} ${n(yb + k)} ${n(xa)} ${n(ya + k)} ${n(a)} ${n(y0)}Z`;
    };
    let y = yTop + r() * 4;
    while (y < yBot) {
      const q = r(), full = r() < 0.6, len = w * (0.3 + r() * 0.5), side = r();
      const a = full ? x0 - 1 : side < 0.42 ? x0 - 1 : side < 0.84 ? x1 + 1 - len : x0 + r() * (w - len), b = full ? x1 + 1 : a + len;
      const skip = bare && y > bare[0] && y < bare[1];
      if (skip) { r(); r(); r(); r(); }
      else if (q < 0.44) {
        strong.push(lens(a, b, y, 0.75 + r() * 0.6)); shade.push(lens(a, b, y + 1.5, 2.4 + r() * 1.6));
        if (r() < 0.3) mid.push(lens(a + r() * 8, b - r() * 8, y + 1.6 + r() * 0.8, 0.4));
      } else if (q < 0.82) mid.push(lens(a, b, y, 0.45 + r() * 0.4));
      else faint.push(lens(a, b, y, 0.32 + r() * 0.2));
      if (!skip && r() < 0.4) glow.push(lens(x0 - 1, x1 + 1, y - 2.4 - r() * 1.6, 1.8 + r() * 1.8));
      y += 2.9 + r() * 5.2;
    }
    const fill = (list, c, op) => list.length ? `<path d="${list.join('')}" fill="${c}" opacity="${op}"/>` : '';
    return `<g filter="url(#bn-flame)">${fill(shade, '#2a0308', .2)}${fill(glow, '#ff9eaa', .07)}</g>${fill(strong, '#2b050c', .74)}${fill(mid, '#30060e', .56)}${fill(faint, '#350810', .4)}`;
  }
  // Where the wood is carved across its figure it shows its grain instead: fine light and dark streaks ALONG the joint
  function grain(x0, x1, yTop, yBot, seed) {
    const r = rng(seed), light = [], dark = [];
    for (let i = 0; i < 46; i++) {
      const x = x0 + r() * (x1 - x0), len = 26 + r() * 90, y = yTop + r() * Math.max(1, yBot - yTop - len * .6), th = 0.35 + r() * 0.75, dx = (r() - .5) * 1.6;
      const ye = Math.min(yBot, y + len), ym = (y + ye) / 2;
      (r() < 0.5 ? light : dark).push(`M${n(x)} ${n(y)}Q${n(x + dx - th)} ${n(ym)} ${n(x + dx * .4)} ${n(ye)}Q${n(x + dx + th)} ${n(ym)} ${n(x)} ${n(y)}Z`);
    }
    return `<path d="${light.join('')}" fill="#ffb7c0" opacity=".17"/><path d="${dark.join('')}" fill="#3a0911" opacity=".26"/>`;
  }
  function woodPart(id, d, x0, x1, yTop, yBot, seed, bare) {
    return `<clipPath id="bn-clip-${id}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="url(#bn-wood)"/>
      <g clip-path="url(#bn-clip-${id})">${flames(x0, x1, yTop, yBot, seed, bare)}${bare ? grain(x0, x1, bare[0], bare[1], seed + 7) : ''}<path d="${d}" fill="url(#bn-woodSheen)"/><path d="${d}" fill="url(#bn-woodGloss)"/></g>
      <path d="${d}" fill="none" stroke="#2a0409" stroke-width=".3" opacity=".7"/>`;
  }
  // a plated band round a tube
  function band(x0, x1, y0, y1, o = {}) {
    const a = Math.min(x0, x1), b = Math.max(x0, x1), sag = o.sag != null ? o.sag : 1.1;
    const d = `M${n(a)} ${n(y0)}Q${n((a + b) / 2)} ${n(y0 + sag)} ${n(b)} ${n(y0)}L${n(b)} ${n(y1)}Q${n((a + b) / 2)} ${n(y1 + sag)} ${n(a)} ${n(y1)}Z`;
    const arc = (y, inset) => `M${n(a + inset)} ${n(y)}Q${n((a + b) / 2)} ${n(y + sag)} ${n(b - inset)} ${n(y)}`;
    return `<path d="${arc(y0 - .5, 0)}" fill="none" stroke="#000" stroke-width="1" opacity=".3"/>` +
      `<path d="${d}" fill="url(#bn-collar)"/><path d="${d}" fill="url(#bn-collarV)"/>` +
      `<path d="${arc(y0 + 1.25, 0)}" fill="none" stroke="#6f6968" stroke-width=".22" opacity=".5"/>` +
      `<path d="${arc(y0 + .5, .1)}" fill="none" stroke="#fff" stroke-width=".55" opacity=".95"/>` +
      `<path d="${arc(y1 - 1.3, 0)}" fill="none" stroke="#fff" stroke-width=".4" opacity=".75"/>` +
      `<path d="${arc(y1 - .55, .1)}" fill="none" stroke="#4f4a4a" stroke-width=".4" opacity=".6"/>` +
      `<path d="${arc(y1 + .5, 0)}" fill="none" stroke="#000" stroke-width=".9" opacity=".42"/>` +
      `<path d="${d}" fill="none" stroke="#5f5958" stroke-width=".2"/>`;
  }
  // the bocal: a thin plated tube swept along its centre line, narrowing to the reed
  function bocalMarkup(sg) {
    const B = S.bocal, P = catmull(B.path.map(([X, H]) => [sg * X, -H]), 6);
    const L = [0]; for (let i = 1; i < P.length; i++) L[i] = L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    const tot = L[L.length - 1], up = [], dn = [], Q = [];
    for (let i = 0; i < P.length; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
      const hw = (B.od[0] + (B.od[1] - B.od[0]) * L[i] / tot) / 2;
      up.push([P[i][0] + nx * hw, P[i][1] + ny * hw]); dn.unshift([P[i][0] - nx * hw, P[i][1] - ny * hw]);
      // the light is at the upper left: across the tube, +1 is the side toward it. It slides over as the tube turns
      // (so nothing jumps from one side to the other at the crown)
      const dot = nx * LIGHT[0] + ny * LIGHT[1], s = dot / Math.sqrt(dot * dot + 0.02);
      Q.push([P[i][0], P[i][1], nx * hw * s, ny * hw * s]);
    }
    // a line along the tube at a fraction of the way across it, and a band between two of them
    const along = f => Q.map(q => [q[0] + q[2] * f, q[1] + q[3] * f]);
    const d = poly(up.concat(dn)), line = pts => 'M' + pts.map(p => `${n(p[0])} ${n(p[1])}`).join('L'), bandAt = (f0, f1) => poly(along(f0).concat(along(f1).reverse()));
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
    // A polished tube, as a mirror shows a studio: bright toward the light, a soft dark reflection on the far side
    // with a darker line in it, and a thin light edge beyond that
    const cid = 'bn-clip-bocal' + (sg > 0 ? 'b' : 'f');
    return `<g class="bocal">
      <clipPath id="${cid}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="#c3c1bc"/>
      <g clip-path="url(#${cid})"><g filter="url(#bn-tube)">
        <path d="${bandAt(-.96, -.2)}" fill="#85837d"/>
        <path d="${line(along(-.56))}" fill="none" stroke="#4d4b46" stroke-width="1.05" opacity=".62" stroke-linecap="round"/>
        <path d="${bandAt(-.14, .9)}" fill="#f1f0ed"/>
        <path d="${line(along(.4))}" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
        <path d="${line(along(-.97))}" fill="none" stroke="#e3e1dc" stroke-width=".5" opacity=".8"/>
      </g></g>
      <path d="${d}" fill="none" stroke="#4a4843" stroke-width=".26" stroke-linejoin="round"/>
      <circle cx="${n(sg * nub[0])}" cy="${n(-nub[1])}" r="1.5" fill="url(#bn-ballG)" stroke="#55544e" stroke-width=".12"/>
      ${reed}
    </g>`;
  }
  function handRestMarkup(sg) {
    const R = S.handRest, pts = R.wood.map(([X, H]) => [sg * X, -H]), d = smooth(pts, true, .5), id = 'bn-clip-rest' + (sg > 0 ? 'b' : 'f');
    const xs = pts.map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), r = rng(91);
    // rosewood: many fine dark lines along it and a few lighter ones, none quite parallel
    let grain = '', pale = '';
    for (let i = 0; i < 34; i++) { const x = x0 - 3 + (x1 - x0 + 6) * (i + .5) / 34 + (r() - .5) * 1.2, line = `M${n(x)} -374C${n(x + (r() - .5) * 5)} -350 ${n(x - 6 * sg + (r() - .5) * 4)} -320 ${n(x - 9 * sg + (r() - .5) * 2)} -294`; if (i % 5 === 2) pale += line; else grain += line; }
    const st = R.stem, sc = R.screw, a = Math.min(sg * st[0], sg * st[1]), b = Math.max(sg * st[0], sg * st[1]);
    sil(d); sil(rectPath(a, -st[2] - st[3], b - a, 2 * st[3]));
    return `<g class="rest">
      <rect x="${n(a)}" y="${n(-st[2] - st[3])}" width="${n(b - a)}" height="${n(2 * st[3])}" rx=".8" fill="url(#bn-rodH)" stroke="#6f6b60" stroke-width=".12"/>
      <rect x="${n(sg * sc.X - 1.3)}" y="${n(-sc.H1)}" width="2.6" height="${n(sc.H1 - sc.H0)}" fill="url(#bn-rodV)"/>
      <rect x="${n(Math.min(sg * sc.disc[0], sg * sc.disc[1]))}" y="${n(-sc.disc[3])}" width="${n(Math.abs(sc.disc[1] - sc.disc[0]))}" height="${n(sc.disc[3] - sc.disc[2])}" rx=".5" fill="url(#bn-rodH)" stroke="#55544e" stroke-width=".12"/>
      <clipPath id="${id}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="url(#bn-rose)" stroke="#34150f" stroke-width=".3"/>
      <g clip-path="url(#${id})"><path d="${grain}" fill="none" stroke="#2e110c" stroke-width=".3" opacity=".5"/><path d="${pale}" fill="none" stroke="#c98a72" stroke-width=".35" opacity=".3"/>
        <path d="${d}" fill="none" stroke="#1b0805" stroke-width="5.5" opacity=".5" filter="url(#bn-carve)"/>
        <path d="${d}" fill="none" stroke="#f3cdb8" stroke-width="1.8" opacity=".3" transform="translate(-1.5 -1.7)" filter="url(#bn-tube)"/></g>
      <circle cx="${n(sg * 64.6)}" cy="-336.4" r=".7" fill="#e9e8e4"/>
    </g>`;
  }
  function bodyMarkup(face) {
    const sg = faceSign(face), f = face[0], ax = sg * S.axes.long;
    const longD = tubePath(ax, S.longProfile), W = wingPath(face);
    // (the boot's wood stops inside its cap: none of it may show round the cap's rounded corners)
    const bootD = (() => { const prof = [[49, 60]].concat(S.bootProfile.filter(q => q[0] >= 53)), L = prof.map(([H, w]) => [-w / 2, -H]), R = prof.map(([H, w]) => [w / 2, -H]).reverse(); return 'M' + L.concat(R).map(p => `${n(p[0])} ${n(p[1])}`).join('L') + 'Z'; })();
    const ringD = (() => { const L = S.bellRing.map(([H, d]) => [ax - d / 2, -H]), R = S.bellRing.map(([H, d]) => [ax + d / 2, -H]).reverse(); return smooth(L.concat(R), true, .5); })();
    const wx = [sg * S.wing.outer, ...W.inner.map(p => p[0])], wx0 = Math.min(...wx) - 1, wx1 = Math.max(...wx) + 1;
    const seamLine = 'M' + W.inner.map(p => `${n(p[0])} ${n(p[1])}`).join('L');
    const bands = S.bands.map(([H0, H1, X0, X1, name]) => name === 'boot cap' ? '' : band(sg * X0, sg * X1, -H1, -H0, { sag: name === 'boot ring' ? 1.6 : 1 })).join('');
    // the carving that shows on the front: the two ramps where the wing's swell begins and ends (the wood slopes up
    // to the ridge there, so it catches the light), and the hollows cut under the right hand's B♭ and G touches
    let carve = '', hollows = '', ridgeShadow = '';
    if (face === 'front') {
      // The ridge is carved across the maple's figure: between its two ramps the wood shows its grain, not flames
      // (woodPart's `bare`). The ramps themselves, as photo A has them: at the TOP a scoop in shadow, ending in a
      // crease that runs down to the seam; at the BOTTOM a dull facet that catches the light, cut off below by a
      // crease that climbs to the seam. Points are [X, H] in the frame.
      const seam = S.seam.front, xAt = H => { for (let i = 1; i < seam.length; i++) if (H <= seam[i][0]) { const t = (H - seam[i - 1][0]) / (seam[i][0] - seam[i - 1][0]); return seam[i - 1][1] + (seam[i][1] - seam[i - 1][1]) * t; } return seam[seam.length - 1][1]; };
      const [[tH0, tH1], [bH0, bH1]] = S.ramps, out = S.wing.outer + 2, P = pts => pts.map(([X, H]) => [sg * X, -H]);
      const line = pts => smooth(P(pts), false, .5), seamRun = (Ha, Hb, k = 8) => Array.from({ length: k + 1 }, (_, i) => { const H = Ha + (Hb - Ha) * i / k; return [xAt(H), H]; });
      const area = pts => 'M' + P(pts).map(p => `${n(p[0])} ${n(p[1])}`).join('L') + 'Z';
      // top: the crease, from inside the wing down to the seam
      const tCrease = [[15.5, tH1 - 1], [12.6, tH1 - 9], [9.2, tH1 - 19], [4.4, tH1 - 28], [-1, tH1 - 35.5], [xAt(tH0 + 2), tH0 + 2]];
      const tScoop = [[out, tH1 + 1], ...tCrease, [out, tH0 - 6]];
      const tFlank = [...tCrease, ...seamRun(tH0 + 2, tH1 - 1).slice(1)];
      // bottom: the facet's lower crease, from the outer edge up to the seam
      const bTop = Math.min(bH1, bH0 + 24), bCrease = [[out, bH0 - 1], [30, bH0 - .4], [20, bH0 + 1.6], [10, bH0 + 6.4], [2, bH0 + 13.6], [xAt(bTop - 1), bTop - 1]];
      const bFacet = [...bCrease, [xAt(bTop + 3), bTop + 3], [out, bTop + 3]];
      carve = `<linearGradient id="bn-scoop" gradientUnits="userSpaceOnUse" x1="0" y1="${-tH1 - 1}" x2="0" y2="${-tH0 + 6}">${stops([[0, '#2a050b', 0], [.16, '#2a050b', .36], [.52, '#30060d', .26], [1, '#30060d', 0]])}</linearGradient>
        <linearGradient id="bn-facet" gradientUnits="userSpaceOnUse" x1="0" y1="${-bTop - 3}" x2="0" y2="${-bH0 + 1}">${stops([[0, '#5b3038', 0], [.3, '#5b3038', .4], [1, '#52262e', .36]])}</linearGradient>
        <g clip-path="url(#bn-clip-wing${f})">
          <path d="${area([[out, tH0 - 6], ...seamRun(tH0 + 2, bTop + 3, 20), [out, bTop + 3]])}" fill="#dc8f98" opacity=".16" filter="url(#bn-carve)"/>
          <path d="${area(tScoop)}" fill="url(#bn-scoop)" filter="url(#bn-carve)"/>
          <path d="${area(tFlank)}" fill="#22040a" opacity=".5" filter="url(#bn-tube)"/>
          <path d="${line(tCrease)}" fill="none" stroke="#1f0206" stroke-width="1.5" opacity=".34" filter="url(#bn-tube)" transform="translate(${n(-sg * .9)} .5)"/>
          <path d="${line(tCrease)}" fill="none" stroke="#ffd3d9" stroke-width=".7" opacity=".3" stroke-linecap="round" filter="url(#bn-tube)"/>
          <path d="${area(bFacet)}" fill="url(#bn-facet)" filter="url(#bn-tube)"/>
          <path d="${line(bCrease.slice(-3))}" fill="none" stroke="#1f0206" stroke-width="5.5" opacity=".5" filter="url(#bn-carve)" transform="translate(${n(sg * 1)} 3.4)"/>
          <path d="${line(bCrease)}" fill="none" stroke="#1f0206" stroke-width="2.6" opacity=".42" filter="url(#bn-flame)" transform="translate(0 1.5)"/>
        </g>`;
      // the ridge stands proud of the long joint: its shadow falls on the long joint beside it
      ridgeShadow = `<g clip-path="url(#bn-clip-long${f})"><path d="${line(seamRun(bH0 + 12, tH1 - 6, 24))}" fill="none" stroke="#000" stroke-width="7.5" opacity=".3" filter="url(#bn-soft)" transform="translate(${n(-sg * 2.8)} 1)"/></g>`;
      hollows = `<g clip-path="url(#bn-clip-boot${f})" filter="url(#bn-soft)">` + S.hollows.map(([X, H, rx, ry]) => `<ellipse cx="${n(sg * X)}" cy="${n(-H)}" rx="${rx}" ry="${ry}" fill="#1f0206" opacity=".5"/>`).join('') + '</g>';
    }
    // the boot cap: plated, its bottom corners rounded, two small feet under it
    const capD = 'M-30 -53Q0 -51.4 30 -53L30 -3.4Q30 -.4 27 -.4L-27 -.4Q-30 -.4 -30 -3.4Z';
    const cap = `<path d="M-30 -53.5Q0 -51.9 30 -53.5" fill="none" stroke="#000" stroke-width="1" opacity=".3"/>
      <path d="${capD}" fill="url(#bn-collar)"/><path d="${capD}" fill="url(#bn-collarT)"/>
      <path d="M-29.8 -52.5Q0 -50.9 29.8 -52.5" fill="none" stroke="#fff" stroke-width=".55" opacity=".95"/>
      <path d="M-29.9 -51.7Q0 -50.1 29.9 -51.7" fill="none" stroke="#6f6968" stroke-width=".22" opacity=".5"/>
      <path d="M-29.9 -6.6Q0 -4.8 29.9 -6.6" fill="none" stroke="#fff" stroke-width=".4" opacity=".7"/>
      <path d="M-29.9 -5.6Q0 -3.8 29.9 -5.6" fill="none" stroke="#4f4a4a" stroke-width=".4" opacity=".55"/>
      <path d="M-30 -5.6Q0 -3.8 30 -5.6L30 -3.4Q30 -.4 27 -.4L-27 -.4Q-30 -.4 -30 -3.4Z" fill="#000" opacity=".1"/>
      <path d="${capD}" fill="none" stroke="#5f5958" stroke-width=".2"/>`;
    // the wing ring's socket, dark where the bocal goes in
    const socket = `<path d="M${n(sg * 15.4)} ${-S.wing.top - 1.5}L${n(sg * 32)} ${-S.wing.top - 1.5}L${n(sg * 33.4)} ${-S.wing.top + .2}L${n(sg * 14)} ${-S.wing.top + .2}Z" fill="#1b1012"/>`;
    return {
      clip: `<clipPath id="bn-clip-all${f}"><path d="${longD}"/><path d="${W.d}"/><path d="${bootD}"/></clipPath>`,
      under: `
        ${woodPart('long' + f, longD, ax - 30, ax + 30, -1332, -400, face === 'front' ? 11 : 29)}
        <path d="${ringD}" fill="url(#bn-cream)"/><path d="${ringD}" fill="url(#bn-creamV)" stroke="#7d725e" stroke-width=".25"/>
        <path d="M${n(ax - 33)} -1341.4L${n(ax + 33)} -1341.4" fill="none" stroke="#fff" stroke-width="1" opacity=".6" stroke-linecap="round"/>
        <g clip-path="url(#bn-clip-long${f})"><path d="M${n(ax - 31)} -1334.4L${n(ax + 31)} -1334.4" fill="none" stroke="#1f0206" stroke-width="3.4" opacity=".4" filter="url(#bn-soft)"/></g>
        ${bocalMarkup(sg)}
        <g clip-path="url(#bn-clip-long${f})"><path d="${seamLine}" fill="none" stroke="#000" stroke-width="5" opacity=".34" filter="url(#bn-soft)" transform="translate(${-sg * 1.6} 0)"/></g>
        ${ridgeShadow}
        ${woodPart('wing' + f, W.d, wx0, wx1, -840, -400, face === 'front' ? 47 : 63, face === 'front' ? [-S.ramps[0][1] + 2, -S.ramps[1][0] - 2] : null)}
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
    // (an axle marked `under` runs on beneath the rod it meets)
    for (const [, f, H, X0, X1, r, o] of S.axles) if (f === face) put(1, o && o.under ? -1 : order++, rodH(-H, r, Math.min(sg * X0, sg * X1), Math.max(sg * X0, sg * X1)));
    // which tube a post stands on: its middle line and its half width there
    const seamAt = H => { const m = S.seam[face]; if (H >= m[m.length - 1][0]) return m[m.length - 1][1]; for (let i = 1; i < m.length; i++) if (H <= m[i][0]) { const t = (H - m[i - 1][0]) / (m[i][0] - m[i - 1][0]); return m[i - 1][1] + (m[i][1] - m[i - 1][1]) * t; } return m[0][1]; };
    const tubeAt = (X, H) => H < 408 ? { ax: 0, R: 34 } : H < S.wing.top && X > seamAt(H) ? { ax: (seamAt(H) + S.wing.outer) / 2, R: (S.wing.outer - seamAt(H)) / 2 } : { ax: S.axes.long, R: 23.6 };
    for (const [f, X, H, r] of S.posts) {
      if (f !== face) continue;
      const T = tubeAt(X, H), off = (X - T.ax) / T.R;
      // (a post at the tube's very edge stands out sideways: its foot is behind the tube's edge, or behind its own ball)
      if (Math.abs(off) < 0.8) {
        const fx = sg * (X - off * 5.2), fy = -H + 0.0085 * (H - 640);
        if (Math.hypot(fx - sg * X, fy + H) > r * 0.7) put(1, -2, postFoot(sg * X, -H, fx, fy, r));
      }
      put(5, order++, ball(sg * X, -H, r));
    }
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
    L_hiE: 'High E key', L_hiF: 'High F key', L1: '1st hole', L_Eb: 'E♭ key', L2: '2nd hole', L3: '3rd finger ring', LP_Eb: 'Low E♭ key', LP_Cs: 'Low C♯ key',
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
