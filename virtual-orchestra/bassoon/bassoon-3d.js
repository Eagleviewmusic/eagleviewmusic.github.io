// Virtual Bassoon — the 3D bassoon.
// A Heckel-system bassoon (after the Fox Model 685) in real millimetres, built entirely in code: geometry, studio
// reflections, everything. No downloads. Every key turns on its rod or its axle; the page says which keys a fingering
// presses, and bassoon-shape.js (the measurements both pictures are built from) works out which pads open and close.
//
//   import { createBassoon } from './bassoon-3d.js';
//   const b = createBassoon(container, { labels: 'off', view: 'front' });
//   b.setKeys(['LT_W', 'L1', 'L2', 'L3'], '#30C0C6');
//
// The model is written in the shape file's frame: x = X (mm across, + = toward the wing joint and the bocal, the PLAYER'S
// RIGHT), y = H (mm up from the bottom of the boot cap), z = + toward the player (the thumbs' side). The page turns it
// half round, so the fingers' side faces the viewer. Every part is where bassoon-shape.js has it (measured on a
// photograph of a real bassoon, front and back); the depths, which two flat photographs cannot give, are worked out
// here (see "where things lie" below, and virtual-orchestra/_docs/bassoon/bassoon-3d-notes.md).
// The viewer (camera, labels, reflections, taking apart) and the geometry tools are the Virtual Oboe's (oboe-3d.js),
// copied here once; this is its own file now, so a fix there must be copied by hand.
// RUN sh _tools/build-bundle.sh AFTER EVERY EDIT (bassoon-3d.bundle.js is what a page opened by double-click loads).

