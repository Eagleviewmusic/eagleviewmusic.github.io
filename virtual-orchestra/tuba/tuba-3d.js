// Virtual Tuba: the 3D model.
// A BB♭ tuba with four top-action pistons, not compensating (drawn from a Yamaha YBB-321). Every tube, ring, brace,
// piston and slide is built from the measurements in tuba-shape.js (global TubaShape), the same numbers the flat
// drawing (tuba-2d.js) uses: millimetres, +x = right in the front photograph (toward the bell), +y = up from the lowest
// point of the bottom bow, +z = toward the audience (the face with the valve slides). So the Front view lands on the
// front photograph. tuba-shape.js is GENERATED from the design document's shape.mjs: a measurement is corrected there.
//
// THE TUBING. Each centre line comes from the shape file as straight runs, true circular bends and half-ellipse bows
// that meet in one direction at every join. Here a smooth curve is run through those points and a ring is put at
// least every 2.2 degrees of turn (see fine()); the rings are carried along the path without twisting (sweep());
// where two tubes join bare, each takes its end direction from the other, so no seam shows; joins with a step in
// width sit under the ferrules and sleeves the real tuba has. _tools/tube-check.mjs proves the shape with numbers.
//
// The polished metal is lit and mirrored the Virtual Horn's, Trumpet's and Trombone's way: in a studio written as a
// shader function, and in the instrument's own tubes (STUDIO_GLSL and TRACE_GLSL, copied from horn-3d.js: if those are
// retuned, copy the change here). 'low' quality leaves the tube-in-tube reflections out; the viewer drops to it by
// itself if frames get slow, and to three.js's own shading if the shader will not compile.
//
//   const t = createTuba(container, { labels: 'off', view: 'front' });
//   t.setValves([true, false, false, true], '#30C0C6');   // pistons 1 and 4 go down, their tubing lights
//   t.setValves([false, false, false, false], null);      // everything back to brass
//   t.setLight('all' | 'moving');     // all = the whole air path the note uses; moving = the pressed valves only
//   t.setLabels('off' | 'parts');        // the part names. The pistons' numbers are written only in the Valves view
//                                        // (never on the whole tuba); 'fingers' writes them in every view, for test pages
//   t.setView('front' | 'back' | 'player' | 'valves' | 'bell' | 'side' | 'bottom');
//   t.setSlides({ main: 0.5, v1: 1 });                    // how far each slide is pulled, 0 to 1 (left out = pushed in)
//   t.setAutoRotate(true); t.resize(); t.settle(); t.info(); t.dispose(); t.onViewChange(cb); t.setQuality('high' | 'low')
//
// An ES module. tuba-3d.bundle.js is the same code and three.js as one ordinary script (for file://):
// run  sh _tools/build-bundle.sh  after EVERY edit of this file. tuba-shape.js must be loaded before createTuba is called.
import * as THREE from './lib/three.module.min.js';
import { OrbitControls } from './lib/OrbitControls.js';

// A film-like tone curve (the Virtual Trumpet's): straight up to 0.72, then a soft shoulder, so highlights on the
// metal go white without the colours below them washing out. If this three.js has no such hook, Neutral is used.
const FILM = (() => {
  const key = 'vec3 CustomToneMapping( vec3 color ) { return color; }', ch = THREE.ShaderChunk.tonemapping_pars_fragment || '';
  if (ch.includes('vtFilm')) return true;
  if (!ch.includes(key)) return false;
  THREE.ShaderChunk.tonemapping_pars_fragment = ch.replace(key, 'vec3 CustomToneMapping( vec3 color ) { /* vtFilm */ color *= toneMappingExposure; return min( color, 0.72 ) + 0.28 * ( 1.0 - exp( - max( color - 0.72, 0.0 ) / 0.28 ) ); }');
  return true;
})();

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const unit = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };

const WALL = 0.6;                         // the bell's sheet brass

/* ------------------------------------------------------------------ *
 *  Building solids: a pile of triangles with their own normals
 * ------------------------------------------------------------------ */
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const AX = V(1, 0, 0), AY = V(0, 1, 0), AZ = V(0, 0, 1);

class Pile {
  constructor() { this.pos = []; this.nor = []; this.idx = []; }
  vert(p, n) { this.pos.push(p.x, p.y, p.z); this.nor.push(n.x, n.y, n.z); return this.pos.length / 3 - 1; }
  // a triangle, its corners put in the order that agrees with the way its normals point
  tri(a, b, c) {
    const P = this.pos, N = this.nor, A = a * 3, Bq = b * 3, C = c * 3;
    const ux = P[Bq] - P[A], uy = P[Bq + 1] - P[A + 1], uz = P[Bq + 2] - P[A + 2];
    const vx = P[C] - P[A], vy = P[C + 1] - P[A + 1], vz = P[C + 2] - P[A + 2];
    const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
    const d = cx * (N[A] + N[Bq] + N[C]) + cy * (N[A + 1] + N[Bq + 1] + N[C + 1]) + cz * (N[A + 2] + N[Bq + 2] + N[C + 2]);
    if (d < 0) this.idx.push(a, c, b); else this.idx.push(a, b, c);
  }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }

  // A turned shape: `profile` = [[t, r], ...], t mm along `axis` from `origin`, r mm out from it. The solid is on the
  // right of the profile as it runs (out from the axis, along, back in). Corners sharper than `crease` degrees stay
  // crisp; gentler ones are smoothed.
  rev(profile, origin, axis, { segs = 32, crease = 35, flute = null } = {}) {
    const a = axis.clone().normalize();
    const u = new THREE.Vector3().crossVectors(Math.abs(a.z) < 0.9 ? AZ : AX, a).normalize();
    const v = new THREE.Vector3().crossVectors(a, u);
    const pts = profile.filter((p, i) => !i || Math.hypot(p[0] - profile[i - 1][0], p[1] - profile[i - 1][1]) > 1e-6);
    const sn = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const dt = pts[i + 1][0] - pts[i][0], dr = pts[i + 1][1] - pts[i][1], l = Math.hypot(dt, dr);
      sn.push([-dr / l, dt / l]);
    }
    const cosC = Math.cos(crease * Math.PI / 180);
    const blend = (s, o) => {
      if (o < 0 || o >= sn.length || sn[s][0] * sn[o][0] + sn[s][1] * sn[o][1] < cosC) return sn[s];
      return unit([sn[s][0] + sn[o][0], sn[s][1] + sn[o][1]]);
    };
    const ring = (p, n) => {
      const first = this.pos.length / 3;
      const fl = flute && p[1] > flute.above;      // flute: n ridges along the axis, on whatever stands out past `above`
      for (let j = 0; j < segs; j++) {
        const ph = j / segs * Math.PI * 2, c = Math.cos(ph), s = Math.sin(ph);
        const rx = u.x * c + v.x * s, ry = u.y * c + v.y * s, rz = u.z * c + v.z * s;
        const rr = fl ? p[1] + flute.depth * Math.cos(flute.n * ph) : p[1];
        this.pos.push(origin.x + a.x * p[0] + rx * rr, origin.y + a.y * p[0] + ry * rr, origin.z + a.z * p[0] + rz * rr);
        if (fl) {
          const k = flute.depth * flute.n * Math.sin(flute.n * ph) / rr * n[1];
          const tx = -u.x * s + v.x * c, ty = -u.y * s + v.y * c, tz = -u.z * s + v.z * c;
          const nx = a.x * n[0] + rx * n[1] + tx * k, ny = a.y * n[0] + ry * n[1] + ty * k, nz = a.z * n[0] + rz * n[1] + tz * k, l = Math.hypot(nx, ny, nz) || 1;
          this.nor.push(nx / l, ny / l, nz / l);
        } else this.nor.push(a.x * n[0] + rx * n[1], a.y * n[0] + ry * n[1], a.z * n[0] + rz * n[1]);
      }
      return first;
    };
    for (let s = 0; s < sn.length; s++) {
      const r0 = ring(pts[s], blend(s, s - 1)), r1 = ring(pts[s + 1], blend(s, s + 1));
      for (let j = 0; j < segs; j++) { const k = (j + 1) % segs; this.quad(r0 + j, r1 + j, r1 + k, r0 + k); }
    }
    return this;
  }

  // A tube along a path (Vector3s). rad: a number, an array (one per point) or a function of the index.
  // up: which way its section's `wide` direction starts out; inside: the skin faces inward (the inside of a bell).
  // capA / capB: 'flat' or 'round'. wide: how much wider than tall its section is (1 = round), tall being the
  // direction that starts out along z.
  sweep(path, rad, { segs = 24, capA = null, capB = null, wide = 1, up = null, inside = false, before = null, after = null } = {}) {
    const Wd = i => typeof wide === 'function' ? wide(i) : wide;
    const n = path.length;
    const R = path.map((p, i) => typeof rad === 'function' ? rad(i) : Array.isArray(rad) ? rad[i] : rad);
    // before / after: [point, radius] just beyond each end, on the tube this one is joined to (its direction and taper carry through the join)
    const pa = i => i < 0 ? (before ? before[0] : path[0]) : i >= n ? (after ? after[0] : path[n - 1]) : path[i];
    const Tg = path.map((p, i) => pa(i + 1).clone().sub(pa(i - 1)).normalize());
    const L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + path[i].distanceTo(path[i - 1]));
    // a frame carried along the path without twisting
    let N = (up || (Math.abs(Tg[0].z) < 0.9 ? AZ : AY)).clone();
    N.addScaledVector(Tg[0], -N.dot(Tg[0])).normalize();
    const Ns = [], Bs = [];
    for (let i = 0; i < n; i++) {
      N.addScaledVector(Tg[i], -N.dot(Tg[i])).normalize();
      Ns.push(N.clone()); Bs.push(new THREE.Vector3().crossVectors(Tg[i], N));
    }
    const ringAt = (c, i, r, lean) => {       // lean: how far the normal tips along the path (the radius is changing)
      const first = this.pos.length / 3;
      for (let j = 0; j < segs; j++) {
        const ph = j / segs * Math.PI * 2, cs = Math.cos(ph), sn = Math.sin(ph);
        const p = c.clone().addScaledVector(Ns[i], cs * r * Wd(i)).addScaledVector(Bs[i], sn * r);
        const nn = Ns[i].clone().multiplyScalar(cs / Wd(i)).addScaledVector(Bs[i], sn).normalize();
        nn.addScaledVector(Tg[i], lean).normalize();
        if (inside) nn.negate();
        this.vert(p, nn);
      }
      return first;
    };
    const join = (r0, r1) => { for (let j = 0; j < segs; j++) { const k = (j + 1) % segs; this.quad(r0 + j, r1 + j, r1 + k, r0 + k); } };
    const cap = (i, sign, kind) => {
      if (kind === 'round') {
        let prev = ringAt(path[i], i, R[i], 0);
        for (let k = 1; k <= 6; k++) {
          const th = k / 6 * Math.PI / 2, c = path[i].clone().addScaledVector(Tg[i], sign * R[i] * Math.sin(th));
          const ring = ringAt(c, i, Math.max(1e-4, R[i] * Math.cos(th)), sign * Math.tan(Math.min(th, 1.5)));
          join(prev, ring); prev = ring;
        }
      } else {
        const first = this.pos.length / 3, nn = Tg[i].clone().multiplyScalar(sign);
        for (let j = 0; j < segs; j++) {
          const ph = j / segs * Math.PI * 2;
          this.vert(path[i].clone().addScaledVector(Ns[i], Math.cos(ph) * R[i] * Wd(i)).addScaledVector(Bs[i], Math.sin(ph) * R[i]), nn);
        }
        const c = this.vert(path[i], nn);
        for (let j = 0; j < segs; j++) this.tri(c, first + j, first + (j + 1) % segs);
      }
    };
    let prev = -1;
    for (let i = 0; i < n; i++) {
      const ra = i === 0 && before ? before[1] : R[Math.max(0, i - 1)], rb = i === n - 1 && after ? after[1] : R[Math.min(n - 1, i + 1)];
      const la = i === 0 && before ? -before[0].distanceTo(path[0]) : L[Math.max(0, i - 1)], lb = i === n - 1 && after ? L[n - 1] + after[0].distanceTo(path[n - 1]) : L[Math.min(n - 1, i + 1)];
      const dR = (rb - ra) / Math.max(1e-6, lb - la);
      const ring = ringAt(path[i], i, R[i], -dR);
      if (prev >= 0) join(prev, ring);
      prev = ring;
    }
    if (capA) cap(0, -1, capA);
    if (capB) cap(n - 1, 1, capB);
    return this;
  }

  // A flat piece: an outline in the xy plane ([[x, y], ...]), z0 to z1 thick. hub: a point that sees the whole outline.
  slab(outline, z0, z1, hub) {
    const n = outline.length;
    let area = 0; for (let i = 0; i < n; i++) { const p = outline[i], q = outline[(i + 1) % n]; area += p[0] * q[1] - q[0] * p[1]; }
    const sg = area > 0 ? 1 : -1;
    const h = hub || [outline.reduce((s, p) => s + p[0], 0) / n, outline.reduce((s, p) => s + p[1], 0) / n];
    for (let i = 0; i < n; i++) {
      const p = outline[i], q = outline[(i + 1) % n], e = unit(sub(q, p)), nn = V(e[1] * sg, -e[0] * sg, 0);
      this.quad(this.vert(V(p[0], p[1], z0), nn), this.vert(V(q[0], q[1], z0), nn), this.vert(V(q[0], q[1], z1), nn), this.vert(V(p[0], p[1], z1), nn));
    }
    for (const [z, nz] of [[z0, -1], [z1, 1]]) {
      const nn = V(0, 0, nz), c = this.vert(V(h[0], h[1], z), nn), first = this.pos.length / 3;
      outline.forEach(p => this.vert(V(p[0], p[1], z), nn));
      for (let i = 0; i < n; i++) this.tri(c, first + i, first + (i + 1) % n);
    }
    return this;
  }
  box(x0, x1, y0, y1, z0, z1) { return this.slab([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1); }

  // A curved sheet: rows of points (Vector3), all rows the same length. out(p): roughly which way it faces at p.
  grid(rows, out) {
    const nr = rows.length, nc = rows[0].length, first = this.pos.length / 3;
    const acc = rows.map(r => r.map(() => V(0, 0, 0)));
    for (let i = 0; i < nr - 1; i++) for (let j = 0; j < nc - 1; j++) {
      const a = rows[i][j], b = rows[i + 1][j], c = rows[i + 1][j + 1], d = rows[i][j + 1];
      const n1 = new THREE.Vector3().crossVectors(b.clone().sub(a), c.clone().sub(a)), n2 = new THREE.Vector3().crossVectors(c.clone().sub(a), d.clone().sub(a));
      for (const q of [[i, j], [i + 1, j], [i + 1, j + 1]]) acc[q[0]][q[1]].add(n1);
      for (const q of [[i, j], [i + 1, j + 1], [i, j + 1]]) acc[q[0]][q[1]].add(n2);
    }
    const mi = nr >> 1, mj = nc >> 1, flip = acc[mi][mj].dot(out(rows[mi][mj])) < 0 ? -1 : 1;
    for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) {
      const nn = acc[i][j].lengthSq() > 1e-12 ? acc[i][j].normalize().multiplyScalar(flip) : out(rows[i][j]).clone().normalize();
      this.vert(rows[i][j], nn);
    }
    for (let i = 0; i < nr - 1; i++) for (let j = 0; j < nc - 1; j++) {
      const a = first + i * nc + j;
      this.quad(a, a + nc, a + nc + 1, a + 1);
    }
    return this;
  }

  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

