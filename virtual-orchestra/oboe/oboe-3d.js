// Virtual Oboe — the 3D oboe.
// A conservatoire oboe (semi-automatic octave keys, with a 3rd octave key) in real millimetres, built entirely in code:
// geometry, studio reflections, everything. No downloads. Every key turns on its rod or its pin; the page says which
// keys a fingering presses, and oboe-shape.js (the measurements both pictures are built from) works out which pads open
// and close with them.
//
//   import { createOboe } from './oboe-3d.js';
//   const o = createOboe(container, { labels: 'off', view: 'front' });
//   o.setKeys(['L1', 'L2', 'L3'], '#30C0C6');
//
// The model is written lying along +x: x = s = millimetres down from the top of the cap (the reed's tip is at -50),
// +z = the front (the side the finger plates are on), +y = the PLAYER'S LEFT (the viewer's right, seen from the front).
// Angles round the tube (θ) are measured from +z toward +y: 0 = front, +90 = the player's left side, -90 = the player's
// right, 180 = the back (the thumbs). The whole model is then stood upright for the page (reed up): the page's
// y = ROOT_Y - s. Every part is where oboe-shape.js has it (measured on a photograph of a real oboe), so this model and
// the flat drawing (oboe-2d.js) agree.
// The viewer (camera, labels, reflections, taking apart) and the geometry tools are the Virtual Clarinet's
// (clarinet-3d.js): copied here once; this is its own file now, so a fix there must be copied by hand.
// RUN sh _tools/build-bundle.sh AFTER EVERY EDIT (oboe-3d.bundle.js is what a page opened by double-click loads).

import * as THREE from './lib/three.module.min.js';
import { OrbitControls } from './lib/OrbitControls.js';
import './oboe-shape.js?v=2026-12-28';                                 // (the same stamp as in index.html: a new shape must never meet an old cached one)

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
 *  The studio
 * ------------------------------------------------------------------ */
// A product photographer's light tent for polished silver, written as one GLSL function of the direction looked in,
// in the camera's own frame (+z back toward the camera, +y up on the screen): the polished metal looks it up
// exactly, so reflections stay crisp at any zoom, and the set turns with the camera, like a turntable shot.
// The numbers are MEASURED from a maker's product photograph of a silver flute (the brightness down a plain stretch
// of tube, top edge to bottom edge, turned back into the brightness of the room in each direction): a tent that is
// light everywhere (no hot lamp: nothing clips to white), brightest high in front, a little dimmer round the
// camera, ONE narrow black slit a little below the camera (the crisp dark line along the tube that makes silver
// read as silver), an even lighter-grey floor, and dark behind the flute, so every outline is drawn with a thin
// dark edge against the pale page.
// The tent is zonal about the camera's line of sight (brightness by the angle away from the camera, upper and
// lower halves each with their own curve): a zonal room can only put smooth bands on tubes, balls and domes.
const STUDIO_GLSL = `
  float fsBand(float x, float a, float b, float e){ return smoothstep(a - e, a + e, x) * (1.0 - smoothstep(b - e, b + e, x)); }
  float fsUp(float r){
    const float X[13] = float[13](0.0, 12.0, 25.0, 40.0, 55.0, 72.0, 88.0, 104.0, 122.0, 136.0, 150.0, 164.0, 180.0);
    const float V[13] = float[13](0.90, 0.95, 1.06, 1.36, 1.6, 1.6, 1.3, 0.98, 0.80, 1.05, 0.85, 0.36, 0.22);
    float v = V[0];
    for (int i = 0; i < 12; i++) v = mix(v, V[i + 1], clamp((r - X[i]) / (X[i + 1] - X[i]), 0.0, 1.0));
    return v;
  }
  float fsDown(float r){
    const float X[13] = float[13](0.0, 8.0, 18.0, 28.0, 36.0, 44.0, 54.0, 70.0, 95.0, 112.0, 128.0, 148.0, 180.0);
    const float V[13] = float[13](0.90, 1.0, 1.08, 0.95, 0.7, 0.46, 0.3, 0.28, 0.4, 0.55, 0.5, 0.3, 0.15);
    float v = V[0];
    for (int i = 0; i < 12; i++) v = mix(v, V[i + 1], clamp((r - X[i]) / (X[i + 1] - X[i]), 0.0, 1.0));
    return v;
  }
  // Black wood and hard rubber are lit the way a photographer lights anything black and glossy: the room dark, and long
  // strip lights standing left and right of the camera. Polished black then shows as black, with a broad soft streak down
  // one side, a narrow one down the other, and a thin light edge from behind.
  float fsWood(vec3 d, float rough){
    d = normalize(d);
    // (across the room from its middle plane, not by the compass: on a slope - the cap, the bell's flare and lip - compass
    // bearings run together to a point, and the lights came out as V-shaped creases)
    float a = degrees(asin(clamp(d.x, -1.0, 1.0))), front = smoothstep(-0.12, 0.3, d.z);
    float e = 6.0 + 46.0 * rough;
    // (2026-12-28, after photo A: a tall soft light each side, the left one wider and stronger, each brightest along its
    // middle, so two pale lines run the length of the oboe and out along the bell's flare)
    float key = 0.5 * fsBand(a, -74.0, -40.0, e + 6.0) + 1.25 * fsBand(a, -62.0, -50.0, 0.7 * e);
    float rim = 0.45 * fsBand(a, 44.0, 70.0, e + 6.0) + 1.2 * fsBand(a, 54.0, 62.0, 0.7 * e);
    float edge = smoothstep(0.47, 0.96, -d.z);
    // (a slope - the cap's coves, the bell's flare - mirrors the streaks pinched to a point, which reads as a dent: there
    // the streaks fade out, and a slope that faces up shows a soft even light from above instead)
    float tall = 1.0 - 0.72 * smoothstep(0.2, 0.85, abs(d.y));
    return 0.05 + tall * (front * (3.0 * key + 1.4 * rim) + 0.4 * edge) + 0.3 * smoothstep(0.3, 0.9, d.y);
  }
  // The oboe's own room for its plating (FS_ROOM, 2026-12-28), laid out from photo A. The oboe has no big plated tube, only
  // slim rods, small balls, flat plates and spoons, and in the photograph all of them are nearly WHITE with ONE hard dark
  // line. So: white walls, brightest above and to the left; one black card low on the right, bent round the camera like
  // part of a ring, so an upright rod carries it as a dark line right of its middle and a level arm as one under its
  // ridge, with a bright strip hard behind it; and a narrow dark bar beside the lens, with a short one across its top:
  // the slate stripe (a T on the plain plate) that every flat face of the photograph shows, and the dot in every ball.
  #ifdef FS_ROOM
  uniform vec3 fsBar;                                                     // where the lens bar stands now (degrees across, up), and how near the black card may come (writeReflectors)
  vec3 fsRoom(vec3 d, float rough){
    d = normalize(d);
    float rho = degrees(acos(clamp(d.z, -1.0, 1.0)));                     // the angle away from the camera
    float a = degrees(atan(d.x, d.z)), el = degrees(asin(clamp(d.y, -1.0, 1.0)));
    float e = max(0.6, 0.5 * clamp(fwidth(rho), 0.0, 10.0)) + 60.0 * max(0.0, rough - 0.05);
    vec2 q = d.xy / max(1e-4, length(d.xy));
    float fw = clamp(fwidth(rho), 0.0, 30.0);
    float ul = smoothstep(-0.62, 0.78, dot(q, vec2(-0.27, 0.96)));          // 1 toward the upper left
    float v = mix(0.9, mix(0.5, 1.6, ul), smoothstep(5.0, 34.0, rho + 6.0 * dot(q, vec2(-0.5, 0.8)) * smoothstep(0.0, 8.0, rho)));
    // the walls are panels, not one sweep: a step of grey to each side, so a spoon shows the hard curved edge of a window
    #ifdef FS_TUBE
    e += 3.5;                                                             // (the joint rings: broad soft bands, one dark line; hard steps read as facets)
    #else
    v *= 1.0 - 0.22 * fsBand(a, -76.0, -44.0, 0.5 * e + 1.4) - 0.22 * fsBand(a, 38.0, 80.0, 0.5 * e + 1.4) - 0.1 * fsBand(a, -31.0, -19.0, 3.0 + e);
    #endif
    v *= mix(1.0, 0.6, smoothstep(88.0, 122.0, rho));
    // (seen whole, a rod is two or three pixels wide and its dark line, its outline and its white all fall into one: it went
    // mid grey, where a photograph of that size still shows silver. So the smaller a part is on the screen, the lighter the room)
    float sm = smoothstep(3.0, 14.0, fw);
    v = mix(v, max(v, 1.4), 0.55 * sm);
    vec3 c = v * mix(vec3(1.0, 0.965, 0.925), vec3(1.0, 0.993, 0.975), smoothstep(-0.6, 0.15, d.y));
    // the black card, low on the right, bent round into a thin line high on the left; the bright strip behind its thick side
    float k = 0.5 + 0.5 * dot(q, vec2(0.8, -0.6)), kk = smoothstep(0.42, 0.97, k), curv = smoothstep(0.1, 3.0, fw);                                       // (a wide step: fwidth jumps from one block of four pixels to the next, and a narrow one showed as dots on the small cups)
    float r0 = max(mix(66.0, 53.0, kk), fsBar.z * kk), r1 = r0 + mix(2.0, mix(12.0, 34.0, curv), kk);
    c = mix(c, vec3(1.7, 1.68, 1.65), kk * fsBand(rho, r1, r1 + 20.0, e));
    // (a flat face that happens to look straight at the card would go gunmetal all over: for those it is only a grey)
    c = mix(c, vec3(0.055, 0.056, 0.064), mix(0.04, 0.97, kk) * mix(0.8, 1.0, curv) * (1.0 - 0.25 * sm) * fsBand(rho, r0, r1, e));
    // beside the lens: the dark bar and its short crosspiece (only what is nearly flat shows them: in a ball they were a mark)
    // (it is carried round with the camera: the finger plates all face the front, so seen from az they mirror what stands at
    // -2 az, and wherever you look from the bar stands there)
    float ab = a - fsBar.x, eb = el - fsBar.y;
    float bar = fsBand(ab, 1.0, 8.0, 0.5 * e + 0.5) * fsBand(eb, -40.0, 5.0, 1.5 + e);
    bar = max(bar, 0.7 * fsBand(ab, -9.0, 17.0, 2.5 + e) * fsBand(eb, 3.0, 8.0, 1.2 + e));
    #ifdef FS_NOBAR
    bar = 0.0;                                                            // (the open ring's wide frame: the bar lay across it like a pane of glass)
    #endif
    c = mix(c, vec3(0.1, 0.115, 0.16), 0.9 * bar * (1.0 - smoothstep(0.9, 2.6, fw)));
    float back = 149.0 - 0.7 * min(fw, 12.0);
    c = mix(c, vec3(0.06, 0.063, 0.075), 0.85 * (1.0 - 0.2 * sm) * smoothstep(back - e, back + 7.0 + e, rho));        // dark behind: every part keeps a dark outline on the pale page
    return mix(c, vec3(0.8, 0.79, 0.77), smoothstep(0.12, 0.6, rough));
  }
  #endif
  vec3 fsStudio(vec3 d, float rough){
    #ifdef FS_ROOM
    return fsRoom(d, rough);
    #endif
    #ifdef FS_WOOD
    return vec3(0.93, 0.965, 1.08);                                        // (the wood has its own lights, fsWood; a little cool, as blackwood is)
    #endif
    d = normalize(d);
    float e = 1.2 + 70.0 * rough * rough + 25.0 * rough;
    float u = degrees(atan(d.y, d.z));                                   // 0 = toward the camera, 90 = up, ±180 = behind, -90 = down
    float s = degrees(asin(clamp(d.x, -1.0, 1.0)));                       // left / right
    float rho = degrees(acos(clamp(d.z, -1.0, 1.0)));                     // the angle away from the camera
    float up = smoothstep(-0.4, 0.4, d.y / max(1e-4, length(d.xy)));
    float v = mix(fsDown(rho), fsUp(rho), up);
    float strip = 1.5;
    #ifdef FS_METAL
    // Plated keys are shot in a harder set than the tube's tent: the softboxes far brighter (they burn out to white, as
    // in every product photo of a clarinet), the grey between them pulled down toward black, so a cup or a spatula breaks
    // into black and white bands instead of an even satin grey. (An outside judge measured photos: about a quarter of
    // the key's pixels under 35 %, a fifth to a half over 90 %; ours had neither.)
    #ifdef FS_TUBE
    // (the bass's plated neck and bell: big polished tubes, between the tent and the keys' hard set)
    // (a mirror: the lit side of the tent burns out to white, the floor and the far side go nearly black, so every tube
    // shows a hard dark band beside its highlight, as plated tubes do in product photographs)
    // (2026-11-20 b: lifted, the floor and far side a light grey rather than near black: an outside judge read the old
    // bell and bow as pewter beside the keys; the product photographs show them mostly white with thin dark lines)
    #ifdef FS_NECK
    v = 0.3 + 2.6 * smoothstep(0.4, 1.18, v);                            // (the slim neck keeps harder dark bands: lifted like the bell it vanished into the page)
    #else
    v = 0.5 + 2.4 * smoothstep(0.36, 1.12, v);
    #endif
    strip = 2.8;
    #else
    v = 0.05 + 2.7 * pow(smoothstep(0.45, 1.5, v), 1.3);
    strip = 3.2;
    #endif
    #endif
    #if defined( FS_BASS ) && !defined( FS_TUBE )
    // (the bass's broad flat plates and spoons face the camera squarely, where this set is only mid grey: a white card
    // round the lens, so a flat face shows white, as in the product photographs)
    v = mix(v, 1.55, 0.78 * (1.0 - smoothstep(4.0, 30.0, rho)));
    // (and a white table under the set: a spatula tipped a little down or aside mirrored the black floor whole and went
    // gunmetal; in the product photographs those faces are light)
    v = mix(v, 1.0, 0.6 * (1.0 - up) * smoothstep(22.0, 40.0, rho) * (1.0 - smoothstep(105.0, 150.0, rho)));
    #endif
    v = mix(v, 0.8, smoothstep(0.12, 0.6, rough));                        // a rough surface sees the tent's average
    vec3 white = vec3(1.0, 0.997, 0.985);
    vec3 c = white * v;
    // the floor behind and below: a little warm (the table), as the bottom edge of every photographed tube is
    c *= mix(vec3(1.0), vec3(1.0, 0.95, 0.89), (1.0 - up) * smoothstep(120.0, 165.0, rho));
    // the room's sides are dark (black flags left and right of the set), each with one tall strip light in it: a tube
    // seen at a slant, and the left and right shoulders of every cup and ball, mirror these, so they show dark with a
    // bright streak instead of the tent's even white
    float elev = degrees(asin(clamp(d.y, -1.0, 1.0)));
    float wall = smoothstep(50.0, 60.0 + e, abs(s)) * fsBand(elev, -52.0, 58.0, e + 6.0);
    #if defined( FS_TUBE ) && !defined( FS_NECK )
    wall *= 0.45;                                                        // (a big bell mirrors whole walls: only a grey there)
    #endif
    #if defined( FS_BASS ) && !defined( FS_TUBE )
    wall *= 0.5;                                                         // (the oboe's broad spatulas, turned a little aside, mirrored the black flags whole and went gunmetal)
    #endif
    c = mix(c, vec3(0.17, 0.172, 0.18), 0.9 * wall);
    c = mix(c, white * strip, fsBand(abs(s), 65.0, 74.0, 2.0 + e) * fsBand(elev, -38.0, 46.0, e + 3.0));
    // The dark band just ABOVE the camera (the black card over the lens): on a tube it is the narrow dark stripe just
    // above the middle, hard against the bright streak of the overhead light, which is what makes polished silver read
    // as silver. Above, not below: a cup's flat face, seen from a little above as the flute usually is, mirrors what
    // lies BELOW the camera, and must stay light. Its upper edge is crisp (its own ~1° edge, widened only as far as a
    // pixel needs so it never shimmers on a small flute), its lower edge soft.
    float fw = clamp(fwidth(u), 0.0, 8.0);
    float eT = max(0.8, 0.45 * fw) + 30.0 * rough, hi = max(23.0, 5.0 + 2.6 * fw);
    float band = smoothstep(5.0 - 3.0 - eT, 5.0 + 3.0 + eT, u) * (1.0 - smoothstep(hi - eT, hi + eT, u));
    #ifdef FS_TUBE
    band *= 0.8;                                                         // (the one crisp dark line down each plated tube)
    #endif
    #ifdef FS_BASS
    // (the bass's broad flat plates and spoons face the camera squarely: a full black card there turned every one dark grey)
    band *= 0.55;
    #endif
    c = mix(c, vec3(0.045, 0.047, 0.052), 0.96 * band * (1.0 - smoothstep(30.0, 50.0, abs(s))));
    // two tall black flags a little off the camera's line, left and right: every dome, rod and rolled edge then carries a
    // dark line beside its highlight, which is what makes plated keys read as metal against black wood
    #if defined( FS_TUBE ) && !defined( FS_NECK )
    // (the plated tubes: the flags narrower, so a bell's flare carries thin dark lines instead of broad smears)
    float flag = max(fsBand(s, 19.0, 25.0, 1.0 + e), fsBand(s, -37.0, -31.0, 1.0 + e)) * fsBand(elev, -60.0, 62.0, e + 5.0);
    #else
    float flag = max(fsBand(s, 15.0, 29.0, 1.5 + e), fsBand(s, -41.0, -27.0, 1.5 + e)) * fsBand(elev, -60.0, 62.0, e + 5.0);
    #endif
    c = mix(c, vec3(0.05, 0.05, 0.055), 0.9 * flag);
    return c;
  }`;

