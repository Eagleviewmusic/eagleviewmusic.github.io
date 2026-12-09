/* Piñata: a paper piñata on a springy rope. Swing at it on the board; eight solid hits and it bursts. */
import * as THREE from './lib/three.module.min.js';
import { SHAPES, buildShape, BRIGHTS, C, candyGeos } from './shapes.js?v=2026-12-08';   // change this ?v= too whenever shapes.js changes

const V3 = THREE.Vector3;
const TAU = Math.PI * 2;
const $ = (s) => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

const G = 18;                 // gravity: a little stronger than real, so everything feels snappy on a big board
const ROPE_K = 36;            // how stiff the bouncy rope is
const ROPE_REST = 3.4;
const MODES = {
  gentle: { label: 'Gentle', ax: 0.7, af: 0.6, la: 0.12, lf: 1.1 },
  bouncy: { label: 'Bouncy', ax: 2.4, af: 0.8, la: 0.5, lf: 1.7 },
  wild: { label: 'Wild', ax: 4.0, af: 1.25, la: 0.85, lf: 2.6 }
};
// How many solid hits break it open: 8 unless the teacher changes it in the settings (1 to 12).
const HITS_MIN = 1, HITS_MAX = 12;
let hitsNeeded = 8;

// How much room the piñata has. In song mode it only has half the screen, so it swings in a narrower space.
const FIELD_FULL = { need: 8.4, wall: 7.6, side: 12.5, ax: 1 }, FIELD_HALF = { need: 5.2, wall: 4.2, side: 5.8, ax: 0.5 };
let field = FIELD_FULL;
const store = {
  get(k, d) { try { return localStorage.getItem('pinata.' + k) || d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pinata.' + k, v); } catch (e) {} }
};

/* ---------- renderer, camera, lights ---------- */
const canvas = $('#stage');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  $('#nogl').hidden = false;
  throw e;
}
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

const scene = new THREE.Scene();
const FOV = 38;
const camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 0.5, 400);
const camBase = new V3(0, 4.7, 17.5);

function canvasTex(w, h, draw) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const skyTex = canvasTex(8, 256, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, '#3fa4f4'); gr.addColorStop(0.55, '#8fd3ff'); gr.addColorStop(1, '#dff4ff');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});
scene.background = skyTex;
scene.fog = new THREE.Fog(0xdff4ff, 45, 150);

scene.add(new THREE.HemisphereLight(0xffffff, 0x9fd070, 1.35));
const sun = new THREE.DirectionalLight(0xfff4dc, 2.1);
sun.position.set(7, 16, 9);
sun.target.position.set(0, 2, 0);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 12, bottom: -10, near: 1, far: 45 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);

const lam = (color, extra) => new THREE.MeshLambertMaterial(Object.assign({ color }, extra));
const anchor = new V3(0, 9.3, 0);
const world = { balloons: [], flags: [], clouds: [], pulley: null };

function buildWorld() {
  // Grass.
  const grass = canvasTex(512, 512, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
    gr.addColorStop(0, '#8fdc5a'); gr.addColorStop(0.35, '#72c948'); gr.addColorStop(1, '#5cb83e');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(150, 48), new THREE.MeshLambertMaterial({ map: grass }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Hills, far away.
  for (const [x, z, r, col] of [[-55, -95, 45, 0x86cf6a], [30, -110, 60, 0x7ac862], [85, -90, 40, 0x8fd672], [-110, -100, 50, 0x7dca66]]) {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12), lam(col));
    hill.position.set(x, -r * 0.62, z);
    scene.add(hill);
  }

  // Clouds.
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
  for (const [x, y, s] of [[-34, 22, 1.2], [-4, 26, 0.9], [26, 21, 1.3], [52, 25, 1]]) {
    const cl = new THREE.Group();
    for (const [dx, dy, r] of [[0, 0, 3], [3.2, -0.4, 2.3], [-3.3, -0.5, 2.4], [1.2, 1.3, 2.2], [-1.4, 1.1, 2]]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), cloudMat);
      m.position.set(dx, dy, 0); m.scale.y = 0.75;
      cl.add(m);
    }
    cl.position.set(x, y, -70); cl.scale.setScalar(s);
    scene.add(cl); world.clouds.push(cl);
  }

  // A garden fence with balloons tied to it.
  const N = 80, pickets = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 1.9, 0.1), lam(0xffffff), N), mat = new THREE.Matrix4();
  for (let i = 0; i < N; i++) { mat.makeTranslation((i - N / 2) * 0.64, 0.95, -11); pickets.setMatrixAt(i, mat); }
  pickets.receiveShadow = true;
  scene.add(pickets);
  for (const y of [0.55, 1.4]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(N * 0.64, 0.14, 0.08), lam(0xf2f2f2));
    rail.position.set(0, y, -11.08);
    scene.add(rail);
  }
  const stringMat = new THREE.LineBasicMaterial({ color: 0xffffff });
  [[-9.5, 0], [-8.7, 1], [-9.1, 2], [8.6, 3], [9.4, 4], [9, 5], [-2.2, 6], [2.6, 7]].forEach(([x, i]) => {
    const bal = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 12), new THREE.MeshPhongMaterial({ color: BRIGHTS[i % BRIGHTS.length], shininess: 80 }));
    const h = 3.4 + (i % 3) * 0.6;
    bal.scale.y = 1.2;
    bal.position.set(x, h, -10.8);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V3(x, 1.8, -10.95), new V3(x, h - 0.7, -10.8)]), stringMat);
    scene.add(bal, line);
    world.balloons.push({ mesh: bal, line, x, h, ph: i * 1.7 });
  });

  // Trees behind the fence.
  for (const [x, z, s] of [[-17, -17, 1.25], [15.5, -19, 1.45], [-4, -23, 1.1]]) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 4, 8), lam(0x8a5a35));
    trunk.position.y = 2;
    tree.add(trunk);
    for (const [dx, dy, r] of [[0, 5.4, 2.4], [1.5, 4.4, 1.7], [-1.5, 4.5, 1.8]]) {
      const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), lam(0x4fae45, { flatShading: true }));
      leaf.position.set(dx, dy, 0);
      tree.add(leaf);
    }
    tree.position.set(x, 0, z); tree.scale.setScalar(s);
    scene.add(tree);
  }

  // The frame the piñata hangs from.
  const wood = lam(0xa8703f);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(22, 0.42, 0.5), wood);
  beam.position.set(0, 9.86, 0);
  beam.castShadow = true;
  scene.add(beam);
  for (const s of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.42, 10, 0.5), wood);
    post.position.set(s * 10.6, 5, 0);
    post.castShadow = true;
    scene.add(post);
  }
  const pulley = new THREE.Group();
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.14, 18), lam(0x55505f));
  wheel.rotation.x = Math.PI / 2;
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, 0.26), lam(0x77717f));
  bracket.position.y = 0.22;
  pulley.add(wheel, bracket);
  scene.add(pulley);
  world.pulley = pulley;

  // Paper flags strung across the back.
  const flagTex = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h * 0.82);
    for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(16 + i * 32, h * 0.82, 16, 0, Math.PI); g.fill(); }
    g.globalCompositeOperation = 'destination-out';
    g.beginPath(); g.arc(w / 2, h * 0.42, 17, 0, TAU); g.fill();
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; g.beginPath(); g.ellipse(w / 2 + Math.cos(a) * 34, h * 0.42 + Math.sin(a) * 30, 9, 5, a, 0, TAU); g.fill(); }
    for (const x of [18, 110]) for (const y of [14, 92]) { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
  });
  const flagGeo = new THREE.PlaneGeometry(1.05, 0.95);
  flagGeo.translate(0, -0.475, 0);
  const cord = [];
  for (let i = 0; i <= 20; i++) {
    const u = i / 20, x = -12.5 + u * 25, y = 9.55 - Math.sin(u * Math.PI) * 0.75;
    cord.push(new V3(x, y, -1.6));
    if (i < 20) {
      const flag = new THREE.Mesh(flagGeo, new THREE.MeshLambertMaterial({ color: BRIGHTS[(i * 3) % BRIGHTS.length], map: flagTex, alphaTest: 0.5, side: THREE.DoubleSide }));
      flag.position.set(x + 0.62, 9.52 - Math.sin((u + 0.025) * Math.PI) * 0.75, -1.6);
      scene.add(flag);
      world.flags.push({ mesh: flag, ph: i * 0.9 });
    }
  }
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cord), new THREE.LineBasicMaterial({ color: 0x6b5a48 })));
}
buildWorld();

