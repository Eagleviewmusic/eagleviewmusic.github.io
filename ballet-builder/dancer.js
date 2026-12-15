/* Ballet Builder: the stage, the wooden mannequin, and the dance moves.

   A pose is a plain object (see BASE). Feet and hands are placed by where they
   should BE (the legs and arms bend themselves to reach), measured in metres:
     feet   from the middle of the hips, in the direction the dancer faces (+z = forward, +x = dancer's left)
     hands  from the middle of the shoulders, turning with the chest
   The dancer's height off the floor is worked out from the feet, so a bent knee
   lowers the body and a pointed foot lifts it without any extra numbers. */

import * as THREE from './lib/three.module.min.js';

const D = Math.PI / 180, TAU = Math.PI * 2;
const THIGH = 0.42, SHIN = 0.41, UARM = 0.27, FARM = 0.25;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Y_AXIS = V(0, 1, 0);

/* ------------------------------------------------------------------ poses */

const ARM = {
  low:    { h: [0.12, -0.50, 0.11],  e: [1, 0, -0.2] },      // bras bas
  first:  { h: [0.09, -0.22, 0.36],  e: [1, -0.15, 0] },     // rounded in front
  second: { h: [0.66, -0.09, 0.10],  e: [0, -0.4, -1] },     // open to the side
  demi:   { h: [0.50, -0.33, 0.08],  e: [0.3, -0.2, -1] },   // low and open
  high:   { h: [0.09, 0.44, 0.10],   e: [1, 0.1, -0.15] },   // rounded overhead
  front:  { h: [0.10, 0.10, 0.49],   e: [1, -0.5, 0] },      // reaching forward
  back:   { h: [0.30, -0.05, -0.44], e: [1, -0.6, 0] },      // reaching behind
  chest:  { h: [-0.04, -0.16, 0.20], e: [1, -0.6, 0] }       // hand on the chest
};
function arms(l, r = l) {
  const a = ARM[l], b = ARM[r];
  return { handL: a.h, elbowL: a.e, handR: [-b.h[0], b.h[1], b.h[2]], elbowR: [-b.e[0], b.e[1], b.e[2]] };
}

export const BASE = {
  x: 0, z: 0, jump: 0,          // where on the stage, and height of a jump
  yaw: 0, pitch: 0, roll: 0,    // whole body: turn, lean forward, lean to the dancer's left
  spine: [0, 0, 0],             // chest against the hips: bend forward, bend left, twist left
  head: [0, 0, 0],              // nod, tilt left, turn left
  footL: [0.045, -0.848, 0], footR: [-0.045, -0.848, 0],
  kneeL: [1, 0, 0.35], kneeR: [-1, 0, 0.35],   // which way the knee points
  toeL: 70, toeR: 70,           // turn-out of a flat foot, degrees
  pointL: 0, pointR: 0,         // 0 flat foot, 1 pointed
  plantL: 0, plantR: 0,         // 1 = rest this foot's toe on the floor beside the standing foot
  ...arms('low')
};
const NUM = ['x', 'z', 'jump', 'yaw', 'pitch', 'roll', 'toeL', 'toeR', 'pointL', 'pointR', 'plantL', 'plantR'];
const VEC = ['spine', 'head', 'footL', 'footR', 'kneeL', 'kneeR', 'handL', 'handR', 'elbowL', 'elbowR'];

export function blend(a, b, u) {
  const o = {};
  for (const k of NUM) o[k] = a[k] + (b[k] - a[k]) * u;
  for (const k of VEC) { const p = a[k], q = b[k]; o[k] = [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u]; }
  return o;
}
/* Blend from one move into another: a whole turn left over from a spin is not unwound. */
export function blendInto(a, b, u) {
  const d = a.yaw - b.yaw;
  return blend({ ...a, yaw: b.yaw + d - TAU * Math.round(d / TAU) }, b, u);
}
const flipX = v => [-v[0], v[1], v[2]];
export function mirror(p) {
  return {
    x: -p.x, z: p.z, jump: p.jump, yaw: -p.yaw, pitch: p.pitch, roll: -p.roll,
    spine: [p.spine[0], -p.spine[1], -p.spine[2]], head: [p.head[0], -p.head[1], -p.head[2]],
    footL: flipX(p.footR), footR: flipX(p.footL), kneeL: flipX(p.kneeR), kneeR: flipX(p.kneeL),
    toeL: p.toeR, toeR: p.toeL, pointL: p.pointR, pointR: p.pointL, plantL: p.plantR, plantR: p.plantL,
    handL: flipX(p.handR), handR: flipX(p.handL), elbowL: flipX(p.elbowR), elbowR: flipX(p.elbowL)
  };
}

const EASE = {
  io: u => u * u * u * (u * (u * 6 - 15) + 10),
  lin: u => u,
  in: u => u * u,
  out: u => 1 - (1 - u) * (1 - u)
};
const clamp01 = u => Math.min(1, Math.max(0, u));
const smooth = u => { u = clamp01(u); return u * u * (3 - 2 * u); };
/* keys: [beat, pose, ease into this key]. Returns pose-at-beat. */
function track(keys) {
  return p => {
    let i = 0;
    while (i < keys.length - 2 && p >= keys[i + 1][0]) i++;
    const [t0, a] = keys[i], [t1, b, e] = keys[i + 1];
    return blend(a, b, (EASE[e] || EASE.io)(clamp01((p - t0) / (t1 - t0))));
  };
}

