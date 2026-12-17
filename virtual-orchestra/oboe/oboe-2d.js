/*
 * oboe-2d.js: the flat drawing of the oboe, seen from the front with the reed up, the way fingering charts and
 * catalogue photographs show it, with the back of the instrument (the thumb keys) drawn beside it.
 *
 * Nothing is placed here: every part comes from oboe-shape.js (millimetres measured on a photograph of a real oboe,
 * the design document's photo A), so the drawing can be laid over the photograph to check it (_tools/overlay.html),
 * and the 3D model (oboe-3d.js) is built from the same numbers.
 *
 * Oboe2D.create(svg) draws it once and returns:
 *   setKeys(keys, note)   keys: a Set of the shape file's key ids ('L1h' = the half-hole); note: { color, upperColor } or null
 *   setLabels(mode)       'keys' (no words) | 'fingers' | 'names'
 *   setView(mode)         'whole' | 'close'
 *   setTall(on)           a tall window: the back view sits nearer
 *   fitLighting()         after the picture changes size
 */
(function (global) {
  'use strict';
  const S = global.OboeShape;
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
  // African blackwood: nearly black, a soft sheen left of the middle, a faint one right of it
  const WOOD = [[0, '#040406'], [.05, '#0b0c10'], [.17, '#15171d'], [.3, '#20232b'], [.4, '#292d36'], [.5, '#1f222a'], [.62, '#13151b'], [.76, '#181a21'], [.86, '#101116'], [.95, '#090a0d'], [1, '#030305']];

  // Polished plating: the shape's outline is turned into a rounded surface and lit from the upper left, then a curve maps
  // that light to what a mirror shows (see clarinet-art.js, where this was worked out). Slopes are measured in device
  // pixels, so surfaceScale follows the drawing's size: fitLighting.
  function chromeFilter(id, sigma, scale, domeScale) {
    // (a softer curve than the clarinet's: the oboe's small keys are photographed mostly light, with grey rather than black where they turn away)
    const R = '.27 .26 .27 .30 .35 .41 .48 .56 .63 .70 .76 .81 .85 .87 .88 .89 .90 .93 .97 1 1';
    const B = '.30 .29 .30 .33 .38 .44 .50 .58 .65 .71 .77 .82 .85 .87 .88 .89 .90 .93 .97 1 1';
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
      return `<path d="M0 0Q${P(58, a + d * .26)} ${P(100, a)}A100 100 0 ${big} 1 ${P(100, b)}Q${P(58, b - d * .26)} 0 0Z" fill="url(#ob-wedge)"/>`;
    }).join('');
    return `<g id="${id}"><g filter="url(#ob-cone)">${paths}</g></g>`;
  }

  function defsMarkup() {
    return `<defs>
      ${lin('ob-rodV', 0, 0, 1, 0, ROD)}
      ${lin('ob-rodH', 0, 0, 0, 1, ROD)}
      ${lin('ob-wood', 0, 0, 1, 0, WOOD)}
      ${lin('ob-woodSheen', 0, 0, 1, 0, [[0, '#fff', 0], [.2, '#aab', .02], [.36, '#ccd', .1], [.44, '#dde', .12], [.54, '#ccd', .04], [.7, '#fff', 0], [.8, '#ccd', .045], [.9, '#fff', 0], [1, '#fff', 0]])}
      ${lin('ob-collar', 0, 0, 1, 0, [[0, '#5f5e58'], [.05, '#b9b8b2'], [.16, '#f4f4f1'], [.34, '#e6e5e1'], [.4, '#6f6e68'], [.45, '#2c2d32'], [.51, '#55544e'], [.57, '#f1f1ee'], [.72, '#dcdbd6'], [.8, '#c6c5bf'], [.88, '#e9e8e4'], [.95, '#a9a8a2'], [1, '#5a5953']])}
      ${rad('ob-wedge', 0, 0, 100, [[0, '#2c2e35'], [.55, '#4b4e56'], [1, '#6f7178']])}
      ${rad('ob-ballG', .4, .32, .82, [[0, '#ffffff'], [.3, '#ecebe7'], [.58, '#bfbeb8'], [.84, '#7b7a73'], [1, '#55544e']])}
      ${rad('ob-softSh', .5, .5, .5, [[0, '#000', .8], [.74, '#000', .66], [.9, '#000', .24], [1, '#000', 0]])}
      ${rad('ob-cupFace', .5, .5, .5, [[0, '#f2f2ef'], [.7, '#dddcd7'], [.92, '#c3c2bc'], [1, '#9d9c96']])}
      ${rad('ob-discFace', .42, .42, .7, [[0, '#f6f6f3'], [.45, '#dcdbd6'], [.8, '#b6b5af'], [1, '#85847e']])}
      ${lin('ob-cupWall', 0, 0, 0, 1, [[0, '#55544e'], [.26, '#2c2c30'], [.42, '#8d8a7e'], [.5, '#e9e6da'], [.58, '#8d8a7e'], [.74, '#2c2c30'], [1, '#55544e']])}
      ${lin('ob-plate', 0, 0, 1, 1, [[0, '#fbfbf9'], [.4, '#e9e8e4'], [.7, '#d2d1cc'], [1, '#aeada7']])}
      ${rad('ob-fingerShade', .5, .46, .56, [[0, '#fff', .2], [.55, '#fff', 0], [.82, '#000', .05], [1, '#000', .4]])}
      ${lin('ob-ledge', 0, 0, 1, 1, [[0, '#2c2624'], [.5, '#191514'], [1, '#0d0b0b']])}
      ${lin('ob-under', 0, 0, 1, 1, [[0, '#c9c9c5'], [.55, '#a5a5a2'], [1, '#7d7d7c']])}
      ${lin('ob-arm', 0, 0, 1, 1, [[0, '#fdfdfb'], [.36, '#e9e8e4'], [.7, '#c6c5bf'], [1, '#97968f']])}
      ${lin('ob-flat', 0, 0, 1, 0, [[0, '#a3a29c'], [.2, '#e6e5e1'], [.6, '#f4f4f1'], [1, '#9b9a94']])}
      ${lin('ob-edgeG', 0, 0, 1, 1, [[0, '#8d8c86'], [.45, '#77766f'], [1, '#3f3f3c']])}
      ${lin('ob-cork', 0, 0, 1, 0, [[0, '#6b5233'], [.25, '#b3946a'], [.6, '#c5a67a'], [.85, '#9b7d54'], [1, '#5e4a30']])}
      ${lin('ob-cane', 0, 0, 1, 0, [[0, '#b99655'], [.14, '#dcc284'], [.42, '#f3e2ae'], [.62, '#ead496'], [.88, '#cfb06e'], [1, '#a98748']])}
      ${lin('ob-caneTip', 0, 0, 0, 1, [[0, '#fff', .5], [.22, '#fff', .28], [.6, '#fff', 0], [1, '#7a5a20', .22]])}
      ${lin('ob-thread', 0, 0, 1, 0, [[0, '#6e1717'], [.18, '#b52a25'], [.42, '#e0483d'], [.62, '#c9342c'], [.88, '#8f1f1c'], [1, '#5c1212']])}
      ${lin('ob-pad', 0, 0, 1, 1, [[0, '#dcb07a'], [1, '#a4743f']])}
      <linearGradient id="ob-note" x1="0" y1="0" x2="1" y2="0"><stop class="ob-nf0" offset="0" stop-color="#888"/><stop class="ob-nf1" offset="1" stop-color="#888"/></linearGradient>
      ${chromeFilter('ob-chrome', .34, 3.4, 3.8)}
      ${chromeFilter('ob-chromeFlat', .2, 2.4, 2.4)}
      <filter id="ob-cone" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2"/></filter>
      <filter id="ob-feather" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".08"/></filter>
      <filter id="ob-shCrisp" x="-8%" y="-3%" width="116%" height="106%"><feGaussianBlur stdDeviation=".3"/></filter>
      <filter id="ob-shBroad" x="-8%" y="-3%" width="116%" height="106%"><feGaussianBlur stdDeviation="1"/></filter>
      <filter id="ob-soft" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation=".9"/></filter>
      <filter id="ob-grainDark" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="1.6 .03" numOctaves="3" seed="7"/>
        <feColorMatrix values="0 0 0 0 .02  0 0 0 0 .012  0 0 0 0 .014  2.2 0 0 0 -1.02"/>
      </filter>
      <filter id="ob-grainLight" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="1 .022" numOctaves="2" seed="23"/>
        <feColorMatrix values="0 0 0 0 .26  0 0 0 0 .22  0 0 0 0 .24  0 .55 0 0 -.38"/>
      </filter>
      <g id="ob-ball">
        <circle r="20" fill="url(#ob-ballG)"/>
        <path d="M-16.2 8.4C-10.6 15.6 9.6 16.4 16.8 7.6C17.6 2 16.6 -5 13 -11C15.4 -3 13.6 4 9.6 7.4C3 11.4 -9.6 11.4 -16.2 8.4Z" fill="#23252b" opacity=".86"/>
        <path d="M-13.6 14C-7.6 18.8 7.6 18.8 13.8 13.6C7.6 16.4 -7.6 16.6 -13.6 14Z" fill="#f4f4f1" opacity=".85"/>
        <ellipse cx="-7.5" cy="-9" rx="4.2" ry="2.4" fill="#fff" transform="rotate(-28 -7.5 -9)"/>
        <circle r="19.6" fill="none" stroke="#55544e" stroke-width=".9"/>
      </g>
      ${wedgeSym('ob-cw1', [[-62, -18], [70, 118]])}
      ${wedgeSym('ob-cw2', [[-44, 40]])}
      ${wedgeSym('ob-cw3', [[-30, 8]])}
      ${wedgeSym('ob-cwA', [[13, 40], [-40, -13], [152, 169], [191, 208]])}
    </defs>`;
  }

  // ----- shadows: every part leaves its outline here, and they are drawn once on the wood -----
  let SIL = [];
  const sil = d => { SIL.push(d); return d; };

  // ----- building blocks (millimetres) -----
  const ball = (x, y, r) => { sil(circlePath(x, y, r)); return `<use href="#ob-ball" transform="translate(${n(x)} ${n(y)}) scale(${n(r / 20)})"/>`; };
  const rodV = (x, r, y1, y2) => { sil(rectPath(x - r, y1, 2 * r, y2 - y1)); return `<rect x="${n(x - r)}" y="${n(y1)}" width="${n(2 * r)}" height="${n(y2 - y1)}" fill="url(#ob-rodV)"/>`; };
  const rodH = (y, r, x1, x2) => { sil(rectPath(x1, y - r, x2 - x1, 2 * r)); return `<rect x="${n(x1)}" y="${n(y - r)}" width="${n(x2 - x1)}" height="${n(2 * r)}" fill="url(#ob-rodH)"/>`; };
  const screw = (x, y, r, a = 35) => {
    sil(circlePath(x, y, r));
    const c = Math.cos(a * Math.PI / 180) * r * .78, s = Math.sin(a * Math.PI / 180) * r * .78;
    return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#ob-ballG)" stroke="#55544e" stroke-width=".1"/><path d="M${n(x - c)} ${n(y + s)}L${n(x + c)} ${n(y - s)}" stroke="#16161a" stroke-width="${n(r * .22)}"/>`;
  };
  const cork = (x, y, w, h) => `<rect x="${n(x - w / 2)}" y="${n(y - h / 2)}" width="${n(w)}" height="${n(h)}" rx=".25" fill="url(#ob-cork)" stroke="#5e4a30" stroke-width=".06"/>`;
  const box = (x0, x1, y0, y1) => { sil(rectPath(x0, y0, x1 - x0, y1 - y0)); return `<rect x="${n(x0)}" y="${n(y0)}" width="${n(x1 - x0)}" height="${n(y1 - y0)}" rx=".3" fill="url(#ob-flat)" stroke="#6f6b60" stroke-width=".1"/>`; };
  // a short round-ended stub standing out sideways
  const stub = (x0, x1, y, r) => {
    const a = Math.min(x0, x1), b = Math.max(x0, x1), out = x1 > x0 ? 1 : -1, tip = out > 0 ? b : a;
    sil(rectPath(a, y - r, b - a, 2 * r));
    return `<rect x="${n(a)}" y="${n(y - r)}" width="${n(b - a)}" height="${n(2 * r)}" rx="${n(r * .55)}" fill="url(#ob-rodH)"/><ellipse cx="${n(tip - out * r * .28)}" cy="${n(y)}" rx="${n(r * .3)}" ry="${n(r * .78)}" fill="#fff" opacity=".5"/>`;
  };

  // A flat arm along a line: w0 wide at its start, w1 at its end; pointed where `tip` says; a flare widens late (a plate's arm)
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
    // more points along straight runs, so a taper or a point has something to follow
    const D = [P[0]];
    for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), k = Math.max(1, Math.ceil(d / 0.8)); for (let j = 1; j <= k; j++) D.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * j / k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * j / k]); }
    const N = D.length, L = [0]; for (let i = 1; i < N; i++) L[i] = L[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1]);
    const tot = L[N - 1] || 1, tip = o.tip || '', up = [], dn = [];
    for (let i = 0; i < N; i++) {
      const t = L[i] / tot;
      let half = (w0 + (w1 - w0) * (o.flare ? Math.pow(t, 2.6) : t)) / 2;
      if (tip.includes('a')) half *= Math.min(1, L[i] / (1.15 * w0 + 0.01));
      if (tip.includes('b')) half *= Math.min(1, (tot - L[i]) / (1.15 * w1 + 0.01));
      // the direction here: at a sharp corner, the two runs' own directions joined square (a mitre)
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
    if (o.cap === 'round') {
      // a half circle round each end
      const arc = (c, from, sign) => { const r = Math.hypot(from[0] - c[0], from[1] - c[1]), a0 = Math.atan2(from[1] - c[1], from[0] - c[0]), out = []; for (let k = 1; k < 8; k++) { const a = a0 + sign * Math.PI * k / 8; out.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } return out; };
      const endArc = arc(D[N - 1], up[N - 1], -1), startArc = arc(D[0], dn[N - 1], -1);
      return { d: smooth(up.concat(endArc, dn, startArc), true, .5), mid: D, len: tot };
    }
    return { d: poly(up.concat(dn)), mid: D, len: tot };
  }
  function arm(pts, w0, w1, o = {}, cls = '') {
    const A = armOutline(pts, w0, w1, o);
    sil(A.d);
    // a line of light along its upper-left shoulder, stopping short of each end
    const N = A.mid.length, cut = Math.max(1, Math.round(N * 0.14)), R = A.mid.slice(cut, N - cut);
    const ridge = R.length > 1 ? `<path d="M${R.map(p => `${n(p[0] - .12)} ${n(p[1] - .14)}`).join('L')}" fill="none" stroke="#fff" stroke-width="${n(Math.min(w0, w1) * .2 + .05)}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>` : '';
    // (its own thickness: the dark of its lower-right edge shows under it)
    return `<g class="arm ${cls}"><path d="${A.d}" transform="translate(.13 .17)" fill="#4f4e49"/><path d="${A.d}" fill="url(#ob-arm)" stroke="#6f6b60" stroke-width=".1" stroke-linejoin="round"/>${ridge}<path class="tint" d="${A.d}" fill="url(#ob-note)"/></g>`;
  }

  const shadowE = (cx, cy, rx, ry) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#ob-softSh)"/>`;
  // A round pad cup seen from the front (a vent on the front of the tube): a shallow cone with a turned double rim
  function cupFront(id, cx, cy, r, rot, wedges) {
    sil(circlePath(cx, cy, r));
    return `<g class="cup" data-cup="${id}">
      <g class="up">${shadowE(cx + 1.1, cy + .85, r + 1.8, r + 1.8)}<circle cx="${n(cx + .5)}" cy="${n(cy + .32)}" r="${n(r)}" fill="#c9995f"/><circle cx="${n(cx + .3)}" cy="${n(cy + .2)}" r="${n(r - .05)}" fill="#121115"/></g>
      <g class="down">${shadowE(cx + .5, cy + .5, r + .85, r + .85)}</g>
      <g class="face">
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#ob-cupFace)"/>
        <g class="cwg" opacity="${wedges === 'ob-cwA' ? .5 : .7}" transform="translate(${n(cx)} ${n(cy)}) rotate(${n(rot)}) scale(${n(r * .94 / 100)})"><use href="#${wedges}"/></g>
        <circle class="tint" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#ob-note)"/>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .42)}" fill="none" stroke="#8d897d" stroke-width=".1"/>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .21)}" fill="none" stroke="#fff" stroke-width=".22"/>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .04)}" fill="none" stroke="#6a665b" stroke-width=".12"/>
      </g>
      <circle class="vring" cx="${n(cx)}" cy="${n(cy)}" r="${n(r + .75)}" fill="none"/>
    </g>`;
  }
  // A cup round on the tube's shoulder, so seen at an angle: its nearly flat face, the wall on the side toward the middle,
  // and (open) the pale edge of the pad under that. th: where it sits round the tube
  function cupSide(id, cx, cy, r, th, open) {
    const a = Math.abs(th) * Math.PI / 180, out = th > 0 ? 1 : -1, wall = 2.3 * Math.sin(a), rx = Math.max(0.9, r * Math.cos(a)), ry = r;
    const fx = cx + out * wall / 2, wx = cx - out * wall / 2;                     // the face a little outward, the wall toward the middle
    sil(ellipsePath(cx, cy, rx + wall / 2, ry));
    const rim = `M${n(fx + out * rx * .8)} ${n(cy - ry * .6)}A${n(rx)} ${n(ry)} 0 0 ${out > 0 ? 1 : 0} ${n(fx + out * rx * .8)} ${n(cy + ry * .6)}`;
    return `<g class="cup side${open ? ' rest-open' : ''}" data-cup="${id}" style="--out:${out}">
      <g class="up">${shadowE(wx - out * 1.6 + .5, cy + .7, rx + 2.6, ry + 1.4)}
        <ellipse cx="${n(wx - out * 1.05)}" cy="${n(cy)}" rx="${n(rx * .97)}" ry="${n(ry * .96)}" fill="url(#ob-pad)"/>
        <ellipse cx="${n(wx - out * .62)}" cy="${n(cy)}" rx="${n(rx * .98)}" ry="${n(ry * .98)}" fill="#1b1a1e"/></g>
      <g class="down">${shadowE(wx - out * .7 + .4, cy + .5, rx + 1.4, ry + .8)}</g>
      <g class="face">
        <ellipse cx="${n(wx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#ob-cupWall)"/>
        <ellipse cx="${n(fx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#ob-discFace)"/>
        <g class="cwg" opacity=".8" transform="translate(${n(fx)} ${n(cy)}) rotate(${out > 0 ? 8 : 172}) scale(${n(rx * .94 / 100)} ${n(ry * .94 / 100)})"><use href="#ob-cw3"/></g>
        <ellipse class="tint" cx="${n(fx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#ob-note)"/>
        <ellipse cx="${n(fx)}" cy="${n(cy)}" rx="${n(rx - .05)}" ry="${n(ry - .05)}" fill="none" stroke="#55544e" stroke-width=".12"/>
        <path d="${rim}" fill="none" stroke="#fff" stroke-width=".2" opacity=".85"/>
      </g>
      <ellipse class="vring" cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx + wall / 2 + .75)}" ry="${n(ry + .75)}" fill="none"/>
    </g>`;
  }
  // A cup seen edge-on at the tube's side (the forked-F vent): its wall, and the pad's edge against the wood
  function cupEdge(id, cx, cy, r, out) {
    const w = 3.9, pad = 1.5, x0 = cx - out * 1.2;          // the cup's wall, outward of the pad
    sil(rectPath(x0 - w / 2, cy - r, w + pad, 2 * r));
    return `<g class="cup edge" data-cup="${id}" style="--out:${out}">
      <rect x="${n(out > 0 ? x0 - w / 2 - pad + .3 : x0 + w / 2 - .3)}" y="${n(cy - r * .9)}" width="${pad}" height="${n(r * 1.8)}" rx=".5" fill="url(#ob-pad)"/>
      <g class="face"><rect x="${n(x0 - w / 2)}" y="${n(cy - r)}" width="${n(w)}" height="${n(2 * r)}" rx="${n(w * .34)}" fill="url(#ob-cupWall)" stroke="#55544e" stroke-width=".1"/>
        <rect class="tint" x="${n(x0 - w / 2)}" y="${n(cy - r)}" width="${n(w)}" height="${n(2 * r)}" rx="${n(w * .34)}" fill="url(#ob-note)"/>
        <rect x="${n(x0 + out * .5 - .3)}" y="${n(cy - r * .82)}" width=".6" height="${n(r * 1.64)}" rx=".3" fill="#fff" opacity=".8"/></g>
      <rect class="vring" x="${n(x0 - w / 2 - 1.6)}" y="${n(cy - r - .7)}" width="${n(w + 3.2)}" height="${n(2 * r + 1.4)}" rx="1.4" fill="none"/>
    </g>`;
  }
  // The end of an arm lying on its cup: a flat bar right across the cup's back to the far rim, narrowing a little, its end
  // round (on the open pads of the lower joint it keeps more of its width: over)
  function spine(from, cx, cy, w, over, reach) {
    const dx = cx - from[0], dy = cy - from[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, px = -uy, py = ux;
    const L = l + (reach != null ? reach : l * .78), w1 = over ? w * .62 : w * .46, pts = [];
    for (let k = 0; k <= 8; k++) { const t = k / 8, hw = (w + (w1 - w) * t) / 2; pts.push([from[0] + ux * L * t + px * hw, from[1] + uy * L * t + py * hw]); }
    for (let k = 1; k < 6; k++) { const a = Math.PI / 2 - Math.PI * k / 6; pts.push([from[0] + ux * L + ux * Math.cos(a) * w1 / 2 + px * Math.sin(a) * w1 / 2, from[1] + uy * L + uy * Math.cos(a) * w1 / 2 + py * Math.sin(a) * w1 / 2]); }
    for (let k = 8; k >= 0; k--) { const t = k / 8, hw = (w + (w1 - w) * t) / 2; pts.push([from[0] + ux * L * t - px * hw, from[1] + uy * L * t - py * hw]); }
    const d = poly(pts);
    return `<g class="arm"><path d="${d}" transform="translate(.11 .15)" fill="#4f4e49" opacity=".8"/><path d="${d}" fill="url(#ob-arm)"/><path d="M${n(from[0] - px * .1)} ${n(from[1] - py * .1)}L${n(from[0] + ux * L * .86)} ${n(from[1] + uy * L * .86)}" stroke="#fff" stroke-width="${n(w * .18)}" opacity=".85" stroke-linecap="round"/><path class="tint" d="${d}" fill="url(#ob-note)"/></g>`;
  }
  // A finger plate: a low domed disc with a turned rim, its small hole if it has one; pressed, the finger covers it
  function plate(id, cx, cy, r, o = {}) {
    sil(circlePath(cx, cy, r));
    const hole = o.ring
      ? `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(o.ring + 1.5)}" fill="none" stroke="#8d897d" stroke-width=".5" opacity=".7"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(o.ring + .75)}" fill="url(#ob-plate)" stroke="#55544e" stroke-width=".12"/><circle class="hole" cx="${n(cx)}" cy="${n(cy)}" r="${n(o.ring)}" fill="#07060a"/><path class="hole" d="M${n(cx - o.ring * .7)} ${n(cy + o.ring * .72)}A${n(o.ring)} ${n(o.ring)} 0 0 0 ${n(cx + o.ring * .78)} ${n(cy + o.ring * .62)}A${n(o.ring * 1.2)} ${n(o.ring * 1.2)} 0 0 1 ${n(cx - o.ring * .7)} ${n(cy + o.ring * .72)}Z" fill="#33261f"/>`
      : o.perf ? `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(o.perf + .55)}" fill="#d2d1cc" stroke="#8d897d" stroke-width=".1"/><circle class="perf" cx="${n(cx)}" cy="${n(cy)}" r="${n(o.perf)}" fill="#0a0809"/>` : '';
    return `<g class="plate" data-k="${id}">
      <g class="up">${shadowE(cx + .9, cy + .7, r + 1.3, r + 1.3)}</g>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#ob-plate)"/>
      <g class="cwg" opacity=".4" transform="translate(${n(cx)} ${n(cy)}) rotate(${o.rot || 30}) scale(${n(r * .9 / 100)})"><use href="#ob-cw2"/></g>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .5)}" fill="none" stroke="#fff" stroke-width=".3" opacity=".9"/>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .95)}" fill="none" stroke="#8d897d" stroke-width=".09"/>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .05)}" fill="none" stroke="#55544e" stroke-width=".14"/>
      ${hole}
      <circle class="tint" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#ob-note)"/>
      <g class="finger"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .7)}" fill="url(#ob-note)"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .7)}" fill="url(#ob-fingerShade)"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .7)}" fill="none" stroke="var(--note-edge, #333)" stroke-width=".18"/></g>
      ${o.halfAt ? `<g class="fingerHalf"><circle cx="${n(o.halfAt[0])}" cy="${n(o.halfAt[1])}" r="${n(Math.min(r - .9, 3.6))}" fill="url(#ob-note)"/><circle cx="${n(o.halfAt[0])}" cy="${n(o.halfAt[1])}" r="${n(Math.min(r - .9, 3.6))}" fill="url(#ob-fingerShade)"/><circle cx="${n(o.halfAt[0])}" cy="${n(o.halfAt[1])}" r="${n(Math.min(r - .9, 3.6))}" fill="none" stroke="var(--note-edge, #333)" stroke-width=".18"/></g>` : ''}
    </g>`;
  }
  // A touch piece: polished plating with a thin edge
  let CID = 0;
  function touch(d, o = {}) {
    sil(d);
    const cid = 'ob-tc' + (++CID);
    const rim = o.flat ? `<clipPath id="${cid}"><path d="${d}"/></clipPath><g clip-path="url(#${cid})"><path d="${d}" fill="none" stroke="#55544e" stroke-width="1.1" opacity=".38"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".36" opacity=".8" transform="translate(.16 .2)"/></g>` : '';
    return `<g class="tp"><path d="${d}" transform="translate(.12 .16)" fill="#3f3f3c" opacity=".55"/><path d="${d}" fill="#fff" filter="url(#${o.flat ? 'ob-chromeFlat' : 'ob-chrome'})"/>${rim}
      <path class="tint" d="${d}" fill="url(#ob-note)"/>
      <path d="${d}" fill="none" stroke="url(#ob-edgeG)" stroke-width=".15" opacity=".92" stroke-linejoin="round"/></g>`;
  }

  // ----- the wood -----
  function grainLines(x1, x2, y1, y2, count, seed) {
    const r = rng(seed); let dark = '', light = '';
    for (let i = 0; i < count; i++) {
      const x = x1 + r() * (x2 - x1), a = y1 + r() * (y2 - y1) * .94, len = 2 + r() * r() * 22, b = Math.min(y2, a + len);
      const seg = `M${n(x)} ${n(a)}L${n(x + (r() - .5) * .14)} ${n(b)}`;
      if (r() < .78) dark += seg; else light += seg;
    }
    return `<path d="${dark}" fill="none" stroke="#040303" stroke-width=".12" opacity=".4"/><path d="${light}" fill="none" stroke="#626a78" stroke-width=".08" opacity=".14"/>`;
  }
  // one joint's outline, from the profile (both sides): s0..s1
  function outline(s0, s1) {
    const ss = [s0, ...S.profile.map(p => p[0]).filter(s => s > s0 && s < s1), s1];
    const R = ss.map(s => [S.R(s), s]);
    return 'M' + R.map(p => `${n(p[0])} ${n(p[1])}`).join('L') + 'L' + R.slice().reverse().map(p => `${n(-p[0])} ${n(p[1])}`).join('L') + 'Z';
  }
  function woodPart(id, d, x1, x2, y1, y2, seed, density = 1) {
    const count = Math.round((y2 - y1) * (x2 - x1) * .05 * density);
    return `<clipPath id="ob-clip-${id}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="url(#ob-wood)"/>
      <g clip-path="url(#ob-clip-${id})">
        <rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" filter="url(#ob-grainDark)" opacity=".8"/>
        <rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" filter="url(#ob-grainLight)" opacity=".6"/>
        ${grainLines(x1, x2, y1, y2, count, seed)}
        <path d="${d}" fill="url(#ob-woodSheen)"/></g>`;
  }
  // a plated ring round the tube: turned steps, wrapping round it
  function collar(y0, y1, hw) {
    const sag = .5, h = y1 - y0;
    const band = (a, b, w, fill) => `<path d="M${n(-w)} ${n(a)}Q0 ${n(a + sag * 2)} ${n(w)} ${n(a)}L${n(w)} ${n(b)}Q0 ${n(b + sag * 2)} ${n(-w)} ${n(b)}Z" fill="${fill}"/>`;
    const arc = (y, w) => `M${n(-w)} ${n(y)}Q0 ${n(y + sag * 2)} ${n(w)} ${n(y)}`;
    return band(y0, y1, hw, 'url(#ob-collar)') +
      `<path d="${arc(y0 + .1, hw - .05)}" fill="none" stroke="#fff" stroke-width=".16" opacity=".9"/>` +
      `<path d="${arc(y0 + h * .32, hw)}" fill="none" stroke="#3a3936" stroke-width=".1" opacity=".55"/>` +
      `<path d="${arc(y1 - .08, hw - .05)}" fill="none" stroke="#57534a" stroke-width=".14" opacity=".8"/>` +
      `<path d="${arc(y1 + .3, hw)}" fill="none" stroke="#000" stroke-width=".6" opacity=".5"/>`;
  }
  function woodMarkup() {
    let out = '';
    const J = S.joints;
    out += woodPart('upper', outline(0, J.upper[1]), -15, 15, 0, 239, 22);
    out += woodPart('lower', outline(J.lower[0], J.lower[1]), -14, 14, 238, 476, 33);
    out += woodPart('bell', outline(J.bell[0], 600), -24, 24, 475, 600, 44, .8);
    // the cap: the light across its widest part, the shadow in the groove under it, the bead's glint
    out += `<g clip-path="url(#ob-clip-upper)">
      <path d="M-12.2 9.2Q0 11.6 12.2 9.2L12.4 12.6Q0 15 -12.4 12.6Z" fill="#b9b6c4" opacity=".16" filter="url(#ob-soft)"/>
      <path d="M-10.2 16.6Q0 18.4 10.2 16.6L10.2 18.4Q0 20.2 -10.2 18.4Z" fill="#000" opacity=".6"/>
      <path d="M-10.4 19.5Q0 21.3 10.4 19.5" fill="none" stroke="#8d8798" stroke-width=".28" opacity=".5"/>
      <path d="M-8.2 4.5Q0 5.8 8.2 4.5" fill="none" stroke="#9a94a6" stroke-width=".22" opacity=".45"/></g>`;
    // the bell's two raised bands and the roll of its lip
    out += `<g clip-path="url(#ob-clip-bell)">`;
    for (const [y, w] of [[532.9, 16.4], [536.2, 16.5], [555.5, 16.8], [556.9, 16.8]]) out += `<path d="M${-w} ${y}Q0 ${y + 1.6} ${w} ${y}" fill="none" stroke="#000" stroke-width=".34" opacity=".65"/><path d="M${-w} ${y + .42}Q0 ${y + 2.02} ${w} ${y + .42}" fill="none" stroke="#8d8798" stroke-width=".2" opacity=".42"/>`;
    out += `<path d="M-23.2 586.6Q0 591.6 23.2 586.6L23.2 590Q0 595 -23.2 590Z" fill="#aaa4b8" opacity=".14" filter="url(#ob-soft)"/>
      <path d="M-22.6 595.4Q0 600.2 22.6 595.4" fill="none" stroke="#000" stroke-width=".5" opacity=".6"/>
      <path d="M-20.5 597.6Q0 601.6 20.5 597.6L20 601L-20 601Z" fill="#000" opacity=".45"/></g>`;
    return out;
  }
  function ringsMarkup() { return S.rings.map(([a, b, r]) => collar(a, b, r)).join(''); }

  // ----- the reed: two blades of cane on a staple, the thread that ties them, the cork that goes into the cap -----
  function reedMarkup() {
    const R = S.reed, cane = R.cane;
    const w0 = cane[0][1], rest = cane.slice(1);
    const caneD = `M${n(-w0 + .7)} ${R.tip}L${n(w0 - .7)} ${R.tip}Q${n(w0)} ${R.tip} ${n(w0 + .02)} ${n(R.tip + .9)}L` + rest.map(([s, w]) => `${n(w)} ${n(s)}`).join('L') +
      'L' + rest.slice().reverse().map(([s, w]) => `${n(-w)} ${n(s)}`).join('L') + `L${n(-w0 - .02)} ${n(R.tip + .9)}Q${n(-w0)} ${R.tip} ${n(-w0 + .7)} ${R.tip}Z`;
    const th = R.threadR, thD = 'M' + th.map(([s, w]) => `${n(w)} ${n(s)}`).join('L') + 'L' + th.slice().reverse().map(([s, w]) => `${n(-w)} ${n(s)}`).join('L') + 'Z';
    let wraps = '';
    for (let y = R.thread[0] + .5; y < R.thread[1]; y += .62) wraps += `M-3.4 ${n(y + .35)}L3.4 ${n(y)}`;
    return `<g class="reed">
      <ellipse cx="0" cy=".5" rx="5.2" ry=".9" fill="#030203"/>
      <rect x="${-R.corkR}" y="${R.cork[0]}" width="${2 * R.corkR}" height="${0.9 - R.cork[0]}" fill="url(#ob-cork)"/>
      <path d="M${-R.corkR} ${R.cork[0] + 2.5}h${2 * R.corkR}M${-R.corkR} ${R.cork[0] + 6}h${2 * R.corkR}" stroke="#5e4a30" stroke-width=".1" opacity=".45"/>
      <clipPath id="ob-clip-thread"><path d="${thD}"/></clipPath>
      <path d="${thD}" fill="url(#ob-thread)"/>
      <path d="${wraps}" clip-path="url(#ob-clip-thread)" fill="none" stroke="#5c1212" stroke-width=".13" opacity=".7"/>
      <path d="${caneD}" fill="url(#ob-cane)" stroke="#8f7034" stroke-width=".1"/>
      <clipPath id="ob-clip-cane"><path d="${caneD}"/></clipPath>
      <g clip-path="url(#ob-clip-cane)">
        <rect x="-4" y="${R.tip}" width="8" height="${R.thread[0] - R.tip}" fill="url(#ob-caneTip)"/>
        <path d="M0 ${R.tip + 5}L0 ${R.thread[0]}" stroke="#a98748" stroke-width=".16" opacity=".5"/>
        <path d="M-3 ${R.tip + 9.5}Q0 ${R.tip + 4.5} 3 ${R.tip + 9.5}" fill="none" stroke="#a98748" stroke-width=".14" opacity=".45"/>
        <path d="M-2.9 ${R.thread[0] - 7}Q0 ${R.thread[0] - 11} 2.9 ${R.thread[0] - 7}L2.6 ${R.thread[0]}L-2.6 ${R.thread[0]}Z" fill="#b8924a" opacity=".45"/>
      </g>
      <path d="M${-R.cane[0][1] + .4} ${R.tip + .05}L${R.cane[0][1] - .4} ${R.tip + .05}" stroke="#fff8d8" stroke-width=".18" opacity=".9"/>
    </g>`;
  }

  // ----- the keywork, from the shape file -----
  // Each piece is drawn into a layer (rods under arms under cups under plates under posts under touches), so the
  // crossings come out as in the photograph.
  const LAYERS = 8;
  // (behind: the front's keywork as it shows from the back - only the pieces that stand out past the tube's edge;
  //  the back view draws them mirrored, under its wood)
  function keywork(back, behind) {
    const lay = Array.from({ length: LAYERS }, () => []), put = (i, z, html) => lay[i].push({ z, html });
    const wrapKey = (k, cls, html) => `<g class="${cls}" data-k="${k.id}">${html}</g>`;
    const inBack = s => s > BACK.s0 + 1 && s < BACK.s1 - 1, out = (u, s, m = 0) => inBack(s) && Math.abs(u) + m > S.R(s) - .2;
    // a piece as it lies seen from behind: left and right changed over
    const mir = p => {
      const t = p[0], q = p.slice();
      const mo = o => { if (!o || typeof o !== 'object' || Array.isArray(o)) return o; const r = Object.assign({}, o); if (r.plane) r.plane = [-r.plane[0], r.plane[1]]; if (r.th != null) r.th = -r.th; for (const k2 of ['hole', 'ridge']) if (r[k2]) r[k2] = r[k2].map(e => [-e[0], e[1]]); return r; };
      if (t === 'arm' || t === 'shape') { q[1] = p[1].map(e => [-e[0], e[1]]); const i = t === 'arm' ? 4 : 2; q[i] = mo(p[i]); }
      else if (t === 'cup' || t === 'plate') { q[1] = -p[1]; q[4] = mo(p[4]); }
      else if (t === 'disc') { q[1] = -p[1]; q[5] = mo(p[5]); }
      else if (t === 'ball' || t === 'screw' || t === 'cork') q[1] = -p[1];
      else if (t === 'stub') { q[1] = -p[1]; q[2] = -p[2]; }
      else if (t === 'box') { q[1] = -p[2]; q[2] = -p[1]; }
      return q;
    };
    const sticks = p => {
      const t = p[0];
      if (t === 'arm') return p[1].some(q => out(q[0], q[1], Math.max(p[2], p[3]) / 2));
      if (t === 'shape') return p[1].some(q => out(q[0], q[1]));
      if (t === 'cup' || t === 'plate' || t === 'disc' || t === 'ball' || t === 'screw') return out(p[1], p[2], p[3]);
      if (t === 'cork') return out(p[1], p[2], p[3] / 2);
      if (t === 'stub') return out(p[1], p[3]) || out(p[2], p[3]);
      if (t === 'box') return out(p[1], (p[3] + p[4]) / 2) || out(p[2], (p[3] + p[4]) / 2);
      return false;
    };
    if (back) {
    } else if (behind) {
      for (const [, , u, s0, s1, r] of S.rods) { const a = Math.max(s0, BACK.s0 + 1), b = Math.min(s1, BACK.s1 - 2); if (b > a + 2 && Math.abs(u) + r > S.R((a + b) / 2) + .3) put(1, 0, rodV(-u, r, a, b)); }
      for (const [u, s, r] of S.posts) if (out(u, s, r)) put(5, 0, ball(-u, s, r));
    } else {
      for (const [, , u, s0, s1, r] of S.rods) put(1, S.zOf(u, (s0 + s1) / 2, 3), rodV(u, r, s0, s1));
      for (const [, , s, u0, u1, r] of S.axles) put(1, 20, rodH(s, r, u0, u1));
      for (const [u, s, r] of S.posts) put(5, 0, ball(u, s, r));
    }
    for (const k of S.keys) {
      if (!!k.back !== !!back || k.hidden2d) continue;
      const arms = k.pieces.filter(p => p[0] === 'arm' && (p[4] || {}).only !== '3d').map(p => behind ? mir(p) : p);
      const cls = k.kind === 'fixed' ? 'fix' : 'key';
      for (const p0 of k.pieces) {
        const [t] = p0, po = p0[p0.length - 1];
        if (po && po.only === '3d') continue;
        if (behind && !sticks(p0)) continue;
        const p = behind ? mir(p0) : p0;
        if (t === 'arm') {
          const [, pts, w0, w1, o = {}] = p, mid = pts[Math.floor(pts.length / 2)];
          put(o.plane || o.z != null ? 6 : 2, o.plane ? o.plane[1] : o.z != null ? o.z : S.zOf(mid[0], mid[1], 2.6), wrapKey(k, cls, arm(pts, w0, w1, o)));
        } else if (t === 'cup') {
          const [, u, s, r, o = {}] = p, th = o.th != null ? o.th : Math.asin(Math.max(-1, Math.min(1, u / (S.R(s) + 2)))) * 180 / Math.PI;
          const id = k.kind === 'pad' ? k.id : k.carries || k.id, open = !!S.restOpen[id];
          // the arm that carries it (the nearest arm end), which lies across its back
          let best = null;
          for (const a of arms) for (const e of [a[1][0], a[1][a[1].length - 1]]) { const d = Math.hypot(e[0] - u, e[1] - s); if (d < r * 1.7 && (!best || d < best.d)) best = { d, e, w: Math.min(a[2], a[3]) }; }
          const side = Math.abs(th) > 35, cxS = u + (side ? (th > 0 ? 1 : -1) * 1.0 : 0);
          let html = Math.abs(th) > 80 ? cupEdge(id, u, s, r, th > 0 ? 1 : -1) : side ? cupSide(id, u, s, r, th, open)
            : best ? cupFront(id, u, s, r, Math.atan2(s - best.e[1], u - best.e[0]) * 180 / Math.PI, 'ob-cwA')
            : cupFront(id, u, s, r, (s * 37) % 360, ['ob-cw1', 'ob-cw2', 'ob-cw3'][Math.round(s) % 3]);
          if (best && Math.abs(th) <= 80) html += spine(best.e, cxS, s, Math.min(best.w, r * .62), !!o.over, side ? null : r * .8);
          put(3, S.zOf(u, s, 2), `<g class="${cls}" data-k="${k.id}">${html}</g>`);
        } else if (t === 'plate') {
          const [, u, s, r, o = {}] = p;
          put(4, 0, plate(k.id, u, s, r, Object.assign({ halfAt: k.id === 'L1' ? [u - .1, s + 8.5] : null, rot: 20 + (s * 53) % 70 }, o)));
        } else if (t === 'shape') {
          const [, pts, o = {}] = p;
          let d = smooth(pts, true, .5);
          if (o.hole) {      // a window through it (wound the other way, so every fill leaves it open)
            const area = P => P.reduce((a, q, i) => { const r = P[(i + 1) % P.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0);
            const H = area(o.hole) * area(pts) > 0 ? o.hole.slice().reverse() : o.hole;
            d += 'M' + H.map(q => `${n(q[0])} ${n(q[1])}`).join('L') + 'Z';
          }
          const ridge = o.ridge ? `<path d="M${o.ridge.map(q => `${n(q[0])} ${n(q[1])}`).join('L')}" fill="none" stroke="#4a4944" stroke-width=".42" stroke-linecap="round" opacity=".6"/><path d="M${o.ridge.map(q => `${n(q[0] + .34)} ${n(q[1])}`).join('L')}" fill="none" stroke="#fff" stroke-width=".22" stroke-linecap="round" opacity=".85"/>` : '';
          put(o.plane ? 6 : (o.ledge || o.under) ? 3 : 6, o.plane ? o.plane[1] : 14, wrapKey(k, cls + (o.ledge ? ' ledge' : ''), touch(d, { flat: !!o.ledge || !!o.flat }) + ridge));
        } else if (t === 'disc') {
          const [, u, s, rx, ry, o = {}] = p, d = ellipsePath(u, s, rx, ry);
          const holeD = o.hole ? `<circle cx="${n(u)}" cy="${n(s)}" r="${n(o.hole)}" fill="#1b1a1e" stroke="#55544e" stroke-width=".08"/>` : '';
          put(o.plain ? 3 : 6, o.plane ? o.plane[1] : 14, wrapKey(k, cls, touch(d, { flat: !!o.plain || !!o.flat }) + holeD));
        } else if (t === 'ball') put(5, 1, ball(p[1], p[2], p[3]));
        else if (t === 'screw') put(7, 2, screw(p[1], p[2], p[3], (p0[2] * 71) % 180));
        else if (t === 'cork') put(5, 1.5, cork(p[1], p[2], p[3], p[4]));
        else if (t === 'stub') { const z = (p[5] || {}).z; put(z != null ? 6 : 0, z != null ? z - .2 : 0, wrapKey(k, cls, stub(p[1], p[2], p[3], p[4]))); }
        else if (t === 'box') { const z = (p[5] || {}).z; put(z != null ? 6 : 0, z != null ? z - .1 : 1, wrapKey(k, cls, box(p[1], p[2], p[3], p[4]))); }
      }
    }
    return lay.map(l => l.sort((a, b) => a.z - b.z).map(x => x.html).join('')).join('');
  }

  // ----- the back of the instrument, drawn beside it: the thumb keys and the thumb rest -----
  const BACK = { s0: 98, s1: 282, short: 180 };   // (short: where the close view cuts it, under the thumb octave key)
  function backMarkup() {
    const ss = [BACK.s0, ...S.profile.map(p => p[0]).filter(s => s > BACK.s0 && s < BACK.s1), BACK.s1], R = ss.map(s => [S.R(s), s]);
    const cut = (s, sign) => `Q0 ${n(s + sign * 2.4)}`;
    const d = `M${n(-R[0][0])} ${R[0][1]}${cut(R[0][1], 1)} ${n(R[0][0])} ${R[0][1]}L` + R.slice(1).map(p => `${n(p[0])} ${n(p[1])}`).join('L') +
      `${cut(BACK.s1, 1)} ${n(-R[R.length - 1][0])} ${BACK.s1}L` + R.slice(0, -1).reverse().map(p => `${n(-p[0])} ${n(p[1])}`).join('L') + 'Z';
    const behind = keywork(false, true);
    SIL = [];
    const keys = keywork(true), shadows = SIL; SIL = [];
    const rs = S.R(BACK.short);
    return `<clipPath id="ob-clip-backview"><path class="ob-backclip" d=""/></clipPath>
      <g clip-path="url(#ob-clip-backview)">
      <g class="behind">${behind}</g>
      ${woodPart('back', d, -15, 15, BACK.s0, BACK.s1 + 3, 77)}
      <path d="M${n(-R[0][0])} ${R[0][1]}${cut(R[0][1], 1)} ${n(R[0][0])} ${R[0][1]}" fill="none" stroke="#6d6470" stroke-width=".35"/>
      <g clip-path="url(#ob-clip-back)">${castShadow(shadows)}</g>
      ${S.rings.filter(r => r[0] > BACK.s0 && r[1] < BACK.s1).map(([a, b, r]) => collar(a, b, r)).join('')}
      ${keys}
      </g>`;
  }
  function castShadow(paths) {
    const d = paths.join('');
    return `<g transform="translate(.85 1.1)" filter="url(#ob-shBroad)" opacity=".42"><path d="${d}" fill="#000"/></g><g transform="translate(.95 .5)" filter="url(#ob-shCrisp)" opacity=".62"><path d="${d}" fill="#000"/></g>`;
  }

  // ----- the words beside the keys -----
  const SHORT = {
    OCT2: 'Side octave', L1: 'B', TRD: 'C–D trill', L2: 'A', TRC: 'C♯ trill', L3: 'G', LGs: 'G♯', LEb: 'E♭', LB: 'Low B', LBb: 'Low B♭',
    RGs: 'Side G♯', RA: 'Trill', OCT3: '3rd octave', OCT1: 'Thumb octave', R1: 'F♯', TRD2: 'C–D trill', R2: 'E', FK: 'F', R3: 'D',
    BAN: 'Banana (C)', RC: 'C', RCs: 'C♯', REb: 'E♭', REST: 'Thumb rest',
  };
  function labelsMarkup() {
    return S.keys.filter(k => k.at).map(k => `<g class="lab" data-k="${k.id}" data-fname="${k.finger || ''}" data-kname="${SHORT[k.id] || k.name}" data-side="${k.side}" data-ax="${n(k.at[0])}" data-ay="${n(k.at[1])}">
        <path class="lead" fill="none" stroke="#6b7280"/><circle class="pt" cx="${n(k.at[0])}" cy="${n(k.at[1])}" fill="#6b7280"/><text class="labt"></text></g>`).join('');
  }

  const STYLE = `
    .ob2d .tint { display: none; mix-blend-mode: multiply; pointer-events: none; }
    .ob2d .on > .tint, .ob2d .on .tp > .tint, .ob2d .on .arm > .tint, .ob2d .plate.on > .tint, .ob2d .cup.lit .tint { display: inline; }
    .ob2d .plate > .tint { opacity: .5; }
    .ob2d .arm > .tint { opacity: .8; }
    .ob2d .finger, .ob2d .fingerHalf { display: none; }
    .ob2d .plate.on:not(.half) .finger { display: inline; }
    .ob2d .plate.on.half .fingerHalf { display: inline; }
    .ob2d .plate.on:not(.half) .perf, .ob2d .plate.on .hole { visibility: hidden; }
    .ob2d .plate .up { display: inline; }
    .ob2d .plate.down .up { display: none; }
    .ob2d .cup .up { display: none; }
    .ob2d .cup .down { display: inline; }
    .ob2d .cup.isopen .up { display: inline; }
    .ob2d .cup.isopen .down { display: none; }
    .ob2d .cup.side.isopen .face { transform: translateX(calc(var(--out) * .5px)); }
    .ob2d .cup.edge.isopen .face { transform: translateX(calc(var(--out) * 1.4px)); }
    .ob2d .cup.lit .cwg, .ob2d .plate.on .cwg { opacity: .3; }
    .ob2d .vring { display: none; stroke: var(--note, #2563eb); stroke-width: .5px; }
    .ob2d .cup.vent .vring { display: inline; }
    .ob2d .labels { display: none; font-family: Arial, Helvetica, sans-serif; }
    .ob2d.show-labels .labels { display: inline; }
    .ob2d .lab { display: none; }
    .ob2d .lab.shown { display: inline; }
    .ob2d .labt { fill: #374151; font-weight: 700; }
    .ob2d .lab.down .labt { fill: #111827; }
  `;

  // (a tall window gives the picture a narrow box: there the whole view sits right of the middle, so the back view and
  //  its words fit on the left, and the close view leaves the room on the right that its words need)
  const VIEWS = { whole: [-112, -60, 224, 672], close: [-98, 84, 174, 286], wholeTall: [-186, -60, 306, 672], closeTall: [-70, 84, 150, 286] };
  const BACK_AT = { whole: -125, close: -56.5, tallWhole: -121, tallClose: -50 };
  const LABEL_X = { R: 50, Rtall: 44, L: -41, back: -19.5 };

  function sceneMarkup() {
    CID = 0; SIL = [];
    const front = keywork(false), frontSil = SIL;
    const back = backMarkup();
    return `<style>${STYLE}</style>${defsMarkup()}
      <g class="ob-back" transform="translate(${BACK_AT.whole} 0)">
        <text class="ob-backCap" x="0" y="${BACK.s0 - 4}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" fill="#374151">Back</text>
        ${back}
      </g>
      <g class="ob-body">
        ${reedMarkup()}
        ${woodMarkup()}
        <clipPath id="ob-clip-all"><path d="${outline(0, S.joints.upper[1])}${outline(S.joints.lower[0], S.joints.lower[1])}${outline(S.joints.bell[0], 600)}"/></clipPath>
        <g clip-path="url(#ob-clip-all)">${castShadow(frontSil)}</g>
        ${ringsMarkup()}
        ${front}
      </g>
      <g class="labels">${labelsMarkup()}</g>`;
  }

  function create(svg) {
    svg.classList.add('ob2d');
    svg.innerHTML = sceneMarkup();
    const byKey = {}, cupEls = {}, labEls = [];
    svg.querySelectorAll('[data-k]').forEach(el => { if (!el.classList.contains('lab')) (byKey[el.dataset.k] = byKey[el.dataset.k] || []).push(el); });
    svg.querySelectorAll('.cup[data-cup]').forEach(el => { (cupEls[el.dataset.cup] = cupEls[el.dataset.cup] || []).push(el); });
    svg.querySelectorAll('.lab').forEach(el => labEls.push(el));
    const nf0 = svg.querySelectorAll('.ob-nf0'), nf1 = svg.querySelectorAll('.ob-nf1');
    const backEl = svg.querySelector('.ob-back'), lit = svg.querySelectorAll('.lit');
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
        const pressed = keys.has(id) || (id === 'L1' && L.half) || (id === 'OCT2' && keys.has('OCT2')) || (!!S.restOpen[id] && !L.open[id]);
        byKey[id].forEach(el => {
          el.classList.toggle('on', !!note && pressed);
          if (el.classList.contains('plate')) { el.classList.toggle('down', L.down.has(id)); el.classList.toggle('half', id === 'L1' && L.half); }
        });
      }
      for (const id of Object.keys(cupEls)) {
        const open = !!L.open[id], restOpen = !!S.restOpen[id];
        for (const el of cupEls[id]) {
          el.classList.toggle('isopen', open);
          el.classList.toggle('lit', !!note && restOpen && !open);         // an open pad this fingering closes
          el.classList.toggle('vent', !!note && !restOpen && open);        // a closed pad this fingering opens
        }
      }
      labEls.forEach(el => el.classList.toggle('down', keys.has(el.dataset.k) || (el.dataset.k === 'L1' && L.half)));
    }

    let labelMode = 'keys', viewMode = 'whole', tall = false, closeNow = false, backX = BACK_AT.whole;
    const backClip = svg.querySelector('.ob-backclip');
    let backEnd = BACK.s1;
    function placeBack(mode) {
      closeNow = mode === 'close';
      backX = tall ? (closeNow ? BACK_AT.tallClose : BACK_AT.tallWhole) : (closeNow ? BACK_AT.close : BACK_AT.whole);
      backEl.setAttribute('transform', `translate(${backX} 0)`);
      // close up, the back view ends under the thumb octave key (the words for the right hand's keys need the room below)
      backEnd = closeNow ? BACK.short : BACK.s1 + 4;
      const r = S.R(backEnd) + 12;
      backClip.setAttribute('d', `M${-r} ${BACK.s0 - 6}L${r} ${BACK.s0 - 6}L${r} ${backEnd}Q0 ${backEnd + (closeNow ? 4.5 : 0)} ${-r} ${backEnd}Z`);
    }
    function setLabels(mode) {
      labelMode = mode === 'fingers' || mode === 'names' ? mode : 'keys';
      svg.classList.toggle('show-labels', labelMode !== 'keys');
      labEls.forEach(el => {
        const words = labelMode === 'fingers' ? el.dataset.fname : el.dataset.kname;
        el.querySelector('text').innerHTML = words.replace(/♭/g, '<tspan dx="-.2em">♭</tspan>').replace(/♯/g, '<tspan dx="-.06em">♯</tspan>');
      });
      layoutLabels();
    }
    // Words stay the same size on the screen whatever the view: they spread out along each side of the instrument
    function layoutLabels() {
      const boxR = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      if (!boxR.width || !vb.width) return;
      const pxPerMM = Math.min(boxR.width / vb.width, boxR.height / vb.height);
      const font = 12 / pxPerMM, line1 = font * 1.3;
      const cap = svg.querySelector('.ob-backCap');
      if (cap) { cap.setAttribute('font-size', n(font * .95)); cap.setAttribute('y', n(BACK.s0 - font * .5)); }
      const sides = { R: [], L: [], back: [] };
      labEls.forEach(el => {
        const ay = Number(el.dataset.ay), words = labelMode === 'fingers' ? el.dataset.fname : el.dataset.kname;
        const visible = labelMode !== 'keys' && !!words && ay > vb.y + font && ay < vb.y + vb.height - font && !(el.dataset.side === 'back' && ((tall && closeNow) || ay > backEnd - 2));
        el.classList.toggle('shown', visible);
        if (visible) sides[el.dataset.side].push({ el, ax: Number(el.dataset.ax) + (el.dataset.side === 'back' ? backX : 0), ay });
      });
      const X = { R: tall && closeNow ? LABEL_X.Rtall : LABEL_X.R, L: LABEL_X.L, back: backX + LABEL_X.back };
      Object.keys(sides).forEach(side => {
        const list = sides[side].sort((p, q) => p.ay - q.ay);
        const two = side === 'back' && tall, line = two ? line1 * 2.1 : line1;      // (the back view's words go on two lines in a tall window)
        list.forEach((it, i) => { it.y = i ? Math.max(it.ay, list[i - 1].y + line) : it.ay; });
        // pull a crowded run back up, so no word wanders far below its key
        for (let i = list.length - 2; i >= 0; i--) { const want = (list[i].ay + list[i].y) / 2; list[i].y = Math.min(list[i].y, list[i + 1].y - line, Math.max(want, i ? list[i - 1].y + line : -1e9)); }
        list.forEach((it, i) => { if (i) it.y = Math.max(it.y, list[i - 1].y + line); });
        const limit = vb.y + vb.height - font;
        if (list.length && list[list.length - 1].y > limit) { list[list.length - 1].y = limit; for (let i = list.length - 2; i >= 0; i--) list[i].y = Math.min(list[i].y, list[i + 1].y - line); }
        list.forEach(it => {
          const tx = X[side], sign = side === 'R' ? 1 : -1, t = it.el.querySelector('text');
          t.setAttribute('x', tx); t.setAttribute('y', n(it.y + font * .36 - (two ? font * .55 : 0))); t.setAttribute('font-size', n(font));
          const words = labelMode === 'fingers' ? it.el.dataset.fname : it.el.dataset.kname, cut = two ? words.lastIndexOf(' ') : -1;
          const mark = w => w.replace(/♭/g, '<tspan dx="-.2em">♭</tspan>').replace(/♯/g, '<tspan dx="-.06em">♯</tspan>');
          t.innerHTML = cut > 0 ? `<tspan x="${tx}">${mark(words.slice(0, cut))}</tspan><tspan x="${tx}" dy="1.1em">${mark(words.slice(cut + 1))}</tspan>` : mark(words);
          t.setAttribute('text-anchor', side === 'R' ? 'start' : 'end');
          const lead = it.el.querySelector('.lead');
          lead.setAttribute('d', `M${n(it.ax)} ${it.ay}L${n(tx - sign * font * .35)} ${n(it.y)}`);
          lead.setAttribute('stroke-width', n(.8 / pxPerMM));
          const pt = it.el.querySelector('.pt');
          pt.setAttribute('cx', n(it.ax)); pt.setAttribute('r', n(1.3 / pxPerMM));
        });
      });
    }

    let viewNow = VIEWS.whole.slice(), anim = 0;
    function setView(mode, instant) {
      viewMode = mode === 'close' ? 'close' : 'whole';
      placeBack(viewMode);
      const target = (tall ? VIEWS[viewMode + 'Tall'] : VIEWS[viewMode]) || VIEWS.whole;
      cancelAnimationFrame(anim);
      const done = () => { fitLighting(); };
      if (instant) { viewNow = target.slice(); svg.setAttribute('viewBox', viewNow.join(' ')); done(); return; }
      const from = viewNow.slice(), t0 = performance.now(), dur = 260;
      const step = now => {
        const t = Math.min(1, (now - t0) / dur), e = t * t * (3 - 2 * t);
        viewNow = from.map((v, i) => v + (target[i] - v) * e);
        svg.setAttribute('viewBox', viewNow.map(v => v.toFixed(2)).join(' '));
        if (t < 1) anim = requestAnimationFrame(step); else done();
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
    svg.setAttribute('viewBox', VIEWS.whole.join(' '));
    placeBack('whole');
    requestAnimationFrame(fitLighting);
    setKeys(new Set(), null);

    return { setKeys, setLabels, setView, setTall, fitLighting, get keys() { return current; }, get note() { return currentNote; },
      dispose() { window.removeEventListener('resize', onResize); cancelAnimationFrame(anim); } };
  }

  global.Oboe2D = { create, VIEWS, smooth, armOutline };
})(typeof window !== 'undefined' ? window : globalThis);
