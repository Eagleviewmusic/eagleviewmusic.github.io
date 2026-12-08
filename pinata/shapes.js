/* Piñata shapes: the tissue-paper fringe, the shells that break into chunks, the decorations.
   Every shape is built in "piñata space": the rope ties on at (0, 0, 0) and the body hangs below it. */
import * as THREE from './lib/three.module.min.js';

const V3 = THREE.Vector3;
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

export const C = {
  pink: '#ff3d8b', rose: '#ff7ab8', red: '#f5333f', orange: '#ff8a1e', yellow: '#ffd426', lime: '#8fdc2a',
  green: '#2fa84f', teal: '#1fc8c0', sky: '#9fe6ff', blue: '#2d8cff', purple: '#9a55ff', white: '#ffffff',
  cream: '#f4ead2', dark: '#39324a'
};
export const BRIGHTS = [C.pink, C.red, C.orange, C.yellow, C.lime, C.teal, C.blue, C.purple];

/* ---------- tissue-paper fringe ---------- */
const ROW_H = 0.2;        // one row of fringe, in world units
const U_PERIOD = 1.7;     // the texture's width, in world units
const texCache = new Map(), matCache = new Map();
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };

function fringeTex(colors) {
  const key = colors.join('|');
  let tex = texCache.get(key);
  if (tex) return tex;
  const S = 512, cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');
  const n = colors.length, rows = n * Math.ceil(6 / n), rh = S / rows;
  let seed = 11 + key.length * 131;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const drawRow = (r, y0) => {
    const [cr, cg, cb] = rgb(colors[((r % n) + n) % n]);
    let x = -6;
    while (x < S) {
      const w = 17 + rnd() * 13, l = 0.86 + rnd() * 0.2, len = rh + 6 + rnd() * 12;
      g.fillStyle = `rgb(${Math.min(255, cr * l) | 0},${Math.min(255, cg * l) | 0},${Math.min(255, cb * l) | 0})`;
      g.fillRect(x, y0, w + 0.6, len);
      g.fillStyle = 'rgba(0,0,0,0.2)';
      g.fillRect(x + w - 1.6, y0 + rh * 0.3, 1.6, len - rh * 0.3);
      g.fillStyle = 'rgba(255,255,255,0.18)';
      g.fillRect(x + 1, y0 + rh * 0.3, 1.6, len - rh * 0.3);
      x += w;
    }
  };
  // Lower rows first: each row's loose tips hang over the row below, and shade it.
  for (let r = rows - 1; r >= -1; r--) {
    const yb = (r + 1) * rh;
    if (r < rows - 1) {
      const gr = g.createLinearGradient(0, yb, 0, yb + rh * 0.6);
      gr.addColorStop(0, 'rgba(0,0,0,0.36)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr;
      g.fillRect(0, yb, S, rh * 0.6);
    }
    drawRow(r, r * rh);
  }
  tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.userData = { vPeriod: rows * ROW_H };
  texCache.set(key, tex);
  return tex;
}
function fringeMat(colors) {
  const key = colors.join('|');
  let m = matCache.get(key);
  if (!m) { m = new THREE.MeshLambertMaterial({ map: fringeTex(colors) }); matCache.set(key, m); }
  return m;
}
export const cardboardMat = new THREE.MeshLambertMaterial({ color: 0xb98d58, side: THREE.BackSide });

/* ---------- geometry helpers ---------- */
const M = (px, py, pz, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  new THREE.Matrix4().compose(new V3(px, py, pz), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz));
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, rs = 16, hs = 1) => new THREE.CylinderGeometry(rt, rb, h, rs, hs);
const cone = (r, h, rs = 14, hs = 1) => new THREE.ConeGeometry(r, h, rs, hs);
const ball = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const torus = (R, r, rs = 8, ts = 18) => new THREE.TorusGeometry(R, r, rs, ts);
const extrude = (shape, depth, bevel = 0, curveSegments = 12) => new THREE.ExtrudeGeometry(shape, {
  depth, curveSegments, bevelEnabled: bevel > 0, bevelThickness: bevel * 1.1, bevelSize: bevel, bevelSegments: 3
});

