// Virtual Piccolo: the 3D instrument.
// A piccolo in C (Boehm system, closed G sharp, split E) with a grenadilla body and a silver head joint, in real
// millimetres, built entirely in code: geometry, studio reflections, everything. No downloads. Every measurement comes
// from piccolo-shape.js, the same file the flat drawing is made from. Every key moves on its rod; the page says which keys
// a fingering presses, and piccolo-shape.js works out which cups that shuts.
//
//   import { createPiccolo } from './piccolo-3d.js';
//   const p = createPiccolo(container, { labels: 'off', view: 'front' });
//   p.setKeys(['T', 'L1', 'L2', 'L3', 'Eb'], '#e11d48');
//
// Axes (mm): +x = from the head toward the foot, +y = the far side (up in the front view; the shape file's u), +z = toward
// the camera in the front view (the way the cups face). Origin: the middle of the embouchure hole, on the tube's axis.
// Angles round the tube (θ) run from +z toward +y: 0 faces the camera, -90 is the player's side (the rods), 180 the back.
//
// The viewer (camera, name tags, taking apart, the light tent and the traced reflections) is the Virtual Flute's, copied
// once; the black wood's light and the bent bars are the Virtual Oboe's. RUN sh _tools/build-bundle.sh AFTER EVERY EDIT of
// this file or of piccolo-shape.js. Bump the ?v= stamps together: piccolo-shape.js is loaded here and by index.html.

import * as THREE from './lib/three.module.min.js';
import { OrbitControls } from './lib/OrbitControls.js';
import './piccolo-shape.js?v=2026-12-28c';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = THREE.MathUtils.clamp;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const AX = V3(1, 0, 0), AY = V3(0, 1, 0), AZ = V3(0, 0, 1);
const RAD = Math.PI / 180;
// The film curve (the trumpet's): straight up to 0.72, then each channel rolls off on its own, so the brightest
// highlights go white the way a camera's do.
const FILM = (() => {
  const key = 'vec3 CustomToneMapping( vec3 color ) { return color; }', ch = THREE.ShaderChunk.tonemapping_pars_fragment || '';
  if (ch.includes('vtFilm')) return true;
  if (!ch.includes(key)) return false;
  THREE.ShaderChunk.tonemapping_pars_fragment = ch.replace(key, 'vec3 CustomToneMapping( vec3 color ) { /* vtFilm */ color *= toneMappingExposure; return min( color, 0.72 ) + 0.28 * ( 1.0 - exp( - max( color - 0.72, 0.0 ) / 0.28 ) ); }');
  return true;
})();

/* ------------------------------------------------------------------ *
 *  Geometry tools (from the Virtual Trumpet's trumpet-3d.js)
 * ------------------------------------------------------------------ */
function densify(P, step) {
  const out = [P[0]];
  for (let i = 1; i < P.length; i++) {
    const d = P[i].distanceTo(P[i - 1]), n = Math.ceil(d / step);
    for (let k = 1; k <= n; k++) out.push(P[i - 1].clone().lerp(P[i], k / n));
  }
  return out;
}

function spline(pts, n) { return new THREE.CatmullRomCurve3(pts, false, 'centripetal').getPoints(n); }

// Sweep a (possibly changing) round or squarish section along a path.
// rad: number | array | (s, L, i) => r.   Normals are analytic, so a flare shades smoothly.
function sweep(P, rad, o = {}) {
  const n = P.length, segs = o.segs || 28;
  const S = [0]; for (let i = 1; i < n; i++) S[i] = S[i - 1] + P[i].distanceTo(P[i - 1]);
  const L = S[n - 1];
  const R = []; for (let i = 0; i < n; i++) R[i] = typeof rad === 'function' ? rad(S[i], L, i) : Array.isArray(rad) ? rad[i] : rad;
  const T = [];
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
    T[i] = b.clone().sub(a).normalize();
  }
  let N = (o.up || (Math.abs(T[0].z) < 0.9 ? AZ : AX)).clone();
  N.addScaledVector(T[0], -N.dot(T[0])).normalize();
  const kn = o.scaleN || 1, kb = o.scaleB || 1, sq = o.sq || 2, inside = !!o.inside;
  const pos = [], nor = [], uv = [], idx = [];
  const q = new THREE.Quaternion(), dir = V3(), nn = V3(), B = V3();
  for (let i = 0; i < n; i++) {
    if (i > 0) { q.setFromUnitVectors(T[i - 1], T[i]); N.applyQuaternion(q); N.addScaledVector(T[i], -N.dot(T[i])).normalize(); }
    B.crossVectors(T[i], N);
    const dR = i === 0 ? (R[1] - R[0]) / (S[1] - S[0] || 1) : i === n - 1 ? (R[i] - R[i - 1]) / (S[i] - S[i - 1] || 1) : (R[i + 1] - R[i - 1]) / (S[i + 1] - S[i - 1] || 1);
    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      let cx = c, sy = s, gx = c / kn, gy = s / kb;
      if (sq !== 2) {
        cx = Math.sign(c) * Math.pow(Math.abs(c), 2 / sq); sy = Math.sign(s) * Math.pow(Math.abs(s), 2 / sq);
        gx = Math.sign(c) * Math.pow(Math.abs(c), 2 * (sq - 1) / sq) / kn; gy = Math.sign(s) * Math.pow(Math.abs(s), 2 * (sq - 1) / sq) / kb;
      }
      dir.set(0, 0, 0).addScaledVector(N, cx * kn).addScaledVector(B, sy * kb);
      pos.push(P[i].x + dir.x * R[i], P[i].y + dir.y * R[i], P[i].z + dir.z * R[i]);
      nn.set(0, 0, 0).addScaledVector(N, gx).addScaledVector(B, gy).normalize().addScaledVector(T[i], -dR).normalize();
      if (inside) nn.negate();
      nor.push(nn.x, nn.y, nn.z);
      uv.push(j / segs, S[i] / (o.uvLen || L || 1));
    }
  }
  const W = segs + 1;
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < segs; j++) {
    const a = i * W + j, b = a + 1, c = a + W, d = c + 1;
    if (inside) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
  }
  const cap = (i, sign) => {
    const base = pos.length / 3, t = T[i];
    pos.push(P[i].x, P[i].y, P[i].z); nor.push(t.x * sign, t.y * sign, t.z * sign); uv.push(0.5, 0.5);
    for (let j = 0; j <= segs; j++) {
      const k = (i * W + j) * 3;
      pos.push(pos[k], pos[k + 1], pos[k + 2]); nor.push(t.x * sign, t.y * sign, t.z * sign); uv.push(0.5, 0.5);
    }
    for (let j = 0; j < segs; j++) { if (sign > 0) idx.push(base, base + 1 + j, base + 2 + j); else idx.push(base, base + 2 + j, base + 1 + j); }
  };
  if (o.capA) cap(0, -1);
  if (o.capB) cap(n - 1, 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.userData.rings = n; g.userData.W = W;
  return g;
}

// Surface of revolution about +Y. prof = [[y, r], ...], walked "bottom centre -> out -> up -> in";
// corners sharper than `crease` stay sharp.
function lathe(prof, o = {}) {
  const segs = o.segs || 48, crease = Math.cos((o.crease || 32) * Math.PI / 180);
  const P = prof.filter((p, i) => i === 0 || Math.hypot(p[0] - prof[i - 1][0], p[1] - prof[i - 1][1]) > 1e-6);
  const segN = [];
  for (let i = 0; i < P.length - 1; i++) {
    const dt = P[i + 1][0] - P[i][0], dr = P[i + 1][1] - P[i][1], l = Math.hypot(dt, dr);
    segN.push([-dr / l, dt / l]);
  }
  const rings = [];   // {y, r, ny, nr, v}
  let len = 0;
  for (let i = 0; i < P.length; i++) {
    if (i > 0) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    const a = segN[i - 1], b = segN[i];
    if (a && b && a[0] * b[0] + a[1] * b[1] >= crease) {
      const ny = a[0] + b[0], nr = a[1] + b[1], l = Math.hypot(ny, nr);
      rings.push({ y: P[i][0], r: P[i][1], ny: ny / l, nr: nr / l, v: len, brk: false });
    } else {
      if (a) rings.push({ y: P[i][0], r: P[i][1], ny: a[0], nr: a[1], v: len, brk: true });
      if (b) rings.push({ y: P[i][0], r: P[i][1], ny: b[0], nr: b[1], v: len, brk: false });
    }
  }
  const pos = [], nor = [], uv = [], idx = [], W = segs + 1;
  for (const k of rings) for (let j = 0; j <= segs; j++) {
    const a = (j / segs) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    pos.push(k.r * c, k.y, k.r * s); nor.push(k.nr * c, k.ny, k.nr * s); uv.push(j / segs, k.v / (len || 1));
  }
  for (let i = 0; i < rings.length - 1; i++) {
    if (rings[i].brk) continue;                      // the gap between the two copies of a creased ring
    for (let j = 0; j < segs; j++) {
      const a = i * W + j, b = a + 1, c = a + W, d = c + 1;
      idx.push(a, c, b, c, d, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// Stand a lathe (built about +Y from y = 0) at `origin`, pointing along `dir`.
function place(g, origin, dir = AY) {
  const m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(AY, dir.clone().normalize()));
  m.setPosition(origin);
  return g.applyMatrix4(m);
}

function merge(list) {
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = new Float32Array(nv * 3).fill(1);
  const idx = new Uint32Array(ni);
  let v = 0, i = 0;
  for (const g of list) {
    pos.set(g.attributes.position.array, v * 3); nor.set(g.attributes.normal.array, v * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, v * 2);
    if (g.attributes.color) col.set(g.attributes.color.array, v * 3);
    const src = g.index.array; for (let k = 0; k < src.length; k++) idx[i + k] = src[k] + v;
    v += g.attributes.position.count; i += src.length;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}


// distance between two segments (squared): is a name tag hidden behind the tube?
const _d1 = V3(), _d2 = V3(), _r = V3();
function segSegDist2(p1, q1, p2, q2) {
  _d1.subVectors(q1, p1); _d2.subVectors(q2, p2); _r.subVectors(p1, p2);
  const a = _d1.dot(_d1), e = _d2.dot(_d2), f = _d2.dot(_r), c = _d1.dot(_r), b = _d1.dot(_d2);
  let s = 0, t = 0;
  if (a > 1e-9 && e > 1e-9) {
    const den = a * e - b * b;
    s = den > 1e-9 ? clamp((b * f - c * e) / den, 0, 1) : 0;
    t = (b * s + f) / e;
    if (t < 0) { t = 0; s = clamp(-c / a, 0, 1); } else if (t > 1) { t = 1; s = clamp((b - c) / a, 0, 1); }
  } else if (a > 1e-9) s = clamp(-c / a, 0, 1);
  else if (e > 1e-9) t = clamp(f / e, 0, 1);
  const x = _r.x + _d1.x * s - _d2.x * t, y = _r.y + _d1.y * s - _d2.y * t, z = _r.z + _d1.z * s - _d2.z * t;
  return x * x + y * y + z * z;
}


/* ------------------------------------------------------------------ *
 *  Where things lie: all from piccolo-shape.js
 * ------------------------------------------------------------------ */
const S = globalThis.PiccoloShape;
const RB = x => S.R(x);                                                   // the outside of the tube at x
const TOP = 2.9;                                                          // a front cup's face, above the wood
const rad = (x, th, R) => V3(x, R * Math.sin(th * RAD), R * Math.cos(th * RAD));
const nrm = th => V3(0, Math.sin(th * RAD), Math.cos(th * RAD));          // outward, round the tube
const tan = th => V3(0, Math.cos(th * RAD), -Math.sin(th * RAD));         // round the tube, toward larger θ
const ROD = {}; for (const r of S.rods) ROD[r.id] = Object.assign({}, r, { p: x => V3(x, r.u, r.z), th: Math.atan2(r.u, r.z) / RAD, R: Math.hypot(r.u, r.z) });

/* ------------------------------------------------------------------ *
 *  The studio
 * ------------------------------------------------------------------ */
// The room the silver stands in, written as one GLSL function of the direction looked in, in the camera's own frame (+z back
// toward the camera, +y up on the screen): the polished metal looks it up exactly, so reflections stay crisp at any zoom, and
// the set turns with the camera. It is laid out from photo A (2026-12-28): the brightness down a plain stretch of the head
// tube, read off the photograph and turned back into the brightness of the room in each direction. Above the lens a hard
// BLACK card (the black line along the tube, a little above its middle), over it a blue-grey ceiling, below the lens a white
// table that burns out, dark behind. It runs in level bands (by the angle up or down), not in rings round the lens: so a
// post's ball shows one level dark line, as in the photograph, and not a target. The room's left wall is lit and its right
// wall dark: a ridged arm shows one bright side and one dark.
const STUDIO_GLSL = `
  float fsBand(float x, float a, float b, float e){ return smoothstep(a - e, a + e, x) * (1.0 - smoothstep(b - e, b + e, x)); }
  float fsUp(float r){
    const float X[13] = float[13](0.0, 12.5, 17.0, 24.0, 40.0, 52.0, 72.0, 90.0, 106.0, 118.0, 126.0, 146.0, 180.0);
    const float V[13] = float[13](0.003, 0.003, 0.2, 0.72, 0.78, 0.56, 0.55, 0.78, 0.96, 0.62, 0.17, 0.12, 0.2);
    float v = V[0];
    for (int i = 0; i < 12; i++) v = mix(v, V[i + 1], clamp((r - X[i]) / (X[i + 1] - X[i]), 0.0, 1.0));
    return v;
  }
  float fsDown(float r){
    const float X[13] = float[13](0.0, 2.5, 6.0, 18.0, 33.0, 53.0, 77.0, 98.0, 118.0, 130.0, 142.0, 156.0, 180.0);
    const float V[13] = float[13](0.003, 0.04, 0.36, 0.72, 1.05, 1.34, 1.72, 1.6, 0.78, 0.24, 0.2, 0.42, 0.24);
    float v = V[0];
    for (int i = 0; i < 12; i++) v = mix(v, V[i + 1], clamp((r - X[i]) / (X[i + 1] - X[i]), 0.0, 1.0));
    return v;
  }
  // Black wood is lit the way a photographer lights anything dark and satin: the room dark, one long soft light above the
  // instrument and a fainter, warmer one below it, so the body shows a soft cool streak along its upper half, a broad warm
  // one along its lower, and stays black between them.
  vec3 fsWood(vec3 d, float rough){
    d = normalize(d);
    float a = degrees(asin(clamp(d.y, -1.0, 1.0))), front = smoothstep(-0.2, 0.3, d.z), e = 7.0 + 46.0 * rough;
    float key = 0.4 * fsBand(a, 30.0, 70.0, e + 6.0) + 0.7 * fsBand(a, 44.0, 54.0, 0.7 * e);
    float low = 0.62 * fsBand(a, -80.0, -26.0, e + 10.0) + 0.6 * fsBand(a, -64.0, -46.0, e);
    float edge = smoothstep(0.5, 0.97, -d.z);
    return vec3(0.03) + front * (1.35 * key * vec3(0.98, 0.97, 1.02) + 1.5 * low * vec3(1.05, 0.96, 0.93)) + 0.2 * edge;
  }
  vec3 fsStudio(vec3 d, float rough){
    d = normalize(d);
    float e = 1.0 + 70.0 * rough * rough + 25.0 * max(0.0, rough - 0.045);
    float u = degrees(atan(d.y, d.z));                                   // 0 = toward the camera, 90 = up, ±180 = behind, -90 = down
    float s = degrees(asin(clamp(d.x, -1.0, 1.0)));                       // left / right
    float rho = degrees(acos(clamp(d.z, -1.0, 1.0)));                     // the angle away from the camera
    float fu = clamp(fwidth(u), 0.0, 40.0), fr = clamp(fwidth(rho), 0.0, 40.0);
    float up = smoothstep(-0.4 - fu * 0.5, 0.4 + fu * 0.5, u);
    float au = abs(u);
    #ifdef FS_KEYS
    // The keys' flat faces look a little down, at the table: a wide even sweep there, light to the right, greyer to the lower
    // left, so a disc is satin grey with no edge across it. Only what really curves shows the card, the ceiling and the floor
    float cv = smoothstep(0.3, 1.6, max(fu, fr));
    #ifdef FS_SOFT
    cv *= 0.35;                                                          // (small flat touches: their bevels are only a pixel or two, and mirrored the black card)
    #endif
    float flatV = clamp(1.0 - 0.0024 * clamp(s, -60.0, 60.0) - 0.0012 * (clamp(u, -90.0, 90.0) + 34.0), 0.78, 1.12) + 0.42 * smoothstep(8.0, 46.0, u); flatV *= 1.0 - 0.74 * smoothstep(64.0, 70.0, abs(s)) * (1.0 - smoothstep(80.0, 88.0, abs(s))); flatV = mix(flatV, 1.12, smoothstep(96.0, 140.0, rho));
    float v = mix(flatV, mix(fsDown(au), fsUp(au), up), cv);
    // (seen whole, a rod is two or three pixels wide and its line, its outline and its white fall into one grey, where a
    // photograph of that size still shows silver: the smaller a part is on the screen, the lighter the room)
    v = mix(v, max(v, 0.95), 0.55 * smoothstep(12.0, 34.0, fu));
    #else
    float v = mix(fsDown(au), fsUp(au), up);
    float cv = 1.0;
    #endif
    v = mix(v, 0.62, smoothstep(0.12, 0.6, rough));                       // a rough surface sees the room's average
    vec3 c = v * mix(vec3(1.0, 0.985, 0.965), mix(vec3(0.975, 1.0, 1.035), vec3(1.02, 0.995, 0.975), smoothstep(70.0, 110.0, u)), smoothstep(0.0, 18.0, u));
    c *= mix(vec3(1.0), vec3(1.0, 0.94, 0.87), smoothstep(110.0, 150.0, -u));
    #ifdef FS_KEYS
    c = mix(vec3(v) * vec3(1.0, 0.997, 0.99), c, cv);                    // (a flat face stays neutral: cream and grey discs side by side looked like painted card)
    #endif
    // the walls: left lit, right dark, each with a soft edge
    float elev = degrees(asin(clamp(d.y, -1.0, 1.0))), side = fsBand(elev, -58.0, 62.0, e + 8.0);
    c = mix(c, vec3(1.02, 1.03, 1.05), cv * 0.9 * side * smoothstep(38.0, 60.0 + e, -s) * (1.0 - smoothstep(70.0, 84.0, -s)));
    c = mix(c, vec3(0.13, 0.125, 0.12), cv * 0.88 * side * smoothstep(36.0, 56.0 + e, s) * (1.0 - 0.75 * smoothstep(70.0, 84.0, s)));
    c = mix(c, vec3(0.1, 0.1, 0.105), cv * 0.8 * side * smoothstep(74.0, 88.0, abs(s)));
    #ifdef FS_KEYS
    c = mix(c, max(c, vec3(0.8)), 0.45 * smoothstep(14.0, 36.0, max(fu, fr)));
    #endif
    return c;
  }`;

// The flute mirrored in itself (quality 'high'): the reflected ray is first tested against a short list of plain
// cylinders standing in for the tube, the rods and the cups (fsA = start + radius, fsB = unit axis + length, all in
// the camera's frame, rewritten every frame so moving keys and the take-apart are followed). A cup's underside shows
// dark (the pad in its own shadow); anything else hit shows the studio reflected once more, a little dimmer. A ray
// that hits nothing sees the studio. The tube therefore shows the cups and rods as dark and bright streaks, and the
// cups show the tube, as in a photograph.
const TRACE_GLSL = `
  #ifdef FS_TRACE
  uniform vec4 fsA[ FS_N ];
  uniform vec4 fsB[ FS_N ];
  vec3 fsRadiance( vec3 P, vec3 D, float rough ) {
    float tBest = 1e9, under = 0.0, wBest = 0.0, wood = 0.0; vec3 nBest = vec3( 0.0, 0.0, 1.0 );
    for ( int i = 0; i < FS_N; i ++ ) {
      vec3 A = fsA[ i ].xyz; float r = fsA[ i ].w; vec3 U = fsB[ i ].xyz; float L = fsB[ i ].w;
      vec3 oc = P - A; float dU = dot( D, U ), oU = dot( oc, U );
      vec3 d2 = D - dU * U, o2 = oc - oU * U;
      float a = dot( d2, d2 ), b = dot( o2, d2 ), c = dot( o2, o2 ) - r * r, h = b * b - a * c;
      if ( h > 0.0 && a > 1e-6 ) {
        float t = ( - b - sqrt( h ) ) / a, sU = oU + t * dU;
        if ( t > 0.15 && t < tBest && sU > 0.0 && sU < L ) {
          float dmin = sqrt( max( 0.0, c + r * r - b * b / a ) );                 // how close the ray passes to the axis: soft near the outline
          tBest = t; nBest = ( o2 + t * d2 ) / r; under = 0.0; wood = i == 0 ? 1.0 : 0.0; wBest = smoothstep( r, r * 0.82 - 0.2, dmin ) * smoothstep( 0.0, 0.4, sU ) * smoothstep( L, L - 0.4, sU ); }
      }
      if ( L < 6.0 && abs( dU ) > 1e-4 ) {
        float t0 = - oU / dU; vec3 q0 = o2 + t0 * d2;
        if ( dU > 0.0 && t0 > 0.15 && t0 < tBest && dot( q0, q0 ) < r * r ) { tBest = t0; nBest = - U; under = 1.0; wood = 0.0; wBest = smoothstep( r, r - 0.6, length( q0 ) ); }
        float t1 = ( L - oU ) / dU; vec3 q1 = o2 + t1 * d2;
        if ( dU < 0.0 && t1 > 0.15 && t1 < tBest && dot( q1, q1 ) < r * r ) { tBest = t1; nBest = U; under = 0.0; wood = 0.0; wBest = smoothstep( r, r - 0.6, length( q1 ) ); }
      }
    }
    vec3 miss = fsStudio( D, rough );
    if ( tBest > 1e8 ) return miss;
    vec3 col = vec3( 0.86 ) * fsStudio( reflect( D, nBest ), rough + 0.05 );
    col = mix( col, vec3( 0.16, 0.15, 0.13 ), 0.85 * under );
    col = mix( col, vec3( 0.035, 0.03, 0.03 ) + 0.07 * fsStudio( reflect( D, nBest ), 0.3 ), wood );      // the body: black, with a trace of light
    return mix( miss, col, wBest * exp( - tBest / 80.0 ) * ( 1.0 - smoothstep( 0.15, 0.45, rough ) ) );
  }
  #endif`;

function studioScene() {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(60, 64, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'varying vec3 d;' + STUDIO_GLSL + ' void main(){ gl_FragColor = vec4(fsStudio(d, 0.0), 1.0); }',
  })));
  return s;
}


/* ------------------------------------------------------------------ *
 *  Small builders
 * ------------------------------------------------------------------ */
const withUV = g => { if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); return g; };
function cylX(x0, x1, y, z, r, segs = 20) { return place(lathe([[x0, 0], [x0, r], [x1, r], [x1, 0]], { segs, crease: 30 }), V3(0, y, z), AX); }
function ball(p, r, segs = 28) { const g = new THREE.SphereGeometry(r, segs, Math.max(8, segs >> 1)); g.translate(p.x, p.y, p.z); return g; }
const X = g => place(g, V3(0, 0, 0), AX);                                  // a lathe written along the piccolo
const flip = g => { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); return g; };