const P = o => ({ ...BASE, ...o });
/* A straight leg held out: phi = degrees up from hanging down; az = 0 front, 90 own side, 180 behind. */
function leg(s, phi, az) {
  const r = 0.8295, sp = Math.sin(phi * D), cp = Math.cos(phi * D);
  return [s * (0.085 + r * sp * Math.sin(az * D)), -0.02 - r * cp, r * sp * Math.cos(az * D)];
}
const STAND = P({});
const PLIE = (d, extra) => P({
  footL: [0.05, -0.848 + d, 0], footR: [-0.05, -0.848 + d, 0],
  kneeL: [1, 0, 0.12], kneeR: [-1, 0, 0.12], toeL: 82, toeR: 82, ...extra
});
const TIPTOE = extra => P({
  pointL: 0.92, pointR: 0.92, footL: [0.025, -0.848, 0.05], footR: [-0.025, -0.848, -0.05], toeL: 75, toeR: 75, ...extra
});
/* Quick little steps on the toes: the feet take turns coming off the floor. */
function flutter(pose, p, amt) {
  const f = Math.sin(TAU * 2 * p);
  pose.footL = [pose.footL[0], pose.footL[1] + amt * 0.04 * Math.max(0, f), pose.footL[2]];
  pose.footR = [pose.footR[0], pose.footR[1] + amt * 0.04 * Math.max(0, -f), pose.footR[2]];
}
const arc = (p, a, b, h) => { const u = (p - a) / (b - a); return u > 0 && u < 1 ? h * 4 * u * (1 - u) : 0; };
/* Like track, for one number: keys are [beat, value, ease into this key]. */
function curve(keys) {
  return p => {
    let i = 0;
    while (i < keys.length - 2 && p >= keys[i + 1][0]) i++;
    const [t0, a] = keys[i], [t1, b, e] = keys[i + 1];
    return a + (b - a) * (EASE[e] || EASE.io)(clamp01((p - t0) / (t1 - t0)));
  };
}
/* Swing a STRAIGHT leg up to phi degrees (see leg()). Moving a foot from key to key cuts the corner and
   bends the knee, so kicks and slow lifts go through here. Near the floor it eases back to standing. */
function swing(o, s, phi, az) {
  const k = s > 0 ? 'L' : 'R', t = clamp01(phi / 20), a = [s * 0.045, -0.848, 0], b = leg(s, phi, az);
  o['foot' + k] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  o['point' + k] = clamp01((phi - 8) / 24);
  o['knee' + k] = az > 135 ? [s * 0.3, -1, 0] : az < 45 ? [0, 1, 0.2] : [0, 0.3, 1];
  return o;
}

/* ---- the moves. Each: beats in one go, and pose(beat, girl). ---- */

const plie = track([[0, STAND], [1, PLIE(0.2, { ...arms('second'), head: [0.06, 0, 0] })], [2, STAND]]);

const releve = track([[0, STAND], [1, P({ pointL: 0.92, pointR: 0.92, ...arms('high'), head: [-0.15, 0, 0] })], [2, STAND]]);

const TENDU_REST = P(arms('demi'));
const tendu = track([[0, TENDU_REST],
  [1, P({ footR: leg(-1, 31.5, 90), pointR: 1, plantR: 1, kneeR: [0, 0.3, 1], ...arms('second'), head: [0, -0.06, -0.4] })],
  [2, TENDU_REST]]);

const RETIRE = { footR: [-0.035, -0.5, 0.09], kneeR: [-1, 0, 0.12], pointR: 1, toeR: 80, footL: [0.03, -0.848, 0], pointL: 0.9 };
const passe = track([[0, STAND], [1, P({ ...RETIRE, ...arms('high', 'second'), head: [-0.05, 0.08, 0] })], [2, STAND]]);

const SAUTE_AIR = P({ pointL: 1, pointR: 1, ...arms('demi') });
const sauteBody = track([[0, PLIE(0.16)], [0.2, SAUTE_AIR, 'in'], [0.8, SAUTE_AIR], [1, PLIE(0.16), 'out']]);
const saute = p => { const o = sauteBody(p); o.jump = arc(p, 0.14, 0.86, 0.3); return o; };

const ARA = (phi, lean) => P({
  yaw: 80 * D, pitch: lean * D, spine: [-(lean + 4) * D, 0, 0], head: [-0.1, 0, 0],
  footL: [0.03, -0.848, 0], toeL: 40,
  footR: leg(-1, phi, 180), pointR: 1, kneeR: [-0.3, -1, 0], ...arms('front', 'back')
});
const araBody = track([[0, STAND], [1, ARA(78, 16)], [3, ARA(88, 22)], [4, STAND]]);
const araLeg = curve([[0, 0], [1, 78], [3, 88], [4, 0]]);
const arabesque = p => swing(araBody(p), -1, araLeg(p), 180);

const PIR_PREP = P({
  footL: [0.06, -0.70, 0.09], footR: [-0.06, -0.70, -0.09], kneeL: [1, 0, 0.2], kneeR: [-1, 0, 0.2],
  ...arms('second', 'first')
});
const PIR_TURN = P({ ...RETIRE, toeL: 60, ...arms('first') });
const pirBody = track([[0, STAND], [1, PIR_PREP], [1.3, PIR_TURN, 'out'], [2.55, PIR_TURN], [3, PLIE(0.14, arms('second'))], [4, STAND]]);
const pirouette = p => {
  const o = pirBody(p), u = clamp01((p - 1.12) / 1.6);
  o.yaw = 2 * TAU * (0.35 * smooth(u) + 0.65 * u);      // two whole turns
  return o;
};

