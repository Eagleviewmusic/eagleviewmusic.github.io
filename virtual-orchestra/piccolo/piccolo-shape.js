/*
 * piccolo-shape.js: the measurements of the piccolo, read by BOTH pictures (the flat drawing, piccolo-2d.js, and the 3D
 * model, piccolo-3d.js), by the Orchestra Pit's seat (_tools/seat.mjs) and by the design document's own pictures
 * (virtual-orchestra/_docs/piccolo/tools/build.mjs). Fix a number here and every picture follows.
 *
 * The instrument: a piccolo in C, Boehm system, closed G sharp, split E, a conical grenadilla body and a silver head
 * joint, after the Yamaha YPC-82 in the design document's photo A. It has two joints (head, body) and no foot joint:
 * its lowest note is D.
 *
 * THE FRAME (the same as the Virtual Flute's):
 *   x   millimetres along the piccolo from the middle of the embouchure hole; + = toward the foot
 *   u   millimetres across, as the front photograph shows it: + = the FAR side (away from the player, where the G sharp
 *       lever reaches), - = the player's side (the rods). In 3D this is y.
 *   z   millimetres toward the front (the way the key cups face)
 *   th  degrees round the tube: 0 = front, + = toward the far side, - = toward the player's side, 180 = back (the thumb)
 *   R   millimetres out from the tube's axis;  u = R sin th,  z = R cos th
 *
 * Where the numbers come from: x and u from photo A (the front, seen straight on, 0.168 mm to the pixel); z from photo B
 * (the player's side, seen straight on); the back from photos B, C and D. See the design document, section 2.
 */
