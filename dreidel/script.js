// Dreidel: everyone puts a chocolate coin in the bowl, then takes turns spinning.
//   נ Nun = nothing · ג Gimel = take the pot · ה Hei = take half · ש Shin = put one in
// The table, bowl, coins and dreidel are 3D (three.js); the people are drawn busts behind the table.
import * as THREE from './lib/three.module.min.js';
import { CAST, drawPerson } from './characters.js?v=2026-12-14';

const $ = (s) => document.querySelector(s);
const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const mod = (a, n) => ((a % n) + n) % n;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const LETTERS = [
  { k: 'nun',   he: 'נ', la: 'Nun',   color: '#2f6fdb', does: 'Nothing happens.' },
  { k: 'gimel', he: 'ג', la: 'Gimel', color: '#27a567', does: 'Take the whole pot!' },
  { k: 'hei',   he: 'ה', la: 'Hei',   color: '#f09a1a', does: 'Take half the pot.' },
  { k: 'shin',  he: 'ש', la: 'Shin',  color: '#d8456b', does: 'Put one coin in.' },
];
const LETTER = Object.fromEntries(LETTERS.map(l => [l.k, l]));

/* ------------------------------------------------------------------ saved choices */
const store = {
  get(k, d) { try { const v = localStorage.getItem('dreidel.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('dreidel.' + k, JSON.stringify(v)); } catch (e) {} },
};
const setup = Object.assign({ seats: {}, names: {}, coins: 10, rounds: 5, rules: 'traditional' }, store.get('setup', {}));
if (setup.names && /^(mrs|ms)\.?\s+cortez$/i.test((setup.names.grandma || '').trim())) delete setup.names.grandma;   // the old spelling, saved before 2026-12-14: now Ms. Cortes

/* ------------------------------------------------------------------ sound (all made here, no files) */
const sfx = (() => {
  let ctx = null, on = store.get('sound', true), spin = null, lastClink = 0;
  function ac() {
    if (!on) return null;
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, t0, dur, type = 'triangle', vol = 0.16, slideTo) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function noiseBuffer(c) {
    const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  return {
    get on() { return on; },
    toggle() { on = !on; store.set('sound', on); if (!on) this.spinStop(); return on; },
    wake() { ac(); },
    clink() {
      const now = performance.now(); if (now - lastClink < 45) return; lastClink = now;
      const f = 2300 + Math.random() * 500;
      tone(f, 0, 0.16, 'triangle', 0.1); tone(f * 1.52, 0, 0.11, 'sine', 0.06);
    },
    spinStart() {
      const c = ac(); if (!c) return; this.spinStop();
      const src = c.createBufferSource(); src.buffer = noiseBuffer(c); src.loop = true;
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2.2; bp.frequency.value = 1500;
      const g = c.createGain(); g.gain.value = 0.0001;
      const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 22; lg.gain.value = 0.03;
      lfo.connect(lg).connect(g.gain);
      src.connect(bp).connect(g).connect(c.destination); src.start(); lfo.start();
      spin = { src, bp, g, lfo };
    },
    spinLevel(u) {            // 1 = fast, 0 = nearly stopped
      if (!spin || !ctx) return;
      const t = ctx.currentTime;
      spin.bp.frequency.setTargetAtTime(500 + 1500 * u, t, 0.05);
      spin.g.gain.setTargetAtTime(0.03 + 0.07 * u, t, 0.05);
      spin.lfo.frequency.setTargetAtTime(6 + 20 * u, t, 0.05);
    },
    spinStop() {
      if (!spin || !ctx) { spin = null; return; }
      const s = spin; spin = null;
      s.g.gain.cancelScheduledValues(ctx.currentTime); s.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04);
      setTimeout(() => { try { s.src.stop(); s.lfo.stop(); } catch (e) {} }, 300);
    },
    thud() { tone(150, 0, 0.16, 'sine', 0.3, 55); tone(900, 0, 0.04, 'square', 0.04); },
    tune(k) {
      const N = { nun: [[392, 0, .18], [392, .2, .26]], gimel: [[523, 0, .13], [659, .13, .13], [784, .26, .13], [1047, .39, .4]],
        hei: [[523, .0, .15], [659, .16, .3]], shin: [[392, 0, .18], [311, .2, .34]],
        out: [[330, 0, .2], [262, .22, .2], [196, .44, .45]],
        win: [[523, 0, .14], [523, .15, .14], [523, .3, .14], [659, .45, .3], [587, .78, .14], [659, .93, .14], [784, 1.08, .6]] }[k] || [];
      for (const [f, t, d] of N) tone(f, t, d, 'triangle', 0.17);
    },
  };
})();

/* ------------------------------------------------------------------ the 3D table */
const stage = $('#stage'), canvas = $('#gl');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
catch (e) { $('#nogl').hidden = false; throw e; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 2, 0.5, 90);
const FAR_Z = -3.5;             // the far edge of the table, where the people sit
const CAM_H = 8, PITCH = 38 * Math.PI / 180;
const EDGE = 0.4;               // the far edge sits 40 % down the stage (style.css: #people height)
let W = 1, H = 1;

scene.add(new THREE.HemisphereLight(0xffffff, 0x7d86b8, 1.5));
const sun = new THREE.DirectionalLight(0xfff0d8, 2.1);
sun.position.set(5, 13, 7); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 9, bottom: -9, near: 1, far: 40 });
sun.shadow.bias = -0.0005; sun.shadow.radius = 4;
scene.add(sun); sun.target.position.set(0, 0, 0); scene.add(sun.target);

function canvasTex(size, draw, repeat) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

// The tablecloth
{
  const cloth = canvasTex(256, (g, s) => {
    g.fillStyle = '#2452b8'; g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = 3;
    for (let i = -s; i < s * 2; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + s, s); g.stroke(); g.beginPath(); g.moveTo(i + s, 0); g.lineTo(i, s); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.22)';
    for (let y = 0; y < s; y += 64) for (let x = 0; x < s; x += 64) { g.beginPath(); g.arc(x + 32, y, 4, 0, TAU); g.arc(x, y + 32, 4, 0, TAU); g.fill(); }
  }, [26, 13]);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(64, 32), new THREE.MeshStandardMaterial({ map: cloth, roughness: 0.95 }));
  table.rotation.x = -Math.PI / 2; table.position.set(0, 0, FAR_Z + 16); table.receiveShadow = true;
  scene.add(table);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(64, 0.1, 0.22), new THREE.MeshStandardMaterial({ color: 0xfdf6e3, roughness: 0.8 }));
  trim.position.set(0, 0.0, FAR_Z + 0.11); scene.add(trim);
  const trim2 = new THREE.Mesh(new THREE.BoxGeometry(64, 0.1, 0.07), new THREE.MeshStandardMaterial({ color: 0xffcf3f, roughness: 0.6 }));
  trim2.position.set(0, 0.005, FAR_Z + 0.3); scene.add(trim2);
}