const JETE_SPLIT = P({
  footR: leg(-1, 76, 0), kneeR: [-0.2, 1, 0.2], pointR: 1,
  footL: leg(1, 76, 180), kneeL: [0.3, -1, 0], pointL: 1,
  spine: [-0.12, 0, 0], head: [-0.12, 0, 0], ...arms('front', 'back')
});
const JETE_LAND = P({
  footR: [-0.06, -0.70, 0.12], kneeR: [-0.6, 0, 1], toeR: 40,
  footL: leg(1, 46, 180), kneeL: [0.3, -1, 0], pointL: 1, plantL: 1,
  pitch: 0.1, ...arms('front', 'back')
});
const jeteBody = track([[0, STAND], [0.5, TIPTOE(arms('demi'))], [1, PLIE(0.14, arms('first', 'demi'))],
  [1.35, JETE_SPLIT, 'out'], [1.9, JETE_SPLIT], [2.2, JETE_LAND], [3, TIPTOE(arms('second'))], [3.6, TIPTOE(arms('demi'))], [4, STAND]]);
const jete = p => {
  const o = jeteBody(p);
  o.yaw = 90 * D * (smooth(p / 0.6) - smooth((p - 3) / 0.6));
  o.x = -0.7 * smooth(p) + 1.4 * smooth((p - 1.1) / 1.0) - 0.7 * smooth(p - 3);
  o.jump = arc(p, 1.08, 2.2, 0.86);       // a high leap: at the top her head is above where it is standing
  flutter(o, p, Math.sin(Math.PI * clamp01(p)) + Math.sin(Math.PI * clamp01(p - 3)));
  return o;
};

const bourree = p => {
  const ph = TAU * p / 4, o = TIPTOE(arms('demi')), w = 0.09 * Math.sin(TAU * p / 2);
  o.x = 0.6 * Math.sin(ph);
  o.roll = 0.07 * Math.cos(ph);
  o.head = [0, 0.12 * Math.cos(ph), 0.3 * Math.cos(ph)];
  o.handL = [o.handL[0], o.handL[1] + w, o.handL[2]];
  o.handR = [o.handR[0], o.handR[1] - w, o.handR[2]];
  flutter(o, p, 1);
  return o;
};

const BOW_OPEN = P({ footR: leg(-1, 31.5, 90), pointR: 1, plantR: 1, kneeR: [0, 0.3, 1], ...arms('second') });
const CURTSY = P({
  footR: [-0.07, -0.72, 0.05], kneeR: [-1, 0, 0.4], toeR: 60,
  footL: [-0.16, -0.70, -0.24], kneeL: [1, 0, 0.3], pointL: 0.8, plantL: 1,
  yaw: -24 * D, pitch: 0.16, spine: [0.3, 0, 0], head: [0.4, 0, 0], ...arms('demi')
});
const BOW = P({ yaw: -34 * D, pitch: 0.14, spine: [0.7, 0, 0], head: [0.3, 0, 0], ...arms('chest', 'demi') });
const bowGirl = track([[0, STAND], [1, BOW_OPEN], [2, CURTSY], [3, CURTSY], [4, STAND]]);
const bowBoy = track([[0, STAND], [1, BOW_OPEN], [2, BOW], [3, BOW], [4, STAND]]);

/* ---- more moves ---- */

const portDeBras = track([[0, STAND], [1, P({ ...arms('first'), head: [0.1, 0, 0] })],
  [2, P({ ...arms('high'), head: [-0.2, 0, 0], pointL: 0.6, pointR: 0.6 })],
  [3, P({ ...arms('second'), head: [0, 0.08, 0.3], spine: [0, 0.1, 0] })], [4, STAND]]);

/* the toe draws half a circle on the floor: front, side, back */
const rondBody = track([[0, P(arms('demi'))], [1, P(arms('second'))], [3, P(arms('second'))], [4, P(arms('demi'))]]);
const rond = p => {
  const o = rondBody(p), up = smooth(p) - smooth(p - 3), az = 180 * clamp01((p - 1) / 2);
  swing(o, -1, 33 * up, az);
  o.plantR = up; o.yaw = 22 * D * up; o.head = [0, 0, -0.3 * up * Math.cos(az * D)];
  return o;
};

/* kicks: up fast, down with control */
const KICK_REST = P(arms('second'));
const kickSideBody = track([[0, KICK_REST], [1, P({ roll: 0.12, spine: [0, -0.1, 0], ...arms('second', 'high') }), 'out'], [2, KICK_REST]]);
const kickSideLeg = curve([[0, 0], [1, 125, 'out'], [2, 0]]);
const battement = p => swing(kickSideBody(p), -1, kickSideLeg(p), 80);

const kickFrontBody = track([[0, KICK_REST], [1, P({ yaw: 55 * D, pitch: -0.1, head: [-0.08, 0, 0], ...arms('second') }), 'out'], [2, KICK_REST]]);
const kickFrontLeg = curve([[0, 0], [1, 118, 'out'], [2, 0]]);
const battementDevant = p => swing(kickFrontBody(p), -1, kickFrontLeg(p), 0);

/* knee up, then the leg unfolds to the side */
const DEV_RET = P({ footR: [-0.035, -0.5, 0.09], kneeR: [-1, 0, 0.12], pointR: 1, toeR: 80, ...arms('first') });
const DEV_OUT = P({ footR: leg(-1, 105, 72), kneeR: [0, 0.3, 1], pointR: 1, roll: 0.08, head: [0, -0.05, -0.3], ...arms('second') });
const devBody = track([[0, STAND], [1, DEV_RET], [2, DEV_OUT], [3, DEV_OUT], [4, STAND]]);
const developpe = p => {
  const o = devBody(p);
  if (p > 3) swing(o, -1, 105 * (1 - EASE.io(clamp01(p - 3))), 72);
  return o;
};

