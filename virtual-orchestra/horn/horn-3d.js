// Virtual French Horn — the 3D model.
// A plain single horn in F (three rotary valves, no thumb valve), with a detachable (screw) bell. Every tube, sleeve,
// brace, rotor and lever is built from the measurements in horn-shape.js (global HornShape), the same numbers the flat
// drawing (horn-2d.js) uses: millimetres, +x = right in the catalogue photo, +y = up, +z = toward the rotor caps,
// origin = the middle of the coil. So the Front view lands on the catalogue photo.
// The polished metal is lit and mirrored the Virtual Trumpet's and Trombone's way: in a studio written as a shader
// function, and in the instrument's own tubes (STUDIO_GLSL and TRACE_GLSL, copied from trombone-3d.js: if those are
// retuned, copy the change here). 'low' quality leaves the tube-in-tube reflections out; the viewer drops to it by
// itself if frames get slow, and to three.js's own shading if the shader will not compile.
//
//   const h = createHorn(container, { labels: 'off', view: 'front' });
//   h.setValves([true, false, true], '#30C0C6');   // levers 1 and 3 go down, their rotors turn, the tubing lights
//   h.setValves([false, false, false], null);      // everything back to brass
//   h.setLight('all' | 'moving');     // all = the whole air path the note uses; moving = the pressed valves only
//   h.setLabels('off' | 'fingers' | 'parts');
//   h.setView('front' | 'back' | 'player' | 'bell' | 'top' | 'bottom');
//   h.setSlides({ main: 10, v1: 0, v2: 0, v3: 5 });   // mm pulled out
//   h.setBell('off' | 'on');          // the screw bell: unscrewed and lifted off, or put back
//   h.setExploded(0…1);               // everything that comes off, pulled a little apart
//   h.setAutoRotate(true); h.resize(); h.settle(); h.info(); h.dispose(); h.onViewChange(cb); h.setQuality('high' | 'low')
//
// An ES module. horn-3d.bundle.js is the same code and three.js as one ordinary script (for file://):
// run  sh _tools/build-bundle.sh  after EVERY edit of this file. horn-shape.js must be loaded before createHorn is called.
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
const BEAD = 2.0;                         // the rolled rim: its radius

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
  sweep(path, rad, { segs = 24, capA = null, capB = null, wide = 1, up = null, inside = false } = {}) {
    const Wd = i => typeof wide === 'function' ? wide(i) : wide;
    const n = path.length;
    const R = path.map((p, i) => typeof rad === 'function' ? rad(i) : Array.isArray(rad) ? rad[i] : rad);
    const Tg = path.map((p, i) => path[Math.min(n - 1, i + 1)].clone().sub(path[Math.max(0, i - 1)]).normalize());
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
      const dR = (R[Math.min(n - 1, i + 1)] - R[Math.max(0, i - 1)]) / Math.max(1e-6, L[Math.min(n - 1, i + 1)] - L[Math.max(0, i - 1)]);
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
 *  The horn's parts, from HornShape. One pile of triangles for each metal in each rigid part (what moves together):
 *  the fixed body, the mouthpiece, the main tuning slide, the three valve slides, the bell flare, the three rotor
 *  caps, the three levers and the three rotors' stop arms. The brass of each stretch of the air path is its own
 *  material, so each can take the note's colour in its turn.
 * ------------------------------------------------------------------ */
const P3 = p => V(p[0], p[1], p[2] || 0);
const FIXED = 'fixed';
function buildParts(H) {
  const piles = new Map();
  const pile = (part, mat) => { const k = part + '|' + mat; let p = piles.get(k); if (!p) { p = new Pile(); p.part = part; p.mat = mat; piles.set(k, p); } return p; };
  const segsFor = r => r > 60 ? 112 : r > 22 ? 72 : r > 9 ? 40 : r > 4.5 ? 28 : r > 2 ? 18 : 12;
  const movable = new Set(Object.keys(H.parts || {}));
  const partOf = p => (p && (movable.has(p) || /^(mouthpiece|mainSlide|v[123]slide|flare)$/.test(p))) ? p : FIXED;

  // the light groups (stretches of the air path), each with the number the mirror shader knows its colour by.
  // The flare is number 3 (the shader shades the bell's inside with that one).
  const lits = [];
  for (const n of [...(H.lights || []), ...H.tubes.map(t => t.lit)]) if (n && n !== 'flare' && n !== 'mouthpiece' && !lits.includes(n)) lits.push(n);
  lits.splice(Math.min(3, lits.length), 0, 'flare');
  while (lits.length < 4) lits.splice(lits.length - 1, 0, 'spare' + lits.length);
  const K = {}; lits.forEach((n, i) => (K[n] = i));
  K.ns = lits.length; K.silver = lits.length + 1; K.dark = lits.length + 2; K.plain = lits.length + 3;
  const matOf = (metal, lit) => metal === 'silver' ? 'silver' : metal === 'dark' ? 'dark'
    : metal === 'nickel' ? (/^v[123]$/.test(lit || '') ? 'n:' + lit : 'ns') : 'b:' + (lit in K && lit !== 'ns' ? lit : 'plain');
  const kindOf = (metal, lit) => metal === 'silver' ? K.silver : metal === 'nickel' ? K.ns : (lit in K ? K[lit] : K.plain);

  // The mirror rays' list (see TRACE_GLSL): every tube once more, as plain capsules (or flat-ended cylinders for the
  // fat ones), each in the frame of the part it belongs to, with the number of its metal.
  const refl = [];
  const rc = (own, a, b, r, kind, flat, big) => refl.push({ own, a, b, r, kind, flat: !!flat, big: !!big });
  function capsules(own, pts, kind, tolK) {
    const n = pts.length;
    let i0 = 0;
    while (i0 < n - 1) {
      let i1 = i0 + 1;
      const big = pts[i0][3] > 12;
      for (; i1 < n - 1; i1++) {
        const j = i1 + 1, a = pts[i0], b = pts[j];
        const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dy, dz) || 1e-6;
        let rmin = Infinity, rmax = 0, dev = 0;
        for (let k = i0; k <= j; k++) {
          const p = pts[k]; rmin = Math.min(rmin, p[3]); rmax = Math.max(rmax, p[3]);
          const px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2], t = (px * dx + py * dy + pz * dz) / len;
          dev = Math.max(dev, Math.hypot(px - dx / len * t, py - dy / len * t, pz - dz / len * t));
        }
        const tol = clamp(a[3] * 0.24, 1.3, 3.2) * tolK;
        if (dev > tol || rmax / rmin > (big ? 1.2 : 1.14 + 0.05 * (tolK - 1)) || len > (big ? Math.max(12, a[3] * 0.6) : 95 + 25 * (tolK - 1))) break;
      }
      let r = 0; for (let k = i0; k <= i1; k++) r += pts[k][3]; r /= (i1 - i0 + 1);
      rc(own, P3(pts[i0]), P3(pts[i1]), r, kind, big, big);
      i0 = i1;
    }
  }

  // more points along a tube whose radius changes fast (the bell's flare), so its outline is a smooth curve
  function refine(pts) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const ds = Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]), dr = Math.abs(p2[3] - p1[3]);
      const n = Math.max(1, Math.min(8, Math.ceil(Math.max(dr / 0.9, ds / 3.2))));
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push(n === 1 ? p1 : p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  /* ---- the tubes ---- */
  const tubeList = [];
  for (const t of H.tubes) {
    if (!t.pts || t.pts.length < 2) continue;
    if (H.mouthpiece && t.id === 'mouthpiece') continue;       // built below, as a turned solid
    const part = partOf(t.part), maxR = t.pts.reduce((m, p) => Math.max(m, p[3]), 0);
    const pts = maxR > 16 ? refine(t.pts) : t.pts;
    const path = pts.map(P3), R = pts.map(p => p[3]);
    const isFlare = t.id === 'flare' || (part === 'flare' && maxR > 60), isTail = t.id === 'tail';
    const mat = matOf(t.metal, t.lit);
    pile(part, mat).sweep(path, R, { segs: segsFor(maxR), capA: isFlare || isTail ? null : 'flat', capB: isFlare || isTail ? null : 'flat' });
    if (isFlare) {
      // sheet brass: its inside all the way down, shaded as a hollow (bright rim, dark throat)
      pile(part, 'bellIn').sweep(path, R.map(r => Math.max(0.5, r - WALL)), { segs: segsFor(maxR), inside: true });
    } else if (isTail) {
      // the stub the bell screws onto: its inside for the last stretch, and a dark stop deeper in
      let L = 0, from = path.length - 1;
      while (from > 1 && L < 70) { L += path[from].distanceTo(path[from - 1]); from--; }
      pile(part, 'bellIn').sweep(path.slice(from), R.slice(from).map(r => r - WALL), { segs: segsFor(maxR), inside: true });
      const c = path[from + 1], tg = path[from + 2].clone().sub(path[from]).normalize();
      pile(part, 'dark').rev([[0, 0], [0, R[from + 1] - WALL * 0.5]].reverse(), c, tg, { segs: 40 });
    }
    tubeList.push({ id: t.id, part, lit: t.lit, maxR, pts: t.pts, kind: kindOf(t.metal, t.lit) });
  }

  // (the mirror rays' stand-ins: as few as will do, since every ray is tried against every one)
  for (let tolK = 1; ; tolK *= 1.3) {
    const keep = refl.length;
    for (const t of tubeList) capsules(t.part, t.pts, t.kind, tolK);
    if (refl.length - keep <= 86 || tolK > 5) break;
    refl.length = keep;
  }

  // a round solid from a to b, its edges broken by a small bevel
  const cyl = (p, a, b, r, bev = 0.3, opts = {}) => {
    const A = P3(a), Bq = P3(b), ax = Bq.clone().sub(A), L = ax.length(); if (L < 1e-4) return;
    bev = Math.min(bev, L / 3, r / 2);
    p.rev([[0, 0], [0, r - bev], [bev, r], [L - bev, r], [L, r - bev], [L, 0]], A, ax, Object.assign({ segs: segsFor(r) }, opts));
  };
  const ball = (p, c, r, axis = AZ) => {
    const prof = []; for (let k = 0; k <= 10; k++) { const th = Math.PI * (1 - k / 10); prof.push([r * Math.cos(th), Math.max(0, r * Math.sin(th))]); }
    p.rev(prof, P3(c), axis, { segs: 18, crease: 80 });
  };

  /* ---- sleeves and ferrules: short cylinders round a tube, a small raised ring at each end ---- */
  for (const s of H.sleeves || []) {
    const p = pile(partOf(s.part), matOf(s.metal || 'nickel', s.lit));
    const A = P3(s.a), Bq = P3(s.b), ax = Bq.clone().sub(A), L = ax.length(); if (L < 0.2) continue;
    const r = s.r, e = Math.min(1.1, L / 4), up = Math.min(0.45, r * 0.06);
    p.rev([[0, r - 1.2], [0, r + up - 0.2], [0.2, r + up], [e, r + up], [e + 0.25, r], [L - e - 0.25, r], [L - e, r + up], [L - 0.2, r + up], [L, r + up - 0.2], [L, r - 1.2]], A, ax, { segs: segsFor(r), crease: 30 });
  }

  const cat3 = (pts, per = 8) => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < per; k++) { const t = k / per, t2 = t * t, t3 = t2 * t; out.push(p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); }
    }
    out.push(pts[pts.length - 1].slice());
    return out;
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
  // the tube a point is on (or just beside): its centre there, its radius, which way it runs
  const tubeAt = (P, reach = 5) => {
    let best = null, bd = Infinity;
    for (const t of H.tubes) for (let i = 0; i < t.pts.length; i++) {
      const q = t.pts[i], d = Math.hypot(q[0] - P.x, q[1] - P.y, q[2] - P.z) - q[3];
      if (d < bd) { bd = d; best = { t, i }; }
    }
    if (!best || bd > reach) return null;
    const pts = best.t.pts, i = best.i, a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    return { c: P3(pts[i]), r: pts[i][3], dir: V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize() };
  };

  /* ---- braces and rods: a post, with a small diamond-shaped flange where it meets a tube ---- */
  for (const s of H.posts || []) {
    const p = pile(partOf(s.part), matOf(s.metal || 'brass', s.lit));
    const A = P3(s.a), Bq = P3(s.b), r = s.r || 2;
    if (A.distanceTo(Bq) < 0.5) continue;
    const ends = [[A, Bq], [Bq, A]].map(([P, other]) => {
      const tb = tubeAt(P);
      if (!tb) return { at: P, tb: null };
      // where the post's line leaves the tube: out from the tube's middle toward the post's other end
      const out = other.clone().sub(tb.c); out.addScaledVector(tb.dir, -out.dot(tb.dir)).normalize();
      return { at: tb.c.clone().addScaledVector(out, tb.r), tb, out };
    });
    const a = ends[0].tb ? ends[0].tb.c : A, b = ends[1].tb ? ends[1].tb.c : Bq, ax = b.clone().sub(a), L = ax.length();
    p.rev([[0, 0], [0, r], [L, r], [L, 0]], a, ax, { segs: segsFor(r) });
    for (const e of ends) {
      if (!e.tb) { const d = (e.at === A ? Bq : A).clone().sub(e.at).normalize(); p.rev([[-0.4, 0], [-0.4, r * 1.7], [0.5, r * 1.7], [1.6, r], [1.6, 0]], e.at, d, { segs: segsFor(r * 1.7) }); continue; }
      // the flange: a diamond lying on the tube, its long corners along the tube
      const ez = e.out, ex = e.tb.dir.clone(), ey = new THREE.Vector3().crossVectors(ez, ex).normalize();
      const lx = Math.max(5.2, r * 2.9), ly = Math.min(Math.max(3.1, r * 1.75), e.tb.r * 0.8);
      moved(p, e.at, ex, ey, ez, q => q.slab([[lx, 0], [lx * 0.42, ly * 0.72], [0, ly], [-lx * 0.42, ly * 0.72], [-lx, 0], [-lx * 0.42, -ly * 0.72], [0, -ly], [lx * 0.42, -ly * 0.72]], -1.3, 0.75));
    }
  }

  /* ---- the rotary valves ---- */
  const rotors = (H.rotors || []).map(r => {
    const c = r.c, zF = r.zFront ?? 24, zB = r.zBack ?? -22, rc0 = r.rCase || 13, rCap = r.rCap || 14.5, n = r.n;
    const cz = (zF + zB) / 2;
    // the casing: a brass barrel, a stepped collar at each end
    const pc = pile(FIXED, matOf('brass', 'valves'));
    pc.rev([[zB, 0], [zB, rc0 - 0.6], [zB + 0.6, rc0], [zF - 2.2, rc0], [zF - 2.2, rc0 + 0.7], [zF - 0.4, rc0 + 0.7], [zF, rc0 + 0.2], [zF, 0]], V(c[0], c[1], 0), AZ, { segs: 56, crease: 30 });
    rc(FIXED, V(c[0], c[1], zB), V(c[0], c[1], zF), rc0, K.valves ?? K.plain, true, true);
    // the cap: nickel, a knurled rim, a low dome with a raised boss and a slot across it
    const cap = 'cap' + n;
    pile(cap, 'rim' + n).rev([[-0.6, rCap - 2.2], [-0.6, rCap - 0.5], [0, rCap], [3.3, rCap], [3.9, rCap - 0.7], [3.9, rCap - 2.2]], V(c[0], c[1], zF), AZ, { segs: 240, crease: 30, flute: { n: 60, depth: 0.22, above: rCap - 0.3 } });
    const dome = []; for (let k = 0; k <= 8; k++) { const q = k / 8; dome.push([4.6 - 0.55 * q * q, (rCap - 2.2) * (0.42 + 0.58 * q)]); }
    const boss = []; for (let k = 0; k <= 8; k++) { const th = k / 8 * Math.PI / 2; boss.push([4.6 + 2.1 * Math.cos(th) * 0.9, (rCap - 2.2) * 0.42 * Math.sin(th)]); }
    pile(cap, 'ns').rev([[6.5, 0], ...boss.slice(1), ...dome, [3.6, rCap - 2.0], [0, rCap - 2.0]].reverse(), V(c[0], c[1], zF), AZ, { segs: 56, crease: 40 });
    const sl = rCap * 0.3;
    pile(cap, 'dark').slab([[c[0] - 0.55, c[1] - sl], [c[0] + 0.55, c[1] - sl], [c[0] + 0.55, c[1] + sl], [c[0] - 0.55, c[1] + sl]], zF + 6.0, zF + 6.56);
    // the back: the bearing plate, the spindle, and (turning with the rotor) the stop arm and the crank
    const pb = pile(FIXED, 'ns');
    pb.rev([[-0.3, 0], [-0.3, rc0 * 0.78], [2.2, rc0 * 0.78], [2.6, rc0 * 0.74], [2.6, 0]], V(c[0], c[1], zB), V(0, 0, -1), { segs: 44 });
    return { n, c, zF, zB, rCase: rc0, rCap, cz };
  });

  /* ---- the levers: the hinge rod and its four springs, three flat spatulas each with a forked foot on the rod and
   *      a tail arm reaching back past the hinge, three parallel links down the back face to the rotors' cranks ---- */
  const levers = [];
  const TRAVEL = 12;                       // how far a spatula's tip goes down, mm (the tail, link and crank are sized to match)
  if (H.rod && H.levers) {
    const A = P3(H.rod.a), Bq = P3(H.rod.b), dir = Bq.clone().sub(A), L = dir.length(), rr = H.rod.r || 2;
    dir.normalize();
    // the rack's own directions: along the rod, `up` (square to it, away from the rotors, in the horn's plane), and z
    const up = V(-dir.y, dir.x, 0).normalize();
    if (rotors.length && up.dot(V(rotors[0].c[0] - A.x, rotors[0].c[1] - A.y, 0)) > 0) up.negate();
    const rackAng = Math.atan2(dir.y, dir.x), upSign = up.dot(V(-dir.y, dir.x, 0)) > 0 ? 1 : -1;
    const pr = pile(FIXED, 'ns');
    const at = s => A.clone().addScaledVector(dir, s);
    // the rod: smooth, a small round knob on each end
    cyl(pr, H.rod.a, H.rod.b, rr, 0.2);
    for (const [o, d] of [[A, dir.clone().negate()], [Bq, dir]]) { const kn = []; for (let k = 0; k <= 10; k++) { const th = Math.PI * (1 - k / 10); kn.push([1.2 + (rr + 0.9) * Math.cos(th), Math.max(0, (rr + 0.9) * Math.sin(th))]); } pr.rev(kn, o, d, { segs: 24, crease: 80 }); }
    const FOOT = 3.3, CHEEK = 1.4;         // each lever's forked foot: two cheeks this far either side of its middle
    const feet = H.levers.map(l => ({ l, s: clamp(P3(l.pivot).sub(A).dot(dir), 6, L - 6) })).sort((a, b) => a.s - b.s);
    // four short coil springs on the rod, one beside each lever foot (two beside the last), each a real coil of wire
    // with a tail hooked up onto its lever and a short tail the other way
    const springs = [];
    feet.forEach((f, i) => {
      const g0 = i ? feet[i - 1].s + FOOT + CHEEK : 2.2, g1 = f.s - FOOT - CHEEK, len = Math.min(g1 - g0 - 1.2, 10.5);
      if (len > 3) springs.push({ s0: g1 - 0.4 - len, s1: g1 - 0.4, lever: f, side: -1 });
      if (i === feet.length - 1) { const h0 = f.s + FOOT + CHEEK, len2 = Math.min(L - 2.2 - h0 - 1.2, 10.5); if (len2 > 3) springs.push({ s0: h0 + 0.4, s1: h0 + 0.4 + len2, lever: f, side: 1 }); }
    });
    const WIRE = 0.42, COIL = rr + 0.62;
    for (const sp of springs) {
      const turns = Math.max(3, Math.round((sp.s1 - sp.s0) / 1.25)), n = turns * 18, path = [];
      for (let k = 0; k <= n; k++) { const th = k / 18 * Math.PI * 2, c = at(sp.s0 + (sp.s1 - sp.s0) * k / n); path.push(c.addScaledVector(up, COIL * Math.cos(th)).addScaledVector(AZ, COIL * Math.sin(th))); }
      pr.sweep(path, WIRE, { segs: 8, capA: 'round', capB: 'round' });
      // the fixed tail: down and back onto the rack
      const far = sp.side < 0 ? sp.s0 : sp.s1, c0 = at(far).addScaledVector(up, -COIL * 0.8);
      pr.sweep([c0, c0.clone().addScaledVector(up, -3.4).addScaledVector(AZ, -1.6), c0.clone().addScaledVector(up, -5.2).addScaledVector(AZ, -3.2)], WIRE, { segs: 8, capB: 'round' });
    }
    for (const f of feet) {
      const l = f.l, n = l.n, tip = P3(l.tip), part = 'lever' + n, rot = rotors.find(r => r.n === n) || rotors[0];
      const s = f.s, hubC = at(s);
      const pl = pile(part, 'sp' + n);
      const span = tip.clone().sub(hubC), len = span.length(), ey = span.clone().normalize();
      const ex = dir.clone().addScaledVector(ey, -dir.dot(ey)).normalize(), ez = new THREE.Vector3().crossVectors(ex, ey);
      // the forked foot: a cheek either side, each with the rod through it, and the bridge that joins them
      for (const side of [-1, 1]) pl.rev([[-CHEEK / 2, 0], [-CHEEK / 2, rr + 2.5], [CHEEK / 2, rr + 2.5], [CHEEK / 2, 0]], at(s + side * FOOT), dir, { segs: 28 });
      moved(pl, hubC, ex, ey, ez, q => q.box(-FOOT - CHEEK / 2, FOOT + CHEEK / 2, rr + 0.9, rr + 4.6, -1.5, 1.5));
      // the spatula: a thin flat paddle (2 mm), narrow at the neck, widening to a rounded tip; its face toward the caps
      const nw = (l.neck || 5) / 2, tw = (l.width || 12) / 2 + 0.3, y0 = rr + 2.5, yT = len - tw * 0.95, o = [];
      const half = y => nw + (tw - nw) * smooth(0.2 * len, 0.58 * len, y);
      for (let k = 0; k <= 16; k++) { const y = y0 + (yT - y0) * k / 16; o.push([half(y), y]); }
      for (let k = 1; k < 14; k++) { const th = Math.PI * k / 14; o.push([tw * Math.cos(th), yT + tw * 0.95 * Math.sin(th)]); }
      for (let k = 16; k >= 0; k--) { const y = y0 + (yT - y0) * k / 16; o.push([-half(y), y]); }
      moved(pl, hubC, ex, ey, ez, q => q.slab(o, -1, 1, [0, len * 0.62]));
      // this lever's spring tails: up from the coil, hooked over the edge of the neck
      for (const sp of springs) {
        if (sp.lever !== f) continue;
        const c0 = at(sp.side < 0 ? sp.s1 : sp.s0).addScaledVector(up, COIL * 0.8), edge = sp.side * (nw + 0.5);
        const P = (x, y, z) => hubC.clone().addScaledVector(ex, x).addScaledVector(ey, y).addScaledVector(ez, z);
        pl.sweep([c0, P(sp.side * (FOOT + 2.2), rr + 5.2, 1.9), P(edge + sp.side * 0.9, rr + 9.5, 1.7), P(edge, rr + 11.5, 1.5), P(edge - sp.side * 1.5, rr + 12.1, 1.5)], WIRE, { segs: 8, capB: 'round' });
      }
      // the tail arm: a flat bar from the foot, back past the hinge and along the rack to above this lever's own rotor,
      // ending in a ball. From there a link runs straight down the back face (square to the rack) to the rotor's crank.
      let crank = null, E = hubC.clone().addScaledVector(AZ, -30);
      if (rot) {
        const cx = rot.c[0], cy = rot.c[1], zB = rot.zB, zL = zB - 11;      // zL: the plane the links lie in
        const D = hubC.z - zL, CR = D * Math.sin(TRAVEL / len) / Math.SQRT2;   // the crank's throw matches the tail's
        const a0 = rackAng + upSign * Math.PI / 4;                             // the crank at rest: 45 degrees toward the rack
        const pin = V(cx + CR * Math.cos(a0), cy + CR * Math.sin(a0), zL);
        const rise = hubC.clone().sub(pin).dot(up) - 4;                        // the link's length: its top is 4 mm below the rod
        E = pin.clone().addScaledVector(up, rise);
        const dS = E.clone().sub(hubC).dot(dir), back = AZ.clone().negate();
        const T = (a, u, z) => hubC.clone().addScaledVector(dir, a).addScaledVector(up, u).addScaledVector(back, z);
        const tail = cat3([T(0, 0, rr + 0.4), T(dS * 0.04, -0.6, D * 0.3), T(dS * 0.3, -1.6, D * 0.62), T(dS * 0.78, -3.2, D * 0.9), T(dS, -4, D)].map(v => [v.x, v.y, v.z]), 8).map(P3);
        pl.sweep(tail, 0.85, { segs: 18, capA: 'round', capB: 'round', up, wide: 2.7 });
        ball(pl, [E.x, E.y, E.z], 2.3);
        // the rotor's back: the stop arm's raised hub with its centre screw, the stop arm, the crank that takes the link
        const ps = pile('stop' + n, 'ns');
        ps.rev([[2.4, 0], [2.4, 3.3], [9.2, 3.3], [9.5, 3.0], [9.5, 0]], V(cx, cy, zB), V(0, 0, -1), { segs: 28 });
        ps.rev([[9.4, 0], [9.4, 2.2], [10.5, 2.2], [10.8, 1.9], [10.8, 0]], V(cx, cy, zB), V(0, 0, -1), { segs: 20 });   // the screw's head
        pile('stop' + n, 'dark').slab([[cx - 1.9, cy - 0.3], [cx + 1.9, cy - 0.3], [cx + 1.9, cy + 0.3], [cx - 1.9, cy + 0.3]], zB - 10.95, zB - 10.75);
        const arm = (ang, reach, w, z0, z1) => {
          const c = Math.cos(ang), s2 = Math.sin(ang), o2 = [];
          for (let k = 0; k <= 8; k++) { const th = ang + Math.PI / 2 + Math.PI * k / 8; o2.push([cx + 3.3 * Math.cos(th), cy + 3.3 * Math.sin(th)]); }
          for (let k = 0; k <= 6; k++) { const th = ang - Math.PI / 2 + Math.PI * k / 6; o2.push([cx + c * reach + w * Math.cos(th), cy + s2 * reach + w * Math.sin(th)]); }
          ps.slab(o2, z0, z1, [cx + c * reach * 0.4, cy + s2 * reach * 0.4]);
        };
        const stop0 = a0 + Math.PI, RB = rot.rCase * 0.8, BUMP = 1.7, ARMW = 1.25;
        arm(stop0, RB + 0.6, ARMW, zB - 6.6, zB - 4.6);                        // the stop arm
        arm(a0, CR, 2.0, zB - 9.2, zB - 7.4);                                  // the crank
        ps.rev([[0, 0], [0, 1.1], [zL - 1 - (zB - 9.2), 1.1], [zL - 1 - (zB - 9.2), 0]].map(q => [-q[0], q[1]]).reverse(), V(pin.x, pin.y, zB - 9.0), AZ, { segs: 12 });
        ball(ps, [pin.x, pin.y, pin.z], 2.2);
        crank = [pin.x, pin.y, pin.z];
        // the bumper plate: a curved bracket on the bearing plate, a bumper at each end about a quarter turn apart;
        // the stop arm rests on one and meets the other when the valve is pressed (the rotor turns toward the rack's far side)
        const dl = Math.asin(clamp((ARMW + BUMP) / RB, -1, 1)), turn = -upSign * Math.PI / 2;      // (the way the rotor turns)
        const b0 = stop0 - Math.sign(turn) * dl, b1 = stop0 + turn + Math.sign(turn) * dl;
        const lo = Math.min(b0, b1) - 0.2, hi = Math.max(b0, b1) + 0.2, pieces = 8, pb = pile(FIXED, 'b:plain');
        for (let k = 0; k < pieces; k++) {
          const t0 = lo + (hi - lo) * k / pieces, t1 = lo + (hi - lo) * (k + 1) / pieces, r0 = RB - 2.6, r1 = RB + 2.4;
          pb.slab([[cx + r0 * Math.cos(t0), cy + r0 * Math.sin(t0)], [cx + r1 * Math.cos(t0), cy + r1 * Math.sin(t0)], [cx + r1 * Math.cos(t1), cy + r1 * Math.sin(t1)], [cx + r0 * Math.cos(t1), cy + r0 * Math.sin(t1)]], zB - 4.0, zB - 2.4);
        }
        for (const ang of [b0, b1]) {
          const b = [cx + RB * Math.cos(ang), cy + RB * Math.sin(ang)];
          cyl(pile(FIXED, 'dark'), [b[0], b[1], zB - 3.8], [b[0], b[1], zB - 7.2], BUMP, 0.5);
        }
      }
      levers.push({ n, part, hub: hubC, dir: dir.clone(), tip, len, E, crank, rot, swing: TRAVEL / len, turn: -upSign });
    }
    /* ---- the saddles: two flat brass plates standing on the knuckles between the casings, carrying the rod; and a
     *      slim flat rail along the rod between them ---- */
    let saddles = H.saddles;
    if (!saddles || !saddles.length) {
      saddles = [];
      for (let i = 0; i + 1 < rotors.length; i++) {
        const a = rotors[i], b = rotors[i + 1], mx = (a.c[0] + b.c[0]) / 2, my = (a.c[1] + b.c[1]) / 2, zf = (a.c[2] || 0) + 4;
        const foot = V(mx, my, zf).addScaledVector(up, 12), sTop = clamp(foot.clone().sub(A).dot(dir), 3, L - 3), top = at(sTop);
        saddles.push({ a: [foot.x, foot.y, foot.z], b: [top.x, top.y, top.z], width: 8, thick: 2, metal: 'brass' });
      }
    }
    const tops = [];
    for (const sd of saddles) {
      const a = P3(sd.a), b = P3(sd.b), ey = b.clone().sub(a), Ls = ey.length(); if (Ls < 1) continue;
      ey.normalize();
      const ex = dir.clone().addScaledVector(ey, -dir.dot(ey)).normalize(), ez = new THREE.Vector3().crossVectors(ex, ey);
      const w = (sd.width || 8) / 2, th = (sd.thick || 2) / 2, o = [[-w * 1.25, -1.5], [w * 1.25, -1.5], [w * 1.25, 1.2], [w, 3.4], [w, Ls - 1]];
      for (let k = 0; k <= 8; k++) { const t = Math.PI * k / 8; o.push([w * Math.cos(t), Ls - 1 + (rr + 2.2) * Math.sin(t)]); }
      o.push([-w, Ls - 1], [-w, 3.4], [-w * 1.25, 1.2]);
      moved(pile(FIXED, matOf(sd.metal || 'brass', sd.lit)), a, ex, ey, ez, q => q.slab(o, -th, th, [0, Ls * 0.5]));
      tops.push(b);
    }
    if (tops.length > 1) {
      const a = tops[0], b = tops[tops.length - 1], ex = b.clone().sub(a), Lr = ex.length(); ex.normalize();
      const ey = up.clone().addScaledVector(ex, -up.dot(ex)).normalize(), ez = new THREE.Vector3().crossVectors(ex, ey);
      moved(pile(FIXED, matOf((saddles[0] && saddles[0].metal) || 'brass')), a, ex, ey, ez, q => q.box(-3, Lr + 3, -rr - 3.4, -rr - 0.4, -0.8, 0.8));
    }
  }

  /* ---- the hand supports: flat straps lying on the front of the bell tail, seen face-on from the cap side ---- */
  // how far toward the cap side the tubing reaches at (x, y): a strap soldered on lies on top of that
  const front = (x, y) => {
    let z = -Infinity;
    for (const t of H.tubes) { if (partOf(t.part) !== FIXED) continue; for (const q of t.pts) { const d2 = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (d2 < q[3] * q[3]) z = Math.max(z, q[2] + Math.sqrt(q[3] * q[3] - d2)); } }
    return z;
  };
  const strap = (hk, dflt) => {
    if (!hk) return;
    const p = pile(partOf(hk.part), matOf(hk.metal || dflt, hk.lit));
    const w = (hk.width || hk.w || 6) / 2, th = (hk.thick || hk.t || 1.5) / 2;
    let ctrl = null, point = false;
    if (hk.plate && hk.plate.length > 1) {
      // a plate soldered along the tube, pointed at its first end; its other end curls up (toward the cap side) into a lip
      const a = hk.plate[0], b = hk.plate[hk.plate.length - 1];
      ctrl = [a, ...hk.plate.slice(1, -1), b];
      if (hk.lip) { const l = hk.lip; ctrl.push([b[0] + (l[0] - b[0]) * 0.6, b[1] + (l[1] - b[1]) * 0.6, b[2] + (l[2] - b[2]) * 0.3], l); }
      point = true;
    } else if (hk.pts && hk.pts.length > 1) ctrl = hk.pts;
    if (ctrl) {
      const face = hk.face ? P3(hk.face).normalize() : AZ.clone();
      const fine = cat3(ctrl.map(q => [q[0], q[1], q[2] || 0]), 10).map(q => { const p = P3(q); if (face.z > 0.7) p.z = Math.max(p.z, front(q[0], q[1]) + th + 0.2); return p; }), n = fine.length;
      const L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + fine[i].distanceTo(fine[i - 1]));
      const t0 = fine[1].clone().sub(fine[0]).normalize(), up = new THREE.Vector3().crossVectors(t0, face).normalize();
      p.sweep(fine, th, { segs: 22, capA: 'round', capB: 'round', up, wide: i => Math.max(1, (point ? w * (0.16 + 0.84 * smooth(0, 11, L[i])) : w) / th) });
    } else if (hk.a && hk.b) cyl(p, hk.a, hk.b, hk.r || 2);
  };
  if (H.hooks) for (const k of Object.keys(H.hooks)) strap(H.hooks[k], k === 'finger' ? 'nickel' : 'brass');
  // other flat straps: the leadpipe's brace, the wear guard under the lowest hoop
  for (const st of H.straps || []) strap(st, 'brass');

  /* ---- the small fixed ring under the second valve slide ---- */
  if (H.ring && H.ring.c) {
    const g = H.ring, R = g.r || 9, rt = g.tubeR || g.rt || g.tube || 1.6, path = [], cz = g.c[2] || 0;
    for (let k = 0; k <= 48; k++) { const th = k / 48 * Math.PI * 2; path.push(V(g.c[0] + R * Math.cos(th), g.c[1] + R * Math.sin(th), cz)); }
    const pg = pile(FIXED, matOf(g.metal || 'brass'));
    pg.sweep(path, rt, { segs: 16 });
    if (g.from) {                                   // the short post it hangs by
      const d = unit([g.from[0] - g.c[0], g.from[1] - g.c[1]]);
      pg.sweep([P3(g.from), V(g.c[0] + d[0] * R, g.c[1] + d[1] * R, cz)], rt * 0.9, { segs: 14, capA: 'round' });
    }
  }

  /* ---- the mouthpiece: a horn's (deep funnel cup, wide flat rim, long slim stem), silver ---- */
  let mouth = null;
  if (H.mouthpiece && H.mouthpiece.rim) {
    const m = H.mouthpiece, rim = P3(m.rim), ax = P3(m.dir || [1, 0, 0]).normalize(), Lm = m.length || 62, k = Lm / 62;
    const lead = H.tubes.find(t => t.id === 'leadpipe') || H.tubes.find(t => t.lit === 'leadpipe');
    if (lead && P3(lead.pts[0]).sub(rim).dot(ax) < 0) ax.negate();           // the axis runs from the rim into the receiver
    const cup = [[30, 0], [30, 2.2], [27, 2.3], [23, 3.1], [18, 4.5], [12, 6.2], [6.5, 7.6], [2.6, 8.4], [1.1, 8.8], [0.35, 9.3], [0, 10.1]];
    const outer = [[0, 11.9], [0.45, 12.55], [1.4, 12.75], [3.5, 12.75], [4.5, 12.3], [5.8, 11.3], [9, 9.9], [14, 8.5], [20, 7.3], [27, 6.3], [34, 5.6], [40, 5.2], [44.2, 5.1], [44.9, 5.6], [46.4, 5.6], [47, 4.75], [54, 4.3], [62, 3.8], [62, 0]];
    pile('mouthpiece', 'silver').rev([...cup, ...outer].map(q => [q[0] * k, q[1]]), rim, ax, { segs: 56, crease: 50 });
    const at = d => rim.clone().addScaledVector(ax, d * k);
    rc('mouthpiece', at(0.4), at(4.6), 12.7, K.silver, true); rc('mouthpiece', at(5), at(20), 9, K.silver, true); rc('mouthpiece', at(20), at(46), 5.6, K.silver, true);
    mouth = { rim, ax, len: Lm };
  }

  /* ---- the bell: the rolled bead on its rim, and the screw ring where the flare comes off ---- */
  let bell = null;
  if (H.bell && H.bell.c) {
    const b = H.bell, c = P3(b.c), n = P3(b.n).normalize(), r = b.r;
    // the bead: a wire rolled into the edge, standing proud behind the rim
    const BD = b.bead || BEAD, prof = []; for (let k = 0; k <= 20; k++) { const th = -k / 20 * Math.PI * 2; prof.push([-BD * 0.9 + BD * Math.cos(th), r - BD * 0.2 + BD * Math.sin(th)]); }
    pile('flare', 'b:flare').rev(prof, c, n, { segs: 128, crease: 80 });
    let ring = null;
    if (b.ring && b.ring.c) {
      const g = b.ring, rcn = P3(g.c), rn = P3(g.n || b.n).normalize(), rr = g.r, len = g.len || 9;
      if (rn.dot(n) < 0) rn.negate();                                        // toward the rim
      // the stub's ring (stays on the horn): a plain band with the thread showing when the bell is off
      pile(FIXED, 'ns').rev([[-len * 0.9, rr - 4.2], [-len * 0.9, rr - 1.2], [-len * 0.9 + 0.5, rr - 0.7], [-0.3, rr - 0.7], [-0.3, rr - 2.0], [len * 0.55, rr - 2.0], [len * 0.55, rr - 4.2]], rcn, rn, { segs: 96, crease: 30 });
      // the flare's ring: wider, knurled outside; together they read as one thick band
      pile('flare', 'ns').rev([[-0.2, rr - 4.2], [-0.2, rr - 0.5], [0.3, rr], [len - 0.5, rr], [len, rr - 0.6], [len, rr - 4.2]], rcn, rn, { segs: 360, crease: 30, flute: { n: 90, depth: 0.22, above: rr - 0.3 } });
      ring = { c: rcn, n: rn, r: rr, len };
    }
    bell = { c, n, r, ring };
  }

  // The fat tubes' own mirror rays skip part of the list: their own stand-ins and every stubby thing; those go last.
  const inBell = k => !k.big && k.a.distanceTo(k.b) > 14;
  refl.sort((p, q) => inBell(q) - inBell(p));
  let cut = refl.findIndex(k => !inBell(k)); if (cut < 0) cut = refl.length;
  return { piles, refl, skipBell: [cut, refl.length], K, lits, rotors, levers, mouth, bell, tubeList };
}

