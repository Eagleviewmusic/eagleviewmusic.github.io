// Virtual Timpani: a set of four pedal timpani, their picture, their sound, their tuning and their ten rhythms.
// The page's frame is index.html; what all the orchestra's percussion share (reading and drawing a rhythm, playing
// it in time, the buttons and settings) is orchestra-percussion.js. How a rhythm is written is explained at the top
// of that file.
//
// What is different here: the timpani have NOTES. Each drum is tuned with its pedal (toe down = a tighter head =
// higher, heel down = lower), only as far as that size of drum really goes. The rhythms say only which drum plays
// (d32 / d29 / d26 / d23); they are written on the bass staff at whatever notes the drums are tuned to, and written
// again whenever a pedal moves.
(function () {
  'use strict';

  // ---------- the four drums ----------
  // The standard set: 32, 29, 26 and 23 inches, biggest (lowest) on the left, as most American and British players
  // set them up. `low`/`high` = as far as the pedal goes (MIDI numbers: the ranges Adams gives for these sizes),
  // `best` = the fifth where the drum sounds best (the notes outside it are there, but the head is slack at the
  // bottom and tight at the top).
  const ORDER = ['d32', 'd29', 'd26', 'd23'];
  const DRUMS = {
    d32: { size: 32, low: 38, high: 46, best: [38, 45], own: 'L' },   // D2 to B♭2 (best D2 to A2)
    d29: { size: 29, low: 41, high: 50, best: [41, 48], own: 'L' },   // F2 to D3  (best F2 to C3)
    d26: { size: 26, low: 45, high: 53, best: [46, 53], own: 'R' },   // A2 to F3  (best B♭2 to F3)
    d23: { size: 23, low: 48, high: 57, best: [50, 57], own: 'R' },   // C3 to A3  (best D3 to A3)
  };
  const drumOf = e => ORDER.find(d => e.mods.has(d)) || 'd29';
  // Tuning the set to a key: the key note, its fifth and its fourth (do, sol, fa), each on a drum where it sits in
  // that drum's best fifth, low to high from left to right
  const KEYS = [
    { key: 'C', notes: [43, 48, 53, 55] },   // G C F G
    { key: 'D', notes: [38, 45, 50, 55] },   // D A D G
    { key: 'E♭', notes: [39, 44, 46, 51] },  // E♭ A♭ B♭ E♭
    { key: 'E', notes: [40, 45, 47, 52] },   // E A B E
    { key: 'F', notes: [41, 46, 48, 53] },   // F B♭ C F
    { key: 'G', notes: [43, 48, 50, 55] },   // G C D G
    { key: 'A', notes: [40, 45, 50, 52] },   // E A D E
    { key: 'B♭', notes: [41, 46, 51, 53] },  // F B♭ E♭ F
  ];
  const TUNE_KEY = 'virtual-timpani-tuning';
  const tuning = { d32: 43, d29: 48, d26: 53, d23: 55 };     // G C F G: "timpani in C"
  try {
    const t = JSON.parse(localStorage.getItem(TUNE_KEY)) || {};
    for (const d of ORDER) if (Number.isInteger(t[d]) && t[d] >= DRUMS[d].low && t[d] <= DRUMS[d].high) tuning[d] = t[d];
  } catch (e) { /* private window */ }
  const saveTuning = () => { try { localStorage.setItem(TUNE_KEY, JSON.stringify(tuning)); } catch (e) { /* private window */ } };

  // ---------- spelling the notes ----------
  // A black key can be written two ways (F♯ or G♭). The four are spelt together, so that the gap between any two
  // drums reads as a proper interval (F♯–B, a fourth, never G♭–B), sharps and flats are not mixed, and otherwise the
  // way timpani parts usually have them (flats first).
  const SPELL = [[['C', '']], [['C', '#'], ['D', 'b']], [['D', '']], [['E', 'b'], ['D', '#']], [['E', '']], [['F', '']],
    [['F', '#'], ['G', 'b']], [['G', '']], [['A', 'b'], ['G', '#']], [['A', '']], [['B', 'b'], ['A', '#']], [['B', '']]];
  const GOOD = { 0: [0], 1: [1, 2], 2: [3, 4], 3: [5, 6], 4: [6, 7], 5: [8, 9], 6: [10, 11] };   // letters apart -> half steps that make a plain interval
  const LETTERS = 'CDEFGAB';
  const spellings = m => SPELL[m % 12].map(([letter, acc], k) => ({ letter, acc, oct: Math.floor(m / 12) - 1, k, m }));
  const spelled = {};
  function respell() {
    const opts = ORDER.map(d => spellings(tuning[d])), chosen = [];
    let best = null;
    (function pick(i) {
      if (i === ORDER.length) {
        let score = 0;
        chosen.forEach((a, x) => {
          score += a.k + (a.acc === '#' ? 0.01 : 0);
          chosen.slice(x + 1).forEach(b => {
            const steps = (b.oct * 7 + LETTERS.indexOf(b.letter)) - (a.oct * 7 + LETTERS.indexOf(a.letter));
            if (!GOOD[((steps % 7) + 7) % 7].includes((((b.m - a.m) % 12) + 12) % 12)) score += 10;
          });
        });
        if (chosen.some(p => p.acc === '#') && chosen.some(p => p.acc === 'b')) score += 3;
        if (!best || score < best.score) best = { score, list: chosen.slice() };
        return;
      }
      for (const p of opts[i]) { chosen.push(p); pick(i + 1); chosen.pop(); }
    })(0);
    ORDER.forEach((d, i) => { spelled[d] = best.list[i]; });
  }
  respell();
  const SIGN = { '': '', '#': '♯', b: '♭' };
  const nameOf = p => p.letter + SIGN[p.acc];
  const nameOfMidi = m => { const [l, a] = SPELL[m % 12][0]; return l + SIGN[a]; };   // a pedal's end on its own
  const drumName = d => DRUMS[d].size + '″ drum';
  const listWords = list => list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];

  // ---------- the rhythms: five in 4/4, five in 6/8, easy first ----------
  // d32 d29 d26 d23 = which drum. {32} {29} {26} {23} in a tip become the notes those drums are tuned to.
  // roll = a single-stroke roll (the mallets take turns, fast)   st = damped short   fl = flam   > = accent
  const RHYTHMS = [
    { meter: '4/4', name: 'Down the drums', notes: 'q/d23 q/d26 q/d29 q/d32,>',
      tip: 'One note on each drum, from the smallest to the biggest: {23}, {26}, {29}, {32}. The bigger the drum, the lower it goes.' },
    { meter: '4/4', name: 'March', notes: 'e/d29 e/d29 q/d26 e/d29 e/d29 q/d32,fl',
      tip: 'Two quick notes on {29} and an answer on {26}; two more, then a flam on the big drum ({32}): the other mallet taps softly just before it.' },
    { meter: '4/4', name: 'Fanfare', notes: 's/d23 s/d23 e/d23 q/d29,> s/d26 s/d26 e/d26 q/d32,>',
      tip: 'Quick notes on {23} lead to an accent on {29}, then quick notes on {26} lead to an accent on {32}: the timpani joining the trumpets in a fanfare.' },
    { meter: '4/4', name: 'Roll to the hit', notes: 'h./d32,roll,cresc q/d29,>',
      tip: 'A timpani roll is single strokes, the mallets taking turns fast enough that {32} never stops ringing. It grows, then one loud stroke on {29}.' },
    { meter: '4/4', name: 'Around the set', notes: 's/d32 s/d29 s/d26 s/d23 s/d26 s/d29 s/d32 s/d29 e/d26,> e/d23,> q/d32,>',
      tip: 'Sixteenth notes up all four drums ({32}, {29}, {26}, {23}) and back. Watch the mallets: to keep the hands taking turns, one sometimes crosses over the other (cross-sticking).' },
    { meter: '6/8', name: 'Two big beats', notes: 'q./d32,> q./d29',
      tip: 'One note on each big beat of 6/8: the big drum ({32}), then {29}, both left to ring.' },
    { meter: '6/8', name: 'Hunting gallop', notes: 'q/d29 e/d26 q/d32 e/d23',
      tip: 'Long, short, long, short: the long notes on the two big drums ({29}, {32}), the short ones on the two small drums ({26}, {23}), like horses in a hunting piece.' },
    { meter: '6/8', name: 'Six in a row', notes: 'e/d32,> e/d29 e/d26 e/d23,> e/d26 e/d29',
      tip: 'All six eighth notes, up the four drums and back. The accents mark the big beats: {32}, then {23}.' },
    { meter: '6/8', name: 'Damped, then ringing', notes: 'e/d23,st e/d26,st e/d29,st q./d32,>',
      tip: 'A dot over or under a note: stop the ring straight away with the fingers on the head (damping). Three damped notes down the drums ({23}, {26}, {29}), then {32} is left to ring.' },
    { meter: '6/8', name: 'Roll and hammer', notes: 'q./d29,roll,cresc e/d23,> e/d26,> e/d32,>',
      tip: 'A growing roll on {29}, then three hammered accents down the set: {23}, {26}, {32}.' },
  ];

  // ---------- what one written note turns into ----------
  // Single strokes, each `at` seconds after the note begins, on a drum, with a hand. The left mallet looks after the
  // two big drums and the right mallet the two small ones. Notes on one drum take turns (left, right), and so do quick
  // notes that move from drum to drum, even when that means one hand crossing over the other (cross-sticking); with
  // time to spare (an eighth note or more), the hand on that side plays, unless it would have to cross the other.
  let prev = null;                       // the last stroke of the bar so far: { hand, drum, at }
  const over = { L: 1, R: 2 };          // which drum each mallet is over (its place in ORDER)
  const other = h => h === 'L' ? 'R' : 'L';
  function strokes(e, dur, amp, lib) {
    const drum = drumOf(e), i = ORDER.indexOf(drum), own = DRUMS[drum].own, out = [];
    const crosses = h => h === 'L' ? i > over.R : i < over.L;     // would that hand have to cross over the other?
    if (e.pad || (prev && e.at <= prev.at)) prev = null;    // a stroke by hand, or a new bar (or a new rhythm): start again
    const hand = prev && (prev.drum === drum || e.at - prev.at < 6) ? other(prev.hand)
      : crosses(own) && !crosses(other(own)) ? other(own) : own;   // (after a roll both mallets are on one drum)
    e.crossed = !e.mods.has('roll') && crosses(hand);
    if (e.mods.has('fl')) { out.push({ at: -0.036, drum, hand: other(hand), amp: amp * 0.42 }); over[other(hand)] = i; }
    if (e.mods.has('roll')) {
      // a timpani roll is slower on a low note (the head takes longer to speak): about 6 strokes a second at the
      // bottom of the set, 11 at the top
      const rate = 7 + (tuning[drum] - 41) * 0.25, count = Math.max(4, Math.round(dur * rate)), cresc = e.mods.has('cresc');
      for (let k = 0; k < count; k++) {
        out.push({ at: k * dur / count, drum, hand: k % 2 ? other(hand) : hand,
          amp: amp * (cresc ? 0.22 + 0.62 * Math.pow(k / (count - 1), 1.3) : 0.55) * (0.92 + 0.16 * lib.rand()) });
      }
      over.L = over.R = i;
    } else out.push({ at: 0, drum, hand, amp, damp: e.mods.has('st') ? Math.min(dur * 0.7, 0.22) : 0 });
    over[hand] = i;
    const last = out[out.length - 1];
    if (!e.pad) prev = { hand: last.hand, drum, at: e.at };
    return out;
  }
  const tech = e => {
    const d = drumOf(e), note = nameOf(spelled[d]);
    return e.mods.has('roll') ? 'Roll · ' + note : e.mods.has('st') ? 'Damped · ' + note
      : e.mods.has('fl') ? 'Flam · ' + note : e.crossed ? 'Cross-sticking · ' + note : drumName(d) + ' · ' + note;
  };

  // ---------- the sound ----------
  // A timpani head rings in several ways at once. The one heard as the note goes once round the head (the
  // "(1,1)" mode); the kettle's air pulls the next ones close to 1½, 2, 2½ and 3 times its pitch, so the drum
  // sounds a clear note. A deep thump that dies at once (the head moving as a whole), and the soft felt of the
  // mallet landing. Each drum's sound is made once, at the middle of its range, and played faster or slower for
  // the note it is tuned to; a pedal moved while a drum rings bends the note (a glissando), as on a real drum.
  // A bigger drum rings a little longer.
  const REF = {};
  ORDER.forEach(d => { REF[d] = Math.round((DRUMS[d].low + DRUMS[d].high) / 2); });
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  let voiceApi = null;
  function voice(lib) {
    const make = (drum) => {
      const f0 = hz(REF[drum]), big = DRUMS[drum].size / 29;
      const body = lib.data(4.5);
      [[1, 1, 0.62], [1.504, 0.5, 0.46], [1.742, 0.1, 0.3], [1.996, 0.3, 0.36], [2.44, 0.17, 0.24], [2.9, 0.09, 0.17], [3.36, 0.05, 0.12], [3.82, 0.03, 0.09]]
        .forEach(([r, a, tau]) => lib.sine(body, f0 * r * (1 + 0.0015 * (lib.rand() - 0.5)), a, tau * big, { rise: 0.002 }));
      lib.sine(body, f0 * 0.68, 0.55 * Math.min(1.1, big), 0.075, { phase: 0, rise: 0.002 });        // the thump
      lib.level(body, 1);
      lib.mix(body, lib.layer(0.25, c => lib.noise(c, 1, 0.035, { f: f0 * 0.7, q: 1.2 })), 0.3);
      const attack = lib.data(0.12);
      lib.noise(attack, 1, 0.007, { f: 700, q: 0.7 });                                // felt on the head
      lib.mix(attack, lib.layer(0.03, c => lib.noise(c, 1, 0.0018, { f: 2600, q: 0.8 })), 0.25);
      return { body: lib.buffer(body, 0.78), attack: lib.buffer(attack, 0.55) };
    };
    const buf = {}, voices = [];
    ORDER.forEach(d => { buf[d] = make(d); });
    const rateOf = d => Math.pow(2, (tuning[d] - REF[d]) / 12);
    const api = {
      stroke(s, t) {
        const ctx = lib.ctx;
        t = Math.max(t, ctx.currentTime);
        const g = ctx.createGain(), src = ctx.createBufferSource(), a = ctx.createBufferSource(), ag = ctx.createGain();
        src.buffer = buf[s.drum].body; a.buffer = buf[s.drum].attack;
        const v = { drum: s.drum, src, t, amp: s.amp };
        // a hard stroke starts a touch sharp and settles (the head stretches as it is hit)
        v.setRate = (rate, now) => {
          const p = src.playbackRate;
          p.cancelScheduledValues(0);
          if (now == null || now < v.t) { p.setValueAtTime(rate * (1 + 0.009 * v.amp), v.t); p.setTargetAtTime(rate, v.t + 0.012, 0.07); }
          else { p.setValueAtTime(p.value, now); p.setTargetAtTime(rate, now, 0.06); }
        };
        v.setRate(rateOf(s.drum));
        g.gain.value = s.amp;
        ag.gain.value = 0.55 * Math.pow(s.amp, 1.6);                                  // louder = more felt in the sound
        if (s.damp) g.gain.setTargetAtTime(0, t + s.damp, 0.035);                    // fingers on the head
        src.connect(g); a.connect(ag); ag.connect(g); g.connect(lib.out);
        src.start(t); a.start(t);
        voices.push(v);
        src.onended = () => { const i = voices.indexOf(v); if (i >= 0) voices.splice(i, 1); g.disconnect(); };
      },
      // a pedal moved: what is ringing (or about to sound) on that drum follows it
      retune(drum) {
        if (!lib.ctx) return;
        const now = lib.ctx.currentTime;
        voices.forEach(v => { if (v.drum === drum) v.setRate(rateOf(drum), v.t <= now ? now : null); });
      },
    };
    voiceApi = api;
    return api;
  }

  // ---------- the picture ----------
  // The set from where the timpanist stands, drawn like real pedal timpani: a deep copper kettle hanging in a frame
  // of struts, which run from the counterhoop down the outside of the bowl to a cast base on three wheels; the tension
  // rods with their tuning handles on the hoop, the tuning gauge on the near rim, and each drum's pedal on the floor
  // in front of it. The four stand in an arc round the player: the 29 and 26 straight ahead, the 32 and 23 a little
  // nearer and turned in, so every pedal, gauge and playing spot faces the player. Press a head to play it; press a
  // pedal's toe (the end nearer the drum) to go up a half step, its heel to go down, or slide along it.
  //
  // Each drum is a solid of revolution seen from a little above: a point at angle phi round the drum (90° = the side
  // nearest you), radius r from its middle and h below the head is drawn at (cx + r cos phi, hy + h + r K sin phi).
  const LEAD = 45;                       // ms: the picture is told about a stroke this long before it sounds
  const K = 0.3;                         // how far down we look onto the drums (the head's height over its width)
  const BASE_H = 150;                    // the base ring, this far below the heads (all four the same height)
  const PER_INCH = 2.75;                 // drawing units to an inch of head
  // where each one stands, and how far it is turned towards the player (degrees)
  const PLACE = {
    d32: { cx: 118, hy: 158, turn: 32 },
    d29: { cx: 282, hy: 112, turn: 8 },
    d26: { cx: 456, hy: 112, turn: -8 },
    d23: { cx: 602, hy: 152, turn: -32 },
  };
  const GEO = {};
  for (const d of ORDER) {
    const p = PLACE[d], rx = DRUMS[d].size * PER_INCH, turn = p.turn * Math.PI / 180, face = Math.PI / 2 - turn;
    GEO[d] = {
      cx: p.cx, hy: p.hy, rx, ry: rx * K, depth: rx * 1.32, foot: rx * 0.975, turn, face,
      px: p.cx + 80 * Math.cos(face), py: p.hy + BASE_H + 40 * Math.sin(face),   // the pedal's middle
      skew: p.turn * 0.65,                                                    // its slant towards the player (degrees)
      gaugeW: Math.round(rx * 0.66),
    };
  }
  const BACK_FIRST = ['d29', 'd26', 'd32', 'd23'];   // drawn from the furthest to the nearest
  const at = (G, phi, r, h) => [G.cx + r * Math.cos(phi), G.hy + h + r * K * Math.sin(phi)];
  const SPOT = d => {
    const G = GEO[d], [x, y] = at(G, G.face, G.rx * 0.46, 0);
    return { L: [x - G.rx * 0.21, y], R: [x + G.rx * 0.21, y] };
  };
  const HOME = { L: SPOT('d29').L, R: SPOT('d26').R };
  const LIFT = 50;
  const n = v => Math.round(v * 10) / 10;
  // the kettle's width h below the head: nearly straight sides that round into the bottom
  const bowlR = (G, h) => h >= G.depth ? 0 : G.rx * Math.sqrt(1 - Math.pow(Math.max(0, h) / G.depth, 2.3));
  const line = pts => 'M' + pts.map(([x, y]) => `${n(x)},${n(y)}`).join(' L');
  // the pedal's footboard: where it is in its travel (0 = heel down, the lowest note; 1 = toe down, the highest)
  const travel = d => (tuning[d] - DRUMS[d].low) / (DRUMS[d].high - DRUMS[d].low);
  function footboard(d, p) {
    const G = GEO[d], a = (-10 + 20 * p) * Math.PI / 180, view = 40 * Math.PI / 180, half = 18 * Math.sin(view - a) / Math.sin(view);
    const toe = G.py - half, heel = G.py + half, x = G.px;
    return { toe, heel, points: `${n(x - 12.5)},${n(toe)} ${n(x + 12.5)},${n(toe)} ${n(x + 16)},${n(heel)} ${n(x - 16)},${n(heel)}` };
  }
  // the pedal's ends, whatever its travel (for its frame, and the label under it)
  const pedalEnds = d => { const a = footboard(d, 0), b = footboard(d, 1); return { toeTop: Math.min(a.toe, b.toe), heelLow: Math.max(a.heel, b.heel) }; };
  const slant = (d, y) => (y - GEO[d].py) * Math.tan(GEO[d].skew * Math.PI / 180);   // how far the slant moves a point of the pedal
  const gaugeX = (d, m) => { const W = GEO[d].gaugeW; return -W / 2 + 5 + (W - 10) * (m - DRUMS[d].low) / (DRUMS[d].high - DRUMS[d].low); };
  const tight = name => name.replace(/[♭♯]/, '<tspan dx="-1.6">$&</tspan>');   // (the sign comes from another font: pull it in against its letter)
  const labelAt = d => { const y = pedalEnds(d).heelLow + 14; return [GEO[d].px + slant(d, y), y]; };

  function drawing(o) {
    o = o || {};
    const id = o.id || 'tp', only = o.only || ORDER;
    const drum = d => {
      const Gm = GEO[d], { cx, rx, ry, hy, depth, foot, turn, face, px, py } = Gm, D = DRUMS[d];
      const P = (phi, r, h) => at(Gm, phi, r, h), R = h => bowlR(Gm, h);
      // the bowl's outline: its rim, then the lowest edge of the kettle seen from above
      const under = [];
      for (let i = 0; i <= 40; i++) {
        const dx = -rx * Math.cos(Math.PI * i / 40);
        let best = hy;
        for (let j = 0; j <= 80; j++) {
          const h = depth * j / 80, r = R(h);
          if (r >= Math.abs(dx)) best = Math.max(best, hy + h + K * Math.sqrt(r * r - dx * dx));
        }
        under.push([cx + dx, best]);
      }
      const bowl = `${line(under)} A${n(rx)},${n(ry)} 0 0 0 ${n(cx - rx)},${hy} Z`;
      const bottomY = Math.max(...under.map(p => p[1]));
      // a band of light (or shade) down the copper, following its curve
      const streak = (f, h0, h1) => { const pts = []; for (let j = 0; j <= 12; j++) { const h = h0 + (h1 - h0) * j / 12, r = R(h); pts.push([cx + f * r, hy + h + K * r * Math.sqrt(1 - f * f)]); } return line(pts); };
      // the struts: from just under the hoop, down the outside of the bowl, then in to the base ring
      const GAP = 4, KNEE = depth * 0.62;
      const strutR = h => {
        if (h <= KNEE) return R(h) + GAP;
        const u = (h - KNEE) / (BASE_H - KNEE), r0 = R(KNEE) + GAP;
        return r0 + (foot - r0) * (u * u * (3 - 2 * u));
      };
      const strut = phi => {
        const pts = []; for (let j = 0; j <= 16; j++) { const h = 6 + (BASE_H - 6) * j / 16; pts.push(P(phi, strutR(h), h)); }
        const dd = line(pts), [bx, by] = P(phi, R(6) + GAP, 6);
        return `<path d="${dd}" fill="none" stroke="#17191d" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>`
          + `<path d="${dd}" fill="none" stroke="#596069" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1 0)"/>`
          + `<rect x="${n(bx - 4.5)}" y="${n(by - 3)}" width="9" height="9" rx="1.5" fill="#22252b" stroke="#0e0f12" stroke-width=".8"/>`;
      };
      // (everything round the drum turns with it, so the pedal side faces the player)
      const angles = [0, 1, 2, 3, 4, 5, 6, 7].map(k => (22.5 + 45 * k) * Math.PI / 180 - turn);
      const front = angles.filter(p => Math.sin(p) > 0), back = angles.filter(p => Math.sin(p) <= 0);
      // a tension rod from the hoop down into its strut, with the T handle standing up above the hoop
      const rod = phi => {
        const [x, y] = P(phi, rx + 5, -3), [, y1] = P(phi, R(6) + GAP, 6);
        return `<path d="M${n(x)},${n(y)} V${n(y1)}" stroke="#4d565f" stroke-width="3"/><path d="M${n(x)},${n(y)} V${n(y1)}" stroke="#dfe5ea" stroke-width="1.4"/>`;
      };
      const handle = phi => { const [x, y] = P(phi, rx + 5, -3); return `<path d="M${n(x)},${n(y)} V${n(y - 9)} M${n(x - 4.5)},${n(y - 9)} H${n(x + 4.5)}" stroke="#4d565f" stroke-width="3.4" stroke-linecap="round"/><path d="M${n(x)},${n(y)} V${n(y - 9)} M${n(x - 4.5)},${n(y - 9)} H${n(x + 4.5)}" stroke="#dfe5ea" stroke-width="1.8" stroke-linecap="round"/>`; };
      // the base: a ring where the struts meet, a hub under the bowl, and three wheels (two at the front, one behind)
      const baseY = hy + BASE_H, ringArc = half => `M${n(cx - foot)},${n(baseY)} A${n(foot)},${n(foot * K)} 0 0 ${half === 'front' ? 0 : 1} ${n(cx + foot)},${n(baseY)}`;
      const wheels = [30, 150, 270].map(a => a * Math.PI / 180 - turn);
      const wheel = phi => {
        const [x, y] = P(phi, foot, BASE_H);
        return `<path d="M${n(x)},${n(y)} v7" stroke="#2b2f36" stroke-width="5"/><circle cx="${n(x)}" cy="${n(y + 11)}" r="5.2" fill="#1b1d21" stroke="#3a3f47" stroke-width="1.4"/><circle cx="${n(x)}" cy="${n(y + 11)}" r="1.6" fill="#9aa3ad"/>`;
      };
      const spoke = phi => { const [x, y] = P(phi, foot, BASE_H); return `<path d="M${cx},${n(baseY)} L${n(x)},${n(y)}" stroke="#1d2025" stroke-width="4.5" stroke-linecap="round"/>`; };
      const wheelsBack = wheels.filter(p => Math.sin(p) <= 0.2), wheelsFront = wheels.filter(p => Math.sin(p) > 0.2);
      // the tuning gauge, on the rim where it faces the player, along the rim's curve
      const [gx, gy] = P(face, rx, 0), gRot = Math.atan2(-K * Math.cos(face), Math.sin(face)) * 180 / Math.PI, W = Gm.gaugeW;
      const ticks = [];
      for (let m = D.low; m <= D.high; m++) {
        const x = gaugeX(d, m), inBest = m >= D.best[0] && m <= D.best[1], natural = SPELL[m % 12].length === 1;
        ticks.push(`<path d="M${n(x)},3 v${natural ? 4.2 : 2.6}" stroke="${inBest ? '#f4e8c8' : '#8a7f66'}" stroke-width="1"/>`);
      }
      const fb = footboard(d, travel(d)), { toeTop, heelLow } = pedalEnds(d), [lx, ly] = labelAt(d);
      const mid = hy + depth * 0.42;
      return `<g class="tp-drum ${d}">
        <ellipse cx="${cx}" cy="${n(baseY + 15)}" rx="${n(foot + 16)}" ry="${n((foot + 16) * K)}" fill="#000" opacity=".14"/>
        ${back.map(strut).join('')}
        ${wheelsBack.map(p => spoke(p) + wheel(p)).join('')}
        <path d="${ringArc('back')}" fill="none" stroke="#17191d" stroke-width="5"/>
        <!-- under the bowl: the spring housing and the rod down to the pedal -->
        <rect x="${cx - 5}" y="${n(bottomY - 8)}" width="10" height="${n(baseY - bottomY + 8)}" fill="url(#${id}Steel)" stroke="#4d565f" stroke-width="1"/>
        <rect x="${cx - 8}" y="${n(bottomY + 6)}" width="16" height="${n((baseY - bottomY) * 0.45)}" rx="3" fill="#23262c" stroke="#0e0f12" stroke-width="1"/>
        <ellipse cx="${cx}" cy="${n(baseY)}" rx="13" ry="5" fill="#1d2025" stroke="#0e0f12" stroke-width="1"/>
        ${wheelsFront.map(spoke).join('')}
        <path d="${bowl}" fill="url(#${id}Copper)" stroke="#5a2a0e" stroke-width="1.4"/>
        <path d="${bowl}" fill="url(#${id}Shade)"/>
        <path d="${streak(-0.5, 8, depth * 0.9)}" fill="none" stroke="#ffe7c8" stroke-width="${n(rx * 0.09)}" stroke-linecap="round" opacity=".42"/>
        <path d="${streak(-0.56, 10, depth * 0.8)}" fill="none" stroke="#ffffff" stroke-width="${n(rx * 0.025)}" stroke-linecap="round" opacity=".55"/>
        <path d="${streak(0.72, 10, depth * 0.85)}" fill="none" stroke="#3a1606" stroke-width="${n(rx * 0.06)}" stroke-linecap="round" opacity=".22"/>
        <!-- the bowl's lip, under the hoop -->
        <path d="M${n(cx - R(7))},${n(hy + 7)} A${n(R(7))},${n(R(7) * K)} 0 0 0 ${n(cx + R(7))},${n(hy + 7)}" fill="none" stroke="#5a2a0e" stroke-width="1.2" opacity=".55"/>
        ${front.map(strut).join('')}
        <path d="${ringArc('front')}" fill="none" stroke="#17191d" stroke-width="5.4"/><path d="${ringArc('front')}" fill="none" stroke="#596069" stroke-width="1.4" transform="translate(0 -1.4)"/>
        ${wheelsFront.map(wheel).join('')}
        <!-- the head, its collar, and the counterhoop over it -->
        <g data-pad="${d}">
          <ellipse cx="${cx}" cy="${hy}" rx="${n(rx + 5)}" ry="${n(ry + 4)}" fill="url(#${id}Steel)" stroke="#3d444c" stroke-width="1.4"/>
          <ellipse cx="${cx}" cy="${hy}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#${id}Head)" stroke="#a89c80" stroke-width="1"/>
          <ellipse cx="${cx}" cy="${hy}" rx="${n(rx - 5)}" ry="${n(ry - 2)}" fill="none" stroke="#d9cfb6" stroke-width="2.2" opacity=".8"/>
          <g class="tp-ripple ${d}" opacity="0" style="pointer-events:none; transform-box: fill-box; transform-origin: center">
            <ellipse cx="${cx}" cy="${hy}" rx="${n(rx - 8)}" ry="${n(ry - 3)}" fill="none" stroke="var(--accent, #a5532b)" stroke-width="2.4"/>
          </g>
          <ellipse class="tp-glow ${d}" cx="${cx}" cy="${hy}" rx="${n(rx)}" ry="${n(ry)}" fill="#fff6cf" opacity="0" style="pointer-events:none"/>
          <path d="M${n(cx - rx - 5)},${hy} A${n(rx + 5)},${n(ry + 4)} 0 0 0 ${n(cx + rx + 5)},${hy} v6 A${n(rx + 5)},${n(ry + 4)} 0 0 1 ${n(cx - rx - 5)},${hy + 6} Z" fill="url(#${id}Hoop)" stroke="#3d444c" stroke-width="1"/>
        </g>
        ${front.map(rod).join('')}
        ${angles.map(handle).join('')}
        <!-- the tuning gauge: its pointer moves with the pedal (pale marks: the drum's best fifth) -->
        <g transform="translate(${n(gx)} ${n(gy)}) rotate(${n(gRot)})" style="pointer-events:none">
          <rect x="${n(-W / 2)}" y="1.5" width="${W}" height="9" rx="2.5" fill="#23262c" stroke="#0e0f12" stroke-width="1" class="tp-gauge ${d}"/>
          ${ticks.join('')}
          <path class="tp-pointer ${d}" d="M${n(gaugeX(d, tuning[d]))},.5 l-2.8,-4.6 h5.6 Z M${n(gaugeX(d, tuning[d]))},1.5 v8.5" fill="#ffd257" stroke="#ffd257" stroke-width="1.4" style="transition: transform .18s ease-out"/>
        </g>
        <!-- the note the drum is tuned to, as the gauge reads it -->
        <g style="pointer-events:none">
          <rect x="${n(cx - 25)}" y="${n(mid - 4)}" width="50" height="36" rx="9" fill="#fffaf2" stroke="#5a2a0e" stroke-width="1.4" opacity=".95"/>
          <text class="tp-note ${d}" x="${cx}" y="${n(mid + 21)}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" font-size="24" fill="#3b1a08">${nameOf(spelled[d])}</text>
        </g>
        <!-- the pedal, on the floor in front of the base, pointing at the player: toe down for a higher note, heel down for a lower one -->
        <g data-pedal="${d}" class="tp-pedal" style="cursor: ns-resize" transform="translate(${n(px)} ${n(py)}) skewX(${n(Gm.skew)}) translate(${n(-px)} ${n(-py)})">
          <rect x="${n(px - 24)}" y="${n(py - 28)}" width="48" height="54" fill="transparent"/>
          <path d="M${n(px - 6)},${n(Math.min(toeTop + 2, baseY + foot * K * Math.sin(face) - 2))} L${n(px - 9)},${n(toeTop + 4)} H${n(px + 9)} L${n(px + 6)},${n(Math.min(toeTop + 2, baseY + foot * K * Math.sin(face) - 2))} Z" fill="#1d2025" stroke="#0e0f12" stroke-width="1"/>
          <path d="M${n(px - 19.5)},${n(heelLow + 2.5)} L${n(px - 15.5)},${n(toeTop - 2)} H${n(px + 15.5)} L${n(px + 19.5)},${n(heelLow + 2.5)} Z" fill="#1d2025" stroke="#0e0f12" stroke-width="1.2" stroke-linejoin="round"/>
          <polygon class="tp-board ${d}" points="${fb.points}" fill="url(#${id}Board)" stroke="#0e0f12" stroke-width="1.4" stroke-linejoin="round"/>
          <g class="tp-grip ${d}" stroke="#6b737d" stroke-width="1" opacity=".7"></g>
          <text class="tp-toe ${d}" x="${n(px)}" y="${n(fb.toe + 8)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="7" font-weight="bold" fill="#3b4048">▲</text>
          <text class="tp-heel ${d}" x="${n(px)}" y="${n(fb.heel - 2.5)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="7" font-weight="bold" fill="#3b4048">▼</text>
        </g>
        <!-- under the pedal: the drum's size and how far its pedal goes -->
        <text x="${n(lx)}" y="${n(ly)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11.5" font-weight="bold" fill="#5b6270" style="pointer-events:none">${D.size}″ · ${tight(nameOfMidi(D.low))} to ${tight(nameOfMidi(D.high))}</text>
      </g>`;
    };
    // a timpani mallet: a long wooden shaft, a soft felt ball
    const mallet = (hand, [hx, hy]) => {
      const ex = hx + (hand === 'L' ? -64 : 64), ey = hy - LIFT - 62, y = hy - LIFT;
      return `<g class="tp-mallet ${hand}" style="pointer-events:none">
        <path d="M${n(hx)},${n(y)} L${n(ex)},${n(ey)}" stroke="#6b4a22" stroke-width="5.4" stroke-linecap="round"/>
        <path d="M${n(hx)},${n(y)} L${n(ex)},${n(ey)}" stroke="#d9b47a" stroke-width="3.4" stroke-linecap="round"/>
        <ellipse cx="${n(hx)}" cy="${n(y)}" rx="12" ry="11" fill="url(#${id}Felt)" stroke="#a89878" stroke-width="1.2"/>
        <path d="M${n(hx - 11)},${n(y)} Q${n(hx)},${n(y + 3.5)} ${n(hx + 11)},${n(y)}" fill="none" stroke="#bfb08e" stroke-width="1" stroke-dasharray="1.6 1.6"/>
      </g>`;
    };
    return `<defs>
        <linearGradient id="${id}Copper" x1="0" x2="1"><stop offset="0" stop-color="#6e3413"/><stop offset=".18" stop-color="#b8692f"/><stop offset=".38" stop-color="#e9a874"/><stop offset=".55" stop-color="#c47838"/><stop offset=".82" stop-color="#8e4519"/><stop offset="1" stop-color="#5c2a0e"/></linearGradient>
        <linearGradient id="${id}Steel" x1="0" x2="1"><stop offset="0" stop-color="#626b76"/><stop offset=".35" stop-color="#e6ebef"/><stop offset=".7" stop-color="#a3adb7"/><stop offset="1" stop-color="#555e68"/></linearGradient>
        <linearGradient id="${id}Hoop" x1="0" x2="1"><stop offset="0" stop-color="#7c8691"/><stop offset=".3" stop-color="#f2f5f7"/><stop offset=".55" stop-color="#b9c2ca"/><stop offset=".8" stop-color="#e3e8ec"/><stop offset="1" stop-color="#6b747e"/></linearGradient>
        <radialGradient id="${id}Head" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fbf7ec"/><stop offset=".7" stop-color="#efe6cf"/><stop offset="1" stop-color="#ddd0b0"/></radialGradient>
        <radialGradient id="${id}Felt" cx=".38" cy=".34" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#efe7d6"/><stop offset="1" stop-color="#cfc3a6"/></radialGradient>
        <linearGradient id="${id}Shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0f02" stop-opacity="0"/><stop offset=".5" stop-color="#2a0f02" stop-opacity="0"/><stop offset="1" stop-color="#2a0f02" stop-opacity=".5"/></linearGradient>
        <linearGradient id="${id}Board" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9ea7b0"/><stop offset=".35" stop-color="#eef1f4"/><stop offset=".7" stop-color="#c3cad1"/><stop offset="1" stop-color="#8c959f"/></linearGradient>
      </defs>
      ${BACK_FIRST.filter(d => only.includes(d)).map(drum).join('')}
      ${o.noMallets ? '' : mallet('L', HOME.L) + mallet('R', HOME.R)}`;
  }
  // the box the drawing fills (for the page's viewBox, the Pit's seat and the icon): of all four drums, or some
  function boxOf(list) {
    list = list || ORDER;
    const x0 = Math.min(...list.map(d => GEO[d].cx - GEO[d].rx - 11)), x1 = Math.max(...list.map(d => GEO[d].cx + GEO[d].rx + 11));
    const y1 = Math.max(...list.map(d => labelAt(d)[1] + 4));
    return { x0: Math.floor(Math.min(x0, HOME.L[0] - 66)), y0: 8, x1: Math.ceil(Math.max(x1, HOME.R[0] + 66)), y1: Math.ceil(y1) };
  }
  drawing.box = boxOf();
  drawing.boxOf = boxOf;

  let artApi = null;
  function art(svg) {
    const B = drawing.box;
    svg.setAttribute('viewBox', `${B.x0} ${B.y0} ${B.x1 - B.x0} ${B.y1 - B.y0}`);
    svg.innerHTML = drawing();
    const q = s => svg.querySelector(s);
    const el = { L: q('.tp-mallet.L'), R: q('.tp-mallet.R') };
    let timers = [];
    const move = (hand, dx, dy, ms, ease) => { el[hand].style.transition = `transform ${ms}ms ${ease}`; el[hand].style.transform = `translate(${dx}px, ${dy}px)`; };
    const boardAt = {}, anim = {}, pointer0 = {};
    ORDER.forEach(d => { boardAt[d] = travel(d); pointer0[d] = gaugeX(d, tuning[d]); });   // (where each gauge's pointer was drawn)
    function drawBoard(d, p) {
      const fb = footboard(d, p), x = GEO[d].px;
      q('.tp-board.' + d).setAttribute('points', fb.points);
      q('.tp-toe.' + d).setAttribute('y', n(fb.toe + 8));
      q('.tp-heel.' + d).setAttribute('y', n(fb.heel - 2.5));
      let grip = '';
      for (let k = 1; k < 5; k++) { const y = fb.toe + (fb.heel - fb.toe) * (0.24 + k * 0.1); grip += `<path d="M${n(x - 10)},${n(y)} H${n(x + 10)}"/>`; }
      q('.tp-grip.' + d).innerHTML = grip;
    }
    ORDER.forEach(d => drawBoard(d, boardAt[d]));
    const api = {
      stroke(s) {
        const hand = s.hand, [sx, sy] = SPOT(s.drum)[hand], [hx, hy] = HOME[hand], dx = sx - hx, dy = sy - hy;
        move(hand, dx, dy + LIFT, LEAD, 'ease-in');
        timers.push(setTimeout(() => {
          move(hand, dx, dy, 170, 'ease-out');
          const glow = q('.tp-glow.' + s.drum), ripple = q('.tp-ripple.' + s.drum);
          glow.getAnimations().forEach(a => a.cancel());
          glow.animate([{ opacity: 0.12 + 0.35 * s.amp }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
          ripple.getAnimations().forEach(a => a.cancel());
          ripple.animate([{ opacity: Math.min(0.9, 0.25 + 0.7 * s.amp), transform: 'scale(.25)' }, { opacity: 0, transform: 'scale(1)' }], { duration: 520, easing: 'ease-out' });
        }, LEAD));
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        ['L', 'R'].forEach(hand => move(hand, 0, 0, 280, 'ease-out'));
        over.L = 1; over.R = 2;
      },
      // a drum tuned to another note: its pedal and gauge follow, and every drum's note is written again (a
      // spelling may change with another drum's note)
      tuned(d) {
        ORDER.forEach(x => { q('.tp-note.' + x).textContent = nameOf(spelled[x]); });
        q('.tp-pointer.' + d).style.transform = `translateX(${n(gaugeX(d, tuning[d]) - pointer0[d])}px)`;
        cancelAnimationFrame(anim[d]);
        const from = boardAt[d], to = travel(d), t0 = performance.now();
        const step = now => {
          const k = Math.min(1, (now - t0) / 140);
          boardAt[d] = from + (to - from) * (1 - Math.pow(1 - k, 2));
          drawBoard(d, boardAt[d]);
          if (k < 1) anim[d] = requestAnimationFrame(step);
        };
        anim[d] = requestAnimationFrame(step);
      },
      // the pedal will not go further: the gauge flashes
      limit(d) {
        const g = q('.tp-gauge.' + d);
        g.getAnimations().forEach(a => a.cancel());
        g.animate([{ fill: '#c2334d' }, { fill: '#23262c' }], { duration: 500, easing: 'ease-out' });
      },
    };
    artApi = api;
    return api;
  }
  art.drawing = drawing;

  // ---------- tuning: the pedals, the keys, the key menu ----------
  let app = null;
  // the 3D picture (percussion-3d/perc-timpani.js), once it has been asked for: its pedals and gauges follow too
  const solid = (what, ...args) => { const v = app && app.view3d; if (v && v.model[what]) { v.model[what](...args); v.kick(); } };
  function setNote(d, m, quiet) {
    const D = DRUMS[d];
    if (m < D.low || m > D.high) {
      if (artApi) artApi.limit(d);
      solid('limit', d);
      if (app && !quiet) app.showTech(`The ${D.size}″ drum goes no ${m < D.low ? 'lower than ' + nameOfMidi(D.low) : 'higher than ' + nameOfMidi(D.high)}`, 1600);
      return false;
    }
    if (m === tuning[d]) return true;
    tuning[d] = m;
    saveTuning();
    respell();
    if (artApi) artApi.tuned(d);
    solid('tune', d, m);
    if (voiceApi) voiceApi.retune(d);
    if (app) {
      app.renotate();
      if (!quiet) app.showTech(drumName(d) + ' → ' + nameOf(spelled[d]) + (m < D.best[0] ? ' (slack)' : m > D.best[1] ? ' (tight)' : ''), 1300);
      refreshTune();
    }
    return true;
  }
  function refreshTune() {
    const sel = document.getElementById('tuneSel');
    if (sel) { const k = KEYS.findIndex(k => k.notes.every((m, i) => tuning[ORDER[i]] === m)); sel.value = k >= 0 ? String(k) : ''; }
    const words = document.getElementById('tuneWords');
    if (words) words.textContent = listWords(ORDER.map(d => nameOf(spelled[d])));
  }

  // keys for the pedals: one column of the keyboard for each drum, the top key for its toe and the one under it for
  // its heel (U J, I K, O L, P ;), on the right hand, while Z X C V strike the drums on the left
  const PEDAL_KEYS = { u: ['d32', 1], j: ['d32', -1], i: ['d29', 1], k: ['d29', -1], o: ['d26', 1], l: ['d26', -1], p: ['d23', 1], ';': ['d23', -1] };

  function ready(a) {
    app = a;
    const svg = document.getElementById('instrument');
    // the pedals: a press on the toe half goes up a half step, on the heel half down; or slide along the pedal
    svg.addEventListener('pointerdown', e => {
      const ped = e.target.closest('[data-pedal]');
      if (!ped) return;
      e.preventDefault();
      const d = ped.dataset.pedal, toSvg = ev => { const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse()); return p.y; };
      const y0 = toSvg(e), start = tuning[d], part = y0 < GEO[d].py ? 'toe' : 'heel';
      let dragged = false;
      ped.setPointerCapture(e.pointerId);
      const moveFn = ev => {
        const dy = y0 - toSvg(ev);
        if (!dragged && Math.abs(dy) < 6) return;
        dragged = true;
        const want = start + Math.trunc(dy / 9);
        setNote(d, Math.max(DRUMS[d].low, Math.min(DRUMS[d].high, want)), false);
        if (want < DRUMS[d].low || want > DRUMS[d].high) { artApi.limit(d); solid('limit', d); }
      };
      const upFn = () => {
        ped.removeEventListener('pointermove', moveFn); ped.removeEventListener('pointerup', upFn); ped.removeEventListener('pointercancel', upFn);
        if (!dragged) setNote(d, tuning[d] + (part === 'toe' ? 1 : -1));
      };
      ped.addEventListener('pointermove', moveFn); ped.addEventListener('pointerup', upFn); ped.addEventListener('pointercancel', upFn);
    });
    window.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      const act = PEDAL_KEYS[e.key.toLowerCase()];
      if (!act) return;
      e.preventDefault();
      setNote(act[0], tuning[act[0]] + act[1]);
    });
    // the key menu, under the picture
    const row = document.createElement('div');
    row.className = 'tune-row';
    row.innerHTML = `<label for="tuneSel">Tuned to <b id="tuneWords"></b></label>
      <select id="tuneSel" title="Tune all four drums at once, to a key's key note, fifth and fourth">
        <option value="">Tune to a key…</option>
        ${KEYS.map((k, i) => `<option value="${i}">in ${k.key}: ${k.notes.map(nameOfMidi).join(' ')}</option>`).join('')}
      </select>`;
    document.getElementById('padRow').after(row);
    const sel = row.querySelector('select');
    sel.addEventListener('change', () => {
      const k = KEYS[Number(sel.value)];
      if (sel.value === '' || !k) return;
      ORDER.forEach((d, i) => setNote(d, k.notes[i], true));
      app.showTech('Timpani in ' + k.key, 1300);
      sel.blur();
    });
    refreshTune();
  }

  const range = d => `${nameOfMidi(DRUMS[d].low)} up to ${nameOfMidi(DRUMS[d].high)}`;
  const bestFifth = d => `${nameOfMidi(DRUMS[d].best[0])} to ${nameOfMidi(DRUMS[d].best[1])}`;
  OrchestraPercussion.start({
    id: 'timpani', name: 'Timpani', tempo: 80,
    pitched: { pitchOf: e => spelled[drumOf(e)] },
    rhythms: RHYTHMS, strokes, tech, voice, art, ready,
    // the 3D picture: it starts at the notes the drums are tuned to, and its pedals work like the drawing's
    // (a press on a toe = a half step up, on a heel = a half step down)
    ready3d: view => { ORDER.forEach(d => view.model.tune(d, tuning[d], true)); view.kick(); },
    part3d: id => { const [end, d] = id.split(':'); if (DRUMS[d]) setNote(d, tuning[d] + (end === 'toe' ? 1 : -1)); },
    tipText: r => r.tip.replace(/\{(32|29|26|23)\}/g, (_, s) => nameOf(spelled['d' + s])),
    hint: 'The pedals tune the drums: press a toe (▲) to go higher, a heel (▼) to go lower.',
    pads: [
      { id: 'd32', label: '32″', key: 'z', mods: ['d32'], len: 2.5 },
      { id: 'd29', label: '29″', key: 'x', mods: ['d29'], len: 2.5 },
      { id: 'd26', label: '26″', key: 'c', mods: ['d26'], len: 2.5 },
      { id: 'd23', label: '23″', key: 'v', mods: ['d23'], len: 2.5 },
    ],
    settingsHtml: `<div class="sp-section">
        <h3>The drums</h3>
        <p class="sp-about">Four drums, each with its own notes: as far as its pedal goes.</p>
        <table class="tp-ranges">
          <tr><th>Drum</th><th>Pedal goes</th><th>Sounds best</th></tr>
          ${ORDER.map(d => `<tr><td>${DRUMS[d].size}″</td><td>${range(d)}</td><td>${bestFifth(d)}</td></tr>`).join('')}
        </table>
        <p class="sp-about">The best fifth is marked pale on each drum's gauge; below it the head is slack, above it tight. Next to each other the drums overlap by a few notes, so a note can often go on either of two drums.</p>
        <p class="sp-about">Press a pedal's <b>toe</b> (▲, the end nearer the drum) for a half step higher, its <b>heel</b> (▼) for a half step lower, or slide along the pedal. Keys: <b>U</b> / <b>J</b> the 32″ pedal, <b>I</b> / <b>K</b> the 29″, <b>O</b> / <b>L</b> the 26″, <b>P</b> / <b>;</b> the 23″ (top key up, the key under it down). <b>Z X C V</b> strike the drums. Move a pedal while a drum is ringing and the note slides.</p>
        <p class="sp-about">They stand in an arc round the player, the biggest on the left, as most American and British players set them up (many German and Austrian players have the low drums on the right).</p>
        <p class="sp-about">The <b>3D</b> button shows the set as it really stands: a horseshoe round the player, every pedal pointing in at the player's feet. Under the picture, <b>All four</b> keeps the set together; <b>32″</b>, <b>29″</b>, <b>26″</b> or <b>23″</b> takes that one drum out of the set to look at closely (its pedal, its gauge, underneath).</p>
      </div>`,
    legend: [
      'Timpani music is written on the <b>bass clef</b> at the notes the drums are tuned to. Change a pedal and every rhythm is written again at the new notes, sharps and flats included.',
      '<b>Three slashes</b> through a stem are a roll: single strokes, the mallets taking turns fast. A <b>hairpin</b> under it: it grows louder. <b>&gt;</b> is an accent.',
      'A <b>dot</b> by a note: play it short, stopping the ring with the fingers (damping). A note with no dot is left to ring. A <b>tiny note</b> with a slash is a flam.',
    ],
    about: [
      'Timpani (kettledrums) are the orchestra’s drums with notes. A head is stretched over a copper bowl; the tighter it is pulled, the higher the note. The pedal pulls all the tension rods at once, so the player can change the note in a moment, even in the middle of a piece.',
      'For two hundred years the orchestra had two, tuned to the key note and the fifth note of the piece (listen to them alone, hammering those two notes, at the start of Richard Strauss’s “Also sprach Zarathustra”). Today a timpanist usually has a set of four, 32, 29, 26 and 23 inches across: a bigger drum goes lower, and with four the player has more notes ready at once.',
    ],
  });
})();