import * as THREE from './lib/three.module.min.js';
import { OrbitControls } from './lib/OrbitControls.js';
import './bassoon-shape.js';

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
    float a = degrees(atan(d.x, d.z));                                    // round the upright instrument: 0 = toward the camera
    float e = 6.0 + 46.0 * rough;
    float key = fsBand(a, -70.0, -38.0, e);
    float rim = fsBand(a, 46.0, 58.0, 0.9 * e);
    float edge = smoothstep(118.0, 165.0, abs(a));
    // (a slope - the cap's coves, the bell's flare - mirrors the streaks pinched to a point, which reads as a dent: there
    // the streaks fade out, and a slope that faces up shows a soft even light from above instead)
    float tall = 1.0 - smoothstep(0.14, 0.62, abs(d.y));
    return 0.05 + tall * (3.0 * key + 1.4 * rim + 0.4 * edge) + 0.3 * smoothstep(0.3, 0.9, d.y);
  }
  vec3 fsStudio(vec3 d, float rough){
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

// The instrument mirrored in itself (quality 'high'): the reflected ray is first tested against a short list of plain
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
      #ifdef FS_TUBE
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
    col = mix( col, mix( miss, vec3( 0.2, 0.03, 0.045 ) * ( 0.25 + 0.75 * fsStudio( reflect( D, nBest ), 0.3 ) ), 0.62 ), body );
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
function ball(p, r, segs = 24) { const g = new THREE.SphereGeometry(r, segs, Math.max(8, segs >> 1)); g.translate(p.x, p.y, p.z); return g; }
/* ------------------------------------------------------------------ *
 *  Small builders for the clarinet
 * ------------------------------------------------------------------ */
const withUV = g => { if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); return g; };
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
// a ring key: y = 0 at its underside
function ringGeo(R, r) {
  const m = (R + r) / 2;
  return lathe([[0, r + 0.2], [0, R - 0.3], [0.35, R], [1.0, R], [1.45, R - 0.3], [1.6, m + 0.3], [1.6, m - 0.3], [1.45, r + 0.3], [1.0, r], [0.35, r], [0, r + 0.2]], { segs: 56, crease: 50 });
}
// a pad cup: y = 0 at the pad's face, a low dome above
// (2026-11-19 c: a straight wall ~2 mm, a small rolled shoulder, then a shallow cone of ~9° to the point where the arm
// ends, as on real cups; they were low domes)
const cupWall = r => 1.6 + 0.05 * r;
const cupH = r => cupWall(r) + 0.25 + 0.11 * (r - 0.45);
function cupGeo(r) {
  const hw = cupWall(r), c0 = hw + 0.25;
  const top = []; for (let k = 1; k <= 8; k++) { const f = 1 - k / 8; top.push([c0 + (cupH(r) - c0) * (1 - Math.pow(f, 1.5) * (1.5 - 0.5 * f)), (r - 0.45) * f]); }
  return lathe([[0.2, r - 0.55], [0, r - 0.2], [0.25, r], [hw - 0.15, r], [hw, r - 0.1], [hw + 0.15, r - 0.28], [c0, r - 0.45], ...top], { segs: 64, crease: 35 });
}
const padGeo = r => {
  const g = lathe([[-0.95, 0], [-0.95, r - 0.75], [-0.75, r - 0.4], [0.25, r - 0.4], [0.25, 0]], { segs: 40, crease: 50 }), p = g.attributes.position, nn = g.attributes.normal, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const face = nn.getY(i) < -0.9; col[i * 3] = face ? 0.2 : 1; col[i * 3 + 1] = face ? 0.17 : 1; col[i * 3 + 2] = face ? 0.15 : 1; }   // (its face is in its own cup's shade)
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
};
// Cork, thread and cane are small matt things in an evenly lit tent: without a shade of their own they are flat patches.
// This paints one on (a light from the upper left, in front), over any colour the piece already has.
const BAKE_L = V3(0.42, 0.5, -0.76).normalize();
function bakeShade(g) {
  const nn = g.attributes.normal; if (!nn) return g;
  const old = g.attributes.color, col = new Float32Array(nn.count * 3);
  for (let i = 0; i < nn.count; i++) { const h = (nn.getX(i) * BAKE_L.x + nn.getY(i) * BAKE_L.y + nn.getZ(i) * BAKE_L.z) * 0.5 + 0.5, f = 0.5 + 0.58 * h * h; for (let c = 0; c < 3; c++) col[i * 3 + c] = f * (old ? old.array[i * 3 + c] : 1); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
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
// A flat bar along a path: hw[i] = half its width at each point (across the path, lying in the surface), ht[i] = half its
// thickness, Ns[i] = the way out from the surface there. Its section is a rounded slab, so its face mirrors a band of
// the room rather than one flat tone.
function ribbon(P, hw, ht, Ns, segs = 14) {
  const n = P.length, pos = [], idx = [], T = V3(), N = V3(), B = V3();
  for (let i = 0; i < n; i++) {
    T.subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]).normalize();
    N.copy(Ns[i]).addScaledVector(T, -Ns[i].dot(T)).normalize(); B.crossVectors(T, N);
    for (let j = 0; j < segs; j++) {
      const a = j / segs * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
      const cx = Math.sign(c) * Math.pow(Math.abs(c), 0.62), sy = Math.sign(sn) * Math.pow(Math.abs(sn), 0.5);
      // (the top a touch crowned: thicker along its middle line than at its edges)
      const k = ht[i] * (cx > 0 ? 1 + 0.18 * (1 - sy * sy) : 1);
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

/* ------------------------------------------------------------------ *
 *  More builders (the bassoon's own)
 * ------------------------------------------------------------------ */
// a closed smooth outline through the drawing's points, exactly as bassoon-2d.js draws it (a point with a third value
// of 1 is a corner): a dense polyline
function outlinePts(pts, n = 8) {
  const N = pts.length, at = i => pts[(i + N) % N], out = [];
  for (let i = 0; i < N; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t1 = p1[2] ? 0 : 1 / 3, t2 = p2[2] ? 0 : 1 / 3;
    const c1 = [p1[0] + (p2[0] - p0[0]) * t1 / 2, p1[1] + (p2[1] - p0[1]) * t1 / 2], c2 = [p2[0] - (p3[0] - p1[0]) * t2 / 2, p2[1] - (p3[1] - p1[1]) * t2 / 2];
    for (let j = 0; j < n; j++) { const t = j / n, m = 1 - t; out.push([m * m * m * p1[0] + 3 * m * m * t * c1[0] + 3 * m * t * t * c2[0] + t * t * t * p2[0], m * m * m * p1[1] + 3 * m * m * t * c1[1] + 3 * m * t * t * c2[1] + t * t * t * p2[1]]); }
  }
  return out;
}
// an open smooth line through points (the drawing's arms)
function catmullPts(pts, k = 8) {
  const out = [], N = pts.length, at = i => pts[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < k; j++) {
    const t = j / k, p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t2 = t * t, t3 = t2 * t;
    out.push([0, 1].map(c => 0.5 * ((2 * p1[c]) + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)));
  }
  out.push(pts[N - 1].slice(0, 2));
  return out;
}
// a closed polyline, evenly stepped
function evenLoop(P, n) {
  const N = P.length, L = [0]; for (let i = 1; i <= N; i++) L[i] = L[i - 1] + Math.hypot(P[i % N][0] - P[i - 1][0], P[i % N][1] - P[i - 1][1]);
  const out = []; let k = 0;
  for (let j = 0; j < n; j++) { const d = j / n * L[N]; while (k < N - 1 && L[k + 1] < d) k++; const t = (d - L[k]) / ((L[k + 1] - L[k]) || 1), a = P[k], b = P[(k + 1) % N]; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  return out;
}
const loopArea = P => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const inLoop = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
// the nearest point of an open line [[x, y], ...] to a point
const nearOnLine = (L, x, y) => { let best = L[0], bd = 1e18; for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], ux = b[0] - a[0], uy = b[1] - a[1], t = clamp(((x - a[0]) * ux + (y - a[1]) * uy) / ((ux * ux + uy * uy) || 1), 0, 1), px = a[0] + ux * t, py = a[1] + uy * t, d = (x - px) * (x - px) + (y - py) * (y - py); if (d < bd) { bd = d; best = [px, py]; } } return best; };
const nearLoop = (P, x, y) => { let d = 1e9; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], ux = b[0] - a[0], uy = b[1] - a[1], t = clamp(((x - a[0]) * ux + (y - a[1]) * uy) / ((ux * ux + uy * uy) || 1), 0, 1); d = Math.min(d, Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t)); } return d; };
// A plate with any outline: `loop` = its outline as a closed polyline [[u, v], ...]; map(u, v, h) = where the plate's
// own point (u, v), h above its middle sheet, lies in the model. A rolled edge all round; a low dome on its face where
// the outline can be seen whole from a point inside it (most touches), else a flat face (hooks and guards).
function plateOf(loop, map, o = {}) {
  const T = o.thick || 1.8, dome = o.dome != null ? o.dome : 0.45, eg = Math.min(o.edge || 0.75, T * 0.48), NT = o.NT || Math.max(40, Math.min(132, Math.round(loop.length * 0.9)));
  let Q = evenLoop(loop, NT); if (loopArea(Q) < 0) Q.reverse();
  // (a cut's two ends are corners of the outline: the nearest point of the stepped outline is put exactly on each, so
  // no stretch of it runs across the corner, half on the cut and half off it)
  for (const sg of o.cut || []) for (const e of [[sg[0], sg[1]], [sg[2], sg[3]]]) { let bk = 0, bd = 1e9; Q.forEach((q, k) => { const d = Math.hypot(q[0] - e[0], q[1] - e[1]); if (d < bd) { bd = d; bk = k; } }); if (bd < 1.5) Q[bk] = e; }
  // the way in, at every point of the outline
  const inw = Q.map((q, i) => { const a = Q[(i - 1 + NT) % NT], b = Q[(i + 1) % NT], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1; return [-ty / l, tx / l]; });
  // (Round a tight corner or a blunt end, points moved straight in cross over one another, and the ring ties itself in
  // a small knot: the face over such a ring came out flat, or folded. So a point that has landed nearer the outline than
  // it was sent is pushed off the nearest stretch of outline until it is that far from every stretch: the knot's points
  // all come to the corner of the smaller outline.)
  const Qc = Q.concat([Q[0]]);
  const inset = d => snap(Q.map((q, i) => {
    let p = [q[0] + inw[i][0] * d, q[1] + inw[i][1] * d];
    for (let it = 0; it < 10; it++) { const n = nearOnLine(Qc, p[0], p[1]), dd = Math.hypot(p[0] - n[0], p[1] - n[1]); if (dd >= d - 2e-3 || dd < 1e-9) break; p = [n[0] + (p[0] - n[0]) / dd * d, n[1] + (p[1] - n[1]) / dd * d]; }
    return p;
  }));
  // (the points gathered in a corner become exactly one point)
  const snap = P => { const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.06; for (let i = 1; i < P.length; i++) if (near(P[i], P[i - 1])) P[i] = P[i - 1]; for (let i = P.length - 1; i > 0 && near(P[i], P[0]); i--) P[i] = P[0]; return P; };
  const pos = [], idx = [], rings = [], edgeRings = [];
  const ring = (P, h, hf) => { const base = pos.length / 3; for (const q of P) { const p = map(q[0], q[1], hf ? hf(q[0], q[1], h) : h); pos.push(p.x, p.y, p.z); } rings.push(base); edgeRings.push({ base, P, h }); return base; };
  const band = (a, b) => { for (let k = 0; k < NT; k++) { const k1 = (k + 1) % NT; idx.push(a + k, b + k, a + k1, a + k1, b + k, b + k1); } };
  // the edge, rolled: from the underside round to the face
  const NE = 6, inner = inset(eg);
  let prev = ring(inner, -T / 2);
  for (let i = 1; i < NE; i++) { const a = -Math.PI / 2 + i / NE * Math.PI, r = ring(inset(eg * (1 - Math.cos(a))), T / 2 * Math.sin(a)); band(prev, r); prev = r; }
  const top = ring(inner, T / 2); band(prev, top);
  const bottom = rings[0];
  // a point that sees the whole outline?
  let c = null;
  { let cx = 0, cy = 0; for (const q of inner) { cx += q[0]; cy += q[1]; } cx /= NT; cy /= NT;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of inner) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    // (the plate's middle, the middle of its box, then points all over the box, nearest the middle first. The test is
    // on the outline itself: the ring inside it may have points gathered in a corner or along a narrow tail.)
    const tries = [[cx, cy], [(x0 + x1) / 2, (y0 + y1) / 2]], grid = [];
    for (let a = 1; a < 12; a++) for (let b = 1; b < 12; b++) grid.push([x0 + (x1 - x0) * a / 12, y0 + (y1 - y0) * b / 12]);
    grid.sort((p, q) => Math.hypot(p[0] - cx, p[1] - cy) - Math.hypot(q[0] - cx, q[1] - cy));
    for (const t of tries.concat(grid)) { if (!inLoop(inner, t[0], t[1]) || nearLoop(inner, t[0], t[1]) < 0.6) continue; let ok = true; for (let i = 0; i < NT && ok; i++) { const a = Q[i], b = Q[(i + 1) % NT], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (((a[0] - t[0]) * (b[1] - t[1]) - (b[0] - t[0]) * (a[1] - t[1])) / l < 0.05) ok = false; } if (ok) { c = t; break; } } }
  // the underside: flat, with corners of its own
  const tri = P => THREE.ShapeUtils.triangulateShape(P.map(q => new THREE.Vector2(q[0], q[1])), []);
  const wound = (P, f) => { const A = P[f[0]], B = P[f[1]], D = P[f[2]]; return (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]) > 0 ? [f[0], f[2], f[1]] : [f[0], f[1], f[2]]; };   // (wound like the rolled edge, whichever way the triangulation comes back)
  const under = tri(inner), bc = ring(inner, -T / 2);
  const own = new Set([bc]); let ownEnd = bc + NT;
  for (const f of under) { const [a, b, d] = wound(inner, f); idx.push(bc + a, bc + d, bc + b); }
  const spine = o.spine || null, level = [], exact = []; let hOf = null;
  if ((c || spine) && !o.flatFace) {
    // The face: it rises within a few millimetres of its edge (a pillow) and swells gently over its whole length and
    // breadth. Each point of the outline is drawn in toward the plate's middle: one point, or, for a long or hooked
    // plate, the nearest point of the line down its middle. Heights are smoothed round each ring, so a square corner
    // leaves no fold running in from it.
    const NR = o.NR || 7, Dp = o.pillow || 3.2, crown = o.crown != null ? o.crown : 0.45;
    const mids = inner.map(q => spine ? nearOnLine(spine, q[0], q[1]) : c);
    let mx = 0, my = 0; for (const q of inner) { mx += q[0]; my += q[1]; } mx /= NT; my /= NT;
    let sxx = 0, sxy = 0, syy = 0; for (const q of inner) { const dx = q[0] - mx, dy = q[1] - my; sxx += dx * dx; sxy += dx * dy; syy += dy * dy; }
    const th = 0.5 * Math.atan2(2 * sxy, sxx - syy), ax = [Math.cos(th), Math.sin(th)]; let ea = 0, eb = 0;
    for (const q of inner) { const dx = q[0] - mx, dy = q[1] - my; ea = Math.max(ea, Math.abs(dx * ax[0] + dy * ax[1])); eb = Math.max(eb, Math.abs(-dx * ax[1] + dy * ax[0])); }
    // (the rise is over before the middle is reached, even on a narrow blade: so the face is level across its middle, with no ridge down it)
    const reach = inner.map((q, k) => Math.min(Dp, 0.78 * Math.hypot(q[0] - mids[k][0], q[1] - mids[k][1])));
    // A plate with a square end beside a roller is a pillow CUT STRAIGHT THROUGH there (o.cut: those stretches of the
    // outline, [[x0, y0, x1, y1], ...]): along a cut the face does not come down to the edge, the edge's own rim follows
    // the face up. So the rise is measured from the rest of the outline only, and no two slopes meet in a corner (where
    // a mirror finish showed their mitre as a fold running in from the corner).
    const onCut = Q.map(q => (o.cut || []).some(s => { const n = nearOnLine([[s[0], s[1]], [s[2], s[3]]], q[0], q[1]); return Math.hypot(q[0] - n[0], q[1] - n[1]) < 0.05; }));
    const hasCut = onCut.some(Boolean), open = [];
    if (hasCut) for (let i = 0; i < NT; i++) { const j = (i + 1) % NT; if (!(onCut[i] && onCut[j]) && inner[i] !== inner[j]) open.push(inner[i], inner[j]); }
    const dOpen = (u, v) => { let d = 1e9; for (let i = 0; i < open.length; i += 2) { const a = open[i], b = open[i + 1], ux = b[0] - a[0], uy = b[1] - a[1], t = clamp(((u - a[0]) * ux + (v - a[1]) * uy) / ((ux * ux + uy * uy) || 1), 0, 1); d = Math.min(d, Math.hypot(u - a[0] - ux * t, v - a[1] - uy * t)); } return d; };
    // A plate with square corners and no cut (o.round): there the rise is measured from the line where it ENDS (each
    // point of the outline moved in by its own reach; the points that land too near another edge, in a corner, are
    // left out): round that line's corners the height goes round in a quarter circle, and the plate's own corner stays low.
    let E = null;
    if (o.round && !hasCut) {
      const pts = []; inner.forEach((q, k) => { const r = Math.max(0.3, reach[k]), p = [q[0] + inw[k][0] * r, q[1] + inw[k][1] * r]; if (inLoop(inner, p[0], p[1]) && nearLoop(inner, p[0], p[1]) > r - 0.05) pts.push(p); });
      if (pts.length > 5) E = pts;
    }
    const rise = (u, v, k) => {
      const r = k == null ? Dp : Math.max(0.3, reach[k]);
      if (E) { if (inLoop(E, u, v)) return 1; const m = nearLoop(E, u, v) / r; return m >= 1 ? 0 : 1 - m * m; }
      const e = Math.min(1, (hasCut ? dOpen(u, v) : nearLoop(inner, u, v)) / r); return 1 - (1 - e) * (1 - e);
    };
    const hAt = (u, v, k) => { const dx = u - mx, dy = v - my, pp = (dx * ax[0] + dy * ax[1]) / (ea || 1), qq = (-dx * ax[1] + dy * ax[0]) / (eb || 1); return T / 2 + (dome + crown * Math.max(0, 1 - 0.5 * pp * pp - 0.5 * qq * qq)) * rise(u, v, k); };
    if (hasCut) {                                        // (the rim along a cut: up with the face)
      const L = inner.map((q, k) => hAt(q[0], q[1], k) - T / 2);
      for (const R of edgeRings) if (R.h > 0) R.P.forEach((q, k) => { if (L[k] < 1e-4) return; const p = map(q[0], q[1], R.h + L[k] * R.h / (T / 2)), at = (R.base + k) * 3; pos[at] = p.x; pos[at + 1] = p.y; pos[at + 2] = p.z; });
    }
    let pr = top, last = inner; hOf = hAt;
    const groups = []; for (let k = 0; k < NT; k++) { if (k && inner[k] === inner[k - 1]) groups[groups.length - 1].push(k); else groups.push([k]); }
    if (groups.length > 1 && inner[NT - 1] === inner[0]) groups[0].unshift(...groups.pop());
    const rhos = []; for (let j = 1; j < NR; j++) rhos.push(1 - Math.pow(j / NR, 1.6)); if (spine) rhos.push(0.1, 0.02);
    for (const rho of rhos) {
      const P = inner.map((q, k) => [mids[k][0] + (q[0] - mids[k][0]) * rho, mids[k][1] + (q[1] - mids[k][1]) * rho]);
      let hs = P.map((q, k) => hAt(q[0], q[1], k));
      // (not along a cut: there the heights are smooth as they stand, and smoothing would drag the face down round the cut's ends)
      for (let it = 0; it < (hasCut ? 0 : 14); it++) hs = hs.map((h, k) => (hs[(k - 1 + NT) % NT] + 2 * h + hs[(k + 1) % NT]) / 4);
      for (const gp of groups) if (gp.length > 1) { let m = 0; for (const k of gp) m += hs[k]; m /= gp.length; for (const k of gp) hs[k] = m; }   // (the points gathered in a corner stay one point)
      const base = pos.length / 3; P.forEach((q, k) => { const pt = map(q[0], q[1], hs[k]); pos.push(pt.x, pt.y, pt.z); if (hasCut) exact.push([base + k, q[0], q[1], k]); else if (spine && rho <= 0.1) level.push([base + k, q[0], q[1]]); });
      band(pr, base); pr = base; last = P;
    }
    if (spine) { for (const f of tri(last)) { const [a, b, d] = wound(last, f); idx.push(pr + a, pr + b, pr + d); } }
    else { const ct = pos.length / 3, pc = map(c[0], c[1], hAt(c[0], c[1])); pos.push(pc.x, pc.y, pc.z); if (hasCut) exact.push([ct, c[0], c[1], null]); for (let k = 0; k < NT; k++) idx.push(pr + k, ct, pr + (k + 1) % NT); }
  } else {
    const tc = ring(inner, T / 2);                       // (a flat face has corners of its own, so it stays flat)
    own.add(tc); ownEnd = tc + NT;
    for (const f of under) { const [a, b, d] = wound(inner, f); idx.push(tc + a, tc + b, tc + d); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  // facing out? (the face's first corner should look along the way up)
  const q0 = inner[0], up = map(q0[0], q0[1], 1).sub(map(q0[0], q0[1], 0)), n0 = V3().fromBufferAttribute(g.attributes.normal, top);
  if (n0.dot(up) < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); }
  // (the points gathered in a corner are one point of the surface: they share one normal, or the line in from the
  // corner shows as a fold. The flat underside's and a flat face's own points keep theirs.)
  { const P3 = g.attributes.position, N3 = g.attributes.normal, at = new Map();
    for (let i = 0; i < P3.count; i++) { if (own.has(i - i % NT) && i < ownEnd) continue; const key = P3.getX(i).toFixed(4) + ',' + P3.getY(i).toFixed(4) + ',' + P3.getZ(i).toFixed(4); let l = at.get(key); if (!l) at.set(key, l = []); l.push(i); }
    for (const l of at.values()) { if (l.length < 2) continue; let x = 0, y = 0, z = 0; for (const i of l) { x += N3.getX(i); y += N3.getY(i); z += N3.getZ(i); } const n = Math.hypot(x, y, z) || 1; for (const i of l) N3.setXYZ(i, x / n, y / n, z / n); } }
  for (const [i, u, v] of level) { const w = map(u, v, 1).sub(map(u, v, 0)).normalize(); g.attributes.normal.setXYZ(i, w.x, w.y, w.z); }
  // (A cut plate's face: its points lie exactly on the height worked out above, so each gets that surface's own normal.
  // Normals averaged from the triangles were a few degrees out along the line from a cut's corner to the middle, where
  // the triangles are long and thin, and polished silver showed that as a faint fold.)
  for (const [i, u, v, k] of exact) {
    const e = 0.12, h = hOf(u, v, k), hu = (hOf(u + e, v, k) - hOf(u - e, v, k)) / 2, hv = (hOf(u, v + e, k) - hOf(u, v - e, k)) / 2;
    const p0 = map(u, v, h), n = map(u + e, v, h + hu).sub(p0).cross(map(u, v + e, h + hv).sub(p0));
    if (n.dot(map(u, v, h + 1).sub(p0)) < 0) n.negate(); n.normalize(); g.attributes.normal.setXYZ(i, n.x, n.y, n.z);
  }
  return withUV(g);
}
// A skin through rings of points (each ring closed, the same number of points in each): { y, pts: [[x, z], ...] }.
// uv: round the ring, and up the instrument (one turn of the wood's picture every `tile` millimetres)
function loftRings(rings, o = {}) {
  const N = rings[0].pts.length, W = N + 1, pos = [], uv = [], idx = [], tile = o.tile || 256;
  for (const r of rings) for (let j = 0; j <= N; j++) { const p = r.pts[j % N]; pos.push(p[0], r.y, p[1]); uv.push(j / N, r.y / tile); }
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < N; j++) { const a = i * W + j, b = a + 1, c = a + W, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const nn = g.attributes.normal;
  // outward? and one normal where the skin closes on itself
  let s = 0; const cx = o.cx || 0, cz = o.cz || 0;
  for (let j = 0; j < N; j += 7) { const k = Math.floor(rings.length / 2) * W + j; s += (pos[k * 3] - cx) * nn.getX(k) + (pos[k * 3 + 2] - cz) * nn.getZ(k); }
  if (s < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); }
  for (let i = 0; i < rings.length; i++) { const a = i * W, b = a + N, x = nn.getX(a) + nn.getX(b), y = nn.getY(a) + nn.getY(b), z = nn.getZ(a) + nn.getZ(b), l = Math.hypot(x, y, z) || 1; nn.setXYZ(a, x / l, y / l, z / l); nn.setXYZ(b, x / l, y / l, z / l); }
  return g;
}
// a flat face with any outline (and round holes in it), at height y, looking up (dir 1) or down (-1)
function flatFace(pts, y, dir, holes = []) {
  const V = q => new THREE.Vector2(q[0], q[1]), all = pts.concat(...holes), faces = THREE.ShapeUtils.triangulateShape(pts.map(V), holes.map(h => h.map(V)));
  const pos = [], nor = [], idx = [];
  for (const q of all) { pos.push(q[0], y, q[1]); nor.push(0, dir, 0); }
  const a0 = V3(all[faces[0][0]][0], 0, all[faces[0][0]][1]), a1 = V3(all[faces[0][1]][0], 0, all[faces[0][1]][1]), a2 = V3(all[faces[0][2]][0], 0, all[faces[0][2]][1]);
  const flip = a1.sub(a0).cross(a2.sub(a0)).y * dir < 0;
  for (const [a, b, c] of faces) { if (flip) idx.push(a, c, b); else idx.push(a, b, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  return withUV(g);
}
const circlePts = (x, z, r, n = 40) => { const out = []; for (let k = 0; k < n; k++) { const a = k / n * 2 * Math.PI; out.push([x + r * Math.cos(a), z + r * Math.sin(a)]); } return out; };
// a lathe standing on the instrument's own upright, about the line through (x, z)
const upLathe = (prof, x, z, o = {}) => { const g = lathe(prof, Object.assign({ segs: 72, crease: 40 }, o)); g.translate(x, 0, z); return g; };
// the maple's picture: red stain with dark flames ACROSS the tube, soft, a few millimetres apart, none quite straight
function flameTexture() {
  const W = 512, H = 1024, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#a41a2e'; g.fillRect(0, 0, W, H);
  // broad lighter and darker clouds, so no two stretches of the tube are quite one red
  g.filter = 'blur(28px)';
  for (let i = 0; i < 40; i++) { const x = rnd() * W, y = rnd() * H, w = 60 + rnd() * 160, h = 50 + rnd() * 150, lite = rnd() < 0.5; g.fillStyle = lite ? 'rgba(204,52,72,.2)' : 'rgba(112,10,28,.2)'; for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) g.fillRect(x + dx - w / 2, y + dy - h / 2, w, h); }
  // the flames: 4 px to the millimetre up the tube; one about every 6 mm
  // (as photo A has them, and as the flat drawing draws them since 2026-12-28: each line is thickest near its middle
  //  and tapers to nothing; a line that goes all the way round keeps its thickness, so it meets itself; some come in
  //  pairs; the wood is a shade darker under a strong one)
  const line = (y, a, b, thick, alpha, color = '66,3,13') => {
    g.fillStyle = `rgba(${color},${alpha})`;
    const n = 40, ph = rnd() * 6.3, amp = 0.4 + rnd() * 1.5, f = 1 + Math.floor(rnd() * 2), round = b - a >= W, top = [], bot = [];
    for (let k = 0; k <= n; k++) {
      const t = k / n, x = a + (b - a) * t, yy = y + amp * Math.sin(ph + t * (b - a) / W * 6.283 * f) + 0.5 * Math.sin(ph * 3 + t * (b - a) / W * 6.283 * 5);
      const hw = thick / 2 * (round ? 0.72 + 0.28 * Math.sin(ph * 2 + t * 6.283) : Math.pow(Math.sin(Math.PI * t), 0.6));
      top.push([x, yy - hw]); bot.push([x, yy + hw]);
    }
    for (const dy of [-H, 0, H]) for (const dx of [-W, 0, W]) {
      g.beginPath(); top.forEach((p, k) => k ? g.lineTo(p[0] + dx, p[1] + dy) : g.moveTo(p[0] + dx, p[1] + dy)); for (let k = n; k >= 0; k--) g.lineTo(bot[k][0] + dx, bot[k][1] + dy);
      g.closePath(); g.fill();
    }
  };
  let y = 0; const marks = [];
  while (y < H) { marks.push([y, rnd(), rnd(), rnd(), rnd()]); y += 13 + rnd() * 20; }
  g.filter = 'blur(4px)';
  for (const [yy, q, r1, r2] of marks) if (q < 0.5) { const full = r1 < 0.62, a = full ? 0 : r1 * W; line(yy + 6, a, full ? W : a + W * (0.35 + 0.5 * r2), 12, 0.15, '40,2,8'); }
  g.filter = 'blur(0.5px)';
  for (const [yy, q, r1, r2, r3] of marks) {
    const full = r1 < 0.62, a = full ? 0 : r1 * W, b = full ? W : a + W * (0.35 + 0.5 * r2), strong = q < 0.5;
    line(yy, a, b, strong ? 3.4 + r3 * 2.4 : 1.9 + r3 * 1.5, strong ? 0.86 : 0.62);
    if (strong && r3 < 0.3) line(yy + 6 + r2 * 3, a + 20, b - 20, 1.7, 0.55);
  }
  g.filter = 'blur(0.5px)';
  for (let i = 0; i < 30; i++) { const yy = rnd() * H, a = rnd() * W; line(yy, a, a + W * (0.2 + rnd() * 0.5), 1.5, 0.42); }
  g.filter = 'none';
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
// rosewood for the hand rest: brown with long dark streaks
function roseTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d');
  let seed = 91; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#7d4034'; g.fillRect(0, 0, 256, 256);
  g.filter = 'blur(1.2px)';
  for (let i = 0; i < 150; i++) { const x = rnd() * 256, w = 0.8 + rnd() * rnd() * 5, dark = rnd() < 0.7; g.fillStyle = dark ? `rgba(48,20,14,${(0.2 + rnd() * 0.35).toFixed(2)})` : `rgba(176,104,82,${(0.12 + rnd() * 0.2).toFixed(2)})`; const y = rnd() * 256, h = 60 + rnd() * 240; g.fillRect(x, y, w, h); g.fillRect(x, y - 256, w, h); }
  g.filter = 'none';
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/* ------------------------------------------------------------------ *
 *  The bassoon: where things lie (all from bassoon-shape.js)
 * ------------------------------------------------------------------ */
// The model is written in the shape file's own frame: x = X (millimetres across, + toward the wing joint and the bocal,
// the PLAYER'S RIGHT), y = H (up from the bottom of the boot cap), z = + toward the player (the thumbs' side); the finger
// holes face -z. The page then turns the whole model half round, so the front (the fingers' side) faces the viewer.
//
// The shape file was measured on two photographs, front and back, so it has no depths. This file supplies them:
//   - each joint's cross-section (below), so a part drawn on a face lies on the wood there;
//   - TURN: which rod or axle each key turns on;
//   - ONCE: the parts both photographs show (they stand at the instrument's edge), built one time only.
// What is measured and what is judged is set out in virtual-orchestra/_docs/bassoon/bassoon-3d-notes.md.
const S = globalThis.BassoonShape;
const LX = S.axes.long, WX = S.axes.wing;
const BOOT_TOP = 408, WOOD_TOP = 836, WING_TOP = S.wing.top, BELL_FROM = S.joints.bell[0];
// (the shape file flares the bell's last 45 mm, after the picture of another Fox; the master photograph is straight
//  up to a short cove under the cream ring, and the 3D bell follows it)
const LONG_PROFILE = S.longProfile.filter(q => q[0] < 1300).concat([[1321, 49.5], [1328, 50.3], [1332, 52.4], [1334.6, 55.4], [1336.5, 58.4]]);
const RL = H => interp(LONG_PROFILE, clamp(H, BOOT_TOP, 1336.5)) / 2;         // the long joint's and the bell's radius
const BOCAL_TURN = 62;                                                    // how far the bocal is turned from the wing's line toward the player (degrees)
// A cross-section is the outline stretched round a few circles. The long joint and the bell: one circle. The boot: an
// oval, fatter on the long joint's side. The wing joint: its own tube, and a lip to the front and one to the back that
// lie against the long joint; where the lip's edge meets the long joint is what each photograph shows as the seam
// between the two (S.seam), so the thick ridge the finger holes are drilled through comes out where the photograph has it.
function lip(xs, sg, R, rl, sink) {
  const th = sg * Math.acos(clamp((xs - LX) / R, -1, 1)), D = R + rl - sink, beta = Math.acos(clamp((R * R + D * D - rl * rl) / (2 * R * D), -1, 1)), a = th - sg * beta;
  return { x: LX + D * Math.cos(a), z: D * Math.sin(a), r: rl };
}
const seamAt = (face, H) => interp(S.seam[face], clamp(H, BOOT_TOP, WOOD_TOP));
// The wing's own tube. Its outer edge is straight (S.wing.outer); its radius at each height is the one that makes a
// round tube meet the long joint where the photographs show the seam: about 46 mm across from the boot up to the
// thumb keys (the long joint lies in its hollowed side), slimming to 28 mm at the top. [H, radius]
const WING_R = [[408, 23], [600, 22.6], [628, 21.8], [664, 18.6], [690, 17.4], [702, 16.2], [730, 14.8], [780, 14.2], [836, 14]];
const ridgeAt = H => smooth(S.ramps[1][0], S.ramps[1][1], H) * (1 - smooth(S.ramps[0][0], S.ramps[0][1], H));
function wingC(H) {
  if (H > WOOD_TOP) return [{ x: WX, z: 0, r: (S.wing.ringTop[1] - S.wing.ringTop[0]) / 2 }];
  const rT = interp(WING_R, H), R = RL(H), ridge = ridgeAt(H);
  // (the front lip is the carved ridge: a crisp edge; elsewhere the lips only trim the seam to where it was measured)
  return [{ x: S.wing.outer - rT, z: 0, r: rT }, lip(seamAt('front', H), -1, R, 3 + 1.6 * ridge, 1.2 + 0.6 * ridge), lip(seamAt('back', H), 1, R, 3, 1.2)];
}
function bootC(H) { const W = interp(S.bootProfile, clamp(H, 0, BOOT_TOP)), a = 0.385 * W, b = 0.335 * W; return [{ x: -W / 2 + a, z: 0, r: a }, { x: W / 2 - b, z: 0, r: b }]; }
const circlesOf = (joint, H) => joint === 'boot' ? bootC(H) : joint === 'wing' ? wingC(clamp(H, BOOT_TOP, WING_TOP)) : [{ x: LX, z: 0, r: RL(H) }];
// the outline of a cross-section as n points, by the angle round a point inside it (so flat stretches get points too)
function sectionRing(C, n, cx, cz, off = 0) {
  const K = 360, hs = new Float32Array(K), ux = new Float32Array(K), uz = new Float32Array(K);
  for (let k = 0; k < K; k++) { const a = k / K * 2 * Math.PI; ux[k] = Math.cos(a); uz[k] = Math.sin(a); let b = -1e9; for (const c of C) b = Math.max(b, c.x * ux[k] + c.z * uz[k] + c.r + off); hs[k] = b - cx * ux[k] - cz * uz[k]; }
  const out = [];
  for (let j = 0; j < n; j++) { const a = j / n * 2 * Math.PI, dx = Math.cos(a), dz = Math.sin(a); let t = 1e9; for (let k = 0; k < K; k++) { const d = dx * ux[k] + dz * uz[k]; if (d > 0.05) t = Math.min(t, hs[k] / d); } out.push([cx + dx * t, cz + dz * t]); }
  return out;
}
// The surface a face shows at X: its depth and the way out from it there, `off` above the wood. Past the point where
// the surface has turned `thMax` degrees away from the face, a part goes on straight (it stands off the side).
const TH = 62;
function hullAt(C, off, sg, X, thMax = TH) {
  const sn = Math.sin(thMax * RAD), cs = Math.cos(thMax * RAD);
  let pR = null, pL = null, bR = -1e9, bL = -1e9;
  for (const c of C) {
    const r = c.r + off, sR = c.x * sn + sg * c.z * cs + r, sL = -c.x * sn + sg * c.z * cs + r;
    if (sR > bR) { bR = sR; pR = [c.x + r * sn, c.z + sg * r * cs]; }
    if (sL > bL) { bL = sL; pL = [c.x - r * sn, c.z + sg * r * cs]; }
  }
  const t = sn / cs;
  if (X >= pR[0]) return { z: pR[1] - sg * (X - pR[0]) * t, nx: sn, nz: sg * cs };
  if (X <= pL[0]) return { z: pL[1] - sg * (pL[0] - X) * t, nx: -sn, nz: sg * cs };
  let best = -1e9, out = null;
  for (const c of C) {
    const r = c.r + off, dx = X - c.x; if (Math.abs(dx) > r) continue;
    const h = Math.sqrt(r * r - dx * dx), v = sg * c.z + h;
    if (v > best) { best = v; out = { z: c.z + sg * h, nx: dx / r, nz: sg * h / r }; }
  }
  for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) {
    const a = C[i], b = C[j], Dx = b.x - a.x, Dz = b.z - a.z, d = Math.hypot(Dx, Dz); if (d < 1e-6) continue;
    const q = (a.r - b.r) / d; if (Math.abs(q) >= 1) continue;
    const base = Math.atan2(Dz, Dx), w = Math.acos(q);
    for (const s of [1, -1]) {
      const ang = base + s * w, nx = Math.cos(ang), nz = Math.sin(ang); if (sg * nz <= 1e-4) continue;
      const ax = a.x + (a.r + off) * nx, az = a.z + (a.r + off) * nz, bx = b.x + (b.r + off) * nx, bz = b.z + (b.r + off) * nz;
      if ((X - ax) * (X - bx) > 0) continue;
      const k = Math.abs(bx - ax) < 1e-9 ? 0 : (X - ax) / (bx - ax), z = az + (bz - az) * k;
      if (sg * z > best) { best = sg * z; out = { z, nx, nz }; }
    }
  }
  return out || { z: 0, nx: 0, nz: sg };
}
// How far a point is from a cross-section (+ = outside it), and the way out: two circles and the skin between them
function pairGap(a, b, x, z) {
  const hx = b.x - a.x, hz = b.z - a.z, h = Math.hypot(hx, hz);
  if (h < Math.abs(a.r - b.r) + 1e-6) { const c = a.r >= b.r ? a : b, d = Math.hypot(x - c.x, z - c.z) || 1e-6; return { d: d - c.r, nx: (x - c.x) / d, nz: (z - c.z) / d }; }
  const ex = hx / h, ez = hz / h, px0 = (x - a.x) * -ez + (z - a.z) * ex, py = (x - a.x) * ex + (z - a.z) * ez, sgn = px0 < 0 ? -1 : 1, px = Math.abs(px0);
  const bb = (a.r - b.r) / h, aa = Math.sqrt(1 - bb * bb), k = px * -bb + py * aa;
  let d, lx, ly;
  if (k < 0) { const l = Math.hypot(px, py) || 1e-6; d = l - a.r; lx = px / l; ly = py / l; }
  else if (k > aa * h) { const l = Math.hypot(px, py - h) || 1e-6; d = l - b.r; lx = px / l; ly = (py - h) / l; }
  else { d = px * aa + py * bb - a.r; lx = aa; ly = bb; }
  lx *= sgn;
  return { d, nx: lx * -ez + ly * ex, nz: lx * ex + ly * ez };
}
function sectionGap(C, x, z) {
  if (C.length === 1) { const c = C[0], d = Math.hypot(x - c.x, z - c.z) || 1e-6; return { d: d - c.r, nx: (x - c.x) / d, nz: (z - c.z) / d }; }
  let best = null;
  for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { const g = pairGap(C[i], C[j], x, z); if (!best || g.d < best.d) best = g; }
  return best;
}
// the nearest wood to a point of the model: how far, and the way out from it
function bodyGap(x, y, z) {
  let best = null;
  const tryJ = j => { const g = sectionGap(circlesOf(j, y), x, z); if (!best || g.d < best.d) best = g; };
  if (y <= BOOT_TOP) tryJ('boot');
  else { tryJ('long'); if (y <= WING_TOP) tryJ('wing'); }
  if (y > 1343 || y < 0) best = { d: Math.max(best.d, y > 1343 ? y - 1343 : -y), nx: best.nx, nz: best.nz };
  return best;
}
// Contact shading for the keywork (vertex colours, multiplied into the metal's reflection): whatever is close to the
// wood, and faces it, sits in its shade.
function contactShade(g) {
  const p = g.attributes.position, n = g.attributes.normal; if (!n) return g;
  const old = g.attributes.color, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const q = bodyGap(p.getX(i), p.getY(i), p.getZ(i)), d = q.d;
    let k = 1;
    if (d < 11) { const fac = Math.max(0, -(n.getX(i) * q.nx + n.getZ(i) * q.nz)), near = 1 - smooth(0.3, 5, d); k = Math.max(0.1, 1 - 0.45 * near * (0.4 + 0.6 * fac) - 0.22 * fac * (1 - smooth(5, 11, d))); }
    if (old) k *= old.getX(i);
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}


/* ------------------------------------------------------------------ *
 *  What the photographs do not show: how each key turns, and the parts seen twice
 * ------------------------------------------------------------------ */
// Which rod (it runs up the instrument) or axle (it runs across) each key turns on. Read off the photographs where the
// lever can be followed to its pivot; `auto` = about the far end of its own arm.
const TURN = {
  L_hiE: { rod: 'fW1' }, L_hiF: { rod: 'fW1' }, L_Eb: { rod: 'fW1' }, L3: { rod: 'fW2' }, LP_Eb: { rod: 'fL1' }, LP_Cs: { rod: 'fL1' },
  R_CsTr: { rod: 'fCs' }, R2: { rod: 'fA' }, P_Bbv: { rod: 'fA' }, R_Bb: { rod: 'fA' }, R3: { rod: 'fA' },
  RP_F: { rod: 'f1' }, RP_Ab: { rod: 'f1' }, RP_Fs: { rod: 'f2' },
  // the left thumb's low keys are long levers: the B♭ and B keys rock on the two axles high on the long joint; the C
  // key is hinged below its plate (its pad is just above it); the D key rocks on one axle and its pad's own short lever
  // on the next, which turns the push round so the pad closes
  LT_Bb: { axle: 'bG1' }, LT_B: { axle: 'bG2' }, LT_C: { axle: 'bL6' }, P_C: { axle: 'bL6' }, LT_D: { axle: 'bL5' }, P_D: { axle: 'bL4' },
  P_Bb: { axle: 'bBh' }, 'P_Bb~link': { rod: 'bBf' }, P_B: { rod: 'bB' }, P_Cs: { rod: 'bCs' },
  // the wing's speaker keys and the C♯ key: each a lever rocking on its own axle, touch at one end, pad at the other
  LT_hiD: { axle: 'bW1' }, LT_hiC: { axle: 'bW2' }, LT_hiA: { axle: 'bT1' }, LT_Cs: { axle: 'bW3' }, LT_W: { rod: 'bW' },
  // the right thumb: the A♭ key's stem runs on down as the rod below it; the trill key's lies along the next rod
  RT_Bb: { rod: 'bBb' }, RT_Fs: { rod: 'b10' }, RT_E: { up: [36.8, 312, 352] }, RT_Ab: { rod: 'b19' }, RT_AbBbTr: { rod: 'b10' },
};
// Pieces the drawing has hidden under another part, which a model seen from every side needs: the stretch of a lever
// under a rod, the neck from a plate to its rod (shape-file pieces, in the drawing's own millimetres)
const EXTRA = {
  'back:LT_hiA': [['arm', [[38.3, 623], [38, 640], [37.6, 662], [37.4, 686]], 3.2, 2.6, {}]],
  // (the F♯ thumb key's neck and the A♭ thumb key's stem were here until 2026-12-28: the shape file has them now)
  'front:RP_F': [['arm', [[31.5, 250], [27, 244.5], [24, 238], [23.7, 230.5]], 4, 3.2, {}]],
  'front:RP_Ab': [['arm', [[31.8, 229.5], [27.4, 227], [23.7, 225]], 4, 3.2, {}]],
};
// The line down the middle of a hooked touch (the drawing's millimetres), which has no one point its whole outline can be seen from: its face swells along the line
const SPINE = {
  LT_hiA: [[8.6, 612.5], [19, 612.5], [29, 612], [35.4, 613.4], [38, 618], [38.3, 624.6]],
  RT_Bb: [[-1.8, 337], [-1.6, 345], [1.6, 350.6], [6, 353.2], [12, 353.8], [25, 353.8], [33, 353.4]],
  // (the low D key is a long blade narrowing to its lever: drawn in toward one point it kept a ridge down its narrow end)
  LT_D: [[-24.95, 614.4], [-24.85, 612], [-23.8, 603.5], [-22.1, 593], [-20.8, 584], [-20.4, 581]],
  // (the low B♭ key ends in a narrow tail under the B key's arm)
  LT_Bb: [[-4.3, 628], [-4.4, 633], [-4.5, 640], [-5.2, 644.5], [-7, 647.6], [-9, 649.8]],
  // (the F♯ thumb key: its edge under the roller bends in a little, and the one point that saw all of it was far off its middle)
  RT_Fs: [[21.5, 309.2], [26, 309.8], [31.5, 311]],
  // (the low C♯ key is a comma: no one point sees its whole outline)
  LP_Cs: [[-30, 515.6], [-27.5, 514.4], [-24.5, 513.7], [-21.2, 514.3], [-19.4, 515.5]],
};
// A teardrop touch (the shape file's `tear`: a round end narrowing to a neck) swells along its own middle line too: drawn
// in toward one point, its neck is too narrow for the rise to finish, and kept a ridge. (A tear is 23 points: the round
// end's tip, then eleven down each side, in pairs.)
const tearSpine = pts => {
  if (pts.length !== 23) return null;
  const A = pts[0], B = [(pts[11][0] + pts[12][0]) / 2, (pts[11][1] + pts[12][1]) / 2], L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
  for (let j = 1; j <= 11; j++) if (Math.abs(Math.hypot(pts[j][0] - A[0], pts[j][1] - A[1]) - Math.hypot(pts[23 - j][0] - A[0], pts[23 - j][1] - A[1])) > 1e-6) return null;
  let w = 0; for (const q of pts) w = Math.max(w, Math.abs(-(q[0] - A[0]) * d[1] + (q[1] - A[1]) * d[0]));
  const wn = Math.hypot(pts[11][0] - pts[12][0], pts[11][1] - pts[12][1]) / 2, a = Math.min(0.9 * w, 0.4 * L), b = L - Math.max(1.2, 1.1 * wn);
  return [0, 0.5, 1].map(t => [A[0] + d[0] * (a + (b - a) * t), A[1] + d[1] * (a + (b - a) * t)]);
};
// Touches that wrap round the instrument's edge follow the wood; every other touch is a flat plate facing its hand
const WRAPS = new Set(['LP_Eb', 'LP_Cs', 'RP_F', 'RP_Fs', 'RP_Ab', 'RT_Ab']);
// A key that goes down with another (a foot under the higher key holds the lower one's lever): part → the keys that take it down
const FOLLOWS = { LT_C: ['LT_B'], LT_D: ['LT_C', 'LT_B'], 'P_Bb~link': ['LT_Bb'], 'R_Bb~b': [] };
// How far off the wood each touch's plate stands (millimetres, to its middle sheet); the rest stand TOUCH_H off
const TOUCH_H = 4.0;
const PLATE_H = {
  LT_B: 8.2, LT_Bb: 8.2, LT_C: 4.6, LT_D: 4.6, LT_hiD: 4.2, LT_hiC: 4.2, LT_hiA: 4.2, LT_Cs: 4.2, LT_W: 4.2,
  RT_Bb: 5.0, RT_E: 5.8, RT_Fs: 4.6, RT_Ab: 4.4, RT_guard: 4.4, bGuard: 9.6, bStrip: 3.2, bStrap: 1.4, bFoot: 2.0, bBoot: 2.3,
  L_hiE: 3.6, L_hiF: 6.2, L_Eb: 3.4, R_CsTr: 3.8, R_Bb: 3.4, R3: 3.8, LP_Eb: 4.2, LP_Cs: 4.2, RP_F: 5.0, RP_Fs: 5.0, RP_Ab: 5.0, fLev: 2.6,
};
const ARM_H = { bFoot: 5.2 };
// how far round the side a key's plate follows the wood before it goes on straight (degrees): the little-finger and
// thumb keys that wrap the boot's edge stand off it like wings
const TH_OF = { RP_F: 40, RP_Fs: 40, RP_Ab: 40, RT_Ab: 45 };
// Seen on both photographs (they stand at the instrument's edge): built once, from the other face's entry or by hand
const ONCE = {
  rods: new Set(['bL1', 'bWe', 'bV4', 'fWb', 'fPW', 'bPW']),
  keys: new Set(['front:fEdge', 'front:fLock', 'front:P_Cs', 'front:P_B', 'front:P_W', 'back:P_W', 'back:RT_WLock', 'back:bWing']),
  posts: [['back', -39.6, 592.5], ['back', -39.5, 526.7], ['back', -39.3, 516.7], ['back', 47.4, 567.5], ['back', 40, 593], ['back', 40.6, 448.5],
    ['back', 41.8, 874], ['back', 42.6, 851], ['back', 42.5, 600.6], ['front', 46.6, 887.5], ['front', 45, 862.5], ['front', 45.6, 846]],
};
// rods at the wing's outer edge: where they stand (z), and how far they really run
const EDGE = { fWe: { z: 2.5, H1: 850 }, bWb: { z: 0, H0: 412 }, bFl: { H0: 690, H1: 836 } };
// pads that stand on the SIDE of a tube: which rod each swings on
const SIDE_ROD = { P_Eb: 'fL1', P_Cs: 'bCs', P_B: 'bB' };

function buildBassoon() {
  const root = new THREE.Group(); root.name = 'bassoon'; root.rotation.y = Math.PI;
  const flame = flameTexture(), rose = roseTexture();
  const M = {
    silver: new THREE.MeshPhysicalMaterial({ color: 0xe8e6df, metalness: 1, roughness: 0.07, vertexColors: true }),
    satin: new THREE.MeshPhysicalMaterial({ color: 0xe9e8e4, metalness: 1, roughness: 0.2 }),
    wood: new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: flame, vertexColors: true, metalness: 0, roughness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.18, envMapIntensity: 0.9 }),
    ring: new THREE.MeshPhysicalMaterial({ color: 0xe8e6df, metalness: 1, roughness: 0.07 }),
    bore: new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, side: THREE.DoubleSide }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.95, metalness: 0, envMapIntensity: 0.12, side: THREE.DoubleSide }),
    seat: new THREE.MeshStandardMaterial({ color: 0x3d0a15, roughness: 0.6, metalness: 0, envMapIntensity: 0.8 }),
    pad: new THREE.MeshStandardMaterial({ color: 0xc9995e, roughness: 0.85, metalness: 0, envMapIntensity: 0.8, vertexColors: true }),
    cork: new THREE.MeshStandardMaterial({ color: 0xf7d8a2, roughness: 0.9, metalness: 0, envMapIntensity: 1.5, vertexColors: true }),
    cane: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0, envMapIntensity: 1.5, vertexColors: true }),
    thread: new THREE.MeshStandardMaterial({ color: 0xc02a22, roughness: 0.85, metalness: 0, envMapIntensity: 1.2, vertexColors: true }),
    cream: new THREE.MeshPhysicalMaterial({ color: 0xefe6d6, roughness: 0.38, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 0.9 }),
    rose: new THREE.MeshStandardMaterial({ color: 0xffffff, map: rose, roughness: 0.62, metalness: 0, envMapIntensity: 0.75 }),
    black: new THREE.MeshStandardMaterial({ color: 0x1b1819, roughness: 0.3, metalness: 0, envMapIntensity: 1.1 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd8b25a, roughness: 0.3, metalness: 1, envMapIntensity: 1.0 }),
  };
  M.silver.name = 'silver'; M.ring.name = 'ring';
  // Six pieces, so the bassoon can be taken apart: boot, long joint, bell, wing joint, bocal, reed.
  const JOINTS = ['boot', 'long', 'bell', 'wing', 'bocal', 'reed'];
  const joints = {}, statics = {};
  for (const j of JOINTS) { joints[j] = new THREE.Group(); joints[j].name = 'joint:' + j; root.add(joints[j]); statics[j] = {}; for (const k of Object.keys(M)) statics[j][k] = []; }
  const addTo = (j, mat, ...gs) => { for (const g of gs) { withUV(g); if (mat === 'silver' && !g.userData.plain) contactShade(g); if (mat === 'cork' || mat === 'thread' || mat === 'cane') bakeShade(g); statics[j][mat].push(g); } };
  const plain = g => { g.userData.plain = true; return g; };
  const woodUV = (g, du = 0, dv = 0, tile = 256) => { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, uv.getX(i) + du, p.getY(i) / tile + dv); return g; };
  const HREF = 2.4, HA = 2.6, ARM_T = 1.7, RODH = 3.4;

  // ---- the boot: an oval of maple, its plated cap and ring, and the two sockets in its top ----
  {
    const N = 144, rings = [];
    for (let H = 51; H <= 372.01; H += 2) rings.push({ y: H, pts: sectionRing(bootC(H), N, 0, 0) });
    const g = woodUV(loftRings(rings), 0.13, 0.31); g.userData.tube = true; addTo('boot', 'wood', g);
    // the cap: plated, its bottom edge rounded, flat underneath
    const cap = [{ y: 53.6, pts: sectionRing(bootC(53.6), N, 0, 0, 0.05) }, { y: 53.4, pts: sectionRing(bootC(53.4), N, 0, 0, 0.75) }];
    for (let H = 48; H > 6; H -= 6) cap.push({ y: H, pts: sectionRing(bootC(H), N, 0, 0, 0.75) });
    for (let k = 0; k <= 8; k++) { const a = k / 8 * Math.PI / 2; cap.push({ y: 6 - 6 * Math.sin(a), pts: sectionRing(bootC(0), N, 0, 0, 0.75 - 6 * (1 - Math.cos(a))) }); }
    addTo('boot', 'satin', plain(loftRings(cap)), plain(flatFace(sectionRing(bootC(0), 64, 0, 0, -5.25), 0, -1)));
    // the ring round the top
    const ring = [{ y: 370, pts: sectionRing(bootC(370), N, 0, 0, 0.05) }, { y: 370.3, pts: sectionRing(bootC(370), N, 0, 0, 0.7) }, { y: 380, pts: sectionRing(bootC(380), N, 0, 0, 0.7) }, { y: 395, pts: sectionRing(bootC(395), N, 0, 0, 0.7) },
      { y: 407.5, pts: sectionRing(bootC(408), N, 0, 0, 0.7) }, { y: 408.1, pts: sectionRing(bootC(408), N, 0, 0, 0.3) }, { y: 408.1, pts: sectionRing(bootC(408), N, 0, 0, -1.6) }];
    addTo('boot', 'satin', plain(loftRings(ring)));
    addTo('boot', 'seat', flatFace(sectionRing(bootC(408), 96, 0, 0, -1.6), 408, 1, [circlePts(LX, 0, 17.5, 48), circlePts(WX, 0, 11.7, 40)]));
    addTo('boot', 'dark', upLathe([[408, 17.5], [366, 17.5], [366, 0]], LX, 0), upLathe([[408, 11.7], [368, 11.7], [368, 0]], WX, 0));
  }

  // ---- the long joint and the bell: one straight tube of maple, a tenon at each end of the long joint ----
  const dense = (H0, H1, step) => { const out = []; const n = Math.ceil((H1 - H0) / step); for (let k = 0; k <= n; k++) { const H = H0 + (H1 - H0) * k / n; out.push([H, RL(H)]); } return out; };
  {
    const lj = upLathe([[372, 0], [372, 16.4], [372.7, 17.1], [407.95, 17.1], ...dense(BOOT_TOP, BELL_FROM, 2), [BELL_FROM, 17.6], [1013.3, 17.6], [1014, 16.9], [1014, 0]], LX, 0, { segs: 112 });
    lj.userData.tube = true; addTo('long', 'wood', woodUV(lj));
    addTo('long', 'cork', upLathe([[376, 17.1], [376, 17.45], [404, 17.45], [404, 17.1]], LX, 0, { segs: 56 }), upLathe([[983, 17.6], [983, 17.95], [1010, 17.95], [1010, 17.6]], LX, 0, { segs: 56 }));
    addTo('long', 'dark', disc(11).translate(LX, 371.95, 0), disc(14).translate(LX, 1014.05, 0));
    // the plated band level with the wing's ring (on the Fox 685 it is only a band: the rods run straight across it)
    const [b0, b1] = [S.bands[2][0], S.bands[2][1]], br = (S.bands[2][3] - S.bands[2][2]) / 2;
    addTo('long', 'satin', plain(upLathe([[b0, br - 0.5], [b0, br], [b0 + 0.4, br + 0.16], [b1 - 0.4, br + 0.16], [b1, br], [b1, br - 0.5]], LX, 0, { segs: 96, crease: 20 })));
    const bell = upLathe([[1016, 17.95], [BELL_FROM + 0.5, 17.95], [BELL_FROM + 0.1, 18.4], ...dense(BELL_FROM + 0.1, 1126, 2), ...dense(1126, 1320, 4.5).slice(1), ...dense(1320, 1336.5, 1.1).slice(1), [1336.5, 28.8]], LX, 0, { segs: 112 });
    bell.userData.tube = true; addTo('bell', 'wood', woodUV(bell, 0.47, 0.63));
    addTo('bell', 'dark', disc(17.95).translate(LX, 1016, 0));
    // the cream ring on the bell: a thin flange, rounded over, and the lip that turns down into the bore
    const R = S.bellRing.map(([H, d]) => [H, d / 2]);
    addTo('bell', 'cream', upLathe([...R, [1343, 24.2], [1342.6, 22.6], [1341.5, 21.6], [1339.6, 21.2], [1335.6, 21.2]], LX, 0, { segs: 96, crease: 50 }));
    {                                                    // inside the lip it is the bore: a little light just inside, dark further down
      const g = upLathe(smoothProf([[1335.7, 21.1], [1322, 20.9], [1300, 20.6], [1250, 20], [1180, 19.2], [1016, 17.9]], 60), LX, 0, { segs: 72 }), p = g.attributes.position, col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const k = Math.pow(smooth(1272, 1338, p.getY(i)), 1.6); col[i * 3] = 0.004 + 0.1 * k; col[i * 3 + 1] = 0.002 + 0.018 * k; col[i * 3 + 2] = 0.002 + 0.025 * k; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3)); addTo('bell', 'bore', g);
    }
  }

  // ---- the wing joint: its tube, the lips that lie against the long joint, the ridge the finger holes go through ----
  {
    const N = 144, rings = [], cx = WX - 3;
    for (let H = BOOT_TOP; H <= WOOD_TOP + 0.3; H += 2) rings.push({ y: H, pts: sectionRing(wingC(Math.min(H, WOOD_TOP)), N, cx, 0) });
    const g = woodUV(loftRings(rings, { cx }), 0.29, 0.77); g.userData.tube = true; addTo('wing', 'wood', g);
    addTo('wing', 'seat', flatFace(sectionRing(wingC(BOOT_TOP), 96, cx, 0), BOOT_TOP, -1));
    addTo('wing', 'wood', upLathe([[373, 0], [373, 10.5], [373.7, 11.2], [BOOT_TOP + 0.5, 11.2]], WX, 0, { segs: 64 }));
    addTo('wing', 'cork', upLathe([[377, 11.2], [377, 11.5], [404, 11.5], [404, 11.2]], WX, 0, { segs: 48 }));
    addTo('wing', 'dark', disc(7).translate(WX, 372.95, 0));
    // the plated ring at the top, and the socket the bocal goes into
    const rr = (S.wing.ringTop[1] - S.wing.ringTop[0]) / 2;
    addTo('wing', 'satin', plain(upLathe([[WOOD_TOP, rr - 0.6], [WOOD_TOP, rr], [WOOD_TOP + 0.5, rr + 0.16], [WING_TOP - 1, rr + 0.16], [WING_TOP, rr - 0.6], [WING_TOP, 5.7], [WING_TOP - 0.5, 5.25], [866, 5.25]], WX, 0, { segs: 96, crease: 30 })));
    addTo('wing', 'dark', disc(5.25).translate(WX, 866, 0));
  }

  // ---- the bocal: a thin plated tube, turned toward the player; the whisper vent's little boss faces the pad ----
  const bocalA = BOCAL_TURN * RAD, bDir = V3(Math.cos(bocalA), 0, Math.sin(bocalA));
  const bocalPts = spline(S.bocal.path.map(([X, H]) => V3(WX, H, 0).addScaledVector(bDir, X - WX)), 150);
  const bocalR = (s, L) => S.bocal.od[0] / 2 + (S.bocal.od[1] - S.bocal.od[0]) / 2 * (s / L);
  let reedAt, reedDir;
  {
    const tube = sweep(bocalPts, bocalR, { segs: 32, capB: true, up: AX }); addTo('bocal', 'satin', plain(tube));
    reedAt = bocalPts[bocalPts.length - 1].clone(); reedDir = reedAt.clone().sub(bocalPts[bocalPts.length - 4]).normalize();
    addTo('bocal', 'dark', place(disc(1.5), reedAt.clone().addScaledVector(reedDir, 0.05), reedDir));
    addTo('bocal', 'cork', upLathe([[S.bocal.cork[0] - 6, 0], [S.bocal.cork[0] - 6, 4.9], [S.bocal.cork[1] - 0.5, 4.9], [S.bocal.cork[1], 4.55]], WX, 0, { segs: 40 }));
    const nb = S.bocal.nub[1];
    addTo('bocal', 'ring', plain(place(lathe([[0, 0], [0, 2.2], [0.5, 2.0], [1.7, 1.45], [2.05, 1.2], [2.05, 0]], { segs: 20 }), V3(WX + 4.15, nb, 0), AX)));
    addTo('bocal', 'dark', place(disc(0.5), V3(WX + 6.22, nb, 0), AX));
  }

  // ---- the reed: two blades of cane, level, on the bocal's tip; brass wires; the thread wrapping (the "turban") ----
  {
    const R = S.reed, eW = V3(-Math.sin(bocalA), 0, Math.cos(bocalA)), eT = reedDir.clone().cross(eW).normalize();
    const m = new THREE.Matrix4().makeBasis(reedDir, eW, eT); m.setPosition(reedAt);
    const thick = R.tube.concat(R.blade.slice(1)), wide = [[-8, 8.6], [0, 8.2], [10, 7.9], [19, 9], [28, 11.2], [38, 13.4], [46, 14.8], [48.5, 15]];
    const sec = [];
    for (let t = -8; t <= 48.51; t += 0.75) { const x = Math.min(t, 48.5), edge = 1 - 0.2 * Math.pow(Math.max(0, 1 - (48.5 - x) / 2.2), 2); sec.push({ x, hw: interp(wide, x) / 2 * edge + (x < 20.6 ? 0.3 : 0), ht: Math.max(0.3, interp(thick, x) / 2) + (x < 20.6 ? 0.42 : 0) }); }
    const cane = loft(sec, 48, 1.3);
    { const p = cane.attributes.position, col = new Float32Array(p.count * 3), a = new THREE.Color(0xfbeaa6), b = new THREE.Color(0xc99842), c = new THREE.Color();
      for (let i = 0; i < p.count; i++) { const t = 1 - smooth(20.2, 21.6, p.getX(i)), e = smooth(30, 48.5, p.getX(i)); c.copy(a).lerp(b, clamp(0.12 + 0.88 * t - 0.1 * e, 0, 1)); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
      cane.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
    cane.applyMatrix4(m); cane.computeVertexNormals(); addTo('reed', 'cane', cane);
    // (each wire goes twice round, over the collar: so it stands off the collar's own surface, not the cane's under it)
    for (const t of R.wires.slice(1)) { const hw = interp(wide, t) / 2 + (t < 20.6 ? 0.3 : 0), ht = Math.max(0.3, interp(thick, t) / 2) + (t < 20.6 ? 0.42 : 0), g = loft([{ x: t - 0.8, hw: hw - 0.05, ht: ht - 0.05 }, { x: t - 0.62, hw: hw + 0.36, ht: ht + 0.36 }, { x: t - 0.3, hw: hw + 0.5, ht: ht + 0.5 }, { x: t - 0.02, hw: hw + 0.36, ht: ht + 0.36 }, { x: t + 0.02, hw: hw + 0.36, ht: ht + 0.36 }, { x: t + 0.3, hw: hw + 0.5, ht: ht + 0.5 }, { x: t + 0.62, hw: hw + 0.36, ht: ht + 0.36 }, { x: t + 0.8, hw: hw - 0.05, ht: ht - 0.05 }], 40, 1.3); g.applyMatrix4(m); g.computeVertexNormals(); addTo('reed', 'brass', g); }
    const wr = [[R.wrap[0], 4.3], [R.wrap[0] + 1.6, 5.2], [R.wrap[0] + 4, 5.7], [(R.wrap[0] + R.wrap[1]) / 2 + 1, 5.75], [R.wrap[1] - 2.6, 5.3], [R.wrap[1], 4.2]], th = [[R.wrap[0] - 0.2, 0]];
    for (let x = R.wrap[0], k = 0; x <= R.wrap[1] + 0.01; x += 0.35, k++) th.push([x, interp(wr, x) + (k % 2 ? 0.07 : -0.04)]);
    th.push([R.wrap[1] + 0.2, 0]);
    addTo('reed', 'thread', place(lathe(th, { segs: 40, crease: 75 }), reedAt, reedDir));
  }

  // ---- the hand rest: a rosewood crook on a plated stem with a thumb-screw, on the boot's wing side ----
  const REST_Z = 3;
  {
    // Its outline is the shape file's; here it is given as the line down its middle and its half-width there
    // ([X, H, half-width]), so it can be made round through its thickness: a crook about 20 mm deep.
    const HR = S.handRest, SP = [[67.4, 299.2, 1.3], [67.8, 303, 3.5], [68.7, 312, 5], [68.9, 326, 5.9], [69.2, 339, 7.2], [70.6, 348.5, 8.8], [74.4, 356, 9.7], [79.4, 361.4, 8], [83, 363.9, 5.9], [85.6, 365.2, 4.5], [87.4, 365.9, 3], [88.4, 366.3, 1.2]];
    const cv = new THREE.CatmullRomCurve3(SP.map(q => V3(q[0], q[1], q[2])), false, 'centripetal').getPoints(64), NS = 30, pos = [], uvs = [], idx = [];
    for (let i = 0; i < cv.length; i++) {
      const a = cv[Math.max(0, i - 1)], b = cv[Math.min(cv.length - 1, i + 1)], tx = b.x - a.x, ty = b.y - a.y, tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl, w = cv[i].z, dz = clamp(2.2 + 1.05 * w, 2.6, 10.4);
      for (let j = 0; j <= NS; j++) { const an = j / NS * 2 * Math.PI, c = Math.cos(an), sn = Math.sin(an), cc = Math.sign(c) * Math.pow(Math.abs(c), 0.86), ss = Math.sign(sn) * Math.pow(Math.abs(sn), 0.86); pos.push(cv[i].x + nx * w * cc, cv[i].y + ny * w * cc, REST_Z + dz * ss); uvs.push(j / NS * 1.6, i / cv.length * 1.8); }
    }
    const WS = NS + 1; for (let i = 0; i < cv.length - 1; i++) for (let j = 0; j < NS; j++) { const a = i * WS + j, b = a + 1, c = a + WS, d = c + 1; idx.push(a, c, b, b, c, d); }
    const side = idx.length;
    for (const i of [0, cv.length - 1]) { const base = pos.length / 3; pos.push(cv[i].x, cv[i].y, REST_Z); uvs.push(0.5, i ? 1.8 : 0); for (let j = 0; j < NS; j++) idx.push(base, i * WS + j, i * WS + j + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
    { const nn = g.attributes.normal; let sum = 0; for (let j = 0; j < NS; j++) { const q = 30 * WS + j; sum += (pos[q * 3] - cv[30].x) * nn.getX(q) + (pos[q * 3 + 1] - cv[30].y) * nn.getY(q) + (pos[q * 3 + 2] - REST_Z) * nn.getZ(q); }
      const ix = g.index.array, P = k => V3(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]);
      if (sum < 0) for (let i = 0; i < side; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
      for (let i = side; i < ix.length; i += 3) {       // each end faces out along the crook
        const end = i < side + NS * 3 ? 0 : cv.length - 1, out = cv[end].clone().sub(cv[end ? end - 1 : 1]); out.z = 0; if (!end) out.negate();
        const nq = P(ix[i + 1]).sub(P(ix[i])).cross(P(ix[i + 2]).sub(P(ix[i]))); if (nq.dot(end ? out : out.negate()) < 0) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
      }
      g.computeVertexNormals();
      for (let i = 0; i < cv.length; i++) { const a = i * WS, b = a + NS, x = nn.getX(a) + nn.getX(b), y = nn.getY(a) + nn.getY(b), z = nn.getZ(a) + nn.getZ(b), l = Math.hypot(x, y, z) || 1; nn.setXYZ(a, x / l, y / l, z / l); nn.setXYZ(b, x / l, y / l, z / l); } }
    addTo('boot', 'rose', g);
    const [x0, x1, hS, rS] = HR.stem, sc = HR.screw;
    addTo('boot', 'silver', plain(place(lathe([[0, 0], [0, rS + 0.9], [1.4, rS + 0.9], [1.8, rS], [x1 - x0 - 8.5, rS], [x1 - x0 - 8, rS - 1.9], [x1 - x0 + 3, rS - 1.9], [x1 - x0 + 3, 0]], { segs: 32, crease: 35 }), V3(x0 - 1.5, hS, REST_Z), AX)));
    addTo('boot', 'silver', plain(upLathe([[hS + rS - 0.4, 0], [hS + rS - 0.4, 1.4], [sc.disc[2], 1.4], [sc.disc[2], 4.2], [sc.disc[2] + 0.35, 4.6], [sc.disc[3] - 0.35, 4.6], [sc.disc[3], 4.2], [sc.disc[3], 0]], sc.X, REST_Z, { segs: 36, crease: 35 })));
  }

  // ---- the keywork: where a part drawn on a face lies in the model ----
  const sgOf = face => face === 'front' ? -1 : 1;
  const jointAt = (face, X, H) => H < BOOT_TOP ? 'boot' : (H <= WING_TOP + 20 && X > (H <= WOOD_TOP ? seamAt(face, H) : 9)) ? 'wing' : H >= BELL_FROM ? 'bell' : 'long';
  const frameOf = (face, joint, th = TH) => {
    // (X, H): a point of the drawing; h: how far off the wood. A part lies where the photograph shows it (its X is
    // kept at its own height `ref` off the wood); a thick part's other heights are measured along the way out from there.
    const sg = sgOf(face), j = joint === 'bell' ? 'long' : joint;
    return { sg, face, joint, j,
      to3: (X, H, h = 0, ref = h) => { const q = hullAt(circlesOf(j, H), ref, sg, X, th); return V3(X + q.nx * (h - ref), H, q.z + q.nz * (h - ref)); },
      out: (X, H, ref = HREF) => { const q = hullAt(circlesOf(j, H), ref, sg, X, th); return V3(q.nx, 0, q.nz); } };
  };

  // the rods, as lines in the model
  const rodLine = {};
  for (const [id, face, X, h0, h1, r] of S.rods) {
    if (ONCE.rods.has(id)) continue;
    const e = EDGE[id] || {}, H0 = e.H0 != null ? e.H0 : h0, H1 = e.H1 != null ? e.H1 : h1, joint = jointAt(face, X, (H0 + H1) / 2), F = frameOf(face, joint);
    const a = e.z != null ? V3(X, H0, e.z) : F.to3(X, H0, RODH), b = e.z != null ? V3(X, H1, e.z) : F.to3(X, H1, RODH);
    rodLine[id] = { id, face, joint, X, H0, H1, r, a, b, edge: e.z != null, dir: b.clone().sub(a).normalize(), at: H => a.clone().lerp(b, (H - H0) / (H1 - H0)) };
    addTo(joint, 'silver', rodSeg(a, b, r));
  }
  // the axles: each stands on its two posts, high enough to clear the wood between them
  const axleLine = {};
  {
    const A = S.axles.map(([id, face, H, X0, X1, r]) => { const joint = jointAt(face, (X0 + X1) / 2, H), F = frameOf(face, joint), C = circlesOf(F.j, H); let h = RODH;
      for (let it = 0; it < 30; it++) { const a = F.to3(X0, H, h), b = F.to3(X1, H, h); let ok = true; for (let k = 1; k < 8 && ok; k++) { const p = a.clone().lerp(b, k / 8); if (sectionGap(C, p.x, p.z).d < r + 0.7) ok = false; } if (ok) break; h += 0.4; }
      return { id, face, joint, F, H, X0, X1, r, h }; });
    // (two axles that run end to end are one line: the same height, and no daylight between them)
    for (const a of A) for (const b of A) if (a !== b && a.face === b.face && Math.abs(a.H - b.H) < 0.2 && Math.min(Math.abs(a.X0 - b.X1), Math.abs(a.X1 - b.X0)) < 3.5) { a.h = b.h = Math.max(a.h, b.h); if (Math.abs(a.X0 - b.X1) < 3.5 && a.X0 > b.X1) a.X0 = b.X1 = (a.X0 + b.X1) / 2; }
    for (const q of A) { const a = q.F.to3(q.X0, q.H, q.h), b = q.F.to3(q.X1, q.H, q.h); axleLine[q.id] = { id: q.id, face: q.face, joint: q.joint, H: q.H, X0: q.X0, X1: q.X1, r: q.r, a, b, dir: b.clone().sub(a).normalize() }; addTo(q.joint, 'silver', rodSeg(a, b, q.r, 14)); }
  }
  // the posts: a pillar from the wood out to a ball round the rod's end
  const postAt = (b, r, joint, H) => {
    const q = sectionGap(circlesOf(joint === 'bell' ? 'long' : joint, H), b.x, b.z), n = V3(q.nx, 0, q.nz), L = q.d + 0.5, foot = b.clone().addScaledVector(n, -L);
    if (L > 1) addTo(joint, 'silver', place(lathe([[0, 0], [0, 2.3], [0.8, 2.1], [1.5, 1.45], [Math.max(1.6, L - 0.4), 1.45], [L, 0]], { segs: 14 }), foot, n));
    addTo(joint, 'silver', ball(b, r * 1.02, 16));
  };
  const postsIn = S.posts.filter((q, i) => !S.posts.some((o, j) => j < i && o[0] === q[0] && Math.hypot(o[1] - q[1], o[2] - q[2]) < 2.2));   // (two drawn almost on top of each other are one)
  for (const [face, X, H, r] of postsIn) {
    if (ONCE.posts.some(q => q[0] === face && q[1] === X && q[2] === H)) continue;
    let b = null, joint = jointAt(face, X, H), bestD = 2.7;
    for (const R of Object.values(rodLine)) { const d = Math.abs(X - R.X); if ((R.face === face || R.edge) && d < bestD && H > R.H0 - 7 && H < R.H1 + 7) { bestD = d; b = R.at(H); joint = R.joint; } }
    if (!b) for (const A of Object.values(axleLine)) if (A.face === face && Math.abs(H - A.H) < 2.7 && X > Math.min(A.X0, A.X1) - 3 && X < Math.max(A.X0, A.X1) + 3) { b = A.a.clone().lerp(A.b, clamp((X - A.X0) / (A.X1 - A.X0), 0, 1)); joint = A.joint; break; }
    if (!b) b = frameOf(face, joint).to3(X, H, RODH);
    postAt(b, r, joint, H);
  }

  // ---- the moving parts ----
  const parts = {}, fingers = [], reflCups = [], labels = {};
  const mkPart = (id, o) => {
    const g = new THREE.Group(); g.name = id; g.position.copy(o.pivot);
    const joint = joints[o.joint]; joint.add(g);
    const mat = M.silver.clone(); mat.name = 'key:' + id; mat.clearcoat = 0.001; mat.roughness = 0.07; mat.color.set(0xe8e6df); mat.vertexColors = true;
    const p = { id, group: g, pivot: o.pivot.clone(), sign: 1, angle: 0, mat, meshes: [], x: 0, v: 0, to: 0, paint: 0, paintTo: 0, colTo: new THREE.Color(0xf0f0f1),
      out: o.out || AZ.clone(), anchor: o.anchor || o.pivot.clone(), xMid: o.H || o.pivot.y, joint, jointName: o.joint, axis: o.axis || AY.clone(), rot: 0, size: 4, restUp: false, turns: !!o.turns };
    parts[id] = p;
    return p;
  };
  const partAdd = (part, matKey, ...gs) => {
    for (const g0 of gs) {
      const g = withUV(g0); if (matKey === 'key') contactShade(g); if (matKey === 'cork') bakeShade(g); g.translate(-part.pivot.x, -part.pivot.y, -part.pivot.z);
      const m = new THREE.Mesh(g, matKey === 'key' ? part.mat : M[matKey]); m.name = part.id + ':' + matKey;
      part.group.add(m); part.meshes.push(m);
    }
  };
  // which way round its axis makes `probe` move along `want`, and how far to turn for `travel` millimetres there
  const aim = (p, probe, want, travel, cap = 0.3) => {
    if (!p.turns) return;
    const v = probe.clone().sub(p.pivot), a = v.clone().applyAxisAngle(p.axis, 0.01).sub(v); p.sign = a.dot(want) >= 0 ? 1 : -1;
    const arm = v.addScaledVector(p.axis, -v.dot(p.axis)).length();
    p.angle = Math.min(cap, travel / Math.max(5, arm));
  };
  // a part's hinge, from TURN
  const hingeOf = (id, jointName) => {
    const t = TURN[id];
    if (t && t.rod && rodLine[t.rod]) { const R = rodLine[t.rod]; return { pivot: R.a.clone(), axis: R.dir.clone(), turns: true, rod: R }; }
    if (t && t.axle && axleLine[t.axle]) { const A = axleLine[t.axle]; return { pivot: A.a.clone(), axis: A.dir.clone(), turns: true, axle: A }; }
    if (t && t.up) { const F = frameOf('back', jointName), a = F.to3(t.up[0], t.up[1], RODH), b = F.to3(t.up[0], t.up[2], RODH); return { pivot: a, axis: b.clone().sub(a).normalize(), turns: true }; }
    return null;
  };

  // a pad cup's place on a face: the seat cut for it in the wood, and where the cup stands (open pads stand off it)
  const liftOf = (id, r) => S.restOpen[id] ? (r >= 9 ? 3.2 : 2.2) : 0;
  const domeH = (r, d) => { const rr = r - 0.45, c0 = cupWall(r) + 0.25, f = Math.min(1, d / rr); return c0 + (cupH(r) - c0) * (1 - Math.pow(f, 1.5) * (1.5 - 0.5 * f)); };
  const cupAt = (F, X, H, r, id) => {
    const c0 = F.to3(X, H, 0), n = F.out(X, H, 0); let sag = 0;
    for (const [dx, dh] of [[0.7 * r, 0], [-0.7 * r, 0], [0, 0.7 * r], [0, -0.7 * r]]) sag = Math.max(sag, -F.to3(X + dx, H + dh, 0).sub(c0).dot(n));
    const sH = sag + 1.6, lift = liftOf(id, r), seat = c0.clone().addScaledVector(n, sH + lift);
    return { c0, n, sH, lift, seat, r, top: seat.clone().addScaledVector(n, cupH(r)) };
  };
  // the seat a pad closes on: a low boss of wood with the tone hole in it
  const seatFor = (joint, c) => {
    const top = c.sH - 0.95;                             // (the pad's face, when it is shut)
    addTo(joint, 'seat', place(lathe([[-3, c.r * 0.78], [top - 0.25, c.r * 0.78], [top, c.r * 0.72], [top, c.r * 0.5]], { segs: 40, crease: 40 }), c.c0.clone(), c.n));
    addTo(joint, 'dark', place(disc(c.r * 0.5), c.c0.clone().addScaledVector(c.n, top - 0.3), c.n));
  };

  // which part each key's pieces belong to
  const partIdOf = (k, i) => {
    if (k.id === 'bStrip') return 'LT_C';
    if (k.kind === 'fixed') return null;
    if (k.id === 'R_Bb' && k.face === 'back') return 'R_Bb~b';
    if (k.id === 'P_Bb' && i === 0) return 'P_Bb~link';
    if (k.id === 'P_Eb') return 'LP_Eb';
    return k.id;
  };
  const jointOfPart = { 'P_Bb~link': 'long' };
  const keysIn = S.keys.filter(k => !ONCE.keys.has(k.face + ':' + k.id));
  const plateHOf = k => PLATE_H[k.id] != null ? PLATE_H[k.id] : TOUCH_H;
  const loopOf = p => p[0] === 'shape' ? outlinePts(p[1], 8) : oval(p[1], p[2], p[3], p[4], 36);

  // first, every cup: an arm that lies across one must ride over it
  const cupInfo = new Map(), cupsReg = [];
  for (const k of keysIn) {
    const F = frameOf(k.face, k.joint, TH_OF[k.id]);
    k.pieces.forEach((p, i) => {
      if (p[0] !== 'cup') return;
      const id = k.kind === 'pad' ? k.id : k.carries || k.id, c = cupAt(F, p[1], p[2], p[3], id);
      c.id = id; c.part = partIdOf(k, i); cupInfo.set(p, c);
      cupsReg.push({ face: k.face, part: c.part, X: p[1], H: p[2], r: p[3], hTop: d => c.sH + c.lift + domeH(p[3], d) });
    });
  }

  // one flat arm along the drawing's line
  function armGeo(F, p, partId, plates, baseH) {
    const [, pts, w0, w1, o = {}] = p, T = ARM_T, tip = o.tip || '';
    const runs = o.corner ? pts.slice(1).map((q, i) => [pts[i], q]) : [pts.length > 2 ? catmullPts(pts, 8) : pts];
    let tot = 0; for (const run of runs) for (let i = 1; i < run.length; i++) tot += Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]);
    const endIn = e => { for (const pl of plates) if (inLoop(pl.loop, e[0], e[1]) || nearLoop(pl.loop, e[0], e[1]) < 1.6) return pl; return null; };
    const plA = endIn(pts[0]), plB = endIn(pts[pts.length - 1]);
    const hOf = (X, H, d) => {
      let h = baseH;
      if (o.over) for (const c of cupsReg) {
        if (c.face !== F.face) continue; const dd = Math.hypot(X - c.X, H - c.H); if (dd > c.r + 7) continue;
        const need = c.hTop(Math.min(dd, c.r)) + (c.part === partId ? 0.45 : 1.0) + T / 2; h = Math.max(h, baseH + (need - baseH) * (1 - smooth(c.r - 0.5, c.r + 7, dd)));
      }
      return h;
    };
    const out = []; let done = 0;
    for (const run of runs) {
      const D = [run[0]], Ls = [done];
      for (let i = 1; i < run.length; i++) { const d = Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]), kk = Math.max(1, Math.ceil(d / 0.9)); for (let j = 1; j <= kk; j++) { D.push([run[i - 1][0] + (run[i][0] - run[i - 1][0]) * j / kk, run[i - 1][1] + (run[i][1] - run[i - 1][1]) * j / kk]); Ls.push(done + d * j / kk); } done += d; }
      const hw = [], ht = [], P3 = [], N3 = [];
      for (let i = 0; i < D.length; i++) {
        const d = Ls[i], f = d / (tot || 1); let w = w0 + (w1 - w0) * f, th = 1;
        if (tip.includes('a')) { const e = Math.min(1, d / (1.15 * w0 + 0.01)); w *= Math.max(0.1, e); th = Math.min(th, 0.45 + 0.55 * e); }
        if (tip.includes('b')) { const e = Math.min(1, (tot - d) / (1.15 * w1 + 0.01)); w *= Math.max(0.1, e); th = Math.min(th, 0.45 + 0.55 * e); }
        const h = hOf(D[i][0], D[i][1], d), P = F.to3(D[i][0], D[i][1], h), N = F.out(D[i][0], D[i][1], h);
        // where it meets its own touch it comes up under the plate
        for (const [pl, dd] of [[plA, d], [plB, tot - d]]) if (pl) { const wt = 1 - smooth(1.5, 13, dd); if (wt > 0) { P.lerp(pl.map(D[i][0], D[i][1], -(T / 2 + 0.75)), wt); if (pl.n) N.lerp(pl.n, wt).normalize(); } }
        hw.push(w / 2); ht.push(T / 2 * th); P3.push(P); N3.push(N);
      }
      out.push(ribbon(P3, hw, ht, N3));
    }
    if (o.corner) for (let i = 1; i < pts.length - 1; i++) {            // a round knuckle at each square corner
      let d = 0; for (let j = 1; j <= i; j++) d += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
      const w = w0 + (w1 - w0) * d / (tot || 1), c = F.to3(pts[i][0], pts[i][1], hOf(pts[i][0], pts[i][1], d)), nn = F.out(pts[i][0], pts[i][1]);
      out.push(place(lathe([[-T / 2, 0], [-T / 2, w / 2 - 0.2], [-T / 2 + 0.2, w / 2], [T / 2 - 0.15, w / 2], [T / 2 + 0.08, w / 2 - 0.3], [T / 2 + 0.14, 0]], { segs: 20, crease: 40 }), c, nn));
    }
    return out;
  }
  // a finger on a hole or a ring while it is covered
  const fingerOn = (part, id, geo, H, show) => {
    const g = withUV(geo); g.translate(-part.pivot.x, -part.pivot.y, -part.pivot.z);
    const f = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0, transparent: true, opacity: 0, depthWrite: false }));
    f.visible = false; f.name = 'finger:' + id; f.renderOrder = 1; part.group.add(f); fingers.push({ id, mesh: f, mat: f.material, s: H, a: 0, to: 0, show });
  };
  const ovalAt = (c, n, rx, ry, g) => { const tx = V3(-n.z, 0, n.x).normalize(), m = new THREE.Matrix4().makeBasis(tx.multiplyScalar(rx), n, AY.clone().multiplyScalar(ry)); m.setPosition(c); g.applyMatrix4(m); g.computeVertexNormals(); return g; };

  // every key of the shape file
  const want = {};                                       // part → { probe, want, travel }: set as its pieces are built
  for (const k of keysIn) {
    const F = frameOf(k.face, k.joint, TH_OF[k.id]), plateH = plateHOf(k), baseH = ARM_H[k.id] != null ? ARM_H[k.id] : HA;
    // A touch is a flat plate standing off the wood. A finger's key lies in the plane of the face it stands on; a
    // thumb key is turned half way from the wood's own slope toward the thumb. Only a far end, toward its lever, comes
    // down to follow the wood.
    const plates = k.pieces.filter(p => p[0] === 'shape' || p[0] === 'disc').map(p => {
      const o = (p[0] === 'shape' ? p[2] : p[5]) || {}, loop = loopOf(p), h0 = o.under ? HA : plateH, conf = (u, v, h) => F.to3(u, v, h0 + h, h0);
      if (o.flat || o.under || WRAPS.has(k.id) || k.kind === 'fixed') return { p, loop, h: h0, map: conf, n: null };
      let au = 0, av = 0; for (const q of loop) { au += q[0]; av += q[1]; } au /= loop.length; av /= loop.length;
      if (k.at && (inLoop(loop, k.at[0], k.at[1]) || nearLoop(loop, k.at[0], k.at[1]) < 2)) { au = k.at[0]; av = k.at[1]; }
      const ns = F.out(au, av, h0), tau = Math.atan2(ns.x, F.sg * ns.z) * (k.face === 'front' ? 1 : 0.5), n = V3(Math.sin(tau), 0, F.sg * Math.cos(tau)), tg = V3(Math.cos(tau), 0, -F.sg * Math.sin(tau)), P0 = F.to3(au, av, h0, h0);
      const plane = (u, v, h) => P0.clone().addScaledVector(tg, (u - au) / Math.cos(tau)).addScaledVector(AY, v - av).addScaledVector(n, h);
      let lift = 0; for (const q of loop) { if (Math.hypot(q[0] - au, q[1] - av) > 13) continue; const pt = plane(q[0], q[1], -0.95), g = bodyGap(pt.x, pt.y, pt.z); lift = Math.max(lift, 1.4 - g.d); }
      if (lift > 0) P0.addScaledVector(n, lift);       // (clear of the wood under its pressed end)
      return { p, loop, h: h0, n, map: (u, v, h) => { const wt = smooth(22, 44, Math.hypot(u - au, v - av)), q = plane(u, v, h); return wt > 0 ? q.lerp(conf(u, v, h), wt) : q; } };
    });
    // (the cork and the undersides the back photograph shows at the boot's edge belong to the little-finger keys, which the model has whole)
    const pieces = k.pieces.concat(EXTRA[k.face + ':' + k.id] || []).map((p, i) => ({ p, i })).filter(({ p }) => !(p[0] === 'dark' || (p[0] === 'under') || (k.id === 'bBoot' && p[0] === 'box' && p[1] < -30) || (SIDE_ROD[k.id] && p[0] !== 'mush') || (k.id === 'WV4' && p[0] !== 'mush')));
    const getPart = (i, H) => {
      const id = partIdOf(k, i); if (!id) return null;
      if (parts[id]) return parts[id];
      const jn = jointOfPart[id] || k.joint, hg = hingeOf(id, jn);
      return mkPart(id, hg ? { pivot: hg.pivot, axis: hg.axis, joint: jn, turns: true, H } : { pivot: F.to3(k.at ? k.at[0] : 0, H, 0), joint: jn, H });
    };
    const put = (i, H, kind, ...gs) => { const part = getPart(i, H); if (part) partAdd(part, kind, ...gs); else addTo(k.joint, kind === 'key' ? 'silver' : kind, ...gs); return part; };
    const mid = p => p[0] === 'arm' || p[0] === 'shape' ? p[1].reduce((s, q) => s + q[1], 0) / p[1].length : p[0] === 'roller' ? (p[1][1] + p[2][1]) / 2 : p[0] === 'box' ? (p[3] + p[4]) / 2 : p[0] === 'stub' ? p[3] : p[2];

    // 'auto': a lever that turns about the far end of its own arm
    if (TURN[k.id] === 'auto' && !parts[k.id]) {
      let far = null; for (const { p } of pieces) if (p[0] === 'arm') for (const e of [p[1][0], p[1][p[1].length - 1]]) { const d = Math.hypot(e[0] - k.at[0], e[1] - k.at[1]); if (!far || d > far.d) far = { d, e }; }
      const pv = F.to3(far.e[0], far.e[1], HA), tp = F.to3(k.at[0], k.at[1], HA), ax = tp.clone().sub(pv).cross(F.out(far.e[0], far.e[1])).normalize();
      mkPart(k.id, { pivot: pv, axis: ax, joint: k.joint, turns: true, H: k.at[1] });
    }

    for (const { p, i } of pieces) {
      const t = p[0], H = mid(p);
      if (t === 'arm') {
        // the low D key's long arm is two levers: the key's own, and the pad's (see TURN)
        if (k.id === 'LT_D') {
          const cut = 508, pts = p[1], j = pts.findIndex(q => q[1] < cut), a = pts[j - 1], b = pts[j], tt = (a[1] - cut) / (a[1] - b[1]), c = [a[0] + (b[0] - a[0]) * tt, cut], wc = p[2] + (p[3] - p[2]) * 0.62;
          put(i, 560, 'key', ...armGeo(F, ['arm', [...pts.slice(0, j), c], p[2], wc, {}], 'LT_D', plates, baseH));
          const pd = parts.P_D || mkPart('P_D', Object.assign({ joint: 'long', H: 470 }, hingeOf('P_D', 'long')));
          partAdd(pd, 'key', ...armGeo(F, ['arm', [c, ...pts.slice(j)], wc, p[3], {}], 'P_D', [], baseH));
          continue;
        }
        const part = getPart(i, H);
        put(i, H, 'key', ...armGeo(F, p, part ? part.id : null, plates, baseH));
      } else if (t === 'shape' || t === 'disc') {
        const o = (t === 'shape' ? p[2] : p[5]) || {}, h0 = o.under ? HA : plateH, loop = loopOf(p);
        const opt = o.flat ? { thick: 1.3, dome: 0.12, edge: 0.5, crown: 0 } : o.under ? { thick: 1.6, dome: 0.3, edge: 0.7, crown: 0.2 } : { thick: 1.9, dome: 0.5, edge: 0.85, crown: 0.5, spine: SPINE[k.id] && k.pieces.find(q => q[0] === 'shape') === p ? SPINE[k.id] : t === 'shape' ? tearSpine(p[1]) : null, round: !!o.corner, cut: t === 'shape' && o.corner ? p[1].map((a, j) => [a, p[1][(j + 1) % p[1].length]]).filter(([a, b]) => a[2] && b[2]).map(([a, b]) => [a[0], a[1], b[0], b[1]]) : null, NT: o.corner ? Math.max(72, Math.min(132, Math.round(loop.length * 1.4))) : 0, NR: o.corner ? 9 : 0 };
        const pl = plates.find(q => q.p === p), part = put(i, H, 'key', plateOf(loop, pl.map, opt));
        if (k.id === 'RT_E' && part) {                // the pancake is its own pad cup: the leather under it (it shows past the plate's inner edge), and the low E hole
          const X = 14.5, HH = 331, r = 12.5, c0 = F.to3(X, HH, 0), nw = F.out(X, HH, 0), np = pl.n || nw;
          partAdd(part, 'pad', place(padGeo(r), pl.map(X, HH, -1.4), np));
          seatFor(k.joint, { c0, n: nw, sH: 1.55, r });
          reflCups.push({ p: part, c: { seat: pl.map(20, 331, -0.9), n: np, r: 14 } });
        }
        if (k.id === 'bGuard') for (const q of k.pieces) if (q[0] === 'screw') { const b = F.to3(q[1], q[2], h0 - 0.6), n = F.out(q[1], q[2]), a = F.to3(q[1], q[2], -0.4); addTo(k.joint, 'silver', rodSeg(a, b, 1.5, 14)); }
      } else if (t === 'cup') {
        const c = cupInfo.get(p), part = getPart(i, H);
        partAdd(part, 'key', place(cupGeo(c.r), c.seat.clone(), c.n)); partAdd(part, 'pad', place(padGeo(c.r), c.seat.clone(), c.n));
        seatFor(k.joint, c);
        // its arm's end, lying on the cup: a flat bar from the nearest arm's end right across the cup's back
        let best = null;
        for (const a of k.pieces) if (a[0] === 'arm' && !(a[4] || {}).over) for (const e of [a[1][0], a[1][a[1].length - 1]]) { const d = Math.hypot(e[0] - p[1], e[1] - p[2]); if (d < c.r * 1.9 && (!best || d < best.d)) best = { d, e, w: Math.min(a[2], a[3]) }; }
        if (k.id === 'P_D') best = { d: 4.5, e: [-15.6, 459], w: 3 };
        if (best) {
          const from = F.to3(best.e[0], best.e[1], baseH), dir = c.top.clone().sub(from); dir.addScaledVector(c.n, -dir.dot(c.n)).normalize();
          const rr = c.r - 0.45, ctr = [c.top.clone().sub(from).dot(dir) > c.r + 0.6 ? from : c.seat.clone().addScaledVector(c.n, (cupWall(c.r) + 0.25) * 0.55).addScaledVector(dir, -(c.r + 0.7))];
          const x0 = -(c.r - 0.1), x1 = 0.66 * rr;
          for (let q = 0; q <= 12; q++) { const x = x0 + (x1 - x0) * q / 12; ctr.push(c.seat.clone().addScaledVector(c.n, domeH(c.r, Math.abs(x)) + 0.5).addScaledVector(dir, x)); }
          const P = spline(ctr, 34), w = Math.min(best.w, c.r * 0.62) / 2;
          partAdd(part, 'key', ribbon(P, P.map((q, j) => { const u = j / (P.length - 1); return w * (1 - 0.5 * u) * (u > 0.88 ? Math.sqrt(Math.max(0.03, 1 - Math.pow((u - 0.88) / 0.12, 2))) : 1); }), P.map(() => 0.5), P.map(() => c.n)));
        }
        if (k.kind === 'pad') {
          part.anchor = c.top.clone(); part.out = c.n.clone(); part.size = c.r;
          want[part.id] = S.restOpen[c.id] ? { probe: c.seat.clone(), want: c.n.clone().negate(), travel: c.lift } : { probe: c.seat.clone(), want: c.n.clone(), travel: c.r > 6 ? 2.6 : 1.9 };
        }
        reflCups.push({ p: part, c: { seat: c.seat.clone(), n: c.n, r: c.r } });
      } else if (t === 'mush') {
        // a pad on the tube's side: it faces out from the tube's own middle line, where the photograph shows its edge
        const id = k.kind === 'pad' ? k.id : k.carries || k.id, r = id === 'P_Cs' ? 8 : p[4], C = circlesOf(F.j, p[2])[0], lift = liftOf(id, r);
        const rho = C.r + 0.6 + lift + 1.4, ang = Math.acos(clamp(Math.abs(p[1] - C.x) / rho, 0, 1)), sx = Math.sign(p[1] - C.x) || 1;
        const n = V3(sx * Math.cos(ang), 0, F.sg * Math.sin(ang)), c0 = V3(C.x, p[2], C.z).addScaledVector(n, C.r), sH = 1.65, seat = c0.clone().addScaledVector(n, sH + lift), top = seat.clone().addScaledVector(n, cupH(r));
        const part = getPart(i, p[2]);
        partAdd(part, 'key', place(cupGeo(r), seat.clone(), n)); partAdd(part, 'pad', place(padGeo(r), seat.clone(), n));
        seatFor(k.joint, { c0, n, sH, r });
        reflCups.push({ p: part, c: { seat: seat.clone(), n, r } });
        const R = rodLine[SIDE_ROD[id]];
        if (R) {                                          // its arm: from its rod round the tube and across the cup's back
          const hub = R.at(p[2] + (id === 'P_B' ? 2.5 : 0)), a0 = Math.atan2(hub.z - C.z, hub.x - C.x), a1 = Math.atan2(n.z, n.x); let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
          const r0 = Math.hypot(hub.x - C.x, hub.z - C.z), r1 = C.r + sH + lift + cupH(r) + 0.55, P = [], Ns = [];
          for (let q = 0; q <= 26; q++) { const u = q / 26, a = a0 + da * u * 1.12, rad = r0 + (r1 - r0) * smooth(0, 0.55, u); P.push(V3(C.x + rad * Math.cos(a), hub.y + (p[2] - hub.y) * smooth(0, 0.6, u), C.z + rad * Math.sin(a))); Ns.push(V3(Math.cos(a), 0, Math.sin(a))); }
          partAdd(part, 'key', ribbon(P, P.map((q, j) => 1.7 - 0.5 * j / 26), P.map(() => 0.75), Ns), rodSeg(R.at(p[2] - 3), R.at(p[2] + 5), R.r + 0.6, 18));
        }
        if (k.kind === 'pad' && id !== 'P_Eb') {
          part.anchor = top.clone(); part.out = n.clone(); part.size = r;
          want[part.id] = S.restOpen[id] ? { probe: seat.clone(), want: n.clone().negate(), travel: lift } : { probe: seat.clone(), want: n.clone(), travel: 2.4 };
        }
      } else if (t === 'hole') {
        const [, X, HH, rx, ry, hx, hy] = p, c = F.to3(X, HH, 0), n = F.out(X, HH, 0), f = (hx / rx + hy / ry) / 2;
        const part = mkPart(k.id, { pivot: c.clone(), joint: k.joint, H: HH, anchor: c.clone().addScaledVector(n, 1.6), out: n.clone() }); part.size = Math.max(rx, ry);
        partAdd(part, 'key', ovalAt(c.clone(), n, rx, ry, lathe([[-0.6, 1.04], [0.45, 1.04], [0.8, 0.96], [0.9, 0.84], [0.9, f + 0.06], [0.6, f], [-1.6, f]], { segs: 48, crease: 40 })));
        addTo(k.joint, 'dark', ovalAt(c.clone().addScaledVector(n, 0.22), n, rx * (f + 0.03), ry * (f + 0.03), disc(1)));
        const dome = () => lathe([[0, 1], [0.5, 0.97], [1.0, 0.62], [1.2, 0]], { segs: 36 });
        fingerOn(part, k.id, ovalAt(c.clone().addScaledVector(n, 0.9), n, rx + 1.5, ry + 1.5, dome()), HH, K => K.has(k.id) && !K.has(k.id + 'h'));
        // half-holed: the finger has rolled DOWN, and the top of the hole is open
        const half = []; for (let q = 0; q <= 20; q++) { const a = Math.PI + q / 20 * Math.PI; half.push([X + (rx + 1.5) * Math.cos(a), HH + (ry + 1.5) * 1.1 * Math.sin(a) - 0.1 * hy]); }
        fingerOn(part, k.id + 'h', plateOf(half, (u, v, h) => F.to3(u, v, 1.5 + h, 1.5), { thick: 1.2, dome: 0.5, edge: 0.55 }), HH, K => K.has(k.id + 'h'));
      } else if (t === 'ring') {
        const [, X, HH, r, hr] = p, c0 = F.to3(X, HH, 0), n = F.out(X, HH, 0), lift = 1.2;
        let sag = 0; for (const dx of [0.6 * r, -0.6 * r]) sag = Math.max(sag, -F.to3(X + dx, HH, 0).sub(c0).dot(n));
        const seat = c0.clone().addScaledVector(n, sag + 0.3 + lift), part = getPart(i, HH);
        partAdd(part, 'key', place(plateLathe(r, { ring: hr + 1.5 }), seat.clone(), n));
        addTo(k.joint, 'silver', plain(place(lathe([[-0.6, hr + 1.25], [sag + 1.3, hr + 1.25], [sag + 1.55, hr + 1.0], [sag + 1.55, hr + 0.2], [sag + 1.2, hr], [-1.6, hr]], { segs: 40, crease: 40 }), c0.clone(), n)));
        addTo(k.joint, 'dark', place(disc(hr + 0.05), c0.clone().addScaledVector(n, sag + 0.25), n));
        fingerOn(part, k.id, place(lathe([[0, r - 0.9], [0.5, r - 1.05], [0.95, r * 0.6], [1.1, 0]], { segs: 32 }), seat.clone().addScaledVector(n, 1.5), n), HH, K => K.has(k.id));
        part.anchor = seat.clone().addScaledVector(n, 2.2); part.out = n.clone(); part.size = r;
        want[part.id] = { probe: seat.clone().addScaledVector(n, 2), want: n.clone().negate(), travel: lift };
        reflCups.push({ p: part, c: { seat: seat.clone(), n, r } });
      } else if (t === 'roller') {
        // a black roller: it turns on a pin held between two lugs of its key's plate
        const r = Math.min(p[3] / 2, 3.2), mx = (p[1][0] + p[2][0]) / 2, my = (p[1][1] + p[2][1]) / 2, up = Math.max(0.3, r - 1.9);
        let pl = null, bd = 6; for (const q of plates) { const dd = nearLoop(q.loop, mx, my); if (dd < bd) { bd = dd; pl = q; } }
        const at3 = (e, h) => pl ? pl.map(e[0], e[1], h) : F.to3(e[0], e[1], Math.max(plateH, r + 0.9) + h), nn = pl && pl.n ? pl.n : F.out(mx, my, plateH);
        const a = at3(p[1], up), b = at3(p[2], up), d = b.clone().sub(a), L = d.length(), u = d.clone().multiplyScalar(1 / L);
        put(i, H, 'black', place(lathe([[0, 0], [0, r - 0.5], [0.5, r], [L - 0.5, r], [L, r - 0.5], [L, 0]], { segs: 28, crease: 30 }), a, d));
        put(i, H, 'key', rodSeg(a.clone().addScaledVector(u, -1.7), b.clone().addScaledVector(u, 1.7), 0.85, 12));
        if (pl) {
          const ux = p[2][0] - p[1][0], uy = p[2][1] - p[1][1], ul = Math.hypot(ux, uy) || 1, cx = pl.loop.reduce((m, c) => m + c[0], 0) / pl.loop.length, cy = pl.loop.reduce((m, c) => m + c[1], 0) / pl.loop.length;
          for (const [e, sgn] of [[p[1], -1], [p[2], 1]]) {
            const e2 = [e[0] + sgn * ux / ul * 1.1, e[1] + sgn * uy / ul * 1.1]; let q = null, qd = 1e9;
            for (const c of pl.loop) { const dd = Math.hypot(c[0] - e2[0], c[1] - e2[1]); if (dd < qd) { qd = dd; q = c; } }
            const il = Math.hypot(cx - q[0], cy - q[1]) || 1, q2 = [q[0] + (cx - q[0]) / il * 1.8, q[1] + (cy - q[1]) / il * 1.8], P = [];
            for (let w = 0; w <= 6; w++) { const f = w / 6; P.push(pl.map(q2[0] + (e2[0] - q2[0]) * f, q2[1] + (e2[1] - q2[1]) * f, up * smooth(0.2, 1, f))); }
            put(i, H, 'key', ribbon(P, P.map(() => 1.25), P.map(() => 0.8), P.map(() => nn)));
          }
        }
      } else if (t === 'ball') put(i, H, 'key', ball(F.to3(p[1], p[2], RODH), p[3], 22));
      else if (t === 'screw') { const n = F.out(p[1], p[2]), on = plates.find(pl => inLoop(pl.loop, p[1], p[2])), g = screwGeo(F.to3(p[1], p[2], on ? on.h + 0.6 : 1.2), n, p[3]); put(i, H, 'key', g.head); put(i, H, 'dark', g.slot); }
      else if (t === 'stub') { const a = F.to3(p[1], p[3], RODH), b = F.to3(p[2], p[3], RODH); put(i, H, 'key', rodSeg(a, b, p[4], 16), ball(b, p[4] * 0.98, 16)); }
      else if (t === 'box') {
        // a small slab, flat to the surface where its middle is, its face a touch crowned
        const o = p[5] || {}, uc = (p[1] + p[2]) / 2, hm = (p[3] + p[4]) / 2, h = o.flat ? (PLATE_H[k.id] || 2.4) : 3.0, n = F.out(uc, hm), c = F.to3(uc, hm, h), len = p[4] - p[3], N = Math.max(2, Math.ceil(len / 1.2)), P = [], hw = [], ht = [], Ns = [];
        for (let q = 0; q <= N; q++) { const e = Math.min(q, N - q) / N * len; P.push(c.clone().addScaledVector(AY, -len / 2 + len * q / N)); hw.push(Math.abs(p[2] - p[1]) / 2 * (e < 0.3 ? 0.9 : 1)); ht.push(o.flat ? 0.65 : 0.9); Ns.push(n); }
        put(i, H, o.black ? 'black' : 'key', ribbon(P, hw, ht, Ns));
      }
    }
    // a hinge tube round its rod or axle, wherever one of its arms meets it
    for (const { p, i } of pieces) {
      if (p[0] !== 'arm') continue;
      const id = partIdOf(k, i), part = id && parts[id], t = part && TURN[id]; if (!t || t === 'auto') continue;
      if (t.rod && rodLine[t.rod]) { const R = rodLine[t.rod]; for (const e of [p[1][0], p[1][p[1].length - 1]]) if (Math.abs(e[0] - R.X) < 3.4 && R.face === k.face) partAdd(part, 'key', rodSeg(R.at(e[1] - 2.6), R.at(e[1] + 2.6), R.r + 0.6, 18)); }
      if (t.axle && axleLine[t.axle]) {
        const A = axleLine[t.axle], pts = p[1];
        for (let j = 1; j < pts.length; j++) { const a = pts[j - 1], b = pts[j]; if ((a[1] - A.H) * (b[1] - A.H) > 0 || a[1] === b[1]) continue; const X = a[0] + (b[0] - a[0]) * (A.H - a[1]) / (b[1] - a[1]), u = (X - A.X0) / (A.X1 - A.X0); if (u < -0.05 || u > 1.05) continue;
          const c = A.a.clone().lerp(A.b, u), w = Math.max(p[2], p[3]) / 2 + 0.9; partAdd(part, 'key', rodSeg(c.clone().addScaledVector(A.dir, -w), c.clone().addScaledVector(A.dir, w), A.r + 0.65, 18)); break; }
      }
    }
    // where a finger presses it
    if (k.at && k.kind === 'touch' && !k.part && parts[k.id]) {
      const part = parts[k.id], pl = plates.find(q => inLoop(q.loop, k.at[0], k.at[1])) || plates[0];
      const n = pl && pl.n ? pl.n.clone() : F.out(k.at[0], k.at[1], plateH), at = pl ? pl.map(k.at[0], k.at[1], 2.2) : F.to3(k.at[0], k.at[1], plateH + 1.3);
      part.anchor = at; part.out = n; part.size = 4.5; part.xMid = k.at[1];
      want[k.id] = { probe: at, want: n.clone().negate(), travel: k.id === 'RT_E' ? 2.4 : 2, cap: 0.14 };   // (a touch close to its rod tips no more than eight degrees)
    }
  }

  // ---- by hand: the parts at the wing's outer edge, which both photographs show ----
  {
    // the whisper pad: a small cup on a lever that stands up beside the wing's ring; it closes on the bocal's boss
    const nb = S.bocal.nub[1], tipX = WX + 6.25, lift = 1.8, r = 4.8, n = AX.clone(), seat = V3(tipX + 0.95 + lift, nb, 0), tubeX = 44.4, pv = V3(tubeX, 851, 0);
    const pw = mkPart('P_W', { pivot: pv, axis: AZ.clone(), joint: 'wing', turns: true, H: nb, anchor: seat.clone().addScaledVector(n, cupH(r) + 0.4), out: V3(0.5, 0, 0.87).normalize() }); pw.size = r;
    partAdd(pw, 'key', place(cupGeo(r), seat.clone(), n), rodSeg(V3(tubeX, 851, 0), V3(tubeX, 892.5, 0), 2.4, 20), ball(V3(tubeX, 892.5, 0), 2.4, 18));
    partAdd(pw, 'pad', place(padGeo(r), seat.clone(), n));
    const P = spline([V3(tubeX, 890.4, 0), V3(tubeX - 4, 889.6, 0), V3(seat.x + cupH(r) + 0.5, nb + 0.4, 0), V3(seat.x + cupH(r) + 0.2, nb - 2.5, 0)], 20);
    partAdd(pw, 'key', ribbon(P, P.map(() => 1.2), P.map(() => 0.8), P.map(() => AZ)));
    want.P_W = { probe: seat.clone(), want: n.clone().negate(), travel: lift };
    reflCups.push({ p: pw, c: { seat: seat.clone(), n, r } });
    postAt(V3(tubeX, 847.6, 0), 2.6, 'wing', 847.6);
    // the long thin rod up the wing's edge ends under that lever; its link to the whisper key and the bridge rod
    const fWe = rodLine.fWe, bWb = rodLine.bWb;
    if (fWe && bWb) {
      addTo('wing', 'silver', sweep(spline([fWe.at(850), V3(tubeX - 0.8, 852, 1.2), V3(tubeX, 854, 0)], 12), 1.0, { segs: 12, capA: true, capB: true }));
      addTo('wing', 'silver', sweep(spline([V3(40.6, 593, 2.6), V3(44.4, 585, 1.4), V3(bWb.X, 571, 0), V3(bWb.X, 566, 0)], 20), 0.8, { segs: 12, capA: true, capB: true }));
      addTo('wing', 'black', rodSeg(bWb.at(551), bWb.at(557), 2.5, 20));
      // the bridge at the wing's foot: a black sleeve and a plated collar on the rod's lower end, and its bracket
      addTo('wing', 'black', rodSeg(V3(bWb.X - 1.4, 409.5, 0), V3(bWb.X - 1.4, 412.5, 0), 2.9, 22));
      addTo('wing', 'silver', rodSeg(bWb.at(412), bWb.at(426), 2.5, 20), sweep([V3(bWb.X, 422, 0), V3(41, 421.4, 0), V3(37.2, 421, 0)], 1.25, { segs: 12, capA: true, capB: true }));
    }
    // The three small vents on the wing's outer side. The front photograph shows three pad cups up the wing's edge
    // (H 687, 659, 632), each at the top of a lever that hangs down, round the tube, to the rod the high E and E♭
    // keys turn on (at H 661, 628, 606). Three keys, three cups (2026-12-28, when the user saw that the top "key" is
    // two keys, one lying on the other): the top cup is on the hub of the key that hangs down from H 653 (the high F
    // key, likely), the middle one on the spatula's (the high E key), the bottom one on the E♭ key's. Each rocks on
    // the rod and lifts its cup.
    for (const [id, hubH, cupAt, turn] of [['L_hiF', 661, 687, 32], ['L_hiE', 628.5, 659, 8], ['L_Eb', 606, 632, 8]]) {
      const R = rodLine.fW1; if (!R) continue;
      const C = wingC(cupAt)[0], r = 6.3, a1 = -turn * RAD, n = V3(Math.cos(a1), 0, Math.sin(a1)), c0 = V3(C.x, cupAt, C.z).addScaledVector(n, C.r), sH = 1.65, seat = c0.clone().addScaledVector(n, sH);
      const part = parts[id] || mkPart(id, { pivot: seat.clone(), joint: 'wing', H: cupAt, anchor: seat.clone().addScaledVector(n, cupH(r) + 0.4), out: n.clone() }); if (id === 'WV6') part.size = r;
      partAdd(part, 'key', place(cupGeo(r), seat.clone(), n)); partAdd(part, 'pad', place(padGeo(r), seat.clone(), n));
      seatFor('wing', { c0, n, sH, r }); reflCups.push({ p: part, c: { seat: seat.clone(), n, r } });
      const hub = R.at(hubH), C0 = wingC(hubH)[0], a0 = Math.atan2(hub.z - C0.z, hub.x - C0.x); let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      const r0 = Math.hypot(hub.x - C0.x, hub.z - C0.z), r1 = C.r + sH + cupH(r) + 0.55, P = [], Ns = [], N = 30;
      // (the blade is still climbing as it crosses the cup, as the photograph has it: one this wide folds if its line turns sharply there)
      for (let q = 0; q <= N; q++) { const u = q / N, a = a0 + da * u * 1.03, cx = C0.x + (C.x - C0.x) * u, rad = r0 + (r1 - r0) * smooth(0.4, 1, u); P.push(V3(cx + rad * Math.cos(a), hubH + (cupAt - hubH) * (0.45 * u + 0.55 * smooth(0, 1, u)) * 1.03, C.z + rad * Math.sin(a))); Ns.push(V3(Math.cos(a), 0, Math.sin(a))); }
      // (a flat blade, as the photograph has it: about 4 mm wide at its rod and 6 at the cup, its end rounded on the cup's back)
      partAdd(part, 'key', ribbon(P, P.map((q, j) => (2.0 + 0.9 * smooth(0.15, 0.85, j / N)) * (j > N - 5 ? Math.sqrt(Math.max(0.08, 1 - Math.pow((j - (N - 5)) / 5, 2))) : 1)), P.map((q, j) => 0.55 + 0.2 * (1 - smooth(0, 0.2, j / N))), Ns), rodSeg(R.at(hubH - 2.4), R.at(Math.min(R.H1, hubH + 2.4)), R.r + 0.6, 18));
    }
    // the screw and the stop the back photograph shows beside the speaker keys
    const bw = S.key('bWing'), Fw = frameOf('back', 'wing');
    for (const p of bw.pieces) {
      if (p[0] === 'screw') { const g = screwGeo(Fw.to3(p[1], p[2], 1.2), Fw.out(p[1], p[2]), p[3]); addTo('wing', 'silver', g.head); addTo('wing', 'dark', g.slot); }
      else if (p[0] === 'arm' && p[1][0][1] === p[1][1][1] && p[1][0][0] < 30) addTo('wing', 'silver', ...armGeo(Fw, p, null, [], HA));
    }
    // on the boot, under the bridge: the whisper key lock's plate (it stands out from the boot's edge), and the sleeve it carries
    const lock = S.key('RT_WLock'), shape = lock.pieces.find(p => p[0] === 'shape');
    addTo('boot', 'silver', plateOf(outlinePts(shape[1], 8), (u, v, h) => V3(u, v, 2.2 + h), { thick: 1.5, dome: 0.15, edge: 0.5 }));
    for (const p of lock.pieces) if (p[0] === 'ball') addTo('boot', 'silver', ball(V3(p[1], p[2], 3.4), p[3] * 0.8, 16), ball(V3(p[1], p[2], 1.0), p[3] * 0.8, 16));
    addTo('boot', 'black', rodSeg(V3(45.7, 396, 0.8), V3(45.7, 409, 0.8), 2.9, 22));
    addTo('boot', 'silver', sweep([V3(36.2, 386, 4), V3(39.6, 385, 2.6)], 1.6, { segs: 12, capA: true, capB: true }));
  }

  // ---- how far, and which way, every part goes ----
  for (const [id, w] of Object.entries(want)) if (parts[id]) aim(parts[id], w.probe, w.want, w.travel, w.cap);
  if (parts.LT_C && parts.P_C) { parts.LT_C.angle = parts.P_C.angle; parts.LT_C.sign = parts.P_C.sign; }
  if (parts['P_Bb~link']) { const p = parts['P_Bb~link'], F = frameOf('back', 'long'), tipP = F.to3(-13.3, 995, HA); aim(p, tipP, F.out(-13.3, 995), 1.5); }
  for (const p of Object.values(parts)) if (!p.turns) p.angle = 0;

  // ---- names for the parts that are not keys (shown with the key names) ----
  const lab = (id, joint, at, out, size) => { labels[id] = { id, group: joints[joint], pivot: V3(0, 0, 0), anchor: at, out, joint: joints[joint], axis: AY.clone(), rot: 0, size: size || 10, round: !out }; };
  lab('@bell', 'bell', V3(LX, 1215, 0), null, 27); lab('@long', 'long', V3(LX, 760, 0), null, 24); lab('@wing', 'wing', V3(WX, 770, 0), null, 14); lab('@boot', 'boot', V3(0, 150, 0), null, 33);
  lab('@bocal', 'bocal', bocalPts[62].clone(), null, 4); lab('@reed', 'reed', reedAt.clone().addScaledVector(reedDir, 30), null, 7); lab('@rest', 'boot', V3(76, 334, REST_Z), null, 12);
  return finishBassoon({ root, M, joints, statics, parts, fingers, reflCups, labels, bocalPts, reedDir });
}