/* ---------- rope ---------- */
const ROPE_N = 14, ROPE_R = 6;
const rope = (() => {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array((ROPE_N + 1) * ROPE_R * 3), idx = [];
  for (let i = 0; i < ROPE_N; i++) for (let j = 0; j < ROPE_R; j++) {
    const a = i * ROPE_R + j, b = i * ROPE_R + (j + 1) % ROPE_R, c = a + ROPE_R, d = b + ROPE_R;
    idx.push(a, c, b, b, c, d);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, lam(0xf4ead2));
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  scene.add(mesh);
  return { geo, pos, mesh };
})();
const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3(), _e = new V3();
function updateRope(restLen) {
  // Slack rope sags; a tight one is straight.
  const len = anchor.distanceTo(pin.pos), sag = len < restLen ? Math.sqrt(restLen * restLen - len * len) * 0.45 : 0;
  _c.addVectors(anchor, pin.pos).multiplyScalar(0.5);
  _c.y -= sag * 2;
  for (let i = 0; i <= ROPE_N; i++) {
    const t = i / ROPE_N, k = 1 - t;
    _a.set(0, 0, 0).addScaledVector(anchor, k * k).addScaledVector(_c, 2 * k * t).addScaledVector(pin.pos, t * t);
    _b.set(0, 0, 0).addScaledVector(anchor, -2 * k).addScaledVector(_c, 2 * k - 2 * t).addScaledVector(pin.pos, 2 * t).normalize();
    _d.set(0, 0, 1).cross(_b).normalize();
    _e.crossVectors(_b, _d);
    for (let j = 0; j < ROPE_R; j++) {
      const a = (j / ROPE_R) * TAU, o = (i * ROPE_R + j) * 3;
      rope.pos[o] = _a.x + (Math.cos(a) * _d.x + Math.sin(a) * _e.x) * 0.04;
      rope.pos[o + 1] = _a.y + (Math.cos(a) * _d.y + Math.sin(a) * _e.y) * 0.04;
      rope.pos[o + 2] = _a.z + (Math.cos(a) * _d.z + Math.sin(a) * _e.z) * 0.04;
    }
  }
  rope.geo.attributes.position.needsUpdate = true;
  rope.geo.computeVertexNormals();
}

/* ---------- the piñata ---------- */
let state = 'play';       // 'play' | 'done'
let mode = MODES[store.get('mode', 'bouncy')] ? store.get('mode', 'bouncy') : 'bouncy';
const pin = { build: null, group: null, key: null, pos: new V3(0, 6, 0), vel: new V3(), ang: new V3(), av: new V3(), hits: 0, cool: 0, pulse: 0, tilt: 0, rest: ROPE_REST };
let clock = 0, timeScale = 1, slowT = 0, shake = 0;

function disposeTree(obj) {
  obj.traverse((o) => { if (o.geometry && !o.userData.sharedGeo) o.geometry.dispose(); });
  obj.removeFromParent();
}

function newPinata(key) {
  clearAll();
  const keys = Object.keys(SHAPES);
  if (!SHAPES[key]) key = pick(keys.filter((k) => k !== pin.key));
  const b = buildShape(key);
  b.fillHolders.forEach((h) => h.traverse((o) => { o.userData.sharedGeo = true; }));
  b.chunks0 = b.chunks.filter((h) => !h.userData.keep).length;
  pin.build = b; pin.group = b.group; pin.key = key;
  scene.add(b.group);
  pin.pos.set(anchor.x, anchor.y - 1.4, 0);
  pin.vel.set(rand(-2.5, 2.5), 0, 0);
  pin.ang.set(0, b.restYaw + rand(-1.2, 1.2), 0);
  pin.av.set(0, 0, 0);
  pin.hits = 0; pin.tilt = 0; pin.cool = performance.now() + 450; pin.pulse = 0;
  state = 'play';
  for (const s of b.streamers) addStreamer(s);
  store.set('shape', key);
  updateCounter();
  $('#banner').hidden = true;
  $('#againBtn').hidden = true;
  $('#counter').hidden = false;
}

function clearAll() {
  if (pin.group) disposeTree(pin.group);
  pin.group = null; pin.build = null;
  for (const d of debris) disposeTree(d.obj);
  debris.length = 0;
  for (const s of streamers) { s.mesh.geometry.dispose(); s.mesh.material.dispose(); scene.remove(s.mesh); }
  streamers.length = 0;
  clearCandy();
  confetti.n = 0; confetti.next = 0; confetti.mesh.count = 0;
  spill = null;
}

const _acc = new V3(), _dir = new V3();
function stepPinata(dt) {
  const m = MODES[mode];
  anchor.x = field.ax * (m.ax * Math.sin(clock * m.af) + m.ax * 0.3 * Math.sin(clock * m.af * 2.3 + 1.3));
  pin.rest = ROPE_REST + m.la * Math.sin(clock * m.lf) + m.la * 0.5 * Math.sin(clock * m.lf * 1.6 + 0.7);
  _dir.subVectors(anchor, pin.pos);
  const len = _dir.length() || 1;
  _dir.divideScalar(len);
  _acc.set(0, -G, 0);
  if (len > pin.rest) {
    _acc.addScaledVector(_dir, ROPE_K * (len - pin.rest));
    _acc.addScaledVector(_dir, -1.6 * pin.vel.dot(_dir));
  }
  _acc.addScaledVector(pin.vel, -0.25 - 0.04 * pin.vel.length());   // air: the faster it flies, the more it is slowed
  _acc.z -= 3 * pin.pos.z;                                  // keeps it near the plane the children swing at
  if (Math.abs(pin.pos.x) > field.wall) _acc.x -= (pin.pos.x - Math.sign(pin.pos.x) * field.wall) * 22;
  if (pin.pos.y < 3.7) _acc.y += (3.7 - pin.pos.y) * 45;     // never drags along the grass
  if (pin.pos.y > 7.3) _acc.y -= (pin.pos.y - 7.3) * 40 + Math.max(0, pin.vel.y) * 6;   // and never up into the beam
  pin.vel.addScaledVector(_acc, dt);
  pin.pos.addScaledVector(pin.vel, dt);

  // The body swings under the rope, and twists.
  const dx = pin.pos.x - anchor.x, dy = Math.max(0.6, anchor.y - pin.pos.y), dz = pin.pos.z - anchor.z;
  const tz = Math.atan2(dx, dy) + pin.tilt, tx = -Math.atan2(dz, dy);
  pin.av.z += (-26 * (pin.ang.z - tz) - 1.8 * pin.av.z) * dt;
  pin.av.x += (-26 * (pin.ang.x - tx) - 1.8 * pin.av.x) * dt;
  const restYaw = pin.build ? pin.build.restYaw : 0;
  let dyaw = (pin.ang.y - restYaw) % TAU;
  if (dyaw > Math.PI) dyaw -= TAU;
  if (dyaw < -Math.PI) dyaw += TAU;
  pin.av.y += (-1.5 * dyaw - 0.5 * pin.av.y) * dt;
  pin.ang.addScaledVector(pin.av, dt);
  pin.ang.x = clamp(pin.ang.x, -1.2, 1.2);
  pin.ang.z = clamp(pin.ang.z, -1.4, 1.4);
}

