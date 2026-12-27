/* ==========================================================================
   Virtual Chordophone — library.js                             VC.library
   --------------------------------------------------------------------------
   The workspace on screen and the Library around it (2026-12-02, Chordophone
   1.5 Design §7–§8), with the family's rules (Song Writer, Rhythm Poetry,
   Ostinato Builder):

   WHAT IS OPEN — its MODE decides how it is kept:
     sandbox    the scratch workspace you land in; always keeps itself
     own        yours, from the Library: the Auto-save toggle decides
                (off when opened from the Library, on when just made or saved as)
     shared     from a link or a Teacher Library book: never saved into —
                the toggle reads Save my copy
     starter    built in, kept as it came — Save my copy too
     lesson     a lesson's workspace (lesson_…): always keeps itself
     visiting   held for this visit only: a link opened on another site's page
                (Google Sites), the Classroom's Inbox, Preview as a student

   THE SAVE RULE: save(force) writes only when the mode keeps itself, or the
   toggle is on, or force === true (truthy is not enough: event objects
   arrive here). `updatedAt` moves only on a real change (EVMLibrary.stamp).
   ANOTHER TAB: if this workspace was saved in another tab since it was
   opened here, our changes are kept as "Title (copy)", never written over.

   TWO SHELVES (Song Projects Phase 4, §9; D1's words): CHORD LAYOUTS — what
   is kept here, the pads (the code still says workspace; only the words on
   screen changed) — and SONG PROJECTS (song-library.js). The sheet opens on
   the shelf of what is on screen; a song link (#song=~) opens in Song mode.

   API  boot() · open(id, opts) · openRecord(rec, mode) · openVisiting(rec)
        current() · changed() · save(force) · dirty()
        fileIncoming(data, kind) · createLink() · renderChip() · openSheet()
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC = window.VC || {};
  const S = VC.store, L = VC.links, EVM = window.EVMLibrary;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const toast = m => VC.app.toast(m);
  const isLessonId = id => /^lesson_/.test(String(id));
  const reserved = id => id === S.SANDBOX || isLessonId(id) || /^starter-/.test(String(id));

  // nothing is open until boot() opens something: 'visiting' is never saved (so the blank board the page
  // starts with can never be written over what was kept)
  let cur = { id: null, mode: 'visiting', title: 'Sandbox', autoSave: false, baseKey: null, baseAt: 0, book: null };
  const current = () => cur;

  function modeOf(rec) {
    if (!rec) return 'sandbox';
    if (rec.id === S.SANDBOX) return 'sandbox';
    if (isLessonId(rec.id)) return 'lesson';
    if (rec.isCustom === false) return 'starter';
    if (rec.received) return 'shared';
    return 'own';
  }
  const keeps = () => cur.mode === 'sandbox' || cur.mode === 'lesson' || (cur.mode === 'own' && cur.autoSave);
  const onScreenKey = () => S.keyOf({ ws: VC.app.ws() });
  const dirty = () => onScreenKey() !== cur.baseKey;
  /* Song mode (2026-12-26, bug 2): the pads were changed and the chord layout open does not keep them — it says Not
     saving, or it is kept as it came. (The instrument a track lends the pads is no change of yours.) */
  function padsUnsaved() {
    if (['own', 'shared', 'starter'].indexOf(cur.mode) === -1 || keeps()) return false;
    const snd = VC.app.layoutSound();
    return S.keyOf({ ws: snd ? Object.assign({}, VC.app.ws(), { sound: snd }) : VC.app.ws() }) !== cur.baseKey;
  }

  /* ---------------- opening ---------------- */
  function openRecord(rec, opts) {
    const o = opts || {};
    if (!o.noSave) save();                                          // what was open keeps itself first
    const mode = o.mode || modeOf(rec);
    cur = {
      id: rec.id, mode, title: rec.title || 'Untitled',
      autoSave: mode === 'own' ? !!o.fresh : mode === 'sandbox' || mode === 'lesson',
      baseKey: S.keyOf(rec), baseAt: Number(rec.updatedAt) || 0, book: rec.book || null,
      derived: rec.derivedFrom || null,
      booted: !!o.boot                                              // the app opened it at the start, not you (app.js unsavedPads)
    };
    if (mode !== 'visiting' && mode !== 'lesson') S.setActive(rec.id);   // a lesson's exercise never opens outside its lesson
    if (VC.lessons) VC.lessons.noteOpen(rec.id);
    if (o.keepScreen) o.keepScreen();                               // the pads on screen already are this layout (a song's copy, app.js songCopyKept)
    else VC.app.load(S.clone(rec.ws));
    cur.baseKey = onScreenKey();                                    // as it settles on screen
    renderChip();
    if (isOpen()) renderSheet();
  }
  function open(id, opts) {
    if (isLessonId(id) && !(VC.lessons && VC.lessons.active())) id = S.SANDBOX;
    const lib = S.loadLib();
    const rec = lib[id] || S.starter(id);
    if (!rec) { openRecord(lib[S.SANDBOX] || sandboxRecord(lib), opts); return false; }
    openRecord(rec, opts);
    return true;
  }
  function openVisiting(rec) {
    openRecord(Object.assign({ id: 'visiting', isCustom: true }, rec, { ws: S.cleanWs(rec.ws) }), { mode: 'visiting' });
  }
  function sandboxRecord(lib) {
    const now = Date.now();
    const rec = { id: S.SANDBOX, title: 'Sandbox', createdAt: now, updatedAt: now, isCustom: true, ws: S.blankWs() };
    lib[S.SANDBOX] = rec;
    S.saveLib(lib);
    return rec;
  }

  /* ---------------- saving ---------------- */
  let timer = null;
  function changed() {
    clearTimeout(timer);
    timer = setTimeout(() => save(), 300);
    renderToggle();
  }
  function save(force) {
    clearTimeout(timer);
    if (!VC.app || !VC.app.ws || !VC.app.ws()) return false;
    if (cur.mode === 'visiting') return false;
    if (!keeps() && !(force === true && cur.mode === 'own')) return false;
    if (!dirty()) return false;
    const lib = S.loadLib();
    const prev = lib[cur.id];
    // ANOTHER TAB saved this workspace since it was opened here: keep ours beside it, never over it
    if (cur.mode === 'own' && prev && (Number(prev.updatedAt) || 0) > cur.baseAt && S.keyOf(prev) !== cur.baseKey) {
      const id = S.newId();
      const copy = EVM.stamp({ id, title: (cur.title + ' (copy)').slice(0, 60), isCustom: true, derivedFrom: cur.id, ws: S.clone(VC.app.ws()) }, null, S.keyOf);
      lib[id] = copy;
      S.saveLib(lib);
      cur = Object.assign({}, cur, { id, title: copy.title, baseKey: S.keyOf(copy), baseAt: copy.updatedAt });
      S.setActive(id);
      renderChip();
      toast('It was changed in another tab too: yours is kept as “' + copy.title + '”');
      return true;
    }
    const next = { id: cur.id, title: cur.title, isCustom: true, ws: S.clone(VC.app.ws()) };
    EVM.stamp(next, prev || null, S.keyOf);
    lib[cur.id] = next;
    if (!S.saveLib(lib)) { toast('This browser is full — the chord layout could not be kept'); return false; }
    cur.baseKey = S.keyOf(next);
    cur.baseAt = next.updatedAt;
    renderToggle();
    return true;
  }
  window.addEventListener('beforeunload', () => save());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });

  function setAutoSave(on) {
    if (cur.mode !== 'own') return;
    cur.autoSave = !!on;
    if (on && dirty()) { save(true); toast('Auto-save is on — your changes are kept'); }
    else toast(on ? 'Auto-save is on' : 'Not saving: changes stay until you turn Auto-save on');
    renderChip();
  }

  /* ---------------- making, naming, removing ---------------- */
  function saveAs(title, from) {
    const lib = S.loadLib();
    const id = S.newId();
    const rec = EVM.stamp({ id, title: title.slice(0, 60), isCustom: true, ws: S.clone(VC.app.ws()) }, null, S.keyOf);
    if (from && from !== S.SANDBOX && from !== 'visiting') rec.derivedFrom = from;
    lib[id] = rec;
    S.saveLib(lib);
    openRecord(rec, { fresh: true });
    toast('Saved as “' + rec.title + '”');
  }
  /* Song mode's Options → Save these pads as a chord layout (Phase 7): a copy of the pads on screen goes on the shelf;
     nothing on screen changes (the song keeps its own) */
  function saveBoardAs(title, ws, quiet) {
    const lib = S.loadLib();
    const id = S.newId();
    lib[id] = EVM.stamp({ id, title: String(title).slice(0, 60), isCustom: true, ws: S.cleanWs(S.clone(ws)) }, null, S.keyOf);
    if (!S.saveLib(lib)) { toast('This browser is full — the chord layout could not be kept'); return null; }
    if (!quiet) toast('“' + lib[id].title + '” is on the Chord layouts shelf');
    return id;
  }
  function newWorkspace(title) {
    const lib = S.loadLib();
    const ws = S.blankWs(VC.app.ws());
    if (!title) {                                         // a blank name: the sandbox, cleared (the family's rule)
      save();
      const sb = lib[S.SANDBOX] || sandboxRecord(lib);
      sb.ws = ws; sb.updatedAt = Date.now();
      S.saveLib(lib);
      openRecord(sb, { noSave: true });
      toast('A clear sandbox: Basic in ' + VC.app.keyAndScale(ws));
      return;
    }
    const id = S.newId();
    const rec = EVM.stamp({ id, title: title.slice(0, 60), isCustom: true, ws }, null, S.keyOf);
    lib[id] = rec;
    S.saveLib(lib);
    openRecord(rec, { fresh: true });
  }
  function rename(id, title) {
    const lib = S.loadLib();
    if (!lib[id] || id === S.SANDBOX || lib[id].received) return;
    lib[id].title = title.slice(0, 60);
    lib[id].updatedAt = Date.now();
    S.saveLib(lib);
    if (cur.id === id) { cur.title = lib[id].title; cur.baseAt = lib[id].updatedAt; renderChip(); }
    renderSheet();
  }
  function remove(id) {
    const lib = S.loadLib();
    const rec = lib[id];
    if (!rec || id === S.SANDBOX || rec.book) return;
    delete lib[id];
    S.saveLib(lib);
    if (cur.id === id) open(S.SANDBOX, { noSave: true });
    toast('“' + rec.title + '” is gone');
    renderSheet();
  }
  function reopen() {
    open(cur.id, { noSave: true });
    toast('Back to “' + cur.title + '” as it was kept');
  }
  function clearSandbox() { newWorkspace(''); }

  /* ---------------- links in ---------------- */
  function fileIncoming(data, kind) {
    const title = (typeof data.title === 'string' && data.title.trim() ? data.title.trim() : 'Shared chord layout').slice(0, 60);
    const ws = S.cleanWs(data.ws);
    if (L.EMBEDDED_ELSEWHERE) { openVisiting({ title, ws }); return; }
    save();
    const lib = S.loadLib();
    if (data.sandbox && kind === 'workspace') {
      const sb = lib[S.SANDBOX] || sandboxRecord(lib);
      sb.ws = ws; sb.updatedAt = Date.now();
      S.saveLib(lib);
      openRecord(sb, { noSave: true });
      toast('Opened in your sandbox');
      return;
    }
    const incoming = { id: data.id, title, createdAt: data.createdAt, updatedAt: data.updatedAt, isCustom: true, ws };
    const r = EVM.file(lib, incoming, { key: S.keyOf, reserved, newId: S.newId, received: true });
    if (r.action === 'blank' || !r.id) { toast('That link holds nothing to open'); open(S.active()); return; }
    S.saveLib(lib);
    open(r.id);
    toast(r.action === 'added' ? 'Added “' + title + '” to your library'
      : r.action === 'updated' ? 'Updated “' + title + '” to the newest version'
      : r.action === 'kept' ? 'Opened “' + r.record.title + '” — you already have a newer version'
      : 'Opened “' + r.record.title + '” from your library');
  }

  /* ---------------- a link out ---------------- */
  async function linkPayload(kind) {
    const ws = S.clone(VC.app.ws());
    const p = { v: 1, title: cur.title === 'Sandbox' ? 'Shared chord layout' : cur.title, ws };
    if (kind === 'workspace' && cur.mode === 'sandbox') p.sandbox = true;
    else if (kind === 'workspace' && (cur.mode === 'own' || cur.mode === 'shared')) {
      const stored = S.loadLib()[cur.id];
      Object.assign(p, EVM.shareHeader(stored, S.keyOf, onScreenKey()));
    }
    return L.urlFor(kind, await L.pack(p));
  }
  function createLink() { return linkPayload('workspace'); }

  /* ---------------- the chip (top right) and the Auto-save toggle ---------------- */
  const KICKER = { sandbox: 'Sandbox', own: 'Library', shared: 'Shared', starter: 'Starter', lesson: 'Lesson', visiting: 'Visiting' };
  function renderChip() {
    const chip = $('lib-chip');
    if (!chip) return;
    chip.classList.remove('song');
    chip.classList.toggle('sandbox', cur.mode === 'sandbox');
    $('lib-kicker').textContent = cur.mode === 'shared' && cur.book ? cur.book : KICKER[cur.mode] || 'Library';
    $('lib-title').textContent = cur.mode === 'sandbox' ? 'Sandbox' : cur.title;
    chip.title = 'The Library — ' + (cur.mode === 'sandbox' ? 'the Sandbox' : '“' + cur.title + '”');
    document.title = (cur.mode === 'sandbox' || cur.mode === 'visiting' ? '' : cur.title + ' · ') + 'Virtual Chordophone 2.0';
    renderToggle();
    if (VC.app && VC.app.songChip) VC.app.songChip();     // Song mode: the chip shows the song (app.js)
  }
  const ICON_SAVE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/></svg>';
  const ICON_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h11l3 3v13H5z"/><path d="M4 4l16 16"/></svg>';
  const ICON_COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>';
  function renderToggle() {
    const b = $('autosave-btn');
    if (!b) return;
    if (VC.app && VC.app.songOn && VC.app.songOn()) {               // Song mode: a song saves itself (D9) — only one from someone else asks,
      const ro = VC.song.readOnly();                                // and your chord layout, when it does not get the pads you change (bug 2)
      const un = !ro && VC.app.padsShared() && padsUnsaved();
      b.hidden = !ro && !un;
      if (un) {
        b.innerHTML = ICON_OFF + '<span>Pads not saved</span>';
        b.title = 'The song keeps these pads, but your chord layout “' + cur.title + '” does not have your changes. Tap to save them.';
        b.classList.add('off', 'unsaved'); b.classList.remove('copy');
      }
      if (ro) {
        b.innerHTML = ICON_COPY + '<span>Save my copy</span>';
        b.title = 'This song came from someone else and is kept as it came. Save your own copy to change it.';
        b.classList.remove('off', 'unsaved'); b.classList.add('copy');
      }
      return;
    }
    const inLesson = VC.lessons && VC.lessons.active();
    let show = true, html = '', title = '';
    if (cur.mode === 'sandbox' || cur.mode === 'lesson' || L.EMBED === 'preview' || (cur.mode === 'visiting' && !L.EMBEDDED_ELSEWHERE) || inLesson) show = false;
    else if (cur.mode === 'own') {
      html = cur.autoSave ? ICON_SAVE + '<span>Auto-save</span>' : ICON_OFF + '<span>Not saving</span>';
      title = cur.autoSave ? 'Auto-save is on: every change is kept. Tap to stop.' : 'Changes are not kept. Tap to keep them from now on.';
    } else {
      html = ICON_COPY + '<span>Save my copy</span>';
      title = 'This one is kept as it came. Save your own copy to change it.';
    }
    b.hidden = !show;
    if (!show) return;
    b.innerHTML = html;
    b.title = title;
    b.classList.toggle('off', cur.mode === 'own' && !cur.autoSave);
    b.classList.toggle('copy', cur.mode !== 'own');
    b.classList.toggle('unsaved', cur.mode === 'own' && !cur.autoSave && dirty());
  }
  function toggleClicked() {
    if (VC.app.songOn() && VC.songLibrary) { if (VC.song.readOnly()) VC.songLibrary.saveAs(); else keepPads(); return; }
    if (cur.mode === 'own') { setAutoSave(!cur.autoSave); return; }
    askName({ head: 'Save my copy', value: cur.title + (/\(my copy\)$/.test(cur.title) ? '' : ' (my copy)'), ok: 'Save my copy',
      done: t => { if (t) saveAs(t, cur.id); } });
  }

  /* Song mode's “Pads not saved” (2026-12-26, bug 2): the pads go into your chord layout, which keeps itself from then on;
     one kept as it came gets a copy of yours instead, and that opens. Song mode and the pads on screen stay. */
  function keepPads() {
    if (!VC.app.padsShared() || !padsUnsaved()) { renderToggle(); return; }
    if (cur.mode === 'own') {
      const id = cur.id;
      cur.autoSave = true;
      if (save(true) && cur.id === id) toast('“' + cur.title + '” has these pads now, and Auto-save is on');
      renderChip();
      return;
    }
    askName({ head: 'Save these pads as a chord layout', ok: 'Save', value: cur.title + (/\(my copy\)$/.test(cur.title) ? '' : ' (my copy)'),
      note: '“' + cur.title + '” is kept as it came, so your pads go into a copy of your own.',
      done: t => {
        const id = t ? saveBoardAs(t, VC.app.ws(), true) : null;
        if (!id) return;
        open(id, { fresh: true, keepScreen: () => {} });
        toast('Saved as “' + cur.title + '”, and Auto-save is on');
      } });
  }

  /* ---------------- the name window ---------------- */
  let nameDone = null;
  function askName(o) {
    $('name-head').textContent = o.head;
    $('name-input').value = o.value || '';
    $('name-input').placeholder = o.placeholder || 'A name';
    $('name-ok').textContent = o.ok || 'OK';
    $('name-note').textContent = o.note || '';
    $('name-note').hidden = !o.note;
    nameDone = o.done;
    VC.app.openSheet('name-sheet');
    setTimeout(() => { $('name-input').focus(); $('name-input').select(); }, 30);
  }
  function nameOk() {
    const t = $('name-input').value.trim().slice(0, 60);
    const fn = nameDone;
    nameDone = null;
    VC.app.closeSheet('name-sheet');
    if (fn) fn(t);
  }

  /* ---------------- the Library sheet ---------------- */
  const isOpen = () => !$('lib-sheet').hidden;
  let shelf = 'layouts';                                            // 'layouts' · 'songs'
  const songsOk = () => !!VC.songLibrary && VC.app.songAllowed() && !(VC.lessons && VC.lessons.active());
  function openSheet() {
    // #1 (2026-12-07): no other song (or layout) can be opened, made or deleted while a take is going — it would land there
    if (VC.song && VC.song.recording()) { toast('Recording — press ■ (or Space) first, then open the Library'); return; }
    save();
    if (VC.song && VC.app.songOn() && !VC.song.readOnly()) VC.song.save();
    shelf = VC.app.songOn() && songsOk() ? 'songs' : 'layouts';    // the shelf of what is on screen
    renderSheet();
    VC.app.openSheet('lib-sheet');
  }
  function setShelf(to) { shelf = to; renderSheet(); }
  let confirming = null;
  function row(rec, kind) {
    const isCur = rec.id === cur.id;
    const ws = rec.ws;
    const sw = VC.app.boardColors(ws).map(c => '<i style="--c:' + c + '"></i>').join('');
    const line = kind === 'starter' ? rec.line + ' · ' + VC.app.meta(ws) : VC.app.meta(ws);
    if (confirming === rec.id) {
      return '<div class="lib-row confirm" data-id="' + esc(rec.id) + '"><div class="lib-row-text"><b>Delete “' + esc(rec.title) + '”?</b><small>This cannot be undone.</small></div>' +
        '<div class="lib-row-acts"><button class="btn danger" data-act="delete-yes" type="button">Delete</button><button class="btn ghost" data-act="delete-no" type="button">Keep</button></div></div>';
    }
    const openLabel = isCur ? (cur.mode === 'own' && !cur.autoSave && dirty() ? 'Reopen' : 'Now open') : 'Open';
    let acts = '<button class="btn' + (isCur && openLabel === 'Now open' ? ' ghost now' : ' primary') + '" data-act="' + (openLabel === 'Reopen' ? 'reopen' : 'open') + '" type="button"' + (openLabel === 'Now open' ? ' disabled' : '') + '>' + openLabel + '</button>';
    if (kind === 'own') acts += '<button class="btn ghost" data-act="rename" type="button">Rename</button><button class="btn ghost" data-act="download" type="button">Download</button><button class="btn ghost" data-act="delete" type="button" title="Delete">✕</button>';
    if (kind === 'shared') acts += '<button class="btn ghost" data-act="delete" type="button" title="Delete">✕</button>';
    return '<div class="lib-row' + (isCur ? ' current' : '') + (kind === 'sandbox' ? ' sandbox' : '') + '" data-id="' + esc(rec.id) + '">' +
      '<div class="lib-sw">' + sw + '</div><div class="lib-row-text"><b>' + esc(kind === 'sandbox' ? 'Sandbox' : rec.title) + '</b><small>' + esc(line) + '</small></div>' +
      '<div class="lib-row-acts">' + acts + '</div></div>';
  }
  function renderSheet() {
    const body = $('lib-body');
    if (!body) return;
    const lesson = VC.lessons && VC.lessons.active();
    const lib = S.loadLib();
    if (!songsOk()) shelf = 'layouts';
    const songs = shelf === 'songs';
    const sw = $('lib-shelves');
    if (sw) {
      sw.hidden = !songsOk();
      sw.querySelectorAll('button').forEach(b => { const on = b.dataset.shelf === shelf; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    }
    document.querySelectorAll('#lib-sheet .lib-tools [data-lib]').forEach(b => { b.hidden = !!lesson || songs; });
    document.querySelectorAll('#lib-sheet .lib-tools [data-songs]').forEach(b => { b.hidden = !songs; });
    if ($('lib-setup')) $('lib-setup').hidden = !!lesson || songs || !VC.lessons.can('setupStudents');
    if ($('lib-shelf')) $('lib-shelf').hidden = !!lesson || songs || !window.EVMShelf || !!L.EMBED || L.EMBEDDED_ELSEWHERE;
    if (songs) {
      const c = VC.song.current(), on = VC.app.songOn() && c;
      $('lib-now').innerHTML = on ? '<span class="lib-now-k">Song open</span> <b>' + esc(c.title) + '</b>' + (VC.song.readOnly() ? ' <span class="lib-badge" style="--c:#8a8f99">' + (c.visiting ? 'visiting' : 'kept as it came') + '</span>' : '')
        : '<span class="lib-now-k">No song open</span> <b>Open one, or start a new one</b>';
      if ($('lib-song-saveas')) $('lib-song-saveas').disabled = !on;
      body.innerHTML = VC.songLibrary.rowsHtml();
      return;
    }
    $('lib-now').innerHTML = '<span class="lib-now-k">Now open</span> <b>' + esc(cur.mode === 'sandbox' ? 'Sandbox' : cur.title) + '</b> <span class="lib-badge" style="--c:' + VC.app.tonicColor() + '">' + esc(VC.app.keyAndScale(VC.app.ws())) + '</span>';
    let h = '';
    if (lesson) {
      const ids = VC.lessons.ids();
      h += '<div class="lib-group"><div class="pick-label">Exercises</div>' + ids.map(id => lib[id]).filter(Boolean).map(r => lessonRow(r)).join('') + '</div>';
      body.innerHTML = h;
      return;
    }
    const all = Object.keys(lib).map(id => lib[id]);
    const books = {};
    all.filter(r => r.received && r.book).forEach(r => { (books[r.book] = books[r.book] || []).push(r); });
    const shared = all.filter(r => r.received && !r.book && !isLessonId(r.id));
    const own = all.filter(r => r.id !== S.SANDBOX && !r.received && !isLessonId(r.id)).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (lib[S.SANDBOX]) h += '<div class="lib-group">' + row(lib[S.SANDBOX], 'sandbox') + '</div>';
    Object.keys(books).sort().forEach(b => { h += '<div class="lib-group"><div class="pick-label">📚 ' + esc(b) + '</div>' + books[b].map(r => row(r, 'book')).join('') + '</div>'; });
    if (shared.length) h += '<div class="lib-group"><div class="pick-label">Shared with you</div>' + shared.map(r => row(r, 'shared')).join('') + '</div>';
    h += '<div class="lib-group"><div class="pick-label">My chord layouts</div>' + (own.length ? own.map(r => row(r, 'own')).join('') : '<p class="note">Nothing here yet. <b>Save as…</b> keeps what is on screen under a name.</p>') + '</div>';
    h += '<div class="lib-group"><div class="pick-label">Starters</div>' + S.STARTERS.map(s => row(Object.assign(S.starter(s.id), { line: s.line }), 'starter')).join('') + '</div>';
    body.innerHTML = h;
  }
  function lessonRow(rec) {
    const isCur = rec.id === cur.id;
    return '<div class="lib-row' + (isCur ? ' current' : '') + '" data-id="' + esc(rec.id) + '"><div class="lib-sw">' + VC.app.boardColors(rec.ws).map(c => '<i style="--c:' + c + '"></i>').join('') + '</div>' +
      '<div class="lib-row-text"><b>' + esc(rec.title) + '</b><small>' + esc(VC.app.meta(rec.ws)) + '</small></div><div class="lib-row-acts">' +
      '<button class="btn' + (isCur ? ' ghost now' : ' primary') + '" data-act="open" type="button"' + (isCur ? ' disabled' : '') + '>' + (isCur ? 'Now open' : 'Open') + '</button>' +
      '<button class="btn ghost" data-act="again" type="button">Start again</button></div></div>';
  }
  function sheetClick(e) {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const r = b.closest('.lib-row');
    const id = r && r.dataset.id;
    const act = b.dataset.act;
    if (shelf === 'songs') { VC.songLibrary.click(act, id); return; }
    const lib = S.loadLib();
    if (act === 'open') { open(id); VC.app.closeSheet('lib-sheet'); return; }
    if (act === 'reopen') { reopen(); VC.app.closeSheet('lib-sheet'); return; }
    if (act === 'rename') { askName({ head: 'Rename', value: lib[id] ? lib[id].title : '', ok: 'Rename', done: t => { if (t) rename(id, t); } }); return; }
    if (act === 'download') { download([lib[id]], lib[id].title); return; }
    if (act === 'delete') { confirming = id; renderSheet(); return; }
    if (act === 'delete-no') { confirming = null; renderSheet(); return; }
    if (act === 'delete-yes') { confirming = null; remove(id); return; }
    if (act === 'again') { VC.lessons.startAgain(id); renderSheet(); return; }
  }

  /* ---------------- Share & backup ---------------- */
  function openShare() {
    if (shelf === 'songs' && VC.songLibrary) { VC.songLibrary.openShare(); return; }
    const own = Object.values(S.loadLib()).filter(r => r.id !== S.SANDBOX && !r.received && !isLessonId(r.id));
    $('share-head').textContent = 'Share & backup — chord layouts';
    $('share-body').innerHTML =
      '<section class="sheet-section"><h3>A link to this chord layout</h3>' +
        VC.app.note('share-link', 'Anyone who opens it gets this chord layout in their Library, as it is now: the board, every chord’s notes, rhythm and modifiers, the sound and the beat. They cannot change yours; they can save their own copy.') +
        '<div class="link-row"><input id="share-url" type="text" readonly placeholder="Tap Create a link"><button class="btn primary" id="share-make" type="button">Create a link</button></div>' +
        '<p class="note" id="share-status"></p></section>' +
      '<section class="sheet-section"><h3>Backup</h3>' +
        '<div class="sheet-actions left"><button class="btn" id="share-dl-this" type="button">Download this chord layout</button>' +
        '<button class="btn" id="share-dl-all" type="button"' + (own.length ? '' : ' disabled') + '>Download all my chord layouts (' + own.length + ')</button>' +
        '<label class="btn ghost file-btn">Restore from a backup…<input type="file" id="share-file" accept=".json,application/json" hidden></label></div></section>';
    $('share-make').addEventListener('click', () => {
      const p = createLink();
      L.copyLater(p).then(ok => { $('share-status').textContent = ok ? 'Copied. Paste it anywhere.' : 'Select the link and copy it.'; });
      p.then(url => { $('share-url').value = url; $('share-status').textContent = (url.length / 1024).toFixed(1) + ' KB link — the whole chord layout is inside it. Copied.'; });
    });
    $('share-url').addEventListener('focus', e => e.target.select());
    $('share-dl-this').addEventListener('click', () => download([{ id: cur.id === 'visiting' ? S.newId() : cur.id, title: cur.title === 'Sandbox' ? 'Chordophone chord layout' : cur.title, isCustom: true, createdAt: Date.now(), updatedAt: Date.now(), ws: S.clone(VC.app.ws()) }], cur.title));
    $('share-dl-all').addEventListener('click', () => download(own, 'My Chordophone chord layouts'));
    $('share-file').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (f) restore(f); e.target.value = ''; });
    VC.app.openSheet('share-sheet');
  }
  function download(recs, name) {
    const json = JSON.stringify(S.backupJson(recs.filter(Boolean)), null, 1);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    a.download = String(name || 'chord layouts').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 60) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Downloaded ' + (recs.length === 1 ? '“' + recs[0].title + '”' : recs.length + ' chord layouts'));
  }
  function restore(file) {
    const fr = new FileReader();
    fr.onload = () => {
      let json = null;
      try { json = JSON.parse(fr.result); } catch (e) { toast('That file could not be read'); return; }
      const recs = S.readBackup(json);
      if (!recs.length) { toast('No Chordophone chord layouts in that file'); return; }
      const lib = S.loadLib();
      const n = { added: 0, updated: 0, same: 0 };
      // D5 (2026-12-07): your own backup (made in this browser) comes home under its own ids; a file from anyone else
      // is filed as new copies of yours, so it can never replace a chord layout already here (the same one: matched)
      const mine = S.madeHere(json);
      recs.forEach(r => {
        const rec = mine ? r : Object.assign({}, r);
        if (!mine) { delete rec.id; delete rec.received; delete rec.receivedAt; delete rec.book; delete rec.derivedFrom; }
        const res = EVM.file(lib, rec, { key: S.keyOf, reserved, newId: S.newId });
        if (res.action === 'added') n.added++; else if (res.action === 'updated') n.updated++; else n.same++;
      });
      if ((n.added || n.updated) && !S.saveLib(lib)) { toast('This browser is full — nothing from that file could be kept'); return; }
      renderSheet();
      toast('Added ' + n.added + (n.updated ? ', updated ' + n.updated : '') + (n.same ? ', already here ' + n.same : ''));
    };
    fr.readAsText(file);
  }

  /* ---------------- the Teacher Library (evm-shelf.js) ---------------- */
  function initShelf() {
    if (!window.EVMShelf) return;
    const disabled = !!L.EMBED || L.EMBEDDED_ELSEWHERE || (VC.lessons && VC.lessons.active());
    EVMShelf.init({
      app: S.APP, disabled, words: 'chord layouts',
      load: () => S.loadLib(),
      save: lib => S.saveLib(lib),
      incoming: rec => (rec && rec.ws ? S.cleanRecord(rec, rec.id) : null),
      key: S.keyOf,
      changed: () => {
        if (cur.mode === 'shared' && !S.loadLib()[cur.id]) open(S.SANDBOX);
        if (isOpen()) renderSheet();
      },
      openSong: id => { open(id); VC.app.closeSheet('lib-sheet'); }
    });
    if (!disabled) EVMShelf.sync().catch(() => {});
  }

  /* ---------------- wiring ---------------- */
  function wire() {
    $('lib-chip').addEventListener('click', openSheet);
    $('autosave-btn').addEventListener('click', toggleClicked);
    $('lib-body').addEventListener('click', sheetClick);
    $('lib-new').addEventListener('click', () => askName({ head: 'New chord layout', ok: 'Make it', placeholder: 'A name (or none, for a clear sandbox)',
      note: 'It starts as Basic in ' + VC.app.keyAndScale(VC.app.ws()) + ', four quarter notes, no beat. With no name, the sandbox is cleared instead.',
      done: t => { newWorkspace(t); VC.app.closeSheet('lib-sheet'); } }));
    $('lib-saveas').addEventListener('click', () => askName({ head: cur.mode === 'sandbox' ? 'Save to your library' : 'Save as…', ok: 'Save',
      value: cur.mode === 'sandbox' ? '' : cur.title + ' (copy)', done: t => { if (t) { saveAs(t, cur.id); VC.app.closeSheet('lib-sheet'); } } }));
    $('lib-share').addEventListener('click', openShare);
    $('lib-shelves').addEventListener('click', e => { const b = e.target.closest('button[data-shelf]'); if (b) setShelf(b.dataset.shelf); });
    $('lib-song-new').addEventListener('click', () => VC.songLibrary.newSong());
    $('lib-song-saveas').addEventListener('click', () => VC.songLibrary.saveAs());
    $('lib-song-share').addEventListener('click', () => VC.songLibrary.openShare());
    $('lib-setup').addEventListener('click', () => VC.lessons.openSetup());
    $('lib-shelf').addEventListener('click', () => { if (window.EVMShelf) EVMShelf.openSheet(); });
    $('name-ok').addEventListener('click', nameOk);
    $('name-input').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); nameOk(); } });
  }

  /* at start-up: what the address brings, else what was open last */
  async function boot() {
    wire();
    let got = null;
    try { got = await L.fromAddress(); } catch (e) { got = { broken: true }; }   // #3: a bad address never stops the start
    if (got && got.broken) { toast('That link could not be read — it may have been cut short when it was copied'); L.cleanAddress(); }
    if (got && got.kind === 'lesson' && got.data && got.data.lesson) {
      if (VC.lessons.openLesson(got.data)) { initShelf(); return; }      // (openLesson leaves #in-lesson in the address)
    }
    if (got && got.kind === 'in-lesson' && VC.lessons.resume()) { initShelf(); return; }
    if (got && got.kind === 'in-lesson') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
    if (got && (got.kind === 'workspace' || got.kind === 'work') && got.data && got.data.ws) {
      fileIncoming(got.data, got.kind);
      L.cleanAddress();
      initShelf();
      return;
    }
    if (got && got.kind === 'song' && got.data) {                    // a Song Project (#song=~, D13): the layout opens as ever, the song over it
      open(S.active(), { boot: true });
      initShelf();
      if (VC.songLibrary) VC.songLibrary.incoming(got.data);
      L.cleanAddress();
      return;
    }
    if (got && got.data && !got.broken) toast('That link opened, but it is not a Chordophone chord layout');
    open(S.active(), { boot: true });
    initShelf();
  }
  window.addEventListener('hashchange', () => {
    if (/(workspace|lesson|work|song)=/.test(location.hash)) { save(); if (VC.song) VC.song.save(); location.reload(); }
  });

  VC.library = {
    boot, open, openRecord, openVisiting, current, changed, save, dirty, padsUnsaved, keepPads, saveAs, saveBoardAs, newWorkspace, clearSandbox,
    fileIncoming, createLink, linkPayload, renderChip, openSheet, renderSheet, askName, download, modeOf
  };
})();