(function (global) {
  'use strict';
  const S = {}, RAD = Math.PI / 180;

  S.about = 'Piccolo in C, Boehm system, conical grenadilla body, silver head joint, closed G sharp, split E';
  S.x0 = -48.5; S.x1 = 261.4;                         // the crown's top, the end of the foot ring: 310 mm in all
  S.at = (x, th, R) => ({ x, u: R * Math.sin(th * RAD), z: R * Math.cos(th * RAD) });

  // ----- the outside of the tube: [x, radius]; a third value of 1 = a real corner -----
  S.head = [
    [-48.5, 0], [-48.4, 1.6], [-48.2, 2.85], [-47.7, 4.4], [-47.2, 5.15], [-46.7, 5.58], [-46.1, 5.88], [-45.6, 6.0, 1],   // the crown: a low dome
    [-45.4, 6.18, 1], [-44.7, 6.46], [-44.0, 6.74], [-43.6, 6.82], [-43.25, 6.68], [-43.02, 6.3], [-42.95, 5.95, 1],           // on one narrow bead: its sloping face knurled, its lower edge a plain roll
    [45.8, 5.95, 1], [45.86, 6.16, 1], [46.6, 6.18], [47.8, 6.22], [48.9, 6.32], [49.9, 6.5], [50.8, 6.78], [51.6, 7.14], [52.3, 7.51], [52.8, 7.8], [53.15, 7.95, 1],   // the shoulder of the socket
    [69.9, 7.95, 1], [70.15, 7.75, 1],
  ];
  S.crownRing = [-45.35, -43.95];                       // the knurled part
  S.body = [
    [70.2, 8.25, 1], [70.5, 8.4, 1], [71.6, 8.48], [72.6, 8.62], [73.6, 8.78], [74.1, 8.82, 1], [74.26, 8.7, 1],            // the ring at the top of the wood: silver, flared a little
    [74.3, 8.78, 1], [88.5, 8.62], [105, 8.47], [122, 8.33], [139, 8.2], [156, 8.08], [172, 7.98], [189, 7.88], [206, 7.76], [223, 7.6], [240, 7.47], [257.0, 7.37, 1],   // the wood
    [257.05, 7.37, 1], [258.35, 7.37, 1], [258.5, 7.2, 1], [258.65, 7.37, 1], [259.75, 7.37, 1], [259.9, 7.2, 1], [260.05, 7.35, 1], [260.7, 7.1], [261.2, 6.5], [261.4, 5.6, 1], [261.35, 4.3, 1],   // the foot's metal ring, three bands
  ];
  S.wood = [74.3, 257.0];
  S.bore = { head: 5.5, foot: 4.2 };                  // inside radii (11.0 mm in the head; the body narrows toward the foot)
  // the tenon on the body, hidden in the head joint's socket until the two are taken apart: [x0, x1, radius, what it is]
  S.tenon = [[52.8, 54.0, 6.85, 'silver'], [54.0, 62.5, 6.95, 'cork'], [62.5, 70.2, 7.0, 'silver']];
  S.joints = { head: [-48.5, 70.2], body: [70.2, 261.4] };
  S.jointOf = x => x < 70.18 ? 'head' : 'body';
  const radiusIn = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const a = P[i - 1], b = P[i], t = (x - a[0]) / ((b[0] - a[0]) || 1); return a[1] + (b[1] - a[1]) * t; } return P[P.length - 1][1]; };
  S.R = x => x < 70.18 ? radiusIn(S.head, x) : radiusIn(S.body, x);

  // ----- the lip plate: silver, bent round the tube on a radius of its own; the hole cut through it and its riser -----
  // outline: as the front photograph shows it, [x, u]; the player's side (-u) is the long straight one
  S.lip = {
    r: 10.4, zc: -1.5,                                // the bend's radius, and its centre (z); the plate's top stands at z 8.9
    hole: { x: 0, u: -0.8, hx: 5.6, hu: 4.6 },        // 11.2 x 9.2 mm
    outline: [[-19.8, -1.5], [-19.7, -3.9], [-19.0, -6.2], [-17.6, -8.05], [-15.6, -9.15], [-12.3, -9.65], [-5.5, -9.8], [0, -9.85], [7.9, -9.95], [12.9, -10], [16.3, -9.75], [18.65, -8.9], [20.3, -7.4],
      [21.05, -5.0], [21.1, -2.35], [20.3, 0.7], [19.3, 3.7], [17.3, 6.55], [14.3, 8.4], [10.25, 9.45], [5.4, 9.95], [0, 10.05], [-5.5, 9.8], [-10.25, 9.05], [-13.9, 7.75], [-16.6, 5.75], [-18.6, 2.85], [-19.6, 0.5]],
    back: { x0: -13.5, x1: 14.5, z: -4.4 },           // how far round it comes on the player's side (photo B)
  };

  // ----- the rods: [id, x0, x1, u, z, radius] (the tubes; each runs on inside the ball of the post at its ends) -----
  S.rods = [
    { id: 'main', x0: 95.3, x1: 234.4, u: -15.6, z: 4.65, r: 1.9 },          // the hands' keys turn on it
    { id: 'trill', x0: 85.5, x1: 227.8, u: -16.5, z: -1.45, r: 1.5 },        // the two trill keys, behind it
    { id: 'split', x0: 166.2, x1: 195.6, u: -19.5, z: 1.3, r: 1.0 },         // the split E's own rod, outside the others
    { id: 'thumb', x0: 118.0, x1: 159.1, u: -11.7, z: -5.4, r: 1.3 },        // the two thumb keys
    { id: 'foot', x0: 234.4, x1: 254.5, u: 0, z: 12.0, r: 2.3 },             // the E flat key's, across the middle of the front
  ];
  S.rod = id => S.rods.find(r => r.id === id);
  // the posts' ball tops: rod, x, the ball's radius
  S.posts = [
    ['main', 95.3, 2.05], ['main', 117.9, 2.05], ['main', 177.1, 1.95], ['main', 234.4, 2.1],
    ['trill', 85.5, 2.0], ['trill', 227.8, 1.95],
    ['thumb', 118.0, 1.9], ['thumb', 159.1, 1.9],
    ['foot', 234.4, 2.3], ['foot', 254.5, 2.3],
  ];
  // the long silver strips let into the wood, which carry the posts: [x0, x1, th, width], a point at each end
  S.ribs = [
    { x0: 76.8, x1: 240.6, th: -62, w: 4.4 },         // under the main rod and the trill rod
    { x0: 113.5, x1: 163.5, th: -118, w: 4.2 },       // under the thumb keys
    { x0: 230.6, x1: 258.0, th: 0, w: 5.0 },          // under the E flat key
  ];

  // ----- the pad cups. Each covers one tone hole -----
  // hole: the note that sounds when this is the highest open hole · rest: how it stands with no finger down
  // d: the disc a finger presses, on top of this cup (L2, L3, R1 press a disc that lies over TWO cups: see S.discs)
  const H = 3.1, HD = 4.6;                            // how far a cup's face, and a finger disc's, stand above the wood
  S.cups = [
    { id: 'L1',   x: 112.2, th: -11,  r: 5.4, rod: 'main',  rest: 'open',   hole: 'C♯', name: 'C key', disc: 5.45 },
    { id: 'Th',   x: 122.2, th: -147, r: 5.3, rod: 'thumb', rest: 'open',   hole: 'C',  name: 'Thumb key' },
    { id: 'Bb',   x: 133.9, th: -10.6, r: 5.5, rod: 'main', rest: 'open',   hole: 'B',  name: 'B♭ key' },
    { id: 'A',    x: 144.6, th: -10.4, r: 5.45, rod: 'main', rest: 'open',  hole: 'B♭', name: 'A key' },
    { id: 'G1',   x: 157.2, th: -5,   r: 5.45, rod: 'main', rest: 'open',   hole: 'A',  name: 'G key' },
    { id: 'G2',   x: 166.0, th: -8.4, r: 5.45, rod: 'split', rest: 'open',  hole: 'G♯', name: 'Lower G key' },
    { id: 'GsP',  x: 168.5, th: -119, r: 4.9, rod: 'main',  rest: 'closed', hole: 'G♯', name: 'G♯ pad' },
    { id: 'Fs',   x: 179.9, th: -13,  r: 5.45, rod: 'main', rest: 'open',   hole: 'G',  name: 'F♯ key' },
    { id: 'F',    x: 192.4, th: -10.3, r: 5.5, rod: 'main', rest: 'open',   hole: 'F♯', name: 'F key' },
    { id: 'E',    x: 207.0, th: -11.8, r: 5.5, rod: 'main', rest: 'open',   hole: 'F',  name: 'E key', disc: 5.6 },
    { id: 'D',    x: 221.8, th: -11.6, r: 5.5, rod: 'main', rest: 'open',   hole: 'E',  name: 'D key', disc: 5.6 },
    { id: 'EbP',  x: 235.2, th: 56,   r: 5.6, h: 1.6, rod: 'foot',  rest: 'closed', hole: 'D♯', name: 'E♭ pad' },            // (h: it lies closer to the wood than the rest)
    { id: 'trDsP', x: 96.2, th: -134, r: 4.2, rod: 'trill', rest: 'closed', hole: 'D♯ trill', name: 'D♯ trill pad' },
    { id: 'trDP', x: 106.1, th: -134, r: 4.2, rod: 'trill', rest: 'closed', hole: 'D trill', name: 'D trill pad' },
  ];
  for (const c of S.cups) { c.R = S.R(c.x) + (c.h || H); const p = S.at(c.x, c.th, c.R); c.u = p.u; c.z = p.z; }
  S.cup = id => S.cups.find(c => c.id === id);

  // ----- the finger discs: dished, about as wide as a cup. on: the cup it is fixed to; over: the cup it lies on through
  // a little cork, and so closes too -----
  S.discs = [
    { id: 'L1', x: 112.2, th: -11, r: 5.45, on: 'L1', finger: 'L1' },
    { id: 'L2', x: 139.4, th: -11.2, r: 5.4, on: 'A', over: 'Bb', finger: 'L2' },
    { id: 'L3', x: 161.8, th: 5, r: 5.6, on: 'G1', over: 'G2', finger: 'L3' },          // reaches a little to the far side, for the ring finger
    { id: 'R1', x: 186.0, th: -11.6, r: 5.45, on: 'F', over: 'Fs', finger: 'R1' },
    { id: 'R2', x: 207.0, th: -10, r: 5.6, on: 'E', finger: 'R2' },
    { id: 'R3', x: 221.8, th: -10, r: 5.6, on: 'D', finger: 'R3' },
  ];
  for (const d of S.discs) { d.R = S.R(d.x) + HD; const p = S.at(d.x, d.th, d.R); d.u = p.u; d.z = p.z; }
  S.disc = id => S.discs.find(d => d.id === id);

  // ----- the arms from the rod to the cups: at x on the rod; tip: how far past the rod (u) its point shows -----
  S.arms = [
    { cup: 'L1', x: 112.2, tip: -18.6 }, { cup: 'Bb', x: 133.1, tip: -17.7 }, { cup: 'A', x: 144.6, tip: -18.1 },
    { cup: 'G1', x: 156.1, tip: -18.4 }, { cup: 'G2', x: 166.0, tip: -22.5 }, { cup: 'Fs', x: 180.3, tip: -17.5 },
    { cup: 'F', x: 192.0, tip: -17.4 }, { cup: 'E', x: 206.1, tip: -17.5 }, { cup: 'D', x: 221.4, tip: -17.5 },
  ];
  // little pointed collars on the rods that carry no cup on the front: [rod, x, u of the point]
  S.collars = [['trill', 96.6, -18.7], ['trill', 106.2, -18.8], ['main', 148.7, -18.1], ['main', 173.9, -17.5], ['main', 186.0, -17.4]];
  // the two clamps that tie the split E's rod to the main one: x, from u to u
  S.clamps = [{ x: 183.0, u0: -21.1, u1: -9.2, w: 2.2 }, { x: 194.9, u0: -21.1, u1: -12.0, w: 2.2 }];

  // ----- what the fingers press beside the cups -----
  // outline: as photo A shows it, [x, u]
  S.touches = {
    // G sharp: a flat bar from the main rod across the tube, opening into a long dished spoon beyond the far edge
    Gs: {
      name: 'G♯ lever', finger: 'L4', hint: 'left little finger', rod: 'main', at: [165.4, 17.6],
      bar: [[172.9, -9.1], [173.0, -5.7], [173.0, 1.0], [173.0, 6.9]], barW: 2.2,
      spoon: [[172.0, 6.9], [171.35, 8.05], [169.7, 9.05], [166.65, 10.55], [162.45, 12.7], [159.4, 15.2], [158.25, 17.7], [158.1, 19.75], [159.1, 21.6], [161.3, 22.95], [163.3, 23.3], [166.15, 22.65],
        [169.2, 20.8], [171.55, 18.3], [173.05, 15.3], [173.9, 11.9], [174.1, 6.9]],
      z: [[-15.6, 4.65], [-14, 6.9], [-12, 8.1], [-10, 9.1], [-7, 10.2], [-4, 10.9], [0, 11.3], [7, 10.8], [14, 9.3], [23.3, 7.2]],        // its height along the way: [u, z]
    },
    // the B flat side lever: a small pear on the rods, beside the right first finger
    BbL: {
      name: 'B♭ side lever', finger: 'R1', hint: 'right first finger, rolled over', rod: 'main', at: [172.8, -12.7],
      outline: [[169.15, -15.35], [169.0, -14.45], [169.95, -14.1], [170.45, -12.7], [171.4, -11.1], [172.95, -10.25], [174.6, -10.55], [175.7, -11.95], [175.6, -13.6], [174.3, -14.75], [172.4, -15.1], [170.6, -15.05], [169.9, -15.65]],
      arm: [[169.7, -17.4], [169.6, -14.6]], z: 10.7,        // it stands ABOVE the G sharp bar, which runs in under it
    },
    // the two trill touches: bars that climb from the trill rod over the main rod, each ending in a little pad for the finger
    trD: { name: 'D trill key', finger: 'R2', hint: 'right second finger', rod: 'trill', at: [199.7, -17.0], x: 199.7, w: 3.3, u0: -20.1, u1: -11.6, z: 8.2 },
    trDs: { name: 'D♯ trill key', finger: 'R3', hint: 'right third finger', rod: 'trill', at: [214.6, -17.0], x: 214.6, w: 3.6, u0: -19.7, u1: -11.8, z: 8.2 },
    // E flat: a round plate, one side cut nearly straight, on the player's side; its pad is on the far side (cup EbP)
    Eb: {
      name: 'E♭ key', finger: 'R4', hint: 'right little finger', rod: 'foot', at: [247.2, -9.4],
      outline: [[253.45, -9.28], [253.36, -8.0], [253.09, -7.16], [252.64, -6.47], [252.02, -5.91], [251.23, -5.47], [250.25, -5.15], [249.06, -4.96], [247.25, -4.9], [245.44, -4.96], [244.25, -5.15], [243.27, -5.47], [242.48, -5.91], [241.86, -6.47], [241.41, -7.16], [241.14, -8.0], [241.05, -9.28], [241.16, -10.24], [241.49, -11.07], [242.03, -11.82], [242.76, -12.45], [243.66, -12.97], [244.71, -13.35], [245.89, -13.58], [247.25, -13.66], [248.61, -13.58], [249.79, -13.35], [250.84, -12.97], [251.74, -12.45], [252.47, -11.82], [253.01, -11.07], [253.34, -10.24]],      // a rounded oblong: a flattish top, a rounder bottom
      pad: [[237.47, 2.77], [236.38, 3.77], [234.7, 4.44], [232.51, 5.27], [230.83, 6.1], [229.74, 7.1], [229.57, 7.94], [230.16, 8.95], [231.67, 9.8], [234.02, 10.23], [236.21, 10.16], [238.22, 9.66], [239.65, 8.83], [240.49, 7.65], [240.74, 6.65], [240.07, 5.8], [239.32, 4.96], [238.9, 3.78], [238.81, 2.77]],      // its pad on the far side, with the arm it widens out of, as the front shows it
      face: -51, R: 11.9, len: 13.2, wid: 12.6, armX: 247.8,        // in 3D it is a plate that faces 51 degrees round toward the player
    },
    // the thumb's two keys, on the back: v = across as the BACK is seen (+ = toward the rods, the player's side)
    T: {
      name: 'Thumb B key', finger: 'LT', hint: 'left thumb', rod: 'thumb', back: true, at: [134.7, 0.3],
      th: -153, R: 13.2, x0: 126.6, x1: 142.8, v0: -4.5, v1: 5.0, armX: 140.5,                      // a rounded rectangle, 16 x 9.5 mm, one piece with the thumb cup
    },
    Tb: {
      name: 'Thumb B♭ key', finger: 'LT', hint: 'left thumb, slid toward the head', rod: 'thumb', back: true, at: [121.2, 3.6],
      th: -153, R: 14.6, armX: 122.1,                 // a blade that grows straight out of its collar on the rod and lies across the thumb cup, close beside the B key
      outline: [[121.2, 9.4], [120.6, 8.7], [119.4, 7.8], [118.0, 6.8], [117.3, 5.4], [117.8, 3.8], [119.1, 2.0], [120.7, 0.2], [122.3, -1.3], [123.8, -2.4], [125.1, -2.6], [126.0, -1.7], [126.1, 0.2], [125.5, 2.8], [124.6, 5.6], [123.7, 8.2], [123.0, 9.4]],
    },
  };

  // ----- which cups are shut, for a set of keys the fingers hold -----
  // keys: T Tb L1 L2 L3 Gs | R1 R2 R3 Eb, and trD trDs BbL
  S.linkage = function (keys) {
    const has = k => keys.has(k), shut = new Set(['GsP', 'EbP', 'trDP', 'trDsP']);
    if (has('L1')) shut.add('L1');
    if (has('T') || has('Tb')) shut.add('Th');                                       // either thumb key shuts the thumb hole
    if (has('L2')) shut.add('A');
    if (has('L2') || has('Tb') || has('BbL') || has('R1')) shut.add('Bb');           // R1: the "1 and 1" B flat
    if (has('L3')) shut.add('G1');
    if (has('L3') || has('R2')) shut.add('G2');                                      // R2 alone: the split E
    if (has('R1') || has('R2') || has('R3')) shut.add('Fs');                         // any finger of the right hand
    if (has('R1')) shut.add('F');
    if (has('R2')) shut.add('E');
    if (has('R3')) shut.add('D');
    if (has('Gs')) shut.delete('GsP');
    if (has('Eb')) shut.delete('EbP');
    if (has('trD')) shut.delete('trDP');
    if (has('trDs')) shut.delete('trDsP');
    return shut;
  };
  // the keys a finger can hold, in the order a chart lists them
  S.keys = ['T', 'Tb', 'L1', 'L2', 'L3', 'Gs', 'BbL', 'R1', 'trD', 'R2', 'trDs', 'R3', 'Eb'];

  // ----- the fingerings: written pitch (the piccolo sounds an octave higher), then one or more ways to finger it -----
  // thumb (T the B key, Tb the B flat key, - off), left hand, right hand, then any other keys. The Woodwind Fingering
  // Guide's basic chart for flute and piccolo and its piccolo chart; the design document, section 6.
  S.chart = [
    ['D4', 'T 123 123'], ['D#4', 'T 123 123 Eb'], ['E4', 'T 123 12- Eb'], ['F4', 'T 123 1-- Eb'], ['F#4', 'T 123 --3 Eb'],
    ['G4', 'T 123 --- Eb'], ['G#4', 'T 123 --- G# Eb'], ['A4', 'T 12- --- Eb'], ['A#4', 'T 1-- 1-- Eb', 'Tb 1-- --- Eb', 'T 1-- --- BbL Eb'], ['B4', 'T 1-- --- Eb'],
    ['C5', '- 1-- --- Eb'], ['C#5', '- --- --- Eb'], ['D5', 'T -23 123'], ['D#5', 'T -23 123 Eb'], ['E5', 'T 123 12- Eb'], ['F5', 'T 123 1-- Eb'], ['F#5', 'T 123 --3 Eb'],
    ['G5', 'T 123 --- Eb'], ['G#5', 'T 123 --- G# Eb'], ['A5', 'T 12- --- Eb'], ['A#5', 'T 1-- 1-- Eb', 'Tb 1-- --- Eb', 'T 1-- --- BbL Eb'], ['B5', 'T 1-- --- Eb'],
    ['C6', '- 1-- --- Eb'], ['C#6', '- --- --- Eb'], ['D6', 'T -23 --- Eb'], ['D#6', 'T 123 123 G# Eb'], ['E6', 'T 12- 12- Eb'], ['F6', 'T 1-3 1-- Eb'], ['F#6', 'T 1-3 --3 Eb', 'T 1-3 -23'],
    ['G6', '- 123 --- Eb'], ['G#6', '- -23 -23 G# Eb', '- -23 --- G# Eb'], ['A6', 'T -2- 1-- Eb'], ['A#6', 'T --- 1-- D'], ['B6', 'T 1-3 --- D#'], ['C7', '- 123 1-- G#'],
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = S;
  global.PiccoloShape = S;
})(typeof window !== 'undefined' ? window : globalThis);