function placePinata(dt) {
  world.pulley.position.set(anchor.x, anchor.y + 0.26, 0);
  if (!pin.group) return;
  pin.pulse = Math.max(0, pin.pulse - dt * 5);
  const g = pin.group;
  g.position.copy(pin.pos);
  g.rotation.set(pin.ang.x, pin.ang.y, pin.ang.z);
  g.scale.setScalar(1 + 0.09 * pin.pulse * Math.sin(pin.pulse * Math.PI));
  g.updateMatrixWorld(true);
}

/* ---------- pieces that have come off ---------- */
const debris = [];
function toDebris(obj, vel, angVel, light) {
  scene.attach(obj);
  const half = obj.userData.half;
  debris.push({ obj, v: vel, w: angVel, half, rad: half.length(), invI: 1 / ((half.x * half.x + half.y * half.y + half.z * half.z) / 3 + 0.01), light, sleepT: 0, asleep: false });
}
const _q = new THREE.Quaternion(), _ax = new V3(), _r = new V3(), _vc = new V3();
function stepDebris(dt) {
  for (const d of debris) {
    if (d.asleep) continue;
    const o = d.obj;
    d.v.y -= (d.light ? G * 0.6 : G) * dt;
    if (d.light) { d.v.multiplyScalar(1 - 1.0 * dt); d.w.multiplyScalar(1 - 0.5 * dt); }
    o.position.addScaledVector(d.v, dt);
    const wl = d.w.length();
    if (wl > 1e-4) { _q.setFromAxisAngle(_ax.copy(d.w).divideScalar(wl), wl * dt); o.quaternion.premultiply(_q).normalize(); }
    if (Math.abs(o.position.x) > field.side) { o.position.x = Math.sign(o.position.x) * field.side; d.v.x *= -0.3; }
    if (o.position.z > 8) { o.position.z = 8; d.v.z = -Math.abs(d.v.z) * 0.3; }
    if (o.position.z < -9.5) { o.position.z = -9.5; d.v.z = Math.abs(d.v.z) * 0.3; }
    let contact = false, maxPen = 0;
    if (o.position.y < d.rad) {
      // Each corner of the piece's box that touches the grass pushes back: that is what makes it tumble and lie flat.
      for (let i = 0; i < 8; i++) {
        _r.set(i & 1 ? d.half.x : -d.half.x, i & 2 ? d.half.y : -d.half.y, i & 4 ? d.half.z : -d.half.z).applyQuaternion(o.quaternion);
        const y = o.position.y + _r.y;
        if (y >= 0) continue;
        contact = true;
        if (-y > maxPen) maxPen = -y;
        _vc.crossVectors(d.w, _r).add(d.v);
        if (_vc.y >= 0) continue;
        const rnx = -_r.z, rnz = _r.x;
        const jn = -(1 + (_vc.y < -2 ? 0.3 : 0)) * _vc.y / (1 + (rnx * rnx + rnz * rnz) * d.invI);
        d.v.y += jn; d.w.x += rnx * jn * d.invI; d.w.z += rnz * jn * d.invI;
        const ts = Math.hypot(_vc.x, _vc.z);
        if (ts > 1e-3) {
          const jt = Math.min(0.6 * jn, ts / (1 + _r.lengthSq() * d.invI)), fx = -_vc.x / ts * jt, fz = -_vc.z / ts * jt;
          d.v.x += fx; d.v.z += fz;
          d.w.x += d.invI * (_r.y * fz); d.w.y += d.invI * (_r.z * fx - _r.x * fz); d.w.z += d.invI * (-_r.y * fx);
        }
      }
    }
    if (contact) {
      o.position.y += maxPen;
      d.w.multiplyScalar(1 - Math.min(1, 4 * dt));
      d.v.x *= 1 - Math.min(1, 2.5 * dt); d.v.z *= 1 - Math.min(1, 2.5 * dt);
      if (d.v.lengthSq() < 0.2 && d.w.lengthSq() < 0.6) { d.sleepT += dt; if (d.sleepT > 0.35) d.asleep = true; } else d.sleepT = 0;
    }
    o.updateMatrixWorld(true);
  }
}