// The bowl
const BOWL = new THREE.Vector3(-3.0, 0, -0.3);
{
  const P = [[0.001, 0], [0.62, 0], [1.0, 0.16], [1.25, 0.56], [1.28, 0.62], [1.2, 0.61], [0.97, 0.25], [0.6, 0.1], [0.001, 0.1]].map(([x, y]) => new THREE.Vector2(x, y));
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(P, 48), new THREE.MeshStandardMaterial({ color: 0xfbf3e2, roughness: 0.35, side: THREE.DoubleSide }));
  bowl.position.copy(BOWL); bowl.castShadow = true; bowl.receiveShadow = true; scene.add(bowl);
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.265, 0.035, 10, 60), new THREE.MeshStandardMaterial({ color: 0x2f6fdb, roughness: 0.4 }));
  band.rotation.x = Math.PI / 2; band.position.set(BOWL.x, 0.62, BOWL.z); scene.add(band);
}

// Chocolate coins
const COIN_R = 0.27, COIN_T = 0.058;
const coinGeo = new THREE.CylinderGeometry(COIN_R, COIN_R, COIN_T, 28);
const coinFace = canvasTex(256, (g, s) => {
  const r = s / 2, grd = g.createRadialGradient(r * 0.8, r * 0.7, r * 0.1, r, r, r);
  grd.addColorStop(0, '#fff3a6'); grd.addColorStop(0.55, '#f6c42c'); grd.addColorStop(1, '#d99a12');
  g.fillStyle = grd; g.fillRect(0, 0, s, s);
  g.strokeStyle = '#b97f0c'; g.lineWidth = 3;
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; g.beginPath(); g.moveTo(r + Math.cos(a) * r * 0.86, r + Math.sin(a) * r * 0.86); g.lineTo(r + Math.cos(a) * r, r + Math.sin(a) * r); g.stroke(); }
  g.lineWidth = 5; g.beginPath(); g.arc(r, r, r * 0.84, 0, TAU); g.stroke();
  // a little menorah pressed into the foil
  const men = (dx, dy, col) => {
    g.strokeStyle = col; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(r + dx, r - 44 + dy); g.lineTo(r + dx, r + 50 + dy); g.moveTo(r - 26 + dx, r + 50 + dy); g.lineTo(r + 26 + dx, r + 50 + dy); g.stroke();
    for (const w of [22, 44, 66]) { g.beginPath(); g.moveTo(r - w + dx, r - 36 + dy); g.quadraticCurveTo(r - w + dx, r - 36 + w * 0.9 + dy, r + dx, r - 36 + w * 0.9 + dy); g.quadraticCurveTo(r + w + dx, r - 36 + w * 0.9 + dy, r + w + dx, r - 36 + dy); g.stroke(); }
  };
  men(2, 2, '#fff6bd'); men(0, 0, '#b97f0c');
});
const coinMats = [
  new THREE.MeshPhongMaterial({ color: 0xe0a61a, specular: 0xfff2b0, shininess: 60 }),
  new THREE.MeshPhongMaterial({ map: coinFace, specular: 0x8a6a10, shininess: 70 }),
  new THREE.MeshPhongMaterial({ map: coinFace, specular: 0x8a6a10, shininess: 70 }),
];
function newCoin() {
  const m = new THREE.Mesh(coinGeo, coinMats); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
}

