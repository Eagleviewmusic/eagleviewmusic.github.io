/* ==========================================================================
   Virtual Chordophone — store.js                               VC.store
   --------------------------------------------------------------------------
   What is kept, and in what shape (2026-12-02, Chordophone 1.5 Design §3).

   Two things, kept apart as the rest of the family keeps them:
     • A WORKSPACE — what travels (Library, links, lessons, backups): the key,
       scale, time, tempo, the board, every box's chord / notes / rhythm /
       label, what the five tabs do, the sound and the beat.
     • DEVICE PREFERENCES — this computer only: levels, Room, one chord at a
       time, count-in, click along, names, notes, the rail shown, the last
       tabs used, folded notes.

   A LIBRARY RECORD (localStorage virtual_chordophone_library_v1, an id map;
   the Sandbox lives inside it as id 'sandbox'):
     { id, title, createdAt, updatedAt, isCustom,
       received?, receivedAt?, derivedFrom?, book?,      (EVM header: EVMLibrary.carry)
       ws: {
         v: 1, key: 0–11, scale: Theory scale id, meter: '4/4', bpm: 30–300,
         set: 'basic' | 'full' | 'extended' | 'extreme' | 'mine',
         board: ['b1', …],             My board's boxes, in order (kept when a set is chosen)
         boxes: { <id>: box },         set boards: by place ('f' … '5'); My board: 'b1' …
         mods: [5 ids | null],         what Z X C V B do (null = an empty tab)
         sound, beat: { title, meter, bpm, beats, hits:[{i,b,g,r}] } | null } }
   A BOX: { role?, spec?, voice?, voiceFor?, rhythm?, label?, hot?, mods?, myMods?, invPts? }
     hot       (2.0, My board only) its own computer key, one of A–Z 0–9, chosen in Edit the board
     mods      (2.0) the modifier keys on the pad, in order: the changes (PAD_MODS), 'inv' (the inversion
               switch), then its own (m1 …) — chosen in the chord's ⚙ → Modifiers. (The first pass ticked
               inversions one by one, inv6 …: they become the switch.)
     invPts    (2.0) the switch's points above Root, if not all five (INV_POINTS)
     myMods    (2.0) the pad's own modifiers: [{ id: 'm1', name?, voice, for }] — voice as below, for = the
               chord they were made for (like voiceFor: they rest while the pad plays another chord)
               (ws.mods, Z X C V B, is the live Chordophone's rail: 2.0 keeps it as it is and does not use it)
     role      My board only: the place whose scale chord it follows
     spec      its own chord {root, q, mods} — FIXED: kept when the scale changes
     voice     its own notes (semitones above the tonic); voiceFor = the chord they
               were made for (D8): they play only while the box's chord is that chord
     rhythm    VC.rhythm's shape;  label  up to 12 letters, shown above the name

   1.5 AS IT WAS: the first time this opens with no library, it reads
   virtual_chordophone_v15 (or 1.0's virtual_chordophone_v1) ONCE: the chords
   become the Sandbox, the rest the preferences. Those keys are never written
   or deleted.

   API  K · SANDBOX · APP · cleanWs · cleanPrefs · cleanRecord · keyOf · blankWs
        loadLib · saveLib · active · setActive · prefs · savePrefs
        STARTERS · starter(id) · backupJson(ids) · readBackup(json) · newId()
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC = window.VC || {};
  const C = VC.chords, R = VC.rhythm;
  const EVM = window.EVMLibrary;
  const T = Theory;

  const K = {
    LIB: 'virtual_chordophone_library_v1',
    ACTIVE: 'virtual_chordophone_active_v1',
    PREFS: 'virtual_chordophone_prefs_v1',
    LAYOUT: 'virtual_chordophone_layout_v1',
    LESSONS: 'virtual_chordophone_lessons_v1',
    LESSON_SRC: 'virtual_chordophone_lesson_sources_v1',
    OPEN_LESSON: 'virtual_chordophone_open_lesson_v1',     // sessionStorage
    V15: 'virtual_chordophone_v15',                        // 1.5 before workspaces — read once, never written
    V10: 'virtual_chordophone_v1',                         // 1.0 (the skeleton) — read once, never written
    THEME: 'virtual_chordophone2_finish_v1',                 // 2.0's finish (Chrome · Black); the rest is the Chordophone's own storage
    DEVICE: 'virtual_chordophone_device_v1',                 // this browser's mark on the files it makes (2026-12-07, D5)
    SONG_PADS: 'virtual_chordophone_song_pads_v1'            // { song, layout, at }: that song has pads its chord layout was not given (2026-12-26, bug 2)
  };
  const SANDBOX = 'sandbox';
  const APP = 'virtual-chordophone';
  const MOD_DEFAULT = ['sus2', 'add9', 'sus4', 'b7', 'maj7'];
  const SET_IDS = ['basic', 'full', 'extended', 'extreme', 'mine'];
  const SCALE_IDS = new Set(T.SCALES.map(s => s.id));
  const MAX_BOXES = 16;
  const MAX_MY_MODS = 8;                                    // 2.0: a pad's own modifiers, at most
  const PAD_MODS = ['sus2', 'sus4', '7sus4', 'add9', 'b7', 'maj7'];   // 2.0: the changes a pad's keys can make (app.js PAD_MOD)
  const INV_POINTS = ['inv6', 'inv64', 'inv65', 'inv43', 'inv42'];  // 2.0: the inversion switch, low to high above Root

  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const num = (x, d) => (typeof x === 'number' && isFinite(x) ? x : d);
  const clone = o => JSON.parse(JSON.stringify(o));
  const read = (key, store) => { try { return JSON.parse((store || localStorage).getItem(key) || 'null'); } catch (e) { return null; } };
  const write = (key, val, store) => { try { (store || localStorage).setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; } };

  /* ---------------- a workspace ---------------- */
  function blankWs(from) {
    return {
      v: 1, key: from ? from.key : 0, scale: from ? from.scale : 'major', meter: '4/4', bpm: from ? from.bpm : 100,
      set: 'basic', board: [], boxes: {}, mods: MOD_DEFAULT.slice(), sound: from ? from.sound : 'piano', beat: null
    };
  }
  function cleanBox(b, m, id) {
    if (!b || typeof b !== 'object') return null;
    const o = {};
    const mine = /^b\d+$/.test(id);
    if (mine && C.PLACES.indexOf(b.role) !== -1) o.role = b.role;
    const sp = C.parse(b.spec);
    if (sp) o.spec = sp;
    const v = C.cleanVoice(b.voice);
    if (v) {
      o.voice = v;
      const vf = C.parse(b.voiceFor);
      if (vf) o.voiceFor = { root: vf.root, q: vf.q, mods: vf.mods };
    }
    if (b.rhythm) o.rhythm = R.clean(b.rhythm, m);
    if (typeof b.label === 'string' && b.label.trim()) o.label = b.label.trim().slice(0, 12);
    if (mine && typeof b.hot === 'string' && /^[A-Z0-9]$/.test(b.hot)) o.hot = b.hot;
    if (Array.isArray(b.myMods)) {                       // 2.0: the pad's own modifiers
      const mm = [];
      b.myMods.forEach(x => {
        if (!x || typeof x !== 'object' || typeof x.id !== 'string' || !/^m\d{1,4}$/.test(x.id) || mm.some(y => y.id === x.id)) return;
        const v = C.cleanVoice(x.voice), f = C.parse(x.for);
        if (!v || !f) return;
        const y = { id: x.id, voice: v, for: { root: f.root, q: f.q, mods: f.mods } };
        if (typeof x.name === 'string' && x.name.trim()) y.name = x.name.trim().slice(0, 12);
        mm.push(y);
      });
      if (mm.length) o.myMods = mm.slice(0, MAX_MY_MODS);
    }
    if (Array.isArray(b.mods)) {                         // 2.0: the modifier keys on the pad — the list's order, then its own
      const want = b.mods.concat(b.mods.some(id => INV_POINTS.indexOf(id) !== -1) ? ['inv'] : []);
      const order = PAD_MODS.concat(['inv'], (o.myMods || []).map(x => x.id));
      const ms = order.filter(id => want.indexOf(id) !== -1);
      if (ms.length) o.mods = ms;
    }
    if (Array.isArray(b.invPts)) {                       // 2.0: the inversion switch's points (all five when not said)
      const pts = INV_POINTS.filter(p => b.invPts.indexOf(p) !== -1);
      if (pts.length < INV_POINTS.length) o.invPts = pts;
    }
    if (mine && !o.role && !o.spec) return null;          // a box of My board needs a chord
    return Object.keys(o).length ? o : null;
  }
  function cleanWs(raw) {
    const w = blankWs();
    if (!raw || typeof raw !== 'object') return w;
    w.key = Number.isInteger(raw.key) ? ((raw.key % 12) + 12) % 12 : 0;
    w.scale = SCALE_IDS.has(raw.scale) ? raw.scale : 'major';
    w.meter = R.meterOf(raw.meter).id;
    w.bpm = clamp(Math.round(num(raw.bpm, 100)), 30, 300);
    w.set = SET_IDS.indexOf(raw.set) !== -1 ? raw.set : 'basic';
    w.sound = typeof raw.sound === 'string' && raw.sound ? raw.sound.slice(0, 40) : 'piano';
    w.mods = Array.isArray(raw.mods) && raw.mods.length === 5 ? raw.mods.map(x => (C.MOD_BY_ID[x] ? x : null)) : MOD_DEFAULT.slice();
    const m = R.meterOf(w.meter);
    const board = Array.isArray(raw.board) ? raw.board.filter(id => typeof id === 'string' && /^b\d{1,5}$/.test(id)) : [];
    const ids = C.PLACES.concat(board);
    if (raw.boxes && typeof raw.boxes === 'object') ids.forEach(id => {
      const b = cleanBox(raw.boxes[id], m, id);
      if (b) w.boxes[id] = b;
    });
    w.board = Array.from(new Set(board)).filter(id => w.boxes[id]).slice(0, MAX_BOXES);
    if (w.set === 'mine' && !w.board.length) w.set = 'basic';
    w.beat = VC.beat.cleanBeat(raw.beat);
    if (w.beat && w.beat.meter !== w.meter) w.beat = null;
    return w;
  }

  /* ---------------- device preferences ---------------- */
  const PREF_DEFAULTS = {
    v: 1, chordLevel: 0.8, beatLevel: 0.9, clickLevel: 0.5, room: 0.35,
    mono: true, countIn: true, clickAlong: false, names: 'roman', showNotes: true, rail: true,
    tab: 'rhythm', slTab: 'sound', folded: {}
  };
  function cleanPrefs(raw) {
    const p = clone(PREF_DEFAULTS);
    if (!raw || typeof raw !== 'object') return p;
    ['chordLevel', 'beatLevel', 'clickLevel', 'room'].forEach(k => { p[k] = clamp(num(raw[k], p[k]), 0, 1.5); });
    ['mono', 'countIn', 'clickAlong', 'showNotes', 'rail'].forEach(k => { if (typeof raw[k] === 'boolean') p[k] = raw[k]; });
    p.names = raw.names === 'letter' ? 'letter' : 'roman';
    p.tab = raw.tab === 'notes' || raw.tab === 'mods' ? raw.tab : 'rhythm';
    p.slTab = raw.slTab === 'look' ? 'look' : 'sound';
    if (raw.folded && typeof raw.folded === 'object') Object.keys(raw.folded).slice(0, 60).forEach(k => { if (raw.folded[k] === true) p.folded[k] = true; });
    return p;
  }
  let prefsNow = null;
  function prefs() {
    if (!prefsNow) prefsNow = cleanPrefs(read(K.PREFS));
    return prefsNow;
  }
  let prefsTimer = null;
  function savePrefs() {
    clearTimeout(prefsTimer);
    prefsTimer = setTimeout(() => write(K.PREFS, prefsNow), 150);
  }

  /* ---------------- records and the library ---------------- */
  function cleanRecord(raw, id) {
    const r = raw && typeof raw === 'object' ? raw : {};
    const rec = {
      id: String(id || r.id || ''),
      title: (typeof r.title === 'string' && r.title.trim() ? r.title.trim() : 'Untitled').slice(0, 60),
      createdAt: Number(r.createdAt) || Date.now(),
      updatedAt: Number(r.updatedAt) || Number(r.createdAt) || Date.now(),
      isCustom: r.isCustom !== false,
      ws: cleanWs(r.ws)
    };
    EVM.carry(r, rec);
    return rec;
  }
  /* a record's content as a string (EVMLibrary's key): the same workspace is the same string */
  const keyOf = rec => (rec && rec.ws ? EVM.stableStringify(cleanWs(rec.ws)) : null);
  const newId = () => EVM.newId('ws');

  function loadLib() {
    const raw = read(K.LIB);
    const lib = {};
    if (raw && typeof raw === 'object') Object.keys(raw).forEach(id => {
      if (raw[id] && typeof raw[id] === 'object') lib[id] = cleanRecord(raw[id], id);
    });
    return lib;
  }
  function saveLib(lib) { return write(K.LIB, lib); }
  const active = () => { try { return localStorage.getItem(K.ACTIVE) || SANDBOX; } catch (e) { return SANDBOX; } };
  const setActive = id => { try { localStorage.setItem(K.ACTIVE, id); } catch (e) {} };
  /* what app.js notes about a song's pads (noteUnsaved): songPads() reads it, songPads(x) writes it, songPads(null) clears it */
  function songPads(x) {
    try {
      if (x === undefined) { const v = JSON.parse(localStorage.getItem(K.SONG_PADS) || 'null'); return v && typeof v === 'object' ? v : null; }
      if (x) localStorage.setItem(K.SONG_PADS, JSON.stringify(x)); else localStorage.removeItem(K.SONG_PADS);
    } catch (e) {}
    return x || null;
  }

  /* 1.5 as it was → the Sandbox + the preferences. Once: only while there is no library at all. */
  function migrateOnce() {
    let have = null;
    try { have = localStorage.getItem(K.LIB); } catch (e) { return; }
    if (have) return;
    const old = read(K.V15) || read(K.V10);
    const ws = blankWs();
    if (old && typeof old === 'object') {
      ws.key = Number.isInteger(old.key) ? ((old.key % 12) + 12) % 12 : 0;
      ws.set = ['basic', 'full', 'extended'].indexOf(old.set) !== -1 ? old.set : 'basic';
      ws.meter = R.meterOf(old.meter).id;
      ws.bpm = clamp(Math.round(num(old.bpm, 100)), 30, 300);
      ws.sound = typeof old.sound === 'string' ? old.sound : 'piano';
      ws.beat = old.beat || null;
      // its boxes keep their places; own notes belonged to the chord the box had then (in Major)
      const was = C.scaleId();
      C.setScale('major');
      if (old.boxes && typeof old.boxes === 'object') Object.keys(old.boxes).forEach(p => {
        const b = old.boxes[p];
        if (!b || C.PLACES.indexOf(p) === -1) return;
        const o = Object.assign({}, b);
        if (o.voice && !o.voiceFor) o.voiceFor = C.parse(o.spec) || C.defaultSpec(p);
        ws.boxes[p] = o;
      });
      C.setScale(was);
      if (!read(K.PREFS)) {
        const p = cleanPrefs(old);
        p.tab = old.tab === 'notes' ? 'notes' : 'rhythm';
        write(K.PREFS, p);
        prefsNow = null;
      }
    }
    const now = Date.now();
    const lib = {};
    lib[SANDBOX] = { id: SANDBOX, title: 'Sandbox', createdAt: now, updatedAt: now, isCustom: true, ws: cleanWs(ws) };
    saveLib(lib);
  }

  /* ---------------- starters (D15) ----------------
     Kept as they came: never renamed, saved into or deleted — Save my copy makes your own. Opening one
     changes the workspace only, never this computer's preferences. */
  const Q = 'XOOOXOOOXOOOXOOO';
  const box = (rhythm, extra) => Object.assign({ rhythm }, extra || {});
  function mine(roles, rhythm) {
    const board = [], boxes = {};
    roles.forEach((r, i) => { const id = 'b' + (i + 1); board.push(id); boxes[id] = box(rhythm, { role: r }); });
    return { board, boxes };
  }
  function allPlaces(rhythm) {
    const boxes = {};
    C.PLACES.forEach(p => { boxes[p] = { rhythm: clone(rhythm) }; });
    return boxes;
  }
  /* Ostinato Builder's starter "Rock beat", one pass as the beat sheet brings it in (2026-12-02) */
  function rockBeat() {
    const hits = [];
    for (let s = 0; s < 16; s++) {
      const b = s / 4;
      if (s % 8 === 0) hits.push({ i: 'bass', b, g: 1, r: 2 });
      if (s % 8 === 4) hits.push({ i: 'snare', b, g: 1, r: 2 });
      if (s % 2 === 0) hits.push({ i: 'hihat', b, g: 1, r: 0.5 });
      hits.push({ i: 'shaker', b, g: 1, r: 0.25 });
    }
    return { title: 'Rock beat', meter: '4/4', bpm: 92, beats: 4, hits, instruments: ['Bass', 'Snare', 'Hi-Hat', 'Shaker'] };
  }
  const STARTER_LIST = [
    { id: 'starter-class-strum', title: 'D Major — class strum', line: 'I IV V vi IV/IV: the skeleton board, as in class',
      ws: () => Object.assign(blankWs(), { key: 2, set: 'mine' }, mine(['f', 's', 'd', 'a', 'w'], { kind: 'block', cells: Q, preset: 0 })) },
    { id: 'starter-campfire', title: 'G Major — campfire strum', line: 'G C D Em, down, down-up, up-down-up',
      ws: () => Object.assign(blankWs(), { key: 7, set: 'basic', bpm: 96, sound: 'pluck', boxes: allPlaces({ kind: 'block', cells: 'XOOOXOXOOOXOXOXO' }) }) },
    { id: 'starter-a-minor', title: 'A Minor — i iv V', line: 'Basic in Minor, an arpeggio up in eighths',
      ws: () => Object.assign(blankWs(), { key: 9, scale: 'minor', set: 'basic', bpm: 84, boxes: allPlaces({ kind: 'arp', arp: 'up', by: 'e' }) }) },
    { id: 'starter-e-blues', title: 'E Blues — twelve-bar', line: 'I7 IV7 V7 in 12/8, for a shuffle feel',
      ws: () => Object.assign(blankWs(), { key: 4, scale: 'blues', meter: '12/8', bpm: 80, set: 'mine' }, mine(['f', 'd', 's'], { kind: 'block', cells: 'XOOOXO'.repeat(4) })) },
    { id: 'starter-d-dorian', title: 'D Dorian — modal jam', line: 'i ♭III IV v with an Alberti arpeggio',
      ws: () => Object.assign(blankWs(), { key: 2, scale: 'dorian', set: 'basic', bpm: 100, sound: 'epiano', boxes: allPlaces({ kind: 'arp', arp: 'alberti', by: 'e' }) }) },
    { id: 'starter-g-mixolydian', title: 'G Mixolydian — rock', line: 'I ♭VII IV in eighths, with Ostinato Builder’s Rock beat',
      ws: () => Object.assign(blankWs(), { key: 7, scale: 'mixolydian', bpm: 112, sound: 'organ', set: 'mine', beat: rockBeat() }, mine(['f', 'd', 's'], { kind: 'block', cells: 'XOXOXOXOXOXOXOXO' })) },
    { id: 'starter-e-phrygian-dominant', title: 'E Phrygian Dominant — flamenco', line: 'I ♭II iv ♭vii on a pluck, down and up',
      ws: () => Object.assign(blankWs(), { key: 4, scale: 'phrygian-dominant', meter: '3/4', bpm: 120, sound: 'pluck', set: 'basic', boxes: allPlaces({ kind: 'arp', arp: 'downup', by: 'e' }) }) },
    { id: 'starter-c-whole-tone', title: 'C Whole Tone — floating', line: 'augmented chords that ring on bells',
      ws: () => Object.assign(blankWs(), { key: 0, scale: 'whole-tone', set: 'full', bpm: 72, sound: 'bell', boxes: allPlaces({ kind: 'held' }) }) }
  ];
  const STARTERS = STARTER_LIST.map(s => ({ id: s.id, title: s.title, line: s.line }));
  function starter(id) {
    const s = STARTER_LIST.find(x => x.id === id);
    if (!s) return null;
    return { id: s.id, title: s.title, isCustom: false, createdAt: 0, updatedAt: 0, ws: cleanWs(s.ws()) };
  }

  /* ---------------- backups ---------------- */
  /* THIS BROWSER'S MARK (2026-12-07, the review's D5 / #7 — the user: "new ids unless mine"): every file the app
     makes says which browser made it (madeOn), so Open a file… can tell your own backup coming home (filed under its
     own ids) from someone else's file (filed as new copies, so it can never replace what is here) */
  function deviceId() {
    let id = null;
    try { id = localStorage.getItem(K.DEVICE); } catch (e) {}
    if (!id || !/^dev_[a-z0-9_]{4,40}$/.test(id)) {
      id = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
      try { localStorage.setItem(K.DEVICE, id); } catch (e) {}
    }
    return id;
  }
  const madeHere = json => !!json && typeof json === 'object' && json.madeOn === deviceId();
  function backupJson(recs) {
    return {
      app: 'Eagle View Music Virtual Chordophone', version: 1, exportedAt: new Date().toISOString(), madeOn: deviceId(),
      count: recs.length, items: recs.map(r => { const o = clone(r); delete o.received; delete o.receivedAt; delete o.book; return o; })
    };
  }
  /* every shape of file EVMLibrary accepts; records not from this app are skipped */
  function readBackup(json) {
    return EVM.readItems(json, { app: APP, looksLike: v => !!(v && typeof v === 'object' && v.ws) })
      .filter(r => r && r.ws).map(r => cleanRecord(r, r.id));
  }

  migrateOnce();

  VC.store = {
    K, SANDBOX, APP, MAX_BOXES, MAX_MY_MODS, PAD_MODS, INV_POINTS, MOD_DEFAULT,
    blankWs, cleanWs, cleanPrefs, cleanRecord, keyOf, newId,
    loadLib, saveLib, active, setActive, songPads, prefs, savePrefs,
    STARTERS, starter, backupJson, readBackup, clone, read, write, deviceId, madeHere
  };
})();