// The clarinet mirrored in itself (quality 'high'): the reflected ray is first tested against a short list of plain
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
    float tBest = 1e9, under = 0.0, wBest = 0.0, body = 0.0; vec3 nBest = vec3( 0.0, 0.0, 1.0 );
    for ( int i = 0; i < FS_N; i ++ ) {
      #if defined( FS_TUBE ) || defined( FS_WOOD )
      if ( i >= FS_NB ) break;                                           // (the bass's bell mirrors only the body: cups showed in it as stray ovals)
      #endif
      vec3 A = fsA[ i ].xyz; float r = fsA[ i ].w; vec3 U = fsB[ i ].xyz; float L = fsB[ i ].w;
      vec3 oc = P - A; float dU = dot( D, U ), oU = dot( oc, U );
      vec3 d2 = D - dU * U, o2 = oc - oU * U;
      float a = dot( d2, d2 ), b = dot( o2, d2 ), c = dot( o2, o2 ) - r * r, h = b * b - a * c;
      if ( h > 0.0 && a > 1e-6 ) {
        float t = ( - b - sqrt( h ) ) / a, sU = oU + t * dU;
        if ( t > 0.3 && t < tBest && sU > 0.0 && sU < L ) {
          float dmin = sqrt( max( 0.0, c + r * r - b * b / a ) );                 // how close the ray passes to the axis: soft near the outline
          tBest = t; nBest = ( o2 + t * d2 ) / r; under = 0.0; body = i < FS_NB ? 1.0 : 0.0; wBest = smoothstep( r, r * 0.82 - 0.4, dmin ) * smoothstep( 0.0, 0.8, sU ) * smoothstep( L, L - 0.8, sU ); }
      }
      if ( L < 20.0 && abs( dU ) > 1e-4 ) {
        float t0 = - oU / dU; vec3 q0 = o2 + t0 * d2;
        if ( dU > 0.0 && t0 > 0.3 && t0 < tBest && dot( q0, q0 ) < r * r ) { tBest = t0; nBest = - U; under = 1.0; body = 0.0; wBest = smoothstep( r, r - 1.0, length( q0 ) ); }
        float t1 = ( L - oU ) / dU; vec3 q1 = o2 + t1 * d2;
        if ( dU < 0.0 && t1 > 0.3 && t1 < tBest && dot( q1, q1 ) < r * r ) { tBest = t1; nBest = U; under = 0.0; body = 0.0; wBest = smoothstep( r, r - 1.0, length( q1 ) ); }
      }
    }
    vec3 miss = fsStudio( D, rough );
    #ifdef FS_WOOD
    miss *= fsWood( D, rough );
    #endif
    if ( tBest > 1e8 ) return miss;
    vec3 col = vec3( 0.86 ) * fsStudio( reflect( D, nBest ), rough + 0.05 );
    col = mix( col, vec3( 0.2, 0.2, 0.21 ), 0.85 * under );
    col = mix( col, mix( miss, vec3( 0.02 ) + 0.09 * fsStudio( reflect( D, nBest ), 0.3 ), 0.4 ), body );          // (0.62 before: a wide flat piece lying over the wood mirrored it whole and read as glass)
    return mix( miss, col, wBest * exp( - tBest / 160.0 ) * ( 1.0 - smoothstep( 0.15, 0.45, rough ) ) );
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
// A plain cylinder along x through (y, z)
function cylX(x0, x1, y, z, r, segs = 20) {
  return place(lathe([[x0, 0], [x0, r], [x1, r], [x1, 0]], { segs, crease: 30 }), V3(0, y, z), AX);
}
function ball(p, r, segs = 24) { const g = new THREE.SphereGeometry(r, segs, Math.max(8, segs >> 1)); g.translate(p.x, p.y, p.z); return g; }
// points round the tube at one x, from θ0 to θ1, the radius going from R0 to R1
function arcPts(x, th0, th1, R0, R1, n = 10) {
  const out = [];
  for (let k = 0; k <= n; k++) { const t = k / n; out.push(rad(x, th0 + (th1 - th0) * t, R0 + (R1 - R0) * smooth(0, 1, t))); }
  return out;
}
// a flat strap (wide along x) along a path
function strap(P, w, th, o = {}) { return sweep(P, 1, Object.assign({ up: AX, scaleN: w / 2, scaleB: th / 2, sq: 3.2, segs: 14, capA: true, capB: true }, o)); }
// a low lens-shaped touch piece: len along x, wid round the tube, standing on the tube at (x, θ, R)
function touchPad(x, th, R, len, wid, thick, o = {}) {
  // a lens: domed face, and a gently rounded back so it never shows a flat white disc from behind
  const prof = [[-0.25, 0], [-0.22, 0.5], [-0.1, 0.86], [0, 1], [0.5, 1], [0.78, 0.95], [0.9, 0.86], [1.0, 0.7], [1.14, 0.35], [1.2, 0]];
  const g = lathe(prof.map(([y, r]) => [y * thick, r]), { segs: 48, crease: 60 });
  if (o.sq && o.sq !== 2) {                       // square the outline up (a superellipse), keeping the domed section
    const q = g.attributes.position, nn = o.sq;
    for (let i = 0; i < q.count; i++) {
      const x = q.getX(i), z = q.getZ(i), r = Math.hypot(x, z); if (r < 1e-6) continue;
      const f = 0.86 / Math.pow(Math.pow(Math.abs(x / r), nn) + Math.pow(Math.abs(z / r), nn), 1 / nn);   // pushed out toward the corners, same direction
      q.setX(i, x * f); q.setZ(i, z * f);
    }
  }
  const n = nrm(th), t = tan(th), m = new THREE.Matrix4();
  const tilt = o.tilt || 0;      // lean it round the x axis (degrees): it then faces θ + tilt
  const nn = n.clone().applyAxisAngle(AX, -tilt * RAD), tt = t.clone().applyAxisAngle(AX, -tilt * RAD);
  m.makeBasis(AX.clone().multiplyScalar(len / 2), nn, tt.clone().multiplyScalar(-wid / 2));     // (x, out, -round: right-handed)
  m.setPosition(rad(x, th, R));
  g.applyMatrix4(m);
  g.computeVertexNormals();
  return g;
}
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
    for (let j = 1; j <= NR; j++) { const r = j / NR; prof.push([r * (1 - e), T / 2 + dome * (1 - r * r) * (1 - r * r)]); }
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

/* ------------------------------------------------------------------ *
 *  Small builders for the clarinet
 * ------------------------------------------------------------------ */
const withUV = g => { if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); return g; };
const X = g => place(g, V3(0, 0, 0), AX);                                  // a lathe written along the instrument
const disc = r => lathe([[0, r], [0, 0]], { segs: 32 });                   // a flat disc facing +Y
const rodSeg = (a, b, r, segs = 16) => sweep([a, b], r, { segs, capA: true, capB: true });
const interp = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) { const t = (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * t; } return T[T.length - 1][1]; };
const smoothProf = (pts, n) => new THREE.CatmullRomCurve3(pts.map(([y, r]) => V3(y, r, 0)), false, 'centripetal').getPoints(n).map(p => [p.x, p.y]);
// make a closed skin's triangles face away from the instrument's axis line through (y0, z0)
function faceAway(g, y0 = 0, z0 = 0) {
  g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal; let s = 0;
  for (let i = 0; i < p.count; i += 3) s += (p.getY(i) - y0) * n.getY(i) + (p.getZ(i) - z0) * n.getZ(i);
  if (s < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); }
  return withUV(g);
}
// Contact shading for the keywork (vertex colours, multiplied into the metal's reflection): whatever is close to the
// wood, and faces it, sits in its shade.
function contactShade(g) {
  const p = g.attributes.position, n = g.attributes.normal; if (!n) return g;
  const old = g.attributes.color, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), z = p.getZ(i), r = Math.hypot(y, z), R0 = RB(p.getX(i));
    let k = 1;
    if (r > 1e-3) { const fac = Math.max(0, -(n.getY(i) * y + n.getZ(i) * z) / r), near = 1 - smooth(R0 + 0.3, R0 + 5, r); k = Math.max(0.1, 1 - 0.45 * near * (0.4 + 0.6 * fac) - 0.22 * fac * (1 - smooth(R0 + 5, R0 + 11, r))); }
    if (old) k *= old.getX(i);
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
// a ring key: y = 0 at its underside
function ringGeo(R, r) {
  const m = (R + r) / 2;
  return lathe([[0, r + 0.2], [0, R - 0.3], [0.35, R], [1.0, R], [1.45, R - 0.3], [1.6, m + 0.3], [1.6, m - 0.3], [1.45, r + 0.3], [1.0, r], [0.35, r], [0, r + 0.2]], { segs: 56, crease: 50 });
}
// a plain finger hole: a dark patch lying on the wood itself
function holePatch(s, th, r) {
  const pos = [], idx = [], N = 36, K = 4, R = RB(s) + 0.1;
  const at = (rr, a) => rad(s + rr * Math.cos(a), th + rr * Math.sin(a) / R / RAD, R);
  const c = at(0, 0); pos.push(c.x, c.y, c.z);
  for (let k = 1; k <= K; k++) for (let j = 0; j < N; j++) { const q = at(r * k / K, j / N * Math.PI * 2); pos.push(q.x, q.y, q.z); }
  for (let j = 0; j < N; j++) idx.push(0, 1 + j, 1 + (j + 1) % N);
  for (let k = 0; k < K - 1; k++) for (let j = 0; j < N; j++) { const a = 1 + k * N + j, b = 1 + k * N + (j + 1) % N; idx.push(a, a + N, b, b, a + N, b + N); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
// a pad cup: y = 0 at the pad's face, a low dome above
// (2026-11-19 c: a straight wall ~2 mm, a small rolled shoulder, then a shallow cone of ~9° to the point where the arm
// ends, as on real cups; they were low domes)
const cupWall = r => 1.6 + 0.05 * r + (r > 7 ? 0.7 : 0);
const cupH = r => cupWall(r) + 0.25 + (r > 7 ? 0.17 : 0.11) * (r - 0.45);
function cupGeo(r) {
  const hw = cupWall(r), c0 = hw + 0.25;
  const top = []; for (let k = 1; k <= 8; k++) { const f = 1 - k / 8; top.push([c0 + (cupH(r) - c0) * (r > 7 ? 1 - f * f : 1 - Math.pow(f, 1.5) * (1.5 - 0.5 * f)), (r - 0.45) * f]); }
  return lathe([[0.2, r - 0.55], [0, r - 0.2], [0.25, r], [hw - 0.15, r], [hw, r - 0.1], [hw + 0.15, r - 0.28], [c0, r - 0.45], ...top], { segs: 64, crease: 35 });
}
function cupGeoOld(r) {
  const h = 1.3 + 0.3 * r;
  return lathe([[0.2, r - 0.55], [0, r - 0.2], [0.25, r], [h * 0.56, r], [h * 0.72, r * 0.975], [h * 0.84, r * 0.9], [h * 0.93, r * 0.74], [h * 0.99, r * 0.45], [h * 1.04, 0]], { segs: 56, crease: 45 });
}
const padGeo = r => {
  const g = lathe([[-0.95, 0], [-0.95, r - 0.75], [-0.75, r - 0.4], [0.25, r - 0.4], [0.25, 0]], { segs: 40, crease: 50 }), p = g.attributes.position, nn = g.attributes.normal, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const face = nn.getY(i) < -0.9; col[i * 3] = face ? 0.2 : 1; col[i * 3 + 1] = face ? 0.17 : 1; col[i * 3 + 2] = face ? 0.15 : 1; }   // (its face is in its own cup's shade)
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
};
// Cork, thread and cane are small matt things in an evenly lit tent: without a shade of their own they are flat patches.
// This paints one on (a light from the upper left, in front), over any colour the piece already has.
const BAKE_L = V3(-0.5, -0.42, 0.76).normalize();
function bakeShade(g) {
  const nn = g.attributes.normal; if (!nn) return g;
  const old = g.attributes.color, col = new Float32Array(nn.count * 3);
  for (let i = 0; i < nn.count; i++) { const h = (nn.getX(i) * BAKE_L.x + nn.getY(i) * BAKE_L.y + nn.getZ(i) * BAKE_L.z) * 0.5 + 0.5, f = 0.5 + 0.58 * h * h; for (let c = 0; c < 3; c++) col[i * 3 + c] = f * (old ? old.array[i * 3 + c] : 1); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
// the tone hole's raised seat, cut in the wood: y = 0 at the pad's face
const seatGeo = r => lathe([[-5, r * 0.7], [-1.25, r * 0.7], [-1.0, r * 0.63], [-1.0, r * 0.52], [-1.7, r * 0.46]], { segs: 40, crease: 40 });
const seatH = (r, s) => Math.max(1.9, RB(s) - Math.sqrt(Math.max(1, RB(s) * RB(s) - 0.49 * r * r)) + 1.3);
// a post: foot on the wood, pillar, a ball round the rod's end
function post(s, th, R, o = {}) {
  const n = nrm(th), a = rad(s, th, RB(s) - 0.4), b = rad(s, th, R), L = b.distanceTo(a);
  // (the ball heads ~5 mm across, as on real posts: an outside judge found the old 3.5 mm ones read as pipe ends)
  return [place(lathe([[0, 0], [0, 2.4], [0.9, 2.2], [1.7, 1.55], [Math.max(1.8, L - 0.5), 1.55], [L, 0]], { segs: 20 }), a, n), ball(b, Math.max(2.5, (o.ball || 2.25) * 1.1), 28)];
}
// an arm round the tube at one place along it, from (th0, R0) to (th1, R1), never lower than `clear` above the wood
function armArc(s, th0, R0, th1, R1, w, t, o = {}) {
  while (th0 - th1 > 180) th0 -= 360; while (th1 - th0 > 180) th0 += 360;
  const n = 16, P = [];
  for (let k = 0; k <= n; k++) { const u = k / n; P.push(rad(s, th0 + (th1 - th0) * u, Math.max(RB(s) + (o.clear || 1.3), R0 + (R1 - R0) * smooth(0, 1, u) + (o.hump || 0) * Math.sin(Math.PI * u)))); }
  return sweep(P, o.taper || 1, { up: AX, scaleN: w / 2, scaleB: t / 2, sq: o.sq || 5, segs: 22, capA: true, capB: true });
}
// a flat lever along a path drawn on the instrument: [[dx, s, lift], ...]
function lever(path, w, t, o = {}) {
  const tm = o.thMax || 62, P = spline(path.map(([dx, s, h]) => wrap(dx, s, h, tm)), o.n || 36), a = path[0];
  return sweep(P, o.taper || 1, { up: nrm(wrapTh(a[0], a[1], a[2], tm)), scaleN: t / 2, scaleB: w / 2, sq: 5, segs: 22, capA: true, capB: true });
}
// the same, given round the tube: [[th, R, s], ...]
function leverP(path, w, t, o = {}) {
  const P = spline(path.map(([th, R, s]) => rad(s, th, R)), o.n || 40);
  return sweep(P, o.taper || 1, { up: nrm(o.face != null ? o.face : path[0][0]), scaleN: t / 2, scaleB: w / 2, sq: 5, segs: 22, capA: true, capB: true });
}
// a touch plate with the outline the drawing gives it ([[dx, s], ...]), lying `lift` mm off the wood
function plate(pts, lift, o = {}) {
  let cu = 0, cv = 0; for (const [u, v] of pts) { cu += u; cv += v; }
  const c = o.c || [cu / pts.length, cv / pts.length], L = typeof lift === 'function' ? lift : () => lift, tm = o.thMax || 62;
  return plateGeo(pts, c, (u, v, h) => wrap(u, v, L(u, v) + h, tm), Object.assign({ thick: 1.5, dome: 0.45, edge: 0.16 }, o));
}
// a flat touch plate with the drawing's outline, lying in its own plane: through (c, z0), facing `face` degrees round
// from the front (its ends may droop a little: bow)
function flat(pts, c, z0, face, o = {}) {
  const n = nrm(face), t = tan(face), k = 1 / Math.cos(face * RAD), bow = o.bow || 0;
  return plateGeo(pts, c, (u, v, h) => { const d = (u - c[0]) * k; return V3(v, c[0], z0).addScaledVector(t, d).addScaledVector(n, h - bow * d * d); }, Object.assign({ thick: 1.7, dome: 0.45, edge: 0.3 }, o));
}
// A teardrop outline in the drawing's [dx, s]: A = the round end, B = the neck ([dx, s]); widest at wf of the length
function tearXY(A, B, w, wn, wf = 0.28) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], e = [-d[1], d[0]], aW = wf * L;
  const hw = a => a <= aW ? w / 2 * Math.sqrt(Math.max(0, 1 - Math.pow((aW - a) / aW, 2))) : wn / 2 + (w - wn) / 2 * (1 + Math.cos(Math.PI * clamp((a - aW) / (L - aW), 0, 1))) / 2;
  const P = (a, b) => [A[0] + d[0] * a + e[0] * b, A[1] + d[1] * a + e[1] * b], R = [], Lf = [];
  for (let k = 1; k <= 9; k++) { const a = aW - aW * Math.cos(k / 9 * Math.PI / 2); R.push(P(a, hw(a))); Lf.push(P(a, -hw(a))); }
  for (let k = 1; k <= 10; k++) { const a = aW + (L - aW) * k / 10; R.push(P(a, hw(a))); Lf.push(P(a, -hw(a))); }
  const dish = (u, v, depth) => { const x = u - A[0], y = v - A[1], a = x * d[0] + y * d[1], b = x * e[0] + y * e[1], q = clamp(Math.abs(b) / Math.max(0.3, hw(clamp(a, 0, L))), 0, 1); return -depth * (1 - q * q) * smooth(0, aW, a) * (1 - smooth(aW + 1, L - 1, a)); };
  const crown = (u, v, h) => { const x = u - A[0], y = v - A[1], a = x * d[0] + y * d[1], b = x * e[0] + y * e[1], q = clamp(Math.abs(b) / Math.max(0.3, hw(clamp(a, 0, L))), 0, 1); return h * (1 - q * q) * (1 - 0.6 * smooth(aW, L, a)); };
  return { pts: [P(0, 0), ...R, P(L + 0.5, 0), ...Lf.reverse()], centre: P(aW, 0), dish, crown };
}

// A mushroom button: a smooth elliptical dome (len along the instrument, wid across, H tall) on a rolled underside, its
// base at (s, th, R), facing faceTh. (Its tip's normals are set outright: a lathe's apex otherwise shows a faceted star.)
function domePad(s, th, R, len, wid, H, faceTh) {
  const yR = 0.32 * H, prof = [[0, 0], [0, 0.5]];
  for (let k = 1; k <= 6; k++) { const a = k / 6 * Math.PI / 2; prof.push([yR * (1 - Math.cos(a)), 0.5 + 0.5 * Math.sin(a)]); }
  for (let k = 1; k <= 18; k++) { const a = k / 18 * Math.PI / 2; prof.push([yR + (H - yR) * Math.sin(a), Math.cos(a)]); }
  const g = lathe(prof, { segs: 72, crease: 80 }), nn = nrm(faceTh), m = new THREE.Matrix4(), base = rad(s, th, R);
  m.makeBasis(AX.clone().multiplyScalar(len / 2), nn, tan(faceTh).multiplyScalar(-wid / 2)); m.setPosition(base);
  g.applyMatrix4(m); g.computeVertexNormals();
  const apex = base.clone().addScaledVector(nn, H), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i) - apex.x) + Math.abs(p.getY(i) - apex.y) + Math.abs(p.getZ(i) - apex.z) < 1e-3) n.setXYZ(i, nn.x, nn.y, nn.z);
  return g;
}
// A mushroom cap: a disc len × wid with a flat underside, a short upright rim and a low domed face, H thick, its base
// centre at `base`, facing faceTh (the side keys' touches)
function capPad(base, faceTh, len, wid, H) {
  const rim = 0.9, prof = [[0, 0], [0, 0.88], [0.08, 0.96], [0.22, 0.995], [0.4, 1.0], [rim, 1.0]];
  for (let k = 1; k <= 16; k++) { const a = k / 16 * Math.PI / 2; prof.push([rim + (H - rim) * Math.sin(a), Math.cos(a)]); }
  const g = lathe(prof, { segs: 72, crease: 70 }), nn = nrm(faceTh), m = new THREE.Matrix4();
  m.makeBasis(AX.clone().multiplyScalar(len / 2), nn, tan(faceTh).multiplyScalar(-wid / 2)); m.setPosition(base);
  g.applyMatrix4(m); g.computeVertexNormals();
  const apex = base.clone().addScaledVector(nn, H), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i) - apex.x) + Math.abs(p.getY(i) - apex.y) + Math.abs(p.getZ(i) - apex.z) < 1e-3) n.setXYZ(i, nn.x, nn.y, nn.z);
  return g;
}
// a flat bar along a path given outright: [[dx, s, z], ...], its face turned `face` degrees round from the front
function leverZ(path, w, t, face, o = {}) {
  const P = spline(path.map(([dx, s, z]) => V3(s, dx, z)), o.n || 60);
  return sweep(P, o.taper || 1, { up: nrm(face), scaleN: t / 2, scaleB: w / 2, sq: o.sq || 5, segs: 22, capA: true, capB: true });
}
// fine pores along the grain: lighter and darker streaks (colour and roughness)
function grainTexture() {
  // (2026-11-19 b: fewer, softer, uneven streaks over a few broad tonal bands, and no roughness map: the old even hairlines,
  // also driving the roughness, read as brushed metal)
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#b6b6b6'; g.fillRect(0, 0, 512, 128);
  g.filter = 'blur(5px)';
  for (let i = 0; i < 55; i++) { const x = rnd() * 512, w = 8 + rnd() * 34, v = 140 + Math.floor(rnd() * 90); g.fillStyle = `rgba(${v},${v},${v},${(0.12 + rnd() * 0.14).toFixed(2)})`; g.fillRect(x, -10, w, 148); g.fillRect(x - 512, -10, w, 148); }
  g.filter = 'blur(0.7px)';
  for (let i = 0; i < 520; i++) {
    const x = rnd() * 512, w = 0.6 + rnd() * rnd() * 2.6, dark = rnd() < 0.8, v = dark ? 70 + Math.floor(rnd() * 70) : 200 + Math.floor(rnd() * 40), y = rnd() * 128, h = 8 + rnd() * rnd() * 110;
    g.fillStyle = `rgba(${v},${v},${v},${(0.1 + rnd() * 0.24).toFixed(2)})`; g.fillRect(x, y, w, h); g.fillRect(x, y - 128, w, h);
  }
  g.filter = 'none';
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1); t.anisotropy = 4;
  return t;
}

