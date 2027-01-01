// Virtual Snare Drum: its picture, its sound, the ways it can be set up, and its ten rhythms.
// The page's frame is index.html; what all the orchestra's percussion share (reading and drawing a rhythm, playing
// it in time, the buttons and settings) is orchestra-percussion.js. How a rhythm is written is explained at the top
// of that file. The 3D model, behind the 3D button, is percussion-3d/perc-snare-drum.js.
//
// What is different here: the drum can be SET UP in different ways, and each changes its sound.
//   snares   on or off: the lever on the shell (the strainer) pulls a band of curled wires against the bottom head,
//            or drops them clear of it. On = the bright rattle; off = a plain drum, a little like a tom-tom.
//   tension  how tightly the wires are pulled (the knob on the strainer): loose rattles on, tight is short and crisp
//   tune     how tight the top head is (the rods round the hoop): lower and deeper, or higher and sharper
//   mute     a cloth laid on the head: it takes away the ring
//   brushes  played with two wire brushes, not sticks: soft taps, and long notes swept across the head
// And it is struck in different places: the middle, near the edge, on the metal rim, head and rim together (a rim
// shot), or with the stick lying across the drum (cross-stick). The rhythms show each of these off.
//
// HOW THE DRUM IS SET IS ALWAYS THE PLAYER'S CHOICE. No rhythm switches the snares, picks up the brushes or moves a
// slider: every rhythm plays on the drum as it stands, and its words only suggest what to try. (There were once two
// rhythms that threw the lever themselves, "snares off". They confused people, and are gone: do not bring them back.)
(function () {
  'use strict';

  // ---------- the drum as it is set ----------
  // The wires' tension and the head's tuning are kept (this browser only). Snares on, no mute and sticks in the
  // hands is how the drum always opens: that is its own sound.
  const STORE_KEY = 'virtual-snare-drum-drum';
  const TUNE_MIN = -4, TUNE_MAX = 4;     // half steps below and above where the head opens
  const drum = { snares: true, tension: 0.5, tune: 0, mute: false, brushes: false };
  try {
    const t = JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    if (typeof t.tension === 'number' && t.tension >= 0 && t.tension <= 1) drum.tension = t.tension;
    if (Number.isInteger(t.tune) && t.tune >= TUNE_MIN && t.tune <= TUNE_MAX) drum.tune = t.tune;
  } catch (e) { /* private window */ }
  const saveDrum = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify({ tension: drum.tension, tune: drum.tune })); } catch (e) { /* private window */ } };
  const tensionWord = () => { const t = drum.tension; return t < 0.18 ? 'loose' : t < 0.43 ? 'fairly loose' : t < 0.58 ? 'medium' : t < 0.83 ? 'fairly tight' : 'tight'; };
  const tuneWord = () => { const t = drum.tune; return t <= -3 ? 'low' : t < 0 ? 'fairly low' : t === 0 ? 'medium' : t < 3 ? 'fairly high' : 'high'; };

  // ---------- the rhythms: five in 4/4, five in 6/8, easy first ----------
  // where it is struck:  (nothing) the middle   ed near the edge   rm on the rim   rs rim shot   xs cross-stick
  // how:  roll = a buzz roll   op = an open roll (two notes a stick)   fl flam   dr drag   ru ruff   > accent
  // words only (they change nothing by themselves): edge, mid, bz
  // `tip` is what is said under the picture with sticks in the hands, `brush` with brushes: the same written notes
  // mean something a little different for a brush (a roll is swept, a rim shot is a slap).
  const RHYTHMS = [
    { meter: '4/4', name: 'March', notes: 'q q e e q',
      tip: 'The snare drum’s own sound. Under the drum lie the snares, a band of curled wires: every stroke makes them rattle against the bottom head. Now press the lever (or S) and play it again without them.',
      brush: 'The same march, whispered: each note is a tap from a fan of thin wires, not from the tip of a stick. The snares still answer every tap. Press the lever (or S) to hear the brushes without them.' },
    { meter: '4/4', name: 'Long notes, short notes', notes: 'q/roll q/> q/roll q/>',
      tip: 'A drum’s note is over at once, so with sticks a long note has to be a roll: three slashes on the stem. Now pick up the brushes (under the drum, or W) and play it again: a brush can make a long note by itself.',
      brush: 'With a brush a long note is a sweep: the wires are drawn across the head with a swish. Swish, tap, swish, tap: the sound of a slow jazz song. Put the brushes down (W) and the long notes are rolls again.' },
    { meter: '4/4', name: 'Flam, drag, ruff', notes: 'q/fl e e q/dr q/ru,>',
      tip: 'Three ways to make a note fatter, with tiny notes just before it: a flam (one soft tap from the other stick), a drag (two bounced taps) and a ruff (three).',
      brush: 'The same three with brushes: the tiny notes are soft taps of the wires just before the main one. A flam has one, a drag two, a ruff three.' },
    { meter: '4/4', name: 'Two kinds of roll', notes: 'q./roll,bz e/> q./op e/>',
      tip: 'First a buzz roll: each stick is pressed into the head and bounces many times, so the strokes melt into one long sound. Then an open roll: each stick bounces exactly twice (right right, left left), and you can hear every note.',
      brush: 'A brush cannot buzz: its wires do not bounce as a stick does. So the first roll is swept, back and forth across the head, and the open roll is quick soft taps, two from each brush.' },
    { meter: '4/4', name: 'Roll to a rim shot', notes: 'h./roll,cresc q/rs,>',
      tip: 'A buzz roll that grows, then a rim shot (R.S.): the stick hits the head and the metal rim at the same instant. It is the loudest crack the drum can make.',
      brush: 'A sweep that grows, back and forth, then the brush is slapped down flat on the head and the rim together: the loudest sound a brush can make, and still far softer than a stick’s rim shot.' },
    { meter: '6/8', name: 'Six-eight march', notes: 'q e q e',
      tip: 'Long, short, long, short: a march in 6/8. Try it with the snare wires loose, then tight (the slider under the drum): loose wires rattle on after each note, tight ones are short and crisp.',
      brush: 'Long, short, long, short, in soft taps. The snare wires answer a brush too: try them loose, then tight (the slider under the drum).' },
    { meter: '6/8', name: 'On the rim', notes: 'e/rm e/rm e/rm e e e/>',
      tip: 'A note written as an ✕ is played on the metal rim, not on the head: a dry click. Three clicks on the rim, then three notes on the head.',
      brush: 'A note written as an ✕ is played on the metal rim. With a brush that is a thin, tinny tick: wire on metal. Three on the rim, then three taps on the head.' },
    { meter: '6/8', name: 'From the edge to the centre', notes: 'e/ed,edge e/ed e/ed e/mid e e/>',
      tip: 'Near the edge the drum is quieter and thinner, and the head rings more: players go there for their softest notes. In the centre it is full and dry.',
      brush: 'Near the edge a brush tap is thin and light. In the centre it is fuller: there is more drum in it.' },
    { meter: '6/8', name: 'Rocking', notes: 'q/roll e q/roll e',
      tip: 'Long, short, long, short again, the long notes now little rolls. Pick up the brushes (W) and it turns into a lullaby. For a softer drum still, lay the mute on the head (M): a cloth that takes away its ring.',
      brush: 'A lullaby: each long note is one sweep across the head, each short one a tap. Softer still: lay the mute on the head (M), or switch the snares off (S).' },
    { meter: '6/8', name: 'Roll, flams and a shot', notes: 'q./roll,cresc e/fl,> e/fl,> e/rs,>',
      tip: 'A growing roll, two flams and a rim shot to finish. Try it with the head tuned high, then low (the slider under the drum): a tight head is sharp and bright, a slack one deep and fat.',
      brush: 'A growing sweep, two flams and a slap on head and rim to finish. Try the head tuned high, then low (the slider under the drum): with brushes the change is gentler, but it is there.' },
  ];

  // ---------- what one written note turns into ----------
  // Single strokes, each `at` seconds after the note begins, in a `zone` of the drum, with a hand. The sticks take
  // turns, the right one first in a bar. A buzz roll is a row of presses (zone 'press': one stick pressed into the
  // head, bouncing many times), the hands taking turns about twelve times a second.
  let prev = null;                       // the last stroke of the bar so far: { hand, at }
  let padHand = 'L';                     // strokes by hand take turns too
  const other = h => h === 'L' ? 'R' : 'L';
  const zoneOf = e => e.mods.has('rs') ? 'rimshot' : e.mods.has('rm') ? 'rim' : e.mods.has('xs') ? 'xs' : e.mods.has('ed') ? 'edge' : 'centre';
  // WITH BRUSHES every stroke is marked `brush` (its own sounds, the brushes in the picture), and a long note is
  // swept: a roll, and the two buttons that are Cross-stick and Buzz for sticks (Sweep and Stir for brushes). A
  // sweep is one brush, the left, drawn across the head and back, each way about a third of a second (zone 'sweep',
  // `len` seconds long, `back` on the way back); the right brush is left free for the taps.
  const swept = e => drum.brushes && (e.mods.has('roll') || (!!e.pad && (e.mods.has('xs') || e.mods.has('bz'))));
  function strokes(e, dur, amp, lib) {
    const brush = drum.brushes, sweep = swept(e), out = [];
    let zone = zoneOf(e);
    if (brush && zone === 'xs') zone = 'centre';
    if (!e.pad && prev && e.at <= prev.at) prev = null;      // a new bar (or a new rhythm): the right stick begins
    let hand = zone === 'xs' || sweep ? 'L' : e.pad ? (padHand = other(padHand)) : prev ? other(prev.hand) : 'R';
    if (zone === 'edge') amp *= 0.62;                         // nobody plays loud out at the edge
    if (zone === 'rimshot') amp = Math.min(1.12, amp * 1.2);
    const soft = (at, h, a) => out.push({ at, zone, hand: h, amp: amp * a });
    if (e.mods.has('fl')) soft(-0.034, other(hand), 0.3);
    if (e.mods.has('dr')) { soft(-0.064, other(hand), 0.24); soft(-0.031, other(hand), 0.3); }      // one stick, bounced twice
    if (e.mods.has('ru')) { soft(-0.09, other(hand), 0.24); soft(-0.06, hand, 0.27); soft(-0.031, other(hand), 0.31); }
    if (sweep) {
      const stir = !!e.pad && e.mods.has('bz'), long = e.pad ? (stir ? 1.05 : 0.4) : dur;
      const count = e.pad ? (stir ? 3 : 1) : Math.max(1, Math.round(long / 0.33)), cresc = e.mods.has('cresc');
      for (let k = 0; k < count; k++) {
        out.push({ at: k * long / count, zone: 'sweep', len: long / count, back: k % 2 === 1, hand,
          amp: amp * (cresc ? 0.3 + 0.8 * Math.pow(count > 1 ? k / (count - 1) : 1, 1.2) : 0.85) });
      }
    } else if (e.mods.has('roll')) {
      const count = Math.max(2, Math.round(dur * 12.5)), cresc = e.mods.has('cresc');
      for (let k = 0; k < count; k++) {
        out.push({ at: k * dur / count, zone: 'press', hand: k % 2 ? other(hand) : hand,
          amp: amp * (cresc ? 0.2 + 0.72 * Math.pow(k / (count - 1), 1.3) : 0.6) * (0.94 + 0.12 * lib.rand()) });
      }
    } else if (e.mods.has('op')) {       // right right, left left: about fifteen notes a second, the second of each pair a little softer
      const count = Math.max(4, 4 * Math.round(dur * 15 / 4));
      for (let k = 0; k < count; k++) {
        out.push({ at: k * dur / count, zone, hand: Math.floor(k / 2) % 2 ? other(hand) : hand, amp: amp * 0.64 * (k % 2 ? 0.8 : 1) * (0.96 + 0.08 * lib.rand()) });
      }
    } else out.push({ at: 0, zone: e.mods.has('bz') && !brush ? 'press' : zone, hand, amp });
    if (brush) out.forEach(s => { s.brush = true; });
    hand = out[out.length - 1].hand;
    if (!e.pad) prev = { hand, at: e.at };
    return out;
  }
  const WHERE = { centre: 'Centre', edge: 'Near the edge', rim: 'On the rim', rimshot: 'Rim shot', xs: 'Cross-stick' };
  const BRUSH = { centre: 'Brush tap', edge: 'Brush tap near the edge', rim: 'Brush on the rim', rimshot: 'Brush slap on head and rim', xs: 'Brush tap' };
  const tech = e => {
    const zone = zoneOf(e), off = drum.snares ? '' : ' · snares off';
    const grace = e.mods.has('fl') ? 'Flam' : e.mods.has('dr') ? 'Drag' : e.mods.has('ru') ? 'Ruff' : '';
    if (drum.brushes) {
      if (swept(e)) return (e.pad && e.mods.has('bz') ? 'Brush stir' : 'Brush sweep') + off;
      return (grace ? grace + ' with brushes' : e.mods.has('op') ? 'Quick brush taps' : BRUSH[zone]) + off;
    }
    const how = e.mods.has('roll') ? 'Buzz roll' : e.mods.has('op') ? 'Open roll' : e.mods.has('bz') ? 'Buzz' : grace;
    return (how ? how + (zone === 'centre' ? '' : ' · ' + WHERE[zone].toLowerCase()) : WHERE[zone]) + off;
  };

  // ---------- the sound ----------
  // Made of two parts, worked out once as numbers (no recordings):
  //   THE HEAD. A drum head rings in many ways at once, none of them in tune with another, which is why a drum has
  //   no clear note. Struck in the middle it mostly moves as a whole (a short, full "dum"); near the edge the ways it
  //   rings that leave the middle still come out instead (thinner, with a "boing" that lasts). On top: the click of
  //   the stick, and for the rim the ring of the metal hoop.
  //   THE WIRES. A hiss that the bottom head slaps out of the snares on every stroke.
  // Each stroke plays a head sound and, quietly or not, the wires. The wires go through one switch (snares on or
  // off) and one pair of filters (how tight they are) that every stroke shares, so the lever and the tension work at
  // once, even on notes already handed to the audio clock. Loose wires rattle on, dark and fat; tight ones are over
  // quickly and bright. The head's tuning is the speed its sound is played at. With the snares on, or a cloth on the
  // head, the head's own ring is cut short.
  //   BRUSHES. A brush is a fan of thin wires, with almost no weight. A tap is its wires landing one after another
  //   in a hundredth of a second ("tsh", where a stick says "tack"), with only a little of the head under it. A
  //   sweep is the wires drawn across the head's rough coating: a hiss for as long as the brush moves, loudest and
  //   brightest in the middle of the stroke, where the brush is quickest. The sweep shakes the head a little, so
  //   with the snares on some of it is passed on to the wires as well.
  let voiceApi = null;
  function voice(lib) {
    const F0 = 185, TAU = 2 * Math.PI;
    // (how many times the lowest way, how strong, how long it rings in seconds)
    const WHOLE = [[1, 1, 0.13], [2.296, 0.32, 0.075], [3.6, 0.13, 0.045]];             // the ways the middle moves
    const ACROSS = [[1.594, 1, 0.26], [2.136, 0.72, 0.22], [2.653, 0.46, 0.18], [2.918, 0.42, 0.16], [3.156, 0.3, 0.13],
      [3.501, 0.26, 0.11], [4.06, 0.18, 0.09], [4.6, 0.12, 0.07], [5.13, 0.08, 0.055]];   // the ways that leave it still
    const modes = (d, list, gain, short) => list.forEach(([r, a, tau]) => {
      if (gain > 0) lib.sine(d, F0 * r * (1 + 0.004 * (lib.rand() - 0.5)), a * gain, tau * (short || 1), { rise: 0.0006 });
    });
    const burst = (d, f, q, amp, tau, at) => lib.mix(d, lib.layer(Math.min(0.3, tau * 8 + 0.02), c => lib.noise(c, 1, tau, { f, q })), amp, at);
    const tones = (d, list, gain) => list.forEach(([f, a, tau]) => lib.sine(d, f, a * gain, tau, { rise: 0.0003 }));
    // the head, struck: how much of each kind of ring, how much stick
    const head = (whole, across, stick, short) => {
      const d = lib.data(1.1);
      modes(d, WHOLE, whole, short); modes(d, ACROSS, across, short);
      lib.level(d, 1);
      burst(d, 3600, 0.8, stick, 0.004);                       // the stick's tip on the coated head
      burst(d, F0 * 2.4, 1.1, 0.12 + 0.28 * whole, 0.016);     // the slap of the head itself
      return d;
    };
    const HOOP_RING = [[1420, 0.5, 0.04], [2130, 0.45, 0.032], [3170, 0.36, 0.024], [4250, 0.25, 0.017], [5630, 0.16, 0.012], [7100, 0.1, 0.009]];
    const rimshot = () => { const d = head(0.95, 0.9, 0.5); tones(d, HOOP_RING, 0.85); burst(d, 2600, 0.7, 0.9, 0.012); return d; };
    const rim = () => {                  // the tip of the stick on the metal hoop: a dry click, the hoop's own short ring
      const d = lib.data(0.4);
      tones(d, [[1650, 0.6, 0.03], [2480, 0.5, 0.022], [3720, 0.35, 0.015], [5200, 0.2, 0.01], [930, 0.3, 0.012]], 1);
      lib.level(d, 1);
      burst(d, 5200, 0.8, 0.7, 0.003);
      modes(d, ACROSS, 0.04);
      return d;
    };
    const cross = () => {                // the stick laid across, its shaft tapped on the rim: hollow and woody
      const d = lib.data(0.5);
      tones(d, [[640, 1, 0.03], [1130, 0.5, 0.02], [1890, 0.3, 0.012]], 1);
      lib.level(d, 1);
      burst(d, 2400, 1.5, 0.6, 0.006);
      modes(d, ACROSS, 0.07); modes(d, WHOLE, 0.1, 0.5);
      return d;
    };
    // a stick pressed into the head bounces: quicker and quicker, softer and softer
    const BOUNCES = [];
    for (let k = 0, t = 0, gap = 0.021, a = 1; k < 9; k++, t += gap, gap *= 0.9, a *= 0.84) BOUNCES.push([t, a]);
    const press = () => {
      const one = head(1, 0.2, 0.5, 0.4), d = lib.data(1.1);
      BOUNCES.forEach(([t, a]) => lib.mix(d, one, a, t));
      return d;
    };
    // the wires: hiss in four bands, growling at the head's own speed for the first moment
    const hiss = (seconds, tau) => {
      const d = lib.data(seconds);
      [[1900, 0.9, 0.55], [4300, 0.8, 1], [7600, 0.9, 0.8], [11500, 1, 0.45]].forEach(([f, q, a]) =>
        lib.mix(d, lib.layer(seconds, c => lib.noise(c, 1, tau, { f, q })), a));
      for (let i = 0; i < d.length; i++) { const t = i / lib.sr; d[i] *= 1 + 0.55 * Math.sin(TAU * F0 * t) * Math.exp(-t / 0.05); }
      return d;
    };
    const hissPress = () => {
      const one = lib.level(hiss(0.16, 0.022), 1), d = lib.data(0.4);
      BOUNCES.forEach(([t, a]) => lib.mix(d, one, a, t));
      return d;
    };

    // ----- the brushes -----
    // the wires of the fan land one after another, over `over` seconds, each a tiny bright tick
    const fan = (d, count, f0, spread, amp, tau, over) => {
      for (let k = 0; k < count; k++) burst(d, f0 + spread * lib.rand(), 0.9, amp * (0.6 + 0.4 * lib.rand()), tau * (0.7 + 0.6 * lib.rand()), 0.0004 + over * k / count);
    };
    const brushTap = (whole, across, hoop) => {
      const d = lib.data(0.8);
      modes(d, WHOLE, whole, 0.8); modes(d, ACROSS, across, 0.8);
      lib.level(d, 0.3);                                       // the head speaks, but softly
      fan(d, 8, 3800, 4200, 0.2, 0.006, 0.011);
      burst(d, 5600, 0.5, 0.5, 0.028);                         // the splash of the fan on the coated head
      if (hoop) tones(d, HOOP_RING, hoop);
      return d;
    };
    const brushRim = () => {             // wire on the metal hoop: thin and tinny
      const d = lib.data(0.3);
      tones(d, HOOP_RING, 0.5);
      lib.level(d, 0.55);
      fan(d, 7, 5200, 4500, 0.2, 0.004, 0.009);
      modes(d, ACROSS, 0.03);
      return d;
    };
    // the wires drawn across the coating: a steady hiss (it goes round and round under a sweep), never quite even,
    // because the wires catch and let go
    const scratch = () => {
      const seconds = 3.2, d = lib.data(seconds);
      [[1500, 0.7, 0.3], [3100, 0.8, 0.8], [5200, 0.9, 1], [8200, 1, 0.65], [11500, 1.1, 0.28]].forEach(([f, q, a]) =>
        lib.mix(d, lib.layer(seconds, c => lib.noise(c, 1, 1e4, { f, q })), a));
      for (let i = 0, g = 1, to = 1; i < d.length; i++) { if (i % 330 === 0) to = 0.72 + 0.56 * lib.rand(); g += (to - g) * 0.006; d[i] *= g; }
      return d;
    };

    const buf = {
      centre: lib.buffer(head(1, 0.24, 0.5), 0.52), edge: lib.buffer(head(0.38, 0.8, 0.6), 0.47), rimshot: lib.buffer(rimshot(), 0.54),
      rim: lib.buffer(rim(), 0.45), xs: lib.buffer(cross(), 0.52), press: lib.buffer(press(), 0.38),
      bcentre: lib.buffer(brushTap(0.9, 0.25, 0), 0.34), bedge: lib.buffer(brushTap(0.3, 0.7, 0), 0.3),
      brimshot: lib.buffer(brushTap(1, 0.5, 0.3), 0.44), brim: lib.buffer(brushRim(), 0.3),
    };
    const scratchBuf = lib.buffer(scratch(), 0.32, true);
    const wires = [0, 1, 2].map(() => lib.buffer(hiss(1, 0.6), 0.62));     // three, so no two strokes in a row are quite alike
    const wiresPress = lib.buffer(hissPress(), 0.55);
    // each zone: how loud its head sound is, how much it stirs the wires, how far a hard stroke bends the note
    // (the head stretches as it is hit), whether it follows the head's tuning, whether it is the head that rings
    const ZONES = {
      centre: { head: 1, wires: 1, bend: 0.04, tuned: 1, rings: true },
      edge: { head: 0.95, wires: 0.6, bend: 0.02, tuned: 1, rings: true },
      rimshot: { head: 1, wires: 1.05, bend: 0.05, tuned: 1, rings: true },
      rim: { head: 1, wires: 0.07, bend: 0, tuned: 0, rings: false },
      xs: { head: 1, wires: 0.1, bend: 0, tuned: 0.3, rings: false },
      press: { head: 0.9, wires: 1, bend: 0.015, tuned: 1, rings: true },
      // a brush stirs the wires far less than a stick does
      bcentre: { head: 1, wires: 0.5, bend: 0.01, tuned: 1, rings: true },
      bedge: { head: 0.95, wires: 0.32, bend: 0, tuned: 1, rings: true },
      brimshot: { head: 1, wires: 0.75, bend: 0.02, tuned: 1, rings: true },
      brim: { head: 1, wires: 0.05, bend: 0, tuned: 0, rings: false },
    };
    const rateOf = z => Math.pow(2, drum.tune * z.tuned / 12);
    const wireTau = () => 0.17 * Math.pow(0.27, drum.tension);     // seconds: loose 0.17, tight 0.046

    // what every stroke on one output shares: the snares' switch and the wires' two filters
    const chains = [], voices = [];
    function setChain(ch, now) {
      // (tight wires are over sooner, so they are let through a little louder: crisp, not faint)
      const on = drum.snares ? 0.9 + 0.5 * drum.tension : 0, hp = 320 + 900 * drum.tension, lp = 7000 + 9000 * drum.tension;
      if (now == null) { ch.on.gain.value = on; ch.hp.frequency.value = hp; ch.lp.frequency.value = lp; return; }
      ch.on.gain.setTargetAtTime(on, now, 0.012); ch.hp.frequency.setTargetAtTime(hp, now, 0.03); ch.lp.frequency.setTargetAtTime(lp, now, 0.03);
    }
    function chainFor(out) {
      let ch = chains.find(c => c.out === out);
      if (ch) return ch;
      const ctx = lib.ctx;
      ch = { out, wires: ctx.createGain(), hp: ctx.createBiquadFilter(), lp: ctx.createBiquadFilter(), on: ctx.createGain() };
      ch.hp.type = 'highpass'; ch.hp.Q.value = 0.6; ch.lp.type = 'lowpass'; ch.lp.Q.value = 0.5;
      ch.wires.connect(ch.hp); ch.hp.connect(ch.lp); ch.lp.connect(ch.on); ch.on.connect(out);
      setChain(ch);
      chains.push(ch);
      if (chains.length > 4) chains.shift();        // (an old rhythm's, long finished)
      return ch;
    }
    // one sweep of a brush across the head, `s.len` seconds long
    function sweep(s, t) {
      const ctx = lib.ctx, out = lib.out, ch = chainFor(out), len = Math.max(0.12, s.len);
      t = Math.max(t, ctx.currentTime);
      const src = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), toWires = ctx.createGain();
      src.buffer = scratchBuf; src.loop = true;
      src.playbackRate.value = (0.96 + 0.08 * lib.rand()) * Math.pow(2, drum.tune / 30);    // (a tighter head hisses a little higher)
      lp.type = 'lowpass'; lp.Q.value = 0.7;
      const peak = s.amp * (drum.mute ? 0.8 : 1), mid = t + len * 0.48, end = t + len;
      lp.frequency.setValueAtTime(3000, t);
      lp.frequency.linearRampToValueAtTime(4400 + 6600 * Math.min(1, s.amp), mid);
      lp.frequency.linearRampToValueAtTime(3200, end);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak, mid);
      g.gain.linearRampToValueAtTime(peak * 0.34, end);          // it slows to turn round (the next sweep takes over), or to stop
      g.gain.setTargetAtTime(0, end, 0.035);
      toWires.gain.value = 0.5;
      src.connect(lp); lp.connect(g); g.connect(out); g.connect(toWires); toWires.connect(ch.wires);
      src.start(t, lib.rand() * 2.6);
      src.stop(end + 0.3);
      src.onended = () => { g.disconnect(); toWires.disconnect(); };
    }
    const api = {
      stroke(s, t) {
        if (s.zone === 'sweep') { sweep(s, t); return; }
        const key = s.brush ? (ZONES['b' + s.zone] ? 'b' + s.zone : 'bcentre') : ZONES[s.zone] ? s.zone : 'centre';
        const ctx = lib.ctx, out = lib.out, ch = chainFor(out), z = ZONES[key];
        t = Math.max(t, ctx.currentTime);
        const src = ctx.createBufferSource(), g = ctx.createGain();
        src.buffer = buf[key];
        const v = { src, t, z, amp: s.amp, own: (s.hand === 'L' ? 0.994 : 1) * (0.997 + 0.006 * lib.rand()) };   // the two sticks are never quite alike
        v.setRate = now => {
          const p = src.playbackRate, rate = v.own * rateOf(z);
          p.cancelScheduledValues(0);
          if (now == null || now < v.t) { p.setValueAtTime(rate * (1 + z.bend * v.amp), v.t); p.setTargetAtTime(rate, v.t + 0.004, 0.02); }
          else { p.setValueAtTime(p.value, now); p.setTargetAtTime(rate, now, 0.03); }
        };
        v.setRate();
        g.gain.setValueAtTime(s.amp * z.head * (drum.mute ? 0.86 : 1), t);
        // the cloth stops the head's ring almost at once; the snares against the bottom head shorten it too
        if (z.rings && drum.mute) g.gain.setTargetAtTime(0, t + 0.008, 0.04);
        else if (z.rings && drum.snares) g.gain.setTargetAtTime(0, t + 0.02, 0.2);
        src.connect(g); g.connect(out);
        src.start(t);
        voices.push(v);
        src.onended = () => { const i = voices.indexOf(v); if (i >= 0) voices.splice(i, 1); g.disconnect(); };
        // the wires (always played: the switch decides whether they are heard)
        const w = ctx.createBufferSource(), wg = ctx.createGain(), isPress = s.zone === 'press';
        w.buffer = isPress ? wiresPress : wires[Math.floor(lib.rand() * wires.length) % wires.length];
        w.playbackRate.value = 0.98 + 0.04 * lib.rand();
        wg.gain.setValueAtTime(z.wires * Math.pow(s.amp, 0.75), t);    // (a soft stroke still stirs them)
        const tau = wireTau() * (drum.mute ? 0.75 : 1);
        wg.gain.setTargetAtTime(0, t + (isPress ? 0.11 : 0.004 + 0.016 * (1 - drum.tension)), isPress ? tau * 0.6 : tau);
        w.connect(wg); wg.connect(ch.wires);
        w.start(t);
        w.onended = () => wg.disconnect();
      },
      // the lever, or the tension knob: every stroke's wires follow at once
      set() { if (lib.ctx) chains.forEach(ch => setChain(ch, lib.ctx.currentTime)); },
      // the head tuned: what is ringing, or waiting to sound, follows
      retune() {
        if (!lib.ctx) return;
        const now = lib.ctx.currentTime;
        voices.forEach(v => v.setRate(v.t <= now ? now : null));
      },
    };
    voiceApi = api;
    return api;
  }

  // ---------- the picture ----------
  // A concert snare drum on its stand, seen from a little above, turned so the strainer faces you: the plate on the
  // front of the shell with the lever that switches the snares on and off, the knob over it that sets how tight they
  // are, and the strap that runs down from it, under the bottom hoop, to the wires. The wires themselves are under
  // the drum, so beside it is a second, round picture: the drum from underneath, where they can be seen lying against
  // the bottom head (snares on) or hanging clear of it (snares off), and shaking when the drum is struck.
  // Press the head (its middle, or near its edge) or the hoop to play; press the lever, or the round picture, to
  // switch the snares.
  //
  // The drum is a cylinder seen from above: a point at angle phi round it (90° = the side nearest you), radius r
  // from its middle and h below the top head is drawn at (CX + r cos phi, HY + h + r K sin phi).
  const LEAD = 45;                       // ms: the picture is told about a stroke this long before it sounds
  const CX = 180, HY = 128, RX = 118, K = 0.36, RY = RX * K, SHELL = 100, BY = HY + SHELL;
  const HOOP = RX + 5, HK = HOOP * K;    // the metal hoops stand a little proud of the shell
  const LIFT = 38;                       // how far over the head the sticks wait
  const IX = 478, IY = 158, IR = 96;     // the round picture: the drum from underneath
  const PIVOT = [CX, 232];               // where the lever turns
  const n = v => Math.round(v * 10) / 10;
  const rad = a => a * Math.PI / 180;
  const onHoop = a => [CX + HOOP * Math.cos(rad(a)), HY - 5 + HK * Math.sin(rad(a))];
  // where each stick's tip rests (over this point of the head), and where it lands for each way of striking
  const HOME = { L: [CX - 24, HY - 2], R: [CX + 24, HY - 2] };
  const SPOT = {
    centre: { L: [CX - 12, HY + 3], R: [CX + 12, HY + 3] },
    edge: { L: [CX - 86, HY + 5], R: [CX + 86, HY + 5] },
    rimshot: { L: [CX - 46, HY - 4], R: [CX + 46, HY - 4] },
    rim: { L: onHoop(157), R: onHoop(23) },
    xs: { L: [CX + 12, HY + 3], R: [CX + 12, HY + 3] },
  };
  SPOT.press = SPOT.centre;
  const FLAT = -28.7;                    // degrees: the left stick turned to lie across the drum (cross-stick)
  // a brush's sweep: from the first x to the second across the head (and back again), along the line y = SWEEP_Y
  const SWEEP = { L: [CX - 70, CX + 8], R: [CX + 70, CX - 8] }, SWEEP_Y = HY + 5;
  const LEAN = { L: -9, R: 9 };          // degrees: a sweeping brush is laid a little flatter

  function drawing(o) {
    o = o || {};
    const id = o.id || 'sd', full = !o.lite, stand = o.stand !== false;
    // the front of a hoop: a band `h` high whose top edge is the near half of an ellipse at height y
    const band = (y, h, R) => `M${n(CX - R)},${n(y)} A${n(R)},${n(R * K)} 0 0 0 ${n(CX + R)},${n(y)} v${h} A${n(R)},${n(R * K)} 0 0 1 ${n(CX - R)},${n(y + h)} Z`;
    const arc = (y, R) => `M${n(CX - R)},${n(y)} A${n(R)},${n(R * K)} 0 0 0 ${n(CX + R)},${n(y)}`;

    // the stand: a tripod, a tube, and a basket of three arms whose rubber grips hold the bottom hoop
    const grips = [30, 150].map(a => [CX + (HOOP + 2) * Math.cos(rad(a)), BY + 5 + (HOOP + 2) * K * Math.sin(rad(a))]);
    const leg = (x, y) => `<path d="M${CX},318 L${x},${y}" stroke="#17191d" stroke-width="6.5" stroke-linecap="round"/><path d="M${CX},317 L${x},${y - 1}" stroke="#6b737d" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="${x + (x < CX ? -2 : 2)}" cy="${y + 2}" rx="8" ry="4" fill="#0e0f12"/>`;
    const standArt = !stand ? '' : `
      <ellipse cx="${CX}" cy="341" rx="100" ry="6.5" fill="#000" opacity=".12"/>
      <path d="M${CX},320 L${CX + 18},329" stroke="#2b2f36" stroke-width="5.5" stroke-linecap="round"/><ellipse cx="${CX + 20}" cy="331" rx="6" ry="3" fill="#0e0f12"/>
      ${grips.map(([x, y]) => `<path d="M${CX},292 L${n(x)},${n(y)}" stroke="#17191d" stroke-width="6.5" stroke-linecap="round"/><path d="M${CX},291 L${n(x)},${n(y - 1)}" stroke="#7c8691" stroke-width="1.5" stroke-linecap="round"/>`).join('')}
      <rect x="${CX - 5}" y="292" width="10" height="28" fill="url(#${id}Steel)" stroke="#4d565f" stroke-width="1"/>
      <rect x="${CX - 10.5}" y="284" width="21" height="13" rx="3.5" fill="#23262c" stroke="#0e0f12" stroke-width="1"/>
      <path d="M${CX + 10.5},290.5 h7" stroke="#4d565f" stroke-width="3" stroke-linecap="round"/><ellipse cx="${CX + 20}" cy="290.5" rx="3.6" ry="6.2" fill="#3a3f47" stroke="#16181c" stroke-width="1"/>
      ${leg(CX - 74, 337)}${leg(CX + 74, 337)}
      <rect x="${CX - 8.5}" y="311" width="17" height="11" rx="3" fill="#23262c" stroke="#0e0f12" stroke-width="1"/>`;

    // the tension rods round the drum, each through its lug on the shell
    const SEEN = [0, 36, 72, 108, 144, 180];
    const rods = SEEN.map(a => {
      const c = Math.cos(rad(a)), s = Math.sin(rad(a)), x = CX + (RX + 2.5) * c, mid = HY + SHELL / 2 + (RX + 2.5) * K * s;
      const top = HY + 6 + HK * s, bot = BY - 5 + HK * s;
      return `<path d="M${n(x)},${n(top)} V${n(bot)}" stroke="#4d565f" stroke-width="2.6"/><path d="M${n(x)},${n(top)} V${n(bot)}" stroke="#e3e8ec" stroke-width="1.2"/>
        <rect x="${n(x - 4.6)}" y="${n(mid - 16)}" width="9.2" height="32" rx="3.4" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1"/>
        <path d="M${n(x - 2.6)},${n(mid - 4)} h5.2 M${n(x - 2.6)},${n(mid + 4)} h5.2" stroke="#5b646e" stroke-width=".9"/>`;
    }).join('');
    // (their square heads stand on the hoop's ears, outside it, where a drum key turns them)
    const bolts = SEEN.map(a => {
      const x = CX + (HOOP + 2) * Math.cos(rad(a)), y = HY - 5 + (HOOP + 2) * K * Math.sin(rad(a));
      return `<rect x="${n(x - 4.6)}" y="${n(y + 4)}" width="9.2" height="5" rx="1.4" fill="#aab3bc" stroke="#3d444c" stroke-width=".9"/><rect x="${n(x - 2.9)}" y="${n(y - 1.6)}" width="5.8" height="6" rx="1" fill="#e6ebef" stroke="#3d444c" stroke-width=".9"/>`;
    }).join('');
    const grain = [16, 31, 47, 62, 78, 91].map((h, i) => `<path d="${arc(HY + h, RX)}" fill="none" stroke="#5a3210" stroke-width="${i % 2 ? 0.7 : 1}" opacity="${i % 2 ? 0.2 : 0.13}"/>`).join('');
    const gripArt = !stand ? '' : grips.map(([x, y], i) => `<rect x="${n(x - 5.5)}" y="${n(y - 12)}" width="11" height="15" rx="3.5" fill="#17191d" stroke="#0e0f12" stroke-width="1" transform="rotate(${i ? 14 : -14} ${n(x)} ${n(y)})"/>`).join('');

    // the strainer, on the front of the shell: the lever up = snares on
    const strainer = `<g ${full ? 'data-lever="1" class="sd-strainer" style="cursor:pointer"' : ''}>
        ${full ? `<title></title><rect x="${CX - 20}" y="180" width="54" height="104" fill="transparent"/>` : ''}
        <!-- the strap that runs down to the wires, and the clamp that holds it (both drop when the lever is thrown) -->
        <g class="sd-clamp" style="transition: transform .16s ease-out">
          <path d="M${CX - 6.5},255 V277 q0,3.4 2.6,3.4 h7.8 q2.6,0 2.6,-3.4 V255 Z" fill="#a9c9ea" stroke="#4f78a6" stroke-width="1" opacity=".94"/>
          <path d="M${CX - 3},258 V277" stroke="#e7f1fb" stroke-width="1.4" opacity=".8"/>
          <rect x="${CX - 9.5}" y="247" width="19" height="10.5" rx="2.2" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1"/>
          <circle cx="${CX - 4.5}" cy="252.2" r="1.5" fill="#3d444c"/><circle cx="${CX + 4.5}" cy="252.2" r="1.5" fill="#3d444c"/>
        </g>
        <rect x="${CX - 11.5}" y="198" width="23" height="52" rx="3.6" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1.2"/>
        <rect x="${CX - 6.5}" y="204" width="13" height="40" rx="2.6" fill="#7c8691" opacity=".5"/>
        <!-- the knob that sets how tight the wires are -->
        <rect x="${CX - 2.6}" y="192" width="5.2" height="7" fill="#7c8691" stroke="#3d444c" stroke-width=".8"/>
        <rect x="${CX - 9}" y="183" width="18" height="10.5" rx="2.8" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1"/>
        <path d="${[-5.4, -2.7, 0, 2.7, 5.4].map(d => `M${CX + d},184.6 v7.3`).join(' ')}" stroke="#5b646e" stroke-width=".85"/>
        <g class="sd-lever" style="transform-origin: ${PIVOT[0]}px ${PIVOT[1]}px; transition: transform .2s cubic-bezier(.3, 1.4, .5, 1)">
          <rect x="${CX - 3.7}" y="204" width="7.4" height="32" rx="3.7" fill="#e3e8ec" stroke="#3d444c" stroke-width="1.1"/>
          <ellipse cx="${CX}" cy="204.5" rx="7.6" ry="6.6" fill="#1d2025" stroke="#0e0f12" stroke-width="1"/>
          <ellipse cx="${CX - 1.8}" cy="202.8" rx="3.1" ry="2" fill="#7c8691" opacity=".7"/>
        </g>
        <circle cx="${PIVOT[0]}" cy="${PIVOT[1]}" r="3.3" fill="#9aa3ad" stroke="#3d444c" stroke-width="1"/>
      </g>`;

    // a cloth laid on the head, at the far side (the mute)
    const cl = (x, z) => `${n(CX + x)},${n(HY - 1 + z * K)}`;
    const cloth = !full ? '' : `<g class="sd-cloth" style="pointer-events:none; opacity:0; transition: opacity .2s">
        <polygon points="${cl(-36, -50)} ${cl(36, -50)} ${n(CX + 36)},${n(HY + 2.4 - 50 * K)} ${n(CX - 36)},${n(HY + 2.4 - 50 * K)}" fill="#222a3a"/>
        <polygon points="${cl(-33, -97)} ${cl(33, -97)} ${cl(36, -50)} ${cl(-36, -50)}" fill="#46536e" stroke="#222a3a" stroke-width="1.1" stroke-linejoin="round"/>
        <polygon points="${cl(-29, -92)} ${cl(29, -92)} ${cl(31.5, -55)} ${cl(-31.5, -55)}" fill="none" stroke="#9fb0d0" stroke-width=".8" stroke-dasharray="2.2 2.2" opacity=".75"/>
        <path d="M${cl(0, -97)} L${cl(0, -50)}" stroke="#2f394e" stroke-width="1.1"/>
      </g>`;

    // a drumstick: a long hickory shaft that narrows to a neck and an acorn tip
    const stick = hand => {
      const [hx, hy] = HOME[hand], tx = hx, ty = hy - LIFT, bx = tx + (hand === 'L' ? -118 : 118), by = ty - 74;
      const len = Math.hypot(bx - tx, by - ty), ux = (bx - tx) / len, uy = (by - ty) / len, px = -uy, py = ux;
      const pair = (s, w) => [[tx + ux * s + px * w, ty + uy * s + py * w], [tx + ux * s - px * w, ty + uy * s - py * w]];
      const [a1, a2] = pair(4, 1.4), [b1, b2] = pair(26, 2.9), [c1, c2] = pair(len, 3.3), pt = p => `${n(p[0])},${n(p[1])}`;
      const wood = `<polygon points="${[a1, b1, c1, c2, b2, a2].map(pt).join(' ')}" fill="#e2c28a" stroke="#8a6a36" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M${n(tx + ux * 26 - px * 0.9)},${n(ty + uy * 26 - py * 0.9)} L${n(bx - ux * 3 - px * 0.9)},${n(by - uy * 3 - py * 0.9)}" stroke="#fff4d8" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>
          <ellipse cx="${n(tx)}" cy="${n(ty)}" rx="5.6" ry="4.1" transform="rotate(${n(Math.atan2(uy, ux) * 180 / Math.PI)} ${n(tx)} ${n(ty)})" fill="#ecd4a6" stroke="#8a6a36" stroke-width="1.1"/>`;
      if (!full) return `<g class="sd-stick ${hand}" style="pointer-events:none; transform-origin: ${n(tx)}px ${n(ty)}px">${wood}</g>`;
      // the same hand's wire brush, drawn in the same place (only one of the two is shown): a fan of thin wires out
      // of a metal sleeve, a rubber handle, and the loop of the rod that pulls the wires back into the handle
      const FAN = 13, SLEEVE = 37;
      let fanned = '';
      for (let k = 0; k < FAN; k++) {
        const w = -14 + 28 * k / (FAN - 1), [e1] = pair(Math.abs(w) * 0.17, w), [f1] = pair(SLEEVE, w * 0.08);
        fanned += `M${pt(f1)} L${pt(e1)} `;
      }
      const [s1, s2] = pair(SLEEVE - 3, 2.3), [g1, g2] = pair(SLEEVE + 11, 3.3), [h1, h2] = pair(len - 4, 3.9);
      const [r1] = pair(len + 4.5, 0), [lit1] = pair(SLEEVE + 14, -1.3), [lit2] = pair(len - 8, -1.3);
      const bands = [0.2, 0.4, 0.6, 0.8].map(u => { const [m1, m2] = pair(SLEEVE + 11 + (len - SLEEVE - 15) * u, 3.7); return `M${pt(m1)} L${pt(m2)}`; }).join(' ');
      const brush = `<path d="${fanned}" fill="none" stroke="#4d565f" stroke-width="1.5" stroke-linecap="round"/>
          <path d="${fanned}" fill="none" stroke="#eef1f4" stroke-width=".65" stroke-linecap="round"/>
          <circle cx="${n(r1[0])}" cy="${n(r1[1])}" r="3.4" fill="none" stroke="#9aa3ad" stroke-width="1.6"/>
          <polygon points="${[g1, h1, h2, g2].map(pt).join(' ')}" fill="#22262c" stroke="#0e0f12" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="${bands}" stroke="#0e0f12" stroke-width="1" opacity=".8"/>
          <path d="M${pt(lit1)} L${pt(lit2)}" stroke="#7c8691" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
          <polygon points="${[s1, g1, g2, s2].map(pt).join(' ')}" fill="#c9d0d7" stroke="#3d444c" stroke-width="1" stroke-linejoin="round"/>`;
      return `<g class="sd-stick ${hand}" style="pointer-events:none; transform-origin: ${n(tx)}px ${n(ty)}px">
          <g class="sd-wood">${wood}</g>
          <g class="sd-brush" style="display:none">${brush}</g>
        </g>`;
    };

    // the drum from underneath: the bottom head, the wires across it, their straps out through the hoop
    const coil = () => { let out = ''; for (let k = 0; k < 16; k++) { let d = `M${IX - 62},${n(IY - 24.75 + 3.3 * k)} q1,-1.4 2,0`; for (let j = 1; j < 62; j++) d += ' t2,0'; out += `<path d="${d}"/>`; } return out; };
    const sans = `font-family="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"`;
    const under = !full ? '' : `<g class="sd-under" data-lever="1" style="cursor:pointer">
        <title></title>
        <path d="M${CX + 92},${BY + 28} Q${CX + 158},${BY + 80} ${IX - 90},${IY + 44}" fill="none" stroke="#9ca3af" stroke-width="1.7" stroke-dasharray="1 5.2" stroke-linecap="round"/>
        <text x="${IX}" y="${IY - IR - 13}" text-anchor="middle" ${sans} font-size="12.5" font-weight="700" fill="#4b5563">Underneath: the snares</text>
        <rect x="${IX + IR - 5}" y="${IY - 14}" width="18" height="28" rx="3.5" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1.1"/>
        <rect x="${IX - IR - 12}" y="${IY - 12}" width="17" height="24" rx="3.5" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1.1"/>
        <circle cx="${IX}" cy="${IY}" r="${IR}" fill="url(#${id}Hoop)" stroke="#3d444c" stroke-width="1.2"/>
        <circle cx="${IX}" cy="${IY}" r="${IR - 6.5}" fill="#59626c"/>
        <rect x="${IX - IR - 1}" y="${IY - 11}" width="10" height="22" fill="#59626c"/><rect x="${IX + IR - 9}" y="${IY - 11}" width="10" height="22" fill="#59626c"/>
        <circle cx="${IX}" cy="${IY}" r="${IR - 8}" fill="url(#${id}Thin)" stroke="#b9ae93" stroke-width=".8"/>
        <circle cx="${IX}" cy="${IY}" r="${IR - 15}" fill="none" stroke="#fffdf6" stroke-width="1.6" opacity=".6"/>
        <rect class="sd-wshadow" x="${IX - 66}" y="${IY - 30}" width="132" height="60" rx="4" fill="#1f2937" style="opacity:0; transition: opacity .18s"/>
        <g class="sd-wires" style="transition: transform .18s ease-out">
          <rect x="${IX - IR - 5}" y="${IY - 7}" width="${IR - 60}" height="14" fill="#a9c9ea" stroke="#4f78a6" stroke-width="1" opacity=".94"/>
          <rect x="${IX + 65}" y="${IY - 7}" width="${IR - 60}" height="14" fill="#a9c9ea" stroke="#4f78a6" stroke-width="1" opacity=".94"/>
          <g class="sd-shake">
            <g fill="none" stroke="#6f7a85" stroke-width="1.1">${coil()}</g>
            <g fill="none" stroke="#f4f6f8" stroke-width=".5" transform="translate(0 -.55)">${coil()}</g>
            <rect class="sd-wflash" x="${IX - 62}" y="${IY - 28}" width="124" height="56" rx="2" fill="var(--accent, #3b5b92)" opacity="0"/>
          </g>
          <rect x="${IX - 73}" y="${IY - 29}" width="12" height="58" rx="2.4" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1"/>
          <rect x="${IX + 61}" y="${IY - 29}" width="12" height="58" rx="2.4" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1"/>
        </g>
        <text class="sd-state" x="${IX}" y="${IY + IR + 24}" text-anchor="middle" ${sans} font-size="15" font-weight="800" fill="var(--accent-ink, #24406e)"></text>
        <text class="sd-says" x="${IX}" y="${IY + IR + 40}" text-anchor="middle" ${sans} font-size="11.5" font-weight="600" fill="#6b7280"></text>
      </g>`;

    return `<defs>
        <linearGradient id="${id}Wood" x1="0" x2="1"><stop offset="0" stop-color="#6b3e16"/><stop offset=".13" stop-color="#b06f2c"/><stop offset=".36" stop-color="#e6b26c"/><stop offset=".52" stop-color="#d49a52"/><stop offset=".82" stop-color="#a1632a"/><stop offset="1" stop-color="#633a14"/></linearGradient>
        <linearGradient id="${id}Shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1203" stop-opacity=".3"/><stop offset=".22" stop-color="#2a1203" stop-opacity="0"/><stop offset=".6" stop-color="#2a1203" stop-opacity="0"/><stop offset="1" stop-color="#2a1203" stop-opacity=".42"/></linearGradient>
        <linearGradient id="${id}Steel" x1="0" x2="1"><stop offset="0" stop-color="#626b76"/><stop offset=".35" stop-color="#e6ebef"/><stop offset=".7" stop-color="#a3adb7"/><stop offset="1" stop-color="#555e68"/></linearGradient>
        <linearGradient id="${id}Hoop" x1="0" x2="1"><stop offset="0" stop-color="#737d88"/><stop offset=".28" stop-color="#f4f6f8"/><stop offset=".52" stop-color="#b3bcc5"/><stop offset=".8" stop-color="#e6eaee"/><stop offset="1" stop-color="#656e78"/></linearGradient>
        <radialGradient id="${id}Head" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#f4f1e8"/><stop offset="1" stop-color="#dfd9c8"/></radialGradient>
        <radialGradient id="${id}Thin" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#fbf8ee"/><stop offset=".7" stop-color="#eee6cf"/><stop offset="1" stop-color="#d6cbab"/></radialGradient>
        <clipPath id="${id}In"><ellipse cx="${CX}" cy="${HY - 5}" rx="${RX + 0.5}" ry="${n(RY)}"/></clipPath>
      </defs>
      ${standArt}
      <!-- the shell -->
      <path d="M${CX - RX},${HY} V${BY} A${RX},${n(RY)} 0 0 0 ${CX + RX},${BY} V${HY} Z" fill="url(#${id}Wood)" stroke="#43240a" stroke-width="1.3"/>
      ${grain}
      <path d="M${CX - RX},${HY} V${BY} A${RX},${n(RY)} 0 0 0 ${CX + RX},${BY} V${HY} Z" fill="url(#${id}Shade)"/>
      <path d="M${CX - 62},${n(HY + 46)} V${n(BY + 28)}" stroke="#fff2dc" stroke-width="11" stroke-linecap="round" opacity=".2"/>
      <path d="M${CX - 66},${n(HY + 48)} V${n(BY + 24)}" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity=".4"/>
      <!-- the maker's badge, with the air hole in it -->
      <ellipse cx="${n(CX + RX * Math.cos(rad(54)))}" cy="${n(HY + 46 + RY * Math.sin(rad(54)))}" rx="6.6" ry="8.6" fill="#d8b45c" stroke="#7a5a16" stroke-width="1"/>
      <circle cx="${n(CX + RX * Math.cos(rad(54)))}" cy="${n(HY + 46 + RY * Math.sin(rad(54)))}" r="2.1" fill="#2a1a08"/>
      ${rods}
      <!-- the bottom hoop -->
      <path d="${band(BY - 6, 11, HOOP)}" fill="url(#${id}Hoop)" stroke="#3d444c" stroke-width="1"/>
      <path d="${arc(BY - 3.4, HOOP)}" fill="none" stroke="#ffffff" stroke-width="1" opacity=".55"/>
      ${gripArt}
      ${strainer}
      <!-- the top hoop, and the head inside it -->
      <g ${full ? 'data-pad="rim"' : ''}>
        <ellipse cx="${CX}" cy="${HY - 5}" rx="${HOOP}" ry="${n(HK)}" fill="url(#${id}Hoop)" stroke="#3d444c" stroke-width="1.2"/>
        <path d="${band(HY - 5, 12, HOOP)}" fill="url(#${id}Hoop)" stroke="#3d444c" stroke-width="1"/>
        <path d="${arc(HY - 2, HOOP)}" fill="none" stroke="#ffffff" stroke-width="1.1" opacity=".6"/>
      </g>
      <ellipse cx="${CX}" cy="${HY - 5}" rx="${RX + 0.5}" ry="${n(RY)}" fill="#4f5861" style="pointer-events:none"/>
      <g clip-path="url(#${id}In)">
        <ellipse ${full ? 'data-pad="edge"' : ''} cx="${CX}" cy="${HY - 1}" rx="${RX - 1}" ry="${n(RY - 0.4)}" fill="url(#${id}Head)"/>
        <ellipse cx="${CX}" cy="${HY - 1}" rx="${n(RX * 0.92)}" ry="${n(RY * 0.92)}" fill="none" stroke="#d3ccb9" stroke-width="1.5" opacity=".7" style="pointer-events:none"/>
        <ellipse ${full ? 'data-pad="centre"' : ''} cx="${CX}" cy="${HY + 1}" rx="${n(RX * 0.5)}" ry="${n(RY * 0.5)}" fill="#ffffff" stroke="#cfc8b4" stroke-width="1" stroke-dasharray="2.5 3.5" opacity=".7"/>
        ${cloth}
        ${full ? `<ellipse class="sd-glow" cx="${CX}" cy="${HY - 1}" rx="${RX - 1}" ry="${n(RY - 0.4)}" fill="#ffefb0" opacity="0" style="pointer-events:none"/>
        ${['L', 'R'].map(h => `<ellipse class="sd-ripple ${h}" cx="${CX}" cy="${HY}" rx="30" ry="${n(30 * K)}" fill="none" stroke="var(--accent, #3b5b92)" stroke-width="2.4" opacity="0" style="pointer-events:none; transform-box: fill-box; transform-origin: center"/>`).join('')}
        ${['L', 'R'].map(h => `<path class="sd-swish ${h}" d="M${SWEEP[h][0]},${SWEEP_Y} Q${n((SWEEP[h][0] + SWEEP[h][1]) / 2)},${SWEEP_Y + 9} ${SWEEP[h][1]},${SWEEP_Y}" fill="none" stroke="var(--accent, #3b5b92)" stroke-width="9" stroke-linecap="round" opacity="0" style="pointer-events:none"/>`).join('')}` : ''}
      </g>
      ${full ? `<ellipse class="sd-rimflash" cx="${CX}" cy="${HY - 5}" rx="${n(HOOP - 2.2)}" ry="${n((HOOP - 2.2) * K)}" fill="none" stroke="var(--accent, #3b5b92)" stroke-width="5" opacity="0" style="pointer-events:none"/>` : ''}
      <g style="pointer-events:none">${bolts}</g>
      ${under}
      ${o.noSticks ? '' : stick('L') + stick('R')}`;
  }
  // the box the drawing fills: the whole picture, or the drum alone (the Pit's seat; and with no stand, the icon)
  drawing.box = { x0: 14, y0: 6, x1: 594, y1: 346 };
  drawing.liteBox = stand => ({ x0: CX - 150, y0: 6, x1: CX + 150, y1: stand === false ? Math.ceil(BY + 5 + HK + 8) : 346 });

  let artApi = null;
  function art(svg) {
    const B = drawing.box;
    svg.setAttribute('viewBox', `${B.x0} ${B.y0} ${B.x1 - B.x0} ${B.y1 - B.y0}`);
    svg.innerHTML = drawing();
    const q = s => svg.querySelector(s);
    const el = { L: q('.sd-stick.L'), R: q('.sd-stick.R') };
    let timers = [];
    const move = (hand, dx, dy, turn, ms, ease) => { el[hand].style.transition = `transform ${ms}ms ${ease}`; el[hand].style.transform = `translate(${n(dx)}px, ${n(dy)}px) rotate(${turn}deg)`; };
    const flash = (node, frames, ms) => { node.getAnimations().forEach(a => a.cancel()); node.animate(frames, { duration: ms, easing: 'ease-out' }); };
    const shake = much => {              // the wires shake against the bottom head
      if (!drum.snares) return;
      flash(q('.sd-shake'), [0, -1.5, 1.3, -0.9, 0.5, 0].map(y => ({ transform: `translateY(${n(y * much)}px)` })), 170);
      flash(q('.sd-wflash'), [{ opacity: 0.3 * much }, { opacity: 0 }], 220);
    };
    const api = {
      stroke(s) {
        if (s.zone === 'sweep') {        // the brush is laid on the head and drawn across it
          const hand = s.hand, [hx, hy] = HOME[hand], [x0, x1] = SWEEP[hand], from = s.back ? x1 : x0, to = s.back ? x0 : x1, ms = s.len * 1000;
          move(hand, from - hx, SWEEP_Y - hy + LIFT, LEAN[hand], LEAD, 'ease-in');
          timers.push(setTimeout(() => {
            move(hand, to - hx, SWEEP_Y - hy + LIFT, LEAN[hand], ms, 'ease-in-out');
            const light = Math.min(0.5, 0.12 + 0.38 * s.amp);
            flash(q('.sd-swish.' + hand), [{ opacity: 0 }, { opacity: light, offset: 0.45 }, { opacity: 0 }], ms + 120);
            shake(0.3 + 0.4 * s.amp);
          }, LEAD));
          return;
        }
        const hand = s.hand, zone = SPOT[s.zone] ? s.zone : 'centre', [sx, sy] = SPOT[zone][hand], [hx, hy] = HOME[hand], dx = sx - hx, dy = sy - hy;
        const flat = zone === 'xs';      // the stick lies across the drum, its tip on the head, and its shaft taps the rim
        move(hand, dx, dy + LIFT, flat ? FLAT : 0, LEAD, 'ease-in');
        timers.push(setTimeout(() => {
          if (flat) move(hand, dx, dy + LIFT, FLAT + 9, 170, 'ease-out');
          else move(hand, dx, dy + (zone === 'press' ? LIFT * 0.55 : 0), 0, zone === 'press' ? 230 : 150, 'ease-out');
          if (zone !== 'rim' && zone !== 'xs') {
            flash(q('.sd-glow'), [{ opacity: 0.1 + 0.3 * s.amp }, { opacity: 0 }], 300);
            const ripple = q('.sd-ripple.' + hand);
            ripple.setAttribute('cx', n(sx)); ripple.setAttribute('cy', n(sy));
            flash(ripple, [{ opacity: Math.min(0.9, 0.25 + 0.7 * s.amp), transform: 'scale(.2)' }, { opacity: 0, transform: 'scale(1)' }], 380);
          }
          if (zone === 'rim' || zone === 'xs' || zone === 'rimshot') flash(q('.sd-rimflash'), [{ opacity: Math.min(0.95, 0.35 + 0.6 * s.amp) }, { opacity: 0 }], 260);
          shake((zone === 'rim' || zone === 'xs' ? 0.25 : 1) * (s.brush ? 0.6 : 1) * (0.4 + 0.6 * s.amp));
        }, LEAD));
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        ['L', 'R'].forEach(hand => move(hand, 0, 0, 0, 280, 'ease-out'));
      },
      // the drum set another way: the lever, the strap, the wires underneath and the cloth follow
      set() {
        const on = drum.snares;
        q('.sd-lever').style.transform = `rotate(${on ? 0 : 112}deg)`;
        q('.sd-clamp').style.transform = `translateY(${on ? 0 : 5}px)`;
        q('.sd-wires').style.transform = on ? 'translate(0px, 0px)' : 'translate(3px, 6px)';
        q('.sd-wshadow').style.opacity = on ? 0 : 0.2;
        q('.sd-state').textContent = on ? 'Snares on' : 'Snares off';
        q('.sd-says').textContent = on ? 'the wires touch the bottom head' : 'the wires hang clear of the head';
        q('.sd-cloth').style.opacity = drum.mute ? 1 : 0;
        svg.querySelectorAll('.sd-wood').forEach(g => { g.style.display = drum.brushes ? 'none' : ''; });     // what is in the hands
        svg.querySelectorAll('.sd-brush').forEach(g => { g.style.display = drum.brushes ? '' : 'none'; });
        const say = on ? 'Snares on: press to switch them off (S)' : 'Snares off: press to switch them on (S)';
        q('.sd-strainer title').textContent = say; q('.sd-under title').textContent = say;
      },
    };
    api.set();
    artApi = api;
    return api;
  }
  art.drawing = drawing;

  // ---------- setting the drum: the lever, the sliders, the keys ----------
  let app = null, solid = null;          // (solid: the 3D model, once it has been asked for)
  // Only ever called for the player (a press, a slider, a key): no rhythm sets the drum. `say`: it is said over the
  // picture too (left out when a test sets the drum from the console).
  function setDrum(change, say) {
    const was = Object.assign({}, drum);
    if ('snares' in change) drum.snares = !!change.snares;
    if ('mute' in change) drum.mute = !!change.mute;
    if ('brushes' in change) drum.brushes = !!change.brushes;
    if ('tension' in change) drum.tension = Math.min(1, Math.max(0, Math.round(change.tension * 20) / 20));
    if ('tune' in change) drum.tune = Math.min(TUNE_MAX, Math.max(TUNE_MIN, Math.round(change.tune)));
    if (drum.tension !== was.tension || drum.tune !== was.tune) saveDrum();
    if (artApi) artApi.set();
    if (solid) { solid.model.set(drum); solid.kick(); }
    if (voiceApi) { voiceApi.set(); if (drum.tune !== was.tune) voiceApi.retune(); }
    refreshRow();
    if (!app) return;
    if (drum.brushes !== was.brushes) {
      app.renotate();                    // (the words under the picture: what the same notes mean for a brush)
      // A bar already handed to the audio clock cannot change hands, so a rhythm that is going starts again with
      // what was picked up; otherwise the two in the picture go back to where they wait.
      if (app.playing != null) app.play(app.playing); else { if (artApi) artApi.idle(); if (solid) solid.idle(); }
    }
    if (!say) return;
    const said = drum.brushes !== was.brushes ? (drum.brushes ? 'Brushes' : 'Sticks')
      : drum.snares !== was.snares ? (drum.snares ? 'Snares on' : 'Snares off')
      : drum.mute !== was.mute ? (drum.mute ? 'Mute on: a cloth on the head' : 'Mute off')
      : drum.tension !== was.tension ? 'Snare wires: ' + tensionWord()
      : drum.tune !== was.tune ? 'Head tuned ' + tuneWord() : '';
    if (said) app.showTech(said, 1300);
  }

  // the two buttons whose stroke is another one with brushes in the hands
  const PAD_NAMES = { xs: ['Cross-stick', 'Sweep'], buzz: ['Buzz', 'Stir'] };
  function refreshRow() {
    const row = document.getElementById('drumRow');
    if (!row) return;
    row.querySelectorAll('[data-brushes]').forEach(b => b.setAttribute('aria-checked', String((b.dataset.brushes === '1') === drum.brushes)));
    row.querySelectorAll('[data-snares]').forEach(b => b.setAttribute('aria-checked', String((b.dataset.snares === '1') === drum.snares)));
    row.querySelectorAll('[data-mute]').forEach(b => b.setAttribute('aria-checked', String((b.dataset.mute === '1') === drum.mute)));
    row.querySelector('#drTension').value = drum.tension; row.querySelector('#drTensionSay').textContent = tensionWord();
    row.querySelector('#drTune').value = drum.tune; row.querySelector('#drTuneSay').textContent = tuneWord();
    if (!app) return;
    (app.inst.pads || []).forEach((p, i) => {
      const b = document.querySelector(`#padRow [data-p="${i}"]`);
      if (b && PAD_NAMES[p.id] && b.firstChild) b.firstChild.nodeValue = PAD_NAMES[p.id][drum.brushes ? 1 : 0];
    });
  }

  function ready(a) {
    app = a;
    const svg = document.getElementById('instrument');
    // the lever on the drum, and the round picture of the wires: a press switches the snares
    svg.addEventListener('pointerdown', e => {
      if (!e.target.closest('[data-lever]')) return;
      e.preventDefault();
      setDrum({ snares: !drum.snares }, true);
    });
    // under the picture: the five things that can be set
    const row = document.createElement('div');
    row.className = 'drum-row'; row.id = 'drumRow';
    row.innerHTML = `
      <div class="dr-cell"><span class="dr-label">Play with <kbd>W</kbd></span>
        <div class="seg" role="radiogroup" aria-label="Play with"><button type="button" role="radio" data-brushes="0" title="Two wooden drumsticks">Sticks</button><button type="button" role="radio" data-brushes="1" title="Two wire brushes: soft taps, and long notes swept across the head">Brushes</button></div></div>
      <div class="dr-cell"><span class="dr-label">Snares <kbd>S</kbd></span>
        <div class="seg" role="radiogroup" aria-label="Snares"><button type="button" role="radio" data-snares="1" title="The wires against the bottom head: the snare drum's own rattle">On</button><button type="button" role="radio" data-snares="0" title="The wires dropped clear of the head: a plain drum">Off</button></div></div>
      <div class="dr-cell"><label class="dr-label" for="drTension">Snare wires</label>
        <input type="range" id="drTension" min="0" max="1" step="0.05" title="How tightly the wires are pulled against the head ([ and ])">
        <div class="dr-ends"><span>Loose</span><b id="drTensionSay"></b><span>Tight</span></div></div>
      <div class="dr-cell"><label class="dr-label" for="drTune">Head</label>
        <input type="range" id="drTune" min="${TUNE_MIN}" max="${TUNE_MAX}" step="1" title="How tight the top head is tuned (- and =)">
        <div class="dr-ends"><span>Low</span><b id="drTuneSay"></b><span>High</span></div></div>
      <div class="dr-cell"><span class="dr-label">Mute <kbd>M</kbd></span>
        <div class="seg" role="radiogroup" aria-label="Mute"><button type="button" role="radio" data-mute="0" title="The head rings freely">Off</button><button type="button" role="radio" data-mute="1" title="A cloth laid on the head: it takes away the ring">On</button></div></div>`;
    document.getElementById('padRow').after(row);
    row.querySelectorAll('[data-brushes]').forEach(b => b.addEventListener('click', () => setDrum({ brushes: b.dataset.brushes === '1' }, true)));
    row.querySelectorAll('[data-snares]').forEach(b => b.addEventListener('click', () => setDrum({ snares: b.dataset.snares === '1' }, true)));
    row.querySelectorAll('[data-mute]').forEach(b => b.addEventListener('click', () => setDrum({ mute: b.dataset.mute === '1' }, true)));
    const tension = row.querySelector('#drTension'), tune = row.querySelector('#drTune');
    tension.addEventListener('input', () => setDrum({ tension: Number(tension.value) }, true));
    tune.addEventListener('input', () => setDrum({ tune: Number(tune.value) }, true));
    // (a slider let go with the mouse or a finger gives the keys back: 1 to 0 would otherwise go to the slider)
    [tension, tune].forEach(s => s.addEventListener('pointerup', () => s.blur()));
    window.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      const k = e.key.toLowerCase();
      const once = c => e.repeat ? null : c;
      const change = k === 's' ? once({ snares: !drum.snares }) : k === 'm' ? once({ mute: !drum.mute }) : k === 'w' ? once({ brushes: !drum.brushes })
        : k === '[' ? { tension: drum.tension - 0.1 } : k === ']' ? { tension: drum.tension + 0.1 }
        : k === '-' ? { tune: drum.tune - 1 } : k === '=' || k === '+' ? { tune: drum.tune + 1 } : null;
      if (!change) return;
      e.preventDefault();
      setDrum(change, true);
    });
    refreshRow();
  }

  OrchestraPercussion.start({
    id: 'snare-drum', name: 'Snare drum', tempo: 96,
    rhythms: RHYTHMS, strokes, tech, voice, art, ready,
    tipText: r => drum.brushes && r.brush ? r.brush : r.tip,
    drum, setDrum,                       // (for the console, and for testing: OrchestraPercussion.app.inst.setDrum({ brushes: true }))
    heads: { rm: 'x', xs: 'x' },
    marks: { rs: 'R.S.', op: 'open', bz: 'buzz', edge: 'edge', mid: 'centre' },
    rolls: ['roll', 'op'],
    hint: 'The lever on the front of the drum switches the snares on and off. Under the drum: sticks or brushes.',
    // the 3D model is set as the drum is; a press on its lever, or on the wires under it, switches the snares
    ready3d: view => { solid = view; view.model.set(drum, true); view.kick(); },
    part3d: id => { if (id === 'lever') setDrum({ snares: !drum.snares }, true); },
    hint3d: 'Drag to turn it round. Press the head or the rim to play it, the lever to switch the snares.',
    pads: [
      { id: 'centre', label: 'Centre', key: 'z', mods: [] },
      { id: 'edge', label: 'Edge', key: 'x', mods: ['ed'] },
      { id: 'rimshot', label: 'Rim shot', key: 'c', mods: ['rs'] },
      { id: 'rim', label: 'Rim', key: 'v', mods: ['rm'] },
      { id: 'xs', label: 'Cross-stick', key: 'b', mods: ['xs'] },
      { id: 'buzz', label: 'Buzz', key: 'n', mods: ['bz'] },
    ],
    settingsHtml: `<div class="sp-section">
        <h3>The drum</h3>
        <p class="sp-about"><b>Snares</b> (the lever on the front of the drum, or <b>S</b>): on, a band of curled wires is pulled against the bottom head and rattles with every stroke. Off, the wires hang clear and the drum is a plain drum, a little like a tom-tom. The round picture shows them from underneath; in 3D, turn the drum over.</p>
        <p class="sp-about"><b>Snare wires</b> (<b>[</b> and <b>]</b>): how tightly the wires are pulled, the knob on top of the lever. Loose wires rattle on after the note, fat and dark. Tight wires are over at once, crisp and bright.</p>
        <p class="sp-about"><b>Head</b> (<b>-</b> and <b>=</b>): how tight the top head is, set with the rods round the hoop. Low is deep and fat, high is sharp and bright.</p>
        <p class="sp-about"><b>Mute</b> (<b>M</b>): a cloth laid on the head. It takes away the ring; easiest to hear with the snares off.</p>
        <p class="sp-about"><b>Play with</b> (<b>W</b>): two wooden sticks, or two wire brushes. A brush is a fan of thin wires: its taps are soft and whispery, and it can do what no stick can, make a long note by sweeping across the head. With brushes, a written roll is swept, and a rim shot is the brush slapped down on head and rim.</p>
        <p class="sp-about">Where it is struck changes it too. <b>Z</b> the centre: full and dry. <b>X</b> near the edge: thinner, with more ring. <b>C</b> a rim shot: head and rim together. <b>V</b> on the rim: a click. <b>B</b> cross-stick: the stick lies across the drum and its shaft taps the rim, a hollow knock. <b>N</b> a buzz: the stick is pressed into the head and bounces. With brushes, <b>B</b> is one sweep across the head and <b>N</b> a stir, round and back. You can also press the head, its edge or the hoop in the picture.</p>
        <p class="sp-about">How the drum is set is always up to you: every rhythm plays on the drum as you have set it.</p>
      </div>`,
    legend: [
      'A snare drum has no notes, so its music is written on <b>one line</b>. A note written as an <b>✕</b> is played on the metal rim. <b>R.S.</b> is a rim shot: head and rim together.',
      '<b>Three slashes</b> through a stem are a roll, a buzz roll unless it says <i>open</i>. A <b>hairpin</b> under it: it grows louder. <b>&gt;</b> is an accent.',
      'A <b>tiny note</b> with a slash is a flam: a soft tap just before the note. <b>Two tiny notes</b> are a drag, <b>three</b> a ruff.',
      'The words <i>edge</i> and <i>centre</i> over a note say where on the head to play. With <b>brushes</b> the same notes are read the same way, but a roll is swept across the head.',
    ],
    about: [
      'The snare drum (the side drum) is a shallow drum with two heads. The player strikes the top one. Stretched across the bottom one are the snares, a band of curled metal wires (once, strands of gut): each stroke makes the bottom head slap against them, and that bright rattle is what makes a snare drum sound like no other drum.',
      'It came into the orchestra from the army, where it kept soldiers in step, and it is still the drum of marches. Listen to it play one rhythm from the first bar to the last in Ravel’s “Boléro”, and to a side drum with its snares off at the start of the second movement of Bartók’s Concerto for Orchestra.',
    ],
  });
})();