// The dreidel. Its own origin is the tip; +y runs up the handle.
const TIP_H = 0.75, BODY_H = 1.05, HANDLE_H = 0.85, HANDLE_R = 0.11, DS = 1.35;
const PSI = { nun: 0, gimel: -Math.PI / 2, hei: Math.PI, shin: Math.PI / 2 };   // the turn that brings a letter's face up when it lies down
const dreidel = new THREE.Group();
{
  const FONT_HE = '"Times New Roman", "Noto Serif Hebrew", "Arial Hebrew", "David", serif';
  const FONT_LA = 'ui-rounded, "Arial Rounded MT Bold", "Nunito", "Trebuchet MS", system-ui, sans-serif';
  const faceMat = (L) => new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvasTex(512, (g, s) => {
    g.fillStyle = '#f3d79a'; g.fillRect(0, 0, s, s);
    g.fillStyle = L.color; g.beginPath(); g.roundRect(26, 26, s - 52, s - 52, 44); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 8; g.beginPath(); g.roundRect(44, 44, s - 88, s - 88, 30); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = `bold 300px ${FONT_HE}`;
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillText(L.he, s / 2 + 7, 318);
    g.fillStyle = '#fff'; g.fillText(L.he, s / 2, 310);
    g.font = `800 92px ${FONT_LA}`;
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillText(L.la, s / 2 + 4, 444);
    g.fillStyle = '#fff'; g.fillText(L.la, s / 2, 440);
  }) });
  const wood = new THREE.MeshStandardMaterial({ color: 0xf3d79a, roughness: 0.6 });
  const woodFlat = new THREE.MeshStandardMaterial({ color: 0xe9c47c, roughness: 0.6, flatShading: true });
  const blue = new THREE.MeshStandardMaterial({ color: 0x2452b8, roughness: 0.45 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1, BODY_H, 1),
    [faceMat(LETTER.gimel), faceMat(LETTER.shin), wood, wood, faceMat(LETTER.nun), faceMat(LETTER.hei)]);
  body.position.y = TIP_H + BODY_H / 2;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2, TIP_H, 4), woodFlat);
  tip.rotation.set(Math.PI, Math.PI / 4, 0); tip.position.y = TIP_H / 2;
  const point = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), blue); point.position.y = 0.05;
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(HANDLE_R, HANDLE_R * 1.25, HANDLE_H, 18), blue);
  handle.position.y = TIP_H + BODY_H + HANDLE_H / 2;
  const knob = new THREE.Mesh(new THREE.SphereGeometry(HANDLE_R * 1.5, 16, 12), blue); knob.position.y = TIP_H + BODY_H + HANDLE_H;
  for (const m of [body, tip, point, handle, knob]) { m.castShadow = true; dreidel.add(m); }
  dreidel.scale.setScalar(DS); scene.add(dreidel);
}
const HULL = [];                // the points that can touch the table
{
  HULL.push(new THREE.Vector3(0, 0, 0));
  for (const y of [TIP_H, TIP_H + BODY_H]) for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) HULL.push(new THREE.Vector3(x, y, z));
  const top = TIP_H + BODY_H + HANDLE_H + HANDLE_R * 0.5, r = HANDLE_R * 1.5;
  HULL.push(new THREE.Vector3(r, top, 0), new THREE.Vector3(-r, top, 0), new THREE.Vector3(0, top, r), new THREE.Vector3(0, top, -r));
  for (const p of HULL) p.multiplyScalar(DS);
}
const SPIN = { x: 1.7, z: 1.3 };  // where the dreidel spins
const D = { mode: 'rest', phi: 0.2, theta: Math.PI / 2, psi: 0, psiT: 0, x: SPIN.x, z: SPIN.z + 0.9, lift: 0, t: 0, invite: false };
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0);
const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), qC = new THREE.Quaternion(), tmpV = new THREE.Vector3();

function poseDreidel() {
  qA.setFromAxisAngle(AY, D.phi); qB.setFromAxisAngle(AX, -D.theta); qC.setFromAxisAngle(AY, D.psi);
  dreidel.quaternion.copy(qA).multiply(qB).multiply(qC);
  let minY = Infinity;
  for (const p of HULL) { tmpV.copy(p).applyQuaternion(dreidel.quaternion); if (tmpV.y < minY) minY = tmpV.y; }
  dreidel.position.set(D.x, -minY + D.lift, D.z);
}

function spinDreidel(key) {
  return new Promise(res => {
    Object.assign(D, { mode: 'lift', t: 0, result: key, resolve: res, invite: false, thudded: false,
      from: { theta: D.theta, x: D.x, z: D.z }, cx: SPIN.x + rand(-0.45, 0.45), cz: SPIN.z + rand(-0.3, 0.2),
      T: rand(1.8, 2.4), w0: rand(30, 38) });
    sfx.spinStart();
  });
}

