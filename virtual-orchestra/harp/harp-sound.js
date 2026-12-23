// Virtual Harp: its sound.
// The notes are the Virtual Keyboard's recorded concert harp (VCSL, free to use), loaded from the keyboard's own folder,
// never copied: this script's tag says where that is (data-base). Eighteen strings were recorded; the ones between are
// played from the nearest. Until they have loaded, or where they cannot be (a page opened from a file), a plucked string
// worked out here (Karplus–Strong) plays instead, so a string is never silent.
//
// It behaves like the strings do:
//   - one string has one voice: plucking it again stops what it was doing;
//   - a string rings until it dies away, or is damped by a hand;
//   - a pedal moved while a string rings bends its note (harpists call it a pedal slide).
(function (global) {
  'use strict';
  const BASE = (document.currentScript && document.currentScript.dataset.base) || '../virtual-keyboard/samples/';
  // Each recording: its file, the note (MIDI), how many cents off it was recorded, how loud it is over its first half
  // second, and when its sound begins. Measured with _tools/sample-tuning.html (2026-12-22).
  const ZONES = [
    ['B1', 35, -17, .054, .0386], ['D2', 38, -6, .103, .0623], ['F2', 41, -8, .073, .0538], ['A2', 45, -6, .118, .0631],
    ['E3', 52, -5, .118, .0702], ['G3', 55, -9, .120, .0506], ['B3', 59, -13, .115, .0542], ['D4', 62, -13, .114, .0335],
    ['F4', 65, -1, .142, .0357], ['A4', 69, -10, .112, .0293], ['C5', 72, -11, .114, .0328], ['E5', 76, -13, .126, .0304],
    ['G5', 79, -6, .112, .0384], ['B5', 83, -8, .110, .0445], ['D6', 86, -7, .110, .0351], ['F6', 89, -6, .101, .0280],
    ['A6', 93, -19, .110, .0271], ['B6', 95, -10, .078, .0318],
  ].map(([f, m, cents, rms, start]) => ({ f, m, cents, start, gain: Math.min(1.7, 0.112 / rms) * (m >= 86 ? 0.68 : m >= 79 ? 0.85 : 1) }));   // (the short strings begin with a sharp peak: eased)

  const settings = { volume: 0.9, room: 0.28, ring: 'long' };
  const AC = global.AudioContext || global.webkitAudioContext;
  let ctx = null, master = null, wet = null, bus = null, loading = null, state = 'idle';
  const voices = new Map(), made = new Map(), listeners = [];
  const tell = () => listeners.forEach(f => f(state));

  function hall(c) {                         // a concert hall, the same as the orchestra's percussion
    const sr = c.sampleRate, len = Math.floor(sr * 2.1), buf = c.createBuffer(2, len, sr);
    let s = 987654321;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2147483648 - 1;
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch); let e = 0, lp = 0;
      for (let i = 0; i < len; i++) { const t = i / sr; lp += 0.45 * (rnd() - lp); d[i] = t < 0.014 ? 0 : lp * Math.exp(-(t - 0.014) / 0.42); e += d[i] * d[i]; }
      const g = 1 / Math.sqrt(e); for (let i = 0; i < len; i++) d[i] *= g;
    }
    return buf;
  }
  // (`target`: a context to build everything on instead of the live one, for listening to it with numbers: _tools)
  function build(c) {
    ctx = c;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8; limiter.knee.value = 6; limiter.ratio.value = 12; limiter.attack.value = 0.002; limiter.release.value = 0.15;
    limiter.connect(ctx.destination);
    master = ctx.createGain(); master.connect(limiter);
    const conv = ctx.createConvolver(); conv.buffer = hall(ctx);
    wet = ctx.createGain(); conv.connect(wet); wet.connect(limiter);
    bus = ctx.createGain(); bus.connect(master); bus.connect(conv);
    apply();
  }
  function ensure() {
    if (!ctx) { if (!AC) return false; build(new AC({ latencyHint: 'interactive' })); }
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    load();
    return true;
  }
  function apply() { if (ctx) { master.gain.value = 0.85 * settings.volume; wet.gain.value = 0.9 * settings.room * settings.volume; } }

  function load() {
    if (loading) return loading;
    state = 'loading'; tell();
    const OAC = global.OfflineAudioContext || global.webkitOfflineAudioContext, dec = new OAC(1, 1, 44100);
    const decode = bytes => new Promise((ok, no) => { const p = dec.decodeAudioData(bytes, ok, no); if (p && p.then) p.then(ok, no); });
    loading = Promise.all(ZONES.map(async z => {
      const r = await fetch(BASE + 'concert-harp/' + z.f + '.mp3');
      if (!r.ok) throw new Error(z.f + ': ' + r.status);
      const b = await decode(await r.arrayBuffer()), d = b.getChannelData(0);
      // An MP3 opens with a little silence that differs from browser to browser, so the start is found again here
      let pk = 0; for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > pk) pk = v; }
      let i = 0; while (i < d.length && Math.abs(d[i]) < pk * 0.02) i++;
      z.at = Math.max(0, i / b.sampleRate - 0.003); z.buffer = b;
    })).then(() => { state = 'ready'; tell(); }, e => { state = 'failed'; tell(); if (global.console) console.warn('The recorded harp did not load, so the made-up strings play:', e && e.message); });
    return loading;
  }
  const zoneFor = midi => ZONES.reduce((a, b) => { const da = Math.abs(a.m - midi), db = Math.abs(b.m - midi); return db < da || (db === da && b.m > a.m) ? b : a; });

  // a plucked string made from nothing: a burst of noise going round a loop as long as the note, a little duller each time
  function makeString(midi) {
    if (made.has(midi)) return made.get(midi);
    const sr = 44100, f = 440 * Math.pow(2, (midi - 69) / 12), secs = Math.min(4, 0.8 + 90 / f), len = Math.floor(sr * secs);
    const b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0), period = sr / f - 0.5, N = Math.floor(period), frac = period - N;
    const loop = new Float32Array(N + 2); let seed = 12345 + midi, lp = 0;
    for (let i = 0; i < loop.length; i++) { seed = (seed * 1664525 + 1013904223) >>> 0; lp += 0.42 * (seed / 2147483648 - 1 - lp); loop[i] = lp; }
    const keep = Math.pow(0.001, 1 / (f * secs * 0.9)); let p = 0, ap = 0, before = 0, pk = 0;
    for (let i = 0; i < len; i++) {
      const v = loop[p], q = (v + before) * 0.5 * keep; before = v;
      const y = (1 - frac) * q + frac * ap; ap = q;
      loop[p] = y; p = (p + 1) % N; d[i] = v; if (Math.abs(v) > pk) pk = Math.abs(v);
    }
    for (let i = 0; i < len; i++) d[i] *= 0.5 / (pk || 1);
    const o = { buffer: b, m: midi, cents: 0, at: 0, gain: 1 };
    made.set(midi, o);
    return o;
  }

  // Pluck a string. o: { when (audio time), amp 0–1, harmonic, soft }.
  //   harmonic: the side of the hand touches the string half way, and it sounds an octave higher, like a small bell
  function pluck(i, midi, o) {
    if (!ctx) return;
    o = o || {};
    const t = Math.max(o.when || 0, ctx.currentTime), up = o.harmonic ? 12 : 0, want = midi + up;
    const z = state === 'ready' ? zoneFor(want) : makeString(want);
    const src = ctx.createBufferSource(), env = ctx.createGain(), tone = ctx.createBiquadFilter();
    src.buffer = z.buffer;
    const rate = m => Math.pow(2, (m + up - z.m - z.cents / 100) / 12);
    src.playbackRate.value = rate(midi);
    const amp = o.amp == null ? 0.8 : o.amp, f = 440 * Math.pow(2, (want - 69) / 12);
    tone.type = 'lowpass'; tone.Q.value = 0.3;            // softly plucked = darker, as well as quieter
    tone.frequency.value = Math.min(18000, o.harmonic ? f * 3.2 : Math.max(900, f * 2) + 15000 * Math.pow(amp, 1.6));
    const level = z.gain * Math.pow(amp, 1.25) * (o.harmonic ? 0.8 : 1) * 1.15;
    env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(level, t + 0.002);
    src.connect(tone); tone.connect(env); env.connect(bus);
    src.start(t, z.at);
    release(i, t, 0.012);
    const v = { src, env, rate, t, midi, stopAt: null };
    voices.set(i, v);
    src.onended = () => { env.disconnect(); if (voices.get(i) === v) voices.delete(i); };
    if (settings.ring === 'short') release(i, t + 0.32, 0.09, true);
  }
  function release(i, t, tc, keep) {
    const v = voices.get(i);
    if (!v) return;
    t = Math.max(t, ctx.currentTime);
    if (v.stopAt != null && v.stopAt <= t) return;
    v.stopAt = t;
    v.env.gain.setTargetAtTime(0, t, tc);
    try { v.src.stop(t + tc * 8); } catch (e) { /* already over */ }
    if (!keep) voices.delete(i);
  }
  // a hand laid on the strings: one of them, or (no number) all
  function damp(i, when) { if (!ctx) return; const t = when || ctx.currentTime; (i == null ? [...voices.keys()] : [i]).forEach(k => release(k, t, 0.06)); }
  // the pedal under a ringing string has moved
  function bend(i, midi) {
    const v = voices.get(i);
    if (!v || v.midi === midi) return;
    const t = ctx.currentTime;
    v.midi = midi;
    v.src.playbackRate.cancelScheduledValues(t);
    v.src.playbackRate.setValueAtTime(v.src.playbackRate.value, t);
    v.src.playbackRate.exponentialRampToValueAtTime(v.rate(midi), t + 0.07);
  }

  global.HarpSound = { settings, ensure, apply, load, pluck, damp, bend, onChange: f => listeners.push(f), get state() { return state; }, get now() { return ctx ? ctx.currentTime : 0; }, get ringing() { return [...voices.keys()]; }, _build: build };
})(window);
