/* ==========================================================================
   Song Writer — preview-frame.js
   --------------------------------------------------------------------------
   window.SongWriterPreview (version 1) — the inside of the Library's
   Preview window (js/library-boxes.js, 2026-11-11, the user: "a small
   preview of the score in a floating window. The user can scroll up and
   down, select a note, press play (no count-in), but really just that").

   Only in the Preview's frame (?embed=preview, js/embed.js: the storage
   there is a read-through layer, so nothing here can write the user's
   songs, settings or which song is open). Anywhere else it does nothing.

   The frame is Song Writer itself, in Present mode — the music, not the
   tools: no Edit box, no toolbars, nothing to change — and locked. The
   Present pill keeps only Play (style.css html.preview-embed), and Play
   starts straight in, without a count-in. Tapping a note selects it and
   sounds it, as it does anywhere; Play starts from it. Esc closes the
   window around the frame.

     open(id)       the song filed under that id, read fresh from the library
                    → true, or false when there is no such song
     openLink(url)  a student's #work= link, shown as they had it, held in
                    memory (the Classroom Inbox, 2026-11-29) → promise
     stop()         silence
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EVM_PREVIEW || !window.EVM_STUDIO_EMBED) return;
  const SW = window.SW;
  const S = SW.state;
  const L = SW.library;
  const EMBED = window.EVM_STUDIO_EMBED;

  function quiet() { if (SW.player) SW.player.stop(); }

  /* looked at, never changed (each of these writes to the frame's memory only) */
  function settle() {
    const v = SW.settings.view;
    if (!v.lockScore || v.editOpen || v.showDock) SW.settings.setView({ lockScore: true, editOpen: false, showDock: false });
    if (S.sound) S.sound.countIn = false;
    if (SW.app && !S.present) SW.app.setPresent(true);
  }

  /* recJson (2026-11-22, bug report L25): the window's own copy of the
     record, as JSON. A song that is in this frame's library opens from there;
     one that is not — a song from a link in a page embedded in another site
     is kept in that page's memory only, never stored — is held here for the
     look (library.js holdVisiting: shared, so nothing could save it). */
  function open(id, recJson) {
    if (id === undefined || id === null) return false;
    quiet();
    // the live library: what this frame read earlier may be old by now
    try { EMBED.forget(L.STORAGE_KEY); } catch (e) {}
    let ok = false;
    try { ok = L.loadSongById(String(id)); } catch (e) { console.error('SongWriterPreview.open:', e); }
    if (!ok && typeof recJson === 'string') {
      try {
        L.holdVisiting(String(id), JSON.parse(recJson));
        ok = L.loadSongById(String(id));
      } catch (e) { console.error('SongWriterPreview.open:', e); }
    }
    if (!ok) return false;
    settle();
    const stage = document.getElementById('stage');
    if (stage) stage.scrollTop = 0;
    window.scrollTo(0, 0);
    return true;
  }

  /* A student's work, the way the Classroom Inbox shows it (classroom/inbox.js,
     2026-11-29, the user: "open it in a classroom view … the teacher looks at
     it there, and then clicks back"): the #work= link's song held in this
     frame's memory with the layout they had (settings.js holdLayout), and
     shown here. Nothing is filed in the teacher's library — the question
     Song Writer asks of a #work= link opened on its own is not asked.
     → promise of { ok, title, name } */
  const WORK_ID = 'inbox_student_work';
  async function openLink(url) {
    quiet();
    let raw = null;
    try {
      const u = new URL(String(url), window.location.href);
      raw = new URLSearchParams(u.hash.replace(/^#/, '')).get('work') || u.searchParams.get('work');
    } catch (e) { return { ok: false }; }
    if (!raw || !SW.lessons.readWork) return { ok: false };
    let data = null;
    try { data = await SW.lessons.readWork(raw); } catch (e) { console.error('SongWriterPreview.openLink:', e); }
    if (!data) return { ok: false };
    const r = SW.lessons.workParts(data);
    let ok = false;
    try {
      L.holdVisiting(WORK_ID, Object.assign({}, r.song, { title: r.songTitle, isCustom: true }));
      if (data.layout) SW.settings.holdLayout(data.layout);
      ok = L.loadSongById(WORK_ID);
    } catch (e) { console.error('SongWriterPreview.openLink:', e); }
    if (!ok) return { ok: false };
    settle();
    const stage = document.getElementById('stage');
    if (stage) stage.scrollTop = 0;
    window.scrollTo(0, 0);
    return { ok: true, title: r.songTitle, name: r.name };
  }

  // Esc closes the window around the frame (never Present, which would bring the tools in):
  // the Library's Preview, or the Classroom Inbox's view
  window.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    quiet();
    try {
      const host = window.parent;
      if (host.SW && host.SW.boxes) host.SW.boxes.closePreview();
      else if (host.ClassroomViewer) host.ClassroomViewer.back();
    } catch (err) {}
  }, true);

  settle();
  window.SongWriterPreview = { version: 1, open, openLink, stop: quiet };
})();