// the last steps of the build: the wood's shade under the keywork, one mesh per material, and what the viewer needs
function finishBassoon(B) {
  const { root, M, joints, statics, parts, fingers, reflCups, labels } = B;
  // ---- contact shading: the wood darkens where metal stands close over it (vertex colours on the body's wood) ----
  // Every vertex of the keywork near the wood goes into a 3 mm grid; each wood vertex finds its nearest metal within 6 mm.
  {
    const t0 = performance.now(), CELL = 3, X0 = -60, Z0 = -48, NX = 54, NZ = 32, NY = 452, head = new Int32Array(NX * NY * NZ).fill(-1), next = [], P = [];
    const cell = (x, y, z) => { const ix = Math.floor((x - X0) / CELL), iy = Math.floor(y / CELL), iz = Math.floor((z - Z0) / CELL); return ix < 0 || ix >= NX || iy < 0 || iy >= NY || iz < 0 || iz >= NZ ? -1 : (iy * NX + ix) * NZ + iz; };
    const push = (g, off) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + off.x, y = p.getY(i) + off.y, z = p.getZ(i) + off.z; if (y < 40 || y > 1125) continue; const c = cell(x, y, z); if (c < 0 || bodyGap(x, y, z).d > 7) continue; next.push(head[c]); head[c] = P.length / 3; P.push(x, y, z); } };
    const zero = V3(0, 0, 0);
    for (const j of ['boot', 'long', 'bell', 'wing']) for (const g of statics[j].silver) if (!g.userData.plain) push(g, zero);
    for (const p of Object.values(parts)) for (const m of p.meshes) if (/:key$/.test(m.name)) push(m.geometry, p.pivot);
    for (const j of ['boot', 'long', 'bell', 'wing']) for (const g of statics[j].wood) {
      if (!g.userData.tube) continue;
      const p = g.attributes.position, col = new Float32Array(p.count * 3).fill(1);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ix = Math.floor((x - X0) / CELL), iy = Math.floor(y / CELL), iz = Math.floor((z - Z0) / CELL);
        let d2 = 36, kk = 1;
        if (iy >= 12 && iy <= 377) for (let b = -2; b <= 2; b++) { const yy = iy + b; if (yy < 0 || yy >= NY) continue; for (let a = -2; a <= 2; a++) { const xx = ix + a; if (xx < 0 || xx >= NX) continue; for (let c = -2; c <= 2; c++) { const zz = iz + c; if (zz < 0 || zz >= NZ) continue;
          for (let q = head[(yy * NX + xx) * NZ + zz]; q >= 0; q = next[q]) { const dx = P[q * 3] - x, dy = P[q * 3 + 1] - y, dz = P[q * 3 + 2] - z, e = dx * dx + dy * dy + dz * dz; if (e < d2) d2 = e; } } } }
        if (d2 < 36) { const d = Math.sqrt(d2); kk = 1 - 0.42 * Math.pow(1 - smooth(0.2, 4.5, d), 1.2) - 0.14 * (1 - smooth(1, 6, d)); }
        // and in the fold where the wing joint lies against the long joint
        if (y > BOOT_TOP && y < WING_TOP && (j === 'long' || j === 'wing')) { const d = j === 'long' ? sectionGap(wingC(y), x, z).d : Math.hypot(x - LX, z) - RL(y); if (d < 6.5) kk *= 1 - 0.74 * Math.pow(1 - smooth(0, 6.5, d), 1.4); }
        let flame = 1;
        if (j === 'wing') {
          // the carved ridge: its face shows almost no flame; its two ramps and the thumb's hollow on the back are scooped, so they sit in shade
          const front = smooth(-13, -20, z), bump = (a, b) => y > a && y < b ? Math.sin(Math.PI * (y - a) / (b - a)) : 0;
          flame = 1 - 0.82 * ridgeAt(y) * front;
          kk *= 1 - 0.3 * Math.max(bump(S.ramps[0][0] - 4, S.ramps[0][1] + 6), bump(S.ramps[1][0] - 6, S.ramps[1][1] + 4)) * front * (1 - smooth(8, 24, x));
          kk *= 1 - 0.26 * bump(620, 672) * smooth(5, 13, z) * (1 - smooth(6, 17, x));
        }
        col[i * 3] = col[i * 3 + 2] = kk; col[i * 3 + 1] = flame;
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
  const W3 = (x, y, z = 0) => V3(x, y, z).applyMatrix4(root.matrix);
  const capsules = [{ id: 'long', a: W3(LX, 420), b: W3(LX, 1330), r: 23.4 }, { id: 'wing', a: W3(WX - 1.5, 420), b: W3(WX, 870), r: 14 }, { id: 'wing2', a: W3(15.2, 420), b: W3(16, 640), r: 21 }, { id: 'boot', a: W3(-8, 8), b: W3(-8, 400), r: 25 }, { id: 'boot2', a: W3(11, 8), b: W3(11, 400), r: 22 }];
  // the stand-ins the traced reflections test against: the body first (it reflects as red wood), then the cups
  const cyl = (j, x, y0, y1, r) => ({ obj: joints[j], a: V3(x, y0, 0), u: AY.clone(), r, L: y1 - y0 });
  const refl = [cyl('boot', -7.6, 0, 408, 25.6), cyl('boot', 10.9, 0, 408, 22.3), cyl('long', LX, 408, BELL_FROM, 23.7), cyl('bell', LX, BELL_FROM, 1120, 23.9), cyl('bell', LX, 1120, 1240, 26.6), cyl('bell', LX, 1240, 1335, 24.8),
    cyl('wing', 15.4, 408, 640, 21.9), cyl('wing', 20.2, 640, 705, 17.4), cyl('wing', WX, 705, WING_TOP, 14.2)];
  const nBody = refl.length;
  for (const { p, c } of reflCups) refl.push({ obj: p.group, a: c.seat.clone().sub(p.pivot), u: c.n, r: c.r, L: cupH(c.r) });
  return { root, M, parts, meshes, capsules, joints, jointOf: () => 'boot', refl, nBody, fingers, labels, reedDir: B.reedDir };
}

