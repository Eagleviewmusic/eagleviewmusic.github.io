// Virtual Triangle: its picture, its sound and its ten rhythms.
// The page's frame is index.html; everything the four small percussion instruments share (reading and drawing a
// rhythm, playing it in time, the buttons and settings) is orchestra-percussion.js. How a rhythm is written is
// explained at the top of that file.
(function () {
  'use strict';
  const INK = '#1c5a63';

  // ---------- the rhythms: five in 4/4, five in 6/8, easy first ----------
  // o = open (let it ring)   + = muted (the holding hand closes on it)   roll = the beater rattles in the top corner
  const RHYTHMS = [
    { meter: '4/4', name: 'Let it ring', notes: 'h h',
      tip: 'Two long notes. Strike once and let the triangle sing for two whole beats.' },
    { meter: '4/4', name: 'Walk and run', notes: 'q e e q e e',
      tip: 'Quarter notes walk, eighth notes run. Every note rings on into the next one.' },
    { meter: '4/4', name: 'Short, short, ring', notes: 'e/+ e/+ q/o e/+ e/+ q/o',
      tip: '+ is muted: the hand holding the triangle closes on it. ○ is open: the hand lets go and it rings.' },
    { meter: '4/4', name: 'Roll and ring', notes: 'h/roll,cresc q/o,> rq',
      tip: 'A roll: the beater rattles between two sides in the top corner. It grows louder, then one big ringing note.' },
    { meter: '4/4', name: 'Dance sparkle', notes: 's s s s e e s s s s q/>',
      tip: 'Fast sixteenth notes, played back and forth between two sides, the way a triangle sparkles in a quick dance.' },
    { meter: '6/8', name: 'Two big beats', notes: 'q. q.',
      tip: '6/8 has two big beats in a bar. Each one is a dotted quarter note.' },
    { meter: '6/8', name: 'Skipping', notes: 'q e q e',
      tip: 'Long, short, long, short: the skipping rhythm that makes 6/8 sound like 6/8.' },
    { meter: '6/8', name: 'Ring, mute, mute', notes: 'e/o e/+ e/+ e/o e/+ e/+',
      tip: 'Open on the two big beats, muted in between. The hand opens and closes like a gate.' },
    { meter: '6/8', name: 'Swell', notes: 'q./roll,cresc q./o,>',
      tip: 'A roll that grows for one big beat and lands on a loud open note.' },
    { meter: '6/8', name: 'Festival jig', notes: 'e/fl,> e e s s s s e/>',
      tip: 'A grace note (a tiny note just before the beat), three eighths, then a run of sixteenths to a loud finish.' },
  ];

  // What one written note turns into: single strokes of the beater, each `at` seconds after the note begins.
  function strokes(e, dur, amp, lib) {
    const out = [], muted = e.mods.has('+');
    if (e.mods.has('fl')) out.push({ at: -0.055, type: 'hit', amp: amp * 0.38, grace: true });
    if (e.mods.has('roll')) {
      const count = Math.max(4, Math.round(dur * 15)), cresc = e.mods.has('cresc');   // about 15 strokes a second
      for (let k = 0; k < count; k++) {
        out.push({ at: k * dur / count, type: 'roll', k, amp: amp * (cresc ? 0.22 + 0.62 * k / (count - 1) : 0.5) * (0.92 + 0.16 * lib.rand()) });
      }
    } else out.push({ at: 0, type: 'hit', amp, muted });
    return out;
  }
  const tech = e => e.mods.has('roll') ? 'Roll' : e.mods.has('+') ? 'Muted +' : e.mods.has('fl') ? 'Grace note' : e.mods.has('o') ? 'Open ○' : '';

  // ---------- the sound ----------
  // A steel triangle is a bent rod: it rings with many high tones that are NOT in tune with each other, each one
  // a close pair (the two ways the rod can bend), which is where the shimmer comes from. High tones die away sooner.
  function voice(lib) {
    const TONES = [[1320, 0.35], [2104, 0.28], [2866, 0.9], [3690, 0.55], [4480, 1], [5378, 0.6], [6210, 0.75], [7184, 0.5],
      [8296, 0.45], [9280, 0.3], [10460, 0.25], [11790, 0.15], [13200, 0.1]];
    const make = tilt => {               // tilt > 0: a brighter stroke, nearer the corner
      const d = lib.data(4.2);
      TONES.forEach(([freq, a]) => {
        const tau = 2.3 * Math.pow(1320 / freq, 0.62), amp = a * (0.7 + 0.6 * lib.rand()) * Math.pow(freq / 4480, tilt);
        lib.sine(d, freq, amp, tau);
        lib.sine(d, freq * (1.0012 + 0.003 * lib.rand()), amp * 0.55, tau * 0.85);
      });
      lib.level(d, 1);
      lib.mix(d, lib.layer(0.03, c => lib.noise(c, 1, 0.0012, { f: 7000, q: 0.8 })), 0.3);   // the tick of metal on metal
      const tail = Math.floor(1.2 * lib.sr);                                                  // the last of the ring fades right out
      for (let i = 0; i < tail; i++) d[d.length - 1 - i] *= i / tail;
      return lib.buffer(d, 0.9);
    };
    const A = make(0), B = make(0.3);
    return {
      stroke(s, t) {
        if (s.type === 'roll') {         // each stroke of a roll partly stops the one before, so a roll shimmers instead of piling up
          lib.choke(t, 'tri', 0.2);
          lib.fire(s.k % 2 ? B : A, t, { gain: 0.5 * s.amp, group: 'tri' });
        } else if (s.muted) {            // the hand is closed: whatever was ringing stops, and the note is a short "tick"
          lib.choke(t, 'tri', 0.018);
          lib.fire(A, t, { gain: 0.9 * s.amp, damp: 0.026, hold: 0.012, group: 'tri' });
        } else {                         // an open stroke: it is one piece of steel, so a new stroke takes over from the last one's ring
          lib.choke(t, 'tri', 0.45);
          lib.fire(s.grace ? B : A, t, { gain: s.amp, group: 'tri' });
        }
      },
    };
  }

  // ---------- the picture ----------
  // A steel triangle, open at its lower left corner, hanging from a loop of cord on a clip. The beater strikes the
  // right side from inside; for a roll it goes up into the top corner. A hand closes on the left side for muted notes.
  const TRI = 'M92,230 H214 Q234,230 224,212.7 L160,101.3 Q150,84 140,101.3 L77,211';
  const FINGER = 'M-33,-11.5 C-22,-12 -8,-12.6 3,-12.6 C11,-12.6 16,-7 16,0 C16,7 11,12.6 3,12.6 C-8,12.6 -22,12 -33,11.5 C-37.5,11.3 -39.5,6 -39.5,0 C-39.5,-6 -37.5,-11.3 -33,-11.5 Z';
  const NAIL = 'M5,-7.2 C9.5,-8.2 13.6,-5 13.6,0 C13.6,5 9.5,8.2 5,7.2 C3.5,4 3.5,-4 5,-7.2 Z';
  const CREASES = 'M-27,-5.2 C-25.3,-2 -25.3,2 -27,5.2 M-22.5,-3.6 C-21.4,-1.4 -21.4,1.4 -22.5,3.6';
  const LEAD = 45;                       // ms: the picture is told about a stroke this long before it sounds

  function art(svg) {
    const finger = (x, y, s) => `<g transform="translate(${x} ${y}) rotate(30) scale(${s})">
        <path d="${FINGER}" fill="#bfe4e8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="${NAIL}" fill="#eef9fa" stroke="${INK}" stroke-width="1.3"/>
        <path d="${CREASES}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/></g>`;
    svg.innerHTML = `
      <defs>
        <linearGradient id="triClip" x1="0" x2="1"><stop offset="0" stop-color="#b07d3e"/><stop offset=".45" stop-color="#e6bf85"/><stop offset="1" stop-color="#9a6a30"/></linearGradient>
        <linearGradient id="triBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b7280"/><stop offset=".4" stop-color="#3a3f47"/><stop offset="1" stop-color="#1f2329"/></linearGradient>
      </defs>
      <!-- the stand's arm and the clip the triangle hangs from -->
      <rect x="56" y="16" width="188" height="9" rx="4.5" fill="url(#triBar)"/>
      <rect x="140" y="10" width="20" height="38" rx="4" fill="url(#triClip)" stroke="#6b4a1e" stroke-width="1.2"/>
      <path d="M140,27 H160" stroke="#6b4a1e" stroke-width="1.2"/><circle cx="150" cy="20" r="2.4" fill="#8d97a3" stroke="#4d565f" stroke-width=".8"/>
      <g class="ring" opacity="0" fill="none" stroke="#2a7f8a" stroke-width="2.6" stroke-linecap="round">
        <path d="M226,126 q11,19 0,38"/><path d="M238,118 q16,27 0,54"/>
        <path d="M74,126 q-11,19 0,38"/><path d="M62,118 q-16,27 0,54"/>
        <path d="M131,247 q19,9 38,0"/><path d="M123,258 q27,12 54,0"/>
      </g>
      <g class="tri" style="transform-origin:150px 46px">
        <path d="M154,46 C157,70 157,90 150,99" fill="none" stroke="#8a6a3a" stroke-width="2.4" stroke-linecap="round"/>
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="${TRI}" stroke="#4d565f" stroke-width="13.4"/>
          <path d="${TRI}" stroke="#c3ccd4" stroke-width="10.6"/>
          <path d="${TRI}" stroke="#8b96a1" stroke-width="3" transform="translate(1.6 2.2)" opacity=".8"/>
          <path d="${TRI}" stroke="#ffffff" stroke-width="2.6" transform="translate(-1.4 -1.6)" opacity=".9"/>
        </g>
        <path d="M146,46 C143,70 143,90 150,99" fill="none" stroke="#a88248" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M150,84 L234,230 H66 Z" fill="transparent" data-pad="ring"/>
        <path d="${TRI}" fill="none" stroke="transparent" stroke-width="34" pointer-events="stroke" data-pad="ring"/>
      </g>
      <!-- the hand that mutes it: it comes in from the left and closes on the left side -->
      <g class="hand" opacity="0" style="transform:translate(-16px,-9px);transition:opacity 70ms ease, transform 70ms ease;pointer-events:none">
        <ellipse cx="68.7" cy="118" rx="17" ry="37" transform="rotate(30 68.7 118)" fill="#bfe4e8" stroke="${INK}" stroke-width="2.2"/>
        ${finger(127.5, 123, 0.9)}${finger(115, 144.7, 0.94)}${finger(102.6, 166.4, 0.9)}
      </g>
      <!-- the beater: a steel rod with a grip -->
      <g class="beater" style="transform-origin:256px 310px;transform:rotate(-4deg);pointer-events:none">
        <g fill="none" stroke-linecap="round">
          <path d="M196,210 L240,283" stroke="#4d565f" stroke-width="5.4"/>
          <path d="M196,210 L240,283" stroke="#cfd6dc" stroke-width="3.4"/>
          <path d="M195.4,210.4 L239.4,283.4" stroke="#ffffff" stroke-width="1" opacity=".9"/>
          <path d="M238,280 L256,310" stroke="#1f2329" stroke-width="11.5"/>
          <path d="M236.6,281.6 L253,309" stroke="#525a64" stroke-width="2.6" opacity=".9"/>
        </g>
      </g>`;
    const q = s => svg.querySelector(s);
    const tri = q('.tri'), beater = q('.beater'), hand = q('.hand'), ring = q('.ring');
    const REST = 'rotate(-4deg)', HIT = 'rotate(7.5deg)';
    let timers = [];
    const pose = (transform, ms, ease) => { beater.style.transition = `transform ${ms}ms ${ease || 'ease-out'}`; beater.style.transform = transform; };
    const setMuted = on => { hand.style.opacity = on ? 1 : 0; hand.style.transform = on ? 'none' : 'translate(-16px,-9px)'; };
    const still = () => { [ring, tri].forEach(el => el.getAnimations().forEach(a => a.cancel())); };
    function shimmer(amp) {              // the ring you can see: the triangle trembles on its cord and the marks round it fade
      still();
      ring.animate([{ opacity: 0.25 + 0.7 * amp }, { opacity: 0 }], { duration: 500 + 1300 * amp, easing: 'ease-out' });
      tri.animate([0, 1.7, -1.2, 0.7, -0.3, 0].map(a => ({ transform: `rotate(${a * amp}deg)` })), { duration: 640, easing: 'ease-out' });
    }
    return {
      stroke(s) {
        if (s.type === 'roll') {
          setMuted(false);
          pose(`translate(-46px,-78px) rotate(${s.k % 2 ? 9 : -9}deg)`, s.k ? 58 : LEAD, 'linear');
          timers.push(setTimeout(() => shimmer(0.3 + 0.6 * s.amp), LEAD));
          return;
        }
        setMuted(!!s.muted);
        pose(HIT, LEAD, 'ease-in');
        timers.push(setTimeout(() => { pose(REST, 180); if (s.muted) still(); else shimmer(Math.min(1, s.amp)); }, LEAD));
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        pose(REST, 220);
        setMuted(false);
      },
    };
  }

  OrchestraPercussion.start({
    id: 'triangle', name: 'Triangle', tempo: 84, staff: 1,
    rhythms: RHYTHMS, strokes, tech, voice, art,
    marks: { o: 'o', '+': '+' },
    pads: [
      { id: 'ring', label: 'Ring', key: 'z', mods: ['o'] },
      { id: 'mute', label: 'Muted', key: 'x', mods: ['+'] },
      { id: 'roll', label: 'Roll', key: 'c', mods: ['roll'], len: 0.7 },
    ],
    legend: [
      '<b>○</b> open: let the triangle ring. <b>+</b> muted: the hand that holds it closes on it, so the note is short.',
      '<b>Three slashes</b> through a stem are a roll: many quick strokes that sound like one long, shimmering note.',
      '<b>&gt;</b> is an accent: play that note louder. A <b>tiny note</b> with a slash is a grace note, squeezed in just before the beat.',
    ],
    about: [
      'The triangle is a steel rod bent into three sides and left open at one corner, so that it can ring freely. It hangs from a loop of thin cord and is struck with a metal beater.',
      'Its bright ring carries over a whole orchestra. Listen for its famous solo in Liszt’s Piano Concerto No. 1.',
    ],
  });
})();