function flipWinding(g) {
  for (const name of Object.keys(g.attributes)) {
    const a = g.attributes[name], n = a.itemSize, arr = a.array;
    for (let i = 0; i < a.count; i += 3) {
      for (let k = 0; k < n; k++) { const p = (i + 1) * n + k, q = (i + 2) * n + k, t = arr[p]; arr[p] = arr[q]; arr[q] = t; }
    }
  }
}

/* Split every triangle until no edge is longer than maxEdge, so a shell can break into even chunks. */
function subdivide(g, maxEdge) {
  const P = g.attributes.position.array, N = g.attributes.normal.array;
  const outP = [], outN = [], max2 = maxEdge * maxEdge, stack = [];
  for (let i = 0; i < P.length; i += 9) stack.push([Array.from(P.subarray(i, i + 9)), Array.from(N.subarray(i, i + 9))]);
  const d2 = (p, a, b) => (p[a] - p[b]) ** 2 + (p[a + 1] - p[b + 1]) ** 2 + (p[a + 2] - p[b + 2]) ** 2;
  while (stack.length) {
    const [p, n] = stack.pop();
    const e = [d2(p, 0, 3), d2(p, 3, 6), d2(p, 6, 0)];
    let k = 0;
    if (e[1] > e[k]) k = 1;
    if (e[2] > e[k]) k = 2;
    if (e[k] <= max2) { outP.push(...p); outN.push(...n); continue; }
    const a = k * 3, b = ((k + 1) % 3) * 3, c = ((k + 2) % 3) * 3;
    const mp = [(p[a] + p[b]) / 2, (p[a + 1] + p[b + 1]) / 2, (p[a + 2] + p[b + 2]) / 2];
    let mn = [n[a] + n[b], n[a + 1] + n[b + 1], n[a + 2] + n[b + 2]];
    const l = Math.hypot(mn[0], mn[1], mn[2]) || 1;
    mn = mn.map((x) => x / l);
    const at = (arr, i) => [arr[i], arr[i + 1], arr[i + 2]];
    stack.push([[...at(p, a), ...mp, ...at(p, c)], [...at(n, a), ...mn, ...at(n, c)]]);
    stack.push([[...mp, ...at(p, b), ...at(p, c)], [...mn, ...at(n, b), ...at(n, c)]]);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(new Float32Array(outP), 3));
  out.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(outN), 3));
  return out;
}

/* Move a geometry into piñata space and lay the fringe on it: rows always run level, whatever the part's shape. */
function bake(geo, m, tex, maxEdge) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (m) {
    g.applyMatrix4(m);
    if (m.determinant() < 0) flipWinding(g);
  }
  if (maxEdge) g = subdivide(g, maxEdge);
  const pos = g.attributes.position, uv = new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2);
  const vp = tex.userData.vPeriod, a = new V3(), b = new V3(), c = new V3(), n = new V3(), pts = [a, b, c];
  for (let i = 0; i < pos.count; i += 3) {
    a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1); c.fromBufferAttribute(pos, i + 2);
    n.subVectors(b, a).cross(new V3().subVectors(c, a)).normalize();
    const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    for (let k = 0; k < 3; k++) {
      const p = pts[k];
      if (ay > 0.82) uv.setXY(i + k, p.x / U_PERIOD, p.z / vp);
      else uv.setXY(i + k, (ax > az ? p.z : p.x) / U_PERIOD, p.y / vp);
    }
  }
  g.setAttribute('uv', uv);
  return g;
}

