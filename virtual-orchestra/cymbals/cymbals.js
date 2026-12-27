// Virtual Cymbals: the orchestra's cymbals, which are two instruments on one page.
//   THE SUSPENDED CYMBAL  one 18-inch cymbal on a stand, played with a pair of soft yarn mallets: single strokes
//                         near the edge, strokes on the bell, and the long roll (the mallets take turns on
//                         opposite edges) that swells like a wave.
//   THE CRASH CYMBALS     a pair of 18-inch cymbals held by leather straps and clashed together, then held up
//                         to ring, or pulled in against the body to stop them.
// A switch under the picture goes from one to the other (key S). Each has its own ten rhythms and its own ways to
// strike; which one is out is always the player's choice, never a rhythm's.
// The page's frame is index.html; what all the orchestra's percussion share (reading and drawing a rhythm, playing
// it in time, the buttons and settings) is orchestra-percussion.js. How a rhythm is written is explained at the top
// of that file. The 3D models are percussion-3d/perc-cymbals.js.
//
// HOW LONG A CYMBAL RINGS is written the way orchestral parts write it: a note rings for as long as it is written,
// so a REST means "stop it" (a hand on the suspended cymbal, the pair pulled in against the body), unless the note
// has the little open tie of l.v. (let it ring), which carries it on through the rests.
(function () {
  'use strict';
  const OP = OrchestraPercussion;

  // which of the two is out. The page always opens on the suspended cymbal.
  const setup = { kind: 'sus' };

  // ---------- the rhythms: for each instrument five in 4/4 and five in 6/8, easy first ----------
  // roll = a roll (suspended cymbal only)   cresc / dim = it grows / it fades   lv = let it ring
  // pp p mp mf f ff = how loud (it stays that loud until the next one)   > = accent
  // bl = on the bell (written as an x)      bell, edge = the words only
  const RHYTHMS = [
    { set: 'sus', meter: '4/4', name: 'Let it ring', notes: 'h/lv h/lv' },
    { set: 'sus', meter: '4/4', name: 'Ring and stop', notes: 'q rq q rq' },
    { set: 'sus', meter: '4/4', name: 'Roll and strike', notes: 'h./roll,cresc,p q/>,f,lv' },
    { set: 'sus', meter: '4/4', name: 'Shimmer', notes: 'w/roll,pp' },
    { set: 'sus', meter: '4/4', name: 'On the bell', notes: 'e/bl,bell e/bl q/bl e/bl e/bl q/edge,lv' },
    { set: 'sus', meter: '6/8', name: 'Two big beats', notes: 'q./lv q./lv' },
    { set: 'sus', meter: '6/8', name: 'Soft, then loud', notes: 'q./p,lv q./f,lv' },
    { set: 'sus', meter: '6/8', name: 'Wave', notes: 'q./roll,cresc,p q./roll,dim,f' },
    { set: 'sus', meter: '6/8', name: 'Short notes', notes: 'e re re e e re' },
    { set: 'sus', meter: '6/8', name: 'Storm', notes: 'q./roll,cresc,mp q/>,ff re' },

    { set: 'crash', meter: '4/4', name: 'Let them ring', notes: 'h/lv h/lv' },
    { set: 'crash', meter: '4/4', name: 'Crash and stop', notes: 'q rq q rq' },
    { set: 'crash', meter: '4/4', name: 'Off the beat', notes: 'rq q rq q/lv' },
    { set: 'crash', meter: '4/4', name: 'Soft, soft, soft, loud', notes: 'q/p q q q/ff,lv' },
    { set: 'crash', meter: '4/4', name: 'Short and sharp', notes: 'e re e re e e q/>,lv' },
    { set: 'crash', meter: '6/8', name: 'Two big beats', notes: 'q./lv q./lv' },
    { set: 'crash', meter: '6/8', name: 'Skipping', notes: 'q e q e' },
    { set: 'crash', meter: '6/8', name: 'Soft, then loud', notes: 'q./p,lv q./f,lv' },
    { set: 'crash', meter: '6/8', name: 'Short notes', notes: 'e re re e e re' },
    { set: 'crash', meter: '6/8', name: 'Grand finish', notes: 'e/> e/> e/> q./ff,lv' },
  ];
  RHYTHMS.forEach((r, i) => { r.slot = i % 10; });

  // ---------- what one written note turns into ----------
  // How loud each dynamic is (1 = as loud as it goes), and how many strokes a second a roll has: a big cymbal
  // answers slowly, so its roll is slower than a drum's.
  const LEVEL = { pp: 0.2, p: 0.34, mp: 0.5, mf: 0.66, f: 0.86, ff: 1.04 };
  const DYNAMICS = Object.keys(LEVEL);
  const ROLL_RATE = 11;
  // Worked out once for every example: how loud each note is (a dynamic lasts until the next one), where a hairpin
  // is heading, and whether the note is stopped when it ends (the next thing is a rest, and it has no l.v.).
  function annotate(rhythms) {
    rhythms.forEach(r => {
      let level = LEVEL.mf;
      r.events.forEach((e, i) => {
        if (e.rest) return;
        const dyn = DYNAMICS.find(d => e.mods.has(d));
        if (dyn) level = LEVEL[dyn];
        e.kind = r.set;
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
  // Single strokes, each `at` seconds after the note begins. The suspended cymbal's two mallets take turns, the
  // right one first in a bar. A stroke of type 'damp' is not a stroke at all: it is the ring being stopped.
  let lastHand = 'L', lastAt = Infinity;
  const other = h => h === 'L' ? 'R' : 'L';
  function strokes(e, dur, amp, lib) {
    const kind = e.kind || (e.pad && e.pad.kind) || setup.kind, out = [];
    if (e.mods.has('damp')) return [{ at: 0, type: 'damp', kind }];
    let level = e.pad ? e.pad.level || 0.72 : e.lvl == null ? amp : e.lvl;
    if (e.mods.has('>')) level = Math.min(1.14, level * 1.2 + 0.04);
    if (kind === 'crash') {
      out.push({ at: 0, type: 'crash', kind, amp: level });
      if (e.mods.has('short')) out.push({ at: 0.16, type: 'damp', kind });
    } else {
      if (!e.pad && e.at <= lastAt) lastHand = 'L';              // a new bar (or a new rhythm): the right mallet begins
      if (!e.pad) lastAt = e.at;
      if (e.mods.has('roll')) {
        const count = Math.max(3, Math.round(dur * ROLL_RATE));
        const from = e.pad ? e.pad.from || level : level, to = e.pad ? level : e.lvlTo == null ? level : e.lvlTo;
        for (let k = 0; k < count; k++) {
          lastHand = other(lastHand);
          out.push({ at: k * dur / count, type: 'roll', kind, k, hand: lastHand, zone: 'edge',
            amp: (from + (to - from) * (count > 1 ? k / (count - 1) : 1)) * (0.94 + 0.12 * lib.rand()) });
        }
      } else {
        lastHand = other(lastHand);
        out.push({ at: 0, type: 'hit', kind, hand: lastHand, zone: e.mods.has('bl') ? 'bell' : 'edge', amp: level });
      }
    }
    if (e.damp) out.push({ at: dur, type: 'damp', kind });
    return out;
  }
  const tech = e => {
    const kind = e.kind || (e.pad && e.pad.kind) || setup.kind;
    if (e.mods.has('damp')) return kind === 'crash' ? 'Stopped against the body' : 'Stopped with the hand';
    if (kind === 'crash') return e.mods.has('short') ? 'Crash and stop' : (e.pad ? e.pad.level : e.lvl) <= LEVEL.p ? 'Soft crash' : 'Crash';
    if (e.mods.has('roll')) return e.mods.has('cresc') ? 'Roll, growing' : e.mods.has('dim') ? 'Roll, fading' : 'Roll';
    return e.mods.has('bl') ? 'On the bell' : e.pad ? 'Near the edge' : '';
  };

  // ---------- the sound ----------
  // Nothing is recorded: the sound is worked out as numbers.
  //
  // A cymbal is a thin bronze plate, and a plate rings in about a thousand ways at once, none in tune with another:
  // a few slow, low ones that hum, hundreds in the middle that clang, and a mist of very high ones that hiss. What
  // makes it a cymbal is how these come and go:
  //   - struck softly with a yarn mallet, only the low and middle ones sound: a dark "boom";
  //   - the harder it is driven, the more the plate passes that energy UP to the high ones, a moment after the
  //     stroke: the sound opens into a bright wash. That is why a roll that grows gets brighter as well as louder;
  //   - the high ones die away in a second or two, the low ones hum on for many seconds;
  //   - two cymbals clashed together are bright at once: metal on metal.
  // So the cymbal here is TWELVE BANDS of ringing, low to high, each a looped sound made of that band's many tones
  // (stemsFor), each with its own loudness that every stroke pushes up and that then dies away at the band's own
  // speed (excite). Strokes ADD to what is ringing, as on the real thing, so a roll is nothing special: it is
  // strokes. On top comes the short sound of the blow itself (a mallet's thud, the clash of the edges).
  // Stopping the cymbal (damp) pulls every band down in a few hundredths of a second.
  let voiceApi = null;
  const STEMS = {};                      // the looped bands, kept for as long as the page is open
  function voice(lib) {
    const sr = lib.sr, N = 131072, TURN = 2 * Math.PI, rand = lib.rand;
    // the bands, in Hz: about two to an octave. A cymbal has roughly one way of ringing every 16 Hz, all the way up.
    const EDGES = [90, 200, 350, 560, 900, 1400, 2200, 3300, 5000, 7000, 9500, 12500, 16500];
    const MID = EDGES.slice(0, -1).map((lo, k) => Math.sqrt(lo * EDGES[k + 1]));
    const COUNT = EDGES.slice(0, -1).map((lo, k) => Math.max(6, Math.round((EDGES[k + 1] - lo) / 15.6)));
    // a number for every band, read off a curve that is given at a few pitches: [[Hz, value], …]
    const across = points => MID.map(fq => {
      if (fq <= points[0][0]) return points[0][1];
      for (let i = 1; i < points.length; i++) if (fq <= points[i][0]) {
        const [f0, v0] = points[i - 1], [f1, v1] = points[i];
        return v0 + (v1 - v0) * Math.log(fq / f0) / Math.log(f1 / f0);
      }
      return points[points.length - 1][1];
    });
    // seconds for a band to fall to about a third: the low hum lasts, the hiss is soon gone
    const DECAY = {
      sus: across([[150, 2.3], [450, 2.0], [1000, 1.6], [2000, 1.35], [4000, 1.15], [7000, 0.72], [11000, 0.42], [14500, 0.3]]),
      crash: across([[150, 2.0], [450, 1.8], [1000, 1.5], [2000, 1.3], [4000, 1.15], [7000, 0.75], [11000, 0.45], [14500, 0.32]]),
    };
    const STOP = across([[150, 0.07], [1000, 0.055], [4000, 0.042], [14000, 0.03]]);      // the same, under a hand
    const OUT = { sus: 1.55, crash: 1.3 };                                                  // how loud the whole cymbal is
    // What a stroke gives each band. w: at full strength. p: how fast that falls away for softer strokes (the high
    // bands need a hard stroke). rise: how long the band takes to answer, in seconds: a soft mallet starts the low
    // tones at once and the bright wash blooms after it; `quick`: how much sooner for the hardest stroke.
    const HIT = {
      w: across([[130, 0.4], [270, 0.62], [450, 0.78], [700, 0.8], [1800, 0.72], [4000, 0.8], [6000, 0.66], [8200, 0.52], [11000, 0.38], [14500, 0.26]]),
      p: across([[150, 0.9], [700, 1.0], [1800, 1.12], [4000, 1.4], [8000, 1.8], [14000, 2.2]]),
      rise: across([[150, 0.006], [700, 0.009], [1800, 0.035], [2700, 0.1], [6000, 0.2], [14000, 0.27]]),
      quick: across([[700, 0], [1800, 0.012], [2700, 0.05], [6000, 0.11], [14000, 0.15]]),
    };
    // two cymbals clashed: metal on metal, bright at once, and brightest in the middle of the hiss
    const CLASH = {
      w: across([[130, 0.2], [270, 0.35], [450, 0.5], [1100, 0.72], [2700, 0.98], [4000, 1.12], [6000, 1.25], [8200, 1.15], [11000, 0.95], [14500, 0.65]]),
      p: across([[150, 1.5], [700, 1.4], [1800, 1.2], [4000, 1.15], [8000, 1.25], [14000, 1.45]]),
      rise: across([[150, 0.004], [4000, 0.006], [14000, 0.011]]),
      quick: MID.map(() => 0),
    };
    const OPENS = across([[900, 0], [1800, 0.25], [4000, 0.7], [8000, 1.1], [14000, 1.4]]);   // a cymbal already ringing hard passes more of a stroke up to the high bands
    const ROLL = 0.32;                               // one stroke of a roll, beside a single stroke
    const ON_BELL = across([[150, 0.3], [1000, 0.28], [4000, 0.15], [14000, 0.05]]);
    const HUM = MID.map((fq, k) => fq > 350 && fq < 2200 ? k : -1).filter(k => k >= 0);      // the bands that say how hard it is ringing

    // ----- the looped bands -----
    // One band's tones are written straight into a spectrum, each with its own strength and a chance phase, and
    // turned into sound in one step (an inverse Fourier transform). A sound made that way repeats exactly, so it
    // loops with no seam.
    let cosT = null, sinT = null;
    function transform(re, im) {
      const n = re.length;
      if (!cosT) { cosT = new Float64Array(n / 2); sinT = new Float64Array(n / 2); for (let i = 0; i < n / 2; i++) { cosT[i] = Math.cos(TURN * i / n); sinT[i] = Math.sin(TURN * i / n); } }
      for (let i = 1, j = 0; i < n; i++) {
        let bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
      }
      for (let len = 2; len <= n; len <<= 1) {
        const half = len >> 1, step = n / len;
        for (let i = 0; i < n; i += len) for (let k = 0, m = 0; k < half; k++, m += step) {
          const wr = cosT[m], wi = sinT[m], a = i + k, b = a + half;
          const xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr;
          re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
        }
      }
    }
    // the tones of band k of one plate (`scale`: a plate whose every tone is that much higher)
    function tonesOf(k, scale) {
      const lo = EDGES[k], hi = EDGES[k + 1], last = k === MID.length - 1, list = [];
      for (let i = 0; i < COUNT[k]; i++) {
        const fq = lo + (hi - lo) * rand();
        let a = 0.35 + 0.65 * rand();
        if (k === 0) a *= Math.pow(fq / hi, 0.8);                // the very lowest hardly sound
        if (last) a *= Math.pow(lo / fq, 1.4);
        list.push([fq * scale, a]);
        // a plate is never perfectly round, so each low tone has a twin a hair higher: the two beat slowly
        if (hi <= 2200) list.push([fq * scale * (1.0012 + 0.005 * rand()), a * (0.55 + 0.4 * rand())]);
      }
      return list;
    }
    function loop(tones) {
      const re = new Float64Array(N), im = new Float64Array(N);
      tones.forEach(([fq, a]) => {
        const k = Math.round(fq * N / sr);
        if (k < 1 || k >= N / 2) return;
        const ph = rand() * TURN, c = a * Math.cos(ph), s = a * Math.sin(ph);
        re[k] += c; im[k] += s; re[N - k] += c; im[N - k] -= s;
      });
      transform(re, im);
      let sum = 0;
      for (let i = 0; i < N; i++) sum += re[i] * re[i];
      const g = 0.1 / Math.sqrt(sum / N);                                // every band as strong as the next: the strokes set the balance
      let buf;
      try { buf = new AudioBuffer({ length: N, sampleRate: sr, numberOfChannels: 1 }); }
      catch (e) { if (!lib.ctx) throw e; buf = lib.ctx.createBuffer(1, N, sr); }
      const d = buf.getChannelData(0);
      for (let i = 0; i < N; i++) d[i] = re[i] * g;
      return buf;
    }
    function stemsFor(kind) {
      if (STEMS[kind]) return STEMS[kind];
      // (the pair: two plates, never quite the same, so one is a little lower and one a little higher)
      return STEMS[kind] = MID.map((fq, k) => loop(kind === 'sus' ? tonesOf(k, 1) : tonesOf(k, 0.985).concat(tonesOf(k, 1.032))));
    }
    stemsFor('sus');
    // (the pair's are made a moment later, so the page is not held up twice over; sooner, if they are asked for)
    if (typeof setTimeout === 'function') setTimeout(() => { try { stemsFor('crash'); } catch (e) { /* made when first played */ } }, 700);

    // ----- the blow itself -----
    const made = (seconds, peak, fill) => { const d = lib.data(seconds); fill(d); return lib.buffer(d, peak); };
    // a ball of yarn on bronze: a soft thud, hardly any click
    const thud = made(0.25, 0.5, d => { lib.noise(d, 1, 0.014, { f: 240, q: 1 }); lib.noise(d, 0.32, 0.006, { f: 1300, q: 0.7 }); });
    const tock = made(0.2, 0.4, d => { lib.noise(d, 1, 0.006, { f: 900, q: 1.2 }); lib.noise(d, 0.4, 0.003, { f: 2600, q: 0.8 }); });
    // two edges meeting: the lower edges first, the rest a hundredth of a second later (players do this on purpose:
    // plates brought together flat trap the air between them and choke)
    const clash = made(0.5, 0.8, d => [0, 0.011].forEach((at, i) => {
      const g = i ? 1 : 0.55;
      lib.noise(d, 0.9 * g, 0.005, { at }); lib.noise(d, 0.8 * g, 0.03, { at, f: 6800, q: 0.6 });
      lib.noise(d, 0.6 * g, 0.055, { at, f: 3300, q: 0.8 }); lib.noise(d, 0.35 * g, 0.03, { at, f: 900, q: 1 });
    }));
    // the edges only just touching: a thin "tsing"
    const zing = made(0.5, 0.4, d => { lib.noise(d, 0.6, 0.06, { f: 7500, q: 0.7 }); lib.noise(d, 0.5, 0.09, { f: 4200, q: 0.9 }); });
    // the bell of the cymbal is thick and small, and rings almost like a real bell: a few clear tones
    const bell = made(3.4, 0.5, d => {
      [[415, 0.5, 1.6], [742, 1, 1.5], [1188, 0.7, 1.2], [1730, 0.5, 0.9], [2390, 0.33, 0.7], [3160, 0.2, 0.5], [4100, 0.1, 0.35]].forEach(([fq, a, tau]) => {
        lib.sine(d, fq, a, tau, { rise: 0.004 });
        lib.sine(d, fq * (1.003 + 0.002 * rand()), a * 0.6, tau * 0.9, { rise: 0.004 });
      });
      const tail = Math.floor(1.1 * sr);
      for (let i = 0; i < tail; i++) d[d.length - 1 - i] *= i / tail;
    });

    // ----- a cymbal that is ringing -----
    // One for each output it is played into (a rhythm's, or the free strokes'): the looped bands, each through its
    // own volume. A band's volume moves in smooth curves only (towards a level, then away to nothing), and what it
    // is at any moment is kept here as well (segs), so a new stroke can add to what is really there.
    const bodies = [];
    function kill(b) {
      if (b.dead) return;
      b.dead = true;
      b.srcs.forEach(s => { try { s.stop(); } catch (e) { /* never started */ } });
      try { b.sum.disconnect(); } catch (e) { /* gone already */ }
      const i = bodies.indexOf(b);
      if (i >= 0) bodies.splice(i, 1);
    }
    function bodyFor(kind, out) {
      const ctx = lib.ctx;
      let b = bodies.find(x => x.kind === kind && x.out === out && x.ctx === ctx);
      if (b) return b;
      const sum = ctx.createGain();
      sum.gain.value = OUT[kind];
      sum.connect(out);
      b = { kind, out, ctx, sum, srcs: [], bands: [], last: 0, dead: false };
      stemsFor(kind).forEach((buf, k) => {
        const src = ctx.createBufferSource(), g = ctx.createGain();
        src.buffer = buf; src.loop = true;
        src.playbackRate.value = 0.992 + 0.016 * rand();
        g.gain.value = 0;
        src.connect(g); g.connect(sum);
        src.start(0, rand() * 2.6);
        b.srcs.push(src);
        b.bands.push({ g, tau: DECAY[kind][k], segs: [] });
      });
      bodies.push(b);
      while (bodies.length > 4) kill(bodies[0]);
      return b;
    }
    const segAt = (band, t) => { for (let i = band.segs.length - 1; i >= 0; i--) if (band.segs[i].t0 <= t) return band.segs[i]; return null; };
    // a band's volume at time t
    function levelAt(band, t) {
      const s = segAt(band, t);
      if (!s) return 0;
      if (t < s.tEnd) return s.target + (s.v0 - s.target) * Math.exp(-(t - s.t0) / s.tc);
      const top = s.target + (s.v0 - s.target) * Math.exp(-(s.tEnd - s.t0) / s.tc);
      return top * Math.exp(-(t - s.tEnd) / band.tau);
    }
    // where it is, or (still on its way up from the last stroke) where it was going
    function headingAt(band, t) { const s = segAt(band, t); return s && t < s.tEnd && s.want != null ? s.want : levelAt(band, t); }
    function turn(band, t, target, tc, tEnd, want) {
      const p = band.g.gain, v0 = levelAt(band, t);
      while (band.segs.length && band.segs[band.segs.length - 1].t0 >= t) band.segs.pop();
      band.segs.push({ t0: t, v0, target, tc, tEnd, want });
      if (band.segs.length > 32) band.segs.shift();
      p.cancelScheduledValues(t);
      p.setTargetAtTime(target, t, tc);
      if (tEnd < Infinity) p.setTargetAtTime(0, tEnd, band.tau);
    }
    // a stroke: each band is pushed up by `adds`, as energy on top of what is ringing, over `rises` seconds
    // (a curve that closes nine tenths of the gap in that time; then the band is left to die away). A plate can
    // only ring so hard, however often it is struck: no band goes far past what one full stroke gives it (`full`).
    function excite(body, t, adds, rises, full) {
      body.bands.forEach((band, k) => {
        if (adds[k] < 1e-4) return;
        const cur = levelAt(band, t), base = headingAt(band, t), rise = Math.max(0.003, rises[k]);
        const want = Math.max(cur, Math.min(Math.sqrt(base * base + adds[k] * adds[k]), 1.25 * full[k]));
        turn(band, t, cur + (want - cur) / 0.9, rise / 2.3, t + rise, want);
      });
      body.last = Math.max(body.last, t);
    }
    // the ring is stopped. (A rhythm that is under way in another output has its strokes with the clock already:
    // it is left alone.)
    function damp(t, out) {
      bodies.forEach(body => {
        if (body.out !== out && body.last > t + 0.02) return;
        body.bands.forEach((band, k) => turn(band, t, 0, STOP[k], Infinity));
        if (body.out === out) body.last = t;
      });
      lib.choke(t, 'cymbal-bell', 0.04);
    }
    // a cymbal that has rung right out is put away (its loops would otherwise go round for ever)
    let tidying = 0;
    function tidy() {
      if (typeof OfflineAudioContext !== 'undefined' && lib.ctx instanceof OfflineAudioContext) return;
      clearTimeout(tidying);
      tidying = setTimeout(() => {
        const now = lib.ctx.currentTime;
        bodies.slice().forEach(b => { if (now > b.last + 0.5 && b.bands.every(band => levelAt(band, now) < 2e-4)) kill(b); });
        if (bodies.length) tidy();
      }, 4000);
    }

    const api = {
      stroke(s, t) {
        const ctx = lib.ctx;
        t = Math.max(t, ctx.currentTime);
        if (s.type === 'damp') { damp(t, lib.out); return; }
        const kind = s.kind === 'crash' ? 'crash' : 'sus', body = bodyFor(kind, lib.out), a = Math.min(1.15, Math.max(0.05, s.amp));
        const hum = HUM.reduce((sum, k) => sum + levelAt(body.bands[k], t), 0) / HUM.length;      // how hard it is ringing already
        if (kind === 'crash') {
          excite(body, t, CLASH.w.map((w, k) => w * Math.pow(a, CLASH.p[k]) * (1 + 0.4 * OPENS[k] * hum)), CLASH.rise, CLASH.w);
          if (a > 0.42) lib.fire(clash, t - 0.011, { gain: 0.55 * Math.pow(a, 1.3) });
          else { lib.fire(zing, t, { gain: 1.1 * a }); lib.fire(clash, t - 0.011, { gain: 0.3 * a }); }
        } else {
          const soft = s.type === 'roll' ? ROLL : 1, bellStroke = s.zone === 'bell';
          excite(body, t,
            HIT.w.map((w, k) => w * Math.pow(a, HIT.p[k]) * soft * (bellStroke ? ON_BELL[k] : 1) * (1 + OPENS[k] * hum)),
            HIT.rise.map((r, k) => r - HIT.quick[k] * Math.min(1, a)), HIT.w);
          if (bellStroke) {
            lib.choke(t, 'cymbal-bell', 0.25);
            lib.fire(tock, t, { gain: 0.5 * a });
            lib.fire(bell, t, { gain: 0.8 * a, group: 'cymbal-bell' });
          } else lib.fire(thud, t, { gain: (s.type === 'roll' ? 0.22 : 0.5) * a });
        }
        tidy();
      },
      // the other instrument is taken up: what was ringing fades quickly and is put away
      hush() {
        if (!lib.ctx) return;
        const now = lib.ctx.currentTime;
        bodies.slice().forEach(b => { b.sum.gain.setTargetAtTime(0, now, 0.05); setTimeout(() => kill(b), 450); });
        lib.choke(now, 'cymbal-bell', 0.05);
      },
      levels: () => bodies.map(b => b.bands.map(band => +levelAt(band, lib.ctx.currentTime).toFixed(3))),   // (for testing)
    };
    voiceApi = api;
    return api;
  }

  // ---------- the pictures ----------
  // Both instruments are drawn from the same cymbal: its real profile in millimetres (an 18-inch cymbal: the bow
  // rising gently from the edge, then the bell), seen by a camera that is told where it stands. A cymbal is round,
  // so every ring of it is an ellipse in the picture; `mapOf` works out which ellipse, for a plate held any way
  // round, and the plate is painted ring by ring: its bronze, the fine grooves the lathe leaves, the bright streaks
  // those grooves throw back at a lamp, the bell.
  const n = v => Math.round(v * 10) / 10;
  const rad = a => a * Math.PI / 180;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const W = 460, H = 400;                // the picture
  const RIM = 228.6;                     // an 18-inch cymbal's radius, mm
  const JOIN = 66;                       // where the bow meets the bell
  // [radius, height above the edge] from the edge in to the hole
  const PROFILE = [[RIM, 0], [205, 4.2], [175, 9.6], [145, 14.8], [115, 19.6], [88, 23.6], [JOIN, 26.6], [60, 30.4], [53, 37], [44, 44], [33, 50], [20, 54.5], [9, 56.5], [5.5, 56.8]];
  const TOP = 56.8;
  function heightAt(r) {
    for (let i = 1; i < PROFILE.length; i++) if (r >= PROFILE[i][0]) {
      const [r0, h0] = PROFILE[i - 1], [r1, h1] = PROFILE[i];
      return h1 + (h0 - h1) * (r - r1) / (r0 - r1);
    }
    return TOP;
  }
  // a camera a long way off: `az` degrees round to the right, `el` degrees up. cam(point) = where it is in the picture
  function cameraOf(az, el) {
    const a = rad(az), e = rad(el), ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
    const ex = [ca, 0, -sa], up = [-sa * se, ce, -ca * se];
    const cam = p => [dot(p, ex), -dot(p, up)];
    cam.to = [sa * ce, se, ca * ce];
    return cam;
  }
  // a plate in the picture: its middle C (mm), the way its bell points (b), and a direction (hint) its own "angle 0"
  // lies along (angles then go round the way a clock's hands do, for a plate seen bell-side up from in front).
  // S = pixels to a millimetre, O = where the world's middle is in the picture.
  function mapOf(C, b, hint, cam, S, O) {
    const bb = unit(b), d = dot(hint, bb), u = unit([hint[0] - d * bb[0], hint[1] - d * bb[1], hint[2] - d * bb[2]]), w = cross(u, bb);
    const pr = v => { const q = cam(v); return [S * q[0], S * q[1]]; };
    const c0 = pr(C), U = pr(u), Wv = pr(w), B = pr(bb), c = [O[0] + c0[0], O[1] + c0[1]];
    // (the ellipse that a circle of radius 1 becomes: its two half-widths, and how far it is turned)
    const E = (U[0] + Wv[1]) / 2, F = (U[0] - Wv[1]) / 2, G = (U[1] + Wv[0]) / 2, Hh = (U[1] - Wv[0]) / 2;
    const Q = Math.hypot(E, Hh), Rr = Math.hypot(F, G), a1 = Math.atan2(G, F), a2 = Math.atan2(Hh, E);
    return {
      c, B, kx: Q + Rr, ky: Math.abs(Q - Rr), rot: (a2 + a1) / 2 * 180 / Math.PI,
      sweep: U[0] * Wv[1] - U[1] * Wv[0] > 0 ? 1 : 0, outer: dot(bb, cam.to) > 0,
      // the point at radius r, angle th (degrees), height h
      pt(r, th, h) { const cs = Math.cos(rad(th)), sn = Math.sin(rad(th)); return [c[0] + r * (cs * U[0] + sn * Wv[0]) + h * B[0], c[1] + r * (cs * U[1] + sn * Wv[1]) + h * B[1]]; },
      at(h) { return [c[0] + h * B[0], c[1] + h * B[1]]; },
    };
  }
  const ringAt = (m, r, h, attrs) => {
    const [cx, cy] = m.at(h);
    return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(r * m.kx)}" ry="${n(r * m.ky)}"${Math.abs(m.rot) > 0.05 ? ` transform="rotate(${n(m.rot)} ${n(cx)} ${n(cy)})"` : ''} ${attrs}/>`;
  };
  const ring = (m, r, attrs) => ringAt(m, r, heightAt(r), attrs);
  // a slice of the plate between two radii and two angles (less than half a turn)
  const slice = (m, r0, r1, t0, t1, attrs) => {
    const h0 = heightAt(r0), h1 = heightAt(r1), p = (r, t, h) => m.pt(r, t, h).map(n).join(',');
    const arc = (r, to, sweep) => `A${n(r * m.kx)},${n(r * m.ky)} ${n(m.rot)} 0 ${sweep} ${to}`;
    return `<path d="M${p(r0, t0, h0)}L${p(r1, t0, h1)}${arc(r1, p(r1, t1, h1), m.sweep)}L${p(r0, t1, h0)}${arc(r0, p(r0, t0, h0), 1 - m.sweep)}Z" ${attrs}/>`;
  };

  const BRONZE = { deep: '#8a6418', dark: '#ad862b', mid: '#d0a848', lite: '#e8c972', pale: '#f8e8b0', line: '#5c410c' };
  // One plate. o: { id (for its paints), lite (the small pictures: fewer rings), streak (the angle its brightest
  // streak lies along), shade ([x, y]: the way its bronze darkens across the picture) }
  function plateArt(m, o) {
    const id = o.id, lite = !!o.lite, sh = o.shade || [0, -1], ext = RIM * Math.max(m.kx, m.ky) * 0.92;
    let s = `<defs><linearGradient id="${id}Face" gradientUnits="userSpaceOnUse" x1="${n(m.c[0] + sh[0] * ext)}" y1="${n(m.c[1] + sh[1] * ext)}" x2="${n(m.c[0] - sh[0] * ext)}" y2="${n(m.c[1] - sh[1] * ext)}">
        <stop offset="0" stop-color="${m.outer ? '#a88128' : '#96711f'}"/><stop offset=".34" stop-color="${m.outer ? BRONZE.mid : '#c19a3c'}"/><stop offset=".66" stop-color="${m.outer ? BRONZE.lite : '#dcbb62'}"/><stop offset="1" stop-color="${m.outer ? '#c9a142' : '#b8902f'}"/></linearGradient></defs>`;
    // the bronze, a little darker towards the edge, and the edge itself
    s += ring(m, RIM, `fill="url(#${id}Face)" stroke="${BRONZE.line}" stroke-width="1.1"`);
    s += ring(m, 216, `fill="none" stroke="${BRONZE.deep}" stroke-width="${n(15 * m.ky + 3)}" opacity=".13"`);
    s += ring(m, 150, `fill="none" stroke="${BRONZE.pale}" stroke-width="${n(34 * m.ky + 5)}" opacity=".1"`);
    // the streaks of light across the bow (each a fan of thinner and thinner slices), and the darker quarters between
    const fan = (r0, r1, mid, widths, attrs) => widths.map(w => slice(m, r0, r1, mid - w, mid + w, attrs)).join('');
    const A = o.streak == null ? -115 : o.streak;
    [A + 90, A - 90].forEach(a => { s += fan(JOIN + 3, RIM - 2, a, [36, 23, 12], `fill="${BRONZE.line}" opacity=".05"`); });
    s += fan(JOIN + 3, RIM - 2, A, [21, 14, 8.5, 4.5, 2], `fill="#fff6cf" opacity=".1"`);
    s += fan(JOIN + 3, RIM - 2, A + 180, [17, 10, 5, 2], `fill="#fff6cf" opacity=".075"`);
    s += fan(JOIN + 3, RIM - 2, A + 62, [9, 4], `fill="#fff6cf" opacity=".05"`);
    // the lathe's grooves
    let grooves = '';
    for (let r = 76, i = 0; r < 224; r += lite ? 17 : 5.6, i++) grooves += ring(m, r, `stroke-opacity="${i % 3 === 0 ? 0.34 : i % 3 === 1 ? 0.16 : 0.24}"`);
    s += `<g fill="none" stroke="${BRONZE.line}" stroke-width="${lite ? 0.9 : 0.6}">${grooves}</g>`;
    if (!lite) { let glints = ''; for (let r = 79; r < 224; r += 11.2) glints += ring(m, r, ''); s += `<g fill="none" stroke="#fff4c4" stroke-width=".5" opacity=".28">${glints}</g>`; }
    s += ring(m, RIM - 2.6, `fill="none" stroke="${BRONZE.pale}" stroke-width=".8" opacity=".55"`);
    const LEVELS = [];
    for (let r = JOIN; r > 6; r -= 3.4) LEVELS.push([r, heightAt(r)]);
    const tone = (from, to, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(from.slice(i, i + 2), 16) * (1 - k) + parseInt(to.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
    if (m.outer) {
      // the bell, standing up out of the bow: each ring of it in front of the one below
      s += ring(m, JOIN + 2.5, `fill="none" stroke="${BRONZE.line}" stroke-width="2.4" opacity=".3"`);
      LEVELS.forEach(([r, h], i) => { s += ringAt(m, r, h, `fill="${tone('#b0882a', '#f3dc96', Math.pow(i / (LEVELS.length - 1), 0.85))}"${i === 0 ? ` stroke="${BRONZE.deep}" stroke-width=".7"` : ''}`); });
      if (!lite) [52, 38, 25].forEach(r => { s += ring(m, r, `fill="none" stroke="${BRONZE.line}" stroke-width=".55" opacity=".3"`); });
      s += fan(11, 58, A, [20, 11, 5], `fill="#fffbe6" opacity=".2"`) + fan(11, 58, A + 180, [13, 6], `fill="#fffbe6" opacity=".12"`);
      s += ringAt(m, 5.5, TOP, `fill="#33240a"`);
    } else {
      // the bell from inside: a hollow. Only what shows through its mouth is drawn, deeper rings further in.
      const [mx, my] = m.at(heightAt(JOIN));
      s += `<clipPath id="${id}Mouth"><ellipse cx="${n(mx)}" cy="${n(my)}" rx="${n(JOIN * m.kx)}" ry="${n(JOIN * m.ky)}" transform="rotate(${n(m.rot)} ${n(mx)} ${n(my)})"/></clipPath>`;
      s += `<g clip-path="url(#${id}Mouth)">` + LEVELS.map(([r, h], i) => ringAt(m, r, h, `fill="${tone('#7a5712', '#c39e49', Math.pow(i / (LEVELS.length - 1), 0.8))}"`)).join('') + '</g>';
      s += ring(m, JOIN, `fill="none" stroke="${BRONZE.pale}" stroke-width=".9" opacity=".5"`);
    }
    return s;
  }

  // ----- the suspended cymbal: on its stand, seen from the player's side and a little above -----
  const SUS = { az: 0, el: 19.3, S: 0.7524, O: [230, 156] };
  const LIFT = 27;                       // how far over the cymbal a mallet waits
  // Where the mallets are: each one's head waits over the place it strikes (on the bow, towards the player's side),
  // its handle runs down and out to the hand. `touch` is the place on the cymbal, `home` the middle of the head as
  // it waits, `butt` the handle's end, `bell` how far it must move to strike the bell.
  function malletSpots() {
    const m = mapOf([0, 0, 0], [0, 1, 0], [1, 0, 0], cameraOf(SUS.az, SUS.el), SUS.S, SUS.O), out = {};
    [['R', 28], ['L', 152]].forEach(([hand, th]) => {
      const touch = m.pt(170, th, heightAt(170)), bellAt = m.pt(41, hand === 'R' ? 38 : 142, heightAt(41)), side = hand === 'R' ? 1 : -1;
      out[hand] = { touch, home: [touch[0], touch[1] - 11 - LIFT], butt: [touch[0] + side * 88, touch[1] + 158], bell: [bellAt[0] - touch[0], bellAt[1] - touch[1]] };
    });
    return out;
  }
  function susScene(o) {
    const id = o.id, lite = !!o.lite, full = !lite, HGT = o.standH || 900, S = SUS.S, O = SUS.O, EL = o.el || SUS.el;
    const cam = cameraOf(SUS.az, EL), m = mapOf([0, 0, 0], [0, 1, 0], [1, 0, 0], cam, S, O);
    const P = (x, y, z) => { const q = cam([x, y, z]); return [O[0] + S * q[0], O[1] + S * q[1]]; };
    const K = Math.sin(rad(EL));
    // an upright tube of the stand, from height y0 down to y1 (mm from the cymbal's edge; down is minus)
    const tube = (y0, y1, r, paint) => {
      const [x, a] = P(0, y0, 0), b = P(0, y1, 0)[1], w = S * r;
      return `<rect x="${n(x - w)}" y="${n(a)}" width="${n(2 * w)}" height="${n(b - a)}" fill="url(#${id}${paint})" stroke="#3d444c" stroke-width=".9"/><ellipse cx="${n(x)}" cy="${n(b)}" rx="${n(w)}" ry="${n(w * K)}" fill="url(#${id}${paint})" stroke="#3d444c" stroke-width=".9"/>`;
    };
    // a collar that clamps one tube in the next, with the wing bolt that tightens it
    const clamp = y => {
      const [x, a] = P(0, y, 0), w = S * 19, h = S * 34 * Math.cos(rad(EL));
      return `<rect x="${n(x - w)}" y="${n(a)}" width="${n(2 * w)}" height="${n(h)}" rx="${n(S * 5)}" fill="#23262c" stroke="#0e0f12" stroke-width="1"/>
        <path d="M${n(x + w)},${n(a + h / 2)} h${n(S * 20)}" stroke="#4d565f" stroke-width="${n(S * 7)}" stroke-linecap="round"/>
        <ellipse cx="${n(x + w + S * 27)}" cy="${n(a + h / 2)}" rx="${n(S * 6.5)}" ry="${n(S * 16)}" fill="#3a3f47" stroke="#16181c" stroke-width="1"/>`;
    };
    const y1 = -0.3 * HGT, y2 = -0.52 * HGT, hub = -0.667 * HGT, foot = 0.37 * HGT;
    // the three legs: two towards you, one away; each braced from the bottom of the stand
    const leg = az => {
      const a = P(0, hub, 0), f = P(foot * Math.cos(rad(az)), -HGT, foot * Math.sin(rad(az))), b0 = P(0, -HGT + 70, 0);
      const mid = [(a[0] + f[0]) / 2, (a[1] + f[1]) / 2], ln = (p, q) => `M${n(p[0])},${n(p[1])} L${n(q[0])},${n(q[1])}`;
      return `<path d="${ln(b0, mid)}" stroke="#2b2f36" stroke-width="${n(S * 9)}" stroke-linecap="round"/>
        <path d="${ln(a, f)}" stroke="#3d444c" stroke-width="${n(S * 15)}" stroke-linecap="round"/><path d="${ln(a, f)}" stroke="#c9d0d7" stroke-width="${n(S * 11)}" stroke-linecap="round"/>
        <path d="${ln([a[0] - S * 2, a[1]], [f[0] - S * 2, f[1]])}" stroke="#ffffff" stroke-width="${n(S * 3)}" stroke-linecap="round" opacity=".7"/>
        <ellipse cx="${n(f[0])}" cy="${n(f[1] + S * 3)}" rx="${n(S * 20)}" ry="${n(S * 10)}" fill="#0e0f12"/>`;
    };
    const floor = P(0, -HGT, 0);
    const stand = o.stand === false ? '' : `
      ${lite ? '' : `<ellipse cx="${n(floor[0])}" cy="${n(floor[1] + S * 30)}" rx="${n(S * foot * 1.05)}" ry="${n(S * foot * 0.42)}" fill="#000" opacity=".1"/>`}
      ${leg(270)}
      ${tube(y2, -HGT + 40, 14, 'Steel')}
      ${leg(150)}${leg(30)}
      <rect x="${n(floor[0] - S * 21)}" y="${n(P(0, hub + 24, 0)[1])}" width="${n(S * 42)}" height="${n(S * 46)}" rx="${n(S * 6)}" fill="#23262c" stroke="#0e0f12" stroke-width="1"/>
      ${tube(y1, y2, 11, 'Steel')}${clamp(y2)}
      ${tube(-66, y1, 8, 'Steel')}${clamp(y1)}
      <!-- the tilter: the joint that lets the cymbal lean, and its own wing bolt -->
      <rect x="${n(O[0] - S * 15)}" y="${n(P(0, -44, 0)[1])}" width="${n(S * 30)}" height="${n(S * 52)}" rx="${n(S * 6)}" fill="#2b2f36" stroke="#0e0f12" stroke-width="1"/>
      <ellipse cx="${n(O[0] + S * 23)}" cy="${n(P(0, -72, 0)[1])}" rx="${n(S * 6)}" ry="${n(S * 15)}" fill="#3a3f47" stroke="#16181c" stroke-width="1"/>`;
    // on top of the cymbal: a felt washer and the wing nut that keeps it on (left loose, so the cymbal can swing)
    const fa = m.at(TOP + 1), fb = m.at(TOP + 14), wn = m.at(TOP + 24), fr = S * 19;
    const top = `<path d="M${n(fa[0] - fr)},${n(fa[1])} V${n(fb[1])} A${n(fr)},${n(fr * K)} 0 0 0 ${n(fa[0] + fr)},${n(fb[1])} V${n(fa[1])} A${n(fr)},${n(fr * K)} 0 0 1 ${n(fa[0] - fr)},${n(fa[1])} Z" fill="#d6d2c8" stroke="#8d897f" stroke-width=".9"/>
      <ellipse cx="${n(fb[0])}" cy="${n(fb[1])}" rx="${n(fr)}" ry="${n(fr * K)}" fill="#efece4" stroke="#8d897f" stroke-width=".9"/>
      <path d="M${n(wn[0] - S * 21)},${n(wn[1] - S * 9)} q${n(S * 5)},${n(S * 13)} ${n(S * 15)},${n(S * 9)} h${n(S * 12)} q${n(S * 10)},${n(S * 4)} ${n(S * 15)},${n(-S * 9)} q${n(-S * 4)},${n(-S * 9)} ${n(-S * 12)},${n(-S * 3)} l${n(-S * 5)},${n(S * 3)} h${n(-S * 8)} l${n(-S * 5)},${n(-S * 3)} q${n(-S * 8)},${n(-S * 6)} ${n(-S * 12)},${n(S * 3)} Z" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width=".9" stroke-linejoin="round"/>
      <rect x="${n(wn[0] - S * 3.6)}" y="${n(wn[1] - S * 15)}" width="${n(S * 7.2)}" height="${n(S * 11)}" rx="${n(S * 2)}" fill="#aab3bc" stroke="#3d444c" stroke-width=".8"/>`;

    // a mallet: a ball of yarn wound round a core, on a birch handle
    const SPOT = malletSpots();
    const mallet = hand => {
      const [hx, hy] = SPOT[hand].home, [bx, by] = SPOT[hand].butt, len = Math.hypot(bx - hx, by - hy), ux = (bx - hx) / len, uy = (by - hy) / len, px = -uy, py = ux;
      const at = (s, w) => `${n(hx + ux * s + px * w)},${n(hy + uy * s + py * w)}`, deg = n(Math.atan2(uy, ux) * 180 / Math.PI);
      let yarn = '';
      [-0.8, -0.45, -0.12, 0.2, 0.52, 0.84].forEach(k => { yarn += `M${at(-15, 0)} Q${at(0, k * 23)} ${at(15, 0)} `; });
      return `<g class="cy-mallet ${hand}" style="transform-origin: ${n(bx)}px ${n(by)}px">
          <polygon points="${at(8, 2.6)} ${at(len - 3, 3.3)} ${at(len, 2.2)} ${at(len, -2.2)} ${at(len - 3, -3.3)} ${at(8, -2.6)}" fill="#e6c98f" stroke="#8a6a36" stroke-width="1" stroke-linejoin="round"/>
          <path d="M${at(20, -1)} L${at(len - 6, -1.3)}" stroke="#fff4d8" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>
          <ellipse cx="${n(hx)}" cy="${n(hy)}" rx="15.5" ry="12.2" transform="rotate(${deg} ${n(hx)} ${n(hy)})" fill="url(#${id}Yarn)" stroke="#0b3d28" stroke-width="1.1"/>
          <path d="${yarn}" fill="none" stroke="#0b3d28" stroke-width=".7" opacity=".5"/>
          <path d="M${at(-9, -6.5)} Q${at(-1, -9.5)} ${at(8, -6.8)}" fill="none" stroke="#d9f5e6" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
        </g>`;
    };
    // the hand that stops the ring: it closes on the near edge, fingers on top (drawn in the page's own colour,
    // like the hands on the other percussion)
    const SKIN = '#c3e8d5', INK = '#0f5437';
    let fingers = '';
    [96, 103.5, 111, 118.5].forEach((th, i) => {
      const a = m.pt(RIM + 5, th, 0), b = m.pt(RIM - [50, 60, 62, 52][i], th + 1.5, heightAt(RIM - 56) + 4), ln = `M${n(a[0])},${n(a[1])} L${n(b[0])},${n(b[1])}`;
      fingers += `<path d="${ln}" stroke="${INK}" stroke-width="15.6" stroke-linecap="round"/><path d="${ln}" stroke="${SKIN}" stroke-width="11.8" stroke-linecap="round"/>
        <ellipse cx="${n(b[0] - 1.2)}" cy="${n(b[1] + 0.8)}" rx="4" ry="3" fill="#eefaf3" stroke="${INK}" stroke-width=".9" transform="rotate(-20 ${n(b[0])} ${n(b[1])})"/>`;
    });
    const wrist = m.pt(RIM + 4, 107, 0);
    const hand = !full ? '' : `<g class="cy-hand" style="opacity:0; transform: translate(-6px, 14px); transition: opacity 80ms ease, transform 80ms ease">
        <path d="M${n(wrist[0] - 3)},${n(wrist[1] + 8)} L${n(wrist[0] - 42)},${n(wrist[1] + 150)}" stroke="${INK}" stroke-width="45" stroke-linecap="round"/>
        <path d="M${n(wrist[0] - 3)},${n(wrist[1] + 8)} L${n(wrist[0] - 42)},${n(wrist[1] + 150)}" stroke="${SKIN}" stroke-width="41" stroke-linecap="round"/>
        <ellipse cx="${n(wrist[0] - 5)}" cy="${n(wrist[1] + 17)}" rx="35" ry="22" transform="rotate(-12 ${n(wrist[0] - 5)} ${n(wrist[1] + 17)})" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
        ${fingers}
      </g>`;
    // the ring you can see: marks round the cymbal that flash and fade
    const marks = !full ? '' : `<g class="cy-marks cy-art" opacity="0" fill="none" stroke="var(--accent, #1b7d54)" stroke-width="2.6" stroke-linecap="round">
        <path d="M418,120 q13,26 0,52"/><path d="M431,112 q19,34 0,68"/>
        <path d="M42,120 q-13,26 0,52"/><path d="M29,112 q-19,34 0,68"/>
        <path d="M186,70 q44,-13 88,0"/><path d="M170,57 q60,-18 120,0"/>
      </g>`;
    const press = !full ? '' : ring(m, RIM, 'fill="transparent" data-pad="strike" style="cursor:pointer"') + ringAt(m, JOIN - 2, 40, 'fill="transparent" data-pad="bell" style="cursor:pointer"');
    return `<defs>
        <linearGradient id="${id}Steel" x1="0" x2="1"><stop offset="0" stop-color="#626b76"/><stop offset=".35" stop-color="#e6ebef"/><stop offset=".7" stop-color="#a3adb7"/><stop offset="1" stop-color="#555e68"/></linearGradient>
        <radialGradient id="${id}Yarn" cx=".4" cy=".34" r=".8"><stop offset="0" stop-color="#4fb88c"/><stop offset=".55" stop-color="#1f8a5d"/><stop offset="1" stop-color="#0f5437"/></radialGradient>
        <linearGradient id="${id}Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
      </defs>
      <g class="cy-art">${stand}</g>
      ${full ? `<rect class="cy-art" x="0" y="${H - 34}" width="${W}" height="34" fill="url(#${id}Fade)"/>` : ''}
      <g class="cy-cym" style="transform-origin: ${O[0]}px ${O[1]}px">
        <g class="cy-art">${plateArt(m, { id: id + 'S', lite, streak: -115, shade: [0, -1] })}</g>
        ${full ? ring(m, RIM, `class="cy-glow cy-art" fill="#fff6cf" opacity="0"`) : ''}
        ${o.mallets === false ? '' : ['L', 'R'].map(h => `<ellipse class="cy-shade ${h} cy-art" cx="${n(SPOT[h].touch[0])}" cy="${n(SPOT[h].touch[1] + 1)}" rx="15" ry="5.6" fill="#3b2a06" opacity=".2"/>`).join('')}
        ${press}
      </g>
      <g class="cy-art">${top}</g>
      ${hand ? `<g class="cy-art">${hand}</g>` : ''}
      ${marks}
      ${o.mallets === false ? '' : `<g class="cy-art">${mallet('L')}${mallet('R')}</g>`}`;
  }

  // ----- the crash cymbals: the pair, as the hall sees them, from a little to one side -----
  // The plates face each other along a line that leans (the right-hand one higher): the left one shows its inside,
  // with the knot that holds its strap; the right one its outside, with its leather pad and strap.
  const PAIR = { az: 30, el: 10, S: 0.62, O: [218, 200], lean: 22, gap: 300 };
  function pairMaps() {
    const cam = cameraOf(PAIR.az, PAIR.el), a = [Math.cos(rad(PAIR.lean)), Math.sin(rad(PAIR.lean)), 0], g = PAIR.gap / 2;
    const upIn = [-Math.sin(rad(PAIR.lean)), Math.cos(rad(PAIR.lean)), 0];          // "up" within the plates
    const L = mapOf([-a[0] * g, -a[1] * g, 0], [-a[0], -a[1], 0], upIn, cam, PAIR.S, PAIR.O);
    const R = mapOf([a[0] * g, a[1] * g, 0], a, upIn, cam, PAIR.S, PAIR.O);
    const pr = v => { const q = cam(v); return [PAIR.S * q[0], PAIR.S * q[1]]; };
    return { L, R, along: pr(a), up: pr(upIn) };      // (along, up: one millimetre along the line between them, and up the plates)
  }
  function pairScene(o) {
    const id = o.id, lite = !!o.lite, full = !lite, { L, R } = pairMaps();
    const SKIN = '#c3e8d5', INK = '#0f5437';
    // the right-hand plate's leather: a round pad on the bell, and the strap that comes up through the hole
    const b0 = TOP + 2, sp = (side, h) => R.pt(Math.abs(side), side < 0 ? 180 : 0, 0).map((v, i) => v + (R.at(h)[i] - R.c[i]));
    const q = p => `${n(p[0])},${n(p[1])}`;
    const loop = `M${q(sp(-7, b0))} C${q(sp(-9, b0 + 40))} ${q(sp(-30, b0 + 78))} ${q(sp(0, b0 + 112))} C${q(sp(30, b0 + 78))} ${q(sp(9, b0 + 40))} ${q(sp(7, b0))}`;
    const leather = `${ringAt(R, 47, heightAt(47) + 3, 'fill="#3f2a12" opacity=".35"')}
      ${ringAt(R, 46, heightAt(46) + 6, 'fill="#b98a55" stroke="#6b4622" stroke-width="1.1"')}
      ${ringAt(R, 39, heightAt(46) + 6, 'fill="none" stroke="#ecd2a8" stroke-width=".8" stroke-dasharray="2.4 2.6" opacity=".8"')}
      <path d="${loop}" fill="none" stroke="#4a2f14" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${loop}" fill="none" stroke="#8a5c2e" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${loop}" fill="none" stroke="#b5834c" stroke-width="2" stroke-linecap="round" opacity=".7" transform="translate(-1.6 -1)"/>`;
    // inside the left-hand plate's bell: the strap's ends, tied in a flat square knot
    const kc = L.at(TOP - 5), kr = 15 * PAIR.S;
    const knot = `<g transform="rotate(${n(L.rot + 45)} ${n(kc[0])} ${n(kc[1])})">
        <rect x="${n(kc[0] - kr)}" y="${n(kc[1] - kr * 0.62)}" width="${n(2 * kr)}" height="${n(1.24 * kr)}" rx="${n(kr * 0.32)}" fill="#8a5c2e" stroke="#4a2f14" stroke-width="1"/>
        <path d="M${n(kc[0])},${n(kc[1] - kr * 0.62)} V${n(kc[1] + kr * 0.62)} M${n(kc[0] - kr)},${n(kc[1])} H${n(kc[0] + kr)}" stroke="#4a2f14" stroke-width="1"/>
      </g>`;
    // the player's body, drawn only when the plates are pulled in against it to stop them
    const body = !full ? '' : `<path class="cy-body cy-art" d="M118,${H + 8} C112,300 96,190 100,128 C102,92 122,76 160,66 C186,59 200,54 204,34 H258 C262,54 276,59 302,66 C340,76 360,92 362,128 C366,190 350,300 344,${H + 8} Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2" style="opacity:0; transition: opacity 110ms ease"/>`;
    const marks = !full ? '' : `<g class="cy-marks cy-art" opacity="0" fill="none" stroke="var(--accent, #1b7d54)" stroke-width="2.6" stroke-linecap="round">
        <path d="M30,168 q-13,30 0,60"/><path d="M17,158 q-19,40 0,80"/>
        <path d="M424,128 q13,30 0,60"/><path d="M437,118 q19,40 0,80"/>
        <path d="M250,24 q26,-11 52,0"/><path d="M234,12 q42,-16 84,0"/>
      </g>`;
    const plate = (side, m, inner) => `<g class="cy-plate ${side}" style="transform-origin: ${n(m.c[0])}px ${n(m.c[1])}px">
        <g class="cy-art">${plateArt(m, { id: id + side, lite, streak: side === 'L' ? 150 : -40, shade: side === 'L' ? [0.5, -0.86] : [-0.45, -0.9] })}${inner}</g>
        ${full ? ring(m, RIM, `class="cy-glow cy-art" fill="#fff6cf" opacity="0"`) + ring(m, RIM, 'fill="transparent" data-pad="crash" style="cursor:pointer"') : ''}
      </g>`;
    return `${body}${plate('L', L, knot)}${plate('R', R, leather)}${marks}`;
  }

  // the whole picture: both instruments (only one shows), or one of them on its own for the small pictures.
  // o: { id, kind: 'sus' | 'crash' (left out: both), lite, stand, standH, mallets, el (the suspended cymbal seen from higher up) }
  function drawing(o) {
    o = o || {};
    const id = o.id || 'cy';
    if (o.kind === 'sus') return susScene(Object.assign({}, o, { id }));
    if (o.kind === 'crash') return pairScene(Object.assign({}, o, { id }));
    return `<g class="cy-scene sus">${susScene({ id })}</g><g class="cy-scene crash" style="display:none">${pairScene({ id })}</g>`;
  }
  // (for the small pictures: the box the suspended cymbal fills, with its whole stand `standH` high or with none)
  drawing.susBox = (standH, stand, el) => {
    const cam = cameraOf(SUS.az, el || SUS.el), S = SUS.S, O = SUS.O, K = Math.sin(rad(el || SUS.el));
    const top = O[1] + S * cam([0, TOP + 40, 0])[1], foot = 0.37 * standH;
    if (stand === false) return { x0: O[0] - S * RIM - 3, y0: top, x1: O[0] + S * RIM + 3, y1: O[1] + S * RIM * K + 4 };
    return { x0: O[0] - S * Math.max(RIM, foot * 0.9) - 4, y0: top, x1: O[0] + S * Math.max(RIM, foot * 0.9) + 4, y1: O[1] + S * cam([0, -standH, foot * 0.5])[1] + S * 16 };
  };

  // ----- the pictures, moving -----
  const LEAD = 45;                       // ms: the picture is told about a stroke this long before it sounds
  let artApi = null;
  function art(svg) {
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = drawing();
    const scene = { sus: svg.querySelector('.cy-scene.sus'), crash: svg.querySelector('.cy-scene.crash') };
    const q = (k, s) => scene[k].querySelector(s);
    const mallets = { L: q('sus', '.cy-mallet.L'), R: q('sus', '.cy-mallet.R') }, cym = q('sus', '.cy-cym'), hand = q('sus', '.cy-hand');
    const plates = { L: q('crash', '.cy-plate.L'), R: q('crash', '.cy-plate.R') }, body = q('crash', '.cy-body');
    const { along, up } = pairMaps();
    let timers = [], rolling = 0;
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const flash = (node, frames, ms, easing) => { node.getAnimations().forEach(a => a.cancel()); return node.animate(frames, { duration: ms, easing: easing || 'ease-out' }); };
    const still = node => node.getAnimations().forEach(a => a.cancel());

    // ----- the suspended cymbal -----
    const SPOT = malletSpots(), shades = { L: q('sus', '.cy-shade.L'), R: q('sus', '.cy-shade.R') };
    // a mallet, moved from where it waits (its shadow on the cymbal goes with it, darker the nearer the mallet is)
    const moveMallet = (h, dx, dy, turn, ms, ease) => {
      mallets[h].style.transition = `transform ${ms}ms ${ease}`; mallets[h].style.transform = `translate(${n(dx)}px, ${n(dy)}px) rotate(${turn}deg)`;
      const near = Math.max(0, Math.min(1, (dy - (dx ? SPOT[h].bell[1] : 0)) / LIFT));
      shades[h].style.transition = `transform ${ms}ms ${ease}, opacity ${ms}ms ${ease}`;
      shades[h].style.transform = dx ? `translate(${n(SPOT[h].bell[0])}px, ${n(SPOT[h].bell[1])}px)` : 'none';
      shades[h].style.opacity = 0.16 + 0.22 * near;
    };
    const bellSpot = { R: SPOT.R.bell, L: SPOT.L.bell };      // from where a mallet waits to over the bell
    const setHand = on => { hand.style.opacity = on ? 1 : 0; hand.style.transform = on ? 'none' : 'translate(-6px, 14px)'; };
    // the cymbal rocks on its stand, away from the mallet that struck it, and its ring shows round it
    function ringSus(amp, side, long) {
      const a = (side === 'R' ? 1 : -1) * (0.7 + 2.1 * amp);
      flash(cym, [0, 1, -0.7, 0.46, -0.27, 0.13, 0].map(k => ({ transform: `rotate(${n(k * a)}deg)` })), 700 + 700 * amp);
      flash(q('sus', '.cy-glow'), [{ opacity: 0.1 + 0.42 * amp }, { opacity: 0 }], long ? 1500 : 500 + 900 * amp);
      flash(q('sus', '.cy-marks'), [{ opacity: Math.min(1, 0.25 + 0.75 * amp) }, { opacity: 0 }], 500 + 1300 * amp);
    }
    function strokeSus(s) {
      setHand(false);
      const h = s.hand === 'L' ? 'L' : 'R', sign = h === 'R' ? 1 : -1;
      if (s.type === 'roll') {           // quick small strokes, the two mallets taking turns on opposite edges
        clearTimeout(rolling);
        moveMallet(h, 0, LIFT - 1, sign * 1.5, LEAD, 'ease-in');
        later(() => {
          moveMallet(h, 0, LIFT * 0.42, 0, 70, 'ease-out');
          const a = Math.min(1, s.amp);
          cym.animate([0, sign * (0.3 + 0.9 * a), 0].map(k => ({ transform: `rotate(${n(k)}deg)` })), { duration: 150, easing: 'ease-out' });
          const glow = q('sus', '.cy-glow'), marks = q('sus', '.cy-marks');
          still(glow); still(marks);
          glow.style.transition = marks.style.transition = 'opacity 90ms linear';
          glow.style.opacity = 0.08 + 0.4 * a; marks.style.opacity = Math.min(1, 0.2 + 0.8 * a);
          // (when the strokes stop coming, the ring dies away by itself)
          rolling = setTimeout(() => { glow.style.transition = marks.style.transition = 'opacity 1400ms ease-out'; glow.style.opacity = 0; marks.style.opacity = 0; ['L', 'R'].forEach(x => moveMallet(x, 0, 0, 0, 260, 'ease-out')); }, 190);
        }, LEAD);
        return;
      }
      const onBell = s.zone === 'bell', [dx, dy] = onBell ? bellSpot[h] : [0, 0];
      moveMallet(h, dx, dy + LIFT, sign * (onBell ? -2 : 2), LEAD, 'ease-in');
      later(() => {
        moveMallet(h, dx, dy, 0, 190, 'ease-out');
        ringSus(Math.min(1, s.amp) * (onBell ? 0.5 : 1), h, false);
      }, LEAD);
    }
    function dampSus() {
      clearTimeout(rolling);
      setHand(true);
      [cym, q('sus', '.cy-glow'), q('sus', '.cy-marks')].forEach(still);
      q('sus', '.cy-glow').style.opacity = 0; q('sus', '.cy-marks').style.opacity = 0;
      ['L', 'R'].forEach(x => moveMallet(x, 0, 0, 0, 200, 'ease-out'));
      later(() => setHand(false), 650);
    }

    // ----- the crash cymbals -----
    // where each plate is, beside where it is drawn: `a` millimetres along the line between them (towards the other
    // plate), `u` millimetres up its own face, and turned by `turn` degrees
    const place = (side, a, u, turn, ms, ease) => {
      const k = side === 'L' ? 1 : -1, x = k * a * along[0] + u * up[0], y = k * a * along[1] + u * up[1];
      plates[side].style.transition = `transform ${ms}ms ${ease}`;
      plates[side].style.transform = `translate(${n(x)}px, ${n(y)}px) rotate(${turn}deg)`;
    };
    const apart = ms => { place('L', 0, 0, 0, ms, 'ease-in-out'); place('R', 0, 0, 0, ms, 'ease-in-out'); };
    const setBody = on => { body.style.opacity = on ? 1 : 0; };
    function strokeCrash(s) {
      const a = Math.min(1, s.amp), reach = PAIR.gap / 2 - 5;
      setBody(false);
      // together: not flat, but the right-hand plate a little high and leaning, so its lower edge meets first
      place('L', reach, -16, -2, LEAD, 'ease-in'); place('R', reach, 22, 5, LEAD, 'ease-in');
      later(() => {
        // and straight through: the right-hand plate slides on upwards, the left one down, and they open out to ring
        const open = 12 + 26 * a;
        place('L', -open * 0.5, -12 - 12 * a, -3 - 4 * a, 260, 'cubic-bezier(.2, .7, .3, 1)');
        place('R', -open, 16 + 18 * a, 3 + 5 * a, 260, 'cubic-bezier(.2, .7, .3, 1)');
        ['L', 'R'].forEach(side => flash(plates[side].querySelector('.cy-glow'), [{ opacity: 0.12 + 0.5 * a }, { opacity: 0 }], 500 + 1100 * a));
        flash(q('crash', '.cy-marks'), [{ opacity: Math.min(1, 0.3 + 0.7 * a) }, { opacity: 0 }], 600 + 1400 * a);
      }, LEAD);
    }
    function dampCrash() {
      setBody(true);
      place('L', 84, -34, 6, 110, 'ease-out'); place('R', 100, -84, -7, 110, 'ease-out');
      ['L', 'R'].forEach(side => still(plates[side].querySelector('.cy-glow')));
      still(q('crash', '.cy-marks'));
      later(() => { setBody(false); apart(420); }, 700);
    }

    const api = {
      stroke(s) {
        const crash = s.kind === 'crash';
        if (crash !== (setup.kind === 'crash')) return;
        if (s.type === 'damp') { if (crash) dampCrash(); else dampSus(); return; }
        if (crash) strokeCrash(s); else strokeSus(s);
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        clearTimeout(rolling);
        ['L', 'R'].forEach(x => moveMallet(x, 0, 0, 0, 280, 'ease-out'));
        setHand(false); setBody(false);
        apart(520);
      },
      setKind(kind) {
        api.idle();
        scene.sus.style.display = kind === 'sus' ? '' : 'none'; scene.crash.style.display = kind === 'crash' ? '' : 'none';
        svg.setAttribute('aria-label', kind === 'crash' ? 'A pair of crash cymbals' : 'A suspended cymbal and two soft mallets');
      },
    };
    artApi = api;
    return api;
  }
  art.drawing = drawing;

  // ---------- the page: the switch under the picture, the roll that lasts as long as it is held, the keys ----------
  let app = null, solid = null;
  const ROLL_ON = { kind: 'sus', mods: ['roll'], len: 0.36, level: 0.72, label: 'Roll' };      // a roll that is being held: a little more of it
  function ready(a) {
    app = a;
    annotate(app.rhythms);
    const row = document.createElement('div');
    row.className = 'cy-row';
    row.innerHTML = `<div class="view-bar" role="group" aria-label="Which cymbals">
        <button type="button" data-kind="sus" title="One cymbal on a stand, played with two soft mallets">Suspended cymbal</button><button type="button" data-kind="crash" title="A pair held by their straps and clashed together (S goes from one to the other)">Crash cymbals<span class="key">S</span></button></div>`;
    document.getElementById('padRow').before(row);
    const refresh = () => row.querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kind === setup.kind)));
    function setKind(kind) {
      kind = kind === 'crash' ? 'crash' : 'sus';
      if (kind === setup.kind) return;
      endRoll();
      setup.kind = kind;
      app.reshow();                      // its own ten rhythms and its own ways to strike (what was playing stops first)
      if (voiceApi) voiceApi.hush();
      if (artApi) artApi.setKind(kind);
      if (solid) solid.setMode(kind);
      refresh();
      app.showTech(kind === 'crash' ? 'Crash cymbals' : 'Suspended cymbal', 1300);
    }
    inst.setKind = setKind;
    row.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', () => setKind(b.dataset.kind)));

    // Roll, on the suspended cymbal: the button (or X) gives a short roll; kept down, the roll goes on until it is
    // let go, and grows the way a real one does, because every stroke adds to what is already ringing.
    const rollPad = PADS.find(p => p.id === 'roll'), rollBtn = document.querySelector(`#padRow [data-p="${PADS.indexOf(rollPad)}"]`);
    let rollTimer = 0;
    const more = () => { app.strike(ROLL_ON); rollTimer = setTimeout(more, ROLL_ON.len * 1000 - 8); };
    const beginRoll = () => { clearTimeout(rollTimer); rollTimer = setTimeout(more, rollPad.len * 1000 - 8); };
    function endRoll() { clearTimeout(rollTimer); rollTimer = 0; }
    rollBtn.addEventListener('pointerdown', beginRoll);
    ['pointerup', 'pointercancel', 'blur'].forEach(t => window.addEventListener(t, endRoll));
    window.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      const k = e.key.toLowerCase();
      if (e.repeat) return;
      if (k === 's') { e.preventDefault(); setKind(setup.kind === 'sus' ? 'crash' : 'sus'); }
      else if (k === rollPad.key && setup.kind === 'sus') beginRoll();
    });
    window.addEventListener('keyup', e => { if (e.key.toLowerCase() === rollPad.key) endRoll(); });
    refresh();
  }

  const PADS = [
    { id: 'strike', kind: 'sus', label: 'Strike', key: 'z', mods: [], level: 0.72 },
    { id: 'roll', kind: 'sus', label: 'Roll', key: 'x', mods: ['roll'], len: 0.9, from: 0.46, level: 0.72 },
    { id: 'bell', kind: 'sus', label: 'Bell', key: 'c', mods: ['bl'], level: 0.72 },
    { id: 'sus-stop', kind: 'sus', label: 'Stop', key: 'v', mods: ['damp'] },
    { id: 'crash', kind: 'crash', label: 'Crash', key: 'z', mods: [], level: 0.86 },
    { id: 'soft', kind: 'crash', label: 'Soft', key: 'x', mods: [], level: 0.3 },
    { id: 'short', kind: 'crash', label: 'Short', key: 'c', mods: ['short'], level: 0.8 },
    { id: 'crash-stop', kind: 'crash', label: 'Stop', key: 'v', mods: ['damp'] },
  ];
  const inst = {
    id: 'cymbals', name: 'Cymbals', tempo: 84, staff: 1, hall: 0.8,
    rhythms: RHYTHMS.map(r => Object.assign({}, r)), strokes, tech, voice, art, ready,
    shown: r => r.set === setup.kind,
    pads: PADS, padShown: p => p.kind === setup.kind,
    tipText: () => '',                   // (the examples have no words of their own: the page shows none while one plays, see index.html)
    setup,                               // (for the console, and for testing: OrchestraPercussion.app.inst.setKind('crash'))
    marks: { lv: 'lv', bell: 'bell', edge: 'edge' },
    heads: { bl: 'x' },
    under: { pp: 'pp', p: 'p', mp: 'mp', mf: 'mf', f: 'f', ff: 'ff' },
    get hint() { return setup.kind === 'crash' ? 'A rest in the music means: stop them. <b>Stop</b> does it by hand.' : 'Keep <b>Roll</b> held down for a longer roll. <b>Stop</b> ends the ring.'; },
    // the 3D models: the same switch chooses which one is out
    ready3d: view => { solid = view; if (view.mode !== setup.kind) view.setMode(setup.kind); view.kick(); },
    hint3d: 'Drag to turn it round. Press a cymbal to play it.',
    settingsHtml: `<div class="sp-section">
        <h3>The cymbals</h3>
        <p class="sp-about">An orchestra's cymbals are two instruments, and one player often has both. The switch under the picture (or <b>S</b>) goes from one to the other. Each has its own ten rhythms.</p>
        <p class="sp-about"><b>Suspended cymbal</b>: one cymbal on a stand, played with two soft mallets. <b>Z</b> a stroke near the edge. <b>X</b> a roll: the mallets take turns on opposite edges; keep it held down and the roll goes on, growing louder and brighter. <b>C</b> a stroke on the bell, the raised middle: a clearer, bell-like note. <b>V</b> stop it: a hand closes on the edge.</p>
        <p class="sp-about"><b>Crash cymbals</b>: a pair, held by leather straps. <b>Z</b> a crash. <b>X</b> a soft one: only the edges touch. <b>C</b> a short one: crash, and stop at once. <b>V</b> stop them: the player pulls both in against the body.</p>
        <p class="sp-about">You can also press the cymbals in the picture.</p>
      </div>`,
    legend: [
      'Cymbals have no notes, so their music is written on <b>one line</b>. A cymbal rings for as long as its note is written: at a <b>rest</b>, the player stops it.',
      'A <b>little curved line</b> after a note means <i>let it ring</i> (l.v.): it rings on through the rests.',
      '<b>Three slashes</b> are a roll. A <b>hairpin</b> that opens: it grows louder. One that closes: it fades. <b>&gt;</b> is an accent.',
      'The letters under the notes say how loud: <b><i>pp</i></b> very soft, <b><i>p</i></b> soft, <b><i>mp</i></b> and <b><i>mf</i></b> in between, <b><i>f</i></b> loud, <b><i>ff</i></b> very loud. A note written as an <b>✕</b> is played on the bell.',
    ],
    about: [
      'A cymbal is a thin, round plate of bronze. Its raised middle is the bell; the wide, gently curved part round it is the bow. Struck, it rings with hundreds of tones at once, which is why it has no note of its own, only a splash of sound that can be dark and soft or bright and huge.',
      'The <b>suspended cymbal</b> hangs loosely on a stand so that it can swing and ring freely. With soft mallets a player can make it swell from almost nothing to a roar: listen for it in Debussy’s “La Mer”. The <b>crash cymbals</b> are not struck flat together, which would trap the air between them: one edge meets first and the plates glance past each other. Listen for them in the finale of Tchaikovsky’s Symphony No. 4.',
    ],
  };
  OP.start(inst);
})();