/* a balance with the back leg bent, turning slowly all the way round */
const ATT = P({
  pointL: 0.9, footL: [0.02, -0.848, 0], toeL: 50,
  footR: [-0.05, -0.14, -0.5], kneeR: [-1, 0.1, -0.35], pointR: 1,
  pitch: 0.14, spine: [-0.22, 0, 0], head: [-0.12, 0, 0], ...arms('second', 'high')
});
const attBody = track([[0, STAND], [1, ATT], [3, ATT], [4, STAND]]);
const attitude = p => {
  const o = attBody(p);
  o.yaw = 50 * D * (smooth(p) - smooth(p - 3)) + TAU * smooth((p - 1) / 2);
  return o;
};

/* an arabesque that tips right over: head down, foot to the sky */
const PEN = P({
  yaw: 85 * D, pitch: 95 * D, spine: [-25 * D, 0, 0], head: [-0.4, 0, 0],
  footL: [0.03, -0.848, 0], toeL: 40, ...arms('front', 'back')
});
const penBody = track([[0, STAND], [1, ARA(78, 16)], [2.2, PEN], [3, PEN], [4, STAND]]);
const penLeg = curve([[0, 0], [1, 78], [2.2, 158], [3, 158], [4, 0]]);
const penche = p => swing(penBody(p), -1, penLeg(p), 180);

/* jump the feet apart, jump them together */
const WIDE = d => P({
  footL: [0.28, -0.848 + d, 0], footR: [-0.28, -0.848 + d, 0], kneeL: [1, 0, 0.15], kneeR: [-1, 0, 0.15], toeL: 70, toeR: 70, ...arms('second')
});
const ECH_IN = P({ pointL: 1, pointR: 1, ...arms('first') });
const ECH_OUT = P({ pointL: 1, pointR: 1, footL: leg(1, 18, 90), footR: leg(-1, 18, 90), ...arms('second') });
const echBody = track([[0, PLIE(0.16, arms('first'))], [0.2, ECH_IN, 'in'], [0.8, ECH_OUT], [1, WIDE(0.14), 'out'],
  [1.2, ECH_OUT, 'in'], [1.8, ECH_IN], [2, PLIE(0.16, arms('first')), 'out']]);
const echappe = p => { const o = echBody(p); o.jump = arc(p, 0.14, 0.86, 0.22) + arc(p, 1.14, 1.86, 0.22); return o; };

/* the cat jump: one knee up, then the other, sideways through the air; there and back */
const CAT_UP = s => [s * 0.07, -0.45, 0.08];
const CAT_ARMS = arms('first', 'second');
const catBody = track([[0, PLIE(0.14, arms('first'))],
  [0.3, P({ footR: CAT_UP(-1), kneeR: [-1, 0, 0.2], pointR: 1, pointL: 1, ...CAT_ARMS }), 'in'],
  [0.55, P({ footR: CAT_UP(-1), kneeR: [-1, 0, 0.2], pointR: 1, footL: CAT_UP(1), kneeL: [1, 0, 0.2], pointL: 1, ...CAT_ARMS })],
  [0.8, P({ footL: CAT_UP(1), kneeL: [1, 0, 0.2], pointL: 1, pointR: 0.7, ...CAT_ARMS })],
  [1, PLIE(0.14, arms('first')), 'out']]);
const pasDeChat = p => {
  const back = p >= 1 && p < 2, u = back ? p - 1 : Math.min(1, p);
  const o = back ? mirror(catBody(u)) : catBody(u);
  o.jump = arc(u, 0.15, 0.88, 0.3);
  o.x = -0.45 * (smooth(p) - smooth(p - 1));
  return o;
};

/* a jump that turns once in the air */
const TOUR_AIR = P({ pointL: 1, pointR: 1, ...arms('first') });
const tourBody = track([[0, STAND], [0.55, PLIE(0.2, arms('second', 'first'))], [0.78, TOUR_AIR, 'in'], [1.4, TOUR_AIR],
  [1.6, PLIE(0.16, arms('second')), 'out'], [2, STAND]]);
const tourEnLair = p => {
  const o = tourBody(p), u = clamp01((p - 0.62) / 0.9);
  o.jump = arc(p, 0.6, 1.52, 0.42);
  o.yaw = TAU * (0.3 * smooth(u) + 0.7 * u);
  return o;
};

/* the whip turn: the leg opens to the side, snaps in to the knee, and round she goes; made to repeat */
const FOU_OPEN = P({
  footL: [0.03, -0.77, 0], kneeL: [1, 0, 0.3], toeL: 55,
  footR: leg(-1, 82, 85), kneeR: [0, 0.3, 1], pointR: 1, ...arms('second')
});
const FOU_TURN = P({ ...RETIRE, toeL: 60, ...arms('first') });
const fouBody = track([[0, FOU_OPEN], [0.45, FOU_TURN, 'in'], [1.55, FOU_TURN], [2, FOU_OPEN]]);
const fouette = p => {
  const o = fouBody(p), u = clamp01((p - 0.3) / 1.5);
  o.yaw = TAU * (0.3 * smooth(u) + 0.7 * u);
  return o;
};

/* a chain of little turns on the toes, across the stage and back */
const chaines = p => {
  const o = TIPTOE(arms('first')), h = p < 2 ? p / 2 : (4 - p) / 2;
  o.yaw = 2 * TAU * (0.5 * smooth(h) + 0.5 * clamp01(h));
  o.x = 0.7 * smooth(h);
  flutter(o, p, 0.6);
  return o;
};

