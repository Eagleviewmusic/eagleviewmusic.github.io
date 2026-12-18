// The single horn in F: its shape, measured once and used by both pictures (horn-2d.js draws it flat, horn-3d.js
// builds it in 3D). An ordinary script: window.HornShape.
//
// Everything is in millimetres in the frame of the catalogue photo of the Eastman EFH360 (the design document's
// "photo A"): +x right, +y up, +z toward the rotor caps (the face the photo shows), origin = centre of the body coil.
// Measured by laying a millimetre grid over that photo (_tools/overlay.html) and checked the same way.
//
//   tubes    [{ id, part, lit, metal, pts: [[x, y, z, r], ...] }]   centre lines about 2.5 mm apart, in the air's
//            order; r = OUTSIDE radius there. part = what moves together; lit = what lights together.
//   sleeves  [{ a, b, r, part, lit, metal }]    ferrules: short cylinders round a tube
//   posts    [{ a, b, r, part, metal }]         braces and rods
//   saddles  [{ a, b, width, thick, metal }]    the plates the lever rack stands on (a = foot, b = top)
//   straps   [{ id, pts, width, thick, face, metal, part }]   flat straps (the leadpipe brace, the guard under the coil)
//   rotors, levers, rod, hooks, ring, mouthpiece, bell, parts (how each comes off), labels, lights (the air's order)
(function (root) {
  'use strict';
  const rad = d => d * Math.PI / 180;

  // ----- path tools -----
  // A smooth line through hand-placed points [x, y, z, r] (centripetal Catmull-Rom), stepped every STEP mm.
  const STEP = 2.5;
  function spline(ctrl) {
    const P = ctrl.map(p => p.slice());
    for (let i = 1; i < P.length; i++) for (let k = 2; k < 4; k++) if (P[i][k] == null) P[i][k] = P[i - 1][k];   // z and r carry on
    const d2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const pts = [P[0], ...P, P[P.length - 1]];
    const fine = [];
    for (let i = 1; i < pts.length - 2; i++) {
      const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2];
      const t0 = 0, t1 = t0 + Math.sqrt(d2(p0, p1)) || 1e-3, t2 = t1 + (Math.sqrt(d2(p1, p2)) || 1e-3), t3 = t2 + (Math.sqrt(d2(p2, p3)) || 1e-3);
      const n = Math.max(2, Math.ceil(d2(p1, p2) / 0.6));
      for (let s = 0; s < n; s++) {
        const t = t1 + (t2 - t1) * s / n, q = [];
        for (let k = 0; k < 4; k++) {
          const A1 = (t1 - t) / (t1 - t0) * p0[k] + (t - t0) / (t1 - t0) * p1[k];
          const A2 = (t2 - t) / (t2 - t1) * p1[k] + (t - t1) / (t2 - t1) * p2[k];
          const A3 = (t3 - t) / (t3 - t2) * p2[k] + (t - t2) / (t3 - t2) * p3[k];
          const B1 = (t2 - t) / (t2 - t0) * A1 + (t - t0) / (t2 - t0) * A2;
          const B2 = (t3 - t) / (t3 - t1) * A2 + (t - t1) / (t3 - t1) * A3;
          q.push((t2 - t) / (t2 - t1) * B1 + (t - t1) / (t2 - t1) * B2);
        }
        fine.push(q);
      }
    }
    fine.push(P[P.length - 1].slice());
    // even steps along the line
    const out = [fine[0]]; let acc = 0;
    for (let i = 1; i < fine.length; i++) {
      acc += d2(fine[i - 1], fine[i]);
      if (acc >= STEP) { out.push(fine[i]); acc = 0; }
    }
    const last = fine[fine.length - 1];
    if (d2(out[out.length - 1], last) > 0.3) out.push(last); else out[out.length - 1] = last;
    return out.map(p => p.map(v => Math.round(v * 100) / 100));
  }
  // Points on a straight run, so the smooth line stays straight between its ends
  function run(a, b, n) {
    const out = [];
    n = n || Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14));
    for (let i = 0; i <= n; i++) out.push(a.map((v, k) => b[k] == null || v == null ? v : v + (b[k] - v) * i / n));
    return out;
  }
  // A hoop round the coil's centre: keys [angle (degrees, 0 = right, 90 = top), radius from the centre, z, tube r]
  // Between its keys each value (radius, depth, tube radius) runs on a smooth curve through them (Catmull-Rom over the
  // angle), never a straight line from key to key: straight lines made a corner at every key, and a hoop is one bend.
  const O = [0, 2];
  function hoop(keys, every) {
    const out = [], last = keys.length - 1;
    const slope = (i, k) => { const a = keys[Math.max(0, i - 1)], b = keys[Math.min(last, i + 1)]; return (b[k] - a[k]) / (b[0] - a[0]); };
    for (let i = 0; i < last; i++) {
      const a = keys[i], b = keys[i + 1], h = b[0] - a[0], n = Math.max(1, Math.round(Math.abs(h) / (every || 7)));
      for (let s = i ? 1 : 0; s <= n; s++) {
        const t = s / n, t2 = t * t, t3 = t2 * t, v = [a[0] + h * t];
        for (let k = 1; k < 4; k++) v.push((2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * slope(i, k) + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * h * slope(i + 1, k));
        out.push([O[0] + v[1] * Math.cos(rad(v[0])), O[1] + v[1] * Math.sin(rad(v[0])), v[2], v[3]]);
      }
    }
    return out;
  }

  const tubes = [], sleeves = [], posts = [];
  const tube = (id, part, lit, metal, ctrl) => { const t = { id, part, lit, metal, pts: spline(ctrl) }; tubes.push(t); return t; };
  const sleeve = (a, b, r, part, lit, metal) => sleeves.push({ a, b, r, part, lit, metal: metal || 'nickel' });
  const post = (a, b, r, part, metal) => posts.push({ a, b, r: r || 2, part: part || 'body', metal: metal || 'brass' });
  // a ferrule on a tube: centred s mm along it from its start (negative = from its end)
  function ferrule(t, s, len, grow, lit, metal) {
    const p = t.pts, i = Math.max(1, Math.min(p.length - 2, s >= 0 ? Math.round(s / STEP) : p.length - 1 + Math.round(s / STEP)));
    const a = p[i - 1], b = p[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l];
    const c = p[i], h = len / 2;
    sleeve([c[0] - u[0] * h, c[1] - u[1] * h, c[2] - u[2] * h], [c[0] + u[0] * h, c[1] + u[1] * h, c[2] + u[2] * h], c[3] + (grow || 0.7), t.part, lit || t.lit, metal);
  }

  // ----- depths (z): the coil's hoops lie at 0; the valve slides in front; the main tuning slide behind -----
  const Z_SLIDE = 12, Z_MAIN = -20, Z_LEAD = -15, Z_DEEP = -34, Z_PORT = 12;
  const BORE_R = 6.5;                     // 11.9 mm bore + wall = 13 mm outside

  // ----- the rotors -----
  const rotors = [
    { n: 1, c: [-42.4, 55.7, Z_PORT], rCase: 13, rCap: 14.5, zFront: 26, zBack: -6 },
    { n: 2, c: [-6.4, 50.9, Z_PORT], rCase: 13, rCap: 14.5, zFront: 26, zBack: -6 },
    { n: 3, c: [31.0, 44.5, Z_PORT], rCase: 13, rCap: 14.5, zFront: 26, zBack: -6 },
  ];
  const R1 = rotors[0].c, R2 = rotors[1].c, R3 = rotors[2].c;

  // ----- the air's path -----
  // 1. Mouthpiece (built by each picture from this): rim at the far left, pointing along the leadpipe
  const mouthpiece = { rim: [-220, 131, Z_LEAD], dir: [1, 0, 0], length: 62, rimR: 12.75, cupR: 8.75, shankR: 3.6, inside: 16 };

  // 2. Leadpipe: straight across the top (behind the ring), then down the right side behind the bell tail,
  //    and round to the left into the main tuning slide's lower tube
  const leadpipe = tube('leadpipe', 'leadpipe', 'leadpipe', 'brass', [
    ...run([-172, 131, Z_LEAD, 4.9], [56, 131, Z_LEAD, 5.9]),
    [80, 123, -20, 6.0], [103, 104.5, -24, 6.1], [124, 77, -25, 6.2], [139, 43, -25, 6.3], [146, 8, -25, 6.4], [145, -25, -26, 6.5],
    [136, -52, -30, 6.5], [120, -70, Z_DEEP, 6.5], [100, -78, Z_DEEP, 6.5], [82, -76, -32, 6.5], [71, -72.8, -25, 6.5], [62, -69.9, Z_MAIN, 6.5],
  ]);
  sleeve([-172, 131, Z_LEAD], [-159, 131, Z_LEAD], 6.3, 'leadpipe', 'leadpipe', 'brass');   // the receiver

  // 3. Main tuning slide: two parallel tubes falling about 11 degrees to the right, a crook at the far left.
  //    The lower tube brings the air in, the upper takes it out. The crook and its outer legs pull off to the left.
  const mLow = x => -69.5 - 0.199 * (x - 60), mUp = x => 3 - 0.1954 * (x - 70);
  const mainIn = tube('mainIn', 'main', 'main', 'brass', run([62, mLow(62), Z_MAIN, BORE_R], [-116, mLow(-116), Z_MAIN, BORE_R]));
  const cT = [-0.981, 0.195], cN = [0.195, 0.981];             // along the tubes (leftward), and across them
  const cA = [-120, mLow(-120)], GAP = 72.4, cC = [cA[0] + cN[0] * GAP / 2, cA[1] + cN[1] * GAP / 2];
  const crookPts = [];
  for (let a = -90; a <= 90; a += 15) crookPts.push([cC[0] + (GAP / 2) * (Math.cos(rad(a)) * cT[0] + Math.sin(rad(a)) * cN[0]), cC[1] + (GAP / 2) * (Math.cos(rad(a)) * cT[1] + Math.sin(rad(a)) * cN[1]), Z_MAIN, 7]);
  const mainCrook = tube('mainCrook', 'mainSlide', 'main', 'brass', [
    [-116, mLow(-116), Z_MAIN, 7], [cA[0], cA[1], Z_MAIN, 7], ...crookPts.slice(1, -1),
    [cA[0] + cN[0] * GAP, cA[1] + cN[1] * GAP, Z_MAIN, 7], [-102, mUp(-102), Z_MAIN, 7],
  ]);
  const mainOut = tube('mainOut', 'main', 'main', 'brass', run([-102, mUp(-102), Z_MAIN, BORE_R], [72, mUp(72), Z_MAIN, BORE_R]));
  sleeve([-124, mLow(-124), Z_MAIN], [-111, mLow(-111), Z_MAIN], 7.6, 'mainSlide', 'main');
  sleeve([-112, mUp(-112), Z_MAIN], [-97, mUp(-97), Z_MAIN], 7.6, 'mainSlide', 'main');
  sleeve([55, mLow(55), Z_MAIN], [66, mLow(66), Z_MAIN], 7.4, 'main', 'main');
  sleeve([62, mUp(62), Z_MAIN], [75, mUp(75), Z_MAIN], 7.4, 'main', 'main');
  post([-103, mUp(-103) - 6, Z_MAIN], [-111.5, mLow(-111.5) + 6, Z_MAIN], 2, 'mainSlide', 'brass');   // the slide's brace

  // 4. Return loop: from the upper tube down the right side, along the bottom, up the left as the inner left arc,
  //    over into rotor 1 from the left
  //    It leaves the upper tube in one even elbow and comes forward as it goes, so that along the bottom and up the
  //    left it lies in FRONT of the body's first lap (which dives behind it: the two share one track seen from the front).
  const ret = tube('return', 'return', 'return', 'brass', [
    [72, mUp(72), Z_MAIN, BORE_R], [84, -0.5, -18.5], [94, -6.5, -15], [100.5, -16, -10], [103.8, -28, -5.5],
    ...hoop([[-22, 112, -3.5, BORE_R], [-35, 115.5, -2.5, BORE_R], [-50, 119.5, -2, BORE_R], [-65, 122.5, -2, BORE_R], [-80, 124.2, -2, 6.6], [-92, 125.2, -2, 6.6], [-102, 127.5, -2, 6.6], [-112, 131.5, -2, 6.7],
      [-124, 136.5, -2, 6.7], [-135, 139.5, -2, 6.8], [-147, 139.5, -2, 6.8], [-160, 136.5, -1.5, 6.9], [-180, 133, -1, 7], [-198, 132, -1, 7]]),
    [-121, 52, 0, 7], [-108, 64, 2, 6.9], [-90, 69.5, 5, 6.8], [-72, 66.5, 9, 6.6], [-60, 62.3, Z_PORT, BORE_R], [-52, 60, Z_PORT, BORE_R],
  ]);
  ferrule(ret, -6, 12, 0.8);

  // 5. The valve block: knuckles join the casings across the top
  tube('knuckle12', 'valves', 'valves', 'brass', run([R1[0] + 9, R1[1] + 6.5, Z_PORT, BORE_R], [R2[0] - 9, R2[1] + 8, Z_PORT, BORE_R], 3));
  tube('knuckle23', 'valves', 'valves', 'brass', run([R2[0] + 9, R2[1] + 6.5, Z_PORT, BORE_R], [R3[0] - 9, R3[1] + 8, Z_PORT, BORE_R], 3));

  // 5a-c. The valve slides. Each casing hangs two nickel legs (they stay); below their ferrules the brass slide pulls off
  //       straight down the legs. The legs lean about 15 degrees.
  const legs = [
    { n: 1, a: [[-49.5, 46], [-76.7, -52]], b: [[-31, 44], [-57.8, -52]] },
    { n: 2, a: [[-14, 41], [-35, -34]], b: [[2.5, 40], [-17.5, -34]] },
    { n: 3, a: [[19.5, 34.5], [-5, -62]], b: [[37, 33], [14.4, -62]] },
  ];
  for (const L of legs) {
    for (const k of ['a', 'b']) {
      const [top, bot] = L[k];
      const t = tube('v' + L.n + 'leg' + k.toUpperCase(), 'valves', 'v' + L.n, 'nickel', run([top[0], top[1], Z_SLIDE, BORE_R], [bot[0], bot[1], Z_SLIDE, BORE_R]));
      ferrule(t, -4, 8, 0.8);
    }
  }
  for (const L of legs) {
    const C = rotors[L.n - 1].c;
    for (const k of ['a', 'b']) {
      const T = L[k][0];
      tube('v' + L.n + 'elbow' + k.toUpperCase(), 'valves', 'v' + L.n, 'brass', [[T[0], T[1], Z_SLIDE, BORE_R], [T[0] + 1.1, T[1] + 4, Z_SLIDE, BORE_R], [C[0] + (T[0] - C[0]) * 0.5, C[1] + (T[1] - C[1]) * 0.5, Z_PORT, BORE_R]]);
    }
  }
  const dn = (p, s) => [p[0] - 0.259 * s, p[1] - 0.966 * s];   // s mm further down a leg
  // 1st valve slide: the left leg swings left into a round loop; the right leg runs on down into the loop's bottom
  const v1 = tube('v1slide', 'v1slide', 'v1', 'brass', [
    [-76.7, -52, Z_SLIDE, BORE_R], [-79, -57.5], [-85, -62], [-95, -63.6], [-107, -64],
    ...[115, 140, 165, 190, 215, 240, 265].map(a => [-107 + 30 * Math.cos(rad(a)), -94 + 30 * Math.sin(rad(a))]),
    [-97, -122.5], [-85, -116], [-75, -105], [-68, -91], [-63.5, -75], [-60, -62], [-57.8, -52],
  ]);
  // 2nd valve slide: a short U
  const v2 = tube('v2slide', 'v2slide', 'v2', 'brass', [
    [-35, -34, Z_SLIDE, BORE_R], [-36, -39.5], [-33.6, -45.5], [-27.5, -48.6], [-21.3, -46.4], [-18.3, -40.5], [-17.5, -34],
  ]);
  // 3rd valve slide: the left leg runs down and round the outside in a big loop, over the top and down inside into a
  // tight U back up to the right leg (the "pretzel"). Its right side stands forward to clear the bell tail.
  const v3 = tube('v3slide', 'v3slide', 'v3', 'brass', [
    [-5, -62, Z_SLIDE, BORE_R], [-10.5, -82], [-14.5, -100], [-12.5, -117], [-3, -133], [14, -142.5, 13], [35, -143.5, 14], [56, -140, 15],
    [78, -134, 17], [98, -124, 19], [116, -106, 21], [128, -84, 22], [132.5, -62, 22], [128, -40, 21], [115, -24.5, 20], [95, -18.5, 18],
    [75, -20.5, 15], [59, -29, 13], [50, -42, 12.5], [47, -58, Z_SLIDE], [46.5, -80], [46, -100], [43, -116], [36, -127], [26.5, -131],
    [17, -127.5], [10, -117], [6.7, -100], [9.5, -82], [14.4, -62],
  ]);

  // 6. Body, first lap ("tube A"): out of rotor 3 to the right, down the right side inside the bell tail, along the
  //    bottom, then ONE WHOLE LAP hidden behind the other hoops (up the left, over the top behind the ring, down the
  //    right behind the bell tail), along the bottom again as the lowest hoop and up the left as the outer ring.
  //    (Without that lap the open horn comes out 0.8 m too short for a horn in F; the close-up of the bottom of the
  //    coil shows a tube peeping from behind the upper hoop.)
  //    Every hoop is one smooth bend (the photo's outline, read pixel by pixel round the coil's centre, is a spiral
  //    with no flat run and no corner). Depths: the first lap dives behind the return loop as it leaves rotor 3, lies
  //    at -17 along the bottom, and goes on back to -35.5 up the left, where it must pass BEHIND the main tuning
  //    slide's crook; it stays there over the top (one flat hoop), then comes forward down the right.
  const body = tube('body', 'body', 'body', 'brass', [
    [R3[0] + 11, R3[1] + 2, Z_PORT, BORE_R], [61, 44.8, 9, BORE_R], [77, 40.5, 4, 6.6], [93, 31, -2, 6.7], [105, 17, -7, 6.8],
    ...hoop([[-3.4, 114, -11, 6.8], [-14, 116.5, -16.5, 6.8], [-25, 117.3, -17.5, 6.8], [-40, 119.5, -17, 6.8], [-55, 122.5, -17, 6.8], [-70, 126, -17, 6.8], [-85, 128.5, -17, 6.8], [-100, 131.5, -18, 6.8], [-112, 136, -20, 6.8],
      [-124, 140.5, -23, 6.9], [-135, 143.5, -26.5, 6.9], [-148, 145, -30.5, 6.9], [-160, 145.5, -33.5, 6.9], [-170, 145.8, -35, 7], [-180, 146, -35.5, 7], [-205, 146, -35.5, 7], [-222, 146, -35.5, 7], [-240, 145, -35.5, 7],
      [-255, 143.5, -35.5, 7], [-270, 142.5, -35.5, 7.1], [-285, 140.5, -35.5, 7.1], [-300, 137, -35.5, 7.2], [-315, 132.5, -30, 7.2], [-330, 129.5, -21, 7.3], [-345, 128.5, -15.5, 7.3],
      // the second lap: inside the bell tail down the right, round the bottom as the lowest hoop, up the left as the outer ring
      [-360, 129, -14.5, 7.4], [-375, 131, -15, 7.5], [-390, 133, -16.5, 7.6], [-405, 135.5, -18.5, 7.8], [-420, 139.5, -18, 7.9], [-435, 143.8, -14.5, 8], [-450, 147, -9, 8.2], [-460, 148, -7, 8.3], [-468, 149.5, -5.5, 8.4],
      [-476, 151.5, -4.5, 8.5], [-484, 153.4, -3.8, 8.5], [-495, 155.5, -3.5, 8.6], [-505, 156.5, -3.5, 8.6], [-512, 156.7, -3.5, 8.6], [-520, 155.9, -3.5, 8.6], [-526.7, 155.5, -3.5, 8.6]]),
  ]);
  ferrule(body, 14, 15, 0.8);                                             // the nickel sleeve as it leaves rotor 3
  // 7. Bell tail: the outer ring carries on over the top and down the right as the fattest tube and
  //    leaves the coil at the lower right. It ends at the bell's screw ring.
  //    Its centre line was taken off the photo's outline (the row-by-row edge, less the tube's radius): from the right
  //    side of the coil it is ONE circular bend of radius 189.5 mm (centre -41.1, -6.6) that runs out straight along
  //    the bell's axis from 255 mm back from the rim. In depth it does the same: level beside the coil, then one even
  //    bend back until it lies along the axis. It never swings forward first: that made a kink above the screw ring.
  const RIM = [-38, -318.5, -77.5], RIM_R = 156;
  const AX = (() => { const c = Math.cos(rad(13.4)), s = Math.sin(rad(13.4)); return [0.6 * c, 0.8 * c, s]; })();   // from the rim back up the bell
  const back = d => [RIM[0] + AX[0] * d, RIM[1] + AX[1] * d, RIM[2] + AX[2] * d];
  // [mm back from the rim, outside radius], measured across the flare in the photo
  // (smoothed so that it opens faster and faster toward the rim, never slower: a wobble shows as dents in a mirror finish)
  const FLARE = [[160, 31.1], [154, 32.3], [140, 35.3], [125, 39.2], [110, 44.2], [100, 48.2], [85, 55.6], [70, 64.6], [55, 76], [40, 96], [30, 110.5], [20, 125.5], [12, 137.5], [5, 149], [0, RIM_R + 1]];
  const TAIL_END = [...back(FLARE[0][0]), FLARE[0][1]];
  const BEND = { c: [-41.1, -6.6], r: 189.5, from: 2.6, to: -36.87 };       // the tail's last bend: degrees round its own centre
  const bendPts = [[-4, 13.85], [-10, 14.3], [-16, 15], [-22, 16], [-28, 17.4], [-34, 19.1]].map(([a, r]) => {
    const along = BEND.r * rad(BEND.from - a), all = BEND.r * rad(BEND.from - BEND.to);      // mm round the bend so far, and in all
    return [BEND.c[0] + BEND.r * Math.cos(rad(a)), BEND.c[1] + BEND.r * Math.sin(rad(a)), -3 - Math.tan(rad(13.4)) * along * along / (2 * all), r];
  });
  const tail = tube('tail', 'tail', 'tail', 'brass', [
    ...hoop([[-166.7, 155.5, -3.5, 8.6], [-176, 154.3, -3, 8.7], [-188, 153.2, -1.5, 8.8], [-200, 151.7, -0.4, 8.8], [-216, 150.6, 0, 9], [-228, 149.2, 0, 9.1], [-240, 147.3, 0, 9.2], [-256, 145.5, 0, 9.4], [-272, 144.5, 0, 9.6],
      [-288, 144, 0, 10], [-304, 143.6, 0, 10.7], [-320, 143.9, -0.5, 11.4], [-336, 144.7, -2, 12.2], [-348, 146, -2.8, 12.9], [-360, 148.2, -3, 13.6]]),
    ...bendPts, [...back(254.6), 19.9], [...back(240), 21.15], [...back(220), 22.9], [...back(205), 24.4], [...back(192), 25.8], [...back(180), 27.4], TAIL_END,
  ]);
  ferrule(tail, 2.5, 16, 1);                                                 // the joint sleeve on the left
  // 8. Bell flare: from the screw ring to the rim. Its mouth faces down-left and AWAY from the cap face (about 13
  //    degrees): the catalogue photo shows the outside of the flare.
  const flare = tube('flare', 'flare', 'flare', 'brass', FLARE.map(([d, r]) => [...back(d), r]));
  const bell = {
    c: RIM, n: [-AX[0], -AX[1], -AX[2]], r: RIM_R + 1, bead: 1.9,
    ring: { c: [TAIL_END[0], TAIL_END[1], TAIL_END[2]], n: [-AX[0], -AX[1], -AX[2]], r: FLARE[0][1] + 0.1, len: 9 },   // the knurled screw ring
    profile: FLARE,                                              // [mm back from the rim, outside radius]
  };

  // ----- levers, hinge rod, hooks, braces -----
  const rod = { a: [-39.2, 91.2, 16], b: [45.6, 73.1, 16], r: 2 };
  const levers = [
    { n: 1, pivot: [-16, 86.2, 16], tip: [-6.9, 146.3, 30], width: 12, neck: 5 },
    { n: 2, pivot: [5, 81.8, 16], tip: [15.1, 141, 30], width: 12, neck: 5 },
    { n: 3, pivot: [25.6, 77.4, 16], tip: [40.5, 137.8, 30], width: 12, neck: 5 },
  ];
  const hooks = {
    // the little finger's hook: a nickel plate soldered along the bell tail, its upper end curled up into a lip
    finger: { metal: 'nickel', plate: [[90, 113, 12.5], [60, 138, 11.5]], lip: [56, 143, 20], width: 9 },
    // the thumb's hook: a flat nickel-silver strap from the bell tail, curving right and down to a curl
    thumb: { metal: 'nickel', pts: [[-60, 126, 8], [-45, 127.5, 11], [-30, 125, 12], [-20, 120, 10], [-17, 114, 6]], width: 6 },
  };
  // the two flat brass plates the lever rack stands on: each rises from a knuckle between two casings to the hinge rod
  const saddles = [
    { a: [-15.5, 62, 13], b: [-14.5, 82.5, 15], width: 9.5, thick: 2, metal: 'brass' },
    { a: [19.3, 57, 13], b: [20, 76.5, 15], width: 9.5, thick: 2, metal: 'brass' },
  ];
  // flat straps: face = the way the strap's flat side looks
  const straps = [
    // the leadpipe brace: leaves the underside of the leadpipe behind the receiver, bends down in an S and lies along the outer ring
    { id: 'leadpipeBrace', metal: 'nickel', part: 'leadpipe', width: 4, thick: 1.2, face: [0, 0, 1],
      pts: [[-156, 126, -12], [-140, 125.3, -11], [-126, 122.5, -8], [-118.5, 113.5, 2], [-118.5, 101.5, 9.6], [-125.5, 89, 10], [-134, 76.5, 10]] },
    // the guard under the coil: a long thin strip soldered flat to the underside of the lowest hoop
    { id: 'guard', metal: 'brass', part: 'body', width: 5, thick: 1, face: [0, -1, 0],
      pts: [-36, -22, -8, 5, 17].map(x => { const p = body.pts.filter(q => q[1] < -120 && Math.abs(q[0] - x) < 1.5).reduce((a, b) => (b[1] < a[1] ? b : a)); return [p[0], p[1] - p[3] - 0.5, p[2]]; }) },
  ];
  const ring = { c: [-32, -70, -8], r: 10, tubeR: 2, from: [-32, mLow(-32) - 3, Z_MAIN + 5] };   // the small fixed ring under the 2nd slide
  post([-146.5, 80, 0], [-131, 76, -3], 1.8, 'body');                        // ring to inner arc, upper
  post([-150.5, -55, -3], [-136.5, -52.5, -29], 1.8, 'body');                // ring to the hidden lap behind it, lower
  post([136, -5, -3], [118.5, -4, -7], 1.8, 'body');                       // bell tail to tube A
  { // hoops to the bell tail, above the screw ring (it stays with the body): from under the lowest hoop to the nearest side of the tail
    const a = [31, -146, -13.5], c = back(183), l = Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]), k = 25.5 / l;
    post(a, [c[0] + (a[0] - c[0]) * k, c[1] + (a[1] - c[1]) * k, c[2] + (a[2] - c[2]) * k], 2, 'body');
  }
  post([-42.3, -123, -2.5], [-43.2, -138, -4.5], 1.6, 'body');               // between the two bottom hoops
  post([-66, -3, Z_SLIDE], [-47, -8, Z_SLIDE], 1.5, 'valves', 'nickel');     // between the 1st slide's legs
  post([-26, -8, Z_SLIDE], [-8, -12, Z_SLIDE], 1.5, 'valves', 'nickel');     // between the 1st and 2nd valves' legs
  post([-2, -48, Z_SLIDE], [9, -51, Z_SLIDE], 1.5, 'valves', 'nickel');      // between the 3rd valve's legs
  post([104, -113, 16], [111.5, -121.5, 0.8], 1.5, 'v3slide');               // on the big loop

  // ----- how each part comes off -----
  const parts = {
    mouthpiece: { move: [-1, 0, 0], free: 30 },
    mainSlide: { move: [cT[0], cT[1], 0], free: 45, tune: 10 },
    v1slide: { move: [-0.259, -0.966, 0], free: 40, valve: 1 },
    v2slide: { move: [-0.259, -0.966, 0], free: 30, valve: 2 },
    v3slide: { move: [-0.259, -0.966, 0], free: 40, valve: 3 },
    caps: { move: [0, 0, 1], free: 12, turns: 2 },
    flare: { move: bell.ring.n, free: 60, turns: 2.5, pitch: 1.5 },
  };
  const lights = ['mouthpiece', 'leadpipe', 'main', 'return', 'valves', 'v1', 'v2', 'v3', 'body', 'tail', 'flare'];
  const labels = [
    { id: 'mouthpiece', text: 'Mouthpiece', at: [-205, 131, Z_LEAD], part: 'mouthpiece' },
    { id: 'leadpipe', text: 'Leadpipe', at: [-120, 131, Z_LEAD], part: 'leadpipe' },
    { id: 'levers', text: 'Valve levers', at: [15, 141, 30], part: 'valves' },
    { id: 'fingerHook', text: 'Finger hook', at: [62, 140, 12], part: 'tail' },
    { id: 'thumbHook', text: 'Thumb hook', at: [-40, 127, 10], part: 'tail' },
    { id: 'rotors', text: 'Rotary valves', at: [31, 44.5, 30], part: 'valves' },
    { id: 'mainSlide', text: 'Main tuning slide', at: [-112, 38, Z_MAIN], part: 'mainSlide' },
    { id: 'v1', text: '1st valve slide', at: [-137, -94, Z_SLIDE], part: 'v1slide' },
    { id: 'v2', text: '2nd valve slide', at: [-27.5, -48.6, Z_SLIDE], part: 'v2slide' },
    { id: 'v3', text: '3rd valve slide', at: [132, -62, 22], part: 'v3slide' },
    { id: 'tail', text: 'Bell tail', at: [148, 20, -3], part: 'tail' },
    { id: 'bellRing', text: 'Bell ring (the bell screws off)', at: [TAIL_END[0] + 26, TAIL_END[1] - 20, TAIL_END[2]], part: 'tail' },
    { id: 'flare', text: 'Bell flare', at: [20, -300, RIM[2] + 22], part: 'flare' },
  ];

  // the open horn's length along the air's path (a check: a horn in F is about 3.86 m)
  const len = t => t.pts.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - t.pts[i - 1][0], p[1] - t.pts[i - 1][1], p[2] - t.pts[i - 1][2]) : 0), 0);
  const open = [leadpipe, mainIn, mainCrook, mainOut, ret, body, tail, flare].reduce((s, t) => s + len(t), 0) + 80 + mouthpiece.length - mouthpiece.inside;
  const valveLen = n => tubes.filter(t => t.lit === 'v' + n).reduce((s, t) => s + len(t), 0);

  root.HornShape = {
    tubes, sleeves, posts, saddles, straps, rotors, levers, rod, hooks, ring, mouthpiece, bell, parts, lights, labels,
    centre: O, legLean: 15, lengths: { open: Math.round(open), v1: Math.round(valveLen(1)), v2: Math.round(valveLen(2)), v3: Math.round(valveLen(3)) },
    tubeById: id => tubes.find(t => t.id === id),
    version: 7,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