/* ------------------------------------------------------------------ *
 *  What the keys say, and what a tapped part answers
 * ------------------------------------------------------------------ */
// the six finger holes and keys, and the whisper key, are where the hands sit: in Fingers they always say whose they are
const HOME = new Set(['L1', 'L2', 'L3', 'R1', 'R2', 'R3', 'LT_W']);
const SHORT = {
  L_hiE: 'High E key', L_hiF: 'High F key', L1: '1st hole', L_Eb: 'E♭ key', L2: '2nd hole', L3: '3rd finger ring', LP_Eb: 'Low E♭ key', LP_Cs: 'Low C♯ key',
  R_CsTr: 'C♯ trill key', R1: '1st hole', R2: '2nd finger ring', R_Bb: 'B♭ key', R3: 'G key', RP_F: 'Low F key', RP_Fs: 'F♯ key', RP_Ab: 'A♭ key',
  LT_Bb: 'Low B♭ key', LT_B: 'Low B key', LT_C: 'Low C key', LT_D: 'Low D key', LT_hiD: 'High D key', LT_hiC: 'High C key', LT_hiA: 'High A key',
  LT_Cs: 'C♯ key', LT_W: 'Whisper key', RT_Bb: 'B♭ thumb key', RT_E: 'Low E key', RT_Fs: 'F♯ thumb key', RT_Ab: 'A♭ thumb key', RT_AbBbTr: 'A♭–B♭ trill',
};
const TOUCHES = S.keys.filter(k => k.at && k.finger && k.kind !== 'fixed' && !k.part);
const CHIP_LIST = TOUCHES.map(k => [k.id, k.finger, SHORT[k.id] || k.name, !HOME.has(k.id)])
  .concat([['P_W', '', 'Whisper pad'], ['@bell', '', 'Bell'], ['@long', '', 'Long joint'], ['@wing', '', 'Wing joint'], ['@boot', '', 'Boot'], ['@bocal', '', 'Bocal'], ['@reed', '', 'Reed'], ['@rest', '', 'Hand rest']]);