/* gallops to the side: two one way, two back */
const CHA_DOWN = P({
  footL: [0.2, -0.748, 0], footR: [-0.2, -0.748, 0], kneeL: [1, 0, 0.15], kneeR: [-1, 0, 0.15], toeL: 70, toeR: 70, ...arms('second')
});
const CHA_AIR = P({ pointL: 1, pointR: 1, footL: [0.04, -0.848, 0.03], footR: [-0.04, -0.848, -0.03], ...arms('second') });
const chaBeat = track([[0, CHA_DOWN], [0.25, CHA_AIR, 'in'], [0.7, CHA_AIR], [1, CHA_DOWN, 'out']]);
const chasse = p => {
  const u = p >= 4 ? 0 : p % 1, o = chaBeat(u), h = p < 2 ? p / 2 : (4 - p) / 2;
  o.jump = arc(u, 0.15, 0.85, 0.16);
  o.x = -0.7 * smooth(h);
  o.head = [0, 0, -0.4 * Math.sin(Math.PI * p / 2)];
  return o;
};

/* the waltz step: sway to one side, the other foot tucks behind */
const BAL = P({
  x: -0.2, footR: [-0.06, -0.75, 0.03], kneeR: [-1, 0, 0.35], toeR: 60,
  footL: [-0.15, -0.72, -0.2], kneeL: [1, 0, 0.3], pointL: 0.8, plantL: 1,
  roll: -0.1, spine: [0, -0.16, 0], head: [0, -0.2, -0.15], ...arms('first', 'second')
});
const balance = track([[0, STAND], [1, BAL], [2, STAND]]);

/* slide down into the splits, and up again */
const ecartBody = track([[0, STAND], [1, P({ yaw: 80 * D, ...arms('second') })],
  [1.8, P({ yaw: 80 * D, head: [-0.1, 0, 0], ...arms('high') })], [3, P({ yaw: 80 * D, spine: [-0.08, 0, 0], ...arms('high') })], [4, STAND]]);
const ecartLeg = curve([[0, 0], [0.4, 0], [1.8, 90], [3, 90], [3.9, 0], [4, 0]]);
const grandEcart = p => {
  const o = ecartBody(p), phi = ecartLeg(p);
  swing(o, -1, phi, 0); swing(o, 1, phi, 180);
  return o;
};

/* alt: every other repeat is done to the other side. show: the beat used for the move's picture. */
export const MOVES = [
  /* at the barre */
  { id: 'plie',       name: 'Plié',             hint: 'bend',       len: 2, color: '#F7B6CB', show: 1,    fn: plie },
  { id: 'releve',     name: 'Relevé',           hint: 'rise',       len: 2, color: '#FFD479', show: 1,    fn: releve },
  { id: 'tendu',      name: 'Tendu',            hint: 'point',      len: 2, color: '#BDE5AA', show: 1,    fn: tendu, alt: true },
  { id: 'passe',      name: 'Passé',            hint: 'knee',       len: 2, color: '#A9D9F2', show: 1,    fn: passe, alt: true },
  { id: 'portdebras', name: 'Port de bras',     hint: 'arms',       len: 4, color: '#E8C7A6', show: 2,    fn: portDeBras },
  { id: 'rond',       name: 'Rond de jambe',    hint: 'circle',     len: 4, color: '#A5E6C4', show: 2,    fn: rond, alt: true },
  /* kicks and balances */
  { id: 'battement',  name: 'Grand battement',  hint: 'high kick',  len: 2, color: '#FF8FAB', show: 1,    fn: battement, alt: true },
  { id: 'devant',     name: 'Battement devant', hint: 'front kick', len: 2, color: '#FFA94D', show: 1,    fn: battementDevant, alt: true },
  { id: 'developpe',  name: 'Développé',        hint: 'unfold',     len: 4, color: '#D0A6E8', show: 2.5,  fn: developpe, alt: true },
  { id: 'arabesque',  name: 'Arabesque',        hint: 'balance',    len: 4, color: '#CFBBF4', show: 2.5,  fn: arabesque, alt: true },
  { id: 'attitude',   name: 'Attitude',         hint: 'pose',       len: 4, color: '#B39DEB', show: 1,    fn: attitude, alt: true },
  { id: 'penche',     name: 'Penché',           hint: 'tilt',       len: 4, color: '#7FB8E6', show: 2.6,  fn: penche, alt: true },
  /* jumps */
  { id: 'saute',      name: 'Sauté',            hint: 'jump',       len: 1, color: '#FFB58C', show: 0.5,  fn: saute },
  { id: 'echappe',    name: 'Échappé',          hint: 'jump apart', len: 2, color: '#FFE066', show: 0.8,  fn: echappe },
  { id: 'pasdechat',  name: 'Pas de chat',      hint: 'cat jump',   len: 2, color: '#C9D36A', show: 0.55, fn: pasDeChat },
  { id: 'tour',       name: 'Tour en l’air', hint: 'air spin', len: 2, color: '#6FD3E3', show: 0.8,  fn: tourEnLair },
  { id: 'jete',       name: 'Grand jeté',       hint: 'leap',       len: 4, color: '#F4A3A3', show: 1.62, fn: jete, alt: true },
  /* turns */
  { id: 'pirouette',  name: 'Pirouette',        hint: 'spin',       len: 4, color: '#8EDBD0', show: 1.42, fn: pirouette },
  { id: 'fouette',    name: 'Fouetté',          hint: 'whip turn',  len: 2, color: '#57C7A6', show: 0,    fn: fouette },
  { id: 'chaines',    name: 'Chaînés',          hint: 'twirl',      len: 4, color: '#9AD17F', show: 0.3,  fn: chaines },
  /* across the stage */
  { id: 'bourree',    name: 'Bourrée',          hint: 'tiptoe',     len: 4, color: '#DDE480', show: 0.55, fn: bourree },
  { id: 'chasse',     name: 'Chassé',           hint: 'gallop',     len: 4, color: '#E39A7B', show: 0.5,  fn: chasse },
  { id: 'balance',    name: 'Balancé',          hint: 'sway',       len: 2, color: '#E5B8D9', show: 1,    fn: balance, alt: true },
  /* to finish */
  { id: 'ecart',      name: 'Grand écart',      hint: 'splits',     len: 4, color: '#B8BEC9', show: 2.5,  fn: grandEcart, alt: true },
  { id: 'bow',        name: 'Révérence',        hint: 'bow',        len: 4, color: '#A9BDF6', show: 2.5,  fn: (p, girl) => (girl ? bowGirl : bowBoy)(p) }
];
export const MOVE = Object.fromEntries(MOVES.map(m => [m.id, m]));

