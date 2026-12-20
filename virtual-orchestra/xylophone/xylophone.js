// Virtual Xylophone: the orchestra's xylophone, its pictures, its sound, and its examples for two mallets and four.
// The page's frame is index.html; what all the orchestra's percussion share (playing a bar of music in time, the
// buttons and settings) is orchestra-percussion.js.
//
// THE INSTRUMENT is the standard concert xylophone: 3½ octaves, 44 rosewood bars from F to C, each over its own
// resonator tube. It sounds an octave higher than its music is written (written F3 to C7, sounding F4 to C8), so the
// examples below are written the way a player reads them, and `bar` numbers count the bars from the lowest (0) up.
//
// What is different from the other percussion:
//   - it has two flat pictures of the same instrument (from above, from the side), and mallets that travel from bar
//     to bar; behind the 3D button is a model of it that can be turned round (percussion-3d/perc-xylophone.js, which
//     REPEATS the measurements below in millimetres: change both together);
//   - it draws its own notation (treble clef, chords, stickings): notate(), below;
//   - it has two sets of ten examples. The player chooses two mallets or four (never an example: see the top of
//     orchestra-percussion.js), and the ten written for those mallets are the ones on the page.
//
// HOW AN EXAMPLE IS WRITTEN: as in orchestra-percussion.js (q e s h, dots, r for rests), and after the slash:
//   C5   E5+G5   C4+G4+C5+E5      the written note, or the notes of a chord joined with +  (C#5, Bb4)
//   L  R                          two mallets: which hand plays a single note
//   1  23  1234                   four mallets: which mallets, numbered from the left, lowest note first
//   roll  cresc  >                a roll, a roll that grows, an accent
//   gl                            a glissando from this note to the next one (one mallet slides along the front row)
(function () {
  'use strict';
  const OP = OrchestraPercussion;

  // ---------- the bars ----------
  // Measured in centimetres, as on a real instrument: bars 3.8 wide and 2.2 thick, 4.8 from one to the next, 38 long
  // at the bottom F down to 13.5 at the top C. The front row (the naturals) is nearest the player; the back row (the
  // sharps and flats) is raised and overlaps it a little, each bar standing over the gap between two naturals.
  const LOW = 65, COUNT = 44, WRITTEN_LOW = 53;          // MIDI: the lowest bar sounds F4 and is written F3
  const IS_NATURAL = [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1];
  const NAME = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  const STEP = 4.8, BAR_W = 3.8, LEN_LOW = 38, LEN_HIGH = 13.5, SPAN = STEP * 26;
  const lenAt = x => LEN_LOW - (LEN_LOW - LEN_HIGH) * (x - STEP / 2) / (SPAN - STEP);
  const NAT_Y = 0.4, ACC_Y = 1.6;                          // where the two rows meet (the player is at +y)
  const BARS = [];
  for (let i = 0, k = -1; i < COUNT; i++) {
    const midi = LOW + i, natural = !!IS_NATURAL[midi % 12];
    if (natural) k++;
    const x = natural ? STEP / 2 + STEP * k : STEP * (k + 1), len = lenAt(x);
    BARS.push({ i, midi, natural, name: NAME[midi % 12], x, len, y0: natural ? NAT_Y : ACC_Y - len, y1: natural ? NAT_Y + len : ACC_Y,
      hz: 440 * Math.pow(2, (midi - 69) / 12) });
  }
  const NATS = BARS.filter(b => b.natural), ACCS = BARS.filter(b => !b.natural);
  const YMIN = ACC_Y - LEN_LOW;                            // the edge furthest from the player
  // Where a mallet lands: the middle of a natural; the near tip of a sharp or flat (as players do, to save the reach).
  // `off` -1 / +1: the two mallets of a roll on one bar, a little apart.
  const spot = (b, off) => b.natural ? [b.x, b.y0 + b.len / 2 + (off || 0) * 1.9] : [b.x + (off || 0) * 0.9, ACC_Y - 1.5];
  // each bar's resonator: a tube closed at the bottom, a quarter of the note's wavelength long (the top ones are
  // made longer than that, with a stopper inside)
  const tubeLen = b => 4 + 7200 / b.hz;

  // ---------- reading the notes of an example ----------
  const LETTERS = 'CDEFGAB', SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, SIGN = { '': '', '#': '♯', b: '♭' };
  function readPitch(text, where) {
    const m = /^([A-G])([#b]?)(\d)$/.exec(text);
    if (!m) throw new Error(`${where}: cannot read the note "${text}"`);
    const oct = Number(m[3]), written = 12 * (oct + 1) + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0), bar = written - WRITTEN_LOW;
    if (bar < 0 || bar >= COUNT) throw new Error(`${where}: the xylophone has no ${text}`);
    return { letter: m[1], acc: m[2], oct, pos: oct * 7 + LETTERS.indexOf(m[1]) - 34, bar, name: m[1] + SIGN[m[2]] };   // pos: steps from the middle line (B4)
  }
  function prepare(r) {
    const where = `"${r.name}"`;
    r.events.forEach(e => {
      if (e.rest) return;
      const notes = [];
      let stick = '';
      e.mods.forEach(m => {
        if (/^[A-G][#b]?\d(\+[A-G][#b]?\d)*$/.test(m)) m.split('+').forEach(t => notes.push(readPitch(t, where)));
        else if (/^[LR]$/.test(m) || /^[1-4]{1,4}$/.test(m)) stick = m;
      });
      if (!notes.length) throw new Error(`${where}: a note with no pitch`);
      notes.sort((a, b) => a.pos - b.pos);
      const roll = e.mods.has('roll');
      let mallets;
      if (r.set === 2) {
        if (notes.length > 2) throw new Error(`${where}: two mallets cannot play ${notes.length} notes at once`);
        if (notes.length === 1 && !roll && !/^[LR]$/.test(stick)) throw new Error(`${where}: ${notes[0].name} needs L or R`);
        mallets = notes.length === 2 ? [0, 1] : [stick === 'R' ? 1 : 0];
      } else {
        if (!stick) stick = { 4: '1234', 3: '124', 2: '23', 1: '2' }[notes.length];
        if (stick.length !== notes.length || !/^[1-4]+$/.test(stick)) throw new Error(`${where}: ${notes.length} notes but mallets "${stick}"`);
        mallets = [...stick].map(c => Number(c) - 1);
      }
      e.xy = { r, notes, mallets, roll, cresc: e.mods.has('cresc'), gliss: e.mods.has('gl'), stick,
        label: roll || notes.length > 2 || (r.set === 2 && notes.length > 1) ? '' : stick };
    });
    // a glissando needs to know where it is going
    const sounding = r.events.filter(e => !e.rest);
    sounding.forEach((e, j) => { if (e.xy.gliss) { if (!sounding[j + 1]) throw new Error(`${where}: a glissando to nowhere`); e.xy.to = sounding[j + 1].xy.notes[0].bar; } });
  }

  // ---------- the examples: ten for two mallets, ten for four; in each set five in 4/4 and five in 6/8, easy first ----------
  const RHYTHMS = [
    // two mallets
    { set: 2, meter: '4/4', name: 'Hand to hand', notes: 'e/C5,L e/D5,R e/E5,L e/F5,R e/G5,L e/A5,R e/B5,L e/C6,R,>',
      tip: 'A scale, one note for each hand in turn: left, right, left, right. The letters under the notes say which hand plays.' },
    { set: 2, meter: '4/4', name: 'Two notes at once', notes: 'q/C5+E5 q/D5+F5 e/E5+G5 e/D5+F5 q/C5+E5,>',
      tip: 'Both mallets land together, each on its own bar (a double stop). Here they stay two bars apart and move in step.' },
    { set: 2, meter: '4/4', name: 'The roll', notes: 'h/G5,roll,cresc q/C6,>,R q/C5,L',
      tip: 'A wooden bar rings for only a moment. To hold a note, the mallets take turns on it very fast: a roll (the three slashes). This one grows, then two short notes answer it.' },
    { set: 2, meter: '4/4', name: 'Broken chords', notes: 's/C5,L s/E5,R s/G5,L s/C6,R s/G5,L s/E5,R s/C5,L s/E5,R s/F5,L s/A5,R s/C6,L s/A5,R q/G5,>,L',
      tip: 'The notes of a chord one after another, in quick sixteenth notes. The hands leap past each other to keep taking turns.' },
    { set: 2, meter: '4/4', name: 'Run and glissando', notes: 's/C5,L s/C#5,R s/D5,L s/D#5,R s/E5,L s/F5,R s/F#5,L s/G5,R q/C5,gl,L q/C6,>,R',
      tip: 'First every bar in turn, front row and back row (a chromatic run). Then a glissando: one mallet slides along the front row, and the other lands on the top note.' },
    { set: 2, meter: '6/8', name: 'Long, short', notes: 'q/G5,R e/E5,L q/C6,R e/G5,L',
      tip: 'The lilt of 6/8: a long note and a short one in each big beat.' },
    { set: 2, meter: '6/8', name: 'Climbing in thirds', notes: 'e/C5,L e/E5,R e/D5,L e/F5,R e/E5,L e/G5,R',
      tip: 'Up two bars, back one, up two again. The left hand follows the right hand up the instrument.' },
    { set: 2, meter: '6/8', name: 'Every note twice', notes: 's/G5,R s/G5,L s/E5,R s/E5,L s/C5,R s/C5,L s/D5,R s/D5,L s/F5,R s/F5,L s/B4,R s/B4,L',
      tip: 'Each note of the tune is played twice, right then left: an old xylophone habit that makes a tune sparkle (listen for it in ragtime xylophone solos).' },
    { set: 2, meter: '6/8', name: 'Octaves', notes: 'q./C4+C5,> e/E4+E5 e/G4+G5 e/C5+C6',
      tip: 'The same note in both hands, eight bars apart. The mallets keep their distance and travel together.' },
    { set: 2, meter: '6/8', name: 'Roll, then run', notes: 'q./A4,roll,cresc s/A4,L s/C5,R s/E5,L s/G#5,R e/A5,>,L',
      tip: 'A growing roll on a low bar, then a dash up the instrument, with one bar from the back row, to an accent.' },
    // four mallets
    { set: 4, meter: '4/4', name: 'Four notes at once', notes: 'q/C4+G4+C5+E5 q/C4+A4+C5+F5 q/D4+G4+B4+F5 q/C4+G4+C5+E5,>',
      tip: 'Two mallets in each hand, so four bars sound together. The mallets are numbered 1 to 4 from the left. Watch each hand open and close to fit the chord.' },
    { set: 4, meter: '4/4', name: 'Rolled chords', notes: 'h/C4+G4+C5+E5,roll,cresc h/C4+A4+C5+F5,roll',
      tip: 'To hold a chord, the hands take turns very fast: the left pair, the right pair, the left pair.' },
    { set: 4, meter: '4/4', name: 'One mallet at a time', notes: 'e/C4,1 e/G4,2 e/C5,3 e/E5,4 e/F5,4 e/C5,3 e/A4,2 e/C4,1',
      tip: 'Each mallet plays alone: 1, 2, 3, 4 up one chord, then 4, 3, 2, 1 down the next. The numbers under the notes say which mallet.' },
    { set: 4, meter: '4/4', name: 'Left chord, right tune', notes: 'e/C4+G4,12 e/E5,3 e/C4+G4,12 e/G5,4 e/C4+A4,12 e/F5,3 e/C4+G4,12 e/E5,3',
      tip: 'The left hand plays two notes on each beat with mallets 1 and 2; the right hand answers with a tune, one mallet at a time.' },
    { set: 4, meter: '4/4', name: 'Up and down the four', notes: 's/C4,1 s/G4,2 s/C5,3 s/E5,4 s/E5,4 s/C5,3 s/G4,2 s/C4,1 s/C4,1 s/A4,2 s/C5,3 s/F5,4 q/C4+G4+C5+E5,>',
      tip: 'The same four mallets, fast: each hand rocks from one mallet to the other. Then all four land together.' },
    { set: 4, meter: '6/8', name: 'Rocking chord', notes: 'e/C4,1 e/G4,2 e/C5,3 e/E5,4 e/C5,3 e/G4,2',
      tip: 'Six eighth notes: up the four mallets and back, 1 2 3 4 3 2. The hands hardly move; the chord rocks.' },
    { set: 4, meter: '6/8', name: 'Left pair, right pair', notes: 'e/C4+G4,12 e/C5+E5,34 e/C4+G4,12 e/C4+A4,12 e/C5+F5,34 e/C4+A4,12',
      tip: 'Two notes in each hand, and the hands take turns: left, right, left.' },
    { set: 4, meter: '6/8', name: 'Bass and tune', notes: 'e/C4+G4,12 e/E5,3 e/G5,4 e/C4+A4,12 e/F5,3 e/A5,4',
      tip: 'Like a waltz: on each big beat a low pair of notes from the left hand, then two notes of tune from the right.' },
    { set: 4, meter: '6/8', name: 'Roll to a chord', notes: 'q./D4+G4+B4+F5,roll,cresc q./C4+G4+C5+E5,>',
      tip: 'A rolled chord that grows, and the chord it leads to, struck once and left to ring.' },
    { set: 4, meter: '6/8', name: 'All together', notes: 's/C4,1 s/G4,2 s/C5,3 s/E5,4 s/C5,3 s/G4,2 e/C4+A4,12 e/C5+F5,34 e/C4+G4+C5+E5,>',
      tip: 'One mallet at a time, then hand to hand, then all four at once.' },
  ];
  RHYTHMS.forEach((r, i) => { r.slot = i % 10; });

  // ---------- how the instrument is set (the player's choices) ----------
  // Which picture and how many mallets are never saved: it opens from above with two mallets. What is written on
  // the bars, and which octave the computer keys play, are kept in this browser.
  const SETUP_KEY = 'virtual-xylophone-setup';
  const setup = { view: 'top', mallets: 2, labels: 'none', base: 7 };       // base: the bar the A key plays (a C)
  try {
    const s = JSON.parse(localStorage.getItem(SETUP_KEY)) || {};
    if (['none', 'notes', 'keys'].includes(s.labels)) setup.labels = s.labels;
    if ([-5, 7, 19, 31].includes(s.base)) setup.base = s.base;
  } catch (e) { /* private window */ }
  const saveSetup = () => { try { localStorage.setItem(SETUP_KEY, JSON.stringify({ labels: setup.labels, base: setup.base })); } catch (e) { /* private window */ } };

  // ---------- what one written note turns into ----------
  // Single strokes: { at (seconds after the note begins), bar, m (which mallet, 0 = the leftmost), amp }. Each stroke
  // is also told what its mallet plays next (`next`), so the picture can carry the mallet there in good time.
  const clock = { r: null, base: 0, lastAt: -1, last: [null, null, null, null] };
  let artApi = null;
  function strokes(e, dur, amp, lib) {
    if (e.pad) return [{ at: 0, bar: e.pad.bar, m: artApi ? artApi.pick(e.pad.bar) : 0, amp: amp * (e.pad.soft || 1), slide: !!e.pad.slide }];
    const p = e.xy, tick = dur / e.dur, out = [];
    if (clock.r !== p.r) { clock.r = p.r; clock.base = 0; clock.lastAt = -1; clock.last = [null, null, null, null]; }
    else if (e.at <= clock.lastAt) clock.base += OP.METERS[p.r.meter].bar * tick;       // the bar has come round again
    clock.lastAt = e.at;
    const T = clock.base + e.at * tick;
    const add = (at, bar, m, a, more) => {
      const s = Object.assign({ at, bar, m, amp: a }, more), prev = clock.last[m];
      if (prev) prev.s.next = { bar, off: s.off || 0, dt: T + at - prev.T, slide: !!s.slide };
      clock.last[m] = { s, T: T + at };
      out.push(s);
    };
    const many = p.notes.length >= 3 ? 0.6 : p.notes.length === 2 ? 0.82 : 1;     // a chord is not four times as loud as a note
    if (p.roll) {
      // the mallets (or the hands) take turns: about 13 strokes a second at the bottom of the instrument, 17 at the top
      let A, B;
      if (p.notes.length === 1) {
        const pair = p.r.set === 2 ? [0, 1] : [1, 2];
        A = [{ bar: p.notes[0].bar, m: pair[0], off: -1 }]; B = [{ bar: p.notes[0].bar, m: pair[1], off: 1 }];
      } else {
        const all = p.notes.map((nt, j) => ({ bar: nt.bar, m: p.mallets[j], off: 0 })), leftMax = p.r.set === 2 ? 0 : 1;
        A = all.filter(x => x.m <= leftMax); B = all.filter(x => x.m > leftMax);
        if (!A.length || !B.length) { A = all.slice(0, 1); B = all.slice(1); }
      }
      const rate = 13 + 4 * p.notes[0].bar / (COUNT - 1), count = Math.max(4, Math.round(dur * rate));
      for (let k = 0; k < count; k++) {
        const a = amp * (p.cresc ? 0.26 + 0.62 * Math.pow(k / (count - 1), 1.3) : 0.58) * (0.92 + 0.16 * lib.rand());
        (k % 2 ? B : A).forEach(x => add(k * dur / count, x.bar, x.m, a * (A.length + B.length > 2 ? 0.85 : 1), { off: x.off }));
      }
    } else {
      p.notes.forEach((nt, j) => add(0, nt.bar, p.mallets[j], amp * many));
      if (p.gliss) {
        // the same mallet slides along the naturals, up to (not onto) the note the glissando is going to
        const from = p.notes[0].bar, dir = p.to > from ? 1 : -1, run = [];
        for (let b = from + dir; b !== p.to; b += dir) if (BARS[b].natural) run.push(b);
        run.forEach((b, k) => add(dur * (0.46 + 0.5 * (k + 1) / (run.length + 1)), b, p.mallets[0], amp * (0.3 + 0.3 * k / run.length), { slide: true }));
      }
    }
    return out;
  }
  const tech = e => {
    if (e.pad) return BARS[e.pad.bar].name;
    const p = e.xy, names = p.notes.map(nt => nt.name).join(' ');
    return p.roll ? 'Roll · ' + names : p.gliss ? 'Glissando from ' + names
      : p.notes.length >= 3 ? 'Chord · ' + names : p.notes.length === 2 ? (p.r.set === 4 ? `Mallets ${p.stick[0]} and ${p.stick[1]} · ` : 'Two notes · ') + names
      : (p.r.set === 4 ? 'Mallet ' + p.stick : p.stick === 'L' ? 'Left hand' : 'Right hand') + ' · ' + names;
  };

  // ---------- the sound ----------
  // A xylophone bar is carved underneath so that its second way of ringing sits a twelfth above the note (three times
  // its pitch: on a marimba it is four times), which is what makes a xylophone sound bright and hollow. Hard mallets
  // add a click and higher, shorter-lived partials; the tube under the bar makes the note itself louder and speaks a
  // few thousandths of a second late. Everything dies away fast: about a fifth of a second at the bottom, much less
  // at the top. Each bar's sound is made once, in two layers, so a harder stroke can be brighter and not just louder.
  function voice(lib) {
    const make = b => {
      const f = b.hz, tau = 0.17 * Math.pow(440 / f, 0.5), len = Math.min(2.4, tau * 11 + 0.08);
      const body = lib.data(len);
      lib.sine(body, f, 1, tau, { phase: 0, rise: 0.0005 });
      lib.sine(body, f, 0.4, tau * 0.8, { phase: 0, rise: 0.011 });                  // the resonator answering
      lib.sine(body, f * 3.003, 0.3, tau * 0.42, { rise: 0.0004 });
      lib.level(body, 1);
      lib.mix(body, lib.layer(0.05, c => lib.noise(c, 1, 0.006, { f: Math.min(f * 1.4, 1500), q: 1.1 })), 0.1);   // wood knocked
      const bright = lib.data(Math.min(0.9, tau * 5 + 0.05));
      lib.sine(bright, f * 3.003, 1, tau * 0.42, { rise: 0.0003 });
      lib.sine(bright, f * 6.14, 0.42, tau * 0.2, { rise: 0.0003 });
      lib.sine(bright, f * 9.6, 0.16, tau * 0.11, { rise: 0.0003 });
      lib.level(bright, 1);
      lib.mix(bright, lib.layer(0.03, c => lib.noise(c, 1, 0.0013, { f: 5600, q: 0.8 })), 0.55);   // the mallet's click
      lib.mix(bright, lib.layer(0.04, c => lib.noise(c, 1, 0.0035, { f: 2100, q: 1.2 })), 0.3);
      const even = Math.pow(700 / f, 0.16);                                          // the top is not left to shout
      return { body: lib.buffer(body, 0.7 * even), bright: lib.buffer(bright, 0.5 * even) };
    };
    const buf = BARS.map(make);
    return {
      stroke(s, t) {
        const ctx = lib.ctx, g = ctx.createGain(), bg = ctx.createGain(), a = ctx.createBufferSource(), b = ctx.createBufferSource();
        t = Math.max(t, ctx.currentTime);
        a.buffer = buf[s.bar].body; b.buffer = buf[s.bar].bright;
        g.gain.value = s.amp;
        bg.gain.value = (s.slide ? 0.45 : 0.3 + 0.75 * Math.pow(s.amp, 1.4));        // harder = brighter
        a.connect(g); b.connect(bg); bg.connect(g); g.connect(lib.out);
        a.start(t); b.start(t);
        a.onended = () => g.disconnect();
      },
    };
  }

  // ---------- the two pictures ----------
  // Both are drawn from the measurements above. FROM ABOVE: straight down, the player at the bottom edge, low notes
  // on the left, 5 units to a centimetre. FROM THE SIDE: the player's side again, but from off to the left and only
  // a little above, so the stand, the resonator tubes and the mallets can be seen (drawn further down).
  const LEAD = 45;                       // ms: the picture is told about a stroke this long before it sounds
  const VIEW_W = 720, VIEW_H = 480;
  const TS = 5, TX0 = 48, TY0 = 204;
  const Z_NAT = 86, Z_ACC = 88.5, THICK = 2.2;           // how high the bars' tops are (cm)
  const n = v => Math.round(v * 10) / 10;
  const D = y => y - YMIN;
  // where the cords run: through each bar at the two places it does not move when it rings (22.4% in from each end)
  const NODES = [x => ACC_Y - 0.776 * lenAt(x), x => ACC_Y - 0.224 * lenAt(x), x => NAT_Y + 0.224 * lenAt(x), x => NAT_Y + 0.776 * lenAt(x)];
  const ENDS = { low: { x: -4.1, y0: YMIN - 2.4, y1: NAT_Y + LEN_LOW + 2.4 }, high: { x: SPAN + 4.1, y0: ACC_Y - lenAt(SPAN) - 1.6, y1: NAT_Y + lenAt(SPAN) + 1.6 } };
  // The colour a bar lights up in when it is struck: its note's colour, the same ones as on the other instruments
  // (C red, D orange, E yellow, F green, G teal, A blue, B purple); a sharp or flat runs from the colour of the note
  // below it to the colour of the note above.
  const NOTE_COLORS = { C: '#FF3B30', D: '#FF8A00', E: '#FFF200', F: '#34C759', G: '#30C0C6', A: '#007AFF', B: '#AF52DE' };
  const BELOW = 'CCDDEFFGGAAB', ABOVE = 'CDDEEFGGAABB';
  const noteTint = (id, b) => b.natural ? NOTE_COLORS[BELOW[b.midi % 12]] : `url(#${id}Tint${b.midi % 12})`;
  const tintDefs = id => [1, 3, 6, 8, 10].map(pc => `<linearGradient id="${id}Tint${pc}" x1="0" x2="1"><stop offset=".12" stop-color="${NOTE_COLORS[BELOW[pc]]}"/><stop offset=".88" stop-color="${NOTE_COLORS[ABOVE[pc]]}"/></linearGradient>`).join('');
  function seeded(seed) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }

  function drawing(o) {
    o = o || {};
    const id = o.id || 'xy', lite = !!o.lite, views = o.views || ['top', 'front'];
    const defs = `<defs>
      <linearGradient id="${id}Wood" x1="0" x2="1"><stop offset="0" stop-color="#4e2110"/><stop offset=".09" stop-color="#7d3b1c"/><stop offset=".32" stop-color="#a5582c"/><stop offset=".56" stop-color="#b36531"/><stop offset=".82" stop-color="#8f4722"/><stop offset="1" stop-color="#4a1e0e"/></linearGradient>
      <linearGradient id="${id}Sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".02"/><stop offset=".3" stop-color="#fff" stop-opacity=".17"/><stop offset=".62" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
      <linearGradient id="${id}Far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0a03" stop-opacity=".42"/><stop offset="1" stop-color="#1c0a03" stop-opacity="0"/></linearGradient>
      <linearGradient id="${id}Tube" x1="0" x2="1"><stop offset="0" stop-color="#5e666f"/><stop offset=".16" stop-color="#aab2ba"/><stop offset=".36" stop-color="#f4f6f8"/><stop offset=".58" stop-color="#b3bbc3"/><stop offset=".86" stop-color="#7d8690"/><stop offset="1" stop-color="#4f5760"/></linearGradient>
      <linearGradient id="${id}Frame" x1="0" x2="1"><stop offset="0" stop-color="#101216"/><stop offset=".3" stop-color="#3a3f47"/><stop offset=".55" stop-color="#22252b"/><stop offset="1" stop-color="#0c0d10"/></linearGradient>
      <linearGradient id="${id}Rail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3b22"/><stop offset=".25" stop-color="#3a2415"/><stop offset="1" stop-color="#22140b"/></linearGradient>
      <filter id="${id}Soft" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
      ${lite ? '' : tintDefs(id)}
      <radialGradient id="${id}Ball" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f1ead6"/><stop offset="1" stop-color="#b9ad8c"/></radialGradient>
    </defs>`;
    return defs + (views.includes('top') ? topView(id, lite, o) : '') + (views.includes('front') ? frontView(id, lite, o) : '');
  }

  // one mallet's parts (the same in both pictures; the page moves them): its shadow on the bars, its shaft, its ball
  const malletParts = (id, view, k) => `<g class="xy-mallet ${view}" data-m="${k}" style="pointer-events:none">
      <ellipse class="sh" fill="#000" opacity=".3"/>${view === 'top' ? '<line class="ss" stroke="#000" stroke-width="3" stroke-linecap="round" opacity=".1"/>' : ''}
      <line class="sa" stroke="#6b4a22" stroke-width="${view === 'top' ? 5 : 4}" stroke-linecap="round"/><line class="sb" stroke="#dcb57c" stroke-width="${view === 'top' ? 3.1 : 2.3}" stroke-linecap="round"/>
      <circle class="hd" fill="url(#${id}Ball)" stroke="#8f8364" stroke-width="1"/>
    </g>`;

  function topView(id, lite, o) {
    const X = x => n(TX0 + x * TS), Y = y => n(TY0 + y * TS), S = v => n(v * TS);
    const poly = pts => pts.map(([x, y]) => X(x) + ',' + Y(y)).join(' ');
    const rnd = seeded(20261217);
    const xa = -1.2, xb = SPAN + 1.2, L = ENDS.low, H = ENDS.high;
    let g = '';
    // the dark well between the outer rails (the resonators are down there)
    g += `<polygon points="${poly([[xa, NODES[0](xa)], [xb, NODES[0](xb)], [xb, NODES[3](xb)], [xa, NODES[3](xa)]])}" fill="#17100b"/>`;
    // the four rails, the cord along each, and a post in every gap to keep the bars apart
    NODES.forEach((f, r) => {
      g += `<polygon points="${poly([[xa, f(xa) - 1.2], [xb, f(xb) - 1.2], [xb, f(xb) + 1.2], [xa, f(xa) + 1.2]])}" fill="url(#${id}Rail)" stroke="#170d06" stroke-width=".8"/>`;
      g += `<path d="M${X(xa)},${Y(f(xa))} L${X(xb)},${Y(f(xb))}" stroke="#d9c9a3" stroke-width="1.5"/>`;
      const posts = r < 2 ? [...new Set(ACCS.flatMap(b => [b.x - STEP / 2, b.x + STEP / 2]))] : Array.from({ length: 27 }, (_, k) => STEP * k);
      g += posts.map(x => `<circle cx="${X(x)}" cy="${Y(f(x))}" r="1.8" fill="#c3cad1" stroke="#454c55" stroke-width=".8"/>`).join('');
    });
    // the two end boards of the frame
    [L, H].forEach(E => {
      g += `<rect x="${X(E.x - 2.9)}" y="${Y(E.y0)}" width="${S(5.8)}" height="${S(E.y1 - E.y0)}" rx="5" fill="url(#${id}Frame)" stroke="#07080a" stroke-width="1"/>`
        + `<rect x="${X(E.x - 1.7)}" y="${Y(E.y0 + 1.4)}" width="${S(1.1)}" height="${S(E.y1 - E.y0 - 2.8)}" rx="2" fill="#fff" opacity=".1"/>`;
    });
    const bar = b => {
      const x = X(b.x - BAR_W / 2), w = S(BAR_W), y = Y(b.y0), h = S(b.len), warm = rnd() < 0.5, tint = n(rnd() * 0.16);
      let s = `<g class="xy-bar" data-bar="${b.i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.2" fill="url(#${id}Wood)" stroke="#2a1105" stroke-width=".9"/>`
        + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.2" fill="${warm ? '#e58b45' : '#260b03'}" opacity="${tint}"/>`;
      if (!lite) {                         // the grain of the wood, running the length of the bar
        for (let j = 0; j < 3; j++) {
          const gx = x + w * (0.2 + 0.3 * j + (rnd() - 0.5) * 0.12), a = (rnd() - 0.5) * 3.4, c = (rnd() - 0.5) * 3.4;
          s += `<path d="M${n(gx)},${n(y + 2.5)} C${n(gx + a)},${n(y + h * 0.33)} ${n(gx - a)},${n(y + h * 0.66)} ${n(gx + c)},${n(y + h - 2.5)}" fill="none" stroke="#35130580" stroke-width="${n(0.6 + rnd() * 0.5)}" stroke-linecap="round"/>`;
        }
      }
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.2" fill="url(#${id}Sheen)"/>`
        + `<path d="M${n(x + 1.6)},${n(y + 1.3)} H${n(x + w - 1.6)}" stroke="#ffd9ae" stroke-width="1" opacity=".3"/>`;
      if (!lite) {
        s += `<text class="xy-label" data-i="${b.i}" x="${n(x + w / 2)}" y="${n(y + h - 6)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="bold" fill="#fff1d6" stroke="#2a1105" stroke-width="2.2" paint-order="stroke" style="pointer-events:none"></text>`
          + `<rect class="xy-glow" data-glow="${b.i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.2" fill="${noteTint(id, b)}" opacity="0" style="pointer-events:none"/>`;
      }
      return s + '</g>';
    };
    g += BARS.map(b => `<rect x="${n(X(b.x - BAR_W / 2) + 2)}" y="${n(Y(b.y0) + 3)}" width="${S(BAR_W)}" height="${S(b.len)}" rx="2.2" fill="#000" opacity=".13" style="pointer-events:none"/>`).join('');
    g += NATS.map(bar).join('');
    // the back row stands higher: its shadow falls on the ends of the front row
    g += ACCS.map(b => `<rect x="${n(X(b.x - BAR_W / 2) + 2.5)}" y="${n(Y(b.y0) + 4)}" width="${S(BAR_W)}" height="${S(b.len)}" rx="2.2" fill="#000" opacity=".3" style="pointer-events:none"/>`).join('');
    g += ACCS.map(bar).join('');
    if (!lite) {
      g += `<g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="#9ca3af" style="pointer-events:none">
        <text x="${VIEW_W - 12}" y="24" text-anchor="end" font-size="13" font-weight="700" letter-spacing=".06em">FROM ABOVE</text>
        <text x="${VIEW_W - 12}" y="41" text-anchor="end" font-size="11.5">The player stands at the bottom edge.</text>
        <text x="${VIEW_W - 12}" y="56" text-anchor="end" font-size="11.5">Low notes on the left, high on the right.</text>
      </g>`;
    }
    if (!o.noMallets) g += [0, 1, 2, 3].map(k => malletParts(id, 'top', k)).join('');
    return `<g class="xy-view top">${g}</g>`;
  }

  // ---------- the picture from the side ----------
  // A camera on the player's side of the instrument, off to the left and a little above, looking across the bars
  // (so the low notes are nearest, and the stand, the tubes and the mallets are all in the picture). P() puts a
  // point of the instrument (x along it, y towards the player, z up from the floor, all in centimetres) on the
  // page, and says how many page units a centimetre is worth there (things further away are drawn smaller).
  const FOOT_Y0 = -29, FOOT_Y1 = 31;                     // the stand's feet, from the far castor to the near one
  const CAM = (() => {
    const rad = Math.PI / 180, yaw = 27 * rad, pitch = 26 * rad, dist = 470, at = [SPAN / 2, 1, 50];
    const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
    const fw = [sy * cp, -cy * cp, -sp], rt = [cy, sy, 0], up = [sy * sp, -cy * sp, cp];
    const eye = at.map((v, i) => v - fw[i] * dist);
    const raw = (x, y, z) => {
      const a = x - eye[0], b = y - eye[1], c = z - eye[2], w = a * fw[0] + b * fw[1] + c * fw[2];
      return [(a * rt[0] + b * rt[1]) / w, -(a * up[0] + b * up[1] + c * up[2]) / w, w];
    };
    return { raw, eye, squash: sp };
  })();
  const FIT = (() => {                                   // the whole instrument, and room over it for the mallets, on the page
    const L = ENDS.low, H = ENDS.high, inst = [], room = [];
    [L, H].forEach(E => [E.x - 3.2, E.x + 3.2].forEach(x => {
      [E.y0, E.y1].forEach(y => inst.push(CAM.raw(x, y, Z_ACC + 0.5)));
      [FOOT_Y0 - 1, FOOT_Y1 + 1].forEach(y => inst.push(CAM.raw(x, y, 0)));
    }));
    room.push(CAM.raw(H.x, 0, Z_ACC + 12), CAM.raw(L.x, L.y0, Z_ACC + 3));
    const box = pts => ({ x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), y0: Math.min(...pts.map(p => p[1])), y1: Math.max(...pts.map(p => p[1])) });
    const a = box(inst.concat(room)), b = box(inst), page = { x0: 16, x1: VIEW_W - 16, y0: 10, y1: VIEW_H - 8 };
    const f = Math.min((page.x1 - page.x0) / (a.x1 - a.x0), (page.y1 - page.y0) / (a.y1 - a.y0));
    const ox = (page.x0 + page.x1) / 2 - f * (a.x0 + a.x1) / 2, oy = page.y1 - f * a.y1;
    return { f, ox, oy, box: { x0: Math.floor(ox + f * b.x0) - 2, x1: Math.ceil(ox + f * b.x1) + 2, y0: Math.floor(oy + f * b.y0) - 2, y1: Math.ceil(oy + f * b.y1) + 2 } };
  })();
  const P = (x, y, z) => { const r = CAM.raw(x, y, z); return [FIT.ox + FIT.f * r[0], FIT.oy + FIT.f * r[1], FIT.f / r[2]]; };
  const pstr = pts => pts.map(p => n(p[0]) + ',' + n(p[1])).join(' ');
  // the outline of a solid thing: the smallest shape with no dents that holds all its corners
  function hull(pts) {
    const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], hi = [];
    for (const p of s) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (const p of s.reverse()) { while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  // a block standing on the flat outline `plan` (its corners [x, y], going round), from z0 up to z1: its outline,
  // the sides the camera can see (`end` for those that face the player, `side` for the others), then its top
  function prism(plan, z0, z1, c) {
    const T = plan.map(([x, y]) => P(x, y, z1)), B = plan.map(([x, y]) => P(x, y, z0)), len = plan.length;
    let area = 0;
    plan.forEach((a, i) => { const b = plan[(i + 1) % len]; area += a[0] * b[1] - b[0] * a[1]; });
    const sgn = area < 0 ? -1 : 1;
    let s = `<polygon points="${pstr(hull(T.concat(B)))}" fill="${c.side}" stroke="${c.line}" stroke-width="${c.w || 0.8}" stroke-linejoin="round"/>`;
    plan.forEach((a, i) => {
      const j = (i + 1) % len, b = plan[j], nx = (b[1] - a[1]) * sgn, ny = -(b[0] - a[0]) * sgn;
      if ((CAM.eye[0] - a[0]) * nx + (CAM.eye[1] - a[1]) * ny <= 0) return;
      if (Math.abs(ny) > Math.abs(nx)) s += `<polygon points="${pstr([T[i], T[j], B[j], B[i]])}" fill="${c.end}"/>`;
    });
    return s + `<polygon points="${pstr(T)}" fill="${c.top}"/>`;
  }
  const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

  function frontView(id, lite, o) {
    const L = ENDS.low, H = ENDS.high, rnd = seeded(20261218), MID = 1;
    const METAL = { top: '#5b616b', side: '#1c1f24', end: '#31353c', line: '#07080a' };
    const BOARD = { top: '#4a4f58', side: '#17191d', end: '#2a2d33', line: '#07080a' };
    const RAIL = { top: '#3a2415', side: '#190e07', end: '#2c1b10', line: '#100803', w: 0.6 };
    const xa = -1.2, xb = SPAN + 1.2;
    const top = b => b.natural ? Z_NAT : Z_ACC;
    let g = '';
    // on the floor: the shadow of the whole instrument (the light is in front of it, on the left)
    if (!lite) {
      const fl = pts => pstr(pts.map(([x, y]) => P(x, y, 0)));
      g += `<g filter="url(#${id}Soft)" style="pointer-events:none"><polygon points="${fl([[L.x + 2, -26], [H.x + 8, -18], [H.x + 8, 10], [L.x + 6, 24]])}" fill="#000" opacity=".1"/></g>`;
    }
    // a castor: its wheel (the camera sees its left face) and the fork that holds it
    const castor = (x, y) => {
      const ring = (dx, r) => Array.from({ length: 14 }, (_, k) => P(x + dx, y + r * Math.cos(k * Math.PI / 7), 3.6 + r * Math.sin(k * Math.PI / 7)));
      const p = P(x, y, 0);
      return (lite ? '' : `<ellipse cx="${n(p[0] + 2)}" cy="${n(p[1])}" rx="${n(5 * p[2])}" ry="${n(1.6 * p[2])}" fill="#000" opacity=".2"/>`)
        + `<polygon points="${pstr(hull(ring(-1.4, 3.6).concat(ring(1.4, 3.6))))}" fill="#0e0f12" stroke="#000" stroke-width=".7"/>`
        + `<polygon points="${pstr(ring(-1.4, 3.6))}" fill="#25282e" stroke="#4a5059" stroke-width=".8"/><polygon points="${pstr(ring(-1.4, 1.3))}" fill="#aeb6bf"/>`
        + prism(rect(x - 2, x + 2, y - 2.4, y + 2.4), 6, 8.6, METAL);
    };
    // the stand at one end: two castors, the foot they are under, the post (the top half slides in the bottom half)
    const leg = E => castor(E.x, FOOT_Y0 + 3) + castor(E.x, FOOT_Y1 - 3)
      + prism(rect(E.x - 2.3, E.x + 2.3, FOOT_Y0, FOOT_Y1), 8.6, 12.6, METAL)
      + prism(rect(E.x - 2.5, E.x + 2.5, MID - 3, MID + 3), 12.6, 47, METAL)
      + prism(rect(E.x - 1.8, E.x + 1.8, MID - 2.2, MID + 2.2), 47, 78, METAL)
      + (lite ? '' : (() => { const k = P(E.x - 2.5, MID + 0.4, 43); return `<circle cx="${n(k[0])}" cy="${n(k[1])}" r="${n(1.5 * k[2])}" fill="#0b0c0e" stroke="#596069" stroke-width=".8"/>`; })());
    // the board across each end of the frame
    const board = E => prism(rect(E.x - 2.9, E.x + 2.9, E.y0, E.y1), 77, Z_NAT + 0.8, BOARD)
      + (lite ? '' : `<polygon points="${pstr([P(E.x - 2.9, E.y0 + 1, Z_NAT + 0.8), P(E.x - 2.9, E.y1 - 1, Z_NAT + 0.8), P(E.x - 1.9, E.y1 - 1.6, Z_NAT + 0.8), P(E.x - 1.9, E.y0 + 1.6, Z_NAT + 0.8)])}" fill="#fff" opacity=".12"/>`);
    // one of the four rails the bars lie on (their cords run along its top)
    const rail = r => {
      const f = NODES[r], zt = (r < 2 ? Z_ACC : Z_NAT) - THICK - 0.6;
      return prism([[xa, f(xa) - 1.2], [xb, f(xb) - 1.2], [xb, f(xb) + 1.2], [xa, f(xa) + 1.2]], zt - 3.2, zt, RAIL);
    };
    // the posts that stand in the gaps between the bars (only their tops show)
    const pins = r => {
      if (lite) return '';
      const f = NODES[r], z = r < 2 ? Z_ACC : Z_NAT;
      const at = r < 2 ? [...new Set(ACCS.flatMap(b => [b.x - STEP / 2, b.x + STEP / 2]))] : Array.from({ length: 27 }, (_, k) => STEP * k);
      return `<path d="${at.map(x => { const a = P(x, f(x), z - 0.2), b = P(x, f(x), z + 0.3); return `M${n(a[0])},${n(a[1])} L${n(b[0])},${n(b[1])}`; }).join(' ')}" stroke="#aab1b9" stroke-width="1.1" stroke-linecap="round" opacity=".8" style="pointer-events:none"/>`;
    };
    // a bar's resonator: a tube hanging under the middle of it
    const tube = b => {
      const zt = top(b) - THICK - 3.6, y = (b.y0 + b.y1) / 2, r = 2.05;
      const ring = z => Array.from({ length: 12 }, (_, k) => P(b.x + r * Math.cos(k * Math.PI / 6), y + r * Math.sin(k * Math.PI / 6), z));
      const pts = pstr(hull(ring(zt).concat(ring(zt - tubeLen(b)))));
      return `<g data-bar="${b.i}"><polygon points="${pts}" fill="url(#${id}Tube)" stroke="#434a53" stroke-width=".7" stroke-linejoin="round"/>`
        + (b.natural ? '' : `<polygon points="${pts}" fill="#0b0d10" opacity=".45"/>`)
        + (lite ? '' : `<polygon points="${pstr(ring(zt))}" fill="#14171b" stroke="#6b737d" stroke-width=".6"/>`)
        + (lite ? '' : `<polygon class="xy-glow" data-glow="${b.i}" points="${pts}" fill="${noteTint(id, b)}" opacity="0" style="pointer-events:none"/>`) + '</g>';
    };
    const WOODS = ['#a9562a', '#b3602f', '#9d4d26', '#ba6a34', '#a55329', '#ae5a2c'];
    const bar = b => {
      const z1 = top(b), z0 = z1 - THICK, x0 = b.x - BAR_W / 2, x1 = b.x + BAR_W / 2;
      const at = (u, v) => P(x0 + BAR_W * u, b.y0 + b.len * v, z1);
      const T = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)], N = [P(x0, b.y1, z0), P(x1, b.y1, z0)];
      const out = pstr(hull(T.concat(N, [P(x0, b.y0, z0)]))), wood = WOODS[Math.floor(rnd() * WOODS.length)];
      let s = `<g class="xy-bar" data-bar="${b.i}"><polygon points="${out}" fill="#552411" stroke="#2a1105" stroke-width=".8" stroke-linejoin="round"/>`
        + `<polygon points="${pstr(T)}" fill="${wood}"/>`
        + `<polygon points="${pstr([T[3], T[2], N[1], N[0]])}" fill="#c58048"/>`;          // the end that faces the player
      if (!lite) {
        const ln = pts => 'M' + pts.map(p => n(p[0]) + ',' + n(p[1])).join(' L');
        s += `<polygon points="${pstr([at(0.16, 0.02), at(0.52, 0.02), at(0.52, 0.98), at(0.16, 0.98)])}" fill="#ffd9ae" opacity=".2"/>`
          + `<polygon points="${pstr([at(0.8, 0), at(1, 0), at(1, 1), at(0.8, 1)])}" fill="#2a0d03" opacity=".24"/>`
          + `<polygon points="${pstr([at(0, 0), at(1, 0), at(1, 0.2), at(0, 0.2)])}" fill="#1c0a03" opacity=".14"/>`;
        for (let j = 0; j < 2; j++) {      // the grain of the wood, running the length of the bar
          const u = 0.3 + 0.36 * j + (rnd() - 0.5) * 0.14, w = (rnd() - 0.5) * 0.16;
          s += `<path d="${ln([at(u, 0.04), at(u + w, 0.36), at(u - w, 0.68), at(u + w * 0.5, 0.96)])}" fill="none" stroke="#35130570" stroke-width="${n(0.5 + rnd() * 0.4)}" stroke-linejoin="round"/>`;
        }
        s += `<path d="${ln([T[3], T[2]])}" stroke="#ffe3c2" stroke-width=".9" opacity=".6"/>`
          + `<polygon class="xy-glow" data-glow="${b.i}" points="${out}" fill="${noteTint(id, b)}" opacity="0" style="pointer-events:none"/>`;
      }
      return s + '</g>';
    };
    const far = list => list.slice().reverse();          // from the far end of a row to the near one
    // the far end of the stand, then everything between the two ends from the back to the front, then the near end
    g += leg(H) + board(H);
    g += rail(0) + far(ACCS).map(tube).join('') + rail(1);
    g += prism(rect(L.x + 2.5, H.x - 2.5, MID - 1.7, MID + 1.7), 38, 41.6, METAL);       // the bar that joins the two posts
    g += rail(2) + far(NATS).map(tube).join('') + rail(3);
    g += far(NATS).map(bar).join('') + pins(2) + pins(3);
    g += far(ACCS).map(bar).join('') + pins(0) + pins(1);
    g += leg(L) + board(L);
    if (!lite) {
      g += `<g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="#9ca3af" style="pointer-events:none">
        <text x="12" y="24" font-size="13" font-weight="700" letter-spacing=".06em">FROM THE SIDE</text>
        <text x="12" y="41" font-size="11.5">The player's side, seen from the left:</text>
        <text x="12" y="56" font-size="11.5">the low notes are nearest.</text>
      </g>`;
    }
    if (!o.noMallets) g += [0, 1, 2, 3].map(k => malletParts(id, 'front', k)).join('');
    return `<g class="xy-view front">${g}</g>`;
  }
  drawing.frontBox = FIT.box;

  // ---------- the picture, moving ----------
  // Each mallet is somewhere over the bars (x, y in centimetres), `h` centimetres above them, and over the front row
  // (z = 0) or the raised back row (z = 1). A stroke brings it down onto its bar; then it lifts and is carried over
  // the bar it plays next, to wait there. Both pictures are drawn from the same numbers.
  function art(svg) {
    svg.setAttribute('viewBox', `0 0 ${VIEW_W} ${VIEW_H}`);
    svg.innerHTML = drawing({ id: 'xy' });
    const q = s => svg.querySelector(s), qa = s => [...svg.querySelectorAll(s)];
    const viewEl = { top: q('.xy-view.top'), front: q('.xy-view.front') };
    const glows = BARS.map(b => qa(`[data-glow="${b.i}"]`)), labels = qa('.xy-label');
    const parts = view => [0, 1, 2, 3].map(k => { const g = q(`.xy-mallet.${view}[data-m="${k}"]`); return { g, sh: g.querySelector('.sh'), ss: g.querySelector('.ss'), sa: g.querySelector('.sa'), sb: g.querySelector('.sb'), hd: g.querySelector('.hd') }; });
    const elTop = parts('top'), elFront = parts('front');
    const REST = 7;
    const mals = [0, 1, 2, 3].map(k => ({ k, x: 0, y: 0, z: 0, h: REST, p: null, l: null, tx: 0, hitAt: -1e9, ver: 0 }));
    let count = 2, timers = [], raf = 0, until = 0;
    const active = () => mals.slice(0, count);
    const homes = () => (count === 2 ? [8, 13] : [5, 8, 12, 15]).map(k => spot(NATS[k]));
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const set = (el, o) => { for (const k in o) el.setAttribute(k, o[k]); };

    // where the far end of each shaft is: in the player's hand. Two mallets: one in each hand. Four: two in each hand,
    // their shafts crossing in the palm, so the pair opens and closes like scissors.
    function shaftEnds(list) {
      const body = list.reduce((a, m) => a + m.x, 0) / list.length, out = [];
      const end = (m, hx, hy) => { const dx = hx - m.x, dy = hy - m.y, len = Math.hypot(dx, dy) || 1, k = (len + 6) / len; return [m.x + dx * k, m.y + dy * k]; };
      if (list.length === 2) list.forEach((m, j) => { out[j] = end(m, m.x + (body + (j ? 10 : -10) - m.x) * 0.3, m.y + 30); });
      else [[0, 1], [2, 3]].forEach(([a, b]) => {
        const A = list[a], B = list[b], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, half = Math.hypot(B.x - A.x, B.y - A.y) / 2;
        const hx = mx + (body - mx) * 0.12, hy = my + Math.sqrt(Math.max(144, 29 * 29 - half * half));
        out[a] = end(A, hx, hy); out[b] = end(B, hx, hy);
      });
      return out;
    }
    function render() {
      const list = active(), ends = shaftEnds(list);
      list.forEach((m, j) => {
        const [gx, gy] = ends[j];
        // from above: higher = a little bigger, its shadow further off
        const X = TX0 + m.x * TS, Y = TY0 + m.y * TS, GX = TX0 + gx * TS, GY = TY0 + gy * TS, t = elTop[j], sx = m.h * 0.9, sy = m.h * 1.5;
        set(t.sh, { cx: n(X + sx), cy: n(Y + sy), rx: n(7.2 + m.h * 0.2), ry: n(7.2 + m.h * 0.2), opacity: n(0.34 - m.h * 0.018) });
        set(t.ss, { x1: n(X + sx), y1: n(Y + sy), x2: n(GX + sx * 1.6), y2: n(GY + sy * 1.6) });
        set(t.sa, { x1: n(X), y1: n(Y), x2: n(GX), y2: n(GY) }); set(t.sb, { x1: n(X), y1: n(Y), x2: n(GX), y2: n(GY) });
        set(t.hd, { cx: n(X), cy: n(Y), r: n(7.4 + m.h * 0.13) });
        // from the side: the hand is on the player's side of the bars, a little higher than the ball
        const zt = Z_NAT + (Z_ACC - Z_NAT) * m.z, f = elFront[j];
        const bl = P(m.x, m.y, zt + 1.6 + m.h), hd = P(gx, gy, zt + 8 + m.h * 0.35), sh = P(m.x + m.h * 0.35, m.y - m.h * 0.3, zt);
        set(f.sh, { cx: n(sh[0]), cy: n(sh[1]), rx: n((1.8 + m.h * 0.06) * sh[2]), ry: n((1.8 + m.h * 0.06) * sh[2] * CAM.squash), opacity: n(0.36 - m.h * 0.02) });
        set(f.sa, { x1: n(bl[0]), y1: n(bl[1]), x2: n(hd[0]), y2: n(hd[1]) }); set(f.sb, { x1: n(bl[0]), y1: n(bl[1]), x2: n(hd[0]), y2: n(hd[1]) });
        set(f.hd, { cx: n(bl[0]), cy: n(bl[1]), r: n(1.75 * bl[2]) });
      });
    }
    function step(m, now) {
      if (m.p) {
        const u = m.p.t1 > m.p.t0 ? clamp((now - m.p.t0) / (m.p.t1 - m.p.t0), 0, 1) : 1, e = u * u * (3 - 2 * u);
        m.x = m.p.x0 + (m.p.x1 - m.p.x0) * e; m.y = m.p.y0 + (m.p.y1 - m.p.y0) * e; m.z = m.p.z0 + (m.p.z1 - m.p.z0) * e;
        if (u >= 1) m.p = null;
      }
      if (m.l) {
        const u = m.l.t1 > m.l.t0 ? clamp((now - m.l.t0) / (m.l.t1 - m.l.t0), 0, 1) : 1, e = m.l.ease === 'in' ? u * u : 1 - (1 - u) * (1 - u);
        m.h = m.l.h0 + (m.l.h1 - m.l.h0) * e;
        if (u >= 1) m.l = null;
      }
    }
    function frame(now) {
      raf = 0;
      active().forEach(m => step(m, now));
      render();
      if (now < until || mals.some(m => m.p || m.l)) raf = requestAnimationFrame(frame);
    }
    const kick = ms => { until = Math.max(until, performance.now() + (ms || 400)); if (!raf) raf = requestAnimationFrame(frame); };
    const carry = (m, x, y, z, t0, t1) => { m.p = { x0: m.x, y0: m.y, z0: m.z, x1: x, y1: y, z1: z, t0, t1 }; m.tx = x; };
    const lift = (m, h, t0, t1, ease) => { m.l = { h0: m.h, h1: h, t0, t1, ease }; };
    function flash(bar, amp) {
      glows[bar].forEach(el => {
        el.getAnimations().forEach(a => a.cancel());
        el.animate([{ opacity: Math.min(0.92, 0.5 + 0.45 * amp) }, { opacity: 0 }], { duration: 520, easing: 'ease-out' });
      });
    }
    function place() {                     // every mallet at its resting place, at once
      const H = homes();
      active().forEach((m, j) => { m.x = m.tx = H[j][0]; m.y = H[j][1]; m.z = 0; m.h = REST; m.p = m.l = null; });
      render();
    }
    const api = {
      stroke(s) {
        const m = mals[s.m], b = BARS[s.bar], now = performance.now(), [tx, ty] = spot(b, s.off), z = b.natural ? 0 : 1, ver = ++m.ver;
        if (s.m >= count) { flash(s.bar, s.amp); return; }
        carry(m, tx, ty, z, now, now + LEAD * 0.85);              // (it should be over the bar already)
        lift(m, s.slide ? 0.5 : 0, now, now + LEAD, 'in');
        m.hitAt = now;
        kick(LEAD + 700);
        if (timers.length > 400) timers = timers.slice(-150);
        timers.push(setTimeout(() => {
          flash(s.bar, s.amp);
          if (m.ver !== ver) return;                              // it has already been sent somewhere else
          const t = performance.now(), nx = s.next, dt = nx ? nx.dt * 1000 : 0;
          m.x = tx; m.y = ty; m.z = z; m.p = null;
          if (nx && nx.slide) {                                   // sliding on along the bars: it stays down
            const [x2, y2] = spot(BARS[nx.bar], nx.off);
            m.h = 0.5; m.l = null;
            carry(m, x2, y2, BARS[nx.bar].natural ? 0 : 1, t, t + Math.max(10, dt - 4));
          } else {
            m.h = 0;
            lift(m, nx ? clamp(dt * 0.03, 2, 8) : 8, t, t + clamp(nx ? dt * 0.45 : 170, 45, 170), 'out');
            if (nx && dt < 1600) {
              const [x2, y2] = spot(BARS[nx.bar], nx.off), wait = dt * 0.1, go = clamp(dt - LEAD - wait - 12, 40, 360);
              carry(m, x2, y2, BARS[nx.bar].natural ? 0 : 1, t + wait, t + wait + go);
            }
          }
          kick(Math.min(1800, dt + 500));
        }, LEAD));
      },
      idle() {
        timers.forEach(clearTimeout); timers = [];
        const now = performance.now(), H = homes();
        active().forEach((m, j) => { m.ver++; carry(m, H[j][0], H[j][1], 0, now, now + 320); lift(m, REST, now, now + 320, 'out'); });
        kick(500);
      },
      // which mallet plays a bar pressed by hand: the nearest, unless it has only just struck (the notes of a chord
      // pressed together go to different mallets) or would have to cross its neighbour
      pick(bar) {
        const x = BARS[bar].x, now = performance.now(), list = active();
        let best = 0, cost = Infinity;
        list.forEach((m, j) => {
          let c = Math.abs(m.tx - x);
          if (now - m.hitAt < 80) c += 300;
          if (j > 0 && x < list[j - 1].tx - 1) c += 45;
          if (j < list.length - 1 && x > list[j + 1].tx + 1) c += 45;
          if (c < cost) { cost = c; best = j; }
        });
        list[best].hitAt = now; list[best].tx = x;
        return best;
      },
      setMallets(c) {
        count = c === 4 ? 4 : 2;
        timers.forEach(clearTimeout); timers = [];
        [elTop, elFront].forEach(els => els.forEach((p, k) => { p.g.style.display = k < count ? '' : 'none'; }));
        place();
      },
      setView(v) { viewEl.top.style.display = v === 'front' ? 'none' : ''; viewEl.front.style.display = v === 'front' ? '' : 'none'; },
      setLabels(fn) { labels.forEach(el => { el.innerHTML = (fn(BARS[Number(el.dataset.i)]) || '').replace(/[♭♯]/, '<tspan dx="-1.3" font-size="8">$&</tspan>'); }); },
      mallets: mals,
    };
    api.setMallets(setup.mallets);
    api.setView(setup.view);
    artApi = api;
    return api;
  }
  art.drawing = drawing;

  // ---------- its notation ----------
  // One bar on the treble staff, as a xylophone part is written (an octave below where it sounds): chords on one
  // stem, accidentals once a bar, beams by the beat, and under the notes which hand or which mallet plays them.
  const ACC_GLYPH = { '#': 'accidentalSharp', b: 'accidentalFlat', n: 'accidentalNatural' };
  const G_CLEF = 'M 809 30 C 809 132 768 238 665 279 C 635 107 596 -122 586 -186 C 716 -186 809 -98 809 30 Z M 605 297 C 576 302 549 305 521 305 C 315 305 140 161 140 -56 C 140 -232 264 -389 390 -498 C 415 -520 438 -540 459 -562 C 472 -484 482 -416 492 -357 C 361 -318 272 -180 272 -45 C 272 56 351 194 467 194 C 478 194 491 189 491 176 C 491 163 477 156 459 144 C 403 109 372 72 372 1 C 372 -86 436 -157 521 -177 Z M 478 -1184 C 491 -1241 557 -1392 632 -1392 C 654 -1392 688 -1322 688 -1223 C 688 -1073 577 -960 478 -863 C 469 -920 462 -976 462 -1037 C 462 -1090 467 -1139 478 -1184 Z M 176 739 C 176 834 249 959 444 959 C 511 959 570 942 622 910 C 700 855 720 760 720 670 C 720 613 711 549 697 467 C 693 438 684 395 675 338 C 816 292 922 145 922 -3 C 922 -220 768 -367 557 -367 C 543 -454 528 -539 516 -619 C 668 -779 773 -959 773 -1188 C 773 -1319 733 -1426 710 -1477 C 675 -1551 634 -1601 608 -1601 C 598 -1601 553 -1584 505 -1528 C 413 -1418 387 -1234 387 -1113 C 387 -1035 395 -965 419 -804 C 418 -802 343 -726 312 -701 C 181 -579 0 -405 0 -117 C 0 153 235 364 503 364 C 544 364 583 360 616 354 C 644 492 660 593 660 670 C 660 819 583 899 438 899 C 403 899 373 891 370 891 C 369 890 366 888 366 887 C 366 884 369 883 373 881 C 441 871 508 814 508 721 C 508 644 449 562 341 562 C 240 562 176 644 176 739 Z';
  function notate(r) {
    const { GLYPHS, glyph, SS, GS } = OP, f = v => Math.round(v * 100) / 100, INK = '#1f2937';
    const W = 268, H = 86, meter = OP.METERS[r.meter], ev = r.events;
    const MID = 44, yOf = pos => MID - pos * SS / 2, TOP = yOf(4), STEM = 3.5 * SS;
    const sum = (list, fn) => list.reduce((a, x) => a + fn(x), 0);

    // each note's accidental (one carries on to the end of the bar), and how much room a chord's accidentals take
    const held = {};
    ev.forEach(e => {
      if (e.rest) return;
      const cols = [];
      e.xy.notes.forEach(nt => { const acc = nt.acc || ''; nt.show = acc === (held[nt.pos] || '') ? '' : (acc || 'n'); held[nt.pos] = acc; });
      [...e.xy.notes].reverse().forEach(nt => {             // from the top: one too close under another moves a column left
        if (!nt.show) return;
        let c = 0;
        while (cols[c] != null && cols[c] - nt.pos < 6) c++;
        cols[c] = nt.pos; nt.col = c;
      });
      e.accW = cols.length ? cols.length * 7.6 + 1.4 : 0;
      e.top = e.xy.notes[e.xy.notes.length - 1].pos; e.bot = e.xy.notes[0].pos;
    });
    const X0 = 47, X1 = W - 13, pre = e => e.rest ? 0 : e.accW, post = e => 11 * Math.pow(e.dur / 3, 0.55);
    const stretch = (X1 - X0 - sum(ev, pre)) / sum(ev, post);
    let x = X0;
    ev.forEach(e => {
      x += pre(e); e.x = x; x += post(e) * stretch;
      if (e.rest) return;
      e.head = e.base === 'w' ? 'noteheadWhole' : e.base === 'h' ? 'noteheadHalf' : 'noteheadBlack';
      e.hw = GLYPHS[e.head].w * GS;
      e.up = -e.bot > e.top;               // the note furthest from the middle line decides
      e.beamed = false;
    });
    const stemOf = e => { e.sx = e.up ? e.x + e.hw - 0.55 : e.x + 0.55; e.end = e.up ? Math.max(2.5, yOf(e.top) - STEM) : Math.min(73, yOf(e.bot) + STEM); };
    ev.forEach(e => { if (!e.rest) stemOf(e); });

    // beams: the short notes of one beat join; the note furthest from the middle line decides which way they all go
    const runs = [];
    let run = null;
    ev.forEach(e => {
      const g = Math.floor(e.at / meter.beat);
      if (!e.rest && e.dur < 12) { if (run && run.g === g) run.ev.push(e); else runs.push(run = { g, ev: [e] }); }
      else run = null;
    });
    let beams = '';
    const beam = (x1, x2, y) => `<rect x="${f(x1 - 0.55)}" y="${f(y)}" width="${f(x2 - x1 + 1.1)}" height="3.3"/>`;
    runs.forEach(({ ev: g }) => {
      if (g.length < 2) return;
      const above = Math.max(...g.map(e => Math.max(0, e.top))), below = Math.max(...g.map(e => Math.max(0, -e.bot)));
      const up = below > above;
      const end = up ? Math.max(2.5, Math.min(...g.map(e => yOf(e.top))) - STEM) : Math.min(73, Math.max(...g.map(e => yOf(e.bot))) + STEM);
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

    let notes = '';
    ev.forEach((e, idx) => {
      let g = '';
      if (e.rest) {
        const name = { w: 'restHalf', h: 'restHalf', q: 'restQuarter', e: 'rest8th', s: 'rest16th', t: 'rest8th' }[e.base], G = GLYPHS[name];
        g += glyph(name, e.x - G.x0 * GS, name === 'restHalf' ? MID - (G.y0 + G.h) * GS : MID - (G.y0 + G.h / 2) * GS);
        if (e.dotted) g += `<circle cx="${f(e.x + G.w * GS + 3.2)}" cy="${f(MID - SS / 2)}" r="1.55" fill="currentColor"/>`;
      } else {
        const p = e.xy, list = p.notes, stem = e.base !== 'w', cx = e.x + e.hw / 2;
        // two notes a step apart cannot share a column: one goes on the other side of the stem
        const order = e.up ? list : [...list].reverse();
        order.forEach((nt, j) => { const prev = order[j - 1]; nt.dx = prev && Math.abs(prev.pos - nt.pos) === 1 && !prev.dx ? (e.up ? e.hw - 1.1 : -(e.hw - 1.1)) : 0; });
        const wide = list.some(nt => nt.dx > 0) ? e.hw - 1.1 : 0;
        for (let k = 6; k <= e.top; k += 2) g += `<line x1="${f(e.x - 3)}" y1="${f(yOf(k))}" x2="${f(e.x + e.hw + 3)}" y2="${f(yOf(k))}" stroke="currentColor" stroke-width="1"/>`;
        for (let k = -6; k >= e.bot; k -= 2) g += `<line x1="${f(e.x - 3)}" y1="${f(yOf(k))}" x2="${f(e.x + e.hw + 3)}" y2="${f(yOf(k))}" stroke="currentColor" stroke-width="1"/>`;
        list.forEach(nt => {
          const y = yOf(nt.pos);
          if (nt.show) { const G = GLYPHS[ACC_GLYPH[nt.show]]; g += glyph(ACC_GLYPH[nt.show], e.x - 2.4 - G.w * GS - nt.col * 7.6, y); }
          g += glyph(e.head, e.x + nt.dx, y, 1, 'head');
          if (e.dotted) g += `<circle cx="${f(e.x + e.hw + wide + 3.4)}" cy="${f(nt.pos % 2 === 0 ? y - SS / 2 : y)}" r="1.55" fill="currentColor"/>`;
        });
        const yFar = e.up ? yOf(e.bot) : yOf(e.top);            // the notehead the stem starts from
        if (stem) g += `<line x1="${f(e.sx)}" y1="${f(yFar + (e.up ? -1.2 : 1.2))}" x2="${f(e.sx)}" y2="${f(e.end)}" stroke="currentColor" stroke-width="1.1"/>`;
        if (stem && !e.beamed && e.dur < 12) g += glyph(e.dur <= 3 ? (e.up ? 'flag16thUp' : 'flag16thDown') : (e.up ? 'flag8thUp' : 'flag8thDown'), e.sx - 0.55, e.end);
        if (p.roll) {                      // three slashes through the free end of the stem
          const rx = stem ? e.sx : cx, ry = stem ? e.end + (e.up ? 9.5 : -9.5) : yOf(e.top) - 12;
          g += `<path d="${[-3.7, 0, 3.7].map(d => `M${f(rx - 4.6)},${f(ry + d + 1.7)}L${f(rx + 4.6)},${f(ry + d - 1.7)}`).join('')}" stroke="currentColor" stroke-width="2.1" fill="none"/>`;
        }
        if (e.mods.has('>')) {             // the accent: over the note, clear of the staff and the stem
          const G = GLYPHS.articAccentAbove, h = G.h * GS, ink = e.up && stem ? e.end : yOf(e.top) - SS / 2;
          let ay = Math.min(TOP - 3.5, ink - 2.5) - h;
          if (ay < 0.6 && e.up) ay = yOf(e.bot) + SS / 2 + 3;      // no room over a tall stem: under the chord
          g += glyph('articAccentAbove', cx - G.w * GS / 2, Math.max(0.6, ay) + h);
        }
        const next = ev.slice(idx + 1).find(n2 => !n2.rest);
        if (p.gliss && next) {             // a glissando: a line from this note to the next
          const y1 = yOf(list[0].pos), y2 = yOf(next.xy.notes[0].pos), x1 = e.x + e.hw + 3, x2 = next.x - next.accW - 3;
          g += `<path d="M${f(x1)},${f(y1 + (y2 - y1) * 0.12)}L${f(x2)},${f(y2 - (y2 - y1) * 0.12)}" stroke="currentColor" stroke-width="1.2" fill="none"/>`
            + `<text x="${f((x1 + x2) / 2 - 2)}" y="${f((y1 + y2) / 2 - 4)}" font-family="Georgia, 'Times New Roman', serif" font-size="8" font-style="italic" text-anchor="end" fill="currentColor">gliss.</text>`;
        }
        if (p.cresc) {                     // a hairpin from this note to the next one, where the stickings go
          const nx = ev[idx + 1], x1 = e.x, x2 = nx ? nx.x - pre(nx) - 4 : X1, yc = H - 6.5;
          g += `<path d="M${f(x2)},${f(yc - 3.4)}L${f(x1)},${yc}L${f(x2)},${f(yc + 3.4)}" stroke="currentColor" stroke-width="1" fill="none"/>`;
        } else if (p.label) {
          g += `<text class="stk" x="${f(cx)}" y="${H - 3.6}" font-family="Arial, Helvetica, sans-serif" font-size="8.2" font-weight="bold" text-anchor="middle">${p.label}</text>`;
        }
      }
      notes += `<g class="ev" data-i="${e.i}">${g}</g>`;
    });

    const sig = (d, cy) => { const G = GLYPHS['timeSig' + d]; return `<path d="${G.d}" transform="translate(${f(33 - (G.x0 + G.w / 2) * GS)} ${f(cy - (G.y0 + G.h / 2) * GS)}) scale(${GS.toFixed(5)})"/>`; };
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="1" fill="none">${[-4, -2, 0, 2, 4].map(k => `<line x1="3" y1="${f(yOf(k))}" x2="${W - 3}" y2="${f(yOf(k))}"/>`).join('')}<line x1="${W - 3.5}" y1="${f(TOP)}" x2="${W - 3.5}" y2="${f(yOf(-4))}"/></g>
      <g fill="${INK}"><path d="${G_CLEF}" transform="translate(5 ${f(yOf(-2))}) scale(${GS.toFixed(5)})"/>${sig(meter.top, MID - SS)}${sig(meter.bottom, MID + SS)}${beams}</g>
      ${notes}</svg>`;
  }

  // ---------- the page: the switches under the picture, the bars under the fingers, the computer keys ----------
  // The computer keys are laid out like a piano's: the home row is the front row of bars (A is a C), the row above it
  // the back row. Z and X move them down or up an octave.
  const KEY_STEPS = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15, ';': 16, "'": 17 };
  const BASES = [-5, 7, 19, 31];
  let app = null, solid = null, in3d = false, pageReady = null;
  // playing it by hand: press a bar (or its tube); keep the finger down and slide for a glissando
  const play = (bar, slide) => { if (app && bar >= 0 && bar < COUNT) app.strike({ bar, label: BARS[bar].name, len: 0.6, soft: slide ? 0.62 : 1, slide }); };
  function ready(a) {
    app = a;
    const svg = document.getElementById('instrument'), row = document.getElementById('padRow');
    row.innerHTML = `<div class="xy-row">
        <div class="view-bar" role="group" aria-label="Look at the xylophone">
          <button type="button" data-view="top" title="Straight down onto the bars">From above</button><button type="button" data-view="front" title="The player's side, from a little to the left (V)">From the side<span class="key">V</span></button></div>
        <div class="view-bar" role="group" aria-label="Mallets">
          <button type="button" data-mallets="2" title="One mallet in each hand">2 mallets</button><button type="button" data-mallets="4" title="Two mallets in each hand, and ten more examples (M)">4 mallets<span class="key">M</span></button></div>
        <div class="view-bar" role="group" aria-label="Written on the bars"><span class="cap">On the bars</span>
          <button type="button" data-labels="none">Nothing</button><button type="button" data-labels="notes">Notes</button><button type="button" data-labels="keys" title="The computer keys that play the bars (N goes round the three)">Keys<span class="key">N</span></button></div>
      </div>`;
    const keyOf = {};
    function refresh() {
      row.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === setup.view)));
      row.querySelectorAll('[data-mallets]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.mallets) === setup.mallets)));
      row.querySelectorAll('[data-labels]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.labels === setup.labels)));
      for (const k in keyOf) delete keyOf[k];
      Object.keys(KEY_STEPS).forEach(k => { const i = setup.base + KEY_STEPS[k]; if (i >= 0 && i < COUNT) keyOf[i] = k.toUpperCase(); });
      const written = b => setup.labels === 'notes' ? b.name : setup.labels === 'keys' ? keyOf[b.i] : '';
      artApi.setLabels(written);
      if (solid) { solid.model.setLabels(i => written(BARS[i])); solid.kick(); }
      svg.setAttribute('aria-label', `A xylophone and ${setup.mallets === 4 ? 'four' : 'two'} mallets, seen from ${setup.view === 'front' ? 'the side' : 'above'}`);
      // (the 3D model has its own row of views, so the two flat pictures' switch steps aside for it)
      row.querySelector('[data-view]').parentNode.hidden = in3d;
    }
    pageReady = refresh;
    function setView(v) {
      if (in3d && solid) return solid.setView(solid.view === 'above' ? 'player' : 'above');     // (the V key, in 3D)
      setup.view = v === 'front' ? 'front' : 'top'; artApi.setView(setup.view); refresh();
    }
    function setMallets(c) {
      c = c === 4 ? 4 : 2;
      if (c === setup.mallets) return;
      setup.mallets = c;
      app.reshow();                        // the other ten examples (what was playing stops first)
      artApi.setMallets(c);
      if (solid) { solid.model.setMallets(c); solid.kick(); }
      refresh();
      app.showTech(c === 4 ? 'Four mallets: two in each hand' : 'Two mallets: one in each hand', 1500);
    }
    function setLabels(l) { setup.labels = l; saveSetup(); refresh(); }
    row.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
    row.querySelectorAll('[data-mallets]').forEach(b => b.addEventListener('click', () => setMallets(Number(b.dataset.mallets))));
    row.querySelectorAll('[data-labels]').forEach(b => b.addEventListener('click', () => setLabels(b.dataset.labels)));

    const down = new Map();                // each finger (or the mouse) that is down: the bar it is on
    const barAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY), g = el && el.closest && el.closest('#instrument [data-bar]'); return g ? Number(g.dataset.bar) : null; };
    svg.addEventListener('pointerdown', e => {
      const bar = barAt(e);
      if (bar == null) return;
      e.preventDefault();
      down.set(e.pointerId, bar);
      play(bar, false);
    });
    svg.addEventListener('pointermove', e => {
      if (!down.has(e.pointerId)) return;
      const bar = barAt(e);
      if (bar == null || bar === down.get(e.pointerId)) return;
      down.set(e.pointerId, bar);
      play(bar, true);
    });
    const up = e => down.delete(e.pointerId);
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);

    window.addEventListener('keydown', e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      const k = e.key.toLowerCase();
      if (k === 'v') return setView(setup.view === 'front' ? 'top' : 'front');
      if (k === 'm') return setMallets(setup.mallets === 4 ? 2 : 4);
      if (k === 'n') return setLabels({ none: 'notes', notes: 'keys', keys: 'none' }[setup.labels]);
      if (k === 'z' || k === 'x') {
        const i = BASES.indexOf(setup.base) + (k === 'x' ? 1 : -1);
        if (i < 0 || i >= BASES.length) return app.showTech(k === 'x' ? 'The keys are at the top already' : 'The keys are at the bottom already', 1200);
        setup.base = BASES[i]; saveSetup(); refresh();
        return app.showTech(`Keys ${k === 'x' ? 'up' : 'down'} an octave`, 1200);
      }
      if (!(k in KEY_STEPS)) return;
      e.preventDefault();
      const bar = setup.base + KEY_STEPS[k];
      if (bar >= 0 && bar < COUNT) play(bar, false);
    });
    refresh();
  }

  const RHYTHM_LIST = RHYTHMS.map(r => Object.assign({}, r));
  OP.start({
    id: 'xylophone', name: 'Xylophone', tempo: 92,
    rhythms: RHYTHM_LIST, notate: r => { if (!r.xyReady) { prepare(r); r.xyReady = true; } return notate(r); },
    shown: r => r.set === setup.mallets,
    strokes, tech, voice, art, ready, pads: [],
    // the 3D model: it is given the mallets and the writing on the bars as they are set; its bars play like the
    // drawing's (a press, or a slide along them), so only a drag that starts off the bars turns it round
    ready3d: view => { solid = view; view.model.setMallets(setup.mallets); if (pageReady) pageReady(); view.kick(); },
    part3d: (id, slide) => play(Number(String(id).slice(3)), !!slide),
    pictured: on => { in3d = !!on; if (pageReady) pageReady(); },
    hint3d: 'Drag beside the xylophone to turn it round. Press a bar to play it, or slide along the bars.',
    hint: 'Or play it yourself: press the bars, or slide along them for a glissando.<br>Pick up <b>4 mallets</b> for ten more examples.',
    settingsHtml: `<div class="sp-section">
        <h3>The xylophone</h3>
        <p class="sp-about">A concert xylophone has <b>44 bars</b>, three and a half octaves from F up to C. The front row is the same notes as a piano's white keys, the raised back row its black keys, in the same twos and threes.</p>
        <p class="sp-about"><b>From above</b> shows every bar as the player sees them. <b>From the side</b> shows the whole instrument from the player's side, a little to the left: its stand, a resonator tube under every bar, and the mallets coming down onto the bars.</p>
        <p class="sp-about">The <b>3D</b> button at the top swaps the drawing for a model you can turn round: look under the bars at the arch carved into each one, or along the instrument from its low end.</p>
        <p class="sp-about"><b>2 mallets</b> or <b>4 mallets</b>: each has its own ten examples. With four, a player holds two in each hand and can play chords.</p>
        <table class="xy-keys">
          <tr><td>A S D F G H J K L ; '</td><td>the front row, from a C</td></tr>
          <tr><td>W E &nbsp; T Y U &nbsp; O P</td><td>the back row</td></tr>
          <tr><td>Z &nbsp; X</td><td>the keys move down or up an octave</td></tr>
          <tr><td>V &nbsp; M &nbsp; N</td><td>the other picture (in 3D: from above) · the other mallets · what is written on the bars</td></tr>
        </table>
        <p class="sp-about">Press a bar to play it. Keep the mouse or a finger down and slide along the bars for a glissando.</p>
      </div>`,
    legend: [
      'Xylophone music is written on the <b>treble clef</b>, an octave lower than it sounds. The note that is sounding lights up, and so does its bar, in the colour of its note (C is red, D orange, E yellow, F green, G teal, A blue, B purple).',
      'Under the notes: <b>L</b> and <b>R</b> are the left and right hand. With four mallets, the numbers <b>1 2 3 4</b> are the mallets, counted from the left.',
      '<b>Three slashes</b> through a stem are a roll: the mallets take turns, fast, to keep the note sounding. A <b>hairpin</b> under it: it grows louder. <b>&gt;</b> is an accent. A line marked <b>gliss.</b>: slide a mallet along the bars from one note to the other.',
    ],
    about: [
      'The xylophone’s bars are rosewood, cut longer for low notes and shorter for high ones, and carved underneath until each rings at exactly its note. Under every bar hangs a metal tube tuned to the same note, which makes it louder. Played with hard mallets it is bright, dry and short: it cuts through a whole orchestra.',
      'It joined the orchestra in 1874, when Camille Saint-Saëns used it for the rattling bones of dancing skeletons in his “Danse macabre” (and again, as a joke about that tune, for the “Fossils” in “The Carnival of the Animals”).',
    ],
  });
})();