// A flat bar along a path: hw[i] = half its width at each point (across the path, lying in the surface), ht[i] = half its
// thickness, Ns[i] = the way out from the surface there. Its section is a rounded slab, so its face mirrors a band of
// the room rather than one flat tone.
function ribbon(P, hw, ht, Ns, segs = 14, crown = 0.18) {
  const n = P.length, pos = [], idx = [], T = V3(), N = V3(), B = V3();
  for (let i = 0; i < n; i++) {
    T.subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]).normalize();
    N.copy(Ns[i]).addScaledVector(T, -Ns[i].dot(T)).normalize(); B.crossVectors(T, N);
    for (let j = 0; j < segs; j++) {
      const a = j / segs * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
      const cx = Math.sign(c) * Math.pow(Math.abs(c), 0.62), sy = Math.sign(sn) * Math.pow(Math.abs(sn), 0.5);
      // (the top a touch crowned: thicker along its middle line than at its edges)
      const k = ht[i] * (cx > 0 ? 1 + crown * (1 - sy * sy) : 1);
      pos.push(P[i].x + N.x * cx * k + B.x * sy * hw[i], P[i].y + N.y * cx * k + B.y * sy * hw[i], P[i].z + N.z * cx * k + B.z * sy * hw[i]);
    }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < segs; j++) { const a = i * segs + j, b = i * segs + (j + 1) % segs, c = a + segs, d = b + segs; idx.push(a, b, c, b, d, c); }
  for (const [i, flip] of [[0, true], [n - 1, false]]) { const base = pos.length / 3; pos.push(P[i].x, P[i].y, P[i].z); for (let j = 0; j < segs; j++) { const a = i * segs + j, b = i * segs + (j + 1) % segs; if (flip) idx.push(base, b, a); else idx.push(base, a, b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  // outward? (the first ring's top point should face along its normal)
  const nn = V3().fromBufferAttribute(g.attributes.normal, 0);
  if (nn.dot(Ns[0]) < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); }
  return withUV(g);
}
// A ridged bar (2026-12-28): like the ribbon, but its top can rise to a sharp ridge along its middle: ridge[i] 0 = flat, 1 = a
// roof as high as the bar is wide. In the photographs every arm turns from a flat teardrop into such a bar before the rod.
function ridged(P, hw, ht, Ns, ridge, dish = null, shade = 0.44, Bs = null) {
  const n = P.length, pos = [], idx = [], T = V3(), N = V3(), B = V3(), SEC = [];
  // across the section, [side -1..1, 1 = the top]: the ridge doubled, so its edge stays crisp
  for (const q of [-1, -0.93, -0.8, -0.6, -0.4, -0.2, -0.035]) SEC.push([q, 1]);
  for (const q of [0.035, 0.2, 0.4, 0.6, 0.8, 0.93, 1]) SEC.push([q, 1]);
  for (const q of [0.96, 0.6, 0, -0.6, -0.96]) SEC.push([q, -1]);
  const M = SEC.length;
  for (let i = 0; i < n; i++) {
    T.subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]).normalize();
    N.copy(Ns[i]).addScaledVector(T, -Ns[i].dot(T)).normalize(); B.crossVectors(T, N); if (Bs) { const sg = B.dot(Bs[i]) < 0 ? -1 : 1; B.copy(Bs[i]).multiplyScalar(sg); N.addScaledVector(B, -N.dot(B)).normalize(); }
    for (const [q, top] of SEC) {
      const a = Math.abs(q), r = ridge[i], flat = 1 - Math.pow(a, 7) * 0.55, roof = 1 - a, h = top > 0 ? ht[i] * (flat * (1 - 0.55 * r)) + r * hw[i] * 0.62 * roof - (dish ? dish[i] * (1 - a * a) * (1 - r) : 0) : -ht[i] * (a > 0.9 ? 0.55 : 1);
      pos.push(P[i].x + N.x * h + B.x * q * hw[i], P[i].y + N.y * h + B.y * q * hw[i], P[i].z + N.z * h + B.z * q * hw[i]);
    }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M, c = a + M, d = b + M; idx.push(a, b, c, b, d, c); }
  for (const [i, fl] of [[0, true], [n - 1, false]]) { const base = pos.length / 3; pos.push(P[i].x, P[i].y, P[i].z); for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; if (fl) idx.push(base, b, a); else idx.push(base, a, b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const k = (n >> 1) * M + 6, nn = V3().fromBufferAttribute(g.attributes.normal, k); if (nn.dot(Ns[n >> 1]) < 0) flip(g);
  // (the ridge's two edges each keep their own side's light)
  { const no = g.attributes.normal, v = V3(); for (let i = 0; i < n; i++) if (ridge[i] > 0.2) for (const [e, f] of [[6, 4], [7, 9]]) { v.fromBufferAttribute(no, i * M + f); no.setXYZ(i * M + e, v.x, v.y, v.z); } }
  { const col = []; for (let i = 0; i < n; i++) { T.subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]).normalize(); N.copy(Ns[i]).addScaledVector(T, -Ns[i].dot(T)).normalize(); B.crossVectors(T, N); if (Bs) { const sg = B.dot(Bs[i]) < 0 ? -1 : 1; B.copy(Bs[i]).multiplyScalar(sg); N.addScaledVector(B, -N.dot(B)).normalize(); } const sd = B.x >= 0 ? 1 : -1; for (const [q, top] of SEC) { const right = q * sd > 0 ? 1 : 0, k = 1 - shade * ridge[i] * right * (top > 0 ? 1 : 0.7); col.push(k, k * (1 - 0.03 * ridge[i] * right), k * (1 - 0.07 * ridge[i] * right)); } } while (col.length < pos.length) col.push(0.7); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); }
  return withUV(g);
}
// lay a shade over a piece, point by point: f(x, y, z) -> how light, or [r, g, b]
function paint(g, f) {
  const p = g.attributes.position, old = g.attributes.color, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const v = f(p.getX(i), p.getY(i), p.getZ(i)), c = Array.isArray(v) ? v : [v, v, v]; for (let k = 0; k < 3; k++) col[i * 3 + k] = c[k] * (old ? old.array[i * 3 + k] : 1); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
}
// a satin silver face as photo A shows them: greyer to the lower left, pale to the upper right, a faint cone of light in it
const satin = (cx, cy, r, lo, hi, ang = -0.95) => (x, y) => { const dx = (x - cx) / r, dy = (y - cy) / r, q = clamp(0.5 + 0.5 * (dx * 0.6 + dy * 0.8), 0, 1), a = Math.atan2(dy, dx) - 2.5, rr = Math.min(1, Math.hypot(dx, dy)); return lo + (hi - lo) * (q * q * (3 - 2 * q)) + 0.09 * rr * Math.exp(-((Math.atan2(Math.sin(a), Math.cos(a)) / 0.55) ** 2)) + 0 * ang; };
// points and a list of numbers given at a few places along a path, spread evenly over n + 1 steps of it
function along(pts, vals, n) {
  const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), P = c.getPoints(n), m = pts.length - 1, out = vals.map(v => P.map((_, i) => { const t = i / n * m, k = Math.min(m - 1, Math.floor(t)), f = t - k, a = v[Math.max(0, k - 1)], b = v[k], d = v[k + 1], e = v[Math.min(m, k + 2)]; const r = 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); return clamp(r, Math.min(b, d) - 0.15 * Math.abs(d - b), Math.max(b, d) + 0.15 * Math.abs(d - b)); }));
  return [P, ...out];
}
// the way out from the surface at every point of a path that lies across the piccolo
const outward = (P, hint) => P.map((q, i) => { const T = P[Math.min(P.length - 1, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize(), h = hint(q, i); return h.clone().addScaledVector(T, -h.dot(T)).normalize(); });
// A plate with any outline: `pts` = the outline's control points [[u, v], ...] (a closed smooth curve through them),
// `centre` = a point inside that sees the whole outline, `map(u, v, h)` = where the plate's own point (u, v) at height h
// lies in the flute. A low dome on top, a rounded edge, a flat back.
function plateGeo(pts, centre, map, o = {}) {
  const NT = o.NT || 112, NR = o.NR || 9, NE = o.NE || 7, T = o.thick || 1.4, dome = o.dome || 0, e = o.edge || 0.12;
  const ol = new THREE.CatmullRomCurve3(pts.map(([u, v]) => V3(u, v, 0)), true, 'centripetal').getSpacedPoints(NT).slice(0, NT);
  const prof = [];
  if (o.pillow) {                                   // one smooth swelling from edge to edge (a spoon), no flat and no bevel
    const ht = T / 2 + dome, hb = -T / 2 + 0.3 * T, N = NR + 5;
    for (let j = 1; j <= N; j++) { const a = j / N * Math.PI / 2; prof.push([Math.sin(a), hb + (ht - hb) * Math.cos(a)]); }
    prof.push([0.985, -T / 2 + 0.1 * T], [0.93, -T / 2]);
    for (let j = NR - 1; j >= 1; j--) prof.push([0.93 * j / NR, -T / 2]);
  } else {
    for (let j = 1; j <= NR; j++) { const r = j / NR; prof.push([r * (1 - e), T / 2 + dome * (1 - r * r)]); }
    for (let i = 1; i < NE; i++) { const a = i / NE * Math.PI; prof.push([1 - e + e * Math.sin(a), T / 2 * Math.cos(a)]); }
    for (let j = NR; j >= 1; j--) { const r = j / NR; prof.push([r * (1 - e), -T / 2]); }
  }
  const pos = [], idx = [], put = q => pos.push(q.x, q.y, q.z);
  put(map(centre[0], centre[1], T / 2 + dome + (o.top ? o.top(centre[0], centre[1], 0) : 0)));
  // o.top(u, v, rho): extra height on the face (a dish, a curve), fading out round the edge
  for (const [rho, h] of prof) for (let k = 0; k < NT; k++) { const u = centre[0] + (ol[k].x - centre[0]) * rho, v = centre[1] + (ol[k].y - centre[1]) * rho; put(map(u, v, h + (o.top && h > 0 ? o.top(u, v, rho) * Math.min(1, h / (T / 2)) : 0))); }
  put(map(centre[0], centre[1], -T / 2));
  const ring = i => 1 + i * NT, last = 1 + prof.length * NT, nP = prof.length;
  for (let k = 0; k < NT; k++) { const k1 = (k + 1) % NT; idx.push(0, ring(0) + k, ring(0) + k1, last, ring(nP - 1) + k1, ring(nP - 1) + k); }
  for (let i = 0; i < nP - 1; i++) for (let k = 0; k < NT; k++) { const k1 = (k + 1) % NT, a = ring(i) + k, b = ring(i) + k1, c = ring(i + 1) + k, d = ring(i + 1) + k1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const up = map(centre[0], centre[1], 1).sub(map(centre[0], centre[1], 0)), n0 = V3().fromBufferAttribute(g.attributes.normal, 0);
  if (n0.dot(up) < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); }
  return g;
}
// The hollow of a spoon: an oval bowl about a middle point, a long and b wide, its length along `deg`; 0 outside, 1 at the bottom
const bowl = (cx, cy, a, b, deg = 0) => { const c = Math.cos(deg * RAD), s = Math.sin(deg * RAD); return (x, y) => { const p = (x - cx) * c + (y - cy) * s, q = -(x - cx) * s + (y - cy) * c, k = 1 - (p * p) / (a * a) - (q * q) / (b * b); return k <= 0 ? 0 : k * k * (3 - 2 * k) * 0.45 + k * 0.55; }; };
// How far each point of an outline's inside lies from its edge: used to turn a sheet's rim up a little
function edgeDist(outline) {
  const ol = new THREE.CatmullRomCurve3(outline.map(([u, v]) => V3(u, v, 0)), true, 'centripetal').getSpacedPoints(150);
  return (u, v) => { let m = 1e9; for (let i = 0; i < 150; i++) { const a = ol[i], b = ol[i + 1], dx = b.x - a.x, dy = b.y - a.y, t = clamp(((u - a.x) * dx + (v - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1); m = Math.min(m, Math.hypot(u - a.x - dx * t, v - a.y - dy * t)); } return m; };
}

// A pad cup: a shallow drum with a flat top and a turned edge; y = 0 at its lower rim, wall tall. The pad under it, whose
// skin shows as a thin yellow line; the raised black rim of the tone hole it shuts on
const CUPTOP = wall => wall + 0.4;
function cupGeo(r, wall) {
  const g = lathe([[0.3, 0], [0.3, r - 0.6], [0.05, r - 0.42], [0, r - 0.2], [0.1, r - 0.04], [0.26, r], [wall + 0.12, r], [wall + 0.26, r - 0.05], [wall + 0.34, r - 0.15], [wall + 0.375, r - 0.27], [wall + 0.39, r - 0.4], [wall + 0.392, r - 0.55], [wall + 0.394, r * 0.8], [wall + 0.4, r * 0.5], [wall + 0.4, r * 0.25], [wall + 0.4, 0]], { segs: 88, crease: 46 });
  const p = g.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const v = 0.5 + 0.5 * smooth(0.1, wall * 0.95, p.getY(i)); col.push(v, v, v); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g;
}
const padGeo = (r, shut) => shut ? lathe([[-0.2, 0], [-0.2, r - 1.5], [-0.12, r - 1.1], [0.1, r - 0.9], [0.32, r - 0.9], [0.32, 0]], { segs: 48, crease: 60 }) : lathe([[-0.42, 0], [-0.42, r - 0.95], [-0.36, r - 0.62], [-0.16, r - 0.34], [0.12, r - 0.3], [0.32, r - 0.4], [0.32, 0]], { segs: 48, crease: 60 });
const rimGeo = r => lathe([[-3.2, r * 0.86], [-1.3, r * 0.82], [-0.62, r * 0.78], [-0.46, r * 0.74], [-0.44, r * 0.66], [-0.6, r * 0.62], [-2.2, r * 0.6]], { segs: 48, crease: 30 });
const holeGeo = r => lathe([[-1.5, 0], [-1.5, r * 0.62], [-1.45, r * 0.62]], { segs: 32 });
// A finger's disc: thin, gently dished, its edge rolled; y = 0 at its underside
const DISC = 1.05;
const discGeo = r => lathe([[0, 0], [0, r - 0.4], [0.06, r - 0.16], [0.2, r - 0.03], [0.4, r], [0.78, r], [0.92, r - 0.04], [1.01, r - 0.13], [1.05, r - 0.27], ...Array.from({ length: 20 }, (_, i) => { const q = 1 - (i + 1) / 20; return [1.05 - 0.36 * (1 - q * q), (r - 0.27) * q]; })], { segs: 112, crease: 50 });
// A key's collar on its rod: a ring drawn up to a ridge all the way round, so from the front it shows as a point
const collarGeo = (rod, x, ridge, w = 1.15) => { const p = ROD[rod].p(0), r = ROD[rod].r; return place(lathe([[x - w, 0], [x - w, r + 0.2], [x - w * 0.86, r + 0.46], [x - w * 0.2, ridge - 0.12], [x, ridge], [x + w * 0.2, ridge - 0.12], [x + w * 0.86, r + 0.46], [x + w, r + 0.2], [x + w, 0]], { segs: 36, crease: 24 }), p, AX); };
const hinge = (rod, x0, x1, dr = 0.1) => { const p = ROD[rod].p(0), r = ROD[rod].r + dr; return place(lathe([[x0, 0], [x0, r - 0.22], [x0 + 0.22, r], [x1 - 0.22, r], [x1, r - 0.22], [x1, 0]], { segs: 26, crease: 40 }), p, AX); };
// A post: a flange on the strip, a waist, a bead, a neck, and the round ball the rod's end sits in
function post(a, b, r) {
  const d = b.clone().sub(a), L = d.length(); d.normalize();
  const k = Math.min(1, L / 6), prof = [[-0.3, 0], [-0.3, 2.0 * k + 0.2], [0.25, 1.95 * k + 0.2], [0.55, 1.5 * k + 0.1], [L * 0.2, 1.0], [L * 0.3, 1.02], [L * 0.4, 1.36], [L * 0.48, 1.44], [L * 0.56, 1.32], [L * 0.66, 0.98], [L - r * 0.7, 1.02], [L, 0.9], [L, 0]].filter((q, i, A) => i === 0 || q[0] > A[i - 1][0] - 1e-6);
  const out = [place(lathe(prof, { segs: 24, crease: 55 }), a, d), ball(b, r, 32)];
  if (L > r + 3.4) out.push(ball(a.clone().addScaledVector(d, L - r - 1.25), Math.min(1.55, r * 0.74), 28));      // (photo A: two balls, one above the other)
  return out;
}
// The strip let into the wood under a row of posts: it follows the wood's roundness, pointed at both ends
function strip(x0, x1, th, w, thick, pointed = true) {
  const h = w / 2, o = pointed ? [[x0, 0], [x0 + 2.6, h], [x0 + 6, h], [(x0 + x1) / 2, h], [x1 - 6, h], [x1 - 2.6, h], [x1, 0], [x1 - 2.6, -h], [x1 - 6, -h], [(x0 + x1) / 2, -h], [x0 + 6, -h], [x0 + 2.6, -h]]
    : [[x0, h - 0.8], [x0 + 0.8, h], [(x0 + x1) / 2, h], [x1 - 0.8, h], [x1, h - 0.8], [x1, -h + 0.8], [x1 - 0.8, -h], [(x0 + x1) / 2, -h], [x0 + 0.8, -h], [x0, -h + 0.8]];
  const m = (x, v, hh) => { const R = RB(x) + thick / 2 - 0.05; return rad(x, th + v / R / RAD, R + hh); };
  // (a plate this long is laid in strips, or its triangles would run the whole length)
  const N = Math.max(8, Math.round((x1 - x0) / 2)), M = 10, wAt = x => pointed ? h * Math.min(1, Math.min(x - x0, x1 - x) / 2.8 + 0.02) : h * Math.min(1, 0.72 + Math.min(x - x0, x1 - x) / 2.2), pos = [], idx = [];
  const sec = 2 * M + 2;
  for (let i = 0; i <= N; i++) {
    const q = i / N, x = pointed ? x0 + (x1 - x0) * (q < 0.1 ? q / 0.1 * 3 / (x1 - x0) : q > 0.9 ? 1 - (1 - q) / 0.1 * 3 / (x1 - x0) : 3 / (x1 - x0) + (q - 0.1) / 0.8 * (1 - 6 / (x1 - x0))) : x0 + (x1 - x0) * q, ww = wAt(x);
    for (let j = 0; j <= M; j++) { const v = -ww + 2 * ww * j / M, e = 1 - Math.pow(Math.abs(2 * j / M - 1), 8) * 0.35, P = m(x, v, thick / 2 * e); pos.push(P.x, P.y, P.z); }
    for (let j = M; j >= 0; j--) { const v = -ww + 2 * ww * j / M, P = m(x, v, -thick / 2); pos.push(P.x, P.y, P.z); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < sec; j++) { const a = i * sec + j, b = i * sec + (j + 1) % sec, c = a + sec, d = b + sec; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mid = (N >> 1) * sec + (M >> 1), nn = V3().fromBufferAttribute(g.attributes.normal, mid); if (nn.dot(nrm(th)) < 0) flip(g);
  { const n = g.attributes.position.count, c = new Float32Array(n * 3).fill(0.6); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); }      // (it lies in the shade of everything it carries)
  void o; return withUV(g);
}
// a slotted screw head lying on something, facing n
function screwHead(p, n, r, a = 0.6) {
  const h = place(lathe([[0, 0], [0, r], [0.18, r], [0.3, r - 0.14], [0.32, 0]], { segs: 28, crease: 40 }), p, n);
  const t = Math.abs(n.x) > 0.9 ? AY.clone() : V3().crossVectors(n, AX).normalize(), b = V3().crossVectors(n, t), d = t.clone().multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a)), w = V3().crossVectors(n, d);
  const s = new THREE.BoxGeometry(1, 1, 1); s.applyMatrix4(new THREE.Matrix4().makeBasis(d.multiplyScalar(1.86 * r), n.clone().multiplyScalar(0.12), w.multiplyScalar(0.24))); s.translate(p.x + n.x * 0.3, p.y + n.y * 0.3, p.z + n.z * 0.3);
  return [h, s];
}

// Contact shading for the keywork (vertex colours, multiplied into the polished metal's reflection): whatever is close to
// the black wood, or faces it, is dark. It is what keeps silver on black wood from floating.
function contactShade(g) {
  const p = g.attributes.position, n = g.attributes.normal; if (!n) return g;
  const old = g.attributes.color, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(y, z), R = RB(x); let k = 1;
    if (r > 1e-3) {
      const fac = Math.max(0, -(n.getY(i) * y + n.getZ(i) * z) / r), near = 1 - smooth(R + 0.2, R + 3.4, r);
      k = Math.max(0.06, 1 - 0.6 * near * (0.4 + 0.6 * fac) - 0.55 * fac * (1 - smooth(R + 4, R + 9, r)));
    }
    if (old) { col[i * 3] = k * old.getX(i); col[i * 3 + 1] = k * old.getY(i); col[i * 3 + 2] = k * old.getZ(i); } else col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

// fine pores along the grain: lighter and darker streaks (colour and roughness)
function grainTexture() {
  // Long soft streaks of uneven length and width, the way grenadilla looks close to. Across the picture = round the body (10
  // pixels to the millimetre), down it = along the body (2.8 to the millimetre).
  // NEVER with canvas blur filters: every stroke drawn under ctx.filter is a full-size blur of its own on the graphics chip, and
  // a few thousand of them froze a whole Mac (2026-12-28). So the streaks are added up here as plain numbers, once: about 20 ms
  const W = 512, H = 512, f = new Float32Array(W * H).fill(0), warm = new Float32Array(W * H).fill(0);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const streak = (x, y, w, h, v, wv) => {              // (soft across: a cosine hump; soft at its two ends)
    const x0 = Math.floor(x - w), x1 = Math.ceil(x + w), y1 = Math.min(H, Math.ceil(h));
    for (let k = 0; k < y1; k++) {
      const q = k / h, e = Math.min(1, q / 0.28, (1 - q) / 0.28), en = e <= 0 ? 0 : e * e * (3 - 2 * e), row = ((Math.floor(y) + k) % H) * W;
      for (let a = x0; a <= x1; a++) { const d = (a - x) / w; if (d <= -1 || d >= 1) continue; const g = en * 0.5 * (1 + Math.cos(Math.PI * d)), ix = row + (((a % W) + W) % W); f[ix] += v * g; warm[ix] += wv * g; }
    }
  };
  for (let i = 0; i < 70; i++) { const up = rnd() < 0.5; streak(rnd() * W, rnd() * H, 12 + rnd() * 34, 70 + rnd() * 260, (up ? 1 : -1) * (18 + rnd() * 30), up ? 6 : -2); }
  for (let i = 0; i < 170; i++) { const up = rnd() < 0.32; streak(rnd() * W, rnd() * H, 2.2 + rnd() * rnd() * 7, 26 + rnd() * rnd() * 230, (up ? 1 : -1.25) * (11 + rnd() * 26), up ? 5 : 0); }
  for (let i = 0; i < 230; i++) streak(rnd() * W, rnd() * H, 1.0 + rnd() * 1.3, 8 + rnd() * rnd() * 60, -(10 + rnd() * 30), 0);
  const px = new Uint8Array(W * H * 4); for (let i = 0; i < W * H; i++) { const v = clamp(172 + 1.7 * f[i], 26, 252); px[i * 4] = clamp(v + 1.6 * warm[i], 0, 255); px[i * 4 + 1] = v; px[i * 4 + 2] = clamp(v - 0.5 * warm[i], 0, 255); px[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(px, W, H, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
// What shows down the mouth hole: the bright bore, its reflections drawn out into long flames that open toward the foot (as the
// drawing has them, from photo A). Painted once; x = along the tube, y = across
function holeTexture() {
  const c = document.createElement('canvas'); c.width = 560; c.height = 460; const g = c.getContext('2d'), k = 40; g.translate(280, 230); g.scale(k, -k);
  const gr = g.createLinearGradient(-6, 0, 6, 0); gr.addColorStop(0, '#7d7267'); gr.addColorStop(0.35, '#a79b8e'); gr.addColorStop(1, '#8d8277'); g.fillStyle = gr; g.fillRect(-7, -6, 14, 12);
  const flame = (tx, tu, a, b, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(tx, tu); g.bezierCurveTo(tx + 0.7, tu + (a - tu) * 0.75, tx + 2, a, tx + 3.6, a); g.lineTo(7, a * 1.03); g.lineTo(7, b * 1.03); g.lineTo(tx + 3.6, b); g.bezierCurveTo(tx + 2, b, tx + 0.7, tu + (b - tu) * 0.75, tx, tu); g.fill(); };
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) { const y = -4.8 + rnd() * 9.6; g.strokeStyle = rnd() < 0.5 ? 'rgba(74,64,56,.5)' : 'rgba(228,218,206,.5)'; g.lineWidth = 0.05 + rnd() * 0.16; g.beginPath(); g.moveTo(-6, y * 0.8); g.quadraticCurveTo(-3.5, y, -0.5 + rnd() * 3, y * 1.04); g.stroke(); }
  for (const f of [[-2.9, 3.0, 4.0, 2.1, '#83786d'], [-2.2, 2.95, 3.6, 2.5, '#efeae4'], [-1.2, 2.9, 3.15, 2.75, '#4d453e'], [-3.0, 0.15, 2.15, -1.75, '#ddd7cf'], [-2.75, 0.15, 1.85, -1.5, '#5f564e'], [-2.5, 0.15, 1.6, -1.25, '#f2f0ed'], [-2.3, 0.2, 1.05, -0.75, '#6d6964'], [-2.15, 0.3, 0.85, -0.25, '#0a0909'], [-0.4, -0.6, -0.45, -0.95, '#fbfbfb'], [-2.9, -2.9, -2.05, -4.0, '#6f645a'], [-2.4, -2.85, -2.3, -3.5, '#f4f1ed'], [-1.7, -2.85, -2.65, -3.1, '#332d29'], [-1.9, -4.1, -3.85, -4.45, '#e3ddd6']]) flame(...f);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// The lip plate: a sheet of silver bent round the tube on a radius of its own, the hole cut through it, the riser under it.
// Every point is (x, φ): along the tube, and round the plate's own bend from the front.
function lipPlate() {
  const L = S.lip, r = 10.1, zc = 8.9 - r, h = L.hole, hf = Math.asin(h.u / r) / RAD, hw = h.hu / r / RAD;
  // its edge: the far side as the front photograph shows it; the player's side carried on round to where the side photograph ends it
  const EDGE = [[-19.85, -8], [-19.95, -22], [-19.95, -36], [-19.5, -50], [-18.7, -62], [-17.2, -73], [-15.0, -83], [-12.0, -91], [-8.4, -96.5], [-4.2, -99.5], [0.6, -100], [5.0, -99.5], [8.9, -96.5], [12.3, -91], [15.2, -83], [17.6, -73], [19.4, -62], [20.5, -50], [21.0, -36], [21.25, -20], [21.1, -5], [20.4, 5], [19.3, 21.5], [17.3, 40.4], [14.3, 56], [10.25, 69], [5.4, 78], [0, 80.5], [-5.5, 75], [-10.25, 63.5], [-13.9, 50], [-16.6, 34.6], [-18.6, 16.4], [-19.6, 3]];
  const NT = 160, NR = 34, thick = 0.8, over = 0.9, fall = u => -over * Math.pow(Math.max(0, (u - 0.84) / 0.16), 2), ol = new THREE.CatmullRomCurve3(EDGE.map(([x, f]) => V3(x, f * r * RAD, 0)), true, 'centripetal').getSpacedPoints(720).slice(0, 720);
  const ang = ol.map(q => Math.atan2(q.y - h.u, q.x - h.x));
  const outline = t => { // the edge in the direction t from the hole's middle
    let best = 0, d = 9; for (let i = 0; i < 720; i++) { let e = Math.abs(ang[i] - t); if (e > Math.PI) e = 2 * Math.PI - e; if (e < d) { d = e; best = i; } } return [ol[best].x, ol[best].y / r / RAD]; };
  const se = (v, n) => Math.sign(v) * Math.pow(Math.abs(v), 2 / n), hole = t => [h.x + h.hx * se(Math.cos(t), 2.35), hf + hw * se(Math.sin(t), 2.35)];
  const sag = x => x * x / 620, P3 = (x, f, dr = 0) => V3(x, (r + dr) * Math.sin(f * RAD), zc - sag(x) + (r + dr) * Math.cos(f * RAD)), nAt = (x, f) => V3(2 * x / 620 * Math.cos(f * RAD), Math.sin(f * RAD), Math.cos(f * RAD)).normalize();
  const O = [], H = []; for (let j = 0; j <= NT; j++) { const t = (j / NT * 2 - 1) * Math.PI; O.push(outline(t)); H.push(hole(t)); } O[NT] = O[0]; H[NT] = H[0];
  for (let k = 0; k < 2; k++) for (let j = 0; j < NT; j++) { const a = O[(j - 1 + NT) % NT], b = O[(j + 1) % NT]; O[j] = [(a[0] + 2 * O[j][0] + b[0]) / 4, (a[1] + 2 * O[j][1] + b[1]) / 4]; } O[NT] = O[0];
  const grid = (cols, fn, weld) => { const pos = [], idx = []; for (let j = 0; j <= NT; j++) for (let k = 0; k < cols; k++) { const q = fn(j, k); pos.push(q.x, q.y, q.z); } for (let j = 0; j < NT; j++) for (let k = 0; k < cols - 1; k++) { const a = j * cols + k, b = a + 1, c = a + cols, d = c + 1; idx.push(a, c, b, b, c, d); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const n = g.attributes.normal, v = V3(), w = V3(); if (weld !== false) for (let k = 0; k < cols; k++) { const i1 = NT * cols + k; v.fromBufferAttribute(n, k).add(w.fromBufferAttribute(n, i1)).normalize(); n.setXYZ(k, v.x, v.y, v.z); n.setXYZ(i1, v.x, v.y, v.z); } return withUV(g); };
  const ease = u => 0.12 * u * u * (3 - 2 * u) + 0.88 * u, at = (j, u) => [H[j][0] + (O[j][0] - H[j][0]) * ease(u), H[j][1] + (O[j][1] - H[j][1]) * ease(u)];
  const out = (g, want) => { const n = V3().fromBufferAttribute(g.attributes.normal, want.i); if (n.dot(want.n) < 0) { const ix = g.index.array, no = g.attributes.normal; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } for (let i = 0; i < no.count; i++) no.setXYZ(i, -no.getX(i), -no.getY(i), -no.getZ(i)); } return g; };
  // the top: from a blowing edge rounded a little over the hole, out to a rolled rim
  const roll = u => -0.12 * Math.pow(Math.max(0, 1 - u / 0.06), 2);
  const top = grid(NR + 1, (j, k) => { const u = k / NR, q = at(j, u); return P3(q[0], q[1], roll(u) + fall(u)); });
  const bot = grid(NR + 1, (j, k) => { const q = at(j, k / NR); return P3(q[0], q[1], -thick + fall(k / NR)); });
  const rim = grid(7, (j, k) => { const a = k / 6 * Math.PI, o = O[j], o2 = O[(j + 1) % NT], tx = o2[0] - o[0], tf = (o2[1] - o[1]) * r * RAD, l = Math.hypot(tx, tf) || 1, nx = tf / l, nf = -tx / l, m = P3(o[0], o[1], -over - thick * (1 - Math.cos(a)) / 2), e = Math.sin(a) * thick * 0.5; return m.addScaledVector(AX, nx * e).addScaledVector(V3(0, Math.cos(o[1] * RAD), -Math.sin(o[1] * RAD)), nf * e); });
  // the riser: its wall inside the hole, lit near the top and black below; its outside, from the plate down to the tube
  const depth = q => { const y = r * Math.sin(q[1] * RAD) * 0.97; return Math.sqrt(Math.max(0.2, 6.08 * 6.08 - y * y)); };
  const wallTop = grid(4, (j, k) => { const q = H[j], a = P3(q[0], q[1], roll(0)); return V3(a.x, a.y, a.z - 1.15 * k / 3); });
  const wallLow = grid(7, (j, k) => { const q = H[j], a = P3(q[0], q[1], roll(0)), z0 = a.z - 1.15; return V3(a.x * (1 + 0.02 * k / 6), a.y, z0 + (depth(q) - z0) * k / 6); });
  { const p = wallLow.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const k = (i % 7) / 6, far = smooth(-0.6, 0.9, (p.getY(i) - h.u) / h.hu), v = 0.03 + (0.5 - 0.34 * far) * (1 - smooth(0.05, 0.95, k)); col.push(v, v * 0.93, v * 0.84); } wallLow.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); }
  const outer = grid(5, (j, k) => { const q = [h.x + (H[j][0] - h.x) * 1.22, hf + (H[j][1] - hf) * 1.22], a = P3(q[0], q[1], -thick * 0.7), z1 = Math.sqrt(Math.max(0, 35.2 - a.y * a.y)); return V3(a.x, a.y, a.z + (z1 - a.z) * k / 4); });
  const floor = grid(34, (j, k) => { const q = H[j], f = k / 33 * 1.03, y = h.u + (r * Math.sin(q[1] * RAD) - h.u) * f; return V3(h.x + (q[0] - h.x) * f, y, Math.sqrt(Math.max(0.2, 6.12 * 6.12 - y * y))); });
  { const p = floor.attributes.position, col = [], uv = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i) - h.x, y = p.getY(i) - h.u, ed = Math.hypot(x / h.hx, y / h.hu), v = 0.92 * (1 - 0.8 * smooth(0.72, 1.02, ed)) * (1 - 0.28 * smooth(1, 4.5, y)); col.push(v, v, v); uv.push(0.5 + x / 14, 0.5 + y / 11.5); } floor.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); floor.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); }
  const mid = (j, c) => j * (NR + 1) + c;
  out(top, { i: mid(NT >> 2, NR >> 1), n: nAt(0, -50) }); out(bot, { i: mid(NT >> 2, NR >> 1), n: nAt(0, -50).negate() });
  { const i = (NT >> 2) * 7 + 3, q = O[NT >> 2]; out(rim, { i, n: V3(0, Math.cos(q[1] * RAD), -Math.sin(q[1] * RAD)).negate() }); }
  { const i = (NT >> 2) * 4 + 1; out(wallTop, { i, n: V3(0, 1, 0) }); out(outer, { i: (NT >> 2) * 5 + 2, n: V3(0, -1, 0) }); }
  return { top, bot, rim, wallTop, wallLow, outer, floor };
}

/* ------------------------------------------------------------------ *
 *  The piccolo
 * ------------------------------------------------------------------ */
function buildPiccolo() {
  const root = new THREE.Group(); root.name = 'piccolo';
  const grain = grainTexture();
  const M = {
    silver: new THREE.MeshPhysicalMaterial({ color: 0xecebe8, metalness: 1, roughness: 0.045, vertexColors: true }),
    rod: new THREE.MeshPhysicalMaterial({ color: 0xecebe8, metalness: 1, roughness: 0.05, vertexColors: true }),      // rods, posts, strips: too slim to mirror the keys (it broke into dashes)
    satin: new THREE.MeshPhysicalMaterial({ color: 0xdedfe1, metalness: 1, roughness: 0.2 }),
    wood: new THREE.MeshPhysicalMaterial({ color: 0x3f2d28, vertexColors: true, metalness: 0, roughness: 0.56, map: grain, bumpMap: grain, bumpScale: 1.6, clearcoat: 0.3, clearcoatRoughness: 0.2, envMapIntensity: 1.25 }),
    pad: new THREE.MeshStandardMaterial({ color: 0xc9ba74, roughness: 0.65, metalness: 0, envMapIntensity: 0.62 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x060505, roughness: 0.95, metalness: 0, envMapIntensity: 0.14, side: THREE.DoubleSide }),
    rim: new THREE.MeshBasicMaterial({ color: 0x120d0c, side: THREE.DoubleSide }),
    riser: new THREE.MeshPhysicalMaterial({ color: 0xdedfe1, metalness: 1, roughness: 0.28, side: THREE.DoubleSide }),
    bore: new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, side: THREE.DoubleSide }),
    down: new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, side: THREE.DoubleSide, map: typeof document !== 'undefined' ? holeTexture() : null }),
    cork: new THREE.MeshStandardMaterial({ color: 0xb98f62, roughness: 0.95, metalness: 0, envMapIntensity: 0.75, vertexColors: true }),
    spring: new THREE.MeshStandardMaterial({ color: 0xb9bcc2, roughness: 0.3, metalness: 1, envMapIntensity: 1.2 }),
  };
  M.silver.name = 'silver';
  // Two joints, so it can be taken apart: the head joint, and the body with everything on it.
  const JOINTS = ['head', 'body'], joints = {}, statics = {};
  for (const j of JOINTS) { joints[j] = new THREE.Group(); joints[j].name = 'joint:' + j; root.add(joints[j]); statics[j] = {}; for (const k of Object.keys(M)) statics[j][k] = []; }
  const addTo = (j, mat, ...gs) => { for (const g of gs) { withUV(g); if ((mat === 'silver' || mat === 'rod') && !g.userData.plain) contactShade(g); statics[j][mat].push(g); } };
  const plain = g => { g.userData.plain = true; return g; };
  const dense = (pr, step) => { const out = [pr[0]]; for (let i = 1; i < pr.length; i++) { const [x0, r0] = pr[i - 1], [x1, r1] = pr[i], n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / step)); for (let k = 1; k <= n; k++) out.push([x0 + (x1 - x0) * k / n, r0 + (r1 - r0) * k / n]); } return out; };

  // ---- the head joint: crown, tube, the shoulder and the socket that goes over the body's tenon ----
  const shadeHead = g => {                                // (shaded only under the lip plate's overhang)
    const p = g.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), th = Math.atan2(p.getY(i), p.getZ(i)) / RAD, inX = smooth(-22.5, -18, x) * smooth(23.5, 19, x), side = smooth(-138, -112, th) * smooth(-30, -60, th) + smooth(118, 92, th) * smooth(35, 60, th); col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 1 - 0.72 * inX * side; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return plain(g);
  };
  const HP = S.head.map(([x, r]) => [x, r]), a0 = HP.findIndex(p => p[0] >= -45.45), a1 = HP.findIndex(p => p[0] >= -43.65);
  addTo('head', 'silver', plain(X(lathe(smoothProfile(HP.slice(0, a0), 26).concat([[-45.4, 6.0]]), { segs: 88, crease: 35 }))));
  { // its one bead: a rounded roll, fine knurling round its middle, a smooth edge either side
    const N = 92, g0 = X(lathe([[-45.42, 5.8], [-45.36, 6.05], [-45.16, 6.32], [-44.95, 6.44], [-44.6, 6.62], [-44.25, 6.74], [-43.95, 6.8], [-43.85, 6.6]], { segs: N * 2, crease: 20 })), p = g0.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (x < -45.1 || x > -43.9) continue; if (Math.round(Math.atan2(y, z) / (Math.PI / N) + (x + 45) * 0.9) & 1) { p.setY(i, y * 0.982); p.setZ(i, z * 0.982); } }
    const g = g0.toNonIndexed(); g.computeVertexNormals(); addTo('head', 'silver', plain(g));
  }
  addTo('head', 'silver', plain(X(lathe([[-43.95, 6.4], [-43.92, 6.76], [-43.75, 6.86], [-43.5, 6.88], [-43.25, 6.8], [-43.07, 6.58], [-42.98, 6.25], [-42.98, 5.9]], { segs: 96, crease: 60 }))));
  const tubeProf = [[-43.1, 5.95], ...[-30, -15, 0, 15, 30].map(x => [x, 5.95]), [45.8, 5.95], [45.82, 6.1], [45.95, 6.17], ...S.head.filter(p => p[0] > 48 && p[0] < 53).map(p => [p[0], p[1]]), [53.2, 7.95], [69.6, 7.95], [69.95, 7.9], [70.12, 7.7], [70.12, 7.12], [52.5, 7.12], [52.4, 5.5]];
  addTo('head', 'silver', shadeHead(X(lathe(dense(tubeProf, 1.2), { segs: 112, crease: 28 }))));
  addTo('head', 'dark', (() => { const g = new THREE.CircleGeometry(7.1, 40); g.rotateY(Math.PI / 2); g.translate(52.7, 0, 0); return withUV(g); })());
  const lp = lipPlate();
  addTo('head', 'silver', plain(lp.top), plain(lp.bot), plain(lp.rim), plain(lp.outer));
  addTo('head', 'riser', lp.wallTop); addTo('head', 'bore', lp.wallLow); addTo('head', 'down', lp.floor);

  // ---- the body: its tenon, the ring at the top, the wood, the ring at the foot ----
  const T0 = S.tenon;
  addTo('body', 'satin', X(lathe([[T0[0][0], 5.55], [T0[0][0], T0[0][2] - 0.2], [T0[0][0] + 0.2, T0[0][2]], [T0[0][1], T0[0][2]], [T0[0][1], 6.2]], { segs: 72, crease: 40 })), X(lathe([[T0[2][0], 6.3], [T0[2][0], T0[2][2] - 0.15], [T0[2][0] + 0.15, T0[2][2]], [70.4, T0[2][2]]], { segs: 72, crease: 40 })));
  { // cork, with its dark pores
    const ck = [[T0[1][0], 6.3], [T0[1][0], 6.75]]; for (let x = T0[1][0] + 0.7; x < T0[1][1] - 0.6; x += 0.14) ck.push([x, 6.98]); ck.push([T0[1][1], 6.8], [T0[1][1], 6.3]);
    const g = X(lathe(ck, { segs: 150, crease: 40 })), p = g.attributes.position, col = new Float32Array(p.count * 3), sp = []; let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 260; i++) sp.push([T0[1][0] + rnd() * (T0[1][1] - T0[1][0]), rnd() * Math.PI * 2 - Math.PI, 0.12 + rnd() * rnd() * 0.42, rnd() < 0.72 ? -0.5 : 0.16]);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), a = Math.atan2(p.getZ(i), p.getY(i)); let k = 0.96; for (const [sx, sa, sr, v] of sp) { let da = Math.abs(a - sa); if (da > Math.PI) da = 2 * Math.PI - da; const d = Math.hypot((x - sx) * 0.7, da * 6.9) / sr; if (d < 1) k += v * (1 - d * d); } k = clamp(k, 0.4, 1.15); col[i * 3] = k; col[i * 3 + 1] = k * 0.97; col[i * 3 + 2] = k * 0.92; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); addTo('body', 'cork', g);
  }
  addTo('body', 'dark', (() => { const g = new THREE.CircleGeometry(5.6, 40); g.rotateY(-Math.PI / 2); g.translate(T0[0][0] + 0.6, 0, 0); return withUV(g); })());
  addTo('body', 'silver', plain(X(lathe([[70.18, 6.9], [70.18, 8.1], [70.3, 8.3], [70.55, 8.42], [71.6, 8.48], [72.6, 8.62], [73.6, 8.78], [73.95, 8.86], [74.15, 8.82], [74.3, 8.7], [74.3, 7.5]], { segs: 104, crease: 40 }))));
  const [w0, w1] = S.wood, woodProf = [[w0, 7], [w0, RB(w0 + 0.01)], ...S.body.filter(p => p[0] > w0 + 0.1 && p[0] < w1 - 0.1).map(p => [p[0], p[1]]), [w1, RB(w1)], [w1, 6]];
  const wood = X(lathe(dense(woodProf, 0.5), { segs: 224, crease: 40 }));
  // under every cup, its scoop: a dark ring in the wood's own light; a strip under each rod
  {
    const p = wood.attributes.position, col = new Float32Array(p.count * 3), P = V3(), d = V3();
    const cups = S.cups.map(c => ({ c, n: nrm(c.th), seat: rad(c.x, c.th, RB(c.x)) })), T = S.touches;
    const lines = [['main', -66, 11], ['trill', -92, 10], ['thumb', -118, 9]].map(([id, th, w]) => ({ r: ROD[id], th, w }));
    for (let i = 0; i < p.count; i++) {
      P.fromBufferAttribute(p, i); let k = 1; const thP = Math.atan2(P.y, P.z) / RAD, R = Math.hypot(P.y, P.z);
      if (R > 6.9) {
        for (const q of cups) { if (Math.abs(P.x - q.c.x) > q.c.r + 6 || Math.abs(((thP - q.c.th) + 540) % 360 - 180) > 75) continue; d.subVectors(P, q.seat); const al = d.dot(q.n), pr = Math.sqrt(Math.max(0, d.lengthSq() - al * al)); k *= 1 - 0.72 * smooth(q.c.r + 0.55, q.c.r - 1.5, pr) - 0.08 * smooth(q.c.r + 2.4, q.c.r + 0.55, pr); }
        for (const q of lines) if (P.x > q.r.x0 - 3 && P.x < q.r.x1 + 3) k *= 1 - 0.55 * smooth(q.w + 10, q.w - 2, Math.abs(((thP - q.th) + 540) % 360 - 180));
        if (P.x > T.T.x0 - 5 && P.x < T.T.x1 + 3) k *= 1 - 0.55 * smooth(44, 24, Math.abs(((thP + 153) + 540) % 360 - 180)) * smooth(T.T.x0 - 5, T.T.x0, P.x) * smooth(T.T.x1 + 3, T.T.x1 - 1, P.x);
        k *= 1 - 0.5 * smooth(3.2, 1.4, Math.abs(P.x - 172.95)) * smooth(-95, -60, thP) * smooth(100, 70, thP);
        k *= 1 - 0.5 * smooth(26, 16, Math.abs(thP)) * smooth(228, 232, P.x);
      }
      const lo = R > 6.9 ? smooth(3.5, -5.5, P.y) * smooth(-6, 1, P.z) : 0; if (R > 6.9 && P.z > 0) k *= 1 - 0.34 * smooth(-0.5, 1.6, P.y) * smooth(6.6, 4.4, P.y); col[i * 3] = k * (1 + 0.42 * lo); col[i * 3 + 1] = k * (1 + 0.1 * lo); col[i * 3 + 2] = k * (1 + 0.02 * lo);
    }
    wood.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  addTo('body', 'wood', wood);
  addTo('body', 'silver', plain(X(lathe([[257.0, 6.6], [257.0, 7.3], [257.12, 7.4], [258.3, 7.4], [258.42, 7.22], [258.58, 7.22], [258.7, 7.4], [259.7, 7.4], [259.82, 7.22], [259.98, 7.22], [260.1, 7.38], [260.6, 7.2], [261.0, 6.85], [261.28, 6.3], [261.4, 5.6], [261.3, 4.9], [261.0, 4.45], [260.4, 4.2]], { segs: 104, crease: 40 }))));
  addTo('body', 'dark', X(lathe([[244, 0], [244, 4.2], [260.45, 4.2]], { segs: 48 })));

  // ---- the gold mark: ours, where the photographed piccolo has its maker's ----
  if (typeof document !== 'undefined') {
    const w = 15.5, h = 11, x0 = 86.4, px = 48, cv = document.createElement('canvas'); cv.width = Math.round(w * px); cv.height = Math.round(h * px);
    const g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height); g.translate(cv.width / 2, cv.height / 2); g.scale(px, px); g.fillStyle = g.strokeStyle = '#fff'; g.textAlign = 'center';
    const word = (t, y, size, width, bold) => { g.font = (bold ? '700 ' : '') + size + 'px "Times New Roman", Georgia, serif'; const k = width / g.measureText(t).width; g.save(); g.translate(0, y); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); };
    word('EAGLE VIEW', -2.3, 3.1, 13.2, true); word('MUSIC', 0.65, 2.0, 6.6, false); g.lineWidth = 0.3; g.beginPath(); g.moveTo(-1.5, 2.3); g.lineTo(0, 3.6); g.lineTo(1.5, 2.3); g.moveTo(-0.8, 2.0); g.lineTo(0, 2.7); g.lineTo(0.8, 2.0); g.stroke();
    const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8;
    const pos = [], nor = [], uv = [], idx = [], NA = 48, NS = 22;
    for (let i = 0; i <= NS; i++) for (let j = 0; j <= NA; j++) { const x = x0 - h / 2 + h * i / NS, Rk = RB(x) + 0.04, a = (j / NA - 0.5) * w / Rk; pos.push(x, Rk * Math.sin(a), Rk * Math.cos(a)); nor.push(0, Math.sin(a), Math.cos(a)); uv.push(j / NA, 1 - i / NS); }
    for (let i = 0; i < NS; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ alphaMap: tex, transparent: true, roughness: 0.5, metalness: 0.1, color: new THREE.Color(0xd0a052).multiplyScalar(1.7), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide }));
    m.name = 'stamp'; m.renderOrder = 1; joints.body.add(m); M.stamp = m.material;
  }

  // ---- strips, rods, posts, springs ----
  addTo('body', 'rod', strip(76.8, 241.2, -73, 3.3, 1.0), strip(113.0, 164.0, -118, 3.5, 0.8), strip(230.9, 257.2, 0, 5.2, 0.8, false));
  for (const [x, th] of [[80.8, -73], [101.4, -73], [152, -73], [236.6, -73]]) { const n = nrm(th), q = screwHead(rad(x, th, RB(x) + 1.02), n, 1.0, x); addTo('body', 'rod', q[0]); addTo('body', 'dark', q[1]); }
  for (const [x, th] of [[129.8, -118], [148, -118], [241.6, 0], [251.2, 0]]) { const q = screwHead(rad(x, th, RB(x) + 0.7), nrm(th), 1.05, x); addTo('body', 'rod', q[0]); addTo('body', 'dark', q[1]); }
  // (each rod's tubes stop short of its posts, so every ball stands clear)
  for (const r of S.rods) { const P = S.posts.filter(p => p[0] === r.id).map(p => p[1]); if (!P.length) { addTo('body', 'rod', cylX(r.x0, r.x1, r.u, r.z, r.r, 28)); continue; } for (let i = 1; i < P.length; i++) addTo('body', 'rod', cylX(P[i - 1] + 1.75, P[i] - 1.75, r.u, r.z, r.r, 28)); addTo('body', 'satin', cylX(P[0], P[P.length - 1], r.u, r.z, r.r * 0.6, 16)); }
  const BASE = { main: -66, trill: -90, thumb: -117, foot: 0 };
  for (const [id, x, r] of S.posts) {
    const b = ROD[id].p(x); addTo('body', 'rod', ...post(rad(x, BASE[id], RB(x) + (id === 'thumb' || id === 'foot' ? 0.72 : 1.02)), b, r + 0.36));
  }
  for (const [id, x, dir] of [['main', 95.3, -1], ['main', 234.4, 1], ['trill', 85.5, -1], ['trill', 227.8, 1], ['thumb', 118.0, -1], ['thumb', 159.1, 1], ['foot', 234.4, -1], ['foot', 254.5, 1]]) {   // the pivot screws' slotted ends
    const r = S.posts.find(q => q[0] === id && q[1] === x)[2], c = ROD[id].p(x + dir * (r - 0.12)), n = AX.clone().multiplyScalar(dir), q = screwHead(c.addScaledVector(n, 0.2), n, 0.72, 0.5); addTo('body', 'rod', q[0]); addTo('body', 'dark', q[1]);
  }
  addTo('body', 'rod', ...S.collars.filter(c => c[0] === 'main').map(([id, x, tip]) => collarGeo(id, x, Math.abs(tip - ROD[id].u), 1.0)));
  // the inner steels and the little bridges with their adjusting screws, between the main rod and the wood
  for (const [x0, x1] of [[117.9, 177.1], [177.1, 234.4]]) addTo('body', 'rod', cylX(x0, x1, -12.35, 2.5, 0.72, 14));
  for (const x of [117.9, 177.1, 234.4]) addTo('body', 'rod', ball(V3(x, -12.35, 2.5), 1.25, 20), cylX(x - 0.9, x + 0.9, -12.0, 3.3, 1.0, 16));
  for (const [x, w] of [[139.6, 2.2], [151.4, 2.2], [164, 1.6], [181.6, 1.6], [188.2, 2.0], [201.9, 2.2], [214.4, 2.4]]) {
    const Pl = [V3(x, -14.8, 4.5), V3(x, -13.6, 4.4), V3(x, -12.4, 3.6), V3(x, -11.2, 2.7)]; addTo('body', 'rod', paint(ribbon(spline(Pl, 10), Array(11).fill(w / 2 + 0.2), Array(11).fill(0.72), Array(11).fill(V3(0, 0.45, 0.89)), 14, 0.1), () => [0.74, 0.7, 0.65]));
  }
  { const warm = k => () => [0.4 * k, 0.345 * k, 0.285 * k], V = (x, u, z) => V3(x, u, z);
    for (const [x0, x1, u, z, r, k] of [[119.6, 175.6, -9.75, 1.3, 0.85, 1.25], [119.6, 160, -11.1, -0.9, 0.75, 0.95], [160.5, 176, -11.2, 0.0, 0.7, 1.25], [178.6, 233, -10.2, 0.9, 0.6, 1.5]]) addTo('body', 'rod', paint(cylX(x0, x1, u, z, r, 14), warm(k)));
    for (const [x, u, z, r, w, k] of [[122.5, -9.75, 1.3, 0.95, 0.9, 1.2], [129.4, -10.95, -0.4, 0.85, 0.7, 1], [137.6, -9.75, 1.3, 0.95, 1.2, 1.2], [147.9, -9.75, 1.3, 0.9, 0.8, 1], [153.8, -10.95, -0.4, 0.9, 1.3, 1.1], [163.6, -9.75, 1.3, 0.95, 1.1, 1.3], [170.4, -11.1, 0.4, 0.85, 0.8, 1], [187.5, -10.2, 0.9, 0.85, 1.0, 1.3], [226.8, -10.2, 0.9, 0.95, 1.6, 1.3]]) addTo('body', 'rod', paint(cylX(x - w / 2, x + w / 2, u, z, r + 0.32, 20), warm(k * 1.2)));
    for (const [x, w, k] of [[120.4, 0.55, 1.2], [131.0, 0.5, 1], [141.6, 0.8, 1.3], [155.6, 0.5, 1], [167.4, 0.7, 1.2], [203.4, 0.8, 1.5], [226.8, 1.3, 1.4]]) { const Pb = spline([V(x, -13.5, 3.4), V(x, -11.6, 2.4), V(x, -9.6, 0.9), V(x, -8.3, -0.6)], 10); addTo('body', 'rod', paint(ribbon(Pb, Pb.map(() => w), Pb.map(() => 0.4), Pb.map(() => V(0, 0.5, 0.86)), 12, 0.1), warm(k))); }
  }
  // (needle springs were tried: at the page's size they read as stray lines, so they are left out)

  // ---- the moving parts ----
  const parts = {};
  const mkPart = (id, rod, o = {}) => {
    const piv = ROD[rod].p(o.xMid || 0); const g = new THREE.Group(); g.name = id; g.position.copy(piv); joints.body.add(g);
    const mat = M.silver.clone(); mat.name = 'key:' + id; mat.clearcoat = 0.001; mat.roughness = 0.055; mat.color.set(0xecebe8); mat.vertexColors = true;
    return parts[id] = { id, group: g, pivot: piv, sign: 1, angle: (o.angle || 6.5) * RAD, mat, meshes: [], x: 0, v: 0, to: 0, paint: 0, paintTo: 0, colTo: new THREE.Color(0xf0f0f1), out: o.out || null, anchor: o.anchor || null, xMid: o.xMid, joint: joints.body, axis: null, rot: 0, rest: 0 };
  };
  const partAdd = (p, matKey, ...gs) => { for (const g0 of gs) { const g = withUV(g0); if (matKey === 'key') contactShade(g); g.translate(-p.pivot.x, -p.pivot.y, -p.pivot.z); const m = new THREE.Mesh(g, matKey === 'key' ? p.mat : M[matKey]); m.name = p.id + ':' + matKey; p.group.add(m); p.meshes.push(m); } };
  const chooseSign = (p, probe, want) => { const v = probe.clone().sub(p.pivot), a = v.clone().applyAxisAngle(AX, 0.01).sub(v); p.sign = a.dot(want) >= 0 ? 1 : -1; };

  // An arm: from its collar on the rod, over (or round) to the cup, opening to the cup's own width with its top level
  // with the cup's. via: extra points [u, z] on the way
  const armGeo = (c, ax, seat, n, topH, via, o = {}) => {
    const t = tan(c.th), rp = ROD[o.rod || c.rod].p(ax), ctr = seat.clone().addScaledVector(n, topH), sg = rp.clone().sub(ctr).dot(t) >= 0 ? 1 : -1, r = c.r, h = 0.5;
    const Q = (d, drop) => ctr.clone().addScaledVector(t, sg * d).addScaledVector(n, -h - drop);
    const pts = via.map(([u, z]) => V3(ax, u, z)).concat([Q(r + (o.reach || 2.6), o.dip == null ? 0.32 : o.dip), Q(r + 0.9, 0.04), Q(r * 0.86, -0.02), Q(r * 0.3, -0.03), Q(-r * 0.4, -0.03), Q(-r * 0.7, -0.03), Q(-r * 0.86, -0.03), Q(-r * 0.92, -0.03)]);      // (closer and closer together, or the far edge came out in corners)
    const N = 170, P = spline(pts, N), hw = [], ht = [], Ns = [], ridge = [], neck = o.neck || 0.86, f0 = 55 * RAD, d0 = r * Math.cos(f0), d1 = r + (o.flare || 4.3), k0 = Math.min(0.6 * r, 0.52 * (d1 - d0)), c2 = Math.min(0.52, k0 / (d1 - d0));
    const BZ = [[d0, r * Math.sin(f0)], [d0 + Math.sin(f0) * k0, Math.sin(f0) * r - Math.cos(f0) * k0], [d1 - (d1 - d0) * c2, neck + 0.75 * Math.min(1, (d1 - d0) / 6)], [d1, neck]], TB = Array.from({ length: 41 }, (_, i) => { const t = i / 40, a = 1 - t, w = [a * a * a, 3 * a * a * t, 3 * a * t * t, t * t * t]; return [0, 1].map(j => w.reduce((q, v, m) => q + v * BZ[m][j], 0)); });
    const flare = d => { for (let i = 1; i < 41; i++) if (d <= TB[i][0]) { const a = TB[i - 1], b = TB[i]; return a[1] + (b[1] - a[1]) * (d - a[0]) / ((b[0] - a[0]) || 1); } return neck; };
    const up0 = o.up || nrm(c.th);
    for (let i = 0; i <= N; i++) {
      const q = P[i], d = q.clone().sub(ctr).dot(t) * sg;
      q.x = ax + (c.x - ax) * smooth(r + 5, r * 0.8, d);
      const chord = Math.sqrt(Math.max(0.01, r * r - d * d));
      hw.push(d < d0 ? Math.max(0.1, chord - 0.03 - 0.34 * smooth(d0, d0 * 0.35, d)) : d > d1 ? neck : flare(d)); ht.push(h * (d > r ? 1 + 0.35 * smooth(r, r + 3, d) : 1));
      ridge.push(smooth(r + (o.flat || 1.6), r + (o.flat || 1.6) + 3.0, d));
      Ns.push(up0.clone());
    }
    { const TT = i => P[Math.min(N, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize(), up1 = V3().crossVectors(AX, TT(N)).dot(up0) < 0 ? -1 : 1; for (let i = 0; i <= N; i++) { const nn = V3().crossVectors(AX, TT(i)); if (nn.lengthSq() > 0.04) Ns[i] = nn.normalize().multiplyScalar(up1); } }
    return ridged(P, hw, ht, Ns, ridge);
  };
  const tearPlate = (c, ax, seat, n, topH, d1, neck) => {
    const t = tan(c.th), ctr = seat.clone().addScaledVector(n, topH), sg = ROD[c.rod].p(ax).sub(ctr).dot(t) >= 0 ? 1 : -1, r = c.r, f0 = 52 * RAD, d0 = r * Math.cos(f0), o = ax - c.x, pts = [];
    for (let i = 0; i <= 30; i++) { const a = f0 + (2 * Math.PI - 2 * f0) * i / 30; pts.push([r * Math.sin(a), r * Math.cos(a)]); }
    const flare = side => { const S0 = [side * r * Math.sin(f0), d0], k = 0.45 * (d1 - d0), A = [S0[0] - side * Math.cos(f0) * k, S0[1] + Math.sin(f0) * k], E = [o + side * neck, d1], B = [E[0], d1 - 0.5 * (d1 - d0)]; return Array.from({ length: 9 }, (_, i) => { const q = (i + 1) / 9, p = 1 - q, w = [p * p * p, 3 * p * p * q, 3 * p * q * q, q * q * q]; return [0, 1].map(j => w[0] * S0[j] + w[1] * A[j] + w[2] * B[j] + w[3] * E[j]); }); };
    const at = (a, b, h) => ctr.clone().addScaledVector(AX, a).addScaledVector(t, sg * b).addScaledVector(n, h - 0.36);
    return { geo: plateGeo([...pts, ...flare(-1), ...flare(1).reverse()], [0, 0], at, { thick: 0.8, dome: 0, edge: 0.05, NT: 200, NR: 16 }), at: (b, h) => at(o, b, h) };
  };
  const strap = (P0, hw, ht, away) => { const P = spline(P0, 60); return ridged(P, P.map(() => hw), P.map(() => ht), outward(P, q => q.clone().sub(away).setX(0)), P.map((_, i) => 0.85 * (1 - smooth(34, 52, i)))); };
  const FRONT = [[-17.75, 4.2], [-17.5, 5.7], [-16.5, 6.95], [-15.0, 7.75], [-13.1, 8.3]];
  for (const c of S.cups) {
    const back = Math.abs(c.th) > 90, eb = c.id === 'EbP', n = nrm(c.th), wall = eb ? 1.35 : back ? 1.7 : 2.0, topR = RB(c.x) + (eb ? 1.6 : c.rest === 'closed' ? 2.25 : back ? 2.7 : TOP), topH = CUPTOP(wall), seat = rad(c.x, c.th, topR - topH);
    const p = mkPart(c.id, c.rod, { xMid: c.x, out: n.clone(), angle: eb ? 9 : c.rod === 'trill' ? 7.5 : c.id === 'GsP' ? 7 : c.id === 'Th' ? 8 : c.id === 'G2' ? 5.6 : 6.6 });
    p.cup = c; p.size = c.r; p.anchor = seat.clone().addScaledVector(n, topH); p.shut0 = c.rest === 'closed';
    const face = back ? satin(c.x, c.u, c.r, 1.02, 0.62) : c.id === 'EbP' ? (x, y) => 0.95 - 0.55 * smooth(c.u - c.r * 0.7, c.u + c.r * 0.6, y) : satin(c.x, c.u, c.r, c.id[0] === 'G' ? 0.46 : 0.58, c.id[0] === 'G' ? 0.94 : 1.04);
    partAdd(p, 'key', paint(place(cupGeo(c.r, wall), seat.clone(), n), face)); partAdd(p, 'pad', place(padGeo(c.r, p.shut0), seat.clone(), n));
    addTo('body', 'rim', place(rimGeo(c.r), seat.clone(), n)); addTo('body', 'dark', place(holeGeo(c.r), seat.clone(), n));
    const a = S.arms.find(q => q.cup === c.id);
    if (a) {
      const ridge = Math.abs(a.tip - ROD[c.rod].u), via = c.id === 'G2' ? [[-20.9, 1.0], [-20.7, 2.4], [-19.9, 4.6], [-18.2, 6.7], [-16.0, 7.9], [-13.6, 8.5]] : FRONT;
      partAdd(p, 'key', paint(armGeo(c, a.x, seat, n, topH, via), face), collarGeo(c.rod, a.x, ridge));
      if (c.rod === 'main') partAdd(p, 'key', hinge('main', a.x - 2.0, a.x + 2.0));
      // the key's foot: it runs on under the rod and rests on the wood when the key is up
      if (['L1', 'Bb', 'A', 'G1', 'F', 'E', 'D'].includes(c.id)) { const F0 = [[-14.6, 3.0], [-13.0, 0.4], [-11.0, -1.8], [-8.7, -3.5]].map(([u, z]) => V3(a.x + (c.id === 'E' || c.id === 'D' ? 0.8 : 0), u, z)), Pf = spline(F0, 18); partAdd(p, 'key', paint(ribbon(Pf, Pf.map(() => 1.0), Pf.map(() => 0.42), Pf.map(() => V3(0, -0.62, -0.78)), 14, 0.1), () => [0.66, 0.63, 0.59])); }
    } else if (c.id === 'GsP') { const d1 = c.r + 2.7, tp = tearPlate(c, 168.5, seat, n, topH, d1, 1.05); partAdd(p, 'key', paint(tp.geo, face), strap([V3(168.5, -17.4, 3.6), V3(168.5, -16.2, 2.5), V3(168.5, -14.6, 2.2), tp.at(d1 + 0.4, 0.05), tp.at(d1 - 1.6, -0.25)], 1.0, 0.5, V3(0, -12, 8)), collarGeo('main', 168.5, 2.3), hinge('main', 166.6, 171.4)); }
    else if (c.rod === 'trill') partAdd(p, 'key', paint(armGeo(c, c.id === 'trDP' ? 106.2 : 96.6, seat, n, topH, [[-16.9, -2.9], [-16.2, -4.7], [-14.9, -6.1]], { reach: 1.6, dip: 0.18, neck: 0.88, flare: 2.5, flat: 0.8 }), face), collarGeo('trill', c.id === 'trDP' ? 106.2 : 96.6, 2.25, 1.0));
    else if (eb) { const d1 = c.r + 2.3, tp = tearPlate(c, 238.2, seat, n, topH, d1, 1.15); partAdd(p, 'key', paint(tp.geo, face), strap([V3(238.2, -0.6, 14.45), V3(238.2, 0.9, 14.5), V3(238.2, 2.3, 13.8), tp.at(d1 + 0.3, 0.1), tp.at(d1 - 1.7, -0.25)], 1.05, 0.5, V3(0, 0, 9)), place(lathe([[237.0, 0], [237.0, 2.45], [237.3, 2.6], [238.2, 2.95], [239.1, 2.6], [239.4, 2.45], [239.4, 0]], { segs: 36, crease: 24 }), V3(0, 0, 12), AX)); }
    chooseSign(p, seat, n);
  }
  // the discs the fingers press, each fixed to one cup; where it lies over a second, a cork between
  for (const d of S.discs) {
    const c = S.cup(d.on), p = parts[d.on], n = nrm(d.th), under = rad(d.x, d.th, RB(d.x) + 4.6 - DISC);
    const [lo, hi] = { L1: [0.52, 1.08], L2: [0.48, 1.08], L3: [0.27, 0.86], R1: [0.44, 1.06], R2: [0.37, 1.02], R3: [0.31, 0.97] }[d.id];
    partAdd(p, 'key', paint(place(discGeo(d.r), under.clone(), n), ((f, q) => (x, y, z) => { const e = q.set(x, y, z).sub(under), al = e.dot(n), pr = Math.sqrt(Math.max(0, e.lengthSq() - al * al)); return f(x, y) * (al > DISC - 0.08 && Math.abs(pr - d.r + 0.27) < 0.05 ? 0.5 : 1) * (d.id === 'L3' ? 1 - 0.8 * smooth(-0.62, -0.84, (y - d.u) / d.r) * smooth(0.62, 0.2, Math.abs(x - d.x) / d.r) : 1); })(satin(d.x, d.u, d.r, lo, hi), V3())));
    p.anchor = under.clone().addScaledVector(n, DISC); p.size = d.r; p.finger = d.id;
    const peg = (q, r, mat) => { const ct = rad(q.x, q.th, RB(q.x) + TOP - 0.15), mid = ct.clone().lerp(under, d.over ? 0.5 : 0); partAdd(p, mat, place(lathe([[-0.5, 0], [-0.5, r], [1.05, r], [1.05, 0]], { segs: 32, crease: 40 }), mid.addScaledVector(n, d.over ? -0.12 : 0), n)); };
    peg(c, d.over ? 1.9 : 3.1, 'key'); if (d.over) peg(S.cup(d.over), 1.7, 'cork');
  }
  // the two clamps that tie the split E's rod to the main one (they ride with the lower G key), the rod itself turning in them
  for (const k of S.clamps) { const Pc = spline([V3(k.x, -20.3, 0.4), V3(k.x, -21.05, 2.0), V3(k.x, -20.6, 4.0), V3(k.x, -19.0, 6.1), V3(k.x, -16.9, 7.25), V3(k.x, -14.6, 7.3), V3(k.x, -12.6, 6.2), V3(k.x, k.u1 < -11 ? -11.6 : -10.9, 4.2)], 60); addTo('body', 'rod', ridged(Pc, Pc.map(() => 1.12), Pc.map(() => 0.62), outward(Pc, q => V3(0, q.y + 15.8, q.z - 1.2)), Pc.map(() => 1), null, 0.58), collarGeo('split', k.x, 1.6, 1.05)); }
  for (const x of [167.4, 194.9]) addTo('body', 'silver', ball(ROD.split.p(x < 170 ? 166.4 : 195.7), 1.25, 20));

  // ---- the touches ----
  const T = S.touches;
  const touch = (id, rod, gs, anchor, out, angle, xMid) => { const p = mkPart(id, rod, { angle, out, anchor, xMid: xMid || anchor.x }); partAdd(p, 'key', ...gs); chooseSign(p, anchor, out.clone().negate()); p.touch = true; return p; };
  { // G sharp: the flat bar over the tube, the dished spoon beyond it
    const G = T.Gs, zAt = u => { const Z = G.z; for (let i = 1; i < Z.length; i++) if (u <= Z[i][0]) { const a = Z[i - 1], b = Z[i], q = (u - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * q; } return Z[Z.length - 1][1]; };
    const sm = u => { let q = 0; for (let k = -3; k <= 3; k++) q += zAt(u + k * 0.8); return q / 7; };
    // its two edges as photo A shows them (the shape file's outline), carried down the bar to the rod; the skin runs between them
    const OUT = [[174.02, -15.7], [174.0, -13.8], [174.04, -8], [174.16, 0], [174.24, 4], [174.22, 8], [173.85, 11.9], [173.05, 15.3], [171.55, 18.3], [169.2, 20.8], [166.15, 22.65], [163.3, 23.3], [160.9, 22.75], [159.15, 21.45], [158.3, 20.0], [158.1, 18.9]];
    const INN = [[171.88, -15.7], [171.9, -13.8], [171.84, -8], [171.66, -1], [171.4, 3], [170.9, 6.0], [169.9, 8.25], [168.1, 9.85], [165.2, 11.2], [162.45, 12.7], [160.4, 14.3], [159.0, 16.1], [158.3, 17.6], [158.1, 18.9]];
    const zz = ([x, u]) => (u < -15 ? 6.2 : u < -13 ? 7.1 : sm(u) - 0.05 - 0.05 * Math.max(0, 164 - x));
    const edge = L => { const c = q => new THREE.CatmullRomCurve3(q.map(w => V3(w[0], w[1], zz(w))), false, 'centripetal'); return c(L.slice(0, 5)).getSpacedPoints(50).slice(0, 50).concat(c(L).getSpacedPoints(900).filter(q => q.y > 4 || q.x < 171.4)); };
    const even = L => { const bar = L.slice(0, 50), sp = new THREE.CatmullRomCurve3(L.slice(50), false, 'centripetal'); return bar.concat(sp.getSpacedPoints(120)); };
    const Eo = even(edge(OUT)), Ei = even(edge(INN)), nE = Eo.length;
    const Pg = Eo.map((q, i) => q.clone().add(Ei[i]).multiplyScalar(0.5)), hwG = Eo.map((q, i) => Math.max(0.06, q.distanceTo(Ei[i]) / 2)), Bg = Eo.map((q, i) => i === nE - 1 ? Eo[i - 1].clone().sub(Ei[i - 1]).normalize() : q.clone().sub(Ei[i]).normalize());
    const lever = ridged(Pg, hwG, Pg.map((q, i) => 0.6 - 0.12 * smooth(60, 120, i)), Pg.map(() => V3(0, 0.12, 1)), Pg.map((q, i) => 0.95 * (1 - smooth(1.12, 1.9, hwG[i])) * (i < 80 ? 1 : 0)), hwG.map(w => 1.6 * Math.pow(clamp((w - 1.06) / 4.2, 0, 1.2), 1.15)), 0.44, Bg);
    touch('Gs', 'main', [lever, collarGeo('main', 172.95, 2.3, 1.05)], V3(165.6, 17.4, 8.6), V3(0, 0.25, 0.97).normalize(), 4.2);
  }
  { // the B flat side lever: a small pear standing on the rods
    const m = (x, u, h) => V3(x, u, 10.7 + 0.1 * (u + 12.6) - 0.03 * (x - 172.5) + h);
    const Wb = [[169.65, -16.6, 5.6, 0.95, 0.8, 0], [169.6, -17.3, 7.2, 0.95, 0.8, 0], [169.55, -16.9, 9.0, 1.0, 0.7, 0], [169.8, -15.6, 10.3, 1.15, 0.3, 0], [170.6, -14.4, 10.7, 1.7, 0.1, -0.4], [171.8, -13.3, 10.8, 2.6, 0, -0.95], [173.2, -12.5, 10.85, 2.95, 0, -1.15], [174.5, -12.05, 10.75, 2.65, 0, -0.95], [175.5, -11.8, 10.6, 1.85, 0, -0.5], [176.05, -11.7, 10.45, 0.95, 0, -0.14], [176.22, -11.68, 10.4, 0.15, 0, 0]];
    const [Pl, hwL, rdL, dsL] = along(Wb.map(q => V3(q[0], q[1], q[2])), [Wb.map(q => q[3]), Wb.map(q => q[4]), Wb.map(q => q[5])], 90);
    const pear = ridged(Pl, hwL, Pl.map(() => 0.5), outward(Pl, (q, i) => V3(0, -0.9 + 0.9 * smooth(20, 40, i), 0.3 + 0.7 * smooth(10, 34, i))), rdL.map(v => clamp(v, 0, 1)), dsL);
    touch('BbL', 'main', [pear, collarGeo('main', 169.7, 1.95, 1.0)], m(172.8, -12.7, 1.0), V3(0, -0.2, 0.98).normalize(), 6);
  }
  for (const id of ['trD', 'trDs']) { // the trill touches: bars that climb from the trill rod over the main rod
    const t = T[id], w = t.w / 2 + 0.5, x = t.x;
    // [u, z, half width]: the strap from the trill rod up between the rods and the wood, its bend, and the plate that widens toward the player
    const Wt = [[-15.4, -1.2, 0.9], [-13.6, 0.4, 0.9], [-13.05, 2.6, 0.9], [-12.95, 5.0, 0.9], [-13.0, 7.1, 0.88], [-13.6, 8.35, 0.86], [-14.5, 8.55, 1.1], [-15.6, 8.15, 1.34 * w / 1.85], [-17.0, 7.5, 1.58 * w / 1.85], [-18.2, 6.85, 1.76 * w / 1.85], [-19.1, 6.35, 1.85 * w / 1.85], [-19.65, 6.0, 1.8 * w / 1.85], [-19.95, 5.82, 1.55 * w / 1.85], [-20.08, 5.74, 1.1 * w / 1.85], [-20.12, 5.72, 0.3 * w / 1.85]];
    const [Pt, hwT] = along(Wt.map(q => V3(x, q[0], q[1])), [Wt.map(q => q[2])], 100), bar = ridged(Pt, hwT, Pt.map((q, i) => 0.44 + 0.5 * smooth(52, 68, i)), outward(Pt, (q, i) => V3(0, 1 - 1.35 * smooth(34, 56, i), 0.05 + 0.95 * smooth(30, 50, i))), Pt.map(() => 0), Pt.map((q, i) => -0.16 * smooth(56, 70, i))); paint(bar, (X0, y, z) => z < 5.4 || y > -13.4 ? 0.6 : 0.98 - 0.26 * smooth(-17.6, -19.7, y) - 0.42 * smooth(0.62, 0.8, Math.abs(X0 - x) / (w * (0.62 + 0.4 * smooth(-14.5, -19.3, y)))) - 0.4 * smooth(-19.05, -19.5, y) - 0.3 * smooth(-14.6, -13.6, y));
    const cork = place(lathe([[0, 0], [0, 0.85], [0.7, 0.85], [0.7, 0]], { segs: 24, crease: 40 }), V3(x - w * 0.36, -17.25, 6.2), V3(0, -0.5, 0.86)); paint(cork, () => [0.62, 0.42, 0.34]);
    const pt = touch(id, 'trill', [bar], V3(t.x, -17.0, 8.3), V3(0, -0.45, 0.9).normalize(), 6); partAdd(pt, 'cork', cork); partAdd(pt, 'rod', collarGeo('trill', t.x, 2.3, 1.25), hinge('trill', t.x - 3.6, t.x + 3.6));
  }
  { // E flat: the round plate on the player's side of its axle
    const E = T.Eb, n = nrm(-17), t = tan(-17), c0 = V3(0, -9.75, 8.9), k = Math.cos(17 * RAD), OL = E.outline.map(([x, u]) => [x, (u + 9.3) / k * 1.14]), m = (x, v, h) => V3(x, 0, 0).add(c0).addScaledVector(t, v).addScaledVector(n, h - 0.3 * Math.max(0, 1 - ((x - 247.2) / 6.2) ** 2 - (v / 5.1) ** 2));
    const plate = plateGeo(OL, [247.2, 0], m, { thick: 1.15, dome: 0, edge: 0.07, NT: 140, NR: 14 });
    const Pn = spline([V3(247.8, -0.4, 14.5), V3(247.8, -1.8, 14.3), V3(247.8, -3.1, 13.1), V3(247.8, -4.0, 11.8), m(247.8, 4.7, 0.0), m(247.8, 3.0, -0.35)], 40);
    paint(plate, satin(247.2, -9.3, 6.2, 0.7, 1.02));
    touch('Eb', 'foot', [plate, ridged(Pn, Pn.map((q, i) => 0.95 + 0.35 * smooth(20, 34, i)), Pn.map((q, i) => 0.55 - 0.15 * smooth(28, 40, i)), outward(Pn, q => V3(0, q.y * 0.6 - 0.6, 6)), Pn.map((q, i) => 0.9 * (1 - smooth(18, 30, i)))), place(lathe([[246.6, 0], [246.6, 2.45], [246.9, 2.6], [247.8, 2.95], [248.7, 2.6], [249.0, 2.45], [249.0, 0]], { segs: 36, crease: 24 }), V3(0, 0, 12), AX)], m(247.2, -0.4, 1.2), n.clone(), 8);
  }
  { // the thumb's keys, on the back. The B key is one piece with the thumb cup; the B flat key is a wing lying over the cup
    const B = T.T, n = nrm(B.th), t = tan(B.th), at = (R, x, v, h) => V3(x, 0, 0).addScaledVector(n, R + h).addScaledVector(t, v), pT = parts.Th, cT = S.cup('Th');
    const OL = Array.from({ length: 44 }, (_, i) => { const a = i / 44 * 2 * Math.PI, se = v => Math.sign(v) * Math.pow(Math.abs(v), 2 / 5.2); return [(B.x0 + B.x1) / 2 + (B.x1 - B.x0) / 2 * se(Math.cos(a)), (B.v0 + B.v1) / 2 + (B.v1 - B.v0) / 2 * se(Math.sin(a))]; });
    const m = (x, v, h) => at(B.R, x, v, h - 0.02 * v * v - 0.006 * (x - 134.7) * (x - 134.7));
    const plate = plateGeo(OL, [134.7, 0.2], m, { thick: 1.2, dome: 0, edge: 0.05, NT: 140, NR: 16 });
    const H = ROD.thumb, arm = xx => { const q = spline([V3(xx, H.u - 1.4, H.z - 0.6), V3(xx, H.u - 1.3, H.z - 2.3), at(B.R, xx, 5.6, -0.1), at(B.R, xx, 3.4, -0.35)], 16); return ribbon(q, q.map((_, i) => 1.15 + 0.7 * smooth(8, 16, i)), q.map(() => 0.6), q.map(() => nrm(-128)), 16, 0.2); };
    const top = rad(cT.x, cT.th, RB(cT.x) + 2.7), web = spline([top.clone().addScaledVector(AX, 3.6).addScaledVector(nrm(cT.th), -1.1), top.clone().addScaledVector(AX, 4.8).addScaledVector(nrm(cT.th), -0.5), at(B.R, B.x0 + 1.8, 0.6, -0.7), at(B.R, B.x0 + 4, 0.4, -0.7)], 16);
    const pB = mkPart('T', 'thumb', { xMid: 134.7, out: n.clone(), anchor: at(B.R, 134.7, 0.2, 0.7), angle: 8 }); pB.sign = pT.sign; pB.follow = 'Th';      // (one piece of metal with the thumb cup: it moves with it, but takes the colour only when the thumb is on it)
    paint(plate, (x, y, z) => { const v = V3(x, y, z).dot(t); return 1.06 - 0.44 * smooth(-4.5, 5.5, v + 0.18 * (134.7 - x)); });
    partAdd(pB, 'key', plate, arm(B.armX), arm(133.7), ribbon(web, web.map(() => 1.9), web.map(() => 0.45), web.map(() => n.clone()), 14, 0.1), collarGeo('thumb', B.armX, 1.9, 1.1), collarGeo('thumb', 133.7, 1.9, 1.0), hinge('thumb', 126.8, 156.8));
    const W = T.Tb, mW = (x, v, h) => at(W.R, x, v, h - 0.016 * (v - 3) * (v - 3));
    const mD = (x, v, h) => { const a = x - 121.7 + 0.42 * (v - 3.4), b = v - 3.0; return mW(x, v, h + 0.55 - 0.011 * a * a - 0.005 * b * b); }, blade = paint(plateGeo(W.outline, [121.9, 3.4], mD, { thick: 1.0, dome: 0, edge: 0.06, NT: 150, NR: 16 }), (x, y, z) => { const v = V3(x, y, z).dot(t); return 1.06 - 0.5 * smooth(-3, 9.5, v + 0.55 * (x - 121)); });
    const Pq = spline([V3(W.armX, H.u - 1.3, H.z - 0.4), V3(W.armX, H.u - 1.9, H.z - 2.2), at(W.R, W.armX, 8.4, -0.75), at(W.R, W.armX - 0.5, 6.0, -0.45)], 24), stem = ridged(Pq, Pq.map((_, i) => 1.05 + 0.6 * smooth(10, 24, i)), Pq.map(() => 0.5), outward(Pq, () => nrm(-128)), Pq.map((_, i) => 0.7 * (1 - smooth(6, 18, i))));
    touch('Tb', 'thumb', [blade, stem, collarGeo('thumb', W.armX, 1.9, 1.1), hinge('thumb', 120.2, 126.4)], mW(121.0, 3.4, 1.0), n.clone(), 6);
  }

  // ---- merge the still parts by material, and each key's pieces ----
  const meshes = [];
  for (const [j, byMat] of Object.entries(statics)) for (const [k, list] of Object.entries(byMat)) { if (!list.length) continue; const m = new THREE.Mesh(merge(list), M[k]); m.name = j + ':' + k; joints[j].add(m); meshes.push(m); }
  for (const p of Object.values(parts)) {
    const byMat = new Map(); for (const m of p.meshes) { if (!byMat.has(m.material)) byMat.set(m.material, []); byMat.get(m.material).push(m); }
    const merged = []; for (const [mat, list] of byMat) { const g = merge(list.map(m => m.geometry)), mesh = new THREE.Mesh(g, mat); mesh.name = list[0].name; for (const m of list) p.group.remove(m); p.group.add(mesh); merged.push(mesh); }
    p.meshes = merged; meshes.push(...merged);
  }
  // what can hide a name tag, as capsules
  const capsules = [{ id: 'tube', a: V3(-45, 0, 0), b: V3(70, 0, 0), r: 6 }, { id: 'tube', a: V3(72, 0, 0), b: V3(260, 0, 0), r: 7.8 }, { id: 'plate', a: V3(-16, 0, 6.8), b: V3(17, 0, 6.8), r: 2 }];
  for (const id of ['main', 'trill']) capsules.push({ id, a: ROD[id].p(ROD[id].x0), b: ROD[id].p(ROD[id].x1), r: 1.6 });
  // the stand-ins the traced reflections test against: the wood first (it mirrors as black), then the silver
  const refl = [
    { obj: joints.body, a: V3(74, 0, 0), u: AX.clone(), r: 7.95, L: 183 },
    { obj: joints.head, a: V3(-43, 0, 0), u: AX.clone(), r: 5.95, L: 89 },
    { obj: joints.head, a: V3(53, 0, 0), u: AX.clone(), r: 7.95, L: 17 },
  ];
  for (const c of S.cups) { const p = parts[c.id], n = nrm(c.th), top = RB(c.x) + (c.id === 'EbP' ? 1.6 : c.rest === 'closed' ? 2.25 : Math.abs(c.th) > 90 ? 2.7 : TOP), a = rad(c.x, c.th, top - 2.2); refl.push({ obj: p.group, a: a.sub(p.pivot), u: n, r: c.r, L: 2.15 }); }
  for (const d of S.discs) { const p = parts[d.on], n = nrm(d.th), a = rad(d.x, d.th, RB(d.x) + 4.6 - DISC); refl.push({ obj: p.group, a: a.sub(p.pivot), u: n, r: d.r, L: DISC - 0.1 }); }
  // assembly guides, shown only while it is apart: a line through the embouchure hole, one along the keys
  const guideMat = new THREE.MeshBasicMaterial({ color: 0x4455a8, transparent: true, opacity: 0, depthWrite: false }); M.guide = guideMat;
  const guides = [['head', cylX(-40, 69, S.lip.hole.u, 8.2, 0.22, 8)], ['body', cylX(74.6, 79.6, S.lip.hole.u, 8.9, 0.22, 8)], ['body', cylX(93.5, 108, S.lip.hole.u, 8.75, 0.22, 8)]].map(([j, g]) => { const m = new THREE.Mesh(withUV(g), guideMat); m.name = 'guide:' + j; m.renderOrder = 2; m.visible = false; joints[j].add(m); return m; });
  return { root, M, parts, meshes, capsules, joints, jointOf: S.jointOf, refl, guides };
}
function smoothProfile(pts, n) { return new THREE.CatmullRomCurve3(pts.map(([x, r]) => V3(x, r, 0)), false, 'centripetal').getPoints(n).map(p => [p.x, Math.max(0, p.y)]); }

/* ------------------------------------------------------------------ *
 *  Name tags
 * ------------------------------------------------------------------ */
// Parts view: [text, anchor (mm), outward direction (the tag fades when it faces away)]
const PARTS = [
  ['Crown', [-46.5, 3.5, 4.4], null],
  ['Lip plate', [-13, -5.5, 6.9], [0, -0.5, 0.86]],
  ['Embouchure hole', [0, -0.5, 8.4], [0, 0, 1]],
  ['Head joint', [36, 5.9, 0.4], null],
  ['Socket', [62, 7.9, 0.4], null],
  ['Body', [120, 8.3, 0.4], null],
  ['Post', [117.9, -16.6, 6.2], [0, -0.9, 0.45]],
  ['Rod', [128, -17.2, 5.4], [0, -0.9, 0.45]],
  ['G♯ lever', [163, 18.5, 8.4], [0, 0.2, 1]],
  ['Split E rod', [189, -20.4, 1.6], [0, -0.95, 0.2]],
  ['Trill keys', [207, -16, 9.0], [0, -0.4, 0.9]],
  ['B♭ lever', [173, -13, 9.7], [0, -0.2, 1]],
  ['Thumb keys', [130, -6.4, -12.6], [0, -0.45, -0.89]],
  ['E♭ key', [247, -9.4, 8.2], [0, -0.78, 0.63]],
];

const CSS = `
.vp3d-root{position:relative;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.vp3d-canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;outline:none;cursor:grab;touch-action:none}
.vp3d-canvas.vp3d-drag{cursor:grabbing}
.vp3d-canvas:focus-visible{outline:2px solid #4455a8;outline-offset:-2px;border-radius:12px}
.vp3d-over{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:hidden}
.vp3d-over svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
.vp3d-over line{stroke:#1f2937;stroke-width:1;stroke-opacity:.7;transition:opacity .16s}
.vp3d-over circle{fill:#1f2937;transition:opacity .16s}
.vp3d-tag{position:absolute;left:0;top:0;font:600 13px/1.15 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1f2937;background:#fff;border:1px solid rgba(31,41,55,.28);border-radius:7px;padding:3px 7px 4px;white-space:nowrap;box-shadow:0 1px 3px rgba(31,41,55,.16);will-change:transform,opacity;transition:opacity .16s}
.vp3d-chip{position:absolute;left:0;top:0;min-width:22px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;font:700 12px/18px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;text-align:center;color:#1f2937;background:rgba(255,255,255,.94);border:1.5px solid #4b5563;box-shadow:0 1px 3px rgba(31,41,55,.22);white-space:nowrap;will-change:transform,opacity;transition:opacity .14s}
.vp3d-chip.on{background:#1f2937;color:#fff;border-color:#1f2937}
.vp3d-chip.behind{border-style:dashed;box-shadow:none}
.vp3d-pick{z-index:2;font-weight:600;padding:0 9px;transition:none}
.vp3d-chip.on.behind{background:#4b5563;border-color:#1f2937}
`;

/* ------------------------------------------------------------------ *
 *  The viewer
 * ------------------------------------------------------------------ */
// whole-piccolo views (az from +z toward +x, el up), and close-ups that frame one stretch of the piccolo
const VIEWS = {
  front:  { az: 0, el: 3 },
  player: { az: -10, el: -46 },
  top:    { az: 0, el: 86 },
  under:  { az: 0, el: -84 },
  back:   { az: 180, el: -22 },
  foot:   { az: 62, el: 16 },
  head:   { az: -16, el: 20, x: [-50, 74], zoom: true },
  left:   { az: -8, el: 10, x: [104, 180], zoom: true },
  right:  { az: -6, el: 8, x: [168, 262], zoom: true },
  thumb:  { az: 176, el: -24, x: [92, 176], zoom: true },
};

export function createPiccolo(container, options = {}) {
  const opt = Object.assign({ labels: 'off', view: 'front', shot: false }, options);
  if (!document.getElementById('vp3d-style')) { const st = document.createElement('style'); st.id = 'vp3d-style'; st.textContent = CSS; document.head.appendChild(st); }
  container.classList.add('vp3d-root');
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: !!opt.shot, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = FILM ? THREE.CustomToneMapping : THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.9;
  const canvas = renderer.domElement; canvas.className = 'vp3d-canvas'; canvas.setAttribute('aria-label', '3D piccolo: drag to turn it, pinch or scroll to zoom; with the keyboard, arrows turn it, Page Up and Page Down zoom, Home puts it back');
  container.appendChild(canvas);
  const over = document.createElement('div'); over.className = 'vp3d-over'; container.appendChild(over);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); over.appendChild(svg);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(studioScene(), 0.01, 0.1, 200);
  scene.environment = envRT.texture;
  pmrem.dispose();

  const T = buildPiccolo();
  scene.add(T.root);
  const PAINTABLE = Object.values(T.parts);
  const ALL_PARTS = T.parts;

  /* ---- the studio, looked up exactly by the polished metal ---- */
  // 'high' = the studio function in the shader; 'plain' = three.js's own baked lookup (the way out if the patch
  // ever fails to compile). The page never depends on the patch.
  const metalMats = [T.M.silver, T.M.rod, T.M.satin, T.M.riser, T.M.wood, ...PAINTABLE.map(p => p.mat)];
  const target = 'vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;';
  const chunk = THREE.ShaderChunk.envmap_physical_pars_fragment || '';
  const usable = chunk.includes(target);
  let level = 'plain';
  const NR = T.refl.length;
  const TU = { fsA: { value: T.refl.map(() => new THREE.Vector4()) }, fsB: { value: T.refl.map(() => new THREE.Vector4()) } };
  const _a = V3(), _u = V3();
  function writeReflectors() {                       // into the camera's frame, every frame (keys move, joints slide)
    const vm = camera.matrixWorldInverse;
    T.refl.forEach((k, i) => {
      _a.copy(k.a).applyMatrix4(k.obj.matrixWorld).applyMatrix4(vm);
      _u.copy(k.u).transformDirection(k.obj.matrixWorld).transformDirection(vm);
      TU.fsA.value[i].set(_a.x, _a.y, _a.z, k.r); TU.fsB.value[i].set(_u.x, _u.y, _u.z, k.L);
    });
  }
  function setLevel(q) {
    q = usable ? (q === 'high' || q === 'low' ? q : 'plain') : 'plain';
    if (q === level) return;
    level = q;
    for (const m of metalMats) {
      delete m.defines.FS_TRACE; delete m.defines.FS_N;
      const isWood = m === T.M.wood, isKey = /^key:/.test(m.name), still = m === T.M.rod; if (isWood) m.defines.FS_WOOD = 1; const curvy = /^key:(Gs|BbL)$/.test(m.name), soft = /^key:(trD|trDs)$/.test(m.name); delete m.defines.FS_KEYS; delete m.defines.FS_SOFT; if (soft) m.defines.FS_SOFT = 1; if ((isKey && !curvy) || still) m.defines.FS_KEYS = 1;
      if (q === 'plain') { m.onBeforeCompile = () => {}; m.customProgramCacheKey = () => 'vp-plain'; }
      else {
        if (q === 'high' && !isWood && !still) { m.defines.FS_TRACE = 1; m.defines.FS_N = NR; }
        m.customProgramCacheKey = () => 'vp-' + q + (isWood ? '-w' : '') + (isKey && !curvy ? '-k' : '') + (soft ? 'f' : '') + (still ? '-s' : '');
        m.onBeforeCompile = sh => {
          Object.assign(sh.uniforms, TU);
          sh.fragmentShader = sh.fragmentShader.replace('#include <envmap_physical_pars_fragment>', STUDIO_GLSL + TRACE_GLSL + '\n#if defined( FS_WOOD ) && defined( USE_COLOR )\n#define FS_OCC ( vColor.r * vColor.r )\n#else\n#define FS_OCC 1.0\n#endif\n' +
            chunk.replace(target, 'vec3 fsV = normalize( ( viewMatrix * vec4( reflectVec, 0.0 ) ).xyz );\n\t\t\t#ifdef FS_TRACE\n\t\t\treturn fsRadiance( - vViewPosition + normal * 0.05, fsV, roughness ) * envMapIntensity;\n\t\t\t#else\n\t\t\t#ifdef FS_WOOD\n\t\t\treturn fsWood( fsV, roughness ) * envMapIntensity * FS_OCC;\n\t\t\t#else\n\t\t\treturn fsStudio( fsV, roughness ) * envMapIntensity;\n\t\t\t#endif\n\t\t\t#endif'));
        };
      }
      m.needsUpdate = true;
    }
  }
  let shaderFailed = false;
  renderer.debug.onShaderError = (gl, program, vs, fs) => {
    if (shaderFailed) return;
    shaderFailed = true;
    console.warn('Virtual Piccolo: the studio shader did not compile here; using plain reflections. ' + (gl.getProgramInfoLog(program) || '') + ' ' + (gl.getShaderInfoLog(fs) || '').slice(0, 600));
  };
  setLevel(opt.reflections === 'plain' ? 'plain' : opt.reflections === 'low' ? 'low' : 'high');

  // points used to frame the piccolo from any direction
  const fitPts = [];
  const box = new THREE.Box3();
  T.root.updateMatrixWorld(true);
  for (const m of T.meshes) {
    let j = m.parent; while (j && !/^joint:/.test(j.name)) j = j.parent;
    const p = m.geometry.attributes.position, step = Math.max(1, Math.floor(p.count / 1500));
    for (let i = 0; i < p.count; i += step) { const v = V3().fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); v.j = j; fitPts.push(v); box.expandByPoint(v); }
    // and the extremes along the piccolo, so the nearest end is never cut off in an end-on view
    m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const v = V3(x, y, z).applyMatrix4(m.matrixWorld); v.j = j; fitPts.push(v); }
  }
  const centre = box.getCenter(V3());
  // taken apart: the head joint slides off toward the crown, the foot off the end
  const APART = { head: -36, body: 0 };
  // and each end joint turns as it comes off (you twist gently as you pull), so putting it back shows the lining up:
  // the embouchure hole in line with the keys, the foot's rod in line with the middle of the last body key
  const TWIST = { head: -38 * RAD, body: 0 };
  let apart = 0, apartTo = 0;
  // a point given in the assembled piccolo's coordinates, where it is now (its joint may be slid off and turned)
  const jointPlace = v => { const g = T.joints[T.jointOf(v.x)]; g.updateMatrix(); return v.applyMatrix4(g.matrix); };
  box.min.x += APART.head;

  /* ---- contact shadow on a floor below, baked once ---- */
  const floorY = -27;
  const shadow = (() => {
    const W = 1024, H = 160, halfW = 215, halfH = 46, cx = centre.x, cz = 0;
    const rtA = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false }), rtB = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false });
    const cam = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 1, 600);
    cam.position.set(cx, 300, cz); cam.up.set(0, 0, -1); cam.lookAt(cx, 0, cz);
    const sil = new THREE.ShaderMaterial({
      uniforms: { y0: { value: floorY } }, depthTest: false, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: 'varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'varying float h; void main(){ float k = 1.0 - 0.6 * smoothstep(0.0, 52.0, h); gl_FragColor = vec4(k, k, k, 1.0); }',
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
      fragmentShader: 'varying vec2 u; uniform sampler2D tex; uniform float k; void main(){ float a = texture2D(tex, u).r; a = a*a*(3.0-2.0*a); vec2 e = smoothstep(0.0, 0.1, u) * smoothstep(0.0, 0.1, 1.0 - u); gl_FragColor = vec4(0.05, 0.05, 0.06, a * k * e.x * e.y); }',
    }));
    plane.rotation.x = -Math.PI / 2; plane.position.set(cx, floorY, cz); plane.renderOrder = -1; plane.name = 'shadow';
    scene.add(plane);
    const bake = () => {
      const prevTM = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
      plane.visible = false; scene.overrideMaterial = sil;
      renderer.setRenderTarget(rtA); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, cam);
      scene.overrideMaterial = null; plane.visible = true;
      const u = quad.material.uniforms;
      for (const r of [4, 2, 1]) {
        u.tex.value = rtA.texture; u.dir.value.set(r / W, 0); renderer.setRenderTarget(rtB); renderer.render(qScene, qCam);
        u.tex.value = rtB.texture; u.dir.value.set(0, r / H); renderer.setRenderTarget(rtA); renderer.render(qScene, qCam);
      }
      renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 0); renderer.toneMapping = prevTM;
    };
    return { plane, bake, dispose() { rtA.dispose(); rtB.dispose(); sil.dispose(); quad.geometry.dispose(); quad.material.dispose(); plane.geometry.dispose(); plane.material.dispose(); } };
  })();
  shadow.bake();

  /* ---- camera, controls ---- */
  const camera = new THREE.PerspectiveCamera(20, 2, 8, 4000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.09;
  controls.minPolarAngle = 0.03; controls.maxPolarAngle = Math.PI - 0.03;
  controls.zoomSpeed = 0.9; controls.screenSpacePanning = true;
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  controls.target.copy(centre);

  let W = 2, H = 2, cssScale = 1, disposed = false, raf = 0, viewName = null, labelMode = 'off', lowRes = false, slow = 0, lastFrame = 0, avgF = 0;
  const viewCbs = [];
  const insets = () => opt.insets || (labelMode === 'parts' ? { l: 14, r: 14, t: 58, b: 84 } : { l: 12, r: 12, t: labelMode === 'off' ? 10 : 32, b: 50 });

  const tmpR = V3(), tmpU = V3(), tmpF = V3(), tmpV = V3();
  function frameFor(az, el, xr) {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    tmpF.set(-Math.sin(a) * Math.cos(e), -Math.sin(e), -Math.cos(a) * Math.cos(e));
    tmpR.crossVectors(tmpF, AY).normalize(); tmpU.crossVectors(tmpR, tmpF).normalize();
    const ins = insets(), aw = Math.max(40, W - ins.l - ins.r), ah = Math.max(40, H - ins.t - ins.b);
    const th = Math.tan(camera.fov * Math.PI / 360) * (ah / H), tw = Math.tan(camera.fov * Math.PI / 360) * (aw / H);
    // (where the parts will be once a take-apart under way has finished; a close-up keeps its stretch of the piccolo)
    const pts = (xr ? fitPts.filter(p => p.x >= xr[0] && p.x <= xr[1]) : fitPts).map(p => { const v = p.clone(); v.x += APART[p.j.name.slice(6)] * apartTo; return v; });
    const bb = new THREE.Box3(); for (const p of pts) bb.expandByPoint(p);
    const target = bb.getCenter(V3()); let dist = 1000;
    for (let it = 0; it < 6; it++) {
      let d = 0, x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const p of pts) {
        tmpV.subVectors(p, target); const px = tmpV.dot(tmpR), py = tmpV.dot(tmpU), pz = tmpV.dot(tmpF);
        d = Math.max(d, Math.abs(px) / tw - pz, Math.abs(py) / th - pz);
        const k = 1 / (dist + pz); x0 = Math.min(x0, px * k); x1 = Math.max(x1, px * k); y0 = Math.min(y0, py * k); y1 = Math.max(y1, py * k);
      }
      target.addScaledVector(tmpR, (x0 + x1) / 2 * dist).addScaledVector(tmpU, (y0 + y1) / 2 * dist);
      dist = d;
    }
    return { dist: dist * 1.04, target };
  }
  function applyOffset() {
    const ins = insets();
    camera.setViewOffset(W, H, -(ins.l - ins.r) / 2, -(ins.t - ins.b) / 2, W, H);
  }
  const cur = { az: 0, el: 0, dist: 1000, target: centre.clone() };
  function placeCamera() {
    const a = cur.az * Math.PI / 180, e = cur.el * Math.PI / 180;
    camera.position.set(cur.target.x + cur.dist * Math.sin(a) * Math.cos(e), cur.target.y + cur.dist * Math.sin(e), cur.target.z + cur.dist * Math.cos(a) * Math.cos(e));
    controls.target.copy(cur.target); camera.lookAt(cur.target);
  }
  function readCamera() {
    const v = camera.position.clone().sub(controls.target); cur.dist = v.length();
    cur.el = Math.asin(clamp(v.y / cur.dist, -1, 1)) * 180 / Math.PI; cur.az = Math.atan2(v.x, v.z) * 180 / Math.PI; cur.target.copy(controls.target);
  }
  let camAnim = null;
  function settle() { controls.enableDamping = false; controls.update(); controls.enableDamping = true; }
  function goTo(az, el, dist, target, ms = 650) {
    settle(); readCamera();
    const daz = ((az - cur.az + 540) % 360) - 180;
    if (!ms) { cur.az = az; cur.el = el; cur.dist = dist; cur.target.copy(target); placeCamera(); controls.update(); camAnim = null; invalidate(); return; }
    camAnim = { t0: performance.now(), ms, az0: cur.az, daz, el0: cur.el, el1: el, d0: cur.dist, d1: dist, tg0: cur.target.clone(), tg1: target.clone() };
    invalidate();
  }
  function limits() {
    const f = frameFor(VIEWS.front.az, VIEWS.front.el);
    controls.minDistance = f.dist * 0.06; controls.maxDistance = f.dist * 2.2;
  }

  /* ---- the keys ---- */
  const SILVER = new THREE.Color(0xecebe8);
  const turn = (p, a) => { p.rot = a; if (p.axis) p.group.quaternion.setFromAxisAngle(p.axis, a); else p.group.rotation.x = a; };
  let lastT = 0;
  function animate(now) {
    const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016); lastT = now;
    let busy = false;
    for (const p of PAINTABLE) {
      if (Math.abs(p.to - p.x) > 1e-4 || Math.abs(p.v) > 1e-3) {
        // a quick sprung move, a touch of overshoot, like a pad landing
        const w = 58, z = 0.78;
        let t = dt; while (t > 0) { const h = Math.min(t, 0.004); p.v += (w * w * (p.to - p.x) - 2 * z * w * p.v) * h; p.x += p.v * h; t -= h; }
        if (Math.abs(p.to - p.x) < 5e-4 && Math.abs(p.v) < 0.02) { p.x = p.to; p.v = 0; }
        turn(p, p.sign * p.angle * clamp(p.x, -0.06, 1.06)); busy = true;
      }
      if (Math.abs(p.paintTo - p.paint) > 1e-3) { p.paint += (p.paintTo - p.paint) * Math.min(1, dt * 20); if (Math.abs(p.paintTo - p.paint) < 0.004) p.paint = p.paintTo; busy = true; }
      const k = p.paint, m = p.mat;
      m.color.copy(SILVER).lerp(p.colTo, k);
      m.metalness = 1 - 0.62 * k; m.roughness = 0.055 + 0.2 * k;
      m.clearcoat = Math.max(0.001, k); m.clearcoatRoughness = 0.06;   // (never 0: that would swap shaders, a hitch on the first note)
      m.emissive.copy(p.colTo).multiplyScalar(0.3 * k);
      if (p === hovered) m.emissive.addScalar(0.1);                       // the key under the pointer glows faintly: it can be tapped
    }
    if (apart !== apartTo) {
      const d = apartTo - apart, step = dt * 2.2;
      apart = Math.abs(d) <= step ? apartTo : apart + Math.sign(d) * step;
      const e = apart * apart * (3 - 2 * apart);
      for (const [j, g] of Object.entries(T.joints)) { g.position.x = APART[j] * e; g.rotation.x = TWIST[j] * smooth(0, 0.7, apart); g.updateMatrix(); }
      T.M.guide.opacity = 0.85 * smooth(0.05, 0.6, apart);
      for (const g of T.guides) g.visible = apart > 0.01;
      if (apart === apartTo) shadow.bake();
      busy = true;
    }
    if (camAnim) {
      const k = clamp((now - camAnim.t0) / camAnim.ms, 0, 1), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      cur.az = camAnim.az0 + camAnim.daz * e; cur.el = camAnim.el0 + (camAnim.el1 - camAnim.el0) * e;
      cur.dist = camAnim.d0 + (camAnim.d1 - camAnim.d0) * e; cur.target.lerpVectors(camAnim.tg0, camAnim.tg1, e);
      placeCamera(); if (k >= 1) { camAnim = null; settle(); placeCamera(); } busy = true;
    }
    return busy;
  }
  // rest positions: open-at-rest cups up, the rest down
  for (const p of PAINTABLE) { p.to = p.x = (p.cup && !p.shut0) || p.follow ? 1 : 0; turn(p, p.sign * p.angle * p.x); }

  /* ---- name tags and chips ---- */
  const tags = [], chips = [];
  function clearTags() { for (const t of tags) { t.el.remove(); t.line.remove(); t.dot.remove(); } tags.length = 0; for (const c of chips) c.el.remove(); chips.length = 0; }
  // what each key says in the Fingers and Names views: [part id, fingers text, names text, shown in Fingers only while pressed]
  const CHIPS = [
    ['L1', 'L1', 'B'], ['A', 'L2', 'A'], ['G1', 'L3', 'G'], ['F', 'R1', 'F'], ['E', 'R2', 'E'], ['D', 'R3', 'D'],
    ['Bb', '', 'B♭'], ['Fs', '', 'F♯'],
    ['Gs', 'L4', 'G♯'], ['T', 'LT', 'thumb B'], ['Tb', 'LT', 'thumb B♭', true], ['BbL', 'R1', 'B♭ lever', true],
    ['trD', 'R2', 'D trill', true], ['trDs', 'R3', 'D♯ trill', true], ['Eb', 'R4', 'E♭'], ['EbP', '', 'E♭'],
  ];
  let pressedNow = new Set();
  // Tap a key (or any part) to see what it is called and who plays it, whatever the labels button says
  const PICK_NAMES = {};
  Object.assign(PICK_NAMES, { L1: ['B key', 'L1'], Bb: ['B♭ key (shut by L2, R1, the thumb B♭ or the B♭ lever)', ''], A: ['A key', 'L2'], G1: ['G key', 'L3'], G2: ['Lower G key (shut by L3; by R2 alone, the split E)', ''],
    Fs: ['F♯ key (shut by any right-hand finger)', ''], F: ['F key', 'R1'], E: ['E key', 'R2'], D: ['D key', 'R3'], Gs: ['G♯ lever', 'L4'], GsP: ['G♯ pad (opened by the G♯ lever)', ''],
    T: ['Thumb B key', 'LT'], Th: ['Thumb cup (shut by either thumb key)', ''], Tb: ['Thumb B♭ key', 'LT'], BbL: ['B♭ side lever', 'R1'], trD: ['D trill key', 'R2'], trDs: ['D♯ trill key', 'R3'], trDP: ['D trill pad', ''], trDsP: ['D♯ trill pad', ''],
    Eb: ['E♭ key', 'R4'], EbP: ['E♭ pad (opened by the E♭ key)', ''] });
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let pick = null;
  function pickAt(cx, cy) {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    ndc.set((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(T.meshes, false)[0];
    if (pick) { pick.el.remove(); pick = null; }
    if (!hit) { invalidate(); return; }
    const [owner, mat] = hit.object.name.split(':');
    let text;
    if (PICK_NAMES[owner]) { const [n, f] = PICK_NAMES[owner]; text = f ? `${n} · ${f}` : n; }
    else {
      const hl = T.joints[owner] ? hit.point.clone().applyMatrix4(T.joints[owner].matrix.clone().invert()) : hit.point, x = hl.x;
      text = owner === 'head' ? (x < -42.9 ? 'Crown' : mat === 'bore' || mat === 'riser' ? 'Embouchure hole' : Math.abs(x) < 21.5 && hl.z > 6.2 ? 'Lip plate' : x > 53 ? 'Head joint (its socket)' : 'Head joint')
        : mat === 'spring' ? 'Needle spring' : mat === 'cork' || mat === 'satin' ? 'Tenon' : mat === 'wood' || x < 74.4 || x > 256.9 ? 'Body' : 'Rods and posts';
    }
    const el = document.createElement('div'); el.className = 'vp3d-chip on vp3d-pick'; el.textContent = text; over.appendChild(el);
    const local = hit.point.clone(); let j = hit.object.parent; while (j && !/^joint:/.test(j.name)) j = j.parent;
    if (j) { j.updateMatrix(); local.applyMatrix4(j.matrix.clone().invert()); }
    pick = { el, local, joint: j, until: performance.now() + 2600, w: el.offsetWidth, h: el.offsetHeight };
    invalidate();
  }
  function layoutPick(now) {
    if (!pick) return false;
    if (now > pick.until) { pick.el.remove(); pick = null; return false; }
    const s = project(pick.joint ? wp.copy(pick.local).applyMatrix4(pick.joint.matrix) : wp.copy(pick.local));
    pick.el.style.transform = `translate(${(s.x - pick.w / 2).toFixed(1)}px,${(s.y - pick.h - 16).toFixed(1)}px)`;
    pick.el.style.opacity = Math.min(1, (pick.until - now) / 400).toFixed(2);
    return true;
  }
  function buildTags() {
    clearTags();
    if (labelMode === 'parts') {
      for (const [text, pos, out] of PARTS) {
        const el = document.createElement('div'); el.className = 'vp3d-tag'; el.textContent = text; over.appendChild(el);
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line'), dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('r', 2.4); svg.appendChild(line); svg.appendChild(dot);
        tags.push({ el, line, dot, pos: V3(...pos), out: out ? V3(...out).normalize() : null, w: 0, h: 0, side: 0, x: 0, y: 0, a: 1 });
      }
      for (const t of tags) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }
    } else if (labelMode === 'fingers' || labelMode === 'names') {
      for (const [id, fin, name, onlyPressed] of CHIPS) {
        const text = labelMode === 'fingers' ? fin : name; if (!text) continue;
        const pid = id, p = ALL_PARTS[id]; if (!p || !p.anchor) continue;
        const el = document.createElement('div'); el.className = 'vp3d-chip'; el.textContent = text; over.appendChild(el);
        chips.push({ el, p, pid, only: labelMode === 'fingers' && !!onlyPressed, prio: fin ? 0 : 1, w: 0, h: 0 });
      }
      for (const c of chips) { c.w = c.el.offsetWidth; c.h = c.el.offsetHeight; }
    }
  }
  const pv = V3(), camDir = V3(), wp = V3(), camR = V3();
  function project(p) {
    pv.copy(p);
    const beh = pv.clone().sub(camera.position).dot(camera.getWorldDirection(camDir)) < 0;
    pv.project(camera);
    return { x: (pv.x * 0.5 + 0.5) * W, y: (-pv.y * 0.5 + 0.5) * H, behind: beh };
  }
  const eyeEnd = V3();
  function hidden(pt, skip) {
    eyeEnd.subVectors(pt, camera.position); const len = eyeEnd.length(); if (len < 5) return false;
    eyeEnd.multiplyScalar((len - 1.5) / len).add(camera.position);
    for (const k of T.capsules) { if (k.id === skip) continue; const rr = k.r * 0.92; if (segSegDist2(camera.position, eyeEnd, k.a, k.b) < rr * rr) return true; }
    return false;
  }
  // a part's anchor where it is now (it turns with its key)
  function anchorNow(p, out) {
    p.group.updateMatrixWorld();
    out.copy(p.anchor).sub(p.pivot).applyAxisAngle(p.axis || AX, p.rot).add(p.pivot);
    p.joint.updateMatrix();
    return out.applyMatrix4(p.joint.matrix);
  }
  let columns = false;
  function layoutTags() {
    if (chips.length) {
      // first where each chip goes, then placement: chips for keys you can see before the faded ones round the back
      const placed = [];
      for (const c of chips) {
        const p = c.p, down = pressedNow.has(c.pid) || pressedNow.has(p.id);
        let a = 1;
        if (c.only && !down) a = 0;
        if (labelMode === 'fingers' && c.pid === 'T' && pressedNow.has('Tb')) a = 0;     // thumb B♭: the thumb is on the lever, say so only there
        anchorNow(p, wp);
        const s = project(wp), up = project(wp.clone().addScaledVector(p.out, 3));
        pv.copy(camera.position).sub(wp).normalize();
        const facing = clamp(pv.dot(p.out), 0, 1);
        a *= smooth(-0.15, 0.2, pv.dot(p.out));
        if (a > 0 && hidden(wp, null)) a = 0;
        // a finger's key round the back or underneath (the thumb, the little fingers) still says so, faded and dashed
        let behind = false;
        if (a < 0.5 && labelMode === 'fingers' && c.prio === 0 && !c.only) { a = 0.62; behind = true; }
        if (labelMode === 'fingers' && c.pid === 'T' && pressedNow.has('Tb')) { a = 0; behind = false; }
        if (s.behind) a = 0;
        // how big the key is on the screen: its radius in pixels
        camR.setFromMatrixColumn(camera.matrixWorld, 0);
        const edge = project(wp.clone().addScaledVector(camR, p.size || 4)), rpx = Math.hypot(edge.x - s.x, edge.y - s.y);
        let x, y;
        if (facing > 0.5 && rpx > 1.15 * c.w) { x = s.x - c.w / 2; y = s.y - c.h / 2; }          // close up: on the key itself
        else {
          // otherwise beside it: straight up the screen when the key faces the camera, out along the key when it is edge-on
          let dx = up.x - s.x, dy = up.y - s.y - rpx * facing; const l = Math.hypot(dx, dy) || 1;
          dx /= l; dy /= l;
          const off = 10 + c.h / 2 + rpx * facing + 0.4 * Math.hypot(up.x - s.x, up.y - s.y);
          x = s.x + dx * off - c.w / 2; y = s.y + dy * off - c.h / 2;
        }
        Object.assign(c, { lx: x, ly: y, la: a, down, behindNow: behind });
      }
      const order = chips.slice().sort((a, b) => (a.behindNow - b.behindNow) || (a.prio - b.prio));
      for (const c of order) {
        let a = c.la; const x = c.lx, y = c.ly;
        // no pile-ups: a chip that would cover one already placed waits until the piccolo is turned or zoomed
        if (a > 0.05) for (const q of placed) if (x < q.x + q.w + 2 && x + c.w + 2 > q.x && y < q.y + q.h + 1 && y + c.h + 1 > q.y) { a = 0; break; }
        if (a > 0.05) placed.push({ x, y, w: c.w, h: c.h });
        c.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        c.el.style.opacity = a.toFixed(2);
        c.el.classList.toggle('on', c.down && labelMode === 'fingers');
        c.el.classList.toggle('behind', c.behindNow);
      }
      return;
    }
    if (labelMode !== 'parts' || !tags.length) return;
    let cy = 0;
    for (const t of tags) {
      const s = project(jointPlace(wp.copy(t.pos))); t.ax = s.x; t.ay = s.y;
      let a = s.behind ? 0 : 1;
      if (t.out) { pv.copy(camera.position).sub(t.pos).normalize(); a *= smooth(-0.25, 0.12, pv.dot(t.out)); }
      if (s.x < -20 || s.x > W + 20 || s.y < -20 || s.y > H + 20) a = 0;
      if (a > 0 && hidden(jointPlace(wp.copy(t.pos)), 'plate')) a = 0;
      t.a = a;
    }
    const c = project(centre); cy = c.y;
    const vis = tags.filter(t => t.a > 0.01);
    let bx0 = Infinity, bx1 = -Infinity;
    for (const t of vis) { bx0 = Math.min(bx0, t.ax); bx1 = Math.max(bx1, t.ax); }
    if (vis.length) { const bw = bx1 - bx0; if (bw < 0.40 * W) columns = true; else if (bw > 0.5 * W) columns = false; }
    if (columns) {
      const mx = (bx0 + bx1) / 2;
      for (const t of vis) { const d = t.ax - mx; if (!t.col) t.col = d < 0 ? -1 : 1; else if (d * t.col < -24) t.col = -t.col; }
      for (const col of [-1, 1]) {
        const list = vis.filter(t => t.col === col).sort((a, b) => a.ay - b.ay);
        if (!list.length) continue;
        const edge = col < 0 ? Math.max(6, bx0 - 70) : Math.min(W - 6, bx1 + 70);
        for (const t of list) { t.x = col < 0 ? Math.max(6, edge - t.w) : Math.min(W - t.w - 6, edge); t.y = t.ay - t.h / 2; }
        let y = 8; for (const t of list) { t.y = Math.max(t.y, y); y = t.y + t.h + 5; }
        y = H - 40; for (let k = list.length - 1; k >= 0; k--) { const t = list[k]; t.y = Math.min(t.y, y - t.h); y = t.y - 5; }
        for (const t of list) { t.lx = col < 0 ? t.x + t.w : t.x; t.ly = t.y + t.h / 2; }
      }
    } else {
      for (const t of tags) { const d = t.ay - cy; if (!t.side) t.side = d < 0 ? -1 : 1; else if (d * t.side < -16) t.side = -t.side; }
      for (const side of [-1, 1]) {
        const row = vis.filter(t => t.side === side).sort((a, b) => a.ax - b.ax);
        if (!row.length) continue;
        const need = row.reduce((s, t) => s + t.w + 8, 0), tiers = need > W - 20 ? 2 : (row.length > 6 ? 2 : 1);
        const yBase = side < 0 ? 8 : H - 40;
        for (let tier = 0; tier < tiers; tier++) {
          const sub = row.filter((t, k) => k % tiers === tier);
          for (const t of sub) { t.x = clamp(t.ax - t.w / 2, 6, W - t.w - 6); t.y = side < 0 ? yBase + tier * (t.h + 6) : yBase - t.h - tier * (t.h + 6); }
          for (let pass = 0; pass < 8; pass++) {
            for (let k = 1; k < sub.length; k++) { const a = sub[k - 1], b = sub[k], ov = a.x + a.w + 8 - b.x; if (ov > 0) { a.x -= ov / 2; b.x += ov / 2; } }
            for (const t of sub) t.x = clamp(t.x, 6, W - t.w - 6);
          }
        }
      }
      for (const t of vis) { t.lx = clamp(t.ax, t.x + 8, t.x + t.w - 8); t.ly = t.side < 0 ? t.y + t.h : t.y; }
    }
    for (const t of tags) {
      t.el.style.transform = `translate(${(t.x || 0).toFixed(1)}px,${(t.y || 0).toFixed(1)}px)`; t.el.style.opacity = t.a.toFixed(2);
      t.line.setAttribute('x1', (t.lx || 0).toFixed(1)); t.line.setAttribute('y1', (t.ly || 0).toFixed(1)); t.line.setAttribute('x2', t.ax.toFixed(1)); t.line.setAttribute('y2', t.ay.toFixed(1));
      t.dot.setAttribute('cx', t.ax.toFixed(1)); t.dot.setAttribute('cy', t.ay.toFixed(1));
      t.line.style.opacity = t.dot.style.opacity = t.a.toFixed(2);
    }
  }

  /* ---- drawing, only when something changed ---- */
  function invalidate() { if (!raf && !disposed) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0; if (disposed) return;
    let again = animate(now);
    if (!camAnim && controls.update()) again = true;
    if (controls.autoRotate) again = true;
    const tg = controls.target;
    if (!box.containsPoint(tg)) { const c = box.clampPoint(tg, V3()), d = c.sub(tg); tg.add(d); camera.position.add(d); }
    const elev = Math.asin(clamp((camera.position.y - floorY) / camera.position.distanceTo(V3(tg.x, floorY, tg.z)), -1, 1));
    shadow.plane.material.uniforms.k.value = 0.3 * smooth(0.02, 0.22, elev);
    shadow.plane.visible = elev > 0.02;
    scene.environmentRotation.y = -Math.atan2(camera.position.x - tg.x, camera.position.z - tg.z);
    if (level === 'high') { scene.updateMatrixWorld(); camera.updateMatrixWorld(); writeReflectors(); }
    renderer.render(scene, camera);
    if (shaderFailed && level !== 'plain') { setLevel('plain'); again = true; }
    // too slow to turn smoothly (an old Chromebook driving a big screen): draw fewer pixels, once
    if (again && !opt.shot && (!lowRes || level === 'high')) {
      const dtF = now - lastFrame;
      // a smoothed frame time (single frames come in steps of the screen's refresh, so a steady 20 fps reads 50, 67, 50 ...)
      if (dtF < 400) { avgF = avgF ? avgF * 0.85 + dtF * 0.15 : dtF; slow = avgF > 42 ? slow + 1 : Math.max(0, slow - 1); if (slow > 20) { if (!lowRes) { lowRes = true; resize(); } else if (level === 'high') setLevel('low'); slow = 0; avgF = 0; } }
    }
    lastFrame = now;
    layoutTags();
    if (layoutPick(now)) again = true;
    if (again) invalidate(); else lastT = 0;
  }
  controls.addEventListener('change', invalidate);
  controls.addEventListener('start', () => { camAnim = null; viewName = null; canvas.classList.add('vp3d-drag'); for (const cb of viewCbs) { try { cb(); } catch (e) { console.error(e); } } });
  controls.addEventListener('end', () => canvas.classList.remove('vp3d-drag'));

  let lastTap = 0, lastTapX = 0, lastTapY = 0, downX = 0, downY = 0, downT = 0;
  let pickTimer = 0;
  const onDbl = e => { e.preventDefault(); clearTimeout(pickTimer); if (pick) { pick.el.remove(); pick = null; } api.resetView(); };
  const onDown = e => { downX = e.clientX; downY = e.clientY; downT = performance.now(); };
  // hovering (a mouse, no button down): a pointer cursor and a faint glow on the key under it
  let hovered = null, hoverRaf = 0, hoverX = 0, hoverY = 0;
  const partOfMesh = new Map(); for (const p of PAINTABLE) for (const m of p.meshes) partOfMesh.set(m, p);
  const partMeshes = [...partOfMesh.keys()];
  const onMove = e => {
    if (e.pointerType !== 'mouse' || e.buttons) { if (hovered) { hovered = null; canvas.style.cursor = ''; invalidate(); } return; }
    hoverX = e.clientX; hoverY = e.clientY;
    if (hoverRaf) return;
    hoverRaf = requestAnimationFrame(() => {
      hoverRaf = 0;
      const r = canvas.getBoundingClientRect(); if (!r.width) return;
      ndc.set((hoverX - r.left) / r.width * 2 - 1, -(hoverY - r.top) / r.height * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(partMeshes, false)[0], p = hit ? partOfMesh.get(hit.object) : null;
      if (p !== hovered) { hovered = p; canvas.style.cursor = p ? 'pointer' : ''; invalidate(); }
    });
  };
  const onLeave = () => { if (hovered) { hovered = null; canvas.style.cursor = ''; invalidate(); } };
  const onUp = e => {
    const now = performance.now();
    if (now - downT > 260 || Math.hypot(e.clientX - downX, e.clientY - downY) > 12) return;
    // a tap (not a drag): say what was touched, unless it turns out to be the first half of a double-click
    clearTimeout(pickTimer); const px = e.clientX, py = e.clientY; pickTimer = setTimeout(() => pickAt(px, py), 260);
    if (e.pointerType !== 'touch') return;
    if (now - lastTap < 330 && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 40) { lastTap = 0; clearTimeout(pickTimer); api.resetView(); }
    else { lastTap = now; lastTapX = e.clientX; lastTapY = e.clientY; }
  };
  const noMenu = e => e.preventDefault();
  canvas.addEventListener('dblclick', onDbl); canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointerup', onUp); canvas.addEventListener('contextmenu', noMenu);
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerleave', onLeave);
  // keyboard, once the piccolo has focus (Tab to it, or click it): arrows turn it, Page Up / Down zoom, Home puts it back
  canvas.tabIndex = 0;
  const onKey = e => {
    const turn = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key];
    if (turn) { e.preventDefault(); readCamera(); viewName = null; for (const cb of viewCbs) { try { cb(); } catch (er) { console.error(er); } } goTo(cur.az + turn[0], clamp(cur.el + turn[1], -85, 85), cur.dist, cur.target, 260); return; }
    if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); readCamera(); goTo(cur.az, cur.el, clamp(cur.dist * (e.key === 'PageUp' ? 0.8 : 1.25), controls.minDistance, controls.maxDistance), cur.target, 220); return; }
    if (e.key === 'Home') { e.preventDefault(); api.resetView(); }
  };
  canvas.addEventListener('keydown', onKey);
  const onLost = e => { e.preventDefault(); }, onRestored = () => { shadow.bake(); invalidate(); };
  canvas.addEventListener('webglcontextlost', onLost); canvas.addEventListener('webglcontextrestored', onRestored);

  function frameView(name, ms) {
    const v = VIEWS[name] || VIEWS.front;
    const f = frameFor(v.az, v.el, v.x);
    goTo(v.az, v.el, f.dist, f.target, ms);
  }
  function resize() {
    if (disposed) return;
    const w = Math.max(2, container.clientWidth), h = Math.max(2, container.clientHeight);
    const rect = container.getBoundingClientRect();
    cssScale = rect.width > 0 && w > 0 ? rect.width / w : 1;
    let pr = Math.min((window.devicePixelRatio || 1) * cssScale, lowRes ? 1 : 2.5);
    pr = Math.max(pr, lowRes ? 0.6 : 0.75);
    const mp = w * h * pr * pr; if (mp > 4e6) pr *= Math.sqrt(4e6 / mp);
    const changed = w !== W || h !== H;
    if (changed || Math.abs(pr - renderer.getPixelRatio()) > 0.01) { renderer.setPixelRatio(pr); renderer.setSize(w, h, false); }
    W = w; H = h;
    camera.aspect = w / h; applyOffset(); camera.updateProjectionMatrix();
    controls.rotateSpeed = 0.9 / cssScale; controls.panSpeed = 1 / cssScale;
    limits();
    if (changed && viewName) frameView(viewName, 0);
    if (tags.length) for (const t of tags) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }
    if (chips.length) for (const c of chips) { c.w = c.el.offsetWidth; c.h = c.el.offsetHeight; }
    invalidate();
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null;
  if (ro) ro.observe(container);

  const api = {
    // keys: the page's fingering (a Set or array of T Tb L1 L2 L3 R1 R2 R3 Gs Eb trD trDs BbL);
    // color: the note's colour, upper: the next letter's colour for a sharp (blended head to foot, like the drawing)
    setKeys(keys, color, upper) {
      const K = keys instanceof Set ? keys : new Set(keys || []), shut = S.linkage(K);
      const c0 = color ? new THREE.Color(color) : null, c1 = upper ? new THREE.Color(upper) : c0;
      pressedNow = new Set();
      for (const p of PAINTABLE) {
        let down;
        if (p.cup) { const is = shut.has(p.id); p.to = p.shut0 ? (is ? 0 : 1) : (is ? 0 : 1); down = is && !p.shut0; }
        else if (p.follow) { p.to = shut.has(p.follow) ? 0 : 1; down = K.has(p.id); }
        else { down = K.has(p.id); p.to = down ? 1 : 0; }
        if (down) pressedNow.add(p.id);
        if (down && c0) { p.colTo.copy(c0).lerp(c1, clamp((p.xMid - 104) / 146, 0, 1)); p.paintTo = 1; } else p.paintTo = 0;
      }
      invalidate();
    },
    setLabels(mode) {
      mode = mode === 'fingers' || mode === 'names' || mode === 'parts' ? mode : 'off';
      if (mode === labelMode) return;
      const was = labelMode; labelMode = mode; buildTags();
      if ((was === 'parts') !== (mode === 'parts') || (was === 'off') !== (mode === 'off')) { applyOffset(); camera.updateProjectionMatrix(); if (viewName) frameView(viewName, 350); }
      invalidate();
    },
    setView(name, ms) {
      viewName = VIEWS[name] ? name : 'front';
      applyOffset(); camera.updateProjectionMatrix();
      frameView(viewName, ms == null ? 700 : ms);
    },
    resetView() { api.setView('front'); },
    setCamera(az, el, dist, ms = 0) { viewName = null; const f = frameFor(az, el); goTo(az, el, f.dist * (dist || 1), f.target, ms); },
    lookAt(x, y, z, az, el, dist, ms = 0) { viewName = null; goTo(az, el, dist, V3(x, y, z), ms); },
    // take the piccolo apart (head joint and body) or put it back together
    setApart(on) {
      apartTo = on ? 1 : 0;
      if (viewName) frameView(viewName, 800);
      invalidate();
    },
    get apart() { return apartTo === 1; },
    // 'high' = the piccolo mirrored in itself, 'low' = the studio only, 'plain' = three.js's own shading
    setQuality(q) { setLevel(q); slow = 0; invalidate(); },
    get quality() { return level; },
    setAutoRotate(on) { controls.autoRotate = !!on; controls.autoRotateSpeed = 1.6; invalidate(); },
    onViewChange(cb) { if (typeof cb === 'function') viewCbs.push(cb); return () => { const i = viewCbs.indexOf(cb); if (i >= 0) viewCbs.splice(i, 1); }; },
    resize,
    render: invalidate,
    views: Object.keys(VIEWS),
    get view() { return viewName; },
    get labels() { return labelMode; },
    scene, camera, renderer, controls, piccolo: T.root, materials: T.M, parts: T.parts,
    info() { let tris = 0; for (const m of T.meshes) tris += m.geometry.index.count / 3; return { triangles: tris, meshes: T.meshes.length, calls: renderer.info.render.calls, pixelRatio: renderer.getPixelRatio(), size: [W, H], cssScale, reflections: level, parts: PAINTABLE.length, lowRes }; },
    dispose() {
      if (disposed) return; disposed = true;
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(pickTimer); if (pick) pick.el.remove();
      if (ro) ro.disconnect();
      canvas.removeEventListener('dblclick', onDbl); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('contextmenu', noMenu);
      canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave); if (hoverRaf) cancelAnimationFrame(hoverRaf);
      canvas.removeEventListener('keydown', onKey);
      canvas.removeEventListener('webglcontextlost', onLost); canvas.removeEventListener('webglcontextrestored', onRestored);
      controls.dispose(); clearTags(); shadow.dispose();
      for (const m of T.meshes) m.geometry.dispose();
      for (const m of Object.values(T.M)) m.dispose();
      for (const p of PAINTABLE) p.mat.dispose();
      envRT.dispose(); renderer.dispose();
      canvas.remove(); over.remove(); container.classList.remove('vp3d-root');
      viewCbs.length = 0;
    },
  };

  resize();
  labelMode = 'off'; api.setLabels(opt.labels);
  { viewName = VIEWS[opt.view] ? opt.view : 'front'; applyOffset(); camera.updateProjectionMatrix(); frameView(viewName, 0); }
  invalidate();
  return api;
}
