// Virtual Harp — the 3D model.
// The same concert grand pedal harp as the flat drawing (harp-2d.js), built from the same measurements: the strings in
// HarpShape.STRINGS and the harp's own build in HarpShape.BUILD (harp-shape.js). Millimetres; x along the strings from
// the longest (0) to the shortest, y up from the floor, z across the harp, + toward the player's LEFT. So the "Left
// side" view is the flat drawing's view: column and low strings on the left, the discs facing you.
//
// What is where (z): the strings hang in the plane z = 0, down the middle of the soundboard. The neck and the column
// stand to the player's right of them (z = NECK), so the discs on the neck's left face reach the strings.
// As in the drawing, everything above the base leans by BUILD.lean (the `lean` group below is that same slide).
//
//   const h = createHarp(container, { view: 'side', onPedal: letter => … });
//   h.pluck(i, amp, colour)      string i rings and glows in that colour (from the gripping disc down, as it sounds)
//   h.tint(i, colour)  h.damp(i)  h.damp()  h.clear()  h.hover(i | null)
//   h.setPedals({ D, C, B, E, F, G, A })    0 flat, 1 natural, 2 sharp: the pedals move and the discs turn
//   h.locate(pointerEvent)       -> { x, h } on the plane of the strings (the drawing's own frame), or null when the
//                                   pointer is beside the strings' plane or something stands in front of it
//   h.lens(a, b)                 marks strings a..b (the ones the close-up shows)
//   h.setView('side' | 'front' | 'right' | 'player' | 'discs' | 'pedals')   h.setAutoRotate(true)   h.onViewChange(cb)
//   h.resize()  h.settle()  h.info()  h.look(az, el, zoom, at)  h.dispose()
//   h.canvas (listen here for presses on the strings)   h.box (the box round it: the turn/zoom control listens there,
//   and a click or double-click that follows a turn arrives there too)
//
// An ES module. harp-3d.bundle.js is the same code and three.js as one ordinary script (for file://):
// run  sh _tools/build-bundle.sh  after EVERY edit of this file. harp-shape.js must be loaded before createHarp is called.
import * as THREE from './lib/three.module.min.js';
import { OrbitControls } from './lib/OrbitControls.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';

// A film-like tone curve (the Virtual Trumpet's and the horn's): straight up to 0.72, then a soft shoulder.
const FILM = (() => {
  const key = 'vec3 CustomToneMapping( vec3 color ) { return color; }', ch = THREE.ShaderChunk.tonemapping_pars_fragment || '';
  if (ch.includes('vtFilm')) return true;
  if (!ch.includes(key)) return false;
  THREE.ShaderChunk.tonemapping_pars_fragment = ch.replace(key, 'vec3 CustomToneMapping( vec3 color ) { /* vtFilm */ color *= toneMappingExposure; return min( color, 0.72 ) + 0.28 * ( 1.0 - exp( - max( color - 0.72, 0.0 ) / 0.28 ) ); }');
  return true;
})();

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const AY = V(0, 1, 0), RAD = Math.PI / 180;

const NECK = -32;            // z of the middle of the neck and of the column
const NECK_T = 44;           // how thick the neck is
const PLATE = 2.5;           // the brass plates on its two faces
const FACE = NECK + NECK_T / 2 + PLATE;     // the outer face of the left plate (the discs stand on it): z = -7.5
const TURN = 62 * RAD;       // how far a disc turns to grip its string (the drawing's angle)
const ACCENT = 0xad3f62;

// ---------- lines ----------
const bez = (p0, p1, p2, p3, t) => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]; };
// the smooth line the drawing runs through a list of points (Catmull–Rom as Béziers), as points
function through(pts, per = 6) {
  const out = [pts[0].slice()];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] || c;
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    for (let k = 1; k <= per; k++) out.push(bez(b, c1, c2, c, k / per));
  }
  return out;
}
// a value read off a list of [at, value] by straight lines
function readOff(list, at) {
  if (at <= list[0][0]) return list[0][1];
  for (let k = 1; k < list.length; k++) if (at <= list[k][0]) { const a = list[k - 1], b = list[k]; return a[1] + (b[1] - a[1]) * (at - a[0]) / (b[0] - a[0]); }
  return list[list.length - 1][1];
}

