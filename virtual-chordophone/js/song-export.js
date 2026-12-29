/* ==========================================================================
   Virtual Chordophone — song-export.js                         VC.songExport
   --------------------------------------------------------------------------
   SAVING A SONG AS A FILE (Song Projects design §10, D14 — Phase 7).
   Options → Save the song as a file… (in Song mode).

     • MP3 / WAV: WHAT YOU HEAR — the chord tracks through Audio.render
       (offline, the same voices, reverb and compressor the speakers hear),
       the beat through the kit in an offline context of its own (the
       Recording Studio's way: its clock read through EVMCountIn.timed, and
       resume() made quiet, as an offline context refuses it), added together;
       a mix that would clip is brought down as a whole. Muted tracks are left
       out, solo is obeyed, the beat track's volume and mute too. It waits for
       the recorded instruments to load first. MP3: the VK's lamejs (vendor/,
       loaded only when wanted), 192 kb/s. WAV: 16-bit, 44.1 kHz.
     • MIDI: EVERY NOTE, for a DAW (your Ableton work). A standard MIDI file
       (format 1, 480 ticks a quarter): the tempo and time signature; one
       track a chord track (channels 1–4) with a General MIDI instrument for
       its sound; the beat on channel 10, Ostinato Builder's instruments on
       the GM drum map. The notes are the ones the song plays (song.js
       render()), strikes and written-out notes included; muted tracks are in
       it too (a DAW mutes its own).

   The file starts at the song's first bar (a pick-up bar is its bar 1).

   API  open() · render() · wav() · mp3() · midi()
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC;
  const R = VC.rhythm, SG = VC.song;
  const $ = id => document.getElementById(id);
  const toast = m => VC.app.toast(m);
  const pause = () => new Promise(r => setTimeout(r, 0));
  const LEAD = 0.05, TAIL = 2.5, RATE = 44100;
  /* §10: Ostinato Builder's instruments → General MIDI drums (channel 10) */
  /* ('instrument tone': another of its sounds, where General MIDI has a drum of its own for it) */
  const GM_DRUM = { 'wood-blocks': 76, 'wood-blocks q': 77, castanets: 85, 'sleigh-bells': 83, 'wind-chimes': 84, vibraslap: 58, whistle: 71, 'whistle q': 72,
    gong: 52, tabla: 64, 'tabla c': 63, 'tabla q': 62, 'tabla cq': 63, 'finger-snap': 26, ride: 51, 'ride c': 53, 'triangle q': 80, bass: 36, snare: 38, hihat: 42, crash: 49, clap: 39, cowbell: 56, tambourine: 54, 'conga-high': 63, 'conga-low': 64, claves: 75, triangle: 81, guiro: 73, shaker: 82, tom: 45 };
  /* a sound → its nearest General MIDI instrument (0-based program) */
  const GM_PROGRAM = {
    'grand-piano': 0, piano: 4, epiano: 5, harpsichord: 6, pluck: 24, marimba: 12, 'concert-marimba': 12, xylophone: 13, vibraphone: 11,
    bell: 14, organ: 16, 'pipe-organ': 19, 'concert-harp': 46, pad: 88, strings: 50, 'violins-pizz': 45, 'violas-pizz': 45, 'cellos-pizz': 45, 'double-bass-pizz': 45, violins: 40, violas: 41, cellos: 42, 'double-bass': 43,
    voice: 52, flute: 73, trumpet: 56, sine: 79, triangle: 80, square: 80, sawtooth: 81
  };

  const song = () => SG.song();
  const meter = () => R.meterOf(song().board.meter);
  const prefs = () => (VC.app.prefsRaw ? VC.app.prefsRaw() : {});
  function span() {
    const s = SG.start(), e = SG.end();
    return { s, e: Math.max(e, s + meter().beats) };
  }
  /* (nits, 2026-12-07: an emoji is never cut in half; a title of symbols only never makes a hidden ".mid") */
  const cut = (t, n) => Array.from(String(t)).slice(0, n).join('');
  const fileName = ext => (cut(String(song().title || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/^[.\s]+/, '').replace(/\s+/g, ' ').trim(), 60).trim() || 'My song') + '.' + ext;
  function download(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 8000);
  }

  /* ================= WHAT YOU HEAR: a stereo mix ================= */
  async function render(say) {
    const sg = song(), m = meter(), spb = 60 / (sg.board.bpm || 100), { s, e } = span();
    const p = prefs();
    const seconds = LEAD + (e - s) * spb + TAIL, length = Math.ceil(seconds * RATE);
    const at = b => LEAD + (b - s) * spb;
    const notes = SG.render(), solo = sg.tracks.some(t => t.solo);
    const parts = [];
    sg.tracks.forEach((tr, ti) => {
      if (tr.muted || (solo && !tr.solo)) return;
      const list = notes[ti] || [];
      if (!list.length) return;
      parts.push({
        level: p.chordLevel == null ? 0.8 : p.chordLevel,
        notes: list.map(n => ({ freqs: [440 * Math.pow(2, (n.m - 69) / 12)], preset: tr.sound, at: at(n.b) + n.o * 0.006, hold: Math.max(0.03, (n.e - n.b) * spb), level: n.lev * tr.volume }))
      });
    });
    if (window.Samples) {                                        // the recorded instruments, loaded before mixing (only those heard)
      const need = sg.tracks.filter(t => !t.muted && !(solo && !t.solo)).map(t => t.sound).filter(id => Samples.isSampled && Samples.isSampled(id));
      if (need.length) { say('Loading the recorded instruments…'); need.forEach(id => Samples.want(id)); if (Samples.ready) await Samples.ready(need); }
    }
    say('Mixing the tracks…');
    await pause();
    const renders = [];
    if (parts.length) renders.push(Audio.render({ seconds, room: p.room == null ? 0.35 : p.room, rate: RATE, parts }));
    const hits = [];
    if (!sg.beat.muted) SG.beatHits(s, e, (b, h) => hits.push({ at: at(b), i: h.i, r: h.r, t: h.t, g: (h.g == null ? 1 : h.g) * sg.beat.volume }));
    if (hits.length && window.VirtualInstruments) {
      if (VirtualInstruments.ready) await VirtualInstruments.ready();   // the recorded drums, in before the offline mix is made
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const off = new OAC(2, length, RATE);
      const timed = EVMCountIn.timed(off);
      // the kit wakes a suspended context before each hit; an offline one refuses resume() before startRendering()
      const quiet = new Proxy(timed.ctx, { get(target, prop) { return prop === 'resume' ? () => Promise.resolve() : Reflect.get(target, prop); } });
      const g = off.createGain();
      g.gain.value = p.beatLevel == null ? 0.9 : p.beatLevel;
      g.connect(off.destination);
      const kit = VirtualInstruments.createKit({ audioContext: quiet, destination: g });
      kit.unlock();
      hits.forEach(x => {
        const gapMs = (x.r || 0) * spb * 1000;
        const o = Object.assign(gapMs > 0 ? kit.optionsForRepeat(x.i, gapMs) : {}, { gain: x.g, tone: x.t || '' });
        timed.soundAt(Math.max(0, x.at), () => { try { kit.play(x.i, o); } catch (err) {} });
      });
      renders.push(off.startRendering());
    }
    if (!renders.length) return null;
    let buffers = await Promise.all(renders);
    // SUMMED INTO THE FIRST RENDER'S OWN CHANNELS (#46, 2026-12-07): before, a third stereo copy was made for the sum — about
    // 400 MB more for a 20-minute song. (A mono first render gets a stereo array, as before.)
    const b0 = buffers[0];
    const stereo0 = b0.numberOfChannels > 1 && b0.length >= length;
    const L = stereo0 ? b0.getChannelData(0) : new Float32Array(length), Rt = stereo0 ? b0.getChannelData(1) : new Float32Array(length);
    buffers.forEach((b, j) => {
      if (j === 0 && stereo0) return;
      const n = Math.min(length, b.length), bl = b.getChannelData(0), br = b.numberOfChannels > 1 ? b.getChannelData(1) : bl;
      for (let i = 0; i < n; i++) { L[i] += bl[i]; Rt[i] += br[i]; }
    });
    buffers = null;
    let peak = 0;
    for (let i = 0; i < length; i++) { const a = Math.max(Math.abs(L[i]), Math.abs(Rt[i])); if (a > peak) peak = a; }
    if (peak > 0.98) { const k = 0.98 / peak; for (let i = 0; i < length; i++) { L[i] *= k; Rt[i] *= k; } }
    // the last half second fades out (nit: the 2.5 s tail was a hard cut — a long ring stopped with a click)
    const fade = Math.min(length, Math.round(0.5 * RATE));
    for (let i = 0; i < fade; i++) { const k = i / fade, x = length - 1 - i; L[x] *= k; Rt[x] *= k; }
    return { L: L.length === length ? L : L.subarray(0, length), R: Rt.length === length ? Rt : Rt.subarray(0, length), rate: RATE, length, seconds: length / RATE, peak };
  }

  const toS16 = x => (x < -1 ? -32768 : x > 1 ? 32767 : Math.round(x < 0 ? x * 32768 : x * 32767));
  function wavBlob(mix) {
    const n = mix.length, buf = new ArrayBuffer(44 + n * 4), v = new DataView(buf);
    const str = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); str(8, 'WAVE');
    str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
    v.setUint32(24, mix.rate, true); v.setUint32(28, mix.rate * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true);
    str(36, 'data'); v.setUint32(40, n * 4, true);
    for (let i = 0, o = 44; i < n; i++, o += 4) { v.setInt16(o, toS16(mix.L[i]), true); v.setInt16(o + 2, toS16(mix.R[i]), true); }
    return new Blob([buf], { type: 'audio/wav' });
  }
  let lameReady = null;
  function loadLame() {
    if (window.lamejs) return Promise.resolve(true);
    if (lameReady) return lameReady;
    lameReady = new Promise(resolve => {
      const sc = document.createElement('script');
      sc.src = 'vendor/lame.min.js';
      sc.onload = () => resolve(!!window.lamejs);
      sc.onerror = () => { lameReady = null; resolve(false); };
      document.head.appendChild(sc);
    });
    return lameReady;
  }
  async function mp3Blob(mix, progress) {
    const enc = new lamejs.Mp3Encoder(2, mix.rate, 192);
    const BLOCK = 1152, l16 = new Int16Array(BLOCK), r16 = new Int16Array(BLOCK), out = [];
    let rested = performance.now();
    for (let i = 0; i < mix.length; i += BLOCK) {
      const n = Math.min(BLOCK, mix.length - i);
      for (let k = 0; k < n; k++) { l16[k] = toS16(mix.L[i + k]); r16[k] = toS16(mix.R[i + k]); }
      const chunk = n === BLOCK ? enc.encodeBuffer(l16, r16) : enc.encodeBuffer(l16.subarray(0, n), r16.subarray(0, n));
      if (chunk.length) out.push(chunk);
      if (performance.now() - rested > 40) { progress(i / mix.length); await pause(); rested = performance.now(); }
    }
    const end = enc.flush();
    if (end.length) out.push(end);
    return new Blob(out, { type: 'audio/mpeg' });
  }

  /* ================= MIDI: every note, for a DAW ================= */
  const PPQ = 480;
  function vlq(n) {
    n = Math.max(0, Math.round(n));
    const out = [n & 0x7f];
    while ((n = Math.floor(n / 128))) out.unshift((n & 0x7f) | 0x80);
    return out;
  }
  const u32 = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  const textBytes = t => Array.from(new TextEncoder().encode(cut(t, 60)));
  /* a text meta-event (name): its length is a variable-length number like any other (#18: before, one byte — a title over
     127 UTF-8 bytes, about 43 CJK characters or ♪, made a file that would not open) */
  const metaText = (type, t) => { const b = textBytes(t); return [0xff, type, ...vlq(b.length), ...b]; };
  function trackChunk(evs) {                                     // evs: [{ t, k (order at one tick), bytes }]
    evs.sort((a, b) => a.t - b.t || a.k - b.k);
    const data = [];
    let last = 0;
    evs.forEach(ev => { data.push(...vlq(ev.t - last), ...ev.bytes); last = ev.t; });
    data.push(0, 0xff, 0x2f, 0);
    return [0x4d, 0x54, 0x72, 0x6b, ...u32(data.length), ...data];
  }
  function midiBytes() {
    const sg = song(), m = meter(), { s, e } = span();
    const tick = b => Math.max(0, Math.round((b - s) * m.per * (PPQ / 4)));   // a cell is a 16th: 120 ticks
    const tracks = [];
    // the conductor: name, tempo (µs a quarter), time signature
    const usq = Math.round(60e6 * 4 / ((sg.board.bpm || 100) * m.per));
    tracks.push(trackChunk([
      { t: 0, k: 0, bytes: metaText(0x03, sg.title || 'My song') },
      { t: 0, k: 1, bytes: [0xff, 0x51, 0x03, (usq >> 16) & 255, (usq >> 8) & 255, usq & 255] },
      { t: 0, k: 2, bytes: [0xff, 0x58, 0x04, m.num, Math.round(Math.log2(m.den)), Math.max(1, 6 * m.per), 8] }
    ]));
    const notes = SG.render();
    let made = 0;
    sg.tracks.forEach((tr, ti) => {
      const list = (notes[ti] || []).slice().sort((a, b) => a.b - b.b);
      if (!list.length) return;
      const ch = ti & 15;
      const evs = [{ t: 0, k: 0, bytes: metaText(0x03, 'Track ' + (ti + 1) + ' · ' + VC.app.soundName(tr.sound) + (tr.muted ? ' (muted)' : '')) }, { t: 0, k: 1, bytes: [0xc0 | ch, GM_PROGRAM[tr.sound] != null ? GM_PROGRAM[tr.sound] : 0] }];
      // one note of a pitch at a time: a note struck again before it ends is let go there
      const byM = {};
      list.forEach(n => {
        const ns = byM[n.m] = byM[n.m] || [], pv = ns[ns.length - 1];
        // the same pitch twice on one tick is one note, the longer (#24: never two note-ons for one key at once)
        if (pv && tick(pv.b) === tick(n.b)) { pv.e = Math.max(pv.e, n.e); pv.lev = Math.max(pv.lev, n.lev); return; }
        ns.push({ b: n.b, e: n.e, lev: n.lev });
      });
      const down = 12 * ((Audio.PRESETS[tr.sound] || {}).octave || 0);   // Cellos and Double Bass sound an octave below the note: so does the file
      Object.keys(byM).forEach(k => {
        const ns = byM[k], key = Math.max(0, +k + down);
        ns.forEach((n, j) => {
          const nx = ns[j + 1];
          const t0 = tick(n.b), t1 = Math.max(t0 + 1, tick(nx && nx.b < n.e ? nx.b : n.e));
          const vel = Math.max(1, Math.min(127, Math.round(100 * n.lev * tr.volume)));
          evs.push({ t: t0, k: 3, bytes: [0x90 | ch, key, vel] }, { t: t1, k: 2, bytes: [0x80 | ch, key, 0] });
          made++;
        });
      });
      tracks.push(trackChunk(evs));
    });
    if (sg.beat.blocks.length) {
      // the beat, muted or not (#17: a muted beat was missing, though muted chord tracks are kept — a DAW mutes its own)
      const evs = [{ t: 0, k: 0, bytes: metaText(0x03, 'Beat · ' + (VC.app.songBeatName ? VC.app.songBeatName() : 'Ostinato Builder') + (sg.beat.muted ? ' (muted)' : '')) }];
      SG.beatHits(s, e, (b, h) => {
        const own = GM_DRUM[h.i + ' ' + h.t], note = own == null ? GM_DRUM[h.i] : own;
        if (note == null) return;
        const soft = own == null && h.t === 'q' ? 0.6 : 1;               // a soft hit is a softer note
        const t0 = tick(b), vel = Math.max(1, Math.min(127, Math.round(100 * soft * (h.g == null ? 1 : h.g) * sg.beat.volume)));
        evs.push({ t: t0, k: 3, bytes: [0x99, note, vel] }, { t: t0 + PPQ / 8, k: 2, bytes: [0x89, note, 0] });
        made++;
      }, true);
      tracks.push(trackChunk(evs));
    }
    if (!made) return null;
    const head = [0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, (tracks.length >> 8) & 255, tracks.length & 255, (PPQ >> 8) & 255, PPQ & 255];
    return new Uint8Array(head.concat(...tracks));
  }

  /* ================= THE WINDOW ================= */
  let busy = false;
  function open() {
    if (!song()) return;
    $('export-body').innerHTML =
      VC.app.note('export-what', 'MP3 and WAV are what you hear: every track that is not muted, and the beat. MIDI is every note — each track, and the beat on channel 10 — to open in Ableton or GarageBand and keep working.') +
      '<div class="export-picks">' +
        '<button type="button" class="export-pick" data-x="mp3"><b>MP3</b><small>To listen to and share</small></button>' +
        '<button type="button" class="export-pick" data-x="wav"><b>WAV</b><small>Full quality, for editing</small></button>' +
        '<button type="button" class="export-pick" data-x="midi"><b>MIDI</b><small>The notes, for a DAW</small></button>' +
      '</div><p class="note" id="export-status" role="status"></p>';
    VC.app.openSheet('export-sheet');
  }
  async function make(kind) {
    if (busy || !song()) return;
    const say = t => { const el = $('export-status'); if (el) el.textContent = t; };
    if (SG.playing()) VC.songPanel.stopSong();
    busy = true;
    document.querySelectorAll('.export-pick').forEach(b => { b.disabled = true; });
    try {
      if (kind === 'midi') {
        const bytes = midiBytes();
        if (!bytes) { say('Nothing to save yet — record something first.'); return; }
        const f = fileName('mid');
        download(new Blob([bytes], { type: 'audio/midi' }), f);
        say('Saved ' + f + ' (' + (bytes.length / 1024).toFixed(1) + ' KB) — drag it into Ableton: each track and the beat are there as notes.');
        return;
      }
      if (kind === 'mp3') { say('Getting the MP3 maker…'); if (!(await loadLame())) { say('The MP3 maker did not load. Check the connection and try again — or save a WAV.'); return; } }
      const mix = await render(say);
      if (!mix) { say('Nothing to hear yet — record something first (muted tracks are left out).'); return; }
      const blob = kind === 'wav' ? wavBlob(mix) : await mp3Blob(mix, p => say('Making the MP3… ' + Math.round(p * 100) + '%'));
      const f = fileName(kind);
      download(blob, f);
      const secs = Math.round(mix.seconds);
      say('Saved ' + f + ' (' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') + ', ' + (blob.size / 1048576).toFixed(1) + ' MB).');
    } catch (err) {
      console.error(err);
      say('Something went wrong making the file. Please try again.');
    } finally {
      busy = false;
      document.querySelectorAll('.export-pick').forEach(b => { b.disabled = false; });
    }
  }
  $('export-body').addEventListener('click', e => { const b = e.target.closest('.export-pick'); if (b && !b.disabled) make(b.dataset.x); });

  VC.songExport = { open, render, wav: m => wavBlob(m), mp3: mp3Blob, midi: midiBytes, make, GM_DRUM, GM_PROGRAM };
})();