const MOVED_BY = {
  P_Bb: 'closed by the low B♭ key, through the bridge', 'P_Bb~link': 'the bridge: it carries the low B♭ key up to the bell', P_B: 'closed by the low B key', P_C: 'closed by the low C key (and the low B key)',
  P_D: 'closed by the low D key (and the low C and B keys)', P_Cs: 'opened by the low C♯ key', P_W: 'closed by the whisper key, or by the low E key through the bridge', P_Bbv: 'opened by either B♭ key',
};
const PICK_LIST = (() => {
  const out = {};
  for (const k of S.keys) {
    if (k.kind === 'fixed') continue;
    if (k.kind === 'pad') out[k.id] = [MOVED_BY[k.id] ? `${k.name} (${MOVED_BY[k.id]})` : k.name, ''];
    else if (!out[k.id] || k.finger) out[k.id] = [k.name, S.fingerNames[k.finger] || ''];
  }
  out.WV6 = ['Vent pad on the wing’s side', '']; out.P_Bb = [`Low B♭ pad (${MOVED_BY.P_Bb})`, '']; out['P_Bb~link'] = ['Bell bridge (it carries the low B♭ key up to the bell)', '']; out['R_Bb~b'] = ['B♭ key: its lever, round the back', ''];
  return out;
})();
// a still part: what it is, from the piece it belongs to and what it is made of
function staticName(owner, mat, X, H) {
  if (owner === 'reed') return mat === 'cane' ? 'Reed: two blades of cane' : mat === 'thread' ? 'Reed: its thread wrapping' : 'Reed: a brass wire';
  if (owner === 'bocal') return mat === 'cork' ? 'Bocal: its cork' : 'Bocal (the crook): the reed goes on its tip';
  if (mat === 'cream') return 'Bell ring';
  if (mat === 'rose') return 'Hand rest (the right hand leans on it)';
  if (mat === 'cork') return 'Tenon cork';
  if (mat === 'ring' || mat === 'satin') return owner === 'boot' ? (H < 60 ? 'Boot cap (the tube turns round inside it)' : 'Boot ring') : owner === 'wing' ? 'Ring round the bocal’s socket' : 'Band';
  if (mat === 'wood' || mat === 'seat' || mat === 'bore' || mat === 'dark') return owner === 'bell' ? 'Bell' : owner === 'long' ? 'Long joint' : owner === 'wing' ? 'Wing joint' : 'Boot';
  if (owner === 'boot' && X > 40 && H > 325 && H < 352) return 'Hand rest: its stem and thumb-screw';
  return 'Rods, posts and levers';
}
const PARTS = [];                                                        // (name tags for whole parts: not used by the bassoon's page)


