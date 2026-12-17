/*!
 * oboe-synth.js — a Web Audio oboe (in C, it sounds as written) for the Virtual Oboe
 *
 * Made from the Virtual French Horn's synth (horn-synth.js): the same build, with a reed where the lips were.
 *   An oboe's double reed is shut for most of each cycle and lets a short puff of air through once per cycle. A short
 *   puff has every overtone in it, even and odd (the bore is a cone; a clarinet's straight tube drops the even ones),
 *   and they fall away slowly: that is the bright, reedy buzz.
 *   The puff is the closed form of  cos φ + r·cos 2φ + r²·cos 3φ + …  where r = exp(-f / fb), and fb says how slowly
 *   the overtones fall away (how bright the note is).
 *   What makes it an oboe:
 *   - fb is high even when the note is soft, and blowing harder moves it only a little: an oboe stays reedy at every
 *     loudness and has a small range from soft to loud (brass does the opposite).
 *   - The narrow tube with its small tone holes lets little low sound out, so on the low notes the bottom overtone is
 *     weaker than the ones above it. The sound rings in two places that do not move with the note, near 1150 Hz and
 *     near 3100 Hz, with a dip between them: the nasal oboe vowel.
 *   - fb comes down as the notes go up, so above about C6 only two or three overtones are left: thin, simple, bright.
 *   - The reed speaks at once: a quick clean start with a small tick, no bloom, and a short ending.
 *   - Oboists play held notes with vibrato, so it is on (a gentle wave in pitch, loudness and tone that fades in).
 *     Set vibrato to 0 for none.
 *   - The sound leaves the tone holes and the bell toward the listener, not toward the back wall as a horn's does:
 *     less room than the horn, and a brighter one.
 *
 * One note = one AudioWorklet voice (a phase counter, so every note is exactly in tune).
 *
 *   const synth = await OboeSynth.create(audioCtx, { timbre: 'full' });
 *   synth.connect(audioCtx.destination);
 *   synth.noteOn(69);  synth.noteOff(69);      // the SOUNDING pitch as a MIDI note (69 = A4; the oboe plays B♭3 58 to A6 93)
 *   synth.set('breath', 0.8);
 *
 * No dependencies. MIT licence.
 */
