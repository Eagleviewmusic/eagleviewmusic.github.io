/*!
 * bassoon-synth.js — a Web Audio bassoon (in C, it sounds as written) for the Virtual Bassoon
 *
 * Made from the Virtual Oboe's synth (oboe-synth.js): the same build, voiced from measured bassoon notes.
 *   A bassoon's double reed, like an oboe's, is shut for most of each cycle and lets a short puff of air through once
 *   per cycle. A short puff has every overtone in it, even and odd (the bore is a cone).
 *   The puff is the closed form of  cos φ + r·cos 2φ + r²·cos 3φ + …  where r = exp(-f / fb), and fb says how slowly
 *   the overtones fall away (how bright the note is). Because they fall away like that, nothing is left near the top
 *   of what a sound card can play, even on the lowest note: no false tones (aliasing).
 *
 *   The tone was set from measurements, not by ear (nobody could listen while it was made): the overtone strengths of
 *   17 bassoon notes, B♭1 to F4, from the SHARC timbre database (Gregory Sandell's analysis of the McGill University
 *   Master Samples: one bassoon, one player, one microphone). Against those 17 notes the default tone is 4 dB out,
 *   band by band; by the same measure one of those notes is 6.5 dB from its neighbour.
 *   (_tools/tune-check.html has the numbers and does the sum.) What they show, and so what makes this a bassoon:
 *   - Nearly all of the sound is in one ring that does not move with the note, from about 350 to 600 Hz and strongest
 *     near 475 Hz (the bassoon's dark "aw"). That agrees with the figure usually quoted (a main formant at 440 to
 *     500 Hz), but it is far stronger and steeper than I first drew it: by 800 Hz the sound is 20 dB down.
 *   - The second ring is weak: about 20 to 25 dB under the first, and wide (1100 to 1500 Hz; it is usually quoted as
 *     1220–1280 Hz, or 1150 Hz). Above 2000 Hz there is next to nothing (40 dB down and falling).
 *   - On the lowest notes (B♭1 to about F2) the bottom four overtones are about 8 dB under the ring, not buried: the
 *     note has weight, and it buzzes because overtones 5 to 11 crowd together inside the ring.
 *   - From G2 to B3 the bottom overtone is weak (10 to 19 dB under the ring) and the overtone nearest 475 Hz carries
 *     the note: full, warm and covered.
 *   - From about C4 the ring no longer fits: at E4 and F4 the strongest overtone is the second, near 680 Hz, where a
 *     low note has almost nothing. So from C4 up the bottom six overtones are set note by note (UPPER below).
 *   - Above F4 I had no measurements. Those notes carry the F4 shape on: the bottom overtone takes over, with some of
 *     the second and a little of the third and fourth, less and less toward the top: thin and plaintive. A guess.
 *   The rest is the bassoon's manner, not its spectrum:
 *   - A long tube is slow to speak: the lower the note, the longer its start and its ending take (a few cycles of
 *     the note), and the start is softer than an oboe's. That also keeps the low notes free of clicks.
 *   - Bassoonists use less vibrato than oboists, and a slower one: it is on, but light (about 6 cents each way at
 *     5.3 per second, with a gentle wave in loudness and tone that fades in). Set vibrato to 0 for none.
 *   - The sound leaves the holes all along the tube and the bell points up: a little more room than the oboe's, and
 *     a darker one.
 *
 * One note = one AudioWorklet voice (a phase counter, so every note is exactly in tune).
 *
 *   const synth = await BassoonSynth.create(audioCtx, { timbre: 'full' });
 *   synth.connect(audioCtx.destination);
 *   synth.noteOn(57);  synth.noteOff(57);      // the SOUNDING pitch as a MIDI note (57 = A3; the bassoon plays B♭1 34 to F♯5 78)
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
    breath: 0.65,        // 0..1 how hard it is blown: louder and a little brighter (a bassoon changes less than brass)
    attack: 0.03,        // tonguing, seconds: "tu" is short, "du" is long (low notes take a few cycles more by themselves)
    release: 0.09,
    tongue: 0.3,         // 0..1 the reed's little tick at the start of a tongued note
    noise: 0.2,          // 0..1 air you can hear in the tone
    vibrato: 0.2,        // 0..1 (0.2 is about 6 cents each way, with a gentle wave in loudness and tone)
    vibratoRate: 5.3,    // per second
    vibratoDelay: 0.4,   // seconds before it fades in
    drift: 0.25,         // 0..1 slow, tiny wander in pitch and tone
    reverb: 0.25,        // 0..1 the room: a little more than the oboe's 0.2 (the horn's 0.36 is much more)
    glide: 0.03,         // slur time, seconds (the keys change the note almost at once)
  };

  // bright: scales how bright the reed's puff is.  hp: below this (Hz) less and less sound gets out (only rumble).
  // eq, in this order: the sound under the main ring held down, the main ring, the drop above it, the second ring,
  // and the top taken off. gain: level trim. (Only lowshelf, peaking and highshelf: those are the ones the level
  // trim works out.)
  const TIMBRES = {
    // The German (Heckel) orchestral sound, fitted to the measured notes: dark and round, nearly all of it in the ring
    full:   { label: 'Full',   bright: 1,    hp: 40, gain: 1,
      eq: [{ type: 'lowshelf', f: 300, gain: -9.5 }, { type: 'peaking', f: 475, gain: 13, q: 2.4 },
        { type: 'highshelf', f: 650, gain: -15 }, { type: 'peaking', f: 1320, gain: 8, q: 2.2 },
        { type: 'highshelf', f: 1900, gain: -7 }] },
    // A harder, narrower reed (nearer the French bassoon): more of the sound above the ring, so brighter, more
    // nasal and buzzy. About as bright as the brightest of the measured notes (C2)
    reedy:  { label: 'Reedy',  bright: 1.2,  hp: 40, gain: 0.97,
      eq: [{ type: 'lowshelf', f: 320, gain: -10 }, { type: 'peaking', f: 500, gain: 11.5, q: 2.1 },
        { type: 'highshelf', f: 700, gain: -13 }, { type: 'peaking', f: 1380, gain: 9, q: 2 },
        { type: 'highshelf', f: 2200, gain: -6 }] },
    // Soft and covered (dolce): a softer reed and a gentle breath, hardly anything above the ring. About as dark as
    // the darkest of the measured notes (B♭2, B♭3)
    mellow: { label: 'Mellow', bright: 0.86, hp: 40, gain: 1.03,
      eq: [{ type: 'lowshelf', f: 290, gain: -9.5 }, { type: 'peaking', f: 455, gain: 12.5, q: 2.2 },
        { type: 'highshelf', f: 620, gain: -17 }, { type: 'peaking', f: 1280, gain: 5.5, q: 2 },
        { type: 'highshelf', f: 1700, gain: -9 }] },
  };

  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const ftom = f => 69 + 12 * Math.log2(f / 440);

  // How bright (fb, Hz) a note is at full pressure for a given loudness 0..1. The worklet uses the same sum.
  // FB_SPAN is small beside FB_LOW: a bassoon is reedy when soft and only a little brighter when loud.
  // FB_TRACK is below zero: the puff of a low note is the richest, the top notes thin out. FB_REF (Hz) is the note
  // where fb is exactly the sum in the brackets: A3, the middle of the bassoon.
  // (FB_LOW + 0.35 × FB_SPAN and FB_TRACK are from the fit to the measured notes, with the filters above.)
  // FB_REST is the tone as a note starts and as it dies away.
  // REF_LEVEL is the usual loudness: the breath as it comes, at the usual key velocity (0.8).
  const FB_LOW = 480, FB_SPAN = 320, FB_REST = 300, FB_TRACK = -0.26, FB_REF = 220;
  const REF_LEVEL = Math.round(DEFAULTS.breath * (0.55 + 0.45 * 0.8) * 1000) / 1000;
  const fbFor = (f0, level, bright) => (FB_LOW + FB_SPAN * level * level) * bright * Math.pow(f0 / FB_REF, FB_TRACK);

  // How loud a note is for a given loudness 0..1, against the usual loudness.
  // The range from soft to loud is small, and smaller still at the bottom: a bassoon's low notes will not play softly.
  const SOFT_FLOOR = 0.3, SOFT_FLOOR_LOW = 0.3, SOFT_FLOOR_HZ = 90;
  const loudFor = (f0, level) => {
    const floor = SOFT_FLOOR + SOFT_FLOOR_LOW / (1 + Math.pow(f0 / SOFT_FLOOR_HZ, 3));
    return (floor + (1 - floor) * level) / (floor + (1 - floor) * REF_LEVEL);
  };

  // A long tube is slow to speak and slow to stop. These are how many cycles of the note are added to the start,
  // to the tone's start and to the ending (at B♭1 one cycle is 17 ms; at the top it is little more than 1 ms).
  const SPEAK_CYCLES = 0.6, BLOOM_CYCLES = 0.3, STOP_CYCLES = 0.25;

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

  // One set of filters fits the measured notes from G2 to B3 (but for the bottom overtone). At both ends the bottom
  // overtones need setting note by note. The puff lets that be done exactly: overtone k is r^(k-1)·cos kφ, so
  // adding (g - 1) times that to the sum makes that one overtone g times as strong and leaves the others alone.
  // Six overtones can be set.
  const OG_COUNT = 6;
  // The lowest notes: the bottom four overtones are stronger than the filters leave them (measured at B♭1, C2 and F2:
  // about 8 dB under the ring). LOWEST.db is what to add, all of it up to C#2, none from G2 up.
  const LOWEST = { full: 37, none: 43, db: [6, 6, 5, 3, 0, 0] };
  // The middle notes: the bottom overtone alone is weaker than the filters leave it (measured from G2 to B♭3: 10 to
  // 19 dB under the ring, 14 on average; the filters give 10). MIDDLE.db is what to add to it: none at G2, all of it
  // from B♭2 to A3, none again at B3, where the upper notes begin.
  const MIDDLE = { from: 43, full: 46, until: 57, none: 59, db: -3.5 };
  // The notes above B3: UPPER.db is how strong each of the bottom six overtones should be, in dB against the
  // strongest, at the notes in UPPER.notes (MIDI). C4 to F4 are the measured notes, smoothed (one note to the next
  // they jump about). G4 and up are not measured: they carry the F4 shape on, thinning toward the top.
  const UPPER = {
    from: 59, full: 62,                         // no change at B3 and below, all of it from D4 up
    notes: [60, 62, 64, 65, 67, 69, 72, 76, 78],
    db: [[-3.5, 0, -18, -21, -26, -33], [-2, 0, -15, -24, -29, -34], [-4.5, 0, -14, -24, -29, -33],
      [-6, 0, -17, -22, -27, -35], [-1, -2.5, -18, -25, -31, -39], [0, -7.5, -19, -26, -33, -41],
      [0, -11, -22, -30, -38, -46], [0, -13, -25, -34, -43, -52], [0, -14, -27, -37, -47, -57]],
  };
  const OG_LO = 33, OG_HI = 79, OG_STEP = 0.25;     // the worklet's table: A1 to G5 in quarter semitones
  // What to multiply overtones 1 to 6 by for a note at f0. The upper notes' are worked out against the "full" tone's
  // filters and used for every tone, so "reedy" and "mellow" still differ up there. (Past the table's ends, outside
  // the bassoon, it stays as at the end.)
  function overtoneGains(f0, sampleRate) {
    const midi = clamp(ftom(f0), OG_LO, OG_HI);
    const low = clamp((LOWEST.none - midi) / (LOWEST.none - LOWEST.full), 0, 1);
    if (low > 0) return LOWEST.db.map(v => Math.pow(10, low * v / 20));
    const blend = clamp((midi - UPPER.from) / (UPPER.full - UPPER.from), 0, 1);
    if (blend <= 0) {
      const mid = Math.min(clamp((midi - MIDDLE.from) / (MIDDLE.full - MIDDLE.from), 0, 1), clamp((MIDDLE.none - midi) / (MIDDLE.none - MIDDLE.until), 0, 1));
      return LOWEST.db.map((v, k) => k ? 1 : Math.pow(10, mid * MIDDLE.db / 20));
    }
    const N = UPPER.notes, last = N.length - 1;
    let i = 0; while (i < last - 1 && midi > N[i + 1]) i++;
    const t = clamp((midi - N[i]) / (N[i + 1] - N[i]), 0, 1);
    const want = UPPER.db[i].map((v, k) => v + (UPPER.db[i + 1][k] - v) * t);
    f0 = mtof(midi);
    const r = Math.exp(-f0 / fbFor(f0, REF_LEVEL, TIMBRES.full.bright)), through = chainPower(TIMBRES.full, sampleRate);
    const have = want.map((v, k) => 20 * k * Math.log10(r) + 10 * Math.log10(through((k + 1) * f0)));
    const top = Math.max(...have);
    return want.map((v, k) => Math.pow(10, blend * (v - (have[k] - top)) / 20));
  }
  // The same as a table for the worklet (it reads between the lines, so a slur moves through it smoothly)
  const overtoneTables = new Map();
  function overtoneTable(sampleRate) {
    if (!overtoneTables.has(sampleRate)) {
      const g = [];
      for (let m = OG_LO; m <= OG_HI + 1e-9; m += OG_STEP) g.push(...overtoneGains(mtof(m), sampleRate));
      overtoneTables.set(sampleRate, new Float32Array(g));
    }
    return overtoneTables.get(sampleRate);
  }

  // Level trim per note: the power of the puff after the timbre's filters, at the usual loudness, so a scale comes
  // out even. Even on a meter is not even to the ear, which is keener near 700 Hz (where the top notes and the
  // strongest overtone of E4 and F4 are) than near 450 Hz and below: the trim goes half way between the two, so
  // those notes come out a decibel or so lower on a meter. (earGain is the usual curve for that, "A-weighting";
  // EAR_REF is what it makes of a middle note.) The lowest notes are left a little stronger: on a bassoon they are
  // loud and hard to play softly, and a small speaker loses their bottom.
  const LEVEL = 0.08, EAR_REF = 0.42;
  const earGain = f => {
    const f2 = f * f;
    return 1.2589 * 148693636 * f2 * f2 / ((f2 + 424.36) * Math.sqrt((f2 + 11599.29) * (f2 + 544496.41)) * (f2 + 148693636));
  };
  function normFor(f0, timbre, sampleRate) {
    const r = Math.exp(-f0 / fbFor(f0, REF_LEVEL, timbre.bright));
    const through = chainPower(timbre, sampleRate), og = overtoneGains(f0, sampleRate);
    let power = 0, ear = 0, a = 1;
    for (let n = 1; n * f0 < sampleRate / 2 && n < 500 && a > 1e-6; n++) {
      const v = a * (n <= OG_COUNT ? og[n - 1] : 1), p = 0.5 * v * v * through(n * f0), e = earGain(n * f0);
      power += p; ear += p * e * e;
      a *= r;
    }
    const low = 1 + 0.08 / (1 + Math.pow(f0 / 120, 4));
    return LEVEL * timbre.gain * low * Math.pow(EAR_REF * power / ear, 0.25) / Math.sqrt(power);
  }

  // ------------------------------------------------------------------------
  // The voice, as an AudioWorklet (registered from a Blob URL)
  // ------------------------------------------------------------------------
  const WORKLET_NAME = 'bassoon-reed';
  const WORKLET_SRC = `
class BassoonReed extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: 'frequency', defaultValue: 220, minValue: 20, maxValue: 8000, automationRate: 'a-rate' },
      { name: 'gate', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
      { name: 'trim', defaultValue: 0.1, minValue: 0, maxValue: 100, automationRate: 'a-rate' },
    ];
  }
  constructor(options) {
    super();
    this.o = Object.assign({ attack: 0.03, release: 0.09, breath: 0.65, tongue: 0.3, noise: 0.2, vibrato: 0.2,
      vibratoRate: 5.3, vibratoDelay: 0.4, drift: 0.25, vel: 0.8, bright: 1 }, options.processorOptions || {});
    this.phase = 0.75 + 0.2 * Math.random();     // the first puff comes in the first quarter of a cycle: a low note starts on time
    this.vphase = 0;
    this.env = 0; this.bEnv = 0; this.dip = 0;
    this.t = 0; this.age = 0;
    this.on = false; this.started = false;
    this.driftP = 0; this.driftB = 0; this.shimmer = 0; this.nz = 0;
    this.og = this.o.og || null;                 // the table of overtone gains: ${OG_COUNT} per quarter semitone
    this.g = new Float64Array(${OG_COUNT}).fill(1);      // the ones in use now
    this.port.onmessage = e => {
      const m = e.data || {};
      if (m.set) Object.assign(this.o, m.set);
      if (m.slur) this.dip = 1;
    };
  }
  // The overtone gains for a note at f Hz, read from the table into this.g. False if they are all 1 (nothing to do).
  gains(f) {
    const at = Math.min(${(OG_HI - OG_LO) / OG_STEP} - 1e-6, Math.max(0, (69 + 12 * Math.log2(f / 440) - ${OG_LO}) / ${OG_STEP}));
    const k = Math.floor(at) * ${OG_COUNT}, u = at - Math.floor(at), og = this.og, g = this.g;
    let any = false;
    for (let j = 0; j < ${OG_COUNT}; j++) {
      const v = og[k + j] + (og[k + j + ${OG_COUNT}] - og[k + j]) * u;
      g[j] = v; if (v !== 1) any = true;
    }
    return any;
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
    const f00 = fArr[0], tr0 = trArr[0];
    const cycle = 1 / Math.max(30, f00);                                  // one cycle of the note, seconds
    // a long tube is slow to speak and to stop: a few cycles of the note on top of the tonguing
    const kA = 1 - Math.exp(-1 / (sr * (Math.max(0.0015, o.attack / 3) + ${SPEAK_CYCLES} * cycle)));
    const kR = 1 - Math.exp(-1 / (sr * (Math.max(0.004, o.release / 3) + ${STOP_CYCLES} * cycle)));
    const kB = 1 - Math.exp(-1 / (sr * (0.003 + o.attack * 0.15 + ${BLOOM_CYCLES} * cycle)));   // the reed buzzes almost at once: little bloom
    const kDip = Math.exp(-1 / (sr * 0.018));
    const kNz = 0.55;
    // slow wander, once a block
    const kD = 1 - Math.exp(-2 * Math.PI * 2 * N / sr);
    this.driftP += (Math.random() * 2 - 1 - this.driftP) * kD;
    this.driftB += (Math.random() * 2 - 1 - this.driftB) * kD;
    this.shimmer += (Math.random() * 2 - 1 - this.shimmer) * (1 - Math.exp(-2 * Math.PI * 9 * N / sr));
    const driftCents = this.driftP * 30 * o.drift;
    const fbTop = (${FB_LOW} + ${FB_SPAN} * level * level) * o.bright * Math.pow(f00 / ${FB_REF}, ${FB_TRACK}) * (1 + 0.4 * o.drift * this.driftB);
    const vibFade = Math.min(1, Math.max(0, (this.t - o.vibratoDelay) / 0.4));
    const vibAmt = o.vibrato * vibFade * vibFade * (3 - 2 * vibFade);
    const vInc = 2 * Math.PI * o.vibratoRate * (1 + 0.05 * this.driftB) / sr;
    const floor = ${SOFT_FLOOR} + ${SOFT_FLOOR_LOW} / (1 + Math.pow(f00 / ${SOFT_FLOOR_HZ}, 3));           // low notes will not play softly
    const loud = (floor + (1 - floor) * level) / (floor + (1 - floor) * ${REF_LEVEL}) * (1 + 0.1 * o.drift * this.shimmer);
    const airAmt = 0.26 * (1 + 1 / (1 + (f00 / 150) * (f00 / 150)));                                // the low notes are the breathiest
    // overtones 1 to ${OG_COUNT}, set one by one: this note's gains from the table. While a slur moves the pitch they are read
    // again for every sample, so they never run ahead of the pitch or behind it.
    const g = this.g, sliding = !!this.og && fArr.length > 1 && fArr[N - 1] !== f00;
    let shaped = this.og ? this.gains(f00) : false;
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
      const cents = vibAmt * 32 * vib + driftCents - 5 * o.tongue * Math.exp(-t / 0.015);
      const f = f0 * Math.exp(cents * LN_CENT);
      phase += f / sr; if (phase >= 1) phase -= 1;
      const squeeze = 1 - 0.3 * dip;
      // the tone: reedy from the first moment, and a little brighter on the top of each vibrato wave
      const fb = ${FB_REST} + (fbTop - ${FB_REST}) * bEnv * squeeze * (1 + 0.3 * vibAmt * vib);
      const r = Math.exp(-f / fb);
      const c = Math.cos(TWO_PI * phase);
      let x = (c - r) / (1 - 2 * r * c + r * r);                         // cos φ + r cos 2φ + r² cos 3φ + …
      if (sliding) shaped = this.gains(f0);
      if (shaped) {                                                      // the bottom overtones, set one by one
        const c2 = 2 * c * c - 1, c3 = 2 * c * c2 - c, c4 = 2 * c * c3 - c2, c5 = 2 * c * c4 - c3, c6 = 2 * c * c5 - c4;   // cos 2φ … cos 6φ
        x += (g[0] - 1) * c + r * ((g[1] - 1) * c2 + r * ((g[2] - 1) * c3 + r * ((g[3] - 1) * c4 + r * ((g[4] - 1) * c5 + r * (g[5] - 1) * c6))));
      }
      const size = 1 / Math.sqrt(1 - r * r);                             // how big that sum is, so air and tick keep step with it
      const push = 1 + 0.1 * o.tongue * Math.exp(-t / 0.04);             // a tongued note starts a touch proud
      const p = env * push * squeeze * (1 + 0.45 * vibAmt * vib);        // a bassoon's vibrato is more loudness than pitch
      // air: a little hiss that the reed chops once a cycle, plus the reed's soft tick as the tongue lets go
      const w = Math.random() * 2 - 1;
      nzLp += (w - nzLp) * kNz;
      const air = nzLp * o.noise * airAmt * (0.35 + 0.65 * (0.5 + 0.5 * c)) * size;
      const tick = t < 0.04 ? nzLp * o.tongue * 4.5 * (1 - Math.exp(-t / 0.0006)) * Math.exp(-t / 0.005) * size * (this.on ? 1 : 0) : 0;
      out[i] = loud * (manyTr ? trArr[i] : tr0) * (p * (x + air) + tick * 0.5);
      t += 1 / sr;
    }
    this.env = env; this.bEnv = bEnv; this.dip = dip; this.phase = phase; this.vphase = vphase % TWO_PI; this.t = t; this.nz = nzLp;
    if (!this.on && env < 0.0002) return false;
    return true;
  }
}
registerProcessor('${WORKLET_NAME}', BassoonReed);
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

  // A room: early reflections and a 1.6 s tail. A little longer and darker than the oboe's (a bassoon's sound leaves
  // all along the tube and its bell points at the ceiling).
  // The tail is noise, and any room made of noise is louder at some pitches than at others. That hardly shows on a
  // low note (dozens of overtones, it evens out) but a top note is nearly one pure overtone: over 300 such rooms the
  // 45 notes came out between 1.6 and 4.7 dB apart because of the room alone. So the noise is not new each time: it
  // is always the same (ROOM_SEED), from the most even room of those 300 (1.6 dB, at 44100 and 48000 samples a second).
  const ROOM_SEED = 274;
  function seededNoise(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rooms = new WeakMap();
  function roomFor(ctx) {
    if (rooms.has(ctx)) return rooms.get(ctx);
    const sr = ctx.sampleRate, len = Math.floor(sr * 1.9), random = seededNoise(ROOM_SEED);
    const ir = ctx.createBuffer(2, len, sr);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        d[i] = (random() * 2 - 1) * Math.exp(-t / 0.32) * (t < 0.01 ? t / 0.01 : 1);
      }
      for (const [ms, g] of [[12, .5], [19, .36], [26, .3], [35, .22], [47, .16], [61, .1]]) {
        const k = Math.floor(sr * (ms + c * 2.7) / 1000); if (k < len) d[k] += g * (c ? -1 : 1);
      }
      let lp = 0; for (let i = 0; i < len; i++) { lp += 0.34 * (d[i] - lp); d[i] = lp; }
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
            vel: velocity, bright: timbre.bright, og: overtoneTable(ctx.sampleRate),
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
        const count = Math.min(120, Math.floor(ctx.sampleRate / 2 / f));
        const real = new Float32Array(count + 1), imag = new Float32Array(count + 1);
        const og = overtoneGains(f, ctx.sampleRate);
        for (let n = 1; n <= count; n++) real[n] = Math.pow(r, n - 1) * (n <= OG_COUNT ? og[n - 1] : 1);
        this.osc = ctx.createOscillator();
        this.osc.setPeriodicWave(ctx.createPeriodicWave(real, imag, { disableNormalization: true }));
        this.osc.frequency.setValueAtTime(f, ctx.currentTime);
        this.freq = this.osc.frequency;
        this.amp = ctx.createGain();
        this.peak = loudFor(f, level) * norm;
        this.amp.gain.setValueAtTime(0, when);
        this.amp.gain.setTargetAtTime(this.peak, when, Math.max(0.003, p.attack / 3) + SPEAK_CYCLES / f);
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
      const from = this.freq.value > 0 ? this.freq.value : f;
      this.freq.cancelScheduledValues(when);
      this.freq.setValueAtTime(from, when);
      this.freq.exponentialRampToValueAtTime(f, when + time);
      if (this.node) {
        // the level trim follows the pitch through the slur, note by note on the way (eight short ramps): a wide slow
        // slur passes through notes whose trim is nothing like half way between the two ends
        this.trim.cancelScheduledValues(when);
        this.trim.setValueAtTime(this.trim.value, when);
        for (let i = 1; i <= 8; i++) {
          this.trim.linearRampToValueAtTime(normFor(from * Math.pow(f / from, i / 8), timbre, ctx.sampleRate), when + time * i / 8);
        }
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
      const ms = (when - ctx.currentTime + rel * 4 + 0.5) * 1000;
      setTimeout(() => {
        try { (this.node || this.amp).disconnect(); } catch (e) { /* ignore */ }
        this.synth._forget(this);
      }, ms);
    }
  }

  // ------------------------------------------------------------------------
  // BassoonSynth: public API
  // ------------------------------------------------------------------------
  class BassoonSynth {
    static async create(ctx, options = {}) {
      const s = new BassoonSynth(ctx, options);
      try { await loadWorklet(ctx); s.workletOk = true; }
      catch (e) { console.warn('[BassoonSynth] AudioWorklet unavailable, using the simple voice:', e.message); }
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
      // The long tube also smears each puff out in time. All-passes do that: the tone is untouched (so the level trim
      // above still holds), but the wave's sharp peaks come down. On the low notes, where the puffs are far apart and
      // stand tall, two of them bring the peaks down by more than a third, which leaves headroom.
      for (const hz of [300, 900]) {
        const smear = ctx.createBiquadFilter();
        smear.type = 'allpass'; smear.frequency.value = hz; smear.Q.value = 0.8;
        this.chain.push(smear);
      }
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

  BassoonSynth.TIMBRES = Object.keys(TIMBRES);
  BassoonSynth.TIMBRE_LABELS = Object.fromEntries(Object.keys(TIMBRES).map(k => [k, TIMBRES[k].label]));
  BassoonSynth.DEFAULTS = Object.assign({}, DEFAULTS);
  BassoonSynth.WORKLET_SOURCE = WORKLET_SRC;
  BassoonSynth.mtof = mtof;

  global.BassoonSynth = BassoonSynth;
  if (typeof module !== 'undefined' && module.exports) module.exports = BassoonSynth;
})(typeof window !== 'undefined' ? window : globalThis);