/* ---------- candy ---------- */
const CANDY_CAP = 72;
const HF = { x0: -13, z0: -10, cell: 0.36, nx: 73, nz: 53 };
const heights = new Float32Array(HF.nx * HF.nz);
const cellOf = (x, z) => clamp(Math.floor((x - HF.x0) / HF.cell), 0, HF.nx - 1) + clamp(Math.floor((z - HF.z0) / HF.cell), 0, HF.nz - 1) * HF.nx;
const candies = [];
const candyKinds = candyGeos().map((k) => {
  let map = null;
  if (k.swirl || k.mint) {
    map = canvasTex(128, 128, (g, w) => {
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, w);
      g.translate(w / 2, w / 2);
      g.fillStyle = k.mint ? '#f5333f' : '#b9b9b9';
      for (let i = 0; i < 6; i++) {
        g.rotate(TAU / 6);
        g.beginPath(); g.moveTo(0, 0);
        g.bezierCurveTo(20, -8, 46, 6, 64, 30); g.lineTo(46, 52);
        g.bezierCurveTo(36, 26, 18, 10, 0, 0); g.fill();
      }
    });
  }
  const mesh = new THREE.InstancedMesh(k.geo, new THREE.MeshPhongMaterial({ color: 0xffffff, map, shininess: 70, specular: 0x555555 }), CANDY_CAP);
  mesh.count = 0; mesh.frustumCulled = false; mesh.castShadow = true;
  scene.add(mesh);
  return Object.assign({ mesh, n: 0 }, k);
});
const _col = new THREE.Color(), _m4 = new THREE.Matrix4(), _one = new V3(1, 1, 1), _up = new V3(0, 1, 0);
function spawnCandy(p, v) {
  let k = pick(candyKinds);
  if (k.n >= CANDY_CAP) k = candyKinds.find((x) => x.n < CANDY_CAP);
  if (!k) return;
  const i = k.n++;
  k.mesh.count = k.n;
  k.mesh.setColorAt(i, _col.set(k.tint ? pick(BRIGHTS) : '#ffffff'));
  k.mesh.instanceColor.needsUpdate = true;
  candies.push({
    k, i, p: p.clone(), v: v.clone(), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rand(0, TAU), rand(0, TAU), rand(0, TAU))),
    w: new V3(rand(-9, 9), rand(-9, 9), rand(-9, 9)), state: 0, st: 0, p0: null, q0: null, tp: null, tq: null
  });
}
function clearCandy() {
  candies.length = 0;
  heights.fill(0);
  for (const k of candyKinds) { k.n = 0; k.mesh.count = 0; }
}
function stepCandy(dt) {
  for (const c of candies) {
    if (c.state === 2) continue;
    if (c.state === 0) {
      c.v.y -= G * dt;
      c.p.addScaledVector(c.v, dt);
      const wl = c.w.length();
      if (wl > 1e-4) { _q.setFromAxisAngle(_ax.copy(c.w).divideScalar(wl), wl * dt); c.q.premultiply(_q).normalize(); }
      if (Math.abs(c.p.x) > field.side + 0.1) { c.p.x = Math.sign(c.p.x) * (field.side + 0.1); c.v.x *= -0.4; }
      if (c.p.z > 8.6) { c.p.z = 8.6; c.v.z = -Math.abs(c.v.z) * 0.4; }
      if (c.p.z < -9.8) { c.p.z = -9.8; c.v.z = Math.abs(c.v.z) * 0.4; }
      const ci = cellOf(c.p.x, c.p.z), floor = heights[ci] + c.k.r;
      if (c.p.y < floor) {
        c.p.y = floor;
        if (c.v.y < -1.8) {
          c.v.y *= -0.4; c.v.x *= 0.7; c.v.z *= 0.7; c.w.multiplyScalar(0.6);
          if (Math.random() < 0.25) sfx.tick();
        } else {
          // Come to rest; if a neighbouring spot is lower, roll down into it, so heaps spread out.
          let best = ci, bh = heights[ci];
          const cx = ci % HF.nx, cz = (ci / HF.nx) | 0;
          for (const [ox, oz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = cx + ox, nz = cz + oz;
            if (nx < 0 || nz < 0 || nx >= HF.nx || nz >= HF.nz) continue;
            const h = heights[nx + nz * HF.nx];
            if (h < bh - 0.12) { bh = h; best = nx + nz * HF.nx; }
          }
          c.tp = best === ci ? c.p.clone() : new V3(HF.x0 + (best % HF.nx + rand(0.25, 0.75)) * HF.cell, 0, HF.z0 + (((best / HF.nx) | 0) + rand(0.25, 0.75)) * HF.cell);
          c.tp.y = heights[best] + c.k.hh;
          heights[best] += c.k.hh * 1.5;
          c.tq = new THREE.Quaternion().setFromAxisAngle(_up, rand(0, TAU));
          c.p0 = c.p.clone(); c.q0 = c.q.clone(); c.state = 1; c.st = 0;
        }
      }
    } else {
      c.st = Math.min(1, c.st + dt / 0.22);
      const e = c.st * (2 - c.st);
      c.p.lerpVectors(c.p0, c.tp, e);
      c.q.slerpQuaternions(c.q0, c.tq, e);
      if (c.st >= 1) c.state = 2;
    }
    c.k.mesh.setMatrixAt(c.i, _m4.compose(c.p, c.q, _one));
    c.k.mesh.instanceMatrix.needsUpdate = true;
  }
}

// At the burst some of the candy pours out as a stream, from where the piñata was.
let spill = null;
function stepSpill(dt) {
  if (!spill) return;
  spill.v.y -= G * dt;
  spill.p.addScaledVector(spill.v, dt);
  spill.acc += dt * 170;
  while (spill.acc >= 1 && spill.left > 0) {
    spill.acc -= 1; spill.left--;
    spawnCandy(_a.copy(spill.p).add(_b.set(rand(-0.5, 0.5), rand(-0.3, 0.3), rand(-0.4, 0.4))), _c.copy(spill.v).multiplyScalar(0.5).add(_d.set(rand(-2.4, 2.4), rand(-1, 2.5), rand(-1.6, 2.2))));
  }
  if (spill.left <= 0 || spill.p.y < 0.4) spill = null;
}

/* ---------- confetti ---------- */
const CONF_CAP = 700;
const confetti = { n: 0, next: 0, list: new Array(CONF_CAP), mesh: null };
confetti.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.15, 0.085), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), CONF_CAP);
confetti.mesh.count = 0;
confetti.mesh.frustumCulled = false;
scene.add(confetti.mesh);
const _eu = new THREE.Euler();
function spawnConfetti(p, count, speed, colors) {
  for (let n = 0; n < count; n++) {
    const i = confetti.next;
    confetti.next = (confetti.next + 1) % CONF_CAP;
    confetti.n = Math.min(CONF_CAP, confetti.n + 1);
    confetti.mesh.count = confetti.n;
    const dir = new V3(rand(-1, 1), rand(-0.6, 1), rand(-1, 1)).normalize().multiplyScalar(rand(0.2, 1) * speed);
    confetti.list[i] = { p: p.clone().add(new V3(rand(-0.3, 0.3), rand(-0.3, 0.3), rand(-0.3, 0.3))), v: dir, a: rand(0, TAU), b: rand(0, TAU), sa: rand(-9, 9), sb: rand(-9, 9), ph: rand(0, TAU), rest: false };
    confetti.mesh.setColorAt(i, _col.set(pick(colors || BRIGHTS)));
  }
  confetti.mesh.instanceColor.needsUpdate = true;
}
function stepConfetti(dt) {
  let changed = false;
  for (let i = 0; i < confetti.n; i++) {
    const f = confetti.list[i];
    if (!f || f.rest) continue;
    changed = true;
    f.v.y -= 5.5 * dt;
    f.v.multiplyScalar(1 - 1.7 * dt);
    f.p.addScaledVector(f.v, dt);
    f.p.x += Math.sin(clock * 5 + f.ph) * 0.7 * dt;
    f.a += f.sa * dt; f.b += f.sb * dt;
    if (f.p.y <= 0.02) { f.p.y = 0.02 + (i % 40) * 0.0006; f.rest = true; f.a = -Math.PI / 2; f.b = 0; }
    _q.setFromEuler(_eu.set(f.a, f.rest ? 0 : f.b, f.rest ? f.ph : 0));
    confetti.mesh.setMatrixAt(i, _m4.compose(f.p, _q, _one));
  }
  if (changed) confetti.mesh.instanceMatrix.needsUpdate = true;
}

/* ---------- paper streamers ---------- */
const streamers = [];
const SEG = 0.2;
function addStreamer(s) {
  const n = s.len + 1, geo = new THREE.BufferGeometry(), idx = [];
  for (let i = 0; i < s.len; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: s.color, side: THREE.DoubleSide }));
  mesh.frustumCulled = false;
  scene.add(mesh);
  const start = pin.pos.clone().add(s.p);
  const nodes = [], prev = [];
  for (let i = 0; i < n; i++) { nodes.push(start.clone().add(new V3(0, -i * SEG, 0))); prev.push(nodes[i].clone()); }
  streamers.push({ holder: s.holder, local: s.local, nodes, prev, mesh, ph: rand(0, TAU), w: 0.075 });
}
function stepStreamers(dt) {
  const g2 = 9 * dt * dt;
  for (const s of streamers) {
    const N = s.nodes;
    if (!s.holder.parent) continue;
    s.holder.localToWorld(N[0].copy(s.local));
    for (let i = 1; i < N.length; i++) {
      const p = N[i], q = s.prev[i];
      _a.copy(p);
      p.x += (p.x - q.x) * 0.965; p.y += (p.y - q.y) * 0.965 - g2; p.z += (p.z - q.z) * 0.965;
      q.copy(_a);
    }
    for (let it = 0; it < 3; it++) {
      for (let i = 1; i < N.length; i++) {
        _a.subVectors(N[i], N[i - 1]);
        const l = _a.length() || 1e-6;
        N[i].addScaledVector(_a, (SEG - l) / l);
        if (N[i].y < 0.03) N[i].y = 0.03;
      }
    }
    const pos = s.mesh.geometry.attributes.position.array;
    for (let i = 0; i < N.length; i++) {
      _a.subVectors(N[Math.min(i + 1, N.length - 1)], N[Math.max(i - 1, 0)]).normalize();
      _b.subVectors(camera.position, N[i]);
      _c.crossVectors(_a, _b).normalize();
      _d.crossVectors(_a, _c);
      const tw = s.ph + i * 0.7, cx = Math.cos(tw) * s.w, sx = Math.sin(tw) * s.w, o = i * 6;
      pos[o] = N[i].x + _c.x * cx + _d.x * sx; pos[o + 1] = N[i].y + _c.y * cx + _d.y * sx; pos[o + 2] = N[i].z + _c.z * cx + _d.z * sx;
      pos[o + 3] = N[i].x - _c.x * cx - _d.x * sx; pos[o + 4] = N[i].y - _c.y * cx - _d.y * sx; pos[o + 5] = N[i].z - _c.z * cx - _d.z * sx;
    }
    s.mesh.geometry.attributes.position.needsUpdate = true;
  }
}

