// Virtual Castanets: their picture, their sound and their ten rhythms.
// The page's frame is index.html; everything the four small percussion instruments share (reading and drawing a
// rhythm, playing it in time, the buttons and settings) is orchestra-percussion.js. How a rhythm is written is
// explained at the top of that file.
(function () {
  'use strict';

  // ---------- the rhythms: five in 4/4, five in 6/8, easy first ----------
  // roll = a fast rattle of both castanets   ru = ruff (three tiny notes)   fl = flam   t = a triplet note
  const RHYTHMS = [
    { meter: '4/4', name: 'Three clicks', notes: 'q q q rq',
      tip: 'Three steady clicks and a rest. The rest is part of the rhythm: count it.' },
    { meter: '4/4', name: 'Quick, quick, slow', notes: 'e e q e e q',
      tip: 'Two eighth notes and a quarter note, twice. The two castanets take turns.' },
    { meter: '4/4', name: 'Spanish step', notes: 'e/> s s e e e/> s s e e',
      tip: 'An eighth and two sixteenths, “ta, taka”: the rhythm at the heart of many Spanish dances.' },
    { meter: '4/4', name: 'Roll and click', notes: 'q/roll q/> q/roll q/>',
      tip: 'A roll is a fast rattle of the two castanets. Each roll runs straight into a sharp, accented click.' },
    { meter: '4/4', name: 'Triplet ripple', notes: 't t t e e t t t q/>',
      tip: 'Triplets: three even notes inside one beat. Then straight eighth notes, and the ripple comes back.' },
    { meter: '6/8', name: 'Wait, then run', notes: 'q. e e e',
      tip: 'The first big beat is one long note; the second one runs in three.' },
    { meter: '6/8', name: 'Skip and run', notes: 'q e e e e',
      tip: 'Long, short on the first big beat, then three even eighth notes.' },
    { meter: '6/8', name: 'Ruffs', notes: 'q/ru,> e q/ru,> e',
      tip: 'A ruff: three tiny clicks tumble into the main note, “trrr-TA”.' },
    { meter: '6/8', name: 'Roll and run', notes: 'q./roll,cresc e/> e e',
      tip: 'The roll swells for one whole big beat, then three crisp clicks.' },
    { meter: '6/8', name: 'Fiesta', notes: 's s s s s s e/> s s e/fl,>',
      tip: 'Six fast sixteenth notes, then eighth, two sixteenths, eighth, and a flam on the very last note.' },
  ];

  // What one written note turns into: single clicks, each `at` seconds after the note begins, with the right-hand
  // castanet (R, the higher one) or the left (L). Notes take turns between the hands, as a player's would.
  function strokes(e, dur, amp, lib) {
    const own = e.i % 2 ? 'L' : 'R', other = own === 'R' ? 'L' : 'R', out = [];
    if (e.mods.has('fl')) out.push({ at: -0.038, type: 'click', hand: other, amp: amp * 0.42 });
    if (e.mods.has('ru')) for (let j = 3; j > 0; j--) out.push({ at: -0.04 * j - 0.008, type: 'click', hand: j % 2 ? other : own, amp: amp * (0.26 + 0.05 * (3 - j)) });
    if (e.mods.has('roll')) {
      const count = Math.max(4, Math.round(dur * 16)), cresc = e.mods.has('cresc');   // about 16 clicks a second
      for (let k = 0; k < count; k++) {
        out.push({ at: k * dur / count, type: 'click', hand: k % 2 ? 'L' : 'R', amp: amp * (cresc ? 0.28 + 0.6 * k / (count - 1) : 0.55) * (0.9 + 0.2 * lib.rand()) });
      }
    } else out.push({ at: 0, type: 'click', hand: own, amp });
    return out;
  }
  const tech = e => e.mods.has('roll') ? 'Roll' : e.mods.has('ru') ? 'Ruff' : e.mods.has('fl') ? 'Flam' : e.base === 't' ? 'Triplet' : '';

  // ---------- the sound ----------
  // Two shells of hard wood snapping together: a dry, bright "clack", over in a few hundredths of a second.
  // The two castanets are a little different in pitch (in Spain the higher one is called hembra, the lower macho).
  function voice(lib) {
    const make = f0 => {
      const d = lib.data(0.16);
      lib.sine(d, f0, 1, 0.009, { phase: 0 });
      lib.sine(d, f0 * 0.62, 0.35, 0.012);
      lib.sine(d, f0 * 1.47, 0.6, 0.006);
      lib.sine(d, f0 * 2.3, 0.45, 0.004);
      lib.level(d, 1);
      lib.mix(d, lib.layer(0.08, c => lib.noise(c, 1, 0.004, { f: f0 * 1.6, q: 1.2 })), 0.9);   // wood against wood
      lib.mix(d, lib.layer(0.02, c => lib.noise(c, 1, 0.0012)), 0.3);                           // the snap itself
      return lib.buffer(d, 0.9);
    };
    const buf = { R: make(2300), L: make(1950) };
    return {
      stroke(s, t) { lib.fire(buf[s.hand], t, { gain: s.amp, rate: 0.99 + 0.02 * lib.rand() }); },
    };
  }

  // ---------- the picture ----------
  // A pair of handle castanets, as orchestra players use: each is a wooden paddle with a shell tied to either side of
  // it by a cord (the second shell shows behind the paddle). A flick of the wrist throws the shells against the
  // paddle. One in each hand.
  const LEAD = 45;                       // ms: the picture is told about a click this long before it sounds
  function art(svg) {
    // (in the paddle's own space: the handle's end at 0,0, the paddle pointing up, the cord's hinge at 0,-138)
    const SHELL = 'M-24,-142 C-44,-156 -46,-208 0,-230 C46,-208 44,-156 24,-142 C18,-137 13,-141 11,-133 H-11 C-13,-141 -18,-137 -24,-142 Z';
    const paddle = (hand, x, turn) => `<g transform="translate(${x} 338) rotate(${turn}) scale(1.12)">
        <g class="swing ${hand}" style="transform-origin:0px 0px" data-pad="click${hand}">
          <path d="${SHELL}" transform="translate(${hand === 'L' ? -5 : 5} 4)" fill="#2a1409" stroke="#1c0d05" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M-11,-4 Q-11,0 -6,0 H6 Q11,0 11,-4 V-112 C11,-124 24,-128 26,-146 C28,-190 -28,-190 -26,-146 C-24,-128 -11,-124 -11,-112 Z" fill="url(#caBeech)" stroke="#7a5a2e" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M-11,-22 H11 M-11,-29 H11 M-11,-98 H11" stroke="#7a5a2e" stroke-width=".9" opacity=".55"/>
          <path d="M-6.5,-10 V-108" stroke="#fff6dd" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
          <path d="M-6,-139 C-17,-130 -19,-118 0,-116 C19,-118 17,-130 6,-139" fill="none" stroke="#8f1f34" stroke-width="2.6" stroke-linecap="round"/>
          <g class="shell" style="transform-origin:0px -138px">
            <path d="${SHELL}" fill="url(#caShell)" stroke="#1c0d05" stroke-width="1.6" stroke-linejoin="round"/>
            <ellipse cx="0" cy="-184" rx="21" ry="27" fill="none" stroke="#9a6a40" stroke-width="1.3" opacity=".5"/>
            <ellipse cx="0" cy="-184" rx="12" ry="16" fill="none" stroke="#9a6a40" stroke-width="1" opacity=".3"/>
            <path d="M-28,-196 C-23,-212 -9,-221 4,-220" fill="none" stroke="#d3a273" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
            <circle cx="-6" cy="-139" r="2" fill="#0e0703"/><circle cx="6" cy="-139" r="2" fill="#0e0703"/>
          </g>
          <path d="M-6,-139 C-10,-132 -5,-127 0,-127 C5,-127 10,-132 6,-139" fill="none" stroke="#c2334d" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="0" cy="-116" r="3.4" fill="#c2334d" stroke="#8f1f34" stroke-width=".8"/>
          <g class="spark" opacity="0" fill="none" stroke="#c2334d" stroke-width="3" stroke-linecap="round" style="pointer-events:none">
            <path d="M0,-240 V-254 M-31,-227 L-41,-238 M31,-227 L41,-238"/>
          </g>
        </g>
      </g>`;
    svg.innerHTML = `
      <defs>
        <linearGradient id="caBeech" x1="0" x2="1"><stop offset="0" stop-color="#c79a5c"/><stop offset=".4" stop-color="#eed6a6"/><stop offset="1" stop-color="#b98a4c"/></linearGradient>
        <radialGradient id="caShell" gradientUnits="userSpaceOnUse" cx="-10" cy="-198" r="70"><stop offset="0" stop-color="#7a4622"/><stop offset=".55" stop-color="#4a2712"/><stop offset="1" stop-color="#2a1409"/></radialGradient>
      </defs>
      ${paddle('L', 118, -14)}
      ${paddle('R', 182, 14)}
      <g font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="13" text-anchor="middle" fill="#8f1f34">
        <text x="60" y="322">Left</text><text x="240" y="322">Right</text>
      </g>`;
    const part = hand => ({ swing: svg.querySelector('.swing.' + hand), shell: svg.querySelector('.swing.' + hand + ' .shell'), spark: svg.querySelector('.swing.' + hand + ' .spark') });
    const el = { L: part('L'), R: part('R') };
    let timers = [];
    const set = (node, transform, ms, ease) => { node.style.transition = `transform ${ms}ms ${ease}`; node.style.transform = transform; };
    return {
      stroke(s) {
        const p = el[s.hand], out = s.hand === 'L' ? -1 : 1, big = 0.5 + 0.5 * Math.min(1, s.amp);
        // the wrist flicks outwards and the shell lifts off the paddle …
        set(p.swing, `rotate(${6 * out * big}deg)`, LEAD, 'ease-in');
        set(p.shell, `translateY(${-9 * big}px) scale(${1 + 0.07 * big})`, LEAD, 'ease-in');
        timers.push(setTimeout(() => {   // … and snaps back against it
          set(p.swing, 'rotate(0deg)', 110, 'ease-out');
          set(p.shell, 'none', 28, 'ease-in');
          p.spark.getAnimations().forEach(a => a.cancel());
          p.spark.animate([{ opacity: Math.min(1, 0.3 + 0.8 * s.amp) }, { opacity: 0 }], { duration: 190, easing: 'ease-out' });
        }, LEAD));
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        ['L', 'R'].forEach(hand => { set(el[hand].swing, 'rotate(0deg)', 200, 'ease-out'); set(el[hand].shell, 'none', 120, 'ease-out'); });
      },
    };
  }

  // A stroke by hand: the picture's two castanets and the Click button take turns between the hands
  let turn = 0;
  const byHand = (e, dur, amp, lib) => {
    if (e.pad) e.i = e.pad.hand ? (e.pad.hand === 'L' ? 1 : 0) : turn++;   // e.pad: a stroke by hand (see the pads below)
    return strokes(e, dur, amp, lib);
  };

  OrchestraPercussion.start({
    id: 'castanets', name: 'Castanets', tempo: 84, staff: 1,
    rhythms: RHYTHMS, strokes: byHand, tech, voice, art,
    pads: [
      { id: 'clickL', label: 'Left', key: 'z', mods: [], hand: 'L' },
      { id: 'clickR', label: 'Right', key: 'x', mods: [], hand: 'R' },
      { id: 'roll', label: 'Roll', key: 'c', mods: ['roll'], len: 0.6 },
    ],
    legend: [
      '<b>Three slashes</b> through a stem are a roll: a fast rattle of both castanets that sounds like one long note.',
      '<b>Three tiny notes</b> are a ruff and <b>one tiny note</b> with a slash is a flam: quick clicks squeezed in just before the main note.',
      'A <b>3</b> over a beam is a triplet: three even notes in the time of one beat. <b>&gt;</b> is an accent: play that note louder.',
    ],
    about: [
      'Castanets are two shells of hard wood that clap together. Spanish dancers hold a pair in each hand; orchestra players often use castanets tied to a handle, one in each hand, which makes fast rhythms and rolls easier.',
      'Listen for them in Bizet’s opera “Carmen”, where Carmen dances with castanets.',
    ],
  });
})();
