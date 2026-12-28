/*
 * bassoon-shape.js: the measurements of the bassoon, read by the flat drawing (bassoon-2d.js), by the Orchestra Pit's
 * seat (_tools/seat.mjs), and later by a 3D model. Fix a number here and every picture follows.
 *
 * The instrument: a bassoon in C, Heckel (German) system, after the Fox Model 685 in the design document's photo A
 * (virtual-orchestra/_docs/bassoon/). Every position below was measured on that photograph, front and back, under a
 * millimetre grid (_tools/overlay.html).
 *
 * THE FRAME (the design document's §3.2):
 *   H   millimetres UP from the bottom of the boot cap (0) to the top of the bell ring (1343)
 *   X   millimetres across: + = toward the wing joint and the bocal (the PLAYER'S RIGHT)
 *   Two faces: 'front' = the finger side, which faces the audience (+X is on the viewer's LEFT);
 *              'back'  = the thumb side, which faces the player (+X is on the viewer's RIGHT).
 *   Axes: the boot X 0 · the long joint and the bell X -13.6 · the wing joint X +23.7
 *
 * A KEY here is one rigid piece of the mechanism as ONE face shows it: a touch (what a finger or thumb presses), an
 * open tone hole, a ring key, or a pad cup with its arm. A key seen on both faces is listed once for each (same id).
 * Each lists its pieces:
 *   ['hole', X, H, rx, ry, hx, hy]            an open tone hole: its metal bushing (rx, ry) and the hole (hx, hy)
 *   ['ring', X, H, r, hole]                   a ring key round an open hole
 *   ['cup', X, H, r, {pad}]                   a pad cup seen face on (pad: where round its rim its leather shows, in degrees
 *                                             on the picture: 0 = the viewer's right, 90 = down, -90 = up)
 *   ['mush', X, H, rx, ry, {pad, nip}]        a pad cup on the SIDE of the tube, seen at an angle (pad: +1 / -1 = the side
 *                                             its leather shows on; nip: the X its stem reaches)
 *   ['arm', [[X, H], ...], w0, w1, {tip, corner, over}]   a flat arm along a line, w0 wide at its start, w1 at its end
 *                                             (tip: 'a' / 'b' = pointed there; corner: its bends are sharp; over: it lies
 *                                             across the cup or the plate under it)
 *   ['shape', [[X, H], ...], {flat, corner}]  a touch plate with this outline (a smooth closed curve)
 *   ['disc', X, H, rx, ry]                    a round or oval touch
 *   ['roller', [X, H], [X, H], thick]         a black roller between two touches
 *   ['under', [[X, H], ...]]                  the cork under a plate, where it shows
 *   ['dark', [[X, H], ...]]                   the underside of a key seen from behind: in shadow, with a plated edge
 *   ['ball', X, H, r]  ['screw', X, H, r]  ['box', X0, X1, H0, H1, {black}]  ['stub', X0, X1, H, r]
 */