function stepDreidel(dt, now) {
  D.t += dt;
  if (D.mode === 'lift') {
    const u = Math.min(1, D.t / 0.36), e = u * u * (3 - 2 * u);
    D.theta = lerp(D.from.theta, 0.05, e);
    D.lift = 1.0 * 4 * u * (1 - u);
    D.x = lerp(D.from.x, D.cx, e); D.z = lerp(D.from.z, D.cz, e);
    D.psi += D.w0 * e * dt;
    if (u >= 1) { D.mode = 'spin'; D.t = 0; D.lift = 0; }
  } else if (D.mode === 'spin') {
    const u = Math.min(1, D.t / D.T);
    const w = D.w0 * Math.exp(-1.9 * u);
    D.psi += w * dt;
    D.phi += (1.2 + 4.6 * u * u) * dt;
    D.theta = 0.05 + 0.34 * u * u * u;
    D.x = D.cx + 0.3 * u * Math.sin(D.phi * 0.7); D.z = D.cz + 0.2 * u * Math.cos(D.phi * 0.7);
    sfx.spinLevel(w / D.w0);
    if (u >= 1) {
      const m = mod(D.phi, TAU);            // fall when it leans away from us, so the letter lands the right way up
      if ((m > TAU - 0.8 && m < TAU - 0.3) || D.t > D.T + 1.7) {
        let dpsi = mod(PSI[D.result] - D.psi, TAU); if (dpsi < 0.9) dpsi += TAU;
        let dphi = mod(rand(-0.12, 0.22) - D.phi, TAU); if (dphi > Math.PI) dphi -= TAU;
        D.f = { theta: D.theta, psi: D.psi, phi: D.phi, dpsi, dphi };
        D.mode = 'fall'; D.t = 0; sfx.spinStop();
      }
    }
  } else if (D.mode === 'fall') {
    const u = Math.min(1, D.t / 0.6), f = D.f, e = 1 - (1 - u) * (1 - u);
    if (u < 0.7) { const k = u / 0.7; D.theta = lerp(f.theta, Math.PI / 2, k * k); }
    else { const k = (u - 0.7) / 0.3; D.theta = Math.PI / 2 - 0.12 * Math.sin(Math.PI * k); if (!D.thudded) { D.thudded = true; sfx.thud(); } }
    D.psi = f.psi + f.dpsi * e; D.phi = f.phi + f.dphi * e;
    if (u >= 1) { D.mode = 'settle'; D.t = 0; D.theta = Math.PI / 2; D.psiT = f.psi + f.dpsi; }
  } else if (D.mode === 'settle') {
    D.psi = D.psiT + 0.15 * Math.sin(D.t * 20) * Math.exp(-D.t * 7);
    if (D.t > 0.5) { D.psi = D.psiT; D.mode = 'rest'; D.t = 0; const r = D.resolve; D.resolve = null; if (r) r(); }
  } else {                                   // resting: a little hop now and then says "tap me"
    const c = (now / 1000) % 2.2;
    const k = D.invite && c < 0.5 ? Math.sin(c / 0.5 * Math.PI) : 0;
    D.lift = 0.25 * k; D.psi = D.psiT + 0.12 * k * Math.sin(c / 0.5 * TAU);
  }
  poseDreidel();
}

/* ------------------------------------------------------------------ coins: piles, the pot, flights */
class Pile {
  constructor(slot, onShown) { this.coins = []; this.slot = slot; this.shown = 0; this.onShown = onShown || (() => {}); }
  settle() { this.coins.forEach((m, k) => { if (!m.userData.flying) place(m, this.slot(k)); }); }
}
function place(m, s) { m.position.set(s.x, s.y, s.z); m.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0); }

const pot = new Pile((k) => {
  const a = k * 2.39996, r = 0.6 * Math.sqrt((((k * 7) % 10) + 0.5) / 10);
  return { x: BOWL.x + Math.cos(a) * r, y: 0.14 + k * 0.021 + r * 0.14, z: BOWL.z + Math.sin(a) * r,
    rx: (hash(k) - 0.5) * 0.5, ry: hash(k + 50) * TAU, rz: (hash(k + 90) - 0.5) * 0.5 };
}, () => showPot());

function pileSlot(p, k) {       // stacks of five, three across, rows coming toward us
  const s = Math.floor(k / 5), lvl = k % 5, col = s % 3, row = Math.floor(s / 3);
  return { x: p.pileX + (col - 1) * 0.59 + (hash(k * 3 + p.seat) - 0.5) * 0.05, y: COIN_T / 2 + 0.004 + lvl * (COIN_T + 0.002),
    z: PILE_Z + row * 0.6 + (hash(k * 5 + p.seat) - 0.5) * 0.05, ry: hash(k + p.seat * 7) * TAU };
}
const PILE_Z = FAR_Z + 0.75;

const flights = [];
function moveCoins(src, dst, n) {
  n = Math.min(n, src.coins.length);
  if (n <= 0) return Promise.resolve();
  const gap = Math.min(80, 900 / n), t0 = performance.now();
  return new Promise(res => {
    let landed = 0;
    for (let i = 0; i < n; i++) {
      const mesh = src.coins.pop(), k = dst.coins.length;
      dst.coins.push(mesh); mesh.userData.flying = true;
      flights.push({ mesh, k, dst, src, start: t0 + i * gap, dur: 520, from: null, started: false,
        done() { dst.shown++; dst.onShown(); sfx.clink(); if (++landed === n) res(); } });
    }
  });
}
function stepFlights(now) {
  for (let i = flights.length - 1; i >= 0; i--) {
    const f = flights[i];
    if (now < f.start) continue;
    if (!f.started) { f.started = true; f.from = f.mesh.position.clone(); f.src.shown--; f.src.onShown(); }
    const u = Math.min(1, (now - f.start) / f.dur), e = u * u * (3 - 2 * u), to = f.dst.slot(f.k);
    f.mesh.position.set(lerp(f.from.x, to.x, e), lerp(f.from.y, to.y, e) + 1.7 * 4 * u * (1 - u), lerp(f.from.z, to.z, e));
    f.mesh.rotation.set((to.rx || 0) + (1 - e) * TAU, to.ry || 0, to.rz || 0);
    if (u >= 1) { f.mesh.userData.flying = false; place(f.mesh, to); flights.splice(i, 1); f.done(); }
  }
}

/* ------------------------------------------------------------------ the game */
const G = { id: 0, players: [], turn: 0, round: 1, rounds: 5, high: false, phase: 'setup' };   // high = High Stakes: everyone antes after every turn
const alive = () => G.players.filter(p => !p.out);

