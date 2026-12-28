/*
 * oboe-shape.js: the measurements of the oboe, read by BOTH pictures (the flat drawing, oboe-2d.js, and the 3D model,
 * oboe-3d.js) and by the Orchestra Pit's seat (_tools/seat.mjs). Fix a number here and every picture follows.
 *
 * The instrument: an oboe in C, full conservatoire system, semi-automatic octave keys, with a 3rd octave key, after
 * the Howarth of London XM in the design document's photo A (virtual-orchestra/_docs/oboe/). Every position below was
 * measured on that photograph, front and back, under a millimetre grid (_tools/grid.html).
 *
 * THE FRAME (the design document's):
 *   s   millimetres DOWN the instrument from the top of the cap (0) to the bell's rim (600); the reed's tip is at -50
 *   u   millimetres across, seen from the FRONT: + = the PLAYER'S LEFT (the viewer's right)
 *   v   the same seen from the BACK: + = the player's RIGHT (so v = -u); pieces marked back: true are given in v
 *   θ   round the tube: 0 = front (the finger plates), +90 = the player's left, 180 = back (thumbs), -90 = right
 *   In 3D: x = s, y = u, z = toward the front.
 *
 * A KEY here is one rigid piece of the mechanism: a touch (what a finger presses), a finger plate, or a pad cup with
 * its arm. Each lists its pieces as the front photograph shows them:
 *   ['cup', u, s, r, {th, lift}]            a pad cup: th = where it sits round the tube (else worked out from u)
 *   ['plate', u, s, r, {perf, ring}]        a finger plate (perf = its small hole; ring = an open ring, the hole's radius)
 *                                           (waist: the share of its length by which it has narrowed to w1; strap: a flat strap, not a round bar; zz: [z0, z1]: in 3D the arm climbs from depth z0 at its first point to z1 at its last)
 *   ['arm', [[u, s], ...], w0, w1, {tip}]   a flat arm along a line, w0 wide at its start and w1 at its end; tip: 'a' / 'b' /
 *                                           'ab' = pointed there
 *   ['shape', [[u, s], ...], {...}]         a touch plate with this outline (a smooth closed curve)
 *   ['disc', u, s, rx, ry, {...}]           a round or oval touch
 *   ['ball', u, s, r]  ['screw', u, s, r]  ['cork', u, s, w, h]  ['stub', u0, u1, s, r]  ['box', u0, u1, s0, s1]
 *   (a piece's last entry may be options; { only: '2d' | '3d' } keeps it to one of the two pictures)
 *   (a cup with over: true has its arm running right across its back; an arm with cap: 'round' has rounded ends;
 *   a touch with flat: true is a flat plate with a rim, not a dome; z: a piece's own depth in front of the axis)
 *   A piece that stands clear of the tube carries where it is in depth: plane: [face°, z] = lying in a plane that
 *   faces `face` degrees round from the front, its middle z mm in front of the instrument's axis. Everything else
 *   follows the tube (zOf below).
 */