/* ---------- the stick ---------- */
const stickTex = canvasTex(64, 256, (g, w, h) => {
  const cols = [C.pink, C.yellow, C.teal, C.purple];
  for (let i = -2; i < 10; i++) {
    g.fillStyle = cols[(i + 4) % 4];
    g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32 + 64); g.lineTo(w, i * 32 + 96); g.lineTo(0, i * 32 + 32); g.fill();
  }
});
const sticks = [0, 1, 2].map(() => {
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 3.2, 10), new THREE.MeshLambertMaterial({ map: stickTex, transparent: true }));
  mesh.position.y = 1.6;
  group.add(mesh);
  group.visible = false;
  scene.add(group);
  return { group, mesh, t: 1, base: 0, dir: 1 };
});
let stickNext = 0;
function swingStick(point, sdx, sdy) {
  let dx = sdx, dy = sdy;
  if (!dx && !dy) { dx = Math.random() < 0.5 ? 0.8 : -0.8; dy = -0.6; }
  const n = Math.hypot(dx, dy);
  dx /= n; dy /= n;
  let ax = -dy, ay = dx;
  if (ay < 0) { ax = -ax; ay = -ay; }
  const s = sticks[stickNext];
  stickNext = (stickNext + 1) % sticks.length;
  s.base = Math.atan2(ay, ax) - Math.PI / 2;
  s.dir = (-ay * dx + ax * dy) >= 0 ? 1 : -1;
  s.t = 0;
  s.group.position.set(point.x - ax * 2.7, point.y - ay * 2.7, point.z + 0.9);
  s.group.visible = true;
}
function stepSticks(dt) {
  for (const s of sticks) {
    if (!s.group.visible) continue;
    s.t += dt / 0.3;
    const u = s.t;
    const phi = u < 0.22 ? -0.6 * (1 - u / 0.22) : 0.8 * (1 - (1 - (u - 0.22) / 0.78) ** 2);
    s.group.rotation.z = s.base + s.dir * phi;
    s.mesh.material.opacity = u < 0.55 ? 1 : Math.max(0, 1 - (u - 0.55) / 0.45);
    if (u >= 1) s.group.visible = false;
  }
}

/* ---------- sound ---------- */
const audio = { ctx: null, master: null, noise: null, on: store.get('sound', 'on') !== 'off' };
function ac() {
  if (!audio.ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audio.ctx = new AC();
    audio.master = audio.ctx.createGain();
    audio.master.gain.value = audio.on ? 0.9 : 0;
    const comp = audio.ctx.createDynamicsCompressor();
    audio.master.connect(comp); comp.connect(audio.ctx.destination);
    const len = audio.ctx.sampleRate, buf = audio.ctx.createBuffer(1, len, len), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    audio.noise = buf;
  }
  if (audio.ctx.state === 'suspended') audio.ctx.resume();
  return audio.ctx;
}
function noise(dur, o) {
  const ctx = ac();
  if (!ctx || !audio.on) return;
  const t = ctx.currentTime + (o.when || 0), src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = audio.noise; src.loop = true;
  f.type = o.type || 'lowpass'; f.Q.value = o.q || 0.7;
  f.frequency.setValueAtTime(o.f0, t);
  if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, t + dur * (o.sweep || 1));
  if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.gain, t + (o.attack || 0.004));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(audio.master);
  src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.05);
}
function tone(freq, dur, o = {}) {
  const ctx = ac();
  if (!ctx || !audio.on) return;
  const t = ctx.currentTime + (o.when || 0), osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = o.type || 'sine';
  osc.frequency.setValueAtTime(freq, t);
  if (o.f1) osc.frequency.exponentialRampToValueAtTime(o.f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.gain || 0.3, t + (o.attack || 0.005));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let out = osc;
  if (o.lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; osc.connect(f); out = f; }
  out.connect(g); g.connect(audio.master);
  osc.start(t); osc.stop(t + dur + 0.05);
}
let lastTick = 0;
const sfx = {
  whack(s) {
    noise(0.12, { f0: 1400, f1: 300, gain: 0.7 + 0.3 * s });
    tone(170, 0.16, { f1: 55, gain: 0.8 });
    noise(0.07, { type: 'highpass', f0: 2500, gain: 0.25 });
  },
  swoosh() { noise(0.24, { type: 'bandpass', q: 1.4, f0: 500, f1: 1900, f2: 350, sweep: 0.45, gain: 0.3, attack: 0.05 }); },
  tear() { noise(0.22, { type: 'highpass', f0: 1800, gain: 0.3, attack: 0.02, when: 0.03 }); },
  rattle(n, spread) { for (let i = 0; i < n; i++) tone(rand(1700, 3400), 0.05, { type: 'triangle', gain: 0.1, when: rand(0.03, spread) }); },
  tick() {
    const now = performance.now();
    if (now - lastTick < 45) return;
    lastTick = now;
    tone(rand(1500, 3000), 0.04, { type: 'triangle', gain: 0.07 });
  },
  blip() { tone(660, 0.09, { type: 'triangle', gain: 0.2 }); tone(990, 0.12, { type: 'triangle', gain: 0.16, when: 0.07 }); },
  burst() {
    noise(0.6, { f0: 900, f1: 120, gain: 1.0 });
    tone(120, 0.5, { f1: 40, gain: 0.9 });
    noise(0.5, { type: 'highpass', f0: 1500, gain: 0.35, attack: 0.03 });
    sfx.rattle(46, 1.6);
    // A little fanfare.
    const horn = (f, when, dur) => { tone(f, dur, { type: 'sawtooth', lp: 2400, gain: 0.2, when, attack: 0.02 }); tone(f * 1.005, dur, { type: 'square', lp: 1600, gain: 0.08, when, attack: 0.02 }); };
    const n = { G4: 392, C5: 523.25, E5: 659.25, G5: 783.99, C6: 1046.5 };
    let t = 0.45;
    for (const [f, d] of [[n.C5, 0.13], [n.C5, 0.13], [n.E5, 0.13], [n.G5, 0.26], [n.E5, 0.13], [n.G5, 0.13]]) { horn(f, t, d * 0.92); t += d; }
    horn(n.C6, t, 0.85); horn(n.E5, t, 0.85); horn(n.G4, t, 0.85);
    for (let i = 0; i < 10; i++) tone(1568 * 2 ** (i / 6), 0.18, { type: 'sine', gain: 0.07, when: t + 0.1 + i * 0.06 });
  }
};