function say(...parts) {         // strings, or [name] for a bold name
  const el = $('#say'); el.textContent = '';
  for (const p of parts) {
    if (Array.isArray(p)) { const b = document.createElement('b'); b.textContent = p[0]; el.append(b); } else el.append(p);
  }
}
function mood(p, m, ms) {
  clearTimeout(p.moodT); p.bust.dataset.mood = m;
  if (ms) p.moodT = setTimeout(() => { p.bust.dataset.mood = p.out ? 'sad' : 'smile'; }, ms);
}
function floatOn(p, text, cls) {
  const f = document.createElement('span'); f.className = 'float ' + cls; f.textContent = text;
  p.chip.append(f); setTimeout(() => f.remove(), 1600);
}
function showChip(p) {
  p.chip.querySelector('b').textContent = p.pile.shown;
  p.chip.classList.remove('bump'); void p.chip.offsetWidth; p.chip.classList.add('bump');
}
function showPot() {
  $('#potCount').textContent = pot.shown;
  const l = $('#potLabel'); l.classList.remove('bump'); void l.offsetWidth; l.classList.add('bump');
}
function showRound() {
  $('#roundNow').textContent = G.round;
  $('#roundOf').textContent = G.rounds ? 'of ' + G.rounds : '';
}
function markTurn() {
  G.players.forEach((p, i) => {
    const now = i === G.turn && (G.phase === 'ready' || G.phase === 'spin' || G.phase === 'result');
    p.chip.classList.toggle('now', now); p.el.classList.toggle('now', now && G.phase === 'ready');
    p.chip.classList.toggle('out', p.out); p.el.classList.toggle('out', p.out);
  });
}

function buildTable() {
  // clear the last game
  for (const m of [...pot.coins, ...G.players.flatMap(p => p.pile.coins)]) scene.remove(m);
  flights.length = 0; pot.coins = []; pot.shown = 0;
  const people = $('#people'), board = $('#scoreboard');
  people.textContent = ''; board.textContent = '';
  const cast = CAST.filter(c => setup.seats[c.id] !== false);
  G.players = cast.map((c, i) => {
    const name = (setup.names[c.id] || '').trim() || c.name;
    const el = document.createElement('div'); el.className = 'person' + (c.old ? ' adult' : ''); el.innerHTML = drawPerson(c);
    el.style.setProperty('--blink', (-hash(i + 3) * 4.6).toFixed(2) + 's');
    people.append(el);
    const chip = document.createElement('div'); chip.className = 'chip'; chip.setAttribute('role', 'listitem');
    const nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = name;
    const ct = document.createElement('span'); ct.className = 'ct'; ct.innerHTML = '<i class="coin"></i><b>0</b>';
    chip.append(nm, ct); board.append(chip);
    const p = { c, name, seat: i, coins: setup.coins, out: false, el, chip, bust: el.querySelector('.bust'), pileX: 0 };
    p.pile = new Pile((k) => pileSlot(p, k), () => showChip(p));
    for (let k = 0; k < setup.coins; k++) p.pile.coins.push(newCoin());
    p.pile.shown = setup.coins;
    chip.querySelector('b').textContent = setup.coins;
    chip.setAttribute('aria-label', name);
    return p;
  });
  $('#potCount').textContent = 0; $('#potLabel').hidden = false;
  layout();
}

async function startGame() {
  const my = ++G.id;
  Object.assign(G, { turn: 0, round: 1, rounds: setup.rounds, high: setup.rules === 'high', phase: 'ante' });
  $('#modeTag').hidden = !G.high;
  $('#setup').hidden = true; $('#over').hidden = true; $('#result').hidden = true; $('#confetti').textContent = '';
  $('#spinBtn').disabled = true;
  buildTable(); showRound(); markTurn();
  Object.assign(D, { mode: 'rest', theta: Math.PI / 2, phi: 0.2, psi: 0, psiT: 0, x: SPIN.x, z: SPIN.z + 0.9, lift: 0, invite: false, resolve: null });
  sfx.spinStop();
  await sleep(500); if (my !== G.id) return;
  await ante(my); if (my !== G.id) return;
  beginTurn(0);
}

// Everyone still in puts one coin in. Returns the players who had none and are out.
async function ante(my, again) {
  G.phase = 'ante'; markTurn();
  const moves = [], gone = [];
  if (alive().every(p => p.coins <= 0)) {        // nobody can pay: nobody is put out, they spin on for the pot
    say('Nobody has a coin to put in. Keep spinning!');
    await sleep(1400); return gone;
  }
  say(again ? 'Everyone puts one more coin in the pot.' : 'Everyone puts one coin in the pot.');
  for (const p of alive()) {
    if (p.coins <= 0) { knockOut(p); gone.push(p); continue; }
    p.coins--; moves.push(moveCoins(p.pile, pot, 1));
    await sleep(110); if (my !== G.id) return;
  }
  await Promise.all(moves);
  await sleep(450);
  return gone;
}

function knockOut(p) {
  p.out = true; mood(p, 'sad'); markTurn();
}

function beginTurn(i) {
  G.turn = i; G.phase = 'ready'; markTurn(); showRound();
  const p = G.players[i];
  say([p.name], ', it is your turn. Tap the dreidel to spin it!');
  $('#spinBtn').disabled = false; D.invite = true;
  $('#result').hidden = true;
  document.querySelectorAll('#legend .row').forEach(r => r.classList.remove('hit'));
}