/* ------------------------------------------------------------------ *
 *  The oboe: where things lie (all from oboe-shape.js)
 * ------------------------------------------------------------------ */
const S = globalThis.OboeShape;
const ROOT_Y = 275;                                                      // the page's y of the top of the cap (s = 0)
const RB = s => S.R(s);                                                  // the body's radius down the instrument
const rad = (x, th, R) => V3(x, R * Math.sin(th * RAD), R * Math.cos(th * RAD));
const nrm = th => V3(0, Math.sin(th * RAD), Math.cos(th * RAD));          // outward, round the tube
const tan = th => V3(0, Math.cos(th * RAD), -Math.sin(th * RAD));         // round the tube, toward larger θ
const wrapTh = (dx, s, h = 0, thMax = 62) => clamp(Math.asin(clamp(dx / (RB(s) + h), -1, 1)) / RAD, -thMax, thMax);
function wrap(dx, s, h = 0, thMax = 62) {
  const Rk = RB(s) + h, m = Rk * Math.sin(thMax * RAD);
  if (Math.abs(dx) <= m) return rad(s, Math.asin(dx / Rk) / RAD, Rk);
  const sg = Math.sign(dx), th = sg * thMax;
  return rad(s, th, Rk).addScaledVector(tan(th), sg * (Math.abs(dx) - m) / Math.cos(thMax * RAD));
}
// A point of the drawing (u across, s down, h above the wood) where the shape file's depth rule puts it; and the way
// out from the wood there. A piece on the BACK is given as the back photograph shows it (v = -u), and lands behind.
// (One surface, HREF above the wood, is where the arms ride; a height is measured off it along its own normal, so a
// piece keeps its thickness where the surface leaves the tube for the side.)
const HREF = 2.3;
const frontOut = (u, s) => { const e = 0.25, t = V3(0, 2 * e, S.zOf(u + e, s, HREF) - S.zOf(u - e, s, HREF)).normalize(); return V3(0, -t.z, t.y); };
const front3 = (u, s, h = 0) => V3(s, u, S.zOf(u, s, HREF)).addScaledVector(frontOut(u, s), h - HREF);
const back3 = (v, s, h = 0) => { const p = front3(v, s, h); return V3(p.x, -p.y, -p.z); };
const backOut = (v, s) => { const n = frontOut(v, s); return V3(0, -n.y, -n.z); };

/* ------------------------------------------------------------------ *
 *  Small builders for the oboe
 * ------------------------------------------------------------------ */
// a lens-shaped loft through cross-sections [{ x, hw, ht }] (half width across, half thickness front to back): the reed's cane
function loft(sections, n = 44, pw = 1.5) {
  const pos = [], idx = [];
  for (const q of sections) for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pos.push(q.x, q.hw * Math.sign(c) * Math.pow(Math.abs(c), 0.8), q.ht * Math.sign(s) * Math.pow(Math.abs(s), pw)); }
  for (let i = 0; i < sections.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n, c = a + n, d = b + n; idx.push(a, b, c, b, d, c); }
  const cap = (i, flip) => { const base = pos.length / 3; pos.push(sections[i].x, 0, 0); for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; if (flip) idx.push(base, b, a); else idx.push(base, a, b); } };
  cap(0, true); cap(sections.length - 1, false);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  return faceAway(g);
}
// a flat outline [[y, x], ...] pushed straight through from zA to zB (the thumb rest's ledge): hard edges
function prism(outline, zA, zB, to3) {
  const pos = [], N = outline.length, put = p => pos.push(p.x, p.y, p.z);
  const A = outline.map(([u, s]) => to3(u, s, zA)), B = outline.map(([u, s]) => to3(u, s, zB));
  const cA = A.reduce((m, p) => m.add(p), V3()).multiplyScalar(1 / N), cB = B.reduce((m, p) => m.add(p), V3()).multiplyScalar(1 / N);
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; put(A[i]); put(B[i]); put(A[j]); put(A[j]); put(B[i]); put(B[j]); put(cA); put(A[i]); put(A[j]); put(cB); put(B[j]); put(B[i]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  // facing out from its own middle?
  const mid = cA.clone().add(cB).multiplyScalar(0.5), p = g.attributes.position, nn = g.attributes.normal; let sum = 0;
  for (let i = 0; i < p.count; i += 3) sum += (p.getX(i) - mid.x) * nn.getX(i) + (p.getY(i) - mid.y) * nn.getY(i) + (p.getZ(i) - mid.z) * nn.getZ(i);
  if (sum < 0) { for (let i = 0; i < p.count; i += 3) { const a = [p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)]; p.setXYZ(i + 1, p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2)); p.setXYZ(i + 2, a[0], a[1], a[2]); } g.computeVertexNormals(); }
  return withUV(g);
}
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
// A long touch (a spoon, a leaf, a button with a neck): cut across, station by station, along the line between its two
// farthest points, each cut a rounded slab with a crowned top. One smooth skin from tip to tip: a fan from the middle
// (plateGeo) folds where an outline narrows into a neck. map(u, v, h) as for plateGeo; corners (a third value of 1) keep
// a square end.
function leafGeo(pts, map, o = {}) {
  const T = o.thick || 1.6, dome = o.dome || 0, ol = new THREE.CatmullRomCurve3(pts.map(([u, v]) => V3(u, v, 0)), true, 'centripetal').getSpacedPoints(260).slice(0, 260).map(q => [q.x, q.y]);
  let A = ol[0], B = ol[1], best = 0; for (let i = 0; i < ol.length; i += 2) for (let j = i + 2; j < ol.length; j += 2) { const d = (ol[i][0] - ol[j][0]) ** 2 + (ol[i][1] - ol[j][1]) ** 2; if (d > best) { best = d; A = ol[i]; B = ol[j]; } }
  const L = Math.sqrt(best), ax = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nn = [-ax[1], ax[0]], cut = t => {
    let lo = 1e9, hi = -1e9;
    for (let i = 0; i < ol.length; i++) { const p = ol[i], q = ol[(i + 1) % ol.length], a = (p[0] - A[0]) * ax[0] + (p[1] - A[1]) * ax[1] - t, b = (q[0] - A[0]) * ax[0] + (q[1] - A[1]) * ax[1] - t; if (a * b > 0) continue; const f = Math.abs(a - b) < 1e-9 ? 0 : a / (a - b), x = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], v = (x[0] - A[0]) * nn[0] + (x[1] - A[1]) * nn[1]; lo = Math.min(lo, v); hi = Math.max(hi, v); }
    return lo > hi ? null : [lo, hi];
  };
  const N = 64, M = 30, St = [];
  for (let i = 0; i <= N; i++) { const t = L * (0.5 - 0.5 * Math.cos(Math.PI * (0.004 + 0.992 * i / N))), c = cut(t); if (c) St.push([t, (c[0] + c[1]) / 2, Math.max(0.05, (c[1] - c[0]) / 2)]); }
  // (evened along the length, so no station stands proud of its neighbours)
  for (let pass = 0; pass < 2; pass++) { const c = St.map(q => q.slice()); for (let i = 2; i < St.length - 2; i++) for (const k of [1, 2]) St[i][k] = (c[i - 1][k] + 2 * c[i][k] + c[i + 1][k]) / 4; }
  const W = Math.max(...St.map(q => q[2])), pos = [], idx = [];
  for (const [t, m, hw] of St) {
    const k = Math.min(1, hw / (W * 0.8)), end = Math.min(1, hw / 0.9), full = dome * k * (2 - k), th = T / 2 * (0.35 + 0.65 * end);
    for (let j = 0; j < M; j++) {
      const a = j / M * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), v = Math.sign(c) * Math.pow(Math.abs(c), 0.72), e = Math.pow(Math.abs(sn), 0.42);
      const h = (sn >= 0 ? th * e + full * Math.pow(1 - v * v, 1.15) : -th * e) + (o.twist ? hw * v * Math.tan(o.twist * RAD * (2 * t / L - 1)) : 0), y = m + hw * v, P = map(A[0] + ax[0] * t + nn[0] * y, A[1] + ax[1] * t + nn[1] * y, h);
      pos.push(P.x, P.y, P.z);
    }
  }
  const S2 = St.length;
  for (let i = 0; i < S2 - 1; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M, c = a + M, d = b + M; idx.push(a, b, c, b, d, c); }
  for (const [i, flip] of [[0, true], [S2 - 1, false]]) { const base = pos.length / 3, [t, m] = St[i], P = map(A[0] + ax[0] * t + nn[0] * m, A[1] + ax[1] * t + nn[1] * m, 0); pos.push(P.x, P.y, P.z); for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; if (flip) idx.push(base, b, a); else idx.push(base, a, b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mid = (S2 >> 1) * M + (M >> 2), up = map(A[0] + ax[0] * L / 2, A[1] + ax[1] * L / 2, 1).sub(map(A[0] + ax[0] * L / 2, A[1] + ax[1] * L / 2, 0)), n0 = V3().fromBufferAttribute(g.attributes.normal, mid);
  if (n0.dot(up) < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); }
  return withUV(g);
}
const LEAVES = new Set(['RC', 'REb', 'RCs', 'LGs', 'LB', 'LBb', 'LEb', 'RGs', 'OCT3', 'OCT2', 'FK', 'TRD', 'TRC', 'UBACK', 'UFIX']);
// the outline of a rectangle with rounded corners, as points for plateGeo
const roundRect = (u0, u1, s0, s1, r = 0.45) => { const a = Math.min(u0, u1), b = Math.max(u0, u1), out = [];
  for (const [x0, y0, x1, y1] of [[a + r, s0, b - r, s0], [b, s0 + r, b, s1 - r], [b - r, s1, a + r, s1], [a, s1 - r, a, s0 + r]]) for (let k = 0; k <= 3; k++) out.push([x0 + (x1 - x0) * k / 3, y0 + (y1 - y0) * k / 3]);
  return out; };
// a finger plate: y = 0 at the pad's face under it; a low disc with a turned rim and a gently domed face.
// perf = its small hole, ring = an open ring
function plateLathe(r, o = {}) {
  if (o.ring) { const a = r - 0.55, b = o.ring + 1.9, g1 = a - (a - b) / 3, g2 = a - 2 * (a - b) / 3;
    return lathe([[0, o.ring + 0.5], [0, r - 0.25], [0.25, r], [0.95, r], [1.2, r - 0.18], [1.36, a], [1.36, g1 + 0.07], [1.26, g1], [1.36, g1 - 0.07], [1.36, g2 + 0.07], [1.26, g2], [1.36, g2 - 0.07], [1.36, b], [1.2, o.ring + 1.55], [1.2, o.ring + 0.95], [1.08, o.ring + 0.35], [0.7, o.ring], [0, o.ring]], { segs: 48, crease: 38 }); }
  const c = o.perf || 0, top = [];
  for (let k = 0; k <= 8; k++) { const f = k / 8, rr = (r - 0.55) + (c - (r - 0.55)) * f; top.push([1.36 + 0.3 * (1 - Math.pow(1 - f, 2)), Math.max(c, rr)]); }
  const prof = [[0.2, r - 0.6], [0, r - 0.25], [0.25, r], [0.95, r], [1.2, r - 0.18], ...top];
  if (c) prof.push([1.3, c * 0.92], [0.5, c * 0.92]);
  return lathe(prof, { segs: 48, crease: 38 });
}
// a round or oval outline, as points
const oval = (u, s, rx, ry, n = 28) => { const out = []; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; out.push([u + rx * Math.cos(a), s + ry * Math.sin(a)]); } return out; };
// a small cheese-head screw standing at p, pointing along n: its head and the slot across it
function screwGeo(p, n, r) {
  const head = place(lathe([[0, 0], [0, r], [0.55, r], [0.8, r * 0.82], [0.9, r * 0.5], [0.9, 0]], { segs: 20, crease: 40 }), p, n);
  const a = Math.abs(n.x) < 0.9 ? AX : AY, s1 = a.clone().addScaledVector(n, -a.dot(n)).normalize().applyAxisAngle(n, 0.6), s2 = n.clone().cross(s1);
  const slot = new THREE.BoxGeometry(r * 1.7, 0.34, 0.3), m = new THREE.Matrix4().makeBasis(s1, s2, n);
  m.setPosition(p.clone().addScaledVector(n, 0.82)); slot.applyMatrix4(m);
  return { head, slot };
}
// a block: du across, ds along, t thick, lying on the surface at (u, s) with its face along n
function blockGeo(c, n, ds, du, t) {
  const g = new THREE.BoxGeometry(ds, du, t), across = V3(0, n.z, -n.y).normalize(), m = new THREE.Matrix4().makeBasis(AX, across, n);
  m.setPosition(c); g.applyMatrix4(m);
  return g;
}