/* ------------------------------------------------------------------ *
 *  The tuba's parts, from TubaShape. One pile of triangles for each metal in each rigid part (what moves together):
 *  the fixed body, the five slides (main, 1st to 4th: they pull straight down) and the four pistons (stem and
 *  button). The brass of each stretch of the air path is its own material, so each can take the note's colour.
 * ------------------------------------------------------------------ */
const P3 = p => V(p[0], p[1], p[2] || 0);
const FIXED = 'fixed';
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const turnDeg = (a, b, c) => {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - b[0], vy = c[1] - b[1], vz = c[2] - b[2];
  const l = Math.hypot(ux, uy, uz) * Math.hypot(vx, vy, vz); if (l < 1e-9) return 0;
  return Math.acos(clamp((ux * vx + uy * vy + uz * vz) / l, -1, 1)) * 180 / Math.PI;
};

// THE TUBING'S RINGS. The shape file gives each centre line as points about 3 mm apart (closer on tight bends). A
// smooth curve is run through them (a cubic that goes through every point, its slope at each point taken from the
// two chords either side by their lengths, so uneven spacing does not make it wander), and a ring is put:
//   - at least every 2.2 degrees of turn on a bend (the brief asks for 5 or better),
//   - at least every 0.9 mm of change in radius (the bell's flare), and every 3.4 mm along a fat tube's bend.
// before / after: the next point of the tube this one is joined to, so the curve runs on through the join.
function fine(pts, before, after, fat) {
  const n = pts.length, at = i => i < 0 ? (before || null) : i >= n ? (after || null) : pts[i];
  const slope = i => {                                  // d(point)/d(length) at point i
    const a = at(i - 1), b = pts[i], c = at(i + 1);
    if (!a && !c) return [0, 0, 0, 0];
    if (!a) { const l = d3(b, c) || 1; return b.map((v, k) => (c[k] - v) / l); }
    if (!c) { const l = d3(a, b) || 1; return b.map((v, k) => (v - a[k]) / l); }
    const l0 = d3(a, b) || 1e-6, l1 = d3(b, c) || 1e-6;
    return b.map((v, k) => ((v - a[k]) / l0 * l1 + (c[k] - v) / l1 * l0) / (l0 + l1));
  };
  const turn = i => { const a = at(i - 1), c = at(i + 1); return a && c ? turnDeg(a, pts[i], c) : 0; };
  const out = [];
  for (let i = 0; i < n - 1; i++) {
    const p1 = pts[i], p2 = pts[i + 1], ds = d3(p1, p2), dr = Math.abs(p2[3] - p1[3]);
    const bend = Math.max(turn(i), turn(i + 1));
    const k = Math.max(1, Math.min(10, Math.ceil(Math.max(bend / 2.2, dr / 0.9, fat && bend > 0.25 ? ds / 3.4 : 0))));
    out.push(p1);
    if (k === 1) continue;
    const m1 = slope(i), m2 = slope(i + 1);
    for (let j = 1; j < k; j++) {
      const t = j / k, t2 = t * t, t3 = t2 * t, h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
      out.push(p1.map((v, q) => h00 * v + h10 * ds * m1[q] + h01 * p2[q] + h11 * ds * m2[q]));
    }
  }
  out.push(pts[n - 1]);
  return out;
}
// ... and none wasted on a straight run: points that lie on the line between their neighbours (in place and in radius) go
function lean(pts) {
  const out = [pts[0]];
  let i0 = 0;
  while (i0 < pts.length - 1) {
    let j = i0 + 1;
    for (; j < pts.length - 1; j++) {
      const a = pts[i0], b = pts[j + 1], L = d3(a, b);
      if (L > 60) break;
      // (straight means straight: the run's first and last steps point the same way. A fine bend's points also lie
      // within a hair of their neighbours' chord, and must all stay)
      const f = pts[i0 + 1], g = pts[j];
      if (turnDeg([0, 0, 0], [f[0] - a[0], f[1] - a[1], f[2] - a[2]], [f[0] - a[0] + b[0] - g[0], f[1] - a[1] + b[1] - g[1], f[2] - a[2] + b[2] - g[2]]) > 0.25) break;
      let ok = true;
      for (let k = i0 + 1; k <= j && ok; k++) {
        const p = pts[k], t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1]) + (p[2] - a[2]) * (b[2] - a[2])) / (L * L);
        if (Math.hypot(p[0] - a[0] - t * (b[0] - a[0]), p[1] - a[1] - t * (b[1] - a[1]), p[2] - a[2] - t * (b[2] - a[2])) > 0.015 || Math.abs(p[3] - a[3] - t * (b[3] - a[3])) > 0.015) ok = false;
      }
      if (!ok) break;
    }
    out.push(pts[j]); i0 = j;
  }
  return out;
}

