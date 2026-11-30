// Virtual Trombone — the 3D model.
// The same B♭ tenor trombone as the drawing (trombone-2d.js), built in three dimensions from the drawing's own
// measurements: every tube, sleeve, brace and ring is a round solid of the size the drawing gives it.
// Its metals are the drawing's: gold-lacquered brass (the tubing and the bell), lacquered nickel silver (sleeves,
// braces, ferrules, the water key), chrome (the inner slide), silver plate (the mouthpiece). The brass is a shade
// yellower than the Virtual Trumpet's. When a note plays, the tubing the air goes through takes the note's colour as
// polished metal of that colour, running from the slide round the tuning slide to the bell (or only the slide).
// The polished metal is lit and mirrored the Virtual Trumpet's way: in a studio written as a shader function, and in
// the instrument itself (see STUDIO_GLSL and TRACE_GLSL). createTrombone(el, { reflections: 'low' }) or
// .setQuality('low') turns the self-reflections off, and the viewer does so by itself if frames get slow; if the
// shader will not compile on some machine it falls back to three.js's own shading.
//
// Millimetres. +x = toward the bell (forward), +y = up, +z = toward whoever looks at the drawing (the player's right).
// Origin: the mouthpiece rim, on the axis of the slide's upper tube.
//
// THE ONE THING THE DRAWING HIDES. A trombone is not flat. Its slide cannot lie in the same plane as its bell: the
// upper slide tube would have to pass through the bell's flare (it is 57 mm from the bell's axis, the rim is 102 mm
// round). The bell section turns on the slide receiver, and it is put together as a V. The catalogue photo the
// drawing was measured from has the V closed until the slide all but touches the bell's rim, and is taken from
// between the two halves so it LOOKS flat: both halves are turned away from the camera, and both look narrower than
// they are. Measured in the photo (the braces' slant, the counterweight's round face seen as an ellipse, the slide
// just clearing the rim): the slide's plane is about 32 degrees one way, the bell section's about 22 degrees the
// other. So here the slide is 71.4 / cos 32 = 84 mm wide and the tuning slide 108.4 / cos 22 = 117 mm, each in its
// own plane, 54 degrees apart: looked at from the side (the drawing's view) they land exactly on the drawing.
//
//   const t = createTrombone(container, { labels: 'off', view: 'side', hold: 'picture' });
//   t.setNote({ slide: 260, color: '#30C0C6', mark: { n: 4 } });   // the slide goes out to 4th position and lights
//   t.setLight('all' | 'moving');    // what lights: all the tubing the air goes through, or only the slide
//   t.setNote(null);                                                // back to 1st
//   t.setPosition(4)                 // the same, by position number (1 to 7)
//   t.setLabels('off' | 'positions' | 'parts');
//   t.setView('side' | 'angle' | 'player' | 'bell' | 'top' | 'under' | 'back');
//   t.setHold('picture' | 'played'); // picture: the V as closed as the catalogue photo has it (the drawing);
//                                    // played: the bell section turned further out, as most players set it
//   t.setAutoRotate(true); t.resize(); t.settle(); t.info(); t.dispose(); t.onViewChange(cb)
//   t.setQuality('high' | 'low');    // the instrument mirrored in itself, or the studio only
//
// An ES module. trombone-3d.bundle.js is the same code and three.js as one ordinary script (for file://):
// run  sh _tools/build-bundle.sh  after EVERY edit of this file.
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

/* ------------------------------------------------------------------ *
 *  Measurements: the drawing's (trombone-2d.js). Lengths along the instrument are the drawing's own. Distances
 *  ACROSS it are the drawing's divided by the cosine of the angle that half is turned from the picture.
 * ------------------------------------------------------------------ */
const SLIDE_DEG = 32, BELL_DEG = 22;      // how far the slide's plane and the bell section's are turned from the picture
const KA = 1 / Math.cos(SLIDE_DEG * Math.PI / 180), KB = 1 / Math.cos(BELL_DEG * Math.PI / 180);
const S = {                               // the slide, in its own plane (z = 0)
  yU: 0, yL: -71.4 * KA,                  // its two tubes: 71.4 mm apart in the picture, 84 mm in fact
  r: 7.4, rIn: 6.7,                       // outer slide, inner slide
  recv: [50.9, 75],                       // the mouthpiece receiver (upper tube)
  barrelU: [75, 111.5], ringU: [111.5, 118],  // upper tube: the cork barrel, the slide lock's ring
  nut: [35.9, 46.8],                      // the bell lock nut (lower tube)
  barrelL: [72, 108], ringL: [108, 115],  // lower tube: the cork barrel and its end ring
  topU: 118.5, topL: 115.5, end: 757,     // the outer slide: the top of each tube, the end of the crook's ferrules
  bendX: 768, crookR: 27.6,               // the crook ("D" shaped): where its bends start, their radius
  innerBrace: 67.7, brace: 130.7,         // left-hand (fixed) brace; right-hand (moving) brace
  innerEnd: 750,                          // where the inner slide tubes stop, inside the crook's ferrules
};
// The bell section, in its own frame: the same axes, turned TILT degrees about PIVOT (where the gooseneck bends),
// so the bell leans away from the slide as it does on the instrument.
const TILT = Math.atan(Math.tan(2.75 * Math.PI / 180) * KB) * 180 / Math.PI, PIVOT = [-110, S.yL];   // 2.75 in the picture
const B = { y: S.yL + 108.4 * KB, rimX: 310.8, rimR: 102.2 };   // the bell: its axis (108.4 from the gooseneck in the picture), its rim
const T = {                               // the tuning slide (behind the player's shoulder)
  // Its bow, measured again for this model (the middle of the tube, row by row in the photo): not quite half a
  // circle. It is 50.3 mm deep and reaches -317.8; the drawing's half circle of 54.2 is 4 mm deeper at the shoulders.
  bowX: -267.5, deep: 50.3,
  sleeve: [-260, -184], ferr: [-184, -159],   // on each leg: the slide's own sleeve, the bell section's ferrule
  brace: -248.5, back: -172,              // its own brace (it carries the counterweight); the bell section's
  weight: 20.5,                           // the counterweight's radius (its face in the photo is 40.5 mm tall)
};
const NECK_R = 7.8;                       // the gooseneck
const BRACE_X = 16.2;                     // the bell brace (the left thumb goes round it), just behind the cup
// What the drawing cannot show (it is flat), so these are this file's own:
const WEIGHT_THICK = 12;                  // the counterweight: a disc this thick (its edge shows 4.6 mm wide in the photo)
const WALL = 0.6;                         // the bell's sheet brass
const BEAD = 1.9;                         // the rolled rim (a wire rolled into the bell's edge): its radius
const V_PICTURE = SLIDE_DEG + BELL_DEG;    // the V between the slide's plane and the bell section's, as in the picture
const V_PLAYED = 80;                      // and as most players set it: "a right angle, or a little less"

// Slide positions (the drawing's): 0, 82, 168, 260, 357, 460 and 570 mm
const L_BB = 2750, FLAT_7TH = 0.312;
export const slideFor = (n, raised) => L_BB / 2 * (Math.pow(2, (n - 1 - (raised ? FLAT_7TH : 0)) / 12) - 1);
export const POSITIONS = [1, 2, 3, 4, 5, 6, 7].map(n => slideFor(n));
const POS = POSITIONS;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const unit = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const COS_T = Math.cos(TILT * Math.PI / 180), SIN_T = Math.sin(TILT * Math.PI / 180);
// a point of the bell section (its own frame) -> where it is in the slide's frame, with the instrument flat
const BF = (x, y) => { const dx = x - PIVOT[0], dy = y - PIVOT[1]; return [PIVOT[0] + dx * COS_T - dy * SIN_T, PIVOT[1] + dx * SIN_T + dy * COS_T]; };

// a polyline with its corners rounded (the drawing's)
function rounded(pts, R, step = 4) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], a = unit(sub(p, pts[i - 1])), b = unit(sub(pts[i + 1], p));
    const r = Array.isArray(R) ? R[i - 1] : R, cr = a[0] * b[1] - a[1] * b[0];
    const th = Math.acos(clamp(a[0] * b[0] + a[1] * b[1], -1, 1));
    if (th < 1e-4 || !r) { out.push(p); continue; }
    const t = r * Math.tan(th / 2), s = Math.sign(cr);
    const p0 = [p[0] - a[0] * t, p[1] - a[1] * t], c = [p0[0] - a[1] * s * r, p0[1] + a[0] * s * r];
    const a0 = Math.atan2(p0[1] - c[1], p0[0] - c[0]), n = Math.max(2, Math.ceil(th * 180 / Math.PI / step));
    for (let k = 0; k <= n; k++) { const an = a0 + s * th * k / n; out.push([c[0] + r * Math.cos(an), c[1] + r * Math.sin(an)]); }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function catmull(pts, per = 8) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      out.push(p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  out.push(pts[pts.length - 1].slice());
  return out;
}
// A U-bend lying in the xy plane: from (x0, yA) to where the bend starts (xb), round, and back to (x0, yB). The bend
// is `deep` mm deep (negative: it bends toward -x); each corner is a quarter of an ellipse, `wide` mm across.
function uBend(x0, xb, yA, yB, deep, wide, step = 2) {
  const sg = Math.sign(yB - yA), out = [[x0, yA]], n = Math.ceil(90 / step), full = Math.abs(yB - yA) - 2 * wide < 1e-6;
  for (let k = 0; k <= n; k++) { const th = k / n * Math.PI / 2; out.push([xb + deep * Math.sin(th), yA + sg * wide * (1 - Math.cos(th))]); }
  for (let k = full ? n - 1 : n; k >= 0; k--) { const th = k / n * Math.PI / 2; out.push([xb + deep * Math.sin(th), yB - sg * wide * (1 - Math.cos(th))]); }
  out.push([x0, yB]);
  return out;
}
const lengths = pts => { let L = 0; return pts.map((p, i) => (L += i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0)); };