function buildOboe() {
  const root = new THREE.Group(); root.name = 'oboe'; root.rotation.z = -Math.PI / 2; root.position.y = ROOT_Y;
  const grain = grainTexture();
  const M = {
    silver: new THREE.MeshPhysicalMaterial({ color: 0xeeeeec, metalness: 1, roughness: 0.05, vertexColors: true }),
    satin: new THREE.MeshPhysicalMaterial({ color: 0xdfe0e2, metalness: 1, roughness: 0.22 }),
    wood: new THREE.MeshPhysicalMaterial({ color: 0x241f25, vertexColors: true, metalness: 0, roughness: 0.6, map: grain, bumpMap: grain, bumpScale: 0.7, clearcoat: 0.42, clearcoatRoughness: 0.11, envMapIntensity: 1.25, specularColor: new THREE.Color(0xdfe6ff) }),
    ring: new THREE.MeshPhysicalMaterial({ color: 0xeeeeec, metalness: 1, roughness: 0.05 }),
    bore: new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, side: THREE.DoubleSide }),          // (its own shade, painted on: darker the deeper in)
    dark: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.95, metalness: 0, envMapIntensity: 0.12, side: THREE.DoubleSide }),
    pad: new THREE.MeshStandardMaterial({ color: 0xc9995e, roughness: 0.85, metalness: 0, envMapIntensity: 0.8, vertexColors: true }),
    cork: new THREE.MeshStandardMaterial({ color: 0xcfa36c, roughness: 0.9, metalness: 0, envMapIntensity: 0.6, vertexColors: true }),
    cane: new THREE.MeshStandardMaterial({ color: 0xfff3dc, roughness: 0.62, metalness: 0, envMapIntensity: 2.7, vertexColors: true }),
    thread: new THREE.MeshStandardMaterial({ color: 0xc8291f, roughness: 0.8, metalness: 0, envMapIntensity: 1.6, vertexColors: true }),
  };
  M.silver.name = 'silver'; M.ring.name = 'ring';
  // Four pieces, so the oboe can be taken apart: reed, upper joint, lower joint, bell.
  const JOINTS = ['reed', 'upper', 'lower', 'bell'];
  const jointOf = s => s < 0 ? 'reed' : S.jointOf(s);
  const joints = {}, statics = {};
  for (const j of JOINTS) {
    joints[j] = new THREE.Group(); joints[j].name = 'joint:' + j; root.add(joints[j]);
    statics[j] = {}; for (const k of Object.keys(M)) statics[j][k] = [];
  }
  const addTo = (j, mat, ...gs) => { for (const g of gs) { withUV(g); if (mat === 'silver' && !g.userData.plain) contactShade(g); if (mat === 'cork' || mat === 'thread' || mat === 'cane') bakeShade(g); statics[j][mat].push(g); } };
  const plain = g => { g.userData.plain = true; return g; };
  const dense = (prof, step) => { const out = [prof[0]]; for (let i = 1; i < prof.length; i++) { const [y0, r0] = prof[i - 1], [y1, r1] = prof[i], n = Math.max(1, Math.round(Math.abs(y1 - y0) / step)); for (let k = 1; k <= n; k++) out.push([y0 + (y1 - y0) * k / n, r0 + (r1 - r0) * k / n]); } return out; };
  const outer = (a, b) => [[a, RB(a)], ...S.profile.filter(p => p[0] > a && p[0] < b), [b, RB(b)]];

  // ---- the reed: two blades of cane tied on a staple, the thread over it, the cork that goes into the cap ----
  {
    const R = S.reed, sec = [], bark = R.thread[0] - 6.4;
    for (let s = R.tip; s <= R.thread[0] + 1.2; s += 0.3) {
      const x = Math.min(s, R.thread[0]);
      // the corners of the tip are rounded off; the blades thicken from a slit at the tip to the staple's oval, with a small
      // step where the scrape begins under the bark
      const edge = 1 - 0.42 * Math.pow(Math.max(0, 1 - (x - R.tip) / 1.5), 2.6);
      sec.push({ x: s, hw: interp(R.cane, x) * edge, ht: Math.max(0.16, interp(R.thick, x)) + 0.1 * smooth(bark - 0.6, bark + 0.4, x) });
    }
    const cane = loft(sec, 72, 1.35);
    {
      // the bark near the thread a shiny deep straw, ending in the V the knife leaves; the scrape above it paler, with a
      // spine, two darker channels beside it and a thin, almost white tip; fine fibres all the way
      const p = cane.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), tipC = new THREE.Color(0xfff6d2), heart = new THREE.Color(0xf1d692), chan = new THREE.Color(0xd9b264), barkC = new THREE.Color(0xd9a13e);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), w = Math.max(0.5, interp(R.cane, x)), f = Math.abs(y) / w;
        c.copy(heart).lerp(chan, 0.55 * Math.exp(-Math.pow((f - 0.5) / 0.2, 2)) * smooth(R.tip + 5, R.tip + 10, x));
        c.lerp(tipC, 1 - smooth(R.tip + 3.4 - 1.6 * (1 - f), R.tip + 5.4 - 1.6 * (1 - f), x));
        c.lerp(barkC, smooth(-0.32, 0.32, x - (bark - 1.8 + 2.9 * Math.pow(f, 2.1) + 0.16 * Math.sin(y * 11 + 2) * Math.sin(y * 4.3))));
        c.lerp(tipC, 0.4 * Math.exp(-Math.pow(f / 0.13, 2)) * smooth(R.tip + 6, R.tip + 11, x) * (1 - smooth(bark - 4, bark - 1.5, x)));
        const k = (1 + 0.07 * Math.sin(y * 23) * Math.sin(y * 9.7 + 1) - 0.1 * Math.pow(f, 4)) * (1 - 0.42 * smooth(0.955, 1.0, f) * smooth(R.tip + 1, R.tip + 6, x));
        col[i * 3] = c.r * k; col[i * 3 + 1] = c.g * k; col[i * 3 + 2] = c.b * k;
      }
      cane.setAttribute('color', new THREE.BufferAttribute(col, 3));
    }
    addTo('reed', 'cane', cane);
    addTo('reed', 'dark', loft([{ x: R.tip - 0.03, hw: 2.7, ht: 0.075 }, { x: R.tip + 0.3, hw: 2.6, ht: 0.06 }], 40, 1.2));      // the slit between the two blades
    // the thread: about two dozen turns, each a round ridge with a dark line between it and the next
    const th = [[R.thread[0] - 0.75, 0], [R.thread[0] - 0.75, 1.75], [R.thread[0] - 0.5, 2.15]], NT = 46, tw = (R.thread[1] - R.thread[0]) / NT;
    for (let i = 0; i < NT; i++) for (let j = 0; j < 6; j++) { const t = (j + 0.5) / 6, x = R.thread[0] + (i + t) * tw; th.push([x, interp(R.threadR, x) - 0.05 + (0.09 + 0.03 * Math.sin(i * 2.4)) * Math.sin(Math.PI * t)]); }
    th.push([R.thread[1] + 0.2, R.corkR + 0.05], [R.thread[1] + 0.2, 0]);
    const thread = X(lathe(th, { segs: 48, crease: 80 }));
    {
      const p = thread.attributes.position, col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), u = ((x - R.thread[0]) / tw) % 1, k = x < R.thread[0] || x > R.thread[1] ? 0.7 : 0.6 + (0.46 + 0.08 * Math.sin(Math.floor((x - R.thread[0]) / tw) * 3.1)) * Math.sin(Math.PI * clamp(u, 0, 1)); col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k; }
      thread.setAttribute('color', new THREE.BufferAttribute(col, 3));
    }
    addTo('reed', 'thread', thread);
    const ck = [[R.cork[0], 0], [R.cork[0], R.corkR - 0.2], [R.cork[0] + 0.3, R.corkR]];
    for (let x = R.cork[0] + 0.55; x < 1; x += 0.15) ck.push([x, R.corkR + 0.12 * smooth(-6, 0.5, x)]);
    ck.push([R.cork[1] - 0.4, R.corkR], [R.cork[1], R.corkR - 0.4], [R.cork[1], 0]);
    const corkG = X(lathe(ck, { segs: 104, crease: 40 }));
    {                                                    // cork is speckled: little dark pores, some paler grain
      const p = corkG.attributes.position, col = new Float32Array(p.count * 3), sp = []; let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 420; i++) sp.push([R.cork[0] + ((i * 0.618034) % 1) * 12, ((i * 0.754878) % 1) * Math.PI * 2, 0.1 + rnd() * rnd() * 0.22, rnd() < 0.6 ? -0.24 : 0.12]);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), a = Math.atan2(p.getZ(i), p.getY(i)); let k = 1;
        for (const [sx, sa, sr, v] of sp) { let da = Math.abs(a - (sa > Math.PI ? sa - 2 * Math.PI : sa)); if (da > Math.PI) da = 2 * Math.PI - da; const d = Math.hypot(x - sx, da * R.corkR * 0.62) / sr; if (d < 1) k += v * (1 - d * d); }
        k = clamp(k, 0.45, 1.25); col[i * 3] = k; col[i * 3 + 1] = k * 0.98; col[i * 3 + 2] = k * 0.94;
      }
      corkG.setAttribute('color', new THREE.BufferAttribute(col, 3));
    }
    addTo('reed', 'cork', corkG);
  }

  // ---- the body: three joints of blackwood, their tenons, corks and plated rings ----
  // (the lathes have a ring every 1.5 mm: the contact shading under the keys is baked into them as vertex colours)
  const J = S.joints, [t1a, t1b, t1r] = S.tenons[0], [t2a, t2b, t2r] = S.tenons[1];
  const upper = X(lathe([[22, 0], [22, S.reed.socket], [0.4, S.reed.socket], [0, S.reed.socket + 0.4], ...dense(outer(0, J.upper[1]), 1.5),
    [t1a, t1r], [t1b - 0.3, t1r], [t1b, t1r - 0.3], [t1b, 5.6], [t1b - 8, 5.6]], { segs: 120, crease: 40 }));
  upper.userData.tube = true; addTo('upper', 'wood', upper);
  addTo('upper', 'satin', plain(X(lathe([[3, S.reed.socket + 0.02], [0.1, S.reed.socket + 0.02], [-0.2, S.reed.socket + 0.2], [-0.28, S.reed.socket + 0.5], [-0.12, S.reed.socket + 0.85], [0.25, S.reed.socket + 0.95]], { segs: 72, crease: 60 }))));      // the metal lining of the reed's well, its rim just proud of the wood
  addTo('upper', 'cork', X(lathe([[t1a + 3.5, t1r], [t1a + 3.5, t1r + 0.25], [t1b - 4, t1r + 0.25], [t1b - 4, t1r]], { segs: 48, crease: 40 })));
  addTo('upper', 'dark', place(disc(5.6), V3(t1b - 8, 0, 0), AX), place(disc(S.reed.socket), V3(21.9, 0, 0), AX));
  const lower = X(lathe([[t1b + 0.6, 5.7], [t1b + 0.6, t1r + 0.12], [J.lower[0] + 0.1, t1r + 0.12], ...dense(outer(J.lower[0], J.lower[1]), 1.5),
    [t2a, t2r], [t2b - 0.3, t2r], [t2b, t2r - 0.3], [t2b, 6.7], [t2b - 8, 6.7]], { segs: 120, crease: 40 }));
  lower.userData.tube = true; addTo('lower', 'wood', lower);
  addTo('lower', 'cork', X(lathe([[t2a + 3.2, t2r], [t2a + 3.2, t2r + 0.25], [t2b - 3.6, t2r + 0.25], [t2b - 3.6, t2r]], { segs: 48, crease: 40 })));
  addTo('lower', 'dark', place(disc(5.7), V3(t1b + 0.55, 0, 0), AX), place(disc(6.7), V3(t2b - 8, 0, 0), AX));
  const inside = S.bellInside.slice(1).map(([s, r]) => [s, r]), lipN = inside.findIndex(q => q[0] <= 562) + 1;
  const bell = X(lathe([[t2b + 0.6, 6.8], [t2b + 0.6, t2r + 0.12], [J.bell[0] + 0.1, t2r + 0.12], ...dense(outer(J.bell[0], 600), 1.5), ...smoothProf(inside.slice(0, lipN), 40)], { segs: 120, crease: 40 }));
  bell.userData.tube = true; addTo('bell', 'wood', bell);
  {                                                    // inside the lip it is the bore: a little light just inside, black further up
    const g = X(lathe(smoothProf(inside.slice(lipN - 1), 40), { segs: 120 })), p = g.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const k = 0.0011 + 0.0016 * smooth(540, 562, p.getX(i)); /* (linear light: 0.009 is already a dark grey on screen) */ col[i * 3] = k; col[i * 3 + 1] = k; col[i * 3 + 2] = k * 1.08; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); addTo('bell', 'bore', g);
  }
  addTo('bell', 'dark', place(disc(6.8), V3(t2b + 0.55, 0, 0), AX), place(disc(8.9), V3(493, 0, 0), AX));
  for (const [a, b, r, j] of S.rings) addTo(j, 'ring', plain(X(lathe([[a, r - 0.6], [a, r - 0.12], [a + 0.25, r], [a + (b - a) * 0.3, r], [a + (b - a) * 0.3 + 0.12, r - 0.1], [a + (b - a) * 0.3 + 0.24, r], [b - 0.25, r], [b, r - 0.12], [b, r - 0.6]], { segs: 96, crease: 8 }))));

  // ---- the marks stamped in gold leaf on the front: ours, as the flat drawing has them, where the photographed oboe has its maker's ----
  const marks = [];
  if (typeof document !== 'undefined') {
    const serif = '"Times New Roman", Georgia, serif';
    const stamp = (joint, s0, w, h, draw) => {
      const px = 40, cv = document.createElement('canvas'); cv.width = Math.round(w * px); cv.height = Math.round(h * px);
      const g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);      // (a mask, white on black: seen small, gold on a clear ground went dull at its edges)
      g.translate(cv.width / 2, cv.height / 2); g.scale(px, px); g.fillStyle = g.strokeStyle = '#fff'; g.textAlign = 'center'; draw(g);
      const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8;
      const pos = [], nor = [], uv = [], idx = [], NA = 44, NS = 26;
      for (let i = 0; i <= NS; i++) for (let j = 0; j <= NA; j++) {
        const s = s0 - h / 2 + h * i / NS, Rk = RB(s) + 0.05, a = (j / NA - 0.5) * w / Rk;
        pos.push(s, Rk * Math.sin(a), Rk * Math.cos(a)); nor.push(0, Math.sin(a), Math.cos(a)); uv.push(j / NA, 1 - i / NS);
      }
      for (let i = 0; i < NS; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ alphaMap: tex, transparent: true, roughness: 0.5, metalness: 0.1, color: new THREE.Color(0xd0a83a).multiplyScalar(1.85), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      m.name = 'stamp'; m.renderOrder = 1; joints[joint].add(m); marks.push(m);
    };
    const ell = (g, rx, ry, w) => { g.lineWidth = w; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.stroke(); };
    const word = (g, t, x, y, size, width, bold) => { g.font = (bold ? '700 ' : '') + size + 'px ' + serif; const k = width / g.measureText(t).width; g.save(); g.translate(x, y); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); };
    // letters along an arc: its middle at y0, sagging (+) or rising (-) toward the ends by `bend`
    const arc = (g, t, y0, half, bend, size) => { g.font = '700 ' + size + 'px ' + serif; const W = [...t].map(ch => g.measureText(ch).width), tot = W.reduce((a, b) => a + b, 0); let x = -tot / 2; const k = 2 * half / tot; [...t].forEach((ch, i) => { const m = (x + W[i] / 2) * k, u = m / half; g.save(); g.translate(m, y0 + bend * u * u); g.rotate(Math.atan(2 * bend * u / half)); g.fillText(ch, 0, 0); g.restore(); x += W[i]; }); };
    const oval = g => { ell(g, 6.1, 3.2, 0.42); ell(g, 5.2, 2.4, 0.14); word(g, 'EAGLE', 0, -0.1, 1.75, 7, true); word(g, 'VIEW', 0, 1.6, 1.75, 5.4, true); };
    stamp('upper', 42.3, 13.4, 7.6, oval); stamp('lower', 244.9, 13.4, 7.6, oval);
    stamp('bell', 545.6, 21, 18, g => { ell(g, 9.4, 4.5, 0.55); word(g, 'EV', 0, 2.05, 6.4, 8.6); arc(g, 'EAGLE VIEW', -5.9, 7.3, 1.3, 2.7); arc(g, 'MUSIC', 7.4, 4.3, -0.55, 2.5); });
  }

  for (const [a, b, j] of [[S.rings[0][1] - 0.75, S.rings[0][1] + 0.09, 'upper'], [S.rings[1][0] - 0.09, S.rings[1][0] + 0.75, 'lower']]) { const R0 = S.rings[0][2], N = 8, pr = [[a, R0 - 0.3]]; for (let i = 0; i <= N; i++) { const q = i / N; pr.push([a + (b - a) * q, R0 + 0.34 * Math.sqrt(Math.max(0, j === 'upper' ? 1 - (1 - q) * (1 - q) : 1 - q * q))]); } pr.push([b, R0 - 0.3]); addTo(j, 'ring', plain(X(lathe(pr, { segs: 96, crease: 50 })))); }

  // ---- the moving parts ----
  const parts = {}, fingers = [], reflCups = [];
  const mkPart = (id, o) => {
    const g = new THREE.Group(); g.name = id; g.position.copy(o.pivot);
    const joint = joints[o.joint]; joint.add(g);
    const mat = M.silver.clone(); mat.name = 'key:' + id; mat.clearcoat = 0.001; mat.roughness = 0.05; mat.color.set(0xeeeeec); mat.vertexColors = true;
    const p = { id, group: g, pivot: o.pivot.clone(), sign: 1, angle: (o.angle || 4) * RAD, mat, meshes: [], x: 0, v: 0, to: 0, paint: 0, paintTo: 0, colTo: new THREE.Color(0xf0f0f1),
      out: o.out || nrm(0), anchor: o.anchor || o.pivot.clone(), xMid: o.s, joint, axis: o.axis || null, rot: 0, size: o.size || 4, restUp: false, cups: [] };
    parts[id] = p;
    return p;
  };
  // which way round its axis makes `probe` move along `want`
  const chooseSign = (p, probe, want) => { const v = probe.clone().sub(p.pivot), a = v.clone().applyAxisAngle(p.axis || AX, 0.01).sub(v); p.sign = a.dot(want) >= 0 ? 1 : -1; };
  const leverArm = (p, probe) => { const v = probe.clone().sub(p.pivot), ax = p.axis || AX; return v.addScaledVector(ax, -v.dot(ax)).length(); };

  // the rods, as lines in the model: a rod keeps one distance across (u), and sits where the depth rule puts each end
  const rodLine = {};
  for (const [id, joint, u, s0, s1, r] of S.rods) {
    const a = front3(u, s0, 3), b = front3(u, s1, 3);
    rodLine[id] = { id, joint, u, s0, s1, r, a, b, dir: b.clone().sub(a).normalize(), at: s => a.clone().lerp(b, (s - s0) / (s1 - s0)) };
    addTo(joint, 'silver', rodSeg(a, b, r));
  }
  for (const [, joint, s, u0, u1, r] of S.axles) { const z = S.zOf((u0 + u1) / 2, s, 3); addTo(joint, 'silver', rodSeg(V3(s, u0, z), V3(s, u1, z), r, 14)); }
  // the posts: a pillar from the wood out to a ball round the rod's end
  const postAt = (b, r, joint) => {
    const d = V3(0, b.y, b.z), l = d.length(); d.multiplyScalar(1 / (l || 1));
    const foot = V3(b.x, 0, 0).addScaledVector(d, RB(b.x) - 0.4), L = b.distanceTo(foot);
    addTo(joint, 'silver', place(lathe([[0, 0], [0, 2.1], [0.8, 1.95], [1.5, 1.3], [Math.max(1.6, L - 0.4), 1.3], [L, 0]], { segs: 18 }), foot, d), ball(b, r * 1.02, 20));
  };
  for (const [u, s, r] of S.posts) postAt(front3(u, s, 3), r, S.jointOf(s));

  // one piece of a key, as geometry: { key: [...plated], pad, dark, cork } in the model's own space
  const HA = 2.3;                                       // how high the arms ride over the wood
  function pieceGeo(k, p, to3, outFn, lift) {
    const out = { key: [], pad: [], dark: [], cork: [], wood: [] }, t = p[0];
    if (t === 'arm') {
      const [, pts, w0, w1, o = {}] = p, T = o.thick || 1.5, tip = o.tip || '';
      let c0 = 0; for (const q of pts) c0 += q[0]; c0 /= pts.length;
      const hA = (o.h != null ? o.h : HA) + lift;
      const P3 = ([u, s]) => {
        if (o.plane) { const f = o.plane[0], d = (u - c0) / Math.cos(f * RAD); return V3(s, c0, o.plane[1]).addScaledVector(tan(f), d); }
        if (o.zz) return V3(s, u, o.zz[0] + (o.zz[1] - o.zz[0]) * (u - pts[0][0]) / (pts[pts.length - 1][0] - pts[0][0]));
        if (o.z != null) return k.back ? V3(s, -u, -o.z) : V3(s, u, o.z);
        return to3(u, s, hA);
      };
      const N3 = ([u, s]) => o.plane ? nrm(o.plane[0]) : o.z != null ? (k.back ? AZ.clone().negate() : AZ.clone()) : outFn(u, s, hA);
      // points along the drawing's own line (so the arm follows the tube round), with the length run so far at each
      const cat = (q, kk) => { const out = [], N = q.length, at = i => q[Math.max(0, Math.min(N - 1, i))];
        for (let i = 0; i < N - 1; i++) for (let j = 0; j < kk; j++) { const tt = j / kk, p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t2 = tt * tt, t3 = t2 * tt;
          out.push([0, 1].map(c => 0.5 * ((2 * p1[c]) + (-p0[c] + p2[c]) * tt + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3))); }
        out.push(q[N - 1].slice(0, 2)); return out; };
      let tot = 0; for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      const runs = o.corner ? pts.slice(1).map((q, i) => [pts[i], q]) : [pts.length > 2 ? cat(pts, 8) : pts];
      let done = 0;
      for (const run of runs) {
        const D = [run[0]], Ls = [done];
        for (let i = 1; i < run.length; i++) { const d = Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]), kk = Math.max(1, Math.ceil(d / 0.9)); for (let j = 1; j <= kk; j++) { D.push([run[i - 1][0] + (run[i][0] - run[i - 1][0]) * j / kk, run[i - 1][1] + (run[i][1] - run[i - 1][1]) * j / kk]); Ls.push(done + d * j / kk); } done += d; }
        const hw = [], ht = [];
        for (const d of Ls) {
          const f = d / (tot || 1); let w = w0 + (w1 - w0) * (o.flare ? Math.pow(f, 3.1) : o.waist ? Math.pow(Math.min(1, f / o.waist), 0.7) : f), th = 1;
          if (tip.includes('a')) { const e = Math.min(1, d / (1.15 * w0 + 0.01)); w *= Math.max(0.1, e); th = Math.min(th, 0.45 + 0.55 * e); }
          if (tip.includes('b')) { const e = Math.min(1, (tot - d) / (1.15 * w1 + 0.01)); w *= Math.max(0.1, e); th = Math.min(th, 0.45 + 0.55 * e); }
          hw.push(w / 2); ht.push(T / 2 * th);
        }
        if (o.cap === 'round' && !o.corner) {          // a half circle round each end
          const n0 = D.length, r0 = hw[0], r1 = hw[n0 - 1], h0 = ht[0], h1 = ht[n0 - 1];
          const d0 = [D[0][0] - D[1][0], D[0][1] - D[1][1]], l0 = Math.hypot(d0[0], d0[1]) || 1, d1 = [D[n0 - 1][0] - D[n0 - 2][0], D[n0 - 1][1] - D[n0 - 2][1]], l1 = Math.hypot(d1[0], d1[1]) || 1;
          const A = D[0], B = D[n0 - 1], pre = [], preW = [], post = [], postW = [];
          for (let j = 1; j <= 6; j++) { const a = j / 6 * Math.PI / 2, x = Math.sin(a), w = Math.max(0.14, Math.cos(a));
            pre.unshift([A[0] + d0[0] / l0 * r0 * x, A[1] + d0[1] / l0 * r0 * x]); preW.unshift(r0 * w);
            post.push([B[0] + d1[0] / l1 * r1 * x, B[1] + d1[1] / l1 * r1 * x]); postW.push(r1 * w); }
          D.unshift(...pre); hw.unshift(...preW); ht.unshift(...pre.map(() => h0));
          D.push(...post); hw.push(...postW); ht.push(...post.map(() => h1));
        }
        const N3s = D.map(N3), P3s = D.map(P3);
        if (o.flare && !o.zz) P3s.forEach((q, i) => q.addScaledVector(N3s[i], -1.05 * smooth(0.6, 0.86, (Ls[i] == null ? tot : Ls[i]) / (tot || 1))));
        out.key.push(ribbon(P3s, hw, ht, N3s, o.crown ? 22 : 14, o.crown || 0.18));
      }
      if (o.corner) for (let i = 1; i < pts.length - 1; i++) {            // a round knuckle at each square corner
        let d = 0; for (let j = 1; j <= i; j++) d += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
        const w = w0 + (w1 - w0) * d / (tot || 1), c = P3(pts[i]), nn = N3(pts[i]);
        out.key.push(place(lathe([[-T / 2, 0], [-T / 2, w / 2 - 0.2], [-T / 2 + 0.2, w / 2], [T / 2 - 0.15, w / 2], [T / 2 + 0.08, w / 2 - 0.3], [T / 2 + 0.14, 0]], { segs: 20, crease: 40 }), c, nn));
      }
    } else if (t === 'shape' || t === 'disc') {
      const pts = t === 'shape' ? p[1] : oval(p[1], p[2], p[3], p[4]), o = (t === 'shape' ? p[2] : p[5]) || {};
      let c0 = 0, c1 = 0; for (const q of pts) { c0 += q[0]; c1 += q[1]; } const c = [c0 / pts.length, c1 / pts.length];
      if (o.hole) {
        // One flat plate with a window through it, soldered to its key's ring. Away from the ring it follows the tube round
        // to its hinge; at the ring it lies in the ring's own plane, its face just under the ring's.
        const closed = (P, kk) => { const out = [], N = P.length; for (let i = 0; i < N; i++) { const p0 = P[(i - 1 + N) % N], p1 = P[i], p2 = P[(i + 1) % N], p3 = P[(i + 2) % N]; for (let j = 0; j < kk; j++) { const tt = j / kk, t2 = tt * tt, t3 = t2 * tt; out.push([0, 1].map(c => 0.5 * ((2 * p1[c]) + (-p0[c] + p2[c]) * tt + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3))); } } return out; };
        const straight = (P, step) => { const out = [], N = P.length; for (let i = 0; i < N; i++) { const a = P[i], b = P[(i + 1) % N], nn = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let j = 0; j < nn; j++) out.push([a[0] + (b[0] - a[0]) * j / nn, a[1] + (b[1] - a[1]) * j / nn]); } return out; };
        let outer = closed(pts, 6);
        const hole = straight(o.hole, 0.8), T = 1.25, pl = k.pieces.find(q => q[0] === 'plate');
        let map;
        if (pl) {
          {
            // the plate stops just under the ring's rim, round its near side (the drawing's outline runs on under the ring)
            const [, pu, ps, pr] = pl, rho = pr - 0.9, N = outer.length, keep = outer.map(q => !(Math.hypot(q[0] - pu, q[1] - ps) < rho || q[0] > pu + 0.05));
            if (keep.some(x => !x) && keep.some(x => x)) {
              let i0 = 0; while (!(keep[i0] && !keep[(i0 - 1 + N) % N])) i0++;
              const run = []; for (let j = 0; j < N; j++) { if (keep[(i0 + j) % N]) run.push(outer[(i0 + j) % N]); else break; }
              const ang = q => { const a = Math.atan2(q[1] - ps, q[0] - pu); return a < 0 ? a + 2 * Math.PI : a; }, aA = ang(run[run.length - 1]), aB = ang(run[0]), nA2 = Math.max(4, Math.ceil(Math.abs(aB - aA) * rho / 0.6));
              for (let j = 1; j < nA2; j++) { const a = aA + (aB - aA) * j / nA2; run.push([pu + rho * Math.cos(a), ps + rho * Math.sin(a)]); }
              outer = run;
            }
          }
          const [, pu, ps, pr] = pl, th = Math.asin(clamp(pu / RB(ps), -1, 1)) / RAD, n = nrm(th), tg = tan(th);
          const sag = RB(ps) - Math.sqrt(Math.max(1, RB(ps) * RB(ps) - 0.36 * pr * pr)), seat = rad(ps, th, RB(ps) + sag + lift), topH = 1.36 - 0.05 - T / 2, uE = pu - pr;
          let lo = 0, hi = 10; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (to3(uE, ps, m).sub(seat).dot(n) < topH) lo = m; else hi = m; }
          const hc = (lo + hi) / 2;
          map = (u, v, dz) => { const w = smooth(uE - 3.5, uE, u), a = to3(u, v, hc + dz); return w > 0 ? a.lerp(seat.clone().addScaledVector(tg, u - pu).addScaledVector(AX, v - ps).addScaledVector(n, topH + dz), w) : a; };
        } else { const h0 = (o.h != null ? o.h : 2.6) + lift; map = (u, v, dz) => to3(u, v, h0 + dz); }
        const all = outer.concat(hole), NO = outer.length, NA = all.length, pos = [], idx = [];
        const V2 = q => new THREE.Vector2(q[0], q[1]);
        const faces = THREE.ShapeUtils.triangulateShape(outer.map(V2), [hole.map(V2)]);
        for (const dz of [T / 2, -T / 2]) for (const q of all) { const P = map(q[0], q[1], dz); pos.push(P.x, P.y, P.z); }
        // which way the top faces: its first triangle should face out from the wood
        const A = V3(pos[faces[0][0] * 3], pos[faces[0][0] * 3 + 1], pos[faces[0][0] * 3 + 2]), B = V3(pos[faces[0][1] * 3], pos[faces[0][1] * 3 + 1], pos[faces[0][1] * 3 + 2]), C = V3(pos[faces[0][2] * 3], pos[faces[0][2] * 3 + 1], pos[faces[0][2] * 3 + 2]);
        const flip = B.clone().sub(A).cross(C.clone().sub(A)).dot(outFn(all[faces[0][0]][0], all[faces[0][0]][1], 2)) < 0;
        for (const [a, b, c] of faces) { if (flip) idx.push(a, c, b, NA + a, NA + b, NA + c); else idx.push(a, b, c, NA + a, NA + c, NA + b); }
        // the walls of both outlines, with their own corners (a crisp edge all round)
        const wall = (i0, N, inward) => {
          const base = pos.length / 3, cen = V3();
          for (let i = 0; i < N; i++) { for (const dz of [T / 2, -T / 2]) { const P = map(all[i0 + i][0], all[i0 + i][1], dz); pos.push(P.x, P.y, P.z); if (dz > 0) cen.add(P); } }
          cen.multiplyScalar(1 / N);
          const at = j => V3(pos[(base + j) * 3], pos[(base + j) * 3 + 1], pos[(base + j) * 3 + 2]);
          for (let i = 0; i < N; i++) { const a = 2 * i, b = 2 * i + 1, c = 2 * ((i + 1) % N), d = c + 1, pa = at(a), nq = at(c).sub(pa).cross(at(b).sub(pa)), out2 = pa.clone().sub(cen); if (inward) out2.negate();
            if (nq.dot(out2) >= 0) idx.push(base + a, base + c, base + b, base + c, base + d, base + b); else idx.push(base + a, base + b, base + c, base + c, base + b, base + d); }
        };
        wall(0, NO, false); wall(NO, hole.length, true);
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
        // the two faces take the surface's own normal (the triangles across a face are long and thin: averaged normals show them)
        const nA = g.attributes.normal, e = 0.3;
        for (let i = 0; i < NA; i++) {
          const [u, v] = all[i], nn = map(u + e, v, 0).sub(map(u - e, v, 0)).cross(map(u, v + e, 0).sub(map(u, v - e, 0))).normalize();
          if (nn.dot(outFn(u, v, 2)) < 0) nn.negate();
          nA.setXYZ(i, nn.x, nn.y, nn.z); nA.setXYZ(NA + i, -nn.x, -nn.y, -nn.z);
        }
        out.key.push(withUV(g));
        for (const E of [hole, outer]) {
          let run = E.slice(), open = false;
          if (E === outer && pl) {                        // (from where the frame leaves the ring, round, to where it comes back)
            const near = q => Math.hypot(q[0] - pl[1], q[1] - pl[2]) < pl[3] - 0.1, N = E.length; let i0 = 0;
            for (let i = 0; i < N; i++) if (!near(E[i]) && near(E[(i - 1 + N) % N])) i0 = i;
            run = []; for (let j = 0; j < N && !near(E[(i0 + j) % N]); j++) run.push(E[(i0 + j) % N]); open = run.length < N;
          }
          const line = run.map(q => map(q[0], q[1], T / 2 - 0.34)); if (!open) line.push(line[0].clone(), line[1].clone());
          out.key.push(sweep(line, 0.42, { segs: 10 }));
        }
        return out;
      }
      const opt = { thick: o.plain ? 1.2 : o.flat ? 1.3 : 1.7, dome: o.dome != null ? o.dome : 0.4, edge: o.plain ? 0.14 : o.flat ? 0.17 : 0.24, NT: 80, NR: 7, NE: 6, twist: o.twist };
      if (o.ledgeOut) {
        // a shelf: its outline here is (across, out from the wood); it is as thick as the drawing's crescent, and sags like it
        let a = Infinity, b = -Infinity, top = Infinity, bot = -Infinity; for (const q of pts) { a = Math.min(a, q[0]); b = Math.max(b, q[0]); top = Math.min(top, q[1]); bot = Math.max(bot, q[1]); }
        const mid = (a + b) / 2, half = (b - a) / 2, sC = v => bot - 1.3 - 1.9 * Math.pow((v - mid) / half, 2);
        out.key.push(withUV(plateGeo(roundRect(a + 0.3, b - 0.3, -0.6, o.ledgeOut, 1.6), [mid, o.ledgeOut / 2], (v, e, h) => to3(v, sC(v) + h, e), { thick: 2.3, dome: 0.15, edge: 0.3, NT: 96 })));
        return out;
      }
      if (o.plane) {
        const f = o.plane[0], n = nrm(f), tg = tan(f), kk = 1 / Math.cos(f * RAD);
        const mp = (u, v, h) => V3(v, c[0], o.plane[1]).addScaledVector(tg, (u - c[0]) * kk).addScaledVector(n, h);
        out.key.push(LEAVES.has(k.id) && t === 'shape' ? leafGeo(pts, mp, opt) : withUV(plateGeo(pts, c, mp, opt)));
        if (o.hole) out.dark.push(place(disc(o.hole), V3(c[1], c[0], o.plane[1]).addScaledVector(n, opt.thick / 2 + opt.dome + 0.02), n));
      } else {
        const h0 = (o.h != null ? o.h : 2.6) + lift;
        const mp = (u, v, h) => to3(u, v, h0 + h);
        out.key.push(LEAVES.has(k.id) && t === 'shape' ? leafGeo(pts, mp, opt) : withUV(plateGeo(pts, c, mp, opt)));
      }
    } else if (t === 'ball') out.key.push(ball(to3(p[1], p[2], 3), p[3], 22));
    else if (t === 'screw') { const n = outFn(p[1], p[2], 2), g = screwGeo(to3(p[1], p[2], p[4] && p[4].h != null ? p[4].h : k.back ? 0.9 : 2.6), n, p[3]); out.key.push(g.head); out.dark.push(g.slot); }
    else if (t === 'cork') {
      const o = p[5] || {};
      if (o.z != null) {
        // the cork between two touches: a short bar lying across, as wide (along the instrument) as the gap it fills
        const [sa, sb] = o.s3 || [p[2] - p[4] / 2, p[2] + p[4] / 2], f = o.face || 0, c = V3((sa + sb) / 2, p[1], o.z), P = [], N = 6;
        for (let i = 0; i <= N; i++) P.push(c.clone().addScaledVector(tan(f), (-0.5 + i / N) * p[3] / Math.cos(f * RAD)));
        out.cork.push(ribbon(P, P.map(() => (sb - sa) / 2), P.map(() => 0.8), P.map(() => nrm(f))));
      } else {
        // a small round of cork, standing on whatever is under it
        const r = Math.max(p[3], p[4]) / 2, h0 = o.h != null ? o.h : 1.85;
        out.cork.push(place(lathe([[0, 0], [0, r], [0.95, r], [1.1, r - 0.15], [1.1, 0]], { segs: 18, crease: 40 }), to3(p[1], p[2], h0), outFn(p[1], p[2], 2)));
      }
    }
    else if (t === 'stub') {
      const o = p[5] || {};
      if (o.z != null) {
        // from a lever to its hinge: a pin, and the lever's own short tube round the hinge rod
        const a = V3(p[3], p[1], o.z), b = to3(p[2], p[3], 3);
        out.key.push(rodSeg(a, b, p[4] * 0.8, 14), rodSeg(b.clone().addScaledVector(AX, -1.45), b.clone().addScaledVector(AX, 1.45), 1.85, 18));
      } else { const z = S.zOf(p[1], p[3], 3), a = V3(p[3], p[1], z), b = V3(p[3], p[2], z); out.key.push(rodSeg(a, b, p[4], 18), ball(b, p[4] * 0.98, 18)); }
    }
    else if (t === 'box') {
      // a small slab, flat to the surface where its middle is, its face a touch crowned (a dead flat face mirrors one tone)
      const o = p[5] || {}, h = (o.h != null ? o.h : 1.5) + 0.6, uc = (p[1] + p[2]) / 2, sm = (p[3] + p[4]) / 2, P = [], hw = [], ht = [], Ns = [];
      const own = o.z != null, n = own ? AZ.clone() : outFn(uc, sm), c = own ? V3(sm, uc, o.z) : to3(uc, sm, h), len = p[4] - p[3], N = Math.max(2, Math.ceil(len / 1.2));
      for (let i = 0; i <= N; i++) { const e = Math.min(i, N - i) / N * len; P.push(c.clone().addScaledVector(AX, -len / 2 + len * i / N)); hw.push(Math.abs(p[2] - p[1]) / 2 * (e < 0.3 ? 0.9 : 1)); ht.push(own ? 0.9 : 0.6); Ns.push(n); }
      out.key.push(ribbon(P, hw, ht, Ns));
    }
    return out;
  }

  // every key of the shape file
  for (const k of S.keys) {
    const to3 = k.back ? back3 : front3, outFn = k.back ? backOut : frontOut, joint = k.joint;
    const pieces = k.pieces.filter(q => { const o = q[q.length - 1]; return !(o && o.only === '2d'); });
    const plateP = pieces.find(q => q[0] === 'plate'), cups = pieces.filter(q => q[0] === 'cup');
    const lift = plateP ? 1.2 : 0;                     // a finger plate stands open at rest; its arm rides up with it
    if (k.kind === 'fixed') {
      for (const q of pieces) { const g = pieceGeo(k, q, to3, outFn, 0); addTo(joint, 'silver', ...g.key); addTo(joint, 'dark', ...g.dark); addTo(joint, 'cork', ...g.cork); }
      continue;
    }
    // ---- where it turns ----
    let pivot, axis, sMid = 0, nS = 0;
    for (const q of pieces) { if (q[0] === 'cup' || q[0] === 'plate' || q[0] === 'disc') { sMid += q[2]; nS++; } else if (q[0] === 'shape' || q[0] === 'arm') { for (const e of q[1]) { sMid += e[1]; nS++; } } }
    sMid /= nS || 1;
    let rod = null;
    if (typeof k.axis === 'string') { rod = rodLine[k.axis]; pivot = rod.at(clamp(sMid, rod.s0, rod.s1)); axis = rod.dir.clone(); }
    else if (k.axis.across) { const [s, u, z] = k.axis.across; pivot = V3(s, u, z > 0.01 ? z : S.zOf(u, s, 3)); axis = AY.clone(); }
    else if (k.axis.along) { const [u, s0, s1] = k.axis.along; pivot = front3(u, (s0 + s1) / 2, HA + lift); axis = AX.clone(); }
    else { const [a, b] = k.axis.line; pivot = V3(...a); axis = V3(...b).sub(pivot).normalize(); }
    const part = mkPart(k.id, { pivot, axis, s: sMid, joint, angle: k.angle || 4 });
    const partAdd = (matKey, ...gs) => {
      for (const g0 of gs) {
        const g = withUV(g0); if (matKey === 'key') contactShade(g); if (matKey === 'cork') bakeShade(g); g.translate(-pivot.x, -pivot.y, -pivot.z);
        const m = new THREE.Mesh(g, matKey === 'key' ? part.mat : M[matKey]); m.name = part.id + ':' + matKey;
        part.group.add(m); part.meshes.push(m);
      }
    };
    let probe = null, want = null, travel = 0;
    // ---- its pieces ----
    for (const q of pieces) {
      if (q[0] === 'plate') {
        const [, u, s, r, o = {}] = q, th = Math.asin(clamp(u / RB(s), -1, 1)) / RAD, n = nrm(th);
        const sag = RB(s) - Math.sqrt(Math.max(1, RB(s) * RB(s) - 0.36 * r * r)), seat = rad(s, th, RB(s) + sag + lift);
        partAdd('key', place(plateLathe(r, o), seat.clone(), n));
        if (!o.ring) partAdd('pad', place(padGeo(r), seat.clone(), n));
        // the tone hole under it, drilled straight into the wood; and the small hole in the plate, dark
        addTo(joint, 'dark', place(disc(o.ring ? o.ring + 0.9 : 3.1), rad(s, th, RB(s) + sag + 0.04), n));
        if (o.perf) partAdd('dark', place(disc(o.perf * 0.95), seat.clone().addScaledVector(n, 1.5), n));
        // a finger on the plate while it is pressed (and, for the half-hole, on the ledge below it instead)
        const fing = (id, at, show) => {
          const g = withUV(place(lathe([[0, r - 0.9], [0.5, r - 1.05], [0.95, r * 0.6], [1.1, 0]], { segs: 32 }), at, n)); g.translate(-pivot.x, -pivot.y, -pivot.z);
          const f = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0, transparent: true, opacity: 0, depthWrite: false }));
          f.visible = false; f.name = 'finger:' + id; f.renderOrder = 1; part.group.add(f); fingers.push({ id, mesh: f, mat: f.material, s, a: 0, to: 0, show });
        };
        const top = seat.clone().addScaledVector(n, 2.25);
        if (k.id === 'L1') { fing('L1', top, K => K.has('L1') && !K.has('L1h')); fing('L1h', rad(s + 7.4, th, RB(s + 7.4) + sag + lift + 1.5), K => K.has('L1h')); }
        else fing(k.id, top, K => K.has(k.id));
        probe = seat.clone().addScaledVector(n, 2); want = n.clone().negate(); travel = lift;
        part.anchor = seat.clone().addScaledVector(n, 2.2); part.out = n.clone(); part.size = r;
        reflCups.push({ p: part, c: { seat: seat.clone(), n, r } });
      } else if (q[0] === 'cup') {
        const [, u, s, r, o = {}] = q, id = k.kind === 'pad' ? k.id : k.carries;
        const th = o.th != null ? o.th : Math.asin(clamp(u / (RB(s) + 2), -1, 1)) / RAD, n = nrm(th);
        const sag = RB(s) - Math.sqrt(Math.max(1, RB(s) * RB(s) - 0.49 * r * r)) + 0.12, open = o.lift || 0;
        const seat = rad(s, th, RB(s) + sag + open), top = seat.clone().addScaledVector(n, cupH(r));
        partAdd('key', place(cupGeo(r), seat.clone(), n)); partAdd('pad', place(padGeo(r), seat.clone(), n));
        addTo(joint, 'dark', place(disc(r * 0.56), rad(s, th, RB(s) + sag - 0.06), n));
        // its arm's pointed end, lying on the cup: from the nearest arm's end to the cup's middle
        let best = null;
        for (const a of pieces) if (a[0] === 'arm') for (const e of [a[1][0], a[1][a[1].length - 1]]) { const d = Math.hypot(e[0] - u, e[1] - s); if (d < r * 1.9 && (!best || d < best.d)) best = { d, e, w: Math.min(a[2], a[3]) }; }
        if (best) {
          // a flat bar from the arm's end right across the cup's back, standing clear of the dome, its end round short of the
          // far rim (on the open pads of the lower joint and bell it keeps its width; elsewhere it narrows)
          const from = to3(best.e[0], best.e[1], HA), dir = top.clone().sub(from); dir.addScaledVector(n, -dir.dot(n)).normalize();
          const rr = r - 0.45, c0 = cupWall(r) + 0.25, Hc = cupH(r), Hf = f => c0 + (Hc - c0) * (r > 7 ? 1 - f * f : 1 - Math.pow(f, 1.5) * (1.5 - 0.5 * f));
          // (an arm that ends under the cup's dome is hidden there: the bar then starts beside the cup's wall instead)
          const ctr = [top.clone().sub(from).dot(dir) > r + 0.6 ? from : seat.clone().addScaledVector(n, c0 * 0.55).addScaledVector(dir, -(r + 0.7))];
          const x0 = -(r - 0.1), x1 = (o.over ? 0.88 : 0.7) * rr;
          for (let i = 0; i <= 12; i++) { const x = x0 + (x1 - x0) * i / 12; ctr.push(seat.clone().addScaledVector(n, Hf(Math.min(1, Math.abs(x) / rr)) + 0.5).addScaledVector(dir, x)); }
          const P = spline(ctr, 34), w = Math.min(best.w, r * 0.62) / 2 * (o.over ? 0.72 : 1), w1 = o.over ? 0.12 : 0.3;
          partAdd('key', ribbon(P, P.map((q, i) => { const t = i / (P.length - 1); return w * (1 + (w1 - 1) * t) * (t > 0.88 ? Math.sqrt(Math.max(0.03, 1 - Math.pow((t - 0.88) / 0.12, 2))) : 1); }), P.map((q, i) => 0.5 * (1 - (o.over ? 0.55 : 0.3) * i / (P.length - 1))), P.map(() => n)));
        }
        if (k.kind === 'pad') {
          probe = seat.clone(); travel = S.restOpen[id] ? open : (r > 5 ? 2.6 : 1.7);
          want = S.restOpen[id] ? n.clone().negate() : n.clone();
          part.anchor = top.clone(); part.out = n.clone(); part.size = r;
        }
        reflCups.push({ p: part, c: { seat: seat.clone(), n, r } });
      } else {
        const g = pieceGeo(k, q, to3, outFn, lift);
        partAdd('key', ...g.key); if (g.dark.length) partAdd('dark', ...g.dark); if (g.cork.length) partAdd('cork', ...g.cork);
      }
    }
    // a hinge tube on its rod, wherever one of its arms meets the rod
    if (rod) {
      const spans = [];
      for (const q of pieces) if (q[0] === 'arm') for (const e of [q[1][0], q[1][q[1].length - 1]]) { const u = k.back ? -e[0] : e[0]; if (Math.abs(u - rod.u) < 3.2) spans.push([Math.max(rod.s0, e[1] - 2.4), Math.min(rod.s1, e[1] + 2.4)]); }
      for (const [a, b] of spans) if (b > a + 0.5) partAdd('key', rodSeg(rod.at(a), rod.at(b), rod.r + 0.55, 18));
    }
    // ---- where a finger presses it, which way it goes, and how far ----
    if (k.at) {
      // a touch: its label's point, on its own face
      const tp = pieces.find(q => (q[0] === 'shape' || q[0] === 'disc' || (q[0] === 'arm' && q[4] && q[4].plane)) && !(q[0] === 'shape' && q[2] && q[2].ledge));
      const o = tp ? (tp[0] === 'shape' ? tp[2] : tp[0] === 'disc' ? tp[5] : tp[4]) || {} : {};
      if (!plateP) {
        let at, n;
        if (o.plane) {
          let c0 = 0; const pts = tp[0] === 'disc' ? [[tp[1], tp[2]]] : tp[1]; for (const e of pts) c0 += e[0]; c0 /= pts.length;
          n = nrm(o.plane[0]); at = V3(k.at[1], c0, o.plane[1]).addScaledVector(tan(o.plane[0]), (k.at[0] - c0) / Math.cos(o.plane[0] * RAD)).addScaledVector(n, 1.2);
        } else { const h = (o.h != null ? o.h : 2.6); n = outFn(k.at[0], k.at[1], h); at = to3(k.at[0], k.at[1], h + 1.2); }
        part.anchor = at; part.out = n; part.size = 4.5;
        probe = at; want = n.clone().negate(); travel = 0;
      }
    }
    if (probe) {
      chooseSign(part, probe, want);
      if (travel > 0) part.angle = Math.min(0.42, travel / Math.max(4, leverArm(part, probe)));     // a pad or a plate: just far enough to seat
    }
  }

  // ---- contact shading: the wood darkens where metal stands close over it (vertex colours on the body's wood) ----
  // Every vertex of the keywork near the tube goes into a 3 mm grid; each wood vertex finds its nearest metal within 6 mm.
  {
    const t0 = performance.now(), CELL = 3, OX = 40, grid = new Map(), P = [], aoX = [20, 532];
    const keyOf = (ix, iy, iz) => (ix * 64 + iy + OX) * 64 + iz + OX;
    const push = (g, off) => { const p = g.attributes.position; for (let i = 0; i < p.count; i += 1) { const x = p.getX(i) + off.x, y = p.getY(i) + off.y, z = p.getZ(i) + off.z; if (x < aoX[0] || x > aoX[1] || Math.hypot(y, z) > RB(x) + 7) continue; const kk = keyOf(Math.floor(x / CELL), Math.floor(y / CELL), Math.floor(z / CELL)); let a = grid.get(kk); if (!a) grid.set(kk, a = []); a.push(P.length); P.push(x, y, z); } };
    const zero = V3(0, 0, 0);
    for (const j of ['upper', 'lower', 'bell']) for (const g of [...statics[j].silver, ...statics[j].satin]) if (!g.userData.plain) push(g, zero);
    for (const p of Object.values(parts)) for (const m of p.meshes) push(m.geometry, p.pivot);
    for (const j of ['upper', 'lower', 'bell']) for (const g of statics[j].wood) {
      const p = g.attributes.position, col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ix = Math.floor(x / CELL), iy = Math.floor(y / CELL), iz = Math.floor(z / CELL);
        let d2 = 36;
        for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) {
          const L = grid.get(keyOf(ix + a, iy + b, iz + c)); if (!L) continue;
          for (const q of L) { const dx = P[q] - x, dy = P[q + 1] - y, dz = P[q + 2] - z, e = dx * dx + dy * dy + dz * dz; if (e < d2) d2 = e; }
        }
        const deep = x > 540 && Math.hypot(y, z) < RB(x) - 0.9 ? 0.16 + 0.62 * smooth(572, 598, x) : 1;                    // (inside the bell)
        const d = Math.sqrt(d2), kk = deep * (1 - 0.36 * Math.pow(1 - smooth(0.2, 3.2, d), 1.2) - 0.05 * (1 - smooth(1, 8, d)));
        col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = kk;
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    }
    root.userData.aoMs = Math.round(performance.now() - t0);
  }

  // ---- merge the still parts by material ----
  const meshes = [];
  for (const [j, byMat] of Object.entries(statics)) for (const [k, list] of Object.entries(byMat)) {
    if (!list.length) continue;
    const m = new THREE.Mesh(merge(list), M[k]); m.name = j + ':' + k; joints[j].add(m); meshes.push(m);
  }
  // each key's pieces become one mesh per material (fewer draw calls: matters on a school Chromebook)
  for (const p of Object.values(parts)) {
    const byMat = new Map();
    for (const m of p.meshes) { if (!byMat.has(m.material)) byMat.set(m.material, []); byMat.get(m.material).push(m); }
    const merged = [];
    for (const [mat, list] of byMat) {
      const g = merge(list.map(m => m.geometry));
      const mesh = new THREE.Mesh(g, mat); mesh.name = list[0].name;
      for (const m of list) p.group.remove(m);
      p.group.add(mesh); merged.push(mesh);
    }
    p.meshes = merged;
    meshes.push(...merged);
  }
  root.updateMatrixWorld(true);
  // what can hide a label: the body, as capsules (in the page's own space)
  const W3 = (s, y = 0, z = 0) => V3(s, y, z).applyMatrix4(root.matrix);
  const capsules = [{ id: 'cap', a: W3(6), b: W3(16), r: 11.5 }, { id: 'upper', a: W3(22), b: W3(170), r: 9.6 }, { id: 'body', a: W3(176), b: W3(574), r: 12.4 }, { id: 'bell', a: W3(580), b: W3(596), r: 21 }];
  // the stand-ins the traced reflections test against: the body first (it reflects as black wood), then the cups and plates
  const refl = [
    { obj: joints.upper, a: V3(5, 0, 0), u: AX.clone(), r: 12.2, L: 11 },
    { obj: joints.upper, a: V3(20, 0, 0), u: AX.clone(), r: 10.2, L: 152 },
    { obj: joints.upper, a: V3(172, 0, 0), u: AX.clone(), r: 11.4, L: 64 },
    { obj: joints.lower, a: V3(236.3, 0, 0), u: AX.clone(), r: 12.4, L: 238.8 },
    { obj: joints.bell, a: V3(475.1, 0, 0), u: AX.clone(), r: 14.6, L: 56 },
    { obj: joints.bell, a: V3(532, 0, 0), u: AX.clone(), r: 17.2, L: 44 },
    { obj: joints.bell, a: V3(580, 0, 0), u: AX.clone(), r: 22.6, L: 19 },
  ];
  const nBody = refl.length;
  for (const { p, c } of reflCups) refl.push({ obj: p.group, a: c.seat.clone().sub(p.pivot), u: c.n, r: c.r, L: cupH(c.r) });
  return { root, M, parts, meshes, capsules, joints, jointOf, refl, nBody, fingers };
}

