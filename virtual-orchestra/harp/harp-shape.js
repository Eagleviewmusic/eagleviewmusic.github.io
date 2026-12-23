// Virtual Harp: the instrument itself, in numbers. Its strings, its pedals, and where everything stands.
// The drawings (harp-2d.js), the sound (harp-sound.js) and the examples (harp-music.js) all read this file.
//
// THE HARP is the orchestra's concert grand pedal harp: 47 strings, seven to an octave (one for each letter), C1 to G7.
// Every C string is red and every F string is black, so a player can find the way; the rest are plain.
//
// THE PEDALS. A harp has no strings for sharps and flats. Seven pedals, one for each letter, change the strings it has.
// As the player sits, from left to right:   D C B  (left foot)   E F G A  (right foot)
// Each pedal has three notches, and moves every string of its letter, in every octave, at once:
//   up       the string rings its whole length                      flat     (position 0)
//   middle   the upper disc turns and its two pins grip the string  natural  (position 1)   a half step higher
//   down     the lower disc grips it too                            sharp    (position 2)   a half step higher again
// So a pedal pushed DOWN makes its notes HIGHER, and with every pedal up the harp is in C flat major.
// Three strings have no discs, so no pedal changes them: the two longest (low C and low D) and the shortest (high G).
// They are tuned here as they usually are, to C, D and G natural.
//
// WHERE THINGS STAND is in millimetres: x along the harp from the longest string (0) to the shortest, h up from the
// floor, seen from the player's left (the side the discs are on), so the column and the low notes are on the left.
// String lengths follow a concert grand's: 1.48 m for low C, 7.4 cm for high G. The discs stand where they must to
// raise a string by one half step and by two: 5.6% and 10.9% of its length below the pin it hangs from.
(function (global) {
  'use strict';
  const LETTERS = 'CDEFGAB', SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const PEDALS = ['D', 'C', 'B', 'E', 'F', 'G', 'A'];          // left to right, as the player sees them
  const LEFT_FOOT = ['D', 'C', 'B'];
  const SIGN = ['♭', '♮', '♯'], WORD = ['flat', 'natural', 'sharp'], PLACE = ['up', 'in the middle', 'down'];
  const COUNT = 47;

  // ---------- the lengths: known at every C (and the top G), smooth in between ----------
  const AT = [0, 7, 14, 21, 28, 35, 42, 46], LEN = [1480, 1290, 1010, 660, 385, 213, 113, 74].map(Math.log);
  const slope = AT.map((_, k) => k === 0 ? (LEN[1] - LEN[0]) / 7 * 0.6 : k === AT.length - 1 ? (LEN[k] - LEN[k - 1]) / (AT[k] - AT[k - 1]) : (LEN[k + 1] - LEN[k - 1]) / (AT[k + 1] - AT[k - 1]));
  function lengthOf(i) {
    let k = 0; while (k < AT.length - 2 && i > AT[k + 1]) k++;
    const w = AT[k + 1] - AT[k], t = (i - AT[k]) / w, a = t * t * (3 - 2 * t);
    return Math.exp(LEN[k] * (1 - a) + LEN[k + 1] * a + w * (slope[k] * t * (1 - t) * (1 - t) - slope[k + 1] * t * t * (1 - t)));
  }
  const xOf = i => 17 * i - (4 / 45) * i * (i - 1) / 2;         // 17 mm apart in the bass, closing to 13 at the top
  const boardAt = x => 225 + 1.5 * x;                           // the soundboard, where the strings are tied (h)
  const HALF = 1 - Math.pow(2, -1 / 12), WHOLE = 1 - Math.pow(2, -2 / 12);
  const STOP = [0, HALF, WHOLE];                                // how much of the string each pedal position takes away

  const STRINGS = [];
  for (let i = 0; i < COUNT; i++) {
    const letter = LETTERS[i % 7], oct = 1 + Math.floor(i / 7), fromTop = COUNT - i;
    const x = xOf(i), len = lengthOf(i), foot = boardAt(x);
    STRINGS.push({
      i, letter, oct, number: fromTop,
      natural: 12 * (oct + 1) + SEMI[letter],                   // MIDI, with its pedal in the middle
      fixed: i < 2 || i === COUNT - 1,                          // no discs
      // harpists count octaves from the top, each from E down to F; the top G and F are "octave 0"
      harpOctave: fromTop <= 2 ? 0 : Math.floor((fromTop - 3) / 7) + 1,
      made: i <= 11 ? 'wire' : fromTop <= 9 ? 'nylon' : 'gut',  // wire from the 5th octave G down
      colour: letter === 'C' ? 'red' : letter === 'F' ? 'black' : 'plain',
      x, len, foot, top: foot + len,
      disc: [foot + len * (1 - HALF), foot + len * (1 - WHOLE)],
    });
  }
  const indexOf = (letter, oct) => (oct - 1) * 7 + LETTERS.indexOf(letter);

  // ---------- pedal settings: { D, C, B, E, F, G, A }, each 0 flat, 1 natural, 2 sharp ----------
  // written the way a harpist says them, left foot then right foot: 'D C B | E F# G A'
  function setting(text) {
    const s = {};
    PEDALS.forEach(l => { s[l] = 1; });
    text.replace(/([A-G])([#b]?)/g, (_, l, a) => { s[l] = a === '#' ? 2 : a === 'b' ? 0 : 1; });
    return s;
  }
  const spell = s => PEDALS.map(l => l + (s[l] === 1 ? '' : SIGN[s[l]]));
  const same = (a, b, letters) => (letters || PEDALS).every(l => a[l] === b[l]);
  const PRESETS = [
    { group: 'Major keys', name: 'C major', set: 'D C B E F G A' },
    { group: 'Major keys', name: 'G major', set: 'D C B E F# G A' },
    { group: 'Major keys', name: 'D major', set: 'D C# B E F# G A' },
    { group: 'Major keys', name: 'A major', set: 'D C# B E F# G# A' },
    { group: 'Major keys', name: 'E major', set: 'D# C# B E F# G# A' },
    { group: 'Major keys', name: 'B major', set: 'D# C# B E F# G# A#' },
    { group: 'Major keys', name: 'F♯ major', set: 'D# C# B E# F# G# A#' },
    { group: 'Major keys', name: 'C♯ major: every pedal down', set: 'D# C# B# E# F# G# A#' },
    { group: 'Major keys', name: 'F major', set: 'D C Bb E F G A' },
    { group: 'Major keys', name: 'B♭ major', set: 'D C Bb Eb F G A' },
    { group: 'Major keys', name: 'E♭ major', set: 'D C Bb Eb F G Ab' },
    { group: 'Major keys', name: 'A♭ major', set: 'Db C Bb Eb F G Ab' },
    { group: 'Major keys', name: 'D♭ major', set: 'Db C Bb Eb F Gb Ab' },
    { group: 'Major keys', name: 'G♭ major', set: 'Db Cb Bb Eb F Gb Ab' },
    { group: 'Major keys', name: 'C♭ major: every pedal up', set: 'Db Cb Bb Eb Fb Gb Ab' },
    { group: 'Minor keys (harmonic)', name: 'A minor', set: 'D C B E F G# A' },
    { group: 'Minor keys (harmonic)', name: 'E minor', set: 'D# C B E F# G A' },
    { group: 'Minor keys (harmonic)', name: 'B minor', set: 'D C# B E F# G A#' },
    { group: 'Minor keys (harmonic)', name: 'D minor', set: 'D C# Bb E F G A' },
    { group: 'Minor keys (harmonic)', name: 'G minor', set: 'D C Bb Eb F# G A' },
    { group: 'Minor keys (harmonic)', name: 'C minor', set: 'D C B Eb F G Ab' },
    { group: 'Minor keys (harmonic)', name: 'F minor', set: 'Db C Bb E F G Ab' },
    // Seven strings an octave, but these chords have only four, five or six different notes: so two neighbouring
    // strings are set to the SAME note under two names (B sharp and C), and a glissando has no wrong notes in it.
    { group: 'For glissandos', name: 'Five notes: C D E G A', set: 'D C B# E Fb G A' },
    { group: 'For glissandos', name: 'The black keys', set: 'Db C# Bb Eb F# Gb Ab' },
    { group: 'For glissandos', name: 'Whole tones: a dream', set: 'D C B# E F# G# A#' },
    { group: 'For glissandos', name: 'Diminished chord: a mystery', set: 'D Cb B E# F G# Ab' },
    { group: 'For glissandos', name: 'C ninth chord', set: 'D C Bb E Fb G A#' },
  ].map(p => Object.assign(p, { set: setting(p.set) }));

  const pitch = (s, pedals) => s.natural + (s.fixed ? 0 : pedals[s.letter] - 1);
  const nameOf = (s, pedals) => s.letter + (s.fixed || pedals[s.letter] === 1 ? '' : SIGN[pedals[s.letter]]);

  // ---------- the colours of the notes: the same as on the other instruments ----------
  // (C red, D orange, E yellow, F green, G teal, A blue, B purple; a black key runs from one neighbour to the other.)
  // The colour goes with the SOUND: a C string set to C flat sounds B, so it lights purple.
  const NOTE_COLORS = { C: '#FF3B30', D: '#FF8A00', E: '#FFF200', F: '#34C759', G: '#30C0C6', A: '#007AFF', B: '#AF52DE' };
  const BELOW = 'CCDDEFFGGAAB', ABOVE = 'CDDEEFGGAABB';
  const pair = midi => { const p = ((midi % 12) + 12) % 12; return [NOTE_COLORS[BELOW[p]], NOTE_COLORS[ABOVE[p]]]; };
  const blend = midi => { const [a, b] = pair(midi).map(c => [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16))); return `rgb(${a.map((v, k) => Math.round((v + b[k]) / 2)).join(',')})`; };
  // black or white words on that colour, whichever reads better
  const inkOn = midi => [0, 8, 9, 10, 11].includes(((midi % 12) + 12) % 12) ? '#ffffff' : '#111827';

  // ---------- how the harp is built: the numbers BOTH pictures draw from ----------
  // The flat drawing (harp-2d.js) and the 3D harp (harp-3d.js) read these, so the two can never disagree. All in the
  // frame above (x along the strings, h up from the floor), before the lean: the harp stands leaning a little toward
  // its column, so everything above the base is slid by `lean` millimetres for every millimetre up.
  const STRING_INK = { red: '#c8202c', black: '#22252d', plain: '#a8946f' }, WIRE_INK = { red: '#b8452f', black: '#2b2e36', plain: '#8d949d' };
  const PICKS = [0, 5, 10, 15, 20, 24, 28, 32, 36, 40, 43, 46];   // the strings the neck's curves are drawn through
  const neckLow = i => STRINGS[i].disc[1] - 19, neckHigh = i => STRINGS[i].top + 58 - i * 0.5 + 27;
  const BUILD = {
    lean: 0.05,
    // the soundbox: the soundboard lies along boardX(h); it is 2 × halfBoard(h) wide, and the rounded shell behind it
    // is shellDepth(h) deep
    body: { foot: 150, top: 1275 },
    boardX: h => (h - 225) / 1.5,
    halfBoard: h => 45 + 155 * Math.pow(1 - (h - 150) / 1125, 0.85),
    shellDepth: h => 88 + 200 * Math.pow(Math.max(0, 1 - (h - 150) / 1125), 0.9),
    // each string: its ink, how thick it is drawn, the tuning pin it is wound on (3 mm toward the column, at this
    // height), and how big its discs are
    inkOf: s => (s.made === 'wire' ? WIRE_INK : STRING_INK)[s.colour],
    stringWidth: s => Math.max(2.1, (s.made === 'wire' ? 5.4 : 4.4) - s.i * 0.062),
    pinTop: s => s.top + 58 - s.i * 0.5 + (s.i % 2 ? 9 : -5),
    discR: s => Math.max(3.4, 9.5 - s.i * 0.14),
    // the neck: its lower and upper edges, and the brass plate on its side, as points [x, h] a smooth line runs through
    neck: {
      picks: PICKS, low: neckLow, high: neckHigh,
      under: () => [[-70, neckLow(0) - 40], ...PICKS.map(i => [STRINGS[i].x, neckLow(i)]), [722, 1262]],
      over: () => [[-70, neckHigh(0) - 4], ...PICKS.map(i => [STRINGS[i].x, neckHigh(i)])],
      // from the end of `over`, round the knee and down onto the top of the soundbox: two Bézier curves [c1, c2, end]
      // (the second one ends on the back of the soundbox, at h 1268)
      knee: [[[730, 1428], [776, 1424], [790, 1366]], [[798, 1330], [792, 1296], [null, 1268]]],
      plateHigh: () => [[-70, STRINGS[0].top + 26], ...PICKS.map(i => [STRINGS[i].x, STRINGS[i].top + 25 - i * 0.2]), [706, STRINGS[46].top + 8]],
      plateLow: () => [[-70, neckLow(0) - 26], ...PICKS.map(i => [STRINGS[i].x, neckLow(i) + 9 - i * 0.1]), [706, neckLow(46) + 8]],
    },
    // the column: a fluted shaft, the crown's outline [h, half width], and the gilded rings [top h, half width, height]
    column: { x: -96, r: 34, foot: 150, top: 1490, crown: [[1478, 42], [1500, 38], [1600, 45], [1700, 58], [1790, 77]],
      rings: [[1790, 84, 24], [1466, 44, 20], [672, 42, 22], [252, 46, 20]], flutes: [1476, 700], rods: [276, 664], footHalf: 72 },
    // the base (the wooden box the pedals come out of), and how far a pedal's end moves for each notch
    base: { x0: -178, x1: 262, h0: 52, h1: 140, top: 158 },
    notch: { down: 30, along: 6 },
  };

  global.HarpShape = { COUNT, LETTERS, PEDALS, LEFT_FOOT, SIGN, WORD, PLACE, STOP, STRINGS, PRESETS, BUILD, indexOf, setting, spell, same, pitch, nameOf, boardAt, pair, blend, inkOn, NOTE_COLORS };
})(typeof window === 'undefined' ? globalThis : window);