// ---------- surfaces ----------
// a surface from a grid of points: fn(i, j) -> [x, y, z, u, v]; wrap = the last column is the first again
function gridGeo(rows, cols, fn, wrap) {
  const n = rows * cols, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = new Uint32Array((rows - 1) * (cols - 1) * 6);
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const p = fn(i, j), a = i * cols + j;
    pos[a * 3] = p[0]; pos[a * 3 + 1] = p[1]; pos[a * 3 + 2] = p[2]; uv[a * 2] = p[3] || 0; uv[a * 2 + 1] = p[4] || 0;
  }
  let k = 0;
  for (let i = 0; i < rows - 1; i++) for (let j = 0; j < cols - 1; j++) {
    const a = i * cols + j, b = a + 1, c = a + cols, d = c + 1;
    idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  if (wrap) {
    const nor = g.attributes.normal.array;
    for (let i = 0; i < rows; i++) {
      const a = i * cols * 3, b = (i * cols + cols - 1) * 3;
      const x = nor[a] + nor[b], y = nor[a + 1] + nor[b + 1], z = nor[a + 2] + nor[b + 2], l = Math.hypot(x, y, z) || 1;
      nor[a] = nor[b] = x / l; nor[a + 1] = nor[b + 1] = y / l; nor[a + 2] = nor[b + 2] = z / l;
    }
  }
  return g;
}
// turned on a lathe: profile = [[r, h], …] round the upright axis at (cx, cz); mod(angle, r, h) may carve it
function lathe(profile, cx, cz, seg = 48, mod = null) {
  return gridGeo(profile.length, seg + 1, (i, j) => {
    const [r, h] = profile[i], t = 2 * Math.PI * j / seg, rr = mod ? mod(t, r, h) : r;
    return [cx + rr * Math.cos(t), h, cz + rr * Math.sin(t), t * 34, h];
  }, true);
}
// rows of rings: ring(i) -> [[x, y, z], …] (the same number in every row), closed round
function sweep(rows, ring) {
  const rings = Array.from({ length: rows }, (_, i) => ring(i)), cols = rings[0].length + 1;
  return gridGeo(rows, cols, (i, j) => { const p = rings[i][j % (cols - 1)]; return [p[0], p[1], p[2], j * 9, p[1]]; }, true);
}
// a flat lid over a ring of points, from a point in the middle
function lid(mid, ring) {
  return gridGeo(2, ring.length + 1, (i, j) => { const p = i ? ring[j % ring.length] : mid; return [p[0], p[1], p[2], p[0], p[2]]; }, false);
}
// several geometries as one (they are thrown away)
function merge(list) {
  let n = 0, k = 0;
  for (const g of list) { n += g.attributes.position.count; k += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = new Uint32Array(k);
  let a = 0, b = 0;
  for (const g of list) {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, a * 3); nor.set(g.attributes.normal.array, a * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, a * 2);
    if (g.index) for (let i = 0; i < g.index.count; i++) idx[b++] = g.index.array[i] + a; else for (let i = 0; i < c; i++) idx[b++] = a + i;
    a += c; g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}
const moved = (g, x, y, z) => g.translate(x, y, z);
// where a rod of radius r (a cylinder 1 long, 1 in radius, along y) goes to run from a to b
const _q = new THREE.Quaternion(), _m = new THREE.Matrix4(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _d = new THREE.Vector3();
function rodMatrix(a, b, rx, rz = rx, out = new THREE.Matrix4()) {
  _d.subVectors(b, a); const len = _d.length() || 1e-6;
  _q.setFromUnitVectors(AY, _d.multiplyScalar(1 / len));
  return out.compose(_p.addVectors(a, b).multiplyScalar(0.5), _q, _s.set(rx, len, rz));
}

// ---------- wood ----------
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
// long streaks of grain on a base colour; the picture repeats every `size` millimetres
function woodTexture(base, dark, light, seed, streaks, size, across) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 512);
  for (let k = 0; k < streaks; k++) {
    const x = r() * 256, w = 0.6 + r() * r() * 7, sway = (r() - 0.5) * 10;
    g.strokeStyle = r() < 0.55 ? dark : light; g.globalAlpha = 0.05 + r() * 0.2; g.lineWidth = w;
    g.beginPath(); g.moveTo(x, -4);
    g.bezierCurveTo(x + sway, 170, x - sway, 340, x, 516); g.stroke();
    // (so the picture meets itself at its side edges)
    if (x < 12 || x > 244) { const x2 = x < 12 ? x + 256 : x - 256; g.beginPath(); g.moveTo(x2, -4); g.bezierCurveTo(x2 + sway, 170, x2 - sway, 340, x2, 516); g.stroke(); }
  }
  g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.repeat.set(1 / size, 1 / (size * 2));
  if (across) { t.rotation = Math.PI / 2; }
  return t;
}
function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), f = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  f.addColorStop(0, 'rgba(58,36,16,.5)'); f.addColorStop(0.55, 'rgba(58,36,16,.24)'); f.addColorStop(1, 'rgba(58,36,16,0)');
  g.fillStyle = f; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

const VIEWS = {            // az: round the harp from the player's left (0) toward the back; el: up. box: what to fit (null = all)
  side: { az: -16, el: 5 },
  front: { az: -90, el: 4 },
  right: { az: 180, el: 4 },
  player: { az: 102, el: 22 },
  discs: { az: 12, el: 0, box: [300, 480, 1170, 1430, -40, 10] },
  pedals: { az: 90, el: 24, box: [40, 330, 10, 200, -325, 325] },
};

