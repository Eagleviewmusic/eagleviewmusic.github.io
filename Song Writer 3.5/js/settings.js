/* ==========================================================================
   Song Writer — settings.js
   --------------------------------------------------------------------------
   Two objects, the split Rhythm Poetry 2.0 made (memory note
   rhythm-poetry-lesson-policy):

   VIEW  (song_writer_35_view_prefs_v1) — how the room looks: type, sizes,
         which page is up (the Pitch · Notation · Rhythm switch), whether
         the keyboard is out (the Edit box's Piano), section colours,
         and what the Sound tab remembers
         (Chords, the sounds). Never travels in a link. Edited in the
         Sound/Look popover (the View and Sound popovers until 2026-10-31;
         Options held part of it from then until 2026-12-21).

   LAYOUT (song_writer_35_layout_v1) — what is on the page and what can be
         BUILT on it: the note range, accidentals, rests, harmony,
         connected notes, the places the chord panel offers, the note
         values, the keys. It governs the primary user as much as anyone, and a student
         link carries a copy (locked). Edited in Look → Style (On the page)
         and Look → Detail — a Layout settings sheet until 2026-12-21.

   Defaults are everything-on, so an untouched 2.0 builds exactly what 1.0
   could. And Rhythm Poetry's five rules hold:
     1. restrictions govern what a user may build, never what they may see —
        opening a song never rewrites it;
     2. a forbidden control is removed, not disabled (.policy-off);
     3. a tap is never swallowed without a word (a toast says why);
     4. (lyrics are a pool — n/a here);
     5. the everyday toggles — names, the arrows — are never lockable.

   The lesson POLICY itself lives in lessons.js; can() below is the one
   place both are asked. Since 2026-11-15 (lessons.js STUDENT VERSIONS) it
   asks pitch and rhythm apart (a lesson's melodyLocked is both), and in a
   student version: the chords change by their own switch, the song's
   chords are always seen and heard ('chordsListen'), 'strip' is only the
   chord panel ('chordPanel'), 'view' only Look's sizes and fonts and
   'lookPage' its Music Page rows — left out, the teacher's choices are
   put on for that song only and the student's own stay stored (pinLook);
   a tab of the Sound/Look popover goes when nothing is left in it (the
   Options button did, until 2026-12-21). A student's returned work
   opened "as they had it" brings its layout for that moment only
   (holdLayout), never stored.
   ========================================================================== */
