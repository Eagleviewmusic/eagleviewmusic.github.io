// Virtual Piano: the instrument's measurements, and its three pictures.
//
// THE INSTRUMENT is a concert grand piano: 88 keys from A0 to C8, about 274 cm long and 157 cm wide, its lid hinged
// along the straight (bass) side and held open on its stick, three legs, three pedals. Nothing here is copied from
// one maker's piano: the measurements are the ordinary ones of a concert grand, in centimetres.
//
//   x  across the piano, from the bass side (0) to the treble side (157)
//   y  from the front edge, where the player sits (0), back to the tail (274)
//   z  up from the floor
//
// Inside, from the front: the tuning pins, the gap the hammers come up through (they strike from below), the dampers
// lying on the strings, then the strings running back over the soundboard to their bridge. The bass strings (wound
// in copper, one or two to a note) cross over the others on a bridge of their own; every other note has three steel
// strings. The top twenty notes have no dampers, as on a real piano.
//
// Over the soundboard lies the iron plate, painted gold: one sheet with openings where the soundboard shows (a big
// one under the strings, one round the bass bridge, round holes in its wide part along the curve), and four bars
// standing up from it in the gaps between the groups of strings. Strips of red felt lie under the strings in front
// of the brass studs they pass through and behind the bridges; the inside of the rim is lined with wood. Under the
// case: three tapering legs on brass casters, and the lyre with its three pedals and two rods.
//
// THE THREE PICTURES are one drawing seen by three cameras (VIEWS, below): the whole piano from the front right with
// its lid open; the keys from just above the player; and straight down from above with the lid off (turned so the
// keyboard is on the left, which is how a piano this long fits the page). Each key, hammer, damper and string is
// its own piece in all three, so the page can move them: PianoArt.art(svg) does that, and piano.js tells it when.
// The pictures are not all one shape: the whole piano is nearly square (beside the examples on the page); the keys
// and the view from above are wide (the page gives them its whole width, the examples under them). Each camera
// says its own size (w, h). In a window taller than it is wide the page is one narrow column, and a wide picture
// would be tiny in it: there the keys and the view from above have a second, squarer camera each (keysTall,
// topTall). A picture is only drawn the first time it is asked for.
(function (global) {
  'use strict';
  const n = v => Math.round(v * 10) / 10, n2 = v => Math.round(v * 100) / 100;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pp = pts => pts.map(p => n(p[0]) + ',' + n(p[1])).join(' ');

  // ---------- the keys ----------
  const COUNT = 88, LOW = 21;                               // MIDI: the bottom key is A0
  const IS_NATURAL = [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1];
  const NAME = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  const CASE_W = 157, CASE_L = 274, KB_W = 122.6, WW = KB_W / 52, KX0 = (CASE_W - KB_W) / 2;
  const KEY_Y0 = 2.4, KEY_Y1 = 17.4, BLK_Y0 = 7.9, KEY_Z = 73, BLK_Z = 74.25, DIP = 1;
  // a black key does not sit exactly over the crack between two white ones: the outer ones of each group lean outwards
  const BLACK_OFF = { 1: -0.14, 3: 0.14, 6: -0.2, 8: 0, 10: 0.2 };
  const KEYS = [];
  for (let i = 0, w = 0; i < COUNT; i++) {
    const midi = LOW + i, pc = midi % 12, natural = !!IS_NATURAL[pc];
    KEYS.push({ i, midi, pc, natural, name: NAME[pc], oct: Math.floor(midi / 12) - 1, w: natural ? w : -1,
      x: natural ? KX0 + (w + 0.5) * WW : KX0 + (w + BLACK_OFF[pc]) * WW, hz: 440 * Math.pow(2, (midi - 69) / 12) });
    if (natural) w++;
  }

  // ---------- the strings ----------
  // Each note's strings: how long the part that sings is (from the agraffe at the front to the bridge), where along
  // it the hammer strikes, and which way it runs. The hammers stand in one straight line (STRIKE_Y), in five groups
  // with a bar of the iron plate between one group and the next.
  const STRIKE_Y = 52, DAMPERS = 68;                        // the top twenty notes have no damper
  // (the first gap is the widest: the long bar of the plate that runs beside the bass strings passes through it)
  const SECTIONS = [0, 20, 36, 54, 71, 88], GAPS = [7, 2.6, 2.6, 2.6];
  const table = (tab, i, log) => {
    for (let k = 0; k < tab.length - 1; k++) {
      const [i0, v0] = tab[k], [i1, v1] = tab[k + 1];
      if (i <= i1) { const t = (i - i0) / (i1 - i0); return log ? v0 * Math.pow(v1 / v0, t) : v0 + (v1 - v0) * t; }
    }
    return tab[tab.length - 1][1];
  };
  const LENGTHS = [[20, 187], [27, 128], [39, 66.5], [51, 34.5], [63, 17.8], [75, 9.5], [87, 5.2]];
  const ANGLES = [[20, -9], [27, -7.5], [39, -5.5], [51, -4], [63, -2.5], [87, -1]];
  const STRIKES = [[0, 0.105], [39, 0.11], [51, 0.105], [63, 0.09], [75, 0.075], [87, 0.06]];
  const PITCH = (KB_W - 1.8 - GAPS.reduce((a, b) => a + b, 0)) / 87;
  // (heights: the soundboard lies under the plate, the strings over it, the bass strings over the others)
  const Z_STR = 93.6, Z_BASS = 95.6, Z_PLATE = 91, Z_SB = 88.6, Z_RIM = 100, Z_BOT = 62, Z_HAMMER = Z_PLATE + 0.2;      // (Z_HAMMER: a hammer at rest)
  const PIN_Y0 = 24.8;                                      // the tuning pins stand between this line and the studs the strings pass through
  const STR = KEYS.map(k => {
    const i = k.i, sec = SECTIONS.findIndex((s, j) => i >= s && i < SECTIONS[j + 1]), bass = sec === 0;
    const x = KX0 + 0.9 + i * PITCH + GAPS.slice(0, sec).reduce((a, b) => a + b, 0);
    const L = bass ? 201 - 51 * i / 19 : table(LENGTHS, i, true), a = (bass ? 13 + 4 * i / 19 : table(ANGLES, i)) * Math.PI / 180;
    const d = [Math.sin(a), Math.cos(a)], at = table(STRIKES, i) * L, along = (p, t) => [p[0] + d[0] * t, p[1] + d[1] * t];
    const S = [x, STRIKE_Y], A = along(S, -at), B = along(A, L);
    const strands = i < 8 ? 1 : i < 20 ? 2 : 3, offs = strands === 3 ? [-0.36, 0, 0.36] : strands === 2 ? [-0.27, 0.27] : [0];
    // In front of the stud (or, for the top notes, the bar) each string crosses a strip of red felt and ends on its
    // tuning pin. The pins stand in slanting rows: a narrow band of them in the bass, where the stud is near the
    // front of the piano, and a deep field in the treble.
    const room = (A[1] - PIN_Y0) / d[1], f0 = i >= 54 ? 2.4 : 1.4, felt = [f0, f0 + clamp(room * 0.2, 1.3, 2.6)];
    const p0 = felt[1] + 1, p1 = Math.max(p0 + 0.6, Math.min(room - 0.9, p0 + 15)), rows = clamp(1 + Math.floor((p1 - p0) / 0.85), 2, strands * 3);
    const pinAt = offs.map((w, j) => p0 + (p1 - p0) * ((i * strands + j) % rows) / (rows - 1));
    const PINS = offs.map((w, j) => { const p = along(A, -pinAt[j]); return [p[0] + d[1] * w, p[1] - d[0] * w]; });
    return { i, sec, bass, x, L, d, S, A, B, PIN: along(A, -Math.max(...pinAt)), PINS, offs, felt, HITCH: along(B, bass ? 16 : 8), FAR: along(B, 4.5),
      DAMP: along(S, 8.3), z: bass ? Z_BASS : Z_STR, strands, wound: bass, along };
  });

  // ---------- the case ----------
  // Its outline seen from above, going round from the front of the treble side: straight back, round the shoulder,
  // along the long curve (the hollow a singer stands in), round the tail and down the straight bass side.
  const RIM_T = 5.5, FRONT_IN = 23, LID_Y0 = 46;
  const CURVE = [[157, 23], [157, 45], [157, 66], [157, 76], [155.5, 84], [150, 91], [141, 97.5], [131, 105], [122.5, 115.5], [116.5, 130],
    [112.5, 150], [109.5, 175], [106.5, 200], [103, 224], [98, 245], [90, 260.5], [78, 269.5], [62, 273.5], [45, 274], [28, 272], [14, 266],
    [4.5, 255], [0.8, 242], [0, 228], [0, 200], [0, 120], [0, 23]];
  function spline(pts, per) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < per; k++) {
        const t = k / per, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(a => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3)));
      }
    }
    out.push(pts[pts.length - 1].slice());
    return out.map(p => [clamp(p[0], 0, CASE_W), clamp(p[1], 0, CASE_L)]);
  }
  const SIDE = spline(CURVE, 5), SIDE_ALL = SIDE;                            // the outside of the rim, from (157, 23) round to (0, 23)
  const INNER = SIDE.map((p, j) => {                        // the inside of the rim: the same line, a rim's thickness in
    const a = SIDE[Math.max(0, j - 1)], b = SIDE[Math.min(SIDE.length - 1, j + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
    return [p[0] - ty / l * RIM_T, Math.max(FRONT_IN, p[1] + tx / l * RIM_T)];
  });
  const LID = [[157, LID_Y0]].concat(SIDE.filter(p => p[1] > LID_Y0 + 1), [[0, LID_Y0]]), INNER_ALL = INNER, LID_ALL = LID;
  const LID_ANGLE = 46 * Math.PI / 180;
  const lidPoint = (x, y, lift) => [x * Math.cos(LID_ANGLE) - (lift || 0) * Math.sin(LID_ANGLE), y, Z_RIM + 1 + x * Math.sin(LID_ANGLE) + (lift || 0) * Math.cos(LID_ANGLE)];
  const ARM = [[0, Z_BOT], [0, 79.5], [0.35, 82.6], [1.3, 85.4], [2.9, 87.9], [5.2, 90.2], [8.2, 92.4], [11.8, 94.6], [15.6, 96.7], [19.4, 98.6], [23, Z_RIM], [23, Z_BOT]];      // an arm's side, as (y, z)
  const LEGS = [[13, 24], [144, 24], [47, 243]];
  // ---------- colours ----------
  // A struck key, its hammer and its strings light up in the colour of the note: the same seven as on the orchestra's
  // other instruments (C red, D orange, E yellow, F green, G teal, A blue, B purple). A black key runs from the
  // colour of the note below it to the colour of the note above.
  const NOTE_COLORS = { C: '#FF3B30', D: '#FF8A00', E: '#FFF200', F: '#34C759', G: '#30C0C6', A: '#007AFF', B: '#AF52DE' };
  const BELOW = 'CCDDEFFGGAAB', ABOVE = 'CDDEEFGGAABB';
  const colorsOf = k => [NOTE_COLORS[BELOW[k.pc]], NOTE_COLORS[ABOVE[k.pc]]];
  const hex = c => [1, 3, 5].map(j => parseInt(c.slice(j, j + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, j) => Math.round(v + (B[j] - v) * clamp(t, 0, 1)).toString(16).padStart(2, '0')).join(''); };
  const LIGHT = (() => { const v = [-0.3, -0.52, 0.8], l = Math.hypot(...v); return v.map(c => c / l); })();
  const lit = nr => Math.max(0, nr[0] * LIGHT[0] + nr[1] * LIGHT[1] + nr[2] * LIGHT[2]);
  const lacquer = nr => mix('#07080a', '#3b3f49', 0.1 + 0.9 * Math.pow(lit(nr), 1.4));          // polished black
  const brass = nr => mix('#6d5312', '#f0d27a', 0.2 + 0.8 * lit(nr));
  const veneer = nr => mix('#4a2010', '#b0672f', 0.22 + 0.78 * lit(nr));                        // the wood lining the inside of the rim
  const cast = nr => mix('#8b6b20', '#f3dc95', 0.1 + 0.9 * Math.pow(lit(nr), 1.2));          // a side of the gold plate, or of one of its bars
  const maple = nr => mix('#55361a', '#b58652', 0.2 + 0.8 * lit(nr));                           // a side of a bridge
  const BAR = { side: cast, edge: '#b48d36', top: '#d2ab4c', shine: '#f0da93', shadow: 0.28, slope: 0.52 };
  const BRIDGE = { side: maple, edge: '#b98c57', top: '#3f2e24', shadow: 0.25 };

  // ---------- the three cameras ----------
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = Math.hypot(...a) || 1; return a.map(c => c / l); };
  // A camera: where it is, what it looks at, and which points of the piano must fit which part of the page. P() puts
  // a point of the piano on the page and says how many page units a centimetre is worth there.
  function camera(name, o) {
    const fw = unit(sub(o.at, o.eye)), rt = unit(cross(fw, o.up || [0, 0, 1])), up = cross(rt, fw), dist = Math.hypot(...sub(o.at, o.eye));
    const raw = (x, y, z) => { const a = [x - o.eye[0], y - o.eye[1], z - o.eye[2]], w = o.flat ? dist : dot(a, fw); return [dot(a, rt) / w, -dot(a, up) / w, w]; };
    const pts = o.fit.map(p => raw(p[0], p[1], p[2])), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), pg = o.page;
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const f = o.widthOnly ? (pg.x1 - pg.x0) / (x1 - x0) : Math.min((pg.x1 - pg.x0) / (x1 - x0), (pg.y1 - pg.y0) / (y1 - y0));
    const ox = (pg.x0 + pg.x1) / 2 - f * (x0 + x1) / 2, oy = o.widthOnly || o.bottom ? pg.y1 - f * y1 : (pg.y0 + pg.y1) / 2 - f * (y0 + y1) / 2;
    const P = (x, y, z) => { const r = raw(x, y, z); return [ox + f * r[0], oy + f * r[1], f / r[2]]; };
    const back = fw.map(c => -c);
    return { name, kind: name.replace('Tall', ''), P, w: o.w, h: o.h, wide: o.w > 1000, eye: o.eye, flat: !!o.flat, top: !!o.top, sees: (nr, p) => (o.flat ? dot(nr, back) : dot(nr, sub(o.eye, p))) > 1e-6,
      box: { x0: ox + f * x0, x1: ox + f * x1, y0: oy + f * y0, y1: oy + f * y1 } };
  }
  const corners = z => [[0, 0, z], [CASE_W, 0, z], [CASE_W, 80, z], [0, CASE_L - 30, z], [45, CASE_L, z], [100, 235, z]];
  const lidTop = LID.filter((p, j) => j % 6 === 0).map(p => lidPoint(p[0], p[1], 2.4));
  const orbit = (at, az, el, d) => [at[0] + d * Math.sin(az) * Math.cos(el), at[1] - d * Math.cos(az) * Math.cos(el), at[2] + d * Math.sin(el)];
  const RAD = Math.PI / 180, WIDE_W = 1574, WIDE_H = 620;      // (the wide pictures: as wide as five examples side by side)
  const VIEWS = [
    // the whole piano: from the front, round to the right (the side the lid opens to) and a little above
    camera('whole', { eye: orbit([78, 125, 95], 34 * RAD, 17 * RAD, 880), at: [78, 125, 95],
      fit: corners(0).concat(corners(Z_RIM), lidTop), w: 720, h: 600, page: { x0: 14, x1: 706, y0: 12, y1: 592 }, bottom: true }),
    // the keys: from where the player sits, a little higher, looking over the keys into the piano. The keyboard
    // fills the picture from side to side.
    camera('keys', { eye: orbit([78.5, 12, 74], 0, 31 * RAD, 270), at: [78.5, 12, 74],
      fit: [[6.5, KEY_Y0, 69.5], [150.5, KEY_Y0, 69.5]], w: WIDE_W, h: WIDE_H, page: { x0: 0, x1: WIDE_W, y0: 0, y1: WIDE_H }, widthOnly: true }),
    // from above, the lid taken off: straight down, the keyboard on the left and the low notes at the top
    camera('top', { eye: [78.5, 137, 3000], at: [78.5, 137, 90], up: [-1, 0, 0], flat: true, top: true,
      fit: [[0, 0, 90], [CASE_W, CASE_L, 90]], w: WIDE_W, h: WIDE_H, page: { x0: 12, x1: WIDE_W - 12, y0: 54, y1: WIDE_H - 8 } }),
    // the same two for a narrow page: from higher above the keys, to see as far in with less width; and from above
    // with the names over and under the piano
    camera('keysTall', { eye: orbit([78.5, 12, 74], 0, 54 * RAD, 255), at: [78.5, 12, 74],
      fit: [[12.5, KEY_Y0, 66.5], [144.5, KEY_Y0, 66.5]], w: 720, h: 600, page: { x0: 0, x1: 720, y0: 0, y1: 600 }, widthOnly: true }),
    camera('topTall', { eye: [78.5, 137, 3000], at: [78.5, 137, 90], up: [-1, 0, 0], flat: true, top: true,
      fit: [[0, 0, 90], [CASE_W, CASE_L, 90]], w: 720, h: 600, page: { x0: 12, x1: 708, y0: 112, y1: 520 } }),
  ];

  // ---------- drawing solid things ----------
  const face = (V, pts, fill, more) => `<polygon points="${pp(pts.map(p => V.P(p[0], p[1], p[2])))}" fill="${fill}" stroke="${fill}" stroke-width=".5" stroke-linejoin="round"${more || ''}/>`;
  // a box: the sides the camera can see
  function box(V, x0, x1, y0, y1, z0, z1, col) {
    return [
      [[0, 1, 0], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]],
      [[-1, 0, 0], [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]]],
      [[1, 0, 0], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]],
      [[0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]],
      [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]],
    ].filter(f => V.sees(f[0], f[1][2])).map(f => face(V, f[1], col(f[0]))).join('');
  }
  // a shape drawn as (y, z) and pushed sideways from x0 to x1 (an arm of the case)
  function slab(V, prof, x0, x1, col) {
    const cy = prof.reduce((a, p) => a + p[0], 0) / prof.length, cz = prof.reduce((a, p) => a + p[1], 0) / prof.length;
    let s = '';
    [[x0, -1], [x1, 1]].forEach(([x, dir]) => { if (V.sees([dir, 0, 0], [x, prof[0][0], prof[0][1]])) s += face(V, prof.map(p => [x, p[0], p[1]]), col([dir, 0, 0])); });
    prof.forEach((a, j) => {
      const b = prof[(j + 1) % prof.length];
      let ny = b[1] - a[1], nz = -(b[0] - a[0]);
      if (ny * ((a[0] + b[0]) / 2 - cy) + nz * ((a[1] + b[1]) / 2 - cz) < 0) { ny = -ny; nz = -nz; }
      const nr = unit([0, ny, nz]);
      if (V.sees(nr, [x0, a[0], a[1]])) s += face(V, [[x0, a[0], a[1]], [x1, a[0], a[1]], [x1, b[0], b[1]], [x0, b[0], b[1]]], col(nr));
    });
    return s;
  }
  // a wall standing on a line drawn on the floor plan (the rim): the parts of it that face the camera
  function wall(V, line, z0, z1, col, inward) {
    let s = '';
    for (let j = 0; j < line.length - 1; j++) {
      const a = line[j], b = line[j + 1], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty);
      if (l < 1e-6) continue;
      const nr = inward ? [-ty / l, tx / l, 0] : [ty / l, -tx / l, 0];
      if (V.sees(nr, [a[0], a[1], z1])) s += face(V, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], col(nr));
    }
    return s;
  }
  // a band following a line on the floor plan (a bridge, a bar of the plate)
  function band(V, pts, half, z) {
    const L = [], R = [];
    pts.forEach((p, k) => {
      const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
      L.push(V.P(p[0] - ty / l * half, p[1] + tx / l * half, z)); R.push(V.P(p[0] + ty / l * half, p[1] - tx / l * half, z));
    });
    return pp(L.concat(R.reverse()));
  }
  const flat = (V, pts, z) => pp(pts.map(p => V.P(p[0], p[1], z)));
  // a band that stands up from the surface under it (a bridge, a bar of the plate): the long sides and the ends the
  // camera can see, and its top. c.slope (a bar of the plate): its top is that much narrower than its foot, so its
  // sides lean in and catch the light differently, even seen from straight above.
  function ridge(V, pts, half, z0, z1, c) {
    const side = k => pts.map((p, j) => { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(pts.length - 1, j + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1; return [p[0] + ty / l * half * k, p[1] - tx / l * half * k]; });
    const k1 = c.slope || 1, L = side(-1), R = side(1), L1 = side(-k1), R1 = side(k1), top = k => pp(side(-k).concat(side(k).reverse()).map(p => V.P(p[0], p[1], z1)));
    let s = c.shadow ? `<polygon points="${pp(L.concat(R.slice().reverse()).map(p => V.P(p[0] + 0.7, p[1] + 0.55, z0)))}" fill="#1c0f02" opacity="${c.shadow}"/>` : '';
    [[L, L1, -1], [R, R1, 1]].forEach(([foot, crown, dir]) => {      // (each stretch of a side that faces the camera is one piece)
      let run = [], sum = [0, 0, 0];
      const end = () => {
        if (run.length) { const col = c.side(unit(sum)); s += `<polygon points="${pp(run.map(k => V.P(foot[k][0], foot[k][1], z0)).concat(run.slice().reverse().map(k => V.P(crown[k][0], crown[k][1], z1))))}" fill="${col}" stroke="${col}" stroke-width=".5" stroke-linejoin="round"/>`; }
        run = []; sum = [0, 0, 0];
      };
      for (let j = 0; j < pts.length - 1; j++) {
        const tx = pts[j + 1][0] - pts[j][0], ty = pts[j + 1][1] - pts[j][1], l = Math.hypot(tx, ty) || 1;
        const nr = unit([dir * ty / l * (z1 - z0), -dir * tx / l * (z1 - z0), half * (1 - k1)]);
        if (V.sees(nr, [foot[j][0], foot[j][1], z1])) { if (!run.length) run.push(j); run.push(j + 1); sum = sum.map((v, a) => v + nr[a] * l); } else end();
      }
      end();
    });
    [[0, 1], [pts.length - 1, pts.length - 2]].forEach(([j, k]) => {
      const nr = unit([pts[j][0] - pts[k][0], pts[j][1] - pts[k][1], 0]);
      if (V.sees(nr, [pts[j][0], pts[j][1], z1])) s += face(V, [[L[j][0], L[j][1], z0], [R[j][0], R[j][1], z0], [R1[j][0], R1[j][1], z1], [L1[j][0], L1[j][1], z1]], c.side(nr));
    });
    return s + `<polygon points="${top(k1)}" fill="${c.edge}"/><polygon points="${top(k1 * 0.72)}" fill="${c.top}"/>` + (c.shine ? `<polygon points="${top(k1 * 0.26)}" fill="${c.shine}"/>` : '');
  }
  // a block with a square foot and a square top of another size (a leg of the piano): the sides the camera can see
  function taper(V, x, y, h0, h1, z0, z1, col) {
    return [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => {
      const nr = unit([dx * (z1 - z0), dy * (z1 - z0), h0 - h1]), c = (h, z, k) => [x + dx * h - dy * h * k, y + dy * h + dx * h * k, z];
      return V.sees(nr, c(h0, z0, 0)) ? face(V, [c(h0, z0, -1), c(h0, z0, 1), c(h1, z1, 1), c(h1, z1, -1)], col(nr)) : '';
    }).join('') + (V.sees([0, 0, 1], [x, y, z1]) ? face(V, [[x - h1, y - h1, z1], [x + h1, y - h1, z1], [x + h1, y + h1, z1], [x - h1, y + h1, z1]], col([0, 0, 1])) : '');
  }
  // the cut edge of an opening in the plate (its thickness): the stretches of it that face the camera
  function cutEdge(V, pts, z0, z1, col) {
    let area = 0, s = '', run = [], sum = [0, 0, 0];
    pts.forEach((a, j) => { const b = pts[(j + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; });
    const sg = area > 0 ? 1 : -1, end = () => {
      if (run.length > 1) s += `<polygon points="${pp(run.map(p => V.P(p[0], p[1], z0)).concat(run.slice().reverse().map(p => V.P(p[0], p[1], z1))))}" fill="${col(unit(sum))}"/>`;
      run = []; sum = [0, 0, 0];
    };
    for (let j = 0; j <= pts.length; j++) {
      const a = pts[j % pts.length], b = pts[(j + 1) % pts.length], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1, nr = [-ty / l * sg, tx / l * sg, 0];      // (pointing into the opening)
      if (j < pts.length && V.sees(nr, [a[0], a[1], z1])) { if (!run.length) run.push(a); run.push(b); sum = [sum[0] + nr[0] * l, sum[1] + nr[1] * l, 0]; } else end();
    }
    return s;
  }
  const ring = (V, c, r, z) => pp(Array.from({ length: 14 }, (_, k) => V.P(c[0] + r * Math.cos(k * Math.PI / 7), c[1] + r * Math.sin(k * Math.PI / 7), z)));

  // ---------- the inside: the shapes several layers share ----------
  const perp = (s, p, w) => [p[0] + s.d[1] * w, p[1] - s.d[0] * w];           // sideways from a string (w > 0: towards the treble)
  const circle = (c, r, k) => Array.from({ length: k }, (_, j) => [c[0] + r * Math.cos(j * 2 * Math.PI / k), c[1] + r * Math.sin(j * 2 * Math.PI / k)]);
  const insetLine = (line, t) => line.map((p, j) => {       // a line drawn inside another, t centimetres in
    const a = line[Math.max(0, j - 1)], b = line[Math.min(line.length - 1, j + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
    return [p[0] - ty / l * t, Math.max(FRONT_IN, p[1] + tx / l * t)];
  });
  const insidePoly = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  // the gap the hammers come up through: its front edge follows the studs, never nearer the front than 47.5
  const slotFront = s => Math.min(Math.max(47.5, s.A[1] + 0.7), 51);
  const SLOT_X0 = STR[0].x - 1.4, SLOT_X1 = STR[87].x + 1.5;
  const SLOT = [[SLOT_X0, 47.5]].concat(STR.map(s => [s.x, slotFront(s)]), [[SLOT_X1, 51], [SLOT_X1, 56.4], [SLOT_X0, 56.4]]);
  const DAMP_END = STR[DAMPERS - 1].x + 0.9;

  // THE IRON PLATE is one sheet of cast iron, painted gold, with its openings cut out of it. The soundboard shows
  // through them:
  //   OPEN       the big one: the gap the hammers come up through, and the soundboard as far back as the long bridge
  //   BASSOPEN   the one round the bass bridge, beyond a strip of plate that the other strings are hooked on
  //   HOLES      the round holes of the wide part of the plate, along the curve and round the tail
  // Four bars stand up from it, each in the gap between two groups of strings. The long one (DIAG) runs the way
  // the bass strings run, beside the highest of them, over the strings underneath; the other three run the way
  // their own strings do, and the first of them ends where it meets the long one.
  // (where the long bar crosses the hammers' gap the plate carries on under it: a tongue of plate, as wide as the gap
  // between the bass hammers and the rest. `step`: every how many strings the outline takes a point; the small picture takes fewer.)
  const openShape = step => {
    const some = list => list.filter((s, j) => j % step === 0 || j === list.length - 1), xa = STR[19].x + 1.1, xb = STR[20].x - 1.1;
    return [[10, 68], [10, 59], [12.5, 56.4], [SLOT_X0, 56.4], [SLOT_X0, 47.5]].concat(some(STR.slice(0, 20)).map(s => [s.x, slotFront(s)]),
      [[xa, 47.5], [xa, 56.4], [xb, 56.4], [xb, 47.5]], some(STR.slice(20)).map(s => [s.x, slotFront(s)]), [[SLOT_X1, 51], [SLOT_X1, 57.6]],
      some(STR.slice(20)).reverse().map(s => s.FAR), [[13.5, 222.5], [10, 213]]);
  };
  const OPEN = openShape(1), OPEN_LITE = openShape(3);
  const DIAG = (() => {
    const s = STR[19], x52 = s.x + 2.3, k = s.d[0] / s.d[1];
    return { x: y => x52 + (y - STRIKE_Y) * k, x52, k, d: s.d, half: 0.95, y0: 26.5, y1: 207 };
  })();
  const BASSOPEN = (() => {
    const edge = [];
    for (let i = 20; i < 60; i++) { const p = STR[i].along(STR[i].B, 13.5); if (p[0] > DIAG.x(p[1]) - DIAG.half - 2.4) break; edge.push(p); }
    const a = STR[0], b = STR[19], last = edge[edge.length - 1], y = last[1] - 4;
    return edge.concat([[DIAG.x(y) - DIAG.half - 0.55, y]], [perp(b, b.along(b.B, 4.5), 0.9)], STR.slice(0, 20).reverse().map(s => s.along(s.B, 4.5)), [perp(a, a.along(a.B, 4.5), -3)]);
  })();
  const HOLES = [[137.5, 81, 4.3], [121.5, 92.5, 5.4], [104.5, 110, 6], [94, 132.5, 5.8], [93, 157, 5.1], [96.5, 181.5, 4.3], [89, 226, 4.6], [71, 256, 4.3], [41, 250.5, 5], [20.5, 243.5, 3.6]];
  const BARS = [36, 54, 71].map(g => {
    const s = STR[g], x52 = (STR[g - 1].x + s.x) / 2, k = s.d[0] / s.d[1], y1 = g === 36 ? STRIKE_Y + (x52 - DIAG.x52) / (DIAG.k - k) : s.FAR[1] + 8;
    return [[x52 + (26.5 - STRIKE_Y) * k, 26.5], [x52 + (y1 - STRIKE_Y) * k, y1]];
  });
  const DIAG_BAR = [[DIAG.x(DIAG.y0), DIAG.y0], [DIAG.x(DIAG.y1), DIAG.y1]];
  // the bolts that hold the plate down, round its edge (none where an opening or a hole comes near the edge)
  const BOLTS = insetLine(SIDE, RIM_T + 3.3).filter((p, j) => j % 8 === 4 && p[1] > 31
    && !insidePoly(p, OPEN) && !insidePoly(p, BASSOPEN) && HOLES.every(h => Math.hypot(p[0] - h[0], p[1] - h[1]) > h[2] + 2.6));

  // ---------- one picture ----------
  // o: { id (for its gradients), lite (the Orchestra Pit's small seat: no moving pieces), lid, legs, labels }
  function scene(V, o) {
    const id = o.id, lite = !!o.lite, fine = V.kind === 'keys' && !lite, P = V.P;
    const at = (p, z) => P(p[0], p[1], z), S = (p, z) => { const q = P(p[0], p[1], z); return n2(q[0]) + ',' + n2(q[1]); };
    const u = P(78, 60, Z_STR)[2];                           // page units to a centimetre, in the middle of the picture
    // (the small picture is drawn with half as many points round its curves and half as many strings)
    const half = a => lite ? a.filter((p, j) => j % 2 === 0 || j === a.length - 1) : a;
    const SIDE = half(SIDE_ALL), INNER = half(INNER_ALL), LID = half(LID_ALL);
    let g = '';

    const loop = (pts, z) => 'M' + pts.map(p => S(p, z)).join('L') + 'Z';
    const holes = HOLES.map(h => circle(h, h[2], lite ? 10 : 20));

    // ----- under the piano: its shadow on the floor, its legs, the pedals -----
    if (o.legs) {
      const outline = [[0, 0], [CASE_W, 0]].concat(SIDE);
      if (!lite) {
        g += `<polygon points="${flat(V, outline.map(p => [p[0] * 1.02 + 12, p[1] * 0.97 + 6]), 0)}" fill="#000" opacity=".13" filter="url(#${id}Soft)" style="pointer-events:none"/>`;
        LEGS.concat([[78.5, 24]]).forEach(([x, y], k) => {     // (darker where a leg, or the pedals, meet the floor)
          const c = P(x + 3, y + 2, 0), r = (k < 3 ? 13 : 19) * c[2];
          g += `<ellipse cx="${n(c[0])}" cy="${n(c[1])}" rx="${n(r)}" ry="${n(r * 0.36)}" fill="url(#${id}Dark)" style="pointer-events:none"/>`;
        });
      }
      // a leg: a brass caster, a foot, the leg widening upwards, and the block it hangs from
      const leg = ([x, y]) => {
        const c = P(x, y, 2.6), r = 2.6 * c[2];
        return `<ellipse cx="${n(c[0])}" cy="${n(c[1])}" rx="${n(r * 0.62)}" ry="${n(r)}" fill="#a8863a" stroke="#4d3b0d" stroke-width="${n(0.4 * c[2])}"/><ellipse cx="${n(c[0])}" cy="${n(c[1])}" rx="${n(r * 0.2)}" ry="${n(r * 0.32)}" fill="#f0d27a"/>`
          + box(V, x - 2, x + 2, y - 2, y + 2, 4.3, 8, brass) + taper(V, x, y, 3.8, 4.3, 8, 13.5, lacquer) + taper(V, x, y, 3.3, 5.4, 13.5, 47.5, lacquer)
          + box(V, x - 6.6, x + 6.6, y - 6.6, y + 6.6, 47.5, Z_BOT, lacquer);
      };
      // the lyre: the box the pedals come out of, hung on two posts and steadied by two rods that run back under the piano
      const lyre = () => {
        const rod = (x, to) => { const a = P(x, 30.5, 13.5), b = P(to, 62, Z_BOT), d = `M${n(a[0])},${n(a[1])}L${n(b[0])},${n(b[1])}`; return `<path d="${d}" stroke="#0a0a0c" stroke-width="${n(1.2 * a[2])}" stroke-linecap="round"/><path d="${d}" stroke="#8d7330" stroke-width="${n(0.4 * a[2])}" stroke-linecap="round"/>`; };
        let s = rod(70, 64) + rod(87, 93) + box(V, 66, 91, 21.5, 31.5, 6, 15, lacquer);
        [['soft', 72.5], ['sostenuto', 78.5], ['sustain', 84.5]].forEach(([name, x]) => {
          const pedal = box(V, x - 1, x + 1, 14.5, 21.5, 6.6, 7.7, brass) + box(V, x - 1.75, x + 1.75, 10.2, 15, 6.5, 8, brass);
          s += name === 'sustain' && !lite ? `<g class="pn-pedal" data-pedal="sustain"><title>The sustain pedal</title>${pedal}</g>` : pedal;
        });
        return s + taper(V, 72.5, 27, 1.5, 2.4, 15, 57, lacquer) + taper(V, 84.5, 27, 1.5, 2.4, 15, 57, lacquer) + box(V, 68.5, 88.5, 24, 30, 57, Z_BOT, lacquer);
      };
      g += leg(LEGS[2]) + leg(LEGS[0]) + lyre() + leg(LEGS[1]);
    }

    // ----- the lid, open on its stick (seen from underneath) -----
    if (o.lid) {
      const under = LID.map(p => lidPoint(p[0], p[1])), over = LID.map(p => lidPoint(p[0], p[1], 2.3));
      // (its front part is folded back and lies on top of the rest: only its edge shows from here)
      const flap = [[0, LID_Y0], [CASE_W, LID_Y0], [CASE_W, LID_Y0 + 22.5], [0, LID_Y0 + 22.5]].map(p => lidPoint(p[0], p[1], 4.6));
      const shape = pts => pp(pts.map(p => P(p[0], p[1], p[2])));
      // what the polished underside mirrors: the soundboard, the gold plate and the strings, upside down
      const nr = [-Math.sin(LID_ANGLE), 0, Math.cos(LID_ANGLE)], mirror = (p, z) => { const k = 2 * (p[0] * nr[0] + (z - Z_RIM - 1) * nr[2]); return P(p[0] - k * nr[0], p[1], z - k * nr[2]); };
      const M = (p, z) => { const q = mirror(p, z); return n(q[0]) + ',' + n(q[1]); }, mloop = (pts, z) => 'M' + pts.map(p => M(p, z)).join('L') + 'Z';
      let lid = (lite ? '' : `<polygon points="${shape(flap)}" fill="#1d1f25" stroke="#3d4149" stroke-width=".5" stroke-linejoin="round"/>`) + `<polygon points="${shape(over)}" fill="#2c2f37" stroke="#3d4149" stroke-width=".6" stroke-linejoin="round"/>`
        + `<polygon points="${shape(under)}" fill="url(#${id}Lid)" stroke="#050506" stroke-width=".8" stroke-linejoin="round"/>`;
      if (!lite) {
        const hinge = [lidPoint(1.5, LID_Y0 + 0.3), lidPoint(CASE_W - 1.5, LID_Y0 + 0.3)].map(p => P(p[0], p[1], p[2]));
        lid += `<clipPath id="${id}LidClip"><polygon points="${shape(under)}"/></clipPath><g clip-path="url(#${id}LidClip)" style="pointer-events:none">`
          + `<path d="${mloop(INNER.filter((p, j) => j % 2 === 0), Z_SB)}" fill="#d19a58" opacity=".3"/>`
          + `<path d="${[INNER.filter((p, j) => j % 2 === 0), OPEN_LITE, BASSOPEN.filter((p, j) => j % 2 === 0)].concat(HOLES.map(h => circle(h, h[2], 10))).map(pts => mloop(pts, Z_PLATE)).join('')}" fill-rule="evenodd" fill="#d0a94c" opacity=".46"/>`
          + `<path d="${STR.slice(0, 20).map(s => `M${M(s.A, s.z)}L${M(s.B, s.z)}`).join('')}" stroke="#c97c40" stroke-width="${n2(0.5 * u)}" opacity=".5" fill="none"/>`
          + `<path d="${STR.slice(20).filter(s => s.i % 2 === 0).map(s => `M${M(s.A, s.z)}L${M(s.B, s.z)}`).join('')}" stroke="#fff" stroke-width=".5" opacity=".2" fill="none"/>`
          + `<path d="${BARS.concat([DIAG_BAR]).map(b => `M${M(b[0], Z_STR)}L${M(b[1], Z_STR)}`).join('')}" stroke="#e3c672" stroke-width="${n2(1.6 * u)}" opacity=".4" fill="none"/>`
          + `<polygon points="${shape(under)}" fill="url(#${id}Gloss)"/></g>`
          + `<path d="M${n(hinge[0][0])},${n(hinge[0][1])}L${n(hinge[1][0])},${n(hinge[1][1])}" stroke="#c9a64b" stroke-width="${n2(0.55 * u)}" opacity=".9"/>`;
      }
      g += `<g class="pn-lid">${lid}</g>`;
    }

    // ----- the far inside of the rim: lined with wood, above the soundboard -----
    g += wall(V, INNER, Z_SB, Z_RIM, veneer, true);

    // ----- inside the piano -----
    const strandsToo = fine || (!lite && u > 3);             // (a line for every string, where the picture is big enough to show them apart)
    const plate = (z, dx, dy) => [INNER, lite ? OPEN_LITE : OPEN, half(BASSOPEN)].concat(holes).map(pts => loop(dx ? pts.map(p => [p[0] + dx, p[1] + dy]) : pts, z)).join('');
    // a strip lying across a group of strings, from t0 to t1 along each of them (measured from its stud or its bridge)
    const strip = (list, base, t0, t1, z, ext) => {
      const a = list[0], b = list[list.length - 1], pt = (s, t, w) => at(perp(s, s.along(s[base], t), w), z);
      return pp([pt(a, t0(a), -ext)].concat(list.map(s => pt(s, t0(s), 0)), [pt(b, t0(b), ext), pt(b, t1(b), ext)], list.slice().reverse().map(s => pt(s, t1(s), 0)), [pt(a, t1(a), -ext)]));
    };
    const bar = lite ? { side: cast, edge: BAR.edge, top: BAR.top, slope: BAR.slope } : BAR;
    const dotsAt = (pts, z) => pts.map(p => `M${S(p, z)}h0`).join('');
    const round = (d, col, w, more) => `<path d="${d}" stroke="${col}" stroke-width="${n2(w)}" stroke-linecap="round" fill="none"${more || ''}/>`;

    // the soundboard, and its grain (it runs the way the long bridge does)
    let inside = `<polygon points="${flat(V, INNER, Z_SB)}" fill="url(#${id}Spruce)"/>`;
    if (!lite) {
      const line = c => { const ya = FRONT_IN + Math.max(0, (c - CASE_W) / 0.75), yb = Math.min(CASE_L, FRONT_IN + c / 0.75); return `M${S([c - 0.75 * (ya - FRONT_IN), ya], Z_SB)}L${S([c - 0.75 * (yb - FRONT_IN), yb], Z_SB)}`; };
      const cs = Array.from({ length: 124 }, (_, k) => 2 + k * 2.75);
      inside += `<path d="${cs.filter((c, k) => k % 4).map(line).join('')}" stroke="#a5642a" stroke-width="${n2(0.17 * u)}" opacity=".3" fill="none"/>`
        + `<path d="${cs.filter((c, k) => k % 4 === 0).map(line).join('')}" stroke="#8f521d" stroke-width="${n2(0.3 * u)}" opacity=".28" fill="none"/>`;
    }
    // the gap the hammers come up through; the shadow the plate throws on the soundboard
    inside += `<polygon points="${flat(V, half(SLOT), Z_PLATE)}" fill="#0f0b08"/>`;
    if (!lite) inside += `<path d="${plate(Z_SB, 1, 0.8)}" fill-rule="evenodd" fill="#2a1503" opacity=".34"/>`;

    // the hammers, waiting under their strings (felt on a wooden core)
    if (!lite) {
      inside += `<clipPath id="${id}Slot"><polygon points="${flat(V, SLOT, Z_PLATE)}"/></clipPath><g clip-path="url(#${id}Slot)">`;
      STR.forEach(s => {
        const z = Z_HAMMER, hw = s.i < 20 ? 0.54 : 0.5, q = (t, w) => [s.S[0] + s.d[0] * t + s.d[1] * w, s.S[1] + s.d[1] * t - s.d[0] * w];
        const head = flat(V, [q(-1.9, -hw), q(1.9, -hw), q(1.9, hw), q(-1.9, hw)], z);
        inside += `<g class="pn-hammer" data-h="${s.i}">`
          + (fine ? `<path d="M${S(q(-1.9, 0), z)}L${S(q(-9, 0), z - 1)}" stroke="#b98a52" stroke-width="${n(0.45 * u)}"/>` : '')
          + `<polygon points="${head}" fill="#f1ead8" stroke="#8d8470" stroke-width=".5"/>`
          + (fine ? `<path d="M${S(q(-1.5, 0), z)}L${S(q(1.5, 0), z)}" stroke="#b98a52" stroke-width="${n(0.28 * u)}"/>` : '')
          + `<polygon class="fl" points="${head}" fill="${tint(id, KEYS[s.i])}" opacity="0"/></g>`;
      });
      inside += '</g>';
    }

    // the plate: the edges of its openings (its thickness, where the camera sees it), then the sheet itself
    if (!lite && !V.flat) inside += [OPEN, BASSOPEN].concat(holes).map(pts => cutEdge(V, pts, Z_SB + 0.3, Z_PLATE, cast)).join('');
    inside += `<path d="${plate(Z_PLATE)}" fill-rule="evenodd" fill="url(#${id}Gold)" stroke="#73551a" stroke-width="${lite ? 0.4 : 0.7}" stroke-linejoin="round"/>`;
    // the rim of each round hole
    if (!lite) HOLES.forEach(h => { inside += `<polygon points="${flat(V, circle(h, h[2] + 0.6, 20), Z_PLATE + 0.4)}" fill="none" stroke="url(#${id}Ring)" stroke-width="${n2(1.15 * u)}"/>`; });
    // the red felt the strings lie on: in front of their studs, and between each bridge and the pins they are hooked on
    const groups = SECTIONS.slice(0, 5).map((a, j) => half(STR.slice(a, SECTIONS[j + 1])));
    const felt = pts => `<polygon points="${pts}" fill="url(#${id}Felt)" stroke="#7d1018" stroke-width="${lite ? 0.2 : 0.5}"/>`;
    groups.forEach(list => { inside += felt(strip(list, 'A', s => -s.felt[1], s => -s.felt[0], Z_PLATE + 0.3, 0.6)); });
    inside += felt(strip(groups[0], 'B', () => 8, () => 13.2, Z_PLATE + 0.3, 1)) + felt(strip(half(STR.slice(20, 54)), 'B', () => 5.3, () => 6.9, Z_PLATE + 0.3, 0.5));
    if (!lite) {
      // the bolts round the edge of the plate; the pins the strings are hooked on
      const bolts = dotsAt(BOLTS, Z_PLATE + 0.5), hitch = dotsAt(STR.map(s => s.HITCH), Z_PLATE + 0.6);
      inside += round(bolts, '#5c440f', 1.6 * u) + round(bolts, '#d9b55a', 1.2 * u) + round(bolts, '#fbeab0', 0.42 * u, ` transform="translate(${n2(-0.2 * u)} ${n2(-0.2 * u)})"`)
        + round(hitch, '#5a4310', 0.7 * u) + round(hitch, '#ecd693', 0.32 * u);
    }

    // the two bridges the strings cross, standing on the soundboard; the pins that hold each string in its place on them
    inside += ridge(V, half(STR.slice(20)).map(s => s.B), 1.55, Z_SB, Z_STR - 0.2, lite ? { side: maple, edge: BRIDGE.edge, top: BRIDGE.top } : BRIDGE)
      + ridge(V, STR.slice(0, 20).map(s => s.B), 1.9, Z_SB, Z_BASS - 0.2, lite ? { side: maple, edge: BRIDGE.edge, top: BRIDGE.top } : BRIDGE);
    if (!lite) inside += round(STR.map(s => `M${S(s.along(s.B, -0.95), s.z - 0.1)}h0M${S(s.along(s.B, 0.95), s.z - 0.1)}h0`).join(''), '#d9dde1', 0.34 * u);

    // the strings: steel for most of the piano, wound in copper at the bottom (those lie above the others, crossing them)
    const lines = (list, each, from, to) => list.map(s => (each ? s.offs : [0]).map((w, j) => {
      const a = from ? perp(s, s.along(s.A, from), w) : each ? s.PINS[j] : s.PIN, b = perp(s, to ? s.along(s.B, to) : s.HITCH, w);
      return `M${S(a, s.z)}L${S(b, s.z)}`;
    }).join('')).join('');
    const steel = half(STR.slice(20)), copper = STR.slice(0, 20);
    inside += (lite ? '' : `<path d="${lines(steel, strandsToo)}" stroke="#2b1a0c" stroke-width="${n2(strandsToo ? 0.2 * u : 0.42 * u)}" opacity=".3" fill="none" transform="translate(.6 .7)"/>`)
      + `<path d="${lines(steel, strandsToo)}" stroke="#f1f3f5" stroke-width="${n2(strandsToo ? 0.135 * u : lite ? 0.5 * u : 0.3 * u)}" fill="none"/>`;
    // the bar that presses down on the top strings just in front of the hammers, and the three bars between the groups of steel strings
    inside += ridge(V, [perp(STR[54], STR[54].along(STR[54].A, -0.9), -1.6)].concat(half(STR.slice(54)).map(s => s.along(s.A, -0.9)), [perp(STR[87], STR[87].along(STR[87].A, -0.9), 2.2)]), 0.95, Z_PLATE, Z_STR + 0.9, Object.assign({}, bar, { slope: 0.7 }));
    BARS.forEach(b => { inside += ridge(V, b, 1.15, Z_PLATE, Z_STR + 0.8, bar); });
    // (a wound string is bare steel at each end: the copper begins a little after the stud and stops before the bridge)
    [[0, 8, 0.62], [8, 20, 0.4]].forEach(([a, b, w]) => {
      const list = copper.slice(a, b), wide = (strandsToo ? w : a ? 0.44 : 0.62) * (lite ? 1.6 : 1) * u;
      if (lite) { inside += `<path d="${lines(half(list), false)}" stroke="#c07a3c" stroke-width="${n2(wide)}" fill="none"/>`; return; }
      inside += `<path d="${lines(list, strandsToo)}" stroke="#2a1708" stroke-width="${n2(wide + 0.5)}" opacity=".4" fill="none" transform="translate(.7 .8)"/>`
        + `<path d="${lines(list, strandsToo)}" stroke="#dfe3e6" stroke-width="${n2(wide * 0.45)}" fill="none"/>`
        + `<path d="${lines(list, strandsToo, 2.2, -2.4)}" stroke="#b0602c" stroke-width="${n2(wide)}" fill="none"/>`
        + `<path d="${lines(list, strandsToo, 2.2, -2.4)}" stroke="#f2b888" stroke-width="${n2(wide * 0.3)}" opacity=".85" fill="none" transform="translate(${n2(-wide * 0.18)} ${n2(-wide * 0.18)})"/>`;
    });
    if (!lite) {
      // where each string begins: its tuning pin (standing up out of the plate), and the brass stud it passes through
      const pins = STR.map(s => s.PINS.map(p => V.flat ? `M${S(p, Z_PLATE + 1.9)}h0` : `M${S(p, Z_PLATE + 0.3)}L${S(p, Z_PLATE + 1.9)}`).join('')).join('');
      const tops = dotsAt([].concat(...STR.map(s => s.PINS)), Z_PLATE + 1.9), studs = dotsAt(STR.slice(0, 54).map(s => s.A), Z_PLATE + 1.6);
      inside += round(pins, '#33363b', 0.66 * u) + round(pins, '#c3c8cd', 0.42 * u) + round(tops, '#f6f7f8', 0.24 * u)
        + round(studs, '#5e4812', 0.8 * u) + round(studs, '#e6c868', 0.5 * u);
      // each note's strings as they light up: a soft halo, the lens a swinging string seems to be, and the string itself
      STR.forEach(s => {
        // (where every string has its own line, the light is as wide as the note's two or three strings together)
        const c = tint(id, KEYS[s.i], 'S'), w = (strandsToo ? (s.strands === 1 ? 0.7 : 0.95) : s.wound ? 0.75 : 0.5) * u + 0.6, d = `M${S(s.PIN, s.z)}L${S(s.HITCH, s.z)}`;
        inside += `<g class="pn-glow" data-g="${s.i}" style="display:none;pointer-events:none"><path d="${d}" stroke="${c}" stroke-width="${n2(w * (strandsToo ? 2.5 : 3.4))}" stroke-linecap="round" opacity=".28" fill="none"/>`
          + `<path class="lens" fill="${c}" opacity=".5"/><path class="core" d="${d}" pathLength="1" stroke-dasharray="1" stroke="${c}" stroke-width="${n2(w)}" stroke-linecap="round" fill="none"/></g>`;
      });
      // the dampers: a block of felt under a black wooden head, lying on each note's strings until its key (or the pedal) lifts it
      STR.slice(0, DAMPERS).forEach(s => {
        const hw = s.i < 20 ? 0.54 : 0.5, q = (t, w) => [s.DAMP[0] + s.d[0] * t + s.d[1] * w, s.DAMP[1] + s.d[1] * t - s.d[0] * w];
        const plan = [q(-2.1, -hw), q(2.1, -hw), q(2.1, hw), q(-2.1, hw)], z0 = s.z + 0.2, z1 = s.z + 2.3;
        const up = P(s.DAMP[0], s.DAMP[1], z1 + 1.3), dn = P(s.DAMP[0], s.DAMP[1], z1);
        inside += `<g class="pn-damper" data-d="${s.i}" style="--lx:${n2(up[0] - dn[0])}px;--ly:${n2(up[1] - dn[1])}px"><polygon class="sh" points="${flat(V, plan, z0)}" fill="#000" opacity=".3"/>`
          + `<g class="bk"><polygon points="${flat(V, [q(-2.5, -hw), q(-2, -hw), q(-2, hw), q(-2.5, hw)], z0 + 0.5)}" fill="#c8222c"/>`
          + `<polygon points="${pp(hull(plan.map(p => at(p, z0)).concat(plan.map(p => at(p, z1)))))}" fill="#08080a"/><polygon points="${flat(V, plan, z1)}" fill="url(#${id}Damp)" stroke="#52565f" stroke-width=".4"/></g></g>`;
      });
    }
    // the long bar beside the bass strings: over the other strings, and over the ends of the dampers it passes
    inside += ridge(V, DIAG_BAR, DIAG.half + 0.2, Z_PLATE, Z_STR + 1.5, bar);
    // seen from straight above, a little of the wood lining the rim shows all the way round
    if (V.flat) inside += `<path d="${loop(INNER, Z_PLATE)}${loop(insetLine(SIDE, RIM_T + 1.7), Z_PLATE)}" fill-rule="evenodd" fill="url(#${id}Veneer)" stroke="#2a1206" stroke-width=".6"/>`;
    // pressing anywhere along a note's strings plays the note
    if (!lite) inside += STR.slice(20).concat(STR.slice(0, 20)).map(s => `<path class="pn-hit" data-key="${s.i}" d="M${S(s.along(s.S, 3), s.z)}L${S(s.B, s.z)}" stroke="#000" stroke-opacity="0" stroke-width="${n2(Math.max(2.4, PITCH * u))}" fill="none" pointer-events="stroke"/>`).join('');
    g += `<clipPath id="${id}In"><polygon points="${flat(V, INNER, Z_PLATE)}"/></clipPath><g clip-path="url(#${id}In)">${inside}</g>`;

    // ----- the rim: the outside wall the camera can see, then its top -----
    // The wall is painted from the tail forwards, a stretch at a time, so that the near part of the curve covers the
    // far part of it (the hollow of the curve lies behind the shoulder); the top goes on last, over all of it.
    // With each stretch goes its polish: the floor showing in it near the bottom, and a line of light under the top edge.
    {
      const faces = [];
      for (let j = 0; j < SIDE.length - 1; j++) {
        const a = SIDE[j], b = SIDE[j + 1], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty);
        if (l > 1e-6 && V.sees([ty / l, -tx / l, 0], [a[0], a[1], Z_RIM])) faces.push({ j, a, b, nr: [ty / l, -tx / l, 0] });
      }
      for (let k = faces.length; k > 0;) {
        let k0 = k - 1;
        while (k0 > 0 && faces[k0 - 1].j === faces[k0].j - 1 && k - k0 < 10) k0--;
        const part = faces.slice(k0, k), r = part.map(f => f.a).concat([part[part.length - 1].b]);
        g += part.reverse().map(f => face(V, [[f.a[0], f.a[1], Z_BOT], [f.b[0], f.b[1], Z_BOT], [f.b[0], f.b[1], Z_RIM], [f.a[0], f.a[1], Z_RIM]], lacquer(f.nr))).join('');
        if (!V.flat && !lite) {
          const strip = (z0, z1, op) => `<polygon points="${pp(r.map(p => at(p, z0)).concat(r.slice().reverse().map(p => at(p, z1))))}" fill="#dfe3ea" opacity="${op}" style="pointer-events:none"/>`;
          const line = (z, w, op) => `<path d="M${r.map(p => S(p, z)).join('L')}" fill="none" stroke="#fff" stroke-width="${n2(w * u)}" stroke-linejoin="round" opacity="${op}" style="pointer-events:none"/>`;
          g += strip(Z_BOT, Z_BOT + 2.4, 0.09) + strip(Z_BOT, Z_BOT + 6.5, 0.045) + line(96.9, 0.45, 0.15) + line(Z_RIM - 0.3, 0.3, 0.26);
        }
        k = k0;
      }
    }
    g += `<path d="${loop(SIDE, Z_RIM)}${loop(INNER, Z_RIM)}" fill-rule="evenodd" fill="url(#${id}Top)"/><path d="M${SIDE.map(p => S(p, Z_RIM)).join('L')}" fill="none" stroke="#000" stroke-width=".6" stroke-linejoin="round"/>`;
    if (!lite) g += `<path d="M${INNER.map(p => S(p, Z_RIM)).join('L')}" fill="none" stroke="#5b606b" stroke-width=".7" opacity=".7"/>`;
    // seen from straight above with the lid off: the halves of its hinges that stay on the straight side
    if (V.flat && !lite) [76, 150, 222].forEach(y => {
      g += `<polygon points="${flat(V, [[-1, y - 3.8], [2, y - 3.8], [2, y + 3.8], [-1, y + 3.8]], Z_RIM)}" fill="#d2ab4c" stroke="#5c440f" stroke-width=".6"/><path d="M${S([-0.4, y - 3.8], Z_RIM)}L${S([-0.4, y + 3.8], Z_RIM)}" stroke="#f6e3a2" stroke-width="${n2(0.4 * u)}"/>`;
    });

    // ----- the front: the arms, the fallboard, the keys -----
    const black = V.flat ? nr => mix('#0a0b0d', '#262930', lit(nr)) : lacquer;
    g += slab(V, ARM, 0, RIM_T, black);
    g += box(V, RIM_T, CASE_W - RIM_T, 19.3, FRONT_IN, Z_BOT, Z_PLATE, black);
    g += `<polygon points="${pp([P(RIM_T, 0, 71), P(CASE_W - RIM_T, 0, 71), P(CASE_W - RIM_T, 19.3, 71), P(RIM_T, 19.3, 71)])}" fill="#08080a"/>`;
    g += `<polygon points="${pp([P(RIM_T, KEY_Y1, 72.6), P(CASE_W - RIM_T, KEY_Y1, 72.6), P(CASE_W - RIM_T, 19.3, 87.5), P(RIM_T, 19.3, 87.5)])}" fill="url(#${id}Fall)"/>`
      + `<polygon points="${pp([P(RIM_T, 19.3, 87.5), P(CASE_W - RIM_T, 19.3, 87.5), P(CASE_W - RIM_T, 19.3, Z_PLATE), P(RIM_T, 19.3, Z_PLATE)])}" fill="#15161a"/>`;
    if (fine) g += `<path d="M${n(P(KX0 + 1, 17.8, 75.6)[0])},${n(P(KX0 + 1, 17.8, 75.6)[1])}L${n(P(KX0 + KB_W - 1, 17.8, 75.6)[0])},${n(P(KX0 + KB_W - 1, 17.8, 75.6)[1])}" stroke="#c9a64b" stroke-width=".8" opacity=".55"/>`;
    // (a strip of red felt lies behind the keys, under the fallboard)
    if (!lite) g += `<path d="M${S([KX0, KEY_Y1 - 0.1], KEY_Z + 0.45)}L${S([KX0 + KB_W, KEY_Y1 - 0.1], KEY_Z + 0.45)}" stroke="#b81d27" stroke-width="${n2(0.34 * P(78, KEY_Y1, KEY_Z)[2])}"/>`;
    g += box(V, RIM_T, KX0, 2.2, 19.3, Z_BOT, 77.5, black);

    // the keys. Each is drawn twice, at rest and pressed, and the page shows one or the other.
    const whites = KEYS.filter(k => k.natural), blacks = KEYS.filter(k => !k.natural), GAP = 0.09, ku = P(78, 10, KEY_Z)[2], thin = n2(clamp(0.085 * ku, 0.12, 0.45));
    const whiteTop = (k, dip) => { const x0 = KX0 + k.w * WW + GAP, x1 = KX0 + (k.w + 1) * WW - GAP, z0 = KEY_Z - (dip ? DIP : 0), z1 = KEY_Z - (dip ? 0.2 : 0); return [P(x0, KEY_Y0, z0), P(x1, KEY_Y0, z0), P(x1, KEY_Y1, z1), P(x0, KEY_Y1, z1), P(x1, KEY_Y0, z0 - 2.2), P(x0, KEY_Y0, z0 - 2.2)]; };
    const blackParts = (k, dip) => {
      const zt = BLK_Z - (dip ? 0.85 : 0), zb = KEY_Z - 0.4, c = (hw, y, z) => [P(k.x - hw, y, z), P(k.x + hw, y, z)];
      const tf = c(0.46, BLK_Y0 + 0.9, zt), tb = c(0.46, KEY_Y1, zt), bf = c(0.66, BLK_Y0, zb), bb = c(0.66, KEY_Y1, zb);
      return { all: hull(tf.concat(tb, bf, bb)), top: [tf[0], tf[1], tb[1], tb[0]], front: [bf[0], bf[1], tf[1], tf[0]] };
    };
    if (lite) {
      g += `<polygon points="${pp([P(KX0, KEY_Y0, KEY_Z), P(KX0 + KB_W, KEY_Y0, KEY_Z), P(KX0 + KB_W, KEY_Y1, KEY_Z), P(KX0, KEY_Y1, KEY_Z)])}" fill="#f4f1e8"/>`
        + `<polygon points="${pp([P(KX0, KEY_Y0, KEY_Z), P(KX0 + KB_W, KEY_Y0, KEY_Z), P(KX0 + KB_W, KEY_Y0, KEY_Z - 2.2), P(KX0, KEY_Y0, KEY_Z - 2.2)])}" fill="#cfcabb"/>`
        + `<path d="${blacks.map(k => 'M' + blackParts(k).all.map(p => n(p[0]) + ',' + n(p[1])).join('L') + 'Z').join('')}" fill="#0c0c0e"/>`;
    } else {
      const keyTint = (k, pts) => `<polygon points="${pp(pts)}" fill="${tint(id, k)}" opacity=".78"/>`;
      g += whites.map(k => {
        const a = whiteTop(k, false), b = whiteTop(k, true), lip = q => V.top ? '' : `<polygon points="${pp([q[0], q[1], q[4], q[5]])}" fill="#cbc6b6" stroke="#8e8a7c" stroke-width="${thin}"/>`;
        const lab = P(k.x, KEY_Y0 + 1.5, KEY_Z);
        return `<g class="pn-key" data-key="${k.i}"><g class="u"><polygon points="${pp(a.slice(0, 4))}" fill="url(#${id}Ivory)" stroke="#8e8a7c" stroke-width="${thin}"/>${lip(a)}</g>`
          + `<g class="d"><polygon points="${pp(b.slice(0, 4))}" fill="#e4e0d3" stroke="#77736a" stroke-width="${thin}"/>${keyTint(k, b.slice(0, 4))}${lip(b)}</g>`
          + (o.labels ? `<text class="pn-label" data-i="${k.i}" x="${n(lab[0])}" y="${n(lab[1])}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${n(clamp(1.02 * ku, 5, 14))}" font-weight="bold" fill="#3f3a2c" style="pointer-events:none"></text>` : '') + '</g>';
      }).join('');
      // (the shadow each black key throws on the white ones beside it)
      g += `<path d="${blacks.map(k => { const c = (x, y) => S([x, y], KEY_Z + 0.02); return `M${c(k.x - 0.5, BLK_Y0 - 0.5)}L${c(k.x + 1.2, BLK_Y0 - 0.5)}L${c(k.x + 1.2, KEY_Y1)}L${c(k.x + 0.6, KEY_Y1)}L${c(k.x + 0.6, BLK_Y0)}L${c(k.x - 0.5, BLK_Y0)}Z`; }).join('')}" fill="#1a1408" opacity=".2" style="pointer-events:none"/>`;
      g += blacks.map(k => {
        const part = (q, down) => `<polygon points="${pp(q.all)}" fill="#050506" stroke="#000" stroke-width="${thin}" stroke-linejoin="round"/>`
          + (V.top ? '' : `<polygon points="${pp(q.front)}" fill="#33353c"/>`)
          + `<polygon points="${pp(q.top)}" fill="${V.top ? '#18191d' : `url(#${id}Ebony)`}"/>` + (down ? keyTint(k, q.top) : '');
        const lab = P(k.x, BLK_Y0 + 2.6, BLK_Z);
        return `<g class="pn-key" data-key="${k.i}"><g class="u">${part(blackParts(k, false))}</g><g class="d">${part(blackParts(k, true), true)}</g>`
          + (o.labels ? `<text class="pn-label" data-i="${k.i}" x="${n(lab[0])}" y="${n(lab[1])}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${n(clamp(0.74 * ku, 4, 10))}" font-weight="bold" fill="#f3efe2" style="pointer-events:none"></text>` : '') + '</g>';
      }).join('');
    }
    // (the block at the treble end is drawn after the keys, so only the part of it that stands above them: the rest
    // is behind the top key, and would be painted over it)
    g += box(V, KX0 + KB_W, CASE_W - RIM_T, 2.2, 19.3, KEY_Z, 77.5, black);
    g += box(V, RIM_T, CASE_W - RIM_T, 0, 2.2, Z_BOT, 71.6, black);
    g += slab(V, ARM, CASE_W - RIM_T, CASE_W, black);

    // ----- the stick that holds the lid up -----
    if (o.lid) {
      const a = P(CASE_W - 3, 70, Z_RIM), b = lidPoint(121, 86), c = P(b[0], b[1], b[2]), d = `M${n(a[0])},${n(a[1])}L${n(c[0])},${n(c[1])}`;
      g += `<g class="pn-lid" style="pointer-events:none"><path d="${d}" stroke="#050506" stroke-width="${n(2.1 * a[2])}" stroke-linecap="round"/><path d="${d}" stroke="#5a5f6a" stroke-width="${n(0.5 * a[2])}" stroke-linecap="round" transform="translate(-.6 0)"/>`
        + `<circle cx="${n(a[0])}" cy="${n(a[1])}" r="${n(1.5 * a[2])}" fill="#c9a64b" stroke="#4d3b0d" stroke-width=".5"/><circle cx="${n(c[0])}" cy="${n(c[1])}" r="${n(1.3 * a[2])}" fill="#c9a64b" stroke="#4d3b0d" stroke-width=".5"/></g>`;
    }
    return g;
  }
  // the outline of a solid thing: the smallest shape with no dents that holds all its corners
  function hull(pts) {
    const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], hi = [];
    for (const p of s) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (const p of s.reverse()) { while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  // the colour a key (or, with `kind`, its strings) lights up in
  const tint = (id, k, kind) => k.natural ? NOTE_COLORS[BELOW[k.pc]] : `url(#${id}${kind || 'T'}${kind ? k.i : k.pc})`;

  function defs(V, o) {
    const id = o.id, P = V.P, lite = !!o.lite;
    const across = V.top ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" y1="0" x2="1" y2="0"';      // which way "from the note below to the note above" runs
    let s = `<linearGradient id="${id}Gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9c972"/><stop offset=".3" stop-color="#d2a94c"/><stop offset=".65" stop-color="#bf953a"/><stop offset="1" stop-color="#a67f2b"/></linearGradient>
      <linearGradient id="${id}Spruce" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efc686"/><stop offset=".5" stop-color="#e0a965"/><stop offset="1" stop-color="#cc8d47"/></linearGradient>
      <linearGradient id="${id}Felt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#df2f38"/><stop offset="1" stop-color="#b01a23"/></linearGradient>
      <linearGradient id="${id}Ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fae7a6"/><stop offset=".5" stop-color="#c79f41"/><stop offset="1" stop-color="#6f5216"/></linearGradient>
      <linearGradient id="${id}Veneer" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a55f2c"/><stop offset=".3" stop-color="#6b3317"/><stop offset=".55" stop-color="#9a5527"/><stop offset=".8" stop-color="#5e2b13"/><stop offset="1" stop-color="#8b4a21"/></linearGradient>
      <linearGradient id="${id}Damp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4d56"/><stop offset=".5" stop-color="#1d1e23"/><stop offset="1" stop-color="#0c0c0e"/></linearGradient>
      <linearGradient id="${id}Top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2e36"/><stop offset=".5" stop-color="#101114"/><stop offset="1" stop-color="#1d1f25"/></linearGradient>
      <linearGradient id="${id}Lid" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0b0b0d"/><stop offset=".55" stop-color="#191a1f"/><stop offset="1" stop-color="#2b2a2c"/></linearGradient>
      <linearGradient id="${id}Fall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1b20"/><stop offset=".55" stop-color="#0b0b0d"/><stop offset=".8" stop-color="#3a3b40"/><stop offset="1" stop-color="#5d5d5f"/></linearGradient>
      <linearGradient id="${id}Ivory" ${V.top ? 'x1="1" y1="0" x2="0" y2="0"' : 'x1="0" y1="0" x2="0" y2="1"'}><stop offset="0" stop-color="#e6e2d6"/><stop offset=".5" stop-color="#f6f4ec"/><stop offset="1" stop-color="#fffefb"/></linearGradient>
      <linearGradient id="${id}Ebony" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15161a"/><stop offset=".7" stop-color="#2b2d34"/><stop offset="1" stop-color="#4b4e58"/></linearGradient>
      <linearGradient id="${id}Gloss" x1="0" y1="1" x2="1" y2="0"><stop offset=".25" stop-color="#0b0b0d" stop-opacity="0"/><stop offset=".62" stop-color="#0b0b0d" stop-opacity=".35"/><stop offset="1" stop-color="#101114" stop-opacity=".8"/></linearGradient>
      <radialGradient id="${id}Dark"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <filter id="${id}Soft" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>`;
    if (!lite) {
      s += [1, 3, 6, 8, 10].map(pc => `<linearGradient id="${id}T${pc}" ${across}><stop offset=".15" stop-color="${NOTE_COLORS[BELOW[pc]]}"/><stop offset=".85" stop-color="${NOTE_COLORS[ABOVE[pc]]}"/></linearGradient>`).join('');
      // (a string is a line, with no width for a gradient to be measured across: each black key's strings get their own, laid along them)
      s += KEYS.filter(k => !k.natural).map(k => {
        const t = STR[k.i], a = P(t.A[0], t.A[1], t.z), b = P(t.B[0], t.B[1], t.z), c = colorsOf(k);
        return `<linearGradient id="${id}S${k.i}" gradientUnits="userSpaceOnUse" x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}"><stop offset="0" stop-color="${c[0]}"/><stop offset=".42" stop-color="${c[0]}"/><stop offset=".58" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`;
      }).join('');
    }
    return `<defs>${s}</defs>`;
  }

  // what is written round each picture
  const WORDS = {
    whole: ['THE WHOLE PIANO', 'The lid is open on its stick.', 'Inside: the strings, long for the low notes.'],
    noLid: 'The lid has been taken off.',
    top: ['FROM ABOVE', 'The lid is off. The keys are on the left,', 'the low notes at the top.'],
    topTall: ['FROM ABOVE', 'The lid is off. The keys are on the left,', 'the low notes at the top.'],
  };
  function words(V) {
    if (V.kind === 'keys') return '';      // (the keys fill their picture from edge to edge: nothing is written on it)
    const w = WORDS[V.name], right = V.kind !== 'whole', big = V.wide, size = big ? [15, 13.5] : [13, 11.5];
    const x = right ? V.w - 14 : 12, y = big ? [24, 43, 60] : [22, 39, 54], ink = '#9ca3af', anchor = right ? 'end' : 'start';
    let s = `<g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="${ink}" style="pointer-events:none">
      <text x="${x}" y="${y[0]}" text-anchor="${anchor}" font-size="${size[0]}" font-weight="700" letter-spacing=".06em">${w[0]}</text>
      <text x="${x}" y="${y[1]}" text-anchor="${anchor}" font-size="${size[1]}"${V.name === 'whole' ? ' class="pn-lidword"' : ''}>${w[1]}</text>
      <text x="${x}" y="${y[2]}" text-anchor="${anchor}" font-size="${size[1]}">${w[2]}</text></g>`;
    if (V.kind !== 'top') return s;
    // The names of the parts, each with a line to what it names: two rows over the straight side; the rest in the
    // hollow of the curve, where the wide page is empty, or (the narrow page) in two rows under the piano.
    const P = V.P, at = (p, z) => P(p[0], p[1], z || Z_STR), font = big ? 14 : 13, tag = (text, to, x, y) => {
      const q = at(to), ty = y < q[1] ? y + 5 : y - font + 1;
      return `<path d="M${n(x)},${n(ty)}L${n(q[0])},${n(q[1])}" stroke="#6b7280" stroke-width="1" fill="none"/><circle cx="${n(q[0])}" cy="${n(q[1])}" r="${big ? 2.6 : 2}" fill="#374151" stroke="#fff" stroke-width=".8"/>`
        + `<text x="${n(x)}" y="${n(y)}" text-anchor="middle" font-size="${font}" font-weight="700" fill="#374151">${text}</text>`;
    };
    const X = y => at([0, y])[0], top = V.box.y0 - (big ? 12 : 22), up = top - (big ? 19 : 28), low = big ? V.box.y1 - 22 : V.box.y1 + 46, mid = big ? low - 44 : low - 24;
    s += `<g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" style="pointer-events:none">`
      + tag('Keys', [12, 10], X(8), top) + tag('Tuning pins', [26, 29], X(31) + (big ? 8 : 26), up)
      + tag('Hammers', [STR[6].x, STRIKE_Y], X(STRIKE_Y) + (big ? 22 : 16), top) + tag('Dampers', STR[14].DAMP, X(62) + 62, up)
      + tag('Bass strings, wound in copper', STR[5].along(STR[5].S, 70), X(150), top) + tag('Soundboard', [22, 150], X(196), up)
      + tag('Bass bridge', STR[8].B, X(244), top)
      + (big ? tag('Iron plate', [112, 104], X(118), mid) : tag('Iron plate', [118, 74], X(44), low))
      + tag('Steel strings, three to a note', STR[45].along(STR[45].S, 20), X(big ? 146 : 118), big ? low : mid)
      + tag('Bridge', STR[33].B, X(big ? 190 : 178), big ? mid : low) + tag('Rim', [107, 196], X(big ? 230 : 232), big ? low : mid) + '</g>';
    return s;
  }

  const STYLE = `<style>
    .pn-key .d, .pn-key.down .u { display: none; } .pn-key.down .d { display: inline; }
    .pn-key, .pn-hit, .pn-pedal { cursor: pointer; }
    .pn-damper .sh { display: none; }
    .pn-damper .bk { transition: transform .07s ease-out; }
    .pn-damper.up .bk, .ped .pn-damper .bk { transform: translate(var(--lx), var(--ly)); }
    .pn-damper.up .sh, .ped .pn-damper .sh { display: inline; }
    .top .pn-damper.up .bk, .ped .top .pn-damper .bk { transform: translate(2.2px, -2.2px); }
    .top .pn-damper.up .bk polygon:last-child, .ped .top .pn-damper .bk polygon:last-child { fill: #4a4e58; }
    .pn-hammer { transform-box: fill-box; transform-origin: center; }
    .pn-pedal { transition: transform .08s; } .ped .pn-pedal { transform: translate(0, 1.6px); }
    .nolid .pn-lid { display: none; }
  </style>`;

  // one camera's picture, as a group
  function picture(V, o) {
    const lite = !!o.lite, opts = { id: (o.id || 'pn') + VIEWS.indexOf(V), lite, lid: V.kind === 'whole', legs: V.kind === 'whole', labels: V.kind === 'keys' && !lite };
    const far = V.wide ? 64 : 116;       // the far end of the keys picture fades into the page
    return `<g class="pn-view ${V.kind}" data-view="${V.name}">${defs(V, opts)}${scene(V, opts)}`
      + (V.kind === 'keys' && !lite ? `<linearGradient id="${opts.id}Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="${V.wide ? 0.3 : 0.5}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><rect x="-2" y="-2" width="${V.w + 4}" height="${far}" fill="url(#${opts.id}Fade)" style="pointer-events:none"/>` : '')
      + (lite ? '' : words(V)) + '</g>';
  }
  // the pictures asked for by name (o.views; the Orchestra Pit's seat asks for the whole piano, lite)
  function drawing(o) {
    o = o || {};
    const names = o.views || ['whole', 'keys', 'top'];
    return (o.lite ? '' : STYLE) + VIEWS.filter(V => names.includes(V.name)).map(V => picture(V, o)).join('');
  }
  drawing.box = VIEWS[0].box;

  // ---------- the pictures, moving ----------
  // A key goes down; 45 thousandths of a second later (LEAD: the page says so that much ahead) its hammer reaches the
  // strings, which light up in the note's colour and swing, wide at first and less and less as the sound dies away.
  // While the key is down (or the pedal is) the damper is off the strings; when it falls back they stop.
  const LEAD = 45;
  function art(svg) {
    svg.innerHTML = STYLE;
    const els = {}, built = [];
    let labelOf = () => '';
    // a camera's picture: drawn the first time it is wanted, then brought up to date with the keys that are down
    function make(name) {
      if (els[name]) return els[name];
      const V = VIEWS.find(c => c.name === name), P = V.P;
      svg.insertAdjacentHTML('beforeend', picture(V, { id: 'pn' }));
      const g = svg.lastElementChild, by = (sel, attr) => { const out = []; g.querySelectorAll(sel).forEach(el => { out[Number(el.dataset[attr])] = el; }); return out; };
      const E = els[name] = { g, V, key: by('.pn-key', 'key'), hammer: by('.pn-hammer', 'h'), damper: by('.pn-damper', 'd'), labels: [...g.querySelectorAll('.pn-label')],
        glow: by('.pn-glow', 'g').map(el => ({ g: el, lens: el.querySelector('.lens'), core: el.querySelector('.core') })),
        // for each note: the two ends of the part of the string that sings, its middle, and which way (and how far, for a centimetre) it swings on the page
        geo: STR.map(s => {
          const a = P(s.A[0], s.A[1], s.z), b = P(s.B[0], s.B[1], s.z), mx = (s.A[0] + s.B[0]) / 2, my = (s.A[1] + s.B[1]) / 2, m = P(mx, my, s.z), w = P(mx + s.d[1], my - s.d[0], s.z);
          const rest = P(s.S[0], s.S[1], Z_HAMMER), hit = P(s.S[0], s.S[1], s.z - 0.5);
          return { a, b, m, sx: w[0] - m[0], sy: w[1] - m[1], hx: hit[0] - rest[0], hy: hit[1] - rest[1] };
        }) };
      built.push(E);
      holds.forEach((h, i) => { if (h.size) { E.key[i].classList.add('down'); if (E.damper[i]) E.damper[i].classList.add('up'); } });
      E.labels.forEach(el => { el.textContent = labelOf(KEYS[Number(el.dataset.i)]) || ''; });
      return E;
    }
    let view = 'whole', pedal = false, timers = [], raf = 0, serial = 0;
    const holds = KEYS.map(() => new Set()), ringing = new Map();
    const swing = STR.map(s => clamp(0.3 + s.L / 95, 0.35, 1.9)), ringFor = STR.map(s => 0.7 + 5.5 * Math.pow(1 - s.i / 87, 1.6));
    const all = fn => built.forEach(fn);

    function showKey(i) {
      const on = holds[i].size > 0;
      all(E => { E.key[i].classList.toggle('down', on); if (E.damper[i]) E.damper[i].classList.toggle('up', on); });
    }
    function damp(i) { const r = ringing.get(i); if (r && !r.dampAt && !pedal && i < DAMPERS) r.dampAt = performance.now(); }
    function down(i, by) { holds[i].add(by); showKey(i); }
    function up(i, by) { if (!holds[i].delete(by)) return; if (!holds[i].size) { showKey(i); damp(i); } }
    function hideGlow(i) { all(E => { E.glow[i].g.style.display = 'none'; }); }
    function frame(now) {
      raf = 0;
      const E = els[view];
      ringing.forEach((r, i) => {
        const env = Math.exp(-(now - r.t0) / (ringFor[i] * 1000)), cut = r.dampAt ? Math.exp(-(now - r.dampAt) / 75) : 1, G = E.glow[i], q = E.geo[i];
        if (env * cut < 0.025) { ringing.delete(i); hideGlow(i); return; }
        const a = 2 * swing[i] * r.amp * env * cut * (0.9 + 0.1 * Math.sin(now / 21 + i)), cx = q.m[0], cy = q.m[1];
        G.lens.setAttribute('d', `M${n2(q.a[0])},${n2(q.a[1])}Q${n2(cx + q.sx * a)},${n2(cy + q.sy * a)} ${n2(q.b[0])},${n2(q.b[1])}Q${n2(cx - q.sx * a)},${n2(cy - q.sy * a)} ${n2(q.a[0])},${n2(q.a[1])}Z`);
        G.g.style.opacity = n2(Math.min(1, 0.4 + 0.75 * env) * cut);
        G.g.style.display = '';
      });
      if (ringing.size) raf = requestAnimationFrame(frame);
    }
    function strike(i, amp) {              // the hammer has reached the strings
      ringing.set(i, { t0: performance.now(), amp: 0.45 + 0.55 * amp, dampAt: 0 });
      const core = els[view].glow[i].core;
      if (core.animate) core.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 70 + STR[i].L * 0.7, easing: 'ease-out' });
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function throwHammer(i) {
      const E = els[view], h = E.hammer[i], q = E.geo[i];
      if (!h || !h.animate) return;
      const peak = LEAD / (LEAD + 130), there = V => `translate(${n2(q.hx)}px, ${n2(q.hy)}px) scale(${E.V.top ? 1.35 : 1.12})`;
      h.animate([{ transform: 'translate(0, 0) scale(1)' }, { transform: there(), offset: peak }, { transform: 'translate(0, 0) scale(1)' }], { duration: LEAD + 130, easing: 'linear' });
      h.querySelector('.fl').animate([{ opacity: 0 }, { opacity: 0, offset: peak * 0.8 }, { opacity: 1, offset: peak }, { opacity: 0 }], { duration: LEAD + 330 });
    }
    const later = (fn, ms) => { if (timers.length > 600) timers = timers.slice(-200); timers.push(setTimeout(fn, ms)); };

    const api = {
      // s: { key, amp, len (seconds: how long the key stays down) or hold (a finger is on it: release() lets it up;
      // still() says whether the finger is there yet) }
      stroke(s) {
        const by = s.hold ? 'hand' : 'x' + (++serial);
        if (s.hold) holds[s.key].delete('hand');
        down(s.key, by);
        throwHammer(s.key);
        later(() => strike(s.key, s.amp), LEAD);
        if (!s.hold) later(() => up(s.key, by), LEAD + Math.max(50, Math.min(s.len * 850, s.len * 1000 - 70)));
        else if (s.still && !s.still()) later(() => up(s.key, by), 130);      // (a tap so quick the finger had gone before the key was drawn down)
      },
      release(i) { up(i, 'hand'); },
      // the examples have stopped: their keys come up (a key under a finger stays down)
      idle() {
        timers.forEach(clearTimeout); timers = [];
        holds.forEach((h, i) => { let had = false; h.forEach(by => { if (by !== 'hand') { h.delete(by); had = true; } }); if (had && !h.size) { showKey(i); damp(i); } });
      },
      setPedal(on) {
        pedal = !!on;
        svg.classList.toggle('ped', pedal);
        if (!pedal) ringing.forEach((r, i) => { if (!holds[i].size) damp(i); });
      },
      setLid(on) { svg.classList.toggle('nolid', !on); svg.querySelector('.pn-lidword').textContent = on ? WORDS.whole[1] : WORDS.noLid; },
      // which of the three pictures, and whether the page is the narrow column (the squarer camera, where there is one)
      setView(kind, narrow) {
        const name = narrow && VIEWS.some(V => V.name === kind + 'Tall') ? kind + 'Tall' : kind;
        view = make(VIEWS.some(V => V.name === name) ? name : 'whole').V.name;
        svg.setAttribute('viewBox', `0 0 ${els[view].V.w} ${els[view].V.h}`);      // (each picture has its own shape)
        all(E => { E.g.style.display = E.V.name === view ? '' : 'none'; E.glow.forEach(G => { G.g.style.display = 'none'; }); });
        if (ringing.size && !raf) raf = requestAnimationFrame(frame);
      },
      setLabels(fn) { labelOf = fn; all(E => E.labels.forEach(el => { el.textContent = fn(KEYS[Number(el.dataset.i)]) || ''; })); },
      get view() { return view; },
    };
    api.setView('whole');
    return api;
  }
  art.drawing = drawing;

  // SHAPE: the measurements and outlines above, for the piano in 3D (percussion-3d/perc-piano.js), which is built from
  // the same numbers as these pictures: change one here and both change.
  const SHAPE = { CASE_W, CASE_L, KB_W, WW, KX0, KEY_Y0, KEY_Y1, BLK_Y0, KEY_Z, BLK_Z, DIP, STRIKE_Y, SECTIONS, GAPS, PITCH,
    Z_STR, Z_BASS, Z_PLATE, Z_SB, Z_RIM, Z_BOT, RIM_T, FRONT_IN, LID_Y0, SIDE, INNER, LID, ARM, LEGS,
    SLOT, OPEN, BASSOPEN, HOLES, BARS, DIAG, DIAG_BAR, BOLTS, BELOW, ABOVE, slotFront, perp, insidePoly };
  global.PianoArt = { KEYS, STR, COUNT, LOW, DAMPERS, NOTE_COLORS, VIEWS, LEAD, SHAPE, drawing, art };
})(typeof window !== 'undefined' ? window : globalThis);