/* ------------------------------------------------------------------ *
 *  The bell
 * ------------------------------------------------------------------ */
// The outline read off the catalogue photo, d mm back from the rim (the drawing's table and smoothing).
const BELL = [[0, 102.2], [2, 101.9], [4, 101.2], [5.3, 100], [6.5, 98.4], [7.9, 95], [9.2, 91.5], [10.6, 86.5], [12, 81],
  [13.4, 77], [14.6, 75], [15.9, 72.8], [18.4, 69.4], [20.8, 66], [23.3, 63.3], [25.7, 60.5], [28.2, 58.3], [30.6, 56.1],
  [33, 53.4], [36.6, 51], [40.2, 48], [43.8, 45.2], [47.4, 43.6], [50.9, 42], [54.5, 40], [58.1, 38.3], [61.6, 37.3],
  [65.1, 35.7], [68.7, 34.7], [72.2, 33.8], [79.2, 31.8], [86.2, 30.4], [93.3, 29], [100.2, 28.1], [107.3, 26.8],
  [114.3, 25.4], [123.6, 24.5], [132.9, 23.4], [142.2, 22.5], [151.5, 21.9], [160.8, 21.4], [170.1, 20.8], [179.4, 20.2],
  [188.7, 19.6], [197.9, 19.3], [207.2, 18.7], [216.5, 18.5], [235.1, 17.4], [253.7, 16.7], [272.2, 15.9], [300, 15.3],
  [318.6, 14.5], [337.2, 13.9], [355.7, 13.6], [374, 13], [392.8, 12.8], [411.3, 12.2], [430, 12.1], [448.5, 11.6],
  [467, 11.3], [500, 10.9], [520, 10.8]];
const bellR = (() => {
  const n = BELL.length, x = BELL.map(p => p[0]), y = BELL.map(p => Math.log(p[1])), h = [], dl = [], m = [];
  for (let i = 0; i < n - 1; i++) { h[i] = x[i + 1] - x[i]; dl[i] = (y[i + 1] - y[i]) / h[i]; }
  m[0] = dl[0]; m[n - 1] = dl[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = dl[i - 1] * dl[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / dl[i - 1] + (h[i] + 2 * h[i - 1]) / dl[i]);
  const raw = d => {
    if (d <= 0) return y[0]; if (d >= x[n - 1]) return y[n - 1];
    let i = 0; while (d > x[i + 1]) i++;
    const t = (d - x[i]) / h[i], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * h[i] * m[i + 1];
  };
  const N = 520, Sm = new Float64Array(N + 1);
  for (let i = 0; i <= N; i++) Sm[i] = raw(i);
  const Tm = Sm.slice(), g = j => j < 0 ? 2 * Tm[0] - Tm[-j] : j > N ? 2 * Tm[N] - Tm[2 * N - j] : Tm[j];
  for (let i = 1; i < N; i++) {
    const sig = clamp(1.2 + i * 0.05, 1.2, 9), w = Math.ceil(sig * 2.5); let a = 0, b = 0;
    for (let k = -w; k <= w; k++) { const q = Math.exp(-k * k / (2 * sig * sig)); a += g(i + k) * q; b += q; }
    Sm[i] = a / b;
  }
  return d => { if (d <= 0) return BELL[0][1]; if (d >= N) return Math.exp(Sm[N]); const i = Math.floor(d), t = d - i; return Math.exp(Sm[i] + (Sm[i + 1] - Sm[i]) * t); };
})();
// The bell's real shape near its rim. The photo looks a little way INTO the bell (about 10 degrees off the side), so
// the last 14 mm of the table above is not the flare at all: it is the far half of the rim's circle, seen as an
// ellipse (the numbers fit one 20 mm wide). In the drawing that is what should be there. Turned into a solid it would
// be a bell with a rounded-over lip, so here the flare carries on from where the table can be trusted (FLARE_FROM mm
// back) out to the rim, as the horn curve r = c / (d + d0)^g that leaves the table with the same radius and slope and
// reaches the rim's radius at d = 0. It gets steadily steeper, to about 65 degrees at the rim, and ends in the bead.
const FLARE_FROM = 30;
const flare = (() => {
  const D = FLARE_FROM, r0 = bellR(D), k = -(bellR(D + 2) - bellR(D - 2)) / 4 / r0;   // k = g / (D + d0)
  const want = (B.rimR - BEAD * 1.42 + WALL * 0.42) / r0;    // the sheet's edge, under the bead
  const f = u => Math.pow(u / (u - D), k * u);
  let lo = D + 0.5, hi = 4000;
  if (f(hi) >= want) return { d0: Infinity, r: d => r0 * Math.exp(k * (D - d)) };   // (never, with this table)
  for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (f(mid) > want) lo = mid; else hi = mid; }
  const u = (lo + hi) / 2, g = k * u, d0 = u - D, c = r0 * Math.pow(u, g);
  return { d0, g, r: d => c * Math.pow(d + d0, -g) };
})();
// the bell's outside radius, d mm back from the rim
const bellOut = d => d >= FLARE_FROM ? bellR(d) : flare.r(Math.max(0, d));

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
  // capA / capB: 'flat' or 'round'. wide: how much wider than tall its section is (1 = round), tall being the
  // direction that starts out along z.
  sweep(path, rad, { segs = 24, capA = null, capB = null, wide = 1 } = {}) {
    const n = path.length;
    const R = path.map((p, i) => typeof rad === 'function' ? rad(i) : Array.isArray(rad) ? rad[i] : rad);
    const Tg = path.map((p, i) => path[Math.min(n - 1, i + 1)].clone().sub(path[Math.max(0, i - 1)]).normalize());
    const L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + path[i].distanceTo(path[i - 1]));
    // a frame carried along the path without twisting
    let N = (Math.abs(Tg[0].z) < 0.9 ? AZ : AY).clone();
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
        const p = c.clone().addScaledVector(Ns[i], cs * r * wide).addScaledVector(Bs[i], sn * r);
        const nn = Ns[i].clone().multiplyScalar(cs / wide).addScaledVector(Bs[i], sn).normalize();
        nn.addScaledVector(Tg[i], lean).normalize();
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
          this.vert(path[i].clone().addScaledVector(Ns[i], Math.cos(ph) * R[i] * wide).addScaledVector(Bs[i], Math.sin(ph) * R[i]), nn);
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
 *  The trombone's parts. Four solids:
 *    bell   the bell section's own frame (it leans 2.75 degrees): tuning slide, bell, sleeves, braces, counterweight
 *    neck   the gooseneck, the slide receiver and the bell brace (they turn with the bell section, but do not lean)
 *    fixed  the inner slide: its two chrome tubes, the cork barrels, the left-hand brace, the mouthpiece
 *    slide  the outer slide: the part that moves
 * ------------------------------------------------------------------ */