/* Pose of a move, `beat` beats after it started (it may be past the first go: it repeats). */
export function movePose(move, beat, girl, reps = Infinity) {
  const rep = Math.max(0, Math.min(reps - 1, Math.floor(beat / move.len + 1e-9)));
  const pose = move.fn(Math.min(move.len, beat - rep * move.len), girl);
  return move.alt && rep % 2 ? mirror(pose) : pose;
}
export function idlePose(t) {
  const b = Math.sin(t * 1.7), o = P({});
  o.spine = [0.012 * b, 0, 0];
  o.handL = [0.12 + 0.005 * b, -0.50 + 0.004 * b, 0.11];
  o.handR = [-0.12 - 0.005 * b, -0.50 + 0.004 * b, 0.11];
  return o;
}

/* ------------------------------------------------------------- the figure */

function ik(H, T, l1, l2, pole, mid) {
  const d = T.clone().sub(H), max = (l1 + l2) * 0.999;
  let len = d.length();
  if (len > max) { d.setLength(max); len = max; T.copy(H).add(d); }
  if (len < 0.05) { d.set(0, -0.05, 0); len = 0.05; T.copy(H).add(d); }
  const dir = d.clone().divideScalar(len);
  const a = (l1 * l1 - l2 * l2 + len * len) / (2 * len);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const perp = pole.clone().addScaledVector(dir, -pole.dot(dir));
  if (perp.lengthSq() < 1e-8) perp.set(dir.y, -dir.x, 0);
  perp.normalize();
  mid.copy(H).addScaledVector(dir, a).addScaledVector(perp, h);
}
const qe = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'YXZ'));

function tutuLayer(r0, r1, droop, ruffle, waves, phase, color) {
  const seg = 96, rings = 5, pos = [], idx = [];
  for (let j = 0; j <= rings; j++) {
    const u = j / rings, r = r0 + (r1 - r0) * u;
    for (let i = 0; i <= seg; i++) {
      const a = TAU * i / seg;
      pos.push(Math.cos(a) * r, -droop * u * u + ruffle * u * Math.sin(a * waves + phase), Math.sin(a) * r);
    }
  }
  for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
    const a = j * (seg + 1) + i, b = a + seg + 1;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.85, side: THREE.DoubleSide, transparent: true, opacity: 0.93 }));
  m.castShadow = true;
  return m;
}