function buildParts(H) {
  const piles = new Map();
  const pile = (part, mat) => { const k = part + '|' + mat; let p = piles.get(k); if (!p) { p = new Pile(); p.part = part; p.mat = mat; piles.set(k, p); } return p; };
  const segsFor = r => r > 150 ? 176 : r > 60 ? 144 : r > 30 ? 104 : r > 16 ? 72 : r > 9 ? 44 : r > 4.5 ? 28 : r > 2 ? 18 : 12;
  const C = H.casing, SLIDES = (H.slides || []).map(s => s.id);

  // the light groups (stretches of the air path), each with the number the mirror shader knows its colour by.
  // The bell is number 3 (the shader shades the bell's inside with that one).
  const lits = [];
  for (const n of [...(H.lights || []), ...H.tubes.map(t => t.lit)]) if (n && n !== 'bell' && !lits.includes(n)) lits.push(n);
  lits.splice(Math.min(3, lits.length), 0, 'bell');
  const K = {}; lits.forEach((n, i) => (K[n] = i));
  for (const v of H.valves) K['case' + v.n] = lits.length + v.n - 1;
  const base = lits.length + H.valves.length;
  K.ns = base; K.silver = base + 1; K.dark = base + 2; K.plain = base + 3; K.rose = base + 4;
  const tinted = l => /^(v[1-4]|mts)$/.test(l || '');
  const matOf = (metal, lit) => metal === 'silver' ? 'silver' : metal === 'dark' ? 'dark' : metal === 'rose' ? 'r:' + (lit || 'leadpipe')
    : metal === 'nickel' ? (tinted(lit) ? 'n:' + lit : 'ns') : 'b:' + (lit && lit in K ? lit : 'plain');
  const kindOf = (metal, lit) => metal === 'silver' ? K.silver : metal === 'nickel' ? K.ns : metal === 'rose' ? K.rose : (lit in K ? K[lit] : K.plain);

  // The mirror rays' list (see TRACE_GLSL): every tube once more, as plain capsules (or flat-ended cylinders for the
  // fat ones), each in the frame of the part it belongs to, with the number of its metal.
  const refl = [];
  const rc = (own, a, b, r, kind, flat, big) => refl.push({ own, a, b, r, kind, flat: !!flat, big: !!big });
  function capsules(own, pts, kind, tolK) {
    const n = pts.length;
    let i0 = 0;
    while (i0 < n - 1) {
      let i1 = i0 + 1;
      const big = pts[i0][3] > 16;
      for (; i1 < n - 1; i1++) {
        const j = i1 + 1, a = pts[i0], b = pts[j];
        const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dy, dz) || 1e-6;
        let rmin = Infinity, rmax = 0, dev = 0;
        for (let k = i0; k <= j; k++) {
          const p = pts[k]; rmin = Math.min(rmin, p[3]); rmax = Math.max(rmax, p[3]);
          const px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2], t = (px * dx + py * dy + pz * dz) / len;
          dev = Math.max(dev, Math.hypot(px - dx / len * t, py - dy / len * t, pz - dz / len * t));
        }
        const tol = clamp(a[3] * 0.24, 1.3, 6) * tolK;
        if (dev > tol || rmax / rmin > 1.14 + 0.06 * tolK || len > (big ? Math.max(40, a[3] * 1.6) : 95) * (0.7 + 0.3 * tolK)) break;
      }
      let r = 0; for (let k = i0; k <= i1; k++) r += pts[k][3]; r /= (i1 - i0 + 1);
      rc(own, P3(pts[i0]), P3(pts[i1]), r, kind, big, big);
      i0 = i1;
    }
  }

  // a round solid from a to b, its edges broken by a small bevel
  const cyl = (p, a, b, r, bev = 0.3, opts = {}) => {
    const A = a.isVector3 ? a : P3(a), Bq = b.isVector3 ? b : P3(b), ax = Bq.clone().sub(A), L = ax.length(); if (L < 1e-4) return;
    bev = Math.min(bev, L / 3, r / 2);
    p.rev([[0, 0], [0, r - bev], [bev, r], [L - bev, r], [L, r - bev], [L, 0]], A, ax, Object.assign({ segs: segsFor(r) }, opts));
  };
  const ball = (p, c, r, axis = AZ) => {
    const prof = []; for (let k = 0; k <= 10; k++) { const th = Math.PI * (1 - k / 10); prof.push([r * Math.cos(th), Math.max(0, r * Math.sin(th))]); }
    p.rev(prof, c.isVector3 ? c : P3(c), axis, { segs: 18, crease: 80 });
  };
  // a solid built in its own frame (ex, ey, ez from `origin`: a right-handed set), then put into a pile
  const moved = (target, origin, ex, ey, ez, build) => {
    const q = new Pile(); build(q);
    const base = target.pos.length / 3;
    for (let i = 0; i < q.pos.length; i += 3) {
      const x = q.pos[i], y = q.pos[i + 1], z = q.pos[i + 2], nx = q.nor[i], ny = q.nor[i + 1], nz = q.nor[i + 2];
      target.pos.push(origin.x + ex.x * x + ey.x * y + ez.x * z, origin.y + ex.y * x + ey.y * y + ez.y * z, origin.z + ex.z * x + ey.z * y + ez.z * z);
      target.nor.push(ex.x * nx + ey.x * ny + ez.x * nz, ex.y * nx + ey.y * ny + ez.y * nz, ex.z * nx + ey.z * ny + ez.z * nz);
    }
    for (const k of q.idx) target.idx.push(base + k);
  };

  /* ---- the tubes ---- */
  const tubesIn = H.tubes.filter(t => t.pts && t.pts.length > 1);
  // the tube joined to this one's end (the same point), and the point of it next to the join
  const joinOf = (t, end) => {
    const p = end ? t.pts[t.pts.length - 1] : t.pts[0];
    for (const u of tubesIn) {
      if (u === t || !!u.inner !== !!t.inner) continue;
      const a = u.pts[0], b = u.pts[u.pts.length - 1];
      if (d3(a, p) < 0.06) return { u, q: u.pts[1], step: Math.abs(a[3] - p[3]) };
      if (d3(b, p) < 0.06) return { u, q: u.pts[u.pts.length - 2], step: Math.abs(b[3] - p[3]) };
    }
    return null;
  };
  // a tube that ends on a valve casing is carried on 7 mm into it, so no gap shows round its end
  const intoCasing = (p, q) => {
    for (const v of H.valves) {
      if (Math.hypot(p[0] - v.x, p[2] - v.z) < C.r + 2.5 && p[1] > C.bottom && p[1] < C.top) {
        const L = d3(p, q) || 1; return [p[0] + (p[0] - q[0]) / L * 7, p[1] + (p[1] - q[1]) / L * 7, p[2] + (p[2] - q[2]) / L * 7, p[3]];
      }
    }
    return null;
  };
  const tubeList = [], report = [];
  let bell = null;
  for (const t of tubesIn) {
    const part = t.slide && SLIDES.includes(t.slide) ? t.slide : FIXED, maxR = t.pts.reduce((m, p) => Math.max(m, p[3]), 0), n0 = t.pts.length;
    const jA = joinOf(t, 0), jB = joinOf(t, 1);
    const ghost = (j, own) => j ? (j.step < 0.15 ? j.q : [j.q[0], j.q[1], j.q[2], own[3]]) : null;
    const gA = ghost(jA, t.pts[0]), gB = ghost(jB, t.pts[n0 - 1]);
    let pts = lean(fine(t.pts, gA, gB, maxR > 16));
    const eA = jA ? null : intoCasing(pts[0], pts[1]), eB = jB ? null : intoCasing(pts[pts.length - 1], pts[pts.length - 2]);
    // ... with a thin collar round it where it meets the casing wall (photo A shows one on every port)
    for (const [e, p0, p1] of [[eA, pts[0], pts[1]], [eB, pts[pts.length - 1], pts[pts.length - 2]]]) {
      if (!e) continue;
      const d = V(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize(), r = p0[3];
      pile(FIXED, matOf('brass', t.lit)).rev([[0.6, r - 0.5], [0.6, r + 0.75], [1.1, r + 1.0], [3.4, r + 1.0], [3.9, r + 0.75], [3.9, r - 0.5]], P3(p0), d, { segs: segsFor(r), crease: 40 });
    }
    if (eA) pts = [eA, ...pts];
    if (eB) pts = [...pts, eB];
    const path = pts.map(P3), R = pts.map(p => p[3]), mat = matOf(t.metal, t.lit), segs = segsFor(maxR);
    const before = !eA && gA ? [P3(gA), gA[3]] : null, after = !eB && gB ? [P3(gB), gB[3]] : null;
    let worst = 0; for (let i = 1; i < pts.length - 1; i++) worst = Math.max(worst, turnDeg(pts[i - 1], pts[i], pts[i + 1]));
    report.push({ id: t.id, rings: pts.length, sides: segs, turn: +worst.toFixed(2) });
    if (t.id === 'bell' && H.bell) {
      // sheet brass: the outside, and the inside all the way down (shaded as a hollow: bright rim, dark throat)
      pile(FIXED, mat).sweep(path, R, { segs, before, after });
      pile(FIXED, 'bellIn').sweep(path, R.map(r => Math.max(0.5, r - WALL)), { segs, inside: true });
      const foot = P3(H.bell.foot), rim = P3(H.bell.rim), ax = rim.clone().sub(foot).normalize(), rr = R[R.length - 1];
      pile(FIXED, 'hole').rev([[2, R[0]], [2, 0]], foot, ax, { segs: 48 });          // the way on down into the bottom bow: a dark hole
      // the rim: the flare runs out into a bead rolled round a wire, standing just behind the edge
      const BD = (H.bell.bead || 4) / 2, prof = [];
      for (let k = 0; k <= 24; k++) { const th = -k / 24 * Math.PI * 2; prof.push([-BD * 0.9 + BD * Math.cos(th), rr - BD * 0.2 + BD * Math.sin(th)]); }
      pile(FIXED, mat).rev(prof, rim, ax, { segs, crease: 80 });
      bell = { c: rim, n: ax, r: rr, foot };
    } else {
      const flat = (j, e) => (j && j.step < 0.15) || e ? null : 'flat';
      pile(part, mat).sweep(path, R, { segs, capA: flat(jA, eA), capB: flat(jB, eB), before, after });
    }
    if (!t.inner) tubeList.push({ id: t.id, part, lit: t.lit, maxR, pts: t.pts, kind: kindOf(t.metal, t.lit) });
  }
  // (the mirror rays' stand-ins: as few as will do, since every ray is tried against every one)
  for (let tolK = 1; ; tolK *= 1.25) {
    const keep = refl.length;
    for (const t of tubeList) capsules(t.part, t.pts, t.kind, tolK);
    if (refl.length - keep <= 104 || tolK > 6) break;
    refl.length = keep;
  }

  // the tube a point is on (or just beside): its centre there, its radius, which way it runs
  const tubeAt = (P, reach = 8, only = null) => {
    let best = null, bd = Infinity;
    for (const t of tubesIn) {
      if (t.inner || t.capped) continue;
      if (only && !only(t)) continue;
      for (let i = 0; i < t.pts.length; i++) {
        const q = t.pts[i], d = Math.abs(Math.hypot(q[0] - P.x, q[1] - P.y, q[2] - P.z) - q[3]);
        if (d < bd) { bd = d; best = { t, i }; }
      }
    }
    if (!best || bd > reach) return null;
    const pts = best.t.pts, i = best.i, a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    return { t: best.t, c: P3(pts[i]), r: pts[i][3], dir: V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize() };
  };
  // where the line from a tube's middle toward `other` leaves the tube, and which way is out there
  const footOn = (tb, other) => {
    const out = other.clone().sub(tb.c); out.addScaledVector(tb.dir, -out.dot(tb.dir)).normalize();
    return { at: tb.c.clone().addScaledVector(out, tb.r), out };
  };
  // a round foot soldered to a tube: a low boss whose edge sinks into the tube's curve
  const flange = (p, tb, f, rho, proud = 0.9) => {
    let sink = rho < tb.r ? tb.r - Math.sqrt(tb.r * tb.r - rho * rho) + 0.4 : rho * 0.5;
    if (tb.t.id === 'bell') sink = Math.min(sink, WALL * 0.7);                   // the bell is sheet: nothing may show inside it
    p.rev([[-sink, rho - 0.2], [proud - 0.35, rho], [proud, rho - 0.4], [proud, 0]], f.at, f.out, { segs: segsFor(rho * 1.6) });
  };

  /* ---- rings round the tubes: joints (a band with a thin ring at each edge), sleeves, beads ---- */
  for (const f of H.ferrules || []) {
    const c = P3(f.c), dir = P3(f.dir).normalize(), r = f.r, h = f.h, o = c.clone().addScaledVector(dir, -h / 2);
    const host = tubeAt(c, 8), low = Math.max(0.5, (host ? Math.min(host.r, r - 0.3) : r - 1.4) - 0.8);
    const p = pile(FIXED, matOf(f.metal || 'brass', f.lit)), segs = segsFor(r);
    if (f.kind === 'joint') {
      const e = Math.min(2.6, h * 0.1), up = clamp(r * 0.016, 0.5, 1.0);
      p.rev([[0, low], [0, r + up - 0.25], [0.25, r + up], [e, r + up], [e + 0.35, r], [h - e - 0.35, r], [h - e, r + up], [h - 0.25, r + up], [h, r + up - 0.25], [h, low]], o, dir, { segs, crease: 30 });
    } else if (f.kind === 'bead' || f.kind === 'ring') {
      const prof = [[0, low]]; for (let k = 0; k <= 8; k++) { const th = Math.PI * k / 8; prof.push([h / 2 - h / 2 * Math.cos(th), low + 0.8 + (r - low - 0.8) * Math.sin(th)]); } prof.push([h, low]);
      p.rev(prof, o, dir, { segs, crease: 60 });
    } else {
      p.rev([[0, low], [0, r - 0.3], [0.3, r], [h - 0.3, r], [h, r - 0.3], [h, low]], o, dir, { segs, crease: 30 });
    }
  }

  /* ---- braces ---- */
  for (const b of H.braces || []) {
    const part = b.slide && SLIDES.includes(b.slide) ? b.slide : FIXED, p = pile(part, 'b:plain'), r = b.r || 3.4;
    const A = P3(b.a), Bq = P3(b.b);
    const own = t => (t.slide && SLIDES.includes(t.slide) ? t.slide : FIXED) === part;
    const ends = [[A, Bq], [Bq, A]].map(([P, other]) => { const tb = tubeAt(P, 9, own); return tb ? Object.assign({ tb }, footOn(tb, other)) : { at: P, tb: null, out: P.clone().sub(other).normalize().negate() }; });
    // (a rod that meets the bell's sheet at a slant would show inside the bell: it stops in a small knob on its foot instead)
    const onBell = e => e.tb && e.tb.t.id === 'bell', dip = e => (onBell(e) ? r + 0.9 : -1.2);
    for (const e of ends) if (onBell(e)) ball(p, e.at.clone().addScaledVector(e.out, r + 0.9), r + 0.5, e.out);
    const a = ends[0].at.clone().addScaledVector(ends[0].out, dip(ends[0])), c = ends[1].at.clone().addScaledVector(ends[1].out, dip(ends[1])), ax = c.clone().sub(a), L = ax.length();
    if (L < 1) continue;
    if (b.kind === 'post') {
      // a turned post: slim at its ends, swelling in the middle
      const prof = [[0, 0], [0, r]]; for (let k = 0; k <= 16; k++) { const u = 0.26 + 0.48 * k / 16; prof.push([L * u, r + 1.5 * Math.sin(Math.PI * k / 16) ** 2]); } prof.push([L, r], [L, 0]);
      p.rev(prof, a, ax, { segs: 24, crease: 60 });
    } else p.rev([[0, 0], [0, r], [L, r], [L, 0]], a, ax, { segs: 20 });
    if (b.kind === 'adjustable') {
      // a socket on the slide's side, a small screw through it at mid length, a round flange on the big tube
      p.rev([[0, 0], [0, r + 1.3], [L * 0.5 - 0.5, r + 1.3], [L * 0.5, r + 0.8], [L * 0.5, 0]], a, ax, { segs: 24 });
      const mid = a.clone().addScaledVector(ax, 0.42), side = new THREE.Vector3().crossVectors(ax, AY).normalize();
      cyl(pile(part, 'ns'), mid.clone().addScaledVector(side, -(r + 2.6)), mid.clone().addScaledVector(side, r + 2.6), 1.7, 0.35);
    }
    const foot = { adjustable: [4.6, 7.5], stub: [7, 5], post: [4.6, 4.6], cross: [4.4, 4.4] }[b.kind] || [4.6, 4.6];
    ends.forEach((e, i) => { if (e.tb) flange(p, e.tb, e, Math.min(foot[i], e.tb.r * 0.96)); });
  }
  // the small round solder plates that tie neighbouring slide legs: each lies across the gap between two legs
  for (const d of H.discs || []) {
    const tb = tubeAt(P3(d), 14);
    const z = tb ? tb.c.z + Math.sqrt(Math.max(0, tb.r * tb.r - 5.2 * 5.2)) + 0.6 : d[2] + 6;
    const dome = [[-2.2, 0], [-2.2, 5.2]]; for (let k = 0; k <= 8; k++) { const th = k / 8 * Math.PI / 2; dome.push([0.2 + 1.3 * Math.sin(th), 5.2 * Math.cos(th)]); }
    pile(FIXED, 'b:plain').rev(dome, V(d[0], d[1], z), AZ, { segs: 32, crease: 60 });
  }

  /* ---- the four pistons ---- */
  const valves = [];
  for (const v of H.valves) {
    const n = v.n, lower = n === 4 ? (C.v4lower || 0) : 0, top = C.top - lower, o = V(v.x, 0, v.z), R = C.capR;
    const yb0 = C.capBottom[0], yb1 = C.capBottom[1];
    // the casing: a plain brass barrel between its two caps
    pile(FIXED, 'b:case' + n).rev([[yb1 - 1, C.r - 2], [yb1 - 1, C.r], [top - 12, C.r], [top - 12, C.r - 2]], o, AY, { segs: 64 });
    rc(FIXED, V(v.x, C.bottom, v.z), V(v.x, top, v.z), C.r, K['case' + n], true, true);
    // the top cap: a knurled grip, a smooth shoulder, and a deep open dish round the stem
    const cap = pile(FIXED, 'b:cap' + n);
    cap.rev([[top - 13, C.r - 0.5], [top - 13, R - 0.6], [top - 12.5, R], [top - 6.6, R], [top - 6.2, R - 0.5], [top - 1.3, R - 0.5], [top - 0.35, R - 1.2], [top, R - 2.4], [top, 12], [top - 0.9, 11.2], [top - 4.6, 6.4], [top - 5.2, 4.3]], o, AY,
      { segs: 224, crease: 30, flute: { n: 56, depth: 0.24, above: R - 0.3 } });
    pile(FIXED, 'dark').rev([[top - 5.2, 4.3], [top - 5.2, 0]], o, AY, { segs: 24 });
    // the bottom cap: knurled, with the vent hole in its middle
    cap.rev([[yb0 + 1.1, 2.3], [yb0 + 0.3, 3.3], [yb0, 5], [yb0, R - 1.6], [yb0 + 0.7, R], [yb1 - 0.5, R], [yb1, R - 0.6], [yb1, C.r - 0.5]], o, AY,
      { segs: 224, crease: 30, flute: { n: 56, depth: 0.24, above: R - 0.3 } });
    pile(FIXED, 'dark').rev([[yb0 + 1.1, 0], [yb0 + 1.1, 2.3]], o, AY, { segs: 20 });
    // the piston's stem and finger button (they go down together): a knurled edge, a pearl let into the top
    const bTop = C.buttonTop - lower, bBot = bTop - C.buttonThick, BR = C.buttonR, pp = pile('p' + n, 'b:btn' + n);
    pp.rev([[top - C.stroke - 9, 0], [top - C.stroke - 9, C.stemR], [bBot - 3.2, C.stemR], [bBot - 3.2, 5], [bBot, 5]], o, AY, { segs: 28 });
    pp.rev([[bBot, 5], [bBot, BR - 0.8], [bBot + 0.6, BR], [bTop - 1.0, BR], [bTop - 0.25, BR - 0.6], [bTop, BR - 1.5], [bTop, 9.3]], o, AY,
      { segs: 176, crease: 30, flute: { n: 44, depth: 0.22, above: BR - 0.3 } });
    pile('p' + n, 'pearl').rev([[bTop, 9.3], [bTop + 0.4, 8.6], [bTop + 0.65, 5], [bTop + 0.7, 0]], o, AY, { segs: 40, crease: 60 });
    valves.push({ n, x: v.x, z: v.z, top, bTop });
  }
  // the small turned spacers between neighbouring casings
  for (let i = 0; i + 1 < H.valves.length; i++) {
    const a = H.valves[i], b = H.valves[i + 1];
    for (const y of [627, 548]) cyl(pile(FIXED, 'b:plain'), [a.x, y, a.z], [b.x, y, b.z], 2.6, 0.2);
  }

  /* ---- small parts ---- */
  const X = H.extras || {};
  const hoop = (p, g, stemTo) => {                     // a ring of wire standing in the x-y plane
    const path = []; for (let k = 0; k <= 56; k++) { const th = k / 56 * Math.PI * 2; path.push(V(g.x + g.r * Math.cos(th), g.y + g.r * Math.sin(th), g.z)); }
    p.sweep(path, g.wire, { segs: 16 });
    if (stemTo) { const c = V(g.x, g.y, g.z), d = stemTo.at.clone().sub(c).normalize(); p.sweep([c.clone().addScaledVector(d, g.r - 0.5), stemTo.at.clone().addScaledVector(stemTo.out, -1)], g.wire * 1.05, { segs: 14 }); }
  };
  if (X.pullRing) {
    const g = X.pullRing, c = V(g.x, g.y, g.z), tb = tubeAt(V(g.x, g.y + g.r + 2, g.z), 12, t => t.slide === 'v2');
    hoop(pile('v2', 'b:v2'), g, tb ? footOn(tb, c) : null);
  }
  for (const g of X.strapRings || []) {
    const c = V(g.x, g.y, g.z), tb = tubeAt(c, 40, t => !t.slide && t.pts[0][3] > 12);
    const f = tb ? footOn(tb, c) : null;
    hoop(pile(FIXED, 'b:plain'), g, f);
    if (tb) flange(pile(FIXED, 'b:plain'), tb, f, 5);
  }
  if (X.waterKey) {
    // under the main tuning slide's crook: a silver lever rocking on a brass saddle, a cork over the hole
    const g = X.waterKey, piv = P3(g.pivot), cork = P3(g.cork), tip = P3(g.tip), own = t => t.slide === 'mts';
    const tp = tubeAt(piv, 30, own), tc = tubeAt(cork, 30, own);
    if (tp) { const f = footOn(tp, piv); for (const dz of [-3.6, 3.6]) cyl(pile('mts', 'b:mts'), f.at.clone().addScaledVector(f.out, -1).add(V(0, 0, dz)), piv.clone().add(V(0, 0, dz)).addScaledVector(f.out, 2.2), 1.5, 0.3); }
    cyl(pile('mts', 'silver'), piv.clone().add(V(0, 0, -5.4)), piv.clone().add(V(0, 0, 5.4)), 1.5, 0.3);
    const dn = tc ? footOn(tc, cork).out : V(0, -1, 0);
    const cup = tc ? footOn(tc, cork).at.clone().addScaledVector(dn, 6.2) : cork.clone().addScaledVector(dn, 3.2);
    const lever = [cup, cup.clone().lerp(piv, 0.55).addScaledVector(dn, 0.8), piv.clone().addScaledVector(dn, 2.2), piv.clone().lerp(tip, 0.5).addScaledVector(dn, 1.6), tip];
    const fineL = []; for (let i = 0; i < lever.length - 1; i++) for (let k = 0; k < 6; k++) fineL.push(lever[i].clone().lerp(lever[i + 1], k / 6)); fineL.push(tip.clone());
    pile('mts', 'silver').sweep(fineL, 1.5, { segs: 20, capA: 'round', capB: 'round', up: AZ, wide: i => 2.6 + 1.6 * smooth(fineL.length - 8, fineL.length - 1, i) });
    if (tc) {
      const f = footOn(tc, cork);
      cyl(pile('mts', 'b:mts'), f.at.clone().addScaledVector(f.out, -1), f.at.clone().addScaledVector(f.out, 2.0), 3.6, 0.4);              // the hole's chimney
      cyl(pile('mts', 'cork'), f.at.clone().addScaledVector(f.out, 2.0), f.at.clone().addScaledVector(f.out, 4.4), 4.3, 0.5);
      cyl(pile('mts', 'silver'), f.at.clone().addScaledVector(f.out, 4.0), f.at.clone().addScaledVector(f.out, 6.4), 5.4, 0.7);             // the cup that holds the cork
    }
  }
  if (X.lyre) {
    // the music lyre's holder on the 1st slide's right leg: a small box with a thumb screw
    const g = X.lyre, p = pile(FIXED, 'b:plain'), tb = tubeAt(V(g.x, g.y, g.z - 6), 12);
    const z0 = tb ? tb.c.z + tb.r * 0.72 : g.z - 5;
    p.box(g.x - g.w / 2, g.x + g.w / 2, g.y - g.h / 2, g.y + g.h / 2, z0, z0 + 9.5);
    cyl(p, [g.x + g.w / 2 - 1, g.y, z0 + 5], [g.x + g.w / 2 + 6.5, g.y, z0 + 5], 1.8, 0.2);
    p.rev([[0, 0], [0, 4.2], [0.5, 4.6], [3.2, 4.6], [3.7, 4.2], [3.7, 0]], V(g.x + g.w / 2 + 6, g.y, z0 + 5), AX, { segs: 80, crease: 30, flute: { n: 20, depth: 0.25, above: 4.4 } });
  }
  // the guard plates: thin sheet over the outside of the bottom bow, and a short one on the top bow's left shoulder
  const guard = (id, centre, inset, keep) => {
    const t = tubesIn.find(q => q.id === id); if (!t) return;
    const pts = fine(t.pts, null, null, true).filter(keep); if (pts.length < 4) return;
    const cen = P3(centre), rows = [], COLS = 22;
    pts.forEach((q, i) => {
      const c = P3(q), a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], T = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      const O = c.clone().sub(cen); O.addScaledVector(T, -O.dot(T)).normalize();
      const Bn = new THREE.Vector3().crossVectors(T, O), half = Math.acos(clamp(1 - inset / q[3], -0.2, 1));
      const edge = Math.min(1, i / 3, (pts.length - 1 - i) / 3), row = [];
      for (let k = 0; k <= COLS; k++) {
        const u = k / COLS * 2 - 1, lip = k === 0 || k === COLS, ang = u * half * (lip ? 1.012 : 1), rr = q[3] + (lip ? -0.15 : 0.45 * Math.min(1, edge)) - (edge < 0.01 ? 0.3 : 0);
        row.push(c.clone().addScaledVector(O, rr * Math.cos(ang)).addScaledVector(Bn, rr * Math.sin(ang)));
      }
      rows.push(row);
    });
    pile(FIXED, matOf('brass', t.lit)).grid(rows, p => p.clone().sub(cen));
  };
  guard('bottombow', [0, 228, -4], (X.bowGuard && X.bowGuard.in) || 18, p => p[1] < 214);
  guard('topbow', [-57, 790, -30], 14, p => p[1] > 818 && p[0] < -92 && p[0] > -168);

  /* ---- the mouthpiece: a tuba's (a deep, wide bowl; a thick rim; a small ring where the cup meets the shank), silver ---- */
  let mouth = null;
  if (H.mouthpiece && H.mouthpiece.rim) {
    const m = H.mouthpiece, rim = P3(m.rim), ax = P3(m.into).normalize(), prof = m.profile || [[0, 22.5], [64, 6.5]];
    const rimR = m.rimR || prof[0][1], cupR = m.cupR || rimR * 0.73, end = prof[prof.length - 1][0];
    pile(FIXED, 'hole').rev([[33.5, 4.4], [33.5, 0]].reverse(), rim, ax, { segs: 24 });
    const cup = [[34, 4.2], [31, 5.6], [26, 9], [20, 12.2], [13, 14.6], [7, 15.9], [3, 16.4], [1.2, cupR + 0.4], [0.35, cupR + 1.3], [0, cupR + 2.6]];
    const lip = [[0, rimR - 2.2], [0.5, rimR - 0.6], [1.6, rimR]];
    const body = prof.filter(q => q[0] >= 3).map(q => [q[0], q[1]]);
    // the small ring where the cup runs into the shank
    const k = body.findIndex(q => q[0] >= 36), ringed = k > 0 ? [...body.slice(0, k), [34.6, 8.6], [35.2, 9.6], [37, 9.6], [37.7, 8.2], ...body.slice(k).filter(q => q[0] > 38)] : body;
    pile(FIXED, 'silver').rev([...cup, ...lip, ...ringed, [end, 0]], rim, ax, { segs: 72, crease: 50 });
    const at = d => rim.clone().addScaledVector(ax, d);
    rc(FIXED, at(0.5), at(9), rimR, K.silver, true, true); rc(FIXED, at(9), at(24), 18, K.silver, true, true); rc(FIXED, at(24), at(40), 9.5, K.silver, true); rc(FIXED, at(40), at(end), 6.8, K.silver, true);
    mouth = { rim, ax, len: end };
  }
  // the receiver's stay: a short brass post from the mouthpiece receiver to a round flange on the side of the bell
  // (photographs B and E)
  {
    const rcv = (H.ferrules || []).find(f => f.id === 'receiver');
    if (rcv && H.bell) {
      const P = P3(rcv.c).addScaledVector(P3(rcv.dir).normalize(), rcv.h * 0.18);
      const tb = tubeAt(P, 80, t => t.id === 'bell');
      if (tb) {
        const f = footOn(tb, P), p = pile(FIXED, 'b:plain'), end = P.clone().addScaledVector(f.out, -rcv.r + 1);
        flange(p, tb, f, 15, 1.8);
        const L = end.distanceTo(f.at);
        p.rev([[0, 0], [0, 8.4], [2.2, 7], [L * 0.3, 4.9], [L * 0.75, 4.9], [L, 6], [L, 0]], f.at, end.clone().sub(f.at), { segs: 32, crease: 50 });
      }
    }
  }

  // The fat tubes' own mirror rays skip part of the list: every stubby thing goes last.
  const long = k => !k.big && k.a.distanceTo(k.b) > 14;
  refl.sort((p, q) => long(q) - long(p));
  let cut = refl.findIndex(k => !long(k)); if (cut < 0) cut = refl.length;
  return { piles, refl, skipBell: [cut, refl.length], K, lits, valves, mouth, bell, tubeList, report, slides: SLIDES };
}