function buildParts() {
  // one pile for each metal in each part of the instrument (the brass of each stretch of tubing is its own, so each
  // can take the note's colour in its turn)
  const Q = {};
  for (const k of ['bow', 'bell', 'bellNs', 'weight', 'neck', 'neckNs', 'chrome', 'mouth', 'fixedNs', 'slideB', 'slideNs', 'cork', 'rubber']) Q[k] = new Pile();
  const segsFor = r => r > 40 ? 96 : r > 9 ? 44 : r > 4 ? 32 : 20;
  // a round solid lying along x, or standing along y; its edges broken by a small bevel
  const cylX = (p, x0, x1, y, r, b = 0.3) => { b = Math.min(b, (x1 - x0) / 3, r / 2); return p.rev([[x0, 0], [x0, r - b], [x0 + b, r], [x1 - b, r], [x1, r - b], [x1, 0]], V(0, y, 0), AX, { segs: segsFor(r) }); };
  const ringX = (p, xc, w, y, r) => cylX(p, xc - w / 2, xc + w / 2, y, r, 0.4);
  const cylY = (p, x, y0, y1, r, b = 0.3) => { b = Math.min(b, (y1 - y0) / 3, r / 2); return p.rev([[y0, 0], [y0, r - b], [y0 + b, r], [y1 - b, r], [y1, r - b], [y1, 0]], V(x, 0, 0), AY, { segs: segsFor(r) }); };
  const ringY = (p, x, yc, h, r) => cylY(p, x, yc - h / 2, yc + h / 2, r, 0.4);
  const flat = pts => pts.map(q => V(q[0], q[1], 0));
  // a knurled band (the grip on a nut or a lock ring): n fine ridges along it
  const knurlX = (p, x0, x1, y, r, n) => p.rev([[x0, 0], [x0, r - 0.5], [x0 + 0.4, r], [x1 - 0.4, r], [x1, r - 0.5], [x1, 0]], V(0, y, 0), AX, { segs: n * 6, flute: { n, depth: 0.2, above: r - 0.3 } });
  // The mirror rays' list (see TRACE_GLSL): every tube once more, as a plain capsule or a flat-ended cylinder. Each is
  // in the frame of the part it belongs to (own: 'lean' the bell section, 'turn' the gooseneck, 'model' the inner
  // slide, 'slide' the outer slide) and carries the number of its metal (K), whose colour tints what it mirrors.
  const refl = [], K = { slide: 0, neck: 1, bow: 2, bell: 3, ns: 4, chrome: 5, dark: 6 };
  let skipBell = [-1, -1], bellInsideFrom = 0;
  const rc = (own, a, b, r, kind, flat) => refl.push({ own, a, b, r, kind, flat: !!flat });
  const rcX = (own, x0, x1, y, r, kind) => rc(own, V(x0, y, 0), V(x1, y, 0), r, kind, true);
  const rcY = (own, x, y0, y1, r, kind) => rc(own, V(x, y0, 0), V(x, y1, 0), r, kind, true);
  const rcPath = (own, pts, r, n, kind) => {            // n capsules along a path in the xy plane
    const L = lengths(pts), tot = L[L.length - 1];
    const at = s => { let i = 1; while (i < pts.length - 1 && L[i] < s) i++; const t = clamp((s - L[i - 1]) / (L[i] - L[i - 1] || 1), 0, 1); return V(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t, 0); };
    for (let k = 0; k < n; k++) rc(own, at(tot * k / n), at(tot * (k + 1) / n), typeof r === 'function' ? r((k + 0.5) / n) : r, kind);
  };

  /* ---- the bell section (its own frame) ---- */
  {
    // the tuning slide's bow: its bore grows all the way round, from the gooseneck's size to the bell tail's
    const bow = uBend(T.bowX + 9, T.bowX, B.y, S.yL, -T.deep, (B.y - S.yL) / 2);
    const Lb = lengths(bow), tot = Lb[Lb.length - 1];
    Q.bow.sweep(flat(bow), bow.map((p, i) => 10.4 - 2.0 * smooth(0.08, 0.92, Lb[i] / tot)), { segs: 44 });
    rcPath('lean', bow, u => 10.4 - 2.0 * smooth(0.08, 0.92, u), 9, K.bow);
  }
  {
    // The bell: sheet brass turned about its axis. Its outside from the tail to the rim, round the rolled bead, and
    // its inside all the way back down the throat.
    const out = [], x0 = T.ferr[1] - 5;
    for (let x = x0; ;) {
      const d = B.rimX - x;
      out.push([x, bellOut(d)]);
      if (d <= 0) break;
      x = Math.min(B.rimX, x + clamp(d * 0.035, 0.35, 6));
    }
    // the inside: the same curve, one sheet's thickness in
    const inn = out.map((p, i) => {
      const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], t = unit(sub(b, a));
      return [p[0] + t[1] * WALL, p[1] - t[0] * WALL];
    });
    // the bead: rolled back from the rim, so the bell's face runs smoothly into it and it stands proud behind
    const n = out.length, tEnd = unit(sub(out[n - 1], out[n - 2])), nf = [tEnd[1], -tEnd[0]];
    const pEnd = inn[n - 1], c = [pEnd[0] - nf[0] * BEAD, pEnd[1] - nf[1] * BEAD];
    const bMax = 2 * Math.PI - Math.acos((BEAD - WALL) / BEAD), arc = [];
    for (let k = 0; k <= 40; k++) {
      const be = bMax * (1 - k / 40);
      arc.push([c[0] + BEAD * (nf[0] * Math.cos(be) + tEnd[0] * Math.sin(be)), c[1] + BEAD * (nf[1] * Math.cos(be) + tEnd[1] * Math.sin(be))]);
    }
    const profile = [...out.slice(0, n - 1), ...arc, ...inn.slice(0, n - 1).reverse()];
    Q.bell.rev(profile, V(0, B.y, 0), AX, { segs: 128, crease: 40 });
    // where the inside begins in that solid (the bell's face, from the bead inward): it is shaded as a hollow
    bellInsideFrom = (n - 1 + arc.length - 1) * 128 * 6;
    if (Q.bell.idx.length !== (profile.length - 1) * 128 * 6) bellInsideFrom = Q.bell.idx.length;   // (never: the profile has no doubled points)
    // the bell as the mirror rays meet it: steps of plain cylinders, from its tail to 16 mm short of the rim
    const bx = [x0, -60, 30, 100, 150, 190, 220, 242, 258, 270, 280, 288, 295];
    for (let i = 1; i < bx.length; i++) rcX('lean', bx[i - 1], bx[i], B.y, bellOut(B.rimX - (bx[i - 1] + bx[i]) / 2), K.bell);
  }
  {
    /* on each leg: the tuning slide's own sleeve (toward the bow) and the bell section's ferrule (toward the bell) */
    const [s0, s1] = T.sleeve, [f0, f1] = T.ferr;
    cylX(Q.bellNs, s0, s1 + 1, B.y, 10.8); ringX(Q.bellNs, s0 + 1.4, 2.8, B.y, 11.4);
    cylX(Q.bellNs, f0, f1, B.y, 11.5); ringX(Q.bellNs, f0 + 1.6, 3.2, B.y, 12.3); ringX(Q.bellNs, f1 - 1.2, 2.4, B.y, 12.0);
    cylX(Q.bellNs, s0, s1 + 1, S.yL, 8.7); ringX(Q.bellNs, s0 + 1.4, 2.8, S.yL, 9.3);
    cylX(Q.bellNs, f0, f1, S.yL, 9.2); ringX(Q.bellNs, f0 + 1.6, 3.2, S.yL, 9.9); ringX(Q.bellNs, f1 - 1.2, 2.4, S.yL, 9.7);
    // the two braces across the legs: a post with a collar at each end, its ends let into the sleeves
    const post = (x, rLow, rHigh) => {
      const y0 = S.yL + rLow - 1, y1 = B.y - rHigh + 1, in0 = y0 - rLow * 0.55, in1 = y1 + rHigh * 0.55;
      cylY(Q.bellNs, x, in0, in1, 4.9);
      cylY(Q.bellNs, x, in0, y0 + 13, 5.8); ringY(Q.bellNs, x, y0 + 13, 2.2, 6.3);
      cylY(Q.bellNs, x, y1 - 13, in1, 5.8); ringY(Q.bellNs, x, y1 - 13, 2.2, 6.3);
    };
    post(T.brace, 8.7, 10.8); post(T.back, 9.2, 11.5);
    // the counterweight: a round weight clamped on the tuning slide's brace, held by one screw
    const cx = T.brace - 1, cy = (B.y + S.yL) / 2, r = T.weight, h = WEIGHT_THICK / 2;
    // (its two faces are a little domed, 0.8 mm: a dead-flat polished face mirrors one spot of the room and looks painted)
    const dome = []; for (let k = 0; k <= 10; k++) { const q = (r - 3.2) * k / 10; dome.push([-h - 0.8 * (1 - (k / 10) ** 2), q]); }
    Q.weight.rev([...dome, [-h + 0.5, r - 2.7], [-h + 0.5, r - 1.6], [-h + 1.6, r], [h - 1.6, r], [h - 0.5, r - 1.6], [h - 0.5, r - 2.7], ...dome.map(p => [-p[0], p[1]]).reverse()],
      V(cx, cy, 0), AZ, { segs: 72, crease: 25 });
    Q.weight.rev([[0, 0], [0, 2.7], [1.0, 2.5], [1.0, 0]], V(cx - r + 7.6, cy, h - 0.05), AZ, { segs: 20 });
    rcX('lean', s0, f1, B.y, 11.2, K.ns); rcX('lean', s0, f1, S.yL, 9.1, K.ns);
    rcY('lean', T.brace, S.yL + 8, B.y - 10, 5.2, K.ns); rcY('lean', T.back, S.yL + 8, B.y - 10, 5.2, K.ns);
    rc('lean', V(cx, cy, -h), V(cx, cy, h), r, K.ns, true);
  }

  /* ---- the gooseneck, the slide receiver and the bell brace (the slide's frame; they turn with the bell) ---- */
  // where the brace meets the underside of the bell's stem (the stem leans, so look for it)
  let xb = BRACE_X;
  const under = x => BF(x, B.y - bellOut(B.rimX - x));
  for (let k = 0; k < 6; k++) xb += BRACE_X - under(xb)[0];
  const yTop = under(xb)[1];
  {
    const goose = rounded([BF(T.ferr[1] - 3, S.yL), PIVOT, [-7, S.yL]], 700, 1);
    Q.neck.sweep(flat(goose), NECK_R, { segs: 36 });
    rcPath('turn', goose, NECK_R, 4, K.neck);
    rcX('turn', -9.3, S.nut[0] + 1, S.yL, 8.2, K.ns); rcY('turn', BRACE_X, S.yL + 6, yTop, 5.4, K.ns);
    cylX(Q.neckNs, -9.3, S.nut[0] + 1, S.yL, 8.2); ringX(Q.neckNs, -8.1, 2.4, S.yL, 8.8);
    cylY(Q.neckNs, BRACE_X, S.yL + 2, yTop + 5, 5.4);
    cylY(Q.neckNs, BRACE_X, S.yL + 2, S.yL + 26, 6.4); ringY(Q.neckNs, BRACE_X, S.yL + 26, 2.4, 6.9);
    ringY(Q.neckNs, BRACE_X, yTop - 3.4, 4.6, 6.5);
  }
  {
    // the plate the brace is soldered to: a diamond wrapped round the bell's stem (bell frame). The drawing shows
    // the half of it that faces us: 27 mm each way along the stem, 12.5 mm up its side at the middle.
    const HALF = 27, rise = 12.5, rows = [];
    const rMid = bellOut(B.rimX - xb), phiMax = Math.acos(clamp(1 - rise / rMid, -1, 1));
    for (let i = 0; i <= 36; i++) {
      const u = -HALF + 2 * HALF * i / 36, x = xb + u, edgeU = 1 - Math.abs(u) / HALF;
      const pm = phiMax * Math.pow(edgeU, 1.25), r0 = bellOut(B.rimX - x), row = [];
      for (let j = 0; j <= 28; j++) {
        const s = -1 + 2 * j / 28, ph = pm * s;
        const lift = -0.25 + 1.15 * smooth(0, 0.2, Math.min(1 - Math.abs(s), edgeU * 2.5));
        const rr = r0 + lift;
        row.push(V(x, B.y - rr * Math.cos(ph), rr * Math.sin(ph)));
      }
      rows.push(row);
    }
    Q.bellNs.grid(rows, p => V(0, p.y - B.y, p.z));
  }

  /* ---- the inner slide: fixed to the bell section, with the mouthpiece ---- */
  {
    cylX(Q.chrome, S.ringU[1] - 2, S.innerEnd, S.yU, S.rIn); cylX(Q.chrome, S.ringL[1] - 2, S.innerEnd, S.yL, S.rIn);
    // the left-hand brace: a stout post, with a small curved gusset into the lower tube on the mouthpiece's side
    const ib = S.innerBrace;
    cylY(Q.fixedNs, ib, S.yL + 3, S.yU - 3, 5.9);
    cylY(Q.fixedNs, ib, S.yL + 3, S.yL + 25, 6.7); ringY(Q.fixedNs, ib, S.yL + 25, 2.2, 7.2); ringY(Q.fixedNs, ib, S.yU - 12.5, 3, 6.8);
    const gus = [[ib - 4, S.yL + 21]];
    for (let k = 1; k <= 10; k++) {
      const t = k / 10, a = [ib - 4, S.yL + 21], q = [ib - 5.5, S.yL + 10.5], b = [ib - 17, S.yL + 8];
      gus.push([(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * q[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * q[1] + t * t * b[1]]);
    }
    gus.push([ib - 17, S.yL + 5], [ib - 4, S.yL + 5]);
    Q.fixedNs.slab(gus, -2.2, 2.2, [ib - 4.5, S.yL + 6]);
    // lower tube: the slide's tenon in the receiver, the cork barrel, its end ring; then the bell lock nut
    cylX(Q.fixedNs, S.nut[1] - 1, S.barrelL[0] + 1, S.yL, 8.4);
    cylX(Q.fixedNs, S.barrelL[0], S.barrelL[1] + 1, S.yL, 9.5); ringX(Q.fixedNs, S.barrelL[0] + 1.1, 2.2, S.yL, 10.0);
    cylX(Q.fixedNs, S.ringL[0], S.ringL[1], S.yL, 11.6); ringX(Q.fixedNs, (S.ringL[0] + S.ringL[1]) / 2, 2.6, S.yL, 12.1);
    knurlX(Q.fixedNs, S.nut[0], S.nut[1], S.yL, 11.3, 44);
    ringX(Q.fixedNs, S.nut[0] + 0.9, 1.8, S.yL, 11.7); ringX(Q.fixedNs, S.nut[1] - 0.9, 1.8, S.yL, 11.7);
    // upper tube: the mouthpiece receiver, the cork barrel, the slide lock's ring
    cylX(Q.fixedNs, S.recv[0], S.recv[1] + 1, S.yU, 8.2); ringX(Q.fixedNs, S.recv[0] + 1.3, 2.6, S.yU, 8.8);
    cylX(Q.fixedNs, S.barrelU[0], S.barrelU[1] + 1, S.yU, 10.1); ringX(Q.fixedNs, S.barrelU[0] + 1.1, 2.2, S.yU, 10.6);
    knurlX(Q.fixedNs, S.ringU[0], S.ringU[1], S.yU, 11.9, 46);
    // the mouthpiece: the drawing's outline (rim, cup, throat, shank), and inside it the cup the drawing cannot show
    const outer = [[0, 16.2], [0.6, 18.1], [1.6, 18.7], [7.4, 18.7], [8.4, 18.0], [9.2, 15.4], [10.4, 14.5], [14, 14.5], [18, 14.3],
      [21.5, 13.8], [24.5, 12.6], [27, 10.8], [29, 8.8], [30.5, 7.3], [32, 6.2], [34, 5.8], [35, 5.8], [35.6, 6.6], [37.2, 6.6],
      [37.8, 5.9], [44, 6.1], [52.5, 6.4], [52.5, 0]];
    const cup = [[31, 0], [31, 3.2], [27.5, 3.2], [25, 3.6], [22.5, 4.8], [19.5, 6.9], [16, 9.0], [12, 10.8], [8, 12.0], [4, 12.6],
      [1.6, 12.8], [0.7, 13.1], [0.2, 13.7], [0, 14.6]];
    Q.mouth.rev([...cup, ...outer], V(0, S.yU, 0), AX, { segs: 56, crease: 50 });
    rcX('model', S.ringU[1], S.innerEnd, S.yU, S.rIn, K.chrome); rcX('model', S.ringL[1], S.innerEnd, S.yL, S.rIn, K.chrome);
    rcY('model', ib, S.yL + 7, S.yU - 7, 5.9, K.ns);
    rcX('model', S.nut[0], S.nut[1], S.yL, 11.3, K.ns); rcX('model', S.nut[1], S.barrelL[0], S.yL, 8.4, K.ns);
    rcX('model', S.barrelL[0], S.barrelL[1], S.yL, 9.5, K.ns); rcX('model', S.ringL[0], S.ringL[1], S.yL, 11.6, K.ns);
    rcX('model', S.recv[0], S.recv[1], S.yU, 8.2, K.ns); rcX('model', S.barrelU[0], S.barrelU[1], S.yU, 10.1, K.ns); rcX('model', S.ringU[0], S.ringU[1], S.yU, 11.9, K.ns);
    rcX('model', 0.5, 8.6, S.yU, 18.6, K.chrome); rcX('model', 8.6, 22, S.yU, 14.4, K.chrome); rcX('model', 22, 31, S.yU, 9.5, K.chrome); rcX('model', 31, 52, S.yU, 6.2, K.chrome);
  }

  /* ---- the outer slide: the part that moves ---- */
  const crookX = S.bendX + S.crookR, ym = (S.yU + S.yL) / 2;
  {
    cylX(Q.slideB, S.topU, S.end - 1, S.yU, S.r); cylX(Q.slideB, S.topL, S.end - 1, S.yL, S.r);
    ringX(Q.slideB, S.topU + 1.3, 2.6, S.yU, S.r + 0.5); ringX(Q.slideB, S.topL + 1.3, 2.6, S.yL, S.r + 0.5);
    // the crook: a "D", its corners 27.6 mm round in the picture (so a little wider than deep in fact)
    const crook = uBend(S.end - 2, S.bendX, S.yU, S.yL, S.crookR, S.crookR * KA);
    Q.slideB.sweep(flat(crook), S.r, { segs: 36 });
    rcX('slide', S.topU, S.end - 12, S.yU, S.r, K.slide); rcX('slide', S.topL, S.end - 12, S.yL, S.r, K.slide);
    rcX('slide', S.end - 12, S.end, S.yU, 8.1, K.ns); rcX('slide', S.end - 12, S.end, S.yL, 8.1, K.ns);
    rcPath('slide', crook, S.r, 8, K.slide);
    rcY('slide', S.brace, S.yL + 7, S.yU - 7, 4.7, K.ns);
    // the ferrules where the crook is soldered on
    ringX(Q.slideNs, S.end - 6, 12, S.yU, 8.1); ringX(Q.slideNs, S.end - 6, 12, S.yL, 8.1);
    // the hand brace (right hand): a post between the outer tubes, with a collar at each end
    cylY(Q.slideNs, S.brace, S.yL + 3, S.yU - 3, 4.7);
    cylY(Q.slideNs, S.brace, S.yL + 3, S.yL + S.r + 6.6, 5.7); cylY(Q.slideNs, S.brace, S.yU - S.r - 6.6, S.yU - 3, 5.7);
    // the slide lock's catch on top of the upper tube
    const x = S.topU + 0.6;
    Q.slideNs.box(x, x + 6, S.r - 2, S.r + 4.4, -3.2, 3.2).box(x + 5.5, x + 9, S.r + 1.5, S.r + 4.4, -3.2, 3.2);
    // the water key under the lower tube, where the crook starts to bend: the nipple, the cork in its cup, the lever
    // back along the tube to the finger, its saddle and pivot screw
    const base = V(S.bendX + 2, S.yL - S.r + 1.6, 0), n2 = unit([0.26, -0.96]), nn = V(n2[0], n2[1], 0);
    Q.slideB.rev([[-3, 0], [-3, 3.9], [3.2, 3.9], [3.2, 0]], base, nn, { segs: 24 });
    Q.cork.rev([[2.9, 0], [2.9, 5.1], [5.9, 5.1], [5.9, 0]], base, nn, { segs: 28 });
    Q.slideNs.rev([[5.4, 0], [5.4, 6.0], [8.0, 6.0], [9.3, 5.3], [10.2, 3.6], [10.6, 0]], base, nn, { segs: 28, crease: 50 });
    const tip = [base.x + n2[0] * 8.6, base.y + n2[1] * 8.6];
    const lever = catmull([[tip[0] - 1.4, tip[1]], [S.bendX - 9, S.yL - 13.4], [S.bendX - 20, S.yL - 12.4], [S.bendX - 32, S.yL - 10.8], [S.bendX - 43, S.yL - 9.6]], 8);
    const Lw = lengths(lever), tw = Lw[Lw.length - 1];
    Q.slideNs.sweep(flat(lever), lever.map((p, i) => 0.9 + 0.5 * Math.exp(-(((Lw[i] / tw - 0.42) / 0.14) ** 2))), { segs: 16, capA: 'round', capB: 'round', wide: 2.3 });
    // the touch at the lever's end: a small flat paddle for the finger
    Q.slideNs.rev([[-0.9, 0], [-0.9, 3.4], [-0.4, 3.9], [0.4, 3.9], [0.9, 3.4], [0.9, 0]], V(S.bendX - 43, S.yL - 9.6, 0), V(-0.1, 1, 0), { segs: 24 });
    const pv = [S.bendX - 17, S.yL - 12.4];
    for (const z of [-3.6, 3.6]) Q.slideNs.sweep([V(pv[0] + 0.5, S.yL - 6.2, z * 0.8), V(pv[0] + 0.5, pv[1] - 0.6, z)], 1.5, { segs: 12, capB: 'round' });
    Q.slideNs.rev([[-4.6, 0], [-4.6, 1.4], [4.4, 1.4], [4.4, 2.6], [5.4, 2.4], [5.4, 0]], V(pv[0] + 0.5, pv[1], 0), AZ, { segs: 16 });
    // the rubber bumper on the end of the crook
    const dome = []; for (let k = 0; k <= 8; k++) { const th = k / 8 * Math.PI / 2; dome.push([4.4 + 5.6 * Math.sin(th), 5.6 * Math.cos(th)]); }
    Q.rubber.rev([[-2, 0], [-2, 5.6], ...dome], V(crookX + S.r - 1.2, ym, 0), AX, { segs: 28, crease: 50 });
  }
  // The bell's own mirror rays skip part of the list: its own stand-in, and every small fitting (a brace or a sleeve
  // mirrored in the flare is a scribble; the long tubes are the sweep of gold a real bell shows). Those go last.
  const inBell = k => k.kind === K.slide || k.kind === K.neck || k.kind === K.bow || (k.kind === K.chrome && k.a.distanceTo(k.b) > 100);
  refl.sort((p, q) => inBell(q) - inBell(p));
  skipBell = [refl.findIndex(k => !inBell(k)), refl.length];
  return { Q, xb, yTop, crookX, ym, refl, skipBell, bellInsideFrom, K };
}

/* ------------------------------------------------------------------ *
 *  The viewer
 * ------------------------------------------------------------------ */
const VIEWS = {          // az: round the instrument from the player's right (0) toward the bell (90); el: up
  side: { az: 0, el: 0 },
  angle: { az: 32, el: 20 },
  player: { az: -76, el: 14 },
  bell: { az: 74, el: 8 },
  top: { az: 0, el: 88 },
  under: { az: 0, el: -88 },
  back: { az: 180, el: 0 },
};
// The metals, read off the catalogue photo (the plain lit side of a slide tube is #fada84 to #fdde83, a sleeve
// #eedec3 to #f2e4c8). The trumpet's brass is 0xf9cf7a, a champagne gold; the trombone's is a shade yellower and
// lighter, the photo's gold lacquer.
const BRASS = 0xf9d676, NICKEL_SILVER = 0xe6decd, CHROME = 0xe6eaee, SILVER_PLATE = 0xf2f2ef;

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
  uniform vec3 vtTint[7];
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
    #else
    vtCache = vtRoom(look, vtRot * rd, bl);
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
`;
const SVGNS = 'http://www.w3.org/2000/svg';
const el = (name, attrs, parent) => { const e = document.createElementNS(SVGNS, name); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

export function createTrombone(container, options = {}) {
  const opt = Object.assign({ labels: 'off', view: 'side', hold: 'picture', light: 'all' }, options);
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
    // one room for everything: the rougher materials read it from this baked map, the polished metals look the same
    // room up exactly, in the shader (see TRACE_GLSL)
    const pmrem = new THREE.PMREMGenerator(renderer), st = studioScene();
    scene.environment = pmrem.fromScene(st, 0.012, 0.1, 200).texture;
    st.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    pmrem.dispose();
  }
  // Two cameras. `eye` is the one that is moved about (the buttons, dragging): it is never drawn from. `camera` draws,
  // and never moves: instead the whole instrument is put where the eye would see it (`view`, below). That way the
  // studio, which three.js keeps still in the world, stays still round the camera: turntable lighting.
  const camera = new THREE.PerspectiveCamera(16, 2, 50, 30000);
  const eye = new THREE.PerspectiveCamera(16, 2, 50, 30000);
  const view = new THREE.Group();
  view.matrixAutoUpdate = false;
  scene.add(view);

  /* ---- the model ---- */
  const built = buildParts(), Q = built.Q;
  // lacquered brass, as the trumpet's: the colour is the photo's mid-tone gold divided by the white it reflects there;
  // the deep oranges come from brass seen in brass, not from the base colour
  const lacquered = () => new THREE.MeshPhysicalMaterial({ color: opt.brass ? parseInt(opt.brass, 16) : BRASS, metalness: 1, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02 });
  const M = {
    // the brass of each stretch of tubing, in the air's order: each can take the note's colour
    slide: lacquered(), neck: lacquered(), bow: lacquered(), bell: lacquered(),
    bellIn: new THREE.MeshPhysicalMaterial({ color: BRASS, metalness: 1, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03 }),   // inside the bell
    ns: new THREE.MeshPhysicalMaterial({ color: opt.nsColor ? parseInt(opt.nsColor, 16) : NICKEL_SILVER, metalness: 1, roughness: 0.04, clearcoat: 0.5, clearcoatRoughness: 0.03 }),
    chrome: new THREE.MeshPhysicalMaterial({ color: CHROME, metalness: 1, roughness: 0.03 }),
    silver: new THREE.MeshPhysicalMaterial({ color: SILVER_PLATE, metalness: 1, roughness: 0.03 }),
    weight: new THREE.MeshPhysicalMaterial({ color: 0xe3e1db, metalness: 1, roughness: 0.05 }),          // nickel plate
    cork: new THREE.MeshStandardMaterial({ color: 0xc58f62, metalness: 0, roughness: 0.9 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x1b1b1b, metalness: 0, roughness: 0.55 }),
  };
  const mesh = (pile, mat, name) => { const m = new THREE.Mesh(pile.geometry(), mat); m.name = name; return m; };
  const model = new THREE.Group();
  const bellTurn = new THREE.Group(), bellLean = new THREE.Group(), slideG = new THREE.Group();
  bellTurn.matrixAutoUpdate = false; bellLean.matrixAutoUpdate = false;
  bellLean.matrix.makeTranslation(PIVOT[0], PIVOT[1], 0)
    .multiply(new THREE.Matrix4().makeRotationZ(TILT * Math.PI / 180))
    .multiply(new THREE.Matrix4().makeTranslation(-PIVOT[0], -PIVOT[1], 0));
  // the bell is one solid with two materials: its outside (with the bead), and its inside, which is shaded as a hollow
  const bellMesh = mesh(Q.bell, [M.bell, M.bellIn], 'bell');
  bellMesh.geometry.addGroup(0, built.bellInsideFrom, 0);
  bellMesh.geometry.addGroup(built.bellInsideFrom, bellMesh.geometry.index.count - built.bellInsideFrom, 1);
  bellLean.add(mesh(Q.bow, M.bow, 'tuning slide bow'), bellMesh, mesh(Q.bellNs, M.ns, 'bell section sleeves and braces'), mesh(Q.weight, M.weight, 'counterweight'));
  bellTurn.add(bellLean, mesh(Q.neck, M.neck, 'gooseneck'), mesh(Q.neckNs, M.ns, 'slide receiver and bell brace'));
  slideG.add(mesh(Q.slideB, M.slide, 'outer slide'), mesh(Q.slideNs, M.ns, 'outer slide fittings'), mesh(Q.cork, M.cork, 'water key cork'), mesh(Q.rubber, M.rubber, 'bumper'));
  model.add(bellTurn, mesh(Q.chrome, M.chrome, 'inner slide'), mesh(Q.mouth, M.silver, 'mouthpiece'), mesh(Q.fixedNs, M.ns, 'inner slide fittings'), slideG);
  // the parts are built with the slide's plane at z = 0; turned like this, the picture's plane is z = 0 instead:
  // the Side view is then the drawing's, and the instrument turns about the picture's upright
  model.rotation.x = SLIDE_DEG * Math.PI / 180;
  model.updateMatrix();
  view.add(model);
  const triangles = Object.values(Q).reduce((t, q) => t + q.idx.length / 3, 0);

  /* ---- the polished metal: mirrored in the studio and in the instrument itself (the trumpet's way) ---- */
  // quality 'high' = mirror rays traced against the tube list; 'low' = the studio only (weak graphics chips);
  // 'plain' = three.js's own shading, the way out if the patched shader ever fails to compile here.
  const tracer = (() => {
    const list = built.refl, N = list.length, data = new Float32Array(N * 12);   // per tube: start + radius | unit axis + length (negative = flat ends) | metal
    const tex = new THREE.DataTexture(data, N, 3, THREE.RGBAFormat, THREE.FloatType);
    tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    const owner = { lean: bellLean, turn: bellTurn, model, slide: slideG };
    const K = built.K, tintOf = [M.slide, M.neck, M.bow, M.bell, M.ns, M.chrome];
    const U = {
      vtCaps: { value: tex }, vtPix: { value: 0.001 }, vtRot: { value: roomTurn(new THREE.Matrix3()) }, vtFar: { value: 1700 }, vtMid: { value: V(0, 0, 0) },
      vtBellC: { value: V(0, 0, 0) }, vtBellA: { value: V(1, 0, 0) }, vtBellR: { value: B.rimR }, vtBack: { value: 0 },
      vtTint: { value: [0, 1, 2, 3, 4, 5, 6].map(() => V(0.03, 0.03, 0.03)) },
    };
    // how each metal is lit and mirrored (the trumpet's settings: `tube` = its long level tubes, the bell its bell)
    const tubeLike = { upright: 1, edge: 1, tube: 1, front: 1, deep: 1, cool: 0, blob: 0, wave: 0.0045 };
    const plated = { upright: 1, edge: 1, tube: 0, front: 0.6, deep: 1, cool: 0.25, blob: 0, wave: 0, curve: 2 };
    const cfg = new Map([
      [M.slide, { ...tubeLike, own: slideG }], [M.neck, { ...tubeLike, own: bellTurn }], [M.bow, { ...tubeLike, own: bellLean }],
      [M.bell, { upright: -1, edge: 0.4, tube: 1, front: 1, deep: 0.92, cool: 0, blob: 0.62, wave: 0.006, skip: built.skipBell, own: bellLean }],
      [M.bellIn, { upright: 0, edge: 1, tube: 0, front: 1, deep: 1, cool: 0, blob: 0, wave: 0, inside: true, own: bellLean }],
      // nickel silver: the sleeves are level tubes too, so part-way to the tubes' lighting (bright or dark, with an edge), its darks greyed
      [M.ns, { ...plated, tube: +(opt.nsTube ?? 0.6), cool: +(opt.nsCool ?? 0.6), curve: +(opt.nsCurve ?? 1.35) }], [M.chrome, plated], [M.silver, plated], [M.weight, plated],
    ]);
    for (const c of cfg.values()) c.local = { value: new THREE.Matrix4() };
    const target = 'vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;';
    const chunk = THREE.ShaderChunk.envmap_physical_pars_fragment || '';
    const usable = chunk.includes(target) && renderer.capabilities.isWebGL2 !== false;
    let level = 'plain';
    const set = q => {
      q = usable && (q === 'high' || q === 'low') ? q : 'plain';
      if (q === level) return;
      level = q;
      for (const [m, c] of cfg) {
        if (q === 'plain') { m.onBeforeCompile = () => {}; m.customProgramCacheKey = () => 'vtb-plain'; delete m.defines.VT_N; delete m.defines.VT_TRACE; delete m.defines.VT_INSIDE; delete m.defines.VT_SOFT; }
        else {
          m.defines.VT_N = N; m.defines.VT_TRACE = q === 'high' ? 1 : 0; m.defines.VT_SOFT = '90.0'; if (c.inside) m.defines.VT_INSIDE = 1;
          m.customProgramCacheKey = () => 'vtb-studio';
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
    // Each frame: the tube list, the bell and the middle of the set, in the frame the picture is drawn in (the
    // camera's own, which is also the studio's), and each metal's colour as it is just now
    const a = V(0, 0, 0), b = V(0, 0, 0), CENTRE = V(250, -30, 0);
    const aim = () => {
      for (let i = 0; i < N; i++) {
        const k = list[i], m = owner[k.own].matrixWorld;
        a.copy(k.a).applyMatrix4(m); b.copy(k.b).applyMatrix4(m).sub(a);
        const len = b.length(); b.multiplyScalar(1 / len);
        data.set([a.x, a.y, a.z, k.r], i * 4);
        data.set([b.x, b.y, b.z, k.flat ? -len : len], (N + i) * 4);
        data[(2 * N + i) * 4] = k.kind;
      }
      tex.needsUpdate = true;
      U.vtMid.value.copy(CENTRE).applyMatrix4(model.matrixWorld);
      U.vtBellC.value.set(B.rimX, B.y, 0).applyMatrix4(bellLean.matrixWorld);
      U.vtBellA.value.set(1, 0, 0).transformDirection(bellLean.matrixWorld);
      U.vtBack.value = smooth(0.6, 0.92, Math.abs(a.set(1, 0, 0).transformDirection(model.matrixWorld).z));   // how nearly end-on the instrument is seen
      for (const c of cfg.values()) if (c.own) c.local.value.copy(c.own.matrixWorld).invert();
      tintOf.forEach((m, i) => U.vtTint.value[i].set(m.color.r, m.color.g, m.color.b));
      U.vtTint.value[K.ns].multiplyScalar(0.92); U.vtTint.value[K.chrome].multiplyScalar(0.9);
      U.vtPix.value = 2 / (camera.projectionMatrix.elements[5] * Math.max(1, renderer.domElement.height));   // the angle one pixel covers
    };
    return { set, aim, uniforms: U, get level() { return level; }, count: N, dispose() { tex.dispose(); } };
  })();
  let shaderFailed = false, slow = 0, autoLow = false;
  renderer.debug.onShaderError = (gl, program, vs, fs) => {
    if (shaderFailed) return;
    shaderFailed = true;
    console.warn('Virtual Trombone: the reflection shader did not compile here; using plain reflections. ' + (gl.getProgramInfoLog(program) || '') + ' ' + (gl.getShaderInfoLog(fs) || '').slice(0, 600));
  };
  tracer.set(opt.reflections === 'low' || opt.reflections === false ? 'low' : 'high');

  // the bell section turns on the slide receiver: about the lower slide tube's axis, toward the player's left
  let holdAt = opt.hold === 'played' ? 1 : 0, holdTo = holdAt, holdMode = holdAt ? 'played' : 'picture';
  function placeBell() {
    const a = -(V_PICTURE + (V_PLAYED - V_PICTURE) * smooth(0, 1, holdAt)) * Math.PI / 180;
    bellTurn.matrix.makeTranslation(0, S.yL, 0).multiply(new THREE.Matrix4().makeRotationX(a)).multiply(new THREE.Matrix4().makeTranslation(0, -S.yL, 0));
    bellTurn.matrixWorldNeedsUpdate = true;
  }
  placeBell();

  /* ---- what the camera has to fit: the instrument with the slide in and right out, flat and as played ---- */
  const cloud = [];
  {
    const take = (m, every) => {
      m.updateWorldMatrix(true, false);
      const p = m.geometry.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i += every) cloud.push(v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).clone());
    };
    const keep = holdAt;
    for (const h of [0, 1]) {
      holdAt = h; placeBell();
      bellTurn.traverse(o => { if (o.isMesh) take(o, 97); });
    }
    holdAt = keep; placeBell();
    model.children.forEach(o => { if (o.isMesh) take(o, 97); });      // (`view` is still the identity here)
    for (const x of [0, POS[6] + 5]) { slideG.position.x = x; slideG.traverse(o => { if (o.isMesh) take(o, 61); }); }
    slideG.position.x = 0;
    model.updateMatrixWorld(true);
  }

  /* ---- the soft shadow on the table under it (the trumpet's): the instrument's footprint seen from above, blurred ---- */
  // It lies in the picture's frame, under the lowest the instrument reaches, and shows only when looked at from above
  // the table. Made again whenever the slide or the bell section has moved.
  const shadow = (() => {
    const W = 1024, H = 256, x0 = -350, x1 = POS[6] + 850, halfW = (x1 - x0) / 2, halfH = halfW * H / W, cx = (x0 + x1) / 2;
    const floorY = cloud.reduce((m, p) => Math.min(m, p.y), 0) - 16;
    const rtA = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false }), rtB = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false });
    const cam = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 1, 900);
    cam.position.set(cx, floorY + 500, 0); cam.up.set(0, 0, -1); cam.lookAt(cx, 0, 0); cam.updateMatrixWorld(true);
    const sil = new THREE.ShaderMaterial({
      uniforms: { y0: { value: floorY } }, depthTest: false, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: 'varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'varying float h; void main(){ float k = 1.0 - 0.72 * smoothstep(0.0, 260.0, h); gl_FragColor = vec4(k, k, k, 1.0); }',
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
    plane.rotation.x = -Math.PI / 2; plane.position.set(cx, floorY, 0); plane.renderOrder = -1; plane.name = 'shadow';
    view.add(plane);
    const keep = new THREE.Matrix4(), tint = new THREE.Color();
    let at = NaN, hold = NaN;
    const bake = () => {
      at = sl.x; hold = holdAt;
      const tm = renderer.toneMapping, alpha = renderer.getClearAlpha(); renderer.getClearColor(tint);
      keep.copy(view.matrix); view.matrix.identity(); scene.updateMatrixWorld(true);     // the picture's own frame
      renderer.toneMapping = THREE.NoToneMapping;
      plane.visible = false; scene.overrideMaterial = sil;
      renderer.setRenderTarget(rtA); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, cam);
      scene.overrideMaterial = null; plane.visible = true;
      const u = quad.material.uniforms;
      for (const r of [5, 2.4, 1.2]) {
        u.tex.value = rtA.texture; u.dir.value.set(r / W, 0); renderer.setRenderTarget(rtB); renderer.render(qScene, qCam);
        u.tex.value = rtB.texture; u.dir.value.set(0, r / H); renderer.setRenderTarget(rtA); renderer.render(qScene, qCam);
      }
      renderer.setRenderTarget(null); renderer.setClearColor(tint, alpha); renderer.toneMapping = tm;
      view.matrix.copy(keep); scene.updateMatrixWorld(true);
    };
    return { plane, bake, stale: () => Math.abs(sl.x - at) > 0.5 || holdAt !== hold, floorY,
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
  // where to look and how far back to stand so everything fits, looking from (az, el)
  function fit(az, elv) {
    const d = dirOf(az, elv), right = new THREE.Vector3().crossVectors(AY, d).normalize(), up = new THREE.Vector3().crossVectors(d, right);
    // with Positions on, the ruler under the slide has to fit too
    const pts = labelMode === 'positions'
      ? [...cloud, ...[S.brace + POS[0] - 30, S.brace + POS[6] + 30].map(x => V(x, RY - 36, 0).applyMatrix4(model.matrix))] : cloud;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const p of pts) {
      const x = p.dot(right), y = p.dot(up), z = p.dot(d);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
    }
    const target = right.clone().multiplyScalar((x0 + x1) / 2).addScaledVector(up, (y0 + y1) / 2).addScaledVector(d, (z0 + z1) / 2);
    const tv = Math.tan(camera.fov * RAD / 2), th = tv * camera.aspect, h = Math.max(120, height || 300);
    // room kept clear: the view bar underneath, the hint (or the name tags' rows) above and below
    const below = labelMode === 'parts' ? 74 : 40, above = labelMode === 'parts' ? 34 : 18;
    const use = Math.max(0.3, 1 - (below + above) / h);
    let dist = 0;
    for (const p of pts) {
      const q = p.clone().sub(target), x = Math.abs(q.dot(right)), y = Math.abs(q.dot(up)), z = q.dot(d);
      dist = Math.max(dist, x * 1.04 / th + z, y / (tv * use) + z);
    }
    // the instrument sits in the middle of the room that is left, not of the box
    target.addScaledVector(up, -(below - above) / h * dist * tv);
    return { target, dist };
  }
  let width = 0, height = 0, cssScale = 1, labelMode = 'off';
  const RY = S.yL - 38;      // Positions: the ruler's line, under the slide (in the slide's plane)
  let viewName = VIEWS[opt.view] ? opt.view : 'side', userMoved = false, tween = null, spinning = false;
  const viewCbs = [];
  function poseCamera(az, elv, dist, target) {
    eye.position.copy(target).addScaledVector(dirOf(az, elv), dist);
    controls.target.copy(target);
    eye.lookAt(target);
    controls.minDistance = 250; controls.maxDistance = Math.max(dist * 1.6, 9000);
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
  renderer.domElement.addEventListener('dblclick', () => goView('side'));

  /* ---- the slide, and the labels ---- */
  const sl = { x: 0, v: 0, to: 0 };
  // The tubing the air goes through, in its order: the slide, the gooseneck, the tuning slide's bow, the bell. Each
  // has its own brass, which fades to the note's colour as polished metal, a moment after the one before it.
  const BRASSC = new THREE.Color(BRASS), hsl = {};
  const metalOf = (c, out) => { c.getHSL(hsl, THREE.SRGBColorSpace); return out.setHSL(hsl.h, Math.min(1, hsl.s * 1.05), clamp(0.18 + hsl.l * 0.78, 0.45, 0.66), THREE.SRGBColorSpace); };
  const groups = {};
  for (const k of ['slide', 'neck', 'bow', 'bell']) groups[k] = { mat: M[k], to: BRASSC.clone(), at: 0, busy: false };
  let lightMode = opt.light === 'moving' ? 'moving' : 'all', last = null;
  function colorTo(name, c, delayMs) { const g = groups[name]; g.to.copy(c); g.at = performance.now() + (delayMs || 0); g.busy = true; }
  let mark = null, disposed = false, raf = 0, timer = 0, lastT = 0;
  const gPos = el('g', { style: 'display:none' }, overlay), gTags = el('g', { style: 'display:none' }, overlay);
  // Positions: a ruler under the slide, where the hand brace stops for each position
  const rail = el('line', { class: 'rail' }, gPos), hand = el('line', { class: 'hand' }, gPos);
  const ticks = POS.map(() => el('line', { class: 'tick' }, gPos));
  const nowG = el('g', { class: 'now' }, gPos); el('circle', { r: 11 }, nowG);
  const nums = POS.map((p, k) => { const t = el('text', { class: 'num' }, gPos); t.textContent = k + 1; return t; });
  const shortG = el('g', { class: 'short', style: 'display:none' }, gPos);
  const shortRect = el('rect', { x: -17, y: -10, width: 34, height: 20, rx: 5 }, shortG), shortText = el('text', { class: 'num', y: 4.5 }, shortG);
  void shortRect;
  // Parts: a name tag for each part, tied to a point on it
  const mid = (B.y + S.yL) / 2, a125 = 125 * RAD;
  const TAGS = [
    ['Tuning slide', bellLean, V(T.bowX + (T.deep + 9.6) * Math.cos(a125), mid + ((B.y - S.yL) / 2 + 9.6) * Math.sin(a125), 0)],
    ['Counterweight', bellLean, V(T.brace - 1, mid + T.weight - 5, WEIGHT_THICK / 2)],
    ['Mouthpiece', model, V(4.5, 17.6, 0)],
    ['Slide lock', model, V((S.ringU[0] + S.ringU[1]) / 2, 11.9, 0)],
    ['Bell', bellLean, V(B.rimX - 34, B.y + bellOut(34), 0)],
    ['Outer slide', slideG, V(560, S.r, 0)],
    ['Slide crook', slideG, V(S.bendX + (S.crookR + S.r) * 0.707, S.yU - S.crookR + (S.crookR + S.r) * 0.707, 0)],
    ['Gooseneck', bellTurn, V(-72, S.yL - NECK_R, 0)],
    ['Bell brace', bellTurn, V(BRACE_X, -42, 5.4)],
    ['Bell lock nut', model, V((S.nut[0] + S.nut[1]) / 2, S.yL - 11.3, 0)],
    ['Inner brace', model, V(S.innerBrace, -38, 5.9)],
    ['Inner slide', model, V(100, S.yL - S.rIn, 0), 'in'],
    ['Outer brace', slideG, V(S.brace, -38, 4.7)],
    ['Water key', slideG, V(S.bendX - 26, S.yL - 12.4, 0)],
    ['Bumper', slideG, V(built.crookX + S.r + 8.6, built.ym, 0)],
  ].map(([text, obj, at, ride]) => {
    const lead = el('line', { class: 'lead' }, gTags), dot = el('circle', { class: 'dot', r: 2.6 }, gTags);
    const g = el('g', { class: 'tag' }, gTags), w = text.length * 6.9 + 16;
    el('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 6 }, g);
    const t = el('text', { y: 4.4 }, g); t.textContent = text;
    return { text, obj, at, ride, lead, dot, g, w, h: 22, x: 0, y: 0 };
  });
  const tmp = new THREE.Vector3();
  const toScreen = (obj, x, y, z) => {
    tmp.set(x, y, z).applyMatrix4(obj.matrixWorld).project(camera);
    return [(tmp.x + 1) / 2 * width, (1 - tmp.y) / 2 * height];
  };
  function drawLabels() {
    gPos.style.display = labelMode === 'positions' ? '' : 'none';
    gTags.style.display = labelMode === 'parts' ? '' : 'none';
    if (labelMode === 'positions') {
      const P2 = (x, y) => toScreen(model, x, y, 0);
      const a = P2(S.brace + POS[0] - 14, RY), b = P2(S.brace + POS[6] + 18, RY);
      rail.setAttribute('x1', a[0]); rail.setAttribute('y1', a[1]); rail.setAttribute('x2', b[0]); rail.setAttribute('y2', b[1]);
      // which way is "down the page" from the rail, on screen (the ruler lies in the slide's plane)
      const dn = unit(sub(P2(S.brace, RY - 30), P2(S.brace, RY)));
      POS.forEach((p, k) => {
        const c = P2(S.brace + p, RY), t0 = P2(S.brace + p, RY + 7), t1 = P2(S.brace + p, RY - 7);
        ticks[k].setAttribute('x1', t0[0]); ticks[k].setAttribute('y1', t0[1]); ticks[k].setAttribute('x2', t1[0]); ticks[k].setAttribute('y2', t1[1]);
        nums[k].setAttribute('x', c[0] + dn[0] * 22); nums[k].setAttribute('y', c[1] + dn[1] * 22 + 5);
        nums[k].style.fill = mark && !mark.raised && mark.n === k + 1 ? '#fff' : '';
      });
      const h0 = toScreen(slideG, S.brace, S.yL - 10, 0), h1 = toScreen(slideG, S.brace, RY + 2, 0);
      hand.setAttribute('x1', h0[0]); hand.setAttribute('y1', h0[1]); hand.setAttribute('x2', h1[0]); hand.setAttribute('y2', h1[1]);
      nowG.style.display = 'none'; shortG.style.display = 'none';
      if (mark && mark.n >= 1 && mark.n <= 7) {
        if (mark.raised) {
          const c = P2(S.brace + slideFor(mark.n, true), RY);
          shortG.style.display = ''; shortG.setAttribute('transform', `translate(${c[0] - dn[0] * 22} ${c[1] - dn[1] * 22})`);
          shortText.textContent = '♯' + mark.n;
        } else {
          const c = P2(S.brace + POS[mark.n - 1], RY);
          nowG.style.display = ''; nowG.setAttribute('transform', `translate(${c[0] + dn[0] * 22} ${c[1] + dn[1] * 22})`);
        }
      }
    }
    if (labelMode === 'parts') {
      // Two rows, above and below the instrument (as on the drawing): each tag stands over (or under) its part, as
      // near as its neighbours in the row allow.
      for (const t of TAGS) {
        const s = toScreen(t.obj, t.at.x + (t.ride === 'in' ? sl.x * 0.6 : 0), t.at.y, t.at.z);
        t.ax = s[0]; t.ay = s[1];
      }
      const byY = TAGS.slice().sort((p, q) => p.ay - q.ay), nTop = Math.ceil(TAGS.length / 2);
      const place = (row, y) => {
        row.sort((p, q) => p.ax - q.ax);
        row.forEach((t, i) => { t.y = y; t.x = Math.max(t.ax, i ? row[i - 1].x + (row[i - 1].w + t.w) / 2 + 6 : t.w / 2 + 4); });
        for (let i = row.length - 1; i >= 0; i--) row[i].x = Math.min(row[i].x, i < row.length - 1 ? row[i + 1].x - (row[i + 1].w + row[i].w) / 2 - 6 : width - row[i].w / 2 - 4);
      };
      place(byY.slice(0, nTop), 15);
      place(byY.slice(nTop), height - 50);
      for (const t of TAGS) {
        t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)})`);
        t.dot.setAttribute('cx', t.ax); t.dot.setAttribute('cy', t.ay);
        t.lead.setAttribute('x1', t.x); t.lead.setAttribute('y1', t.y + (t.ay > t.y ? 11 : -11)); t.lead.setAttribute('x2', t.ax); t.lead.setAttribute('y2', t.ay);
      }
    }
  }

  /* ---- drawing, only while something is moving ---- */
  function render() {
    if (disposed || !width) return;
    slideG.position.x = sl.x;
    eye.updateMatrixWorld(true);
    view.matrix.copy(eye.matrixWorldInverse);
    scene.updateMatrixWorld(true);
    // the shadow on the table: only from above it, fading in as the eye rises
    const rise = Math.asin(clamp((eye.position.y - shadow.floorY) / (eye.position.distanceTo(tmp.set(controls.target.x, shadow.floorY, controls.target.z)) || 1), -1, 1));
    shadow.plane.visible = rise > 0.02;
    shadow.plane.material.uniforms.k.value = 0.34 * smooth(0.02, 0.22, rise);
    if (shadow.plane.visible && shadow.stale()) shadow.bake();
    M.bellIn.color.copy(M.bell.color);        // the bell's inside takes the note's colour with its outside
    tracer.aim();
    renderer.render(scene, camera);
    if (shaderFailed && tracer.level !== 'plain') { tracer.set('plain'); renderer.render(scene, camera); }   // never leave the page without its trombone
    drawLabels();
  }
  function step(now, framed) {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    clearTimeout(timer); timer = 0;
    if (disposed) return;
    now = now || performance.now();
    // too slow to move smoothly with the traced reflections (an old Chromebook): drop them, once
    if (framed && lastT && !opt.shot && tracer.level === 'high') {
      const gap = now - lastT;
      if (gap < 400) { slow = gap > 55 ? slow + 1 : Math.max(0, slow - 2); if (slow > 14) { tracer.set('low'); autoLow = true; } }
    }
    const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016); lastT = now;
    let busy = false;
    // the slide: an arm's quick move with a soft stop (the drawing's spring)
    if (Math.abs(sl.to - sl.x) > 1e-3 || Math.abs(sl.v) > 1e-2) {
      const w = 24, z = 0.9;
      let t = dt; while (t > 0) { const h = Math.min(t, 0.004); sl.v += (w * w * (sl.to - sl.x) - 2 * z * w * sl.v) * h; sl.x += sl.v * h; t -= h; }
      if (Math.abs(sl.to - sl.x) < 0.05 && Math.abs(sl.v) < 0.5) { sl.x = sl.to; sl.v = 0; }
      busy = true;
    }
    // the colour: each stretch starts at its own moment, so the light runs along the tubing as the air does
    for (const g of Object.values(groups)) {
      if (!g.busy) continue;
      busy = true;
      if (now < g.at) continue;
      const c = g.mat.color, t = g.to, k = Math.min(1, dt * 15);
      if (Math.abs(c.r - t.r) + Math.abs(c.g - t.g) + Math.abs(c.b - t.b) < 0.004) { c.copy(t); g.busy = false; } else c.lerp(t, k);
    }
    if (holdAt !== holdTo) {
      holdAt = holdTo > holdAt ? Math.min(holdTo, holdAt + dt / 0.7) : Math.max(holdTo, holdAt - dt / 0.7);
      placeBell(); busy = true;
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
  // (a tab in the background gets no animation frames: the timer keeps the picture from freezing half-way)
  function kick() {
    if (disposed) return;
    if (!raf) raf = requestAnimationFrame(t => step(t, true));
    if (!timer) timer = setTimeout(() => step(performance.now()), 180);
  }

  const api = {
    // A note: how far the slide goes out (mm), the note's colour, and the position to mark ({ n, raised }).
    // null: the slide back in, the tubing back to brass.
    setNote(n) {
      last = n || null;
      sl.to = n ? clamp(+n.slide || 0, 0, POS[6] + 5) : 0;
      mark = n && n.mark ? n.mark : null;
      if (n && n.color) {
        const metal = metalOf(new THREE.Color(n.color), new THREE.Color()), all = lightMode === 'all';
        colorTo('slide', metal, 0);
        colorTo('neck', all ? metal : BRASSC, all ? 70 : 0);
        colorTo('bow', all ? metal : BRASSC, all ? 130 : 0);
        colorTo('bell', all ? metal : BRASSC, all ? 200 : 0);
      } else for (const k of Object.keys(groups)) colorTo(k, BRASSC, 0);
      kick();
    },
    setPosition(n, raised) {
      n = clamp(Math.round(n) || 1, 1, 7);
      api.setNote({ slide: slideFor(n, raised), color: last && last.color, mark: { n, raised: !!raised } });
    },
    setLight(mode) { lightMode = mode === 'moving' ? 'moving' : 'all'; if (last) api.setNote(last); },
    setLabels(mode) {
      labelMode = mode === 'positions' || mode === 'parts' ? mode : 'off';
      if (width && viewName && !userMoved) goView(viewName, true);     // the ruler and the tags need their room
      render(); kick();
    },
    get labels() { return labelMode; },
    setView(name) { goView(name); },
    resetView() { goView('side'); },
    get view() { return viewName; },
    setHold(mode) { holdMode = mode === 'played' ? 'played' : 'picture'; holdTo = holdMode === 'played' ? 1 : 0; kick(); },
    get hold() { return holdMode; },
    setAutoRotate(on) { spinning = !!on; controls.autoRotate = spinning; if (spinning) { tween = null; viewName = null; } kick(); },
    onViewChange(cb) { viewCbs.push(cb); },
    // call after the box changes size, or the page's own scaling changes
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
      if (first) goView(viewName || 'side', true);
      else if (changed && !userMoved && viewName && !tween) goView(viewName, true);
      render();      // at once: setSize wipes the canvas
    },
    // jump straight to the end of every move (for screenshots)
    settle() {
      sl.x = sl.to; sl.v = 0; holdAt = holdTo; placeBell();
      for (const g of Object.values(groups)) { g.mat.color.copy(g.to); g.busy = false; }
      if (tween) { const b = tween.to; poseCamera(b.az, b.el, b.dist, b.target); tween = null; }
      render();
    },
    info() {
      const p = currentPose();
      return { slide: +sl.x.toFixed(1), labels: labelMode, light: lightMode, hold: holdMode, view: viewName, triangles, reflections: tracer.level, reflectors: tracer.count, autoLow,
        lit: Object.fromEntries(Object.entries(groups).map(([k, g]) => [k, '#' + g.mat.color.getHexString()])), az: +p.az.toFixed(1), el: +p.el.toFixed(1), dist: Math.round(p.dist) };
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
    // where a point of the picture's frame (mm) is on the box, in pixels
    screenOf(x, y, z) { tmp.set(x, y, z).applyMatrix4(view.matrix).project(camera); return [(tmp.x + 1) / 2 * width, (1 - tmp.y) / 2 * height]; },
    // 'high' = the instrument mirrored in itself (traced in the shader), 'low' = studio reflections only
    setQuality(q) { tracer.set(q === 'low' ? 'low' : 'high'); slow = 0; render(); },
    get quality() { return tracer.level; },
    tracer,                                                           // for the test page
    element: root, camera: eye, scene, model, controls, materials: M,
    renderNow: render,
  };
  api.setLabels(opt.labels);
  api.resize();
  return api;
}

// (for checks and the test page)
export const MEASURES = { S, B, T, TILT, PIVOT, NECK_R, BRACE_X, SLIDE_DEG, BELL_DEG, V_PICTURE, V_PLAYED, bellOut, bellR, flare };