class Dancer {
  constructor() {
    this.root = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0xe0b47c, roughness: 0.48 });
    const joint = new THREE.MeshStandardMaterial({ color: 0xb98450, roughness: 0.5 });
    this.shoe = new THREE.MeshStandardMaterial({ color: 0xf5a9c6, roughness: 0.3 });
    this.bodice = new THREE.MeshStandardMaterial({ color: 0xe0b47c, roughness: 0.48 });
    const sph = new THREE.SphereGeometry(1, 28, 18);
    const add = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; this.root.add(m); return m; };
    const bone = (rA, rB, mat = wood) => add(new THREE.CylinderGeometry(rB, rA, 1, 20), mat);
    const ball = (r, mat = joint) => { const m = add(sph, mat); m.scale.setScalar(r); return m; };

    this.pelvis = add(sph, wood); this.pelvis.scale.set(0.128, 0.095, 0.098);
    this.waist = ball(0.07);
    const prof = [[0, 0], [0.08, 0], [0.1, 0.07], [0.148, 0.2], [0.166, 0.285], [0.125, 0.345], [0.05, 0.372], [0, 0.376]];
    this.chest = add(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 32), this.bodice);
    this.neck = bone(0.036, 0.032, joint);
    this.head = add(sph, wood); this.head.scale.set(0.092, 0.118, 0.1);
    this.bun = add(sph, joint); this.bun.scale.setScalar(0.047);

    this.tutu = new THREE.Group();
    this.tutu.add(tutuLayer(0.1, 0.43, 0.035, 0.016, 13, 0, 0xffd9e8));
    const mid = tutuLayer(0.1, 0.40, 0.06, 0.02, 11, 1.3, 0xf9b3cf); mid.position.y = -0.012; this.tutu.add(mid);
    const low = tutuLayer(0.1, 0.36, 0.09, 0.022, 9, 2.6, 0xf48fb5); low.position.y = -0.024; this.tutu.add(low);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.125, 0.07, 28), new THREE.MeshStandardMaterial({ color: 0xf48fb5, roughness: 0.6 }));
    band.scale.z = 0.8; band.position.y = 0.02; band.castShadow = true; this.tutu.add(band);
    this.root.add(this.tutu);

    this.side = [1, -1].map(s => ({
      s, k: s > 0 ? 'L' : 'R',
      hip: ball(0.062), thigh: bone(0.062, 0.046), knee: ball(0.047), shin: bone(0.045, 0.031), ankle: ball(0.036, this.shoe),
      foot: bone(0.036, 0.023, this.shoe), toe: ball(0.023, this.shoe),
      shoulder: ball(0.046), upper: bone(0.04, 0.031), elbow: ball(0.034), fore: bone(0.031, 0.023), wrist: ball(0.025),
      hand: add(sph, wood)
    }));
    for (const L of this.side) L.hand.scale.set(0.03, 0.058, 0.022);
    this.setKind('girl');
  }

  setKind(kind) {
    this.girl = kind !== 'boy';
    this.tutu.visible = this.bun.visible = this.girl;
    this.shoe.color.set(this.girl ? 0xf5a9c6 : 0x4a4f63);
    this.bodice.color.set(this.girl ? 0xf7b9d0 : 0xe0b47c);
    this.shoulderW = this.girl ? 0.185 : 0.208;
    this.chest.scale.set(this.girl ? 1 : 1.12, 1, this.girl ? 0.62 : 0.66);
  }

  update(pose) {
    const yawQ = new THREE.Quaternion().setFromAxisAngle(Y_AXIS, pose.yaw);
    const pelQ = yawQ.clone().multiply(qe(pose.pitch, 0, -pose.roll));
    const chestQ = pelQ.clone().multiply(qe(pose.spine[0], pose.spine[2], -pose.spine[1]));
    const headQ = chestQ.clone().multiply(qe(pose.head[0], pose.head[2], -pose.head[1]));
    const place = (mesh, a, b) => {
      const d = b.clone().sub(a), len = d.length() || 1e-4;
      mesh.position.copy(a).addScaledVector(d, 0.5);
      mesh.quaternion.setFromUnitVectors(Y_AXIS, d.divideScalar(len));
      mesh.scale.y = len;
    };

    /* legs: solve, then rest a "planted" toe on the floor the standing foot defines */
    const legs = this.side.map(L => ({
      L, s: L.s,
      H: V(L.s * 0.085, -0.02, 0).applyQuaternion(pelQ),
      target: V(...pose['foot' + L.k]).applyQuaternion(yawQ),
      pole: V(...pose['knee' + L.k]).applyQuaternion(yawQ),
      point: pose['point' + L.k], toe: pose['toe' + L.k] * D, plant: pose['plant' + L.k]
    }));
    const solve = g => {
      g.A = g.target.clone(); g.K = V();
      ik(g.H, g.A, THIGH, SHIN, g.pole, g.K);
      const shin = g.A.clone().sub(g.K).normalize().multiplyScalar(0.18);
      const flat = V(g.s * Math.sin(g.toe), 0, Math.cos(g.toe)).applyQuaternion(yawQ).multiplyScalar(0.17);
      flat.y -= 0.055;
      g.F = flat.lerp(shin, g.point).setLength(0.18);
      g.T = g.A.clone().add(g.F);
      g.low = Math.min(g.T.y - 0.023, g.A.y - 0.075);
    };
    legs.forEach(solve);
    for (let it = 0; it < 3; it++) for (const [a, b] of [[legs[0], legs[1]], [legs[1], legs[0]]]) {
      if (a.plant > 0.001) { a.target.y += a.plant * (b.low - a.low); solve(a); }
    }
    this.root.position.set(pose.x, -Math.min(legs[0].low, legs[1].low) + pose.jump, pose.z);
    for (const g of legs) {
      const L = g.L;
      L.hip.position.copy(g.H); L.knee.position.copy(g.K); L.ankle.position.copy(g.A); L.toe.position.copy(g.T);
      place(L.thigh, g.H, g.K); place(L.shin, g.K, g.A); place(L.foot, g.A, g.T);
    }

    /* body */
    this.pelvis.quaternion.copy(pelQ);
    this.pelvis.position.copy(V(0, -0.012, 0).applyQuaternion(pelQ));
    this.tutu.quaternion.copy(pelQ);
    this.tutu.position.copy(V(0, 0.035, 0).applyQuaternion(pelQ));
    const waist = V(0, 0.09, 0).applyQuaternion(pelQ);
    this.waist.position.copy(waist);
    this.chest.position.copy(waist); this.chest.quaternion.copy(chestQ);
    const neck = waist.clone().add(V(0, 0.365, 0).applyQuaternion(chestQ));
    const headC = neck.clone().add(V(0, 0.155, 0.012).applyQuaternion(headQ));
    place(this.neck, neck, headC);
    this.head.position.copy(headC); this.head.quaternion.copy(headQ);
    this.bun.position.copy(headC).add(V(0, 0.075, -0.095).applyQuaternion(headQ));

    /* arms */
    for (const L of this.side) {
      const S = waist.clone().add(V(L.s * this.shoulderW, 0.315, 0).applyQuaternion(chestQ));
      const h = pose['hand' + L.k];
      const W = waist.clone().add(V(h[0], 0.33 + h[1], h[2]).applyQuaternion(chestQ));
      const E = V();
      ik(S, W, UARM, FARM, V(...pose['elbow' + L.k]).applyQuaternion(chestQ), E);
      L.shoulder.position.copy(S); L.elbow.position.copy(E); L.wrist.position.copy(W);
      place(L.upper, S, E); place(L.fore, E, W);
      const dir = W.clone().sub(E).normalize();
      L.hand.position.copy(W).addScaledVector(dir, 0.055);
      L.hand.quaternion.setFromUnitVectors(Y_AXIS, dir);
    }
  }
}

/* -------------------------------------------------------------- the stage */

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