function subset(g, tris) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array;
  const p = new Float32Array(tris.length * 9), n = new Float32Array(tris.length * 9), u = new Float32Array(tris.length * 6);
  tris.forEach((t, i) => {
    p.set(P.subarray(t * 9, t * 9 + 9), i * 9);
    n.set(N.subarray(t * 9, t * 9 + 9), i * 9);
    u.set(U.subarray(t * 6, t * 6 + 6), i * 6);
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(p, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(u, 2));
  return out;
}

export function mergeGeos(list) {
  const gs = list.map(([g, m]) => { const x = g.index ? g.toNonIndexed() : g.clone(); if (m) x.applyMatrix4(m); return x; });
  let count = 0;
  gs.forEach((g) => { count += g.attributes.position.count; });
  const p = new Float32Array(count * 3), n = new Float32Array(count * 3), u = new Float32Array(count * 2);
  let o = 0;
  gs.forEach((g) => {
    p.set(g.attributes.position.array, o * 3);
    n.set(g.attributes.normal.array, o * 3);
    u.set(g.attributes.uv.array, o * 2);
    o += g.attributes.position.count;
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(p, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(u, 2));
  return out;
}

/* Part of a ring-doughnut surface: u goes round the ring, v round the tube (v = 90° faces the front). */
function torusPatch(R, r, range, US, VS) {
  const p = [], n = [];
  const put = (u, v) => {
    const cv = Math.cos(v), sv = Math.sin(v), cu = Math.cos(u), su = Math.sin(u);
    p.push((R + r * cv) * cu, (R + r * cv) * su, r * sv);
    n.push(cv * cu, cv * su, sv);
  };
  for (let i = 0; i < US; i++) {
    const u0 = (i / US) * TAU, u1 = ((i + 1) / US) * TAU, [a0, b0] = range(u0), [a1, b1] = range(u1);
    for (let j = 0; j < VS; j++) {
      const f0 = j / VS, f1 = (j + 1) / VS;
      const v00 = a0 + (b0 - a0) * f0, v01 = a0 + (b0 - a0) * f1, v10 = a1 + (b1 - a1) * f0, v11 = a1 + (b1 - a1) * f1;
      put(u0, v00); put(u1, v10); put(u0, v01);
      put(u1, v10); put(u1, v11); put(u0, v01);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n), 3));
  return g;
}

/* ---------- candy (also used for the sweets you can see inside a broken shell) ---------- */
let _candy = null;
export function candyGeos() {
  if (_candy) return _candy;
  const wrapped = mergeGeos([
    [ball(0.15, 12, 8), M(0, 0, 0, 0, 0, 0, 1.3, 1, 1)],
    [cone(0.12, 0.17, 8), M(0.27, 0, 0, 0, 0, Math.PI / 2)],
    [cone(0.12, 0.17, 8), M(-0.27, 0, 0, 0, 0, -Math.PI / 2)]
  ]);
  const lolly = mergeGeos([
    [cyl(0.19, 0.19, 0.07, 18), null],
    [cyl(0.02, 0.02, 0.42, 6), M(0.38, 0, 0, 0, 0, Math.PI / 2)]
  ]);
  _candy = [
    { name: 'wrapped', geo: wrapped, r: 0.16, hh: 0.13, tint: true },
    { name: 'lolly', geo: lolly, r: 0.16, hh: 0.04, tint: true, swirl: true },
    { name: 'gum', geo: ball(0.14, 12, 8), r: 0.14, hh: 0.13, tint: true },
    { name: 'mint', geo: cyl(0.17, 0.17, 0.09, 18), r: 0.15, hh: 0.05, tint: false, mint: true }
  ];
  return _candy;
}
const candyMats = new Map();
function candyMat(color) {
  let m = candyMats.get(color);
  if (!m) { m = new THREE.MeshPhongMaterial({ color, shininess: 70, specular: 0x555555 }); candyMats.set(color, m); }
  return m;
}

/* ---------- the builder ---------- */
class Build {
  constructor() {
    this.group = new THREE.Group();
    this.group.rotation.order = 'ZXY';
    this.chunks = [];      // pieces of shell: some are knocked off by each hit
    this.parts = [];       // decorations that can be knocked off
    this.core = [];        // everything else, which holds on until the end
    this.fillHolders = [];
    this.streamers = [];
    this.fills = [];
    this.restYaw = 0.4;
    this.top = new V3(0, 0, 0);
  }
  _holder(pieces, extra) {
    const bb = new THREE.Box3();
    pieces.forEach((p) => { p.g.computeBoundingBox(); bb.union(p.g.boundingBox); });
    const c = bb.getCenter(new V3()), half = bb.getSize(new V3()).multiplyScalar(0.5).max(new V3(0.03, 0.03, 0.03));
    const h = new THREE.Group();
    h.position.copy(c);
    pieces.forEach((p) => {
      if (!p.shared) p.g.translate(-c.x, -c.y, -c.z);
      const mesh = new THREE.Mesh(p.g, p.mat);
      mesh.castShadow = p.mat !== cardboardMat;
      h.add(mesh);
    });
    h.userData = Object.assign({ half }, extra);
    this.group.add(h);
    return h;
  }
  /* part({detach}, [geometry, colors, matrix], ...) */
  part(opts, ...pieces) {
    const baked = pieces.map(([geo, colors, m]) => ({ g: bake(geo, m, fringeTex(colors)), mat: fringeMat(colors) }));
    const h = this._holder(baked, { kind: opts.detach ? 'part' : 'core' });
    (opts.detach ? this.parts : this.core).push(h);
    return h;
  }
  /* A hollow shell, split into K chunks that can be knocked out one by one. */
  shell(K, ...pieces) {
    const baked = pieces.map(([geo, colors, m]) => ({ g: bake(geo, m, fringeTex(colors), 0.34), mat: fringeMat(colors) }));
    const cents = [];
    baked.forEach((b, bi) => {
      const P = b.g.attributes.position.array;
      for (let t = 0; t < P.length / 9; t++) {
        const o = t * 9;
        cents.push({ bi, t, x: (P[o] + P[o + 3] + P[o + 6]) / 3, y: (P[o + 1] + P[o + 4] + P[o + 7]) / 3, z: (P[o + 2] + P[o + 5] + P[o + 8]) / 3 });
      }
    });
    // Seeds spread as far from each other as they can be, so the chunks come out about the same size.
    const seeds = [pick(cents)], far = new Float32Array(cents.length).fill(Infinity);
    while (seeds.length < K) {
      const s = seeds[seeds.length - 1];
      let best = 0, bestD = -1;
      for (let i = 0; i < cents.length; i++) {
        const c = cents[i], d = (c.x - s.x) ** 2 + (c.y - s.y) ** 2 + (c.z - s.z) ** 2;
        if (d < far[i]) far[i] = d;
        if (far[i] > bestD) { bestD = far[i]; best = i; }
      }
      seeds.push(cents[best]);
    }
    const buckets = seeds.map(() => baked.map(() => []));
    for (const c of cents) {
      let k = 0, kd = Infinity;
      for (let i = 0; i < K; i++) {
        const s = seeds[i], d = (c.x - s.x) ** 2 + (c.y - s.y) ** 2 + (c.z - s.z) ** 2;
        if (d < kd) { kd = d; k = i; }
      }
      buckets[k][c.bi].push(c.t);
    }
    for (const bucket of buckets) {
      const list = [];
      bucket.forEach((tris, bi) => {
        if (!tris.length) return;
        const g = subset(baked[bi].g, tris);
        list.push({ g, mat: baked[bi].mat }, { g, mat: cardboardMat, shared: true });
      });
      if (list.length) this.chunks.push(this._holder(list, { kind: 'chunk' }));
    }
    baked.forEach((b) => b.g.dispose());
  }
  hang(topY) {
    const len = Math.max(0.05, -topY);
    this.top.set(0, topY, 0);
    this.hanger = this._holder([
      { g: bake(cyl(0.03, 0.03, len, 6), M(0, -len / 2, 0), fringeTex([C.cream])), mat: fringeMat([C.cream]) },
      { g: bake(torus(0.1, 0.03, 6, 14), M(0, 0.08, 0), fringeTex([C.cream])), mat: fringeMat([C.cream]) }
    ], { kind: 'hanger' });
  }
  streamer(x, y, z, color, len = 7) { this.streamers.push({ p: new V3(x, y, z), color, len }); }
  fill(x, y, z, r, n) { this.fills.push({ p: new V3(x, y, z), r, n }); }
  finish() {
    // The chunk the rope is tied to never comes off before the end.
    let keep = null, kd = Infinity;
    for (const h of this.chunks) { const d = h.position.distanceTo(this.top); if (d < kd) { kd = d; keep = h; } }
    if (keep) keep.userData.keep = true;
    // Each streamer hangs from whatever is nearest: if that comes off, the streamer goes with it.
    const all = [...this.chunks, ...this.parts, ...this.core], q = new V3();
    for (const s of this.streamers) {
      let best = null, bd = Infinity;
      for (const h of all) {
        q.copy(s.p).sub(h.position);
        const hf = h.userData.half;
        const d = Math.hypot(Math.max(Math.abs(q.x) - hf.x, 0), Math.max(Math.abs(q.y) - hf.y, 0), Math.max(Math.abs(q.z) - hf.z, 0));
        if (d < bd) { bd = d; best = h; }
      }
      s.holder = best;
      s.local = s.p.clone().sub(best.position);
    }
    // Sweets waiting inside, seen through the first holes.
    const kinds = candyGeos();
    for (const f of this.fills) {
      const h = new THREE.Group();
      h.position.copy(f.p);
      for (let i = 0; i < f.n; i++) {
        const k = Math.random() < 0.6 ? kinds[0] : kinds[2];
        const mesh = new THREE.Mesh(k.geo, candyMat(pick(BRIGHTS)));
        const d = new V3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(f.r * Math.cbrt(Math.random()));
        mesh.position.copy(d);
        mesh.rotation.set(rand(0, TAU), rand(0, TAU), rand(0, TAU));
        h.add(mesh);
      }
      h.userData = { kind: 'fill', half: new V3(f.r, f.r, f.r) };
      this.group.add(h);
      this.fillHolders.push(h);
    }
    const bb = new THREE.Box3();
    for (const h of this.chunks) bb.expandByPoint(h.position);
    this.centre = bb.getCenter(new V3());
    this.spill = this.fills.length ? this.fills.map((f) => f.p.clone()) : [this.centre.clone()];
    return this;
  }
}

/* ---------- shapes ---------- */
function heartShape(s = 1) {
  const h = new THREE.Shape();
  h.moveTo(0, -1.45 * s);
  h.bezierCurveTo(-0.5 * s, -0.95 * s, -1.55 * s, -0.25 * s, -1.55 * s, 0.45 * s);
  h.bezierCurveTo(-1.55 * s, 1.05 * s, -1.05 * s, 1.35 * s, -0.7 * s, 1.35 * s);
  h.bezierCurveTo(-0.3 * s, 1.35 * s, 0, 1.1 * s, 0, 0.75 * s);
  h.bezierCurveTo(0, 1.1 * s, 0.3 * s, 1.35 * s, 0.7 * s, 1.35 * s);
  h.bezierCurveTo(1.05 * s, 1.35 * s, 1.55 * s, 1.05 * s, 1.55 * s, 0.45 * s);
  h.bezierCurveTo(1.55 * s, -0.25 * s, 0.5 * s, -0.95 * s, 0, -1.45 * s);
  return h;
}
/* A band of a circle from angle a0 to a1, between radius ri and ro. */
function arcBand(ro, ri, a0, a1) {
  const s = new THREE.Shape();
  s.absarc(0, 0, ro, a0, a1, false);
  s.absarc(0, 0, ri, a1, a0, true);
  s.closePath();
  return s;
}

function buildHeart() {
  const b = new Build();
  b.restYaw = 0.3;
  b.shell(16, [extrude(heartShape(), 0.8, 0.18), [C.red, C.pink, C.rose], M(0, -1.0, -0.4)]);
  b.hang(-0.22);
  b.fill(0, -0.85, 0, 0.42, 16);
  // Cupid's arrow, in two halves.
  const th = -0.5, dx = Math.cos(th), dy = Math.sin(th), cx = 0, cy = -0.9, rz = th - Math.PI / 2;
  b.part({ detach: true },
    [cyl(0.055, 0.055, 1.0, 8), [C.yellow], M(cx + dx * 2.0, cy + dy * 2.0, 0, 0, 0, rz)],
    [cone(0.2, 0.46, 10), [C.purple, C.teal], M(cx + dx * 2.7, cy + dy * 2.7, 0, 0, 0, rz)]);
  b.part({ detach: true },
    [cyl(0.055, 0.055, 1.0, 8), [C.yellow], M(cx - dx * 2.0, cy - dy * 2.0, 0, 0, 0, rz)],
    [box(0.36, 0.5, 0.05), [C.teal, C.purple], M(cx - dx * 2.4, cy - dy * 2.4, 0, 0, 0, rz)],
    [box(0.05, 0.5, 0.36), [C.teal, C.purple], M(cx - dx * 2.4, cy - dy * 2.4, 0, 0, 0, rz)]);
  // Little hearts stuck on the front and the back.
  const mini = () => extrude(heartShape(0.21), 0.1);
  b.part({ detach: true }, [mini(), [C.yellow], M(-0.62, -0.5, 0.6, 0, 0, 0.3)]);
  b.part({ detach: true }, [mini(), [C.white], M(0.6, -1.05, 0.6, 0, 0, -0.25)]);
  b.part({ detach: true }, [mini(), [C.white], M(0.62, -0.5, -0.7, 0, 0, -0.3)]);
  b.part({ detach: true }, [mini(), [C.yellow], M(-0.55, -1.15, -0.7, 0, 0, 0.25)]);
  b.part({ detach: true }, [cone(0.28, 0.55, 10), [C.purple, C.teal], M(0, -2.8, 0)]);
  [[-0.14, 0.08, C.yellow], [0.14, 0.08, C.teal], [0, -0.14, C.pink], [0.02, 0.02, C.purple]].forEach(([x, z, col]) => b.streamer(x, -3.05, z, col, 8));
  b.streamer(-1.55, -0.6, 0, C.yellow, 6);
  b.streamer(1.55, -0.6, 0, C.yellow, 6);
  return b.finish();
}

function buildRainbow() {
  const b = new Build();
  b.restYaw = 0.3;
  const cy = -2.05;
  const bands = [[C.red, '#ff6b73'], [C.orange, '#ffa64d'], [C.yellow, '#ffe36b'], [C.lime, '#b3ea66'], [C.blue, '#62abff'], [C.purple, '#b78aff']];
  b.shell(18, ...bands.map((cols, i) => {
    const ro = 1.95 - i * 0.2;
    return [extrude(arcBand(ro, ro - 0.188, 0, Math.PI), 0.9, 0, 26), cols, M(0, cy, -0.45)];
  }));
  b.hang(cy + 1.95);
  for (let i = 0; i < 5; i++) { const a = 0.5 + i * 0.535; b.fill(Math.cos(a) * 1.36, cy + Math.sin(a) * 1.36, 0, 0.3, 5); }
  // A cloud at each foot: four puffs each.
  const puff = [C.white, '#e6f3ff'];
  for (const s of [-1, 1]) {
    b.part({ detach: true }, [ball(0.6), puff, M(s * 1.36, cy - 0.12, 0.12)]);
    b.part({ detach: true }, [ball(0.46), puff, M(s * 0.82, cy - 0.25, -0.1)]);
    b.part({ detach: true }, [ball(0.48), puff, M(s * 1.92, cy - 0.25, -0.05)]);
    b.part({ detach: true }, [ball(0.42), puff, M(s * 1.45, cy - 0.42, 0.52)]);
    b.streamer(s * 1.2, cy - 0.75, 0.1, C.blue, 6);
    b.streamer(s * 1.6, cy - 0.72, 0, C.teal, 7);
    b.streamer(s * 1.9, cy - 0.7, -0.05, C.sky, 5);
  }
  return b.finish();
}

function buildPresent() {
  const b = new Build();
  b.restYaw = 0.62;
  b.shell(20,
    [box(2.3, 1.9, 2.3), [C.teal, C.blue], M(0, -2.0, 0)],
    [box(2.56, 0.5, 2.56), [C.purple, C.pink], M(0, -0.95, 0)]);
  b.fill(0, -2.0, 0, 0.75, 26);
  const rib = [C.yellow, C.orange];
  b.part({}, [box(0.47, 0.06, 2.62), rib, M(0, -0.69, 0)], [box(2.62, 0.06, 0.47), rib, M(0, -0.69, 0)], [ball(0.2, 12, 8), [C.orange], M(0, -0.55, 0)]);
  b.hang(-0.36);
  b.part({ detach: true }, [box(0.45, 1.75, 0.06), rib, M(0, -2.075, 1.165)]);
  b.part({ detach: true }, [box(0.45, 1.75, 0.06), rib, M(0, -2.075, -1.165)]);
  b.part({ detach: true }, [box(0.06, 1.75, 0.45), rib, M(1.165, -2.075, 0)]);
  b.part({ detach: true }, [box(0.06, 1.75, 0.45), rib, M(-1.165, -2.075, 0)]);
  b.part({ detach: true }, [torus(0.34, 0.12, 8, 18), rib, M(0.48, -0.36, 0, 0, 0, 0.5, 1.25, 0.8, 1)]);
  b.part({ detach: true }, [torus(0.34, 0.12, 8, 18), rib, M(-0.48, -0.36, 0, 0, 0, -0.5, 1.25, 0.8, 1)]);
  b.part({ detach: true }, [box(0.5, 0.72, 0.05), [C.white], M(0.74, -1.8, 1.19, 0, 0, 0.18)], [extrude(heartShape(0.11), 0.03), [C.red], M(0.74, -1.8, 1.215, 0, 0, 0.18)]);
  b.streamer(0.15, -0.6, 0.15, C.yellow, 7);
  b.streamer(-0.15, -0.6, 0.15, C.orange, 6);
  for (const [x, z] of [[1.1, 1.1], [-1.1, 1.1], [1.1, -1.1], [-1.1, -1.1]]) b.streamer(x, -2.95, z, pick([C.pink, C.yellow, C.lime]), 6);
  return b.finish();
}

function buildDonut() {
  const b = new Build();
  b.restYaw = 0.35;
  const R = 1.15, r = 0.62, cy = -(R + r) - 0.13;
  const w = (u) => 1.25 + 0.28 * Math.sin(6 * u) + 0.1 * Math.sin(11 * u + 1);   // the icing's wavy edge
  b.shell(18,
    [torusPatch(R, r, (u) => [Math.PI / 2 - w(u), Math.PI / 2 + w(u)], 60, 12), ['#ff5fa2', '#ff8cc0'], M(0, cy, 0)],
    [torusPatch(R, r, (u) => [Math.PI / 2 + w(u), Math.PI * 2.5 - w(u)], 60, 18), ['#e2a052', '#f0b96c'], M(0, cy, 0)]);
  b.hang(cy + R + r);
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.5; b.fill(Math.cos(a) * R, cy + Math.sin(a) * R, 0, 0.34, 6); }
  // Sprinkles on the icing.
  const cols = [C.yellow, C.teal, C.white, C.purple, C.lime, C.blue, C.orange];
  for (let i = 0; i < 14; i++) {
    const u = (i / 14) * TAU + rand(-0.12, 0.12), v = Math.PI / 2 + (i % 2 ? 1 : -1) * rand(0.15, 0.6), rr = r + 0.05;
    const n = new V3(Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v));
    const p = new V3((R + rr * Math.cos(v)) * Math.cos(u), cy + (R + rr * Math.cos(v)) * Math.sin(u), rr * Math.sin(v));
    const t = new V3(-Math.sin(u), Math.cos(u), 0).applyAxisAngle(n, rand(0, Math.PI));
    const s = new V3().crossVectors(t, n);
    b.part({ detach: true }, [new THREE.CapsuleGeometry(0.075, 0.3, 3, 8), [cols[i % cols.length]], new THREE.Matrix4().makeBasis(s, t, n).setPosition(p)]);
  }
  for (let i = 0; i < 4; i++) b.streamer(-0.45 + i * 0.3, cy - R - r + 0.03, rand(-0.15, 0.15), pick(['#ff5fa2', C.yellow, C.teal]), 7);
  return b.finish();
}