(function () {
  'use strict';
  const SW = window.SW;
  const S = SW.state;
  const M = SW.music;
  const ui = SW.ui;
  const $ = id => document.getElementById(id);
  const root = document.documentElement;

  /* ==================================================================
     VIEW
     ================================================================== */
  const VIEW_KEY = 'song_writer_35_view_prefs_v1';
  const VIEW_DEFAULTS = {
    workspace: 'song',      // 'song' | 'keyboard' | 'chords' | 'custom' — the old top-centre switch (2026-10-25: still read and written, nothing depends on it)
    rhythmPage: false,      // 2026-10-25 the Rhythm page is up (Rhythm Poetry's circles over the song — rhythm-page.js); the Pitch · Notation · Rhythm switch
    showStrip: false,       // the left-hand chord strip — no switch since 2026-11-01 (user): the Edit box's Chords tab brings the panel; always off (loadView)
    showLane: true,         // View → Chord track: the song's chords above the words (chord-track.js; the key keeps the old lane's name).
                            //   2026-10-05: its own switch — no workspace sets it; with it on, chords that are there show
    trackOwn: false,        //   (set once the switch was freed from the workspaces: the old stored value was the workspace's, not a choice)
    showDock: false,        // the keyboard under the score — the Edit box's Piano button (its Options switch went 2026-11-01)
    showStaff: true,        // notes with a rhythm are written on a treble staff
    colours: true,          // section colours: a pastel band behind each line
    blockSize: 'auto',      // 'auto' = Justify width (fit the window), or 'fixed'
    blockPct: 100,
    textPct: 100,
    lyricFont: 'rounded',
    kbOctaves: 2,           // the keyboard: octaves showing, 1–4 (its width)
    kbFocus: false,         // the keyboard: keys outside the key (and the song) greyed and silent
    kbColors: 'rainbow',    // the keyboard's key colours: 'rainbow' | 'played' | 'single'
    kbColor: '#9C168E',     //   the one colour, for 'single' (Song Writer's plum to start)
    kbLights: 'both',       // View → Keyboard notes light up the: 'melody' | 'chords' | 'both' | 'neither' (2026-10-08; was kbChordLights, a switch for the chords' wash)
    dockHeight: 'md',       // the keyboard: 'sm' | 'md' | 'lg', or px from its grip
    chordSet: 'full',       // the chord panel: 'full' | 'extended' | 'extreme' | 'everything' | 'chart' (js/chords.js PANEL_SETS; 'core' until 2026-10-30, 'chart' to start until 2026-11-16)
    chordSetV2: false,      //   set once the panel's sets changed (2026-10-30)
    chordSetV3: false,      //   set once the panel's sets were reordered (2026-11-16, user): a panel on the Chord Chart goes to Full once
    chordNames: 'roman',    // the panel's names: 'roman' (I IV V) | 'letter' (C F G) — the I/C button on the panel
    chordTones: false,      // ♪ notes: the notes inside every chord block
    modSlots: ['sus2', 'add9', 'sus4', 'b7', 'maj7'],   // what Z X C V B do (js/chords.js MOD_FUNCS ids, or null)
    melodySound: 'epiano',  // Sound → Melody: a Key Blocks / Virtual Keyboard sound (lib/audio.js) — Electric piano since 2026-10-31 (user; Piano until then)
    melodyVolume: 100,      //   and its volume, %
    chordSound: 'marimba',  // Sound → Chords — Marimba since 2026-10-31 (user; Piano until then)
    soundsV2: false,        //   set once the defaults changed (2026-10-31): a melody or chords still on the old Piano default move to them once
    chordVolume: 100,
    room: 35,               // Sound → Room: the reverb, % (Key Blocks' default)
    laneChordsPlay: true,   // Sound → Chords: the lane's chords sound where they change
    hearHidden: true,       // 2026-11-03 Sound → Hear hidden parts: a part turned off on Notation / Rhythm (parts.js SHOWN) still plays; off: only the parts on (player.js makePlan)
    playLight: 'note',      // Light up Selection (was 'Light up selected/played' until 2026-12-20, user): 'note' | 'box' | 'both' | 'off' (was lightNotes, a switch; 'note' the default — the user's call)
    followScroll: true,     // Follow along as song plays
    colourPictures: true,   // Library → Keep the section colours in saved pictures
    tapDetail: false,       // 2.5 Tap it in: snap the taps to eighths (false) or sixteenths (true)
    showBeats: false,       // 2.5 the beat strip (js/components/beat-strip.js) — RETIRED 2026-10-26: nothing switches it on
    rhythmCircles: true,    // 2026-10-26 the Rhythm page's circles over the notes (the Edit box's Colors cycle; on again at every unlock)
    rhythmColours: true,    // 2026-10-26 the Rhythm page's notes in their pitch colours (the same cycle's first step takes them away)
    pitchMarks: true,       // 2026-10-26 Beats on the Pitch page: the rhythm drawn inside the blocks — a picture only (components/pitch-marks.js)
    staffColours: true,     // 2026-10-26 Colors on the Notation page: the notes in their pitch colours (off: black)
    foldedNotes: {},        // 2.5 the explaining notes folded into their ⓘ: { noteId: true } (core.js ui.note)
    chartFolded: false,     // 2.5 the chords after the melody folded to their title (chord-track.js)
    waveOpen: false,        // 2026-10-29 the Chord Chart's sound wave: false = folded to ▶ and the wave, true = all of it (song-wave.js)
    chartBoard: 'circle',   // 2026-10-29 the Chord Chart's chords: 'circle' (the circle of fifths in blocks, chord-circle.js) | 'panel'
    circleNames: 'letter',  //   and the circle's names: 'letter' (C Am B♭) | 'roman' (I vi ♭VII) — its own C · I switch
    chordMove: 'key',       // 2026-11-16 the chord editor and Compare: ↑ ↓ move a note along the 'key' (the scale) | 'chromatic' (half steps)
    tlZoom: 'close',        // 2026-10-29 the Time Line's zoom: 'close' (every beat) | 'mid' (about 20 bars) | 'top' (about 36 bars) (chord-timeline.js)
    // chordRhythm (the chord track's dots) went 2026-11-17 with Look → Display Chords (user): the dots always show
    chordsBackV1: false,    //   once: a Display Chords left Off is turned back on (showLane) — it had no other way back but that row
    chordsWaysV1: false,    // 2026-12-16 once: hidden chords silenced by Hear hidden parts become the Chords switch's Off (laneChordsPlay)
    editOpen: false,        // 2026-10-31 the Edit box is out (the rail's › — edit-box.js THE RAIL)
    lockScore: false,       // 2026-10-31 the lock (the rail's small circle, Options → Lock the score): the score only
                            //   changes with the Edit box open, and its Chords pane never changes the music's chords
    noteNames: 'off',       // 2026-10-31 Look → Display Note Names: 'off' | 'letter' | 'sol' (score.js setNames; the
                            //   toolbar's glasses until then — both names, on or off, forgotten at reload)
    slTab: 'look',          // 2026-10-31 the Sound/Look popover's open tab: 'sound' | 'look'
    lookTab: 'size',        // 2026-12-21 which of Look's three is open: 'size' | 'style' | 'detail'
    detailNotesV1: false,   //   once: Detail's two long explanations (Chords bend the keyboard, Melody follows the scale) start folded into their ⓘ
    keyMode: 'transpose',   // 2026-10-31 Look → When the key is changed: 'transpose' (the key you are in moves, notes and all)
                            //   | 'change' (Create Key Change: a new key from that bar on — js/keys.js)
    // (partMinis, 2026-11-03 — the other parts drawn small in the strip over the page: retired the same day,
    //  the user did not want them; a stored value is ignored)
  };
  const view = Object.assign({}, VIEW_DEFAULTS);
  /* View → Light up selected/played (2026-10-01; the selection too since
     2026-10-08, user): what shows the note that is selected and the note
     that is sounding. Every light sits behind the note (staff.js draws the
     box and the glow under the staff), so a note keeps its colour. The
     glow wears Do's colour — the tonic's letter (F Dorian: green; E♭
     major: yellow) — lightColour(); the boxes keep theirs (selected yellow,
     sounding plum). */
  const PLAY_LIGHTS = ['note', 'box', 'both', 'off'];
  const KB_LIGHTS = ['melody', 'chords', 'both', 'neither'];
  const NOTE_NAMES = ['off', 'letter', 'sol'];
  function lightColour() { return (M.noteColour && M.noteColour('do')) || '#9C168E'; }
  function syncLight() {
    const c = lightColour();
    root.style.setProperty('--light', c);
    root.style.setProperty('--light-glow', ui.tint(c, 0.55));
  }
  ['key:changed', 'keyhere:changed', 'scale:changed', 'score:loaded'].forEach(evt => SW.bus.on(evt, syncLight));

  /* The three workspaces — what is on the stage — the Song · Keyboard ·
     Chords switch in the top bar. (2.0 called them Classic · Melody ·
     Chords; stored preferences are read under the old names too.) The
     chord track is not theirs (2026-10-05, user): View → Chord track
     alone decides whether the song's chords show, Sound → Chords alone
     whether they are heard — in every workspace, Edit or not. */
  const WORKSPACES = {
    song:     { showStrip: false, showDock: false },
    keyboard: { showStrip: false, showDock: true },
    chords:   { showStrip: true,  showDock: true }
  };
  const OLD_WORKSPACE = { classic: 'song', melody: 'keyboard' };

  function loadView() {
    try {
      const raw = JSON.parse(localStorage.getItem(VIEW_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        Object.keys(VIEW_DEFAULTS).forEach(k => { if (raw[k] !== undefined) view[k] = raw[k]; });
        // an earlier build stored this switch as showValues
        if (raw.showStaff === undefined && raw.showValues !== undefined) view.showStaff = !!raw.showValues;
        // Light up the notes was a switch until 2026-10-01: on → the box, off → off
        if (raw.playLight === undefined && raw.lightNotes === false) view.playLight = 'off';
        // Chords light the keys was a switch until 2026-10-08: off → the melody alone
        if (raw.kbLights === undefined && raw.kbChordLights === false) view.kbLights = 'melody';
      }
    } catch (e) {}
    if (OLD_WORKSPACE[view.workspace]) view.workspace = OLD_WORKSPACE[view.workspace];
    if (!view.trackOwn) { view.showLane = true; view.trackOwn = true; }   // once: the stored value was the workspace's
    if (!view.chordsBackV1) { view.showLane = true; view.chordsBackV1 = true; }   // once (2026-11-17): Display Chords is gone
    // once (2026-12-16): hidden chords were silent while Hear hidden parts was off; the Chords switch says so itself now (off)
    if (!view.chordsWaysV1) { if (view.showLane === false && view.hearHidden === false) view.laneChordsPlay = false; view.chordsWaysV1 = true; }
    // Display Chord Panel left Options on 2026-11-01 (user): a panel left out would have nothing to put it away
    view.showStrip = false;
    if (!WORKSPACES[view.workspace]) view.workspace = workspaceFor(view);
    view.blockPct = ui.clamp(Math.round(Number(view.blockPct)) || 100, 50, 160);
    view.textPct = ui.clamp(Math.round(Number(view.textPct)) || 100, 60, 250);
    view.kbOctaves = ui.clamp(Math.round(Number(view.kbOctaves)) || 2, 1, 4);
    if (!view.foldedNotes || typeof view.foldedNotes !== 'object' || Array.isArray(view.foldedNotes)) view.foldedNotes = {};
    if (KEY_COLOURS.indexOf(view.kbColors) === -1) view.kbColors = VIEW_DEFAULTS.kbColors;
    if (!/^#[0-9a-f]{6}$/i.test(String(view.kbColor))) view.kbColor = VIEW_DEFAULTS.kbColor;
    const hasSound = id => SW.audio && SW.audio.hasSound(id);
    if (!view.soundsV2) {   // once: the old Piano default becomes the new one (a Piano picked after this stays)
      if (view.melodySound === 'piano') view.melodySound = VIEW_DEFAULTS.melodySound;
      if (view.chordSound === 'piano') view.chordSound = VIEW_DEFAULTS.chordSound;
      view.soundsV2 = true;
    }
    if (!hasSound(view.melodySound)) view.melodySound = VIEW_DEFAULTS.melodySound;
    if (!hasSound(view.chordSound)) view.chordSound = VIEW_DEFAULTS.chordSound;
    ['melodyVolume', 'chordVolume', 'room'].forEach(k => {
      const n = Math.round(Number(view[k]));
      view[k] = isNaN(n) ? VIEW_DEFAULTS[k] : ui.clamp(n, 0, 100);
    });
    if (SW.chords) {
      if (!view.chordSetV2) { view.chordSet = VIEW_DEFAULTS.chordSet; view.chordSetV2 = true; }   // once: the new sets (2026-10-30)
      if (!view.chordSetV3) { if (view.chordSet === 'chart') view.chordSet = 'full'; view.chordSetV3 = true; }   // once: Full first, the Chord Chart last (2026-11-16)
      if (!SW.chords.PANEL_SETS.some(c => c.id === view.chordSet)) view.chordSet = VIEW_DEFAULTS.chordSet;
      if (view.chordNames !== 'letter') view.chordNames = 'roman';
      view.chordTones = !!view.chordTones;
      const slots = Array.isArray(view.modSlots) && view.modSlots.length === 5 ? view.modSlots : VIEW_DEFAULTS.modSlots;
      view.modSlots = slots.map(id => (id && SW.chords.MOD_BY_ID[id]) ? id : null);
    }
    if (typeof view.dockHeight === 'number') view.dockHeight = ui.clamp(Math.round(view.dockHeight) || 100, 52, 600);
    else if (!DOCK_HEIGHTS.includes(view.dockHeight)) view.dockHeight = 'md';
    ['showStrip', 'showLane', 'showDock', 'showStaff', 'colours', 'kbFocus', 'laneChordsPlay', 'followScroll', 'colourPictures', 'tapDetail', 'showBeats', 'rhythmPage',
     'editOpen', 'lockScore']
      .forEach(k => { view[k] = !!view[k]; });
    ['rhythmCircles', 'rhythmColours', 'pitchMarks', 'staffColours', 'hearHidden'].forEach(k => { if (typeof view[k] !== 'boolean') view[k] = true; });
    if (PLAY_LIGHTS.indexOf(view.playLight) === -1) view.playLight = VIEW_DEFAULTS.playLight;
    if (KB_LIGHTS.indexOf(view.kbLights) === -1) view.kbLights = VIEW_DEFAULTS.kbLights;
    if (['close', 'mid', 'top'].indexOf(view.tlZoom) === -1) view.tlZoom = VIEW_DEFAULTS.tlZoom;
    if (NOTE_NAMES.indexOf(view.noteNames) === -1) view.noteNames = VIEW_DEFAULTS.noteNames;
    if (view.slTab !== 'sound') view.slTab = 'look';
    if (LOOK_TABS.indexOf(view.lookTab) === -1) view.lookTab = 'size';
    // once (2026-12-21): the two longest notes in Look → Detail start folded — a tap on their ⓘ opens them, and it remembers
    if (!view.detailNotesV1) { view.foldedNotes = Object.assign({ 'detail-bend': true, 'detail-morph': true }, view.foldedNotes); view.detailNotesV1 = true; }
    if (view.keyMode !== 'change') view.keyMode = 'transpose';
  }
  function saveView() {
    // a student version's pinned Music Page is on screen only: what is stored is the student's own (pinLook)
    const out = ownLook ? Object.assign({}, view, ownLook) : view;
    try { localStorage.setItem(VIEW_KEY, JSON.stringify(out)); } catch (e) {}
  }

  /* A STUDENT VERSION'S MUSIC PAGE (2026-11-15). With its Music Page rows
     left out (shell.lookPage off), a student version carries the
     teacher's choices for them (policy.look) and they are put on for this
     song only: the student's own are kept aside (ownLook) and are what
     saveView stores, and they come back as soon as the version is left
     (the policy pass: unpinLook). */
  const PAGE_LOOK = ['playLight', 'followScroll', 'colours', 'showLane', 'noteNames'];
  let ownLook = null;
  function pageLook() {
    const o = {};
    PAGE_LOOK.forEach(k => { o[k] = view[k]; });
    return o;
  }
  function lookChanged() {
    applyView();
    if (SW.score && SW.score.setNames) SW.score.setNames(view.noteNames);
  }
  function pinLook(look) {
    const before = ui.stableStringify(pageLook());
    if (!ownLook) ownLook = pageLook();
    const L = Object.assign({}, ownLook, look || {});
    view.playLight = PLAY_LIGHTS.indexOf(L.playLight) !== -1 ? L.playLight : ownLook.playLight;
    view.noteNames = NOTE_NAMES.indexOf(L.noteNames) !== -1 ? L.noteNames : ownLook.noteNames;
    ['followScroll', 'colours', 'showLane'].forEach(k => { view[k] = !!L[k]; });
    if (ui.stableStringify(pageLook()) !== before) lookChanged();
  }
  function unpinLook() {
    if (!ownLook) return;
    const before = ui.stableStringify(pageLook());
    Object.assign(view, ownLook);
    ownLook = null;
    if (ui.stableStringify(pageLook()) !== before) lookChanged();
  }

  function workspaceFor(v) {
    const hit = Object.keys(WORKSPACES).find(id => {
      const w = WORKSPACES[id];
      return w.showStrip === !!v.showStrip && w.showDock === !!v.showDock;
    });
    return hit || 'custom';
  }

  /* What is actually out: the preference, less whatever a lesson leaves
     out. (While the Edit box is out, the chord panel sits in it, in its
     Chords pane — edit-box.js WHERE IT SITS.) */
  function shows(part) {
    const allow = SW.lessons ? SW.lessons.shellAllows : () => true;
    if (part === 'strip') return view.showStrip && allow('strip');
    if (part === 'lane') return view.showLane && can('chordsListen');   // (a student version always has the song's chords to see)
    if (part === 'dock') return view.showDock && allow('dock');
    return true;
  }
  /* The chord panel to play: Display Chord Panel, or the Edit box's
     Chords pane, which has the panel whether or not that switch is on
     (2026-10-31) — either way the letter keys are the accordion's split. */
  function panelOut() {
    return shows('strip') || !!(SW.editBox && SW.editBox.pane() === 'chords');
  }

  /* Rounded: the app's own font. Early reader (Andika): the a and g
     children learn to write. Big & clear (Atkinson Hyperlegible): every
     letter distinct from across the room. Storybook (Literata). */
  const LYRIC_FONTS = {
    rounded: { family: "'Nunito', sans-serif" },
    reader:  { family: "'Andika', 'Nunito', sans-serif" },
    clear:   { family: "'Atkinson Hyperlegible', 'Nunito', sans-serif" },
    story:   { family: "'Literata', Georgia, serif" }
  };
  const DOCK_HEIGHTS = ['sm', 'md', 'lg'];   // keyboard-dock.js turns these into px

  /* View → Keyboard Colors: three ways for the keyboard to wear colour —
     rainbow (every key its note's colour on top, as the blocks), played
     (plain keys that light in their note's colour), single (plain keys
     that light in the one colour) — and the colours offered for 'single'
     (any other through the picker). */
  const KEY_COLOURS = ['rainbow', 'played', 'single'];
  const KEY_SWATCHES = [
    { c: '#9C168E', name: 'Plum' }, { c: '#FF3B30', name: 'Red' }, { c: '#FF9500', name: 'Orange' },
    { c: '#FFCC00', name: 'Yellow' }, { c: '#34C759', name: 'Green' }, { c: '#48C4C8', name: 'Teal' },
    { c: '#007AFF', name: 'Blue' }, { c: '#AF52DE', name: 'Purple' }, { c: '#FF2D55', name: 'Pink' },
    { c: '#8E8E93', name: 'Grey' }
  ];
  /* A little keyboard (C to B) for each choice's card. */
  function miniKeys(mode, colour) {
    const W = 12, H = 34, BW = 7, BH = 21;
    const letters = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    const litNow = { E: M.LETTER_COLORS.E, A: M.LETTER_COLORS.A };
    let svg = '<svg viewBox="0 0 84 34" aria-hidden="true">';
    letters.forEach((L, i) => {
      const x = i * W + 0.5;
      const lit = mode !== 'rainbow' && litNow[L] ? (mode === 'single' ? colour : litNow[L]) : null;
      svg += '<rect x="' + x + '" y="0" width="' + (W - 1) + '" height="' + H + '" rx="1.6" fill="' + (lit || '#FEFDFF') + '" stroke="#ADA8B8" stroke-width=".6"/>';
      if (mode === 'rainbow') svg += '<rect x="' + x + '" y="0" width="' + (W - 1) + '" height="' + (H / 2) + '" fill="' + M.LETTER_COLORS[L] + '"/>';
    });
    [1, 2, 4, 5, 6].forEach(i => {
      svg += '<rect x="' + (i * W - BW / 2) + '" y="0" width="' + BW + '" height="' + BH + '" rx="1.2" fill="#141217"/>';
    });
    return svg + '</svg>';
  }
  const STRIP_W = 200;   // the chord panel's width: its row of five needs the room (2026-09-27); S/L sizes gone 2026-10-08 (user)

  /* Scale → Justify width. 1.0 zoomed the whole page to fit an 800 × 550
     frame, never past 100%; that rule still shrinks the music on a small
     window. On a big screen (a smartboard) it now grows too, up to 160%
     (DECISIONS D15), measured against a laptop's 1366 × 768 so an
     ordinary computer stays at 100%. */
  function autoBlockScale() {
    const W = window.innerWidth, H = window.innerHeight;
    const shrink = Math.min(W / 800, H / 550);
    if (shrink < 1) return ui.clamp(shrink, 0.5, 1.0);
    return ui.clamp(Math.min(W / 1366, H / 768), 1.0, 1.6);
  }
  function blockScale() {
    return view.blockSize === 'auto' ? autoBlockScale() : view.blockPct / 100;
  }

  /* Push the view onto the page: CSS variables, body classes, controls. */
  function applyView(opts) {
    const o = opts || {};
    if (!LYRIC_FONTS[view.lyricFont]) view.lyricFont = 'rounded';
    root.style.setProperty('--bs', blockScale().toFixed(3));
    root.style.setProperty('--text-scale', (view.textPct / 100).toFixed(3));
    root.style.setProperty('--lyric-font', LYRIC_FONTS[view.lyricFont].family);
    root.style.setProperty('--strip-w', STRIP_W + 'px');
    syncLight();

    const b = document.body;
    b.dataset.workspace = view.workspace;
    b.dataset.page = page();
    b.classList.toggle('page-rhythm', page() === 'rhythm');
    b.classList.toggle('show-strip', shows('strip'));
    b.classList.toggle('show-lane', shows('lane'));
    b.classList.toggle('show-dock', shows('dock'));
    b.classList.toggle('show-staff', !!view.showStaff);
    b.classList.toggle('light-note', view.playLight === 'note' || view.playLight === 'both');
    b.classList.toggle('light-box', view.playLight === 'box' || view.playLight === 'both');
    // the Edit box's Beats / Colors (rhythm-panel.js), one meaning a page (2026-10-26)
    b.classList.toggle('rp-no-circles', !view.rhythmCircles);
    b.classList.toggle('rp-mono', !view.rhythmColours);
    b.classList.toggle('staff-mono', !view.staffColours);
    b.classList.toggle('hide-section-titles', !layout.show.sectionTitles);
    b.classList.toggle('hide-keycaps', !layout.show.keycaps);
    if (SW.score && SW.score.setColours && S.colorScheme !== !!view.colours) SW.score.setColours(!!view.colours);

    syncPageTabs();
    syncViewControls();
    syncSoundControls();
    if (!o.quiet) SW.bus.emit('view:changed', { view });
  }

  // the Edit box out or away: the left column changes hands (panel ↔ Edit box, the panel in its
  // Chords pane). Opening it always brings the Rhythm page's circles back (the user, 2026-10-26: Beats
  // on at every unlock — the box's opening is that moment since 2026-10-31; switched off and the box
  // closed, they stay off).
  SW.bus.on('editbox:changed', d => {
    if (d && d.open && !view.rhythmCircles) setView({ rhythmCircles: true });
    else applyView();
  });
  SW.bus.on('mode:changed', () => applyView());

  function setView(patch, opts) {
    Object.assign(view, patch);
    if (!('workspace' in patch)) view.workspace = workspaceFor(view);
    // Display Staff Notation (View, the Edit box) names a page: Pitch or Notation
    if ('showStaff' in patch && !('rhythmPage' in patch)) view.rhythmPage = false;
    saveView();
    applyView(opts);
  }

  /* The keyboard's own preferences (octaves, Focus, height) — set from the
     dock's panel and grip, or from View. Only the keyboard redraws. */
  function setKeyboard(patch) {
    setView(patch, { quiet: true });
    SW.bus.emit('keyboard:changed', { octaves: 'kbOctaves' in patch });
  }

  function setWorkspace(id) {
    if (!WORKSPACES[id]) return;
    setView(Object.assign({ workspace: id }, WORKSPACES[id]));
  }

  /* ---------------- the page: Pitch · Notation · Rhythm (2026-10-25) ----------------
     Pitch = the coloured blocks (showStaff off), Notation = the staff
     (showStaff on), Rhythm = Rhythm Poetry's circles over the song
     (rhythmPage; showStaff is left as it was, for coming back). RHYTHM-PAGE.md. */
  const PAGES = ['pitch', 'notation', 'rhythm'];
  function page() { return view.rhythmPage ? 'rhythm' : view.showStaff ? 'notation' : 'pitch'; }
  function setPage(id) {
    if (PAGES.indexOf(id) === -1 || id === page()) return;
    if (id === 'rhythm') setView({ rhythmPage: true });
    else setView({ rhythmPage: false, showStaff: id === 'notation' });
  }

  /* 1.0's piano button (chord mode) lives on as the Chords tab; this is
     kept for anything that still flips the strip on its own. */
  function toggleStrip() {
    if (SW.lessons && !SW.lessons.shellAllows('strip')) return;
    setView({ showStrip: !view.showStrip });
  }

  /* ---------------- the top-centre switch ---------------- */
  function syncPageTabs() {
    const p = page();
    document.querySelectorAll('#workspace-switch .side-tab').forEach(t => {
      const on = t.dataset.page === p;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
  }

  /* ---------------- Sound/Look (2026-10-31, the user) ----------------
     The View popover (2026-10-08: Scale · Text size · Lyric font, Music
     Page, Staging; a heading and the option's name, no explaining text)
     split in two that day: LOOK, the everyday tools, and OPTIONS, the
     deeper customising (the lock, Staging, Layout settings… and How this
     works; Parts joined it on 2026-11-03).

     LOOK'S THREE TABS (2026-12-21, the user: "update them in similar ways"
     — Rhythm Poetry's Look of the day before). Options and the Layout
     settings sheet are gone; everything they held is here:
       Size    Scale · Text size
       Style   Lyric font · Light up Selection · Follow along as song plays
               · Background Section Colors · When the key is changed ·
               Display Note Names (Off · Letters · Solfège: the toolbar's
               glasses until 2026-10-31) — then On the page (Layout
               settings' first card: section titles, bar numbers, the chord
               panel's letter keys) and Staging (Options': Keyboard notes
               light up the · Keyboard Colors)
       Detail  the lock on top (the user: "the Lock will be the top of the
               details"), then the rest of Layout settings — LAYOUT, below
     Parts went to the Sound tab (the user: "the Parts section will appear
     in the Sound category") and How this works to the popover's foot.
     Display Chords (Off · Chord Names · +Rhythms) went 2026-11-17 (user):
     the part strip's Chords tab shows or hides them. Display Chord Panel
     and Display Keyboard left Staging on 2026-11-01 (user): the Edit box's
     Chords tab brings the panel, its Piano button the keyboard.

     WHAT A LESSON TAKES (its shell keys are unchanged, so every link made
     before opens as it did):
       'sound'     the Sound tab's own rows (.sound-own) and Setup's count-in
       'view'      Look's sizes and fonts (.look-view) — and, outside a
                   student version, the Music Page rows too
       'lookPage'  the Music Page rows (.look-page), in a student version
       'options'   what the Options button held: the lock, Staging, Parts
                   (in a student version each also goes by itself when it
                   has nothing to act on, as the button did)
       a locked layout (any lesson, a shared song)  On the page, and all of
                   Detail but the lock
     A tab with nothing left in it goes; with one tab left its row goes;
     with none, only How this works is left (class help-only). */
  /* Display Staff Notation left View on 2026-10-25 (user): the Pitch ·
     Notation · Rhythm switch at the top is where the staff goes on and off. */
  /* 2026-10-31 (user): the lock, off to start, is here as well as on the rail. */
  /* pic: the picture beside the switch (option-pics.js, 2026-12-20, the user) */
  const PAGE_SWITCHES = [
    { key: 'lockScore', name: 'Lock the score unless the Edit box is open', can: 'edit', pic: 'lock' }
  ];
  const LOOK_SWITCHES = [
    { key: 'followScroll', name: 'Follow along as song plays', pic: 'follow' },
    { key: 'colours', name: 'Background Section Colors', pic: 'colours' }
  ];
  function fillSwitches(listId, rows) {
    const list = $(listId);
    if (!list) return 0;
    list.innerHTML = '';
    rows.forEach(s => {
      if (s.part && SW.lessons && !SW.lessons.shellAllows(s.part)) return;
      if (s.can && !can(s.can)) return;
      const flip = () => setView({ [s.key]: !view[s.key] });
      list.appendChild(s.pic ? picRow(s.name, '', !!view[s.key], flip, s.pic) : ui.switchRow(s.name, '', !!view[s.key], flip));
    });
    return list.children.length;
  }
  /* PICTURES BESIDE THE OPTIONS (2026-12-20, the user: "a picture … change along with the option"):
     a switch with its picture to the right of its name, the switch under the name (style.css
     .switch-row.has-pic); the choices' pictures (.pic-head) are drawn by syncPics. */
  const pics = () => SW.optionPics;
  function picRow(name, desc, on, onClick, kind, ctx) {
    const row = ui.switchRow(name, desc, on, onClick);
    if (!pics()) return row;
    row.classList.add('has-pic');
    const pic = document.createElement('span');
    pic.className = 'switch-pic';
    row.appendChild(pic);
    pics().mount(pic, kind, on ? 'on' : 'off', ctx);
    return row;
  }
  function syncLookPics() {
    if (!pics()) return;
    pics().mount($('scale-pic'), 'scale', view.blockSize === 'auto' ? 'auto' : 'fixed', { pct: Math.round(blockScale() * 100) });
    pics().mount($('text-size-pic'), 'textSize', 'on', { pct: view.textPct, font: (LYRIC_FONTS[view.lyricFont] || LYRIC_FONTS.rounded).family });
    pics().mount($('light-pic'), 'light', view.playLight, { glow: lightColour() });
    pics().mount($('key-mode-pic'), 'keyMode', view.keyMode);
    pics().mount($('names-pic'), 'names', view.noteNames);
    pics().mount($('kb-lights-pic'), 'kbLights', view.kbLights, { kbColors: view.kbColors, kbColor: view.kbColor });
  }
  function radio(sel, key, val) {
    document.querySelectorAll(sel).forEach(b => {
      const on = b.dataset[key] === val;
      b.classList.toggle('active', on);
      b.setAttribute('aria-checked', String(on));
    });
  }
  const allows = k => !SW.lessons || SW.lessons.shellAllows(k);
  const inVersion = () => !!(SW.lessons && SW.lessons.isStudentVersion && SW.lessons.isStudentVersion());

  /* What the Options button held (a lesson's shell.options). In a student
     version 'view' is only Look's sizes and fonts: the lock comes with
     anything to edit, Staging with the keyboard, Parts by its own rule
     (parts-ui.js). */
  function lockOffered() { return allows('options') && (inVersion() || allows('view')) && can('edit'); }
  function stageOffered() { return allows('options') && (inVersion() || allows('view')) && allows('dock'); }
  function partsOffered() { return !!(SW.partsUI && SW.partsUI.shown && SW.partsUI.shown()); }

  const LOOK_TABS = ['size', 'style', 'detail'];
  function soundTabAllowed() { return allows('sound') || partsOffered(); }
  function lookTabsOffered() {
    const sizes = allows('view');
    // Style: the font, or (a student version) its Music Page or the key's row, or Staging
    const style = sizes || (inVersion() && (allows('lookPage') || can('keyMode'))) || stageOffered();
    const detail = lockOffered() || layoutEditable();
    return LOOK_TABS.filter(t => (t === 'size' ? sizes : t === 'style' ? style : detail));
  }
  function slTab() {
    const sound = soundTabAllowed(), look = lookTabsOffered().length > 0;
    if (view.slTab === 'sound') return (sound || !look) ? 'sound' : 'look';
    return (look || !sound) ? 'look' : 'sound';
  }
  function lookTab() {
    const offered = lookTabsOffered();
    return offered.indexOf(view.lookTab) !== -1 ? view.lookTab : (offered[0] || 'size');
  }

  /* Look's controls, all three tabs' (each is cheap; Detail's lists are
     drawn by renderLookDetail when that tab comes on screen). */
  function syncLook() {
    // Size
    $('block-auto-btn').classList.toggle('active', view.blockSize === 'auto');
    $('block-fixed-btn').classList.toggle('active', view.blockSize === 'fixed');
    const pct = Math.round(blockScale() * 100);
    $('block-size-slider').value = pct;
    $('block-size-value').textContent = pct + '%' + (view.blockSize === 'auto' ? ' · fits the window' : '');
    $('block-smaller-btn').disabled = pct <= 50;
    $('block-bigger-btn').disabled = pct >= 160;
    $('text-size-slider').value = view.textPct;
    $('text-size-value').textContent = view.textPct + '%';
    $('text-smaller-btn').disabled = view.textPct <= 60;
    $('text-bigger-btn').disabled = view.textPct >= 250;
    // Style
    document.querySelectorAll('#lyric-font-row .font-chip').forEach(c => c.classList.toggle('active', c.dataset.font === view.lyricFont));
    fillSwitches('look-switches', LOOK_SWITCHES);
    radio('#play-light-seg .seg-btn', 'pl', view.playLight);
    radio('#names-seg .seg-btn', 'nn', view.noteNames);
    radio('#key-mode-seg .seg-btn', 'km', view.keyMode);
    // Look's two halves (2026-11-15): the sizes and fonts (a lesson's 'view') and the Music Page rows
    // ('lookPage' — the same switch outside a student version, as it was)
    document.querySelectorAll('#look-pane .look-view').forEach(el => showHide(el, allows('view')));
    document.querySelectorAll('#look-pane .look-page').forEach(el => showHide(el, allows('lookPage')));
    // the key's row goes when a lesson fixes the key (there is nothing to change it with) — and in a
    // student version with the notes fixed (can: keyMode)
    showHide($('key-mode-row'), can('keyMode'));
    // On the page is the layout's: with a locked one, what shows is the lesson's or the song's to say
    const own = layoutEditable();
    showHide($('look-onpage-title'), own);
    showHide($('layout-show'), own);
    if (own) renderLayoutShow();
    // Staging: the keyboard's rows go with the keyboard a lesson leaves out
    const stage = stageOffered();
    showHide($('stage-title'), stage);
    showHide($('kb-lights-row'), stage);
    showHide($('kb-colors-row'), stage);
    radio('#kb-lights-seg .seg-btn', 'kl', view.kbLights);
    syncKeyColours();
    // Detail: the lock on top; everything under it is the layout's
    showHide($('detail-lock'), fillSwitches('page-switches', lockOffered() ? PAGE_SWITCHES : []) > 0);
    showHide($('detail-layout'), own);
    syncLookPics();
  }

  function syncViewControls() {
    syncSoundLook();
  }

  /* The Sound/Look popover: which tabs there are, which is up, and that
     tab's controls. `opening` = the popover is about to show (it is not
     on screen yet, and Detail still has to be drawn). */
  function syncSoundLook(opening) {
    const pop = $('soundlook-popover');
    if (!pop) return;
    const sound = soundTabAllowed(), offered = lookTabsOffered(), look = offered.length > 0;
    const tab = (sound || look) ? slTab() : null;
    const sub = tab === 'look' ? lookTab() : null;
    const tabs = $('sl-tabs');
    tabs.querySelectorAll('.seg-btn').forEach(b => {
      const on = b.dataset.sl === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    tabs.classList.toggle('single', !(sound && look));
    const subTabs = tab === 'look' && offered.length > 1;
    const lookTabs = $('look-tabs');
    lookTabs.querySelectorAll('.seg-btn').forEach(b => {
      const on = b.dataset.look === sub;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
      b.hidden = offered.indexOf(b.dataset.look) === -1;
    });
    lookTabs.classList.toggle('single', !subTabs);
    $('sl-head').classList.toggle('empty', !(sound && look) && !subTabs);
    $('sound-pane').hidden = tab !== 'sound';
    $('look-pane').hidden = tab !== 'look';
    LOOK_TABS.forEach(t => { $('look-' + t).hidden = t !== sub; });
    pop.classList.toggle('help-only', !tab);
    if (tab === 'sound') syncSoundControls();
    syncLook();
    if (sub === 'detail' && layoutEditable() && (opening || pop.classList.contains('show'))) renderLookDetail();
  }
  /* a tab was changed with the popover up: the new one from its top, the popover where it now fits */
  function placeSoundLook() {
    const pop = $('soundlook-popover');
    if (!pop.classList.contains('show')) return;
    pop.scrollTop = 0;
    ui.positionPopover($('soundlook-btn'), pop);
  }
  // the parts came or went (a part added, a song with parts opened): the Sound tab may have, too
  SW.bus.on('score:loaded', () => syncSoundLook());

  /* ---------------- View → Key colours ---------------- */
  function syncKeyColours() {
    const row = $('kb-colors-row');
    if (!row) return;
    row.querySelectorAll('.kbc-choice').forEach(b => {
      const on = b.dataset.kc === view.kbColors;
      b.classList.toggle('active', on);
      b.setAttribute('aria-checked', String(on));
      b.querySelector('.kbc-pic').innerHTML = miniKeys(b.dataset.kc, view.kbColor);
    });
    const sw = $('kb-color-swatches');
    if (!sw.querySelector('.kbc-swatch')) {
      KEY_SWATCHES.slice().reverse().forEach(s => {
        const b = document.createElement('button');
        b.className = 'kbc-swatch';
        b.type = 'button';
        b.dataset.c = s.c;
        b.title = s.name;
        b.setAttribute('aria-label', s.name);
        b.setAttribute('role', 'radio');
        b.style.setProperty('--sw', s.c);
        sw.insertBefore(b, sw.firstChild);
      });
    }
    showHide(sw, view.kbColors === 'single');
    const preset = KEY_SWATCHES.some(s => s.c.toLowerCase() === view.kbColor.toLowerCase());
    sw.querySelectorAll('.kbc-swatch').forEach(b => {
      const on = b.dataset.c.toLowerCase() === view.kbColor.toLowerCase();
      b.classList.toggle('active', on);
      b.setAttribute('aria-checked', String(on));
    });
    const custom = sw.querySelector('.kbc-custom');
    custom.classList.toggle('active', !preset);
    custom.style.setProperty('--sw', view.kbColor);
    $('kb-color-custom').value = view.kbColor.toLowerCase();
  }
  function wireKeyColours() {
    const row = $('kb-colors-row');
    if (!row) return;
    row.querySelector('.kbc-choices').addEventListener('click', e => {
      const b = e.target.closest('.kbc-choice');
      if (b && b.dataset.kc !== view.kbColors) setKeyboard({ kbColors: b.dataset.kc });
    });
    $('kb-color-swatches').addEventListener('click', e => {
      const b = e.target.closest('.kbc-swatch');
      if (b) setKeyboard({ kbColors: 'single', kbColor: b.dataset.c });
    });
    // any colour: follows the picker as it moves
    $('kb-color-custom').addEventListener('input', e => setKeyboard({ kbColors: 'single', kbColor: e.target.value.toUpperCase() }));
  }

  /* ---------------- Sound/Look → Sound — what you hear ----------------
     Melody, Steady beat, Count-in and At the end are this visit's (reset
     each time, like Rhythm Poetry's switches); Chords is a View
     preference and is remembered. Chords always sound in Digital
     Accordion's voicings: 1.0's were a choice here until 2026-10-29 (user).
     The Count-in is Setup's since 2026-10-31 (the user) — still a sound
     switch, so a lesson that leaves out the Sound options takes it too.
     PARTS (parts-ui.js) is in this tab since 2026-12-21 (the user; Options'
     until then), between What you hear and How it sounds. */
  const AT_END_NOTES = {
    stop: 'Play stops at the end of the song.',
    round: 'Go round starts again from where Play began, without a count-in.',
    line: 'This line plays the selected line over and over, for practice.'
  };
  function syncSoundControls() {
    const list = $('sound-switches');
    if (!list) return;
    const snd = S.sound;
    const setSound = (k, v) => { snd[k] = v; syncSoundControls(); SW.bus.emit('sound:changed', { sound: snd }); };
    list.innerHTML = '';
    list.appendChild(picRow('Melody', 'The notes of the song', snd.melody, () => setSound('melody', !snd.melody), 'melody'));
    if (can('chordsListen')) {
      list.appendChild(picRow('Chords', 'The song’s chords, in their rhythm — whatever is on the stage',
        !!view.laneChordsPlay, () => { setView({ laneChordsPlay: !view.laneChordsPlay }, { quiet: true }); SW.bus.emit('sound:changed', { sound: snd }); }, 'chords'));
    }
    list.appendChild(picRow('Steady beat', 'A soft tick on every beat', snd.beat, () => setSound('beat', !snd.beat), 'beat'));
    // PARTS (2026-11-03, the user): a part turned off on Notation or Rhythm (parts.js SHOWN) — heard or not; remembered.
    // Only while the song has parts; the music goes on with the change (player.js). The chords are the part strip's Chords switch's alone since 2026-12-16 (on · hear only · off, parts-ui.js)
    if (SW.parts && SW.parts.count() > 1) {
      list.appendChild(picRow('Hear hidden parts', 'Parts you hide still play — turn off to hear only the parts you can see', !!view.hearHidden,
        () => { setView({ hearHidden: !view.hearHidden }, { quiet: true }); syncSoundControls(); SW.bus.emit('sound:changed', { sound: snd, hearHidden: view.hearHidden }); }, 'hearHidden'));
    }
    const setup = $('setup-switches');
    if (setup) {
      setup.innerHTML = '';
      if (allows('sound')) setup.appendChild(ui.switchRow('Start with a count-in', '', snd.countIn, () => setSound('countIn', !snd.countIn)));
    }
    document.querySelectorAll('#at-end-seg .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.end === snd.atEnd));
    if (pics()) pics().mount($('at-end-pic'), 'atEnd', snd.atEnd);
    const note = $('at-end-note');
    if (note) note.textContent = AT_END_NOTES[snd.atEnd] || '';
    syncMixer();
    // Parts sits in this tab too (2026-12-21) and can be here without the Sound options: these rows are theirs
    document.querySelectorAll('#sound-pane .sound-own').forEach(el => showHide(el, allows('sound')));
  }

  /* ---------------- Sound/Look → Sound — how it sounds ----------------
     The Virtual Keyboard's sounds: a sound and a volume for the melody
     and for the chords, and the Room (reverb) over both. View
     preferences, remembered; js/audio.js reads them at every note. */
  function fillSoundSelect(sel) {
    if (!sel || sel.options.length) return;
    SW.audio.soundGroups().forEach(g => {
      const og = document.createElement('optgroup');
      og.label = g.label;
      g.sounds.forEach(snd => {
        const o = document.createElement('option');
        o.value = snd.id;
        o.textContent = snd.name;
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
  }
  function syncMixer() {
    if (!$('melody-sound')) return;
    fillSoundSelect($('melody-sound'));
    fillSoundSelect($('chord-sound'));
    // the cards' marks: one note after another, or notes together (2026-12-20)
    if (pics()) document.querySelectorAll('#sound-mixer .mix-glyph:empty').forEach(g => { g.innerHTML = pics().glyph(g.dataset.glyph); });
    $('melody-sound').value = view.melodySound;
    $('chord-sound').value = view.chordSound;
    [['melody-volume', 'melodyVolume'], ['chord-volume', 'chordVolume'], ['room-range', 'room']].forEach(([id, k]) => {
      $(id).value = view[k];
      $(id).style.setProperty('--fill', view[k] + '%');
    });
    $('melody-volume-value').textContent = view.melodyVolume + '%';
    $('chord-volume-value').textContent = view.chordVolume + '%';
    $('room-value').textContent = view.room + '%';
    // the chords' sound goes with the chords a lesson leaves in
    showHide($('chord-mix'), can('chordsListen'));
  }
  function setMix(patch) {
    setView(patch, { quiet: true });
    SW.audio.applyMix();
  }
  function wireMixer() {
    if (!$('melody-sound')) return;
    const pick = (id, key, preview) => $(id).addEventListener('change', e => {
      setMix({ [key]: e.target.value });
      SW.audio.picked(e.target.value, preview);   // a recorded instrument: heard once its notes are in
      e.target.blur();              // hand the keys back to the song
    });
    pick('melody-sound', 'melodySound', SW.audio.previewMelody);
    pick('chord-sound', 'chordSound', SW.audio.previewChords);
    const slide = (id, key, out, preview) => {
      const el = $(id);
      el.addEventListener('input', () => {
        SW.audio.context();         // a gesture: wake the sound so the level lands now
        setMix({ [key]: parseInt(el.value, 10) });
        $(out).textContent = el.value + '%';
        el.style.setProperty('--fill', el.value + '%');
      });
      el.addEventListener('change', preview);   // let go: hear it
    };
    slide('melody-volume', 'melodyVolume', 'melody-volume-value', SW.audio.previewMelody);
    slide('chord-volume', 'chordVolume', 'chord-volume-value', SW.audio.previewChords);
    slide('room-range', 'room', 'room-value', SW.audio.previewMelody);
  }

  function setBlockPct(pct) {
    setView({ blockSize: 'fixed', blockPct: ui.clamp(Math.round(pct), 50, 160) });
  }
  function setTextPct(pct) {
    setView({ textPct: ui.clamp(Math.round(pct) || 100, 60, 250) });
  }

  function wireViewPopover() {
    ui.registerPopover('soundlook-btn', 'soundlook-popover', () => syncSoundLook(true));
    $('sl-tabs').addEventListener('click', e => {
      const b = e.target.closest('.seg-btn');
      if (!b || b.dataset.sl === slTab()) return;
      setView({ slTab: b.dataset.sl === 'sound' ? 'sound' : 'look' }, { quiet: true });   // (applyView syncs the popover)
      placeSoundLook();
    });
    $('look-tabs').addEventListener('click', e => {
      const b = e.target.closest('.seg-btn');
      if (!b || LOOK_TABS.indexOf(b.dataset.look) === -1 || b.dataset.look === lookTab()) return;
      setView({ lookTab: b.dataset.look }, { quiet: true });
      placeSoundLook();
    });
    document.querySelectorAll('#workspace-switch .side-tab').forEach(t => {
      t.addEventListener('click', () => setPage(t.dataset.page));
    });
    $('block-auto-btn').addEventListener('click', () => setView({ blockSize: 'auto' }));
    $('block-fixed-btn').addEventListener('click', () => setView({ blockSize: 'fixed', blockPct: Math.round(blockScale() * 100) }));
    $('block-smaller-btn').addEventListener('click', () => setBlockPct(blockScale() * 100 - 10));
    $('block-bigger-btn').addEventListener('click', () => setBlockPct(blockScale() * 100 + 10));
    $('block-size-reset-btn').addEventListener('click', () => setView({ blockSize: 'auto', blockPct: 100 }));
    $('block-size-slider').addEventListener('input', e => setBlockPct(parseInt(e.target.value, 10)));
    $('text-smaller-btn').addEventListener('click', () => setTextPct(view.textPct - 10));
    $('text-bigger-btn').addEventListener('click', () => setTextPct(view.textPct + 10));
    $('text-size-reset-btn').addEventListener('click', () => setTextPct(100));
    $('text-size-slider').addEventListener('input', e => setTextPct(parseInt(e.target.value, 10)));
    $('lyric-font-row').addEventListener('click', e => {
      const c = e.target.closest('.font-chip');
      if (!c || c.dataset.font === view.lyricFont) return;
      setView({ lyricFont: c.dataset.font });
    });
    wireKeyColours();
    $('play-light-seg').addEventListener('click', e => { const b = e.target.closest('.seg-btn'); if (b) setView({ playLight: b.dataset.pl }); });
    $('key-mode-seg').addEventListener('click', e => {
      const b = e.target.closest('.seg-btn');
      if (b && b.dataset.km !== view.keyMode) setView({ keyMode: b.dataset.km });   // the range follows (allowedNotes)
    });
    $('names-seg').addEventListener('click', e => {
      const b = e.target.closest('.seg-btn');
      if (!b || b.dataset.nn === view.noteNames) return;
      setView({ noteNames: b.dataset.nn });
      SW.score.setNames(view.noteNames);
    });
    // a keyboard preference: set as one (setKeyboard), so only the keyboard repaints
    $('kb-lights-seg').addEventListener('click', e => { const b = e.target.closest('.seg-btn'); if (b) setKeyboard({ kbLights: b.dataset.kl }); });
    wireMixer();
    $('at-end-seg').addEventListener('click', e => {
      const b = e.target.closest('.seg-btn');
      if (!b) return;
      S.sound.atEnd = b.dataset.end;
      syncSoundControls();
      SW.bus.emit('sound:changed', { sound: S.sound });
    });
    $('help-btn').addEventListener('click', () => ui.openSheet('help-sheet'));
    // (a mouse resting on View showed the Scale slider until 2026-10-31; it is the Look tab's first row)

    let t = null;
    window.addEventListener('resize', () => {
      clearTimeout(t);
      t = setTimeout(() => { if (view.blockSize === 'auto') applyView(); else SW.bus.emit('view:changed', { view }); }, 80);
    });
  }

  /* ==================================================================
     LAYOUT
     ================================================================== */
  const LAYOUT_KEY = 'song_writer_35_layout_v1';
  function blankLayout() {
    return {
      v: 1,
      notes: null,        // null = all twenty-two (eighteen until 2026-10-31); else the note classes allowed
      accidentals: true,
      rests: true,
      harmony: true,
      connected: true,
      chords: null,       // null = all fourteen places on the chord panel (f d s a g r e q w 1 2 3 4 5)
      values: null,       // null = all eight note values
      keys: null,         // null = all thirteen keys
      scaleMorph: true,   // choosing a scale shows each note's version for it (score.js morphToScale, SCALE MEMORY); off, the notes stay and become that scale's version
      chordBend: true,    // the chord in hand bends the keyboard (chords.js bend — Digital Accordion's chordBend): V/V in C puts F♯ where F was
      show: { sectionTitles: true, keycaps: true, barNumbers: true },
      // (the 1-beat pick-up was `show.pickup` until 2026-09-28; it is the song's own now — score.pickup)
      locked: false       // arrived locked in a link or a lesson
    };
  }
  let layout = blankLayout();
  let pieceLayoutInMemory = false; // a shared piece's own settings are on screen (A PIECE'S OWN LAYOUT)

  function normalizeLayout(raw) {
    const out = blankLayout();
    if (!raw || typeof raw !== 'object') return out;
    const listOf = (arr, known) => {
      if (!Array.isArray(arr)) return null;
      const keep = known.filter(x => arr.indexOf(x) !== -1);
      return keep.length && keep.length < known.length ? keep : (keep.length ? null : null);
    };
    out.notes = listOf(raw.notes, M.noteOrder);
    ['accidentals', 'rests', 'harmony', 'connected'].forEach(k => { out[k] = raw[k] !== false; });
    // the chord places; a list saved before 2026-09-27 named the chords themselves (I, V/V …)
    const places = Array.isArray(raw.chords) ? raw.chords.map(x => SW.chords.LEGACY_PLACE[x] || x) : null;
    out.chords = listOf(places, SW.chords.PLACES);
    out.values = listOf(raw.values, SW.values.LIST.map(v => v.id));
    out.keys = listOf(raw.keys, M.KEYS);
    out.scaleMorph = raw.scaleMorph !== false;
    out.chordBend = raw.chordBend !== false;
    if (raw.show && typeof raw.show === 'object') {
      Object.keys(out.show).forEach(k => { if (raw.show[k] !== undefined) out.show[k] = !!raw.show[k]; });
    }
    out.locked = !!raw.locked;
    // a block counts as a quarter until it is written, so the quarter stays
    if (out.values && out.values.indexOf('q') === -1) out.values.push('q');
    return out;
  }
  /* What is stored is always the person's own settings, and never locked.
     A lock belongs to whatever brought it — a lesson, a shared song,
     returned work opened "as they had it" — and is held on screen while
     that is open (usePieceLayout, holdLayout), never written here (M21,
     2026-11-22).

     THE REPAIR (2026-11-30, as Rhythm Poetry's and Ostinato Builder's).
     Until M21 a lesson link, or a song link sent with its layout locked,
     stored the sender's settings as the person's own, locked for good: no
     Layout settings to open, and only Start over to clear it. Nothing
     stores a lock any more, so a stored lock is always someone else's
     settings sitting where the person's own should be — and theirs were
     already written over. They go, and the app is back to everything-on,
     as it was before any of this arrived. (Layout settings was a button in
     Options then; it is Look → Detail since 2026-12-21, and a lock takes
     that tab's settings away as it took the button.) Part two, the songs of their own
     that were saved with those settings, is library.js
     repairStampedPieces(). */
  let repairedLayoutKey = null;   // the settings THE REPAIR took away (layoutIdentity), for repairStampedPieces
  function loadLayout() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(LAYOUT_KEY) || 'null'); } catch (e) {}
    if (raw && typeof raw === 'object' && raw.locked) {
      try { repairedLayoutKey = layoutIdentity(raw); } catch (e) {}
      raw = null;
      try { localStorage.removeItem(LAYOUT_KEY); } catch (e) {}
    }
    try { layout = normalizeLayout(raw); }
    catch (e) { layout = blankLayout(); }
  }
  /* Two layouts are the same settings when this says so — judged from the
     layout handed in alone, never the one on screen; the lock is not a
     setting (a song saved while locked was stamped with locked: false). */
  function layoutIdentity(snap) {
    const L = normalizeLayout(snap);
    delete L.locked;
    return ui.stableStringify(L);
  }
  /* For library.js, once at start-up: what THE REPAIR took away, or null. */
  function takeRepairedLayout() {
    const key = repairedLayoutKey;
    repairedLayoutKey = null;
    return key;
  }
  function saveLayout() {
    /* A shared piece's settings are on screen for that piece only; the
       student's own are what is stored (see A PIECE'S OWN LAYOUT). */
    if (pieceLayoutInMemory) return;
    // never a lock (THE REPAIR would take it for someone else's)
    try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(Object.assign({}, layout, { locked: false }))); } catch (e) {}
  }
  function layoutChanged() {
    saveLayout();
    announceLayout();
  }
  // tell the page — the view, everything drawn from the layout, the chrome
  function announceLayout() {
    applyView({ quiet: true });
    SW.bus.emit('layout:changed', { layout });
    applyPolicyToShell();
  }

  function layoutSnapshot() { return JSON.parse(JSON.stringify(Object.assign({}, layout, { locked: false }))); }
  /* (applyLayoutSnapshot(snap, lock), which stored a link's settings as
     the person's own — locked, when the link said so — went 2026-11-30:
     a link's settings stay with its song, library.js offerSharedSong.) */
  function resetLayout() {
    try { localStorage.removeItem(LAYOUT_KEY); } catch (e) {}
    pieceLayoutInMemory = false;
    layout = blankLayout();
    layoutChanged();
  }
  function layoutEditable() { return !layout.locked && !(SW.lessons && SW.lessons.meta()); }

  /* ------------------------------------------------------------------
     A PIECE'S OWN LAYOUT

     Every piece remembers the Layout Settings it was saved with —
     `record.layout`, a layoutSnapshot() (the layout only: there is no
     separate "show" part here; the section titles, keycaps and chord
     numbers are in the layout already, and the View is the room's, never
     the piece's). library.js opens a piece through usePieceLayout(),
     before it draws it:
       • a shared piece (a teacher's, from a book or a link): on screen for
         that piece only and LOCKED — the student's own settings are left
         stored and come back as soon as anything else is opened;
       • one of your own: becomes the settings in use, and is stored as the
         app's, so a new piece starts from where you are. Unlocked.
     A Save my copy keeps the piece's settings, unlocked (it is theirs).
     Not in a lesson (its layout rules, held on screen). Nothing stored is
     ever locked (THE REPAIR, above), so a piece of your own always brings
     its settings back (until 2026-11-30 a lock left in storage by a lesson
     or a locked link stopped it: storedLayoutLocked).
     ------------------------------------------------------------------ */

  /* snap: the piece's `layout` (or nothing); received: it is a shared
     piece. Called with no snap on the way to anything that has none — New,
     the sandbox, an old song — which is what brings the student's own
     settings back. The page hears about it only if something changed. */
  function usePieceLayout(snap, received) {
    if (SW.lessons && SW.lessons.meta()) return;
    const piece = snap && typeof snap === 'object' ? snap : null;
    const before = ui.stableStringify(layout);
    if (piece && received) {
      layout = normalizeLayout(piece);
      layout.locked = true;
      pieceLayoutInMemory = true;
    } else {
      if (pieceLayoutInMemory) {           // back from a shared piece: the student's own
        pieceLayoutInMemory = false;
        loadLayout();
      }
      if (piece && !received) {
        layout = normalizeLayout(piece);
        layout.locked = false;
        saveLayout();
      }
    }
    if (ui.stableStringify(layout) !== before) announceLayout();
  }

  /* A layout on screen for a moment and never stored (2026-11-15): a
     student's returned work opened "as they had it" (lessons.js
     VIEWING). Locked; releaseLayout brings the stored one back. */
  let heldLayout = false;
  function holdLayout(snap) {
    heldLayout = true;
    pieceLayoutInMemory = true;               // (saveLayout leaves storage alone)
    layout = normalizeLayout(snap || layoutSnapshot());
    layout.locked = true;
    announceLayout();
  }
  function releaseLayout() {
    if (!heldLayout) return;
    heldLayout = false;
    pieceLayoutInMemory = false;
    loadLayout();
    announceLayout();
  }

  /* ---- the questions the rest of the app asks ---- */
  /* The rungs that may be written. The layout's range (Look → Detail: a choice of the
     twenty-two, each key's own) when it is narrowed; otherwise all twenty-two
     — or, with Look → Style → Create Key Change (js/keys.js), every rung whose notes
     sound inside A♭2 … G6 in the key given (the key in effect when none).
     A clef with a range of its own (core.js: the bass clef's A1 … A4) holds
     to it in every key, the Layout's narrowing inside that. */
  function allowedNotes(key) {
    if (SW.keys && M.clef().range) {
      const rungs = SW.keys.rungsFor(key || M.keyNow());
      return layout.notes ? layout.notes.filter(nc => rungs.indexOf(nc) !== -1) : rungs;
    }
    if (layout.notes) return layout.notes;
    if (SW.keys && SW.keys.mode() === 'change') return SW.keys.rungsFor(key || M.keyNow());
    return M.noteOrder;
  }
  function allowedValues() {
    const all = SW.values.LIST.map(v => v.id);
    return layout.values ? all.filter(id => layout.values.indexOf(id) !== -1) : all;
  }
  function allowedKeys() { return layout.keys || M.KEYS; }

  /* The melody is two halves since 2026-11-15 (lessons.js STUDENT
     VERSIONS): PITCH (which note — ♯ ♭, harmony, the
     clef, Create Key Change) and RHYTHM (how long — the values, rests,
     the time signature). A lesson made before reads its melodyLocked as
     both, so each case below answers as it did. Adding and deleting
     a word's notes ('connected') needs both; adding, moving and deleting
     words and lines ('structure') needs both and the words. */
  function can(what) {
    const L = SW.lessons;
    const p = L && L.policy();
    const sv = !!(p && p.kind === 'student-version');
    const pitch = !p || !p.task.pitchLocked;
    const rhythm = !p || !p.task.rhythmLocked;
    const melody = pitch && rhythm;
    const words = !p || !p.task.wordsLocked;
    const shell = k => !L || L.shellAllows(k);
    switch (what) {
      case 'edit': return pitch || rhythm || words || can('chords');
      case 'pitch': return pitch;
      case 'accidentals': return pitch && layout.accidentals;
      case 'rest': return rhythm && layout.rests;
      case 'harmony': return pitch && layout.harmony;
      // a note more or a note fewer is a beat more or fewer, so it needs the rhythm too (the user, 2026-12-26:
      // "Students with Rhythm fixed can change pitches but not add or remove any") — no + and ×, and a
      // hyphen typed into a word makes no note
      case 'connected': return melody && layout.connected;
      case 'values': return rhythm;
      case 'meter': return rhythm;
      // a student version's Chords switch stands on its own; a lesson's chords need the melody (and its Chords)
      case 'chords': return (sv || (melody && shell('strip'))) && !(p && p.task.chordsLocked);
      // the chord progressions, to look at and hear (listen only) — always, in a student version
      case 'chordsListen': return sv || shell('strip');
      // the chord panel: the Edit box's Chords tab (in a lesson: what comes with its Chords)
      case 'chordPanel': return shell('strip');
      case 'words': return words;
      case 'structure': return melody && words;
      case 'sections': return melody && words && shell('sections');
      case 'textEditor': return melody && words && shell('textEditor');   // (it rewrites notes as well as words)
      case 'key': return !p || !p.key.locked;
      case 'scale': return !p || !p.key.locked;                      // the scale goes with the key
      // Look → When the key is changed: in a student version only with the notes theirs (Create Key Change rewrites them)
      case 'keyMode': return (!p || !p.key.locked) && (!sv || pitch);
      case 'tempo': return !p || !p.tempo || p.tempo.mode !== 'locked';
      default: return true;
    }
  }

  /* ---- the lesson's tempo rule (Rhythm Poetry's Any · Between · Locked).
     Outside a lesson, the family's 30–300. ---- */
  function tempoRange() {
    const p = SW.lessons && SW.lessons.policy();
    if (p && p.tempo && p.tempo.mode === 'range') return [p.tempo.min, p.tempo.max];
    return [SW.meters.MIN_BPM, SW.meters.MAX_BPM];
  }
  function clampTempo(b) {
    const r = tempoRange();
    return ui.clamp(SW.meters.clampBpm(b), r[0], r[1]);
  }

  /* ==================================================================
     THE POLICY PASS — put the chrome into whatever state the lesson and
     the layout ask for. A class rather than `hidden`, so it always wins.
     Removed, never greyed: only the key, the meter and the tempo turn
     into plain text when they cannot change (you have to be able to
     read them to play the song).
     ================================================================== */
  function showHide(el, on) { if (el) el.classList.toggle('policy-off', !on); }

  function applyPolicyToShell() {
    const L = SW.lessons;
    const inLesson = !!(L && L.meta());
    const shell = k => !L || L.shellAllows(k);
    document.body.classList.toggle('in-lesson', inLesson);

    // the editing layer (the rail and the Edit box: edit-box.js, on policy:changed)
    showHide($('rhythm-panel'), can('values'));
    showHide($('textEditorBtn'), can('textEditor'));
    showHide($('add-line-row'), can('structure'));
    document.body.classList.toggle('chords-locked', !can('chords'));
    document.body.classList.toggle('sections-locked', !can('sections'));
    // a student version with Rhythm off: the Rhythm page's circles are away, as with the lock (style.css)
    document.body.classList.toggle('rhythm-fixed', inVersion() && !can('values'));

    // (key + time + tempo: plain text when they cannot change — in Setup since 2026-10-31: app.js syncSetup, on policy:changed)

    // the stage: a tab goes when the lesson removes its part; with only
    // Song left, the whole switch goes (as Rhythm Poetry's one-side lesson)
    const kbTab = document.querySelector('.side-tab[data-ws-tab="keyboard"]');
    const chTab = document.querySelector('.side-tab[data-ws-tab="chords"]');
    showHide(kbTab, shell('dock'));
    showHide(chTab, shell('strip'));
    // the page switch is never a lesson's to take away: it only changes how the song is seen (rule 1)

    // Sound/Look never goes: How this works is at its popover's foot (2026-12-21; the tabs and
    // their rows are gated in syncSoundLook, from applyView below)
    showHide($('soundlook-btn'), true);
    // a student version: the Save my work button (lessons.js), and its Music Page put on for this song
    const sw = $('save-work-btn');
    if (sw) sw.hidden = !(L && L.saveOffered && L.saveOffered());
    const pol = L && L.policy();
    if (pol && pol.kind === 'student-version' && !shell('lookPage') && pol.look) pinLook(pol.look);
    else unpinLook();
    showHide($('tg-present'), shell('present'));
    showHide($('song-chip'), !L || L.libraryMode() !== 'none');
    showHide($('copyVisualBtn'), shell('picture'));
    showHide($('picture-colours-row'), shell('picture'));

    showHide($('newSongBtn'), !inLesson);
    showHide($('saveAsBtn'), !inLesson);
    showHide($('shelfBtn'), !inLesson);
    showHide($('importExportBtn'), !inLesson);
    showHide($('lessonSetupBtn'), !inLesson);
    // (Look → Detail's settings and On the page go with a locked layout: syncLook)

    const strip = $('task-strip');
    if (strip) {
      strip.hidden = !inLesson;
      if (inLesson) {
        $('task-strip-title').textContent = L.meta().title || 'Lesson';
        $('task-strip-note').textContent = L.taskBlurb();
      }
    }
    // a lesson whose tempo is ranged or locked holds the song to it
    if (SW.score && inLesson) {
      const r = tempoRange();
      if (S.bpm < r[0] || S.bpm > r[1]) SW.score.setTempo(clampTempo(S.bpm), true);
    }
    applyView({ quiet: true });
    if (SW.score) SW.score.refreshGates();
    SW.bus.emit('policy:changed', {});
  }

  /* ==================================================================
     THE LAYOUT'S CONTROLS — Look → Style's On the page, Look → Detail
     ------------------------------------------------------------------
     A Layout settings sheet of five cards until 2026-12-21 (the user:
     Rhythm Poetry's Look → Detail, "equally as nice" as Size and Style).
     On the page is in Style; the rest is the Detail tab, laid out like
     the other tabs: headings, switch rows with a picture beside each
     (option-pics.js), and one kind of tile for everything that is ticked
     several at a time (the note values, the chord places, the keys) — a
     soft fill and the ink while it is on, so a grid that starts all-on
     stays readable. The explaining lines fold into an ⓘ (ui.note).
     Everything applies straight away, to whoever is using the app; a
     student link carries a copy.
     ================================================================== */
  const RANGE_PRESETS = [
    { id: 'all', name: 'All twenty-two', notes: null },
    { id: 'octave', name: 'Do to do′', notes: ['do', 're', 'mi', 'fa', 'so', 'la', 'ti', 'do-high'] },
    { id: 'five', name: 'Do to so', notes: ['do', 're', 'mi', 'fa', 'so'] },
    { id: 'penta', name: 'Pentatonic', notes: M.noteOrder.filter(n => ['Do', 'Re', 'Mi', 'So', 'La'].indexOf(M.noteToSolfege[n]) !== -1) }
  ];

  /* Look → Style → On the page (Layout settings' first card). The first
     line's pick-up, its fourth switch, is Detail's (renderLayoutPickup). */
  const SHOW_SWITCHES = [
    ['sectionTitles', 'Section titles', 'The A, B … name at the top of each line', 'sectionTitles'],
    ['barNumbers', 'Bar numbers', 'A small number over the first note of each bar', 'barNumbers'],
    ['keycaps', 'Letter keys on the chord panel', 'The F D S A … each chord is played with', 'keycaps']
  ];
  function renderLayoutShow() {
    const list = $('layout-show');
    if (!list) return;
    list.innerHTML = '';
    SHOW_SWITCHES.forEach(([k, name, desc, pic]) => {
      list.appendChild(picRow(name, desc, layout.show[k], () => { layout.show[k] = !layout.show[k]; layoutChanged(); }, pic));
    });
  }
  /* The first line's pick-up (the song's own — lines[0].pickup, saved,
     shared and sent with it; score.js PICK-UPS). Any other line takes
     one from Pick-up in the Edit box. */
  function renderLayoutPickup() {
    const list = $('layout-pickup');
    if (!list || !SW.score || !SW.score.firstPickup) return;
    list.innerHTML = '';
    list.appendChild(picRow('Pick-up (first line)',
      'The song starts with a pick-up into its first bar. Pick-up in the Edit box gives any line one',
      !!SW.score.firstPickup(), () => { SW.score.setFirstPickup(!SW.score.firstPickup()); renderLayoutPickup(); }, 'pickup'));
  }
  const detailUp = () => { const d = $('look-detail'), p = $('soundlook-popover'); return !!(d && p && !d.hidden && !$('look-pane').hidden && p.classList.contains('show')); };
  SW.bus.on('score:loaded', () => { if (detailUp()) renderLayoutPickup(); });
  // the first line's pick-up can change in Edit (or its line move up)
  SW.bus.on('score:changed', e => { if (e && (e.reason === 'line' || e.reason === 'section') && detailUp()) renderLayoutPickup(); });

  /* a note that folds into its ⓘ, written once (a tap swaps it in place: core.js) */
  function tip(id, noteId, html) {
    const el = $(id);
    if (el && !el.firstChild) el.innerHTML = ui.note(noteId, html);
  }

  function renderLayoutNotes() {
    const presets = $('layout-range-presets');
    presets.innerHTML = '';
    const cur = layout.notes || M.noteOrder;      // each key's own range
    RANGE_PRESETS.forEach(p => {
      const on = (p.notes || M.noteOrder).join() === cur.join();
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip' + (on ? ' active' : '');
      chip.textContent = p.name;
      chip.setAttribute('aria-pressed', String(on));
      chip.addEventListener('click', () => { layout.notes = p.notes ? p.notes.slice() : null; layoutChanged(); renderLayoutNotes(); });
      presets.appendChild(chip);
    });

    const box = $('layout-notes');
    box.innerHTML = '';
    // each rung named as the song's scale has it (me in minor); a rung the
    // scale skips (fa in pentatonic) keeps its major name
    const alters = M.stepAlters();
    M.noteOrder.forEach(n => {
      const on = cur.indexOf(n) !== -1;
      const a = alters[M.STEP_OF[M.noteToSolfege[n]]];
      const sol = M.solfegeOf(n, M.accOf(a === undefined ? 0 : Math.max(-1, Math.min(1, a))));
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'range-block' + (on ? ' on' : '');
      b.style.setProperty('--h', M.NOTE_HEIGHTS[n]);
      b.style.setProperty('--c', M.noteColour(n));
      const oct = M.octaveOf(n);
      b.title = sol + (oct < 0 ? ' (low)' : oct > 1 ? ' (two octaves up)' : oct > 0 ? ' (high)' : '');
      b.setAttribute('aria-pressed', String(on));
      b.innerHTML = '<span class="range-bar"></span><span class="range-name"></span>';
      b.querySelector('.range-name').textContent = sol.toLowerCase() + (oct < 0 ? ',' : oct > 1 ? '″' : oct > 0 ? '′' : '');
      b.addEventListener('click', () => {
        let list = (layout.notes || M.noteOrder).slice();
        const at = list.indexOf(n);
        if (at === -1) list.push(n);
        else if (list.length > 1) list.splice(at, 1);
        else { ui.toast('At least one note has to stay'); return; }
        list = M.noteOrder.filter(x => list.indexOf(x) !== -1);
        layout.notes = list.length === M.noteOrder.length ? null : list;
        layoutChanged();
        renderLayoutNotes();
      });
      box.appendChild(b);
    });

    const build = $('layout-build');
    build.innerHTML = '';
    [
      ['accidentals', 'Sharps and flats', 'The ♯ ♭ buttons in the Edit box', 'accidentals'],
      ['rests', 'Rests', 'A second tap on the lit value circle', 'rests'],
      ['harmony', 'Harmony', 'Stacking notes on the same beat', 'harmony'],
      ['connected', 'Connected notes', 'Several notes on one syllable', 'connected']
    ].forEach(([k, name, desc, pic]) => {
      build.appendChild(picRow(name, desc, layout[k], () => { layout[k] = !layout[k]; layoutChanged(); renderLayoutNotes(); }, pic));
    });
  }

  /* Detail's tiles: every one of a kind, ticked while it is on. o.render
     fills a tile; o.locked(id) = that one always stays (o.lockedMsg says why). */
  function tileList(boxId, all, current, onSet, o) {
    const box = $(boxId);
    if (!box) return;
    box.innerHTML = '';
    all.forEach(id => {
      const on = current.indexOf(id) !== -1;
      const stays = !!(o.locked && o.locked(id));
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'detail-tile' + (on ? ' active' : '') + (stays ? ' static' : '');
      tile.setAttribute('aria-pressed', String(on));
      o.render(tile, id);
      tile.addEventListener('click', () => {
        if (stays) { ui.toast(o.lockedMsg || 'That one stays'); return; }
        let list = current.slice();
        const at = list.indexOf(id);
        if (at === -1) list.push(id);
        else if (list.length > 1) list.splice(at, 1);
        else { ui.toast('At least one has to stay'); return; }
        list = all.filter(x => list.indexOf(x) !== -1);
        onSet(list.length === all.length ? null : list);
        layoutChanged();
        renderLookDetail();
      });
      box.appendChild(tile);
    });
  }

  /* the longer explanations: a few words on the switch, the whole of it in a note under it */
  function rowWithNote(listId, row, noteId, html) {
    const list = $(listId);
    if (!list) return;
    list.innerHTML = '';
    list.appendChild(row);
    const p = document.createElement('p');
    p.className = 'popover-note detail-more';
    p.innerHTML = ui.note(noteId, html);
    list.appendChild(p);
  }

  /* Look → Detail, each time it comes on screen (syncSoundLook) and after
     one of its own changes. */
  function renderLookDetail() {
    if (!$('look-detail') || !SW.chords || !SW.values) return;
    tip('detail-note', 'detail', 'What can be written here. These are your working settings &mdash; anything you send to students carries a copy of them. A song that already uses something switched off here still opens exactly as written.');
    tip('detail-range-note', 'detail-range', 'Tap the blocks to choose the range. The up and down arrows, the letter keys and harmony all stay inside it.');
    tip('detail-values-note', 'detail-values', 'Which values the value circles offer. A block counts as a quarter note until it is written, so the quarter always stays.');
    tip('detail-chords-note', 'detail-chords', 'The chord panel, the Chord Progression window and the keys only offer these places (each shows the scale’s chord on it right now).');
    tip('detail-keys-note', 'detail-keys', 'The keys that Setup offers.');
    renderLayoutNotes();
    // the nine values, each as it is engraved
    tileList('layout-values', SW.values.LIST.map(v => v.id), allowedValues(), v => { layout.values = v; }, {
      locked: id => id === 'q',
      lockedMsg: 'Quarter notes stay — a block counts as one beat until it is written',
      render: (tile, id) => {
        const name = SW.values.byId(id).name;
        tile.classList.add('value-tile');
        tile.innerHTML = SW.engrave.value(id, { height: 28 });
        tile.title = name + (id === 'q' ? ' — always there' : '');
        tile.setAttribute('aria-label', name);
      }
    });
    renderLayoutPickup();
    // the fourteen places, each showing the scale's chord on it right now
    tileList('layout-chords', SW.chords.PLACES, layout.chords || SW.chords.PLACES, v => { layout.chords = v; }, {
      render: (tile, place) => {
        const e = SW.chords.entry(place);
        const d = e ? SW.chords.describe(e.spec) : null;
        tile.classList.add('chord-tile');
        tile.innerHTML = '<span class="tile-swatch"></span><span class="tile-name"></span><small class="chip-key"></small>';
        tile.querySelector('.tile-swatch').style.background = d ? d.color : '#8A8A8A';
        tile.querySelector('.tile-name').innerHTML = d ? SW.chords.labelHTML(SW.chords.nameOf(d)) : '—';
        tile.lastChild.textContent = place.toUpperCase();
        tile.title = d ? d.roman + ' — ' + d.letter + ' (key ' + place.toUpperCase() + ')' : '';
        tile.setAttribute('aria-label', d ? d.roman + ', ' + d.letter + ', key ' + place.toUpperCase() : place.toUpperCase());
      }
    });
    rowWithNote('layout-bend', picRow('Chords bend the keyboard',
      'A chord in hand lends the keyboard its notes: after V/V in C, fa plays F♯',
      layout.chordBend !== false, () => { layout.chordBend = layout.chordBend === false; layoutChanged(); renderLookDetail(); }, 'chordBend'),
      'detail-bend', 'As in Digital Accordion: while a chord is in hand, its notes outside the scale take the place of the scale’s note on the same letter &mdash; after V/V in C, the melody keys’ fa plays F♯, and the keyboard’s F♯ keys take F’s colour and a white ring, until the chord changes or is cleared. Off, the keyboard keeps to the scale. The song’s notes are never changed.');
    // the thirteen keys, each in its own colour
    tileList('layout-keys', M.KEYS, allowedKeys(), v => { layout.keys = v; }, {
      render: (tile, k) => {
        tile.classList.add('key-tile');
        tile.innerHTML = '<span class="tile-key"></span>';
        tile.firstChild.textContent = M.displayKey(k);
        tile.style.setProperty('--kc', M.keySignatureColors[k] || M.keySignatureColors[M.spelledKey(k)] || '');
        tile.title = 'Key of ' + M.displayKey(k);
      }
    });
    rowWithNote('layout-scale', picRow('Melody follows the scale',
      'Choosing a scale shows the song in it: C major to C minor turns mi into me',
      layout.scaleMorph !== false, () => { layout.scaleMorph = layout.scaleMorph === false; layoutChanged(); renderLookDetail(); }, 'scaleMorph'),
      'detail-morph', 'Choosing a scale shows the song in it &mdash; C major to C minor turns mi into me, la into le, ti into te; a note the new scale has no place for (fa in pentatonic) moves to its nearest neighbour. A ♯ or ♭ belongs to the scale it was added in: each scale keeps its own, and comes back as it was. Off, the notes stay as they are and become this scale’s version. Either way ↑ ↓ and the letter keys write the scale’s notes. The progressions’ chords follow too: a chord picked from the panel becomes that key’s chord in the new scale.');
  }

  /* Straight to Look → Detail, from somewhere that points at it (Set up for
     students, Make a student version). A caller inside a click has to stop
     that click first, or the document's own listener closes the popover as
     the click arrives there. (openLayoutSheet, until 2026-12-21.) */
  function openLookDetail() {
    if (!layoutEditable()) {
      // rule 3: never swallowed without a word
      ui.toast(pieceLayoutInMemory
        ? 'This song comes with its own settings — Save my copy to change them'
        : 'Your layout settings were set by whoever sent this');
      return;
    }
    ui.closeAllPopovers();
    Object.assign(view, { slTab: 'look', lookTab: 'detail' });
    saveView();
    ui.showPopover($('soundlook-btn'), $('soundlook-popover'), () => syncSoundLook(true));
  }

  /* One line each, for the Set up for students sheet. */
  function layoutSummary() {
    const notes = layout.notes || M.noteOrder;
    const lo = M.noteToSolfege[notes[0]].toLowerCase(), hi = M.noteToSolfege[notes[notes.length - 1]].toLowerCase();
    const off = ['accidentals', 'rests', 'harmony', 'connected'].filter(k => !layout[k]);
    return [
      notes.length === M.noteOrder.length ? 'All twenty-two notes' : `${notes.length} notes, ${lo} to ${hi}`,
      off.length ? 'No ' + off.join(', ').replace('accidentals', 'sharps or flats') : 'Sharps, flats, rests, harmony and connected notes',
      `${SW.chords.offered().length} chords on the panel`,
      `${allowedValues().length} note values`,
      `${allowedKeys().length} key${allowedKeys().length === 1 ? '' : 's'}`
    ];
  }

  /* ---------------- boot ---------------- */
  function init() {
    loadView();
    loadLayout();
    wireViewPopover();
    applyView({ quiet: true });
  }

  SW.settings = {
    init, view, get layout() { return layout; },
    VIEW_DEFAULTS, WORKSPACES,
    setView, setKeyboard, setWorkspace, setPage, page, toggleStrip, applyView, shows, panelOut, blockScale, syncSoundControls, lightColour, pageLook,
    can, allowedNotes, allowedValues, allowedKeys, tempoRange, clampTempo,
    layoutSnapshot, resetLayout, layoutEditable, layoutSummary,
    usePieceLayout, holdLayout, releaseLayout, layoutIdentity, takeRepairedLayout,
    applyPolicyToShell, openLookDetail, openLayoutSheet: openLookDetail   // (the old name, for anything that still asks)
  };
})();
