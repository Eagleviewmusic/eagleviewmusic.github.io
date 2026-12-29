/* ==================================================================
   EMBEDDED IN THE MUSIC STAND
   ------------------------------------------------------------------
   The Music Stand opens this app in a frame (?embed=music-stand) to
   show and play a poem beside an ostinato. There the app is a guest: it
   may read its library and settings, but nothing it does may write
   them. Opening a song in the Music Stand must not change which song is open
   the next time this app is opened on its own, let alone overwrite one.

   Rather than guard every write (there are a dozen, and the next one
   added would be missed), localStorage itself is swapped for a layer
   that reads through to the real thing and keeps every write in memory.
   It runs before the app, so the app never sees the real object.

   Ostinato Builder 2.0 carries the same block; keep the two in step.
   See `Music Stand/README.md` for the bridge they serve.
   ================================================================== */
/* The Library's Preview window (2026-11-29, SONG BOXES) is a guest of the
   same kind: ?embed=preview, a frame of this app inside its own Library
   that shows one rhythm or poem and plays it. It gets the same layer, and
   says so with RP_PREVIEW_EMBED instead of MUSIC_STAND_EMBED — so the
   Music Stand bridge below is not built for it. (Ostinato Builder 2.0 has
   no preview yet; its copy of this block takes 'music-stand' only.) */
(function () {
  let embedded = false, preview = false;
  try {
    const kind = new URLSearchParams(window.location.search).get('embed');
    embedded = (kind === 'music-stand' || kind === 'preview') && window.parent !== window;
    preview = kind === 'preview';
  } catch (e) {}
  if (!embedded) return;

  let real = null;
  try { real = window.localStorage; } catch (e) {}   // refused altogether: every read below answers null
  const writes = new Map();             // key -> value, or null once removed
  const layer = {
    getItem(k) {
      k = String(k);
      if (writes.has(k)) return writes.get(k);
      try { return real.getItem(k); } catch (e) { return null; }
    },
    setItem(k, v) { writes.set(String(k), String(v)); },
    removeItem(k) { writes.set(String(k), null); },
    clear() { writes.clear(); },
    key(i) { try { return real.key(i); } catch (e) { return null; } },
    get length() { try { return real.length; } catch (e) { return 0; } }
  };
  try {
    Object.defineProperty(window, 'localStorage', { value: layer, configurable: true });
  } catch (e) {}

  /* If the swap did not take, this is not a safe guest: run as the plain
     app, and the Music Stand will find no bridge and say so. */
  if (window.localStorage !== layer) return;
  const guest = {
    /* Drop what this frame wrote for a key, so the next read is the real,
       current value — the Music Stand's song picker wants the live library. */
    forget(k) { writes.delete(String(k)); }
  };
  if (preview) window.RP_PREVIEW_EMBED = guest;
  else window.MUSIC_STAND_EMBED = guest;
})();

(async function() {
  // Shared library rules (ids, updatedAt, the import rule): lib/evm-library.js
  const EVM = window.EVMLibrary;
  const container = document.getElementById('poem');
  /* PREVIEW: the Library's Preview window (SONG BOXES). It is a guest like
     the Music Stand's frame — no links, no lessons, no shelf, nothing
     written — so EMBEDDED covers it too; only the bridge is the stand's. */
  const PREVIEW = !!window.RP_PREVIEW_EMBED;
  const EMBEDDED = !!window.MUSIC_STAND_EMBED || PREVIEW;
  /* The tempo range, the same in all three apps: typing, the hover
     slider and a lesson's range all stay inside it. */
  const TEMPO_MIN = 30, TEMPO_MAX = 300;

  const DEFAULT_SONGS = {
    'instructions': {
      id: 'instructions',
      title: 'Instructions',
      mode: 'poetry',
      poetryState: {
        words: [
          'Press', 'the', 'lyrics', 'to', 'edit.', 'Spacebar', 'moves', 'foward,', 'backspace', 'moves', 'back.', '-', '-', '-', '-', '-'
        ],
        rawLyrics: [
          'Press', 'the', 'lyrics', 'to', 'edit.', 'Spacebar', 'moves', 'foward,', 'backspace', 'moves', 'back.'
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        syncopation: [],
        syncopationStates: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4
      },
      rhythmState: {
        beats: [
          [true, true],
          [true, true],
          [true, true],
          [true, true],
          [true, true],
          [true, false],
          [false, false],
          [false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'hickory-dickory-dock': {
      id: 'hickory-dickory-dock',
      title: 'Hickory Dickory Dock',
      mode: 'poetry',
      poetryState: {
        words: [
          'Hick-', 'o-', 'ry', 'dick-', 'o-', 'ry', 'dock,', '-', '-', '-', '-', 'The', 'mouse', '-', 'ran', 'up', '-', 'the', 'clock.', '-', '-', '-', '-', 'The', 'clock', '-', 'struck', 'one,', '-', 'The', 'mouse', '-', 'ran', 'down,', '-', '-', 'Hick-', 'o-', 'ry', 'dick-', 'o-', 'ry', 'dock.', '-', '-', '-', '-', '-'
        ],
        rawLyrics: [
          'Hick-', 'o-', 'ry', 'dick-', 'o-', 'ry', 'dock,', 'The', 'mouse', 'ran', 'up', 'the', 'clock.', 'The', 'clock', 'struck', 'one,', 'The', 'mouse', 'ran', 'down,', 'Hick-', 'o-', 'ry', 'dick-', 'o-', 'ry', 'dock.'
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        syncopation: [],
        syncopationStates: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 6,
        timeSignatureDenominator: 8
      },
      rhythmState: {
        beats: [
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [false, false], [false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'humpty-dumpty': {
      id: 'humpty-dumpty',
      title: 'Humpty Dumpty',
      mode: 'poetry',
      poetryState: {
        words: [
          'Hump-', '-', 'ty', 'Dump-', '-', 'ty', 'sat', 'on', 'a', 'wall,', '-', '-', 'Hump-', '-', 'ty', 'Dump-', '-', 'ty', 'had', 'a', 'great', 'fall.', '-', '-', 'All', 'the', "king's", 'hors-', 'es', 'and', 'all', 'the', "king's", 'men', '-', '-', 'Could-', "n't", 'put', 'Hump-', 'ty', 'to-', 'geth-', 'er', 'a-', 'gain.', '-', '-'
        ],
        rawLyrics: [
          'Hump-', 'ty', 'Dump-', 'ty', 'sat', 'on', 'a', 'wall,', 'Hump-', 'ty', 'Dump-', 'ty', 'had', 'a', 'great', 'fall.', 'All', 'the', "king's", 'hors-', 'es', 'and', 'all', 'the', "king's", 'men', 'Could-', "n't", 'put', 'Hump-', 'ty', 'to-', 'geth-', 'er', 'a-', 'gain.'
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        syncopation: [],
        syncopationStates: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 6,
        timeSignatureDenominator: 8
      },
      rhythmState: {
        beats: [
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [false, false], [false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'twinkle-twinkle-little-star': {
      id: 'twinkle-twinkle-little-star',
      title: 'Twinkle Twinkle Little Star',
      mode: 'poetry',
      poetryState: {
        words: [
          'Twin-', 'kle,', 'twin-', 'kle,', 'lit-', 'tle', 'star,', '-', 'How', 'I', 'won-', 'der', 'what', 'you', 'are!', '-', 'Up', 'a-', 'bove', 'the', 'world', 'so', 'high,', '-', 'Like', 'a', 'dia-', 'mond', 'in', 'the', 'sky.', '-'
        ],
        rawLyrics: [
          'Twin-', 'kle,', 'twin-', 'kle,', 'lit-', 'tle', 'star,', 'How', 'I', 'won-', 'der', 'what', 'you', 'are!', 'Up', 'a-', 'bove', 'the', 'world', 'so', 'high,', 'Like', 'a', 'dia-', 'mond', 'in', 'the', 'sky.'
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        syncopation: [],
        syncopationStates: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4
      },
      rhythmState: {
        beats: [
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [false, false], [false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'little-miss-muffet': {
      id: 'little-miss-muffet',
      title: 'Little Miss Muffet',
      mode: 'poetry',
      poetryState: {
        words: [
          'Lit-', 'tle', 'Miss', '-', 'Muf-', 'fet', 'Sat', '-', 'on', 'a', 'tuf-', 'fet,', 'Eat-', 'ing', 'her', '-', 'curds', 'and', 'whey;', '-', '-', 'There', 'came', 'a', 'big', '-', 'spi-', '-', 'der,', 'Who', 'sat', 'down', 'be-', '-', 'side', '-', 'her,', 'And', 'fright-', 'ened', 'Miss', '-', 'Muf-', '-', 'fet', 'a-', 'way.', '-', '-', '-'
        ],
        rawLyrics: [
          'Lit-', 'tle', 'Miss', 'Muf-', 'fet', 'Sat', 'on', 'a', 'tuf-', 'fet,', 'Eat-', 'ing', 'her', 'curds', 'and', 'whey;', 'There', 'came', 'a', 'big', 'spi-', 'der,', 'Who', 'sat', 'down', 'be-', 'side', 'her,', 'And', 'fright-', 'ened', 'Miss', 'Muf-', 'fet', 'a-', 'way.'
        ],
        beatSubdivisions: {
          '0': 4,
          '2': 4,
          '4': 4,
          '8': 4,
          '9': 4,
          '10': 4,
          '11': 4,
          '12': 4,
          '13': 4
        },
        linkedBeats: {},
        syncopation: [],
        syncopationStates: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4
      },
      rhythmState: {
        beats: [
          [true, true, true, false], [true, true], [true, false, true, true], [true, true],
          [true, true, true, false], [true, true], [true, false], [false, false],
          [true, true, true, true], [false, true, false, true], [true, true, true, true], [false, true, false, true],
          [true, true, true, true], [false, true, false, true], [true, true], [false, false]
        ],
        beatSubdivisions: {
          '0': 4,
          '2': 4,
          '4': 4,
          '8': 4,
          '9': 4,
          '10': 4,
          '11': 4,
          '12': 4,
          '13': 4
        },
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'row-row-row-your-boat': {
      id: 'row-row-row-your-boat',
      title: 'Row Row Row Your Boat',
      mode: 'poetry',
      poetryState: {
        words: [
          'Row,', '-', '-', 'row,', '-', '-', 'row', '-', 'your', 'boat,', '-', '-', 'Gent-', '-', 'ly', 'down', '-', 'the', 'stream,', '-', '-', '-', '-', '-', 'Mer-', 'ri-', 'ly,', 'mer-', 'ri-', 'ly,', 'mer-', 'ri-', 'ly,', 'mer-', 'ri-', 'ly,', 'Life', '-', 'is', 'but', '-', 'a', 'dream.', '-', '-', '-', '-', '-'
        ],
        rawLyrics: [
          'Row,', 'row,', 'row', 'your', 'boat,', 'Gent-', 'ly', 'down', 'the', 'stream,', 'Mer-', 'ri-', 'ly,', 'mer-', 'ri-', 'ly,', 'mer-', 'ri-', 'ly,', 'mer-', 'ri-', 'ly,', 'Life', 'is', 'but', 'a', 'dream.'
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        syncopation: [],
        syncopationStates: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 6,
        timeSignatureDenominator: 8
      },
      rhythmState: {
        beats: [
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, true], [true, true], [true, true],
          [true, true], [true, false], [false, false], [false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'rhythm-ta-and-ti-ti': {
      id: 'rhythm-ta-and-ti-ti',
      title: 'Ta and Ti-Ti',
      side: 'rhythm',
      rhythmState: {
        beats: [
          [true, false], [true, true], [true, false], [true, false],
          [true, true], [true, true], [true, false], [false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 88,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'rhythm-quarter-rests': {
      id: 'rhythm-quarter-rests',
      title: 'Meeting the Rest',
      side: 'rhythm',
      rhythmState: {
        beats: [
          [true, false], [true, false], [false, false], [true, false],
          [true, true], [false, false], [true, false], [false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 84,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'rhythm-sixteenths': {
      id: 'rhythm-sixteenths',
      title: 'Sixteenth Notes',
      side: 'rhythm',
      rhythmState: {
        beats: [
          [true, true, true, true], [true, false], [true, true, true, true], [true, false],
          [true, true], [true, true, true, true], [true, false], [false, false]
        ],
        beatSubdivisions: { 0: 4, 2: 4, 5: 4 },
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 76,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'rhythm-tied-and-dotted': {
      id: 'rhythm-tied-and-dotted',
      title: 'Tied and Dotted',
      side: 'rhythm',
      rhythmState: {
        beats: [
          [true, false], [false, true], [true, false], [true, false],
          [true, true], [false, true], [true, false], [false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: { 0: true, 4: true },
        hasPickupMeasure: false,
        BPM: 80,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: 'Simplified Kodály'
      }
    },
    'rhythm-six-eight': {
      id: 'rhythm-six-eight',
      title: 'Six-Eight Feel',
      side: 'rhythm',
      rhythmState: {
        beats: [
          [true, true, true], [true, false, false],
          [true, true, true], [true, false, false]
        ],
        beatSubdivisions: {},
        linkedBeats: {},
        hasPickupMeasure: false,
        BPM: 96,
        timeSignatureNumerator: 6,
        timeSignatureDenominator: 8,
        currentRhythmSystem: 'Simplified Kodály'
      }
    }
  };

  const rhythmSystems = {
    "Simplified Kodály": {
      six: { main: ["Ti", "ti", "ti"], filler: ["ki", "ki", "ki"] },
      "2": { "B/G": ["Ta", "-"], "B/B": ["Ti", "ti"], "G/B": ["-", "ti"], "G/G": ["-", "-"] },
      "3": { "B/G/G": ["Ta", "-", "-"], "B/B/B": ["Ti", "ti", "ti"], "B/B/G": ["Ti", "ti", "-"], "B/G/B": ["Ti", "-", "ti"], "G/B/G": ["-", "ti", "-"], "G/B/B": ["-", "ti", "ti"], "G/G/B": ["-", "-", "ti"], "G/G/G": ["-", "-", "-"] },
      "4": { "B/G/G/G": ["Ta", "-", "-", "-"], "B/G/B/G": ["Ti", "-", "ti", "-"], "B/B/B/B": ["Ti", "ki", "ti", "ki"], "G/B/B/B": ["-", "ki", "ti", "ki"], "B/B/B/G": ["Ti", "ki", "ti", "-"], "B/B/G/B": ["Ti", "ki", "-", "ki"], "B/G/B/B": ["Ti", "-", "ti", "ki"], "B/B/G/G": ["Ti", "ki", "-", "-"], "G/B/B/G": ["-", "ki", "ti", "-"], "G/G/B/B": ["-", "-", "ti", "ki"], "G/B/G/B": ["-", "ki", "-", "ki"], "B/G/G/B": ["Ti", "-", "-", "ki"], "G/B/G/G": ["-", "ki", "-", "-"], "G/G/B/G": ["-", "-", "ti", "-"], "G/G/G/B": ["-", "-", "-", "ki"], "G/G/G/G": ["-", "-", "-", "-"] }
    },
    "Beat Centered Kodály": {
      six: { main: ["Ti", "da", "di"], filler: ["ri", "ri", "ri"] },
      "2": { "B/G": ["Ta", "-"], "B/B": ["Ti", "ti"], "G/B": ["-", "ti"], "G/G": ["-", "-"] },
      "3": { "B/G/G": ["Ta", "-", "-"], "B/B/B": ["Ti", "da", "di"], "B/B/G": ["Ti", "da", "-"], "B/G/B": ["Ti", "-", "di"], "G/B/G": ["-", "da", "-"], "G/B/B": ["-", "da", "di"], "G/G/B": ["-", "-", "di"], "G/G/G": ["-", "-", "-"] },
      "4": { "B/G/G/G": ["Ta", "-", "-", "-"], "B/G/B/G": ["Ti", "-", "ti", "-"], "B/B/B/B": ["Ti", "ri", "ti", "ri"], "G/B/B/B": ["-", "ri", "ti", "ri"], "B/B/B/G": ["Ti", "ri", "ti", "-"], "B/B/G/B": ["Ti", "ri", "-", "ri"], "B/G/B/B": ["Ti", "-", "ti", "ri"], "B/B/G/G": ["Ti", "ri", "-", "-"], "G/B/B/G": ["-", "ri", "ti", "-"], "G/G/B/B": ["-", "-", "ti", "ri"], "G/B/G/B": ["-", "ri", "-", "ri"], "B/G/G/B": ["Ti", "-", "-", "ri"], "G/B/G/G": ["-", "ri", "-", "-"], "G/G/B/G": ["-", "-", "ti", "-"], "G/G/G/B": ["-", "-", "-", "ri"], "G/G/G/G": ["-", "-", "-", "-"] }
    },
    "Gordon System": {
      six: { main: ["Du", "da", "di"], filler: ["ta", "ta", "ta"] },
      "2": { "B/G": ["Du", "-"], "B/B": ["Du", "de"], "G/B": ["-", "de"], "G/G": ["-", "-"] },
      "3": { "B/G/G": ["Du", "-", "-"], "B/B/B": ["Du", "da", "di"], "B/B/G": ["Du", "da", "-"], "B/G/B": ["Du", "-", "di"], "G/B/G": ["-", "da", "-"], "G/B/B": ["-", "da", "di"], "G/G/B": ["-", "-", "di"], "G/G/G": ["-", "-", "-"] },
      "4": { "B/G/G/G": ["Du", "-", "-", "-"], "B/G/B/G": ["Du", "-", "de", "-"], "B/B/B/B": ["Du", "ta", "de", "ta"], "G/B/B/B": ["-", "ta", "de", "ta"], "B/B/B/G": ["Du", "ta", "de", "-"], "B/B/G/B": ["Du", "ta", "-", "ta"], "B/G/B/B": ["Du", "-", "de", "ta"], "B/B/G/G": ["Du", "ta", "-", "-"], "G/B/B/G": ["-", "ta", "de", "-"], "G/G/B/B": ["-", "-", "de", "ta"], "G/B/G/B": ["-", "ta", "-", "ta"], "B/G/G/B": ["Du", "-", "-", "ta"], "G/B/G/G": ["-", "ta", "-", "-"], "G/G/B/G": ["-", "-", "de", "-"], "G/G/G/B": ["-", "-", "-", "ta"], "G/G/G/G": ["-", "-", "-", "-"] }
    },
    "Takadimi System": {
      six: { main: ["Ta", "ki", "da"], filler: ["va", "di", "ma"] },
      "2": { "B/G": ["Ta", "-"], "B/B": ["Ta", "di"], "G/B": ["-", "di"], "G/G": ["-", "-"] },
      "3": { "B/G/G": ["Ta", "-", "-"], "B/B/B": ["Ta", "ki", "da"], "B/B/G": ["Ta", "ki", "-"], "B/G/B": ["Ta", "-", "da"], "G/B/G": ["-", "ki", "-"], "G/B/B": ["-", "ki", "da"], "G/G/B": ["-", "-", "da"], "G/G/G": ["-", "-", "-"] },
      "4": { "B/G/G/G": ["Ta", "-", "-", "-"], "B/G/B/G": ["Ta", "-", "di", "-"], "B/B/B/B": ["Ta", "ka", "di", "mi"], "G/B/B/B": ["-", "ka", "di", "mi"], "B/B/B/G": ["Ta", "ka", "di", "-"], "B/B/G/B": ["Ta", "ka", "-", "mi"], "B/G/B/B": ["Ta", "-", "di", "mi"], "B/B/G/G": ["Ta", "ka", "-", "-"], "G/B/B/G": ["-", "ka", "di", "-"], "G/G/B/B": ["-", "-", "di", "mi"], "G/B/G/B": ["-", "ka", "-", "mi"], "B/G/G/B": ["Ta", "-", "-", "mi"], "G/B/G/G": ["-", "ka", "-", "-"], "G/G/B/G": ["-", "-", "di", "-"], "G/G/G/B": ["-", "-", "-", "mi"], "G/G/G/G": ["-", "-", "-", "-"] }
    },
    "Fruit Rhythms": {
      six: { main: ["Ap", "Cher", "Lem"], filler: ["ple", "ry", "on"] },
      "2": { "B/G": ["Pie", "-"], "B/B": ["Ap", "ple"], "G/B": ["-", "Sweet"], "G/G": ["-", "-"] },
      "3": { "B/G/G": ["Pie", "-", "-"], "B/B/B": ["Pine", "ap", "ple"], "B/B/G": ["Yo", "gurt", "-"], "B/G/B": ["Le", "-", "mon"], "G/B/G": ["-", "Peas", "-"], "G/B/B": ["-", "Spi", "cy"], "G/G/B": ["-", "-", "Sweet"], "G/G/G": ["-", "-", "-"] },
      "4": { "B/G/G/G": ["Pie", "-", "-", "-"], "B/G/B/G": ["Ap", "-", "ple", "-"], "B/B/B/B": ["Wa", "ter", "me", "lon"], "G/B/B/B": ["-", "To", "ma", "to"], "B/B/B/G": ["Co", "co", "nut", "-"], "B/B/G/B": ["Ba", "na", "-", "na"], "B/G/B/B": ["Blue", "-", "ber", "ry"], "B/B/G/G": ["Ki", "wi", "-", "-"], "G/B/B/G": ["-", "Fi", "let", "-"], "G/G/B/B": ["-", "-", "Ber", "ry"], "G/B/G/B": ["-", "Sal", "-", "sa"], "B/G/G/B": ["Cher", "-", "-", "ry"], "G/B/G/G": ["-", "Peas", "-", "-"], "G/G/B/G": ["-", "-", "Sweet", "-"], "G/G/G/B": ["-", "-", "-", "&"], "G/G/G/G": ["-", "-", "-", "-"] }
    }
  };

  let currentMode = 'rhythm'; // 'rhythm' (default) or 'poetry'

  // A song belongs to exactly one side. Older records used `mode` and carried
  // both states; `side` is authoritative from v3 onward.
  function songSide(song) {
    if (!song) return 'poetry';
    return song.side === 'rhythm' || song.mode === 'rhythm' ? 'rhythm' : 'poetry';
  }

  /* The sandbox: one scratch song per side, for work that is not meant to
     become anything. It persists from visit to visit like every other
     song, but it is not in the library — getSortedSongIds() leaves it
     out, so no list, backup, lesson or Music Stand picker ever shows it. The only
     way into the library is Save as…. It is also where a side with no
     current song lands. */
  const SANDBOX_IDS = { rhythm: 'sandbox-rhythm', poetry: 'sandbox-poetry' };
  const SANDBOX_TITLE = 'Sandbox';
  function isSandboxId(id) { return id === SANDBOX_IDS.rhythm || id === SANDBOX_IDS.poetry; }

  const poetryState = {
    words: DEFAULT_SONGS['instructions'].poetryState.words.slice(),
    rawLyrics: DEFAULT_SONGS['instructions'].poetryState.rawLyrics.slice(),
    canonical12: [],
    beatSubdivisions: { ...DEFAULT_SONGS['instructions'].poetryState.beatSubdivisions },
    linkedBeats: { ...DEFAULT_SONGS['instructions'].poetryState.linkedBeats },
    barTies: {},        // chains on the bar lines, keyed by the last beat before each
    syncopation: DEFAULT_SONGS['instructions'].poetryState.syncopation.slice(),
    syncopationStates: { ...DEFAULT_SONGS['instructions'].poetryState.syncopationStates },
    lineOverrides: {},
    hasPickupMeasure: false,
    BPM: 82,
    timeSignatureNumerator: 4,
    timeSignatureDenominator: 4,
    selectedPlayStartPosition: null
  };

  const rhythmState = {
    beats: JSON.parse(JSON.stringify(DEFAULT_SONGS['rhythm-ta-and-ti-ti'].rhythmState.beats)),
    beatSubdivisions: { ...DEFAULT_SONGS['rhythm-ta-and-ti-ti'].rhythmState.beatSubdivisions },
    linkedBeats: { ...DEFAULT_SONGS['rhythm-ta-and-ti-ti'].rhythmState.linkedBeats },
    barTies: {},        // chains on the bar lines, keyed by the last beat before each
    tuplets: {},        // run tuplets, keyed by the beat the run starts on
    tupletCells: {},    // their circles, keyed the same way
    lineOverrides: {},
    hasPickupMeasure: false,
    BPM: 82,
    timeSignatureNumerator: 4,
    timeSignatureDenominator: 4,
    currentRhythmSystem: 'Simplified Kodály',
    selectedPlayStartPosition: null
  };

  let editingIndex = null;
  let isFirstPlay = true;
  let isPlaying = false;
  let isPaused = false;
  let playTimeouts = [];
  let currentPlayPosition = 0;
  let notesBoxElements = []; // Store references to notes boxes for highlighting
  let pendingNotation = [];  // notes boxes waiting to be engraved after layout

  /* Set by the Music Stand bridge while a pane is being edited, and null
     at every other time. Every edit in this app ends in render(), which
     makes render() the one place the host can be told without a new kind
     of edit being able to forget to say so. */
  let standAfterRender = null;
  let beatEnabled = true; // Beat toggle state
  let rhythmEnabled = true; // Rhythm toggle state
  let introEnabled = true; // Intro count-in state
  let pitchMode = 'pitch'; // 'pitch' or 'drum'

  /* How full the rhythm sound is: 1, 2 or 3 voices deep. A pitch gains the
     octave above it, then the one above that; percussion gains another
     instrument from the kit. It answers a complaint about the room rather
     than about the piece — next to an ostinato a single voice can sound
     thin — so unlike the switches around it, it is remembered. */
  const SOUND_PREFS_KEY = 'rhythm_poetry_sound_prefs_v1';
  let soundStrength = 1;
  try {
    const raw = JSON.parse(localStorage.getItem(SOUND_PREFS_KEY) || 'null');
    if (raw && (raw.strength === 1 || raw.strength === 2 || raw.strength === 3)) {
      soundStrength = raw.strength;
    }
  } catch (e) {}
  function saveSoundPrefs() {
    if (previewing) return;
    try { localStorage.setItem(SOUND_PREFS_KEY, JSON.stringify({ strength: soundStrength })); }
    catch (e) {}
  }
  let presentMode = false;

  /*
   * How the staff is sized and broken into lines. These are the user's
   * settings — nothing here changes on its own.
   *
   *   sizeMode 'fit'   the staff is scaled so the widest line fills the width
   *            'fixed' the staff is drawn at exactly `zoomPct`
   *   overflow 'scroll' a line wider than the screen scrolls sideways
   *            'wrap'   the edges are walls; over-wide lines break instead
   *   measuresPerLine  'auto' (from screen width) or a hard maximum
   */
  const VIEW_PREFS_KEY = 'rhythm_poetry_view_prefs_v1';
  const view = {
    sizeMode: 'fit',
    zoomPct: 100,
    textPct: 100,       // lyrics and counts only, on top of the staff's size
    lyricFont: 'rounded',   // a key of LYRIC_FONTS
    overflow: 'scroll',
    measuresPerLine: 'auto',
    showDots: true,
    /* With the dots showing, whether they are the ordinary circles or the
       EASY ones. The beat-dot button beside Play walks both. */
    easyMode: false,
    showMeasureNumbers: true,
    showBeatNumbers: false,
    showSyllables: true,    // the counting syllables under the notes, on the Rhythm side (SYLLABLES)
    showLineTools: true,
    followPlayback: true,
    /* What lights while it plays, each on its own: the box of circles
       above the beat that is sounding, and a box around its notes. The
       same two switches as Ostinato Builder, drawn the same way. */
    lightBeats: false,
    lightNotes: true,
    colorDotsInPicture: false,
    /* Song Writer's bar (2026-11-30): the Sound/Look popover's open tab,
       'sound' | 'look', and the explaining notes folded into their ⓘ.
       lookTab (2026-12-20): which of Look's three is open,
       'size' | 'style' | 'detail'. */
    slTab: 'look',
    lookTab: 'size',
    foldedNotes: {}
  };

  function loadViewPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(VIEW_PREFS_KEY) || 'null');
      if (raw && typeof raw === 'object') Object.keys(view).forEach(k => {
        if (raw[k] !== undefined) view[k] = raw[k];
      });
    } catch (e) {}
  }
  function saveViewPrefs() {
    /* While a shared piece's settings are on screen, what it shows (dots,
       EASY, numbers) is the piece's; the student's own are what is stored.
       Everything else in View (zoom, fonts…) is theirs and saves as usual.
       Nothing done in a preview is stored. */
    if (previewing) return;
    const out = pieceOwnShow ? Object.assign({}, view, pieceOwnShow) : view;
    try { localStorage.setItem(VIEW_PREFS_KEY, JSON.stringify(out)); } catch (e) {}
    scheduleAutosave();       // dots, EASY or numbers: the piece remembers which it shows (AUTO-SAVE)
  }
  loadViewPrefs();

  /* ==================================================================
     LAYOUT SETTINGS — what is on the page, and what can be written on it
     ------------------------------------------------------------------
     One object, always present, deciding two separate things:

       what the staff SHOWS   beat dots, measure numbers, beat numbers
       what can be BUILT      which meters, how a beat may divide, which
                              shapes each division may take

     This is deliberately not the same question as the View popover, which
     is about how big the staff is and how it scrolls — how you see it,
     rather than what there is to see.

     It governs the primary user as much as anyone, and that is the point:
     a student link is a copy of the room the teacher is already working
     in, not a second set of switches that apply to someone else. Narrow
     the vocabulary here and every link you send is narrowed with it.

     Defaults are everything-on, so an untouched app is the app that
     shipped before any of this existed.
     ================================================================== */

  const LAYOUT_KEY = 'rhythm_poetry_layout_v1';
  const LESSON_KEY = 'rhythm_poetry_lessons_v1';
  const POLICY_VERSION = 2;

  /* Which divisions a beat can take, in the order the − and + buttons walk
     them. Simple time counts a beat in two; compound counts it in three. */
  const DIVISIONS = {
    simple:   [2, 4, 3, 6],
    compound: [3, 6, 2, 4]
  };

  /* The meters each denominator offers, in the order the numeral cycles. */
  const METER_ORDER = { 4: [4, 3, 2, 6, 5], 8: [6, 9, 12] };

  const METERS = {
    simple:   METER_ORDER[4].map(n => n + '/4'),
    compound: METER_ORDER[8].map(n => n + '/8')
  };

  /* The three rungs past a beat's natural division. Simple time counts in
     two and borrows three; compound counts in three and borrows two — so
     one switch serves both families, which is why the sheet asks about
     "triplets / duplets" rather than about a number of slots. */
  const DIVIDE_SLOTS = {
    sixteenths: { simple: 4, compound: 6 },
    tuplets:    { simple: 3, compound: 2 },
    subTuplets: { simple: 6, compound: 4 }
  };

  let layout = null;        // filled in below; never null after that
  let layoutLocked = false; // held settings on screen (a lesson's, a shared piece's) — never stored
  let pieceLayoutInMemory = false; // a shared piece's own settings are on screen (A PIECE'S OWN LAYOUT)
  let pieceOwnShow = null;          // …and the student's own dots/EASY/numbers, kept meanwhile
  let policy = null;        // the student task, or null outside a lesson
  let lessonMeta = null;    // { title, songIds } while a lesson is open
  let previewing = false;   // …and it is the teacher looking at it as a student would (startPreview)

  /* Every on/off pattern of a beat in that many slots, sound-first: XX
     before XO before OX before OO. This is also the order a dot-tap walks
     when the vocabulary is too small to honour the tap directly, so it
     wants to be musical rather than arbitrary — all sound first, silence
     last. */
  /* Declared up here with the other caches rather than beside the function
     that fills it: loadLayout() runs at the bottom of this block and clears
     it, which a const declared further down would not yet exist for. */
  const offersCache = {};

  const patternCache = {};
  function patternsFor(slots) {
    if (patternCache[slots]) return patternCache[slots];
    const out = [];
    for (let i = (1 << slots) - 1; i >= 0; i--) {
      let p = '';
      for (let b = slots - 1; b >= 0; b--) p += (i & (1 << b)) ? 'X' : 'O';
      out.push(p);
    }
    patternCache[slots] = out;
    return out;
  }

  function flagsToPattern(flags) {
    let p = '';
    for (let i = 0; i < flags.length; i++) p += flags[i] ? 'X' : 'O';
    return p;
  }

  function patternToFlags(pattern) {
    const out = [];
    for (let i = 0; i < pattern.length; i++) out.push(pattern[i] === 'X');
    return out;
  }

  /* Shapes are only worth choosing one at a time while there are few
     enough to take in at a glance. Six to a beat is sixty-four of them,
     well past where a grid helps anyone, so those divisions are offered
     whole or not at all. */
  const CELL_PICK_MAX = 4;
  function cellsArePickable(slots) { return slots <= CELL_PICK_MAX; }

  /* ------------------------------------------------------------------
     The vocabulary, in the groups a musician thinks in.

     Every shape a beat can take is named once, and only once, by the
     group it belongs to — the lists below partition each division rather
     than overlapping it, so a group switch can turn its whole family on
     or off without touching anything else.

     What each four-slot pattern actually engraves, since the names are
     not obvious from the Xs and Os: an X starts a note that runs until
     the next X, so XXOO is a sixteenth then a dotted eighth, and XXOX is
     the sixteenth–eighth–sixteenth that syncopates the beat.
     ------------------------------------------------------------------ */
  const VOCAB_GROUPS = [
    {
      id: 'basic',
      label: 'Quarters, eighths & rests',
      blurb: 'The plain divisions of a beat, and silence.',
      cells: {
        simple:   { 2: ['XX', 'XO', 'OO'], 4: ['XOXO', 'XOOO', 'OOOO'] },
        compound: { 3: 'all' }
      }
    },
    {
      id: 'sixteenths',
      label: 'Sixteenths',
      blurb: 'The four a beat of sixteenths is usually taught with.',
      needs: 'sixteenths',
      cells: {
        simple:   { 4: ['XXXX', 'XOXX', 'XXXO', 'XXOX'] },
        compound: { 6: 'all' }
      }
    },
    {
      id: 'sixteenthsAdvanced',
      label: 'Advanced sixteenths',
      blurb: 'The rest of them \u2014 the ones that start on a rest or carry a dot.',
      needs: 'sixteenths',
      cells: {
        simple: { 4: ['XXOO', 'XOOX', 'OXXX', 'OXXO', 'OXOX', 'OXOO', 'OOXX', 'OOOX'] }
      }
    },
    {
      id: 'dotted',
      label: 'Dotted & syncopated rhythms',
      blurb: 'Notes that lean across the beat line, and the rest that lets them.',
      cells: { simple: { 2: ['OX'] } },
      spans: { simple: { 2: ['XXOX', 'XOOX', 'XXOO'], 3: ['XOOOOO'] } }
    },
    {
      id: 'sustained',
      label: 'Halves & wholes',
      blurb: 'One note filling two beats, or four.',
      /* Compound time has the same notes with a dot on them, and a third:
         three beats is a whole 9/8 bar, written as a dotted half tied to a
         dotted quarter. These are also what puts the chain button there
         in 6/8, 9/8 and 12/8 (linkingOffered). */
      compoundLabel: 'Dotted halves & wholes',
      compoundBlurb: 'One note filling two beats, three, or four.',
      spans: {
        simple:   { 2: ['XOOO'], 4: ['XOOOOOOO'] },
        compound: { 2: ['XOOOOO'], 3: ['XOOOOOOOO'], 4: ['XOOOOOOOOOOO'] }
      }
    },
    {
      id: 'triplets',
      label: 'Triplets & duplets',
      blurb: 'The other way to divide a beat \u2014 and the same idea stretched over two beats or four.',
      needs: 'tuplets',
      cells: { simple: { 3: 'all' }, compound: { 2: 'all' } },
      runs: { simple: [2, 4] }
    },
    {
      id: 'subTriplets',
      label: 'Subdivided triplets & duplets',
      blurb: 'Those borrowed divisions split again.',
      needs: 'subTuplets',
      cells: { simple: { 6: 'all' }, compound: { 4: 'all' } }
    }
  ];

  /* ------------------------------------------------------------------
     Spans: what a run of linked beats is allowed to add up to.

     A single beat cannot hold a dotted quarter or a syncopation — those
     need a note to carry over the beat line, which is what the chain
     button is for. So the vocabulary has a second half: flag patterns
     covering two, three or four beats, read the same way as one beat's.

     Inside a linked run the per-beat shapes do not apply. An `O` there is
     a hold, not a rest, so asking whether `OX` is an allowed *beat* would
     be answering a different question entirely.

     Only runs sitting at the natural division are checked. That covers
     every shape named above, and a run that mixes a half note with a beat
     of sixteenths is left to its beats.
     ------------------------------------------------------------------ */
  function naturalSlots(fam) { return DIVISIONS[fam][0]; }

  /* Every span any group names, per family and beat count. */
  const namedSpanCache = {};
  function namedSpans(fam, beats) {
    const key = fam + ':' + beats;
    if (namedSpanCache[key]) return namedSpanCache[key];
    const out = [];
    VOCAB_GROUPS.forEach(g => {
      const spec = g.spans && g.spans[fam] && g.spans[fam][beats];
      if (spec) spec.forEach(p => { if (out.indexOf(p) === -1) out.push(p); });
    });
    namedSpanCache[key] = out;
    return out;
  }

  /* The shapes a group covers for one family, expanded from 'all'. */
  function groupCells(group, family) {
    const spec = group.cells && group.cells[family];
    if (!spec) return [];
    const out = [];
    Object.keys(spec).forEach(k => {
      const slots = parseInt(k, 10);
      const list = spec[k] === 'all' ? patternsFor(slots) : spec[k];
      out.push({ slots: slots, patterns: list });
    });
    return out;
  }

  /* Which group owns a given shape — the inverse of the table above, so
     the two can never disagree. */
  const groupOfCache = {};
  function groupOfCell(family, slots, pattern) {
    const key = family + ':' + slots;
    if (!groupOfCache[key]) {
      const map = {};
      VOCAB_GROUPS.forEach(g => {
        groupCells(g, family).forEach(entry => {
          if (entry.slots !== slots) return;
          entry.patterns.forEach(p => { map[p] = g.id; });
        });
      });
      groupOfCache[key] = map;
    }
    return groupOfCache[key][pattern] || null;
  }

  /* ------------------------------------------------------------------
     EASY mode's circles.

     Instead of one circle per slot, every beat offers a short row of
     coloured circles, and each one writes a whole rhythm in one tap. A
     child can build something that reads and sounds right without
     knowing what a subdivision is.

     A choice is a list of beats in X/O spelling. More than one beat means
     the beats are linked — that is how a half or a whole note gets
     written — so those circles only appear on beats where the note fits:
     inside the measure, and starting on a beat the note would normally
     start on (see easyFits).

     Layout Settings picks up to five of these per family, in order; the
     order is the colour. Ostinato Builder 2.0 carries the same catalogue
     under the same ids, so a teacher's choices mean the same thing in
     both apps.
     ------------------------------------------------------------------ */
  const EASY_MAX = 5;
  const EASY_COLOURS = ['#E5484D', '#F59E0B', '#22A55B', '#2E90D9', '#8E4EC6'];

  const EASY_CHOICES = {
    simple: [
      { id: 'q',    name: 'Quarter note',                   beats: ['XO'] },
      { id: 'ee',   name: 'Two eighths',                    beats: ['XX'] },
      { id: 'ssss', name: 'Four sixteenths',                beats: ['XXXX'] },
      { id: 'h',    name: 'Half note',                      beats: ['XO', 'OO'] },
      { id: 'w',    name: 'Whole note',                     beats: ['XO', 'OO', 'OO', 'OO'] },
      { id: 'dh',   name: 'Dotted half note',               beats: ['XO', 'OO', 'OO'] },
      { id: 'qr',   name: 'Quarter rest',                   beats: ['OO'] },
      { id: 're',   name: 'Eighth rest and eighth',         beats: ['OX'] },
      { id: 'ess',  name: 'Eighth and two sixteenths',      beats: ['XOXX'] },
      { id: 'sse',  name: 'Two sixteenths and an eighth',   beats: ['XXXO'] },
      { id: 'ses',  name: 'Sixteenth, eighth, sixteenth',   beats: ['XXOX'] },
      { id: 'trip', name: 'Triplet',                        beats: ['XXX'] },
      { id: 'dqe',  name: 'Dotted quarter and eighth',      beats: ['XO', 'OX'] },
      { id: 'syn',  name: 'Eighth, quarter, eighth',        beats: ['XX', 'OX'] }
    ],
    compound: [
      { id: 'dq',   name: 'Dotted quarter note',            beats: ['XOO'] },
      { id: 'eee',  name: 'Three eighths',                  beats: ['XXX'] },
      { id: 'six',  name: 'Six sixteenths',                 beats: ['XXXXXX'] },
      { id: 'dh',   name: 'Dotted half note',               beats: ['XOO', 'OOO'] },
      { id: 'dw',   name: 'Dotted whole note',              beats: ['XOO', 'OOO', 'OOO', 'OOO'] },
      { id: 'dqr',  name: 'Dotted quarter rest',            beats: ['OOO'] },
      { id: 'qe',   name: 'Quarter and eighth',             beats: ['XOX'] },
      { id: 'eq',   name: 'Eighth and quarter',             beats: ['XXO'] },
      { id: 'ree',  name: 'Eighth rest and two eighths',    beats: ['OXX'] },
      { id: 'qre',  name: 'Quarter rest and eighth',        beats: ['OOX'] },
      { id: 'duo',  name: 'Duplet',                         beats: ['XX'] }
    ]
  };

  const EASY_DEFAULT = {
    simple:   ['q', 'ee', 'ssss', 'h', 'w'],
    compound: ['dq', 'eee', 'qe', 'qre', 'dh']
  };

  /* The compound set as it first shipped. A layout still holding exactly
     that was never chosen by anyone, so it moves to the default above. */
  const EASY_FIRST_COMPOUND = ['dq', 'eee', 'six', 'dh', 'dw'];

  function easyChoice(fam, id) {
    return EASY_CHOICES[fam].find(c => c.id === id) || null;
  }

  function blankLayout() {
    return {
      v: 1,
      /* The EASY circles, per family, in order. Always one to five. */
      easy: { simple: EASY_DEFAULT.simple.slice(), compound: EASY_DEFAULT.compound.slice() },
      meters: { simple: METERS.simple.slice(), compound: METERS.compound.slice() },
      divide: { sixteenths: true, tuplets: true, subTuplets: true },
      // {} for a division means nothing has been narrowed there.
      cells: { simple: {}, compound: {} },
      /* Absent for a beat count means every named span is on. An empty
         array is different, and means every one has been switched off —
         which is also what takes the chain button away. */
      spans: { simple: {}, compound: {} }
    };
  }

  /* A stored or received layout is filled out rather than rejected, so a
     link that predates a setting still opens. */
  function normalizeLayout(raw) {
    const L = blankLayout();
    if (!raw || typeof raw !== 'object') return L;

    ['simple', 'compound'].forEach(fam => {
      const list = raw.meters && raw.meters[fam];
      if (Array.isArray(list)) {
        L.meters[fam] = METERS[fam].filter(m => list.indexOf(m) !== -1);
      }
    });
    // Somebody has to be able to count something.
    if (!L.meters.simple.length && !L.meters.compound.length) {
      L.meters.simple = METERS.simple.slice();
    }

    if (raw.divide) {
      Object.keys(L.divide).forEach(k => { L.divide[k] = raw.divide[k] !== false; });
    }

    ['simple', 'compound'].forEach(fam => {
      L.cells[fam] = {};
      const src = raw.cells && raw.cells[fam];
      if (!src || typeof src !== 'object') return;
      Object.keys(src).forEach(k => {
        const slots = parseInt(k, 10);
        const all = patternsFor(slots);
        const list = (src[k] || []).filter(x => all.indexOf(x) !== -1);
        // Canonical order whatever order it arrived in, so the tap-cycle
        // is the same for everyone who opens the link.
        if (list.length && list.length < all.length) {
          L.cells[fam][slots] = all.filter(x => list.indexOf(x) !== -1);
        }
      });
    });

    ['simple', 'compound'].forEach(fam => {
      L.spans[fam] = {};
      const src = raw.spans && raw.spans[fam];
      if (!src || typeof src !== 'object') return;
      Object.keys(src).forEach(k => {
        const beats = parseInt(k, 10);
        const named = namedSpans(fam, beats);
        if (!named.length || !Array.isArray(src[k])) return;
        const list = named.filter(x => src[k].indexOf(x) !== -1);
        if (list.length < named.length) L.spans[fam][beats] = list;
      });
    });

    /* A layout written before spans existed carried joins.sustained. False
       there meant no linking at all, which is now every named span off. */
    if (raw.joins && raw.joins.sustained === false) {
      ['simple', 'compound'].forEach(fam => {
        [2, 3, 4].forEach(beats => {
          if (namedSpans(fam, beats).length) L.spans[fam][beats] = [];
        });
      });
    }

    if (raw.easy && typeof raw.easy === 'object') {
      ['simple', 'compound'].forEach(fam => {
        const src = raw.easy[fam];
        if (!Array.isArray(src)) return;
        const keep = [];
        src.forEach(id => {
          if (easyChoice(fam, id) && keep.indexOf(id) === -1 && keep.length < EASY_MAX) keep.push(id);
        });
        if (fam === 'compound' && keep.join() === EASY_FIRST_COMPOUND.join()) return;
        if (keep.length) L.easy[fam] = keep;
      });
    }
    return L;
  }

  /* What is stored is always the person's own settings, and never locked.
     A lock belongs to whatever brought it — a lesson, a shared piece — and
     is held on screen for as long as that is open (holdLayout), never
     written here (2026-11-30, as Song Writer's M21 fix of 2026-11-22).

     THE REPAIR. Until then a lesson link, or a song link sent with its
     layout locked, stored the sender's settings as the person's own,
     locked for good: no Layout settings, one meter. The Classroom's 6/8
     lessons did this to every browser that opened one, the teacher's
     included. Nothing stores a lock any more, so a stored lock is always
     someone else's settings sitting where the person's own should be —
     and theirs were already written over. They go, and the app is back
     to everything-on, as it was before any of this arrived. */
  let repairedLayoutKey = null;   // the settings THE REPAIR took away, for repairStampedPieces()
  let layoutNotStored = null;     // the person's own, as text, while this browser has not kept them (saveLayout)

  function ownLayout() {
    try { return JSON.parse(layoutNotStored || localStorage.getItem(LAYOUT_KEY) || 'null'); } catch (e) { return null; }
  }

  function loadLayout() {
    forgetDivisionOffers();
    let raw = ownLayout();
    if (raw && raw.locked) {
      try { repairedLayoutKey = layoutIdentity(raw); } catch (e) {}
      raw = null;
      try { localStorage.removeItem(LAYOUT_KEY); } catch (e) {}
    }
    layout = normalizeLayout(raw);
    layoutLocked = false;
  }

  /* Two layouts are the same settings when this says so. Shapes stored for
     a division that is switched off are noise (pruneLayoutCells) — judged
     here by the layout's own switches, as the one on screen may be none
     yet, or another. */
  function layoutIdentity(snap) {
    const L = normalizeLayout(snap && snap.layout && !snap.meters ? snap.layout : snap);
    ['simple', 'compound'].forEach(fam => {
      Object.keys((L.cells && L.cells[fam]) || {}).forEach(k => {
        const slots = parseInt(k, 10);
        if (slots === DIVISIONS[fam][0]) return;
        const name = Object.keys(DIVIDE_SLOTS).find(n => DIVIDE_SLOTS[n][fam] === slots);
        if (!name || L.divide[name] === false) delete L.cells[fam][k];
      });
    });
    return stableStringify(L);
  }

  /* THE REPAIR, part two. While someone else's settings sat stored and
     locked, every piece of the person's own that was saved took them as
     its own (record.layout — the Sandbox among them, which saves itself),
     and opening one would narrow the app all over again. A piece of their
     own carrying exactly the settings that were locked loses them and
     opens with the person's own; its music is untouched. Run once, as the
     library is first read (INITIALIZATION). */
  function repairStampedPieces() {
    if (!repairedLayoutKey || EMBEDDED) return;
    const key = repairedLayoutKey;
    repairedLayoutKey = null;
    const lib = getStoredLibrary();
    let changed = 0;
    Object.keys(lib).forEach(id => {
      const rec = lib[id];
      if (!rec || rec.received || !rec.layout || typeof rec.layout !== 'object') return;
      let same = false;
      try { same = layoutIdentity(rec.layout) === key; } catch (e) {}
      if (same) { delete rec.layout; changed++; }
    });
    if (changed) saveStoredLibrary(lib);
  }

  function saveLayout() {
    forgetDivisionOffers();
    /* A held layout (a shared piece's, a lesson's, a copy's) is on screen
       for that only; the person's own are what is stored (see A PIECE'S OWN
       LAYOUT). A copy's can be changed, and are then saved with the copy. */
    if (pieceLayoutInMemory) {
      if (!layoutLocked) { pruneLayoutCells(layout); scheduleAutosave(); }
      return;
    }
    try {
      pruneLayoutCells(layout);
      const out = JSON.parse(JSON.stringify(layout));
      delete out.locked;
      layoutNotStored = JSON.stringify(out);
      localStorage.setItem(LAYOUT_KEY, layoutNotStored);
      layoutNotStored = null;
    } catch (e) {}
    scheduleAutosave();       // the settings are part of the piece (AUTO-SAVE)
  }

  loadLayout();

  /* What travels in a link: the build rules, plus the on-screen
     switches, which live in the view preferences because that is where
     the rest of the app already reads them. */
  /* `v` is the snapshot's, not the layout's: 2 says the sender's app knew
     about linking beats in compound time, so what `spans.compound` holds
     is a choice (see holdLayout). It rides on the wrapper because the
     layout itself is compared whole to tell whether a piece has changed
     (pieceLayoutKey, hasOwnChanges), and a new number in there would
     make every piece ever saved look edited. 3 (2026-12-21) says it knew
     about the chain on the bar line (barTieOffered). */
  const SNAPSHOT_VERSION = 3;
  let barTiesWithheld = false;    // held settings from before the bar line's chain
  let heldLayoutSnap = null;      // the held settings as they came, to hold again (WHAT IS OPEN ON EACH SIDE)
  function layoutSnapshot() {
    return {
      v: SNAPSHOT_VERSION,
      layout: JSON.parse(JSON.stringify(layout)),
      show: {
        dots: view.showDots,
        easy: !!view.easyMode,
        measureNumbers: view.showMeasureNumbers,
        beatNumbers: view.showBeatNumbers,
        syllables: view.showSyllables
      }
    };
  }

  /* Becomes the person's own settings, stored, unlocked: only ever one of
     their own pieces (usePieceLayout). Anything that is not theirs is held
     instead (holdLayout). */
  function applyLayoutSnapshot(snap) {
    if (!snap) return;
    forgetDivisionOffers();
    layout = normalizeLayout(snap.layout || snap);
    if (snap.show) {
      applySnapshotShow(snap.show);
      if (currentMode === 'rhythm' && snap.show.syllables === undefined) view.showSyllables = true;    // (SYLLABLES)
      saveViewPrefs();
    }
    saveLayout();
  }

  function applySnapshotShow(show) {
    if (show.dots !== undefined) view.showDots = !!show.dots;
    if (show.easy !== undefined) view.easyMode = !!show.easy;
    if (show.measureNumbers !== undefined) view.showMeasureNumbers = !!show.measureNumbers;
    if (show.beatNumbers !== undefined) view.showBeatNumbers = !!show.beatNumbers;
    if (show.syllables !== undefined) view.showSyllables = !!show.syllables;
  }

  /* ------------------------------------------------------------------
     SYLLABLES (2026-12-27, the user: "it needs the ability to turn off the
     syllables on the Rhythm side", as in Ostinato Builder)

     Look → Style's switch, kept as the dots and the numbers are: in the
     view, and with the piece (show.syllables). Off, nothing is written
     under the notes, not the dashes either, and the counting system is not
     offered. The Poetry side has words there, and never looks at it.

     What was made before has no such value. It showed its syllables then,
     so it does now: a piece of the person's own that remembers its settings
     (applyLayoutSnapshot), a lesson or a locked piece (holdLayout), and a
     shared rhythm or a lesson that brings no settings at all. For that last
     kind this is the one thing kept aside (pieceOwnShow): all the rest
     stays the person's own.
     ------------------------------------------------------------------ */
  function syllablesForThisPiece() {
    if (view.showSyllables) return;
    pieceOwnShow = Object.assign({}, pieceOwnShow, { showSyllables: false });
    view.showSyllables = true;
  }

  /* ------------------------------------------------------------------
     A PIECE'S OWN LAYOUT

     Every piece remembers the Layout Settings it was saved with —
     `record.layout`, a layoutSnapshot(): the build rules (EASY's rhythms
     among them) and whether it shows dots or EASY. Opening it brings
     them back:
       • a shared piece (a teacher's, from a book or a link): on screen for
         that piece only and LOCKED — the student's own settings are left
         stored and come back as soon as anything else is opened;
       • one of your own: becomes the settings in use, and is stored as the
         app's, so a new piece starts from where you are. Unlocked;
       • a copy you made of a shared piece that came with settings (Save my
         copy): on screen for that piece only, but not locked. They were
         never yours, so they stay with the copy. It used to count as one of
         your own, and a 3/4 piece somebody had locked left the whole app
         with one time signature (2026-12-27, bug scan 40). Such a copy is
         marked, `record.layout.apart` (keepsItsSettings).
     New pieces and lessons are made with the person's own, whatever is on
     screen (ownSettings).
     A song link sent with "Send my layout settings with this song" files
     them with the song (record.layout), so it is a shared piece like any
     other. Not in a lesson: a lesson's settings are held for the whole
     lesson (holdLayout, and LESSONS). In the Music Stand, see
     embeddedPieceLayout().
     ------------------------------------------------------------------ */
  const PIECE_SHOW_KEYS = ['showDots', 'easyMode', 'showMeasureNumbers', 'showBeatNumbers', 'showSyllables'];

  /* Settings on screen, locked, and never stored: a shared piece's, a
     lesson's, or the teacher's own while they Preview as a student. What
     they show (dots, EASY, numbers) comes with them; the person's own are
     kept aside (pieceOwnShow, which saveViewPrefs stores instead) and
     come back with leavePieceLayout(). `copy`: a copy's, which are not
     locked, and as it was saved with them. */
  function holdLayout(snap, copy) {
    const own = {};
    PIECE_SHOW_KEYS.forEach(k => { own[k] = pieceOwnShow && k in pieceOwnShow ? pieceOwnShow[k] : view[k]; });
    pieceOwnShow = own;
    forgetDivisionOffers();
    layout = copy ? normalizeLayout(snap.layout || snap) : layoutAsHeld(snap);
    // The chain on the bar line came later still (v 3), and is held back as layoutAsHeld does the other.
    barTiesWithheld = !copy && !(snap && snap.v >= 3);
    if (snap && snap.show) applySnapshotShow(snap.show);
    if (!snap || !snap.show || snap.show.syllables === undefined) view.showSyllables = true;    // made before the switch (SYLLABLES)
    layoutLocked = !copy;
    pieceLayoutInMemory = true;
    heldLayoutSnap = snap || null;
  }

  /* Linking beats in compound time came later (snapshot v 2). Settings
     held from before it — a lesson already sent, a shared piece — never
     offered a chain in 6/8, 9/8 or 12/8, and a chain there would let a
     student write past the rhythms the lesson chose. They stay as they
     were sent; a lesson or a song sent from now on carries the choice. */
  function layoutAsHeld(snap) {
    const L = normalizeLayout(snap ? (snap.layout || snap) : null);
    if (!(snap && snap.v >= 2)) {
      [2, 3, 4].forEach(beats => {
        if (namedSpans('compound', beats).length) L.spans.compound[beats] = [];
      });
    }
    return L;
  }

  /* A copy whose settings are its own business. Marked since 2026-12-27.
     One saved before has no mark, but it still says which piece it was made
     from: when that came with settings, and the copy has exactly those, they
     were never the person's. (Changed since, or the shared piece deleted,
     nobody can tell any more, and it opens as one of their own.) */
  function keepsItsSettings(rec, library) {
    const snap = rec && !rec.received ? rec.layout : null;
    if (!snap || typeof snap !== 'object') return false;
    if (snap.apart) return true;
    try {
      let from = library[rec.derivedFrom];
      for (let i = 0; from && i < 20; i++, from = library[from.derivedFrom]) {
        if (!from.layout || !(from.received || from.layout.apart)) continue;       // (a copy of a copy)
        const key = layoutIdentity(snap);
        return layoutIdentity(from.layout) === key || layoutIdentity(layoutAsHeld(from.layout)) === key;
      }
    } catch (e) {}
    return false;
  }

  /* …and they are marked as the app starts, so it does not depend on the
     shared piece staying in the library. Only the mark: no date moves. */
  function markOldCopies() {
    if (EMBEDDED) return;
    const library = getStoredLibrary();
    const found = Object.keys(library).filter(id =>
      library[id] && library[id].layout && !library[id].layout.apart && keepsItsSettings(library[id], library));
    found.forEach(id => { library[id].layout.apart = true; });
    if (found.length) saveStoredLibrary(library, { quiet: true });
  }

  /* Back from held settings to the person's own. */
  function leavePieceLayout() {
    if (pieceOwnShow) Object.assign(view, pieceOwnShow);
    pieceOwnShow = null;
    if (!pieceLayoutInMemory) return;
    pieceLayoutInMemory = false;
    barTiesWithheld = false;
    loadLayout();
  }

  /* The person's own settings, though a lesson's or a piece's may be on
     screen: what a new piece starts from, and what a lesson carries. */
  function ownSettings() {
    const snap = layoutSnapshot(), aside = pieceOwnShow || {};
    if (pieceLayoutInMemory) {
      const raw = ownLayout();
      snap.layout = normalizeLayout(raw && raw.locked ? null : raw);
    }
    [['dots', 'showDots'], ['easy', 'easyMode'], ['measureNumbers', 'showMeasureNumbers'],
     ['beatNumbers', 'showBeatNumbers'], ['syllables', 'showSyllables']].forEach(([k, key]) => {
      if (key in aside) snap.show[k] = !!aside[key];
    });
    return snap;
  }

  /* In the Music Stand a piece is shown with its OWN build rules — EASY's
     rhythm choices among them — whatever this browser's stored settings
     are: the stand is showing that piece, and a student's stand must show
     what the teacher's did (the stand keeps them with the piece; see the
     bridge's snapshot()). In memory only — the frame cannot write storage
     — and without `show`: dots or EASY is the stand's to choose, per pane.
     But for the syllables, which the stand has no switch for: those are as
     the piece has them. A piece with no settings of its own shows the
     stored ones. */
  const storedSyllables = view.showSyllables;
  function embeddedPieceLayout(snap, received) {
    forgetDivisionOffers();
    view.showSyllables = snap ? !(snap.show && snap.show.syllables === false) : !!received || storedSyllables;
    if (snap) {
      layout = normalizeLayout(snap.layout || snap);
      pieceLayoutInMemory = true;
    } else {
      pieceLayoutInMemory = false;
      loadLayout();
    }
  }

  // `apart`: it is a copy that keeps its settings to itself (keepsItsSettings)
  function usePieceLayout(song, apart) {
    if (lessonMeta) return;
    const snap = song && song.layout && typeof song.layout === 'object' ? song.layout : null;
    if (EMBEDDED) { embeddedPieceLayout(snap, !!(song && song.received)); return; }
    if (snap && (song.received || apart)) {
      holdLayout(snap, apart);
    } else {
      leavePieceLayout();                  // back from a shared piece: the student's own
      if (snap && !song.received) applyLayoutSnapshot(snap);
      else if (song && song.received && songSide(song) === 'rhythm') syllablesForThisPiece();
    }
    if (typeof syncViewControls === 'function') syncViewControls();
  }

  /* What a save compares: the build rules count as part of the piece (so a
     changed setting is a changed piece, and is published as one); the
     dots/EASY view is carried along but is not a change on its own — the
     dots button is pressed constantly. */
  function pieceLayoutKey(rec) {
    const l = rec && rec.layout;
    return stableStringify(l ? (l.layout || l) : null);
  }

  /* ---- the questions the rest of the app asks ---------------------- */

  /* Locked means the Layout Settings sheet cannot be opened — not that
     nothing on it can move. The beat-dot button is deliberately outside
     this: going back and forth with the dots is something a class does
     constantly, and no lesson has a reason to stop it. */
  function layoutEditable() { return !layoutLocked; }

  function familyOf(state) { return isCompoundTime(state) ? 'compound' : 'simple'; }

  function divisionEnabledIn(fam, slots) {
    if (slots === DIVISIONS[fam][0]) return true;   // a beat has to divide somehow
    const names = Object.keys(DIVIDE_SLOTS);
    for (const name of names) {
      if (DIVIDE_SLOTS[name][fam] === slots) return layout.divide[name] !== false;
    }
    return false;
  }

  /* A division that is switched off has no shapes to narrow, so whatever
     was stored for it is noise — and expensive noise, since six to a beat
     is sixty-four patterns that would otherwise ride along in every link.
     Turning a division back on hands back all of it; narrow it again if
     that is what you want. */
  function pruneLayoutCells(L) {
    ['simple', 'compound'].forEach(fam => {
      Object.keys(L.cells[fam]).forEach(k => {
        if (!divisionEnabledIn(fam, parseInt(k, 10))) delete L.cells[fam][k];
      });
    });
  }

  function divisionAllowed(slots, state) {
    const fam = familyOf(state);
    if (slots === DIVISIONS[fam][0]) return true;   // a beat has to divide somehow
    const names = Object.keys(DIVIDE_SLOTS);
    for (const name of names) {
      if (DIVIDE_SLOTS[name][fam] === slots) return layout.divide[name] !== false;
    }
    return false;
  }

  /* The shapes a beat of this many slots may take, or null for all of
     them. A division with no stored list has not been narrowed. */
  function cellsFor(slots, state) {
    const list = layout.cells[familyOf(state)][slots];
    return (Array.isArray(list) && list.length) ? list : null;
  }

  function cellAllowed(flags, slots, state) {
    const list = cellsFor(slots, state);
    return !list || list.indexOf(flagsToPattern(flags)) !== -1;
  }

  /* The same, for a beat a note may be tied into. Its opening circle left
     empty is that note held, not a rest, so — as in a linked run — asking
     whether the shape is an allowed beat would be the wrong question. */
  function resolveBeat(beatIndex, currentFlags, proposedFlags, slots, state) {
    if (!proposedFlags[0] && heldIntoBar(beatIndex)) return proposedFlags;
    return resolveCell(currentFlags, proposedFlags, slots, state);
  }

  /* Tapping a dot proposes a new shape for the beat. When the vocabulary
     forbids that shape the beat moves to the next one that is allowed,
     rather than the tap being swallowed — a dead dot is the one thing
     that would make a narrowed app feel broken instead of simple.

     With a full vocabulary the proposal always stands and this is the
     plain toggle it has always been. With a two-shape vocabulary it turns
     into exactly what a first-grade lesson wants: tap the beat, it flips
     between ta and ti-ti. */
  function resolveCell(currentFlags, proposedFlags, slots, state) {
    if (cellAllowed(proposedFlags, slots, state)) return proposedFlags;
    const list = cellsFor(slots, state);
    if (!list || !list.length) return currentFlags.slice();
    const here = list.indexOf(flagsToPattern(currentFlags));
    return patternToFlags(list[(here + 1) % list.length]);
  }

  /* Which named spans of this length are switched on. */
  function spansOn(fam, beats) {
    const stored = layout.spans[fam] && layout.spans[fam][beats];
    return Array.isArray(stored) ? stored : namedSpans(fam, beats);
  }

  function spanAllowed(flags, beats, state) {
    const fam = familyOf(state);
    const named = namedSpans(fam, beats);
    if (!named.length) return true;
    const pattern = flagsToPattern(flags);
    // A shape nobody named is not the vocabulary's business.
    if (named.indexOf(pattern) === -1) return true;
    return spansOn(fam, beats).indexOf(pattern) !== -1;
  }

  /* Same bargain as resolveCell: a tap that lands on a switched-off span
     moves to the next one that is on, rather than doing nothing. */
  function resolveSpan(currentFlags, proposedFlags, beats, state) {
    if (spanAllowed(proposedFlags, beats, state)) return proposedFlags;
    const list = spansOn(familyOf(state), beats);
    if (!list.length) return currentFlags.slice();
    const here = list.indexOf(flagsToPattern(currentFlags));
    return patternToFlags(list[(here + 1) % list.length]);
  }

  /* The chain button is there while there is still something to chain two
     beats into. */
  function linkingOffered(state) {
    const fam = familyOf(state);
    return namedSpans(fam, 2).length > 0 && spansOn(fam, 2).length > 0;
  }

  /* Triplets spread across a run of beats are not asked about separately:
     if the layout has triplets at all, a quarter-note triplet is the same
     idea at a larger size. */
  function joinAllowed(kind) {
    if (kind === 'sustained' || kind === 'link') return linkingOffered();
    if (kind === 'runTriplet') return layout.divide.tuplets !== false;
    return true;
  }

  /* Is there anything at this division you cannot already write at the
     beat's natural one?

     This is the question the + and − buttons actually answer, and it is
     not the same as "is this division switched on". Turning off the
     Sixteenths, Dotted and Syncopation groups leaves the sixteenth grid
     technically enabled and holding four shapes — but they are the plain
     quarter, the two eighths and the rests, which are already there at
     two to a beat. A + that leads only to what you had is a button that
     does nothing, so it goes.

     A picture counts if it can be written here and cannot be written on
     the natural division. That is exactly the set of rhythms the button
     exists to reach. */
  function divisionOffersSomethingNew(fam, slots) {
    const natural = DIVISIONS[fam][0];
    if (slots === natural) return true;
    const key = fam + ':' + slots;
    if (offersCache[key] !== undefined) return offersCache[key];
    const answer = familyPictures(fam).some(pic =>
      pictureIsOn(pic, fam) &&
      pic.members.some(m => m.slots === slots) &&
      !pic.members.some(m => m.slots === natural));
    offersCache[key] = answer;
    return answer;
  }

  function forgetDivisionOffers() {
    Object.keys(offersCache).forEach(k => delete offersCache[k]);
  }

  function divisionIsReachable(slots, state) {
    const fam = familyOf(state);
    return divisionAllowed(slots, state) && divisionOffersSomethingNew(fam, slots);
  }

  /* Only the rungs of a − ladder that are both switched on and worth
     walking to. */
  function allowedLadder(ladder, state) {
    if (!ladder) return ladder;
    const keep = ladder.filter(s => divisionIsReachable(s, state));
    return keep.length ? keep : null;
  }

  /* The numerals this denominator offers, in cycling order. */
  function meterCycle(denominator) {
    const fam = denominator === 8 ? 'compound' : 'simple';
    const list = layout.meters[fam];
    return (METER_ORDER[denominator] || [4]).filter(n => list.indexOf(n + '/' + denominator) !== -1);
  }

  function meterIsFixed() {
    if (!rhythmEditable()) return true;
    return meterCycle(4).length + meterCycle(8).length <= 1;
  }

  function denominatorsOffered() {
    return [4, 8].filter(d => meterCycle(d).length > 0);
  }

  /* ---- the student task, which only a lesson sets ------------------ */

  function sideAllowed(side) { return !policy || policy.sides[side] !== false; }
  function onlySide() {
    if (!policy) return null;
    if (policy.sides.rhythm && !policy.sides.poetry) return 'rhythm';
    if (policy.sides.poetry && !policy.sides.rhythm) return 'poetry';
    return null;
  }

  /* The two locks the four task types are built from. Everything that can
     change how the piece sounds asks rhythmEditable(); everything that can
     change what is sung asks wordsEditable(). */
  function rhythmEditable() { return !policy || !policy.task.rhythmLocked; }
  function wordsEditable()  { return !policy || !policy.task.wordsLocked; }

  /* Which circles a lesson hands over: 'easy', 'regular' or 'both'. Read
     only is not a fourth value here — it is the rhythm lock above, and
     both answers below already follow it. */
  function circlesAllowed() { return (policy && policy.task.circles) || 'both'; }

  /* EASY writes, so it goes wherever writing does. In the Music Stand
     there is no button here to leave EASY by, so the stand switches it
     from the pane's View menu (`easyMode` in the bridge's VIEW_KEYS), and
     the circles only take a tap while the stand is editing. */
  function easyOffered() {
    return rhythmEditable() && circlesAllowed() !== 'regular';
  }
  function regularOffered() { return !easyOffered() || circlesAllowed() !== 'easy'; }

  /* A lesson that only offers EASY shows EASY whenever the dots are up,
     whatever this browser last had. */
  function easyOn() {
    return view.showDots && easyOffered() && (view.easyMode || !regularOffered());
  }

  function tempoLocked() { return !!policy && policy.tempo.locked; }
  function tempoMin() { return policy ? policy.tempo.min : TEMPO_MIN; }
  function tempoMax() { return policy ? policy.tempo.max : TEMPO_MAX; }
  function clampTempo(v) { return Math.max(tempoMin(), Math.min(tempoMax(), v)); }
  /* The tempo an exercise opens at: its own, or the nearest the lesson
     allows (2026-12-27, bug scan 39). With the tempo locked it is always as
     it was written. `tempo`: the lesson's (policy.tempo, or the draft's). */
  function openingTempo(bpm, tempo) {
    return tempo.locked ? bpm : Math.max(tempo.min, Math.min(tempo.max, bpm));
  }

  /* Adding or removing a measure changes how the piece sounds, so both ask
     the rhythm lock before they ask their own setting. */
  function canAddMeasures() {
    return rhythmEditable() && (!policy || policy.structure.canAdd !== false);
  }
  function canRemoveMeasures() {
    return rhythmEditable() && (!policy || policy.structure.canRemove !== false);
  }
  function maxMeasuresAllowed() {
    return (policy && policy.structure.maxMeasures) ? policy.structure.maxMeasures : Infinity;
  }
  // whether the page has a + for another bar
  function barCanBeAdded() {
    const bars = Math.ceil(notesBoxElements.length / Math.max(1, getLayoutConfig().beatsPerMeasure));
    return canAddMeasures() && bars < maxMeasuresAllowed();
  }

  function shellAllows(key) { return !policy || policy.shell[key] !== false; }
  function libraryMode() { return policy ? policy.shell.library : 'full'; }

  function systemsOffered() {
    const all = Object.keys(rhythmSystems);
    if (!policy || !policy.shell.systems || !policy.shell.systems.length) return all;
    return all.filter(s => policy.shell.systems.indexOf(s) !== -1);
  }

  const CIRCLE_MODES = ['easy', 'regular', 'both'];

  function blankPolicy() {
    return {
      v: POLICY_VERSION,
      sides: { rhythm: true, poetry: true },
      tempo: { min: TEMPO_MIN, max: TEMPO_MAX, locked: false },
      structure: { maxMeasures: null, canAdd: true, canRemove: true },
      /* circles: which dots the beat-dot button offers — 'easy',
         'regular' or 'both'. */
      task: { rhythmLocked: false, wordsLocked: false, circles: 'both', note: '' },
      shell: {
        sound: true, view: true, present: true, picture: true,
        systems: null,                   // null = every syllable system
        library: 'lesson'                // 'lesson' | 'none'
      }
    };
  }

  function normalizePolicy(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const p = blankPolicy();
    const src = raw;

    if (src.sides) {
      p.sides.rhythm = src.sides.rhythm !== false;
      p.sides.poetry = src.sides.poetry !== false;
      if (!p.sides.rhythm && !p.sides.poetry) p.sides.rhythm = true;
    }

    if (src.tempo) {
      const lo = parseInt(src.tempo.min, 10);
      const hi = parseInt(src.tempo.max, 10);
      if (!isNaN(lo)) p.tempo.min = Math.max(TEMPO_MIN, Math.min(TEMPO_MAX, lo));
      if (!isNaN(hi)) p.tempo.max = Math.max(TEMPO_MIN, Math.min(TEMPO_MAX, hi));
      if (p.tempo.min > p.tempo.max) { const t = p.tempo.min; p.tempo.min = p.tempo.max; p.tempo.max = t; }
      // 40-240 was what "Any" meant before the range became 30-300.
      if (p.tempo.min === 40 && p.tempo.max === 240) { p.tempo.min = TEMPO_MIN; p.tempo.max = TEMPO_MAX; }
      p.tempo.locked = !!src.tempo.locked;
    }

    if (src.structure) {
      const mx = parseInt(src.structure.maxMeasures, 10);
      p.structure.maxMeasures = isNaN(mx) || mx < 1 ? null : mx;
      p.structure.canAdd = src.structure.canAdd !== false;
      p.structure.canRemove = src.structure.canRemove !== false;
    }

    if (src.task) {
      p.task.rhythmLocked = !!src.task.rhythmLocked;
      p.task.wordsLocked = !!src.task.wordsLocked;
      p.task.circles = CIRCLE_MODES.indexOf(src.task.circles) !== -1 ? src.task.circles : 'both';
      p.task.note = typeof src.task.note === 'string' ? src.task.note.slice(0, 160) : '';
    }

    if (src.shell) {
      ['sound', 'view', 'present', 'picture'].forEach(k => {
        p.shell[k] = src.shell[k] !== false;
      });
      if (Array.isArray(src.shell.systems) && src.shell.systems.length) {
        const known = Object.keys(rhythmSystems);
        const keep = src.shell.systems.filter(s => known.indexOf(s) !== -1);
        p.shell.systems = keep.length ? keep : null;
      }
      p.shell.library = src.shell.library === 'none' ? 'none' : 'lesson';
    }

    return p;
  }

  /* One sentence naming the task, for the strip above the staff. The
     teacher's own wording wins; these are only the fallback. */
  const TASK_BLURB = {
    'free':   'Build whatever you like.',
    'words':  'The rhythm is set — write words that fit it.',
    'rhythm': 'The words are set — find a rhythm that fits them.',
    'read':   'Read and play this one.'
  };

  function taskKind() {
    if (!policy) return 'free';
    const r = policy.task.rhythmLocked, w = policy.task.wordsLocked;
    if (r && w) return 'read';
    if (r) return 'words';
    if (w) return 'rhythm';
    return 'free';
  }

  function taskBlurb() {
    if (policy && policy.task.note) return policy.task.note;
    return TASK_BLURB[taskKind()];
  }


  let fitScale = 1;        // the scale that would make the widest line fill the width
  let appliedScale = 1;    // what is actually on screen right now
  let lineIsCramped = [];  // per line: would splitting it make the whole staff bigger?

  // Audio context for generating sounds
  let audioContext = null;
  /* Where the sounds go. Left null, that is the speakers; embedded in the
     Music Stand it is its own gain for this side, on its own context,
     so both apps sound on one clock and each side has its own volume. */
  let audioOut = null;
  function audioDestination(ctx) { return audioOut || ctx.destination; }

  function getActiveState() {
    return currentMode === 'rhythm' ? rhythmState : poetryState;
  }

  /* On its own the app keeps its context behind a timed view (see
     lib/evm-count-in.js): every voice reads currentTime once, so playback
     can hand a note over a moment early and have it placed on the audio
     clock exactly when it is due. Embedded, the Music Stand hands over
     its own context, already timed, and does the placing itself. */
  let timedAudio = null;

  function initAudioContext() {
    if (!audioContext) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      timedAudio = EVMCountIn.timed(new Ctor({ latencyHint: 'interactive' }));
      audioContext = timedAudio.ctx;
    }
    return audioContext;
  }

  // Convert the current words array to clean plain text
  function wordsToText() {
    if (poetryState.rawLyrics && poetryState.rawLyrics.length > 0) {
      return poetryState.rawLyrics.join(' ');
    }
    return poetryState.words
      .filter(word => word && word !== '-' && word.trim() !== '')
      .join(' ');
  }

  // Copy text to clipboard
  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        textArea.remove();
        return true;
      } catch (err) {
        textArea.remove();
        return false;
      }
    }
  }

  /* The same, for a short link still being packed: the clipboard is asked
     inside the click, with the text to follow, because Safari refuses a
     copy made after the click is over. Where that is not possible, the
     text is copied once it is ready. */
  async function copyToClipboardLater(promisedText) {
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      try {
        const blob = promisedText.then(text => new Blob([text], { type: 'text/plain' }));
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
        return true;
      } catch (err) { /* fall through to the plain copy */ }
    }
    return copyToClipboard(await promisedText);
  }

  // Copy canvas to clipboard
  async function copyCanvasToClipboard(canvas) {
    try {
      // Convert canvas to blob
      return new Promise(resolve => {
        canvas.toBlob(async (blob) => {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob })
            ]);
            resolve(true);
          } catch (err) {
            console.error('Failed to copy image to clipboard:', err);
            resolve(false);
          }
        }, 'image/png');
      });
    } catch (err) {
      console.error('Clipboard API not supported:', err);
      return false;
    }
  }

  /* ------------------------------------------------------------------
     THE NOTATION IN A SAVED PICTURE (fixed 2026-11-29, the user's
     screenshot of Hickory Dickory Dock: the last note, flag or beam end
     of nearly every beat cut off)

     Each beat's notes are one small SVG, placed in its box with `left`
     and allowed to draw past its own edges (.rhythm-svg). html2canvas
     turns every SVG into an image on its own — and copies the element's
     on-page styles into it first, `left` among them, so inside that image
     the notes are pushed right by the same amount and cut off at its
     edge. And whatever the beat draws past its box is outside the image.

     So, in html2canvas's copy of the page only (onclone), each beat's SVG
     is put in a plain box that does the placing, and given a viewBox
     wide and tall enough for everything it draws. measureNotationForPicture
     reads the sizes from the page itself, in the same order.
     ------------------------------------------------------------------ */
  function measureNotationForPicture(target) {
    return [...target.querySelectorAll('.rhythm-svg')].map(svg => {
      const cs = getComputedStyle(svg);
      const w = parseFloat(svg.getAttribute('width')) || 0;
      const h = parseFloat(svg.getAttribute('height')) || 0;
      let x0 = 0, y0 = 0, x1 = w, y1 = h;
      try {
        const b = svg.getBBox();
        if (b.width || b.height) {
          x0 = Math.min(0, b.x); y0 = Math.min(0, b.y);
          x1 = Math.max(w, b.x + b.width); y1 = Math.max(h, b.y + b.height);
        }
      } catch (e) { /* not drawn: keep its own box */ }
      const pad = 2;
      return {
        left: parseFloat(cs.left) || 0, top: parseFloat(cs.top) || 0, z: cs.zIndex,
        x: x0 - pad, y: y0 - pad, w: x1 - x0 + pad * 2, h: y1 - y0 + pad * 2
      };
    });
  }

  function notationReadyForPicture(doc, shapes) {
    const poem = doc.getElementById('poem');
    if (!poem) return;
    [...poem.querySelectorAll('.rhythm-svg')].forEach((svg, i) => {
      const s = shapes[i];
      if (!s || !svg.parentNode) return;
      const holder = doc.createElement('div');
      holder.style.cssText = 'position:absolute;margin:0;padding:0;border:0;overflow:visible;pointer-events:none;'
        + 'left:' + (s.left + s.x) + 'px;top:' + (s.top + s.y) + 'px;'
        + 'width:' + s.w + 'px;height:' + s.h + 'px;'
        + (s.z && s.z !== 'auto' ? 'z-index:' + s.z + ';' : '');
      svg.parentNode.insertBefore(holder, svg);
      holder.appendChild(svg);
      svg.setAttribute('viewBox', s.x + ' ' + s.y + ' ' + s.w + ' ' + s.h);
      svg.setAttribute('width', s.w);
      svg.setAttribute('height', s.h);
      // nothing left for the image to be placed by: it draws from its own corner
      svg.setAttribute('style', 'display:block;position:static;margin:0;width:' + s.w + 'px;height:' + s.h + 'px;overflow:visible');
    });
  }

  /* THE PICTURE TOOL (html2canvas) comes from cdnjs. It used to be a script
     tag ahead of the app's own, so on a school network that neither answers
     nor refuses that address the page stayed blank for over two minutes
     (2026-12-27; Ostinato Builder's bug 14). Now it is asked for once the
     app is open, and again by Save picture if it is not here yet: only Save
     picture ever waits for it. → a promise, refused when it does not come */
  const PICTURE_TOOL_URL = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  const PICTURE_TOOL_WAIT = 15000;
  let pictureToolComing = null;

  function pictureTool() {
    if (typeof html2canvas === 'function') return Promise.resolve();
    if (!pictureToolComing) {
      pictureToolComing = new Promise((here, failed) => {
        const tag = document.createElement('script');
        const stop = () => { pictureToolComing = null; tag.remove(); failed(new Error('the picture tool did not load')); };
        const timer = setTimeout(stop, PICTURE_TOOL_WAIT);
        tag.onload = () => { clearTimeout(timer); if (typeof html2canvas === 'function') here(); else stop(); };
        tag.onerror = () => { clearTimeout(timer); stop(); };
        tag.src = PICTURE_TOOL_URL;
        document.head.appendChild(tag);
      });
    }
    return pictureToolComing;
  }
  if (!EMBEDDED) {
    const fetchSoon = () => { pictureTool().catch(() => {}); };
    if (document.readyState === 'complete') fetchSoon();
    else window.addEventListener('load', fetchSoon);
  }

  // Capture the notation as a JPEG in Downloads
  async function captureVisual() {
    const btn = document.getElementById("copy-visual-btn");
    const target = document.getElementById("poem") || container;
    if (!target) return;
    if (btn && btn.disabled) return;      // one is being made

    if (typeof html2canvas !== 'function') {
      if (btn) { btn.disabled = true; btn.textContent = 'Getting the picture tool…'; }
      try {
        await pictureTool();
      } catch (e) {
        toast('The picture tool did not load. Check the connection, then try again.', 6000);
        if (btn) btn.textContent = 'Save picture';
        return;
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    // html2canvas cannot read a CSS transform reliably, so capture unscaled.
    const savedTransform = target.style.transform;

    try {
      document.body.classList.add("capturing");
      document.body.classList.toggle("capture-color", view.colorDotsInPicture);
      if (btn) { btn.disabled = true; btn.textContent = "Saving…"; }
      target.style.transform = "none";

      await new Promise(resolve => setTimeout(resolve, 120));

      const shapes = measureNotationForPicture(target);
      const canvas = await html2canvas(target, {
        backgroundColor: "#FFFFFF",
        scale: 2,
        useCORS: true,
        logging: false,
        onclone: (doc) => notationReadyForPicture(doc, shapes),
        ignoreElements: (element) => {
          return element.classList && (
            element.classList.contains("delete-measure-btn") ||
            element.classList.contains("add-measure-btn") ||
            element.classList.contains("beat-subdivision-controls") ||
            element.classList.contains("beat-link-btn") ||
            element.classList.contains("easy-row") ||
            element.classList.contains("line-tool")
          );
        }
      });

      const songName = (getCurrentSongTitle() || "music-score")
        .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

      const link = document.createElement("a");
      link.download = `${songName || "music-score"}.jpg`;
      link.href = canvas.toDataURL("image/jpeg", 0.95);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast("Picture saved to your downloads");
    } catch (error) {
      console.error("Failed to capture visual:", error);
      toast("Could not save the picture");
    } finally {
      target.style.transform = savedTransform;
      document.body.classList.remove("capturing");
      document.body.classList.remove("capture-color");
      if (btn) { btn.disabled = false; btn.textContent = "Save picture"; }
      applyZoom();
    }
  }

  // Get the first circle position of the next beat after a syncopated position
  function getNextBeatFirstCircle(syncopatedPosition) {
    return syncopatedPosition + 1;
  }

  // Check if a position is affected by syncopation
  function isAffectedBySyncopation(position) {
    if (currentMode === 'rhythm') return false;
    for (const syncPos of poetryState.syncopation) {
      const nextBeatFirstCircle = getNextBeatFirstCircle(syncPos);
      const nextBeatSecondCircle = nextBeatFirstCircle + 1;
      if (position === nextBeatFirstCircle || position === nextBeatSecondCircle) {
        return true;
      }
    }
    return false;
  }

  // Check if a position can be syncopated (not on last beat of measure)
  function canSyncopate(position) {
    const config = getLayoutConfig();
    const positionInMeasure = position % (config.beatsPerMeasure * 2);
    const beatInMeasure = Math.floor(positionInMeasure / 2);
    const lastBeatOfMeasure = config.beatsPerMeasure - 1;
    return beatInMeasure !== lastBeatOfMeasure;
  }

  // Check if syncopation conditions are met for a position
  function canCreateSyncopation(position) {
    if (poetryState.timeSignatureDenominator === 8) return false;
    if (position % 2 === 0) return false;
    if (position === 0 || poetryState.words[position - 1] === '-' || poetryState.words[position - 1] === '') return false;
    return canSyncopate(position);
  }


  function applyIsolatedRhythmChange(position) {
    if (poetryState.syncopation.length > 0) return false;

    while (poetryState.words.length <= position) {
      poetryState.words.push('-');
    }

    wholePoem();
    const wasActive = poetryState.words[position] !== '-' && poetryState.words[position] !== '' && poetryState.words[position] !== undefined;

    if (wasActive) {
      // Turning this note into a rest
      poetryState.words[position] = '-';
    } else {
      // Turning this rest into a note
      poetryState.words[position] = ' ';
    }

    redistributeLyrics();
    return true;
  }

  /* Lyrics are a pool, not a fixed address: the words sit on whichever
     notes exist, in order, and reshaping the rhythm re-flows them rather
     than losing any. A tap that changes which slots sound calls this
     afterwards; + and − and a new time signature only when a word has lost
     its note (THE WORDS OF A POEM). */
  function redistributeLyrics() {
    if (!poetryState.rawLyrics) poetryState.rawLyrics = [];
    const activeIndices = [];
    for (let i = 0; i < poetryState.words.length; i++) {
      if (poetryState.words[i] !== '-' && poetryState.words[i] !== '') {
        activeIndices.push(i);
      }
    }

    for (let k = 0; k < activeIndices.length; k++) {
      const slot = activeIndices[k];
      if (k < poetryState.rawLyrics.length) {
        poetryState.words[slot] = poetryState.rawLyrics[k];
      } else {
        poetryState.words[slot] = ' ';
      }
    }
  }

  /* Write one beat's shape into the lyric grid, then let the words re-flow
     across whatever notes are left. Used when the vocabulary has to
     override what a tap asked for. */
  function writePoetryBeatRaw(startPosition, flags) {
    for (let i = 0; i < flags.length; i++) {
      const at = startPosition + i;
      while (poetryState.words.length <= at) poetryState.words.push('-');
      poetryState.words[at] = flags[i] ? ' ' : '-';
    }
  }

  function writePoetryBeat(startPosition, flags) {
    writePoetryBeatRaw(startPosition, flags);
    redistributeLyrics();
  }

  /* The flags of one beat as the app currently reads them, on either side. */
  function beatFlags(beatIndex, startPosition) {
    const state = getActiveState();
    const slots = getBeatSubdivision(beatIndex, state);
    const out = [];
    if (currentMode === 'rhythm') {
      const cells = rhythmState.beats[beatIndex] || [];
      for (let i = 0; i < slots; i++) out.push(!!cells[i]);
    } else {
      for (let i = 0; i < slots; i++) out.push(isPositionActive(startPosition + i, poetryState.words));
    }
    return out;
  }

  /* After a subdivision change the remapped notes may land on a shape the
     lesson does not allow. Nudge the beat onto the nearest legal one. */
  function snapBeatToVocabulary(beatIndex) {
    if (!policy) return;
    const state = getActiveState();
    if (findTupletRun(beatIndex, state)) return;
    const slots = getBeatSubdivision(beatIndex, state);
    if (!cellsFor(slots, state)) return;

    if (currentMode === 'rhythm') {
      const cur = beatFlags(beatIndex, 0);
      if (cellAllowed(cur, slots, state)) return;
      rhythmState.beats[beatIndex] = resolveBeat(beatIndex, cur, cur, slots, state);
    } else {
      if (poetryState.syncopation.length > 0) return;
      const start = getBeatStartIndex(beatIndex, state);
      const cur = beatFlags(beatIndex, start);
      if (cellAllowed(cur, slots, state)) return;
      moveBeatNotes(start, resolveBeat(beatIndex, cur, cur, slots, state));
    }
  }

  // Check if a position should be considered active (for rhythm and display)
  function isPositionActive(position, wordArray) {
    if (isAffectedBySyncopation(position)) {
      return poetryState.syncopationStates[position] || false;
    } else {
      const word = wordArray[position];
      return word !== '-' && word !== '' && word !== undefined;
    }
  }

  // Generate brush drum sound using white noise
  function createBrushDrumSound() {
    const ctx = initAudioContext();
    const bufferSize = ctx.sampleRate * 0.1;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const envelope = Math.pow(0.01, i / bufferSize);
      output[i] = (Math.random() * 2 - 1) * envelope * 0.3;
    }
    return buffer;
  }

  /* Every voice reads the clock once and starts from that reading, never
     with a bare start(). On its own that is the same thing; embedded in
     the Music Stand, the clock it reads is the moment the note is due, so the
     note is scheduled to the sample rather than to a timer. */
  /* `always` is the count-in's: it is heard whether or not the steady
     beat is on — a count that goes silent when the beat is switched off
     is no count at all. */
  function playBrushDrum(always) {
    if (!beatEnabled && !always) return;
    const ctx = initAudioContext();
    const time = ctx.currentTime;
    const source = ctx.createBufferSource();
    const gainNode = ctx.createGain();
    source.buffer = createBrushDrumSound();
    source.connect(gainNode);
    gainNode.connect(audioDestination(ctx));
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.5, time + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.1);
    source.start(time);
    source.stop(time + 0.1);
  }

  /* ---- the kit ------------------------------------------------------
     The same percussion engine Ostinato Builder plays, so a rhythm here
     and an ostinato there are the same instruments in the same room.
     That is the point of it: beside an ostinato, this app's homemade
     bass drum was the thing that sounded thin.

     Built on whichever context the app is using — its own, or the Music
     Stand's when it is embedded — so attachAudio drops it and the next
     note builds it again on the shared clock. */
  const VI = window.VirtualInstruments || null;
  let kit = null;

  function getKit() {
    if (!VI) return null;
    if (!kit) {
      kit = VI.createKit({
        audioContext: initAudioContext(),
        destination: audioOut || undefined,
        volume: 0.9
      });
      kit.unlock();
    }
    return kit;
  }
  function dropKit() { kit = null; }
  /* Stop and Pause are now, not when the last drum has rung out. */
  function hushKit() { if (kit && kit.hush) kit.hush(); }

  /* How the rhythm is voiced at each strength. A pitch gains the octave
     above it and then the one above that; percussion gains another
     instrument. Both read the same 1/2/3, so one switch answers for both
     and the piece sounds the same shape either way.

     The percussion stack starts as a pair on purpose: a tom carries the
     weight and the shaker puts an edge on the front of it, which is what
     a single drum was missing. */
  const PERCUSSION_STACK = ['tom', 'shaker', 'snare', 'claves'];

  function percussionVoices(strength) {
    /* one more instrument than the pitch stack has octaves — the extra
       one is the shaker, which is colour rather than another note */
    return PERCUSSION_STACK.slice(0, Math.max(1, Math.min(3, strength)) + 1);
  }

  /* The rhythm, as percussion. Every voice in the stack is struck at the
     same reading of the clock, so embedded in the Music Stand the whole
     stack lands on the one moment the note is due rather than smearing
     across the callback. */
  function playPercussion() {
    if (!rhythmEnabled) return;
    const k = getKit();
    /* No kit means the library did not load. A rhythm that cannot be
       heard is worse than one heard on the wrong instrument, so the
       pitch takes over rather than the beat going missing. */
    if (!k) { playTriangleTone(0.12); return; }
    percussionVoices(soundStrength).forEach(id => k.play(id, {}));
  }

  /* The rhythm, as a pitch. At full strength it is three of the same
     note an octave apart — a single 110 Hz triangle is a weak thing to
     put under an ostinato, and an octave doubling is the oldest way of
     making one line sound like more of one without changing the note.
     The doublings are quieter the higher they go, so what is added is
     brightness rather than a second melody. */
  const OCTAVE_LEVELS = [1, 0.55, 0.3];   // how loud each octave is, relative

  function playTriangleTone(duration = 0.2) {
    if (!rhythmEnabled) return;
    const ctx = initAudioContext();
    const time = ctx.currentTime;
    const layers = Math.max(1, Math.min(3, soundStrength));
    const out = audioDestination(ctx);
    for (let i = 0; i < layers; i++) {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const peak = 0.3 * OCTAVE_LEVELS[i];
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(110 * Math.pow(2, i), time);
      oscillator.connect(gainNode);
      gainNode.connect(out);
      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(peak, time + 0.02);
      gainNode.gain.linearRampToValueAtTime(peak / 3, time + duration - 0.05);
      gainNode.gain.linearRampToValueAtTime(0, time + duration);
      oscillator.start(time);
      oscillator.stop(time + duration);
    }
  }

  /*
   * Keep the sounding beat in view while the music plays — the way a
   * teleprompter or a follow-score does it: the page holds still and the
   * highlight travels across it. Only once the beat would run past a
   * threshold near the edge does the page itself slide, in one clean motion,
   * to bring it back near the start. Scrolling on every beat (an earlier
   * version of this did) reads as constant background jitter; scrolling only
   * at the edge reads as turning a page.
   *
   * The two thresholds matter more than the two landing spots:
   *   RESET_X_AT / RESET_Y_AT   how far the beat is allowed to travel before
   *                             the page slides — the width of the "window"
   *   FOLLOW_X / FOLLOW_Y       where it lands after that slide
   *
   * Both axes are handled, and independently: a zoomed-in score can overflow
   * sideways, downwards, or both, and sliding one must not disturb the other.
   */
  const FOLLOW_X = 0.25;     // lands a quarter in from the left after a slide
  const FOLLOW_Y = 0.35;     // lands a little above centre after dropping a line
  const RESET_X_AT = 0.78;   // slide once the beat travels past this far across
  const RESET_Y_AT = 0.72;   // drop once the beat travels past this far down
  const BEHIND_MARGIN = 0.04; // also correct if the beat is now behind the window
                              // (a new line starting back at the left edge, or
                              // the loop back to the top of the piece)

  // Cancels an in-flight smooth scroll — called on pause/stop so a slide that
  // was underway doesn't keep drifting after the music has stopped.
  function stopFollowing() {
    if (!stage) return;
    stage.scrollTo({ left: stage.scrollLeft, top: stage.scrollTop, behavior: 'auto' });
  }

  function scrollToElement(element) {
    if (!element || !stage || !view.followPlayback) return;

    const el = element.getBoundingClientRect();
    const box = stage.getBoundingClientRect();

    const maxX = stage.scrollWidth - stage.clientWidth;
    const maxY = stage.scrollHeight - stage.clientHeight;
    const canScrollX = maxX > 4;
    const canScrollY = maxY > 4;
    if (!canScrollX && !canScrollY) return;

    const relX = (el.left - box.left) / stage.clientWidth;
    const relY = (el.top - box.top) / stage.clientHeight;

    const opts = {};

    if (canScrollX && (relX > RESET_X_AT || relX < -BEHIND_MARGIN)) {
      const delta = (el.left - box.left) - (stage.clientWidth * FOLLOW_X);
      opts.left = Math.max(0, Math.min(stage.scrollLeft + delta, maxX));
    }

    if (canScrollY && (relY > RESET_Y_AT || relY < -BEHIND_MARGIN)) {
      const wanted = (stage.clientHeight * FOLLOW_Y) - (el.height / 2);
      const delta = (el.top - box.top) - wanted;
      opts.top = Math.max(0, Math.min(stage.scrollTop + delta, maxY));
    }

    if (opts.left === undefined && opts.top === undefined) return;

    // An ordinary page turn glides, so it reads as one deliberate motion.
    // But if the beat is not even partly visible right now — looping back to
    // the start, or jumping to a tapped start position far from here — land
    // at once instead of visibly sweeping across everything in between.
    // (A pixel-distance heuristic isn't reliable here: whether a jump "looks
    // big" depends on the current scroll position, not just the beat's own
    // travel distance — so this checks actual on-screen visibility instead.)
    const visible = el.right > box.left && el.left < box.right &&
                    el.bottom > box.top && el.top < box.bottom;
    opts.behavior = visible ? 'smooth' : 'auto';
    stage.scrollTo(opts);
  }

  /* Both boxes of the beat are marked every time — its circles and its
     notes — and body.light-beats / body.light-notes decide which of them
     shows, so the two switches cost nothing while it plays. */
  function highlightNotesBox(position) {
    clearHighlights();
    if (position < notesBoxElements.length) {
      const currentElement = notesBoxElements[position];
      currentElement.classList.add('playing');
      const circles = currentElement.parentElement
        && currentElement.parentElement.querySelector(':scope > .circles');
      if (circles) circles.classList.add('playing');
      scrollToElement(currentElement);
    }
  }

  function clearHighlights() {
    notesBoxElements.forEach(box => { if (box) box.classList.remove('playing'); });
    document.querySelectorAll('.circles.playing').forEach(el => el.classList.remove('playing'));
  }

  /* ==================================================================
     THE RHYTHM MODEL

     Everything is counted in ticks, 24 to a quarter note. That number is
     chosen so every division this app can draw lands on a whole tick:

       quarter 24 · eighth 12 · sixteenth 6 · thirty-second 3
       triplet eighth 8 · sextuplet sixteenth 4
       dotted quarter 36 · compound duplet 18 · quadruplet 9
       quarter-note triplet 16 · half-note triplet 32

     A beat is divided two ways. Its own subdivision splits just that beat
     and always lands on the beat line. A run tuplet spreads a number of
     even notes across several linked beats, so its notes fall between the
     beats - three notes across two beats, say - and it therefore belongs
     to the run rather than to any one beat.
     ================================================================== */
  const TICKS_PER_QUARTER = 24;

  function isCompoundTime(state = null) {
    return (state || getActiveState()).timeSignatureDenominator === 8;
  }

  /* How long one beat lasts: a quarter in simple time, a dotted quarter
     in compound. */
  function beatTicks(state = null) {
    return isCompoundTime(state) ? 36 : TICKS_PER_QUARTER;
  }

  function defaultSubdivision(state = null) { return isCompoundTime(state) ? 3 : 2; }

  /* What the + button toggles to: the sixteenth-note level of this beat. */
  function sixteenthSubdivision(state = null) { return isCompoundTime(state) ? 6 : 4; }

  /* What the - button walks through on a single beat: the opposite feel,
     then its subdivision, then back off. */
  function beatTupletLadder(state = null) {
    return isCompoundTime(state) ? [2, 4] : [3, 6];
  }

  /* What the - button walks through on a run of linked beats. Only two and
     four beat runs have a sensible triplet; three beats is already three. */
  function runTupletLadder(beats, state = null) {
    if (isCompoundTime(state)) return null;
    if (beats === 2) return [3, 6];
    if (beats === 4) return [3, 6, 12];
    return null;
  }

  /* Does this many slots in one beat mean a tuplet, and if so, how many
     notes is it standing in for? Three eighths in the time of two, four
     sixteenths in the time of six, and so on. */
  /* The number over a tuplet names the grouping it puts the beat into, not
     how many notes are in it: a beat divided in three reads 3 whether it is
     three eighths or six sixteenths, and a compound beat borrowed into two
     reads 2 whether it is two eighths or four sixteenths. The ratio used to
     work out what to draw is unaffected. */
  /* Split from beatSlotTuplet so the vocabulary grid in the lesson setup
     can engrave a beat that is not the one on screen. */
  function beatSlotTupletIn(slots, compound) {
    if (compound) {
      if (slots === 2) return { count: 2, inSpaceOf: 3, show: 2 };
      if (slots === 4) return { count: 4, inSpaceOf: 6, show: 2 };
      return null;
    }
    if (slots === 3) return { count: 3, inSpaceOf: 2, show: 3 };
    if (slots === 6) return { count: 6, inSpaceOf: 4, show: 3 };
    return null;
  }

  function beatSlotTuplet(slots, state = null) {
    return beatSlotTupletIn(slots, isCompoundTime(state));
  }

  /* A run tuplet is always three in the time of two at its top level - a
     quarter-note triplet, a half-note triplet - however finely it is then
     subdivided, so the bracket always reads 3. */
  function runSlotTuplet() { return { count: 3, inSpaceOf: 2, show: 3 }; }

  function getRunTuplets(state = null) {
    const s = state || getActiveState();
    if (!s.tuplets) s.tuplets = {};
    return s.tuplets;
  }

  /* The run tuplet covering this beat, if any, with the beat it starts on. */
  function findTupletRun(beatIndex, state = null) {
    const s = state || getActiveState();
    if (!s.tuplets) return null;
    for (let start = beatIndex; start >= 0 && start > beatIndex - 8; start--) {
      const t = s.tuplets[start];
      if (t && t.beats && beatIndex < start + t.beats) {
        return { start: start, beats: t.beats, slots: t.slots };
      }
    }
    return null;
  }

  function isTupletRunStart(beatIndex, state = null) {
    const run = findTupletRun(beatIndex, state);
    return !!run && run.start === beatIndex;
  }

  /* Beats swallowed by a run tuplet have no circles of their own - the run
     draws them all - so they are skipped when the staff is laid out. */
  function isTupletRunContinuation(beatIndex, state = null) {
    const run = findTupletRun(beatIndex, state);
    return !!run && run.start !== beatIndex;
  }

  function getBeatSubdivision(beatIndex, state = null) {
    const s = state || getActiveState();
    const stored = s.beatSubdivisions && s.beatSubdivisions[beatIndex];
    return stored || defaultSubdivision(s);
  }

  function setBeatSubdivision(beatIndex, subdivision, state = null) {
    const s = state || getActiveState();
    if (!s.beatSubdivisions) s.beatSubdivisions = {};
    if (subdivision === defaultSubdivision(s)) {
      delete s.beatSubdivisions[beatIndex];
    } else {
      s.beatSubdivisions[beatIndex] = subdivision;
    }
  }

  /* How many circles this beat shows, and what each one is worth. For a
     beat inside a run tuplet the answer belongs to the run, so callers
     that care about runs should ask findTupletRun first. */
  function getBeatSlotTicks(beatIndex, state = null) {
    const s = state || getActiveState();
    return beatTicks(s) / getBeatSubdivision(beatIndex, s);
  }

  function getBeatStartIndex(targetBeat, state = null) {
    let idx = 0;
    for (let b = 0; b < targetBeat; b++) {
      idx += getBeatSubdivision(b, state);
    }
    return idx;
  }

  function getTotalBeatsFromWords(viewWords, state = null) {
    if (!viewWords || viewWords.length === 0) return 0;
    const targetState = state || poetryState;
    let count = 0;
    let b = 0;
    while (count < viewWords.length) {
      count += getBeatSubdivision(b, targetState);
      b++;
    }
    return b;
  }

  // Convert current poetry view to 12-grid canonical
  function toCanonical12(viewWords, state = null) {
    const targetState = state || poetryState;
    const totalBeats = Math.max(1, getTotalBeatsFromWords(viewWords, targetState));
    const out = new Array(totalBeats * 12).fill('-');
    let wordIdx = 0;
    for (let b = 0; b < totalBeats; b++) {
      const S = getBeatSubdivision(b, targetState);
      const win = 12 / S;
      for (let s = 0; s < S; s++) {
        const token = (viewWords[wordIdx] !== undefined) ? viewWords[wordIdx] : '-';
        wordIdx++;
        const wStart = b * 12 + s * win;
        out[wStart] = (token && token !== '-') ? token : '-';
        for (let t = 1; t < win; t++) {
          out[wStart + t] = '-';
        }
      }
    }
    return out;
  }

  // Project 12-grid canonical to current per-beat subdivision view
  function fromCanonical12(canon12, state = null) {
    const targetState = state || poetryState;
    const totalBeats = Math.max(1, Math.ceil((canon12.length || 0) / 12));
    const out = [];

    for (let b = 0; b < totalBeats; b++) {
      const S = getBeatSubdivision(b, targetState);
      const win = 12 / S;
      for (let s = 0; s < S; s++) {
        const wStart = b * 12 + s * win;
        const wEnd = wStart + win;
        let placed = '-';
        for (let k = wStart; k < wEnd && k < canon12.length; k++) {
          const tok = canon12[k];
          if (tok && tok !== '-') { placed = tok; break; }
        }
        out.push(placed);
      }
    }
    return out;
  }

  /* ------------------------------------------------------------------
     THE WORDS OF A POEM (2026-12-27, bug scan 6, 7, 8, 19, 21, 27, 28)

     rawLyrics is the poem: every word, once, in order. The page is its
     rhythm, `words`, with one entry for every dot:
       '-'      no note
       ' '      a note that has no word yet
       'dog'    a note with its word
     The words on the page are the first ones of the poem, and the rest are
     waiting for notes. So nothing here ever counts a word twice or leaves
     one out, as long as whatever changes the page keeps to this:

       a dot, a chained run, EASY     the notes change, and the words flow
                                      over them (redistributeLyrics)
       + and −, a time signature      every word stays on its note
                                      (recutBeats). Only when one has lost
                                      its note do they all flow
       typing in a word's box         the poem changes at that word's place
                                      (typeWord). The others stay where they are
       Write, Your words              the poem is replaced, or grows at the
                                      end. No note comes or goes (applyLyricsText)
       + and × for a bar              notes come for the words that wait, or
                                      go, and their words wait again

     canonical12 is the same page on a grid of twelve to a beat, which can
     tell how long the poem is in beats. It is always written from `words`
     (writeGrid). It used to be merged with them, and so it could hold words
     no dot was showing: they came back later as doubles, or were lost.

     A poem saved before this may have such words, in rawLyrics but missing
     from the middle of the page. It opens as it was, and they come back on
     the page the first time its dots or words are changed.
     ------------------------------------------------------------------ */
  const isNote = w => !!w && w !== '-';
  const isWord = w => isNote(w) && String(w).trim() !== '';
  /* A dash on its own is no word: '-' is how a dot without a note is
     written, and the long ones are only punctuation between words. */
  const isDash = w => /^[-\u2010-\u2015\u2212\uFE63\uFF0D]+$/.test(w);

  const wordsOnPage = () => poetryState.words.filter(isWord);
  function wholePoem() {
    if (!poetryState.rawLyrics || !poetryState.rawLyrics.length) poetryState.rawLyrics = wordsOnPage();
    return poetryState.rawLyrics;
  }
  const wordsWaiting = () => Math.max(0, wholePoem().length - wordsOnPage().length);

  /* The poem of a stored piece. One written by an older version can have a
     dash in it, which is no word, or lack a word that is on its page. */
  function poemOf(words, raw) {
    const poem = (raw || []).filter(isWord);
    let next = 0;
    words.filter(isWord).forEach(w => {
      const at = poem.indexOf(w, next);
      if (at !== -1) next = at + 1;
      else if (poem.indexOf(w) === -1) poem.splice(next++, 0, w);
    });
    return poem;
  }

  // Where each word on the page is in the poem: 0, 1, 2… (an older poem can skip some, or have a double: null)
  function placesInPoem() {
    const poem = wholePoem(), page = wordsOnPage();
    if (page.every((w, i) => w === poem[i])) return page.map((w, i) => i);
    let next = 0;
    return page.map(w => {
      const at = poem.indexOf(w, next);
      if (at === -1) return null;
      next = at + 1;
      return at;
    });
  }

  /* What was typed in the box of one dot. Emptied, the dot loses its note
     with its word, as before. A dash on its own is left out: the word goes
     and the note stays. */
  function typeWord(idx, typed) {
    const words = poetryState.words;
    while (words.length <= idx) words.push('-');
    const before = words[idx];
    if (typed === before) return;
    const text = typed.trim();
    const now = !text ? '-' : isDash(text) ? (isNote(before) ? ' ' : '-') : text;
    if (now === before) return;

    const poem = wholePoem(), places = placesInPoem();
    const inOrder = places.every((at, i) => at === i);
    const n = words.slice(0, idx).filter(isWord).length;        // the words before it
    let at = 0;                                                 // a new word goes after the one before it
    for (let k = n - 1; k >= 0; k--) if (places[k] !== null) { at = places[k] + 1; break; }
    const old = isWord(before) && places[n] !== null;
    if (old) at = places[n];
    poem.splice(at, old ? 1 : 0, ...(isWord(now) ? [now] : []));
    words[idx] = now;
    if (!inOrder) redistributeLyrics();
  }

  function sanitizeWordsArray(arr) {
    return arr.map(w => (w === undefined || w === null || w === '' ? '-' : w));
  }

  // The grid of twelve, written from the page. It never gets shorter here: that is for × and the trimming.
  function writeGrid() {
    const beats = Math.ceil((poetryState.canonical12.length || 0) / 12);
    poetryState.canonical12 = toCanonical12(sanitizeWordsArray(poetryState.words), poetryState);
    while (poetryState.canonical12.length < beats * 12) poetryState.canonical12.push('-');
    poetryState.words = fromCanonical12(poetryState.canonical12, poetryState);
  }

  /* The beats have been divided anew: the state has the new divisions, and
     dotsBefore(beat) says how many dots each one had. The notes fall on the
     dots the Rhythm side gives them (dotAfter), each with its word. Where
     two notes with words fall on one dot, one of the words has lost its
     note, and the words flow on, as they do when a dot is turned off. */
  function recutBeats(dotsBefore) {
    const was = poetryState.words, now = [];
    const beats = Math.ceil((poetryState.canonical12.length || 0) / 12);
    let at = 0, homeless = false;
    for (let b = 0; b < beats; b++) {
      const before = dotsBefore(b), dots = getBeatSubdivision(b, poetryState);
      const beat = new Array(dots).fill('-');
      for (let i = 0; i < before; i++) {
        const w = was[at + i], j = dotAfter(i, before, dots);
        if (isWord(w)) {
          if (isWord(beat[j])) homeless = true;
          else beat[j] = w;
        } else if (isNote(w) && !isNote(beat[j])) beat[j] = ' ';
      }
      at += before;
      now.push(...beat);
    }
    poetryState.words = now;
    if (homeless) redistributeLyrics();
    writeGrid();
  }

  /* A beat's notes, put on other dots of the same beat, words and all. A
     note more has no word yet (`flow`: it takes the next one, and the rest
     move back); a word too many flows on. `before`: how many dots the beat
     had, when it is being divided anew as well. */
  function moveBeatNotes(start, flags, before, flow) {
    const words = poetryState.words;
    const notes = words.splice(start, before || flags.length, ...flags.map(() => '-')).filter(isNote);
    const short = notes.length < flags.filter(Boolean).length;
    let tooMany = notes.length - flags.filter(Boolean).length;
    for (let i = notes.length - 1; i >= 0 && tooMany > 0; i--) {
      if (!isWord(notes[i])) { notes.splice(i, 1); tooMany--; }
    }
    flags.forEach((on, i) => { words[start + i] = on ? (notes.shift() || ' ') : '-'; });
    if (notes.length || (short && flow)) redistributeLyrics();
    writeGrid();
  }

  /* A new page, as New gives it: "Start here" on the first two dots and
     nothing else. (2026-12-27: its two notes are the app's, not a rhythm of
     anyone's, so the first words written bring their own: applyLyricsText.
     Until then a whole poem pasted in put two words on the page.) Judged by
     what is on the page, so it is the same after a reload, for a piece in
     the library and in a lesson. The time signature, the tempo, a pickup
     and more empty bars leave it new; a dot, a beat or a word does not. */
  function pageIsNew() {
    const st = poetryState, start = st.words.filter(isNote);
    const none = list => !Object.keys(list || {}).some(k => list[k]);
    return isStarter(start) && st.words.slice(0, start.length).every(isNote) && wholePoem().length === start.length
      && none(st.beatSubdivisions) && none(st.linkedBeats) && none(st.barTies) && !st.syncopation.length;
  }

  // The last beat with a note in it, with or without a word
  function getLastNoteBeat(viewWords, state = null) {
    if (!viewWords || viewWords.length === 0) return -1;
    const targetState = state || poetryState;
    let lastNoteIndex = viewWords.length - 1;
    while (lastNoteIndex >= 0 && !isNote(viewWords[lastNoteIndex])) lastNoteIndex--;
    if (lastNoteIndex === -1) return -1;

    let count = 0;
    let b = 0;
    while (count <= lastNoteIndex) {
      count += getBeatSubdivision(b, targetState);
      b++;
    }
    return Math.max(0, b - 1);
  }

  /* No more than one bar of rests at the end. A note without a word is a
     note: until 2026-12-27 only words counted, so words taken away took the
     bars of their notes with them. */
  function trimExcessTrailingMeasures() {
    const config = getLayoutConfig();
    const beatsPerMeasure = config.beatsPerMeasure;
    
    const lastNoteBeat = getLastNoteBeat(poetryState.words, poetryState);
    
    if (lastNoteBeat === -1) {
      // Empty piece: keep exactly 1 measure
      const minBeats = poetryState.hasPickupMeasure ? (1 + beatsPerMeasure) : beatsPerMeasure;
      if (poetryState.canonical12.length > minBeats * 12) {
        poetryState.canonical12.length = minBeats * 12;
      }
      while (poetryState.canonical12.length < minBeats * 12) {
        poetryState.canonical12.push('-');
      }
      poetryState.words = fromCanonical12(poetryState.canonical12, poetryState);
      return;
    }

    let lastNoteMeasure = 0;
    if (poetryState.hasPickupMeasure) {
      lastNoteMeasure = (lastNoteBeat === 0) ? 0 : Math.floor((lastNoteBeat - 1) / beatsPerMeasure) + 1;
    } else {
      lastNoteMeasure = Math.floor(lastNoteBeat / beatsPerMeasure);
    }

    // A bar the last note is tied over into is part of the poem, not silence.
    const lastBeatOf = m => (poetryState.hasPickupMeasure ? m * beatsPerMeasure : (m + 1) * beatsPerMeasure - 1);
    while (isBarTied(lastBeatOf(lastNoteMeasure))) lastNoteMeasure++;

    // Cap at no more than 1 full measure of rest after the last note's measure
    const maxAllowedMeasures = lastNoteMeasure + 1 + 1;
    
    let maxAllowedBeats = 0;
    if (poetryState.hasPickupMeasure) {
      maxAllowedBeats = 1 + (maxAllowedMeasures - 1) * beatsPerMeasure;
    } else {
      maxAllowedBeats = maxAllowedMeasures * beatsPerMeasure;
    }

    const currentTotalBeats = Math.ceil((poetryState.canonical12.length || 0) / 12);
    if (currentTotalBeats > maxAllowedBeats) {
      poetryState.canonical12.length = maxAllowedBeats * 12;
      for (const k in poetryState.beatSubdivisions) {
        if (parseInt(k, 10) >= maxAllowedBeats) delete poetryState.beatSubdivisions[k];
      }
      for (const k in poetryState.linkedBeats) {
        if (parseInt(k, 10) >= maxAllowedBeats - 1) delete poetryState.linkedBeats[k];
      }
      dropBarTies(poetryState, maxAllowedBeats);
      poetryState.words = fromCanonical12(poetryState.canonical12, poetryState);
    }
  }

  function settleWords() {
    writeGrid();
    trimExcessTrailingMeasures();
  }

  function commitAndUpdateView() {
    settleWords();
    render();
  }

  // Rhythm and Poetry are independent. Nothing crosses between them.

  /* ==================================================================
     NOTATION ENGINE

     Rhythms are engraved from the beat pattern rather than picked from
     a set of fixed images, so a notehead always lands on the exact
     centre of the circle that triggers it and the word sung on it, and
     any duration can be written - including ones we have no picture for.

     Glyph outlines are from Leland (Steinberg, SIL Open Font Licence),
     stored as plain SVG paths. Each glyph's box is the true extent of its
     curves, and 360 of those units make one staff space.
     ================================================================== */

  const GLYPHS = {
    noteheadWhole: { w: 537, h: 389, x0: 0, y0: -196,
      d: 'M 269 -196 C 71 -196 0 -95 0 -1 C 0 92 71 193 269 193 C 468 193 537 92 537 -1 C 537 -95 468 -196 269 -196 Z M 343 138 C 325 144 302 147 281 147 C 240 147 213 135 194 99 C 176 63 150 -29 148 -68 C 145 -107 160 -130 194 -141 C 212 -147 235 -150 256 -150 C 297 -150 323 -141 343 -102 C 363 -63 389 29 389 65 C 389 102 377 128 343 138 Z' },
    noteheadHalf: { w: 468, h: 382, x0: 0, y0: -190,
      d: 'M 307 -190 C 167 -190 0 -73 0 60 C 0 122 45 192 161 192 C 311 192 468 69 468 -58 C 468 -143 396 -190 307 -190 Z M 268 63 C 264 66 158 124 108 124 C 60 124 50 85 50 72 C 50 12 194 -59 200 -62 C 206 -65 308 -122 360 -122 C 395 -122 418 -102 418 -71 C 418 -9 272 60 268 63 Z' },
    noteheadBlack: { w: 468, h: 382, x0: 0, y0: -190,
      d: 'M 0 60 C 0 122 45 192 161 192 C 311 192 468 69 468 -58 C 468 -143 396 -190 307 -190 C 167 -190 0 -72 0 60 Z' },
    augmentationDot: { w: 144, h: 144, x0: 0, y0: -72,
      d: 'M 0 -0 C 0 40 32 72 72 72 C 112 72 144 40 144 -0 C 144 -40 112 -72 72 -72 C 32 -72 0 -40 0 -0 Z' },
    flag8thUp: { w: 416, h: 1193, x0: 0, y0: -17,
      d: 'M 0 327 C 0 331 1 338 12 343 C 73 363 197 441 291 600 C 317 645 359 707 359 827 C 359 930 331 1037 294 1140 C 291 1149 288 1156 289 1162 C 289 1168 291 1172 297 1175 C 300 1176 302 1176 304 1176 C 314 1176 321 1171 327 1161 C 395 1041 418 888 416 798 C 416 791 416 786 416 780 C 409 595 302 458 302 458 C 307 458 170 281 131 220 C 78 138 53 56 50 50 C 49 46 36 -6 36 -6 C 35 -12 27 -17 19 -17 C 9 -17 0 -9 0 1 Z' },
    flag16thUp: { w: 402, h: 1198, x0: 0, y0: -17,
      d: 'M 301 681 C 262 631 219 585 148 514 C 92 458 66 409 56 372 C 55 364 53 354 52 343 C 125 343 219 442 271 510 C 327 583 340 641 340 696 C 340 710 338 724 337 739 C 325 716 312 697 301 681 Z M 0 549 C 0 553 12 559 22 563 C 59 576 171 648 258 776 C 307 850 318 901 318 950 C 318 959 318 966 317 975 C 317 1009 307 1083 285 1140 C 284 1148 279 1156 279 1164 C 279 1169 282 1175 289 1179 C 292 1181 294 1181 297 1181 C 307 1181 312 1169 318 1161 C 344 1120 382 1043 382 962 C 382 920 379 886 374 855 C 389 802 402 749 402 678 C 402 603 382 536 333 471 C 265 382 192 307 137 228 C 82 148 42 -0 42 -0 C 39 -10 37 -17 22 -17 C 4 -17 0 -10 0 -0 Z' },
    restWhole: { w: 468, h: 196, x0: 0, y0: -7,
      d: 'M 20 -7 C 9 -7 0 1 0 13 L 0 168 C 0 180 9 189 20 189 L 448 189 C 459 189 468 180 468 168 L 468 13 C 468 1 459 -7 448 -7 Z' },
    restHalf: { w: 468, h: 196, x0: 0, y0: -190,
      d: 'M 0 -14 C 0 6 0 6 20 6 L 448 6 C 468 6 468 6 468 -14 L 468 -170 C 468 -190 468 -190 448 -190 L 20 -190 C 0 -190 0 -190 0 -170 Z' },
    restQuarter: { w: 338, h: 1054, x0: 0, y0: -577,
      d: 'M 331 239 C 330 238 327 235 323 229 L 157 24 C 156 23 154 19 154 16 C 154 12 156 6 157 3 L 304 -219 C 305 -222 307 -226 307 -229 L 307 -242 C 307 -246 305 -251 302 -253 L 69 -569 C 69 -569 63 -577 55 -577 C 50 -577 48 -576 43 -573 C 37 -569 36 -563 36 -559 C 36 -550 40 -543 40 -543 L 150 -393 C 153 -389 154 -383 154 -376 C 154 -370 153 -363 150 -359 L 4 -137 C 3 -134 1 -128 1 -125 L 1 -112 C 1 -108 3 -104 6 -101 L 167 99 C 161 98 148 95 131 95 C 107 95 75 101 49 124 C 17 153 0 193 0 229 C 0 249 4 269 16 285 C 46 331 154 468 154 468 C 154 468 161 477 171 477 C 174 477 177 477 180 474 C 187 468 190 462 190 456 C 190 451 187 446 186 444 C 181 436 135 353 135 353 C 135 353 125 333 125 307 C 125 288 131 265 150 246 C 167 229 187 223 206 223 C 225 223 240 229 252 236 L 308 272 C 308 272 314 275 320 275 C 325 275 330 274 334 268 C 337 262 338 259 338 255 C 338 251 337 248 334 243 Z' },
    rest8th: { w: 397, h: 661, x0: 0, y0: -294,
      d: 'M 384 -292 C 383 -292 380 -294 379 -294 C 370 -294 363 -289 360 -282 C 354 -274 310 -189 245 -141 C 226 -127 203 -117 180 -112 C 196 -131 206 -154 206 -181 C 206 -238 160 -284 104 -284 C 46 -284 0 -238 0 -181 C 0 -137 27 -101 65 -85 C 86 -75 115 -68 144 -68 C 186 -68 230 -81 269 -109 C 287 -122 304 -140 320 -157 L 156 356 L 194 367 L 396 -268 C 397 -269 397 -272 397 -275 C 397 -282 393 -288 384 -292 Z' },
    rest16th: { w: 494, h: 1024, x0: 1, y0: -294,
      d: 'M 494 -268 C 495 -271 495 -272 495 -275 C 495 -282 491 -289 482 -292 C 480 -294 477 -294 475 -294 C 467 -294 461 -289 456 -282 C 422 -213 364 -135 285 -115 C 302 -135 310 -158 310 -184 C 310 -240 259 -284 203 -284 C 145 -281 104 -233 104 -177 C 105 -134 134 -98 171 -84 C 197 -72 225 -69 252 -69 C 324 -72 380 -108 423 -164 L 423 -164 L 359 65 C 338 132 256 226 183 245 C 199 225 207 200 207 176 C 207 118 158 76 102 76 C 45 76 1 125 1 183 C 1 226 32 262 69 275 C 96 287 121 289 150 289 C 222 287 278 251 321 194 L 174 720 L 213 730 Z' },
    timeSig2: { w: 521, h: 703, x0: 22, y0: -353,
      d: 'M 492 56 C 481 88 452 192 382 192 C 288 192 268 134 190 134 C 179 134 167 135 153 138 C 153 138 189 84 341 36 C 494 -12 533 -86 533 -173 C 533 -233 505 -353 288 -353 C 71 -353 30 -222 30 -156 C 30 -96 79 -49 138 -49 C 197 -49 245 -96 245 -156 C 245 -196 216 -240 179 -255 C 174 -256 168 -264 168 -271 C 168 -279 176 -289 202 -297 C 209 -300 229 -304 251 -304 C 271 -304 294 -300 311 -288 C 338 -271 348 -245 348 -180 C 348 -12 148 24 65 150 C 65 150 22 210 22 278 C 22 346 56 350 73 350 C 96 350 121 331 121 305 C 121 300 120 294 117 287 C 108 266 105 251 105 239 C 105 235 105 230 107 226 C 108 217 120 203 154 203 C 196 203 212 252 238 289 C 264 327 304 350 350 350 C 396 350 458 317 484 264 C 510 210 543 102 543 63 C 543 45 531 36 518 36 C 508 36 498 42 492 56 Z' },
    timeSig4: { w: 616, h: 716, x0: 20, y0: -359,
      d: 'M 300 183 L 300 289 L 180 289 C 170 289 160 298 160 310 L 160 337 C 160 348 170 357 180 357 L 616 357 C 628 357 636 348 636 337 L 636 310 C 636 298 628 289 616 289 L 487 289 L 487 183 L 616 183 C 628 183 636 173 636 161 L 636 134 C 636 124 628 114 616 114 L 487 114 L 487 -115 C 487 -124 482 -131 477 -134 L 459 -143 C 456 -144 455 -144 452 -144 C 451 -144 451 -144 449 -144 C 445 -144 439 -143 436 -140 L 305 -20 C 301 -16 300 -10 300 -4 L 300 114 L 132 114 C 132 114 294 -59 464 -287 C 469 -294 471 -301 471 -307 C 471 -314 468 -320 467 -321 L 435 -353 C 431 -356 426 -359 420 -359 C 412 -359 217 -359 206 -359 C 196 -359 189 -350 187 -341 C 187 -341 180 -235 143 -118 C 105 -1 62 71 24 124 C 24 124 20 131 20 140 C 20 143 20 145 22 148 C 26 158 36 174 36 174 C 36 174 39 183 52 183 Z' },
    timeSig6: { w: 535, h: 704, x0: 22, y0: -353,
      d: 'M 356 -69 C 268 -69 236 -43 216 -22 C 212 -52 209 -75 209 -98 C 209 -121 212 -141 216 -167 C 225 -220 261 -287 338 -287 C 374 -287 396 -275 410 -259 C 380 -246 356 -207 356 -174 C 356 -122 396 -82 448 -82 C 500 -82 541 -122 541 -174 L 541 -177 C 541 -177 541 -177 541 -179 C 541 -192 539 -213 533 -225 C 514 -276 454 -353 310 -353 C 180 -353 86 -229 58 -163 C 43 -128 22 -58 22 23 C 22 111 46 210 131 285 C 215 348 268 351 318 351 C 369 351 557 292 557 125 C 557 -16 446 -69 356 -69 Z M 302 291 C 255 291 216 226 216 145 C 216 65 255 -1 302 -1 C 350 -1 390 65 390 145 C 390 226 350 291 302 291 Z' },
    timeSig3: { w: 502, h: 702, x0: 22, y0: -351,
      d: 'M 392 -23 C 507 -68 514 -143 514 -168 C 514 -171 514 -174 514 -176 C 514 -189 510 -351 262 -351 C 14 -351 22 -176 22 -176 L 23 -176 L 22 -173 C 22 -121 63 -81 115 -81 C 167 -81 207 -121 207 -173 C 207 -215 176 -255 135 -264 C 137 -265 138 -266 140 -268 C 160 -282 187 -289 215 -289 C 275 -289 340 -253 340 -176 C 340 -85 272 -72 255 -69 C 238 -66 157 -60 140 -60 C 122 -60 121 -40 121 -40 L 121 -12 C 121 -12 124 4 140 6 C 164 7 197 7 243 14 C 307 23 340 66 340 167 C 340 264 275 289 215 289 C 174 289 137 278 121 266 C 168 264 207 222 207 174 C 207 122 167 81 115 81 C 63 81 22 122 22 174 C 22 174 22 177 22 180 C 22 199 26 251 78 298 C 134 350 204 351 236 351 C 374 351 524 304 524 147 C 524 42 452 -3 389 -23 Z' },
  };

  const FONT_UNITS = 360;           // outline units in one staff space

  /* One staff space in px, for a given note-box height. Constant for the
     whole score - engraving varies the spacing, never the note size. */
  const SS_OF_BOX  = 0.285;
  const NOTE_Y_SS  = 0.70;          // notehead centre, measured up from the floor
  const STEM_SS    = 2.62;          // stem length, in staff spaces
  const BEAM_SS    = 0.72;          // beam thickness
  const BEAMGAP_SS = 0.22;          // gap between beams
  const STEMW_SS   = 0.163;         // stem thickness

  /* Horizontal room a note needs before the next one, in staff spaces.
     A flagged note needs extra room for the flag to curl into. */
  const ROOM_PLAIN   = 1.45;
  const ROOM_FLAGGED = 3.05;

  /* Where each rest glyph's bounding box sits, in staff spaces above the
     note line - rests have no stem, so they need placing explicitly. */
  const REST_CENTRE = {
    restWhole: -1.30, restHalf: -0.90, restQuarter: -1.00,
    rest8th: -0.90, rest16th: -1.00
  };

  function staffSpaceFor(boxH) { return (boxH || 84) * SS_OF_BOX; }

  /* ---- duration model ----
     Durations are counted in the app's ticks, 24 to a quarter note, and
     written durations are what actually gets printed: inside a tuplet a
     note is written as the value it stands in for, so a triplet eighth -
     eight ticks long - is drawn as an eighth and bracketed. */
  const NOTE_VALUES = [
    { ticks: 96, head: 'whole', stem: false, beams: 0, dots: 0, name: 'whole' },
    { ticks: 72, head: 'half',  stem: true,  beams: 0, dots: 1, name: 'dotted half' },
    { ticks: 48, head: 'half',  stem: true,  beams: 0, dots: 0, name: 'half' },
    { ticks: 36, head: 'black', stem: true,  beams: 0, dots: 1, name: 'dotted quarter' },
    { ticks: 24, head: 'black', stem: true,  beams: 0, dots: 0, name: 'quarter' },
    { ticks: 18, head: 'black', stem: true,  beams: 1, dots: 1, name: 'dotted eighth' },
    { ticks: 12, head: 'black', stem: true,  beams: 1, dots: 0, name: 'eighth' },
    { ticks:  9, head: 'black', stem: true,  beams: 2, dots: 1, name: 'dotted sixteenth' },
    { ticks:  6, head: 'black', stem: true,  beams: 2, dots: 0, name: 'sixteenth' }
  ];
  const REST_VALUES = [
    { ticks: 96, glyph: 'restWhole',   dots: 0, name: 'whole rest' },
    { ticks: 72, glyph: 'restHalf',    dots: 1, name: 'dotted half rest' },
    { ticks: 48, glyph: 'restHalf',    dots: 0, name: 'half rest' },
    { ticks: 36, glyph: 'restQuarter', dots: 1, name: 'dotted quarter rest' },
    { ticks: 24, glyph: 'restQuarter', dots: 0, name: 'quarter rest' },
    { ticks: 18, glyph: 'rest8th',     dots: 1, name: 'dotted eighth rest' },
    { ticks: 12, glyph: 'rest8th',     dots: 0, name: 'eighth rest' },
    { ticks:  9, glyph: 'rest16th',    dots: 1, name: 'dotted sixteenth rest' },
    { ticks:  6, glyph: 'rest16th',    dots: 0, name: 'sixteenth rest' }
  ];

  function splitDuration(ticks, table) {
    const out = [];
    let left = ticks;
    while (left > 0.0001) {
      const v = table.find(x => x.ticks <= left + 0.0001);
      if (!v) break;
      out.push(v);
      left -= v.ticks;
    }
    return out;
  }

  /* A slot map describes everything the engraver needs about one beat, or
     one run of beats read together:

       roles      note / hold / rest, one per circle
       slotTicks  how long each circle lasts
       slotBeat   which beat each circle belongs to, so beams break on the
                  beat rather than running through it
       tuplets    circle ranges that are tuplets, with the ratio between
                  what is played and what is written

     Because the ticks are carried per slot rather than assumed, one run
     can mix divisions freely - a half note, then a beat of sixteenths. */

  /* Where each circle starts, and the whole span's length. */
  function slotStarts(slotTicks) {
    const starts = [];
    let t = 0;
    for (let i = 0; i < slotTicks.length; i++) { starts.push(t); t += slotTicks[i]; }
    return { starts: starts, total: t };
  }

  /* A stretch marked as a tuplet only really is one when more than one note
     falls inside it. Three circles holding a single sustained note simply
     last four beats, and that is a whole note - not a triplet of anything -
     so the ratio and the bracket both drop away. */
  function tupletIsSounding(map, tp, starts) {
    const from = starts[tp.from];
    const to = starts[tp.to] + map.slotTicks[tp.to];
    let onsets = 0;
    for (let i = tp.from; i <= tp.to; i++) if (map.roles[i] === 'note') onsets++;
    if (onsets >= 2) return true;
    if (onsets === 0) return false;                 // a rest across the whole span
    return map.roles[tp.from] !== 'note' ? true : false;
  }

  function activeTuplets(map, starts) {
    return (map.tuplets || []).filter(tp => tupletIsSounding(map, tp, starts));
  }

  /* Split the span into stretches that are written at a single ratio, so a
     note running out of a triplet and into plain beats is tied at the
     boundary instead of being written as something unplayable. */
  function writtenRegions(map, starts, total) {
    const regions = [];
    const tups = activeTuplets(map, starts).slice().sort((a, b) => a.from - b.from);
    let cursor = 0;
    for (const tp of tups) {
      const from = starts[tp.from];
      const to = starts[tp.to] + map.slotTicks[tp.to];
      if (from > cursor) regions.push({ from: cursor, to: from, ratio: 1, tuplet: null });
      regions.push({ from: from, to: to, ratio: tp.count / tp.inSpaceOf, tuplet: tp });
      cursor = to;
    }
    if (cursor < total) regions.push({ from: cursor, to: total, ratio: 1, tuplet: null });
    if (!regions.length) regions.push({ from: 0, to: total, ratio: 1, tuplet: null });
    return regions;
  }

  /* COMPOUND TIME SHOWS ITS BEATS. In 6/8, 9/8 and 12/8 a note held over
     a beat line is not written as whatever single value happens to add
     up — a half note in 6/8 reads as 3/4 — but is cut at the beat and
     tied, so the dotted-quarter pulse stays on the page. Whole beats
     taken from a beat line are the exception, and gather into the notes
     that mean exactly that: a dotted half for two, a dotted whole for
     four (three is a dotted half tied to a dotted quarter). Rests are cut
     the same way. A slot map asks for this with `compound: true`; simple
     time keeps its notes whole, since a quarter leaning over the beat is
     how a syncopation is written there. */
  const COMPOUND_BEAT = 36;
  const COMPOUND_BEATS = {
    note: [
      { ticks: 144, head: 'whole', stem: false, beams: 0, dots: 1, name: 'dotted whole' },
      { ticks: 72,  head: 'half',  stem: true,  beams: 0, dots: 1, name: 'dotted half' },
      { ticks: 36,  head: 'black', stem: true,  beams: 0, dots: 1, name: 'dotted quarter' }
    ],
    rest: [
      { ticks: 144, glyph: 'restWhole',   dots: 1, name: 'dotted whole rest' },
      { ticks: 72,  glyph: 'restHalf',    dots: 1, name: 'dotted half rest' },
      { ticks: 36,  glyph: 'restQuarter', dots: 1, name: 'dotted quarter rest' }
    ]
  };

  /* One note or rest of compound time, from tick `from` to `to` of a span
     that starts on a beat, as the values it is written with. */
  function compoundPieces(from, to, kind) {
    const B = COMPOUND_BEAT, EPS = 0.0001;
    const table = kind === 'note' ? NOTE_VALUES : REST_VALUES;
    const pieces = [];
    let at = from;
    while (to - at > EPS) {
      const beat = Math.round(at / B);
      const onLine = Math.abs(at - beat * B) < EPS;
      let end, values;
      if (onLine && to - at > B - EPS) {
        const beats = Math.floor((to - at) / B + EPS);
        end = at + beats * B;
        values = splitDuration(beats * B, COMPOUND_BEATS[kind]);
      } else {
        end = Math.min(to, (Math.floor(at / B + EPS) + 1) * B);
        values = splitDuration(end - at, table);
      }
      let t = at;
      for (const v of values) { pieces.push({ value: v, tick: t }); t += v.ticks; }
      at = end;
    }
    return pieces;
  }

  function planNotation(map) {
    const roles = map.roles;
    const n = roles.length;
    if (!n) return [];
    const { starts, total } = slotStarts(map.slotTicks);
    const regions = writtenRegions(map, starts, total);

    const nearestSlot = tick => {
      let best = 0, bestD = Infinity;
      for (let i = 0; i < n; i++) {
        const d = Math.abs(starts[i] - tick);
        if (d < bestD) { bestD = d; best = i; }
      }
      return best;
    };

    /* a note runs until the next note starts; silence runs until then too.
       A span that opens on a hold is the rest of a note tied in over the
       bar line (heldIntoBar), and is written as a note. */
    const events = [];
    let i = 0;
    while (i < n) {
      if (roles[i] === 'note' || (i === 0 && roles[i] === 'hold')) {
        let j = i + 1;
        while (j < n && roles[j] === 'hold') j++;
        events.push({ type: 'note', from: starts[i], to: j < n ? starts[j] : total });
        i = j;
      } else {
        let j = i + 1;
        while (j < n && roles[j] !== 'note') j++;
        events.push({ type: 'rest', from: starts[i], to: j < n ? starts[j] : total });
        i = j;
      }
    }

    const items = [];
    for (const ev of events) {
      const table = ev.type === 'note' ? NOTE_VALUES : REST_VALUES;
      const pieces = [];
      for (const rg of regions) {
        const from = Math.max(ev.from, rg.from);
        const to = Math.min(ev.to, rg.to);
        if (to - from < 0.0001) continue;
        if (map.compound && !rg.tuplet) {
          for (const p of compoundPieces(from, to, ev.type)) pieces.push(p);
          continue;
        }
        let at = from;
        for (const v of splitDuration((to - from) * rg.ratio, table)) {
          pieces.push({ value: v, tick: at });
          at += v.ticks / rg.ratio;
        }
      }
      pieces.forEach((p, k) => {
        const slot = nearestSlot(p.tick);
        items.push({
          kind: ev.type,
          value: p.value,
          slot: slot,
          tick: p.tick,
          tiedTo: ev.type === 'note' && k < pieces.length - 1,
          beat: map.slotBeat ? map.slotBeat[slot] : 0
        });
      });
    }

    /* beam runs of short notes that share a beat */
    let run = [];
    const closeRun = () => {
      if (run.length > 1) run.forEach(it => { it.beamed = true; });
      run = [];
    };
    for (const it of items) {
      if (it.kind === 'note' && it.value.beams > 0) {
        if (run.length && run[0].beat === it.beat) run.push(it);
        else { closeRun(); run = [it]; }
      } else closeRun();
    }
    closeRun();
    return items;
  }

  /* The narrowest slot width, in px, at which this span engraves cleanly. */
  function minSlotWidth(map, boxH) {
    const items = planNotation(map);
    let worst = ROOM_PLAIN;
    for (let i = 0; i < items.length; i++) {
      const it = items[i], next = items[i + 1];
      if (!next) continue;
      const gap = next.slot - it.slot;
      if (gap <= 0) continue;
      const flagged = it.kind === 'note' && it.value.beams > 0 && !it.beamed;
      worst = Math.max(worst, (flagged ? ROOM_FLAGGED : ROOM_PLAIN) / gap);
    }
    return Math.ceil(worst * staffSpaceFor(boxH));
  }

  const TUPLET_NUM_SCALE = 0.42;   // tuplet numeral size, against a notehead
  const TUPLET_GAP_SS   = 0.22;    // clearance between the number and the beam

  function tupletNumHalf(SS) {
    return (GLYPHS.timeSig3.h * (SS / FONT_UNITS) * TUPLET_NUM_SCALE) / 2;
  }

  /* The number is centred on the bracket line, which sits its own half-height
     plus a little clearance above the beam - so the room it needs above the
     stems is twice that half-height plus the gap. */
  function tupletNumTop(SS) {
    return 2 * tupletNumHalf(SS) + SS * TUPLET_GAP_SS + 1;
  }

  /* How much taller a note box has to be for a tuplet's number to sit above
     the notes without squashing them. Zero when nothing needs it. */
  function notationHeadroom(sizeH) {
    const SS = staffSpaceFor(sizeH);
    const stemTopAt = sizeH - SS * NOTE_Y_SS - STEM_SS * SS;
    return Math.max(0, Math.ceil(tupletNumTop(SS) - stemTopAt));
  }

  const nz = (n, p) => Number(Number(n).toFixed(p === undefined ? 2 : p));

  function glyphNode(name, x, y, k, cls, vScale) {
    const g = GLYPHS[name];
    if (!g) return '';
    const sy = vScale === undefined ? k : k * vScale;
    return '<path class="' + cls + '" transform="translate(' + nz(x) + ' ' + nz(y) + ') '
         + 'scale(' + nz(k, 5) + ' ' + nz(sy, 5) + ') '
         + 'translate(' + nz(-g.x0) + ' ' + nz(-g.y0) + ')" d="' + g.d + '"/>';
  }

  /**
   * Engrave one beat, or one linked run of beats, as a single SVG.
   *   roles         'note' | 'hold' | 'rest' for each circle in the run
   *   slotsPerBeat  2, 3 or 4
   *   slotCentres   x centre of each circle, in px, inside this svg
   *   width,height  the drawing box in px
   *   triplet       draw a bracket and a 3
   *   marks         an object to fill in with the first and last note drawn,
   *                 for a tie that crosses the bar line (drawBarTies)
   */
  function engraveRhythm(opts) {
    const boxH = opts.height || 84;
    const sizeH = opts.sizeHeight || boxH;   // note size, independent of headroom
    const cx = opts.slotCentres;
    const slotW = cx.length > 1 ? cx[1] - cx[0] : opts.width;
    const SS = staffSpaceFor(sizeH);
    const k = SS / FONT_UNITS;
    const noteY = boxH - SS * NOTE_Y_SS;
    const stemW = Math.max(1.8, SS * STEMW_SS);

    /* The notes keep their full length. It is the box that grows to hold a
       tuplet's number - see notationHeadroom - and because everything is
       measured up from the floor, the extra height lands above the notes
       exactly where the number goes. */
    let stemLen = STEM_SS * SS;
    if (noteY - stemLen < 2) stemLen = noteY - 2;
    const stemTop = noteY - stemLen;
    const beamT = BEAM_SS * SS;
    const beamGap = BEAMGAP_SS * SS;
    const dotGap = SS * 0.42;

    const parts = [];
    const items = planNotation(opts);
    const drawn = [];

    for (const it of items) {
      const x = cx[Math.min(Math.round(it.slot), cx.length - 1)];

      if (it.kind === 'rest') {
        const g = GLYPHS[it.value.glyph];
        const cyr = noteY + (REST_CENTRE[it.value.glyph] || -1) * SS;
        parts.push(glyphNode(it.value.glyph, x - (g.w * k) / 2, cyr - (g.h * k) / 2, k, 'rest'));
        for (let d = 0; d < it.value.dots; d++)
          parts.push(dotNode(x + (g.w * k) / 2 + dotGap + d * dotGap * 1.8, cyr, k));
        continue;
      }

      const v = it.value;
      const headName = v.head === 'whole' ? 'noteheadWhole'
                     : v.head === 'half'  ? 'noteheadHalf' : 'noteheadBlack';
      const w = GLYPHS[headName].w * k;
      const hx = x - w / 2;
      parts.push(glyphNode(headName, hx, noteY - (GLYPHS[headName].h * k) / 2, k, 'head'));
      it.x = x; it.headW = w;

      if (v.stem) {
        it.stemX = hx + w - stemW;
        parts.push('<rect class="stem" x="' + nz(it.stemX) + '" y="' + nz(stemTop)
                 + '" width="' + nz(stemW) + '" height="' + nz(stemLen) + '"/>');
      }
      if (v.beams > 0 && !it.beamed) {
        const fname = v.beams === 2 ? 'flag16thUp' : 'flag8thUp';
        const room = (noteY - SS * 0.35) - stemTop;
        const vs = Math.min(1, room / (GLYPHS[fname].h * k));
        parts.push(glyphNode(fname, it.stemX, stemTop, k, 'flag', vs));
      }
      for (let d = 0; d < v.dots; d++)
        parts.push(dotNode(x + w / 2 + dotGap + d * dotGap * 1.8, noteY - SS * 0.12, k));

      drawn.push(it);
    }

    /* ---- beams ---- */
    let grp = [];
    const drawBeams = () => {
      if (grp.length < 2) { grp = []; return; }
      parts.push(beamNode(grp[0].stemX, grp[grp.length - 1].stemX + stemW, stemTop, beamT));
      const need = grp.map(n => n.value.beams);
      /* six notes to a beat read in twos, so the second beam breaks between
         the pairs while the first beam runs the length of the group */
      const sub = it2 => (opts.slotSubGroup ? opts.slotSubGroup[it2.slot] : 0);
      const y2 = stemTop + beamT + beamGap;
      let i = 0;
      while (i < grp.length) {
        if (need[i] < 2) { i++; continue; }
        let j = i;
        while (j + 1 < grp.length && need[j + 1] >= 2 && sub(grp[j + 1]) === sub(grp[i])) j++;
        if (j > i) parts.push(beamNode(grp[i].stemX, grp[j].stemX + stemW, y2, beamT));
        else {
          const stub = Math.min(slotW * 0.45, SS * 1.1);
          const sx = i > 0 ? grp[i].stemX + stemW - stub : grp[i].stemX;
          parts.push(beamNode(sx, sx + stub, y2, beamT));
        }
        i = j + 1;
      }
      grp = [];
    };
    for (const it of drawn) {
      if (it.beamed) {
        if (grp.length && grp[0].beat === it.beat) grp.push(it);
        else { drawBeams(); grp = [it]; }
      } else drawBeams();
    }
    drawBeams();

    /* ---- ties ---- */
    for (let i = 0; i < drawn.length - 1; i++)
      if (drawn[i].tiedTo) parts.push(tieNode(drawn[i], drawn[i + 1], noteY + SS * 0.52, SS));
    if (opts.marks && drawn.length) {
      opts.marks.first = drawn[0];
      opts.marks.last = drawn[drawn.length - 1];
      opts.marks.tieY = noteY + SS * 0.52;
      opts.marks.SS = SS;
    }

    /* A number over every stretch that really is a tuplet - and a bracket
       only when the notes are not already gathered under a single beam,
       since the beam itself already shows how far the group reaches. */
    const bracketStarts = slotStarts(opts.slotTicks).starts;
    for (const tp of activeTuplets(opts, bracketStarts)) {
      const inside = drawn.filter(it => it.slot >= tp.from && it.slot <= tp.to);
      const restsInside = items.some(it => it.kind === 'rest' && it.slot >= tp.from && it.slot <= tp.to);
      const oneBeam = inside.length > 1 && !restsInside &&
        inside.every(it => it.beamed && it.beat === inside[0].beat);
      const x0 = cx[Math.min(tp.from, cx.length - 1)];
      const x1 = cx[Math.min(tp.to, cx.length - 1)];
      parts.push(tupletNode(x0, x1, stemTop - (tupletNumHalf(SS) + SS * TUPLET_GAP_SS), SS, k, tp.show, !oneBeam));
    }

    /* fill and stroke are set as attributes as well as in the stylesheet:
       the image export serialises this node on its own, without the page's
       CSS, and the notation has to survive that. */
    return '<svg class="rhythm-svg" xmlns="http://www.w3.org/2000/svg" '
         + 'viewBox="0 0 ' + nz(opts.width) + ' ' + nz(boxH) + '" '
         + 'width="' + nz(opts.width) + '" height="' + nz(boxH) + '" '
         + 'fill="#000" stroke="none" aria-hidden="true" focusable="false">'
         + parts.join('') + '</svg>';
  }

  function dotNode(x, y, k) {
    const g = GLYPHS.augmentationDot;
    return glyphNode('augmentationDot', x, y - (g.h * k) / 2, k, 'dot');
  }
  function beamNode(x0, x1, y, t) {
    return '<rect class="beam" x="' + nz(x0) + '" y="' + nz(y)
         + '" width="' + nz(x1 - x0) + '" height="' + nz(t) + '"/>';
  }
  /* thin at the tips, thicker in the middle, arching below the notes */
  function tieNode(a, b, y, SS) {
    const x0 = a.x + a.headW * 0.30, x1 = b.x - b.headW * 0.30;
    if (x1 - x0 < SS * 0.5) return '';
    const mid = (x0 + x1) / 2;
    const depth = Math.max(SS * 0.34, Math.min(SS * 0.62, (x1 - x0) * 0.13));
    const thick = SS * 0.16;
    return '<path class="tie" d="M ' + nz(x0) + ' ' + nz(y)
         + ' Q ' + nz(mid) + ' ' + nz(y + depth) + ' ' + nz(x1) + ' ' + nz(y)
         + ' Q ' + nz(mid) + ' ' + nz(y + depth - thick) + ' ' + nz(x0) + ' ' + nz(y) + ' Z"/>';
  }
  function tupletNode(x0, x1, bracketY, SS, k, show, withBracket) {
    const g = GLYPHS['timeSig' + (show || 3)] || GLYPHS.timeSig3;
    const s = k * TUPLET_NUM_SCALE, w = g.w * s;
    const y = Math.max((g.h * s) / 2 + 1, bracketY);
    const mid = (x0 + x1) / 2, lw = Math.max(1.3, SS * 0.085);
    const num = glyphNode('timeSig' + (show || 3), mid - w / 2, y - (g.h * s) / 2, s, 'tuplet');
    if (!withBracket) return num;
    return '<path class="bracket" fill="none" stroke="#000" stroke-width="' + nz(lw)
         + '" d="M ' + nz(x0) + ' ' + nz(y + SS * 0.32) + ' L ' + nz(x0) + ' ' + nz(y)
         + ' L ' + nz(mid - w * 0.95) + ' ' + nz(y)
         + ' M ' + nz(mid + w * 0.95) + ' ' + nz(y) + ' L ' + nz(x1) + ' ' + nz(y)
         + ' L ' + nz(x1) + ' ' + nz(y + SS * 0.32) + '"/>' + num;
  }

  function getLayoutConfig() {
    const activeState = getActiveState();
    const screenWidth = window.innerWidth;
    const num = activeState.timeSignatureNumerator;
    const den = activeState.timeSignatureDenominator;
  
    const beatsPerMeasure = (den === 8) ? num / 3 : num;
  
    let measuresPerLine = 1;
    if (den === 4) { // Simple Time
      switch(num) {
        case 4:
          if (screenWidth >= 1500) measuresPerLine = 4;
          else if (screenWidth > 750) measuresPerLine = 2;
          break;
        case 3:
          if (screenWidth >= 1400) measuresPerLine = 4;
          else if (screenWidth > 600) measuresPerLine = 2;
          break;
        case 2:
          if (screenWidth >= 1200) measuresPerLine = 6;
          else if (screenWidth > 900) measuresPerLine = 4;
          else if (screenWidth > 700) measuresPerLine = 3;
          else if (screenWidth > 500) measuresPerLine = 2;
          break;
        case 5: case 6:
          if (screenWidth >= 1400) measuresPerLine = 2;
          break;
      }
    } else { // Compound Time
      if (num === 6) {
        if (screenWidth >= 1400) measuresPerLine = 4;
        else if (screenWidth > 600) measuresPerLine = 2;
      } else if (num === 9) {
        if (screenWidth >= 1300) measuresPerLine = 2;
      }
    }
    
    const autoMeasuresPerLine = measuresPerLine;
    if (view.measuresPerLine !== 'auto') {
      measuresPerLine = Math.max(1, parseInt(view.measuresPerLine, 10) || 1);
    }

    return {
      beatsPerMeasure,
      measuresPerLine,
      autoMeasuresPerLine
    };
  }

  // --- UI ELEMENT SETUP ---

  // --- UI ELEMENT SETUP & SONG STORAGE SYSTEM ---
  const STORAGE_KEY = 'rhythm_poetry_song_library_v3';
  const LEGACY_STORAGE_KEY = 'rhythm_poetry_song_library_v2';
  const ACTIVE_SONG_ID_KEY = 'rhythm_poetry_active_song_ids_v3';

  // Each side remembers its own song, so switching sides never reinterprets
  // (or overwrites) the piece you were working on.
  const currentSongIds = { rhythm: null, poetry: null };
  const currentSongTitles = { rhythm: '', poetry: '' };

  function getCurrentSongId() { return currentSongIds[currentMode]; }
  function setCurrentSongId(v) { currentSongIds[currentMode] = v; }
  function getCurrentSongTitle() { return currentSongTitles[currentMode]; }
  function setCurrentSongTitle(v) { currentSongTitles[currentMode] = v; }

  /* What the plain app opens next time. A lesson keeps its own place, for
     its tab (rememberOpenLesson). It used to be written here as well, so the
     plain app opened on the lesson's exercise afterwards, under the same name
     as the teacher's real piece (2026-12-27, bug scan 43). */
  function persistActiveIds() {
    if (previewing || lessonMeta) return;
    try { localStorage.setItem(ACTIVE_SONG_ID_KEY, JSON.stringify(currentSongIds)); } catch (e) {}
  }

  const stage = document.getElementById('stage');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  // `ms`: longer for a message that must not be missed
  let toastIsWaiting = null;     // the piece whose waiting words the toast on screen is about (sayWaiting)
  function toast(message, ms) {
    if (!toastEl) return;
    toastIsWaiting = null;
    toastEl.style.bottom = '';
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, ms || 2200);
  }
  function hideToast() {
    clearTimeout(toastTimer);
    toastIsWaiting = null;
    toastEl.classList.remove('show');
  }

  /* Words of the poem that have no note yet (THE WORDS OF A POEM). Nothing
     on the page shows them, so it is said when a text or a time signature
     has more words than notes (2026-12-27, bug scan 49). Where a lesson
     offers no + for a bar, neither does the message. While it is on
     screen it stays true: every redraw looks again (waitingStillTrue). */
  function waitingMessage() {
    const n = wordsWaiting();
    if (!n) return '';
    if (n === 1) return '1 word is waiting.' + (barCanBeAdded() ? ' Add a bar with +.' : '');
    return n + ' words are waiting.' + (barCanBeAdded() ? ' Add bars with +.' : '');
  }
  function sayWaiting() {
    const message = waitingMessage();
    if (!message || !toastEl) return false;
    toast(message, 7000);
    toastIsWaiting = opened.poetry;
    // over Setup, where the time signatures are, not on it
    const popover = document.querySelector('.popover.show');
    if (popover) toastEl.style.bottom = (window.innerHeight - popover.getBoundingClientRect().top + 12) + 'px';
    return true;
  }
  function waitingStillTrue() {
    if (!toastIsWaiting) return;
    const message = currentMode === 'poetry' && toastIsWaiting === opened.poetry ? waitingMessage() : '';
    if (message) toastEl.textContent = message;
    else hideToast();
  }

  /* A message that must be read: it stays until it is closed (2026-12-27,
     bug scan 10; Ostinato Builder's way). The latest is the one shown, and
     the one before it is back when that goes; the short ones come and go
     above it. When it is no longer true it goes by itself
     (closeNotice(about)). `about`:
       a piece's id    its changes are not saved: until they are, or it has
                       been left. Gone to the other tab is not left. (What is
                       held in a sandbox stays, and so does its message.)
       'refused'       New, Save as… or Rename had no room: until one of
                       them, or Restore, has, or something else is on the
                       screen ("You are still in…")
       'lessons'       a lesson was not kept in Lessons you have made: until
                       one is
       'room'          something else did not fit: until something does
       'held'          work this tab only holds (sayHeld): until it is stored */
  const noticeEl = document.getElementById('notice');
  let notices = [];          // { text, about }, the latest last
  function notice(message, about) {
    notices = notices.filter(n => n.about !== about);
    notices.push({ text: message, about: about });
    showNotice();
  }
  // nothing given: the one on the screen, by its ×
  function closeNotice(about) {
    if (about === undefined) notices.pop();
    else notices = notices.filter(n => n.about !== about);
    showNotice();
  }
  function showNotice() {
    if (!noticeEl) return;
    const last = notices[notices.length - 1];
    noticeEl.hidden = !last;
    if (!last) { document.body.style.removeProperty('--notice-h'); return; }
    document.getElementById('notice-text').textContent = last.text;
    document.body.style.setProperty('--notice-h', (noticeEl.offsetHeight + 10) + 'px');
  }
  // something else is on the screen. (In a preview, what waits behind it is still unsaved.)
  function noticesLeftBehind() {
    notices = notices.filter(n => n.about !== 'refused' && (previewing || isSandboxId(n.about)
      || n.about === 'held' || n.about === 'lessons' || n.about === 'room'
      || SIDES.some(side => opened[side] && currentSongIds[side] === n.about)));
    showNotice();
  }
  {
    const close = document.getElementById('notice-close');
    if (close) close.addEventListener('click', () => closeNotice());
  }

  // What there was no room for. `then`: what that means for the person
  function noRoomTo(verb, name, then) {
    return 'There was no room to ' + verb + ' ' + name + ' — the browser storage is full. '
      + then + ' ' + MAKE_ROOM;
  }
  const MAKE_ROOM = 'To make room, delete something from your library.';

  /* ------------------------------------------------------------------
     Labels on a board

     `title` is a mouse tooltip and nothing else: it needs a cursor to
     rest on the control, so on a touch board every icon-only button here
     — the +/- pair, the link, the mute badge — is simply unexplained.
     Press and hold one and its label arrives in the toast instead.

     Coarse pointers only; a mouse already has the real tooltip. The
     click that follows the release is swallowed, so holding a button to
     read what it does never also does it. Registered in the capture
     phase, and early enough in the file to run ahead of the other
     document-level capture handlers for the same reason.
     ------------------------------------------------------------------ */
  (function labelsOnHold() {
    if (window.matchMedia('(pointer: fine)').matches) return;

    const HOLD_MS = 450;
    const SLOP = 10;          // a finger never holds perfectly still
    let timer = null, startX = 0, startY = 0, labelled = null;

    function cancel() {
      clearTimeout(timer);
      timer = null;
    }

    document.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse') return;
      const el = e.target.closest('[title], [aria-label]');
      if (!el) return;
      const text = el.getAttribute('title') || el.getAttribute('aria-label');
      if (!text) return;
      startX = e.clientX;
      startY = e.clientY;
      cancel();
      timer = setTimeout(() => {
        timer = null;
        labelled = el;
        toast(text);
      }, HOLD_MS);
    }, true);

    document.addEventListener('pointermove', e => {
      if (!timer) return;
      if (Math.abs(e.clientX - startX) > SLOP || Math.abs(e.clientY - startY) > SLOP) cancel();
    }, true);

    document.addEventListener('pointerup', cancel, true);
    document.addEventListener('pointercancel', cancel, true);

    document.addEventListener('click', e => {
      if (labelled && (e.target === labelled || labelled.contains(e.target))) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }
      labelled = null;
    }, true);
  })();

  // --- sheets (modal dialogs) ---
  function openSheet(id) {
    if (isPlaying || isPaused) stopPlayback();
    closeAllPopovers();
    const el = document.getElementById(id);
    if (el) el.classList.add('show');
  }
  function closeSheet(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('show');
  }
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeSheet(btn.getAttribute('data-close')));
  });
  /* Press and release both have to land on the backdrop itself, so a drag
     that starts inside the sheet and ends outside it doesn't dismiss the
     sheet. Pointer events rather than mouse events: a touch only gets
     mousedown/mouseup as compatibility events, and the browser withholds
     those whenever it decides the gesture was a scroll — which on a board
     is often enough that tapping the backdrop would stop closing sheets. */
  document.querySelectorAll('.sheet-backdrop').forEach(bd => {
    let downOnBackdrop = false;
    bd.addEventListener('pointerdown', e => { downOnBackdrop = (e.target === bd); });
    bd.addEventListener('pointerup', e => {
      if (e.target === bd && downOnBackdrop) bd.classList.remove('show');
      downOnBackdrop = false;
    });
    bd.addEventListener('pointercancel', () => { downOnBackdrop = false; });
  });

  // --- popovers: Setup · Sound/Look (Song Writer's silos, 2026-11-30; Options was the third until 2026-12-20) ---
  /* onOpen runs before the popover shows, so it is measured and placed with
     what it is about to hold (Sound/Look's tab, Setup's meters). Look's
     Detail sets up one time family at a time, and the one you are working
     in is almost always the one you want to see first. */
  const popoverPairs = [
    { btn: 'setup-btn',     pop: 'setup-popover',     onOpen: () => syncSetup() },
    { btn: 'soundlook-btn', pop: 'soundlook-popover', onOpen: () => {
        layoutFamily = isCompoundTime() ? 'compound' : 'simple';
        syncSoundLook();
      } }
  ];

  function closeAllPopovers() {
    popoverPairs.forEach(({ btn, pop }) => {
      const b = document.getElementById(btn), p = document.getElementById(pop);
      if (p) p.classList.remove('show');
      if (b) b.classList.remove('open');
    });
  }

  function positionPopover(btnEl, popEl) {
    if (window.innerWidth <= 720) return; // CSS pins it to the bottom on phones
    const r = btnEl.getBoundingClientRect();
    popEl.style.top = 'auto';
    popEl.style.bottom = (window.innerHeight - r.top + 10) + 'px';
    const width = popEl.offsetWidth || 290;
    let left = r.left + r.width / 2 - width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - width - 12));
    popEl.style.left = left + 'px';
    popEl.style.right = 'auto';
  }

  /* Opens one from code as its button would. A caller inside a click has
     to stop that click first, or the document's own listener (below)
     closes the popover again as the click arrives there. */
  function openPopover(btnId) {
    const pair = popoverPairs.find(x => x.btn === btnId);
    const b = pair && document.getElementById(pair.btn), p = pair && document.getElementById(pair.pop);
    if (!b || !p) return;
    closeAllPopovers();
    if (pair.onOpen) pair.onOpen();
    p.classList.add('show');
    b.classList.add('open');
    positionPopover(b, p);
  }

  popoverPairs.forEach(({ btn, pop }) => {
    const b = document.getElementById(btn), p = document.getElementById(pop);
    if (!b || !p) return;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (p.classList.contains('show')) closeAllPopovers();
      else openPopover(btn);
    });
    p.addEventListener('click', e => e.stopPropagation());
  });

  document.addEventListener('click', () => closeAllPopovers());

  /* (The hover gauges — a tempo and a size slider shown above the BPM and
     View buttons under a mouse — went 2026-11-30, as in Song Writer: the
     tempo slider is in Setup, the size slider in Look.) */

  // Base Controls
  // (the toolbar's meter tile went 2026-11-30: Setup's meter buttons, below)
  const bpmButton = document.getElementById('bpm-button');
  const bpmValueSpan = document.getElementById('bpm-value');
  const bpmUnitSpan = document.querySelector('.bpm-unit');
  const rhythmSystemsDropdown = document.getElementById('rhythm-systems-dropdown');
  const rhythmModeBtn = document.getElementById('rhythm-mode-btn');
  const poetryModeBtn = document.getElementById('poetry-mode-btn');

  function updateTimeSignatureDisplay() { syncSetup(); }

  /* ==================================================================
     SETUP (2026-11-30, Song Writer's): one popover for what the piece is
     set up in — its time signature, its tempo, and whether Play starts
     with a count-in. The button reads back the meter, stacked in the
     engraved numerals, and the tempo: 4/4 | 82 (the toolbar's tile and
     BPM chip until then). Each side keeps its own, so it reads the side
     on screen.

     The meter and the tempo are the two controls a lesson never simply
     removes — you have to be able to read them to play the thing. When
     there is nothing left to choose they stop being buttons and say so.
     ================================================================== */
  function meterFixedReason() {
    if (policy) return 'the time signature stays as written in this lesson';
    if (layoutLocked) return 'this piece comes with its own settings';
    return 'the only time signature Look → Detail allows';
  }

  function syncSetup() {
    const st = getActiveState();
    if (!st) return;
    const num = st.timeSignatureNumerator, den = st.timeSignatureDenominator;
    const meterFixed = meterIsFixed();
    const locked = tempoLocked();

    // the button: 4/4 | 82
    const tsTop = document.getElementById('setup-ts-top');
    const tsBottom = document.getElementById('setup-ts-bottom');
    const setupBpm = document.getElementById('setup-bpm');
    const setupBtn = document.getElementById('setup-btn');
    if (tsTop) tsTop.textContent = num;
    if (tsBottom) tsBottom.textContent = den;
    if (setupBpm) setupBpm.textContent = st.BPM;
    if (setupBtn) {
      setupBtn.title = 'Setup — ' + num + '/' + den + ' · ' + st.BPM + ' BPM — the time signature, tempo and count-in';
      setupBtn.setAttribute('aria-label', 'Setup — ' + num + '/' + den + ', ' + st.BPM + ' BPM');
    }

    /* the meters Look → Detail allows, low to high, the compound ones
       after: 2/4 3/4 4/4 5/4 6/4  6/8 9/8 12/8 */
    const seg = document.getElementById('meter-seg');
    if (seg) {
      const offered = [];
      [4, 8].forEach(d => meterCycle(d).slice().sort((x, y) => x - y).forEach(n => offered.push([n, d])));
      const want = offered.map(m => m.join('/')).join(' ');
      if (seg.dataset.offered !== want) {
        seg.dataset.offered = want;
        seg.innerHTML = '';
        offered.forEach(([n, d]) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'seg-btn meter-btn' + (d === 8 ? ' compound' : '');
          b.dataset.num = n;
          b.dataset.den = d;
          b.setAttribute('role', 'radio');
          b.setAttribute('aria-label', n + '/' + d);
          b.title = d === 8 ? n + '/8 — ' + (n / 3) + ' beats of three eighths' : n + '/4 — ' + n + ' quarter-note beats';
          b.innerHTML = '<span>' + n + '</span><span>' + d + '</span>';
          seg.appendChild(b);
        });
      }
      seg.querySelectorAll('.meter-btn').forEach(b => {
        const on = Number(b.dataset.num) === num && Number(b.dataset.den) === den;
        b.classList.toggle('active', on);
        b.setAttribute('aria-checked', String(on));
      });
      showHide(seg, !meterFixed);
    }
    const meterFixedEl = document.getElementById('meter-fixed');
    if (meterFixedEl) meterFixedEl.textContent = meterFixed ? num + '/' + den + ' — ' + meterFixedReason() : '';

    // the tempo: − typed + over a slider, inside the lesson's range
    const lo = Math.max(TEMPO_MIN, tempoMin()), hi = Math.min(TEMPO_MAX, tempoMax());
    const typing = bpmButton && bpmButton.querySelector('.bpm-input');
    if (bpmValueSpan && !typing) bpmValueSpan.textContent = st.BPM;
    if (bpmButton) {
      bpmButton.classList.toggle('fixed', locked);
      bpmButton.title = locked ? 'The tempo stays as written in this lesson' : 'Tap to type a tempo';
    }
    const down = document.getElementById('bpm-down');
    const up = document.getElementById('bpm-up');
    const slider = document.getElementById('bpm-slider');
    showHide(down, !locked);
    showHide(up, !locked);
    showHide(document.getElementById('tempo-slide'), !locked);
    if (down) down.disabled = st.BPM <= lo;
    if (up) up.disabled = st.BPM >= hi;
    if (slider) {
      slider.min = String(lo);
      slider.max = String(hi);
      slider.value = String(st.BPM);
      slider.style.setProperty('--fill', ((st.BPM - lo) / Math.max(1, hi - lo) * 100).toFixed(1) + '%');
    }
  }

  // Song Library & Modal Elements
  const newSongBtn = document.getElementById('newSongBtn');
  const newSongBtnLabel = document.getElementById('newSongBtnLabel');
  const saveAsBtn = document.getElementById('saveAsBtn');
  const shelfBtn = document.getElementById('shelfBtn');
  const songChip = document.getElementById('song-chip');
  const songChipKicker = document.getElementById('song-chip-kicker');
  const songChipLabel = document.getElementById('song-chip-label');
  const nowEditingNote = document.getElementById('now-editing-note');
  const nowEditingTitle = document.getElementById('now-editing-title');
  const nowEditingBadge = document.getElementById('now-editing-badge');
  const importExportBtn = document.getElementById('importExportBtn');
  const copyVisualBtn = document.getElementById('copy-visual-btn');
  const textEditorBtn = document.getElementById('textEditorBtn');

  const newSongModal = document.getElementById('newSongModal');
  const newSongTitleInput = document.getElementById('newSongTitleInput');
  const confirmNewSongBtn = document.getElementById('confirmNewSongBtn');
  let titlePromptIntent = 'new'; // 'new' | 'saveAs' | 'rename'
  let renameTarget = null;        // { id, side, title } while renaming

  const librarySongList = document.getElementById('librarySongList');

  const generateShareLinkBtn = document.getElementById('generateShareLinkBtn');
  const shareLinkContainer = document.getElementById('shareLinkContainer');
  const shareLinkInput = document.getElementById('shareLinkInput');
  const copyShareLinkBtn = document.getElementById('copyShareLinkBtn');
  const copyShareLinkBtnText = document.getElementById('copyShareLinkBtnText');
  const shareLinkFeedback = document.getElementById('shareLinkFeedback');

  const selectAllExportBtn = document.getElementById('selectAllExportBtn');
  const deselectAllExportBtn = document.getElementById('deselectAllExportBtn');
  const exportSongList = document.getElementById('exportSongList');
  const exportFilenameInput = document.getElementById('exportFilenameInput');
  const confirmExportBtn = document.getElementById('confirmExportBtn');

  const uploadJsonBtn = document.getElementById('uploadJsonBtn');
  const jsonFileInput = document.getElementById('jsonFileInput');
  const uploadStatusMsg = document.getElementById('uploadStatusMsg');
  const resetAllDataBtn = document.getElementById('resetAllDataBtn');
  const resetStatusMsg = document.getElementById('resetStatusMsg');

  // --- fit the notation to whatever screen it lands on ---
  const MIN_SCALE = 0.2;
  const MAX_SCALE = 4;

  // How large "fit width" is allowed to grow on its own. Without a ceiling a
  // two-measure exercise on a wide screen leaps to an alarming size the moment
  // you split a line. Past this the user has to ask, with the slider.
  const FIT_MAX = 1.8;

  function effectiveScale(naturalW, availableW, naturalH, availableH) {
    if (view.sizeMode === 'fixed') return view.zoomPct / 100;
    fitScale = Math.min(FIT_MAX, availableW / naturalW);
    /* 'page' is only ever set by the Music Stand: the whole poem fits its pane
       both ways, so it stays on screen beside the ostinato. */
    if (view.sizeMode === 'page' && naturalH > 0 && availableH > 0) {
      fitScale = Math.min(fitScale, availableH / naturalH);
    }
    return fitScale * (view.zoomPct / 100);
  }

  function stageMetrics() {
    const styles = getComputedStyle(stage);
    return {
      availW: stage.clientWidth
        - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight) - 4,
      availH: stage.clientHeight
        - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom) - 4
    };
  }

  function applyZoom(preservedScroll) {
    if (!container || !stage) return;

    const previousScale = appliedScale;
    // A caller mid-render passes the scroll position it captured before
    // touching the DOM — see the comment on this in render(). Anyone calling
    // applyZoom() on its own (zoom controls, resize) just reads it live.
    const previousScrollTop  = preservedScroll ? preservedScroll.top  : stage.scrollTop;
    const previousScrollLeft = preservedScroll ? preservedScroll.left : stage.scrollLeft;

    const naturalW = container.offsetWidth;
    const naturalH = container.offsetHeight;
    if (!naturalW || !naturalH) return;

    const { availW, availH } = stageMetrics();

    const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, effectiveScale(naturalW, availW, naturalH, availH)));
    appliedScale = scale;

    container.style.transform = scale === 1 ? 'none' : `scale(${scale})`;

    // A transform is painted, not laid out: the element keeps its natural
    // footprint, which leaves a phantom scrollbar when scaling down and
    // clipped content when scaling up. Correct the footprint with margins.
    // transform-origin is `top center`, so width spills evenly to both sides
    // and height spills downward only.
    const dx = (naturalW * (scale - 1)) / 2;
    const dy = naturalH * (scale - 1);
    container.style.marginLeft = dx + 'px';
    container.style.marginRight = dx + 'px';
    container.style.marginBottom = dy + 'px';

    // Keep the reader where they were. Editing a beat used to throw the page
    // back to the top (or the start), because rebuilding the staff collapses
    // the scroll extent before the new content is measured — see render().
    if (previousScale > 0) {
      if (previousScrollTop  > 0) stage.scrollTop  = previousScrollTop  * (scale / previousScale);
      if (previousScrollLeft > 0) stage.scrollLeft = previousScrollLeft * (scale / previousScale);
    }

    updateZoomReadout();
  }


  // --- SONG STORAGE & LIBRARY FUNCTIONS ---
  /* The chains on the bar lines, copied from one record to another — and
     left out altogether when there are none. A piece is compared whole to
     tell whether it has changed (rawSongKey, hasOwnChanges), so an empty
     entry here would make every piece ever saved look edited. */
  function keepBarTies(to, from) {
    const ties = from && from.barTies;
    if (!to || !ties || typeof ties !== 'object') return;
    const on = Object.keys(ties).filter(k => ties[k]);
    if (!on.length) return;
    to.barTies = {};
    on.forEach(k => { to.barTies[k] = true; });
  }

  // Strip a record down to the one side it belongs to.
  function normalizeSong(song) {
    const side = songSide(song);
    const out = {
      id: song.id,
      title: song.title || 'Untitled',
      side: side,
      isCustom: song.isCustom !== undefined ? song.isCustom : !DEFAULT_SONGS[song.id],
      createdAt: song.createdAt || Date.now()
    };

    if (side === 'rhythm') {
      const r = song.rhythmState || {};
      out.rhythmState = {
        beats: Array.isArray(r.beats) && r.beats.length
          ? JSON.parse(JSON.stringify(r.beats))
          : Array.from({ length: 4 }, () => [true, true]),
        beatSubdivisions: r.beatSubdivisions ? { ...r.beatSubdivisions } : {},
        tuplets: r.tuplets ? JSON.parse(JSON.stringify(r.tuplets)) : {},
        tupletCells: r.tupletCells ? JSON.parse(JSON.stringify(r.tupletCells)) : {},
        linkedBeats: r.linkedBeats ? { ...r.linkedBeats } : {},
        lineOverrides: r.lineOverrides ? { ...r.lineOverrides } : {},
        hasPickupMeasure: !!r.hasPickupMeasure,
        BPM: r.BPM || 82,
        timeSignatureNumerator: r.timeSignatureNumerator || 4,
        timeSignatureDenominator: r.timeSignatureDenominator || 4,
        currentRhythmSystem: r.currentRhythmSystem || 'Simplified Kodály'
      };
    } else {
      const p = song.poetryState || {};
      const words = (p.words && p.words.length) ? p.words.slice()
        : (Array.isArray(song.words) ? song.words.slice() : ['Start', 'Here']);
      out.poetryState = {
        words: words,
        rawLyrics: (p.rawLyrics && p.rawLyrics.length)
          ? p.rawLyrics.slice()
          : words.filter(w => w && w !== '-' && String(w).trim() !== ''),
        beatSubdivisions: p.beatSubdivisions ? { ...p.beatSubdivisions } : {},
        linkedBeats: p.linkedBeats ? { ...p.linkedBeats } : {},
        syncopation: p.syncopation ? p.syncopation.slice() : [],
        syncopationStates: p.syncopationStates ? { ...p.syncopationStates } : {},
        lineOverrides: p.lineOverrides ? { ...p.lineOverrides } : {},
        hasPickupMeasure: !!p.hasPickupMeasure,
        BPM: p.BPM || 82,
        timeSignatureNumerator: p.timeSignatureNumerator || 4,
        timeSignatureDenominator: p.timeSignatureDenominator || 4
      };
    }
    keepBarTies(out.rhythmState || out.poetryState, side === 'rhythm' ? song.rhythmState : song.poetryState);
    // updatedAt, received, receivedAt, derivedFrom — see lib/evm-library.js
    EVM.carry(song, out);
    // the Layout Settings it was saved with (A PIECE'S OWN LAYOUT)
    if (song.layout && typeof song.layout === 'object') out.layout = JSON.parse(JSON.stringify(song.layout));
    return out;
  }

  /* ------------------------------------------------------------------
     WHAT A SONG IS, FOR MATCHING (lib/evm-library.js)

     songKey() is the song's content with its name, id and dates left out:
     two records with the same key are the same piece. It is how a link
     made before ids travelled finds the copy already here instead of
     filing another, and how a save tells whether anything changed.
     Null means blank — a blank song is never filed from a link or file.
     ------------------------------------------------------------------ */
  function songKey(song) {
    if (!song || typeof song !== 'object') return null;
    const n = normalizeSong(Object.assign({}, song, { id: song.id || 'x' }));
    return isBlankSong(n) ? null : rawSongKey(n);
  }

  // The same, blank or not — what a save compares.
  function rawSongKey(song) {
    const n = normalizeSong(Object.assign({}, song, { id: song.id || 'x' }));
    const st = n.side === 'rhythm' ? Object.assign({}, n.rhythmState) : Object.assign({}, n.poetryState);
    // The syllable system is how the reader likes to say it, not the rhythm.
    delete st.currentRhythmSystem;
    /* Poems are padded out to whole bars when they are drawn, and the
       padding was written back by older saves: trailing rests are not
       content. */
    if (Array.isArray(st.words)) {
      const w = st.words.slice();
      while (w.length && (w[w.length - 1] === '-' || w[w.length - 1] === '')) w.pop();
      st.words = w;
    }
    return n.side + ':' + EVM.stableStringify(st);
  }

  /* Blank: a poem with no words but the ones New starts with, or a rhythm
     with no note in it. */
  function isBlankSong(n) {
    if (n.side === 'rhythm') {
      const beats = (n.rhythmState && n.rhythmState.beats) || [];
      return !beats.some(b => Array.isArray(b) ? b.some(Boolean) : !!b);
    }
    const p = n.poetryState || {};
    const words = (p.rawLyrics && p.rawLyrics.length ? p.rawLyrics : (p.words || []))
      .filter(w => w && w !== '-' && String(w).trim() !== '');
    if (!words.length) return true;
    return isStarter(words);
  }
  const STARTERS = ['start here', 'press the words to edit.'];
  function isStarter(words) { return STARTERS.indexOf(words.join(' ').toLowerCase()) !== -1; }

  /* Links made before ids travelled all say id 'shared' — a placeholder,
     not an id, so they are matched by content like any other old link. */
  const fileOpts = received => ({
    key: songKey,
    /* nor may anything arriving take a lesson's id, or it could overwrite
       a student's lesson work */
    reserved: id => isSandboxId(id) || id === 'shared' || String(id).indexOf('lesson_') === 0,
    newId: () => EVM.newId('song'),
    received: received
  });

  function isReceived(id) {
    const song = id ? getStoredLibrary()[id] : null;
    return !!(song && song.received);
  }

  function defaultLibrary() {
    const lib = {};
    Object.keys(DEFAULT_SONGS).forEach(id => {
      lib[id] = normalizeSong(JSON.parse(JSON.stringify(DEFAULT_SONGS[id])));
    });
    return lib;
  }

  /* ------------------------------------------------------------------
     WHEN THE BROWSER CANNOT KEEP IT (2026-12-27, as in Ostinato Builder,
     its bug 15)

     Whatever is opened goes through the library on its way to the screen,
     so a browser with no room left could not open a lesson at all: its
     exercises were dropped, and another song appeared under the lesson's
     name. Now what could not be stored is held here instead, and
     getStoredLibrary() reads it as though it had been.

     Only what a link brings (a lesson's exercises, a shared song) and the
     sandboxes are held on a FULL browser. Work of the person's own that
     could not be saved must not turn up in the Library as if it had been.
     A browser that stores nothing at all (BLOCKED) has everything held:
     there is nowhere else for it to be.

     The held work is written to this tab's sessionStorage too, which has
     room of its own, so a reload keeps it. Closing the tab loses it, and
     the app says so (notKeptWords), and the browser asks before the page
     goes if any of it is something the person did (`mine`). The first save
     that fits writes it all to the library, and lets it go.

     Ostinato Builder 2.0 carries the same block; keep the two in step.
     ------------------------------------------------------------------ */
  const HELD_KEY = 'rhythm_poetry_held_v1';

  const STORAGE_BLOCKED = (() => {
    try {
      localStorage.setItem('rhythm_poetry_probe', '1');
      localStorage.removeItem('rhythm_poetry_probe');
      return false;
    } catch (e) {
      // refused with nothing in it is a browser that stores nothing; with something in it, a full one
      try { return localStorage.length === 0; } catch (e2) { return true; }
    }
  })();

  let held = null;          // { lib: { id: record, or null once deleted }, sources: { id: record }, mine: { id: true } }
  let heldSafe = true;      // a reload of this tab would find it again
  let saidNotKept = false;

  function heldWork() {
    if (held) return held;
    held = { lib: {}, sources: {}, mine: {} };
    if (EMBEDDED) return held;      // a guest writes to memory as it is, and shares the tab's sessionStorage
    try {
      const was = JSON.parse(sessionStorage.getItem(HELD_KEY) || 'null');
      if (was && was.lib && was.sources) held = { lib: was.lib, sources: was.sources, mine: was.mine || {} };
    } catch (e) {}
    return held;
  }
  const isHeld = id => !!heldWork().lib[id];
  function heldIsMine(id) {
    if (heldWork().mine[id]) return;
    heldWork().mine[id] = true;
    keepHeldWork();
  }

  function keepHeldWork() {
    const h = heldWork();
    const none = !Object.keys(h.lib).length && !Object.keys(h.sources).length;
    heldSafe = none;
    if (EMBEDDED) return;
    try {
      if (none) sessionStorage.removeItem(HELD_KEY);
      else sessionStorage.setItem(HELD_KEY, JSON.stringify(h));
      heldSafe = true;
    } catch (e) {}
  }

  /* → the library as it can still be stored: the same, with what is held as
     it was (or not there). `whole`: nothing new is held (saveStoredLibrary). */
  function holdWork(lib, whole) {
    const h = heldWork();
    let there = {};
    try { there = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (e) {}
    Object.keys(lib).forEach(id => {
      const rec = lib[id];
      if (!rec || !(STORAGE_BLOCKED || (!whole && (isSandboxId(id) || id.indexOf('lesson_') === 0 || rec.received)))) return;
      const text = JSON.stringify(rec);
      if (text !== JSON.stringify(there[id])) h.lib[id] = JSON.parse(text);
    });
    Object.keys(h.lib).forEach(id => { if (!lib[id]) { delete h.lib[id]; delete h.mine[id]; } });
    // with nothing stored the examples come back at every read, so a deleted one has to be remembered
    if (STORAGE_BLOCKED) Object.keys(DEFAULT_SONGS).forEach(id => { if (!lib[id]) h.lib[id] = null; });
    keepHeldWork();
    const rest = Object.assign({}, lib);
    Object.keys(h.lib).forEach(id => { if (there[id]) rest[id] = there[id]; else delete rest[id]; });
    return rest;
  }

  function notKeptWords() {
    return STORAGE_BLOCKED
      ? 'This browser does not let the app save, so your work will be gone when you close this page.'
      : 'This browser is full, so your work will be gone when you close this page.';
  }

  /* PREVIEW AS A STUDENT works in a library of its own, copies of what the
     link would carry (2026-12-27, bug scan 9). While it is on, every read
     and every save in the app is of these, and none of it is stored. */
  let previewLibrary = null;
  let previewSources = null;      // …and as the link would bring them, for Start again

  function getStoredLibrary() {
    return previewLibrary ? JSON.parse(JSON.stringify(previewLibrary)) : readLibrary();
  }

  function readLibrary() {
    let library = null;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) library = JSON.parse(stored);
    } catch (e) {
      if (!STORAGE_BLOCKED) console.error('Error loading library from localStorage:', e);
    }

    // First run on v3: carry songs over from the older two-sided format.
    // The v2 key is deliberately left in place so nothing is destroyed.
    if (!library || typeof library !== 'object' || Object.keys(library).length === 0) {
      let legacy = null;
      try {
        const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (raw) legacy = JSON.parse(raw);
      } catch (e) {}

      library = defaultLibrary();

      if (legacy && typeof legacy === 'object') {
        Object.keys(legacy).forEach(id => {
          const song = legacy[id];
          if (!song || typeof song !== 'object') return;
          const isDefault = DEFAULT_SONGS[id] !== undefined && !song.isCustom;
          if (isDefault) return;
          library[id] = normalizeSong({ ...song, id: id });
        });
      }
      writeLibrary(library);       // (the examples: if they do not fit, they are made again next time)
    }

    const kept = heldWork().lib;
    Object.keys(kept).forEach(id => { if (kept[id]) library[id] = JSON.parse(JSON.stringify(kept[id])); else delete library[id]; });
    return library;
  }

  function writeLibrary(library) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
      return true;
    } catch (e) {
      if (!STORAGE_BLOCKED) console.error('Error saving library to localStorage:', e);
      return false;
    }
  }

  /* → true when what was being saved is stored; what could not be is held for
     this tab (above), or not at all. It says so itself, unless `quiet`: then
     whoever asked says what was not saved. `whole`: all of it or none,
     nothing new is held (New, Save as…, Restore). */
  function saveStoredLibrary(library, opts) {
    if (previewLibrary) { previewLibrary = JSON.parse(JSON.stringify(library)); return true; }
    return writeOrHold(library, opts || {});
  }

  function writeOrHold(library, o) {
    let kept = writeLibrary(library);
    if (kept) {
      closeNotice('room');
      const h = heldWork(), was = Object.keys(h.lib);
      if (was.length) {
        h.lib = {};
        h.mine = {};
        keepHeldWork();
        saidNotKept = false;
        closeNotice('held');
        was.forEach(id => closeNotice(id));
        // …and what is open is stored from here, not by another tab (ANOTHER TAB)
        SIDES.forEach(side => { if (was.indexOf(currentSongIds[side]) !== -1) noteBase(side, library[currentSongIds[side]]); });
      }
    } else {
      const before = JSON.stringify(heldWork().lib);
      const rest = holdWork(library, o.whole);
      /* The person's own work must not go unsaved because a lesson held
         beside it does not fit: it is stored without the lesson. */
      const restKept = !STORAGE_BLOCKED && writeLibrary(rest);
      kept = restKept && JSON.stringify(heldWork().lib) === before;
      if (!kept && !o.quiet) {
        /* In a lesson the strip above the staff says so for as long as it is
           true (updateNotKept), so one message is enough. A browser that
           stores nothing is told of once, too. */
        const lesson = lessonMeta || o.lesson;
        if (STORAGE_BLOCKED) sayHeld(false, lesson);
        else if (!lesson) notice('There was no room to save — the browser storage is full. ' + MAKE_ROOM, 'room');
        else if (!saidNotKept) { saidNotKept = true; toast('There was no room to save — the browser storage is full'); }
      }
    }
    updateNotKept();
    return kept;
  }

  /* Held, not stored: said once, and again when somebody asks for a save. In
     a lesson the strip above the staff goes on saying it (updateNotKept).
     `sandbox`: its id, when it is a full browser's sandbox. */
  function sayHeld(asked, lesson, sandbox) {
    if (saidNotKept && !asked) return;
    saidNotKept = true;
    if (lesson || lessonMeta) toast(notKeptWords(), 7000);
    else if (sandbox && !STORAGE_BLOCKED) notice(noRoomTo('save', 'your sandbox', 'What is in it will be gone when you close this page.'), sandbox);
    else notice(notKeptWords(), 'held');
  }

  // a lesson's work held rather than stored: said in its strip, for as long as it is so
  function updateNotKept() {
    const el = document.getElementById('task-strip-warn');
    if (!el) return;
    el.hidden = !(lessonMeta && !previewing && lessonMeta.songIds.some(id => heldWork().lib[id]));
    if (!el.hidden) el.textContent = notKeptWords();
  }

  function getSortedSongIds(library) {
    if (!library) return [];
    const allIds = Object.keys(library);
    const userIds = [];
    const defaultIds = [];

    allIds.forEach(id => {
      if (isSandboxId(id)) return;     // scratch work, never a library song
      const song = library[id];
      const isDefault = DEFAULT_SONGS[id] !== undefined && !song.isCustom;
      if (isDefault) {
        defaultIds.push(id);
      } else {
        userIds.push(id);
      }
    });

    // Sort user-created songs newest first
    userIds.sort((a, b) => {
      // a shared song is new here when it arrived, not when it was written
      const timeA = (library[a] && (library[a].receivedAt || library[a].createdAt)) || 0;
      const timeB = (library[b] && (library[b].receivedAt || library[b].createdAt)) || 0;
      return timeB - timeA;
    });

    // Keep default songs in standard defined order
    const defaultOrder = Object.keys(DEFAULT_SONGS);
    defaultIds.sort((a, b) => {
      const idxA = defaultOrder.indexOf(a);
      const idxB = defaultOrder.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      return 0;
    });

    return [...userIds, ...defaultIds];
  }

  function getSongIdsBySide(library, side) {
    const ids = getSortedSongIds(library).filter(id => songSide(library[id]) === side);
    /* Inside a lesson the library *is* the lesson: the teacher's exercises,
       in the order they set them, and nothing else the student has made. */
    if (lessonMeta) return lessonMeta.songIds.filter(id => ids.indexOf(id) !== -1);
    return ids;
  }

  // Snapshot only the side we are actually on.
  function buildSongSnapshot(id, title, side) {
    const snapshot = { id: id, title: title || 'Untitled', side: side };

    if (side === 'rhythm') {
      snapshot.rhythmState = {
        beats: JSON.parse(JSON.stringify(rhythmState.beats)),
        beatSubdivisions: { ...rhythmState.beatSubdivisions },
        tuplets: JSON.parse(JSON.stringify(rhythmState.tuplets || {})),
        tupletCells: JSON.parse(JSON.stringify(rhythmState.tupletCells || {})),
        linkedBeats: { ...rhythmState.linkedBeats },
        lineOverrides: { ...rhythmState.lineOverrides },
        hasPickupMeasure: !!rhythmState.hasPickupMeasure,
        BPM: rhythmState.BPM,
        timeSignatureNumerator: rhythmState.timeSignatureNumerator,
        timeSignatureDenominator: rhythmState.timeSignatureDenominator,
        currentRhythmSystem: rhythmState.currentRhythmSystem || 'Simplified Kodály'
      };
    } else {
      snapshot.poetryState = {
        words: poetryState.words.slice(),
        rawLyrics: poetryState.rawLyrics ? poetryState.rawLyrics.slice() : [],
        beatSubdivisions: { ...poetryState.beatSubdivisions },
        linkedBeats: { ...poetryState.linkedBeats },
        syncopation: poetryState.syncopation ? poetryState.syncopation.slice() : [],
        syncopationStates: poetryState.syncopationStates ? { ...poetryState.syncopationStates } : {},
        lineOverrides: { ...poetryState.lineOverrides },
        hasPickupMeasure: !!poetryState.hasPickupMeasure,
        BPM: poetryState.BPM,
        timeSignatureNumerator: poetryState.timeSignatureNumerator,
        timeSignatureDenominator: poetryState.timeSignatureDenominator
      };
    }
    if (side === 'rhythm') keepBarTies(snapshot.rhythmState, rhythmState);
    else keepBarTies(snapshot.poetryState, poetryState);
    return snapshot;
  }

  /* ------------------------------------------------------------------
     AUTO-SAVE

     A library song is sometimes a thing you are building, and sometimes
     a thing you are taking apart to show a class what is inside it. The
     toggle beside the song chip says which: with it on, every edit is
     written to the library as it always was; with it off, nothing on
     screen reaches storage until you say so, and the library keeps the
     version you opened.

     It is off when a library song is opened, on for a song you have just
     made or just saved, and it does not appear at all where the question
     does not arise: the sandbox keeps itself, a lesson always keeps a
     student's work, and the Music Stand is not editing a library.

     WHEN IT SAVES (2026-12-27, bug scan 1; Ostinato Builder's way). A
     moment after the last change, from one place: every edit ends in
     render(), and render() asks for a save (scheduleAutosave). So do the
     two kinds of change that are not drawn: Detail (saveLayout) and the
     dots button (saveViewPrefs). And at once on every way out of the page
     (flushWork). Until then only leaving normally saved, and the
     Classroom's ◀ takes the whole frame away without that.

     Being asked is not being changed. render() also runs when the window
     changes size, and it draws a piece out to whole bars. So a save first
     looks whether the piece is still the one that was opened or last
     saved (hasOwnChanges); if it is, nothing is written.
     ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------
     WHAT IS OPEN ON EACH SIDE (2026-12-27, bug scan 2 and 3)

     The Rhythm and Poetry tabs are not a way of leaving a piece. Each side
     keeps the piece it has, as it is on screen, while the other is looked
     at. The music itself always did stay (rhythmState and poetryState are
     two objects); this is what belongs to it. It used to be read from the
     library again at every change of tab, which dropped changes nobody had
     saved and turned auto-save off.

     null: nothing has been opened on that side in this tab yet.
       autoSave        the toggle
       shared, book    it arrived from someone else (a link, a file from the
                       Librarian): it is never saved into, and the toggle
                       offers Save my copy. `book`: the Teacher Library book
                       it came in
       music, layout, show
                       as it was opened or last saved: its music, its Detail,
                       and whether it shows dots or EASY (which is saved
                       with it but is not a change on its own)
       ownLayout       it is stored with a Detail of its own
       apart           …which is for this piece only (A PIECE'S OWN LAYOUT)
       base, told, savedAt, before, overwritten
                       ANOTHER TAB, below
       failed          the last try to store it found no room
       settings        only while the other side is on screen: the settings
                       that were in use with it, to bring back
     ------------------------------------------------------------------ */
  const SIDES = ['rhythm', 'poetry'];
  const opened = { rhythm: null, poetry: null };
  const sharedHere = () => !!(opened[currentMode] && opened[currentMode].shared);
  const bookHere = () => (opened[currentMode] && opened[currentMode].book) || '';

  /* Key order is not promised anywhere, so a plain stringify would call
     two identical songs different. */
  function stableStringify(value) {
    if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']';
    if (value && typeof value === 'object') {
      return '{' + Object.keys(value).sort()
        .map(k => JSON.stringify(k) + ':' + stableStringify(value[k])).join(',') + '}';
    }
    return JSON.stringify(value === undefined ? null : value);
  }

  // the settings in use with a side's piece: on screen, or as they were when that side was last on it
  function settingsOf(side) {
    const o = opened[side];
    return side !== currentMode && o && o.settings ? o.settings.snap : layoutSnapshot();
  }
  // …as they are stored with it
  function settingsToKeep(side) {
    const o = opened[side];
    return o && o.apart ? Object.assign({}, settingsOf(side), { apart: true }) : settingsOf(side);
  }
  function musicNow(side) {
    const snap = buildSongSnapshot('', '', side);
    return stableStringify(side === 'rhythm' ? snap.rhythmState : snap.poetryState);
  }
  function markSaved(side) {
    side = side || currentMode;
    const o = opened[side];
    if (!o) return;
    const settings = settingsOf(side);
    o.music = musicNow(side);
    o.layout = stableStringify(settings.layout);
    o.show = stableStringify(settings.show);
  }
  const musicChanged = side => !!opened[side] && musicNow(side) !== opened[side].music;

  /* Something new here that the stored piece does not have. A changed
     Detail counts when it is the piece's: it was stored with one, or it is
     being saved. (A shared piece's never is, and in a lesson it is the
     lesson's.) */
  function hasOwnChanges(side) {
    side = side || currentMode;
    const o = opened[side];
    if (!o) return false;
    if (o.overwritten || musicChanged(side)) return true;
    return !lessonMeta && !o.shared && (o.ownLayout || o.autoSave || isSandboxId(currentSongIds[side]))
      && stableStringify(settingsOf(side).layout) !== o.layout;
  }

  /* Whether the toggle is anyone's business on this song. */
  function autoSaveOffered(side) {
    const id = currentSongIds[side || currentMode];
    return !EMBEDDED && !lessonMeta && !isSandboxId(id) && !!id;
  }
  function autoSaveOn(side) {
    const o = opened[side || currentMode];
    return !autoSaveOffered(side) || !!(o && o.autoSave && !o.shared);
  }

  function hasUnsavedChanges(side) {
    side = side || currentMode;
    if (!opened[side] || (autoSaveOn(side) && !opened[side].failed)) return false;
    return hasOwnChanges(side);
  }

  const AUTOSAVE_MS = 400;       // a change is stored this long after it is made
  let autosaveTimer = null;
  let behind = false;            // another tab is ahead of this one, and a word was being typed (catchUp)
  function scheduleAutosave() {
    if (EMBEDDED || !opened[currentMode]) return;
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(() => {
      saveCurrentSongToLibrary();
      if (behind) catchUp();
    }, AUTOSAVE_MS);
  }

  /* A word in its box is not in the poem until Enter, Space or a tap
     somewhere else puts it there. Leaving the page does not wait for that,
     so on the way out the poem is saved as if it had been. Only for `fn`:
     the page may not be going after all, and then the word is still being
     typed. */
  function withTypedWord(fn) {
    const box = currentMode === 'poetry' && editingIndex !== null ? container.querySelector('.word-input') : null;
    if (!box || box.value === poetryState.words[editingIndex]) return fn();
    const was = JSON.stringify(poetryState);
    try {
      typeWord(editingIndex, box.value);
      settleWords();
      return fn();
    } finally {
      refill(poetryState, was);
    }
  }
  function refill(state, json) {
    Object.keys(state).forEach(k => delete state[k]);
    Object.assign(state, JSON.parse(json));
  }

  // Every way out of the page: both sides, as they are.
  function flushWork() {
    if (EMBEDDED) return;
    withTypedWord(() => SIDES.forEach(side => saveCurrentSongToLibrary(undefined, side)));
  }

  /* ------------------------------------------------------------------
     AUTO-SAVE THROUGH A RELOAD (2026-12-27, bug scan 3; Song Writer's way)

     A piece of the person's own opens with auto-save off, and a reload
     opened the piece on screen again like any other: what was changed after
     it was not saved. So this tab alone (sessionStorage) remembers what it
     was saving on each side, and a RELOAD of it, or the browser waking a
     tab it had put to sleep, goes on saving. A copy of the tab, a second
     tab, another piece and one opened from the Library do not. `leaving`
     is written as the page goes: a tab copied while it is open copies the
     note without it.
     ------------------------------------------------------------------ */
  const TAB_SAVES_KEY = 'rhythm_poetry_tab_autosave_v1';
  // this page is a reload of the tab, or the tab woken up
  const tabReloaded = (() => {
    const nav = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    return !!document.wasDiscarded || !!(nav && nav.type === 'reload');
  })();
  /* What each side goes on saving when it is next opened by its tab (or by
     the page loading), rather than from the Library. */
  const goesOnSaving = (() => {
    let was = null;
    try { was = EMBEDDED ? null : JSON.parse(sessionStorage.getItem(TAB_SAVES_KEY) || 'null'); } catch (e) {}
    const goesOn = was && tabReloaded && (was.leaving || document.wasDiscarded);
    return { rhythm: (goesOn && was.rhythm) || null, poetry: (goesOn && was.poetry) || null };
  })();

  function noteTabSaves(leaving) {
    if (EMBEDDED) return;
    try {
      const note = { leaving: !!leaving };
      // (a preview is over after a reload: what was open before it opens again, saving if it was)
      const was = previewing ? JSON.parse(sessionStorage.getItem(TAB_SAVES_KEY) || 'null') || {} : null;
      SIDES.forEach(side => {
        const id = was ? was[side]
          : lessonMeta ? null
          : !opened[side] ? goesOnSaving[side]
          : autoSaveOffered(side) && autoSaveOn(side) ? currentSongIds[side] : null;
        if (id) note[side] = id;
      });
      if (note.rhythm || note.poetry) sessionStorage.setItem(TAB_SAVES_KEY, JSON.stringify(note));
      else sessionStorage.removeItem(TAB_SAVES_KEY);
    } catch (e) { /* storage blocked: auto-save is off after a reload, as before */ }
  }

  /* ------------------------------------------------------------------
     BEFORE A PIECE IS LEFT (2026-12-27, bug scan 2)

     Opening another piece, New, the sandbox and a link in the address bar
     ask first, when there are changes nobody is saving, in Song Writer's
     words. Closing and reloading get the browser's own question. Going to
     the other tab does not ask: that piece stays as it is.
     ------------------------------------------------------------------ */
  const NOUN = { rhythm: 'rhythm', poetry: 'poem' };
  let steppedAside = null;       // while a teacher previews: everything they had open (startPreview)

  function unsavedPieces(sides) {
    const s = steppedAside;
    return withTypedWord(() => (sides || SIDES)
      .filter(side => (s ? s.unsaved[side] : hasUnsavedChanges(side)))
      .map(side => ({ side: side, title: (s ? s.titles : currentSongTitles)[side], open: (s ? s.opened : opened)[side] })));
  }

  // `where`: what OK does, "opens the other rhythm". `sides`: the sides whose piece is being left
  function okToLeave(where, sides) {
    flushWork();                 // what is being saved is saved first; if there is no room, it is asked about
    const left = unsavedPieces(sides || [currentMode]);
    if (!left.length) return true;
    const one = left.length === 1 ? left[0] : null;
    const why = left.some(p => p.open.failed) ? 'This browser has no room left'
      : 'Auto-save is off' + (one && one.open.shared ? ' (it is a shared ' + NOUN[one.side] + ')' : '');
    return confirm('Leave ' + left.map(p => (p.title ? '“' + p.title + '”' : 'this ' + NOUN[p.side])).join(' and ')
      + ' without saving your changes?\n\n'
      + why + ', so the changes you have made since opening ' + (one ? 'it' : 'them') + ' are not saved. '
      + 'OK ' + where + ' and leaves them behind. Cancel stays here'
      + (why.indexOf('Auto-save') === 0 ? ' — then Save as… (or turn auto-save on) to keep them.' : '.'));
  }

  /* Opening a piece, from anywhere: asks when the piece it takes the place
     of has changes, and finds a piece that is open on the other side as it
     is there. → false when the person stays. */
  function goToPiece(id) {
    const rec = getStoredLibrary()[id];
    const side = isSandboxId(id) ? SIDES.find(s => SANDBOX_IDS[s] === id) : songSide(rec);
    if (!rec && !isSandboxId(id)) return false;
    if (side !== currentMode && opened[side] && currentSongIds[side] === id) { switchSide(side); return true; }
    if (!okToLeave(isSandboxId(id) ? 'opens the sandbox' : 'opens the other ' + NOUN[side], [side])) return false;
    if (isSandboxId(id)) ensureSandbox(side);
    return loadSongById(id);
  }

  /* ------------------------------------------------------------------
     ANOTHER TAB (2026-12-27, bug scan 4; Song Writer's way)

     The same piece can be open in two tabs: a student clicks the same
     lesson twice. Every save writes the piece on screen, and the tab left
     behind used to write its older copy over the newer one when it was
     closed: the other tab's work gone, a deleted piece back again.

     Now a tab remembers the stored copy of each piece it has open as it
     last read or wrote it (`base`). Before it writes, it looks. If the
     stored copy has changed since (another tab saved, renamed or deleted
     it, or a backup brought a newer one)
     • with nothing new here, nothing is written, and the tab catches up:
       it shows the newer copy (or, if the piece was deleted there, the
       sandbox), and says so;
     • with changes here too, both are kept: this tab's work is saved as a
       copy, “Title (copy)”, and the piece keeps the other version;
     • deleted there but changed here: written again, as there is nothing
       newer to keep.
     A tab hears of the other's saves at once (the `storage` event), and a
     hidden one when it is next looked at. A tab with changes of its own and
     auto-save off keeps them on the page, and says so once. Only the music
     and the Detail count. A date moving alone is nothing, and a new name is
     simply taken.
     A guest (EMBEDDED) and a preview save nothing, so none of this is theirs.

     AT THE SAME MOMENT (as in Ostinato Builder). The browser needs a few
     thousandths of a second to show one tab what another has stored. Two
     tabs that save within that time do not see each other, and the second
     one's library goes over the first one's. The first can tell. A change
     is stored AUTOSAVE_MS after it is made, so a save from the other tab
     that comes sooner than that after this tab's own (`savedAt`) holds
     nothing this tab stored:
     • the other's version of this piece is there now: this tab's work was
       written over by someone who had not seen it (`overwritten`), so it
       counts as new, and both are kept;
     • what was there before this tab saved is back (`before`): the other tab
       saved another piece, from a library without this change. It is stored
       again.
     ------------------------------------------------------------------ */
  const newerInFile = {};        // id → true: the newer copy came in a backup, not from another tab
  const rawOf = rec => (rec ? JSON.stringify(rec) : null);
  const contentOf = rec => rawSongKey(rec) + '|' + pieceLayoutKey(rec);
  function noteBase(side, rec) {
    const o = opened[side];
    if (!o) return;
    o.base = rawOf(rec);
    o.told = undefined;
    o.overwritten = false;
    delete newerInFile[currentSongIds[side]];
  }

  /* The library as the browser has it, without what this tab holds and
     without getStoredLibrary's first-run writing: null while there is none
     (another tab's Start over, between its two steps). */
  function peekLibrary() {
    let library = null;
    try { library = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) { return null; }
    return library && typeof library === 'object' && Object.keys(library).length ? library : null;
  }
  // a piece as the browser has it (`library`: from getStoredLibrary, which holds the same unless this tab holds it)
  function asStored(id, library) {
    if (!isHeld(id)) return library[id] || null;
    const there = peekLibrary();
    return (there && there[id]) || null;
  }

  function changedElsewhere(side, rec) {
    const o = opened[side];
    if (!o || o.base === undefined || EMBEDDED || previewing || STORAGE_BLOCKED) return false;
    const raw = rawOf(rec);
    if (raw === o.base) return false;
    if (raw === null || o.base === null) return true;
    let was = null;
    try { was = JSON.parse(o.base); } catch (e) {}
    if (!was || contentOf(rec) !== contentOf(was)) return true;
    o.base = raw;                // only its dates, or how it is shown, moved: the same piece
    if (rec.title && rec.title !== was.title) {       // …or its name, which this tab takes
      const id = currentSongIds[side];
      currentSongTitles[side] = rec.title;
      updateSongChip();
      refreshOpenList();
      if (!newerInFile[id]) toast('Renamed “' + rec.title + '” in another tab');
    }
    return false;
  }

  // The library was written by another tab: was that over something of this one's? (AT THE SAME MOMENT)
  function noteOverwritten() {
    const recent = SIDES.filter(side => opened[side] && opened[side].base && Date.now() - opened[side].savedAt < AUTOSAVE_MS);
    const library = recent.length ? peekLibrary() : null;
    if (!library) return;
    recent.forEach(side => {
      const o = opened[side], rec = library[currentSongIds[side]] || null;
      if (!changedElsewhere(side, rec)) return;
      if (rawOf(rec) === o.before) {
        o.base = o.before;
        o.music = '';            // not stored any more
        setTimeout(() => saveCurrentSongToLibrary(undefined, side), AUTOSAVE_MS);
      } else if (rec && rawSongKey(rec) !== rawSongKey(JSON.parse(o.base))) o.overwritten = true;
    });
  }

  // Written by this tab under a piece that is open (a new name): not another tab's change.
  function writtenHere(id, write) {
    const lib = getStoredLibrary();
    const side = lib[id] ? songSide(lib[id]) : null;
    const inStep = side && currentSongIds[side] === id && opened[side] && !changedElsewhere(side, asStored(id, lib));
    if (!lib[id] || !write(lib)) return false;
    if (inStep) noteBase(side, asStored(id, lib));
    return true;
  }

  const nameOnScreen = side => (isSandboxId(currentSongIds[side]) ? 'Your sandbox'
    : '“' + (currentSongTitles[side] || 'This ' + NOUN[side]) + '”');
  function refreshOpenList() {
    const sheet = document.getElementById('library-sheet');
    if (sheet && sheet.classList.contains('show')) renderLibrarySongList();
  }

  /* The piece on screen has a newer version: show it (see above). (The
     other side's is looked at when it comes back on screen.) */
  function catchUp() {
    behind = false;
    const side = currentMode, id = currentSongIds[side], o = opened[side];
    if (EMBEDDED || previewing || !o || !id) return;
    if (document.hidden) return;                    // it catches up when it is next looked at
    const library = peekLibrary();
    if (!library) return;
    const rec = library[id] || null;
    if (!changedElsewhere(side, rec)) return;
    if (editingIndex !== null && container.querySelector('.word-input')) { behind = true; return; }   // after the word
    const name = nameOnScreen(side), fromFile = !!newerInFile[id];
    if (hasOwnChanges(side)) {
      // auto-save on: the save keeps both, and says so
      if (autoSaveOn(side) && !o.failed) { saveCurrentSongToLibrary(); return; }
      const raw = rawOf(rec);
      if (o.told === raw) return;
      o.told = raw;
      toast(name + (rec ? (fromFile ? ' is newer in that file.' : ' was changed in another tab.') : ' was deleted in another tab.')
        + (fromFile ? ' You have changes of your own, so they stay here' : ' This tab has changes of its own, so they stay here')
        + (rec ? ' — saving them makes a copy, so nothing is lost.' : ' — saving them keeps the ' + NOUN[side] + '.'), 9000);
      return;
    }
    if (!rec) {
      /* In a lesson there is nowhere else to go: the exercise stays on the
         page, and is kept again once something is written in it. */
      if (lessonMeta || isHeld(id)) return;
      loadSongById(ensureSandbox(side));
      refreshOpenList();
      toast(isSandboxId(id) ? 'Your sandbox was cleared in another tab.'
        : name + ' was deleted in another tab, so this tab has gone to your sandbox.', 7000);
      return;
    }
    loadSongById(id, { autoSave: o.autoSave });
    refreshOpenList();
    toast(fromFile ? name + ' was newer in that file, so you now see the newest version.'
      : name + ' was changed in another tab, so this tab now shows the newest version.', 7000);
  }

  /* Changed here and somewhere else: this tab's work becomes a copy, and
     the tab carries on in it. Nothing is drawn again (a save can come in
     the middle of an edit). In a lesson the copy is one more of its
     exercises, in this tab. */
  function keepBoth(side, library) {
    const from = currentSongIds[side], sandbox = isSandboxId(from), fromFile = !!newerInFile[from];
    const was = currentSongTitles[side] || 'Untitled';
    const title = sandbox ? 'Sandbox (copy)' : was.slice(0, 53) + ' (copy)';
    /* In a lesson it is named after the exercise it is a copy of, or a copy
       of a copy, so the lesson finds it again (lessonCopiesOf). (lesson_…:
       out of a link's way, fileOpts.) */
    const root = lessonMeta && library[from] && !readLessonSources()[from] && library[from].derivedFrom || from;
    const id = lessonMeta ? root + '_' + Date.now().toString(36) : EVM.newId('song');
    const record = buildSongSnapshot(id, title, side);
    record.isCustom = true;
    record.createdAt = record.updatedAt = Date.now();
    if (!lessonMeta) record.layout = settingsToKeep(side);
    if (!sandbox) record.derivedFrom = root;
    library[id] = record;
    const kept = saveStoredLibrary(library, { quiet: true });
    if (!kept && !isHeld(id)) return false;
    closeNotice(from);
    if (!lessonMeta && !sandbox) boxesPlaceNew(id, from, true);
    currentSongIds[side] = id;
    currentSongTitles[side] = title;
    Object.assign(opened[side], { autoSave: true, shared: false, book: '', ownLayout: !lessonMeta, failed: false });
    persistActiveIds();
    noteBase(side, asStored(id, library));
    markSaved(side);
    if (lessonMeta) {
      lessonMeta.songIds.push(id);
      rememberOpenLesson(currentSongIds[currentMode]);
    }
    updateSongChip();
    refreshOpenList();
    toast(sandbox
      ? 'Your sandbox was changed in another tab too. So nothing is lost, your changes here are saved in your library as “' + title + '”.'
      : '“' + was + '” was ' + (fromFile ? 'newer in that file.' : 'changed in another tab too.')
        + ' So nothing is lost, your changes here are saved as “' + title + '”, and “' + was + '” keeps the '
        + (fromFile ? 'newer version.' : 'other tab’s.'), 10000);
    return 'copied';
  }

  /* → true: stored, or there was nothing to store
       'copied': the work went into a copy (ANOTHER TAB)
       'held': kept for this tab only (WHEN THE BROWSER CANNOT KEEP IT)
       false: no room, and the changes are still only on screen
     What was wrong has been said by then. */
  function saveCurrentSongToLibrary(force, side) {
    /* (this function is handed straight to addEventListener and to timers
       in places, so what it is given may be an Event) */
    side = side === 'rhythm' || side === 'poetry' ? side : currentMode;
    if (side === currentMode) clearTimeout(autosaveTimer);
    const id = currentSongIds[side], o = opened[side];
    if (!id || !o) return true;
    /* Auto-save off: the edit stays on screen and nowhere else. Every
       save in the app comes through here, so this one gate covers the
       lot — including the ones on the way out of the page. */
    /* `force === true`, not merely truthy: an Event object would otherwise
       force a save the user has switched off. */
    if (force !== true && !autoSaveOn(side)) return true;
    const own = hasOwnChanges(side);
    if (!own && !isHeld(id) && (lessonMeta || stableStringify(settingsOf(side).show) === o.show)) {
      if (o.failed) { o.failed = false; closeNotice(id); updateAutoSaveToggle(); }      // changed back: nothing left to save
      return true;
    }
    const library = getStoredLibrary();
    const existing = library[id] || {};

    // Never let one side overwrite a song that belongs to the other.
    if (existing.id && songSide(existing) !== side) return true;
    /* A shared song stays exactly as it was sent — that is what lets a
       student always go back to it. Their changes become theirs only
       through Save my copy (Save as…). */
    if (existing.received) return true;

    // ANOTHER TAB: never an older copy over a newer one
    const there = asStored(id, library);
    if (changedElsewhere(side, there)) {
      if (!own) { setTimeout(catchUp, 0); return true; }     // nothing new here: the newer copy stands
      if (there) {
        const both = keepBoth(side, library);
        if (!both) notSaved(side, force === true);
        return both;
      }
      toast(nameOnScreen(side) + ' was deleted in another tab, but this tab had changes to it, so it is kept.', 8000);
    }

    let snapshot;
    const settings = !lessonMeta && !EMBEDDED ? settingsToKeep(side) : null;
    if (own || !existing.id) {
      snapshot = buildSongSnapshot(id, currentSongTitles[side] || 'Untitled', side);
      snapshot.isCustom = existing.isCustom !== undefined ? existing.isCustom : !DEFAULT_SONGS[id];
      snapshot.createdAt = existing.createdAt || Date.now();
      // (a lesson has its own settings; the piece keeps what it had: bug scan 9)
      if (settings || existing.layout) snapshot.layout = settings || JSON.parse(JSON.stringify(existing.layout));
      // updatedAt moves only if something actually changed
      EVM.stamp(snapshot, existing.id ? existing : null, contentOf);
    } else {
      /* Only whether it shows its dots, or work held until there is room:
         the piece as it is stored, no newer, without the beats that fill up
         its last bar on the page. */
      snapshot = JSON.parse(JSON.stringify(existing));
      if (settings) snapshot.layout = Object.assign({}, settings, existing.layout, { show: settings.show });
    }

    library[id] = snapshot;
    const kept = saveStoredLibrary(library, { quiet: true });
    const held = isHeld(id);
    if (!kept && !held) { notSaved(side, force === true); return false; }
    markSaved(side);
    if (snapshot.layout) o.ownLayout = !lessonMeta;
    if (o.failed) { o.failed = false; updateAutoSaveToggle(); }
    if (held) {
      if (own) heldIsMine(id);
      if (own || force === true) sayHeld(force === true, false, isSandboxId(id) ? id : null);
      if (side === currentMode) updateAutoSaveToggle();
      return 'held';
    }
    o.before = o.base;
    o.savedAt = Date.now();
    noteBase(side, snapshot);
    closeNotice(id);
    return true;
  }

  /* No room for a piece of the person's own. It stays on screen, the corner
     says Not saving, and the next change tries again. Said once, and again
     when they press the button. */
  function notSaved(side, asked) {
    const o = opened[side];
    if (!o.failed || asked) {
      notice(noRoomTo('save', nameOnScreen(side),
        'Your changes are still on the screen, but they will be gone when you close this page.'), currentSongIds[side]);
    }
    o.failed = true;
    updateAutoSaveToggle();
  }

  const autoSaveToggle = document.getElementById('autosave-toggle');
  const autoSaveLabel = document.getElementById('autosave-label');
  const ICON_SAVING = '<path d="M20 6 9 17l-5-5"/>';
  const ICON_NOT_SAVING = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
  // Save my copy, on a shared song: two sheets, one on the other
  const ICON_COPY = '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>';

  /* What the button says: that this piece is being saved. Not when the last
     try found no room, nor when this browser only holds it for the tab. */
  function savingNow() {
    const o = opened[currentMode];
    return autoSaveOn() && !!o && !o.failed && !isHeld(getCurrentSongId());
  }

  function updateAutoSaveToggle() {
    noteTabSaves(false);
    if (!autoSaveToggle) return;
    const offered = autoSaveOffered();
    autoSaveToggle.hidden = !offered;
    if (!offered) return;
    const on = savingNow(), shared = sharedHere();
    autoSaveToggle.classList.toggle('is-off', !on);
    autoSaveToggle.classList.toggle('is-shared', shared);
    autoSaveToggle.setAttribute('aria-pressed', String(on));
    autoSaveToggle.title = shared
      ? 'A shared song stays exactly as it was sent, so you can always go back to it. Press to save your own copy and keep your changes.'
      : on
      ? 'Auto-save is on: every change is saved to this song. Press to stop saving.'
      : autoSaveOn()
      ? (STORAGE_BLOCKED ? notKeptWords() : 'This browser has no room, so your changes are not being saved. Press to try again.')
      : 'Auto-save is off: your changes are not being saved. Press to save them and start saving again.';
    if (autoSaveLabel) autoSaveLabel.textContent = shared ? 'Save my copy' : (on ? 'Auto-save' : 'Not saving');
    const svg = autoSaveToggle.querySelector('.autosave-icon');
    if (svg) svg.innerHTML = shared ? ICON_COPY : (on ? ICON_SAVING : ICON_NOT_SAVING);
  }

  /* Turning it back on is the moment to ask about the work done while it
     was off: save it, or leave it on screen only and stay off. */
  function setAutoSave(on) {
    const o = opened[currentMode];
    if (!autoSaveOffered() || !o) return;
    if (on && o.shared) { showNewSongModal('saveAs'); return; }
    if (on && (hasUnsavedChanges() || isHeld(getCurrentSongId()))) {
      const title = getCurrentSongTitle() || 'this song';
      const ok = !hasUnsavedChanges() || confirm('Save the changes you have made to “' + title + '”?\n\n'
        + 'OK saves them and turns auto-save on.\n'
        + 'Cancel leaves auto-save off, and “' + title + '” stays as it was saved.');
      if (!ok) { updateAutoSaveToggle(); return; }
      const was = o.autoSave;
      o.autoSave = true;
      // (a copy, or no room: the save has said so)
      const done = saveCurrentSongToLibrary(true);
      if (done === true) toast('Saved — auto-save on');
      else if (done === false) o.autoSave = was;
    } else {
      if (!on) saveCurrentSongToLibrary();      // what was changed a moment ago, while it was on
      o.autoSave = !!on;
      if (on) markSaved();
    }
    updateAutoSaveToggle();
    renderLibrarySongList();
  }

  if (autoSaveToggle) {
    autoSaveToggle.addEventListener('click', () => setAutoSave(!savingNow()));
  }

  /* The chip says where your work is going: into the sandbox, or into a
     library song (a lesson's exercise, inside a lesson). */
  function updateSongChip() {
    const sandbox = isSandboxId(getCurrentSongId());
    const title = sandbox ? SANDBOX_TITLE : (getCurrentSongTitle() || 'Untitled');
    const where = sandbox ? 'Sandbox' : (lessonMeta ? 'Lesson' : (sharedHere() ? (bookHere() || 'Shared') : 'Library'));
    if (songChip) {
      songChip.classList.toggle('is-sandbox', sandbox);
      songChip.title = sandbox
        ? 'Sandbox — scratch work, not saved to your library'
        : `${where}: ${title}`;
    }
    // the sandbox needs no second line: the word and the dashed edge say it
    if (songChipKicker) { songChipKicker.textContent = where; songChipKicker.hidden = sandbox; }
    if (songChipLabel) songChipLabel.textContent = title;
    const clearBtn = document.getElementById('sandbox-clear-btn');
    if (clearBtn) {
      clearBtn.hidden = !sandbox;
      clearBtn.title = 'Clear the ' + (currentMode === 'rhythm' ? 'rhythm' : 'poetry')
        + ' sandbox and start over';
    }
    if (nowEditingTitle) nowEditingTitle.textContent = sandbox
      ? (currentMode === 'rhythm' ? 'Rhythm sandbox' : 'Poetry sandbox')
      : title;
    if (nowEditingNote) {
      nowEditingNote.textContent = sandbox
        ? 'Scratch work. It stays here between visits but is not in your library — use Save as… to keep it there.'
        : sharedHere()
        ? 'Shared with you. It stays exactly as it was sent, so you can always come back to it — use Save as… to keep your own copy with your changes.'
        : '';
      nowEditingNote.hidden = !sandbox && !sharedHere();
    }
    if (nowEditingBadge) {
      nowEditingBadge.textContent = currentMode === 'rhythm' ? 'Rhythm' : 'Poetry';
      nowEditingBadge.className = 'side-badge ' + (currentMode === 'rhythm' ? 'badge-rhythm' : 'badge-poetry');
    }
    if (newSongBtnLabel) newSongBtnLabel.textContent = currentMode === 'rhythm' ? 'New rhythm' : 'New poem';
    updateAutoSaveToggle();
  }

  /* `options.autoSave` is for a song this very moment made or saved (New,
     Save as…: `made`), or one this tab goes on saving (goesOnSaving, catchUp).
     Opening anything else from the library starts with auto-save off,
     which is the point of the whole thing.

     It takes the place of whatever was open on ITS side; the piece on the
     other side stays as it is. Nothing is asked here: see goToPiece. */
  function loadSongById(songId, options) {
    if (isPlaying || isPaused) stopPlayback();
    const library = getStoredLibrary();
    let song = library[songId];
    if (!song && DEFAULT_SONGS[songId]) {
      song = normalizeSong(JSON.parse(JSON.stringify(DEFAULT_SONGS[songId])));
      library[songId] = song;
      saveStoredLibrary(library);
    }
    if (!song) return false;

    // The song decides which side we end up on, not the other way round.
    const side = songSide(song);
    if (side !== currentMode) leaveSideAsItIs();
    opened[side] = null;
    goesOnSaving[side] = null;
    currentMode = side;
    meterTrips[side] = null;       // another piece: its bars and beats are its own (setMeter, divideBeat)
    beatTrips[side] = {};

    currentSongIds[side] = songId;
    currentSongTitles[side] = song.title;
    persistActiveIds();
    if (lessonMeta) rememberOpenLesson(songId);   // a reload comes back to this exercise

    poetryState.selectedPlayStartPosition = null;
    rhythmState.selectedPlayStartPosition = null;

    if (side === 'poetry') {
      const p = song.poetryState || {};
      poetryState.words = (p.words && p.words.length > 0)
        ? p.words.slice()
        : ['Press', 'the', 'words', 'to', 'edit.'];
      poetryState.rawLyrics = poemOf(poetryState.words, p.rawLyrics);
      poetryState.beatSubdivisions = p.beatSubdivisions ? { ...p.beatSubdivisions } : {};
      poetryState.linkedBeats = p.linkedBeats ? { ...p.linkedBeats } : {};
      poetryState.barTies = p.barTies ? { ...p.barTies } : {};
      poetryState.syncopation = p.syncopation ? p.syncopation.slice() : [];
      poetryState.syncopationStates = p.syncopationStates ? { ...p.syncopationStates } : {};
      poetryState.lineOverrides = p.lineOverrides ? { ...p.lineOverrides } : {};
      poetryState.hasPickupMeasure = !!p.hasPickupMeasure;
      poetryState.BPM = p.BPM || 82;
      poetryState.timeSignatureNumerator = p.timeSignatureNumerator || 4;
      poetryState.timeSignatureDenominator = p.timeSignatureDenominator || 4;

      const config = getLayoutConfig();
      const beatsPerMeasure = config.beatsPerMeasure;
      // whole bars, and the pickup's beat before them
      const lead = poetryState.hasPickupMeasure ? 1 : 0;
      const beatsNeeded = Math.max(1, getTotalBeatsFromWords(poetryState.words, poetryState));
      const totalBeats = lead + Math.max(1, Math.ceil((beatsNeeded - lead) / beatsPerMeasure)) * beatsPerMeasure;

      poetryState.canonical12 = toCanonical12(poetryState.words, poetryState);
      while (poetryState.canonical12.length < totalBeats * 12) poetryState.canonical12.push('-');
      poetryState.words = fromCanonical12(poetryState.canonical12, poetryState);
    } else {
      const r = song.rhythmState || {};
      rhythmState.beats = (r.beats && r.beats.length)
        ? JSON.parse(JSON.stringify(r.beats))
        : Array.from({ length: 4 }, () => [true, true]);
      rhythmState.beatSubdivisions = r.beatSubdivisions ? { ...r.beatSubdivisions } : {};
      rhythmState.tuplets = r.tuplets ? JSON.parse(JSON.stringify(r.tuplets)) : {};
      rhythmState.tupletCells = r.tupletCells ? JSON.parse(JSON.stringify(r.tupletCells)) : {};
      rhythmState.linkedBeats = r.linkedBeats ? { ...r.linkedBeats } : {};
      rhythmState.barTies = r.barTies ? { ...r.barTies } : {};
      rhythmState.lineOverrides = r.lineOverrides ? { ...r.lineOverrides } : {};
      rhythmState.hasPickupMeasure = !!r.hasPickupMeasure;
      rhythmState.BPM = r.BPM || 82;
      rhythmState.timeSignatureNumerator = r.timeSignatureNumerator || 4;
      rhythmState.timeSignatureDenominator = r.timeSignatureDenominator || 4;
      rhythmState.currentRhythmSystem = r.currentRhythmSystem || 'Simplified Kodály';

      if (rhythmSystemsDropdown) rhythmSystemsDropdown.value = rhythmState.currentRhythmSystem;
    }
    /* Before it is measured (markSaved, below), so that opening it is not a
       change, and the stored one stays as it is until there is one. */
    const st = side === 'poetry' ? poetryState : rhythmState;
    if (policy) st.BPM = openingTempo(st.BPM, policy.tempo);

    const shared = !!song.received, apart = keepsItsSettings(song, library);
    opened[side] = {
      autoSave: !!(options && options.autoSave) && !shared,
      shared: shared, book: shared && song.book ? String(song.book) : '',
      ownLayout: !shared && !!song.layout && typeof song.layout === 'object', apart: apart,
      music: '', layout: '', show: '', failed: false, settings: null,
      base: undefined, told: undefined, savedAt: options && options.made ? Date.now() : 0, before: null, overwritten: false
    };
    usePieceLayout(song, apart);
    setMode(side);
    // after it is drawn: the bars it was filled up to are not a change of anyone's
    markSaved();
    noteBase(side, asStored(songId, library));
    updateAutoSaveToggle();
    noticesLeftBehind();
    return true;
  }

  /* Before the other side comes on screen: what is new here is saved, if it
     is being saved, and the settings in use are kept with the piece. */
  function leaveSideAsItIs() {
    const o = opened[currentMode];
    if (!o || EMBEDDED) return;
    saveCurrentSongToLibrary();
    o.settings = { snap: layoutSnapshot(), held: pieceLayoutInMemory ? heldLayoutSnap : null };
  }

  /* The piece that is open on a side, back on screen exactly as it was
     left. → false when nothing is open there yet. */
  function backToSide(side) {
    const o = opened[side], id = currentSongIds[side];
    if (!o || !id) return false;
    leaveSideAsItIs();
    currentMode = side;
    persistActiveIds();
    if (lessonMeta) rememberOpenLesson(id);
    else if (o.settings) takeUpSettings(o);
    o.settings = null;
    setMode(side);
    updateAutoSaveToggle();
    noticesLeftBehind();
    catchUp();
    return true;
  }

  /* Its settings with it (A PIECE'S OWN LAYOUT), and dots, EASY or numbers
     as they were. A piece that has no Detail of its own has the one in use
     now, as it does when it is opened. */
  function takeUpSettings(o) {
    const s = o.settings;
    if (o.apart) {
      holdLayout(s.snap, true);
    } else if (s.held) {
      holdLayout(s.held);
      applySnapshotShow(s.snap.show);
    } else {
      leavePieceLayout();
      const unsaved = !o.shared && o.autoSave && stableStringify(s.snap.layout) !== o.layout;    // (there was no room)
      if (o.ownLayout || unsaved) applyLayoutSnapshot(s.snap);
      else {
        const mine = view.showSyllables;
        applySnapshotShow(s.snap.show);
        if (o.shared && view.showSyllables && !mine) pieceOwnShow = { showSyllables: false };     // (SYLLABLES)
        saveViewPrefs();
        o.layout = stableStringify(layout);
      }
    }
    syncViewControls();
  }

  if (rhythmSystemsDropdown) {
    rhythmSystemsDropdown.addEventListener('change', (e) => {
      rhythmState.currentRhythmSystem = e.target.value;
      saveCurrentSongToLibrary();
      render();
    });
  }

  // --- TITLE PROMPT (used for both "new" and "save as") ---
  function updateNewSongModalTexts() {
    const isRhythm = currentMode === 'rhythm';
    const noun = isRhythm ? 'rhythm' : 'poem';
    const heading = document.getElementById('newSongModalHeading');
    const subtext = document.getElementById('newSongModalSubtext');

    if (titlePromptIntent === 'rename') {
      const renaming = renameTarget && renameTarget.side === 'poetry' ? 'poem' : 'rhythm';
      if (heading) heading.textContent = 'Rename';
      if (subtext) subtext.textContent = `A new name for this ${renaming}.`;
      if (confirmNewSongBtn) confirmNewSongBtn.textContent = 'Rename';
    } else if (titlePromptIntent === 'saveAs' && isSandboxId(getCurrentSongId())) {
      if (heading) heading.textContent = 'Save to your library';
      if (subtext) subtext.textContent = `Your sandbox stays as it is. This adds a copy to your library as a new ${noun}, and you carry on in that copy.`;
      if (confirmNewSongBtn) confirmNewSongBtn.textContent = 'Save to library';
    } else if (titlePromptIntent === 'saveAs' && sharedHere()) {
      if (heading) heading.textContent = 'Save my copy';
      if (subtext) subtext.textContent = `The shared ${noun} stays as it was sent, so you can always go back to it. Your copy is yours to change, and you carry on in it.`;
      if (confirmNewSongBtn) confirmNewSongBtn.textContent = 'Save my copy';
    } else if (titlePromptIntent === 'saveAs') {
      if (heading) heading.textContent = 'Save as…';
      if (subtext) subtext.textContent = `This keeps the original and starts a new ${noun} from where you are.`;
      if (confirmNewSongBtn) confirmNewSongBtn.textContent = 'Save';
    } else {
      if (heading) heading.textContent = isRhythm ? 'Create a new rhythm' : 'Create a new poem';
      if (subtext) subtext.textContent = 'Give it a name so you can find it later, or leave it blank for a fresh page in your sandbox.';
      if (confirmNewSongBtn) confirmNewSongBtn.textContent = 'Create';
    }

    if (newSongTitleInput) {
      newSongTitleInput.placeholder = isRhythm ? 'e.g. Ta and Ti-Ti warm-up' : 'e.g. My spring poem';
    }
  }

  function showNewSongModal(intent, target) {
    if (isPlaying || isPaused) stopPlayback();
    if (!newSongModal) return;
    titlePromptIntent = intent || 'new';
    renameTarget = titlePromptIntent === 'rename' ? target : null;
    updateNewSongModalTexts();
    newSongTitleInput.value = titlePromptIntent === 'rename' ? (target.title || '')
      : titlePromptIntent === 'saveAs' && !isSandboxId(getCurrentSongId())
      ? `${getCurrentSongTitle() || 'Untitled'} ${sharedHere() ? '(my copy)' : 'copy'}`
      : '';
    newSongTitleInput.classList.remove('input-error');
    /* Save as… from a song in a box: the copy is a new version there,
       unless this is unticked (SONG BOXES). */
    const keepRow = document.getElementById('keep-in-box-row');
    if (keepRow) {
      const box = titlePromptIntent === 'saveAs' ? boxOfSong(getCurrentSongId()) : null;
      keepRow.hidden = !box;
      if (box) {
        document.getElementById('keep-in-box').checked = true;
        document.getElementById('keep-in-box-name').textContent = '“' + box.title + '”';
      }
    }
    const sheet = newSongModal.querySelector('.sheet');
    if (sheet) sheet.classList.remove('shake');
    newSongModal.classList.add('show');
    setTimeout(() => { newSongTitleInput.focus(); newSongTitleInput.select(); }, 60);
  }

  function hideNewSongModal() {
    if (!newSongModal) return;
    newSongModal.classList.remove('show');
    newSongTitleInput.value = '';
    newSongTitleInput.classList.remove('input-error');
  }

  function rejectEmptyTitle() {
    if (newSongTitleInput) {
      newSongTitleInput.classList.add('input-error');
      newSongTitleInput.focus();
    }
    const sheet = newSongModal ? newSongModal.querySelector('.sheet') : null;
    if (sheet) {
      sheet.classList.remove('shake');
      void sheet.offsetWidth;
      sheet.classList.add('shake');
      setTimeout(() => sheet.classList.remove('shake'), 500);
    }
  }

  function blankStateForSide(side) {
    if (side === 'rhythm') {
      return {
        beats: Array.from({ length: 4 }, () => [true, true]),
        beatSubdivisions: {},
        linkedBeats: {},
        lineOverrides: {},
        hasPickupMeasure: false,
        BPM: 82,
        timeSignatureNumerator: 4,
        timeSignatureDenominator: 4,
        currentRhythmSystem: rhythmState.currentRhythmSystem || 'Simplified Kodály'
      };
    }
    return {
      words: ['Start', 'here', '-', '-', '-', '-', '-', '-'],
      rawLyrics: ['Start', 'here'],
      beatSubdivisions: {},
      linkedBeats: {},
      syncopation: [],
      syncopationStates: {},
      lineOverrides: {},
      hasPickupMeasure: false,
      BPM: 82,
      timeSignatureNumerator: 4,
      timeSignatureDenominator: 4
    };
  }

  function createNewSong(title) {
    const trimmed = (title && title.trim()) ? title.trim() : '';
    const side = currentMode;
    /* No name, so nothing goes in the library: a blank page in this
       side's sandbox instead, cleared without asking (the user's call).
       A lesson has no sandbox, so there a name is still needed. */
    if (!trimmed && lessonMeta) { rejectEmptyTitle(); return; }
    if (!okToLeave(trimmed ? 'makes the new ' + NOUN[side] : 'opens a blank page in your sandbox')) return;
    saveCurrentSongToLibrary();
    if (!trimmed) {
      leavePieceLayout();
      clearSandbox(side);
      hideNewSongModal();
      closeSheet('library-sheet');
      if (getCurrentSongId() !== SANDBOX_IDS[side]) loadSongById(SANDBOX_IDS[side]);
      toast('A blank page in your sandbox');
      return;
    }

    const id = EVM.newId('song');
    const record = {
      id: id,
      title: trimmed,
      side: side,
      isCustom: true,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    // a new piece starts from your own settings, not a shared piece's
    if (!lessonMeta && !EMBEDDED) record.layout = ownSettings();
    if (side === 'rhythm') record.rhythmState = blankStateForSide('rhythm');
    else record.poetryState = blankStateForSide('poetry');

    const library = getStoredLibrary();
    library[id] = record;
    if (!storeNewPiece(id, library, 'make')) return;

    loadSongById(id, { autoSave: true, made: true });
    if (isHeld(id)) sayHeld(true);
    else toast(side === 'rhythm' ? 'New rhythm created' : 'New poem created');
  }

  /* New and Save as…: the piece is stored before anything is said or
     opened. With no room it does not exist, and the person stays where they
     are, with what is on their screen (bug scan 10). A browser that stores
     nothing holds it for the page, which is said once it is open. */
  function storeNewPiece(id, library, verb) {
    const kept = saveStoredLibrary(library, { quiet: true, whole: true }) || isHeld(id);
    hideNewSongModal();
    closeSheet('library-sheet');
    if (kept) closeNotice('refused');
    else {
      notice(noRoomTo(verb, '“' + library[id].title + '”',
        'You are still in ' + (isSandboxId(getCurrentSongId()) ? 'your sandbox' : '“' + (getCurrentSongTitle() || 'Untitled') + '”')
        + ', with everything on your screen as it was.'), 'refused');
    }
    return kept;
  }

  function renameSong(title) {
    const trimmed = (title && title.trim()) ? title.trim() : '';
    if (!trimmed) { rejectEmptyTitle(); return; }
    const target = renameTarget;
    const rec = target && getStoredLibrary()[target.id];
    if (!rec) { hideNewSongModal(); return; }
    const was = rec.title;
    // a box named as the song was follows it (SONG BOXES)
    if (setRecordTitle(target.id, trimmed)) boxesRecordRenamed(target.id, was, trimmed);
    hideNewSongModal();
    renderLibrarySongList();
  }

  function saveCurrentSongAs(title) {
    const trimmed = (title && title.trim()) ? title.trim() : '';
    if (!trimmed) { rejectEmptyTitle(); return; }

    saveCurrentSongToLibrary();   // the original — or the sandbox — keeps what is on screen

    const side = currentMode;
    const from = getCurrentSongId();
    const id = EVM.newId('song');
    const record = buildSongSnapshot(id, trimmed, side);
    record.isCustom = true;
    record.createdAt = Date.now();
    record.updatedAt = record.createdAt;
    /* the settings on screen travel with the copy. A shared piece's too,
       unlocked now it is theirs, but for the copy only (A PIECE'S OWN LAYOUT) */
    if (!lessonMeta && !EMBEDDED) {
      record.layout = layoutSnapshot();
      if (pieceLayoutInMemory) record.layout.apart = true;
    }
    // The way back to what it was made from — a shared song, most often.
    if (from && !isSandboxId(from)) record.derivedFrom = from;

    /* A new version in the box it was made from — or, unticked, a box of
       its own (SONG BOXES). */
    const keepTick = document.getElementById('keep-in-box');
    const keepRow = document.getElementById('keep-in-box-row');
    const keep = !(keepRow && !keepRow.hidden && keepTick && !keepTick.checked);

    const library = getStoredLibrary();
    library[id] = record;
    if (!storeNewPiece(id, library, 'save')) return;
    if (from && !isSandboxId(from)) boxesPlaceNew(id, from, keep);

    loadSongById(id, { autoSave: true, made: true });
    if (isHeld(id)) sayHeld(true);
    else toast('Saved as “' + trimmed + '”');
  }

  // --- LIBRARY SHEET ---
  const librarySheetTitle = document.getElementById('library-sheet-title');

  function showManageLibraryModal() {
    if (librarySheetTitle) {
      librarySheetTitle.textContent = lessonMeta ? lessonMeta.title : 'Library';
    }
    saveCurrentSongToLibrary();
    updateSongChip();
    // each visit starts with every box in view (SONG BOXES)
    const find = document.getElementById('lib-find');
    if (find) find.value = '';
    renderLibrarySongList();
    openSheet('library-sheet');
  }

  function hideManageLibraryModal() {
    closeSheet('library-sheet');
  }

  const SIDE_META = {
    rhythm: {
      label: 'Rhythms',
      icon: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
      empty: 'No rhythms yet — press New rhythm to make one.'
    },
    poetry: {
      label: 'Poems',
      icon: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
      empty: 'No poems yet — press New poem to make one.'
    }
  };

  const SANDBOX_ICON = '<path d="M4 20h16"/><path d="M6 20l1.5-6h9L18 20"/><path d="M12 14V4"/><path d="M12 4l5 3-5 3"/>';

  function buildSandboxRow(side) {
    const id = SANDBOX_IDS[side];
    const isCurrent = currentSongIds[side] === id;
    const song = getStoredLibrary()[id];
    const st = song ? (side === 'rhythm' ? song.rhythmState : song.poetryState) || {} : {};

    const row = document.createElement('div');
    row.className = 'library-song-item sandbox-item sandbox-' + side + (isCurrent ? ' active-song' : '');

    const badge = document.createElement('span');
    badge.className = 'side-badge ' + (side === 'rhythm' ? 'badge-rhythm' : 'badge-poetry');
    badge.textContent = side === 'rhythm' ? 'Rhythm' : 'Poetry';

    const text = document.createElement('span');
    text.className = 'library-song-title sandbox-title';
    text.innerHTML = '<span></span><small>Scratch work — not in your library</small>';
    text.firstChild.textContent = song
      ? `${st.timeSignatureNumerator || 4}/${st.timeSignatureDenominator || 4} · ${side === 'rhythm' ? 'Rhythm' : 'Poetry'} sandbox`
      : `${side === 'rhythm' ? 'Rhythm' : 'Poetry'} sandbox`;

    const actions = document.createElement('div');
    actions.className = 'library-song-actions';

    const openBtn = document.createElement('button');
    if (isCurrent && side === currentMode) {
      openBtn.className = 'lib-action-btn is-active';
      openBtn.textContent = 'Open now';
      openBtn.disabled = true;
    } else {
      openBtn.className = 'lib-action-btn load-btn';
      openBtn.textContent = 'Open';
      openBtn.addEventListener('click', () => {
        if (goToPiece(SANDBOX_IDS[side])) hideManageLibraryModal();
      });
    }

    const clearBtn = document.createElement('button');
    clearBtn.className = 'lib-action-btn';
    clearBtn.textContent = 'Clear';
    clearBtn.title = 'Start this sandbox over with a blank page';
    clearBtn.addEventListener('click', () => {
      const name = side === 'rhythm' ? 'rhythm' : 'poetry';
      if (!confirm(`Clear the ${name} sandbox and start with a blank page? This cannot be undone.`)) return;
      clearSandbox(side);
      renderLibrarySongList();
      toast('Sandbox cleared');
    });

    actions.appendChild(openBtn);
    actions.appendChild(clearBtn);
    row.appendChild(badge);
    row.appendChild(text);
    row.appendChild(actions);
    return row;
  }

  function buildSongRow(id, song, library) {
    const side = songSide(song);
    const isCurrent = id === currentSongIds[side];
    const st = side === 'rhythm' ? (song.rhythmState || {}) : (song.poetryState || {});
    const timeSig = `${st.timeSignatureNumerator || 4}/${st.timeSignatureDenominator || 4}`;

    const row = document.createElement('div');
    row.className = 'library-song-item' + (isCurrent ? ' active-song' : '');

    const meter = document.createElement('span');
    meter.className = 'meter-badge';
    meter.textContent = timeSig;

    const titleSpan = document.createElement('span');
    titleSpan.className = 'library-song-title';
    titleSpan.textContent = song.title;
    if (song.received) {
      const tag = document.createElement('span');
      tag.className = 'shared-tag';
      tag.textContent = 'Shared';
      tag.title = 'Shared with you: it stays as it was sent. Save as… keeps your own copy.';
      titleSpan.appendChild(tag);
    }

    const actions = document.createElement('div');
    actions.className = 'library-song-actions';

    const loadBtn = document.createElement('button');
    /* With auto-save off, the song on screen and the song in the
       library are two different things — so the button that would say
       "Open now" offers the saved one back instead. */
    const canReopen = isCurrent && side === currentMode && !autoSaveOn();
    if (canReopen) {
      loadBtn.className = 'lib-action-btn load-btn';
      loadBtn.textContent = 'Reopen';
      loadBtn.title = 'Open the saved version again, losing the changes on screen';
      loadBtn.addEventListener('click', () => {
        if (hasUnsavedChanges() &&
            !confirm('Reopen “' + song.title + '” as it was saved?\n\n'
                   + 'The changes you have made since opening it are lost.')) return;
        loadSongById(id);
        hideManageLibraryModal();
        toast(STORAGE_BLOCKED ? 'Reopened as it was' : 'Reopened as saved');
      });
    } else if (isCurrent) {
      loadBtn.className = 'lib-action-btn is-active';
      loadBtn.textContent = 'Open now';
      loadBtn.disabled = true;
    } else {
      loadBtn.className = 'lib-action-btn load-btn';
      loadBtn.textContent = 'Open';
      loadBtn.addEventListener('click', () => {
        if (goToPiece(id)) hideManageLibraryModal();
      });
    }

    if (lessonMeta) {
      const againBtn = document.createElement('button');
      againBtn.className = 'lib-action-btn';
      againBtn.textContent = 'Start again';
      againBtn.title = 'Put this exercise back the way your teacher sent it';
      againBtn.addEventListener('click', () => {
        if (!confirm('Put \u201c' + song.title + '\u201d back the way your teacher sent it?')) return;
        if (restoreLessonSong(id)) {
          renderLibrarySongList();
          toast('Back to the original');
        }
      });
      actions.appendChild(loadBtn);
      actions.appendChild(againBtn);
      row.appendChild(meter);
      row.appendChild(titleSpan);
      row.appendChild(actions);
      return row;
    }

    const renameBtn = document.createElement('button');
    renameBtn.className = 'lib-action-btn';
    renameBtn.textContent = 'Rename';
    renameBtn.addEventListener('click', () => {
      showNewSongModal('rename', { id: id, side: side, title: song.title });
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'lib-action-btn delete-btn-item';
    deleteBtn.innerHTML = '&times;';
    deleteBtn.title = 'Delete';
    deleteBtn.addEventListener('click', () => {
      if (!confirm(`Delete “${song.title}”?`)) return;
      deleteSongById(id);
    });

    actions.appendChild(loadBtn);
    // A shared song keeps the name it was sent with; a copy can be renamed.
    if (!song.received) actions.appendChild(renameBtn);
    /* A song from a book leaves with its book (Put back): deleted on its
       own it would only come back at the next visit while the book is out. */
    if (!isShelfSong(song)) actions.appendChild(deleteBtn);

    row.appendChild(meter);
    row.appendChild(titleSpan);
    row.appendChild(actions);
    return row;
  }

  /* Delete one song (asked already). Deleting the song you had open drops
     you into that side's sandbox rather than into some other library
     song. Its box lets go of it the next time the boxes are read. */
  function deleteSongById(id) {
    const lib = getStoredLibrary();
    const song = lib[id];
    if (!song) return;
    const side = songSide(song);
    delete lib[id];
    saveStoredLibrary(lib);

    if (id === currentSongIds[side]) {
      currentSongIds[side] = null;
      currentSongTitles[side] = '';
      opened[side] = null;           // gone: nothing of it is left to save
      const next = ensureSongForSide(side);
      if (side === currentMode) {
        loadSongById(next);
      } else {
        currentSongIds[side] = next;
        currentSongTitles[side] = (getStoredLibrary()[next] || {}).title || '';
      }
    }
    closeNotice(id);
    persistActiveIds();
    renderLibrarySongList();
    updateSongChip();
  }

  /* ------------------------------------------------------------------
     BOOKS FROM THE TEACHER LIBRARY (lib/evm-shelf.js)

     A book taken off the shelf puts its songs in the library as shared
     songs marked with `book`. They are listed under their book, above the
     student's own, with the way to put the book back. Putting it back
     removes them; a Save my copy of one is the student's own and stays.
     ------------------------------------------------------------------ */
  const BOOK_ICON = '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>';
  const isShelfSong = rec => !!(window.EVMShelf && EVMShelf.isShelfSong(rec));

  function renderBookGroups(library, order) {
    const byBook = {};
    Object.keys(library).forEach(id => {
      const rec = library[id];
      if (!isShelfSong(rec) || !sideAllowed(songSide(rec))) return;
      (byBook[rec.book] = byBook[rec.book] || []).push(id);
    });
    Object.keys(byBook).sort((a, b) => a.localeCompare(b)).forEach(book => {
      const group = document.createElement('section');
      group.className = 'library-group library-group-book';
      const head = document.createElement('div');
      head.className = 'library-group-head';
      head.innerHTML =
        `<svg viewBox="0 0 24 24" aria-hidden="true">${BOOK_ICON}</svg>` +
        `<span class="library-group-title"></span>` +
        `<span class="library-group-rule"></span>`;
      head.querySelector('.library-group-title').textContent = book;
      const back = document.createElement('button');
      back.className = 'evm-book-head-btn';
      back.textContent = 'Put back';
      back.title = 'Put this book back on the Teacher Library shelf';
      back.addEventListener('click', () => EVMShelf.putBack(book));
      head.appendChild(back);
      group.appendChild(head);
      byBook[book]
        .sort((a, b) => (order.indexOf(songSide(library[a])) - order.indexOf(songSide(library[b]))) ||
                        String(library[a].title).localeCompare(String(library[b].title)))
        .forEach(id => group.appendChild(buildSongRow(id, library[id], library)));
      librarySongList.appendChild(group);
    });
  }

  /* After the shelf filed or removed songs: move off anything that left,
     show a newer version of the song on screen, and redraw. Not a song with
     changes of the student's own: it stays on screen, for them to keep. */
  function shelfChanged(summary) {
    const library = getStoredLibrary();
    let stays = '';
    SIDES.forEach(side => {
      const id = currentSongIds[side];
      if (!id) return;
      const gone = !library[id];
      if (!gone && !(opened[side] && opened[side].shared && summary.updated.indexOf(id) !== -1)) return;
      if (hasUnsavedChanges(side)) {
        stays = '“' + currentSongTitles[side] + '” ' + (gone ? 'left your library with its book' : 'has a newer version in your teacher’s book')
          + '. Your changes are still on the screen — press Save my copy to keep them.';
        return;
      }
      opened[side] = null;
      let next = id;
      if (gone) {
        currentSongIds[side] = null;
        next = ensureSongForSide(side);
      }
      if (side === currentMode) loadSongById(next);
      else {
        currentSongIds[side] = next;
        currentSongTitles[side] = (getStoredLibrary()[next] || {}).title || '';
      }
    });
    persistActiveIds();
    renderLibrarySongList();
    updateSongChip();
    const n = summary.added.length, up = summary.updated.length, gone = summary.removed.length;
    if (stays) toast(stays, 9000);
    else if (n) toast(n === 1 ? 'A song from your books is in your library' : n + ' songs from your books are in your library');
    else if (up) toast(up === 1 ? 'Your teacher updated a song in your books' : 'Your teacher updated ' + up + ' songs in your books');
    else if (gone) toast(gone === 1 ? 'A song from your books left your library' : gone + ' songs from your books left your library');
  }

  /* The Library window: the boxes (SONG BOXES, below), or the list. The
     list is the second view, and a lesson's library is always a list —
     there the library is the lesson's exercises, in the teacher's order. */
  function renderLibrarySongList() {
    if (!librarySongList) return;
    syncBoxBar();
    if (libraryMode() === 'none') librarySongList.innerHTML = '';
    else if (lessonMeta || boxView() === 'list') renderLibraryList();
    else renderBoxes();
  }

  // The side you are on comes first.
  function sideOrder() { return currentMode === 'rhythm' ? ['rhythm', 'poetry'] : ['poetry', 'rhythm']; }

  /* The sandboxes, in a group of their own: not library songs, so they are
     not listed (or boxed) with them. A lesson has none. */
  function buildSandboxGroup(order) {
    const group = document.createElement('section');
    group.className = 'library-group library-group-sandbox';
    const head = document.createElement('div');
    head.className = 'library-group-head';
    head.innerHTML =
      `<svg viewBox="0 0 24 24" aria-hidden="true">${SANDBOX_ICON}</svg>` +
      `<span class="library-group-title">Sandbox</span>` +
      `<span class="library-group-rule"></span>`;
    group.appendChild(head);
    order.forEach(side => {
      if (sideAllowed(side)) group.appendChild(buildSandboxRow(side));
    });
    return group;
  }

  function renderLibraryList() {
    const library = getStoredLibrary();
    librarySongList.innerHTML = '';
    const order = sideOrder();
    const q = lessonMeta ? '' : boxQuery();

    if (!lessonMeta && !q) librarySongList.appendChild(buildSandboxGroup(order));
    if (!lessonMeta && !q) renderBookGroups(library, order);

    order.forEach(side => {
      if (!sideAllowed(side)) return;
      const meta = SIDE_META[side];
      /* songs from a book are listed under their book, above — except while
         finding, when everything called that is listed under its side */
      const ids = getSongIdsBySide(library, side)
        .filter(id => q ? boxRecordMatches(library[id], q) : !isShelfSong(library[id]));
      if ((lessonMeta || q) && !ids.length) return;

      const group = document.createElement('section');
      group.className = 'library-group library-group-' + side;

      const head = document.createElement('div');
      head.className = 'library-group-head';
      head.innerHTML =
        `<svg viewBox="0 0 24 24" aria-hidden="true">${meta.icon}</svg>` +
        `<span class="library-group-title">${meta.label}</span>` +
        `<span class="library-group-rule"></span>`;
      group.appendChild(head);

      if (ids.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'library-empty';
        empty.textContent = meta.empty;
        group.appendChild(empty);
      } else {
        ids.forEach(id => group.appendChild(buildSongRow(id, library[id], library)));
      }

      librarySongList.appendChild(group);
    });

    if (q && !librarySongList.children.length) {
      const e = document.createElement('div');
      e.className = 'library-empty';
      e.textContent = 'No rhythm or poem is called that.';
      librarySongList.appendChild(e);
    }
  }

  /* ==================================================================
     SONG BOXES (2026-11-29, the user): "change how its library looks and
     works so that it can feel more like Song Writer's Library. So instead
     of the big list, it's more like boxes that might hold multiple
     versions of a song. With this, the lyrics and rhythms can be mixed
     together, and if the user selects, a box could hold both rhythm
     examples and lyric examples."

     The Library window shows one BOX per piece. A box holds one or more
     VERSIONS — each an ordinary library record, untouched: links, the
     Teacher Library shelf, the Librarian, backups and the Music Stand all
     keep working on records exactly as before. The boxes are a layer over
     the library, kept under their own key (Song Writer 3.5's design,
     js/library-boxes.js there):

       rhythm_poetry_boxes_v1
         { v: 1,
           view:  'boxes' | 'list'   the Library's view (Boxes is the first)
           alpha: true               A–Z; dragging a box turns it off until
                                     A–Z is pressed again
           order: [boxId…]           the person's own order (kept while A–Z)
           boxes: { boxId: { id, title, composer, lead, versions: [songId…] } } }

     RHYTHMS AND POEMS TOGETHER. A version is a rhythm or a poem, and a box
     can hold both — but only when the person puts them together (drag one
     box onto another, or Expand → Add). Nothing mixes them on its own:
     the first grouping and Save as… only ever join pieces of one side.
     Opening a box that holds both puts the version opened on its side and
     the box's version of the other side on the other, so the side tabs
     flip between the rhythm and the poem of one piece. (Not when the other
     side already has one of the box's own open.)

     KEPT IN STEP (boxState(), every time the boxes are read): a song that
     is gone leaves its box (an empty box goes); a song in no box gets one
     — in the box of the song it was made from (derivedFrom), else a box of
     its own at the front. The very first time, pieces of the same side
     that are plainly the same piece share a box: made from one another,
     or the same name once "copy" / "(my copy)" are left off.

     WHOSE A VERSION IS stays this app's own rule: a shared song (from a
     link, or a Teacher Library book) is never renamed or saved into; a
     book's leaves with its book; everything else may be renamed or
     deleted, the examples included. Save as… from any version makes a new
     version in the same box (the tick in the name window, on by default),
     and a copy of your own takes over as the lead from one that is not.

     In a lesson the Library is the lesson's exercises, as a list: no boxes.
     ================================================================== */
  const BOX_KEY = 'rhythm_poetry_boxes_v1';
  const boxCollator = new Intl.Collator(undefined, { sensitivity: 'base', numeric: true });
  const $box = id => document.getElementById(id);

  const BOX_KIND = {
    book:    { tag: 'Teacher', long: 'From your teacher' },
    example: { tag: 'Example', long: 'Comes with Rhythm Poetry' },
    shared:  { tag: 'Shared',  long: 'Shared with you' },
    lesson:  { tag: 'Lesson',  long: 'A lesson exercise' },
    mine:    { tag: 'Mine',    long: 'Yours' }
  };
  const BOX_KIND_ORDER = ['book', 'example', 'shared', 'lesson', 'mine'];
  function kindOfRecord(id, rec) {
    if (!rec) return 'mine';
    if (isShelfSong(rec)) return 'book';
    if (rec.received) return 'shared';
    if (String(id).indexOf('lesson_') === 0) return 'lesson';
    if (DEFAULT_SONGS[id] && !rec.isCustom) return 'example';
    return 'mine';
  }
  const boxKind = (lib, id) => kindOfRecord(id, lib[id]);
  // kept exactly as it came: never renamed or saved into (a link's, a book's)
  const keptAsSent = (lib, id) => { const k = boxKind(lib, id); return k === 'book' || k === 'shared'; };
  // the person's own work: what a box would rather open
  const ownWork = (lib, id) => { const k = boxKind(lib, id); return k === 'mine' || k === 'lesson'; };

  /* ---------------- titles, finding ---------------- */
  function boxTitleOf(lib, id) {
    const t = lib[id] && typeof lib[id].title === 'string' ? lib[id].title.trim() : '';
    return t ? t.slice(0, 60) : 'Untitled';
  }
  const boxFold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function boxMatchText(text, q) { return !q || boxFold(text).indexOf(q) !== -1; }
  function boxQuery() {
    const el = $box('lib-find');
    return el ? boxFold(el.value.trim()) : '';
  }

  // A poem's words as they read: "Hick-" "o-" "ry" → "Hick-o-ry"
  function poemText(rec) {
    const p = (rec && rec.poetryState) || {};
    const raw = (p.rawLyrics && p.rawLyrics.length ? p.rawLyrics : (p.words || []))
      .map(w => String(w || '').trim()).filter(w => w && w !== '-');
    let out = '';
    raw.forEach(w => { out += (out && !/-$/.test(out) ? ' ' : '') + w; });
    return out;
  }
  function boxRecordMatches(rec, q) {
    if (!q || !rec) return true;
    return boxMatchText(rec.title, q) || (songSide(rec) === 'poetry' && boxMatchText(poemText(rec), q));
  }

  /* 4/4 · 82 BPM · 2 bars — a rhythm's length in bars; a poem's words
     are shown instead (boxCard). */
  function songFacts(rec) {
    const side = songSide(rec);
    const st = (side === 'rhythm' ? rec.rhythmState : rec.poetryState) || {};
    const num = st.timeSignatureNumerator || 4, den = st.timeSignatureDenominator || 4;
    const parts = [num + '/' + den, (st.BPM || 82) + ' BPM'];
    if (side === 'rhythm') {
      const perBar = (den === 8 ? num / 3 : num) || 4;
      const beats = Array.isArray(st.beats) ? st.beats.length : 0;
      const bars = Math.max(1, Math.round((beats - (st.hasPickupMeasure ? 1 : 0)) / perBar));
      parts.push(bars === 1 ? '1 bar' : bars + ' bars');
    }
    return parts.join(' · ');
  }
  const SIDE_WORD = { rhythm: 'Rhythm', poetry: 'Poem' };

  /* A rhythm's first bars as the app's own beat dots, small: a note begins
     (sound), still ringing (hold — after its note in the beat, or carried
     over a link or a bar tie), silence (rest). Tuplets are drawn as their plain cells:
     this is a reminder of the piece, not its engraving. */
  function rhythmDots(rec, maxBars) {
    const st = (rec && rec.rhythmState) || {};
    const beats = Array.isArray(st.beats) ? st.beats : [];
    const den = st.timeSignatureDenominator || 4, num = st.timeSignatureNumerator || 4;
    const perBar = (den === 8 ? num / 3 : num) || 4;
    const links = st.linkedBeats || {};
    const ties = st.barTies || {};
    const shown = Math.min(beats.length, perBar * maxBars + (st.hasPickupMeasure ? 1 : 0));
    const wrap = document.createElement('div');
    wrap.className = 'sb-dots';
    wrap.setAttribute('aria-hidden', 'true');
    let sounding = false;
    for (let i = 0; i < shown; i++) {
      const fromPickup = st.hasPickupMeasure ? i - 1 : i;
      const atBar = i > 0 && fromPickup >= 0 && fromPickup % perBar === 0;
      if (atBar) wrap.appendChild(Object.assign(document.createElement('i'), { className: 'bar' }));
      if (!(atBar ? ties : links)[i - 1]) sounding = false;
      const g = document.createElement('span');
      (Array.isArray(beats[i]) ? beats[i] : [!!beats[i]]).forEach(on => {
        const d = document.createElement('i');
        if (on) { d.className = 'sound'; sounding = true; }
        else d.className = sounding ? 'hold' : 'rest';
        g.appendChild(d);
      });
      wrap.appendChild(g);
    }
    if (beats.length > shown) wrap.appendChild(Object.assign(document.createElement('b'), { textContent: '…' }));
    return wrap;
  }

  /* The same piece by its name, the first time the boxes are made: the
     name with "copy", "my copy", "(my copy)" left off. */
  const BOX_GENERIC = new Set(['untitled', 'untitled song', 'shared song', 'shared poem', 'imported song',
    'new song', 'new rhythm', 'new poem', 'song', 'rhythm', 'poem', 'my song', 'my rhythm', 'my poem', 'sandbox']);
  function boxBaseTitle(t) {
    let s = boxFold(t).replace(/\((?:my copy|copy)\)/g, ' ').trim();
    let prev;
    do {
      prev = s;
      s = s.replace(/[\s\-–—:,]*\b(?:my\s+)?copy(?:\s*\d+)?\s*$/, '').trim();
    } while (s !== prev);
    return s.replace(/[^a-z0-9]+/g, ' ').trim();
  }

  /* ---------------- the state ---------------- */
  function boxBlank() { return { v: 1, view: 'boxes', alpha: true, order: [], boxes: {} }; }
  /* What could not be stored (a full browser) is kept for this page. Made
     again at every look, each box would have a new id every time, and its
     Open, Preview and Expand would find nothing (2026-12-27). */
  let boxesHeld = null;
  function boxRead() {
    let st = null;
    try { st = JSON.parse(boxesHeld || localStorage.getItem(BOX_KEY) || 'null'); } catch (e) {}
    if (!st || typeof st !== 'object' || !st.boxes || typeof st.boxes !== 'object') return null;
    st.v = 1;
    st.view = st.view === 'list' ? 'list' : 'boxes';
    st.alpha = st.alpha !== false;
    st.order = Array.isArray(st.order) ? st.order.filter((id, i, a) => st.boxes[id] && a.indexOf(id) === i) : [];
    return st;
  }
  function boxWrite(st) {
    const text = JSON.stringify(st);
    try { localStorage.setItem(BOX_KEY, text); boxesHeld = null; } catch (e) { boxesHeld = text; }
  }

  function makeBox(lib, versions, title) {
    return { id: EVM.newId('box'), title: title || boxTitleOf(lib, versions[0]), composer: '',
             lead: versions[0], versions: versions.slice() };
  }
  function addBox(st, box, where) {
    st.boxes[box.id] = box;
    st.order = st.order.filter(x => x !== box.id);
    if (where && where.after && st.order.indexOf(where.after) !== -1) st.order.splice(st.order.indexOf(where.after) + 1, 0, box.id);
    else if (where && where.end) st.order.push(box.id);
    else st.order.unshift(box.id);
  }
  function dropBox(st, bid) {
    delete st.boxes[bid];
    st.order = st.order.filter(x => x !== bid);
  }
  function boxIdOf(st, songId) {
    return Object.keys(st.boxes).find(bid => st.boxes[bid].versions.indexOf(songId) !== -1) || null;
  }

  /* The first time: one box per piece, but pieces of one side made from
     one another, or of the same name, share one. Its name is the oldest's
     (a shared or example version's first); its lead is the person's own
     most recent version, else the oldest. */
  function firstBoxes(st, lib, ids) {
    const up = {};
    const find = x => (up[x] === x ? x : (up[x] = find(up[x])));
    const join = (a, b) => { up[find(a)] = find(b); };
    ids.forEach(id => { up[id] = id; });
    const byName = {};
    ids.forEach(id => {
      const from = lib[id].derivedFrom;
      if (from && up[from] !== undefined && songSide(lib[from]) === songSide(lib[id])) join(id, from);
      const name = boxBaseTitle(boxTitleOf(lib, id));
      if (!name || BOX_GENERIC.has(name)) return;
      const key = songSide(lib[id]) + ':' + name;
      if (byName[key]) join(id, byName[key]); else byName[key] = id;
    });
    const groups = {};
    ids.forEach(id => { (groups[find(id)] = groups[find(id)] || []).push(id); });
    const born = id => lib[id].receivedAt || lib[id].createdAt || 0;
    const touched = id => lib[id].updatedAt || lib[id].createdAt || 0;
    const made = Object.keys(groups).map(root => {
      const members = groups[root].slice().sort((a, b) => born(a) - born(b));
      const others = members.filter(id => !ownWork(lib, id))
        .sort((a, b) => BOX_KIND_ORDER.indexOf(boxKind(lib, a)) - BOX_KIND_ORDER.indexOf(boxKind(lib, b)));
      const own = members.filter(id => ownWork(lib, id)).sort((a, b) => touched(b) - touched(a));
      const box = makeBox(lib, others.concat(own), boxTitleOf(lib, others[0] || members[0]));
      box.lead = own[0] || others[0];
      box.newest = Math.max.apply(null, members.map(born));
      return box;
    });
    // newest first, as the list was (only seen once A–Z is turned off)
    made.sort((a, b) => b.newest - a.newest).forEach(b => { delete b.newest; addBox(st, b, { end: true }); });
  }

  /* Read the boxes and bring them in step with the library (KEPT IN STEP
     above). Written back only when something changed. Reads every record
     but the sandboxes — never getSongIdsBySide(), which a lesson narrows. */
  function boxState(lib) {
    lib = lib || getStoredLibrary();
    let st = boxRead();
    const first = !st;
    if (first) st = boxBlank();
    const before = first ? '' : JSON.stringify(st);
    const ids = Object.keys(lib).filter(id => !isSandboxId(id) && lib[id] && typeof lib[id] === 'object');
    const has = new Set(ids);
    const boxed = new Map();
    Object.keys(st.boxes).forEach(bid => {
      const b = st.boxes[bid];
      if (!b || typeof b !== 'object') { delete st.boxes[bid]; return; }
      b.id = bid;
      b.versions = (Array.isArray(b.versions) ? b.versions : []).filter(id => {
        if (!has.has(id) || boxed.has(id)) return false;
        boxed.set(id, bid);
        return true;
      });
      if (!b.versions.length) { delete st.boxes[bid]; return; }
      if (b.versions.indexOf(b.lead) === -1) b.lead = b.versions[0];
      b.title = typeof b.title === 'string' && b.title.trim() ? b.title.trim().slice(0, 60) : boxTitleOf(lib, b.lead);
      b.composer = typeof b.composer === 'string' ? b.composer.slice(0, 60) : '';
    });
    st.order = st.order.filter(bid => st.boxes[bid]);
    Object.keys(st.boxes).forEach(bid => { if (st.order.indexOf(bid) === -1) st.order.push(bid); });
    const loose = ids.filter(id => !boxed.has(id));
    if (first) firstBoxes(st, lib, loose);
    else {
      // oldest first, so the newest ends up at the front
      loose.sort((a, b) => (lib[a].receivedAt || lib[a].createdAt || 0) - (lib[b].receivedAt || lib[b].createdAt || 0)).forEach(id => {
        const from = lib[id].derivedFrom;
        const into = from && boxed.has(from) ? boxed.get(from) : null;
        if (into && st.boxes[into]) { st.boxes[into].versions.push(id); boxed.set(id, into); return; }
        const box = makeBox(lib, [id]);
        addBox(st, box, st.alpha ? { end: true } : null);
        boxed.set(id, box.id);
      });
    }
    if (JSON.stringify(st) !== before) boxWrite(st);
    return st;
  }

  /* The boxes as they are shown: A–Z, or the person's own order */
  function orderedBoxes(st) {
    const list = st.order.map(bid => st.boxes[bid]).filter(Boolean);
    if (st.alpha) list.sort((a, b) => boxCollator.compare(a.title, b.title));
    return list;
  }
  function boxMatches(b, lib, q) {
    if (!q) return true;
    return boxMatchText(b.title, q) || boxMatchText(b.composer, q) || b.versions.some(id => boxRecordMatches(lib[id], q));
  }
  // lead first, then the newest
  function versionsInOrder(b, lib) {
    const touched = id => lib[id].updatedAt || lib[id].createdAt || 0;
    return [b.lead].concat(b.versions.filter(id => id !== b.lead).sort((x, y) => touched(y) - touched(x)));
  }
  function kindsIn(b, lib) {
    const seen = new Set(b.versions.map(id => boxKind(lib, id)));
    return BOX_KIND_ORDER.filter(k => seen.has(k));
  }
  function sidesIn(b, lib) {
    const n = { rhythm: 0, poetry: 0 };
    b.versions.forEach(id => { n[songSide(lib[id])]++; });
    return n;
  }

  /* ---------------- what the rest of the app asks ---------------- */
  function boxView() {
    const st = boxRead();
    return st ? st.view : 'boxes';
  }
  function boxOfSong(songId) {
    if (lessonMeta || !songId || isSandboxId(songId)) return null;
    const st = boxState();
    const bid = boxIdOf(st, songId);
    return bid ? st.boxes[bid] : null;
  }

  /* Save as… (saveCurrentSongAs): the new song is a version in the box it
     was made from — or, unticked, a box of its own just after it. A copy
     of your own takes over as the lead from one that is not yours. */
  function boxesPlaceNew(newId, fromId, keep) {
    if (lessonMeta || EMBEDDED) return;
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const from = boxIdOf(st, fromId);
    const now = boxIdOf(st, newId);
    if (!from) return;
    if (keep) {
      if (now !== from) {
        if (now) {
          st.boxes[now].versions = st.boxes[now].versions.filter(x => x !== newId);
          if (!st.boxes[now].versions.length) dropBox(st, now);
        }
        st.boxes[from].versions.push(newId);
      }
      const b = st.boxes[from];
      if (!ownWork(lib, b.lead) && ownWork(lib, newId)) b.lead = newId;
    } else if (now === from) {
      const b = st.boxes[from];
      b.versions = b.versions.filter(x => x !== newId);
      if (b.lead === newId) b.lead = b.versions[0];
      addBox(st, makeBox(lib, [newId]), st.alpha ? { end: true } : { after: from });
    }
    boxWrite(st);
  }

  /* A song renamed (renameSong): a box named as the song was follows it,
     when the song is its lead or all of it. */
  function boxesRecordRenamed(id, was, now) {
    if (lessonMeta || EMBEDDED) return;
    const st = boxState();
    const bid = boxIdOf(st, id);
    if (!bid) return;
    const b = st.boxes[bid];
    if (b.title === String(was || '').trim() && (b.lead === id || b.versions.length === 1)) {
      b.title = String(now).trim().slice(0, 60);
      boxWrite(st);
    }
  }

  /* ---------------- backups ---------------- */
  function boxesExportFor(ids) {
    if (lessonMeta) return [];
    const want = new Set(ids);
    return orderedBoxes(boxState()).map(b => {
      const versions = b.versions.filter(id => want.has(id));
      if (!versions.length) return null;
      const out = { id: b.id, title: b.title, lead: versions.indexOf(b.lead) !== -1 ? b.lead : versions[0], versions };
      if (b.composer) out.composer = b.composer;
      return out;
    }).filter(Boolean);
  }
  /* A backup's boxes, once its songs are filed (`where`: the file's id →
     the id here). A song kept with others here already stays where it is;
     a box made only of this file's songs takes the file's name, by-line,
     lead and id — so opening the same file again finds the same box. */
  function boxesImportFrom(list, where) {
    if (lessonMeta || !Array.isArray(list)) return;
    const lib = getStoredLibrary();
    const st = boxState(lib);
    list.forEach(fb => {
      if (!fb || typeof fb !== 'object' || !Array.isArray(fb.versions)) return;
      const ids = fb.versions.map(v => where[v]).filter((id, i, a) => id && lib[id] && a.indexOf(id) === i);
      if (!ids.length) return;
      const target = fb.id && st.boxes[fb.id] ? fb.id : boxIdOf(st, ids[0]);
      if (!target) return;
      const fresh = st.boxes[target].versions.every(v => ids.indexOf(v) !== -1);
      ids.forEach(id => {
        const cur = boxIdOf(st, id);
        if (cur === target) return;
        if (cur && st.boxes[cur].versions.length > 1) return;
        if (cur) dropBox(st, cur);
        st.boxes[target].versions.push(id);
      });
      const b = st.boxes[target];
      if (fresh) {
        if (typeof fb.title === 'string' && fb.title.trim()) b.title = fb.title.trim().slice(0, 60);
        const lead = where[fb.lead];
        if (lead && b.versions.indexOf(lead) !== -1) b.lead = lead;
        if (fb.id && fb.id !== target && !st.boxes[fb.id] && /^box_[\w-]+$/.test(String(fb.id))) {
          const at = st.order.indexOf(target);
          delete st.boxes[target];
          b.id = String(fb.id);
          st.boxes[b.id] = b;
          if (at !== -1) st.order[at] = b.id;
        }
      }
      if (!b.composer && typeof fb.composer === 'string') b.composer = fb.composer.trim().slice(0, 60);
    });
    boxWrite(st);
  }

  /* ==================================================================
     THE BAR: Find… · Boxes | List · A–Z
     ================================================================== */
  function syncBoxBar() {
    const bar = $box('lib-bar');
    if (!bar) return;
    bar.hidden = !!lessonMeta;
    const st = boxRead() || boxBlank();
    bar.querySelectorAll('[data-lib-view]').forEach(b => {
      const on = b.dataset.libView === st.view;
      b.classList.toggle('active', on);
      b.setAttribute('aria-checked', String(on));
    });
    const az = $box('lib-az');
    az.hidden = st.view !== 'boxes';
    az.classList.toggle('on', st.alpha);
    az.setAttribute('aria-pressed', String(st.alpha));
    az.title = st.alpha
      ? 'The boxes are in A–Z order. Drag one to put them in your own order'
      : 'The boxes are in your own order. Press to put them A–Z';
  }
  function setBoxView(v) {
    const st = boxState();
    if (st.view === v) return;
    st.view = v;
    boxWrite(st);
    renderLibrarySongList();
  }
  function alphabetizeBoxes() {
    const st = boxState();
    if (st.alpha) { toast('Already A–Z — drag a box to put them in your own order'); return; }
    st.alpha = true;
    st.order = orderedBoxes(st).map(b => b.id);
    boxWrite(st);
    renderLibrarySongList();
    toast('The boxes are A–Z again');
  }

  /* ==================================================================
     THE GRID
     ================================================================== */
  const GRIP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';
  const BOXES_ICON = '<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/>';
  const sideIcon = side => '<svg class="sb-side-icon s-' + side + '" viewBox="0 0 24 24" aria-hidden="true">' + SIDE_META[side].icon + '</svg>';

  function groupHead(icon, label) {
    const h = document.createElement('div');
    h.className = 'library-group-head';
    h.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icon + '</svg><span class="library-group-title"></span><span class="library-group-rule"></span>';
    h.querySelector('.library-group-title').textContent = label;
    return h;
  }
  function kindTag(kind, text) {
    const t = document.createElement('span');
    t.className = 'sb-tag k-' + kind;
    t.textContent = text || BOX_KIND[kind].tag;
    t.title = BOX_KIND[kind].long;
    return t;
  }
  function sideTag(side, n) {
    const t = document.createElement('span');
    t.className = 'sb-tag sb-side-tag s-' + side;
    t.textContent = n + ' ' + (side === 'rhythm' ? (n === 1 ? 'rhythm' : 'rhythms') : (n === 1 ? 'poem' : 'poems'));
    return t;
  }
  const onScreenId = () => getCurrentSongId();

  function boxCard(b, lib) {
    const el = document.createElement('article');
    el.className = 'song-box';
    el.dataset.box = b.id;
    const lead = lib[b.lead];
    const leadSide = songSide(lead);
    const sides = sidesIn(b, lib);
    const mixed = sides.rhythm > 0 && sides.poetry > 0;
    el.classList.add(mixed ? 'sb-mixed' : 'sb-' + leadSide, 'lead-' + leadSide);
    if (b.versions.indexOf(onScreenId()) !== -1) el.classList.add('is-open', 'open-' + currentMode);
    el.innerHTML =
      '<div class="sb-top">' +
        '<span class="sb-grip" title="Drag to move it — drop it on another box to put the two together">' + GRIP_ICON + '</span>' +
        '<h3 class="sb-title"></h3>' +
        '<span class="sb-sides"></span>' +
      '</div>' +
      '<div class="sb-composer"></div>' +
      '<div class="sb-meta"><b class="sb-side-word"></b><span></span></div>' +
      '<div class="sb-words"></div>' +
      '<div class="sb-versions"></div>' +
      '<div class="sb-actions">' +
        '<button class="sb-btn sb-open" type="button" data-act="open">Open</button>' +
        '<button class="sb-btn" type="button" data-act="preview">Preview</button>' +
        '<button class="sb-btn" type="button" data-act="expand">Expand</button>' +
      '</div>';
    el.querySelector('.sb-title').textContent = b.title;
    el.querySelector('.sb-title').title = b.title;
    el.querySelector('.sb-sides').innerHTML = mixed ? sideIcon('rhythm') + sideIcon('poetry') : sideIcon(leadSide);
    el.querySelector('.sb-sides').title = mixed ? 'Rhythms and poems together' : (leadSide === 'rhythm' ? 'A rhythm' : 'A poem');
    const comp = el.querySelector('.sb-composer');
    comp.textContent = b.composer;
    comp.hidden = !b.composer;
    el.querySelector('.sb-side-word').textContent = SIDE_WORD[leadSide];
    el.querySelector('.sb-meta span').textContent = ' · ' + songFacts(lead);
    const words = el.querySelector('.sb-words');
    words.textContent = leadSide === 'poetry' ? poemText(lead) : '';
    words.hidden = !words.textContent;
    if (leadSide === 'rhythm') words.replaceWith(rhythmDots(lead, 2));

    const vs = el.querySelector('.sb-versions');
    const kinds = kindsIn(b, lib);
    const n = b.versions.length;
    if (n > 1) {
      const count = document.createElement('span');
      count.className = 'sb-count';
      count.textContent = n + ' versions';
      vs.appendChild(count);
      if (mixed) { vs.appendChild(sideTag('rhythm', sides.rhythm)); vs.appendChild(sideTag('poetry', sides.poetry)); }
      kinds.filter(k => k !== 'mine').forEach(k => vs.appendChild(kindTag(k)));
    } else if (kinds[0] !== 'mine') {
      vs.appendChild(kindTag(kinds[0], kinds[0] === 'book' ? String(lead.book) : null));
    }
    vs.hidden = !vs.children.length;
    const leadName = boxTitleOf(lib, b.lead);
    el.querySelector('[data-act="open"]').title = 'Open “' + leadName + '”' + (n > 1 ? ' — the lead version' : '')
      + (mixed ? ', with its ' + (leadSide === 'rhythm' ? 'poem on the Poetry side' : 'rhythm on the Rhythm side') : '');
    el.querySelector('[data-act="preview"]').title = 'A quick look at “' + leadName + '”, without opening it';
    el.querySelector('[data-act="expand"]').title = 'Name, by-line and every version in this box';
    return el;
  }

  function renderBoxes() {
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const q = boxQuery();
    librarySongList.innerHTML = '';

    if (!q) librarySongList.appendChild(buildSandboxGroup(sideOrder()));

    // the Teacher Library's books out: their songs are in the boxes, the way to put each back is here
    const books = [];
    Object.keys(lib).forEach(id => {
      const r = lib[id];
      if (isShelfSong(r) && books.indexOf(String(r.book)) === -1) books.push(String(r.book));
    });
    if (books.length && !q) {
      const g = document.createElement('section');
      g.className = 'library-group library-group-book';
      g.appendChild(groupHead(BOOK_ICON, 'Books from the Teacher Library'));
      const row = document.createElement('div');
      row.className = 'book-pills';
      books.sort((a, b) => boxCollator.compare(a, b)).forEach(book => {
        const p = document.createElement('span');
        p.className = 'book-pill';
        const name = document.createElement('b');
        name.textContent = book;
        const back = document.createElement('button');
        back.type = 'button';
        back.className = 'evm-book-head-btn';
        back.textContent = 'Put back';
        back.title = 'Put this book back on the Teacher Library shelf (its songs leave your library; your own copies stay)';
        back.addEventListener('click', () => window.EVMShelf && EVMShelf.putBack(book));
        p.appendChild(name);
        p.appendChild(back);
        row.appendChild(p);
      });
      g.appendChild(row);
      librarySongList.appendChild(g);
    }

    const g = document.createElement('section');
    g.className = 'library-group library-group-boxes';
    g.appendChild(groupHead(BOXES_ICON, q ? 'Found' : 'Your rhythms & poems'));
    const grid = document.createElement('div');
    grid.className = 'box-grid';
    const shown = orderedBoxes(st).filter(b => boxMatches(b, lib, q));
    shown.forEach(b => grid.appendChild(boxCard(b, lib)));
    if (!shown.length) {
      const e = document.createElement('div');
      e.className = 'library-empty';
      e.textContent = q ? 'No rhythm or poem is called that.' : 'Nothing here yet — press New rhythm or New poem to make one.';
      g.appendChild(e);
    } else g.appendChild(grid);
    librarySongList.appendChild(g);
    wireBoxGrid(grid);
    if (expandedBox) renderBoxExpand();
  }

  function boxAct(bid, what) {
    const st = boxState();
    const b = st.boxes[bid];
    if (!b) return;
    if (what === 'open') openFromBox(b.lead);
    else if (what === 'preview') openBoxPreview(b.lead);
    else if (what === 'expand') expandBox(bid);
  }

  /* Open: the version on its side and, when the box holds the other side
     too, its version of that side on the other (RHYTHMS AND POEMS
     TOGETHER). Every window over the song goes. The version already on
     screen is not opened again — its changes stay as they are. */
  function closeBoxWindows() {
    closeBoxPreview();
    closeSheet('box-sheet');
    hideManageLibraryModal();
  }
  function openFromBox(id) {
    const lib = getStoredLibrary();
    const rec = lib[id];
    if (!rec) return;
    const side = songSide(rec);
    if (!sideAllowed(side)) return;
    const other = side === 'rhythm' ? 'poetry' : 'rhythm';
    const st = boxState(lib);
    const bid = boxIdOf(st, id);
    const b = bid ? st.boxes[bid] : null;
    let partner = null;
    if (b && sideAllowed(other)) {
      const there = versionsInOrder(b, lib).filter(v => songSide(lib[v]) === other);
      if (there.length && there.indexOf(currentSongIds[other]) === -1) partner = there[0];
    }
    const onScreen = id === currentSongIds[side] && side === currentMode;
    // …or open on the other side: that tab is gone to, and it is there as it was left
    const beside = !onScreen && side !== currentMode && !!opened[side] && id === currentSongIds[side];
    const leaving = (onScreen || beside ? [] : [side]).concat(partner ? [other] : []);
    if (!okToLeave('opens the other ' + NOUN[leaving[0] || side], leaving)) return;
    SIDES.forEach(s => saveCurrentSongToLibrary(undefined, s));
    if (beside) switchSide(side);
    else if (!onScreen) loadSongById(id);
    if (partner) {
      opened[other] = null;
      goesOnSaving[other] = null;
      currentSongIds[other] = partner;
      currentSongTitles[other] = lib[partner].title || '';
      noticesLeftBehind();
    }
    persistActiveIds();
    updateSongChip();
    closeBoxWindows();
    if (partner) {
      toast('Its ' + (other === 'rhythm' ? 'rhythm' : 'poem') + ' “' + boxTitleOf(lib, partner) + '” is on the '
        + (other === 'rhythm' ? 'Rhythm' : 'Poetry') + ' side');
    }
  }

  /* ==================================================================
     DRAG: move a box, or drop it on another to put them together
     A mouse drags from anywhere on a box but its buttons; a finger from
     the grip (anywhere else, it scrolls the window).
     ================================================================== */
  let boxDrag = null;
  function wireBoxGrid(grid) {
    grid.addEventListener('click', e => {
      const btn = e.target.closest('button[data-act]');
      const c = btn && btn.closest('.song-box');
      if (c) boxAct(c.dataset.box, btn.dataset.act);
    });
    grid.addEventListener('pointerdown', e => {
      if (e.button !== 0 || boxDrag) return;
      const c = e.target.closest('.song-box');
      if (!c) return;
      const onGrip = !!e.target.closest('.sb-grip');
      if (!onGrip && (e.pointerType !== 'mouse' || e.target.closest('button, input, a'))) return;
      if (onGrip) e.preventDefault();
      boxDrag = { id: c.dataset.box, card: c, grid, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, on: false, target: null };
      document.addEventListener('pointermove', onBoxDragMove);
      document.addEventListener('pointerup', onBoxDragEnd);
      document.addEventListener('pointercancel', onBoxDragCancel);
    });
  }
  function startBoxDrag() {
    const d = boxDrag;
    const r = d.card.getBoundingClientRect();
    const ghost = d.card.cloneNode(true);
    ghost.classList.add('sb-ghost');
    ghost.classList.remove('is-open');
    ghost.style.width = r.width + 'px';
    ghost.style.height = r.height + 'px';
    d.dx = d.x0 - r.left;
    d.dy = d.y0 - r.top;
    document.body.appendChild(ghost);
    d.ghost = ghost;
    d.card.classList.add('sb-dragging');
    document.body.classList.add('box-dragging');
    d.on = true;
    d.scroller = d.card.closest('.sheet');
    d.timer = setInterval(boxAutoScroll, 16);
  }
  function clearDropMarks() {
    document.querySelectorAll('.song-box.drop-merge, .song-box.drop-before, .song-box.drop-after')
      .forEach(el => el.classList.remove('drop-merge', 'drop-before', 'drop-after'));
  }
  function boxHitTest() {
    const d = boxDrag;
    const under = document.elementFromPoint(d.x, d.y);
    if (!under || !d.grid.contains(under)) { clearDropMarks(); d.target = null; return; }
    const t = under.closest('.song-box');
    if (!t) return;                                    // in a gap: keep the last mark
    clearDropMarks();
    if (t === d.card) { d.target = null; return; }
    const r = t.getBoundingClientRect();
    const px = (d.x - r.left) / r.width, py = (d.y - r.top) / r.height;
    if (px > 0.25 && px < 0.75 && py > 0.2 && py < 0.8) {
      t.classList.add('drop-merge');
      d.target = { id: t.dataset.box, merge: true };
    } else {
      const after = px >= 0.5;
      t.classList.add(after ? 'drop-after' : 'drop-before');
      d.target = { id: t.dataset.box, after };
    }
  }
  function onBoxDragMove(e) {
    const d = boxDrag;
    if (!d) return;
    d.x = e.clientX;
    d.y = e.clientY;
    if (!d.on) {
      if (Math.hypot(d.x - d.x0, d.y - d.y0) < 6) return;
      startBoxDrag();
    }
    e.preventDefault();
    d.ghost.style.left = (d.x - d.dx) + 'px';
    d.ghost.style.top = (d.y - d.dy) + 'px';
    boxHitTest();
  }
  function boxAutoScroll() {
    const d = boxDrag;
    if (!d || !d.on || !d.scroller) return;
    const r = d.scroller.getBoundingClientRect();
    const edge = 56;
    let dy = 0;
    if (d.y < r.top + edge) dy = -Math.ceil((r.top + edge - d.y) / 4);
    else if (d.y > r.bottom - edge) dy = Math.ceil((d.y - (r.bottom - edge)) / 4);
    if (!dy) return;
    d.scroller.scrollTop += dy;
    boxHitTest();
  }
  function endBoxDrag() {
    document.removeEventListener('pointermove', onBoxDragMove);
    document.removeEventListener('pointerup', onBoxDragEnd);
    document.removeEventListener('pointercancel', onBoxDragCancel);
    if (!boxDrag) return null;
    const d = boxDrag;
    boxDrag = null;
    clearInterval(d.timer);
    if (d.ghost) d.ghost.remove();
    if (d.card) d.card.classList.remove('sb-dragging');
    document.body.classList.remove('box-dragging');
    clearDropMarks();
    return d;
  }
  function onBoxDragCancel() { endBoxDrag(); }
  function onBoxDragEnd() {
    const d = endBoxDrag();
    if (!d || !d.on || !d.target) return;
    if (d.target.merge) mergeBoxes(d.id, d.target.id);
    else moveBox(d.id, d.target.id, d.target.after);
  }
  // Esc lets go of a box being dragged
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && boxDrag) { e.preventDefault(); e.stopImmediatePropagation(); endBoxDrag(); }
  }, true);

  function moveBox(id, targetId, after) {
    const st = boxState();
    if (!st.boxes[id] || !st.boxes[targetId]) return;
    const shown = orderedBoxes(st).map(b => b.id).filter(x => x !== id);
    shown.splice(shown.indexOf(targetId) + (after ? 1 : 0), 0, id);
    const was = st.alpha;
    st.order = shown;
    st.alpha = false;
    boxWrite(st);
    renderLibrarySongList();
    if (was) toast('Your own order now — A–Z puts them back in order');
  }

  function mergeBoxes(fromId, intoId) {
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const a = st.boxes[fromId], b = st.boxes[intoId];
    if (!a || !b || a === b) return;
    const n = a.versions.length;
    const sa = sidesIn(a, lib), sb = sidesIn(b, lib);
    const mixing = (sa.rhythm && sb.poetry) || (sa.poetry && sb.rhythm);
    const ok = confirm('Put “' + a.title + '” into “' + b.title + '”?\n\n'
      + (n === 1 ? 'It becomes a version' : 'Its ' + n + ' versions become versions') + ' of “' + b.title + '”. '
      + (mixing ? 'The box will hold rhythms and poems together: opening it puts the rhythm on the Rhythm side and the poem on the Poetry side. ' : '')
      + 'Open still opens “' + b.title + '”’s lead version. Expand → Move out takes any version out again.');
    if (!ok) return;
    b.versions = b.versions.concat(a.versions);
    if (!b.composer && a.composer) b.composer = a.composer;
    dropBox(st, fromId);
    boxWrite(st);
    renderLibrarySongList();
    toast('“' + a.title + '” is in “' + b.title + '” now');
  }

  /* ==================================================================
     EXPAND: one box, its name and by-line, every version
     ================================================================== */
  let expandedBox = null;
  function expandBox(bid) {
    expandedBox = bid;
    $box('box-add-panel').hidden = true;
    $box('box-add-btn').setAttribute('aria-expanded', 'false');
    $box('box-add-find').value = '';
    renderBoxExpand();
    openSheet('box-sheet');
  }

  function versionNote(kind, lib, id) {
    const what = songSide(lib[id]) === 'rhythm' ? 'rhythm' : 'poem';
    if (kind === 'book') return 'From your teacher’s book “' + lib[id].book + '”: it stays as it was sent, and leaves when the book is put back. Save as… makes your own copy — it joins this box.';
    if (kind === 'shared') return 'Shared with you: this ' + what + ' stays as it was sent. Save as… keeps your own copy with your changes — it joins this box.';
    return '';
  }
  const LOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  const STAR_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.85 5.95 6.5.85-4.75 4.5 1.2 6.45L12 17.4l-5.8 3.15 1.2-6.45-4.75-4.5 6.5-.85z"/></svg>';
  function versionDate(lib, id) {
    const r = lib[id];
    const t = r.receivedAt || r.updatedAt || r.createdAt || 0;
    if (!t) return '';
    try { return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; }
  }
  function smallBoxBtn(text, title, fn, cls) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lib-action-btn' + (cls ? ' ' + cls : '');
    b.innerHTML = text;
    b.title = title;
    b.setAttribute('aria-label', title);
    b.addEventListener('click', fn);
    return b;
  }
  function sideBadge(side) {
    const badge = document.createElement('span');
    badge.className = 'side-badge ' + (side === 'rhythm' ? 'badge-rhythm' : 'badge-poetry');
    badge.textContent = side === 'rhythm' ? 'Rhythm' : 'Poetry';
    return badge;
  }

  function renderBoxExpand() {
    if (!expandedBox) return;
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const b = st.boxes[expandedBox];
    if (!b) { expandedBox = null; closeSheet('box-sheet'); return; }
    $box('box-sheet-title').textContent = b.title;
    const name = $box('box-name'), comp = $box('box-composer');
    if (document.activeElement !== name) name.value = b.title;
    if (document.activeElement !== comp) comp.value = b.composer || '';
    const anyKept = b.versions.some(id => keptAsSent(lib, id));
    const note = $box('box-name-note');
    note.hidden = !anyKept;
    note.textContent = anyKept ? 'This is the box’s name. Your own versions take a new name with it; a shared one keeps its own.' : '';
    const n = b.versions.length;
    const sides = sidesIn(b, lib);
    $box('box-versions-title').textContent = (n === 1 ? 'One version' : n + ' versions')
      + (sides.rhythm && sides.poetry ? ' — rhythms and poems together' : '');

    const wrap = $box('box-versions');
    wrap.innerHTML = '';
    versionsInOrder(b, lib).forEach(id => {
      const rec = lib[id];
      const kind = boxKind(lib, id);
      const side = songSide(rec);
      const isLead = id === b.lead;
      const isCurrent = id === currentSongIds[side];
      const onScreen = isCurrent && side === currentMode;
      const row = document.createElement('div');
      row.className = 'bv-row s-' + side + (isLead ? ' is-lead' : '') + (onScreen ? ' is-open' : '') + (keptAsSent(lib, id) ? ' is-kept' : '');
      // the lead: ★ — the one Open opens
      const star = document.createElement('button');
      star.type = 'button';
      star.className = 'bv-star';
      star.innerHTML = STAR_ICON;
      star.setAttribute('aria-pressed', String(isLead));
      star.title = isLead ? 'The lead version — Open opens this one' : 'Make this the lead version, the one Open opens';
      star.setAttribute('aria-label', star.title);
      if (n === 1) star.disabled = true;
      star.addEventListener('click', () => setBoxLead(b.id, id));

      const main = document.createElement('div');
      main.className = 'bv-main';
      const t = document.createElement('div');
      t.className = 'bv-title';
      const tt = document.createElement('span');
      tt.textContent = boxTitleOf(lib, id);
      t.appendChild(tt);
      if (kind !== 'mine') t.appendChild(kindTag(kind, kind === 'book' ? 'Teacher' : null));
      if (isLead && n > 1) {
        const lt = document.createElement('span');
        lt.className = 'bv-lead-tag';
        lt.textContent = 'Lead';
        t.appendChild(lt);
      }
      if (isCurrent) {
        const ot = document.createElement('span');
        ot.className = 'bv-open-tag';
        ot.textContent = onScreen ? 'Open now' : 'Open on the ' + (side === 'rhythm' ? 'Rhythm' : 'Poetry') + ' side';
        t.appendChild(ot);
      }
      const meta = document.createElement('small');
      meta.className = 'bv-meta';
      const date = kind === 'example' ? '' : versionDate(lib, id);
      meta.textContent = songFacts(rec) + (date ? ' · ' + (kind === 'shared' || kind === 'book' ? 'sent ' : 'changed ') + date : '');
      main.appendChild(t);
      main.appendChild(meta);
      if (side === 'poetry') {
        const w = poemText(rec);
        if (w) {
          const p = document.createElement('small');
          p.className = 'bv-words';
          p.textContent = w;
          main.appendChild(p);
        }
      }
      const ln = versionNote(kind, lib, id);
      if (ln) {
        const p = document.createElement('small');
        p.className = 'bv-note';
        p.innerHTML = LOCK_ICON + '<span></span>';
        p.querySelector('span').textContent = ln;
        main.appendChild(p);
      }

      const actions = document.createElement('div');
      actions.className = 'bv-actions';
      const title = boxTitleOf(lib, id);
      /* With auto-save off, the song on screen and the song in the library
         are two things — so, as in the list, Open becomes Reopen. */
      if (onScreen && !autoSaveOn()) {
        actions.appendChild(smallBoxBtn('Reopen', 'Open the saved version again, losing the changes on screen', () => {
          if (hasUnsavedChanges() &&
              !confirm('Reopen “' + title + '” as it was saved?\n\nThe changes you have made since opening it are lost.')) return;
          loadSongById(id);
          closeBoxWindows();
          toast(STORAGE_BLOCKED ? 'Reopened as it was' : 'Reopened as saved');
        }, 'load-btn'));
      } else if (onScreen) {
        const nowBtn = smallBoxBtn('Open now', '“' + title + '” is open', () => closeBoxWindows(), 'is-active');
        actions.appendChild(nowBtn);
      } else {
        actions.appendChild(smallBoxBtn('Open', 'Open “' + title + '”', () => openFromBox(id), 'load-btn'));
      }
      actions.appendChild(smallBoxBtn('Preview', 'A quick look at “' + title + '”', () => openBoxPreview(id)));
      if (!keptAsSent(lib, id)) actions.appendChild(smallBoxBtn('Rename', 'Give this version a new name',
        () => showNewSongModal('rename', { id: id, side: side, title: rec.title })));
      if (n > 1) actions.appendChild(smallBoxBtn('Move out', 'Take this version out of the box, into a box of its own', () => moveOutOfBox(b.id, id)));
      // a book's song leaves with its book (Put back), as in the list
      if (!isShelfSong(rec)) actions.appendChild(smallBoxBtn('&times;', 'Delete this version', () => {
        if (!confirm('Delete “' + title + '”?' + (n > 1 ? '\n\nIt is a version in “' + b.title + '”.' : '') + '\n\nThis cannot be undone.')) return;
        deleteSongById(id);
      }, 'delete-btn-item'));

      row.appendChild(star);
      row.appendChild(sideBadge(side));
      row.appendChild(main);
      row.appendChild(actions);
      wrap.appendChild(row);
    });
    if (!$box('box-add-panel').hidden) renderBoxAddList();
  }

  function setBoxLead(bid, id) {
    const st = boxState();
    const b = st.boxes[bid];
    if (!b || b.lead === id || b.versions.indexOf(id) === -1) return;
    b.lead = id;
    boxWrite(st);
    renderLibrarySongList();
    renderBoxExpand();
    toast('Open opens this version now');
  }

  function moveOutOfBox(bid, id) {
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const b = st.boxes[bid];
    if (!b || b.versions.length < 2) return;
    b.versions = b.versions.filter(x => x !== id);
    if (b.lead === id) b.lead = b.versions[0];
    addBox(st, makeBox(lib, [id]), st.alpha ? { end: true } : { after: bid });
    boxWrite(st);
    renderLibrarySongList();
    renderBoxExpand();
    toast('“' + boxTitleOf(lib, id) + '” has a box of its own now');
  }

  /* A song's title changed here: the record, and the chip if it is open.
     → false when there was no room for it: the old name stays. */
  function setRecordTitle(id, title) {
    const rec = getStoredLibrary()[id];
    if (!rec) return false;
    const side = songSide(rec);
    if (id === currentSongIds[side]) saveCurrentSongToLibrary(undefined, side);
    const ok = writtenHere(id, lib => {
      lib[id].title = title;
      lib[id].updatedAt = Date.now();
      return saveStoredLibrary(lib, { quiet: true, whole: true }) || STORAGE_BLOCKED;
    });
    if (!ok) {
      notice(noRoomTo('save', 'the new name', 'It is still called “' + rec.title + '”.'), 'refused');
      return false;
    }
    closeNotice('refused');
    if (id === currentSongIds[side]) {
      currentSongTitles[side] = title;
      updateSongChip();
    }
    if (STORAGE_BLOCKED) sayHeld(true);
    return true;
  }

  function renameBox(bid, raw) {
    const title = String(raw || '').trim().slice(0, 60);
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const b = st.boxes[bid];
    if (!b) return;
    if (!title) { $box('box-name').value = b.title; return; }
    if (title === b.title) return;
    const was = b.title;
    b.title = title;
    boxWrite(st);
    // the person's own versions named as the box was follow it
    b.versions.forEach(id => { if (!keptAsSent(lib, id) && boxTitleOf(lib, id) === was) setRecordTitle(id, title); });
    renderLibrarySongList();
    renderBoxExpand();
  }
  function setBoxComposer(bid, raw) {
    const st = boxState();
    const b = st.boxes[bid];
    if (!b) return;
    const c = String(raw || '').trim().slice(0, 60);
    if (c === (b.composer || '')) return;
    b.composer = c;
    boxWrite(st);
    renderLibrarySongList();
  }

  /* Add from your library: any rhythm or poem not in this box — this is
     how a rhythm and a poem come to share one. A song kept with other
     versions elsewhere leaves that box for this one. */
  function renderBoxAddList() {
    const list = $box('box-add-list');
    list.innerHTML = '';
    if (!expandedBox) return;
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const here = st.boxes[expandedBox];
    if (!here) return;
    const q = boxFold($box('box-add-find').value.trim());
    const rows = [];
    orderedBoxes(st).forEach(b => {
      if (b.id === here.id) return;
      versionsInOrder(b, lib).forEach(id => {
        if (q && !boxRecordMatches(lib[id], q) && !boxMatchText(b.title, q)) return;
        rows.push({ id, box: b });
      });
    });
    if (!rows.length) {
      const e = document.createElement('div');
      e.className = 'library-empty';
      e.textContent = q ? 'No rhythm or poem is called that.' : 'Everything is in this box already.';
      list.appendChild(e);
      return;
    }
    rows.forEach(({ id, box }) => {
      const kind = boxKind(lib, id);
      const side = songSide(lib[id]);
      const row = document.createElement('div');
      row.className = 'box-add-row';
      const main = document.createElement('div');
      main.className = 'bv-main';
      const t = document.createElement('div');
      t.className = 'bv-title';
      const tt = document.createElement('span');
      tt.textContent = boxTitleOf(lib, id);
      t.appendChild(tt);
      if (kind !== 'mine') t.appendChild(kindTag(kind));
      main.appendChild(t);
      const s = document.createElement('small');
      s.className = 'bv-meta';
      s.textContent = songFacts(lib[id]) + (box.versions.length > 1
        ? ' · a version in “' + box.title + '” (' + box.versions.length + ' versions) — it moves here' : '');
      main.appendChild(s);
      row.appendChild(sideBadge(side));
      row.appendChild(main);
      row.appendChild(smallBoxBtn('Add', 'Make “' + boxTitleOf(lib, id) + '” a version in “' + here.title + '”', () => addToBox(here.id, id), 'load-btn'));
      list.appendChild(row);
    });
  }
  function addToBox(bid, id) {
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const b = st.boxes[bid];
    const from = boxIdOf(st, id);
    if (!b || from === bid) return;
    if (from) {
      const fb = st.boxes[from];
      fb.versions = fb.versions.filter(x => x !== id);
      if (!fb.versions.length) dropBox(st, from);
      else if (fb.lead === id) fb.lead = fb.versions[0];
    }
    b.versions.push(id);
    boxWrite(st);
    renderLibrarySongList();
    renderBoxExpand();
    toast('“' + boxTitleOf(lib, id) + '” is a version in “' + b.title + '” now');
  }

  /* ==================================================================
     PREVIEW: a small floating window over everything. Its inside is this
     app in a frame (?embed=preview — THE PREVIEW WINDOW'S INSIDE, near
     the end of the file) that reads the library and writes nothing.
     ================================================================== */
  const pv = { id: null, ready: false, placed: false };
  const pvWin = () => $box('song-preview');
  const pvFrame = () => $box('sp-frame');
  function pvApi() {
    try { const w = pvFrame().contentWindow; return w && w.RhythmPoetryPreview ? w.RhythmPoetryPreview : null; } catch (e) { return null; }
  }
  function pvUrl() {
    const u = new URL(window.location.href);
    u.hash = '';
    u.search = '?embed=preview';
    return u.toString();
  }
  function placePreview() {
    const win = pvWin();
    const vw = window.innerWidth, vh = window.innerHeight;
    let w, h, x, y;
    if (vw < 640) { w = vw - 16; h = Math.round(vh * 0.58); x = 8; y = vh - h - 8; }
    else { w = Math.min(640, vw - 32); h = Math.min(440, vh - 120); x = vw - w - 24; y = Math.max(16, Math.round((vh - h) / 2) - 20); }
    Object.assign(win.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    pv.placed = true;
  }
  function keepPreviewOnScreen() {
    const win = pvWin();
    const r = win.getBoundingClientRect();
    const vw = window.innerWidth, vh = window.innerHeight;
    win.style.left = Math.min(Math.max(r.left, 8 - r.width + 120), vw - 120) + 'px';
    win.style.top = Math.min(Math.max(r.top, 8), vh - 48) + 'px';
  }
  function openBoxPreview(id) {
    const lib = getStoredLibrary();
    const rec = lib[id];
    if (!rec || EMBEDDED) return;
    const side = songSide(rec);
    const kind = boxKind(lib, id);
    const st = boxState(lib);
    const bid = boxIdOf(st, id);
    const b = bid ? st.boxes[bid] : null;
    $box('sp-title').textContent = boxTitleOf(lib, id);
    $box('sp-sub').textContent = SIDE_WORD[side] + ' · ' + songFacts(rec)
      + (kind !== 'mine' ? ' · ' + BOX_KIND[kind].tag : '')
      + (b && b.versions.length > 1 ? ' · ' + (b.lead === id ? 'lead version' : 'a version') + ' in “' + b.title + '”' : '');
    const win = pvWin();
    win.classList.toggle('s-rhythm', side === 'rhythm');
    win.classList.toggle('s-poetry', side === 'poetry');
    if (!pv.placed) placePreview();
    win.hidden = false;
    keepPreviewOnScreen();
    pv.id = id;
    /* Opened as a file (index.html from the Finder), the browser keeps the
       page out of the frame (file:// pages are each their own origin):
       Preview needs the app at a web address — the site, or a local server. */
    if (window.location.protocol === 'file:') {
      $box('sp-loading').hidden = false;
      $box('sp-loading').textContent = 'Preview works when Rhythm Poetry is opened from a web address (eagleviewmusic.com), not from a file on this computer.';
      return;
    }
    const api = pv.ready ? pvApi() : null;
    if (api) { showInPreview(id); return; }
    $box('sp-loading').hidden = false;
    $box('sp-loading').textContent = 'Opening…';
    const f = pvFrame();
    if (!f.getAttribute('src')) { f.setAttribute('src', pvUrl()); awaitPreview(f); }
  }
  /* Asked again and again rather than told by the frame's load event, which
     waits for the lettering too (see the fonts in index.html). */
  function awaitPreview(f) {
    let tries = 0;
    (function wait() {
      if (!f.getAttribute('src')) return;       // the Library has closed
      if (pvApi()) { pv.ready = true; if (pv.id) showInPreview(pv.id); return; }
      if (++tries < 300) setTimeout(wait, 50);
      else $box('sp-loading').textContent = 'The preview did not open.';
    })();
  }
  function showInPreview(id) {
    const api = pvApi();
    if (!api) return;
    let ok = false;
    const rec = getStoredLibrary()[id];
    try { ok = api.open(id, rec ? JSON.stringify(rec) : undefined); } catch (e) { console.error('Preview:', e); }
    $box('sp-loading').hidden = ok;
    if (!ok) $box('sp-loading').textContent = 'This could not be opened here.';
  }
  function closeBoxPreview() {
    const win = pvWin();
    if (!win || win.hidden) return;
    const api = pvApi();
    if (api) { try { api.stop(); } catch (e) {} }
    win.hidden = true;
    pv.id = null;
  }
  // the frame lets go when the Library closes (it is a whole Rhythm Poetry)
  function unloadBoxPreview() {
    closeBoxPreview();
    const f = pvFrame();
    if (f && f.getAttribute('src')) {
      f.removeAttribute('src');
      try { f.contentWindow.location.replace('about:blank'); } catch (e) {}
    }
    pv.ready = false;
  }

  function wireBoxPreview() {
    const win = pvWin(), f = pvFrame();
    if (!win || !f) return;
    $box('sp-close').addEventListener('click', closeBoxPreview);
    // moved by its title bar
    $box('sp-head').addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('button')) return;
      e.preventDefault();
      const r = win.getBoundingClientRect();
      const dx = e.clientX - r.left, dy = e.clientY - r.top;
      win.classList.add('moving');
      const move = ev => {
        win.style.left = (ev.clientX - dx) + 'px';
        win.style.top = (ev.clientY - dy) + 'px';
        keepPreviewOnScreen();
      };
      const up = () => {
        win.classList.remove('moving');
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        document.removeEventListener('pointercancel', up);
      };
      document.addEventListener('pointermove', move);
      document.addEventListener('pointerup', up);
      document.addEventListener('pointercancel', up);
    });
    // made bigger or smaller by its corner
    const grip = document.createElement('span');
    grip.className = 'sp-size';
    grip.title = 'Drag to make the preview bigger or smaller';
    win.appendChild(grip);
    grip.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.preventDefault();
      const r = win.getBoundingClientRect();
      const x0 = e.clientX, y0 = e.clientY;
      win.classList.add('moving');
      const move = ev => {
        win.style.width = Math.max(300, Math.min(window.innerWidth - r.left - 4, r.width + ev.clientX - x0)) + 'px';
        win.style.height = Math.max(220, Math.min(window.innerHeight - r.top - 4, r.height + ev.clientY - y0)) + 'px';
      };
      const up = () => {
        win.classList.remove('moving');
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        document.removeEventListener('pointercancel', up);
      };
      document.addEventListener('pointermove', move);
      document.addEventListener('pointerup', up);
      document.addEventListener('pointercancel', up);
    });
    // Esc closes the preview first (before the window under it)
    window.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || win.hidden) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      closeBoxPreview();
    }, true);
    window.addEventListener('resize', () => { if (!win.hidden) keepPreviewOnScreen(); });
  }

  /* ---------------- start ---------------- */
  (function wireBoxes() {
    if (EMBEDDED) return;              // a frame (the Music Stand's, a preview): no Library window
    const find = $box('lib-find');
    if (find) {
      find.addEventListener('input', () => renderLibrarySongList());
      find.addEventListener('keydown', e => {
        if (e.key === 'Escape' && find.value) {
          e.preventDefault(); e.stopPropagation();
          find.value = '';
          renderLibrarySongList();
        }
      });
    }
    const seg = $box('lib-view-seg');
    if (seg) seg.addEventListener('click', e => {
      const b = e.target.closest('[data-lib-view]');
      if (b) setBoxView(b.dataset.libView);
    });
    const az = $box('lib-az');
    if (az) az.addEventListener('click', alphabetizeBoxes);
    $box('box-name').addEventListener('change', e => { if (expandedBox) renameBox(expandedBox, e.target.value); });
    $box('box-composer').addEventListener('change', e => { if (expandedBox) setBoxComposer(expandedBox, e.target.value); });
    ['box-name', 'box-composer'].forEach(id => $box(id).addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); }
    }));
    $box('box-add-btn').addEventListener('click', () => {
      const p = $box('box-add-panel');
      p.hidden = !p.hidden;
      $box('box-add-btn').setAttribute('aria-expanded', String(!p.hidden));
      if (!p.hidden) { renderBoxAddList(); setTimeout(() => $box('box-add-find').focus(), 40); }
    });
    $box('box-add-find').addEventListener('input', renderBoxAddList);
    $box('box-add-find').addEventListener('keydown', e => {
      if (e.key === 'Escape' && e.target.value) {
        e.preventDefault(); e.stopPropagation();
        e.target.value = '';
        renderBoxAddList();
      }
    });
    wireBoxPreview();
    /* However a window closes (×, Done, the backdrop, Esc): Expand lets go
       of its box, and the Library takes Expand and the preview with it. */
    const watchClose = (id, fn) => {
      const el = $box(id);
      if (!el) return;
      new MutationObserver(() => { if (!el.classList.contains('show')) fn(); })
        .observe(el, { attributes: true, attributeFilter: ['class'] });
    };
    watchClose('box-sheet', () => { expandedBox = null; });
    watchClose('library-sheet', () => { closeSheet('box-sheet'); unloadBoxPreview(); });
    window.RhythmPoetryBoxes = { closePreview: closeBoxPreview };
  })();

  // --- DOWNLOAD & UPLOAD (JSON IMPORT/EXPORT) & SHARE LINK ---
  function encodeSongToUrl(songData) {
    const jsonStr = JSON.stringify(songData);
    const utf8Bytes = new TextEncoder().encode(jsonStr);
    let binary = '';
    const len = utf8Bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(utf8Bytes[i]);
    }
    return btoa(binary);
  }

  function decodeSongFromUrl(base64Str) {
    // a short link: read before the app opened anything (SHORT LINKS, below)
    if (String(base64Str).charAt(0) === '~') return unpackedLinks[base64Str] || null;
    try {
      const binary = atob(base64Str);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const jsonStr = new TextDecoder().decode(bytes);
      return JSON.parse(jsonStr);
    } catch (e) {
      console.error('Error decoding song from URL:', e);
      return null;
    }
  }

  /* SHORT LINKS (2026-11-05), the way Song Writer and Ostinato Builder make
     them. A song's JSON in plain base64 says the same few words again and
     again, and repeats the whole of the partner song on the other side. Now
     it is deflated first (the browser's own CompressionStream) and written
     in base64url after a '~': #song=~… and #lesson=~…. Nothing about the
     song is left out or rewritten, so it opens exactly as it was.

     Links without the '~' are read as before, and a browser that cannot
     deflate still makes those.

     Deflating runs asynchronously: packSong(data) → a promise of the text
     to put after `song=`. unpackLinks() reads the address's short links
     before anything is opened (INITIALIZATION, at the bottom), so
     decodeSongFromUrl stays synchronous. */
  const unpackedLinks = {};
  const canPack = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';

  async function streamBytes(bytes, stream) {
    return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
  }

  function toBase64Url(bytes) {
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(text) {
    let b = text.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    const binary = atob(b);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  async function packSong(data) {
    if (canPack) {
      try {
        const bytes = new TextEncoder().encode(JSON.stringify(data));
        return '~' + toBase64Url(await streamBytes(bytes, new CompressionStream('deflate')));
      } catch (e) { /* the long form below still works */ }
    }
    return encodeURIComponent(encodeSongToUrl(data));
  }

  // every song or lesson in the address that is a short link: hash, then query
  function shortLinksInAddress() {
    const found = [];
    [window.location.hash, window.location.search].forEach(part => {
      const params = new URLSearchParams(part.replace(/^[#?]/, ''));
      ['song', 'lesson'].forEach(k => {
        const v = params.get(k);
        if (v && v.charAt(0) === '~') found.push(v);
      });
    });
    return found;
  }

  async function unpackLinks() {
    for (const v of shortLinksInAddress()) {
      if (!canPack) continue;
      try {
        const bytes = await streamBytes(fromBase64Url(v.slice(1)), new DecompressionStream('deflate'));
        unpackedLinks[v] = JSON.parse(new TextDecoder().decode(bytes));
      } catch (e) {
        console.error('Could not read link data:', e);   // cut short, most likely: decodeSongFromUrl gives null
      }
    }
  }

  // A promise of the address (SHORT LINKS).
  function generateShareLink(songData) {
    /* In the HASH (#song=, 2026-09-28), as lesson links are: the part
       after # never reaches the server, so a long piece cannot make the
       address too long for it (GitHub Pages refuses past ~8 KB with
       "URI too long", and the app never loads). ?song= links still open. */
    const baseUrl = window.location.origin + window.location.pathname;
    return packSong(songData).then(packed => `${baseUrl}#song=${packed}`);
  }

  /* Through copyToClipboard(), not navigator.clipboard directly. Served
     over plain http on a school network — anything but localhost — the
     Clipboard API is absent rather than merely refused, so writeText
     throws before there is a promise to hang .catch() on and the button
     would do nothing at all, silently. The helper's try/catch covers that
     and falls back to execCommand. */
  function copyShareLink() {
    if (!shareLinkInput || !shareLinkInput.value) return;
    copyToClipboard(shareLinkInput.value).then(ok => {
      if (ok) {
        if (copyShareLinkBtnText) copyShareLinkBtnText.textContent = 'Copied';
        if (shareLinkFeedback) shareLinkFeedback.textContent = 'Link copied to your clipboard.';
        setTimeout(() => {
          if (copyShareLinkBtnText) copyShareLinkBtnText.textContent = 'Copy';
        }, 2500);
      } else {
        shareLinkInput.focus();
        shareLinkInput.select();
        if (shareLinkFeedback) shareLinkFeedback.textContent = 'Select and copy the link above.';
      }
    });
  }

  const lockLayoutOnShare = document.getElementById('lock-layout-on-share');

  /* A song lives on one side, but a link should hand over what the sender
     sees on both: the rhythm they were building alongside their poem, or
     the other way round. The other side's current song rides along as a
     partner, unless it is a built-in song left exactly as it came — the
     recipient has that already. */
  /* From a sandbox, the partner is the other sandbox, whatever that side
     has open: a sandbox link is both sandboxes as they are right now.
     It travels marked as one, so it lands in the recipient's sandbox
     rather than their library. Only from a sandbox (2026-12-27, bug scan
     5): a library piece used to take along whatever scratch work the
     sender's other side had, and it was written over the recipient's. And
     not `asSong`: a sandbox sent with its settings goes as a shared song
     (handleShareCurrentSong), and so does the other one. */
  function partnerForShare(asSong) {
    const other = currentMode === 'rhythm' ? 'poetry' : 'rhythm';
    const fromSandbox = isSandboxId(getCurrentSongId());
    const id = fromSandbox ? SANDBOX_IDS[other] : currentSongIds[other];
    if (isSandboxId(id) && !fromSandbox) return null;
    const song = id ? getStoredLibrary()[id] : null;
    if (!song || songSide(song) !== other) return null;
    const stateKey = other === 'rhythm' ? 'rhythmState' : 'poetryState';
    // as it is on that side's screen, saved or not
    const seen = id === currentSongIds[other] && musicChanged(other)
      ? Object.assign({}, song, buildSongSnapshot(id, song.title, other)) : song;
    const mine = normalizeSong(seen);
    if (isSandboxId(id)) {
      return Object.assign({ title: asSong ? 'Shared Song' : SANDBOX_TITLE, side: other, [stateKey]: mine[stateKey] },
                           asSong ? {} : { sandbox: true });
    }
    if (DEFAULT_SONGS[id]) {
      const stock = normalizeSong(JSON.parse(JSON.stringify(DEFAULT_SONGS[id])));
      if (JSON.stringify(stock[stateKey]) === JSON.stringify(mine[stateKey])) return null;
    }
    return Object.assign({ title: mine.title, side: other, [stateKey]: mine[stateKey] },
                         EVM.shareHeader(song, rawSongKey, rawSongKey(seen)));
  }

  function handleShareCurrentSong() {
    saveCurrentSongToLibrary();
    const songData = buildSongSnapshot(
      'shared', getCurrentSongTitle() || 'Shared Song', currentMode
    );
    delete songData.id;
    /* The song's own id and dates travel with it, so opening the link
       again finds the copy already filed instead of adding another, and a
       newer version replaces an older one. Only when the link holds what
       is saved under that id (see EVM.shareHeader). */
    /* The short way to hand out a controlled copy: one song, plus the room
       it was written in, without going near Set up for students. There is
       no task and no exercise list — just the same vocabulary the sender
       has, and no way to widen it — for that song only: the recipient
       files the settings with it (A PIECE'S OWN LAYOUT) and their own
       stay as they were. (`layoutLocked` is no longer sent: older copies
       of the app stored a locked link's settings as the recipient's own.)

       A sandbox would land in the recipient's sandbox, which is scratch
       work and never locked — so a sandbox sent with its settings goes as
       a shared song instead. */
    const withLayout = !!(lockLayoutOnShare && lockLayoutOnShare.checked);
    if (isSandboxId(getCurrentSongId())) {
      if (withLayout) songData.title = 'Shared Song';
      else songData.sandbox = true;
    } else Object.assign(songData, EVM.shareHeader(
      getStoredLibrary()[getCurrentSongId()], rawSongKey, rawSongKey(songData)));
    if (withLayout) songData.layout = layoutSnapshot();

    const partner = partnerForShare(withLayout);
    if (partner) songData.partner = partner;

    const link = generateShareLink(songData);
    if (shareLinkInput) shareLinkInput.value = '';
    if (shareLinkContainer) shareLinkContainer.hidden = false;
    link.then(address => { if (shareLinkInput) shareLinkInput.value = address; });

    copyToClipboardLater(link).then(ok => {
      if (ok) {
        if (copyShareLinkBtnText) copyShareLinkBtnText.textContent = 'Copied';
        if (shareLinkFeedback) shareLinkFeedback.textContent = 'Link copied to your clipboard.';
        setTimeout(() => {
          if (copyShareLinkBtnText) copyShareLinkBtnText.textContent = 'Copy';
        }, 2500);
      } else {
        shareLinkInput.focus();
        shareLinkInput.select();
        if (shareLinkFeedback) shareLinkFeedback.textContent = 'Select and copy the link above.';
      }
    });
  }

  /* ------------------------------------------------------------------
     STUDENT WORK FOR THE CLASSROOM  (window.RhythmPoetryWork, version 1)

     The Classroom (eagleviewmusic.com/classroom/) opens this app in a
     frame, and its "Send to the Teacher" button asks here for a link to
     what the student has on screen, saved or not. It is an ordinary
     #song= link, made the way Share makes one, with three differences
     so that opening it is safe for the teacher:
       - a fresh id of its own, never the lesson's or a sandbox's: each
         send is filed as its own shared (read-only) song, and opening
         the same link again finds that copy instead of adding another;
       - the title says whose it is: "Exercise 1 — Maya";
       - no layout: opening it must not change the teacher's Layout
         Settings (a layout limits what can be built, never what can be
         seen).
     In a lesson the other side rides along as the partner, but only if
     the student changed it from the teacher's original.
     Nothing here saves, copies or opens anything.

       current()       { title, side } of the song on screen
       link({ name })  a promise of { link, title, item, side, blank }
       startOver()     Clear All: the open lesson back the way the
                       teacher sent it → { ok, count }, or null when no
                       lesson is open (2026-12-01, startLessonOver)
     ------------------------------------------------------------------ */
  function studentWorkLink(opts) {
    const name = String((opts && opts.name) || '').trim().slice(0, 40);
    const tag = t => (name ? t + ' — ' + name : t);
    const side = currentMode;
    const item = (!isSandboxId(getCurrentSongId()) && (getCurrentSongTitle() || '').trim()) ||
      (side === 'rhythm' ? 'Rhythm' : 'Poem');
    const now = Date.now();
    const song = buildSongSnapshot(EVM.newId('work'), tag(item), side);
    song.createdAt = now;
    song.updatedAt = now;

    const other = side === 'rhythm' ? 'poetry' : 'rhythm';
    const otherId = lessonMeta ? currentSongIds[other] : null;
    const stored = otherId ? getStoredLibrary()[otherId] : null;
    if (stored && songSide(stored) === other) {
      const theirs = normalizeSong(JSON.parse(JSON.stringify(stored)));
      const sources = readLessonSources(), original = sources[otherId] || sources[stored.derivedFrom];
      if (songKey(theirs) !== null && (!original || rawSongKey(original) !== rawSongKey(theirs))) {
        const stateKey = other === 'rhythm' ? 'rhythmState' : 'poetryState';
        song.partner = {
          id: EVM.newId('work'), createdAt: now, updatedAt: now,
          title: tag((theirs.title || '').trim() || (other === 'rhythm' ? 'Rhythm' : 'Poem')),
          side: other, [stateKey]: theirs[stateKey]
        };
      }
    }
    return generateShareLink(song).then(link => ({
      link: link, title: song.title, item: item, side: side, blank: songKey(song) === null
    }));
  }

  if (!EMBEDDED) {
    window.RhythmPoetryWork = {
      version: 1,
      current: () => ({
        title: isSandboxId(getCurrentSongId()) ? '' : (getCurrentSongTitle() || '').trim(),
        side: currentMode
      }),
      link: studentWorkLink,
      startOver: () => startLessonOver()
    };
  }

  function showImportExportModal() {
    if (isPlaying || isPaused) stopPlayback();
    saveCurrentSongToLibrary();
    if (uploadStatusMsg) {
      uploadStatusMsg.textContent = '';
      uploadStatusMsg.className = 'status-msg';
    }
    if (shareLinkContainer) shareLinkContainer.hidden = true;
    if (shareLinkFeedback) shareLinkFeedback.textContent = '';
    if (exportFilenameInput) {
      const cleanTitle = (getCurrentSongTitle() || 'rhythm-poetry-library').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      exportFilenameInput.value = cleanTitle ? `${cleanTitle}-backup` : 'rhythm-poetry-backup';
    }
    renderExportSongList();
    openSheet('importExportModal');
  }

  function hideImportExportModal() {
    closeSheet('importExportModal');
    if (jsonFileInput) jsonFileInput.value = '';
    if (shareLinkContainer) shareLinkContainer.hidden = true;
  }

  function renderExportSongList() {
    if (!exportSongList) return;
    const library = getStoredLibrary();
    exportSongList.innerHTML = '';

    const songIds = getSortedSongIds(library);
    if (songIds.length === 0) {
      exportSongList.innerHTML = '<div style="padding: 10px; color: #888; font-size: 13px; text-align: center;">No songs available to export.</div>';
      return;
    }

    songIds.forEach(id => {
      const song = library[id];
      const side = songSide(song);
      const isRhythmSong = side === 'rhythm';
      const targetState = isRhythmSong ? (song.rhythmState || {}) : (song.poetryState || {});
      const num = targetState.timeSignatureNumerator || 4;
      const den = targetState.timeSignatureDenominator || 4;
      const timeSig = `${num}/${den}`;

      const label = document.createElement('label');
      label.className = 'export-song-item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = id;
      checkbox.checked = true;

      const infoDiv = document.createElement('div');
      infoDiv.className = 'export-song-item-info';

      const badge = document.createElement('span');
      badge.className = 'side-badge ' + (isRhythmSong ? 'badge-rhythm' : 'badge-poetry');
      badge.textContent = isRhythmSong ? 'Rhythm' : 'Poetry';
      badge.title = timeSig;

      const title = document.createElement('span');
      title.className = 'export-song-title';
      title.textContent = song.title;

      infoDiv.appendChild(badge);
      infoDiv.appendChild(title);

      label.appendChild(checkbox);
      label.appendChild(infoDiv);
      exportSongList.appendChild(label);
    });
  }

  function setAllExportCheckboxes(checked) {
    if (!exportSongList) return;
    const checkboxes = exportSongList.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = checked);
  }

  function handleExportDownload() {
    if (!exportSongList) return;
    const checkboxes = exportSongList.querySelectorAll('input[type="checkbox"]:checked');

    /* A backup is made from the library, so changes that are only on screen
       would be left out of it, unsaid (2026-12-27; Ostinato Builder's bug 12).
       On either side: the other tab keeps its changes too. */
    const wanted = [...checkboxes].map(b => b.value);
    let leftOut = '';
    [currentMode].concat(SIDES.filter(side => side !== currentMode)).forEach(side => {
      if (wanted.indexOf(currentSongIds[side]) === -1 || !changedOnScreen(getStoredLibrary(), side)) return;
      const name = '“' + (currentSongTitles[side] || 'This song') + '”';
      if (opened[side].shared) {
        leftOut = 'Backup saved. ' + name + ' is in it as it was sent to you, without your changes';
        return;
      }
      let done = false;
      if (confirm(name + ' has changes that are not saved. Save them now, so the backup has them?\n\n'
        + 'OK saves them.\nCancel makes the backup with ' + name + ' as it was last saved.')) {
        done = saveCurrentSongToLibrary(true, side);
        if (done === 'copied') wanted.push(currentSongIds[side]);      // they went into a copy (ANOTHER TAB)
      }
      if (!done) leftOut = 'Backup saved. ' + name + ' is in it as it was last saved, without your changes';
    });
    const library = getStoredLibrary();

    if (wanted.length === 0) {
      toast('Tick at least one song first');
      return;
    }

    const selectedSongs = wanted.filter(id => library[id]).map(id => library[id]);

    const exportData = {
      app: "Eagle View Music Rhythm Poetry 1.0",
      version: 1,
      exportedAt: new Date().toISOString(),
      count: selectedSongs.length,
      songs: selectedSongs
    };
    // the boxes those songs are in, so a restore puts them back together (SONG BOXES)
    const boxes = boxesExportFor(selectedSongs.map(s => s.id));
    if (boxes.length) exportData.boxes = boxes;

    let filename = exportFilenameInput ? exportFilenameInput.value.trim() : 'rhythm-poetry-library';
    if (!filename) filename = 'rhythm-poetry-library';
    if (!filename.endsWith('.json')) filename += '.json';

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = filename;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(url);
    toast(leftOut || 'Backup saved to your downloads', leftOut ? 6000 : 0);
  }

  function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const json = JSON.parse(e.target.result);
        /* A backup, an old export, a raw library, or a Librarian file —
           see EVM.readItems. */
        let importedSongs = EVM.readItems(json, {
          app: 'rhythm-poetry',
          looksLike: v => !!(v.poetryState || v.rhythmState || v.words || v.title)
        });
        const otherApp = importedSongs.otherApp || 0;   // Librarian items meant for another app
        importedSongs = importedSongs.filter(song => song && (song.title || song.poetryState || song.rhythmState || song.words));

        if (importedSongs.length === 0) {
          if (uploadStatusMsg) {
            uploadStatusMsg.textContent = otherApp
              ? 'That file holds work for a different app, not songs.'
              : 'No songs found in that file.';
            uploadStatusMsg.className = 'status-msg error';
          }
          return;
        }

        /* Songs keep their ids and dates, so importing the same file twice
           adds nothing, and a newer copy of a song replaces the older one.
           A file keeps each song as it was there — yours stay yours, shared
           ones stay shared. Blank songs are left out. */
        const library = getStoredLibrary();
        const counts = { added: 0, updated: 0, same: 0, matched: 0, kept: 0, blank: 0 };
        const where = {};      // the file's id → the id here, for its boxes
        importedSongs.forEach(song => {
          const title = (song.title && String(song.title).trim()) ? String(song.title).trim() : 'Imported Song';
          const incoming = normalizeSong(Object.assign({}, song, {
            id: song.id || 'incoming', title: title, side: songSide(song), isCustom: true
          }));
          if (!song.id || isSandboxId(song.id)) delete incoming.id;
          const result = EVM.file(library, incoming, fileOpts(false));
          counts[result.action] = (counts[result.action] || 0) + 1;
          if (song.id && result.id) where[song.id] = result.id;
        });
        const parts = [];
        const something = counts.added + counts.updated;
        if (something && STORAGE_BLOCKED) {
          // here for as long as the page is, so not "added"
          parts.push(something === 1 ? '1 song is in your Library for now' : `${something} songs are in your Library for now`);
        } else {
          if (counts.added) parts.push(`added ${counts.added}`);
          if (counts.updated) parts.push(`updated ${counts.updated}`);
        }
        if (counts.same + counts.matched) parts.push(`${counts.same + counts.matched} already here`);
        if (counts.kept) parts.push(`kept your newer copy of ${counts.kept}`);
        if (counts.blank) parts.push(`skipped ${counts.blank} blank`);

        if (something && !saveStoredLibrary(library, { quiet: true, whole: true }) && !STORAGE_BLOCKED) {
          // no room: none of it is here, so nothing says it is (bug scan 10)
          if (uploadStatusMsg) {
            uploadStatusMsg.textContent = 'There was no room for these songs — the browser storage is full. Nothing was added. ' + MAKE_ROOM;
            uploadStatusMsg.className = 'status-msg error';
          }
          jsonFileInput.value = '';
          return;
        }
        if (something) closeNotice('refused');
        showNewerFromFile(library);
        if (json && Array.isArray(json.boxes)) boxesImportFrom(json.boxes, where);
        renderExportSongList();
        renderLibrarySongList();

        if (uploadStatusMsg) {
          const said = parts.join(', ');
          uploadStatusMsg.textContent = said.charAt(0).toUpperCase() + said.slice(1) + '.'
            + (something && STORAGE_BLOCKED ? ' ' + notKeptWords() : '');
          uploadStatusMsg.className = 'status-msg';
        }

        jsonFileInput.value = '';
      } catch (err) {
        console.error('Error parsing JSON file:', err);
        if (uploadStatusMsg) {
          uploadStatusMsg.textContent = 'That file is not readable as JSON.';
          uploadStatusMsg.className = 'status-msg error';
        }
      }
    };
    reader.readAsText(file);
  }

  /* The file held a newer version of a piece that is open: show it, or the
     next save would put the older one back (2026-12-27, bug scan 11). With
     changes of its own on screen, both are kept (ANOTHER TAB). */
  function showNewerFromFile(library) {
    SIDES.forEach(side => {
      const id = currentSongIds[side], o = opened[side];
      if (!id || !o) return;
      newerInFile[id] = true;
      if (!changedElsewhere(side, asStored(id, library))) { delete newerInFile[id]; return; }
      if (side === currentMode || hasOwnChanges(side)) return;
      // the other side's: opened afresh when it is gone back to
      goesOnSaving[side] = o.autoSave ? id : null;
      opened[side] = null;
      currentSongTitles[side] = library[id].title;
    });
    catchUp();
  }

  function handleResetAllUserData() {
    const confirmed = confirm('Delete every song you have made, put the examples back, and put the layout settings back to everything-on? This cannot be undone.');
    if (!confirmed) return;

    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(ACTIVE_SONG_ID_KEY);
      localStorage.removeItem(BOX_KEY);      // the boxes are made again from the examples

      /* Layout settings go back to everything-on as well. (This was once
         the one way out of a lesson or link that had stored them locked;
         nothing stores a lock now — see loadLayout's REPAIR.) */
      localStorage.removeItem(LAYOUT_KEY);
      layoutNotStored = null;
      held = { lib: {}, sources: {}, mine: {} };
      keepHeldWork();
      notices = [];
      showNotice();
      clearTimeout(autosaveTimer);
      SIDES.forEach(side => { opened[side] = null; goesOnSaving[side] = null; });
      boxesHeld = null;
      loadLayout();
      view.showDots = true;
      view.showMeasureNumbers = true;
      view.showBeatNumbers = false;
      view.showSyllables = true;
      saveViewPrefs();
      syncViewControls();
      applyPolicyToShell();

      currentSongIds.rhythm = null;
      currentSongIds.poetry = null;
      currentSongTitles.rhythm = '';
      currentSongTitles.poetry = '';
      getStoredLibrary();

      loadSongById(ensureSongForSide(currentMode));
      renderLibrarySongList();
      renderExportSongList();

      if (resetStatusMsg) {
        resetStatusMsg.textContent = 'Everything deleted, examples restored.';
        resetStatusMsg.className = 'status-msg';
        setTimeout(() => {
          resetStatusMsg.textContent = '';
          hideImportExportModal();
        }, 1200);
      } else {
        hideImportExportModal();
      }
    } catch (err) {
      console.error('Error resetting user data:', err);
      if (resetStatusMsg) {
        resetStatusMsg.textContent = 'Something went wrong, so not everything was reset. Try again.';
        resetStatusMsg.className = 'status-msg error';
      }
    }
  }

  function checkUrlForSharedSong() {
    let sharedSong = null;
    if (window.location.hash) {
      const hashStr = window.location.hash.startsWith('#') ? window.location.hash.substring(1) : window.location.hash;
      const hashParams = new URLSearchParams(hashStr);
      if (hashParams.has('song')) {
        sharedSong = decodeSongFromUrl(hashParams.get('song'));
      }
    }
    if (!sharedSong) {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has('song')) {
        sharedSong = decodeSongFromUrl(urlParams.get('song'));
      }
    }
    return sharedSong;
  }

  // Mode Toggle: Left is Rhythm, Right is Poetry
  function setMode(mode) {
    if (isPlaying || isPaused) stopPlayback();
    currentMode = mode;
    const isRhythm = mode === 'rhythm';

    document.body.setAttribute('data-side', mode);

    if (rhythmModeBtn) {
      rhythmModeBtn.classList.toggle('active', isRhythm);
      rhythmModeBtn.setAttribute('aria-selected', String(isRhythm));
    }
    if (poetryModeBtn) {
      poetryModeBtn.classList.toggle('active', !isRhythm);
      poetryModeBtn.setAttribute('aria-selected', String(!isRhythm));
    }
    if (rhythmSystemsDropdown && isRhythm) {
      rhythmSystemsDropdown.value = rhythmState.currentRhythmSystem || 'Simplified Kodály';
    }

    updateTimeSignatureDisplay();
    updatePickupToggle();
    updateSongChip();
    applyPolicyToShell();
    render();
  }

  // Give a side something to open when it has no current song.
  function ensureSongForSide(side) {
    const library = getStoredLibrary();
    if (currentSongIds[side] && library[currentSongIds[side]] &&
        songSide(library[currentSongIds[side]]) === side) {
      return currentSongIds[side];
    }
    // Outside a lesson, a side with nothing open opens its sandbox — not
    // a library song that the first edit would quietly change.
    if (!lessonMeta) return ensureSandbox(side);
    /* In a lesson, one of its exercises, and never anything else: it used to
       open an example from the student's own library, and a lesson saves
       every change (2026-12-27, bug scan 14). A side it has nothing for has
       no tab (lessonSides), so there is always one. */
    return getSongIdsBySide(library, side)[0] || null;
  }

  /* The side's sandbox, made on first use: a blank page, the same one
     Clear gives back. */
  function ensureSandbox(side) {
    const id = SANDBOX_IDS[side];
    const library = getStoredLibrary();
    if (!library[id] || songSide(library[id]) !== side) {
      library[id] = freshSandbox(side);
      // (no room for a blank page is no loss: it is said once something is written on it)
      saveStoredLibrary(library, { quiet: !STORAGE_BLOCKED });
    }
    return id;
  }

  function freshSandbox(side) {
    const id = SANDBOX_IDS[side];
    return normalizeSong({
      id: id, title: SANDBOX_TITLE, side: side, isCustom: true, createdAt: Date.now(),
      [side === 'rhythm' ? 'rhythmState' : 'poetryState']: blankStateForSide(side)
    });
  }

  function clearSandbox(side) {
    const library = getStoredLibrary();
    library[SANDBOX_IDS[side]] = freshSandbox(side);
    saveStoredLibrary(library);
    if (currentSongIds[side] !== SANDBOX_IDS[side]) return;
    if (side === currentMode) loadSongById(SANDBOX_IDS[side]);
    else opened[side] = null;          // opened afresh when that side is gone back to
  }

  /* The Clear pill beside the chip. It clears the side on screen and only
     that one: the other side's sandbox is separate work. */
  const sandboxClearBtn = document.getElementById('sandbox-clear-btn');
  if (sandboxClearBtn) {
    sandboxClearBtn.addEventListener('click', () => {
      const side = currentMode;
      if (getCurrentSongId() !== SANDBOX_IDS[side]) return;
      if (!confirm(`Clear the ${side} sandbox and start with a blank page? This cannot be undone.`)) return;
      if (isPlaying || isPaused) stopPlayback();
      clearSandbox(side);
      toast('Sandbox cleared');
    });
  }

  /* Not leaving: each side keeps its piece as it is (WHAT IS OPEN ON EACH
     SIDE). The first time in this tab, it is opened from the library. */
  function switchSide(side) {
    if (!sideAllowed(side) || side === currentMode) return;
    if (isPlaying || isPaused) stopPlayback();
    if (backToSide(side)) return;
    saveCurrentSongToLibrary();
    const targetId = ensureSongForSide(side);
    if (targetId) loadSongById(targetId, { autoSave: goesOnSaving[side] === targetId });
  }

  if (rhythmModeBtn) {
    rhythmModeBtn.addEventListener('click', () => {
      if (currentMode !== 'rhythm') switchSide('rhythm');
    });
  }

  if (poetryModeBtn) {
    poetryModeBtn.addEventListener('click', () => {
      if (currentMode !== 'poetry') switchSide('poetry');
    });
  }

  /* Beat dots, measure numbers, beat numbers and the pickup measure are
     the layout's (LAYOUT SETTINGS, below). Since 2026-12-20 the first
     three are Look → Style's On the page and the pickup is Look → Detail's;
     Look → Size keeps size, scrolling and line length. The dots also have
     a button of their own in the toolbar, because a class turns those on
     and off constantly.

     This is the only hook left here: Detail redraws the pickup row when
     the active song changes underneath it. */
  function updatePickupToggle() {
    renderLayoutPickup();
  }

  // --- Size, overflow and line-length controls ---
  const zoomInBtn = document.getElementById('zoom-in-btn');
  const zoomOutBtn = document.getElementById('zoom-out-btn');
  const zoomResetBtn = document.getElementById('zoom-reset-btn');
  const zoomSlider = document.getElementById('zoom-slider');
  const zoomReadoutValue = document.getElementById('zoom-readout-value');
  const fitModeBtn = document.getElementById('fit-mode-btn');
  const fixedModeBtn = document.getElementById('fixed-mode-btn');
  const sizeModeNote = document.getElementById('size-mode-note');
  const overflowScrollBtn = document.getElementById('overflow-scroll-btn');
  const overflowWrapBtn = document.getElementById('overflow-wrap-btn');
  const mplRow = document.getElementById('mpl-row');
  const lineToolsToggle = document.getElementById('line-tools-toggle');
  const pictureColorDots = document.getElementById('picture-color-dots');

  const ZOOM_MIN = 40, ZOOM_MAX = 300, ZOOM_STEP = 10;

  function updateZoomReadout() {
    if (zoomSlider) zoomSlider.value = view.zoomPct;
    if (zoomReadoutValue) {
      zoomReadoutValue.textContent = view.sizeMode === 'fit'
        ? `${view.zoomPct}% of fit  ·  ${Math.round(appliedScale * 100)}% actual`
        : `${view.zoomPct}%`;
    }
    if (zoomOutBtn) zoomOutBtn.disabled = view.zoomPct <= ZOOM_MIN;
    if (zoomInBtn) zoomInBtn.disabled = view.zoomPct >= ZOOM_MAX;
  }

  function setZoom(pct) {
    view.zoomPct = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, Math.round(pct)));
    saveViewPrefs();
    // wrap mode changes the line breaks as you zoom, so it needs a full render
    if (view.overflow === 'wrap') render();
    else applyZoom();
  }

  if (zoomInBtn) zoomInBtn.addEventListener('click', () => setZoom(view.zoomPct + ZOOM_STEP));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => setZoom(view.zoomPct - ZOOM_STEP));
  if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => setZoom(100));
  if (zoomSlider) zoomSlider.addEventListener('input', () => setZoom(parseInt(zoomSlider.value, 10)));

  function setSizeMode(mode) {
    view.sizeMode = mode;
    // Carry the size across instead of jumping: entering fixed mode keeps
    // whatever is currently on screen.
    if (mode === 'fixed') view.zoomPct = Math.round(appliedScale * 100);
    else view.zoomPct = 100;
    saveViewPrefs();
    syncViewControls();
    render();
  }

  /* Text size is the words alone. The staff's size is untouched; the layout
     pass measures every word, so a bigger word widens its beat and the
     notes are redrawn on the new dot positions — a full render, always. */
  const textSmallerBtn = document.getElementById('text-smaller-btn');
  const textBiggerBtn = document.getElementById('text-bigger-btn');
  const textSizeSlider = document.getElementById('text-size-slider');
  const textSizeValue = document.getElementById('text-size-value');
  const textSizeResetBtn = document.getElementById('text-size-reset-btn');
  const TEXT_MIN = 60, TEXT_MAX = 250, TEXT_STEP = 10;

  function applyTextSize() {
    // from storage or the Music Stand, so never trusted to be in range
    view.textPct = Math.max(TEXT_MIN, Math.min(TEXT_MAX, Math.round(Number(view.textPct)) || 100));
    document.documentElement.style.setProperty('--text-scale', view.textPct / 100);
    if (textSizeSlider) textSizeSlider.value = view.textPct;
    if (textSizeValue) textSizeValue.textContent = `${view.textPct}%`;
    if (textSmallerBtn) textSmallerBtn.disabled = view.textPct <= TEXT_MIN;
    if (textBiggerBtn) textBiggerBtn.disabled = view.textPct >= TEXT_MAX;
  }

  function setTextSize(pct) {
    const next = Math.max(TEXT_MIN, Math.min(TEXT_MAX, Math.round(pct) || 100));
    if (next === view.textPct) return;
    view.textPct = next;
    saveViewPrefs();
    applyTextSize();
    render();
  }

  if (textSmallerBtn) textSmallerBtn.addEventListener('click', () => setTextSize(view.textPct - TEXT_STEP));
  if (textBiggerBtn) textBiggerBtn.addEventListener('click', () => setTextSize(view.textPct + TEXT_STEP));
  if (textSizeResetBtn) textSizeResetBtn.addEventListener('click', () => setTextSize(100));
  if (textSizeSlider) textSizeSlider.addEventListener('input', () => setTextSize(parseInt(textSizeSlider.value, 10)));

  /* Lyric font: the face of the words on the staff, nothing else. Each is
     strong in a different way. A face that has not downloaded yet is
     drawn in its fallback first, so the words are measured again once it
     arrives — otherwise the beats keep the fallback's widths. */
  const LYRIC_FONTS = {
    rounded: { family: "'Nunito', sans-serif",
               note: 'Friendly and round — the app’s own font.' },
    reader:  { family: "'Andika', 'Nunito', sans-serif",
               note: 'Made for beginning readers: the a and g children learn to write, and no letter mistaken for another.' },
    clear:   { family: "'Atkinson Hyperlegible', 'Nunito', sans-serif",
               note: 'Built so every letter stays distinct from across the room — good on a projector.' },
    story:   { family: "'Literata', Georgia, serif",
               note: 'A storybook serif, for words that should read like a poem on the page.' }
  };
  const lyricFontRow = document.getElementById('lyric-font-row');
  const lyricFontNote = document.getElementById('lyric-font-note');

  function applyLyricFont() {
    if (!LYRIC_FONTS[view.lyricFont]) view.lyricFont = 'rounded';
    const font = LYRIC_FONTS[view.lyricFont];
    document.documentElement.style.setProperty('--lyric-font', font.family);
    if (lyricFontRow) {
      lyricFontRow.querySelectorAll('.font-chip').forEach(chip => {
        chip.classList.toggle('active', chip.dataset.font === view.lyricFont);
      });
    }
    if (lyricFontNote) lyricFontNote.textContent = font.note;
  }

  /* `after` runs once the words have been measured again — the Music Stand's
     line-fitting needs the new widths, not the fallback font's. */
  function relayoutWhenLyricFontLoads(after) {
    if (!document.fonts || !document.fonts.load) return;
    const family = LYRIC_FONTS[view.lyricFont].family;
    const wanted = view.lyricFont;
    Promise.all(['600', '700'].map(w => document.fonts.load(`${w} 21px ${family}`)))
      .then(() => {
        if (view.lyricFont !== wanted) return;
        redraw();
        if (typeof after === 'function') after();
      })
      .catch(() => {});
  }

  /* The lettering comes in its own time (index.html), perhaps long after the
     staff is drawn: the words are measured again once it is here, or once
     the word being typed is finished (redraw). */
  const lettering = document.getElementById('lettering');
  if (lettering && lettering.media !== 'all') {
    lettering.addEventListener('load', () => relayoutWhenLyricFontLoads());
  }

  if (lyricFontRow) {
    lyricFontRow.addEventListener('click', (e) => {
      const chip = e.target.closest('.font-chip');
      if (!chip || chip.dataset.font === view.lyricFont) return;
      view.lyricFont = chip.dataset.font;
      saveViewPrefs();
      applyLyricFont();
      render();
      relayoutWhenLyricFontLoads();
    });
  }

  if (fitModeBtn) fitModeBtn.addEventListener('click', () => setSizeMode('fit'));
  if (fixedModeBtn) fixedModeBtn.addEventListener('click', () => setSizeMode('fixed'));

  function setOverflow(mode) {
    view.overflow = mode;
    saveViewPrefs();
    syncViewControls();
    render();
  }
  if (overflowScrollBtn) overflowScrollBtn.addEventListener('click', () => setOverflow('scroll'));
  if (overflowWrapBtn) overflowWrapBtn.addEventListener('click', () => setOverflow('wrap'));

  if (mplRow) {
    mplRow.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      const value = chip.getAttribute('data-mpl');
      view.measuresPerLine = value === 'auto' ? 'auto' : parseInt(value, 10);
      saveViewPrefs();
      syncViewControls();
      render();
    });
  }

  /* Light up while it plays: Notes · Dots · Both · Off (2026-11-30, Song
     Writer's one choice — two switches until then). Still the same two view
     prefs, lightNotes and lightBeats, so nothing stored changes and the
     Music Stand's View reaches them as before. With the dots hidden there is
     no box of circles to light, so Dots and Both wait for them. */
  const lightSeg = document.getElementById('light-seg');
  const LIGHTS = { notes: [true, false], dots: [false, true], both: [true, true], off: [false, false] };
  function lightValue() {
    return view.lightNotes ? (view.lightBeats ? 'both' : 'notes') : (view.lightBeats ? 'dots' : 'off');
  }
  if (lightSeg) {
    lightSeg.addEventListener('click', (e) => {
      const b = e.target.closest('.seg-btn');
      if (!b || b.disabled || !LIGHTS[b.dataset.light]) return;
      [view.lightNotes, view.lightBeats] = LIGHTS[b.dataset.light];
      saveViewPrefs();
      syncViewControls();
    });
  }

  const followToggle = document.getElementById('follow-toggle');
  if (followToggle) {
    followToggle.addEventListener('click', () => {
      view.followPlayback = !view.followPlayback;
      followToggle.classList.toggle('active', view.followPlayback);
      saveViewPrefs();
    });
  }

  if (lineToolsToggle) {
    lineToolsToggle.addEventListener('click', () => {
      view.showLineTools = !view.showLineTools;
      lineToolsToggle.classList.toggle('active', view.showLineTools);
      document.body.classList.toggle('hide-line-tools', !view.showLineTools);
      saveViewPrefs();
    });
  }

  if (pictureColorDots) {
    pictureColorDots.addEventListener('change', () => {
      view.colorDotsInPicture = pictureColorDots.checked;
      saveViewPrefs();
    });
  }

  /* The Syllables switch (SYLLABLES), and what goes with it. In a lesson and
     with a locked piece the switch is not there. The stylesheet closes up
     the bar lines, and on the Rhythm side takes away the settings that have
     nothing left to change: the lyric font, and the text size unless the
     beat numbers, which it sizes too, are on. */
  const syllablesToggle = document.getElementById('syllables-toggle');
  function syncSyllables() {
    const on = !!view.showSyllables;
    document.body.classList.toggle('no-syllables', !on);
    document.body.classList.toggle('no-beat-numbers', !view.showBeatNumbers);
    if (syllablesToggle) syllablesToggle.classList.toggle('active', on);
    showHide(document.getElementById('syllables-row'), layoutEditable() && !policy);
    // the row in Look (the toolbar's dropdown until 2026-11-30); .rhythm-only keeps it off the Poetry side
    showHide(document.getElementById('counting-row'), on && systemsOffered().length > 1);
  }
  if (syllablesToggle) {
    syllablesToggle.addEventListener('click', () => {
      const pane = document.getElementById('look-style'), tall = pane.offsetHeight;
      view.showSyllables = !view.showSyllables;
      if (!pieceLayoutInMemory) pieceOwnShow = null;     // from here on it is this person's own choice
      saveViewPrefs();
      syncViewControls();
      render();
      // the tab gets no shorter while it is open, so the switch stays under the finger (until syncSoundLook)
      pane.style.minHeight = '';
      pane.style.minHeight = Math.max(tall, pane.offsetHeight) + 'px';
    });
  }

  // Push the stored preferences onto the controls and the page.
  function syncViewControls() {
    if (fitModeBtn) fitModeBtn.classList.toggle('active', view.sizeMode === 'fit');
    if (fixedModeBtn) fixedModeBtn.classList.toggle('active', view.sizeMode === 'fixed');
    if (sizeModeNote) {
      sizeModeNote.textContent = view.sizeMode === 'fit'
        ? 'The staff resizes itself to fill the screen.'
        : 'The staff stays exactly this size, whatever the screen.';
    }

    if (overflowScrollBtn) overflowScrollBtn.classList.toggle('active', view.overflow === 'scroll');
    if (overflowWrapBtn) overflowWrapBtn.classList.toggle('active', view.overflow === 'wrap');

    if (mplRow) {
      mplRow.querySelectorAll('.chip').forEach(chip => {
        chip.classList.toggle('active', String(view.measuresPerLine) === chip.getAttribute('data-mpl'));
      });
    }

    if (lineToolsToggle) lineToolsToggle.classList.toggle('active', view.showLineTools);
    syncSyllables();
    if (followToggle) followToggle.classList.toggle('active', view.followPlayback);
    if (lightSeg) {
      const lit = lightValue();
      lightSeg.querySelectorAll('.seg-btn').forEach(b => {
        const on = b.dataset.light === lit;
        b.classList.toggle('active', on);
        b.setAttribute('aria-checked', String(on));
        b.disabled = !view.showDots && (b.dataset.light === 'dots' || b.dataset.light === 'both');
      });
    }
    if (pictureColorDots) pictureColorDots.checked = view.colorDotsInPicture;

    document.body.classList.toggle('light-beats', !!view.lightBeats);
    document.body.classList.toggle('light-notes', !!view.lightNotes);

    document.body.classList.toggle('hide-measure-numbers', !view.showMeasureNumbers);
    document.body.classList.toggle('hide-line-tools', !view.showLineTools);
    syncDotsToggle();
    updateCircleVisibility();

    applyTextSize();
    applyLyricFont();
    updateZoomReadout();
    syncFoldNotes();
  }

  /* ---- SOUND / LOOK (2026-11-30, Song Writer's): one button, two tabs ----
     The tab last used is remembered (view.slTab). A lesson that leaves out
     the Sound options takes the Sound tab. One tab left: the tabs go.
     None: only How this works is left, at the popover's foot.

     LOOK'S THREE TABS (2026-12-20, the user's design — Look ran in three
     columns until then, and Options and a Layout settings sheet stood
     apart). Each is offered while it has something in it:
       Size    a lesson's Look options ('view')
       Style   the same; the counting system keeps the rule it had on the
               toolbar (the lesson's systems), so it can hold Style open by
               itself on the Rhythm side; On the page's dots and numbers
               are the layout's, and go with a locked one
       Detail  the layout itself — it goes with a locked layout (a
               lesson's, a shared piece's), as the way in to the Layout
               settings sheet did
     One of them left: its tab row goes. The one last used is remembered
     (view.lookTab). */
  const LOOK_TABS = ['size', 'style', 'detail'];
  function countingOffered() { return currentMode === 'rhythm' && view.showSyllables && systemsOffered().length > 1; }
  function soundTabAllowed() { return shellAllows('sound'); }
  function lookTabsOffered() {
    const looks = shellAllows('view'), own = layoutEditable();
    return LOOK_TABS.filter(t =>
      t === 'size' ? looks : t === 'style' ? (looks || own || countingOffered()) : own);
  }
  function lookTabAllowed() { return lookTabsOffered().length > 0; }
  function slTab() {
    const sound = soundTabAllowed(), look = lookTabAllowed();
    if (view.slTab === 'sound') return (sound || !look) ? 'sound' : 'look';
    return (look || !sound) ? 'look' : 'sound';
  }
  function lookTab() {
    const offered = lookTabsOffered();
    return offered.indexOf(view.lookTab) !== -1 ? view.lookTab : (offered[0] || 'size');
  }
  function syncSoundLook() {
    const sound = soundTabAllowed(), look = lookTabAllowed();
    const tab = (sound || look) ? slTab() : null;
    const offered = lookTabsOffered();
    const sub = tab === 'look' ? lookTab() : null;
    const tabs = document.getElementById('sl-tabs');
    if (tabs) {
      tabs.querySelectorAll('.seg-btn').forEach(b => {
        const on = b.dataset.sl === tab;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      tabs.classList.toggle('single', !(sound && look));
    }
    const lookTabs = document.getElementById('look-tabs');
    const subTabs = tab === 'look' && offered.length > 1;
    if (lookTabs) {
      lookTabs.querySelectorAll('.seg-btn').forEach(b => {
        const on = b.dataset.look === sub;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
        b.hidden = offered.indexOf(b.dataset.look) === -1;
      });
      lookTabs.classList.toggle('single', !subTabs);
    }
    const head = document.getElementById('sl-head');
    if (head) head.classList.toggle('empty', !(sound && look) && !subTabs);
    const soundPane = document.getElementById('sound-pane');
    const lookPane = document.getElementById('look-pane');
    if (soundPane) soundPane.hidden = tab !== 'sound';
    if (lookPane) lookPane.hidden = tab !== 'look';
    LOOK_TABS.forEach(t => {
      const pane = document.getElementById('look-' + t);
      if (!pane) return;
      pane.hidden = t !== sub;
      pane.style.minHeight = '';
    });
    /* On the page's first three are the layout's: with a locked one, what
       shows is the lesson's or the piece's to say (the beat-dot button
       aside). The line split buttons under them are a Look option. */
    showHide(document.getElementById('look-page-title'), layoutEditable() || shellAllows('view'));
    showHide(document.getElementById('layout-show'), layoutEditable());
    const pop = document.getElementById('soundlook-popover');
    // a lesson that leaves Look only its counting system, or nothing but the help: one narrow column
    if (pop) pop.classList.toggle('one-col', !tab || (sub === 'style' && offered.length === 1 && !shellAllows('view')));
    if (pop) pop.classList.toggle('help-only', !tab);
    if (tab === 'look') renderLayoutShow();
    if (sub === 'detail') renderLookDetail();
    syncViewControls();
  }
  function placeSoundLook() {
    const pop = document.getElementById('soundlook-popover');
    const btn = document.getElementById('soundlook-btn');
    if (!pop || !btn || !pop.classList.contains('show')) return;
    pop.scrollTop = 0;
    positionPopover(btn, pop);
  }
  const slTabsEl = document.getElementById('sl-tabs');
  if (slTabsEl) {
    slTabsEl.addEventListener('click', (e) => {
      const b = e.target.closest('.seg-btn');
      if (!b || b.dataset.sl === slTab()) return;
      view.slTab = b.dataset.sl === 'sound' ? 'sound' : 'look';
      saveViewPrefs();
      syncSoundLook();
      placeSoundLook();
    });
  }
  const lookTabsEl = document.getElementById('look-tabs');
  if (lookTabsEl) {
    lookTabsEl.addEventListener('click', (e) => {
      const b = e.target.closest('.seg-btn');
      if (!b || LOOK_TABS.indexOf(b.dataset.look) === -1 || b.dataset.look === lookTab()) return;
      view.lookTab = b.dataset.look;
      saveViewPrefs();
      syncSoundLook();
      placeSoundLook();
    });
  }

  /* ---- notes that fold away (Song Writer's ⓘ, the user's design) ----
     An explaining note ends with a small ⓘ: a tap folds the note into it, a
     tap on the folded ⓘ opens it again, and a mouse resting on it shows the
     note. Each remembers, on this device (view.foldedNotes). Capture, so it
     runs although the popover keeps its clicks to itself. */
  function syncFoldNotes() {
    const folded = view.foldedNotes || {};
    document.querySelectorAll('.fold-note[data-note]').forEach(n => {
      const on = !!folded[n.dataset.note];
      n.classList.toggle('folded', on);
      const b = n.querySelector('.note-i');
      const text = n.querySelector('.fold-text');
      const plain = text ? text.textContent.replace(/\s+/g, ' ').trim() : '';
      if (b) {
        b.title = on ? plain : 'Fold this note away';
        b.setAttribute('aria-label', on ? 'Show the note: ' + plain : 'Fold this note away');
      }
    });
  }
  document.addEventListener('click', (e) => {
    const b = e.target && e.target.closest ? e.target.closest('.fold-note .note-i') : null;
    if (!b) return;
    const id = b.closest('.fold-note').dataset.note;
    const f = Object.assign({}, view.foldedNotes || {});
    if (f[id]) delete f[id]; else f[id] = true;
    view.foldedNotes = f;
    saveViewPrefs();
    syncFoldNotes();
  }, true);

  // --- Present mode ---
  const presentBtn = document.getElementById('present-btn');
  const presentExitBtn = document.getElementById('present-exit-btn');
  const presentPlayBtn = document.getElementById('present-play-btn');

  function setPresentMode(on) {
    if (on && !shellAllows('present')) return;
    presentMode = !!on;
    // present mode shows the layout the user built — it does not invent one
    document.body.classList.toggle('present-mode', presentMode);
    closeAllPopovers();
    presentFullScreen(presentMode);
    requestAnimationFrame(() => render());
  }

  /* True full screen for present mode, as the Music Stand does it. Never
     from inside a frame (the page around it owns the screen), and a browser
     that says no just leaves present mode filling the window. Leaving full
     screen with the browser's own Esc leaves present mode too. */
  function presentFullScreen(on) {
    if (EMBEDDED || document.documentElement.classList.contains('in-iframe')) return;
    const root = document.documentElement;
    const current = document.fullscreenElement || document.webkitFullscreenElement;
    try {
      if (on && !current) {
        const go = root.requestFullscreen || root.webkitRequestFullscreen;
        const p = go && go.call(root);
        if (p && p.catch) p.catch(() => {});
      } else if (!on && current) {
        const leave = document.exitFullscreen || document.webkitExitFullscreen;
        const p = leave && leave.call(document);
        if (p && p.catch) p.catch(() => {});
      }
    } catch (e) {}
  }
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(type => {
    document.addEventListener(type, () => {
      const current = document.fullscreenElement || document.webkitFullscreenElement;
      if (!current && presentMode) setPresentMode(false);
    });
  });

  if (presentBtn) presentBtn.addEventListener('click', () => setPresentMode(true));
  if (presentExitBtn) presentExitBtn.addEventListener('click', () => setPresentMode(false));
  if (presentPlayBtn) {
    presentPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isPlaying) stopPlayback();
      else if (isPaused) resumePlayback();
      else startPlayback();
    });
  }

  // --- Help ---
  const helpBtn = document.getElementById('help-btn');
  if (helpBtn) {
    helpBtn.addEventListener('click', () => {
      const note = document.getElementById('help-side-note');
      if (note) {
        note.innerHTML = currentMode === 'rhythm'
          ? '<b>You are on the Rhythm side.</b> Build a pattern from the dots and the app prints the notation' + (view.showSyllables ? ' and the counting syllables' : '') + ' underneath. Rhythms and poems are saved separately.'
          : '<b>You are on the Poetry side.</b> Write your words, then tap the dots to place each syllable on the beat. Rhythms and poems are saved separately.';
      }
      openSheet('help-sheet');
    });
  }

  // Time Signature Controls
  /* Setup's meter buttons (2026-11-30; the toolbar tile's two numerals until
     then — the top one walked this family's meters, the bottom one swapped
     the family). A button goes straight to its meter and does to the piece
     exactly what those taps did: inside a family only the numeral changes;
     across, the rhythm's beats are re-cut for the other family and the
     Poetry side's words re-flow through the canonical grid, as before.

     THERE AND BACK (2026-12-27; Ostinato Builder's bug 19). A change can
     leave things behind: the last bar is filled up with beats nobody wrote,
     and across the families sixteenths, chains and a third eighth are cut
     away. So each side remembers the piece as it was before the first
     change (meterTrips), and as long as nobody has written in it since,
     the next meter is worked out from that: going back gives the piece you
     started with. Written in since, it is worked out from what is on
     screen, without the beats that only filled the bar and are still
     empty. Only while the piece is open: opening one forgets it.

     The beats that fill a bar are rests. (They were eighth notes, as in a
     bar added with +, so 4/4 → 3/4 put four notes in that nobody wrote.) */
  const meterTrips = { rhythm: null, poetry: null };
  const METER_FIELDS = ['beats', 'words', 'rawLyrics', 'canonical12', 'beatSubdivisions', 'tuplets', 'tupletCells',
    'linkedBeats', 'barTies', 'syncopation', 'syncopationStates',
    'hasPickupMeasure', 'timeSignatureNumerator', 'timeSignatureDenominator'];

  function meterPicture(state) {
    const out = {};
    METER_FIELDS.forEach(k => { if (state[k] !== undefined) out[k] = JSON.parse(JSON.stringify(state[k])); });
    return out;
  }
  // (an empty list and one never made are the same thing)
  function meterKey(pic) {
    const out = {};
    Object.keys(pic).forEach(k => {
      const v = pic[k];
      if (v && typeof v === 'object' && !Object.keys(v).length) return;
      out[k] = v;
    });
    return stableStringify(out);
  }
  function beatsHeld(pic) { return pic.beats ? pic.beats.length : Math.ceil((pic.canonical12 || []).length / 12); }

  // up to the last note, the last beat divided, or the end of the last chain or triplet
  function beatsWrittenIn(pic) {
    let last = 0;
    if (pic.beats) pic.beats.forEach((b, i) => { if (b.some(Boolean)) last = i + 1; });
    else (pic.canonical12 || []).forEach((w, i) => { if (w && w !== '-') last = Math.floor(i / 12) + 1; });
    [pic.linkedBeats, pic.barTies].forEach(list => Object.keys(list || {}).forEach(k => {
      if (list[k] && Number(k) + 1 < beatsHeld(pic)) last = Math.max(last, Number(k) + 2);
    }));
    Object.keys(pic.beatSubdivisions || {}).forEach(k => { if (Number(k) < beatsHeld(pic)) last = Math.max(last, Number(k) + 1); });
    Object.keys(pic.tuplets || {}).forEach(k => { last = Math.max(last, Number(k) + (pic.tuplets[k].beats || 1)); });
    return last;
  }

  function cutToBeats(pic, n) {
    if (n >= beatsHeld(pic)) return pic;
    if (pic.beats) pic.beats.length = n;
    else {
      pic.canonical12.length = n * 12;
      pic.words = fromCanonical12(pic.canonical12, pic);
    }
    [['beatSubdivisions', n], ['tuplets', n], ['tupletCells', n], ['linkedBeats', n - 1], ['barTies', n - 1]].forEach(([k, from]) => {
      Object.keys(pic[k] || {}).forEach(b => { if (Number(b) >= from) delete pic[k][b]; });
    });
    return pic;
  }

  // what the next change starts from: the piece itself, not what the last change made of it
  function beforeMeterChange(state, trip) {
    const now = meterPicture(state);
    if (!trip) return now;
    if (trip.key === meterKey(now)) return JSON.parse(JSON.stringify(trip.from));
    const same = trip.left.timeSignatureNumerator === now.timeSignatureNumerator
      && trip.left.timeSignatureDenominator === now.timeSignatureDenominator
      && trip.left.hasPickupMeasure === now.hasPickupMeasure
      && beatsHeld(trip.left) === beatsHeld(now);       // nobody has added or taken a bar
    return same ? cutToBeats(now, Math.max(1, beatsHeld(trip.from), beatsWrittenIn(now))) : now;
  }

  function setMeter(num, den) {
    if (meterIsFixed() || meterCycle(den).indexOf(num) === -1) return;
    const activeState = getActiveState();
    if (activeState.timeSignatureNumerator === num && activeState.timeSignatureDenominator === den) return;
    const from = beforeMeterChange(activeState, meterTrips[currentMode]);
    METER_FIELDS.forEach(k => {
      if (from[k] !== undefined) activeState[k] = JSON.parse(JSON.stringify(from[k]));
      else delete activeState[k];
    });
    if (activeState.timeSignatureDenominator !== den) {
      if (currentMode === 'poetry') {
        const dots = {};
        for (let b = 0; b < beatCount(poetryState); b++) dots[b] = getBeatSubdivision(b, poetryState);
        poetryState.timeSignatureDenominator = den;
        poetryState.timeSignatureNumerator = num;
        poetryState.linkedBeats = {};
        poetryState.barTies = {};
        recutBeats(b => dots[b]);
      } else {
        rhythmState.timeSignatureDenominator = den;
        rhythmState.timeSignatureNumerator = num;
        rhythmState.beatSubdivisions = {};
        rhythmState.linkedBeats = {};
        rhythmState.barTies = {};
        rhythmState.beats = den === 8
          ? rhythmState.beats.map(b => [b[0] ?? true, b[1] ?? true, false])
          : rhythmState.beats.map(b => [b[0] ?? true, b[1] ?? true]);
      }
    } else {
      activeState.timeSignatureNumerator = num;
    }
    if (currentMode === 'rhythm') {
      const lead = rhythmState.hasPickupMeasure ? 1 : 0;
      const slots = den === 8 ? 3 : 2, bar = getLayoutConfig().beatsPerMeasure;
      while ((rhythmState.beats.length - lead) % bar || rhythmState.beats.length <= lead) {
        rhythmState.beats.push(new Array(slots).fill(false));
      }
    }
    updateTimeSignatureDisplay();
    render();
    const left = meterPicture(activeState);
    meterTrips[currentMode] = { from: from, left: left, key: meterKey(left) };
    if (currentMode === 'poetry') sayWaiting();
  }

  const meterSeg = document.getElementById('meter-seg');
  if (meterSeg) {
    meterSeg.addEventListener('click', (e) => {
      const b = e.target.closest('.meter-btn');
      if (b) setMeter(Number(b.dataset.num), Number(b.dataset.den));
    });
  }

  // BPM Control
  /* The typed tempo. Built to survive a touch screen — a smart board
     especially — where three things went wrong:
       - a tap inside the box is also a click on the button around it,
         which used to throw the box away and open a fresh one;
       - an on-screen keyboard's Done often hides the keyboard without
         ever leaving the box, so a tempo applied only on blur never landed;
       - the hover slider could open under the same tap and fight it.
     So a number is taken as soon as it is a real tempo, the box closes on
     Enter, on blur, or on a tap anywhere else, and closing only ever
     happens once. */
  let bpmSaveTimer = null;

  function typedTempo(raw) {
    const n = parseInt(raw, 10);
    if (isNaN(n) || n < TEMPO_MIN || n > TEMPO_MAX) return null;
    // A lesson can narrow this to a range; without one it is the
    // TEMPO_MIN-TEMPO_MAX all three apps share.
    return clampTempo(n);
  }

  if (bpmButton) {
    bpmButton.addEventListener('click', (e) => {
      if (tempoLocked()) return;
      if (bpmButton.querySelector('.bpm-input')) return;   // already typing

      const activeState = getActiveState();
      const currentBPM = activeState.BPM;
      const input = document.createElement('input');
      input.type = 'number';
      input.inputMode = 'numeric';
      input.min = String(Math.max(TEMPO_MIN, tempoMin()));
      input.max = String(Math.min(TEMPO_MAX, tempoMax()));
      input.value = currentBPM;
      input.className = 'bpm-input';
      input.setAttribute('aria-label', 'Tempo in beats per minute');

      bpmButton.innerHTML = '';
      bpmButton.appendChild(input);
      input.focus();
      input.select();

      let closed = false;
      const close = (keep) => {
        if (closed) return;
        closed = true;
        document.removeEventListener('pointerdown', onOutside, true);
        const typed = keep ? typedTempo(input.value) : null;
        activeState.BPM = typed !== null ? typed : (keep ? activeState.BPM : currentBPM);
        bpmValueSpan.textContent = activeState.BPM;

        // rebuild with both spans so the styled unit label survives editing
        bpmButton.innerHTML = '';
        bpmButton.appendChild(bpmValueSpan);
        bpmButton.appendChild(bpmUnitSpan);
        syncSetup();
        saveCurrentSongToLibrary();
      };
      const onOutside = (ev) => { if (ev.target !== input) close(true); };

      // taken as it is typed, so a keyboard that never leaves the box still sets it
      input.addEventListener('input', () => {
        const typed = typedTempo(input.value);
        if (typed !== null) { activeState.BPM = typed; syncSetup(); }
      });
      input.addEventListener('change', () => {
        const typed = typedTempo(input.value);
        if (typed !== null) activeState.BPM = typed;
      });
      input.addEventListener('blur', () => close(true));
      input.addEventListener('click', (ev) => ev.stopPropagation());
      input.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.keyCode === 13) {
          ev.preventDefault();
          close(true);
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          close(false);
        }
      });
      // after this tap has finished, so the tap that opened the box can't close it
      setTimeout(() => document.addEventListener('pointerdown', onOutside, true), 0);
    });
  }

  /* Setup's − and + (a beat a minute) and its slider (the toolbar's hover
     gauge until 2026-11-30), over the range typing allows. The slider saves
     as it moves as well: a touch drag doesn't always end in 'change'. */
  const bpmDown = document.getElementById('bpm-down');
  const bpmUp = document.getElementById('bpm-up');
  const bpmSlider = document.getElementById('bpm-slider');
  function setTempo(v, now) {
    if (tempoLocked() || isNaN(v)) return;
    const bpm = clampTempo(Math.round(v));
    const activeState = getActiveState();
    if (activeState.BPM === bpm) return;
    activeState.BPM = bpm;
    syncSetup();
    clearTimeout(bpmSaveTimer);
    if (now) saveCurrentSongToLibrary();
    else bpmSaveTimer = setTimeout(saveCurrentSongToLibrary, 250);
  }
  if (bpmDown) bpmDown.addEventListener('click', () => setTempo(getActiveState().BPM - 1, true));
  if (bpmUp) bpmUp.addEventListener('click', () => setTempo(getActiveState().BPM + 1, true));
  if (bpmSlider) {
    bpmSlider.addEventListener('input', () => setTempo(parseInt(bpmSlider.value, 10)));
    bpmSlider.addEventListener('change', () => { clearTimeout(bpmSaveTimer); saveCurrentSongToLibrary(); });
  }

  // Play button
  const playButton = document.getElementById('play-button');
  const presentPlay = document.getElementById('present-play-btn');

  /* Both transports show the same state: Song Writer's drawn triangle and
     stop square since 2026-11-30 (the ▶ and ■ characters until then) —
     the class says which shows. `glyph` is kept for the callers. */
  function setPlayGlyph(glyph, cls) {
    [playButton, presentPlay].forEach(b => {
      if (!b) return;
      b.classList.remove('playing', 'paused');
      if (cls) b.classList.add(cls);
      b.setAttribute('aria-label', cls === 'playing' ? 'Stop' : 'Play');
    });
  }

  playButton.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying) stopPlayback();
    else if (isPaused) resumePlayback();
    else startPlayback();
  });

  // Sound Toggle Buttons
  const beatToggle = document.getElementById('beat-toggle');
  const rhythmToggle = document.getElementById('rhythm-toggle');
  const introToggle = document.getElementById('intro-toggle');
  const pitchModeBtn = document.getElementById('pitch-mode-btn');
  const drumModeBtn = document.getElementById('drum-mode-btn');

  beatToggle.addEventListener('click', () => {
    beatEnabled = !beatEnabled;
    beatToggle.classList.toggle('active', beatEnabled);
  });

  rhythmToggle.addEventListener('click', () => {
    rhythmEnabled = !rhythmEnabled;
    rhythmToggle.classList.toggle('active', rhythmEnabled);
  });

  introToggle.addEventListener('click', () => {
    introEnabled = !introEnabled;
    introToggle.classList.toggle('active', introEnabled);
  });

  function setPitchMode(mode) {
    pitchMode = mode;
    if (pitchModeBtn) pitchModeBtn.classList.toggle('active', mode === 'pitch');
    if (drumModeBtn) drumModeBtn.classList.toggle('active', mode === 'drum');
    syncStrengthControl();
  }
  if (pitchModeBtn) pitchModeBtn.addEventListener('click', () => setPitchMode('pitch'));
  if (drumModeBtn) drumModeBtn.addEventListener('click', () => setPitchMode('drum'));

  /* ---- strength ----
     Written out rather than left as a number, because what x2 means
     depends on which sound is playing and the answer should not be a
     thing you have to try. */
  const strengthNote = document.getElementById('strength-note');
  const STRENGTH_WORDS = {
    pitch: ['One voice on every note.',
            'The note, and the octave above it.',
            'The note, and the two octaves above it.'],
    drum:  ['Tom and shaker together.',
            'Tom, shaker and snare.',
            'Tom, shaker, snare and claves.']
  };

  function syncStrengthControl() {
    for (let i = 1; i <= 3; i++) {
      const btn = document.getElementById('strength-' + i + '-btn');
      if (btn) btn.classList.toggle('active', soundStrength === i);
    }
    if (strengthNote) strengthNote.textContent = STRENGTH_WORDS[pitchMode][soundStrength - 1];
  }

  function setSoundStrength(n, opts) {
    n = Math.max(1, Math.min(3, Number(n) || 1));
    if (n === soundStrength) return;
    soundStrength = n;
    syncStrengthControl();
    if (!(opts && opts.quiet)) saveSoundPrefs();
  }

  for (let i = 1; i <= 3; i++) {
    const btn = document.getElementById('strength-' + i + '-btn');
    if (btn) btn.addEventListener('click', () => setSoundStrength(i));
  }
  syncStrengthControl();

  // Copy Visual button
  if (copyVisualBtn) copyVisualBtn.addEventListener('click', captureVisual);

  // Text Editor modal setup
  const textInputModal = document.getElementById('text-input-modal');
  const multiLineInput = document.getElementById('multi-line-input');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const modalSubmitBtn = document.getElementById('modal-submit-btn');
  const modalCopyBtn = document.getElementById('modal-copy-btn');
  const toggleAddBtn = document.getElementById('toggle-add-btn');
  const toggleReplaceBtn = document.getElementById('toggle-replace-btn');

  /* ------------------------------------------------------------------
     REPLACE AND ADD (2026-12-27, bug scan 21): the Write window and the
     phone's Your words, each with its own box.

     The box opens with the whole poem in it, on Replace. Add shows only
     what will be added: the poem is taken out of the box and set aside
     (`aside`), and what was typed after it stays. Replace puts the poem
     back in front. So nothing typed is lost by changing one's mind, and
     what is in the box under Add is what Set to the beat adds. (Until then
     Add put the whole box after the poem, the poem in it too.)

     A text that is not the poem with more after it, because the box was
     emptied first, is all new, and stays in the box.
     ------------------------------------------------------------------ */
  function wordsBox(area, addBtn, replaceBtn) {
    const askedFor = area.placeholder;
    let adding = false;
    let aside = '', gap = '';     // while adding: the text taken out of the box, and the space after it
    let poem = '';                // the poem, as it was last put in the box
    let put = '';                 // everything the app last put in the box
    let emptied = false;          // the person has emptied it, or typed over all of it
    let piece = null;             // whose words these are

    function show() {
      addBtn.classList.toggle('active', adding);
      replaceBtn.classList.toggle('active', !adding);
      const last = poem.split(' ').slice(-3).join(' ');
      area.placeholder = adding && last ? 'New words, to go after “' + last + '”' : askedFor;
    }
    function fill() {
      poem = put = area.value = wordsToText();
      piece = opened.poetry;
      adding = emptied = false;
      aside = gap = '';
      show();
    }

    /* How much of a text is the poem: up to the word where it is most like
       it, so that a word corrected in the box still belongs to it. */
    function endOfPoem(text) {
      const old = poem.split(/\s+/).filter(Boolean), ends = [0], now = [];
      text.replace(/\S+/g, (w, at) => { now.push(w); ends.push(at + w.length); return w; });
      let cost = ends.map((e, j) => j);
      old.forEach((w, i) => {
        const next = [i + 1];
        now.forEach((v, j) => { next.push(Math.min(next[j] + 1, cost[j + 1] + 1, cost[j] + (v === w ? 0 : 1))); });
        cost = next;
      });
      const best = Math.min(...cost);
      return emptied && (best > 0 || now.length === old.length) ? 0 : ends[cost.indexOf(best)];
    }

    function choose(add) {
      if (add === adding) return;
      adding = add;
      const text = area.value;
      if (add) {
        const end = endOfPoem(text);
        aside = text.slice(0, end);
        gap = aside ? text.slice(end).match(/^\s*/)[0] : '';
        area.value = text.slice(end + gap.length);
      } else {
        area.value = aside + (aside && text ? gap || ' ' : gap) + text;
        aside = gap = '';
      }
      show();
    }
    addBtn.addEventListener('click', () => choose(true));
    replaceBtn.addEventListener('click', () => choose(false));
    area.addEventListener('beforeinput', () => {
      if (!adding && area.value && area.selectionStart === 0 && area.selectionEnd === area.value.length) emptied = true;
    });
    area.addEventListener('input', () => { if (!adding && !area.value.trim()) emptied = true; });

    return {
      fill: fill,
      isAdding: () => adding,
      /* The poem may have changed on the page. What is being typed here is
         left alone; the poem in front of it is brought up to date. */
      follow() {
        if (document.activeElement === area) return;
        const now = wordsToText();
        if (piece !== opened.poetry || (!adding && area.value === put)) { fill(); return; }
        if (now === poem) return;
        const rest = area.value.slice(poem.length);
        if (adding) { if (aside === poem) aside = now; }
        else if (area.value.indexOf(poem) === 0 && (!rest || /^\s/.test(rest))) area.value = now + rest;
        poem = now;
        show();
      }
    };
  }
  const writeBox = wordsBox(multiLineInput, toggleAddBtn, toggleReplaceBtn);
  // in the window the next thing is to type (on a phone that would bring the keyboard up over the page)
  [toggleAddBtn, toggleReplaceBtn].forEach(btn => btn.addEventListener('click', () => multiLineInput.focus()));

  function openTextInputModal() {
    writeBox.fill();
    openSheet('text-input-modal');
    setTimeout(() => multiLineInput.focus(), 60);
  }

  function closeTextInputModal() {
    closeSheet('text-input-modal');
  }

  if (textEditorBtn) textEditorBtn.addEventListener('click', openTextInputModal);

  // Copy button functionality
  if (modalCopyBtn) {
    modalCopyBtn.addEventListener('click', async () => {
      const textToCopy = multiLineInput.value;
      const success = await copyToClipboard(textToCopy);
      
      toast(success ? 'Copied to your clipboard' : 'Could not copy');
    });
  }
  
  /* Set to the beat: the poem becomes this text, or grows by it at the end
     (`add`), and its words land on the notes there are, in order. No note
     comes or goes: one that gets no word stays a note, and words that find
     none wait. Only on a page with no note at all, or on a new page nobody
     has touched, do the words bring their own, a dot each: there is nothing
     of anyone's to set them to. */
  function applyLyricsText(text, add) {
    const typed = (text || '').split(/\s+/).filter(w => w && w !== '\\' && !isDash(w));
    if (!typed.length) return false;

    const fresh = pageIsNew();
    poetryState.rawLyrics = add ? wholePoem().concat(typed) : typed;
    if ((fresh || !poetryState.words.some(isNote)) && rhythmEditable()) {
      const notes = fresh ? poetryState.rawLyrics.length : typed.length;
      poetryState.words = poetryState.words.map((w, i) => (i < notes ? ' ' : '-'));
    }
    redistributeLyrics();
    writeGrid();
    saveCurrentSongToLibrary();
    render();
    return true;
  }

  if (modalSubmitBtn) {
    modalSubmitBtn.addEventListener('click', () => {
      applyLyricsText(multiLineInput.value, writeBox.isAdding());
      closeTextInputModal();
      sayWaiting();
    });
  }

  // --- PHONE WRITE PANEL ---
  const writePanel = document.getElementById('write-panel');
  const writePanelToggle = document.getElementById('write-panel-toggle');
  const quickWrite = document.getElementById('quick-write');
  const quickAddBtn = document.getElementById('quick-add-btn');
  const quickReplaceBtn = document.getElementById('quick-replace-btn');
  const quickApplyBtn = document.getElementById('quick-apply-btn');
  const quickBox = quickWrite ? wordsBox(quickWrite, quickAddBtn, quickReplaceBtn) : null;

  function syncQuickWrite() { if (quickBox) quickBox.follow(); }

  if (writePanelToggle && writePanel) {
    writePanelToggle.addEventListener('click', () => {
      const collapsed = writePanel.classList.toggle('collapsed');
      writePanelToggle.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  if (quickApplyBtn) {
    quickApplyBtn.addEventListener('click', () => {
      const set = applyLyricsText(quickWrite.value, quickBox.isAdding());
      if (set) {
        quickWrite.blur();
        quickBox.fill();
      }
      if (!sayWaiting() && set) toast('Words set to the beat');
    });
  }

  // --- MODAL EVENT LISTENERS ---
  if (newSongBtn) newSongBtn.addEventListener('click', () => showNewSongModal('new'));
  if (saveAsBtn) saveAsBtn.addEventListener('click', () => showNewSongModal('saveAs'));
  if (shelfBtn) shelfBtn.addEventListener('click', () => window.EVMShelf && EVMShelf.openSheet());

  function submitTitlePrompt() {
    const value = newSongTitleInput ? newSongTitleInput.value : '';
    if (titlePromptIntent === 'rename') renameSong(value);
    else if (titlePromptIntent === 'saveAs') saveCurrentSongAs(value);
    else createNewSong(value);
  }

  if (confirmNewSongBtn) confirmNewSongBtn.addEventListener('click', submitTitlePrompt);
  if (newSongTitleInput) {
    newSongTitleInput.addEventListener('input', () => {
      if (newSongTitleInput.value.trim().length > 0) newSongTitleInput.classList.remove('input-error');
    });
    newSongTitleInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); submitTitlePrompt(); }
      // only this window: the Library (and a box) under it stay open
      else if (e.key === 'Escape') { e.stopPropagation(); hideNewSongModal(); }
    });
  }

  if (songChip) songChip.addEventListener('click', showManageLibraryModal);

  if (importExportBtn) importExportBtn.addEventListener('click', () => {
    closeSheet('library-sheet');
    showImportExportModal();
  });
  if (uploadJsonBtn && jsonFileInput) {
    uploadJsonBtn.addEventListener('click', () => jsonFileInput.click());
    jsonFileInput.addEventListener('change', handleFileUpload);
  }
  if (selectAllExportBtn) selectAllExportBtn.addEventListener('click', () => setAllExportCheckboxes(true));
  if (deselectAllExportBtn) deselectAllExportBtn.addEventListener('click', () => setAllExportCheckboxes(false));
  if (confirmExportBtn) confirmExportBtn.addEventListener('click', handleExportDownload);
  if (generateShareLinkBtn) generateShareLinkBtn.addEventListener('click', handleShareCurrentSong);
  if (copyShareLinkBtn) copyShareLinkBtn.addEventListener('click', copyShareLink);
  if (resetAllDataBtn) resetAllDataBtn.addEventListener('click', handleResetAllUserData);

  // --- PLAYBACK LOGIC ---

  /* Time is the audio clock. Each sound has a moment on it, worked out
     from one anchor; a timer hands it over a little ahead (LOOKAHEAD) and
     the timed view places it on that moment to the sample. A long poem is
     a lot of timers, and the page is busy while it plays — following the
     words, turning lines — so a note left to fire when its timer did would
     come in late whenever the page was. The lights are timers too, set for
     when each beat is heard.

     Play does not start the instant it is pressed. The sound is made ready
     first (EVMCountIn.prime), and only then is anything counted: on a cold
     start the first click or two used to go out while the sound was still
     waking, and the count stumbled in. */
  const LOOKAHEAD = 0.08;   // seconds: how early a sound is handed to the clock
  const START_GAP = 0.1;    // seconds between the sound being ready and beat one
  let playToken = 0;        // a start still getting ready is dropped if this moves

  function audioNow() { return timedAudio ? timedAudio.raw.currentTime : performance.now() / 1000; }
  function soundAt(time, fn) {
    if (timedAudio && audioContext === timedAudio.ctx) timedAudio.soundAt(time, fn);
    else fn();
  }
  function heard(time) { return timedAudio ? EVMCountIn.heardAt(timedAudio.raw, time) : time * 1000; }

  /* A timer for audio `time`, fired LOOKAHEAD before it so what it sounds
     can be placed exactly; and one for when `time` is heard. */
  function handOver(time, fn) {
    playTimeouts.push(setTimeout(fn, Math.max(0, (time - LOOKAHEAD - audioNow()) * 1000)));
  }
  function whenHeard(time, fn) {
    playTimeouts.push(setTimeout(fn, Math.max(0, heard(time) - performance.now())));
  }

  /* One pass, from `startBeat`, with that beat at audio time `anchor`. The
     next pass is laid down a moment before this one ends and starts
     exactly where it does, so a loop never gains or loses a hair. */
  function schedulePlayback(anchor, startBeat = 0) {
    const activeState = getActiveState();
    const isRhythm = currentMode === 'rhythm';
    const beatSec = 60 / activeState.BPM;
    const totalBeats = notesBoxElements.length;
    if (totalBeats === 0) return;

    if (startBeat >= totalBeats) {
      startBeat = 0;
    }

    const passSec = (totalBeats - startBeat) * beatSec;

    // Schedule BEAT track
    for (let beat = startBeat; beat < totalBeats; beat++) {
      const time = anchor + (beat - startBeat) * beatSec;
      whenHeard(time, () => {
        if (isPlaying) {
          currentPlayPosition = beat;
          highlightNotesBox(beat);
        }
      });
      handOver(time, () => {
        if (isPlaying && beatEnabled) soundAt(time, () => playBrushDrum());
      });
    }

    /* Schedule the RHYTHM track.

       Onsets are read off the same slot maps the notation is drawn from,
       so what is heard and what is printed can never drift apart. Working
       in ticks is what lets a triplet land on thirds of a beat, and it is
       also how a note learns how long it should ring: a half note holds
       for two beats rather than clicking once and stopping. */
    const tickSec = beatSec / beatTicks(activeState);
    const words = isRhythm ? [] : poetryState.words;

    for (const grp of enumerateRhythmGroups(totalBeats)) {
      if (grp.end < startBeat) continue;
      const map = buildSlotMap(grp.start, grp.end, words);
      const groupStartTicks = (grp.start - startBeat) * beatTicks(activeState);
      let offset = 0;

      for (let i = 0; i < map.roles.length; i++) {
        const slotTicks = map.slotTicks[i];
        const at = groupStartTicks + offset;
        offset += slotTicks;
        if (map.roles[i] !== 'note') continue;
        if (at < 0) continue;

        // how long this note rings: on through every slot that holds it
        let heldTicks = slotTicks;
        for (let j = i + 1; j < map.roles.length && map.roles[j] === 'hold'; j++) {
          heldTicks += map.slotTicks[j];
        }
        if (i === map.roles.lastIndexOf('note')) heldTicks += tiedOverTicks(grp.end, words);

        const time = anchor + at * tickSec;
        const holdSec = heldTicks * tickSec;
        handOver(time, () => {
          if (!isPlaying || !rhythmEnabled) return;
          soundAt(time, () => {
            if (pitchMode === 'pitch') playTriangleTone(Math.min(holdSec * 0.92, 3));
            else playPercussion();
          });
        });
      }
    }

    handOver(anchor + passSec - 0.2, () => {
      if (isPlaying) {
        isFirstPlay = false;
        schedulePlayback(anchor + passSec, 0);
      }
    });
  }

  /* The count-in, from audio time `from`: the brush on every beat, with
     the card lighting each number as it is heard. Returns when the music
     now begins. */
  function scheduleCountIn(from, beatSec, n) {
    const times = [];
    for (let i = 0; i < n; i++) {
      const time = from + i * beatSec;
      handOver(time, () => { if (isPlaying) soundAt(time, () => playBrushDrum(true)); });
      times.push(heard(time));
    }
    const end = from + n * beatSec;
    EVMCountIn.run(times, heard(end));
    return end;
  }

  async function startPlayback() {
    initAudioContext();
    const activeState = getActiveState();
    const token = ++playToken;

    isPlaying = true;
    isPaused = false;
    currentPlayPosition = activeState.selectedPlayStartPosition || 0;
    setPlayGlyph('■', 'playing');
    document.body.classList.add('playback-active');
    document.body.classList.remove('playback-paused');

    /* One bar of the meter (two of a bar of two), less the pickup when it
       starts from the top: the pickup comes in on the count's last beat. */
    const fromTop = activeState.selectedPlayStartPosition === null;
    const perBar = getLayoutConfig().beatsPerMeasure;
    let count = 0;
    if (introEnabled && (isFirstPlay || !fromTop)) {
      count = EVMCountIn.beats(perBar);
      if (isFirstPlay && activeState.hasPickupMeasure && fromTop) count -= 1;
    }
    /* The card is up at once, so the room knows a count is coming while
       the sound is still being made ready. */
    if (count > 0) EVMCountIn.open(count, perBar);

    /* With a count-in, a moment longer to get ready: the count has to be
       right from its first click, and a second's wait is worth that. */
    const ready = timedAudio ? await EVMCountIn.prime(timedAudio.raw, { warm: count > 0 ? 0.35 : 0.12 }) : true;
    if (token !== playToken || !isPlaying) return;   // stopped or paused while getting ready
    if (!ready) {
      stopPlayback();
      toast('The sound would not start — press Play again');
      return;
    }
    if (pitchMode !== 'pitch') getKit();   // built now, not on the first note

    let t = audioNow() + START_GAP;
    if (count > 0) t = scheduleCountIn(t, 60 / activeState.BPM, count);
    schedulePlayback(t, currentPlayPosition);
  }

  function pausePlayback() {
    if (!isPlaying) return;
    playToken++;
    hushKit();
    isPlaying = false;
    isPaused = true;
    stopFollowing();
    playTimeouts.forEach(timeout => clearTimeout(timeout));
    playTimeouts = [];
    EVMCountIn.close();
    setPlayGlyph('▶', 'paused');
    document.body.classList.add('playback-paused');
  }

  async function resumePlayback() {
    if (!isPaused) return;
    initAudioContext();
    const token = ++playToken;

    isPlaying = true;
    isPaused = false;
    setPlayGlyph('■', 'playing');
    document.body.classList.add('playback-active');
    document.body.classList.remove('playback-paused');

    const ready = timedAudio ? await EVMCountIn.prime(timedAudio.raw, { warm: 0.12 }) : true;
    if (token !== playToken || !isPlaying) return;
    if (!ready) {
      stopPlayback();
      toast('The sound would not start — press Play again');
      return;
    }
    schedulePlayback(audioNow() + START_GAP, currentPlayPosition);
  }

  function stopPlayback() {
    playToken++;
    hushKit();
    EVMCountIn.close();
    isPlaying = false;
    isPaused = false;
    stopFollowing();
    currentPlayPosition = 0;
    isFirstPlay = true;
    setPlayGlyph('▶', null);
    document.body.classList.remove('playback-active');
    document.body.classList.remove('playback-paused');
    clearHighlights();
    playTimeouts.forEach(timeout => clearTimeout(timeout));
    playTimeouts = [];
    const activeState = getActiveState();
    activeState.selectedPlayStartPosition = null;
    render();
  }

  /*
   * Tapping the background pauses and resumes. Deciding what counts as
   * "background" is the whole trick: this runs on the capture phase, so
   * anything it wrongly claims never reaches its own click handler.
   *
   * Controls that sit on the barlines — add/remove measure, split, rejoin —
   * live outside .group, so listing the chrome and the beat groups was not
   * enough. Anything interactive is excluded outright.
   */
  function isMainScreenClick(target) {
    if (!target) return false;
    if (target.closest('.toolbar, .topbar, .write-panel, .popover, .sheet-backdrop, .present-bar, .notice')) {
      return false;
    }
    if (target.closest('.group')) {
      return false;
    }
    if (target.closest('button, a, input, select, textarea, label, [role="button"]')) {
      return false;
    }
    return true;
  }

  // Tap / click anywhere on the main screen to pause or resume playback
  document.addEventListener('click', (e) => {
    if ((isPlaying || isPaused) && isMainScreenClick(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (isPlaying) {
        pausePlayback();
      } else if (isPaused) {
        resumePlayback();
      }
    }
  }, true);

  // Prevent double-click actions on the main screen during playback or pause
  document.addEventListener('dblclick', (e) => {
    if ((isPlaying || isPaused) && isMainScreenClick(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    }
  }, true);

  // Keyboard: space toggles playback, Esc backs out of whatever is open
  function isTypingPlace(el) {
    if (!el || !el.tagName) return false;
    const tag = el.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
  }

  document.addEventListener('keydown', (e) => {
    /* Anything that is being edited keeps Space for itself. Checking only
       the focused element was not enough: Space in a lyric box moves on to
       the next word, which redraws the staff and removes that box before
       the key reaches here — so focus had already fallen to the page, and
       the next word started the music. The event's own target, a lyric box
       on screen, an open sheet, and a key a field has already claimed all
       count as editing too. */
    const inField = isTypingPlace(e.target) || isTypingPlace(document.activeElement)
      || !!document.querySelector('.word-input') || e.defaultPrevented
      || !!document.querySelector('.sheet-backdrop.show');

    if (e.key === 'Escape') {
      // the top window only: a box's Expand sits over the Library
      const shown = document.querySelectorAll('.sheet-backdrop.show');
      const openSheetEl = shown.length ? shown[shown.length - 1] : null;
      if (openSheetEl) { openSheetEl.classList.remove('show'); return; }
      if (document.querySelector('.popover.show')) { closeAllPopovers(); return; }
      if (presentMode) { setPresentMode(false); return; }
      return;
    }

    if ((e.code === 'Space' || e.key === ' ') && !inField) {
      e.preventDefault();
      if (isPlaying) pausePlayback();
      else if (isPaused) resumePlayback();
      else startPlayback();
    }
  });

  function updateCircleVisibility() {
    document.querySelectorAll('.circles').forEach(box => {
      box.classList.toggle('circles-hidden', !view.showDots);
    });
  }

  /* Move a beat's circles to a new subdivision, keeping the notes where
     they fall in time rather than by index, so a beat keeps its shape as
     it is split finer or folded back. dotAfter: where the note on dot i
     goes. The Poetry side moves its words by it too (recutBeats). */
  const dotAfter = (i, oldSlots, newSlots) => Math.floor((i / oldSlots) * newSlots);

  function remapCells(cells, oldSlots, newSlots) {
    const out = new Array(newSlots).fill(false);
    if (!cells || !cells.length) { out[0] = true; return out; }
    for (let i = 0; i < oldSlots && i < cells.length; i++) {
      if (!cells[i]) continue;
      const j = dotAfter(i, oldSlots, newSlots);
      if (j < newSlots) out[j] = true;
    }
    return out;
  }

  function reshapeBeatCells(beatIndex, oldSlots, newSlots) {
    if (currentMode === 'rhythm') {
      rhythmState.beats[beatIndex] = remapCells(rhythmState.beats[beatIndex], oldSlots, newSlots);
    } else {
      recutBeats(b => (b === beatIndex ? oldSlots : getBeatSubdivision(b, poetryState)));
    }
  }

  /* ---- THERE AND BACK, for + and − (2026-12-27, bug scan 34) ----
     Each press moves the notes to the dots nearest in time (dotAfter), and
     on the way round two of them can land on one: two eighths → triplet →
     six dots → off left a quarter note, and in a poem a word without its
     note. So a beat remembers how it was at each number of dots that button
     has given it, and coming back to one gives that again: the notes, and
     the words on them.

     − ends where it began. That is the plain beat, or its sixteenths if it
     was pressed on those (`from`). + goes there and back by itself. The
     triplet across linked beats keeps the beats under it as they are, so
     its last press always gave them back; it remembers its own dots here.

     It holds for as long as the beat is as the last press of that button
     left it, whatever is done to the rest of the piece. A dot, a word that
     brings or takes a note, EASY, or going from 4/4 to 6/8 makes it another
     beat, and the next press starts from that. If nothing else has changed
     either, a poem comes back word for word (`words`); if something has,
     the beat's notes come back with the words it has now.

     Only in memory, as for the time signature (THERE AND BACK, setMeter):
     nothing of it is saved with the piece, and opening one forgets it. */
  const beatTrips = { rhythm: {}, poetry: {} };      // 'minus 3' (the button, the beat) → { left, page, seen, from, flowed }

  // `now`: the beat as it is. What is remembered for it, or nothing yet
  function beatTrip(button, beatIndex, now) {
    const trips = beatTrips[currentMode], key = button + ' ' + beatIndex;
    if (!trips[key] || trips[key].left !== now) trips[key] = { left: null, page: null, seen: {}, from: null, flowed: false };
    return trips[key];
  }
  const beatNow = b => isCompoundTime() + ' ' + beatFlags(b, currentMode === 'poetry' ? getBeatStartIndex(b) : 0).map(Number).join('');
  const poemNow = () => stableStringify([poetryState.words, poetryState.rawLyrics, poetryState.beatSubdivisions]);

  // One beat, divided into this many dots by + or −
  function divideBeat(button, beatIndex, dots) {
    const poem = currentMode === 'poetry', state = getActiveState();
    const before = getBeatSubdivision(beatIndex, state);
    const start = poem ? getBeatStartIndex(beatIndex) : 0;
    const flags = beatFlags(beatIndex, start);
    const trip = beatTrip(button, beatIndex, beatNow(beatIndex));
    if (poem && trip.page !== poemNow()) Object.keys(trip.seen).forEach(k => { trip.seen[k].words = null; });
    trip.seen[before] = { flags: flags, words: poem ? poetryState.words.slice() : null };
    if (!beatSlotTuplet(before, state)) trip.from = before;
    const sung = () => poetryState.words.slice(start, start + getBeatSubdivision(beatIndex, state)).filter(isWord).length;
    const words = poem ? sung() : 0;

    const seen = poetryState.syncopation.length && poem ? null : trip.seen[dots];
    setBeatSubdivision(beatIndex, dots);
    if (!seen) {
      reshapeBeatCells(beatIndex, before, dots);
      snapBeatToVocabulary(beatIndex);
      if (poem && sung() < words) trip.flowed = true;
    } else if (!poem) {
      rhythmState.beats[beatIndex] = seen.flags.slice();
    } else if (seen.words) {
      poetryState.words = seen.words.slice();
      writeGrid();
    } else moveBeatNotes(start, seen.flags, before, trip.flowed);
    render();
    trip.left = beatNow(beatIndex);        // (as it is drawn)
    if (poem) trip.page = poemNow();
  }

  /* A QUICK SECOND PRESS (2026-12-27, bug scan 20). Dividing a beat makes
     the page fit itself anew, and + and − (and a beat's chain) slide a
     little from under the pointer. The second press of a quick pair then landed on whatever had
     come there, a dot most often, and changed that. Pressed again at once
     and in the same place, it was meant for the button, so the button gets
     it. (Slower than that, and people have seen where the button went.) */
  const QUICK_MS = 500, QUICK_PX = 6;
  const BEAT_BUTTONS = { 'plus-btn': toggleBeatSixteenths, 'minus-btn': cycleBeatTriplet, 'beat-link-btn': toggleBeatLink };
  let lastPress = null;          // { button, beat, x, y, at }
  function pressOnBeat(e, button, beatIndex) {
    e.stopPropagation();
    // (from the keyboard there is no place to compare)
    lastPress = e.detail ? { button: button, beat: beatIndex, x: e.clientX, y: e.clientY, at: Date.now() } : null;
    BEAT_BUTTONS[button](beatIndex);
  }
  document.addEventListener('click', e => {
    const p = lastPress;
    lastPress = null;
    if (!p || !e.detail || Date.now() - p.at > QUICK_MS || Math.hypot(e.clientX - p.x, e.clientY - p.y) > QUICK_PX) return;
    const group = container.querySelector('.group[data-beat-index="' + p.beat + '"]');
    const btn = group && group.querySelector('.' + p.button);
    if (!btn || btn.disabled || btn.contains(e.target)) return;
    e.preventDefault();
    pressOnBeat(e, p.button, p.beat);
  }, true);

  // Beats that are no longer there (× for a bar) have nothing to come back to
  function forgetLostBeats(beats) {
    const trips = beatTrips[currentMode];
    Object.keys(trips).forEach(k => { if (Number(k.split(' ')[1]) >= beats) delete trips[k]; });
  }

  /* ---- the + button: this beat's sixteenths, on or off ----
     It only ever touches the one beat, even when that beat is linked to
     others, which is what lets a run hold a dotted quarter and two
     sixteenths. It never makes triplets - that is the - button's job. */
  function toggleBeatSixteenths(beatIndex) {
    if (findTupletRun(beatIndex)) return;            // the run owns the circles
    if (!rhythmEditable()) return;
    const state = getActiveState();
    const current = getBeatSubdivision(beatIndex);
    if (beatSlotTuplet(current, state)) return;      // in a triplet: - is the way out

    const sixteenths = sixteenthSubdivision(state);
    const next = current === sixteenths ? defaultSubdivision(state) : sixteenths;
    // Coming back to the natural division is always available; going out to
    // the sixteenths is only there if they are switched on and hold a shape
    // you cannot already write without them.
    if (next === sixteenths && !divisionIsReachable(sixteenths, state)) return;
    divideBeat('plus', beatIndex, next);
  }

  /* ---- the - button: the opposite feel ----
     On a lone beat it walks that beat through the other grouping and its
     subdivision. On a run of linked beats it spreads a tuplet across the
     whole run instead, so three notes can sit across two beats. One more
     press after the last rung turns it off again, and the beat is as it was
     (THERE AND BACK). */
  function tripletContextFor(beatIndex) {
    const state = getActiveState();
    if (!rhythmEditable()) return null;
    const existingRun = findTupletRun(beatIndex, state);
    if (existingRun) {
      const full = runTupletLadder(existingRun.beats, state);
      if (!full) return null;
      /* A run the teacher wrote stays escapable even in a lesson that no
         longer offers run triplets: an empty ladder simply means the next
         press is the one that turns it off. */
      const ladder = allowedLadder(full, state) || [];
      return { kind: 'run', start: existingRun.start, beats: existingRun.beats, ladder: ladder, level: ladder.indexOf(existingRun.slots) };
    }
    const group = getLinkGroup(beatIndex);
    if (group.length > 1) {
      /* Spreading a tuplet across beats puts notes between the beat lines,
         which the lyric grid has no way to hold, so it stays in Rhythm. */
      if (currentMode !== 'rhythm') return null;
      if (!joinAllowed('runTriplet')) return null;
      const ladder = allowedLadder(runTupletLadder(group.length, state), state);
      if (!ladder) return null;
      return { kind: 'run', start: group.start, beats: group.length, ladder: ladder, level: -1 };
    }
    const ladder = allowedLadder(beatTupletLadder(state), state);
    const current = getBeatSubdivision(beatIndex, state);
    if (!ladder) {
      /* Nothing left to walk to — but a beat already sitting on a borrowed
         division still needs the way back, or turning a group off would
         strand every beat that was using it. An empty ladder means the
         next press is the one that returns it to the natural division. */
      if (current === defaultSubdivision(state)) return null;
      return { kind: 'beat', start: beatIndex, beats: 1, ladder: [], level: -1 };
    }
    return { kind: 'beat', start: beatIndex, beats: 1, ladder: ladder, level: ladder.indexOf(current) };
  }

  function cycleBeatTriplet(beatIndex) {
    const ctx = tripletContextFor(beatIndex);
    if (!ctx) return;
    const state = getActiveState();
    const nextLevel = ctx.level + 1;               // -1 means "not on the ladder yet"
    const turningOff = nextLevel >= ctx.ladder.length;

    if (ctx.kind === 'beat') {
      const trip = beatTrip('minus', beatIndex, beatNow(beatIndex));
      divideBeat('minus', beatIndex, turningOff ? trip.from || defaultSubdivision(state) : ctx.ladder[nextLevel]);
      return;
    }
    const tuplets = getRunTuplets(state);
    if (!state.tupletCells) state.tupletCells = {};
    const runNow = () => {
      const under = [];
      for (let b = ctx.start; b < ctx.start + ctx.beats; b++) under.push(state.beats[b]);
      return JSON.stringify([tuplets[ctx.start] || null, state.tupletCells[ctx.start] || null, under]);
    };
    const trip = beatTrip('run', ctx.start, runNow());
    const previous = state.tupletCells[ctx.start];
    if (ctx.level >= 0) trip.seen[ctx.ladder[ctx.level]] = previous.slice();
    if (turningOff) {
      delete tuplets[ctx.start];
      delete state.tupletCells[ctx.start];
    } else {
      const slots = ctx.ladder[nextLevel];
      const oldSlots = ctx.level >= 0 ? ctx.ladder[ctx.level] : 0;
      tuplets[ctx.start] = { beats: ctx.beats, slots: slots };
      state.tupletCells[ctx.start] = trip.seen[slots] ? trip.seen[slots].slice()
        : oldSlots ? remapCells(previous, oldSlots, slots) : new Array(slots).fill(true);
    }
    render();
    trip.left = runNow();
  }

  /* The circles of a run tuplet, and the switch for one of them. */
  function getTupletCells(startBeat, slots, state = null) {
    const s = state || getActiveState();
    if (!s.tupletCells) s.tupletCells = {};
    let cells = s.tupletCells[startBeat];
    if (!Array.isArray(cells)) { cells = new Array(slots).fill(false); cells[0] = true; }
    while (cells.length < slots) cells.push(false);
    if (cells.length > slots) cells.length = slots;
    s.tupletCells[startBeat] = cells;
    return cells;
  }

  // --- RENDERING LOGIC ---

  function areBeatsInSameMeasure(b1, b2) {
    const activeState = getActiveState();
    const config = getLayoutConfig();
    const beatsPerMeasure = config.beatsPerMeasure;
    if (activeState.hasPickupMeasure) {
      if (b1 === 0 || b2 === 0) return b1 === b2;
      const m1 = Math.floor((b1 - 1) / beatsPerMeasure);
      const m2 = Math.floor((b2 - 1) / beatsPerMeasure);
      return m1 === m2;
    } else {
      const m1 = Math.floor(b1 / beatsPerMeasure);
      const m2 = Math.floor(b2 / beatsPerMeasure);
      return m1 === m2;
    }
  }

  /* Two beats may be joined when they are both plain eighth beats sitting
     in the same measure of simple time. */
  /* Beats may be joined whatever they are divided into - that is what lets
     a run carry a half note and then a beat of sixteenths - as long as they
     share a measure. A run tuplet already owns its beats, so it is left out. */
  function canLinkBeats(leftBeatIndex) {
    if (findTupletRun(leftBeatIndex) || findTupletRun(leftBeatIndex + 1)) return false;
    return areBeatsInSameMeasure(leftBeatIndex, leftBeatIndex + 1);
  }

  function isBeatLinked(leftBeatIndex) {
    const activeState = getActiveState();
    if (!activeState.linkedBeats || !activeState.linkedBeats[leftBeatIndex]) return false;
    return canLinkBeats(leftBeatIndex);
  }

  function isBeatInLinkedPair(beatIndex) {
    return isBeatLinked(beatIndex) || isBeatLinked(beatIndex - 1);
  }

  /* A syncopation in Lyrics mode carries a note over the beat line, which
     joins those two beats exactly the way the chain button does. */
  function syncopationJoinsBeat(beatIndex) {
    if (currentMode === 'rhythm') return false;
    if (getBeatSubdivision(beatIndex) !== 2) return false;
    if (!areBeatsInSameMeasure(beatIndex, beatIndex + 1)) return false;
    const start = getBeatStartIndex(beatIndex);
    return poetryState.syncopation.indexOf(start + 1) !== -1;
  }

  /* Beats read as one span, whether they were chained by hand or carried
     over by a syncopation. */
  function isBeatJoined(beatIndex) {
    return isBeatLinked(beatIndex) || syncopationJoinsBeat(beatIndex);
  }

  /* Joins chain: 1-2 and then 2-3 makes one three beat group, so a run is
     treated as a single span for both the dots and the printed rhythm.
     Returns the first and last beat of the run. */
  function getLinkGroup(beatIndex) {
    let start = beatIndex;
    while (isBeatJoined(start - 1)) start--;
    let end = beatIndex;
    while (isBeatJoined(end)) end++;
    return { start: start, end: end, length: end - start + 1 };
  }

  function isLinkGroupStart(beatIndex) {
    return isBeatJoined(beatIndex) && !isBeatJoined(beatIndex - 1);
  }

  function isBeatInJoinedRun(beatIndex) {
    return isBeatJoined(beatIndex) || isBeatJoined(beatIndex - 1);
  }

  /* The reading every part of the app shares: an active circle starts a
     note, the inactive circles after it hold that note, and inactive
     circles before any note are silence — unless one is `tiedIn`, already
     sounding from the bar before. */
  function rolesFromFlags(flags, tiedIn) {
    const roles = [];
    let started = !!tiedIn;
    for (const on of flags) {
      if (on) { roles.push('note'); started = true; }
      else roles.push(started ? 'hold' : 'rest');
    }
    return roles;
  }

  /* ---- TIES OVER THE BAR LINE (2026-12-21) ---------------------------
     The chain on a bar line does for two bars what the chain between two
     beats does inside one: the empty circles that open the next bar stop
     being silence and hold the note that was sounding. A filled circle
     there starts a note of its own, exactly as in a linked run, so what
     the chain ties to is whatever the next bar's circles say, in any
     division.

     It is kept apart from linkedBeats on purpose. A link makes one run,
     drawn as one piece; a bar line always ends the run and the note is
     written again on the other side with a tie between — which is also
     why the two bars can sit on different lines. And a link left behind on
     a bar line by a change of meter has always meant nothing, in every
     piece already saved.

     state.barTies[b] is the chain between beat b, the last of its bar, and
     beat b + 1. After a change of meter or pickup, one that is no longer
     on a bar line waits, as links do, and comes back with the old bars. */

  function beatCount(state) {
    return state === rhythmState ? rhythmState.beats.length : Math.ceil(poetryState.canonical12.length / 12);
  }

  // Is there a bar line, with a bar after it, right after this beat?
  function isBarLineAfter(beatIndex) {
    const state = getActiveState();
    if (beatIndex < 0 || beatIndex + 1 >= beatCount(state)) return false;
    if (areBeatsInSameMeasure(beatIndex, beatIndex + 1)) return false;
    const run = findTupletRun(beatIndex, state);
    return !run || beatIndex + 1 >= run.start + run.beats;
  }

  function isBarTied(beatIndex) {
    const ties = getActiveState().barTies;
    return !!(ties && ties[beatIndex]) && isBarLineAfter(beatIndex);
  }

  /* Offered wherever beats can be joined — in EASY too, where no circle
     reaches past its own bar — but not under settings sent before it
     existed (holdLayout). One that is there can always be undone. */
  function barTieOffered() { return joinAllowed('link') && !barTiesWithheld; }

  function toggleBarTie(beatIndex) {
    if (!rhythmEditable()) return;
    if (!barTieOffered() && !isBarTied(beatIndex)) return;
    const state = getActiveState();
    if (!state.barTies) state.barTies = {};
    if (state.barTies[beatIndex]) delete state.barTies[beatIndex];
    else state.barTies[beatIndex] = true;
    render();
  }

  // Bars taken off the end take their chains with them.
  function dropBarTies(state, beatsLeft) {
    for (const k in state.barTies || {}) {
      if (parseInt(k, 10) >= beatsLeft - 1) delete state.barTies[k];
    }
  }

  /* The beats read together with this one: a run tuplet, a linked run, or
     the beat alone. */
  function rhythmGroupOf(beatIndex) {
    const run = findTupletRun(beatIndex);
    if (run) return { start: run.start, end: run.start + run.beats - 1, tuplet: run };
    return getLinkGroup(beatIndex);
  }

  function rhythmGroupFlags(group) {
    if (group.tuplet && currentMode === 'rhythm') {
      return getTupletCells(group.start, group.tuplet.slots, rhythmState).map(Boolean);
    }
    return getLinkGroupFlags(group, poetryState.words);
  }

  /* Is a note tied in over the bar line in front of this beat? (Whether it
     is held here is up to the beat's own first circle.) A bar held from end
     to end passes it on, chain by chain. */
  function heldIntoBar(beatIndex) {
    if (!isBarTied(beatIndex - 1)) return false;
    const before = rhythmGroupOf(beatIndex - 1);
    return rhythmGroupFlags(before).some(Boolean) || heldIntoBar(before.start);
  }

  /* Does a note really run on over the bar line after this beat? The chain
     is on, something is sounding, and the next bar does not open with a
     note of its own. */
  function tiesOver(beatIndex) {
    return isBarTied(beatIndex) && heldIntoBar(beatIndex + 1) &&
      !rhythmGroupFlags(rhythmGroupOf(beatIndex + 1))[0];
  }

  /* How much longer the last note before the bar line rings, for being
     tied over it. */
  function tiedOverTicks(beatIndex, words) {
    let ticks = 0;
    while (tiesOver(beatIndex)) {
      const next = rhythmGroupOf(beatIndex + 1);
      const map = buildSlotMap(next.start, next.end, words);
      let i = 0;
      while (i < map.roles.length && map.roles[i] === 'hold') ticks += map.slotTicks[i++];
      if (i < map.roles.length) break;
      beatIndex = next.end;
    }
    return ticks;
  }

  /* Walk the piece the way it is drawn: a run tuplet is one group, a run
     of linked beats is one group, and anything else is a beat on its own. */
  function enumerateRhythmGroups(totalBeats) {
    const groups = [];
    let b = 0;
    while (b < totalBeats) {
      const run = findTupletRun(b);
      if (run && run.start === b) {
        groups.push({ start: b, end: Math.min(b + run.beats - 1, totalBeats - 1) });
        b += run.beats;
        continue;
      }
      const linked = getLinkGroup(b);
      const end = Math.min(Math.max(linked.end, b), totalBeats - 1);
      groups.push({ start: b, end: end });
      b = end + 1;
    }
    return groups;
  }

  /* Describe a beat, or a run of beats read together, for the engraver:
     what each circle is worth, which beat it belongs to, and which
     stretches are tuplets. This is the one place that knows how the
     circles on screen translate into time. */
  function buildSlotMap(startBeat, endBeat, displayWords) {
    const state = getActiveState();
    const bt = beatTicks(state);
    const roles = [], slotTicks = [], slotBeat = [], slotSubGroup = [], tuplets = [];

    const run = findTupletRun(startBeat, state);
    if (run && run.start === startBeat) {
      const T = (run.beats * bt) / run.slots;
      const cells = currentMode === 'rhythm'
        ? getTupletCells(run.start, run.slots, rhythmState) : [];
      const flags = [];
      for (let i = 0; i < run.slots; i++) flags.push(!!cells[i]);
      const r = rolesFromFlags(flags, heldIntoBar(startBeat));
      for (let i = 0; i < run.slots; i++) {
        roles.push(r[i]);
        slotTicks.push(T);
        const beatOf = Math.floor((i * T) / bt);
        slotBeat.push(beatOf);
        slotSubGroup.push(beatOf);
      }
      tuplets.push({ from: 0, to: run.slots - 1, count: 3, inSpaceOf: 2, show: 3 });
      return { roles, slotTicks, slotBeat, slotSubGroup, tuplets, span: run.beats, totalSlots: run.slots };
    }

    const flags = [];
    let idx = 0;
    for (let b = startBeat; b <= endBeat; b++) {
      const S = getBeatSubdivision(b, state);
      const T = bt / S;
      const tup = beatSlotTuplet(S, state);
      if (tup) tuplets.push({ from: idx, to: idx + S - 1, count: tup.count, inSpaceOf: tup.inSpaceOf, show: tup.show });
      const states = getBeatActiveStates(b, displayWords);
      for (let i = 0; i < S; i++) {
        flags.push(!!states[i]);
        slotTicks.push(T);
        slotBeat.push(b - startBeat);
        // six circles to a beat are read in twos
        slotSubGroup.push((b - startBeat) * 100 + (S === 6 ? Math.floor(i / 2) : 0));
        idx++;
      }
    }
    for (const r of rolesFromFlags(flags, heldIntoBar(startBeat))) roles.push(r);
    return { roles, slotTicks, slotBeat, slotSubGroup, tuplets, span: endBeat - startBeat + 1, totalSlots: idx,
             compound: isCompoundTime(state) };
  }

  /* Every circle across a linked run, as one array. */
  function getLinkGroupFlags(group, displayWords) {
    const flags = [];
    for (let b = group.start; b <= group.end; b++) {
      const states = getBeatActiveStates(b, displayWords);
      for (const st of states) flags.push(!!st);
    }
    return flags;
  }

  /* A linked run whose every beat sits at the natural division — the only
     shape the span vocabulary knows how to talk about. Anything finer, or
     anything a run tuplet owns, is left to its beats. */
  function uniformLinkRun(beatIndex) {
    const state = getActiveState();
    if (!isBeatInJoinedRun(beatIndex)) return null;
    const group = getLinkGroup(beatIndex);
    if (group.length < 2) return null;
    const slots = naturalSlots(familyOf(state));
    for (let b = group.start; b <= group.end; b++) {
      if (getBeatSubdivision(b, state) !== slots) return null;
      if (findTupletRun(b, state)) return null;
    }
    return { start: group.start, end: group.end, length: group.length, slots: slots };
  }

  function linkRunFlags(run) {
    const words = currentMode === 'rhythm' ? [] : poetryState.words;
    const flags = [];
    for (let b = run.start; b <= run.end; b++) {
      for (const st of getBeatActiveStates(b, words)) flags.push(!!st);
    }
    return flags;
  }

  function writeLinkRunFlags(run, flags) {
    let i = 0;
    for (let b = run.start; b <= run.end; b++) {
      const cells = [];
      for (let k = 0; k < run.slots; k++) cells.push(!!flags[i++]);
      if (currentMode === 'rhythm') rhythmState.beats[b] = cells;
      else writePoetryBeatRaw(getBeatStartIndex(b, poetryState), cells);
    }
    if (currentMode !== 'rhythm') redistributeLyrics();
  }

  function toggleBeatLink(leftBeatIndex) {
    if (!rhythmEditable()) return;
    if (!joinAllowed('link') && !isBeatLinked(leftBeatIndex)) return;
    const activeState = getActiveState();
    if (!activeState.linkedBeats) activeState.linkedBeats = {};
    if (activeState.linkedBeats[leftBeatIndex]) {
      delete activeState.linkedBeats[leftBeatIndex];
    } else {
      activeState.linkedBeats[leftBeatIndex] = true;
    }
    render();
  }

  function getBeatActiveStates(beatIndex, displayWords) {
    const S = getBeatSubdivision(beatIndex);
    const states = [];
    if (currentMode === 'rhythm') {
      if (!rhythmState.beats[beatIndex]) {
        rhythmState.beats[beatIndex] = new Array(S).fill(true);
      }
      while (rhythmState.beats[beatIndex].length < S) {
        rhythmState.beats[beatIndex].push(false);
      }
      if (rhythmState.beats[beatIndex].length > S) {
        rhythmState.beats[beatIndex].length = S;
      }
      for (let s = 0; s < S; s++) {
        states.push(!!rhythmState.beats[beatIndex][s]);
      }
    } else {
      const startCircle = getBeatStartIndex(beatIndex);
      for (let s = 0; s < S; s++) {
        states.push(isPositionActive(startCircle + s, displayWords));
      }
    }
    return states;
  }

  function dismantleSyncopation(syncStartIndex) {
      if (currentMode === 'rhythm') return;
      const syncTriggerPos = syncStartIndex + 1;
      const syncopationIndex = poetryState.syncopation.indexOf(syncTriggerPos);
  
      if (syncopationIndex === -1) return;
  
      if (syncStartIndex + 3 < poetryState.words.length && poetryState.words[syncStartIndex + 2] === '-') {
          const w1 = poetryState.words[syncStartIndex];
          const w2 = poetryState.words[syncStartIndex + 1];
          const w3 = poetryState.words[syncStartIndex + 3];
  
          const replacement = [];
          if (w1 !== '-') replacement.push(w1);
          if (w2 !== '-') replacement.push(w2);
          if (w3 !== '-') replacement.push(w3);
  
          poetryState.words.splice(syncStartIndex, 4, ...replacement);
  
          const affectedBeatStart = syncStartIndex + 2;
          delete poetryState.syncopationStates[affectedBeatStart];
          delete poetryState.syncopationStates[affectedBeatStart + 1];
          poetryState.syncopation.splice(syncopationIndex, 1);
  
          const lengthChange = replacement.length - 4;
          for (let i = 0; i < poetryState.syncopation.length; i++) {
              if (poetryState.syncopation[i] > syncTriggerPos) {
                  poetryState.syncopation[i] += lengthChange;
              }
          }
      }
  }

  function getChantText(activeStates, system, circlesPerBeat) {
    const pattern = activeStates.map(a => a ? 'B' : 'G').join('/');
    const systemData = rhythmSystems[system];
    if (systemData && systemData[circlesPerBeat] && systemData[circlesPerBeat][pattern]) {
      return systemData[circlesPerBeat][pattern];
    }

    /* The finer divisions are spoken rather than tabulated: six to a beat
       reads as three pairs, taking the main syllable from the system's own
       three-to-a-beat set and its filler on the second of each pair, which
       is how Gordon and Takadimi name them. Twelve across a linked run is
       four such groups of three. */
    if (systemData && circlesPerBeat === 6 && systemData.six) {
      const { main, filler } = systemData.six;
      return activeStates.map((on, i) =>
        on ? (i % 2 === 0 ? main[(i / 2) | 0] : filler[((i - 1) / 2) | 0]) : '-');
    }
    if (systemData && circlesPerBeat === 12 && systemData.six) {
      const main = systemData.six.main;
      return activeStates.map((on, i) => on ? main[i % 3] : '-');
    }
    if (systemData && systemData['3'] && circlesPerBeat === 3) {
      const row = systemData['3']['B/B/B'];
      if (row) return activeStates.map((on, i) => on ? row[i] : '-');
    }
    return activeStates.map(a => a ? '?' : '-');
  }

  /* What a circle shows. The beat's own reading comes first; an empty
     circle that a tie over the bar line keeps sounding is coloured as
     held, the way the rest of a linked note is. */
  function getCircleColor(circlesInThisBeat, activeStates, circleIndex, beatIndex, displayWords) {
    const own = ownCircleColor(circlesInThisBeat, activeStates, circleIndex, beatIndex, displayWords);
    if (own !== 'inactive' || beatIndex === undefined) return own;
    const group = rhythmGroupOf(beatIndex);
    let at = circleIndex;
    if (!group.tuplet) for (let b = group.start; b < beatIndex; b++) at += getBeatSubdivision(b);
    const begun = rhythmGroupFlags(group).slice(0, at).some(Boolean);
    const held = begun ? tiesOver(group.end) : heldIntoBar(group.start);
    if (!held) return own;
    return circlesInThisBeat === 4 ? 'sustain-green' : 'sustain';
  }

  function ownCircleColor(circlesInThisBeat, activeStates, circleIndex, beatIndex, displayWords) {
    const isActive = activeStates[circleIndex];

    /* A run tuplet's circles belong to the run, not to any one beat, so
       they are read straight off what was passed in. */
    if (beatIndex !== undefined && findTupletRun(beatIndex)) {
      const role = rolesFromFlags(activeStates)[circleIndex];
      return role === 'note' ? 'active' : role === 'hold' ? 'sustain' : 'inactive';
    }
    if (circlesInThisBeat === 2) {
      // A linked run is read as one span: the first active circle starts a
      // note, later inactive circles hold it, leading ones are silence.
      if (beatIndex !== undefined && isBeatInJoinedRun(beatIndex)) {
        const group = getLinkGroup(beatIndex);
        const roles = rolesFromFlags(getLinkGroupFlags(group, displayWords));
        let offset = 0;
        for (let b = group.start; b < beatIndex; b++) offset += getBeatSubdivision(b);
        const role = roles[offset + circleIndex];
        if (role === 'note') return 'active';
        if (role === 'hold') return 'sustain';
        return 'inactive';
      }

      // Unlinked 2-circle simple time:
      if (activeStates[0] && !activeStates[1]) {
        if (circleIndex === 0) return 'active';
        if (circleIndex === 1) return 'sustain'; // light blue
      }
      return isActive ? 'active' : 'inactive';
    } else if (circlesInThisBeat === 3) {
      /* Linked compound beats — by the chain, or by EASY's dotted half and
         dotted whole — are read as one span, as above. */
      if (beatIndex !== undefined && isCompoundTime() && isBeatInJoinedRun(beatIndex)) {
        const group = getLinkGroup(beatIndex);
        const roles = rolesFromFlags(getLinkGroupFlags(group, displayWords));
        let offset = 0;
        for (let b = group.start; b < beatIndex; b++) offset += getBeatSubdivision(b);
        const role = roles[offset + circleIndex];
        return role === 'note' ? 'active' : role === 'hold' ? 'sustain' : 'inactive';
      }
      // 3-circle compound time (light blue for sustains):
      // XOO: Dotted quarter note [true, false, false]
      if (activeStates[0] && !activeStates[1] && !activeStates[2]) {
        if (circleIndex === 0) return 'active';
        return 'sustain';
      }
      // XXO: 8th note + Quarter note [true, true, false]
      if (activeStates[0] && activeStates[1] && !activeStates[2]) {
        if (circleIndex === 0) return 'active';
        if (circleIndex === 1) return 'active';
        if (circleIndex === 2) return 'sustain';
      }
      // XOX: Quarter note + 8th note [true, false, true]
      if (activeStates[0] && !activeStates[1] && activeStates[2]) {
        if (circleIndex === 0) return 'active';
        if (circleIndex === 1) return 'sustain';
        if (circleIndex === 2) return 'active';
      }
      // OXO: 8th rest + Quarter note [false, true, false]
      if (!activeStates[0] && activeStates[1] && !activeStates[2]) {
        if (circleIndex === 0) return 'inactive';
        if (circleIndex === 1) return 'active';
        if (circleIndex === 2) return 'sustain';
      }
      return isActive ? 'active' : 'inactive';
    } else if (circlesInThisBeat === 4) {
      // 16th note blocks (4 circles) -> use sustain-green for held durations
      const pat = (activeStates[0] ? 'X' : 'O') +
                  (activeStates[1] ? 'X' : 'O') +
                  (activeStates[2] ? 'X' : 'O') +
                  (activeStates[3] ? 'X' : 'O');

      const patternColorMap = {
        'XXXX': ['active', 'active', 'active', 'active'],
        'OOOO': ['inactive', 'inactive', 'inactive', 'inactive'],
        'XOOO': ['active', 'sustain-green', 'sustain-green', 'sustain-green'],
        'XOXO': ['active', 'sustain-green', 'active', 'sustain-green'],
        'XOOX': ['active', 'sustain-green', 'sustain-green', 'active'],
        'OXOX': ['inactive', 'active', 'sustain-green', 'active'],
        'OOXO': ['inactive', 'inactive', 'active', 'sustain-green'],
        'XXOO': ['active', 'active', 'inactive', 'inactive'],
        'XXOX': ['active', 'active', 'sustain-green', 'active'],
        'XXXO': ['active', 'active', 'active', 'sustain-green'],
        'XOXX': ['active', 'sustain-green', 'active', 'active'],
        'OOXX': ['inactive', 'inactive', 'active', 'active'],
        'OOOX': ['inactive', 'inactive', 'inactive', 'active'],
        'OXOO': ['inactive', 'active', 'sustain-green', 'sustain-green'],
        'OXXO': ['inactive', 'active', 'active', 'sustain-green'],
        'OXXX': ['inactive', 'active', 'active', 'active']
      };

      if (patternColorMap[pat]) {
        return patternColorMap[pat][circleIndex];
      }
      return isActive ? 'active' : 'inactive';
    }
    /* everything else - sextuplets and the like - reads by the general rule */
    const role = rolesFromFlags(activeStates)[circleIndex];
    return role === 'note' ? 'active' : role === 'hold' ? 'sustain' : 'inactive';
  }

  /* ---- EASY ----------------------------------------------------------
     The circles write whole shapes, but what is stored is exactly what the
     ordinary circles would have stored — subdivisions, flags and links —
     so the notation, playback, sharing and the Music Stand need to know
     nothing about it, and a piece written in EASY opens in the ordinary
     circles as the same rhythm. Ostinato Builder 2.0 carries the same
     block, written against its own model. */

  /* This family's circles, in colour order. */
  function easySet(fam) {
    fam = fam || familyOf();
    return layout.easy[fam].map(id => easyChoice(fam, id)).filter(Boolean);
  }

  /* Can a choice this many beats long start here? It has to stay inside
     the measure — links never cross a barline — and start where that note
     normally starts: a half note on 1 or 3 in 4/4, a whole note on 1. A
     measure that does not divide by the note's length (a half in 3/4, a
     dotted half in 4/4) takes it wherever it fits. A pickup is too short
     to hold anything longer than a beat. */
  function easyFits(beatIndex, span) {
    if (span <= 1) return true;
    const per = getLayoutConfig().beatsPerMeasure;
    let offset = beatIndex;
    if (getActiveState().hasPickupMeasure) {
      if (beatIndex === 0) return false;
      offset = beatIndex - 1;
    }
    offset = offset % per;
    if (offset + span > per) return false;
    return per % span !== 0 || offset % span === 0;
  }

  /* What a run of beats sounds like, as a key: how many beats, and the
     tick each note starts on. XOOO on sixteenths and XO on eighths are the
     same quarter note and get the same key, so the right circle lights
     whichever grid the rhythm happens to be written on. */
  function easyKey(beats) {
    const bt = beatTicks();
    const onsets = [];
    beats.forEach((beat, b) => {
      const per = bt / beat.slots;
      beat.cells.forEach((on, i) => { if (on) onsets.push(Math.round(b * bt + i * per)); });
    });
    return beats.length + ':' + onsets.join(',');
  }

  function easyChoiceKey(choice) {
    return easyKey(choice.beats.map(p => ({ slots: p.length, cells: patternToFlags(p) })));
  }

  function easyBeatsOf(start, end) {
    const words = currentMode === 'rhythm' ? [] : poetryState.words;
    const out = [];
    for (let b = start; b <= end; b++) {
      out.push({ slots: getBeatSubdivision(b), cells: getBeatActiveStates(b, words) });
    }
    return out;
  }

  /* The run a beat belongs to as EASY sees it. A run tuplet is a group of
     its own that no circle ever matches. */
  function easyGroup(beatIndex) {
    const run = findTupletRun(beatIndex);
    if (run) return { start: run.start, end: run.start + run.beats - 1, tuplet: true };
    const g = getLinkGroup(beatIndex);
    return { start: g.start, end: g.end, tuplet: false };
  }

  /* Which circle this group is, as an index into easySet(), or -1. */
  function easyLit(group) {
    if (group.tuplet) return -1;
    // a beat that opens by holding a note tied in is none of the circles
    if (heldIntoBar(group.start) && !getBeatActiveStates(group.start, poetryState.words)[0]) return -1;
    const key = easyKey(easyBeatsOf(group.start, group.end));
    return easySet().findIndex(c => easyChoiceKey(c) === key);
  }

  /* Write flags into a beat on whichever side is showing. On the Poetry
     side the beat's circles are positions in the lyric grid, and the
     words re-flow afterwards (see redistributeLyrics). */
  function easyWriteBeat(beatIndex, flags) {
    if (currentMode === 'rhythm') rhythmState.beats[beatIndex] = flags.slice();
    else writePoetryBeatRaw(getBeatStartIndex(beatIndex, poetryState), flags);
  }

  /* A tap on a circle. The lit one goes silent — the same length of rest,
     so a half note becomes a half rest. Any other writes its rhythm here,
     taking apart whatever links, run triplets or syncopations it lands
     across: a half note losing its second beat becomes a quarter, and a
     beat freed from under a longer note is left as a rest. */
  function easyTap(beatIndex, choice) {
    if (!rhythmEditable()) return;
    const state = getActiveState();
    const isRhythm = currentMode === 'rhythm';
    if (!state.linkedBeats) state.linkedBeats = {};
    if (!isRhythm) writeGrid();

    const group = easyGroup(beatIndex);
    const lit = group.start === beatIndex && !group.tuplet
      && easyKey(easyBeatsOf(group.start, group.end)) === easyChoiceKey(choice);

    if (lit) {
      for (let b = group.start; b <= group.end; b++) {
        easyWriteBeat(b, new Array(getBeatSubdivision(b)).fill(false));
      }
    } else {
      const span = choice.beats.length;
      if (!easyFits(beatIndex, span)) return;
      const last = beatIndex + span - 1;

      for (let b = beatIndex; b <= last; b++) {
        const run = findTupletRun(b, state);
        if (run) {
          delete state.tuplets[run.start];
          if (state.tupletCells) delete state.tupletCells[run.start];
        }
      }
      /* A syncopation from an older piece joins beats the way a link does,
         and is taken apart the same way. It reshapes the lyric grid, so
         the two copies are made to agree again after it. */
      if (!isRhythm && poetryState.syncopation.length) {
        for (let b = Math.max(0, beatIndex - 1); b <= last; b++) {
          if (syncopationJoinsBeat(b)) dismantleSyncopation(getBeatStartIndex(b));
        }
        writeGrid();
      }
      for (let b = beatIndex; b <= last; b++) {
        const g = getLinkGroup(b);
        for (let j = g.start; j < g.end; j++) delete state.linkedBeats[j];
      }

      choice.beats.forEach((pattern, k) => setBeatSubdivision(beatIndex + k, pattern.length, state));
      if (!isRhythm) poetryState.words = fromCanonical12(poetryState.canonical12, poetryState);
      choice.beats.forEach((pattern, k) => easyWriteBeat(beatIndex + k, patternToFlags(pattern)));
      for (let k = 0; k < span - 1; k++) state.linkedBeats[beatIndex + k] = true;
    }

    if (isRhythm) {
      render();
    } else {
      redistributeLyrics();
      commitAndUpdateView();
    }
  }

  function buildEasyRow(beatIndex) {
    const row = document.createElement('div');
    row.className = 'easy-row';
    const set = easySet();
    const group = easyGroup(beatIndex);
    const lit = easyLit(group);

    /* A beat under a note that started earlier shows it is taken: the row
       is washed in that note's colour. Its circles still work, and tapping
       one cuts the long note short. */
    if (group.start !== beatIndex) {
      row.classList.add('held');
      if (lit >= 0) row.style.setProperty('--held', EASY_COLOURS[lit]);
    } else if (beatIndex > 0 && tiesOver(beatIndex - 1)) {
      // …and so does one a note is tied into from the bar before
      row.classList.add('held');
      const from = easyLit(easyGroup(beatIndex - 1));
      if (from >= 0) row.style.setProperty('--held', EASY_COLOURS[from]);
    }

    set.forEach((choice, i) => {
      if (!easyFits(beatIndex, choice.beats.length)) return;
      const on = group.start === beatIndex && lit === i;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'easy-choice' + (on ? ' on' : '');
      btn.style.setProperty('--c', EASY_COLOURS[i]);
      btn.title = on ? choice.name + ' — tap again for a rest' : choice.name;
      btn.setAttribute('aria-label', choice.name);
      btn.setAttribute('aria-pressed', String(on));
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        easyTap(beatIndex, choice);
      });
      row.appendChild(btn);
    });
    return row;
  }

  /* How wide a row of n circles is, border to border — read off the same
     --dot the stylesheet draws them at, so the two cannot disagree. */
  const EASY_GAP = 6;
  const EASY_PAD = 8;
  function easyRowWidth(n) {
    if (!n) return 0;
    const dot = parseFloat(getComputedStyle(container).getPropertyValue('--dot')) || 26;
    return n * dot + (n - 1) * EASY_GAP + EASY_PAD * 2 + 3;
  }

  function createBeatGroup(beatIndex, beatStartPosition, config, displayWords) {
    const group = document.createElement('div');
    group.className = 'group';

    const activeState = getActiveState();
    const isRhythm = currentMode === 'rhythm';

    /* A run tuplet spreads its notes across several beats, so the run's
       first beat draws all of them and the beats it covers step aside. */
    const tupletRun = findTupletRun(beatIndex, activeState);
    if (tupletRun && tupletRun.start !== beatIndex) {
      group.classList.add('swallowed');
      group.dataset.beatIndex = String(beatIndex);
      // the beat still counts for playback; it is lit through the run's box
      notesBoxElements[beatIndex] = notesBoxElements[tupletRun.start] || null;
      return group;
    }

    /* In EASY the circles are still laid out, only unseen: the notation is
       placed on their centres, so they are what keeps it on its grid. The
       coloured circles sit over the same pill. */
    const easy = easyOn();
    const circlesDiv = document.createElement('div');
    circlesDiv.className = 'circles';
    if (easy) circlesDiv.classList.add('easy');
    if (!view.showDots) circlesDiv.classList.add('circles-hidden');
    if (!rhythmEditable()) circlesDiv.classList.add('frozen');
    
    if (beatIndex === 0 && activeState.hasPickupMeasure) {
        circlesDiv.classList.add('pickup');
    }
    if (isBeatInLinkedPair(beatIndex) || isBarTied(beatIndex) || isBarTied(beatIndex - 1)) {
        circlesDiv.classList.add('linked');
    }

    const circlesInThisBeat = tupletRun ? tupletRun.slots : getBeatSubdivision(beatIndex);
    // the column grid every row of this beat shares
    group.style.setProperty('--slots', String(circlesInThisBeat));
    group.dataset.beatIndex = String(beatIndex);
    if (tupletRun) {
      group.classList.add('tuplet-run');
      group.dataset.tupletBeats = String(tupletRun.beats);
    }

    /* + splits this one beat into its sixteenths and back, even when the
       beat is linked to others. - is a different control entirely: it
       walks the opposite grouping, across the whole run when beats are
       linked. */
    /* In a lesson these two are the first things to go. A division the
       teacher did not offer means no button at all rather than a dead one
       — except where the beat is already there, which always stays
       escapable so a student can never be stranded inside a shape the
       lesson cannot reach. */
    const sixteenths = sixteenthSubdivision(activeState);
    const minusCtx = easy ? null : tripletContextFor(beatIndex);
    const showPlus = rhythmEditable() && !easy &&
      (divisionIsReachable(sixteenths, activeState) || circlesInThisBeat === sixteenths);
    const showMinus = !!minusCtx;

    if (showPlus || showMinus) {
      const controlsDiv = document.createElement('div');
      controlsDiv.className = 'beat-subdivision-controls';

      const inTuplet = !!tupletRun || !!beatSlotTuplet(circlesInThisBeat, activeState);

      if (showPlus) {
      const plusBtn = document.createElement('button');
      plusBtn.className = 'subdivision-btn plus-btn';
      plusBtn.textContent = '+';
      plusBtn.title = inTuplet
        ? 'Leave the triplet first, with the − button'
        : (circlesInThisBeat === sixteenths ? 'Back to this beat\u2019s normal division' : 'Split this beat into sixteenths');
      if (!inTuplet && circlesInThisBeat === sixteenths) plusBtn.classList.add('active');
      plusBtn.disabled = inTuplet;
      plusBtn.addEventListener('click', e => pressOnBeat(e, 'plus-btn', beatIndex));
      controlsDiv.appendChild(plusBtn);
      }

      if (showMinus) {
      const ctx = minusCtx;
      const minusBtn = document.createElement('button');
      minusBtn.className = 'subdivision-btn minus-btn';
      minusBtn.textContent = '−';
      if (ctx.level >= 0) minusBtn.classList.add('active');
      minusBtn.title = !ctx.ladder.length
        ? 'Back to this beat\u2019s normal division'
        : ctx.kind === 'run'
          ? (ctx.level < 0 ? 'Spread a triplet across these ' + ctx.beats + ' beats' : 'Divide the triplet further, then off')
          : (ctx.level < 0 ? (isCompoundTime(activeState) ? 'Two in the time of three' : 'Triplet') : 'Divide it further, then off');
      minusBtn.addEventListener('click', e => pressOnBeat(e, 'minus-btn', beatIndex));
      controlsDiv.appendChild(minusBtn);
      }

      // One control on its own sits where the pair would, not centred.
      if (showPlus !== showMinus) controlsDiv.classList.add('single');
      circlesDiv.appendChild(controlsDiv);
    }

    /* The chain between this beat and the next, when both sit at the plain
       division in one measure — two to a beat in simple time, three in
       compound (6/8, 9/8, 12/8). A link that is already there keeps its
       chain whatever the layout offers, so it can always be undone. No
       chains at all in EASY: its circles make and break links themselves. */
    const plain = defaultSubdivision(activeState);
    if (rhythmEditable() && !easy && (joinAllowed('link') || isBeatLinked(beatIndex)) &&
        circlesInThisBeat === plain && areBeatsInSameMeasure(beatIndex, beatIndex + 1) &&
        getBeatSubdivision(beatIndex + 1) === plain) {
      const linkBtn = document.createElement('button');
      linkBtn.className = 'beat-link-btn';
      if (isBeatLinked(beatIndex)) {
        linkBtn.classList.add('active');
      }
      linkBtn.title = 'Link beat boxes';
      linkBtn.innerHTML = LINK_ICON;
      linkBtn.addEventListener('click', e => pressOnBeat(e, 'beat-link-btn', beatIndex));
      circlesDiv.appendChild(linkBtn);
    }

    const activeStates = [];
    if (isRhythm && tupletRun) {
      const cells = getTupletCells(tupletRun.start, tupletRun.slots, rhythmState);
      for (let s2 = 0; s2 < circlesInThisBeat; s2++) activeStates.push(!!cells[s2]);
    } else if (isRhythm) {
      if (!rhythmState.beats[beatIndex]) {
        rhythmState.beats[beatIndex] = new Array(circlesInThisBeat).fill(true);
      }
      while (rhythmState.beats[beatIndex].length < circlesInThisBeat) {
        rhythmState.beats[beatIndex].push(false);
      }
      if (rhythmState.beats[beatIndex].length > circlesInThisBeat) {
        rhythmState.beats[beatIndex].length = circlesInThisBeat;
      }
      for (let s = 0; s < circlesInThisBeat; s++) {
        activeStates.push(!!rhythmState.beats[beatIndex][s]);
      }
    } else {
      for (let s = 0; s < circlesInThisBeat; s++) {
        const idx = beatStartPosition + s;
        activeStates.push(isPositionActive(idx, displayWords));
      }
    }

    for (let circleIndex = 0; circleIndex < circlesInThisBeat; circleIndex++) {
        const circle = document.createElement('span');
        circle.className = 'circle';
        const idx = beatStartPosition + circleIndex;

        if (!isRhythm && poetryState.syncopation.includes(idx)) {
            circle.classList.add('syncopated');
        } else {
            const color = getCircleColor(circlesInThisBeat, activeStates, circleIndex, beatIndex, displayWords);
            if (color === 'active') {
                circle.classList.add('active');
            } else if (color === 'sustain' || color === 'light-blue') {
                circle.classList.add('sustain');
            } else if (color === 'sustain-green' || color === 'light-green') {
                circle.classList.add('sustain-green');
            }
        }

        /* A dot the lesson has frozen carries no handler at all, so it also
           loses its hover and its pointer — nothing looks tappable and then
           refuses. Under EASY the circles are only there to be measured. */
        if (rhythmEditable() && !easy) {
        circle.addEventListener('click', (e) => {
            e.stopPropagation();

            /* Inside a linked run the span vocabulary governs and the
               per-beat one does not: an O following a note is a hold
               there, not a rest, so asking whether this beat's shape is
               an allowed *beat* would answer a different question. */
            const run = (!isRhythm && poetryState.syncopation.length > 0)
              ? null : uniformLinkRun(beatIndex);
            if (run) {
                const before = linkRunFlags(run);
                const after = before.slice();
                const at = (beatIndex - run.start) * run.slots + circleIndex;
                after[at] = !after[at];
                writeLinkRunFlags(run, resolveSpan(before, after, run.length, activeState));
                if (isRhythm) render(); else commitAndUpdateView();
                return;
            }

            if (isRhythm && tupletRun) {
              const cells = getTupletCells(tupletRun.start, tupletRun.slots, rhythmState);
              const before = [];
              for (let i = 0; i < tupletRun.slots; i++) before.push(!!cells[i]);
              const after = before.slice();
              after[circleIndex] = !after[circleIndex];
              const settled = resolveBeat(tupletRun.start, before, after, tupletRun.slots, activeState);
              for (let i = 0; i < tupletRun.slots; i++) cells[i] = settled[i];
              render();
              return;
            }
            if (isRhythm) {
              const before = beatFlags(beatIndex, beatStartPosition);
              const after = before.slice();
              after[circleIndex] = !after[circleIndex];
              rhythmState.beats[beatIndex] = resolveBeat(beatIndex, before, after, circlesInThisBeat, activeState);
              render();
              return;
            }

            // Lyric mode behavior
            for (let i = poetryState.syncopation.length - 1; i >= 0; i--) {
                const syncTriggerPos = poetryState.syncopation[i];
                const syncStartIndex = syncTriggerPos - 1;
                if (idx === syncStartIndex - 1 || idx === syncStartIndex) {
                    dismantleSyncopation(syncStartIndex);
                }
            }

            while (poetryState.words.length <= idx) {
                poetryState.words.push('-');
            }

            if (poetryState.syncopation.includes(idx)) {
                dismantleSyncopation(idx - 1);
                commitAndUpdateView();
                return;
            }

            if (isAffectedBySyncopation(idx)) {
                poetryState.syncopationStates[idx] = !poetryState.syncopationStates[idx];
            } else {
                const before = beatFlags(beatIndex, beatStartPosition);
                applyIsolatedRhythmChange(idx);
                /* Same rule as the Rhythm side, applied to the lyric grid:
                   the words re-flow across whatever notes end up sounding,
                   so settling a beat onto a legal shape never costs one. */
                if (policy && poetryState.syncopation.length === 0) {
                    const after = beatFlags(beatIndex, beatStartPosition);
                    if (!cellAllowed(after, circlesInThisBeat, activeState)) {
                        writePoetryBeat(beatStartPosition,
                            resolveBeat(beatIndex, before, after, circlesInThisBeat, activeState));
                    }
                }
            }
            commitAndUpdateView();
        });
        }
        circlesDiv.appendChild(circle);
    }
    if (easy) circlesDiv.appendChild(buildEasyRow(beatIndex));
    group.appendChild(circlesDiv);

    const notesBox = document.createElement('div');
    notesBox.className = 'notes-box';
    if (beatIndex < notesBoxElements.length) {
        notesBoxElements[beatIndex] = notesBox;
    } else {
        notesBoxElements.push(notesBox);
    }
    
    if (beatIndex === activeState.selectedPlayStartPosition) {
        notesBox.classList.add('selected');
    }
    if ((isPlaying || isPaused) && beatIndex === currentPlayPosition) {
        notesBox.classList.add('playing');
    }

    notesBox.addEventListener('click', () => {
        if (activeState.selectedPlayStartPosition === beatIndex) {
            activeState.selectedPlayStartPosition = null;
        } else {
            activeState.selectedPlayStartPosition = beatIndex;
        }
        render();
    });

    /* ---- the printed rhythm ----------------------------------------
       A beat draws itself, unless it is part of a linked run, in which
       case the first beat of the run draws the whole span and the rest
       leave their box empty. The drawing is placed after layout, once
       the real circle positions are known, so the notes line up with the
       dots and the words no matter how the grid has been sized. */
    if (circlesInThisBeat === 4) notesBox.classList.add('sixteenth');
    else if (circlesInThisBeat === 3) notesBox.classList.add('compound');

    // Hoisted so the chant text below can also tell whether this beat
    // starts a linked run, and what the run's full pattern is - a half,
    // dotted half or whole note reads as one sustained syllable, not the
    // per-beat word a plain quarter would get.
    const beatIsJoined = isBeatInJoinedRun(beatIndex);
    const isJoinStart = isLinkGroupStart(beatIndex);
    const linkGroup = isJoinStart ? getLinkGroup(beatIndex) : { start: beatIndex, end: beatIndex, length: 1 };
    let fullRunRoles = null;

    if (beatIsJoined && !isJoinStart) {
      notesBox.classList.add('continues');       // drawn by the run's first beat
    } else {
      const map = buildSlotMap(linkGroup.start, linkGroup.end, displayWords);
      /* A lone beat keeps the app's own reading of its circles, which has
         deliberate exceptions - two sixteenths and a rest, say - that the
         general rule would flatten. */
      if (!tupletRun && linkGroup.length === 1) {
        map.roles = activeStates.map((on, i) => {
          if (!isRhythm && poetryState.syncopation.includes(beatStartPosition + i)) return 'note';
          const colour = getCircleColor(circlesInThisBeat, activeStates, i, beatIndex, displayWords);
          if (colour === 'active') return 'note';
          if (colour === 'inactive') return 'rest';
          return 'hold';
        });
      }
      fullRunRoles = map.span > 1 ? map.roles : null;
      notesBox._slotMap = map;
      notesBox._beats = tupletRun
        ? { start: beatIndex, end: beatIndex + tupletRun.beats - 1 } : { start: linkGroup.start, end: linkGroup.end };
      notesBox.dataset.roles = map.roles.join(',');
      notesBox.dataset.span = String(map.span);
      pendingNotation.push(notesBox);
    }

    group.appendChild(notesBox);

    // Fruit Rhythms names a note held over whole beats of a linked run -
    // a half, dotted half or whole note - with one word of its own,
    // instead of the per-beat fruit word a plain quarter would use. The
    // note need not fill the run: a half note and two quarters joined
    // across a bar still reads Orange.
    const FRUIT_SPAN_WORDS = { 2: 'Orange', 3: 'O-re-o', 4: 'Ba-ha hon-ey' };
    let fruitSpanWord = null;
    if (rhythmState.currentRhythmSystem === 'Fruit Rhythms' && !tupletRun &&
        (beatIsJoined || tiesOver(beatIndex))) {
      const run = getLinkGroup(beatIndex);
      const roles = fullRunRoles && isJoinStart
        ? fullRunRoles : rolesFromFlags(getLinkGroupFlags(run, displayWords), heldIntoBar(run.start));
      let at = 0;
      for (let b = run.start; b < beatIndex; b++) at += getBeatSubdivision(b);
      if (roles[at] === 'note') {
        let beats = 0, slot = at, b = beatIndex;
        while (b <= run.end) {
          const n = getBeatSubdivision(b);
          const rest = roles.slice(slot + (b === beatIndex ? 1 : 0), slot + n);
          if (b !== beatIndex && roles[slot] !== 'hold') break;   // the next note starts this beat
          if (rest.some(r => r !== 'hold')) { beats = 0; break; } // ends mid-beat: not a long note
          beats++; slot += n; b++;
        }
        if (beats && b > run.end) beats += tiedOverTicks(run.end, displayWords) / beatTicks();   // on over the bar line
        fruitSpanWord = beats > 1 ? (FRUIT_SPAN_WORDS[beats] || null) : null;
      }
    }

    if (isRhythm && !view.showSyllables) {
        // nothing under the notes (SYLLABLES)
    } else if (isRhythm) {
        const chantSyllables = getChantText(activeStates, rhythmState.currentRhythmSystem, circlesInThisBeat);
        const chantDiv = document.createElement('div');
        chantDiv.className = 'words';
        if (circlesInThisBeat === 4) {
            chantDiv.classList.add('sixteenth-chant');
        } else if (circlesInThisBeat === 3) {
            chantDiv.classList.add('triplet-chant');
        } else if (circlesInThisBeat === 2) {
            chantDiv.classList.add('eighth-chant');
        }

        const pattern = activeStates.map(a => a ? 'B' : 'G').join('/');

        if (fruitSpanWord) {
            // Starts under the notehead (the run's first slot), not
            // centred, and never widens the measure - see the CSS.
            chantDiv.classList.add('span-word');
            const wc = document.createElement('span');
            wc.className = 'word-container';

            const span = document.createElement('span');
            span.className = 'word';
            span.textContent = fruitSpanWord;
            wc.appendChild(span);
            chantDiv.appendChild(wc);
        } else if ((pattern === 'B/G/G/G' && circlesInThisBeat === 4) || (pattern === 'B/G/G' && circlesInThisBeat === 3)) {
            chantDiv.classList.add('single-syllable-whole');
            const wc = document.createElement('span');
            wc.className = 'word-container';

            const span = document.createElement('span');
            span.className = 'word';
            span.textContent = chantSyllables[0];
            wc.appendChild(span);
            chantDiv.appendChild(wc);
        } else {
            chantSyllables.forEach((syllable, i) => {
                const wc = document.createElement('span');
                wc.className = 'word-container';

                const span = document.createElement('span');
                span.className = 'word';
                if (syllable === '-') {
                    span.classList.add('rest');
                }
                span.textContent = syllable;
                wc.appendChild(span);
                chantDiv.appendChild(wc);
            });
        }
        group.appendChild(chantDiv);
    } else {
        const wordsDiv = document.createElement('div');
        wordsDiv.className = 'words';
        for (let circleIndex = 0; circleIndex < circlesInThisBeat; circleIndex++) {
            const idx = beatStartPosition + circleIndex;
            const wc = document.createElement('span');
            wc.className = 'word-container';
            if (idx === editingIndex && wordsEditable()) {
                const input = document.createElement('input');
                input.type = 'text';
                input.value = displayWords[idx];
                input.className = 'word-input';
                wc.appendChild(input);
                wordsDiv.appendChild(wc);
                setTimeout(() => { input.focus(); input.select(); });
                function cleanup() { input.removeEventListener('keydown', onKey); input.removeEventListener('blur', onBlur); }
                function onKey(e) {
                    if (e.key === 'Enter') { 
                      e.preventDefault(); 
                      typeWord(idx, input.value);
                      editingIndex = null; 
                      cleanup(); 
                      commitAndUpdateView(); 
                    }
                    else if (e.key === 'Escape') { e.preventDefault(); editingIndex = null; cleanup(); render(); }
                    else if (e.key === ' ' || e.code === 'Space') { 
                        e.preventDefault(); 
                        typeWord(idx, input.value);
                        editingIndex = idx + 1; 
                        if (editingIndex >= poetryState.words.length) {
                            poetryState.words.push('-');
                        }
                        cleanup(); 
                        commitAndUpdateView();
                    }
                    else if ((e.key === 'Backspace' || e.key === 'Delete') && input.value === '') { 
                      e.preventDefault(); 
                      typeWord(idx, '');
                      editingIndex = Math.max(idx - 1, 0); 
                      cleanup(); 
                      commitAndUpdateView(); 
                    }
                }
                function onBlur() { 
                  typeWord(idx, input.value);
                  editingIndex = null; 
                  cleanup(); 
                  commitAndUpdateView(); 
                }
                input.addEventListener('keydown', onKey);
                input.addEventListener('blur', onBlur);
            } else {
                const span = document.createElement('span');
                const word = displayWords[idx];
                if (isAffectedBySyncopation(idx) && !isPositionActive(idx, displayWords)) {
                    span.textContent = '';
                    span.className = 'word rest';
                } else {
                    span.textContent = (word === ' ' ? '' : (word || ''));
                    span.className = 'word';
                    if (word === '-' || word === '' || word === undefined) span.classList.add('rest');
                }
                if (wordsEditable()) {
                    span.addEventListener('click', () => {
                        while (poetryState.words.length <= idx) {
                            poetryState.words.push('-');
                        }
                        editingIndex = idx;
                        render();
                    });
                } else {
                    span.classList.add('frozen');
                }
                wc.appendChild(span);
                wordsDiv.appendChild(wc);
            }
        }
        group.appendChild(wordsDiv);
    }

    /* The count line: which beat of the measure this is. It sits at the
       bottom, under the syllables or the lyrics, which is where a class
       reads its counting. Beats swallowed by a run tuplet never get here —
       they return early — so the numbers stay one per column. */
    if (view.showBeatNumbers) {
      const count = document.createElement('div');
      count.className = 'beat-number';
      const perMeasure = Math.max(1, config.beatsPerMeasure);
      // With a pickup, beat one is the first beat of the first full measure,
      // so the partial measure counts backwards from the barline.
      const offset = activeState.hasPickupMeasure ? perMeasure - 1 : 0;
      count.textContent = String(((beatIndex + offset) % perMeasure) + 1);
      group.appendChild(count);
    }

    return group;
  }

  const SPLIT_ICON = '<svg viewBox="0 0 24 24"><path d="M20 5v6a3 3 0 0 1-3 3H5"/><path d="m9 10-4 4 4 4"/></svg>';
  const JOIN_ICON  = '<svg viewBox="0 0 24 24"><path d="M4 19v-6a3 3 0 0 1 3-3h12"/><path d="m15 6 4 4-4 4"/></svg>';

  const LINK_ICON  = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>';

  function createDivider(opts) {
    const o = opts || {};
    const isFinal = !!o.final;

    const divider = document.createElement('div');
    divider.className = isFinal ? 'final-measure-divider' : 'measure-divider';

    // Break this line in two, right here.
    if (o.splitAt != null) {
      const split = document.createElement('button');
      split.className = 'line-tool split';
      split.innerHTML = SPLIT_ICON;
      split.title = 'Start a new line here';
      split.addEventListener('click', (e) => {
        e.stopPropagation();
        setLineOverride(o.splitAt, 'break');
      });
      divider.appendChild(split);
    }

    // Pull the next line's first measure back up onto this one.
    if (o.joinAt != null) {
      const join = document.createElement('button');
      join.className = 'line-tool join';
      join.innerHTML = JOIN_ICON;
      join.title = 'Bring the next bar up onto this line';
      join.addEventListener('click', (e) => {
        e.stopPropagation();
        setLineOverride(o.joinAt, 'join');
      });
      divider.appendChild(join);
    }

    /* The chain on the bar line, under the arrow: ties what is sounding here
       over to the next bar (TIES OVER THE BAR LINE). It is on every bar line
       with a bar after it, the ends of lines among them, so breaking a line
       and tying over it never get in each other's way. */
    if (o.tieAt != null && rhythmEditable() && (barTieOffered() || isBarTied(o.tieAt))) {
      const on = isBarTied(o.tieAt);
      const tie = document.createElement('button');
      tie.type = 'button';
      tie.className = 'beat-link-btn bar-link-btn' + (on ? ' active' : '');
      tie.innerHTML = LINK_ICON;
      tie.title = on ? 'Untie these two bars' : 'Tie over the bar line';
      tie.setAttribute('aria-label', 'Tie over the bar line');
      tie.setAttribute('aria-pressed', String(on));
      tie.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleBarTie(o.tieAt);
      });
      divider.appendChild(tie);
    }

    /* How long the piece is counts as rhythm: a lesson that has frozen the
       rhythm, or capped the length, simply does not offer these. */
    if (isFinal && notesBoxElements.length > 0 && canRemoveMeasures()) {
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'delete-measure-btn';
      deleteBtn.textContent = 'X';
      deleteBtn.title = 'Delete the last bar';
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const config = getLayoutConfig();
        const beatsToRemove = config.beatsPerMeasure;

        if (currentMode === 'rhythm') {
          const minBeats = config.beatsPerMeasure;
          const newLength = Math.max(minBeats, rhythmState.beats.length - beatsToRemove);
          rhythmState.beats.length = newLength;
          for (const k in rhythmState.beatSubdivisions) {
            if (parseInt(k, 10) >= newLength) delete rhythmState.beatSubdivisions[k];
          }
          for (const k in rhythmState.linkedBeats) {
            if (parseInt(k, 10) >= newLength - 1) delete rhythmState.linkedBeats[k];
          }
          dropBarTies(rhythmState, newLength);
        } else {
          const ticksToRemove = beatsToRemove * 12;
          const newLength = Math.max(12, poetryState.canonical12.length - ticksToRemove);
          poetryState.canonical12.length = newLength;
          const newTotalBeats = Math.ceil(newLength / 12);
          for (const k in poetryState.beatSubdivisions) {
            if (parseInt(k, 10) >= newTotalBeats) delete poetryState.beatSubdivisions[k];
          }
          for (const k in poetryState.linkedBeats) {
            if (parseInt(k, 10) >= newTotalBeats - 1) delete poetryState.linkedBeats[k];
          }
          dropBarTies(poetryState, newTotalBeats);
          poetryState.words = fromCanonical12(poetryState.canonical12);
        }
        render();
      });
      divider.appendChild(deleteBtn);
    }

    if (isFinal && notesBoxElements.length > 0 && barCanBeAdded()) {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'add-measure-btn';
      addBtn.textContent = '+';
      addBtn.title = 'Add a bar';
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const config = getLayoutConfig();
        const beatsToAdd = config.beatsPerMeasure;

        if (currentMode === 'rhythm') {
          const sub = rhythmState.timeSignatureDenominator === 8 ? 3 : 2;
          for (let i = 0; i < beatsToAdd; i++) {
            rhythmState.beats.push(new Array(sub).fill(true));
          }
        } else {
          // rests, but for the words that wait: a note for each, as far as the bar goes
          let need = wordsWaiting() ? wholePoem().length - poetryState.words.filter(isNote).length : 0;
          const waiting = wordsWaiting() > 0;
          const from = poetryState.words.length;
          for (let i = 0; i < beatsToAdd * 12; i++) poetryState.canonical12.push('-');
          poetryState.words = fromCanonical12(poetryState.canonical12);
          for (let i = from; i < poetryState.words.length && need > 0; i++, need--) poetryState.words[i] = ' ';
          if (waiting) redistributeLyrics();
          writeGrid();
        }
        render();
      });
      divider.appendChild(addBtn);
    }

    return divider;
  }

  // A split or a join is an editorial choice, so it is remembered with the song.
  function setLineOverride(measureIndex, kind) {
    const st = getActiveState();
    if (!st.lineOverrides) st.lineOverrides = {};

    const perLine = Math.max(1, getLayoutConfig().measuresPerLine);
    const naturalBreak = isNaturalBreak(measureIndex, perLine, !!st.hasPickupMeasure);

    // Matching the natural layout means we can just forget the override.
    if ((kind === 'break' && naturalBreak) || (kind === 'join' && !naturalBreak)) {
      delete st.lineOverrides[measureIndex];
    } else {
      st.lineOverrides[measureIndex] = kind;
    }

    saveCurrentSongToLibrary();
    render();
  }

  function revalidateSyncopations() {
      if (poetryState.timeSignatureDenominator === 8) {
          poetryState.syncopation = [];
          poetryState.syncopationStates = {};
          return;
      }
  
      for (let i = poetryState.syncopation.length - 1; i >= 0; i--) {
          const syncTriggerPos = poetryState.syncopation[i];
          const syncStartIndex = syncTriggerPos - 1;

          const beatIndex = Math.floor(syncStartIndex / 2);
          if (getBeatSubdivision(beatIndex) !== 2 || getBeatSubdivision(beatIndex + 1) !== 2) {
              dismantleSyncopation(syncStartIndex);
              continue;
          }
  
          const isEvenPosition = syncStartIndex % 2 === 0;
          const isGroupIntact = syncStartIndex + 3 < poetryState.words.length && poetryState.words[syncStartIndex + 2] === '-';
  
          if (!isEvenPosition || !isGroupIntact) {
              dismantleSyncopation(syncStartIndex);
          }
      }
  }

  /* ------------------------------------------------------------------
     Sizing the grid, then printing the rhythm.

     Each beat's circles, notation and words sit on one column grid, so a
     column is as wide as the widest thing that has to fit in it: the dot,
     the word sung on it, or the notation the beat needs (a lone eighth,
     for instance, needs room for its flag before the next note).

     Widths have to be settled before the notes are drawn, because the
     notes are placed on the circles' measured positions.
     ------------------------------------------------------------------ */
  const COLUMN_MIN = 35;      // a dot plus its breathing room
  const WORD_PAD   = 8;       // space either side of a lyric

  function absOffsetX(el) {
    let x = 0;
    while (el) { x += el.offsetLeft; el = el.offsetParent; }
    return x;
  }

  function noteBoxHeight() {
    const v = parseFloat(getComputedStyle(container).getPropertyValue('--note-h'));
    return v || 84;
  }

  function layoutBeatsAndEngrave() {
    const groups = Array.from(container.querySelectorAll('.group'));
    if (!groups.length) return;
    const sizeH = noteBoxHeight();

    /* If anything on the page carries a tuplet number, every note box grows
       by the same amount so the number has room above the notes. The notes
       themselves do not change size, and giving every box the same height
       keeps the lyrics on one baseline across the line. */
    let extra = 0;
    for (const box of pendingNotation) {
      const m = box._slotMap;
      if (m && m.tuplets && m.tuplets.length) { extra = notationHeadroom(sizeH); break; }
    }
    container.style.setProperty('--note-extra', extra + 'px');
    const boxH = sizeH + extra;

    /* ---- read: what does each beat need? ---- */
    const needs = groups.map(g => {
      let need = COLUMN_MIN;
      // a span-word (Orange/Oreo/Baha honey for a linked half/dotted-half/
      // whole note) never widens the beat - it overflows past its box
      // instead, same as a beam or tie does.
      g.querySelectorAll('.words:not(.span-word) .word').forEach(w => {
        need = Math.max(need, w.offsetWidth + WORD_PAD);
      });
      const box = g.querySelector('.notes-box');
      if (box && box._slotMap) {
        need = Math.max(need, minSlotWidth(box._slotMap, boxH));
      }
      /* a tuplet spread across several beats should take up about the room
         those beats would have taken, so the bar still reads evenly */
      if (g.classList.contains('tuplet-run')) {
        const runBeats = Number(g.dataset.tupletBeats || 1);
        const slots = Number(g.style.getPropertyValue('--slots')) || 1;
        need = Math.max(need, (runBeats * defaultSubdivision() * COLUMN_MIN) / slots);
      }
      return need;
    });

    /* EASY's circles sit in a row however few slots the beat has, so the
       slots widen until the row fits inside the pill. */
    if (easyOn()) {
      const cs = getComputedStyle(groups[0]);
      const gutters = (parseFloat(cs.getPropertyValue('--gutter-l')) || 26)
                    + (parseFloat(cs.getPropertyValue('--gutter-r')) || 12) + 3;
      groups.forEach((g, i) => {
        const n = g.querySelectorAll('.easy-choice').length;
        const slots = Number(g.style.getPropertyValue('--slots')) || 1;
        if (n) needs[i] = Math.max(needs[i], (easyRowWidth(n) - gutters) / slots);
      });
    }

    /* a linked run shares one column width across all its beats */
    for (let i = 0; i < groups.length; i++) {
      const box = groups[i].querySelector('.notes-box');
      const span = box ? Number(box.dataset.span || 1) : 1;
      if (span > 1) {
        let widest = 0;
        for (let k = i; k < i + span && k < groups.length; k++) widest = Math.max(widest, needs[k]);
        for (let k = i; k < i + span && k < groups.length; k++) needs[k] = widest;
      }
    }

    /* ---- write: commit the column widths ---- */
    groups.forEach((g, i) => { g.style.setProperty('--slot-w', needs[i] + 'px'); });

    /* ---- read again, now that the grid is final, and draw ---- */
    for (const box of pendingNotation) {
      const group = box.closest('.group');
      if (!group) continue;
      const span = Number(box.dataset.span || 1);

      const centres = [];
      let g = group;
      for (let k = 0; k < span && g; k++) {
        g.querySelectorAll('.circles .circle').forEach(c => {
          centres.push(absOffsetX(c) + c.offsetWidth / 2);
        });
        g = g.nextElementSibling && g.nextElementSibling.classList.contains('group')
          ? g.nextElementSibling : null;
      }
      if (!centres.length) continue;

      const colW = centres.length > 1 ? centres[1] - centres[0] : COLUMN_MIN;
      const left = centres[0] - colW / 2;
      const width = (centres[centres.length - 1] + colW / 2) - left;
      const boxLeft = absOffsetX(box);

      const map = box._slotMap;
      const marks = {};
      const svg = engraveRhythm({
        sizeHeight: sizeH,
        roles: map.roles,
        slotTicks: map.slotTicks,
        slotBeat: map.slotBeat,
        slotSubGroup: map.slotSubGroup,
        tuplets: map.tuplets,
        compound: map.compound,
        slotCentres: centres.map(c => c - left),
        width: width,
        height: boxH,
        marks: marks
      });

      box.insertAdjacentHTML('beforeend', svg);
      const el = box.lastElementChild;
      el.style.left = (left - boxLeft) + 'px';

      // where its first and last notes stand on the page, for drawBarTies
      const onPage = it => ({ x: left + it.x, headW: it.headW });
      box._ends = marks.first
        ? { first: onPage(marks.first), last: onPage(marks.last), y: marks.tieY, SS: marks.SS } : null;
    }
    drawBarTies(boxH);
  }

  /* The ties that cross a bar line, drawn once every note has its place.
     On one line it is a single arc from note to note. Where the line breaks
     between the two bars it is written the way a printed score does it: the
     arc runs out to the bar line at the end of one line, and comes in to
     the note at the start of the next. Each is an SVG of its own, laid in
     the note's box like the notes are, so a saved picture gets it too. */
  function drawBarTies(boxH) {
    for (let i = 0; i < pendingNotation.length - 1; i++) {
      const box = pendingNotation[i], next = pendingNotation[i + 1];
      if (!box._ends || !next._ends || !tiesOver(box._beats.end)) continue;
      const from = box._ends.last, to = next._ends.first;
      const y = box._ends.y, SS = box._ends.SS;
      const line = box.closest('.line');

      const draw = (home, a, b) => {
        const x0 = a.x - a.headW / 2, w = b.x + b.headW / 2 - x0;
        const path = tieNode({ x: a.x - x0, headW: a.headW }, { x: b.x - x0, headW: b.headW }, y, SS);
        if (!path) return;
        home.insertAdjacentHTML('beforeend',
          '<svg class="rhythm-svg bar-tie" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + nz(w) + ' ' + nz(boxH)
          + '" width="' + nz(w) + '" height="' + nz(boxH)
          + '" fill="#000" stroke="none" aria-hidden="true" focusable="false">' + path + '</svg>');
        home.lastElementChild.style.left = nz(x0 - absOffsetX(home)) + 'px';
      };

      if (line === next.closest('.line')) {
        draw(box, from, to);
      } else {
        const bar = line.lastElementChild;                       // the bar line that ends this line
        draw(box, from, { x: absOffsetX(bar) - 2, headW: 0 });
        draw(next, { x: Math.max(absOffsetX(next), to.x - SS * 1.7), headW: 0 }, to);
      }
    }
  }

  /* For a redraw nobody asked for: the lettering has arrived, the window
     has another size, the Music Stand fits the bars again. Drawing takes a
     word's open box away, and what is typed next with it. So while one is
     open there is none, and none is needed: closing the box draws. And it
     waits while a finger is down: the tap would be lost, because what was
     touched is no longer there when the finger lifts. */
  let fingerDown = false, redrawOwed = false;
  window.addEventListener('pointerdown', () => { fingerDown = true; }, true);
  ['pointerup', 'pointercancel'].forEach(type => window.addEventListener(type, () => setTimeout(() => {
    fingerDown = false;                      // (the click comes just after the finger lifts)
    if (redrawOwed) redraw();
  }, 50), true));
  function redraw() {
    redrawOwed = fingerDown;
    if (!redrawOwed && !container.querySelector('.word-input')) render();
  }

  function render() {
    // Captured now, before a beat: in 'Wrap to fit' mode, measuring the
    // layout below empties #poem for a moment to lay measures out flat and
    // read their widths. A scrollable ancestor whose content has momentarily
    // vanished gets its scroll position clamped by the browser right then —
    // not after render() returns — so reading it fresh inside applyZoom(),
    // once the real content is back, is already too late; it reads the
    // clamped value, and the page has, in effect, already jumped. Only a
    // snapshot taken before any of this starts is trustworthy.
    const preservedScroll = stage ? { top: stage.scrollTop, left: stage.scrollLeft } : null;

    syncSyllables();
    container.innerHTML = '';
    notesBoxElements = [];
    pendingNotation = [];
    const config = getLayoutConfig();
    const activeState = getActiveState();
    const isRhythm = currentMode === 'rhythm';

    let totalBeatsNeeded = 0;

    if (isRhythm) {
      let numBeats = Math.max(1, rhythmState.beats.length);
      if (rhythmState.hasPickupMeasure) {
        const bodyBeats = numBeats > 1 ? numBeats - 1 : 0;
        const beatsInLastMeasure = bodyBeats % config.beatsPerMeasure;
        const paddedBodyBeats = (beatsInLastMeasure === 0 && bodyBeats > 0) ? bodyBeats : bodyBeats + (config.beatsPerMeasure - beatsInLastMeasure);
        totalBeatsNeeded = 1 + paddedBodyBeats;
      } else {
        const beatsInLastMeasure = numBeats % config.beatsPerMeasure;
        totalBeatsNeeded = (beatsInLastMeasure === 0 && numBeats > 0) ? numBeats : numBeats + (config.beatsPerMeasure - beatsInLastMeasure);
      }

      while (rhythmState.beats.length < totalBeatsNeeded) {
        const sub = rhythmState.timeSignatureDenominator === 8 ? 3 : 2;
        rhythmState.beats.push(new Array(sub).fill(true));
      }
    } else {
      revalidateSyncopations();
      trimExcessTrailingMeasures();

      let numBeats = Math.max(1, getTotalBeatsFromWords(poetryState.words));
      if (poetryState.hasPickupMeasure) {
        const bodyBeats = numBeats > 1 ? numBeats - 1 : 0;
        const beatsInLastMeasure = bodyBeats % config.beatsPerMeasure;
        const paddedBodyBeats = (beatsInLastMeasure === 0 && bodyBeats > 0) ? bodyBeats : bodyBeats + (config.beatsPerMeasure - beatsInLastMeasure);
        totalBeatsNeeded = 1 + paddedBodyBeats;
      } else {
        const beatsInLastMeasure = numBeats % config.beatsPerMeasure;
        totalBeatsNeeded = (beatsInLastMeasure === 0 && numBeats > 0) ? numBeats : numBeats + (config.beatsPerMeasure - beatsInLastMeasure);
      }

      while (poetryState.canonical12.length < totalBeatsNeeded * 12) {
        poetryState.canonical12.push('-');
      }

      poetryState.words = fromCanonical12(poetryState.canonical12);
    }

    const displayWords = isRhythm ? [] : poetryState.words;

    const allBeatGroups = [];
    let wordCursor = 0;
    for (let b = 0; b < totalBeatsNeeded; b++) {
      const beatStartPos = wordCursor;
      const S = getBeatSubdivision(b);
      allBeatGroups.push(createBeatGroup(b, beatStartPos, config, displayWords));
      wordCursor += S;
    }

    if (allBeatGroups.length === 0) return;
    forgetLostBeats(totalBeatsNeeded);

    // --- gather the beats into measures ---
    const measureEls = [];
    let cursor = 0;
    let measureCounter = 1;

    if (activeState.hasPickupMeasure) {
      const pickup = document.createElement('div');
      pickup.className = 'measure measure-pickup';
      pickup.appendChild(allBeatGroups[cursor++]);
      measureEls.push(pickup);
    }

    while (cursor < allBeatGroups.length) {
      const measure = document.createElement('div');
      measure.className = 'measure';

      const label = document.createElement('span');
      label.className = 'measure-number';
      label.textContent = measureCounter++;
      measure.appendChild(label);

      for (let i = 0; i < config.beatsPerMeasure && cursor < allBeatGroups.length; i++) {
        measure.appendChild(allBeatGroups[cursor++]);
      }
      measureEls.push(measure);
    }

    const grouped = buildLines(measureEls, config.measuresPerLine, activeState.lineOverrides || {});

    // the last beat before the bar with this index
    const lastBeatBefore = index => activeState.hasPickupMeasure
      ? (index - 1) * config.beatsPerMeasure
      : index * config.beatsPerMeasure - 1;

    grouped.forEach((group, li) => {
      const line = document.createElement('div');
      line.className = 'line';
      const isLastLine = li === grouped.length - 1;

      group.forEach((entry, mi) => {
        line.appendChild(entry.el);
        if (mi < group.length - 1) {
          // between two measures on the same line: offer to break here
          line.appendChild(createDivider({
            splitAt: group[mi + 1].index,
            tieAt: lastBeatBefore(group[mi + 1].index),
            cramped: lineIsCramped[li]
          }));
        }
      });

      // the barline that ends the line: offer to pull the next measure back up
      const next = grouped[li + 1];
      line.appendChild(createDivider({
        final: isLastLine,
        joinAt: next ? next[0].index : null,
        tieAt: next ? lastBeatBefore(next[0].index) : null
      }));

      container.appendChild(line);
    });

    layoutBeatsAndEngrave();
    applyZoom(preservedScroll);
    markCrampedLines(grouped);

    if (!isRhythm) syncQuickWrite();
    waitingStillTrue();
    watchImagesForRelayout();
    if (standAfterRender) standAfterRender();
    scheduleAutosave();          // every edit ends here (AUTO-SAVE)
  }

  /*
   * Line breaking is deliberate, not clever.
   *
   * Lines hold `perLine` measures. The user can override any individual break
   * with the handles on the barlines — 'break' forces a new line, 'join' pulls
   * the next measure back up. Nothing here reacts to how dense the music is;
   * when a line is too tight the app *offers* a split rather than taking one.
   *
   * The one automatic case is 'wrap', which the user opts into: there the
   * screen edges are walls and an over-wide line is split until it fits.
   */
  function buildLines(measureEls, perLine, overrides) {
    const N = Math.max(1, perLine);
    const hasPickup = !!getActiveState().hasPickupMeasure;
    const lines = [];
    let current = [];

    for (let i = 0; i < measureEls.length; i++) {
      if (i > 0) {
        const ov = overrides[i];
        const natural = isNaturalBreak(i, N, hasPickup);
        const isBreak = ov === 'break' ? true : ov === 'join' ? false : natural;
        if (isBreak) { lines.push(current); current = []; }
      }
      current.push({ el: measureEls[i], index: i });
    }
    if (current.length) lines.push(current);

    return view.overflow === 'wrap' ? enforceWalls(lines) : lines;
  }

  /*
   * Where a line would break if nobody had touched it.
   *
   * This is keyed to the measure's absolute position, not to how full the
   * current line happens to be. That matters: it keeps a split LOCAL. Pulling
   * one dense measure onto its own line leaves every later measure paired up
   * exactly where it was, instead of shunting the whole score along by one.
   *
   * A pickup shares the opening line with the first full measures.
   */
  function isNaturalBreak(i, N, hasPickup) {
    const offset = hasPickup ? 1 : 0;
    return i > offset && ((i - offset) % N === 0);
  }

  // 'Wrap to fit': split any line that would run past the edge of the screen.
  function enforceWalls(lines) {
    if (!stage || lines.length === 0) return lines;

    const widths = measureNaturalWidths(lines);
    if (!widths) return lines;

    const { availW } = stageMetrics();
    const scale = view.sizeMode === 'fixed'
      ? view.zoomPct / 100
      : (appliedScale || 1);
    const cap = availW / Math.max(0.05, scale);

    const out = [];
    lines.forEach(line => {
      let run = [], runW = 0;
      line.forEach(entry => {
        const w = widths.get(entry.el) || 0;
        if (run.length && runW + w > cap) { out.push(run); run = []; runW = 0; }
        run.push(entry);
        runW += w;
      });
      if (run.length) out.push(run);
    });
    return out;
  }

  // Lay the measures out off-screen for a moment so we can read their widths.
  function measureNaturalWidths(lines) {
    const all = [];
    lines.forEach(l => l.forEach(e => all.push(e.el)));
    if (all.length === 0) return null;

    const probe = document.createElement('div');
    probe.style.cssText =
      'position:absolute;top:0;left:0;visibility:hidden;pointer-events:none;' +
      'display:flex;align-items:flex-start;';
    all.forEach(el => probe.appendChild(el));

    const sample = createDivider({});
    probe.appendChild(sample);
    // Deliberately NOT appended to #poem: while #poem is between renders it
    // has no real children, and forcing layout on it here (offsetWidth does)
    // would collapse it and clamp the scrollable stage's scroll position —
    // the exact bug this measurement pass must not cause. Every class used
    // below is styled globally, not scoped to #poem, so measuring in body
    // gives identical sizes.
    document.body.appendChild(probe);

    const ds = getComputedStyle(sample);
    const dividerW = sample.offsetWidth
      + parseFloat(ds.marginLeft) + parseFloat(ds.marginRight);

    const widths = new Map();
    all.forEach(el => widths.set(el, el.offsetWidth + dividerW));

    document.body.removeChild(probe);
    return widths;
  }

  /*
   * Flag the line (or lines) that are holding the whole staff back, so the
   * barline handle on them can invite a split. A line only counts as cramped
   * when it is both the widest thing on the page AND small enough to be hard
   * to read — splitting anything else would not make the notation bigger.
   */
  const COMFORT_SCALE = 0.85;

  function markCrampedLines(grouped) {
    const lineEls = container.querySelectorAll('.line');
    const widths = Array.from(lineEls).map(l => l.getBoundingClientRect().width);
    const widest = Math.max.apply(null, widths.concat([0]));

    const tooSmall = view.sizeMode === 'fit'
      ? appliedScale < COMFORT_SCALE
      : false;

    let changed = false;
    lineIsCramped = widths.map((w, i) => {
      const multi = grouped[i] && grouped[i].length > 1;
      const flag = !!(tooSmall && multi && widest > 0 && w >= widest * 0.98);
      if (flag) changed = true;
      return flag;
    });

    // the flags are read while building, so paint them on directly here
    Array.from(lineEls).forEach((lineEl, i) => {
      lineEl.querySelectorAll('.line-tool.split').forEach(btn => {
        btn.classList.toggle('suggested', !!lineIsCramped[i]);
        btn.title = lineIsCramped[i]
          ? 'This line is what keeps the notation small — split it here'
          : 'Start a new line here';
      });
    });
    return changed;
  }

  // Measure widths depend on the note images, which decode asynchronously the
  // first time they are used. Re-run the layout once they have real dimensions.
  let awaitingImages = false;
  function watchImagesForRelayout() {
    if (awaitingImages) return;
    const pending = Array.from(container.querySelectorAll('img')).filter(img => !img.complete);
    if (pending.length === 0) return;

    awaitingImages = true;
    let remaining = pending.length;
    const done = () => {
      if (--remaining > 0) return;
      awaitingImages = false;
      redraw();
    };
    pending.forEach(img => {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }

  /* ==================================================================
     LESSONS
     ------------------------------------------------------------------
     Two halves that never meet. The first is the shell: one pass that
     puts the chrome into whatever state the policy asks for, so no
     individual control has to remember it is in a lesson. The second is
     the teacher's setup sheet, which only ever writes a draft policy and
     turns it into a link.

     The link carries the policy and the teacher's exercises, and it is
     one-way on purpose: there is nothing in it to unlock, and a teacher
     keeps working in their own library, which the link never touches.
     ================================================================== */

  const soundlookBtn = document.getElementById('soundlook-btn');
  const sideSwitchEl = document.querySelector('.side-switch');
  const lessonSetupBtn = document.getElementById('lessonSetupBtn');
  const taskStrip = document.getElementById('task-strip');
  const taskStripTitle = document.getElementById('task-strip-title');
  const taskStripNote = document.getElementById('task-strip-note');
  const previewBar = document.getElementById('preview-bar');
  const previewExitBtn = document.getElementById('preview-exit-btn');

  /* A class rather than the hidden attribute: the side-switching rules
     already set display on some of these, and a policy has to win. */
  function showHide(el, on) { if (el) el.classList.toggle('policy-off', !on); }

  function applyPolicyToShell() {
    const inLesson = !!policy;
    document.body.classList.toggle('in-lesson', inLesson);
    document.body.classList.toggle('rhythm-frozen', !rhythmEditable());
    document.body.classList.toggle('words-frozen', !wordsEditable());

    showHide(sideSwitchEl, !onlySide());
    showHide(rhythmModeBtn, sideAllowed('rhythm'));
    showHide(poetryModeBtn, sideAllowed('poetry'));

    /* Song Writer's silos (2026-11-30). Sound/Look: the Sound tab is the
       lesson's Sound options, with Setup's count-in (still a sound switch);
       Look's sizes, fonts, lights and lines (.look-view — the line split
       buttons among them, Options' until 2026-12-20) are its Look options,
       and the counting system keeps the rule it had on the toolbar (below).
       On the page's dots and numbers and Look's Detail tab are the layout's
       and go with a locked one (syncSoundLook, each time the popover opens). The button
       itself never goes: How this works is at its popover's foot, and
       always stays. Setup never goes either — the meter and the tempo
       always read back. */
    showHide(soundlookBtn, true);
    showHide(introToggle, shellAllows('sound'));
    document.querySelectorAll('#look-pane .look-view').forEach(el => showHide(el, shellAllows('view')));
    showHide(presentBtn, shellAllows('present'));
    showHide(copyVisualBtn, shellAllows('picture'));
    showHide(pictureColorDots ? pictureColorDots.closest('.inline-check') : null, shellAllows('picture'));

    /* With no moving between the exercises, the Library still holds Save
       picture if the lesson has that (2026-12-27, bug scan 44): the window
       without the list. */
    showHide(songChip, libraryMode() !== 'none' || shellAllows('picture'));
    showHide(librarySongList, libraryMode() !== 'none');

    // Writing words is the one editor a lesson can take away outright.
    showHide(textEditorBtn, wordsEditable());
    showHide(writePanel, wordsEditable());

    // A student's library is the lesson; none of the authoring lives there.
    showHide(newSongBtn, !inLesson);
    showHide(saveAsBtn, !inLesson);
    showHide(shelfBtn, !inLesson);
    showHide(importExportBtn, !inLesson);
    showHide(lessonSetupBtn, !inLesson);

    /* Look's Detail tab — the layout — goes when the layout is locked
       (lookTabsOffered); the beat-dot button never goes at all, which is
       why it is not listed anywhere above. */
    document.body.classList.toggle('layout-locked', !layoutEditable());
    syncDotsToggle();

    /* Syllable systems: a single system is not a choice, so the dropdown
       goes and the syllables simply appear in it. */
    if (rhythmSystemsDropdown) {
      const offered = systemsOffered();
      const want = offered.join(' ');
      if (rhythmSystemsDropdown.dataset.offered !== want) {
        rhythmSystemsDropdown.dataset.offered = want;
        rhythmSystemsDropdown.innerHTML = '';
        offered.forEach(name => {
          const opt = document.createElement('option');
          opt.textContent = name;
          rhythmSystemsDropdown.appendChild(opt);
        });
      }
      if (offered.length && offered.indexOf(rhythmState.currentRhythmSystem) === -1) {
        rhythmState.currentRhythmSystem = offered[0];
      }
      rhythmSystemsDropdown.value = rhythmState.currentRhythmSystem;
      syncSyllables();
    }
    syncSetup();

    /* Close the toolbar over whatever has gone: a group with nothing left
       in it would still draw its divider, and the group after it would
       carry a border with nothing to its left. */
    const groups = Array.from(document.querySelectorAll('.toolbar .tool-group'));
    /* Cleared first so the widths below are read with nothing hidden from a
       previous pass. A child can also be hidden by the side-switching CSS
       rather than by the policy — the rhythm syllable dropdown on the
       Poetry side — so this measures instead of trusting the class. */
    groups.forEach(g => g.classList.remove('policy-off', 'is-first'));
    let seenFirst = false;
    groups.forEach(group => {
      const live = Array.from(group.children).some(el => el.offsetWidth > 0);
      group.classList.toggle('policy-off', !live);
      if (live && !seenFirst) { group.classList.add('is-first'); seenFirst = true; }
    });

    if (taskStrip) {
      taskStrip.hidden = !inLesson;
      if (inLesson) {
        taskStripTitle.textContent = (lessonMeta && lessonMeta.title) || 'Lesson';
        taskStripNote.textContent = taskBlurb();
      }
    }
    updateNotKept();

    updateTimeSignatureDisplay();
  }

  /* ---- opening a lesson link -------------------------------------- */

  const LESSON_SOURCE_KEY = 'rhythm_poetry_lesson_sources_v1';

  function slugify(text) {
    return String(text || 'lesson').toLowerCase().replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '').slice(0, 32) || 'lesson';
  }

  /* Null when the address holds no lesson. One that cannot be read — cut
     short by an email, most often — is still a lesson link: it answers an
     empty one, which openLesson() refuses, and the student is told
     (2026-12-27; Ostinato Builder's bug 16). */
  function checkUrlForLesson() {
    let raw = null;
    [window.location.hash, window.location.search].forEach(part => {
      const params = new URLSearchParams(part.replace(/^[#?]/, ''));
      if (!raw && params.has('lesson')) raw = params.get('lesson') || '';
    });
    if (raw === null) return null;
    const payload = raw ? decodeSongFromUrl(raw) : null;
    return (payload && payload.lesson) ? payload : {};
  }

  function readLessonSources() {
    if (previewLibrary) return JSON.parse(JSON.stringify(previewSources));
    let map = null;
    try { map = JSON.parse(localStorage.getItem(LESSON_SOURCE_KEY) || '{}'); } catch (e) {}
    return Object.assign({}, map, heldWork().sources);
  }

  function writeLessonSources(map) {
    const h = heldWork();
    let there = {};
    try {
      localStorage.setItem(LESSON_SOURCE_KEY, JSON.stringify(map));
      if (!Object.keys(h.sources).length) return;
      h.sources = {};
    } catch (e) {        // no room: held for this tab (WHEN THE BROWSER CANNOT KEEP IT)
      try { there = JSON.parse(localStorage.getItem(LESSON_SOURCE_KEY) || '{}') || {}; } catch (e2) {}
      Object.keys(map).forEach(id => {
        if (JSON.stringify(map[id]) !== JSON.stringify(there[id])) h.sources[id] = map[id];
      });
    }
    keepHeldWork();
  }

  /* WHICH EXERCISE IS THIS (2026-12-27; Ostinato Builder's bug 13). An
     exercise used to be filed under the lesson's name and its place in the
     list, and anything already there was kept. So a second lesson called
     "Warm-up", or a corrected one, or any two named in Chinese (the name
     kept only a–z and 0–9), opened the first one's music.

     Now the id comes from the whole name of the lesson, the exercise's name
     and its music. The same link finds the student's work again; a lesson
     sent again with one exercise put right brings that one new and keeps
     their work in the others.

     The untouched originals are searched first: they say which exercise a
     record really is, and one filed the old way before this keeps the id
     it has, and the work in it. */
  function lessonSongId(title, fresh, place, lib, sources, taken) {
    const music = rawSongKey(fresh);
    const old = 'lesson_' + slugify(title) + '_' + place;
    const known = Object.keys(sources).find(id => {
      const src = sources[id];
      if (!src || !lib[id] || taken.indexOf(id) !== -1 || src.title !== fresh.title) return false;
      /* (An old-style original was written over by the next lesson of that
         name while the first one's music stayed on the page. Under another
         exercise's name, that is not this student's work on this one.) */
      if (src.lesson !== undefined ? src.lesson !== title : (id !== old || lib[id].title !== fresh.title)) return false;
      return rawSongKey(src) === music;
    });
    if (known) return known;
    const stem = 'lesson_' + slugify(title) + '_' + shortHash([title, fresh.title, music].join('\n'));
    let id = stem;
    for (let n = 2; taken.indexOf(id) !== -1; n++) id = stem + '_' + n;     // the same exercise twice in one lesson
    return id;
  }

  // 53 bits of a text, in letters and digits (cyrb53)
  function shortHash(text) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      a = Math.imul(a ^ c, 2654435761);
      b = Math.imul(b ^ c, 1597334677);
    }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }

  /* An earlier version of this lesson that was opened and never touched
     has nothing of anyone's in it. It goes, or a teacher trying out their
     own link after every change would fill their Library with copies. */
  function dropUntouched(title, lib, sources, keep) {
    Object.keys(sources).forEach(id => {
      const src = sources[id], rec = lib[id];
      if (!src || src.lesson !== title || keep.indexOf(id) !== -1) return;
      if (rec && (rec.title !== src.title || rawSongKey(rec) !== rawSongKey(src))) return;
      delete lib[id];
      delete sources[id];
    });
  }

  // (keepBoth names a copy after its exercise and the moment it was made)
  function lessonCopiesOf(id, library) {
    return Object.keys(library).filter(k => k.indexOf(id + '_') === 0 && /^[a-z0-9]{8,}$/.test(k.slice(id.length + 1)));
  }

  /* The exercises land in the student's own library under ids derived from
     the lesson (lessonSongId), so opening the same link twice is not two copies — and,
     more to the point, a student who comes back tomorrow finds yesterday's
     work rather than a blank sheet. The teacher's untouched original is
     kept alongside, which is what "Start this one again" restores. */
  function openLesson(payload) {
    const p = normalizePolicy(payload.policy);
    if (!p) return null;

    const title = (payload.title && String(payload.title).trim()) || 'Lesson';
    const library = getStoredLibrary();
    const sources = readLessonSources();
    const ids = [];

    (Array.isArray(payload.songs) ? payload.songs : []).forEach((song, i) => {
      if (!song || typeof song !== 'object') return;
      const fresh = normalizeSong({ ...song, id: 'lesson_', isCustom: true, createdAt: Date.now() + i });
      // (a lesson made before exercises were stripped of it could carry this)
      delete fresh.received; delete fresh.receivedAt; delete fresh.book; delete fresh.layout;
      const id = fresh.id = lessonSongId(title, fresh, i, library, sources, ids);
      if (!library[id]) library[id] = JSON.parse(JSON.stringify(fresh));   // seeded once only
      sources[id] = Object.assign(fresh, { lesson: title });               // always pristine
      ids.push(id);
    });

    if (!ids.length) return null;
    dropUntouched(title, library, sources, ids);
    // the copies made when two tabs had both changed an exercise (keepBoth) belong to the lesson too
    ids.slice().forEach(id => ids.push(...lessonCopiesOf(id, library)));

    saveStoredLibrary(library, { lesson: true });
    writeLessonSources(sources);

    const layoutSnap = payload.layout && typeof payload.layout === 'object' ? payload.layout : null;
    policy = lessonSides(p, library, ids);
    lessonMeta = { title: title, songIds: ids, layout: layoutSnap };

    /* The lesson brings the teacher's layout with it, and locks it. There
       would be no point narrowing the vocabulary in Layout Settings if the
       first thing a student could do was open that sheet and widen it
       again. The beat-dot button is deliberately not part of this.

       For the lesson only (2026-11-30). It used to be stored as the
       person's own, locked for good — the plain app afterwards had no
       Layout settings and the lesson's one meter, a teacher testing their
       own link included. Now it is held on screen (holdLayout: never
       stored) and kept with the lesson for this tab, so a reload keeps it
       and the plain app brings the person's own back (OPEN IN THIS TAB). */
    if (layoutSnap) holdLayout(layoutSnap);
    else syllablesForThisPiece();

    const first = landOnLesson(library, ids, null);
    rememberOpenLesson(first);
    return first;
  }

  /* A side the lesson has nothing for has no tab (2026-12-27, bug scan 14).
     "Which sides" is on for both unless the teacher turns one off, so a
     lesson of one rhythm had a Poetry tab, which opened a poem of the
     student's own, saved what they did to it, and sent it to the teacher.
     Decided as the lesson opens, so it holds for links already sent. */
  function lessonSides(p, library, ids) {
    const has = side => ids.some(id => songSide(library[id]) === side);
    const both = { rhythm: p.sides.rhythm && has('rhythm'), poetry: p.sides.poetry && has('poetry') };
    // (exercises only on a side that was turned off: they are what there is)
    p.sides = both.rhythm || both.poetry ? both : { rhythm: has('rhythm'), poetry: has('poetry') };
    return p;
  }

  /* Each side's first exercise becomes that side's song, and the lesson
     opens on `current` if it is one of them, else on a side the lesson
     actually offers. */
  function landOnLesson(library, ids, current) {
    const wanted = onlySide() || (songSide(library[ids[0]]) === 'poetry' ? 'poetry' : 'rhythm');
    ['rhythm', 'poetry'].forEach(side => {
      const first = ids.find(id => songSide(library[id]) === side);
      currentSongIds[side] = first || null;
      currentSongTitles[side] = first ? library[first].title : '';
    });
    if (current && ids.indexOf(current) !== -1) return current;
    return currentSongIds[wanted] || ids[0];
  }

  /* ---- OPEN IN THIS TAB ------------------------------------------
     The link leaves the address once the lesson is open (so a whole
     lesson never sits in the address bar), which used to mean a reload
     ended the lesson — and, with its layout no longer stored, would hand
     a student the whole app. So the open lesson is kept for this tab in
     sessionStorage, and the address reads …#in-lesson: a reload opens the
     lesson again, on the exercise that was open; the plain app's address,
     in the same tab, is the plain app (Song Writer's way, L23). Not while
     a teacher previews, and never in the Music Stand. */
  const OPEN_LESSON_KEY = 'rhythm_poetry_open_lesson_v1';
  const IN_LESSON_HASH = '#in-lesson';

  function rememberOpenLesson(current) {
    if (previewing || !lessonMeta || !policy || EMBEDDED) return;
    /* Nothing would be there to come back to (this browser keeps nothing at
       all): the link stays in the address, so a reload opens it afresh. */
    if (!heldSafe) return;
    try {
      sessionStorage.setItem(OPEN_LESSON_KEY, JSON.stringify({
        title: lessonMeta.title, songIds: lessonMeta.songIds, policy: policy,
        layout: lessonMeta.layout || null, current: current || null
      }));
    } catch (e) { return; }
    try {
      if (window.location.hash !== IN_LESSON_HASH || window.location.search) {
        window.history.replaceState(null, document.title, window.location.pathname + IN_LESSON_HASH);
      }
    } catch (e) {}
  }

  function reopenLessonFromSession() {
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(OPEN_LESSON_KEY) || 'null'); } catch (e) {}
    if (!saved) {
      // (…#in-lesson copied into another tab, which has no lesson open: the plain app)
      if (window.location.hash === IN_LESSON_HASH) {
        try { window.history.replaceState(null, document.title, window.location.pathname + window.location.search); } catch (e) {}
      }
      return null;
    }
    if (window.location.hash !== IN_LESSON_HASH) {
      try { sessionStorage.removeItem(OPEN_LESSON_KEY); } catch (e) {}   // the plain app: the lesson is over in this tab
      return null;
    }
    const library = getStoredLibrary();
    const ids = (Array.isArray(saved.songIds) ? saved.songIds : []).filter(id => library[id]);
    const p = normalizePolicy(saved.policy);
    if (!ids.length || !p) return null;
    policy = lessonSides(p, library, ids);
    const layoutSnap = saved.layout && typeof saved.layout === 'object' ? saved.layout : null;
    lessonMeta = { title: saved.title || 'Lesson', songIds: ids, layout: layoutSnap };
    if (layoutSnap) holdLayout(layoutSnap);
    else syllablesForThisPiece();
    return landOnLesson(library, ids, saved.current);
  }

  /* Put one exercise back the way the teacher sent it. A copy that was made
     because two tabs had both changed it (ANOTHER TAB) goes back to the
     exercise it is a copy of. */
  function restoreLessonSong(id) {
    const sources = readLessonSources();
    const library = getStoredLibrary();
    const source = sources[id] || (library[id] && sources[library[id].derivedFrom]);
    if (!source) return false;
    const fresh = JSON.parse(JSON.stringify(source));
    delete fresh.lesson;
    if (fresh.id !== id) Object.assign(fresh, { id: id, title: library[id].title, derivedFrom: fresh.id });
    library[id] = fresh;
    saveStoredLibrary(library);
    if (id === getCurrentSongId()) loadSongById(id);
    else SIDES.forEach(side => { if (currentSongIds[side] === id) opened[side] = null; });   // the other tab's: opened afresh
    return true;
  }

  /* Clear All, from the Classroom's app bar (RhythmPoetryWork.startOver,
     2026-12-01, the user: "a Clear All button that reverts the work to
     what the teacher sent out"): every exercise of the open lesson back
     the way the teacher sent it, the one on screen too, at once. Not in a
     lesson → null, and the Classroom opens the teacher's link again (a
     shared song is never saved over, so that is the song as it was sent). */
  function startLessonOver() {
    if (!lessonMeta || previewing) return null;
    const sources = readLessonSources();
    const ids = lessonMeta.songIds.filter(id => sources[id]);
    if (!ids.length) return null;
    /* In one write, so another tab with this lesson open never sees it half
       done. A copy made because two tabs had changed the same exercise
       (keepBoth) is not something the teacher sent, so it goes. */
    const library = getStoredLibrary(), from = {};
    lessonMeta.songIds.forEach(id => {
      if (sources[id]) {
        library[id] = JSON.parse(JSON.stringify(sources[id]));
        delete library[id].lesson;
      } else {
        from[id] = library[id] && library[id].derivedFrom;
        delete library[id];
      }
      delete heldWork().mine[id];
    });
    saveStoredLibrary(library);
    lessonMeta.songIds = ids;
    clearTimeout(autosaveTimer);
    SIDES.forEach(side => {
      let id = currentSongIds[side];
      opened[side] = null;             // what was on that screen is gone: nothing of it is left to save
      if (!id) return;
      if (ids.indexOf(id) === -1) id = ids.indexOf(from[id]) !== -1 ? from[id] : getSongIdsBySide(library, side)[0] || ids[0];
      currentSongIds[side] = id;
      currentSongTitles[side] = library[id].title;
    });
    loadSongById(getCurrentSongId());
    return { ok: true, count: ids.length };
  }

  /* ==================================================================
     LAYOUT SETTINGS — their controls
     ------------------------------------------------------------------
     A sheet of their own until 2026-12-20; now two places in Look (the
     user's design): On the page — the three on-screen flags in `view` —
     is in Style, and everything that writes to `layout` is the Detail
     tab. All of it takes effect immediately, for whoever is using the
     app. There is no draft and no apply button: you are arranging the
     room you are standing in, and a student link is a photograph of it.
     ================================================================== */

  const layoutShowList = document.getElementById('layout-show');
  const layoutMeterSimple = document.getElementById('layout-meter-simple');
  const layoutMeterCompound = document.getElementById('layout-meter-compound');
  const layoutMeterNote = document.getElementById('layout-meter-note');
  const layoutPickupList = document.getElementById('layout-pickup');
  const layoutDivideList = document.getElementById('layout-divide');
  const layoutFamSeg = document.getElementById('layout-fam-seg');
  const layoutFamNote = document.getElementById('layout-fam-note');
  const layoutVocabBox = document.getElementById('layout-vocab');
  const layoutJoinsList = document.getElementById('layout-joins');
  const dotsToggleBtn = document.getElementById('dots-toggle-btn');

  let layoutFamily = 'simple';

  /* Detail's pictures (optionPictures, at the end) follow the buttons'
     classes by themselves; this asks them to look again after a change
     that moved no class — a meter going, the number of EASY circles. */
  let refreshOptionPics = function () {};

  const FAMILY_LABEL = {
    simple:   'A beat counted in two — 2/4, 3/4, 4/4, 5/4, 6/4.',
    compound: 'A beat counted in three — 6/8, 9/8, 12/8.'
  };

  const DIVIDE_SWITCHES = [
    { key: 'sixteenths', name: 'Sixteenth notes',
      desc: 'The + button, splitting a beat into sixteenths' },   // "into four" until the picture beside it began drawing six in 6/8
    { key: 'tuplets', name: 'Triplets / duplets',
      desc: 'The − button, borrowing the other division' },
    { key: 'subTuplets', name: 'Subdivided triplets / duplets',
      desc: 'Pressing − again to split the borrowed division' }
  ];

  const SHOW_SWITCHES = [
    { key: 'showDots', name: 'Beat dots',
      desc: 'The tappable circles above each note' },
    { key: 'showMeasureNumbers', name: 'Bar numbers',
      desc: 'Small numbers above each bar' },
    { key: 'showBeatNumbers', name: 'Beat numbers',
      desc: 'A count line under the staff — 1, 2, 3, 4' }
  ];

  function switchRow(name, desc, on, onClick, opts) {
    const o = opts || {};
    const btn = document.createElement('button');
    btn.className = 'switch-row' + (on ? ' active' : '') + (o.soon ? ' soon' : '');
    btn.innerHTML =
      '<span class="switch-name"></span>' +
      '<span class="switch-desc"></span>' +
      '<span class="switch-pill"></span>';
    btn.querySelector('.switch-name').textContent = name;
    btn.querySelector('.switch-desc').textContent = desc;
    if (o.soon) {
      btn.disabled = true;
      const tag = document.createElement('span');
      tag.className = 'soon-tag';
      tag.textContent = 'Coming soon';
      btn.appendChild(tag);
    } else {
      btn.addEventListener('click', onClick);
    }
    return btn;
  }

  /* ---- drawing one shape of the vocabulary -------------------------
     Straight through the engraver the staff itself uses, so a picture in
     this sheet can never drift from what it turns into on the page. */

  /* 15 and 40 until 2026-12-21, when Detail's tiles became one small
     uniform grid (the user: the pictures "resized … a cleaner design"). */
  const CELL_SLOT_W = 11.5;
  const CELL_SIZE_H = 30;

  function engraveCell(pattern, slots, compound) {
    const beat = compound ? 36 : 24;
    const per = beat / slots;
    const flags = patternToFlags(pattern);
    const tup = beatSlotTupletIn(slots, compound);
    const tuplets = tup
      ? [{ from: 0, to: slots - 1, count: tup.count, inSpaceOf: tup.inSpaceOf, show: tup.show }]
      : [];
    const centres = [];
    for (let i = 0; i < slots; i++) centres.push(CELL_SLOT_W / 2 + i * CELL_SLOT_W);
    const sizeH = CELL_SIZE_H;
    const boxH = sizeH + (tup ? notationHeadroom(sizeH) : 0);

    return engraveRhythm({
      roles: rolesFromFlags(flags),
      slotTicks: new Array(slots).fill(per),
      slotBeat: new Array(slots).fill(0),
      slotSubGroup: new Array(slots).fill(0),
      tuplets: tuplets,
      slotCentres: centres,
      width: CELL_SLOT_W * slots,
      height: boxH,
      sizeHeight: sizeH
    });
  }

  /* A run of linked beats, drawn the way the staff would draw it. The box
     is only as wide as the drawing needs — a whole note has one notehead
     and seven silent slots after it, and a cell padded out to the full
     four beats would be mostly empty space. A note the planner writes as
     two tied ones (three beats of compound time: a dotted half tied to a
     dotted quarter) reaches past its one onset, so the planner is asked
     where the drawing ends and the columns close up to keep it a cell. */
  const SPAN_PIC_W = 60;
  function engraveSpanCell(pattern, beats, compound) {
    const perBeat = compound ? 3 : 2;
    const slots = beats * perBeat;
    const per = (compound ? 36 : 24) / perBeat;
    const flags = patternToFlags(pattern);
    const slotBeat = [];
    for (let i = 0; i < slots; i++) slotBeat.push(Math.floor(i / perBeat));

    let lastOnset = 0;
    for (let i = 0; i < slots; i++) if (flags[i]) lastOnset = i;

    const map = {
      roles: rolesFromFlags(flags),
      slotTicks: new Array(slots).fill(per),
      slotBeat: slotBeat,
      slotSubGroup: slotBeat.slice(),
      tuplets: [],
      compound: compound
    };
    let last = lastOnset;
    planNotation(map).forEach(it => { if (it.slot > last) last = it.slot; });
    const slotW = last > lastOnset
      ? Math.max(4, Math.min(CELL_SLOT_W, SPAN_PIC_W / (last + 1.5)))
      : CELL_SLOT_W;

    const centres = [];
    for (let i = 0; i < slots; i++) centres.push(slotW / 2 + i * slotW);

    return engraveRhythm(Object.assign({}, map, {
      slotCentres: centres,
      width: (last + (last > lastOnset ? 2.2 : 1.4)) * slotW,   // the tied note's own dot needs room too
      height: CELL_SIZE_H,
      sizeHeight: CELL_SIZE_H
    }));
  }

  /* Three notes in the time of two beats, or of four: the quarter-note and
     half-note triplets. Shown inside the triplet group rather than switched
     separately — they are the same idea at a larger size. */
  function engraveRunTriplet(beats) {
    const slots = 3;
    const per = (beats * 24) / slots;
    const sizeH = CELL_SIZE_H;
    const boxH = sizeH + notationHeadroom(sizeH);
    const centres = [];
    for (let i = 0; i < slots; i++) centres.push(CELL_SLOT_W / 2 + i * CELL_SLOT_W);
    return engraveRhythm({
      roles: ['note', 'note', 'note'],
      slotTicks: new Array(slots).fill(per),
      slotBeat: [0, 0, 0],
      slotSubGroup: [0, 0, 0],
      tuplets: [{ from: 0, to: slots - 1, count: 3, inSpaceOf: 2, show: 3 }],
      slotCentres: centres,
      width: CELL_SLOT_W * slots,
      height: boxH,
      sizeHeight: sizeH
    });
  }

  /* ---- reading and writing the layout's vocabulary ----------------- */

  function layoutCells(fam, slots) {
    const stored = layout.cells[fam][slots];
    return (Array.isArray(stored) && stored.length) ? stored : patternsFor(slots);
  }

  function setLayoutCells(fam, slots, list) {
    const all = patternsFor(slots);
    const ordered = all.filter(x => list.indexOf(x) !== -1);
    if (ordered.length >= all.length) delete layout.cells[fam][slots];
    else layout.cells[fam][slots] = ordered;
  }

  /* What a shape sounds like, independent of the grid it is stored on: a
     run of notes and rests with their lengths, holds folded into the note
     before them and neighbouring rests folded together — exactly what the
     engraver does when it turns slots into noteheads.

     This matters because a quarter note can be written as XO on the
     eighth grid or XOOO on the sixteenth one, and those engrave to the
     same picture. A teacher should be asked about "ta" once. */
  /* Engrave the shape once at a fixed width, with the notes at their real
     positions in the beat rather than one per column, and use the drawing
     itself as the signature. Nothing else is as trustworthy: two shapes
     are the same picture exactly when they draw the same picture, and
     that stays true however the engraver's own rules change.

     It settles the awkward cases correctly and for the right reason. A
     quarter written on the triplet grid loses its bracket — the engraver
     drops a tuplet that only has one note in it — so it folds into the
     plain quarter. A duplet in compound time keeps its 2, so it does not
     fold into the two dotted eighths that last exactly as long.

     The width is generous so the one length that depends on column width,
     a partial beam's stub, clamps to the same value at every division. */
  const SIG_W = 240;
  const SIG_SIZE_H = 40;   // its own size: a signature must not change when the tiles are resized
  function soundSignature(pattern, slots, compound) {
    const beat = compound ? 36 : 24;
    const per = beat / slots;
    const tup = beatSlotTupletIn(slots, compound);
    const centres = [];
    for (let i = 0; i < slots; i++) centres.push((i * per / beat) * SIG_W);
    return engraveRhythm({
      roles: rolesFromFlags(patternToFlags(pattern)),
      slotTicks: new Array(slots).fill(per),
      slotBeat: new Array(slots).fill(0),
      slotSubGroup: new Array(slots).fill(0),
      tuplets: tup
        ? [{ from: 0, to: slots - 1, count: tup.count, inSpaceOf: tup.inSpaceOf, show: tup.show }]
        : [],
      slotCentres: centres,
      width: SIG_W,
      height: SIG_SIZE_H,
      sizeHeight: SIG_SIZE_H
    });
  }

  /* Every shape the app can write in one family, folded down to one entry
     per distinct sound and drawn from the sparsest grid it fits on, which
     is the simplest picture.

     The fold runs across the whole family, not group by group, so a
     quarter note held across a triplet grid is the same quarter note that
     is already in Quarters, eighths & rests — it is offered once, in the
     group a musician would look for it in, and switching it off there
     switches it off everywhere it could have been written. */
  const pictureCache = {};
  function familyPictures(fam) {
    if (pictureCache[fam]) return pictureCache[fam];
    const compound = fam === 'compound';
    const bySig = {};
    const order = [];
    VOCAB_GROUPS.forEach(group => {
      groupCells(group, fam).forEach(entry => {
        entry.patterns.forEach(pattern => {
          const sig = soundSignature(pattern, entry.slots, compound);
          if (!bySig[sig]) {
            bySig[sig] = { group: group.id, slots: entry.slots, pattern: pattern, members: [] };
            order.push(bySig[sig]);
          }
          bySig[sig].members.push({ slots: entry.slots, pattern: pattern });
          if (entry.slots < bySig[sig].slots) {
            bySig[sig].slots = entry.slots;
            bySig[sig].pattern = pattern;
          }
        });
      });
    });
    pictureCache[fam] = order;
    return order;
  }

  /* Spans are pictures too, and the sheet treats them the same way — but
     they are stored separately, so every read and write branches on kind.
     A span picture names one run length; a cell picture names one sound
     that may live on several grids. */
  function groupSpanPictures(group, fam) {
    const spec = group.spans && group.spans[fam];
    if (!spec) return [];
    const out = [];
    Object.keys(spec).forEach(k => {
      const beats = parseInt(k, 10);
      spec[k].forEach(pattern => out.push({ kind: 'span', group: group.id, beats: beats, pattern: pattern }));
    });
    return out;
  }

  function groupPictures(group, fam) {
    return familyPictures(fam)
      .filter(p => p.group === group.id)
      .concat(groupSpanPictures(group, fam));
  }

  function pictureIsOn(pic, fam) {
    if (pic.kind === 'span') return spansOn(fam, pic.beats).indexOf(pic.pattern) !== -1;
    return pic.members.some(m => divisionEnabledIn(fam, m.slots)
      && layoutCells(fam, m.slots).indexOf(m.pattern) !== -1);
  }

  function toggleSpanPicture(pic, fam) {
    const named = namedSpans(fam, pic.beats);
    const live = spansOn(fam, pic.beats).slice();
    const at = live.indexOf(pic.pattern);
    if (at === -1) live.push(pic.pattern); else live.splice(at, 1);
    const ordered = named.filter(x => live.indexOf(x) !== -1);
    /* Unlike a division, a run length may legitimately end up with nothing
       on it — that is how a teacher takes the chain button away. */
    if (ordered.length >= named.length) delete layout.spans[fam][pic.beats];
    else layout.spans[fam][pic.beats] = ordered;
    saveLayout();
  }

  function togglePicture(pic, fam) {
    if (pic.kind === 'span') return toggleSpanPicture(pic, fam);
    const turningOff = pictureIsOn(pic, fam);
    /* Never leave a division with nothing at all: a beat would have no
       legal shape to fall back to. */
    if (turningOff) {
      const blocked = pic.members.some(m =>
        divisionEnabledIn(fam, m.slots) && layoutCells(fam, m.slots).length <= 1);
      if (blocked) return;
    }
    pic.members.forEach(m => {
      if (!divisionEnabledIn(fam, m.slots)) return;   // nothing to narrow there
      const list = layoutCells(fam, m.slots).slice();
      const at = list.indexOf(m.pattern);
      if (!turningOff && at === -1) list.push(m.pattern);
      else if (turningOff && at !== -1) list.splice(at, 1);
      if (list.length) setLayoutCells(fam, m.slots, list);
    });
    saveLayout();
  }

  /* How much of a group is switched on: 'all', 'none' or 'some'. */
  function groupState(group, fam) {
    const pics = groupPictures(group, fam);
    if (!pics.length) return 'none';
    let on = 0;
    pics.forEach(p => { if (pictureIsOn(p, fam)) on++; });
    return on === 0 ? 'none' : on === pics.length ? 'all' : 'some';
  }

  function setGroup(group, fam, on) {
    groupPictures(group, fam).forEach(pic => {
      if (pictureIsOn(pic, fam) !== on) togglePicture(pic, fam);
    });
  }

  /* A group only appears when the division it needs is switched on — a
     question about dotted sixteenths is meaningless with the sixteenths
     turned off — and when it has something of its own left to ask about
     after the family-wide fold. */
  function groupIsOffered(group, fam) {
    if (group.needs && layout.divide[group.needs] === false) return false;
    return groupPictures(group, fam).length > 0;
  }

  /* ---- rendering --------------------------------------------------- */

  /* Built once and then only switched, so the pictures beside them
     (optionPictures, at the end) keep their rows. */
  function renderLayoutShow() {
    if (!layoutShowList) return;
    if (!layoutShowList.children.length) {
      SHOW_SWITCHES.forEach(item => {
        const row = switchRow(item.name, item.desc, view[item.key], () => {
          view[item.key] = !view[item.key];
          saveViewPrefs();
          if (item.key === 'showDots') updateCircleVisibility();
          syncViewControls();
          renderLayoutShow();
          render();
        });
        row.dataset.show = item.key;
        layoutShowList.appendChild(row);
      });
    }
    Array.from(layoutShowList.children).forEach(row => {
      row.classList.toggle('active', !!view[row.dataset.show]);
    });
  }

  function renderLayoutMeters() {
    [['simple', layoutMeterSimple], ['compound', layoutMeterCompound]].forEach(([fam, row]) => {
      if (!row) return;
      row.innerHTML = '';
      METERS[fam].forEach(key => {
        const on = layout.meters[fam].indexOf(key) !== -1;
        const chip = document.createElement('button');
        chip.type = 'button';
        // the two numerals stacked, as on the staff and on Setup's buttons
        chip.className = 'chip meter-chip' + (on ? ' active' : '');
        const [upper, lower] = key.split('/');
        chip.innerHTML = '<span></span><span></span>';
        chip.firstChild.textContent = upper;
        chip.lastChild.textContent = lower;
        chip.setAttribute('aria-label', key);
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
        chip.title = key;
        chip.addEventListener('click', () => {
          const list = layout.meters[fam].slice();
          const at = list.indexOf(key);
          if (at === -1) list.push(key);
          else list.splice(at, 1);
          const next = METERS[fam].filter(m => list.indexOf(m) !== -1);
          // Between the two families there has to be at least one meter.
          const other = fam === 'simple' ? 'compound' : 'simple';
          if (!next.length && !layout.meters[other].length) return;
          layout.meters[fam] = next;
          saveLayout();
          renderLayoutMeters();
          updateTimeSignatureDisplay();
          render();
        });
        row.appendChild(chip);
      });
    });
    renderLayoutMeterNote();
    refreshOptionPics();   // a time with no meter left fades its picture
  }

  function renderLayoutMeterNote() {
    if (!layoutMeterNote) return;
    const total = layout.meters.simple.length + layout.meters.compound.length;
    layoutMeterNote.textContent = total === METERS.simple.length + METERS.compound.length
      ? 'Every meter. Setup on the toolbar has a button for each one.'
      : total === 1
        ? 'One meter only, so Setup on the toolbar has no buttons for it and just reads '
          + layout.meters.simple.concat(layout.meters.compound)[0] + '.'
        : 'Setup on the toolbar has a button for each of these ' + total + '.';
  }

  /* The switch rows below are built once and then only switched, like On
     the page's, so the pictures beside them keep their rows. */
  function renderLayoutPickup() {
    if (!layoutPickupList) return;
    let row = layoutPickupList.firstElementChild;
    if (!row) {
      row = switchRow('Pickup bar', 'This piece starts on a partial bar', false, () => {
        const st = getActiveState();   // whichever side is on screen when it is pressed
        st.hasPickupMeasure = !st.hasPickupMeasure;
        saveCurrentSongToLibrary();
        renderLayoutPickup();
        syncViewControls();
        render();
      });
      layoutPickupList.appendChild(row);
    }
    row.classList.toggle('active', !!getActiveState().hasPickupMeasure);
  }

  function renderLayoutDivide() {
    if (!layoutDivideList) return;
    if (!layoutDivideList.children.length) {
      DIVIDE_SWITCHES.forEach(item => {
        const row = switchRow(item.name, item.desc, true, () => {
          layout.divide[item.key] = layout.divide[item.key] === false;
          saveLayout();
          renderLayoutDivide();
          renderLayoutVocab();
          render();
        });
        row.dataset.divide = item.key;
        layoutDivideList.appendChild(row);
      });
    }
    Array.from(layoutDivideList.children).forEach(row => {
      const item = DIVIDE_SWITCHES.find(d => d.key === row.dataset.divide);
      if (!item) return;
      const on = layout.divide[item.key] !== false;
      /* A division can be switched on and still have nothing to offer, if
         every group that lives there has been turned off below. The button
         it controls is hidden in that case, so say why rather than leaving
         a switch that looks live and does nothing. */
      const barren = on && !['simple', 'compound'].some(fam =>
        divisionOffersSomethingNew(fam, DIVIDE_SLOTS[item.key][fam]));
      row.classList.toggle('active', on);
      row.querySelector('.switch-desc').textContent = barren
        ? 'Nothing under Rhythms available uses this, so the button stays hidden'
        : item.desc;
    });
  }

  function renderLayoutFamily() {
    if (!layoutFamSeg) return;
    layoutFamSeg.querySelectorAll('.seg-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.fam === layoutFamily);
      btn.title = FAMILY_LABEL[btn.dataset.fam] || '';
    });
    if (layoutFamNote) layoutFamNote.textContent = FAMILY_LABEL[layoutFamily];
  }

  function renderLayoutVocab() {
    if (!layoutVocabBox) return;
    layoutVocabBox.innerHTML = '';
    const fam = layoutFamily;
    const compound = fam === 'compound';

    VOCAB_GROUPS.forEach(group => {
      if (!groupIsOffered(group, fam)) return;
      const state = groupState(group, fam);
      const block = document.createElement('div');
      block.className = 'vocab-block' + (state === 'none' ? ' off' : '');

      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'vocab-head' + (state === 'all' ? ' active' : state === 'some' ? ' partial' : '');
      head.setAttribute('aria-pressed', state === 'all' ? 'true' : state === 'some' ? 'mixed' : 'false');
      head.innerHTML =
        '<span class="vocab-head-text">' +
          '<span class="vocab-head-name"></span>' +
          '<span class="vocab-head-blurb"></span>' +
        '</span><span class="switch-pill"></span>';
      head.querySelector('.vocab-head-name').textContent = (compound && group.compoundLabel) || group.label;
      head.querySelector('.vocab-head-blurb').textContent = (compound && group.compoundBlurb) || group.blurb;
      head.addEventListener('click', () => {
        setGroup(group, fam, state !== 'all');
        renderLayoutVocab();
        renderLayoutDivide();
        render();
      });
      block.appendChild(head);

      /* A division with more shapes than a grid can show is all or
         nothing. Spans never hit that — there are only ever a handful of
         them — so the test is about the group's cells alone. */
      const entries = groupCells(group, fam);
      const pickable = !entries.length || entries.every(e => cellsArePickable(e.slots));

      if (!pickable) {
        const widest = entries.reduce((a, e) => Math.max(a, e.patterns.length), 0);
        const note = document.createElement('p');
        note.className = 'popover-note vocab-note';
        note.textContent = 'That division has ' + widest +
          ' different shapes \u2014 too many to pick between, so this group is all or nothing.';
        block.appendChild(note);
      } else {
        const grid = document.createElement('div');
        grid.className = 'vocab-grid';
        groupPictures(group, fam).forEach(pic => {
          const cell = document.createElement('button');
          cell.type = 'button';
          const picked = pictureIsOn(pic, fam);
          cell.className = 'vocab-cell' + (picked ? ' picked' : '');
          cell.setAttribute('aria-pressed', picked ? 'true' : 'false');
          if (pic.kind === 'span') {
            cell.classList.add('vocab-cell-span');
            cell.title = pic.pattern + ' \u00b7 ' + pic.beats + ' beats';
            cell.innerHTML = engraveSpanCell(pic.pattern, pic.beats, compound);
          } else {
            cell.title = pic.members.map(m => m.pattern).join(' / ');
            cell.innerHTML = engraveCell(pic.pattern, pic.slots, compound);
          }
          cell.addEventListener('click', () => {
            togglePicture(pic, fam);
            renderLayoutVocab();
            renderLayoutDivide();
            render();
          });
          grid.appendChild(cell);
        });
        block.appendChild(grid);
      }

      /* Illustrations, not switches: the same triplet spread over two beats
         or four, which the group's own switch already governs. */
      const runs = group.runs && group.runs[fam];
      if (runs && runs.length) {
        const extra = document.createElement('div');
        extra.className = 'vocab-grid vocab-grid-extra';
        const caption = document.createElement('span');
        caption.className = 'vocab-extra-note';
        caption.textContent = 'and across beats:';
        extra.appendChild(caption);
        runs.forEach(beats => {
          const cell = document.createElement('div');
          cell.className = 'vocab-cell static' + (state === 'none' ? '' : ' picked');
          cell.title = beats + '-beat triplet';
          cell.innerHTML = engraveRunTriplet(beats);
          extra.appendChild(cell);
        });
        block.appendChild(extra);
      }

      layoutVocabBox.appendChild(block);
    });
  }

  function renderLayoutJoins() {
    if (!layoutJoinsList || layoutJoinsList.children.length) return;   // one row, and it never changes
    layoutJoinsList.appendChild(switchRow(
      'Tied beats within and between bars',
      'Carrying a note over a barline',
      false,
      null,
      { soon: true }
    ));
  }

  /* ---- EASY mode's circles ----------------------------------------- */

  const layoutEasyBox = document.getElementById('layout-easy');

  /* One EASY choice drawn the way the staff would draw it. Every choice
     longer than a beat sits at the plain division and is read across the
     run, as engraveSpanCell reads it — but cut to the width the drawing
     actually uses, asked of the planner rather than guessed: a note the
     planner writes as two tied ones would otherwise lose the tie and the
     second note over the side of a box sized for one notehead. */
  const EASY_PIC_W = 60;
  function engraveEasyChoice(choice, compound) {
    if (choice.beats.length === 1) {
      return engraveCell(choice.beats[0], choice.beats[0].length, compound);
    }
    const perBeat = choice.beats[0].length;
    const flags = patternToFlags(choice.beats.join(''));
    const per = (compound ? 36 : 24) / perBeat;
    const slotBeat = flags.map((f, i) => Math.floor(i / perBeat));
    const map = {
      roles: rolesFromFlags(flags),
      slotTicks: new Array(flags.length).fill(per),
      slotBeat: slotBeat,
      slotSubGroup: slotBeat.slice(),
      tuplets: [],
      compound: compound
    };
    let last = 0;
    planNotation(map).forEach(it => { if (it.slot > last) last = it.slot; });
    const span = last + 1.5;
    const slotW = Math.max(4, Math.min(CELL_SLOT_W, EASY_PIC_W / span));
    const centres = flags.map((f, i) => slotW / 2 + i * slotW);
    return engraveRhythm(Object.assign({}, map, {
      slotCentres: centres,
      width: span * slotW,
      height: CELL_SIZE_H,
      sizeHeight: CELL_SIZE_H
    }));
  }

  function setEasyCount(fam, n) {
    const list = layout.easy[fam].slice();
    n = Math.max(1, Math.min(EASY_MAX, n));
    while (list.length > n) list.pop();
    // a new circle arrives holding the first rhythm not already on one
    while (list.length < n) {
      const spare = EASY_CHOICES[fam].find(c => list.indexOf(c.id) === -1);
      if (!spare) break;
      list.push(spare.id);
    }
    layout.easy[fam] = list;
    saveLayout();
  }

  /* Each time's circles as the row they are on the page: the colour, and
     under it the rhythm that circle writes. The tile is its own drop-down
     (a select laid over it), so a tap on a circle chooses what it writes.
     A list of rows — swatch, picture, drop-down — until 2026-12-21. */
  function renderLayoutEasy() {
    if (!layoutEasyBox) return;
    layoutEasyBox.innerHTML = '';

    ['simple', 'compound'].forEach(fam => {
      const compound = fam === 'compound';
      const list = layout.easy[fam];
      const famBox = document.createElement('div');
      famBox.className = 'easy-fam';

      const head = document.createElement('div');
      head.className = 'easy-set-head';
      const sub = document.createElement('span');
      sub.className = 'size-row-name';
      sub.textContent = compound ? 'Compound time' : 'Simple time';
      head.appendChild(sub);

      const count = document.createElement('div');
      count.className = 'easy-count';
      count.setAttribute('role', 'group');
      count.setAttribute('aria-label', 'How many circles');
      const less = document.createElement('button');
      less.type = 'button';
      less.className = 'easy-count-btn';
      less.textContent = '−';
      less.title = 'One circle fewer';
      less.disabled = list.length <= 1;
      const value = document.createElement('span');
      value.className = 'easy-count-value';
      value.textContent = list.length + (list.length === 1 ? ' circle' : ' circles');
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'easy-count-btn';
      more.textContent = '+';
      more.title = 'One circle more';
      more.disabled = list.length >= EASY_MAX;
      [[less, -1], [more, 1]].forEach(([btn, d]) => {
        btn.addEventListener('click', () => {
          setEasyCount(fam, list.length + d);
          renderLayoutEasy();
          render();
        });
      });
      count.appendChild(less);
      count.appendChild(value);
      count.appendChild(more);
      head.appendChild(count);
      famBox.appendChild(head);

      const rows = document.createElement('div');
      rows.className = 'easy-set';
      list.forEach((id, i) => {
        const choice = easyChoice(fam, id);
        if (!choice) return;
        const row = document.createElement('label');
        row.className = 'easy-tile';
        row.title = choice.name + (choice.beats.length > 1 ? ' (' + choice.beats.length + ' beats)' : '') + ' — tap to change';

        const swatch = document.createElement('span');
        swatch.className = 'easy-swatch';
        swatch.style.setProperty('--c', EASY_COLOURS[i]);

        const pic = document.createElement('span');
        pic.className = 'easy-pic';
        pic.innerHTML = engraveEasyChoice(choice, compound);

        const select = document.createElement('select');
        select.className = 'easy-select';
        select.setAttribute('aria-label', 'What circle ' + (i + 1) + ' writes: ' + choice.name);
        EASY_CHOICES[fam].forEach(c => {
          const opt = document.createElement('option');
          opt.value = c.id;
          opt.textContent = c.name + (c.beats.length > 1 ? ' (' + c.beats.length + ' beats)' : '');
          // one rhythm, one circle
          opt.disabled = c.id !== id && list.indexOf(c.id) !== -1;
          select.appendChild(opt);
        });
        select.value = id;
        select.addEventListener('change', () => {
          layout.easy[fam][i] = select.value;
          saveLayout();
          renderLayoutEasy();
          render();
        });

        row.appendChild(swatch);
        row.appendChild(pic);
        row.appendChild(select);
        rows.appendChild(row);
      });
      famBox.appendChild(rows);
      layoutEasyBox.appendChild(famBox);
    });
    refreshOptionPics();   // the heading's picture shows how many circles
  }

  /* Look → Detail, each time it comes on screen (syncSoundLook). */
  function renderLookDetail() {
    renderLayoutMeters();
    renderLayoutPickup();
    renderLayoutDivide();
    renderLayoutFamily();
    renderLayoutVocab();
    renderLayoutJoins();
    renderLayoutEasy();
    refreshOptionPics();   // the meter may have changed since: the divisions are drawn in its time
  }

  /* Straight to Look → Detail, from somewhere that points at it (Set up
     for students). The popover's own onOpen picks the time family. */
  function openLookDetail() {
    if (!layoutEditable()) {
      toast(lessonMeta
        ? 'This lesson comes with its own settings'
        : 'This piece comes with its own settings — Save my copy to change them');
      return;
    }
    view.slTab = 'look';
    view.lookTab = 'detail';
    saveViewPrefs();
    openPopover('soundlook-btn');
  }

  /* The sheet these were in stopped the music as it opened, so the layout
     never changed under a rhythm that was sounding. A popover does not, so
     the first touch on anything in Detail stops it instead. */
  const lookDetailPane = document.getElementById('look-detail');
  if (lookDetailPane) {
    ['click', 'change'].forEach(type => {
      lookDetailPane.addEventListener(type, () => {
        if (isPlaying || isPaused) stopPlayback();
      }, true);
    });
  }

  if (layoutFamSeg) {
    layoutFamSeg.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      layoutFamily = btn.dataset.fam;
      renderLayoutFamily();
      renderLayoutVocab();
    });
  }

  /* ---- the beat-dot button ----------------------------------------
     Deliberately its own control rather than a line in a popover, and
     deliberately outside everything a lesson can switch off. Turning the
     dots off to read the notation, and back on to edit it, is something a
     class does every few minutes. */
  /* Three states now, walked in the order the user asked for: the dots,
     then nothing, then EASY, then the dots again — so from the usual
     screen the first press still hides the dots as it always has, and the
     second brings up EASY. A lesson that offers only one kind of circle
     makes it a plain on/off again. */
  function dotsState() {
    return !view.showDots ? 'off' : easyOn() ? 'easy' : 'regular';
  }

  function dotsCycle() {
    const states = [];
    if (regularOffered()) states.push('regular');
    states.push('off');
    if (easyOffered()) states.push('easy');
    return states;
  }

  const DOTS_TITLES = {
    regular: 'Show the beat dots',
    off:     'Hide the beat dots',
    easy:    'EASY — one tap, one rhythm'
  };

  function nextDotsState() {
    const states = dotsCycle();
    return states[(states.indexOf(dotsState()) + 1) % states.length];
  }

  function syncDotsToggle() {
    if (!dotsToggleBtn) return;
    const state = dotsState();
    dotsToggleBtn.classList.toggle('active', state !== 'off');
    dotsToggleBtn.classList.toggle('easy', state === 'easy');
    dotsToggleBtn.setAttribute('aria-pressed', String(state !== 'off'));
    dotsToggleBtn.title = DOTS_TITLES[nextDotsState()];
  }

  if (dotsToggleBtn) {
    dotsToggleBtn.addEventListener('click', () => {
      const wasEasy = easyOn();
      const next = nextDotsState();
      view.showDots = next !== 'off';
      if (next === 'easy') view.easyMode = true;
      else if (next === 'regular') view.easyMode = false;
      saveViewPrefs();
      /* Showing or hiding is only a fade; going into or out of EASY
         changes what is in every beat box. */
      if (easyOn() !== wasEasy) render();
      else updateCircleVisibility();
      syncDotsToggle();
      syncViewControls();
      if (layoutShowList && layoutShowList.children.length) renderLayoutShow();
    });
    syncDotsToggle();
  }

  /* ==================================================================
     SET UP FOR STUDENTS
     ------------------------------------------------------------------
     What is left once Layout Settings owns the vocabulary: who the
     lesson is for, what they are being asked to do with it, and how much
     of the app comes along. The rhythms themselves are whatever the
     teacher has already set up for their own work.
     ================================================================== */

  const TASK_TYPES = [
    { id: 'free',   label: 'Explore',          desc: 'The rhythm and the words are both theirs.',        r: false, w: false },
    { id: 'words',  label: 'Write the words',  desc: 'Your rhythm is fixed. They fit words to it.',      r: true,  w: false },
    { id: 'rhythm', label: 'Find the rhythm',  desc: 'Your words are fixed. They try rhythms for them.', r: false, w: true  },
    { id: 'read',   label: 'Read and play',    desc: 'Nothing changes — for reading and performing.',    r: true,  w: true  }
  ];

  const SHELL_SWITCHES = [
    { key: 'sound',   name: 'Sound options',  desc: 'Steady beat, count-in, pitch or drum, strength' },
    { key: 'view',    name: 'Look options',   desc: 'Size, text, lights, line length, how it scrolls' },
    { key: 'present', name: 'Present mode',   desc: 'Fills the screen for performing' },
    { key: 'picture', name: 'Save a picture', desc: 'Downloads the notation as an image' }
  ];

  const LENGTH_SWITCHES = [
    { key: 'canAdd',    name: 'Add bars',    desc: 'The + at the end of the last line' },
    { key: 'canRemove', name: 'Remove bars', desc: 'The × at the end of the last line' }
  ];

  /* WHICH LESSON THE WINDOW HOLDS (2026-12-27, bug scan 12)

     `draft` is the lesson in the window. There used to be one until the page
     was reloaded: the window opened on last week's lesson, and the next link
     was written over it in Lessons you have made. Now a lesson is finished
     once its link is made, and the window opens on a new one, with the piece
     on screen ticked. One that is not finished is still there, after a reload
     of this tab too (keepDraft). New lesson starts another at any time.

       title, policy, songIds   what is in the window
       id      the lesson in Lessons you have made that the link will be
               written over; null: it becomes one more
       base    that lesson as this window last saw it stored
       made    the name its link was made under, while the window is still
               open; null: no link yet, or Edit was pressed
       was     what it held when it was started, opened with Edit, or its link
               was made (draftHolds). Anything else is a lesson not finished

     The link is written over a lesson only after Edit, or again in the window
     where it was just made and under the same name (storeLesson). In doubt
     both are kept. */
  const DRAFT_KEY = 'rhythm_poetry_unfinished_lesson_v1';
  let draft = null;

  const draftHolds = d => stableStringify([(d.title || '').trim(), d.policy, d.songIds.slice().sort()]);
  const draftUnfinished = () => !!draft && draftHolds(draft) !== draft.was;

  // Into the window: a lesson that has been made, or nothing for a new one
  function takeUpLesson(lesson) {
    draft = Object.assign({ id: null, base: null, made: null, title: '', policy: blankPolicy(), songIds: [] }, lesson);
    pruneDraftSongs();
    draft.was = draftHolds(draft);
    keepDraft();
  }
  // starts with what is on screen, unless that is a sandbox (renderSandboxNote)
  function startNewLesson() {
    const id = getCurrentSongId();
    takeUpLesson(id && !isSandboxId(id) && getStoredLibrary()[id] ? { title: getCurrentSongTitle() || '', songIds: [id] } : null);
  }

  // An unfinished one comes through a reload of this tab, and only this tab.
  function keepDraft() {
    if (EMBEDDED) return;        // (a guest shares the tab's sessionStorage)
    try {
      if (draftUnfinished()) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      else sessionStorage.removeItem(DRAFT_KEY);
    } catch (e) {}
  }
  function useKeptDraft(kept) {
    const p = kept && Array.isArray(kept.songIds) ? normalizePolicy(kept.policy) : null;
    if (p) draft = Object.assign({ id: null, base: null, made: null, title: '' }, kept, { policy: p });
  }
  if (!EMBEDDED) {
    try { useKeptDraft(JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null')); } catch (e) {}
  }

  // Before another lesson takes its place. `what`: what OK does
  function okToLeaveLesson(what) {
    if (!draftUnfinished()) return true;
    const name = draft.title.trim();
    return confirm('Leave ' + (name ? '“' + name + '”' : 'this lesson') + ' without making its link?\n\n'
      + 'What you have set up here is only kept once you press Create the link. '
      + 'OK ' + what + ' and leaves it behind. Cancel stays here.');
  }

  const sidesList = document.getElementById('lesson-sides');
  const taskGrid = document.getElementById('lesson-task-grid');
  const taskNoteInput = document.getElementById('lesson-task-note');
  const circlesSeg = document.getElementById('lesson-circles-seg');
  const circlesNote = document.getElementById('lesson-circles-note');
  const tempoSeg = document.getElementById('lesson-tempo-seg');
  const tempoRangeBox = document.getElementById('lesson-tempo-range');
  const tempoMinInput = document.getElementById('lesson-tempo-min');
  const tempoMaxInput = document.getElementById('lesson-tempo-max');
  const tempoNote = document.getElementById('lesson-tempo-note');
  const lengthList = document.getElementById('lesson-length');
  const maxMeasuresInput = document.getElementById('lesson-max-measures');
  const lessonSongList = document.getElementById('lesson-song-list');
  const lessonSongsAll = document.getElementById('lesson-songs-all');
  const lessonSongsNone = document.getElementById('lesson-songs-none');
  const shellList = document.getElementById('lesson-shell');
  const lessonTitleInput = document.getElementById('lesson-title-input');
  const lessonPreviewBtn = document.getElementById('lesson-preview-btn');
  const lessonLinkBtn = document.getElementById('lesson-link-btn');
  const lessonLinkRow = document.getElementById('lesson-link-row');
  const lessonLinkInput = document.getElementById('lesson-link-input');
  const lessonLinkCopy = document.getElementById('lesson-link-copy');
  const lessonLinkCopyText = document.getElementById('lesson-link-copy-text');
  const lessonLinkFeedback = document.getElementById('lesson-link-feedback');
  const lessonSavedList = document.getElementById('lesson-saved-list');
  const lessonSavedCard = document.getElementById('lesson-saved-card');
  const lessonLayoutSummary = document.getElementById('lesson-layout-summary');
  const lessonNewBtn = document.getElementById('lesson-new-btn');
  const lessonTempoWarn = document.getElementById('lesson-tempo-warn');
  const lessonSheet = document.getElementById('lesson-setup-sheet');

  function renderSides() {
    if (!sidesList) return;
    sidesList.innerHTML = '';
    [['rhythm', 'Rhythm', 'Reading and writing rhythms with syllables'],
     ['poetry', 'Poetry', 'Setting words to a beat']].forEach(([key, name, desc]) => {
      sidesList.appendChild(switchRow(name, desc, draft.policy.sides[key], () => {
        const other = key === 'rhythm' ? 'poetry' : 'rhythm';
        if (draft.policy.sides[key] && !draft.policy.sides[other]) return;  // one must stay
        draft.policy.sides[key] = !draft.policy.sides[key];
        renderSetupSheet();
      }));
    });
  }

  /* A short, honest account of what the link will carry from Layout
     Settings, so nobody has to remember what they set up in there. That is
     the teacher's own, never those of a locked piece that happens to be on
     screen (2026-12-27, bug scan 41). */
  function renderLayoutSummary() {
    if (!lessonLayoutSummary) return;
    const { layout, show } = ownSettings();
    const spansOf = (fam, beats) => layout.spans[fam][beats] || namedSpans(fam, beats);
    const meters = layout.meters.simple.concat(layout.meters.compound);
    const allMeters = METERS.simple.length + METERS.compound.length;
    const bits = [];

    bits.push(meters.length === allMeters ? 'every meter'
      : meters.length === 1 ? meters[0] + ' only'
      : meters.join(', '));

    const divides = [];
    if (layout.divide.sixteenths !== false) divides.push('sixteenths');
    if (layout.divide.tuplets !== false) divides.push('triplets');
    if (layout.divide.subTuplets !== false) divides.push('subdivided triplets');
    bits.push(divides.length ? divides.join(', ') : 'no beat splitting');
    if (!['simple', 'compound'].some(fam => layout.meters[fam].length && spansOf(fam, 2).length)) bits.push('no joining beats');
    const easyN = layout.easy.simple.length, easyC = layout.easy.compound.length;
    bits.push(easyN + ' EASY circle' + (easyN === 1 ? '' : 's') + (easyC === easyN ? '' : ' (' + easyC + ' in compound time)'));
    // what is on the page as it opens, where that is not the usual
    const task = draft.policy.task;
    if (!show.dots) bits.push('no beat dots');
    else if (show.easy && !task.rhythmLocked && task.circles !== 'regular') bits.push('EASY to start with');
    if (!show.measureNumbers) bits.push('no bar numbers');
    if (show.beatNumbers) bits.push('beat numbers');
    if (!show.syllables) bits.push('no syllables');

    const narrowed = [];
    ['simple', 'compound'].forEach(fam => {
      Object.keys(layout.cells[fam]).forEach(slots => {
        narrowed.push(layout.cells[fam][slots].length + ' of ' + patternsFor(+slots).length
          + ' shapes at ' + slots + ' to a beat');
      });
      [2, 3, 4].forEach(beats => {
        const named = namedSpans(fam, beats);
        if (named.length && spansOf(fam, beats).length < named.length) {
          narrowed.push(spansOf(fam, beats).length + ' of ' + named.length
            + ' shapes across ' + beats + ' beats');
        }
      });
    });

    lessonLayoutSummary.innerHTML = '';
    const line = document.createElement('p');
    line.className = 'card-desc';
    line.textContent = 'Students get what you have set up: ' + bits.join(' · ') + '.'
      + (narrowed.length ? ' Narrowed to ' + narrowed.join(', ') + '.' : '');
    lessonLayoutSummary.appendChild(line);

    const open = document.createElement('button');
    open.className = 'text-tool';
    open.textContent = 'Change in Look → Detail';
    open.addEventListener('click', (e) => {
      e.stopPropagation();   // or the document's click closes the popover this is about to open
      if (pieceLayoutInMemory) {        // Detail would change that piece's, which are not sent
        toast('“' + getCurrentSongTitle() + '” has settings of its own. To change yours, open another piece first.', 6000);
        return;
      }
      closeSheet('lesson-setup-sheet');
      openLookDetail();
    });
    lessonLayoutSummary.appendChild(open);
  }

  function renderTask() {
    if (!taskGrid) return;
    taskGrid.innerHTML = '';
    const current = TASK_TYPES.find(t =>
      t.r === draft.policy.task.rhythmLocked && t.w === draft.policy.task.wordsLocked);

    TASK_TYPES.forEach(type => {
      const card = document.createElement('button');
      card.className = 'task-card' + (current && current.id === type.id ? ' active' : '');
      card.innerHTML = '<span class="task-card-label"></span><span class="task-card-desc"></span>';
      card.querySelector('.task-card-label').textContent = type.label;
      card.querySelector('.task-card-desc').textContent = type.desc;
      card.addEventListener('click', () => {
        draft.policy.task.rhythmLocked = type.r;
        draft.policy.task.wordsLocked = type.w;
        /* Words only exist on the Poetry side, so a task about words takes
           the lesson there rather than leaving a Rhythm tab that cannot do
           what the task asks. */
        if (type.id === 'words' || type.id === 'rhythm') {
          draft.policy.sides.rhythm = false;
          draft.policy.sides.poetry = true;
        }
        renderSetupSheet();
      });
      taskGrid.appendChild(card);
    });

    if (taskNoteInput) {
      taskNoteInput.placeholder = TASK_BLURB[current ? current.id : 'free'];
      taskNoteInput.value = draft.policy.task.note || '';
    }
  }

  /* Easy, Regular, Both or Read only. Read only is the rhythm lock the
     task cards above already set — the two are one switch seen twice, so
     choosing either one moves the other. */
  function renderCircles() {
    if (!circlesSeg) return;
    const task = draft.policy.task;
    const mode = task.rhythmLocked ? 'read' : task.circles;
    circlesSeg.querySelectorAll('.seg-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.circles === mode);
    });
    if (!circlesNote) return;
    const names = ownSettings().layout.easy.simple.map(id => easyChoice('simple', id).name.toLowerCase()).join(', ');
    circlesNote.textContent = mode === 'easy'
      ? 'The beat-dot button gives them the EASY circles and nothing else — one tap, one rhythm: '
        + names + '. Change these in Look → Detail.'
      : mode === 'regular'
        ? 'The ordinary circles, one to a slot, with the + and − buttons and the chains. No EASY.'
        : mode === 'both'
          ? 'The beat-dot button walks the dots, then nothing, then EASY, so they can use either.'
          : 'The rhythm stays as you wrote it. The beat-dot button still shows and hides the dots.';
  }

  function renderTempo() {
    if (!tempoSeg) return;
    const t = draft.policy.tempo;
    const mode = t.locked ? 'locked'
      : (t.min > TEMPO_MIN || t.max < TEMPO_MAX) ? 'range' : 'any';
    tempoSeg.querySelectorAll('.seg-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tempo === mode);
    });
    if (tempoRangeBox) tempoRangeBox.hidden = mode !== 'range';
    if (tempoMinInput) tempoMinInput.value = t.min;
    if (tempoMaxInput) tempoMaxInput.value = t.max;
    if (tempoNote) {
      tempoNote.textContent = mode === 'locked'
        ? 'The tempo reads as plain text at whatever each exercise was saved at.'
        : mode === 'range'
          ? 'Typing or dragging outside ' + t.min + '–' + t.max + ' is pulled back into it.'
          : 'They can set any tempo.';
    }
    if (!lessonTempoWarn) return;
    // the exercises that will not open at the tempo they were written in (openingTempo)
    const library = getStoredLibrary();
    const moved = lessonSongs(library).map(id => {
      const song = lessonRecord(id, library), bpm = (song.rhythmState || song.poetryState).BPM;
      return { title: song.title, from: bpm, to: openingTempo(bpm, t) };
    }).filter(x => x.from !== x.to);
    lessonTempoWarn.hidden = !moved.length;
    lessonTempoWarn.textContent = moved.length === 1
      ? '“' + moved[0].title + '” is outside that, so it opens at ' + moved[0].to + ' instead of ' + moved[0].from + '.'
      : 'These are outside that, so they open at the nearest tempo: '
        + moved.map(x => '“' + x.title + '” at ' + x.to + ' instead of ' + x.from).join(', ') + '.';
  }

  function renderLength() {
    if (!lengthList) return;
    lengthList.innerHTML = '';
    LENGTH_SWITCHES.forEach(item => {
      lengthList.appendChild(switchRow(item.name, item.desc, draft.policy.structure[item.key], () => {
        draft.policy.structure[item.key] = !draft.policy.structure[item.key];
        renderLength();
      }));
    });
    if (maxMeasuresInput) maxMeasuresInput.value = draft.policy.structure.maxMeasures || '';
  }

  function renderShell() {
    if (!shellList) return;
    shellList.innerHTML = '';
    SHELL_SWITCHES.forEach(item => {
      shellList.appendChild(switchRow(item.name, item.desc, draft.policy.shell[item.key], () => {
        draft.policy.shell[item.key] = !draft.policy.shell[item.key];
        renderShell();
      }));
    });
    shellList.appendChild(switchRow(
      'Move between the exercises',
      draft.songIds.length > 1
        ? 'The Library at the top, holding this lesson’s ' + draft.songIds.length + ' exercises'
        : 'The Library at the top — with one exercise there is nothing to move to',
      draft.policy.shell.library !== 'none',
      () => {
        draft.policy.shell.library = draft.policy.shell.library === 'none' ? 'lesson' : 'none';
        renderShell();
      }
    ));

    if (draft.policy.sides.rhythm) {
      const sub = document.createElement('div');
      sub.className = 'lesson-sub';
      sub.textContent = 'Counting systems';
      shellList.appendChild(sub);

      const row = document.createElement('div');
      row.className = 'chip-row';
      const all = Object.keys(rhythmSystems);
      const chosen = draft.policy.shell.systems || all;
      all.forEach(name => {
        const on = chosen.indexOf(name) !== -1;
        const chip = document.createElement('button');
        chip.className = 'chip' + (on ? ' active' : '');
        chip.textContent = name;
        chip.addEventListener('click', () => {
          let list = chosen.slice();
          const at = list.indexOf(name);
          if (at === -1) list.push(name);
          else if (list.length > 1) list.splice(at, 1);
          else return;
          list = all.filter(x => list.indexOf(x) !== -1);
          draft.policy.shell.systems = list.length === all.length ? null : list;
          renderShell();
        });
        row.appendChild(chip);
      });
      shellList.appendChild(row);
    }
  }

  /* The song on a side's screen, with changes its saved copy does not have?
     (The bars drawn full as a song opens are not a change of anyone's.) */
  function changedOnScreen(lib, side) {
    side = side || currentMode;
    const id = currentSongIds[side];
    if (!id || !lib[id] || songSide(lib[id]) !== side || !musicChanged(side)) return false;
    return rawSongKey(buildSongSnapshot(id, currentSongTitles[side] || 'Untitled', side)) !== rawSongKey(lib[id]);
  }

  /* What a lesson sends of a song: what is on screen, for the one that is —
     as a song link does. It used to be the saved copy, so changes made
     while Auto-save was off stayed behind, unsaid (2026-12-27; Ostinato
     Builder's bug 12). The piece on the other tab is on its screen too. */
  const changedInLesson = (id, lib) => id === currentSongIds[songSide(lib[id])] && changedOnScreen(lib, songSide(lib[id]));
  function lessonRecord(id, lib) {
    const rec = changedInLesson(id, lib)
      ? Object.assign({}, lib[id], buildSongSnapshot(id, lib[id].title, songSide(lib[id]))) : lib[id];
    return normalizeSong(JSON.parse(JSON.stringify(rec)));
  }

  /* A sandbox is in no list, so it is in no lesson either. It used to be
     ticked, unseen, when Set up was opened from it, and students landed on
     it (2026-12-27; Ostinato Builder's bug 11). Someone who has written
     something there is told how to send it. */
  function renderSandboxNote() {
    const id = getCurrentSongId();
    if (!isSandboxId(id)) return;
    if (rawSongKey(buildSongSnapshot(id, SANDBOX_TITLE, currentMode)) === rawSongKey(freshSandbox(currentMode))) return;
    const note = document.createElement('p');
    note.className = 'card-desc';
    note.textContent = 'Your Sandbox is not sent. To use what is in it, save it first: Library → Save as…';
    lessonSongList.appendChild(note);
  }

  /* The exercises of this lesson, in the order the window lists them. It
     says that is the order students open them in; they used to go in the
     order they were ticked, which nothing showed (2026-12-27, bug scan 42). */
  const songsOffered = library => getSortedSongIds(library).filter(id => draft.policy.sides[songSide(library[id])]);
  const lessonSongs = library => songsOffered(library).filter(id => draft.songIds.indexOf(id) !== -1);
  // another one ticked: everything in the window that speaks of them
  function exercisesChanged() {
    renderLessonSongs();
    renderShell();
    renderTempo();
  }

  function renderLessonSongs() {
    if (!lessonSongList) return;
    const library = getStoredLibrary();
    lessonSongList.innerHTML = '';

    const ids = songsOffered(library);

    if (!ids.length) {
      const empty = document.createElement('div');
      empty.className = 'library-empty';
      empty.textContent = 'Nothing on the sides you have chosen.';
      lessonSongList.appendChild(empty);
      renderSandboxNote();
      return;
    }

    ids.forEach(id => {
      const song = lessonRecord(id, library);
      const side = songSide(song);
      const st = side === 'rhythm' ? (song.rhythmState || {}) : (song.poetryState || {});
      const label = document.createElement('label');
      label.className = 'inline-check';
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = draft.songIds.indexOf(id) !== -1;
      box.addEventListener('change', () => {
        const at = draft.songIds.indexOf(id);
        if (box.checked && at === -1) draft.songIds.push(id);
        else if (!box.checked && at !== -1) draft.songIds.splice(at, 1);
        exercisesChanged();
      });
      const text = document.createElement('span');
      text.innerHTML = '<b></b> <em></em>';
      text.querySelector('b').textContent = song.title;
      text.querySelector('em').textContent =
        (side === 'rhythm' ? 'Rhythm' : 'Poetry') + ' · ' +
        (st.timeSignatureNumerator || 4) + '/' + (st.timeSignatureDenominator || 4)
        + (changedInLesson(id, library) ? ' · with the changes on your screen' : '');
      label.appendChild(box);
      label.appendChild(text);
      lessonSongList.appendChild(label);
    });

    renderSandboxNote();
    renderMeterMismatch(library);
  }

  /* An exercise keeps the meter it was written in, whatever the layout
     allows — nothing here rewrites content. That is right, but it makes
     it easy to tick a 6/8 piece into a lesson set up entirely in simple
     time and not notice that none of the vocabulary applies to it,
     because a beat in three is governed by the compound settings. Say so
     here rather than letting it be discovered in a classroom. */
  function renderMeterMismatch(library) {
    const meters = ownSettings().layout.meters, allowed = meters.simple.concat(meters.compound);
    const stray = draft.songIds.filter(id => {
      if (!library[id]) return false;
      const song = lessonRecord(id, library);
      const side = songSide(song);
      const st = side === 'rhythm' ? (song.rhythmState || {}) : (song.poetryState || {});
      const key = (st.timeSignatureNumerator || 4) + '/' + (st.timeSignatureDenominator || 4);
      return allowed.indexOf(key) === -1;
    });
    if (!stray.length) return;

    const anyCompound = stray.some(id => {
      const song = lessonRecord(id, library);
      const side = songSide(song);
      const st = side === 'rhythm' ? (song.rhythmState || {}) : (song.poetryState || {});
      return st.timeSignatureDenominator === 8;
    });

    const warn = document.createElement('p');
    warn.className = 'card-desc lesson-warn';
    warn.textContent =
      stray.map(id => '“' + library[id].title + '”').join(', ') +
      (stray.length > 1 ? ' are' : ' is') +
      ' in a meter your layout settings do not list. ' +
      (anyCompound
        ? 'It opens as written, and a beat counted in three follows your Compound time settings — check those too.'
        : 'It opens as written, and its meter simply cannot be changed.');
    lessonSongList.appendChild(warn);
  }

  function renderSavedLessons() {
    if (!lessonSavedList) return;
    const saved = getStoredLessons();
    const ids = Object.keys(saved).sort((a, b) => (saved[b].savedAt || 0) - (saved[a].savedAt || 0));
    if (lessonSavedCard) lessonSavedCard.classList.toggle('policy-off', ids.length === 0);
    lessonSavedList.innerHTML = '';
    ids.forEach(id => {
      const item = saved[id];
      const row = document.createElement('div');
      row.className = 'library-song-item';

      const title = document.createElement('span');
      title.className = 'library-song-title';
      title.textContent = item.title || 'Untitled lesson';

      const actions = document.createElement('div');
      actions.className = 'library-song-actions';

      const openBtn = document.createElement('button');
      openBtn.className = 'lib-action-btn load-btn';
      openBtn.textContent = 'Edit';
      openBtn.addEventListener('click', () => editLesson(id));

      const delBtn = document.createElement('button');
      delBtn.className = 'lib-action-btn delete-btn-item';
      delBtn.innerHTML = '&times;';
      delBtn.title = 'Delete this lesson';
      delBtn.addEventListener('click', () => {
        if (!confirm('Delete the lesson “' + (item.title || 'Untitled') + '”?')) return;
        const all = getStoredLessons();
        delete all[id];
        try { localStorage.setItem(LESSON_KEY, JSON.stringify(all)); } catch (e) {}
        if (draft && draft.id === id) draft.id = draft.base = null;      // what is in the window would be a new one
        renderSavedLessons();
      });

      actions.appendChild(openBtn);
      actions.appendChild(delBtn);
      row.appendChild(title);
      row.appendChild(actions);
      lessonSavedList.appendChild(row);
    });
  }

  function editLesson(id) {
    const item = getStoredLessons()[id];
    if (!item) { renderSavedLessons(); return; }        // deleted in another tab
    const title = item.title || '';
    if (!okToLeaveLesson('opens ' + (title ? '“' + title + '”' : 'the other lesson'))) return;
    takeUpLesson({
      id: id, base: JSON.stringify(item), title: title,
      policy: normalizePolicy(item.policy) || blankPolicy(), songIds: (item.songIds || []).slice()
    });
    renderSetupSheet();
  }

  /* Turning a side off, or picking a task that only one side can carry,
     leaves exercises in the draft the lesson could never open. Drop them
     rather than shipping a link with a dead entry in it. */
  function pruneDraftSongs() {
    const library = getStoredLibrary();
    draft.songIds = draft.songIds.filter(id =>
      library[id] && !isSandboxId(id)      // (a lesson saved before 2026-12-27 may hold a sandbox)
      && draft.policy.sides[songSide(library[id])]);
  }

  function renderSetupSheet() {
    if (!draft) startNewLesson();
    pruneDraftSongs();
    renderSides();
    renderLayoutSummary();
    renderTask();
    renderCircles();
    renderTempo();
    renderLength();
    renderLessonSongs();
    renderShell();
    renderSavedLessons();
    if (lessonTitleInput) lessonTitleInput.value = draft.title || '';
    if (lessonLinkRow) lessonLinkRow.hidden = true;
  }

  function getStoredLessons() {
    try { return JSON.parse(localStorage.getItem(LESSON_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }

  function storeLesson() {
    const all = getStoredLessons();
    const there = draft.id && all[draft.id] ? JSON.stringify(all[draft.id]) : null;
    /* Over the lesson it was: after Edit, or made again under the same name
       (WHICH LESSON THE WINDOW HOLDS). Not when another tab has changed that
       one since: then both are kept. */
    const over = draft.id && (draft.made === null || draft.made === draft.title) && (there === null || there === draft.base);
    if (!over) draft.id = newLessonId(all);
    const was = all[draft.id] ? JSON.stringify(all[draft.id]) : null;
    all[draft.id] = {
      id: draft.id,
      title: draft.title,
      policy: draft.policy,
      songIds: lessonSongs(getStoredLibrary()),
      savedAt: Date.now()
    };
    if (writeLessons(all)) lessonWritten = { id: draft.id, text: JSON.stringify(all[draft.id]), was: was, at: Date.now() };
    const kept = getStoredLessons()[draft.id];
    draft.base = kept ? JSON.stringify(kept) : null;
    draft.made = draft.title;
    draft.was = draftHolds(draft);
    keepDraft();
  }

  function newLessonId(all) {
    let id = 'lsn_' + Date.now();
    while (all[id]) id += 'a';
    return id + '_' + Math.random().toString(36).slice(2, 7);      // (another tab may make one at the same moment)
  }

  function writeLessons(all) {
    try {
      localStorage.setItem(LESSON_KEY, JSON.stringify(all));
      closeNotice('lessons');
      return true;
    } catch (e) {
      const name = '“' + (draft.title || 'Lesson') + '”';
      notice(STORAGE_BLOCKED ? 'This browser does not let the app save, so ' + name + ' is not kept in Lessons you have made. Its link works.'
        : noRoomTo('keep', name + ' in Lessons you have made', 'Its link works.'), 'lessons');
      return false;
    }
  }

  /* Two tabs that store a lesson within a few thousandths of a second do not
     see each other's (ANOTHER TAB, AT THE SAME MOMENT), and the second list
     goes over the first. The first tab can tell: its own is gone, and there
     is one that was stored at the same moment. It puts its own back. */
  let lessonWritten = null;        // { id, text, was, at }: the lesson this tab stored last
  if (!EMBEDDED) window.addEventListener('storage', e => {
    if (e.key !== null && e.key !== LESSON_KEY) return;
    const w = lessonWritten;
    if (w && e.newValue && Date.now() - w.at < AUTOSAVE_MS) {
      const all = getStoredLessons(), now = all[w.id] ? JSON.stringify(all[w.id]) : null;
      const other = Object.keys(all).some(id => all[id] && all[id].savedAt > w.at - 20 && JSON.stringify(all[id]) !== w.text);
      if (now !== w.text && other) {        // (none stored just now: it was deleted there)
        const id = now === null || now === w.was ? w.id : newLessonId(all);       // (both changed the same one: both are kept)
        all[id] = Object.assign(JSON.parse(w.text), { id: id });
        if (writeLessons(all)) {
          if (draft && draft.id === w.id) Object.assign(draft, { id: id, base: JSON.stringify(all[id]) });
          lessonWritten = { id: id, text: JSON.stringify(all[id]), was: null, at: w.at };
        }
      }
    }
    if (lessonSheet && lessonSheet.classList.contains('show')) renderSavedLessons();
  });

  function buildLessonPayload() {
    const library = getStoredLibrary();
    const songs = lessonSongs(library)
      .map(id => {
        const snapshot = lessonRecord(id, library);
        delete snapshot.id;
        delete snapshot.createdAt;
        /* A lesson's exercises are the student's to work in, never shared
           songs that refuse to save — so the library header stays home. */
        ['updatedAt', 'received', 'receivedAt', 'derivedFrom', 'book', 'layout'].forEach(k => delete snapshot[k]);
        return snapshot;
      });
    return {
      lesson: 1,
      v: POLICY_VERSION,
      title: draft.title || 'Lesson',
      policy: draft.policy,
      layout: ownSettings(),
      songs: songs
    };
  }

  /* ---- preview -----------------------------------------------------

     PREVIEW AS A STUDENT (2026-12-27, bug scan 9). It opens what the link
     would carry (buildLessonPayload: with the changes on the screen, saved
     or not) the way a student's browser does, but as copies, in a library
     of its own in memory (previewLibrary). So nothing done in it is stored,
     and nothing it could do reaches a real piece. It used to open the real
     ones: taps went into them, their own settings were dropped, and changes
     that were not saved were lost.

     Everything the teacher has open steps aside, both sides, and comes back
     as it was (stepAside, stepBack). A reload during the preview ends it.
     Nothing in storage moved, but changes nobody had saved are only in this
     page, so all of it is noted for this tab as well (BEFORE_PREVIEW_KEY,
     Ostinato Builder's way) and comes back after that one reload. When the
     note does not fit, the saved versions open. The browser asks either way:
     it cannot tell a reload from closing, and closing loses them. */
  const PREVIEW_ID = 'preview_';
  const BEFORE_PREVIEW_KEY = 'rhythm_poetry_before_preview_v1';

  function forgetBeforePreview() {
    if (EMBEDDED) return;        // (a guest shares the tab's sessionStorage)
    try { sessionStorage.removeItem(BEFORE_PREVIEW_KEY); } catch (e) {}
  }
  // the note, if this is that reload; it is good for one only
  const beforePreview = (() => {
    let was = null;
    try { was = EMBEDDED ? null : JSON.parse(sessionStorage.getItem(BEFORE_PREVIEW_KEY) || 'null'); } catch (e) {}
    forgetBeforePreview();
    return was && was.aside && was.aside.opened && tabReloaded ? was : null;
  })();

  /* What was open before the preview the page was reloaded in: both sides
     with their changes, the side that was on screen, Auto-save, and the
     lesson that was being set up. → false when it cannot be brought back. */
  function backFromReloadedPreview() {
    if (!beforePreview) return false;
    try {
      steppedAside = beforePreview.aside;
      stepBack();
      useKeptDraft(beforePreview.draft);
      // (there was no room for it then: tried again, and said again if there still is none)
      SIDES.forEach(side => {
        if (!opened[side] || !opened[side].failed) return;
        opened[side].failed = false;
        saveCurrentSongToLibrary(undefined, side);
      });
      return true;
    } catch (e) {
      console.error('Could not bring back what was open before the preview:', e);
      steppedAside = null;
      SIDES.forEach(side => { opened[side] = null; });
      pieceLayoutInMemory = false;
      pieceOwnShow = null;
      loadLayout();
      loadViewPrefs();
      return false;
    }
  }

  function startPreview() {
    if (!draft.songIds.length) { toast('Tick at least one exercise first'); return; }
    if (isPlaying || isPaused) stopPlayback();
    SIDES.forEach(side => saveCurrentSongToLibrary(undefined, side));
    const payload = JSON.parse(JSON.stringify(buildLessonPayload()));
    const library = {}, ids = [];
    payload.songs.forEach((song, i) => {
      const id = PREVIEW_ID + (i + 1);
      library[id] = normalizeSong(Object.assign(song, { id: id, isCustom: true, createdAt: Date.now() + i }));
      ids.push(id);
    });
    if (!ids.length) return;

    stepAside();
    try { sessionStorage.setItem(BEFORE_PREVIEW_KEY, JSON.stringify({ aside: steppedAside, draft: draft })); }
    catch (e) { forgetBeforePreview(); }
    previewing = true;
    previewLibrary = library;
    previewSources = JSON.parse(JSON.stringify(library));
    policy = lessonSides(normalizePolicy(payload.policy) || blankPolicy(), library, ids);
    lessonMeta = { title: draft.title || 'Lesson preview', songIds: ids };
    holdLayout(payload.layout);     // your own settings, locked as a student's would be — and never stored
    if (previewBar) previewBar.hidden = false;
    closeSheet('lesson-setup-sheet');
    closeSheet('library-sheet');

    const first = landOnLesson(library, ids, null);
    applyPolicyToShell();
    loadSongById(first);
  }

  function endPreview() {
    if (!steppedAside) return;
    if (isPlaying || isPaused) stopPlayback();
    previewing = false;
    previewLibrary = null;
    previewSources = null;
    policy = null;
    lessonMeta = null;
    forgetBeforePreview();
    if (previewBar) previewBar.hidden = true;
    stepBack();
    showManageLibraryModal();
    openSheet('lesson-setup-sheet');
    renderSetupSheet();
  }

  /* Everything that is open, set aside whole, and put back. The names are
     the app's own; what each of them is, is said where it is made. */
  function stepAside() {
    editingIndex = null;
    steppedAside = {
      mode: currentMode,
      ids: Object.assign({}, currentSongIds),
      titles: Object.assign({}, currentSongTitles),
      states: { rhythm: JSON.stringify(rhythmState), poetry: JSON.stringify(poetryState) },
      trips: Object.assign({}, meterTrips),
      beatTrips: Object.assign({}, beatTrips),
      opened: Object.assign({}, opened),
      saving: Object.assign({}, goesOnSaving),
      unsaved: { rhythm: hasUnsavedChanges('rhythm'), poetry: hasUnsavedChanges('poetry') },
      layout: JSON.stringify(layout),
      held: [layoutLocked, pieceLayoutInMemory, pieceOwnShow, barTiesWithheld, heldLayoutSnap],
      view: JSON.stringify(view),
      strength: soundStrength
    };
    SIDES.forEach(side => { opened[side] = null; });
  }

  function stepBack() {
    const was = steppedAside;
    steppedAside = null;
    currentMode = was.mode;
    editingIndex = null;
    Object.assign(currentSongIds, was.ids);
    Object.assign(currentSongTitles, was.titles);
    refill(rhythmState, was.states.rhythm);
    refill(poetryState, was.states.poetry);
    Object.assign(meterTrips, was.trips);
    Object.assign(beatTrips, was.beatTrips);
    Object.assign(opened, was.opened);
    Object.assign(goesOnSaving, was.saving);
    forgetDivisionOffers();
    layout = JSON.parse(was.layout);
    [layoutLocked, pieceLayoutInMemory, pieceOwnShow, barTiesWithheld, heldLayoutSnap] = was.held;
    Object.assign(view, JSON.parse(was.view));
    setSoundStrength(was.strength, { quiet: true });
    syncViewControls();
    updateCircleVisibility();
    setMode(currentMode);
    updateAutoSaveToggle();
    catchUp();                       // …with whatever another tab did meanwhile
  }

  if (previewExitBtn) previewExitBtn.addEventListener('click', endPreview);

  /* ---- wiring ------------------------------------------------------ */

  if (lessonSetupBtn) {
    lessonSetupBtn.addEventListener('click', () => {
      saveCurrentSongToLibrary();
      if (!draftUnfinished()) startNewLesson();
      // its link was made in an earlier visit to the window: another link is another lesson
      else if (draft.made !== null) draft.id = draft.base = draft.made = null;
      closeSheet('library-sheet');
      openSheet('lesson-setup-sheet');
      renderSetupSheet();
    });
  }

  if (lessonNewBtn) {
    lessonNewBtn.addEventListener('click', () => {
      if (!okToLeaveLesson('starts a new lesson')) return;
      startNewLesson();
      renderSetupSheet();
      lessonSheet.querySelector('.sheet').scrollTop = 0;
    });
  }

  /* Whatever was pressed or typed in the window, after its own handler has
     dealt with it: a link that is no longer what the window shows goes, and
     an unfinished lesson is kept. */
  if (lessonSheet) ['click', 'input', 'change'].forEach(type => lessonSheet.addEventListener(type, () => {
    if (!draft) return;
    if (lessonLinkRow && draftUnfinished()) lessonLinkRow.hidden = true;
    keepDraft();
  }));

  if (circlesSeg) {
    circlesSeg.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      const task = draft.policy.task;
      if (btn.dataset.circles === 'read') {
        task.rhythmLocked = true;
      } else {
        task.rhythmLocked = false;
        task.circles = btn.dataset.circles;
      }
      renderSetupSheet();
    });
  }

  if (tempoSeg) {
    tempoSeg.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      const t = draft.policy.tempo;
      if (btn.dataset.tempo === 'any') { t.locked = false; t.min = TEMPO_MIN; t.max = TEMPO_MAX; }
      else if (btn.dataset.tempo === 'locked') { t.locked = true; }
      else { t.locked = false; if (t.min === TEMPO_MIN && t.max === TEMPO_MAX) { t.min = 60; t.max = 120; } }
      renderTempo();
    });
  }

  [[tempoMinInput, 'min'], [tempoMaxInput, 'max']].forEach(([input, key]) => {
    if (!input) return;
    input.addEventListener('change', () => {
      const v = parseInt(input.value, 10);
      if (!isNaN(v)) draft.policy.tempo[key] = Math.max(TEMPO_MIN, Math.min(TEMPO_MAX, v));
      if (draft.policy.tempo.min > draft.policy.tempo.max) {
        const t = draft.policy.tempo.min;
        draft.policy.tempo.min = draft.policy.tempo.max;
        draft.policy.tempo.max = t;
      }
      renderTempo();
    });
  });

  if (maxMeasuresInput) {
    maxMeasuresInput.addEventListener('change', () => {
      const v = parseInt(maxMeasuresInput.value, 10);
      draft.policy.structure.maxMeasures = (isNaN(v) || v < 1) ? null : Math.min(64, v);
      renderLength();
    });
  }

  if (taskNoteInput) {
    taskNoteInput.addEventListener('input', () => {
      draft.policy.task.note = taskNoteInput.value.slice(0, 160);
    });
  }

  if (lessonTitleInput) {
    lessonTitleInput.addEventListener('input', () => { draft.title = lessonTitleInput.value; });
  }

  if (lessonSongsAll) {
    lessonSongsAll.addEventListener('click', () => {
      draft.songIds = songsOffered(getStoredLibrary());
      exercisesChanged();
    });
  }

  if (lessonSongsNone) {
    lessonSongsNone.addEventListener('click', () => {
      draft.songIds = [];
      exercisesChanged();
    });
  }

  if (lessonPreviewBtn) lessonPreviewBtn.addEventListener('click', startPreview);

  // `link`: a promise of the address, still being packed (SHORT LINKS)
  let linkOffered = null;         // the latest: an earlier one that is packed later is not shown
  function offerLink(link, input, row, textEl, feedbackEl) {
    linkOffered = link;
    if (input) input.value = '';
    if (row) row.hidden = false;
    link.then(address => { if (input && linkOffered === link) input.value = address; });
    copyToClipboardLater(link).then(ok => {
      if (ok) {
        if (textEl) textEl.textContent = 'Copied';
        if (feedbackEl) feedbackEl.textContent = 'Link copied to your clipboard.';
        setTimeout(() => { if (textEl) textEl.textContent = 'Copy'; }, 2500);
      } else if (input) {
        input.focus();
        input.select();
        if (feedbackEl) feedbackEl.textContent = 'Select and copy the link above.';
      }
    });
  }

  if (lessonLinkBtn) {
    lessonLinkBtn.addEventListener('click', () => {
      if (!draft.songIds.length) { toast('Tick at least one exercise first'); return; }
      draft.title = draft.title.trim();
      if (!draft.title) {
        const library = getStoredLibrary();
        const first = library[draft.songIds.indexOf(getCurrentSongId()) !== -1 ? getCurrentSongId() : lessonSongs(library)[0]];
        draft.title = (first && first.title) || 'Lesson';
      }
      if (lessonTitleInput) lessonTitleInput.value = draft.title;

      storeLesson();
      renderSavedLessons();

      /* In the hash, not the query: the payload carries whole songs and has
         no business being sent to a server, or landing in its logs. */
      const base = window.location.origin + window.location.pathname;
      const link = packSong(buildLessonPayload()).then(packed => base + '#lesson=' + packed);
      offerLink(link, lessonLinkInput, lessonLinkRow, lessonLinkCopyText, lessonLinkFeedback);
    });
  }

  if (lessonLinkCopy) {
    lessonLinkCopy.addEventListener('click', () => {
      if (!lessonLinkInput || !lessonLinkInput.value) return;
      copyToClipboard(lessonLinkInput.value).then(ok => {
        if (ok) {
          if (lessonLinkCopyText) lessonLinkCopyText.textContent = 'Copied';
          setTimeout(() => { if (lessonLinkCopyText) lessonLinkCopyText.textContent = 'Copy'; }, 2500);
        } else {
          lessonLinkInput.focus();
          lessonLinkInput.select();
        }
      });
    });
  }


  /* ==================================================================
     THE MUSIC STAND BRIDGE
     ------------------------------------------------------------------
     Embedded in the Music Stand, this app draws the poem and
     makes its sounds, and the Music Stand does everything else: it keeps the one
     clock both sides play to, owns the tempo and the mutes, and tells
     this frame which beat to light. So the bridge is small — read the
     piece, hand over its timeline, sound one voice now, light one beat.

     Nothing here runs outside the Music Stand, and nothing the Music Stand asks for can
     reach this app's own storage (see the block at the top of the file).
     The contract is written up in `Music Stand/README.md`;
     Ostinato Builder 2.0 exposes the same one.
     ================================================================== */
  if (EMBEDDED && !PREVIEW) {
    document.body.classList.add('embedded', 'present-mode');

    /* A guest shows the score and, until the Music Stand says otherwise,
       takes no input: the Music Stand is a player. Everything is stopped at
       the window, ahead of every handler in the app, except scrolling,
       which the browser does on its own. Keys are passed up, so Space
       still starts the Music Stand while this frame has focus.

       `bridge.editable` opens the score to the pointer. It does not open
       the app: the chrome stays away and the stylesheet decides what may
       be touched. Every touch is noted, because an edit is only reported
       when something was reached for — see afterRender().

       Ostinato Builder 2.0 carries the same block; keep the two in step. */
    let hostEditable = false;
    let touched = false;
    let toldHost = null;

    const swallow = e => {
      if (hostEditable) { touched = true; return; }
      e.stopImmediatePropagation();
      if (e.type === 'click' || e.type === 'dblclick' || e.type === 'contextmenu') e.preventDefault();
    };
    ['click', 'dblclick', 'contextmenu', 'pointerdown', 'mousedown', 'touchstart']
      .forEach(type => window.addEventListener(type, swallow, { capture: true, passive: false }));
    window.addEventListener('keydown', e => {
      if (hostEditable) {
        touched = true;
        /* A word being typed keeps its own keys, Space included — Space in
           a lyric box moves on to the next word, and the Music Stand must
           not start playing instead. */
        const t = e.target;
        if ((t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || '')))
            || document.querySelector('.word-input')) return;
      }
      e.stopImmediatePropagation();
      if (e.code === 'Space' || e.key === ' ') e.preventDefault();
      if (typeof bridge.onHostKey === 'function') {
        bridge.onHostKey({ key: e.key, code: e.code, shiftKey: e.shiftKey,
                           metaKey: e.metaKey, ctrlKey: e.ctrlKey, altKey: e.altKey });
      }
    }, true);

    function fingerprint() {
      try { return stableStringify(bridge.snapshot()); } catch (e) { return null; }
    }

    /* render() is the end of every edit — and of every re-fit and every
       change of view, which are not edits. render() also pads the piece
       out to whole bars as it draws, so the poem can differ from the one
       that was loaded without anybody having touched it. Two gates keep
       all of that out: the pane must have been reached for since the last
       word to the host, and the piece must actually have come out
       different. */
    function afterRender() {
      if (!hostEditable || !touched || typeof bridge.onEdit !== 'function') return;
      const now = fingerprint();
      if (now === null || now === toldHost) return;
      toldHost = now;
      touched = false;
      bridge.onEdit();
    }

    /* A poem the Music Stand has just put here is where it meant to put
       it: this is the version to measure the next edit against, and
       nothing has been reached for yet. */
    function settled() {
      touched = false;
      toldHost = fingerprint();
    }

    const VIEW_KEYS = ['sizeMode', 'zoomPct', 'textPct', 'lyricFont', 'overflow',
                       'showDots', 'easyMode', 'showMeasureNumbers', 'showSyllables', 'followPlayback',
                       'lightBeats', 'lightNotes'];

    /* Bars on a line, chosen for the pane. This app's own 'auto' reads the
       width of the screen, which in a pane beside an ostinato is the wrong
       question: a short, wide pane wants long lines, a tall narrow one
       short lines. When the Music Stand leaves it to us and the whole poem is to
       fit, each choice is tried on paper — how big would the poem be with
       n bars to a line? — and the biggest wins. The sizes come from the
       poem as it is drawn now, so it costs one extra render at most. */
    let linesAuto = false;

    /* Every sensible way to set the poem, as its natural size at scale 1 —
       estimated from the poem as it is drawn now: the widest bar, and the
       height of a line. Only balanced settings count: for each number of
       lines, the shortest line that holds every bar. Eight bars are 8,
       4+4, 3+3+2 or 2+2+2+2 — never 7+1, which is no shorter than 4+4
       and a great deal wider. */
    function lineLayouts() {
      const lines = [...container.querySelectorAll('.line')];
      const measures = container.querySelectorAll('.measure').length;
      if (!lines.length || !measures) return [];

      let barW = 0;
      lines.forEach(line => {
        const n = line.querySelectorAll('.measure').length;
        if (n) barW = Math.max(barW, line.offsetWidth / n);
      });
      const cs = getComputedStyle(container);
      const padW = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      const padH = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      const rowH = (container.offsetHeight - padH) / lines.length;
      const zoom = view.zoomPct / 100;
      const out = [];
      for (let rows = Math.ceil(measures / 8); rows <= measures; rows++) {
        const n = Math.ceil(measures / rows);
        if (out.length && out[out.length - 1].n === n) continue;
        out.push({ n: n,
                   w: (n * barW + padW) * zoom,
                   h: (Math.ceil(measures / n) * rowH + padH) * zoom });
      }
      return out.reverse();     // shortest lines first, as the tie-breaks expect
    }

    function fitLines() {
      if (!linesAuto) return;
      if (view.sizeMode !== 'page') {
        if (view.measuresPerLine !== 'auto') { view.measuresPerLine = 'auto'; redraw(); }
        return;
      }
      const { availW, availH } = stageMetrics();
      let best = null;
      lineLayouts().forEach(L => {
        const scale = Math.min(FIT_MAX, availW / L.w, availH / L.h);
        /* a near-tie goes to the longer line: it reads more like verse */
        if (!best || scale >= best.scale * 0.98) best = { n: L.n, scale: scale };
      });
      if (best && best.n !== view.measuresPerLine) {
        view.measuresPerLine = best.n;
        redraw();
      }
    }

    let fitLinesTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(fitLinesTimer);
      fitLinesTimer = setTimeout(fitLines, 200);   // after the app's own re-render
    });

    function songSummary(id, song) {
      const side = songSide(song);
      const st = (side === 'rhythm' ? song.rhythmState : song.poetryState) || {};
      const words = side === 'poetry'
        ? (st.rawLyrics && st.rawLyrics.length ? st.rawLyrics
           : (st.words || []).filter(w => w && w !== '-' && String(w).trim()))
        : [];
      return {
        id: id,
        title: song.title || 'Untitled',
        kind: side,
        meter: [st.timeSignatureNumerator || 4, st.timeSignatureDenominator || 4],
        bpm: st.BPM || 82,
        isCustom: !!song.isCustom,
        createdAt: song.createdAt || 0,
        updatedAt: song.updatedAt || song.createdAt || 0,
        // shared with this browser, and the Teacher Library book it came in
        received: !!song.received,
        book: song.received && song.book ? String(song.book) : '',
        preview: words.slice(0, 14).join(' ')
      };
    }

    /* The live library, read past anything this frame has written. */
    function liveLibrary() {
      window.MUSIC_STAND_EMBED.forget(STORAGE_KEY);
      return getStoredLibrary();
    }

    const bridge = {
      app: 'rhythm-poetry',
      version: 1,
      onHostKey: null,
      onEdit: null,

      /* Editing in a pane. The app's own storage is already out of reach
         (see the block at the top of the file), so an edit here changes
         what is on this stand and nothing else — the poem in the library
         is not touched, and cannot be. The Music Stand keeps the result
         and saves it with the pairing. */
      get editable() { return hostEditable; },
      set editable(on) {
        on = !!on;
        if (on === hostEditable) return;
        hostEditable = on;
        document.body.classList.toggle('editing', on);
        touched = false;
        toldHost = fingerprint();
        standAfterRender = on ? afterRender : null;
        render();
      },
      /* where this app keeps its library, so the Music Stand can tell when a song
         it is showing has been edited in the app in another tab */
      libraryKey: STORAGE_KEY,

      /* The library, then the two sandboxes flagged `sandbox: true`. They
         are not library songs — getSortedSongIds() leaves them out on
         purpose — so the Music Stand is given them separately and shows them as
         scratch work rather than among the songs. One that has never been
         made (the app was never opened) is not offered. */
      listSongs() {
        const lib = liveLibrary();
        const out = getSortedSongIds(lib).map(id => songSummary(id, lib[id]));
        ['poetry', 'rhythm'].forEach(side => {
          const id = SANDBOX_IDS[side];
          if (!lib[id] || songSide(lib[id]) !== side) return;
          const entry = songSummary(id, lib[id]);
          entry.sandbox = true;
          entry.title = side === 'rhythm' ? 'Rhythm sandbox' : 'Poetry sandbox';
          out.unshift(entry);
        });
        return out;
      },

      openLibrarySong(id) {
        const lib = liveLibrary();
        if (!lib[id]) return null;
        loadSongById(id);
        fitLines();
        settled();
        return bridge.info();
      },

      /* A song that is not in the library — from a share link, or kept
         by the Music Stand. Filed in this frame's in-memory library under a
         throwaway id and opened the ordinary way, so it goes through
         exactly the path a song opened in the app itself does. */
      loadSong(raw) {
        if (!raw || typeof raw !== 'object' ||
            !(raw.poetryState || raw.rhythmState || Array.isArray(raw.words))) return null;
        const id = 'stand_' + Date.now();
        const lib = getStoredLibrary();
        lib[id] = normalizeSong({
          id: id,
          title: (typeof raw.title === 'string' && raw.title.trim()) ? raw.title.trim() : 'Shared poem',
          side: songSide(raw),
          isCustom: true,
          createdAt: Date.now(),
          poetryState: raw.poetryState,
          rhythmState: raw.rhythmState,
          words: raw.words,
          // its own Layout Settings (EASY's rhythms among them), if it came with them
          layout: raw.layout && typeof raw.layout === 'object' ? raw.layout : undefined
        });
        saveStoredLibrary(lib);
        loadSongById(id);
        fitLines();
        settled();
        return bridge.info();
      },

      /* The piece as the stand keeps it — with the build rules it is shown
         with (EASY's rhythm choices among them), so the copy the stand
         keeps, and so what the Librarian publishes, looks the same on a
         student's stand. The rules only, not the dots/EASY switch: that is
         the stand's own view, and not part of the piece. */
      snapshot() {
        const snap = buildSongSnapshot(getCurrentSongId(), getCurrentSongTitle() || 'Untitled', currentMode);
        snap.layout = { layout: JSON.parse(JSON.stringify(layout)) };
        if (currentMode === 'rhythm' && !view.showSyllables) snap.layout.show = { syllables: false };    // the piece's (embeddedPieceLayout)
        return snap;
      },

      info() {
        const st = getActiveState();
        return {
          app: 'rhythm-poetry',
          kind: currentMode,
          title: isSandboxId(getCurrentSongId())
            ? (currentMode === 'rhythm' ? 'Rhythm sandbox' : 'Poetry sandbox')
            : (getCurrentSongTitle() || 'Untitled'),
          meter: [st.timeSignatureNumerator, st.timeSignatureDenominator],
          bpm: st.BPM,
          beatsPerMeasure: getLayoutConfig().beatsPerMeasure,
          beatTicks: beatTicks(st),
          pickupBeats: st.hasPickupMeasure ? 1 : 0,
          totalBeats: notesBoxElements.length,
          voices: [
            { id: 'rhythm', label: currentMode === 'poetry' ? 'Words' : 'Rhythm' },
            { id: 'beat', label: 'Steady beat' }
          ]
        };
      },

      /* Every sound in one pass, in ticks from the first beat — read off
         the same slot maps schedulePlayback() plays from, so the Music Stand hears
         exactly what this app would. The steady beat is a voice like any
         other, one event on every beat. */
      timeline() {
        const st = getActiveState();
        const bt = beatTicks(st);
        const total = notesBoxElements.length;
        const words = currentMode === 'rhythm' ? [] : poetryState.words;
        const notes = [];
        for (let b = 0; b < total; b++) notes.push({ tick: b * bt, voice: 'beat' });

        for (const grp of enumerateRhythmGroups(total)) {
          const map = buildSlotMap(grp.start, grp.end, words);
          let offset = 0;
          for (let i = 0; i < map.roles.length; i++) {
            const at = grp.start * bt + offset;
            offset += map.slotTicks[i];
            if (map.roles[i] !== 'note') continue;
            let held = map.slotTicks[i];
            for (let j = i + 1; j < map.roles.length && map.roles[j] === 'hold'; j++) {
              held += map.slotTicks[j];
            }
            if (i === map.roles.lastIndexOf('note')) held += tiedOverTicks(grp.end, words);
            notes.push({ tick: at, voice: 'rhythm', holdTicks: held });
          }
        }
        notes.sort((a, b) => a.tick - b.tick);
        return { beatTicks: bt, totalBeats: total, notes: notes };
      },

      attachAudio(ctx, out) {
        audioContext = ctx;
        audioOut = out || null;
        /* The kit is built around a context and a destination, so one made
           before this would be playing to the speakers on its own clock. */
        dropKit();
      },

      /* Sounds one voice now. `style` is the Music Stand's choice of tone or drum
         for the words, and `strength` how many voices deep to play it —
         this app's own two sound switches, made from there. */
      sound(voice, opts) {
        const o = opts || {};
        if (voice === 'beat') { playBrushDrum(); return; }
        if (o.strength) setSoundStrength(o.strength, { quiet: true });
        if (o.style === 'drum') playPercussion();
        else playTriangleTone(Math.max(0.06, Math.min((o.holdMs || 300) * 0.92, 3000) / 1000));
      },

      highlight(beat) {
        if (beat == null || beat < 0) { clearHighlights(); return; }
        highlightNotesBox(beat);
      },

      stop() {
        clearHighlights();
        stopFollowing();
      },

      getView() {
        const out = {};
        VIEW_KEYS.forEach(k => { out[k] = view[k]; });
        out.measuresPerLine = linesAuto ? 'auto' : view.measuresPerLine;
        return out;
      },

      /* `measuresPerLine: 'auto'` here means fitLines(), not the app's own
         screen-width rule. */
      setView(partial) {
        if (!partial) return;
        VIEW_KEYS.forEach(k => { if (partial[k] !== undefined) view[k] = partial[k]; });
        if (partial.measuresPerLine !== undefined) {
          linesAuto = partial.measuresPerLine === 'auto';
          if (!linesAuto) view.measuresPerLine = partial.measuresPerLine;
        }
        syncViewControls();
        render();
        fitLines();
        /* A face that has not arrived yet is measured in its fallback, so
           once it has, the words are measured again and the bars re-fitted. */
        if (partial.lyricFont !== undefined) relayoutWhenLyricFontLoads(fitLines);
      },

      /* What the Music Stand needs to share the room out fairly: the poem's size
         at scale 1, the padding around it, and how it scales —
           'page'  shrinks to fit both ways (the Music Stand's default)
           'fit'   always fills the width, and scrolls down if it must
           'fixed' one size, whatever the room */
      sizing() {
        const cs = getComputedStyle(stage);
        const zoom = view.sizeMode === 'fixed' ? 1 : view.zoomPct / 100;
        return {
          w: container.offsetWidth * zoom,
          h: container.offsetHeight * zoom,
          padW: parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 4,
          padH: parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + 4,
          maxScale: FIT_MAX,
          mode: view.sizeMode === 'fixed' || view.sizeMode === 'fit' ? view.sizeMode : 'page',
          fixedScale: view.zoomPct / 100,
          /* Every way the bars could be set on a line, so the Music Stand
             can weigh them against the ostinato. It is a list of what
             this poem *could* look like, not of what it currently does,
             so it must not depend on whether the stand has already
             chosen one — a menu that empties as soon as something is
             ordered from it leaves the stand with the first shape it
             happened to pick, for good. */
          layouts: view.sizeMode === 'page' ? lineLayouts() : null
        };
      },

      refit() { redraw(); }
    };

    window.MusicStandBridge = bridge;
  }

  /* ==================================================================
     THE PREVIEW WINDOW'S INSIDE  (?embed=preview, SONG BOXES)
     ------------------------------------------------------------------
     window.RhythmPoetryPreview (version 1). The Library's Preview window
     frames this app to show one rhythm or poem without opening it. The
     storage here is the guest layer (top of the file), so nothing done in
     the frame reaches the real library, settings or which song is open.

     It is the app in present mode with only Play left: no count-in (a
     preview starts straight in), nothing to tap on the score, scrolling
     as ever. Space plays and pauses; Esc closes the window around it.

       open(id, recJson)  the record filed under that id, read fresh from
                          the library (recJson: the window's own copy, for
                          a record this frame cannot see) → true / false
       openLink(url)      a #song= link, the way the Classroom Inbox shows a
                          student's work (classroom/inbox.js, 2026-11-29, the
                          user: "open it in a classroom view … the teacher
                          looks at it there, and then clicks back"). The song,
                          and the other side's if it came with it, are held in
                          this frame's memory only: nothing is filed in the
                          teacher's library. → promise of info()
       info()             { ok, title, side, sides: the sides it holds }
       showSide(side)     the other side's part of the same work
       stop()             silence
     ================================================================== */
  if (PREVIEW) {
    document.body.classList.add('embedded', 'preview-embed', 'present-mode');
    introEnabled = false;

    // nothing on the score answers a tap; Play does, and the page scrolls
    const swallow = e => {
      if (e.target && e.target.closest && e.target.closest('.present-play')) return;
      e.stopImmediatePropagation();
      if (e.type === 'click' || e.type === 'dblclick' || e.type === 'contextmenu') e.preventDefault();
    };
    ['click', 'dblclick', 'contextmenu', 'pointerdown', 'mousedown', 'touchstart']
      .forEach(type => window.addEventListener(type, swallow, { capture: true, passive: false }));

    function quiet() { if (isPlaying || isPaused) stopPlayback(); }

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        quiet();
        // the window around it: this app's Library, or the Classroom Inbox
        try {
          const host = window.parent;
          if (host.RhythmPoetryBoxes) host.RhythmPoetryBoxes.closePreview();
          else if (host.ClassroomViewer) host.ClassroomViewer.back();
        } catch (err) {}
        return;
      }
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (isPlaying) pausePlayback();
        else if (isPaused) resumePlayback();
        else startPlayback();
        return;
      }
      e.stopImmediatePropagation();
    }, true);

    let held = null;      // { main, other }: a link's work, while it is shown (openLink)
    window.RhythmPoetryPreview = {
      version: 1,
      open(id, recJson) {
        if (id === undefined || id === null) return false;
        quiet();
        id = String(id);
        // the live library: what this frame read earlier may be old by now
        try { window.RP_PREVIEW_EMBED.forget(STORAGE_KEY); } catch (e) {}
        const lib = getStoredLibrary();
        if (!lib[id] && typeof recJson === 'string') {
          try { lib[id] = JSON.parse(recJson); saveStoredLibrary(lib); } catch (e) { return false; }
        }
        if (!lib[id]) return false;
        held = null;
        try { loadSongById(id); } catch (e) { console.error('RhythmPoetryPreview.open:', e); return false; }
        if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
        return true;
      },
      async openLink(url) {
        quiet();
        let raw = null;
        try {
          const u = new URL(String(url), window.location.href);
          raw = new URLSearchParams(u.hash.replace(/^#/, '')).get('song') || u.searchParams.get('song');
        } catch (e) { return { ok: false }; }
        if (!raw) return { ok: false };
        let data = null;
        if (raw.charAt(0) === '~') {
          if (!canPack) return { ok: false };
          try {
            const bytes = await streamBytes(fromBase64Url(raw.slice(1)), new DecompressionStream('deflate'));
            data = JSON.parse(new TextDecoder().decode(bytes));
          } catch (e) { return { ok: false }; }
        } else data = decodeSongFromUrl(raw);
        if (!data || !(data.poetryState || data.rhythmState || Array.isArray(data.words))) return { ok: false };

        /* held under ids of this frame's own, shared (never saved into), in
           memory: the guest layer keeps every write here */
        const lib = getStoredLibrary();
        const hold = (song, id) => {
          lib[id] = normalizeSong({
            id, title: (song.title && String(song.title).trim()) || 'Shared Song', side: songSide(song),
            isCustom: true, received: true, createdAt: Date.now(),
            poetryState: song.poetryState, rhythmState: song.rhythmState, words: song.words
          });
          return id;
        };
        held = { main: hold(data, 'preview_work'), other: null };
        const p = data.partner;
        if (p && songSide(p) !== songSide(data) && (p.rhythmState || p.poetryState)) {
          held.other = hold(Object.assign({}, p, { side: songSide(p) }), 'preview_work_other');
        }
        saveStoredLibrary(lib);
        try { loadSongById(held.main); } catch (e) { console.error('RhythmPoetryPreview.openLink:', e); return { ok: false }; }
        if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
        return window.RhythmPoetryPreview.info();
      },
      info() {
        const lib = getStoredLibrary();
        const sides = held ? [held.main, held.other].filter(Boolean).map(id => songSide(lib[id])) : [currentMode];
        return { ok: true, title: getCurrentSongTitle() || '', side: currentMode, sides };
      },
      showSide(side) {
        if (!held || side === currentMode) return window.RhythmPoetryPreview.info();
        const lib = getStoredLibrary();
        const id = [held.main, held.other].find(x => x && lib[x] && songSide(lib[x]) === side);
        if (id) { quiet(); loadSongById(id); if (stage) stage.scrollTop = 0; }
        return window.RhythmPoetryPreview.info();
      },
      stop: quiet
    };
  }

  // --- INITIALIZATION ---
  /* A short link is unpacked first, which takes a moment (SHORT LINKS);
     anything else carries straight on, as it always has. This is why the
     function around all of this is async. */
  if (!EMBEDDED && shortLinksInAddress().length) await unpackLinks();

  /* A lesson link wins over everything else: it is the reason the page was
     opened at all, and it decides which songs the rest of this can see.
     Embedded in the Music Stand there is no link to read — the Music Stand sends the song. */
  repairStampedPieces();   // (only after THE REPAIR has just run — loadLayout)
  markOldCopies();

  let songIdToLoad = null;
  const lessonPayload = EMBEDDED ? null : checkUrlForLesson();
  if (lessonPayload) songIdToLoad = openLesson(lessonPayload);
  // …or the lesson already open in this tab, on a reload (OPEN IN THIS TAB)
  else if (!EMBEDDED) songIdToLoad = reopenLessonFromSession();

  const library = getStoredLibrary();
  const sharedSong = (songIdToLoad || EMBEDDED) ? null : checkUrlForSharedSong();
  /* A song or lesson link pasted into the address bar of the app already
     open changes only the hash, which loads nothing: start again, so it is
     read (leaving saves the work, as it always does), once the person has
     said yes to losing what is not being saved. */
  let agreedToLeave = false;
  if (!EMBEDDED) window.addEventListener('hashchange', () => {
    if (!/[#&](song|lesson)=/.test(window.location.hash)) return;
    flushWork();
    if (!okToLeave('opens the link', SIDES)) {
      // they stay: the address goes back to what is open
      try {
        window.history.replaceState(null, document.title,
          window.location.pathname + (lessonMeta && !previewing ? IN_LESSON_HASH : ''));
      } catch (e) {}
      return;
    }
    agreedToLeave = heldSafe;       // (work this tab only holds comes through a reload)
    window.location.reload();
  });

  // What was open on each side last time.
  function restoreActiveIds() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(ACTIVE_SONG_ID_KEY) || 'null'); } catch (e) {}
    if (!saved || typeof saved !== 'object') return;
    ['rhythm', 'poetry'].forEach(side => {
      const id = saved[side];
      if (id && library[id] && songSide(library[id]) === side) {
        currentSongIds[side] = id;
        currentSongTitles[side] = library[id].title;
      }
    });
  }
  let sharedFiled = null, sharedKept = true;
  if (sharedSong && (sharedSong.poetryState || sharedSong.rhythmState || sharedSong.words || sharedSong.title)) {
    /* Each part lands where it came from: a sandbox into this person's
       sandbox on that side (it is scratch work — that is what the sandbox
       is for), anything else into the library as a shared song — once.

       A page embedded in a Google Site opens with its link every time it
       is visited, so filing it is not "add a song" but "make sure it is
       here": the same id, or (for links made before ids travelled) the
       same content, finds the copy already filed. A newer version of it
       replaces the old one. A blank song is not filed at all. See
       EVM.file in lib/evm-library.js. */
    restoreActiveIds();   // the side a link doesn't cover stays as it was
    /* A song sent with the sender's layout settings (Share & backup's
       check box) keeps them WITH THE SONG — `record.layout` on the shared
       copy — so it opens with them, locked, for that song only (A PIECE'S
       OWN LAYOUT). They are never the recipient's own settings: until
       2026-11-30 they were stored as theirs, locked for good. The song on
       the other side, sent along with it, keeps them too, as the whole
       link was the sender's room. A copy that turns out to be the
       recipient's own (their own link, opened again) stays theirs, and a
       sandbox is scratch work, never locked (links from before
       2026-11-30 could send one; the settings are left behind). */
    const sentLayout = sharedSong.layout && typeof sharedSong.layout === 'object' ? sharedSong.layout : null;
    const fileShared = (song) => {
      const side = songSide(song);
      const record = {
        id: song.id, title: (song.title && song.title.trim()) ? song.title.trim() : 'Shared Song',
        side: side, createdAt: song.createdAt, updatedAt: song.updatedAt,
        poetryState: song.poetryState, rhythmState: song.rhythmState, words: song.words
      };
      if (song.sandbox) {
        const id = SANDBOX_IDS[side];
        library[id] = normalizeSong(Object.assign(record, {
          id: id, title: SANDBOX_TITLE, isCustom: true, createdAt: Date.now(), updatedAt: undefined }));
        return { action: 'sandbox', id: id };
      }
      if (sentLayout) record.layout = sentLayout;
      const incoming = normalizeSong(Object.assign({}, record, { id: record.id || 'incoming' }));
      if (!record.id) delete incoming.id;     // a link from before ids travelled
      const filed = EVM.file(library, incoming, fileOpts(true));
      const rec = filed.id ? library[filed.id] : null;
      if (sentLayout && rec && rec.received) rec.layout = JSON.parse(JSON.stringify(sentLayout));
      return filed;
    };
    const result = fileShared(sharedSong);
    const sharedId = result.id;
    sharedFiled = result;
    /* The other side's song, if the sender sent one: filed beside it and
       made that side's current song, so switching sides finds it. */
    const partner = sharedSong.partner;
    const partnerSide = partner ? songSide(partner) : null;
    /* The other side's SANDBOX is written into this person's only when the
       link was made from the sandbox side itself (both sandboxes, as they
       are: that is what such a link is). A link to a library piece used to
       take one along, and emptied the sandbox of whoever opened it: links
       already sent still do, so it is left behind here (2026-12-27, bug
       scan 5). One made from a sandbox with its settings arrives as a
       shared song, and its other side as another. */
    const scratch = !!partner && !!partner.sandbox && !sharedSong.sandbox;
    const asSong = scratch && !!sentLayout && !sharedSong.id && sharedSong.title === 'Shared Song';
    if (partner && partnerSide !== songSide(sharedSong) && (!scratch || asSong) &&
        (partner.rhythmState || partner.poetryState)) {
      const partnerResult = fileShared(
        { id: partner.id, createdAt: partner.createdAt, updatedAt: partner.updatedAt,
          title: asSong ? 'Shared Song' : partner.title, side: partnerSide, sandbox: !!partner.sandbox && !scratch,
          poetryState: partner.poetryState, rhythmState: partner.rhythmState });
      if (partnerResult.id) {
        currentSongIds[partnerSide] = partnerResult.id;
        currentSongTitles[partnerSide] = library[partnerResult.id].title;
      }
    }
    sharedKept = saveStoredLibrary(library, { quiet: true });
    songIdToLoad = sharedId;
    if (!songIdToLoad) songIdToLoad = currentSongIds[songSide(sharedSong)] || ensureSongForSide(songSide(sharedSong));
    try {
      window.history.replaceState(null, document.title, window.location.pathname);
    } catch (e) {}
  } else if (!songIdToLoad && !backFromReloadedPreview()) {
    restoreActiveIds();
    songIdToLoad = currentSongIds.rhythm || ensureSongForSide('rhythm');
  }

  /* A song that arrived in a link is filed as shared, which never
     auto-saves; a sandbox link keeps itself as a sandbox always does; and
     one that turns out to be here already as the person's own opens like
     any library song, with auto-save off (it used to be on, which mattered
     little while taps were not saved). A reload goes on saving what it was
     saving (AUTO-SAVE THROUGH A RELOAD). */
  if (songIdToLoad) loadSongById(songIdToLoad, { autoSave: SIDES.some(side => goesOnSaving[side] === songIdToLoad) });
  if (sharedFiled) {
    const t = (getStoredLibrary()[sharedFiled.id] || {}).title || 'the song';
    const said = {
      added: 'Added “' + t + '” to your library',
      same: 'Opened “' + t + '” from your library',
      matched: 'Opened “' + t + '” from your library',
      updated: 'Updated “' + t + '” to the newest version',
      kept: 'Opened “' + t + '” — you already have a newer version',
      blank: 'That link holds an empty song, so nothing was added'
    }[sharedFiled.action];
    if (!sharedKept && sharedFiled.id) notice('Opened “' + t + '”. ' + notKeptWords(), 'held');
    else if (said) toast(said);
  } else if (lessonPayload && !lessonMeta) {
    toast('That lesson link could not be read. Ask for it to be sent again.', 8000);
  } else if (!EMBEDDED && !lessonPayload && /[#?&](song|lesson)=/.test(window.location.hash + window.location.search)) {
    /* A link that could not be read, cut short most likely: say so, rather
       than quietly opening what was open last as if it were the link. */
    toast('That link could not be read');
  }
  applyPolicyToShell();

  syncViewControls();
  updateCircleVisibility();
  render();
  relayoutWhenLyricFontLoads();

  /* The Teacher Library shelf: books out are kept in step every visit
     (new songs arrive, put-back and deleted ones leave). Not in the Music
     Stand, which must not write this app's library, and not in a lesson. */
  if (window.EVMShelf) {
    /* The shelf reads the library, waits on the network for the books'
       songs, and hands the library back. Whatever was saved in those
       seconds, here or in another tab, is not in the one it read. So only
       what the shelf did is put on the library as it is by then: the songs
       of books it filed or changed, and those it took away (2026-12-27,
       Song Writer's way). */
    const shelfRead = new WeakMap();        // a library the shelf read → what each record was then
    const shelfLoad = () => {
      const lib = readLibrary(), then = {};
      Object.keys(lib).forEach(id => { then[id] = JSON.stringify(lib[id]); });
      shelfRead.set(lib, then);
      return lib;
    };
    const shelfSave = lib => {
      const then = shelfRead.get(lib) || {}, now = readLibrary();
      Object.keys(then).forEach(id => { if (!lib[id] && now[id] && isShelfSong(now[id])) delete now[id]; });
      Object.keys(lib).forEach(id => { if (isShelfSong(lib[id]) && JSON.stringify(lib[id]) !== then[id]) now[id] = lib[id]; });
      writeOrHold(now, {});
    };
    EVMShelf.init({
      app: 'rhythm-poetry',
      disabled: EMBEDDED || !!lessonMeta,
      load: shelfLoad,
      save: shelfSave,
      incoming: rec => normalizeSong(Object.assign({}, rec, { id: rec.id || 'incoming' })),
      key: songKey,
      changed: shelfChanged,
      openSong: id => { if (goToPiece(id)) hideManageLibraryModal(); }
    });
    EVMShelf.sync();
  }

  // --- keep the staff fitted as things change ---
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(redraw, 120);
  });

  if (window.ResizeObserver && stage) {
    let firstObservation = true;
    new ResizeObserver(() => {
      if (firstObservation) { firstObservation = false; return; }
      applyZoom();
    }).observe(stage);
  }

  // SVGs decode after the first paint, so refit once they have real dimensions.
  // (Waiting for a short link can mean the page has already finished loading.)
  if (document.readyState === 'complete') requestAnimationFrame(applyZoom);
  else window.addEventListener('load', () => requestAnimationFrame(applyZoom));

  /* ---- the ways out of the page (AUTO-SAVE) ----
     A tab that is closed or reloaded says beforeunload first, and the
     browser can ask. A frame that is taken out of its page (the Classroom's
     ◀) only says pagehide, and an iPad may say no more than that the page
     is hidden. So each of them saves what there is to save. */
  if (!EMBEDDED) {
    window.addEventListener('beforeunload', e => {
      flushWork();
      if (agreedToLeave) return;
      if (unsavedPieces().length || Object.keys(heldWork().mine).length) { e.preventDefault(); e.returnValue = ''; }
    });
    window.addEventListener('pagehide', () => { flushWork(); noteTabSaves(true); });
    window.addEventListener('pageshow', e => { if (e.persisted) { noteTabSaves(false); catchUp(); } });
    document.addEventListener('visibilitychange', () => { if (document.hidden) flushWork(); else catchUp(); });
    /* Another tab wrote the library (ANOTHER TAB). Not the first half of its
       Start over: the new library is written straight after it. It is caught
       up with a moment later rather than at once, or something this tab
       writes in answer (a sandbox, made afresh) could land on top of the next
       thing the other one writes. */
    let catchUpTimer = null;
    window.addEventListener('storage', e => {
      if (e.key !== null && (e.key !== STORAGE_KEY || e.newValue === null)) return;
      noteOverwritten();
      clearTimeout(catchUpTimer);
      catchUpTimer = setTimeout(catchUp, 150);
    });
  }

  /* ---- PICTURES BESIDE THE OPTIONS (2026-12-20, the user: as in Song Writer) ----
     A small drawing to the right of each option's name in Sound/Look, that
     changes with the choice (lib/evm-option-pics.js, shared with Ostinato
     Builder). Each picture reads its choice from the buttons themselves,
     so whatever sets them — a tap, a song loading, a lesson — the picture
     follows. On the page's three switches got theirs when they came into
     Look → Style; Detail got its own on 2026-12-21 (the two times, the
     pickup, each way a beat divides, the tie, EASY's circles) — its
     rhythms were pictures already. */
  (function optionPictures() {
    const P = window.EVMOptionPics;
    if (!P) return;
    const $ = id => document.getElementById(id);
    const on = id => () => ($(id) && $(id).classList.contains('active') ? 'on' : 'off');
    const labelOf = el => el && el.closest('.seg-block') && el.closest('.seg-block').querySelector('.size-row-name');
    const titleBefore = el => { const g = el && el.closest('.seg'); return g && g.previousElementSibling; };
    const scaleTitle = $('look-scale-title');
    // On the page's switches are built by script: they have to be there to take a picture
    renderLayoutShow();
    const showRow = key => layoutShowList && layoutShowList.querySelector('[data-show="' + key + '"]');
    const rowOn = row => () => (row && row.classList.contains('active') ? 'on' : 'off');
    // … and so are Detail's
    renderLayoutPickup();
    renderLayoutDivide();
    renderLayoutJoins();
    const pickupRow = layoutPickupList && layoutPickupList.firstElementChild;
    const divideRow = key => layoutDivideList && layoutDivideList.querySelector('[data-divide="' + key + '"]');
    const joinsRow = layoutJoinsList && layoutJoinsList.firstElementChild;
    const timeNow = () => (isCompoundTime() ? 'compound' : 'simple');
    const systemSyllables = () => {
      const sys = rhythmSystems[rhythmSystemsDropdown.value] || {};
      return { s2: (sys['2'] || {})['B/B'] || null, s4: (sys['4'] || {})['B/B/B/B'] || null };
    };
    const specs = [
      // Sound
      { el: P.onSwitch($('beat-toggle')), kind: 'beat', state: on('beat-toggle') },
      { el: P.onSwitch($('rhythm-toggle')), kind: 'rhythm', state: on('rhythm-toggle') },
      { el: P.head($('rhythm-sound-title')), kind: 'rhythmSound', state: () => ($('drum-mode-btn').classList.contains('active') ? 'drum' : 'pitch') },
      { el: P.head(titleBefore($('strength-1-btn'))), kind: 'strength',
        state: () => ($('drum-mode-btn').classList.contains('active') ? 'drum' : 'pitch') + '-' + ([1, 2, 3].find(i => $('strength-' + i + '-btn').classList.contains('active')) || 1) },
      // Look → Size
      { el: P.head(scaleTitle), kind: 'scale', state: () => ($('fixed-mode-btn').classList.contains('active') ? 'fixed' : 'auto'),
        ctx: () => ({ pct: Number($('zoom-slider').value) || 100 }) },
      { el: P.head(labelOf($('mpl-row'))), kind: 'perLine', state: () => { const c = document.querySelector('#mpl-row .chip.active'); return c ? c.dataset.mpl : null; } },
      { el: P.head(labelOf($('overflow-wrap-btn'))), kind: 'overflow', state: () => ($('overflow-wrap-btn').classList.contains('active') ? 'wrap' : 'scroll') },
      // Look → Style
      { el: P.onSwitch(syllablesToggle), kind: 'counting', state: () => (view.showSyllables ? rhythmSystemsDropdown.value || 'on' : 'off'), ctx: systemSyllables },
      { el: P.head(labelOf(rhythmSystemsDropdown)), kind: 'counting', state: () => rhythmSystemsDropdown.value, ctx: systemSyllables },
      { el: P.head(labelOf($('light-seg'))), kind: 'light', state: () => { const b = document.querySelector('#light-seg .seg-btn.active'); return b ? b.dataset.light : null; } },
      { el: P.onSwitch($('follow-toggle')), kind: 'follow', state: on('follow-toggle') },
      // … and On the page (the count line runs under the notes here, not over the dots as in Ostinato Builder)
      { el: P.onSwitch(showRow('showDots')), kind: 'beatDots', state: rowOn(showRow('showDots')) },
      { el: P.onSwitch(showRow('showMeasureNumbers')), kind: 'barNumbers', state: rowOn(showRow('showMeasureNumbers')) },
      { el: P.onSwitch(showRow('showBeatNumbers')), kind: 'beatNumbers', state: rowOn(showRow('showBeatNumbers')), ctx: () => ({ under: true }) },
      { el: P.onSwitch($('line-tools-toggle')), kind: 'lineTools', state: on('line-tools-toggle') },
      // Look → Detail. A time none of whose meters is offered fades; the divisions are drawn in the time on the page
      { el: P.head($('detail-simple-name')), kind: 'beatOf', state: () => 'simple', ctx: () => ({ on: layout.meters.simple.length > 0 }) },
      { el: P.head($('detail-compound-name')), kind: 'beatOf', state: () => 'compound', ctx: () => ({ on: layout.meters.compound.length > 0 }) },
      { el: P.onSwitch(pickupRow), kind: 'pickup', state: rowOn(pickupRow) }
    ].concat(['sixteenths', 'tuplets', 'subTuplets'].map(key => (
      { el: P.onSwitch(divideRow(key)), kind: 'divide', state: rowOn(divideRow(key)), ctx: () => ({ which: key, compound: isCompoundTime() }) }
    )), [
      { el: P.onSwitch(joinsRow), kind: 'tie', state: () => 'soon' },
      { el: P.head($('detail-easy-title')), kind: 'easy', state: () => String(layout.easy[timeNow()].length), ctx: () => ({ colours: EASY_COLOURS }) }
    ]);
    refreshOptionPics = P.bind($('soundlook-popover'), specs.filter(s => s.el)).refresh;
  })();
})();