function buildWatermelon() {
  const b = new Build();
  b.restYaw = 0.3;
  const cy = -0.2, D = 0.9, PI = Math.PI;
  const flesh = new THREE.Shape();
  flesh.absarc(0, 0, 1.5, PI, PI * 2, false);
  flesh.closePath();
  b.shell(16,
    [extrude(flesh, D, 0, 28), ['#ff4d5e', '#ff7482'], M(0, cy, -D / 2)],
    [extrude(arcBand(1.64, 1.512, PI, PI * 2), D, 0, 28), ['#f6ffe4', C.white], M(0, cy, -D / 2)],
    [extrude(arcBand(1.95, 1.652, PI, PI * 2), D, 0, 28), [C.green, '#58c860', '#1f8a3d'], M(0, cy, -D / 2)]);
  b.hang(cy);
  b.fill(-0.5, cy - 0.6, 0, 0.3, 9);
  b.fill(0.5, cy - 0.6, 0, 0.3, 9);
  // Seeds, front and back.
  const seed = () => ball(1, 10, 8);
  const front = [[-0.85, -0.5, 0.2], [-0.3, -0.38, -0.1], [0.35, -0.45, 0.15], [0.9, -0.55, -0.2], [-0.45, -1.0, 0.1], [0.3, -1.05, -0.15]];
  const back = [[-0.7, -0.45, 0.2], [0.05, -0.5, -0.1], [0.75, -0.5, 0.15], [0, -1.0, 0]];
  for (const [x, y, rz] of front) b.part({ detach: true }, [seed(), [C.dark], M(x, cy + y, D / 2 + 0.03, 0, 0, rz, 0.11, 0.17, 0.06)]);
  for (const [x, y, rz] of back) b.part({ detach: true }, [seed(), [C.dark], M(x, cy + y, -D / 2 - 0.03, 0, 0, rz, 0.11, 0.17, 0.06)]);
  for (let i = 0; i < 5; i++) { const a = PI * (1.2 + i * 0.15); b.streamer(Math.cos(a) * 1.93, cy + Math.sin(a) * 1.93, 0, i % 2 ? '#ff4d5e' : C.lime, 7); }
  return b.finish();
}