/* ---------- hits ---------- */
const WORDS = ['POW!', 'BAM!', 'WHACK!', 'BONK!', 'WHAM!', '¡DALE!', 'SMACK!', 'BOOM!'];
const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();
function castAt(x, y) {
  if (!pin.group) return null;
  const r = canvas.getBoundingClientRect();
  ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hit = raycaster.intersectObject(pin.group, true)[0];
  return hit || null;
}
function worldAt(x, y, z) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const o = raycaster.ray.origin, d = raycaster.ray.direction, t = (z - o.z) / d.z;
  return new V3().copy(o).addScaledVector(d, t);
}
function popup(text, x, y, cls) {
  const el = document.createElement('div');
  el.className = 'pop ' + (cls || '');
  el.textContent = text;
  el.style.left = x + 'px'; el.style.top = y + 'px';
  el.style.setProperty('--rot', rand(-14, 14).toFixed(1) + 'deg');
  if (!cls) el.style.color = pick(['#ffd426', '#ff3d8b', '#1fc8c0', '#ff8a1e', '#fff']);
  $('#pops').appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

function fling(h, centre, dir, power, light) {
  h.getWorldPosition(_a);
  const out = _a.sub(centre);
  out.z *= 0.7;
  if (out.lengthSq() < 1e-4) out.set(rand(-1, 1), 1, rand(-1, 1));
  out.normalize();
  const v = pin.vel.clone().multiplyScalar(0.5).addScaledVector(out, rand(2.2, 5) * power).addScaledVector(dir, 2.4 * power);
  v.y += rand(1.5, 4);
  toDebris(h, v, new V3(rand(-7, 7), rand(-7, 7), rand(-7, 7)), light);
}
function nearest(list, point, count, skipKept) {
  const ranked = [];
  for (const h of list) {
    if (skipKept && h.userData.keep) continue;
    h.getWorldPosition(_a);
    ranked.push([_a.distanceToSquared(point), h]);
  }
  ranked.sort((a, b) => a[0] - b[0]);
  return ranked.slice(0, count).map((r) => r[1]);
}

function solidHit(hit, sdx, sdy, strength, sx, sy) {
  const b = pin.build, g = pin.group, point = hit.point.clone();
  pin.hits++;
  pin.cool = performance.now() + 300;
  g.scale.setScalar(1);
  g.updateMatrixWorld(true);
  const centre = g.localToWorld(b.centre.clone());

  // Which way it flies: along the swing, or away from where it was tapped.
  const dir = new V3();
  if (sdx || sdy) dir.set(sdx, sdy, -0.35);
  else dir.set((centre.x - point.x) * 1.4 + rand(-0.4, 0.4), 0.55, -0.6);
  dir.normalize();
  const J = 5.5 + 6.5 * strength;
  pin.vel.addScaledVector(dir, J);
  if (pin.vel.length() > 11.5) pin.vel.setLength(11.5);
  const arm = point.clone().sub(centre), torque = arm.cross(dir.clone().multiplyScalar(J)).multiplyScalar(0.4);
  pin.av.x = clamp(pin.av.x + torque.x, -5, 5);
  pin.av.y = clamp(pin.av.y + torque.y + rand(-1.5, 1.5), -10, 10);
  pin.av.z = clamp(pin.av.z + torque.z, -5, 5);
  pin.pulse = 1;
  shake = 0.16 + 0.12 * strength;

  swingStick(point, sdx, sdy);
  sfx.whack(strength);
  popup(pick(WORDS), sx, sy);

  if (pin.hits >= hitsNeeded) { burst(point, dir, centre); updateCounter(); return; }

  // Shell chunks and decorations come off near the blow. However many hits are required, about
  // two thirds of the shell and all the decorations are gone by the last hit before the burst.
  const left = hitsNeeded - pin.hits, loose = b.chunks.filter((h) => !h.userData.keep).length;
  const gone = b.chunks0 - loose, want = Math.round(b.chunks0 * 0.68 * pin.hits / (hitsNeeded - 1));
  let chunksNow = clamp(want - gone, 0, 3);
  const drop = Math.ceil(b.parts.length / left);
  if (!chunksNow && !drop && loose) chunksNow = 1;        // something always comes off
  for (const h of nearest(b.chunks, point, chunksNow, true)) {
    b.chunks.splice(b.chunks.indexOf(h), 1);
    fling(h, centre, dir, 0.8, true);
  }
  for (const h of nearest(b.parts, point, drop, false)) {
    b.parts.splice(b.parts.indexOf(h), 1);
    fling(h, centre, dir, 1, false);
  }
  sfx.tear();
  const worn = pin.hits / hitsNeeded;
  if (worn > 0.4) pin.tilt = (worn - 0.4) * 0.36 * (point.x > centre.x ? 1 : -1);   // it hangs crooked as it wears out

  // A few sweets fall out of the hole.
  const count = 3 + Math.round(pin.hits * 0.6 + strength * 2);
  for (let i = 0; i < count; i++) {
    spawnCandy(point, _b.copy(pin.vel).multiplyScalar(0.3).add(_c.set(rand(-2.2, 2.2), rand(0.5, 4), rand(-0.5, 2.5))));
  }
  sfx.rattle(count, 0.5);
  spawnConfetti(point, 26 + pin.hits * 3, 6);
  updateCounter();
}

function glance(point, sdx, sdy, sx, sy) {
  pin.cool = performance.now() + 150;
  const dir = new V3(sdx || rand(-1, 1), sdy || 0.3, -0.2).normalize();
  pin.vel.addScaledVector(dir, 2);
  pin.av.y += rand(-2, 2);
  swingStick(point, sdx, sdy);
  sfx.swoosh();
  tone(300, 0.06, { gain: 0.2 });
  popup(pick(['So close!', 'Almost!', 'Just a tap!']), sx, sy, 'soft');
}

function burst(point, dir, centre) {
  const b = pin.build;
  state = 'done';
  slowT = 0.55;
  shake = 0.5;
  for (const h of b.chunks.splice(0)) fling(h, centre, dir, 1.35, true);
  for (const h of b.parts.splice(0)) fling(h, centre, dir, 1.3, false);
  for (const h of b.core.splice(0)) fling(h, centre, dir, 1.1, false);
  for (const h of b.fillHolders.splice(0)) h.removeFromParent();
  // All the candy.
  const spots = b.spill.map((p) => pin.group.localToWorld(p.clone()));
  for (let i = 0; i < 105; i++) {
    const p = pick(spots).clone().add(_a.set(rand(-0.4, 0.4), rand(-0.4, 0.4), rand(-0.3, 0.3)));
    const out = new V3(rand(-1, 1), rand(-0.5, 1), rand(-0.7, 1)).normalize().multiplyScalar(rand(0.5, 7.5));
    out.addScaledVector(pin.vel, 0.4);
    out.y += rand(0, 3);
    spawnCandy(p, out);
  }
  spill = { p: centre.clone(), v: pin.vel.clone().multiplyScalar(0.5), left: 70, acc: 0 };
  spawnConfetti(centre, 380, 13);
  sfx.burst();
  pin.vel.multiplyScalar(0.3);
  pin.vel.y += 6;                       // the rope springs back up, with nothing on it
  setTimeout(() => { if (state === 'done') { $('#banner').hidden = false; } }, 500);
  setTimeout(() => { if (state === 'done') { $('#againBtn').hidden = false; $('#counter').hidden = true; } }, 2600);
}

/* ---------- touch and mouse ---------- */
const ptrs = new Map();
function tryHit(p, x, y) {
  if (state !== 'play' || performance.now() < pin.cool) return false;
  const hit = castAt(x, y);
  if (hit) {
    const minDim = Math.min(canvas.clientWidth, canvas.clientHeight);
    const strength = p.moved > 12 ? clamp(p.speed / (minDim * 3), 0.25, 1) : 0.4;
    const swing = p.moved > 12;
    solidHit(hit, swing ? p.dx : 0, swing ? -p.dy : 0, strength, x, y);
    p.done = true;
    return true;
  }
  if (!p.near) {
    // A near miss still nudges it, but only a blow that lands counts.
    const R = Math.max(14, Math.min(canvas.clientWidth, canvas.clientHeight) * 0.024);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU, h = castAt(x + Math.cos(a) * R, y + Math.sin(a) * R);
      if (h) { p.near = { x, y }; break; }
    }
  }
  return false;
}
canvas.addEventListener('pointerdown', (e) => {
  ac();
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  const p = { x: e.clientX, y: e.clientY, t: performance.now(), speed: 0, moved: 0, dx: 0, dy: 0, done: false, near: null };
  ptrs.set(e.pointerId, p);
  tryHit(p, p.x, p.y);
  e.preventDefault();
});
canvas.addEventListener('pointermove', (e) => {
  const p = ptrs.get(e.pointerId);
  if (!p) return;
  const now = performance.now(), dx = e.clientX - p.x, dy = e.clientY - p.y, dist = Math.hypot(dx, dy);
  if (dist < 0.5) return;
  p.speed = p.speed * 0.5 + (dist / Math.max(1, now - p.t)) * 1000 * 0.5;
  p.moved += dist;
  p.dx = dx / dist; p.dy = dy / dist;
  if (!p.done) {
    const steps = Math.min(14, Math.ceil(dist / 18));
    for (let s = 1; s <= steps; s++) if (tryHit(p, p.x + dx * s / steps, p.y + dy * s / steps)) break;
  }
  p.x = e.clientX; p.y = e.clientY; p.t = now;
});
function endPointer(e) {
  const p = ptrs.get(e.pointerId);
  if (!p) return;
  ptrs.delete(e.pointerId);
  if (p.done) return;
  const swing = p.moved > 12, z = pin.pos.z;
  if (p.near && state === 'play' && performance.now() >= pin.cool) {
    glance(worldAt(p.near.x, p.near.y, z), swing ? p.dx : 0, swing ? -p.dy : 0, p.near.x, p.near.y);
  } else {
    swingStick(worldAt(p.x, p.y, z), swing ? p.dx : 0, swing ? -p.dy : 0);
    sfx.swoosh();
  }
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', (e) => ptrs.delete(e.pointerId));
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

/* ---------- the screen around it ---------- */
function updateCounter() {
  const box = $('#stars');
  while (box.children.length > hitsNeeded) box.lastChild.remove();
  while (box.children.length < hitsNeeded) box.appendChild(document.createElement('i'));
  const stars = box.children;
  for (let i = 0; i < stars.length; i++) {
    const on = i < pin.hits;
    if (on && !stars[i].classList.contains('on')) stars[i].classList.add('pop-in');
    stars[i].classList.toggle('on', on);
    if (!on) stars[i].classList.remove('pop-in');
  }
  $('#hitsText').textContent = state === 'done' ? 'The piñata is broken!'
    : pin.hits >= hitsNeeded ? 'One more hit!'            // the number was lowered below the hits it already has
      : `${pin.hits} of ${hitsNeeded} ${hitsNeeded === 1 ? 'hit' : 'hits'}`;
}
/* Required hits. A change counts at once: a piñata that already has that many hits breaks on the next one. */
function setHits(n) {
  hitsNeeded = clamp(Math.round(n) || 8, HITS_MIN, HITS_MAX);
  store.set('hits', String(hitsNeeded));
  $('#hitsValue').textContent = hitsNeeded;
  $('#hitsLess').disabled = hitsNeeded <= HITS_MIN;
  $('#hitsMore').disabled = hitsNeeded >= HITS_MAX;
  $('#pickerHint').textContent = hitsNeeded === 1
    ? 'Swing at it or tap it. 1 solid hit breaks it open.'
    : `Swing at it or tap it. ${hitsNeeded} solid hits break it open.`;
  updateCounter();
}
function setSettings(open) {
  $('#settings').hidden = !open;
  $('#gearBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
}
function setMode(m) {
  mode = m;
  store.set('mode', m);
  $('#modeBtn').textContent = 'Bounce: ' + MODES[m].label;
}
function setSound(on) {
  audio.on = on;
  store.set('sound', on ? 'on' : 'off');
  if (audio.master) audio.master.gain.value = on ? 0.9 : 0;
  $('#soundBtn').textContent = on ? 'Sound: On' : 'Sound: Off';
  $('#soundBtn').setAttribute('aria-pressed', on ? 'true' : 'false');
}

/* ---------- song mode ---------- */
const song = { on: false, audio: null, words: null };   // the recording plays once: that is how long a turn lasts
const clockText = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function songNote(text) {
  $('#songNote').textContent = text || '';
  $('#songNote').hidden = !text;
}
function showSong() {
  const a = song.audio, playing = a && !a.paused && !a.ended, d = a && isFinite(a.duration) ? a.duration : 0;
  $('#songPlay').classList.toggle('on', !!playing);
  const quick = $('#quickSong'), label = playing ? 'Stop the song' : 'Play the song';
  quick.classList.toggle('on', !!playing);
  quick.setAttribute('aria-label', label);
  quick.title = label;
  $('#songPlayText').textContent = playing ? 'Pause' : 'Play the song';
  $('#songSeek').value = d ? Math.round((a.currentTime / d) * 1000) : 0;
  $('#songTime').textContent = d ? clockText(a.currentTime) + ' / ' + clockText(d) : '0:00';
}
function initSong() {
  if (song.audio) return;
  const a = new Audio();
  a.preload = 'auto';
  for (const ev of ['timeupdate', 'loadedmetadata', 'play', 'pause', 'ended', 'seeked']) a.addEventListener(ev, showSong);
  const controls = ['#songPlay', '#songRestart', '#songSeek', '#quickSong'];
  const failed = () => { songNote('The recording could not be loaded.'); for (const id of controls) $(id).disabled = true; };
  a.addEventListener('error', failed);
  song.audio = a;
  // The whole clip is fetched first: it is short, and then the slider can jump anywhere in it on any server.
  for (const id of controls) $(id).disabled = true;
  fetch('song/song.mp3?v=2026-12-08').then((r) => (r.ok ? r.blob() : Promise.reject())).then((blob) => {
    a.src = URL.createObjectURL(blob);
    for (const id of controls) $(id).disabled = false;
  }).catch(failed);
  // The words: one line of the song on each line of song/words.txt; lines that start with # are notes.
  fetch('song/words.txt?v=2026-12-08b').then((r) => (r.ok ? r.text() : Promise.reject())).then((text) => {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => !l.startsWith('#'));
    while (lines.length && !lines[0]) lines.shift();
    while (lines.length && !lines[lines.length - 1]) lines.pop();
    const box = $('#songLines');
    box.textContent = '';
    for (const l of lines) {
      const el = document.createElement('div');
      if (l) el.textContent = l; else el.className = 'gap';
      box.appendChild(el);
    }
    song.words = lines;
    fitWords();
  }).catch(() => songNote('The words could not be loaded.'));
}
/* The words are as big as the panel allows. */
function fitWords() {
  const box = $('#songWords'), lines = $('#songLines');
  if (!song.on || !lines.children.length) return;
  const W = box.clientWidth * 0.97, H = box.clientHeight * 0.97;
  let size = Math.min(220, H / (lines.children.length * 1.3));
  lines.style.fontSize = size + 'px';
  for (let i = 0; i < 60 && (lines.offsetWidth > W || lines.offsetHeight > H); i++) {
    size *= 0.95;
    lines.style.fontSize = size + 'px';
  }
}
function setSong(on) {
  song.on = on;
  store.set('song', on ? 'on' : 'off');
  field = on ? FIELD_HALF : FIELD_FULL;
  document.body.classList.toggle('song', on);
  $('#songPanel').hidden = !on;
  $('#songBtn').textContent = on ? 'Song: On' : 'Song: Off';
  $('#songBtn').setAttribute('aria-pressed', on ? 'true' : 'false');
  if (on) initSong();
  else if (song.audio) song.audio.pause();
  resize();
  fitWords();
}
$('#songBtn').addEventListener('click', () => { setSong(!song.on); ac(); sfx.blip(); });
$('#songPlay').addEventListener('click', () => {
  const a = song.audio;
  if (!a) return;
  if (a.paused || a.ended) a.play().catch(() => {}); else a.pause();
});
$('#songRestart').addEventListener('click', () => {
  const a = song.audio;
  if (!a) return;
  a.currentTime = 0;
  a.play().catch(() => {});
});
/* Not in song mode: the round button beside the stars. It plays the song once, always from the start;
   while the song plays it is a stop button (never a pause), so the next press starts over. */
$('#quickSong').addEventListener('click', () => {
  const a = song.audio;
  if (!a) return;
  const playing = !a.paused && !a.ended;
  a.pause();
  a.currentTime = 0;
  if (!playing) a.play().catch(() => {});
});
$('#songSeek').addEventListener('input', (e) => {
  const a = song.audio;
  if (a && isFinite(a.duration)) a.currentTime = (e.target.value / 1000) * a.duration;
});

function openPicker() { $('#picker').hidden = false; $('#banner').hidden = true; }
function closePicker() { $('#picker').hidden = true; }

function makeThumbs() {
  const W = 320, H = 260, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'), ts = new THREE.Scene(), tc = new THREE.PerspectiveCamera(30, W / H, 0.1, 100);
  ts.add(new THREE.HemisphereLight(0xffffff, 0xb9c4e6, 1.5));
  const dl = new THREE.DirectionalLight(0xffffff, 1.9);
  dl.position.set(3, 6, 8);
  ts.add(dl);
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.setClearColor(0x000000, 0);
  const out = {};
  for (const key of Object.keys(SHAPES)) {
    const b = buildShape(key);
    b.fillHolders.forEach((h) => h.traverse((o) => { o.userData.sharedGeo = true; }));
    b.group.rotation.y = b.restYaw;
    ts.add(b.group);
    b.group.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(b.group), c = bb.getCenter(new V3()), r = bb.getSize(new V3()).length() / 2;
    tc.position.set(c.x, c.y + 0.4, c.z + (r / Math.sin(15 * Math.PI / 180)) * 0.8);
    tc.lookAt(c);
    renderer.render(ts, tc);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(renderer.domElement, 0, 0, W, H);
    out[key] = cv.toDataURL('image/png');
    disposeTree(b.group);
  }
  return out;
}

function buildPicker() {
  const thumbs = makeThumbs(), cards = $('#cards');
  for (const key of Object.keys(SHAPES)) {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'card';
    btn.innerHTML = `<img alt="" src="${thumbs[key]}"><span>${SHAPES[key].name}</span>`;
    btn.addEventListener('click', () => choose(key));
    cards.appendChild(btn);
  }
  const sur = document.createElement('button');
  sur.type = 'button'; sur.className = 'card surprise';
  sur.innerHTML = '<b aria-hidden="true">?</b><span>Surprise me</span>';
  sur.addEventListener('click', () => choose('surprise'));
  cards.appendChild(sur);
}
function choose(key) {
  ac();
  sfx.blip();
  closePicker();
  newPinata(key);
}

$('#gearBtn').addEventListener('click', () => setSettings($('#settings').hidden));
$('#hitsLess').addEventListener('click', () => { setHits(hitsNeeded - 1); ac(); sfx.blip(); });
$('#hitsMore').addEventListener('click', () => { setHits(hitsNeeded + 1); ac(); sfx.blip(); });
// A touch anywhere else closes the settings.
document.addEventListener('pointerdown', (e) => {
  if (!$('#settings').hidden && !e.target.closest('#settings, #gearBtn')) setSettings(false);
}, true);
$('#newBtn').addEventListener('click', openPicker);
$('#againBtn').addEventListener('click', openPicker);
$('#pickerClose').addEventListener('click', closePicker);
$('#modeBtn').addEventListener('click', () => { const keys = Object.keys(MODES); setMode(keys[(keys.indexOf(mode) + 1) % keys.length]); ac(); sfx.blip(); });
$('#soundBtn').addEventListener('click', () => { setSound(!audio.on); ac(); sfx.blip(); });
if (!document.documentElement.requestFullscreen) $('#fullBtn').hidden = true;
$('#fullBtn').addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen().catch(() => {});
});
document.addEventListener('fullscreenchange', () => { $('#fullBtn').textContent = document.fullscreenElement ? 'Leave full screen' : 'Full screen'; });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!$('#settings').hidden) setSettings(false);
  else if (!$('#picker').hidden && pin.group) closePicker();
});