/* ------------------------------------------------------------------ *
 *  The viewer
 * ------------------------------------------------------------------ */
const VIEWS = {          // az: round the tuba from the front (0 = the valve slides toward you) toward its right; el: up
  front: { az: 0, el: 0 },
  back: { az: 180, el: 0 },
  player: { az: 160, el: 30 },          // from behind and above, a little to the bell's side: where the player's eyes are, looking down at the pistons
  valves: { az: 14, el: 24, close: true },
  bell: { az: 0, el: 86 },              // down into the bell
  side: { az: -90, el: 0 },             // the left side (the big outer tube)
  bottom: { az: 0, el: -86 },
};
// The metals. The horn's brass is 0xf7d680 (pale gold lacquer); the tuba's is the same clear-lacquered yellow brass.
// The leadpipe is rose (gold) brass: more copper in it. Slide legs and sleeves are nickel silver; the mouthpiece is silver plate.
const BRASS = 0xf7d680, ROSE_BRASS = 0xf6c29c, NICKEL_SILVER = 0xe6decd, SILVER_PLATE = 0xf2f2ef;

// The studio and the mirror shader below are the Virtual Trumpet's and Horn's (horn-3d.js), so the brass are lit and
// mirrored the same way; what differs is noted where it does. If the trumpet's are retuned, copy the change here.
//
// A product photographer's set, written as one GLSL function of direction, so the polished metal can look it up
// exactly (no texture, no blur: reflections stay crisp at any zoom); the same function is also baked into an ordinary
// environment map for the rougher materials (the counterweight, cork, rubber). Direction az = 0 is "toward the
// camera": the set stays put round the camera while the instrument turns in front of it, as on a turntable.
// The set is a white cyclorama: an over-exposed backdrop behind the instrument, a big soft box in front and above
// (the white streak along the upper third of every tube), a white table lit hard from the front (the white streak
// along the lower third), a dimmer camera side and a thin black flag just left of the camera.
const STUDIO_GLSL = `
  float vtBand(float x, float a, float b, float e){ return smoothstep(a - e, a + e, x) * (1.0 - smoothstep(b - e, b + e, x)); }
  float vtStrip(float az, float c, float w, float e){ float x = abs(mod(az - c + 180.0, 360.0) - 180.0); return 1.0 - smoothstep(w - e, w + e, x); }
  float vtCap(vec3 n, float az, float el, float R, float e){ float a = radians(az), b = radians(el); return 1.0 - smoothstep(R - e, R + e, degrees(acos(clamp(dot(n, vec3(sin(a) * cos(b), sin(b), cos(a) * cos(b))), -1.0, 1.0)))); }
  // bl = how many degrees of the room one screen pixel covers in this reflection: every edge is softened by that
  // much, so hairline reflections (a light seen in a tube seen in a tube) fade out instead of breaking into dashes
  // The room is a light tent: big, smooth, glowing surfaces and nothing with an edge. (A highlight a third of a
  // tube's width means a light some 80 to 90 degrees across; everything crisp in a product photo is the instrument
  // mirrored in itself, which the tracer below does.)
  // n = the direction looked in, as seen from where the mirror stands in the room; s = the same direction for a
  // mirror at the middle of the room (used for the light at the instrument's own height, so that it never slides
  // onto the long level tubes); upr = 0 leaves that light out (the bell)
  float vtLobe(vec3 n, float az, float el, float sig){
    float a = radians(az), b = radians(el), d = degrees(acos(clamp(dot(n, vec3(sin(a) * cos(b), sin(b), cos(a) * cos(b))), -1.0, 1.0)));
    return exp(-d * d / (2.0 * sig * sig));
  }
  float vtBackK = 0.0;                                                                           // (the trombone's own: see the end of vtStudio)
  float vtEdgeK = 1.0, vtTubeK = 0.0, vtFrontK = 1.0, vtBellW = 0.0;                              // set per material by the mirror shader (the baked map uses these defaults)
  vec3 vtStudio(vec3 n, vec3 s, float bl, float upr){
    n = normalize(n); s = normalize(s);
    float az = degrees(atan(n.x, n.z));
    vec3 white = vec3(1.0, 0.985, 0.955);
    float ek = vtEdgeK, tk = vtTubeK, bw = vtBellW;
    // the tent's own glow: pale on the camera's side, falling smoothly to warm dark behind the instrument
    vec3 c = mix(vec3(0.43, 0.335, 0.24), white * (0.66 + 0.06 * smoothstep(-70.0, 45.0, az)), smoothstep(-0.95, 0.40, n.z));
    // ... for the long level tubes and the bell (tk = 1) without the mid-greys: tan is gold times grey. There every
    // direction is either bright (clean yellow-gold in the brass, rising to white in the lights) or dark and warm
    // (deep amber-brown), with a definite edge between
    c = mix(c, mix(vec3(0.27, 0.155, 0.07), white * vec3(1.02, 1.0, 0.96), smoothstep(mix(-0.36, -0.82, bw), mix(-0.12, -0.56, bw), n.z)), tk);
    // The lights are soft boxes: flat, with a definite but soft edge (a transition some 6 to 10 % of a tube's
    // width; a hard edge reads as a drawing, an edge half a tube wide as satin paint).
    float up = degrees(atan(n.y, n.z)), ends = (1.0 - smoothstep(0.93, 0.995, abs(n.x))) * mix(1.0, 0.85, smoothstep(0.5, 0.93, abs(n.x)));   // (the long lights run far past the instrument's ends, a little dimmer out there)
    // the long level tubes and the bell (tk = 1) see the lower half of the tent warmer: rich orange-gold below
    c *= mix(vec3(1.0), vec3(0.97, 0.86, 0.66), tk * (1.0 - 0.5 * bw) * vtBand(up, -89.0, -10.0, 6.0));   // (richer below)
    // the key box, overhead, long from left to right. On the valve block (tk = 0): a wide pale stripe. On the level
    // tubes and the bell: a narrow near-white highlight with a thin dark-amber line under it, as in the photos
    vec3 key0 = white * (1.3 + 1.5 * vtBand(up, 57.0, 87.0, 7.0)), key1 = white * (0.95 + 0.45 * bw + 2.4 * vtBand(up, 63.0 - 7.0 * bw, 89.0 + 10.0 * bw, 3.5 * ek + bl));
    c = mix(c, mix(key0, key1, tk), mix(vtBand(up, 47.0, 118.0, 5.0 + bl), vtBand(up, 58.0 - 8.0 * bw, 106.0 + 10.0 * bw, 4.0 * ek + bl), tk) * ends);
    c = mix(c, vec3(0.24, 0.14, 0.06), tk * (0.92 - 0.1 * bw) * vtBand(up, 35.0 - 9.0 * bw, 54.0 - 9.0 * bw, 3.0 * ek + bl) * ends);
    // the white table below and in front (the lighter lower part of every tube), and the dark gap between table
    // and tent (the deep amber line low down)
    c = mix(c, mix(vec3(0.30, 0.215, 0.14), vec3(0.24, 0.14, 0.06), tk), mix(0.62, 0.9, tk) * vtBand(up, -37.0, -21.0, 4.5 * mix(1.0, ek, tk) + bl) * ends);
    c = mix(c, white * 0.92 * mix(vec3(1.0), vec3(1.12, 0.99, 0.80), tk), vtBand(up, -86.0, -40.0, 5.0 * mix(1.0, ek, tk) + bl) * ends);
    // at the instrument's own height (upr): a soft box beside the camera, a hair left of it (the near-white band
    // down the middle of every casing; on the level tubes only a pale line; dimmer still for the nickel, whose
    // flat faces would otherwise all turn white), a second, paler one to the right (the casings' second bright
    // zone) and the gap between them
    float saz = degrees(atan(s.x, s.z)), sel = degrees(asin(clamp(s.y, -1.0, 1.0))), sb = min(bl, 2.5);   // (little softening with distance: a casing a few pixels wide keeps its white stripe)
    float nk = step(vtFrontK, 0.99);                                               // nickel and silver
    c = mix(c, white * mix(2.8 * vtFrontK, 1.7, tk), upr * vtStrip(saz, -5.0 - 15.0 * nk, 14.0, 4.5 + 8.0 * nk + sb) * vtBand(sel, -12.0 - 6.0 * nk, 8.0 + 6.0 * nk, 4.0 + 5.0 * nk + sb));
    c = mix(c, vec3(0.30, 0.285, 0.27), 0.85 * nk * vtLobe(n, 7.0, 1.0, 10.0));   // (nickel only) the camera's own dark corner: a flat polished face turned to the camera is never a blank white disc
    c *= 1.0 - mix(0.22, 0.62, tk) * upr * vtStrip(saz, 22.0, 6.0, 4.5 + sb) * vtBand(sel, -34.0, 26.0, 6.0 + sb);
    c = mix(c, white * 0.90, upr * vtStrip(saz, 60.0, 24.0, 6.0 + sb) * vtBand(sel, -40.0, 30.0, 7.0 + sb));
    // The trombone's own. Its long tubes can point straight at the camera (Player's view, Bell), and a tube seen
    // nearly end-on mirrors only what is straight behind the instrument: the dark that draws every tube's edge in
    // the side views. So as the instrument turns end-on (vtBackK, 0 to 1) a lit backdrop comes up behind it: white,
    // brighter above, with one dark line across at the camera's height (a tube pointing at the camera then shows a
    // highlight, a dark line and a bright side, as a level one does).
    float bd = degrees(acos(clamp(-n.z, -1.0, 1.0))), bel = degrees(asin(clamp(n.y, -1.0, 1.0)));
    vec3 wall = mix(white * vec3(1.0, 0.97, 0.90) * (0.95 + 0.75 * vtBand(bel, 7.0, 24.0, 3.0 + bl)), vec3(0.25, 0.145, 0.065), 0.92 * vtBand(bel, -5.0, 2.0, 1.6 + bl));
    c = mix(c, wall, vtBackK * (1.0 - smoothstep(36.0, 48.0, bd)));
    return c;
  }`;