function buildStar() {
  const b = new Build();
  b.restYaw = 0.25;
  const cy = -2.1, R = 0.8, H = 1.3, up = new V3(0, 1, 0);
  b.shell(10, [ball(R, 22, 16), [C.pink, C.orange, C.yellow, C.lime, C.teal, C.purple], M(0, cy, 0)]);
  b.fill(0, cy, 0, 0.42, 14);
  const duo = [[C.yellow, C.orange], [C.teal, C.blue], [C.purple, C.pink], [C.lime, C.teal], [C.orange, C.red], [C.blue, C.purple], [C.pink, C.yellow]];
  const point = (d, cols, detach) => {
    const q = new THREE.Quaternion().setFromUnitVectors(up, d);
    const m = new THREE.Matrix4().compose(new V3(0, cy, 0).addScaledVector(d, R - 0.12 + H / 2), q, new V3(1, 1, 1));
    const tip = new V3(0, cy, 0).addScaledVector(d, R - 0.12 + H);
    b.part({ detach }, [cone(0.46, H, 16, 3), cols, m]);
    return tip;
  };
  point(up, duo[0], false);          // the rope is tied to the top point
  b.hang(cy + R - 0.12 + H);
  const dirs = [30, -30, -90, 210, 150].map((deg) => new V3(Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180), 0));
  dirs.push(new V3(0, 0, 1), new V3(0, 0, -1));
  dirs.forEach((d, i) => {
    const tip = point(d, duo[(i + 1) % duo.length], true);
    b.streamer(tip.x, tip.y, tip.z, duo[(i + 1) % duo.length][0], 6);
    b.streamer(tip.x, tip.y - 0.03, tip.z, duo[(i + 3) % duo.length][1], 5);
  });
  return b.finish();
}

export const SHAPES = {
  heart: { name: 'Heart', build: buildHeart },
  rainbow: { name: 'Rainbow', build: buildRainbow },
  present: { name: 'Present', build: buildPresent },
  donut: { name: 'Donut', build: buildDonut },
  watermelon: { name: 'Watermelon', build: buildWatermelon },
  star: { name: 'Star', build: buildStar }
};
export const buildShape = (key) => SHAPES[key].build();