function floorTexture() {
  return canvasTexture(1024, 1024, (g, w, h) => {
    const r = rng(7);
    g.fillStyle = '#b98a5a'; g.fillRect(0, 0, w, h);
    const pw = 64;
    for (let x = 0; x < w; x += pw) {
      let y = -r() * 300;
      while (y < h) {
        const len = 260 + r() * 260, l = 44 + r() * 9;
        g.fillStyle = `hsl(${27 + r() * 5}, ${38 + r() * 8}%, ${l}%)`;
        g.fillRect(x + 1, y + 1, pw - 2, len - 2);
        g.strokeStyle = 'rgba(70,40,20,.10)';
        for (let i = 0; i < 4; i++) { const gx = x + 6 + r() * (pw - 12); g.beginPath(); g.moveTo(gx, y + 4); g.lineTo(gx + (r() - 0.5) * 6, y + len - 4); g.stroke(); }
        y += len;
      }
    }
  });
}
function backdropTexture() {
  return canvasTexture(1024, 512, (g, w, h) => {
    const r = rng(11), sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#141038'); sky.addColorStop(0.55, '#3a2468'); sky.addColorStop(1, '#8a5a9c');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const moon = g.createRadialGradient(760, 120, 10, 760, 120, 150);
    moon.addColorStop(0, 'rgba(255,244,214,.95)'); moon.addColorStop(0.22, 'rgba(255,240,205,.9)');
    moon.addColorStop(0.25, 'rgba(255,236,200,.22)'); moon.addColorStop(1, 'rgba(255,236,200,0)');
    g.fillStyle = moon; g.fillRect(560, 0, 400, 320);
    for (let i = 0; i < 150; i++) {
      g.fillStyle = `rgba(255,255,255,${0.25 + r() * 0.6})`;
      g.beginPath(); g.arc(r() * w, r() * h * 0.9, 0.8 + r() * 2.2, 0, TAU); g.fill();
    }
    g.fillStyle = '#e9e4f5'; g.beginPath(); g.moveTo(0, h);            // snowy hills
    for (let x = 0; x <= w; x += 16) g.lineTo(x, h - 42 - 18 * Math.sin(x / 130) - 10 * Math.sin(x / 47));
    g.lineTo(w, h); g.fill();
    for (let i = 0; i < 13; i++) {                                     // pine trees
      const x = 30 + i * 80 + (r() - 0.5) * 40, base = h - 36 - r() * 14, s = 0.6 + r() * 0.9;
      for (let k = 0; k < 4; k++) {
        const ty = base - (k * 34 + 60) * s, half = (62 - k * 13) * s;
        g.fillStyle = k % 2 ? '#1d4a4e' : '#173d44';
        g.beginPath(); g.moveTo(x, ty); g.lineTo(x - half, ty + 62 * s); g.lineTo(x + half, ty + 62 * s); g.fill();
        g.fillStyle = 'rgba(255,255,255,.75)';
        g.beginPath(); g.moveTo(x, ty); g.lineTo(x - half * 0.36, ty + 20 * s); g.lineTo(x + half * 0.36, ty + 20 * s); g.fill();
      }
    }
  });
}

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    this.thumbCam = new THREE.PerspectiveCamera(22, 1, 0.1, 60);
    this.thumbCam.position.set(0, 1.02, 6.6); this.thumbCam.lookAt(0, 1.02, 0);

    this.set = new THREE.Group();
    const ft = floorTexture(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(3, 2);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.62 }));
    floor.rotation.x = -Math.PI / 2; floor.position.z = 0.6; floor.receiveShadow = true;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), new THREE.MeshBasicMaterial({ map: backdropTexture() }));
    back.position.set(0, 2.72, -3.4);
    this.set.add(floor, back);
    this.scene.add(this.set);

    this.scene.add(new THREE.HemisphereLight(0xfff0dc, 0x4a3458, 1.15));
    const spot = this.spot = new THREE.SpotLight(0xfff3d6, 150, 0, 0.33, 0.55, 2);
    spot.position.set(1.2, 6.5, 4.2); spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024); spot.shadow.camera.near = 3; spot.shadow.camera.far = 14; spot.shadow.bias = -0.0006;
    this.scene.add(spot, spot.target);
    const rim = new THREE.DirectionalLight(0xc9b6ff, 0.9); rim.position.set(-3, 3, -3);
    this.scene.add(rim);

    this.dancer = new Dancer();
    this.scene.add(this.dancer.root);
    this.resize();
  }
  setDancer(kind) { this.dancer.setKind(kind); }
  resize() {
    const w = this.canvas.clientWidth || 2, h = this.canvas.clientHeight || 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    const aspect = w / h, d = Math.max(4.9, 6.8 / aspect);
    this.camera.aspect = aspect;
    this.camera.position.set(0, 1.35, d); this.camera.lookAt(0, 1.1, 0);
    this.camera.updateProjectionMatrix();
  }
  render(pose) {
    this.dancer.update(pose);
    this.spot.target.position.set(pose.x * 0.7, 0.9, 0);
    this.renderer.render(this.scene, this.camera);
  }
  /* A small picture of the dancer in a pose, on a clear background. */
  thumb(pose, size = 132) {
    const r = this.renderer, was = r.getSize(new THREE.Vector2()), pr = r.getPixelRatio();
    this.dancer.update({ ...pose, x: 0, z: 0, jump: Math.min(pose.jump, 0.12) });
    this.set.visible = false;
    r.setPixelRatio(1); r.setSize(size, size, false);
    r.render(this.scene, this.thumbCam);
    const url = this.canvas.toDataURL('image/png');
    this.set.visible = true;
    r.setPixelRatio(pr); r.setSize(was.x, was.y, false);
    return url;
  }
}