async function takeTurn(forced) {
  if (G.phase !== 'ready') return;
  const my = G.id, p = G.players[G.turn];
  G.phase = 'spin'; markTurn(); sfx.wake();
  $('#spinBtn').disabled = true;
  say([p.name], ' spins the dreidel…');
  for (const q of alive()) mood(q, 'ooh');
  const L = LETTER[forced] || LETTERS[Math.floor(Math.random() * 4)];
  await spinDreidel(L.k); if (my !== G.id) return;
  G.phase = 'result';
  for (const q of alive()) mood(q, 'smile');
  showResult(L); sfx.tune(L.k);
  const shownAt = performance.now();

  if (L.k === 'nun') {
    say([p.name], ' spun Nun. Nothing happens.');
  } else if (L.k === 'gimel') {
    const n = pot.coins.length;
    say([p.name], ` spun Gimel and takes the whole pot: ${n} ${n === 1 ? 'coin' : 'coins'}!`);
    mood(p, 'happy', 2600); cheer(p); floatOn(p, '+' + n, 'plus');
    p.coins += n; await moveCoins(pot, p.pile, n);
  } else if (L.k === 'hei') {
    const n = Math.ceil(pot.coins.length / 2);
    say([p.name], ` spun Hei and takes half the pot: ${n} ${n === 1 ? 'coin' : 'coins'}.`);
    mood(p, 'happy', 2200); floatOn(p, '+' + n, 'plus');
    p.coins += n; await moveCoins(pot, p.pile, n);
  } else if (p.coins > 0) {
    say([p.name], ' spun Shin and puts one coin in the pot.');
    mood(p, 'sad', 1800); floatOn(p, '−1', 'minus');
    p.coins--; await moveCoins(p.pile, pot, 1);
  } else {
    say([p.name], ' spun Shin with no coins left, and is out of the game.');
    knockOut(p); sfx.tune('out');
  }
  await sleep(Math.max(700, 2500 - (performance.now() - shownAt)));     // time to read the letter before the next turn
  if (my !== G.id) return;
  advance(my);
}

async function advance(my) {
  if (alive().length <= 1) return endGame(my);
  // the next player still in the game; passing the last seat starts a new round
  let i = G.turn;
  do { i++; if (i >= G.players.length) { i = 0; G.round++; } } while (G.players[i].out);
  if (G.rounds && G.round > G.rounds) { G.round = G.rounds; return endGame(my); }
  showRound();
  // Traditional: everyone puts one in when the pot is empty (or down to one coin). High Stakes: after every turn.
  if (G.high || pot.coins.length <= 1) {
    $('#result').hidden = true;
    const gone = await ante(my, true); if (my !== G.id) return;
    if (gone.length) {
      say(...gone.flatMap((p, k) => [k ? ' and ' : '', [p.name]]), gone.length > 1 ? ' have no coins left and are out.' : ' has no coins left and is out.');
      sfx.tune('out'); await sleep(1900); if (my !== G.id) return;
    }
    if (alive().length <= 1) return endGame(my);
    while (G.players[i].out) { i++; if (i >= G.players.length) { i = 0; G.round++; } }
    if (G.rounds && G.round > G.rounds) { G.round = G.rounds; return endGame(my); }
  }
  beginTurn(i);
}

async function endGame(my) {
  G.phase = 'over'; markTurn(); D.invite = false; $('#spinBtn').disabled = true; $('#result').hidden = true;
  const left = alive();
  if (left.length === 1 && pot.coins.length) {       // the last player at the table takes the pot too
    const p = left[0], n = pot.coins.length;
    say([p.name], ' is the last one with coins and takes the pot.');
    p.coins += n; floatOn(p, '+' + n, 'plus'); await moveCoins(pot, p.pile, n); await sleep(500);
    if (my !== G.id) return;
  }
  const best = Math.max(...G.players.map(p => p.coins));
  const winners = G.players.filter(p => p.coins === best);
  winners.forEach(p => { mood(p, 'happy'); cheer(p); });
  const names = winners.map(p => p.name);
  const title = names.length === 1 ? `${names[0]} wins!` : names.length === 2 ? `${names[0]} and ${names[1]} tie!` : 'It is a tie!';
  say(title + ` ${best} chocolate ${best === 1 ? 'coin' : 'coins'}.`);
  await sleep(900); if (my !== G.id) return;
  $('#overTitle').textContent = title;
  const wEl = $('#winners'); wEl.textContent = '';
  winners.slice(0, 4).forEach(p => { const d = document.createElement('div'); d.innerHTML = drawPerson(p.c); d.firstChild.dataset.mood = 'happy'; wEl.append(d.firstChild); });
  const list = $('#finalList'); list.textContent = '';
  [...G.players].sort((a, b) => b.coins - a.coins).forEach(p => {
    const li = document.createElement('li'); if (p.coins === best) li.className = 'win';
    const n = document.createElement('span'); n.className = 'n'; n.textContent = p.name;
    const c = document.createElement('span'); c.className = 'c'; c.innerHTML = '<i class="coin"></i>'; c.append(String(p.coins));
    li.append(n, c); list.append(li);
  });
  $('#over').hidden = false; sfx.tune('win'); confetti();
}

function cheer(p) { p.el.classList.remove('cheer'); void p.el.offsetWidth; p.el.classList.add('cheer'); setTimeout(() => p.el.classList.remove('cheer'), 2200); }

function showResult(L) {
  const r = $('#result');
  $('#resHe').textContent = L.he; $('#resLa').textContent = L.la; $('#resDo').textContent = L.does;
  r.style.setProperty('--c', L.color);
  r.hidden = true; void r.offsetWidth; r.hidden = false;
  document.querySelectorAll('#legend .row').forEach(x => x.classList.toggle('hit', x.dataset.k === L.k));
}

