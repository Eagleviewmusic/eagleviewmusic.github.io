/* ============================================================
   Ostinato Builder 2.0
   ------------------------------------------------------------
   Several instruments, each with its own rhythm, read down the
   page as one grid and played together as a loop.

   Three ideas carry the whole app:

   1. Time is counted in ticks, 24 to a quarter note, exactly as
      the notation engine counts it. Every division the app can
      draw lands on a whole tick, so what is printed and what is
      heard are built from the same numbers and cannot drift.

   2. A beat's width is shared by every track, but the number of
      slots inside it is not. That is what lets a shaker play
      sixteenths against a bass drum's quarters and still have
      the bar lines fall in a straight line down the page.

   3. Which inactive slots are held notes and which are silence
      is decided once, by beatRoles(), and both the dots and the
      notation read from it. The printed rhythm can therefore
      never contradict the colours a student is looking at.
   ============================================================ */

/* ==================================================================
   EMBEDDED IN THE MUSIC STAND
   ------------------------------------------------------------------
   The Music Stand opens this app in a frame (?embed=music-stand) to
   play an ostinato under a poem. There the app is a guest: it may read
   its library and settings, but nothing it does may write them. Opening a song in the Music Stand must not change which song is open
   the next time this app is opened on its own, let alone overwrite one.

   Rather than guard every write (there are a dozen, and the next one
   added would be missed), localStorage itself is swapped for a layer
   that reads through to the real thing and keeps every write in memory.
   It runs before the app, so the app never sees the real object.

   Rhythm Poetry 2.0 carries the same block; keep the two in step.
   See `Music Stand/README.md` for the bridge they serve.
   ================================================================== */
/* The Library's Preview window (2026-11-30, SONG BOXES — as Rhythm
   Poetry's) is a guest of the same kind: ?embed=preview, a frame of this
   app inside its own Library that shows one ostinato and plays it. It gets
   the same layer, and says so with OB_PREVIEW_EMBED instead of
   MUSIC_STAND_EMBED — so the Music Stand bridge is not built for it. */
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
  if (preview) window.OB_PREVIEW_EMBED = guest;
  else window.MUSIC_STAND_EMBED = guest;
})();

(function () {
  'use strict';

  /* Shared library rules (ids, updatedAt, the import rule):
     lib/evm-library.js. Declared first, because normalizeSong() leans on
     it and runs early. */
  const EVM = window.EVMLibrary;
  /* PREVIEW: the Library's Preview window (SONG BOXES). It is a guest like
     the Music Stand's frame — no links, no lessons, no shelf, nothing
     written — so EMBEDDED covers it too; only the bridge is the stand's,
     and it makes its own sound (the stand hands its frames a clock). */
  const PREVIEW = !!window.OB_PREVIEW_EMBED;
  const EMBEDDED = !!window.MUSIC_STAND_EMBED || PREVIEW;
  /* The tempo range, the same in all three apps: typing, the hover
     slider and a lesson's range all stay inside it. */
  const BPM_MIN = 30, BPM_MAX = 300;
  const RN = window.RhythmNotation;
  const VI = window.VirtualInstruments;
  /* The glyph file declares `const GLYPHS_LELAND` at the top level of a
     classic script, which is a lexical binding — it is reachable by name
     but never becomes a property of `window`. */
  RN.useGlyphs(GLYPHS_LELAND);


  /* ==================================================================
     METER AND TICKS
     ================================================================== */

  const SIMPLE_BEAT   = 24;   // a quarter note, the engine's TICKS_PER_QUARTER
  const COMPOUND_BEAT = 36;   // a dotted quarter

  /* On a board the +/− pair has to grow to a finger-sized target, and the
     gutter that houses it has to grow with it. This is read once: a beat's
     width is computed from GUTTER_L here and the padding is set from the
     matching CSS var below, so the one value has to drive both. */
  const COARSE_POINTER = window.matchMedia('(pointer: coarse)').matches;

  /* Layout constants. The gutters are also written into CSS below so the
     two can never disagree. */
  const COLUMN_MIN = 30;   // a dot plus its breathing room
  const WORD_PAD   = 8;    // space either side of a syllable
  const GUTTER_L   = COARSE_POINTER ? 32 : 22;   // room for the +/− controls inside the pill
  const GUTTER_R   = 10;
  const BORDER_PAD = 3;    // the pill's 1.5px border, both sides

  function isCompound() { return song.timeSignatureDenominator === 8; }
  function beatTicks()  { return isCompound() ? COMPOUND_BEAT : SIMPLE_BEAT; }

  /* How finely a beat may be divided, stated per family rather than for
     the piece in hand. The three functions under these are the same
     answers for whichever family is playing; Layout settings has to ask
     about both at once, so it reads the tables. Keeping the numbers in
     one place is what stops the switches in that sheet drifting from the
     buttons on the page. */
  const NATURAL_SLOTS   = { simple: 2, compound: 3 };   // the plain division
  const SIXTEENTH_SLOTS = { simple: 4, compound: 6 };   // what + reaches for
  const TUPLET_LADDER   = { simple: [3, 6], compound: [2, 4] };  // what − walks

  /* The plain division of one beat: two eighths, or three in compound. */
  function defaultSubdivision() { return NATURAL_SLOTS[familyOf()]; }

  /* What the + button reaches for: this beat's sixteenth-note level. */
  function sixteenthSubdivision() { return SIXTEENTH_SLOTS[familyOf()]; }

  /* What the − button walks through: the opposite feel, then its own
     subdivision, then back off again. */
  function tupletLadder() { return TUPLET_LADDER[familyOf()].slice(); }

  /* The numerator is what gets printed; the app counts beats. In compound
     time the numerator counts eighths while a beat is a dotted quarter, so
     6/8 is two beats, 9/8 three, 12/8 four. */
  function beatsPerMeasure() {
    return isCompound() ? song.timeSignatureNumerator / 3 : song.timeSignatureNumerator;
  }
  function totalBeats()      { return song.measures * beatsPerMeasure(); }
  function totalTicks()      { return totalBeats() * beatTicks(); }


  /* ==================================================================
     THE SONG
     ------------------------------------------------------------------
     One flat array of beats per track. Each beat carries its own slot
     count, so subdivision is a property of a beat on a track rather
     than of the bar — which is the whole point of the app.
     ================================================================== */

  function makeBeat(slots, cells) {
    return {
      slots: slots,
      cells: Array.from({ length: slots }, (_, i) => cellFrom(cells && cells[i]))
    };
  }

  /* HARD AND SOFT, AND THE TABLA'S FOUR (2026-12-29)
     A cell is false (nothing starts here), true (the instrument's plain
     sound, hard) or the number of another of its sounds: 2 soft, and on
     the tabla 2 Na, 3 Te, 4 Tun beside the plain Ghe. A piece from before
     has only true and false, and reads, saves and keys as it always did;
     a copy of the app from before reads a number as true, the hard sound.

     Which sounds an instrument has, what they are called and where each
     stands on the staff is the kit's to say (TONES in
     virtual-instruments.js), so the number is only the place in that
     list. An instrument with fewer sounds plays its last for a number
     past them, and the number stays: a tabla's line tried on the snare
     and put back is the same line. */
  const CELL_MAX = 4;
  function cellFrom(c) { return Number.isInteger(c) && c > 1 && c <= CELL_MAX ? c : !!c; }

  const PLAIN_TONE = [{ key: '', name: '', place: 0 }];     // (an older kit file, still in a browser's cache)
  function tonesFor(instrument) { return VI.tonesOf ? VI.tonesOf(instrument) : PLAIN_TONE; }
  function toneOf(instrument, cell) {
    const tones = tonesFor(instrument);
    return tones[Math.min(Number(cell) || 1, tones.length) - 1];
  }

  /* The sounds a new shape keeps from the one before it (resolveCell
     answers in plain on and off): a note still there sounds as it did. */
  function keepTones(cells, was) {
    return cells.map((on, i) => on ? (on !== true ? on : was[i] || true) : false);
  }

  /* Spell a track's rhythm as a string, one character per slot, beats
     separated by spaces:  'X.  ..  X.  ..'  — far easier to read and to
     edit than nested arrays. A digit prefix sets the beat's division. */
  function beatsFromPattern(pattern) {
    const text = (pattern || '').trim();
    if (!text) return [];
    return text.split(/\s+/).map(tok => {
      const cells = tok.split('').map(ch => ch === 'X' || ch === 'x');
      return makeBeat(cells.length, cells);
    });
  }

  let nextTrackId = 1;

  function makeTrack(instrumentId, pattern) {
    return {
      id: nextTrackId++,
      instrument: instrumentId,
      muted: false,
      beats: beatsFromPattern(pattern),
      /* Beats joined to the one after them, keyed by the left beat's index.
         Joins chain, so 1-2 and 2-3 read as one three-beat span. */
      links: {}
    };
  }

  /* The starters. Each one is here to show something the app can do that
     a single-line rhythm editor cannot, so a teacher opening the library
     for the first time has a reason to try each. */
  const DEFAULT_SONGS = {
    'rock-beat': {
      title: 'Rock beat',
      bpm: 92, meter: [4, 4], measures: 1,
      tracks: [
        ['bass',   'X. .. X. ..'],
        ['snare',  '.. X. .. X.'],
        ['hihat',  'XX XX XX XX'],
        ['shaker', 'XXXX XXXX XXXX XXXX']
      ]
    },
    'son-clave': {
      title: 'Son clave (3-2)',
      bpm: 100, meter: [4, 4], measures: 2,
      tracks: [
        /* the clave itself: 1, the and of 2, and 4 — then 2 and 3 */
        ['claves',    'X. .X .. X.  .. X. X. ..'],
        ['conga-low', 'X. .. X. ..  X. .. X. ..'],
        ['shaker',    'XX XX XX XX  XX XX XX XX']
      ]
    },
    'layered-quarters': {
      title: 'Three layers',
      bpm: 84, meter: [4, 4], measures: 1,
      tracks: [
        ['bass',   'X. .. .. ..'],
        ['claves', 'X. X. X. X.'],
        ['shaker', 'XX XX XX XX']
      ]
    },
    'six-eight': {
      title: 'Six-eight groove',
      bpm: 108, meter: [6, 8], measures: 1,
      tracks: [
        ['cowbell',    'X.. X..'],
        ['conga-high', '..X ..X'],
        ['tambourine', 'XXX XXX']
      ]
    }
  };

  const LANDING_SONG = 'rock-beat';

  function songFromDefault(id) {
    const d = DEFAULT_SONGS[id];
    return {
      id: id,
      title: d.title,
      bpm: d.bpm,
      timeSignatureNumerator: d.meter[0],
      timeSignatureDenominator: d.meter[1],
      measures: d.measures,
      tracks: d.tracks.map(([instrument, pattern]) => ({
        instrument: instrument,
        muted: false,
        beats: beatsFromPattern(pattern).map(b => ({ slots: b.slots, cells: b.cells })),
        links: {}
      }))
    };
  }

  /* The piece on screen. Everything about it is replaced wholesale when a
     song is opened, so nothing from the last one can leak into the next. */
  const song = {
    id: null,
    title: '',
    bpm: 92,
    timeSignatureNumerator: 4,
    timeSignatureDenominator: 4,
    measures: 1,
    tracks: [],
    /* SECTIONS: which one is on screen, how many bars each runs, and how
       they follow one another when it plays */
    section: 0,
    sectionBars: [1],
    play: defaultPlay()
  };

  /* The Sound popover. None of it is saved — as in Rhythm Poetry, it is
     how this lesson is being played, not part of the piece. */
  let metronomeOn = false;
  let countInOn = false;
  /* Lines whose instrument is not sounded: someone is playing that part
     live. Held by track, not by position, so a line keeps it when the
     order changes, and a piece opened afresh starts with every sound on.
     Not the same as a mute, which greys the line out of the score. */
  const silenced = new WeakSet();
  function trackSounds(track) { return !silenced.has(track); }


  /* ==================================================================
     KEEPING TRACKS THE RIGHT LENGTH

     Adding a measure, or changing the meter, changes how many beats a
     track should hold. Beats that already exist keep what the user put
     in them; new ones arrive empty.
     ================================================================== */

  /* Make sure a track has at least as many beats as the piece now needs.

     It never takes any away. Six-eight counts two beats to a bar where
     four-four counts four, so looking at two bars of 4/4 in 6/8 shows half
     as many beats — and if the surplus were thrown out, going back to 4/4
     would find the second half of the piece gone. Beats past the end are
     simply not drawn and not played; they are waiting, not deleted.

     Joins are left alone for the same reason: isLinked() already ignores
     any that would reach over a bar line under the current meter, so one
     that stops making sense goes quiet rather than being destroyed. */
  function conformTrack(track) {
    const want = totalBeats();
    const plain = defaultSubdivision();
    while (track.beats.length < want) track.beats.push(makeBeat(plain, []));
    if (!track.links) track.links = {};

    /* A division the app cannot draw — from an edited file, say — falls
       back to the plain one. Only the beats in view are checked: a beat
       waiting offstage keeps whatever the meter it was written in gave it. */
    const allowed = [plain, sixteenthSubdivision()].concat(tupletLadder());
    for (let i = 0; i < want; i++) {
      const b = track.beats[i];
      if (allowed.indexOf(b.slots) === -1) {
        b.slots = plain;
        b.cells = Array.from({ length: plain }, (_, k) => cellFrom(b.cells[k]));
      }
    }
  }

  function conformAllTracks() {
    song.tracks.forEach(track => { ensureParts(track); conformTrack(track); });
  }


  /* ==================================================================
     A LINE'S OWN WORDS, AND HOW LOUD IT IS
     ------------------------------------------------------------------
     Any syllable under a note can be changed to a word of the line's
     own — "wet dogs sleep all day" over one group, "nev-er go home" over
     the next, and then everyone together. Double-click it, type, and
     Space goes on to the next note (EDITING A SYLLABLE).

     Kept per note, in order: words[k] is what the line's k-th note says,
     and '' is a note still saying what the counting system says. Like
     Rhythm Poetry's lyrics the words follow the notes, not the beats, so
     reshaping the rhythm re-flows them instead of losing any.
     ================================================================== */

  const WORDS_MAX = 256;       // notes a line's words may reach
  const WORD_MAX_CHARS = 24;   // one note's worth

  // One note's word: no spaces (Space is what moves on), and not a paragraph
  function cleanWord(w) {
    return typeof w === 'string' ? w.replace(/\s+/g, '').slice(0, WORD_MAX_CHARS) : '';
  }

  // From storage, a file or a link. Trailing blanks say nothing, so they go.
  function normalizeWords(raw) {
    if (!Array.isArray(raw)) return [];
    const out = raw.slice(0, WORDS_MAX).map(cleanWord);
    while (out.length && !out[out.length - 1]) out.pop();
    return out;
  }

  function trackHasWords(track) { return !!(track.words && track.words.some(Boolean)); }

  /* How loud a line plays, 1 as the instrument was tuned. Part of the
     piece, like its mute: a teacher balancing a loud cowbell under a
     quiet shaker wants that balance back next time, and in the link. */
  const VOLUME_MAX = 1.5;
  function trackVolume(track) {
    const v = track && track.volume;
    return (typeof v === 'number' && isFinite(v)) ? Math.max(0, Math.min(VOLUME_MAX, v)) : 1;
  }

  /* Moving a beat to a different division: keep each sound at the point
     in the beat where it already was, as near as the new grid allows. */
  function remapCells(cells, oldSlots, newSlots) {
    const out = Array.from({ length: newSlots }, () => false);
    for (let i = 0; i < oldSlots; i++) {
      if (!cells[i]) continue;
      const j = Math.round((i / oldSlots) * newSlots);
      // (two notes landing on one: a hard one is the one that stays)
      if (j >= 0 && j < newSlots && out[j] !== true) out[j] = cells[i];
    }
    return out;
  }

  function setBeatSlots(track, beatIndex, slots) {
    const beat = track.beats[beatIndex];
    if (!beat || beat.slots === slots) return;
    beat.cells = remapCells(beat.cells, beat.slots, slots);
    beat.slots = slots;
  }


  /* ==================================================================
     LINKED BEATS
     ------------------------------------------------------------------
     Joining two beats is what makes a half note, a dotted half or a whole
     note reachable: the run is read as one span, so a sound on the first
     beat holds through the beats joined to it instead of stopping at the
     beat line.

     Joins belong to a track, not to the bar. A bass drum can hold a whole
     note through four beats while the shaker above it plays sixteenths,
     which is exactly the case this app exists for.
     ================================================================== */

  /* Beats may be joined whatever they are divided into — that is what lets
     a span carry a half note and then a beat of sixteenths — as long as
     they share a measure. Ties across a bar line are a separate idea and
     are not offered here. */
  function canLinkBeats(leftBeatIndex) {
    const right = leftBeatIndex + 1;
    if (leftBeatIndex < 0 || right >= totalBeats()) return false;
    const per = beatsPerMeasure();
    return Math.floor(leftBeatIndex / per) === Math.floor(right / per);
  }

  function isLinked(track, leftBeatIndex) {
    return !!(track.links && track.links[leftBeatIndex]) && canLinkBeats(leftBeatIndex);
  }

  function toggleLink(track, leftBeatIndex) {
    if (!rhythmEditable()) return;
    if (!track.links) track.links = {};
    if (track.links[leftBeatIndex]) delete track.links[leftBeatIndex];
    else track.links[leftBeatIndex] = true;
  }

  /* The whole run this beat belongs to: joins chain, so 1-2 and then 2-3
     make one three-beat span. */
  function linkGroup(track, beatIndex) {
    let start = beatIndex;
    while (isLinked(track, start - 1)) start--;
    let end = beatIndex;
    while (isLinked(track, end)) end++;
    return { start: start, end: end, span: end - start + 1 };
  }

  /* Walk a track the way it is drawn: a run of joined beats is one group,
     anything else is a beat on its own. */
  function trackGroups(track) {
    const groups = [];
    const n = totalBeats();
    let b = 0;
    while (b < n) {
      const g = linkGroup(track, b);
      groups.push(g);
      b = g.end + 1;
    }
    return groups;
  }

  /* Dot colours for a whole group.

     A single beat keeps its own reading, exceptions and all. A joined run
     cannot: its whole point is that a sound carries over the beat line, so
     it is read by the general rule across the run. Feeding the engraver
     from this is what keeps a printed tie from contradicting the dots. */
  function groupColours(track, group) {
    if (group.span === 1) return beatRoles(track.beats[group.start]);

    const flags = [];
    for (let b = group.start; b <= group.end; b++) {
      track.beats[b].cells.forEach(c => flags.push(!!c));
    }
    return RN.rolesFromFlags(flags).map(r =>
      r === 'note' ? 'active' : r === 'hold' ? 'sustain' : 'inactive');
  }

  /* The engraver's description of a group: each beat keeps its own slot
     count, which is how one span can hold a half note and then a beat of
     sixteenths. Roles are passed in rather than re-derived, so the print
     and the dots stay the same rhythm. */
  function groupSlotMap(track, group, colours) {
    const beats = [];
    let at = 0;
    for (let b = group.start; b <= group.end; b++) {
      const slots = track.beats[b].slots;
      beats.push({ slots: slots, roles: rolesToNotation(colours.slice(at, at + slots)) });
      at += slots;
    }
    const map = RN.buildMap({ compound: isCompound(), beats: beats });
    map.places = groupPlaces(track, group, colours);
    return map;
  }

  /* How high on the staff the note sounding in each slot stands, in steps
     from the line: hard on it, soft in the space above (toneOf). A slot
     the note is held through has the note's own height, for the notes a
     long one is written in. */
  function groupPlaces(track, group, colours) {
    const out = [];
    let place = 0;
    for (let b = group.start; b <= group.end; b++) {
      track.beats[b].cells.forEach(cell => {
        if (colours[out.length] === 'active') place = toneOf(track.instrument, cell).place;
        out.push(place);
      });
    }
    return out;
  }

  /* The highest a note may stand in any line of the piece: the staff
     leaves room for it whether or not one is there yet, so the page does
     not jump when the first soft note is written. Where none can be written
     (a pane of the Music Stand, a lesson with its rhythm fixed) there is
     only the room the notes there need, and the score is that much bigger. */
  function highestPlace() {
    const mayCome = layout.tones !== false && rhythmEditable()
      && (!EMBEDDED || document.body.classList.contains('editing'));
    return song.tracks.reduce((high, track) => {
      const tones = tonesFor(track.instrument);
      return tones.reduce((h, tone, i) => (mayCome || i === 0
        || track.beats.some(b => b.cells.some(c => c && toneOf(track.instrument, c) === tone)))
        ? Math.max(h, tone.place) : h, high);
    }, 0);
  }


  /* ==================================================================
     SECTIONS
     ------------------------------------------------------------------
     A piece can have up to four sections — an A and a B, a verse and a
     chorus — each up to sixteen bars long. They share everything that
     says what the piece is played on and how fast: the instruments, with
     their mutes and volumes, the meter and the tempo. What a section has
     of its own is its music: every line's beats, joins and words, and
     how many bars it runs.

     The section on screen lives where a piece has always kept its music
     — song.measures, and each track's beats, links and words — and the
     others wait in track.parts[k]. So the grid, the editing, the engraver
     and the playing of one pass know nothing about sections at all.
     stashSection() writes the one on screen back into its part before
     anything reads across sections; loadSection() brings one forward.

     How the sections follow one another when Play is pressed (View →
     While it plays) belongs to the piece too, and is saved with it:
       loop        the section on screen repeats until another is chosen
       continuous  each section in turn, from the one on screen
       arranged    a set order — 1 ×3, 2 ×1, 1 ×3 — from the top
     ================================================================== */

  const MAX_SECTIONS = 4;
  const PLAY_MODES = ['loop', 'continuous', 'arranged'];
  const ORDER_STEPS_MAX = 24;   // steps in an arrangement
  const STEP_TIMES_MAX = 16;    // times one step may play before the next

  /* Looped, because that is how the app has always played: a second
     section added while the first is being built must not start the
     screen jumping between them the next time Play is pressed. */
  function defaultPlay() { return { mode: 'loop', order: [], end: 'repeat' }; }

  function sectionCount() { return song.sectionBars.length; }

  // with one section there is nothing to follow on to
  function playMode() { return sectionCount() > 1 ? song.play.mode : 'loop'; }

  function emptyPart() { return { beats: [], links: {} }; }

  function copyPart(part) {
    const out = {
      beats: (part.beats || []).map(b => ({ slots: b.slots, cells: b.cells.slice() })),
      links: Object.assign({}, part.links)
    };
    if (part.words && part.words.some(Boolean)) out.words = part.words.slice();
    return out;
  }

  /* A track added since the piece was opened has no parts yet; it gets an
     empty one for every section, filled out by conformTrack when shown. */
  function ensureParts(track) {
    if (!Array.isArray(track.parts)) track.parts = [];
    const n = sectionCount();
    while (track.parts.length < n) track.parts.push(emptyPart());
    if (track.parts.length > n) track.parts.length = n;
  }

  function stashSection() {
    const k = song.section;
    song.sectionBars[k] = song.measures;
    song.tracks.forEach(t => {
      ensureParts(t);
      const part = { beats: t.beats, links: t.links || {} };
      if (t.words) part.words = t.words;
      t.parts[k] = part;
    });
  }

  /* Bring section k on screen. stashSection() first, unless the one on
     screen is being thrown away. */
  function loadSection(k) {
    song.section = k;
    song.measures = song.sectionBars[k];
    song.tracks.forEach(t => {
      ensureParts(t);
      const part = t.parts[k] || emptyPart();
      t.beats = part.beats;
      t.links = part.links || {};
      if (part.words && part.words.length) t.words = part.words; else delete t.words;
    });
  }

  /* Run `fn` as though section k were on screen, and put the one that is
     back afterwards — how playback reads a section it is about to play. */
  function withSection(k, fn) {
    if (k === song.section) { conformAllTracks(); return fn(); }
    const was = song.section;
    stashSection();
    loadSection(k);
    try {
      conformAllTracks();
      return fn();
    } finally {
      stashSection();
      loadSection(was);
    }
  }

  function sectionHasNotes(k) {
    stashSection();
    return song.tracks.some(t => t.parts[k] && t.parts[k].beats.some(b => b.cells.some(Boolean)));
  }

  /* The order an arrangement plays, as [section, times] steps. Steps for a
     section that is gone are dropped, and an empty order is every section
     once, in turn — so Arranged always has something to play. */
  function arrangement() {
    const n = sectionCount();
    const order = song.play.order.filter(st => st[0] < n);
    return order.length ? order : song.sectionBars.map((_, k) => [k, 1]);
  }

  /* Two steps side by side for the same section are one step played more
     times — which is what lets the order be built by tapping. */
  function mergeSteps(order) {
    const out = [];
    order.forEach(([s, x]) => {
      const last = out[out.length - 1];
      if (last && last[0] === s) last[1] = Math.min(STEP_TIMES_MAX, last[1] + x);
      else out.push([s, x]);
    });
    return out;
  }

  /* From storage, a file or a link (normalizeSong): the bar counts and
     the way it plays. Null for a piece of one section, which is saved and
     keyed exactly as it was before there were sections. */
  function normalizeSectionInfo(raw, measures) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.bars) || raw.bars.length < 2) return null;
    const bars = raw.bars.slice(0, MAX_SECTIONS)
      .map(b => Math.max(1, Math.min(MAX_MEASURES, Math.round(Number(b) || 1))));
    bars[0] = measures;   // the first section's length is the piece's `measures`, as ever
    const n = bars.length;
    const order = (Array.isArray(raw.order) ? raw.order : []).slice(0, ORDER_STEPS_MAX)
      .filter(st => Array.isArray(st) && Number.isInteger(st[0]) && st[0] >= 0 && st[0] < n)
      .map(st => [st[0], Math.max(1, Math.min(STEP_TIMES_MAX, Math.round(Number(st[1]) || 1)))]);
    return {
      bars: bars,
      play: PLAY_MODES.indexOf(raw.play) !== -1 ? raw.play : 'loop',
      order: mergeSteps(order),
      end: raw.end === 'stop' ? 'stop' : 'repeat'
    };
  }


  /* ==================================================================
     THE LIBRARY
     ------------------------------------------------------------------
     Every ostinato the user has, kept in localStorage. The one on screen
     is written back after each change, so there is no Save button to
     forget: opening another song, or coming back tomorrow, finds the
     work where it was left.

     A record is the whole piece — meter, tempo, length, and every track
     with its beats and joins. Nothing is derived on load, so an old file
     opens as the piece it was rather than as whatever the app now
     defaults to.
     ================================================================== */

  const LIBRARY_KEY   = 'ostinato_builder_library_v1';
  const ACTIVE_ID_KEY = 'ostinato_builder_active_song_v1';

  /* The sandbox: one scratch ostinato for work that is not meant to
     become anything. It is kept from visit to visit like any other song,
     but it is not in the library — sortedSongIds() leaves it out, so no
     list, backup, lesson picker or Music Stand listing ever shows it. Save as…
     is the only way from here into the library. */
  const SANDBOX_ID = 'sandbox';
  const SANDBOX_TITLE = 'Sandbox';
  function isSandbox(id) { return id === SANDBOX_ID; }

  function newSongId() {
    return EVM.newId('song');
  }

  /* Anything read from storage, a file or a link goes through here first,
     so the rest of the app never has to wonder what it is holding. */
  function normalizeSong(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const denominator = src.timeSignatureDenominator === 8 ? 8 : 4;
    let numerator = Number(src.timeSignatureNumerator);
    const allowedTop = denominator === 8 ? [6, 9, 12] : [2, 3, 4, 5, 6];
    if (allowedTop.indexOf(numerator) === -1) numerator = denominator === 8 ? 6 : 4;

    const measures = Math.max(1, Math.min(MAX_MEASURES, Math.round(Number(src.measures) || 1)));
    const bpm = Math.max(BPM_MIN, Math.min(BPM_MAX, Math.round(Number(src.bpm) || 92)));
    const sections = normalizeSectionInfo(src.sections, measures);

    const tracks = (Array.isArray(src.tracks) ? src.tracks : []).slice(0, MAX_TRACKS).map(t => {
      const source = t && typeof t === 'object' ? t : {};
      const instrument = VI.INSTRUMENT_MAP[source.instrument] ? source.instrument : VI.INSTRUMENT_IDS[0];
      const out = Object.assign({ id: nextTrackId++, instrument: instrument, muted: !!source.muted },
                                normalizePart(source));
      const volume = trackVolume(source);
      if (volume !== 1) out.volume = Math.round(volume * 100) / 100;
      /* The line's music in sections 2, 3 and 4. Section 1 is the beats,
         links and words above, where a piece has always kept them. */
      if (sections) {
        const more = Array.isArray(source.sections) ? source.sections : [];
        out.sections = sections.bars.slice(1).map((_, i) => normalizePart(more[i]));
      }
      return out;
    });

    const out = {
      id: src.id || newSongId(),
      title: (typeof src.title === 'string' && src.title.trim()) ? src.title.trim() : 'Untitled ostinato',
      createdAt: Number(src.createdAt) || Date.now(),
      isCustom: src.isCustom !== undefined ? !!src.isCustom : !DEFAULT_SONGS[src.id],
      bpm: bpm,
      timeSignatureNumerator: numerator,
      timeSignatureDenominator: denominator,
      measures: measures,
      tracks: tracks
    };
    if (sections) out.sections = sections;
    // updatedAt, received, receivedAt, derivedFrom — see lib/evm-library.js
    EVM.carry(src, out);
    // the Layout Settings it was saved with (A PIECE'S OWN LAYOUT)
    if (src.layout && typeof src.layout === 'object') out.layout = JSON.parse(JSON.stringify(src.layout));
    // how the sender had it spoken — syllables and words (A PIECE'S OWN LAYOUT)
    const show = speechShowFrom(src.show);
    if (show) out.show = show;
    return out;
  }

  /* One line's music in one section: its beats, its joins, and its words
     — the words absent unless it has some, so a piece without them keys
     and saves as it always did. */
  function normalizePart(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const beats = (Array.isArray(source.beats) ? source.beats : []).map(b => {
      const slots = Math.max(1, Math.min(12, Math.round(Number(b && b.slots) || 2)));
      const cells = Array.isArray(b && b.cells) ? b.cells : [];
      return makeBeat(slots, cells);
    });
    const links = {};
    if (source.links && typeof source.links === 'object') {
      Object.keys(source.links).forEach(k => { if (source.links[k]) links[k] = true; });
    }
    const out = { beats: beats, links: links };
    const words = normalizeWords(source.words);
    if (words.length) out.words = words;
    return out;
  }

  /* The part of a link that says how the piece is spoken: whether the
     counting syllables were showing and in which system, and whether the
     lines' own words were. It travels in every link, locked or not — a
     teacher who set a class up in Takadimi sends Takadimi — but unlike
     the build rules it locks nothing. */
  function speechShowFrom(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const out = {};
    if (raw.syllables !== undefined) out.syllables = !!raw.syllables;
    if (typeof raw.syllableSystem === 'string' && raw.syllableSystem) out.syllableSystem = raw.syllableSystem;
    if (raw.words !== undefined) out.words = !!raw.words;
    return Object.keys(out).length ? out : null;
  }

  /* ------------------------------------------------------------------
     WHAT AN OSTINATO IS, FOR MATCHING (lib/evm-library.js)

     songKey() is the ostinato's content with its name, id and dates left
     out: two records with the same key are the same piece. It is how a
     link made before ids travelled finds the copy already here instead
     of filing another, and how a save tells whether anything changed.
     Null means blank — a blank ostinato is never filed from a link or
     file.
     ------------------------------------------------------------------ */
  function songKey(rec) {
    if (!rec || typeof rec !== 'object') return null;
    const n = normalizeSong(Object.assign({}, rec, { id: rec.id || 'x' }));
    return isBlankSong(n) ? null : rawSongKey(n);
  }

  /* The same, blank or not — what a save compares. The music only: a
     piece's Layout Settings ride along (A PIECE'S OWN LAYOUT) but are not
     what makes two records the same piece, so a link still finds its copy. */
  function rawSongKey(rec) {
    const n = normalizeSong(Object.assign({}, rec, { id: (rec && rec.id) || 'x' }));
    ['id', 'title', 'createdAt', 'updatedAt', 'isCustom',
     'received', 'receivedAt', 'derivedFrom', 'book', 'layout', 'show'].forEach(k => { delete n[k]; });

    /* Opening a piece conforms it (conformTrack): beats are padded out to
       the length of the piece with empty beats of the plain division, and
       a division the app cannot draw falls back to the plain one. The
       next save writes that back, so neither is content — otherwise a
       piece merely opened would look changed, and newer. */
    const compound = n.timeSignatureDenominator === 8;
    const plain = compound ? 3 : 2;
    const allowed = compound ? [3, 6, 2, 4] : [2, 4, 3, 6];
    const perBar = compound ? n.timeSignatureNumerator / 3 : n.timeSignatureNumerator;
    const keyBeats = (list, bars) => {
      const want = bars * perBar;
      const beats = list.map((b, i) => (i < want && allowed.indexOf(b.slots) === -1)
        ? { slots: plain, cells: Array.from({ length: plain }, (_, k) => cellFrom(b.cells[k])) }
        : { slots: b.slots, cells: b.cells.slice() });
      while (beats.length) {
        const last = beats[beats.length - 1];
        if (last.slots !== plain || last.cells.some(Boolean)) break;
        beats.pop();
      }
      return beats;
    };
    n.tracks = n.tracks.map(t => {
      // a track's id is a counter for this page load, not part of the piece
      const key = { instrument: t.instrument, muted: t.muted, beats: keyBeats(t.beats, n.measures), links: t.links };
      // what a line says, and how loud, are the piece — but only once there are any
      if (t.words) key.words = t.words;
      if (t.volume !== undefined) key.volume = t.volume;
      // the same, for each section after the first (SECTIONS)
      if (t.sections) {
        key.sections = t.sections.map((p, i) => {
          const part = { beats: keyBeats(p.beats, n.sections.bars[i + 1]), links: p.links };
          if (p.words) part.words = p.words;
          return part;
        });
      }
      return key;
    });
    return EVM.stableStringify(n);
  }

  // Blank: not a single cell turned on, in any beat of any track, in any section.
  function isBlankSong(n) {
    const sounds = part => (part.beats || []).some(b => (b.cells || []).some(Boolean));
    return !(n.tracks || []).some(t => sounds(t) || (t.sections || []).some(sounds));
  }

  /* Ids an import must never take. The sandbox is scratch work; a lesson
     exercise lives under an id made from the lesson, and is the student's
     own work inside it — a link landing there would either overwrite it
     or file it as read-only, and a student could no longer save it. */
  function isReservedId(id) {
    return isSandbox(id) || String(id).indexOf('lesson_') === 0;
  }

  const fileOpts = received => ({
    key: songKey,
    reserved: isReservedId,
    newId: () => EVM.newId('song'),
    received: received
  });

  function defaultLibrary() {
    const lib = {};
    Object.keys(DEFAULT_SONGS).forEach(id => {
      lib[id] = normalizeSong(Object.assign(songFromDefault(id), { isCustom: false }));
    });
    return lib;
  }

  /* ------------------------------------------------------------------
     WHEN THE BROWSER CANNOT KEEP IT (2026-12-27, bug 15)

     Whatever is opened goes through the library on its way to the screen,
     so a browser with no room left could not open a lesson at all: its
     music was dropped, and the student's own last ostinato appeared under
     the lesson's name. Now what could not be stored is held here instead,
     and getStoredLibrary() reads it as though it had been.

     Only what a link brings (a lesson's exercises, a shared ostinato) and
     the sandbox are held on a FULL browser. Work of the person's own that
     could not be saved must not turn up in the Library as if it had been:
     it is stored or it is not (keepInLibrary), and the app says which
     (NOT SAVED). A browser that stores nothing at all (BLOCKED) has
     everything held: there is nowhere else for it to be, and without that
     a student there could not even open their own backup file. It is said
     when the app opens, and again with everything they ask it to keep
     (sayHeld).

     The held work is written to this tab's sessionStorage too, which has
     room of its own, so a reload keeps it. Closing the tab loses it, and
     the app says so (notKeptWords) — and, once the person has changed any
     of it (`mine`), the browser asks before the tab closes. The first save
     that fits writes it all to the library, and lets it go.
     ------------------------------------------------------------------ */
  const HELD_KEY = 'ostinato_builder_held_v1';

  const STORAGE_BLOCKED = (() => {
    try {
      localStorage.setItem('ostinato_builder_probe', '1');
      localStorage.removeItem('ostinato_builder_probe');
      return false;
    } catch (e) {
      // refused with nothing in it is a browser that stores nothing; with something in it, a full one
      try { return localStorage.length === 0; } catch (e2) { return true; }
    }
  })();

  let held = null;          // { lib: { id: record, or null once deleted }, sources: { id: record }, mine: { id: true, once the person changed it } }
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

  // → the library as it can still be stored: the same, with what is held as it was (or not there)
  function holdWork(lib) {
    const h = heldWork();
    let there = {};
    try { there = JSON.parse(localStorage.getItem(LIBRARY_KEY) || '{}') || {}; } catch (e) {}
    Object.keys(lib).forEach(id => {
      const rec = lib[id];
      if (!rec || !(STORAGE_BLOCKED || isReservedId(id) || rec.received)) return;
      const text = JSON.stringify(rec);
      if (text !== JSON.stringify(there[id])) h.lib[id] = JSON.parse(text);
    });
    Object.keys(h.lib).forEach(id => { if (!lib[id]) { delete h.lib[id]; delete h.mine[id]; } });
    // with nothing stored the starters come back at every read, so a deleted one has to be remembered
    if (STORAGE_BLOCKED) Object.keys(DEFAULT_SONGS).forEach(id => { if (!lib[id]) h.lib[id] = null; });
    keepHeldWork();
    return withoutHeld(lib, there);
  }

  // the same library, with what is held as it is stored (or not there)
  function withoutHeld(lib, there) {
    const rest = Object.assign({}, lib);
    Object.keys(heldWork().lib).forEach(id => { if (there[id]) rest[id] = there[id]; else delete rest[id]; });
    return rest;
  }

  // `lib` is stored, and what was held with it
  function letGoOfHeld(lib) {
    if (!Object.keys(heldWork().lib).length) return;
    if (heldWork().lib[song.id]) noteBase(lib[song.id]);      // (this tab's doing, not ANOTHER TAB's)
    heldWork().lib = {};
    heldWork().mine = {};
    keepHeldWork();
    closeNotice(SANDBOX_ID);
    saidSandboxNotKept = false;
  }

  // something the person has written is nowhere but in this tab
  function workOnlyHere() {
    const h = heldWork();
    return Object.keys(h.mine).some(id => h.lib[id]);
  }

  function notKeptWords() {
    return STORAGE_BLOCKED
      ? 'This browser does not let the app save, so your work will be gone when you close this page.'
      : 'This browser is full, so your work will be gone when you close this page.';
  }

  /* While a teacher previews a lesson, the library is the lesson's copies,
     in memory: nothing reads or writes the real one (PREVIEW AS A STUDENT). */
  let previewLib = null;

  function getStoredLibrary() {
    if (previewLib) return JSON.parse(JSON.stringify(previewLib));
    return readLibrary();
  }

  function readLibrary() {
    let lib = null;
    try {
      const raw = localStorage.getItem(LIBRARY_KEY);
      if (raw) lib = JSON.parse(raw);
    } catch (e) {
      if (!STORAGE_BLOCKED) console.error('Could not read the library:', e);
    }
    if (!lib || typeof lib !== 'object' || !Object.keys(lib).length) {
      lib = defaultLibrary();
      writeLibrary(lib);       // (the starters: if they do not fit, they are made again next time)
    }
    const kept = heldWork().lib;
    Object.keys(kept).forEach(id => { if (kept[id]) lib[id] = JSON.parse(JSON.stringify(kept[id])); else delete lib[id]; });
    return lib;
  }

  function writeLibrary(lib) {
    try {
      localStorage.setItem(LIBRARY_KEY, JSON.stringify(lib));
      return true;
    } catch (e) {
      if (!STORAGE_BLOCKED) console.error('Could not save the library:', e);
      return false;
    }
  }

  /* → true when what was being saved is stored; what could not be is held
     for this tab (above). `quiet`: the caller says so itself. */
  function saveStoredLibrary(lib, quiet) {
    if (previewLib) { previewLib = JSON.parse(JSON.stringify(lib)); return true; }
    return storeLibrary(lib, quiet);
  }

  function storeLibrary(lib, quiet) {
    let kept = writeLibrary(lib);
    if (kept) {
      letGoOfHeld(lib);
    } else {
      const before = JSON.stringify(heldWork().lib);
      const rest = holdWork(lib);
      /* The person's own work must not go unsaved because a lesson held
         beside it does not fit: it is stored without the lesson. */
      const restKept = !STORAGE_BLOCKED && writeLibrary(rest);
      kept = restKept && JSON.stringify(heldWork().lib) === before;
      /* In a lesson the strip above the score says so for as long as it is
         true (updateNotKept), so one message is enough. A browser that
         stores nothing is told of once, too. */
      if (!kept && !quiet && STORAGE_BLOCKED) sayHeld(false);
      else if (!kept && !quiet && !(saidNotKept && lessonMeta)) {
        saidNotKept = true;
        toast('There was no room to save — the browser storage is full');
      }
    }
    updateNotKept();
    return kept;
  }

  /* A browser that stores nothing: said once, in a message that stays, and
     again when somebody asks for something to be kept. In a lesson the
     strip above the score goes on saying it (updateNotKept). */
  function sayHeld(asked, lesson) {
    if (saidNotKept && !asked) return;
    saidNotKept = true;
    if (lesson || lessonMeta) toast(notKeptWords(), 7000);
    else notice(notKeptWords(), 'held');
  }

  // work of the person's own that is nowhere but in this tab: closing it asks
  function heldIsMine(id) {
    heldWork().mine[id] = true;
    keepHeldWork();
  }

  /* The person's own work: stored, or left as it was — not held, which
     would put it in the Library as if it had been saved. What is held beside
     it (a lesson, the sandbox) may be all that does not fit, so it is tried
     without that as well.
     → true when it is stored, false when there was no room; 'held' in a
     browser that stores nothing, which the caller has to say (sayHeld). */
  function keepInLibrary(lib) {
    if (previewLib) return false;           // (nothing of a preview's is the person's own)
    let kept = writeLibrary(lib);
    if (kept) letGoOfHeld(lib);
    else if (STORAGE_BLOCKED) {
      holdWork(lib);
      kept = 'held';
    } else if (Object.keys(heldWork().lib).length) {
      let there = {};
      try { there = JSON.parse(localStorage.getItem(LIBRARY_KEY) || '{}') || {}; } catch (e) {}
      kept = writeLibrary(withoutHeld(lib, there));
    }
    updateNotKept();
    return kept;
  }

  /* ---- NOT SAVED (2026-12-27, bug 6) ------------------------------
     Nothing says "saved", "created" or "added" unless it was stored. What
     there was no room for is said in a message that stays until it is closed
     or no longer true (notice), and the person is still where they were,
     with their work on the screen. */
  const quoted = name => '\u201c' + name + '\u201d';
  // `verb`: save, make. `then`: what that means for the person
  function noRoomTo(verb, name, then) {
    return 'There was no room to ' + verb + ' ' + name + ' \u2014 the browser storage is full. '
      + then + ' To make room, delete something from your library.';
  }
  // where somebody is, when what they asked for could not be stored
  function stillHereWords() {
    return 'You are still in ' + (isSandbox(song.id) ? 'your sandbox' : quoted(song.title || 'Untitled ostinato'))
      + ', with everything on your screen as it was.';
  }

  // a lesson's work held rather than stored: said in its strip, for as long as it is so
  function updateNotKept() {
    const el = document.getElementById('task-strip-warn');
    if (!el) return;
    el.hidden = !(lessonMeta && !previewing && lessonMeta.songIds.some(id => heldWork().lib[id]));
    if (!el.hidden) el.textContent = notKeptWords();
  }

  /* The user's own work first, newest at the top; the starters keep the
     order they are written in. */
  function sortedSongIds(lib) {
    const mine = [], starters = [];
    Object.keys(lib).forEach(id => {
      if (isSandbox(id)) return;              // scratch work, never a library song
      (DEFAULT_SONGS[id] && !lib[id].isCustom ? starters : mine).push(id);
    });
    // a shared ostinato is new here when it arrived, not when it was written
    const when = id => lib[id].receivedAt || lib[id].createdAt || 0;
    mine.sort((a, b) => when(b) - when(a));
    const order = Object.keys(DEFAULT_SONGS);
    starters.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    return { mine: mine, starters: starters, all: mine.concat(starters) };
  }

  /* What gets written down: a deep copy, so later edits on screen cannot
     reach back into a record already saved. The whole piece, whichever
     section is on screen: section 1 where a piece has always kept its
     music, the rest beside it (SECTIONS). */
  function snapshot() {
    stashSection();
    const many = sectionCount() > 1;
    const out = {
      id: song.id,
      title: song.title || 'Untitled ostinato',
      bpm: song.bpm,
      timeSignatureNumerator: song.timeSignatureNumerator,
      timeSignatureDenominator: song.timeSignatureDenominator,
      measures: song.sectionBars[0],
      tracks: song.tracks.map(t => {
        const out = Object.assign({ instrument: t.instrument, muted: !!t.muted }, copyPart(t.parts[0]));
        if (trackVolume(t) !== 1) out.volume = trackVolume(t);
        if (many) out.sections = t.parts.slice(1).map(copyPart);
        return out;
      })
    };
    if (many) {
      out.sections = {
        bars: song.sectionBars.slice(),
        play: song.play.mode,
        order: song.play.order.map(st => st.slice()),
        end: song.play.end
      };
    }
    return out;
  }

  /* A normalized record on to the screen, at its first section. */
  function adoptSong(record) {
    song.id = record.id;
    song.title = record.title;
    song.bpm = record.bpm;
    song.timeSignatureNumerator = record.timeSignatureNumerator;
    song.timeSignatureDenominator = record.timeSignatureDenominator;
    song.measures = record.measures;
    song.tracks = record.tracks;
    const sec = record.sections;
    song.section = 0;
    song.sectionBars = sec ? sec.bars.slice() : [record.measures];
    song.play = sec ? { mode: sec.play, order: sec.order.map(st => st.slice()), end: sec.end } : defaultPlay();
    song.tracks.forEach(t => {
      const first = { beats: t.beats, links: t.links };
      if (t.words) first.words = t.words;
      t.parts = [first].concat(t.sections || []);
      delete t.sections;
    });
    queuedSection = -1;
    rebarred = null;          // another piece: its bars are its own (changeMeter)
  }

  /* ------------------------------------------------------------------
     AUTO-SAVE

     A library ostinato is sometimes a thing you are building and
     sometimes a thing you are taking apart in front of a class. The
     toggle beside the song chip says which: on, every edit is written
     to the library as it always was; off, nothing on screen reaches
     storage until you say so, and the library keeps the version you
     opened.

     Off when a library ostinato is opened, on for one just made or just
     saved, and absent where the question does not arise: the sandbox
     keeps itself, a lesson always keeps a student's work, and the Music Stand
     is not editing a library.
     ------------------------------------------------------------------ */
  let autoSave = true;
  let savedFingerprint = null;
  /* The ostinato on screen arrived from someone else (a link, a file
     from the Librarian): it is never saved into, and the toggle offers
     Save my copy instead of auto-save. */
  let openedReceived = false;
  // …and, if it came from a book taken off the Teacher Library shelf, which one
  let openedBook = '';

  /* Key order is not promised anywhere, so a plain stringify would call
     two identical ostinatos different. */
  function stableStringify(value) {
    if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']';
    if (value && typeof value === 'object') {
      return '{' + Object.keys(value).sort()
        .map(k => JSON.stringify(k) + ':' + stableStringify(value[k])).join(',') + '}';
    }
    return JSON.stringify(value === undefined ? null : value);
  }

  /* What a save compares: the music, as rawSongKey reads it — so a piece
     that was only drawn, played or looked through (which fills its beats
     out, conformTrack) has not changed. */
  function stateFingerprint() {
    if (!song.id) return null;
    // the build rules are part of the piece (A PIECE'S OWN LAYOUT)
    return rawSongKey(snapshot()) + '|' + stableStringify(layout);
  }
  /* Dots, EASY, numbers and syllables are kept with the piece as well, and
     are worth a save, but are not a change to it (pieceLayoutKey). */
  let savedShow = '';
  function showOnScreen() {
    return (lessonMeta || EMBEDDED) ? '' : stableStringify(layoutSnapshot().show);
  }
  function markSaved(print) {
    savedFingerprint = print || stateFingerprint();
    savedShow = showOnScreen();
  }

  function autoSaveOffered() {
    return !EMBEDDED && !lessonMeta && !!song.id && !isSandbox(song.id);
  }
  function autoSaveWanted() { return !autoSaveOffered() || (autoSave && !openedReceived); }
  /* The last save of it did not fit (NOT SAVED): the button says Not saving
     and leaving asks, for as long as that is so. Every change tries again. */
  let saveFailed = false;
  function autoSaveOn() { return autoSaveWanted() && !(saveFailed && autoSaveOffered()); }

  /* AUTO-SAVE THROUGH A RELOAD (2026-12-27, bug 3 — Song Writer's way). An
     ostinato of the person's own opens with auto-save off, and a reload
     opened the one on screen again like any other: what was changed after
     it was not saved. So this tab alone (sessionStorage) remembers the one
     it was saving, and a RELOAD of it — or the browser waking a tab it had
     put to sleep — goes on saving. A copy of the tab, a second tab, another
     ostinato and one opened from the Library do not. `leaving` is written
     as the page goes: a tab copied while it is open copies the note without
     it. */
  const TAB_SAVES_KEY = 'ostinato_builder_tab_autosave_v1';
  function noteTabSaves(leaving) {
    if (EMBEDDED || previewing) return;       // (after a reload, a preview is over: BEFORE THE PREVIEW)
    try {
      if (autoSaveOffered() && autoSaveOn()) {
        sessionStorage.setItem(TAB_SAVES_KEY, JSON.stringify({ id: song.id, leaving: !!leaving }));
      } else sessionStorage.removeItem(TAB_SAVES_KEY);
    } catch (e) { /* storage blocked: auto-save is off after a reload, as before */ }
  }
  const tabReloaded = (() => {
    const nav = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    return !!document.wasDiscarded || !!(nav && nav.type === 'reload');
  })();
  // the ostinato this tab was saving when it was reloaded, or null (read before the note is written again)
  const wasSaving = (() => {
    let was = null;
    try { was = EMBEDDED ? null : JSON.parse(sessionStorage.getItem(TAB_SAVES_KEY) || 'null'); } catch (e) {}
    return was && tabReloaded && (was.leaving || document.wasDiscarded) ? was.id : null;
  })();

  function hasUnsavedChanges() {
    if (autoSaveOn() || savedFingerprint === null) return false;
    return stateFingerprint() !== savedFingerprint;
  }

  /* LEAVING WITH CHANGES THAT ARE NOT SAVED (2026-12-27, bug 1): before the
     ostinato on screen makes way for something else, ask, as Reopen does —
     Song Writer's question. Closing or reloading the page asks too, in the
     browser's own words (beforeunload, below). `wholePage`: the page itself
     is going, so in a preview it is the ostinato waiting behind it that
     would be lost. */
  function okToLeave(where, wholePage) {
    const behind = wholePage && previewing;
    if (behind ? !previewBack.unsaved : !hasUnsavedChanges()) return true;
    const title = (behind ? previewBack.song.title : song.title) || 'this ostinato';
    const shared = behind ? previewBack.screen.openedReceived : openedReceived;
    const full = behind ? previewBack.screen.saveFailed : saveFailed;
    return askOverMusic('Leave ' + quoted(title) + ' without saving your changes?\n\n'
      + (full ? 'This browser has no room left' : 'Auto-save is off' + (shared ? ' (it is a shared ostinato)' : ''))
      + ', so the changes you have made since opening it are not saved. '
      + 'OK ' + where + ' and leaves them behind. Cancel stays here'
      + (full ? '.' : ' \u2014 then Save as\u2026 (or turn auto-save on) to keep them.'));
  }

  /* ------------------------------------------------------------------
     ANOTHER TAB (2026-12-27, bug 2 — Song Writer's way)

     The same ostinato can be open in two tabs. Every save writes the one on
     screen, and a tab also saves on its way out, so a tab left behind used
     to write its older copy over the newer one when it was closed or
     switched away from, without a word: the other tab's work gone, a
     deleted ostinato back again.

     Now a tab with nothing new on it never writes. And it remembers the
     stored copy of the ostinato on screen as it last read or wrote it (the
     BASE), and looks before it writes. If the stored copy has changed since
     (another tab saved, renamed or deleted it):
     • with nothing new on screen here, the tab catches up: it shows the
       newer copy (or, if it was deleted there, the sandbox), and says so;
     • with changes here too, both are kept: this tab's work is saved as a
       copy, “Title (copy)”, and the ostinato keeps the other tab's version;
     • deleted there but changed here: written again — there is nothing
       newer to keep.
     A tab hears of the other's saves at once (the `storage` event) and
     catches up then, or when it is next looked at (a hidden tab waits). A
     tab with changes of its own not yet saved (auto-save off, a word being
     typed) is never caught up: its changes stay on the page, and it says
     why once. The same goes for the sandbox and a lesson's exercises. Never
     in the Music Stand or a Preview (nothing there is stored).
     Only the music, its settings and its name count: its dates or header
     moving alone is not a change.

     A backup that is restored (bug 8) and a book from the Teacher Library
     change what is stored in the same way, and take the same path.

     AT THE SAME MOMENT. The browser needs a few thousandths of a second to
     show one tab what another has stored. Two tabs that save within that
     time do not see each other, and the second one's library, which is all
     of it in one block, goes over the first one's. The first can tell. A
     change is stored AUTOSAVE_MS after it is made, so a library from another
     tab that comes sooner than that after this tab's own holds nothing this
     tab has just stored:
     • the other tab's version of this ostinato is there now: this tab's
       work was written over by someone who had not seen it (`overwritten`),
       so it counts as new, and both are kept;
     • what was there before this tab saved is back: the other tab saved
       another ostinato, from a library without this one's change. Nothing is
       in doubt, so it is put back beside the other tab's, without a copy or
       a word (`justSaved`, putBack).
     ------------------------------------------------------------------ */
  let baseRaw;              // the stored record as this tab last read or wrote it (JSON; null: none stored; undefined: not known yet)
  let toldRaw;              // the stored copy this tab has said it is keeping its own changes over (said once)
  let toldBy = 'tab';       // …and what had changed it
  const CHANGED_BY = {
    tab:    { changed: 'was changed in another tab', gone: 'was deleted in another tab', too: 'was changed in another tab too', theirs: 'the other tab\u2019s' },
    backup: { changed: 'was newer in that file', gone: 'was deleted', too: 'was newer in that file', theirs: 'the newer version' },
    shelf:  { changed: 'was updated by your teacher', gone: 'has left your library', too: 'was updated by your teacher', theirs: 'your teacher\u2019s' }
  };
  let savedHereAt = 0;      // when this tab last stored the ostinato on screen
  let overwritten = false;  // …and another tab has stored its own over that without having seen it (the `storage` event)
  function noteBase(rec) { baseRaw = rec ? JSON.stringify(rec) : null; toldRaw = undefined; overwritten = false; }
  const storedKey = rec => rawSongKey(rec) + '|' + pieceLayoutKey(rec) + '|' + (rec.title || '');

  /* What this tab stored in the last moment: { id, raw, at, over: what was
     there before, as JSON, or null where there was nothing }. */
  let justSaved = [];
  function noteStored(rec, over) {
    const now = Date.now(), raw = JSON.stringify(rec), before = over ? JSON.stringify(over) : null;
    justSaved = justSaved.filter(s => now - s.at < AUTOSAVE_MS);
    const was = justSaved.find(s => s.id === rec.id);
    if (was) { was.over.push(was.raw, before); was.raw = raw; was.at = now; }
    else justSaved.push({ id: rec.id, raw: raw, at: now, over: [before] });
  }
  function putBack() {
    const now = Date.now(), lib = peekLibrary();
    if (!lib || STORAGE_BLOCKED) return;
    const lost = justSaved.filter(s => {
      const there = lib[s.id] ? JSON.stringify(lib[s.id]) : null;
      return now - s.at < AUTOSAVE_MS && !heldWork().lib[s.id] && there !== s.raw && s.over.indexOf(there) !== -1;
    });
    if (!lost.length) return;
    const whole = getStoredLibrary();
    lost.forEach(s => { whole[s.id] = JSON.parse(s.raw); });
    if (previewLib || keepInLibrary(whole)) return;
    // no room for it any more: it is a change like any other that is not stored
    lost.filter(s => s.id === song.id).forEach(s => {
      baseRaw = lib[s.id] ? JSON.stringify(lib[s.id]) : null;
      savedFingerprint = '';
      scheduleAutosave();
    });
  }

  /* The library as it is stored, for a look: nothing written, and what this
     tab holds left out. Null while there is none (another tab's reset,
     between its writes). In a browser that stores nothing, what this tab
     holds is the stored copy: a backup can still change it. */
  function peekLibrary() {
    if (STORAGE_BLOCKED) return readLibrary();
    let lib = null;
    try { lib = JSON.parse(localStorage.getItem(LIBRARY_KEY) || 'null'); } catch (e) { return null; }
    return lib && typeof lib === 'object' && Object.keys(lib).length ? lib : null;
  }
  // the stored copy of one ostinato; `lib` is getStoredLibrary()'s, which has the held one instead
  function storedCopy(lib, id) {
    return (heldWork().lib[id] && !STORAGE_BLOCKED ? (peekLibrary() || {})[id] : lib[id]) || null;
  }
  function changedElsewhere(rec) {
    if (baseRaw === undefined || EMBEDDED || previewing) return false;
    const raw = rec ? JSON.stringify(rec) : null;
    if (raw === baseRaw) return false;
    if (raw === null || baseRaw === null) return true;
    if (storedKey(rec) !== storedKey(JSON.parse(baseRaw))) return true;
    baseRaw = raw;            // only its dates or its header moved: the same piece
    return false;
  }
  const typingAWord = () => !!wordEdit && cleanWord(wordEdit.draft || '') !== wordEdit.shown;
  // what is on screen is not what this tab last read or stored
  const hasNewMusic = () => overwritten || stateFingerprint() !== savedFingerprint || waitingForRoom();
  // held here until it can be stored: tried again at every save
  const waitingForRoom = () => !STORAGE_BLOCKED && !!heldWork().mine[song.id];
  const nameOnScreen = () => isSandbox(song.id) ? 'Your sandbox' : quoted(song.title || 'This ostinato');

  function refreshOpenList() {
    if (librarySheet && librarySheet.classList.contains('open')) renderLibraryList();
  }

  /* The ostinato on screen was changed somewhere else: show that version
     (see above). `by`: 'tab', 'backup' or 'shelf'. → true when it said so. */
  function catchUp(by) {
    if (!song.id || EMBEDDED || previewing || baseRaw === undefined) return false;
    if (document.hidden) return false;        // a hidden tab catches up when it is next looked at
    const lib = peekLibrary();
    if (!lib) return false;
    const rec = lib[song.id] || null;
    if (!changedElsewhere(rec)) return false;
    const how = CHANGED_BY[by] || CHANGED_BY.tab;
    const name = nameOnScreen();
    if (hasNewMusic() || typingAWord()) {
      const raw = rec ? JSON.stringify(rec) : null;
      const told = toldRaw === raw;
      toldRaw = raw;
      if (!told) toldBy = CHANGED_BY[by] ? by : 'tab';
      // saving itself: the save keeps both, and says so
      if (hasNewMusic() && autoSaveOn()) return saveCurrentSong() === 'copied';
      if (told) return false;
      toast(name + ' ' + (rec ? how.changed : how.gone) + '. This tab has changes of its own, so they stay here \u2014 '
        + (openedReceived ? 'Save my copy keeps them.'
          : rec ? 'saving them makes a copy, so nothing is lost.' : 'saving them keeps the ostinato.'), 9000);
      return true;
    }
    if (!rec) {
      /* A lesson has nowhere else to go: the exercise stays on the page, and
         is kept again once something is written in it. */
      if (lessonMeta) return false;
      const sandbox = isSandbox(song.id);
      song.id = null;            // so the autosave cannot put it back
      openSong(ensureSandbox());
      refreshOpenList();
      toast(sandbox ? 'Your sandbox was cleared in another tab.'
        : name + ' ' + how.gone + ', so this tab has gone to your sandbox.', 7000);
      return true;
    }
    if (rawSongKey(rec) === rawSongKey(snapshot())
        && (lessonMeta || !rec.layout || pieceLayoutKey(rec) === stableStringify(layout))) {
      // the same music: at most a new name
      noteBase(rec);
      const title = normalizeSong(rec).title;
      const renamed = !isSandbox(song.id) && title !== song.title;
      if (renamed) {
        song.title = title;
        updateSongChip();
        toast('Renamed ' + quoted(title) + (by === 'tab' || !by ? ' in another tab' : ''));
      }
      refreshOpenList();
      return renamed;
    }
    const section = song.section;
    openSong(song.id, { autoSave: autoSave });
    if (section < sectionCount()) showSection(section);
    refreshOpenList();
    toast(name + ' ' + how.changed + (by === 'backup' ? ', so you now see the newest version.' : ', so this tab now shows the newest version.'), 7000);
    return true;
  }

  /* Changed here and somewhere else: this tab's work becomes a copy, and
     the tab carries on in it (nothing is drawn again — a save can be in the
     middle of an edit). In a lesson the copy is one more of its exercises.
     → 'copied', or false when there was no room for it. */
  function keepBoth(lib) {
    const from = song.id;
    const sandbox = isSandbox(from);
    const was = song.title || 'Untitled ostinato';
    const title = sandbox ? SANDBOX_TITLE + ' (copy)' : was.slice(0, 53) + ' (copy)';
    const id = lessonMeta ? from + '_' + Date.now().toString(36) : newSongId();   // (lesson_…: out of a link's way, isReservedId)
    const now = Date.now();
    const record = Object.assign(snapshot(), { id: id, title: title, isCustom: true, createdAt: now, updatedAt: now });
    if (!lessonMeta) record.layout = layoutSnapshot();
    if (!lessonMeta && !sandbox) record.derivedFrom = from;
    const theirs = storedCopy(lib, from);
    if (theirs) lib[from] = theirs; else delete lib[from];
    lib[id] = record;
    if (lessonMeta) saveStoredLibrary(lib, true);
    else if (!keepInLibrary(lib)) return false;
    if (heldWork().lib[id]) heldIsMine(id);
    // what was held of it is in the copy now
    if (heldWork().lib[from] && !STORAGE_BLOCKED) { delete heldWork().lib[from]; delete heldWork().mine[from]; keepHeldWork(); }
    if (!lessonMeta && !sandbox) boxesPlaceNew(id, from, true);
    if (lessonMeta) lessonMeta.songIds.push(id);
    song.id = id;
    song.title = title;
    openedReceived = false;
    openedBook = '';
    autoSave = true;
    saveFailed = false;
    const how = CHANGED_BY[toldRaw === undefined ? 'tab' : toldBy];
    rememberActiveSong();
    if (lessonMeta) rememberOpenLesson(id);
    noteBase(storedCopy(getStoredLibrary(), id));
    if (!heldWork().lib[id]) noteStored(record, null);
    markSaved();
    updateSongChip();
    updateNotKept();
    refreshOpenList();
    toast(sandbox
      ? 'Your sandbox ' + how.too + '. So nothing is lost, your changes here are saved in your library as ' + quoted(title) + '.'
      : quoted(was) + ' ' + how.too + '. So nothing is lost, your changes here are saved as ' + quoted(title)
        + ', and ' + quoted(was) + ' keeps ' + how.theirs + '.', 10000);
    if (STORAGE_BLOCKED && !lessonMeta) sayHeld(true);
    return 'copied';
  }

  /* The person's own work did not fit. The button says so, the changes stay
     on the screen, leaving asks, and the next change tries again (bug 6).
     Said once, and again when they ask for it by the button. */
  function saveRefused(asked) {
    const again = saveFailed && !asked;
    saveFailed = true;
    updateAutoSaveToggle();
    if (again) return false;
    refreshOpenList();
    notice(noRoomTo('save', quoted(song.title || 'Untitled ostinato'),
      'Your changes are still on the screen, but they will be gone when you close this page.'), song.id);
    return false;
  }

  // …and there is nothing left of it: saved after all, or changed back
  function saveNoLongerRefused() {
    closeNotice(song.id);
    saidSandboxNotKept = false;
    if (!saveFailed) return;
    saveFailed = false;
    updateAutoSaveToggle();
    refreshOpenList();
  }

  // the sandbox could not be stored: said once, until it can be again (a lesson's strip says it all the time)
  let saidSandboxNotKept = false;

  /* → true once what is on screen is stored, 'copied' when it went into a
     copy (ANOTHER TAB), 'held' when only this tab has it, false when there
     was no room for it; undefined when there was nothing to do. */
  function saveCurrentSong(force) {
    if (!song.id) return;
    /* Auto-save off: the edit stays on screen and nowhere else. Every
       save comes through here — the debounce after an edit, the flush on
       the way out of the page — so this one gate covers the lot.
       `force === true`, not merely truthy: this function is handed
       straight to timers and listeners, whose argument would otherwise
       force a save the user has switched off. */
    if (force !== true && !autoSaveWanted()) return;
    const lib = getStoredLibrary();
    const existing = lib[song.id];
    /* A shared ostinato stays exactly as it was sent — that is what lets
       a student always go back to it. Their changes become theirs only
       through Save my copy (Save as…). */
    if (existing && existing.received) return;
    /* ANOTHER TAB: never an older copy over a newer one, and nothing at all
       from a tab with nothing new on it. */
    const theirs = storedCopy(lib, song.id);
    const print = stateFingerprint();
    const heldHere = waitingForRoom();
    const changed = !existing || print !== savedFingerprint;
    if (changedElsewhere(theirs)) {
      if (print === savedFingerprint && !heldHere && !overwritten) { setTimeout(catchUp, 0); return; }
      if (theirs) {
        const both = keepBoth(lib);
        if (both) return both;
        if (!isSandbox(song.id)) return saveRefused(force === true);
        // the sandbox: no room for the copy, so this tab holds it, and the other tab's stays stored
        heldWork().lib[song.id] = Object.assign(snapshot(), { isCustom: true, createdAt: Date.now(), updatedAt: Date.now(), layout: layoutSnapshot() });
        return onlyHeld();
      }
      toast(nameOnScreen() + ' was deleted in another tab, but this tab had changes to it, so it is kept.', 8000);
    } else if (force !== true && !changed && !heldHere && showOnScreen() === savedShow) {
      if (saveFailed) saveNoLongerRefused();
      return;
    }

    const record = snapshot();
    record.isCustom = existing ? existing.isCustom : !DEFAULT_SONGS[song.id];
    record.createdAt = existing ? existing.createdAt : Date.now();
    /* The Layout Settings it is saved with (A PIECE'S OWN LAYOUT). A
       lesson's rules are the lesson's, and the Music Stand has none of its
       own to give — so there the piece keeps the settings it already had. */
    if (!lessonMeta && !EMBEDDED) record.layout = layoutSnapshot();
    else if (existing && existing.layout) record.layout = JSON.parse(JSON.stringify(existing.layout));
    /* updatedAt moves only if something actually changed — the build rules
       count. A piece saved before pieces kept their settings gets them now
       without looking newer. */
    EVM.stamp(record, existing || null,
      existing && existing.layout ? r => rawSongKey(r) + '|' + pieceLayoutKey(r) : rawSongKey);
    lib[song.id] = record;
    if (!isReservedId(song.id)) {
      const kept = keepInLibrary(lib);
      if (kept === 'held') return onlyHeld(changed, force === true);
      // (the dots put away and no room for that: no work of theirs is at stake)
      if (!kept) return changed || force === true ? saveRefused(force === true) : false;
    } else {
      saveStoredLibrary(lib, true);
      if (heldWork().lib[song.id]) return onlyHeld(changed);
    }
    if (!previewing) { noteBase(record); noteStored(record, theirs); }
    savedHereAt = Date.now();
    markSaved(print);
    saveNoLongerRefused();
    return true;
  }

  /* The sandbox or an exercise (in a browser that stores nothing, anything
     at all), held for this tab because it could not be stored. `changed`:
     by the person — merely opened, it is no loss. */
  function onlyHeld(changed, asked) {
    if (changed !== false) heldWork().mine[song.id] = true;
    keepHeldWork();
    markSaved();
    updateNotKept();
    if (STORAGE_BLOCKED) {
      noteBase(heldWork().lib[song.id]);
      updateAutoSaveToggle();
      if (asked || (changed !== false && !lessonMeta)) sayHeld(asked);
      return 'held';
    }
    if (changed !== false && !lessonMeta && !saidSandboxNotKept) {
      saidSandboxNotKept = true;
      notice(noRoomTo('save', 'your sandbox', 'What is in it will be gone when you close this page.'), SANDBOX_ID);
    }
    return 'held';
  }

  /* Saving on a timer rather than at a dozen call sites: every edit ends
     in render(), so one debounce there covers all of them and cannot be
     forgotten when a new kind of edit is added. */
  const AUTOSAVE_MS = 400;
  let autosaveTimer = null;
  function scheduleAutosave() {
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(saveCurrentSong, AUTOSAVE_MS);
  }
  function flushAutosave() {
    clearTimeout(autosaveTimer);
    saveCurrentSong();
  }

  const autoSaveToggle = document.getElementById('autosave-toggle');
  const autoSaveLabel  = document.getElementById('autosave-label');
  const ICON_SAVING     = '<path d="M20 6 9 17l-5-5"/>';
  const ICON_NOT_SAVING = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
  // Save my copy, on a shared song: two sheets, one on the other
  const ICON_COPY = '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>';

  // what the button says: not while a browser that stores nothing only holds it for this tab
  function savingNow() { return autoSaveOn() && !heldWork().lib[song.id]; }

  function updateAutoSaveToggle() {
    noteTabSaves(false);
    if (!autoSaveToggle) return;
    const offered = autoSaveOffered();
    autoSaveToggle.hidden = !offered;
    if (!offered) return;
    const on = savingNow();
    autoSaveToggle.classList.toggle('is-off', !on);
    autoSaveToggle.classList.toggle('is-shared', openedReceived);
    autoSaveToggle.setAttribute('aria-pressed', String(on));
    autoSaveToggle.title = openedReceived
      ? 'A shared ostinato stays exactly as it was sent, so you can always go back to it. Press to save your own copy and keep your changes.'
      : on
      ? 'Auto-save is on: every change is saved to this ostinato. Press to stop saving.'
      : autoSaveWanted()
      ? (STORAGE_BLOCKED ? notKeptWords() : 'This browser has no room, so your changes are not being saved. Press to try again.')
      : 'Auto-save is off: your changes are not being saved. Press to save them and start saving again.';
    if (autoSaveLabel) autoSaveLabel.textContent = openedReceived ? 'Save my copy' : (on ? 'Auto-save' : 'Not saving');
    const svg = autoSaveToggle.querySelector('.autosave-icon');
    if (svg) svg.innerHTML = openedReceived ? ICON_COPY : (on ? ICON_SAVING : ICON_NOT_SAVING);
  }

  /* Turning it back on is the moment to ask about the work done while it
     was off: save it, or leave it on screen only and stay off. */
  function setAutoSave(on) {
    if (!autoSaveOffered()) return;
    if (on && openedReceived) { askForTitle('copy'); return; }
    if (on && (hasUnsavedChanges() || heldWork().lib[song.id])) {
      const title = song.title || 'this ostinato';
      const ok = !hasUnsavedChanges() || askOverMusic('Save the changes you have made to \u201c' + title + '\u201d?\n\n'
        + 'OK saves them and turns auto-save on.\n'
        + 'Cancel leaves auto-save off, and \u201c' + title + '\u201d stays as it was saved.');
      if (!ok) { autoSave = false; updateAutoSaveToggle(); return; }
      autoSave = true;
      // (a copy, no room, or only held here: the save has said so)
      if (saveCurrentSong(true) === true) toast('Saved — auto-save on');
    } else {
      autoSave = !!on;
      saveFailed = false;
      if (autoSave) markSaved();
    }
    updateAutoSaveToggle();
    renderLibraryList();
  }

  if (autoSaveToggle) {
    autoSaveToggle.addEventListener('click', () => setAutoSave(!savingNow()));
  }
  /* On the way out: a word still being typed is kept, as clicking away
     would keep it; what is saving itself is saved; and the browser is asked
     to check first when there are changes nobody is saving, or that only
     this tab has. Not when the app has just asked by itself (hashchange). */
  let leavingAnyway = false;
  window.addEventListener('beforeunload', e => {
    if (wordEdit && commitWordEdit()) {
      wordInput = null;             // (taking the box away is not a blur)
      render();
    }
    finishTempo();
    flushAutosave();
    if (EMBEDDED || leavingAnyway) return;
    // (in this order: a preview is itself never unsaved)
    if (workOnlyHere() || (previewing ? previewBack.unsaved : hasUnsavedChanges())) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
  window.addEventListener('pagehide', () => noteTabSaves(true));
  window.addEventListener('pageshow', e => { if (e.persisted) { noteTabSaves(false); catchUp(); } });
  // looked away from: saved. Looked at again: caught up with another tab (ANOTHER TAB)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushAutosave();
    else catchUp();
  });
  /* Another tab wrote the library (ANOTHER TAB). Not the removal half of its
     reset: the new library is written straight after it. Caught up with a
     moment later rather than at once, or something this tab wrote in answer
     (the sandbox, made afresh) could land on top of the next thing the other
     one writes. What it wrote over is seen to first (AT THE SAME MOMENT). */
  let catchUpTimer = null;
  if (!EMBEDDED) window.addEventListener('storage', e => {
    if (e.key !== null && (e.key !== LIBRARY_KEY || e.newValue === null)) return;
    putBack();
    if (song.id && baseRaw && Date.now() - savedHereAt < AUTOSAVE_MS) {
      const rec = (peekLibrary() || {})[song.id];
      if (rec && changedElsewhere(rec) && rawSongKey(rec) !== rawSongKey(JSON.parse(baseRaw))) overwritten = true;
    }
    clearTimeout(catchUpTimer);
    catchUpTimer = setTimeout(catchUp, 150);
  });

  function rememberActiveSong() {
    if (previewing) return;         // (the copies in a preview are nowhere to come back to)
    try { localStorage.setItem(ACTIVE_ID_KEY, song.id || ''); } catch (e) {}
  }

  /* `options.autoSave` is for an ostinato this very moment made or
     saved — New, Save as… — and for the one that was being saved, brought
     back by a reload or by another tab's change. Opening anything else from the library starts
     with auto-save off, which is the point of the whole thing. A shared
     ostinato (one that arrived in a link) never auto-saves at all. */
  function openSong(id, options) {
    if (isPlaying) stopPlayback();
    const lib = getStoredLibrary();
    const record = lib[id];
    if (!record) return false;
    adoptSong(normalizeSong(record));
    openedReceived = !!record.received;
    openedBook = openedReceived && record.book ? String(record.book) : '';
    autoSave = !!(options && options.autoSave) && !openedReceived;
    rememberActiveSong();
    if (lessonMeta) rememberOpenLesson(id);   // a reload comes back to this ostinato
    // before drawing, so the render and the saved baseline both use them
    usePieceLayout(record);
    noteBase(previewing ? null : storedCopy(lib, id));     // ANOTHER TAB: the stored copy, as this tab opened it
    afterSongChange();
    return true;
  }

  /* Everything the toolbar shows belongs to the song, so all of it is
     refreshed together whenever the song underneath changes. `asItWas`: it
     is back from a preview with whatever was unsaved in it, so what counts
     as saved stays what it was. */
  function afterSongChange(asItWas) {
    dismissWordEdit();
    seedHostMutes();
    conformAllTracks();
    updateMeterDisplay();
    updateMeasureDisplay();
    closeBpmEditor();
    tempoUnsaid();
    const readout = document.getElementById('bpm-value');
    if (readout) readout.textContent = String(song.bpm);
    updateSongChip();
    currentPage = 0;
    render();
    syncSettings();
    applyPolicyToShell();
    /* After conforming and drawing, so the baseline is the song as it
       actually sits on screen rather than as it came out of storage. */
    if (!asItWas) {
      saveFailed = false;
      markSaved();
      noticesLeftBehind();
    }
    updateAutoSaveToggle();
  }

  /* The chip says where the work is going: into the sandbox, or into a
     library ostinato (a lesson's exercise, inside a lesson). */
  function updateSongChip() {
    const sandbox = isSandbox(song.id);
    const title = sandbox ? SANDBOX_TITLE : (song.title || 'Untitled ostinato');
    const where = sandbox ? SANDBOX_TITLE : (lessonMeta ? 'Lesson' : (openedReceived ? (openedBook || 'Shared') : 'Library'));
    songChipLabel.textContent = title;
    if (songChip) {
      songChip.classList.toggle('is-sandbox', sandbox);
      songChip.title = sandbox
        ? 'Sandbox — scratch work, not saved to your library'
        : where + ': ' + title;
    }
    // the sandbox needs no second line: the word and the dashed edge say it
    if (songChipKicker) { songChipKicker.textContent = where; songChipKicker.hidden = sandbox; }
    const clearBtn = document.getElementById('sandbox-clear-btn');
    if (clearBtn) clearBtn.hidden = !sandbox;
    updateAutoSaveToggle();
    nowEditingTitle.textContent = sandbox ? SANDBOX_TITLE : title;
    const badge = document.getElementById('now-editing-badge');
    if (badge) badge.textContent = song.timeSignatureNumerator + '/' + song.timeSignatureDenominator;
    if (nowEditingNote) {
      nowEditingNote.textContent = sandbox
        ? 'Scratch work. It stays here between visits but is not in your library — use Save as… to keep it there.'
        : (openedReceived && !lessonMeta)
        ? 'Shared with you. It stays exactly as it was sent, so you can always come back to it — use Save as… to keep your own copy with your changes.'
        : '';
      nowEditingNote.hidden = !sandbox && !(openedReceived && !lessonMeta);
    }
  }

  /* A blank page, not an empty one: two tracks waiting for a rhythm are
     far easier to start from than a bare screen. */
  function blankTracks() {
    return [
      { instrument: 'bass',   beats: [], links: {} },
      { instrument: 'claves', beats: [], links: {} }
    ];
  }

  function freshSandbox() {
    return normalizeSong({
      id: SANDBOX_ID,
      title: SANDBOX_TITLE,
      bpm: 92,
      timeSignatureNumerator: 4,
      timeSignatureDenominator: 4,
      measures: 1,
      isCustom: true,
      createdAt: Date.now(),
      tracks: blankTracks()
    });
  }

  function ensureSandbox() {
    const lib = getStoredLibrary();
    if (!lib[SANDBOX_ID]) {
      lib[SANDBOX_ID] = freshSandbox();
      saveStoredLibrary(lib);
    }
    return SANDBOX_ID;
  }

  function clearSandbox() {
    const lib = getStoredLibrary();
    lib[SANDBOX_ID] = freshSandbox();
    delete heldWork().mine[SANDBOX_ID];     // nobody's work is in it now
    saveStoredLibrary(lib);
    if (song.id === SANDBOX_ID) {
      clearTimeout(autosaveTimer);          // the old one must not be written back
      adoptSong(normalizeSong(lib[SANDBOX_ID]));
      openedReceived = false;
      openedBook = '';
      usePieceLayout(lib[SANDBOX_ID]);
      noteBase(storedCopy(getStoredLibrary(), SANDBOX_ID));
      afterSongChange();
    }
  }

  /* The Clear pill beside the chip: the same clear the sandbox row in
     the library sheet offers, without opening the sheet. */
  const sandboxClearBtn = document.getElementById('sandbox-clear-btn');
  if (sandboxClearBtn) {
    sandboxClearBtn.addEventListener('click', () => {
      if (!isSandbox(song.id)) return;
      if (!askOverMusic('Clear the sandbox and start with a blank page? This cannot be undone.')) return;
      if (isPlaying) stopPlayback();
      clearSandbox();
      toast('Sandbox cleared');
    });
  }

  /* Stored first, and opened only then: with no room for it, nothing moves
     and the message says so (NOT SAVED). */
  function createSong(title) {
    flushAutosave();
    const record = normalizeSong({
      id: newSongId(),
      title: title,
      bpm: song.bpm,
      timeSignatureNumerator: song.timeSignatureNumerator,
      timeSignatureDenominator: song.timeSignatureDenominator,
      measures: 1,
      isCustom: true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tracks: blankTracks()
    });
    /* A new piece starts from your own settings, not from a shared piece's
       that happen to be on screen: those go first, and yours are written
       into it by the save below (A PIECE'S OWN LAYOUT). */
    const borrowed = pieceLayoutInMemory || !!pieceOwnShow;
    if (!borrowed) record.layout = layoutSnapshot();
    const lib = getStoredLibrary();
    lib[record.id] = JSON.parse(JSON.stringify(record));
    const kept = keepInLibrary(lib);
    if (!kept) {
      notice(noRoomTo('make', quoted(record.title), stillHereWords()), 'refused');
      return;
    }
    adoptSong(record);
    openedReceived = false;
    openedBook = '';
    autoSave = true;
    rememberActiveSong();
    usePieceLayout(record);
    noteBase(lib[record.id]);
    if (kept !== 'held') noteStored(lib[record.id], null);
    afterSongChange();
    if (borrowed) saveCurrentSong(true);
    if (kept === 'held') sayHeld(true);
  }

  // (stored first, like New: with no room, nothing moves)
  function saveCopy(title) {
    flushAutosave();   // the original — or the sandbox — keeps what is on screen
    const from = song.id;
    const copy = snapshot();
    copy.id = newSongId();
    copy.title = title;
    copy.isCustom = true;
    copy.createdAt = Date.now();
    copy.updatedAt = copy.createdAt;
    // The way back to what it was made from — a shared ostinato, most often.
    if (from && !isSandbox(from)) copy.derivedFrom = from;
    // the settings on screen travel with the copy — a shared piece's too, unlocked now it is theirs
    if (!lessonMeta && !EMBEDDED) copy.layout = layoutSnapshot();
    const lib = getStoredLibrary();
    lib[copy.id] = copy;
    const kept = keepInLibrary(lib);
    if (!kept) {
      notice(noRoomTo('save', quoted(title), stillHereWords()), 'refused');
      return;
    }
    if (kept === 'held') heldIsMine(copy.id);
    /* A new version in the box it was made from — or, unticked, a box of
       its own (SONG BOXES). */
    const keepRow = document.getElementById('keep-in-box-row');
    const keepTick = document.getElementById('keep-in-box');
    if (from && !isSandbox(from)) boxesPlaceNew(copy.id, from, !(keepRow && !keepRow.hidden && keepTick && !keepTick.checked));
    adoptSong(normalizeSong(copy));
    openedReceived = false;
    openedBook = '';
    autoSave = true;
    rememberActiveSong();
    usePieceLayout(copy);
    noteBase(copy);
    if (kept !== 'held') noteStored(copy, null);
    afterSongChange();
    if (kept === 'held') sayHeld(true);
    else toast('Saved as “' + title + '”');
  }

  /* The song to land on: what was open last time, else a shared link,
     else the starter. */
  function restoreLastSong() {
    const lib = getStoredLibrary();
    if (backFromReloadedPreview(lib)) return true;
    // the one this tab was saving when it was reloaded, and it goes on saving (AUTO-SAVE THROUGH A RELOAD)
    if (wasSaving && lib[wasSaving]) return openSong(wasSaving, { autoSave: true });
    let id = null;
    try { id = localStorage.getItem(ACTIVE_ID_KEY); } catch (e) {}
    if (id && lib[id]) return openSong(id);
    /* Nothing open: the sandbox, not a library ostinato that the first
       edit would quietly change. */
    return openSong(ensureSandbox());
  }


  /* ==================================================================
     SOUND
     ------------------------------------------------------------------
     The kit creates no AudioContext until it is unlocked from a real
     gesture: a context made before one starts suspended, and every
     sound queued up while it is suspended fires at once on resume.
     ================================================================== */

  /* Replaced when the Music Stand embeds this app: it hands over its own context
     and a gain for this side (see the Music Stand BRIDGE below). */
  let kit = VI.createKit();
  let audioUnlocked = false;
  /* On its own the app keeps its context behind a timed view (see
     lib/evm-count-in.js), so playback can place each sound on the audio
     clock rather than leave it to when a timer fires. Embedded, the Music
     Stand's context arrives already timed, and the stand does the placing. */
  let timed = null;

  function unlockAudio() {
    if (audioUnlocked) return;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if ((!EMBEDDED || PREVIEW) && Ctor) {
      timed = EVMCountIn.timed(new Ctor({ latencyHint: 'interactive' }));
      noteParts(timed.raw);
      kit = VI.createKit({ audioContext: timed.ctx });
    }
    kit.unlock();
    audioUnlocked = true;
  }
  document.addEventListener('pointerdown', unlockAudio, { once: true });
  document.addEventListener('keydown', unlockAudio, { once: true });

  /* `repeatInterval` lets the kit pick its fast-repeat envelope when hits
     land close together — without it, sixteenths at any speed turn to
     mush. The guiro also needs its stroke choosing from the same figure. */
  function playInstrument(id, intervalMs, gain, note) {
    const opts = intervalMs > 0 ? kit.optionsForRepeat(id, intervalMs) : {};
    if (note && note.tone !== undefined) opts.tone = toneToPlay(id, note);
    // a note of the music (not a dot tapped to hear it): the tambourine is played the way it is written
    if (id === 'tambourine' && note && note.gapTicks > 0 && intervalMs > 0) {
      Object.assign(opts, tambourineStroke(note, intervalMs / note.gapTicks));
    }
    // a line's volume (trackVolume); the kit takes it per hit
    if (typeof gain === 'number' && gain !== 1) opts.gain = gain;
    kit.play(id, opts);
  }

  /* Which of its sounds a note plays (HARD AND SOFT): the one it is written
     with. A gong's hard stroke also goes by how long the note is, as on the
     Virtual Drum Rack: full strength when it is longer than a dotted
     quarter, and otherwise held back a little, never as far as a soft one. */
  function toneToPlay(id, note) {
    if (id === 'gong' && note.tone === '') return note.holdTicks > COMPOUND_BEAT ? '' : 'c';
    return note.tone;
  }

  /* THE TAMBOURINE is played the way the rhythm reads, as a player would
     play it (the kit's tambourine has a stroke for each):
       - a half note or longer (half, dotted half, whole) is a tremolo:
         32nd notes for its whole length, each one turn of the wrist;
       - fast notes bounce between the fist (the even dots of a beat) and
         the knee (the odd ones); faster still, each is one turn of the
         wrist, and a run of them is a shake roll;
       - any other note a beat long is struck with the hand, and a
         shorter one tapped with the fingertips.
     `note` is one of trackOnsets', `ms` how long a tick is now. Fast is
     counted in real time (a sixteenth is fast at 120, not at 60), long in
     beats. A dot tapped to hear it has no note, and the kit goes by how
     close the taps are. */
  function tambourineStroke(note, ms) {
    const pace = VI.TAMBOURINE_PACE;
    if (!pace) return {};                // an older copy of the kit, still in a browser's cache: it plays as it did
    const bt = beatTicks();
    const beats = note.holdTicks / bt;
    // (a beat is a quarter note, or in 6/8 a dotted quarter: twelve 32nd notes, and a half note is 1 1/3 beats)
    if (note.holdTicks >= bt * (isCompound() ? 4 / 3 : 2) - 1e-6) {
      return { stroke: 'tremolo', length: note.holdTicks * ms / 1000, step: bt * ms / (isCompound() ? 12 : 8) / 1000 };
    }
    const near = Math.min(note.gapTicks, note.backTicks) * ms;
    if (near <= pace.ROLL_MS) return { stroke: 'turn', length: near / 1000 };
    if (near <= pace.FAST_MS) return { stroke: note.odd ? 'knee' : 'fist' };
    return { stroke: beats >= 1 - 1e-6 ? 'strike' : 'tap' };
  }

  /* The count, when it is switched on. Kept deliberately plain and quiet
     so it sits under the instruments rather than in front of them. */
  function playClick(strong) {
    const ctx = kit.audioContext;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = ctx.currentTime;
    osc.type = 'square';
    osc.frequency.setValueAtTime(strong ? 1600 : 1050, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(strong ? 0.16 : 0.09, t + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    osc.connect(gain);
    gain.connect(kit.masterGain || ctx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  }


  /* ==================================================================
     ROLES — what an inactive slot means

     Ported from Rhythm Poetry's getCircleColor, so the two apps colour
     an identical rhythm identically. The exceptions are deliberate:
     XXOO in a beat of sixteenths is two sixteenths and an eighth REST,
     while XOOO sustains through the whole beat.

     The notation is built from the answer, so a printed rest can never
     appear under a dot coloured as a held note.
     ================================================================== */

  const SIXTEENTH_ROLES = {
    'XXXX': ['active', 'active', 'active', 'active'],
    'OOOO': ['inactive', 'inactive', 'inactive', 'inactive'],
    'XOOO': ['active', 'sustain-16', 'sustain-16', 'sustain-16'],
    'XOXO': ['active', 'sustain-16', 'active', 'sustain-16'],
    'XOOX': ['active', 'sustain-16', 'sustain-16', 'active'],
    'OXOX': ['inactive', 'active', 'sustain-16', 'active'],
    'OOXO': ['inactive', 'inactive', 'active', 'sustain-16'],
    'XXOO': ['active', 'active', 'inactive', 'inactive'],
    'XXOX': ['active', 'active', 'sustain-16', 'active'],
    'XXXO': ['active', 'active', 'active', 'sustain-16'],
    'XOXX': ['active', 'sustain-16', 'active', 'active'],
    'OOXX': ['inactive', 'inactive', 'active', 'active'],
    'OOOX': ['inactive', 'inactive', 'inactive', 'active'],
    'OXOO': ['inactive', 'active', 'sustain-16', 'sustain-16'],
    'OXXO': ['inactive', 'active', 'active', 'sustain-16'],
    'OXXX': ['inactive', 'active', 'active', 'active']
  };

  const COMPOUND_ROLES = {
    'XOO': ['active', 'sustain', 'sustain'],      // dotted quarter
    'XXO': ['active', 'active', 'sustain'],       // eighth + quarter
    'XOX': ['active', 'sustain', 'active'],       // quarter + eighth
    'OXO': ['inactive', 'active', 'sustain']      // eighth rest + quarter
  };

  /* One beat's dot colours, in order. */
  function beatRoles(beat) {
    const n = beat.slots;
    const flags = beat.cells;
    const pat = flags.map(f => f ? 'X' : 'O').join('');

    if (n === 2) {
      // a lone sound on the beat rings on through the second half
      if (flags[0] && !flags[1]) return ['active', 'sustain'];
      return flags.map(f => f ? 'active' : 'inactive');
    }
    if (n === 3 && COMPOUND_ROLES[pat]) return COMPOUND_ROLES[pat].slice();
    if (n === 4 && SIXTEENTH_ROLES[pat]) return SIXTEENTH_ROLES[pat].slice();

    // sextuplets and the like read by the general rule
    return RN.rolesFromFlags(flags).map(r =>
      r === 'note' ? 'active' : r === 'hold' ? 'sustain' : 'inactive');
  }

  function rolesToNotation(colours) {
    return colours.map(c =>
      c === 'active' ? 'note' : c === 'inactive' ? 'rest' : 'hold');
  }


  /* ==================================================================
     SYLLABLES
     ------------------------------------------------------------------
     The counting systems, copied unchanged from Rhythm Poetry 2.0 so an
     identical rhythm is spoken identically in both apps.

     Off by default here. One line of syllables under one rhythm reads
     easily; four tracks of them at once is a wall of text, so the user
     turns them on in Settings when they want them and picks the system
     there too.
     ================================================================== */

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
      /* Notes held over whole beats, by how many beats they hold — read
         by speechForLongNote, since no one beat's pattern can show them. */
      long: { "2": "Orange", "3": "O-re-o", "4": "Ba-ha hon-ey" },
      "2": { "B/G": ["Pie", "-"], "B/B": ["Ap", "ple"], "G/B": ["-", "Sweet"], "G/G": ["-", "-"] },
      "3": { "B/G/G": ["Pie", "-", "-"], "B/B/B": ["Pine", "ap", "ple"], "B/B/G": ["Yo", "gurt", "-"], "B/G/B": ["Le", "-", "mon"], "G/B/G": ["-", "Peas", "-"], "G/B/B": ["-", "Spi", "cy"], "G/G/B": ["-", "-", "Sweet"], "G/G/G": ["-", "-", "-"] },
      "4": { "B/G/G/G": ["Pie", "-", "-", "-"], "B/G/B/G": ["Ap", "-", "ple", "-"], "B/B/B/B": ["Wa", "ter", "me", "lon"], "G/B/B/B": ["-", "To", "ma", "to"], "B/B/B/G": ["Co", "co", "nut", "-"], "B/B/G/B": ["Ba", "na", "-", "na"], "B/G/B/B": ["Blue", "-", "ber", "ry"], "B/B/G/G": ["Ki", "wi", "-", "-"], "G/B/B/G": ["-", "Fi", "let", "-"], "G/G/B/B": ["-", "-", "Ber", "ry"], "G/B/G/B": ["-", "Sal", "-", "sa"], "B/G/G/B": ["Cher", "-", "-", "ry"], "G/B/G/G": ["-", "Peas", "-", "-"], "G/G/B/G": ["-", "-", "Sweet", "-"], "G/G/G/B": ["-", "-", "-", "&"], "G/G/G/G": ["-", "-", "-", "-"] }
    }
  };

  const SYLLABLE_SYSTEMS = Object.keys(rhythmSystems);

  /* A system may name a note by how long it rings rather than by its beat
     — Fruit Rhythms says Orange for a half note, O-re-o for a dotted
     half and Ba-ha hon-ey for a whole note. Only a note that starts
     on the beat and holds a whole number of beats in simple time counts;
     anything else is read beat by beat as usual. `at` is the note's slot
     inside its group's colours. */
  function speechForLongNote(track, group, colours, at, system) {
    const data = rhythmSystems[system];
    if (!data || !data.long || isCompound()) return null;
    let beats = 0, slot = 0, started = false;
    for (let b = group.start; b <= group.end; b++) {
      const slots = track.beats[b].slots;
      for (let i = 0; i < slots; i++, slot++) {
        if (slot === at) {
          if (i !== 0) return null;
          started = true;
        } else if (started && colours[slot] !== 'sustain') {
          return (i === 0 && data.long[beats]) || null;
        }
      }
      if (started) beats++;
    }
    return data.long[beats] || null;
  }

  /* THE SAME NOTES, FEWER DOTS (2026-12-27, bug 23). A beat of six dots can
     hold a note that is printed just as it would be on three dots or on
     two: a quarter note, or three eighths in 6/8. The words belong to the
     printed note, so such a beat is read on the fewer dots, from the same
     table. → { slots, states, step } or null when it needs all its dots.
     (Four dots have words of their own for each of these already.) */
  function onFewerDots(activeStates) {
    if (activeStates.length !== 6) return null;
    for (const step of [2, 3]) {
      if (activeStates.every((on, i) => !on || i % step === 0)) {
        return { slots: 6 / step, step: step, states: activeStates.filter((on, i) => i % step === 0) };
      }
    }
    return null;
  }

  /* What is spoken on each slot of one beat. */
  function getChantText(activeStates, system, slots) {
    const pattern = activeStates.map(a => a ? 'B' : 'G').join('/');
    const data = rhythmSystems[system];
    if (!data) return activeStates.map(() => '-');
    if (data[slots] && data[slots][pattern]) return data[slots][pattern].slice();

    const fewer = slots === 6 && onFewerDots(activeStates);
    if (fewer) {
      const said = getChantText(fewer.states, system, fewer.slots);
      return activeStates.map((on, i) => i % fewer.step === 0 ? said[i / fewer.step] : '-');
    }

    /* The finer divisions are spoken rather than tabulated: six to a beat,
       with a sound that needs all six, reads as three pairs, taking the
       main syllable from the system's own three-to-a-beat set and its
       filler on the second of each pair, which is how Gordon and Takadimi
       name them. */
    if (slots === 6 && data.six) {
      const main = data.six.main, filler = data.six.filler;
      return activeStates.map((on, i) =>
        on ? (i % 2 === 0 ? main[(i / 2) | 0] : filler[((i - 1) / 2) | 0]) : '-');
    }
    if (data['3'] && slots === 3) {
      const row = data['3']['B/B/B'];
      if (row) return activeStates.map((on, i) => on ? row[i] : '-');
    }
    return activeStates.map(a => a ? '?' : '-');
  }


  /* ==================================================================
     WHAT THE USER HAS ASKED TO SEE

     Kept apart from the song: these follow the person, not the piece, so
     they are remembered across songs and across sessions.
     ================================================================== */

  const VIEW_PREFS_KEY = 'ostinato_builder_view_prefs_v1';

  const view = {
    showSyllables: false,
    syllableSystem: 'Simplified Kodály',
    /* A line's own words (A LINE'S OWN WORDS). On unless asked otherwise:
       someone wrote them to be read. Off, a line with words falls back to
       the counting syllables, if those are on. */
    showWords: true,
    /* The syllables and words alone, on top of the score's own size — as
       Rhythm Poetry's Text size. The notes do not change; the beats widen
       to make room for bigger words. */
    textPct: 100,
    /* The dots and the chains that join beats are one switch: both are
       the editing layer over the notation, so reading the score means
       putting both away and writing it means bringing both back. */
    showDots: true,
    /* With the dots showing, whether they are the ordinary dots or the
       EASY circles. The button beside Play walks both. */
    easyMode: false,
    showBarNumbers: true,
    showBeatNumbers: true,

    /* What lights while it plays, each on its own: the box of dots above
       the beat that is sounding, and a box around its notes — the one
       thing left to follow once the dots are off. The same two switches
       as Rhythm Poetry, drawn the same way. */
    lightBeats: true,
    lightNotes: false,

    /* 'pages'  a fixed number of bars at a time, each page scaled to fill
                the screen — a concert score, turned a page at a time
        'scroll' the whole piece on one line at a size you choose */
    layout: 'pages',
    measuresPerPage: 4,
    zoomPct: 100,

    /* Song Writer's bar (2026-11-30): the Sound/Look popover's open tab,
       'sound' | 'look', and the explaining notes folded into their ⓘ.
       lookTab (2026-12-21): which of Look's three is open,
       'size' | 'style' | 'detail'. */
    slTab: 'look',
    lookTab: 'size',
    foldedNotes: {}
  };

  const PER_PAGE_CHOICES = [1, 2, 4, 8];
  /* Three ways to read a long ostinato — see LAYING THE SCORE OUT. */
  const LAYOUT_MODES = ['pages', 'systems', 'scroll'];

  function loadViewPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(VIEW_PREFS_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        Object.keys(view).forEach(k => { if (raw[k] !== undefined) view[k] = raw[k]; });
        /* Bar and beat numbers used to be one switch, stored as
           showBeatNumbers. Someone who had it off wants both off. */
        if (raw.showBarNumbers === undefined && raw.showBeatNumbers === false) {
          view.showBarNumbers = false;
        }
      }
    } catch (e) {}
    if (SYLLABLE_SYSTEMS.indexOf(view.syllableSystem) === -1) {
      view.syllableSystem = SYLLABLE_SYSTEMS[0];
    }
    if (LAYOUT_MODES.indexOf(view.layout) === -1) view.layout = 'pages';
    if (PER_PAGE_CHOICES.indexOf(view.measuresPerPage) === -1) view.measuresPerPage = 4;
    view.zoomPct = Math.max(40, Math.min(220, Math.round(Number(view.zoomPct) || 100)));
    view.textPct = clampTextPct(view.textPct);
  }

  const TEXT_MIN = 60, TEXT_MAX = 250;
  // from storage or the Music Stand, so never trusted to be in range
  function clampTextPct(pct) {
    return Math.max(TEXT_MIN, Math.min(TEXT_MAX, Math.round(Number(pct)) || 100));
  }

  function saveViewPrefs() {
    if (previewing) return;       // (a preview stores nothing, and leaves the page as it was)
    /* While a shared piece's own settings are on screen, its show switches
       are that piece's, not the student's: what is stored keeps their own
       (see A PIECE'S OWN LAYOUT). Zoom and paging are still theirs to change. */
    const out = pieceOwnShow ? Object.assign({}, view, pieceOwnShow) : view;
    try { localStorage.setItem(VIEW_PREFS_KEY, JSON.stringify(out)); } catch (e) {}
  }

  loadViewPrefs();

  /* ==================================================================
     LAYOUT SETTINGS — what is on the page, and what can be written on it
     ------------------------------------------------------------------
     One object, always present, deciding two separate things:

       what the score SHOWS   tappable dots, join buttons, bar and beat
                              numbers, syllables
       what can be BUILT      which meters, how a beat may divide, which
                              shapes each division may take, how far a
                              note may be joined across beats, and which
                              instruments the kit offers

     This is deliberately not the same question as the Layout section of
     Settings, which is about how big the score is drawn and whether it
     turns pages — how you see it, rather than what there is to see.

     It governs the primary user as much as anyone, and that is the
     point: a student link is a copy of the room the teacher is already
     working in, not a second set of switches that apply to someone else.
     Narrow the vocabulary here and every link you send is narrowed with
     it.

     Defaults are everything-on, so an untouched app is the app that
     shipped before any of this existed.
     ================================================================== */

  const LAYOUT_KEY = 'ostinato_builder_layout_v1';
  const LESSON_KEY = 'ostinato_builder_lessons_v1';
  const POLICY_VERSION = 1;

  /* The meters each denominator offers, in the order the numeral cycles —
     the same order as Rhythm Poetry's, so from 4/4 the next is 3/4. */
  const METER_ORDER = { 4: [4, 3, 2, 6, 5], 8: [6, 9, 12] };

  const METERS = {
    simple:   METER_ORDER[4].map(n => n + '/4'),
    compound: METER_ORDER[8].map(n => n + '/8')
  };

  /* The three rungs past a beat's natural division, named the way the
     sheet asks about them and read straight off the tables the +/− pair
     walks. Simple time counts in two and borrows three; compound counts
     in three and borrows two — so one switch serves both families, which
     is why the sheet says "triplets / duplets" rather than a number of
     slots. */
  const DIVIDE_SLOTS = {
    sixteenths: SIXTEENTH_SLOTS,
    tuplets:    { simple: TUPLET_LADDER.simple[0], compound: TUPLET_LADDER.compound[0] },
    subTuplets: { simple: TUPLET_LADDER.simple[1], compound: TUPLET_LADDER.compound[1] }
  };

  /* How far a join may reach. A cap rather than a set of lengths: joins
     are made one beat at a time, so "3 beats but not 2" is a state the
     chain button could never walk to, and offering it would be offering a
     dead switch. 1 means no joining at all. */
  const JOIN_CAP_MAX = 8;          // past any meter this app can count
  const JOIN_LENGTHS = [2, 3, 4];  // the lengths the sheet draws a picture of

  let layout = null;        // filled in below; never null after that
  let layoutLocked = false; // held settings on screen (a lesson's, a shared piece's) — never stored
  let pieceLayoutInMemory = false; // a shared piece's own settings are on screen (A PIECE'S OWN LAYOUT)
  let pieceOwnShow = null;  // …and the student's own show switches, kept aside meanwhile
  let policy = null;        // the student task, or null outside a lesson
  let lessonMeta = null;    // { title, songIds } while a lesson is open

  /* Declared up here with the other caches rather than beside the code
     that fills them: loadLayout() runs at the bottom of this block and
     clears them. */
  const offersCache = {};
  const patternCache = {};

  /* Every on/off pattern of a beat in that many slots, sound-first: XX
     before XO before OX before OO. This is also the order a dot-tap walks
     when the vocabulary is too small to honour the tap directly, so it
     wants to be musical rather than arbitrary — all sound first, silence
     last. */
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

     Longer notes are not here. A half note is not a shape a beat can
     take — it is two beats joined — so it lives in its own group, keyed
     by how many beats the join reaches rather than by slots.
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
      blurb: 'The rest of them — the ones that start on a rest or carry a dot.',
      needs: 'sixteenths',
      cells: {
        simple: { 4: ['XXOO', 'XOOX', 'OXXX', 'OXXO', 'OXOX', 'OXOO', 'OOXX', 'OOOX'] }
      }
    },
    {
      id: 'offbeat',
      label: 'Off-beat eighths',
      blurb: 'A rest on the beat, and the sound after it — what a backbeat is made of.',
      cells: { simple: { 2: ['OX'] } }
    },
    {
      id: 'joins',
      label: 'Halves, dotted halves & wholes',
      blurb: 'Notes made by joining beats together with the chain button.',
      joins: true
    },
    {
      id: 'triplets',
      label: 'Triplets & duplets',
      blurb: 'The other way to divide a beat — three where the beat counts two, or two where it counts three.',
      needs: 'tuplets',
      cells: { simple: { 3: 'all' }, compound: { 2: 'all' } }
    },
    {
      id: 'subTriplets',
      label: 'Subdivided triplets & duplets',
      blurb: 'Those borrowed divisions split again.',
      needs: 'subTuplets',
      cells: { simple: { 6: 'all' }, compound: { 4: 'all' } }
    }
  ];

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

  /* ------------------------------------------------------------------
     EASY mode's circles.

     Instead of one dot per slot, every beat offers a short row of
     coloured circles, and each circle writes a whole rhythm in one tap.
     A child can build something that reads and sounds right without
     knowing what a subdivision is.

     A choice is a list of beats in the same X/O spelling the starters
     use. More than one beat means the beats are joined — that is how a
     half or a whole note gets written — so those circles only appear on
     beats where the note fits: inside the bar, and starting on a beat
     the note would normally start on (see easyFits).

     Layout settings picks up to five of these per family, in order; the
     order is the colour. Rhythm Poetry 2.0 carries the same catalogue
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
      /* {} for a division means nothing has been narrowed there. A stored
         list is always shorter than the full one; see pruneLayoutCells. */
      cells: { simple: {}, compound: {} },
      /* How many beats a join may reach across, per family. JOIN_CAP_MAX
         is past any meter this app counts, so it is the unnarrowed
         value; 1 takes the chain button away entirely. */
      joins: { simple: JOIN_CAP_MAX, compound: JOIN_CAP_MAX },
      /* Which instruments the kit offers. null means every one of them —
         an explicit list is always a narrowing. */
      instruments: null,
      /* Whether a tap goes on through an instrument's other sounds, hard
         then soft, before the note goes (tapDot). Off, a dot is on or off.
         What is written already keeps its sound either way. */
      tones: true
    };
  }

  /* A stored or received layout is filled out rather than rejected, so a
     link that predates a setting still opens, and a setting a future
     version adds is simply not there yet rather than a crash. */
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
        /* Canonical order whatever order it arrived in, so the tap-cycle
           is the same for everyone who opens the link. */
        if (list.length && list.length < all.length) {
          L.cells[fam][slots] = all.filter(x => list.indexOf(x) !== -1);
        }
      });
    });

    if (raw.joins && typeof raw.joins === 'object') {
      ['simple', 'compound'].forEach(fam => {
        const n = parseInt(raw.joins[fam], 10);
        if (!isNaN(n)) L.joins[fam] = Math.max(1, Math.min(JOIN_CAP_MAX, n));
      });
    }

    if (Array.isArray(raw.instruments)) {
      const keep = VI.INSTRUMENT_IDS.filter(id => raw.instruments.indexOf(id) !== -1);
      /* An empty kit is not a narrowing, it is a broken app; and a full
         one is not a narrowing either, so it is stored as absent. */
      L.instruments = (keep.length && keep.length < VI.INSTRUMENT_IDS.length) ? keep : null;
    }

    L.tones = raw.tones !== false;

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
     written here (2026-11-30, with Rhythm Poetry; Song Writer's M21 fix of
     2026-11-22).

     THE REPAIR. Until then a lesson link, or a link sent with its layout
     locked, stored the sender's settings as the person's own, locked for
     good: no Layout settings, the sender's meters and rhythms, a teacher
     testing their own link included. Nothing stores a lock any more, so a
     stored lock is always someone else's settings sitting where the
     person's own should be — and theirs were already written over. They
     go, and the app is back to everything-on, as it was before any of
     this arrived. */
  let repairedLayoutKey = null;   // the settings THE REPAIR took away, for repairStampedPieces()

  function loadLayout() {
    forgetDivisionOffers();
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(LAYOUT_KEY) || 'null'); } catch (e) {}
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
        if (slots === NATURAL_SLOTS[fam]) return;
        const name = Object.keys(DIVIDE_SLOTS).find(n => DIVIDE_SLOTS[n][fam] === slots);
        if (!name || L.divide[name] === false) delete L.cells[fam][k];
      });
    });
    return stableStringify(L);
  }

  /* THE REPAIR, part two. While someone else's settings sat stored and
     locked, every piece of the person's own that was saved took them as
     its own (record.layout — the sandbox among them, which saves itself),
     and opening one would narrow the app all over again. A piece of their
     own carrying exactly the settings that were locked loses them and
     opens with the person's own; its music is untouched. Run once, before
     anything is opened (GO). */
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
    /* A held layout (a shared piece's, a lesson's) is on screen for that
       only; the person's own are what is stored (see A PIECE'S OWN LAYOUT). */
    if (pieceLayoutInMemory) return;
    try {
      pruneLayoutCells(layout);
      const out = JSON.parse(JSON.stringify(layout));
      delete out.locked;
      localStorage.setItem(LAYOUT_KEY, JSON.stringify(out));
    } catch (e) {}
  }

  loadLayout();

  /* What travels in a link: the build rules, plus the four on-screen
     switches, which live in the view preferences because that is where
     the rest of the app already reads them. */
  function layoutSnapshot() {
    return {
      layout: JSON.parse(JSON.stringify(layout)),
      show: {
        dots: view.showDots,
        easy: !!view.easyMode,
        barNumbers: view.showBarNumbers,
        beatNumbers: view.showBeatNumbers,
        syllables: view.showSyllables,
        syllableSystem: view.syllableSystem,
        words: view.showWords !== false
      }
    };
  }

  /* The speaking half of that, which every link carries (speechShowFrom). */
  function speechShow() {
    return { syllables: !!view.showSyllables, syllableSystem: view.syllableSystem,
             words: view.showWords !== false };
  }

  /* Becomes the person's own settings, stored, unlocked: only ever one of
     their own pieces (usePieceLayout). Anything that is not theirs is held
     instead (holdLayout). */
  function applyLayoutSnapshot(snap) {
    /* What arrives here is to be stored, so a shared piece's settings
       must not be the ones on screen when it lands. */
    leavePieceLayout();
    if (!snap) return;
    forgetDivisionOffers();
    layout = normalizeLayout(snap.layout || snap);
    if (snap.show) {
      adoptLayoutShow(snap.show);
      saveViewPrefs();
    }
    saveLayout();
  }

  // The four on-screen switches a snapshot carries, onto the view.
  function adoptLayoutShow(show) {
    if (show.dots !== undefined) view.showDots = !!show.dots;
    if (show.easy !== undefined) view.easyMode = !!show.easy;
    if (show.beatNumbers !== undefined) view.showBeatNumbers = !!show.beatNumbers;
    /* A link from before the two were split carries one flag for both. */
    const bars = show.barNumbers !== undefined ? show.barNumbers : show.beatNumbers;
    if (bars !== undefined) view.showBarNumbers = !!bars;
    if (show.syllables !== undefined) view.showSyllables = !!show.syllables;
    if (SYLLABLE_SYSTEMS.indexOf(show.syllableSystem) !== -1) {
      view.syllableSystem = show.syllableSystem;
    }
    if (show.words !== undefined) view.showWords = !!show.words;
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
       • one of your own (the sandbox too): becomes the settings in use,
         and is stored as the app's, so a new piece starts from where you
         are. Unlocked.
     A Save my copy keeps the piece's settings, unlocked (it is theirs).
     A link sent with "Lock my layout settings" files them with the piece
     (record.layout), so it is a shared piece like any other. Not in a
     lesson: a lesson's settings are held for the whole lesson (holdLayout,
     and OPEN IN THIS TAB). In the Music Stand, see embeddedPieceLayout().

     Every caller goes on to afterSongChange(), whose syncSettings()
     brings the dots button and the show switches into line.
     ------------------------------------------------------------------ */

  // The view switches a piece carries — what the student gets back after.
  const PIECE_SHOW_KEYS = ['showDots', 'easyMode', 'showBarNumbers', 'showBeatNumbers',
                           'showSyllables', 'syllableSystem', 'showWords'];

  /* Settings on screen, locked, and never stored: a shared piece's, a
     lesson's, or the teacher's own while they Preview as a student. What
     they show comes with them; the person's own are kept aside
     (keepOwnShow — saveViewPrefs stores those instead) and come back with
     leavePieceLayout(). A lesson link with no layout in it still locks,
     on the settings already in use: the alternative is a lesson whose
     vocabulary is right and whose Layout settings sheet opens anyway. */
  function holdLayout(snap) {
    keepOwnShow();
    forgetDivisionOffers();
    if (snap) {
      layout = normalizeLayout(snap.layout || snap);
      if (snap.show) adoptLayoutShow(snap.show);
    }
    layoutLocked = true;
    pieceLayoutInMemory = true;
  }

  /* Back from a shared piece: the student's own, as stored. The show
     switches can be the piece's without its build rules being — a plain
     link carries only how it is spoken — so the two come back apart. */
  function leavePieceLayout() {
    if (pieceOwnShow) Object.assign(view, pieceOwnShow);
    pieceOwnShow = null;
    if (!pieceLayoutInMemory) return;
    pieceLayoutInMemory = false;
    loadLayout();
  }

  // Put the student's own show switches aside, once, before a piece's go on.
  function keepOwnShow() {
    if (pieceOwnShow) return;
    pieceOwnShow = {};
    PIECE_SHOW_KEYS.forEach(k => { pieceOwnShow[k] = view[k]; });
  }

  /* In the Music Stand a piece is shown with its OWN build rules — EASY's
     rhythm choices among them — whatever this browser's stored settings
     are: the stand is showing that piece, and a student's stand must show
     what the teacher's did (the stand keeps them with the piece; see the
     bridge's snapshot()). In memory only — the frame cannot write storage
     — and without `show`: dots or EASY is the stand's to choose, per pane.
     A piece with no settings of its own shows the stored ones. */
  function embeddedPieceLayout(snap) {
    forgetDivisionOffers();
    if (snap) {
      layout = normalizeLayout(snap.layout || snap);
      pieceLayoutInMemory = true;
    } else {
      pieceLayoutInMemory = false;
      loadLayout();
    }
  }

  function usePieceLayout(rec) {
    if (lessonMeta) return;
    const snap = rec && rec.layout && typeof rec.layout === 'object' ? rec.layout : null;
    if (EMBEDDED) { embeddedPieceLayout(snap); return; }
    if (snap && rec.received) {
      holdLayout(snap);
    } else if (rec && rec.received && rec.show) {
      /* A plain link: the sender's syllables and words, on screen for this
         piece only, and nothing locked — the student's own settings stay
         stored and come back when anything else is opened. */
      leavePieceLayout();
      keepOwnShow();
      adoptLayoutShow(rec.show);
    } else {
      leavePieceLayout();
      if (snap && !rec.received) applyLayoutSnapshot(snap);
    }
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
     nothing on it can move. The dots button and the mute badges are
     deliberately outside this: going back and forth with the dots, and
     listening to one instrument on its own, are things a class does
     constantly, and no lesson has a reason to stop them. */
  function layoutEditable() { return !layoutLocked; }

  function familyOf() { return isCompound() ? 'compound' : 'simple'; }

  function divisionEnabledIn(fam, slots) {
    if (slots === NATURAL_SLOTS[fam]) return true;   // a beat has to divide somehow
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

  /* The shapes a beat of this many slots may take, or null for all of
     them. A division with no stored list has not been narrowed. */
  function cellsFor(slots) {
    const list = layout.cells[familyOf()][slots];
    return (Array.isArray(list) && list.length) ? list : null;
  }

  function cellAllowed(flags, slots) {
    const list = cellsFor(slots);
    return !list || list.indexOf(flagsToPattern(flags)) !== -1;
  }

  /* Tapping a dot proposes a new shape for the beat. When the vocabulary
     forbids that shape the beat moves to the next one that is allowed,
     rather than the tap being swallowed — a dead dot is the one thing
     that would make a narrowed app feel broken instead of simple.

     With a full vocabulary the proposal always stands and this is the
     plain toggle it has always been. With a two-shape vocabulary it turns
     into exactly what a first lesson wants: tap the beat, it flips
     between ta and ti-ti. */
  function resolveCell(currentFlags, proposedFlags, slots) {
    if (cellAllowed(proposedFlags, slots)) return proposedFlags;
    const list = cellsFor(slots);
    if (!list || !list.length) return currentFlags.slice();
    const here = list.indexOf(flagsToPattern(currentFlags));
    return patternToFlags(list[(here + 1) % list.length]);
  }

  /* ---- joins ------------------------------------------------------- */

  function joinCap(fam) {
    const n = layout.joins[fam || familyOf()];
    return (typeof n === 'number' && n >= 1) ? n : JOIN_CAP_MAX;
  }

  /* The chain button is there while a join can still reach anywhere. */
  function linkingOffered() { return joinCap() > 1; }

  /* ---- instruments ------------------------------------------------- */

  /* The kit the picker offers, in the kit's own order. Never empty. */
  function instrumentsOffered() {
    if (!layout.instruments || !layout.instruments.length) return VI.INSTRUMENT_IDS.slice();
    const keep = VI.INSTRUMENT_IDS.filter(id => layout.instruments.indexOf(id) !== -1);
    return keep.length ? keep : VI.INSTRUMENT_IDS.slice();
  }

  /* Narrowing the kit never rewrites a track that is already playing
     something the kit no longer lists — see rule two of the README. The
     picker simply shows what is offered, plus whatever this track is on
     now, so its own instrument is never missing from its own picker. */
  function instrumentsOfferedFor(currentId) {
    const list = instrumentsOffered();
    if (currentId && list.indexOf(currentId) === -1) {
      return VI.INSTRUMENT_IDS.filter(id => list.indexOf(id) !== -1 || id === currentId);
    }
    return list;
  }

  function nextOfferedInstrument() {
    const used = song.tracks.map(t => t.instrument);
    const offered = instrumentsOffered();
    return offered.find(id => used.indexOf(id) === -1) || offered[0];
  }

  /* ---- meters ------------------------------------------------------ */

  /* The numerals this denominator offers, in cycling order. */
  function meterCycle(denominator) {
    const fam = denominator === 8 ? 'compound' : 'simple';
    const list = layout.meters[fam];
    return (METER_ORDER[denominator] || [4]).filter(n => list.indexOf(n + '/' + denominator) !== -1);
  }

  function denominatorsOffered() {
    return [4, 8].filter(d => meterCycle(d).length > 0);
  }

  function meterIsFixed() {
    if (!rhythmEditable()) return true;
    return meterCycle(4).length + meterCycle(8).length <= 1;
  }

  /* ---- is a finer division worth reaching? ------------------------- */

  /* Is there anything at this division you cannot already write at the
     beat's natural one?

     This is the question the + and − buttons actually answer, and it is
     not the same as "is this division switched on". Turning off the
     Sixteenths and Advanced sixteenths groups leaves the sixteenth grid
     technically enabled and holding four shapes — but they are the plain
     quarter, the two eighths and the rests, which are already there at
     two to a beat. A + that leads only to what you had is a button that
     does nothing, so it goes. */
  function divisionOffersSomethingNew(fam, slots) {
    const natural = NATURAL_SLOTS[fam];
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

  function divisionIsReachable(slots) {
    const fam = familyOf();
    return divisionEnabledIn(fam, slots) && divisionOffersSomethingNew(fam, slots);
  }

  /* Only the rungs of the − ladder that are both switched on and worth
     walking to. */
  function allowedLadder() {
    return tupletLadder().filter(s => divisionIsReachable(s));
  }

  /* ==================================================================
     THE STUDENT TASK

     Null outside a lesson, and then every question below answers the way
     the app has always answered. Nothing here duplicates anything the
     layout already decides: this is only ever about what the student is
     being asked to do with a room that is already furnished.
     ================================================================== */

  /* The two locks the four task types are built from. Everything that
     changes the rhythm asks rhythmEditable(); everything that changes
     which instruments are playing it asks instrumentsEditable(). */
  function rhythmEditable()      { return !policy || !policy.task.rhythmLocked; }
  function instrumentsEditable() { return !policy || !policy.task.instrumentsLocked; }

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
  function tempoMin() { return policy ? policy.tempo.min : BPM_MIN; }
  function tempoMax() { return policy ? policy.tempo.max : BPM_MAX; }
  function clampTempo(v) { return Math.max(tempoMin(), Math.min(tempoMax(), v)); }

  /* Adding or removing a bar changes how the piece sounds, so both ask
     the rhythm lock before they ask their own setting. */
  function canAddMeasures() {
    return rhythmEditable() && (!policy || policy.structure.canAdd !== false);
  }
  function canRemoveMeasures() {
    return rhythmEditable() && (!policy || policy.structure.canRemove !== false);
  }
  function maxMeasuresAllowed() {
    const n = policy && policy.structure.maxMeasures;
    return n ? Math.min(MAX_MEASURES, n) : MAX_MEASURES;
  }
  /* Another line is another rhythm, so it needs both halves: in Orchestrate
     it (the rhythms fixed) a new line could only ever be rests. */
  function canAddTracks() { return instrumentsEditable() && rhythmEditable(); }
  function maxTracksAllowed() {
    const n = policy && policy.structure.maxTracks;
    return n ? Math.min(MAX_TRACKS, n) : MAX_TRACKS;
  }

  function shellAllows(key) { return !policy || policy.shell[key] !== false; }
  function libraryMode() { return policy ? policy.shell.library : 'full'; }

  function systemsOffered() {
    if (!policy || !policy.shell.systems || !policy.shell.systems.length) {
      return SYLLABLE_SYSTEMS.slice();
    }
    return SYLLABLE_SYSTEMS.filter(s => policy.shell.systems.indexOf(s) !== -1);
  }

  const CIRCLE_MODES = ['easy', 'regular', 'both'];

  function blankPolicy() {
    return {
      v: POLICY_VERSION,
      tempo: { min: BPM_MIN, max: BPM_MAX, locked: false },
      structure: { maxMeasures: null, maxTracks: null, canAdd: true, canRemove: true },
      /* circles: which dots the button beside Play offers — 'easy',
         'regular' or 'both'. */
      task: { rhythmLocked: false, instrumentsLocked: false, circles: 'both', note: '' },
      shell: {
        view: true,        // the Layout half of Settings — pages, scroll, size
        present: true,     // present mode
        picture: true,     // save a picture
        count: true,       // the metronome
        systems: null,     // null = every counting system
        library: 'lesson'  // 'lesson' | 'none'
      }
    };
  }

  function normalizePolicy(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const p = blankPolicy();
    const src = raw;

    if (src.tempo) {
      const lo = parseInt(src.tempo.min, 10);
      const hi = parseInt(src.tempo.max, 10);
      if (!isNaN(lo)) p.tempo.min = Math.max(BPM_MIN, Math.min(BPM_MAX, lo));
      if (!isNaN(hi)) p.tempo.max = Math.max(BPM_MIN, Math.min(BPM_MAX, hi));
      if (p.tempo.min > p.tempo.max) {
        const t = p.tempo.min; p.tempo.min = p.tempo.max; p.tempo.max = t;
      }
      // 40-240 was what "Any" meant before the range became 30-300.
      if (p.tempo.min === 40 && p.tempo.max === 240) { p.tempo.min = BPM_MIN; p.tempo.max = BPM_MAX; }
      p.tempo.locked = !!src.tempo.locked;
    }

    if (src.structure) {
      const mm = parseInt(src.structure.maxMeasures, 10);
      p.structure.maxMeasures = (isNaN(mm) || mm < 1) ? null : Math.min(MAX_MEASURES, mm);
      const mt = parseInt(src.structure.maxTracks, 10);
      p.structure.maxTracks = (isNaN(mt) || mt < 1) ? null : Math.min(MAX_TRACKS, mt);
      p.structure.canAdd = src.structure.canAdd !== false;
      p.structure.canRemove = src.structure.canRemove !== false;
    }

    if (src.task) {
      p.task.rhythmLocked = !!src.task.rhythmLocked;
      p.task.instrumentsLocked = !!src.task.instrumentsLocked;
      p.task.circles = CIRCLE_MODES.indexOf(src.task.circles) !== -1 ? src.task.circles : 'both';
      p.task.note = typeof src.task.note === 'string' ? src.task.note.slice(0, 160) : '';
    }

    if (src.shell) {
      ['view', 'present', 'picture', 'count'].forEach(k => {
        p.shell[k] = src.shell[k] !== false;
      });
      if (Array.isArray(src.shell.systems) && src.shell.systems.length) {
        const keep = src.shell.systems.filter(s => SYLLABLE_SYSTEMS.indexOf(s) !== -1);
        p.shell.systems = keep.length ? keep : null;
      }
      p.shell.library = src.shell.library === 'none' ? 'none' : 'lesson';
    }

    return p;
  }

  /* One sentence naming the task, for the strip above the score. The
     teacher's own wording wins; these are only the fallback. */
  const TASK_BLURB = {
    'free':        'Build whatever you like.',
    'rhythms':     'The instruments are set — write a part for each of them.',
    'instruments': 'The rhythms are set — choose which instruments play them.',
    'read':        'Read and play this one.'
  };

  function taskKind() {
    if (!policy) return 'free';
    const r = policy.task.rhythmLocked, i = policy.task.instrumentsLocked;
    if (r && i) return 'read';
    if (i) return 'rhythms';
    if (r) return 'instruments';
    return 'free';
  }

  function taskBlurb() {
    if (policy && policy.task.note) return policy.task.note;
    return TASK_BLURB[taskKind()];
  }



  /* ==================================================================
     PLAYBACK
     ------------------------------------------------------------------
     The sounding timeline is built from the same slot maps the notation
     is drawn from, so a triplet lands where it is printed without any
     special case.

     Time is the audio clock. Every sound has a moment on it, worked out
     from where its pass began; it is handed over a little ahead of that
     moment (LOOKAHEAD), and the timed view places it there to the sample,
     so a busy page cannot push a note late, and nothing drifts however
     long it runs. The lights have a timer too, set for when each beat is
     heard rather than when it is handed over.

     A CHANGE WHILE IT PLAYS NEVER TOUCHES ANOTHER NOTE (2026-12-27, bugs
     21 and 22). Three things see to it:
     • The books. What is still to come is a list in time order (`queue`),
       and what has been handed over is remembered until it has sounded
       (`onClock`). An edit writes the list again and compares the two, line
       by line and moment by moment (resyncPlayback): what is on the clock
       and still right stays, what the edit took out is taken back before it
       sounds (takeBack), and only what is new is handed over. Until then an
       edit skipped everything up to the last moment anything had been handed
       over for, which close to a new section was notes nobody had heard yet.
     • A redraw holds the page up, and nothing can be handed over meanwhile.
       So the music for as long as it may take, and some more, is handed over
       before it starts (aheadOfRedraw). That costs nothing: whatever is
       changed or stopped in that time can be taken back.
     • An edit to one line draws that line alone (renderLine).

     Play does not start the instant it is pressed. The sound is made
     ready first (EVMCountIn.prime), and only then is anything counted:
     the first click has to be as steady as the fourth, or nobody can come
     in on bar 1.
     ================================================================== */

  const LOOKAHEAD = 0.08;   // seconds: how early a sound is handed to the clock
  const START_GAP = 0.1;    // seconds between the sound being ready and beat one
  const DECIDE = 0.2;       // seconds before a pass ends that the next one is laid down

  let isPlaying = false;
  let countTimers = [];     // the count-in's own; an edit mid-count leaves them be
  let playToken = 0;        // a start still getting ready is dropped if this moves
  let started = false;      // the loop is laid down (false while getting ready)

  /* The music is played a pass at a time, one pass being one time through
     one section: { section, start, end, ticks, step, rep } — `start` and
     `end` moments on the audio clock, `step` and `rep` where it stands in
     an arrangement. The next pass is decided and laid down a moment before
     this one ends (SECTIONS says how they follow one another). */
  let pass = null;          // the one being heard
  let laid = [];            // the ones on the books, in order: that one, and any after it
  let queue = [];           // their sounds still to be handed over, in time order: { due, line, ev }
  let lights = [];          // their beats still to be lit: { due, p, beat }, or { due, over } where the piece ends
  let onClock = [];         // sounds handed over and maybe not begun: { due, line, what, parts }
  let settled = 0;          // sounds up to this moment stay as they were handed over (a new tempo starts after them)
  let soundTimer = null, lightTimer = null;
  /* A section chosen while the music plays: it takes over when the pass
     sounding now reaches its end, never in the middle of a bar. */
  let queuedSection = -1;
  /* How long a beat was when the music now on the books was laid down. Kept
     apart from song.bpm because an edit changes that the instant it is
     made, and reading where the music has got to needs the number it was
     running at, not the new one. */
  let liveBeatSec = 0;

  function tickMs() { return (60000 / song.bpm) / beatTicks(); }

  /* The audio clock, and the two ways onto it. Without a context of our
     own (no Web Audio at all) the page clock stands in, and everything
     simply plays when its timer fires. */
  function audioNow() { return timed ? timed.raw.currentTime : performance.now() / 1000; }
  function soundAt(time, fn) { if (timed) timed.soundAt(time, fn); else fn(); }
  function heard(time) { return timed ? EVMCountIn.heardAt(timed.raw, time) : time * 1000; }

  // a timer for audio `time`, fired LOOKAHEAD before it so what it sounds can be placed exactly
  function handOver(list, time, fn) {
    list.push(setTimeout(fn, Math.max(0, (time - LOOKAHEAD - audioNow()) * 1000)));
  }

  /* A sound handed over can be taken back until it begins: what it is made
     of is noted down as the kit makes it (noteParts, on our own context). */
  let making = null;
  function noteParts(ctx) {
    ['createOscillator', 'createBufferSource'].forEach(name => {
      const make = ctx[name];
      ctx[name] = function () {
        const part = make.apply(ctx, arguments);
        if (making) making.push(part);
        return part;
      };
    });
  }
  function putOnClock(due, line, what, play) {
    const parts = making = [];
    try { soundAt(due, play); } finally { making = null; }
    onClock.push({ due: due, line: line, what: what, parts: parts });
  }
  function takeBack(sound) {
    sound.parts.forEach(part => {
      try { part.stop(); } catch (e) {}
      try { part.disconnect(); } catch (e) {}
    });
  }

  /* Every sound in one pass of the loop, with how long it is until that
     track's next hit — the kit needs the figure to shape fast repeats. */
  /* Read by group, not by beat: inside a joined run a sound holds over
     the beat line, so a half note is one onset rather than two. Taking
     the onsets from the same colours the notation is built from is what
     keeps the two from ever disagreeing. Each comes with how long it is
     until the track's next hit and since its last (round the loop), how
     long the note is written (`holdTicks`: the dot and every held dot
     after it) and whether it sits on an odd dot of its beat: what an
     instrument played more than one way goes by (tambourineStroke). And
     which of the instrument's sounds it is (`tone`: HARD AND SOFT). */
  function trackOnsets(track) {
    const bt = beatTicks();
    const onsets = [];
    trackGroups(track).forEach(group => {
      const colours = groupColours(track, group);
      let at = 0;
      let sounding = null;
      for (let b = group.start; b <= group.end; b++) {
        const beat = track.beats[b];
        const slotTicks = bt / beat.slots;
        for (let i = 0; i < beat.slots; i++) {
          const colour = colours[at + i];
          if (colour === 'active') {
            sounding = { tick: b * bt + i * slotTicks, holdTicks: slotTicks, odd: i % 2 === 1,
                         tone: toneOf(track.instrument, beat.cells[i]).key };
            onsets.push(sounding);
          } else if (sounding && String(colour).indexOf('sustain') === 0) {
            sounding.holdTicks += slotTicks;
          } else {
            sounding = null;
          }
        }
        at += beat.slots;
      }
    });
    const loopTicks = totalTicks();
    const n = onsets.length;
    return onsets.map((o, i) => ({
      tick: o.tick,
      gapTicks: (i + 1 < n ? onsets[i + 1].tick : onsets[0].tick + loopTicks) - o.tick,
      backTicks: o.tick - (i > 0 ? onsets[i - 1].tick : onsets[n - 1].tick - loopTicks),
      holdTicks: o.holdTicks,
      odd: o.odd,
      tone: o.tone
    }));
  }

  function buildTimeline() {
    const events = [];
    const bt = beatTicks();

    song.tracks.forEach((track, ti) => {
      if (track.muted) return;
      trackOnsets(track).forEach(o => {
        events.push(Object.assign({}, o, { kind: 'note', track: ti }));
      });
    });

    for (let b = 0; b < totalBeats(); b++) {
      events.push({ tick: b * bt, kind: 'beat', beat: b });
    }

    events.sort((a, b) => a.tick - b.tick);
    return events;
  }

  const CLICKS = {};         // the metronome's line, beside the instruments'
  const lineSounds = line => line === CLICKS ? metronomeOn
    : song.tracks.indexOf(line) !== -1 && !line.muted && trackSounds(line);

  const lineOf = ev => ev.kind === 'beat' ? CLICKS : song.tracks[ev.track];

  // How a note would sound: when this has changed, one handed over early is handed over again.
  function soundOf(ev, line) {
    if (line === CLICKS) return ev.beat % beatsPerMeasure() === 0 ? 'strong' : 'weak';
    const roll = line.instrument === 'tambourine' ? tambourineStroke(ev, tickMs()) : null;
    return line.instrument + ' ' + toneToPlay(line.instrument, ev) + ' ' + trackVolume(line) + (roll && roll.stroke === 'tremolo' ? ' ' + roll.length.toFixed(3) : '');
  }

  /* Mute, the Sound switches and the metronome are all read here, at the
     moment a sound is handed over. (Flipping one while it plays calls
     resyncPlayback, for what has been handed over already.) */
  function sound(item) {
    const ev = item.ev, line = item.line;
    if (!lineSounds(line)) return;
    putOnClock(item.due, line, soundOf(ev, line), line === CLICKS
      ? () => playClick(ev.beat % beatsPerMeasure() === 0)
      : () => playInstrument(line.instrument, ev.gapTicks * tickMs(), trackVolume(line), ev));
  }

  /* One section's timeline and length, read whether or not it is the
     one on screen. */
  function passMusic(section) {
    return withSection(section, () => ({ events: buildTimeline(), ticks: totalTicks() }));
  }

  /* A pass goes on the books, from `after` on: what is due by then has been
     seen to. → false when there is nothing in it to play. */
  function layPass(p, after) {
    const music = passMusic(p.section);
    if (!music.ticks) return false;
    const tick = tickMs() / 1000;
    p.ticks = music.ticks;
    /* A section that has just got shorter wraps into itself rather than
       running off its end. */
    while (p.start + p.ticks * tick <= after) p.start += p.ticks * tick;
    p.end = p.start + p.ticks * tick;
    p.over = false;
    laid.push(p);
    music.events.forEach(ev => {
      const due = p.start + ev.tick * tick;
      if (due <= after) return;
      if (ev.kind === 'beat') lights.push({ due: due, p: p, beat: ev.beat });
      queue.push({ due: due, line: lineOf(ev), ev: ev });
    });
    return true;
  }

  // The passes after the last one laid, as far as `until`.
  function layAhead(until) {
    for (;;) {
      const last = laid[laid.length - 1];
      if (!last || last.over || until < last.end - DECIDE) return;
      // a section chosen by hand comes in once
      const chosen = laid.some(p => p.chosen) ? -1 : queuedSection;
      const next = followingPass(last, chosen);
      if (!next || !layPass(Object.assign(next, { start: last.end, chosen: chosen >= 0 }), last.end - 0.001)) {
        // the end of the piece, with Stop chosen for it
        last.over = true;
        lights.push({ due: last.end, over: true });
      }
    }
  }

  /* Hand over everything due up to `until`, and set the timer for the next.
     (A little further than the timer was set for: it may fire early.) */
  function handOverUntil(until) {
    layAhead(until);
    let n = 0;
    while (n < queue.length && queue[n].due <= until) n++;
    queue.splice(0, n).forEach(sound);
    const now = audioNow();
    onClock = onClock.filter(s => s.due > now - 0.1);
    clearTimeout(soundTimer);
    const last = laid[laid.length - 1];
    const next = Math.min(queue.length ? queue[0].due : Infinity, last && !last.over ? last.end - DECIDE : Infinity);
    if (next < Infinity) soundTimer = setTimeout(keepGoing, Math.max(0, (next - LOOKAHEAD - now) * 1000));
    setLightTimer();
  }
  function keepGoing() { if (isPlaying && started) handOverUntil(audioNow() + LOOKAHEAD + 0.005); }

  function setLightTimer() {
    clearTimeout(lightTimer);
    if (lights.length) lightTimer = setTimeout(lightUp, Math.max(0, heard(lights[0].due) - performance.now()));
  }
  function lightUp() {
    let now = null;
    while (lights.length && heard(lights[0].due) - performance.now() < 1) now = lights.shift();
    if (now && now.over) { stopPlayback(true); return; }   // the piece came to its end: the last drums ring out
    if (now) lightPass(now.p, now.beat);
    if (isPlaying && started) setLightTimer();
  }

  /* Before the page is redrawn while the music plays: enough of the music
     is handed over to last until it is done. How long that is, is read off
     the last redraws of the same kind on this computer, up to the page being
     there to be used again; the first guess is on the long side. */
  const redrawTook = { score: 0.3, line: 0.15 };
  function aheadOfRedraw(kind) {
    if (isPlaying && started && timed) {
      handOverUntil(audioNow() + Math.min(1.5, LOOKAHEAD + 0.05 + 2 * redrawTook[kind]));
    }
    const from = performance.now();
    requestAnimationFrame(() => setTimeout(() => {
      const took = (performance.now() - from) / 1000;
      if (took < 3) redrawTook[kind] = Math.max(took, redrawTook[kind] * 0.8);
    }, 0));
  }

  // Is what follows this pass decided, with time left to change it?
  function nextPassToCome() {
    const last = laid[laid.length - 1];
    return !!last && (last.over || last.start > audioNow() + 0.03);
  }

  /* A beat is heard. The first one heard of a new pass makes it the pass
     sounding now, and brings its section on screen if it is not already. */
  function lightPass(p, beat) {
    if (!isPlaying) return;
    if (p !== pass) {
      pass = p;
      while (laid.length > 1 && laid[0] !== p) laid.shift();
      if (p.chosen || queuedSection === p.section) queuedSection = -1;
      p.chosen = false;
    }
    if (p.section !== song.section) {
      clearHighlights();
      showSection(p.section);
    }
    highlightBeat(beat);
    updateSectionPicker();
  }

  /* Where a pass begins: the section on screen, or the top of the order. */
  function firstPass() {
    if (playMode() === 'arranged') return { section: arrangement()[0][0], step: 0, rep: 1 };
    return { section: song.section, step: null, rep: 1 };
  }

  /* What plays after pass `p` — null when the piece is over. Read a
     moment before `p` ends, so a section chosen, a mode changed or an
     order edited while it plays is taken up at the next bar line that
     ends a section. `chosen`: that section, or -1. */
  function followingPass(p, chosen) {
    const n = sectionCount();
    const mode = playMode();
    const q = chosen >= 0 && chosen < n ? chosen : -1;

    if (mode === 'loop') return { section: q >= 0 ? q : Math.min(p.section, n - 1), step: null, rep: 1 };

    if (mode === 'continuous') {
      if (q >= 0) return { section: q, step: null, rep: 1 };
      if (p.section + 1 < n) return { section: p.section + 1, step: null, rep: 1 };
      return song.play.end === 'stop' ? null : { section: 0, step: null, rep: 1 };
    }

    const order = arrangement();
    let step = p.step, rep = p.rep;
    /* A pass the order does not account for — Arranged chosen only now, or
       the order edited under it — is picked up at that section's first
       step; one not in the order at all starts the order from the top.
       A section chosen by hand and played as an extra (below) is where it
       is on purpose, so it is left be. */
    if (!(step != null && step < order.length && (p.extra || order[step][0] === p.section))) {
      step = order.findIndex(st => st[0] === p.section);
      rep = 1;
      if (step === -1) { step = 0; rep = 0; }
    }
    /* Chosen by hand: on to the next step that plays it. One the order
       never plays is played once, and the order carries on from where it
       was. */
    if (q >= 0) {
      for (let i = 1; i <= order.length; i++) {
        const j = (step + i) % order.length;
        if (order[j][0] === q) return { section: q, step: j, rep: 1 };
      }
      return { section: q, step: step, rep: rep, extra: true };
    }
    rep++;
    if (rep > order[step][1]) { step++; rep = 1; }
    if (step >= order.length) {
      if (song.play.end === 'stop') return null;
      step = 0;
    }
    return { section: order[step][0], step: step, rep: rep };
  }

  async function startPlayback() {
    unlockAudio();
    stopPlayback();
    /* An arrangement starts from the top, whichever section is on screen,
       and the room should see it before the count begins. */
    const first = firstPass();
    if (first.section !== song.section) showSection(first.section);
    if (!totalTicks() || !tickMs()) return;
    const token = playToken;
    isPlaying = true;
    setPlayGlyph('■', true);

    /* The card is up at once, so the room knows a count is coming while
       the sound is still being made ready. */
    const count = countInOn ? countInBeats() : 0;
    if (count) EVMCountIn.open(count, beatsPerMeasure());

    /* With a count-in, a moment longer to get ready: the count has to be
       right from its first click, and a second's wait is worth that. */
    const ready = timed ? await EVMCountIn.prime(timed.raw, { warm: count ? 0.35 : 0.12 }) : true;
    if (token !== playToken) return;              // stopped while it was getting ready
    if (!ready) {
      stopPlayback();
      toast('The sound would not start — press Play again');
      return;
    }

    /* Built now rather than before the wait, so an edit made while it
       was getting ready is in it. */
    liveBeatSec = 60 / song.bpm;
    let t = audioNow() + START_GAP;
    if (count) t = scheduleCountIn(t, liveBeatSec, count);
    settled = 0;
    started = true;
    queuedSection = -1;
    pass = Object.assign(first, { section: song.section, start: t });
    layPass(pass, 0);
    keepGoing();
    updateSectionPicker();
  }

  function countInBeats() { return EVMCountIn.beats(beatsPerMeasure()); }

  /* The count-in, from audio time `from`: one click a beat, each bar's
     first one strong the way the metronome marks it, with the card
     lighting each number as its click is heard. Returns when bar 1 now
     begins. */
  function scheduleCountIn(from, beatSec, n) {
    const per = beatsPerMeasure();
    const times = [];
    for (let i = 0; i < n; i++) {
      const time = from + i * beatSec;
      handOver(countTimers, time, () => putOnClock(time, null, '', () => playClick(i % per === 0)));
      times.push(heard(time));
    }
    const end = from + n * beatSec;
    EVMCountIn.run(times, heard(end));
    return end;
  }

  /* ---- an edit made while it is playing ----

     Every edit used to call startPlayback(), which threw everything away
     and began again at bar 1 — so tapping one dot in bar three sent the
     class back to the beginning. This keeps the place instead: the pass
     sounding now stays where it stands on the clock, its music is written
     down again from the changed piece, and that is compared with what has
     been handed over already.

     A new tempo starts from where the music has got to. The next few
     hundredths of a second (LOOKAHEAD) are on the clock at the old one;
     they stay, and the new one carries on from there (`settled`), so no
     two notes are pushed together or pulled apart by the change.

     The pass after this one is decided afresh, here if it is that close,
     or else a moment before it is due, as it always is.

     Called for every edit, and for whatever else changes what is heard: a
     switch or a volume in Sound, a section chosen to come next. */
  function resyncPlayback() {
    if (!isPlaying || !started || !pass) return;   // still getting ready: the start reads the song afresh
    if (!totalTicks() || !tickMs()) { stopPlayback(); return; }

    // anything the page was too busy to hand over in time sounds now, before the books are written again
    const now = audioNow();
    handOverUntil(now);
    let from = Math.max(now, settled);

    const beatSec = 60 / song.bpm;
    if (beatSec !== liveBeatSec) {
      from = settled = Math.max(from, now + LOOKAHEAD);
      handOverUntil(from);
    }

    // the pass the clock is in, or will be by then; what follows it is decided afresh
    let i = laid.length - 1;
    if (laid[i].over && from >= laid[i].end) return;      // the last note has gone: only the Stop is still to come
    while (i > 0 && laid[i].start > from) i--;
    const cur = laid[i];
    laid = laid.slice(0, i);
    if (beatSec !== liveBeatSec) {
      cur.before = { start: cur.start, beatSec: liveBeatSec };
      if (from > cur.start) cur.start = from - (from - cur.start) * beatSec / liveBeatSec;
      liveBeatSec = beatSec;
    }
    cur.section = Math.min(cur.section, sectionCount() - 1);

    queue = [];
    lights = lights.filter(l => l.due <= from && !l.over);
    if (!layPass(cur, from)) { stopPlayback(); return; }
    layAhead(onClock.reduce((t, s) => Math.max(t, s.due), from));
    /* A new tempo begins at `from`: what is due before that goes by the old
       one, and an edit made in that moment counts there too. */
    const old = from > now ? cur.before : null;
    if (old) {
      const bt = beatTicks();
      queue = passMusic(cur.section).events
        .map(ev => ({ due: old.start + ev.tick / bt * old.beatSec, line: lineOf(ev), ev: ev }))
        .filter(q => q.due > now && q.due <= from).concat(queue);
    }

    /* What is on the clock and still in the music stays, and is not handed
       over again; what is not is taken back. A sound that only changed (its
       volume, its instrument) is handed over again unless it is about to be
       heard. The count-in's clicks have no line, and are left be. */
    onClock = onClock.filter(s => {
      if (!s.line) return true;
      const begun = s.due <= now + 0.003;
      // the pass before this one, in its last moment
      if (!begun && s.due < (old || cur).start - 0.002 && lineSounds(s.line)) return true;
      // (two new tempos close together: a note may stand a hair from where the last one says)
      const near = old && s.due <= from ? 0.012 : 0.002;
      const k = queue.findIndex(q => q.line === s.line && Math.abs(q.due - s.due) < near);
      const right = k !== -1 && lineSounds(s.line)
        && (s.due <= now + LOOKAHEAD || s.what === soundOf(queue[k].ev, s.line));
      if (k !== -1 && (begun || right)) queue.splice(k, 1);
      if (begun || right) return true;
      takeBack(s);
      return false;
    });
    keepGoing();
  }

  function stopPlayback(ended) {
    if (kit.hush) kit.hush(ended === true);   // a tambourine's tremolo is booked to the end of its note, and recorded drums ring on
    playToken++;
    clearTimeout(soundTimer);
    clearTimeout(lightTimer);
    countTimers.forEach(clearTimeout);
    countTimers = [];
    const now = audioNow();
    onClock.forEach(s => { if (s.due > now) takeBack(s); });   // Stop is now, not when the last note handed over has sounded
    onClock = [];
    queue = [];
    lights = [];
    laid = [];
    started = false;
    EVMCountIn.close();
    isPlaying = false;
    pass = null;
    queuedSection = -1;
    clearHighlights();
    setPlayGlyph('▶', false);
    updateSectionPicker();
  }

  function togglePlayback() {
    finishTempo();
    if (isPlaying) stopPlayback(); else startPlayback();
  }

  /* Song Writer's drawn triangle and stop square since 2026-11-30 (the ▶
     and ■ characters until then): the class says which shows. `glyph` is
     kept for the callers. The present-mode bar is the same transport in a
     different place, so it is told at the same moment. */
  function setPlayGlyph(glyph, playing) {
    [playButton, document.getElementById('present-play-btn')].forEach(b => {
      if (!b) return;
      b.classList.toggle('playing', !!playing);
      b.setAttribute('aria-label', playing ? 'Stop' : 'Play');
    });
  }

  /* Highlighting is cheap enough to do by class, and redrawing nothing
     means playback never fights with the layout pass. The notes box is
     lit whether or not the setting is on; `body.light-notes` decides
     whether that shows, so the switch costs nothing at play time. */
  let litBeat = -1;
  function highlightBeat(index) {
    if (index === litBeat) return;
    clearHighlights();
    litBeat = index;

    /* Follow the music across a page turn. Only the page changes — the
       score is already drawn, so this costs a transform, not a render. */
    if (isPaged()) {
      const want = pageOfBeat(index);
      if (want !== currentPage) goToPage(want);
    } else if (isSystems()) {
      followBeatDown(index);
    } else {
      followBeatAcross(index);
    }
    document.querySelectorAll('.group[data-beat="' + index + '"] .dots')
      .forEach(el => el.classList.add('playing'));
    document.querySelectorAll('.group[data-beat="' + index + '"] .notes-box')
      .forEach(el => el.classList.add('playing'));
    const r = document.querySelector('.ruler-beat[data-beat="' + index + '"]');
    if (r) r.classList.add('playing');
  }

  function clearHighlights() {
    document.querySelectorAll('.dots.playing').forEach(el => el.classList.remove('playing'));
    document.querySelectorAll('.notes-box.playing').forEach(el => el.classList.remove('playing'));
    document.querySelectorAll('.ruler-beat.playing').forEach(el => el.classList.remove('playing'));
    litBeat = -1;
  }

  /* Systems have no page to turn and nothing to slide: every bar is
     already drawn. Usually every bar is already on screen too, and this
     does nothing at all — it is only when the stack is taller than the
     stage (standalone, where the score is allowed to be too big to fit)
     that the system being played has to be brought into view. */
  function followBeatDown(index) {
    if (stage.scrollHeight <= stage.clientHeight + 2) return;
    const el = grid.querySelector('.group[data-beat="' + index + '"]');
    const system = el && el.closest('.system');
    if (!system) return;
    const top = absOffsetY(system) * gridScale;
    const bottom = top + system.offsetHeight * gridScale;
    if (top < stage.scrollTop || bottom > stage.scrollTop + stage.clientHeight) {
      stage.scrollTo({ top: Math.max(0, top - 12), behavior: 'smooth' });
    }
  }

  /* Scroll across has no pages to turn, so the window is the page: the
     music plays its way over to the right-hand edge and only then is the
     score brought along, a windowful at a time, with the beat that is
     sounding leading the new window. Nudging it by one beat at a time
     would keep the notes sliding under the eye the whole way; this way
     they stand still for a window and then move once.

     Measured off client rects rather than offsetLeft on purpose — #grid
     is transform-scaled to the size the user picked, and the scroll this
     is setting is in screen pixels, not in the grid's own. */
  const SCROLL_LEAD = 24;          // a little air before the leading beat

  function followBeatAcross(index) {
    const el = grid.querySelector('.group[data-beat="' + index + '"]');
    if (!el) return;
    const room = stage.scrollWidth - stage.clientWidth;
    if (room <= 1) return;         // the whole piece is already on screen

    const sr = stage.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    const left  = er.left  - sr.left + stage.scrollLeft;
    const right = er.right - sr.left + stage.scrollLeft;

    const windowRight = stage.scrollLeft + stage.clientWidth;
    /* past the right edge, or behind us because the loop came round */
    if (right <= windowRight && left >= stage.scrollLeft) return;

    const want = Math.max(0, Math.min(room, Math.round(left - SCROLL_LEAD)));
    if (Math.abs(want - stage.scrollLeft) < 1) return;
    stage.scrollTo({ left: want, behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  function reduceMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* A single tap on a dot should sound the instrument it belongs to, so
     building a rhythm is audible without pressing play. `cell`: which of
     its sounds (left out, the plain one). */
  function auditionTrack(track, cell) {
    unlockAudio();
    if (!track.muted && trackSounds(track)) {
      playInstrument(track.instrument, 0, trackVolume(track), { tone: toneOf(track.instrument, cell || true).key });
    }
  }


  /* ==================================================================
     BUILDING THE PAGE
     ================================================================== */

  const stage       = document.getElementById('stage');
  const grid        = document.getElementById('grid');
  const gridFit     = document.getElementById('grid-fit');
  const emptyNote   = document.getElementById('empty-note');
  const playButton  = document.getElementById('play-button');

  /* Notes boxes waiting to be engraved once the grid has been measured. */
  let pendingNotation = [];
  /* Bar-line simile marks, placed in the same pass: they sit on the
     notation's own line, which is not known until the grid is measured. */
  let pendingBarMarks = [];
  /* The + and X on the closing bar line. Placed in the same pass and for
     the same reason: they line up with the notes, so they cannot be put
     anywhere until the notes have been measured. */
  let pendingEndMarks = [];

  /* Set by the Music Stand bridge while a pane is being edited, and null
     at every other time. Every edit in this app ends in render(), which
     makes render() the one place the host can be told without a new kind
     of edit being able to forget to say so. */
  let standAfterRender = null;
  /* Set by the Music Stand bridge: told when a badge in a pane is pressed,
     so the mixer and the pane never show two different answers. */
  let standVoiceMuted = null;
  /* Set by the Music Stand bridge: an instrument picture pressed in a
     pane opens the stand's picker, not this app's, so there is one way
     to change an instrument there and it works with editing off. */
  let standPickInstrument = null;

  function icon(path, size) {
    return '<svg viewBox="0 0 24 24" width="' + (size || 15) + '" height="' + (size || 15) + '">'
         + path + '</svg>';
  }

  const ICON_SOUND_ON  = '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>';
  const ICON_SOUND_OFF = '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m17 9 4 6"/><path d="m21 9-4 6"/>';
  const ICON_CLOSE     = '<path d="m7 7 10 10"/><path d="M17 7 7 17"/>';
  const ICON_ADD       = '<path d="M12 5v14"/><path d="M5 12h14"/>';
  const ICON_UP        = '<path d="m6 15 6-6 6 6"/>';
  const ICON_DOWN      = '<path d="m6 9 6 6 6-6"/>';

  function instrumentMeta(id) {
    return VI.INSTRUMENT_MAP[id] || VI.INSTRUMENTS[0];
  }

  /* ---- who is muted -------------------------------------------------
     Standalone, a track's mute is part of the piece and is saved with it.
     In a pane it is not: the Music Stand owns the mutes, because its
     mixer is already showing an answer and the ostinato on the stand is
     a performance rather than a file. So the badge in a pane reads and
     writes the stand's mute, and the piece is left exactly as it was —
     muting there never counts as an edit. The stand seeds itself from
     the piece's own mutes when it opens one, so the two still agree. */
  const hostMutes = {};

  function trackMuted(track, trackIndex) {
    return EMBEDDED ? !!hostMutes[trackIndex] : !!track.muted;
  }

  /* A piece arriving in a pane brings its own mutes with it: they are the
     answer until the stand says otherwise, and the stand reads them back
     out of info() to start its mixer from the same place. */
  function seedHostMutes() {
    if (!EMBEDDED) return;
    Object.keys(hostMutes).forEach(k => { delete hostMutes[k]; });
    song.tracks.forEach((t, i) => { if (t.muted) hostMutes[i] = true; });
  }
  function instrumentImage(id) {
    if (typeof INSTRUMENT_ICONS !== 'undefined' && INSTRUMENT_ICONS[id]) {
      return INSTRUMENT_ICONS[id];
    }
    return 'lib/instruments/' + instrumentMeta(id).image;
  }

  function render() {
    /* An edit made mid-playback rebuilds the page under the music. The beat
       that is sounding has to be lit again afterwards or the marker blinks
       out until the next beat comes round. */
    const wasLit = isPlaying ? litBeat : -1;
    aheadOfRedraw('score');

    grid.innerHTML = '';
    pendingNotation = [];
    pendingBarMarks = [];
    pendingEndMarks = [];
    litBeat = -1;
    conformAllTracks();

    emptyNote.hidden = song.tracks.length > 0;
    if (!emptyNote.hidden) {
      emptyNote.innerHTML = canAddTracks()
        ? 'No instruments yet — press <b>Add</b> below to start building.'
        : 'No instruments left.' + (libraryMode() !== 'none' ? ' <b>Start again</b> in the Library brings them back.' : '');
    }

    /* Systems are the whole score over again, a few bars at a time, the
       way a printed score runs a line across the page and starts another
       underneath — instrument column and all, because a line of music
       nobody can put a name to is no use. Every other layout is one
       block holding every bar, and the window on to it does the rest.
       Pages counts blocks too, but must not be built in them: cut up
       here, its pages were stacked down the screen like Lines, and the
       window could only ever find the first one. */
    const blocks = isSystems() ? blockRanges() : [[0, song.measures]];
    // more than one line: each on its own colour (see A SYSTEM in the stylesheet)
    grid.classList.toggle('lined', blocks.length > 1);
    blocks.forEach(([from, to], i) => {
      const host = isSystems() ? document.createElement('div') : grid;
      if (host !== grid) {
        host.className = 'system tone-' + (i % LINE_TONES);
        host.dataset.system = String(i);
      }
      host.appendChild(buildRuler(from, to));
      song.tracks.forEach((track, index) => host.appendChild(buildTrack(track, index, from, to)));
      if (host !== grid) grid.appendChild(host);
    });
    /* Room for another instrument is a question about the score, so it is
       asked again every time the score is rebuilt rather than only when
       the policy changes. */
    if (canAddTracks() && song.tracks.length < maxTracksAllowed()) {
      grid.appendChild(buildAddTrackRow());
    }

    syncHeadColumn();
    layoutAndEngrave();
    applyFit();
    if (wasLit >= 0 && wasLit < totalBeats()) highlightBeat(wasLit);
    // a note being written keeps its box through the redraw (EDITING A SYLLABLE)
    if (wordEdit && !mountWordInput()) dismissWordEdit();
    scheduleAutosave();
    if (standAfterRender) standAfterRender();
  }

  /* One line drawn again, the rest of the page left standing (2026-12-27,
     bug 22): for an edit to the beats, joins or words of one track and
     nothing else. A tap used to draw all of it again, and on a slow computer
     the music had to wait for that.

     What comes out is what render() would have made. Whatever reaches past
     the line is looked at first, and anything unusual goes to render():
     • a beat is as wide as the hungriest track needs, so where a width has
       changed, that beat is widened in every line and the notes over it are
       engraved again (layoutAndEngrave);
     • a tuplet number coming or going makes every line taller or lower, and
       a line that starts or stops speaking gets a row of words: render(). */
  function renderLine(track) {
    const index = song.tracks.indexOf(track);
    const rows = index === -1 ? [] : [...grid.querySelectorAll('.track[data-track="' + index + '"]')];
    const blocks = isSystems() ? blockRanges() : [[0, song.measures]];
    if (!drawn || (wordEdit && wordEdit.track !== track) || rows.length !== blocks.length
        || drawn.beats !== totalBeats() || drawn.tracks.length !== song.tracks.length
        || drawn.tracks.some((t, i) => t !== song.tracks[i])
        || rows[0].classList.contains('speaks') !== speechFor(track)
        || drawn.sizeH !== noteBoxHeight()) {        // (a small screen has smaller notes: it may have been turned since)
      render();
      return;
    }
    conformTrack(track);
    aheadOfRedraw('line');
    pendingNotation = [];
    pendingBarMarks = [];
    pendingEndMarks = [];
    const bodies = blocks.map(([from, to]) => buildTrackBody(track, index, from, to));
    if (notesRoom(boxesNow(index)) !== drawn.extra) {
      render();
      return;
    }
    rows.forEach((row, i) => {
      const was = row.querySelector('.track-body'), body = bodies[i];
      // the page it is turned to (applyLayout)
      body.style.width = was.style.width;
      body.firstElementChild.style.transform = was.firstElementChild.style.transform;
      was.replaceWith(body);
      if (litBeat >= 0) {        // (in the Music Stand too, which lights the beats itself)
        body.querySelectorAll('.group[data-beat="' + litBeat + '"] > .dots, .group[data-beat="' + litBeat + '"] > .notes-box')
          .forEach(el => el.classList.add('playing'));
      }
    });
    if (layoutAndEngrave(index)) applyFit();
    if (wordEdit && !mountWordInput()) dismissWordEdit();
    scheduleAutosave();
    if (standAfterRender) standAfterRender();
  }

  /* The instrument column is as wide as the widest head needs to be — a
     long instrument name can push it past the width CSS asked for. The ruler has nothing in its own head
     to push it, so it has to be told. Measuring from the stylesheet's
     value each time keeps this from ratcheting upward. */
  function syncHeadColumn() {
    grid.style.removeProperty('--head-w');
    let widest = 0;
    grid.querySelectorAll('.track-head').forEach(h => {
      if (h.offsetWidth > widest) widest = h.offsetWidth;
    });
    if (widest) grid.style.setProperty('--head-w', widest + 'px');
  }

  function buildRuler(from, to) {
    from = from || 0;
    if (to == null) to = song.measures;
    const row = document.createElement('div');
    row.className = 'ruler';

    const head = document.createElement('div');
    head.className = 'ruler-head';
    /* Which section this is, in the corner over the instruments — empty
       space until now, and the one place a room reading the board can
       see it without anything else being added (SECTIONS). Once, over
       the first line. */
    if (sectionCount() > 1 && from === 0) {
      const label = document.createElement('span');
      label.className = 'ruler-section';
      label.textContent = 'Section ' + (song.section + 1);
      head.appendChild(label);
    }
    row.appendChild(head);

    const body = document.createElement('div');
    body.className = 'ruler-body';
    const inner = document.createElement('div');
    inner.className = 'ruler-inner';
    body.appendChild(inner);

    const perMeasure = beatsPerMeasure();
    for (let m = from; m < to; m++) {
      const measure = document.createElement('div');
      measure.className = 'ruler-measure';

      const number = document.createElement('span');
      number.className = 'ruler-measure-number';
      number.textContent = String(m + 1);
      measure.appendChild(number);

      for (let b = 0; b < perMeasure; b++) {
        const beatIndex = m * perMeasure + b;
        const cell = document.createElement('div');
        cell.className = 'ruler-beat';
        cell.dataset.beat = String(beatIndex);
        cell.textContent = String(b + 1);
        measure.appendChild(cell);
      }
      inner.appendChild(measure);
      inner.appendChild(dividerSpacer(m === song.measures - 1));
    }

    row.appendChild(body);
    return row;
  }

  /* The ruler has no bar lines of its own, but it has to step over the
     space they take in the tracks below or the numbers drift left. */
  function dividerSpacer(isFinal) {
    const gap = document.createElement('div');
    gap.className = 'ruler-gap';
    gap.style.setProperty('--divider-w', (isFinal ? 19 : 14) + 'px');
    return gap;
  }

  function buildTrack(track, trackIndex, from, to) {
    from = from || 0;
    if (to == null) to = song.measures;
    const row = document.createElement('div');
    row.className = 'track' + (trackMuted(track, trackIndex) ? ' muted' : '')
      + (speechFor(track) ? ' speaks' : '');
    row.dataset.track = String(trackIndex);

    row.appendChild(buildTrackHead(track, trackIndex));
    row.appendChild(buildTrackBody(track, trackIndex, from, to));
    return row;
  }

  // the bars of one line, from bar `from` up to bar `to`
  function buildTrackBody(track, trackIndex, from, to) {
    const speech = speechFor(track);
    const body = document.createElement('div');
    body.className = 'track-body';
    const inner = document.createElement('div');
    inner.className = 'body-inner';
    body.appendChild(inner);

    /* Worked out once for the whole track: every beat needs to know which
       group it belongs to, and only the first beat of a group carries the
       notation for it. */
    const groupOf = [];
    trackGroups(track).forEach(group => {
      const colours = groupColours(track, group);
      /* the run's slots that a word from an earlier beat reads on over —
         marked by buildSpeech as the beats are built, left to right */
      const carried = [];
      let at = 0;
      for (let b = group.start; b <= group.end; b++) {
        const slots = track.beats[b].slots;
        groupOf[b] = { group: group, colours: colours, offset: at, speech: speech, carried: carried };
        at += slots;
      }
    });
    // which note of the line each slot is, for what is said under it
    const notes = speech ? notesOfLine(track, groupOf) : null;

    const perMeasure = beatsPerMeasure();
    /* Kept by measure number, not by position in this block, so every
       lookup below reads the same whether the score is in one piece or
       cut into systems. */
    const measureEls = [], dividerEls = [];
    for (let m = from; m < to; m++) {
      const measure = document.createElement('div');
      measure.className = 'measure';
      measure.dataset.measure = String(m);
      for (let b = 0; b < perMeasure; b++) {
        const beatIndex = m * perMeasure + b;
        measure.appendChild(buildBeat(track, beatIndex, groupOf[beatIndex], notes && notes[beatIndex]));
      }
      inner.appendChild(measure);
      measureEls[m] = measure;

      const bar = document.createElement('div');
      /* The piece's closing line is the piece's, wherever it falls; a
         system that ends mid-piece closes with an ordinary bar line. */
      bar.className = m === song.measures - 1 ? 'final-divider' : 'measure-divider';
      inner.appendChild(bar);
      dividerEls[m] = bar;
    }

    /* How long the piece is belongs to the piece, not to one drum, so the
       pair that changes it is drawn once — on the top line's closing bar
       line, where a reader's eye already goes to find the end. The stepper
       in the toolbar says the same thing in words; this is the same
       control where the music is. Rhythm Poetry carries the identical
       pair on its final bar line. */
    if (trackIndex === 0 && to === song.measures) {
      const closing = dividerEls[song.measures - 1];
      const last = measureEls[song.measures - 1];
      const offer = [];
      if (canAddMeasures() && song.measures < maxMeasuresAllowed()) offer.push('add');
      if (canRemoveMeasures() && song.measures > 1) offer.push('cut');
      offer.forEach(kind => {
        const btn = buildLengthButton(kind);
        closing.appendChild(btn);
        pendingEndMarks.push({ btn: btn, divider: closing, measure: last, row: kind });
      });
    }

    /* The bar-line marks, once both bars either side of a line exist —
       and both in this block: a mark copies the bar before it across the
       line it sits on, and there is no line to sit on between systems. */
    if (rhythmEditable()) {
      for (let m = Math.max(1, from + 1); m < to; m++) {
        if (!repeatableMeasure(track, m)) continue;
        const divider = dividerEls[m - 1];
        const emptyBar = measureEls[m];
        const btn = buildMeasureRepeatButton(track, m);
        btn.addEventListener('mouseenter', () => emptyBar.classList.add('repeat-preview'));
        btn.addEventListener('mouseleave', () => emptyBar.classList.remove('repeat-preview'));
        btn.addEventListener('focus', () => emptyBar.classList.add('repeat-preview'));
        btn.addEventListener('blur', () => emptyBar.classList.remove('repeat-preview'));
        divider.appendChild(btn);
        pendingBarMarks.push({ btn: btn, divider: divider, measure: emptyBar });
      }
    }
    return body;
  }

  function buildTrackHead(track, trackIndex) {
    const head = document.createElement('div');
    head.className = 'track-head';

    const meta = instrumentMeta(track.instrument);

    /* The picture carries the row, and mute rides on its corner the way a
       badge rides on an app icon — it belongs to this instrument, so it is
       drawn on it rather than filed underneath with the name. A button
       cannot be nested inside a button, hence the slot around the two. */
    const slot = document.createElement('div');
    slot.className = 'instrument-slot';

    const pick = document.createElement('button');
    pick.className = 'instrument-btn';
    pick.title = 'Change instrument';
    const img = document.createElement('img');
    img.src = instrumentImage(track.instrument);
    img.alt = meta.alt;
    pick.appendChild(img);
    if (instrumentsEditable()) {
      pick.addEventListener('click', () => {
        if (EMBEDDED) {
          if (typeof standPickInstrument === 'function') standPickInstrument(trackIndex);
          return;
        }
        openInstrumentSheet(trackIndex);
      });
    } else {
      pick.classList.add('fixed');
      pick.title = meta.label;
    }

    const muted = trackMuted(track, trackIndex);
    const mute = document.createElement('button');
    mute.className = 'mini-btn mute-badge' + (muted ? ' muted' : '');
    mute.title = muted ? 'Unmute' : 'Mute';
    mute.setAttribute('aria-label', (muted ? 'Unmute ' : 'Mute ') + meta.label);
    mute.innerHTML = icon(muted ? ICON_SOUND_OFF : ICON_SOUND_ON);
    mute.addEventListener('click', () => {
      if (EMBEDDED) {
        hostMutes[trackIndex] = !muted;
        showMuted(track, trackIndex);
        if (typeof standVoiceMuted === 'function') standVoiceMuted(trackIndex, !muted);
        return;
      }
      track.muted = !track.muted;
      if (isPlaying) resyncPlayback();   // rebuild the loop without it, in place
      showMuted(track, trackIndex);
    });

    slot.appendChild(pick);
    slot.appendChild(mute);

    /* Removing and reordering ride on the picture too, and only come up
       while the pointer is on it: the × on the top corner, the arrows
       floating on the left edge. Both change which instruments are on
       the page, so both go when that is the thing the lesson has fixed.
       Mute does not, and stays: hearing one line on its own is how a
       class reads a score. */
    if (instrumentsEditable()) {
      const remove = document.createElement('button');
      remove.className = 'remove-badge';
      remove.title = 'Remove this instrument';
      remove.setAttribute('aria-label', 'Remove ' + meta.label);
      remove.innerHTML = icon(ICON_CLOSE);
      remove.addEventListener('click', () => removeTrack(trackIndex));
      slot.appendChild(remove);
      if (song.tracks.length > 1) slot.appendChild(buildTrackOrderControls(trackIndex));
    }

    /* With nothing else on its line, the name sits straight under the
       middle of the picture. */
    const name = document.createElement('div');
    name.className = 'track-name';
    name.textContent = meta.label;
    name.title = meta.label;

    head.appendChild(slot);
    head.appendChild(name);
    return head;
  }

  /* Muted or not is the line greyed out and the badge on its picture: the
     notes stay as they are drawn, in every block. */
  function showMuted(track, trackIndex) {
    aheadOfRedraw('line');
    grid.querySelectorAll('.track[data-track="' + trackIndex + '"]').forEach(row => {
      row.classList.toggle('muted', trackMuted(track, trackIndex));
      row.querySelector('.track-head').replaceWith(buildTrackHead(track, trackIndex));
    });
    scheduleAutosave();
    if (standAfterRender) standAfterRender();
  }

  /* Moving an instrument up or down the score.

     An arrow up over an arrow down, in one small pill floating on the
     left edge of the picture. It is kept out of the way until it is
     wanted — it only comes up when the pointer is on that picture (or an
     arrow has the keyboard focus). Ten rows of permanent arrows would be
     a wall of chevrons on a page whose whole point is the rhythm. Being
     laid over the picture rather than beside it, revealing it cannot
     shift the row or widen the instrument column.

     A board has no pointer to hover with, so on a coarse pointer they are
     simply always there — see the media query in the stylesheet. */
  function buildTrackOrderControls(trackIndex) {
    const wrap = document.createElement('div');
    wrap.className = 'track-move';

    const up = document.createElement('button');
    up.className = 'move-btn';
    up.disabled = trackIndex === 0;
    up.title = 'Move this instrument up';
    up.setAttribute('aria-label', 'Move this instrument up');
    up.innerHTML = icon(ICON_UP, 15);
    up.addEventListener('click', () => moveTrack(trackIndex, -1));

    const down = document.createElement('button');
    down.className = 'move-btn';
    down.disabled = trackIndex >= song.tracks.length - 1;
    down.title = 'Move this instrument down';
    down.setAttribute('aria-label', 'Move this instrument down');
    down.innerHTML = icon(ICON_DOWN, 15);
    down.addEventListener('click', () => moveTrack(trackIndex, 1));

    wrap.appendChild(up);
    wrap.appendChild(down);
    return wrap;
  }

  /* Adding an instrument, from under the last one — where the new one is
     going to appear. It sits in the instrument column like one more head,
     but only a short one, so it does not cost the score much of its
     height. After the last line in Lines, not under every one: one
     button, at the end of the score. */
  function buildAddTrackRow() {
    const row = document.createElement('div');
    row.className = 'add-track-row';

    const cell = document.createElement('div');
    cell.className = 'add-track-cell';

    const btn = document.createElement('button');
    btn.className = 'add-track-btn';
    btn.title = 'Add another instrument';
    btn.setAttribute('aria-label', 'Add an instrument');
    btn.innerHTML = icon(ICON_ADD, 18) + '<span>Add</span>';
    btn.addEventListener('click', addTrack);

    cell.appendChild(btn);
    row.appendChild(cell);
    return row;
  }

  function buildBeat(track, beatIndex, membership, noteOf) {
    const beat = track.beats[beatIndex];
    const { group, colours, offset } = membership;
    const mine = colours.slice(offset, offset + beat.slots);

    const el = document.createElement('div');
    el.className = 'group';
    el.dataset.beat = String(beatIndex);
    el.style.setProperty('--slots', String(beat.slots));

    /* ---- the dots ----
       In EASY the dots are still laid out, only unseen: the notation is
       placed on their centres, so they are what keeps it on its grid. The
       coloured circles sit over the same pill. */
    const easy = easyOn();
    const dots = document.createElement('div');
    dots.className = 'dots'
      + (group.span > 1 ? ' linked' : '')
      + (easy ? ' easy' : '')
      + (view.showDots ? '' : ' dots-hidden');

    if (rhythmEditable() && !easy) dots.appendChild(buildSubdivisionControls(track, beatIndex));

    for (let i = 0; i < beat.slots; i++) {
      const dot = document.createElement('div');
      dot.className = 'dot ' + mine[i];
      if (mine[i] === 'active') {
        const tone = toneOf(track.instrument, beat.cells[i]);
        if (tone.key.indexOf('q') !== -1) dot.classList.add('soft');       // a smaller dot: a softer sound
        if (tone.key.indexOf('c') !== -1) dot.classList.add('other');      // another colour: another sound as strong
        if (tone.name) dot.title = tone.name;
      }
      if (rhythmEditable() && !easy) {
        dot.addEventListener('click', () => tapDot(track, beatIndex, i));
      } else {
        dot.classList.add('fixed');
      }
      dots.appendChild(dot);
    }
    if (easy) dots.appendChild(buildEasyRow(track, beatIndex, group));
    el.appendChild(dots);

    /* No chains in EASY: the circles make and break joins themselves. */
    if (view.showDots && !easy && rhythmEditable() && joinButtonOffered(track, beatIndex)) {
      el.appendChild(buildLinkButton(track, beatIndex));
    }

    /* ---- the notation, drawn after the grid is measured ----
       A joined run is engraved once, in its first beat's box, and spills
       sideways over the beats it covers; the rest keep an empty box so the
       syllables below them stay on the same baseline. */
    const notes = document.createElement('div');
    notes.className = 'notes-box';
    if (group.start === beatIndex) {
      notes._slotMap = groupSlotMap(track, group, colours);
      notes.dataset.span = String(group.span);
      pendingNotation.push(notes);
    }
    const isQuarterRestBeat = group.span === 1 && !beat.cells.some(Boolean);
    const repeatable = (isQuarterRestBeat && rhythmEditable())
      ? repeatableGroup(track, beatIndex) : null;
    if (repeatable) {
      notes.appendChild(buildBeatRepeatButton(track, beatIndex, repeatable.span));
    }
    el.appendChild(notes);

    /* ---- what it is called, or what it says ---- */
    if (membership.speech) el.appendChild(buildSpeech(track, beat, mine, noteOf, membership));

    return el;
  }

  /* Tapping a dot asks for one slot to change.

     Inside a joined run the answer is always yes. An O there is the
     sound carrying on rather than a rest, so asking whether the beat's
     shape is in the single-beat vocabulary would be answering a
     different question entirely — the run is governed by how far a join
     may reach, and that was settled when the chain went on.

     Everywhere else the vocabulary decides, and a shape it does not hold
     moves on to the next one it does. A tap that visibly does nothing is
     the one thing that would make a narrowed app feel broken rather than
     simple.

     A dot that already sounds goes through the instrument's other sounds
     first, and only then goes silent: hard, soft, off, and on the tabla
     Ghe, Na, Te, Tun, off, the order of the Virtual Drum Rack's lines
     (HARD AND SOFT). That never changes the beat's shape, so the
     vocabulary has nothing to say about it. */
  function tapDot(track, beatIndex, slot) {
    const beat = track.beats[beatIndex];
    const was = Number(beat.cells[slot]);          // 0 silent, 1 hard, 2 soft …

    if (was && layout.tones !== false && was < tonesFor(track.instrument).length) {
      beat.cells[slot] = was + 1;
      auditionTrack(track, beat.cells[slot]);
      if (isPlaying) resyncPlayback();
      renderLine(track);
      return;
    }

    const before = flagsToPattern(beat.cells);

    const proposed = beat.cells.slice();
    proposed[slot] = !proposed[slot];

    const inRun = linkGroup(track, beatIndex).span > 1;
    beat.cells = inRun ? proposed : keepTones(resolveCell(beat.cells, proposed, beat.slots), beat.cells);

    const changed = flagsToPattern(beat.cells) !== before;
    if (changed && beat.cells.some(Boolean)) auditionTrack(track, beat.cells[slot]);
    if (isPlaying) resyncPlayback();
    renderLine(track);
  }

  /* ---- EASY ----------------------------------------------------------
     The circles write whole shapes, but what is stored is exactly what
     the dots would have stored — slots, cells and joins — so the notation,
     playback, sharing and the Music Stand need to know nothing about it,
     and a piece written in EASY opens in the ordinary dots as the same
     rhythm. */

  /* This family's circles, in colour order. */
  function easySet(fam) {
    fam = fam || familyOf();
    return layout.easy[fam].map(id => easyChoice(fam, id)).filter(Boolean);
  }

  /* Can a choice this many beats long start here? It has to stay inside
     the bar — a join never crosses a bar line — and start where that note
     normally starts: a half note on 1 or 3 in 4/4, a whole note on 1. A
     bar that does not divide by the note's length (a half in 3/4, a
     dotted half in 4/4) takes it wherever it fits. */
  function easyFits(beatIndex, span) {
    if (span <= 1) return true;
    const per = beatsPerMeasure();
    const offset = beatIndex % per;
    if (offset + span > per || beatIndex + span > totalBeats()) return false;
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

  /* Which circle this group is, as an index into easySet(), or -1. */
  function easyLit(track, group) {
    const beats = [];
    for (let b = group.start; b <= group.end; b++) beats.push(track.beats[b]);
    const key = easyKey(beats);
    return easySet().findIndex(c => easyChoiceKey(c) === key);
  }

  /* A tap on a circle. The lit one goes silent — the same length of rest,
     so a half note becomes a half rest. Any other writes its rhythm here,
     taking apart whatever joins it lands across: a half note losing its
     second beat becomes a quarter, and a beat freed from under a longer
     note is left as a rest. */
  function easyTap(track, beatIndex, choice) {
    if (!rhythmEditable()) return;
    if (!track.links) track.links = {};
    const group = linkGroup(track, beatIndex);
    const lit = group.start === beatIndex
      && easyKey(track.beats.slice(group.start, group.end + 1)) === easyChoiceKey(choice);

    if (lit) {
      for (let b = group.start; b <= group.end; b++) {
        track.beats[b].cells = track.beats[b].cells.map(() => false);
      }
    } else {
      const span = choice.beats.length;
      if (!easyFits(beatIndex, span)) return;
      for (let b = beatIndex; b < beatIndex + span; b++) {
        const g = linkGroup(track, b);
        for (let j = g.start; j < g.end; j++) delete track.links[j];
      }
      choice.beats.forEach((pattern, k) => {
        track.beats[beatIndex + k] = makeBeat(pattern.length, patternToFlags(pattern));
      });
      for (let k = 0; k < span - 1; k++) track.links[beatIndex + k] = true;
      if (choice.beats.some(p => p.indexOf('X') !== -1)) auditionTrack(track);
    }

    if (isPlaying) resyncPlayback();
    renderLine(track);
  }

  /* The circles a beat offers. Every track offers the same ones at the
     same beat, which is what lets the beat's width be settled per beat. */
  function easyChoicesAt(beatIndex) {
    return easySet().filter(c => easyFits(beatIndex, c.beats.length));
  }

  function buildEasyRow(track, beatIndex, group) {
    const row = document.createElement('div');
    row.className = 'easy-row';
    const set = easySet();
    const lit = easyLit(track, group);

    /* A beat under a note that started earlier shows it is taken: the
       row is washed in that note's colour. Its circles still work, and
       tapping one cuts the long note short. */
    if (group.start !== beatIndex) {
      row.classList.add('held');
      if (lit >= 0) row.style.setProperty('--held', EASY_COLOURS[lit]);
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
      btn.addEventListener('click', e => {
        e.stopPropagation();
        easyTap(track, beatIndex, choice);
      });
      row.appendChild(btn);
    });
    return row;
  }

  /* How wide a row of n circles is, border to border — read off the
     same --dot the stylesheet draws them at, so the two cannot disagree. */
  const EASY_GAP = 6;
  const EASY_PAD = 8;
  function easyRowWidth(n) {
    if (!n) return 0;
    const dot = parseFloat(getComputedStyle(grid).getPropertyValue('--dot')) || 22;
    return n * dot + (n - 1) * EASY_GAP + EASY_PAD * 2 + BORDER_PAD;
  }

  /* The chain between this beat and the next is offered while joining
     them would make a run the layout still allows — and always while
     they are already joined, so a run the settings have since outgrown
     can still be taken apart rather than being stranded on the page. */
  function joinButtonOffered(track, leftBeatIndex) {
    if (!canLinkBeats(leftBeatIndex)) return false;
    if (isLinked(track, leftBeatIndex)) return true;
    if (!linkingOffered()) return false;
    const left = linkGroup(track, leftBeatIndex);
    const right = linkGroup(track, leftBeatIndex + 1);
    return (left.span + right.span) <= joinCap();
  }

  /* Is anything said under this line? The counting syllables, if they
     are on; and a line with words of its own shows those whether or not
     — unless they have been put away in View. */
  function speechFor(track) {
    return !!view.showSyllables || (view.showWords !== false && trackHasWords(track));
  }

  /* Which note of the line each slot starts, per beat: the note's index
     where a note starts, -1 anywhere else. Read off the same colours the
     dots and the notation are drawn from, so a word can never sit under a
     held note or a rest. Counted from the first beat of the piece, so in
     Lines the words carry on from the block before. */
  function notesOfLine(track, groupOf) {
    const out = [];
    let k = 0;
    for (let b = 0; b < totalBeats(); b++) {
      const m = groupOf[b];
      if (!m) continue;
      const slots = track.beats[b].slots;
      out[b] = m.colours.slice(m.offset, m.offset + slots)
        .map(role => role === 'active' ? k++ : -1);
    }
    return out;
  }

  // How many notes the line starts, across the whole piece.
  function notesOnLine(track) {
    let n = 0;
    trackGroups(track).forEach(g => {
      groupColours(track, g).forEach(role => { if (role === 'active') n++; });
    });
    return n;
  }

  /* One beat of what is said under a line.

     Syllables are read beat by beat even inside a joined run: the run
     changes how long a note lasts, not what the beat is counted as. A
     slot the run is holding through, or resting on, prints a dash.

     A word of the line's own may run on over the slots its note holds —
     "sleep" on a quarter note has the whole beat — so it spans to the
     next note in the beat. It still starts under its own notehead: a
     short word is centred on it, a long one reads on to the right, the
     way words are set under a song. The beat only widens when a word will
     not fit the room it has (layoutAndEngrave reads data-span).

     A note held over the beat line takes its word with it. A whole note's
     word has the whole bar to read on into — Fruit Rhythms' Ba-ha hon-ey
     is no reason to stretch the bar — so data-span counts every slot the
     note still holds in the beats after, and those slots print nothing
     rather than a dash for the word to run into. */
  function buildSpeech(track, beat, colours, notes, membership) {
    const row = document.createElement('div');
    row.className = 'words';
    const count = !!view.showSyllables;
    const own = view.showWords !== false;
    const spoken = count ? getChantText(beat.cells, view.syllableSystem, beat.slots) : [];
    // where a held note is named by how long it lasts (Fruit Rhythms' Orange)
    const longAt = [];
    if (count && membership && membership.group.span > 1) {
      colours.forEach((c, i) => {
        if (c !== 'active') return;
        const long = speechForLongNote(track, membership.group, membership.colours,
          membership.offset + i, view.syllableSystem);
        if (long) { spoken[i] = long; longAt[i] = true; }
      });
    }
    const run = membership ? membership.colours : colours;
    const offset = membership ? membership.offset : 0;
    const carried = membership ? membership.carried : [];

    let i = 0;
    while (i < colours.length) {
      const container = document.createElement('div');
      container.className = 'word-container';
      const note = colours[i] === 'active' && notes ? notes[i] : -1;
      const custom = note >= 0 && own ? ((track.words && track.words[note]) || '') : '';
      const carries = !!custom || !!longAt[i];
      let span = 1;
      if (carries) {
        while (i + span < colours.length && colours[i + span] !== 'active') span++;
        container.style.gridColumn = 'span ' + span;
      }
      container.style.setProperty('--span', String(span));
      if (note >= 0) container.dataset.note = String(note);

      /* the room the word has: this beat up to the next note, and on past
         the beat line for as long as the note is still held there */
      let reach = span;
      if (carries && i + span === colours.length) {
        for (let k = offset + colours.length; k < run.length && run[k] === 'sustain'; k++) {
          carried[k] = true;
          reach++;
        }
      }

      const quiet = note < 0 && carried[offset + i];
      const text = custom || (count && !quiet ? (note >= 0 ? (spoken[i] || '-') : '-') : '');
      const box = document.createElement('span');
      box.className = 'word-box';
      const word = document.createElement('span');
      word.className = 'word' + (text === '-' ? ' rest' : '') + (custom ? ' own' : '');
      word.dataset.span = String(reach);
      word.textContent = text;
      box.appendChild(word);
      container.appendChild(box);
      row.appendChild(container);
      i += span;
    }

    if (wordsEditable()) {
      row.classList.add('editable');
      row.title = 'Double-click a syllable to change it';
      row.addEventListener('dblclick', e => {
        if (document.body.classList.contains('present-mode')) return;
        if (performance.now() - wordTapAt < 600) return;     // a double tap opened it already
        const cell = e.target.closest('[data-note]');
        if (!cell) return;
        e.preventDefault();
        startWordEdit(track, Number(cell.dataset.note));
      });
      row.addEventListener('pointerup', e => onSpeechTap(e, track));
    }
    return row;
  }

  /* A double tap on a syllable, for a finger or a pen. An iPad sends no
     dblclick for touches (Song Writer 2.0 found the same), so two taps on
     the same note, close in time and place, open its word here — inside
     the tap itself, so a tablet brings its keyboard up. The mouse keeps
     the real dblclick, and a dblclick the browser sends as well is not
     acted on twice. */
  let lastWordTap = null;   // { track, note, t, x, y }
  let wordTapAt = 0;        // when a double tap last opened a word
  function onSpeechTap(e, track) {
    if (e.pointerType === 'mouse' || document.body.classList.contains('present-mode')) return;
    const cell = e.target.closest('[data-note]');
    if (!cell) { lastWordTap = null; return; }
    const note = Number(cell.dataset.note), now = performance.now(), t = lastWordTap;
    if (t && t.track === track && t.note === note && now - t.t < 420 && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 28) {
      lastWordTap = null;
      wordTapAt = now;
      e.preventDefault();
      startWordEdit(track, note);
    } else {
      lastWordTap = { track, note, t: now, x: e.clientX, y: e.clientY };
    }
  }

  /* Words are written wherever the rhythm is: a lesson that has fixed the
     rhythm has fixed what it says, and the Music Stand edits on the score
     alone. */
  function wordsEditable() { return !EMBEDDED && rhythmEditable(); }

  /* The chain between one beat and the next. Joining is what puts a half
     note, a dotted half or a whole note within reach — no single beat can
     hold one. */
  const ICON_LINK = '<path d="M9.5 14.5 14.5 9.5"/>'
    + '<path d="M11 7.5 12.4 6a3.6 3.6 0 0 1 5.1 5.1L16 12.6"/>'
    + '<path d="M13 16.5 11.6 18a3.6 3.6 0 0 1-5.1-5.1L8 11.4"/>';

  function buildLinkButton(track, leftBeatIndex) {
    const on = isLinked(track, leftBeatIndex);
    const btn = document.createElement('button');
    btn.className = 'beat-link-btn' + (on ? ' active' : '');
    btn.title = on ? 'Let these two beats read separately'
                   : 'Join these two beats — for half and whole notes';
    btn.innerHTML = icon(ICON_LINK, 14);
    btn.addEventListener('click', () => {
      toggleLink(track, leftBeatIndex);
      if (isPlaying) resyncPlayback();
      renderLine(track);
    });
    return btn;
  }

  /* The beat-repeat simile mark quick-copy for quarter rests. Copies the
     rhythm that comes before an empty beat into it — the whole of it, run
     and all, not just the beat next door; see repeatableGroup below.

     It is written the way a copyist writes it: hovering the rest swaps the
     rest itself for a simile mark in the same ink, so the beat shows what it
     would say if you clicked. Nothing new appears beside the notation and
     nothing is coloured in — the rest is simply standing in for the mark it
     is about to become.

     Drawn rather than taken from the glyph table: SMuFL's repeat1Bar is not
     in the vendored Leland subset, and the mark is two dots and a slash. The
     path is written in staff spaces about its own centre, so the viewBox can
     be scaled straight off RN.staffSpace() and the mark stays in proportion
     with the notes at any fit. Vertical ends on the slash, not round caps —
     that is what makes it read as engraved rather than as an icon. */
  const SIMILE_VIEWBOX = '-1 -1.1 2 2.2';
  const ICON_SIMILE =
      '<path class="simile-slash" d="M-0.72 0.98 L-0.26 0.98 L0.72 -0.98 L0.26 -0.98 Z"/>'
    + '<circle class="simile-dot" cx="-0.58" cy="-0.62" r="0.24"/>'
    + '<circle class="simile-dot" cx="0.58" cy="0.62" r="0.24"/>';

  /* What the mark would copy, and whether there is room to put it.

     The rhythm before a beat is not always one beat long. A half note, a
     dotted half or a whole note is a run of joined beats, and copying only
     the last beat of one copies the tail of a sound rather than the sound
     itself — which is why the mark used to turn a half note into a quarter.
     So the source is the whole group ending at the beat before this one,
     and the copy needs as many beats as that group covers.

     Room means three things: the beats exist, they are all still empty, and
     they are all in this bar — a join never reaches over a bar line, so a
     run that would straddle one cannot be written. When there is no room
     no mark appears at all. A half note with a single beat left in the bar
     simply does not offer one, which is the answer a copyist would give.

     Returns the source group, or null when there is nothing to offer. */
  function repeatableGroup(track, targetBeatIndex) {
    if (targetBeatIndex <= 0 || targetBeatIndex >= totalBeats()) return null;

    const source = linkGroup(track, targetBeatIndex - 1);

    let sounds = false;
    for (let b = source.start; b <= source.end; b++) {
      if (track.beats[b] && track.beats[b].cells.some(Boolean)) sounds = true;
    }
    if (!sounds) return null;                 // a rest has nothing to repeat

    /* A run the layout would no longer let anyone build is not a run the
       mark may write either. It stays on the page where it already is;
       it just cannot be copied into a fresh beat. */
    if (source.span > joinCap()) return null;

    const last = targetBeatIndex + source.span - 1;
    if (last >= totalBeats()) return null;

    const per = beatsPerMeasure();
    if (Math.floor(last / per) !== Math.floor(targetBeatIndex / per)) return null;

    for (let b = targetBeatIndex; b <= last; b++) {
      const beat = track.beats[b];
      if (!beat || beat.cells.some(Boolean)) return null;
      if (linkGroup(track, b).span !== 1) return null;   // already in a run
    }
    return source;
  }

  function duplicateBeat(track, targetBeatIndex) {
    if (!rhythmEditable()) return;
    const source = repeatableGroup(track, targetBeatIndex);
    if (!source) return;
    if (!track.links) track.links = {};

    /* Beat by beat, because each beat in a run keeps its own division —
       that is what lets one span hold a half note and the next a beat of
       sixteenths — and then the joins go back on, so the copy reads as the
       note it came from rather than as the beats it is made of. */
    for (let k = 0; k < source.span; k++) {
      const from = track.beats[source.start + k];
      track.beats[targetBeatIndex + k] = { slots: from.slots, cells: from.cells.slice() };
      delete track.links[targetBeatIndex + k];
    }
    for (let k = 0; k < source.span - 1; k++) {
      track.links[targetBeatIndex + k] = true;
    }

    auditionTrack(track);
    if (isPlaying) resyncPlayback();
    renderLine(track);
  }

  /* The same idea a bar at a time. A copyist writes the mark on the bar
     line when a whole bar repeats, so that is where this one lives: on
     the line between a bar that says something and a bar that is silent.

     It is offered per instrument, exactly as the beat mark is — each line
     has its own bar line and answers for its own bar. The rules are the
     beat mark's rules, read over a whole bar: the bar before must sound,
     this bar must be empty from end to end, and no run in the bar before
     may be longer than a join is now allowed to reach. Joins never cross
     a bar line, so a bar is always safe to copy whole. */
  function repeatableMeasure(track, measureIndex) {
    if (measureIndex <= 0 || measureIndex >= song.measures) return false;
    const per = beatsPerMeasure();
    const from = (measureIndex - 1) * per;
    const to = measureIndex * per;

    let sounds = false;
    for (let b = from; b < from + per; b++) {
      const beat = track.beats[b];
      if (!beat) return false;
      if (beat.cells.some(Boolean)) sounds = true;
    }
    if (!sounds) return false;               // a silent bar has nothing to repeat

    for (let b = from; b < from + per; b++) {
      if (linkGroup(track, b).span > joinCap()) return false;
    }

    for (let b = to; b < to + per; b++) {
      const beat = track.beats[b];
      if (!beat || beat.cells.some(Boolean)) return false;
    }
    return true;
  }

  function duplicateMeasure(track, measureIndex) {
    if (!rhythmEditable()) return;
    if (!repeatableMeasure(track, measureIndex)) return;
    if (!track.links) track.links = {};

    const per = beatsPerMeasure();
    const from = (measureIndex - 1) * per;
    const to = measureIndex * per;

    /* Beat by beat, so each keeps its own division, then the joins back
       on — and only the joins inside the bar, which is all a join can
       ever be. */
    for (let k = 0; k < per; k++) {
      const source = track.beats[from + k];
      track.beats[to + k] = { slots: source.slots, cells: source.cells.slice() };
      delete track.links[to + k];
    }
    for (let k = 0; k < per - 1; k++) {
      if (track.links[from + k]) track.links[to + k] = true;
    }

    auditionTrack(track);
    if (isPlaying) resyncPlayback();
    renderLine(track);
  }

  /* The mark rides on the bar line itself, hidden until the line is
     hovered, and the empty bar's rests step aside while it shows — the
     same trick the beat mark plays with the one rest it stands in for. */
  function buildMeasureRepeatButton(track, measureIndex) {
    const what = 'Repeat the bar before this one';
    const btn = document.createElement('button');
    btn.className = 'measure-repeat-btn';
    btn.title = what;
    btn.setAttribute('aria-label', what);
    btn.innerHTML = '<svg class="simile-svg" viewBox="' + SIMILE_VIEWBOX + '" '
                  + 'aria-hidden="true" focusable="false">' + ICON_SIMILE + '</svg>';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      duplicateMeasure(track, measureIndex);
    });
    return btn;
  }

  /* A bar on, or the last bar off. The same two words the toolbar's
     stepper says, put where the music ends so the length can be changed
     without leaving the score — which is the only way to change it at all
     in the Music Stand, where the toolbar is not there. */
  function buildLengthButton(kind) {
    const add = kind === 'add';
    const what = add ? 'Add a bar' : 'Delete the last bar';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = add ? 'measure-add-btn' : 'measure-cut-btn';
    btn.textContent = add ? '+' : '×';
    btn.title = what;
    btn.setAttribute('aria-label', what);
    /* The bar about to go is shown as going, the way the simile mark shows
       the bar it is about to fill — and on every line, because a bar is
       not one instrument's: taking it away takes it from all of them. */
    if (!add) {
      const mark = on => grid.classList.toggle('cutting', on);
      ['mouseenter', 'focus'].forEach(t => btn.addEventListener(t, () => mark(true)));
      ['mouseleave', 'blur'].forEach(t => btn.addEventListener(t, () => mark(false)));
    }
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (add) {
        if (!canAddMeasures() || song.measures >= maxMeasuresAllowed()) return;
        song.measures++;
      } else {
        if (!canRemoveMeasures() || song.measures <= 1) return;
        song.measures--;
      }
      afterLengthChange();
    });
    return btn;
  }

  /* On the closing bar line, stacked: + on the line the notes sit on, ×
     under it in the room between this line and the next instrument. The
     sizes are in staff spaces, like every other mark, so the pair grows
     and shrinks with the notes instead of swelling on a small score. */
  function placeEndMarks(sizeH, boxH) {
    if (!pendingEndMarks.length) return;
    const SS = RN.staffSpace(sizeH);
    /* about the size of a link button — chrome beside the notes, not a
       third voice on the staff */
    const size = Math.round(SS * 1.3);
    pendingEndMarks.forEach(mark => {
      const box = mark.measure.querySelector('.notes-box');
      if (!box) return;
      const line = (absOffsetY(box) - absOffsetY(mark.divider)) + RN.staffLineY(boxH, sizeH);
      mark.btn.style.left = Math.round(mark.divider.offsetWidth / 2) + 'px';
      mark.btn.style.top = Math.round(mark.row === 'add' ? line : line + size + SS * 0.3) + 'px';
      mark.btn.style.width = size + 'px';
      mark.btn.style.height = size + 'px';
      mark.btn.style.fontSize = Math.round(size * 0.62) + 'px';
    });
  }

  const SPAN_WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

  function buildBeatRepeatButton(track, beatIndex, span) {
    const what = span > 1
      ? 'Repeat the ' + (SPAN_WORDS[span] || span) + ' beats before this one'
      : 'Repeat the beat before this one';
    const btn = document.createElement('button');
    btn.className = 'beat-repeat-btn';
    btn.title = what;
    btn.setAttribute('aria-label', what);
    btn.innerHTML = '<svg class="simile-svg" viewBox="' + SIMILE_VIEWBOX + '" '
                  + 'aria-hidden="true" focusable="false">' + ICON_SIMILE + '</svg>';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      duplicateBeat(track, beatIndex);
    });
    return btn;
  }

  /* + moves this beat to its sixteenths and back; − walks the opposite
     feel — a triplet, then a sextuplet — and then off again.

     Either may be missing. A button is drawn when there is somewhere
     worth going with it: not merely when the division is switched on,
     but when something can be written there that cannot already be
     written at the plain division. Switch off Sixteenths and Advanced
     sixteenths and the four-slot grid still holds the plain quarter, the
     two eighths and the rests — all of which are already reachable at
     two to a beat — so a + leading to them leads nowhere and goes.

     The exception is the beat that is already up there. A rhythm written
     before the settings narrowed is never rewritten, so the button that
     walks it back down stays whatever the vocabulary now says; losing it
     would strand the beat at a division nothing else can reach. */
  function buildSubdivisionControls(track, beatIndex) {
    const wrap = document.createElement('div');
    wrap.className = 'subdivision-controls';

    const beat = track.beats[beatIndex];
    const plain = defaultSubdivision();
    const sixteenth = sixteenthSubdivision();
    const ladder = allowedLadder();
    const onSixteenth = beat.slots === sixteenth;
    const onLadder = tupletLadder().indexOf(beat.slots) !== -1;

    if (divisionIsReachable(sixteenth) || onSixteenth) {
      const plus = document.createElement('button');
      plus.className = 'subdivision-btn' + (onSixteenth ? ' active' : '');
      plus.textContent = '+';
      plus.title = onSixteenth ? 'Back to the plain division' : 'Divide this beat again';
      plus.addEventListener('click', () => {
        changeBeatSlots(track, beatIndex, onSixteenth ? plain : sixteenth);
      });
      wrap.appendChild(plus);
    }

    if (ladder.length || onLadder) {
      const rung = ladder.indexOf(beat.slots);
      const minus = document.createElement('button');
      minus.className = 'subdivision-btn' + (onLadder ? ' active' : '');
      minus.textContent = '−';
      minus.title = onLadder && rung === -1
        ? 'Back to the plain division'
        : 'The other feel for this beat';
      minus.addEventListener('click', () => {
        /* Off the allowed ladder altogether — either at the plain
           division or stranded on a rung nobody may reach any more —
           step on at the bottom, or home if there is no ladder left. */
        const next = rung === -1 ? (ladder.length ? ladder[0] : plain)
                   : rung + 1 < ladder.length ? ladder[rung + 1]
                   : plain;
        changeBeatSlots(track, beatIndex, next);
      });
      wrap.appendChild(minus);
    }

    return wrap;
  }

  /* Re-dividing a beat moves the sounds it holds onto a different grid,
     and where they land is not the app's choice — remapCells keeps each
     one where it was. So the shape that arrives may be one the narrowed
     vocabulary does not hold. Nudge it to the nearest one that is,
     rather than leaving a beat nobody could have built by tapping. */
  function changeBeatSlots(track, beatIndex, slots) {
    if (!rhythmEditable()) return;
    setBeatSlots(track, beatIndex, slots);

    const beat = track.beats[beatIndex];
    if (linkGroup(track, beatIndex).span === 1 && !cellAllowed(beat.cells, beat.slots)) {
      beat.cells = keepTones(resolveCell(beat.cells, beat.cells, beat.slots), beat.cells);
    }

    if (isPlaying) resyncPlayback();
    renderLine(track);
  }


  /* ==================================================================
     SIZING THE GRID, THEN PRINTING THE RHYTHM

     Widths have to be settled before the notes are drawn, because the
     notes are placed on the dots' measured positions. And because the
     tracks share a column grid, a beat is as wide as the widest any
     one track needs it to be — which is how sixteenths in one track
     push the quarters above them apart rather than sliding out of line.
     ================================================================== */

  function noteBoxHeight() {
    const v = parseFloat(getComputedStyle(grid).getPropertyValue('--note-h'));
    return v || 62;
  }

  /* offsetLeft ignores CSS transforms; getBoundingClientRect does not.
     The grid is scaled to fit, so the sum of offsets is the honest
     answer and the rect is not. */
  function absOffsetX(el) {
    let x = 0;
    while (el) { x += el.offsetLeft; el = el.offsetParent; }
    return x;
  }

  /* #grid is transform-scaled to fit, so vertical positions are walked
     the same way as horizontal ones rather than read off a rect. */
  function absOffsetY(el) {
    let y = 0;
    while (el) { y += el.offsetTop; el = el.offsetParent; }
    return y;
  }

  /* The next beat's box. Joins never cross a bar line, so in practice the
     next box is always the sibling; the step out of the `.measure` element
     is there so this keeps working if a run ever is allowed to. */
  function nextGroupEl(el) {
    if (el.nextElementSibling && el.nextElementSibling.classList.contains('group')) {
      return el.nextElementSibling;
    }
    const measure = el.parentElement;
    let after = measure && measure.nextElementSibling;
    while (after && !after.classList.contains('measure')) after = after.nextElementSibling;
    return after ? after.querySelector('.group') : null;
  }

  function placeBarMarks(sizeH, boxH) {
    if (!pendingBarMarks.length) return;
    const SS = RN.staffSpace(sizeH);
    /* the line the rests are on, measured from the bar line's own top —
       all of them read before any is moved, or the page is laid out again
       for each one */
    const places = pendingBarMarks.map(mark => {
      const box = mark.measure.querySelector('.notes-box');
      return box && { left: mark.divider.offsetWidth / 2, top: (absOffsetY(box) - absOffsetY(mark.divider)) + RN.staffLineY(boxH, sizeH) };
    });
    for (let i = 0; i < places.length; i++) {
      const mark = pendingBarMarks[i];
      if (!places[i]) continue;
      mark.btn.style.left = Math.round(places[i].left) + 'px';
      mark.btn.style.top = Math.round(places[i].top) + 'px';
      /* sized in staff spaces, like the beat mark, so it grows with the
         notes; the hit area is wider than the line is thin */
      mark.btn.style.width = Math.round(SS * 3.6) + 'px';
      mark.btn.style.height = Math.round(SS * 4.0) + 'px';
      const svg = mark.btn.firstElementChild;
      if (svg) {
        svg.style.width = (SS * 2.6) + 'px';
        svg.style.height = (SS * 2.86) + 'px';
      }
    }
  }

  /* What the notes' boxes need over the height the notes are drawn from:
     the staff's room, for rests below the line and the highest sound above
     it, and the room for a tuplet's number, where one of these boxes has one. */
  function notesRoom(boxes) {
    const sizeH = noteBoxHeight(), staff = RN.staffRoom(sizeH, highestPlace());
    return staff.above + staff.below
      + (boxes.some(box => box._slotMap && box._slotMap.tuplets && box._slotMap.tuplets.length)
        ? RN.notationHeadroom(sizeH) : 0);
  }
  // the notes boxes with notation in them: all on the page, but for the line being drawn again its new ones
  function boxesNow(line) {
    const there = [...grid.querySelectorAll('.notes-box')].filter(box => box._slotMap);
    return line == null ? there
      : there.filter(box => box.closest('.track').dataset.track !== String(line)).concat(pendingNotation);
  }

  /* How the score was last laid out, for renderLine: { sizeH, extra,
     tracks, beats, widths: [per track: the width it needs of each beat],
     need: [per beat: what it got] }. */
  let drawn = null;

  /* The width each beat needs for the runs in these boxes. By the size the
     notes are drawn at (`sizeH`), not the height of the box, which has the
     staff's and a tuplet number's room in it and nothing to do with width. */
  function widthsNeeded(boxes, sizeH, widths) {
    /* A joined run is one piece of notation spread over several beats, so
       its slot width has to come from the run as a whole and then be shared
       out; asking each beat separately would let the run's own beats
       disagree about how wide a slot is, and the beam would not line up. */
    for (const box of boxes) {
      const el = box.closest('.group');
      if (!el) continue;
      const startBeat = Number(el.dataset.beat);
      const span = Number(box.dataset.span || 1);

      let slotW = Math.max(COLUMN_MIN, RN.minSlotWidth(box._slotMap, sizeH));

      /* every syllable under this run, beat by beat — a line's own word
         shares out over the slots its note holds (buildSpeech) */
      let target = el;
      for (let k = 0; k < span && target; k++) {
        target.querySelectorAll('.words .word').forEach(w => {
          const over = Number(w.dataset.span) || 1;
          slotW = Math.max(slotW, (w.offsetWidth + WORD_PAD) / over);
        });
        target = nextGroupEl(target);
      }

      target = el;
      for (let k = 0; k < span && target; k++) {
        const slots = Number(target.style.getPropertyValue('--slots')) || 1;
        const width = slots * slotW + GUTTER_L + GUTTER_R + BORDER_PAD;
        const b = startBeat + k;
        if (width > widths[b]) widths[b] = width;
        target = nextGroupEl(target);
      }
    }
    return widths;
  }

  /* `line`: only that track is new, the rest is as it was drawn
     (renderLine). → true when a beat came out another width. */
  function layoutAndEngrave(line) {
    const one = line != null;
    if (!pendingNotation.length) { if (!one) drawn = null; return false; }
    const sizeH = one ? drawn.sizeH : noteBoxHeight();

    /* If any beat anywhere carries a tuplet number, every note box on the
       page grows by the same amount. The notes keep their size — the room
       is added above them, where the numeral goes — and giving every box
       the same height keeps the tracks evenly spaced. The staff's own room
       is in it too (notesRoom). */
    const extra = one ? drawn.extra : notesRoom(pendingNotation);
    const boxH = sizeH + extra;
    if (!one) {
      grid.style.setProperty('--note-extra', extra + 'px');
      /* the staff line runs the length of the music, gaps and all, so the
         stylesheet draws it (.notes-box::before): here is how high */
      const thick = Math.max(1.5, RN.staffSpace(sizeH) * 0.1);
      grid.style.setProperty('--staff-w', thick.toFixed(2) + 'px');
      grid.style.setProperty('--staff-y', (RN.staffLineY(boxH, sizeH) - thick / 2).toFixed(2) + 'px');
    }

    /* ---- read: how wide does each beat need to be? ----
       A column is as wide as the widest thing that has to sit in it: the
       dot, the syllable spoken on it, or the room the notation asks for —
       a lone eighth needs space for its flag to curl into before the next
       notehead. A beat is then as wide as the hungriest track needs it. */
    const none = () => Array.from({ length: totalBeats() }, () => 0);
    if (one) {
      drawn.widths[line] = widthsNeeded(pendingNotation, sizeH, none());
    } else {
      const byTrack = song.tracks.map(() => []);
      pendingNotation.forEach(box => byTrack[Number(box.closest('.track').dataset.track)].push(box));
      drawn = { sizeH: sizeH, extra: extra, tracks: song.tracks.slice(), beats: totalBeats(),
                widths: byTrack.map(boxes => widthsNeeded(boxes, sizeH, none())), need: null };
    }
    const need = none().map((zero, b) => drawn.widths.reduce((w, of) => Math.max(w, of[b]), 0));

    /* EASY's circles sit in a row, however few slots the beat has, and
       every track offers the same ones at a given beat. */
    if (easyOn()) {
      for (let b = 0; b < need.length; b++) {
        need[b] = Math.max(need[b], easyRowWidth(easyChoicesAt(b).length));
      }
    }

    /* ---- write: commit them, the same width in every track ----
       With one line new, that line's beats, and in the others the beats
       that came out another width: their notes move with them. */
    const other = need.map((w, b) => !one || w !== drawn.need[b]);
    const moved = other.some(Boolean);
    drawn.need = need;
    const fresh = one ? new Set(pendingNotation) : null;
    grid.querySelectorAll((moved ? '' : '.track[data-track="' + line + '"] ') + '.group').forEach(g => {
      g.style.setProperty('--beat-w', need[Number(g.dataset.beat)] + 'px');
    });
    // how long the staff line of each bar is: its beats, and the 3px either side of one (.group)
    const per = beatsPerMeasure();
    grid.querySelectorAll((moved ? '' : '.track[data-track="' + line + '"] ') + '.measure').forEach(m => {
      const from = Number(m.dataset.measure) * per;
      m.style.setProperty('--bar-w', need.slice(from, from + per).reduce((sum, w) => sum + w + 6, 0) + 'px');
    });
    if (moved) {
      grid.querySelectorAll('.ruler-beat').forEach(cell => {
        const b = Number(cell.dataset.beat);
        if (other[b]) cell.style.width = need[b] + 'px';
      });
    }
    const boxes = !one || !moved ? pendingNotation : boxesNow(line).filter(box => {
      if (fresh.has(box)) return true;
      const from = Number(box.closest('.group').dataset.beat);
      if (!other.slice(from, from + Number(box.dataset.span || 1)).some(Boolean)) return false;
      box.querySelectorAll('.rhythm-svg').forEach(svg => svg.remove());
      return true;
    });

    /* ---- read again, now the grid is final: where the dots stand ----
       All of it before anything is drawn. A drawing put in between two
       readings has the browser lay the whole page out again for the second,
       which was most of what a redraw cost. The way up from a dot is
       walked once for each thing on it (offsetLeft, not a rect: absOffsetX). */
    const known = new Map([[null, 0]]);
    const edgeOf = el => {
      if (!known.has(el)) known.set(el, el.offsetLeft + edgeOf(el.offsetParent));
      return known.get(el);
    };
    const places = boxes.map(box => {
      const el = box.closest('.group');
      if (!el) return null;
      const span = Number(box.dataset.span || 1);

      /* the dots of every beat the run covers, in order */
      const centres = [];
      let target = el;
      for (let k = 0; k < span && target; k++) {
        target.querySelectorAll('.dots .dot').forEach(d => {
          centres.push(d.offsetLeft + edgeOf(d.offsetParent) + d.offsetWidth / 2);
        });
        target = nextGroupEl(target);
      }
      return centres.length ? { centres: centres, box: edgeOf(box) } : null;
    });

    /* ---- and draw ---- */
    boxes.forEach((box, i) => {
      if (!places[i]) return;
      const centres = places[i].centres, boxX = places[i].box;
      const colW = centres.length > 1 ? centres[1] - centres[0] : COLUMN_MIN;
      const left = centres[0] - colW / 2;
      const width = (centres[centres.length - 1] + colW / 2) - left;

      const map = box._slotMap;
      box.insertAdjacentHTML('beforeend', RN.engrave({
        roles: map.roles,
        slotTicks: map.slotTicks,
        slotBeat: map.slotBeat,
        slotSubGroup: map.slotSubGroup,
        tuplets: map.tuplets,
        compound: map.compound,
        staff: true,
        places: map.places,
        slotCentres: centres.map(c => c - left),
        width: width,
        sizeHeight: sizeH,
        height: boxH
      }));
      box.lastElementChild.style.left = (left - boxX) + 'px';

      /* The simile mark stands exactly where the rest it replaces stands:
         on the rest's slot, at the quarter rest's own centre, which is the
         staff line. */
      const repeatBtn = box.querySelector('.beat-repeat-btn');
      if (repeatBtn) {
        const SS = RN.staffSpace(sizeH);
        const cy = RN.staffLineY(boxH, sizeH);
        repeatBtn.style.left = Math.round(centres[0] - boxX) + 'px';
        repeatBtn.style.top = Math.round(cy) + 'px';
        /* sized in staff spaces so the mark grows and shrinks with the notes;
           the hit area is wider than the mark so the rest is easy to hover */
        repeatBtn.style.width = Math.round(SS * 3.2) + 'px';
        repeatBtn.style.height = Math.round(SS * 3.6) + 'px';
        const svg = repeatBtn.firstElementChild;
        if (svg) {
          svg.style.width = (SS * 2.2) + 'px';
          svg.style.height = (SS * 2.42) + 'px';
        }
      }
    });

    placeBarMarks(sizeH, boxH);
    placeEndMarks(sizeH, boxH);
    return moved;
  }


  /* ==================================================================
     LAYING THE SCORE OUT

     Two ways to read a long ostinato, and the difference is only ever
     which bars are in the window and how big they are drawn:

       Pages   a fixed number of bars at a time, the page scaled to fill
               the screen — a concert score, turned a page at a time. The
               scale comes from the widest page, not from the page being
               looked at, so turning a page does not change the note size.

       Systems a fixed number of bars to a line, and the lines stacked
               down the page — the same cut as Pages, but shown all at
               once instead of turned. A score of eight instruments is a
               tall, narrow thing and a screen is a wide, short one; this
               is how the two are made to meet. It is also the only
               layout whose shape can be chosen, which is what lets the
               Music Stand ask for a score that fits the pane it has.

       Scroll  the whole piece on one line at a size the user picks, and
               the stage scrolls sideways.

     Pages and Scroll are the same machinery: every track's bars live in
     .body-inner, .track-body is the window onto it, and a page is brought
     into view by sliding the inner element. Sliding is a transform, so it
     never moves anything the engraver measured with offsetLeft. Systems
     needs no window at all — each block is simply built, and drawn, in
     full.
     ================================================================== */

  const FIT_MIN = 0.25;
  const FIT_MAX = 1.8;

  let currentPage = 0;
  /* What applyLayout() last drew the score at. Anything measuring the
     laid-out grid against the stage has to multiply by it: #grid is
     transform-scaled, so offsets read off it are in unscaled pixels. */
  let gridScale = 1;

  /* Pages and systems are the same cut of the piece — so many bars to a
     block — and differ only in what is done with the blocks: pages show
     one and turn, systems show them all, stacked. Everything that counts
     blocks is therefore shared. */
  function isPaged()   { return view.layout === 'pages'; }
  function isSystems() { return view.layout === 'systems'; }
  function inBlocks()  { return isPaged() || isSystems(); }

  function measuresPerPage() {
    return inBlocks()
      ? Math.min(view.measuresPerPage, Math.max(1, song.measures))
      : Math.max(1, song.measures);
  }

  function pageCount() {
    return Math.max(1, Math.ceil(song.measures / measuresPerPage()));
  }

  /* The blocks as measure ranges: [from, to). One block holding the whole
     piece when the layout does not cut it up. */
  function blockRanges() {
    const per = measuresPerPage();
    const out = [];
    for (let m = 0; m < song.measures; m += per) {
      out.push([m, Math.min(song.measures, m + per)]);
    }
    return out.length ? out : [[0, song.measures]];
  }

  function pageOfMeasure(m) {
    return Math.min(pageCount() - 1, Math.floor(m / measuresPerPage()));
  }

  function pageOfBeat(beatIndex) {
    return pageOfMeasure(Math.floor(beatIndex / beatsPerMeasure()));
  }

  /* Where each page starts and how wide it is, read off the laid-out bars
     rather than added up from the widths we asked for — dividers, borders
     and the odd rounded pixel all land in here for free. */
  function pageGeometry() {
    const inner = grid.querySelector('.body-inner') || grid.querySelector('.ruler-inner');
    if (!inner) return null;

    const measures = [...inner.children].filter(el => el.classList.contains('measure'));
    if (!measures.length) return null;

    const per = measuresPerPage();
    const total = inner.scrollWidth;
    const pages = [];
    for (let p = 0; p < pageCount(); p++) {
      const first = measures[p * per];
      if (!first) break;
      const nextFirst = measures[(p + 1) * per];
      const left = first.offsetLeft;
      pages.push({ left: left, width: (nextFirst ? nextFirst.offsetLeft : total) - left });
    }
    return pages.length ? pages : null;
  }

  function applyLayout() {
    grid.style.transform = 'none';
    gridFit.style.width = '';
    gridFit.style.height = '';

    const windows = [...grid.querySelectorAll('.track-body, .ruler-body')];
    const inners  = [...grid.querySelectorAll('.body-inner, .ruler-inner')];
    windows.forEach(w => { w.style.width = ''; });
    inners.forEach(i => { i.style.transform = 'none'; });

    /* The content box of #grid-fit — clientWidth still counts the side
       padding, and fitting to that pushes the final bar line off the edge. */
    const pad = getComputedStyle(gridFit);
    const available = gridFit.clientWidth
      - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight);
    if (available <= 0) return;

    /* A page should be a page: wide enough to read, but not so tall that
       the last instrument falls off the bottom. Below HEIGHT_FLOOR the
       cure is worse than the illness — ten tracks shrunk to fit a laptop
       would be unreadable — so past that point the stage scrolls instead. */
    /* Embedded in the Music Stand the pane is sized by the user, beside a poem,
       and the whole point is that both stay on screen — so there the
       score shrinks as far as it must rather than scrolling. */
    const HEIGHT_FLOOR = EMBEDDED ? FIT_MIN : 0.55;
    /* #grid-fit's own padding has to come off as well as the stage's.
       Left in, the score is fitted to a height it then adds 12px to, and
       the stage grows a scrollbar for those 12px — which is exactly what
       a stand promising both scores fit on one screen must not do. It is
       the height twin of the `available` note above. */
    const stagePad = getComputedStyle(stage);
    const availableH = stage.clientHeight
      - parseFloat(stagePad.paddingTop) - parseFloat(stagePad.paddingBottom)
      - parseFloat(pad.paddingTop) - parseFloat(pad.paddingBottom)
      - (pager.hidden ? 0 : 44);
    const naturalH = grid.scrollHeight;
    const heightFit = naturalH > 0 && availableH > 0
      ? Math.max(HEIGHT_FLOOR, availableH / naturalH) : Infinity;

    const headW = parseFloat(getComputedStyle(grid).getPropertyValue('--head-w')) || 0;
    const pages = isPaged() ? pageGeometry() : null;
    const paging = isPaged() && pages && pages.length > 0;

    let scale;
    if (isSystems()) {
      /* Nothing is hidden, so the whole stack has to fit: as wide as the
         widest system and as tall as all of them together. The same two
         limits as a page, read off the score as it stands. */
      scale = Math.max(FIT_MIN, Math.min(FIT_MAX, available / grid.scrollWidth, heightFit));
    } else if (paging) {
      currentPage = Math.max(0, Math.min(currentPage, pages.length - 1));
      /* The size comes from the widest page, not from the page being
         looked at, so turning to a sparser page does not blow the notes up
         — the same reason engraving keeps note size fixed and varies only
         the spacing. */
      const widest = pages.reduce((w, p) => Math.max(w, p.width), 1);
      scale = Math.max(FIT_MIN, Math.min(FIT_MAX, available / (headW + widest), heightFit));

      /* Each window is its own page wide, though. Sizing them all to the
         widest lets a narrow page show a slice of the bar after it. */
      const page = pages[currentPage];
      windows.forEach(w => { w.style.width = Math.floor(page.width) + 'px'; });
      const offset = page.left;
      inners.forEach(i => { i.style.transform = 'translateX(' + (-offset) + 'px)'; });
    } else {
      scale = Math.max(FIT_MIN, Math.min(FIT_MAX, view.zoomPct / 100));
    }

    gridScale = scale;
    grid.style.transform = 'scale(' + scale + ')';

    /* A transform does not change the box the page is laid out in, so the
       scrollable area has to be told what the grid now occupies. Everything
       here is border-box, so #grid-fit's own padding has to be added back:
       set to the bare scaled width it squeezes its content box by 36px and
       the final bar line lands outside it again. */
    gridFit.style.width = Math.ceil(grid.scrollWidth * scale
      + parseFloat(pad.paddingLeft) + parseFloat(pad.paddingRight)) + 'px';
    gridFit.style.height = Math.ceil(grid.scrollHeight * scale
      + parseFloat(pad.paddingTop) + parseFloat(pad.paddingBottom)) + 'px';

    updatePager(paging ? pages.length : 1, paging);
  }

  /* Kept for the places that only ever wanted the size settled. */
  function applyFit() { applyLayout(); }

  /* ---- what shapes this piece can be drawn in ----
     A host with a pane to fill needs to know more than how big this score
     is: it needs to know what else it could be. Every number of bars to a
     line is a different shape — four bars across is a wide, short thing
     and one bar across is a tall, narrow one — and the right one depends
     entirely on the room, which only the host can see.

     Worked out from the score as it stands rather than by drawing each
     one: a bar's width and a block's height are already on the page, and
     a bar is the same width whichever line it lands on, because widths
     are settled per beat across the whole piece. */
  /* These must match `#grid.lined > .system` in the stylesheet: the gap
     between lines, and the coloured frame round each one — its padding
     and edge, across and down. A score of one line has no frame. */
  const SYSTEM_GAP = 12;
  const LINE_FRAME_X = 12 + 6 + 14;
  const LINE_FRAME_Y = 10 + 14;
  const LINE_TONES = 4;    /* --line-1 … --line-4, taken in turn */

  function measureAdvances() {
    const adv = [];
    for (let m = 0; m < song.measures; m++) {
      const el = grid.querySelector('.measure[data-measure="' + m + '"]');
      if (!el) { adv[m] = 0; continue; }
      const bar = el.nextElementSibling;
      // the bar line's margins too: they are 10px of every bar
      const cs = bar ? getComputedStyle(bar) : null;
      adv[m] = el.offsetWidth + (bar
        ? bar.offsetWidth + parseFloat(cs.marginLeft) + parseFloat(cs.marginRight) : 0);
    }
    return adv;
  }

  function shapeOptions() {
    if (!song.tracks.length || !song.measures) return [];
    const headW = parseFloat(getComputedStyle(grid).getPropertyValue('--head-w')) || 0;
    const adv = measureAdvances();
    if (!adv.length) return [];
    /* The Add row comes once, at the end of the score, however many
       blocks there are — so it is taken out of the block and put back on
       the total. */
    const addRow = grid.querySelector(':scope > .add-track-row');
    // hidden (a pane not being edited), its margin takes no room either
    const addH = addRow && addRow.offsetHeight
      ? addRow.offsetHeight + parseFloat(getComputedStyle(addRow).marginTop) : 0;
    /* one block's height: a system when there are systems, the whole grid
       when the piece is in one piece — either way, a ruler and every track.
       Bare: a coloured frame drawn now comes off, and goes back on below
       only for the shapes that will have more than one line. */
    const system = grid.querySelector('.system');
    const blockH = system
      ? system.scrollHeight - (grid.classList.contains('lined') ? LINE_FRAME_Y : 0)
      : grid.scrollHeight - addH;
    if (!blockH) return [];

    const choices = PER_PAGE_CHOICES.filter(n => n < song.measures);
    choices.push(song.measures);

    return choices.map(per => {
      let widest = 0, blocks = 0;
      for (let m = 0; m < song.measures; m += per) {
        let w = 0;
        for (let k = m; k < Math.min(song.measures, m + per); k++) w += adv[k];
        widest = Math.max(widest, w);
        blocks++;
      }
      const lined = blocks > 1;
      return {
        n: per,
        w: headW + widest + (lined ? LINE_FRAME_X : 0),
        h: (blockH + (lined ? LINE_FRAME_Y : 0)) * blocks + SYSTEM_GAP * (blocks - 1) + addH
      };
    });
  }

  let fitTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(fitTimer);
    /* The head column has to be re-measured, not just re-fitted: crossing
       the small-screen breakpoint changes the size of everything in it,
       and --head-w is an inline value left over from the last render. */
    fitTimer = setTimeout(() => { syncHeadColumn(); applyLayout(); }, 90);
  });


  /* ---- turning pages ---- */

  const pager     = document.getElementById('pager');
  const pageLabel = document.getElementById('page-label');
  const pagePrev  = document.getElementById('page-prev');
  const pageNext  = document.getElementById('page-next');

  function updatePager(count, paging) {
    /* Embedded, the Music Stand turns the pages as it plays; a pager nobody can
       click would only take height from the score. */
    pager.hidden = EMBEDDED || !paging || count < 2;
    pageLabel.textContent = 'Page ' + (currentPage + 1) + ' of ' + count;
    pagePrev.disabled = currentPage <= 0;
    pageNext.disabled = currentPage >= count - 1;
  }

  function goToPage(index) {
    const count = pageCount();
    const next = Math.max(0, Math.min(index, count - 1));
    if (next === currentPage) return;
    currentPage = next;
    applyLayout();
  }

  pagePrev.addEventListener('click', () => goToPage(currentPage - 1));
  pageNext.addEventListener('click', () => goToPage(currentPage + 1));


  /* ==================================================================
     TRACKS: ADDING, REMOVING, CHANGING INSTRUMENT
     ================================================================== */

  const MAX_TRACKS = 10;

  function addTrack() {
    if (!canAddTracks()) return;
    if (song.tracks.length >= maxTracksAllowed()) {
      const n = maxTracksAllowed();
      toast(n === 1 ? 'One instrument is the limit here'
                    : n + ' instruments is the limit');
      return;
    }
    const track = makeTrack(nextOfferedInstrument(), '');
    conformTrack(track);
    song.tracks.push(track);
    reorderHostMutes(song.tracks.map((t, i) => i < song.tracks.length - 1 ? i : null));
    if (isPlaying) resyncPlayback();
    render();
  }

  /* The × sits close to the picture that children tap, and there is no
     Undo: a line with notes in it asks first, in any section (2026-12-27,
     bug 7). An empty one goes at once. */
  function removeTrack(index) {
    if (!instrumentsEditable()) return;
    const track = song.tracks[index];
    stashSection();
    if (track.parts.some(p => p.beats.some(b => b.cells.some(Boolean)))) {
      const n = sectionCount();
      if (!askOverMusic('Delete the ' + instrumentMeta(track.instrument).label + ' line and all the music in it'
        + (n === 1 ? '' : n === 2 ? ', in both sections' : ', in all ' + n + ' sections') + '? This cannot be undone.')) return;
    }
    song.tracks.splice(index, 1);
    reorderHostMutes(song.tracks.map((t, i) => i < index ? i : i + 1));
    if (isPlaying) resyncPlayback();
    render();
  }

  /* The page stands still while a question is open, but the music's clock
     does not: every note that came due meanwhile would sound at once when it
     is answered. So the music lets those go, and finds its place again. */
  function askOverMusic(question) {
    const yes = confirm(question);
    if (isPlaying && started) {
      const now = audioNow();
      layAhead(now);                 // (it may have been open past the end of the bar)
      queue = queue.filter(q => q.due > now);
      resyncPlayback();
    }
    return yes;
  }

  /* In a pane the mutes are kept by position (see hostMutes), so a line
     that moves has to take its mute with it, or the stand would go on
     silencing whichever instrument slid into its place. `from[i]` is
     where the track now at i used to be; null for one that is new. The
     stand reads the result back out of info() after the edit. */
  function reorderHostMutes(from) {
    if (!EMBEDDED) return;
    const was = Object.assign({}, hostMutes);
    Object.keys(hostMutes).forEach(k => { delete hostMutes[k]; });
    from.forEach((old, i) => { if (old != null && was[old]) hostMutes[i] = true; });
  }

  /* Swap a track with its neighbour. Only the order on the page changes —
     nothing is rebuilt — so this is safe to do while the music is playing;
     resyncPlayback() picks the tracks up again in their new order without
     the loop losing its place.

     The moved row keeps the pointer's attention: after the render the
     arrow that did the moving is put back under the cursor by focusing
     its twin in the row's new home, so a second press keeps going the
     same way instead of needing the mouse to chase the row. */
  function moveTrack(index, delta) {
    if (!instrumentsEditable()) return;
    const to = index + delta;
    if (to < 0 || to >= song.tracks.length) return;

    const moved = song.tracks[index];
    song.tracks[index] = song.tracks[to];
    song.tracks[to] = moved;
    reorderHostMutes(song.tracks.map((t, i) => i === index ? to : i === to ? index : i));

    if (isPlaying) resyncPlayback();
    render();

    const row = grid.querySelector('.track[data-track="' + to + '"]');
    const arrows = row ? row.querySelectorAll('.move-btn') : [];
    const wanted = arrows[delta < 0 ? 0 : 1];
    if (wanted && !wanted.disabled) wanted.focus();
  }

  /* ---- the picker ---- */
  const instrumentSheet = document.getElementById('instrument-sheet');
  const instrumentGrid  = document.getElementById('instrument-grid');
  let pickingTrackIndex = -1;

  function openInstrumentSheet(trackIndex) {
    if (!instrumentsEditable()) return;
    pickingTrackIndex = trackIndex;
    const current = song.tracks[trackIndex].instrument;

    /* Whatever the kit has been narrowed to, plus whatever this track is
       already playing: a rhythm written for an instrument the layout no
       longer lists keeps it, and its own picker must not be the one place
       it cannot be found. */
    const offered = instrumentsOfferedFor(current);

    instrumentGrid.innerHTML = '';
    VI.INSTRUMENTS.filter(inst => offered.indexOf(inst.id) !== -1).forEach(inst => {
      const card = document.createElement('button');
      card.className = 'instrument-card' + (inst.id === current ? ' selected' : '');
      card.innerHTML = '<img src="' + instrumentImage(inst.id) + '" alt="' + inst.alt + '">'
                     + '<span>' + inst.label + '</span>';
      card.addEventListener('click', () => {
        unlockAudio();
        playInstrument(inst.id, 0);          // hear it before committing
        song.tracks[pickingTrackIndex].instrument = inst.id;
        closeInstrumentSheet();
        if (isPlaying) resyncPlayback();
        render();
      });
      instrumentGrid.appendChild(card);
    });

    instrumentSheet.classList.add('open');
  }

  function closeInstrumentSheet() {
    instrumentSheet.classList.remove('open');
    pickingTrackIndex = -1;
  }

  document.getElementById('instrument-sheet-close')
    .addEventListener('click', closeInstrumentSheet);
  instrumentSheet.addEventListener('click', e => {
    if (e.target === instrumentSheet) closeInstrumentSheet();
  });


  /* ==================================================================
     TOOLBAR
     ================================================================== */

  playButton.addEventListener('click', togglePlayback);

  /* ---- tempo ----
     A typed tempo counts when it is finished: Enter, or leaving the box
     (2026-12-27, bug 20). Until then it was taken at each key, so 400 went
     by way of 40 and stayed there. Over the most gives the most, under the
     least gives the least, and the app says so. The most and the least are
     the app's own, or the lesson's when it sets a range.

     Leaving is more than a blur, which may never come: a button tapped on
     a tablet need not take the cursor, and the page can close with the box
     open. So a press anywhere else, Play, the Library and closing the page
     finish it as well (finishTempo). Esc leaves the tempo as it was. */
  const bpmButton = document.getElementById('bpm-button');

  function setBpm(value) {
    let n = Math.round(Number(value));
    if (!isFinite(n) || n < BPM_MIN || n > BPM_MAX) return false;
    n = clampTempo(n);
    if (n === song.bpm) return true;
    tempoUnsaid();
    song.bpm = n;
    if (isPlaying) resyncPlayback();
    scheduleAutosave();
    syncSetup();
    return true;
  }

  function slowestTempo() { return Math.max(BPM_MIN, tempoMin()); }
  function fastestTempo() { return Math.min(BPM_MAX, tempoMax()); }

  /* “300 is the fastest.” is about the tempo just typed: it goes as soon as
     another is chosen, typed or opened. */
  let tempoSaid = '';
  function tempoUnsaid() {
    if (tempoSaid && toastEl.textContent === tempoSaid) toastEl.classList.remove('show');
    tempoSaid = '';
  }

  // What was typed in the tempo box, taken. An empty box, or the number left as it was, changes nothing.
  function takeTypedTempo(input) {
    const typed = Math.round(Number(input.value));
    if (input.value.trim() === '' || !isFinite(typed) || typed === song.bpm) return;
    const lo = slowestTempo(), hi = fastestTempo();
    setBpm(Math.max(lo, Math.min(hi, typed)));
    if (typed >= lo && typed <= hi) return;
    tempoSaid = (typed > hi ? hi + ' is the fastest' : lo + ' is the slowest')
      + (policy && (lo > BPM_MIN || hi < BPM_MAX) ? ' in this lesson.' : '.');
    toast(tempoSaid, 3500);
  }

  // The box is left, however that came about: the number counts, and the box goes.
  function finishTempo() {
    const input = bpmButton.querySelector('input');
    if (!input || closingBpm) return;
    takeTypedTempo(input);
    closeBpmEditor();
  }
  document.addEventListener('pointerdown', e => { if (!bpmButton.contains(e.target)) finishTempo(); }, true);

  /* Closing happens once. Taking the field away blurs it, and the blur
     handler would otherwise close it again from inside the first close
     (the browser throws when innerHTML is set re-entrantly). */
  let closingBpm = false;
  function closeBpmEditor() {
    const input = bpmButton.querySelector('input');
    if (!input || closingBpm) return;
    closingBpm = true;
    try {
      bpmButton.innerHTML = '<span class="bpm-value" id="bpm-value">' + song.bpm + '</span>'
                          + '<span class="bpm-unit">BPM</span>';
    } finally {
      closingBpm = false;
    }
    syncSetup();
  }

  bpmButton.addEventListener('click', () => {
    /* A locked tempo still has to be readable — it is part of what the
       student is being asked to play — so the number stays and only the
       editor goes. */
    if (tempoLocked()) return;
    if (bpmButton.querySelector('input')) return;
    tempoUnsaid();
    const input = document.createElement('input');
    input.type = 'number';
    input.className = 'inline-input';
    input.value = String(song.bpm);
    input.min = String(tempoMin());
    input.max = String(tempoMax());

    bpmButton.innerHTML = '';
    bpmButton.appendChild(input);
    input.focus();
    input.select();

    input.addEventListener('blur', finishTempo);
    /* A board's on-screen keyboard can go away at its Done with the box still
       open and no Enter sent (Rhythm Poetry met this): the number counts then too. */
    input.addEventListener('change', () => {
      if (closingBpm || !input.isConnected) return;
      takeTypedTempo(input);
      input.value = String(song.bpm);
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.keyCode === 13) { e.preventDefault(); finishTempo(); }
      if (e.key === 'Escape') closeBpmEditor();     // as it was; and Setup closes, like any window (the keyboard, below)
    });
  });

  /* Setup's − and + (a beat a minute) and its slider (the toolbar's hover
     gauge until 2026-11-30), over the range typing allows. */
  const bpmDown = document.getElementById('bpm-down');
  const bpmUp = document.getElementById('bpm-up');
  const bpmSlider = document.getElementById('bpm-slider');
  bpmDown.addEventListener('click', () => { if (!tempoLocked()) setBpm(clampTempo(song.bpm - 1)); });
  bpmUp.addEventListener('click', () => { if (!tempoLocked()) setBpm(clampTempo(song.bpm + 1)); });
  bpmSlider.addEventListener('input', () => { if (!tempoLocked()) setBpm(bpmSlider.value); });

  /* ==================================================================
     SETUP (2026-11-30, Song Writer's): one popover for what the piece is
     set up in — its time signature, its length, its tempo, how its
     sections follow one another, and whether Play starts with a count-in.
     The button reads back the meter, stacked in the engraved numerals,
     and the tempo: 4/4 | 92 (the toolbar's tile, BPM chip and bar counter
     until then).

     Which meters are offered is layout.meters' business; meterCycle() is
     the same list filtered by it. With one meter left, or the rhythm
     locked, the buttons give way to plain text — a student still has to
     be able to read the meter they are playing. The same for the tempo.
     ================================================================== */
  function updateMeterDisplay() { syncSetup(); }

  function meterFixedReason() {
    if (policy) return 'the time signature stays as written in this lesson';
    if (layoutLocked) return 'this piece comes with its own settings';
    return 'the only time signature Look → Detail allows';
  }

  function syncSetup() {
    if (typeof song === 'undefined' || !song) return;
    const num = song.timeSignatureNumerator, den = song.timeSignatureDenominator;
    const meterFixed = meterIsFixed();
    const locked = tempoLocked();
    const n = sectionCount();

    // the button: 4/4 | 92
    const tsTopEl = document.getElementById('setup-ts-top');
    const tsBottomEl = document.getElementById('setup-ts-bottom');
    const setupBpm = document.getElementById('setup-bpm');
    const setupBtn = document.getElementById('setup-btn');
    if (tsTopEl) tsTopEl.textContent = num;
    if (tsBottomEl) tsBottomEl.textContent = den;
    if (setupBpm) setupBpm.textContent = song.bpm;
    if (setupBtn) {
      const modeName = { continuous: 'Continuous', loop: 'Looped', arranged: 'Arranged' }[song.play && song.play.mode] || '';
      setupBtn.title = 'Setup — ' + num + '/' + den + ' · ' + barsWord(song.measures) + ' · ' + song.bpm + ' BPM'
        + (n > 1 ? ' · ' + n + ' sections' + (modeName ? ', ' + modeName : '') : '')
        + ' — the time signature, length, tempo and count-in';
      setupBtn.setAttribute('aria-label', 'Setup — ' + num + '/' + den + ', ' + song.bpm + ' BPM');
    }

    /* the meters Look → Detail allows, low to high, the compound ones
       after: 2/4 3/4 4/4 5/4 6/4  6/8 9/8 12/8 */
    const seg = document.getElementById('meter-seg');
    if (seg) {
      const offered = [];
      [4, 8].forEach(d => meterCycle(d).slice().sort((x, y) => x - y).forEach(k => offered.push([k, d])));
      const want = offered.map(m => m.join('/')).join(' ');
      if (seg.dataset.offered !== want) {
        seg.dataset.offered = want;
        seg.innerHTML = '';
        offered.forEach(([k, d]) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'seg-btn meter-btn' + (d === 8 ? ' compound' : '');
          b.dataset.num = k;
          b.dataset.den = d;
          b.setAttribute('role', 'radio');
          b.setAttribute('aria-label', k + '/' + d);
          b.title = d === 8 ? k + '/8 — ' + (k / 3) + ' beats of three eighths' : k + '/4 — ' + k + ' quarter-note beats';
          b.innerHTML = '<span>' + k + '</span><span>' + d + '</span>';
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

    // the length: the section on screen's, when there are several
    const lengthTitle = document.getElementById('length-title');
    if (lengthTitle) lengthTitle.textContent = n > 1 ? 'Length of section ' + (song.section + 1) : 'Length';

    // the tempo: − typed + over a slider, inside the lesson's range
    const lo = Math.max(BPM_MIN, tempoMin()), hi = Math.min(BPM_MAX, tempoMax());
    if (bpmButton) {
      if (!bpmButton.querySelector('input')) {
        const readout = document.getElementById('bpm-value');
        if (readout) readout.textContent = String(song.bpm);
      }
      bpmButton.classList.toggle('fixed', locked);
      bpmButton.title = locked ? 'The tempo stays as written in this lesson' : 'Tap to type a tempo';
    }
    const down = document.getElementById('bpm-down');
    const up = document.getElementById('bpm-up');
    const slider = document.getElementById('bpm-slider');
    showHide(down, !locked);
    showHide(up, !locked);
    showHide(document.getElementById('tempo-slide'), !locked);
    const tempoRow = document.getElementById('tempo-row');
    if (tempoRow) tempoRow.classList.toggle('fixed', locked);
    if (down) down.disabled = song.bpm <= lo;
    if (up) up.disabled = song.bpm >= hi;
    if (slider) {
      slider.min = String(lo);
      slider.max = String(hi);
      slider.value = String(song.bpm);
      slider.style.setProperty('--fill', ((song.bpm - lo) / Math.max(1, hi - lo) * 100).toFixed(1) + '%');
    }
  }

  /* A meter button goes straight to its meter (the tile's two numerals
     until 2026-11-30: the top one walked this family's meters, the bottom
     one swapped the family), through changeMeter, as those taps did. */
  function setMeter(num, den) {
    if (meterIsFixed() || meterCycle(den).indexOf(num) === -1) return;
    if (song.timeSignatureNumerator === num && song.timeSignatureDenominator === den) return;
    changeMeter(() => {
      song.timeSignatureDenominator = den;
      song.timeSignatureNumerator = num;
    });
  }
  document.getElementById('meter-seg').addEventListener('click', e => {
    const b = e.target.closest('.meter-btn');
    if (b) setMeter(Number(b.dataset.num), Number(b.dataset.den));
  });

  /* A new meter re-bars the same music rather than re-cutting it. The
     number of bars is the one thing that cannot stay put: a bar of 6/8 is
     two beats where a bar of 4/4 is four, so two bars of 4/4 are four bars
     of 6/8 — holding the bar count is what used to push half the piece
     off the end and leave it waiting offstage. So the beats on screen are
     counted first, and afterwards the song is given however many bars it
     takes to hold them all.

     It is the beats *on screen* that are counted, not everything the
     tracks are holding: a bar the user has stepped away with the − button
     is meant to be gone from view, and re-barring must not bring it back.

     A remainder is possible when the beat itself does not divide — eight
     beats need three bars of 3/4, and the ninth comes up empty — and a
     long piece can need more bars than there may be. Either way the bars
     on screen are no longer the length of the music, so the length it had
     is remembered (rebarred): as long as nobody has changed the number of
     bars since, the next meter is worked out from that, and going there
     and back gives the piece you started with (2026-12-27, bug 19). A
     note written in one of the added beats counts, and keeps its bar.

     Every section is re-barred the same way, the ones off screen too:
     the meter belongs to the whole piece (SECTIONS). */
  let rebarred = null;     // { meter, bars: [as left], beats: [the music's own length] }, one of each per section
  const meterName = () => song.timeSignatureNumerator + '/' + song.timeSignatureDenominator;

  /* Section k's beats up to its last note, or the end of its last join,
     among the first `shown`. */
  function beatsWritten(k, shown) {
    let last = 0;
    song.tracks.forEach(t => {
      const part = t.parts[k] || {};
      (part.beats || []).slice(0, shown).forEach((b, i) => { if (b.cells.some(Boolean)) last = Math.max(last, i + 1); });
      Object.keys(part.links || {}).forEach(i => {
        if (part.links[i] && Number(i) + 1 < shown) last = Math.max(last, Number(i) + 2);
      });
    });
    return last;
  }

  function changeMeter(apply) {
    stashSection();
    const was = rebarred && rebarred.meter === meterName()
      && rebarred.bars.join() === song.sectionBars.join() ? rebarred.beats : null;
    const held = song.sectionBars.map((bars, k) => {
      const shown = bars * beatsPerMeasure();
      return was ? Math.max(was[k], beatsWritten(k, shown)) : shown;
    });
    const familyBefore = familyOf();
    apply();
    if (familyOf() !== familyBefore) replainEmptyBeats();
    const needs = held.map(beats => Math.ceil(beats / beatsPerMeasure()));
    song.sectionBars = needs.map(need => Math.max(1, Math.min(maxMeasuresAllowed(), need)));
    song.measures = song.sectionBars[song.section];
    rebarred = { meter: meterName(), bars: song.sectionBars.slice(), beats: held };
    const need = Math.max.apply(null, needs);

    updateMeterDisplay();
    updateMeasureDisplay();
    conformAllTracks();
    if (isPlaying) resyncPlayback();
    render();
    syncSettings();

    /* Sixteen bars is the ceiling, so a long piece in a meter that counts
       fewer beats to the bar can run past the end. Nothing is lost — the
       surplus beats are waiting, not deleted — but say so. */
    if (need > maxMeasuresAllowed()) {
      toast(maxMeasuresAllowed() === 1
        ? 'One bar is the limit here — the rest is waiting for a wider meter'
        : maxMeasuresAllowed() + ' bars is the limit — the rest is waiting for a wider meter');
    }
  }

  /* Crossing between simple and compound (4/4 ↔ 6/8): a beat with
     nothing written in it takes the new meter's plain division — three
     dots in 6/8, two in 4/4 — instead of keeping its old count and
     turning into a duplet or triplet nobody asked for. A beat with notes
     in it keeps its dots as written, so a 4/4 rhythm carried into 6/8
     stays the two-dot (duplet) shape the − button gives. A beat joined
     to a neighbour counts as written too: it may be holding a long note.
     Every section, on screen or not, and the beats waiting offstage. */
  function replainEmptyBeats() {
    const plain = defaultSubdivision();
    song.tracks.forEach(t => {
      ensureParts(t);
      const lists = t.parts.map((p, k) => ({
        beats: k === song.section ? t.beats : (p && p.beats) || [],
        links: (k === song.section ? t.links : p && p.links) || {}
      }));
      lists.forEach(({ beats, links }) => {
        beats.forEach((b, i) => {
          if (!b || b.slots === plain) return;
          if (b.cells.some(Boolean)) return;
          if (links[i] || links[i - 1]) return;
          b.slots = plain;
          b.cells = Array.from({ length: plain }, () => false);
        });
      });
    });
  }

  /* ---- how many measures ---- */
  const measuresValue = document.getElementById('measures-value');
  const measuresUnit  = document.getElementById('measures-unit');
  const measuresMinus = document.getElementById('measures-minus');
  const measuresPlus  = document.getElementById('measures-plus');
  const measureStepper = document.getElementById('measure-stepper');
  const MAX_MEASURES = 16;   // in each section (SECTIONS)

  /* Disabled and absent mean different things here, and both are used.
     A greyed − at one bar is the length of the piece talking: there is
     nothing below one, and saying so is more use than the button
     vanishing every time you reach the bottom. A − that a lesson has
     taken away is not a limit but a rule, and rules are removed rather
     than greyed, so that button is not drawn at all. */
  function updateMeasureDisplay() {
    measuresValue.textContent = String(song.measures);
    measuresUnit.textContent = song.measures === 1 ? 'bar' : 'bars';
    measuresMinus.disabled = song.measures <= 1;
    measuresPlus.disabled = song.measures >= maxMeasuresAllowed();
    showHide(measuresMinus, canRemoveMeasures());
    showHide(measuresPlus, canAddMeasures());
    measureStepper.classList.toggle('fixed', !canAddMeasures() && !canRemoveMeasures());
    syncSetup();
  }

  measuresMinus.addEventListener('click', () => {
    if (!canRemoveMeasures() || song.measures <= 1) return;
    song.measures--;
    afterLengthChange();
  });
  measuresPlus.addEventListener('click', () => {
    if (!canAddMeasures() || song.measures >= maxMeasuresAllowed()) return;
    song.measures++;
    afterLengthChange();
  });

  function afterLengthChange() {
    updateMeasureDisplay();
    conformAllTracks();
    if (isPlaying) resyncPlayback();
    render();
    syncSettings();
  }

  /* ---- sections ----
     The picker sits beside View: a numbered button for each section, and
     a + for another. With only one there is nothing to pick between, so
     it is the + alone, named. What a section is, and how they follow one
     another, is in SECTIONS.

     Adding or taking away a section is a change of length, so it asks
     what the bar counter asks; looking at one is reading, and is always
     allowed. */
  const SECTION_MARK = '<svg class="section-mark" viewBox="0 0 24 24" aria-hidden="true">'
    + '<rect x="2.5" y="5" width="8" height="14" rx="2"/><rect x="13.5" y="5" width="8" height="14" rx="2"/></svg>';

  function canAddSections()    { return canAddMeasures() && sectionCount() < MAX_SECTIONS; }
  function canRemoveSections() { return canRemoveMeasures() && sectionCount() > 1; }

  function barsWord(n) { return n === 1 ? '1 bar' : n + ' bars'; }

  var lastSectionChips = '';   // the numbers as last drawn, for the section menu's own row (var: the picker can be drawn before this line runs)

  /* Looked up each time rather than held: the music stopping calls this,
     and must be able to before this part of the file has run. */
  function updateSectionPicker() {
    const picker = document.getElementById('section-picker');
    const present = document.getElementById('present-sections');
    if (!picker) return;
    const n = sectionCount();
    const playingNow = isPlaying && started;
    const chips = song.sectionBars.map((bars, k) => {
      const here = k === song.section;
      const title = k === queuedSection
        ? 'Section ' + (k + 1) + ' comes in next — tap again to change your mind'
        : playingNow
        ? (here ? 'Section ' + (k + 1) + ' is playing' : 'Play section ' + (k + 1) + ' next')
        : 'Section ' + (k + 1) + ' (' + barsWord(bars) + ')'
          + (here ? ' — tap again to add a section, or copy, clear or delete this one' : '');
      return '<button class="section-chip' + (here ? ' active' : '') + (k === queuedSection ? ' queued' : '')
        + '" data-section="' + k + '" aria-pressed="' + here + '" title="' + title + '">' + (k + 1) + '</button>';
    }).join('');

    picker.classList.toggle('single', n === 1);
    /* Three or four on a phone: one chip — the section on screen — that
       opens the section menu with the numbers in it (CSS shows it ≤480 px). */
    picker.classList.toggle('many', n >= 3);
    const compact = n >= 3
      ? '<button class="section-compact" title="Sections — the one on screen is ' + (song.section + 1)
        + (queuedSection >= 0 ? ', ' + (queuedSection + 1) + ' comes in next' : '') + '" aria-label="Sections">'
        + SECTION_MARK + (song.section + 1) + (queuedSection >= 0 ? ' › ' + (queuedSection + 1) : '')
        + '<span class="section-compact-caret" aria-hidden="true">▴</span></button>'
      : '';
    if (n === 1) {
      picker.hidden = !canAddSections();
      picker.innerHTML = '<button class="section-add section-add-wide" title="Add a section — another part, with music of its own, on the same instruments">'
        + SECTION_MARK + '<span class="section-add-plus">+</span><span class="tool-label">Section</span></button>';
    } else {
      picker.hidden = false;
      picker.innerHTML = SECTION_MARK + chips + (canAddSections()
        ? '<button class="section-add step-btn" title="Add a section" aria-label="Add a section">+</button>' : '')
        + compact;
    }
    // the menu's own numbers, if it is open with them
    const numbers = document.getElementById('section-menu-numbers');
    if (numbers && !numbers.hidden) numbers.innerHTML = chips;
    lastSectionChips = chips;
    if (present) {
      present.hidden = n < 2;
      present.innerHTML = n < 2 ? '' : chips;
    }
  }

  /* A tap on a section's number. While the music plays it says which
     section comes in next, at the end of the one playing — never in the
     middle of it. */
  function chooseSection(k, anchor) {
    if (k < 0 || k >= sectionCount()) return;
    if (isPlaying && started) { queueSection(k); return; }
    if (k === song.section) {
      if (anchor && !presentMode) toggleSectionMenu(anchor);
      return;
    }
    closeSectionMenu();
    showSection(k);
  }

  function queueSection(k) {
    if (queuedSection === k) queuedSection = -1;                              // tapped again: never mind
    else if (k === song.section && playMode() === 'loop') queuedSection = -1; // it is going round already
    else queuedSection = k;
    if (nextPassToCome()) resyncPlayback();      // what comes next may be on the books already
    updateSectionPicker();
  }

  function showSection(k) {
    if (k === song.section || k < 0 || k >= sectionCount()) return;
    keepWordEdit();
    stashSection();
    loadSection(k);
    afterSectionChange();
  }

  function afterSectionChange() {
    currentPage = 0;
    if (stage.scrollLeft) stage.scrollTo({ left: 0 });
    updateMeasureDisplay();
    render();
    syncSettings();
  }

  /* Another section: empty, as long as the one on screen, or a copy of
     one — the way to a B that is the A with a change or two. */
  function addSection(copyFrom) {
    if (!canAddSections()) return;
    closeSectionMenu();
    if (isPlaying) stopPlayback();
    keepWordEdit();
    stashSection();
    const copy = copyFrom != null;
    rebarred = null;      // (the lengths it remembers are by section: changeMeter)
    song.sectionBars.push(song.sectionBars[copy ? copyFrom : song.section]);
    song.tracks.forEach(t => t.parts.push(copy ? copyPart(t.parts[copyFrom]) : emptyPart()));
    const k = sectionCount() - 1;
    loadSection(k);
    afterSectionChange();
    // (added from Look → Style itself, the ways they play are already on screen: no need to point there)
    const stylePane = document.getElementById('look-style');
    const styleUp = document.getElementById('soundlook-popover').classList.contains('open')
      && !document.getElementById('look-pane').hidden && stylePane && !stylePane.hidden;
    toast(copy ? 'Section ' + (k + 1) + ' starts as a copy of section ' + (copyFrom + 1)
      : k === 1 && !styleUp ? 'Section 2 added — Look → Style, under Sections, says how the sections follow one another'
      : 'Section ' + (k + 1) + ' added');
  }

  function clearSection() {
    if (!rhythmEditable()) return;
    const k = song.section;
    closeSectionMenu();
    if (sectionHasNotes(k) && !confirm('Clear every note in section ' + (k + 1) + '?')) return;
    dismissWordEdit();
    song.tracks.forEach(t => { t.beats = []; t.links = {}; delete t.words; });
    conformAllTracks();
    if (isPlaying) resyncPlayback();
    render();
  }

  function deleteSection() {
    if (!canRemoveSections()) return;
    const k = song.section;
    closeSectionMenu();
    if (sectionHasNotes(k) && !confirm('Delete section ' + (k + 1) + ' and all the music in it? This cannot be undone.')) return;
    if (isPlaying) stopPlayback();
    dismissWordEdit();
    stashSection();
    rebarred = null;
    song.sectionBars.splice(k, 1);
    song.tracks.forEach(t => t.parts.splice(k, 1));
    // the order loses that section's steps, and the later sections move up one
    song.play.order = mergeSteps(song.play.order.filter(st => st[0] !== k)
      .map(st => [st[0] > k ? st[0] - 1 : st[0], st[1]]));
    loadSection(Math.min(k, sectionCount() - 1));   // the one on screen is gone: nothing to stash
    afterSectionChange();
    toast('Section ' + (k + 1) + ' deleted');
  }

  function onSectionTap(e) {
    if (e.target.closest('.section-add')) { e.stopPropagation(); addSection(null); return; }
    const compact = e.target.closest('.section-compact');
    if (compact) { e.stopPropagation(); toggleSectionMenu(compact, true); return; }
    const chip = e.target.closest('.section-chip');
    if (!chip) return;
    e.stopPropagation();
    chooseSection(Number(chip.dataset.section), chip);
  }
  document.getElementById('section-picker').addEventListener('click', onSectionTap);
  document.getElementById('present-sections').addEventListener('click', onSectionTap);

  /* ---- one section's menu: a second tap on the section on screen ---- */
  const sectionMenu = document.getElementById('section-menu');
  const sectionNewBtn = document.getElementById('section-new-btn');
  const sectionCopyBtn = document.getElementById('section-copy-btn');
  const sectionClearBtn = document.getElementById('section-clear-btn');
  const sectionDeleteBtn = document.getElementById('section-delete-btn');

  /* withNumbers: the phone's compact chip (D4, 2026-11-30) — the numbers
     come first, to show a section or, while it plays, to say which comes
     in next; the section's own actions follow when the music is still. */
  function toggleSectionMenu(anchor, withNumbers) {
    if (sectionMenu.classList.contains('open')) { closeSectionMenu(); return; }
    const playingNow = isPlaying && started;
    const numbers = document.getElementById('section-menu-numbers');
    numbers.hidden = !withNumbers;
    showHide(sectionNewBtn, canAddSections() && !playingNow);
    showHide(sectionCopyBtn, canAddSections() && !playingNow);
    showHide(sectionClearBtn, rhythmEditable() && !playingNow);
    showHide(sectionDeleteBtn, canRemoveSections() && !playingNow);
    if (!withNumbers && !canAddSections() && !rhythmEditable() && !canRemoveSections()) return;   // nothing to offer
    // the numbers as the picker last drew them (redrawing the picker here would take the anchor away)
    if (withNumbers) numbers.innerHTML = lastSectionChips;
    closeSettings();
    closeSound();
    const k = song.section;
    document.getElementById('section-menu-title').textContent = 'Section ' + (k + 1);
    document.getElementById('section-new-label').textContent = 'New empty section ' + (sectionCount() + 1);
    document.getElementById('section-copy-label').textContent = 'Copy into a new section ' + (sectionCount() + 1);
    document.getElementById('section-delete-label').textContent = 'Delete section ' + (k + 1);
    positionPopover(anchor, sectionMenu);
  }

  function closeSectionMenu() { sectionMenu.classList.remove('open'); }

  sectionNewBtn.addEventListener('click', () => addSection(null));
  sectionCopyBtn.addEventListener('click', () => addSection(song.section));
  sectionClearBtn.addEventListener('click', clearSection);
  sectionDeleteBtn.addEventListener('click', deleteSection);
  sectionMenu.addEventListener('click', e => e.stopPropagation());
  document.getElementById('section-menu-numbers').addEventListener('click', e => {
    const chip = e.target.closest('.section-chip');
    if (!chip) return;
    const k = Number(chip.dataset.section);
    if (isPlaying && started) { queueSection(k); return; }   // the menu stays, showing what comes next
    closeSectionMenu();
    if (k !== song.section) showSection(k);
  });
  document.addEventListener('click', closeSectionMenu);

  /* ==================================================================
     SOUND — the popover
     ================================================================== */

  const metronomeToggle = document.getElementById('metronome-toggle');
  const voicesToggle    = document.getElementById('voices-toggle');
  const soundVoices     = document.getElementById('sound-voices');
  const countInToggle   = document.getElementById('count-in-toggle');

  /* The switch over the instruments reads them the way a group's switch
     does in Layout settings: on when every one sounds, off when none
     does, and halfway when some do. */
  function voicesState() {
    const on = song.tracks.filter(trackSounds).length;
    return on === song.tracks.length ? 'all' : on === 0 ? 'none' : 'some';
  }

  function syncSound() {
    metronomeToggle.classList.toggle('active', metronomeOn);
    countInToggle.classList.toggle('active', countInOn);
    const state = voicesState();
    voicesToggle.classList.toggle('active', state === 'all');
    voicesToggle.classList.toggle('partial', state === 'some');

    /* One row per line of the score, in its order, with its picture —
       two lines playing the same instrument are two rows. A muted line
       is silent anyway; its picture is greyed here as it is there. */
    soundVoices.innerHTML = '';
    song.tracks.forEach((track, i) => {
      const meta = instrumentMeta(track.instrument);
      const wrap = document.createElement('div');
      wrap.className = 'voice-row' + (trackSounds(track) ? '' : ' silent');
      const row = document.createElement('button');
      row.className = 'voice-switch' + (trackSounds(track) ? ' active' : '')
        + (trackMuted(track, i) ? ' muted' : '');
      row.setAttribute('aria-pressed', trackSounds(track) ? 'true' : 'false');
      row.title = trackSounds(track) ? 'Stop sounding the ' + meta.label : 'Sound the ' + meta.label;
      const img = document.createElement('img');
      img.src = instrumentImage(track.instrument);
      img.alt = '';
      const name = document.createElement('span');
      name.className = 'voice-name';
      name.textContent = meta.label;
      const pill = document.createElement('span');
      pill.className = 'switch';
      pill.setAttribute('aria-hidden', 'true');
      row.append(img, name, pill);
      row.addEventListener('click', () => {
        if (trackSounds(track)) silenced.add(track); else silenced.delete(track);
        resyncPlayback();
        syncSound();
      });
      wrap.append(row, buildVolumeSlider(track, meta));
      soundVoices.appendChild(wrap);
    });
  }

  /* How loud the line plays, under its switch. Saved with the piece
     (trackVolume) — unlike the switch above it, which is how today's
     lesson is being played. A slider moved mid-playback is heard on the
     next note. */
  function buildVolumeSlider(track, meta) {
    const level = document.createElement('div');
    level.className = 'voice-level';
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.className = 'slider voice-slider';
    slider.min = '0';
    slider.max = String(VOLUME_MAX * 100);
    slider.step = '5';
    slider.value = String(Math.round(trackVolume(track) * 100));
    slider.setAttribute('aria-label', meta.label + ' volume');
    const readout = document.createElement('span');
    readout.className = 'slider-readout';
    readout.textContent = slider.value + '%';
    slider.addEventListener('input', () => {
      const pct = Number(slider.value);
      if (pct === 100) delete track.volume; else track.volume = pct / 100;
      readout.textContent = pct + '%';
      resyncPlayback();
      scheduleAutosave();
    });
    /* Let go, and hear where it landed — unless it is playing, when the
       music already says so. */
    slider.addEventListener('change', () => { if (!isPlaying) auditionTrack(track); });
    /* Double-click the number to put it back as the instrument was tuned. */
    readout.title = 'Double-click for 100%';
    readout.addEventListener('dblclick', () => {
      delete track.volume;
      slider.value = '100';
      readout.textContent = '100%';
      resyncPlayback();
      scheduleAutosave();
    });
    level.append(slider, readout);
    return level;
  }

  /* Each is read at the moment a sound is handed over; what has been
     handed over already is looked at again (resyncPlayback), so a switch
     flipped mid-playback is heard at once. */
  metronomeToggle.addEventListener('click', () => {
    metronomeOn = !metronomeOn;
    resyncPlayback();
    syncSound();
  });
  countInToggle.addEventListener('click', () => {
    countInOn = !countInOn;
    syncSound();
  });
  voicesToggle.addEventListener('click', () => {
    const on = voicesState() !== 'all';
    song.tracks.forEach(t => { if (on) silenced.delete(t); else silenced.add(t); });
    resyncPlayback();
    syncSound();
  });



  /* ==================================================================
     EDITING A SYLLABLE
     ------------------------------------------------------------------
     Double-click what is written under a note and it becomes a little
     box to type in (A LINE'S OWN WORDS). Space keeps it — what was there,
     when nothing was typed — and moves on to
     the line's next note, so "wet dogs sleep all day" is typed as it is
     said (pasted, it lands a word to a note); Enter keeps it and stops, Esc stops without keeping, and a
     click anywhere else keeps it. Leaving a box empty gives the note its
     counting syllable back.

     Every edit ends in render(), which rebuilds the score, so the box is
     not kept in the page: `wordEdit` says which note is being written and
     render() puts a box back on it (mountWordInput).
     ================================================================== */

  let wordEdit = null;    // { track, note, draft, shown, fresh, typed } while a note is being written
  let wordInput = null;   // the box on screen for it

  function startWordEdit(track, note) {
    if (!wordsEditable() || song.tracks.indexOf(track) === -1) return;
    if (wordEdit) commitWordEdit();
    wordEdit = { track: track, note: note, draft: null, shown: '', fresh: true };
    if (!mountWordInput()) wordEdit = null;
  }

  function wordCell(track, note) {
    const i = song.tracks.indexOf(track);
    return grid.querySelector('.track[data-track="' + i + '"] .word-container[data-note="' + note + '"]');
  }

  function sizeWordInput(input) {
    input.style.width = 'calc(' + Math.max(2, input.value.length + 1) + 'ch + 12px)';
  }

  function mountWordInput() {
    if (!wordEdit) return false;
    const cell = wordCell(wordEdit.track, wordEdit.note);
    if (!cell) return false;
    // Space can walk off the page: follow it
    const beatEl = cell.closest('.group');
    if (isPaged() && beatEl) goToPage(pageOfBeat(Number(beatEl.dataset.beat)));
    else cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (wordEdit.draft === null) {
      const shown = cell.querySelector('.word');
      wordEdit.shown = shown && shown.textContent !== '-' ? shown.textContent : '';
      // words typed or pasted past the last note arrive here to carry on
      wordEdit.draft = wordEdit.carry ? wordEdit.carry : wordEdit.shown;
      if (wordEdit.carry) { wordEdit.fresh = false; wordEdit.typed = true; }
    }
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'word-input';
    input.value = wordEdit.draft;
    input.spellcheck = false;
    input.autocomplete = 'off';
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('aria-label', 'What this note says');
    sizeWordInput(input);
    cell.classList.add('editing');
    cell.appendChild(input);
    wordInput = input;

    input.addEventListener('input', () => {
      if (input !== wordInput) return;
      if (!takeSpace(input)) {
        wordEdit.typed = true;
        wordEdit.draft = cleanWord(input.value);
        sizeWordInput(input);
      }
    });
    input.addEventListener('keydown', e => {
      if (input !== wordInput) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        endWordEdit(commitWordEdit());
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        endWordEdit(false);
      }
    });
    // clicking away keeps what was typed
    input.addEventListener('blur', () => {
      if (input !== wordInput) return;
      endWordEdit(commitWordEdit());
    });
    input.addEventListener('dblclick', e => e.stopPropagation());
    input.focus({ preventScroll: true });
    if (wordEdit.fresh) { input.select(); wordEdit.fresh = false; }
    // pasted words still to place: the next one goes on the next note
    if (/\s/.test(input.value)) setTimeout(() => { if (input === wordInput) takeSpace(input); }, 0);
    return true;
  }

  /* A space in the box is the word ending. It is read from the text
     rather than from the key, because a tablet's keyboard does not
     always say which key it was, and a pasted "wet dogs sleep all day"
     should land one word to a note just as typing it would. Whatever
     follows the space is carried on to the next note.

     A box opens with its word selected, so a Space pressed straight away
     lands on top of it. Nothing was typed there: the word stays, and Space
     only steps on (2026-12-27, bug 9). To clear a word, delete it first. */
  function takeSpace(input) {
    const parts = input.value.split(/\s+/);
    if (parts.length < 2) return false;
    const track = wordEdit.track, next = wordEdit.note + 1;
    const left = input.value.trim();
    if (!wordEdit.typed && (left === '' || left === wordEdit.draft)) {
      moveWordEdit(track, next, '');
      return true;
    }
    wordEdit.draft = cleanWord(parts[0]);
    commitWordEdit();
    moveWordEdit(track, next, parts.slice(1).join(' ').trim());
    return true;
  }

  /* Write what is in the box into the line. True if the line changed. A
     note left saying exactly the syllable it already said stays a
     counted note, so turning the counting system over later still
     reaches it. */
  function commitWordEdit() {
    if (!wordEdit) return false;
    const track = wordEdit.track, note = wordEdit.note;
    const text = cleanWord(wordEdit.draft || '');
    const before = (track.words && track.words[note]) || '';
    if (text === before) return false;
    if (!before && text === wordEdit.shown) return false;
    const words = (track.words || []).slice();
    while (words.length <= note) words.push('');
    words[note] = text;
    const clean = normalizeWords(words);
    if (clean.some(Boolean)) track.words = clean; else delete track.words;
    return true;
  }

  // On to another note of the same line, or done at the end of it.
  function moveWordEdit(track, note, carry) {
    wordInput = null;             // the render below takes the box away; that is not a blur
    wordEdit = note < notesOnLine(track)
      ? { track: track, note: note, draft: null, shown: '', fresh: true, carry: carry || '' }
      : null;
    renderLine(track);            // …and puts one on the next note
  }

  function endWordEdit(changed) {
    const input = wordInput;
    const track = wordEdit && wordEdit.track;
    wordInput = null;
    wordEdit = null;
    if (changed) { renderLine(track); return; }
    // nothing to redraw: just take the box away, so a click elsewhere still lands
    if (input) {
      const cell = input.closest('.word-container');
      if (cell) cell.classList.remove('editing');
      input.remove();
    }
  }

  /* Another section is coming on screen, often by itself as the music goes
     on: what was typed is kept, as clicking away would keep it, in the
     section it was typed in (2026-12-27, bug 10). Before stashSection(). */
  function keepWordEdit() {
    if (wordEdit) commitWordEdit();
    dismissWordEdit();
  }

  // A different piece has come on screen: the note being written went with the old one.
  function dismissWordEdit() {
    wordEdit = null;
    wordInput = null;
  }


  /* ==================================================================
     SETTINGS
     ================================================================== */

  const systemSelect    = document.getElementById('syllable-system');
  const systemField     = document.getElementById('syllable-system-field');

  SYLLABLE_SYSTEMS.forEach(name => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = name;
    systemSelect.appendChild(opt);
  });

  /* Each switch is one key of `view`; flipping it saves, and re-renders
     only when the page actually looks different afterwards. */
  const SWITCHES = [
    { id: 'dots-show-toggle',    key: 'showDots' },          // Layout settings' On the page switch until 2026-12-21
    { id: 'syllables-toggle',    key: 'showSyllables' },
    { id: 'words-toggle',        key: 'showWords' },
    { id: 'bar-numbers-toggle',  key: 'showBarNumbers' },
    { id: 'beat-numbers-toggle', key: 'showBeatNumbers' }
  ];

  /* Light up while it plays: Notes · Dots · Both · Off (2026-11-30, Song
     Writer's one choice — two switches until then). Still the same two view
     prefs, lightNotes and lightBeats, so nothing stored changes and the
     Music Stand's View reaches them as before. Nothing is drawn
     differently, only a body class — so no render, and changing it
     mid-playback does not interrupt what is lit. With the dots hidden
     there is no box of dots to light, so Dots and Both wait for them. */
  const lightSeg = document.getElementById('light-seg');
  const LIGHTS = { notes: [true, false], dots: [false, true], both: [true, true], off: [false, false] };
  function lightValue() {
    return view.lightNotes ? (view.lightBeats ? 'both' : 'notes') : (view.lightBeats ? 'dots' : 'off');
  }
  lightSeg.addEventListener('click', e => {
    const b = e.target.closest('.seg-btn');
    if (!b || b.disabled || !LIGHTS[b.dataset.light]) return;
    [view.lightNotes, view.lightBeats] = LIGHTS[b.dataset.light];
    saveViewPrefs();
    syncSettings();
  });

  const layoutPagesBtn  = document.getElementById('layout-pages');
  const layoutSystemsBtn = document.getElementById('layout-systems');
  const layoutScrollBtn = document.getElementById('layout-scroll');
  const perPageLabel    = document.getElementById('per-page-label');
  const perPageField    = document.getElementById('per-page-field');
  const perPageRow      = document.getElementById('per-page-row');
  const zoomField       = document.getElementById('zoom-field');
  const zoomSlider      = document.getElementById('zoom-slider');
  const zoomReadout     = document.getElementById('zoom-readout');

  PER_PAGE_CHOICES.forEach(n => {
    const chip = document.createElement('button');
    chip.className = 'chip-btn';
    chip.dataset.perPage = String(n);
    chip.textContent = String(n);
    chip.addEventListener('click', () => {
      view.measuresPerPage = n;
      /* The number belongs to both block layouts, so asking for one from
         Scroll lands on Pages — the layout the number first meant. */
      if (!inBlocks()) view.layout = 'pages';
      currentPage = 0;
      saveViewPrefs();
      syncSettings();
      /* Systems redraw: how many bars to a line changes what is built,
         not just what is looked at. */
      if (isSystems()) render(); else applyLayout();
    });
    perPageRow.appendChild(chip);
  });

  /* Going in or out of systems rebuilds the score — it is cut into
     blocks as it is built — where the other two only change the window. */
  function setLayout(mode) {
    const was = view.layout;
    view.layout = mode;
    currentPage = 0;
    saveViewPrefs();
    syncSettings();
    if (mode === 'systems' || was === 'systems') render(); else applyLayout();
  }
  layoutPagesBtn.addEventListener('click', () => setLayout('pages'));
  layoutSystemsBtn.addEventListener('click', () => setLayout('systems'));
  layoutScrollBtn.addEventListener('click', () => setLayout('scroll'));

  zoomSlider.addEventListener('input', () => {
    view.zoomPct = Number(zoomSlider.value);
    zoomReadout.textContent = view.zoomPct + '%';
    if (view.layout === 'scroll') applyLayout();
  });
  zoomSlider.addEventListener('change', saveViewPrefs);

  /* Text size: the syllables and words alone, as Rhythm Poetry's. The
     notes keep their size; the layout pass measures every word, so a
     bigger one widens its beat — a full render, always. One per frame
     while the slider is dragged. */
  const textSizeField   = document.getElementById('text-size-field');
  const textSizeSlider  = document.getElementById('text-size-slider');
  const textSizeReadout = document.getElementById('text-size-readout');
  let textSizeFrame = 0;

  function applyTextSize() {
    view.textPct = clampTextPct(view.textPct);
    document.documentElement.style.setProperty('--text-scale', String(view.textPct / 100));
    textSizeSlider.value = String(view.textPct);
    textSizeReadout.textContent = view.textPct + '%';
  }

  textSizeSlider.addEventListener('input', () => {
    view.textPct = clampTextPct(textSizeSlider.value);
    applyTextSize();
    cancelAnimationFrame(textSizeFrame);
    textSizeFrame = requestAnimationFrame(render);
  });
  textSizeSlider.addEventListener('change', saveViewPrefs);
  textSizeReadout.title = 'Double-click for 100%';
  textSizeReadout.addEventListener('dblclick', () => {
    view.textPct = 100;
    applyTextSize();
    saveViewPrefs();
    render();
  });
  applyTextSize();

  // Is anything spoken on the page at all? Text size only matters if so.
  function anythingSpoken() {
    return song.tracks.some(speechFor);
  }

  function syncSettings() {
    SWITCHES.forEach(({ id, key }) => {
      document.getElementById(id).classList.toggle('active', !!view[key]);
    });
    syncDotsButton();
    syncSystemOptions();
    systemSelect.value = view.syllableSystem;
    systemField.hidden = !view.showSyllables || systemsOffered().length < 2;
    textSizeField.hidden = !anythingSpoken();
    applyTextSize();
    /* The words switch only means something once a line has words; until
       then the note says how to give it some. */
    const anyWords = song.tracks.some(trackHasWords);
    document.getElementById('words-toggle').hidden = !anyWords;
    const wordsNote = document.getElementById('words-note');
    wordsNote.hidden = !wordsEditable();
    wordsNote.querySelector('.fold-text').textContent = (anythingSpoken() ? 'Double-click' : 'With Syllables on, double-click')
      + ' a syllable under the notes to write your own word there. Space moves on to the next note.';
    syncFoldNotes();
    const lit = lightValue();
    lightSeg.querySelectorAll('.seg-btn').forEach(b => {
      const on = b.dataset.light === lit;
      b.classList.toggle('active', on);
      b.setAttribute('aria-checked', String(on));
      b.disabled = !view.showDots && (b.dataset.light === 'dots' || b.dataset.light === 'both');
    });
    document.body.classList.toggle('hide-bar-numbers', !view.showBarNumbers);
    document.body.classList.toggle('hide-beat-numbers', !view.showBeatNumbers);
    document.body.classList.toggle('show-syllables', !!view.showSyllables);
    document.body.classList.toggle('light-beats', !!view.lightBeats);
    document.body.classList.toggle('light-notes', !!view.lightNotes);
    syncSectionPlay();
    updateSectionPicker();

    const paged = isPaged(), systems = isSystems(), blocks = inBlocks();
    layoutPagesBtn.classList.toggle('active', paged);
    layoutSystemsBtn.classList.toggle('active', systems);
    layoutScrollBtn.classList.toggle('active', !blocks);
    perPageField.hidden = !blocks;
    perPageLabel.textContent = systems ? 'Bars on a line' : 'Bars on a page';
    zoomField.hidden = blocks;

    /* Every choice stays live, even one larger than the piece. The setting
       follows the person rather than the song: someone who reads four bars
       to a page wants that back when they open a longer one, and a short
       piece simply fills a single page in the meantime. */
    perPageRow.querySelectorAll('.chip-btn').forEach(chip => {
      const n = Number(chip.dataset.perPage);
      chip.classList.toggle('active', blocks && n === view.measuresPerPage);
    });

    zoomSlider.value = String(view.zoomPct);
    zoomReadout.textContent = view.zoomPct + '%';
    // (the layout's explaining note went 2026-11-30 — Look is headings and names; its words are the buttons' tooltips)
  }

  SWITCHES.forEach(({ id, key, soft }) => {
    document.getElementById(id).addEventListener('click', () => {
      view[key] = !view[key];
      saveViewPrefs();
      syncSettings();
      if (!soft) render();
    });
  });

  systemSelect.addEventListener('change', () => {
    view.syllableSystem = systemSelect.value;
    saveViewPrefs();
    render();
  });

  /* ---- While it plays: how the sections follow one another ----
     Part of the piece rather than of the view (SECTIONS), so a change
     here is saved with the piece and nothing is redrawn. Taken up at the
     end of the section playing, if the music is going.

     In Look → Style since 2026-12-21 (the user: "include controls for
     the sections within the Style"; Setup's from 2026-11-30 until then,
     View → While it plays before that). It is there with one section too
     now — a line saying so and the way to a second — so the sections can
     be found from the menu as well as from the + at the toolbar's right. */
  const sectionPlay     = document.getElementById('section-play');
  const sectionOne      = document.getElementById('section-one');
  const sectionModes    = document.getElementById('section-modes');
  const sectionAddLink  = document.getElementById('section-add-link');
  const sectionAddLabel = document.getElementById('section-add-label');
  const sectionPlayNote = document.getElementById('section-play-note');
  const arrangementBox  = document.getElementById('arrangement');
  const arrSteps        = document.getElementById('arr-steps');
  const arrAdd          = document.getElementById('arr-add');
  const sectionEnd      = document.getElementById('section-end');

  const SECTION_PLAY_NOTES = {
    continuous: 'From the section on screen to the last, then {end}. Tap a number while it plays to go there next.',
    loop: 'The section on screen goes round and round. Tap another number while it plays, and that one comes in when this one reaches its end.',
    arranged: 'Always from the top of the order. Tap the numbers in the order they play — the same one again for another time round — and tap a step to take one away.'
  };

  function syncSectionPlay() {
    const n = sectionCount(), many = n > 1;
    const canAdd = canAddSections();
    sectionPlay.hidden = !many && !canAdd;        // one section and no way to a second: nothing to say
    if (sectionOne) sectionOne.hidden = many;
    if (sectionModes) sectionModes.hidden = !many;
    if (sectionAddLink) {
      sectionAddLink.hidden = !canAdd;
      sectionAddLabel.textContent = many ? 'Add section ' + (n + 1) : 'Add a section';
    }
    /* The picture beside the heading follows the buttons' classes by itself
       (optionPictures, at the end); a new section or a new step in the
       order moves none, so it is asked to look again — as a change event,
       which is all its library listens for, and nothing else here does. */
    const picturesLookAgain = () => sectionPlay.dispatchEvent(new Event('change', { bubbles: true }));
    if (!many) { picturesLookAgain(); return; }
    const mode = song.play.mode;
    sectionPlay.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    sectionPlay.querySelectorAll('[data-end]').forEach(b => b.classList.toggle('active', b.dataset.end === song.play.end));
    sectionEnd.hidden = mode === 'loop';
    arrangementBox.hidden = mode !== 'arranged';
    sectionPlayNote.textContent = SECTION_PLAY_NOTES[mode]
      .replace('{end}', song.play.end === 'stop' ? 'it stops' : 'round again from section 1');
    if (mode === 'arranged') renderArrangement();
    picturesLookAgain();
  }

  /* The order, as a row of steps: "1 ×3 › 2 › 1 ×3". Built by tapping
     the numbers underneath in the order they play — a number tapped
     straight after itself adds a time round rather than a step, so 1 1 1
     is "1 ×3" — and taken apart a time at a time by tapping a step. */
  function renderArrangement() {
    const n = sectionCount();
    const order = song.play.order.filter(st => st[0] < n);
    const editable = rhythmEditable();
    const bars = arrangement().reduce((sum, [s, x]) => sum + song.sectionBars[s] * x, 0);
    arrSteps.innerHTML = (order.length
      ? order.map(([s, x], i) => '<button class="arr-step" data-step="' + i + '"'
          + (editable ? ' title="Take one away"' : ' disabled') + '><b>' + (s + 1) + '</b>'
          + (x > 1 ? '<span class="arr-times">×' + x + '</span>' : '') + '</button>')
          .join('<span class="arr-then" aria-hidden="true">›</span>')
      : '<span class="arr-empty">Each section once, in turn.</span>')
      + '<span class="arr-total">' + barsWord(bars) + ' in all</span>';
    arrAdd.innerHTML = !editable ? '' : '<span class="arr-add-label">Add</span>'
      + song.sectionBars.map((_, k) => '<button class="arr-add-btn" data-add="' + k
          + '" title="Section ' + (k + 1) + ' next in the order">' + (k + 1) + '</button>').join('')
      + (order.length ? '<button class="arr-clear">Clear</button>' : '');
  }

  function setSectionPlay(changes) {
    // Arranged with nothing set yet starts from every section once, written out to change
    if (changes.mode === 'arranged' && !song.play.order.length) changes.order = arrangement().map(st => st.slice());
    Object.assign(song.play, changes);
    if (nextPassToCome()) resyncPlayback();
    syncSectionPlay();
    syncSetup();          // the Setup button's tooltip names the mode (Phase 4 fix, 2026-11-30)
    scheduleAutosave();
  }

  sectionPlay.addEventListener('click', e => {
    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn) { setSectionPlay({ mode: modeBtn.dataset.mode }); return; }
    const endBtn = e.target.closest('[data-end]');
    if (endBtn) { setSectionPlay({ end: endBtn.dataset.end }); return; }
    if (!rhythmEditable()) return;
    const add = e.target.closest('[data-add]');
    if (add) {
      const order = mergeSteps(song.play.order.concat([[Number(add.dataset.add), 1]]));
      if (order.length > ORDER_STEPS_MAX) { toast(ORDER_STEPS_MAX + ' steps is the most an order can have'); return; }
      setSectionPlay({ order: order });
      return;
    }
    const step = e.target.closest('[data-step]');
    if (step) {
      const order = song.play.order.map(st => st.slice());
      const i = Number(step.dataset.step);
      if (order[i] && --order[i][1] < 1) order.splice(i, 1);
      setSectionPlay({ order: mergeSteps(order) });
      return;
    }
    if (e.target.closest('.arr-clear')) setSectionPlay({ order: [] });
  });
  /* Another section, as the + at the toolbar's right gives: empty, as long
     as the one on screen. The popover stays, now with the ways they play. */
  if (sectionAddLink) sectionAddLink.addEventListener('click', () => addSection(null));

  /* Anchored above the button that opened it, and nudged back on screen
     if that would hang it off an edge. */
  function positionPopover(button, popover) {
    popover.classList.add('open');
    const b = button.getBoundingClientRect();
    const p = popover.getBoundingClientRect();
    let left = b.left + b.width / 2 - p.width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - p.width - 12));
    let top = b.top - p.height - 10;
    if (top < 12) top = Math.min(b.bottom + 10, window.innerHeight - p.height - 12);
    popover.style.left = left + 'px';
    popover.style.top = top + 'px';
  }

  /* ==================================================================
     THE TOOLBAR'S POPOVERS: Setup · Sound/Look (Song Writer's silos,
     2026-11-30 — Sound and View until then; Options was the third until
     2026-12-21). One open at a time; `sync` runs before it shows, so it
     is measured and placed with what it is about to hold. Look's Detail
     sets up one time family at a time, and the one you are working in is
     almost always the one you want to see first. closeSettings() and
     closeSound() are the old names, kept for their callers: each closes
     whichever is open.
     ================================================================== */
  const BAR_POPOVERS = [
    { btn: 'setup-btn',     pop: 'setup-popover',     sync: () => { syncSetup(); syncSound(); syncSettings(); } },
    { btn: 'soundlook-btn', pop: 'soundlook-popover', sync: () => { layoutFamily = familyOf(); syncSound(); syncSettings(); syncSoundLook(true); } }
  ];
  /* Anchored by its bottom edge just above the button, as Song Writer's and
     Rhythm Poetry's are — so a popover that grows while it is open (Look,
     when the syllables come on) grows upward, never down over the toolbar.
     Its max-height (style.css) keeps it under the top bar. */
  function placeAbove(button, popover) {
    popover.classList.add('open');
    const b = button.getBoundingClientRect();
    const w = popover.getBoundingClientRect().width;
    const left = Math.max(12, Math.min(b.left + b.width / 2 - w / 2, window.innerWidth - w - 12));
    popover.style.left = left + 'px';
    popover.style.top = 'auto';
    popover.style.bottom = (window.innerHeight - b.top + 10) + 'px';
  }
  function barPopoverOpen() {
    return BAR_POPOVERS.some(({ pop }) => document.getElementById(pop).classList.contains('open'));
  }
  function closeBarPopovers() {
    BAR_POPOVERS.forEach(({ btn, pop }) => {
      document.getElementById(pop).classList.remove('open');
      document.getElementById(btn).classList.remove('active');
    });
  }
  function closeSettings() { closeBarPopovers(); }
  function closeSound() { closeBarPopovers(); }

  /* Opens one from code as its button would. A caller inside a click has
     to stop that click first, or the document's own listener (below)
     closes the popover again as the click arrives there. */
  function openBarPopover(btnId) {
    const pair = BAR_POPOVERS.find(x => x.btn === btnId);
    if (!pair) return;
    const b = document.getElementById(pair.btn), p = document.getElementById(pair.pop);
    closeBarPopovers();
    closeSectionMenu();
    if (pair.sync) pair.sync();
    placeAbove(b, p);
    b.classList.add('active');
  }
  BAR_POPOVERS.forEach(({ btn, pop }) => {
    const b = document.getElementById(btn), p = document.getElementById(pop);
    b.addEventListener('click', e => {
      e.stopPropagation();
      if (p.classList.contains('open')) { closeBarPopovers(); closeSectionMenu(); }
      else openBarPopover(btn);
    });
    p.addEventListener('click', e => e.stopPropagation());
  });
  document.addEventListener('click', closeBarPopovers);
  window.addEventListener('resize', () => {
    BAR_POPOVERS.forEach(({ btn, pop }) => {
      const p = document.getElementById(pop);
      if (p.classList.contains('open')) placeAbove(document.getElementById(btn), p);
    });
  });

  /* ---- SOUND / LOOK: one button, two tabs ----
     The tab last used is remembered (view.slTab). Sound always stays (its
     instruments are always there to balance).

     LOOK'S THREE TABS (2026-12-21, the user: as Rhythm Poetry's of the
     day before — Look ran in two columns until then, and Options and a
     Layout settings sheet stood apart). Each is offered while it has
     something in it:
       Size    a lesson's View options ('view')
       Style   the same — the lights, the sections, On the page
       Detail  the layout itself — it goes with a locked layout (a
               lesson's, a shared piece's), as the way in to the Layout
               settings sheet did
     None left (a lesson without its View options): the Look tab goes,
     and the tabs with it. One left: its tab row goes. The one last used
     is remembered (view.lookTab). */
  const LOOK_TABS = ['size', 'style', 'detail'];
  function lookTabsOffered() {
    const looks = shellAllows('view'), own = layoutEditable();
    return LOOK_TABS.filter(t => (t === 'detail' ? own : looks));
  }
  function slTab() { return (view.slTab === 'sound' || !lookTabsOffered().length) ? 'sound' : 'look'; }
  function lookTab() {
    const offered = lookTabsOffered();
    return offered.indexOf(view.lookTab) !== -1 ? view.lookTab : (offered[0] || 'size');
  }
  /* `opening`: the popover is about to show — Detail's lists are only
     drawn then, or while it is up (they read consts declared below, and
     the lesson pass calls this before the rest of the file has run). */
  function syncSoundLook(opening) {
    const offered = lookTabsOffered(), look = offered.length > 0;
    const tab = slTab();
    const sub = tab === 'look' ? lookTab() : null;
    const pop = document.getElementById('soundlook-popover');
    const tabs = document.getElementById('sl-tabs');
    tabs.querySelectorAll('.seg-btn').forEach(b => {
      const on = b.dataset.sl === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    tabs.classList.toggle('single', !look);
    const subTabs = tab === 'look' && offered.length > 1;
    const lookTabs = document.getElementById('look-tabs');
    lookTabs.querySelectorAll('.seg-btn').forEach(b => {
      const on = b.dataset.look === sub;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
      b.hidden = offered.indexOf(b.dataset.look) === -1;
    });
    lookTabs.classList.toggle('single', !subTabs);
    document.getElementById('sl-head').classList.toggle('empty', !look);
    document.getElementById('sound-pane').hidden = tab !== 'sound';
    document.getElementById('look-pane').hidden = tab !== 'look';
    LOOK_TABS.forEach(t => { document.getElementById('look-' + t).hidden = t !== sub; });
    if (sub === 'detail' && (opening === true || pop.classList.contains('open'))) renderLookDetail();
  }
  /* a tab was changed with the popover up: the new one from its top, the popover where it now fits */
  function placeSoundLook() {
    const p = document.getElementById('soundlook-popover');
    if (!p.classList.contains('open')) return;
    p.scrollTop = 0;
    placeAbove(document.getElementById('soundlook-btn'), p);
  }
  document.getElementById('sl-tabs').addEventListener('click', e => {
    const b = e.target.closest('.seg-btn');
    if (!b || b.dataset.sl === slTab()) return;
    view.slTab = b.dataset.sl === 'sound' ? 'sound' : 'look';
    saveViewPrefs();
    syncSoundLook();
    placeSoundLook();
  });
  document.getElementById('look-tabs').addEventListener('click', e => {
    const b = e.target.closest('.seg-btn');
    if (!b || LOOK_TABS.indexOf(b.dataset.look) === -1 || b.dataset.look === lookTab()) return;
    view.lookTab = b.dataset.look;
    saveViewPrefs();
    syncSoundLook();
    placeSoundLook();
  });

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
  document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('.fold-note .note-i') : null;
    if (!b) return;
    const id = b.closest('.fold-note').dataset.note;
    const f = Object.assign({}, view.foldedNotes || {});
    if (f[id]) delete f[id]; else f[id] = true;
    view.foldedNotes = f;
    saveViewPrefs();
    syncFoldNotes();
  }, true);


  /* ==================================================================
     LAYOUT SETTINGS — their controls
     ------------------------------------------------------------------
     A sheet of their own until 2026-12-21; now Look → Detail (the user:
     as Rhythm Poetry's). The sheet's On the page card — the on-screen
     flags in `view` — is Look → Style's On the page, with the switches
     that were already there. Everything in Detail writes to `layout` and
     takes effect immediately, for whoever is using the app. There is no
     draft and no apply button: you are arranging the room you are
     standing in, and a student link is a photograph of it.
     ================================================================== */

  const layoutMeterSimple   = document.getElementById('layout-meter-simple');
  const layoutMeterCompound = document.getElementById('layout-meter-compound');
  const layoutMeterNote = document.getElementById('layout-meter-note');
  const layoutKitGrid   = document.getElementById('layout-kit');
  const layoutKitNote   = document.getElementById('layout-kit-note');
  const layoutKitAll    = document.getElementById('layout-kit-all');
  const layoutTonesList = document.getElementById('layout-tones');
  const layoutDivideList = document.getElementById('layout-divide');
  const layoutFamSeg    = document.getElementById('layout-fam-seg');
  const layoutVocabBox  = document.getElementById('layout-vocab');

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

  function switchRow(name, desc, on, onClick) {
    const btn = document.createElement('button');
    btn.className = 'switch-row' + (on ? ' active' : '');
    btn.innerHTML =
      '<span class="switch-text">' +
        '<span class="switch-name"></span>' +
        '<span class="switch-desc"></span>' +
      '</span><span class="switch" aria-hidden="true"></span>';
    btn.querySelector('.switch-name').textContent = name;
    btn.querySelector('.switch-desc').textContent = desc;
    if (onClick) btn.addEventListener('click', onClick);
    return btn;
  }

  /* ---- drawing one shape of the vocabulary -------------------------
     Straight through the engraver the score itself uses, and through
     beatRoles() on the way, so a picture in this sheet can never drift
     from what the same taps turn into on the page. */

  /* 15, 40 and 70 until 2026-12-21, when Detail's tiles became one small
     uniform grid (Rhythm Poetry's, the user: the pictures "resized … a
     cleaner design"). */
  const CELL_SLOT_W = 11.5;
  const CELL_SIZE_H = 30;
  const JOIN_CELL_W = 54;   // the widest a joined-note picture may grow to

  function cellMap(pattern, slots, compound) {
    const flags = patternToFlags(pattern);
    const colours = beatRoles({ slots: slots, cells: flags });
    return RN.buildMap({
      compound: compound,
      beats: [{ slots: slots, roles: rolesToNotation(colours) }]
    });
  }

  function engraveCell(pattern, slots, compound) {
    const map = cellMap(pattern, slots, compound);
    const sizeH = CELL_SIZE_H;
    const boxH = sizeH + (map.tuplets.length ? RN.notationHeadroom(sizeH) : 0);
    const centres = [];
    for (let i = 0; i < slots; i++) centres.push(CELL_SLOT_W / 2 + i * CELL_SLOT_W);
    return RN.engrave({
      roles: map.roles, slotTicks: map.slotTicks, slotBeat: map.slotBeat,
      slotSubGroup: map.slotSubGroup, tuplets: map.tuplets, compound: map.compound,
      slotCentres: centres,
      width: CELL_SLOT_W * slots,
      height: boxH,
      sizeHeight: sizeH
    });
  }

  /* A note made by joining beats, drawn the way the score would draw it.
     The box is only as wide as the drawing needs: a whole note is one
     notehead and seven silent slots after it, and a cell padded out to
     four beats would be mostly empty paper. */
  function engraveJoin(beats, compound) {
    const plain = compound ? 3 : 2;
    const flags = [];
    for (let i = 0; i < beats * plain; i++) flags.push(i === 0);
    const colours = RN.rolesFromFlags(flags);

    const spec = [];
    for (let b = 0; b < beats; b++) {
      spec.push({ slots: plain, roles: colours.slice(b * plain, b * plain + plain) });
    }
    const map = RN.buildMap({ compound: compound, beats: spec });

    /* How much of the run the drawing actually uses, asked of the
       engraver rather than guessed. Most of these are one notehead with
       several silent slots trailing after it — a box padded out to four
       beats would be mostly empty paper — but not all: three
       dotted-quarter beats joined are a dotted half tied to a dotted
       quarter, and a box cut to one notehead would drop the second one
       over the side. */
    let last = 0;
    RN.plan(map).forEach(it => { if (it.slot > last) last = it.slot; });
    const span = last + 1.5;
    const slotW = Math.max(4, Math.min(CELL_SLOT_W, JOIN_CELL_W / span));

    const centres = [];
    for (let i = 0; i < flags.length; i++) centres.push(slotW / 2 + i * slotW);
    return RN.engrave({
      roles: map.roles, slotTicks: map.slotTicks, slotBeat: map.slotBeat,
      slotSubGroup: map.slotSubGroup, tuplets: map.tuplets, compound: map.compound,
      slotCentres: centres,
      width: span * slotW,
      height: CELL_SIZE_H,
      sizeHeight: CELL_SIZE_H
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

  /* What a shape sounds like, independent of the grid it is stored on.

     A quarter note can be written as XO on the eighth grid or XOOO on
     the sixteenth one, and those engrave to the same picture. A teacher
     should be asked about it once.

     Engrave the shape at a fixed width, with the notes at their real
     positions in the beat rather than one per column, and use the
     drawing itself as the signature. Nothing else is as trustworthy:
     two shapes are the same picture exactly when they draw the same
     picture, and that stays true however the engraver's own rules — or
     beatRoles' deliberate exceptions — change underneath.

     It settles the awkward cases correctly and for the right reason. A
     quarter written on the triplet grid loses its bracket, because the
     engraver drops a tuplet with only one note in it, so it folds into
     the plain quarter. XXOO on sixteenths keeps its eighth rest, because
     beatRoles says that is what it is, so it does not fold into XXOX.

     The width is generous so the one length that depends on column
     width, a partial beam's stub, clamps to the same value at every
     division. */
  const SIG_W = 240;
  const SIG_SIZE_H = 40;   // its own size: a signature must not change when the tiles are resized
  function soundSignature(pattern, slots, compound) {
    const beat = compound ? COMPOUND_BEAT : SIMPLE_BEAT;
    const per = beat / slots;
    const map = cellMap(pattern, slots, compound);
    const centres = [];
    for (let i = 0; i < slots; i++) centres.push((i * per / beat) * SIG_W);
    return RN.engrave({
      roles: map.roles, slotTicks: map.slotTicks, slotBeat: map.slotBeat,
      slotSubGroup: map.slotSubGroup, tuplets: map.tuplets, compound: map.compound,
      slotCentres: centres,
      width: SIG_W,
      height: SIG_SIZE_H,
      sizeHeight: SIG_SIZE_H
    });
  }

  /* Every shape the app can write in one family, folded down to one
     entry per distinct sound and drawn from the sparsest grid it fits
     on, which is the simplest picture.

     The fold runs across the whole family, not group by group, so a
     quarter note written on the sixteenth grid is the same quarter note
     that is already in Quarters, eighths & rests — it is offered once,
     in the group a musician would look for it in, and switching it off
     there switches it off everywhere it could have been written. */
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
            bySig[sig] = { kind: 'cell', group: group.id, slots: entry.slots,
                           pattern: pattern, members: [] };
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

  /* The join group's pictures are lengths rather than shapes, and they
     are read as a ladder: two beats, then three, then four. See the note
     on JOIN_CAP_MAX for why a cap and not a set. */
  function joinPictures() {
    return JOIN_LENGTHS.map(n => ({ kind: 'join', group: 'joins', beats: n }));
  }

  function groupPictures(group, fam) {
    if (group.joins) return joinPictures();
    return familyPictures(fam).filter(p => p.group === group.id);
  }

  function pictureIsOn(pic, fam) {
    if (pic.kind === 'join') return pic.beats <= joinCap(fam);
    return pic.members.some(m => divisionEnabledIn(fam, m.slots)
      && layoutCells(fam, m.slots).indexOf(m.pattern) !== -1);
  }

  function togglePicture(pic, fam) {
    if (pic.kind === 'join') {
      /* Turning a length off takes everything longer off with it, and
         turning one on brings everything shorter with it. A join is made
         one beat at a time, so anything else would be a picture nobody
         could reach by pressing the chain. */
      layout.joins[fam] = pictureIsOn(pic, fam) ? pic.beats - 1 : pic.beats;
      saveLayout();
      return;
    }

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
    if (group.joins) {
      layout.joins[fam] = on ? JOIN_CAP_MAX : 1;
      saveLayout();
      return;
    }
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

  function renderLayoutMeters() {
    [['simple', layoutMeterSimple], ['compound', layoutMeterCompound]].forEach(([fam, row]) => {
      if (!row) return;
      row.innerHTML = '';
      METERS[fam].forEach(key => {
        const on = layout.meters[fam].indexOf(key) !== -1;
        const chip = document.createElement('button');
        chip.type = 'button';
        // the two numerals stacked, as on the staff and on Setup's buttons
        chip.className = 'meter-chip' + (on ? ' active' : '');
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
          updateMeterDisplay();
          render();
        });
        row.appendChild(chip);
      });
    });
    renderLayoutMeterNote();
  }

  function renderLayoutMeterNote() {
    if (!layoutMeterNote) return;
    const chosen = layout.meters.simple.concat(layout.meters.compound);
    const all = METERS.simple.length + METERS.compound.length;
    layoutMeterNote.textContent = chosen.length === all
      ? 'Every meter. Setup on the toolbar has a button for each one.'
      : chosen.length === 1
        ? 'One meter only, so Setup on the toolbar has no buttons for it and just reads '
          + chosen[0] + '.'
        : 'Setup on the toolbar has a button for each of these ' + chosen.length + '.';
    refreshOptionPics();   // a time with no meter left fades its picture
  }

  /* Built once and then only switched, as the rows above. */
  function renderLayoutTones() {
    if (!layoutTonesList) return;
    if (!layoutTonesList.children.length) {
      layoutTonesList.appendChild(switchRow('Hard and soft sounds',
        'Tap a dot again for the soft sound', true, () => {
          layout.tones = layout.tones === false;
          saveLayout();
          renderLayoutTones();
          render();
        }));
    }
    const on = layout.tones !== false;
    layoutTonesList.firstChild.classList.toggle('active', on);
    layoutTonesList.firstChild.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function renderLayoutKit() {
    renderLayoutTones();
    if (!layoutKitGrid) return;
    const offered = instrumentsOffered();
    const narrowed = !!(layout.instruments && layout.instruments.length);

    layoutKitGrid.innerHTML = '';
    VI.INSTRUMENTS.forEach(inst => {
      const on = offered.indexOf(inst.id) !== -1;
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'kit-cell' + (on ? ' picked' : '');
      cell.setAttribute('aria-pressed', on ? 'true' : 'false');
      cell.innerHTML = '<img alt=""><span></span>';
      cell.querySelector('img').src = instrumentImage(inst.id);
      cell.querySelector('span').textContent = inst.label;
      cell.title = on ? 'Take ' + inst.label + ' out of the kit'
                      : 'Put ' + inst.label + ' back in the kit';
      cell.addEventListener('click', () => {
        const list = instrumentsOffered().slice();
        const at = list.indexOf(inst.id);
        if (at === -1) list.push(inst.id);
        else if (list.length > 1) list.splice(at, 1);
        else return;                       // somebody has to be playing
        const keep = VI.INSTRUMENT_IDS.filter(id => list.indexOf(id) !== -1);
        layout.instruments = keep.length < VI.INSTRUMENT_IDS.length ? keep : null;
        saveLayout();
        renderLayoutKit();
      });
      layoutKitGrid.appendChild(cell);
    });

    if (layoutKitNote) {
      layoutKitNote.textContent = !narrowed
        ? 'Every instrument. These are what the picker and Add instrument offer.'
        : offered.length + ' of ' + VI.INSTRUMENT_IDS.length
          + ' — a track already playing one you have taken out keeps it.';
    }
    if (layoutKitAll) layoutKitAll.classList.toggle('policy-off', !narrowed);
  }

  /* Built once and then only switched, so the pictures beside the rows
     (optionPictures, at the end) keep them. */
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
      /* A division can be switched on and still have nothing to offer,
         if every group that lives there has been turned off below. The
         button it controls is hidden in that case, so say why rather
         than leaving a switch that looks live and does nothing. */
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
      btn.title = FAMILY_LABEL[btn.dataset.fam] || '';   // (a line under the buttons until 2026-12-21)
    });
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
      head.setAttribute('aria-pressed', state === 'all' ? 'true' : state === 'some' ? 'mixed' : 'false');
      head.className = 'vocab-head' + (state === 'all' ? ' active' : state === 'some' ? ' partial' : '');
      head.innerHTML =
        '<span class="vocab-head-text">' +
          '<span class="vocab-head-name"></span>' +
          '<span class="vocab-head-blurb"></span>' +
        '</span><span class="switch" aria-hidden="true"></span>';
      head.querySelector('.vocab-head-name').textContent = group.label;
      head.querySelector('.vocab-head-blurb').textContent = group.blurb;
      head.addEventListener('click', () => {
        setGroup(group, fam, state !== 'all');
        renderLayoutVocab();
        renderLayoutDivide();
        render();
      });
      block.appendChild(head);

      /* A division with more shapes than a grid can show is all or
         nothing. The join lengths never hit that — there are only ever
         three of them — so the test is about the group's cells alone. */
      const entries = groupCells(group, fam);
      const pickable = !entries.length || entries.every(e => cellsArePickable(e.slots));

      if (!pickable) {
        const widest = entries.reduce((a, e) => Math.max(a, e.patterns.length), 0);
        const note = document.createElement('p');
        note.className = 'popover-note vocab-note';
        note.textContent = 'That division has ' + widest +
          ' different shapes — too many to pick between, so this group is all or nothing.';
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
          if (pic.kind === 'join') {
            cell.title = pic.beats + ' beats joined';
            cell.innerHTML = engraveJoin(pic.beats, compound);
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

        if (group.joins) {
          const note = document.createElement('p');
          note.className = 'popover-note vocab-note';
          note.textContent = joinCap(fam) <= 1
            ? 'No joining — the chain button between beats is not drawn.'
            : 'Joins reach up to ' + Math.min(joinCap(fam), JOIN_LENGTHS[JOIN_LENGTHS.length - 1])
              + ' beats. A run already on the page keeps its chain either way.';
          block.appendChild(note);
        }
      }

      layoutVocabBox.appendChild(block);
    });
  }

  /* ---- EASY mode's circles ----------------------------------------- */

  const layoutEasyBox = document.getElementById('layout-easy');

  /* One EASY choice drawn the way the score would draw it. A single beat
     goes through engraveCell, exceptions and all; a joined run is read by
     the general rule across the run, as groupColours reads it, and cut to
     the width the drawing actually uses, as engraveJoin is. */
  function engraveEasyChoice(choice, compound) {
    if (choice.beats.length === 1) {
      return engraveCell(choice.beats[0], choice.beats[0].length, compound);
    }
    const flags = [];
    choice.beats.forEach(p => patternToFlags(p).forEach(f => flags.push(f)));
    const roles = RN.rolesFromFlags(flags);
    let at = 0;
    const map = RN.buildMap({
      compound: compound,
      beats: choice.beats.map(p => {
        const r = roles.slice(at, at + p.length);
        at += p.length;
        return { slots: p.length, roles: r };
      })
    });
    let last = 0;
    RN.plan(map).forEach(it => { if (it.slot > last) last = it.slot; });
    const span = last + 1.5;
    const slotW = Math.max(4, Math.min(CELL_SLOT_W, JOIN_CELL_W / span));
    const centres = [];
    for (let i = 0; i < flags.length; i++) centres.push(slotW / 2 + i * slotW);
    return RN.engrave({
      roles: map.roles, slotTicks: map.slotTicks, slotBeat: map.slotBeat,
      slotSubGroup: map.slotSubGroup, tuplets: map.tuplets, compound: map.compound,
      slotCentres: centres,
      width: span * slotW,
      height: CELL_SIZE_H,
      sizeHeight: CELL_SIZE_H
    });
  }

  function setEasyCount(fam, n) {
    const list = layout.easy[fam].slice();
    n = Math.max(1, Math.min(EASY_MAX, n));
    while (list.length > n) list.pop();
    /* a new circle arrives holding the first rhythm not already on one */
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
      sub.className = 'detail-name';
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
          /* one rhythm, one circle */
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
    renderLayoutKit();
    renderLayoutDivide();
    renderLayoutFamily();
    renderLayoutVocab();
    renderLayoutEasy();
    refreshOptionPics();   // the meter may have changed since: the divisions are drawn in its time
  }

  /* Straight to Look → Detail, from somewhere that points at it (Set up
     for students). The popover's own sync picks the time family. */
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
    openBarPopover('soundlook-btn');
  }

  if (layoutFamSeg) {
    layoutFamSeg.addEventListener('click', e => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      layoutFamily = btn.dataset.fam;
      renderLayoutFamily();
      renderLayoutVocab();
    });
  }

  if (layoutKitAll) {
    layoutKitAll.addEventListener('click', () => {
      layout.instruments = null;
      saveLayout();
      renderLayoutKit();
    });
  }

  /* ---- the dots button --------------------------------------------
     Its own control rather than a line in a popover, and deliberately
     outside everything a lesson can switch off. Turning the dots off to
     read the notation, and back on to edit it, is something a class does
     every few minutes. */
  const dotsBtn = document.getElementById('dots-btn');

  /* Three states now, walked in the order the user asked for: the dots,
     then nothing, then EASY, then the dots again — so from the usual
     screen the first press still hides the dots as it always has, and
     the second brings up EASY. A lesson that offers only one kind of
     circle makes it a plain on/off again. */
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

  function syncDotsButton() {
    if (!dotsBtn) return;
    const state = dotsState();
    dotsBtn.classList.toggle('active', state !== 'off');
    dotsBtn.classList.toggle('easy', state === 'easy');
    dotsBtn.setAttribute('aria-pressed', String(state !== 'off'));
    dotsBtn.title = DOTS_TITLES[nextDotsState()];
  }

  if (dotsBtn) {
    dotsBtn.addEventListener('click', () => {
      const next = nextDotsState();
      view.showDots = next !== 'off';
      if (next === 'easy') view.easyMode = true;
      else if (next === 'regular') view.easyMode = false;
      saveViewPrefs();
      syncSettings();
      render();
    });
  }

  /* ==================================================================
     PRESENT MODE

     For the board at the front of the room: the score, and nothing else.
     Everything that goes is either a control or a chrome edge, so the
     stage inherits the height the top bar and the toolbar were using and
     the fit is worked out again against it — which is the whole point,
     since a bigger stage is what makes the notes bigger.

     The layout itself is untouched. A piece set in pages still turns
     pages, a piece set to scroll across still scrolls and still follows
     the beat: present mode shows what the user built rather than
     deciding for them what a presentation ought to look like.
     ================================================================== */

  const presentBtn        = document.getElementById('present-btn');
  const presentExitBtn    = document.getElementById('present-exit-btn');
  const presentPlayBtn    = document.getElementById('present-play-btn');
  let presentMode = false;

  function setPresentMode(on) {
    if (presentMode === !!on) return;
    presentMode = !!on;
    document.body.classList.toggle('present-mode', presentMode);
    closeSettings();
    closeSound();
    closeSectionMenu();
    closeInstrumentSheet();

    /* The stage has only just changed size; measuring in the same frame
       would fit the score to the height it is leaving behind. */
    requestAnimationFrame(() => { syncHeadColumn(); applyLayout(); });
    presentBtn.classList.toggle('active', presentMode);
    presentFullScreen(presentMode);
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

  presentBtn.addEventListener('click', e => { e.stopPropagation(); setPresentMode(true); });
  presentExitBtn.addEventListener('click', () => setPresentMode(false));
  presentPlayBtn.addEventListener('click', e => { e.stopPropagation(); togglePlayback(); });

  /* ---- keyboard ----
     Is the cursor in something to type in? A slider, a tick box and a
     button are not: a slider kept the Spacebar to itself after it had been
     moved (2026-12-27, bug 26). */
  function typesText(el) {
    if (!el || !el.matches) return false;
    if (el.isContentEditable || el.matches('textarea')) return true;
    return el.matches('input') && !/^(range|checkbox|radio|button|submit|reset|file|color|image)$/.test(el.type);
  }

  document.addEventListener('keydown', e => {
    // a key that belongs to a word being put together (Chinese, Japanese…), not to the app
    if (e.isComposing || e.keyCode === 229) return;
    // Esc closes the window on top wherever the cursor is (bug 27); every other key is the box's own
    if (e.key !== 'Escape' && typesText(e.target)) return;
    /* Not with a sheet open over the music (the Library, its Expand or
       Preview…): Space there started the piece hidden underneath. Rhythm
       Poetry's rule (Phase 4 fix, 2026-11-30). One press is one start or
       one stop: held down, the key repeats, and those are not presses. */
    if (e.code === 'Space' && !document.querySelector('.sheet-backdrop.open')) {
      e.preventDefault();
      if (!e.repeat) { spaceTaken = true; togglePlayback(); }
    }
    /* 1–4 pick a section, as tapping its number does — with the music
       going, the one that comes in next. Not with a sheet open over it. */
    if (/^[1-4]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey && sectionCount() > 1
        && !document.querySelector('.sheet-backdrop.open')) {
      e.preventDefault();
      chooseSection(Number(e.key) - 1);
    }
    if (e.key === 'Escape') {
      /* Close the topmost thing that is open; only stop the music if
         nothing was. The Teacher Library's shelf lies over the Library and
         closes itself. A box is left first, as pressing × would leave it: a
         new name typed in Expand is kept. */
      if (document.querySelector('.evm-shelf.show')) return;
      if (typesText(e.target)) e.target.blur();
      const sheets = [document.getElementById('help-sheet'), pictureModal, titleModal,
                      backupSheet, lessonSetupSheet, boxSheet, librarySheet]
        .filter(el => el && el.classList.contains('open'));
      const hadPopover = barPopoverOpen()
                      || sectionMenu.classList.contains('open')
                      || instrumentSheet.classList.contains('open');
      closeInstrumentSheet();
      closeSettings();
      closeSound();
      closeSectionMenu();
      if (sheets.length) closeSheet(sheets[0]);
      else if (hadPopover) { /* the popover was the thing that was open */ }
      else if (presentMode) setPresentMode(false);
      else if (isPlaying) stopPlayback();
    }
  });
  /* A button that was clicked keeps the cursor, and some browsers press it
     when the Spacebar is let go: Play would start and stop again. */
  let spaceTaken = false;
  document.addEventListener('keyup', e => {
    if (e.code !== 'Space' || !spaceTaken) return;
    spaceTaken = false;
    e.preventDefault();
  });


  /* ==================================================================
     THE LIBRARY, ON SCREEN
     ================================================================== */

  const songChip        = document.getElementById('song-chip');
  const songChipKicker  = document.getElementById('song-chip-kicker');
  const songChipLabel   = document.getElementById('song-chip-label');
  const nowEditingNote  = document.getElementById('now-editing-note');
  const librarySheet    = document.getElementById('library-sheet');
  const libraryList     = document.getElementById('library-list');
  const nowEditingTitle = document.getElementById('now-editing-title');

  function openSheet(el) { el.classList.add('open'); }
  function closeSheet(el) { el.classList.remove('open'); }

  /* Every sheet closes on its backdrop and on its own × button. */
  function wireSheet(sheet, closeBtnId) {
    sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(sheet); });
    const btn = closeBtnId && document.getElementById(closeBtnId);
    if (btn) btn.addEventListener('click', () => closeSheet(sheet));
  }

  function openLibrary() {
    finishTempo();
    if (isPlaying) stopPlayback();
    flushAutosave();
    const find = document.getElementById('lib-find');
    if (find) find.value = '';        // each visit starts with every box in view (SONG BOXES)
    renderLibraryList();
    updateSongChip();
    openSheet(librarySheet);
  }

  songChip.addEventListener('click', openLibrary);
  wireSheet(librarySheet, 'library-close');

  function describeSong(record) {
    const sections = record.sections && Array.isArray(record.sections.bars) ? record.sections.bars : null;
    const total = sections ? sections.reduce((sum, b) => sum + (Number(b) || 1), 0) : record.measures;
    const bars = (sections ? sections.length + ' sections · ' : '') + (total === 1 ? '1 bar' : total + ' bars');
    const n = record.tracks.length;
    const kit = n === 1 ? '1 instrument' : n + ' instruments';
    return bars + ' · ' + kit + ' · ' + record.bpm + ' BPM';
  }

  function buildSongRow(id, record) {
    const isCurrent = id === song.id;
    const row = document.createElement('div');
    row.className = 'library-song' + (isCurrent ? ' current' : '');

    const meter = document.createElement('span');
    meter.className = 'meter-badge';
    meter.textContent = record.timeSignatureNumerator + '/' + record.timeSignatureDenominator;

    const middle = document.createElement('div');
    middle.style.cssText = 'flex:1;min-width:0;display:flex;flex-direction:column;gap:1px';
    const title = document.createElement('span');
    title.className = 'library-song-title';
    title.textContent = record.title;
    if (record.received) {
      const tag = document.createElement('span');
      tag.className = 'shared-tag';
      tag.textContent = 'Shared';
      tag.title = 'Shared with you: it stays as it was sent. Save as… keeps your own copy.';
      title.appendChild(tag);
    }
    const sub = document.createElement('span');
    sub.className = 'library-song-sub';
    sub.textContent = describeSong(record);
    middle.appendChild(title);
    middle.appendChild(sub);

    const actions = document.createElement('div');
    actions.className = 'library-song-actions';

    /* With auto-save off, the ostinato on screen and the one in the
       library are two different things — so the button that would say
       "Open now" offers the saved one back instead. */
    const canReopen = isCurrent && !autoSaveOn();
    const open = document.createElement('button');
    open.className = 'lib-btn' + (isCurrent && !canReopen ? ' is-current' : ' open-btn');
    open.textContent = canReopen ? 'Reopen' : (isCurrent ? 'Open now' : 'Open');
    open.disabled = isCurrent && !canReopen;
    if (canReopen) {
      open.title = 'Open the saved version again, losing the changes on screen';
      open.addEventListener('click', () => {
        if (hasUnsavedChanges() &&
            !confirm('Reopen \u201c' + record.title + '\u201d as it was saved?\n\n'
                   + 'The changes you have made since opening it are lost.')) return;
        openSong(id);
        closeSheet(librarySheet);
        toast('Reopened as saved');
      });
    } else if (!isCurrent) {
      open.addEventListener('click', () => {
        flushAutosave();
        if (!okToLeave('opens the other ostinato')) return;
        openSong(id);
        closeSheet(librarySheet);
        toast('Opened “' + record.title + '”');
      });
    }

    /* Inside a lesson the only thing to do to an exercise is put it back
       the way it arrived. Renaming and deleting belong to a library the
       student does not own. */
    if (lessonMeta) {
      actions.appendChild(open);
      if (lessonHasSource(id)) {
        const again = document.createElement('button');
        again.className = 'lib-btn';
        again.textContent = 'Start again';
        again.title = 'Put this one back the way it arrived';
        again.addEventListener('click', () => {
          if (!confirm('Start \u201c' + record.title + '\u201d again? Your changes to it are lost.')) return;
          restoreLessonSong(id);
          renderLibraryList();
          toast('Back to the original');
        });
        actions.appendChild(again);
      }
      row.appendChild(meter);
      row.appendChild(middle);
      row.appendChild(actions);
      return row;
    }

    const rename = document.createElement('button');
    rename.className = 'lib-btn';
    rename.textContent = 'Rename';
    rename.addEventListener('click', () => askForTitle('rename', id));

    const remove = document.createElement('button');
    remove.className = 'lib-btn danger';
    remove.innerHTML = '&times;';
    remove.title = 'Delete this ostinato';
    remove.addEventListener('click', () => {
      if (!confirm('Delete “' + record.title + '”?')) return;
      deleteSongById(id);
    });

    actions.appendChild(open);
    // A shared ostinato keeps the name it was sent with; a copy can be renamed.
    if (!record.received) actions.appendChild(rename);
    /* An ostinato from a book leaves with its book (Put back): deleted on
       its own it would only come back at the next visit while the book is out. */
    if (!(window.EVMShelf && EVMShelf.isShelfSong(record))) actions.appendChild(remove);

    row.appendChild(meter);
    row.appendChild(middle);
    row.appendChild(actions);
    return row;
  }

  /* Deleting what is on screen has to leave something on screen: the
     sandbox, rather than some other library ostinato. The boxes follow by
     themselves (boxState). */
  function deleteSongById(id) {
    const lib = getStoredLibrary();
    if (!lib[id]) return;
    delete lib[id];
    saveStoredLibrary(lib);
    if (id === song.id) {
      song.id = null;            // so the autosave cannot put it back
      openSong(ensureSandbox());
    }
    renderLibraryList();
  }

  /* The group icons, as Rhythm Poetry and the Music Stand draw them. */
  const SANDBOX_ICON = '<path d="M4 20h16"/><path d="M6 20l1.5-6h9L18 20"/><path d="M12 14V4"/><path d="M12 4l5 3-5 3"/>';
  const YOURS_ICON = '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>';
  const STARTERS_ICON = '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6l-5.4 2.9 1.2-6-4.5-4.2 6.1-.7z"/>';

  function libraryGroup(label, ids, lib, emptyText, icon) {
    const section = document.createElement('section');
    const head = document.createElement('div');
    head.className = 'library-group-head';
    head.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icon + '</svg>'
                   + '<span class="library-group-title"></span>'
                   + '<span class="library-group-rule"></span>';
    head.querySelector('.library-group-title').textContent = label;
    section.appendChild(head);

    if (!ids.length) {
      const empty = document.createElement('div');
      empty.className = 'library-empty';
      empty.textContent = emptyText;
      section.appendChild(empty);
    } else {
      ids.forEach(id => section.appendChild(buildSongRow(id, normalizeSong(lib[id]))));
    }
    return section;
  }

  /* ------------------------------------------------------------------
     BOOKS FROM THE TEACHER LIBRARY (lib/evm-shelf.js)

     A book taken off the shelf puts its ostinatos in the library as
     shared ones marked with `book`. They are listed under their book,
     above the student's own, with the way to put the book back. Putting
     it back removes them; a Save as… copy of one is the student's own
     and stays.
     ------------------------------------------------------------------ */
  const BOOK_ICON = '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>';
  const isShelfSong = rec => !!(window.EVMShelf && EVMShelf.isShelfSong(rec));

  function renderBookGroups(lib) {
    const byBook = {};
    Object.keys(lib).forEach(id => {
      const rec = lib[id];
      if (isSandbox(id) || !isShelfSong(rec)) return;
      (byBook[rec.book] = byBook[rec.book] || []).push(id);
    });
    Object.keys(byBook).sort((a, b) => a.localeCompare(b)).forEach(book => {
      const section = document.createElement('section');
      section.className = 'library-group-book';
      const head = document.createElement('div');
      head.className = 'library-group-head';
      head.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + BOOK_ICON + '</svg>'
                     + '<span class="library-group-title"></span>'
                     + '<span class="library-group-rule"></span>';
      head.querySelector('.library-group-title').textContent = book;
      const back = document.createElement('button');
      back.className = 'evm-book-head-btn';
      back.textContent = 'Put back';
      back.title = 'Put this book back on the Teacher Library shelf';
      back.addEventListener('click', () => EVMShelf.putBack(book));
      head.appendChild(back);
      section.appendChild(head);
      byBook[book]
        .sort((a, b) => String(lib[a].title).localeCompare(String(lib[b].title)))
        .forEach(id => section.appendChild(buildSongRow(id, normalizeSong(lib[id]))));
      libraryList.appendChild(section);
    });
  }

  /* THE SHELF WRITES ONLY ITS OWN (2026-12-27, bug 2 — Song Writer's way):
     a sync reads the library, waits on the network for the books' songs,
     then writes the whole library it had read. A rename, a delete or a save
     made in those seconds, here or in another tab, went back. So it is given
     the library as it is when it writes, with only what the shelf did to the
     books' songs put on it. The real library, during a preview too. */
  const shelfReads = new WeakMap();        // a library the shelf read → { id: its record then, as JSON }
  let shelfKept = true;
  function shelfLoad() {
    const lib = readLibrary();
    const then = new Map();
    Object.keys(lib).forEach(id => then.set(id, JSON.stringify(lib[id])));
    shelfReads.set(lib, then);
    return lib;
  }
  function shelfSave(lib) {
    const then = shelfReads.get(lib) || new Map();
    const now = readLibrary();
    then.forEach((raw, id) => { if (!lib[id] && now[id] && isShelfSong(now[id])) delete now[id]; });
    Object.keys(lib).forEach(id => {
      if (isShelfSong(lib[id]) && JSON.stringify(lib[id]) !== then.get(id)) now[id] = lib[id];
    });
    shelfKept = storeLibrary(now);
  }

  /* After the shelf filed or removed ostinatos: move off one that left
     (into the sandbox, as deleting it would), show a newer version of
     the shared one on screen — unless it has changes on it, which stay —
     and redraw. */
  function shelfChanged(summary) {
    if (previewing) return;          // (leaving the preview catches up)
    const told = catchUp('shelf');
    renderLibraryList();
    updateSongChip();
    if (told || !shelfKept) return;  // (no room: storeLibrary has said so)
    const n = summary.added.length, up = summary.updated.length, gone = summary.removed.length;
    if (n) toast(n === 1 ? 'A song from your books is in your library' : n + ' songs from your books are in your library');
    else if (up) toast(up === 1 ? 'Your teacher updated a song in your books' : 'Your teacher updated ' + up + ' songs in your books');
    else if (gone) toast(gone === 1 ? 'A song from your books left your library' : gone + ' songs from your books left your library');
  }

  /* The sandbox's own row: no rename, no delete — Clear instead, which
     hands back the blank page it started as. */
  function buildSandboxRow() {
    const lib = getStoredLibrary();
    const record = lib[SANDBOX_ID] ? normalizeSong(lib[SANDBOX_ID]) : freshSandbox();
    const isCurrent = song.id === SANDBOX_ID;

    const row = document.createElement('div');
    row.className = 'library-song sandbox-song' + (isCurrent ? ' current' : '');

    const meter = document.createElement('span');
    meter.className = 'meter-badge';
    meter.textContent = record.timeSignatureNumerator + '/' + record.timeSignatureDenominator;

    const middle = document.createElement('div');
    middle.style.cssText = 'flex:1;min-width:0;display:flex;flex-direction:column;gap:1px';
    const title = document.createElement('span');
    title.className = 'library-song-title';
    title.textContent = SANDBOX_TITLE;
    const sub = document.createElement('span');
    sub.className = 'library-song-sub';
    sub.textContent = 'Scratch work — not in your library';
    middle.appendChild(title);
    middle.appendChild(sub);

    const actions = document.createElement('div');
    actions.className = 'library-song-actions';

    const open = document.createElement('button');
    open.className = 'lib-btn' + (isCurrent ? ' is-current' : ' open-btn');
    open.textContent = isCurrent ? 'Open now' : 'Open';
    open.disabled = isCurrent;
    if (!isCurrent) {
      open.addEventListener('click', () => {
        flushAutosave();
        if (!okToLeave('opens the sandbox')) return;
        openSong(ensureSandbox());
        closeSheet(librarySheet);
        toast('Opened the sandbox');
      });
    }

    const clear = document.createElement('button');
    clear.className = 'lib-btn';
    clear.textContent = 'Clear';
    clear.title = 'Start the sandbox over with a blank page';
    clear.addEventListener('click', () => {
      if (!confirm('Clear the sandbox and start with a blank page? This cannot be undone.')) return;
      clearSandbox();
      renderLibraryList();
      toast('Sandbox cleared');
    });

    actions.appendChild(open);
    actions.appendChild(clear);
    row.appendChild(meter);
    row.appendChild(middle);
    row.appendChild(actions);
    return row;
  }

  /* The Library window: the boxes (SONG BOXES, below), or the list. The
     list is the second view, and a lesson's library is always a list —
     there the library is the lesson's exercises, in the teacher's order. */
  function renderLibraryList() {
    if (!libraryList) return;
    syncBoxBar();
    if (lessonMeta || boxView() === 'list') renderLibraryListView();
    else renderBoxes();
  }

  /* The sandbox comes first, in a group of its own: it is not a library
     ostinato, so it is not listed (or boxed) with them. A lesson has none. */
  function buildSandboxGroup() {
    const sandboxSection = document.createElement('section');
    sandboxSection.className = 'library-group-sandbox';
    const sandboxHead = document.createElement('div');
    sandboxHead.className = 'library-group-head';
    sandboxHead.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + SANDBOX_ICON + '</svg>'
                          + '<span class="library-group-title">Sandbox</span>'
                          + '<span class="library-group-rule"></span>';
    sandboxSection.appendChild(sandboxHead);
    sandboxSection.appendChild(buildSandboxRow());
    return sandboxSection;
  }

  function renderLibraryListView() {
    const lib = getStoredLibrary();
    libraryList.innerHTML = '';

    /* In a lesson the library is the lesson: the exercises that came in
       the link, in the order the teacher picked them, and nothing else.
       This is a filter on the same list, not a second store — a
       student's work is saved exactly where anyone else's is. */
    if (lessonMeta) {
      const ids = lessonMeta.songIds.filter(id => lib[id]);
      libraryList.appendChild(libraryGroup(lessonMeta.title || 'This lesson', ids, lib,
        'Nothing came with this lesson.', YOURS_ICON));
      return;
    }

    /* Finding (the bar's Find…): everything called that, in one group. */
    const q = boxQuery();
    if (q) {
      const found = sortedSongIds(lib).all.filter(id => boxRecordMatches(lib[id], q));
      libraryList.appendChild(libraryGroup('Found', found, lib, 'No ostinato is called that.', YOURS_ICON));
      return;
    }

    libraryList.appendChild(buildSandboxGroup());

    renderBookGroups(lib);

    // ostinatos from a book are listed under their book, above
    const ids = sortedSongIds(lib);
    const mine = ids.mine.filter(id => !isShelfSong(lib[id]));
    const starters = ids.starters.filter(id => !isShelfSong(lib[id]));
    libraryList.appendChild(libraryGroup('Yours', mine, lib,
      'Nothing yet — press New ostinato, or save a copy of a starter.', YOURS_ICON));
    libraryList.appendChild(libraryGroup('Starters', starters, lib,
      'The starters have all been deleted.', STARTERS_ICON));
  }



  /* ==================================================================
     SONG BOXES (2026-11-30, RP-OB Toolbar and Library/PLAN.md, Phase 3 —
     Song Writer 3.5's Library, as Rhythm Poetry's took it on 2026-11-29)

     The Library window shows one BOX per piece. A box holds one or more
     VERSIONS — each an ordinary library record, untouched: links, the
     Teacher Library shelf, the Librarian, backups and the Music Stand all
     keep working on records exactly as before. The boxes are a layer over
     the library, kept under their own key:

       ostinato_builder_boxes_v1
         { v: 1,
           view:  'boxes' | 'list'   the Library's view (Boxes is the first)
           alpha: true               A–Z; dragging a box turns it off until
                                     A–Z is pressed again
           order: [boxId…]           the person's own order (kept while A–Z)
           boxes: { boxId: { id, title, composer, lead, versions: [songId…] } } }

     KEPT IN STEP (boxState(), every time the boxes are read): an ostinato
     that is gone leaves its box (an empty box goes); one in no box gets one
     — in the box of the ostinato it was made from (derivedFrom), else a box
     of its own at the front. The very first time, ostinatos that are
     plainly the same piece share a box: made from one another, or the same
     name once "copy" / "(my copy)" are left off.

     WHOSE A VERSION IS stays this app's own rule: a shared ostinato (from a
     link, or a Teacher Library book) is never renamed or saved into; a
     book's leaves with its book; everything else may be renamed or
     deleted, the starters included. The starters sit among your own
     ostinatos, tagged Starter (the user's call, D10 — Rhythm Poetry's
     examples do the same). Save as… from any version makes a new version
     in the same box (the tick in the name window, on by default), and a
     copy of your own takes over as the lead from one that is not.

     In a lesson the Library is the lesson's exercises, as a list: no boxes.
     ================================================================== */
  const BOX_KEY = 'ostinato_builder_boxes_v1';
  const boxCollator = new Intl.Collator(undefined, { sensitivity: 'base', numeric: true });
  const $box = id => document.getElementById(id);

  const BOX_KIND = {
    book:    { tag: 'Teacher', long: 'From your teacher' },
    starter: { tag: 'Starter', long: 'Comes with Ostinato Builder' },
    shared:  { tag: 'Shared',  long: 'Shared with you' },
    lesson:  { tag: 'Lesson',  long: 'A lesson exercise' },
    mine:    { tag: 'Mine',    long: 'Yours' }
  };
  const BOX_KIND_ORDER = ['book', 'starter', 'shared', 'lesson', 'mine'];
  function kindOfRecord(id, rec) {
    if (!rec) return 'mine';
    if (isShelfSong(rec)) return 'book';
    if (rec.received) return 'shared';
    if (String(id).indexOf('lesson_') === 0) return 'lesson';
    if (DEFAULT_SONGS[id] && !rec.isCustom) return 'starter';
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
    return t ? t.slice(0, 60) : 'Untitled ostinato';
  }
  const boxFold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function boxMatchText(text, q) { return !q || boxFold(text).indexOf(q) !== -1; }
  function boxQuery() {
    const el = $box('lib-find');
    return el ? boxFold(el.value.trim()) : '';
  }
  // found by its name, or by an instrument it plays ("shaker")
  function boxRecordMatches(rec, q) {
    if (!q || !rec) return true;
    if (boxMatchText(rec.title, q)) return true;
    return (Array.isArray(rec.tracks) ? rec.tracks : []).some(t => boxMatchText(instrumentMeta(t.instrument).label, q));
  }

  /* 4/4 · 2 bars · 4 instruments · 92 BPM (describeSong, the list's own line) */
  function songFacts(rec) {
    return (rec.timeSignatureNumerator || 4) + '/' + (rec.timeSignatureDenominator || 4) + ' · ' + describeSong(normalizeSong(rec));
  }

  /* The ostinato at a glance: a line for each instrument (four at most),
     its picture and its first bar as the app's own dots — beatRoles()
     decides sound, held and silent, as it does on the score, and a beat
     joined from the one before goes on ringing. Muted lines are greyed. */
  function ostinatoFace(rec) {
    const wrap = document.createElement('div');
    wrap.className = 'sb-lines';
    wrap.setAttribute('aria-hidden', 'true');
    const tracks = Array.isArray(rec.tracks) ? rec.tracks : [];
    const den = rec.timeSignatureDenominator === 8 ? 8 : 4;
    const num = rec.timeSignatureNumerator || 4;
    const perBar = Math.max(1, Math.round(den === 8 ? num / 3 : num));
    const plain = den === 8 ? 3 : 2;
    tracks.slice(0, 4).forEach(t => {
      const line = document.createElement('div');
      line.className = 'sb-line' + (t.muted ? ' muted' : '');
      const img = document.createElement('img');
      img.src = instrumentImage(t.instrument);
      img.alt = '';
      line.appendChild(img);
      const dots = document.createElement('div');
      dots.className = 'sb-dots';
      const beats = Array.isArray(t.beats) ? t.beats : [];
      const links = t.links || {};
      for (let i = 0; i < perBar; i++) {
        const b = beats[i] && Array.isArray(beats[i].cells)
          ? beats[i] : { slots: plain, cells: Array.from({ length: plain }, () => false) };
        let roles;
        try { roles = beatRoles({ slots: b.cells.length, cells: b.cells.map(Boolean) }); }
        catch (e) { roles = b.cells.map(c => (c ? 'active' : 'inactive')); }
        if (links[i - 1]) {
          for (let k = 0; k < roles.length && roles[k] === 'inactive'; k++) roles[k] = 'sustain';
        }
        const g = document.createElement('span');
        roles.forEach((r, k) => {
          const d = document.createElement('i');
          const key = r === 'active' ? toneOf(t.instrument, cellFrom(b.cells[k])).key : '';
          d.className = (r === 'active' ? 'sound' : r === 'sustain' ? 'hold' : 'rest')
            + (key.indexOf('q') !== -1 ? ' soft' : '') + (key.indexOf('c') !== -1 ? ' other' : '');
          g.appendChild(d);
        });
        dots.appendChild(g);
      }
      if (beats.length > perBar) dots.appendChild(Object.assign(document.createElement('b'), { textContent: '…' }));
      line.appendChild(dots);
      wrap.appendChild(line);
    });
    if (tracks.length > 4) {
      wrap.appendChild(Object.assign(document.createElement('div'), {
        className: 'sb-more', textContent: '+ ' + (tracks.length - 4) + ' more'
      }));
    }
    if (!tracks.length) {
      wrap.appendChild(Object.assign(document.createElement('div'), {
        className: 'sb-more', textContent: 'No instruments yet'
      }));
    }
    return wrap;
  }
  function sectionCountOf(rec) {
    return rec.sections && Array.isArray(rec.sections.bars) ? rec.sections.bars.length : 1;
  }

  /* The same piece by its name, the first time the boxes are made: the
     name with "copy", "my copy", "(my copy)" left off. */
  const BOX_GENERIC = new Set(['untitled', 'untitled ostinato', 'shared ostinato', 'imported ostinato',
    'new ostinato', 'ostinato', 'my ostinato', 'shared song', 'song', 'sandbox']);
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

  /* The first time: one box per piece, but ostinatos made from one another,
     or of the same name, share one. Its name is the oldest's (a shared or
     starter version's first); its lead is the person's own most recent
     version, else the oldest. */
  function firstBoxes(st, lib, ids) {
    const up = {};
    const find = x => (up[x] === x ? x : (up[x] = find(up[x])));
    const join = (a, b) => { up[find(a)] = find(b); };
    ids.forEach(id => { up[id] = id; });
    const byName = {};
    ids.forEach(id => {
      const from = lib[id].derivedFrom;
      if (from && up[from] !== undefined) join(id, from);
      const name = boxBaseTitle(boxTitleOf(lib, id));
      if (!name || BOX_GENERIC.has(name)) return;
      if (byName[name]) join(id, byName[name]); else byName[name] = id;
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
     but the sandbox — never a list a lesson has narrowed. */
  function boxState(lib) {
    lib = lib || getStoredLibrary();
    let st = boxRead();
    const first = !st;
    if (first) st = boxBlank();
    const before = first ? '' : JSON.stringify(st);
    const ids = Object.keys(lib).filter(id => !isSandbox(id) && lib[id] && typeof lib[id] === 'object');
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

  /* ---------------- what the rest of the app asks ---------------- */
  function boxView() {
    const st = boxRead();
    return st ? st.view : 'boxes';
  }
  function boxOfSong(songId) {
    if (lessonMeta || EMBEDDED || !songId || isSandbox(songId)) return null;
    const st = boxState();
    const bid = boxIdOf(st, songId);
    return bid ? st.boxes[bid] : null;
  }

  /* Save as… (saveCopy): the new ostinato is a version in the box it was
     made from — or, unticked, a box of its own just after it. A copy of
     your own takes over as the lead from one that is not yours. */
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

  /* An ostinato renamed (renameSong): a box named as it was follows it,
     when it is the box's lead or all of it. */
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
  /* A backup's boxes, once its ostinatos are filed (`where`: the file's id
     → the id here). One kept with others here already stays where it is;
     a box made only of this file's ostinatos takes the file's name,
     by-line, lead and id — so opening the same file again finds the same box. */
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
    renderLibraryList();
  }
  function alphabetizeBoxes() {
    const st = boxState();
    if (st.alpha) { toast('Already A–Z — drag a box to put them in your own order'); return; }
    st.alpha = true;
    st.order = orderedBoxes(st).map(b => b.id);
    boxWrite(st);
    renderLibraryList();
    toast('The boxes are A–Z again');
  }

  /* ==================================================================
     THE GRID
     ================================================================== */
  const GRIP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';
  const BOXES_ICON = '<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/>';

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

  function boxCard(b, lib) {
    const el = document.createElement('article');
    el.className = 'song-box';
    el.dataset.box = b.id;
    const lead = lib[b.lead];
    if (b.versions.indexOf(song.id) !== -1) el.classList.add('is-open');
    el.innerHTML =
      '<div class="sb-top">' +
        '<span class="sb-grip" title="Drag to move it — drop it on another box to put the two together">' + GRIP_ICON + '</span>' +
        '<h3 class="sb-title"></h3>' +
        '<span class="meter-badge sb-meter"></span>' +
      '</div>' +
      '<div class="sb-composer"></div>' +
      '<div class="sb-meta"></div>' +
      '<div class="sb-face"></div>' +
      '<div class="sb-versions"></div>' +
      '<div class="sb-actions">' +
        '<button class="sb-btn sb-open" type="button" data-act="open">Open</button>' +
        '<button class="sb-btn" type="button" data-act="preview">Preview</button>' +
        '<button class="sb-btn" type="button" data-act="expand">Expand</button>' +
      '</div>';
    el.querySelector('.sb-title').textContent = b.title;
    el.querySelector('.sb-title').title = b.title;
    el.querySelector('.sb-meter').textContent = (lead.timeSignatureNumerator || 4) + '/' + (lead.timeSignatureDenominator || 4);
    const comp = el.querySelector('.sb-composer');
    comp.textContent = b.composer;
    comp.hidden = !b.composer;
    el.querySelector('.sb-meta').textContent = describeSong(normalizeSong(lead));
    el.querySelector('.sb-face').replaceWith(ostinatoFace(lead));

    const vs = el.querySelector('.sb-versions');
    const kinds = kindsIn(b, lib);
    const n = b.versions.length;
    if (n > 1) {
      const count = document.createElement('span');
      count.className = 'sb-count';
      count.textContent = n + ' versions';
      vs.appendChild(count);
      kinds.filter(k => k !== 'mine').forEach(k => vs.appendChild(kindTag(k)));
    } else if (kinds[0] !== 'mine') {
      vs.appendChild(kindTag(kinds[0], kinds[0] === 'book' ? String(lead.book) : null));
    }
    vs.hidden = !vs.children.length;
    const leadName = boxTitleOf(lib, b.lead);
    el.querySelector('[data-act="open"]').title = 'Open “' + leadName + '”' + (n > 1 ? ' — the lead version' : '');
    el.querySelector('[data-act="preview"]').title = 'A quick look at “' + leadName + '”, without opening it';
    el.querySelector('[data-act="expand"]').title = 'Name, by-line and every version in this box';
    return el;
  }

  function renderBoxes() {
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const q = boxQuery();
    libraryList.innerHTML = '';

    if (!q) libraryList.appendChild(buildSandboxGroup());

    // the Teacher Library's books out: their ostinatos are in the boxes, the way to put each back is here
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
        back.title = 'Put this book back on the Teacher Library shelf (its ostinatos leave your library; your own copies stay)';
        back.addEventListener('click', () => window.EVMShelf && EVMShelf.putBack(book));
        p.appendChild(name);
        p.appendChild(back);
        row.appendChild(p);
      });
      g.appendChild(row);
      libraryList.appendChild(g);
    }

    const g = document.createElement('section');
    g.className = 'library-group library-group-boxes';
    g.appendChild(groupHead(BOXES_ICON, q ? 'Found' : 'Your ostinatos'));
    const grid = document.createElement('div');
    grid.className = 'box-grid';
    const shown = orderedBoxes(st).filter(b => boxMatches(b, lib, q));
    shown.forEach(b => grid.appendChild(boxCard(b, lib)));
    if (!shown.length) {
      const e = document.createElement('div');
      e.className = 'library-empty';
      e.textContent = q ? 'No ostinato is called that.' : 'Nothing here yet — press New ostinato to make one.';
      g.appendChild(e);
    } else g.appendChild(grid);
    libraryList.appendChild(g);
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

  /* Open: every window over the ostinato goes. The one already on screen
     is not opened again — its changes stay as they are. */
  function closeBoxWindows() {
    closeBoxPreview();
    closeSheet(boxSheet);
    closeSheet(librarySheet);
  }
  function openFromBox(id) {
    const lib = getStoredLibrary();
    if (!lib[id]) return;
    if (id === song.id) { closeBoxWindows(); return; }
    flushAutosave();
    if (!okToLeave('opens the other ostinato')) return;
    openSong(id);
    closeBoxWindows();
    toast('Opened “' + boxTitleOf(lib, id) + '”');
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
    d.scroller = d.card.closest('.sheet');          // the Library window scrolls as a whole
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
    renderLibraryList();
    if (was) toast('Your own order now — A–Z puts them back in order');
  }

  function mergeBoxes(fromId, intoId) {
    const st = boxState();
    const a = st.boxes[fromId], b = st.boxes[intoId];
    if (!a || !b || a === b) return;
    const n = a.versions.length;
    const ok = confirm('Put “' + a.title + '” into “' + b.title + '”?\n\n'
      + (n === 1 ? 'It becomes a version' : 'Its ' + n + ' versions become versions') + ' of “' + b.title + '”. '
      + 'Open still opens “' + b.title + '”’s lead version. Expand → Move out takes any version out again.');
    if (!ok) return;
    b.versions = b.versions.concat(a.versions);
    if (!b.composer && a.composer) b.composer = a.composer;
    dropBox(st, fromId);
    boxWrite(st);
    renderLibraryList();
    toast('“' + a.title + '” is in “' + b.title + '” now');
  }

  /* ==================================================================
     EXPAND: one box, its name and by-line, every version
     ================================================================== */
  const boxSheet = $box('box-sheet');
  let expandedBox = null;
  function expandBox(bid) {
    expandedBox = bid;
    $box('box-add-panel').hidden = true;
    $box('box-add-btn').setAttribute('aria-expanded', 'false');
    $box('box-add-find').value = '';
    renderBoxExpand();
    openSheet(boxSheet);
  }

  function versionNote(kind, lib, id) {
    if (kind === 'book') return 'From your teacher’s book “' + lib[id].book + '”: it stays as it was sent, and leaves when the book is put back. Save as… makes your own copy — it joins this box.';
    if (kind === 'shared') return 'Shared with you: this ostinato stays as it was sent. Save as… keeps your own copy with your changes — it joins this box.';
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
    b.className = 'lib-btn' + (cls ? ' ' + cls : '');
    b.innerHTML = text;
    b.title = title;
    b.setAttribute('aria-label', title);
    b.addEventListener('click', fn);
    return b;
  }
  function meterBadgeOf(rec) {
    const m = document.createElement('span');
    m.className = 'meter-badge';
    m.textContent = (rec.timeSignatureNumerator || 4) + '/' + (rec.timeSignatureDenominator || 4);
    return m;
  }

  function renderBoxExpand() {
    if (!expandedBox) return;
    const lib = getStoredLibrary();
    const st = boxState(lib);
    const b = st.boxes[expandedBox];
    if (!b) { expandedBox = null; closeSheet(boxSheet); return; }
    $box('box-sheet-title').textContent = b.title;
    const name = $box('box-name'), comp = $box('box-composer');
    if (document.activeElement !== name) name.value = b.title;
    if (document.activeElement !== comp) comp.value = b.composer || '';
    const anyKept = b.versions.some(id => keptAsSent(lib, id));
    const note = $box('box-name-note');
    note.hidden = !anyKept;
    note.textContent = anyKept ? 'This is the box’s name. Your own versions take a new name with it; a shared one keeps its own.' : '';
    const n = b.versions.length;
    $box('box-versions-title').textContent = n === 1 ? 'One version' : n + ' versions';

    const wrap = $box('box-versions');
    wrap.innerHTML = '';
    versionsInOrder(b, lib).forEach(id => {
      const rec = lib[id];
      const kind = boxKind(lib, id);
      const isLead = id === b.lead;
      const onScreen = id === song.id;
      const row = document.createElement('div');
      row.className = 'bv-row' + (isLead ? ' is-lead' : '') + (onScreen ? ' is-open' : '') + (keptAsSent(lib, id) ? ' is-kept' : '');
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
      if (onScreen) {
        const ot = document.createElement('span');
        ot.className = 'bv-open-tag';
        ot.textContent = 'Open now';
        t.appendChild(ot);
      }
      const meta = document.createElement('small');
      meta.className = 'bv-meta';
      const date = kind === 'starter' ? '' : versionDate(lib, id);
      meta.textContent = describeSong(normalizeSong(rec)) + (date ? ' · ' + (kind === 'shared' || kind === 'book' ? 'sent ' : 'changed ') + date : '');
      main.appendChild(t);
      main.appendChild(meta);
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
      /* With auto-save off, the ostinato on screen and the one in the
         library are two things — so, as in the list, Open becomes Reopen. */
      if (onScreen && !autoSaveOn()) {
        actions.appendChild(smallBoxBtn('Reopen', 'Open the saved version again, losing the changes on screen', () => {
          if (hasUnsavedChanges() &&
              !confirm('Reopen “' + title + '” as it was saved?\n\nThe changes you have made since opening it are lost.')) return;
          openSong(id);
          closeBoxWindows();
          toast('Reopened as saved');
        }, 'open-btn'));
      } else if (onScreen) {
        actions.appendChild(smallBoxBtn('Open now', '“' + title + '” is open', () => closeBoxWindows(), 'is-current'));
      } else {
        actions.appendChild(smallBoxBtn('Open', 'Open “' + title + '”', () => openFromBox(id), 'open-btn'));
      }
      actions.appendChild(smallBoxBtn('Preview', 'A quick look at “' + title + '”', () => openBoxPreview(id)));
      if (!keptAsSent(lib, id)) actions.appendChild(smallBoxBtn('Rename', 'Give this version a new name', () => askForTitle('rename', id)));
      if (n > 1) actions.appendChild(smallBoxBtn('Move out', 'Take this version out of the box, into a box of its own', () => moveOutOfBox(b.id, id)));
      // a book's ostinato leaves with its book (Put back), as in the list
      if (!isShelfSong(rec)) actions.appendChild(smallBoxBtn('&times;', 'Delete this version', () => {
        if (!confirm('Delete “' + title + '”?' + (n > 1 ? '\n\nIt is a version in “' + b.title + '”.' : '') + '\n\nThis cannot be undone.')) return;
        deleteSongById(id);
      }, 'danger'));

      row.appendChild(star);
      row.appendChild(meterBadgeOf(rec));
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
    renderLibraryList();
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
    renderLibraryList();
    renderBoxExpand();
    toast('“' + boxTitleOf(lib, id) + '” has a box of its own now');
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
    // the person's own versions named as the box was follow it
    const follow = b.versions.filter(id => !keptAsSent(lib, id) && boxTitleOf(lib, id) === was);
    const inStep = follow.indexOf(song.id) !== -1 && !changedElsewhere(storedCopy(lib, song.id));     // ANOTHER TAB
    follow.forEach(id => {
      lib[id].title = title;
      lib[id].updatedAt = Date.now();
    });
    const kept = follow.length ? keepInLibrary(lib) : true;
    if (!kept) {
      $box('box-name').value = was;
      notice(noRoomTo('save', 'the new name', 'It is still called ' + quoted(was) + '.'), 'refused');
      return;
    }
    renameKept(kept, follow);
    b.title = title;
    boxWrite(st);
    if (inStep) noteBase(lib[song.id]);
    if (follow.indexOf(song.id) !== -1) { song.title = title; updateSongChip(); }
    renderLibraryList();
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
    renderLibraryList();
  }

  /* Add from your library: any ostinato not in this box. One kept with
     other versions elsewhere leaves that box for this one. */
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
      e.textContent = q ? 'No ostinato is called that.' : 'Everything is in this box already.';
      list.appendChild(e);
      return;
    }
    rows.forEach(({ id, box }) => {
      const kind = boxKind(lib, id);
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
      s.textContent = describeSong(normalizeSong(lib[id])) + (box.versions.length > 1
        ? ' · a version in “' + box.title + '” (' + box.versions.length + ' versions) — it moves here' : '');
      main.appendChild(s);
      row.appendChild(meterBadgeOf(lib[id]));
      row.appendChild(main);
      row.appendChild(smallBoxBtn('Add', 'Make “' + boxTitleOf(lib, id) + '” a version in “' + here.title + '”', () => addToBox(here.id, id), 'open-btn'));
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
    renderLibraryList();
    renderBoxExpand();
    toast('“' + boxTitleOf(lib, id) + '” is a version in “' + b.title + '” now');
  }

  /* ==================================================================
     PREVIEW: a small floating window over everything. Its inside is this
     app in a frame (?embed=preview — THE PREVIEW WINDOW'S INSIDE, after
     the Music Stand's bridge) that reads the library and writes nothing.
     ================================================================== */
  const pv = { id: null, ready: false, placed: false };
  const pvWin = () => $box('song-preview');
  const pvFrame = () => $box('sp-frame');
  function pvApi() {
    try { const w = pvFrame().contentWindow; return w && w.OstinatoPreview ? w.OstinatoPreview : null; } catch (e) { return null; }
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
    const kind = boxKind(lib, id);
    const st = boxState(lib);
    const bid = boxIdOf(st, id);
    const b = bid ? st.boxes[bid] : null;
    $box('sp-title').textContent = boxTitleOf(lib, id);
    $box('sp-sub').textContent = songFacts(rec)
      + (kind !== 'mine' ? ' · ' + BOX_KIND[kind].tag : '')
      + (b && b.versions.length > 1 ? ' · ' + (b.lead === id ? 'lead version' : 'a version') + ' in “' + b.title + '”' : '');
    const win = pvWin();
    if (!pv.placed) placePreview();
    win.hidden = false;
    keepPreviewOnScreen();
    pv.id = id;
    /* Opened as a file (index.html from the Finder), the browser keeps the
       page out of the frame (file:// pages are each their own origin):
       Preview needs the app at a web address — the site, or a local server. */
    if (window.location.protocol === 'file:') {
      $box('sp-loading').hidden = false;
      $box('sp-loading').textContent = 'Preview works when Ostinato Builder is opened from a web address (eagleviewmusic.com), not from a file on this computer.';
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
  // the frame lets go when the Library closes (it is a whole Ostinato Builder)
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
      find.addEventListener('input', () => renderLibraryList());
      find.addEventListener('keydown', e => {
        if (e.key === 'Escape' && find.value) {
          e.preventDefault(); e.stopPropagation();
          find.value = '';
          renderLibraryList();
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
    wireSheet(boxSheet, 'box-sheet-close');
    $box('box-sheet-done').addEventListener('click', () => closeSheet(boxSheet));
    wireBoxPreview();
    /* However a window closes (×, Done, the backdrop, Esc): Expand lets go
       of its box, and the Library takes Expand and the preview with it. */
    const watchClose = (el, fn) => {
      if (!el) return;
      new MutationObserver(() => { if (!el.classList.contains('open')) fn(); })
        .observe(el, { attributes: true, attributeFilter: ['class'] });
    };
    watchClose(boxSheet, () => { expandedBox = null; });
    watchClose(librarySheet, () => { closeSheet(boxSheet); unloadBoxPreview(); });
    window.OstinatoBoxes = { closePreview: closeBoxPreview };
  })();


  /* ==================================================================
     NAMING A SONG
     ------------------------------------------------------------------
     One modal does both jobs, because they ask the same question and
     only differ in what happens to the answer.
     ================================================================== */

  const titleModal   = document.getElementById('title-modal');
  const titleInput   = document.getElementById('title-input');
  const titleStatus  = document.getElementById('title-status');
  const titleHeading = document.getElementById('title-modal-heading');
  const titleSub     = document.getElementById('title-modal-sub');
  const titleConfirm = document.getElementById('title-confirm');

  let titleIntent = 'new';   // 'new' | 'copy' | 'rename'
  let renameId = null;

  function askForTitle(intent, id) {
    titleIntent = intent;
    renameId = intent === 'rename' ? id : null;
    if (intent === 'rename') {
      const record = getStoredLibrary()[id];
      if (!record) return;
      titleHeading.textContent = 'Rename';
      titleSub.textContent = 'A new name for this ostinato.';
      titleConfirm.textContent = 'Rename';
      titleInput.value = record.title || '';
      titleStatus.textContent = '';
      document.getElementById('keep-in-box-row').hidden = true;
      openSheet(titleModal);
      setTimeout(() => { titleInput.focus(); titleInput.select(); }, 40);
      return;
    }
    const making = intent === 'new';
    const fromSandbox = !making && isSandbox(song.id);
    // Save as… on a shared ostinato is how a student keeps their changes.
    const fromShared = !making && !fromSandbox && openedReceived;
    titleHeading.textContent = making ? 'Create a new ostinato'
      : (fromSandbox ? 'Save to your library' : (fromShared ? 'Save my copy' : 'Save as…'));
    titleSub.textContent = making
      ? 'Give it a name so you can find it later, or leave it blank for a fresh page in your sandbox.'
      : (fromSandbox
        ? 'Your sandbox stays as it is. This adds a copy to your library, and you carry on in that copy.'
        : fromShared
        ? 'The shared ostinato stays as it was sent, so you can always go back to it. Your copy is yours to change, and you carry on in it.'
        : 'The copy is yours to change; the original is left as it is.');
    titleConfirm.textContent = making ? 'Create'
      : (fromSandbox ? 'Save to library' : (fromShared ? 'Save my copy' : 'Save'));
    /* Save as… from an ostinato in a box: the copy is a new version there,
       unless this is unticked (SONG BOXES). */
    const keepRow = document.getElementById('keep-in-box-row');
    const box = !making ? boxOfSong(song.id) : null;
    keepRow.hidden = !box;
    if (box) {
      document.getElementById('keep-in-box').checked = true;
      document.getElementById('keep-in-box-name').textContent = '“' + box.title + '”';
    }
    titleInput.value = (making || fromSandbox) ? ''
      : (song.title || 'Untitled ostinato') + (fromShared ? ' (my copy)' : ' copy');
    titleStatus.textContent = '';
    openSheet(titleModal);
    setTimeout(() => { titleInput.focus(); titleInput.select(); }, 40);
  }

  function submitTitle() {
    const value = titleInput.value.trim();
    if (titleIntent === 'new') {
      flushAutosave();
      if (!okToLeave(value ? 'makes the new ostinato' : 'opens a blank page in your sandbox')) return;
    }
    if (!value && titleIntent === 'new' && !lessonMeta) {
      /* No name, so nothing goes in the library: a blank page in the
         sandbox instead, cleared without asking (the user's call). A
         lesson has no sandbox, so there a name is still needed. */
      closeSheet(titleModal);
      closeSheet(librarySheet);
      if (isPlaying) stopPlayback();
      clearSandbox();
      if (song.id !== SANDBOX_ID) openSong(ensureSandbox());
      toast('A blank page in your sandbox');
      return;
    }
    if (!value) {
      titleStatus.textContent = 'It needs a name.';
      titleStatus.className = 'status-msg error';
      titleInput.focus();
      return;
    }
    if (titleIntent === 'rename') {
      closeSheet(titleModal);
      renameSong(renameId, value);
      return;
    }
    closeSheet(titleModal);
    closeSheet(librarySheet);
    if (titleIntent === 'new') createSong(value); else saveCopy(value);
  }

  // a new name went in: nothing was refused after all, and where it is only held that is said
  function renameKept(kept, ids) {
    closeNotice('refused');
    if (kept !== 'held') return;
    ids.forEach(heldIsMine);
    sayHeld(true);
  }

  function renameSong(id, name) {
    const lib = getStoredLibrary();
    if (!lib[id]) return;
    const was = lib[id].title;
    const inStep = id === song.id && !changedElsewhere(storedCopy(lib, id));     // ANOTHER TAB
    lib[id].title = name;
    lib[id].updatedAt = Date.now();
    const kept = keepInLibrary(lib);
    if (!kept) {
      notice(noRoomTo('save', 'the new name', 'It is still called ' + quoted(was || 'Untitled ostinato') + '.'), 'refused');
      return;
    }
    renameKept(kept, [id]);
    if (inStep) noteBase(lib[id]);
    boxesRecordRenamed(id, was, name);   // a box named as it was follows it (SONG BOXES)
    if (id === song.id) { song.title = name; updateSongChip(); }
    renderLibraryList();
  }

  titleConfirm.addEventListener('click', submitTitle);
  document.getElementById('title-cancel').addEventListener('click', () => closeSheet(titleModal));
  titleInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); submitTitle(); }
  });
  wireSheet(titleModal, 'title-modal-close');

  /* ---- How this works ---- */
  const helpSheet = document.getElementById('help-sheet');
  document.getElementById('help-btn').addEventListener('click', () => {
    closeSettings();
    openSheet(helpSheet);
  });
  wireSheet(helpSheet, 'help-close');

  document.getElementById('new-song-btn').addEventListener('click', () => askForTitle('new'));
  document.getElementById('save-copy-btn').addEventListener('click', () => askForTitle('copy'));
  document.getElementById('shelf-btn').addEventListener('click', () => window.EVMShelf && EVMShelf.openSheet());


  /* ==================================================================
     SHARE & BACKUP
     ================================================================== */

  const backupSheet    = document.getElementById('backup-sheet');
  const shareRow       = document.getElementById('share-row');
  const shareLinkInput = document.getElementById('share-link');
  const shareStatus    = document.getElementById('share-status');
  const copyLinkLabel  = document.getElementById('copy-link-label');
  const exportList     = document.getElementById('export-list');
  const exportFilename = document.getElementById('export-filename');
  const importStatus   = document.getElementById('import-status');
  const importFile     = document.getElementById('import-file');
  const resetStatus    = document.getElementById('reset-status');
  const lockLayoutRow  = document.getElementById('lock-layout-row');

  wireSheet(backupSheet, 'backup-close');

  document.getElementById('share-backup-btn').addEventListener('click', () => {
    flushAutosave();
    shareRow.hidden = true;
    shareStatus.textContent = '';
    importStatus.textContent = '';
    resetStatus.textContent = '';
    exportFilename.value = slugify(song.title || 'ostinatos') + '-backup';
    if (lockLayoutCheck) lockLayoutCheck.checked = false;
    showHide(lockLayoutRow, layoutEditable());
    renderExportList();
    openSheet(backupSheet);
  });

  function slugify(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  /* ---- a link that carries the whole piece ---- */

  function encodeSong(record) {
    const bytes = new TextEncoder().encode(JSON.stringify(record));
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }

  function decodeSong(encoded) {
    // a short link: read before the app opened anything (SHORT LINKS, below)
    if (String(encoded).charAt(0) === '~') return unpackedLinks[encoded] || null;
    try {
      const binary = atob(encoded);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  /* SHORT LINKS (2026-11-05), the way Song Writer makes them. A piece's
     JSON in plain base64 is mostly the same few words again and again
     ("slots", "cells", false, false…), so even a one-bar piece ran to
     3,700 characters and four sections of sixteen bars to 50,000. Now it
     is deflated first (the browser's own CompressionStream) and written in
     base64url after a '~': #song=~… and #lesson=~…, about a sixth as long,
     and a twentieth on a big piece. Nothing about the piece is left out or
     rewritten, so it opens exactly as it was.

     Links without the '~' are read as before, and a browser that cannot
     deflate still makes those.

     Deflating runs asynchronously: packSong(record) → a promise of the
     text to put after `song=`. unpackLinks() reads the address's short
     links before anything is opened (GO, at the bottom), so decodeSong
     stays synchronous. */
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

  async function packSong(record) {
    if (canPack) {
      try {
        const bytes = new TextEncoder().encode(JSON.stringify(record));
        return '~' + toBase64Url(await streamBytes(bytes, new CompressionStream('deflate')));
      } catch (e) { /* the long form below still works */ }
    }
    return encodeURIComponent(encodeSong(record));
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
        console.error('Could not read link data:', e);   // cut short, most likely: decodeSong gives null
      }
    }
  }

  const lockLayoutCheck = document.getElementById('lock-layout-check');

  document.getElementById('make-link-btn').addEventListener('click', () => {
    flushAutosave();
    const record = snapshot();
    const fromId = record.id;
    const fromSandbox = isSandbox(fromId);
    delete record.id;
    /* A sandbox travels marked as one, and lands in the receiver's
       sandbox rather than in their library: scratch work stays scratch
       work on both ends. */
    /* The ten-per-cent version of a lesson, for the eighty-per-cent
       case: no task, no scoped library, none of that machinery — just
       the sender's own build rules travelling with the piece, locked for
       that piece only: the recipient files them with it (A PIECE'S OWN
       LAYOUT) and their own stay as they were. (`layoutLocked` is no
       longer sent: older copies of the app stored a locked link's
       settings as the recipient's own.) A sandbox would land in the
       recipient's sandbox, which is scratch work and never locked — so a
       sandbox sent with its settings goes as a shared ostinato instead. */
    const withLayout = !!(lockLayoutCheck && lockLayoutCheck.checked);
    if (fromSandbox) {
      if (withLayout) record.title = 'Shared ostinato';
      else { record.sandbox = true; record.title = SANDBOX_TITLE; }
    }
    /* Anything else carries its own id and dates, so opening the link
       again finds the copy already filed instead of adding another, and a
       newer version replaces an older one. Only when the link holds what
       is saved under that id (see EVM.shareHeader). */
    else Object.assign(record, EVM.shareHeader(
      getStoredLibrary()[fromId], rawSongKey, rawSongKey(record)));
    if (withLayout) record.layout = layoutSnapshot();
    /* How it is spoken travels either way. Without it a teacher who set
       the class up counting in Takadimi, or who wrote each line its own
       words and put them on show, sent a link that opened in whatever
       the student last had — the words still arrived, but the syllables
       did not. It locks nothing (speechShowFrom). */
    record.show = speechShow();
    /* In the HASH (#song=, 2026-09-28), as lesson links are: the part
       after # never reaches the server, so a long piece cannot make the
       address too long for it (GitHub Pages refuses past ~8 KB with
       "URI too long", and the app never loads). ?song= links still open. */
    const base = window.location.origin + window.location.pathname;
    const link = packSong(record).then(packed => base + '#song=' + packed);   // SHORT LINKS

    shareLinkInput.value = '';
    shareRow.hidden = false;
    link.then(address => { shareLinkInput.value = address; });

    /* A file:// page has no origin worth sending, and the link would be
       useless to anyone else. Say so rather than handing over something
       that cannot work. */
    if (window.location.protocol === 'file:') {
      shareStatus.textContent = 'This page is open from a folder, so the link only works on this computer.';
      shareStatus.className = 'status-msg error';
    } else {
      shareStatus.className = 'status-msg';
      copyLink(link);
    }
  });

  /* Served over plain http on a school network — anything but localhost —
     navigator.clipboard is absent rather than merely refused, so calling
     writeText on it throws before there is a promise to hang .catch() on
     and the Copy button would do nothing at all, silently. async here so
     that throw lands in the try, with execCommand behind it. */
  async function writeToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      const scratch = document.createElement('textarea');
      scratch.value = text;
      scratch.style.position = 'fixed';
      scratch.style.left = '-999999px';
      document.body.appendChild(scratch);
      scratch.focus();
      scratch.select();
      try {
        const ok = document.execCommand('copy');
        scratch.remove();
        return ok;
      } catch (err2) {
        scratch.remove();
        return false;
      }
    }
  }

  /* The same, for a short link still being packed: the clipboard is asked
     inside the click, with the text to follow, because Safari refuses a
     copy made after the click is over. Where that is not possible, the
     text is copied once it is ready. */
  async function writeToClipboardLater(promisedText) {
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      try {
        const blob = promisedText.then(text => new Blob([text], { type: 'text/plain' }));
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
        return true;
      } catch (err) { /* fall through to the plain copy */ }
    }
    return writeToClipboard(await promisedText);
  }

  // `packing`: the link's promise, when it has only just been asked for
  function copyLink(packing) {
    if (!packing && !shareLinkInput.value) return;
    (packing ? writeToClipboardLater(packing) : writeToClipboard(shareLinkInput.value)).then(ok => {
      if (ok) {
        copyLinkLabel.textContent = 'Copied';
        shareStatus.textContent = 'Link copied to your clipboard.';
        shareStatus.className = 'status-msg good';
        setTimeout(() => { copyLinkLabel.textContent = 'Copy'; }, 2500);
      } else {
        shareLinkInput.focus();
        shareLinkInput.select();
        shareStatus.textContent = 'Select and copy the link above.';
        shareStatus.className = 'status-msg';
      }
    });
  }
  document.getElementById('copy-link-btn').addEventListener('click', () => copyLink());

  /* ---- backup files ---- */

  function renderExportList() {
    const lib = getStoredLibrary();
    const ids = sortedSongIds(lib).all;
    exportList.innerHTML = '';
    ids.forEach(id => {
      const record = normalizeSong(lib[id]);
      const row = document.createElement('label');
      row.className = 'export-row';
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.value = id;
      box.checked = true;
      const name = document.createElement('span');
      name.textContent = record.title;
      row.appendChild(box);
      row.appendChild(name);
      exportList.appendChild(row);
    });
  }

  function setAllExport(checked) {
    exportList.querySelectorAll('input[type="checkbox"]').forEach(b => { b.checked = checked; });
  }
  document.getElementById('export-all').addEventListener('click', () => setAllExport(true));
  document.getElementById('export-none').addEventListener('click', () => setAllExport(false));

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 40000);
  }

  document.getElementById('export-btn').addEventListener('click', () => {
    /* A backup is made from the library, so changes that are only on screen
       would be left out of it, unsaid (2026-12-27, bug 12). */
    let leftOut = '', copied = '';
    const onScreen = [...exportList.querySelectorAll('input:checked')].some(b => b.value === song.id);
    if (onScreen && changedOnScreen(getStoredLibrary())) {
      const name = '\u201c' + (song.title || 'This ostinato') + '\u201d';
      if (openedReceived) {
        leftOut = 'Backup saved. ' + name + ' is in it as it was sent to you, without your changes';
      } else if (confirm(name + ' has changes that are not saved. Save them now, so the backup has them?\n\n'
        + 'OK saves them.\nCancel makes the backup with ' + name + ' as it was last saved.')) {
        const was = song.id;
        const saved = saveCurrentSong(true);
        if (saved === 'copied') copied = song.id === was ? '' : song.id;      // (into a copy: ANOTHER TAB)
        else if (saved === false) leftOut = 'Backup saved. ' + name + ' is in it as it was last saved, without your changes';
      } else {
        leftOut = 'Backup saved. ' + name + ' is in it as it was last saved, without your changes';
      }
    }

    const lib = getStoredLibrary();
    const chosen = [...exportList.querySelectorAll('input:checked')].map(b => b.value).concat(copied || [])
      .map(id => lib[id]).filter(Boolean);

    if (!chosen.length) {
      importStatus.textContent = '';
      resetStatus.textContent = '';
      toast('Tick at least one ostinato first');
      return;
    }

    let name = exportFilename.value.trim() || 'ostinatos';
    if (!name.endsWith('.json')) name += '.json';

    const backup = {
      app: 'Eagle View Music Ostinato Builder',
      version: 1,
      exportedAt: new Date().toISOString(),
      count: chosen.length,
      songs: chosen
    };
    // the boxes those ostinatos are in, so a restore puts them back together (SONG BOXES)
    const boxes = boxesExportFor(chosen.map(c => c.id));
    if (boxes.length) backup.boxes = boxes;
    downloadBlob(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }), name);

    if (!copied) toast(leftOut || 'Backup saved to your downloads', leftOut ? 6000 : 0);
  });

  document.getElementById('import-btn').addEventListener('click', () => importFile.click());

  importFile.addEventListener('change', event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      let incoming = [];
      let parsed = null;
      try {
        parsed = JSON.parse(e.target.result);
        /* A backup, an old export, a raw library, or a Librarian file —
           see EVM.readItems. */
        incoming = EVM.readItems(parsed, {
          app: 'ostinato-builder',
          looksLike: v => !!(v.tracks || v.title)
        });
      } catch (err) {
        importStatus.textContent = 'That file is not readable as JSON.';
        importStatus.className = 'status-msg error';
        importFile.value = '';
        return;
      }

      const otherApp = incoming.otherApp || 0;   // Librarian items meant for another app
      incoming = incoming.filter(x => x && typeof x === 'object' && Array.isArray(x.tracks));
      if (!incoming.length) {
        importStatus.textContent = otherApp
          ? 'That file holds work for a different app, not ostinatos.'
          : 'No ostinatos found in that file.';
        importStatus.className = 'status-msg error';
        importFile.value = '';
        return;
      }

      /* Ostinatos keep their ids and dates, so importing the same file
         twice adds nothing, and a newer copy of one replaces the older.
         A file keeps each as it was there — yours stay yours, shared ones
         stay shared. Blank ones are left out. See EVM.file. */
      const lib = getStoredLibrary();
      const counts = { added: 0, updated: 0, same: 0, matched: 0, kept: 0, blank: 0 };
      const where = {};      // the file's id → the id here, for its boxes
      incoming.forEach(raw => {
        const incomingRec = normalizeSong(Object.assign({}, raw, {
          id: raw.id || 'incoming', isCustom: true
        }));
        if (!raw.id || isReservedId(raw.id)) delete incomingRec.id;
        const result = EVM.file(lib, incomingRec, fileOpts(false));
        counts[result.action] = (counts[result.action] || 0) + 1;
        if (raw.id && result.id) where[raw.id] = result.id;
      });
      const parts = [];
      if (counts.added) parts.push('added ' + counts.added);
      if (counts.updated) parts.push('updated ' + counts.updated);
      if (counts.same + counts.matched) parts.push((counts.same + counts.matched) + ' already here');
      if (counts.kept) parts.push('kept your newer copy of ' + counts.kept);
      if (counts.blank) parts.push('skipped ' + counts.blank + ' blank');
      // all of it or none (NOT SAVED): a file half restored would be hard to put right
      const something = counts.added || counts.updated;
      const kept = something ? keepInLibrary(lib) : true;
      if (!kept) {
        importStatus.textContent = 'There was no room for these ostinatos \u2014 the browser storage is full. Nothing was added. To make room, delete something from your library.';
        importStatus.className = 'status-msg error';
        importFile.value = '';
        return;
      }
      if (something) closeNotice('refused');
      if (parsed && Array.isArray(parsed.boxes)) boxesImportFrom(parsed.boxes, where);
      /* A newer version of the ostinato on screen: show it, or the next save
         would put the old one back (bug 8). With changes on the screen they
         stay, and saving them makes a copy (ANOTHER TAB). */
      catchUp('backup');
      renderExportList();
      renderLibraryList();

      const said = parts.join(', ');
      importStatus.textContent = said.charAt(0).toUpperCase() + said.slice(1) + '.'
        + (kept === 'held' ? ' ' + notKeptWords() : '');
      importStatus.className = something && kept === true ? 'status-msg good' : 'status-msg';
      if (kept === 'held') sayHeld(true);     // (this window's line goes with the window)
      importFile.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (!confirm('Delete every ostinato you have made, put the starters back, and put the layout settings back to everything-on? This cannot be undone.')) return;
    clearTimeout(autosaveTimer);          // nothing on screen should survive this
    try {
      localStorage.removeItem(LIBRARY_KEY);
      localStorage.removeItem(ACTIVE_ID_KEY);
      /* (This was once the only way out of a lesson or link that had
         stored the layout locked; nothing stores a lock now — see
         loadLayout's REPAIR.) */
      localStorage.removeItem(LAYOUT_KEY);
      localStorage.removeItem(LESSON_SOURCE_KEY);
      localStorage.removeItem(BOX_KEY);      // the boxes are made again from the starters
    } catch (e) {}
    held = { lib: {}, sources: {}, mine: {} };
    keepHeldWork();
    boxesHeld = null;
    policy = null;
    lessonMeta = null;
    loadLayout();
    song.id = null;
    getStoredLibrary();                   // writes the starters back
    openSong(ensureSandbox());
    renderExportList();
    renderLibraryList();
    applyPolicyToShell();
    resetStatus.textContent = 'Everything deleted, starters restored.';
    resetStatus.className = 'status-msg good';
  });


  /* ==================================================================
     A PICTURE OF THE SCORE
     ------------------------------------------------------------------
     A JPEG on solid white, and each of those words is doing work.

     JPEG, because a JPEG cannot carry transparency. The old picture was a
     PNG with an alpha channel, so every pixel the app had not painted came
     out see-through: on a white page it looked right, and pasted into a
     slide, a document or a dark-themed anything it came out as a black or
     chequered rectangle with the notes floating in it.

     Solid white, and not merely asked for. html2canvas is told a white
     background, but the canvas it hands back still has an alpha channel
     and a stray translucent pixel in it stays translucent. So white is
     painted in behind everything before the shot is encoded. Whatever it
     contained, what leaves here is opaque.

     What is in frame matters as much. #grid is normally a peephole: each
     bar strip is clipped to one page wide and slid sideways underneath,
     which is how paging works. Photographed as it stands, an eight-bar
     ostinato came out as whichever page was open, with the last bar line
     shaved off the edge. So the paging is taken off for the shot — the
     strips go back to their full width and slide home — the stylesheet
     opens the clipping and adds a margin, and the whole piece is
     photographed at its natural size. applyLayout() puts all of it back.

     Photographing the whole piece is also what put this within reach of
     the canvas size ceiling, which is what captureScale() below is for.
     ================================================================== */

  const savePictureBtn            = document.getElementById('save-picture-btn');
  const pictureModal              = document.getElementById('picture-modal');
  const pictureFilename           = document.getElementById('picture-filename');
  const picturePagesGroup         = document.getElementById('picture-pages-group');
  const pictureChoiceCurrent      = document.getElementById('picture-choice-current');
  const pictureChoiceAll          = document.getElementById('picture-choice-all');
  const pictureChoiceCurrentTitle = document.getElementById('picture-choice-current-title');
  const pictureChoiceAllTitle     = document.getElementById('picture-choice-all-title');
  const pictureScrollNote         = document.getElementById('picture-scroll-note');
  const pictureStatus             = document.getElementById('picture-status');
  const pictureCancel             = document.getElementById('picture-cancel');
  const pictureConfirm            = document.getElementById('picture-confirm');
  const pictureConfirmLabel       = document.getElementById('picture-confirm-label');

  /* ---- handing the engraving over as pictures ----

     html2canvas cannot photograph an inline <svg> where it stands. It
     rasterises one by serialising the element on its own — and it copies
     the element's computed style on to it first, so `position: absolute;
     left: 22px` travels into a little document where there is nothing to
     be 22px from, the drawing is shoved 22px right, and the far end of it
     falls off the edge. That is the sliced notehead at the end of every
     beat and the clipped beam in the old pictures.

     Two more things are lost in that little document: the stylesheet,
     which is where the notation gets its colour (a filled path, a stroked
     tuplet bracket), and the SVG's overflow, which goes back to hidden
     when it is a document's root rather than an element on a page.

     So each engraving is handed over already rasterised, as an <img> of
     exactly the same box, which html2canvas has no trouble placing. Paint
     is baked on to every shape as presentation attributes, and the box is
     bled out to whatever the drawing actually covers, so a flag or a beam
     reaching past the viewBox comes too. The <svg>s go back afterwards. */
  const PAINT = ['fill', 'stroke', 'stroke-width', 'stroke-linecap',
                 'stroke-linejoin', 'fill-opacity', 'stroke-opacity', 'opacity',
                 'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor'];

  function bakePaint(live, copy) {
    const from = [live].concat([...live.querySelectorAll('*')]);
    const to   = [copy].concat([...copy.querySelectorAll('*')]);
    from.forEach((el, i) => {
      const target = to[i];
      if (!target) return;
      const cs = getComputedStyle(el);
      PAINT.forEach(prop => {
        const v = cs.getPropertyValue(prop);
        if (v) target.setAttribute(prop, v);
      });
      target.removeAttribute('style');
      target.removeAttribute('class');
    });
  }

  /* Fills `swaps` as it goes rather than returning it at the end, so a
     throw halfway through still leaves the caller holding every swap made
     so far and every <svg> goes back. */
  async function engravingsAsImages(root, swaps) {
    root.querySelectorAll('.notes-box > svg').forEach(svg => {
      const cs = getComputedStyle(svg);
      const vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
      if (vb.length !== 4 || vb.some(isNaN)) return;
      const [vx, vy, vw, vh] = vb;

      /* how far the drawing reaches outside the box it was given */
      let bb;
      try { bb = svg.getBBox(); } catch (e) { return; }
      const padL = Math.max(0, Math.ceil(vx - bb.x));
      const padT = Math.max(0, Math.ceil(vy - bb.y));
      const padR = Math.max(0, Math.ceil((bb.x + bb.width) - (vx + vw)));
      const padB = Math.max(0, Math.ceil((bb.y + bb.height) - (vy + vh)));
      const outW = vw + padL + padR;
      const outH = vh + padT + padB;

      const copy = svg.cloneNode(true);
      bakePaint(svg, copy);
      copy.setAttribute('viewBox', (vx - padL) + ' ' + (vy - padT) + ' ' + outW + ' ' + outH);
      copy.setAttribute('width', outW);
      copy.setAttribute('height', outH);

      /* The element's own box is in CSS pixels and the drawing's is in
         viewBox units; the two are the same here, but the scale is taken
         rather than assumed so a future --note-h cannot quietly break it. */
      const sx = (parseFloat(cs.width) || vw) / vw;
      const sy = (parseFloat(cs.height) || vh) / vh;

      const img = document.createElement('img');
      img.src = 'data:image/svg+xml,'
              + encodeURIComponent(new XMLSerializer().serializeToString(copy));
      img.alt = '';
      img.style.cssText = 'position:absolute;z-index:2;'
        + 'left:' + ((parseFloat(cs.left) || 0) - padL * sx) + 'px;'
        + 'top:'  + ((parseFloat(cs.top)  || 0) - padT * sy) + 'px;'
        + 'width:'  + (outW * sx) + 'px;'
        + 'height:' + (outH * sy) + 'px;';

      svg.replaceWith(img);
      swaps.push({ svg: svg, img: img });
    });

    await Promise.all(swaps.map(s =>
      s.img.decode ? s.img.decode().catch(() => {})
                   : new Promise(r => { s.img.onload = s.img.onerror = r; })));
  }

  /* Paint white behind whatever was drawn. A JPEG encoder composites
     transparency against black unless something is put underneath it
     first, which is what made the old picture paste as a black rectangle.

     Done in place with destination-over rather than on a fresh canvas:
     a second canvas the size of a big score is the allocation most likely
     to be the one a browser refuses. */
  function onWhite(shot) {
    const ctx = shot.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, shot.width, shot.height);
    ctx.restore();
    return shot;
  }

  /* ---- how big a picture the browser will actually make ----

     A canvas has a ceiling, and it is lower than anyone expects: Safari
     stops at about 16.7 million pixels of area however the sides are
     arranged, and a canvas over it comes back blank or not at all — which
     reads, several steps later, as "could not save the picture".

     The old picture never came near it because it only ever photographed
     the page that was open. Photographing the whole piece does: eight bars
     of eight instruments is 3798 x 1414, and at a flat scale of 2 that is
     21.5 million pixels. So the scale is worked out from the size of the
     score rather than fixed — a large score is drawn at a lower resolution
     instead of failing to be drawn at all, and a small one still gets the
     full 2x. */
  const MAX_CANVAS_AREA = 16000000;
  const MAX_CANVAS_SIDE = 16384;

  /* No lower bound on purpose: a floor here would be a floor the ceiling
     could not get under, and the whole job of this is that the answer is
     always small enough. Eight bars of ten instruments still lands near
     1.7x, so in practice nothing legible is given away. */
  function captureScale(w, h) {
    if (!w || !h) return 1;
    return Math.min(
      2,
      MAX_CANVAS_SIDE / w,
      MAX_CANVAS_SIDE / h,
      Math.sqrt(MAX_CANVAS_AREA / (w * h))
    );
  }

  /* toBlob is the tidy way and can still hand back nothing where
     toDataURL works, so the older road is kept open behind it. */
  async function savePictureFrom(canvas, filename) {
    const blob = canvas.toBlob
      ? await new Promise(res => canvas.toBlob(res, 'image/jpeg', 0.92))
      : null;
    if (blob) { downloadBlob(blob, filename); return; }

    const url = canvas.toDataURL('image/jpeg', 0.92);
    if (url.indexOf('data:image/jpeg') !== 0) throw new Error('the picture would not encode');
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /* Some browsers treat an <img> whose source is an SVG as foreign and
     lock the canvas it is drawn on; a locked canvas cannot be saved at
     all. Two pixels is enough to find out, and the answer does not change
     within a session, so it is asked once. If the answer is no, the
     engravings are left as they are: a sliced notehead is a better
     picture than no picture. */
  let svgOnCanvas = null;

  async function svgOnCanvasIsAllowed() {
    if (svgOnCanvas !== null) return svgOnCanvas;
    try {
      const probe = new Image();
      await new Promise((res, rej) => {
        probe.onload = res;
        probe.onerror = rej;
        probe.src = 'data:image/svg+xml,' + encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2">'
          + '<rect width="2" height="2" fill="#000"/></svg>');
      });
      const c = document.createElement('canvas');
      c.width = 2;
      c.height = 2;
      const ctx = c.getContext('2d');
      ctx.drawImage(probe, 0, 0);
      ctx.getImageData(0, 0, 1, 1);     // throws if the canvas is locked
      svgOnCanvas = true;
    } catch (e) {
      console.warn('This browser locks a canvas that an SVG has been drawn on; '
                 + 'the notation will be photographed in place.', e);
      svgOnCanvas = false;
    }
    return svgOnCanvas;
  }

  function sanitizeFilename(name) {
    const cleaned = String(name || '')
      .replace(/\.jpe?g$/i, '')
      .replace(/[/\\?%*:|"<>]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
    return cleaned || (song.title ? song.title.trim().replace(/\.jpe?g$/i, '') : '') || 'ostinato';
  }

  function openPictureModal() {
    pictureFilename.value = (song.title && song.title.trim()) ? song.title.trim() : 'ostinato';
    pictureStatus.textContent = '';
    pictureStatus.className = 'status-msg';

    const isPaged = view.layout === 'pages';
    const pages = isPaged ? pageGeometry() : null;
    const count = (pages && pages.length) || pageCount();

    if (isPaged && count > 1) {
      picturePagesGroup.hidden = false;
      pictureScrollNote.hidden = true;
      pictureChoiceCurrent.checked = true;
      const cur = Math.min(count, Math.max(1, currentPage + 1));
      pictureChoiceCurrentTitle.textContent = `Current page (Page ${cur} of ${count})`;
      pictureChoiceAllTitle.textContent = `All pages (${count} pages)`;
    } else {
      picturePagesGroup.hidden = true;
      pictureScrollNote.hidden = false;
      if (isPaged) {
        pictureScrollNote.innerHTML = '<strong>Single page:</strong> This ostinato fits on 1 page and will be saved as a picture.';
      } else {
        pictureScrollNote.innerHTML = '<strong>Scrolling view:</strong> The entire ostinato will be saved in one continuous picture.';
      }
    }

    openSheet(pictureModal);
    setTimeout(() => {
      pictureFilename.focus();
      pictureFilename.select();
    }, 40);
  }

  /* THE PICTURE TOOL (html2canvas) comes from cdnjs. It used to be a script
     tag ahead of the app's own, so on a school network that neither answers
     nor refuses that address the page stayed blank for over two minutes
     (2026-12-27, bug 14). Now it is asked for once the app is open, and
     again by Save picture if it is not here yet: only Save picture ever
     waits for it. → a promise, refused when it does not come */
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
  if (!EMBEDDED) window.addEventListener('load', () => { pictureTool().catch(() => {}); });

  async function executePictureExport() {
    if (pictureConfirm.disabled) return;      // one is being made
    if (typeof html2canvas !== 'function') {
      pictureConfirm.disabled = true;
      pictureStatus.textContent = 'Getting the picture tool…';
      pictureStatus.className = 'status-msg';
      try {
        await pictureTool();
      } catch (e) {
        pictureStatus.textContent = 'The picture tool did not load. Check the connection, then try again.';
        pictureStatus.className = 'status-msg error';
        return;
      } finally {
        pictureConfirm.disabled = false;
      }
      if (!pictureModal.classList.contains('open')) return;      // closed while it was coming
    }
    if (isPlaying) stopPlayback();

    const baseName = sanitizeFilename(pictureFilename.value);
    const isPaged = view.layout === 'pages';
    const pages = isPaged ? pageGeometry() : null;
    const count = (pages && pages.length) || 1;
    const saveAll = isPaged && count > 1 && pictureChoiceAll.checked;

    pictureConfirm.disabled = true;
    pictureCancel.disabled = true;
    pictureConfirmLabel.textContent = 'Saving…';
    pictureStatus.textContent = saveAll ? `Saving page 1 of ${count}…` : 'Saving picture…';
    pictureStatus.className = 'status-msg';

    const swaps = [];
    let success = false;

    try {
      /* Defensive safeguard for file:// and cross-origin environments:
         Ensure all track instrument images inside #grid use data URIs so
         the canvas is never tainted by external local image files. */
      grid.querySelectorAll('.instrument-btn img').forEach(img => {
        if (!img.src.startsWith('data:')) {
          for (const track of song.tracks) {
            const instId = track.instrument;
            if (img.src.includes(instId + '.png') && typeof INSTRUMENT_ICONS !== 'undefined' && INSTRUMENT_ICONS[instId]) {
              const oldSrc = img.src;
              img.src = INSTRUMENT_ICONS[instId];
              swaps.push({ revert: () => { img.src = oldSrc; } });
              break;
            }
          }
        }
      });

      /* Swap SVG engravings to rendered <img> elements before photography */
      try {
        if (await svgOnCanvasIsAllowed()) await engravingsAsImages(grid, swaps);
      } catch (e) {
        console.warn('The notation is being photographed in place:', e);
      }

      if (isPaged && count > 1 && !saveAll) {
        /* Single page from a multi-page score */
        document.body.classList.add('capturing', 'capturing-page');
        grid.style.transform = 'none';
        gridFit.style.width = '';
        gridFit.style.height = '';

        const pageIdx = Math.max(0, Math.min(currentPage, count - 1));
        const page = pages[pageIdx];

        grid.querySelectorAll('.track-body, .ruler-body').forEach(w => {
          w.style.setProperty('width', Math.floor(page.width) + 'px', 'important');
        });
        grid.querySelectorAll('.body-inner, .ruler-inner').forEach(i => {
          i.style.setProperty('transform', 'translateX(' + (-page.left) + 'px)', 'important');
        });

        await new Promise(r => setTimeout(r, 120));

        const headW = parseFloat(getComputedStyle(grid).getPropertyValue('--head-w')) || 0;
        const w = Math.ceil(headW + page.width + 52);
        const h = grid.scrollHeight;
        const shot = await html2canvas(grid, {
          backgroundColor: '#FFFFFF',
          scale: captureScale(w, h),
          useCORS: true,
          logging: false,
          width: w,
          height: h,
          windowWidth: Math.max(document.documentElement.clientWidth, w + 80),
          windowHeight: Math.max(document.documentElement.clientHeight, h + 80)
        });
        if (!shot || !shot.width || !shot.height) {
          throw new Error('the picture came back empty — the score may be too large');
        }

        await savePictureFrom(onWhite(shot), baseName + '.jpg');
        toast('Picture saved to your downloads');
        success = true;

      } else if (isPaged && count > 1 && saveAll) {
        /* All pages from a multi-page score */
        document.body.classList.add('capturing', 'capturing-page');
        grid.style.transform = 'none';
        gridFit.style.width = '';
        gridFit.style.height = '';

        const headW = parseFloat(getComputedStyle(grid).getPropertyValue('--head-w')) || 0;

        for (let p = 0; p < count; p++) {
          pictureStatus.textContent = `Saving page ${p + 1} of ${count}…`;
          const page = pages[p];

          grid.querySelectorAll('.track-body, .ruler-body').forEach(w => {
            w.style.setProperty('width', Math.floor(page.width) + 'px', 'important');
          });
          grid.querySelectorAll('.body-inner, .ruler-inner').forEach(i => {
            i.style.setProperty('transform', 'translateX(' + (-page.left) + 'px)', 'important');
          });

          await new Promise(r => setTimeout(r, 120));

          const w = Math.ceil(headW + page.width + 52);
          const h = grid.scrollHeight;
          const shot = await html2canvas(grid, {
            backgroundColor: '#FFFFFF',
            scale: captureScale(w, h),
            useCORS: true,
            logging: false,
            width: w,
            height: h,
            windowWidth: Math.max(document.documentElement.clientWidth, w + 80),
            windowHeight: Math.max(document.documentElement.clientHeight, h + 80)
          });
          if (!shot || !shot.width || !shot.height) {
            throw new Error(`page ${p + 1} came back empty — the score may be too large`);
          }

          const pageFilename = `${baseName} (${p + 1} of ${count}).jpg`;
          await savePictureFrom(onWhite(shot), pageFilename);

          if (p < count - 1) {
            await new Promise(r => setTimeout(r, 300));
          }
        }

        toast(`Saved all ${count} pages to your downloads`);
        success = true;

      } else {
        /* Continuous score (scrolling view or single-page) */
        document.body.classList.add('capturing', 'capturing-full');
        grid.style.transform = 'none';
        gridFit.style.width = '';
        gridFit.style.height = '';
        grid.querySelectorAll('.track-body, .ruler-body').forEach(w => { w.style.width = ''; });
        grid.querySelectorAll('.body-inner, .ruler-inner').forEach(i => { i.style.transform = 'none'; });

        await new Promise(r => setTimeout(r, 120));

        const w = grid.scrollWidth;
        const h = grid.scrollHeight;
        const shot = await html2canvas(grid, {
          backgroundColor: '#FFFFFF',
          scale: captureScale(w, h),
          useCORS: true,
          logging: false,
          width: w,
          height: h,
          windowWidth: Math.max(document.documentElement.clientWidth, w + 80),
          windowHeight: Math.max(document.documentElement.clientHeight, h + 80)
        });
        if (!shot || !shot.width || !shot.height) {
          throw new Error('the picture came back empty — the score may be too large');
        }

        await savePictureFrom(onWhite(shot), baseName + '.jpg');
        toast('Picture saved to your downloads');
        success = true;
      }
    } catch (err) {
      console.error('Could not save the picture:', err);
      pictureStatus.textContent = 'Could not save picture: ' + (err.message || err);
      pictureStatus.className = 'status-msg error';
      toast('Could not save the picture');
    } finally {
      swaps.forEach(sw => {
        if (sw.revert) sw.revert();
        else if (sw.img && sw.svg) sw.img.replaceWith(sw.svg);
      });
      document.body.classList.remove('capturing', 'capturing-full', 'capturing-page');
      applyLayout();               // restores fit, widths, and current page view
      pictureConfirm.disabled = false;
      pictureCancel.disabled = false;
      pictureConfirmLabel.textContent = 'Save picture';
      if (success) {
        closeSheet(pictureModal);
      }
    }
  }

  savePictureBtn.addEventListener('click', () => {
    pictureTool().catch(() => {});      // on its way while the name is typed
    closeSheet(librarySheet);
    openPictureModal();
  });

  pictureCancel.addEventListener('click', () => closeSheet(pictureModal));
  pictureConfirm.addEventListener('click', executePictureExport);
  pictureFilename.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executePictureExport();
    }
  });
  wireSheet(pictureModal, 'picture-modal-close');


  /* ==================================================================
     LESSONS
     ------------------------------------------------------------------
     Two halves that never meet. The first is the shell: one pass that
     puts the chrome into whatever state the policy asks for, so no
     individual control has to remember it is in a lesson. The second is
     the teacher's setup sheet, which only ever writes a draft policy and
     turns it into a link.

     The link carries the policy, a copy of the teacher's layout and the
     ostinatos they picked. It is one-way on purpose: there is nothing in
     it to unlock, and the teacher keeps working in their own library,
     which the link never touches.
     ================================================================== */

  const newSongBtn        = document.getElementById('new-song-btn');
  const saveCopyBtn       = document.getElementById('save-copy-btn');
  const shelfBtn          = document.getElementById('shelf-btn');
  const shareBackupBtn    = document.getElementById('share-backup-btn');
  const lessonSetupBtn    = document.getElementById('lesson-setup-btn');
  const taskStrip         = document.getElementById('task-strip');
  const taskStripTitle    = document.getElementById('task-strip-title');
  const taskStripNote     = document.getElementById('task-strip-note');
  const previewBar        = document.getElementById('preview-bar');
  const previewExitBtn    = document.getElementById('preview-exit-btn');

  /* What a lesson's View options take: Look's Size and Style tabs — the
     layout and its size, the lights, the sections' order and On the page
     (lookTabsOffered). Look's Detail tab is the layout's, and goes with a
     locked one. */

  /* A class rather than the hidden attribute: some of these already have
     a display set by their own rules, and a policy has to win. */
  function showHide(el, on) { if (el) el.classList.toggle('policy-off', !on); }

  /* The counting systems on offer. One system is not a choice, so the
     dropdown goes and the syllables simply appear in it. */
  function syncSystemOptions() {
    if (!systemSelect) return;
    const offered = systemsOffered();
    const want = offered.join('|');
    if (systemSelect.dataset.offered !== want) {
      systemSelect.dataset.offered = want;
      systemSelect.innerHTML = '';
      offered.forEach(name => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        systemSelect.appendChild(opt);
      });
    }
    if (offered.indexOf(view.syllableSystem) === -1) view.syllableSystem = offered[0];
  }

  function applyPolicyToShell() {
    const inLesson = !!policy;

    /* Add instrument lives on the score now, and render() asks its two
       questions there: may this lesson change which instruments are
       playing, and is there room for another. */
    showHide(presentBtn, shellAllows('present'));
    /* The metronome is a switch in Sound now; a lesson that leaves the
       counting to the class takes that switch away, and the click with it. */
    showHide(metronomeToggle, shellAllows('count'));
    if (!shellAllows('count')) metronomeOn = false;
    showHide(savePictureBtn, shellAllows('picture'));

    /* A student's library is the lesson; none of the authoring lives
       there. Share & backup goes with it — which is also the one way
       back out of a locked layout, and deliberately still reachable
       outside a lesson. */
    showHide(newSongBtn, !inLesson);
    showHide(saveCopyBtn, !inLesson);
    showHide(shelfBtn, !inLesson);
    showHide(shareBackupBtn, !inLesson);
    showHide(lessonSetupBtn, !inLesson);
    showHide(songChip, libraryMode() !== 'none');

    /* Song Writer's silos (2026-11-30; two since 2026-12-21). The View
       options take Look's Size and Style — the sections' order with them
       — and a locked layout takes its Detail; with neither left the Look
       tab goes, and the tabs with it (syncSoundLook). Sound stays, and
       How this works, at the popover's foot, always does. Setup never
       goes — the meter and the tempo always read back (syncSetup). The
       dots button appears in none of these lists, anywhere, on purpose —
       see the note on it below. */
    syncSoundLook();

    if (taskStrip) {
      taskStrip.hidden = !inLesson;
      if (inLesson) {
        taskStripTitle.textContent = (lessonMeta && lessonMeta.title) || 'Lesson';
        taskStripNote.textContent = taskBlurb();
      }
    }
    updateNotKept();

    updateMeterDisplay();
    updateMeasureDisplay();
    syncSettings();
  }

  /* ---- opening a lesson link -------------------------------------- */

  const LESSON_SOURCE_KEY = 'ostinato_builder_lesson_sources_v1';

  function lessonSlug(text) {
    return String(text || 'lesson').toLowerCase().replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '').slice(0, 32) || 'lesson';
  }

  /* Null when the address holds no lesson. One that cannot be read — cut
     short by an email, most often — is still a lesson link: it answers an
     empty one, which openLesson() refuses and the student is told about,
     rather than the plain app with nothing said (2026-12-27, bug 16). */
  function checkUrlForLesson() {
    let raw = null;
    [window.location.hash, window.location.search].forEach(part => {
      const params = new URLSearchParams(part.replace(/^[#?]/, ''));
      if (!raw && params.has('lesson')) raw = params.get('lesson') || '';
    });
    if (raw === null) return null;
    const payload = raw ? decodeSong(raw) : null;
    return (payload && payload.lesson) ? payload : {};
  }

  function readLessonSources() {
    if (previewSources) return JSON.parse(JSON.stringify(previewSources));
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

  /* WHICH EXERCISE IS THIS (2026-12-27, bug 13). An exercise used to be
     filed under the lesson's name and its place in the list, and anything
     already there was kept. So a second lesson called "Warm-up", or a
     corrected one, or any two named in Chinese (the name kept only a–z and
     0–9), opened the first one's music.

     Now the id comes from the whole name of the lesson, the ostinato's
     name and its music. The same link finds the student's work again; a
     lesson sent again with one ostinato put right brings that one new and
     keeps their work in the others.

     The untouched originals are searched first: they say which exercise a
     record really is, and one filed the old way before this keeps the id
     it has, and the work in it. */
  function lessonSongId(title, fresh, place, lib, sources, taken) {
    const music = rawSongKey(fresh);
    const old = 'lesson_' + lessonSlug(title) + '_' + place;
    const known = Object.keys(sources).find(id => {
      const src = sources[id];
      if (!src || !lib[id] || taken.indexOf(id) !== -1 || src.title !== fresh.title) return false;
      /* (An old-style original was written over by the next lesson of that
         name while the first one's music stayed on the page. Under another
         ostinato's name, that is not this student's work on this one.) */
      if (src.lesson !== undefined ? src.lesson !== title : (id !== old || lib[id].title !== fresh.title)) return false;
      return rawSongKey(src) === music;
    });
    if (known) return known;
    const stem = 'lesson_' + lessonSlug(title) + '_' + shortHash([title, fresh.title, music].join('\n'));
    let id = stem;
    for (let n = 2; taken.indexOf(id) !== -1; n++) id = stem + '_' + n;     // the same ostinato twice in one lesson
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

  /* One ostinato of a lesson, as a student gets it; null if there is nothing in it. */
  function lessonExercise(record, i) {
    const fresh = normalizeSong(Object.assign({}, record, {
      id: 'lesson_', isCustom: true, createdAt: Date.now() + i
    }));
    if (!fresh.tracks.length) return null;
    /* An exercise is the student's own work, whatever the teacher's
       copy was: never filed read-only, or nothing they did would save. */
    delete fresh.received;
    delete fresh.receivedAt;
    // the lesson's layout rules, not the piece's (A PIECE'S OWN LAYOUT)
    delete fresh.layout;
    return fresh;
  }

  // (keepBoth names a copy after its exercise and the moment it was made)
  function lessonCopiesOf(id, lib) {
    return Object.keys(lib).filter(k => k.indexOf(id + '_') === 0 && /^[a-z0-9]{8,}$/.test(k.slice(id.length + 1)));
  }

  /* The exercises land in the student's own library under ids derived
     from the lesson (lessonSongId), so opening the same link twice is not two copies —
     and, more to the point, a student who comes back tomorrow finds
     yesterday's work rather than a blank page. The teacher's untouched
     original is kept alongside under its own key, which is what "Start
     this one again" restores. */
  function openLesson(payload) {
    const p = normalizePolicy(payload.policy);
    if (!p) return null;

    const title = (payload.title && String(payload.title).trim()) || 'Lesson';
    const lib = getStoredLibrary();
    const sources = readLessonSources();
    const ids = [];

    (Array.isArray(payload.songs) ? payload.songs : []).forEach((record, i) => {
      const fresh = lessonExercise(record, i);
      if (!fresh) return;
      const id = fresh.id = lessonSongId(title, fresh, i, lib, sources, ids);
      if (!lib[id]) lib[id] = JSON.parse(JSON.stringify(fresh)); // seeded once only
      sources[id] = Object.assign(fresh, { lesson: title });     // always pristine
      ids.push(id);
    });

    if (!ids.length) return null;
    dropUntouched(title, lib, sources, ids);
    // the copies made when two tabs changed the same exercise (keepBoth) belong to the lesson too
    ids.slice().forEach(id => ids.push.apply(ids, lessonCopiesOf(id, lib)));

    if (!saveStoredLibrary(lib, STORAGE_BLOCKED) && STORAGE_BLOCKED) sayHeld(false, true);
    writeLessonSources(sources);

    const layoutSnap = payload.layout && typeof payload.layout === 'object' ? payload.layout : null;
    policy = p;
    lessonMeta = { title: title, songIds: ids, layout: layoutSnap };

    /* The lesson brings the teacher's layout with it, and locks it.
       There would be no point narrowing the vocabulary in Layout
       settings if the first thing a student could do was open that sheet
       and widen it again. The dots button is not part of this.

       For the lesson only (2026-11-30). It used to be stored as the
       person's own, locked for good — the plain app afterwards had no
       Layout settings and the lesson's vocabulary, a teacher testing their
       own link included. Now it is held on screen (holdLayout: never
       stored) and kept with the lesson for this tab, so a reload keeps it
       and the plain app brings the person's own back (OPEN IN THIS TAB). */
    holdLayout(layoutSnap);

    rememberOpenLesson(ids[0]);
    return ids[0];
  }

  /* ---- OPEN IN THIS TAB ------------------------------------------
     The link leaves the address once the lesson is open (so a whole
     lesson never sits in the address bar), which used to mean a reload
     ended the lesson — and, with its layout no longer stored, would hand
     a student the whole app. So the open lesson is kept for this tab in
     sessionStorage, and the address reads …#in-lesson: a reload opens the
     lesson again, on the ostinato that was open; the plain app's address,
     in the same tab, is the plain app (Song Writer's way, L23). Not while
     a teacher previews, and never in the Music Stand. */
  const OPEN_LESSON_KEY = 'ostinato_builder_open_lesson_v1';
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
    const lib = getStoredLibrary();
    const ids = (Array.isArray(saved.songIds) ? saved.songIds : []).filter(id => lib[id]);
    const p = normalizePolicy(saved.policy);
    if (!ids.length || !p) return null;
    policy = p;
    const layoutSnap = saved.layout && typeof saved.layout === 'object' ? saved.layout : null;
    lessonMeta = { title: saved.title || 'Lesson', songIds: ids, layout: layoutSnap };
    holdLayout(layoutSnap);
    return ids.indexOf(saved.current) !== -1 ? saved.current : ids[0];
  }

  /* A lesson that did not open after all takes its rules with it. */
  function dropLesson() {
    policy = null;
    lessonMeta = null;
    leavePieceLayout();
    try { sessionStorage.removeItem(OPEN_LESSON_KEY); } catch (e) {}
    if (window.location.hash === IN_LESSON_HASH) {
      try { window.history.replaceState(null, document.title, window.location.pathname); } catch (e) {}
    }
  }

  /* Put one exercise back the way the teacher sent it. */
  function restoreLessonSong(id) {
    const sources = readLessonSources();
    if (!sources[id]) return false;
    const lib = getStoredLibrary();
    lib[id] = JSON.parse(JSON.stringify(sources[id]));
    delete lib[id].lesson;
    delete heldWork().mine[id];           // nobody's work is in it now
    saveStoredLibrary(lib);
    if (id === song.id) { clearTimeout(autosaveTimer); openSong(id); }
    return true;
  }

  function lessonHasSource(id) { return !!readLessonSources()[id]; }

  /* ---- CLEAR ALL, FOR THE CLASSROOM  (window.OstinatoBuilderWork) ----
     2026-12-01, the user: "a Clear All button that reverts the work to
     what the teacher sent out". The Classroom (eagleviewmusic.com/
     classroom/) opens this app in a frame; its Clear All asks here:
       startOver()  every ostinato of the open lesson back the way the
                    teacher sent it, the one on screen too, at once
                    → { ok, count }; null when no lesson is open (the
                    Classroom then opens the teacher's link again: a
                    shared ostinato is never saved over). */
  function startLessonOver() {
    if (!lessonMeta || previewing) return null;
    const sources = readLessonSources();
    const ids = (lessonMeta.songIds || []).filter(id => sources[id]);
    if (!ids.length) return null;
    /* In one write, so another tab with this lesson open never sees it half
       done. A copy made because two tabs changed the same exercise (keepBoth)
       is not something the teacher sent, so it goes. */
    const lib = getStoredLibrary();
    lessonMeta.songIds.forEach(id => {
      if (sources[id]) {
        lib[id] = JSON.parse(JSON.stringify(sources[id]));
        delete lib[id].lesson;
      } else delete lib[id];
      delete heldWork().mine[id];
    });
    saveStoredLibrary(lib);
    lessonMeta.songIds = ids;
    clearTimeout(autosaveTimer);
    openSong(ids.indexOf(song.id) !== -1 ? song.id : ids[0]);
    return { ok: true, count: ids.length };
  }
  /* ---- STUDENT WORK FOR THE CLASSROOM  (window.OstinatoBuilderWork) ----
     2026-12-01, the user: Rhythm Poetry's "Send to the Teacher" sends a
     copy the teacher opens in the Classroom Inbox; Ostinato Builder's
     must too. As Rhythm Poetry's (RhythmPoetryWork): the Classroom's Send
     button asks here for a link to what the student has on screen, saved
     or not. An ordinary #song= link, made the way Make a link makes one,
     with the same three differences, so opening it is safe for the
     teacher:
       - a fresh id of its own, never the lesson's or the sandbox's;
       - the title says whose it is: "6/8 Ostinato Beat — Maya";
       - no layout: it must not change the teacher's Layout Settings.
     How it is spoken (syllables, words) travels, as it always does.
     Nothing here saves, copies or opens anything.

       current()       { title } of the ostinato on screen ('' = sandbox)
       link({ name })  a promise of { link, title, item, blank }
       startOver()     Clear All (above) */
  function studentWorkLink(opts) {
    const name = String((opts && opts.name) || '').trim().slice(0, 40);
    const record = snapshot();
    const item = (!isSandbox(song.id) && String(record.title || '').trim()) || 'Ostinato';
    const now = Date.now();
    record.id = EVM.newId('work');
    record.title = name ? item + ' — ' + name : item;
    record.createdAt = now;
    record.updatedAt = now;
    ['received', 'receivedAt', 'derivedFrom', 'book', 'layout', 'sandbox'].forEach(k => { delete record[k]; });
    record.show = speechShow();
    const base = window.location.origin + window.location.pathname;
    return packSong(record).then(packed => ({
      link: base + '#song=' + packed, title: record.title, item: item, blank: songKey(record) === null
    }));
  }

  if (!EMBEDDED) {
    window.OstinatoBuilderWork = {
      version: 1,
      current: () => ({ title: isSandbox(song.id) ? '' : String(song.title || '').trim() }),
      link: studentWorkLink,
      startOver: () => startLessonOver()
    };
  }


  /* ==================================================================
     SET UP FOR STUDENTS
     ------------------------------------------------------------------
     What is left once Layout settings owns the vocabulary: what the
     class is being asked to do, how much of the piece they may move, and
     how much of the app comes along. The rhythms themselves are whatever
     the teacher has already built.
     ================================================================== */

  const TASK_TYPES = [
    { id: 'free',        label: 'Explore',
      desc: 'The rhythms and the instruments are both theirs.',   r: false, i: false },
    { id: 'rhythms',     label: 'Write the parts',
      desc: 'Your instruments are fixed. They write a rhythm for each.', r: false, i: true },
    { id: 'instruments', label: 'Orchestrate it',
      desc: 'Your rhythms are fixed. They choose who plays them.', r: true,  i: false },
    { id: 'read',        label: 'Read and play',
      desc: 'Nothing changes — for reading and performing.',  r: true,  i: true }
  ];

  const SHELL_SWITCHES = [
    { key: 'view',    name: 'Look options',   desc: 'Pages or scrolling, bars to a page, size, lights, syllables, how the sections follow one another' },
    { key: 'count',   name: 'Count the beat', desc: 'The metronome, under Sound' },
    { key: 'present', name: 'Present mode',   desc: 'Fills the screen for performing' },
    { key: 'picture', name: 'Save a picture', desc: 'Downloads the score as an image' }
  ];

  const LENGTH_SWITCHES = [
    { key: 'canAdd',    name: 'Add bars',    desc: 'The + in Setup → Length and on the last bar line' },
    { key: 'canRemove', name: 'Remove bars', desc: 'The − in Setup → Length and the × on the last bar line' }
  ];

  let draft = null;           // { id, title, policy, songIds }
  let previewing = false;

  function newDraft() {
    return { title: '', policy: blankPolicy(), songIds: [] };
  }

  const lessonSetupSheet  = document.getElementById('lesson-setup-sheet');
  const taskGrid          = document.getElementById('lesson-task-grid');
  const taskNoteInput     = document.getElementById('lesson-task-note');
  const circlesSeg        = document.getElementById('lesson-circles-seg');
  const circlesNote       = document.getElementById('lesson-circles-note');
  const tempoSeg          = document.getElementById('lesson-tempo-seg');
  const tempoRangeBox     = document.getElementById('lesson-tempo-range');
  const tempoMinInput     = document.getElementById('lesson-tempo-min');
  const tempoMaxInput     = document.getElementById('lesson-tempo-max');
  const tempoNote         = document.getElementById('lesson-tempo-note');
  const lengthList        = document.getElementById('lesson-length');
  const maxMeasuresInput  = document.getElementById('lesson-max-measures');
  const maxTracksInput    = document.getElementById('lesson-max-tracks');
  const lessonSongList    = document.getElementById('lesson-song-list');
  const lessonSongsAll    = document.getElementById('lesson-songs-all');
  const lessonSongsNone   = document.getElementById('lesson-songs-none');
  const shellList         = document.getElementById('lesson-shell');
  const lessonTitleInput  = document.getElementById('lesson-title-input');
  const lessonPreviewBtn  = document.getElementById('lesson-preview-btn');
  const lessonLinkBtn     = document.getElementById('lesson-link-btn');
  const lessonLinkRow     = document.getElementById('lesson-link-row');
  const lessonLinkInput   = document.getElementById('lesson-link-input');
  const lessonLinkCopy    = document.getElementById('lesson-link-copy');
  const lessonLinkCopyText = document.getElementById('lesson-link-copy-text');
  const lessonLinkFeedback = document.getElementById('lesson-link-feedback');
  const lessonSavedList   = document.getElementById('lesson-saved-list');
  const lessonSavedCard   = document.getElementById('lesson-saved-card');
  const lessonLayoutSummary = document.getElementById('lesson-layout-summary');

  /* A short, honest account of what the link will carry out of Layout
     settings, so nobody has to remember what they set up in there. */
  function renderLayoutSummary() {
    if (!lessonLayoutSummary) return;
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

    const cap = joinCap();
    bits.push(cap <= 1 ? 'no joining beats' : 'joins up to ' + Math.min(cap, 4) + ' beats');

    const easyN = layout.easy.simple.length;
    bits.push(easyN + ' EASY circle' + (easyN === 1 ? '' : 's'));

    const kit = instrumentsOffered();
    bits.push(kit.length === VI.INSTRUMENT_IDS.length
      ? 'every instrument'
      : kit.length + ' of ' + VI.INSTRUMENT_IDS.length + ' instruments');
    bits.push(layout.tones !== false ? 'hard and soft sounds' : 'one sound on each instrument');

    const narrowed = [];
    ['simple', 'compound'].forEach(fam => {
      Object.keys(layout.cells[fam]).forEach(slots => {
        narrowed.push(layout.cells[fam][slots].length + ' of ' + patternsFor(+slots).length
          + ' shapes at ' + slots + ' to a beat');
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
    open.addEventListener('click', e => {
      e.stopPropagation();   // or the document's click closes the popover this is about to open
      closeSheet(lessonSetupSheet);
      openLookDetail();
    });
    lessonLayoutSummary.appendChild(open);
  }

  function renderTask() {
    if (!taskGrid) return;
    taskGrid.innerHTML = '';
    const current = TASK_TYPES.find(t =>
      t.r === draft.policy.task.rhythmLocked && t.i === draft.policy.task.instrumentsLocked);

    TASK_TYPES.forEach(type => {
      const card = document.createElement('button');
      card.className = 'task-card' + (current && current.id === type.id ? ' active' : '');
      card.innerHTML = '<span class="task-card-label"></span><span class="task-card-desc"></span>';
      card.querySelector('.task-card-label').textContent = type.label;
      card.querySelector('.task-card-desc').textContent = type.desc;
      card.addEventListener('click', () => {
        draft.policy.task.rhythmLocked = type.r;
        draft.policy.task.instrumentsLocked = type.i;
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
    const names = easySet('simple').map(c => c.name.toLowerCase()).join(', ');
    circlesNote.textContent = mode === 'easy'
      ? 'The beat-dot button gives them the EASY circles and nothing else — one tap, one rhythm: '
        + names + '. Change these in Look → Detail.'
      : mode === 'regular'
        ? 'The ordinary dots, one to a slot, with the + and − buttons and the chains. No EASY.'
        : mode === 'both'
          ? 'The beat-dot button walks the dots, then nothing, then EASY, so they can use either.'
          : 'The rhythms stay as you wrote them. The beat-dot button still shows and hides the dots.';
  }

  function renderTempo() {
    if (!tempoSeg) return;
    const t = draft.policy.tempo;
    const mode = t.locked ? 'locked' : (t.min > BPM_MIN || t.max < BPM_MAX) ? 'range' : 'any';
    tempoSeg.querySelectorAll('.seg-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tempo === mode);
    });
    if (tempoRangeBox) tempoRangeBox.hidden = mode !== 'range';
    if (tempoMinInput) tempoMinInput.value = t.min;
    if (tempoMaxInput) tempoMaxInput.value = t.max;
    if (tempoNote) {
      tempoNote.textContent = mode === 'locked'
        ? 'The tempo reads as plain text at whatever each ostinato was saved at.'
        : mode === 'range'
          ? 'Typing outside ' + t.min + '–' + t.max + ' is pulled back into it.'
          : 'They can set any tempo.';
    }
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
    if (maxTracksInput) maxTracksInput.value = draft.policy.structure.maxTracks || '';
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
      'Move between the ostinatos',
      draft.songIds.length > 1
        ? 'The Library at the top, holding this lesson’s ' + draft.songIds.length + ' ostinatos'
        : 'The Library at the top — with one ostinato there is nothing to move to',
      draft.policy.shell.library !== 'none',
      () => {
        draft.policy.shell.library = draft.policy.shell.library === 'none' ? 'lesson' : 'none';
        renderShell();
      }
    ));

    const sub = document.createElement('div');
    sub.className = 'lesson-sub';
    sub.textContent = 'Counting systems';
    shellList.appendChild(sub);

    const row = document.createElement('div');
    row.className = 'chip-row';
    const chosen = draft.policy.shell.systems || SYLLABLE_SYSTEMS;
    SYLLABLE_SYSTEMS.forEach(name => {
      const on = chosen.indexOf(name) !== -1;
      const chip = document.createElement('button');
      chip.className = 'chip-btn' + (on ? ' active' : '');
      chip.textContent = name;
      chip.addEventListener('click', () => {
        let list = chosen.slice();
        const at = list.indexOf(name);
        if (at === -1) list.push(name);
        else if (list.length > 1) list.splice(at, 1);
        else return;
        list = SYLLABLE_SYSTEMS.filter(x => list.indexOf(x) !== -1);
        draft.policy.shell.systems = list.length === SYLLABLE_SYSTEMS.length ? null : list;
        renderShell();
      });
      row.appendChild(chip);
    });
    shellList.appendChild(row);
  }

  /* The ostinato on screen, with changes its saved copy does not have? */
  function changedOnScreen(lib) {
    return !!song.id && !!lib[song.id] && rawSongKey(snapshot()) !== rawSongKey(lib[song.id]);
  }

  /* What a lesson sends of an ostinato: what is on screen, for the one that
     is — as a song link does. It used to be the saved copy, so changes made
     while Auto-save was off stayed behind, unsaid (2026-12-27, bug 12). */
  function lessonRecord(id, lib) {
    return normalizeSong(JSON.parse(JSON.stringify(
      id === song.id && changedOnScreen(lib) ? Object.assign({}, lib[id], { sections: undefined }, snapshot()) : lib[id])));
  }

  function renderLessonSongs() {
    if (!lessonSongList) return;
    const lib = getStoredLibrary();
    const ids = sortedSongIds(lib).all.filter(id => !lessonMeta || lessonMeta.songIds.indexOf(id) === -1);
    lessonSongList.innerHTML = '';

    if (!ids.length) {
      const empty = document.createElement('div');
      empty.className = 'library-empty';
      empty.textContent = 'Nothing in your library yet.';
      lessonSongList.appendChild(empty);
      return;
    }

    const changed = changedOnScreen(lib);
    ids.forEach(id => {
      const record = lessonRecord(id, lib);
      const label = document.createElement('label');
      label.className = 'inline-check';
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = draft.songIds.indexOf(id) !== -1;
      box.addEventListener('change', () => {
        const at = draft.songIds.indexOf(id);
        if (box.checked && at === -1) draft.songIds.push(id);
        else if (!box.checked && at !== -1) draft.songIds.splice(at, 1);
        renderLessonSongs();
        renderShell();
      });
      const text = document.createElement('span');
      text.innerHTML = '<b></b> <em></em>';
      text.querySelector('b').textContent = record.title;
      text.querySelector('em').textContent =
        record.timeSignatureNumerator + '/' + record.timeSignatureDenominator
        + ' · ' + describeSong(record)
        + (changed && id === song.id ? ' · with the changes on your screen' : '');
      label.appendChild(box);
      label.appendChild(text);
      lessonSongList.appendChild(label);
    });

    renderSandboxNote();
    renderLessonMismatch(lib);
  }

  /* The sandbox is in no list, so it is in no lesson either. It used to be
     ticked, unseen, when Set up was opened from it, and students landed on
     it (2026-12-27, bug 11). Someone who has written something there is told
     how to send it. */
  function renderSandboxNote() {
    if (!isSandbox(song.id) || isBlankSong(snapshot())) return;
    const note = document.createElement('p');
    note.className = 'card-desc';
    note.textContent = 'Your Sandbox is not sent. To use what is in it, save it first: Library → Save as…';
    lessonSongList.appendChild(note);
  }

  /* An ostinato keeps the meter and the instruments it was written with,
     whatever the layout now allows — nothing here rewrites content. That
     is right, but it makes it easy to tick a 6/8 piece into a lesson set
     up entirely in simple time, or one full of congas after narrowing
     the kit down to hand percussion, and not notice. Say so here rather
     than letting it be discovered in a classroom. */
  function renderLessonMismatch(lib) {
    const meters = layout.meters.simple.concat(layout.meters.compound);
    const kit = instrumentsOffered();
    const strayMeter = [], strayKit = [];

    draft.songIds.forEach(id => {
      if (!lib[id]) return;
      const record = lessonRecord(id, lib);
      const key = record.timeSignatureNumerator + '/' + record.timeSignatureDenominator;
      if (meters.indexOf(key) === -1) strayMeter.push(record.title);
      if (record.tracks.some(t => kit.indexOf(t.instrument) === -1)) strayKit.push(record.title);
    });

    const lines = [];
    if (strayMeter.length) {
      lines.push(strayMeter.map(t => '“' + t + '”').join(', ')
        + (strayMeter.length > 1 ? ' are' : ' is')
        + ' in a meter your layout settings do not list. It opens as written, and its meter'
        + (strayMeter.length > 1 ? 's' : '') + ' simply cannot be changed.');
    }
    if (strayKit.length) {
      lines.push(strayKit.map(t => '“' + t + '”').join(', ')
        + (strayKit.length > 1 ? ' use' : ' uses')
        + ' an instrument you have taken out of the kit. It plays and prints as written,'
        + ' and stays in its own picker — but nothing else can be changed to it.');
    }
    lines.forEach(text => {
      const warn = document.createElement('p');
      warn.className = 'card-desc lesson-warn';
      warn.textContent = text;
      lessonSongList.appendChild(warn);
    });
  }

  function getStoredLessons() {
    try { return JSON.parse(localStorage.getItem(LESSON_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }

  function renderSavedLessons() {
    if (!lessonSavedList) return;
    const saved = getStoredLessons();
    const ids = Object.keys(saved).sort((a, b) => (saved[b].savedAt || 0) - (saved[a].savedAt || 0));
    if (lessonSavedCard) showHide(lessonSavedCard, ids.length > 0);
    lessonSavedList.innerHTML = '';

    ids.forEach(id => {
      const item = saved[id];
      const row = document.createElement('div');
      row.className = 'lesson-saved-row';

      const title = document.createElement('span');
      title.className = 'lesson-saved-title';
      title.textContent = item.title || 'Untitled lesson';

      const actions = document.createElement('div');
      actions.className = 'library-song-actions';

      const edit = document.createElement('button');
      edit.className = 'lib-btn';
      edit.textContent = 'Edit';
      edit.addEventListener('click', () => {
        draft = {
          id: id,
          title: item.title || '',
          policy: normalizePolicy(item.policy) || blankPolicy(),
          songIds: (item.songIds || []).slice()
        };
        renderSetupSheet();
      });

      const del = document.createElement('button');
      del.className = 'lib-btn danger';
      del.innerHTML = '&times;';
      del.title = 'Delete this lesson';
      del.addEventListener('click', () => {
        if (!confirm('Delete the lesson “' + (item.title || 'Untitled') + '”?')) return;
        const all = getStoredLessons();
        delete all[id];
        try { localStorage.setItem(LESSON_KEY, JSON.stringify(all)); } catch (e) {}
        if (draft && draft.id === id) draft.id = null;
        renderSavedLessons();
      });

      actions.appendChild(edit);
      actions.appendChild(del);
      row.appendChild(title);
      row.appendChild(actions);
      lessonSavedList.appendChild(row);
    });
  }

  /* An ostinato the teacher has since deleted must not ship as a dead
     entry in the link. */
  function pruneDraftSongs() {
    const lib = getStoredLibrary();
    draft.songIds = draft.songIds.filter(id => lib[id] && !isSandbox(id));   // (a lesson saved before 2026-12-27 may hold the sandbox)
  }

  function renderSetupSheet() {
    if (!draft) draft = newDraft();
    pruneDraftSongs();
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
    if (lessonLinkFeedback) lessonLinkFeedback.textContent = '';
  }

  function storeLesson() {
    const all = getStoredLessons();
    const id = draft.id || ('lsn_' + Date.now());
    draft.id = id;
    all[id] = {
      id: id,
      title: draft.title,
      policy: draft.policy,
      songIds: draft.songIds.slice(),
      savedAt: Date.now()
    };
    try { localStorage.setItem(LESSON_KEY, JSON.stringify(all)); } catch (e) {}
  }

  function buildLessonPayload() {
    const lib = getStoredLibrary();
    const songs = draft.songIds.filter(id => lib[id] && !isSandbox(id)).map(id => {
      const record = lessonRecord(id, lib);
      delete record.id;
      delete record.createdAt;
      // where the teacher's copy came from is not the student's business
      /* …nor are the settings it was saved with: the lesson carries its
         own, below (A PIECE'S OWN LAYOUT). */
      ['updatedAt', 'received', 'receivedAt', 'derivedFrom', 'book', 'layout'].forEach(k => { delete record[k]; });
      return record;
    });
    return {
      lesson: 1,
      v: POLICY_VERSION,
      title: draft.title || 'Lesson',
      policy: draft.policy,
      layout: layoutSnapshot(),
      songs: songs
    };
  }

  /* ---- PREVIEW AS A STUDENT (2026-12-27, bugs 4 and 5) ---------------
     The lesson as the link would carry it, changes on the screen included
     (buildLessonPayload), opened on copies: while it is up, the library and
     the originals are those copies, in memory (previewLib, previewSources),
     so whatever is tapped in it is kept from one exercise to the next, as
     it is for a student, and never stored. It used to open the teacher's
     own ostinatos, and in a lesson every change is saved.

     What was on the screen waits in previewBack — its unsaved changes, its
     section, its Auto-save, its settings — and comes back exactly as it was
     (endPreview). BEFORE THE PREVIEW: the same is noted for this tab, for a
     reload in the middle of a preview (backFromReloadedPreview). */
  let previewSources = null;
  let previewBack = null;     // { song, rebarred, screen, unsaved }
  const BEFORE_PREVIEW_KEY = 'ostinato_builder_before_preview_v1';

  // everything about the screen that opening another ostinato changes, but the music
  function screenAsItIs() {
    return JSON.parse(JSON.stringify({
      autoSave: autoSave, saveFailed: saveFailed, openedReceived: openedReceived, openedBook: openedBook,
      savedFingerprint: savedFingerprint, savedShow: savedShow, base: baseRaw,
      layout: layout, layoutLocked: layoutLocked, pieceLayoutInMemory: pieceLayoutInMemory, pieceOwnShow: pieceOwnShow,
      view: view, metronomeOn: metronomeOn, countInOn: countInOn, section: song.section, page: currentPage
    }));
  }
  function screenAsItWas(was) {
    forgetDivisionOffers();
    layout = JSON.parse(JSON.stringify(was.layout));
    layoutLocked = !!was.layoutLocked;
    pieceLayoutInMemory = !!was.pieceLayoutInMemory;
    pieceOwnShow = was.pieceOwnShow || null;
    Object.assign(view, was.view);
    metronomeOn = !!was.metronomeOn;
    countInOn = !!was.countInOn;
    openedReceived = !!was.openedReceived;
    openedBook = was.openedBook || '';
    autoSave = !!was.autoSave;
    saveFailed = !!was.saveFailed;
    savedFingerprint = was.savedFingerprint;
    savedShow = was.savedShow || '';
    baseRaw = was.base;
    toldRaw = undefined;
  }

  function startPreview() {
    if (!draft.songIds.length) { toast('Tick at least one ostinato first'); return; }
    if (isPlaying) stopPlayback();
    flushAutosave();
    clearTimeout(autosaveTimer);
    const payload = JSON.parse(JSON.stringify(buildLessonPayload()));
    const copies = {}, ids = [];
    payload.songs.forEach((record, i) => {
      const rec = lessonExercise(record, i);
      if (!rec) return;
      rec.id = 'lesson_preview_' + i;
      copies[rec.id] = rec;
      ids.push(rec.id);
    });
    if (!ids.length) { toast('There is nothing in that ostinato to preview'); return; }

    stashSection();
    previewBack = { song: Object.assign({}, song), rebarred: rebarred, screen: screenAsItIs(), unsaved: hasUnsavedChanges() };
    try {
      sessionStorage.setItem(BEFORE_PREVIEW_KEY, JSON.stringify({
        id: song.id, work: previewBack.unsaved ? snapshot() : null, screen: previewBack.screen, draft: draft
      }));
    } catch (e) { /* no room for the note: a reload opens the saved version, and asks first */ }

    policy = normalizePolicy(payload.policy);
    lessonMeta = { title: draft.title || 'Lesson preview', songIds: ids, layout: payload.layout };
    previewing = true;
    previewLib = copies;
    previewSources = JSON.parse(JSON.stringify(copies));
    holdLayout(payload.layout);   // locked as a student's would be — and never stored
    if (previewBar) previewBar.hidden = false;
    closeSheet(lessonSetupSheet);
    closeSheet(librarySheet);

    applyPolicyToShell();
    openSong(ids[0]);   // its afterSongChange sweeps the shell again
  }

  function endPreview() {
    if (!previewing) return;
    if (isPlaying) stopPlayback();
    clearTimeout(autosaveTimer);
    const back = previewBack;
    previewing = false;
    previewLib = null;
    previewSources = null;
    previewBack = null;
    policy = null;
    lessonMeta = null;
    if (previewBar) previewBar.hidden = true;
    forgetBeforePreview();

    Object.assign(song, back.song);
    rebarred = back.rebarred;
    queuedSection = -1;
    screenAsItWas(back.screen);
    afterSongChange(true);
    if (back.screen.page) goToPage(back.screen.page);
    syncSound();
    openSheet(lessonSetupSheet);
    renderSetupSheet();
    catchUp();                // (another tab's changes waited too)
  }

  function forgetBeforePreview() {
    if (EMBEDDED) return;        // (a guest shares the tab's sessionStorage)
    try { sessionStorage.removeItem(BEFORE_PREVIEW_KEY); } catch (e) {}
  }

  // the note, if this is that reload; it is good for one only
  const beforePreview = (() => {
    let was = null;
    try { was = EMBEDDED ? null : JSON.parse(sessionStorage.getItem(BEFORE_PREVIEW_KEY) || 'null'); } catch (e) {}
    forgetBeforePreview();
    return was && was.screen && tabReloaded ? was : null;
  })();

  /* The page was reloaded in the middle of a preview, which ends it: what
     was on the screen before it is back, with the changes nobody had saved,
     and the lesson being set up is as it was. → true when it is. */
  function backFromReloadedPreview(lib) {
    const was = beforePreview;
    if (!was) return false;
    draft = was.draft && was.draft.policy ? was.draft : null;
    if (was.work) {
      if (lib[was.id]) openSong(was.id);
      adoptSong(normalizeSong(was.work));
      screenAsItWas(was.screen);
      rememberActiveSong();
      afterSongChange(true);
    } else if (!lib[was.id] || !openSong(was.id, { autoSave: was.screen.autoSave })) return false;
    if (was.screen.section < sectionCount()) showSection(was.screen.section);
    catchUp();
    return true;
  }

  if (previewExitBtn) previewExitBtn.addEventListener('click', endPreview);

  /* ---- wiring ------------------------------------------------------ */

  wireSheet(lessonSetupSheet, 'lesson-setup-close');

  if (lessonSetupBtn) {
    lessonSetupBtn.addEventListener('click', () => {
      flushAutosave();
      closeSettings();
      if (!draft) draft = newDraft();
      pruneDraftSongs();
      // starts with what is on screen, unless that is the sandbox (renderSandboxNote)
      if (!draft.songIds.length && song.id && !isSandbox(song.id)) {
        draft.songIds = [song.id];
        if (!draft.title) draft.title = song.title || '';
      }
      closeSheet(librarySheet);
      openSheet(lessonSetupSheet);
      renderSetupSheet();
    });
  }

  if (circlesSeg) {
    circlesSeg.addEventListener('click', e => {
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
    tempoSeg.addEventListener('click', e => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      const t = draft.policy.tempo;
      if (btn.dataset.tempo === 'any') { t.locked = false; t.min = BPM_MIN; t.max = BPM_MAX; }
      else if (btn.dataset.tempo === 'locked') { t.locked = true; }
      else { t.locked = false; if (t.min === BPM_MIN && t.max === BPM_MAX) { t.min = 60; t.max = 120; } }
      renderTempo();
    });
  }

  [[tempoMinInput, 'min'], [tempoMaxInput, 'max']].forEach(([input, key]) => {
    if (!input) return;
    input.addEventListener('change', () => {
      const v = parseInt(input.value, 10);
      if (!isNaN(v)) draft.policy.tempo[key] = Math.max(BPM_MIN, Math.min(BPM_MAX, v));
      const t = draft.policy.tempo;
      if (t.min > t.max) { const swap = t.min; t.min = t.max; t.max = swap; }
      renderTempo();
    });
  });

  if (maxMeasuresInput) {
    maxMeasuresInput.addEventListener('change', () => {
      const v = parseInt(maxMeasuresInput.value, 10);
      draft.policy.structure.maxMeasures =
        (isNaN(v) || v < 1) ? null : Math.min(MAX_MEASURES, v);
      renderLength();
    });
  }

  if (maxTracksInput) {
    maxTracksInput.addEventListener('change', () => {
      const v = parseInt(maxTracksInput.value, 10);
      draft.policy.structure.maxTracks =
        (isNaN(v) || v < 1) ? null : Math.min(MAX_TRACKS, v);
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
      draft.songIds = sortedSongIds(getStoredLibrary()).all.slice();
      renderLessonSongs();
      renderShell();
    });
  }

  if (lessonSongsNone) {
    lessonSongsNone.addEventListener('click', () => {
      draft.songIds = [];
      renderLessonSongs();
      renderShell();
    });
  }

  if (lessonPreviewBtn) lessonPreviewBtn.addEventListener('click', startPreview);

  // `link`: a promise of the address, still being packed (SHORT LINKS)
  function offerLink(link, input, row, textEl, feedbackEl) {
    if (input) input.value = '';
    if (row) row.hidden = false;
    link.then(address => { if (input) input.value = address; });
    if (window.location.protocol === 'file:') {
      if (feedbackEl) {
        feedbackEl.textContent = 'This page is open from a folder, so the link only works on this computer.';
        feedbackEl.className = 'status-msg error';
      }
      return;
    }
    writeToClipboardLater(link).then(ok => {
      if (ok) {
        if (textEl) textEl.textContent = 'Copied';
        if (feedbackEl) {
          feedbackEl.textContent = 'Link copied to your clipboard.';
          feedbackEl.className = 'status-msg good';
        }
        setTimeout(() => { if (textEl) textEl.textContent = 'Copy'; }, 2500);
      } else if (input) {
        input.focus();
        input.select();
        if (feedbackEl) {
          feedbackEl.textContent = 'Select and copy the link above.';
          feedbackEl.className = 'status-msg';
        }
      }
    });
  }

  if (lessonLinkBtn) {
    lessonLinkBtn.addEventListener('click', () => {
      if (!draft.songIds.length) { toast('Tick at least one ostinato first'); return; }
      if (!draft.title.trim()) {
        const first = draft.songIds.indexOf(song.id) !== -1 ? song : getStoredLibrary()[draft.songIds[0]];
        draft.title = (first && first.title) || 'Lesson';
      }
      if (lessonTitleInput) lessonTitleInput.value = draft.title;

      storeLesson();
      renderSavedLessons();

      /* In the hash, not the query: the payload carries whole ostinatos
         and has no business being sent to a server, or landing in its
         logs on the way past. */
      const base = window.location.origin + window.location.pathname;
      const link = packSong(buildLessonPayload()).then(packed => base + '#lesson=' + packed);
      offerLink(link, lessonLinkInput, lessonLinkRow, lessonLinkCopyText, lessonLinkFeedback);
    });
  }

  if (lessonLinkCopy) {
    lessonLinkCopy.addEventListener('click', () => {
      if (!lessonLinkInput || !lessonLinkInput.value) return;
      writeToClipboard(lessonLinkInput.value).then(ok => {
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
     A SHARED LINK
     ================================================================== */

  // a link opened, and only this tab has it
  function sayOpenedHeld(opened) {
    if (!STORAGE_BLOCKED) { toast(opened + notKeptWords(), 7000); return; }
    saidNotKept = true;
    notice(opened + notKeptWords(), 'held');
  }

  function offerSharedSong() {
    // #song= (links since 2026-09-28), or ?song= (links made before)
    const inHash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const params = inHash.has('song') ? inHash : new URLSearchParams(window.location.search);
    if (!params.has('song')) return false;

    const decoded = decodeSong(params.get('song'));
    /* Clear the address bar either way, so a reload does not ask again. */
    if (window.history.replaceState) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    if (!decoded || !Array.isArray(decoded.tracks)) {
      toast('That link could not be read');
      return false;
    }

    /* A piece sent with the sender's layout settings keeps them WITH THE
       PIECE — `record.layout` on the shared copy (normalizeSong carries
       it) — so it opens with them, locked, for that piece only (A PIECE'S
       OWN LAYOUT). They are never the recipient's own settings: until
       2026-11-30 they were stored as theirs, locked for good. A copy that
       turns out to be the recipient's own (their own link, opened again)
       stays theirs, and a sandbox is scratch work, never locked (links
       from before 2026-11-30 could send one; the settings are left
       behind, how it is spoken is kept). */
    const sentLayout = decoded.layout && typeof decoded.layout === 'object' ? decoded.layout : null;

    const lib = getStoredLibrary();

    /* A sandbox lands in this person's sandbox, over whatever was there:
       it is scratch work, and that is what the sandbox is for. */
    if (decoded.sandbox) {
      const record = normalizeSong(decoded);
      record.id = SANDBOX_ID;
      record.title = SANDBOX_TITLE;
      record.isCustom = true;
      record.createdAt = Date.now();
      ['updatedAt', 'received', 'receivedAt', 'derivedFrom', 'book', 'layout'].forEach(k => { delete record[k]; });
      lib[SANDBOX_ID] = record;
      const kept = saveStoredLibrary(lib, STORAGE_BLOCKED);

      /* The sandbox is this person's own, so the sender's syllables become
         theirs. */
      const spoken = decoded.show ? speechShowFrom(decoded.show)
        : (sentLayout && sentLayout.show ? speechShowFrom(sentLayout.show) : null);
      if (spoken) {
        adoptLayoutShow(spoken);
        saveViewPrefs();
      }
      adoptSong(normalizeSong(record));
      openedReceived = false;
      openedBook = '';
      autoSave = true;            // the sandbox keeps itself, as it always does
      rememberActiveSong();
      usePieceLayout(record);
      noteBase(storedCopy(getStoredLibrary(), SANDBOX_ID));
      afterSongChange();
      if (kept) toast('Opened in your sandbox');
      else sayOpenedHeld('Opened in your sandbox. ');
      return true;
    }

    /* Anything else goes into the library as a shared ostinato — once.

       A page embedded in a Google Site opens with its link every time it
       is visited, so filing it is not "add an ostinato" but "make sure it
       is here": the same id, or (for links made before ids travelled)
       the same content, finds the copy already filed. A newer version of
       it replaces the old one. A blank one is not filed at all, and the
       app opens as it would have without the link. See EVM.file in
       lib/evm-library.js. */
    const incoming = normalizeSong(Object.assign({}, decoded, {
      id: decoded.id || 'incoming', isCustom: true
    }));
    if (!decoded.id || isReservedId(decoded.id)) delete incoming.id;   // a link from before ids travelled
    const result = EVM.file(lib, incoming, fileOpts(true));
    if (result.action === 'blank') {
      toast('That link holds an empty ostinato, so nothing was added');
      return false;
    }
    const filed = result.id ? lib[result.id] : null;
    if (sentLayout && filed && filed.received) filed.layout = JSON.parse(JSON.stringify(sentLayout));
    const kept = saveStoredLibrary(lib, STORAGE_BLOCKED);

    /* Opened the way the library opens anything: a shared ostinato never
       auto-saves (Save my copy keeps changes), and one of this person's
       own that the link turned out to be starts with auto-save off. */
    if (!openSong(result.id)) return false;
    const t = (getStoredLibrary()[result.id] || {}).title || 'the ostinato';
    const said = {
      added: 'Added \u201c' + t + '\u201d to your library',
      same: 'Opened \u201c' + t + '\u201d from your library',
      matched: 'Opened \u201c' + t + '\u201d from your library',
      updated: 'Updated \u201c' + t + '\u201d to the newest version',
      kept: 'Opened \u201c' + t + '\u201d \u2014 you already have a newer version'
    }[result.action];
    if (!kept) sayOpenedHeld('Opened \u201c' + t + '\u201d. ');
    else if (said) toast(said);
    return true;
  }


  /* ==================================================================
     TOAST
     ================================================================== */

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  /* A message that must be read: it stays until it is closed (NOT SAVED).
     The latest is the one shown, and the one before it is back when that
     goes; the short ones come and go above it. When it is no longer true it
     goes by itself (closeNotice(about)). `about`:
       an ostinato's id   its changes are not saved: until they are, or it
                          has been left (the sandbox's stay in this tab, and
                          so does its message)
       'refused'          New, Save as… or Rename had no room: until one of
                          them, or Restore, has — or something else is opened
                          ("You are still in…")
       'held'             a browser that stores nothing (sayHeld): always true */
  const noticeEl = document.getElementById('notice');
  let notices = [];          // { text, about }, the latest last
  function notice(message, about) {
    closeNotice(about);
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
    const last = notices[notices.length - 1];
    noticeEl.hidden = !last;
    if (!last) { document.body.style.removeProperty('--notice-h'); return; }
    document.getElementById('notice-text').textContent = last.text;
    document.body.style.setProperty('--notice-h', (noticeEl.offsetHeight + 10) + 'px');
  }
  // something else is on the screen. (In a preview, what waits behind it is still unsaved.)
  function noticesLeftBehind() {
    notices = notices.filter(n => n.about === 'held' || n.about === song.id || isSandbox(n.about)
      || (previewing && n.about !== 'refused'));
    showNotice();
  }
  document.getElementById('notice-close').addEventListener('click', () => closeNotice());

  // `ms`: longer for a message that must not be missed
  function toast(message, ms) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms || 2200);
  }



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


  /* ==================================================================
     THE MUSIC STAND BRIDGE
     ------------------------------------------------------------------
     Embedded in the Music Stand, this app draws the ostinato
     and makes its sounds, and the Music Stand does everything else: it keeps the
     one clock both sides play to, owns the tempo and the mutes, and tells
     this frame which beat to light. So the bridge is small — read the
     piece, hand over its timeline, sound one track now, light one beat.

     Nothing here runs outside the Music Stand, and nothing the Music Stand asks for can
     reach this app's own storage (see the block at the top of the file).
     The contract is written up in `Music Stand/README.md`;
     Rhythm Poetry 2.0 exposes the same one.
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
       when something was reached for — see afterRender(). */
    let hostEditable = false;
    let touched = false;
    let toldHost = null;

    const swallow = e => {
      if (hostEditable) { touched = true; return; }
      /* Two exceptions: the mute badge, and the instrument picture.
         Both are the mixer's, and the mixer is live whether or not the
         score has been handed to the pointer. The badge changes what is
         heard; the picture opens the stand's own instrument picker (see
         standPickInstrument). Everything else stays behind the glass. */
      if (e.target && e.target.closest
          && e.target.closest('.mute-badge, .instrument-btn:not(.fixed)')) return;
      e.stopImmediatePropagation();
      if (e.type === 'click' || e.type === 'dblclick' || e.type === 'contextmenu') e.preventDefault();
    };
    ['click', 'dblclick', 'contextmenu', 'pointerdown', 'mousedown', 'touchstart']
      .forEach(type => window.addEventListener(type, swallow, { capture: true, passive: false }));
    window.addEventListener('keydown', e => {
      if (hostEditable) {
        touched = true;
        /* Something being typed into keeps its own keys, Space included —
           otherwise the Music Stand would start playing mid-word. */
        const t = e.target;
        if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return;
      }
      e.stopImmediatePropagation();
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        if (e.repeat) return;              // held down: the stand has had this press already
      }
      if (typeof bridge.onHostKey === 'function') {
        bridge.onHostKey({ key: e.key, code: e.code, shiftKey: e.shiftKey,
                           metaKey: e.metaKey, ctrlKey: e.ctrlKey, altKey: e.altKey });
      }
    }, true);

    function fingerprint() {
      try { return stableStringify(snapshot()); } catch (e) { return null; }
    }

    /* render() is the end of every edit — and of every re-fit and every
       change of view, which are not edits. Two gates keep those out: the
       pane must have been reached for since the last word to the host,
       and the piece must actually have come out different. */
    function afterRender() {
      if (!hostEditable || !touched || typeof bridge.onEdit !== 'function') return;
      const now = fingerprint();
      if (now === null || now === toldHost) return;
      toldHost = now;
      touched = false;
      bridge.onEdit();
    }

    /* A piece the Music Stand has just put here is where it meant to put
       it: this is the version to measure the next edit against, and
       nothing has been reached for yet. */
    function settled() {
      touched = false;
      toldHost = fingerprint();
    }

    /* showWords and textPct: a line's own words and how big they are
       drawn (syncSettings clamps the size) — Rhythm Poetry's pane has
       Text size, and an ostinato's words want the same. */
    const VIEW_KEYS = ['layout', 'measuresPerPage', 'zoomPct', 'showDots', 'easyMode', 'showSyllables',
                       'syllableSystem', 'lightBeats', 'lightNotes', 'showBarNumbers', 'showBeatNumbers',
                       'showWords', 'textPct'];

    function songSummary(id, rec, starter) {
      return {
        id: id,
        title: rec.title || 'Untitled ostinato',
        kind: 'ostinato',
        meter: [rec.timeSignatureNumerator, rec.timeSignatureDenominator],
        bpm: rec.bpm,
        measures: rec.measures,
        instruments: (rec.tracks || []).map(t => t.instrument),
        isCustom: !starter,
        // how many sections, when there is more than one (SECTIONS)
        sections: rec.sections && Array.isArray(rec.sections.bars) ? rec.sections.bars.length : 0,
        createdAt: rec.createdAt || 0,
        updatedAt: rec.updatedAt || rec.createdAt || 0,
        // shared with this browser, and the Teacher Library book it came in
        received: !!rec.received,
        book: rec.received && rec.book ? String(rec.book) : '',
        preview: (rec.tracks || []).map(t => instrumentMeta(t.instrument).label).join(' · ')
      };
    }

    /* The live library, read past anything this frame has written. */
    function liveLibrary() {
      window.MUSIC_STAND_EMBED.forget(LIBRARY_KEY);
      return getStoredLibrary();
    }

    const bridge = {
      app: 'ostinato-builder',
      version: 1,
      onHostKey: null,
      onEdit: null,

      /* Editing in a pane. The app's own storage is already out of reach
         (see the block at the top of the file), so an edit here changes
         what is on this stand and nothing else — the ostinato in the
         library is not touched, and cannot be. The Music Stand keeps the
         result and saves it with the pairing. */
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
      libraryKey: LIBRARY_KEY,

      /* The library, then the sandbox flagged `sandbox: true`. It is not a
         library song — sortedSongIds() leaves it out on purpose — so the
         Music Stand is given it separately and shows it as scratch work rather
         than among the ostinatos. Not offered before it has been made
         (the app was never opened). */
      listSongs() {
        const lib = liveLibrary();
        const ids = sortedSongIds(lib);
        const out = ids.all.map(id => songSummary(id, lib[id], ids.starters.indexOf(id) !== -1));
        if (lib[SANDBOX_ID]) {
          const entry = songSummary(SANDBOX_ID, normalizeSong(lib[SANDBOX_ID]), false);
          entry.sandbox = true;
          out.unshift(entry);
        }
        return out;
      },

      openLibrarySong(id) {
        const lib = liveLibrary();
        if (!lib[id]) return null;
        adoptSong(normalizeSong(lib[id]));
        openedReceived = !!lib[id].received;
        openedBook = openedReceived && lib[id].book ? String(lib[id].book) : '';
        usePieceLayout(lib[id]);        // its own Layout Settings, EASY's rhythms among them
        afterSongChange();
        settled();
        return bridge.info();
      },

      /* A piece that is not in the library — from a share link, or kept
         by the Music Stand. normalizeSong() is the same door every file and link
         comes through in the app itself. */
      loadSong(raw) {
        if (!raw || typeof raw !== 'object' || !Array.isArray(raw.tracks)) return null;
        const rec = normalizeSong(raw);
        adoptSong(rec);
        openedReceived = false;   // not a library song at all
        openedBook = '';
        usePieceLayout(rec);      // the Layout Settings it came with, if any
        afterSongChange();
        settled();
        return bridge.info();
      },

      /* The piece as the stand keeps it — with the build rules it is shown
         with (EASY's rhythm choices among them), so the copy the stand
         keeps, and so what the Librarian publishes, looks the same on a
         student's stand. The rules only, not the dots/EASY switch: that is
         the stand's own view, and not part of the piece. */
      snapshot() {
        const snap = snapshot();
        snap.layout = { layout: JSON.parse(JSON.stringify(layout)) };
        return snap;
      },

      info() {
        return {
          app: 'ostinato-builder',
          kind: 'ostinato',
          title: song.title || 'Untitled ostinato',
          meter: [song.timeSignatureNumerator, song.timeSignatureDenominator],
          bpm: song.bpm,
          beatsPerMeasure: beatsPerMeasure(),
          beatTicks: beatTicks(),
          pickupBeats: 0,
          totalBeats: totalBeats(),
          measures: song.measures,
          /* null for a piece of one section. Otherwise how many, how long,
             how they follow one another (`order` is what Arranged plays,
             written out), and which is on screen. totalBeats and measures
             above are that one's; timeline() has the whole piece. */
          sections: sectionCount() > 1 ? {
            count: sectionCount(),
            bars: song.sectionBars.slice(),
            mode: song.play.mode,
            order: arrangement().map(st => st.slice()),
            end: song.play.end,
            current: song.section
          } : null,
          voices: song.tracks.map((t, i) => ({
            id: i,
            label: instrumentMeta(t.instrument).label,
            instrument: t.instrument,
            muted: trackMuted(t, i),
            image: new URL(instrumentImage(t.instrument), window.location.href).href
          }))
        };
      },

      /* Every hit in one time through the piece, in ticks from the first
         beat, muted tracks included — the Music Stand owns the mutes.
         `gapTicks` is how long until that track's next hit, which the kit
         needs to shape fast repeats; `tone` which of the instrument's
         sounds it is, as kit.play(id, { tone }) wants it (HARD AND SOFT).

         Once through is the piece as it is set to play (SECTIONS):
         Continuous is every section in turn from the first, Arranged is
         the order, and Looped is the section on screen — the host goes
         round it, and asks for another with `{ section }` when one is
         chosen. `{ play: 'continuous' | 'arranged' | 'loop' }` asks for
         one of the others. `passes` says which section each stretch is,
         by beat, so the host can light it with highlight(beat, section).
         A piece of one section is one pass, as it always was. */
      timeline(opts) {
        opts = opts || {};
        const n = sectionCount();
        const mode = PLAY_MODES.indexOf(opts.play) !== -1 ? opts.play : playMode();
        const steps = (Number.isInteger(opts.section) && opts.section >= 0 && opts.section < n)
          ? [[opts.section, 1]]
          : (n < 2 || mode === 'loop') ? [[song.section, 1]]
          : mode === 'arranged' ? arrangement()
          : song.sectionBars.map((_, k) => [k, 1]);
        const bt = beatTicks();
        const notes = [], passes = [];
        let beat = 0;
        steps.forEach(([section, times]) => {
          const one = withSection(section, () => {
            const list = [];
            song.tracks.forEach((track, ti) => {
              trackOnsets(track).forEach(o => list.push(Object.assign({}, o, { voice: ti, tone: toneToPlay(track.instrument, o) })));
            });
            return { list: list, beats: totalBeats() };
          });
          for (let x = 0; x < times; x++) {
            passes.push({ section: section, beat: beat, beats: one.beats });
            one.list.forEach(o => notes.push(Object.assign({}, o, { tick: o.tick + beat * bt })));
            beat += one.beats;
          }
        });
        notes.sort((a, b) => a.tick - b.tick);
        return { beatTicks: bt, totalBeats: beat, notes: notes, passes: passes };
      },

      /* Show section k, as a tap on its number would. Not an edit. */
      setSection(k) {
        k = Number(k);
        if (!Number.isInteger(k) || k < 0 || k >= sectionCount()) return null;
        showSection(k);
        return bridge.info();
      },

      attachAudio(ctx, out) {
        kit = VI.createKit({ audioContext: ctx, destination: out || undefined });
        kit.unlock();
        audioUnlocked = true;
      },

      sound(voice, opts) {
        const track = song.tracks[voice];
        /* `opts.event` is the timeline's own note, handed back: what the
           tambourine goes by (tambourineStroke) */
        if (track) playInstrument(track.instrument, (opts && opts.gapMs) || 0, trackVolume(track), opts && opts.event);
      },

      /* ---- the mixer's two jobs, done from the pane ------------------
         The badge on an instrument and the button in the stand's mixer
         are the same switch seen twice, so each has to be able to move
         the other. The stand sets them when it opens a piece (from the
         piece's own mutes) and again whenever its mixer is used;
         `onVoiceMute` is the pane answering back. A mute is not an edit
         — the piece is not touched by either path. */
      setVoiceMuted(voice, muted) {
        const i = Number(voice);
        if (!song.tracks[i]) return;
        if (!!hostMutes[i] === !!muted) return;
        hostMutes[i] = !!muted;
        showMuted(song.tracks[i], i);
      },
      onVoiceMute: null,
      /* An instrument picture pressed in the pane: `(voice)`. The stand
         opens its picker and answers with setInstrument(). */
      onInstrumentPick: null,

      /* Which instruments this piece may be played on, and the picture
         for each — the stand's picker shows what the app's own picker
         would show, lesson policy and all, rather than the whole kit.
         `editable` false means a lesson has locked them. */
      instruments(voice) {
        const current = song.tracks[Number(voice)];
        const offered = instrumentsOfferedFor(current ? current.instrument : null);
        return {
          editable: instrumentsEditable(),
          current: current ? current.instrument : null,
          items: VI.INSTRUMENTS
            .filter(inst => offered.indexOf(inst.id) !== -1)
            .map(inst => ({
              id: inst.id,
              label: inst.label,
              alt: inst.alt,
              image: new URL(instrumentImage(inst.id), window.location.href).href
            }))
        };
      },

      /* Changing an instrument does change the piece, so it comes back as
         an edit — but the stand asked for it, so nothing in the pane was
         reached for and afterRender() will not speak. The stand reports
         it itself; see the Music Stand's changeInstrument(). */
      setInstrument(voice, id) {
        const i = Number(voice);
        const track = song.tracks[i];
        if (!track || !instrumentsEditable()) return null;
        if (instrumentsOfferedFor(track.instrument).indexOf(id) === -1) return null;
        track.instrument = id;
        render();
        return bridge.info();
      },

      /* A STAND LESSON'S TASK (2026-12-06, the Music Stand's Set up for
         students). The stand's lesson is an arrangement, not a lesson of
         this app's, so there is no lesson link to open here: the stand
         hands the pane the two halves of a policy that mean anything in a
         frame — the task locks (rhythms, instruments) and the structure
         (bars added and taken away, the most bars, the most instruments).
         From then on the questions this app's own lessons answer
         (rhythmEditable(), instrumentsEditable(), canAddMeasures() …)
         answer the same way for the pane, the stand's instrument picker
         included (instruments().editable). The tempo and the shell are the
         stand's own. In memory only, in the frame only; null hands
         everything back. The time signature has no control in a pane, so
         a lesson on the stand always keeps it. */
      setTask(raw) {
        policy = raw && typeof raw === 'object' ? normalizePolicy(raw) : null;
        render();
        return { rhythms: rhythmEditable(), instruments: instrumentsEditable() };
      },

      /* `section`, when given, is the section the beat is in — brought on
         screen first if another is showing (a pass of timeline() says
         which). Without it, the beat is in the section on screen. */
      highlight(beat, section) {
        if (beat == null || beat < 0) { clearHighlights(); return; }
        if (Number.isInteger(section) && section !== song.section && section >= 0 && section < sectionCount()) {
          clearHighlights();
          showSection(section);
        }
        highlightBeat(beat);
      },

      /* Back to the top of the piece, the way a stopped score sits. */
      stop() {
        if (kit.hush) kit.hush();
        clearHighlights();
        if (currentPage !== 0) goToPage(0);
        if (stage.scrollLeft) stage.scrollTo({ left: 0 });
      },

      getView() {
        const out = {};
        VIEW_KEYS.forEach(k => { out[k] = view[k]; });
        return out;
      },

      setView(partial) {
        if (!partial) return;
        VIEW_KEYS.forEach(k => { if (partial[k] !== undefined) view[k] = partial[k]; });
        if (LAYOUT_MODES.indexOf(view.layout) === -1) view.layout = 'pages';
        /* The stand may ask for any number of bars to a line, including
           one the app's own chips do not offer (a five-bar piece, all on
           one line) — it is choosing a shape, not pressing a button. */
        const n = Number(view.measuresPerPage);
        view.measuresPerPage = n >= 1 ? Math.min(n, MAX_MEASURES) : 4;
        currentPage = 0;
        syncSettings();
        render();
      },

      /* What the Music Stand needs to share the room out fairly: the size
         of what is on show at scale 1, the padding around it, and how it
         scales — blocks shrink to fit both ways, scrolling across is one
         fixed size.

         `layouts` is the rest of the answer: every other shape this score
         could be drawn in, one per number of bars to a line. The stand
         picks one and asks for it with setView({ measuresPerPage }), and
         the shape it was promised is the shape it gets, because both are
         worked out from the same measured bars. */
      sizing() {
        const pad = getComputedStyle(gridFit);
        const sp = getComputedStyle(stage);
        const pages = isPaged() ? pageGeometry() : null;
        const headW = parseFloat(getComputedStyle(grid).getPropertyValue('--head-w')) || 0;
        return {
          w: pages ? headW + pages.reduce((w, p) => Math.max(w, p.width), 1) : grid.scrollWidth,
          h: grid.scrollHeight,
          padW: parseFloat(pad.paddingLeft) + parseFloat(pad.paddingRight),
          padH: parseFloat(pad.paddingTop) + parseFloat(pad.paddingBottom)
              + parseFloat(sp.paddingTop) + parseFloat(sp.paddingBottom) + 2,
          maxScale: FIT_MAX,
          mode: inBlocks() ? 'page' : 'fixed',
          fixedScale: Math.max(FIT_MIN, Math.min(FIT_MAX, view.zoomPct / 100)),
          layouts: shapeOptions()
        };
      },

      refit() { syncHeadColumn(); applyLayout(); }
    };

    /* The badge in a pane answers to the stand, editing or not: a mute is
       the mixer's, and the mixer is always live. */
    standVoiceMuted = (voice, muted) => {
      if (typeof bridge.onVoiceMute === 'function') bridge.onVoiceMute(voice, muted);
    };

    standPickInstrument = voice => {
      if (typeof bridge.onInstrumentPick === 'function') bridge.onInstrumentPick(voice);
    };

    window.MusicStandBridge = bridge;
  }

  /* ==================================================================
     THE PREVIEW WINDOW'S INSIDE  (?embed=preview, SONG BOXES, 2026-11-30)
     ------------------------------------------------------------------
     window.OstinatoPreview (version 1), as Rhythm Poetry's. The Library's
     Preview window frames this app to show one ostinato without opening
     it. The storage here is the guest layer (top of the file), so nothing
     done in the frame reaches the real library, settings or which
     ostinato is open — and, unlike the Music Stand's frame, it makes its
     own sound (unlockAudio).

     It is the app in present mode with Play (and the sections, when there
     are several) left: no count-in, nothing to tap on the score. Space
     plays and stops; Esc closes the window around it.

       open(id, recJson)  the record filed under that id, read fresh from
                          the library (recJson: the window's own copy, for
                          a record this frame cannot see) → true / false
       openLink(url)      a student's #song= link, for the Classroom Inbox
                          (2026-12-01), held in memory → promise of
                          { ok, title }
       stop()             silence
     ================================================================== */
  if (PREVIEW) {
    document.body.classList.add('embedded', 'preview-embed', 'present-mode');
    countInOn = false;

    // nothing on the score answers a tap; Play and the sections do, and the page scrolls
    const swallow = e => {
      if (e.target && e.target.closest && e.target.closest('.present-play, .present-sections')) return;
      e.stopImmediatePropagation();
      if (e.type === 'click' || e.type === 'dblclick' || e.type === 'contextmenu') e.preventDefault();
    };
    ['click', 'dblclick', 'contextmenu', 'pointerdown', 'mousedown', 'touchstart']
      .forEach(type => window.addEventListener(type, swallow, { capture: true, passive: false }));

    const quiet = () => { if (isPlaying) stopPlayback(); };

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        quiet();
        // the Library's Preview window, or the Classroom Inbox's view
        try {
          const host = window.parent;
          if (host.OstinatoBoxes) host.OstinatoBoxes.closePreview();
          else if (host.ClassroomViewer) host.ClassroomViewer.back();
        } catch (err) {}
        return;
      }
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.repeat) return;              // (one press, one start or stop)
        unlockAudio();
        togglePlayback();
        return;
      }
      e.stopImmediatePropagation();
    }, true);

    window.OstinatoPreview = {
      version: 1,
      open(id, recJson) {
        if (id === undefined || id === null) return false;
        quiet();
        id = String(id);
        // the live library: what this frame read earlier may be old by now
        try { window.OB_PREVIEW_EMBED.forget(LIBRARY_KEY); } catch (e) {}
        const lib = getStoredLibrary();
        if (!lib[id] && typeof recJson === 'string') {
          try { lib[id] = JSON.parse(recJson); saveStoredLibrary(lib); } catch (e) { return false; }
        }
        if (!lib[id]) return false;
        try { if (!openSong(id)) return false; } catch (e) { console.error('OstinatoPreview.open:', e); return false; }
        if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
        return true;
      },
      /* A #song= link, the way the Classroom Inbox shows a student's work
         (classroom/inbox.js, 2026-12-01 — as Rhythm Poetry's). Held in this
         frame's memory only (the guest layer): nothing is filed in the
         teacher's library. Shown with the student's syllables and words,
         as they had them. → promise of { ok, title } */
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
        } else data = decodeSong(raw);
        if (!data || !Array.isArray(data.tracks)) return { ok: false };
        const lib = getStoredLibrary();
        const id = 'preview_work';
        lib[id] = normalizeSong(Object.assign({}, data, {
          id, isCustom: true, received: true, receivedAt: Date.now()
        }));
        delete lib[id].layout;
        saveStoredLibrary(lib);
        try { if (!openSong(id)) return { ok: false }; } catch (e) { console.error('OstinatoPreview.openLink:', e); return { ok: false }; }
        const spoken = speechShowFrom(data.show);
        if (spoken) { adoptLayoutShow(spoken); render(); }
        if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
        return { ok: true, title: song.title || '' };
      },
      stop: quiet
    };
  }


  /* ==================================================================
     GO
     ================================================================== */

  document.documentElement.style.setProperty('--gutter-l', GUTTER_L + 'px');
  document.documentElement.style.setProperty('--gutter-r', GUTTER_R + 'px');

  syncSettings();

  /* A lesson link wins over everything else: it is the reason the page
     was opened at all, and it decides which ostinatos the rest of this
     can even see. Then a shared song, which also beats whatever was open
     last — following a link is a deliberate act, and it files the piece
     in the library on the way in. */
  function openFromAddress() {
    let openedFromLesson = false;
    /* Embedded in the Music Stand there is no link to read — the Music Stand sends the song. */
    repairStampedPieces();   // (only after THE REPAIR has just run — loadLayout)
    const lessonPayload = EMBEDDED ? null : checkUrlForLesson();
    if (lessonPayload) {
      const landing = openLesson(lessonPayload);
      if (landing) openedFromLesson = openSong(landing);
      if (!openedFromLesson) {
        dropLesson();
        toast('That lesson link could not be read. Ask for it to be sent again.', 8000);
      }
    } else if (!EMBEDDED) {
      // the lesson already open in this tab, on a reload (OPEN IN THIS TAB)
      const landing = reopenLessonFromSession();
      if (landing) openedFromLesson = openSong(landing);
    }
    if (!openedFromLesson && (EMBEDDED || !offerSharedSong())) restoreLastSong();
    /* A song or lesson link pasted into the address bar of the app already
       open changes only the hash, which loads nothing: start again, so it is
       read. Leaving saves the work, or asks first if nothing is saving it;
       and if the answer is to stay, the address goes back to what it was. */
    if (!EMBEDDED) window.addEventListener('hashchange', e => {
      if (!/[#&](song|lesson)=/.test(window.location.hash)) return;
      flushAutosave();
      if (!okToLeave('opens the link', true)) {
        try { window.history.replaceState(null, document.title, e.oldURL); } catch (err) {}
        return;
      }
      leavingAnyway = heldSafe;        // (what only this tab holds comes through a reload; if it cannot, the browser asks)
      forgetBeforePreview();
      window.location.reload();
    });

    applyPolicyToShell();

    /* The Teacher Library shelf: books out are kept in step every visit
       (new ostinatos arrive, put-back and deleted ones leave). Not in the
       Music Stand, which must not write this app's library, and not in a
       lesson. */
    if (window.EVMShelf) {
      EVMShelf.init({
        app: 'ostinato-builder',
        disabled: EMBEDDED || !!lessonMeta,
        load: shelfLoad,
        save: shelfSave,
        incoming: rec => normalizeSong(Object.assign({}, rec, { id: rec.id || 'incoming' })),
        key: songKey,
        changed: shelfChanged,
        openSong: id => {
          flushAutosave();
          if (!okToLeave('opens the other ostinato')) return;
          openSong(id);
          closeSheet(librarySheet);
        }
      });
      EVMShelf.sync();
    }
  }
  /* A short link is unpacked first, which takes a moment and cannot be
     waited for here (SHORT LINKS); anything else opens straight away, as it
     always has. */
  if (!EMBEDDED && shortLinksInAddress().length) unpackLinks().then(openFromAddress, openFromAddress);
  else openFromAddress();

  /* The artwork loads after the first layout; a beat's width does not
     depend on it, but the fit does, so settle again once it is in. */
  window.addEventListener('load', applyFit);
  /* The lettering comes in its own time (index.html), after the load event
     or long before it: the names beside the lines may be wider in it. */
  if (document.fonts && document.fonts.addEventListener) {
    document.fonts.addEventListener('loadingdone', () => {
      syncHeadColumn();
      applyFit();
      // any words were measured in another font: the next edit draws every line
      if (grid.querySelector('.words')) drawn = null;
    });
  }

  /* ---- PICTURES BESIDE THE OPTIONS (2026-12-20, the user: as in Song Writer) ----
     A small drawing to the right of each option's name in Sound/Look, that
     changes with the choice (lib/evm-option-pics.js, shared with Rhythm
     Poetry). Each picture reads its choice from the buttons themselves
     (syncSettings sets them), so whatever changes them, the picture
     follows. Look → Detail got its own on 2026-12-21 (the two times, each
     way a beat divides, EASY's circles — its rhythms were pictures
     already), and so did the Sections in Look → Style. */
  (function optionPictures() {
    const P = window.EVMOptionPics;
    if (!P) return;
    const $ = id => document.getElementById(id);
    const active = id => !!($(id) && $(id).classList.contains('active'));
    const on = id => () => (active(id) ? 'on' : 'off');
    const syllablesOf = name => {
      const sys = rhythmSystems[name] || {};
      return { s2: (sys['2'] || {})['B/B'] || null, s4: (sys['4'] || {})['B/B/B/B'] || null };
    };
    // Detail's divide switches are built by script: they have to be there to take a picture
    renderLayoutDivide();
    const divideRow = key => layoutDivideList && layoutDivideList.querySelector('[data-divide="' + key + '"]');
    const rowOn = row => () => (row && row.classList.contains('active') ? 'on' : 'off');
    const specs = [
      // Sound
      { el: P.onSwitch($('metronome-toggle')), kind: 'beat', state: on('metronome-toggle') },
      { el: P.onSwitch($('voices-toggle')), kind: 'voices',
        state: () => (active('voices-toggle') ? 'on' : $('voices-toggle').classList.contains('partial') ? 'partial' : 'off') },
      // Look → Size
      { el: P.head(document.querySelector('#settings-layout > .popover-title')), kind: 'layout',
        state: () => (active('layout-scroll') ? 'scroll' : active('layout-systems') ? 'systems' : 'pages'),
        ctx: () => ({ n: view.measuresPerPage }) },
      // Look → Style: while it plays
      { el: P.head(document.querySelector('#light-field > span')), kind: 'light',
        state: () => { const b = document.querySelector('#light-seg .seg-btn.active'); return b ? b.dataset.light : null; } },
      // … the sections: how they follow one another, or the one there is
      { el: P.head($('section-play-title')), kind: 'sections',
        state: () => (sectionCount() < 2 ? 'one' : song.play.mode),
        ctx: () => ({ n: sectionCount(), end: song.play.end, order: sectionCount() > 1 && song.play.mode === 'arranged' ? arrangement().slice(0, 6) : null }) },
      // … and On the page
      { el: P.onSwitch($('dots-show-toggle')), kind: 'beatDots', state: on('dots-show-toggle') },
      { el: P.onSwitch($('bar-numbers-toggle')), kind: 'barNumbers', state: on('bar-numbers-toggle') },
      { el: P.onSwitch($('beat-numbers-toggle')), kind: 'beatNumbers', state: on('beat-numbers-toggle') },
      // Syllables: shown in the counting system picked
      { el: P.onSwitch($('syllables-toggle')), kind: 'counting',
        state: () => (active('syllables-toggle') ? systemSelect.value || 'on' : 'off'), ctx: () => syllablesOf(systemSelect.value) },
      // Each line's own words: the words, or (off) the syllables when they are on
      { el: P.onSwitch($('words-toggle')), kind: 'words', state: on('words-toggle'),
        ctx: () => (active('syllables-toggle') ? syllablesOf(systemSelect.value) : {}) },
      // Look → Detail. A time none of whose meters is offered fades; the divisions are drawn in the time on the page
      { el: P.head($('detail-simple-name')), kind: 'beatOf', state: () => 'simple', ctx: () => ({ on: layout.meters.simple.length > 0 }) },
      { el: P.head($('detail-compound-name')), kind: 'beatOf', state: () => 'compound', ctx: () => ({ on: layout.meters.compound.length > 0 }) }
    ].concat(['sixteenths', 'tuplets', 'subTuplets'].map(key => (
      { el: P.onSwitch(divideRow(key)), kind: 'divide', state: rowOn(divideRow(key)), ctx: () => ({ which: key, compound: isCompound() }) }
    )), [
      { el: P.head($('detail-easy-title')), kind: 'easy', state: () => String(layout.easy[familyOf()].length), ctx: () => ({ colours: EASY_COLOURS }) }
    ]).filter(sp => sp.el);
    refreshOptionPics = P.bind($('soundlook-popover'), specs).refresh;
  })();
})();
