// Virtual Bass Drum: the orchestra's concert bass drum, its picture, its sound, its ways to strike and its ten rhythms.
// The page's frame is index.html; what all the orchestra's percussion share (reading and drawing a rhythm, playing
// it in time, the buttons and settings) is orchestra-percussion.js. How a rhythm is written is explained at the top
// of that file. The 3D model is percussion-3d/perc-bass-drum.js.
//
// THE DRUM is the kind most orchestras play: 36 inches across and 18 deep, a mahogany shell with wooden hoops, twelve
// tension rods a side (each with its own T handle), two calf-like heads, hung on elastic webbing inside a steel ring.
// The ring turns on two pivots, so the drum can be tilted; it stands here leaning back a little, as players like it.
//
// WHERE IT IS STRUCK changes it: a little off the centre is its own full sound (players' usual spot), the very centre is
// short and dry, near the edge is thin and rings on. A roll is single strokes, the two mallets on opposite sides of the
// head: out near the edge when it is soft, coming in towards the middle as it grows.
//
// HOW LONG IT RINGS is written the way orchestral parts write it: a note rings for as long as it is written, so a REST
// means "stop it" (an open hand laid on the head), unless the note has the little open tie of l.v. (let it ring).
//
// WHAT IS IN THE HANDS (soft or hard mallets) AND THE CLOTH ON THE HEAD ARE ALWAYS THE PLAYER'S CHOICE: no rhythm sets
// them, every rhythm plays on the drum as it stands. It always opens with soft mallets and no cloth: its own sound.
(function () {
  'use strict';
  const OP = OrchestraPercussion;
  const setup = { mallets: 'soft', mute: false };

  // ---------- the rhythms: five in 4/4, five in 6/8, easy first ----------
  // roll = a roll   cresc / dim = it grows / it fades   lv = let it ring   > = accent
  // pp p mp mf f ff = how loud (it stays that loud until the next one)
  // ct = struck in the very centre   ed = struck near the edge      centre, edge = the words only
  const RHYTHMS = [
    { meter: '4/4', name: 'Let it ring', notes: 'h/lv h/lv' },
    { meter: '4/4', name: 'March', notes: 'q/> q q/> q' },
    { meter: '4/4', name: 'Off the beat', notes: 'rq q/>,f rq q/>' },
    { meter: '4/4', name: 'Heartbeat', notes: 'e/p e rq e e rq' },
    { meter: '4/4', name: 'Thunder', notes: 'h./roll,cresc,p q/>,ff,lv' },
    { meter: '6/8', name: 'Two big beats', notes: 'q./lv q./lv' },
    { meter: '6/8', name: 'Skipping', notes: 'q e q e' },
    { meter: '6/8', name: 'Edge, then centre', notes: 'e/ed,edge,p e/ed e/ed q./ct,centre,f' },
    { meter: '6/8', name: 'Wave', notes: 'q./roll,cresc,p q./roll,dim,f' },
    { meter: '6/8', name: 'Storm', notes: 'q./roll,cresc,mp e/>,f e/> e/>,ff' },
  ];

  // ---------- what one written note turns into ----------
  const LEVEL = { pp: 0.2, p: 0.34, mp: 0.5, mf: 0.66, f: 0.86, ff: 1.04 };      // how loud each dynamic is (1 = as loud as it goes)
  const DYNAMICS = Object.keys(LEVEL);
  const ROLL_RATE = 9.5;                 // strokes a second: a head this big answers slowly, so its roll is slower than a snare drum's
  // Worked out once for every example: how loud each note is (a dynamic lasts until the next one), where a hairpin is
  // heading, and whether the note is stopped when it ends (the next thing is a rest, and it has no l.v.).
  function annotate(rhythms) {
    rhythms.forEach(r => {
      let level = LEVEL.mf;
      r.events.forEach((e, i) => {
        if (e.rest) return;
        const dyn = DYNAMICS.find(d => e.mods.has(d));
        if (dyn) level = LEVEL[dyn];
        e.lvl = level;
        const next = r.events[i + 1];
        e.damp = !!next && next.rest && !e.mods.has('lv');
        if (e.mods.has('cresc') || e.mods.has('dim')) {
          const after = r.events.slice(i + 1).find(x => !x.rest), to = after && DYNAMICS.find(d => after.mods.has(d));
          e.lvlTo = to ? LEVEL[to] : e.mods.has('cresc') ? Math.min(LEVEL.ff, level + 0.4) : LEVEL.pp;
          level = e.lvlTo;
        }
      });
    });
  }
  // Single strokes, each `at` seconds after the note begins, in a `zone` of the head. One mallet, the right, plays
  // everything it has time for (the other hand is kept free to stop the drum); the left one joins in for quick notes
  // and takes turns in a roll. A stroke of type 'damp' is not a stroke at all: it is the head being stopped.
  const other = h => h === 'L' ? 'R' : 'L';
  let prev = null;                       // the last note of the bar so far: { at, dur (seconds), hand }
  const zoneOf = e => e.mods.has('ct') ? 'centre' : e.mods.has('ed') ? 'edge' : 'spot';
  function strokes(e, dur, amp, lib) {
    if (e.mods.has('damp')) return [{ at: 0, type: 'damp' }];
    const out = [];
    let level = e.pad ? e.pad.level || 0.8 : e.lvl == null ? amp : e.lvl;
    if (e.mods.has('>')) level = Math.min(1.14, level * 1.2 + 0.04);
    if (e.pad || (prev && e.at <= prev.at)) prev = null;       // a stroke by hand, or a new bar (or a new rhythm)
    let hand = prev && prev.dur < 0.3 ? other(prev.hand) : 'R';
    if (e.mods.has('roll')) {
      const count = Math.max(3, Math.round(dur * ROLL_RATE));
      const from = e.pad ? e.pad.from || level : level, to = e.pad ? level : e.lvlTo == null ? level : e.lvlTo;
      for (let k = 0; k < count; k++) {
        const a = (from + (to - from) * (count > 1 ? k / (count - 1) : 1)) * (0.94 + 0.12 * lib.rand());
        out.push({ at: k * dur / count, type: 'roll', hand, zone: 'roll', amp: a });
        hand = other(hand);
      }
      hand = other(hand);
    } else out.push({ at: 0, type: 'hit', hand, zone: zoneOf(e), amp: level });
    if (!e.pad) prev = { at: e.at, dur, hand };
    if (e.damp) out.push({ at: dur, type: 'damp' });
    out.forEach(s => { s.hard = setup.mallets === 'hard'; s.mute = setup.mute; });
    return out;
  }
  const tech = e => {
    if (e.mods.has('damp')) return 'Stopped with the hand';
    if (e.mods.has('roll')) return e.mods.has('cresc') ? 'Roll, growing' : e.mods.has('dim') ? 'Roll, fading' : 'Roll';
    const z = zoneOf(e);
    return z === 'centre' ? 'In the centre' : z === 'edge' ? 'Near the edge' : e.pad ? 'Off the centre' : '';
  };

  // ---------- the sound ----------
  // Nothing is recorded: the sound is worked out as numbers.
  //
  // A bass drum's head rings in many ways at once. The lowest, the whole head moving in and out, is at about 40 Hz,
  // near the bottom of what an ear can hear. Over it come the ways that divide the head in two, in four, in six: about 80,
  // 121, 162, 204, 248 … (measured on a real 36-inch drum's size; they fall nearly in step, which is why a bass drum
  // almost, but never quite, has a note). What decides the sound is which of them a stroke wakes:
  //   - in the very centre only the ways that move the middle (WHOLE): a deep thump, over quickly;
  //   - off the centre both kinds: the full, long "boom";
  //   - near the edge mostly the divided ones (ACROSS), and the high ones among them: thin, and it rings on.
  // Each zone is kept in two layers, below and above 130 Hz, because a harder stroke, or a harder mallet, brings out the
  // upper layer far more than the lower one. On top comes the mallet itself landing: felt (a soft puff) or a hard core
  // (a knock). A hard stroke also stretches the head as it lands, so the note starts a little high and settles.
  // Strokes add up, so a roll is nothing special: it is strokes. A mallet that lands on a ringing head takes some of
  // the old ring away; the hand (damp) takes all of it; a cloth on the head (mute) never lets it ring for long.
  let voiceApi = null;
  function voice(lib) {
    const SECONDS = 4.2, SPLIT = 130;
    // [Hz, how strong, how long it rings (seconds to fall to about a third)]
    const WHOLE = [[40, 1, 0.55], [51, 0.55, 0.42], [104, 0.62, 0.26], [178, 0.36, 0.16], [262, 0.2, 0.11], [352, 0.12, 0.085], [470, 0.06, 0.06]];
    const ACROSS = [[80, 1, 0.82], [121, 0.86, 0.7], [143, 0.34, 0.42], [162, 0.72, 0.58], [204, 0.58, 0.47], [219, 0.26, 0.32], [248, 0.47, 0.38],
      [293, 0.37, 0.31], [340, 0.29, 0.25], [389, 0.22, 0.2], [441, 0.17, 0.165], [497, 0.13, 0.135], [566, 0.09, 0.11], [650, 0.06, 0.09], [770, 0.04, 0.07], [910, 0.025, 0.055]];
    const layer = (list, low) => {
      const d = lib.data(SECONDS);
      list.forEach(([f, a, tau]) => {
        if ((f < SPLIT) !== low) return;
        lib.sine(d, f, a, tau, { rise: 0.006, phase: 0.4 * lib.rand() });
        if (f > 60 && f < 260) lib.sine(d, f * (1.006 + 0.006 * lib.rand()), a * 0.5, tau * 0.9, { rise: 0.007 });     // (no head is pulled perfectly even, so these come in close pairs that beat slowly)
      });
      return d;
    };
    const whole = [layer(WHOLE, true), layer(WHOLE, false)], across = [layer(ACROSS, true), layer(ACROSS, false)];
    // a zone: how much of each kind, in the low layer and in the high one, and how fast it is over beside the longest
    const blend = (w, a, short) => [0, 1].map(k => {
      const d = lib.data(SECONDS);
      lib.mix(d, whole[k], w[k]); lib.mix(d, across[k], a[k]);
      if (short < 1) for (let i = 0; i < d.length; i++) d[i] *= Math.exp(-i / lib.sr * (1 / short - 1) / 0.6);
      return d;
    });
    const RAW = { spot: blend([0.9, 0.7], [0.72, 0.8], 1), centre: blend([1.15, 1.2], [0.07, 0.1], 0.5), edge: blend([0.2, 0.15], [0.5, 1.05], 1), roll: blend([0.42, 0.3], [0.75, 0.8], 1) };
    const SIZE = { spot: [0.6, 0.62], centre: [0.68, 0.62], edge: [0.28, 0.46], roll: [0.5, 0.52] };      // the loudest each layer gets
    const buf = {};
    Object.keys(RAW).forEach(z => { buf[z] = RAW[z].map((d, k) => lib.buffer(d, SIZE[z][k])); });
    const felt = lib.data(0.22);                                    // a ball of felt: a puff, with hardly any click
    lib.noise(felt, 1, 0.02, { f: 170, q: 0.9 }); lib.mix(felt, lib.layer(0.12, c => lib.noise(c, 1, 0.009, { f: 420, q: 0.8 })), 0.4);
    const knock = lib.data(0.22);                                   // a hard core under thin felt: a knock
    lib.noise(knock, 1, 0.014, { f: 300, q: 1 }); lib.mix(knock, lib.layer(0.1, c => lib.noise(c, 1, 0.0055, { f: 1150, q: 0.8 })), 0.85);
    lib.mix(knock, lib.layer(0.05, c => lib.noise(c, 1, 0.0022, { f: 2900, q: 0.7 })), 0.3);
    const touch = { soft: lib.buffer(felt, 0.55), hard: lib.buffer(knock, 0.6) };

    const voices = [];
    // what is ringing at time t (not what is still waiting its turn) starts to die away, this fast
    const quiet = (t, tau) => voices.forEach(v => { if (v.t < t - 0.001) v.g.gain.setTargetAtTime(0, t, tau); });
    const api = {
      stroke(s, t) {
        const ctx = lib.ctx;
        t = Math.max(t, ctx.currentTime);
        if (s.type === 'damp') { quiet(t, 0.055); return; }
        const roll = s.type === 'roll', a = Math.min(1.15, Math.max(0.05, s.amp)), size = roll ? 0.72 : 1, zone = buf[s.zone] ? s.zone : 'spot';
        quiet(t, roll ? 0.42 : 0.7);
        const g = ctx.createGain(), end = t + (roll ? 2.6 : SECONDS);
        g.gain.setValueAtTime(size, t);
        if (s.mute) g.gain.setTargetAtTime(0, t + 0.03, 0.13);       // the cloth
        g.connect(lib.out);
        const v = { t, g };
        [Math.pow(a, 1.05), Math.pow(a, 1.45) * (s.hard ? 1.45 : 1) * (s.mute ? 0.75 : 1)].forEach((gain, k) => {
          const src = ctx.createBufferSource(), lg = ctx.createGain();
          src.buffer = buf[zone][k];
          src.playbackRate.setValueAtTime(1 + 0.06 * a, t);
          src.playbackRate.setTargetAtTime(1, t + 0.01, 0.055);
          lg.gain.value = gain;
          src.connect(lg); lg.connect(g);
          src.start(t); src.stop(end);
          if (!k) src.onended = () => { const i = voices.indexOf(v); if (i >= 0) voices.splice(i, 1); g.disconnect(); };
        });
        lib.fire(s.hard ? touch.hard : touch.soft, t, { gain: (roll ? 0.5 : 1) * Math.pow(a, 1.6) * (zone === 'centre' ? 1.15 : 1) });
        voices.push(v);
      },
    };
    voiceApi = api;
    return api;
  }

  // ---------- the picture ----------
  // The drum seen from in front and a little to one side, worked out from its real measurements (millimetres), so the flat
  // drawing and the 3D model are the same drum. THE SAME NUMBERS ARE IN percussion-3d/perc-bass-drum.js: change them
  // there and here together.
  //
  // Two sets of directions. The ROOM's: x to the right, y up from the floor, z towards the player. The DRUM's own: its
  // middle is at height HC, z runs through it from the back head to the one that is struck, and the whole of it leans
  // back by TILT inside its ring. `W3` puts a point of the room in the picture and `D3` a point of the drum.
  const n = v => Math.round(v * 10) / 10;
  const rad = a => a * Math.PI / 180;
  const W = 460, H = 400;                // the picture
  const R = 457, SHELL = 450, HOOP = 478, HALF = 228.5;          // the head's radius (36 inches across), the shell's, the hoops', half the depth (18 inches)
  const FACE = HALF + 20, SKIN = HALF + 7;                       // where the front edge of the struck side's hoop is, and its head
  const RODS = 12, HC = 830, TILT = 20, RING = 562;              // tension rods a side; the middle's height; the lean; the steel ring's radius
  const STUDS = [45, 75, 105, 135, 225, 255, 285, 315];          // where the webbing hangs from the ring (degrees round from the right)
  const CAM = { az: 33, el: 11, S: 0.262, O: [233, 370] };
  const ca = Math.cos(rad(CAM.az)), sa = Math.sin(rad(CAM.az)), ce = Math.cos(rad(CAM.el)), se = Math.sin(rad(CAM.el)), cT = Math.cos(rad(TILT)), sT = Math.sin(rad(TILT));
  const W3 = (x, y, z) => [CAM.O[0] + CAM.S * (x * ca - z * sa), CAM.O[1] - CAM.S * (y * ce - (x * sa + z * ca) * se)];
  const D3 = (x, y, z) => W3(x, HC + y * cT + z * sT, -y * sT + z * cT);
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  // the drum's own directions in the picture: one millimetre to its right (U), down its head (V), and out through it (B)
  const C0 = D3(0, 0, 0), U = sub(D3(1, 0, 0), C0), V = sub(D3(0, -1, 0), C0), B = sub(D3(0, 0, 1), C0);
  // towards the eye, in the drum's directions (right, down, out): which side of the shell can be seen
  const EYE = [sa * ce, -(se * cT - ca * ce * sT), se * sT + ca * ce * cT];
  // every ring round the drum is the same ellipse, only its middle moves: its two half-widths (for a radius of 1), its turn
  const EL = (() => {
    const E = (U[0] + V[1]) / 2, F = (U[0] - V[1]) / 2, G = (U[1] + V[0]) / 2, K = (U[1] - V[0]) / 2;
    const Q = Math.hypot(E, K), P = Math.hypot(F, G), a1 = Math.atan2(G, F), a2 = Math.atan2(K, E);
    return { kx: Q + P, ky: Math.abs(Q - P), rot: (a2 + a1) / 2 * 180 / Math.PI };
  })();
  const mid = h => [C0[0] + h * B[0], C0[1] + h * B[1]];
  // the point at radius r, angle th (degrees, clockwise from the right, as it is seen), depth h
  const pt = (r, th, h) => { const c = Math.cos(rad(th)), s = Math.sin(rad(th)), m = mid(h); return [m[0] + r * (c * U[0] + s * V[0]), m[1] + r * (c * U[1] + s * V[1])]; };
  const xy = p => `${n(p[0])},${n(p[1])}`;
  const ellipse = (r, h, attrs) => { const [x, y] = mid(h); return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r * EL.kx)}" ry="${n(r * EL.ky)}" transform="rotate(${n(EL.rot)} ${n(x)} ${n(y)})" ${attrs}/>`; };
  // an arc of a ring, as a piece of a path (from where the pen is, at t0, to t1)
  const arcTo = (r, h, t0, t1) => {
    const steps = Math.max(1, Math.ceil(Math.abs(t1 - t0) / 100)), out = [];
    for (let i = 1; i <= steps; i++) out.push(`A${n(r * EL.kx)},${n(r * EL.ky)} ${n(EL.rot)} 0 ${t1 > t0 ? 1 : 0} ${xy(pt(r, t0 + (t1 - t0) * i / steps, h))}`);
    return out.join('');
  };
  // the two edges of the round side as the eye sees it (T0 to T0 + 180 is the half that shows)
  const T0 = (() => {
    const p = [-B[1], B[0]], a = Math.atan2(V[0] * p[0] + V[1] * p[1], U[0] * p[0] + U[1] * p[1]) * 180 / Math.PI, m = rad(a + 90);
    return Math.cos(m) * EYE[0] + Math.sin(m) * EYE[1] > 0 ? a : a + 180;
  })();
  const seen = th => Math.cos(rad(th)) * EYE[0] + Math.sin(rad(th)) * EYE[1];       // > 0: that side of the drum faces the eye
  // the part of a round side that shows, from depth h0 to h1
  const side = (r, h0, h1, attrs) => `<path d="M${xy(pt(r, T0, h1))}L${xy(pt(r, T0, h0))}${arcTo(r, h0, T0, T0 + 180)}L${xy(pt(r, T0 + 180, h1))}${arcTo(r, h1, T0 + 180, T0)}Z" ${attrs}/>`;
  // everything lying flat on the head can be drawn in the head's own millimetres (right, down) inside this
  const onHead = (h, more) => { const m = mid(h), f = v => v.toFixed(5); return `transform="matrix(${f(U[0])} ${f(U[1])} ${f(V[0])} ${f(V[1])} ${n(m[0])} ${n(m[1])})${more || ''}"`; };

  // ----- solid pieces: the outline round a handful of points -----
  function hull(points) {
    const p = points.map(q => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = list => { const h = []; list.forEach(q => { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (q[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (q[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(q); }); h.pop(); return h; };
    return half(p).concat(half(p.slice().reverse()));
  }
  const poly = (points, attrs) => `<polygon points="${points.map(xy).join(' ')}" ${attrs}/>`;
  // a box in the room: its front, its right side and its top, each its own shade
  const BLACK = { top: '#5b5d63', front: '#2d2e33', right: '#1f2024', line: '#101114' };
  const box = (x0, x1, y0, y1, z0, z1, c = BLACK) => {
    const f = [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], r = [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], t = [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]];
    return [[r, c.right], [t, c.top], [f, c.front]].map(([q, fill]) => poly(q.map(p => W3(...p)), `fill="${fill}" stroke="${c.line}" stroke-width=".7" stroke-linejoin="round"`)).join('');
  };
  // a round tube along points already in the picture: a dark edge, its colour, a line of light
  const tube = (pts, w, dark, mid_, light, close) => {
    const d = 'M' + pts.map(xy).join('L') + (close ? 'Z' : ''), base = `fill="none" stroke-linecap="round" stroke-linejoin="round"`;
    return `<path d="${d}" ${base} stroke="${dark}" stroke-width="${n(w)}"/><path d="${d}" ${base} stroke="${mid_}" stroke-width="${n(w * 0.7)}"/><path d="${d}" ${base} stroke="${light}" stroke-width="${n(w * 0.22)}" transform="translate(${n(-w * 0.13)} ${n(-w * 0.13)})"/>`;
  };
  const STEEL = ['#101114', '#33353b', '#8b8f98'];              // the stand's black enamel
  const S = CAM.S;

  // ----- the stand -----
  // At each end of the drum an A-shaped leg carries an upright, whose top holds the ring by a pivot; two rails join the
  // two ends (the front one with a pad to rest a foot on), and there is a wheel under each corner.
  const PIVOT = 636, LEGX = 566, FOOTX = 600, FOOTZ = 310, RAIL = 150;
  function wheel(x, z, lite) {
    const r = 50, w = 15, N = lite ? 12 : 24, ring = dx => { const out = []; for (let k = 0; k < N; k++) { const a = k / N * 2 * Math.PI; out.push(W3(x + dx, r + r * Math.sin(a), z + r * Math.cos(a))); } return out; };
    const c = W3(x + w, r, z);
    return `${poly(hull([W3(x - 20, r + 56, z - 22), W3(x + 20, r + 56, z - 22), W3(x + 20, r + 56, z + 22), W3(x - 20, r + 56, z + 22), W3(x + 20, r - 4, z + 9), W3(x + 20, r - 4, z - 9), W3(x - 20, r - 4, z)]), 'fill="#26272b" stroke="#101114" stroke-width=".7" stroke-linejoin="round"')}
      ${poly(hull(ring(-w).concat(ring(w))), 'fill="#2f3136" stroke="#101114" stroke-width=".8"')}${poly(ring(w), 'fill="#55585f" stroke="#1b1c20" stroke-width=".7"')}
      <circle cx="${n(c[0])}" cy="${n(c[1])}" r="${n(18 * S)}" fill="#9aa0a8" stroke="#33353b" stroke-width=".8"/>`;
  }
  function leg(sgn) {
    const at = (x, y, z) => W3(sgn * x, y, z), foot = z => [at(LEGX, 372, 0), at(LEGX + 6, 330, z * 0.24), at(FOOTX - 8, 186, z * 0.72), at(FOOTX, RAIL + 8, z * 0.93)];
    const bar = [-1, -0.6, -0.2, 0.2, 0.6, 1].map(k => at(FOOTX - 26 + 12 * k * k, 172 + 26 * (1 - k * k), k * 0.74 * FOOTZ));      // the curved bar that braces the two feet
    return `${tube(bar, 26 * S, ...STEEL)}${tube(foot(-FOOTZ), 46 * S, ...STEEL)}${tube(foot(FOOTZ), 46 * S, ...STEEL)}`;
  }
  function upright(sgn) {
    const at = (x, y, z) => W3(sgn * x, y, z), top = at(PIVOT, HC, 0);
    const handle = (y, len) => { const a = at(PIVOT, y, 0), b = [a[0] + sgn * 30 * S, a[1]]; return `<path d="M${xy(a)}L${xy(b)}" stroke="#101114" stroke-width="${n(15 * S)}" stroke-linecap="round"/><path d="M${n(b[0])},${n(b[1] - 6 * S)}v${n(len * S)}" stroke="#101114" stroke-width="${n(15 * S)}" stroke-linecap="round"/><path d="M${n(b[0] - 0.5)},${n(b[1] - 4 * S)}v${n(len * S * 0.8)}" stroke="#6e727a" stroke-width="${n(4 * S)}" stroke-linecap="round"/>`; };
    return `${tube([at(LEGX, 350, 0), at(LEGX + 4, 396, 0), at(PIVOT - 6, 520, 0), at(PIVOT, 556, 0), at(PIVOT, 690, 0)], 42 * S, ...STEEL)}
      ${tube([at(PIVOT, 676, 0), top], 33 * S, ...STEEL)}
      ${tube([at(PIVOT, 664, 0), at(PIVOT, 700, 0)], 50 * S, ...STEEL)}${handle(684, 62)}`;
  }
  // the pivot: a clamp that grips the ring, and the big cone that locks the drum at the lean the player likes
  function pivot(sgn) {
    const p = (x, dy, dz) => W3(sgn * x, HC + dy, dz), disc = (x, r) => { const o = []; for (let k = 0; k < 20; k++) { const a = k / 20 * 2 * Math.PI; o.push(p(x, r * Math.sin(a), r * Math.cos(a))); } return o; };
    const dark = 'stroke="#101114" stroke-width=".8" stroke-linejoin="round"';
    return `${poly(hull(disc(RING - 18, 30).concat(disc(RING + 40, 30))), `fill="#26272b" ${dark}`)}
      ${poly(hull(disc(RING + 40, 48).concat(disc(PIVOT + 22, 48))), `fill="#33353b" ${dark}`)}
      ${poly(hull(disc(PIVOT + 22, 46).concat(disc(PIVOT + 72, 17))), `fill="#3f4148" ${dark}`)}
      ${poly(hull(disc(PIVOT + 72, 13).concat(disc(PIVOT + 104, 9))), `fill="#55585f" ${dark}`)}
      ${sgn > 0 ? poly(disc(PIVOT + 104, 9), 'fill="#8b8f98"') : ''}
      <path d="M${xy(p(PIVOT + 26, 30, 24))}L${xy(p(PIVOT + 66, 13, 10))}" stroke="#a4a8b0" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>`;
  }

  // ----- the ring and its webbing -----
  const RINGPAINT = STEEL;
  const ringPart = (front) => {
    const t = front ? [T0, T0 + 180] : [T0 + 178, T0 + 362], d = `M${xy(pt(RING, t[0], 0))}${arcTo(RING, 0, t[0], t[1])}`, w = 26 * S, base = 'fill="none"';
    return `<path d="${d}" ${base} stroke="${RINGPAINT[0]}" stroke-width="${n(w)}"/><path d="${d}" ${base} stroke="${RINGPAINT[1]}" stroke-width="${n(w * 0.7)}"/><path d="${d}" ${base} stroke="${RINGPAINT[2]}" stroke-width="${n(w * 0.2)}" transform="translate(${n(-w * 0.14)} ${n(-w * 0.14)})"/>`;
  };
  const strap = th => {                  // from a stud on the ring to the lug of the near rod and the lug of the far one
    const s = pt(RING - 6, th, 0), out = pt(RING + 22, th, 0);
    return `<path d="M${xy(pt(482, th, 112))}L${xy(s)}L${xy(pt(482, th, -112))}" fill="none" stroke="#0c0d0f" stroke-width="${n(20 * S)}" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M${xy(pt(482, th, 112))}L${xy(s)}L${xy(pt(482, th, -112))}" fill="none" stroke="#4a4d54" stroke-width="${n(6 * S)}" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M${xy(s)}L${xy(out)}" stroke="#101114" stroke-width="${n(19 * S)}" stroke-linecap="round"/>`;
  };

  // ----- the metal round the shell -----
  const block = (th, r0, r1, wide, h0, h1) => {        // a small box on the round of the drum
    const c = Math.cos(rad(th)), s = Math.sin(rad(th)), out = [];
    [r0, r1].forEach(r => [-wide, wide].forEach(w => [h0, h1].forEach(h => { const m = mid(h), x = r * c - w * s, y = r * s + w * c; out.push([m[0] + x * U[0] + y * V[0], m[1] + x * U[1] + y * V[1]]); })));
    return hull(out);
  };
  const CHROME = 'stroke="#3d444c" stroke-width=".75" stroke-linejoin="round"';
  const line = (a, b, w, col) => `<path d="M${xy(a)}L${xy(b)}" stroke="${col}" stroke-width="${n(w)}" stroke-linecap="round"/>`;
  // (lite: for the small pictures, where a bolt is half a pixel wide: just its shape)
  const lug = (th, sgn, lite) => lite ? poly(block(th, SHELL, 494, 14, sgn * 92, sgn * 205), 'fill="#c4ccd3"') : `${line(pt(491, th, sgn * 205), pt(491, th, sgn * 100), 2.7, '#3d444c')}${line(pt(491, th, sgn * 205), pt(491, th, sgn * 100), 1.4, '#eef1f4')}
      ${poly(block(th, SHELL, 494, 15, sgn * 92, sgn * 122), `fill="#c4ccd3" ${CHROME}`)}${line(pt(494, th - 1.2, sgn * 96), pt(494, th - 1.2, sgn * 118), 1.1, '#ffffff')}`;
  // the claw over the hoop, and the T handle that turns the rod
  const claw = (th, sgn, lite) => {
    const f = sgn * (FACE + 5), t = sgn * (FACE + 30), wing = 3.4;
    if (lite) return poly(block(th, 462, 498, 13, f, sgn * 200), 'fill="#d5dbe0"') + line(pt(492, th - wing, t), pt(492, th + wing, t), 4.4, '#aab3bc');
    const cl = poly(block(th, 462, 498, 13, f, sgn * 200), `fill="#d5dbe0" ${CHROME}`) + line(pt(470, th, f), pt(494, th, f), 1.2, '#ffffff');
    const handle = `${line(pt(491, th, f), pt(491, th, t), 3.4, '#3d444c')}${line(pt(491, th, f), pt(491, th, t), 1.8, '#cfd6dc')}
      ${line(pt(492, th - wing, t), pt(492, th + wing, t), 4.6, '#3d444c')}${line(pt(492, th - wing, t), pt(492, th + wing, t), 2.9, '#e3e8ec')}`;
    return cl + handle;
  };

  // ----- the head: calf-like, so it is cloudy, with fine fibres (the same every time) -----
  function headArt(id, lite) {
    let seed = 20261228;
    const rand = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const N = v => Math.round(v);
    let clouds = '', fibres = '';
    for (let i = 0; i < (lite ? 9 : 74); i++) {
      const a = rand() * 6.283, r = R * Math.sqrt(rand()) * 0.98, big = (lite ? 130 : 40) + 95 * rand();
      clouds += `<ellipse cx="${N(r * Math.cos(a))}" cy="${N(r * Math.sin(a))}" rx="${N(big)}" ry="${N(big * (0.42 + 0.4 * rand()))}" transform="rotate(${N(rand() * 180)} ${N(r * Math.cos(a))} ${N(r * Math.sin(a))})" fill="url(#${id}${i % 5 < 3 ? 'Dim' : 'Lit'})"/>`;
    }
    if (!lite) for (let i = 0; i < 110; i++) {
      const a = rand() * 6.283, r = R * Math.sqrt(rand()) * 0.93, x = r * Math.cos(a), y = r * Math.sin(a), t = rand() * 6.283, l = 14 + 26 * rand();
      fibres += `M${N(x)},${N(y)}q${N(l * Math.cos(t + 0.5 * rand()))},${N(l * Math.sin(t + 0.5 * rand()))} ${N(1.8 * l * Math.cos(t))},${N(1.8 * l * Math.sin(t))}`;
    }
    return clouds + (fibres ? `<path d="${fibres}" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".2"/>` : '');
  }

  // ----- the mallets -----
  // Where they are, in the drum's own millimetres (right, up, out from the middle): each waits over the usual spot. `butt`
  // is the end of the handle beside the head of the mallet. spotAt says where a mallet lands for each way of striking.
  const LIFT = 118, BALL = { soft: 41, hard: 30 };
  const HOME = { R: [118, -96], L: [-140, -92] };
  const BUTT = { R: [196, -318, 150], L: [-196, -318, 150] };
  function spotAt(zone, hand, amp) {
    const s = hand === 'R' ? 1 : -1;
    if (zone === 'centre') return [s * 14, -4];
    if (zone === 'edge') return [s * 330, -120];
    if (zone === 'roll') { const r = 350 - 190 * Math.min(1, amp); return [s * r, -60]; }      // a soft roll out near the edge, a loud one nearer the middle
    return HOME[hand];
  }
  const RIPE = SKIN + 38;                // how far out a mallet's middle is as it touches

  // the whole picture. o: { id, lite (the small pictures: fewer lines), mallets: false (none), stand: false (the drum alone) }
  function drawing(o) {
    o = o || {};
    const id = o.id || 'bd', lite = !!o.lite, full = !lite, stand = o.stand !== false;
    const angles = []; for (let k = 0; k < RODS; k++) angles.push(15 + k * 360 / RODS);
    const near = angles.filter(a => seen(a) > 0.04), far = angles.filter(a => seen(a) <= 0.04);
    // light down the round side: from the edge that faces up to the one that faces the floor
    const g0 = pt(SHELL, T0, 0), g1 = pt(SHELL, T0 + 180, 0);
    const round = (name, stops) => `<linearGradient id="${id}${name}" gradientUnits="userSpaceOnUse" x1="${n(g0[0])}" y1="${n(g0[1])}" x2="${n(g1[0])}" y2="${n(g1[1])}">${stops.map(([k, c]) => `<stop offset="${k}" stop-color="${c}"/>`).join('')}</linearGradient>`;
    const grain = [];                    // the mahogany's grain runs round the shell
    if (full) [-176, -161, -143, -128, -107, -90, -71, -58, -36, -19, 4, 21, 43, 58, 77, 96, 113, 131, 150, 168, 183].forEach((h, i) => {
      const a = T0 + 4 + (i * 37) % 46, b = T0 + 176 - (i * 53) % 50;
      grain.push(`<path d="M${xy(pt(SHELL, a, h))}${arcTo(SHELL, h, a, b)}" stroke="${i % 3 ? '#2b0d07' : '#c77a55'}" stroke-width="${i % 2 ? 0.7 : 1.2}" opacity="${i % 3 ? 0.26 : 0.2}"/>`);
    });
    const studs = STUDS.map(a => -a), nearStud = studs.filter(a => seen(a) > 0), farStud = studs.filter(a => seen(a) <= 0);
    const vent = pt(SHELL, T0 + 76, -8), sheenAt = T0 + 40;
    const floorAt = W3(0, 0, 0);

    // the cloth: laid over the top of the hoop, hanging down on the head
    const HX = x => -Math.sqrt(HOOP * HOOP - x * x);
    const X0 = 166, X1 = 316, XM = 241, over = x => { const th = Math.atan2(HX(x), x) * 180 / Math.PI; return [pt(HOOP + 5, th, FACE + 4), pt(HOOP + 5, th, 96)]; };
    const [a0, a1] = over(X0), [b0, b1] = over(X1);
    const cloth = !full ? '' : `<g class="bd-cloth" style="opacity:0; transition: opacity .2s; pointer-events:none">
        ${poly([a0, b0, b1, a1], 'fill="#39465f" stroke="#1f2839" stroke-width="1" stroke-linejoin="round"')}
        <g ${onHead(FACE + 5)}>
          <path d="M${X0},${n(HX(X0) - 4)}Q${XM},${n(HX(XM) - 8)} ${X1},${n(HX(X1) - 4)}C322,-300 314,-250 320,-190Q${XM},-172 168,-186C160,-270 170,-350 ${X0},${n(HX(X0) - 4)}Z" fill="#4c5b79" stroke="#1f2839" stroke-width="4" stroke-linejoin="round"/>
          <path d="M170,-202Q${XM},-188 318,-206M171,-218Q${XM},-204 318,-222" fill="none" stroke="#a9b7d2" stroke-width="4" opacity=".7"/>
          <path d="M204,-424C198,-350 212,-280 206,-204M268,-384C274,-320 262,-270 272,-204" fill="none" stroke="#2c374d" stroke-width="5" opacity=".55"/>
        </g></g>`;

    // the open hand that stops the ring, laid flat on the head (in the page's own colour, like the other hands)
    const SKINTONE = '#f2cdc6', INK = '#5c1a17';
    // [from, to, width]: four fingers and the thumb; first everything in the dark, then everything in the light, so it is one shape
    const fingers = [[-222, 36, -112, -12, 37], [-212, 66, -90, 38, 38], [-214, 98, -100, 90, 37], [-228, 126, -134, 134, 33], [-284, 34, -208, -52, 39]];
    const limb = (grow, col) => `<path d="M-318,46L-664,176L-664,296L-296,128Z" fill="${col}" stroke="${col}" stroke-width="${grow}" stroke-linejoin="round"/><ellipse cx="-262" cy="80" rx="${70 + grow / 2}" ry="${66 + grow / 2}" fill="${col}"/>`
      + fingers.map(f => `<path d="M${f[0]},${f[1]}L${f[2]},${f[3]}" stroke="${col}" stroke-width="${f[4] + grow}" stroke-linecap="round"/>`).join('');
    const hand = !full ? '' : `<g class="bd-hand" style="opacity:0; transform: translate(-10px, 6px); transition: opacity 90ms ease, transform 90ms ease; pointer-events:none"><g ${onHead(SKIN + 6)}>
        <ellipse cx="-226" cy="100" rx="150" ry="92" fill="url(#${id}Drop)"/>
        ${limb(10, INK)}${limb(0, SKINTONE)}
        <path d="M-204,44L-158,24M-198,79L-150,70M-206,111L-164,111M-252,20Q-240,52 -262,84" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" opacity=".7"/>
        ${fingers.slice(0, 4).map(f => { const a = Math.atan2(f[3] - f[1], f[2] - f[0]) * 180 / Math.PI; return `<ellipse cx="${f[2] + 3}" cy="${f[3]}" rx="10" ry="11" transform="rotate(${n(a)} ${f[2]} ${f[3]})" fill="#fbe6e1" stroke="${INK}" stroke-width="2.4" opacity=".85"/>`; }).join('')}
      </g></g>`;

    // a mallet: a maple handle and its ball, drawn where it waits
    const mallet = hand => {
      const [x, y] = HOME[hand], [bx, by, bz] = BUTT[hand], z = RIPE + LIFT, h = D3(x, y, z), b = D3(x + bx, y + by, z + bz);
      const len = Math.hypot(b[0] - h[0], b[1] - h[1]), ux = (b[0] - h[0]) / len, uy = (b[1] - h[1]) / len, at = (s, w) => `${n(h[0] + ux * s - uy * w)},${n(h[1] + uy * s + ux * w)}`, deg = n(Math.atan2(uy, ux) * 180 / Math.PI);
      const ball = (kind, r, flat) => {
        let tufts = '';
        if (kind === 'soft') for (let k = 0; k < 9; k++) { const a = k * 2.4, q = r * 0.72 * Math.sqrt((k + 0.5) / 9); tufts += `M${n(h[0] + q * Math.cos(a) - 1.6)},${n(h[1] + q * Math.sin(a))}q1.6,-1.7 3.2,0`; }
        return `<ellipse cx="${n(h[0])}" cy="${n(h[1])}" rx="${n(r * flat)}" ry="${n(r)}" transform="rotate(${deg} ${n(h[0])} ${n(h[1])})" fill="url(#${id}${kind === 'soft' ? 'Felt' : 'Hide'})" stroke="${kind === 'soft' ? '#9c8f74' : '#6b4622'}" stroke-width="1.1"/>`
          + (kind === 'soft' ? `<path d="${tufts}" fill="none" stroke="#b9ac90" stroke-width=".9" stroke-linecap="round" opacity=".8"/>`
            : `<path d="M${at(-r * 0.2, -r * 0.92)}Q${at(r * 0.16, 0)} ${at(-r * 0.2, r * 0.92)}" fill="none" stroke="#6b4622" stroke-width=".9" stroke-dasharray="1.8 1.4" opacity=".8"/>`);
      };
      return `<g class="bd-mallet ${hand}" style="pointer-events:none; transform-origin: ${n(b[0])}px ${n(b[1])}px">
          <polygon points="${at(4, 1.7)} ${at(len - 4, 2.3)} ${at(len, 1.5)} ${at(len, -1.5)} ${at(len - 4, -2.3)} ${at(4, -1.7)}" fill="#e3c48c" stroke="#80602f" stroke-width="1" stroke-linejoin="round"/>
          <path d="M${at(12, -0.7)}L${at(len - 5, -0.9)}" stroke="#fff4d8" stroke-width="1" stroke-linecap="round" opacity=".85"/>
          <g class="bd-soft">${ball('soft', BALL.soft * S, 0.86)}</g>${full ? `<g class="bd-hard" style="display:none">${ball('hard', BALL.hard * S, 0.94)}</g>` : ''}
        </g>`;
    };
    // the shadow each mallet drops on the head
    const shade = hand => { const [x, y] = HOME[hand]; return `<ellipse class="bd-shade ${hand}" cx="${x + 26}" cy="${-y + 30}" rx="62" ry="60" fill="url(#${id}Drop)" opacity=".55" style="pointer-events:none"/>`; };
    const marks = !full ? '' : `<g class="bd-marks" opacity="0" fill="none" stroke="var(--accent, #8f2f2a)" stroke-width="2.6" stroke-linecap="round" style="pointer-events:none">
        <path d="M32,104Q16,150 26,198"/><path d="M18,96Q-2,150 10,208"/><path d="M424,92Q440,136 433,184"/><path d="M438,84Q458,136 449,194"/>
      </g>`;

    return `<defs>
        ${round('Wood', [[0, '#4c1a12'], [0.1, '#7a3022'], [0.27, '#a24c36'], [0.42, '#7b2e20'], [0.72, '#481810'], [1, '#260b07']])}
        ${round('Rim', [[0, '#5d2217'], [0.14, '#91422f'], [0.3, '#b7634a'], [0.48, '#7e3223'], [0.8, '#43160e'], [1, '#260b07']])}
        ${round('Ledge', [[0, '#4a190e'], [0.3, '#6e2e1c'], [0.6, '#3c140b'], [1, '#1f0a05']])}
        ${round('Band', [[0, '#7c8691'], [0.25, '#f4f6f8'], [0.55, '#a3adb7'], [1, '#4d565f']])}
        <linearGradient id="${id}Edge" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#ab583f"/><stop offset=".4" stop-color="#7c3021"/><stop offset="1" stop-color="#45170e"/></linearGradient>
        <radialGradient id="${id}Head" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#fbf8f0"/><stop offset=".6" stop-color="#ebe5d8"/><stop offset="1" stop-color="#cfc6b4"/></radialGradient>
        <radialGradient id="${id}Dim"><stop offset="0" stop-color="#a89f8d" stop-opacity=".34"/><stop offset=".6" stop-color="#a89f8d" stop-opacity=".16"/><stop offset="1" stop-color="#a89f8d" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}Lit"><stop offset="0" stop-color="#ffffff" stop-opacity=".62"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}Felt" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f1eadb"/><stop offset="1" stop-color="#c9bda1"/></radialGradient>
        <radialGradient id="${id}Hide" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ecc993"/><stop offset=".6" stop-color="#c08a4e"/><stop offset="1" stop-color="#7f5427"/></radialGradient>
        <radialGradient id="${id}Floor"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".6" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}Drop"><stop offset="0" stop-color="#3a2a20" stop-opacity=".42"/><stop offset=".45" stop-color="#3a2a20" stop-opacity=".28"/><stop offset="1" stop-color="#3a2a20" stop-opacity="0"/></radialGradient>
        <clipPath id="${id}In"><circle r="${R}"/></clipPath>
      </defs>
      <g style="pointer-events:none">
      ${stand && full ? `<ellipse cx="${n(floorAt[0])}" cy="${n(floorAt[1] + 1)}" rx="196" ry="33" fill="url(#${id}Floor)"/>` : ''}
      ${stand ? `${wheel(-FOOTX, -FOOTZ, lite)}${wheel(FOOTX, -FOOTZ, lite)}${box(-FOOTX, FOOTX, RAIL - 18, RAIL + 18, -FOOTZ - 17, -FOOTZ + 17)}
      ${wheel(-FOOTX, FOOTZ, lite)}${box(-FOOTX - 30, -FOOTX + 30, RAIL - 34, RAIL + 26, -FOOTZ - 32, -FOOTZ + 32)}${upright(-1)}${leg(-1)}
      ${pivot(-1)}` : ''}
      ${ringPart(false)}${farStud.map(strap).join('')}
      </g>
      <g class="bd-sway" style="pointer-events:none">
        <!-- what shows past the edges of the drum from its far side, then the back hoop, and the claws and handles on it -->
        ${(lite ? [] : far).map(a => claw(a, -1) + lug(a, -1) + lug(a, 1)).join('')}${near.map(a => claw(a, -1, lite)).join('')}
        ${side(HOOP, -FACE, -HALF + 29, `fill="url(#${id}Rim)" stroke="#2c0f07" stroke-width="1"`)}
        ${ellipse(HOOP, -HALF + 29, `fill="url(#${id}Ledge)" stroke="#2c0f07" stroke-width=".8"`)}
        ${(lite ? [] : near).map(a => poly(block(a, HOOP - 6, 498, 13, -FACE, -200), `fill="#c9d0d6" ${CHROME}`)).join('')}
        <!-- the shell -->
        ${side(SHELL, -HALF + 29, HALF - 29, `fill="url(#${id}Wood)" stroke="#2c0f07" stroke-width="1.1"`)}
        ${grain.length ? `<g fill="none">${grain.join('')}</g>` : ''}
        ${side(SHELL + 3, -HALF + 29, -HALF + 36, `fill="url(#${id}Band)"`)}${side(SHELL + 3, HALF - 38, HALF - 27, `fill="url(#${id}Band)"`)}
        <path d="M${xy(pt(SHELL, sheenAt, -HALF + 48))}L${xy(pt(SHELL, sheenAt, HALF - 52))}" stroke="#ffd9c2" stroke-width="8" opacity=".1"/>
        <path d="M${xy(pt(SHELL, sheenAt - 2, -HALF + 50))}L${xy(pt(SHELL, sheenAt - 2, HALF - 56))}" stroke="#fff3ea" stroke-width="1.4" opacity=".24"/>
        ${full ? `<circle cx="${n(vent[0])}" cy="${n(vent[1])}" r="3.1" fill="#d8b45c" stroke="#6d4f14" stroke-width=".8"/><circle cx="${n(vent[0])}" cy="${n(vent[1])}" r="1.5" fill="#1d0a05"/>` : ''}
        ${near.map(a => lug(a, -1, lite) + lug(a, 1, lite)).join('')}
      </g>
      <g style="pointer-events:none">${ringPart(true)}${nearStud.map(strap).join('')}</g>
      <g class="bd-sway">
        <g style="pointer-events:none">
        ${far.map(a => claw(a, 1, lite)).join('')}
        ${side(HOOP, HALF - 29, FACE, `fill="url(#${id}Rim)" stroke="#2c0f07" stroke-width="1"`)}
        ${ellipse(HOOP, FACE, `fill="url(#${id}Edge)" stroke="#2c0f07" stroke-width="1"`)}
        ${ellipse(HOOP - 5, FACE, 'fill="none" stroke="#e0a184" stroke-width=".9" opacity=".55"')}
        ${ellipse(R + 1, FACE - 1, 'fill="#3a1409"')}
        ${ellipse(R, SKIN, `fill="url(#${id}Head)" stroke="#8d8471" stroke-width=".8"`)}
        <g ${onHead(SKIN)}><g clip-path="url(#${id}In)">${headArt(id, lite)}
          <circle r="${R - 8}" fill="none" stroke="#8d8471" stroke-width="9" opacity=".28"/><circle r="${R - 22}" fill="none" stroke="#ffffff" stroke-width="7" opacity=".45"/>
          ${full ? `<circle class="bd-glow" r="${R}" fill="#ffe9a8" opacity="0"/>
          ${['L', 'R'].map(h => `<circle class="bd-ripple ${h}" r="190" fill="none" stroke="var(--accent, #8f2f2a)" stroke-width="11" opacity="0"/>`).join('')}` : ''}
          ${o.mallets === false ? '' : shade('L') + shade('R')}
        </g></g>
        ${near.map(a => claw(a, 1, lite)).join('')}${(lite ? [] : far).map(a => poly(block(a, 462, 498, 13, FACE + 5, FACE - 6), `fill="#e6ebef" ${CHROME}`)).join('')}
        ${cloth}
        </g>
        ${full ? `<g ${onHead(SKIN)}><circle r="${R}" fill="transparent" data-pad="edge"/><circle r="318" fill="transparent" data-pad="strike"/><circle r="92" fill="transparent" data-pad="centre"/></g>` : ''}
      </g>
      ${hand}
      <g style="pointer-events:none">
      ${stand ? `${pivot(1)}${upright(1)}${box(FOOTX - 30, FOOTX + 30, RAIL - 34, RAIL + 26, -FOOTZ - 32, -FOOTZ + 32)}${leg(1)}
      ${box(-FOOTX, FOOTX, RAIL - 18, RAIL + 18, FOOTZ - 17, FOOTZ + 17)}
      ${box(-390, -170, RAIL - 24, RAIL + 27, FOOTZ - 26, FOOTZ + 26, { top: '#4a4c52', front: '#1d1e21', right: '#141518', line: '#0b0c0e' })}
      ${box(-FOOTX - 30, -FOOTX + 30, RAIL - 34, RAIL + 26, FOOTZ - 32, FOOTZ + 32)}${wheel(FOOTX, FOOTZ, lite)}${box(FOOTX - 30, FOOTX + 30, RAIL - 34, RAIL + 26, FOOTZ - 32, FOOTZ + 32)}` : ''}
      </g>
      ${marks}
      ${o.mallets === false ? '' : mallet('L') + mallet('R')}`;
  }
  // (for the small pictures: the box the drum fills, on its stand or alone)
  drawing.box = stand => {
    const xs = [], ys = [], add = p => { xs.push(p[0]); ys.push(p[1]); };
    for (let a = 0; a < 360; a += 5) { add(pt(RING + 24, a, 0)); add(pt(500, a, FACE + 30)); }
    if (stand !== false) [-1, 1].forEach(x => { [-1, 1].forEach(z => { add(W3(x * (FOOTX + 34), 0, z * (FOOTZ + 40))); }); add(W3(x * (PIVOT + 108), HC, 0)); });
    return { x0: Math.min(...xs) - 2, y0: Math.min(...ys) - 2, x1: Math.max(...xs) + 2, y1: Math.max(...ys) + 2 };
  };

  // ----- the picture, moving -----
  const LEAD = 45;                       // ms: the picture is told about a stroke this long before it sounds
  let artApi = null;
  function art(svg) {
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = drawing();
    const q = s => svg.querySelector(s), all = s => [...svg.querySelectorAll(s)];
    const mallets = { L: q('.bd-mallet.L'), R: q('.bd-mallet.R') }, shades = { L: q('.bd-shade.L'), R: q('.bd-shade.R') }, ripples = { L: q('.bd-ripple.L'), R: q('.bd-ripple.R') };
    const glow = q('.bd-glow'), marks = q('.bd-marks'), hand = q('.bd-hand'), sway = all('.bd-sway');
    let timers = [], rolling = 0;
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const still = node => node.getAnimations().forEach(a => a.cancel());
    const flash = (node, frames, ms, easing) => { still(node); return node.animate(frames, { duration: ms, easing: easing || 'ease-out' }); };
    // a mallet moved from where it waits to over a point of the head (right, up), `out` millimetres off it
    const place = (h, x, y, out, ms, ease) => {
      const from = D3(HOME[h][0], HOME[h][1], RIPE + LIFT), to = D3(x, y, RIPE + out);
      mallets[h].style.transition = `transform ${ms}ms ${ease}`;
      mallets[h].style.transform = `translate(${n(to[0] - from[0])}px, ${n(to[1] - from[1])}px)`;
      const k = out / LIFT;              // its shadow slides in under it as it comes down
      shades[h].style.transition = `transform ${ms}ms ${ease}, opacity ${ms}ms ${ease}`;
      shades[h].style.transform = `translate(${n(x - HOME[h][0] - 26 * (1 - k))}px, ${n(HOME[h][1] - y - 30 * (1 - k))}px)`;
      shades[h].style.opacity = 0.55 + 0.45 * (1 - k);
    };
    const wait = (h, ms) => place(h, HOME[h][0], HOME[h][1], LIFT, ms, 'ease-out');
    const setHand = on => {              // (the left hand puts its mallet down to stop the drum)
      hand.style.opacity = on ? 1 : 0; hand.style.transform = on ? 'none' : 'translate(-10px, 6px)';
      mallets.L.style.opacity = on ? 0 : 1; shades.L.style.visibility = on ? 'hidden' : '';
    };
    const tail = () => setup.mute ? 0.3 : 1;      // under the cloth the ring you see is short as well
    function ring(h, x, y, amp) {
      const r = ripples[h];
      r.setAttribute('cx', n(x)); r.setAttribute('cy', n(-y));
      r.style.transformOrigin = `${n(x)}px ${n(-y)}px`;
      flash(r, [{ opacity: Math.min(0.9, 0.25 + 0.65 * amp), transform: 'scale(.18)' }, { opacity: 0, transform: `scale(${n(1.2 + 0.9 * amp)})` }], 420 + 260 * amp);
    }
    const api = {
      stroke(s) {
        if (s.type === 'damp') {
          clearTimeout(rolling);
          setHand(true);
          [glow, marks].forEach(x => { still(x); x.style.transition = 'opacity 60ms linear'; x.style.opacity = 0; });
          wait('R', 220);
          later(() => setHand(false), 620);
          return;
        }
        const h = s.hand === 'L' ? 'L' : 'R', a = Math.min(1, s.amp), roll = s.type === 'roll', [x, y] = spotAt(s.zone, h, a);
        setHand(false);
        place(h, x, y, 0, LEAD, 'ease-in');
        later(() => {
          place(h, x, y, roll ? LIFT * 0.42 : LIFT, roll ? 85 : 230, 'ease-out');
          ring(h, x, y, roll ? a * 0.6 : a);
          // the drum swings away from the blow in its webbing, and back
          const d = (roll ? 0.5 : 1) * a * 13;      // millimetres
          sway.forEach(g => flash(g, [0, -1, 0.55, -0.28, 0.12, 0].map(k => ({ transform: `translate(${n(k * d * B[0])}px, ${n(k * d * B[1])}px)` })), roll ? 260 : 620, 'ease-in-out'));
          if (roll) {
            clearTimeout(rolling);
            [glow, marks].forEach(still);
            glow.style.transition = marks.style.transition = 'opacity 90ms linear';
            glow.style.opacity = 0.06 + 0.3 * a; marks.style.opacity = Math.min(1, 0.15 + 0.8 * a);
            // (when the strokes stop coming, the ring dies away by itself)
            rolling = setTimeout(() => { glow.style.transition = marks.style.transition = `opacity ${900 * tail()}ms ease-out`; glow.style.opacity = 0; marks.style.opacity = 0; ['L', 'R'].forEach(k => wait(k, 260)); }, 230);
            return;
          }
          clearTimeout(rolling);
          glow.style.opacity = marks.style.opacity = 0;
          flash(glow, [{ opacity: 0.08 + 0.36 * a }, { opacity: 0 }], (380 + 700 * a) * tail());
          flash(marks, [{ opacity: Math.min(1, 0.2 + 0.8 * a) }, { opacity: 0 }], (500 + 1000 * a) * tail());
        }, LEAD);
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        clearTimeout(rolling);
        glow.style.opacity = marks.style.opacity = 0;
        ['L', 'R'].forEach(h => wait(h, 280));
        setHand(false);
      },
      // other mallets picked up, or the cloth laid on or taken off
      set() {
        all('.bd-soft').forEach(g => { g.style.display = setup.mallets === 'hard' ? 'none' : ''; });
        all('.bd-hard').forEach(g => { g.style.display = setup.mallets === 'hard' ? '' : 'none'; });
        q('.bd-cloth').style.opacity = setup.mute ? 1 : 0;
      },
    };
    artApi = api;
    return api;
  }
  art.drawing = drawing;

  // ---------- the page: the two switches under the picture, the roll that lasts as long as it is held, the keys ----------
  let app = null, solid = null;
  const PADS = [
    { id: 'strike', label: 'Strike', key: 'z', mods: [], level: 0.82 },
    { id: 'roll', label: 'Roll', key: 'x', mods: ['roll'], len: 0.9, from: 0.4, level: 0.72 },
    { id: 'centre', label: 'Centre', key: 'c', mods: ['ct'], level: 0.86 },
    { id: 'edge', label: 'Edge', key: 'v', mods: ['ed'], level: 0.6 },
    { id: 'stop', label: 'Stop', key: 'b', mods: ['damp'] },
  ];
  const ROLL_ON = { mods: ['roll'], len: 0.42, level: 0.72, label: 'Roll' };      // a roll that is being held: a little more of it
  // Only ever called for the player (a press or a key): no rhythm sets the drum. `say`: it is said over the picture too.
  function setDrum(change, say) {
    const was = Object.assign({}, setup);
    if ('mallets' in change) setup.mallets = change.mallets === 'hard' ? 'hard' : 'soft';
    if ('mute' in change) setup.mute = !!change.mute;
    if (artApi) artApi.set();
    if (solid) { solid.model.set(setup); solid.kick(); }
    const row = document.getElementById('bdRow');
    if (row) {
      row.querySelectorAll('[data-mallets]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.mallets === setup.mallets)));
      row.querySelectorAll('[data-mute]').forEach(b => b.setAttribute('aria-checked', String((b.dataset.mute === '1') === setup.mute)));
    }
    if (!app || (was.mallets === setup.mallets && was.mute === setup.mute)) return;
    // (a bar already handed to the audio clock cannot change hands, so a rhythm that is going starts again)
    if (app.playing != null) app.play(app.playing);
    if (say) app.showTech(was.mallets !== setup.mallets ? (setup.mallets === 'hard' ? 'Hard mallets' : 'Soft mallets') : setup.mute ? 'Cloth on the head' : 'Cloth off', 1300);
  }
  function ready(a) {
    app = a;
    annotate(app.rhythms);
    const row = document.createElement('div');
    row.className = 'bd-row'; row.id = 'bdRow';
    row.innerHTML = `
      <div class="bd-cell"><span class="bd-label">Mallets <kbd>W</kbd></span>
        <div class="seg" role="radiogroup" aria-label="Mallets"><button type="button" role="radio" data-mallets="soft" title="Big balls of soft felt: deep and round">Soft</button><button type="button" role="radio" data-mallets="hard" title="A hard core under leather: a clear knock at the front of every note">Hard</button></div></div>
      <div class="bd-cell"><span class="bd-label">Cloth on the head <kbd>M</kbd></span>
        <div class="seg" role="radiogroup" aria-label="Cloth on the head"><button type="button" role="radio" data-mute="0" title="The drum rings freely">Off</button><button type="button" role="radio" data-mute="1" title="A cloth hung over the hoop: every note is short">On</button></div></div>`;
    document.getElementById('padRow').after(row);
    row.querySelectorAll('[data-mallets]').forEach(b => b.addEventListener('click', () => setDrum({ mallets: b.dataset.mallets }, true)));
    row.querySelectorAll('[data-mute]').forEach(b => b.addEventListener('click', () => setDrum({ mute: b.dataset.mute === '1' }, true)));

    // Roll: the button (or X) gives a short roll; kept down, the roll goes on until it is let go
    const rollPad = PADS.find(p => p.id === 'roll'), rollBtn = document.querySelector(`#padRow [data-p="${PADS.indexOf(rollPad)}"]`);
    let rollTimer = 0;
    const more = () => { app.strike(ROLL_ON); rollTimer = setTimeout(more, ROLL_ON.len * 1000 - 8); };
    const beginRoll = () => { clearTimeout(rollTimer); rollTimer = setTimeout(more, rollPad.len * 1000 - 8); };
    const endRoll = () => { clearTimeout(rollTimer); rollTimer = 0; };
    rollBtn.addEventListener('pointerdown', beginRoll);
    ['pointerup', 'pointercancel', 'blur'].forEach(t => window.addEventListener(t, endRoll));
    window.addEventListener('keydown', e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      const k = e.key.toLowerCase();
      if (k === 'w') { e.preventDefault(); setDrum({ mallets: setup.mallets === 'hard' ? 'soft' : 'hard' }, true); }
      else if (k === 'm') { e.preventDefault(); setDrum({ mute: !setup.mute }, true); }
      else if (k === rollPad.key) beginRoll();
    });
    window.addEventListener('keyup', e => { if (e.key.toLowerCase() === rollPad.key) endRoll(); });
    setDrum({});
  }

  OP.start({
    id: 'bass-drum', name: 'Bass drum', tempo: 80, hall: 0.7,
    rhythms: RHYTHMS, strokes, tech, voice, art, ready, pads: PADS,
    tipText: () => '',                   // (the examples have no words of their own: the page shows none while one plays, see index.html)
    setup, setDrum,                      // (for the console, and for testing: OrchestraPercussion.app.inst.setDrum({ mallets: 'hard' }))
    marks: { lv: 'lv', centre: 'centre', edge: 'edge' },
    under: { pp: 'pp', p: 'p', mp: 'mp', mf: 'mf', f: 'f', ff: 'ff' },
    hint: 'Keep <b>Roll</b> held down for a longer roll. <b>Stop</b> ends the ring.',
    ready3d: view => { solid = view; view.model.set(setup, true); view.kick(); },
    hint3d: 'Drag to turn it round. Press the head to play it.',
    settingsHtml: `<div class="sp-section">
        <h3>The drum</h3>
        <p class="sp-about">Where it is struck changes it. <b>Z</b> a little off the centre: the full sound, where players strike most. <b>C</b> the very centre: short and dry. <b>V</b> near the edge: thin, and it rings on. You can also press those places in the picture.</p>
        <p class="sp-about"><b>X</b> a roll: the mallets take turns on opposite sides of the head. Keep it held down and the roll goes on. A soft roll stays near the edge; a loud one comes in towards the middle.</p>
        <p class="sp-about"><b>B</b> stop it: an open hand laid on the head.</p>
        <p class="sp-about"><b>Mallets</b> (<b>W</b>): soft felt is deep and round. A hard mallet puts a clear knock at the front of every note, for quick or fierce music.</p>
        <p class="sp-about"><b>Cloth on the head</b> (<b>M</b>): a cloth hung over the hoop keeps every note short.</p>
        <p class="sp-about">How the drum is set is always up to you: every rhythm plays on the drum as you have set it.</p>
      </div>`,
    legend: [
      'A bass drum has no notes, so its music is written on <b>one line</b>. The drum rings for as long as its note is written: at a <b>rest</b>, the player stops it with a hand.',
      'A <b>little curved line</b> after a note means <i>let it ring</i> (l.v.): it rings on through the rests.',
      '<b>Three slashes</b> are a roll. A <b>hairpin</b> that opens: it grows louder. One that closes: it fades. <b>&gt;</b> is an accent.',
      'The letters under the notes say how loud: <b><i>pp</i></b> very soft, <b><i>p</i></b> soft, <b><i>mp</i></b> and <b><i>mf</i></b> in between, <b><i>f</i></b> loud, <b><i>ff</i></b> very loud. The words <i>edge</i> and <i>centre</i> say where on the head to play.',
    ],
    about: [
      'The bass drum is the biggest and lowest drum in the orchestra. This one is 36 inches across: a wooden shell with a head on each side, hung on elastic webbing inside a steel ring so that nothing touches it and it can ring freely. The ring turns, so the player can tilt the drum.',
      'It can be the loudest thing on the stage, but much of its work is soft: one quiet note that you feel more than hear, or a roll like far-off thunder. Listen for its great blows in the “Dies irae” of Verdi’s Requiem.',
    ],
  });
})();