function confetti() {
  const box = $('#confetti'); box.textContent = '';
  const cols = ['#2f6fdb', '#ffcf3f', '#fff', '#27a567', '#d8456b', '#f09a1a'];
  for (let i = 0; i < 90; i++) {
    const c = document.createElement('i');
    c.style.cssText = `left:${rand(0, 100)}vw;background:${cols[i % cols.length]};animation-duration:${rand(2.2, 4.2)}s;animation-delay:${rand(0, 1.2)}s;--dx:${rand(-12, 12)}vw;--rot:${rand(-900, 900)}deg`;
    box.append(c);
  }
  setTimeout(() => { box.textContent = ''; }, 6000);
}

/* ------------------------------------------------------------------ layout: the 3D view follows the page */
function screenPoint(v) {
  const p = v.clone().project(camera);
  return { x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H };
}
function layout() {
  W = stage.clientWidth || 1; H = stage.clientHeight || 1;
  renderer.setSize(W, H, false);
  const aspect = W / H;
  let half = 18 * Math.PI / 180, camH = CAM_H;
  if (aspect < 1.7) {                                          // narrow screens see just as wide: the camera rises, then widens
    const k = Math.min(1.8, 1.7 / aspect); camH = CAM_H * k;
    half = Math.min(34 * Math.PI / 180, Math.atan(Math.tan(half) * 1.7 / (aspect * k)));
  }
  camera.fov = half * 2 * 180 / Math.PI; camera.aspect = aspect;
  const a = Math.atan((1 - 2 * EDGE) * Math.tan(half));        // the far edge sits EDGE of the way down the stage
  const zc = FAR_Z + camH / Math.tan(PITCH - a);
  camera.position.set(0, camH, zc); camera.lookAt(0, 0, zc - camH / Math.tan(PITCH));
  camera.updateProjectionMatrix(); camera.updateMatrixWorld();

  // people: as big as their seat and the wall allow
  const n = Math.max(1, G.players.length), people = $('#people');
  const colW = people.clientWidth / n;
  const ph = Math.min(colW * 1.22 / 0.8, H * EDGE * 0.8);
  document.documentElement.style.setProperty('--ph', ph.toFixed(1) + 'px');
  // each pile sits on the table right in front of its person
  const sr = stage.getBoundingClientRect();
  const perUnit = screenPoint(new THREE.Vector3(1, 0, PILE_Z)).x - W / 2;
  for (const p of G.players) {
    const r = p.el.getBoundingClientRect();
    p.pileX = (r.left + r.width / 2 - sr.left - W / 2) / perUnit;
    p.pile.settle();
  }
  pot.settle();
  const lp = screenPoint(new THREE.Vector3(BOWL.x - 1.45, 0.3, BOWL.z));      // the pot's count sits just left of the bowl
  const lab = $('#potLabel'); lab.style.left = Math.max(lab.offsetWidth + 6, lp.x) + 'px'; lab.style.top = lp.y + 'px';
}
window.addEventListener('resize', layout);
new ResizeObserver(layout).observe(stage);

/* ------------------------------------------------------------------ the loop */
let lastTick = performance.now();
function tick(now) {
  let dt = Math.min(2, (now - lastTick) / 1000); lastTick = now;
  while (dt > 0) { const h = Math.min(dt, 1 / 50); stepDreidel(h, now); dt -= h; }
  stepFlights(now);
}
function frame(now) { requestAnimationFrame(frame); tick(now); renderer.render(scene, camera); }
requestAnimationFrame(frame);
// If the page is in the background the browser stops drawing; keep the game itself moving.
setInterval(() => { const now = performance.now(); if (now - lastTick > 300) tick(now); }, 250);

/* ------------------------------------------------------------------ controls */
$('#spinBtn').addEventListener('click', () => takeTurn());
canvas.addEventListener('pointerdown', (e) => {
  if (G.phase !== 'ready') return;
  const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const c = screenPoint(tmpV.copy(dreidel.position).add(new THREE.Vector3(0, 0.3, -1.2)));
  const reach = Math.abs(screenPoint(new THREE.Vector3(D.x + 2.6, 0, D.z)).x - screenPoint(new THREE.Vector3(D.x, 0, D.z)).x);
  if (Math.hypot(x - c.x, y - c.y) < reach) takeTurn();
});
window.addEventListener('keydown', (e) => {
  if (e.target.matches('input')) return;
  if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat && $('#title').hidden && $('#setup').hidden && $('#over').hidden) {
    if (document.activeElement && document.activeElement.matches('button')) return;   // the button handles its own press
    e.preventDefault(); takeTurn();
  }
});

$('#soundBtn').setAttribute('aria-pressed', sfx.on);
$('#soundBtn').addEventListener('click', (e) => { e.currentTarget.setAttribute('aria-pressed', sfx.toggle()); });
$('#fullBtn').addEventListener('click', () => {
  const d = document;
  if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  else { const el = d.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen || (() => {})).call(el); }
});
$('#newBtn').addEventListener('click', () => openSetup(true));
$('#againBtn').addEventListener('click', () => { sfx.wake(); startGame(); });
$('#changeBtn').addEventListener('click', () => { $('#over').hidden = true; openSetup(false); });

