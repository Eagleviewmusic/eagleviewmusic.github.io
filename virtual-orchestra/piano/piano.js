// Virtual Piano: the orchestra's concert grand. Its examples, their notation on a grand staff, its sound, and its
// part of the page. The piano itself (its measurements and its three pictures) is piano-art.js; the page's frame is
// index.html; what all the orchestra's percussion share (playing a bar of music in time, the buttons and settings)
// is orchestra-percussion.js.
//
// A piano is a percussion instrument with strings: a key throws a felt hammer at them. What is different here from
// the other percussion:
//   - its notes last: a key stays down for as long as the note is written (or a finger is on it), and when it comes
//     up the damper falls back on the strings. The sustain pedal lifts every damper at once. The pedal, like the lid
//     and the picture, is the player's choice and never an example's: an example plays on the piano as it stands;
//   - its music is written for two hands on a grand staff, so it draws its own notation: notate(), below;
//   - its sound is the Virtual Keyboard's recorded grand piano, loaded from the keyboard's own folder (this script's
//     tag says where: data-base). A page opened straight from the Finder may not read those files, so there the same
//     recordings come from piano-notes.js, beside this script (made by _tools/pack-notes.mjs). There is no made-up
//     stand-in: until its recordings are in, the piano is silent and says that it is loading;
//   - behind the 3D button it is a model to turn round (percussion-3d/perc-piano.js, in the percussion's 3D bundle,
//     built from piano-art.js's measurements). There its own switches change: the case can be taken off, to leave
//     the keys, the action and the strings standing alone, and the lid has four places (closed, on the short stick,
//     on the long stick, off). Its keys and strings are played there as in the flat pictures.
//
// HOW AN EXAMPLE IS WRITTEN: `right` and `left`, one hand each, as in orchestra-percussion.js (q e s h, dots, r for
// rests; a hand with nothing to play rests for the whole bar: rw in 4/4, rh. in 6/8), and after the slash:
//   C4   C4+E4+G4      the note, or the notes of a chord joined with +  (C#5, Bb3); middle C is C4
//   >                  an accent
//   p  mp  mf  f       soft … loud, from this note on, in both hands
//   gl                 a glissando from this note to the hand's next one, along the white keys
//   8va                the note sounds as written here, but is printed an octave lower with "8va" over it
(function () {
  'use strict';
  const OP = OrchestraPercussion, PA = PianoArt, KEYS = PA.KEYS, COUNT = PA.COUNT, DAMPERS = PA.DAMPERS;
  const BASE = (document.currentScript && document.currentScript.dataset.base) || '../virtual-keyboard/samples/';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sum = (list, fn) => list.reduce((a, x) => a + fn(x), 0);
  const keyName = k => k.name + k.oct;

  // ---------- reading the notes of an example ----------
  const LETTERS = 'CDEFGAB', SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, SIGN = { '': '', '#': '♯', b: '♭' };
  const LOUD = { p: 0.4, mp: 0.56, mf: 0.72, f: 0.97 };
  function readPitch(text, hand, up8, where) {
    const m = /^([A-G])([#b]?)(\d)$/.exec(text);
    if (!m) throw new Error(`${where}: cannot read the note "${text}"`);
    const oct = Number(m[3]), midi = 12 * (oct + 1) + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0), key = midi - PA.LOW;
    if (key < 0 || key >= COUNT) throw new Error(`${where}: the piano has no ${text}`);
    // pos: steps from the middle line of the hand's staff (B4 for the right hand's treble clef, D3 for the left hand's bass clef)
    return { letter: m[1], acc: m[2], key, pos: (oct - (up8 ? 1 : 0)) * 7 + LETTERS.indexOf(m[1]) - (hand === 'R' ? 34 : 22), name: m[1] + SIGN[m[2]] };
  }
  function prepare(r) {
    const where = `"${r.name}"`, bar = OP.METERS[r.meter].bar;
    r.hands = {};
    [['R', r.right], ['L', r.left]].forEach(([h, text]) => {
      const list = OP.parseRhythm({ name: `${r.name} (${h === 'R' ? 'right' : 'left'} hand)`, meter: r.meter, notes: text });
      list.forEach(e => {
        e.hand = h;
        if (e.rest) return;
        e.notes = [];
        e.mods.forEach(m => { if (/^[A-G][#b]?\d(\+[A-G][#b]?\d)*$/.test(m)) m.split('+').forEach(t => e.notes.push(readPitch(t, h, e.mods.has('8va'), where))); });
        if (!e.notes.length) throw new Error(`${where}: a note with no pitch`);
        e.notes.sort((a, b) => a.pos - b.pos);
        e.dyn = Object.keys(LOUD).find(d => e.mods.has(d)) || '';
      });
      const sounding = list.filter(e => !e.rest);
      sounding.forEach((e, j) => { if (e.mods.has('gl')) { if (!sounding[j + 1]) throw new Error(`${where}: a glissando to nowhere`); e.to = sounding[j + 1].notes[0].key; } });
      r.hands[h] = list;
    });
    // how loud: a mark in either hand holds for both, until the next one
    const notes = r.hands.R.concat(r.hands.L).filter(e => !e.rest).sort((a, b) => a.at - b.at), marks = notes.filter(e => e.dyn);
    notes.forEach(e => { const m = marks.filter(x => x.at <= e.at).pop(); e.level = m ? LOUD[m.dyn] : LOUD.mf; });
    // What the shared engine plays and lights up is a list of moments, one for each place in the bar where either
    // hand begins a note: the engine's own list (made from the right hand alone) is emptied and filled with those.
    const times = [...new Set(notes.map(e => e.at))];
    if (times[0] !== 0) times.unshift(0);
    const moments = times.map((at, i) => {
      const parts = notes.filter(e => e.at === at);
      parts.forEach(e => { e.moment = i; });
      return { i, at, dur: (i + 1 < times.length ? times[i + 1] : bar) - at, rest: !parts.length, base: 'q', dotted: false, parts, piano: r,
        mods: new Set(parts.some(e => e.mods.has('>')) ? ['>'] : []) };
    });
    r.events.length = 0;
    moments.forEach(m => r.events.push(m));
  }

  // ---------- the examples: five in 4/4 and five in 6/8, easy first ----------
  const RHYTHMS = [
    { meter: '4/4', name: 'Five keys, five fingers', right: 'e/C4 e/D4 e/E4 e/F4 q/G4 q/C4', left: 'rw' },
    { meter: '4/4', name: 'Two hands', right: 'q/E4 q/G4 q/C5 q/G4', left: 'h/C3 h/G2' },
    { meter: '4/4', name: 'Chords', right: 'q/C4+E4+G4 q/C4+F4+A4 q/B3+D4+G4 q/C4+E4+G4,>', left: 'q/C3 q/F2 q/G2 q/C2' },
    { meter: '4/4', name: 'Soft, then loud', right: 'h/E4+G4+C5,p h/E4+G4+C5,f', left: 'h/C3+G3 h/C2+C3' },
    { meter: '4/4', name: 'Up the strings', right: 'rh s/G4 s/C5 s/E5 s/G5 q/C6,>', left: 's/C2 s/E2 s/G2 s/C3 s/E3 s/G3 s/C4 s/E4 rh' },
    { meter: '6/8', name: 'A rocking left hand', right: 'q./G4 q./E5', left: 'e/C3 e/G3 e/E4 e/C3 e/G3 e/E4' },
    { meter: '6/8', name: 'Long, short', right: 'q/G4 e/A4 q/G4 e/E4', left: 'q./C3+G3 q./C3+G3' },
    { meter: '6/8', name: 'Octaves', right: 'e/C4+C5 e/D4+D5 e/E4+E5 q./G4+G5,>', left: 'q./C2+C3 q./G2+G3' },
    { meter: '6/8', name: 'Black and white', right: 's/C4 s/C#4 s/D4 s/D#4 s/E4 s/F4 s/F#4 s/G4 s/G#4 s/A4 s/A#4 s/B4', left: 'h./C3' },
    { meter: '6/8', name: 'Glissando', right: 'q./C4,gl q./C7,8va', left: 'q./C2+G2 rq.' },
  ];

  // ---------- how the piano is set (the player's choices) ----------
  // The picture, the lid, the case and the pedal are never saved: it opens as a whole piano, lid up, pedal up. What is
  // written on the keys, and which octave the computer keys play, are kept in this browser.
  // lid: 'closed', 'half' (on its short stick), 'full' (on its long stick) or 'off'. The flat picture of the whole
  // piano knows two of them: on its stick (anything but 'off') or off. frame: the 3D piano has its case on.
  const SETUP_KEY = 'virtual-piano-setup', BASES = [3, 15, 27, 39, 51, 63, 75];      // (each is a C)
  const setup = { view: 'whole', lid: 'full', frame: true, pedal: false, labels: 'none', base: 39 };
  try {
    const s = JSON.parse(localStorage.getItem(SETUP_KEY)) || {};
    if (['none', 'notes', 'keys'].includes(s.labels)) setup.labels = s.labels;
    if (BASES.includes(s.base)) setup.base = s.base;
  } catch (e) { /* private window */ }
  const saveSetup = () => { try { localStorage.setItem(SETUP_KEY, JSON.stringify({ labels: setup.labels, base: setup.base })); } catch (e) { /* private window */ } };

  // ---------- what one moment of an example turns into ----------
  // One stroke for each key: { at (seconds after the moment), key, amp, len (seconds the key stays down) }. A key
  // pressed by hand has `hold` instead of `len`: it stays down until the finger lifts.
  let artApi = null, theVoice = null;
  function strokes(e, dur, amp, lib) {
    if (e.pad) return [{ at: 0, key: e.pad.key, amp: e.pad.soft ? 0.5 : 0.8, hold: true, still: () => fingers[e.pad.key] > 0 }];
    const tick = dur / e.dur, out = [], count = sum(e.parts, h => h.notes.length);
    const many = count >= 4 ? 0.64 : count === 3 ? 0.72 : count === 2 ? 0.84 : 1;     // a chord is not four times as loud as a note
    e.parts.forEach(h => {
      const len = h.dur * tick, level = Math.min(1, h.level * (h.mods.has('>') ? 1.22 : 1));
      h.notes.forEach(nt => out.push({ at: 0, key: nt.key, amp: level * many, len: h.mods.has('gl') ? len * 0.2 : len }));
      if (h.mods.has('gl')) {              // the white keys on the way, up to (not onto) the note the glissando is going to
        const from = h.notes[0].key, dir = h.to > from ? 1 : -1, run = [];
        for (let k = from + dir; k !== h.to; k += dir) if (KEYS[k].natural) run.push(k);
        run.forEach((k, j) => out.push({ at: len * (0.2 + 0.78 * (j + 1) / (run.length + 1)), key: k, amp: level * (0.42 + 0.25 * j / run.length), len: 0.1 }));
      }
    });
    return out;
  }
  const tech = e => {
    if (theVoice && theVoice.state === 'loading') return 'Loading the piano…';
    if (theVoice && theVoice.state === 'failed') return 'The piano’s recordings did not load: open the page again';
    if (e.pad) return keyName(KEYS[e.pad.key]);
    if (e.parts.some(h => h.mods.has('gl'))) return 'Glissando';
    const say = h => e.parts.filter(p => p.hand === h).map(p => p.notes.map(nt => nt.name).join(' ')).join(' ');
    const L = say('L'), R = say('R');
    return L && R ? `${L}  ·  ${R}` : (L ? 'Left hand · ' + L : 'Right hand · ' + R);
  };

  // ---------- the sound ----------
  // The Virtual Keyboard's "Grand Piano", played the way that app plays it, so the two are the same piano: 21 notes of a
  // Steinway grand (VCSL, free to use), one every four keys, the keys between played from the nearest, a little faster
  // or slower. The recordings are left exactly as they are: not re-tuned, not evened out, no filter. What the keyboard
  // does to them is copied here, number for number: FEEL and settle() in virtual-keyboard/samples.js, buildSample() and
  // buildChain() in its audio.js. If one of those changes, change it here; _tools/soundtest.js measures the two side by side.
  // [file, the note (MIDI), seconds to where the note reaches a tenth of its peak (t10 in samples/manifest.js)]
  const ZONES = [['As0', 22, 0.0012], ['D1', 26, 0.00098], ['Fs1', 30, 0.00091], ['As1', 34, 0.00059], ['D2', 38, 0.0007], ['Fs2', 42, 0.001], ['As2', 46, 0.00147],
    ['D3', 50, 0.00077], ['Fs3', 54, 0.00093], ['As3', 58, 0.00107], ['D4', 62, 0.00113], ['Fs4', 66, 0.00104], ['As4', 70, 0.00122], ['D5', 74, 0.00088], ['Fs5', 78, 0.00079],
    ['As5', 82, 0.00068], ['D6', 86, 0.00066], ['Fs6', 90, 0.00107], ['As6', 94, 0.00068], ['D7', 98, 0.00086], ['Fs7', 102, 0.0007]];
  const GRAND = { gain: 1.96, attack: 0.003, release: 0.35 };
  const BY_HAND = 0.8;                     // the amp of a key pressed by hand (strokes(), above): that is the keyboard's own loudness
  const TO_PAGE = 0.92;                    // into this page's volume and limiter: as loud as the keyboard
  const HALL = 0.52;                       // and this much of the orchestra's hall: at Room 25% the echo of the keyboard at its own 35%
  function voice(lib) {
    const zones = ZONES.map(([f, m, t10]) => ({ f, m, t10, buffer: null, lead: 0 })), live = new Map(), desks = new WeakMap();
    let state = 'loading', pack = null;
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const packed = () => pack || (pack = new Promise((ok, no) => {       // piano-notes.js, only when it is needed
      if (window.PIANO_NOTES) return ok(window.PIANO_NOTES);
      const s = document.createElement('script');
      s.src = 'piano-notes.js'; s.onload = () => ok(window.PIANO_NOTES); s.onerror = () => no(new Error('piano-notes.js did not load'));
      document.head.appendChild(s);
    }));
    async function recording(f) {
      if (location.protocol !== 'file:') {
        try { const res = await fetch(BASE + 'grand-piano/' + f + '.mp3'); if (res.ok) return await res.arrayBuffer(); } catch (e) { /* the copy beside this page, then */ }
      }
      return Uint8Array.from(atob((await packed())[f]), c => c.charCodeAt(0)).buffer;
    }
    (async () => {
      const dec = new OAC(1, 1, 44100), decode = bytes => new Promise((ok, no) => { const p = dec.decodeAudioData(bytes, ok, no); if (p && p.then) p.then(ok, no); });
      await Promise.all(zones.map(async z => {
        try {
          const b = await decode(await recording(z.f)), d = b.getChannelData(0);
          // an MP3 opens with a little silence that differs from browser to browser: where the note reaches a tenth of its
          // peak here, less where it does in the recording itself
          let pk = 0; for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > pk) pk = v; }
          let i = 0; while (i < d.length && Math.abs(d[i]) < pk * 0.1) i++;
          z.lead = clamp(i / b.sampleRate - z.t10, 0, 0.12); z.buffer = b;
        } catch (e) { if (window.console) console.warn('A recording of the piano did not load:', z.f, e && e.message); }
      }));
      // (that silence is the same for every file, so the middle figure serves them all)
      const had = zones.filter(z => z.buffer), mid = had.map(z => z.lead).sort((a, b) => a - b)[Math.floor(had.length / 2)];
      had.forEach(z => { z.lead = mid; });
      state = had.length ? 'ready' : 'failed';
    })();
    // the nearest recording (between two, the one above: a note bent down sounds truer than one bent up). While they are
    // still coming in, only one that is close enough to sound like the note
    function zoneFor(midi) {
      let best = null;
      zones.forEach(z => { if (z.buffer && (!best || Math.abs(z.m - midi) <= Math.abs(best.m - midi))) best = z; });
      return best && (state === 'ready' || Math.abs(best.m - midi) <= 6) ? best : null;
    }
    // The keyboard's chain after its notes (its level, a cut below 60 Hz, a compressor that evens the blow and the ring),
    // one for each of the page's outputs: an example has its own, which Stop takes away; keys pressed by hand share one.
    function desk(out) {
      let input = desks.get(out);
      if (input) return input;
      const ctx = out.context, cut = ctx.createBiquadFilter(), comp = ctx.createDynamicsCompressor(), end = ctx.createGain();
      input = ctx.createGain(); input.gain.value = 0.8 * 0.9;
      cut.type = 'highpass'; cut.frequency.value = 60; cut.Q.value = 0.7;
      comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 4; comp.attack.value = 0.006; comp.release.value = 0.22;
      end.gain.value = 0.9 * TO_PAGE;
      input.connect(cut); cut.connect(comp); comp.connect(end); end.connect(out);
      desks.set(out, input);
      return input;
    }
    // a damper falls (or the same strings are struck again): the keyboard's release, a straight fall to nothing
    function fade(v, t) {
      if (v.over) return;
      v.over = true;
      t = Math.max(t, v.t + GRAND.attack + 0.001);          // (a tap so quick that its note has not begun: it still sounds)
      v.env.gain.cancelScheduledValues(t);
      v.env.gain.setValueAtTime(v.peak, t);
      v.env.gain.exponentialRampToValueAtTime(0.0001, t + GRAND.release);
      try { v.src.stop(t + GRAND.release + 0.05); } catch (e) { /* already over */ }
    }
    const api = {
      stroke(s, t) {
        const ctx = lib.ctx, k = KEYS[s.key], z = zoneFor(k.midi);
        if (!z) return;                                     // (still loading: tech() says so)
        const src = ctx.createBufferSource(), env = ctx.createGain(), peak = GRAND.gain * Math.pow(clamp(s.amp, 0.05, 1) / BY_HAND, 1.25);
        t = Math.max(t, ctx.currentTime);
        src.buffer = z.buffer; src.playbackRate.value = Math.pow(2, (k.midi - z.m) / 12);
        env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(peak, t + GRAND.attack);
        src.connect(env); env.connect(desk(lib.out));
        src.start(t, z.lead);
        const list = live.get(s.key) || [], v = { key: s.key, src, env, t, peak, held: true, over: false };
        list.forEach(o => fade(o, t));                      // the same strings struck again: what they were doing stops
        list.push(v); live.set(s.key, list);
        src.onended = () => { env.disconnect(); const at = list.indexOf(v); if (at >= 0) list.splice(at, 1); };
        if (!s.hold) setTimeout(() => api.release(s.key, v), Math.max(0, (t + s.len - ctx.currentTime) * 1000));
      },
      // the key comes up: its damper falls (unless the pedal is holding the dampers off, or the note has none)
      release(key, only) {
        if (!lib.ctx) return;
        (live.get(key) || []).forEach(v => {
          if ((only && v !== only) || !v.held) return;
          v.held = false;
          if (key < DAMPERS && !setup.pedal) fade(v, lib.ctx.currentTime);
        });
      },
      pedalUp() { if (lib.ctx) live.forEach((list, key) => list.forEach(v => { if (!v.held && key < DAMPERS) fade(v, lib.ctx.currentTime); })); },
      get state() { return state; },
    };
    theVoice = api;
    return api;
  }

  function art(svg) { artApi = PA.art(svg); return artApi; }
  art.drawing = PA.drawing;

  // ---------- its notation ----------
  // One bar on a grand staff: the right hand on the treble clef, the left on the bass clef, notes that sound together
  // one above the other. Chords share a stem, an accidental holds to the end of the bar, short notes are beamed by
  // the beat. Each moment (see prepare) is one <g class="ev">, so both hands' notes light up together.
  const ACC_GLYPH = { '#': 'accidentalSharp', b: 'accidentalFlat', n: 'accidentalNatural' };
  const G_CLEF = 'M 809 30 C 809 132 768 238 665 279 C 635 107 596 -122 586 -186 C 716 -186 809 -98 809 30 Z M 605 297 C 576 302 549 305 521 305 C 315 305 140 161 140 -56 C 140 -232 264 -389 390 -498 C 415 -520 438 -540 459 -562 C 472 -484 482 -416 492 -357 C 361 -318 272 -180 272 -45 C 272 56 351 194 467 194 C 478 194 491 189 491 176 C 491 163 477 156 459 144 C 403 109 372 72 372 1 C 372 -86 436 -157 521 -177 Z M 478 -1184 C 491 -1241 557 -1392 632 -1392 C 654 -1392 688 -1322 688 -1223 C 688 -1073 577 -960 478 -863 C 469 -920 462 -976 462 -1037 C 462 -1090 467 -1139 478 -1184 Z M 176 739 C 176 834 249 959 444 959 C 511 959 570 942 622 910 C 700 855 720 760 720 670 C 720 613 711 549 697 467 C 693 438 684 395 675 338 C 816 292 922 145 922 -3 C 922 -220 768 -367 557 -367 C 543 -454 528 -539 516 -619 C 668 -779 773 -959 773 -1188 C 773 -1319 733 -1426 710 -1477 C 675 -1551 634 -1601 608 -1601 C 598 -1601 553 -1584 505 -1528 C 413 -1418 387 -1234 387 -1113 C 387 -1035 395 -965 419 -804 C 418 -802 343 -726 312 -701 C 181 -579 0 -405 0 -117 C 0 153 235 364 503 364 C 544 364 583 360 616 354 C 644 492 660 593 660 670 C 660 819 583 899 438 899 C 403 899 373 891 370 891 C 369 890 366 888 366 887 C 366 884 369 883 373 881 C 441 871 508 814 508 721 C 508 644 449 562 341 562 C 240 562 176 644 176 739 Z';
  function notate(r) {
    const { GLYPHS, glyph, SS, GS } = OP, f = v => Math.round(v * 100) / 100, INK = '#1f2937';
    const W = 318, H = 128, meter = OP.METERS[r.meter], MID = { R: 42, L: 94 }, STEM = 3.5 * SS, X0 = 60, X1 = W - 12;
    const yOf = (h, pos) => MID[h] - pos * SS / 2;
    const resting = h => r.hands[h].every(e => e.rest), lists = { R: resting('R') ? [] : r.hands.R, L: resting('L') ? [] : r.hands.L }, all = lists.R.concat(lists.L);

    // each note's accidental, and how much room a chord's accidentals take
    'RL'.split('').forEach(h => {
      const held = {};
      lists[h].forEach(e => {
        e.accW = 0;
        if (e.rest) return;
        const cols = [];
        e.notes.forEach(nt => { const acc = nt.acc || ''; nt.show = acc === (held[nt.pos] || '') ? '' : (acc || 'n'); held[nt.pos] = acc; });
        [...e.notes].reverse().forEach(nt => {              // from the top: one too close under another moves a column left
          if (!nt.show) return;
          let c = 0;
          while (cols[c] != null && cols[c] - nt.pos < 6) c++;
          cols[c] = nt.pos; nt.col = c;
        });
        e.accW = cols.length ? cols.length * 7.6 + 1.4 : 0;
        e.top = e.notes[e.notes.length - 1].pos; e.bot = e.notes[0].pos;
      });
    });
    // where each place in the bar sits: both hands share them; a longer gap gets more room
    const ticks = [...new Set(all.map(e => e.at))].sort((a, b) => a - b);
    const pre = t => Math.max(0, ...all.filter(e => e.at === t).map(e => e.accW));
    const post = k => 11 * Math.pow(((k + 1 < ticks.length ? ticks[k + 1] : meter.bar) - ticks[k]) / 3, 0.55);
    const stretch = (X1 - X0 - sum(ticks, pre)) / sum(ticks, (t, k) => post(ticks.indexOf(t)));
    const xAt = {};
    let x = X0;
    ticks.forEach((t, k) => { x += pre(t); xAt[t] = x; x += post(k) * stretch; });

    let beams = '', still = '';
    const groups = {};                     // moment -> what lights up with it
    const put = (m, s) => { groups[m] = (groups[m] || '') + s; };
    const beam = (x1, x2, y) => `<rect x="${f(x1 - 0.55)}" y="${f(y)}" width="${f(x2 - x1 + 1.1)}" height="3.3"/>`;
    'RL'.split('').forEach(h => {
      const ev = lists[h], Y = pos => yOf(h, pos), TOP = Y(4), BOT = Y(-4), lo = h === 'R' ? 2.5 : MID.R + 22, hi = h === 'R' ? MID.L - 22 : H - 2.5;
      if (!ev.length) {                    // nothing for this hand: a whole-bar rest, hanging from its line
        const G = GLYPHS.restHalf;
        still += glyph('restHalf', (X0 + X1) / 2 - G.w * GS / 2, Y(2) - G.y0 * GS);
        return;
      }
      ev.forEach(e => {
        e.x = xAt[e.at];
        if (e.rest) return;
        e.head = e.base === 'w' ? 'noteheadWhole' : e.base === 'h' ? 'noteheadHalf' : 'noteheadBlack';
        e.hw = GLYPHS[e.head].w * GS;
        e.up = -e.bot > e.top;             // the note furthest from the middle line decides
        e.beamed = false;
        e.sx = e.up ? e.x + e.hw - 0.55 : e.x + 0.55;
        e.end = e.up ? Math.max(lo, Y(e.top) - STEM) : Math.min(hi, Y(e.bot) + STEM);
      });
      // beams: the short notes of one beat join; the note furthest from the middle line decides which way they all go
      const runs = [];
      let run = null;
      ev.forEach(e => {
        const g = Math.floor(e.at / meter.beat);
        if (!e.rest && e.dur < 12) { if (run && run.g === g) run.ev.push(e); else runs.push(run = { g, ev: [e] }); }
        else run = null;
      });
      runs.forEach(({ ev: g }) => {
        if (g.length < 2) return;
        const above = Math.max(...g.map(e => Math.max(0, e.top))), below = Math.max(...g.map(e => Math.max(0, -e.bot))), up = below > above;
        const end = up ? Math.max(lo, Math.min(...g.map(e => Y(e.top))) - STEM) : Math.min(hi, Math.max(...g.map(e => Y(e.bot))) + STEM);
        g.forEach(e => { e.beamed = true; e.up = up; e.sx = up ? e.x + e.hw - 0.55 : e.x + 0.55; e.end = end; });
        const y1 = up ? end : end - 3.3, y2 = up ? end + 5 : end - 8.3;
        beams += beam(g[0].sx, g[g.length - 1].sx, y1);
        g.forEach((e, j) => {
          if (e.dur > 3) return;
          const next = g[j + 1], prev = g[j - 1];
          if (next && next.dur <= 3) beams += beam(e.sx, next.sx, y2);
          else if (!(prev && prev.dur <= 3)) beams += prev ? beam(e.sx - 5.5, e.sx, y2) : beam(e.sx, e.sx + 5.5, y2);
        });
      });

      ev.forEach((e, idx) => {
        if (e.rest) {
          const name = { w: 'restHalf', h: 'restHalf', q: 'restQuarter', e: 'rest8th', s: 'rest16th', t: 'rest8th' }[e.base], G = GLYPHS[name];
          still += glyph(name, e.x - G.x0 * GS, name === 'restHalf' ? MID[h] - (G.y0 + G.h) * GS : MID[h] - (G.y0 + G.h / 2) * GS);
          if (e.dotted) still += `<circle cx="${f(e.x + G.w * GS + 3.2)}" cy="${f(MID[h] - SS / 2)}" r="1.55" fill="currentColor"/>`;
          return;
        }
        let g = '';
        const list = e.notes, stem = e.base !== 'w', cx = e.x + e.hw / 2;
        // two notes a step apart cannot share a column: one goes on the other side of the stem
        const order = e.up ? list : [...list].reverse();
        order.forEach((nt, j) => { const prev = order[j - 1]; nt.dx = prev && Math.abs(prev.pos - nt.pos) === 1 && !prev.dx ? (e.up ? e.hw - 1.1 : -(e.hw - 1.1)) : 0; });
        const wide = list.some(nt => nt.dx > 0) ? e.hw - 1.1 : 0;
        for (let k = 6; k <= e.top; k += 2) g += `<line x1="${f(e.x - 3)}" y1="${f(Y(k))}" x2="${f(e.x + e.hw + 3)}" y2="${f(Y(k))}" stroke="currentColor" stroke-width="1"/>`;
        for (let k = -6; k >= e.bot; k -= 2) g += `<line x1="${f(e.x - 3)}" y1="${f(Y(k))}" x2="${f(e.x + e.hw + 3)}" y2="${f(Y(k))}" stroke="currentColor" stroke-width="1"/>`;
        list.forEach(nt => {
          const y = Y(nt.pos);
          if (nt.show) { const G = GLYPHS[ACC_GLYPH[nt.show]]; g += glyph(ACC_GLYPH[nt.show], e.x - 2.4 - G.w * GS - nt.col * 7.6, y); }
          g += glyph(e.head, e.x + nt.dx, y, 1, 'head');
          if (e.dotted) g += `<circle cx="${f(e.x + e.hw + wide + 3.4)}" cy="${f(nt.pos % 2 === 0 ? y - SS / 2 : y)}" r="1.55" fill="currentColor"/>`;
        });
        const yFar = e.up ? Y(e.bot) : Y(e.top);              // the notehead the stem starts from
        if (stem) g += `<line x1="${f(e.sx)}" y1="${f(yFar + (e.up ? -1.2 : 1.2))}" x2="${f(e.sx)}" y2="${f(e.end)}" stroke="currentColor" stroke-width="1.1"/>`;
        if (stem && !e.beamed && e.dur < 12) g += glyph(e.dur <= 3 ? (e.up ? 'flag16thUp' : 'flag16thDown') : (e.up ? 'flag8thUp' : 'flag8thDown'), e.sx - 0.55, e.end);
        // over the right hand's notes, under the left hand's: the accent, then "8va"
        let edge = h === 'R' ? Math.min(TOP - 3.5, (e.up && stem ? e.end : Y(e.top) - SS / 2) - 2.5) : Math.max(BOT + 3.5, (!e.up && stem ? e.end : Y(e.bot) + SS / 2) + 2.5);
        if (e.mods.has('>')) {
          const G = GLYPHS.articAccentAbove, gh = G.h * GS;
          g += glyph('articAccentAbove', cx - G.w * GS / 2, h === 'R' ? Math.max(0.6, edge - gh) + gh : Math.min(H - 0.6, edge + gh));
          edge += h === 'R' ? -gh - 2 : gh + 2;
        }
        if (e.mods.has('8va')) g += `<text x="${f(cx)}" y="${f(Math.max(7, Math.min(edge, Y(e.top) - 7)))}" font-family="Georgia, 'Times New Roman', serif" font-size="8.5" font-style="italic" font-weight="bold" text-anchor="middle" fill="currentColor">8va</text>`;
        const next = ev.slice(idx + 1).find(n2 => !n2.rest);
        if (e.mods.has('gl') && next) {     // a glissando: a line from this note to the next
          const y1 = Y(list[0].pos), y2 = Y(next.notes[0].pos), x1 = e.x + e.hw + 3 + (e.dotted ? 5 : 0), x2 = xAt[next.at] - next.accW - 3;
          g += `<path d="M${f(x1)},${f(y1 + (y2 - y1) * 0.1)}L${f(x2)},${f(y2 - (y2 - y1) * 0.1)}" stroke="currentColor" stroke-width="1.2" fill="none"/>`
            + `<text x="${f((x1 + x2) / 2 - 3)}" y="${f((y1 + y2) / 2 - 4)}" font-family="Georgia, 'Times New Roman', serif" font-size="8" font-style="italic" text-anchor="end" fill="currentColor">gliss.</text>`;
        }
        if (e.dyn) still += `<text x="${f(e.x - 1)}" y="${f((MID.R + MID.L) / 2 + 4.5)}" font-family="Georgia, 'Times New Roman', serif" font-size="14" font-style="italic" font-weight="bold" fill="currentColor">${e.dyn}</text>`;
        put(e.moment, g);
      });
    });

    const sig = (d, cy) => { const G = GLYPHS['timeSig' + d]; return `<path d="${G.d}" transform="translate(${f(45 - (G.x0 + G.w / 2) * GS)} ${f(cy - (G.y0 + G.h / 2) * GS)}) scale(${GS.toFixed(5)})"/>`; };
    const line = (h, k) => `<line x1="10" y1="${f(yOf(h, k))}" x2="${W - 3}" y2="${f(yOf(h, k))}"/>`, top = yOf('R', 4), bot = yOf('L', -4), mid = (top + bot) / 2;
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="1" fill="none">${[-4, -2, 0, 2, 4].map(k => line('R', k) + line('L', k)).join('')}<line x1="10.5" y1="${f(top)}" x2="10.5" y2="${f(bot)}"/><line x1="${W - 3.5}" y1="${f(top)}" x2="${W - 3.5}" y2="${f(bot)}"/>
        <path d="M7.6,${f(top)} C3.2,${f(top + 9)} 8.6,${f(mid - 11)} 2.6,${f(mid)} C8.6,${f(mid + 11)} 3.2,${f(bot - 9)} 7.6,${f(bot)}" stroke-width="1.9" stroke-linecap="round"/></g>
      <g fill="${INK}" color="${INK}"><path d="${G_CLEF}" transform="translate(16 ${f(yOf('R', -2))}) scale(${GS.toFixed(5)})"/><path d="${GLYPHS.fClef.d}" transform="translate(${f(16 - GLYPHS.fClef.x0 * GS)} ${f(yOf('L', 2))}) scale(${GS.toFixed(5)})"/>
        ${sig(meter.top, MID.R - SS)}${sig(meter.bottom, MID.R + SS)}${sig(meter.top, MID.L - SS)}${sig(meter.bottom, MID.L + SS)}${beams}${still}</g>
      ${r.events.map(m => `<g class="ev" data-i="${m.i}">${groups[m.i] || ''}</g>`).join('')}</svg>`;
  }

  // ---------- the page: the switches under the picture, the keys under the fingers, the computer keys ----------
  // The computer keys are laid out like the piano's own: the home row is the white keys (A is a C), the row above it
  // the black keys. Z and X move them down or up an octave. The space bar is the sustain pedal.
  const KEY_STEPS = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15, ';': 16, "'": 17 };
  const VIEW_NAMES = { whole: 'the front, with its lid open', keys: 'above the keys', top: 'straight above, with the lid off' };
  let app = null, page = null;             // page: this page's own switches, once ready() has made them
  let solid = null, in3d = false;          // the 3D piano (once it has been asked for), and whether it is the picture showing
  const fingers = KEYS.map(() => 0);       // how many fingers (or computer keys) are holding each key down
  function press(key, soft) {
    if (!app || key < 0 || key >= COUNT) return;
    fingers[key]++;
    app.strike({ key, label: keyName(KEYS[key]), len: 0.5, soft: !!soft });
  }
  function lift(key) {
    if (key < 0 || key >= COUNT || !fingers[key]) return;
    if (--fingers[key] > 0) return;
    if (theVoice) theVoice.release(key);
    artApi.release(key);
    if (solid) { solid.model.release(key); solid.kick(); }
  }
  function ready(a) {
    app = a;
    const svg = document.getElementById('instrument'), row = document.getElementById('padRow');
    // (two lines, always: the second is whatever goes with the picture that is showing, so the page never changes height)
    row.innerHTML = `<div class="pn-row"><div class="pn-line">
        <div class="view-bar" role="group" aria-label="The case" data-in="3d"><span class="cap">The case</span><button type="button" data-case="1" title="The whole piano, in its case">On</button><button type="button" data-case="0" title="Take away the case, the iron plate and the soundboard: the keys, the hammers, the dampers and the strings are left standing alone">Off</button></div>
        <div class="view-bar" role="group" aria-label="Look at the piano" data-in="2d">
          <button type="button" data-view="whole" title="The whole piano, from the front right, its lid open">The whole piano</button><button type="button" data-view="keys" title="From just above the player, looking over the keys into the piano">The keys</button><button type="button" data-view="top" title="Straight down, with the lid off (V goes round the three)">From above<span class="key">V</span></button></div>
        <div class="view-bar" role="group" aria-label="The sustain pedal"><button type="button" data-pedal aria-pressed="false" title="The right pedal lifts every damper, so the strings ring on. Press to hold it down; or hold the space bar">Sustain pedal<span class="key">Space</span></button></div>
        <div class="view-bar" role="group" aria-label="Written on the keys" data-in="3d"><button type="button" data-labels-next title="What is written on the keys: nothing, the notes' names, or the computer keys that play them. Press to change it"><span data-labels-now></span><span class="key">N</span></button></div>
      </div><div class="pn-line">
        <div class="view-bar" role="group" aria-label="The lid" data-only="whole"><span class="cap">The lid</span><button type="button" data-lid="1" title="Open, held up on its stick">Open</button><button type="button" data-lid="0" title="Taken off, to see all of the inside">Off</button></div>
        <div class="view-bar" role="group" aria-label="The lid" data-only="3d"><span class="cap">The lid</span><button type="button" data-lid3="closed" title="Down, its front flap unfolded over the tuning pins">Closed</button><button type="button" data-lid3="half" title="Held open a little, on the short stick">Open a little</button><button type="button" data-lid3="full" title="Held wide open, on the long stick">Open wide</button><button type="button" data-lid3="off" title="Taken off, to see all of the inside">Off</button></div>
        <span class="pn-note" data-only="top">Inside the piano, press a note's strings to play it.</span>
        <div class="view-bar" role="group" aria-label="Written on the keys" data-only="keys"><span class="cap">On the keys</span>
          <button type="button" data-labels="none">Nothing</button><button type="button" data-labels="notes">Notes</button><button type="button" data-labels="keys" title="The computer keys that play them (N goes round the three)">Computer keys<span class="key">N</span></button></div>
      </div></div>`;
    const keyOf = {};
    let spaceDown = false, latched = false, written = '';
    // (the second line under the picture goes with the picture that is showing; the 3D piano has its own first line too)
    function refresh(again) {
      row.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === setup.view)));
      row.querySelectorAll('[data-labels]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.labels === setup.labels)));
      row.querySelectorAll('[data-lid]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.lid === '1') === (setup.lid !== 'off'))));
      row.querySelectorAll('[data-lid3]').forEach(b => { b.setAttribute('aria-pressed', String(setup.frame && b.dataset.lid3 === setup.lid)); b.disabled = !setup.frame; });
      row.querySelectorAll('[data-case]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.case === '1') === setup.frame)));
      row.querySelector('[data-pedal]').setAttribute('aria-pressed', String(setup.pedal));
      row.querySelectorAll('[data-only]').forEach(g => { g.hidden = g.dataset.only !== (in3d ? '3d' : setup.view); });
      row.querySelectorAll('[data-in]').forEach(g => { g.hidden = (g.dataset.in === '3d') !== in3d; });
      row.querySelector('[data-labels-now]').textContent = 'On the keys: ' + { none: 'nothing', notes: 'notes', keys: 'computer keys' }[setup.labels];
      row.querySelector('[data-labels-next]').setAttribute('aria-pressed', String(setup.labels !== 'none'));
      for (const k in keyOf) delete keyOf[k];
      Object.keys(KEY_STEPS).forEach(k => { const i = setup.base + KEY_STEPS[k]; if (i < COUNT) keyOf[i] = k.toUpperCase(); });
      const labelOf = k => setup.labels === 'keys' ? keyOf[k.i] : setup.labels === 'notes' && k.natural ? (k.name === 'C' ? 'C' + k.oct : k.name) : '';
      artApi.setLabels(labelOf);
      if (solid && (again || written !== setup.labels + setup.base)) { written = setup.labels + setup.base; solid.model.setLabels(labelOf); solid.kick(); }
      svg.setAttribute('aria-label', `A grand piano, seen from ${VIEW_NAMES[setup.view]}`);
    }
    // The whole piano stands beside the examples. The keys and the view from above are wide pictures: they take the
    // whole width of the page, and the examples go under them (the page's `wide`, in index.html). The shared engine
    // fits the page to the window whenever the window changes, so it is told that it has.
    // In a window taller than it is wide the engine makes the page one narrow column (`tall`); a wide picture would be
    // tiny there, so the piano is asked for its squarer picture of the same thing.
    const wrapper = document.getElementById('scaling-wrapper');
    let narrow = wrapper.classList.contains('tall');
    // (the 3D piano stands where the whole piano does, beside the examples, whichever flat picture was showing)
    function layout() {
      wrapper.classList.toggle('wide', !in3d && PA.VIEWS.find(V => V.name === setup.view).wide);
      window.dispatchEvent(new Event('resize'));
    }
    function setView(v) {
      setup.view = v;
      artApi.setView(v, narrow);
      refresh();
      layout();
    }
    window.addEventListener('resize', () => {                 // (after the engine's own listener, which decides `tall`)
      const now = wrapper.classList.contains('tall');
      if (now !== narrow) { narrow = now; artApi.setView(setup.view, narrow); }
    });
    function setLabels(l) { setup.labels = l; saveSetup(); refresh(); }
    const LID_SAYS = { closed: 'The lid is closed', half: 'The lid is open a little, on its short stick', full: 'The lid is wide open, on its long stick', off: 'The lid is off' };
    function setLid(where) {
      if (where === setup.lid) return;
      setup.lid = where;
      artApi.setLid(where !== 'off');
      if (solid) { solid.model.setLid(where); solid.kick(); }
      refresh();
      app.showTech(in3d ? LID_SAYS[where] : where === 'off' ? 'The lid is off' : 'The lid is open on its stick', 1300);
    }
    // the 3D piano's case: off leaves the keys, the action, the dampers and the strings (the lid goes with the case)
    function setCase(on) {
      on = !!on;
      if (on === setup.frame) return;
      setup.frame = on;
      if (solid) solid.setMode(on ? 'case' : 'works');
      refresh();
      app.showTech(on ? 'The case is back on' : 'The keys, the hammers, the dampers and the strings', 1500);
    }
    function setPedal(on) {
      on = !!on;
      if (on === setup.pedal) return;
      setup.pedal = on;
      artApi.setPedal(on);
      if (solid) { solid.model.setPedal(on); solid.kick(); }
      if (!on && theVoice) theVoice.pedalUp();
      refresh();
      app.showTech(on ? 'Pedal down: every damper is off the strings' : 'Pedal up: the dampers are back', 1300);
    }
    row.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
    row.querySelectorAll('[data-labels]').forEach(b => b.addEventListener('click', () => setLabels(b.dataset.labels)));
    const nextLabels = () => setLabels({ none: 'notes', notes: 'keys', keys: 'none' }[setup.labels]);
    row.querySelector('[data-labels-next]').addEventListener('click', nextLabels);
    row.querySelectorAll('[data-lid]').forEach(b => b.addEventListener('click', () => setLid(b.dataset.lid === '1' ? (setup.lid === 'off' ? 'full' : setup.lid) : 'off')));
    row.querySelectorAll('[data-lid3]').forEach(b => b.addEventListener('click', () => setLid(b.dataset.lid3)));
    row.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click', () => setCase(b.dataset.case === '1')));
    const togglePedal = () => { latched = !setup.pedal; setPedal(latched); };
    row.querySelector('[data-pedal]').addEventListener('click', togglePedal);
    page = { refresh, layout, togglePedal };

    // playing it by hand: press a key (or, inside the piano, a note's strings); keep the finger down and slide for a glissando
    const down = new Map();                // each finger (or the mouse) that is down: the key it is on
    const under = e => document.elementFromPoint(e.clientX, e.clientY);
    const keyAt = e => { const el = under(e), g = el && el.closest && el.closest('#instrument [data-key]'); return g ? Number(g.dataset.key) : null; };
    svg.addEventListener('pointerdown', e => {
      const el = under(e);
      if (el && el.closest && el.closest('#instrument [data-pedal]')) { e.preventDefault(); latched = !setup.pedal; return setPedal(latched); }
      const key = keyAt(e);
      if (key == null) return;
      e.preventDefault();
      down.set(e.pointerId, key);
      press(key, false);
    });
    svg.addEventListener('pointermove', e => {
      if (!down.has(e.pointerId)) return;
      const key = keyAt(e), was = down.get(e.pointerId);
      if (key == null || key === was) return;
      lift(was);
      down.set(e.pointerId, key);
      press(key, true);
    });
    const up = e => { if (down.has(e.pointerId)) { lift(down.get(e.pointerId)); down.delete(e.pointerId); } };
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);

    const typed = {};                      // each computer key that is down: the piano key it is holding
    const letGo = () => { Object.keys(typed).forEach(k => { lift(typed[k]); delete typed[k]; }); if (spaceDown) { spaceDown = false; setPedal(latched); } };
    window.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      if (e.key === ' ') { e.preventDefault(); if (!e.repeat) { spaceDown = true; setPedal(true); } return; }
      if (e.repeat) return;
      const k = e.key.toLowerCase();
      if (k === 'v') {
        if (!in3d || !solid) return setView({ whole: 'keys', keys: 'top', top: 'whole' }[setup.view]);
        const list = solid.views.map(v => v[0]);      // (the 3D piano: its next view)
        return solid.setView(list[(list.indexOf(solid.view) + 1) % list.length]);
      }
      if (k === 'n') { if (!in3d && setup.view !== 'keys') setView('keys'); return nextLabels(); }
      if (k === 'z' || k === 'x') {
        const i = BASES.indexOf(setup.base) + (k === 'x' ? 1 : -1);
        if (i < 0 || i >= BASES.length) return app.showTech(k === 'x' ? 'The keys are at the top already' : 'The keys are at the bottom already', 1200);
        setup.base = BASES[i]; saveSetup(); refresh();
        return app.showTech(`The A key now plays ${keyName(KEYS[setup.base])}`, 1300);
      }
      if (!(k in KEY_STEPS) || k in typed) return;
      e.preventDefault();
      const key = setup.base + KEY_STEPS[k];
      if (key < COUNT) { typed[k] = key; press(key, false); }
    });
    window.addEventListener('keyup', e => {
      if (e.key === ' ') { if (spaceDown) { spaceDown = false; setPedal(latched); } return; }
      const k = e.key.toLowerCase();
      if (k in typed) { lift(typed[k]); delete typed[k]; }
    });
    window.addEventListener('blur', letGo);
    setView(setup.view);
  }

  // ---------- the 3D piano ----------
  // It is told about every stroke by the shared engine, as the flat pictures are. What it is told from here: how the
  // piano stands (lid, case, pedal, what is written on the keys), and when a key that was pressed on it is let go.
  function ready3d(view) {
    solid = view;
    view.onPartEnd = id => { if (/^key/.test(id)) lift(Number(String(id).slice(3))); };
    view.model.setLid(setup.lid, true);
    if (!setup.frame) view.setMode('works');
    view.model.setPedal(setup.pedal);
    if (page) page.refresh(true);
    view.kick();
  }
  // a press on the model: one of its keys (or a note's strings), or the sustain pedal
  function part3d(id, slide) {
    if (!page) return;
    if (id === 'pedal') return page.togglePedal();
    press(Number(String(id).slice(3)), !!slide);
  }
  function pictured(on) {
    in3d = !!on;
    document.querySelectorAll('#tipArea .pn-hint').forEach(el => { el.innerHTML = hintNow(); });
    if (page) { page.refresh(); page.layout(); }
  }
  // (the words under the switches: they name the flat pictures, or what the 3D piano can do)
  const hintNow = () => in3d
    ? 'Or play it yourself: press the keys, or slide along them.<br>Take <b>the case</b> off to see what the keys do inside.'
    : 'Or play it yourself: press the keys, or slide along them.<br><b>The keys</b> is the picture to play on; <b>From above</b> shows what the keys do inside.';

  OP.start({
    id: 'piano', name: 'Piano', tempo: 84, hall: HALL,
    rhythms: RHYTHMS.map(r => Object.assign({ notes: r.right }, r)),
    notate: r => { if (!r.hands) prepare(r); return notate(r); },
    strokes, tech, voice, art, ready, pads: [],
    ready3d, part3d, pictured,
    hint3d: 'Drag beside the piano to turn it round. Press its keys to play, or slide along them.',
    tipText: () => '',           // (the examples have no words of their own: the page shows none while one plays, see index.html)
    get hint() { return `<span class="pn-hint">${hintNow()}</span>`; },
    settingsHtml: `<div class="sp-section">
        <h3>The piano</h3>
        <p class="sp-about">A concert grand has <b>88 keys</b>, 52 white and 36 black, from a low A to a high C: more than seven octaves, lower than the double bass and higher than the piccolo.</p>
        <p class="sp-about">Press a key and it throws a felt <b>hammer</b> up at that note's strings; at the same moment it lifts the note's <b>damper</b> off them, so they are free to ring. Let the key up and the damper falls back and stops them. The hammers, the dampers and the strings light up in the colour of the note.</p>
        <p class="sp-about"><b>The whole piano</b> shows it from the front with its lid open. <b>The keys</b> looks over the keyboard into the piano. <b>From above</b> takes the lid off and looks straight down, with the parts named.</p>
        <p class="sp-about">The <b>3D</b> button at the top turns it into a piano you can turn round. There its <b>lid</b> can be closed, held open a little on the short stick or wide on the long one, or taken off; and its <b>case</b> can be taken off altogether, which leaves the keys, the hammers, the dampers and the strings standing alone, so you can watch a key throw its hammer.</p>
        <p class="sp-about">The <b>sustain pedal</b> (the right one of the three) lifts every damper at once, so notes ring on after their keys come up. The top twenty notes have no dampers at all: their strings are so short that they stop by themselves.</p>
        <table class="pn-keys">
          <tr><td>A S D F G H J K L ; '</td><td>the white keys, from a C</td></tr>
          <tr><td>W E &nbsp; T Y U &nbsp; O P</td><td>the black keys</td></tr>
          <tr><td>Z &nbsp; X</td><td>the computer keys move down or up an octave</td></tr>
          <tr><td>Space</td><td>the sustain pedal, for as long as it is held</td></tr>
          <tr><td>V &nbsp; N</td><td>the next picture · what is written on the keys</td></tr>
        </table>
        <p class="sp-about">Press a key to play it and hold it for a long note. Inside the piano, pressing a note's strings plays it too.</p>
      </div>`,
    legend: [
      'Piano music is written on two staves joined by a brace: the <b>treble clef</b> for the right hand, the <b>bass clef</b> for the left. Notes one above the other are played together. The note that is sounding lights up, and so do its key and its strings, in the colour of the note (C is red, D orange, E yellow, F green, G teal, A blue, B purple).',
      '<b>p</b> (piano) is soft and <b>f</b> (forte) is loud. <b>&gt;</b> is an accent. A line marked <b>gliss.</b>: slide along the white keys from one note to the other. <b>8va</b>: the note sounds an octave higher than it is printed.',
    ],
    about: [
      'Bartolomeo Cristofori, who looked after the harpsichords of the Medici court in Florence, built the first piano around 1700. A harpsichord plucks its strings, always equally loud; his new instrument struck them with hammers, so a player could play soft or loud by touch alone. It was named for that: the pianoforte, "soft-loud".',
      'A modern grand has about 230 strings pulling on a cast-iron plate with a force of around twenty tonnes. Under them lies the soundboard, a thin sheet of spruce that turns their shaking into sound. In the orchestra the piano is sometimes one more colour in the percussion (Saint-Saëns’s “The Carnival of the Animals”, Stravinsky’s “Petrushka”), and in a piano concerto it is the soloist in front of everyone.',
    ],
  });
})();