/* ------------------------------------------------------------------ *
 *  What the keys say, and what a tapped part answers
 * ------------------------------------------------------------------ */
// [part, finger, name, shown in Fingers only while pressed]: the six plates and the thumb's key are where the hands sit
const HOME = new Set(['L1', 'L2', 'L3', 'R1', 'R2', 'R3', 'OCT1']);
const SHORT = {
  OCT2: 'Side octave', L1: 'B', TRD: 'C–D trill', L2: 'A', TRC: 'C♯ trill', L3: 'G', LGs: 'G♯', LEb: 'E♭', LB: 'Low B', LBb: 'Low B♭',
  RGs: 'Side G♯', RA: 'Trill', OCT3: '3rd octave', OCT1: 'Thumb octave', R1: 'F♯', TRD2: 'C–D trill', R2: 'E', FK: 'F', R3: 'D',
  BAN: 'Banana (C)', RC: 'C', RCs: 'C♯', REb: 'E♭',
};
const CHIP_LIST = S.keys.filter(k => k.at && k.kind !== 'fixed').map(k => [k.id, k.finger === 'LT' ? 'LT' : k.finger, SHORT[k.id] || k.name, !HOME.has(k.id)]);
const MOVED_BY = {
  V1: 'opened by the thumb octave key', V3: 'opened by the 3rd octave key', PD: 'opened by a C–D trill key', PCT: 'opened by the C♯ trill key',
  VC: 'lifted by the right first finger, unless the left second finger holds it', VBb: 'lifted by the right first finger, unless the left third finger holds it',
  PGs: 'opened by either G♯ key', VFs: 'closed by the right second finger', PF: 'opened by the F key', PEb: 'opened by either E♭ key',
  PFV: 'opens by itself for the forked F', PDh: 'closed by the C, C♯ or banana key', PCs: 'opened by the C♯ key', PC: 'closed by the low B or low B♭ key',
  PB: 'closed by the low B♭ key', VLB: 'opened by the low B♭ key',
};
const PICK_LIST = Object.fromEntries(S.keys.filter(k => k.kind !== 'fixed').map(k => [k.id,
  k.kind === 'pad' ? [`${k.name} (${MOVED_BY[k.id] || 'moved by other keys'})`, ''] : [k.id === 'OCT2' ? 'Side octave key (it opens the top vent)' : k.name, k.finger || '']]));
