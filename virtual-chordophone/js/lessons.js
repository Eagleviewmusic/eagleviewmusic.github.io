/* ==========================================================================
   Virtual Chordophone — lessons.js                             VC.lessons
   --------------------------------------------------------------------------
   Teaching (2026-12-02, Chordophone 1.5 Design §9–§10), on the family's
   two objects (Rhythm Poetry, Ostinato Builder, Song Writer):

   THE ROOM — Layout settings (Options → Layout settings…): what this
   computer offers at all. Always there, everything-on by default (an
   untouched app is the app as it was), stored per device
   (virtual_chordophone_layout_v1), and a lesson link carries a copy.
     { v, keys: null|[0–11], scales: null|[ids], sets: null|[ids],
       edit: { board, chord, notes }, mods: { rail, choose },
       rhythms: { ring, block, arp, build }, beat }
   1.0's skeleton ("only I IV V vi IV/IV, only D or A") is a room plus a workspace.

   THE POLICY — Set up for students (Library): the student's task, null
   outside a lesson. Two locks, four task cards (D13):
       chords free  · rhythms free    Explore
       chords set   · rhythms free    Choose the rhythms
       chords free  · rhythms set     Choose the chords
       chords set   · rhythms set     Play along
     { v, task: { chordsLocked, rhythmsLocked, note }, key: { locked },
       scale: { locked }, tempo: { min, max, locked }, beat: 'as-set'|'choose'|'none',
       shell: { sound, look, mods, present, library: 'lesson'|'none' } }

   THE RULES (the family's, unchanged):
     • what a task forbids is REMOVED, not greyed out; a fixed key, scale or
       tempo is plain text in Setup
     • a lesson's room is HELD in memory, never stored (the 2026-11-30 lesson)
     • the lesson stays open through a reload: sessionStorage + #in-lesson;
       the plain address ends it
     • playing is never locked: Strike, Hold, Play and the beat dots
   A LESSON LINK: #lesson=~{ lesson: 1, v, id, title, policy, layout,
   workspaces: [{ title, ws }] } — each workspace filed once as
   lesson_<slug>_<i> (a returning student keeps their work), its untouched copy
   kept for Start again (virtual_chordophone_lesson_sources_v1).

   THE CLASSROOM (§10): window.VirtualChordophoneWork (send the workspace on
   screen as a #work=~ link; Clear All) and, at ?embed=preview, window.
   ChordophonePreview (the Inbox and My Work open the work, PLAYABLE, nothing stored).
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC = window.VC || {};
  const S = VC.store, L = VC.links, EVM = window.EVMLibrary, T = Theory;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const toast = m => VC.app.toast(m);
  const clone = S.clone;

  /* ---------------- the room ---------------- */
  const ROOM_DEFAULT = {
    v: 1, keys: null, scales: null, sets: null,
    edit: { board: true, chord: true, notes: true }, mods: { rail: true, choose: true },
    rhythms: { ring: true, block: true, arp: true, build: true }, beat: true
  };
  const SET_IDS = ['basic', 'full', 'extended', 'extreme', 'mine'];
  function cleanRoom(raw) {
    const r = clone(ROOM_DEFAULT);
    if (!raw || typeof raw !== 'object') return r;
    if (Array.isArray(raw.keys)) { const k = Array.from(new Set(raw.keys.filter(x => Number.isInteger(x) && x >= 0 && x < 12))); r.keys = k.length && k.length < 12 ? k.sort((a, b) => a - b) : null; }
    if (Array.isArray(raw.scales)) { const all = T.SCALES.map(s => s.id); const sc = all.filter(id => raw.scales.indexOf(id) !== -1); r.scales = sc.length && sc.length < all.length ? sc : null; }
    if (Array.isArray(raw.sets)) { const st = SET_IDS.filter(id => raw.sets.indexOf(id) !== -1); r.sets = st.length && st.length < SET_IDS.length ? st : null; }
    ['edit', 'mods', 'rhythms'].forEach(g => { if (raw[g] && typeof raw[g] === 'object') Object.keys(r[g]).forEach(k => { if (typeof raw[g][k] === 'boolean') r[g][k] = raw[g][k]; }); });
    if (typeof raw.beat === 'boolean') r.beat = raw.beat;
    return r;
  }
  let held = null;                                     // a lesson's or a preview's room: in memory only
  const roomStored = () => cleanRoom(S.read(S.K.LAYOUT));
  const room = () => held || roomStored();
  const roomIsDefault = r => EVM.stableStringify(cleanRoom(r)) === EVM.stableStringify(ROOM_DEFAULT);

  /* ---------------- the policy ---------------- */
  const POLICY_DEFAULT = {
    v: 1, task: { chordsLocked: false, rhythmsLocked: false, note: '' },
    key: { locked: true }, scale: { locked: true }, tempo: { min: 30, max: 300, locked: false },
    beat: 'as-set', shell: { sound: true, look: true, mods: true, present: true, library: 'lesson' }
  };
  function cleanPolicy(raw) {
    const p = clone(POLICY_DEFAULT);
    if (!raw || typeof raw !== 'object') return p;
    if (raw.task) { p.task.chordsLocked = !!raw.task.chordsLocked; p.task.rhythmsLocked = !!raw.task.rhythmsLocked; p.task.note = String(raw.task.note || '').slice(0, 160); }
    if (raw.key) p.key.locked = raw.key.locked !== false;
    if (raw.scale) p.scale.locked = raw.scale.locked !== false;
    if (raw.tempo) {
      p.tempo.locked = !!raw.tempo.locked;
      p.tempo.min = Math.max(30, Math.min(300, Math.round(+raw.tempo.min) || 30));
      p.tempo.max = Math.max(p.tempo.min, Math.min(300, Math.round(+raw.tempo.max) || 300));
    }
    if (['as-set', 'choose', 'none'].indexOf(raw.beat) !== -1) p.beat = raw.beat;
    if (raw.shell) {
      ['sound', 'look', 'mods', 'present'].forEach(k => { if (typeof raw.shell[k] === 'boolean') p.shell[k] = raw.shell[k]; });
      p.shell.library = raw.shell.library === 'none' ? 'none' : 'lesson';
    }
    return p;
  }
  const TASKS = [
    { id: 'explore', name: 'Explore', chords: false, rhythms: false, line: 'Everything the room offers: chords, rhythms, the modifiers' },
    { id: 'rhythms', name: 'Choose the rhythms', chords: true, rhythms: false, line: 'The chords stay as set; they give each chord its rhythm' },
    { id: 'chords', name: 'Choose the chords', chords: false, rhythms: true, line: 'The rhythms stay; they build the board — find the chords of a song' },
    { id: 'play', name: 'Play along', chords: true, rhythms: true, line: 'Everything stays as set: they perform it, with the beat' }
  ];
  const taskOf = p => TASKS.find(t => t.chords === !!p.task.chordsLocked && t.rhythms === !!p.task.rhythmsLocked) || TASKS[0];

  /* ---------------- the lesson open in this tab ---------------- */
  let lesson = null;            // { id, title, policy, layout, ids, current }
  let preview = null;           // Preview as a student: { policy, back }
  const active = () => !!lesson;
  const policy = () => (lesson ? lesson.policy : preview ? preview.policy : null);
  const ids = () => (lesson ? lesson.ids.slice() : []);

  /* what may be done now — the room, then the task */
  function can(what) {
    const r = room(), p = policy();
    const cl = !!(p && p.task.chordsLocked), rl = !!(p && p.task.rhythmsLocked);
    switch (what) {
      case 'key': return !(p && p.key.locked);
      case 'scale': return !(p && p.scale.locked);
      case 'sets': return !cl;
      case 'editBoard': return r.edit.board && !cl;
      case 'editChord': return r.edit.chord && !cl;
      case 'ownNotes': return r.edit.notes && !cl;
      case 'rail': return r.mods.rail && !(p && p.shell.mods === false);
      case 'chooseMods': return r.mods.choose && !cl;
      case 'rhythm': return !rl;
      case 'meter': return !rl;
      case 'beat': return r.beat && (!p || p.beat === 'choose');
      case 'tempo': return !(p && p.tempo.locked);
      case 'sound': return !(p && p.shell.sound === false);
      case 'look': return !(p && p.shell.look === false);
      case 'present': return !(p && p.shell.present === false);
      case 'library': return !(p && p.shell.library === 'none');
      case 'layoutSettings': return !p && !held && !L.EMBED;
      case 'setupStudents': return !p && !held && !L.EMBED && !L.EMBEDDED_ELSEWHERE;
    }
    return true;
  }
  const keyAllowed = k => { const r = room(); return !r.keys || r.keys.indexOf(k) !== -1; };
  const scaleAllowed = id => { const r = room(); return !r.scales || r.scales.indexOf(id) !== -1; };
  const setAllowed = id => { const r = room(); return !r.sets || r.sets.indexOf(id) !== -1; };
  const rhythmAllowed = kind => !!room().rhythms[kind];
  function tempoRange() {
    const p = policy();
    return p && !p.tempo.locked ? [p.tempo.min, p.tempo.max] : [30, 300];
  }

  /* the screen follows: removed, not greyed out (body classes; the app redraws its own parts) */
  function applyShell() {
    const b = document.body.classList;
    b.toggle('in-lesson', !!lesson);
    b.toggle('previewing', !!preview);
    b.toggle('no-rail', !can('rail'));
    b.toggle('no-edit-board', !can('editBoard'));
    b.toggle('no-sets', !can('sets'));
    b.toggle('no-present', !can('present'));
    b.toggle('no-library', !can('library'));
    renderStrip();
    if (VC.app && VC.app.renderAll) VC.app.renderAll();
    if (VC.app && VC.app.syncSong) VC.app.syncSong();      // the SONG key follows (#50: after Preview as a student it was hidden, or dead)
  }
  function renderStrip() {
    const el = $('lesson-strip');
    if (!el) return;
    const p = policy();
    if (!p) { el.hidden = true; el.innerHTML = ''; return; }
    const t = taskOf(p);
    el.hidden = false;
    el.innerHTML = (preview ? '<span class="ls-tag">Previewing as a student</span>' : '<span class="ls-tag">Lesson</span>') +
      '<b class="ls-title">' + esc(preview ? preview.title : lesson.title) + '</b><span class="ls-task">' + esc(t.name) + '</span>' +
      (p.task.note ? '<span class="ls-note">' + esc(p.task.note) + '</span>' : '<span class="ls-note">' + esc(t.line) + '</span>') +
      (preview ? '<button class="btn small" id="ls-leave" type="button">Leave preview</button>'
        : (window.top === window ? '<button class="btn small ghost" id="ls-leave" type="button" title="Back to your own Chordophone">Leave the lesson</button>' : ''));
    const lv = $('ls-leave');
    if (lv) lv.addEventListener('click', () => (preview ? leavePreview() : leaveLesson()));
  }

  /* ---------------- opening a lesson ---------------- */
  function slug(s) { return String(s || 'lesson').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'lesson'; }
  function openLesson(data) {
    const list = Array.isArray(data.workspaces) ? data.workspaces.filter(w => w && w.ws).slice(0, 24) : [];
    if (!list.length) { toast('That lesson has no chord layouts in it'); return false; }
    const title = String(data.title || 'Lesson').slice(0, 80);
    const base = 'lesson_' + slug(data.id || title);
    const lib = S.loadLib();
    const src = S.read(S.K.LESSON_SRC) || {};
    const now = Date.now();
    const lids = list.map((w, i) => {
      const id = base + '_' + i;
      const ws = S.cleanWs(w.ws);
      const t = String(w.title || 'Chord layout ' + (i + 1)).slice(0, 60);
      if (!lib[id]) lib[id] = { id, title: t, isCustom: true, createdAt: now, updatedAt: now, ws };   // a returning student keeps their work
      src[id] = { title: t, ws };
      return id;
    });
    S.saveLib(lib);
    S.write(S.K.LESSON_SRC, src);
    const st = { id: data.id || base, title, policy: cleanPolicy(data.policy), layout: cleanRoom(data.layout), ids: lids, current: lids[0] };
    activate(st);
    try { history.replaceState(null, '', location.pathname + location.search + '#in-lesson'); } catch (e) {}
    toast('Lesson: ' + title);
    return true;
  }
  function activate(st) {
    lesson = st;
    held = st.layout;
    remember();
    applyShell();
    VC.library.open(st.current && st.ids.indexOf(st.current) !== -1 ? st.current : st.ids[0], { noSave: true });
  }
  function remember() { try { sessionStorage.setItem(S.K.OPEN_LESSON, JSON.stringify(lesson)); } catch (e) {} }
  function resume() {
    let st = null;
    try { st = JSON.parse(sessionStorage.getItem(S.K.OPEN_LESSON) || 'null'); } catch (e) { st = null; }
    if (!st || !Array.isArray(st.ids) || !st.ids.length) return false;
    st.policy = cleanPolicy(st.policy);
    st.layout = cleanRoom(st.layout);
    activate(st);
    return true;
  }
  function noteOpen(id) { if (lesson && lesson.ids.indexOf(id) !== -1) { lesson.current = id; remember(); } }
  function leaveLesson() {
    VC.library.save();
    try { sessionStorage.removeItem(S.K.OPEN_LESSON); } catch (e) {}
    location.href = location.pathname + location.search;
  }
  function startAgain(id) {
    const src = (S.read(S.K.LESSON_SRC) || {})[id];
    if (!src) return false;
    const lib = S.loadLib();
    lib[id] = { id, title: src.title, isCustom: true, createdAt: (lib[id] && lib[id].createdAt) || Date.now(), updatedAt: Date.now(), ws: S.cleanWs(src.ws) };
    S.saveLib(lib);
    if (VC.library.current().id === id) VC.library.open(id, { noSave: true });
    toast('“' + src.title + '” is back as it came');
    return true;
  }
  function startOverAll() {
    if (!lesson) return null;
    const n = lesson.ids.filter(id => startAgainQuiet(id)).length;
    VC.library.open(VC.library.current().id, { noSave: true });
    return { ok: n > 0, count: n };
  }
  function startAgainQuiet(id) {
    const src = (S.read(S.K.LESSON_SRC) || {})[id];
    if (!src) return false;
    const lib = S.loadLib();
    lib[id] = { id, title: src.title, isCustom: true, createdAt: (lib[id] && lib[id].createdAt) || Date.now(), updatedAt: Date.now(), ws: S.cleanWs(src.ws) };
    return S.saveLib(lib);
  }

  /* ---------------- Preview as a student (the teacher's side; nothing is stored) ---------------- */
  function startPreview(payload) {
    preview = { policy: cleanPolicy(payload.policy), title: payload.title || 'Lesson', back: VC.library.current().id };
    held = cleanRoom(payload.layout);
    VC.library.save();
    VC.app.closeSheet('setup-sheet');
    applyShell();
    const w = payload.workspaces[0];
    VC.library.openVisiting({ title: w.title, ws: w.ws });
  }
  function leavePreview() {
    const back = preview && preview.back;
    preview = null;
    held = null;
    applyShell();
    VC.library.open(back || S.SANDBOX, { noSave: true });
    openSetup();
  }

  /* ---------------- Layout settings (the room) ---------------- */
  const SCALE_FAMILIES = () => {
    const fam = {};
    T.SCALES.forEach(s => { (fam[s.family] = fam[s.family] || []).push(s); });
    return fam;
  };
  function openLayout() {
    if (!can('layoutSettings')) return;
    renderLayout();
    VC.app.openSheet('layout-sheet');
  }
  function renderLayout() {
    const r = roomStored();
    const note = VC.app.note;
    const keyOrder = [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5];
    const sw = (g, k, label, sub) => '<label class="opt switch-row"><span>' + label + (sub ? '<small>' + sub + '</small>' : '') + '</span><input type="checkbox" class="switch" data-g="' + g + '" data-k="' + k + '"' + (r[g][k] ? ' checked' : '') + '></label>';
    let h = note('room-what', 'What this computer offers, for whoever plays it. A lesson link carries a copy. Everything is on to start; switch off what a class does not need yet. Nothing here changes a chord layout.');
    h += '<section class="sheet-section"><h3>Keys</h3><div class="chips room-keys">' + keyOrder.map(k => '<button type="button" class="chip key-chip' + (!r.keys || r.keys.indexOf(k) !== -1 ? ' on' : '') + '" data-key="' + k + '" style="--kc:' + (T.KEY_COLORS[T.tonicName(k, 'major').charAt(0)] || '#888') + '">' + esc(T.tonicName(k, 'major').replace(/b/g, '♭').replace(/#/g, '♯')) + '</button>').join('') + '</div></section>';
    const fam = SCALE_FAMILIES();
    h += '<section class="sheet-section"><h3>Scales</h3>' + Object.keys(fam).map(f => '<div class="room-fam"><span class="chips-label">' + esc(f) + '</span><div class="chips">' +
      fam[f].map(s => '<button type="button" class="chip scale-chip' + (!r.scales || r.scales.indexOf(s.id) !== -1 ? ' on' : '') + '" data-scale="' + s.id + '">' + esc(s.name) + '</button>').join('') + '</div></div>').join('') + '</section>';
    h += '<section class="sheet-section"><h3>Chords on the boxes</h3><div class="chips">' + [['basic', 'Basic'], ['full', 'Full'], ['extended', 'Extended'], ['extreme', 'Extreme'], ['mine', 'My board']].map(([id, n]) =>
      '<button type="button" class="chip set-chip' + (!r.sets || r.sets.indexOf(id) !== -1 ? ' on' : '') + '" data-set="' + id + '">' + n + '</button>').join('') + '</div></section>';
    h += '<section class="sheet-section"><h3>Changing the chords</h3>' + sw('edit', 'board', 'Edit the board', 'Add, take away, move and label boxes') +
      sw('edit', 'chord', 'Change a box’s chord', 'Chord & notes: the chord, Change it, inversions') + sw('edit', 'notes', 'A box’s own notes', 'Picking notes on the keyboard') + '</section>';
    h += '<section class="sheet-section"><h3>Modifiers</h3>' + sw('mods', 'rail', 'The modifier keys on the pads', 'Tap one on, tap it off — Z X C V B too') + sw('mods', 'choose', 'Choose a chord’s modifiers', 'Its ⚙ → Modifiers, and Make your own') + '</section>';
    h += '<section class="sheet-section"><h3>Rhythms</h3>' + sw('rhythms', 'ring', 'Ring') + sw('rhythms', 'block', 'Block chords') + sw('rhythms', 'arp', 'Arpeggios') + sw('rhythms', 'build', 'Build your own') + '</section>';
    h += '<section class="sheet-section"><h3>The beat</h3><label class="opt switch-row"><span>Add a beat from Ostinato Builder</span><input type="checkbox" class="switch" data-beat' + (r.beat ? ' checked' : '') + '></label></section>';
    h += '<div class="sheet-actions left"><button class="btn ghost" id="room-reset" type="button"' + (roomIsDefault(r) ? ' disabled' : '') + '>Everything on</button></div>';
    $('layout-body').innerHTML = h;
  }
  function layoutClick(e) {
    const r = roomStored();
    const t = e.target;
    const chip = t.closest('.chip');
    if (chip && chip.dataset.key !== undefined) {
      const k = +chip.dataset.key, all = r.keys || [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      const next = all.indexOf(k) !== -1 ? all.filter(x => x !== k) : all.concat([k]);
      if (!next.length) { toast('Leave at least one key'); return; }
      r.keys = next;
    } else if (chip && chip.dataset.scale) {
      const id = chip.dataset.scale, all = r.scales || T.SCALES.map(s => s.id);
      const next = all.indexOf(id) !== -1 ? all.filter(x => x !== id) : all.concat([id]);
      if (!next.length) { toast('Leave at least one scale'); return; }
      r.scales = next;
    } else if (chip && chip.dataset.set) {
      const id = chip.dataset.set, all = r.sets || SET_IDS.slice();
      const next = all.indexOf(id) !== -1 ? all.filter(x => x !== id) : all.concat([id]);
      if (!next.length) { toast('Leave at least one choice'); return; }
      r.sets = next;
    } else if (t.id === 'room-reset') {
      S.write(S.K.LAYOUT, clone(ROOM_DEFAULT));
      renderLayout(); applyShell(); toast('Everything is on again');
      return;
    } else return;
    S.write(S.K.LAYOUT, cleanRoom(r));
    renderLayout();
    applyShell();
  }
  function layoutChange(e) {
    const t = e.target;
    if (!t.classList.contains('switch')) return;
    const r = roomStored();
    if (t.dataset.beat !== undefined) r.beat = t.checked;
    else if (t.dataset.g) r[t.dataset.g][t.dataset.k] = t.checked;
    S.write(S.K.LAYOUT, cleanRoom(r));
    renderLayout();
    applyShell();
  }

  /* ---------------- Set up for students ---------------- */
  let draft = null;
  function freshDraft() {
    const cur = VC.library.current();
    return {
      title: '', policy: clone(POLICY_DEFAULT),
      picks: [cur.mode === 'sandbox' || cur.mode === 'visiting' || cur.mode === 'starter' ? 'screen' : cur.id]
    };
  }
  function openSetup() {
    if (!can('setupStudents')) return;
    VC.library.save();
    if (!draft) draft = freshDraft();
    renderSetup();
    VC.app.openSheet('setup-sheet');
  }
  function pickable() {
    const lib = S.loadLib();
    const out = [{ id: 'screen', title: 'What is on screen now', line: VC.app.meta(onScreen()) }];
    Object.values(lib).filter(r => r.id !== S.SANDBOX && !/^lesson_/.test(r.id)).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .forEach(r => out.push({ id: r.id, title: r.title, line: VC.app.meta(r.ws) }));
    S.STARTERS.forEach(s => out.push({ id: s.id, title: s.title, line: 'Starter · ' + s.line }));
    return out;
  }
  function renderSetup() {
    const p = draft.policy, note = VC.app.note;
    const seg = (name, val, opts) => '<div class="seg small" data-seg="' + name + '">' + opts.map(([v, l]) => '<button type="button" data-v="' + v + '"' + (String(val) === String(v) ? ' class="on"' : '') + '>' + l + '</button>').join('') + '</div>';
    const sw = (k, label) => '<label class="opt switch-row"><span>' + label + '</span><input type="checkbox" class="switch" data-shell="' + k + '"' + (k === 'library' ? (p.shell.library !== 'none' ? ' checked' : '') : (p.shell[k] ? ' checked' : '')) + '></label>';
    const tempoMode = p.tempo.locked ? 'locked' : (p.tempo.min > 30 || p.tempo.max < 300) ? 'between' : 'any';
    const t = taskOf(p);
    let h = note('setup-what', 'Make a link for your class: the chord layouts you tick, what the students do with them, and what else they get. Students open it in the Classroom or anywhere; their work stays on their computer, and Send to the Teacher brings it to your Inbox.');
    h += '<section class="sheet-section"><h3>Name</h3><input class="text-in" id="su-title" type="text" maxlength="80" placeholder="e.g. Four chords in D" value="' + esc(draft.title) + '"></section>';
    h += '<section class="sheet-section"><h3>The task</h3><div class="tiles task-tiles">' + TASKS.map(x =>
      '<button type="button" class="tile' + (x.id === t.id ? ' on' : '') + '" data-task="' + x.id + '"><b>' + esc(x.name) + '</b><small>' + esc(x.line) + '</small></button>').join('') + '</div>' +
      '<textarea class="text-in" id="su-note" maxlength="160" rows="2" placeholder="A line for the top of their screen (you do not have to)">' + esc(p.task.note) + '</textarea></section>';
    h += '<section class="sheet-section"><h3>Key, scale, tempo, beat</h3>' +
      '<div class="opt"><span>Key &amp; scale</span>' + seg('keyscale', p.key.locked ? 'set' : 'free', [['set', 'Stays as set'], ['free', 'Their choice']]) + '</div>' +
      '<div class="opt"><span>Tempo</span>' + seg('tempo', tempoMode, [['any', 'Any'], ['between', 'Between'], ['locked', 'Locked']]) + '</div>' +
      (tempoMode === 'between' ? '<div class="opt"><span>From</span><span class="tempo-range"><input type="number" id="su-min" min="30" max="300" value="' + p.tempo.min + '"> to <input type="number" id="su-max" min="30" max="300" value="' + p.tempo.max + '"> BPM</span></div>' : '') +
      '<div class="opt"><span>Beat</span>' + seg('beat', p.beat, [['as-set', 'As set'], ['choose', 'Their choice'], ['none', 'None']]) + '</div></section>';
    h += '<section class="sheet-section"><h3>What else comes with it</h3>' + sw('sound', 'Sound options') + sw('look', 'Look options') + sw('mods', 'The modifier keys on the pads') + sw('present', 'Present mode') + sw('library', 'Move between the chord layouts') + '</section>';
    h += '<section class="sheet-section"><h3>The chord layouts</h3>' + note('setup-picks', 'One chord layout makes a student version; several make exercises they move between. Each goes as it is now.') +
      '<div class="pick-list su-picks">' + pickable().map(w => '<label class="check su-pick"><input type="checkbox" data-pick="' + esc(w.id) + '"' + (draft.picks.indexOf(w.id) !== -1 ? ' checked' : '') + '> <span><b>' + esc(w.title) + '</b><small>' + esc(w.line) + '</small></span></label>').join('') + '</div></section>';
    h += '<div class="sheet-actions"><button class="btn" id="su-preview" type="button">Preview as a student</button><button class="btn primary" id="su-make" type="button">Create the link</button></div>' +
      '<div class="link-row su-link" id="su-link-row" hidden><input id="su-link" type="text" readonly><button class="btn" id="su-copy" type="button">Copy</button></div><p class="note" id="su-status"></p>';
    const made = S.read(S.K.LESSONS) || [];
    if (made.length) h += '<section class="sheet-section"><h3>Lessons you have made</h3>' + made.slice(0, 20).map((m, i) =>
      '<div class="lib-row"><div class="lib-row-text"><b>' + esc(m.title) + '</b><small>' + esc(TASKS.find(x => x.id === m.task) ? TASKS.find(x => x.id === m.task).name : '') + ' · ' + esc(new Date(m.savedAt).toLocaleDateString()) + '</small></div>' +
      '<div class="lib-row-acts"><button class="btn ghost" data-made="' + i + '" data-do="copy" type="button">Copy the link</button><button class="btn ghost" data-made="' + i + '" data-do="drop" type="button" title="Forget it">✕</button></div></div>').join('') + '</section>';
    $('setup-body').innerHTML = h;
  }
  function setupClick(e) {
    const p = draft.policy, t = e.target;
    const task = t.closest('[data-task]');
    if (task) { const x = TASKS.find(y => y.id === task.dataset.task); p.task.chordsLocked = x.chords; p.task.rhythmsLocked = x.rhythms; return renderSetup(); }
    const segBtn = t.closest('[data-seg] button');
    if (segBtn) {
      const name = segBtn.parentElement.dataset.seg, v = segBtn.dataset.v;
      if (name === 'keyscale') { p.key.locked = p.scale.locked = v === 'set'; }
      if (name === 'tempo') { p.tempo.locked = v === 'locked'; if (v === 'any') { p.tempo.min = 30; p.tempo.max = 300; } if (v === 'between') { const b = onScreen().bpm; p.tempo.min = Math.max(30, b - 20); p.tempo.max = Math.min(300, b + 20); } }
      if (name === 'beat') p.beat = v;
      return renderSetup();
    }
    if (t.id === 'su-preview') { const pl = payload(); if (pl) startPreview(pl); return; }
    if (t.id === 'su-make') { makeLink(); return; }
    if (t.id === 'su-copy') { L.copyLater(Promise.resolve($('su-link').value)); $('su-status').textContent = 'Copied.'; return; }
    const m = t.closest('[data-made]');
    if (m) {
      const made = S.read(S.K.LESSONS) || [], it = made[+m.dataset.made];
      if (!it) return;
      if (m.dataset.do === 'copy') { L.copyLater(Promise.resolve(it.link)); toast('Copied the link to “' + it.title + '”'); }
      else { made.splice(+m.dataset.made, 1); S.write(S.K.LESSONS, made); renderSetup(); }
    }
  }
  function setupInput(e) {
    const t = e.target, p = draft.policy;
    if (t.id === 'su-title') draft.title = t.value;
    else if (t.id === 'su-note') p.task.note = t.value.slice(0, 160);
    else if (t.id === 'su-min' || t.id === 'su-max') {
      const a = Math.max(30, Math.min(300, +$('su-min').value || 30)), b = Math.max(30, Math.min(300, +$('su-max').value || 300));
      p.tempo.min = Math.min(a, b); p.tempo.max = Math.max(a, b);
    } else if (t.dataset.shell) {
      if (t.dataset.shell === 'library') p.shell.library = t.checked ? 'lesson' : 'none';
      else p.shell[t.dataset.shell] = t.checked;
    } else if (t.dataset.pick) {
      const id = t.dataset.pick;
      draft.picks = draft.picks.filter(x => x !== id);
      if (t.checked) draft.picks.push(id);
    }
  }
  function payload() {
    const lib = S.loadLib();
    const workspaces = draft.picks.map(id => {
      if (id === 'screen') { const c = VC.library.current(); return { title: songScreen() ? songTitle() + ' pads' : c.mode === 'sandbox' ? (draft.title || 'Chord layout') : c.title, ws: clone(onScreen()) }; }
      const r = lib[id] || S.starter(id);
      return r ? { title: r.title, ws: clone(r.ws) } : null;
    }).filter(Boolean);
    if (!workspaces.length) { toast('Tick at least one chord layout'); return null; }
    const title = (draft.title || '').trim() || workspaces[0].title;
    return { lesson: 1, v: 1, id: 'lsn_' + Date.now(), title, policy: cleanPolicy(draft.policy), layout: roomStored(), workspaces };
  }
  async function makeLink() {
    const pl = payload();
    if (!pl) return;
    const url = L.urlFor('lesson', await L.pack(pl));
    $('su-link-row').hidden = false;
    $('su-link').value = url;
    L.copyLater(Promise.resolve(url)).then(ok => { $('su-status').textContent = (ok ? 'Copied. ' : '') + (url.length / 1024).toFixed(1) + ' KB link: paste it into the Classroom, an email or a page.'; });
    const made = S.read(S.K.LESSONS) || [];
    made.unshift({ id: pl.id, title: pl.title, task: taskOf(pl.policy).id, savedAt: Date.now(), link: url });
    S.write(S.K.LESSONS, made.slice(0, 40));
  }

  /* ---------------- the Classroom ---------------- */
  /* IN SONG MODE what is on screen is the song's own pads, not the chord layout waiting behind them (#52, 2026-12-07) */
  const songScreen = () => !!(VC.app && VC.app.songOn && VC.app.songOn() && VC.song && VC.song.song());
  const songTitle = () => VC.song.song().title;
  const onScreen = () => (songScreen() ? VC.app.board() : VC.app.ws());
  function titleNow() {
    if (songScreen()) return songTitle();
    const c = VC.library.current();
    return c.mode === 'sandbox' || c.mode === 'visiting' ? 'Chordophone chord layout' : c.title;
  }
  if (!L.EMBED) {
    window.VirtualChordophoneWork = {
      version: 1,
      current: () => ({ title: titleNow() }),
      async link(opts) {
        const name = String((opts && opts.name) || '').trim().slice(0, 40);
        const item = titleNow();
        const title = (item + (name ? ' — ' + name : '')).slice(0, 60);
        const now = Date.now();
        const p = { v: 1, kind: 'student-work', title, item, student: { name }, id: EVM.newId('work'), createdAt: now, updatedAt: now, ws: clone(onScreen()) };
        return { link: L.urlFor('work', await L.pack(p)), title, item, blank: false };
      },
      startOver: () => startOverAll()
    };
  }
  if (L.EMBED === 'preview') {
    window.ChordophonePreview = {
      version: 1,
      async openLink(url) {
        try {
          const u = new URL(url, location.href);
          const params = new URLSearchParams(u.hash.replace(/^#/, ''));
          const raw = params.get('work') || params.get('workspace') || u.searchParams.get('work') || u.searchParams.get('workspace');
          const data = raw && await L.unpack(raw);
          if (!data || !data.ws) return { ok: false };
          VC.library.openVisiting({ title: data.title || 'Work', ws: data.ws });
          return { ok: true, title: data.title || 'Work' };
        } catch (e) { return { ok: false }; }
      },
      stop() { try { VC.player.stop(); VC.player.releaseAll(); } catch (e) {} }
    };
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !document.querySelector('.sheet-back:not([hidden])')) {
        try { if (window.parent && window.parent.ClassroomViewer) window.parent.ClassroomViewer.back(); } catch (err) {}
      }
    });
  }

  function wire() {
    $('layout-body').addEventListener('click', layoutClick);
    $('layout-body').addEventListener('change', layoutChange);
    $('setup-body').addEventListener('click', setupClick);
    $('setup-body').addEventListener('input', setupInput);
    $('setup-body').addEventListener('change', setupInput);
  }

  VC.lessons = {
    wire, active, policy, ids, can, keyAllowed, scaleAllowed, setAllowed, rhythmAllowed, tempoRange, room,
    applyShell, openLesson, resume, noteOpen, startAgain, startOverAll, openLayout, openSetup,
    TASKS, taskOf, previewing: () => !!preview
  };
})();