(function (global) {
  'use strict';
  const S = {};

  S.about = 'Oboe in C, full conservatoire system, semi-automatic octaves, 3rd octave key (after the Howarth XM)';
  S.length = 600;                                   // cap to bell rim; the reed adds 50

  // ----- the body: its outside radius down the instrument -----
  // As measured on the photograph: [s, radius]. A third value of 1 marks a real corner (an edge the lathe cut: the
  // cap's ledge and its groove, the ends of the joints, the edges of the bell's two raised bands). Between corners the
  // outline is a smooth curve through the measured points: profile, below, is that curve at close steps.
  S.measured = [
    [0, 4.5, 1], [1.5, 5.15], [3.0, 6.4], [4.0, 7.7], [4.4, 8.5, 1], [5.4, 8.95, 1],                                        // the cap: a cove up to a small ledge
    [5.9, 9.8], [6.8, 11.2], [8.4, 12.3], [10.6, 12.85], [13.0, 13.0], [14.7, 12.95, 1], [15.0, 12.65, 1], [15.2, 10.5, 1],    // its round dome, undercut sharply
    [16.4, 10.05], [17.6, 10.05], [18.1, 10.35, 1], [18.6, 10.9], [19.3, 11.2], [20.0, 10.9], [20.5, 10.35, 1], [21.2, 10.05], [22.8, 9.9, 1],          // a cove and a bead
    [82.3, 10.15], [120, 10.3], [163.7, 10.55], [180, 10.8], [200, 11.15], [220, 11.5], [232.6, 11.7, 1], [236.3, 11.7, 1],    // upper joint: a straight, gentle cone (the old numbers had taken the shadow beside the rods for wood)
    [240.5, 11.65, 1], [273.2, 11.75], [310.8, 11.95], [340, 12.2], [364, 12.4], [420, 12.9], [460, 13.1], [475.1, 13.15, 1],                     // lower joint
    [482.9, 13.45, 1], [520.5, 14.25], [529.9, 14.8, 1], [531.9, 15.3, 1], [532.3, 16.6, 1], [532.9, 17.2], [534.0, 17.35], [535.0, 17.2], [535.6, 16.85, 1],   // the bell's shoulder: one bead, the bell wider below it
    [542.4, 16.9], [554.2, 17.1, 1], [554.6, 18.0], [555.3, 18.4], [556.2, 18.45], [557.0, 18.2], [557.5, 17.6, 1],          // the second bead
    [558.0, 17.4],
    [563, 17.6], [568, 18.25], [572.5, 19.1], [576.5, 20.2], [580, 21.55], [582.8, 22.65], [584.8, 23.4, 1],           // the flare, a long easy curve out to
    [585.15, 24.15, 1], [585.5, 24.3, 1], [588, 24.4], [591.4, 24.25], [594.2, 23.8], [596.7, 22.75], [598.5, 21.2], [599.6, 19.4], [600, 18.0, 1],   // the lip: a sharp edge, its own band, rolling under
  ];
  S.profile = (function (M) {
    // a centripetal Catmull-Rom curve from p1 to p2 (it does not overshoot the way the plain one does)
    const cr = (p0, p1, p2, p3, t) => {
      const d = (a, b) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])) || 1e-6;
      const t1 = d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3), tt = t1 + (t2 - t1) * t;
      const L = (a, b, ta, tb) => [(tb - tt) / (tb - ta) * a[0] + (tt - ta) / (tb - ta) * b[0], (tb - tt) / (tb - ta) * a[1] + (tt - ta) / (tb - ta) * b[1]];
      const A1 = L(p0, p1, 0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
      return L(L(A1, A2, 0, t2), L(A2, A3, t1, t3), t1, t2);
    };
    const out = [[M[0][0], M[0][1]]];
    let i = 0;
    while (i < M.length - 1) {
      let j = i + 1; while (j < M.length - 1 && !M[j][2]) j++;          // the run from one corner to the next
      const run = M.slice(i, j + 1);
      for (let k = 0; k < run.length - 1; k++) {
        const p1 = run[k], p2 = run[k + 1];
        const p0 = run[k - 1] || [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]], p3 = run[k + 2] || [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
        const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const n = run.length < 3 ? 1 : Math.max(1, Math.ceil(len / (len > 30 ? 3 : 0.6)));
        for (let q = 1; q <= n; q++) { const pt = q === n ? [p2[0], p2[1]] : cr(p0, p1, p2, p3, q / n); if (pt[0] > out[out.length - 1][0] + 1e-4) out.push([Math.round(pt[0] * 100) / 100, Math.round(pt[1] * 1000) / 1000]); }
      }
      i = j;
    }
    return out;
  })(S.measured);
  S.R = function (s) {
    const P = S.profile;
    if (s <= P[0][0]) return P[0][1];
    if (s >= P[P.length - 1][0]) return P[P.length - 1][1];
    let lo = 0, hi = P.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (P[mid][0] <= s) lo = mid; else hi = mid; }
    const t = (s - P[lo][0]) / (P[hi][0] - P[lo][0]);
    return P[lo][1] + (P[hi][1] - P[lo][1]) * t;
  };
  // The inside of the bell, from the rim up (it shows from below): the lip turns in, the bore opens behind it
  S.bellInside = [[600, 17.8], [599.7, 17.1], [598.8, 16.7], [597, 17.0], [593, 18.6], [588, 19.4], [582, 18.4], [574, 15.9], [562, 12.9], [545, 10.9], [520, 9.6], [492, 8.8]];
  S.joints = { upper: [0, 236.3], lower: [236.3, 475.1], bell: [475.1, 600] };
  S.jointOf = s => s < 236.3 ? 'upper' : s < 475.1 ? 'lower' : 'bell';
  // Plated rings at the joints: [s0, s1, radius, joint]
  S.rings = [[233.1, 236.2, 12.35, 'upper'], [236.4, 239.5, 12.35, 'lower'], [472, 478, 13.75, 'bell']];
  // Tenons, hidden until the oboe is taken apart: [s0, s1, radius, joint]
  S.tenons = [[236.3, 254.3, 7.6, 'upper'], [475.1, 491.1, 8.6, 'lower']];
  // The reed: the cane's two blades (flat faces front and back), the thread over the staple, the cork that goes into the cap
  S.reed = {
    tip: -50, thread: [-25, -11], cork: [-11, 20], socket: 3.5,
    cane: [[-50, 3.5], [-48.5, 3.55], [-44, 3.32], [-37, 2.92], [-30, 2.52], [-25, 2.25]],  // [s, half width seen from the front]: it fans out to the tip
    thick: [[-50, 0.3], [-46, 0.62], [-38, 1.3], [-30, 1.95], [-25, 2.3]],                  // [s, half thickness seen from the side]
    threadR: [[-25.6, 2.3], [-24.6, 2.6], [-21, 2.85], [-16, 3.1], [-12, 3.3], [-11, 3.25]],
    corkR: 3.45,
  };

  // ----- depth: how far in front of the axis a piece lies that follows the tube -----
  // On the tube it rides h above the wood; out past the tube's edge it comes round to the side, where the long rods run.
  // (a = how far across, in tube radii: a circle to 0.8, then a smooth curve down to the instrument's middle plane at 1.5)
  S.zOf = function (u, s, h) {
    const Rk = S.R(s) + (h || 0), a = Math.abs(u) / Rk;
    if (a <= 0.8) return Rk * Math.sqrt(1 - a * a);
    if (a >= 1.5) return -Rk * 0.35 * (a - 1.5);
    const t = (a - 0.8) / 0.7, t2 = t * t, t3 = t2 * t;
    return Rk * ((2 * t3 - 3 * t2 + 1) * 0.6 + (t3 - 2 * t2 + t) * 0.7 * -1.3333 + (t3 - t2) * 0.7 * -0.35);
  };

  // ----- the rods (hinge tubes on steel rods): along the instrument unless t: true (across it) -----
  // [id, joint, u, s0, s1, radius]  ·  across: [id, joint, s, u0, u1, radius]
  S.rods = [
    ['ULt', 'upper', 11.4, 34.5, 93, 0.9],        // player's left, top: the side octave key's
    ['UR', 'upper', -15.8, 69.3, 228.4, 1.1],       // player's right, the long one: the plates, the vents, the thumb keys
    ['URi', 'upper', -12.9, 75, 113, 0.8],        // a second, inside it
    ['URj', 'upper', -13, 137, 148.5, 0.8],
    ['UT', 'upper', 4.4, 89.6, 120.3, 1.5],       // the trill pads' axle, on the front
    ['UL', 'upper', 14.8, 97.5, 178, 0.9],        // player's left: the trill touches' rods
    ['ULa', 'upper', 13.6, 175.4, 200.5, 1.0],
    ['ULb', 'upper', 15.9, 178, 200.5, 0.7],
    ['UA', 'upper', 1.7, 207.2, 220.8, 1.5],      // the left G♯ key's axle, on the front
    ['LR', 'lower', -15.2, 243, 325, 1.1],        // player's right: the right hand's plates, on down to the open ring
    ['LRo', 'lower', -21.7, 294, 326, 1.0],
    ['LRa', 'lower', -11, 296.6, 311, 1.3],       // the F key's short axle
    ['LF1', 'lower', 1.7, 333.4, 460.3, 1.45],    // the two long rods down the front
    ['LF2', 'lower', -4.4, 341.2, 418, 1.2],
    ['LL1', 'lower', 12.5, 243, 345, 0.9],        // player's left
    ['LL2', 'lower', 14.6, 243, 312, 0.9],
    ['LLo', 'lower', 18.1, 256.8, 462.4, 0.9],      // the long rod of the low B and B♭ keys, into the bell bridge
    ['BR', 'bell', 1.6, 476.5, 526.2, 1.4],       // the bell's two keys
  ];
  S.axles = [
    ['XK', 'upper', 62.6, -5.6, 5.6, 1.0],        // the octave link's rocker
    ['XE', 'lower', 378.5, 5.2, 15, 1.25],        // the E♭ key's
    ['XC', 'lower', 435.7, 5.2, 15.2, 1.25],      // the C♯ key's
  ];
  S.rod = id => { const r = S.rods.find(r => r[0] === id); return r ? { id, joint: r[1], u: r[2], s0: r[3], s1: r[4], r: r[5] } : null; };

  // ----- the posts' ball tops: [u, s, radius] (each stands on the wood under it) -----
  S.posts = [
    [6.2, 32.8, 2.0], [9.9, 32.6, 2.3], [-5.6, 62.6, 2.5], [5.6, 62.6, 2.5], [-15.8, 69.3, 2.5], [-12.6, 74.6, 1.7], [-13, 149.4, 1.7],
    [4.1, 89.6, 2.7], [4.6, 120.3, 2.6], [8.1, 97.7, 2.0], [11.8, 98, 2.5], [-15.6, 115.4, 2.6], [-9.6, 115.4, 2.1],
    [-14.2, 138, 2.4], [12.2, 158.4, 2.6], [-16.8, 153.6, 2.0], [-14.3, 156.2, 2.0], [11.8, 166.8, 2.5], [-15.2, 170, 2.3],
    [-15.4, 185, 2.2], [-14.3, 207.8, 2.4], [1.6, 207.2, 2.6], [1.8, 220.8, 2.5], [-15.6, 227.9, 2.5], [-10.6, 228, 2.1], [10.4, 229, 2.0],
    [14.7, 200.9, 2.1], [14.6, 176.8, 2.2], [12.6, 225.2, 1.5], [14.9, 226.6, 1.5], [13.5, 244.6, 2.3], [-15.2, 244.8, 2.3],
    [-15.2, 263, 2.3], [-10.6, 262.6, 2.2], [-16.4, 281, 2.3], [-12.6, 283.6, 2.0], [11, 284.6, 2.5],
    [-7.8, 296.2, 2.1], [-11, 296.6, 2.4], [-11.2, 311.2, 2.3], [-8, 311, 2.0], [10.4, 305.8, 2.3], [13.6, 306.4, 2.2], [12.6, 311.6, 2.2],
    [1.4, 333.4, 2.6], [5.2, 338.2, 2.3], [-3.6, 341.2, 2.5], [15.6, 338.4, 2.2], [-2.7, 375.6, 2.2],
    [5.2, 378.6, 2.3], [15, 378.4, 2.3], [1.6, 404.6, 2.5], [-4, 418, 2.6], [5.2, 435.8, 2.4], [15.2, 435.6, 2.4], [1.2, 460.3, 2.6], [17, 464.3, 1.9],
    [1.2, 476.2, 2.0], [1.2, 526.2, 2.6],
  ];

  // ----- the keys -----
  // kind: 'plate' a finger plate · 'touch' pressed by a finger · 'pad' moved only by other keys · 'fixed' never moves
  // axis: the rod it turns on; or { across: [s, u, z] } a pin across the instrument (z 0 = where the rods ride);
  //       or { along: [u, s0, s1] } its own hinge along the instrument; or { line: [[s, u, z], [s, u, z]] } any line.
  //       (angle is how far a touch turns, in degrees; a pad or a plate turns just far enough to seat)
  // at: where its label points · side: which side of the picture the label stands ('L' / 'R' as the viewer sees it)
  const tear = (ax, ay, bx, by, w, wn, wf) => {            // a teardrop outline: (ax, ay) the round end, (bx, by) the neck
    wf = wf || 0.3;
    const L = Math.hypot(bx - ax, by - ay), d = [(bx - ax) / L, (by - ay) / L], e = [-d[1], d[0]], aW = wf * L, out = [], back = [];
    const hw = a => a <= aW ? w / 2 * Math.sqrt(Math.max(0, 1 - Math.pow((aW - a) / aW, 2))) : wn / 2 + (w - wn) / 2 * (1 + Math.cos(Math.PI * Math.min(1, (a - aW) / (L - aW)))) / 2;
    const P = (a, b) => [ax + d[0] * a + e[0] * b, ay + d[1] * a + e[1] * b];
    out.push(P(0, 0));
    for (let k = 1; k <= 6; k++) { const a = aW - aW * Math.cos(k / 6 * Math.PI / 2); out.push(P(a, hw(a))); back.push(P(a, -hw(a))); }
    for (let k = 1; k <= 5; k++) { const a = aW + (L - aW) * k / 5; out.push(P(a, hw(a))); back.push(P(a, -hw(a))); }
    return out.concat(back.reverse());
  };
  S.tear = tear;
  // a round button whose neck flows out of it: (cx, cy) r the button, (ex, ey) the neck's end, w its width there
  const knob = (cx, cy, r, ex, ey, w) => {
    const t = Math.atan2(ey - cy, ex - cx), d = [Math.cos(t), Math.sin(t)], e = [-d[1], d[0]], L = Math.hypot(ex - cx, ey - cy), out = [];
    for (let k = 0; k <= 11; k++) { const a = t + 0.72 + (2 * Math.PI - 1.44) * k / 11; out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    const P = (a, b) => [cx + d[0] * a + e[0] * b, cy + d[1] * a + e[1] * b], hw = a => w / 2 + (r * 0.66 - w / 2) * Math.pow(Math.max(0, 1 - (a - r * 0.75) / (L * 0.62 - r * 0.75)), 1.7);
    const at = [0.4, 0.52, 0.66, 0.82, 1].map(k => L * k);
    for (const a of at) out.push(P(a, -hw(a)).concat(a === L ? [1] : []));
    for (const a of at.slice().reverse()) out.push(P(a, hw(a)).concat(a === L ? [1] : []));
    return out;
  };

  S.keys = [
    /* ================= UPPER JOINT, front ================= */
    // The side octave key and the top vent it opens: one piece on the player's-left rod
    { id: 'OCT2', kind: 'touch', joint: 'upper', name: 'Side octave key', finger: 'L1', hint: 'the side of the left first finger',
      axis: 'ULt', angle: 9, at: [18.4, 118], side: 'R', carries: 'V2',
      pieces: [
        ['shape', [[17.7, 96.4], [16.4, 100], [15.6, 108], [15.0, 116], [14.8, 122], [15.5, 128], [17.2, 131.8], [18.5, 132.5], [20.4, 130.6], [21.6, 126], [21.8, 121], [21.2, 114], [20.4, 106], [19.6, 99.5], [19.1, 96.6]], { plane: [38, 2], dome: 1.2, twist: -13 }],
        ['arm', [[9.9, 94], [19.4, 94]], 2.4, 2.4, { z: 3.5 }], ['arm', [[18.9, 93], [18.6, 97.6]], 2.2, 2.6, { z: 3.2 }],
        ['arm', [[13.4, 47.5], [2.6, 47.5]], 2.5, 2.5, { tip: 'a' }], ['screw', 0.2, 47.4, 1.7, { h: 4.5 }], ['cork', 2.2, 47.5, 1.2, 2.2],
        ['arm', [[13.6, 37.3], [-0.1, 37.3], [-0.1, 31.6]], 2.4, 2.3, { tip: 'a', corner: true }],
        ['cup', -0.2, 29.2, 3.6, {}],
      ] },
    // The link that holds the first octave vent shut while the side key is down: a little rocker on two posts
    { id: 'LINK', kind: 'fixed', joint: 'upper', name: 'Octave link',
      pieces: [['arm', [[0.1, 47.4], [0, 73]], 2.4, 2.4, { h: 4.0 }]] },
    { id: 'V1', kind: 'pad', joint: 'upper', name: '1st octave vent', axis: 'UR', angle: 5, rest: 'closed',
      pieces: [['arm', [[-17.8, 73.4], [0.3, 73.4]], 2.5, 2.5, { tip: 'a' }], ['arm', [[0.2, 73.4], [0.2, 77.2]], 2.4, 2.4, {}], ['screw', 0.1, 72.9, 1.5, { h: 4.5 }], ['cup', 0.2, 79.6, 3.7, {}]] },
    { id: 'V3', kind: 'pad', joint: 'upper', name: '3rd octave vent', axis: 'URi', angle: 7, rest: 'closed',
      pieces: [['arm', [[-15.8, 93.3], [-10.6, 93.3]], 1.4, 2.6, { tip: 'a' }], ['cup', -8.3, 93.3, 3.8, {}]] },
    { id: 'PD', kind: 'pad', joint: 'upper', name: 'D trill pad', axis: 'UT', angle: 6, rest: 'closed',
      pieces: [['arm', [[16.4, 102.6], [-0.4, 102.6], [-5.0, 107.4]], 2.4, 2.5, { corner: true }], ['cup', -6.3, 108.4, 3.9, {}]] },
    { id: 'PCT', kind: 'pad', joint: 'upper', name: 'C♯ trill pad', axis: 'UT', angle: 6, rest: 'closed',
      pieces: [['arm', [[16.2, 114.7], [-0.4, 114.7], [-5.0, 119.4]], 2.4, 2.5, { corner: true }], ['cup', -6.3, 120.3, 4.0, {}]] },
    { id: 'L1', kind: 'plate', joint: 'upper', name: 'B key', finger: 'L1', hint: 'left first finger; rolls down onto the ledge for the half-hole',
      axis: 'UR', angle: 3.6, at: [0.4, 133.8], side: 'R',
      pieces: [
        ['arm', [[-17.6, 134.2], [-3.9, 133.8]], 1.7, 7.8, { tip: 'a', flare: true }],
        ['shape', [[-2.0, 138.0], [-2.3, 139.7], [-4.2, 140.8, 1], [-3.75, 142.2], [-3.7, 143.8], [-2.6, 145.2], [0.4, 145.7], [3.4, 145.2], [4.5, 143.8], [4.55, 142.2], [5.0, 140.8, 1], [3.1, 139.7], [2.8, 138.0], [0.4, 137.4]], { h: 0.6, dome: 0.2, ledge: true, only: '2d' }],
        ['shape', [[-2.1, 137.8], [-2.2, 139.4], [-3.0, 140.7], [-3.8, 142.0], [-3.75, 143.7], [-2.5, 145.1], [0.4, 145.6], [3.3, 145.1], [4.55, 143.7], [4.6, 142.0], [3.8, 140.7], [3.0, 139.4], [2.9, 137.8], [0.4, 137.2]], { h: 0.6, dome: 0.12, flat: true, ledge: true, only: '3d' }],
        ['plate', 0.4, 133.8, 5.9, { perf: 1.0 }],
      ] },
    { id: 'TRD', kind: 'touch', joint: 'upper', name: 'C–D trill key', finger: 'L2', hint: 'between the first and second fingers',
      axis: 'UL', angle: 14, at: [10.6, 149.2], side: 'R',
      pieces: [['shape', [[6.6, 150.4], [8.2, 148.4], [11, 147], [14.4, 146.2], [17, 145.4], [17.5, 146.6], [16, 148.7], [13.8, 150.8], [11, 151.8], [8.2, 151.6]], { plane: [28, 7.5], dome: 0.6 }], ['arm', [[14.8, 151.2], [13.0, 149.6]], 2.2, 2.6, { z: 5, zz: [4.0, 6.6], cap: 'round', only: '3d' }]] },
    { id: 'VC', kind: 'pad', joint: 'upper', name: 'C vent', axis: 'UR', angle: 5, rest: 'closed',
      pieces: [['arm', [[-17.6, 150.6], [-2.8, 150.5]], 1.7, 2.8, { tip: 'a' }], ['cup', 0.3, 150.4, 3.75, {}]] },
    { id: 'L2', kind: 'plate', joint: 'upper', name: 'A key', finger: 'L2', hint: 'left second finger',
      axis: 'UR', angle: 3.6, at: [0, 164.3], side: 'R',
      pieces: [['arm', [[-17.6, 164.6], [-4.3, 164.3]], 1.7, 7.8, { tip: 'a', flare: true }], ['plate', 0, 164.3, 5.95, { perf: 1.5 }]] },
    { id: 'TRC', kind: 'touch', joint: 'upper', name: 'C♯ trill key', finger: 'L3', hint: 'between the second and third fingers',
      axis: 'ULa', angle: 14, at: [10.6, 176.6], side: 'R',
      pieces: [['shape', [[6.6, 177.6], [8.2, 175.6], [11, 174.2], [14.4, 173.5], [17, 172.9], [17.5, 174.1], [16, 175.9], [13.8, 177.9], [11, 178.9], [8.2, 178.8]], { plane: [28, 8], dome: 0.6 }], ['arm', [[13.6, 178.6], [12.6, 176.8]], 2.2, 2.6, { z: 6, zz: [6.0, 7.4], cap: 'round', only: '3d' }]] },
    { id: 'VBb', kind: 'pad', joint: 'upper', name: 'B♭ vent', axis: 'UR', angle: 5, rest: 'closed',
      pieces: [['arm', [[-17.6, 180], [-2.8, 179.8]], 1.7, 2.8, { tip: 'a' }], ['cup', 0.3, 179.7, 3.75, {}]] },
    { id: 'L3', kind: 'plate', joint: 'upper', name: 'G key', finger: 'L3', hint: 'left third finger',
      axis: 'UR', angle: 3.6, at: [0, 197.9], side: 'R',
      pieces: [['arm', [[-17.6, 198.3], [-4.3, 197.9]], 1.7, 7.8, { tip: 'a', flare: true }], ['plate', 0, 197.9, 5.9, { perf: 1.5 }]] },
    // The left little finger's four keys
    { id: 'LGs', kind: 'touch', joint: 'upper', name: 'G♯ key', finger: 'L4', hint: 'left little finger: the top, longest key',
      axis: 'UA', angle: 6, at: [19, 203.6], side: 'R',
      pieces: [
        ['shape', [[1.5, 210.4], [5.4, 206.9], [10, 203.4], [16, 200.6], [22, 199.5], [25.6, 200.5], [26.8, 202.6], [25.6, 205.4], [21, 207.6], [15, 208.9], [10, 209.8], [6, 211.7], [1.7, 214.2]], { plane: [14, 10.5], dome: 1.1 }],
        ['arm', [[-17.6, 217.3], [10.0, 217.3]], 2.6, 2.3, { tip: 'a' }], ['ball', 10.4, 217.3, 1.75],
      ] },
    // The left little finger's three low keys belong to the LOWER joint: each is one lever from its touch (beside the foot
    // of the upper joint) down across the joint to the pivot block at s 250-262, where it rocks on a pin across.
    { id: 'LEb', kind: 'touch', joint: 'lower', name: 'Left E♭ key', finger: 'L4', hint: 'left little finger: the small inner key',
      axis: { across: [252.6, 18.2, 5] }, angle: 4.5, at: [14.8, 215.6], side: 'R',
      pieces: [['shape', [[10.8, 215.5], [11.8, 212.6], [14.5, 211.4], [17.6, 212.4], [19.6, 215.2], [19.6, 219], [18.6, 222.4], [16.4, 220.6], [13, 219.4], [11.2, 217.8]], { plane: [18, 9], dome: 0.2, flat: true }],
        ['arm', [[15.4, 217.8], [17.0, 221.4], [18.0, 225], [18.2, 230], [18.2, 251.6]], 7.0, 2.9, { z: 5, thick: 1.2, smooth: true, cap: 'round', waist: 0.34, strap: 1 }]] },
    { id: 'LB', kind: 'touch', joint: 'lower', name: 'Low B key', finger: 'L4', hint: 'left little finger: the middle key',
      axis: { across: [252.6, 22, 4] }, angle: 4.5, at: [31, 212], side: 'R',
      pieces: [['shape', [[20.8, 216.4], [22, 213.2], [25, 211.0], [28.5, 209.5], [32, 208.5], [34.9, 208.4], [36.2, 209.2], [35.5, 211.2], [33.6, 214.0], [30.6, 216.4], [27, 217.8], [24, 218.8], [22, 218.6]], { plane: [18, 5], dome: 1.0 }],
        ['arm', [[25.8, 214.8], [23.4, 218.4], [22.2, 222.4], [22.0, 228], [22.0, 251.6]], 7.6, 2.9, { z: 4, thick: 1.2, smooth: true, cap: 'round', waist: 0.42, strap: 2 }]] },
    { id: 'LBb', kind: 'touch', joint: 'lower', name: 'Low B♭ key', finger: 'L4', hint: 'left little finger: the lowest, outer key',
      axis: { across: [252.6, 25, 3] }, angle: 4.5, at: [35.6, 221.6], side: 'R',
      pieces: [['shape', [[25, 227.4], [26, 222.6], [30.4, 218.8], [35, 216.9], [39.4, 216.5], [41.5, 217.3], [41.1, 219.3], [39.4, 222.2], [36.6, 225.2], [33, 227.6], [28.6, 229]], { plane: [18, 2.5], dome: 1.0 }],
        ['arm', [[30.6, 223.8], [27.6, 227.0], [25.8, 230.8], [25.2, 236], [25.1, 258.6]], 8.6, 4.2, { z: 2.3, thick: 1.2, smooth: true, cap: 'round', waist: 0.5, strap: 3 }], ['cork', 29.8, 218.2, 2.0, 1.2, { z: 4.2, face: 18, s3: [216.0, 220.0] }]] },
    { id: 'PGs', kind: 'pad', joint: 'upper', name: 'G♯ pad', axis: 'UR', angle: 5, rest: 'closed',
      pieces: [['arm', [[-17.8, 224.9], [-6.8, 224.9], [-3.4, 226.4]], 2.5, 2.6, { tip: 'a' }], ['arm', [[-1.4, 229.8], [-0.6, 232.4], [-0.7, 234.6], [-1.6, 237.1]], 2.4, 2.4, { bridge: true, cap: 'round' }],
        ['cup', -0.3, 227.3, 3.6, {}], ['cork', 0.6, 227.9, 2.8, 2.8, { h: 2.5 }], ['screw', -1.6, 229.2, 1.25]] },
    { id: 'RGs', kind: 'touch', joint: 'upper', name: 'Side G♯ key', finger: 'R1', hint: 'the side of the right first finger',
      axis: 'UR', angle: 10, at: [-24.2, 242], side: 'L',
      pieces: [['shape', [[-20.4, 226.4], [-20.6, 230], [-21.3, 236], [-21.2, 243], [-21.9, 249.6], [-23.6, 254.6], [-25, 255.6], [-26.2, 253], [-27.4, 247.6], [-27.6, 240], [-26, 233], [-22.8, 227.6]], { plane: [-25, 6], dome: 1.3, twist: 24 }],
        ['arm', [[-15.4, 225.6], [-18.6, 225.7], [-20.6, 226.8], [-21.7, 229.4], [-22.0, 231.6]], 2.2, 3.0, { z: 5.8, zz: [4.4, 6.0], smooth: true, cap: 'round' }]] },
    { id: 'RA', kind: 'touch', joint: 'upper', name: 'Small side key', finger: 'R1', hint: 'a trill touch hooked over the side G♯ key',
      axis: 'UR', angle: 8, at: [-23.6, 225], side: 'L',
      pieces: [['arm', [[-15.2, 223.6], [-23, 224.8]], 2.0, 1.6, { z: 6.6, zz: [5, 7.6] }], ['disc', -23.6, 225, 2.35, 2.35, { plane: [-38, 8], dome: 0.9 }]] },
    // Fixed fittings of the upper joint
    { id: 'UFIX', kind: 'fixed', joint: 'upper', name: 'Rods and posts',
      pieces: [
        ['shape', [[-8.7, 136.8], [-10.2, 140.6], [-10.4, 144], [-9.6, 147.6], [-8.6, 149.6], [-7.4, 146.6], [-7.0, 143], [-7.6, 139.6]], { h: 2.6, dome: 0.5 }], ['arm', [[-8.5, 146.6], [-9.4, 149.0], [-12.0, 150.4], [-15.4, 150.5]], 1.7, 2.0, { h: 2.0, smooth: true }],   // the slim leaf beside the B key
        ['arm', [[-0.2, 171.9], [16.4, 171.9]], 2.8, 2.5, { cap: 'round' }],                                         // the bar across above the C♯ trill key
        ['box', 10.7, 13.3, 133.4, 146.6, { only: '3d' }], ['shape', [[10.8, 134.8, 1], [14.0, 132.0, 1], [14.0, 144.8, 1], [12.4, 146.8, 1], [10.8, 146.2, 1]], { look: 'slate', only: '2d' }], ['arm', [[11.4, 134.8], [14.8, 134.8]], 1.7, 1.7, { h: 2.6, only: '3d' }], ['arm', [[11.4, 145.2], [14.8, 145.2]], 1.7, 1.7, { h: 2.6, only: '3d' }], ['box', 11, 13.5, 152.6, 157],                              // a flat strip on the player's left
        ['stub', -15.6, -19.6, 125.3, 1.7], ['stub', -16, -21, 157.8, 1.7], ['stub', -17, -21.4, 174.2, 1.6], ['stub', -17.5, -21.6, 189.8, 1.5], ['stub', -16.5, -21.5, 194.6, 1.4],
        ['arm', [[-16, 203.2], [-10.8, 203.2]], 1.8, 2.6, {}], ['arm', [[-16, 207.6], [-9.8, 207.6]], 1.8, 2.6, {}], ['arm', [[-16, 212.2], [-11.2, 212.2]], 1.8, 2.6, {}],
        ['screw', -10.8, 203.2, 1.5], ['screw', -9.8, 207.6, 1.5], ['screw', -11.2, 212.2, 1.5],
      ] },

    /* ================= UPPER JOINT, back (v: + = the player's right) ================= */
    { id: 'OCT3', kind: 'touch', joint: 'upper', back: true, name: '3rd octave key', finger: 'LT', hint: 'left thumb, rolled up from the thumb octave key',
      axis: 'UR', angle: 4, at: [0.4, 137], side: 'back', opens: 'V3',
      pieces: [['arm', [[17, 116.6], [6, 116.6], [2, 117.0], [0.4, 118.6], [0.1, 121.6], [0.1, 126]], 3.0, 3.0, { smooth: true }],
        ['shape', [[-1.4, 121], [-1.6, 125], [-2.4, 130], [-3.5, 135], [-3.6, 139], [-2.2, 142.8], [0.3, 144.6], [2.8, 142.8], [4.3, 139], [4.2, 135], [3.0, 130], [1.9, 125], [1.5, 121]], { h: 3.4, dome: 0.5, ridge: [[0.3, 130.6], [0.4, 141.2]] }]] },
    { id: 'OCT1', kind: 'touch', joint: 'upper', back: true, name: 'Thumb octave key', finger: 'LT', hint: 'left thumb',
      axis: 'UR', angle: 4, at: [0.8, 154.6], side: 'back', opens: 'V1',
      pieces: [['arm', [[13.4, 155.8], [9.4, 155.2], [4.2, 154.6]], 3.2, 9.5, { flare: true }], ['disc', 0.8, 154.6, 5.4, 9.0, { h: 3.4, dome: 0.15, flat: true }]] },
    { id: 'UBACK', kind: 'fixed', joint: 'upper', back: true, name: 'Octave key strap',
      pieces: [['arm', [[15.5, 107.6], [-11.9, 107.6], [-11.9, 134]], 3.2, 3.0, { corner: true, sq: true, h: 1.3 }],
        ['shape', [[-12.6, 133], [-12.4, 138], [-11.6, 143], [-11.2, 148], [-10.2, 152.6], [-8.6, 150], [-7.6, 146], [-8.2, 141], [-9.6, 136], [-10.6, 133]], { h: 1.3, dome: 0.25 }],
        ['ball', 8.4, 149.6, 1.8], ['ball', 12.4, 150, 2.5],
        ['shape', [[14.3, 153, 1], [18.7, 153, 1], [18.5, 170], [18.6, 190], [19.5, 199], [21.1, 205.6], [20.3, 211], [20.6, 216], [22.1, 221.6], [21, 228.4], [19.4, 235.6, 1], [15.2, 235.6, 1], [15.4, 215], [14.6, 195], [14.3, 174]], { look: 'strap', only: '2d' }], ['screw', 13.3, 204.8, 1.5, { only: '2d' }], ['screw', 13.3, 214, 1.5, { only: '2d' }]] },

    /* ================= LOWER JOINT, front ================= */
    { id: 'R1', kind: 'plate', joint: 'lower', name: 'F♯ key', finger: 'R1', hint: 'right first finger',
      axis: 'LR', angle: 3.6, at: [0, 256.3], side: 'L',
      pieces: [['arm', [[-17.6, 256.8], [-4.1, 256.3]], 1.7, 7.6, { tip: 'a', flare: true }],
        ['arm', [[-14.6, 242.2], [-10.4, 240.9], [-6.3, 239.4], [-2.9, 238.0], [-1.4, 236.5]], 2.6, 2.4, { bridge: true, h: 1.12, cap: 'round' }],                // its lever up to the bridge at the joint
        ['plate', 0, 256.3, 5.75, {}]] },
    { id: 'TRD2', kind: 'touch', joint: 'lower', name: 'C–D trill key (right hand)', finger: 'R1', hint: 'the right first finger rolls down onto it',
      axis: 'LR', angle: 4, at: [0.3, 265.2], side: 'L',
      pieces: [['shape', [[-5.1, 264.5], [-4.6, 262.9], [-3, 262.1], [0.3, 261.9], [3.6, 262.1], [5.2, 262.9], [5.7, 264.5], [5.1, 266.8], [3.2, 267.9], [0.3, 268.1], [-2.6, 267.9], [-4.5, 266.8]], { h: 2.4, dome: 0.22, under: true, flat: true }]] },
    { id: 'VFs', kind: 'pad', joint: 'lower', name: 'F♯ vent', axis: 'LR', angle: 4.5, rest: 'open',
      pieces: [['arm', [[-17.6, 273.2], [-3.6, 273]], 2.0, 3.4, { tip: 'a' }], ['cup', 0.5, 273, 4.5, { lift: 1.6 }]] },
    { id: 'R2', kind: 'plate', joint: 'lower', name: 'E key', finger: 'R2', hint: 'right second finger',
      axis: 'LR', angle: 3.6, at: [0.7, 290.9], side: 'L',
      pieces: [['arm', [[-17.2, 291.2], [-3.9, 290.9]], 1.7, 8.2, { tip: 'a', flare: true }], ['stub', -14.6, -21.4, 286, 1.6], ['stub', -14.6, -21.4, 289.8, 1.6], ['arm', [[-24.2, 293.3], [-15, 293.3]], 2.4, 2.4, { tip: 'a' }],
        ['plate', 0.7, 290.9, 6.3, { perf: 0.7 }]] },
    { id: 'FK', kind: 'touch', joint: 'lower', name: 'F key', finger: 'R3', hint: 'the right third finger moves up onto it',
      axis: 'LRa', angle: 8, at: [1, 306.4], side: 'L', opens: 'PF',
      pieces: [['shape', [[-11, 305], [-8.4, 304.5], [-6, 303.6], [-4, 303.3], [0, 303.2], [4.4, 303.1], [7.2, 303.4], [7.7, 304.6], [6.9, 306.6], [5, 308.6], [2, 309.8], [-2, 309.7], [-5.6, 308.4], [-8.6, 307.3], [-11, 307.2]], { h: 3.0, dome: 0.85 }]] },
    { id: 'R3', kind: 'plate', joint: 'lower', name: 'D key (the open ring)', finger: 'R3', hint: 'right third finger: its tip covers the hole',
      axis: { along: [-17.1, 313.6, 326.6] }, angle: 3.6, at: [0.6, 320.4], side: 'L',
      // its frame is one plate with a pointed window, soldered to the ring
      pieces: [['shape', [[0.6, 314.2], [-5, 314.2], [-10, 314.2], [-15, 314.2], [-18.0, 314.6], [-19.6, 316.2], [-19.8, 318.4], [-19.8, 322.4], [-19.6, 324.6], [-18.0, 326.2], [-15, 326.6], [-10, 326.6], [-5, 326.6], [0.6, 326.6], [2, 320.4]],
          { under: true, flat: true, hole: [[-16.1, 316.1], [-15.2, 315.6], [-13.4, 315.7], [-11.6, 316.2], [-9.9, 317.1], [-8.4, 318.4], [-7.2, 319.7], [-6.8, 320.4], [-7.2, 321.1], [-8.4, 322.4], [-9.9, 323.7], [-11.6, 324.6], [-13.4, 325.1], [-15.2, 325.2], [-16.1, 324.7], [-16.2, 322.6], [-16.25, 320.4], [-16.2, 318.2]] }],
        ['plate', 0.6, 320.4, 6.2, { ring: 2.7 }]] },
    { id: 'BAN', kind: 'touch', joint: 'lower', name: 'Banana key (low C)', finger: 'R3', hint: 'the right third finger slides onto it',
      axis: { across: [311.6, 12.6, 9] }, angle: 6, at: [13, 326], side: 'R',
      pieces: [['arm', [[12.9, 314.4], [14.2, 316.4], [14.8, 319.8], [13.2, 323.6], [11.7, 327.6], [12.0, 332], [12.5, 338], [12.4, 348.8]], 3.3, 2.9, { plane: [30, 9.5], smooth: true, thick: 1.5, crown: 0.5, cap: 'round' }]] },
    { id: 'RC', kind: 'touch', joint: 'lower', name: 'C key', finger: 'R4', hint: 'right little finger: the upper key',
      axis: 'LF2', angle: 5, at: [-23.6, 331], side: 'L',
      pieces: [['shape', [[-5.2, 334.4], [-8, 333.6], [-13, 330], [-18, 326.2], [-23, 325], [-28, 326.6], [-30.2, 331], [-28.6, 335.6], [-24, 337.4], [-19, 337.2], [-14, 336], [-9, 336.7], [-5.4, 336.9]], { plane: [-24, 8], dome: 1.8 }],
        ['arm', [[-7.4, 335.0], [-3, 336.2], [1.2, 337.8]], 3.0, 2.6, { z: 7.6, zz: [12.1, 14.6] }], ['screw', -5.6, 335.5, 1.3, { h: 3.7 }], ['box', 0.1, 3.2, 335.6, 340.2, { z: 12, only: '2d' }]] },
    { id: 'RCs', kind: 'touch', joint: 'lower', name: 'C♯ key', finger: 'R4', hint: 'right little finger: the round middle key',
      axis: 'LF2', angle: 8, at: [-16.4, 341], side: 'L',
      pieces: [['shape', knob(-16.4, 341, 5.25, -3.6, 345.8, 2.9), { plane: [-12, 11], dome: 1.5, knob: [-16.4, 341, 5.25] }], ['box', -5.9, -2.8, 344.0, 348.6, { z: 12, only: '2d' }]] },
    { id: 'REb', kind: 'touch', joint: 'lower', name: 'E♭ key', finger: 'R4', hint: 'right little finger: the lower, longest key',
      axis: 'LF2', angle: 5, at: [-28, 345.6], side: 'L',
      pieces: [['shape', [[-3.8, 352.3, 1], [-8, 351.2], [-14, 349.6], [-19, 347.0], [-21.6, 342.6], [-25, 339.8], [-30, 339.8], [-33.6, 342.6], [-34.4, 346.4], [-32.4, 350], [-28, 351.8], [-22, 352.2], [-14, 352.8], [-8, 354.4], [-3.8, 355.2, 1]], { plane: [-24, 5], dome: 1.8 }], ['box', -5.9, -2.8, 351.6, 356.4, { z: 12, only: '2d' }]] },
    { id: 'PEb', kind: 'pad', joint: 'lower', name: 'E♭ pad', axis: { across: [378.5, 10.2, 0] }, angle: 5, rest: 'closed',
      pieces: [['arm', [[9.1, 362.4], [9.6, 367], [10.9, 373.6], [10.7, 380], [11.2, 385], [11.9, 390.4]], 2.4, 2.6, {}], ['cup', 9.2, 357.6, 5.7, { th: 34 }]] },
    { id: 'PFV', kind: 'pad', joint: 'lower', name: 'Forked-F vent', axis: { line: [[350, -12.5, -6.5], [365, -12.5, -6.5]] }, angle: 6, rest: 'closed',
      pieces: [['cup', -15.8, 357.3, 5.9, { th: -90 }]] },
    { id: 'PF', kind: 'pad', joint: 'lower', name: 'F pad', axis: 'LRa', angle: 6, rest: 'closed', hidden2d: true,   // round the back: the flat drawing cannot show it
      pieces: [['cup', -13.6, 303.6, 4.7, { th: -105 }]] },
    { id: 'PDh', kind: 'pad', joint: 'lower', name: 'D pad (closed for low C)', axis: 'LF2', angle: 8, rest: 'open',
      pieces: [['arm', [[-9.4, 386.5], [-4.4, 386.5]], 3.0, 3.0, {}], ['cup', -14.4, 386, 7.6, { th: -58, lift: 3.4, over: true }]] },
    { id: 'PCs', kind: 'pad', joint: 'lower', name: 'C♯ pad', axis: { across: [435.7, 10.4, 0] }, angle: 5, rest: 'closed',
      pieces: [['arm', [[9.5, 424.4], [10.1, 429], [11.3, 434.6], [10.8, 441], [11.2, 449.4]], 2.4, 2.6, {}], ['cup', 9.4, 419.6, 5.5, { th: 34 }]] },
    { id: 'PC', kind: 'pad', joint: 'lower', name: 'C pad (closed for low B)', axis: 'LF1', angle: 8, rest: 'open',
      pieces: [['arm', [[-9.4, 452.5], [1.7, 452.5]], 3.0, 3.0, {}], ['cup', -14.6, 452.6, 7.6, { th: -56, lift: 3.6, over: true }]] },
    // Fixed fittings of the lower joint (levers and bars as the photograph shows them)
    { id: 'LFIX', kind: 'fixed', joint: 'lower', name: 'Rods and posts',
      pieces: [
        ['shape', [[-11.7, 279.3], [-11.2, 277.4], [-9.4, 276.4], [-7, 276.5], [-4.6, 277.7], [-1.8, 278.5], [-1.8, 281], [-4.6, 281.3], [-7, 282.2], [-9.4, 282.4], [-11.2, 281.3]], { h: 2.5, dome: 0.35, flat: true, look: 'white' }], ['arm', [[-3.2, 279.75], [16.6, 279.8]], 2.6, 2.6, { tip: 'b' }],    // a lever across above the E key
        ['box', -15, -12.6, 243.4, 258],
        ['arm', [[2.6, 301.6], [16.8, 301.5]], 2.8, 2.8, { tip: 'b', cap: 'round' }], ['stub', 19, 24.4, 301.5, 1.7],                                     // the touch bar between the E and D keys
        ['arm', [[0.2, 329.1], [9.6, 329.1]], 3.0, 3.0, { cap: 'round' }], ['arm', [[9.4, 329.5], [20.6, 329.5]], 1.8, 1.8, {}],                         // the bar under the D key
        ['arm', [[3.2, 337.7], [17, 337.7]], 2.6, 2.6, {}],
        ['arm', [[-1, 349.7], [13, 349.7]], 2.4, 2.4, {}], ['screw', 9.0, 349.7, 1.15],
        ['arm', [[-8.2, 366.7], [12.6, 366.7]], 2.6, 2.6, { tip: 'a' }], ['screw', 12.4, 366.2, 1.3],
        ['arm', [[-0.8, 389.4], [14.6, 389.4]], 2.4, 2.4, { tip: 'a' }], ['screw', 14.6, 389.2, 1.6],
        ['arm', [[6.4, 397.3], [15, 397.3]], 2.6, 2.6, { only: '2d' }], ['ball', 7.2, 397.3, 1.7, { only: '2d' }], ['arm', [[-0.8, 397.3], [15, 397.3]], 2.4, 2.6, { tip: 'a', only: '3d' }], ['screw', 13.8, 397.2, 1.6],
        ['arm', [[-1.6, 401.4], [16.6, 401.4]], 2.4, 2.2, { tip: 'a' }],
        ['arm', [[-0.8, 407.3], [15, 407.3]], 2.6, 2.6, { tip: 'a' }], ['screw', 14.2, 407.4, 1.4],
        ['arm', [[-8.2, 411.6], [19.4, 411.6]], 2.8, 2.6, { tip: 'a' }],
        ['arm', [[-1.4, 449.5], [14.6, 449.5]], 2.6, 2.6, { tip: 'a' }], ['screw', 14.2, 449.4, 1.4],
        ['arm', [[17.2, 397], [22.6, 397]], 2.4, 2.4, { thick: 2.0 }], ['arm', [[17.2, 420], [22.6, 420]], 2.4, 2.4, { thick: 2.0 }], ['arm', [[21.2, 396.2], [21.2, 420.8]], 2.6, 2.6, { thick: 2.2 }], ['screw', 21.2, 402.4, 0.75, { only: '2d' }], ['screw', 21.2, 415.2, 0.75, { only: '2d' }], ['stub', 20.8, 26.4, 409.4, 1.6],                                                                       // the guide of the long rod, and its knob
        ['box', 16.4, 24.0, 250.4, 254.8, { z: 5.5 }], ['box', 16.4, 19.8, 250.4, 257.6, { z: 5.5 }], ['box', 20.2, 26.8, 259.0, 261.6, { z: 3.4 }],                                   // the block the left little finger's three levers rock on
        ['arm', [[9.8, 460.7], [21, 460.7]], 2.2, 2.2, {}], ['box', 12.6, 20.4, 462, 466.6], ['arm', [[11.2, 460.7], [11.2, 470.2]], 2.2, 2.2, {}], ['arm', [[11.6, 468.6], [7.4, 468.6]], 2.6, 2.6, {}],                     // the bridge to the bell
        ['cork', 8.2, 468.6, 2.4, 3.0, { h: 0.45 }], ['stub', 10.6, 14.2, 470.4, 1.2],
      ] },

    /* ================= LOWER JOINT, back ================= */
    { id: 'REST', kind: 'fixed', joint: 'lower', back: true, name: 'Thumb rest', finger: 'RT', hint: 'the right thumb sits under it',
      at: [1.6, 269.6], side: 'back',
      pieces: [['disc', 1.4, 258, 8, 6.6, { h: 0.3, dome: 0.15, plain: true }], ['box', -1.1, 4.4, 250.8, 265.4, { h: 0.75, top: true }], ['box', 0, 3.1, 248.9, 270.6, { h: 1.3, top: true }],
        ['screw', -3.4, 258, 1.25], ['screw', 1.55, 258, 1.3, { h: 2.35 }], ['screw', 6.4, 258, 1.25],
        ['shape', [[-6.5, 266.8], [-4.4, 268.2], [1.6, 269.4], [7.8, 268.2], [9.9, 266.8], [10.9, 267.5], [10.8, 268.9], [8.4, 270.7], [1.6, 272], [-5, 270.7], [-7.4, 268.9], [-7.5, 267.5]], { h: 2, dome: 0.3, ledgeOut: 7 }]] },

    /* ================= BELL ================= */
    { id: 'PB', kind: 'pad', joint: 'bell', name: 'B pad (closed for low B♭)', axis: 'BR', angle: 7, rest: 'open',
      pieces: [['arm', [[-9.6, 497.6], [4.8, 497.6]], 3.0, 3.0, { tip: 'b' }], ['arm', [[-1.8, 479.3], [11.2, 479.3], [11.2, 471]], 2.6, 2.2, { tip: 'a', corner: true }],
        ['cup', -15.2, 497.4, 8.0, { th: -56, lift: 3.6, over: true }]] },
    { id: 'VLB', kind: 'pad', joint: 'bell', name: 'Low B♭ vent', axis: 'BR', angle: 7, rest: 'closed',
      pieces: [['arm', [[-1.8, 521.8], [9.6, 521.8]], 2.4, 2.4, { tip: 'a' }], ['cup', 13.6, 521.6, 5.4, { th: 52 }]] },
  ];
  S.key = id => S.keys.find(k => k.id === id);

  // ----- the tone holes under the six finger plates -----
  S.plateHoles = { L1: 'C♯ hole', L2: 'B hole', L3: 'A hole', R1: 'G hole', R2: 'forked-F hole', R3: 'E hole' };

  // ----- what moves when keys are pressed (the design document's §5) -----
  // keys: a Set of touch ids. 'L1h' is the half-hole: the B key's plate down, the finger rolled off its small hole.
  // Returns: open (every pad: is it open now?), down (every key or pad away from its rest), lit (what takes the note's
  // colour: the pressed touches and plates, and the open pads the fingering closes), half (the half-hole)
  S.restOpen = { VFs: true, PDh: true, PC: true, PB: true };
  S.pads = ['V2', 'V1', 'V3', 'PD', 'PCT', 'VC', 'VBb', 'PGs', 'VFs', 'PF', 'PEb', 'PFV', 'PDh', 'PCs', 'PC', 'PB', 'VLB'];
  S.touches = ['OCT1', 'OCT3', 'OCT2', 'L1', 'TRD', 'L2', 'TRC', 'L3', 'LGs', 'LEb', 'LB', 'LBb', 'RGs', 'RA', 'R1', 'TRD2', 'R2', 'X1', 'FK', 'R3', 'BAN', 'X2', 'RC', 'RCs', 'REb', 'X3'];
  S.linkage = function (keys) {
    const K = keys instanceof Set ? keys : new Set(keys || []), has = k => K.has(k);
    const half = has('L1h'), L1 = has('L1') || half;
    const open = {
      V2: has('OCT2'),
      V1: has('OCT1') && !has('OCT2'),                // semi-automatic: the side key holds the first vent shut
      V3: has('OCT3'),
      PD: has('TRD') || has('TRD2'),
      PCT: has('TRC'),
      VC: has('R1') && !has('L2'),                    // the F♯ key lifts both vents through the bridge, unless the left hand holds them
      VBb: has('R1') && !has('L3'),
      PGs: has('LGs') || has('RGs'),
      VFs: !(has('R2') || has('RC')),
      PF: has('FK'),
      PEb: has('LEb') || has('REb'),
      PFV: has('R3') && !has('R2'),                   // the forked F opens its own vent
      PDh: !(has('RC') || has('RCs') || has('BAN')),
      PCs: has('RCs'),
      PC: !(has('LB') || has('LBb')),
      PB: !has('LBb'),
      VLB: has('LBb'),
    };
    const down = new Set(), lit = new Set();
    for (const k of K) { const id = k === 'L1h' ? 'L1' : k; down.add(id); lit.add(id); }
    if (L1) { down.add('L1'); lit.add('L1'); }
    for (const p of S.pads) {
      const restOpen = !!S.restOpen[p];
      if (open[p] !== restOpen) { down.add(p); if (restOpen) lit.add(p); }
    }
    if (has('RC') && !has('R3')) down.add('R3');      // the C key also holds the D ring down (it tunes the top D)
    return { open, down, lit, half };
  };

  // ----- the words for the labels: [key id, finger, name] in the order they are listed -----
  S.fingerNames = { LT: 'Left thumb', L1: 'Left 1st finger', L2: 'Left 2nd finger', L3: 'Left 3rd finger', L4: 'Left little finger',
    RT: 'Right thumb', R1: 'Right 1st finger', R2: 'Right 2nd finger', R3: 'Right 3rd finger', R4: 'Right little finger' };

  global.OboeShape = S;
})(typeof window !== 'undefined' ? window : globalThis);
