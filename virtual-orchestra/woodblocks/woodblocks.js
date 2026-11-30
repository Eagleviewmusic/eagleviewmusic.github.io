// Virtual Woodblocks: their picture, their sound and their ten rhythms.
// The page's frame is index.html; everything the four small percussion instruments share (reading and drawing a
// rhythm, playing it in time, the buttons and settings) is orchestra-percussion.js. How a rhythm is written is
// explained at the top of that file.
(function () {
  'use strict';

  // ---------- the rhythms: five in 4/4, five in 6/8, easy first ----------
  // hi / lo = which block (the top or the bottom line)   fl = flam   dr = drag   roll = the sticks take turns, fast
  const RHYTHMS = [
    { meter: '4/4', name: 'Tick-tock', notes: 'q/hi q/lo q/hi q/lo',
      tip: 'The high block ticks, the low block tocks: a clock in four steady beats.' },
    { meter: '4/4', name: 'Knock, knock', notes: 'e/lo e/lo q/hi e/lo e/lo q/hi',
      tip: 'Two quick knocks on the low block, one answer from the high block.' },
    { meter: '4/4', name: 'The clock skips', notes: 'e/lo q/hi,> e/lo q/hi q/lo',
      tip: 'Syncopation: the accented high note lands between the beats, not on them.' },
    { meter: '4/4', name: 'Flams', notes: 'q/lo,fl q/hi,fl e/lo e/lo q/hi,fl',
      tip: 'A flam: the other stick taps softly just before the main note, so the two land almost together and the note sounds fatter.' },
    { meter: '4/4', name: 'Round the blocks', notes: 's/lo s/lo s/hi s/hi s/lo s/hi s/lo s/hi e/lo,> e/hi q/lo,dr',
      tip: 'Running sixteenth notes across both blocks, then a drag: two tiny bounced notes just before the last one.' },
    { meter: '6/8', name: 'Trot', notes: 'q/lo e/hi q/lo e/hi',
      tip: 'Long low, short high: a horse trotting along in 6/8.' },
    { meter: '6/8', name: 'Six in a row', notes: 'e/lo e/hi e/hi e/lo e/hi e/hi',
      tip: 'All six eighth notes. The low block marks the two big beats.' },
    { meter: '6/8', name: 'Gallop', notes: 'e/lo s/hi s/hi e/lo e/lo s/hi s/hi e/lo',
      tip: 'Two sixteenth notes squeeze into the middle of each big beat, and the horse breaks into a gallop.' },
    { meter: '6/8', name: 'Roll and stop', notes: 'q./lo,roll,cresc e/hi,> rq',
      tip: 'A roll on the low block: the two sticks take turns very fast. It grows, and one high note stops it.' },
    { meter: '6/8', name: 'Jig on two blocks', notes: 'e/hi,fl e/lo e/lo s/hi s/hi s/lo s/lo e/hi,>',
      tip: 'A flam to begin, then sixteenth notes tumbling from the high block to the low one, and a loud last note.' },
  ];

  // What one written note turns into: single strokes, each `at` seconds after the note begins, on a block, with a stick.
  // The left stick lives over the low block and the right one over the high block; for a flam, a drag or a roll
  // the other stick comes across to share the block.
  function strokes(e, dur, amp, lib) {
    const block = e.mods.has('lo') ? 'lo' : 'hi', own = block === 'lo' ? 'L' : 'R', other = own === 'L' ? 'R' : 'L', out = [];
    if (e.mods.has('fl')) out.push({ at: -0.042, type: 'hit', block, hand: other, amp: amp * 0.4 });
    if (e.mods.has('dr')) for (let j = 2; j > 0; j--) out.push({ at: -0.036 * j - 0.012, type: 'hit', block, hand: other, amp: amp * 0.3 });
    if (e.mods.has('roll')) {
      const count = Math.max(4, Math.round(dur * 13)), cresc = e.mods.has('cresc');   // about 13 strokes a second
      for (let k = 0; k < count; k++) {
        out.push({ at: k * dur / count, type: 'hit', block, hand: k % 2 ? other : own, amp: amp * (cresc ? 0.3 + 0.62 * k / (count - 1) : 0.58) * (0.93 + 0.14 * lib.rand()) });
      }
    } else out.push({ at: 0, type: 'hit', block, hand: own, amp });
    return out;
  }
  const tech = e => {
    const which = e.mods.has('lo') ? 'Low' : 'High';
    return e.mods.has('roll') ? 'Roll · ' + which.toLowerCase() : e.mods.has('fl') ? 'Flam · ' + which.toLowerCase() : e.mods.has('dr') ? 'Drag · ' + which.toLowerCase() : which;
  };

  // ---------- the sound ----------
  // A woodblock is a slab of hardwood with a slit: a short, hollow "tock" at one clear pitch, gone in a tenth of a
  // second. The two blocks here are a fifth apart.
  function voice(lib) {
    const make = f0 => {
      const d = lib.data(0.4);
      lib.sine(d, f0, 1, 0.042, { phase: 0 });
      lib.sine(d, f0 * 2.71, 0.32, 0.017);
      lib.sine(d, f0 * 5.15, 0.14, 0.007);
      lib.level(d, 1);
      lib.mix(d, lib.layer(0.2, c => lib.noise(c, 1, 0.012, { f: f0 * 1.02, q: 9 })), 0.35);   // the air in the slit
      lib.mix(d, lib.layer(0.05, c => lib.noise(c, 1, 0.0025, { f: 3200, q: 1 })), 0.4);       // the stick landing
      return lib.buffer(d, 0.9);
    };
    const buf = { lo: make(800), hi: make(1200) };
    return {
      stroke(s, t) {                     // the two sticks are never quite alike
        lib.fire(buf[s.block], t, { gain: s.amp, rate: (s.hand === 'L' ? 1 : 1.006) * (0.997 + 0.006 * lib.rand()) });
      },
    };
  }

  // ---------- the picture ----------
  // Two blocks on a padded rail, the big low one on the left; two rubber-headed mallets above them.
  const LEAD = 45;                       // ms: the picture is told about a stroke this long before it sounds
  const HOME = { L: 88, R: 228 };        // where each mallet's head rests (x)
  const SPOT = { lo: { L: 78, R: 120 }, hi: { L: 206, R: 238 } };   // where each one lands on each block

  function art(svg) {
    const block = (id, x, y, w, h) => {  // a block seen a little from above: its front (with the slit), its top and one end
      const top = `${x},${y} ${x + w},${y} ${x + w + 12},${y - 18} ${x + 12},${y - 18}`, end = `${x + w},${y} ${x + w + 12},${y - 18} ${x + w + 12},${y + h - 18} ${x + w},${y + h}`;
      return `<g data-pad="${id}">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#wbFront)" stroke="#4a2409" stroke-width="1.6"/>
          <polygon points="${top}" fill="url(#wbTop)" stroke="#4a2409" stroke-width="1.6" stroke-linejoin="round"/>
          <polygon points="${end}" fill="#6a3716" stroke="#4a2409" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M${x + 6},${y + h * 0.62} q${w * 0.3},-5 ${w * 0.55},0 t${w * 0.38},-2 M${x + 8},${y + h * 0.82} q${w * 0.35},4 ${w * 0.8},-1" fill="none" stroke="#5a2d10" stroke-width="1" opacity=".45"/>
          <rect x="${x + 7}" y="${y + 9}" width="${w - 14}" height="7.5" rx="3.7" fill="#1a0c05"/>
          <path d="M${x + 9},${y + 15.4} H${x + w - 9}" stroke="#c98950" stroke-width="1" opacity=".55"/>
          <g class="glow ${id}" opacity="0" fill="#f6f9c9" style="pointer-events:none">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><polygon points="${top}"/><polygon points="${end}"/>
          </g>
          <g class="knock ${id}" opacity="0" fill="none" stroke="#66751f" stroke-width="3" stroke-linecap="round" style="pointer-events:none">
            <path d="M${x - 6},${y - 12} l-11,-9 M${x + w + 22},${y - 26} l11,-9 M${x + w / 2 + 6},${y - 40} v-13"/>
          </g>
        </g>`;
    };
    const mallet = (hand, hx, hy, ex, ey) => `<g class="mallet ${hand}" style="pointer-events:none">
        <path d="M${hx},${hy} L${ex},${ey}" stroke="#7a5a2e" stroke-width="7.6" stroke-linecap="round"/>
        <path d="M${hx},${hy} L${ex},${ey}" stroke="#e2c08a" stroke-width="5.4" stroke-linecap="round"/>
        <path d="M${hx - 1.2},${hy} L${ex - 1.2},${ey}" stroke="#fff3d6" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>
        <circle cx="${hx}" cy="${hy}" r="11.5" fill="url(#wbRubber)" stroke="#16181c" stroke-width="1.4"/>
      </g>`;
    svg.innerHTML = `
      <defs>
        <linearGradient id="wbFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9672f"/><stop offset=".55" stop-color="#96501f"/><stop offset="1" stop-color="#733a14"/></linearGradient>
        <linearGradient id="wbTop" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d28a4c"/><stop offset="1" stop-color="#e2a468"/></linearGradient>
        <linearGradient id="wbSteel" x1="0" x2="1"><stop offset="0" stop-color="#626b76"/><stop offset=".35" stop-color="#dfe5ea"/><stop offset=".7" stop-color="#a3adb7"/><stop offset="1" stop-color="#555e68"/></linearGradient>
        <radialGradient id="wbRubber" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#7b8591"/><stop offset=".45" stop-color="#3a4049"/><stop offset="1" stop-color="#1b1e23"/></radialGradient>
      </defs>
      <!-- the stand: a post, a clamp and the padded rail the blocks sit on -->
      <rect x="145" y="236" width="12" height="104" fill="url(#wbSteel)" stroke="#4d565f" stroke-width="1"/>
      <rect x="136" y="246" width="30" height="20" rx="4" fill="#2b2f36" stroke="#16181c" stroke-width="1.2"/>
      <path d="M166,256 H178" stroke="#4d565f" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="183" cy="256" rx="4.5" ry="8.5" fill="#3a3f47" stroke="#16181c" stroke-width="1.2"/>
      <rect x="16" y="228" width="272" height="11" rx="5" fill="#2b2f36" stroke="#16181c" stroke-width="1.2"/>
      <rect x="28" y="224.5" width="126" height="5" rx="2" fill="#5b616b"/><rect x="174" y="224.5" width="92" height="5" rx="2" fill="#5b616b"/>
      ${block('lo', 30, 176, 122, 50)}
      ${block('hi', 176, 186, 88, 40)}
      <g font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="13" text-anchor="middle" fill="#47530f">
        <text x="91" y="262">Low</text><text x="222" y="262">High</text>
      </g>
      ${mallet('L', HOME.L, 128, 38, 20)}
      ${mallet('R', HOME.R, 138, 278, 30)}`;
    const el = { L: svg.querySelector('.mallet.L'), R: svg.querySelector('.mallet.R') };
    const at = { L: 0, R: 0 };           // how far across each mallet has moved (x)
    let timers = [];
    const move = (hand, dx, dy, ms, ease) => { el[hand].style.transition = `transform ${ms}ms ${ease}`; el[hand].style.transform = `translate(${dx}px, ${dy}px)`; };
    return {
      stroke(s) {
        const hand = s.hand, dx = SPOT[s.block][hand] - HOME[hand];
        at[hand] = dx;
        move(hand, dx, 30, LEAD, 'ease-in');
        timers.push(setTimeout(() => {
          move(hand, dx, 0, 150, 'ease-out');
          const glow = svg.querySelector('.glow.' + s.block), knock = svg.querySelector('.knock.' + s.block);
          glow.getAnimations().forEach(a => a.cancel());
          glow.animate([{ opacity: 0.3 + 0.5 * s.amp }, { opacity: 0 }], { duration: 240, easing: 'ease-out' });
          knock.getAnimations().forEach(a => a.cancel());
          knock.animate([{ opacity: Math.min(1, 0.3 + 0.8 * s.amp) }, { opacity: 0 }], { duration: 200, easing: 'ease-out' });
        }, LEAD));
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        ['L', 'R'].forEach(hand => { at[hand] = 0; move(hand, 0, 0, 260, 'ease-out'); });
      },
    };
  }

  OrchestraPercussion.start({
    id: 'woodblocks', name: 'Woodblocks', tempo: 84, staff: 2,
    rhythms: RHYTHMS, strokes, tech, voice, art,
    pads: [
      { id: 'lo', label: 'Low', key: 'z', mods: ['lo'] },
      { id: 'hi', label: 'High', key: 'x', mods: ['hi'] },
    ],
    legend: [
      'The <b>top line</b> is the high block and the <b>bottom line</b> is the low block.',
      'A <b>tiny note</b> with a slash is a flam: a soft tap just before the note. <b>Two tiny notes</b> are a drag: two soft bounces before it.',
      '<b>Three slashes</b> through a stem are a roll: the sticks take turns so fast it sounds like one long note. <b>&gt;</b> is an accent: play that note louder.',
    ],
    about: [
      'A woodblock is a block of hardwood with a slit cut into it; the hollow gives it a bright, dry “tock”. Orchestras often set up two, one high and one low, and play them with hard rubber or wooden mallets.',
      'Listen for the woodblock ticking away in Leroy Anderson’s “The Syncopated Clock”.',
    ],
  });
})();
