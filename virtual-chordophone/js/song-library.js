/* ==========================================================================
   Virtual Chordophone — song-library.js                        VC.songLibrary
   --------------------------------------------------------------------------
   THE LIBRARY'S SONG PROJECTS SHELF (Song Projects design §9 — Phase 4).
   The Library sheet (library.js) has two shelves: Chord layouts (the pads:
   what was called a workspace, D1) and Song projects (this file).

     • a row a song: its first chords' colours, its title, bars · BPM · time ·
       its beat · when it last changed; Open · Rename · Download · ✕ (a song
       from someone else: Open · ✕)
     • New song project (from the pads on screen) · Save as… (a copy) ·
       Share & backup: a link (#song=~, D13), Download this song / all my
       songs (an evm-item / evm-bundle), Open a file…
     • ALWAYS SAVED (D9): no Auto-save toggle, no sandbox — Undo covers it
     • A LINK IN is filed once (EVMLibrary: no duplicates) and opens READ-ONLY;
       the chip's Save my copy makes it yours. On another site's page it is
       visiting: played, never filed.

   API  rowsHtml() · click(act, id) · openShare() · incoming(data) · newSong() · saveAs()
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC;
  const SG = VC.song, C = VC.chords, R = VC.rhythm, L = VC.links;
  const $ = id => document.getElementById(id);
  const esc = C.escapeHtml;
  const toast = m => VC.app.toast(m);
  let confirming = null;

  /* when it last changed: "today 3:12 pm", "yesterday", "Dec 2" */
  function when(t) {
    if (!t) return '';
    const d = new Date(t), now = new Date();
    const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((day(now) - day(d)) / 864e5);
    if (diff === 0) return 'today ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    if (diff === 1) return 'yesterday';
    return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: d.getFullYear() === now.getFullYear() ? undefined : 'numeric' });
  }
  function beatName(song) {
    const t = [];
    song.beat.blocks.forEach(k => { const p = song.pats[k.pat]; if (p && t.indexOf(p.title) === -1) t.push(p.title); });
    return t.length ? t[0] + (t.length > 1 ? ' + ' + (t.length - 1) : '') : '';
  }
  function metaOf(rec) {
    const s = SG.cleanSong(rec.song), bars = SG.barsOf(s);
    return [bars ? bars + (bars === 1 ? ' bar' : ' bars') : 'nothing yet', s.board.bpm + ' BPM', s.board.meter, beatName(s), when(rec.updatedAt)].filter(Boolean).join(' · ');
  }
  /* its first chords, as little colour bars (the layout rows show their pads the same way) */
  function swatch(rec) {
    const s = SG.cleanSong(rec.song), out = [];
    (s.tracks[0] ? s.tracks[0].regions : []).some(r => {
      const c = C.describe(r.chord.spec, r.chord.voice, s.board.key).color;
      if (out[out.length - 1] !== c) out.push(c);
      return out.length >= 6;
    });
    if (!out.length) out.push(VC.app.tonicColor());
    return out.map(c => '<i style="--c:' + c + '"></i>').join('');
  }
  function row(rec, kind) {
    const c = SG.current();
    const isCur = !!c && c.id === rec.id && VC.app.songOn();
    if (confirming === rec.id) {
      return '<div class="lib-row confirm" data-id="' + esc(rec.id) + '"><div class="lib-row-text"><b>Delete “' + esc(rec.title) + '”?</b><small>This cannot be undone.</small></div>' +
        '<div class="lib-row-acts"><button class="btn danger" data-act="delete-yes" type="button">Delete</button><button class="btn ghost" data-act="delete-no" type="button">Keep</button></div></div>';
    }
    let acts = '<button class="btn' + (isCur ? ' ghost now' : ' primary') + '" data-act="open" type="button"' + (isCur ? ' disabled' : '') + '>' + (isCur ? 'Now open' : 'Open') + '</button>';
    if (kind === 'own') acts += '<button class="btn ghost" data-act="rename" type="button">Rename</button><button class="btn ghost" data-act="download" type="button">Download</button>';
    if (!rec.book) acts += '<button class="btn ghost" data-act="delete" type="button" title="Delete">✕</button>';
    return '<div class="lib-row song-row' + (isCur ? ' current' : '') + '" data-id="' + esc(rec.id) + '">' +
      '<div class="lib-sw">' + swatch(rec) + '</div><div class="lib-row-text"><b>' + esc(rec.title) + '</b><small>' + esc(metaOf(rec)) + '</small></div>' +
      '<div class="lib-row-acts">' + acts + '</div></div>';
  }
  function rowsHtml() {
    const all = SG.list();
    const shared = all.filter(r => r.received), own = all.filter(r => !r.received);
    const c = SG.current();
    let h = '';
    if (c && c.visiting && VC.app.songOn()) h += '<div class="lib-group"><div class="pick-label">Visiting</div><p class="note">“' + esc(c.title) + '” is here for this visit only. <b>Save my copy</b> (top right) keeps it.</p></div>';
    if (shared.length) h += '<div class="lib-group"><div class="pick-label">Shared with you</div>' + shared.map(r => row(r, 'shared')).join('') + '</div>';
    h += '<div class="lib-group"><div class="pick-label">My song projects</div>' + (own.length ? own.map(r => row(r, 'own')).join('')
      : '<p class="note">None yet. <b>New song project</b> starts one from the pads on screen; the SONG key (bottom left) does too.</p>') + '</div>';
    h += VC.app.note('songs-what', 'A song project keeps what you recorded — its chords and its beat — and plays with the pads on your screen: opening one never changes your chords. A song someone sent you shows the pads it came with until you Save my copy. It saves itself as you go; Undo takes a change back.');
    return h;
  }

  /* ---------------- the buttons ---------------- */
  function open(id) {
    if (!SG.openId(id)) { toast('That song could not be opened'); return; }
    VC.app.showSong();
    VC.app.closeSheet('lib-sheet');
  }
  function click(act, id) {
    const rec = id ? SG.list().find(r => r.id === id) : null;
    if (act === 'open') { open(id); return; }
    if (act === 'rename' && rec) {
      VC.library.askName({ head: 'Rename', value: rec.title, ok: 'Rename', done: t => { if (t && SG.rename(id, t)) { VC.app.songChip(); VC.library.renderSheet(); } } });
      return;
    }
    if (act === 'download' && rec) { download([id], rec.title); return; }
    if (act === 'delete') { confirming = id; VC.library.renderSheet(); return; }
    if (act === 'delete-no') { confirming = null; VC.library.renderSheet(); return; }
    if (act === 'delete-yes') {
      confirming = null;
      const wasOpen = SG.current() && SG.current().id === id;
      if (rec && SG.remove(id)) {
        toast('“' + rec.title + '” is gone');
        if (wasOpen) VC.app.songRemoved();
      }
      VC.library.renderSheet();
    }
  }
  function newSong() {
    VC.library.askName({
      head: 'New song project', value: SG.nextTitle(), ok: 'Make it',
      note: 'It starts with the pads on screen (and their beat, if they have one). Your chord layout stays as it is.',
      done: t => {
        if (!t) return;
        VC.app.newSong(t);
        VC.app.closeSheet('lib-sheet');
        toast(SG.full() ? 'This browser is full — “' + t + '” will not be kept. Download your songs, then delete some.' : '“' + t + '” — press ● to record');   // #10
      }
    });
  }
  /* the song open on screen — none when Song mode is off (a nit: Save as… and Share acted on the song open last) */
  const openNow = () => (VC.app.songOn() ? SG.current() : null);
  function saveAs() {
    const c = openNow();
    if (!c) { toast('Open a song first'); return; }
    VC.library.askName({
      // (#55: a title that already says so is not said twice)
      head: SG.readOnly() ? 'Save my copy' : 'Save as…', value: SG.readOnly() ? (/\(my copy\)$/.test(c.title) ? c.title : c.title + ' (my copy)') : (/\(copy\)$/.test(c.title) ? c.title : c.title + ' (copy)'), ok: 'Save',
      done: t => {
        if (!t) return;
        const theirs = SG.readOnly();
        if (!SG.saveAs(t)) { toast('This browser is full — the copy could not be kept. Download your songs, then delete some.'); return; }   // #10
        VC.app.closeSheet('lib-sheet');
        // Save my copy (2026-12-16): its pads stay on screen, filed as a chord layout of yours by the same name
        if (theirs && VC.app.songCopyKept(t)) { toast('Saved as “' + t + '” — it is yours to change, and its pads are your chord layout “' + t + '”'); return; }
        VC.app.showSong(!theirs); toast('Saved as “' + t + '” — it is yours to change');
      }
    });
  }

  /* ---------------- Share & backup ---------------- */
  function linkFor() { return L.pack(SG.linkData()).then(p => L.urlFor('song', p)); }
  function openShare() {
    const c = openNow(), own = SG.list().filter(r => !r.received);
    $('share-head').textContent = 'Share & backup — song projects';
    $('share-body').innerHTML =
      '<section class="sheet-section"><h3>A link to ' + (c ? '“' + esc(c.title) + '”' : 'a song') + '</h3>' +
        VC.app.note('song-link', 'Anyone who opens it gets this song in their Song projects, as it is now: its chords, its beat and its own pads. They cannot change yours; they can save their own copy.') +
        '<div class="link-row"><input id="share-url" type="text" readonly placeholder="' + (c ? 'Tap Create a link' : 'Open a song first') + '"><button class="btn primary" id="share-make" type="button"' + (c ? '' : ' disabled') + '>Create a link</button></div>' +
        '<p class="note" id="share-status"></p></section>' +
      '<section class="sheet-section"><h3>Backup</h3>' +
        '<div class="sheet-actions left"><button class="btn" id="share-dl-this" type="button"' + (c ? '' : ' disabled') + '>Download this song</button>' +
        '<button class="btn" id="share-dl-all" type="button"' + (own.length ? '' : ' disabled') + '>Download all my songs (' + own.length + ')</button>' +
        '<label class="btn ghost file-btn">Open a file…<input type="file" id="share-file" accept=".json,application/json" hidden></label></div>' +
        '<p class="note" id="share-file-status"></p></section>';
    if (c) $('share-make').addEventListener('click', () => {
      const p = linkFor();
      L.copyLater(p).then(ok => { $('share-status').textContent = ok ? 'Copied. Paste it anywhere.' : 'Select the link and copy it.'; });
      p.then(url => { $('share-url').value = url; $('share-status').textContent = (url.length / 1024).toFixed(1) + ' KB link — the whole song is inside it. Copied.'; });
    });
    $('share-url').addEventListener('focus', e => e.target.select());
    if (c) $('share-dl-this').addEventListener('click', () => download([c.id], c.title));
    $('share-dl-all').addEventListener('click', () => download(own.map(r => r.id), 'My Chordophone songs'));
    $('share-file').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) restore(f); });
    VC.app.openSheet('share-sheet');
  }
  function download(ids, name) {
    const c = SG.current();
    const list = ids.map(id => (c && c.visiting && id === c.id ? null : id)).filter(Boolean);
    let json = list.length ? SG.fileOf(list) : null;
    if (!json && c && c.visiting) {                                 // a visiting song: as it is on screen
      json = Object.assign(window.EVMLibrary.toEnvelope({ id: 'song_' + Date.now(), title: c.title, createdAt: Date.now(), updatedAt: Date.now(), isCustom: true, app: VC.store.APP, kind: 'song', song: SG.song() }, { app: VC.store.APP, kind: 'song' }), { madeOn: VC.store.deviceId() });
    }
    if (!json) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(json, null, 1)], { type: 'application/json' }));
    a.download = String(name || 'songs').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 60) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Downloaded ' + (ids.length === 1 ? '“' + name + '”' : ids.length + ' songs'));
  }
  async function restore(file) {
    const say = t => { const st = $('share-file-status'); if (st) st.textContent = t; toast(t); };
    let json = null;
    try { json = JSON.parse(await file.text()); } catch (e) { say('That file could not be read'); return; }
    const n = SG.restoreFile(json);
    if (n.full) { say('This browser is full — nothing from that file could be kept. Download your songs, then delete some.'); return; }   // #10
    if (!n.ids.length) { say(n.otherApp ? 'That file is from another app — it has no Chordophone songs in it' : 'No Chordophone songs in that file'); return; }
    say('Added ' + n.added + (n.updated ? ', updated ' + n.updated : '') + (n.same ? ', already here ' + n.same : ''));
    if (VC.library) VC.library.renderSheet();
  }

  /* ---------------- a link in (#song=~), from library.js boot ---------------- */
  function incoming(data) {
    if (!data || typeof data !== 'object' || !data.song || typeof data.song !== 'object' || !data.song.board) {
      if (data && Array.isArray(data.tracks)) toast('That is an Ostinato Builder link — bring it in with ▦ on the beat lane, in Song mode');
      else toast('That link opened, but it is not a Chordophone song');
      return false;
    }
    if (!VC.app.songAllowed()) { toast('Song projects open outside a lesson'); return false; }
    let r = null;
    try { r = SG.receive(data, { visiting: !!L.EMBEDDED_ELSEWHERE }); } catch (e) { console.error(e); r = null; }   // #4: never a crash at start-up
    if (!r || r.action === 'blank' || !r.id) { toast('That link holds no song'); return false; }
    VC.app.showSong();
    const t = SG.current().title;
    toast(r.action === 'full' ? 'This browser is full — “' + t + '” is here for this visit only. Download your songs, then delete some.'
      : r.action === 'visiting' ? 'Playing “' + t + '” for this visit'
      : r.action === 'added' ? 'Added “' + t + '” to your Song projects — Save my copy to change it'
      : r.action === 'updated' ? 'Updated “' + t + '” to the newest version'
      : r.action === 'kept' ? 'Opened “' + t + '” — you already have a newer version'
      : 'Opened “' + t + '” from your Song projects');
    return true;
  }

  VC.songLibrary = { rowsHtml, click, openShare, incoming, newSong, saveAs, download };
})();