/* ------------------------------------------------------------------ the title screen */
// Verity's picture and a big dreidel turning on its tip. Start Game leads to the "Who is playing?" sheet.
{
  const verity = CAST.find(c => c.id === 'verity') || CAST[0];
  $('#titleVerity').innerHTML = drawPerson(verity);
  $('#titleVerity .bust').dataset.mood = 'happy';

  const cv = $('#titleGl');
  let r3 = null, raf = 0;
  try { r3 = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) {}
  if (r3) {
    r3.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const sc = new THREE.Scene();
    sc.add(new THREE.HemisphereLight(0xffffff, 0x7d86b8, 1.6));
    const light = new THREE.DirectionalLight(0xfff0d8, 2.2); light.position.set(4, 8, 7); sc.add(light);
    const big = dreidel.clone(); big.scale.setScalar(1); big.position.set(0, 0, 0); sc.add(big);
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    cam.position.set(0, 2.4, 6.1); cam.lookAt(0, 1.42, 0);
    const a = new THREE.Quaternion(), b = new THREE.Quaternion(), c = new THREE.Quaternion();
    let size = 0, t0 = performance.now();
    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      const s = cv.clientWidth; if (s && s !== size) { size = s; r3.setSize(s, s, false); }
      const t = (now - t0) / 1000;
      a.setFromAxisAngle(AY, t * 0.9); b.setFromAxisAngle(AX, -0.2); c.setFromAxisAngle(AY, t * 2.3);
      big.quaternion.copy(a).multiply(b).multiply(c);
      r3.render(sc, cam);
    };
    raf = requestAnimationFrame(draw);
  }
  $('#titleStart').addEventListener('click', () => {
    sfx.wake();
    $('#title').hidden = true; cancelAnimationFrame(raf);
    if (r3) { r3.dispose(); r3.forceContextLoss(); r3 = null; }
    openSetup(false);
  });
  $('#titleStart').focus();
}

/* ------------------------------------------------------------------ the start sheet */
function openSetup(canClose) {
  const sheet = $('#setup .sheet');
  let x = sheet.querySelector('.close');
  if (canClose && G.phase !== 'setup') {
    if (!x) { x = document.createElement('button'); x.className = 'close'; x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Back to the game'); x.addEventListener('click', () => { $('#setup').hidden = true; }); sheet.prepend(x); }
  } else if (x) x.remove();
  $('#setup').hidden = false;
}
function seatedCount() { return CAST.filter(c => setup.seats[c.id] !== false).length; }
function drawSetup() {
  const grid = $('#castGrid'); grid.textContent = '';
  for (const c of CAST) {
    const card = document.createElement('div'); card.className = 'card';
    const seat = document.createElement('button'); seat.type = 'button'; seat.className = 'seat';
    seat.innerHTML = drawPerson(c) + '<span class="tick">✓</span>';
    const input = document.createElement('input'); input.type = 'text'; input.maxLength = 12; input.value = setup.names[c.id] || c.name;
    input.setAttribute('aria-label', 'Name'); input.autocomplete = 'off'; input.spellcheck = false;
    const sync = () => { const on = setup.seats[c.id] !== false; seat.setAttribute('aria-pressed', on); seat.setAttribute('aria-label', (input.value || c.name) + (on ? ': playing' : ': not playing')); };
    seat.addEventListener('click', () => { setup.seats[c.id] = setup.seats[c.id] === false; sync(); saveSetup(); });
    input.addEventListener('input', () => { setup.names[c.id] = input.value; sync(); saveSetup(); });
    input.addEventListener('blur', () => { if (!input.value.trim()) { input.value = c.name; delete setup.names[c.id]; saveSetup(); } });
    sync(); card.append(seat, input); grid.append(card);
  }
  $('#coinsValue').textContent = setup.coins;
  document.querySelectorAll('#roundsPick button').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.r) === setup.rounds));
  showRules();
  checkSetup();
}
function checkSetup() {
  const ok = seatedCount() >= 2;
  $('#startBtn').disabled = !ok; $('#setupNote').textContent = ok ? '' : 'Pick at least two players.';
}
function saveSetup() { store.set('setup', setup); checkSetup(); }
$('#coinsLess').addEventListener('click', () => { setup.coins = Math.max(3, setup.coins - 1); $('#coinsValue').textContent = setup.coins; saveSetup(); });
$('#coinsMore').addEventListener('click', () => { setup.coins = Math.min(20, setup.coins + 1); $('#coinsValue').textContent = setup.coins; saveSetup(); });
$('#roundsPick').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  setup.rounds = Number(b.dataset.r);
  document.querySelectorAll('#roundsPick button').forEach(x => x.setAttribute('aria-pressed', x === b));
  saveSetup();
});
function showRules() {
  document.querySelectorAll('#rulesPick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === setup.rules));
  $('#rulesNote').textContent = setup.rules === 'high'
    ? 'High Stakes: everyone puts a coin in the pot after every turn, so the pot grows fast.'
    : 'Traditional: everyone puts a coin in the pot when it runs out.';
}
$('#rulesPick').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  setup.rules = b.dataset.v; showRules(); saveSetup();
});
$('#startBtn').addEventListener('click', () => { sfx.wake(); startGame(); });

setup.coins = Math.max(3, Math.min(20, Number(setup.coins) || 10));
if (![0, 5].includes(setup.rounds)) setup.rounds = 5;
if (setup.rules !== 'high') setup.rules = 'traditional';
drawSetup(); layout(); poseDreidel();

// For testing from the console.
window.dreidel = { G, D, pot, setup, takeTurn, startGame, screenPoint: () => screenPoint(dreidel.position), faceUp() {
  const up = { nun: new THREE.Vector3(0, 0, 1), gimel: new THREE.Vector3(1, 0, 0), hei: new THREE.Vector3(0, 0, -1), shin: new THREE.Vector3(-1, 0, 0) };
  let best = null, by = -2; for (const k in up) { const y = up[k].applyQuaternion(dreidel.quaternion).y; if (y > by) { by = y; best = k; } } return best; } };