(function (global) {
  'use strict';
  const S = {};

  S.about = 'Bassoon in C, Heckel system (after the Fox Model 685)';
  S.height = 1343;
  S.axes = { boot: 0, long: -13.6, wing: 23.7 };
  S.joints = { bell: [979.5, 1343], long: [408, 979.5], wing: [408, 876.4], boot: [0, 408] };

  // ----- the body -----
  // The long joint and the bell: outside diameter up the instrument [H, Ø]. Straight, with the bell's gentle swelling.
  S.longProfile = [[408, 47.2], [979.5, 47.4], [1113, 47.7], [1124, 48.2], [1136, 49.3], [1147, 50.7], [1158, 52.6], [1169, 54], [1180, 54.5], [1190, 54.3],
    [1197, 54], [1211, 52.6], [1225, 50.8], [1236, 49.8], [1247, 49.2], [1290, 49.3], [1306, 49.9], [1318, 51.4], [1327, 54], [1333, 56.6], [1336.5, 58.6]];
  // The cream ring on the bell: a thin flange with a rounded edge, on the wood's small flare [H, Ø]. (Photo A looks
  // up at it, so there it shows as a deep ellipse; from the side, as in picture 3, it is a slab about 7 mm thick.)
  S.bellRing = [[1335.6, 58], [1335.8, 66], [1336.6, 70.4], [1338.2, 72.4], [1340.6, 72.6], [1342.2, 71], [1343, 67], [1343, 58]];
  // The boot: its width up the instrument [H, width] (an oval; this is what both faces show)
  S.bootProfile = [[0, 59.4], [2, 60], [53, 60], [65, 60.6], [110, 64], [165, 68.4], [217, 69.6], [280, 71.2], [333, 72], [408, 72]];
  // The wing joint. Its outer edge is straight; its inner edge (where it lies against the long joint) is what each
  // face shows: on the FRONT the thick ridge of wood the finger holes are drilled through swells across the gap
  // (H 495-690); on the BACK the joint widens toward its foot and has a hollow for the thumb (H 628-664).
  S.wing = { outer: 37.5, top: 876.4, ringTop: [9.7, 37.7] };
  S.seam = {
    front: [[408, 2], [478, 2], [487, 1.2], [495, -0.6], [503, -3.2], [512, -5.4], [522, -6.5], [560, -6.2], [600, -5.4], [640, -4.5],
      [650, -3.3], [660, -1.2], [670, 1.7], [680, 4.3], [690, 6.6], [702, 8.2], [730, 9.2], [836, 9.7]],
    back: [[408, 0], [500, 1], [600, 2], [628, 2.5], [640, 3.6], [652, 5.5], [664, 7], [690, 7.6], [836, 8.2]],
  };
  // The carving on the front: the ramps where the wing's swell begins and ends (between these heights the wood
  // slopes up to the ridge), and the hollows cut under the right hand's B♭ and G touches [X, H, rx, ry]
  S.ramps = [[648, 694], [484, 526]];
  S.hollows = [[3, 278.4, 15, 5.4], [10.5, 266.6, 18, 4.6]];
  // Plated bands: [H0, H1, X0, X1, name]
  S.bands = [
    [0, 53, -30, 30, 'boot cap'], [370, 408, -36.3, 36.3, 'boot ring'],
    [836, 875.5, -37.6, 10.4, 'long joint band'], [836, 876.4, 9.5, 37.9, 'wing ring'],
  ];

  // ----- the bocal: its centre line as the thumb side shows it, and its outside diameter along it -----
  S.bocal = {
    // (Photo A's bocal is swung toward the camera, so it shows only 70 mm of reach. This is its true side view, traced
    //  on picture 3: the same crown, 66 mm above the wing, and 170 mm of reach.)
    path: [[23.7, 868], [23.7, 897.9], [24.2, 913.8], [27.1, 927.4], [33.9, 937.6], [43, 941.7], [50.9, 942.1], [60, 939.9], [67.9, 934.9],
      [74.7, 927.4], [81.5, 916.1], [88.3, 904.3], [95.1, 893.9], [103, 886.1], [113.2, 879.8], [135.9, 868], [158.6, 856.4], [181.3, 845.1], [193.7, 839]],
    od: [9, 4.6],                            // at the wing, at the reed
    nub: [28.3, 886.4],                      // the whisper vent's little boss, facing the whisper pad
    cork: [868, 877.6],
  };
  // The reed, on the end of the bocal. Its blades are level (flat faces up and down), so from the front or the back it
  // is seen from its EDGE: [distance along it from the bocal's end, thickness]
  S.reed = {
    on: 8,                                   // how far the bocal's end goes into it
    tube: [[-8, 8.6], [0, 8.2], [10, 7.6], [19, 6.4]],            // the cane tube, to the first wire
    blade: [[19, 6.4], [28, 4.6], [38, 2.9], [46, 1.7], [48.5, 1.2]],
    wires: [1.5, 11, 19],                    // from the butt: the third wire is under the wrapping
    wrap: [-7.5, 5.5],                       // the string wrapping (the "turban")
  };
  // The hand rest (crutch): a rosewood boomerang on a plated stem with a thumb-screw, on the boot's +X side
  S.handRest = {
    wood: [[77.5, 368.7], [83.3, 369.2], [87.5, 365], [88.3, 359.2], [85.8, 354.2], [80, 349.2], [76.7, 341.7], [75, 330], [74.2, 316.7], [72.5, 305],
      [69.2, 298.7], [65.8, 298.7], [64.2, 303.3], [63.8, 313.3], [63, 326.7], [62, 340], [62, 350], [64.2, 358.3], [69.2, 365.8]],
    stem: [42.6, 62.5, 336.8, 4.1],          // X0, X1, H, radius
    screw: { X: 49.2, H0: 340.6, H1: 346.2, disc: [44.4, 53.6, 346.2, 348.6] },
  };

  // ----- the long rods and the short axles -----
  // rods run along the instrument: [id, face, X, H0, H1, radius] · axles run across it: [id, face, H, X0, X1, radius]
  S.rods = [
    // FRONT, boot
    ['fCs', 'front', 38.6, 328, 365, 1.6],            // the C♯ trill key's
    ['fA', 'front', -14.7, 238, 319.5, 2.1],          // right hand: the A ring, the B♭ vent, the B♭ key, the G key
    ['fB', 'front', -23.1, 111, 301, 2.0],
    ['fE', 'front', -35.4, 150, 249, 0.8],
    ['f1', 'front', 23.7, 60, 232, 1.5],              // from the little finger's keys down to the lowest pad
    ['f2', 'front', 15, 161, 230, 1.5],
    ['f3', 'front', 18.9, 62, 102, 0.7],
    // FRONT, wing and long joint
    ['fW1', 'front', 27.6, 587, 663.5, 2.1],          // left hand: the high E key and the E♭ key
    ['fW2', 'front', 31.3, 532, 575.5, 1.9],          // the C ring
    ['fWe', 'front', 41.4, 440, 868, 1.0],            // the long thin rod down the wing's outer edge, up past the ring into the whisper pad's fitting
    ['fWb', 'front', 47.3, 424, 566, 1.5],            // the whisper bridge's rod, down to the boot
    ['fL1', 'front', -37.5, 510.5, 585.5, 2.0],       // the left little finger's two keys
    ['fPW', 'front', 44.7, 845, 888, 2.3],            // the whisper pad's tube
    // BACK, boot
    ['bBb', 'back', -5.2, 289, 351.5, 2.2],           // the B♭ thumb key's
    ['b10', 'back', 10.6, 200, 309, 1.6],
    ['b5', 'back', 5.5, 265, 299, 1.4],
    ['b27', 'back', -27.5, 190, 292, 1.3],
    ['bS', 'back', -4, 166, 193.5, 1.7],
    ['b19', 'back', 19.4, 143, 232, 1.6],
    ['bLk', 'back', 34.8, 373, 404, 1.2],
    // BACK, long joint and bell
    ['bL1', 'back', -38.2, 516, 592.5, 1.9],          // the left little finger's rod, seen from behind
    ['bCs', 'back', -35.1, 773, 819, 1.6],            // up to the low C♯ vent
    ['bB', 'back', -28.6, 889, 951, 1.5],             // up to the low B pad
    ['bBf', 'back', 1.7, 889, 968, 1.5],              // up to the bell's lever
    // BACK, wing
    ['bFl', 'back', 37.6, 595, 873, 1.7],             // the high A and high C keys' hinge, up the wing's outer edge and on beside the ring to the whisper pad's bracing
    ['bW', 'back', 30.4, 550, 593, 1.8],              // the whisper key's
    ['bWe', 'back', 42.5, 600, 850, 1.1],             // the whisper key's long rod, up to its pad
    ['bWb', 'back', 47.1, 426, 567, 1.8],             // the whisper bridge's rod, down to the boot
    ['bV4', 'back', 38.4, 453, 596, 1.3],             // from the wing's low side pad up to the rods above it
    ['bT', 'back', 31.3, 656, 676, 0.7],
    ['bPW', 'back', 44.2, 850, 892, 2.5],             // the whisper pad's tube
  ];
  S.axles = [
    ['fH1', 'front', 242.5, -0.6, 19.4, 1.7], ['fH2', 'front', 242.5, -17.4, -1.8, 1.7], ['fH3', 'front', 160, -24.6, 17.5, 1.7, { under: true }],   // (it runs on under the rod fB)
   
    ['bH1', 'back', 221, -25.8, 9.2, 1.6], ['bH2', 'back', 131, -15.8, 13.3, 1.7], ['bH3', 'back', 104, -11.7, 24.2, 1.7],
    ['bL5', 'back', 555.2, -26.4, -4.8, 1.6], ['bL4', 'back', 488.6, -18.4, -5.2, 1.6], ['bL6', 'back', 593.8, -13.8, -4.6, 1.6],
    ['bG1', 'back', 765.3, -28.2, -1, 1.5], ['bG2', 'back', 748.5, -28.2, -1, 1.5], ['bBh', 'back', 1042, -22.6, -2.6, 1.6],
    ['bT1', 'back', 676.7, 26, 38.6, 1.3], ['bW1', 'back', 723.7, 11.9, 28.6, 1.5], ['bW2', 'back', 707.5, 10.3, 26.9, 1.5], ['bW3', 'back', 517.5, 8.8, 30.2, 1.6],
  ];

  // ----- the posts' ball tops: [face, X, H, radius] -----
  S.posts = [
    // front, boot
    ['front', 38.2, 362.5, 2.6], ['front', 38.6, 328, 2.4], ['front', -14.6, 319.5, 2.6], ['front', -9, 321, 1.8], ['front', -14.7, 236.7, 3.2],
    ['front', -23.2, 301.5, 2.4], ['front', -23.1, 110.2, 2.8], ['front', -22.9, 265.8, 2.6], ['front', 15.2, 247.5, 3], ['front', 7.9, 235.4, 3.2],
    ['front', 8.5, 205, 2.8], ['front', 16.7, 159.8, 2.8], ['front', -17.6, 160.3, 2.6], ['front', -16.7, 111.8, 1.8], ['front', 16.7, 101.7, 2.2],
    ['front', 21.3, 58.9, 3],
    // front, wing and long joint
    ['front', 27.7, 663.8, 3.2], ['front', 23.8, 665.4, 2.4], ['front', 27.6, 637, 2.6], ['front', 27.3, 627.5, 2.4], ['front', 26.9, 586.5, 3.3],
    ['front', 22.9, 586, 2.4], ['front', 32, 575.8, 2.8], ['front', 30.2, 531.7, 2.8], ['front', 27.4, 531.5, 2.2], ['front', 42.5, 576.7, 2.4],
    ['front', 40.5, 443.5, 2.2], ['front', 40, 438.5, 2.2], ['front', 47, 566.4, 2.4], ['front', 47, 421, 2.4], ['front', 47.5, 416, 2.2],
    ['front', 44, 749, 2], ['front', 41.7, 720, 1.6],
    ['front', -37.5, 585.8, 3], ['front', -37.3, 563, 2.6], ['front', -37.9, 524.3, 2.2], ['front', -37.6, 510, 2.8],
    ['front', 46.6, 887.5, 2.2], ['front', 45, 862.5, 2], ['front', 45.6, 846, 2.2],
    // back, boot
    ['back', -5.2, 352, 3.3], ['back', -5.2, 288, 3.3], ['back', 10, 310.4, 3.3], ['back', 5.4, 299.6, 3.3], ['back', -25.8, 292.5, 2.4],
    ['back', -25, 228, 2.6], ['back', 9.2, 217.5, 2.4], ['back', 5, 211.7, 2.2], ['back', 6.7, 212.5, 2.6], ['back', 11.2, 199, 2.6],
    ['back', -4.2, 194, 2.6], ['back', -3.8, 165.5, 2.8], ['back', 19.2, 143, 2.8], ['back', 15.5, 146, 1.6],
    ['back', -15.3, 131, 2.8], ['back', 12, 133, 2.6], ['back', -10.3, 104.2, 2.8], ['back', 23.3, 105, 2.8],
    ['back', 30.5, 402, 2.2], ['back', 34, 395, 2], ['back', 31, 383, 2],
    // back, long joint and bell
    ['back', -27.5, 593.8, 2], ['back', -4.2, 593.8, 2.6], ['back', -26.2, 556.3, 2.4], ['back', -4.8, 554.2, 2.6], ['back', -18.2, 489, 2.4],
    ['back', -5.2, 488.3, 2.6], ['back', -17, 517, 2], ['back', -39.6, 592.5, 2.6], ['back', -39.5, 526.7, 2.2], ['back', -39.3, 516.7, 2.4],
    ['back', -35.5, 574.5, 2.6], ['back', -32.2, 697, 2.6], ['back', -27.9, 765.3, 2.8], ['back', -1.2, 765.3, 2.8], ['back', -27.9, 748.5, 2.8],
    ['back', -1.2, 748.5, 2.8], ['back', -17.7, 830, 1.6], ['back', -9.2, 830, 1.6], ['back', -35.1, 819, 2.8], ['back', -31, 772.5, 2.4],
    ['back', -28.3, 888.7, 2.8], ['back', -1.1, 888.7, 2.8], ['back', -28.3, 951.7, 3], ['back', 1.7, 969, 3],
    ['back', -22.6, 1042, 2.8], ['back', -2.6, 1042, 2.8], ['back', -16, 1084, 1.6], ['back', -11, 1084, 1.6],
    // back, wing
    ['back', 30, 593.8, 3], ['back', 30.5, 549, 2.8], ['back', 26, 676.7, 2.6], ['back', 38.6, 676.7, 2.4], ['back', 31.3, 655, 1.6],
    ['back', 11.9, 723.7, 2.8], ['back', 28.6, 723.7, 2.8], ['back', 10.3, 707.5, 2.6], ['back', 26.9, 707.5, 2.6], ['back', 38.8, 725, 2],
    ['back', 8.8, 517.5, 2.8], ['back', 30.2, 517.5, 2.8], ['back', 47.4, 567.5, 2.6], ['back', 40, 593, 2], ['back', 17.8, 440, 1.5], ['back', 21.6, 440, 1.5],
    ['back', 40.6, 448.5, 2], ['back', 41.8, 874, 2], ['back', 42.6, 851, 2.2], ['back', 37.6, 596, 2.2], ['back', 42.5, 600.6, 1.6],
  ];

  // a teardrop outline: (ax, ay) the round end, (bx, by) the neck; w across the bulb, wn across the neck
  const tear = (ax, ay, bx, by, w, wn, wf) => {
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

  // ----- the keys -----
  // kind: 'touch' pressed by a finger or thumb · 'hole' an open hole a fingertip covers · 'ring' a ring key round a hole
  //       'pad' moved only by other keys · 'fixed' never moves
  // finger: LT L1 L2 L3 L4 (left thumb, fingers, little finger) · RT R1 R2 R3 R4
  // at: where its label points
  S.keys = [
    /* ============================ FRONT (the finger side) ============================ */
    /* ----- wing joint: the left hand ----- */
    // TWO keys lie above the first hole, one across the other (the user saw it on photo A, 2026-12-28; until then
    // they were drawn as one piece). The lower is a spatula straight out from the rod, like the E♭ key's below it; the
    // upper hangs down from its own hub higher on the rod and ends in a leaf that lies ON the spatula, so pressing it
    // takes the spatula down too. A dealer's listing of a 685 names "an offset high E and F mechanism"; that the
    // spatula is the high E key (it is the one fingerings use) and the leaf the high F key is the likely reading,
    // not a proven one. Each has its own vent cup on the wing's outer side (the entry fEdge).
    { id: 'L_hiE', kind: 'touch', face: 'front', joint: 'wing', name: 'High E key', finger: 'L1', at: [3, 632.8],
      pieces: [['shape', tear(-0.6, 632.6, 26, 631.4, 7, 3.6, 0.3), {}]] },
    { id: 'L1', kind: 'hole', face: 'front', joint: 'wing', name: 'First finger hole', finger: 'L1', at: [7.2, 614.6],
      pieces: [['hole', 7.2, 614.6, 3.4, 3.7, 1.9, 2.2]] },
    { id: 'L_Eb', kind: 'touch', face: 'front', joint: 'wing', name: 'E♭ key', finger: 'L2', at: [3, 596.4],
      pieces: [['shape', tear(-1, 596.8, 26, 593.6, 7.6, 3.6, 0.3), {}]] },
    // (listed after the high E key and the first hole, so its leaf is drawn over the spatula)
    { id: 'L_hiF', kind: 'touch', face: 'front', joint: 'wing', name: 'High F key', finger: 'L1', at: [17.6, 629.4],
      pieces: [['arm', [[27.6, 653], [21.4, 653], [21.4, 639]], 3, 3, { corner: true }], ['shape', tear(15.2, 625.4, 21.5, 640.4, 5.6, 3.2, 0.36), {}]] },
    { id: 'L2', kind: 'hole', face: 'front', joint: 'wing', name: 'Second finger hole', finger: 'L2', at: [6.7, 577.5],
      pieces: [['hole', 6.7, 577.5, 4.6, 6.1, 3.1, 4.5]] },
    { id: 'L3', kind: 'ring', face: 'front', joint: 'wing', name: 'Third finger ring', finger: 'L3', at: [7.5, 540.4],
      pieces: [['arm', [[14.6, 540.2], [31.3, 539.8]], 6, 3, {}], ['ring', 7.5, 540.4, 8.3, 3.6],
        ['arm', [[31.3, 571.6], [41.6, 572]], 2.4, 2.4, {}]] },
    // The three vent cups on the wing's outer side, as the front shows them at its edge: each stands at the TOP of a
    // flat lever that hangs down to its hub on the left hand's rod (hubs at H 661, 628, 606; cups at H 687, 659, 632).
    // The top one sits further round toward the front, so it shows wider. (Measured again on photo A under a 2 mm
    // grid on 2026-12-28; until then this entry had the levers hanging DOWN from their hubs and no cups.)
    { id: 'fEdge', kind: 'fixed', face: 'front', joint: 'wing', name: 'Vent cups on the wing\u2019s side',
      pieces: [['arm', [[29.6, 660.4], [35.2, 660.4]], 2.6, 2.6, {}], ['arm', [[34.6, 660], [36.4, 669], [37.6, 678], [37.6, 684.6]], 3.4, 4.2, {}],
        ['mush', 37.4, 686.4, 4.6, 6.3, { pad: -1 }],
        ['arm', [[28.6, 628], [35.4, 628.2]], 2.6, 2.6, {}], ['arm', [[34.8, 628.2], [37.4, 638], [39.8, 649], [40.7, 656.4]], 3.2, 4, {}],
        ['mush', 41.2, 658.6, 3, 6.6, { pad: -1 }],
        ['arm', [[28.6, 606], [33.2, 605.4], [36.6, 606.4]], 2.6, 2.6, {}], ['arm', [[36, 606.2], [38.4, 613], [40.2, 622], [41, 629.4]], 3, 3.8, {}],
        ['mush', 41.5, 631.6, 2.8, 6.4, { pad: -1 }],
        ['box', 44.2, 48.2, 551, 557, { black: true }]] },
    /* ----- long joint: the left little finger ----- */
    { id: 'LP_Eb', kind: 'touch', face: 'front', joint: 'long', name: 'Low E♭ key', finger: 'L4', at: [-27, 531.6],
      pieces: [['shape', [[-14.6, 527.5], [-17.5, 532.8], [-23.6, 536.6], [-30, 537.2], [-35.5, 536.4], [-38.5, 534.8], [-36.6, 530.4], [-33, 527.4], [-18.2, 521], [-15.4, 523.6]], {}],
        ['roller', [-19.6, 520.2], [-31.2, 526], 5.4],
        ['stub', -38.4, -46.8, 552, 1.6]] },
    { id: 'LP_Cs', kind: 'touch', face: 'front', joint: 'long', name: 'Low C♯ key', finger: 'L4', at: [-27.6, 513],
      pieces: [['shape', [[-17.6, 517.4], [-20.2, 512], [-25, 508], [-29.3, 507.1], [-32.6, 509], [-34, 513.6], [-34, 522.6], [-31.2, 522.8], [-20.2, 516.6]], {}]] },
    // the low C♯ vent and the low B pad stand on the long joint's outer (-X) side: from the front they show at its edge
    { id: 'P_Cs', kind: 'pad', face: 'front', joint: 'long', name: 'Low C♯ vent', pieces: [['mush', -37.1, 806.3, 4.6, 11, { pad: 1, nip: -43.6 }]] },
    { id: 'P_B', kind: 'pad', face: 'front', joint: 'long', name: 'Low B pad', pieces: [['mush', -42.2, 936.5, 5.8, 12.5, { pad: 1 }]] },
    /* ----- wing top: the whisper pad, seen from the front ----- */
    { id: 'P_W', kind: 'pad', face: 'front', joint: 'wing', name: 'Whisper pad',
      pieces: [['arm', [[37, 886.6], [46.2, 888.6]], 2.2, 2.2, {}], ['mush', 34.3, 885.9, 3, 4.8, { pad: -1 }],
        ['stub', 37.9, 42.6, 869, 1.3], ['stub', 37.9, 42.6, 847, 1.3]] },
    /* ----- boot: the right hand ----- */
    { id: 'R_CsTr', kind: 'touch', face: 'front', joint: 'boot', name: 'C♯ trill key', finger: 'R1', at: [16.5, 357.4],
      pieces: [['arm', [[38, 361.8], [33.6, 364.8], [28.6, 364.6]], 3.6, 4.4, {}], ['shape', tear(13.4, 354.6, 30.6, 364.8, 10, 4.6, 0.36), {}]] },
    { id: 'R1', kind: 'hole', face: 'front', joint: 'boot', name: 'First finger hole', finger: 'R1', at: [5.4, 342],
      pieces: [['hole', 5.4, 342, 4.5, 5.6, 2.8, 3.7]] },
    { id: 'P_Bbv', kind: 'pad', face: 'front', joint: 'boot', name: 'B♭ vent',
      pieces: [['arm', [[-14.7, 313.4], [-2.4, 314.2]], 3, 3, {}], ['cup', 3.3, 314.7, 6.5, {}]] },
    { id: 'R2', kind: 'ring', face: 'front', joint: 'boot', name: 'Second finger ring', finger: 'R2', at: [4.6, 295.3],
      pieces: [['arm', [[-3, 294.8], [-14.7, 293.6]], 7, 3.2, {}], ['ring', 4.6, 295.3, 8.6, 4]] },
    { id: 'R_Bb', kind: 'touch', face: 'front', joint: 'boot', name: 'B♭ key', finger: 'R3', at: [9.5, 273.7],
      pieces: [['arm', [[-16.4, 272.6], [-26, 272.6], [-31.4, 276.4]], 3.4, 3, {}], ['shape', tear(15.6, 273.9, -12.8, 273.2, 8.6, 4, 0.26), {}]] },
    { id: 'R3', kind: 'touch', face: 'front', joint: 'boot', name: 'G key', finger: 'R3', at: [13, 258.6],
      pieces: [['arm', [[-16.4, 258], [-26, 258], [-31.4, 260.6]], 4, 3.2, {}], ['shape', tear(23.2, 258.7, -12.8, 257.6, 14.4, 5, 0.34), {}]] },
    { id: 'fBridge', kind: 'fixed', face: 'front', joint: 'boot', name: 'Bridge to the back',
      pieces: [['arm', [[-30.2, 288], [-33.6, 284.6], [-36, 280], [-36.2, 256.4], [-33.2, 251.6], [-30.4, 250.2]], 2.6, 2.6, {}],
        ['ball', -30.4, 288, 2], ['ball', -30.2, 250.2, 2.6]] },
    { id: 'RP_Fs', kind: 'touch', face: 'front', joint: 'boot', name: 'F♯ key', finger: 'R4', at: [22.5, 242.5],
      pieces: [['arm', [[15.4, 233], [9.6, 229.4], [9.2, 212], [3, 206.4]], 4.4, 3.2, {}],
        ['shape', [[31, 253], [25, 249.5], [18.5, 243.5], [13.5, 237], [11, 232], [12, 228.5], [16, 227.5], [20.5, 231], [26, 235.5], [31.5, 239], [35, 242], [34.2, 248]], {}]] },
    { id: 'RP_F', kind: 'touch', face: 'front', joint: 'boot', name: 'Low F key', finger: 'R4', at: [38.4, 252.2],
      pieces: [['shape', [[42.5, 261.2], [37, 258.6], [30.4, 253.6], [32, 247.4], [35.6, 242.4], [41, 246.2], [45.8, 250.4], [45.2, 256.6]], {}]] },
    { id: 'RP_Ab', kind: 'touch', face: 'front', joint: 'boot', name: 'A♭ key', finger: 'R4', at: [42, 233.6],
      pieces: [['shape', [[48.6, 245.6], [52, 240], [52.4, 233], [49.6, 226.6], [43.4, 223.6], [36.4, 224], [31.8, 227], [30.6, 232], [33, 236.8]], {}],
        ['roller', [47.4, 248.2], [34.4, 237.3], 3.6]] },
    { id: 'FP1', kind: 'pad', face: 'front', joint: 'boot', name: 'Pad', pieces: [['arm', [[8.3, 205.8], [0, 204.4], [-8.4, 201.8]], 3.2, 3.2, {}], ['cup', -10.8, 200.8, 7.8, {}]] },
    { id: 'FP2', kind: 'pad', face: 'front', joint: 'boot', name: 'Pad',
      pieces: [['arm', [[17, 177.4], [2, 176.8]], 3.4, 3.4, { tip: 'b' }], ['cup', -1.7, 133, 13.3, { pad: -100 }], ['arm', [[-1.7, 181], [-1.7, 133]], 3.8, 2.6, { over: true, tip: 'b' }]] },
    { id: 'fLev', kind: 'fixed', face: 'front', joint: 'boot', name: 'Levers',
      pieces: [['shape', tear(5.2, 114.8, -22.4, 115.2, 6.6, 3, 0.3), { under: true }], ['shape', tear(-6.6, 108.8, 23.4, 110.2, 6.2, 3, 0.3), { under: true }]] },
    { id: 'FP3', kind: 'pad', face: 'front', joint: 'boot', name: 'Pad', pieces: [['cup', -5, 62.5, 10.8, { pad: -80 }], ['arm', [[21, 60.6], [-5.4, 62.4]], 3.2, 2.2, { over: true, tip: 'b' }]] },
    { id: 'fLock', kind: 'fixed', face: 'front', joint: 'boot', name: 'Whisper bridge',
      pieces: [['box', 41, 46.6, 396, 411, { black: true }], ['box', 38.6, 44.6, 373, 394, {}], ['ball', 41.6, 391.6, 2.4], ['ball', 41, 383, 2.4], ['ball', 41.6, 375, 2.4]] },

    /* ============================ BACK (the thumb side) ============================ */
    /* ----- long joint: the left thumb's four low keys ----- */
    { id: 'P_C', kind: 'pad', face: 'back', joint: 'long', name: 'Low C pad',
      pieces: [['arm', [[-23.6, 638.6], [-20.6, 646], [-17.4, 652]], 5, 4.4, {}], ['cup', -15, 657.5, 11.6, {}]] },
    { id: 'LT_C', kind: 'touch', face: 'back', joint: 'long', name: 'Low C key', finger: 'LT', at: [-25.6, 634],
      pieces: [['shape', [[-31, 628.2], [-31.6, 633.6], [-29.6, 638.2], [-25.6, 640], [-20.6, 639.6], [-19.3, 636.6, 1], [-19.3, 628, 1]], { corner: true }],
        ['roller', [-29.6, 624], [-19.2, 624], 7.4]] },
    { id: 'LT_D', kind: 'touch', face: 'back', joint: 'long', name: 'Low D key', finger: 'LT', at: [-25, 606],
      pieces: [['shape', [[-30.9, 620, 1], [-30.6, 612], [-28.6, 603.5], [-26, 593], [-23.6, 584], [-22.4, 578], [-18, 578], [-18, 590], [-19, 604], [-19.2, 620, 1]], { corner: true }],
        ['arm', [[-20.4, 581], [-18.4, 572], [-16.6, 558], [-16.2, 500], [-16.3, 470], [-15.6, 459]], 4.6, 3, {}]] },
    { id: 'bStrip', kind: 'fixed', face: 'back', joint: 'long', name: 'Stop plate', pieces: [['box', -17.7, -14.2, 582, 624, { flat: true }]] },
    { id: 'LT_B', kind: 'touch', face: 'back', joint: 'long', name: 'Low B key', finger: 'LT', at: [-14, 634],
      pieces: [['arm', [[-17.4, 648], [-18.2, 664], [-18.3, 700], [-18.1, 800], [-17.9, 884]], 3.6, 3.2, { over: true }],
        ['arm', [[-17.9, 881], [-18.2, 887.6], [-19.8, 892.6], [-22.6, 895.4], [-26, 896.4], [-29.6, 896.2]], 3.2, 3.2, { over: true }],
        ['shape', [[-14.6, 625], [-17.8, 627], [-19.4, 632], [-19.3, 640], [-18.6, 646], [-17.6, 651.4], [-15.6, 651.6], [-13.4, 649.6], [-10.6, 646], [-9.2, 640], [-8.9, 633], [-9.7, 628], [-11.6, 625.4]], {}]] },
    { id: 'LT_Bb', kind: 'touch', face: 'back', joint: 'long', name: 'Low B♭ key', finger: 'LT', at: [-4.6, 634],
      pieces: [['arm', [[-10.6, 648], [-11.3, 666], [-10.6, 700], [-9.6, 760], [-9, 884]], 3.4, 3.2, { over: true }],
        ['arm', [[-9, 881], [-8.7, 887.6], [-7.1, 892.6], [-4.3, 895.4], [-0.9, 896.4], [2.6, 896.2]], 3.2, 3.2, { over: true }],
        ['shape', [[-4.5, 624.6], [-7.5, 626.5], [-8.6, 632], [-8.6, 640], [-9.6, 646], [-11.4, 650.4], [-9.8, 651.8], [-7.4, 650.2], [-3.6, 647.5], [-0.8, 644], [0, 637], [-0.4, 629], [-2, 625.6]], {}]] },
    { id: 'P_D', kind: 'pad', face: 'back', joint: 'long', name: 'Low D pad', pieces: [['cup', -14.9, 454.5, 10.5, {}]] },
    { id: 'bGuard', kind: 'fixed', face: 'back', joint: 'long', name: 'Low D key guard',
      pieces: [['shape', [[-33, 496, 1], [-30.6, 498.4], [-22.4, 498.2], [-19.6, 495.4, 1], [-19.4, 470], [-19.5, 447], [-17.6, 438], [-17.4, 430.4], [-20.4, 427.6], [-24.4, 428.6], [-25.6, 434.6], [-27.6, 440], [-32.4, 442.4, 1], [-33, 462]], { flat: true, corner: true }],
        ['screw', -21.4, 431.8, 1.4], ['screw', -26.2, 493.6, 1.4]] },
    // the low E♭ vent, the low C♯ vent and the low B pad stand on the long joint's outer (-X) side
    { id: 'P_Eb', kind: 'pad', face: 'back', joint: 'long', name: 'Low E♭ vent',
      pieces: [['arm', [[-43, 580.8], [-28.2, 581.2]], 2.6, 2.6, {}], ['stub', -40, -48, 558, 1.3], ['mush', -35.6, 557.5, 4.2, 10.5, { pad: 1 }]] },
    { id: 'P_Cs', kind: 'pad', face: 'back', joint: 'long', name: 'Low C♯ vent', pieces: [['mush', -40.6, 807, 3.7, 7.2, { pad: 0, nip: -46 }]] },
    { id: 'P_B', kind: 'pad', face: 'back', joint: 'long', name: 'Low B pad',
      pieces: [['arm', [[-45, 944], [-28.6, 944.6]], 2.6, 2.6, {}], ['mush', -40.8, 941.7, 6.8, 12.5, { pad: 1 }]] },
    /* ----- the bell: the low B♭ pad, its arm and the bridge across the joint ----- */
    { id: 'P_Bb', kind: 'pad', face: 'back', joint: 'bell', name: 'Low B♭ pad',
      pieces: [['arm', [[9.2, 962.6], [-8, 963], [-12.4, 966], [-13.2, 975], [-13.3, 997]], 3.2, 3.2, {}],
        ['box', -17.2, -9.4, 996, 1011, {}],
        ['cup', -13.6, 1107, 11.7, { pad: 90 }], ['arm', [[-13.3, 1011], [-13.6, 1106]], 3.4, 3, { over: true, tip: 'b' }]] },
    /* ----- wing joint: the left thumb's five keys ----- */
    { id: 'LT_hiD', kind: 'touch', face: 'back', joint: 'wing', name: 'High D key', finger: 'LT', at: [12.6, 635], carries: 'WV1',
      pieces: [['arm', [[15.4, 638.6], [16.2, 646], [16.4, 684], [17.4, 740], [18, 786], [16.6, 792.6], [12.8, 796.8], [12.2, 801.6], [14.6, 806], [19.6, 808.6], [22.8, 811.4], [23.5, 819], [23.6, 833]], 5.2, 2.6, {}],
        ['disc', 12.5, 635, 5.7, 5.8], ['cup', 23.6, 837.5, 5.9, {}]] },
    // (its lever comes straight down the wing beside the high D key's, from the vent it opens)
    { id: 'LT_hiC', kind: 'touch', face: 'back', joint: 'wing', name: 'High C key', finger: 'LT', at: [14, 624.6], carries: 'WV2',
      pieces: [['arm', [[18.4, 626.6], [21, 629.4], [22, 636], [22.1, 660], [22.5, 700], [23.1, 760], [23.5, 794]], 4.6, 3.2, {}],
        ['disc', 14.1, 624.5, 6, 4.9], ['cup', 23.5, 799, 6.3, {}]] },
    { id: 'LT_hiA', kind: 'touch', face: 'back', joint: 'wing', name: 'High A key', finger: 'LT', at: [18, 612.6], carries: 'WV3',
      pieces: [['shape', [[6.2, 612.5], [9.1, 616.7], [19.1, 617.9], [26.6, 616.8], [32.5, 616.2], [35.6, 619.5], [37.2, 625.6], [39.4, 625.6], [40, 616.7], [36.5, 610.5], [29.1, 607.5], [19.1, 607.1], [10.8, 608.3], [7, 610.4]], {}],
        ['arm', [[37.4, 684], [35.6, 702], [34.3, 740]], 2.4, 3.4, {}], ['box', 39.4, 46.4, 744, 756, {}], ['cup', 34, 745.8, 6.4, {}]] },
    { id: 'LT_Cs', kind: 'touch', face: 'back', joint: 'wing', name: 'C♯ key', finger: 'LT', at: [12.5, 600.8], carries: 'WV5',
      pieces: [['arm', [[21.8, 601.8], [37.2, 601.8]], 2.4, 2.4, {}],
        ['shape', [[2.9, 593.4, 1], [3, 600], [5.4, 603.4], [9.4, 604.6], [15.6, 604.6], [19.6, 603.4], [22, 600], [22.1, 593.4, 1]], { corner: true }],
        ['arm', [[21.5, 597], [21.2, 520], [20.3, 450], [19.8, 431]], 2.4, 3.4, {}], ['cup', 19.7, 426, 6.9, {}]] },
    { id: 'LT_W', kind: 'touch', face: 'back', joint: 'wing', name: 'Whisper key', finger: 'LT', at: [12.5, 584.4],
      pieces: [['arm', [[21.8, 584.4], [30.4, 584.4]], 2.4, 2.4, {}],
        ['shape', [[2.9, 592.8, 1], [22.1, 592.8, 1], [22, 585.4], [19.8, 581.6], [15.6, 580], [9.4, 580], [5.2, 581.6], [3, 585.4]], { corner: true }],
        ['roller', [6.2, 593.1], [15.8, 593.1], 8.4]] },
    { id: 'WV4', kind: 'pad', face: 'back', joint: 'wing', name: 'Pad', pieces: [['mush', 34.6, 448, 5.4, 7, { pad: -1 }]] },
    { id: 'P_W', kind: 'pad', face: 'back', joint: 'wing', name: 'Whisper pad',
      // (the two stubs are its tube's bracing on the wing's ring, as the front shows them: the rod up the wing's edge ends in the upper one)
      pieces: [['arm', [[36.2, 887.4], [44, 890.6]], 2.2, 2.2, {}], ['mush', 33.5, 886.6, 3.1, 4.8, { pad: -1 }],
        ['stub', 36.4, 42.4, 873, 1.4], ['stub', 37.9, 42.4, 851, 1.3]] },
    { id: 'bWing', kind: 'fixed', face: 'back', joint: 'wing', name: 'Springs and stops',
      pieces: [['arm', [[41, 593], [44.6, 585], [46.6, 572]], 1.6, 1.6, {}], ['screw', 31.6, 631.2, 2.4], ['arm', [[23.4, 626.4], [36.4, 626.4]], 2.4, 2.4, {}]] },
    /* ----- boot: the right thumb ----- */
    { id: 'RT_Bb', kind: 'touch', face: 'back', joint: 'boot', name: 'B♭ thumb key', finger: 'RT', at: [22, 353.8],
      pieces: [['arm', [[-1.8, 339], [-1.8, 318]], 3.6, 3.6, {}],
        ['shape', [[-3.6, 344], [-3, 350], [0, 354.8], [5, 357.4], [12, 358.3], [25, 358.4], [32.5, 358], [35.2, 356], [35.6, 352], [35, 349.3], [30, 349.1], [12, 349.3], [6, 348.6], [2.5, 346], [0.6, 342], [0, 336, 1], [-3.6, 336, 1]], { corner: true }],
        ['arm', [[-5.2, 289], [-12, 293.5], [-18.3, 293.3], [-19.5, 287], [-19.2, 279.4]], 3.2, 3.2, {}],
        ['roller', [14.3, 347.6], [31.8, 347.6], 2.9]] },
    { id: 'RT_E', kind: 'touch', face: 'back', joint: 'boot', name: 'Low E key (pancake)', finger: 'RT', at: [20, 331], carries: 'P_E',
      // (its two lugs run under the guard at the boot's edge: it is hinged there, not on the rod below it)
      pieces: [['arm', [[33.4, 338], [37.4, 338]], 3.2, 3.2, {}], ['arm', [[33.4, 325], [37.4, 325]], 3.2, 3.2, {}], ['under', [[2.9, 331], [3.6, 338.6], [8, 343], [14, 340], [12, 322], [6, 320.6], [3.4, 324]]],
        ['shape', [[8, 344], [14, 344.6], [26, 344.6], [32, 344], [34.6, 341.5], [35.2, 336], [35.2, 327], [34.4, 321.6], [30, 319.8], [24, 317.7], [18.5, 316.3], [11, 316.4], [7, 318.5], [5.2, 323], [5, 330], [5.2, 338], [6, 342]], {}]] },
    { id: 'RT_Fs', kind: 'touch', face: 'back', joint: 'boot', name: 'F♯ thumb key', finger: 'RT', at: [27, 310.4],
      // (its neck goes down to the left, to the rod b10)
      pieces: [['arm', [[19.5, 309.5], [14.6, 308], [10.6, 306.6]], 4, 3.4, {}],
        ['shape', [[17.2, 313.6], [20, 313], [33.5, 317.4], [36.2, 316.3], [36.6, 310], [35.8, 305.8], [30, 304.6], [22.5, 304.2], [18.5, 306], [16.8, 310]], {}],
        ['roller', [19.6, 315.6], [32.9, 320.2], 3.6]] },
    { id: 'RT_AbBbTr', kind: 'touch', face: 'back', joint: 'boot', name: 'A♭–B♭ trill key', finger: 'RT', at: [22.6, 296.4],
      pieces: [['arm', [[14.4, 290], [9.8, 284.6], [9.6, 264]], 3.6, 3, {}], ['shape', tear(28.9, 300, 13, 288.6, 9.4, 4, 0.34), {}]] },
    { id: 'RT_Ab', kind: 'touch', face: 'back', joint: 'boot', name: 'A♭ thumb key', finger: 'RT', at: [37.4, 300.8],
      // (its stem runs on down to the rod b19)
      pieces: [['arm', [[25.4, 292.4], [22.2, 287], [22, 262]], 4, 3, {}], ['arm', [[22, 263], [21.4, 250], [19.8, 239], [19.4, 229]], 3, 3, {}],
        ['shape', tear(44, 304.2, 24, 291, 10.6, 4.4, 0.34), {}]] },
    { id: 'RT_WLock', kind: 'fixed', face: 'back', joint: 'boot', name: 'Whisper key lock', finger: 'RT', at: [43.4, 384],
      pieces: [['box', 42.5, 48.3, 396, 411, { black: true }], ['box', 44.6, 49.6, 411, 426, {}], ['arm', [[36.6, 421], [46, 423]], 2.4, 2.4, {}],
        ['shape', [[38.6, 394], [45, 395], [48, 391], [47.6, 381], [45.6, 373], [41, 371], [38.6, 376], [39.6, 385]], { flat: true }], ['ball', 44.4, 389, 2.2], ['ball', 43.4, 377, 2.2]] },
    { id: 'bStrap', kind: 'fixed', face: 'back', joint: 'boot', name: 'Strap ring',
      pieces: [['disc', 0.4, 388.8, 9.3, 9.2, { flat: true }], ['screw', -4, 393.5, 1.2], ['screw', 5.5, 393.5, 1.2], ['screw', -3.5, 384, 1.2], ['screw', 5.8, 384.4, 1.2],
        ['arm', [[1.5, 393.2], [1.7, 380.6]], 2.4, 2.4, {}], ['ball', 1.5, 393.4, 1.3]] },
    { id: 'RT_guard', kind: 'fixed', face: 'back', joint: 'boot', name: 'Low E key guard',
      pieces: [['shape', [[36.4, 354.6], [38.6, 355.2], [41.2, 352], [42.6, 345], [42.9, 325], [42, 315], [40, 312.6], [37.2, 313], [36.6, 318], [36.9, 335], [36.5, 348]], { flat: true }]] },
    // the right ring finger's B♭ key and the G key come round the boot's -X edge; the right little finger's keys
    // wrap its +X edge, so their cork and a roller show from behind
    { id: 'R_Bb', kind: 'touch', face: 'back', joint: 'boot', name: 'B♭ key', part: true,
      pieces: [['shape', tear(2.2, 276, -27, 277.6, 6.8, 2.6, 0.3), {}]] },
    { id: 'bBoot', kind: 'fixed', face: 'back', joint: 'boot', name: 'Boot keywork',
      pieces: [['box', -38, -34.6, 270, 293, {}], ['arm', [[-12.5, 270.5], [-12.5, 264.5], [8.7, 264.5]], 3, 3, { corner: true }],
        ['shape', [[-32.5, 319.5], [-31, 322.3], [-26, 322.8], [-20.5, 321.5], [-18, 319], [-19, 316.5], [-23, 315.2], [-29, 315.6]], { flat: true }],
        ['screw', -28.8, 319.6, 1.5], ['screw', -20.8, 318.2, 1.5],
        ['arm', [[-25.5, 316], [-29.5, 305], [-31.6, 295], [-31.4, 270], [-30.6, 200], [-29.7, 150], [-29, 138], [-26.4, 129], [-24, 124.6]], 4.4, 3, {}],
        ['shape', [[-30, 127], [-27, 129.5], [-21, 126.5], [-18, 122], [-19.5, 119.5], [-25, 119.5], [-29.5, 122.5]], { flat: true }],
        ['screw', -25, 124.2, 1.2], ['screw', -20.2, 122, 1.2],
        ['shape', tear(7.6, 178.3, -3.6, 178.5, 8.4, 3, 0.36), {}],
        ['arm', [[-12, 157], [21.6, 157]], 3.6, 3.6, {}], ['arm', [[10, 156], [9.6, 147], [6.2, 138], [5.2, 130]], 3.2, 3.2, {}],
        ['box', -2.5, 0.2, 105, 133, { flat: true }], ['box', 0, 12.5, 113, 122.6, { flat: true }],
        ['dark', [[35.5, 277], [38.5, 277.4], [45.3, 265.8], [44.5, 264], [35.5, 262.2]]], ['dark', [[35.5, 259.4], [46, 262.4], [48.9, 258.2], [44, 254.4], [35.5, 252.4]]],
        ['under', [[35.5, 253], [44, 254.6], [48.9, 258], [50.2, 251.6], [48.6, 247.4], [45.4, 244.6], [35.5, 242.6]]]] },
    { id: 'BP1', kind: 'pad', face: 'back', joint: 'boot', name: 'Pad', pieces: [['cup', -8.3, 236.7, 13, {}], ['arm', [[-26.7, 238.3], [-8, 236.7]], 3.8, 2.4, { over: true, tip: 'b' }]] },
    { id: 'BP2', kind: 'pad', face: 'back', joint: 'boot', name: 'Pad', pieces: [['arm', [[-11.3, 204], [-14.5, 196], [-13.8, 190], [-4, 189]], 3.4, 3.2, {}], ['cup', -11.3, 209.2, 8.3, {}]] },
    { id: 'BP3', kind: 'pad', face: 'back', joint: 'boot', name: 'Pad', pieces: [['arm', [[-27.5, 190], [-26.5, 175], [-22, 161], [-14, 152], [-6.4, 148]], 3.2, 3, {}], ['cup', -3.7, 146.7, 7.7, {}]] },
    { id: 'BP4', kind: 'pad', face: 'back', joint: 'boot', name: 'Pad',
      pieces: [['cup', 11.2, 75, 11.2, { pad: -135 }], ['arm', [[11, 122], [11.1, 75]], 3.4, 2.8, { over: true, tip: 'b' }]] },
    { id: 'bFoot', kind: 'fixed', face: 'back', joint: 'boot', name: 'Pad guard',
      pieces: [['arm', [[-5, 72], [-4.8, 64], [0, 62.2], [22, 62.4], [24.6, 66.6], [24.7, 73.6]], 3, 3, { corner: true }],
        ['shape', [[-7.6, 74], [-3.4, 74], [-2.6, 64], [-6.9, 64]], { flat: true, corner: true }], ['screw', -5.1, 71, 1.2], ['screw', -4.7, 66.6, 1.2], ['ball', 24.2, 72.6, 1.5]] },
  ];
  S.key = id => S.keys.find(k => k.id === id);

  // ----- words for the parts that are not keys (shown with the names): [face, X, H, words, the height its word likes] -----
  S.parts = [
    ['front', -13.6, 1215, 'Bell'], ['front', -13.6, 760, 'Long joint'], ['front', 28, 770, 'Wing joint'], ['front', 0, 150, 'Boot'],
    ['back', 51, 942, 'Bocal'], ['back', 214, 829, 'Reed', 798], ['back', 80, 352, 'Hand rest'], ['back', 34, 886.6, 'Whisper pad'],
  ];

  // ----- what moves when keys are pressed (the design document's §7, and what the photograph shows) -----
  // keys: a Set of touch ids. 'L1h' and 'L2h' are half-holes: the finger rolled down, the top of its hole open.
  // Returns: open (every linked pad: is it open now?), down (every key or pad away from its rest), half (which holes are
  // half covered).
  // Linked here are the pads whose connection the photograph or the published sources show: the bell's pad and the
  // long joint's three low pads (each low key also holds shut the pads below it), the left little finger's two vents,
  // the pancake's own pad, the whisper pad (the whisper key OR the pancake, through the bridge), the speaker vents on
  // the wing, the thumb C♯ vent and the B♭ vent between the right hand's first two holes. The boot's other pads are
  // drawn where the photograph shows them and are left still.
  S.restOpen = { P_Bb: true, P_B: true, P_C: true, P_D: true, P_E: true, P_W: true };
  S.pads = ['P_Bb', 'P_B', 'P_Cs', 'P_C', 'P_Eb', 'P_D', 'P_E', 'P_W', 'WV1', 'WV2', 'WV3', 'WV5', 'P_Bbv'];
  S.touches = S.keys.filter(k => k.finger && !k.part && k.kind !== 'fixed').map(k => k.id);
  S.linkage = function (keys) {
    const K = keys instanceof Set ? keys : new Set(keys || []), has = k => K.has(k);
    const half = { L1: has('L1h'), L2: has('L2h') };
    const open = {
      P_Bb: !has('LT_Bb'),
      P_B: !has('LT_B'),
      P_C: !(has('LT_C') || has('LT_B')),
      P_D: !(has('LT_D') || has('LT_C') || has('LT_B')),
      P_Cs: has('LP_Cs'),
      P_Eb: has('LP_Eb'),
      P_E: !has('RT_E'),
      P_W: !(has('LT_W') || has('RT_E')),             // the pancake shuts it too, through the boot-to-wing bridge
      WV1: has('LT_hiD'), WV2: has('LT_hiC'), WV3: has('LT_hiA'), WV5: has('LT_Cs'),
      P_Bbv: has('RT_Bb') || has('R_Bb'),
    };
    const down = new Set();
    for (const k of K) down.add(k === 'L1h' ? 'L1' : k === 'L2h' ? 'L2' : k);
    for (const p of S.pads) if (open[p] !== !!S.restOpen[p]) down.add(p);
    return { open, down, half };
  };

  S.fingerNames = { LT: 'Left thumb', L1: 'Left 1st finger', L2: 'Left 2nd finger', L3: 'Left 3rd finger', L4: 'Left little finger',
    RT: 'Right thumb', R1: 'Right 1st finger', R2: 'Right 2nd finger', R3: 'Right 3rd finger', R4: 'Right little finger' };

  global.BassoonShape = S;
})(typeof window !== 'undefined' ? window : globalThis);