function studioScene() {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(60, 64, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { rot: { value: roomTurn(new THREE.Matrix3()) } },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'varying vec3 d; uniform mat3 rot;' + STUDIO_GLSL + ' void main(){ vec3 r = rot * d; gl_FragColor = vec4(vtStudio(r, r, 0.0, 1.0), 1.0); }',
  })));
  return s;
}
// The camera stands ROOM_PITCH degrees above the set's level (where the reference photos' cameras stood), from
// whatever side the instrument is looked at: this turns a direction in the camera's frame into the set's.
const ROOM_PITCH = 7;
function roomTurn(m) { const a = ROOM_PITCH * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return m.set(1, 0, 0, 0, c, s, 0, -s, c); }

// What the polished metal runs instead of the plain environment lookup: the mirror ray is first tested against the
// instrument's own tubes (a short list of capsules and flat-ended cylinders, in a small float texture), so the bell
// shows the slide that runs past it, tubes show each other, and brass seen in brass comes out the deep orange it is
// in the photos. Up to two bounces; whatever the ray escapes to is the studio above. Each tube in the list carries
// the number of its metal (vtTint), so a stretch of tubing that has taken a note's colour is mirrored in that colour.
const TRACE_GLSL = `
  uniform highp sampler2D vtCaps;
  uniform vec3 vtTint[24];
  uniform float vtCool, vtPix, vtUpright, vtDeep, vtBlob, vtWave, vtEdge, vtTube, vtFront, vtFar, vtBellR, vtBack, vtCurve;
  uniform vec3 vtBellC, vtBellA, vtMid;   // the bell's rim (its middle), its axis (out of the mouth); the middle of the set
  uniform vec2 vtSkip;
  uniform mat3 vtRot;
  uniform mat4 vtLocal;                    // the room's frame -> this part's own (the ripple in the brass rides on the part)
  ${STUDIO_GLSL}
  #if VT_TRACE == 1
  // ray against a tube from pa along the unit axis ax for len, radius ra; round ends, or flat ones (flt).
  // Worked in the plane across the axis, which keeps the numbers small enough for 32-bit floats near a graze.
  // pen = how deep the ray cuts into the tube (0 = a graze, 1 = through the axis)
  float vtHit(vec3 ro, vec3 rd, vec3 pa, vec3 ax, float len, float ra, bool flt, out float pen){
    pen = 1.0;
    vec3 oa = ro - pa;
    float rdA = dot(rd, ax), oaA = dot(oa, ax);
    vec3 rdP = rd - ax * rdA, oaP = oa - ax * oaA;
    float a = dot(rdP, rdP), b = dot(rdP, oaP), c = dot(oaP, oaP) - ra * ra;
    float h = b * b - a * c;
    if (h < 0.0 || a < 1e-7) return -1.0;
    h = sqrt(h);
    float t = (-b - h) / a;
    float y = oaA + t * rdA;
    if (y > 0.0 && y < len){ pen = 1.0 - sqrt(max(ra * ra - h * h / a, 0.0)) / ra; return t; }
    if (flt) {
      float tc = ((y < 0.0 ? 0.0 : len) - oaA) / rdA;
      return abs(b + a * tc) < h ? tc : -1.0;
    }
    vec3 oc = y <= 0.0 ? oa : oa - ax * len;
    float b2 = dot(rd, oc), h2 = b2 * b2 - dot(oc, oc) + ra * ra;
    return h2 > 0.0 ? -b2 - sqrt(h2) : -1.0;
  }
  vec3 vtNormalAt(vec3 p, vec3 pa, vec3 ax, float len, float ra, bool flt){
    vec3 q = p - pa;
    float h = dot(q, ax);
    if (!flt) h = clamp(h, 0.0, len);
    vec3 rad = q - h * ax;
    if (flt && dot(rad, rad) < ra * ra * 0.985) return ax * sign(h - 0.5 * len);
    return normalize(rad);
  }
  #endif
  float vtUpr = 1.0;
  vec3 vtRoom(vec3 d, vec3 s, float bl){                                                  // nickel and silver see the room with less of its warmth and more contrast: plain mirrors, near-black to white
    vec3 e = vtStudio(d, s, bl, vtUpr);
    if (vtCool > 0.0){ e = mix(e, vec3(dot(e, vec3(0.3, 0.59, 0.11))), vtCool); e = 0.75 * pow(e / 0.75, vec3(vtCurve)) + 0.05; }   // (vtCurve: 2 for the plated metals; the nickel silver's own is gentler, or its sleeves go flat grey seen end-on)
    return e;
  }
  // (vtMid, vtFar: the middle of the set and how far off its walls are. The set is a room, not the sky: what a tube
  // sees shifts along its length)
  #if VT_TRACE == 1
  // follow one mirror ray: up to two bounces off the tubes, then the room. bl = softening for the room lookup,
  // px = the size of one pixel out here (mm)
  vec3 vtTrace(vec3 ro, vec3 rd, float bl, float px, float fan, out bool any){
    vec3 thr = vec3(1.0), acc = vec3(0.0); float wgt = 1.0, top = 1e3;
    any = false;
    for (int bounce = 0; bounce < 2; bounce++){
      float tMin = 1e9, pen = 1.0, pn; int hit = -1;
      for (int i = 0; i < VT_N; i++){
        if (float(i) >= vtSkip.x && float(i) < vtSkip.y) continue;
        vec4 A = texelFetch(vtCaps, ivec2(i, 0), 0), B = texelFetch(vtCaps, ivec2(i, 1), 0);
        float t = vtHit(ro, rd, A.xyz, B.xyz, abs(B.w), A.w, B.w < 0.0, pn);
        if (t > 0.02 && t < tMin){ tMin = t; hit = i; pen = pn; }
      }
      if (hit < 0) break;
      any = true;
      vec4 A = texelFetch(vtCaps, ivec2(hit, 0), 0), B = texelFetch(vtCaps, ivec2(hit, 1), 0);
      // a ray that only grazes a tube is shared between the tube and what lies past it: the outline of every
      // mirrored tube is a soft step about a pixel wide (sized from how far one pixel's ray fans out by the time
      // it gets there), not a hard one; a mirrored tube thinner than a pixel fades out
      float thin = (px + tMin * fan) / A.w;                                       // 1 / (how many pixels wide this tube is in the mirror); fan = how fast neighbouring pixels' rays part
      float cov = smoothstep(0.0, max(clamp(thin, 0.06, 1.6), vtBlob), pen) ;
      if (cov < 0.999) acc += wgt * (1.0 - cov) * thr * min(vtRoom(vtRot * (rd * vtFar + ro - vtMid), vtRot * rd, bl + 4.0), vec3(top));
      top = min(top, mix(1.7, 0.64, smoothstep(0.004, 0.03, thin)));               // a light seen in a mirrored tube is a hairline: hold it down, or it breaks into dots (and brass seen in brass reads as the deep orange of the photos)
      if (vtBlob > 0.0) top = min(top, 1.25);                                     // in the bell a mirrored tube is gold to amber: never white, never near-black
      wgt *= cov;
      vec3 tint = vtTint[int(texelFetch(vtCaps, ivec2(hit, 2), 0).x + 0.5)];
      if (vtBlob > 0.0) return acc + wgt * mix(vec3(1.0), tint, 0.4) * 0.92;                        // in the bell: a smooth golden shape, as in the photos (the detail inside it only ever looked like damage)
      vec3 p = ro + rd * tMin, n = vtNormalAt(p, A.xyz, B.xyz, abs(B.w), A.w, B.w < 0.0);
      thr *= tint * vtDeep;
      if (bounce == 1) return acc + wgt * thr * vec3(0.42, 0.35, 0.28) * (1.0 + 0.9 * step(0.05, vtBlob));           // caught between two tubes: the bounces after this are not followed; what comes back is dim
      ro = p + n * 0.4; rd = reflect(rd, n); bl = max(bl * 1.6 + 1.0, min(VT_SOFT * thin, 60.0));   // a tube a few pixels wide holds the whole room: soften to match
    }
    return acc + wgt * thr * min(vtRoom(vtRot * (rd * vtFar + ro - vtMid), vtRot * rd, bl), vec3(top));
  }
  #endif
  bool vtHave = false; vec3 vtCache = vec3(0.0);
  vec3 vtRadiance(vec3 rd, vec3 viewNormal){
    if (vtHave) return vtCache;
    vec3 nW = inverseTransformDirection(viewNormal, viewMatrix);
    vec3 ro = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz + nW * 1.3;
    float lift = dot(rd, nW);                                                     // along a tube's outline the smoothed normal can lean away from the eye:
    if (lift < 0.03) rd = normalize(rd + nW * (0.03 - lift));                     // never let the mirror ray dive back into its own tube
    vec3 bq = ro - vtBellC;
    float back = -dot(bq, vtBellA);                                               // how far back from the bell's rim, along its axis
    vtUpr = vtUpright < 0.0 ? smoothstep(92.0, 175.0, back) : vtUpright;          // (the bell: that light fades out toward the flare)
    vtEdgeK = vtEdge; vtTubeK = vtTube; vtFrontK = vtFront; vtBellW = step(0.05, vtBlob); vtBackK = vtBack;
    if (vtWave > 0.0){
      vec3 w = (vtLocal * vec4(ro, 1.0)).xyz * 0.11;
      rd = normalize(rd + vtWave * (vec3(sin(w.y * 1.3 + w.z * 0.7 + 1.0) + sin(w.x * 0.9 - w.y * 0.5), sin(w.x * 1.1 + w.z * 1.7 + 2.0) + sin(w.y * 0.6 + w.x * 0.4 + 0.5), sin(w.z * 1.2 + w.y * 0.8 + 4.0) + sin(w.x * 0.7 - w.z * 0.9)) * mat3(vtLocal)));
    }
    vec3 look = vtRot * (rd * vtFar + ro - vtMid);
    float bl = clamp(degrees(length(fwidth(normalize(look)))) * 0.7, 0.0, 12.0);  // how much of the room one pixel covers in this mirror
    #ifdef VT_INSIDE
    // inside the flare the studio is mirrored once, softly (the hollow blurs it), then dimmed and reddened toward
    // the throat by the shading baked into the vertex colours: deep in there brass sees only more brass, and the
    // throat is a dark hole
    // (now: a ray that leaves through the mouth shows the room, crisp; one that does not meets the wall opposite,
    // brass seen in brass, darker the deeper in)
    float den = dot(rd, vtBellA), qx = back / max(den, 1e-3);
    vec3 hp = bq + rd * qx;
    float qr = den > 1e-3 ? length(hp - vtBellA * dot(hp, vtBellA)) / vtBellR : 4.0;
    float outW = 1.0 - smoothstep(0.45, 1.1, qr);                                 // no border: the far wall comes in gradually
    // darker the narrower it gets: the throat ends in a deep brown hole, as it does when you look into a real bell;
    // and deeper = more gold: light that has bounced off brass twice
    float rn = length(bq + vtBellA * back) / vtBellR;
    float kk = pow(0.02 + 0.26 * smoothstep(0.12, 0.41, rn) + 0.32 * smoothstep(0.36, 0.76, rn) + 0.40 * smoothstep(0.72, 0.99, rn), 0.6);
    vec3 vc = vec3(kk, kk * (0.88 + 0.12 * kk * kk), kk * (0.66 + 0.34 * kk * kk));
    float deepK = smoothstep(0.25, 0.95, vc.r);
    vec3 wall = vtTint[3] * vec3(0.66, 0.52, 0.37) * mix(0.4, 1.0, deepK);
    vtCache = vc * mix(vtTint[3] * vtTint[3] * 1.5, vec3(1.0), deepK) * max(mix(wall, min(vtRoom(look, vtRot * rd, max(bl, 4.0)), vec3(5.0)), outW), vec3(1.45, 1.40, 1.30) * smoothstep(0.84, 0.995, vc.r));   // (and the last stretch before the rim always catches the tent: a bright zone all the way round)
    #elif VT_TRACE == 1
    float px = length(vViewPosition) * vtPix;
    bool any;
    vtCache = vtTrace(ro, rd, bl, px, clamp(length(fwidth(rd)), 0.0, 0.5), any);
    if (vtBlob > 0.0 && any) vtCache = max(vtCache, vec3(0.34, 0.24, 0.13));
    if (vtBlob > 0.0) vtCache = min(vtCache, vec3(1.42, 1.38, 1.30));   // (the horn's own: its flare is a broad, nearly flat face that would mirror a whole light and burn out)
    #else
    vtCache = vtRoom(look, vtRot * rd, bl);
    if (vtBlob > 0.0) vtCache = min(vtCache, vec3(1.42, 1.38, 1.30));
    #endif
    vtHave = true;
    return vtCache;
  }`;
