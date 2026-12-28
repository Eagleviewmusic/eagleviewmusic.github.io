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
  const ovalPts = (x, y, rx, ry) => Array.from({ length: 16 }, (_, i) => [x + rx * Math.cos(i * Math.PI / 8), y + ry * Math.sin(i * Math.PI / 8)]);
  const rectPath = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;

  // ----- paint -----
  function stops(list) { return list.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join(''); }
  const lin = (id, x1, y1, x2, y2, list) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(list)}</linearGradient>`;
  const rad = (id, cx, cy, r, list, fx, fy) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx !== undefined ? ` fx="${fx}" fy="${fy}"` : ''}>${stops(list)}</radialGradient>`;
  // The finish (2026-12-28) is painted the way photo A shows it, and so that it reads at the page's own size, about one
  // to two and a half screen pixels to the millimetre: every plated part is nearly WHITE with ONE hard dark reflection
  // (the navy of the room), not a grey blend; a flat piece has a bright rim round a darker window; an arm has a ridge.
  const LINE = '#565a66', EDGE = '#8d909c', NAVY = '#2c3347';
  const ROD = [[0, '#5b5e69'], [.08, '#bcb9b7'], [.2, '#fdfcfa'], [.4, '#f3f0ed'], [.55, '#dbd3cd'], [.645, '#928b8a'], [.7, '#454854'], [.76, '#99928f'], [.86, '#e6e2de'], [.94, '#b3afae'], [1, '#555863']];

  function defsMarkup() {
    return `<defs>
      ${lin('ob-rodV', 0, 0, 1, 0, ROD)}
      ${lin('ob-rodH', 0, 0, 0, 1, ROD)}
      ${lin('ob-wood', 0, 0, 1, 0, [[0, '#07080d'], [.1, '#141724'], [.3, '#1a1d2d'], [.46, '#110f17'], [.58, '#0f0d13'], [.74, '#181b29'], [.9, '#121420'], [1, '#06070b']])}
      ${lin('ob-collar', 0, 0, 1, 0, [[0, '#7c7f89'], [.05, '#d4d4d6'], [.14, '#ffffff'], [.38, '#efeeec'], [.445, '#c9c6c4'], [.46, NAVY], [.5, '#46506d'], [.515, '#e9e8e7'], [.6, '#ffffff'], [.8, '#f3f2f0'], [.92, '#bfbec1'], [1, '#70737d']])}
      ${rad('ob-ballG', .38, .32, .74, [[0, '#ffffff'], [.26, '#f8f6f5'], [.52, '#dfdad6'], [.74, '#b9b2ae'], [.92, '#86858c'], [1, '#5f616c']])}
      ${rad('ob-footG', .45, .4, .62, [[0, '#ffffff'], [.24, '#efedea'], [.4, '#5a5658'], [.5, '#26272e'], [.6, '#cfc7c0'], [.78, '#f5f3f0'], [.9, '#6d6a6d'], [1, '#3a3c46']])}
      ${rad('ob-softSh', .5, .5, .5, [[0, '#000', .8], [.74, '#000', .66], [.9, '#000', .24], [1, '#000', 0]])}
      ${lin('ob-rim', 0, 0, 1, 1, [[0, '#ffffff'], [.55, '#f4f3f1'], [.8, '#d9d8d8'], [1, '#aeafb5']])}
      ${lin('ob-dish', 0, 0, 1, 0, [[0, '#a7a9b2'], [.1, '#c6c7cc'], [.34, '#d6d6d9'], [.52, '#c9c9ce'], [.74, '#dcdcde'], [.93, '#f4f4f3'], [1, '#e4e4e5']])}
      ${lin('ob-dishTop', 0, 0, 0, 1, [[0, '#8b91a3', .85], [.18, '#9298a8', .7], [.4, '#a4a8b5', 0], [1, '#fff', 0]])}
      ${lin('ob-stripe', 0, 0, 0, 1, [[0, '#626a7e'], [.3, NAVY], [.78, '#363e54'], [1, '#6c7488']])}
      ${lin('ob-cupL', 0, 0, 0, 1, [[0, '#f7f7f6'], [.42, '#d9d9db'], [.5, '#b7b8bf'], [.56, '#e3e2e2'], [1, '#c8c7ca']])}
      ${lin('ob-openFace', 0, 0, 1, .35, [[0, '#d9dade'], [.14, '#ffffff'], [.4, '#fbfaf9'], [.66, '#e4e1df'], [.88, '#c6c4c6'], [1, '#aeaeb5']])}
      ${lin('ob-cupWall', 0, 0, 0, 1, [[0, '#8c8f99'], [.07, '#eeeeee'], [.13, '#ffffff'], [.17, '#4a4f60'], [.21, '#c9c9cc'], [.27, '#ffffff'], [.6, '#fbfbfa'], [.77, '#efeeed'], [.81, '#4a4f60'], [.86, '#d5d5d8'], [.94, '#f2f2f1'], [1, '#767984']])}
      ${rad('ob-fingerShade', .5, .46, .56, [[0, '#fff', .2], [.55, '#fff', 0], [.82, '#000', .05], [1, '#000', .4]])}
      ${lin('ob-winR', 0, .2, 1, .55, [[0, '#b3b4bc'], [.16, '#c3c2c7'], [.34, '#dcdadb'], [.52, '#d2cfd1'], [.72, '#b7b4b8'], [.88, '#dcdadb'], [1, '#f2f0ee']])}
      ${lin('ob-crescent', 0, 0, 1, 0, [[0, '#8b8f9d', 0], [.3, '#8b8f9d', .55], [.44, '#6a6f80', .95], [.6, '#4c5163', .95], [.72, '#555a6b', .8], [.82, '#8b8f9d', .25], [1, '#fff', 0]])}
      ${lin('ob-winEdge', 0, 0, 1, 0, [[0, '#63677a', .8], [.35, '#63677a', .6], [.62, '#63677a', 0], [1, '#63677a', 0]])}
      ${lin('ob-winV', 0, 0, .35, 1, [[0, '#aaabb3'], [.12, '#dcdbdd'], [.5, '#d0cccc'], [.8, '#b3afb2'], [1, '#8c8e98']])}
      ${lin('ob-winRound', 0, 0, 1, .25, [[0, '#7b7f8e'], [.2, '#b1b3bc'], [.45, '#d6d6d9'], [.62, '#bdbcc2'], [1, '#8f919c']])}
      ${lin('ob-frame', 0, 0, .9, .5, [[0, '#8f919c'], [.1, '#d3d1d1'], [.26, '#f6f5f3'], [.36, '#dcd8d5'], [.42, '#7a7e8c'], [.47, '#b9b6b8'], [.62, '#efedeb'], [.8, '#d5d1cf'], [1, '#9d9ea6']])}
      ${lin('ob-white', 0, 0, .5, 1, [[0, '#ffffff'], [.5, '#fbfaf9'], [.72, '#e2e0df'], [.88, '#c2bfc0'], [1, '#a5a5ac']])}
      ${lin('ob-dkSide', 0, 0, .3, 1, [[0, '#767986'], [.2, '#a9a4a4'], [.6, '#c9c2be'], [1, '#97959a']])}
      ${lin('ob-ltSide', 0, 0, .3, 1, [[0, '#ffffff'], [.6, '#f7f6f5'], [1, '#d9d8d8']])}
      ${lin('ob-neck', 0, 0, 1, 0, [[0, '#8b8e99', 0], [.5, '#8b8e99', .6], [1, '#7c808d', .9]])}
      ${lin('ob-flat', 0, 0, 1, 0, [[0, '#a4a6ae'], [.12, '#f7f7f6'], [.5, '#ffffff'], [.72, '#d6d3d1'], [.88, '#edecea'], [1, '#85888f']])}
      ${lin('ob-cork', 0, 0, 1, 0, [[0, '#6e4f2c'], [.2, '#ad8654'], [.45, '#cda371'], [.65, '#c09462'], [.88, '#8f6b40'], [1, '#5c4327']])}
      ${lin('ob-caneBark', 0, 0, 1, 0, [[0, '#a97d33'], [.16, '#d3a850'], [.4, '#f0cf83'], [.55, '#e6be69'], [.85, '#bf9140'], [1, '#8d6627']])}
      ${lin('ob-cane', 0, 0, 1, 0, [[0, '#a37f3d'], [.08, '#cfae6c'], [.22, '#ebd5a0'], [.42, '#fbf0cc'], [.6, '#f2dfae'], [.82, '#d8bb7c'], [.94, '#b8944f'], [1, '#94702f']])}
      ${lin('ob-caneTip', 0, 0, 0, 1, [[0, '#fffbe8', .75], [.16, '#fff6d4', .5], [.3, '#fff', 0], [1, '#fff', 0]])}
      ${lin('ob-thread', 0, 0, 1, 0, [[0, '#6a1212'], [.16, '#b02420'], [.36, '#e8574a'], [.48, '#db3f34'], [.8, '#98201c'], [1, '#560f0f']])}
      ${lin('ob-pad', 0, 0, 1, 1, [[0, '#c48b51'], [1, '#8a5a2c']])}
      <linearGradient id="ob-note" x1="0" y1="0" x2="1" y2="0"><stop class="ob-nf0" offset="0" stop-color="#888"/><stop class="ob-nf1" offset="1" stop-color="#888"/></linearGradient>
      <filter id="ob-shCrisp" x="-8%" y="-3%" width="116%" height="106%"><feGaussianBlur stdDeviation=".3"/></filter>
      <filter id="ob-shBroad" x="-8%" y="-3%" width="116%" height="106%"><feGaussianBlur stdDeviation="1"/></filter>
      <filter id="ob-soft" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation=".9"/></filter>
      ${lin('ob-glint', 0, 0, 1, 0, [[0, '#8d94ab', 0], [.12, '#8d94ab', .12], [.25, '#a4abc0', .85], [.33, '#8d94ab', .25], [.5, '#8d94ab', .1], [.68, '#8d94ab', .22], [.77, '#9aa1b7', .7], [.86, '#8d94ab', .12], [1, '#8d94ab', 0]])}
      <filter id="ob-soft2" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation=".7 .55"/></filter>
      <filter id="ob-in" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".38"/></filter>
      ${rad('ob-domeG', .42, .4, .62, [[0, '#ffffff'], [.5, '#f3f2f1'], [.8, '#d5d4d6'], [1, '#b9bac1']])}
      <filter id="ob-soft3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".42"/></filter>
      <filter id="ob-dim" x="-40%" y="-20%" width="180%" height="140%"><feGaussianBlur stdDeviation=".24"/></filter>
      <filter id="ob-st" x="-30%" y="-5%" width="160%" height="110%"><feGaussianBlur stdDeviation=".13"/></filter>
      <filter id="ob-sheen" x="-60%" y="-2%" width="220%" height="104%"><feGaussianBlur stdDeviation=".95 .3"/></filter>
      <filter id="ob-sheenIn" x="-80%" y="-2%" width="260%" height="104%"><feGaussianBlur stdDeviation=".42 .3"/></filter>
      <filter id="ob-grainDark" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="1.5 .035" numOctaves="3" seed="7"/>
        <feColorMatrix values="0 0 0 0 .02  0 0 0 0 .012  0 0 0 0 .014  2.2 0 0 0 -1.02"/>
      </filter>
      <g id="ob-ball">
        <circle r="20" fill="url(#ob-ballG)"/>
        <path d="M17.4 -5.6C19.4 4 13.6 15 3 17.6C-4.6 19.2 -11.6 16.6 -15.4 11.4C-8.6 14.4 -1.4 14 4.6 10.8C11 7.2 15.2 1.4 17.4 -5.6Z" fill="#333744" opacity=".86"/>
        <path d="M-12.6 15C-5 20.4 6.6 20.2 13.4 13.6C7.4 17.4 -5 18.6 -12.6 15Z" fill="#dcd8d4" opacity=".95"/>
        <ellipse cx="-6.4" cy="-7.8" rx="5.2" ry="3.4" fill="#fff" transform="rotate(-34 -6.4 -7.8)"/>
        <circle r="19.6" fill="none" stroke="#5c5f6b" stroke-width=".9"/>
      </g>
      <g id="ob-ball2">
        <circle r="20" fill="url(#ob-ballG)"/>
        <path d="M18.6 1C17.4 11.6 8.6 19 -1.4 18.8C-9.6 18.6 -15.4 13.8 -17.4 7C-11 12.4 -3.4 13.8 4 11.8C10.8 10 15.8 6.4 18.6 1Z" fill="#3a3d49" opacity=".84"/>
        <ellipse cx="1.6" cy="-.6" rx="3" ry="2.5" fill="#8b8a91" opacity=".34"/>
        <ellipse cx="-7" cy="-8.4" rx="4.6" ry="3" fill="#fff" transform="rotate(-34 -7 -8.4)"/>
        <circle r="19.6" fill="none" stroke="#5c5f6b" stroke-width=".9"/>
      </g>
      <g id="ob-foot">
        <ellipse rx="13" ry="20" fill="url(#ob-footG)"/><ellipse cx="4" rx="6.6" ry="13" fill="#34373f" opacity=".5"/><path d="M-9 -9C-11 -3 -11 3 -9 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse rx="12.8" ry="19.6" fill="none" stroke="#3f424d" stroke-width="1"/>
      </g>
    </defs>`;
  }

  // ----- shadows: every part leaves its outline here, and they are drawn once on the wood -----
  let SIL = [];
  const sil = d => { SIL.push(d); return d; };

  // ----- building blocks (millimetres) -----
  const ball = (x, y, r) => { sil(circlePath(x, y, r)); return `<use href="#ob-ball${Math.round(x * 3 + y) % 2 ? '' : '2'}" transform="translate(${n(x)} ${n(y)}) scale(${n(r / 20)})"/>`; };
  // the foot of a post that stands out sideways, seen past its ball: a turned flange, darker, warm with the light off the wood
  const foot = (x, y, r) => { sil(circlePath(x, y, r)); return `<use href="#ob-foot" transform="translate(${n(x)} ${n(y)}) scale(${n(r / 20)})"/>`; };
  const neck = (x0, y0, x1, y1, r) => { const l = Math.hypot(x1 - x0, y1 - y0) || 1, px = -(y1 - y0) / l * r, py = (x1 - x0) / l * r, sg = py > 0 ? 1 : -1; return [[-1, -.5, '#8d8b90'], [-.5, .05, '#f3f1ef'], [.05, .55, '#6a676d'], [.55, 1, '#c9c5c2']].map(([a, b, c]) => `<path d="${poly([[x0 + px * a * sg, y0 + py * a * sg], [x1 + px * a * sg, y1 + py * a * sg], [x1 + px * b * sg, y1 + py * b * sg], [x0 + px * b * sg, y0 + py * b * sg]])}" fill="${c}"/>`).join('') + `<path d="M${n(x0 + px)} ${n(y0 + py)}L${n(x1 + px)} ${n(y1 + py)}M${n(x0 - px)} ${n(y0 - py)}L${n(x1 - px)} ${n(y1 - py)}" stroke="#3f424d" stroke-width=".12"/>`; };
  const rodV = (x, r, y1, y2) => { sil(rectPath(x - r, y1, 2 * r, y2 - y1)); return `<rect x="${n(x - r)}" y="${n(y1)}" width="${n(2 * r)}" height="${n(y2 - y1)}" fill="url(#ob-rodV)"/>`; };
  const rodH = (y, r, x1, x2) => { sil(rectPath(x1, y - r, x2 - x1, 2 * r)); return `<rect x="${n(x1)}" y="${n(y - r)}" width="${n(x2 - x1)}" height="${n(2 * r)}" fill="url(#ob-rodH)"/>`; };
  // a key's own hinge tube on its rod: a little stouter, a dark seam at each end where the next tube begins
  const tube = (x, r, y1, y2) => { sil(rectPath(x - r, y1, 2 * r, y2 - y1)); return `<rect x="${n(x - r)}" y="${n(y1)}" width="${n(2 * r)}" height="${n(y2 - y1)}" fill="url(#ob-rodV)"/><path d="M${n(x - r)} ${n(y1)}h${n(2 * r)}M${n(x - r)} ${n(y2)}h${n(2 * r)}" stroke="#3f424d" stroke-width=".2"/>`; };
  const screw = (x, y, r, a = 35) => {
    sil(circlePath(x, y, r));
    const c = Math.cos(a * Math.PI / 180) * r * .8, s = Math.sin(a * Math.PI / 180) * r * .8;
    return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#efeeed" stroke="${LINE}" stroke-width=".18"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * .74)}" fill="#c9c8cb"/><path d="M${n(x - c)} ${n(y + s)}L${n(x + c)} ${n(y - s)}" stroke="#1c1e27" stroke-width="${n(r * .3)}"/>`;
  };
  const cork = (x, y, w, h) => w > 2.6 && Math.abs(w - h) < .3 ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(w / 2)}" fill="#a9713f" stroke="#5e3f20" stroke-width=".12"/><path d="M${n(x - w * .3)} ${n(y - h * .22)}A${n(w * .36)} ${n(w * .36)} 0 0 1 ${n(x + w * .2)} ${n(y - h * .3)}" fill="none" stroke="#d9a874" stroke-width=".3" stroke-linecap="round"/>` : `<rect x="${n(x - w / 2)}" y="${n(y - h / 2)}" width="${n(w)}" height="${n(h)}" rx=".25" fill="url(#ob-cork)" stroke="#5e4a30" stroke-width=".06"/>`;
  const box = (x0, x1, y0, y1) => { sil(rectPath(x0, y0, x1 - x0, y1 - y0)); return `<rect x="${n(x0)}" y="${n(y0)}" width="${n(x1 - x0)}" height="${n(y1 - y0)}" rx=".25" fill="url(#ob-flat)" stroke="${LINE}" stroke-width=".14"/>`; };
  // a short round-ended stub standing out sideways (a stop, an adjusting screw's barrel)
  const stub = (x0, x1, y, r) => {
    const a = Math.min(x0, x1), b = Math.max(x0, x1), out = x1 > x0 ? 1 : -1, tip = out > 0 ? b : a, c = tip - out * r * .9;
    sil(rectPath(a, y - r, b - a, 2 * r));
    return `<rect x="${n(a)}" y="${n(y - r * .86)}" width="${n(b - a)}" height="${n(1.72 * r)}" rx=".2" fill="url(#ob-rodH)"/><rect x="${n(Math.min(c, tip))}" y="${n(y - r)}" width="${n(r * .9)}" height="${n(2 * r)}" rx="${n(r * .4)}" fill="url(#ob-rodH)" stroke="${LINE}" stroke-width=".14"/><path d="M${n(c)} ${n(y - r)}v${n(2 * r)}" stroke="#3f424d" stroke-width=".18"/>`;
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
    else if (o.corner && P.length > 2) {                  // an elbow: the corner taken off by a short curve
      const Q = [P[0]];
      for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i], c = P[i + 1], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), q = Math.min(o.sq ? .35 : 1.5, la * .45, lc * .45), A = [b[0] + (a[0] - b[0]) / la * q, b[1] + (a[1] - b[1]) / la * q], C = [b[0] + (c[0] - b[0]) / lc * q, b[1] + (c[1] - b[1]) / lc * q]; for (let k = 0; k <= 5; k++) { const t = k / 5, m = 1 - t; Q.push([m * m * A[0] + 2 * m * t * b[0] + t * t * C[0], m * m * A[1] + 2 * m * t * b[1] + t * t * C[1]]); } }
      Q.push(P[P.length - 1]); P = Q;
    }
    // more points along straight runs, so a taper or a point has something to follow
    const D = [P[0]];
    for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), k = Math.max(1, Math.ceil(d / 0.8)); for (let j = 1; j <= k; j++) D.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * j / k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * j / k]); }
    const N = D.length, L = [0]; for (let i = 1; i < N; i++) L[i] = L[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1]);
    const tot = L[N - 1] || 1, tip = o.tip || '', up = [], dn = [];
    for (let i = 0; i < N; i++) {
      const t = L[i] / tot;
      let half = (w0 + (w1 - w0) * (o.flare ? Math.pow(t, 2.6) : o.waist ? Math.pow(Math.min(1, t / o.waist), .7) : t)) / 2;
      if (tip.includes('a')) half *= Math.min(1, L[i] / (.95 * w0 + 0.01));
      if (tip.includes('b')) half *= Math.min(1, (tot - L[i]) / (.95 * w1 + 0.01));
      // the direction here: at a sharp corner, the two runs' own directions joined square (a mitre)
      const a = D[Math.max(0, i - 1)], b = D[Math.min(N - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      let k = 1;
      if (o.corner && i > 0 && i < N - 1 && false) {
        const d1 = [D[i][0] - a[0], D[i][1] - a[1]], d2 = [b[0] - D[i][0], b[1] - D[i][1]], l1 = Math.hypot(d1[0], d1[1]) || 1, l2 = Math.hypot(d2[0], d2[1]) || 1;
        const c = (d1[0] * d2[0] + d1[1] * d2[1]) / (l1 * l2);
        if (c < 0.999) k = 1 / Math.sqrt(Math.max(0.2, (1 + c) / 2));
      }
      up.push([D[i][0] - dy * half * k, D[i][1] + dx * half * k]);
      dn.unshift([D[i][0] + dy * half * k, D[i][1] - dx * half * k]);
    }
    const base = { mid: D, len: tot, up: up.slice(), dn: dn.slice().reverse() };
    if (o.cap === 'round') {
      const M = base.mid.slice(), U = base.up, V = base.dn, end = (i, j) => {
        const c = M[i], dx = c[0] - M[j][0], dy = c[1] - M[j][1], l = Math.hypot(dx, dy) || 1, r = Math.hypot(U[i][0] - c[0], U[i][1] - c[1]), out = [];
        for (let k = 1; k <= 7; k++) { const a = k / 7 * Math.PI / 2, q = [c[0] + dx / l * r * Math.sin(a), c[1] + dy / l * r * Math.sin(a)], h = Math.cos(a); out.push([q, [q[0] + (U[i][0] - c[0]) * h, q[1] + (U[i][1] - c[1]) * h], [q[0] + (V[i][0] - c[0]) * h, q[1] + (V[i][1] - c[1]) * h]]); }
        return out;
      };
      const b = end(M.length - 1, M.length - 2), a = end(0, 1).reverse(), all = a.concat(M.map((m, i) => [m, U[i], V[i]]), b);
      const mid = all.map(q => q[0]), u2 = all.map(q => q[1]), v2 = all.map(q => q[2]);
      return { mid, up: u2, dn: v2, len: tot, d: poly(u2.concat(v2.slice().reverse())) };
    }
    return Object.assign(base, { d: poly(up.concat(dn)) });
  }
  // An arm is a rounded bar of plating: across it, from the side toward the light (up, and to the left) to the side in
  // shade, a bright rim, a white core, a warm mid-tone, one narrow dark line near the far edge and a bright rim again.
  // Which side is which is worked out point by point, so it is right round a bend; the dark line sits a little
  // differently on every arm.
  const BANDS = [[-1, -.76, '#bdbdc2'], [-.76, -.12, '#fcfbf9'], [-.12, .26, '#e6dfd9'], [.26, .44, '#c2b8b2'], [.44, .68, '#3f4454'], [.68, .84, '#a39d9d'], [.84, 1, '#eae7e3']];
  const BANDS2 = [[-1, -.8, '#cfcfd3'], [-.8, .05, '#fbfaf8'], [.05, .44, '#d9d1cb'], [.44, .6, '#5b5f6d'], [.6, .86, '#bab3af'], [.86, 1, '#7d808b']];
  const BANDS3 = [[-1, -.7, '#a3a4ad'], [-.7, -.5, '#4f5565'], [-.5, .15, '#fcfbf9'], [.15, .6, '#e6e0db'], [.6, .8, '#aca4a0'], [.8, 1, '#757883']];
  // (the left little finger's three straps, each its own: a pale face with a dark edge; one with its dark in the middle; one
  // broad dark chrome face)
  const STRAPS = [0, [[-1, -.84, '#bfc0c6'], [-.84, .4, '#f8f6f4'], [.4, .54, '#cfc6c0'], [.54, .84, '#4b5061'], [.84, 1, '#d3d0ce']], [[-1, -.72, '#dad8d8'], [-.72, -.2, '#fbfaf8'], [-.2, .06, '#8d8b92'], [.06, .4, '#434857'], [.4, .84, '#e9e4df'], [.84, 1, '#8b8d97']], [[-1, -.8, '#c5c5ca'], [-.8, -.02, '#faf8f6'], [-.02, .14, '#b9b0ab'], [.14, .72, '#5a5e6c'], [.72, .86, '#8f8787'], [.86, 1, '#efece8']]];
  function arm(pts, w0, w1, o = {}, cls = '') {
    const A = armOutline(pts, w0, w1, o);
    sil(A.d);
    const N = A.mid.length, LIGHT = [-.42, -.91], side = [];
    for (let i = 0; i < N; i++) { const u = A.up[i], m = A.mid[i]; side.push((u[0] - m[0]) * LIGHT[0] + (u[1] - m[1]) * LIGHT[1]); }
    // (one side for the whole arm where it can be: the sum decides, so a bend does not flip the bands half way)
    const lit = side.reduce((a, b) => a + b, 0) >= 0 ? 'up' : 'dn', dk = lit === 'up' ? 'dn' : 'up';
    const hash = Math.abs(Math.round(pts[0][1] * 7 + pts[0][0] * 3)), shift = ((hash % 7) - 3) * .035, B = o.strap ? STRAPS[o.strap] || STRAPS[1] : o.flare ? BANDS : [BANDS, BANDS2, BANDS3, BANDS][hash % 4];
    const at = (i, f) => { const m = A.mid[i], e = A[f < 0 ? lit : dk][i], k = Math.abs(f); return [m[0] + (e[0] - m[0]) * k, m[1] + (e[1] - m[1]) * k]; };
    const idx = Array.from({ length: N }, (_, i) => i), strip = (f0, f1) => poly(idx.map(i => at(i, f0)).concat(idx.slice().reverse().map(i => at(i, f1))));
    const mv = f => Math.abs(f) === 1 ? f : f > .2 && !o.strap ? f + shift : f;
    const bands = B.map(([a, b, c]) => `<path d="${strip(mv(a), mv(b))}" fill="${c}"/>`).join('');
    const neck = o.flare ? (() => {                      // the neck of a plate opens into a darker, flat three-cornered face
      const i0 = Math.round(N * .5), a = [], b = [];
      for (let i = i0; i < N; i++) { a.push(at(i, -.62)); b.unshift(at(i, .62)); }
      return `<path d="${poly(a.concat(b))}" fill="url(#ob-neck)"/>`;
    })() : '';
    return `<g class="arm ${cls}"><path d="${A.d}" transform="translate(.12 .22)" fill="#2b2e37"/><path d="${A.d}" fill="#efedea"/>${bands}${neck}<path d="${A.d}" fill="none" stroke="${EDGE}" stroke-width=".11" stroke-linejoin="round"/><path class="tint" d="${A.d}" fill="url(#ob-note)"/></g>`;
  }

  const shadowE = (cx, cy, rx, ry) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#ob-softSh)"/>`;
  let CID = 0;
  // the one hard reflection every flat face carries: a dark upright stripe with uneven edges (a window bar of the room)
  function stripe(cx, y0, y1, w, seed) {
    const r = rng(seed * 7919 + 13), L = [], R = [], N = 7;
    for (let i = 0; i <= N; i++) { const y = y0 + (y1 - y0) * i / N, j = () => (r() - .5) * w * .3, k = 1 - .3 * Math.sin(Math.PI * Math.min(1, i / N * 1.15)); L.push([cx - w / 2 * k + j(), y]); R.unshift([cx + w / 2 * k + j(), y]); }
    return smooth([[...L[0], 1], ...L.slice(1, -1), [...L[N], 1], [...R[0], 1], ...R.slice(1, -1), [...R[N], 1]], true, .5);
  }
  // A round pad cup seen from the front (a vent on the front of the tube): a flat turned disc, pale on the left, the dark
  // stripe right of its middle; the arm's point lies across it (spine)
  function cupFront(id, cx, cy, r, from) {
    sil(circlePath(cx, cy, r));
    const cid = 'ob-cc' + (++CID), across = !from || Math.abs(from[1] - cy) < Math.abs(from[0] - cx) * .5;
    const l = from ? Math.hypot(cx - from[0], cy - from[1]) || 1 : 1, ux = from ? (cx - from[0]) / l : 0, uy = from ? (cy - from[1]) / l : 1, sd = -uy > 0 ? 1 : -1, sx = -uy * sd, sy = ux * sd;      // (sx, sy: beside the arm, toward the right)
    const beside = poly([[cx - ux * r * 1.1, cy - uy * r * 1.1], [cx + ux * r * .85, cy + uy * r * .85], [cx - ux * r * 1.1 + sx * r * .62, cy - uy * r * 1.1 + sy * r * .62]]);
    return `<g class="cup" data-cup="${id}">
      <g class="up">${shadowE(cx + 1.1, cy + .85, r + 1.8, r + 1.8)}<circle cx="${n(cx + .5)}" cy="${n(cy + .32)}" r="${n(r)}" fill="#a87a48"/><circle cx="${n(cx + .3)}" cy="${n(cy + .2)}" r="${n(r - .05)}" fill="#121115"/></g>
      <g class="down">${shadowE(cx + .5, cy + .5, r + .85, r + .85)}</g>
      <g class="face">
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#ob-rim)"/>
        <clipPath id="${cid}"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .5)}"/></clipPath>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .5)}" fill="url(#ob-dish)"/>
        <g class="cwg" clip-path="url(#${cid})">${across ? `<path d="${stripe(cx + r * .2, cy - r, cy + r, r * .38, Math.round(cy))}" fill="url(#ob-stripe)" opacity=".8" filter="url(#ob-st)"/>` : `<path d="${beside}" fill="#6d7283" opacity=".42" filter="url(#ob-in)"/>`}</g>
        <circle class="tint" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#ob-note)"/>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .05)}" fill="none" stroke="${LINE}" stroke-width=".18"/>
      </g>
      <circle class="vring" cx="${n(cx)}" cy="${n(cy)}" r="${n(r + .75)}" fill="none"/>
    </g>`;
  }
  // A cup round on the tube's shoulder, so seen at an angle: its nearly flat face, the wall on the side toward the middle,
  // and (open) the edge of the pad under that. th: where it sits round the tube
  function cupSide(id, cx, cy, r, th, open) {
    const a = Math.abs(th) * Math.PI / 180, out = th > 0 ? 1 : -1, wall = 2.6 * Math.sin(a), rx = Math.max(0.9, r * Math.cos(a)), ry = r;
    const fx = cx + out * wall / 2, wx = cx - out * wall / 2;                     // the face a little outward, the wall toward the middle
    sil(ellipsePath(cx, cy, rx + wall / 2, ry));
    return `<g class="cup side${open ? ' rest-open' : ''}" data-cup="${id}" style="--out:${out}">
      <g class="up">${shadowE(wx - out * 1.6 + .5, cy + .7, rx + 2.6, ry + 1.4)}
        <ellipse cx="${n(wx - out * .85)}" cy="${n(cy)}" rx="${n(rx * .97)}" ry="${n(ry * .95)}" fill="url(#ob-pad)"/>
        <ellipse cx="${n(wx - out * .5)}" cy="${n(cy)}" rx="${n(rx * .98)}" ry="${n(ry * .98)}" fill="#1b1a1e"/></g>
      <g class="down">${shadowE(wx - out * .7 + .4, cy + .5, rx + 1.4, ry + .8)}</g>
      <g class="face">
        <ellipse cx="${n(wx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#ob-cupWall)" stroke="${LINE}" stroke-width=".14"/>
        <ellipse cx="${n(fx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="#ffffff"/>
        <ellipse cx="${n(fx + out * .1)}" cy="${n(cy)}" rx="${n(rx - .32)}" ry="${n(ry - .42)}" fill="url(#ob-openFace)"/>
        <ellipse class="tint" cx="${n(fx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#ob-note)"/>
        <ellipse cx="${n(fx)}" cy="${n(cy)}" rx="${n(rx - .05)}" ry="${n(ry - .05)}" fill="none" stroke="${LINE}" stroke-width=".16"/>
      </g>
      <ellipse class="vring" cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx + wall / 2 + .75)}" ry="${n(ry + .75)}" fill="none"/>
    </g>`;
  }
  // A cup seen edge-on at the tube's side (the forked-F vent): its shallow dome, its wall, and the pad's edge against the wood
  function cupEdge(id, cx, cy, r, out) {
    const w = 2.9, pad = 1.7, x0 = cx - out * 1.2, in0 = x0 - out * w / 2, out0 = x0 + out * w / 2;          // the cup's wall, outward of the pad
    sil(rectPath(x0 - w / 2, cy - r, w + pad, 2 * r));
    const dome = `M${n(out0)} ${n(cy - r)}C${n(out0 + out * 1.5)} ${n(cy - r * .72)} ${n(out0 + out * 1.7)} ${n(cy + r * .72)} ${n(out0)} ${n(cy + r)}Z`;
    return `<g class="cup edge" data-cup="${id}" style="--out:${out}">
      <rect x="${n(out > 0 ? in0 - pad : in0 - .1)}" y="${n(cy - r * .92)}" width="${pad + .1}" height="${n(r * 1.84)}" rx=".3" fill="url(#ob-pad)"/>
      <g class="face"><path d="${dome}" fill="#c9c9cd" stroke="${LINE}" stroke-width=".18"/><rect x="${n(Math.min(in0, out0))}" y="${n(cy - r)}" width="${n(w)}" height="${n(2 * r)}" rx=".5" fill="url(#ob-cupWall)" stroke="${LINE}" stroke-width=".14"/>
        <path d="M${n(x0 + out * .7)} ${n(cy - r + .3)}V${n(cy + r - .3)}" stroke="#4a4f60" stroke-width=".26" opacity=".8"/>
        <path class="tint" d="${dome}M${n(in0)} ${n(cy - r)}H${n(out0)}V${n(cy + r)}H${n(in0)}Z" fill="url(#ob-note)"/></g>
      <rect class="vring" x="${n(x0 - w / 2 - 1.6)}" y="${n(cy - r - .7)}" width="${n(w + 3.2)}" height="${n(2 * r + 1.4)}" rx="1.4" fill="none"/>
    </g>`;
  }
  // The end of an arm lying on its cup: the arm runs on over the rim and narrows to a point (on the open pads of the lower
  // joint, a fine ridge right to the far rim: over). No line is drawn where it leaves the arm: it is one piece with it
  function spine(from, cx, cy, w, over, reach) {
    const dx = cx - from[0], dy = cy - from[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, px = -uy, py = ux;
    const L = l + (reach != null ? reach : l * .84), P = [], back = .5;
    const hw = t => over ? w * .11 * Math.pow(1 - t, .5) + .1 : w / 2 * Math.pow(1 - t, .85) + .06;
    const up = [], dn = []; for (let i = 0; i <= 18; i++) { const t = i / 18, q = [from[0] + ux * (L * t - back * (1 - t)), from[1] + uy * (L * t - back * (1 - t))]; up.push([q[0] + px * hw(t), q[1] + py * hw(t)]); dn.push([q[0] - px * hw(t), q[1] - py * hw(t)]); }
    const upLit = px * -.42 + py * -.91 > 0, lit = upLit ? up : dn, dk = upLit ? dn : up, mix = (a, b, k) => a.map((p, i) => [p[0] + (b[i][0] - p[0]) * k, p[1] + (b[i][1] - p[1]) * k]);
    const d = poly(up.concat(dn.slice().reverse())), strip = (a, b, c) => `<path d="${poly(mix(lit, dk, a).concat(mix(lit, dk, b).slice().reverse()))}" fill="${c}"/>`;
    return `<g class="arm"><path d="${poly(dk.concat(mix(lit, dk, 1).map((p, i) => [p[0] + .16 + (over ? .1 : 0), p[1] + .26]).reverse()))}" fill="#2e313b" opacity="${over ? .28 : .4}" filter="url(#ob-st)"/><path d="${d}" fill="#fff"/>${strip(.52, .8, '#dcd7d3')}${strip(.8, 1, '#a5a4aa')}<path d="M${lit.map(p => `${n(p[0])} ${n(p[1])}`).join('L')}L${dk.slice().reverse().map(p => `${n(p[0])} ${n(p[1])}`).join('L')}" fill="none" stroke="${EDGE}" stroke-width=".08" opacity=".4"/><path class="tint" d="${d}" fill="url(#ob-note)"/></g>`;
  }
  // A finger plate: a bright turned rim round a dished face, the dark stripe down it, its small hole if it has one; pressed,
  // the finger covers it
  const FACE = { L1: [.02, .3, 'below'], L2: [.24, .34, ''], L3: [.24, .36, ''], R1: [.04, .32, 'T'], R2: [.02, .28, ''], R3: [0, 0, ''] };
  function plate(id, cx, cy, r, o = {}) {
    sil(circlePath(cx, cy, r));
    const cid = 'ob-pc' + (++CID), ri = r - .82, f = FACE[id] || [.1, .3, ''];
    const hole = o.ring
      ? `${[2.55, 1.75].map(k => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(o.ring + k)}" fill="none" stroke="#6d6a6c" stroke-width=".26"/><circle cx="${n(cx + .1)}" cy="${n(cy + .12)}" r="${n(o.ring + k - .3)}" fill="none" stroke="#fff" stroke-width=".3"/>`).join('')}<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(o.ring + .85)}" fill="url(#ob-rim)" stroke="${LINE}" stroke-width=".16"/><circle class="hole" cx="${n(cx)}" cy="${n(cy)}" r="${n(o.ring)}" fill="#07060a"/>`
      : o.perf ? `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(o.perf + .5)}" fill="#e4e3e2" stroke="#7b7e88" stroke-width=".14"/><circle class="perf" cx="${n(cx)}" cy="${n(cy)}" r="${n(o.perf)}" fill="#0a0809"/>` : '';
    const bars = f[1] ? `<path d="${stripe(cx + f[0] * r, f[2] === 'below' ? cy + 1.6 : f[2] === 'T' ? cy - r * .45 : cy - r * .5, cy + r, f[1] * r, Math.round(cy))}" fill="url(#ob-stripe)" opacity=".88" filter="url(#ob-st)"/>` + (f[2] === 'T' ? `<path d="${ellipsePath(cx + .1, cy - r * .5, r * .56, r * .17)}" fill="#4d5874" opacity=".9" filter="url(#ob-in)"/>` : '') : '';
    return `<g class="plate" data-k="${id}">
      <g class="up">${shadowE(cx + .9, cy + .7, r + 1.3, r + 1.3)}</g>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#ob-rim)"/>
      <clipPath id="${cid}"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(ri)}"/></clipPath>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(ri)}" fill="url(#ob-dish)"/>
      <g clip-path="url(#${cid})"><g class="cwg"><rect x="${n(cx - r)}" y="${n(cy - r)}" width="${n(2 * r)}" height="${n(2 * r)}" fill="url(#ob-dishTop)"/>${bars}</g><circle cx="${n(cx - .16)}" cy="${n(cy - .2)}" r="${n(ri)}" fill="none" stroke="#6f7382" stroke-width=".44" opacity=".75"/></g>
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .07)}" fill="none" stroke="${LINE}" stroke-width=".2"/>
      ${hole}
      <circle class="tint" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#ob-note)"/>
      <g class="finger"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .7)}" fill="url(#ob-note)"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .7)}" fill="url(#ob-fingerShade)"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r - .7)}" fill="none" stroke="var(--note-edge, #333)" stroke-width=".18"/></g>
      ${o.halfAt ? `<g class="fingerHalf"><circle cx="${n(o.halfAt[0])}" cy="${n(o.halfAt[1])}" r="${n(Math.min(r - .9, 3.6))}" fill="url(#ob-note)"/><circle cx="${n(o.halfAt[0])}" cy="${n(o.halfAt[1])}" r="${n(Math.min(r - .9, 3.6))}" fill="url(#ob-fingerShade)"/><circle cx="${n(o.halfAt[0])}" cy="${n(o.halfAt[1])}" r="${n(Math.min(r - .9, 3.6))}" fill="none" stroke="var(--note-edge, #333)" stroke-width=".18"/></g>` : ''}
    </g>`;
  }

  // ----- the touches -----
  // an outline as close points (the same curve `smooth` draws)
  function sample(pts, k = 8) {
    const N = pts.length, at = i => pts[(i + N) % N], out = [];
    for (let i = 0; i < N; i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      for (let j = 0; j < k; j++) { const t = j / k, m = 1 - t; out.push([0, 1].map(c => m * m * m * p1[c] + 3 * m * m * t * c1[c] + 3 * m * t * t * c2[c] + t * t * t * p2[c])); }
    }
    return out;
  }
  // the same outline drawn in by d (points that would cross over are left out)
  function inset(P, d) {
    const N = P.length, area = P.reduce((a, q, i) => { const r = P[(i + 1) % N]; return a + q[0] * r[1] - r[0] * q[1]; }, 0), sg = area > 0 ? 1 : -1, out = [];
    for (let i = 0; i < N; i++) {
      const a = P[(i - 1 + N) % N], b = P[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = [P[i][0] - sg * (b[1] - a[1]) / l * d, P[i][1] + sg * (b[0] - a[0]) / l * d];
      let m = 1e9; for (let j = 0; j < N; j++) m = Math.min(m, Math.hypot(P[j][0] - q[0], P[j][1] - q[1]));
      if (m > d * .97) out.push(q);
    }
    return out;
  }
  // the line down the middle of a long touch, tip to tip, and the outline of the half beyond it (side: which way is "beyond")
  function halves(P) {
    let A = P[0], B = P[1], best = 0;
    for (const a of P) for (const b of P) { const d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2; if (d > best) { best = d; A = a; B = b; } }
    const L = Math.sqrt(best), ax = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; let nn = [-ax[1], ax[0]];
    if (nn[0] * -.42 + nn[1] * -.91 > 0) nn = [-nn[0], -nn[1]];           // (nn points away from the light)
    const mid = [], far = [], K = 26;
    for (let i = 0; i <= K; i++) {
      const t = L * i / K; let lo = 1e9, hi = -1e9;
      for (let j = 0; j < P.length; j++) { const p = P[j], q = P[(j + 1) % P.length], a = (p[0] - A[0]) * ax[0] + (p[1] - A[1]) * ax[1] - t, b = (q[0] - A[0]) * ax[0] + (q[1] - A[1]) * ax[1] - t; if (a * b > 0 && i > 0 && i < K) continue; const f = Math.abs(a - b) < 1e-6 ? 0 : Math.max(0, Math.min(1, a / (a - b))), x = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; if (Math.abs((x[0] - A[0]) * ax[0] + (x[1] - A[1]) * ax[1] - t) > .05) continue; const v = (x[0] - A[0]) * nn[0] + (x[1] - A[1]) * nn[1]; lo = Math.min(lo, v); hi = Math.max(hi, v); }
      if (lo > hi) continue;
      const pt = v => [A[0] + ax[0] * t + nn[0] * v, A[1] + ax[1] * t + nn[1] * v];
      mid.push(pt(lo + (hi - lo) * .46)); far.push(pt(hi));
    }
    return { mid, far };
  }
  // How each touch catches the light in photo A: a bright border round a grey window (the spoons under the right little
  // finger), a ridge down the middle (the leaves), nearly white with its lower side in shade (the left little finger's), or
  // a flat plate with a rim and the dark stripe (the thumb's)
  const LOOK = { RC: 'bowl', REb: 'bowl', RCs: 'knob', OCT2: 'tall', FK: 'blade', LGs: 'dish', RGs: 'dish', OCT3: 'ridge', UBACK: 'ridge', UFIX: 'ridge', OCT1: 'flat', R3: 'frame', REST: 'plain', L1: 'ledge', LB: 'dish', LBb: 'dish' };
  function touch(pts, d, o = {}) {
    sil(d);
    const cid = 'ob-tc' + (++CID), look = o.look || 'white', P = sample(pts, 8);
    let xs = P.map(p => p[0]), ys = P.map(p => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    let body = '';
    const clip = html => `<clipPath id="${cid}"><path d="${d}"/></clipPath><g clip-path="url(#${cid})">${html}</g>`;
    if (look === 'bowl') {
      const I = inset(P, .62), w = poly(I), L2 = x1 - x0, H2 = y1 - y0, lo = o.id === 'REb' ? .26 : .16, sh = o.id === 'REb' ? .06 : -.02;
      body = clip(`<clipPath id="${cid}w"><path d="${w}"/></clipPath><g clip-path="url(#${cid}w)"><path d="${w}" fill="url(#ob-winR)"/>
          <path d="M${n(x0 + L2 * .15)} ${n(y0 - 1)}C${n(x0 + L2 * (.08 + sh * .3))} ${n(y0 + H2 * .4)} ${n(x0 + L2 * .11)} ${n(y0 + H2 * .72)} ${n(x0 + L2 * (.29 + sh))} ${n(y1 + 1)}L${n(x0 - 1)} ${n(y1 + 1)}V${n(y0 - 1)}Z" fill="#fdfcfb" filter="url(#ob-soft3)"/>
          <path d="M${n(x0 + L2 * .165)} ${n(y0 - 1)}C${n(x0 + L2 * (.095 + sh * .3))} ${n(y0 + H2 * .4)} ${n(x0 + L2 * .125)} ${n(y0 + H2 * .72)} ${n(x0 + L2 * (.31 + sh))} ${n(y1 + 1)}" fill="none" stroke="#777a88" stroke-width=".7" opacity=".3" filter="url(#ob-soft3)"/>
          <path d="${w}M${n(x0 - 9)} ${n(y0 - 9)}V${n(y1 + 9)}H${n(x1 + 9)}V${n(y0 - 9)}Z" fill-rule="evenodd" transform="translate(${n(-L2 * (.02 + lo * .12))} ${n(-H2 * lo)})" fill="url(#ob-crescent)" filter="url(#ob-soft3)"/></g>
        <path d="${d}" fill="none" stroke="#fff" stroke-width=".5" opacity=".9"/>`);
    } else if (look === 'knob' && o.knob) {
      const [cx, cy, rr] = o.knob;
      body = clip(`<path d="${d}" fill="none" stroke="#8b8e9c" stroke-width="1.1" opacity=".6" filter="url(#ob-in)" transform="translate(-.2 -.4)"/>
        <path d="M${n(cx + rr * .72)} ${n(cy + rr * .74)}C${n(cx + rr * 1.2)} ${n(cy + rr * .52)} ${n(cx + rr * 1.6)} ${n(cy + rr * .7)} ${n(x1)} ${n(y1 - .7)}" fill="none" stroke="#5c6172" stroke-width=".6" opacity=".8" filter="url(#ob-st)"/>
        <circle cx="${n(cx + .1)}" cy="${n(cy)}" r="${n(rr * .74)}" fill="url(#ob-domeG)"/><path d="${stripe(cx + .2, cy - rr * .62, cy + rr * .66, rr * .72, 23)}" fill="#a3a2aa" opacity=".75" filter="url(#ob-dim)"/><path d="M${n(cx - .2)} ${n(cy - 1.5)}H${n(cx + 1.3)}M${n(cx + .62)} ${n(cy - 1.4)}V${n(cy + 1.7)}" stroke="#3a4051" stroke-width=".5" stroke-linecap="round" opacity=".7" filter="url(#ob-dim)"/>
        <path d="M${n(cx + rr * .12)} ${n(cy + rr * .84)}A${n(rr * .85)} ${n(rr * .85)} 0 0 0 ${n(cx + rr * .82)} ${n(cy + rr * .2)}" fill="none" stroke="#7a7e8d" stroke-width=".55" opacity=".7" filter="url(#ob-st)"/>`);
    } else if (look === 'tall') {
      const w = poly(inset(P, .8)), H = halves(P);
      body = clip(`<clipPath id="${cid}w"><path d="${w}"/></clipPath><g clip-path="url(#${cid}w)"><path d="${w}" fill="url(#ob-winV)"/><path d="${poly(H.mid.concat(H.far.slice().reverse()))}" fill="#fff" opacity=".55" filter="url(#ob-in)"/><path d="${w}" transform="translate(-.5 -.2)" fill="none" stroke="#6a6e80" stroke-width=".7" opacity=".55" filter="url(#ob-st)"/></g>`);
    } else if (look === 'blade') {
      const w = poly(inset(P, .72)), W = x1 - x0;
      body = clip(`<clipPath id="${cid}w"><path d="${w}"/></clipPath><g clip-path="url(#${cid}w)"><path d="${w}" fill="url(#ob-dish)"/><path d="${stripe(x0 + W * .55, y0 - 1, y1 + 1, W * .13, 9)}" fill="url(#ob-stripe)" opacity=".85" filter="url(#ob-st)"/><path d="M${n(x0)} ${n(y1 - 1.6)}H${n(x1)}V${n(y1)}H${n(x0)}Z" fill="#8a8d9a" opacity=".55" filter="url(#ob-in)"/></g>`);
    } else if (look === 'ridge') {
      const H = halves(P), c = H.mid.length >> 1, m = H.mid[c], f = H.far[c];
      body = clip(`<linearGradient id="${cid}g" gradientUnits="userSpaceOnUse" x1="${n(m[0])}" y1="${n(m[1])}" x2="${n(f[0])}" y2="${n(f[1])}">${stops([[0, '#6d7080'], [.16, '#8d8d97'], [.5, '#bdb7b4'], [.8, '#dbd6d2'], [1, '#f1efed']])}</linearGradient>
        <path d="${poly(H.mid.concat(H.far.slice().reverse()))}" fill="url(#${cid}g)" filter="url(#ob-st)"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".55" opacity=".8"/>`);
    } else if (look === 'dish') {
      // (the reflection is the rim's own outline moved toward the light and cut out of the dish. Its gradient is written in the
      // moved shape's own space, so it starts .82 of a half-width further on)
      const H = halves(P), c = H.mid.length >> 1, m = H.mid[c], f = H.far[c], w = poly(inset(P, .26)), hx = f[0] - m[0], hy = f[1] - m[1];
      body = clip(`<linearGradient id="${cid}g" gradientUnits="userSpaceOnUse" x1="${n(m[0] + hx * .94)}" y1="${n(m[1] + hy * .94)}" x2="${n(f[0] + hx * .82)}" y2="${n(f[1] + hy * .82)}">${stops(o.id === 'LB' || o.id === 'LBb' ? [[0, '#8f8e98'], [.2, '#aeaaae'], [.6, '#d2ccc9'], [1, '#e9e4e0']] : [[0, '#50535f'], [.16, '#74727c'], [.5, '#a89f9c'], [.82, '#c9beb7'], [1, '#ded5cf']])}</linearGradient>
        <clipPath id="${cid}w"><path d="${w}"/></clipPath><g clip-path="url(#${cid}w)"><path d="${w}M${n(x0 - 9)} ${n(y0 - 9)}V${n(y1 + 9)}H${n(x1 + 9)}V${n(y0 - 9)}Z" fill-rule="evenodd" transform="translate(${n(-hx * .82)} ${n(-hy * .82)})" fill="url(#${cid}g)" filter="url(#ob-dim)"/></g>
        <path d="${d}" fill="none" stroke="#fbf9f7" stroke-width=".5" opacity=".7" filter="url(#ob-st)" transform="translate(-.1 -.16)"/>`);
    } else if (look === 'slate') {
      body = clip(`<path d="${d}" fill="#b3adaa"/><path d="M${n(x0)} ${n(y0)}H${n(x1)}V${n(y0 + 4)}L${n(x0)} ${n(y0 + 8)}Z" fill="#8a8789" opacity=".7" filter="url(#ob-in)"/><path d="M${n(x0 + .3)} ${n(y0)}V${n(y1)}" stroke="#f1eeeb" stroke-width=".5"/>`);
    } else if (look === 'flat') {
      const w = poly(inset(P, 1.15)), W = x1 - x0;
      body = clip(`<path d="${w}" fill="url(#ob-dish)"/><clipPath id="${cid}i"><path d="${w}"/></clipPath><g clip-path="url(#${cid}i)"><path d="${stripe(x0 + W * .24, y0, y1, W * .19, 3)}" fill="url(#ob-stripe)"/></g><path d="${w}" fill="none" stroke="#8b8e9a" stroke-width=".16"/>`);
    } else if (look === 'frame') {
      body = clip(`<path d="${d}" fill="url(#ob-frame)"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".7"/><path d="${d}" fill="none" stroke="#6d717e" stroke-width=".4" opacity=".7" filter="url(#ob-st)" transform="translate(-.22 -.3)"/>`);
    } else if (look === 'strap') {
      body = clip(`<path d="${d}" fill="#d6d2cf"/><path d="M${n(x0)} ${n(y0)}H${n(x1 + 1)}V${n(y0 + 20)}C${n(x1)} ${n(y0 + 26)} ${n(x0 + 2)} ${n(y0 + 28)} ${n(x0)} ${n(y0 + 36)}Z" fill="#f2efec" filter="url(#ob-in)"/><path d="M${n(x0)} ${n(y1 - 38)}C${n(x0 + 3)} ${n(y1 - 41)} ${n(x1 - 2)} ${n(y1 - 41)} ${n(x1)} ${n(y1 - 45)}V${n(y1 - 26)}C${n(x1 - 2)} ${n(y1 - 22)} ${n(x0 + 3)} ${n(y1 - 22)} ${n(x0)} ${n(y1 - 18)}Z" fill="#a39e9f" opacity=".75" filter="url(#ob-in)"/><path d="${d}" fill="none" stroke="#7a7d89" stroke-width="1.3" opacity=".55" filter="url(#ob-in)" transform="translate(-.5 -.2)"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".55" transform="translate(.1 .05)"/>`);
    } else if (look === 'plain') {
      body = clip(`<path d="${d}" fill="url(#ob-openFace)"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".9"/>`);
    } else if (look === 'ledge') {
      const H = y1 - y0;
      body = clip(`<rect x="${n(x0)}" y="${n(y0)}" width="${n(x1 - x0)}" height="${n(H * .5)}" fill="#4d5874" filter="url(#ob-in)"/><path d="M${n(x0)} ${n(y0 + H * .56)}Q${n((x0 + x1) / 2)} ${n(y0 + H * .5)} ${n(x1)} ${n(y0 + H * .56)}V${n(y1)}H${n(x0)}Z" fill="#f6f5f4"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".7"/>`);
    } else {
      body = clip(`<path d="${d}" fill="none" stroke="#77798a" stroke-width="1.7" opacity=".6" filter="url(#ob-in)" transform="translate(-.45 -.6)"/>`);
    }
    return `<g class="tp"><path d="${d}" transform="translate(.14 .2)" fill="#33363f" opacity=".5"/><path d="${d}" fill="url(#${look === 'ridge' || look === 'dish' ? 'ob-ltSide' : look === 'white' ? 'ob-white' : 'ob-rim'})"/>${body}
      <path class="tint" d="${d}" fill="url(#ob-note)"/>
      <path d="${d}" fill="none" stroke="${EDGE}" stroke-width=".15" stroke-linejoin="round"/></g>`;
  }

  // ----- the wood: blackwood is blue-black, lit by a tall soft light on each side, so two pale lines run down it (and out -----
  // along the bell's flare: they are cut from the joint's own outline), with a warm, nearly black middle between them
  function outline(s0, s1) {
    const ss = [s0, ...S.profile.map(p => p[0]).filter(s => s > s0 && s < s1), s1];
    const R = ss.map(s => [S.R(s), s]);
    return 'M' + R.map(p => `${n(p[0])} ${n(p[1])}`).join('L') + (s1 >= 600 ? `Q0 601.7 ${n(-R[R.length - 1][0])} 600` : '') + 'L' + R.slice().reverse().map(p => `${n(-p[0])} ${n(p[1])}`).join('L') + 'Z';
  }
  // a band of the surface between two shares of the radius (-1 = the left edge, 1 = the right)
  function band(s0, s1, f0, f1) {
    const ss = []; for (let s = s0; s < s1; s += (s > 555 || s < 24) ? 1 : 6) ss.push(s); ss.push(s1);
    return poly(ss.map(s => [S.R(s) * f0, s]).concat(ss.slice().reverse().map(s => [S.R(s) * f1, s])));
  }
  function grainLines(x1, x2, y1, y2, count, seed) {
    const r = rng(seed); let dark = '';
    for (let i = 0; i < count; i++) {
      const x = x1 + r() * (x2 - x1), a = y1 + r() * (y2 - y1) * .94, len = 1 + r() * r() * 9, b = Math.min(y2, a + len);
      dark += `M${n(x)} ${n(a)}L${n(x + (r() - .5) * .1)} ${n(b)}`;
    }
    return `<path d="${dark}" fill="none" stroke="#020204" stroke-width=".1" opacity=".3"/>`;
  }
  function woodPart(id, d, s0, s1, seed, density = 1) {
    const w = Math.max(S.R(s0), S.R(s1), S.R((s0 + s1) / 2)) + 1, count = Math.round((s1 - s0) * 2 * w * .012 * density);
    const L = (f0, f1, c, a, f) => `<path d="${band(s0 - .5, Math.min(601.5, s1 + .5), f0, f1)}" fill="${c}" opacity="${a}" filter="url(#${f})"/>`;
    return `<clipPath id="ob-clip-${id}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="#171a29"/>
      <g clip-path="url(#ob-clip-${id})">
        ${L(-1.02, -.88, '#07080e', .8, 'ob-sheen')}${L(.9, 1.02, '#06070c', .85, 'ob-sheen')}
        ${L(-.4, .12, '#090a13', .9, 'ob-sheen')}${L(.06, .42, '#130c11', .78, 'ob-sheen')}
        ${L(-.62, -.38, '#30344a', .8, 'ob-sheen')}${L(-.525, -.43, '#747a90', .72, 'ob-sheenIn')}
        ${L(.45, .68, '#292d40', .8, 'ob-sheen')}${L(.52, .585, '#5f657a', .6, 'ob-sheenIn')}
        <rect x="${n(-w)}" y="${s0}" width="${n(2 * w)}" height="${n(s1 - s0)}" filter="url(#ob-grainDark)" opacity=".42"/>
        ${grainLines(-w, w, s0, s1, count, seed)}</g>`;
  }
  // a plated ring round the tube: two turned bands
  function collar(y0, y1, hw) {
    const h = y1 - y0;
    return `<rect x="${n(-hw)}" y="${n(y0)}" width="${n(2 * hw)}" height="${n(h)}" rx=".22" fill="url(#ob-collar)" stroke="#5a5e69" stroke-width=".12"/>` +
      `<path d="M${n(-hw + .1)} ${n(y0 + .24)}H${n(hw - .1)}" stroke="#fff" stroke-width=".3" opacity=".95"/>` +
      (h > 4 ? `<path d="M${n(-hw)} ${n(y0 + h * .4)}H${n(hw)}" stroke="#54586a" stroke-width=".18" opacity=".7"/><path d="M${n(-hw)} ${n(y0 + h * .4 + .22)}H${n(hw)}" stroke="#fff" stroke-width=".22" opacity=".9"/>` : '') +
      `<path d="M${n(-hw)} ${n(y1 - .2)}H${n(hw)}" stroke="#6d7180" stroke-width=".3" opacity=".6"/>` +
      `<path d="M${n(-hw + .3)} ${n(y1 + .35)}H${n(hw - .3)}" stroke="#000" stroke-width=".6" opacity=".55"/>`;
  }
  // the marks stamped in gold leaf: ours, where the photographed oboe has its maker's
  const GOLD = '#cfa63f';
  function ovalMark(cy, id) {
    return `<g class="stamp" fill="none" stroke="${GOLD}"><ellipse cx="0" cy="${cy}" rx="6.1" ry="3.2" stroke-width=".42"/><ellipse cx="0" cy="${cy}" rx="5.2" ry="2.4" stroke-width=".14" opacity=".8"/>
      <g fill="${GOLD}" stroke="none" font-family="Georgia, 'Times New Roman', serif" font-weight="700" text-anchor="middle"><text x="0" y="${n(cy - .1)}" font-size="1.75" textLength="7" lengthAdjust="spacingAndGlyphs">EAGLE</text><text x="0" y="${n(cy + 1.6)}" font-size="1.75" textLength="5.4" lengthAdjust="spacingAndGlyphs">VIEW</text></g></g>`;
  }
  function bellMark(cy) {
    return `<g class="stamp"><path id="ob-arcT" d="M-7.4 ${n(cy - 4.7)}Q0 ${n(cy - 7.3)} 7.4 ${n(cy - 4.7)}" fill="none"/><path id="ob-arcB" d="M-7 ${n(cy + 6.3)}Q0 ${n(cy + 8.7)} 7 ${n(cy + 6.3)}" fill="none"/>
      <ellipse cx="0" cy="${cy}" rx="9.4" ry="4.5" fill="none" stroke="${GOLD}" stroke-width=".55"/>
      <g fill="${GOLD}" font-family="Georgia, 'Times New Roman', serif" text-anchor="middle"><text font-size="2.7" font-weight="700" textLength="14.6" lengthAdjust="spacingAndGlyphs"><textPath href="#ob-arcT" startOffset="50%">EAGLE VIEW</textPath></text>
      <text x="0" y="${n(cy + 2)}" font-size="6.4" textLength="9">EV</text>
      <text font-size="2.5" font-weight="700" textLength="8.6"><textPath href="#ob-arcB" startOffset="50%">MUSIC</textPath></text></g></g>`;
  }
  function woodMarkup() {
    let out = '';
    const J = S.joints, R = S.R;
    out += woodPart('upper', outline(0, J.upper[1]), 0, J.upper[1], 22);
    out += woodPart('lower', outline(J.lower[0], J.lower[1]), J.lower[0], J.lower[1], 33);
    out += woodPart('bell', outline(J.bell[0], 600), J.bell[0], 600, 44, .8);
    // the cap: the two lights bent round its dome, the hard shadow of its undercut, the bead's glint, the metal of the well
    const glint = (y, w, h, sag = .5) => `<path d="M${n(-w)} ${n(y)}Q0 ${n(y + sag * 2)} ${n(w)} ${n(y)}V${n(y + h)}Q0 ${n(y + h + sag * 2)} ${n(-w)} ${n(y + h)}Z" fill="url(#ob-glint)"/>`;
    const dark = (y, w, h, a, sag = .5) => `<path d="M${n(-w)} ${n(y)}Q0 ${n(y + sag * 2)} ${n(w)} ${n(y)}V${n(y + h)}Q0 ${n(y + h + sag * 2)} ${n(-w)} ${n(y + h)}Z" fill="#020308" opacity="${a}"/>`;
    out += `<g clip-path="url(#ob-clip-upper)">
      <path d="M-9 4.9H9L9 5.7H-9Z" fill="#020308" opacity=".5"/>${glint(5.5, 9.4, .32, .25)}
      <path d="M-11.4 10.2C-7.6 8.9 -3.6 8.7 -.8 9.1C2.6 8.9 7.6 9 11.4 10.2C11.5 10.8 11.5 11.2 11.4 11.7C7.4 12.4 3 12.3 .2 12C-3.6 12.4 -7.8 12.4 -11.5 11.7Z" fill="#5f657c" opacity=".42" filter="url(#ob-soft2)"/>
      <path d="M-9.4 9.8C-7.4 9.1 -5 8.9 -3 9.1L-3.2 11.7C-5.2 12 -7.6 12 -9.6 11.6Z" fill="#8f95ac" opacity=".5" filter="url(#ob-soft3)"/><path d="M5.8 9.5C7.2 9.4 8.6 9.6 9.6 9.9L9.7 11.4C8.6 11.7 7.2 11.8 5.9 11.7Z" fill="#7f859c" opacity=".4" filter="url(#ob-soft3)"/>
      <path d="M-13 14.6H13V17.9H-13Z" fill="#020204" opacity=".72"/>${glint(14.2, 12.8, .3, .2)}${glint(18.75, 11.1, .42, .2)}${dark(20.4, 10.4, .5, .75, .2)}</g>
      <path d="M-4.45 .2Q0 1.35 4.45 .2L3.55 .16Q0 .78 -3.55 .16Z" fill="#efebe5" stroke="#77746e" stroke-width=".08"/>`;
    // the bell's two raised beads, and its lip: a sharp edge, a glow above it that joins the two lights in a U, the roll at the foot
    out += `<g clip-path="url(#ob-clip-bell)">`;
    for (const y of [534, 556]) out += dark(y - 1.9, 19, .7, .5) + glint(y - .75, 18.4, .5) + dark(y + 1.4, 19, .55, .8);
    out += `<path d="M-13.4 574C-12.6 580 -11 582.6 -6 583.4C0 584.2 6 584 9.4 583C12.4 582 13.4 579 13.8 574" fill="none" stroke="#5c637c" stroke-width="1.8" opacity=".38" filter="url(#ob-soft)"/>
      ${dark(584.5, 24.6, .5, .85)}${glint(585, 24.3, .55)}
      <path d="M-24.6 586.4V601H24.6V586.4Z" fill="#090b14" opacity=".3"/>
      <path d="${band(558, 583.4, -.57, -.42)}" fill="#7d849b" opacity=".34" filter="url(#ob-sheen)"/><path d="${band(586.4, 596.6, -.5, -.42)}" fill="#8a91a8" opacity=".55" filter="url(#ob-sheenIn)"/><path d="${band(586.4, 596, .56, .62)}" fill="#767d94" opacity=".45" filter="url(#ob-sheenIn)"/>
      <path d="M-22 597C-12 599.6 12 599.6 22 597L20 601H-20Z" fill="#000" opacity=".55" filter="url(#ob-in)"/></g>`;
    out += ovalMark(42.3) + ovalMark(244.9) + bellMark(545.4);
    return out;
  }
  function ringsMarkup() { return S.rings.map(([a, b, r]) => collar(a, b, r)).join(''); }

  // ----- the reed: two blades of cane on a staple, the thread that ties them, the cork that goes into the cap -----
  function reedMarkup() {
    const R = S.reed, cane = R.cane;
    const w0 = cane[0][1], rest = cane.slice(1);
    const caneD = `M${n(-w0 + .7)} ${R.tip}L${n(w0 - .7)} ${R.tip}Q${n(w0)} ${R.tip} ${n(w0 + .02)} ${n(R.tip + .9)}L` + rest.map(([s, w]) => `${n(w)} ${n(s)}`).join('L') +
      'L' + rest.slice().reverse().map(([s, w]) => `${n(-w)} ${n(s)}`).join('L') + `L${n(-w0 - .02)} ${n(R.tip + .9)}Q${n(-w0)} ${R.tip} ${n(-w0 + .7)} ${R.tip}Z`;
    // the thread: each turn a little barrel, so its edge is ribbed and it shines in a broken line
    const turns = 21, tw = (R.thread[1] - R.thread[0]) / turns, W = s => { const T = R.threadR; for (let i = 1; i < T.length; i++) if (s <= T[i][0]) { const t = (s - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * t; } return T[T.length - 1][1]; };
    let wraps = '', lines = '';
    for (let i = 0; i < turns; i++) { const y = R.thread[0] + i * tw, w = W(y + tw / 2) + .1; wraps += `<rect x="${n(-w)}" y="${n(y)}" width="${n(2 * w)}" height="${n(tw + .05)}" rx="${n(tw * .5)}" fill="url(#ob-thread)"/>`; lines += `M${n(-w + .1)} ${n(y + tw * .98)}L${n(w - .1)} ${n(y + tw * .8)}`; }
    const r = rng(91); let specks = '';
    for (let i = 0; i < 150; i++) { const x = (r() * 2 - 1) * (R.corkR - .36), y = R.cork[0] + .3 + r() * (0 - R.cork[0] - .6), a = .04 + r() * r() * .13; specks += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a * 1.7)}" ry="${n(a)}" fill="${r() < .6 ? '#6b4a26' : '#e6c594'}" opacity="${n(.25 + r() * .4)}"/>`; }
    const bark = R.thread[0] - 6.4;
    // (the knife leaves the bark's edge ragged, a U rather than a drawn V; the fibres are of all lengths and strengths)
    const edgePts = Array.from({ length: 15 }, (_, i) => { const x = -4 + i * 8 / 14; return [x, bark - 1.7 + 2.9 * Math.pow(Math.abs(x) / 3.2, 1.7) + (r() - .5) * .8]; });
    const scrape = 'M' + edgePts.map(p => `${n(p[0])} ${n(p[1])}`).join('L') + `L4 ${R.thread[0] + 1}H-4Z`;
    let fibres = ''; for (let i = 0; i < 44; i++) { const x = (r() * 2 - 1) * 3.1, a = R.tip + 2 + r() * 14, b = Math.min(R.thread[0], a + 3 + r() * 16), k = y => x * (1 - .3 * (y - R.tip) / (R.thread[0] - R.tip)); fibres += `<path d="M${n(k(a))} ${n(a)}L${n(k(b))} ${n(b)}" stroke="${r() < .7 ? '#a57c36' : '#fff6d8'}" stroke-width="${n(.05 + r() * .05)}" opacity="${n(.1 + r() * .22)}"/>`; }
    return `<g class="reed">
      <path d="M-4.45 .25Q0 -.75 4.45 .25Q0 1.3 -4.45 .25Z" fill="#d9d4cc" stroke="#77746e" stroke-width=".08"/><path d="M-3.75 .22Q0 -.42 3.75 .22Q0 .9 -3.75 .22Z" fill="#14100e"/>
      <rect x="${-R.corkR}" y="${R.cork[0]}" width="${2 * R.corkR}" height="${0.6 - R.cork[0]}" rx=".3" fill="url(#ob-cork)"/>${specks}<rect x="${-R.corkR}" y="-1.2" width="${2 * R.corkR}" height="1.9" fill="#2a1b0c" opacity=".42" filter="url(#ob-in)"/>
      <path d="${caneD}" fill="url(#ob-cane)"/>
      <clipPath id="ob-clip-cane"><path d="${caneD}"/></clipPath>
      <g clip-path="url(#ob-clip-cane)">
        <path d="${scrape}" fill="url(#ob-caneBark)" filter="url(#ob-st)"/>
        <path d="M-1.7 ${R.tip + 8}L-1.35 ${n(bark)}M1.7 ${R.tip + 8}L1.35 ${n(bark)}" stroke="#b38f4d" stroke-width=".5" opacity=".34" filter="url(#ob-in)"/>
        <path d="M0 ${R.tip + 7}V${n(bark - 2)}" stroke="#b08b48" stroke-width=".4" opacity=".4" filter="url(#ob-in)"/>
        ${fibres}
        <rect x="-4" y="${R.tip}" width="8" height="${n(R.thread[0] - R.tip)}" fill="url(#ob-caneTip)"/>
        <path d="M-3.4 ${R.tip + 5}Q0 ${R.tip + 2.4} 3.4 ${R.tip + 5}" fill="none" stroke="#c9a865" stroke-width=".5" opacity=".4" filter="url(#ob-st)"/>
      </g>
      <path d="${caneD}" fill="none" stroke="#b8924e" stroke-width=".09" opacity=".8"/>
      ${wraps}<path d="${lines}" stroke="#4a0b0b" stroke-width=".15" opacity=".8"/>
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
      for (const k of S.keys) {                          // (each key's own hinge tube, where its arms meet its rod)
        if (typeof k.axis !== 'string' || k.back || k.hidden2d) continue;
        const R = S.rod(k.axis);
        for (const p of k.pieces) if (p[0] === 'arm') for (const e of [p[1][0], p[1][p[1].length - 1]]) if (Math.abs(e[0] - R.u) < 3.2) { const a = Math.max(R.s0, e[1] - 3.6), b = Math.min(R.s1, e[1] + 3.6); if (b > a + 1) put(1, S.zOf(R.u, e[1], 3) + .2, tube(R.u, R.r + .3, a, b)); }
      }
      for (const [, , s, u0, u1, r] of S.axles) put(1, 20, rodH(s, r, u0, u1));
      // (of two posts side by side at the tube's edge the inner one is what shows of the outer one's foot on the wood: a
      // turned flange, and the dark neck that joins it to its ball)
      // (the turned collar on a rod just short of the ball that carries it, and on each side of a rocker's pin)
      const collarV = (u, s, w) => `<rect x="${n(u - w)}" y="${n(s - .5)}" width="${n(2 * w)}" height="1" rx=".3" fill="url(#ob-rodV)" stroke="#4a4e5b" stroke-width=".13"/>`, collarH = (u, s, w) => `<rect x="${n(u - .5)}" y="${n(s - w)}" width="1" height="${n(2 * w)}" rx=".3" fill="url(#ob-rodH)" stroke="#4a4e5b" stroke-width=".13"/>`;
      for (const [, , ru, s0, s1, rr] of S.rods) for (const [pu, ps, pr] of S.posts) if (Math.abs(pu - ru) < 1.3) { if (Math.abs(ps - s0) < 3) put(1, 30, collarV(ru, ps + pr + .75, rr + .75)); if (Math.abs(ps - s1) < 3) put(1, 30, collarV(ru, ps - pr - .75, rr + .75)); }
      for (const [, , s, u0, u1, rr] of S.axles) for (const [e, sg] of [[u0, 1], [u1, -1]]) { const po = S.posts.find(q => Math.abs(q[0] - e) < 1 && Math.abs(q[1] - s) < 1); if (po) put(1, 30, collarH(e + sg * (po[2] + .7), s, rr + .8)); }
      const outer = ([u, s]) => Math.abs(u) > 6 && S.posts.find(([v, t]) => u * v > 0 && Math.abs(t - s) < 3.2 && Math.abs(v) - Math.abs(u) > 1.6 && Math.abs(v) - Math.abs(u) < 7.5);
      for (const q of S.posts) {
        const [u, s, pr] = q, partner = S.posts.some(p => outer(p) === q), R0 = S.R(s);
        if (!outer(q) && !partner && Math.abs(u) > R0 - 1.8) { const v = Math.sign(u) * (Math.min(Math.abs(u), R0 + 3.4) - 3.9); put(0, 5, foot(v, s, pr * 1.12) + neck(v, s, u, s, pr * .56)); }
      }
      for (const q of S.posts) { const o = outer(q); if (o) put(5, -2, foot(q[0], q[1], q[2] * 1.22) + neck(q[0], q[1], o[0], o[1], q[2] * .62)); put(5, o ? -2 : 0, o ? '' : ball(q[0], q[1], q[2])); }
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
          const overCup = k.pieces.some(q => q[0] === 'cup' && (q[4] || {}).over);
          put(o.plane || o.z != null ? 6 : overCup ? 3 : 2, o.plane ? o.plane[1] : o.z != null ? o.z : overCup ? 40 : S.zOf(mid[0], mid[1], 2.6), wrapKey(k, cls, arm(pts, w0, w1, o)));
        } else if (t === 'cup') {
          const [, u, s, r, o = {}] = p, th = o.th != null ? o.th : Math.asin(Math.max(-1, Math.min(1, u / (S.R(s) + 2)))) * 180 / Math.PI;
          const id = k.kind === 'pad' ? k.id : k.carries || k.id, open = !!S.restOpen[id];
          // the arm that carries it (the nearest arm end), which lies across its back
          let best = null;
          for (const a of arms) for (const e of [a[1][0], a[1][a[1].length - 1]]) { const d = Math.hypot(e[0] - u, e[1] - s); if (d < r * 1.7 && (!best || d < best.d)) best = { d, e, w: Math.min(a[2], a[3]) }; }
          const side = Math.abs(th) > 35, cxS = u + (side ? (th > 0 ? 1 : -1) * 1.0 : 0);
          let html = Math.abs(th) > 80 ? cupEdge(id, u, s, r, th > 0 ? 1 : -1) : side ? cupSide(id, u, s, r, th, open) : cupFront(id, u, s, r, best && best.e);
          if (best && Math.abs(th) <= 80) html += spine(best.e, cxS, s, best.w, !!o.over, side ? r * Math.cos(Math.abs(th) * Math.PI / 180) - .55 : r * .8);
          put(3, S.zOf(u, s, 2), `<g class="${cls}" data-k="${k.id}">${html}</g>`);
        } else if (t === 'plate') {
          const [, u, s, r, o = {}] = p;
          put(4, 0, plate(k.id, u, s, r, Object.assign({ halfAt: k.id === 'L1' ? [u - .1, s + 8.5] : null }, o)));
        } else if (t === 'shape') {
          const [, pts, o = {}] = p;
          if (o.look === 'strap') continue;                 // (drawn first, under the posts: backMarkup)
          let d = smooth(pts, true, .5);
          if (o.hole) {      // a window through it (wound the other way, so every fill leaves it open)
            const area = P => P.reduce((a, q, i) => { const r = P[(i + 1) % P.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0);
            const H = area(o.hole) * area(pts) > 0 ? o.hole.slice().reverse() : o.hole;
            d += smooth(H, true, .5);
          }
          put(o.plane ? 6 : (o.ledge || o.under) ? 3 : 6, o.plane ? o.plane[1] : 14, wrapKey(k, cls + (o.ledge ? ' ledge' : ''), touch(pts, d, { look: o.look || LOOK[k.id], knob: o.knob, id: k.id })));
        } else if (t === 'disc') {
          const [, u, s, rx, ry, o = {}] = p, d = ellipsePath(u, s, rx, ry);
          const holeD = o.hole ? `<circle cx="${n(u)}" cy="${n(s)}" r="${n(o.hole)}" fill="#1b1a1e" stroke="#55544e" stroke-width=".08"/>` : '';
          put(o.plain ? 3 : 6, o.plane ? o.plane[1] : 14, wrapKey(k, cls, k.id === 'RA' ? `<g class="tp">${ball(u, s, rx + .25)}<path class="tint" d="${d}" fill="url(#ob-note)"/></g>` : touch(ovalPts(u, s, rx, ry), d, { look: LOOK[k.id] }) + holeD));
        } else if (t === 'ball') put(5, 1, ball(p[1], p[2], p[3]));
        else if (t === 'screw') put(7, 2, screw(p[1], p[2], p[3], (p0[2] * 71) % 180));
        else if (t === 'cork') put(5, 1.5, cork(p[1], p[2], p[3], p[4]));
        else if (t === 'stub') { const z = (p[5] || {}).z; put(z != null ? 6 : 0, z != null ? z - .2 : 0, wrapKey(k, cls, stub(p[1], p[2], p[3], p[4]))); }
        else if (t === 'box') { const z = (p[5] || {}).z, top = (p[5] || {}).top; put(z != null ? 6 : top ? 4 : 0, z != null ? z + 3 : 1, wrapKey(k, cls, box(p[1], p[2], p[3], p[4]))); }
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
    const behind = keywork(false, true), sp = S.key('UBACK').pieces.find(p => (p[2] || {}).look === 'strap'), strap = sp ? touch(sp[1], smooth(sp[1], true, .5), { look: 'strap' }) : '';
    SIL = [];
    const keys = keywork(true), shadows = SIL; SIL = [];
    const rs = S.R(BACK.short);
    return `<clipPath id="ob-clip-backview"><path class="ob-backclip" d=""/></clipPath>
      <g clip-path="url(#ob-clip-backview)">
      <g class="behind">${strap}${behind}</g>
      ${woodPart('back', d, BACK.s0, BACK.s1 + 3, 77)}
      <path d="M${n(-R[0][0])} ${R[0][1]}${cut(R[0][1], 1)} ${n(R[0][0])} ${R[0][1]}" fill="none" stroke="#6d6470" stroke-width=".35"/>
      <g clip-path="url(#ob-clip-back)">${castShadow(shadows)}</g>
      ${S.rings.filter(r => r[0] > BACK.s0 && r[1] < BACK.s1).map(([a, b, r]) => collar(a, b, r)).join('')}
      ${keys}
      </g>`;
  }
  function castShadow(paths) {
    const d = paths.join('');
    return `<g transform="translate(.85 1.1)" filter="url(#ob-shBroad)" opacity=".3"><path d="${d}" fill="#000"/></g><g transform="translate(.95 .5)" filter="url(#ob-shCrisp)" opacity=".62"><path d="${d}" fill="#000"/></g>`;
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
  const LABEL_X = { R: 50, Rtall: 44, L: -41, back: -24 };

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
      const r = closeNow ? S.R(backEnd) + 12 : 43;       // (whole: room for all of the little fingers' keys that show past the tube)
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
      const font = (tall && pxPerMM < .85 ? 10.4 : 12) / pxPerMM, line1 = font * 1.3;      // (a phone: a little smaller, so the longest words fit beside the oboe)
      const cap = svg.querySelector('.ob-backCap');
      if (cap) { cap.setAttribute('font-size', n(font * .95)); cap.setAttribute('y', n(BACK.s0 - font * .5)); }
      const sides = { R: [], L: [], back: [] };
      labEls.forEach(el => {
        const ay = Number(el.dataset.ay), words = labelMode === 'fingers' ? el.dataset.fname : el.dataset.kname;
        const visible = labelMode !== 'keys' && !!words && ay > vb.y + font && ay < vb.y + vb.height - font && !(el.dataset.side === 'back' && ((tall && closeNow) || ay > backEnd - 2));
        el.classList.toggle('shown', visible);
        if (visible) sides[el.dataset.side].push({ el, ax: Number(el.dataset.ax) + (el.dataset.side === 'back' ? backX : 0), ay });
      });
      const X = { R: tall ? LABEL_X.Rtall : LABEL_X.R, L: LABEL_X.L, back: backX + (tall ? -20.5 : LABEL_X.back) };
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