/* ---------- size and speed ---------- */
function resize() {
  const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // Keep the whole frame in view on narrow screens by stepping back.
  const half = Math.tan((FOV / 2) * Math.PI / 180) * 17.5 * camera.aspect, need = field.need;
  camBase.set(0, 4.7, half < need ? (17.5 * need) / half : 17.5);
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', () => { resize(); fitWords(); });

let slowFrames = 0, avgF = 16, quality = 2;
function watchSpeed(ms) {
  avgF += (ms - avgF) * 0.05;
  slowFrames = avgF > 36 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
  if (slowFrames > 90 && quality > 0) {
    quality--; slowFrames = 0; avgF = 20;
    if (quality === 1) { pixelRatio = 1; resize(); }
    else { renderer.shadowMap.enabled = false; sun.castShadow = false; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); }
  }
}

/* ---------- the loop ---------- */
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const real = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (document.visibilityState === 'visible') watchSpeed(real * 1000);
  work(real);
}
function work(real) {
  if (slowT > 0) { slowT -= real; timeScale = 0.22; } else timeScale += (1 - timeScale) * Math.min(1, real * 6);
  const dt = real * timeScale;
  clock += dt;

  const sub = dt / 3;
  for (let i = 0; i < 3; i++) stepPinata(sub);
  placePinata(dt);
  updateRope(pin.rest);
  stepDebris(dt);
  stepSpill(dt);
  stepCandy(dt);
  stepConfetti(dt);
  stepStreamers(Math.max(dt, 0.004));
  stepSticks(real);

  for (const b of world.balloons) {
    const sway = Math.sin(clock * 0.9 + b.ph) * 0.18;
    b.mesh.position.x = b.x + sway;
    b.line.geometry.attributes.position.setX(1, b.x + sway);
    b.line.geometry.attributes.position.needsUpdate = true;
  }
  for (const f of world.flags) f.mesh.rotation.x = Math.sin(clock * 1.6 + f.ph) * 0.22;
  for (const c of world.clouds) { c.position.x += real * 0.35; if (c.position.x > 75) c.position.x = -75; }

  shake = Math.max(0, shake - real * 1.6);
  camera.position.set(camBase.x + pin.pos.x * 0.03 + rand(-1, 1) * shake * 0.35, camBase.y + rand(-1, 1) * shake * 0.35, camBase.z);
  camera.lookAt(pin.pos.x * 0.03, 4.55, 0);
  renderer.render(scene, camera);
}