// a still part: what it is, from the piece it belongs to and what it is made of
function staticName(owner, mat, s, z) {
  if (owner === 'reed') return mat === 'cane' ? 'Reed: two blades of cane' : mat === 'thread' ? 'Reed: the thread that ties the blades on' : 'Reed: the cork that goes into the oboe';
  if (mat === 'cork') return 'Tenon cork';
  if (owner === 'bell') return mat === 'silver' ? (s < 480 ? 'Bell ring' : 'Rod and posts') : 'Bell';
  if (mat === 'silver') return (s > 232 && s < 243 && Math.abs(z) < 14.5) ? 'Joint ring' : owner === 'lower' && z < -8 && s > 246 && s < 275 ? 'Thumb rest (the right thumb sits under it)' : 'Rods and posts';
  return owner === 'upper' ? (s < 22 ? 'Cap (the reed goes in here)' : 'Upper joint') : 'Lower joint';
}
const PARTS = [];                                                        // (name tags for whole parts: not used by the oboe's page)

const CSS = `
.vc3d-root{position:relative;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.vc3d-canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;outline:none;cursor:grab;touch-action:none}
.vc3d-canvas.vc3d-drag{cursor:grabbing}
.vc3d-canvas:focus-visible{outline:2px solid #3b6ea8;outline-offset:-2px;border-radius:12px}
.vc3d-over{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:hidden}
.vc3d-over svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
.vc3d-over line{stroke:#1f2937;stroke-width:1;stroke-opacity:.7;transition:opacity .16s}
.vc3d-over circle{fill:#1f2937;transition:opacity .16s}
.vc3d-tag{position:absolute;left:0;top:0;font:600 13px/1.15 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1f2937;background:#fff;border:1px solid rgba(31,41,55,.28);border-radius:7px;padding:3px 7px 4px;white-space:nowrap;box-shadow:0 1px 3px rgba(31,41,55,.16);will-change:transform,opacity;transition:opacity .16s}
.vc3d-chip{position:absolute;left:0;top:0;min-width:22px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;font:700 12px/18px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;text-align:center;color:#1f2937;background:rgba(255,255,255,.94);border:1.5px solid #4b5563;box-shadow:0 1px 3px rgba(31,41,55,.22);white-space:nowrap;will-change:transform,opacity;transition:opacity .14s}
.vc3d-chip.on{background:#1f2937;color:#fff;border-color:#1f2937}
.vc3d-chip.behind{border-style:dashed;box-shadow:none}
.vc3d-pick{z-index:2;font-weight:600;padding:0 9px;transition:none}
.vc3d-chip.on.behind{background:#4b5563;border-color:#1f2937}
`;