const CSS = `
.vtb3{position:absolute;inset:0;overflow:hidden;touch-action:none}
.vtb3 canvas{display:block;width:100%;height:100%;outline:none}
.vtb3 svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.vtb3 svg .rail{stroke:#9ca3af;stroke-width:2;stroke-linecap:round}
.vtb3 svg .tick{stroke:#4b5563;stroke-width:1.5}
.vtb3 svg .num{font:700 14px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#4b5563;text-anchor:middle}
.vtb3 svg .now circle{fill:#1f2937}.vtb3 svg .now text{fill:#fff}
.vtb3 svg .short rect{fill:#1f2937}.vtb3 svg .short text{fill:#fff;font-size:12px}
.vtb3 svg .hand{stroke:#1f2937;stroke-width:1.5;stroke-dasharray:4 3}
.vtb3 svg .tag rect{fill:#fff;stroke:rgba(31,41,55,.32);stroke-width:1.2}
.vtb3 svg .tag text{font:600 12.5px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#1f2937;text-anchor:middle}
.vtb3 svg .lead{stroke:#1f2937;stroke-width:1.1;stroke-opacity:.7}
.vtb3 svg .dot{fill:#1f2937}
.vtb3 svg .fing circle{fill:#fff;stroke:rgba(31,41,55,.55);stroke-width:1.4}
.vtb3 svg .fing text{font:700 13px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#1f2937;text-anchor:middle}
.vtb3 svg .fing.down circle{fill:#1f2937}.vtb3 svg .fing.down text{fill:#fff}
`;
const SVGNS = 'http://www.w3.org/2000/svg';
const el = (name, attrs, parent) => { const e = document.createElementNS(SVGNS, name); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

export function createTuba(container, options = {}) {
  const H = globalThis.TubaShape;
  if (!H || !H.tubes) throw new Error('tuba-3d: tuba-shape.js (TubaShape) must be loaded first');
  const opt = Object.assign({ labels: 'off', view: 'front', light: 'all' }, options);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opt.shot });   // throws where there is no WebGL
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = FILM ? THREE.CustomToneMapping : THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  if (!document.getElementById('vtb3-css')) { const st = document.createElement('style'); st.id = 'vtb3-css'; st.textContent = CSS; document.head.appendChild(st); }
  const root = document.createElement('div');
  root.className = 'vtb3';
  root.appendChild(renderer.domElement);
  const overlay = el('svg', { 'aria-hidden': 'true' }, root);
  container.appendChild(root);

  const scene = new THREE.Scene();
  {
    const pmrem = new THREE.PMREMGenerator(renderer), st = studioScene();
    scene.environment = pmrem.fromScene(st, 0.012, 0.1, 200).texture;
    st.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    pmrem.dispose();
  }
  // Two cameras (the trombone's way): `eye` is moved about and never drawn from; `camera` draws and never moves, and
  // the instrument is put where the eye would see it (`view`). So the studio stays still round the camera.
  const camera = new THREE.PerspectiveCamera(16, 2, 50, 40000);
  const eye = new THREE.PerspectiveCamera(16, 2, 50, 40000);
  const view = new THREE.Group();
  view.matrixAutoUpdate = false;
  scene.add(view);

  /* ---- the model ---- */
  const built = buildParts(H), K = built.K, NV = built.valves.length;
  const brassHex = opt.brass ? parseInt(opt.brass, 16) : BRASS;
  const lacquered = hex => new THREE.MeshPhysicalMaterial({ color: hex || brassHex, metalness: 1, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02 });
  const nickel = () => new THREE.MeshPhysicalMaterial({ color: NICKEL_SILVER, metalness: 1, roughness: 0.04, clearcoat: 0.5, clearcoatRoughness: 0.03 });
  const M = {
    bellIn: new THREE.MeshPhysicalMaterial({ color: brassHex, metalness: 1, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03 }),   // inside the bell
    ns: nickel(),
    silver: new THREE.MeshPhysicalMaterial({ color: SILVER_PLATE, metalness: 1, roughness: 0.03 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1d1a17, metalness: 0, roughness: 0.6 }),
    pearl: new THREE.MeshPhysicalMaterial({ color: 0xf1ede2, metalness: 0, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.9 }),
    cork: new THREE.MeshStandardMaterial({ color: 0xb9774a, metalness: 0, roughness: 0.85 }),
    hole: new THREE.MeshBasicMaterial({ color: 0x150c05 }),
    'b:plain': lacquered(),
  };
  for (const n of built.lits) M['b:' + n] = lacquered();
  const matFor = name => M[name] || (M[name] = /^b:/.test(name) ? lacquered() : /^r:/.test(name) ? lacquered(ROSE_BRASS) : nickel());

  const model = new THREE.Group();
  const groups3 = {};                              // one group for each rigid part
  const G = part => { let g = groups3[part]; if (!g) { g = groups3[part] = new THREE.Group(); g.name = part; g.matrixAutoUpdate = false; model.add(g); } return g; };
  G(FIXED);
  let triangles = 0;
  for (const p of built.piles.values()) {
    if (!p.idx.length) continue;
    const m = new THREE.Mesh(p.geometry(), matFor(p.mat)); m.name = p.part + ' ' + p.mat;
    G(p.part).add(m); triangles += p.idx.length / 3;
  }
  view.add(model);

  /* ---- the polished metal: mirrored in the studio and in the instrument itself ---- */
  const bellC0 = built.bell ? built.bell.c : V(172, 1018, 0), bellN0 = built.bell ? built.bell.n : V(0, 1, 0), bellR0 = built.bell ? built.bell.r : 221.5;
  const tracer = (() => {
    const list = built.refl, N = Math.max(1, list.length), data = new Float32Array(N * 12);
    const tex = new THREE.DataTexture(data, N, 3, THREE.RGBAFormat, THREE.FloatType);
    tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    const NT = 24, tintOf = [];
    built.lits.forEach(n => (tintOf[K[n]] = M['b:' + n]));
    for (let n = 1; n <= NV; n++) tintOf[K['case' + n]] = matFor('b:case' + n);
    tintOf[K.ns] = M.ns; tintOf[K.silver] = M.silver; tintOf[K.plain] = M['b:plain']; tintOf[K.rose] = matFor('r:leadpipe');
    const U = {
      vtCaps: { value: tex }, vtPix: { value: 0.001 }, vtRot: { value: roomTurn(new THREE.Matrix3()) }, vtFar: { value: 2400 }, vtMid: { value: V(0, 0, 0) },
      vtBellC: { value: V(0, 0, 0) }, vtBellA: { value: V(1, 0, 0) }, vtBellR: { value: bellR0 }, vtBack: { value: 0 },
      vtTint: { value: Array.from({ length: NT }, () => V(0.03, 0.03, 0.03)) },
    };
    const tubeLike = { upright: 1, edge: 1, tube: 1, front: 1, deep: 1, cool: 0, blob: 0, wave: 0.0045 };
    const plated = { upright: 1, edge: 1, tube: 0, front: 0.6, deep: 1, cool: 0.25, blob: 0, wave: 0, curve: 2 };
    const nsLike = { ...plated, tube: 0.6, cool: 0.6, curve: 1.35 };
    const cfg = new Map();
    const configure = (name, m) => {
      if (cfg.has(m) || name === 'dark' || name === 'pearl' || name === 'cork' || name === 'hole') return;
      if (name === 'bellIn') cfg.set(m, { upright: 0, edge: 1, tube: 0, front: 1, deep: 1, cool: 0, blob: 0, wave: 0, inside: true });
      // the bell mirrors the studio only: the valve tubing mirrored in so broad a face came out as shards
      else if (name === 'b:bell') cfg.set(m, opt.bellMirror !== 'hard' ? { upright: -1, edge: 3.2, tube: 0.72, front: 1, deep: 0.92, cool: 0, blob: 0.62, wave: 0, noTrace: true } : { ...tubeLike, upright: -1, edge: 1.6, wave: 0, noTrace: true });
      // the fat branches too: polished, but the slim tubing mirrored in them through a few stand-in cylinders came out as jagged patches (outside review)
      else if (/^b:(topbow|bigleft|bottombow|backbow)$/.test(name)) cfg.set(m, { ...tubeLike, noTrace: true });
      else if (/^b:(valves|case\d|cap\d|btn\d)$/.test(name)) cfg.set(m, { ...tubeLike, tube: 0.35, wave: 0 });
      else if (/^[br]:/.test(name)) cfg.set(m, { ...tubeLike, own: built.slides.includes(name.slice(2)) ? name.slice(2) : null });
      else if (name === 'silver') cfg.set(m, plated);
      else cfg.set(m, nsLike);
    };
    for (const [name, m] of Object.entries(M)) configure(name, m);
    for (const c of cfg.values()) c.local = { value: new THREE.Matrix4() };
    const target = 'vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;';
    const chunk = THREE.ShaderChunk.envmap_physical_pars_fragment || '';
    const usable = chunk.includes(target) && renderer.capabilities.isWebGL2 !== false && list.length > 0;
    let level = 'plain';
    const set = q => {
      q = usable && (q === 'high' || q === 'low') ? q : 'plain';
      if (q === level) return;
      level = q;
      for (const [m, c] of cfg) {
        if (q === 'plain') { m.onBeforeCompile = () => {}; m.customProgramCacheKey = () => 'vtb-plain'; delete m.defines.VT_N; delete m.defines.VT_TRACE; delete m.defines.VT_INSIDE; delete m.defines.VT_SOFT; }
        else {
          m.defines.VT_N = N; m.defines.VT_TRACE = q === 'high' && !c.noTrace ? 1 : 0; m.defines.VT_SOFT = '90.0'; if (c.inside) m.defines.VT_INSIDE = 1;
          m.customProgramCacheKey = () => 'vtu-studio';
          m.onBeforeCompile = sh => {
            Object.assign(sh.uniforms, U, {
              vtUpright: { value: c.upright }, vtEdge: { value: c.edge }, vtTube: { value: c.tube }, vtFront: { value: c.front }, vtDeep: { value: c.deep },
              vtCool: { value: c.cool }, vtCurve: { value: c.curve || 2 }, vtBlob: { value: c.blob }, vtWave: { value: opt.wave === false ? 0 : c.wave },
              vtSkip: { value: new THREE.Vector2(c.skip ? c.skip[0] : -1, c.skip ? c.skip[1] : -1) }, vtLocal: c.local,
            });
            sh.fragmentShader = sh.fragmentShader.replace('#include <envmap_physical_pars_fragment>', TRACE_GLSL + '\n' + chunk.replace(target, 'return vtRadiance( reflectVec, normal ) * envMapIntensity;'));
          };
        }
        m.needsUpdate = true;
      }
    };
    const a = V(0, 0, 0), b = V(0, 0, 0), CENTRE = V(0, 520, 0);
    const aim = () => {
      for (let i = 0; i < list.length; i++) {
        const k = list[i], m = G(k.own).matrixWorld;
        a.copy(k.a).applyMatrix4(m); b.copy(k.b).applyMatrix4(m).sub(a);
        const len = b.length() || 1e-3; b.multiplyScalar(1 / len);
        data.set([a.x, a.y, a.z, k.r], i * 4);
        data.set([b.x, b.y, b.z, k.flat ? -len : len], (N + i) * 4);
        data[(2 * N + i) * 4] = k.kind;
      }
      tex.needsUpdate = true;
      U.vtMid.value.copy(CENTRE).applyMatrix4(model.matrixWorld);
      const fm = G(FIXED).matrixWorld;
      U.vtBellC.value.copy(bellC0).applyMatrix4(fm);
      U.vtBellA.value.copy(bellN0).transformDirection(fm);
      // seen from above or below, the tuba's long tubes point at the camera: bring up the lit backdrop (see vtStudio)
      U.vtBack.value = smooth(0.72, 0.95, Math.abs(a.set(0, 1, 0).transformDirection(model.matrixWorld).z));
      for (const c of cfg.values()) c.local.value.copy(G(c.own || FIXED).matrixWorld).invert();
      tintOf.forEach((m, i) => { if (m) U.vtTint.value[i].set(m.color.r, m.color.g, m.color.b); });
      U.vtTint.value[K.ns].multiplyScalar(0.92); U.vtTint.value[K.silver].multiplyScalar(0.9);
      U.vtPix.value = 2 / (camera.projectionMatrix.elements[5] * Math.max(1, renderer.domElement.height));
    };
    return { set, aim, uniforms: U, get level() { return level; }, count: list.length, dispose() { tex.dispose(); } };
  })();
  let shaderFailed = false, slow = 0, autoLow = false;
  renderer.debug.onShaderError = (gl, program, vs, fs) => {
    if (shaderFailed) return;
    shaderFailed = true;
    console.warn('Virtual Tuba: the reflection shader did not compile here; using plain reflections. ' + (gl.getProgramInfoLog(program) || '') + ' ' + (gl.getShaderInfoLog(fs) || '').slice(0, 600));
  };
  tracer.set(opt.reflections === 'plain' ? 'plain' : opt.reflections === 'low' || opt.reflections === false ? 'low' : 'high');

  /* ---- what moves ---- */
  // pistons: a spring each (the trumpet's: quick down, a little slower back). x = 0 up, 1 down.
  const STROKE = H.casing.stroke || 19.5;
  const valves = built.valves.map(() => ({ x: 0, v: 0, to: 0 }));
  // slides: how far each is out just now (0 to 1 of its full pull), and where it is going. All five pull straight down.
  const pulls = {};
  for (const s of H.slides || []) pulls[s.id] = { out: s.out, x: 0, to: 0 };
  function place() {
    for (const [id, s] of Object.entries(pulls)) G(id).matrix.makeTranslation(0, -s.x * s.out, 0);
    built.valves.forEach((v, i) => G('p' + v.n).matrix.makeTranslation(0, -valves[i].x * STROKE, 0));
    model.updateMatrixWorld(true);
  }
  place();

  /* ---- what the camera has to fit ---- */
  const cloud = [];
  {
    const v = new THREE.Vector3();
    model.updateMatrixWorld(true);
    model.traverse(o => {
      if (!o.isMesh || !o.geometry.attributes.position) return;
      const p = o.geometry.attributes.position, every = Math.max(1, Math.floor(p.count / 260));
      for (let i = 0; i < p.count; i += every) cloud.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).clone());
    });
  }
  const box = cloud.reduce((b, p) => { b.x0 = Math.min(b.x0, p.x); b.x1 = Math.max(b.x1, p.x); b.y0 = Math.min(b.y0, p.y); b.y1 = Math.max(b.y1, p.y); b.z0 = Math.min(b.z0, p.z); b.z1 = Math.max(b.z1, p.z); return b; },
    { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity });
  // the Valves view frames the pistons and the slides' elbows only
  const cloudValves = [];
  { const c = H.casing, xs = H.valves.map(v => v.x), zs = H.valves.map(v => v.z);
    for (const x of [Math.min(...xs) - 48, Math.max(...xs) + 70]) for (const y of [c.bottom - 78, c.buttonTop + 10]) for (const z of [Math.min(...zs) - 60, Math.max(...zs) + 62]) cloudValves.push(V(x, y, z)); }

  /* ---- the soft shadow on the table under it (the trumpet's): the footprint seen from above, blurred ---- */
  let stamp = 0, baked = -1;
  const shadow = (() => {
    const W = 1024, H2 = 768, cx = (box.x0 + box.x1) / 2, cz = (box.z0 + box.z1) / 2;
    const halfW = Math.max((box.x1 - box.x0) / 2 + 160, ((box.z1 - box.z0) / 2 + 150) * W / H2), halfH = halfW * H2 / W;
    const floorY = box.y0 - 14;
    const rtA = new THREE.WebGLRenderTarget(W, H2, { depthBuffer: false }), rtB = new THREE.WebGLRenderTarget(W, H2, { depthBuffer: false });
    const cam = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 1, 2400);
    cam.position.set(cx, floorY + 1400, cz); cam.up.set(0, 0, -1); cam.lookAt(cx, 0, cz); cam.updateMatrixWorld(true);
    const sil = new THREE.ShaderMaterial({
      uniforms: { y0: { value: floorY } }, depthTest: false, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: 'varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'varying float h; void main(){ float k = 1.0 - 0.8 * smoothstep(0.0, 700.0, h); gl_FragColor = vec4(k, k, k, 1.0); }',
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: { tex: { value: null }, dir: { value: new THREE.Vector2() } }, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `varying vec2 u; uniform sampler2D tex; uniform vec2 dir;
        void main(){ float s = 0.0, w = 0.0; for (int i = -8; i <= 8; i++){ float f = float(i); float g = exp(-f*f/18.0); s += texture2D(tex, u + dir * f).r * g; w += g; } gl_FragColor = vec4(vec3(s / w), 1.0); }`,
    }));
    const qScene = new THREE.Scene(); qScene.add(quad); const qCam = new THREE.Camera();
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2, halfH * 2), new THREE.ShaderMaterial({
      uniforms: { tex: { value: rtA.texture }, k: { value: 0.3 } }, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'varying vec2 u; uniform sampler2D tex; uniform float k; void main(){ float a = texture2D(tex, u).r; a = a*a*(3.0-2.0*a); vec2 e = smoothstep(0.0, 0.12, u) * smoothstep(0.0, 0.12, 1.0 - u); gl_FragColor = vec4(0.07, 0.05, 0.03, a * k * e.x * e.y); }',
    }));
    plane.rotation.x = -Math.PI / 2; plane.position.set(cx, floorY, cz); plane.renderOrder = -1; plane.name = 'shadow';
    view.add(plane);
    const keep = new THREE.Matrix4(), tint = new THREE.Color();
    const bake = () => {
      baked = stamp;
      const tm = renderer.toneMapping, alpha = renderer.getClearAlpha(); renderer.getClearColor(tint);
      keep.copy(view.matrix); view.matrix.identity(); scene.updateMatrixWorld(true);
      renderer.toneMapping = THREE.NoToneMapping;
      plane.visible = false; scene.overrideMaterial = sil;
      renderer.setRenderTarget(rtA); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, cam);
      scene.overrideMaterial = null; plane.visible = true;
      const u = quad.material.uniforms;
      for (const r of [5, 2.4, 1.2]) {
        u.tex.value = rtA.texture; u.dir.value.set(r / W, 0); renderer.setRenderTarget(rtB); renderer.render(qScene, qCam);
        u.tex.value = rtB.texture; u.dir.value.set(0, r / H2); renderer.setRenderTarget(rtA); renderer.render(qScene, qCam);
      }
      renderer.setRenderTarget(null); renderer.setClearColor(tint, alpha); renderer.toneMapping = tm;
      view.matrix.copy(keep); scene.updateMatrixWorld(true);
    };
    return { plane, bake, stale: () => baked !== stamp, floorY,
      dispose() { rtA.dispose(); rtB.dispose(); sil.dispose(); quad.geometry.dispose(); quad.material.dispose(); plane.geometry.dispose(); plane.material.dispose(); } };
  })();

  /* ---- the camera ---- */
  const controls = new OrbitControls(eye, renderer.domElement);
  controls.enableDamping = false;
  controls.enablePan = false;
  controls.rotateSpeed = 0.9;
  controls.zoomSpeed = 0.9;
  controls.autoRotateSpeed = 1.6;
  const RAD = Math.PI / 180;
  const dirOf = (az, elv) => V(Math.sin(az * RAD) * Math.cos(elv * RAD), Math.sin(elv * RAD), Math.cos(az * RAD) * Math.cos(elv * RAD));
  let width = 0, height = 0, cssScale = 1, labelMode = 'off';
  function fit(az, elv, only) {
    const d = dirOf(az, elv), right = new THREE.Vector3().crossVectors(AY, d).normalize(), up = new THREE.Vector3().crossVectors(d, right);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    const pts = only || cloud;
    for (const p of pts) {
      const x = p.dot(right), y = p.dot(up), z = p.dot(d);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
    }
    const target = right.clone().multiplyScalar((x0 + x1) / 2).addScaledVector(up, (y0 + y1) / 2).addScaledVector(d, (z0 + z1) / 2);
    const tv = Math.tan(camera.fov * RAD / 2), th = tv * camera.aspect, h = Math.max(120, height || 300), w = Math.max(120, width || 600);
    // room kept clear: the view bar underneath, the hint above; with the part names on, a column of tags each side
    // (the page's view bar may wrap to two rows in a narrow box: measure it rather than guess)
    const bar = container.parentElement && container.parentElement.querySelector('.view-bar');
    const below = bar && bar.offsetHeight ? bar.offsetHeight + 12 : 40, above = numbersOn() ? 40 : 18, side = labelMode === 'parts' ? Math.min(150, w * 0.24) : 0;
    const use = Math.max(0.3, 1 - (below + above) / h), useW = Math.max(0.3, 1 - 2 * side / w);
    let dist = 0;
    for (const p of pts) {
      const q = p.clone().sub(target), x = Math.abs(q.dot(right)), y = Math.abs(q.dot(up)), z = q.dot(d);
      dist = Math.max(dist, x * 1.04 / (th * useW) + z, y / (tv * use) + z);
    }
    target.addScaledVector(up, -(below - above) / h * dist * tv);
    return { target, dist };
  }
  let viewName = VIEWS[opt.view] ? opt.view : 'front', userMoved = false, tween = null, spinning = false;
  const viewCbs = [];
  // The pistons' numbers belong to the Valves view: on the whole tuba they only clutter the picture.
  function numbersOn() { return labelMode === 'fingers' || viewName === 'valves'; }
  function poseCamera(az, elv, dist, target) {
    eye.position.copy(target).addScaledVector(dirOf(az, elv), dist);
    controls.target.copy(target);
    eye.lookAt(target);
    controls.minDistance = 260; controls.maxDistance = Math.max(dist * 1.6, 12000);
  }
  function currentPose() {
    const q = eye.position.clone().sub(controls.target), dist = q.length();
    return { az: Math.atan2(q.x, q.z) / RAD, el: Math.asin(clamp(q.y / dist, -1, 1)) / RAD, dist, target: controls.target.clone() };
  }
  function goView(name, instant) {
    const v = VIEWS[name]; if (!v) return;
    viewName = name; userMoved = false;
    const f = fit(v.az, v.el, v.close ? cloudValves : null);
    if (instant || !width) { tween = null; poseCamera(v.az, v.el, f.dist, f.target); controls.update(); kick(); return; }
    const from = currentPose();
    let daz = v.az - from.az; daz -= Math.round(daz / 360) * 360;
    tween = { t: 0, from, to: { az: from.az + daz, el: v.el, dist: f.dist, target: f.target } };
    kick();
  }
  // Taking hold of the tuba does not yet leave the view it is in (a click that turns nothing changes nothing, so the
  // Valves view keeps its numbers): the first real turn or zoom does. A move still under way is stopped where it is.
  let held = false;
  function leaveView() { held = false; userMoved = true; tween = null; if (viewName !== null) { viewName = null; viewCbs.forEach(cb => cb()); } }
  controls.addEventListener('start', () => { if (tween) leaveView(); else held = true; });
  controls.addEventListener('end', () => { held = false; });
  controls.addEventListener('change', () => { if (held) leaveView(); kick(); });
  renderer.domElement.addEventListener('dblclick', () => goView('front'));

  /* ---- the light: each stretch of the air path has its own brass, which fades to the note's colour ---- */
  const BRASSC = new THREE.Color(brassHex), ROSEC = new THREE.Color(ROSE_BRASS), NSC = new THREE.Color(NICKEL_SILVER), hsl = {};
  const metalOf = (c, out) => { c.getHSL(hsl, THREE.SRGBColorSpace); return out.setHSL(hsl.h, Math.min(1, hsl.s * 1.05), clamp(0.18 + hsl.l * 0.78, 0.45, 0.66), THREE.SRGBColorSpace); };
  const fades = {};                           // material name -> { mat, base, to, at, busy }
  for (const [name, m] of Object.entries(M)) {
    if (/^b:/.test(name)) fades[name] = { mat: m, base: BRASSC, to: BRASSC.clone(), at: 0, busy: false };
    else if (/^r:/.test(name)) fades[name] = { mat: m, base: ROSEC, to: ROSEC.clone(), at: 0, busy: false };
    else if (/^n:/.test(name)) fades[name] = { mat: m, base: NSC, to: NSC.clone(), at: 0, busy: false };
  }
  delete fades['b:plain'];
  function colorTo(name, c, delayMs) { const g = fades[name]; if (!g) return; g.to.copy(c || g.base); g.at = performance.now() + (delayMs || 0); g.busy = true; }
  let lightMode = opt.light === 'moving' ? 'moving' : 'all', lastValves = valves.map(() => false), lastColor = null;
  const ORDER = H.lights && H.lights.length ? H.lights : built.lits;
  function light() {
    const on = !!lastColor, all = lightMode === 'all';
    const metal = on ? metalOf(new THREE.Color(lastColor), new THREE.Color()) : null;
    const pale = on ? metal.clone().lerp(NSC, 0.42) : null;
    let step = 0;
    for (const n of ORDER) {
      const v = /^v([1-9])$/.exec(n);
      const lit = on && (v ? lastValves[+v[1] - 1] : all), d = lit && all ? step * 45 : 0;
      for (const pre of ['b:', 'r:']) colorTo(pre + n, lit ? metal : null, d);
      colorTo('n:' + n, lit ? pale : null, d);
      if (lit && all) step++;
    }
    // a pressed piston: its button and caps take the colour; its casing too (and every casing when the whole path is lit)
    built.valves.forEach((v, i) => {
      const down = on && lastValves[i];
      colorTo('b:btn' + v.n, down ? metal : null, 0); colorTo('b:cap' + v.n, down ? metal : null, 0);
      colorTo('b:case' + v.n, (all ? on : down) ? metal : null, all && on ? 45 : 0);
    });
  }

  /* ---- the labels ---- */
  let disposed = false, raf = 0, timer = 0, lastT = 0;
  const gTags = el('g', { style: 'display:none' }, overlay), gFing = el('g', { style: 'display:none' }, overlay);
  const partOfLabel = id => (id === 'waterKey' ? 'mts' : pulls[id] ? id : FIXED);
  const TAGS = (H.labels || []).map(L => {
    const lead = el('line', { class: 'lead' }, gTags), dot = el('circle', { class: 'dot', r: 2.6 }, gTags);
    const g = el('g', { class: 'tag' }, gTags), w = L.text.length * 6.9 + 16;
    el('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 6 }, g);
    const t = el('text', { y: 4.4 }, g); t.textContent = L.text;
    // (the bell's tag points at the rim's near edge, wherever the tuba is turned)
    return { id: L.id, text: L.text, part: partOfLabel(L.id), at: P3(L.at), lead, dot, g, w, x: 0, y: 0 };
  });
  const FING = built.valves.map(v => {
    const g = el('g', { class: 'fing' }, gFing);
    el('circle', { r: 11 }, g);
    const t = el('text', { y: 4.8 }, g); t.textContent = v.n;
    return { v, g, at: V(v.x, v.bTop + 1, v.z) };
  });
  const tmp = new THREE.Vector3();
  const toScreen = (obj, p) => {
    tmp.copy(p).applyMatrix4(obj.matrixWorld).project(camera);
    return [(tmp.x + 1) / 2 * width, (1 - tmp.y) / 2 * height];
  };
  function drawLabels() {
    gTags.style.display = labelMode === 'parts' ? '' : 'none';
    const nums = numbersOn();
    gFing.style.display = nums ? '' : 'none';
    if (nums) {
      // on the way in to the Valves view the numbers come up as the view arrives
      gFing.style.opacity = tween && labelMode !== 'fingers' ? smooth(0.55, 0.95, tween.t).toFixed(2) : '';
      // a number over each button (from the front they read 4 3 2 1, so nobody has to count from the wrong end)
      const pos = FING.map(f => toScreen(G(FIXED), f.at)).map(s => [s[0], s[1] - 19]);
      // side on, the buttons line up one behind another: spread the numbers so each can be read
      const order = pos.map((p, i) => i).sort((a, b) => pos[a][0] - pos[b][0]);
      for (let k = 1; k < order.length; k++) { const a = pos[order[k - 1]], b = pos[order[k]]; if (b[0] - a[0] < 24) b[0] = a[0] + 24; }
      FING.forEach((f, i) => {
        f.g.setAttribute('transform', `translate(${pos[i][0].toFixed(1)} ${pos[i][1].toFixed(1)})`);
        f.g.setAttribute('class', 'fing' + (valves[i].to > 0.5 ? ' down' : ''));
      });
    }
    if (labelMode === 'parts' && TAGS.length) {
      // a column of tags each side of the tuba, each as near its part's height as its neighbours allow
      let bx0 = Infinity, bx1 = -Infinity;
      for (let i = 0; i < cloud.length; i += 3) { tmp.copy(cloud[i]).applyMatrix4(view.matrix).project(camera); const x = (tmp.x + 1) / 2 * width; bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); }
      for (const t of TAGS) { const s = toScreen(G(t.part), t.at); t.ax = s[0]; t.ay = s[1]; }
      const midX = (bx0 + bx1) / 2, left = TAGS.filter(t => t.ax < midX), right = TAGS.filter(t => t.ax >= midX);
      while (left.length - right.length > 1) { left.sort((p, q) => p.ax - q.ax); right.push(left.pop()); }
      while (right.length - left.length > 1) { right.sort((p, q) => q.ax - p.ax); left.push(right.pop()); }
      const col = (list, sideSign) => {
        list.sort((p, q) => p.ay - q.ay);
        const top = 16, bot = height - 52, gap = Math.min(27, (bot - top) / Math.max(1, list.length - 1));
        list.forEach((t, i) => { t.y = Math.max(clamp(t.ay, top, bot), i ? list[i - 1].y + gap : top); });
        for (let i = list.length - 1; i >= 0; i--) list[i].y = Math.min(list[i].y, i < list.length - 1 ? list[i + 1].y - gap : bot);
        for (const t of list) t.x = sideSign < 0 ? Math.max(t.w / 2 + 4, bx0 - 18 - t.w / 2) : Math.min(width - t.w / 2 - 4, bx1 + 18 + t.w / 2);
      };
      col(left, -1); col(right, 1);
      for (const t of TAGS) {
        t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)})`);
        t.dot.setAttribute('cx', t.ax); t.dot.setAttribute('cy', t.ay);
        t.lead.setAttribute('x1', t.x + (t.ax > t.x ? t.w / 2 : -t.w / 2)); t.lead.setAttribute('y1', t.y); t.lead.setAttribute('x2', t.ax); t.lead.setAttribute('y2', t.ay);
      }
    }
  }

  /* ---- drawing, only while something is moving ---- */
  function render() {
    if (disposed || !width) return;
    place();
    eye.updateMatrixWorld(true);
    view.matrix.copy(eye.matrixWorldInverse);
    scene.updateMatrixWorld(true);
    const rise = Math.asin(clamp((eye.position.y - controls.target.y) / (eye.position.distanceTo(controls.target) || 1), -1, 1));   // how far above the tuba's own level the eye is
    shadow.plane.visible = rise > 0.1;
    shadow.plane.material.uniforms.k.value = 0.3 * smooth(0.1, 0.4, rise);
    if (shadow.plane.visible && shadow.stale()) shadow.bake();
    if (M['b:bell']) M.bellIn.color.copy(M['b:bell'].color);          // the bell's inside takes the note's colour with its outside
    tracer.aim();
    renderer.render(scene, camera);
    if (shaderFailed && tracer.level !== 'plain') { tracer.set('plain'); renderer.render(scene, camera); }   // never leave the page without its tuba
    drawLabels();
  }
  function step(now, framed) {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    clearTimeout(timer); timer = 0;
    if (disposed) return;
    now = now || performance.now();
    if (framed && lastT && !opt.shot && tracer.level === 'high') {
      const gap = now - lastT;
      if (gap < 400) { slow = gap > 55 ? slow + 1 : Math.max(0, slow - 2); if (slow > 14) { tracer.set('low'); autoLow = true; } }
    }
    const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016); lastT = now;
    let busy = false, moved = false;
    // the pistons: a finger's quick press, a spring's return
    valves.forEach(s => {
      if (Math.abs(s.to - s.x) > 1e-3 || Math.abs(s.v) > 1e-2) {
        const w = s.to > s.x ? 62 : 46, z = 0.72;
        let t = dt; while (t > 0) { const h = Math.min(t, 0.003); s.v += (w * w * (s.to - s.x) - 2 * z * w * s.v) * h; s.x += s.v * h; t -= h; }
        if (Math.abs(s.to - s.x) < 0.002 && Math.abs(s.v) < 0.05) { s.x = s.to; s.v = 0; }
        busy = true;
      }
    });
    // the slides: a hand pulls them, so they move more slowly
    for (const s of Object.values(pulls)) { const d = s.to - s.x; if (Math.abs(d) > 0.002) { s.x += d * (1 - Math.exp(-dt * 9)); busy = moved = true; } else if (s.x !== s.to) { s.x = s.to; moved = true; } }
    if (moved) stamp++;
    for (const g of Object.values(fades)) {
      if (!g.busy) continue;
      busy = true;
      if (now < g.at) continue;
      const c = g.mat.color, t = g.to, k = Math.min(1, dt * 15);
      if (Math.abs(c.r - t.r) + Math.abs(c.g - t.g) + Math.abs(c.b - t.b) < 0.004) { c.copy(t); g.busy = false; } else c.lerp(t, k);
    }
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
  function kick() {
    if (disposed) return;
    if (!raf) raf = requestAnimationFrame(t => step(t, true));
    if (!timer) timer = setTimeout(() => step(performance.now()), 180);
  }

  const SLIDE_NAMES = { main: 'mts', mts: 'mts' };
  const api = {
    // which pistons are down ([first, second, third, fourth]) and the note's colour (null: plain brass)
    setValves(v, color) {
      lastValves = valves.map((s, i) => !!(v && v[i]));
      lastColor = color || null;
      valves.forEach((s, i) => (s.to = lastValves[i] ? 1 : 0));
      light();
      kick();
    },
    setLight(mode) { lightMode = mode === 'moving' ? 'moving' : 'all'; light(); kick(); },
    // how far each slide is pulled, 0 to 1 of its full pull: { main, v1, v2, v3, v4 } (left out = pushed in), as the flat drawing takes it
    setSlides(s) {
      for (const p of Object.values(pulls)) p.to = 0;
      for (const k in s || {}) { const p = pulls[SLIDE_NAMES[k] || k]; if (p) p.to = clamp(+s[k] || 0, 0, 1); }
      kick();
    },
    setLabels(mode) {
      labelMode = mode === 'fingers' || mode === 'parts' ? mode : 'off';
      if (width && viewName && !userMoved) goView(viewName, true);     // the tags need their room
      render(); kick();
    },
    get labels() { return labelMode; },
    setView(name) { goView(name === 'under' ? 'bottom' : name === 'top' ? 'bell' : name); },
    resetView() { goView('front'); },
    get view() { return viewName; },
    setAutoRotate(on) { spinning = !!on; controls.autoRotate = spinning; if (spinning) { tween = null; viewName = null; } kick(); },
    onViewChange(cb) { viewCbs.push(cb); },
    resize() {
      const w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      const rect = container.getBoundingClientRect();
      const sc = rect.width / w || 1;
      const changed = w !== width || h !== height;
      if (!changed && Math.abs(sc - cssScale) < 0.01) return;
      const first = !width;
      width = w; height = h; cssScale = sc;
      renderer.setPixelRatio(clamp((window.devicePixelRatio || 1) * sc, 1, 3));
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      if (first) goView(viewName || 'front', true);
      else if (changed && !userMoved && viewName && !tween) goView(viewName, true);
      render();
    },
    // jump straight to the end of every move (for screenshots)
    settle() {
      valves.forEach(s => { s.x = s.to; s.v = 0; });
      for (const s of Object.values(pulls)) s.x = s.to;
      stamp++;
      for (const g of Object.values(fades)) { g.mat.color.copy(g.to); g.busy = false; }
      if (tween) { const b = tween.to; poseCamera(b.az, b.el, b.dist, b.target); tween = null; }
      render();
    },
    info() {
      const p = currentPose();
      return { valves: valves.map(s => +s.x.toFixed(2)), labels: labelMode, light: lightMode, view: viewName,
        slides: Object.fromEntries(Object.entries(pulls).map(([k, s]) => [k, +s.x.toFixed(2)])), triangles, reflections: tracer.level, reflectors: tracer.count, autoLow,
        lit: Object.fromEntries(Object.entries(fades).map(([k, g]) => [k, '#' + g.mat.color.getHexString()])), parts: Object.keys(groups3),
        box: Object.fromEntries(Object.entries(box).map(([k, v]) => [k, Math.round(v)])), az: +p.az.toFixed(1), el: +p.el.toFixed(1), dist: Math.round(p.dist) };
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf); clearTimeout(timer);
      controls.dispose();
      model.traverse(o => { if (o.isMesh) o.geometry.dispose(); });
      Object.values(M).forEach(m => m.dispose()); if (scene.environment) scene.environment.dispose(); tracer.dispose(); shadow.dispose();
      renderer.dispose(); root.remove();
    },
    // for the test page: put the camera anywhere. look: fitted, then zoomed; lookFrom: an exact distance and target
    // (a photograph's own camera: see TubaShape.camera)
    look(az, elv, zoom = 1, at = null) { const f = fit(az, elv); tween = null; viewName = null; poseCamera(az, elv, f.dist / zoom, at ? V(at[0], at[1], at[2] || 0) : f.target); render(); },
    setFov(deg) { camera.fov = eye.fov = deg; camera.updateProjectionMatrix(); eye.updateProjectionMatrix(); render(); },
    lookFrom(az, elv, dist, at) { tween = null; viewName = null; poseCamera(az, elv, dist, V(at[0], at[1], at[2] || 0)); render(); },
    // where a point of the tuba's frame (mm) is on the box, in pixels
    screenOf(x, y, z) { tmp.set(x, y, z || 0).applyMatrix4(view.matrix).project(camera); return [(tmp.x + 1) / 2 * width, (1 - tmp.y) / 2 * height]; },
    setQuality(q) { tracer.set(q === 'low' ? 'low' : q === 'plain' ? 'plain' : 'high'); slow = 0; render(); },
    get quality() { return tracer.level; },
    tracer,
    element: root, camera: eye, scene, model, controls, materials: M, built,
    renderNow: render,
  };
  api.setLabels(opt.labels);
  api.resize();
  return api;
}