setMode(mode);
setHits(parseInt(store.get('hits', '8'), 10));
setSound(audio.on);
buildPicker();
setSong(store.get('song', 'off') === 'on');
initSong();                              // the recording is also needed by the song button beside the stars
newPinata(store.get('shape', 'star'));
openPicker();
requestAnimationFrame(frame);

// For checking the app from the console.
window.pinata = {
  get state() { return state; },
  get hits() { return pin.hits; },
  get hitsNeeded() { return hitsNeeded; },
  screenPos() {
    const b = pin.build;
    if (!b) return null;
    const p = pin.group.localToWorld(b.centre.clone()).project(camera), r = canvas.getBoundingClientRect();
    return { x: r.left + (p.x * 0.5 + 0.5) * r.width, y: r.top + (-p.y * 0.5 + 0.5) * r.height };
  },
  counts() { return { chunks: pin.build ? pin.build.chunks.length : 0, parts: pin.build ? pin.build.parts.length : 0, debris: debris.length, candy: candies.length, confetti: confetti.n }; },
  newPinata,
  get song() { return song.audio; },
  quality() { return { quality, pixelRatio, calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; },
  bench(n = 30) {
    const gl = renderer.getContext(), px = new Uint8Array(4), t0 = performance.now();
    for (let i = 0; i < n; i++) { work(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }
    return (performance.now() - t0) / n;
  }
};