/* ------------------------------------------------------------------ *
 *  The viewer
 * ------------------------------------------------------------------ */
// whole views (az from the front toward the player's left, el up), and close-ups that frame one stretch (x = mm from the cap's top)
const VIEWS = {
  front:  { az: 0, el: 5 },
  left:   { az: 90, el: 5 },
  back:   { az: 180, el: 5 },
  right:  { az: -90, el: 5 },
  keys:   { az: 0, el: 5, x: [16, 368], zoom: true },
  reed:   { az: -35, el: 10, x: [-54, 66], zoom: true },
  lh:     { az: 24, el: 6, x: [84, 246], zoom: true },
  rh:     { az: -22, el: 4, x: [218, 366], zoom: true },
  bell:   { az: -30, el: -14, x: [350, 604], zoom: true },
};
// what the viewer needs to know about the model. Taken apart: the reed and the upper joint slide up, the bell down.
const OBOE = { rootY: ROOT_Y, floorS: 600, VIEWS, CHIP_LIST, PICK_LIST, staticName, APART: { reed: -118, upper: -48, lower: 0, bell: 46 }, reach: [118, 46], mix: [60, 420], shadow: { half: 95, cz: 0 }, label: '3D oboe' };

export function createOboe(container, options = {}) {
  const opt = Object.assign({ labels: 'off', view: 'front', shot: false }, options);
  const MD = OBOE;
  if (!document.getElementById('vc3d-style')) { const st = document.createElement('style'); st.id = 'vc3d-style'; st.textContent = CSS; document.head.appendChild(st); }
  container.classList.add('vc3d-root');
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: !!opt.shot, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = FILM ? THREE.CustomToneMapping : THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.9;
  const canvas = renderer.domElement; canvas.className = 'vc3d-canvas'; canvas.setAttribute('aria-label', MD.label + ': drag to turn it, pinch or scroll to zoom; with the keyboard, arrows turn it, Page Up and Page Down zoom, Home puts it back');
  container.appendChild(canvas);
  const over = document.createElement('div'); over.className = 'vc3d-over'; container.appendChild(over);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); over.appendChild(svg);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(studioScene(), 0.01, 0.1, 200);
  scene.environment = envRT.texture;
  pmrem.dispose();

  const T = buildOboe();
  scene.add(T.root);
  const PAINTABLE = Object.values(T.parts);
  for (const p of PAINTABLE) p.out = p.out.clone().applyQuaternion(T.root.quaternion);          // (the model lies along x; the page stands it up)
  const ALL_PARTS = T.parts;

  /* ---- the studio, looked up exactly by the polished metal ---- */
  // 'high' = the studio function in the shader; 'plain' = three.js's own baked lookup (the way out if the patch
  // ever fails to compile). The page never depends on the patch.
  const metalMats = [T.M.silver, T.M.satin, T.M.ring, T.M.wood, ...PAINTABLE.map(p => p.mat)];
  const target = 'vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;';
  const chunk = THREE.ShaderChunk.envmap_physical_pars_fragment || '';
  const usable = chunk.includes(target);
  let level = 'plain';
  const NR = T.refl.length;
  const TU = { fsA: { value: T.refl.map(() => new THREE.Vector4()) }, fsB: { value: T.refl.map(() => new THREE.Vector4()) }, fsBar: { value: V3(0, 0, 0) } };
  const _f = V3();
  const _a = V3(), _u = V3();
  function writeReflectors() {                       // into the camera's frame, every frame (keys move, joints slide)
    const vm = camera.matrixWorldInverse;
    camera.getWorldDirection(_f);                    // (the lens bar and the black card: see fsRoom)
    let bar = -2 * Math.atan2(-_f.x, -_f.z) / RAD; bar = ((bar + 180) % 360 + 360) % 360 - 180;
    TU.fsBar.value.set(bar, -2 * Math.asin(clamp(-_f.y, -1, 1)) / RAD, Math.min(80, Math.abs(bar) + 17));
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
      delete m.defines.FS_TRACE; delete m.defines.FS_N; delete m.defines.FS_NB;
      const isWood = m === T.M.wood; if (isWood) m.defines.FS_WOOD = 1; else m.defines.FS_METAL = 1;
      const isKey = /^key:/.test(m.name), isRing = m === T.M.ring;
      if (isKey) m.defines.FS_KEYS = 1;
      const noBar = m.name === 'key:R3' || m === T.M.silver;                  // (nor on the fixed blocks, where it was a dark square like a hole) if (noBar) m.defines.FS_NOBAR = 1;
      if (!isWood) m.defines.FS_ROOM = 1;
      if (isRing) m.defines.FS_TUBE = 1;               // (the plated rings mirror only the body: cups showed in them as stray dark ovals)
      else if (!isWood) m.defines.FS_BASS = 1;         // (a white card round the lens: a flat touch seen square-on shows light, not gunmetal)
      if (q === 'plain') { m.onBeforeCompile = () => {}; m.customProgramCacheKey = () => 'vo-plain'; }
      else {
        if (q === 'high' && !isRing) { m.defines.FS_TRACE = 1; m.defines.FS_N = NR; m.defines.FS_NB = T.nBody; }
        m.customProgramCacheKey = () => 'vo-' + q + (isKey ? '-k' : '') + (isWood ? '-w' : '') + (isRing ? '-t' : '') + (noBar ? '-n' : '');
        m.onBeforeCompile = sh => {
          Object.assign(sh.uniforms, TU);
          sh.fragmentShader = sh.fragmentShader.replace('#include <envmap_physical_pars_fragment>', STUDIO_GLSL + TRACE_GLSL + '\n' +
            '#if defined( FS_WOOD ) && defined( USE_COLOR )\n#define FS_OCC ( vColor.r * vColor.r )\n#else\n#define FS_OCC 1.0\n#endif\n' +
            chunk.replace(target, 'vec3 fsV = normalize( ( viewMatrix * vec4( reflectVec, 0.0 ) ).xyz );\n\t\t\t#ifdef FS_TRACE\n\t\t\treturn fsRadiance( - vViewPosition + normal * 0.05, fsV, roughness ) * envMapIntensity * FS_OCC;\n\t\t\t#else\n\t\t\t#ifdef FS_WOOD\n\t\t\treturn fsStudio( fsV, roughness ) * fsWood( fsV, roughness ) * envMapIntensity * FS_OCC;\n\t\t\t#else\n\t\t\treturn fsStudio( fsV, roughness ) * envMapIntensity;\n\t\t\t#endif\n\t\t\t#endif'));
        };
      }
      m.needsUpdate = true;
    }
  }
  let shaderFailed = false;
  renderer.debug.onShaderError = (gl, program, vs, fs) => {
    if (shaderFailed) return;
    shaderFailed = true;
    console.warn('Virtual Oboe: the studio shader did not compile here; using plain reflections. ' + (gl.getProgramInfoLog(program) || '') + ' ' + (gl.getShaderInfoLog(fs) || '').slice(0, 600));
  };
  setLevel(opt.reflections === 'plain' ? 'plain' : opt.reflections === 'low' ? 'low' : 'high');

  // points used to frame the flute from any direction
  const fitPts = [];
  const box = new THREE.Box3();
  T.root.updateMatrixWorld(true);
  for (const m of T.meshes) {
    let j = m.parent; while (j && !/^joint:/.test(j.name)) j = j.parent;
    const p = m.geometry.attributes.position, step = Math.max(1, Math.floor(p.count / 1500));
    for (let i = 0; i < p.count; i += step) { const v = V3().fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); v.j = j; v.s = ROOT_Y - v.y; fitPts.push(v); box.expandByPoint(v); }
    // and the extremes along the flute, so the nearest end is never cut off in an end-on view
    m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const v = V3(x, y, z).applyMatrix4(m.matrixWorld); v.j = j; v.s = ROOT_Y - v.y; fitPts.push(v); }
  }
  const centre = box.getCenter(V3());
  // taken apart: reed, barrel, upper joint, lower joint, bell, each slid along the instrument (mm, + = toward the bell)
  // (a number slides the piece along the instrument; a vector, in the model's own frame, any way: the bass's reed comes off along its own line)
  const APART = MD.APART, apartL = {}, apartW = {};
  for (const [j, o] of Object.entries(APART)) { apartL[j] = typeof o === 'number' ? V3(o, 0, 0) : V3(...o); apartW[j] = V3(apartL[j].y, -apartL[j].x, apartL[j].z); }
  // and each end joint turns as it comes off (you twist gently as you pull), so putting it back shows the lining up:
  // the embouchure hole in line with the keys, the foot's rod in line with the middle of the last body key
  
  let apart = 0, apartTo = 0;
  // a point given in the assembled flute's coordinates, where it is now (its joint may be slid off and turned)
  const jointPlace = v => { const g = T.joints[T.jointOf(v.x)]; g.updateMatrix(); return v.applyMatrix4(g.matrix).applyMatrix4(T.root.matrix); };
  box.max.y += MD.reach[0]; box.min.y -= MD.reach[1];

  /* ---- contact shadow on a floor below, baked once ---- */
  const floorY = ROOT_Y - MD.floorS - 2.5;
  const shadow = (() => {
    const W = 256, H = 256, halfW = MD.shadow.half, halfH = MD.shadow.half, cx = 0, cz = MD.shadow.cz;
    const rtA = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false }), rtB = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false });
    const cam = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 1, 1200);
    cam.position.set(cx, floorY + 900, cz); cam.up.set(0, 0, -1); cam.lookAt(cx, 0, cz);
    const sil = new THREE.ShaderMaterial({
      uniforms: { y0: { value: floorY } }, depthTest: false, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: 'varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'varying float h; void main(){ float k = 1.0 - 0.8 * smoothstep(0.0, 150.0, h); gl_FragColor = vec4(k, k, k, 1.0); }',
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
  const camera = new THREE.PerspectiveCamera(20, 2, 20, 8000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.09;
  controls.minPolarAngle = 0.03; controls.maxPolarAngle = Math.PI - 0.03;
  controls.zoomSpeed = 0.9; controls.screenSpacePanning = true;
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  controls.target.copy(centre);
  // (2026-11-19) scroll and pinch zoom in toward the pointer, not the middle: point at a part to look at it closely
  controls.zoomToCursor = true;

  let W = 2, H = 2, cssScale = 1, disposed = false, raf = 0, viewName = null, labelMode = 'off', lowRes = false, slow = 0, lastFrame = 0, avgF = 0;
  const viewCbs = [];
  const insets = () => opt.insets || ({ l: 10, r: 10, t: 26, b: 66 });

  const tmpR = V3(), tmpU = V3(), tmpF = V3(), tmpV = V3();
  function frameFor(az, el, xr) {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    tmpF.set(-Math.sin(a) * Math.cos(e), -Math.sin(e), -Math.cos(a) * Math.cos(e));
    tmpR.crossVectors(tmpF, AY).normalize(); tmpU.crossVectors(tmpR, tmpF).normalize();
    const ins = insets(), aw = Math.max(40, W - ins.l - ins.r), ah = Math.max(40, H - ins.t - ins.b);
    const th = Math.tan(camera.fov * Math.PI / 360) * (ah / H), tw = Math.tan(camera.fov * Math.PI / 360) * (aw / H);
    // (where the parts will be once a take-apart under way has finished; a close-up keeps its stretch of the flute)
    const pts = (xr ? fitPts.filter(p => p.s >= xr[0] && p.s <= xr[1]) : fitPts).map(p => { const v = p.clone(); v.addScaledVector(apartW[p.j.name.slice(6)], apartTo); return v; });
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
  // How far up and down the instrument the view may go: the whole oboe, and beyond its ends while taken apart
  // (the reed slides 118 mm up, the bell 28 mm down)
  const reach = new THREE.Box3();
  function reachBox() { reach.copy(box); reach.max.y += MD.reach[0] * apart; reach.min.y -= MD.reach[1] * apart; return reach; }
  // gliding up or down the instrument while a button is held (+1 = toward the reed)
  let glideDir = 0, glideLast = 0;
  function fireView() { viewName = null; for (const cb of viewCbs) { try { cb(); } catch (e) { console.error(e); } } }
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
  const SILVER = new THREE.Color(0xeeeeec);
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
      m.metalness = 1 - 0.62 * k; m.roughness = 0.07 + 0.2 * k;
      m.clearcoat = Math.max(0.001, k); m.clearcoatRoughness = 0.06;   // (never 0: that would swap shaders, a hitch on the first note)
      m.emissive.copy(p.colTo).multiplyScalar(0.3 * k);
      if (p === hovered) m.emissive.addScalar(0.1);                       // the key under the pointer glows faintly: it can be tapped
    }
    for (const f of T.fingers) {
      if (Math.abs(f.to - f.a) > 1e-3) { f.a += (f.to - f.a) * Math.min(1, dt * 18); if (Math.abs(f.to - f.a) < 0.01) f.a = f.to; busy = true; }
      f.mat.opacity = 0.93 * f.a; f.mesh.visible = f.a > 0.01;
    }
    if (apart !== apartTo) {
      const d = apartTo - apart, step = dt * 2.2;
      apart = Math.abs(d) <= step ? apartTo : apart + Math.sign(d) * step;
      const e = apart * apart * (3 - 2 * apart);
      for (const [j, g] of Object.entries(T.joints)) { g.position.copy(apartL[j]).multiplyScalar(e); g.updateMatrix(); }
      shadow.plane.position.y = floorY + apartW.bell.y * e;                      // the floor stays under the bell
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
  for (const p of PAINTABLE) { p.to = p.x = p.restUp ? 1 : 0; turn(p, p.sign * p.angle * p.x); }

  /* ---- name tags and chips ---- */
  const tags = [], chips = [];
  function clearTags() { for (const t of tags) { t.el.remove(); t.line.remove(); t.dot.remove(); } tags.length = 0; for (const c of chips) c.el.remove(); chips.length = 0; }
  // what each key says in the Fingers and Names views: [part id, fingers text, names text, shown in Fingers only while pressed]
  const CHIPS = CHIP_LIST;
  let pressedNow = new Set();
  // Tap a key (or any part) to see what it is called and who plays it, whatever the labels button says
  const PICK_NAMES = PICK_LIST;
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
    else { const hl = T.root.worldToLocal(hit.point.clone()); text = staticName(owner, mat, hl.x, hl.z); }
    const el = document.createElement('div'); el.className = 'vc3d-chip on vc3d-pick'; el.textContent = text; over.appendChild(el);
    const local = hit.point.clone(); let j = hit.object.parent; while (j && !/^joint:/.test(j.name)) j = j.parent;
    if (j) { j.updateMatrixWorld(); j.worldToLocal(local); }
    pick = { el, local, joint: j, until: performance.now() + 2600, w: el.offsetWidth, h: el.offsetHeight };
    invalidate();
  }
  function layoutPick(now) {
    if (!pick) return false;
    if (now > pick.until) { pick.el.remove(); pick = null; return false; }
    const s = project(pick.joint ? wp.copy(pick.local).applyMatrix4(pick.joint.matrixWorld) : wp.copy(pick.local));
    pick.el.style.transform = `translate(${(s.x - pick.w / 2).toFixed(1)}px,${(s.y - pick.h - 16).toFixed(1)}px)`;
    pick.el.style.opacity = Math.min(1, (pick.until - now) / 400).toFixed(2);
    return true;
  }
  function buildTags() {
    clearTags();
    if (labelMode === 'parts') {
      for (const [text, pos, out] of PARTS) {
        const el = document.createElement('div'); el.className = 'vc3d-tag'; el.textContent = text; over.appendChild(el);
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line'), dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('r', 2.4); svg.appendChild(line); svg.appendChild(dot);
        tags.push({ el, line, dot, pos: V3(...pos), out: out ? V3(...out).normalize() : null, w: 0, h: 0, side: 0, x: 0, y: 0, a: 1 });
      }
      for (const t of tags) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }
    } else if (labelMode === 'fingers' || labelMode === 'names') {
      for (const [id, fin, name, onlyPressed] of CHIPS) {
        const text = labelMode === 'fingers' ? fin : name; if (!text) continue;
        const pid = id === 'trD' || id === 'trDs' ? id + ':t' : id;
        const p = ALL_PARTS[pid] || ALL_PARTS[id]; if (!p || !p.anchor) continue;
        const el = document.createElement('div'); el.className = 'vc3d-chip'; el.textContent = text; over.appendChild(el);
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
    eyeEnd.subVectors(pt, camera.position); const len = eyeEnd.length(); if (len < 10) return false;
    eyeEnd.multiplyScalar((len - 3) / len).add(camera.position);
    for (const k of T.capsules) { if (k.id === skip) continue; const rr = k.r * 0.92; if (segSegDist2(camera.position, eyeEnd, k.a, k.b) < rr * rr) return true; }
    return false;
  }
  // a part's anchor where it is now (it turns with its key)
  function anchorNow(p, out) {
    p.group.updateMatrixWorld();
    out.copy(p.anchor).sub(p.pivot).applyAxisAngle(p.axis || AX, p.rot).add(p.pivot);
    p.joint.updateMatrix();
    return out.applyMatrix4(p.joint.matrix).applyMatrix4(T.root.matrix);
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
        if (labelMode === 'fingers' && c.pid === 'Th' && pressedNow.has('Tb')) a = 0;     // thumb B♭: the thumb is on the lever, say so only there
        anchorNow(p, wp);
        const s = project(wp), up = project(wp.clone().addScaledVector(p.out, 6));
        pv.copy(camera.position).sub(wp).normalize();
        const facing = clamp(pv.dot(p.out), 0, 1);
        a *= smooth(-0.15, 0.2, pv.dot(p.out));
        if (a > 0 && hidden(wp, null)) a = 0;
        // a finger's key round the back or underneath (the thumb, the little fingers) still says so, faded and dashed
        let behind = false;
        if (a < 0.5 && labelMode === 'fingers' && c.prio === 0 && !c.only) { a = 0.62; behind = true; }
        if (labelMode === 'fingers' && c.pid === 'Th' && pressedNow.has('Tb')) { a = 0; behind = false; }
        if (s.behind) a = 0;
        // how big the key is on the screen: its radius in pixels
        camR.setFromMatrixColumn(camera.matrixWorld, 0);
        const edge = project(wp.clone().addScaledVector(camR, p.size || 4)), rpx = Math.hypot(edge.x - s.x, edge.y - s.y);
        let x, y;
        if (facing > 0.5 && rpx > 1.15 * c.w) { x = s.x - c.w / 2; y = s.y - c.h / 2; }          // close up: on the key itself
        else {
          // otherwise beside it, level with it (the keys stand one above another, so above or below would land on the next
          // key): on the side of the instrument's middle line the key is on; the ones down the middle go to the right
          const mid = project(pv.set(T.root.position.x, wp.y, T.root.position.z)), sideways = s.x >= mid.x - 3 ? 1 : -1;
          x = s.x + sideways * (rpx * (0.35 + 0.65 * facing) + 7 + c.w / 2) - c.w / 2; y = s.y - c.h / 2;
        }
        Object.assign(c, { lx: x, ly: y, la: a, down, behindNow: behind });
      }
      const order = chips.slice().sort((a, b) => (a.behindNow - b.behindNow) || (a.prio - b.prio));
      for (const c of order) {
        let a = c.la; const x = c.lx, y = c.ly;
        // no pile-ups: a chip that would cover one already placed waits until the flute is turned or zoomed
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
    if (glideDir && !camAnim) {
      // a steady glide: about two fifths of what is on screen each second (the whole oboe in ~2.5 s, a close-up slower)
      const dt = glideLast ? Math.min(0.05, (now - glideLast) / 1000) : 0.016; glideLast = now;
      const h = 2 * camera.position.distanceTo(controls.target) * Math.tan(camera.fov * Math.PI / 360), dy = glideDir * 0.4 * h * dt;
      controls.target.y += dy; camera.position.y += dy; again = true;
    } else glideLast = 0;
    if (!camAnim && controls.update()) again = true;
    if (controls.autoRotate) again = true;
    const tg = controls.target, rb = reachBox();
    if (!rb.containsPoint(tg)) { const c = rb.clampPoint(tg, V3()), d = c.sub(tg); tg.add(d); camera.position.add(d); }
    const elev = Math.asin(clamp((camera.position.y - floorY) / camera.position.distanceTo(V3(tg.x, floorY, tg.z)), -1, 1));
    shadow.plane.material.uniforms.k.value = 0.3 * smooth(0.02, 0.22, elev);
    shadow.plane.visible = elev > 0.02;
    scene.environmentRotation.y = -Math.atan2(camera.position.x - tg.x, camera.position.z - tg.z);
    if (level !== 'plain') { scene.updateMatrixWorld(); camera.updateMatrixWorld(); writeReflectors(); }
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
  controls.addEventListener('start', () => { camAnim = null; viewName = null; canvas.classList.add('vc3d-drag'); for (const cb of viewCbs) { try { cb(); } catch (e) { console.error(e); } } });
  controls.addEventListener('end', () => canvas.classList.remove('vc3d-drag'));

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
  // keyboard, once the oboe has focus (Tab to it, or click it): arrows turn it, Shift + up / down move along it,
  // Page Up / Down zoom, Home puts it back
  canvas.tabIndex = 0;
  const onKey = e => {
    // Shift + up / down: move along the instrument
    if (e.shiftKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); api.moveAlong(e.key === 'ArrowUp' ? 1 : -1); return; }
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
    // keys: the page's fingering (a Set or array of the shape file's key ids; 'L1h' = the half-hole);
    // color: the note's colour, upper: the next letter's colour for a sharp (blended down the instrument, like the drawing)
    setKeys(keys, color, upper) {
      const K = keys instanceof Set ? keys : new Set(keys || []);
      const L = S.linkage(K);                               // which pads open and close with these keys
      const c0 = color ? new THREE.Color(color) : null, c1 = upper ? new THREE.Color(upper) : c0;
      const mix = (out, s) => out.copy(c0).lerp(c1, clamp((s - MD.mix[0]) / MD.mix[1], 0, 1));
      pressedNow = new Set([...K].map(k => k === 'L1h' ? 'L1' : k));
      for (const p of PAINTABLE) {
        p.to = L.down.has(p.id) ? 1 : 0;                    // away from its rest: a touch pressed, a closed pad opened, an open pad closed
        if (L.lit.has(p.id) && c0) { mix(p.colTo, p.xMid); p.paintTo = 1; } else p.paintTo = 0;
      }
      // a finger on each covered plate (on the ledge under the first plate, for the half-hole)
      for (const f of T.fingers) { f.to = f.show(K) && c0 ? 1 : 0; if (f.to) mix(f.mat.color, f.s); }
      invalidate();
    },
    setLabels(mode) {
      mode = mode === 'fingers' || mode === 'names' || mode === 'parts' ? mode : 'off';
      if (mode === labelMode) return;
      const was = labelMode; labelMode = mode; buildTags();
      if ((was === 'parts') !== (mode === 'parts')) { applyOffset(); camera.updateProjectionMatrix(); if (viewName) frameView(viewName, 350); }
      invalidate();
    },
    setView(name, ms) {
      viewName = VIEWS[name] ? name : 'front';
      applyOffset(); camera.updateProjectionMatrix();
      frameView(viewName, ms == null ? 700 : ms);
    },
    resetView() { api.setView('front'); },
    // Move the view up (+1, toward the reed) or down (-1, toward the bell) the instrument by a share of what is on
    // screen. Returns false when it is already at that end.
    moveAlong(dir, share = 0.3, ms = 300) {
      settle(); readCamera(); fireView();
      const h = 2 * cur.dist * Math.tan(camera.fov * Math.PI / 360), rb = reachBox(), t = cur.target.clone();
      t.y = clamp(t.y + Math.sign(dir) * share * h, rb.min.y, rb.max.y);
      if (Math.abs(t.y - cur.target.y) < 0.5) return false;
      goTo(cur.az, cur.el, cur.dist, t, ms);
      return true;
    },
    // glide up (+1) or down (-1) the instrument until glide(0)
    glide(dir) { glideDir = Math.sign(dir || 0); if (glideDir) { fireView(); invalidate(); } },
    // where the view is along the instrument: 0 = at the bell's end, 1 = at the reed's (for the page's buttons)
    get along() { const rb = reachBox(); return clamp((controls.target.y - rb.min.y) / Math.max(1, rb.max.y - rb.min.y), 0, 1); },
    setCamera(az, el, dist, ms = 0) { viewName = null; const f = frameFor(az, el); goTo(az, el, f.dist * (dist || 1), f.target, ms); },
    lookAt(x, y, z, az, el, dist, ms = 0) { viewName = null; goTo(az, el, dist, V3(x, y, z), ms); },
    // take the oboe apart (reed, barrel, upper joint, lower joint, bell) or put it back together
    setApart(on) {
      apartTo = on ? 1 : 0;
      if (viewName) frameView(viewName, 800);
      invalidate();
    },
    get apart() { return apartTo === 1; },
    // 'high' = the oboe mirrored in itself, 'low' = the studio only, 'plain' = three.js's own shading
    setQuality(q) { setLevel(q); slow = 0; invalidate(); },
    get quality() { return level; },
    setAutoRotate(on) { controls.autoRotate = !!on; controls.autoRotateSpeed = 1.6; invalidate(); },
    onViewChange(cb) { if (typeof cb === 'function') viewCbs.push(cb); return () => { const i = viewCbs.indexOf(cb); if (i >= 0) viewCbs.splice(i, 1); }; },
    resize,
    render: invalidate,
    views: Object.keys(VIEWS),
    get view() { return viewName; },
    get labels() { return labelMode; },
    rootY: ROOT_Y,
    scene, camera, renderer, controls, oboe: T.root, materials: T.M, parts: T.parts,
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
      envRT.dispose(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { /* (already gone) */ }
      canvas.remove(); over.remove(); container.classList.remove('vc3d-root');
      viewCbs.length = 0;
    },
  };

  resize();
  labelMode = 'off'; api.setLabels(opt.labels);
  { viewName = VIEWS[opt.view] ? opt.view : 'front'; applyOffset(); camera.updateProjectionMatrix(); frameView(viewName, 0); }
  invalidate();
  return api;
}