/* ------------------------------------------------------------------ *
 *  The viewer
 * ------------------------------------------------------------------ */
const VIEWS = {          // az: round the horn from the front (0 = the rotor caps toward you) toward its right; el: up
  front: { az: 0, el: 0 },
  back: { az: 180, el: 0 },
  player: { az: -152, el: 30 },
  bell: { az: -150, el: -40 },     // (set from the bell's own direction when the horn is built)
  top: { az: 0, el: 88 },
  bottom: { az: 0, el: -88 },
};
// The metals. The trumpet's brass is 0xf9cf7a, the trombone's 0xf9d676; the horn's is a shade paler and greener, the
// pale gold lacquer of the catalogue photo.
const BRASS = 0xf7d680, NICKEL_SILVER = 0xe6decd, SILVER_PLATE = 0xf2f2ef;

// The studio and the mirror shader below are the Virtual Trumpet's (trumpet-3d.js), so the two instruments are lit and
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
  uniform vec3 vtTint[16];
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

export function createHorn(container, options = {}) {
  const H = globalThis.HornShape;
  if (!H || !H.tubes) throw new Error('horn-3d: horn-shape.js (HornShape) must be loaded first');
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
  const camera = new THREE.PerspectiveCamera(16, 2, 50, 30000);
  const eye = new THREE.PerspectiveCamera(16, 2, 50, 30000);
  const view = new THREE.Group();
  view.matrixAutoUpdate = false;
  scene.add(view);

  /* ---- the model ---- */
  const built = buildParts(H), K = built.K;
  const brassHex = opt.brass ? parseInt(opt.brass, 16) : BRASS;
  const lacquered = () => new THREE.MeshPhysicalMaterial({ color: brassHex, metalness: 1, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02 });
  const nickel = () => new THREE.MeshPhysicalMaterial({ color: NICKEL_SILVER, metalness: 1, roughness: 0.04, clearcoat: 0.5, clearcoatRoughness: 0.03 });
  const M = {
    bellIn: new THREE.MeshPhysicalMaterial({ color: brassHex, metalness: 1, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03 }),   // inside the bell
    ns: nickel(),
    silver: new THREE.MeshPhysicalMaterial({ color: SILVER_PLATE, metalness: 1, roughness: 0.03 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1d1a17, metalness: 0, roughness: 0.6 }),
    'b:plain': lacquered(),
  };
  for (const n of built.lits) M['b:' + n] = lacquered();
  // the spatulas (with their feet and tail arms): satin nickel silver, lit by the studio's baked map only. As flat
  // mirrors each face showed one spot of the room (near black from some sides) or the brass ring behind it.
  const satin = () => new THREE.MeshPhysicalMaterial({ color: NICKEL_SILVER, metalness: 1, roughness: 0.26, envMapIntensity: 1.15 });
  for (const n of [1, 2, 3]) { M['n:v' + n] = nickel(); M['rim' + n] = nickel(); M['sp' + n] = satin(); }
  const matFor = name => M[name] || (M[name] = /^b:/.test(name) ? lacquered() : nickel());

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
  // the linkage rods (lever arm to crank): drawn again each frame between the two moving ends
  const rodGeo = new THREE.CylinderGeometry(1.15, 1.15, 1, 14);
  const links = built.levers.filter(l => l.crank).map(l => { const m = new THREE.Mesh(rodGeo, M.ns); m.matrixAutoUpdate = false; model.add(m); return { l, m }; });

  /* ---- the polished metal: mirrored in the studio and in the instrument itself ---- */
  const bellC0 = built.bell ? built.bell.c : V(-36, -316, 0), bellN0 = built.bell ? built.bell.n : V(-0.4, -0.9, -0.2).normalize(), bellR0 = built.bell ? built.bell.r : 152;
  const tracer = (() => {
    const list = built.refl, N = Math.max(1, list.length), data = new Float32Array(N * 12);
    const tex = new THREE.DataTexture(data, N, 3, THREE.RGBAFormat, THREE.FloatType);
    tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    const NT = 16, tintOf = [];
    built.lits.forEach(n => (tintOf[K[n]] = M['b:' + n])); tintOf[K.ns] = M.ns; tintOf[K.silver] = M.silver; tintOf[K.plain] = M['b:plain'];
    const U = {
      vtCaps: { value: tex }, vtPix: { value: 0.001 }, vtRot: { value: roomTurn(new THREE.Matrix3()) }, vtFar: { value: 1500 }, vtMid: { value: V(0, 0, 0) },
      vtBellC: { value: V(0, 0, 0) }, vtBellA: { value: V(1, 0, 0) }, vtBellR: { value: bellR0 }, vtBack: { value: 0 },
      vtTint: { value: Array.from({ length: NT }, () => V(0.03, 0.03, 0.03)) },
    };
    const tubeLike = { upright: 1, edge: 1, tube: 1, front: 1, deep: 1, cool: 0, blob: 0, wave: 0.0045 };
    const plated = { upright: 1, edge: 1, tube: 0, front: 0.6, deep: 1, cool: 0.25, blob: 0, wave: 0, curve: 2 };
    const nsLike = { ...plated, tube: 0.6, cool: 0.6, curve: 1.35 };
    const cfg = new Map();
    for (const [name, m] of Object.entries(M)) {
      if (name === 'dark') continue;
      if (name === 'bellIn') cfg.set(m, { upright: 0, edge: 1, tube: 0, front: 1, deep: 1, cool: 0, blob: 0, wave: 0, inside: true, own: 'flare' });
      // the flare mirrors the studio only: the coil mirrored in so broad and so curved a face came out as jagged shards
      else if (name === 'b:flare') cfg.set(m, { upright: -1, edge: 3.2, tube: 0.72, front: 1, deep: 0.92, cool: 0, blob: 0.62, wave: 0, noTrace: true, own: 'flare' });   // (soft-edged lights, no ripple: it is one big smooth face)
      else if (name === 'b:tail') cfg.set(m, { ...tubeLike, skip: built.skipBell });
      else if (name === 'b:valves') cfg.set(m, { ...tubeLike, tube: 0.35, wave: 0 });
      else if (/^b:/.test(name)) cfg.set(m, { ...tubeLike, own: /^b:v([123])$/.test(name) ? 'v' + name.slice(-1) + 'slide' : null });
      else if (name === 'silver') cfg.set(m, plated);
      else if (/^sp\d$/.test(name)) continue;                                     // (satin: three.js's own shading)
      else cfg.set(m, nsLike);
    }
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
          m.customProgramCacheKey = () => 'vth-studio';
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
    const a = V(0, 0, 0), b = V(0, 0, 0), CENTRE = V(0, -70, 0);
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
      const fm = G('flare').matrixWorld;
      U.vtBellC.value.copy(bellC0).applyMatrix4(fm);
      U.vtBellA.value.copy(bellN0).transformDirection(fm);
      // seen edge-on, the coil's tubes point at the camera: bring up the lit backdrop (see vtStudio)
      U.vtBack.value = smooth(0.72, 0.95, 1 - Math.abs(a.set(0, 0, 1).transformDirection(model.matrixWorld).z));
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
    console.warn('Virtual French Horn: the reflection shader did not compile here; using plain reflections. ' + (gl.getProgramInfoLog(program) || '') + ' ' + (gl.getShaderInfoLog(fs) || '').slice(0, 600));
  };
  tracer.set(opt.reflections === 'plain' ? 'plain' : opt.reflections === 'low' || opt.reflections === false ? 'low' : 'high');

  /* ---- what moves ---- */
  // valves: a spring each (the trumpet's: quick down, a little slower back). x = 0 up, 1 down.
  const valves = [0, 1, 2].map(() => ({ x: 0, v: 0, to: 0 }));
  // parts that pull off: how far each is out just now (mm), where it is going, along which line
  const PARTS = H.parts || {};
  const dirOfPart = p => { const d = PARTS[p] && PARTS[p].move; return d ? P3(d).normalize() : null; };
  const pulls = {};        // part -> { dir, x, to (from setSlides), apart (mm at exploded = 1) }
  const APART = { mouthpiece: 46, mainSlide: 62, v1slide: 52, v2slide: 44, v3slide: 52 };
  for (const p of ['mouthpiece', 'mainSlide', 'v1slide', 'v2slide', 'v3slide']) {
    let d = dirOfPart(p);
    if (!d) d = p === 'mouthpiece' ? (built.mouth ? built.mouth.ax.clone().negate() : V(-1, 0, 0)) : p === 'mainSlide' ? V(-0.982, 0.19, 0) : V(-0.3, -0.954, 0);
    pulls[p] = { dir: d, x: 0, slide: 0, apart: Math.max(APART[p], ((PARTS[p] && +PARTS[p].free) || 0) * 1.5) };
  }
  let exploded = 0, explodedTo = 0;       // 0…1
  let bellOff = 0, bellTo = 0;            // 0 = on, 1 = off (unscrewed and lifted away)
  const BELL_TURNS = 2.5, BELL_LIFT = 60, BELL_PITCH = 1.5;
  const m4 = new THREE.Matrix4(), m4b = new THREE.Matrix4(), q4 = new THREE.Quaternion(), v3 = new THREE.Vector3(), v3b = new THREE.Vector3();
  const VALVE_OF = { v1slide: 0, v2slide: 1, v3slide: 2 };
  function place() {
    for (const [p, s] of Object.entries(pulls)) {
      s.x = s.slide + exploded * s.apart;
      G(p).matrix.makeTranslation(s.dir.x * s.x, s.dir.y * s.x, s.dir.z * s.x);
    }
    // the rotor caps: unscrewed toward +z
    for (const r of built.rotors) {
      const g = G('cap' + r.n), up = exploded * 20;
      g.matrix.makeTranslation(r.c[0], r.c[1], up).multiply(m4.makeRotationZ(exploded * Math.PI * 4)).multiply(m4b.makeTranslation(-r.c[0], -r.c[1], 0));
    }
    // the bell: turned off its thread (it backs away as it turns), then lifted clear along its own axis
    {
      const off = Math.max(bellOff, exploded * 0.86), ring = built.bell && built.bell.ring, c = ring ? ring.c : bellC0, n = ring ? ring.n : bellN0;
      const turn = smooth(0, 0.55, off), lift = smooth(0.5, 1, off);
      const ang = turn * BELL_TURNS * Math.PI * 2, d = turn * BELL_TURNS * BELL_PITCH + lift * BELL_LIFT;
      G('flare').matrix.makeTranslation(c.x + n.x * d, c.y + n.y * d, c.z + n.z * d).multiply(m4.makeRotationAxis(n, ang)).multiply(m4b.makeTranslation(-c.x, -c.y, -c.z));
    }
    // the levers and the rotors' backs
    for (const l of built.levers) {
      const x = valves[l.n - 1] ? valves[l.n - 1].x : 0;
      // the tip swings about 9 mm toward the body (-z), round the hinge rod
      const sgn = v3.crossVectors(l.dir, v3b.copy(l.tip).sub(l.hub)).z < 0 ? 1 : -1;
      const ang = sgn * x * l.swing;
      l.ang = ang;
      G(l.part).matrix.makeTranslation(l.hub.x, l.hub.y, l.hub.z).multiply(m4.makeRotationAxis(l.dir, ang)).multiply(m4b.makeTranslation(-l.hub.x, -l.hub.y, -l.hub.z));
      if (l.rot) G('stop' + l.n).matrix.makeTranslation(l.rot.c[0], l.rot.c[1], 0).multiply(m4.makeRotationZ(l.turn * x * Math.PI / 2)).multiply(m4b.makeTranslation(-l.rot.c[0], -l.rot.c[1], 0));
    }
    for (const { l, m } of links) {
      const a = v3.copy(l.E).applyMatrix4(G(l.part).matrix), b = v3b.set(l.crank[0], l.crank[1], l.crank[2]).applyMatrix4(G('stop' + l.n).matrix);
      const len = a.distanceTo(b) || 1;
      q4.setFromUnitVectors(AY, b.clone().sub(a).multiplyScalar(1 / len));
      m.matrix.compose(a.clone().add(b).multiplyScalar(0.5), q4, V(1, len, 1));
    }
    model.updateMatrixWorld(true);
  }
  place();

  /* ---- what the camera has to fit ---- */
  const cloud = [], cloudOff = [], cloudApart = [];      // as played; with the bell off; taken apart
  {
    const v = new THREE.Vector3();
    const take = (into, only) => {
      model.updateMatrixWorld(true);
      model.traverse(o => {
        if (!o.isMesh || !o.geometry.attributes.position || o.geometry === rodGeo) return;
        if (only && !only.includes(o.parent.name)) return;
        const p = o.geometry.attributes.position, every = Math.max(1, Math.floor(p.count / 220));
        for (let i = 0; i < p.count; i += every) into.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).clone());
      });
    };
    take(cloud);
    bellOff = 1; place(); take(cloudOff, ['flare']);
    bellOff = 0; exploded = 1; place(); take(cloudApart, ['flare', 'mouthpiece', 'mainSlide', 'v1slide', 'v2slide', 'v3slide', 'cap1', 'cap2', 'cap3']);
    exploded = 0; place();
  }
  const box = cloud.reduce((b, p) => { b.x0 = Math.min(b.x0, p.x); b.x1 = Math.max(b.x1, p.x); b.y0 = Math.min(b.y0, p.y); b.y1 = Math.max(b.y1, p.y); b.z0 = Math.min(b.z0, p.z); b.z1 = Math.max(b.z1, p.z); return b; },
    { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity });
  // the Bell view looks straight into the mouth
  VIEWS.bell = { az: Math.atan2(bellN0.x, bellN0.z) * 180 / Math.PI, el: Math.asin(clamp(bellN0.y, -1, 1)) * 180 / Math.PI };

  /* ---- the soft shadow on the table under it (the trumpet's): the footprint seen from above, blurred ---- */
  let stamp = 0, baked = -1;
  const shadow = (() => {
    const W = 1024, H2 = 768, cx = (box.x0 + box.x1) / 2, cz = (box.z0 + box.z1) / 2;
    const halfW = Math.max((box.x1 - box.x0) / 2 + 120, ((box.z1 - box.z0) / 2 + 110) * W / H2), halfH = halfW * H2 / W;
    const floorY = box.y0 - 16;
    const rtA = new THREE.WebGLRenderTarget(W, H2, { depthBuffer: false }), rtB = new THREE.WebGLRenderTarget(W, H2, { depthBuffer: false });
    const cam = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 1, 1400);
    cam.position.set(cx, floorY + 900, cz); cam.up.set(0, 0, -1); cam.lookAt(cx, 0, cz); cam.updateMatrixWorld(true);
    const sil = new THREE.ShaderMaterial({
      uniforms: { y0: { value: floorY } }, depthTest: false, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: 'varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'varying float h; void main(){ float k = 1.0 - 0.8 * smoothstep(0.0, 520.0, h); gl_FragColor = vec4(k, k, k, 1.0); }',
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
  function fit(az, elv) {
    const d = dirOf(az, elv), right = new THREE.Vector3().crossVectors(AY, d).normalize(), up = new THREE.Vector3().crossVectors(d, right);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    const pts = explodedTo > 0.02 ? cloud.concat(cloudApart) : bellTo ? cloud.concat(cloudOff) : cloud;
    for (const p of pts) {
      const x = p.dot(right), y = p.dot(up), z = p.dot(d);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
    }
    const target = right.clone().multiplyScalar((x0 + x1) / 2).addScaledVector(up, (y0 + y1) / 2).addScaledVector(d, (z0 + z1) / 2);
    const tv = Math.tan(camera.fov * RAD / 2), th = tv * camera.aspect, h = Math.max(120, height || 300), w = Math.max(120, width || 600);
    // room kept clear: the view bar underneath, the hint above; with the part names on, a column of tags each side
    // (the page's view bar may wrap to two rows in a narrow box: measure it rather than guess)
    const bar = container.parentElement && container.parentElement.querySelector('.view-bar');
    const below = bar && bar.offsetHeight ? bar.offsetHeight + 12 : 40, above = labelMode === 'fingers' ? 40 : 18, side = labelMode === 'parts' ? Math.min(150, w * 0.24) : 0;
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
  function poseCamera(az, elv, dist, target) {
    eye.position.copy(target).addScaledVector(dirOf(az, elv), dist);
    controls.target.copy(target);
    eye.lookAt(target);
    controls.minDistance = 160; controls.maxDistance = Math.max(dist * 1.6, 7000);
  }
  function currentPose() {
    const q = eye.position.clone().sub(controls.target), dist = q.length();
    return { az: Math.atan2(q.x, q.z) / RAD, el: Math.asin(clamp(q.y / dist, -1, 1)) / RAD, dist, target: controls.target.clone() };
  }
  function goView(name, instant) {
    const v = VIEWS[name]; if (!v) return;
    viewName = name; userMoved = false;
    const f = fit(v.az, v.el);
    if (instant || !width) { tween = null; poseCamera(v.az, v.el, f.dist, f.target); controls.update(); kick(); return; }
    const from = currentPose();
    let daz = v.az - from.az; daz -= Math.round(daz / 360) * 360;
    tween = { t: 0, from, to: { az: from.az + daz, el: v.el, dist: f.dist, target: f.target } };
    kick();
  }
  controls.addEventListener('start', () => { userMoved = true; tween = null; viewName = null; viewCbs.forEach(cb => cb()); });
  controls.addEventListener('change', () => kick());
  renderer.domElement.addEventListener('dblclick', () => goView('front'));

  /* ---- the light: each stretch of the air path has its own brass, which fades to the note's colour ---- */
  const BRASSC = new THREE.Color(brassHex), NSC = new THREE.Color(NICKEL_SILVER), hsl = {};
  const metalOf = (c, out) => { c.getHSL(hsl, THREE.SRGBColorSpace); return out.setHSL(hsl.h, Math.min(1, hsl.s * 1.05), clamp(0.18 + hsl.l * 0.78, 0.45, 0.66), THREE.SRGBColorSpace); };
  const darkOf = (c, out) => { c.getHSL(hsl, THREE.SRGBColorSpace); return out.setHSL(hsl.h, hsl.s, clamp(hsl.l * 0.6, 0.16, 0.36), THREE.SRGBColorSpace); };
  const fades = {};                           // material name -> { mat, base, to, at, busy }
  const fade = (name, base) => (fades[name] = { mat: M[name], base, to: base.clone(), at: 0, busy: false });
  for (const n of built.lits) fade('b:' + n, BRASSC);
  for (const n of [1, 2, 3]) { fade('n:v' + n, NSC); fade('rim' + n, NSC); fade('sp' + n, NSC); }
  function colorTo(name, c, delayMs) { const g = fades[name]; if (!g) return; g.to.copy(c || g.base); g.at = performance.now() + (delayMs || 0); g.busy = true; }
  let lightMode = opt.light === 'moving' ? 'moving' : 'all', lastValves = [false, false, false], lastColor = null;
  const ORDER = (H.lights && H.lights.length ? H.lights : ['leadpipe', 'main', 'return', 'valves', 'v1', 'v2', 'v3', 'body', 'tail', 'flare']).filter(n => n !== 'mouthpiece');
  function light() {
    const on = !!lastColor, all = lightMode === 'all';
    const metal = on ? metalOf(new THREE.Color(lastColor), new THREE.Color()) : null;
    const pale = on ? metal.clone().lerp(NSC, 0.42) : null, dark = on ? darkOf(new THREE.Color(lastColor), new THREE.Color()) : null;
    let step = 0;
    for (const n of ORDER) {
      const v = /^v([123])$/.exec(n);
      if (v) {
        const down = on && lastValves[+v[1] - 1], d = all ? step * 55 : 0;
        colorTo('b:' + n, down ? metal : null, d); colorTo('n:' + n, down ? pale : null, d);
        colorTo('rim' + v[1], down ? dark : null, 0); colorTo('sp' + v[1], down ? pale : null, 0);
        if (down && all) step++;
      } else { colorTo('b:' + n, on && all ? metal : null, on && all ? step * 55 : 0); if (on && all) step++; }
    }
    for (const n of built.lits) if (!ORDER.includes(n)) colorTo('b:' + n, null, 0);
  }

  /* ---- the labels ---- */
  let disposed = false, raf = 0, timer = 0, lastT = 0;
  const gTags = el('g', { style: 'display:none' }, overlay), gFing = el('g', { style: 'display:none' }, overlay);
  const TAGS = (H.labels || []).map(L => {
    const lead = el('line', { class: 'lead' }, gTags), dot = el('circle', { class: 'dot', r: 2.6 }, gTags);
    const g = el('g', { class: 'tag' }, gTags), w = L.text.length * 6.9 + 16;
    el('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 6 }, g);
    const t = el('text', { y: 4.4 }, g); t.textContent = L.text;
    const part = L.part && groups3[L.part] ? L.part : (L.part && /^v[123]$/.test(L.part) && groups3[L.part + 'slide'] ? L.part + 'slide' : FIXED);
    return { text: L.text, part, at: P3(L.at), lead, dot, g, w, x: 0, y: 0 };
  });
  const FING = built.levers.map(l => {
    const g = el('g', { class: 'fing' }, gFing);
    el('circle', { r: 11 }, g);
    const t = el('text', { y: 4.8 }, g); t.textContent = l.n;
    return { l, g };
  });
  const tmp = new THREE.Vector3();
  const toScreen = (obj, p) => {
    tmp.copy(p).applyMatrix4(obj.matrixWorld).project(camera);
    return [(tmp.x + 1) / 2 * width, (1 - tmp.y) / 2 * height];
  };
  function drawLabels() {
    gTags.style.display = labelMode === 'parts' ? '' : 'none';
    gFing.style.display = labelMode === 'fingers' ? '' : 'none';
    if (labelMode === 'fingers') {
      for (const f of FING) {
        const s = toScreen(G(f.l.part), f.l.tip), o = toScreen(G(f.l.part), f.l.hub);
        const d = unit(sub(s, o));
        f.g.setAttribute('transform', `translate(${(s[0] + d[0] * 15).toFixed(1)} ${(s[1] + d[1] * 15).toFixed(1)})`);
        f.g.setAttribute('class', 'fing' + (valves[f.l.n - 1] && valves[f.l.n - 1].to > 0.5 ? ' down' : ''));
      }
    }
    if (labelMode === 'parts' && TAGS.length) {
      // a column of tags each side of the horn, each as near its part's height as its neighbours allow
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
    const rise = Math.asin(clamp((eye.position.y - controls.target.y) / (eye.position.distanceTo(controls.target) || 1), -1, 1));   // how far above the horn's own level the eye is
    shadow.plane.visible = rise > 0.1;
    shadow.plane.material.uniforms.k.value = 0.3 * smooth(0.1, 0.4, rise);
    if (shadow.plane.visible && shadow.stale()) shadow.bake();
    if (M['b:flare']) M.bellIn.color.copy(M['b:flare'].color);        // the bell's inside takes the note's colour with its outside
    tracer.aim();
    renderer.render(scene, camera);
    if (shaderFailed && tracer.level !== 'plain') { tracer.set('plain'); renderer.render(scene, camera); }   // never leave the page without its horn
    drawLabels();
  }
  const toward = (x, to, rate, dt) => to > x ? Math.min(to, x + rate * dt) : Math.max(to, x - rate * dt);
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
    // the valves: a finger's quick press, a spring's return
    valves.forEach((s, i) => {
      // a valve slide only comes out with its valve held down
      const part = 'v' + (i + 1) + 'slide', held = pulls[part] && (pulls[part].slide > 0.5 || explodedTo > 0.02 || exploded > 0.02);
      const to = Math.max(s.to, held ? 1 : 0);
      if (Math.abs(to - s.x) > 1e-3 || Math.abs(s.v) > 1e-2) {
        const w = to > s.x ? 62 : 46, z = 0.72;
        let t = dt; while (t > 0) { const h = Math.min(t, 0.004); s.v += (w * w * (to - s.x) - 2 * z * w * s.v) * h; s.x += s.v * h; t -= h; }
        if (Math.abs(to - s.x) < 0.002 && Math.abs(s.v) < 0.05) { s.x = to; s.v = 0; }
        busy = true;
      }
    });
    for (const s of Object.values(pulls)) if (s.slide !== s.slideTo && s.slideTo != null) { s.slide = toward(s.slide, s.slideTo, 90, dt); busy = moved = true; }
    if (exploded !== explodedTo) { exploded = toward(exploded, explodedTo, 1 / 0.9, dt); busy = moved = true; }
    if (bellOff !== bellTo) { bellOff = toward(bellOff, bellTo, 1 / 1.6, dt); busy = moved = true; }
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

  const refit = () => { if (width && viewName && !userMoved) goView(viewName); };      // what is on show has changed size
  const api = {
    // which valves are down ([first, second, third]) and the note's colour (null: plain brass)
    setValves(v, color) {
      lastValves = [0, 1, 2].map(i => !!(v && v[i]));
      lastColor = color || null;
      valves.forEach((s, i) => (s.to = lastValves[i] ? 1 : 0));
      light();
      kick();
    },
    setLight(mode) { lightMode = mode === 'moving' ? 'moving' : 'all'; light(); kick(); },
    // how far each slide is pulled out, mm: { main, v1, v2, v3 }
    setSlides(s) {
      const map = { main: 'mainSlide', v1: 'v1slide', v2: 'v2slide', v3: 'v3slide', mouthpiece: 'mouthpiece' };
      for (const k in s || {}) { const p = pulls[map[k] || k]; if (p) p.slideTo = clamp(+s[k] || 0, 0, 80); }
      kick();
    },
    setBell(state) { bellTo = state === 'off' || state === false ? 1 : 0; refit(); kick(); },
    get bell() { return bellTo ? 'off' : 'on'; },
    setExploded(k) { explodedTo = clamp(+k || 0, 0, 1); refit(); kick(); },
    setLabels(mode) {
      labelMode = mode === 'fingers' || mode === 'parts' ? mode : 'off';
      if (width && viewName && !userMoved) goView(viewName, true);     // the tags need their room
      render(); kick();
    },
    get labels() { return labelMode; },
    setView(name) { goView(name === 'under' ? 'bottom' : name === 'side' ? 'front' : name); },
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
      valves.forEach((s, i) => { const part = 'v' + (i + 1) + 'slide'; s.x = Math.max(s.to, pulls[part] && ((pulls[part].slideTo || 0) > 0.5 || explodedTo > 0.02) ? 1 : 0); s.v = 0; });
      for (const s of Object.values(pulls)) if (s.slideTo != null) s.slide = s.slideTo;
      exploded = explodedTo; bellOff = bellTo; stamp++;
      for (const g of Object.values(fades)) { g.mat.color.copy(g.to); g.busy = false; }
      if (tween) { const b = tween.to; poseCamera(b.az, b.el, b.dist, b.target); tween = null; }
      render();
    },
    info() {
      const p = currentPose();
      return { valves: valves.map(s => +s.x.toFixed(2)), labels: labelMode, light: lightMode, view: viewName, bell: bellTo ? 'off' : 'on', exploded: +exploded.toFixed(2),
        slides: Object.fromEntries(Object.entries(pulls).map(([k, s]) => [k, +s.x.toFixed(1)])), triangles, reflections: tracer.level, reflectors: tracer.count, autoLow,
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
    // for the test page: put the camera anywhere
    look(az, elv, zoom = 1, at = null) { const f = fit(az, elv); tween = null; viewName = null; poseCamera(az, elv, f.dist / zoom, at ? V(at[0], at[1], at[2] || 0) : f.target); render(); },
    // where a point of the horn's frame (mm) is on the box, in pixels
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
