/*!
 * Virtual Instruments — shared percussion engine
 * ---------------------------------------------
 * 24 percussion instruments. They play real recordings, the Virtual Drum
 * Rack's own, when the page says where those files are:
 *   <script src="js/virtual-instruments.js"
 *           data-recordings="../virtual-drum-kit/drum-recordings.js,
 *                            ../virtual-drum-kit/drum-recordings-more.js"></script>
 * (see RECORDED DRUMS below). Until the recordings are in, or without them, the
 * voices made here stand in. Most have a hard and a soft sound (see TONES).
 *
 * What is made here is synthesised live with the Web Audio API.
 * No audio files, no samples, no network requests — every voice is built from
 * oscillators and filtered noise, so the whole kit is ~90 KB of JavaScript.
 * (The tambourine alone works its sounds out once, as numbers, and plays them
 * from memory: see TAMBOURINE VOICE below and "Sound revision 1.2" in README.md.)
 *
 * Originally extracted from Virtual Drum Kit (index.html), and since revised —
 * this copy is the newer one, so do not re-sync from the drum kit (see
 * AI-INTEGRATION-GUIDE.md § 9 and "Sound revision" in README.md).
 *
 * Usage (browser):
 *   <script src="js/virtual-instruments.js"></script>
 *   const kit = VirtualInstruments.createKit();
 *   document.addEventListener('pointerdown', () => kit.unlock(), { once: true });
 *   kit.play('snare');
 *
 * See README.md and AI-INTEGRATION-GUIDE.md in this folder.
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.VirtualInstruments = factory();
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    /* ------------------------------------------------------------------ *
     * Instrument metadata
     * ------------------------------------------------------------------ */

    var INSTRUMENTS = [
        { id: 'bass',       label: 'Bass',       alt: 'Bass Drum',       image: 'images/bass.png',       family: 'drum',       pitched: true,  repeat: false, defaultRepeat: 0, decayMs: 800,  baseFrequency: 60,   options: [] },
        { id: 'snare',      label: 'Snare',      alt: 'Snare Drum',      image: 'images/snare.png',      family: 'drum',       pitched: false, repeat: false, defaultRepeat: 0, decayMs: 600,  baseFrequency: 1800, options: [] },
        { id: 'tom',        label: 'Tom',        alt: 'Tom Drum',        image: 'images/tom.png',        family: 'drum',       pitched: true,  repeat: false, defaultRepeat: 0, decayMs: 600,  baseFrequency: 130,  options: [] },
        { id: 'conga-high', label: 'Conga (H)',  alt: 'High Conga Drum', image: 'images/conga-high.png', family: 'hand-drum',  pitched: true,  repeat: false, defaultRepeat: 0, decayMs: 600,  baseFrequency: 315,  options: [] },
        { id: 'conga-low',  label: 'Conga (L)',  alt: 'Low Conga Drum',  image: 'images/conga-low.png',  family: 'hand-drum',  pitched: true,  repeat: false, defaultRepeat: 0, decayMs: 600,  baseFrequency: 205,  options: [] },
        { id: 'clap',       label: 'Clap',       alt: 'Hand Clap',       image: 'images/clap.png',       family: 'body',       pitched: false, repeat: false, defaultRepeat: 0, decayMs: 600,  baseFrequency: 1150, options: [] },
        { id: 'claves',     label: 'Claves',     alt: 'Claves',          image: 'images/claves.png',     family: 'wood',       pitched: true,  repeat: false, defaultRepeat: 0, decayMs: 600,  baseFrequency: 2500, options: [] },
        { id: 'guiro',      label: 'Guiro',      alt: 'Guiro',           image: 'images/guiro.png',      family: 'scraped',    pitched: false, repeat: false, defaultRepeat: 0, decayMs: 250,  baseFrequency: 1200, options: ['strokeType', 'accentFirst'] },
        { id: 'cowbell',    label: 'Cowbell',    alt: 'Cowbell',         image: 'images/cowbell.png',    family: 'metal',      pitched: true,  repeat: false, defaultRepeat: 0, decayMs: 450,  baseFrequency: 580,  options: ['strikePosition'] },
        { id: 'hihat',      label: 'Hi-Hat',     alt: 'Hi-Hat',          image: 'images/hihat.png',      family: 'cymbal',     pitched: false, repeat: true,  defaultRepeat: 4, decayMs: 600,  baseFrequency: 8500, options: [] },
        { id: 'crash',      label: 'Crash',      alt: 'Crash Cymbal',    image: 'images/crash.png',      family: 'cymbal',     pitched: false, repeat: true,  defaultRepeat: 3, decayMs: 3000, baseFrequency: 5500, options: [] },
        { id: 'tambourine', label: 'Tambourine', alt: 'Tambourine',      image: 'images/tambourine.png', family: 'jingle',     pitched: false, repeat: true,  defaultRepeat: 4, decayMs: 350,  baseFrequency: 6300, options: ['stroke', 'length', 'step'] },
        { id: 'shaker',     label: 'Shaker',     alt: 'Shaker',          image: 'images/shaker.png',     family: 'shaken',     pitched: false, repeat: true,  defaultRepeat: 5, decayMs: 600,  baseFrequency: 8500, options: [] },
        { id: 'triangle',   label: 'Triangle',   alt: 'Triangle',        image: 'images/triangle.png',   family: 'metal',      pitched: true,  repeat: false, defaultRepeat: 0, decayMs: 2400, baseFrequency: 3000, options: [] },
        /* The ten that came with the Drum Rack on 2026-12-28. They have no made-up voice of their own:
         * until their recordings are in, a drum that is something like each stands in (STAND_INS). */
        { id: 'wood-blocks', label: 'Wood Blocks', alt: 'Wood Blocks', image: 'images/wood-blocks.png', family: 'wood', pitched: true, repeat: false, defaultRepeat: 0, decayMs: 500, baseFrequency: 1420, options: [] },
        { id: 'castanets', label: 'Castanets', alt: 'Castanets', image: 'images/castanets.png', family: 'wood', pitched: false, repeat: false, defaultRepeat: 0, decayMs: 300, baseFrequency: 2600, options: [] },
        { id: 'sleigh-bells', label: 'Sleigh Bells', alt: 'Sleigh Bells', image: 'images/sleigh-bells.png', family: 'jingle', pitched: false, repeat: false, defaultRepeat: 0, decayMs: 1600, baseFrequency: 6500, options: [] },
        { id: 'wind-chimes', label: 'Wind Chimes', alt: 'Wind Chimes', image: 'images/wind-chimes.png', family: 'metal', pitched: true, repeat: false, defaultRepeat: 0, decayMs: 6000, baseFrequency: 5000, options: [] },
        { id: 'vibraslap', label: 'Vibraslap', alt: 'Vibraslap', image: 'images/vibraslap.png', family: 'shaken', pitched: false, repeat: false, defaultRepeat: 0, decayMs: 1800, baseFrequency: 2700, options: [] },
        { id: 'whistle', label: 'Whistle', alt: 'Samba Whistle', image: 'images/whistle.png', family: 'whistle', pitched: true, repeat: false, defaultRepeat: 0, decayMs: 1000, baseFrequency: 2900, options: [] },
        { id: 'gong', label: 'Gong', alt: 'Gong', image: 'images/gong.png', family: 'metal', pitched: true, repeat: false, defaultRepeat: 0, decayMs: 11000, baseFrequency: 180, options: [] },
        { id: 'tabla', label: 'Tabla', alt: 'Tabla', image: 'images/tabla.png', family: 'hand-drum', pitched: true, repeat: false, defaultRepeat: 0, decayMs: 1600, baseFrequency: 300, options: [] },
        { id: 'finger-snap', label: 'Finger Snap', alt: 'Finger Snap', image: 'images/finger-snap.png', family: 'body', pitched: false, repeat: false, defaultRepeat: 0, decayMs: 600, baseFrequency: 2000, options: [] },
        { id: 'ride', label: 'Ride', alt: 'Ride Cymbal', image: 'images/ride.png', family: 'cymbal', pitched: false, repeat: false, defaultRepeat: 0, decayMs: 3600, baseFrequency: 5000, options: [] }
    ];

    var INSTRUMENT_MAP = {};
    INSTRUMENTS.forEach(function (inst, idx) {
        inst.index = idx;
        INSTRUMENT_MAP[inst.id] = inst;
    });

    var INSTRUMENT_IDS = INSTRUMENTS.map(function (inst) { return inst.id; });

    /* TONES (2026-12-29): the sounds an instrument has, in the order a tap brings them.
     *   key    what kit.play(id, { tone: key }) is told: '' the full sound, 'q' the light one,
     *          'c' another sound as strong, 'cq' another as light. They are the Drum Rack's own
     *          (a box, a thin line, a box and a line in the other colour)
     *   name   what it is called
     *   place  where its note stands on a one-line staff, in steps: 0 on the line, 1 in the space
     *          above it, -1 in the space below, 2 on a ledger line above
     * Hard on the line and soft above it, and the tabla's four, are the user's (2026-12-29). The low
     * wood block stands below the line, since it is lower and not softer. */
    var HARD_SOFT = [{ key: '', name: 'Hard', place: 0 }, { key: 'q', name: 'Soft', place: 1 }];
    var TONES = {
        tabla: [{ key: '', name: 'Ghe', place: 0 }, { key: 'c', name: 'Na', place: 1 }, { key: 'q', name: 'Te', place: -1 }, { key: 'cq', name: 'Tun', place: 2 }],
        'finger-snap': [{ key: '', name: 'Left', place: 0 }, { key: 'c', name: 'Right', place: 1 }],
        ride: [{ key: '', name: 'Tip', place: 0 }, { key: 'c', name: 'Bell', place: 1 }],
        'wood-blocks': [{ key: '', name: 'High', place: 0 }, { key: 'q', name: 'Low', place: -1 }],
        'wind-chimes': [{ key: '', name: 'Up', place: 0 }, { key: 'q', name: 'Down', place: 1 }],
        whistle: [{ key: '', name: 'Short', place: 0 }, { key: 'q', name: 'Long', place: 1 }],
        triangle: [{ key: '', name: 'Ringing', place: 0 }, { key: 'q', name: 'Muted', place: 1 }]
    };
    /** The tones of an instrument, the first one its plain sound. */
    function tonesOf(id) { return Object.prototype.hasOwnProperty.call(TONES, id) ? TONES[id] : HARD_SOFT; }

    /* Note values used by the drum kit's repeat engine, in milliseconds at 120 BPM.
     * defaultRepeat above indexes into this list. Scale by (120 / bpm) for other tempos. */
    var NOTE_INTERVALS_120BPM = [0, 2000, 1000, 500, 250, 125, 62.5];
    var NOTE_LABELS = ['off', 'whole', 'half', 'quarter', 'eighth', 'sixteenth', 'thirtysecond'];

    /* >>> TAMBOURINE VOICE (shared block) ------------------------------------
     * The Virtual Orchestra's tambourine (virtual-tambourine/tambourine.js),
     * set up to be played by a kit: every jingle is a pair of small brass
     * discs that clatter with a spray of very high tones, not in tune with
     * each other, a moment after the hit and again as they bounce; under
     * them is the short thump of the head. The sounds are worked out once,
     * as numbers, and played from memory.
     *
     * It is played these ways, and picks one from how it is being played:
     *   strike  the whole hand: full jingles and a clear thump of the head
     *   tap     fingertips: lighter and a little brighter, hardly any thump
     *   knee    } fast notes, the tambourine bouncing between the knee and
     *   fist    } the fist: two colours, turn about
     *   turn    one turn of the wrist; a quick run of them is a shake roll
     *   tremolo a long note played as fast even notes: a turn every `step`
     *           seconds (a 32nd note, say) for `length` seconds
     *   shake   a free shake roll `length` seconds long
     * play(ctx, out, t, opts) reads opts.stroke if the app names one; else
     * it goes by how close the hits are: opts.repeatInterval (ms to the next
     * hit) when the app knows it, the time since the last hit when it does
     * not. PACE holds the three speeds where the stroke changes.
     *
     * The same text stands in Virtual Instrument Assets/js/virtual-instruments.js
     * and in virtual-drum-kit/index.html (only the indent differs): change
     * one, then paste it over the other.
     * --------------------------------------------------------------------- */
    function createTambourineVoice(setup) {
        setup = setup || {};
        const SR = 44100;                    // the rate the sounds are worked out at; the browser plays them at its own
        const LEVEL = typeof setup.level === 'number' ? setup.level : 1;
        const PACE = createTambourineVoice.PACE;
        const VARIANTS = 4;                  // no two hits in a row are the same clatter
        // What the jingles are made of. Few jingles leave gaps between their tones, and that sounds thin; so there
        // are many, both discs of a pair are heard (a hair out of tune), and bigger, lower discs fill in underneath.
        // pairs: how many; bounces: how often each clatters again; spread: seconds from the first to the last;
        // body: how much of the bigger discs; wash: the hiss that glues them together; ring: how long they sound.
        const JINGLES = Object.assign({ pairs: 24, bounces: 2, spread: 0.04, body: 0.8, wash: 0.15, ring: 1 }, setup.jingles);
        const DISC = [1, 1.73, 2.33, 3.91, 4.11, 6.3];   // the tones of a small loose disc, counted from its lowest
        const QUIET = 2e-4;                  // a tone softer than this is over

        let seed = 20261128;
        const rand = () => {                 // the same "random" numbers every time: the same tambourine every time
            seed = seed + 0x6D2B79F5 | 0;
            let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
            x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
            return ((x ^ x >>> 14) >>> 0) / 4294967296;
        };
        const data = seconds => new Float32Array(Math.ceil(seconds * SR));

        // a pure tone that dies away, added into d from `at` seconds in (worked out by a running sum, not a sine a sample)
        function tone(d, freq, amp, tau, at) {
            if (freq > SR * 0.46 || amp <= QUIET) return;
            const start = Math.floor(at * SR), w = 2 * Math.PI * freq / SR, ph = rand() * 6.2832;
            const k = Math.exp(-1 / (tau * SR)), c = 2 * k * Math.cos(w), kk = k * k, RISE = 13;
            const n = Math.min(d.length - start, Math.ceil(tau * SR * Math.log(amp / QUIET)));
            let s0 = Math.sin(ph), s1 = k * Math.sin(w + ph), s = 0;
            for (let i = 0; i < n; i++) {
                if (i === 0) s = s0;
                else if (i === 1) s = s1;
                else { s = c * s1 - kk * s0; s0 = s1; s1 = s; }
                d[start + i] += amp * (i < RISE ? i / RISE : 1) * s;
            }
        }
        // a burst of noise that dies away, ringing at f (q: how sharply)
        function noise(d, amp, tau, f, q) {
            const k = Math.exp(-1 / (tau * SR)), w = 2 * Math.PI * f / SR, r = Math.exp(-w / (2 * q));
            const c1 = 2 * r * Math.cos(w), c2 = r * r;
            let a = amp, y1 = 0, y2 = 0;
            for (let n = 0; n < d.length && (a > 2e-5 || Math.abs(y1) > 2e-5); n++) {
                const y = (rand() * 2 - 1) * a * (1 - r) + c1 * y1 - c2 * y2;
                a *= k; y2 = y1; y1 = y; d[n] += y;
            }
        }
        function level(d, peak) {
            let m = 0;
            for (let i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i]));
            if (m > 0) { const g = peak / m; for (let i = 0; i < d.length; i++) d[i] *= g; }
            return d;
        }
        const layer = (seconds, fill) => { const d = data(seconds); fill(d); return level(d, 1); };
        const mix = (d, part, gain) => { for (let i = 0; i < part.length && i < d.length; i++) d[i] += part[i] * gain; };
        // brought to its playing size, the last few milliseconds faded so it never clicks (a sound that goes round has no end)
        function finish(d, loops) {
            level(d, 0.9);
            const fade = loops ? 0 : Math.min(d.length, Math.floor(0.006 * SR));
            for (let i = 0; i < fade; i++) d[d.length - 1 - i] *= i / fade;
            return d;
        }
        // a pair of jingles touching: a spray of very high tones, each sung by both discs
        const clink = (d, at, amp, tones, long) => {
            for (let m = 0; m < tones; m++) {
                const f = 3000 * Math.pow(4.6, rand()), a = amp * (0.4 + 0.6 * rand()), tau = 0.012 + long * rand() * rand();
                tone(d, f, a, tau, at);
                tone(d, f * (1.004 + 0.014 * rand()), a * 0.8, tau * (0.7 + 0.3 * rand()), at + 0.0015 * rand());
            }
        };
        // a bigger disc under them, its lowest tone at f: the higher the tone, the softer and shorter
        const disc = (d, at, amp, f, long) => {
            if (amp > 0) DISC.forEach((up, m) => tone(d, f * up * (0.96 + 0.08 * rand()), amp * (0.5 + 0.5 * rand()) / (1 + 0.18 * m), (0.02 + long * (0.4 + 0.6 * rand())) / (1 + 0.35 * m), at));
        };
        const lowest = () => 1900 + 1500 * rand();

        // ----- the three sounds, as numbers -----
        function addJingles(d, pairs) {      // each clatters with the hit, then bounces, sooner and softer every time
            for (let j = 0; j < pairs; j++) {
                const f = lowest();
                let at = 0.002 + rand() * rand() * JINGLES.spread, amp = 0.5 + rand() * 0.5;
                for (let b = 0; b <= JINGLES.bounces; b++) {
                    clink(d, at, amp, b ? 3 : 6, (b ? 0.14 : 0.24) * JINGLES.ring);
                    disc(d, at, amp * JINGLES.body, f, (b ? 0.05 : 0.09) * JINGLES.ring);
                    at += (0.028 + rand() * 0.05) * Math.pow(0.8, b);
                    amp *= 0.5;
                }
            }
        }
        function finishJingles(d) {
            level(d, 1);
            mix(d, layer(0.25, c => noise(c, 1, 0.03, 8500, 0.7)), 0.3);
            mix(d, layer(0.5, c => noise(c, 1, 0.075, 5200, 0.6)), JINGLES.wash);
            return finish(d);
        }
        function makeThump() {               // the head: a low note that drops as it dies
            const d = data(0.35);
            let ph = 0;
            for (let i = 0; i < d.length; i++) {
                const x = i / SR;
                ph += 2 * Math.PI * (185 + 85 * Math.exp(-x / 0.025)) / SR;
                d[i] = Math.sin(ph) * Math.exp(-x / 0.045) * Math.min(1, x / 0.001);
            }
            mix(d, layer(0.1, c => noise(c, 1, 0.012, 420, 0.8)), 0.5);
            return finish(d);
        }
        // jingles that never settle: this goes round and round under a roll
        const ROUND = 1.2;                   // seconds, once round
        function addShimmer(long, grains) {
            for (let g = 0; g < grains; g++) {
                const at = rand() * ROUND, amp = 0.3 + 0.7 * rand();
                clink(long, at, amp, 3, 0.05);
                disc(long, at, amp * JINGLES.body * 0.8, lowest(), 0.03);
            }
        }
        function finishShimmer(long) {
            const d = data(ROUND);
            for (let i = 0; i < long.length; i++) d[i % d.length] += long[i];   // what runs past the end comes back in at the start
            return finish(d, true);
        }

        // They are made a piece at a time, so a slow laptop never stalls on them: prepare() makes them in the
        // background; a hit that comes before they are done makes the rest there and then.
        const raw = { jingles: [], thump: null, shimmer: null };
        const todo = [];
        for (let v = 0; v < VARIANTS; v++) {
            const d = data(0.9);
            for (let left = JINGLES.pairs; left > 0; left -= 6) todo.push(() => addJingles(d, Math.min(6, left)));
            todo.push(() => raw.jingles.push(finishJingles(d)));
        }
        todo.push(() => { raw.thump = makeThump(); });
        const long = data(ROUND + 0.3);
        for (let k = 0; k < 12; k++) todo.push(() => addShimmer(long, Math.round(1.5 * JINGLES.pairs)));
        todo.push(() => { raw.shimmer = finishShimmer(long); });
        let made = 0, preparing = false;
        function prepare() {
            if (preparing) return;
            preparing = true;
            (function next() { if (made < todo.length) { todo[made++](); setTimeout(next, 25); } })();
        }
        let sound = null;                    // the same three, as sounds the browser can play
        function ready(ctx) {
            if (sound) return sound;
            while (made < todo.length) todo[made++]();
            const buffer = d => {
                let b;
                try { b = new AudioBuffer({ length: d.length, sampleRate: SR, numberOfChannels: 1 }); }
                catch (e) { b = ctx.createBuffer(1, d.length, SR); }
                b.getChannelData(0).set(d);
                return b;
            };
            sound = { jingles: raw.jingles.map(buffer), thump: buffer(raw.thump), shimmer: buffer(raw.shimmer) };
            return sound;
        }

        // ----- playing them -----
        function fire(ctx, out, buf, t, gain, rate) {
            const src = ctx.createBufferSource(), g = ctx.createGain();
            src.buffer = buf;
            if (rate) src.playbackRate.value = rate;
            g.gain.value = gain;
            src.connect(g); g.connect(out);
            src.start(t);
            src.onended = () => g.disconnect();
        }
        let variant = 0;
        function hit(ctx, out, t, amp, jingle, jingleRate, thump, thumpRate) {
            const s = ready(ctx);
            variant = (variant + 1) % VARIANTS;
            fire(ctx, out, s.jingles[variant], t, amp * jingle * (0.94 + 0.12 * Math.random()), jingleRate);
            fire(ctx, out, s.thump, t, amp * thump, thumpRate);
        }
        // one turn of the wrist: the jingles surge and fall away over about `len` seconds
        function turn(ctx, out, t, len, amp) {
            const s = ready(ctx), src = ctx.createBufferSource(), g = ctx.createGain();
            len = Math.min(0.25, Math.max(0.04, len));
            src.buffer = s.shimmer; src.loop = true;
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(amp * 1.5, t + 0.014);
            g.gain.setTargetAtTime(0, t + 0.014, len * 0.55);
            src.connect(g); g.connect(out);
            src.start(t, Math.random() * s.shimmer.duration * 0.8);
            src.stop(t + 0.014 + len * 3.5);
            src.onended = () => g.disconnect();
            return src;
        }
        // What is booked ahead and can be stopped early (the music stopping): tremolos and shake rolls.
        const rolls = [];
        // a tremolo: a long note played as fast even notes, one turn of the wrist every `step` seconds for `len` seconds
        function tremolo(ctx, out, t, len, step, amp) {
            const s = ready(ctx), gate = ctx.createGain();
            step = Math.max(0.03, step);
            const n = Math.min(240, Math.max(1, Math.round(len / step)));
            gate.connect(out);
            fire(ctx, gate, s.jingles[variant = (variant + 1) % VARIANTS], t, amp * 0.42, 1.05);   // a long note still starts on time
            let last = null;
            for (let k = 0; k < n; k++) last = turn(ctx, gate, t + k * step, step, amp);
            const live = { stop(at) { gate.gain.setTargetAtTime(0, Math.max(at || 0, ctx.currentTime), 0.025); } };
            rolls.push(live);
            last.addEventListener('ended', () => { const i = rolls.indexOf(live); if (i >= 0) rolls.splice(i, 1); gate.disconnect(); });
            return live;
        }
        // a shake roll: the wrist goes back and forth eleven times a second, and the jingles surge with each turn.
        function roll(ctx, out, t, len, amp, lead) {
            const s = ready(ctx), src = ctx.createBufferSource(), shape = ctx.createGain(), gate = ctx.createGain();
            const n = Math.max(12, Math.round(len * 240)), curve = new Float32Array(n);
            for (let i = 0; i < n - 1; i++) {
                const x = i / (n - 1) * len;
                curve[i] = amp * 1.36 * Math.min(1, x / 0.012) * Math.min(1, (len - x) / 0.05) * (0.42 + 0.58 * Math.pow(Math.abs(Math.cos(Math.PI * 11 * x)), 1.3));
            }
            if (lead) fire(ctx, out, s.jingles[variant = (variant + 1) % VARIANTS], t, amp * 0.42, 1.05);   // a long note still starts on time
            src.buffer = s.shimmer; src.loop = true;
            shape.gain.value = 0;
            shape.gain.setValueCurveAtTime(curve, t, len);
            src.connect(shape); shape.connect(gate); gate.connect(out);
            src.start(t, Math.random() * s.shimmer.duration * 0.8);
            src.stop(t + len + 0.03);
            const live = {
                stop(at) {
                    at = Math.max(at || 0, ctx.currentTime);
                    gate.gain.setTargetAtTime(0, at, 0.025);
                    try { src.stop(Math.max(at, t) + 0.2); } catch (e) {}
                }
            };
            rolls.push(live);
            src.onended = () => { const i = rolls.indexOf(live); if (i >= 0) rolls.splice(i, 1); gate.disconnect(); };
            return live;
        }

        let lastAt = null, lastCtx = null, lastStroke = '';
        function play(ctx, out, t, opts) {
            opts = opts || {};
            t = Math.max(t, ctx.currentTime);
            const gap = opts.repeatInterval > 0 ? opts.repeatInterval / 1000 : 0;
            const since = (lastAt === null || lastCtx !== ctx) ? Infinity : Math.abs(t - lastAt);   // (another context keeps another clock)
            let stroke = opts.stroke || (opts.gestureType === 'shake' ? 'turn' : opts.gestureType === 'hit' ? 'strike' : '');
            if (!stroke) {
                const pace = (gap || since) * 1000;
                if (opts.is32nd || pace <= PACE.ROLL_MS) stroke = 'turn';
                else if (pace <= PACE.FAST_MS) stroke = (since > 0.25 || lastStroke === 'knee') ? 'fist' : 'knee';
                else stroke = pace <= PACE.TAP_MS ? 'tap' : 'strike';
            }
            if (stroke === 'tremolo') tremolo(ctx, out, t, opts.length > 0 ? opts.length : 0.5, opts.step > 0 ? opts.step : 0.0625, LEVEL);
            else if (stroke === 'shake') roll(ctx, out, t, opts.length > 0 ? opts.length : 0.5, LEVEL, true);
            else if (stroke === 'turn') turn(ctx, out, t, opts.length > 0 ? opts.length : gap || (since < 0.2 ? since : 0.09), LEVEL);
            else if (stroke === 'knee') hit(ctx, out, t, LEVEL, 0.7, 0.9, 0.55, 0.85);
            else if (stroke === 'fist') hit(ctx, out, t, LEVEL, 0.92, 1, 0.45, 1);
            else if (stroke === 'tap') hit(ctx, out, t, LEVEL, 0.78, 1.03, 0.2, 1.15);
            else { stroke = 'strike'; hit(ctx, out, t, LEVEL, 1, 1, 0.5, 1); }
            lastAt = t; lastCtx = ctx; lastStroke = stroke;
            return { frequency: 6300, volume: stroke === 'turn' ? 0.65 : 0.85, stroke: stroke };
        }

        return {
            play: play,
            prepare: prepare,
            // every tremolo and roll still sounding, or booked, stops now
            hush() { rolls.slice().forEach(r => r.stop(0)); }
        };
    }
    // a hit this many milliseconds from its neighbour, or closer, is played as: a turn of a shake roll; knee and fist; a tap
    createTambourineVoice.PACE = { ROLL_MS: 95, FAST_MS: 170, TAP_MS: 400 };
    /* <<< TAMBOURINE VOICE (shared block) */

    /* One tambourine for every kit: its sounds are made once. Its level sits
     * with the other voices' (see AI-INTEGRATION-GUIDE.md S 9). */
    var tambourine = createTambourineVoice({ level: 0.5 });
    /* Made in the background as soon as the page is up (it needs no audio yet), so
     * the first note of a song never waits for it, even on a slow laptop. */
    setTimeout(function () { tambourine.prepare(); }, 150);

    /* ------------------------------------------------------------------ *
     * The triangle's ring: "Silver shimmer", the user's pick of three
     * (2026-12-23), the same sound as the Virtual Drum Rack's. A bent steel
     * rod sings many tones that are not in tune with each other, each a
     * close pair, which is the shimmer. None stands out (a few strong ones
     * sound like a beep), and the higher, the shorter. Worked out once per
     * sample rate and shared by every kit.
     * [tone in Hz, strength, seconds to die away]
     * ------------------------------------------------------------------ */
    const TRIANGLE_TONES = [[1310, 0.22, 0.6], [1737, 0.42, 0.6], [2290, 0.55, 0.56], [2935, 0.48, 0.5], [3420, 0.34, 0.46],
        [4105, 0.36, 0.42], [4760, 0.28, 0.38], [5390, 0.3, 0.34], [6120, 0.3, 0.3], [6890, 0.3, 0.27], [7740, 0.28, 0.24],
        [8630, 0.26, 0.21], [9710, 0.22, 0.18], [10900, 0.17, 0.14], [12300, 0.1, 0.1]];
    const triangleBuffers = {};
    function getTriangleBuffer(ctx) {
        const rate = ctx.sampleRate;
        if (triangleBuffers[rate]) return triangleBuffers[rate];
        const n = Math.floor(2.4 * rate);
        const buffer = ctx.createBuffer(1, n, rate), d = buffer.getChannelData(0);
        let seed = 11;                                   // the same "random" numbers every time, so it always sounds the same
        const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        const addTone = (freq, amp, tau, phase) => {     // a dying sine, each sample from the two before it
            const w = 2 * Math.PI * freq / rate, r = Math.exp(-1 / (tau * rate)), c = 2 * r * Math.cos(w), q = r * r;
            let y1 = amp * Math.sin(phase - w) / r, y2 = amp * Math.sin(phase - 2 * w) / q;
            for (let i = 0; i < n; i++) { const y = c * y1 - q * y2; d[i] += y; y2 = y1; y1 = y; }
        };
        TRIANGLE_TONES.forEach(([freq, amp, tau]) => {
            addTone(freq, amp, tau, random() * 6.283);
            addTone(freq * (1 + 0.0016 * (0.5 + random())), amp * 0.7, tau * 0.85, random() * 6.283);
        });
        const attack = 0.005 * rate, tail = 0.15 * rate;
        for (let i = 0; i < n; i++) {
            d[i] *= 0.082 * (i < attack ? 0.5 - 0.5 * Math.cos(Math.PI * i / attack) : 1) * (n - i < tail ? (n - i) / tail : 1);
        }
        let low = 0, touch = 0;                          // the beater's touch: a very soft tick
        const k = Math.exp(-6.283 * 5000 / rate);
        for (let i = 0; i < 0.03 * rate; i++) {
            low = (random() * 2 - 1) * Math.exp(-i / (0.002 * rate)) * (1 - k) + low * k;
            touch = 0.95 * (low - touch);
            d[i] += 0.025 * touch;
        }
        return (triangleBuffers[rate] = buffer);
    }

    /* >>> RECORDED DRUMS (2026-12-28) ----------------------------------------
     * Real recordings, the ones the Virtual Drum Rack plays, from its own
     * files (credits beside them): virtual-drum-kit/drum-recordings.js has the
     * first fourteen, drum-recordings-more.js the ten that came after. One copy
     * for every app. The page names them on this script's tag, a comma between
     * (an app that never plays one of the ten leaves the second out):
     *     data-recordings="../virtual-drum-kit/drum-recordings.js?v=1228all, ../virtual-drum-kit/drum-recordings-more.js?v=1228gong"
     * They are fetched one after the other once the page is up, so no app waits
     * for them, and until they are in (or if they never come) the made-up voices
     * below stand in.
     *
     * AN OFFLINE RENDER MUST WAIT for it, or it is made with the stand-ins:
     *     await VirtualInstruments.ready();        // then createKit, play, startRendering
     *
     * The player (playRecorded, in createKit) is the Drum Rack's, from "THE
     * RECORDED DRUMS" in virtual-drum-kit/index.html, made for a kit whose
     * clock the app may set: change one, look at the other.
     * --------------------------------------------------------------------- */

    /* One drum has one skin: a new hit takes over from the one before it, this
     * quickly (seconds), so fast repeats never pile up. A crash keeps ringing
     * under the next one for a while. */
    const TAKES_OVER = { bass: 0.05, snare: 0.05, tom: 0.09, 'conga-high': 0.05, 'conga-low': 0.05, clap: 0.06, claves: 0.04,
        guiro: 0.012, cowbell: 0.06, hihat: 0.02, crash: 0.35, shaker: 0.025, tambourine: 0.06, triangle: 0.16,
        'wood-blocks': 0.05, castanets: 0.03, 'sleigh-bells': 0.12, 'wind-chimes': 0.3, vibraslap: 0.06, whistle: 0.012, gong: 0.5,
        tabla: 0.06, 'tabla right': 0.03, 'finger-snap': 0.05, ride: 0.5 };      // (a tabla is two drums, a hand on each: one rings on under the other)
    /* Which recording is which tone, for the instruments whose tones are sounds of their own rather than a full
     * and a light one. */
    const TONE_LAYERS = {
        gong: { '': 'loud', c: 'medium', q: 'soft' },
        tabla: { '': 'ghe', c: 'na', q: 'te', cq: 'tun' },
        'finger-snap': { '': 'full', c: 'second' }, ride: { '': 'full', c: 'second' },
        'wood-blocks': { '': 'full', q: 'light' }, 'wind-chimes': { '': 'full', q: 'light' }, whistle: { '': 'full', q: 'light' }
    };
    /* What plays instead of one of the ten newer instruments while its recordings are not in. */
    const STAND_INS = { 'wood-blocks': 'claves', castanets: 'claves', 'sleigh-bells': 'tambourine', 'wind-chimes': 'triangle',
        vibraslap: 'guiro', whistle: 'triangle', gong: 'crash', tabla: 'conga-low', 'finger-snap': 'claves', ride: 'hihat' };
    /* How loud each plays in this kit, 1 = as in the Drum Rack. The recordings were levelled against the Rack's old
     * voices, and this kit's were not all as loud as those (its congas were 4 dB softer). These bring each drum near
     * the voice it replaced here (measured 2026-12-28 three ways: plain, as the ear hears, as broadcasters measure),
     * so every app keeps its balance. The tom could take 2 dB more, but has no room left for it. */
    const LEVEL = { bass: 1.2, snare: 1.1, tom: 1.2, 'conga-high': 0.75, 'conga-low': 0.8, claves: 1.1, cowbell: 1.1 };

    const recorded = {};                 // drum -> layer -> takes { buffer, start, g, and a roll's ls and le: where it goes round }, once they are in
    let recordings = null;               // the promise of them: true, or false when there are none to be had
    let recordingsAt = '';               // where the page says they are

    /** Fetch the recordings from `url`, one address or several with a comma between (once; the script tag's
     *  data-recordings does it by itself). Each file's drums play as soon as that file is in. */
    function loadRecordings(url) {
        if (!recordings) {
            recordings = String(url).split(',').map(x => x.trim()).filter(Boolean).reduce((before, one) => before.then(any =>
                fetchRecordings(one).then(() => true, e => {
                    console.warn('These recorded drums did not load, stand-ins play: ' + one, e);
                    return any;
                })), Promise.resolve(false));
        }
        return recordings;
    }
    /** Resolves when the recordings are in (true), or when it is clear that they are not coming (false).
     *  Never rejects, and never keeps an app waiting for more than 20 seconds. */
    function ready() {
        if (!recordings && !recordingsAt) return Promise.resolve(false);
        return Promise.race([loadRecordings(recordingsAt), new Promise(done => setTimeout(() => done(false), 20000))]);
    }
    function fetchRecordings(url) {
        return new Promise((ok, no) => {
            const file = document.createElement('script');       // (a script loads from the website and from the Finder alike)
            file.src = url;
            file.onload = () => { file.remove(); ok(); };
            file.onerror = () => { file.remove(); no(new Error(url)); };
            document.head.appendChild(file);
        }).then(readRecordings);
    }
    /* An MP3 begins with a little silence of its own, not the same in every browser. The build wrote down when each
     * hit is in, so the difference is that silence. It is the same for every file: the middle one of them all is taken. */
    async function readRecordings() {
        const all = window.DRUM_RECORDINGS;
        const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (!all || !Offline) throw new Error('nothing to read');
        delete window.DRUM_RECORDINGS;                           // (the text of the MP3s is not needed any more)
        const reader = new Offline(1, 1, 44100), leads = [], read = {};
        for (const id of INSTRUMENT_IDS) {                       // a drum at a time, so the page never stalls on them
            await Promise.all(Object.entries(all[id] || {}).flatMap(([layer, takes]) => takes.map(async (z, k) => {
                const text = atob(z.d), bytes = new Uint8Array(text.length);
                for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
                const buffer = await new Promise((ok, no) => { const p = reader.decodeAudioData(bytes.buffer, ok, no); if (p && p.then) p.then(ok, no); });
                const a = buffer.getChannelData(0), b = buffer.getChannelData(buffer.numberOfChannels - 1);
                let peak = 0, i = 0;
                for (let j = 0; j < a.length; j++) peak = Math.max(peak, Math.abs(a[j] + b[j]));
                while (i < a.length && Math.abs(a[i] + b[i]) < peak * 0.1) i++;
                leads.push(i / buffer.sampleRate - z.t);
                ((read[id] = read[id] || {})[layer] = read[id][layer] || [])[k] = { buffer, g: z.g, start: 0, ls: z.ls, le: z.le };
            })));
        }
        leads.sort((x, y) => x - y);
        const start = Math.max(0, Math.min(0.12, leads[Math.floor(leads.length / 2)] || 0));
        Object.values(read).forEach(layers => Object.values(layers).forEach(takes => takes.forEach(z => { z.start = start; })));
        Object.assign(recorded, read);
    }
    if (typeof document !== 'undefined' && document.currentScript) {
        recordingsAt = document.currentScript.getAttribute('data-recordings') || '';
        const begin = () => setTimeout(() => loadRecordings(recordingsAt), 200);
        if (recordingsAt) { if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin); }
    }

    /* ------------------------------------------------------------------ *
     * Kit factory — one independent engine per call
     * ------------------------------------------------------------------ */

    function createKit(options) {
        options = options || {};

        var audioContext = options.audioContext || null;
        var analyser = null;
        var masterGainNode = null;
        var externalDestination = options.destination || null;
        var initialVolume = (typeof options.volume === 'number') ? options.volume : 1;
        var useSoftClip = options.softClip !== false;
        var softClipNode = null;

        /* Per-kit synthesis state. The crash and shaker voices are stateful:
         * the crash accumulates plate energy across rapid hits, and the shaker
         * alternates accented / unaccented strokes. */
        var noiseBuffer = null;
        var shakerStroke = 0;
        var crashPlateEnergy = 0;
        var lastCrashTime = 0;
        var triangleRings = [];                 // the triangle's latest hits, so the next one can hush them

        /* Master soft-clip safety stage.
         * Single voices are levelled to stay under full scale, but ten pads can
         * fire at once: an unprotected 10-pad stack peaks at ~5.1. The curve is
         * exactly linear below SOFT_CLIP_KNEE, so ordinary playing passes through
         * untouched, and folds smoothly towards SOFT_CLIP_CEILING above it, so
         * stacks compress instead of hard-clipping. The ceiling sits just under
         * full scale so that even an absurd pile-up stays below 1.0.
         *
         * A WaveShaper only ever maps its input range -1..+1 across the curve,
         * so a pre-gain of 1/SOFT_CLIP_RANGE scales the master bus into that
         * window and the curve is built over +-SOFT_CLIP_RANGE; without it
         * anything above 1.0 would be clamped to the end of the curve, i.e.
         * hard-clipped again. The length is odd on purpose: index (n-1)/2 is
         * exactly x = 0, so silence maps to exactly 0 and the stage adds no DC
         * (see AI-INTEGRATION-GUIDE.md S 9). */
        var SOFT_CLIP_KNEE = 0.7;
        var SOFT_CLIP_CEILING = 0.99;
        var SOFT_CLIP_RANGE = 6;

        function createSoftClipCurve() {
            var n = 2049;
            var curve = new Float32Array(n);
            var knee = SOFT_CLIP_KNEE;
            var fold = SOFT_CLIP_CEILING - knee;
            for (var i = 0; i < n; i++) {
                var x = ((i * 2) / (n - 1) - 1) * SOFT_CLIP_RANGE;
                var a = Math.abs(x);
                var y = (a <= knee) ? a : (knee + fold * Math.tanh((a - knee) / fold));
                curve[i] = (x < 0) ? -y : y;
            }
            return curve;
        }

        function ensureAudio() {
            if (!audioContext) {
                var Ctor = window.AudioContext || window.webkitAudioContext;
                if (!Ctor) return null;
                audioContext = new Ctor();
            }
            if (!analyser) {
                analyser = audioContext.createAnalyser();
                analyser.fftSize = options.fftSize || 64;
                masterGainNode = audioContext.createGain();
                masterGainNode.gain.setValueAtTime(initialVolume, audioContext.currentTime);
                analyser.connect(masterGainNode);
                var tail = masterGainNode;
                if (useSoftClip) {
                    var softClipPreGain = audioContext.createGain();
                    softClipPreGain.gain.setValueAtTime(1 / SOFT_CLIP_RANGE, audioContext.currentTime);
                    softClipNode = audioContext.createWaveShaper();
                    softClipNode.curve = createSoftClipCurve();
                    softClipNode.oversample = 'none';
                    masterGainNode.connect(softClipPreGain);
                    softClipPreGain.connect(softClipNode);
                    tail = softClipNode;
                }
                tail.connect(externalDestination || audioContext.destination);
                getNoiseBuffer();
                setTimeout(function () { getTriangleBuffer(audioContext); }, 60);
            }
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }
            return audioContext;
        }

        function getNoiseBuffer() {
            if (!noiseBuffer && audioContext) {
                var length = audioContext.sampleRate * 2;
                noiseBuffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
                var data = noiseBuffer.getChannelData(0);
                for (var i = 0; i < length; i++) {
                    data[i] = Math.random() * 2 - 1;
                }
            }
            return noiseBuffer;
        }

        function createNoiseSource() {
            var buffer = getNoiseBuffer();
            var source = audioContext.createBufferSource();
            source.buffer = buffer;
            var maxOffset = Math.max(0, buffer.duration - 0.4);
            var startOffset = Math.random() * maxOffset;
            return { source: source, startOffset: startOffset };
        }

        /* ============================================================== *
         * SYNTHESIS — copied verbatim from Virtual Drum Kit.
         * Every voice connects to `analyser`, which feeds the master gain.
         * Do not reformat: these envelopes were tuned by ear.
         * ============================================================== */

        const sounds = {
            'bass': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0;

                // Bass drum body
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(150, t);
                osc.frequency.exponentialRampToValueAtTime(48, t + 0.045);
                if (is32nd) {
                    gain.gain.setValueAtTime(0.001, t);
                    gain.gain.linearRampToValueAtTime(0.70, t + 0.01);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
                } else {
                    gain.gain.setValueAtTime(0.85, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
                }

                // Beater click transient for attack clarity (75% lower attack for 32nd notes)
                const click = audioContext.createOscillator();
                const clickGain = audioContext.createGain();
                click.type = 'sine';
                click.frequency.setValueAtTime(450, t);
                click.frequency.exponentialRampToValueAtTime(60, t + 0.015);
                clickGain.gain.setValueAtTime(0.35 * attackScale, t);
                clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.015);

                osc.connect(gain);
                gain.connect(analyser);
                click.connect(clickGain);
                clickGain.connect(analyser);

                osc.start(t);
                click.start(t);
                osc.stop(t + (is32nd ? 0.07 : 0.4));
                click.stop(t + 0.02);

                return { frequency: 60, volume: is32nd ? 0.75 : 1.0 };
            },
            'snare': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0;

                // 1. Drum body / shell tone
                const osc = audioContext.createOscillator();
                const oscGain = audioContext.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(220, t);
                osc.frequency.exponentialRampToValueAtTime(125, t + 0.04);
                if (is32nd) {
                    oscGain.gain.setValueAtTime(0.001, t);
                    oscGain.gain.linearRampToValueAtTime(0.45, t + 0.01);
                    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
                } else {
                    oscGain.gain.setValueAtTime(0.65, t);
                    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
                }

                // 2. Snare wire sizzle (highpass + bandpass filtered noise)
                const { source: noise, startOffset } = createNoiseSource();
                const hp = audioContext.createBiquadFilter();
                hp.type = 'highpass';
                hp.frequency.setValueAtTime(900, t);

                const bp = audioContext.createBiquadFilter();
                bp.type = 'bandpass';
                bp.frequency.setValueAtTime(3200, t);
                bp.Q.setValueAtTime(1.6, t);

                const noiseGain = audioContext.createGain();
                if (is32nd) {
                    noiseGain.gain.setValueAtTime(0.001, t);
                    noiseGain.gain.linearRampToValueAtTime(0.60, t + 0.01);
                    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
                } else {
                    noiseGain.gain.setValueAtTime(0.85, t);
                    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
                }

                // 3. Stick attack transient (75% lower attack for 32nd notes)
                const click = audioContext.createOscillator();
                const clickGain = audioContext.createGain();
                click.type = 'triangle';
                click.frequency.setValueAtTime(600, t);
                click.frequency.exponentialRampToValueAtTime(100, t + 0.01);
                clickGain.gain.setValueAtTime(0.3 * attackScale, t);
                clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.01);

                osc.connect(oscGain);
                oscGain.connect(analyser);

                noise.connect(hp);
                hp.connect(bp);
                bp.connect(noiseGain);
                noiseGain.connect(analyser);

                click.connect(clickGain);
                clickGain.connect(analyser);

                osc.start(t);
                noise.start(t, startOffset);
                click.start(t);

                osc.stop(t + (is32nd ? 0.07 : 0.2));
                noise.stop(t + (is32nd ? 0.07 : 0.25));
                click.stop(t + 0.015);

                return { frequency: 1800, volume: is32nd ? 0.75 : 0.9 };
            },
            'tom': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0;

                // Resonant tom shell
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(185, t);
                osc.frequency.exponentialRampToValueAtTime(85, t + 0.07);
                if (is32nd) {
                    gain.gain.setValueAtTime(0.001, t);
                    gain.gain.linearRampToValueAtTime(0.60, t + 0.01);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
                } else {
                    gain.gain.setValueAtTime(0.8, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
                }

                // Stick attack transient (75% lower attack for 32nd notes)
                const click = audioContext.createOscillator();
                const clickGain = audioContext.createGain();
                click.type = 'triangle';
                click.frequency.setValueAtTime(400, t);
                click.frequency.exponentialRampToValueAtTime(80, t + 0.012);
                clickGain.gain.setValueAtTime(0.25 * attackScale, t);
                clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.012);

                osc.connect(gain);
                gain.connect(analyser);
                click.connect(clickGain);
                clickGain.connect(analyser);

                osc.start(t);
                click.start(t);
                osc.stop(t + (is32nd ? 0.07 : 0.35));
                click.stop(t + 0.015);

                return { frequency: 130, volume: is32nd ? 0.75 : 0.9 };
            },
            'conga-high': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0;

                // 1. Dual-mode membrane resonance
                // Fundamental mode: rapid downward pitch bend on skin impact (450Hz -> 315Hz)
                const osc1 = audioContext.createOscillator();
                const gain1 = audioContext.createGain();
                osc1.type = 'sine';
                osc1.frequency.setValueAtTime(450, t);
                osc1.frequency.exponentialRampToValueAtTime(315, t + 0.025);
                if (is32nd) {
                    gain1.gain.setValueAtTime(0.001, t);
                    gain1.gain.linearRampToValueAtTime(0.65, t + 0.01);
                    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
                } else {
                    gain1.gain.setValueAtTime(0.85, t);
                    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
                }

                // Overtone mode (ring of the tight head ~515Hz)
                const osc2 = audioContext.createOscillator();
                const gain2 = audioContext.createGain();
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(680, t);
                osc2.frequency.exponentialRampToValueAtTime(515, t + 0.02);
                if (is32nd) {
                    gain2.gain.setValueAtTime(0.001, t);
                    gain2.gain.linearRampToValueAtTime(0.25, t + 0.01);
                    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
                } else {
                    gain2.gain.setValueAtTime(0.35, t);
                    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
                }

                // 2. Palm/finger slap attack transient (75% lower attack for 32nd notes)
                const { source: noise, startOffset } = createNoiseSource();
                const slapFilter = audioContext.createBiquadFilter();
                slapFilter.type = 'bandpass';
                slapFilter.frequency.setValueAtTime(3400, t);
                slapFilter.Q.setValueAtTime(2.2, t);

                const slapGain = audioContext.createGain();
                slapGain.gain.setValueAtTime(0.5 * attackScale, t);
                slapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.016);

                // 3. Wooden impact pop transient (75% lower attack for 32nd notes)
                const click = audioContext.createOscillator();
                const clickGain = audioContext.createGain();
                click.type = 'sine';
                click.frequency.setValueAtTime(950, t);
                click.frequency.exponentialRampToValueAtTime(120, t + 0.01);
                clickGain.gain.setValueAtTime(0.35 * attackScale, t);
                clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.01);

                // Output trim: the four layers above summed to a peak of 1.38 (max 1.48),
                // i.e. hard clipping on every hit. One bus gain scales the whole voice
                // back under full scale and leaves the balance between layers untouched.
                const out = audioContext.createGain();
                out.gain.setValueAtTime(0.58, t);
                out.connect(analyser);

                // Connect to analyser & output
                osc1.connect(gain1);
                osc2.connect(gain2);
                noise.connect(slapFilter);
                slapFilter.connect(slapGain);
                click.connect(clickGain);

                gain1.connect(out);
                gain2.connect(out);
                slapGain.connect(out);
                clickGain.connect(out);

                osc1.start(t);
                osc2.start(t);
                noise.start(t, startOffset);
                click.start(t);

                osc1.stop(t + (is32nd ? 0.07 : 0.3));
                osc2.stop(t + (is32nd ? 0.065 : 0.16));
                noise.stop(t + 0.02);
                click.stop(t + 0.012);

                return { frequency: 315, volume: is32nd ? 0.75 : 0.85 };
            },
            'conga-low': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0;

                // 1. Deep barrel membrane resonance
                // Fundamental pitch bend on strike (310Hz -> 205Hz)
                const osc1 = audioContext.createOscillator();
                const gain1 = audioContext.createGain();
                osc1.type = 'sine';
                osc1.frequency.setValueAtTime(310, t);
                osc1.frequency.exponentialRampToValueAtTime(205, t + 0.03);
                if (is32nd) {
                    gain1.gain.setValueAtTime(0.001, t);
                    gain1.gain.linearRampToValueAtTime(0.70, t + 0.01);
                    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
                } else {
                    gain1.gain.setValueAtTime(0.9, t);
                    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
                }

                // Overtone shell cavity resonance (~330Hz)
                const osc2 = audioContext.createOscillator();
                const gain2 = audioContext.createGain();
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(460, t);
                osc2.frequency.exponentialRampToValueAtTime(330, t + 0.025);
                if (is32nd) {
                    gain2.gain.setValueAtTime(0.001, t);
                    gain2.gain.linearRampToValueAtTime(0.28, t + 0.01);
                    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
                } else {
                    gain2.gain.setValueAtTime(0.38, t);
                    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.20);
                }

                // 2. Palm slap attack transient (75% lower attack for 32nd notes)
                const { source: noise, startOffset } = createNoiseSource();
                const slapFilter = audioContext.createBiquadFilter();
                slapFilter.type = 'bandpass';
                slapFilter.frequency.setValueAtTime(2400, t);
                slapFilter.Q.setValueAtTime(1.8, t);

                const slapGain = audioContext.createGain();
                slapGain.gain.setValueAtTime(0.45 * attackScale, t);
                slapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.018);

                // 3. Wooden impact thud transient (75% lower attack for 32nd notes)
                const click = audioContext.createOscillator();
                const clickGain = audioContext.createGain();
                click.type = 'sine';
                click.frequency.setValueAtTime(650, t);
                click.frequency.exponentialRampToValueAtTime(90, t + 0.014);
                clickGain.gain.setValueAtTime(0.35 * attackScale, t);
                clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.014);

                // Output trim: the four layers above summed to a peak of 1.44 (max 1.48),
                // i.e. hard clipping on every hit. One bus gain scales the whole voice
                // back under full scale and leaves the balance between layers untouched.
                const out = audioContext.createGain();
                out.gain.setValueAtTime(0.58, t);
                out.connect(analyser);

                // Connect to analyser & output
                osc1.connect(gain1);
                osc2.connect(gain2);
                noise.connect(slapFilter);
                slapFilter.connect(slapGain);
                click.connect(clickGain);

                gain1.connect(out);
                gain2.connect(out);
                slapGain.connect(out);
                clickGain.connect(out);

                osc1.start(t);
                osc2.start(t);
                noise.start(t, startOffset);
                click.start(t);

                osc1.stop(t + (is32nd ? 0.07 : 0.4));
                osc2.stop(t + (is32nd ? 0.065 : 0.22));
                noise.stop(t + 0.025);
                click.stop(t + 0.016);

                return { frequency: 205, volume: is32nd ? 0.75 : 0.9 };
            },
            'clap': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.10 : 1.0; // 90% attack reduction for 32nd repeating sound

                const { source: noise, startOffset } = createNoiseSource();

                // Dual filtering for warm body + snappy slap
                const hp = audioContext.createBiquadFilter();
                hp.type = 'highpass';
                hp.frequency.setValueAtTime(600, t);

                const bp = audioContext.createBiquadFilter();
                bp.type = 'bandpass';
                bp.frequency.setValueAtTime(1150, t);
                bp.Q.setValueAtTime(1.8, t);

                const envelope = audioContext.createGain();
                if (is32nd) {
                    // Smooth stream of sound: eliminate individual pre-slap bursts,
                    // ramp in gently to 90% reduced attack level (0.095), decaying across repeat step
                    envelope.gain.setValueAtTime(0.001, t);
                    envelope.gain.linearRampToValueAtTime(0.95 * attackScale, t + 0.015);
                    envelope.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
                } else {
                    // 3 rapid micro-bursts (pre-slaps of fingers/palms) followed by main strike and diffuse tail
                    // Burst 1 (0 to 11ms)
                    envelope.gain.setValueAtTime(0.75, t);
                    envelope.gain.exponentialRampToValueAtTime(0.01, t + 0.011);

                    // Burst 2 (12 to 23ms)
                    envelope.gain.setValueAtTime(0.8, t + 0.012);
                    envelope.gain.exponentialRampToValueAtTime(0.01, t + 0.023);

                    // Burst 3 (24 to 35ms)
                    envelope.gain.setValueAtTime(0.85, t + 0.024);
                    envelope.gain.exponentialRampToValueAtTime(0.01, t + 0.035);

                    // Main strike & diffuse room tail (36ms to 280ms)
                    envelope.gain.setValueAtTime(0.95, t + 0.036);
                    envelope.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
                }

                noise.connect(hp);
                hp.connect(bp);
                bp.connect(envelope);
                envelope.connect(analyser);

                noise.start(t, startOffset);
                noise.stop(t + (is32nd ? 0.07 : 0.3));

                return { frequency: 1150, volume: is32nd ? 0.35 : 0.85 };
            },
            'claves': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0; // 75% lower attack for 32nd notes

                // Primary wood resonance (fundamental mode ~2500Hz)
                const osc1 = audioContext.createOscillator();
                const gain1 = audioContext.createGain();
                osc1.type = 'sine';
                osc1.frequency.setValueAtTime(2500, t);
                if (is32nd) {
                    gain1.gain.setValueAtTime(0.001, t);
                    gain1.gain.linearRampToValueAtTime(0.35, t + 0.008);
                    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
                } else {
                    gain1.gain.setValueAtTime(0.7, t);
                    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
                }

                // Secondary inharmonic overtone mode of hardwood (~3350Hz)
                const osc2 = audioContext.createOscillator();
                const gain2 = audioContext.createGain();
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(3350, t);
                if (is32nd) {
                    gain2.gain.setValueAtTime(0.001, t);
                    gain2.gain.linearRampToValueAtTime(0.15, t + 0.006);
                    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
                } else {
                    gain2.gain.setValueAtTime(0.3, t);
                    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.025);
                }

                // Wood impact click transient (reduced by 75% for 32nd notes)
                const { source: noise, startOffset } = createNoiseSource();
                const clickFilter = audioContext.createBiquadFilter();
                clickFilter.type = 'bandpass';
                clickFilter.frequency.setValueAtTime(2900, t);
                clickFilter.Q.setValueAtTime(2.5, t);
                const clickGain = audioContext.createGain();
                clickGain.gain.setValueAtTime(0.35 * attackScale, t);
                clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.005);

                osc1.connect(gain1);
                osc2.connect(gain2);
                noise.connect(clickFilter);
                clickFilter.connect(clickGain);

                gain1.connect(analyser);
                gain2.connect(analyser);
                clickGain.connect(analyser);

                osc1.start(t);
                osc2.start(t);
                noise.start(t, startOffset);

                osc1.stop(t + (is32nd ? 0.065 : 0.05));
                osc2.stop(t + (is32nd ? 0.045 : 0.03));
                noise.stop(t + 0.01);

                return { frequency: 2500, volume: is32nd ? 0.65 : 0.8 };
            },
            'guiro': function(opts = {}) {
                if (!audioContext) return null;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0; // 75% lower attack for 32nd notes
                const strokeType = opts.strokeType || 'short';
                const accentFirst = is32nd ? false : (opts.accentFirst || false);

                const sr = audioContext.sampleRate || 44100;
                let duration = 0.22;
                let startRate = 60;
                let endRate = 150;
                let baseGain = 0.85;

                if (is32nd) {
                    duration = 0.06;
                    startRate = 180;
                    endRate = 260;
                    baseGain = 0.70;
                } else if (strokeType === 'long') {
                    duration = 0.46;
                    startRate = 48;
                    endRate = 142;
                    baseGain = 0.90;
                } else if (strokeType === 'flick') {
                    duration = 0.11;
                    startRate = 160;
                    endRate = 240;
                    baseGain = 0.80;
                } else if (strokeType === 'part2') {
                    duration = 0.25;
                    startRate = 100;
                    endRate = 152;
                    baseGain = 0.92;
                }

                const totalSamples = Math.floor(sr * (duration + 0.04));
                const numStrokeSamples = Math.floor(sr * duration);
                const rawImpulses = new Float32Array(totalSamples);

                let phase = 0;
                let clickTimes = [];
                let prevClick = 0;

                for (let s = 0; s < numStrokeSamples; s++) {
                    const normT = s / numStrokeSamples;
                    const currentRate = startRate + (endRate - startRate) * Math.pow(normT, 1.4);
                    phase += currentRate / sr;

                    if (phase >= 1.0) {
                        phase -= 1.0;
                        const jitter = (Math.random() * 0.12 - 0.06) * (1 / currentRate);
                        const clickT = Math.max(prevClick + 0.003, (s / sr) + jitter);
                        prevClick = clickT;
                        clickTimes.push({ time: clickT, normPos: normT, rate: currentRate });
                    }
                }

                // Micro-click generation (Dirac impulse + decaying wooden grain + friction grit)
                for (let i = 0; i < clickTimes.length; i++) {
                    const { time, normPos } = clickTimes[i];
                    const startS = Math.floor(time * sr);
                    if (startS >= totalSamples) continue;

                    const isFirst = (i === 0);
                    let clickAmp = 0.35 + 0.65 * Math.pow(normPos, 1.5);
                    if (isFirst && accentFirst) {
                        clickAmp = 1.18;
                    } else if (isFirst) {
                        clickAmp = is32nd ? (0.70 * attackScale) : 0.70;
                    }
                    if (is32nd) {
                        clickAmp *= attackScale; // Soften clicks by 75% for continuous streaming roll
                    }

                    const grainSamples = Math.floor(0.0045 * sr);
                    for (let gs = 0; gs < grainSamples && (startS + gs) < totalSamples; gs++) {
                        const decay = Math.exp(-gs / (sr * 0.0011));
                        const spike = (gs === 0) ? 1.0 : (gs === 1 ? -0.65 : (gs === 2 ? 0.3 : 0));
                        const grit = (Math.random() * 2 - 1) * 0.35;
                        rawImpulses[startS + gs] += (spike + grit) * decay * clickAmp;
                    }
                }

                function createBP(freq, q) {
                    const w0 = 2 * Math.PI * freq / sr;
                    const alpha = Math.sin(w0) / (2 * q);
                    const b0 = alpha, b1 = 0, b2 = -alpha;
                    const a0 = 1 + alpha, a1 = -2 * Math.cos(w0), a2 = 1 - alpha;
                    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
                    return function(x) {
                        const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
                        x2 = x1; x1 = x;
                        y2 = y1; y1 = y;
                        return y;
                    };
                }

                // Coupled Bandpass Resonator Bank (Cavity 620Hz/850Hz, Shell 2400Hz, Bite 5800Hz)
                const bpCavity1 = createBP(620, 5.5);
                const bpCavity2 = createBP(850, 4.5);
                const bpShell = createBP(2400, 3.8);
                const bpBite = createBP(5800, 2.2);

                const buffer = audioContext.createBuffer(1, totalSamples, sr);
                const outData = buffer.getChannelData(0);
                let maxAmp = 0;

                for (let s = 0; s < totalSamples; s++) {
                    const x = rawImpulses[s];
                    const normT = Math.min(1.0, s / numStrokeSamples);

                    const shellGain = 0.28 + 0.20 * Math.pow(normT, 1.3);
                    const cavityGain1 = 0.40;
                    const cavityGain2 = 0.25;
                    const biteGain = 0.12 + 0.08 * normT;

                    const yCav1 = bpCavity1(x);
                    const yCav2 = bpCavity2(x);
                    const yShell = bpShell(x);
                    const yBite = bpBite(x);

                    let y = (yCav1 * cavityGain1) + (yCav2 * cavityGain2) + (yShell * shellGain) + (yBite * biteGain);

                    if (s >= numStrokeSamples) {
                        const pullOff = Math.exp(-(s - numStrokeSamples) / (sr * 0.007));
                        y *= pullOff;
                    }

                    outData[s] = y;
                    if (Math.abs(y) > maxAmp) maxAmp = Math.abs(y);
                }

                const targetPeak = baseGain;
                const gainFactor = maxAmp > 0 ? (targetPeak / maxAmp) : 1.0;
                for (let s = 0; s < totalSamples; s++) {
                    outData[s] = Math.max(-1, Math.min(1, outData[s] * gainFactor));
                }

                const source = audioContext.createBufferSource();
                source.buffer = buffer;
                source.connect(analyser);
                source.start(t);

                return { frequency: 1200, volume: 0.85 };
            },
            'cowbell': function(opts = {}) {
                if (!audioContext) return null;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0; // 75% lower attack for 32nd notes

                // Strike Position: 0.0 (Mouth, open edge) to 1.0 (Shoulder / Ridge, near closed end)
                // Default: 0.2 (balanced, natural salsa/rock bell)
                const strikePosition = (typeof opts.strikePosition === 'number') 
                    ? Math.max(0, Math.min(1, opts.strikePosition)) 
                    : 0.20;

                // Mode Amplitudes & Decay crossfade based on strike position:
                // Mouth: f1 (580Hz) strongly dominates, longer decay (~320-380ms)
                // Shoulder: f2 (910Hz) dominates, sharp wooden click, dry choked decay (~120-160ms)
                const f1Amp = (1.0 - (strikePosition * 0.65)) * 0.45;
                const f2Amp = (0.35 + (strikePosition * 0.65)) * 0.45;
                const baseDecay = (0.36 - (strikePosition * 0.18));
                const mode1Decay = is32nd ? 0.06 : baseDecay;
                const mode2Decay = is32nd ? 0.055 : (baseDecay * 0.85);

                // Pitch Modulation Envelope (Micro-Drop: +20 cents drop over 20ms)
                const pitchDropRatio = 1.0116;

                // Master bell bus with asymmetric soft-clipper / diode shaper for metallic shell grit
                const bellBus = audioContext.createGain();
                bellBus.gain.setValueAtTime(is32nd ? 0.65 : 0.85, t);

                // Asymmetric soft saturation curve
                // Odd length: index 128 is exactly x = 0, so silence maps to 0. With an
                // even 256 the centre fell between curve[127] and curve[128] and silence
                // interpolated to -0.0123 of constant DC, for ever, on every hit.
                const shaper = audioContext.createWaveShaper();
                const nCurve = 257;
                const curve = new Float32Array(nCurve);
                const k = 2.2;
                for (let i = 0; i < nCurve; ++i) {
                    const x = (i * 2) / (nCurve - 1) - 1;
                    curve[i] = (1 + k) * x / (1 + k * Math.abs(x));
                }
                shaper.curve = curve;
                shaper.oversample = '2x';

                // High-shelf damping filter: rapidly attenuates high frequencies after 30-35ms
                const highShelf = audioContext.createBiquadFilter();
                highShelf.type = 'highshelf';
                highShelf.frequency.setValueAtTime(3200, t);
                highShelf.gain.setValueAtTime(0, t);
                highShelf.gain.linearRampToValueAtTime(-12, t + 0.035);

                bellBus.connect(shaper);
                shaper.connect(highShelf);
                highShelf.connect(analyser);

                // 1. Wood Attack Impulse
                // Low-mid knock (~450Hz, Q: 2, decay: 12ms)
                const { source: knockNoise, startOffset: knockOffset } = createNoiseSource();
                const knockFilter = audioContext.createBiquadFilter();
                knockFilter.type = 'bandpass';
                knockFilter.frequency.setValueAtTime(450, t);
                knockFilter.Q.setValueAtTime(2.0, t);

                const knockGain = audioContext.createGain();
                const knockPeak = (0.42 * attackScale);
                knockGain.gain.setValueAtTime(knockPeak, t);
                knockGain.gain.exponentialRampToValueAtTime(0.001, t + 0.012);

                knockNoise.connect(knockFilter);
                knockFilter.connect(knockGain);
                knockGain.connect(bellBus);
                knockNoise.start(t, knockOffset);
                knockNoise.stop(t + 0.015);

                // Stick click transient (Highpass ~3.5kHz, decay: 8ms)
                const { source: clickNoise, startOffset: clickOffset } = createNoiseSource();
                const clickFilter = audioContext.createBiquadFilter();
                clickFilter.type = 'highpass';
                clickFilter.frequency.setValueAtTime(3500, t);

                const clickGain = audioContext.createGain();
                const clickPeak = ((0.30 + (strikePosition * 0.15)) * attackScale);
                clickGain.gain.setValueAtTime(clickPeak, t);
                clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.008);

                clickNoise.connect(clickFilter);
                clickFilter.connect(clickGain);
                clickGain.connect(bellBus);
                clickNoise.start(t, clickOffset);
                clickNoise.stop(t + 0.012);

                // 2. Primary Dual-Mode Plate Resonators
                // Resonator 1: 580 Hz (Bandpass Q: 40)
                const osc1 = audioContext.createOscillator();
                osc1.type = 'square';
                osc1.frequency.setValueAtTime(580 * pitchDropRatio, t);
                osc1.frequency.exponentialRampToValueAtTime(580, t + 0.020);

                const bp1 = audioContext.createBiquadFilter();
                bp1.type = 'bandpass';
                bp1.frequency.setValueAtTime(580, t);
                bp1.Q.setValueAtTime(40, t);

                const gain1 = audioContext.createGain();
                if (is32nd) {
                    gain1.gain.setValueAtTime(0.001, t);
                    gain1.gain.linearRampToValueAtTime(f1Amp * 0.7, t + 0.008);
                    gain1.gain.exponentialRampToValueAtTime(0.001, t + mode1Decay);
                } else {
                    gain1.gain.setValueAtTime(f1Amp, t);
                    gain1.gain.exponentialRampToValueAtTime(0.001, t + mode1Decay);
                }

                osc1.connect(bp1);
                bp1.connect(gain1);
                gain1.connect(bellBus);
                osc1.start(t);
                osc1.stop(t + mode1Decay + 0.02);

                // Resonator 2: 910 Hz (Bandpass Q: 35)
                const osc2 = audioContext.createOscillator();
                osc2.type = 'square';
                osc2.frequency.setValueAtTime(910 * pitchDropRatio, t);
                osc2.frequency.exponentialRampToValueAtTime(910, t + 0.020);

                const bp2 = audioContext.createBiquadFilter();
                bp2.type = 'bandpass';
                bp2.frequency.setValueAtTime(910, t);
                bp2.Q.setValueAtTime(35, t);

                const gain2 = audioContext.createGain();
                if (is32nd) {
                    gain2.gain.setValueAtTime(0.001, t);
                    gain2.gain.linearRampToValueAtTime(f2Amp * 0.7, t + 0.008);
                    gain2.gain.exponentialRampToValueAtTime(0.001, t + mode2Decay);
                } else {
                    gain2.gain.setValueAtTime(f2Amp, t);
                    gain2.gain.exponentialRampToValueAtTime(0.001, t + mode2Decay);
                }

                osc2.connect(bp2);
                bp2.connect(gain2);
                gain2.connect(bellBus);
                osc2.start(t);
                osc2.stop(t + mode2Decay + 0.02);

                // Upper Inharmonic Sheen Mode (2600 Hz, Q: 15, Decay: ~60ms)
                const osc3 = audioContext.createOscillator();
                osc3.type = 'triangle';
                osc3.frequency.setValueAtTime(2600, t);

                const bp3 = audioContext.createBiquadFilter();
                bp3.type = 'bandpass';
                bp3.frequency.setValueAtTime(2600, t);
                bp3.Q.setValueAtTime(15, t);

                const gain3 = audioContext.createGain();
                const mode3Decay = is32nd ? 0.04 : 0.06;
                gain3.gain.setValueAtTime(0.18 * attackScale, t);
                gain3.gain.exponentialRampToValueAtTime(0.001, t + mode3Decay);

                osc3.connect(bp3);
                bp3.connect(gain3);
                gain3.connect(bellBus);
                osc3.start(t);
                osc3.stop(t + mode3Decay + 0.01);

                return { frequency: 580, volume: is32nd ? 0.70 : 0.85 };
            },
            'hihat': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.10 : 1.0; // 90% attack reduction for cymbal at 32nd repeating sound

                const { source: noise, startOffset } = createNoiseSource();
                const hp = audioContext.createBiquadFilter();
                hp.type = 'highpass';
                hp.frequency.setValueAtTime(7500, t);

                const bp = audioContext.createBiquadFilter();
                bp.type = 'bandpass';
                bp.frequency.setValueAtTime(10000, t);
                bp.Q.setValueAtTime(1.5, t);

                const gain = audioContext.createGain();
                if (is32nd) {
                    // Soften attack transient by 90%: gentle 15ms ramp-in to 0.065 to create silky sizzle wash/stream
                    gain.gain.setValueAtTime(0.001, t);
                    gain.gain.linearRampToValueAtTime(0.65 * attackScale, t + 0.015);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
                } else {
                    gain.gain.setValueAtTime(0.65, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
                }

                noise.connect(hp);
                hp.connect(bp);
                bp.connect(gain);
                gain.connect(analyser);

                noise.start(t, startOffset);
                noise.stop(t + (is32nd ? 0.065 : 0.06));

                return { frequency: 8500, volume: is32nd ? 0.35 : 0.65 };
            },
            'crash': function() {
                if (!audioContext) return null;
                const opts = arguments[0] || {};
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));

                // 1. Global Plate Energy Accumulator (Leaky Integrator)
                const dt = lastCrashTime > 0 ? (t - lastCrashTime) : 10;
                // Energy leaks exponentially with ~1.2s half-life
                crashPlateEnergy = crashPlateEnergy * Math.exp(-dt / 1.2);
                const existingEnergy = crashPlateEnergy;
                // Add new strike energy (saturating at 1.0)
                crashPlateEnergy = Math.min(1.0, crashPlateEnergy + 0.55);
                lastCrashTime = t;

                // Attack reduction based on repetition pace (dt or is32nd)
                // - 32nd note pace (~62.5ms) or is32nd: reduce attack by 90% (scale = 0.10) -> textured wave/stream
                // - 16th note pace (~125ms): reduce attack by 80% (scale = 0.20) -> soft pulse to larger reverberance
                // - 8th note pace (~250ms): reduce attack by 50% (scale = 0.50)
                // - Quarter note pace (~500ms) or isolated strike: full attack (scale = 1.00)
                let attackScale = 1.0;
                if (is32nd || dt <= 0.075) {
                    attackScale = 0.10; // 90% reduction for 32nd notes
                } else if (dt <= 0.135) {
                    attackScale = 0.20; // 80% reduction for 16th notes
                } else if (dt <= 0.26) {
                    // Smoothly transition between 16th note (0.20) and 8th note (0.50)
                    const r = (dt - 0.125) / (0.25 - 0.125);
                    attackScale = 0.20 + Math.max(0, Math.min(1, r)) * 0.30;
                } else if (dt < 0.48) {
                    // Smoothly transition between 8th note (0.50) and quarter note (1.00)
                    const r = (dt - 0.25) / (0.50 - 0.25);
                    attackScale = 0.50 + Math.max(0, Math.min(1, r)) * 0.50;
                } else {
                    attackScale = 1.0; // Quarter note or isolated hit
                }

                const clackGain = 0.40 * attackScale;
                const bloomDuration = is32nd ? 0.012 : (0.032 * Math.max(0.32, 1.0 - 0.65 * existingEnergy)); // 32ms quiescent -> 10ms rolling
                const turbulenceGain = 0.60 * (1.0 + 0.35 * existingEnergy);

                const duration = 3.2;

                // Master Crash Bus with Soft-Clipper
                const crashBus = audioContext.createGain();
                crashBus.gain.setValueAtTime(0.85, t);

                // Nonlinear Wave-Shaper / Soft-Clipper to prevent linear summing and simulate plate saturation
                // Odd length, so the centre of the curve is exactly x = 0 and silence maps
                // to 0 rather than to an interpolated constant (the cowbell's DC bug).
                const waveShaper = audioContext.createWaveShaper();
                const nCurve = 257;
                const curve = new Float32Array(nCurve);
                for (let i = 0; i < nCurve; i++) {
                    const x = (i / (nCurve - 1)) * 2 - 1;
                    curve[i] = x - 0.16 * Math.pow(x, 3); // Cubic soft saturation
                }
                waveShaper.curve = curve;
                waveShaper.oversample = '2x';

                // Air Damping EQ: Highs decay faster than lows
                const airDamping = audioContext.createBiquadFilter();
                airDamping.type = 'highshelf';
                airDamping.frequency.setValueAtTime(4500, t);
                airDamping.gain.setValueAtTime(0, t);
                airDamping.gain.linearRampToValueAtTime(0, t + 0.1);
                airDamping.gain.exponentialRampToValueAtTime(-18, t + duration);

                crashBus.connect(waveShaper);
                waveShaper.connect(airDamping);
                airDamping.connect(analyser);

                // 2. Impact Clack (0-8ms, wood-on-bronze strike shockwave)
                const { source: clackNoise, startOffset: clackOffset } = createNoiseSource();
                const hpClack = audioContext.createBiquadFilter();
                hpClack.type = 'highpass';
                hpClack.frequency.setValueAtTime(7500, t);
                hpClack.Q.setValueAtTime(1.2, t);

                const gainClack = audioContext.createGain();
                gainClack.gain.setValueAtTime(clackGain, t);
                gainClack.gain.exponentialRampToValueAtTime(0.001, t + 0.009);

                clackNoise.connect(hpClack);
                hpClack.connect(gainClack);
                gainClack.connect(crashBus);

                clackNoise.start(t, clackOffset);
                clackNoise.stop(t + 0.012);

                // 3. Low/Mid Body ("Dish & Bell") - Inharmonic Bessel modes (380Hz to 1250Hz)
                // Subdued bronze plate undertones that outlast the highs without ringing like loud bells
                const bodyModes = [
                    { freq: 415, decay: 2.2, amp: 0.16 },
                    { freq: 580, decay: 2.0, amp: 0.19 },
                    { freq: 760, decay: 1.8, amp: 0.18 },
                    { freq: 990, decay: 1.6, amp: 0.15 },
                    { freq: 1240, decay: 1.3, amp: 0.12 }
                ];

                // Fast flexural plate wobble/flutter (14.0 Hz rapid shimmer, tension fluctuation +-8 Hz)
                const wobbleOsc = audioContext.createOscillator();
                wobbleOsc.frequency.setValueAtTime(14.0, t);
                const wobbleGain = audioContext.createGain();
                wobbleGain.gain.setValueAtTime(8, t); // +-8 Hz rapid flutter
                wobbleOsc.connect(wobbleGain);
                wobbleOsc.start(t);
                wobbleOsc.stop(t + duration);

                bodyModes.forEach(m => {
                    const osc = audioContext.createOscillator();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(m.freq, t);
                    wobbleGain.connect(osc.frequency);

                    const gain = audioContext.createGain();
                    gain.gain.setValueAtTime(0.001, t);
                    // Bell modes balanced halfway (0.031) for clear plate warmth without loud ringing
                    gain.gain.linearRampToValueAtTime(m.amp * 0.031, t + 0.006);
                    gain.gain.exponentialRampToValueAtTime(0.0005, t + m.decay);

                    osc.connect(gain);
                    gain.connect(crashBus);

                    osc.start(t);
                    osc.stop(t + m.decay + 0.05);
                });

                // 4. Dense Mid-High Resonance ("The Wash") (2.0kHz to 5.5kHz)
                const washModes = [
                    { freq: 2150, decay: 2.2, amp: 0.17 },
                    { freq: 2780, decay: 2.0, amp: 0.18 },
                    { freq: 3450, decay: 1.8, amp: 0.20 },
                    { freq: 4200, decay: 1.6, amp: 0.18 },
                    { freq: 4950, decay: 1.4, amp: 0.16 },
                    { freq: 5650, decay: 1.2, amp: 0.14 }
                ];

                washModes.forEach(m => {
                    const osc = audioContext.createOscillator();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(m.freq, t);
                    wobbleGain.connect(osc.frequency);

                    const gain = audioContext.createGain();
                    // Wash modes balanced halfway (0.078) for musical metallic pitch presence
                    gain.gain.setValueAtTime(0.001, t);
                    gain.gain.linearRampToValueAtTime(m.amp * 0.078, t + 0.016);
                    gain.gain.exponentialRampToValueAtTime(0.0005, t + m.decay);

                    osc.connect(gain);
                    gain.connect(crashBus);

                    osc.start(t);
                    osc.stop(t + m.decay + 0.05);
                });

                // 5. Strong White Noise Body & Sizzle Bed (3.6kHz to 16kHz)
                // Signature Nonlinear Bloom with full mid-range white noise body
                const { source: turbNoise, startOffset: turbOffset } = createNoiseSource();
                const hpTurb = audioContext.createBiquadFilter();
                hpTurb.type = 'highpass';
                hpTurb.frequency.setValueAtTime(3600, t);
                hpTurb.Q.setValueAtTime(0.9, t);

                const bpTurb = audioContext.createBiquadFilter();
                bpTurb.type = 'bandpass';
                bpTurb.frequency.setValueAtTime(9200, t);
                bpTurb.Q.setValueAtTime(1.1, t);

                const gainTurb = audioContext.createGain();
                gainTurb.gain.setValueAtTime(0.001, t);
                gainTurb.gain.linearRampToValueAtTime(turbulenceGain * 0.58, t + bloomDuration);
                gainTurb.gain.exponentialRampToValueAtTime(0.001, t + bloomDuration + 2.4);

                turbNoise.connect(hpTurb);
                turbNoise.connect(bpTurb);
                hpTurb.connect(gainTurb);
                bpTurb.connect(gainTurb);
                gainTurb.connect(crashBus);

                turbNoise.start(t, turbOffset);
                turbNoise.stop(t + bloomDuration + 2.5);

                return { frequency: 5500, volume: 0.85 };
            },
            'tambourine': function(opts = {}) {
                if (!audioContext) return null;
                // the voice itself is the shared block near the top of this file
                return tambourine.play(audioContext, analyser, audioContext.currentTime, opts);
            },
            'shaker': function(opts = {}) {
                if (!audioContext) return;
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));
                const attackScale = is32nd ? 0.25 : 1.0; // 75% lower attack for 32nd notes

                const { source: noise, startOffset } = createNoiseSource();

                const hp = audioContext.createBiquadFilter();
                hp.type = 'highpass';
                hp.frequency.setValueAtTime(4500, t);

                // Alternate slightly on repeated shakes for natural forward/backward groove
                shakerStroke = (shakerStroke + 1) % 2;
                const isAccent = shakerStroke === 0;
                const centerFreq = isAccent ? 8500 : 7800;

                const bp = audioContext.createBiquadFilter();
                bp.type = 'bandpass';
                bp.frequency.setValueAtTime(centerFreq, t);
                bp.Q.setValueAtTime(1.2, t);

                // Natural shaker envelope: 20ms slide-up, then natural exponential decay
                const envelope = audioContext.createGain();
                const peakGain = (isAccent ? 0.8 : 0.65) * attackScale;
                const decayDuration = is32nd ? 0.045 : (isAccent ? 0.13 : 0.10);

                envelope.gain.setValueAtTime(0.001, t);
                envelope.gain.linearRampToValueAtTime(peakGain, t + (is32nd ? 0.012 : 0.02));
                envelope.gain.exponentialRampToValueAtTime(0.001, t + (is32nd ? 0.012 : 0.02) + decayDuration);

                noise.connect(hp);
                hp.connect(bp);
                bp.connect(envelope);
                envelope.connect(analyser);

                noise.start(t, startOffset);
                noise.stop(t + (is32nd ? 0.065 : 0.16));

                return { frequency: centerFreq, volume: is32nd ? 0.45 : 0.7 };
            },
            // One triangle per kit: a new hit takes over from the ring before it, so fast hits never pile up into
            // something louder (students love to hammer it). See getTriangleBuffer for the sound itself.
            'triangle': function() {
                if (!audioContext) return null;
                const opts = arguments[0] || {};
                const t = audioContext.currentTime;
                const is32nd = Boolean(opts && (opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70)));

                const source = audioContext.createBufferSource();
                const ring = audioContext.createGain();
                source.buffer = getTriangleBuffer(audioContext);
                ring.gain.setValueAtTime(is32nd ? 0.6 : 1, t);
                source.connect(ring);
                ring.connect(analyser);
                source.start(t);

                // apps book hits ahead, and an export books them in any order, so look both ways in time
                const mine = {
                    at: t,
                    until: t + source.buffer.duration,
                    hush(when) {
                        if (when >= this.until) return;
                        this.until = when;
                        ring.gain.setTargetAtTime(0, when, 0.16);
                        source.stop(when + 1.1);
                    }
                };
                triangleRings.forEach(r => { if (r.at < t - 0.002) r.hush(t); else if (r.at > t + 0.002) mine.hush(r.at); });
                triangleRings.push(mine);
                if (triangleRings.length > 100) triangleRings.shift();

                return { frequency: 3000, volume: is32nd ? 0.5 : 0.65 };
            }
        };


        /* The recorded drums (RECORDED DRUMS, near the top of this file): each takes the place of its
         * made-up voice as soon as the recordings are in. */
        const drumRings = {};                    // drum -> its latest hits, so that one can take over from another
        const lastTake = {};
        const rackLevels = options.levels === 'rack';      // as loud as in the Virtual Drum Rack, for what was played there
        let recordedStroke = 0;                  // the shaker goes there and back
        let tambourineAt = null;                 // when the tambourine last sounded

        function playRecorded(id, opts) {
            const layers = recorded[id], t = audioContext.currentTime;
            const quick = Boolean(opts.is32nd || (opts.repeatInterval > 0 && opts.repeatInterval <= 70));
            const asked = typeof opts.tone === 'string' ? opts.tone : null;      // the tone the app wants (TONES)
            const soft = asked === 'q', light = quick || soft;
            let layer = light && layers.light ? 'light' : 'full', volume = 1, from = 0, length = 0, voice = id;
            const own = TONE_LAYERS[id];
            if (own) {                           // no tone asked for: a tabla's quick notes are Te, a gong is struck medium
                const tone = asked !== null && own[asked] ? asked : id === 'tabla' && quick ? 'q' : id === 'gong' ? (quick ? 'q' : 'c') : '';
                layer = own[tone];
                if (quick && own.c && id !== 'gong' && id !== 'tabla') volume = 0.5;
                if (id === 'tabla' && layer !== 'ghe') voice = 'tabla right';
            }
            // apps book hits ahead, and an export books them in any order, so look both ways in time
            const rings = drumRings[voice] = drumRings[voice] || [];
            if (id === 'tambourine') {           // slow notes strike it, quicker ones shake it, and quicker still it rolls
                const { ROLL_MS, FAST_MS } = createTambourineVoice.PACE;
                const stroke = opts.stroke || (opts.gestureType === 'shake' ? 'turn' : opts.gestureType === 'hit' ? 'strike' : '');
                // no stroke named: by how near the next hit is, or the one before (the last note of a run is part of it)
                const since = tambourineAt === null ? Infinity : Math.abs(t - tambourineAt) * 1000;
                const pace = Math.min(opts.repeatInterval > 0 ? opts.repeatInterval : Infinity, since > 2 ? since : Infinity);
                tambourineAt = t;
                if (layers.roll && (stroke === 'tremolo' || stroke === 'shake')) return longShake(t, opts, soft ? 0.5 : 1);
                if (layers.roll && (stroke === 'turn' || (!stroke && pace <= ROLL_MS))) return keepShaking(t, opts.length > 0 ? opts.length : Math.min(pace, 90) / 1000, opts.gain, soft ? 0.5 : 1);
                if (soft) { layer = 'light'; volume = 0.65; }      // softly it is shaken, not struck, as in the Drum Rack
                else if (stroke === 'knee' || stroke === 'fist' || stroke === 'turn' || (!stroke && pace <= FAST_MS)) layer = 'light';
                else { layer = 'full'; if (stroke === 'tap') volume = 0.8; else if (light) volume = 0.65; }
            } else if (id === 'shaker') {
                recordedStroke = (recordedStroke + 1) % 2;
                if (!recordedStroke) layer = 'back';
                if (light) volume = 0.4;
            } else if (id === 'guiro') {         // a flick is the quick end of a scrape
                if (light) { from = 0.13; length = 0.06; volume = 0.7; }
                else if (opts.strokeType === 'flick') { from = 0.1; length = 0.1; }
                else if (opts.strokeType === 'long') layer = 'long';
            } else if (id === 'castanets' || id === 'sleigh-bells') {
                if (light) volume = 0.45;
            } else if (layer === 'full' && (id === 'crash' || (id === 'triangle' && !rackLevels))) {
                // the closer the hits, the softer each one: on a crash together they swell (a roll's light hits swell as they
                // are), and a triangle hammered by a whole class is no louder than one struck once
                const gap = rings.reduce((g, r) => (r.at < t - 0.002 ? Math.min(g, t - r.at) : g), 10);
                if (id === 'crash') volume = 0.45 + 0.55 * Math.min(1, gap / 0.48);
                else volume = 0.6 + 0.4 * Math.min(1, gap / 0.35);
            }

            const takes = layers[layer], key = id + layer;
            let k;
            if (opts.take >= 0) k = opts.take % takes.length;
            else {                               // never the same one twice running
                k = Math.floor(Math.random() * (takes.length - 1));
                if (takes.length > 1 && k >= (lastTake[key] ?? takes.length)) k++;
            }
            lastTake[key] = k;
            const take = takes[k], level = take.g * volume * (rackLevels ? 1 : LEVEL[id] || 1);

            const source = audioContext.createBufferSource(), ring = audioContext.createGain();
            source.buffer = take.buffer;
            if (takes.length === 1) source.playbackRate.value = 0.985 + Math.random() * 0.03;      // (a single take: never quite the same twice)
            source.connect(ring);
            ring.connect(analyser);
            ring.gain.setValueAtTime(from ? 0 : level, t);
            if (from) ring.gain.linearRampToValueAtTime(level, t + 0.003);
            source.start(t, take.start + from);
            const mine = { at: t, until: t + take.buffer.duration - take.start - from, ring, source, fade: TAKES_OVER[voice],
                stops: id === 'triangle' && layer === 'light' ? 0.03 : 0 };      // a hand on the triangle stops its ring at once
            if (length) takeOver(mine, t + length, 0.012);
            rings.forEach(r => {
                if (r.rolls) return;             // a shake has its own end
                if (r.at < t - 0.002) takeOver(r, t, mine.stops || r.fade); else if (r.at > t + 0.002) takeOver(mine, r.at, r.stops || mine.fade);
            });
            rings.push(mine);
            if (rings.length > 40) rings.shift();
            return { frequency: INSTRUMENT_MAP[id].baseFrequency, volume: light ? 0.7 : 0.9 };
        }
        function takeOver(hit, when, fade = hit.fade) {
            if (when >= hit.until) return;
            hit.until = when + fade * 7;
            hit.ring.gain.setTargetAtTime(0, when, fade);
            hit.source.stop(hit.until);
        }
        /* The tambourine shaken: one real roll that goes on for as long as its turns keep coming (each books a moment
         * more), not a row of separate sounds. */
        function keepShaking(t, turn, gain, size) {
            const rings = drumRings.tambourine, loud = (gain === undefined ? 1 : gain) * size;
            let roll = rings.find(r => r.rolls === 'turns' && !r.gone && r.at <= t + 0.002 && r.ends > t);
            if (roll && Math.abs(roll.loud - loud) > 0.001) { takeOver(roll, t); roll.gone = true; roll = null; }      // (its volume was changed)
            if (!roll) roll = startRoll(t, 'turns', loud, size);
            endRoll(roll, t + turn * 1.4 + 0.03);
            return { frequency: 6300, volume: 0.65 };
        }
        /* A long note, shaken for its whole length. Each has its own roll and a touch of a hit in front, so two half
         * notes never run together into a whole note. */
        function longShake(t, opts, size) {
            endRoll(startRoll(t, 'note', 1, size), t + (opts.length > 0 ? opts.length : 0.5));
            const hit = recorded.tambourine.full[0], source = audioContext.createBufferSource(), touch = audioContext.createGain();
            source.buffer = hit.buffer;
            touch.gain.value = 0.45 * size * hit.g * (rackLevels ? 1 : LEVEL.tambourine || 1);
            source.connect(touch);
            touch.connect(analyser);
            source.start(t, hit.start);
            drumRings.tambourine.push({ at: t, until: t + hit.buffer.duration - hit.start, ring: touch, source, fade: TAKES_OVER.tambourine });
            return { frequency: 6300, volume: 0.85 };
        }
        function startRoll(t, rolls, loud, size) {
            const take = recorded.tambourine.roll[0], source = audioContext.createBufferSource(), ring = audioContext.createGain();
            source.buffer = take.buffer;
            source.loop = true;
            source.loopStart = take.start + take.ls;
            source.loopEnd = take.start + take.le;
            source.connect(ring);
            ring.connect(analyser);
            ring.gain.setValueAtTime(0, t);
            ring.gain.linearRampToValueAtTime(take.g * size * (rackLevels ? 1 : LEVEL.tambourine || 1), t + 0.012);
            source.start(t, take.start + Math.random() * (take.le - 0.5));
            const roll = { rolls, loud, at: t, ends: 0, until: 0, ring, source, fade: 0.04, gone: false };
            // An app may take back a sound it booked (Ostinato Builder, when a line is changed while it plays) by unplugging
            // what was made for it. The turns still to come must not join a roll that is not there any more
            const unplug = source.disconnect;
            source.disconnect = function () { roll.gone = true; return unplug.apply(source, arguments); };
            drumRings.tambourine.push(roll);
            if (drumRings.tambourine.length > 40) drumRings.tambourine.shift();
            return roll;
        }
        function endRoll(roll, end) {
            if (end <= roll.ends) return;
            if (roll.ends) roll.ring.gain.cancelScheduledValues(roll.ends);
            roll.ends = end;
            roll.until = end + roll.fade * 7;
            roll.ring.gain.setTargetAtTime(0, end, roll.fade);
            roll.source.stop(roll.until);
        }
        /* Stop: what rings fades at once, and what is booked is not heard. */
        function hushRecorded() {
            const now = audioContext ? audioContext.currentTime : 0;
            tambourineAt = null;
            Object.keys(drumRings).forEach(id => {
                drumRings[id].forEach(r => {
                    if (r.until <= now) return;
                    if (r.at > now) { r.source.stop(); r.ring.disconnect(); }
                    else { r.ring.gain.setTargetAtTime(0, now, 0.012); r.source.stop(now + 0.1); }
                });
                delete drumRings[id];
            });
        }
        INSTRUMENT_IDS.forEach(id => {
            // (a stand-in: the tabla's other three strokes are the higher conga's)
            const madeUp = sounds[id] || (opts => sounds[id === 'tabla' && opts && opts.tone ? 'conga-high' : STAND_INS[id]](opts));
            sounds[id] = (opts) => {
                opts = opts || {};
                if (audioContext && recorded[id]) return playRecorded(id, opts);
                return madeUp(opts.tone === 'q' ? Object.assign({}, opts, { is32nd: true }) : opts);
            };
        });

        /* ============================================================== *
         * END SYNTHESIS
         * ============================================================== */

        /**
         * Play one instrument immediately (at audioContext.currentTime).
         * @param {string} id  instrument id, e.g. 'snare'
         * @param {object} [opts] see AI-INTEGRATION-GUIDE.md § Play options
         * @returns {{frequency:number, volume:number}|null} voice info for
         *          visualisers, or null if the instrument id is unknown.
         */
        function play(id, opts) {
            ensureAudio();
            var voice = sounds[id];
            if (!voice) return null;
            opts = opts || {};
            /* opts.gain: this one hit louder or softer, 1 = as tuned. Every
             * voice wires itself to `analyser` synchronously inside the call
             * (none of them waits on a timer), so pointing that name at a
             * gain of its own for the length of the call routes the whole
             * voice through it without touching the synthesis. */
            var level = (typeof opts.gain === 'number' && isFinite(opts.gain)) ? Math.max(0, opts.gain) : 1;
            if (level === 1 || !analyser) return voice(opts) || null;
            var bus = analyser;
            var trim = audioContext.createGain();
            trim.gain.value = level;
            trim.connect(bus);
            analyser = trim;
            try {
                return voice(opts) || null;
            } finally {
                analyser = bus;
            }
        }

        /**
         * Build the opts object the drum kit uses for a given repeat rate.
         * Only the guiro needs per-rate shaping; everything else just needs
         * is32nd / repeatInterval so the fast-repeat envelopes kick in.
         * @param {string} id
         * @param {number} repeatIntervalMs 0 for a single hit
         */
        function optionsForRepeat(id, repeatIntervalMs) {
            var interval = repeatIntervalMs || 0;
            var opts = {};
            if (id === 'guiro') {
                if (interval >= 500) {
                    opts.strokeType = 'long';
                    opts.accentFirst = true;
                } else if (interval === 250) {
                    opts.strokeType = 'short';
                    opts.accentFirst = false;
                } else if (interval > 0 && interval <= 125) {
                    opts.strokeType = 'flick';
                    opts.accentFirst = false;
                } else {
                    opts.strokeType = 'short';
                    opts.accentFirst = false;
                }
            }
            opts.repeatInterval = interval;
            opts.is32nd = (interval > 0 && interval <= 70);
            return opts;
        }

        /** Resume the AudioContext. Call once from a user gesture. */
        function unlock() {
            return ensureAudio();
        }

        /** Master volume, 0..1 (or higher if you want to clip). */
        function setVolume(value) {
            ensureAudio();
            if (masterGainNode) {
                masterGainNode.gain.setValueAtTime(value, audioContext.currentTime);
            }
        }

        /** Stop what is booked ahead or would ring on: a tambourine's tremolo and the
         *  recorded drums. Call it when the music is stopped. When it has come to its
         *  own end instead, hush(true) lets the last drums ring out. */
        function hush(ended) {
            tambourine.hush();
            if (!ended) hushRecorded();
        }

        /** Fill and return a Uint8Array of frequency data, for visualisers. */
        function getFrequencyData(target) {
            if (!analyser) return null;
            var data = target || new Uint8Array(analyser.frequencyBinCount);
            analyser.getByteFrequencyData(data);
            return data;
        }

        return {
            play: play,
            unlock: unlock,
            optionsForRepeat: optionsForRepeat,
            setVolume: setVolume,
            hush: hush,
            getFrequencyData: getFrequencyData,
            sounds: sounds,
            instruments: INSTRUMENTS,
            has: function (id) { return Boolean(sounds[id]); },
            get audioContext() { return audioContext; },
            get analyser() { return analyser; },
            get masterGain() { return masterGainNode; }
        };
    }

    /* ------------------------------------------------------------------ *
     * Helpers that need no kit
     * ------------------------------------------------------------------ */

    /** Repeat interval in ms for a note index (see NOTE_LABELS) at a given BPM. */
    function noteIntervalMs(noteIndex, bpm) {
        var base = NOTE_INTERVALS_120BPM[noteIndex] || 0;
        if (!base) return 0;
        return base * (120 / (bpm || 120));
    }

    /** Resolve an instrument's image path against wherever you copied this folder. */
    function imagePath(id, basePath) {
        var inst = INSTRUMENT_MAP[id];
        if (!inst) return null;
        var prefix = basePath || '';
        if (prefix && prefix.charAt(prefix.length - 1) !== '/') prefix += '/';
        return prefix + inst.image;
    }

    return {
        createKit: createKit,
        ready: ready,
        loadRecordings: loadRecordings,
        TAKES_OVER: TAKES_OVER,
        isRecorded: function (id) { return Boolean(recorded[id]); },
        INSTRUMENTS: INSTRUMENTS,
        INSTRUMENT_MAP: INSTRUMENT_MAP,
        INSTRUMENT_IDS: INSTRUMENT_IDS,
        tonesOf: tonesOf,
        NOTE_INTERVALS_120BPM: NOTE_INTERVALS_120BPM,
        NOTE_LABELS: NOTE_LABELS,
        TAMBOURINE_PACE: createTambourineVoice.PACE,
        noteIntervalMs: noteIntervalMs,
        imagePath: imagePath,
        version: '1.0.0'
    };
}));