export function createHarp(container, options = {}) {
  const H = globalThis.HarpShape;
  if (!H || !H.BUILD) throw new Error('harp-3d: harp-shape.js (HarpShape, with BUILD) must be loaded first');
  const opt = Object.assign({ view: 'side' }, options), B = H.BUILD, S = H.STRINGS, COUNT = H.COUNT;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opt.shot });   // throws where there is no WebGL
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = FILM ? THREE.CustomToneMapping : THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  const root = document.createElement('div');
  root.style.cssText = 'position:absolute;inset:0;overflow:hidden;touch-action:none';
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%;outline:none;touch-action:none';
  root.appendChild(canvas);
  container.appendChild(root);

  const scene = new THREE.Scene();
  {
    const pmrem = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment();
    scene.environment = pmrem.fromScene(room, 0.03).texture;
    room.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    pmrem.dispose();
  }
  scene.environmentIntensity = 0.62;
  const camera = new THREE.PerspectiveCamera(20, 2, 60, 40000);
  scene.add(camera);
  // the lights travel with the eye, so the harp is lit from whichever side it is looked at: one from over the left
  // shoulder, a weaker one from low on the right, and the room's own soft light
  const key = new THREE.DirectionalLight(0xfff4e2, 1.9), fill = new THREE.DirectionalLight(0xe8eeff, 0.5);
  key.position.set(-0.55, 0.8, 0.6); fill.position.set(0.8, -0.1, 0.5);
  for (const l of [key, fill]) { camera.add(l); camera.add(l.target); l.target.position.set(0, 0, -1); }
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7460, 0.45));

  /* ==================== the materials ==================== */
  const woodV = woodTexture('#713115', '#2a0e04', '#a8592b', 7, 170, 150), woodH = woodTexture('#713115', '#2a0e04', '#a8592b', 11, 170, 150, true);
  const spruce = woodTexture('#dfb473', '#a87a40', '#f3d9a4', 3, 260, 110);
  const two = THREE.DoubleSide;
  const M = {
    wood: new THREE.MeshPhysicalMaterial({ map: woodV, roughness: 0.45, clearcoat: 0.45, clearcoatRoughness: 0.2, envMapIntensity: 0.7, side: two }),
    neck: new THREE.MeshPhysicalMaterial({ map: woodH, roughness: 0.45, clearcoat: 0.45, clearcoatRoughness: 0.2, envMapIntensity: 0.7, side: two }),
    base: new THREE.MeshPhysicalMaterial({ map: woodV, color: 0xe0cabb, roughness: 0.45, clearcoat: 0.45, clearcoatRoughness: 0.2, envMapIntensity: 0.7, side: two }),
    board: new THREE.MeshPhysicalMaterial({ map: spruce, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.3, envMapIntensity: 0.6, side: two }),
    edge: new THREE.MeshStandardMaterial({ color: 0x5a2a10, roughness: 0.5, side: two }),
    gold: new THREE.MeshStandardMaterial({ color: 0xe0ad3c, metalness: 0.92, roughness: 0.3, envMapIntensity: 1.5, side: two }),
    brass: new THREE.MeshStandardMaterial({ color: 0xcaa24c, metalness: 0.6, roughness: 0.42, envMapIntensity: 1.2, side: two }),
    disc: new THREE.MeshStandardMaterial({ color: 0xfff1c4, metalness: 0.7, roughness: 0.22, envMapIntensity: 1.6 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xd3d7dc, metalness: 0.85, roughness: 0.3, envMapIntensity: 1.4 }),
    string: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.1 }),
    eyelet: new THREE.MeshStandardMaterial({ color: 0xf4e7c6, roughness: 0.6 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x17191d, roughness: 0.75 }),
    dark: new THREE.MeshBasicMaterial({ color: 0x120602, side: two }),
    hole: new THREE.MeshBasicMaterial({ color: 0x1a0a03, side: two }),
  };

  /* ==================== the model ==================== */
  const model = new THREE.Group(), lean = new THREE.Group();
  lean.matrixAutoUpdate = false;
  lean.matrix.set(1, -B.lean, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);      // x slides toward the column as it goes up
  model.add(lean);
  scene.add(model);
  const solids = [];                    // what can stand between the eye and the strings
  let triangles = 0;
  const add = (geo, mat, parent = lean, solid = false) => {
    const m = new THREE.Mesh(geo, mat); parent.add(m);
    if (solid) solids.push(m);
    triangles += (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
    return m;
  };

  // ---------- the soundbox: the soundboard, and the rounded shell behind it ----------
  const { boardX, halfBoard, shellDepth } = B, FOOT = B.body.foot, TOP = B.body.top;
  const shell = (h, t) => [boardX(h) + shellDepth(h) * Math.sin(t), h, halfBoard(h) * Math.cos(t)];
  {
    const ROWS = 46, COLS = 37, hOf = i => FOOT + (TOP - FOOT) * i / (ROWS - 1);
    add(gridGeo(ROWS, COLS, (i, j) => { const h = hOf(i), t = Math.PI * j / (COLS - 1), p = shell(h, t); return [p[0], p[1], p[2], j * 14, h]; }), M.wood, lean, true);
    // the soundboard: a little wider than the shell, 5 mm thick
    const LIP = 5, TH = 5, wide = h => halfBoard(h) + LIP;
    add(gridGeo(ROWS, 2, (i, j) => { const h = hOf(i), z = (j ? 1 : -1) * wide(h); return [boardX(h), h, z, z, h]; }), M.board, lean, true);
    const rim = [];
    for (const side of [1, -1]) {
      rim.push(gridGeo(ROWS, 2, (i, j) => { const h = hOf(i); return [boardX(h) + j * TH, h, side * wide(h)]; }));
      rim.push(gridGeo(ROWS, 2, (i, j) => { const h = hOf(i); return [boardX(h) + TH, h, side * (wide(h) - j * LIP)]; }));
    }
    add(merge(rim), M.edge);
    // its lid at the top (the neck stands on it) and the floor of the box
    const ringAt = h => [[boardX(h), h, wide(h)], ...Array.from({ length: COLS }, (_, j) => shell(h, Math.PI * j / (COLS - 1))), [boardX(h), h, -wide(h)]];
    add(merge([lid([boardX(TOP) + 30, TOP, 0], ringAt(TOP)), lid([boardX(FOOT) + 100, FOOT, 0], ringAt(FOOT))]), M.wood, lean, true);
    // the strip down the middle that the strings are tied through, and a gilt line near each edge
    const strip = h => 15 - 7 * (h - FOOT) / (TOP - FOOT), UP = 3.6, h0 = 165, h1 = 1268, hs = i => h0 + (h1 - h0) * i / 30;
    add(merge([
      gridGeo(31, 2, (i, j) => { const h = hs(i); return [boardX(h) - UP, h, (j ? 1 : -1) * strip(h)]; }),
      gridGeo(31, 2, (i, j) => { const h = hs(i); return [boardX(h) - j * UP, h, strip(h)]; }),
      gridGeo(31, 2, (i, j) => { const h = hs(i); return [boardX(h) - j * UP, h, -strip(h)]; }),
      gridGeo(2, 2, (i, j) => [boardX(h0) - i * UP, h0, (j ? 1 : -1) * strip(h0)]),
    ]), M.edge);
    add(merge([0.78, -0.78].map(f => gridGeo(ROWS, 2, (i, j) => { const h = hOf(i), z = f * halfBoard(h) + (j ? 1.7 : -1.7); return [boardX(h) - 0.5, h, z]; }))), M.gold);
    // the sound holes in the back of the shell (five, smaller toward the top)
    const out = (h, t, lift) => {
      const e = 0.5, a = shell(h, t), dh = shell(h + e, t), dt = shell(h, t + 0.002);
      const n = V(dt[0] - a[0], dt[1] - a[1], dt[2] - a[2]).cross(V(dh[0] - a[0], dh[1] - a[1], dh[2] - a[2])).normalize();
      if (n.x < 0) n.negate();
      return [a[0] + n.x * lift, a[1] + n.y * lift, a[2] + n.z * lift];
    };
    const holes = [], rims = [];
    [300, 505, 700, 885, 1055].forEach((hc, k) => {
      const tall = 78 - k * 9, across = (30 - k * 3.2) / shellDepth(hc) * 1.25;
      const at = (rho, f, lift) => out(hc + tall * rho * Math.sin(f), Math.PI / 2 + across * rho * Math.cos(f), lift);
      holes.push(gridGeo(5, 33, (i, j) => at(i / 4, 2 * Math.PI * j / 32, 0.7)));
      rims.push(gridGeo(2, 33, (i, j) => at(1 + i * 0.11, 2 * Math.PI * j / 32, 0.9 - i * 0.7)));
    });
    add(merge(holes), M.hole); add(merge(rims), M.edge);
  }

  // ---------- the neck: the wooden arm, a brass plate on each face ----------
  {
    const N = B.neck, over = through(N.over()), under = through(N.under());
    const last = over[over.length - 1], back = boardX(1275) + shellDepth(1275);
    const pts = [[-100, over[0][1]], ...over];
    N.knee.forEach((c, k) => { const from = pts[pts.length - 1], end = [c[2][0] == null ? back : c[2][0], c[2][1]]; for (let t = 1; t <= 10; t++) pts.push(bez(from, c[0], c[1], end, t / 10)); });
    pts.push(...under.slice().reverse(), [-100, under[0][1]]);
    const shape = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
    const BEV = 3;
    const g = new THREE.ExtrudeGeometry(shape, { depth: NECK_T - 2 * BEV, bevelEnabled: true, bevelSize: BEV, bevelThickness: BEV, bevelOffset: -BEV, bevelSegments: 3, curveSegments: 1, steps: 1 });
    add(moved(g, 0, 0, NECK - NECK_T / 2 + BEV), M.neck, lean, true);
    const plate = new THREE.Shape([...through(N.plateHigh()), ...through(N.plateLow()).reverse()].map(p => new THREE.Vector2(p[0], p[1])));
    const pg = z => moved(new THREE.ExtrudeGeometry(plate, { depth: PLATE, bevelEnabled: false, curveSegments: 1, steps: 1 }), 0, 0, z);
    add(merge([pg(FACE - PLATE), pg(NECK - NECK_T / 2 - PLATE)]), M.brass, lean, true);
  }

  // ---------- the column: a fluted shaft, gilded foot, rings and crown ----------
  {
    const C = B.column, cx = C.x, cz = NECK, FL = 12;
    const flute = t => Math.pow(0.5 + 0.5 * Math.cos(FL * t), 1.6);            // 1 in the middle of a flute
    // the shaft, fluted all the way up
    const shaftH = Array.from({ length: 30 }, (_, i) => 262 + (C.top - 262) * i / 29);
    add(lathe(shaftH.map(h => [C.r, h]), cx, cz, FL * 8, (t, r) => r - 2.6 * flute(t)), M.wood, lean, true);
    // a gold rod lying in each flute of the lower part
    const rods = [], [r0, r1] = C.rods;
    for (let k = 0; k < FL; k++) {
      const t = 2 * Math.PI * k / FL, rr = C.r - 1.6;
      rods.push(moved(new THREE.CapsuleGeometry(3.3, r1 - r0 - 6.6, 4, 8), cx + rr * Math.cos(t), (r0 + r1) / 2, cz + rr * Math.sin(t)));
    }
    const gilt = [merge(rods)];
    // the rings (each a rounded band)
    for (const [h, w, t] of C.rings) {
      const e = t * 0.42, prof = [[w - e - 6, h]];
      for (let k = 0; k <= 10; k++) { const a = Math.PI * k / 10; prof.push([w - e + e * Math.sin(a), h + t / 2 - t / 2 * Math.cos(a)]); }
      prof.push([w - e - 6, h + t]);
      gilt.push(lathe(prof, cx, cz, 56));
    }
    // the foot: it flares from the lowest ring out to the base
    const footP = [];
    for (let k = 0; k <= 12; k++) { const p = bez([40, 252], [42, 205], [68, 190], [C.footHalf, C.foot], k / 12); footP.push(p); }
    gilt.push(lathe(footP.reverse(), cx, cz, 56));
    // the crown: the capital spreading up to the top ring, carved in eight leaves, a ring of beads under the rim,
    // and the low dome on top
    const crownP = through(C.crown.map(([h, w]) => [w, h]), 8), LEAVES = 8;
    const carve = (t, r, h) => {
      const up = smooth(1500, 1740, h), leaf = Math.abs(Math.cos(LEAVES / 2 * t));
      return r * (1 - 0.13 * up * (1 - Math.pow(leaf, 0.55))) - 2.2 * up * Math.pow(Math.abs(Math.sin(LEAVES * 2 * t)), 6);
    };
    gilt.push(lathe(crownP, cx, cz, LEAVES * 12, carve));
    const beadR = readOff(C.crown.map(([h, w]) => [h, w]), 1781) + 1.5;
    for (let k = 0; k < 22; k++) { const t = 2 * Math.PI * (k + 0.5) / 22; gilt.push(moved(new THREE.SphereGeometry(6, 10, 8), cx + beadR * Math.cos(t), 1781, cz + beadR * Math.sin(t))); }
    const domeP = [];
    for (let k = 0; k <= 10; k++) { const a = Math.PI / 2 * k / 10; domeP.push([72 * Math.cos(a), 1812 + 23 * Math.sin(a)]); }
    gilt.push(lathe(domeP, cx, cz, 56));
    add(merge(gilt), M.gold, lean, true);
  }

  // ---------- the strings, their pins and their discs ----------
  const unitRod = new THREE.CylinderGeometry(1, 1, 1, 10, 1, false), unitRodZ = new THREE.CylinderGeometry(1, 1, 1, 12, 1, false).rotateX(Math.PI / 2);
  const inst = (geo, mat, n, parent = lean) => { const m = new THREE.InstancedMesh(geo, mat, n); parent.add(m); triangles += n * (geo.index ? geo.index.count : geo.attributes.position.count) / 3; return m; };
  const halfW = s => B.stringWidth(s) / 2;
  const ringing = (s, p) => s.top - s.len * H.STOP[s.fixed ? 0 : p];            // where string s rings from, pedal at p
  {
    const main = inst(unitRod, M.string, COUNT), leads = inst(unitRod, M.string, COUNT), coils = inst(unitRodZ, M.string, COUNT);
    const tuning = inst(unitRodZ, M.steel, COUNT), bridge = inst(unitRodZ, M.brass, COUNT);
    const eye = inst(new THREE.CylinderGeometry(3.3, 3.6, 3, 12), M.eyelet, COUNT);
    const ink = new THREE.Color(), n = V(-1.5, 1, 0).normalize(), eq = new THREE.Quaternion().setFromUnitVectors(AY, n), one = V(1, 1, 1);
    S.forEach(s => {
      const r = halfW(s), pin = V(s.x - 3, B.pinTop(s), 0);
      main.setMatrixAt(s.i, rodMatrix(V(s.x, s.foot - 1, 0), V(s.x, s.top + 1.5, 0), r));
      leads.setMatrixAt(s.i, rodMatrix(V(s.x, s.top, 0), pin, r));
      coils.setMatrixAt(s.i, _m.compose(pin, _q.identity(), _s.set(3 + r, 3 + r, 4 + r * 2)));
      ink.set(B.inkOf(s));
      for (const m of [main, leads, coils]) m.setColorAt(s.i, ink);
      // the tuning pin goes right through the neck (its square end is on the far side); the bridge pin stands on the plate
      tuning.setMatrixAt(s.i, _m.compose(V(pin.x, pin.y, (NECK - NECK_T / 2 - 9 + 6) / 2), _q.identity(), _s.set(3, 3, 6 - (NECK - NECK_T / 2 - 9))));
      bridge.setMatrixAt(s.i, _m.compose(V(s.x + 1.7 + r, s.top, (FACE + r + 2.5) / 2), _q.identity(), _s.set(1.7, 1.7, r + 2.5 - FACE)));
      eye.setMatrixAt(s.i, _m.compose(V(s.x + n.x, s.foot + n.y, 0), eq, one));
    });
  }
  // the discs: each a brass wheel on a spindle, with two pins that stand either side of its string until it turns
  const discs = S.filter(s => !s.fixed).flatMap(s => [0, 1].map(k => ({ s, k })));
  const wheel = merge([moved(new THREE.CylinderGeometry(0.86, 1, 2.6, 32).rotateX(Math.PI / 2), 0, 0, FACE + 2.9), moved(new THREE.CylinderGeometry(0.4, 0.4, 1.6, 12).rotateX(Math.PI / 2), 0, 0, FACE + 0.8)]);
  const forks = merge([-1, 1].map(d => moved(new THREE.CylinderGeometry(0.19, 0.19, 1, 10).rotateX(Math.PI / 2), d * 0.72, 0, 0)));
  const wheels = inst(wheel, M.disc, discs.length), prongs = inst(forks, M.steel, discs.length);
  const turned = {};                                         // 'D0', 'D1' … how far each letter's upper and lower discs are turned (0 … 1)
  H.PEDALS.forEach(l => { turned[l + 0] = 0; turned[l + 1] = 0; });
  function placeDiscs() {
    discs.forEach(({ s, k }, n) => {
      const r = B.discR(s), a = -TURN * turned[s.letter + k], front = halfW(s) + 1.6;
      _q.setFromAxisAngle(_d.set(0, 0, 1), a); _p.set(s.x, s.disc[k], 0);
      wheels.setMatrixAt(n, _m.compose(_p, _q, _s.set(r, r, 1)));
      // (the pins reach from the wheel's face across the string)
      _p.z = (FACE + 4.2 + front) / 2;
      prongs.setMatrixAt(n, _m.compose(_p, _q, _s.set(r, r, front - FACE - 4.2)));
    });
    wheels.instanceMatrix.needsUpdate = true; prongs.instanceMatrix.needsUpdate = true;
  }
  placeDiscs();

  // ---------- the base, its four feet, and the seven pedals ----------
  const BASE = { cx: (B.base.x0 + B.base.x1) / 2, cz: -8, a: (B.base.x1 - B.base.x0) / 2 }, PED = {};
  const edge = (f, off = 0, h = 0) => [BASE.cx + (BASE.a + off) * Math.cos(f), h, BASE.cz + (232 + 6 * Math.cos(f) + off) * Math.sin(f)];   // round the base: f = 0 at the back
  {
    const SEG = 72, round = (h, off) => Array.from({ length: SEG }, (_, j) => edge(2 * Math.PI * j / SEG, off, h));
    const wallH = [56, 136];
    add(sweep(2, i => round(wallH[i], 0)), M.base, model, true);
    add(lid([BASE.cx, B.base.top, BASE.cz], round(B.base.top, 4)), M.base, model, true);
    const rail = (h0, h1, inn, bulge) => sweep(12, i => { const a = Math.PI * i / 11; return round(h0 + (h1 - h0) * (0.5 - 0.5 * Math.cos(a)), inn + bulge * Math.sin(a)); });
    const gilt = [rail(136, B.base.top, 4, 11), rail(40, 56, 0, 11)];
    // the feet: each spreads outward to the floor
    for (const f of [0.52, -0.52, Math.PI - 0.5, Math.PI + 0.5]) {
      const dir = V(Math.cos(f), 0, Math.sin(f)), tan = V(-Math.sin(f), 0, Math.cos(f)), o = edge(f, -16, 0);
      const ring = i => {
        const k = i / 9, h = 54 * (1 - k), c = 30 * Math.pow(k, 1.5), a = 15 + 21 * Math.pow(k, 0.8), b = 27 + 7 * k, squash = i === 9 ? 0.86 : 1;
        return Array.from({ length: 20 }, (_, j) => { const t = 2 * Math.PI * j / 20, u = c + a * Math.cos(t) * squash, w = b * Math.sin(t) * squash; return [o[0] + dir.x * u + tan.x * w, h, o[2] + dir.z * u + tan.z * w]; });
      };
      gilt.push(sweep(10, ring));
    }
    add(merge(gilt), M.gold, model, true);

    // The pedals come out of slots round the back of the base: the left foot's D C B on the player's left (+z), the
    // right foot's E F G A on the right. Each is a lever hinged inside the base; its slot has three notches.
    const REACH = 225, WALL = 140, HINGE = 110;                  // hinge to the pedal's end, hinge to the wall, the hinge's height
    const where = { D: 1.43, C: 1.05, B: 0.67, E: -0.56, F: -0.89, G: -1.22, A: -1.55 };
    const tiltOf = p => Math.asin((15 - B.notch.down * p) / REACH), yawOf = (l, p) => Math.sign(where[l]) * (p - 1) * B.notch.along / REACH;
    const slots = [];
    H.PEDALS.forEach(l => {
      const f = where[l], w = edge(f, 0.6, 0), dir = V(w[0] - BASE.cx, 0, w[2] - BASE.cz).normalize(), tan = V(-dir.z, 0, dir.x);
      const g = new THREE.Group(), arm = new THREE.Group();
      g.position.set(w[0] - dir.x * WALL, HINGE, w[2] - dir.z * WALL);
      g.rotation.y = -Math.atan2(dir.z, dir.x);
      arm.rotation.order = 'YZX';
      g.add(arm); model.add(g);
      add(moved(new THREE.BoxGeometry(92, 9, 13), 170, 0, 0), M.brass, arm);
      const cap = new THREE.CapsuleGeometry(10, 26, 6, 14).rotateZ(Math.PI / 2).scale(1, 0.82, 1.65);
      add(moved(cap, REACH - 6, 1, 0), M.rubber, arm);
      const hit = add(moved(new THREE.BoxGeometry(112, 42, 50), 188, 0, 0), M.dark, arm, true);
      hit.visible = false; hit.userData.pedal = l;
      // its slot in the wall: three notches, each a step lower and a step toward the middle
      for (let p = 0; p < 3; p++) {
        const y = HINGE + WALL * Math.tan(tiltOf(p)), side = -Math.sign(f) * (p - 1) * B.notch.along * WALL / REACH * 1.6;
        const c = [w[0] + tan.x * side, y, w[2] + tan.z * side];
        slots.push(gridGeo(2, 2, (i, j) => [c[0] + tan.x * (j ? 8 : -8) + dir.x * 0.2, c[1] + (i ? 13 : -13), c[2] + tan.z * (j ? 8 : -8) + dir.z * 0.2]));
      }
      PED[l] = { arm, at: 1, to: 1 };
    });
    add(merge(slots), M.dark, model);
    PED.tiltOf = tiltOf; PED.yawOf = yawOf;
  }
  function placePedals() {
    H.PEDALS.forEach(l => { const p = PED[l]; p.arm.rotation.set(0, PED.yawOf(l, p.at), PED.tiltOf(p.at)); });
  }
  placePedals();

  // a soft shadow on the floor
  {
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, toneMapped: false }));
    sh.scale.set(900, 1, 760); sh.position.set(BASE.cx + 10, 0.5, BASE.cz); sh.renderOrder = -1;
    model.add(sh);
  }
  model.updateMatrixWorld(true);
  const leanInv = lean.matrixWorld.clone().invert();
  const WHOLE = [-285, 800, 0, 1840, -340, 340];

  /* ==================== what rings: a glow down each plucked string ==================== */
  const spindle = lathe(Array.from({ length: 17 }, (_, i) => [Math.max(0.02, Math.sin(Math.PI * i / 16)), i / 16 - 0.5]), 0, 0, 12);
  const overlay = new THREE.Group(); lean.add(overlay);
  let pedals = H.setting('');
  const live = new Map();
  const glowMat = (opacity) => new THREE.MeshBasicMaterial({ transparent: true, opacity, depthWrite: false, toneMapped: false, side: two });
  function setGlow(r, i) {
    const s = S[i], y0 = ringing(s, pedals[s.letter]), y1 = s.foot, a = r.amp * Math.exp(-r.t / r.tau), glow = Math.max(0, 1 - r.t / (r.tau * 2.6));
    const len = y0 - y1, w = halfW(s);
    r.core.position.set(s.x, (y0 + y1) / 2, 0); r.core.scale.set(w * 1.5 + 0.9, len, w * 1.5 + 0.9); r.core.material.opacity = glow;
    r.blur.position.copy(r.core.position); r.blur.scale.set(w + a * 9, len, w + a * 9); r.blur.material.opacity = 0.5 * glow;
    return glow > 0;
  }
  function pluck(i, amp, colour) {
    if (!S[i]) return;
    let r = live.get(i);
    if (!r) {
      r = { core: new THREE.Mesh(unitRod, glowMat(1)), blur: new THREE.Mesh(spindle, glowMat(0.5)) };
      r.blur.renderOrder = 2; r.core.renderOrder = 3;
      overlay.add(r.blur, r.core); live.set(i, r);
    }
    r.t = 0; r.amp = amp; r.tau = 0.35 + 1.0 * Math.pow(1 - i / (COUNT - 1), 1.2);
    r.core.material.color.set(colour); r.blur.material.color.set(colour);
    setGlow(r, i); kick();
  }
  function endGlow(i) { const r = live.get(i); if (!r) return; overlay.remove(r.core, r.blur); r.core.material.dispose(); r.blur.material.dispose(); live.delete(i); }
  // the string under the mouse, and the strings the close-up is showing
  const hoverRod = new THREE.Mesh(unitRod, new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false }));
  hoverRod.visible = false; overlay.add(hoverRod);
  let hovering = null;
  function hover(i) {
    if (i === hovering) return;
    hovering = i == null ? null : i;
    hoverRod.visible = hovering != null;
    if (hovering != null) { const s = S[i], y0 = ringing(s, pedals[s.letter]); hoverRod.position.set(s.x, (y0 + s.foot) / 2, 0); hoverRod.scale.set(6.5, y0 - s.foot, 6.5); }
    kick();
  }
  const lensBox = new THREE.Group(); overlay.add(lensBox);
  function lens(a, b) {
    lensBox.clear();
    if (a == null) { kick(); return; }
    const top = [], foot = [];
    for (let i = a; i <= b; i++) { top.push([S[i].x, S[i].disc[1] - 22]); foot.push([S[i].x, S[i].foot]); }
    top[0][0] -= 7; foot[0][0] -= 7; top[top.length - 1][0] += 7; foot[foot.length - 1][0] += 7;
    const ring = [...through(top), ...through(foot).reverse()];
    const fill = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(ring.map(p => new THREE.Vector2(p[0], p[1])))), new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.09, depthWrite: false, side: two, toneMapped: false }));
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring.map(p => V(p[0], p[1], 0))), new THREE.LineDashedMaterial({ color: ACCENT, dashSize: 11, gapSize: 8, transparent: true, opacity: 0.8, toneMapped: false }));
    line.computeLineDistances();
    lensBox.add(fill, line); kick();
  }

  /* ==================== the camera ==================== */
  const controls = new OrbitControls(camera, root);          // (it listens on the box round the canvas, so a press the page
  controls.enableDamping = false;                             //  takes on the canvas itself, on a string, never turns the harp)
  controls.enablePan = true;
  controls.zoomToCursor = true;
  controls.rotateSpeed = 0.9; controls.zoomSpeed = 0.9; controls.autoRotateSpeed = 1.6;
  controls.minDistance = 260; controls.maxDistance = 16000;
  controls.maxPolarAngle = Math.PI / 2 + 0.03;                // never from under the floor
  const dirOf = (az, elv) => V(Math.sin(az * RAD) * Math.cos(elv * RAD), Math.sin(elv * RAD), Math.cos(az * RAD) * Math.cos(elv * RAD));
  let width = 0, height = 0, cssScale = 1;
  function fit(az, elv, box) {
    const b = box || WHOLE, pts = [];
    for (const x of [b[0], b[1]]) for (const y of [b[2], b[3]]) for (const z of [b[4], b[5]]) pts.push(V(x - (box ? B.lean * y : 0), y, z));
    const d = dirOf(az, elv), right = new THREE.Vector3().crossVectors(AY, d).normalize(), up = new THREE.Vector3().crossVectors(d, right);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const p of pts) { const x = p.dot(right), y = p.dot(up), z = p.dot(d); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    const target = right.clone().multiplyScalar((x0 + x1) / 2).addScaledVector(up, (y0 + y1) / 2).addScaledVector(d, (z0 + z1) / 2);
    const tv = Math.tan(camera.fov * RAD / 2), th = tv * camera.aspect, h = Math.max(120, height || 300);
    // room kept clear: the page's view bar underneath
    const bar = container.parentElement && container.parentElement.querySelector('.view-bar');
    const below = bar && bar.offsetHeight ? bar.offsetHeight + 14 : 14, above = 14;
    const use = Math.max(0.3, 1 - (below + above) / h);
    let dist = 0;
    for (const p of pts) { const q = p.clone().sub(target), x = Math.abs(q.dot(right)), y = Math.abs(q.dot(up)), z = q.dot(d); dist = Math.max(dist, x * 1.03 / th + z, y / (tv * use) + z); }
    target.addScaledVector(up, -(below - above) / h * dist * tv);
    return { target, dist };
  }
  let viewName = VIEWS[opt.view] ? opt.view : 'side', userMoved = false, tween = null, spinning = false;
  const viewCbs = [];
  function poseCamera(az, elv, dist, target) {
    camera.position.copy(target).addScaledVector(dirOf(az, elv), dist);
    controls.target.copy(target);
    camera.lookAt(target);
  }
  function currentPose() {
    const q = camera.position.clone().sub(controls.target), dist = q.length();
    return { az: Math.atan2(q.x, q.z) / RAD, el: Math.asin(clamp(q.y / dist, -1, 1)) / RAD, dist, target: controls.target.clone() };
  }
  function goView(name, instant) {
    const v = VIEWS[name]; if (!v) return;
    viewName = name; userMoved = false;
    const f = fit(v.az, v.el, v.box);
    if (instant || !width) { tween = null; poseCamera(v.az, v.el, f.dist, f.target); kick(); return; }
    const from = currentPose();
    let daz = v.az - from.az; daz -= Math.round(daz / 360) * 360;
    tween = { t: 0, from, to: { az: from.az + daz, el: v.el, dist: f.dist, target: f.target } };
    kick();
  }
  controls.addEventListener('start', () => { userMoved = true; tween = null; viewName = null; viewCbs.forEach(cb => cb()); });
  controls.addEventListener('change', () => kick());

  /* ==================== what the pointer is on ==================== */
  const caster = new THREE.Raycaster(), ndc = new THREE.Vector2(), o2 = new THREE.Vector3(), d2 = new THREE.Vector3();
  function aim(e) {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    camera.updateMatrixWorld();
    caster.setFromCamera(ndc, camera);
    return true;
  }
  // where the pointer meets the plane of the strings, in the drawing's own frame (so the drawing's rules for "which
  // string" and "which strings a slide crossed" serve here too); null if something of the harp stands in front
  function locate(e) {
    if (!aim(e)) return null;
    const ray = caster.ray;
    o2.copy(ray.origin).applyMatrix4(leanInv);
    d2.copy(ray.origin).add(ray.direction).applyMatrix4(leanInv).sub(o2);
    if (Math.abs(d2.z) < 0.09 * d2.length()) return null;          // looking along the strings' plane: they cannot be told apart
    const t = -o2.z / d2.z;
    if (t <= 0) return null;
    const hit = caster.intersectObjects(solids, false)[0];
    if (hit && hit.distance < t - 16) return null;
    return { x: o2.x + d2.x * t, h: o2.y + d2.y * t };
  }
  function pedalAt(e) {
    if (!aim(e)) return null;
    const hit = caster.intersectObjects(solids, false)[0];
    return hit && hit.object.userData.pedal ? hit.object.userData.pedal : null;
  }
  // a press on a pedal takes it to its next notch (the page does the moving); the turn/zoom control never sees it
  canvas.addEventListener('pointerdown', e => {
    if (e.button || !opt.onPedal) return;
    const l = pedalAt(e);
    if (l) { e.stopPropagation(); e.preventDefault(); e.harpTaken = true; opt.onPedal(l); }
  });
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  /* ==================== drawing ==================== */
  let disposed = false, raf = 0, timer = 0, lastT = 0;
  function render() { if (disposed || !width) return; renderer.render(scene, camera); }
  const toward = (x, to, rate, dt) => to > x ? Math.min(to, x + rate * dt) : Math.max(to, x - rate * dt);
  function step(now) {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    clearTimeout(timer); timer = 0;
    if (disposed) return;
    now = now || performance.now();
    const dt = Math.min(0.1, lastT ? (now - lastT) / 1000 : 0.016); lastT = now;
    let busy = false, discsMoved = false;
    H.PEDALS.forEach(l => {
      const p = PED[l];
      if (p.at !== p.to) { p.at = toward(p.at, p.to, 1 / 0.16, dt); busy = true; }
      for (const k of [0, 1]) { const to = pedals[l] > k ? 1 : 0, n = l + k; if (turned[n] !== to) { turned[n] = toward(turned[n], to, 1 / 0.16, dt); busy = discsMoved = true; } }
    });
    if (busy) placePedals();
    if (discsMoved) placeDiscs();
    live.forEach((r, i) => { r.t += dt; if (setGlow(r, i)) busy = true; else endGlow(i); });
    if (tween) {
      tween.t = Math.min(1, tween.t + dt / 0.55);
      const e = smooth(0, 1, tween.t), a = tween.from, b = tween.to;
      poseCamera(a.az + (b.az - a.az) * e, a.el + (b.el - a.el) * e, a.dist + (b.dist - a.dist) * e, a.target.clone().lerp(b.target, e));
      if (tween.t >= 1) tween = null; else busy = true;
    }
    if (spinning) { controls.update(dt); busy = true; }
    render();
    if (busy) kick(); else lastT = 0;
  }
  // (a timer stands behind the animation frame: a page in the background gets no frames)
  function kick() {
    if (disposed) return;
    if (!raf) raf = requestAnimationFrame(t => step(t));
    if (!timer) timer = setTimeout(() => step(performance.now()), 180);
  }

  const api = {
    canvas, box: root,
    pluck,
    tint(i, colour) { const r = live.get(i); if (r) { r.core.material.color.set(colour); r.blur.material.color.set(colour); kick(); } },
    damp(i) { live.forEach((r, k) => { if (i == null || i === k) r.t = Math.max(r.t, r.tau * 2.1); }); kick(); },
    clear() { [...live.keys()].forEach(endGlow); kick(); },
    hover, lens, locate, pedalAt,
    xOf: i => S[i].x,
    setPedals(next, instant) {
      pedals = Object.assign({}, next);
      H.PEDALS.forEach(l => { PED[l].to = pedals[l]; });
      if (hovering != null) { const i = hovering; hovering = null; hover(i); }
      if (instant) api.settle(); else kick();
    },
    setView(name) { goView(name); },
    get view() { return viewName; },
    setAutoRotate(on) { spinning = !!on; controls.autoRotate = spinning; if (spinning) { tween = null; viewName = null; } kick(); },
    onViewChange(cb) { viewCbs.push(cb); },
    resize() {
      const w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      const rect = container.getBoundingClientRect(), sc = rect.width / w || 1;
      const changed = w !== width || h !== height;
      if (!changed && Math.abs(sc - cssScale) < 0.01) return;
      const first = !width;
      width = w; height = h; cssScale = sc;
      renderer.setPixelRatio(clamp((window.devicePixelRatio || 1) * sc, 2, 3));      // (never less than 2: the strings are thin, and drawn at one dot wide they flicker)
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      if (first) goView(viewName || 'side', true);
      else if (changed && !userMoved && viewName && !tween) goView(viewName, true);
      render();
    },
    // jump straight to the end of every move (for screenshots)
    settle() {
      H.PEDALS.forEach(l => { PED[l].at = PED[l].to; turned[l + 0] = pedals[l] > 0 ? 1 : 0; turned[l + 1] = pedals[l] > 1 ? 1 : 0; });
      placePedals(); placeDiscs();
      if (tween) { const b = tween.to; poseCamera(b.az, b.el, b.dist, b.target); tween = null; }
      render();
    },
    info() {
      const p = currentPose();
      return { view: viewName, az: +p.az.toFixed(1), el: +p.el.toFixed(1), dist: Math.round(p.dist), triangles: Math.round(triangles), ringing: [...live.keys()],
        pedals: Object.fromEntries(H.PEDALS.map(l => [l, +PED[l].at.toFixed(2)])), discs: Object.assign({}, turned), strings: COUNT, discCount: discs.length, calls: renderer.info.render.calls };
    },
    // for the test page: put the camera anywhere
    look(az, elv, zoom = 1, at = null) { const f = fit(az, elv); tween = null; viewName = null; poseCamera(az, elv, f.dist / zoom, at ? V(at[0], at[1], at[2] || 0) : f.target); render(); },
    // where a point of the harp (the drawing's frame: x, h, and z across) is on the box, in pixels
    screenOf(x, h, z = 0) { const p = V(x, h, z).applyMatrix4(lean.matrixWorld).project(camera); return [(p.x + 1) / 2 * width, (1 - p.y) / 2 * height]; },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf); clearTimeout(timer);
      controls.dispose();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      Object.values(M).forEach(m => m.dispose()); [woodV, woodH, spruce].forEach(t => t.dispose());
      if (scene.environment) scene.environment.dispose();
      renderer.dispose(); root.remove();
    },
  };
  api.resize();
  return api;
}
