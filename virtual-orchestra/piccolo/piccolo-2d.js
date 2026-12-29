/*
 * piccolo-2d.js: the flat drawing of the piccolo, lying with its head at the left and its keys toward you, the way the
 * Virtual Flute lies. The far side is up, the player's side (the rods) is down. The thumb keys are on the back, so that
 * stretch of the back is drawn beside it, under the head joint, turned over so the thumb keys face you.
 *
 * Nothing is placed here: every part comes from piccolo-shape.js (millimetres measured on photographs), so the drawing
 * can be laid over the photograph to check it (virtual-orchestra/_docs/piccolo/tools/overlay.html?drawing=0.5), and the
 * 3D model is built from the same numbers. The shading of the silver and the wood was read off that photograph too.
 *
 * On the page 1 unit = 1 mm: right = x (toward the foot), down = -u (toward the player).
 *
 * Piccolo2D.create(svg, { bare }) draws it once and returns:
 *   setKeys(keys, note)   keys: a Set of the shape file's key ids; note: { color, upperColor, text, edge } or null
 *   setLabels(mode)       'keys' (no words) | 'fingers' | 'names'
 *   viewBox               [x, y, w, h] of the whole picture
 *   (bare: the front alone, no back view and no words: for the overlay and for icons)
 */
(function (global) {
  'use strict';
  const S = global.PiccoloShape, RAD = Math.PI / 180;
  const n = v => Math.round(v * 100) / 100;
  const VIEW = [-51, -25.4, 314.5, 69.6];             // the whole picture
  const BACK = { x0: 86, x1: 181, dx: -119, y: 34.6, cam: -153 };   // the stretch of the back that is shown, where it goes, and the side it is seen from
  let uid = 0;

  // ----- small tools -----
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const P = (x, u) => `${n(x)} ${n(-u)}`;
  const poly = pts => 'M' + pts.map(p => P(p[0], p[1])).join('L') + 'Z';
  // a smooth closed curve through points [x, u]; a third value of 1 is a corner
  function smooth(pts, closed = true) {
    const N = pts.length, at = i => closed ? pts[(i + N) % N] : pts[Math.max(0, Math.min(N - 1, i))];
    let d = 'M' + P(pts[0][0], pts[0][1]);
    for (let i = 0; i < (closed ? N : N - 1); i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t1 = p1[2] ? 0 : 1 / 6, t2 = p2[2] ? 0 : 1 / 6;
      d += `C${P(p1[0] + (p2[0] - p0[0]) * t1, p1[1] + (p2[1] - p0[1]) * t1)} ${P(p2[0] - (p3[0] - p1[0]) * t2, p2[1] - (p3[1] - p1[1]) * t2)} ${P(p2[0], p2[1])}`;
    }
    return d + (closed ? 'Z' : '');
  }
  const circ = (x, u, r) => `M${n(x - r)} ${n(-u)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
  const oval = (x, u, rx, ry) => `M${n(x - rx)} ${n(-u)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`;
  const rect = (x0, x1, u0, u1, extra = '') => `<rect x="${n(Math.min(x0, x1))}" y="${n(-Math.max(u0, u1))}" width="${n(Math.abs(x1 - x0))}" height="${n(Math.abs(u1 - u0))}" ${extra}/>`;

  // ----- paint. Sampled from photo A across each part, from the player's side (offset 0) to the far side (1) -----
  const TUBE = [[0, '#6e7072'], [.025, '#8a8c8e'], [.055, '#c1c3c5'], [.09, '#e1e2e5'], [.15, '#f5f4f8'], [.21, '#f8f9fd'], [.27, '#f1f4f9'], [.32, '#eae8eb'], [.37, '#dcd9d9'], [.41, '#bebab9'], [.435, '#8f8d8c'], [.465, '#454443'], [.485, '#111111'], [.5, '#050505'], [.54, '#060607'], [.558, '#55575a'], [.585, '#737679'], [.61, '#bcc3c9'], [.66, '#bac0c5'], [.7, '#a3a7a9'], [.76, '#9fa1a4'], [.82, '#aaadad'], [.87, '#c8c4c3'], [.905, '#d8d2d0'], [.93, '#c9c3c1'], [.955, '#6b6a66'], [.98, '#55554f'], [1, '#7f817f']];
  const PLATE = [[0, '#5e6162'], [.02, '#b4b5b9'], [.05, '#d6d6da'], [.1, '#eaeaee'], [.17, '#fbfcfc'], [.25, '#f7faff'], [.31, '#f0f0f3'], [.36, '#e8e4e3'], [.4, '#d5d1ce'], [.425, '#b4b2b1'], [.45, '#7b7a79'], [.475, '#1c1c1b'], [.49, '#050709'], [.56, '#040507'], [.575, '#2b2b2a'], [.595, '#787a77'], [.61, '#8e9294'], [.625, '#bfc8cf'], [.665, '#ccd1d9'], [.7, '#bfc4c8'], [.74, '#a7a9ac'], [.8, '#a4a5a7'], [.86, '#b4b4b4'], [.91, '#d6d1d0'], [.945, '#cdc7c5'], [.97, '#918f8d'], [1, '#66645f']];
  const ROD = [[0, '#77757a'], [.045, '#a9a9a9'], [.09, '#e2e1e1'], [.15, '#dcdbdb'], [.19, '#b4b2b3'], [.23, '#c4c3c3'], [.29, '#f7f6f4'], [.42, '#f3f0ed'], [.5, '#e4dfdc'], [.545, '#b3aeab'], [.585, '#55504c'], [.63, '#3a3633'], [.67, '#8b8784'], [.71, '#d9d7d6'], [.77, '#cac9c8'], [.83, '#aaa7a6'], [.89, '#8f8987'], [.95, '#756a64'], [1, '#4d453e']];
  const AXLE = [[0, '#5b524c'], [.05, '#c1b7b0'], [.11, '#8c8380'], [.17, '#a8a1a0'], [.23, '#dcd8d8'], [.31, '#efecec'], [.4, '#dedcd9'], [.455, '#bab6b3'], [.495, '#4b4744'], [.535, '#363636'], [.575, '#949596'], [.62, '#d9dadd'], [.68, '#c2c2c4'], [.735, '#989694'], [.79, '#cfcac7'], [.85, '#8b8784'], [.9, '#a9a6a4'], [.95, '#d4cfcc'], [1, '#6a615c']];
  const FOOT = [[0, '#77736f'], [.035, '#8b8782'], [.08, '#aaa39c'], [.15, '#c6bdb2'], [.2, '#e8e0d5'], [.27, '#f0e8dd'], [.32, '#dad0ca'], [.38, '#c3bbb3'], [.43, '#a89f94'], [.48, '#847b6f'], [.52, '#5a544b'], [.555, '#544f46'], [.59, '#87837d'], [.62, '#aeaba6'], [.68, '#b4b2ad'], [.76, '#999691'], [.84, '#9a9893'], [.9, '#aba59e'], [.94, '#928b83'], [.97, '#55524c'], [1, '#6f6e69']];
  const WOOD = [[-1, '#2f2320'], [-.9, '#4a3a35'], [-.8, '#57453f'], [-.7, '#65524d'], [-.6, '#6d5a56'], [-.5, '#67544f'], [-.4, '#574744'], [-.3, '#473a3a'], [-.2, '#332a2c'], [-.1, '#211b1c'], [0, '#141214'], [.08, '#131214'], [.17, '#1d1a1c'], [.27, '#2a272b'], [.36, '#29272b'], [.46, '#212125'], [.56, '#212024'], [.65, '#2d2627'], [.74, '#403231'], [.83, '#4f3c39'], [.91, '#432f2c'], [.96, '#2c1e1b'], [1, '#1a100e']];
  // a post's ball: grey sky above, ONE thin dark horizon, a bright lower half
  const BALL = [[0, '#6b6764'], [.06, '#97948f'], [.14, '#b9b7b6'], [.24, '#e4e2e0'], [.34, '#f7f5f3'], [.46, '#e3e1de'], [.54, '#c1beba'], [.6, '#8b8782'], [.65, '#6b6762'], [.7, '#97948f'], [.74, '#c3c3c2'], [.78, '#c9c7c4'], [.86, '#a9a5a0'], [.93, '#8b8379'], [1, '#5a5147']];
  const stops = L => L.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('');
  const lin = (id, x1, y1, x2, y2, L) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(L)}</linearGradient>`;
  const up = (id, L) => lin(id, 0, 1, 0, 0, L);        // across the tube, from the player's side up to the far side
  const rad = (id, cx, cy, r, L, fx, fy) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx !== undefined ? ` fx="${fx}" fy="${fy}"` : ''}>${stops(L)}</radialGradient>`;
  // a light that lies across the picture in millimetres, from u0 to u1: every arm that crosses the rods catches it at the same place
  const across = (id, u0, u1, L) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${n(-u0)}" x2="0" y2="${n(-u1)}">${stops(L.map(([u, c, a]) => [n((u - u0) / (u1 - u0)), c, a]))}</linearGradient>`;
  // an arm is a ridged bar: the facet toward the head is lit, the one toward the foot is in shade. [u, colour] over a rod at u -15.6
  const LIT = [[-18.6, '#f8f8f8'], [-17.7, '#e4e6e7'], [-17, '#dbd9d7'], [-16.3, '#cbc9c6'], [-15.7, '#a9a8a6'], [-15.2, '#6b6865'], [-14.8, '#807d7a'], [-14.2, '#b4b2b0'], [-13.2, '#cfcdcb'], [-12.2, '#c6c4c1'], [-11, '#d3d1ce'], [-9, '#e0dedb']];
  const DIM = [[-18.6, '#c5c3c1'], [-17.7, '#a9a7a5'], [-17, '#959290'], [-16.3, '#858280'], [-15.7, '#66625e'], [-15.2, '#3f3b38'], [-14.8, '#4d4843'], [-14.2, '#767069'], [-13.2, '#8b857d'], [-12.2, '#837e77'], [-11, '#a39e98'], [-9, '#cdc9c5']];
  // the finger discs, each with the greys it has in photo A: [lower left, , middle, , upper right]
  const DISCS = { L1: ['#aeabaa', '#c8c4c2', '#e2dedc', '#f3f1f2', '#fafafc'], L2: ['#a6a4a4', '#c3c0bf', '#dfdcdb', '#f2f1f3', '#f9fafd'], R1: ['#a19f9e', '#bebbba', '#dbd7d5', '#efeded', '#f7f6f8'], R2: ['#a19f9f', '#b8b6b5', '#d1cecc', '#e6e3e2', '#f2eff0'], R3: ['#989796', '#aeacab', '#c7c4c2', '#dedad9', '#ebe8e8'] };

  function create(svg, opt = {}) {
    const K = 'pc' + (++uid) + '-', url = id => `url(#${K}${id})`;   // (ids of its own, so two drawings can share a page)
    let html = '';

    const defs = `<defs>
      ${up(K + 'tube', TUBE)}${up(K + 'plate', PLATE)}${up(K + 'rod', ROD)}${up(K + 'axle', AXLE)}${up(K + 'foot', FOOT)}${up(K + 'ball', BALL)}
      ${lin(K + 'ol', .15, 0, .8, 1, [[0, '#cbc8c5', .55], [.38, '#9a9693', .8], [.72, '#5b5652'], [1, '#38322f']])}
      ${rad(K + 'band', .5, .5, .5, [[0, '#0d0b0a', .95], [.45, '#15110f', .8], [.75, '#2a2522', .36], [1, '#2a2522', 0]])}
      ${rad(K + 'ballEdge', .47, .5, .53, [[0, '#2b2624', 0], [.66, '#2b2624', 0], [.86, '#2b2624', .26], [1, '#1f1b19', .72]])}
      ${lin(K + 'post', 0, 0, 1, 0, [[0, '#38312b'], [.12, '#857e76'], [.28, '#dad7d2'], [.42, '#f6f5f3'], [.56, '#cfcbc6'], [.74, '#8d867e'], [.88, '#b3ada6'], [1, '#332c26']])}
      ${lin(K + 'bracket', 0, 0, 1, 0, [[0, '#39322b'], [.14, '#8a8179'], [.32, '#e9e5e0'], [.46, '#c1bab2'], [.66, '#726a61'], [.86, '#ada69d'], [1, '#39322b']])}
      ${lin(K + 'bracketL', 0, 0, 1, 0, [[0, '#57504a'], [.15, '#c9c5c0'], [.38, '#fbfaf9'], [.55, '#d9d6d2'], [.78, '#8f8982'], [1, '#4a433d']])}${lin(K + 'bracketD', 0, 0, 1, 0, [[0, '#3d352e'], [.25, '#a39b92'], [.45, '#d8d3cd'], [.7, '#877e75'], [1, '#332b25']])}
      ${up(K + 'rodw', [[0, '#51473e'], [.1, '#b9b0a6'], [.26, '#efeae4'], [.42, '#fffdfb'], [.53, '#dcd5cd'], [.6, '#857b71'], [.67, '#3a312a'], [.76, '#c0b7ad'], [.88, '#a0978d'], [1, '#463c34']])}${up(K + 'rodw2', [[0, '#3d342c'], [.2, '#9b9085'], [.4, '#d9d1c8'], [.52, '#b3a99e'], [.64, '#40372f'], [.8, '#8f857a'], [1, '#352c25']])}
      ${across(K + 'rib', -9.6, -6, [[-9.6, '#2b241e'], [-9.2, '#6b6259'], [-8.8, '#a39a90'], [-8.4, '#8c8379'], [-7.9, '#aba298'], [-7.4, '#b9b1a8'], [-6.9, '#aaa299'], [-6.4, '#beb7af'], [-6, '#c9c3bc']])}
      ${across(K + 'bronze', -14, -8.4, [[-14, '#5d5247'], [-13.6, '#8d8275'], [-13.2, '#4c4238'], [-12.6, '#2f2721'], [-12.3, '#857a6c'], [-11.95, '#c0b7ab'], [-11.5, '#ebe6df'], [-11.2, '#a2978a'], [-10.95, '#3a3129'], [-10.5, '#2b231d'], [-10.2, '#8a7f72'], [-9.95, '#cdc5ba'], [-9.7, '#8b7f72'], [-9.4, '#3a312a'], [-8.4, '#2a231e']])}
      ${across(K + 'lit', -18.6, -9, LIT)}${across(K + 'dim', -18.6, -9, DIM)}
      ${across(K + 'lit2', -22.6, -9, [[-22.6, '#f8f8f8'], [-21.7, '#dfe1e2'], [-20.6, '#cfd2d4'], [-19.7, '#c6c4c1'], [-19, '#a3a19e'], [-18.4, '#706d6a'], [-17.8, '#bbb9b6'], [-16.6, '#d6d4d1'], [-15.6, '#c4c2bf'], [-14.9, '#989592'], [-13.6, '#c9c7c4'], [-12.2, '#c6c4c1'], [-11, '#d3d1ce'], [-9, '#e0dedb']])}
      ${across(K + 'dim2', -22.6, -9, [[-22.6, '#bbb9b7'], [-21.7, '#9b9896'], [-20.6, '#8a8784'], [-19.7, '#7c7874'], [-19, '#625e59'], [-18.4, '#45403c'], [-17.8, '#79746e'], [-16.6, '#8f8a84'], [-15.6, '#7e7973'], [-14.9, '#5a5550'], [-13.6, '#87817a'], [-12.2, '#837e77'], [-11, '#a39e98'], [-9, '#cdc9c5']])}
      ${across(K + 'lugL', -21.6, -10, [[-21.6, '#fcfbfa'], [-20.4, '#ebe8e5'], [-19.4, '#dbd8d4'], [-18.6, '#8f8a85'], [-18.2, '#c6c2be'], [-17.2, '#f1efec'], [-16, '#d9d5d1'], [-15.1, '#6f6a65'], [-14.6, '#c2beb9'], [-13.4, '#efedea'], [-12, '#d2ceca'], [-10, '#e4e1de']])}
      ${across(K + 'lugR', -21.6, -10, [[-21.6, '#b9b4af'], [-20.4, '#9a948e'], [-19.4, '#857e77'], [-18.6, '#3b342e'], [-18.2, '#6d665e'], [-17.2, '#a19a92'], [-16, '#847c74'], [-15.1, '#2f2924'], [-14.6, '#665f57'], [-13.4, '#968f87'], [-12, '#746d65'], [-10, '#a39c95']])}
      ${lin(K + 'cast', 0, 0, 1, 0, [[0, '#1d1815', .62], [.45, '#1d1815', .36], [1, '#1d1815', 0]])}
      ${lin(K + 'side', 0, 0, 1, 0, [[0, '#4d453d'], [.5, '#7a7066'], [.82, '#958b80'], [1, '#544b42']])}
      ${lin(K + 'wall', 0, 0, 1, 0, [[0, '#4f4b48'], [.1, '#8b8682'], [.24, '#bdb8b4'], [.45, '#a8a39f'], [.62, '#c3beba'], [.8, '#8f8a86'], [.93, '#5f5a57'], [1, '#3f3b38']])}
      ${lin(K + 'faceL', .1, 1, .35, 0, [[0, '#9a9d9e'], [.3, '#b2b5b5'], [.6, '#cccdcc'], [.85, '#dfdfdd'], [1, '#d0cfcd']])}
      ${lin(K + 'face', .1, 1, .4, 0, [[0, '#b9b5b2'], [.3, '#d2cecb'], [.6, '#e8e5e3'], [.85, '#f3f1f0'], [1, '#e6e3e1']])}
      ${Object.entries(DISCS).map(([k, c]) => lin(K + 'disc' + k, .16, .94, .72, .04, [[0, c[0]], [.24, c[1]], [.48, c[2]], [.72, c[3]], [1, c[4]]])).join('')}
      ${lin(K + 'discL3', .44, 1, .56, 0, [[0, '#c9c5c1'], [.07, '#b3afab'], [.16, '#7d7a75'], [.27, '#75787a'], [.42, '#8d8f90'], [.56, '#a5a6a6'], [.7, '#c2c0bf'], [.86, '#d8d3d1'], [1, '#c4bfbd']])}
      ${rad(K + 'glow', .5, .5, .5, [[0, '#fff', .75], [.5, '#fff', .3], [1, '#fff', 0]])}
      ${lin(K + 'spoon', .1, .2, .8, .75, [[0, '#d6dbdf'], [.22, '#b4bbc1'], [.45, '#ccd3db'], [.68, '#c6ccd2'], [.85, '#adafb1'], [1, '#8a8a8a']])}
      ${across(K + 'barL', -13, 8, [[-13, '#c4c8ca'], [-11, '#8e9496'], [-8.6, '#d9dadb'], [-6.6, '#c5cacd'], [-4, '#a7acae'], [-1.6, '#83878a'], [.5, '#777b7c'], [3.5, '#7e8283'], [6, '#a4a9ac'], [8, '#c4cace']])}
      ${across(K + 'barR', -13, 8, [[-13, '#8c8781'], [-11, '#6a655f'], [-8.6, '#bdb7b1'], [-6.6, '#a39d97'], [-4, '#7d776e'], [-1.6, '#6b6965'], [.5, '#696763'], [3.5, '#716f6b'], [6, '#97938d'], [8, '#b5b4b2']])}
      ${across(K + 'base', -2.6, 2.6, [[-2.6, '#8f867e'], [-2.4, '#e9e5e1'], [-2.15, '#b9b1aa'], [-1.9, '#a59d95'], [1.9, '#b9b1aa'], [2.1, '#dcd7d2'], [2.35, '#f3f0ed'], [2.6, '#a59d96']])}
      ${lin(K + 'touch', .3, 0, .55, 1, [[0, '#dfdee0'], [.14, '#eae9ec'], [.45, '#efedee'], [.62, '#e8e6e6'], [.84, '#cbc8c8'], [1, '#9e9b9b']])}
      ${lin(K + 'edge', 0, 0, 1, 0, [[0, '#544b44'], [.15, '#a0978e'], [.36, '#d6cfc7'], [.55, '#a9a198'], [.75, '#c6beb5'], [.9, '#857b72'], [1, '#4b433c']])}
      ${lin(K + 'pad', .3, 0, .75, 1, [[0, '#5b5e61'], [.3, '#74777a'], [.6, '#969898'], [.82, '#c9c9c7'], [1, '#efeeec']])}
      ${lin(K + 'neck', 0, 0, 1, 0, [[0, '#d8d5cd'], [.25, '#8b8a84'], [.55, '#605f5a'], [.78, '#a5a39d'], [1, '#3c3a37']])}
      ${across(K + 'roll', -10, 10, [[-10, '#6b655f'], [-8, '#a29a92'], [-6, '#d8d3cd'], [-4, '#8d857c'], [-2.6, '#4b443e'], [-1.2, '#b9b1a8'], [.4, '#6b635b'], [2, '#a79f97'], [5, '#c4beb8'], [8, '#d8d4d1'], [10, '#b5b0ac']])}
      ${lin(K + 'bandout', 0, 0, 1, 0, [[0, '#050505'], [.6, '#050505'], [.82, '#1a1a1a', .75], [1, '#4a4a49', 0]])}
      ${lin(K + 'hollow', 0, 0, 1, 0, [[0, '#c4c7c8', 0], [.24, '#c4c7c8', .55], [.5, '#a0a2a2', .92], [.76, '#767877', .95], [.92, '#5d5f5e', .95], [1, '#4a4c4b', .95]])}
      ${rad(K + 'dish', .64, .34, .8, [[0, '#f1f0f0'], [.4, '#dedcdb'], [.75, '#c4c1bf'], [1, '#a5a19f']])}
      ${lin(K + 'bstrip', 0, 0, 0, 1, [[0, '#7d746a'], [.18, '#a0978d'], [.4, '#c6bfb7'], [.58, '#b1a99f'], [.8, '#8b8176'], [1, '#5c5248']])}
      ${lin(K + 'pear', .15, .05, .75, 1, [[0, '#ffffff'], [.3, '#f3f2f2'], [.52, '#d1cecd'], [.74, '#96918f'], [.9, '#6b6664'], [1, '#8b8684']])}
      ${lin(K + 'trill', .3, 0, .6, 1, [[0, '#dcd8d4'], [.25, '#efeeee'], [.5, '#f4f4f7'], [.72, '#e2dfdd'], [.9, '#c4c2c2'], [1, '#adaeb0']])}
      ${lin(K + 'cork', 0, 0, 1, 0, [[0, '#40352e'], [.5, '#8d7a6d'], [1, '#40352e']])}${lin(K + 'tside', 0, 0, 1, 0, [[0, '#37322f'], [.55, '#8d8884'], [1, '#d9d6d4']])}${lin(K + 'saddle', 0, 0, 0, 1, [[0, '#f6f3f1'], [.35, '#ddd8d4'], [.7, '#b5aea8'], [1, '#857d76']])}
      ${across(K + 'stemlight', -11.4, 7.5, [[-11.4, '#fff', .5], [-2, '#fff', .55], [3, '#fff', .3], [7.5, '#fff', 0]])}
      ${lin(K + 'cap', 0, 0, 1, 0, [[0, '#4c4843'], [.2, '#8d8a87'], [.45, '#dedbd9'], [.7, '#9a9693'], [1, '#4a4642']])}
      ${lin(K + 'hole', 0, .2, 1, .4, [[0, '#8d8175'], [.3, '#b5a99c'], [.6, '#a3978b'], [1, '#8a7f75']])}
      ${lin(K + 'thumbB', .02, 1, .1, 0, [[0, '#b3b0af'], [.12, '#d3d1d0'], [.3, '#f1f0f0'], [.46, '#fafafa'], [.62, '#e4e2e1'], [.8, '#d3d1d0'], [.94, '#efeeee'], [1, '#c9c7c6']])}
      ${lin(K + 'wing', .05, .3, .95, .55, [[0, '#b9bbbc'], [.25, '#d9d9da'], [.5, '#f0efef'], [.75, '#dedcdb'], [1, '#b5b2b0']])}
      ${lin(K + 'backface', .2, 1, .45, 0, [[0, '#dddad8'], [.22, '#c3bfbd'], [.42, '#a19d9b'], [.58, '#aaa7a6'], [.74, '#cdcbcb'], [.9, '#e6e5e5'], [1, '#f1f0f0']])}
      ${across(K + 'meltG', -13.4, -7.6, [[-13.4, '#fff'], [-11.6, '#cfcfcf'], [-9.6, '#5a5a5a'], [-7.6, '#000']])}<mask id="${K}melt" maskUnits="userSpaceOnUse" x="80" y="6" width="180" height="20"><rect x="80" y="6" width="180" height="20" fill="${url('meltG')}"/></mask>
      <linearGradient id="${K}note" gradientUnits="userSpaceOnUse" x1="104" y1="0" x2="250" y2="0"><stop class="n0" offset="0" stop-color="#888"/><stop class="n1" offset="1" stop-color="#888"/></linearGradient>
      <linearGradient id="${K}noteB" gradientUnits="userSpaceOnUse" x1="${104 + BACK.dx}" y1="0" x2="${250 + BACK.dx}" y2="0"><stop class="n0" offset="0" stop-color="#888"/><stop class="n1" offset="1" stop-color="#888"/></linearGradient>
      <filter id="${K}b0" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".12"/></filter>
      <filter id="${K}bs" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".25"/></filter>
      <filter id="${K}b1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".28"/></filter>
      <filter id="${K}b2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation=".6"/></filter>
      <filter id="${K}bw" x="-2%" y="-8%" width="104%" height="116%"><feGaussianBlur stdDeviation="1.2 .42"/></filter>
      <filter id="${K}grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".014 .62" numOctaves="3" seed="11"/><feColorMatrix values="0 0 0 0 .03  0 0 0 0 .022  0 0 0 0 .026  2.6 0 0 0 -1.05"/><feGaussianBlur stdDeviation=".55 .1"/></filter>
      <filter id="${K}grainL" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".02 .5" numOctaves="3" seed="29"/><feColorMatrix values="0 0 0 0 .62  0 0 0 0 .47  0 0 0 0 .43  2.4 0 0 0 -1.12"/><feGaussianBlur stdDeviation=".6 .1"/></filter>
      <filter id="${K}pore" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".09 2.6" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .02  0 0 0 0 .015  0 0 0 0 .015  4 0 0 0 -2.3"/></filter>
    </defs>`;

    // ----- pieces -----
    const ball = (x, u, r) => `<g transform="translate(${n(x)} ${n(-u)}) scale(${n(r / 10)})"><circle r="10" fill="${url('ball')}"/><ellipse cx="${n(.7 * Math.sin(x * 3.1))}" cy="-2.7" rx="${n(7.9 + .7 * Math.sin(x))}" ry="2" fill="${url('band')}"/><ellipse cx="${n(-2.6 + 1.2 * Math.sin(x * 1.7))}" cy="-6" rx="3" ry="1.5" fill="${url('glow')}"/><ellipse cx="-1.6" cy="3.6" rx="4.4" ry="2.3" fill="${url('glow')}"/><circle r="10" fill="${url('ballEdge')}"/><circle r="9.8" fill="none" stroke="#2f2a27" stroke-width=".55" opacity=".85"/></g>`;
    const tube = (x0, x1, u, r, g = 'rod') => rect(x0, x1, u - r, u + r, `fill="${url(g)}"`);
    const edges = (x0, x1, u, r, w = .1) => `<path d="M${P(x0, u - r)}L${P(x1, u - r)}M${P(x0, u + r)}L${P(x1, u + r)}" stroke="#4b433c" stroke-width="${w}"/>`;
    const seam = (x, u, r) => `<path d="M${P(x, u - r)}L${P(x, u + r)}" stroke="#2b2622" stroke-width=".12" opacity=".45"/>`;
    // the shade a part throws on the rod beside it (toward the foot)
    const cast = (x, u, r, w = .9) => rect(x, x + w, u - r, u + r, `fill="${url('cast')}"`);
    const tint = (d, extra = '') => `<path class="tint" d="${d}" fill="${url('note')}" ${extra}/>`;
    // Two facets that meet in a sharp ridge down the middle: lit toward the head, dark toward the foot
    let fid = 0;
    const facets = (d, x, u0, u1, apex, lit = 'lit', dim = 'dim', reach = 2.7, melt = false) => {
      const id = K + 'f' + (++fid), side = s => `M${P(x + s * reach, u1)}Q${P(x + s * .95, (u1 + apex) / 2 - .4)} ${P(x + .06, apex)}L${P(x + .06, u0 - .2)}L${P(x + s * reach, u0 - .2)}Z`;
      return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"${melt ? ` mask="${url('melt')}"` : ''}><g filter="${url(melt ? 'b1' : 'b0')}"><path d="${side(-1)}" fill="${url(lit)}"/><path d="${side(1)}" fill="${url(dim)}"/></g><path d="M${P(x - (melt ? .16 : -.02), melt ? u1 + .4 : apex)}L${P(x - (melt ? .1 : -.02), u0)}" stroke="#fbfcfc" stroke-width="${melt ? .34 : .17}" opacity="${melt ? .6 : .7}"/></g>`;
    };
    // the same facets once more, faint, laid over a key that has taken a note's colour, so its shape still shows
    const facetsOver = (x, u0, u1, apex) => { const id = K + 'f' + fid; return `<g class="over" clip-path="url(#${id})"><path d="M${P(x + 2.7, u1)}Q${P(x + .95, (u1 + apex) / 2 - .4)} ${P(x + .06, apex)}L${P(x + .06, u0 - .2)}L${P(x + 2.7, u0 - .2)}Z" fill="#000" opacity=".26"/><path d="M${P(x, apex)}L${P(x, u0)}" stroke="#fff" stroke-width=".24" opacity=".65"/></g>`; };
    // a small ridged collar or lug: straight sides, a point at its lower end, and one at the upper if it has one
    const lug = (x, tip, top, w, lit = 'lit', dim = 'dim', point = .7, topPoint = 0) => {
      const d = `M${P(x, tip)}L${P(x - w, tip + point)}L${P(x - w * .94, top - topPoint)}${topPoint ? `L${P(x, top)}` : ''}L${P(x + w * .94, top - topPoint)}L${P(x + w, tip + point)}Z`;
      return facets(d, x, tip, top + 3, top + 3, lit, dim) + `<path d="${d}" fill="none" stroke="${url('ol')}" stroke-width=".13" stroke-linejoin="round"/>`;
    };

    // ----- the silver head joint -----
    function headMarkup() {
      let o = '';
      const x0 = -43, L = S.lip;
      const slices = (a, b, step, g) => { let q = ''; for (let x = a; x < b - 1e-6; x += step) { const e = Math.min(b, x + step), r = (S.R(x + 1e-4) + S.R(e - 1e-4)) / 2; q += rect(x, e + (e < b ? .06 : 0), -r, r, `fill="${url(g)}"`); } return q; };
      // the crown: a low dome, dark round its shoulder, with the black line running into it
      const dd = smooth([[-44.8, 6.1, 1], [-46.2, 5.86], [-47.2, 5.05], [-47.95, 3.6], [-48.35, 1.8], [-48.5, 0], [-48.35, -1.8], [-47.95, -3.6], [-47.2, -5.05], [-46.2, -5.86], [-44.8, -6.1, 1]]);
      o += `<clipPath id="${K}dome"><path d="${dd}"/></clipPath><g clip-path="url(#${K}dome)">${rect(-49, -44.9, -6.2, 6.2, `fill="${url('tube')}"`)}
        <path d="M${P(-49, 6.4)}L${P(-45.2, 6.4)}L${P(-45.2, 5.2)}C${P(-46.6, 4.4)} ${P(-47.3, 2.4)} ${P(-47.5, 0)}C${P(-47.3, -2.4)} ${P(-46.6, -4.4)} ${P(-45.2, -5.4)}L${P(-45.2, -6.4)}L${P(-49, -6.4)}Z" fill="#3f4245" opacity=".62" filter="${url('b1')}"/>
        <path d="M${P(-45.2, 5.2)}C${P(-46.4, 4.2)} ${P(-46.9, 2.6)} ${P(-47, .9)}L${P(-45.2, .8)}Z" fill="#83888b" opacity=".75" filter="${url('b1')}"/>
        <path d="M${P(-48.1, 3.4)}Q${P(-48.45, 0)} ${P(-48.1, -3.6)}" stroke="#eef0f2" stroke-width=".34" fill="none" opacity=".9" filter="${url('b0')}"/>
        <path d="M${P(-48, .55)}L${P(-45.2, .75)}L${P(-45.2, -.2)}L${P(-48, .1)}Z" fill="#060606"/></g><path d="${dd}" fill="none" stroke="#3b3d3f" stroke-width=".17"/>`;
      // its bead: a rounded roll, fine knurling round the middle of it
      const bd = smooth([[-45.0, 5.7, 1], [-44.8, 6.35], [-44.3, 6.75], [-43.65, 6.85], [-43.15, 6.6], [-42.98, 6.05, 1], [-42.98, -6.05, 1], [-43.15, -6.6], [-43.65, -6.85], [-44.3, -6.75], [-44.8, -6.35], [-45.0, -5.7, 1]]);
      let k1 = '', k2 = ''; for (let i = -36; i <= 36; i++) { const f = Math.sin(i / 36 * Math.PI / 2 * .985), f2 = Math.sin((i + .62) / 36 * Math.PI / 2 * .985); k1 += `M${P(-44.75, f * 6.4)}L${P(-43.85, f2 * 6.7)}`; k2 += `M${P(-44.75, f * 6.4 + .09)}L${P(-43.85, f2 * 6.7 + .09)}`; }
      o += `<clipPath id="${K}bead"><path d="${bd}"/></clipPath><path d="${bd}" fill="${url('tube')}"/><g clip-path="url(#${K}bead)">${rect(-44.8, -43.8, -7, 7, 'fill="#a3a19d" opacity=".66"')}<path d="${k1}" stroke="#4a4744" stroke-width=".11" opacity=".9"/><path d="${k2}" stroke="#fff" stroke-width=".08" opacity=".8"/>${rect(-45.6, -42.8, 5.4, 7, 'fill="#4d4b49" opacity=".35"')}<path d="M${P(-43.8, 7)}L${P(-43.8, -7)}" stroke="#4b4947" stroke-width=".13"/><path d="M${P(-43.45, 7)}L${P(-43.45, -7)}" stroke="#fff" stroke-width=".26" opacity=".6"/><path d="M${P(-43.05, 7)}L${P(-43.05, -7)}" stroke="#3a3837" stroke-width=".22" opacity=".85"/></g><path d="${bd}" fill="none" stroke="#454341" stroke-width=".14"/>`;
      // the tube, the shoulder and the socket
      o += tube(x0, 45.86, 0, 5.95, 'tube') + tube(53.2, 69.95, 0, 7.95, 'tube');
      o += `<path d="M${P(45.84, -6.15)}L${P(45.84, 6.15)}" stroke="#4d4f51" stroke-width=".16"/><path d="M${P(46.05, -6.1)}L${P(46.05, 6.1)}" stroke="#fff" stroke-width=".2" opacity=".55"/>`;
      // the shoulder turns away from the light: the black line runs out in a point, a grey hollow sweeps up either side of it
      const sh = [[45.9, 6.1]]; for (let x = 46.4; x <= 53.1; x += .5) sh.push([x, S.R(x)]); const shd = 'M' + sh.map(p => P(p[0], p[1])).join('L') + 'L' + sh.slice().reverse().map(p => P(p[0], -p[1])).join('L') + 'Z';
      o += `<clipPath id="${K}shc"><path d="${shd}"/></clipPath><g clip-path="url(#${K}shc)">
        ${(() => { let q = ''; for (let x = 45.86; x < 53.2; x += .2) { const r = Math.max(S.R(x), S.R(Math.min(53.19, x + .2))) + .05; q += rect(x, x + .27, -r, r, `fill="${url('tube')}"`); } return q; })()}
        <path d="M${P(49.6, 8.4)}C${P(50.5, 5.4)} ${P(50.6, 3)} ${P(50.5, .4)}C${P(50.6, -3)} ${P(50.5, -5.4)} ${P(49.8, -8.4)}L${P(53.4, -8.4)}L${P(53.4, 8.4)}Z" fill="${url('hollow')}" filter="${url('b0')}"/><path d="M${P(50.0, 7.6)}C${P(51.6, 5.2)} ${P(52.2, 2.6)} ${P(51.2, .35)}C${P(52.2, -2.4)} ${P(51.6, -5.2)} ${P(50.2, -7.6)}" fill="none" stroke="#3d3f3f" stroke-width=".85" opacity=".62" filter="${url('b1')}"/>
        <path d="M${P(45.9, .8)}L${P(51.9, .78)}L${P(51.9, -.14)}L${P(45.9, -.15)}Z" fill="${url('bandout')}" filter="${url('b0')}"/></g><path d="${shd}" fill="none" stroke="#5b5d5f" stroke-width=".16"/>`;
      o += `<path d="M${P(53.2, -7.9)}C${P(52.95, -3)} ${P(52.95, 3)} ${P(53.2, 7.9)}" fill="none" stroke="#5a5b5b" stroke-width=".34" opacity=".7" filter="${url('b0')}"/><path d="M${P(53.55, -7.6)}C${P(53.35, -3)} ${P(53.35, 3)} ${P(53.55, 7.6)}" fill="none" stroke="#fff" stroke-width=".34" opacity=".6" filter="${url('b0')}"/>`;
      o += slices(69.95, 74.26, .36, 'tube') + `<path d="M${P(70.05, -8)}L${P(70.05, 8)}" stroke="#303233" stroke-width=".26"/><path d="M${P(70.42, -8.35)}L${P(70.42, 8.35)}" stroke="#fff" stroke-width=".22" opacity=".7"/>` + `<path d="M${P(73.3, 8.7)}L${P(74.26, 8.8)}L${P(74.26, -8.8)}L${P(73.3, -8.7)}Q${P(73.75, 0)} ${P(73.3, 8.7)}Z" fill="#6f716f" opacity=".42" filter="${url('b0')}"/>`;
      const sil = sg => { const pts = []; for (let x = -42.9; x <= 74.2; x += .35) pts.push([x, sg * (S.R(x) - .06)]); return 'M' + pts.map(p => P(p[0], p[1])).join('L'); };
      o += `<path d="${sil(1)}${sil(-1)}" fill="none" stroke="#5b5d60" stroke-width=".14"/>`;
      // the lip plate: one bent sheet, its two ends rolling over (a dark line curls down each), the black band across it
      const lp = smooth(L.outline), h = L.hole;
      const hp = f => { let d = ''; for (let i = 0; i <= 40; i++) { const a = i / 40 * 2 * Math.PI, se = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), 2 / e); d += (i ? 'L' : 'M') + P(h.x + (h.hx + f) * se(Math.cos(a), 2.2), h.u + (h.hu + f) * se(Math.sin(a), 2.2)); } return d + 'Z'; };
      o += `<clipPath id="${K}hc">${rect(-45, 45, -5.95, 5.95)}</clipPath><path clip-path="url(#${K}hc)" d="${lp}" fill="#1b1c1e" opacity=".55" filter="${url('b1')}" transform="translate(.35 .05)"/>`;
      o += `<clipPath id="${K}lc"><path d="${lp}"/></clipPath><path d="${lp}" fill="${url('plate')}"/>
        <g clip-path="url(#${K}lc)">
${[[-1, [[-11.6, 9.75], [-14.9, 7.6], [-17.2, 4.6], [-18.35, 1.6], [-18.7, -1.6], [-18.35, -5], [-17.2, -7.7], [-14.6, -9.5]]], [1, [[12.8, 9.5], [16.1, 7.3], [18.35, 4.2], [19.5, 1.2], [19.95, -1.8], [19.75, -4.6], [18.8, -7.3], [16, -9.6]]]].map(([sd, q]) => { const e = q[q.length - 1], z = sd * 24, roll = smooth(q, false) + `L${P(z, -11)}L${P(z, 11)}Z`, xb = q[3][0]; return `
          <path d="M${P(xb - sd * 4.6, 2.0)}C${P(xb - sd * 2.2, 1.7)} ${P(xb - sd * .8, .9)} ${P(xb + sd * .3, -1.2)}L${P(xb + sd * 1.4, 2.4)}Z" fill="#a9adaf" filter="${url('b0')}"/><path d="M${P(xb - sd * 4.6, -.4)}C${P(xb - sd * 1.9, -.45)} ${P(xb - sd * .35, -1.5)} ${P(xb + sd * .15, sd < 0 ? -4.2 : -3.2)}C${P(xb + sd * .02, -1.5)} ${P(xb - sd * .9, .45)} ${P(xb - sd * 4.6, 1.18)}Z" fill="#0c0b0b" opacity="${sd < 0 ? .82 : .6}" filter="${url('b0')}"/>
          <path d="${smooth(q.map(([x, u]) => [x - sd * .75, u * .97]), false)}" fill="none" stroke="#d7dbe0" stroke-width=".7" opacity=".55" filter="${url('b1')}"/>
          <path d="${roll}" fill="${url('roll')}"/><path d="${smooth(q.map(([x, u]) => [x + sd * .5, u]), false)}" fill="none" stroke="#f4f1ed" stroke-width=".22" opacity=".8" filter="${url('b0')}"/><path d="${smooth(q, false)}" fill="none" stroke="#2b2725" stroke-width=".3" opacity=".9" filter="${url('b0')}"/>`; }).join('')}
          <path d="${lp}" fill="none" stroke="#3f4143" stroke-width=".9" opacity=".55" filter="${url('b0')}"/>
          <path d="M${P(-14.5, -9.05)}L${P(15.5, -9.3)}" stroke="#a9abb0" stroke-width=".5" opacity=".75" filter="${url('b0')}"/>
        </g><path d="${lp}" fill="none" stroke="#434547" stroke-width=".2"/>`;
      // the hole: inside it the bright bore and the chimney's wall, drawn out into long flames that open toward the foot
      const flame = (tx, tu, a, b, c, k = 1) => `<path d="M${P(tx, tu)}C${P(tx + .7, tu + (a - tu) * .75)} ${P(tx + 2, a)} ${P(tx + 3.6, a)}L${P(6.6, a + (a > h.u ? .12 : -.12))}L${P(6.6, b + (b > h.u ? .12 : -.12))}L${P(tx + 3.6, b)}C${P(tx + 2, b)} ${P(tx + .7, tu + (b - tu) * .75)} ${P(tx, tu)}Z" fill="${c}" opacity="${k}"/>`;
      let fl = '';
      for (const [u, c, w] of [[3.6, '#5d544b', .16], [3.0, '#e6dfd6', .2], [2.4, '#6b6157', .14], [1.7, '#c9bfb3', .2], [.2, '#6b6157', .16], [-.6, '#d8cfc4', .22], [-1.4, '#7a7065', .16], [-2.2, '#cfc6ba', .2], [-3.0, '#74695e', .18], [-3.9, '#d5ccc1', .2], [-4.6, '#6b6157', .16]]) fl += `<path d="M${P(-5.6, u * .82 - .12)}Q${P(-3.4, u)} ${P(-1.6, u * 1.03)}" fill="none" stroke="${c}" stroke-width="${w}" opacity=".75"/>`;
      fl += flame(-2.9, 3.0, 4.0, 2.1, '#8e8378') + flame(-2.2, 2.95, 3.6, 2.5, '#e9e4de') + flame(-1.2, 2.9, 3.15, 2.75, '#5b534c');
      fl += flame(-3.0, .15, 2.15, -1.75, '#d9d3cb') + flame(-2.75, .15, 1.85, -1.5, '#6f665d') + flame(-2.5, .15, 1.6, -1.25, '#eceae7') + flame(-2.3, .2, 1.05, -.75, '#7d7974') + flame(-2.15, .3, .85, -.25, '#0c0b0b') + flame(-.4, -.6, -.45, -.95, '#f6f6f7');
      fl += flame(-2.9, -2.9, -2.05, -4.0, '#7b7066') + flame(-2.4, -2.85, -2.3, -3.5, '#efece8') + flame(-1.7, -2.85, -2.65, -3.1, '#3f3934') + flame(-1.9, -4.1, -3.85, -4.45, '#e3ddd6') + flame(-1.2, -4.6, -4.5, -4.8, '#5b524a');
      o += `<path d="${hp(.3)}" fill="#d9dadc"/><path d="${hp(.12)}" fill="none" stroke="#5b5d5f" stroke-width=".14"/><path d="${hp(0)}" fill="#9a948d"/>
        <clipPath id="${K}hh"><path d="${hp(0)}"/></clipPath><g clip-path="url(#${K}hh)"><path d="${hp(.2)}" fill="${url('hole')}"/><g filter="${url('b0')}">${fl}</g>
          <path d="${hp(.1)}" fill="none" stroke="#2b2622" stroke-width=".8" opacity=".6" filter="${url('b1')}"/></g>
        <path d="${hp(0)}" fill="none" stroke="#2c2a28" stroke-width=".2"/>`;
      return o;
    }

    // ----- the wood, from x0 to x1: bands that follow the taper, softened into one another, then long soft streaks -----
    const woodPath = (x0, x1) => { const xs = [x0]; for (let x = Math.ceil(x0 / 10) * 10; x < x1; x += 10) if (x > x0) xs.push(x); xs.push(x1); return xs; };
    function woodMarkup(id, x0, x1, ends) {
      const xs = woodPath(x0, x1), d = ends || 'M' + xs.map(x => P(x, S.R(x))).join('L') + 'L' + xs.slice().reverse().map(x => P(x, -S.R(x))).join('L') + 'Z';
      let bands = '';
      for (let i = 0; i < WOOD.length; i++) { const a = i ? (WOOD[i - 1][0] + WOOD[i][0]) / 2 : -1.1, b = i < WOOD.length - 1 ? (WOOD[i][0] + WOOD[i + 1][0]) / 2 : 1.1; const f = [x0 - 3, ...xs.slice(1, -1), x1 + 3]; bands += `<path d="${poly(f.map(x => [x, S.R(Math.max(x0, Math.min(x1, x))) * a]).concat(f.slice().reverse().map(x => [x, S.R(Math.max(x0, Math.min(x1, x))) * b])))}" fill="${WOOD[i][1]}"/>`; }
      // long soft streaks, no two alike: broad pale ones where the light falls, thin dark ones anywhere
      const r = rng(9 + Math.round(x0)); let pale = '', dark = '';
      for (let i = 0; i < (x1 - x0) * .32; i++) { const x = x0 - 8 + r() * (x1 - x0), f = r() < .7 ? -.86 + r() * .6 : .2 + r() * .66, l = 9 + r() * 34, w = .1 + r() * .34; pale += `<path d="M${P(x, S.R(x) * f)}q${n(l / 2)} ${n((r() - .5) * .5)} ${n(l)} ${n((r() - .5) * .3)}" stroke="${r() < .5 ? '#8d6f68' : '#7a6360'}" stroke-width="${n(w)}" opacity="${n(.06 + r() * .13)}"/>`; }
      for (let i = 0; i < (x1 - x0) * .55; i++) { const x = x0 - 8 + r() * (x1 - x0), f = -.95 + r() * 1.9, l = 7 + r() * r() * 40, w = .06 + r() * r() * .3; dark += `<path d="M${P(x, S.R(x) * f)}q${n(l / 2)} ${n((r() - .5) * .5)} ${n(l)} ${n((r() - .5) * .3)}" stroke="#0b0809" stroke-width="${n(w)}" opacity="${n(.1 + r() * .2)}"/>`; }
      return `<clipPath id="${K}w${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#1c1718"/><g clip-path="url(#${K}w${id})"><g filter="${url('bw')}">${bands}</g>
        <g fill="none" stroke-linecap="round" filter="${url('b0')}">${pale}${dark}</g>
        ${rect(x0, x1, -9, 9, `filter="${url('grain')}" opacity=".42"`)}${rect(x0, x1, -9, 9, `filter="${url('grainL')}" opacity=".16"`)}${rect(x0, x1, -9, 9, `filter="${url('pore')}" opacity=".3"`)}</g>`;
    }
    // the gold mark, where the maker's stands on the photographed piccolo: ours. It reads along the tube's width, as theirs does
    const stamp = () => `<g transform="translate(86.6 .7) rotate(-90)" fill="#d3a864" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif"><text y="-2.4" font-size="3.1" font-weight="700" textLength="13.2" lengthAdjust="spacingAndGlyphs">EAGLE VIEW</text><text y=".55" font-size="2" textLength="6.6" lengthAdjust="spacingAndGlyphs">MUSIC</text><path d="M-1.5 2.2L0 3.5L1.5 2.2M-.8 1.9L0 2.6L.8 1.9" fill="none" stroke="#d3a864" stroke-width=".28"/></g>`;

    function footRing() {
      let o = '';
      for (const [a, b] of [[257, 258.4], [258.6, 259.8], [260, 260.7]]) o += rect(a, b, -7.37, 7.37, `fill="${url('foot')}"`);
      o += `<path d="M${P(260.6, 7.3)}Q${P(261.4, 7)} ${P(261.4, 5.4)}L${P(261.4, -5.4)}Q${P(261.4, -7)} ${P(260.6, -7.3)}Z" fill="${url('foot')}"/><path d="M${P(260.8, 7.2)}Q${P(261.4, 6.8)} ${P(261.4, 5.4)}L${P(261.4, -5.4)}Q${P(261.4, -6.8)} ${P(260.8, -7.2)}Z" fill="#4a433c" opacity=".45"/>`;
      const arc = (x, c, w, a = 1) => `<path d="M${P(x, 7.3)}Q${P(x + .35, 0)} ${P(x, -7.3)}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}"/>`;
      o += arc(257.05, '#2f2823', .3); for (const x of [258.5, 259.9]) o += arc(x, '#3c352e', .26) + arc(x + .24, '#fff8ee', .16, .85) + arc(x - .3, '#fff8ee', .14, .5);
      return o + `<path d="M${P(257, 7.33)}L${P(260.6, 7.3)}Q${P(261.4, 7)} ${P(261.4, 5.4)}L${P(261.4, -5.4)}Q${P(261.4, -7)} ${P(260.6, -7.3)}L${P(257, -7.33)}" fill="none" stroke="#544c45" stroke-width=".16"/>`;
    }

    // ----- the cups with their arms: one flat teardrop that narrows into a ridged bar and ends, over the rod, in a point -----
    function teardrop(ax, tip, cx, cu, r, tight = false) {
      const f = (tight ? 75 : 57) * RAD, L = [cx - r * Math.sin(f), cu - r * Math.cos(f)], R = [cx + r * Math.sin(f), cu - r * Math.cos(f)], k = r * (tight ? .15 : .4), uN = Math.min(-10.6, cu - r - 2.4), W = .98, w = .74;
      const half = s => { const E = s < 0 ? L : R; return [[ax + s * w, tip + 3.4], [ax + s * .86, uN], [ax + s * (tight ? 1.35 : 1.12), uN + (tight ? 4.4 : 2.5)], [E[0] - s * Math.cos(f) * k, E[1] - Math.sin(f) * k], E]; };
      const a = half(-1), b = half(1);
      return `M${P(ax - .12, tip)}L${P(ax - W * .8, tip + .42)}Q${P(ax - W, tip + .55)} ${P(ax - W, tip + 1.0)}C${P(ax - W, tip + 1.9)} ${P(a[0][0], tip + 2.5)} ${P(a[0][0], a[0][1])}L${P(a[1][0], a[1][1])}C${P(a[2][0], a[2][1])} ${P(a[3][0], a[3][1])} ${P(a[4][0], a[4][1])}` +
        `A${n(r)} ${n(r)} 0 1 1 ${P(b[4][0], b[4][1])}C${P(b[3][0], b[3][1])} ${P(b[2][0], b[2][1])} ${P(b[1][0], b[1][1])}L${P(b[0][0], b[0][1])}C${P(b[0][0], tip + 2.5)} ${P(ax + W, tip + 1.9)} ${P(ax + W, tip + 1.0)}Q${P(ax + W, tip + .55)} ${P(ax + W * .8, tip + .42)}L${P(ax + .12, tip)}Z`;
    }
    // the hole's scoop in the wood round a cup: black, hard against the cup, cut off flat along the top
    function scoop(cx, cu, r, top, w = .5) {
      const k = top - (cu + r); void w;
      return `<path d="${circ(cx + .15, cu + k * .8, r + .25)}" fill="#0a0708" opacity=".5" filter="${url('b2')}"/><path d="${circ(cx + .3, cu + k, r - .12)}" fill="#040304" opacity=".95" filter="${url('bs')}"/>`;
    }
    // the wall of a cup, seen above its face: two or three fine turned lines
    const wallLines = (x, u, r, h) => [[.24, '#e9e5e2', .1], [.42, '#3b3633', .13], [.62, '#d5d0cc', .1]].filter(q => q[0] < h + .1).map(([k, c, w]) => `<path d="M${P(x - r * .93, u + r * .37 + h - k)}A${n(r)} ${n(r)} 0 0 1 ${P(x + r * .93, u + r * .37 + h - k)}" fill="none" stroke="${c}" stroke-width="${w}" opacity=".9"/>`).join('');
    function cupMarkup(c) {
      const a = S.arms.find(q => q.cup === c.id), r = c.r - .1, H = .85, fu = c.u - H * .55, d = teardrop(a.x, a.tip, c.x, fu, r, c.id[0] === 'G'), split = c.id === 'G2', id = K + 'cup' + c.id, uN = Math.min(-10.6, fu - r - 2.4);
      const cool = c.id === 'G1' || c.id === 'G2';
      const sideW = `<path d="${smooth([[a.x + .4, uN + 1.2, 1], [a.x + 1.12, uN + .6], [a.x + 1.08, a.tip + 3.2], [a.x + 1.3, a.tip + 1.7], [a.x + 1.12, a.tip + .75], [a.x + .4, a.tip + .5, 1]])}" fill="#3f3832" opacity=".85" filter="${url('b0')}"/>`;
      return `<g class="cup" data-cup="${c.id}">
        <g class="open">${scoop(c.x, c.u, c.r, c.u + c.r + 1.5)}</g><g class="closed">${scoop(c.x, c.u - .3, c.r, c.u + c.r + .35, .3)}</g>
        ${sideW}
        <path d="${circ(c.x, fu + H, r)}" fill="${url('wall')}"/>${wallLines(c.x, fu, r, H)}<path d="${circ(c.x, fu + H, r)}" fill="none" stroke="#2f2b29" stroke-width=".12"/>
        <path d="${d}" fill="${url(cool ? 'faceL' : 'face')}"/>
        <clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="none" stroke="#fff" stroke-width=".5" opacity=".7" filter="${url('b0')}"/></g>
        ${facets(d, a.x, a.tip, uN + 3.6, uN - .6, split ? 'lit2' : 'lit', split ? 'dim2' : 'dim', 3.4, true)}
        ${tint(d)}${facetsOver(a.x, a.tip, uN + 2.6, uN - 1.5)}
        <path d="${d}" fill="none" stroke="${url('ol')}" stroke-width=".13" stroke-linejoin="round"/></g>`;
    }
    // the disc a finger presses, standing a little above its cup: satin, faintly dished, a turned wall showing along its far side
    function discMarkup(d) {
      const c = S.cup(d.on), pair = d.over ? S.cup(d.over) : null, id = K + 'disc' + d.id, r = d.r - .12, H = pair ? .68 : .8, fu = d.u - H * .62;
      let o = `<g class="key disc" data-k="${d.id}">`;
      const under = [c, pair].filter(Boolean).map(q => circ(q.x, q.u, q.r - .1)).join('');
      if (pair) o += `<clipPath id="${id}u"><path d="${under}"/></clipPath><g clip-path="url(#${id}u)"><path d="${circ(d.x + .3, d.u - .15, r + .5)}" fill="#2a2522" opacity=".85" filter="${url('b0')}"/><path d="${circ(d.x + .45, d.u - .3, r + .95)}" fill="#3a3430" opacity=".4" filter="${url('b1')}"/></g>`;
      o += `<path d="${circ(d.x, fu + H, r)}" fill="${url('wall')}"/>${wallLines(d.x, fu, r, H)}<path d="${circ(d.x, fu + H, r)}" fill="none" stroke="${url('ol')}" stroke-width=".13"/>`;
      o += `<path d="${circ(d.x, fu, r)}" fill="${url('disc' + d.id)}"/><clipPath id="${id}f"><path d="${circ(d.x, fu, r)}"/></clipPath><g clip-path="url(#${id}f)">`;
      if (d.id === 'L3') o += `<ellipse cx="${n(d.x + 3)}" cy="${n(-fu - .2)}" rx="4.4" ry="4.4" fill="${url('glow')}" opacity=".5"/><path d="M${P(d.x - 2.1, fu - r + .62)}Q${P(d.x, fu - r + 1.55)} ${P(d.x + 2.1, fu - r + .62)}Q${P(d.x, fu - r + .2)} ${P(d.x - 2.1, fu - r + .62)}Z" fill="#0d0b0a" filter="${url('b0')}"/>`;
      else o += `<ellipse cx="${n(d.x + 1.2)}" cy="${n(-fu - 1.4)}" rx="4.2" ry="3" fill="${url('glow')}" opacity=".5"/><path d="M${P(d.x, fu)}L${P(d.x - r, fu + 1.6)}L${P(d.x - r * .7, fu + r)}Z" fill="#fff" opacity=".3" filter="${url('b2')}"/>`;
      o += `</g>${tint(circ(d.x, fu, r))}<path class="over" d="M${P(d.x - r * .74, fu - r * .44)}A${n(r * .86)} ${n(r * .86)} 0 0 1 ${P(d.x + r * .3, fu + r * .8)}" fill="none" stroke="#fff" stroke-width=".4" stroke-linecap="round" opacity=".6" filter="${url('b0')}"/>
        <path d="${circ(d.x, fu, r - .13)}" fill="none" stroke="#f4f2f0" stroke-width=".16" opacity=".7"/><path d="${circ(d.x, fu, r)}" fill="none" stroke="${url('ol')}" stroke-width=".13"/></g>`;
      return o;
    }

    // ----- between the rods and the wood -----
    // a bracket: a warm grey block from the strip to the rod, in the shade
    const bracket = (x, w, u0, u1) => rect(x - w / 2, x + w / 2, u0, u1, `fill="${url('bracket')}" stroke="#352d26" stroke-width=".13"`) + rect(x - w / 2, x + w / 2, u1 - .55, u1, 'fill="#1f1914" opacity=".5"');
    const slim = (x0, x1, u, r) => rect(x0, x1, u - r, u + r, 'fill="#8f877e"') + rect(x0, x1, u - r * .35, u + r * .45, 'fill="#ece8e4"') + rect(x0, x1, u - r, u - r * .62, 'fill="#4a4139"') + rect(x0, x1, u + r * .72, u + r, 'fill="#3b332c"');
    function ribMarkup() {
      let o = '';
      // behind the left hand's keys everything stands close: the thumb keys' rod and its brackets, the inner steels, all in shade
      o += rect(118.6, 176.6, -14.2, -8.4, 'fill="#241c16"');
      const q = rng(37), turned = (u, r0, r1, a, b) => {      // a rod from a to b, broken into sleeves and collars of uneven length
        let x = a, k = 0, m = ''; while (x < b - .3) { const big = k++ % 2, w = Math.min(b - x, big ? .35 + q() * q() * 4.2 : .9 + q() * q() * 11), r = big ? r1 * (.72 + q() * .55) : r0 * (.7 + q() * .55); m += rect(x, x + w, u - r, u + r, `fill="${url(q() < .2 ? 'rodw2' : 'rodw')}"`) + `<path d="M${P(x, u - r)}L${P(x, u + r)}" stroke="#1a130e" stroke-width=".16" opacity=".85"/>`; if (big && w > .9) m += `<path d="M${P(x + .16, u - r * .8)}L${P(x + .16, u + r * .8)}" stroke="#fffaf2" stroke-width=".14" opacity=".6"/>`; x += w; } return m;
      };
      o += turned(-9.95, .42, .66, 118.6, 176.6) + turned(-12.95, .5, .8, 118.6, 176.6) + turned(-11.45, .62, .98, 118.6, 176.6);
      // what stands across them: the thumb keys' lugs, the brackets of the strip
      for (const [x, w, t, b, k] of [[119.7, .7, -9.2, -12.2, 'bracket'], [124.4, 1.0, -10.6, -13.9, 'bracketD'], [137.9, .9, -9.2, -13.9, 'bracket'], [139.3, 2.3, -9.6, -13.3, 'bracketL'], [141.8, 1.3, -9.2, -13.9, 'bracket'], [148.4, .8, -10.8, -13.9, 'bracketD'], [150.4, 1.8, -9.2, -13.2, 'bracket'], [152.4, .9, -9.8, -13.9, 'bracketL'], [160.2, .7, -9.2, -12.4, 'bracketD'], [163.4, 1.0, -9.2, -13.9, 'bracket'], [164.6, 1.6, -10.2, -13.5, 'bracketL'], [169.4, .9, -9.2, -13.9, 'bracketD'], [174.8, 1.0, -9.2, -13.9, 'bracket']])
        o += rect(x + w, x + w + .5, b, t, `fill="${url('cast')}"`) + rect(x, x + w, b, t, `rx=".14" fill="${url(k)}" stroke="#211914" stroke-width=".11"`) + rect(x, x + w, t - .5, t, 'fill="#120c08" opacity=".45"') + (w > .8 ? rect(x + .14, x + w - .14, (t + b) / 2 - .1, (t + b) / 2 + .2, 'fill="#fffaf2" opacity=".85"') + rect(x, x + w, b + .45, b + .66, 'fill="#1a130e" opacity=".7"') : '');
      o += `<path d="M${P(126.6, -10.25)}L${P(127.1, -9.75)}L${P(130.2, -9.8)}L${P(130.0, -10.3)}Z" fill="#fefdfc"/>` + rect(118.6, 176.6, -9.4, -8.4, 'fill="#120c08" opacity=".5"') + rect(118.6, 176.6, -14.1, -13.6, 'fill="#120c08" opacity=".5"');
      // the right hand's side is open: two slim steels with the page showing between them, and a few brackets
      o += slim(177, 234.4, -10.55, .36) + slim(177, 234.4, -12.35, .42);
      // the scalloped plate between the E key and the D key
      const pl = `M${P(206.4, -8.3)}L${P(208.0, -8.5)}C${P(209.6, -9.8)} ${P(210.2, -11.1)} ${P(211.4, -11.3)}C${P(212.4, -11.5)} ${P(212.6, -10.8)} ${P(214.4, -10.8)}C${P(216.2, -10.8)} ${P(216.4, -11.5)} ${P(217.4, -11.3)}C${P(218.6, -11.1)} ${P(219.2, -9.8)} ${P(220.8, -8.5)}L${P(222.4, -8.2)}L${P(222.4, -14)}L${P(206.4, -14)}Z`;
      o += `<path d="${pl}" fill="${url('saddle')}" stroke="#3a322c" stroke-width=".2"/><path d="M${P(208.9, -9.2)}C${P(209.8, -10.5)} ${P(210.4, -11.5)} ${P(211.4, -11.6)}C${P(212.6, -11.8)} ${P(212.7, -11.1)} ${P(214.4, -11.1)}C${P(216.1, -11.1)} ${P(216.2, -11.8)} ${P(217.4, -11.6)}C${P(218.4, -11.5)} ${P(219, -10.5)} ${P(219.9, -9.2)}" fill="none" stroke="#fdfcfb" stroke-width=".3"/><path d="M${P(208.9, -9.6)}C${P(209.8, -10.9)} ${P(210.4, -11.85)} ${P(211.4, -11.95)}C${P(212.6, -12.1)} ${P(212.7, -11.45)} ${P(214.4, -11.45)}C${P(216.1, -11.45)} ${P(216.2, -12.1)} ${P(217.4, -11.95)}C${P(218.4, -11.85)} ${P(219, -10.9)} ${P(219.9, -9.6)}" fill="none" stroke="#6f665e" stroke-width=".22" opacity=".8"/>` + rect(206.4, 222.4, -14, -13.1, 'fill="#5b5046" opacity=".55"');
      o += bracket(187.4, 1.9, -13.9, -10.4) + rect(186.3, 188.2, -10.4, -8.5, 'fill="#14100e"') + bracket(202.4, 2.2, -13.9, -8.3) + bracket(181.4, 1.5, -13.9, -8.5) + bracket(205.6, .9, -13.9, -8.3) + bracket(223.3, .9, -13.9, -8.1);
      o += bracket(226.8, 3.4, -13.9, -8.0) + `<circle cx="226.8" cy="11.2" r=".95" fill="${url('ball')}" stroke="#352d26" stroke-width=".14"/>`;
      // the trill pads' two arms, going round to the back: dark, flared like trumpets where they turn under
      for (const x of [96.6, 106.2]) { const d = smooth([[x - .75, -14.4, 1], [x - .85, -12.6], [x - 1.7, -10.4], [x - 3.4, -8.9, 1], [x + 3.4, -8.9, 1], [x + 1.7, -10.4], [x + .85, -12.6], [x + .75, -14.4, 1]]); o += `<path d="${d}" fill="${url('bracket')}" stroke="#352d26" stroke-width=".13"/><path d="${d}" fill="#2a221c" opacity=".34"/>`; }
      o += slim(85.7, 118.4, -11.35, .4) + slim(85.7, 118.4, -13.05, .34);
      return `<g>${o}</g>`;
    }

    function stripMarkup() {
      let o = '';
      // the long strip: a low dark step near the ring, then the silver itself, let into the wood
      o += `<path d="${poly([[76.9, -8.25], [87.6, -8.2], [89.6, -7.5], [90.2, -9.44], [77.5, -9.62], [76.9, -9.3]])}" fill="#231e1a" stroke="#1d1815" stroke-width=".12"/><path d="M${P(77.1, -9.32)}L${P(88.6, -9.24)}" stroke="#efece8" stroke-width=".36"/><path d="M${P(77.6, -8.75)}C${P(82, -8.7)} ${P(86.4, -8.75)} ${P(87.6, -8.45)}C${P(88.6, -8.1)} ${P(88.8, -7.7)} ${P(90.6, -7.45)}" fill="none" stroke="#8f8a85" stroke-width=".24" opacity=".9"/>`;
      const T0 = [[86.9, -8.6], [87.9, -8.45], [88.7, -7.95], [89.6, -7.5], [91, -7.3], [120, -7.05], [150, -6.85], [180, -6.55], [214, -6.2], [240.2, -6.0]], B0 = [[240.4, -6.1], [240.4, -8.05], [214, -8.3], [180, -8.65], [150, -9.0], [120, -9.25], [91, -9.45], [88.4, -9.4]];
      const rib = poly(T0.concat(B0)); o += `<path d="${rib}" fill="${url('rib')}" stroke="#2f2822" stroke-width=".16"/>`;
      const line = (P0, du, c, w, a) => `<path d="M${P0.map(p => P(p[0], p[1] + du)).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}"/>`;
      o += line(T0.slice(3), -.2, '#efebe5', .2, .85) + line(T0.slice(4), -1.0, '#4b423a', .13, .6) + line(B0.slice(1, -1), .5, '#ded8d0', .2, .7) + line(B0.slice(1, -1), .14, '#261f19', .26, .9);
      for (const a of S.arms) { const t = -7.3 + Math.max(0, a.x - 91) / 149 * 1.3; o += rect(a.x - 1.2, a.x + 2.6, t - 1.9, t, `fill="#17110d" opacity=".55" filter="${url('b1')}"`); }
      const q = rng(41); for (let x = 92; x < 239; x += 1.6 + q() * 6) { const t = -7.3 + (x - 91) / 149 * 1.3; o += rect(x, x + .5 + q() * 2.6, t - 1.7, t - .3 - q() * .5, `fill="${q() < .5 ? '#fff' : '#2b2521'}" opacity="${n(.08 + q() * .2)}" filter="${url('b0')}"`); }
      for (const x of [85.5, 95.3, 117.9, 177.1, 226.8, 234.4]) { const t = -7.3 + Math.max(0, x - 91) / 149 * 1.3; o += rect(x - 2.2, x + 2.2, t - 1.9, t - 1.0, `fill="#1c1713" opacity=".5" filter="${url('b1')}"`); }
      return o;
    }

    // a post: the warm grey block it stands on, a small ball where the inner steel ends, the big ball on the rod
    const railAt = x => x < 150 ? -9.4 + (x - 91) * .0068 : x < 180 ? -9 + (x - 150) * .0117 : x < 214 ? -8.65 + (x - 180) * .0103 : -8.3 + (x - 214) * .0095;
    function post(x, u, r, u2, r2, w) {   // (its foot stands under the strap)
      const nk = w * .52, top = railAt(x) + .25, d = smooth([[x - w, top, 1], [x - w * .98, top - .75], [x - w * .72, top - 1.15], [x - nk, u2 + r2 * .95], [x - nk * 1.05, u2], [x - nk * .9, (u + r + u2 - r2) / 2], [x - nk * 1.15, u + r * .8], [x - nk, u, 1], [x + nk, u, 1], [x + nk * 1.15, u + r * .8], [x + nk * .9, (u + r + u2 - r2) / 2], [x + nk * 1.05, u2], [x + nk, u2 + r2 * .95], [x + w * .72, top - 1.15], [x + w * .98, top - .75], [x + w, top, 1]]);
      const under = (v, rr) => `<path d="${oval(x + .05, v - .05, rr * 1.04, rr * 1.04)}" fill="#1c1612" opacity=".4"/>`;
      return `<path d="${d}" fill="${url('post')}" stroke="${url('ol')}" stroke-width=".13"/>` + rect(x - w, x + w, top - .6, top, 'fill="#1f1914" opacity=".42"') + under(u2, r2) + ball(x, u2, r2) + under(u, r) + ball(x, u, r);
    }
    function rodsMarkup() {
      const M = S.rod('main'), T = S.rod('trill'), E = S.rod('split'); let o = '';
      o += tube(T.x0, T.x1, T.u, T.r) + edges(T.x0, T.x1, T.u, T.r) + ball(227.8, T.u - .55, 1.85);
      for (const [id, x, tip] of S.collars) if (id === 'trill') o += lug(x, tip, -15, 1.05);
      o += tube(M.x0, M.x1, M.u, M.r) + edges(M.x0, M.x1, M.u, M.r);
      for (const x of [108.8, 123.6, 150.6, 188.6, 204.2, 229]) o += seam(x, M.u, M.r);
      for (const a of S.arms) if (a.cup !== 'G2') o += cast(a.x + .9, M.u, M.r - .06, 1.1);
      for (const x of [209.8, 217.6]) o += `<circle cx="${x}" cy="15.1" r=".42" fill="#3a332d"/><circle cx="${x + .12}" cy="15.25" r=".18" fill="#b9b2aa"/>`;
      o += post(85.5, T.u, 1.95, -11.9, 1.45, 1.75) + post(95.3, M.u, 2.05, -11.5, 1.5, 1.8) + post(117.9, M.u, 2.05, -11.5, 1.5, 1.8) + post(177.1, M.u, 1.75, -11.4, 1.5, 1.65) + post(234.4, M.u + .2, 2.1, -11.2, 1.5, 1.85);
      for (const [id, x, tip] of S.collars) if (id === 'main') o += cast(x + .95, M.u, M.r - .06, .7) + lug(x, tip, M.u + M.r + .2, 1.0, 'lit', 'dim', .65, .45);
      // the split E's rod and its two lugs, each a solid ridged block from the inner steels down over both rods
      o += tube(E.x0, E.x1, E.u, E.r) + edges(E.x0, E.x1, E.u, E.r);
      for (const c of S.clamps) o += (c.x < 190 ? cast(c.x + 1.1, E.u, E.r - .05, .9) : '') + cast(c.x + 1.1, M.u, M.r - .06, .9) + `<path d="M${P(c.x + .6, -12.9)}L${P(c.x + 1.42, -13.5)}L${P(c.x + 1.38, c.u0 + 1.7)}L${P(c.x + .6, c.u0 + .9)}Z" fill="${url('side')}" stroke="#3b342e" stroke-width=".11"/>` + lug(c.x, c.u0 + .2, -12.4, 1.0, 'lugL', 'lugR', .5, .5);
      return o;
    }

    // ----- the touches beside the cups -----
    function gSharpMarkup() {
      const G = S.touches.Gs, sp = G.spoon;
      const d = smooth([[172.75, -13.0], [171.95, -11.7], [172.0, -6], [171.95, 1], ...sp, [174.12, 1], [173.95, -6], [173.62, -11.7]]);
      const band = smooth([[158.15, 18.7, 1], [160.4, 18.6], [163.4, 17.5], [166.2, 15.6], [168.7, 13.1], [170.6, 10.3], [171.75, 7.2], [172.16, 3.5], [172.2, -4, 1], [171.95, -4, 1], [171.8, 3.5], [171.2, 7.3], [169.8, 9.6], [167.6, 11.8], [165.0, 13.9], [162.4, 15.8], [160.2, 17.4]]);
      const near = smooth([[158.6, 17.0], [160.4, 14.9], [163, 12.9], [167, 10.8], [170, 9.3], [171.6, 7.9], [171.2, 8.9], [169, 11.2], [166, 13.6], [163, 15.8], [160.4, 17.0]]);
      const id = K + 'gs';
      return `<g class="key" data-k="Gs"><path d="${d}" fill="#000" opacity=".6" filter="${url('b1')}" transform="translate(.7 .3)" clip-path="url(#${K}wmain)"/>
        <clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${url('spoon')}"/><g clip-path="url(#${id})">
          <path d="M${P(173.6, 7)}C${P(173.6, 13)} ${P(171, 18.6)} ${P(166, 21.2)}C${P(163, 22.6)} ${P(160.6, 22)} ${P(159.4, 20.6)}" fill="none" stroke="#83888e" stroke-width="1.7" opacity=".6" filter="${url('b2')}"/>
          <path d="M${P(159.2, 20.2)}C${P(163.5, 19.4)} ${P(168.6, 15.9)} ${P(171.4, 10.2)}" fill="none" stroke="#7e8183" stroke-width=".9" opacity=".8" filter="${url('b1')}"/>
          <path d="M${P(160, 20.9)}C${P(165, 20.5)} ${P(170.2, 16.8)} ${P(172.6, 10)}" fill="none" stroke="#e8edf4" stroke-width="1.3" opacity=".85" filter="${url('b2')}"/>
          <path d="${near}" fill="#e3e6ea" opacity=".95" filter="${url('b1')}"/><path d="M${P(159.6, 16.1)}C${P(163, 13.4)} ${P(167.4, 11)} ${P(171, 9)}" fill="none" stroke="#fff" stroke-width=".7" filter="${url('b0')}"/>
          
          <path d="M${P(171, 9.4)}Q${P(171.9, 7.4)} ${P(173.05, 3.2)}L${P(173.05, -14)}L${P(171, -14)}Z" fill="${url('barL')}"/><path d="M${P(175, 9)}Q${P(173.6, 7)} ${P(173.05, 3.2)}L${P(173.05, -14)}L${P(175, -14)}Z" fill="${url('barR')}"/><path d="${band}" fill="#070708"/><path d="${band}" fill="none" stroke="#4b4f54" stroke-width=".4" opacity=".7" filter="${url('b0')}"/><path d="M${P(171.55, 7.9)}Q${P(172.02, 6)} ${P(172.0, 1)}L${P(171.95, -11.8)}L${P(172.3, -11.8)}L${P(172.38, 1)}Q${P(172.4, 5.4)} ${P(171.75, 8.6)}Z" fill="#12100f" opacity=".85"/><path d="M${P(172.62, 7.5)}L${P(172.86, 7.5)}L${P(172.8, -11.4)}L${P(172.56, -11.4)}Z" fill="${url('stemlight')}"/></g>
        ${tint(d)}<g class="over"><path d="${band}" fill="#0d0e10" opacity=".36"/><path d="M${P(173.05, 3.4)}L${P(173.05, -12.6)}" stroke="#fff" stroke-width=".22" opacity=".6"/></g><path d="${d}" fill="none" stroke="${url('ol')}" stroke-width=".14" stroke-linejoin="round"/></g>`;
    }
    function sideKeys() {
      const T = S.touches, B = T.BbL; let o = '';
      // the two trill touches: a small collar, bent over, then a bevelled plate that widens toward the player
      for (const id of ['trD', 'trDs']) {
        const t = T[id], x = t.x, w = t.w / 2 - .06, u0 = t.u0, pad = q => { const a = [x - w * .6 + q, -14.35 - q], b = [x - w * .97 + q, u0 + 1.15], c = [x + w * .97 - q, u0 + 1.15], e = [x + w * .6 - q, -14.35 - q]; return `M${P(...a)}L${P(...b)}C${P(x - w * 1.03 + q, u0 + .35 + q)} ${P(x - w * .8 + q, u0 + q)} ${P(x - w * .45, u0 + q)}L${P(x + w * .45, u0 + q)}C${P(x + w * .8 - q, u0 + q)} ${P(x + w * 1.03 - q, u0 + .35 + q)} ${P(...c)}L${P(...e)}Q${P(x, -14.1 - q)} ${P(...a)}Z`; };
        const cap = smooth([[x - .82, -14.5, 1], [x - .8, -12.9], [x - .45, -12.1], [x + .45, -12.1], [x + .8, -12.9], [x + .82, -14.5, 1]]);
        o += `<g class="key" data-k="${id}">${id === 'trDs' ? rect(x - 1.0, x + .7, -13.2, -11.3, 'fill="#5d4335"') + rect(x - .4, x + .1, -13.2, -11.3, 'fill="#8b6b58" opacity=".7"') : rect(x - .75, x + .55, -13.2, -10.4, `fill="${url('bracket')}" stroke="#352d26" stroke-width=".11"`)}
          <path d="${poly([[x - .7, -13.2], [x - 1.45, -14.6], [x - w - .45, u0 + 1.5], [x - w - .15, u0 + .6], [x - w * .4, u0 + 1.4]])}" fill="${url('cork')}"/><path d="${cap}" fill="${url('cap')}" stroke="#2f2925" stroke-width=".13"/><path d="M${P(x - .8, -13.25)}L${P(x + .8, -13.25)}" stroke="#2a2522" stroke-width=".24"/><path d="M${P(x - .8, -13.55)}L${P(x + .8, -13.55)}" stroke="#f3f1ef" stroke-width=".2"/>
          <path d="${pad(0)}" fill="#a5a19e"/><path d="${pad(.17)}" fill="${url('trill')}"/><clipPath id="${K}tr${id}"><path d="${pad(0)}"/></clipPath><g clip-path="url(#${K}tr${id})"><path d="M${P(x - w * .46, -14)}L${P(x - w * .74, u0 + 1)}L${P(x - w * 1.3, u0 - .2)}L${P(x - w * 1.3, -14)}Z" fill="${url('tside')}"/><path d="M${P(x - w * 1.1, u0 + .1)}Q${P(x, u0 + .7)} ${P(x + w * 1.1, u0 + .1)}" fill="none" stroke="#6f6b68" stroke-width=".7" opacity=".6" filter="${url('b1')}"/></g>${tint(pad(0))}<path class="over" d="${pad(.34)}" fill="none" stroke="#fff" stroke-width=".18" opacity=".6"/><path d="${pad(0)}" fill="none" stroke="${url('ol')}" stroke-width=".15"/></g>`;
      }
      // the B flat lever: a plump little shell on the rods, its stalk from a collar of its own
      const d = smooth(B.outline), arm = poly([[168.55, -14.2], [168.45, -16.9], [169.55, -17.9], [170.65, -16.9], [170.9, -13.6], [169.7, -13.4]]);
      o += `<g class="key" data-k="BbL">${facets(arm, 169.6, -17.9, -11, -11)}<path d="${arm}" fill="none" stroke="${url('ol')}" stroke-width=".13"/>${tint(arm)}<path d="${d}" fill="#120f0e" opacity=".7" filter="${url('b0')}" transform="translate(.3 .35)"/><path d="${d}" fill="${url('pear')}"/><clipPath id="${K}bbl"><path d="${d}"/></clipPath><g clip-path="url(#${K}bbl)"><path d="M${P(176.3, -11.4)}C${P(176.2, -13.8)} ${P(173.6, -15)} ${P(170.6, -15)}" fill="none" stroke="#75716f" stroke-width="1" opacity=".7" filter="${url('b1')}"/><path d="M${P(171.2, -12.1)}Q${P(172.6, -10.7)} ${P(174.6, -11.1)}" fill="none" stroke="#fff" stroke-width=".8" stroke-linecap="round" filter="${url('b0')}"/></g>${tint(d)}<path class="over" d="M${P(171.4, -12.2)}Q${P(172.6, -10.9)} ${P(174.6, -11.4)}" fill="none" stroke="#fff" stroke-width=".5" stroke-linecap="round" opacity=".7" filter="${url('b0')}"/><path d="${d}" fill="none" stroke="${url('ol')}" stroke-width=".14"/></g>`;
      return o;
    }
    function eFlatMarkup() {
      const E = S.touches.Eb, A = S.rod('foot'), id = K + 'eb'; let o = '';
      const pd = smooth(E.pad.map((p, i, A) => i === 0 || i === A.length - 1 ? [p[0], p[1] - .5, 1] : p)), under = `<path d="${pd}" transform="translate(.05 .75)"`;
      // the pad on the far side: dark, for it leans away from the light, with a pale bevel round its near edge
      const bev = `M${P(229.95, 8.3)}C${P(229.7, 7)} ${P(231.6, 6.1)} ${P(233.6, 5.35)}C${P(235.4, 4.7)} ${P(237.1, 4.1)} ${P(237.7, 2.4)}`;
      o += `<g class="cup eb" data-cup="EbP"><g clip-path="url(#${K}wmain)"><path d="${oval(235.1, 6.1, 6.35, 4.5)}" fill="#0a0708" opacity=".5" filter="${url('b2')}"/><path d="${poly([[228.9, 7.6], [229.4, 5.2], [231.2, 3.2], [234, 2.2], [240.6, 2.2], [241.4, 4.2], [241.5, 7.9], [240.4, 9.2], [229.4, 9.2]])}" fill="#060505" opacity=".92" filter="${url('b0')}"/></g>
        <g class="padup">${under} fill="#a08c3e"/><path d="${pd}" transform="translate(.05 .45)" fill="#1c1918"/></g>
        <g class="moves">${under.replace('.75', '.42')} fill="#6d6459"/><path d="${pd}" fill="${url('pad')}"/><clipPath id="${id}p"><path d="${pd}"/></clipPath><g clip-path="url(#${id}p)"><path d="${bev}" fill="none" stroke="#dcdbd8" stroke-width=".42"/><path d="${bev}" fill="none" stroke="#55534f" stroke-width=".12" transform="translate(.16 -.24)"/><path d="M${P(238.95, 1.9)}C${P(238.9, 3.6)} ${P(239.4, 5)} ${P(240.9, 6.5)}" fill="none" stroke="#bdbbb3" stroke-width=".55"/><path d="M${P(231, 9.3)}Q${P(235.4, 10.7)} ${P(239.6, 8.7)}" fill="none" stroke="#a7abad" stroke-width=".35" opacity=".8" filter="${url('b0')}"/>${rect(237, 239.4, 1.8, 3.9, `fill="${url('neck')}" opacity=".6"`)}</g>${tint(pd)}<path class="over" d="${bev}" fill="none" stroke="#fff" stroke-width=".5" opacity=".6" transform="translate(.3 -.3)"/><path d="${pd}" fill="none" stroke="${url('ol')}" stroke-width=".14"/></g></g>`;
      // the plate it stands on (it stops short of the ring), the axle between two balls
      const base = poly([[231.0, 1.6], [231.7, 2.55], [255.9, 2.55], [256.7, 1.8], [256.7, -1.8], [255.9, -2.55], [231.7, -2.55], [231.0, -1.6]]);
      o += `<path d="${base}" fill="#080606" opacity=".7" filter="${url('b0')}" transform="translate(.25 .3)"/><path d="${base}" fill="${url('base')}" stroke="#3a332f" stroke-width=".16"/>` + rect(231.6, 255.8, -2.42, -2.2, 'fill="#fff" opacity=".75"') + rect(231.6, 255.8, 2.1, 2.36, 'fill="#fff" opacity=".6"');
      const d = smooth(E.outline), neck = smooth([[246.85, -1.8, 1], [246.95, -3.4], [246.4, -5.7, 1], [249.2, -5.7, 1], [248.65, -3.4], [248.75, -1.8, 1]]);
      o += `<g class="key" data-k="Eb"><path d="${d}" fill="#050404" opacity=".8" filter="${url('b1')}" transform="translate(-.4 -1.5)" clip-path="url(#${K}wmain)"/><path d="${d}" transform="translate(.05 -1.05)" fill="${url('edge')}" stroke="#2f2925" stroke-width=".15"/><path d="${d}" transform="translate(.03 -.5)" fill="none" stroke="#efe9e2" stroke-width=".16" opacity=".8"/><path d="${neck}" fill="${url('neck')}" stroke="${url('ol')}" stroke-width=".12"/>
        <clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${url('touch')}"/><g clip-path="url(#${id})"><path d="${d}" fill="none" stroke="#57555a" stroke-width=".5" opacity=".6" filter="${url('b0')}"/><ellipse cx="246.4" cy="8.4" rx="5" ry="2.6" fill="${url('glow')}" opacity=".7"/></g>${tint(d)}${tint(neck)}<ellipse class="over" cx="246.4" cy="8" rx="4.4" ry="1.7" fill="${url('glow')}" opacity=".6"/><path d="${d}" fill="none" stroke="${url('ol')}" stroke-width=".14"/></g>`;
      o += tube(A.x0, A.x1, A.u, 2.05, 'axle') + edges(A.x0, A.x1, A.u, 2.05, .13);
      // its two collars: spindles with a ridge, pointed where they pass the axle
      const spin = (x, a, b, k) => { const q = smooth([[x, a, 1], [x - 1.15, a - Math.sign(a) * .95, 1], [x - 1.2, 0], [x - .95, b, 1], [x + .95, b, 1], [x + 1.2, 0], [x + 1.15, a - Math.sign(a) * .95, 1]]), i = K + 'sp' + k; return cast(x + 1.15, 0, 1.95, .8) + `<clipPath id="${i}"><path d="${q}"/></clipPath><g clip-path="url(#${i})">${rect(x - 1.4, x + .05, -3.4, 3.4, `fill="${url('ball')}"`)}${rect(x + .05, x + 1.4, -3.4, 3.4, `fill="${url('ball')}"`)}${rect(x + .05, x + 1.4, -3.4, 3.4, 'fill="#3c3530" opacity=".55"')}<path d="M${P(x + .05, 3)}L${P(x + .05, -3)}" stroke="#fff" stroke-width=".18" opacity=".7"/></g><path d="${q}" fill="none" stroke="#34302d" stroke-width=".15"/>`; };
      o += spin(238.2, -2.95, 2.2, 1) + spin(247.8, 3.1, -2.3, 2);
      return o + ball(A.x0, 0, 2.1) + ball(A.x1 - .35, 0, 1.95);
    }

    // ----- the back, over the thumb keys: seen from the thumb's side, the head still at the left, so the rods are up -----
    function backMarkup() {
      const V = (th, R) => R * Math.sin((th - BACK.cam) * RAD), rv = r => V(Math.atan2(r.u, r.z) / RAD, Math.hypot(r.u, r.z));
      const vM = rv(S.rod('main')), vT = rv(S.rod('trill')), vH = rv(S.rod('thumb')), a = BACK.x0, b = BACK.x1, T = S.touches.T, W = S.touches.Tb;
      const R0 = S.R(a), R1 = S.R(b), wob = (x, R, s) => { let q = ''; for (let i = 1; i <= 8; i++) { const u = s * (R - 2 * R * i / 8); q += 'L' + P(x + Math.sin(i / 8 * Math.PI * 2) * 1.0 * s, u); } return q; };
      const ends = `M${P(a, R0)}L${P(b, R1)}${wob(b, R1, 1)}L${P(a, -R0)}${wob(a, R0, -1)}Z`;
      const tear = `M${P(a - 8, 24)}L${P(b + .6, 24)}C${P(b - .6, 20)} ${P(b + 1.1, 16)} ${P(b, 12)}C${P(b - .5, 10)} ${P(b + .2, 9.6)} ${P(b, R1)}${wob(b, R1, 1)}L${P(b, -14)}L${P(a - 8, -14)}Z`;
      let o = `<clipPath id="${K}tear"><path d="${tear}"/></clipPath><g class="back" transform="translate(${BACK.dx} ${BACK.y})" clip-path="url(#${K}tear)">`;
      o += woodMarkup('back', a, b, ends);
      const clip = `clip-path="url(#${K}wback)"`;
      // the edge of the long strip, then the thumb keys' own strip, screwed down
      const long = poly([[a, 9.75], [b + 2, 9.45], [b + 2, 7.5], [a, 8.0]]);
      o += `<path d="${long}" fill="#aaa198" stroke="#2f2822" stroke-width=".14"/><path d="M${P(a, 9.45)}L${P(b + 2, 9.15)}" stroke="#f3efea" stroke-width=".3"/><path d="M${P(a, 8.25)}L${P(b + 2, 7.75)}" stroke="#3a322b" stroke-width=".34"/>`;
      const strip = poly([[112.2, 5.0], [114, 7.0], [163, 6.8], [164.8, 4.8], [163, 2.9], [114, 2.9]]);
      o += `<path d="${strip}" fill="#000" opacity=".55" filter="${url('b1')}" transform="translate(.2 .55)" ${clip}/><path d="${strip}" fill="${url('bstrip')}" stroke="#2f2822" stroke-width=".15"/><path d="M${P(114, 6.7)}L${P(163, 6.5)}" stroke="#f3efea" stroke-width=".28"/><path d="M${P(114, 3.2)}L${P(163, 3.2)}" stroke="#5a5046" stroke-width=".3"/>` + [116.2, 145.4, 160.6].map(x => `<circle cx="${x}" cy="-4.85" r="1.15" fill="${url('post')}" stroke="#2f2822" stroke-width=".15"/><path d="M${x - .85} -5.3L${x + .85} -4.4" stroke="#1f1a16" stroke-width=".26"/>`).join('');
      // ridged bars from a rod down (this side is lit the same way): x, from v to v, half width
      const bar = (x, v0, v1, w, pt) => { const d = `M${P(x - w, v0)}L${P(x - w, v1 + pt)}L${P(x, v1)}L${P(x + w, v1 + pt)}L${P(x + w, v0)}Z`; return `<path d="${d}" fill="#bdbab7"/><path d="M${P(x, v0)}L${P(x, v1)}L${P(x + w, v1 + pt)}L${P(x + w, v0)}Z" fill="#5f5a54"/><path d="M${P(x - w * .5, v0)}L${P(x - w * .5, v1 + pt)}" stroke="#f1efed" stroke-width="${n(w * .55)}" opacity=".8" filter="${url('b0')}"/><path d="${d}" fill="none" stroke="#35302c" stroke-width=".13"/>`; };
      // the feet of the front keys, resting on the wood
      for (const [x, v] of [[112.2, 7.9], [133.4, 6.3], [144.6, 6.3], [156.4, 6.3]]) o += bar(x, 13, v, .95, .6);
      // the main rod behind, its collars showing as beads
      o += tube(S.rod('main').x0, b + 2, vM, 1.9) + edges(S.rod('main').x0, b + 2, vM, 1.9);
      for (const x of [112.2, 133.1, 144.6, 156.1, 166, 148.7, 173.9]) o += cast(x + 1, vM, 1.85, .7) + `<path d="${smooth([[x, vM + 2.75, 1], [x - 1.05, vM + 1.75, 1], [x - 1.1, vM - 2], [x + 1.1, vM - 2], [x + 1.05, vM + 1.75, 1]])}" fill="${url('ball')}" stroke="#35302c" stroke-width=".12"/>` + rect(x + .05, x + 1.05, vM - 1.9, vM + 1.8, 'fill="#3c3530" opacity=".45"');
      o += ball(95.3, vM, 2.05) + ball(117.9, vM, 1.95) + ball(177.1, vM, 1.85);
      // the pads that lie on the back: a dished cup, a stem that grips the rod
      const pad = (id, ax, base, tip) => {
        const c = S.cup(id), v = V(c.th, c.R), r = c.r, k = Math.max(.55, Math.cos((c.th - BACK.cam) * RAD)), f = 58 * RAD, L = [c.x - r * Math.sin(f), v + r * k * Math.cos(f)], Rr = [c.x + r * Math.sin(f), v + r * k * Math.cos(f)], q = r * .42, w = .85;
        const d = `M${P(ax - 1.1, tip - .8)}L${P(ax, tip + .5)}L${P(ax + 1.1, tip - .8)}${tip - base > 2.4 ? `L${P(ax + w, tip - 2.2)}L${P(ax + w, base - .4)}` : ''}C${P(ax + w, base - 1.9)} ${P(Rr[0] - Math.cos(f) * q, Rr[1] + Math.sin(f) * q)} ${P(Rr[0], Rr[1])}A${n(r)} ${n(r * k)} 0 1 1 ${P(L[0], L[1])}C${P(L[0] + Math.cos(f) * q, L[1] + Math.sin(f) * q)} ${P(ax - w, base - 1.9)} ${tip - base > 2.4 ? `${P(ax - w, base - .4)}L${P(ax - w, tip - 2.2)}` : P(ax - 1.1, tip - .8)}Z`, cid = K + 'bp' + id;
        const disc = oval(c.x, v, r * .87, r * k * .87);
        return `<g class="cup rest" data-cup="${id}"><path d="${oval(c.x + .1, v - .35, r + .55, r * k + .7)}" fill="#050404" opacity=".9" filter="${url('b1')}" ${clip}/><g class="padup"><path d="${oval(c.x, v - .75, r * .97, r * k)}" fill="#a08c3e"/><path d="${oval(c.x, v - .5, r * .99, r * k)}" fill="#1f1b1a"/></g><g class="moves"><path d="${oval(c.x, v - .45, r, r * k)}" fill="${url('wall')}" stroke="#2f2b29" stroke-width=".12"/>
          <clipPath id="${cid}"><path d="${d}"/></clipPath><path d="${d}" fill="#dfdcda"/><g clip-path="url(#${cid})"><path d="M${P(ax, tip + .6)}L${P(ax, base - 1.6)}Q${P(ax + 1.4, base - 2.2)} ${P(ax + 3, base - 3.4)}L${P(ax + 3, tip + .6)}Z" fill="#77726d" opacity=".85" filter="${url('b0')}"/><path d="M${P(ax, tip + .6)}L${P(ax, base - 1.6)}Q${P(ax - 1.4, base - 2.2)} ${P(ax - 3, base - 3.4)}L${P(ax - 3, tip + .6)}Z" fill="#cfccca" filter="${url('b0')}"/><path d="M${P(ax, tip)}L${P(ax, base - 1.8)}" stroke="#fff" stroke-width=".3" opacity=".7" filter="${url('b0')}"/>
          <path d="${disc}" fill="${url('dish')}"/><g transform="rotate(${{ GsP: 24, trDsP: -14, trDP: 6 }[id]} ${n(c.x)} ${n(-v)}) translate(${{ GsP: .4, trDsP: -.5, trDP: .2 }[id]} ${{ GsP: -.5, trDsP: .5, trDP: -.1 }[id]})"><path d="M${P(c.x - r * .9, v + r * k * .1)}C${P(c.x - r * .4, v + r * k * .42)} ${P(c.x + r * .1, v - r * k * .06)} ${P(c.x + r * .9, v + r * k * .2)}L${P(c.x + r * .9, v - r * k * .22)}C${P(c.x + r * .3, v - r * k * .5)} ${P(c.x - r * .2, v - r * k * .02)} ${P(c.x - r * .9, v - r * k * .42)}Z" fill="#5f5b5a" opacity=".72" filter="${url('b1')}"/><path d="M${P(c.x - r * .55, v - r * k * .34)}Q${P(c.x + r * .1, v - r * k * .46)} ${P(c.x + r * .5, v - r * k * .66)}" fill="none" stroke="#fff" stroke-width=".5" opacity=".55" filter="${url('b1')}"/></g><path d="${disc}" fill="none" stroke="#fff" stroke-width=".3" opacity=".7" filter="${url('b0')}"/></g>${tint(d, 'data-b="1"')}<path class="over" d="M${P(c.x - r * .6, v - r * k * .3)}A${n(r * .7)} ${n(r * k * .7)} 0 0 1 ${P(c.x + r * .2, v + r * k * .66)}" fill="none" stroke="#fff" stroke-width=".36" stroke-linecap="round" opacity=".6"/><path d="${d}" fill="none" stroke="${url('ol')}" stroke-width=".14" stroke-linejoin="round"/></g></g>`;
      };
      o += tube(S.rod('trill').x0, b + 2, vT, 1.5) + edges(S.rod('trill').x0, b + 2, vT, 1.5) + ball(S.rod('trill').x0, vT, 2);
      o += cast(97.4, vT, 1.45, .7) + cast(107.2, vT, 1.45, .7) + pad('GsP', 168.5, 11.8, vT - .9) + pad('trDsP', 96.4, 9.8, vT + 1.5) + pad('trDP', 106.2, 9.8, vT + 1.5);
      // the thumb cup, under the B flat key
      const c = S.cup('Th'), vc = V(c.th, c.R), H = S.rod('thumb');
      o += `<g class="cup th" data-cup="Th"><g class="open"><path d="${circ(c.x + .1, vc - .75, c.r + .75)}" fill="#050404" opacity=".92" filter="${url('b1')}" ${clip}/></g><g class="closed"><path d="${circ(c.x + .1, vc - .3, c.r + .45)}" fill="#050404" opacity=".9" filter="${url('b0')}" ${clip}/></g><path d="${circ(c.x, vc - .55, c.r)}" fill="${url('wall')}" stroke="#2f2b29" stroke-width=".12"/><path d="${circ(c.x, vc, c.r)}" fill="#dedcdb"/><path d="${circ(c.x, vc, c.r - .55)}" fill="${url('dish')}"/><path d="${circ(c.x, vc, c.r - .55)}" fill="none" stroke="#fff" stroke-width=".22" opacity=".6"/>${tint(circ(c.x, vc, c.r), 'data-b="1"')}<path d="${circ(c.x, vc, c.r)}" fill="none" stroke="${url('ol')}" stroke-width=".14"/></g>`;
      // the thumb keys' rod and their arms, each gripping it
      o += tube(H.x0, H.x1, vH, H.r) + edges(H.x0, H.x1, vH, H.r, .13) + seam(127.4, vH, 1.3) + seam(137, vH, 1.3) + seam(150, vH, 1.3);
      const grip = (x, w) => { const d = `M${P(x - w, vH - 1.3)}L${P(x - w, vH + 1.0)}L${P(x, vH + 2.0)}L${P(x + w, vH + 1.0)}L${P(x + w, vH - 1.3)}Z`; return `${cast(x + w, vH, 1.25, .7)}<path d="${d}" fill="${url('ball')}"/><path d="M${P(x, vH - 1.3)}L${P(x, vH + 2)}L${P(x + w, vH + 1)}L${P(x + w, vH - 1.3)}Z" fill="#37302b" opacity=".5"/><path d="${d}" fill="none" stroke="#35302c" stroke-width=".13"/>`; };
      // the B key: a flat plate with a fine bevel, one soft reflection across it, its arm running in under it
      const RR = (q, r) => { const x0 = T.x0 + q, x1 = T.x1 - q, v0 = T.v0 + q, v1 = T.v1 - q; return `M${P(x0 + r, v1)}L${P(x1 - r, v1)}Q${P(x1, v1)} ${P(x1, v1 - r)}L${P(x1, v0 + r)}Q${P(x1, v0)} ${P(x1 - r, v0)}L${P(x0 + r, v0)}Q${P(x0, v0)} ${P(x0, v0 + r)}L${P(x0, v1 - r)}Q${P(x0, v1)} ${P(x0 + r, v1)}Z`; };
      const plate = RR(0, 2.5), arm = xx => { const d = smooth([[xx - .85, vH - .6, 1], [xx - .8, 6.6], [xx - 1.7, T.v1 - .3, 1], [xx + 1.7, T.v1 - .3, 1], [xx + .8, 6.6], [xx + .85, vH - .6, 1]]), i = K + 'ta' + Math.round(xx); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${rect(xx - 2, xx, 4, 10, 'fill="#d3d0ce"')}${rect(xx, xx + 2, 4, 10, 'fill="#746e67"')}<path d="M${P(xx, 10)}L${P(xx, 4)}" stroke="#fff" stroke-width=".2"/>${rect(xx - 2, xx + 2, T.v1 - .4, T.v1 + .7, 'fill="#1c1816" opacity=".45"')}</g>${tint(d, 'data-b="1"')}<path d="${d}" fill="none" stroke="#35302c" stroke-width=".13"/>`; };
      o += `<g class="key" data-k="T"><path d="${plate}" fill="#000" opacity=".75" filter="${url('b1')}" transform="translate(.35 .75)" ${clip}/>${grip(T.armX, 1.05)}${arm(T.armX)}${grip(131.4, 1.0)}${arm(131.4)}<path d="${plate}" fill="#6f6a66" transform="translate(0 .42)" stroke="#2f2b29" stroke-width=".13"/><path d="${plate}" fill="#e9e7e6"/><clipPath id="${K}tp"><path d="${RR(.2, 2.35)}"/></clipPath><g clip-path="url(#${K}tp)"><path d="${plate}" fill="${url('thumbB')}"/><path d="M${P(T.x0 - .4, .4)}C${P(T.x0 + 3, 2.3)} ${P(T.x1 - 5, 2.9)} ${P(T.x1 + .4, 1.5)}L${P(T.x1 + .4, 2.7)}C${P(T.x1 - 5, 3.9)} ${P(T.x0 + 4, 3.6)} ${P(T.x0 - .4, 2.0)}Z" fill="#3b3736" opacity=".62" filter="${url('b1')}"/></g>${tint(plate, 'data-b="1"')}<path class="over" d="${RR(.5, 2.1)}" fill="none" stroke="#fff" stroke-width=".24" opacity=".6"/><path d="${plate}" fill="none" stroke="${url('ol')}" stroke-width=".15"/></g>`;
      // the B flat key: one curved blade, edge thickness showing, lying clear above the cup
      const wing = smooth(W.outline), idW = K + 'tw';
      o += `<g class="key" data-k="Tb"><path d="${wing}" fill="#0a0807" opacity=".6" filter="${url('b1')}" transform="translate(.55 .85)"/>${grip(W.armX, 1.05)}<path d="${wing}" fill="#5f5955" transform="translate(.12 .45)" stroke="#2f2b29" stroke-width=".13"/><clipPath id="${idW}"><path d="${wing}"/></clipPath><path d="${wing}" fill="${url('wing')}"/><g clip-path="url(#${idW})"><path d="M${P(121.9, 9.6)}C${P(123.0, 6)} ${P(123.6, 2.6)} ${P(125.4, -2.4)}L${P(124.5, -2.2)}C${P(122.6, 1.6)} ${P(122.2, 5.6)} ${P(121.3, 8.6)}Z" fill="#3b3736" opacity=".55" filter="${url('b1')}"/><path d="M${P(121.0, 8.2)}C${P(121.2, 5)} ${P(121.8, 1.8)} ${P(123.9, -1.9)}" fill="none" stroke="#fff" stroke-width=".7" opacity=".9" filter="${url('b0')}"/><path d="${wing}" fill="none" stroke="#fff" stroke-width=".4" opacity=".7" filter="${url('b0')}"/></g>${tint(wing, 'data-b="1"')}<path class="over" d="M${P(118.6, 5.2)}Q${P(120.6, 2.6)} ${P(123.4, -.6)}" fill="none" stroke="#fff" stroke-width=".4" stroke-linecap="round" opacity=".6"/><path d="${wing}" fill="none" stroke="${url('ol')}" stroke-width=".15"/></g>`;
      o += ball(H.x0, vH, 1.9) + ball(H.x1, vH, 1.9);
      return o + '</g>';
    }

    // ----- words -----
    // 'on' a touch, or beside it with a fine line. The Fingers view says which finger; the Names view what flutists call
    // the key: the note it makes as the last finger down (left 1 is B, as on the Virtual Flute)
    const G = S.touches, WORDS = [
      // [key, finger, name, x, u, on the key, where a line runs from]
      ['L1', 'L1', 'B', 112.2, -2.4, 1], ['L2', 'L2', 'A', 139.4, -2.5, 1], ['L3', 'L3', 'G', 161.8, 1.1, 1], ['R1', 'R1', 'F', 186, -2.5, 1], ['R2', 'R2', 'E', 207, -2.1, 1], ['R3', 'R3', 'D', 221.8, -2.1, 1],
      ['Gs', 'L4', 'G♯', 166.6, 18.7, 1], ['Eb', 'R4', 'E♭', 247.2, -9.4, 1],
      ['BbL', 'R1', 'B♭', 160.6, -22.6, 0, [170.9, -14.6]], ['trD', 'R2', 'D', 203.4, -23.4, 0, [200.3, -20.3]], ['trDs', 'R3', 'D♯', 218.6, -23.4, 0, [215.4, -20]],
    ], CUPW = [['Bb', 'B♭', 128.6, 11.6, [131.6, 2.6]], ['Fs', 'F♯', 181.6, 11.6, [179.4, 2.7]], ['EbP', 'E♭', 235.2, 13.4, null]],
      BACKW = [['T', 'LT', 'B', 134.7, .2, 1], ['Tb', 'LT', 'B♭', 120.7, 4.2, 1]], BACKC = [['trDsP', 'D♯', 96.2, 3.8], ['trDP', 'D', 106.1, 3.8], ['GsP', 'G♯', 168.5, 6.2]];
    const flat = (t, s) => t.replace('♭', `<tspan dx="${n(-.16 * s)}">♭</tspan>`).replace('♯', `<tspan dx="${n(-.05 * s)}">♯</tspan>`);
    const txt = (x, u, t, s, cls, extra = '') => `<text class="${cls}" x="${n(x)}" y="${n(-u + s * .36)}" font-size="${s}" ${extra}>${flat(t, s)}</text>`;
    function wordsMarkup() {
      let f = '', m = '';
      const one = ([k, fi, na, x, u, on, from], off) => {
        const s = on ? 4.1 : 3.8, line = from ? `<path class="lead" d="M${P(from[0], from[1])}L${P(x + (from[0] < x ? -1.6 : 1.9), u + 1.2)}"/>` : '';
        const cls = on ? 'on' : 'off', d = `data-k="${k}"`;
        const word = t => `<g ${d} class="word">${line}${txt(x, u, t, s, cls)}</g>`;
        f += word(fi); m += word(na);
      };
      WORDS.forEach(w => one(w));
      for (const [k, na, x, u, from] of CUPW) m += `<g data-cup="${k}" class="word">${from ? `<path class="lead" d="M${P(from[0], from[1])}L${P(x + (from[0] < x ? -1.2 : 1.2), u - 2)}"/>` : ''}${txt(x, u, na, 3.6, 'off')}</g>`;
      let fb = '', mb = ''; for (const [k, fi, na, x, u] of BACKW) { fb += `<g data-k="${k}" class="word">${txt(x, u, fi, k === 'Tb' ? 3.4 : 4.1, 'on')}</g>`; mb += `<g data-k="${k}" class="word">${txt(x, u, na, k === 'Tb' ? 3.4 : 4.1, 'on')}</g>`; }
      for (const [k, na, x, u] of BACKC) mb += `<g data-cup="${k}" class="word">${txt(x, u, na, 3.4, 'on')}</g>`;
      const T = `transform="translate(${BACK.dx} ${BACK.y})"`;
      return `<g class="words fingers">${f}<g ${T}>${fb}</g></g><g class="words names">${m}<g ${T}>${mb}</g></g><text class="cap" x="${n(BACK.x1 + BACK.dx + 3.4)}" y="${n(BACK.y + 1.4)}" font-size="4">Back</text>`;
    }

    // ----- put it together -----
    const css = `<style>
      .${K}r .tint{opacity:0}
      .${K}r .down>.tint,.${K}r .down .moves>.tint,.${K}r .shut>.tint{opacity:.8}
      .${K}r .over{display:none}.${K}r .down>.over,.${K}r .down .moves>.over,.${K}r .shut>.over{display:inline}
      .${K}r .closed{display:none}.${K}r .cup.shutp .open{display:none}.${K}r .cup.shutp .closed{display:inline}
      .${K}r .padup{display:none}.${K}r .lift .padup{display:inline}.${K}r .lift.rest .moves{transform:translateY(-.85px)}.${K}r .lift.eb .moves{transform:translateY(-.8px)}
      .${K}r .lift .moves>.tint{opacity:0}
      .${K}r .words{display:none;font-family:Arial,Helvetica,sans-serif;font-weight:700;text-anchor:middle}
      .${K}r.fingers .words.fingers,.${K}r.names .words.names{display:inline}
      .${K}r .words .on{fill:#1f2937;paint-order:stroke;stroke:rgba(246,246,248,.82);stroke-width:1px;stroke-linejoin:round}.${K}r .words .off{fill:#4b5563}
      .${K}r .words .down .on{fill:var(--pc-text,#fff);stroke:none}
      .${K}r .words .lead{fill:none;stroke:#94a3b8;stroke-width:.3}
      .${K}r .cap{font-family:Arial,Helvetica,sans-serif;font-weight:700;fill:#4b5563}
    </style>`;
    const front = S.cups.filter(c => Math.abs(c.th) < 90 && c.id !== 'EbP');
    html = css + defs + `<g class="${K}r root">` +
      ribMarkup() + headMarkup() + woodMarkup('main', S.wood[0], S.wood[1]) + (opt.noStamp ? '' : stamp()) + footRing() + stripMarkup() +
      `<path d="M${P(74.5, 8.6)}L${P(74.5, -8.6)}" stroke="#000" stroke-width=".5" opacity=".5"/>` +
      rodsMarkup() + eFlatMarkup() +
      front.map(cupMarkup).join('') + gSharpMarkup() + sideKeys() + S.discs.map(discMarkup).join('') +
      (opt.bare ? '' : backMarkup() + wordsMarkup()) + '</g>';
    svg.innerHTML = html;
    if (!opt.bare) svg.setAttribute('viewBox', VIEW.join(' '));
    const root = svg.querySelector('.root');
    // (the back view's own colours run from its own left to right)
    root.querySelectorAll('.back .tint').forEach(e => e.setAttribute('fill', url('note')));

    let mode = 'keys';
    const api = {
      viewBox: VIEW.slice(), svg,
      setKeys(keys, note) {
        keys = keys || new Set();
        const shut = S.linkage(keys), rest = S.linkage(new Set()), on = !!note;
        root.querySelectorAll('.key[data-k], .word[data-k]').forEach(e => e.classList.toggle('down', on && keys.has(e.dataset.k)));
        root.querySelectorAll('.cup[data-cup]').forEach(e => {
          const id = e.dataset.cup, was = rest.has(id), is = shut.has(id);
          e.classList.toggle('shutp', is && !was); e.classList.toggle('shut', on && is && !was); e.classList.toggle('lift', was && !is);
        });
        root.querySelectorAll('.word[data-cup]').forEach(e => e.classList.toggle('down', on && shut.has(e.dataset.cup) && !rest.has(e.dataset.cup)));
        const c0 = note ? note.color : '#888', c1 = note ? note.upperColor || note.color : '#888';
        svg.querySelectorAll('.n0').forEach(e => e.setAttribute('stop-color', c0)); svg.querySelectorAll('.n1').forEach(e => e.setAttribute('stop-color', c1));
        root.style.setProperty('--pc-text', note && note.text || '#fff');
      },
      setLabels(m) { mode = m; root.classList.toggle('fingers', m === 'fingers'); root.classList.toggle('names', m === 'names'); },
      get labels() { return mode; },
    };
    api.setKeys(new Set(), null);
    return api;
  }

  global.Piccolo2D = { create, VIEW };
})(typeof window !== 'undefined' ? window : globalThis);
