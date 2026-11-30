// Virtual Tambourine: its picture, its sound and its ten rhythms.
// The page's frame is index.html; everything the four small percussion instruments share (reading and drawing a
// rhythm, playing it in time, the buttons and settings) is orchestra-percussion.js. How a rhythm is written is
// explained at the top of that file.
(function () {
  'use strict';
  const INK = '#7a2364', SOFT = '#f3c9e6';

  // ---------- the rhythms: five in 4/4, five in 6/8, easy first ----------
  // sh = shake roll   th = thumb roll   kn = on the knee   fi = with the fist   (nothing: a tap with the fingertips)
  const RHYTHMS = [
    { meter: '4/4', name: 'Tap the beat', notes: 'q q e e q',
      tip: 'Tap the head with your fingertips. The jingles answer every tap.' },
    { meter: '4/4', name: 'Backbeat', notes: 'rq q/> rq q/>',
      tip: 'Rest on beats 1 and 3, strike on beats 2 and 4. Count the rests as carefully as the notes.' },
    { meter: '4/4', name: 'Shake and strike', notes: 'h/sh,cresc q/> rq',
      tip: 'A shake roll: turn the wrist quickly back and forth so the jingles never stop ringing. Finish it with a strike.' },
    { meter: '4/4', name: 'Thumb roll', notes: 'q/th e e q/th q/>',
      tip: 'A thumb roll: push the thumb round the edge of the head. It skips along the skin and the jingles buzz.' },
    { meter: '4/4', name: 'Knee and fist', notes: 's/kn s/fi s/kn s/fi e/kn e/fi s/kn s/fi s/kn s/fi q/fi,>',
      tip: 'For fast, loud notes the tambourine bounces between the knee (K) and the fist (F).' },
    { meter: '6/8', name: 'Long, long-short', notes: 'q. q e',
      tip: 'One long note fills the first big beat. The second big beat skips: long, short.' },
    { meter: '6/8', name: 'Skipping', notes: 'q/> e q/> e',
      tip: 'Long, short, long, short, leaning on the two big beats: the skipping rhythm of 6/8.' },
    { meter: '6/8', name: 'Tarantella', notes: 'e/> e e q/> e',
      tip: 'A whirling Italian dance. Three even eighth notes, then long, short. Lean on the two big beats.' },
    { meter: '6/8', name: 'Shake and stop', notes: 'q./sh,cresc e/> rq',
      tip: 'The shake roll grows for one whole big beat. One strike stops it, and the rest stays silent.' },
    { meter: '6/8', name: 'Carnival', notes: 'e/th e e s/kn s/fi s/kn s/fi e/fi,>',
      tip: 'A short thumb roll, two taps, then knee and fist race to the last note.' },
  ];

  // What one written note turns into. A strike is one stroke; a roll is one long stroke `len` seconds long.
  function strokes(e, dur, amp) {
    if (e.mods.has('sh')) return [{ at: 0, type: 'shake', len: dur, amp, cresc: e.mods.has('cresc') }];
    if (e.mods.has('th')) return [{ at: 0, type: 'thumb', len: dur * 0.94, amp, cresc: e.mods.has('cresc') }];
    return [{ at: 0, type: e.mods.has('kn') ? 'knee' : e.mods.has('fi') ? 'fist' : 'tap', amp }];
  }
  const tech = e => e.mods.has('sh') ? 'Shake roll' : e.mods.has('th') ? 'Thumb roll' : e.mods.has('kn') ? 'Knee' : e.mods.has('fi') ? 'Fist' : '';

  // ---------- the sound ----------
  // Each jingle is a pair of small brass discs: struck, they clatter with a spray of very high tones that are not in
  // tune with each other, a moment after the hit and again as they bounce. Under them, the short thump of the head.
  function voice(lib) {
    const clink = (d, at, amp, tones, long) => {
      for (let m = 0; m < tones; m++) lib.sine(d, 3000 * Math.pow(4.6, lib.rand()), amp * (0.4 + 0.6 * lib.rand()), 0.012 + long * lib.rand() * lib.rand(), { at });
    };
    const jingles = (() => {
      const d = lib.data(0.8);
      for (let j = 0; j < 12; j++) {     // a dozen pairs of jingles
        const at = 0.002 + lib.rand() * 0.022, amp = 0.5 + lib.rand() * 0.5;
        clink(d, at, amp, 6, 0.24);
        clink(d, at + 0.03 + lib.rand() * 0.06, amp * 0.4, 3, 0.14);
      }
      lib.level(d, 1);
      lib.mix(d, lib.layer(0.25, c => lib.noise(c, 1, 0.03, { f: 8500, q: 0.7 })), 0.3);
      return lib.buffer(d, 0.9);
    })();
    const thump = (() => {               // the head: a low note that drops as it dies
      const d = lib.data(0.35);
      let ph = 0;
      for (let i = 0; i < d.length; i++) {
        const t = i / lib.sr;
        ph += 2 * Math.PI * (185 + 85 * Math.exp(-t / 0.025)) / lib.sr;
        d[i] = Math.sin(ph) * Math.exp(-t / 0.045) * Math.min(1, t / 0.001);
      }
      lib.mix(d, lib.layer(0.1, c => lib.noise(c, 1, 0.012, { f: 420, q: 0.8 })), 0.5);
      return lib.buffer(d, 0.9);
    })();
    const shimmer = (() => {             // jingles that never settle: this goes round and round under a roll
      const L = 1.2, long = lib.data(L + 0.3), d = lib.data(L);
      for (let g = 0; g < 220; g++) clink(long, lib.rand() * L, 0.3 + 0.7 * lib.rand(), 4, 0.05);
      for (let i = 0; i < long.length; i++) d[i % d.length] += long[i];   // what runs past the end comes back in at the start
      return lib.buffer(d, 0.9, true);
    })();
    const curve = (len, fn) => {         // how loud a roll is, moment by moment
      const n = Math.max(12, Math.round(len * 240)), c = new Float32Array(n);
      for (let i = 0; i < n; i++) { const t = i / (n - 1) * len; c[i] = Math.min(1, t / 0.02) * Math.min(1, (len - t) / 0.05) * fn(t); }
      c[n - 1] = 0;
      return c;
    };
    return {
      stroke(s, t) {
        const a = s.amp;
        if (s.type === 'shake') {        // the wrist goes back and forth eleven times a second: the jingles surge with each turn
          lib.swell(shimmer, t, s.len, curve(s.len, x => a * 1.7 * (s.cresc ? 0.28 + 0.72 * x / s.len : 0.8) * (0.42 + 0.58 * Math.pow(Math.abs(Math.sin(Math.PI * 11 * x)), 1.3))));
        } else if (s.type === 'thumb') { // the thumb skips along the skin: a finer, faster, more even buzz
          lib.swell(shimmer, t, s.len, curve(s.len, x => a * 1.0 * (s.cresc ? 0.4 + 0.6 * x / s.len : 1) * (0.78 + 0.22 * Math.sin(2 * Math.PI * 26 * x))), { rate: 1.2 });
          lib.fire(thump, t, { gain: 0.1 * a });
        } else if (s.type === 'fist') { lib.fire(jingles, t, { gain: a }); lib.fire(thump, t, { gain: 0.5 * a }); }
        else if (s.type === 'knee') { lib.fire(jingles, t, { gain: 0.7 * a, rate: 0.9 }); lib.fire(thump, t, { gain: 0.55 * a, rate: 0.85 }); }
        else { lib.fire(jingles, t, { gain: 0.78 * a, rate: 1.03 }); lib.fire(thump, t, { gain: 0.2 * a, rate: 1.15 }); }
      },
    };
  }

  // ---------- the picture ----------
  // A double-row tambourine like the ones orchestras use: a 10-inch wooden shell 2½ inches deep, a calfskin head
  // pulled over its edge and tacked, the tacks hidden under a black cloth band, and ten slots, each with two pairs of
  // brass jingles on one pin. It is drawn by projecting those real shapes, seen from the front and 28° above:
  // x to the right, y toward you, z up, the head at z = 0. drawing() makes the markup; art() puts it on the page and
  // moves it. The Orchestra Pit's seat and icon.svg are made from the same drawing by _tools/seat.mjs.
  const LEAD = 45;                       // ms: the picture is told about a stroke this long before it sounds
  const CX = 150, CY = 150, R = 118;     // the middle of the head, and its radius
  const EL = 28 * Math.PI / 180, SE = Math.sin(EL), CE = Math.cos(EL);
  const RX = R, RY = R * SE;             // the head as you see it
  const D = 0.5 * R, DEEP = D * CE;      // the shell's depth, and that depth as you see it
  const JR = 0.17 * R, JRY = JR * SE;    // a jingle's radius (about 1¾ inches across), and how tall it looks
  const WALL = 0.05 * R;                 // the shell's thickness (¼ inch)
  const ZLIP = -0.055 * D, ZBAND = -0.21 * D;          // the skin turned down over the edge, then the cloth band
  const ZT = -0.27 * D, ZB = -0.95 * D;                // a slot's top and bottom
  const ZJ = [-0.43 * D, -0.75 * D], GAP = 0.09 * D;   // each pair's upper jingle; its lower jingle sits GAP under it
  const SLOTS = [0, 180, 36, 144, 72, 108];            // the slots you can see, back to front (ten in all, 36° apart)
  const HALF = Math.asin((JR + 2) / R) * 180 / Math.PI;   // half a slot's width, as an angle round the shell
  const rad = a => a * Math.PI / 180, f = v => Math.round(v * 10) / 10;
  const P = (x, y, z) => [CX + x, CY + y * SE - z * CE];
  const W = (a, z, r = R) => P(r * Math.cos(rad(a)), r * Math.sin(rad(a)), z);   // a point on the shell, a° round from the right
  let STEP = 3;                          // degrees between the points of a curve (drawing() sets it)
  const arc = (z, a0, a1, r = R) => {
    const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / STEP)), out = [];
    for (let i = 0; i <= n; i++) out.push(W(a0 + (a1 - a0) * i / n, z, r));
    return out;
  };
  const line = pts => 'M' + pts.map(p => f(p[0]) + ',' + f(p[1])).join('L');
  const ring = (z0, z1, a0 = 0, a1 = 180, r0 = R, r1 = R) => line([...arc(z0, a0, a1, r0), ...arc(z1, a1, a0, r1)]) + 'Z';
  const rng = seed => () => {            // the same "random" mottling every time
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  // o.id: what the ids start with (two copies on one page must differ); o.lite: the small copy for the Pit and the
  // icon, without the knee, the hand, the cloth's weave, the wood's grain and the floor's shadow
  function drawing(o) {
    const id = o.id, lite = !!o.lite, u = s => `url(#${id}${s})`, rand = rng(11);
    STEP = lite ? 6 : 3;
    const stops = list => list.map(([at, c, op]) => `<stop offset="${at}" stop-color="${c}"${op == null ? '' : ` stop-opacity="${op}"`}/>`).join('');
    const across = (name, list) => `<linearGradient id="${id}${name}" gradientUnits="userSpaceOnUse" x1="${CX - R}" x2="${CX + R}" y1="0" y2="0">${stops(list)}</linearGradient>`;
    const down = (name, list) => `<linearGradient id="${id}${name}" x1="0" y1="0" x2="0" y2="1">${stops(list)}</linearGradient>`;
    const round = (name, a, list) => `<radialGradient id="${id}${name}" ${a}>${stops(list)}</radialGradient>`;

    // ----- the jingles: each drawn round (0,0), the spot where the pin passes through it -----
    const lift = 0.1 * JR * CE;          // the dome in the middle stands this far above the rim
    const jTop = `<ellipse rx="${f(JR)}" ry="${f(JRY)}" fill="${u('JTop')}" stroke="#4a3410" stroke-width=".7"/>`
      + `<ellipse rx="${f(JR * 0.74)}" ry="${f(JRY * 0.74)}" fill="none" stroke="#6e4f17" stroke-opacity=".45" stroke-width=".6"/>`
      + `<path d="M${f(-JR * 0.55)},0A${f(JR * 0.55)},${f(JRY * 0.55)} 0 0 1 ${f(JR * 0.55)},0" fill="none" stroke="#fff6d0" stroke-opacity=".5" stroke-width="1.3"/>`
      + `<path d="M${f(-JR * 0.9)},0A${f(JR * 0.9)},${f(JRY * 0.9)} 0 0 0 ${f(JR * 0.9)},0" fill="none" stroke="#fff3c2" stroke-opacity=".7" stroke-width=".9"/>`;
    const jDome = `<ellipse cy="${f(-lift * 0.5)}" rx="${f(JR * 0.38)}" ry="${f(JRY * 0.38 + lift * 0.5)}" fill="${u('JDome')}" stroke="#5a3f12" stroke-width=".5"/>`
      + `<ellipse cy="${f(-lift)}" rx="1.3" ry=".8" fill="#2a1d08"/><circle cy="${f(-lift - 0.6)}" r=".9" fill="#e8ecef" stroke="#5d646b" stroke-width=".35"/>`;
    const jLow = `<ellipse rx="${f(JR)}" ry="${f(JRY)}" fill="${u('JLow')}" stroke="#3e2c0c" stroke-width=".7"/>`;
    // one jingle, k = the slot, p = the pair (0 the upper), d = +1 the upper jingle of the pair, -1 the lower.
    // `half` clips it to the half that sticks out of the shell; the dome goes outside that clip unless `domeIn`.
    const disc = (k, p, d, half, domeIn) => {
      const a = SLOTS[k], [x, y] = W(a, ZJ[p] - (d < 0 ? GAP : 0), R - WALL / 2);
      const body = `<use href="#${id}${d > 0 ? 'JT' : 'JL'}"/>`, dome = d > 0 ? `<use href="#${id}JD"/>` : '';
      const inner = half ? `<g clip-path="${u('Half' + k)}">${body}${domeIn ? dome : ''}</g>${domeIn ? '' : dome}` : body + dome;
      return `<g transform="translate(${f(x)} ${f(y)})"><g class="jd" data-k="${k}" data-p="${p}" data-d="${d}">${inner}</g></g>`;
    };
    const pair = (k, p, half, domeIn) => disc(k, p, -1, half, domeIn) + disc(k, p, 1, half, domeIn);

    // ----- the clips -----
    const body = ring(0, -D);
    const hole = a => ring(ZT, ZB, a - HALF, a + HALF);
    const halfPlane = a => {             // the side of the pin's line (along the shell) that is outside the shell
      let t = [-Math.sin(rad(a)), Math.cos(rad(a)) * SE], m = [Math.cos(rad(a)) * SE, Math.sin(rad(a))];
      const n = v => { const l = Math.hypot(v[0], v[1]); return [v[0] / l * 40, v[1] / l * 40]; };
      t = n(t); m = n(m);
      return line([t, [t[0] + m[0], t[1] + m[1]], [m[0] - t[0], m[1] - t[1]], [-t[0], -t[1]]]) + 'Z';
    };
    const FR = R - 3.2;                  // the flat of the head, inside the rounded edge the skin is pulled over

    let defs = across('Wood', [[0, '#7a4e1c'], [0.06, '#a8742f'], [0.2, '#d6a257'], [0.34, '#ecc07c'], [0.42, '#f3cf90'], [0.55, '#e2b46a'], [0.75, '#c78f45'], [0.92, '#9c6527'], [1, '#6f4416']])
      + across('Lip', [[0, '#a98b58'], [0.2, '#d8c294'], [0.4, '#f1e4c8'], [0.6, '#e6d4ad'], [0.85, '#c8ad7c'], [1, '#9d7f4e']])
      + across('Band', [[0, '#040404'], [0.22, '#1b1b1e'], [0.37, '#38383e'], [0.5, '#1d1d20'], [0.8, '#0d0d0e'], [1, '#030303']])
      + down('Edge', [[0, '#f8efdb'], [1, '#e2cfa7']])
      + round('Skin', 'cx=".46" cy=".42" r=".58"', [[0, '#f6ecd4'], [0.5, '#eedfbe'], [0.78, '#e5cfa5'], [0.93, '#d8bd8e'], [1, '#c9aa78']])
      + round('Sheen', 'cx=".5" cy=".5" r=".5"', [[0, '#ffffff', 0.42], [1, '#ffffff', 0]])
      + round('Dark', 'cx=".5" cy=".5" r=".5"', [[0, '#b8996a', 0.36], [0.6, '#b8996a', 0.15], [1, '#b8996a', 0]])
      + round('Light', 'cx=".5" cy=".5" r=".5"', [[0, '#fffaf0', 0.55], [1, '#fffaf0', 0]])
      + down('Slot', [[0, '#170d05'], [0.6, '#2c1b0d'], [1, '#432f19']])
      + down('Shade', [[0, '#120902', 0.74], [1, '#120902', 0.44]])
      + round('JTop', 'cx=".42" cy=".38" r=".62" fx=".38" fy=".3"', [[0, '#fff4d2'], [0.15, '#efd28c'], [0.45, '#c99f4c'], [0.75, '#94702e'], [1, '#5f461a']])
      + round('JDome', 'cx=".38" cy=".32" r=".7"', [[0, '#fffbe8'], [0.3, '#f4d888'], [0.7, '#b98a30'], [1, '#7d5a1a']])
      + down('JLow', [[0, '#3f2c0b'], [0.5, '#7d5c1c'], [0.82, '#d9b65e'], [0.93, '#f5df9a'], [1, '#6f5216']])
      + `<g id="${id}JT">${jTop}</g><g id="${id}JL">${jLow}</g><g id="${id}JD">${jDome}</g>`
      + `<clipPath id="${id}Body"><path d="${body}"/></clipPath>`
      + `<clipPath id="${id}Face"><ellipse cx="${CX}" cy="${CY}" rx="${f(FR)}" ry="${f(FR * SE)}"/></clipPath>`;
    SLOTS.forEach((a, k) => {
      defs += `<clipPath id="${id}Half${k}"><path d="${halfPlane(a)}"/></clipPath>`;
      if (a % 180) defs += `<clipPath id="${id}Hole${k}"><path d="${hole(a)}"/></clipPath>`;
    });
    if (!lite) defs += round('Floor', 'cx=".5" cy=".5" r=".5"', [[0, '#2b1a2a', 0.26], [0.6, '#2b1a2a', 0.1], [1, '#2b1a2a', 0]]);

    // ----- the shell: wood, the slots cut through it, the cloth band, the skin turned down over the top -----
    let shell = `<path d="${body}" fill="${u('Wood')}" stroke="#5e3c14" stroke-width="1" stroke-linejoin="round"/>`;
    if (!lite) {                         // the grain runs round the shell
      let grain = '';
      for (let i = 0; i < 22; i++) {
        const z = -(0.2 + 0.78 * rand()) * D, a0 = rand() * 160, a1 = Math.min(180, a0 + 25 + rand() * 85), dark = rand() < 0.6;
        grain += `<path d="${line(arc(z, a0, a1))}" stroke="${dark ? '#94642a' : '#f7dfae'}" stroke-opacity="${f(0.05 + rand() * 0.1)}" stroke-width="${f(0.4 + rand() * 0.6)}"/>`;
      }
      shell += `<g clip-path="${u('Body')}" fill="none">${grain}</g>`;
    }
    // darker toward the bottom edge, and in the band's shadow: strokes that follow the shell round
    let dusk = '';
    // (each stroke twice as wide as the step between them, so every spot is under two and no stripes show)
    const DUSK = lite ? 8 : 20, step = 0.5 * D / DUSK;
    for (let i = 1; i <= DUSK; i++) dusk += `<path d="${line(arc(-0.5 * D - i * step, 0, 180))}" stroke-opacity="${(0.1 * Math.pow(i / DUSK, 1.6) * 20 / DUSK).toFixed(3)}"/>`;
    shell += `<g clip-path="${u('Body')}" fill="none" stroke="#3c2205" stroke-width="${f(2 * step * CE)}">${dusk}</g>`
      + `<path d="${line(arc(-D + 1.3, 4, 176))}" fill="none" stroke="#f6dcaa" stroke-opacity=".35" stroke-width=".8"/>`
      + `<g fill="none" stroke="#2a1600"><path d="${line(arc(ZBAND - 0.8, 0, 180))}" stroke-opacity=".3" stroke-width="1.6"/>`
      + `<path d="${line(arc(ZBAND - 2.4, 0, 180))}" stroke-opacity=".13" stroke-width="2.4"/></g>`;
    SLOTS.forEach((a, k) => {
      if (!(a % 180)) return;            // the two at the sides are seen edge on: no opening to see into
      const s0 = a - HALF, s1 = a + HALF, side = a < 90 ? s0 : s1;
      shell += `<g clip-path="${u('Hole' + k)}">`
        + `<path d="${hole(a)}" fill="${u('Slot')}"/>`
        + pair(k, 1) + pair(k, 0)      // the halves inside the shell, in its shadow
        + `<path d="${hole(a)}" fill="${u('Shade')}"/>`
        + `<path d="${ring(ZB, ZB, s0, s1, R, R - WALL)}" fill="#e3bd7a" stroke="#8a5f28" stroke-width=".4"/>`   // the sill: the wood's cut edge
        + `<path d="${line([W(side, ZT), W(side, ZT, R - WALL), W(side, ZB, R - WALL), W(side, ZB)])}Z" fill="#c8954f"/>`
        + `<path d="${line([W(a, ZT, R - WALL / 2), W(a, ZB, R - WALL / 2)])}" stroke="#4b5258" stroke-width="1.7"/>`
        + `<path d="${line([W(a, ZT, R - WALL / 2), W(a, ZB, R - WALL / 2)])}" stroke="#dfe4e8" stroke-width=".7"/>`
        + `</g>`;
    });
    shell += `<path d="${ring(ZLIP, ZBAND)}" fill="${u('Band')}"/>`;
    if (!lite) {                         // the weave of the cloth
      const ribs = [];
      for (let a = 1.25; a < 180; a += 2.5) ribs.push(line([W(a, ZLIP), W(a, ZBAND)]));
      shell += `<path d="${ribs.join('')}" stroke="#000" stroke-opacity=".45" stroke-width=".5"/>`;
    }
    shell += `<path d="${line(arc(ZLIP, 0, 180))}" fill="none" stroke="#56565c" stroke-opacity=".7" stroke-width=".6"/>`
      + `<path d="${line(arc(ZBAND, 0, 180))}" fill="none" stroke="#3a3a3f" stroke-width=".7"/>`
      + `<path d="${ring(0, ZLIP)}" fill="${u('Lip')}"/>`;

    // ----- the head: calfskin, never quite even in colour -----
    let mottle = '';
    for (let i = 0; i < (lite ? 12 : 46); i++) {
      const r = Math.sqrt(rand()) * 0.86 * FR, t = rand() * 2 * Math.PI, [x, y] = P(r * Math.cos(t), r * Math.sin(t), 0);
      const s = (0.05 + rand() * 0.14) * R, rx = s * (0.8 + rand() * 0.6), ry = s * SE * (0.75 + rand() * 0.5);
      mottle += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f(rand() * 40 - 20)} ${f(x)} ${f(y)})" fill="${u(rand() < 0.62 ? 'Dark' : 'Light')}" opacity="${f(0.3 + rand() * 0.6)}"/>`;
    }
    if (!lite) for (let i = 0; i < 30; i++) {   // and a few tiny marks in it
      const r = Math.sqrt(rand()) * 0.95 * FR, t = rand() * 2 * Math.PI, [x, y] = P(r * Math.cos(t), r * Math.sin(t), 0), s = 0.3 + rand() * 0.6;
      mottle += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(s)}" ry="${f(s * 0.6)}" fill="#7d6038" opacity="${f(0.08 + rand() * 0.14)}"/>`;
    }
    const head = `<ellipse cx="${CX}" cy="${CY}" rx="${f(R)}" ry="${f(RY)}" fill="${u('Edge')}" stroke="#a88a59" stroke-width=".8"/>`
      + `<ellipse cx="${CX}" cy="${CY}" rx="${f(FR)}" ry="${f(FR * SE)}" fill="${u('Skin')}"/>`
      + `<g clip-path="${u('Face')}" style="pointer-events:none">${mottle}`
      + `<ellipse cx="${f(CX - 0.26 * R)}" cy="${f(CY - 0.22 * RY)}" rx="${f(0.56 * R)}" ry="${f(0.5 * RY)}" fill="${u('Sheen')}"/></g>`
      + `<ellipse cx="${CX}" cy="${CY}" rx="${f(FR)}" ry="${f(FR * SE)}" fill="none" stroke="#a98c5c" stroke-opacity=".55" stroke-width=".7"/>`;

    // ----- the halves of the jingles that stick out of the shell, back to front -----
    let out = '';
    SLOTS.forEach((a, k) => { out += pair(k, 1, true, !(a % 180)) + pair(k, 0, true, !(a % 180)); });

    let s = `<defs>${defs}</defs>`;
    if (!lite) s += `<ellipse cx="${CX}" cy="${f(CY + RY + DEEP + 6)}" rx="${f(R + 14)}" ry="14" fill="${u('Floor')}"/>`
      // the knee, for knee-and-fist playing: it shows only while it is used
      + `<g class="knee" opacity="0" style="transition:opacity 120ms ease;pointer-events:none">
        <path d="M84,344 C84,300 112,276 150,276 C188,276 216,300 216,344 Z" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/>
        <text x="150" y="322" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="${INK}">knee</text>
      </g>`;
    s += `<g class="tam"${lite ? '' : ` style="transform-origin:${CX}px ${CY + 28}px"`}>`
      + `<g data-pad="shake">${shell}</g><g data-pad="tap">${head}</g><g data-pad="shake">${out}</g>`;
    if (!lite) s += `<g style="pointer-events:none">
        <ellipse class="touch" cx="0" cy="0" rx="20" ry="10" fill="${SOFT}" stroke="${INK}" stroke-width="2" opacity="0"/>
        <ellipse class="rip" cx="0" cy="0" rx="26" ry="13" fill="none" stroke="#a8368a" stroke-width="3" opacity="0"/>
        <g class="thumb" opacity="0"><ellipse cx="0" cy="0" rx="12" ry="8.5" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/><ellipse cx="2.5" cy="-1" rx="5" ry="3.6" fill="#fdf0f9" stroke="${INK}" stroke-width="1.1"/></g>
      </g>`;
    return s + '</g>';
  }
  // what the drawing covers, for fitting it into the Pit's seat and the icon
  drawing.box = { x0: CX - R - JR, x1: CX + R + JR, y0: CY - RY, y1: CY + RY + DEEP + 3 };

  function art(svg) {
    svg.innerHTML = drawing({ id: 'ta' });
    const q = s => svg.querySelector(s);
    const tam = q('.tam'), knee = q('.knee'), touch = q('.touch'), rip = q('.rip'), thumb = q('.thumb'), jds = [...svg.querySelectorAll('.jd')];
    let timers = [], kneeTimer = 0;
    const cancel = el => el.getAnimations().forEach(a => a.cancel());
    // The jingles: each pair hops on its pin, and its two discs fly apart and clash together again.
    // The half of a jingle inside the shell and the half outside are drawn apart, so both get the same moves.
    const HOP = [0, -1, 0.7, -0.5, 0.25, 0], OPEN = [0, 1, 0.1, 0.6, 0, 0];
    function jingle(ms, big) {
      const hop = 0.8 + 1.2 * big, open = 0.5 + 0.9 * big;
      jds.forEach(g => {
        cancel(g);
        const k = +g.dataset.k, p = +g.dataset.p, d = +g.dataset.d, dir = (k + p) % 2 ? -1 : 1;
        const frames = HOP.map((h, i) => ({ transform: `translateY(${(h * hop * dir - d * OPEN[i] * open).toFixed(2)}px)` }));
        g.animate(frames, { duration: 170, iterations: Math.max(1, Math.round(ms / 170)), delay: k * 9 + p * 14 });
      });
    }
    function touchAt(x, y, size, amp) {  // where the hand lands, and the ripple it leaves
      [touch, rip].forEach(el => { cancel(el); el.setAttribute('cx', x); el.setAttribute('cy', y); el.style.transformOrigin = `${x}px ${y}px`; });
      touch.animate([{ opacity: 0.95, transform: `scale(${size})` }, { opacity: 0, transform: `scale(${size * 0.92})` }], { duration: 230, easing: 'ease-in' });
      rip.animate([{ opacity: 0.2 + 0.7 * amp, transform: `scale(${size * 0.7})` }, { opacity: 0, transform: `scale(${size * 2})` }], { duration: 380, easing: 'ease-out' });
    }
    function showKnee() {
      knee.style.opacity = 1;
      clearTimeout(kneeTimer);
      kneeTimer = setTimeout(() => { knee.style.opacity = 0; }, 900);
    }
    return {
      stroke(s) {
        if (s.type === 'shake') {        // the whole tambourine turns back and forth on the wrist
          cancel(tam);
          tam.animate([{ transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }], { duration: 1000 / 11, iterations: Math.max(2, Math.round(s.len * 11)), direction: 'alternate', easing: 'ease-in-out', delay: LEAD });
          timers.push(setTimeout(() => jingle(s.len * 1000, 1), LEAD));
          return;
        }
        if (s.type === 'thumb') {        // the thumb travels round the front edge of the head
          cancel(thumb);
          const frames = [];
          for (let a = 150; a >= 30; a -= 20) frames.push({ opacity: 1, transform: `translate(${f(CX + (RX - 20) * Math.cos(rad(a)))}px, ${f(CY + (RY - 13) * Math.sin(rad(a)))}px)` });
          frames.push(Object.assign({}, frames[frames.length - 1], { opacity: 0 }));
          thumb.animate(frames, { duration: s.len * 1000 + 60, delay: LEAD, easing: 'linear' });
          timers.push(setTimeout(() => jingle(s.len * 1000, 0.45), LEAD));
          return;
        }
        const down = s.type === 'knee' ? 15 : s.type === 'fist' ? 5 : 2;
        cancel(tam);
        if (s.type === 'knee') showKnee();
        // a strike: down onto the knee, or pushed down a little by the hand, and back
        tam.animate([{ transform: 'translateY(0px)' }, { transform: `translateY(${down}px)`, offset: 0.3, easing: 'ease-out' }, { transform: 'translateY(0px)' }], { duration: LEAD / 0.3, easing: 'ease-in' });
        timers.push(setTimeout(() => {
          jingle(190, Math.min(1, s.amp));
          if (s.type === 'knee') touchAt(CX, CY + RY + DEEP - 8, 1.1, s.amp);
          else if (s.type === 'fist') touchAt(CX, CY, 1.75, s.amp);
          else touchAt(CX + 30, CY + 22, 0.85, s.amp);
        }, LEAD));
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        [tam, thumb].forEach(cancel);
        knee.style.opacity = 0;
      },
    };
  }
  art.drawing = drawing;                 // for _tools/seat.mjs

  OrchestraPercussion.start({
    id: 'tambourine', name: 'Tambourine', tempo: 84, staff: 1,
    rhythms: RHYTHMS, strokes, tech, voice, art,
    marks: { kn: 'K', fi: 'F', th: 'thumb', sh: 'shake' },
    rolls: ['sh', 'th'],
    pads: [
      { id: 'tap', label: 'Tap', key: 'z', mods: [] },
      { id: 'fist', label: 'Fist', key: 'x', mods: ['fi'] },
      { id: 'shake', label: 'Shake', key: 'c', mods: ['sh'], len: 0.6 },
      { id: 'thumb', label: 'Thumb roll', key: 'v', mods: ['th'], len: 0.5 },
    ],
    legend: [
      '<b>Three slashes</b> through a stem are a roll. <b><i>shake</i></b>: turn the wrist back and forth. <b><i>thumb</i></b>: push the thumb round the edge of the head.',
      '<b>K</b> is the knee and <b>F</b> the fist: for fast, loud notes the tambourine bounces between the two.',
      'A note with nothing over it is a tap with the fingertips. <b>&gt;</b> is an accent: play that note louder.',
    ],
    about: [
      'A tambourine is a small drum with pairs of thin metal discs, the jingles, set into its wooden frame. Strike the head, shake it, or rub a thumb round its edge: each way sounds different.',
      'Listen for it in the Russian Dance (Trepak) from Tchaikovsky’s “The Nutcracker”.',
    ],
  });
})();