(function (global) {
  'use strict';

  const DEFAULTS = {
    timbre: 'full',      // 'full' | 'reedy' | 'mellow'
    mono: true,          // one note at a time; a held note slurs into the next
    transpose: 0,
    volume: 0.8,
    breath: 0.65,        // 0..1 how hard it is blown: louder and a little brighter (an oboe changes less than brass)
    attack: 0.02,        // tonguing, seconds: "tu" is short, "du" is long (the reed speaks at once)
    release: 0.07,
    tongue: 0.35,        // 0..1 the reed's little tick at the start of a tongued note
    noise: 0.15,         // 0..1 air you can hear in the tone (an oboe has very little)
    vibrato: 0.4,        // 0..1 (0.4 is about 13 cents each way, with a gentle wave in loudness and tone)
    vibratoRate: 5.5,    // per second
    vibratoDelay: 0.35,  // seconds before it fades in
    drift: 0.25,         // 0..1 slow, tiny wander in pitch and tone
    reverb: 0.2,         // 0..1 the room: a modest one (the horn's 0.36 is much more)
    glide: 0.025,        // slur time, seconds (the keys change the note almost at once)
  };

  // bright: scales how bright the reed's puff is.  hp: below this (Hz) less and less sound gets out of the tube.
  // eq: the low end thinned, the oboe's two rings and the dip between them, and the very top taken off.
  // gain: level trim. (Only lowshelf, peaking and highshelf: those are the ones the level trim works out.)
  const TIMBRES = {
    // The modern orchestral sound: full, round and dark, the nasal ring there but not pushed
    full:   { label: 'Full',   bright: 1,    hp: 1000, gain: 1,
      eq: [{ type: 'lowshelf', f: 380, gain: -5 }, { type: 'peaking', f: 1150, gain: 6, q: 1.5 },
        { type: 'peaking', f: 2050, gain: -6, q: 1.8 }, { type: 'peaking', f: 3100, gain: 7, q: 3 },
        { type: 'highshelf', f: 5200, gain: -6 }] },
    // A harder, narrower reed: brighter, more nasal and buzzy, the ring a little higher
    reedy:  { label: 'Reedy',  bright: 1.25, hp: 1250, gain: 0.94,
      eq: [{ type: 'lowshelf', f: 420, gain: -6 }, { type: 'peaking', f: 1320, gain: 7.5, q: 1.9 },
        { type: 'peaking', f: 2150, gain: -5, q: 2 }, { type: 'peaking', f: 3250, gain: 7, q: 3 },
        { type: 'highshelf', f: 6500, gain: -3 }] },
    // Soft and covered (dolce): a softer reed and a gentle breath, the buzz tucked in
    mellow: { label: 'Mellow', bright: 0.78, hp: 800,  gain: 1.05,
      eq: [{ type: 'lowshelf', f: 350, gain: -3 }, { type: 'peaking', f: 1050, gain: 4.5, q: 1.2 },
        { type: 'peaking', f: 2000, gain: -4, q: 1.6 }, { type: 'peaking', f: 2950, gain: 4.5, q: 2.5 },
        { type: 'highshelf', f: 3600, gain: -8 }] },
  };

  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  // How bright (fb, Hz) a note is at full pressure for a given loudness 0..1. The worklet uses the same sum.
  // FB_LOW is high and FB_SPAN small: an oboe is reedy when soft and only a little brighter when loud.
  // FB_TRACK is below zero: low notes are the richest, the top notes thin out.
  // FB_REST is the tone as a note starts and as it dies away: already reedy.
  // REF_LEVEL is the usual loudness: the breath as it comes, at the usual key velocity (0.8).
  const FB_LOW = 1050, FB_SPAN = 550, FB_REST = 650, FB_TRACK = -0.3;
  const REF_LEVEL = Math.round(DEFAULTS.breath * (0.55 + 0.45 * 0.8) * 1000) / 1000;
  const fbFor = (f0, level, bright) => (FB_LOW + FB_SPAN * level * level) * bright * Math.pow(f0 / 440, FB_TRACK);

  // How loud a note is for a given loudness 0..1, against the usual loudness.
  // The range from soft to loud is small, and smaller still at the bottom: an oboe's low notes will not play softly.
  const SOFT_FLOOR = 0.3, SOFT_FLOOR_LOW = 0.32, SOFT_FLOOR_HZ = 330;
  const loudFor = (f0, level) => {
    const floor = SOFT_FLOOR + SOFT_FLOOR_LOW / (1 + Math.pow(f0 / SOFT_FLOOR_HZ, 3));
    return (floor + (1 - floor) * level) / (floor + (1 - floor) * REF_LEVEL);
  };

  // How much of each frequency gets through a timbre's filters (the tube's high-pass, then the eq), as power.
  // The same filters the Web Audio nodes in _buildChain make, worked out here so the level trim can be exact.
  function biquadCoefs(b, sampleRate) {
    const w = 2 * Math.PI * b.f / sampleRate, cw = Math.cos(w), sw = Math.sin(w);
    const A = Math.pow(10, (b.gain || 0) / 40);
    let b0, b1, b2, a0, a1, a2;
    if (b.type === 'peaking') {
      const al = sw / (2 * (b.q || 1));
      b0 = 1 + al * A; b1 = -2 * cw; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * cw; a2 = 1 - al / A;
    } else if (b.type === 'highshelf') {
      const s = sw * Math.SQRT2 * Math.sqrt(A);
      b0 = A * ((A + 1) + (A - 1) * cw + s); b1 = -2 * A * ((A - 1) + (A + 1) * cw); b2 = A * ((A + 1) + (A - 1) * cw - s);
      a0 = (A + 1) - (A - 1) * cw + s; a1 = 2 * ((A - 1) - (A + 1) * cw); a2 = (A + 1) - (A - 1) * cw - s;
    } else if (b.type === 'lowshelf') {
      const s = sw * Math.SQRT2 * Math.sqrt(A);
      b0 = A * ((A + 1) - (A - 1) * cw + s); b1 = 2 * A * ((A - 1) - (A + 1) * cw); b2 = A * ((A + 1) - (A - 1) * cw - s);
      a0 = (A + 1) + (A - 1) * cw + s; a1 = -2 * ((A - 1) + (A + 1) * cw); a2 = (A + 1) + (A - 1) * cw - s;
    } else {
      throw new Error('Unknown eq type: ' + b.type);   // only these three are worked out here
    }
    return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
  }
  function chainPower(timbre, sampleRate) {
    const K = Math.tan(Math.PI * timbre.hp / sampleRate);
    const coefs = timbre.eq.map(b => biquadCoefs(b, sampleRate));
    return f => {
      const w = 2 * Math.PI * f / sampleRate, c1 = Math.cos(w), s1 = Math.sin(w), c2 = Math.cos(2 * w), s2 = Math.sin(2 * w);
      const T = Math.tan(w / 2);
      let p = T * T / (T * T + K * K);
      for (const c of coefs) {
        const nr = c[0] + c[1] * c1 + c[2] * c2, ni = c[1] * s1 + c[2] * s2;
        const dr = 1 + c[3] * c1 + c[4] * c2, di = c[3] * s1 + c[4] * s2;
        p *= (nr * nr + ni * ni) / (dr * dr + di * di);
      }
      return p;
    };
  }

  // Level trim per note: the power of the puff after the timbre's filters, at the usual loudness, so a scale comes
  // out even. The lowest notes are left a little stronger (on an oboe they are loud and hard to play softly) and the
  // very top a little lighter (up there the note is almost one pure overtone, which the ear hears as louder).
  const LEVEL = 0.08;
  function normFor(f0, timbre, sampleRate) {
    const r = Math.exp(-f0 / fbFor(f0, REF_LEVEL, timbre.bright));
    const through = chainPower(timbre, sampleRate);
    let power = 0, a = 1;
    for (let n = 1; n * f0 < sampleRate / 2 && n < 300 && a > 1e-6; n++) {
      power += 0.5 * a * a * through(n * f0);
      a *= r;
    }
    const low = 1 + 0.17 / (1 + Math.pow(f0 / 340, 4)), top = 1 / (1 + 0.05 * Math.pow(f0 / 1400, 4));
    return LEVEL * timbre.gain * low * top * Math.pow(f0 / 440, -0.04) / Math.sqrt(power);
  }

  // ------------------------------------------------------------------------
  // The voice, as an AudioWorklet (registered from a Blob URL)
  // ------------------------------------------------------------------------
  const WORKLET_NAME = 'oboe-reed';
  const WORKLET_SRC = `
class OboeReed extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: 'frequency', defaultValue: 440, minValue: 20, maxValue: 8000, automationRate: 'a-rate' },
      { name: 'gate', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
      { name: 'trim', defaultValue: 0.1, minValue: 0, maxValue: 100, automationRate: 'a-rate' },
    ];
  }
  constructor(options) {
    super();
    this.o = Object.assign({ attack: 0.02, release: 0.07, breath: 0.65, tongue: 0.35, noise: 0.12, vibrato: 0.4,
      vibratoRate: 5.5, vibratoDelay: 0.35, drift: 0.25, vel: 0.8, bright: 1 }, options.processorOptions || {});
    this.phase = Math.random();
    this.vphase = 0;
    this.env = 0; this.bEnv = 0; this.dip = 0;
    this.t = 0; this.age = 0;
    this.on = false; this.started = false;
    this.driftP = 0; this.driftB = 0; this.shimmer = 0; this.nz = 0;
    this.port.onmessage = e => {
      const m = e.data || {};
      if (m.set) Object.assign(this.o, m.set);
      if (m.slur) this.dip = 1;
    };
  }
  process(inputs, outputs, params) {
    const out = outputs[0][0];
    if (!out) return true;
    const o = this.o, sr = sampleRate, N = out.length;
    const fArr = params.frequency, trArr = params.trim, gate = params.gate[0] >= 0.5;
    if (gate && !this.on) { this.on = true; this.started = true; this.t = 0; }
    else if (!gate && this.on) this.on = false;
    this.age += N / sr;
    if (!this.started) { out.fill(0); return this.age < 20; }

    const level = Math.min(1, Math.max(0.03, o.breath)) * (0.55 + 0.45 * o.vel);
    const kA = 1 - Math.exp(-1 / (sr * Math.max(0.0015, o.attack / 3)));
    const kR = 1 - Math.exp(-1 / (sr * Math.max(0.004, o.release / 3)));
    const kB = 1 - Math.exp(-1 / (sr * (0.002 + o.attack * 0.12)));     // the reed buzzes almost at once: no bloom
    const kDip = Math.exp(-1 / (sr * 0.015));
    const kNz = 0.55;
    // slow wander, once a block
    const kD = 1 - Math.exp(-2 * Math.PI * 2 * N / sr);
    this.driftP += (Math.random() * 2 - 1 - this.driftP) * kD;
    this.driftB += (Math.random() * 2 - 1 - this.driftB) * kD;
    this.shimmer += (Math.random() * 2 - 1 - this.shimmer) * (1 - Math.exp(-2 * Math.PI * 9 * N / sr));
    const driftCents = this.driftP * 30 * o.drift;
    const f00 = fArr[0], tr0 = trArr[0];
    const fbTop = (${FB_LOW} + ${FB_SPAN} * level * level) * o.bright * Math.pow(f00 / 440, ${FB_TRACK}) * (1 + 0.4 * o.drift * this.driftB);
    const vibFade = Math.min(1, Math.max(0, (this.t - o.vibratoDelay) / 0.35));
    const vibAmt = o.vibrato * vibFade * vibFade * (3 - 2 * vibFade);
    const vInc = 2 * Math.PI * o.vibratoRate * (1 + 0.05 * this.driftB) / sr;
    const floor = ${SOFT_FLOOR} + ${SOFT_FLOOR_LOW} / (1 + Math.pow(f00 / ${SOFT_FLOOR_HZ}, 3));           // low notes will not play softly
    const loud = (floor + (1 - floor) * level) / (floor + (1 - floor) * ${REF_LEVEL}) * (1 + 0.1 * o.drift * this.shimmer);
    const TWO_PI = 2 * Math.PI, LN_CENT = 0.000577622650466;
    const target = this.on ? 1 : 0, many = fArr.length > 1, manyTr = trArr.length > 1;
    let env = this.env, bEnv = this.bEnv, dip = this.dip, phase = this.phase, vphase = this.vphase, t = this.t, nzLp = this.nz;

    for (let i = 0; i < N; i++) {
      const f0 = many ? fArr[i] : f00;
      env += (target - env) * (this.on ? kA : kR);
      bEnv += ((this.on ? env : env * env) - bEnv) * (this.on ? kB : kR * 2.2);
      dip *= kDip;
      const vib = Math.sin(vphase); vphase += vInc;
      // pitch: vibrato, wander, and the reed's first moment a hair under the note
      const cents = vibAmt * 32 * vib + driftCents - 5 * o.tongue * Math.exp(-t / 0.012);
      const f = f0 * Math.exp(cents * LN_CENT);
      phase += f / sr; if (phase >= 1) phase -= 1;
      const squeeze = 1 - 0.3 * dip;
      // the tone: bright from the first moment, and a little brighter on the top of each vibrato wave
      const fb = ${FB_REST} + (fbTop - ${FB_REST}) * bEnv * squeeze * (1 + 0.2 * vibAmt * vib);
      const r = Math.exp(-f / fb);
      const c = Math.cos(TWO_PI * phase);
      const x = (c - r) / (1 - 2 * r * c + r * r);                       // cos φ + r cos 2φ + r² cos 3φ + …
      const size = 1 / Math.sqrt(1 - r * r);                             // how big that sum is, so air and tick keep step with it
      const push = 1 + 0.12 * o.tongue * Math.exp(-t / 0.03);            // a tongued note starts a touch proud
      const p = env * push * squeeze * (1 + 0.25 * vibAmt * vib);
      // air: a little hiss that the reed chops once a cycle, plus the reed's tick as the tongue lets go
      const w = Math.random() * 2 - 1;
      nzLp += (w - nzLp) * kNz;
      const air = nzLp * o.noise * 0.13 * (0.35 + 0.65 * (0.5 + 0.5 * c)) * size;
      const tick = t < 0.025 ? nzLp * o.tongue * 2.2 * Math.exp(-t / 0.003) * size * (this.on ? 1 : 0) : 0;
      out[i] = loud * (manyTr ? trArr[i] : tr0) * (p * (x + air) + tick * 0.5);
      t += 1 / sr;
    }
    this.env = env; this.bEnv = bEnv; this.dip = dip; this.phase = phase; this.vphase = vphase % TWO_PI; this.t = t; this.nz = nzLp;
    if (!this.on && env < 0.0002) return false;
    return true;
  }
}
registerProcessor('${WORKLET_NAME}', OboeReed);
`;

  const workletReady = new WeakMap();
  function loadWorklet(ctx) {
    if (!ctx.audioWorklet) return Promise.reject(new Error('AudioWorklet not supported'));
    if (!workletReady.has(ctx)) {
      // A Blob URL first, then a data: URL (some pages' security policies allow only one)
      const url = URL.createObjectURL(new Blob([WORKLET_SRC], { type: 'application/javascript' }));
      const dataUrl = 'data:application/javascript;base64,' + btoa(unescape(encodeURIComponent(WORKLET_SRC)));
      const p = ctx.audioWorklet.addModule(url)
        .catch(() => ctx.audioWorklet.addModule(dataUrl))
        .finally(() => { try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ } });
      workletReady.set(ctx, p);
      p.catch(() => workletReady.delete(ctx));
    }
    return workletReady.get(ctx);
  }

  // A room: early reflections and a 1.5 s tail. Smaller and brighter than the horn's (an oboe's sound goes forward)
  const rooms = new WeakMap();
  function roomFor(ctx) {
    if (rooms.has(ctx)) return rooms.get(ctx);
    const sr = ctx.sampleRate, len = Math.floor(sr * 1.8);
    const ir = ctx.createBuffer(2, len, sr);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        d[i] = (Math.random() * 2 - 1) * Math.exp(-t / 0.3) * (t < 0.01 ? t / 0.01 : 1);
      }
      for (const [ms, g] of [[11, .5], [17, .36], [24, .3], [33, .22], [45, .16], [58, .1]]) {
        const k = Math.floor(sr * (ms + c * 2.7) / 1000); if (k < len) d[k] += g * (c ? -1 : 1);
      }
      let lp = 0; for (let i = 0; i < len; i++) { lp += 0.42 * (d[i] - lp); d[i] = lp; }
    }
    rooms.set(ctx, ir);
    return ir;
  }

  // ------------------------------------------------------------------------
  // One sounding note
  // ------------------------------------------------------------------------
  class Voice {
    constructor(synth, midi, velocity, when) {
      const ctx = synth.ctx, p = synth.params, timbre = TIMBRES[p.timbre] || TIMBRES.full;
      this.synth = synth; this.start = when; this.released = false; this.plannedOff = null;
      const f = mtof(midi), norm = normFor(f, timbre, ctx.sampleRate);
      if (synth.workletOk) {
        this.node = new AudioWorkletNode(ctx, WORKLET_NAME, {
          numberOfInputs: 0, numberOfOutputs: 1, outputChannelCount: [1],
          processorOptions: {
            attack: p.attack, release: p.release, breath: p.breath, tongue: p.tongue, noise: p.noise,
            vibrato: p.vibrato, vibratoRate: p.vibratoRate, vibratoDelay: p.vibratoDelay, drift: p.drift,
            vel: velocity, bright: timbre.bright,
          },
        });
        this.freq = this.node.parameters.get('frequency');
        this.gate = this.node.parameters.get('gate');
        this.trim = this.node.parameters.get('trim');
        this.freq.value = f;
        this.freq.setValueAtTime(f, ctx.currentTime);
        this.trim.value = norm;
        this.trim.setValueAtTime(norm, ctx.currentTime);
        this.gate.setValueAtTime(0, ctx.currentTime);
        this.gate.setValueAtTime(1, when);
        this.node.connect(synth.bus);
      } else {
        // No AudioWorklet (an old browser): one fixed overtone recipe and a volume envelope
        const level = clamp(p.breath, 0.03, 1) * (0.55 + 0.45 * velocity);
        const r = Math.exp(-f / fbFor(f, level, timbre.bright));
        const count = Math.min(64, Math.floor(ctx.sampleRate / 2 / f));
        const real = new Float32Array(count + 1), imag = new Float32Array(count + 1);
        for (let n = 1; n <= count; n++) real[n] = Math.pow(r, n - 1);
        this.osc = ctx.createOscillator();
        this.osc.setPeriodicWave(ctx.createPeriodicWave(real, imag, { disableNormalization: true }));
        this.osc.frequency.setValueAtTime(f, ctx.currentTime);
        this.freq = this.osc.frequency;
        this.amp = ctx.createGain();
        this.peak = loudFor(f, level) * norm;
        this.amp.gain.setValueAtTime(0, when);
        this.amp.gain.setTargetAtTime(this.peak, when, Math.max(0.003, p.attack / 3));
        this.osc.connect(this.amp).connect(synth.bus);
        this.osc.start(when);
      }
    }

    // Slur to another note without tonguing: the keys change the pitch almost at once and the tone pinches for a moment
    glide(midi, when, time) {
      const ctx = this.synth.ctx, f = mtof(midi);
      const timbre = TIMBRES[this.synth.params.timbre] || TIMBRES.full;
      when = Math.max(when, ctx.currentTime);
      time = Math.max(0.004, time);
      this.freq.cancelScheduledValues(when);
      this.freq.setValueAtTime(this.freq.value, when);
      this.freq.exponentialRampToValueAtTime(f, when + time);
      if (this.node) {
        // the level trim moves to the new note's along with the pitch
        this.trim.cancelScheduledValues(when);
        this.trim.setValueAtTime(this.trim.value, when);
        this.trim.linearRampToValueAtTime(normFor(f, timbre, ctx.sampleRate), when + time);
        this.node.port.postMessage({ slur: time < 0.1 });
      }
    }

    release(when) {
      if (this.released) return;
      this.released = true;
      const ctx = this.synth.ctx, rel = this.synth.params.release;
      when = Math.max(when, ctx.currentTime);
      if (this.node) {
        this.gate.cancelScheduledValues(when);
        this.gate.setValueAtTime(0, when);
      } else {
        this.amp.gain.cancelScheduledValues(when);
        this.amp.gain.setTargetAtTime(0, when, Math.max(0.004, rel / 3));
        this.osc.stop(when + rel * 3 + 0.1);
      }
      const ms = (when - ctx.currentTime + rel * 4 + 0.4) * 1000;
      setTimeout(() => {
        try { (this.node || this.amp).disconnect(); } catch (e) { /* ignore */ }
        this.synth._forget(this);
      }, ms);
    }
  }

  // ------------------------------------------------------------------------
  // OboeSynth: public API
  // ------------------------------------------------------------------------
  class OboeSynth {
    static async create(ctx, options = {}) {
      const s = new OboeSynth(ctx, options);
      try { await loadWorklet(ctx); s.workletOk = true; }
      catch (e) { console.warn('[OboeSynth] AudioWorklet unavailable, using the simple voice:', e.message); }
      return s;
    }

    constructor(ctx, options = {}) {
      this.ctx = ctx;
      this.params = Object.assign({}, DEFAULTS, options);
      if (!TIMBRES[this.params.timbre]) this.params.timbre = 'full';
      this.voices = new Set();
      this.byNote = new Map();
      this.workletOk = false;

      // voices -> bus -> tube (high-pass) -> eq -> smear (all-pass) -> dry + room -> master -> limiter -> output
      this.bus = ctx.createGain();
      this.chain = [];
      this.eqOut = ctx.createGain();
      this.dry = ctx.createGain();
      this.wet = ctx.createGain();
      this.convolver = ctx.createConvolver();
      this.convolver.buffer = roomFor(ctx);
      this.master = ctx.createGain();
      this.limiter = ctx.createDynamicsCompressor();
      this.limiter.threshold.value = -6; this.limiter.knee.value = 6;
      this.limiter.ratio.value = 5; this.limiter.attack.value = 0.004; this.limiter.release.value = 0.16;
      this.output = ctx.createGain();
      this.eqOut.connect(this.dry); this.eqOut.connect(this.convolver);
      this.convolver.connect(this.wet);
      this.dry.connect(this.master); this.wet.connect(this.master);
      this.master.connect(this.limiter); this.limiter.connect(this.output);
      this._buildChain();
      this._applyMix();
    }

    connect(dest) { this.output.connect(dest); return dest; }
    disconnect() { this.output.disconnect(); }

    set(name, value) {
      if (!(name in DEFAULTS)) throw new Error('Unknown parameter: ' + name);
      if (name === 'timbre' && !TIMBRES[value]) throw new Error('Unknown timbre: ' + value);
      this.params[name] = value;
      if (name === 'timbre') this._buildChain();
      if (name === 'reverb' || name === 'volume') this._applyMix();
    }
    get(name) { return this.params[name]; }

    /** Start a note. `note` is the SOUNDING pitch as a MIDI number (fractions allowed). */
    noteOn(note, velocity = 0.8, when) {
      const ctx = this.ctx;
      when = Math.max(when == null ? ctx.currentTime : when, ctx.currentTime);
      const midi = note + (this.params.transpose || 0);
      if (this.params.mono) {
        const held = [...this.voices].filter(v => !v.released && v.start <= when + 1e-4 &&
          (v.plannedOff == null || v.plannedOff > when - 1e-3)).pop();
        if (held) {
          this._unmap(held);
          held.glide(midi, when, this.params.glide);
          held.note = note;
          held.plannedOff = null;
          this._map(note, held);
          return held;
        }
        for (const v of this.voices) if (!v.released) v.release(v.plannedOff != null ? Math.min(v.plannedOff, when) : when);
      }
      const voice = new Voice(this, midi, velocity, when);
      voice.note = note;
      this.voices.add(voice);
      this._map(note, voice);
      return voice;
    }

    noteOff(note, when) {
      const list = this.byNote.get(note);
      if (!list || !list.length) return;
      const v = list.shift();
      if (!list.length) this.byNote.delete(note);
      v.release(when == null ? this.ctx.currentTime : when);
    }

    playNote(note, duration = 0.5, velocity = 0.8, when) {
      const t = Math.max(when == null ? this.ctx.currentTime : when, this.ctx.currentTime);
      const v = this.noteOn(note, velocity, t);
      const list = this.byNote.get(note);
      if (list) { const i = list.indexOf(v); if (i >= 0) list.splice(i, 1); if (!list.length) this.byNote.delete(note); }
      const offAt = t + Math.max(0.03, duration);
      if (this.params.mono) {
        v.plannedOff = offAt;
        const check = () => { if (v.note === note && !v.released) v.release(offAt); };
        const ms = (offAt - this.ctx.currentTime) * 1000 - 30;
        if (ms <= 0) check(); else setTimeout(check, ms);
      } else {
        v.release(offAt);
      }
      return v;
    }

    allNotesOff(when) { for (const v of [...this.voices]) v.release(when == null ? this.ctx.currentTime : when); this.byNote.clear(); }

    dispose() {
      this.allNotesOff();
      setTimeout(() => { try { this.output.disconnect(); } catch (e) { /* ignore */ } }, 500);
    }

    _map(note, v) { if (!this.byNote.has(note)) this.byNote.set(note, []); this.byNote.get(note).push(v); }
    _unmap(v) { for (const [n, list] of this.byNote) { const i = list.indexOf(v); if (i >= 0) { list.splice(i, 1); if (!list.length) this.byNote.delete(n); } } }
    _forget(v) { this.voices.delete(v); this._unmap(v); }

    _buildChain() {
      const ctx = this.ctx, timbre = TIMBRES[this.params.timbre] || TIMBRES.full;
      try { this.bus.disconnect(); } catch (e) { /* ignore */ }
      for (const f of this.chain) { try { f.disconnect(); } catch (e) { /* ignore */ } }
      this.chain = [];
      // The tube and its tone holes: 6 dB per octave up to the cutoff, level above (a one-pole high-pass)
      const K = Math.tan(Math.PI * timbre.hp / ctx.sampleRate);
      if (ctx.createIIRFilter) this.chain.push(ctx.createIIRFilter([1 / (1 + K), -1 / (1 + K)], [1, (K - 1) / (K + 1)]));
      timbre.eq.forEach(b => {
        const f = ctx.createBiquadFilter();
        f.type = b.type; f.frequency.value = b.f;
        if (b.gain != null) f.gain.value = b.gain;
        if (b.q) f.Q.value = b.q;
        this.chain.push(f);
      });
      // The tube also smears each puff out a little in time. An all-pass does that: the tone is untouched (so the
      // level trim above still holds), but the wave's sharp peaks come down by a quarter, which leaves headroom.
      const smear = ctx.createBiquadFilter();
      smear.type = 'allpass'; smear.frequency.value = 900; smear.Q.value = 0.8;
      this.chain.push(smear);
      let prev = this.bus;
      for (const f of this.chain) { prev.connect(f); prev = f; }
      prev.connect(this.eqOut);
    }

    _applyMix() {
      const r = clamp(this.params.reverb, 0, 1), t = this.ctx.currentTime;
      const to = (param, v) => { param.cancelScheduledValues(t); param.setValueAtTime(param.value, t); param.setTargetAtTime(v, t, 0.02); };
      to(this.dry.gain, 1 - 0.3 * r);
      to(this.wet.gain, r * 0.85);
      to(this.master.gain, clamp(this.params.volume, 0, 1.5) / 0.8);
    }
  }

  OboeSynth.TIMBRES = Object.keys(TIMBRES);
  OboeSynth.TIMBRE_LABELS = Object.fromEntries(Object.keys(TIMBRES).map(k => [k, TIMBRES[k].label]));
  OboeSynth.DEFAULTS = Object.assign({}, DEFAULTS);
  OboeSynth.WORKLET_SOURCE = WORKLET_SRC;
  OboeSynth.mtof = mtof;

  global.OboeSynth = OboeSynth;
  if (typeof module !== 'undefined' && module.exports) module.exports = OboeSynth;
})(typeof window !== 'undefined' ? window : globalThis);