const CSS = `.vc3d-root{position:relative;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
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
// whole views (az from the front toward the player's left, el up), and close-ups that frame one stretch (x = mm up from
// the bottom of the boot cap)
const VIEWS = {
  front:  { az: 0, el: 4 },
  left:   { az: 90, el: 4 },
  back:   { az: 180, el: 4 },
  right:  { az: -90, el: 4 },
  keys:   { az: 0, el: 4, x: [195, 705], zoom: true },
  thumbs: { az: 180, el: 4, x: [272, 705], zoom: true },
  lh:     { az: 14, el: 5, x: [492, 678], zoom: true },
  rh:     { az: -14, el: 5, x: [212, 378], zoom: true },
  lt:     { az: 172, el: 5, x: [560, 684], zoom: true },
  rt:     { az: 192, el: 5, x: [284, 370], zoom: true },
  reed:   { az: 236, el: 10, x: [796, 962], zoom: true },
  bell:   { az: 158, el: 20, x: [1060, 1350], zoom: true },
};
// what the viewer needs to know about the model. Taken apart: the long joint and the wing joint come up out of the
// boot and then stand a little apart; the bell comes up off the long joint, the bocal out of the wing, the reed off it.
const BASSOON = { VIEWS, CHIP_LIST, PICK_LIST, staticName, reach: [150, 0], mix: [640, 380], shadow: { half: 150, cx: -24, cz: -70 }, label: '3D bassoon',
  apart: T => ({ boot: { up: [0, 0, 0], out: [0, 0, 0] }, long: { up: [0, 62, 0], out: [-24, 0, 0] }, bell: { up: [0, 150, 0], out: [-24, 0, 0] }, wing: { up: [0, 62, 0], out: [24, 0, 0] },
    bocal: { up: [0, 132, 0], out: [24, 0, 0] }, reed: { up: [T.reedDir.x * 40, 132 + T.reedDir.y * 40, T.reedDir.z * 40], out: [24, 0, 0] } }) };

export function createBassoon(container, options = {}) {
  const opt = Object.assign({ labels: 'off', view: 'front', shot: false }, options);
  const MD = BASSOON;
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

  const T = buildBassoon();
  scene.add(T.root);
  const PAINTABLE = Object.values(T.parts);
  for (const p of PAINTABLE) p.out = p.out.clone().applyQuaternion(T.root.quaternion);          // (the model lies along x; the page stands it up)
  const ALL_PARTS = Object.assign({}, T.parts, T.labels);

  /* ---- the studio, looked up exactly by the polished metal ---- */
  // 'high' = the studio function in the shader; 'plain' = three.js's own baked lookup (the way out if the patch
  // ever fails to compile). The page never depends on the patch.
  const metalMats = [T.M.silver, T.M.satin, T.M.ring, T.M.wood, ...PAINTABLE.map(p => p.mat)];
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
  // The maple, whatever the reflections: its vertex colours are not a tint. Red = the shade baked under the keywork
  // and in the fold between the joints; green = how much of the flame shows (the carved ridge is cut across the
  // grain and shows almost none). And one broad soft light from just left of the camera, so a tube reads as round:
  // a bright core left of its middle with a little sheen on it, both edges darker, as in the maker's photograph
  // (measured across the long joint and the bell).
  const woodLook = sh => {
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <color_fragment>', '#if defined( USE_COLOR )\n\tdiffuseColor.rgb = mix( vec3( 0.34, 0.013, 0.028 ), diffuseColor.rgb, vColor.g ) * vColor.r;\n#endif')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n\t{ float fsD = max( dot( normal, normalize( vec3( - 0.3, 0.1, 0.95 ) ) ), 0.0 ); diffuseColor.rgb = diffuseColor.rgb * ( 0.60 + 0.58 * pow( fsD, 1.5 ) ) + ( vec3( 0.04, 0.02, 0.024 ) * pow( fsD, 5.0 ) + vec3( 0.14, 0.09, 0.095 ) * pow( fsD, 26.0 ) ) * vColor.r; }');
  };
  function setLevel(q) {
    q = usable ? (q === 'high' || q === 'low' ? q : 'plain') : 'plain';
    if (q === level) return;
    level = q;
    for (const m of metalMats) {
      delete m.defines.FS_TRACE; delete m.defines.FS_N; delete m.defines.FS_NB;
      const isWood = m === T.M.wood; if (isWood) m.defines.FS_WOOD = 1; else m.defines.FS_METAL = 1;
      const isKey = /^key:/.test(m.name), isRing = m === T.M.ring;
      if (isKey) m.defines.FS_KEYS = 1;
      if (isRing) m.defines.FS_TUBE = 1;               // (the plated rings mirror only the body: cups showed in them as stray dark ovals)
      else if (!isWood) m.defines.FS_BASS = 1;         // (a white card round the lens: a flat touch seen square-on shows light, not gunmetal)
      if (q === 'plain') { m.onBeforeCompile = isWood ? woodLook : () => {}; m.customProgramCacheKey = () => 'vbn-plain' + (isWood ? '-w' : ''); }
      else {
        if (q === 'high' && !isRing) { m.defines.FS_TRACE = 1; m.defines.FS_N = NR; m.defines.FS_NB = T.nBody; }
        m.customProgramCacheKey = () => 'vbn-' + q + (isKey ? '-k' : '') + (isWood ? '-w' : '') + (isRing ? '-t' : '');
        m.onBeforeCompile = sh => {
          Object.assign(sh.uniforms, TU);
          if (isWood) woodLook(sh);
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
    console.warn('Virtual Bassoon: the studio shader did not compile here; using plain reflections. ' + (gl.getProgramInfoLog(program) || '') + ' ' + (gl.getShaderInfoLog(fs) || '').slice(0, 600));
  };
  setLevel(opt.reflections === 'plain' ? 'plain' : opt.reflections === 'low' ? 'low' : 'high');

  // points used to frame the flute from any direction
  const fitPts = [];
  const box = new THREE.Box3();
  T.root.updateMatrixWorld(true);
  for (const m of T.meshes) {
    let j = m.parent; while (j && !/^joint:/.test(j.name)) j = j.parent;
    const p = m.geometry.attributes.position, step = Math.max(1, Math.floor(p.count / 1500));
    for (let i = 0; i < p.count; i += step) { const v = V3().fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); v.j = j; v.s = v.y; fitPts.push(v); box.expandByPoint(v); }
    // and the extremes along the flute, so the nearest end is never cut off in an end-on view
    m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const v = V3(x, y, z).applyMatrix4(m.matrixWorld); v.j = j; v.s = v.y; fitPts.push(v); }
  }
  const centre = box.getCenter(V3());
  // taken apart: reed, barrel, upper joint, lower joint, bell, each slid along the instrument (mm, + = toward the bell)
  // (a number slides the piece along the instrument; a vector, in the model's own frame, any way: the bass's reed comes off along its own line)
  // (each piece first comes straight up out of its socket, 'up', then moves aside, 'out': both in the model's own frame)
  const APART = MD.apart(T), apartA = {}, apartB = {}, apartW = {};
  for (const [j, o] of Object.entries(APART)) { apartA[j] = V3(...o.up); apartB[j] = V3(...o.out); apartW[j] = apartA[j].clone().add(apartB[j]).applyQuaternion(T.root.quaternion); }
  // and each end joint turns as it comes off (you twist gently as you pull), so putting it back shows the lining up:
  // the embouchure hole in line with the keys, the foot's rod in line with the middle of the last body key
  
  let apart = 0, apartTo = 0;
  // a point given in the assembled flute's coordinates, where it is now (its joint may be slid off and turned)
  const jointPlace = v => { const g = T.joints[T.jointOf(v.x)]; g.updateMatrix(); return v.applyMatrix4(g.matrix).applyMatrix4(T.root.matrix); };
  box.max.y += MD.reach[0]; box.min.y -= MD.reach[1];

  /* ---- contact shadow on a floor below, baked once ---- */
  const floorY = -2.5;
  const shadow = (() => {
    const W = 256, H = 256, halfW = MD.shadow.half, halfH = MD.shadow.half, cx = MD.shadow.cx, cz = MD.shadow.cz;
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
  const camera = new THREE.PerspectiveCamera(20, 2, 20, 40000);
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
  // How far up and down the instrument the view may go: the whole bassoon, and beyond its ends while taken apart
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
  const SILVER = new THREE.Color(0xe8e6df);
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
      const eUp = smooth(0, 0.7, apart), eOut = smooth(0.42, 1, apart);
      for (const [j, g] of Object.entries(T.joints)) { g.position.copy(apartA[j]).multiplyScalar(eUp).addScaledVector(apartB[j], eOut); g.updateMatrix(); }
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
    else { const hl = T.root.worldToLocal(hit.point.clone()); text = staticName(owner, mat, hl.x, hl.y, hl.z); }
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
        const s = project(wp);
        pv.copy(camera.position).sub(wp).normalize();
        const dotO = p.round ? 1 : pv.dot(p.out), facing = clamp(dotO, 0, 1);   // (a whole joint's name shows from every side)
        a *= smooth(-0.15, 0.2, dotO);
        if (a > 0 && !p.round && hidden(wp, null)) a = 0;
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
      // a steady glide: about two fifths of what is on screen each second (the whole bassoon in ~2.5 s, a close-up slower)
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
  // keyboard, once the bassoon has focus (Tab to it, or click it): arrows turn it, Shift + up / down move along it,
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
      // (a sharp's two colours: the note's own on the upper keys, the next letter's on the boot's)
      const mix = (out, h) => out.copy(c0).lerp(c1, clamp((MD.mix[0] - h) / MD.mix[1], 0, 1));
      pressedNow = new Set([...K].map(k => k === 'L1h' ? 'L1' : k === 'L2h' ? 'L2' : k));
      for (const p of PAINTABLE) {
        const lit = p.id === 'P_Bb~link' ? L.down.has('P_Bb') : p.id === 'R_Bb~b' ? K.has('R_Bb') : L.down.has(p.id);
        // away from its rest: a touch pressed, a closed pad opened, an open pad closed; or taken down by the key above it
        p.to = (lit && p.id !== 'R_Bb~b') || (FOLLOWS[p.id] || []).some(k => K.has(k)) ? 1 : 0;
        if (lit && c0) { mix(p.colTo, p.xMid); p.paintTo = 1; } else p.paintTo = 0;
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
    // take the bassoon apart (reed, barrel, upper joint, lower joint, bell) or put it back together
    setApart(on) {
      apartTo = on ? 1 : 0;
      if (viewName) frameView(viewName, 800);
      invalidate();
    },
    get apart() { return apartTo === 1; },
    // 'high' = the bassoon mirrored in itself, 'low' = the studio only, 'plain' = three.js's own shading
    setQuality(q) { setLevel(q); slow = 0; invalidate(); },
    get quality() { return level; },
    setAutoRotate(on) { controls.autoRotate = !!on; controls.autoRotateSpeed = 1.6; invalidate(); },
    onViewChange(cb) { if (typeof cb === 'function') viewCbs.push(cb); return () => { const i = viewCbs.indexOf(cb); if (i >= 0) viewCbs.splice(i, 1); }; },
    resize,
    render: invalidate,
    views: Object.keys(VIEWS),
    get view() { return viewName; },
    get labels() { return labelMode; },
    scene, camera, renderer, controls, bassoon: T.root, materials: T.M, parts: T.parts,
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
