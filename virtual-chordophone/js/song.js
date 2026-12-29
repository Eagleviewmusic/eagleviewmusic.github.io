/* ==========================================================================
   Virtual Chordophone — song.js                                VC.song
   --------------------------------------------------------------------------
   SONG PROJECTS (2026-12-05: Chordophone Song Projects Design/01-SONG-
   PROJECTS-DESIGN.md — the user: "Take all, start"). The model, keeping a
   song, the recorder, and playing a song back. No screen here: the panel is
   song-panel.js, the glue (Song mode, the pads) is app.js.

   RECORD THE CHORDS, NOT JUST THE NOTES (§1). A track keeps
     • THE CHORD LINE — regions { b, d, chord, play } in beats, in order,
       never overlapping: which chord, from when to when, and how it plays
       (a Hold's rhythm, copied — or { strikes: true }, "as played")
     • THE STRIKES you played — { b, d } in song beats, on the track itself:
       the regions are windows that decide which chord each one sounds
   and the NOTES are made from those two every time the song plays (render),
   by the player's own rules, so moving a change keeps the right rhythm: THE
   RHYTHM BELONGS TO THE BAR (a region from beat 1 plays the pattern's beat-1
   notes), and strikes stay where they were played.

   PLAYING A SONG BACK — the same rules as live (player.js):
     • a Hold region plays its rhythm by the bar, sixteenth by sixteenth
     • AT A CHANGE the new chord comes in on its own next note; the old
       chord's notes ring on until then (TAILS) and stop as it comes in
     • a region that comes after a MODIFIER (tie: the same pad, revoice) lets
       the old notes ring as struck, as live
     • AFTER SILENCE a region that starts in the middle of a note sounds it at
       once (a press into silence)
     • a region with nothing after it: what is sounding stops at its end
     • a strike region sounds each strike with its chord, for the strike's
       length; a new strike cuts the one before
     • the bar's-last-sixteenth rule is not here: that stops accidents while
       playing, and a song's changes are where they were heard (or put)

   THE RECORDER listens to the player (player.js onEvent): Holds go down where
   they were heard (the player's cells), Strikes where they were meant (the
   press minus the output latency; Line up the timing is Phase 5). Tape rules
   (the VK's): a take replaces the armed track from where it started (or its
   first pick-up) to where it stopped; an empty take changes nothing; the
   armed track is silent while it records; Undo takes a take back.

   FIXING THE CHORD LINE (Phase 2, §5): every edit is one Undo step, and is
   heard from the next note even while the song plays (D15) — the pump reads
   the song again as it goes.
     • the CHANGE LINE between two chords moves (a sixteenth from either end
       at most); the rhythm stays the bar's, so F moved from beat 2 to beat 1
       plays beat 1's note (your example)
     • a chord MOVES with the strikes it sounds; what it lands on is cut (tape)
     • a FREE EDGE (a gap beside it) stretches or shortens it
     • SPLIT makes two (the right half rings on as the same chord: tie, so it
       sounds the same until one half is changed); JOIN gives the chord before
       this one's time; DELETE makes its time silence (D16) — the strikes stay,
       faint, for the chord before to take if it is stretched over them
     • its CHORD changes (a pad, a change, an inversion) and its RHYTHM, and
       Apply to the whole track
   A drag changes the track live and is one Undo step when it is let go
   (dragStart · dragTo · dragEnd: the track is put back first, so Undo has it
   as it was).

   THE BEAT TRACK (Phase 3, §7): loop blocks { b, o, d, pat } — a frozen copy
   of an Ostinato Builder pass (pats) played round and round from b for d
   beats, starting o beats into the pass (its phase). A new beat lands at the
   playhead's bar and runs to the song's end (8 bars after the end, D11);
   blocks move, pull out (more passes, or a part pass), pull in from the left
   (later inside the pass: the pass keeps its place in the music), split, and
   go; one dropped on another cuts it there. The same edit() / drag API, with
   'beat' for the track.

   THE NOTES (Phase 6, §6): a chord changed in the Notes view is WRITTEN OUT
   — it keeps its own notes (region.notes, song beats; nk = the key they
   were written in, so a new key still moves them) and the region is a
   window over them: moving its line or edges never re-makes them, moving
   the chord takes them along. Back to the chord drops them. A beat block's
   pass can be changed too (setBlockHits): a shared pattern is copied first.

   SONG PROJECTS ON THE SHELF (Phase 4, §9): many songs, always saved (D9);
   a song from a link is read-only until Save my copy; links (#song=~) and
   files (evm-item / evm-bundle) — see "SONG PROJECTS: the shelf" below.

   A SONG RECORD (localStorage virtual_chordophone_songs_v1, an id map; the
   open one: virtual_chordophone_active_song_v1):
     { id, title, createdAt, updatedAt, song: {
         v: 1, title, head (the playhead, beats),
         board: <a chord layout: the pads the song plays with; its key, scale,
                 time and tempo are the song's. Since 2026-12-16 these are the
                 pads on screen — the song takes them (takePads); only a song
                 from someone else shows its own>,
         tracks: [{ id, kind: 'chords', sound, volume, muted, solo,
                    regions: [{ b, d, chord: { spec, voice? }, name, from, play, tie? }],
                    strikes: [{ b, d }] }],
         beat: { volume, muted, blocks: [{ b, o, d, pat }] },
         pats: { <id>: { title, meter, bpm, beats, hits: [{ i, b, g, r, t? }] } } } }
   (header fields too: received, book, derivedFrom — EVMLibrary's)

   API  open() · create(ws, title) · current() · song() · changed() · save(force) · boardChanged(ws) · takePads(ws)
        list() · openId(id) · saveAs(title) · rename(id, t) · remove(id) · receive(data, {visiting})
        linkData() · fileOf(ids) · restoreFile(json) · barsOf(song) · readOnly() · nextTitle()
        addBeat(beat, at) · hasContent() · start() · end() · render() · notesOf(track)
        play(from, rec) · punchIn(from) · stopPlay() · playing() · recording() · endTake(stopBeat)
        take() · undo() · redo() · canUndo() · canRedo() · onChange(fn)
        edit(ti | 'beat', fn, group) · ops.{line, edge, move, split, remove, join, chord, play, rhythmAll}
        beatOps.{move, edge, line, split, remove, add}
        dragStart(ti) · dragTo(fn) · dragEnd(keep) · dragging() · hear(ti, i) · stopHear()
        Phase 5: editAll(fn) · addTrack() · arm(i) · setTrackSound(i, id) · setMix(i|'beat', patch) · clearOrRemove(i)
        ops.{strikeMove, strikeAdd, strikeRemove, writeOut} · quantize(q|null, scope) · hasRaw() · feelFits()
        copyBars(a, z) · pasteBars(clip, at)
        Phase 6: notesFor(ti, i) · ops.{setNotes, unwrite} · setBlockHits(i, hits)
        Phase 7: beatHits(b0, b1, fn) — every beat hit in [b0, b1), for the exports
        minBeat() · maxBeat() · strikesIn(tr, r)
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC = window.VC || {};
  const C = VC.chords, R = VC.rhythm, S = VC.store, PL = VC.player;
  const EVM = window.EVMLibrary;

  const K = { SONGS: 'virtual_chordophone_songs_v1', ACTIVE: 'virtual_chordophone_active_song_v1' };
  const MAX_TRACKS = 4, MAX_BARS = 200, UNDO_MAX = 50;
  const EPS = 1e-6;
  const EARLY = 1 / 8;                // a beat: a strike this much before the take's first beat is that beat (the VK's)
  const num = (x, d) => (typeof x === 'number' && isFinite(x) ? x : d);
  const clone = o => JSON.parse(JSON.stringify(o));
  const mod = (a, n) => ((a % n) + n) % n;
  const meterOf = song => R.meterOf(song.board.meter);
  const near = (a, b) => Math.abs(a - b) < 1e-4;
  const own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);   // never a name Object itself has (toString, __proto__ …)
  /* HOW FAR A SONG REACHES (#5, #58 — 2026-12-07): from its pick-up bar (bar 0) to the end of bar 200; anything kept,
     drawn or played stays inside that, so a bad or hostile file cannot hang the ruler or overflow the stack */
  const lowOf = m => -m.beats, highOf = m => MAX_BARS * m.beats;
  const MAX_REGIONS = 3200, MAX_STRIKES = 6400, MAX_BLOCKS = 400;   // a 16th each, over 200 bars of 4/4 — and twice that for strikes

  /* ================= THE MODEL ================= */
  function blankTrack(n, sound) {
    return { id: 't' + n, kind: 'chords', sound: sound || 'piano', volume: 1, muted: false, solo: false, regions: [], strikes: [] };
  }
  function cleanChord(c) {
    const sp = C.parse(c && c.spec);
    if (!sp) return null;
    const o = { spec: sp };
    const v = C.cleanVoice(c.voice);
    if (v) o.voice = v;
    return o;
  }
  function cleanRegion(r, m) {
    if (!r || typeof r !== 'object') return null;
    const b = num(r.b, NaN);
    let d = num(r.d, NaN);
    if (!isFinite(b) || !(d > EPS) || b < lowOf(m) - EPS || b >= highOf(m) - EPS) return null;
    d = Math.min(d, highOf(m) - b);
    const chord = cleanChord(r.chord);
    if (!chord) return null;
    const o = { b, d, chord, play: r.play && r.play.strikes ? { strikes: true } : { rhythm: R.clean(r.play && r.play.rhythm, m) } };
    if (typeof r.name === 'string' && r.name) o.name = r.name.slice(0, 24);
    if (typeof r.from === 'string' && r.from) o.from = r.from.slice(0, 8);
    if (r.tie) o.tie = true;
    if (isFinite(num(r.qb, NaN))) o.qb = num(r.qb, b);                // where it started before Quantize moved its line (Phase 5)
    // WRITTEN OUT in the Notes view (Phase 6, §6): its own notes { m, b, d } in song beats (the region is a window
    // over them, as the VK's parts are), and the key they were written in (nk) so the song can still transpose (D8)
    if (Array.isArray(r.notes)) {
      const ns = r.notes.filter(n => n && Number.isFinite(n.m) && Number.isFinite(n.b) && Number.isFinite(n.d) && n.d > EPS && n.m >= 12 && n.m <= 120 && n.b >= lowOf(m) - EPS && n.b < highOf(m))
        .map(n => ({ m: Math.round(n.m), b: n.b, d: Math.min(n.d, highOf(m) - n.b) })).sort((x, y) => x.b - y.b || x.m - y.m).slice(0, 2000);
      o.notes = ns;
      o.nk = Math.max(0, Math.min(11, Math.round(num(r.nk, 0))));
    }
    return o;
  }
  function cleanStrike(s, m) {
    if (!s || typeof s !== 'object') return null;
    const b = num(s.b, NaN);
    let d = num(s.d, NaN);
    if (!isFinite(b) || !(d > EPS) || b < lowOf(m) - EPS || b >= highOf(m) - EPS) return null;
    d = Math.min(d, highOf(m) - b);
    const o = { b, d };
    if (Array.isArray(s.n)) { const n = s.n.filter(x => Number.isInteger(x) && x >= 0 && x < 12); if (n.length) o.n = n; }
    const r = num(s.r, NaN);
    if (isFinite(r) && Math.abs(r - b) < highOf(m)) o.r = r;          // where it was played, before Quantize (Phase 5)
    return o;
  }
  function cleanTrack(t, m, i) {
    const o = blankTrack(i + 1, typeof t.sound === 'string' && t.sound ? t.sound.slice(0, 40) : 'piano');
    if (typeof t.id === 'string' && /^t\d{1,3}$/.test(t.id)) o.id = t.id;
    o.volume = Math.max(0, Math.min(1.5, num(t.volume, 1)));
    o.muted = !!t.muted; o.solo = !!t.solo;
    const regs = (Array.isArray(t.regions) ? t.regions.slice(0, MAX_REGIONS) : []).map(r => cleanRegion(r, m)).filter(Boolean).sort((a, b) => a.b - b.b);
    regs.forEach((r, j) => { const nx = regs[j + 1]; if (nx && r.b + r.d > nx.b) r.d = nx.b - r.b; });   // never overlapping
    o.regions = regs.filter(r => r.d > EPS);
    o.strikes = (Array.isArray(t.strikes) ? t.strikes.slice(0, MAX_STRIKES) : []).map(s => cleanStrike(s, m)).filter(Boolean).sort((a, b) => a.b - b.b);
    return o;
  }
  function cleanBlock(k, pats, m) {
    if (!k || typeof k !== 'object' || typeof k.pat !== 'string' || !own(pats, k.pat)) return null;
    const b = num(k.b, NaN);
    let d = num(k.d, NaN);
    if (!isFinite(b) || !(d > EPS) || b < lowOf(m) - EPS || b >= highOf(m) - EPS) return null;
    d = Math.min(d, highOf(m) - b);
    return { b, o: mod(num(k.o, 0), pats[k.pat].beats), d, pat: k.pat };
  }
  function cleanSong(raw) {
    const r = raw && typeof raw === 'object' ? raw : {};
    const board = S.cleanWs(r.board);
    const m = R.meterOf(board.meter);
    const song = {
      v: 1, title: typeof r.title === 'string' && r.title.trim() ? r.title.trim().slice(0, 60) : 'My song',
      head: Math.max(lowOf(m), Math.min(highOf(m), num(r.head, 0))), board, tracks: [], beat: { volume: 1, muted: false, blocks: [] }, pats: {}
    };
    const tr = Array.isArray(r.tracks) ? r.tracks.slice(0, MAX_TRACKS) : [];
    song.tracks = tr.filter(t => t && typeof t === 'object').map((t, i) => cleanTrack(t, m, i));
    if (!song.tracks.length) song.tracks.push(blankTrack(1, board.sound));
    const ids = new Set();
    song.tracks.forEach((t, i) => { if (ids.has(t.id)) t.id = 't' + (100 + i); ids.add(t.id); });   // two tracks never share an id
    if (r.pats && typeof r.pats === 'object') Object.keys(r.pats).filter(id => /^p\d{1,4}$/.test(id)).slice(0, 32).forEach(id => {
      const p = VC.beat.cleanBeat(r.pats[id]);
      if (p) song.pats[id] = p;
    });
    const bt = r.beat && typeof r.beat === 'object' ? r.beat : {};
    song.beat.volume = Math.max(0, Math.min(1.5, num(bt.volume, 1)));
    song.beat.muted = !!bt.muted;
    const blocks = (Array.isArray(bt.blocks) ? bt.blocks.slice(0, MAX_BLOCKS) : []).map(k => cleanBlock(k, song.pats, m)).filter(Boolean).sort((a, b) => a.b - b.b);
    blocks.forEach((k, j) => { const nx = blocks[j + 1]; if (nx && k.b + k.d > nx.b) k.d = nx.b - k.b; });   // never overlapping: one beat at a time
    song.beat.blocks = blocks.filter(k => k.d > EPS);
    song.armed = Math.max(0, Math.min(song.tracks.length - 1, Math.round(num(r.armed, 0))));
    const q = r.quant && typeof r.quant === 'object' ? r.quant : {};
    song.quant = { grid: [4, 8, 16].indexOf(q.grid) !== -1 ? q.grid : 8, feel: ['none', 'swing8', 'swing16', 'triplets'].indexOf(q.feel) !== -1 ? q.feel : 'none' };
    return song;
  }

  /* a new song from the pads on screen: it plays with them (a copy is kept with it), their beat its beat track */
  function fromLayout(ws, title) {
    const board = S.cleanWs(clone(ws));
    const m = R.meterOf(board.meter);
    const song = cleanSong({ title: title || 'My song', board, tracks: [blankTrack(1, board.sound)] });
    if (board.beat) {
      song.pats.p1 = VC.beat.cleanBeat(board.beat);
      song.beat.blocks.push({ b: 0, o: 0, d: 8 * m.beats, pat: 'p1' });     // D11: 8 bars in an empty song
    }
    return song;
  }

  /* ================= SONG PROJECTS: the shelf (Phase 4, §9) =================
     Every song is kept in virtual_chordophone_songs_v1 (an id map); the one open is cur, the one opened last is
     virtual_chordophone_active_song_v1. ALWAYS SAVED (D9): a song keeps itself a moment after every change — no
     sandbox, no Auto-save toggle; Undo covers mistakes. The family's rules (EVMLibrary): updatedAt moves only on
     a real change (stamp); a song from someone else (a link) is filed once (file: no duplicates) and is READ-ONLY
     — nothing is recorded or edited into it, and Save my copy makes it yours; a link opened on another site's
     page is VISITING: played for that visit, never filed. Another tab that saved the same song since it was
     opened here: ours is kept beside it as "Title (copy)", never over it. */
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  /* THE BROWSER IS FULL (#10, 2026-12-07): every write of the shelf says whether it was kept, and full() says so to
     whoever would otherwise report success */
  let full = false;
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); full = false; return true; } catch (e) { full = true; return false; } };
  const FULL = 'This browser is full — the song could not be kept. Download your songs (Library → Share & backup), then delete some.';
  /* { id, title, createdAt, updatedAt, received?, book?, derivedFrom?, visiting?, baseKey, baseAt, baseTitle, song } */
  let cur = null;
  const changeFns = [];
  function onChange(fn) { changeFns.push(fn); }
  function tellChange() { changeFns.forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); }
  const newSongId = () => (EVM && EVM.newId ? EVM.newId('song') : 'song_' + Date.now());
  /* a song's music as a string (EVMLibrary's key): the playhead and the title are not the music */
  function songKey(rec) {
    if (!rec || !rec.song || typeof rec.song !== 'object') return null;
    const s = cleanSong(rec.song);
    return EVM.stableStringify({ board: s.board, tracks: s.tracks, beat: s.beat, pats: s.pats });
  }
  const readOnly = () => !!cur && (!!cur.received || !!cur.visiting);
  const setActive = id => { try { localStorage.setItem(K.ACTIVE, id); } catch (e) {} };

  function loadAll() {
    const raw = read(K.SONGS);
    return raw && typeof raw === 'object' ? raw : {};
  }
  /* every song on this computer, newest first */
  function list() {
    const all = loadAll();
    return Object.keys(all).map(id => all[id]).filter(r => r && typeof r === 'object' && r.song).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
  function adopt(rec, extra) {
    cur = Object.assign({
      id: rec.id, title: rec.title || (rec.song && rec.song.title) || 'My song',
      createdAt: rec.createdAt || Date.now(), updatedAt: rec.updatedAt || rec.createdAt || Date.now(),
      received: !!rec.received, book: rec.book || null, derivedFrom: rec.derivedFrom || null,
      song: cleanSong(rec.song)
    }, extra || {});
    cur.title = String(cur.title).slice(0, 60);
    cur.song.title = cur.title;
    cur.baseKey = songKey(cur);
    cur.baseAt = cur.updatedAt;
    cur.baseTitle = cur.title;
    if (!cur.visiting) setActive(cur.id);
    resetUndo();
    drag = null;                                              // (a drag never carries over into another song)
    rendered = null;
  }
  /* #1 (2026-12-07): BEFORE ANOTHER SONG TAKES THIS ONE'S PLACE (open, new, a copy, a link, delete) — a take that is
     going is kept in THIS song and the song stops; a drag is put back; the Notes view closes. Nothing of this song
     may land in the one that comes next. */
  function settle() {
    if (!cur) return;
    if (VC.songNotes && VC.songNotes.isOpen()) VC.songNotes.close(false);
    if (drag) dragEnd(false);
    stopHear();
    if (!pl && !take) return;
    if (VC.songPanel && VC.songPanel.stopSong) VC.songPanel.stopSong();
    if (take) { const at = PL.beatAt(PL.now()); endTake(at == null ? cur.song.head : at); }
    stopPlay();
  }
  /* the song kept last, or null (a song is made only when Song mode first opens: nothing blank is ever kept) */
  function open() {
    if (cur) return cur.song;
    const all = loadAll();
    let id = null;
    try { id = localStorage.getItem(K.ACTIVE); } catch (e) {}
    const rec = (id && all[id]) || list()[0];
    if (!rec || typeof rec !== 'object' || !rec.song) return null;
    adopt(Object.assign({ id: rec.id || id }, rec));
    return cur.song;
  }
  /* open one from the shelf (what was open keeps itself first) */
  function openId(id) {
    const all = loadAll();
    if (!own(all, id)) return null;
    const rec = all[id];
    if (!rec || !rec.song) return null;
    settle();
    save();
    adopt(Object.assign({}, rec, { id }));
    tellChange();
    return cur.song;
  }
  /* a new song from the pads on screen: a copy of them (it plays with the pads on screen — takePads), and their beat as its beat track */
  function create(ws, title) {
    if (cur) { settle(); save(); }
    const now = Date.now();
    const song = fromLayout(ws, title || nextTitle());
    cur = { id: newSongId(), title: song.title, createdAt: now, updatedAt: now, song, received: false };
    cur.baseKey = null;
    cur.baseAt = 0;
    cur.baseTitle = cur.title;
    setActive(cur.id);
    resetUndo();
    drag = null;
    rendered = null;
    save(true);                                           // (the browser full: full() says so — the caller tells)
    tellChange();
    return song;
  }
  function nextTitle() {
    const used = new Set(list().map(r => r.title));
    if (!used.has('My song')) return 'My song';
    for (let n = 2; n < 999; n++) if (!used.has('My song ' + n)) return 'My song ' + n;
    return 'My song';
  }
  let saveTimer = null;
  function changed() {
    rendered = null;
    clearTimeout(saveTimer);
    saveTimer = readOnly() ? null : setTimeout(save, 400);
    tellChange();
  }
  function record(c) {
    const o = { id: c.id, title: c.title, createdAt: c.createdAt, updatedAt: c.updatedAt, app: S.APP, kind: 'song', isCustom: true, song: c.song };
    if (c.derivedFrom) o.derivedFrom = c.derivedFrom;       // (a copy remembers what it came from — the other-tab copy too)
    return o;
  }
  const headOf = rec => (rec && rec.song && typeof rec.song.head === 'number' ? rec.song.head : 0);
  /* write the song open (force: even when nothing changed — a new one); a read-only one is never written.
     quiet: the caller says it, if it cannot be kept (the browser full). */
  function save(force, quiet) {
    clearTimeout(saveTimer);
    saveTimer = null;                                       // #6: nothing waits to be kept now (hiding the tab writes nothing)
    if (!cur || readOnly()) return false;
    cur.title = cur.song.title = String(cur.song.title || cur.title || 'My song').slice(0, 60);
    const key = songKey(cur);
    const all = loadAll();
    const prev = own(all, cur.id) ? all[cur.id] : null;
    const say = m => { if (!quiet && VC.app) VC.app.toast(m); };
    // nothing new (the armed track counts: #41 — arming a track was never kept)
    if (!force && prev && key === cur.baseKey && prev.title === cur.title && Math.abs(headOf(prev) - cur.song.head) < 1e-6 && (prev.song && prev.song.armed || 0) === (cur.song.armed || 0)) return false;
    // #6 (2026-12-07) — ANOTHER TAB: deleted there, with nothing new here: it stays deleted
    if (!force && !prev && cur.baseAt && key === cur.baseKey) return false;
    const theirs = !force && !!prev && (Number(prev.updatedAt) || 0) > cur.baseAt && songKey(prev) !== cur.baseKey;
    if (theirs && key === cur.baseKey) {
      // changed there, and nothing here but the playhead or the name: theirs is the newer music, and this tab takes it up
      // (a name given here goes onto it). Before, a stale tab filed "(copy)" of its old music, or wrote its music over theirs
      const t = cur.title !== cur.baseTitle ? cur.title : String(prev.title || cur.title).slice(0, 60);
      const was = cur.song;
      cur.song = cleanSong(prev.song);
      cur.song.head = was.head;
      cur.title = cur.song.title = t;
      cur.createdAt = prev.createdAt || cur.createdAt;
      cur.updatedAt = Number(prev.updatedAt) || cur.updatedAt;
      cur.baseKey = songKey(prev); cur.baseAt = cur.updatedAt; cur.baseTitle = String(prev.title || t);
      resetUndo();
      rendered = null;
      if (t !== cur.baseTitle) {
        const next = record(cur);
        EVM.stamp(next, prev, songKey);
        all[cur.id] = next;
        if (!write(K.SONGS, all)) { say(FULL); return false; }
        cur.updatedAt = cur.baseAt = next.updatedAt; cur.baseTitle = t;
      }
      if (VC.app) {
        if (VC.app.songBoardBack) VC.app.songBoardBack(cur.song.board, true);   // its pads are the song's: your chord layout is not written over
        VC.app.toast('“' + cur.title + '” was changed in another tab — that version is here now');
        VC.app.songChip();
      }
      tellChange();
      return true;
    }
    // ANOTHER TAB saved this song since it was opened here, with other music, and this tab changed it too: ours goes
    // beside it as "(copy)", never over it
    if (theirs && key !== songKey(prev)) {
      const id = newSongId();
      cur = Object.assign(cur, { id, title: (cur.title + ' (copy)').slice(0, 60), derivedFrom: cur.id, createdAt: Date.now() });
      cur.song.title = cur.title;
      const copy = EVM.stamp(record(cur), null, songKey);
      all[id] = copy;
      if (!write(K.SONGS, all)) { say(FULL); return false; }
      cur.baseKey = key; cur.baseAt = cur.updatedAt = copy.updatedAt; cur.baseTitle = cur.title;
      setActive(id);
      if (VC.app) { VC.app.toast('It was changed in another tab too: yours is kept as “' + cur.title + '”'); VC.app.songChip(); }
      return true;
    }
    const next = record(cur);
    EVM.stamp(next, prev || null, songKey);
    all[cur.id] = next;
    if (!write(K.SONGS, all)) { say(FULL); return false; }
    if (!prev && cur.baseAt && !force && VC.app) VC.app.toast('“' + cur.title + '” was deleted in another tab — it is kept again, with your changes');
    cur.updatedAt = cur.baseAt = next.updatedAt;
    cur.createdAt = next.createdAt;
    cur.baseKey = key;
    cur.baseTitle = cur.title;
    return true;
  }
  window.addEventListener('beforeunload', () => { if (cur && saveTimer) save(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && cur && saveTimer) save(); });

  /* Save as… / Save my copy: the song open (as it is on screen) under a new name, now yours, and open. Returns null
     when the browser is full (#10): the song open stays open, and nothing is filed. */
  function saveAs(title) {
    if (!cur) return null;
    settle();
    if (!readOnly()) save();
    const was = cur, wasUndo = { undos, redos, shared };
    const from = cur.visiting ? null : cur.id;
    const now = Date.now();
    const song = clone(cur.song);
    song.title = String(title || cur.title).slice(0, 60);
    cur = { id: newSongId(), title: song.title, createdAt: now, updatedAt: now, received: false, song, derivedFrom: from };
    cur.baseKey = null; cur.baseAt = 0; cur.baseTitle = cur.title;
    resetUndo();
    rendered = null;
    if (!save(true, true)) {                              // not kept: as it was
      cur = was; undos = wasUndo.undos; redos = wasUndo.redos; shared = wasUndo.shared;
      rendered = null;
      return null;
    }
    setActive(cur.id);
    tellChange();
    return cur;
  }
  function rename(id, title) {
    const t = String(title || '').trim().slice(0, 60);
    if (!t) return false;
    // the song open: through save(), so a stale tab never writes its old music over a newer one (#6)
    if (cur && cur.id === id && !readOnly()) { cur.title = cur.song.title = t; save(); tellChange(); return !full; }
    const all = loadAll(), rec = own(all, id) ? all[id] : null;
    if (!rec || rec.received) return false;
    rec.title = t;
    if (rec.song) rec.song.title = t;
    rec.updatedAt = Date.now();
    return write(K.SONGS, all);
  }
  /* Delete: gone from the shelf (the app decides what opens instead, if it was the open one) */
  function remove(id) {
    const all = loadAll(), rec = own(all, id) ? all[id] : null;
    if (!rec || rec.book) return false;
    if (cur && cur.id === id) settle();
    delete all[id];
    write(K.SONGS, all);
    if (cur && cur.id === id) {
      clearTimeout(saveTimer);
      saveTimer = null;
      cur = null;
      drag = null;
      try { localStorage.removeItem(K.ACTIVE); } catch (e) {}
    }
    return true;
  }
  /* A SONG FROM A LINK (#song=~): filed once, read-only (EVMLibrary.file — the same id or the same music already
     here is not filed again); returns { action, id } — or visiting (another site's page: played, never filed) —
     or full (#4: the browser could not keep it, so it is played for this visit only) */
  function receive(data, opts) {
    const o = opts || {};
    const title = (typeof data.title === 'string' && data.title.trim() ? data.title.trim() : 'Shared song').slice(0, 60);
    const incoming = { id: typeof data.id === 'string' ? data.id : undefined, title, createdAt: data.createdAt, updatedAt: data.updatedAt, app: S.APP, kind: 'song', isCustom: true, song: cleanSong(data.song) };
    incoming.song.title = title;
    const visit = action => {
      if (cur) { settle(); if (!readOnly()) save(); }
      adopt(Object.assign({}, incoming, { id: 'visiting' }), { visiting: true });
      tellChange();
      return { action, id: 'visiting' };
    };
    if (o.visiting) return visit('visiting');
    const all = loadAll();
    const r = EVM.file(all, incoming, { key: songKey, newId: newSongId, received: true });
    if (r.action === 'blank' || !r.id) return r;
    if ((r.action === 'added' || r.action === 'updated') && !write(K.SONGS, all)) return visit('full');
    if (cur) { settle(); if (!readOnly()) save(); }
    adopt(Object.assign({}, loadAll()[r.id] || all[r.id], { id: r.id }));
    tellChange();
    return r;
  }
  /* what a link carries: the song, and where it came from only when the link holds exactly what is kept */
  function linkData() {
    if (!cur) return null;
    if (!readOnly()) save();
    const p = { v: 1, app: S.APP, kind: 'song', title: cur.title, song: clone(cur.song) };
    const stored = cur.visiting ? null : loadAll()[cur.id];
    return Object.assign(p, EVM.shareHeader(stored || null, songKey, songKey(cur)));
  }
  /* FILES: one song is an evm-item; several, an evm-bundle (the Librarian's own formats) */
  function fileOf(ids) {
    if (cur && !readOnly()) save();
    const all = loadAll();
    const recs = ids.map(id => (own(all, id) ? all[id] : cur && id === cur.id ? record(cur) : null)).filter(Boolean);
    const env = recs.map(r => {
      const e = EVM.toEnvelope(Object.assign({}, r, { isCustom: true }), { app: S.APP, kind: 'song' });
      delete e.book;
      e.received = !!r.received;                            // a song shared with you comes home shared; your own, yours (D5)
      return e;
    });
    const mark = { madeOn: S.deviceId() };                  // D5 (2026-12-07): which browser made this file
    return env.length === 1 ? Object.assign(env[0], mark) : Object.assign({ format: 'evm-bundle', formatVersion: EVM.FORMAT_VERSION, app: S.APP, exportedAt: new Date().toISOString(), items: env }, mark);
  }
  /* OPEN A FILE (D5 — the user, 2026-12-07: "new ids unless mine"). A file made in this browser is a backup coming
     home: each song under its own id (same / updated / kept, as the family's rule says), shared ones still shared. A
     file from anyone else (or made before files said where they came from) is filed as NEW COPIES of yours: it can
     never replace a song already here (#7), and the same music already here is not filed twice. Songs already here
     are never changed by a file that matches them. Returns { added, updated, same, ids, otherApp, full }. */
  function restoreFile(json) {
    const got = EVM.readItems(json, { app: S.APP, looksLike: v => !!(v && typeof v === 'object' && v.song && v.song.board) });
    const items = got.filter(r => r && r.song && typeof r.song === 'object');
    const all = loadAll();
    const mine = S.madeHere(json);
    const n = { added: 0, updated: 0, same: 0, ids: [], otherApp: got.otherApp || 0, full: false };
    // each song's key worked out once (#42: before, every item was compared with every song afresh — 800 songs took 4 s)
    const keys = new WeakMap();
    const keyOf = rec => { if (!rec || typeof rec !== 'object') return null; if (!keys.has(rec)) keys.set(rec, songKey(rec)); return keys.get(rec); };
    items.forEach(r => {
      const t = r.title != null && String(r.title).trim() ? String(r.title).trim() : r.song && typeof r.song.title === 'string' && r.song.title.trim() ? r.song.title.trim() : 'Song';
      const rec = { title: t.slice(0, 60), createdAt: r.createdAt, updatedAt: r.updatedAt, app: S.APP, kind: 'song', isCustom: true, song: cleanSong(r.song) };
      rec.song.title = rec.title;
      if (mine && typeof r.id === 'string') { rec.id = r.id; if (r.received) rec.received = true; }
      const res = EVM.file(all, rec, { key: keyOf, newId: newSongId });
      if (res.action === 'added' && res.record) delete res.record.book;
      if (res.action === 'added') n.added++; else if (res.action === 'updated') n.updated++; else n.same++;
      if (res.id) n.ids.push(res.id);
    });
    if ((n.added || n.updated) && !write(K.SONGS, all)) { n.full = true; n.added = n.updated = 0; n.ids = []; }
    return n;
  }
  /* the song's length in bars, for the shelf */
  function barsOf(song) {
    const m = R.meterOf(song.board.meter);
    let e = 0, s0 = 0;
    song.tracks.forEach(t => { t.regions.forEach(r => { e = Math.max(e, r.b + r.d); s0 = Math.min(s0, r.b); }); t.strikes.forEach(x => { e = Math.max(e, x.b + x.d); }); });
    song.beat.blocks.forEach(k => { e = Math.max(e, k.b + k.d); s0 = Math.min(s0, k.b); });
    return Math.max(0, Math.ceil((e - s0) / m.beats - EPS));
  }

  /* THE PADS CHANGED in Song mode (app.js changed()): they are the song's (D3); the armed track takes their sound
     (the VK's adoptSound: the instrument's sound is the armed track's) and the song plays in their key (D8) */
  function boardChanged(ws) {
    if (!cur) return;
    // #11 (2026-12-07): a song from someone else keeps its pads as they came — the change is refused and put back
    if (readOnly()) {
      const back = cur.song.board;
      setTimeout(() => { if (cur && readOnly() && VC.app && VC.app.songBoardBack) VC.app.songBoardBack(back, true); }, 0);
      if (VC.app) VC.app.toast('This song came from someone else — Save my copy (top right) to change it');
      return;
    }
    const next = S.cleanWs(clone(ws));
    // #8: THE SONG'S PADS ARE IN UNDO — their key, scale, time, tempo, chords, rhythms and changes (their sound is the armed
    // track's: a mixer move, not an edit). A run of quick changes (a tempo slider) is one step.
    const noSound = b => EVM.stableStringify(Object.assign({}, b, { sound: null }));
    if (noSound(next) !== noSound(cur.song.board)) boardUndo();
    cur.song.board = next;
    cur.song.tracks[armed()].sound = next.sound;
    changed();
  }
  /* THE SONG TAKES THE PADS ON SCREEN (the user, 2026-12-16 — D3 reversed: "if I make a custom chord set up and press
     song, all it does is enable the song, it won't change the chords I'm using"). Song mode, a song opened from the
     shelf, a new one: the pads stay, and the song open takes them — key, scale, time, tempo, every pad. Its music is
     kept: chords on the line are key-relative, so they come out in the pads' key. The sound: a track with music in it
     keeps its own (nothing recorded changes instrument) and the pads play it; an empty one takes the pads'.
     One Undo step, so Undo puts the song's own pads back — in the song only: your chord layout waits as you made it
     (2026-12-26, bug 1 — see UNDO: shared). layout: the id of the chord layout they are. Not in a song from someone
     else (read-only). Returns null (nothing taken) or { changed, sound } — sound is what the pads play now. */
  function takePads(ws, layout) {
    if (!cur || readOnly()) return null;
    const next = S.cleanWs(clone(ws));
    const tr = cur.song.tracks[armed()];
    if (tr && (tr.regions.length || tr.strikes.length)) next.sound = tr.sound;
    const same = EVM.stableStringify(next) === EVM.stableStringify(cur.song.board);
    if (!same) {
      pushStep(snapshot());
      lastGroup = null;
      cur.song.board = next;
      if (tr) tr.sound = next.sound;
      changed();
    }
    // from here on the song and the layout are the same pads (the same layout as before, nothing taken: as they were)
    if (!same || shared === Infinity || sharedWith !== layout) shared = undos.length;
    sharedWith = layout;
    return { changed: !same, sound: next.sound };
  }
  /* the song shows its own pads, with your chord layout waiting (app.js padsForSong) */
  function ownPads() { shared = Infinity; }
  let boardAt = 0;
  function boardUndo() {
    if (batching) return;
    const now = Date.now();
    if (lastGroup === 'board' && now - boardAt < 1500) { boardAt = now; return; }
    pushStep(snapshot());
    lastGroup = 'board';
    boardAt = now;
  }
  /* SEVERAL CHANGES AS ONE UNDO STEP (#8): the first beat in an empty song sets its time signature and tempo and puts the
     block in — Undo takes all three back together. fn may change the pads (through app.js) and the song. */
  let batching = false;
  function batch(fn) {
    if (!cur || readOnly() || recording() || drag) return false;
    const before = snapshot(), key = EVM.stableStringify(before);
    batching = true;
    let res;
    try { res = fn(); } finally { batching = false; }
    if (EVM.stableStringify(snapshot()) !== key) {
      pushStep(before);
      lastGroup = null;
      changed();
    }
    return res;
  }
  /* A BEAT BROUGHT IN (Phase 3, §7.1): a loop block at the playhead's bar, running to the song's end (8 bars when
     there is nothing after it, D11); what it lands on is cut. Its pattern is a frozen copy (pats). app.js has
     already checked the time signature (§7.3). Returns the block, or false. */
  function addBeat(raw, at) {
    if (!cur) return false;
    const p = VC.beat.cleanBeat(raw);
    if (!p) return false;
    const m = meterOf(cur.song);
    let n = 1;
    while (cur.song.pats['p' + n]) n++;
    const id = 'p' + n;
    const b = Math.max(minBeat(), Math.floor((at || 0) / m.beats + EPS) * m.beats);
    if (b >= maxBeat() - EPS) return false;               // #58: past bar 200
    let e = end();
    if (e <= b + EPS) e = b + 8 * m.beats;
    const d = Math.min(maxBeat() - b, Math.ceil((e - b) / m.beats - EPS) * m.beats);
    return edit('beat', bt => { cur.song.pats[id] = p; return beatOps.add(bt, { b, o: 0, d, pat: id }); });
  }
  const armed = () => (cur ? Math.max(0, Math.min(cur.song.tracks.length - 1, cur.song.armed || 0)) : 0);   // Phase 5: any track can be armed

  /* ================= WHERE THE SONG IS ================= */
  function contentEnd() {
    if (!cur) return 0;
    let e = 0;
    cur.song.tracks.forEach(t => {
      t.regions.forEach(r => { e = Math.max(e, r.b + r.d); });
      t.strikes.forEach(s => { e = Math.max(e, s.b + s.d); });
    });
    return e;
  }
  /* the song's first beat: 0 is bar 1; a pick-up played in the count-in gives it a bar 0 (the VK's songStart) */
  function start() {
    if (!cur) return 0;
    const m = meterOf(cur.song);
    let s = 0;
    cur.song.tracks.forEach(t => {
      t.regions.forEach(r => { s = Math.min(s, r.b); });
      t.strikes.forEach(x => { s = Math.min(s, x.b); });
    });
    cur.song.beat.blocks.forEach(k => { s = Math.min(s, k.b); });
    return s < 0 ? Math.floor(s / m.beats + EPS) * m.beats : 0;
  }
  function end() {
    if (!cur) return 0;
    let e = contentEnd();
    cur.song.beat.blocks.forEach(k => { e = Math.max(e, k.b + k.d); });
    return e;
  }
  const hasContent = () => !!cur && (contentEnd() > 0 || cur.song.tracks.some(t => t.regions.length || t.strikes.length) || cur.song.beat.blocks.length > 0);

  /* ================= THE NOTES: a track played by the player's own rules ================= */
  let rendered = null;                  // per track: [{ m, b, e, lev, o }] by b (beats); null = to be made again
  const sameChordR = (a, b) => C.sameSpec(a.chord.spec, b.chord.spec) && (a.chord.voice || []).join() === (b.chord.voice || []).join();
  const ringR = r => !r.notes && !r.play.strikes && !!r.play.rhythm && r.play.rhythm.kind === 'held';
  function notesOf(tr) {
    const song = cur.song;
    const m = meterOf(song), per = m.per, B = m.barCells;
    const key = song.board.key;
    const regs = tr.regions;
    const groups = regs.map(() => []);
    const adj = (a, b) => !!a && !!b && near(a.b + a.d, b.b);
    // A TIE (a modifier, the inversion switch, a split) holds only where the chord before is right beside it with the
    // same root and quality — a tie left behind when the chord before was changed to another chord is none (#28)
    const tied = j => j > 0 && !!regs[j].tie && adj(regs[j - 1], regs[j]) && regs[j - 1].chord.spec.root === regs[j].chord.spec.root && regs[j - 1].chord.spec.q === regs[j].chord.spec.q;
    const chainEnd = i => { let j = i; while (j + 1 < regs.length && tied(j + 1)) j++; return j; };
    const midisOf = r => C.midis(r.chord.spec, r.chord.voice, key);
    const levOf = n => (n > 1 ? Math.min(1, 1.15 / Math.sqrt(n)) : 1);
    // the strikes each as-played chord sounds, each with its notes (n: an arpeggio's note, written out)
    const played = regs.map(r => {
      if (r.notes || !r.play.strikes) return null;
      const ms = midisOf(r);
      if (!ms.length) return [];
      const sorted = ms.slice().sort((x, y) => x - y);
      return tr.strikes.filter(x => x.b >= r.b - EPS && x.b < r.b + r.d - EPS).map(x => ({ s: x, list: x.n ? x.n.map(k => sorted[Math.min(k, sorted.length - 1)]) : ms }));
    });
    regs.forEach((r, i) => {
      const ms = midisOf(r);
      if (!ms.length) return;
      const g = groups[i];
      const r0 = r.b, r1 = r.b + r.d;
      const add = (list, b, e) => { const lev = levOf(list.length); list.forEach((x, j) => g.push({ m: x, b, e, lev, o: j })); };
      if (r.notes) {                                                // WRITTEN OUT (Phase 6): its own notes, in its window
        const sh = shiftOf(r.nk, key);
        const inWin = r.notes.filter(n => n.b >= r0 - EPS && n.b < r1 - EPS);
        const at = new Map(), seen = new Map();
        inWin.forEach(n => { const k = Math.round(n.b * 1e5); at.set(k, (at.get(k) || 0) + 1); });
        inWin.forEach(n => {
          // the 6 ms strum counts among the notes that start together (#16: before, along the whole window — up to 42 ms late)
          const k = Math.round(n.b * 1e5), o = seen.get(k) || 0;
          seen.set(k, o + 1);
          g.push({ m: n.m + sh, b: n.b, e: n.b + n.d, lev: levOf(at.get(k) || 1), o: o % 8 });
        });
        return;
      }
      if (r.play.strikes) {                                         // as played: each strike, with this chord
        const last = chainEnd(i);
        (played[i] || []).forEach(({ s: x, list }) => {
          const lev = levOf(list.length);
          list.forEach((m0, o) => {
            // a note rings for its strike's length, until THAT NOTE is struck again (Phase 5: a written-out arpeggio's
            // notes ring over each other; a whole-chord strike cuts the one before, as live) — also in the half of a
            // split chord after this one (#23)
            let e = x.b + x.d;
            search: for (let k = i; k <= last; k++) {
              for (const y of played[k] || []) {
                if (y.s.b <= x.b + EPS) continue;
                if (y.s.b >= e) break search;
                if (y.list.indexOf(m0) !== -1) { e = y.s.b; break search; }
              }
            }
            g.push({ m: m0, b: x.b, e, lev, o });
          });
        });
        return;
      }
      const p = R.pattern(r.play.rhythm, m, ms.length);
      if (p.empty) return;
      if (p.held) {                                                 // a Ring: struck at its start, rings to its end
        if (tied(i) && ringR(regs[i - 1]) && sameChordR(regs[i - 1], r)) return;   // the right half of a split Ring rings on: struck once (#23)
        let e = r1;
        for (let k = i + 1; k < regs.length && tied(k) && ringR(regs[k]) && sameChordR(regs[k - 1], regs[k]); k++) e = regs[k].b + regs[k].d;
        add(ms, r0, e);
        return;
      }
      const rk = { lastRank: -1 };
      const c0 = r0 * per, c1 = r1 * per;
      if (!adj(regs[i - 1], r)) {                                   // after silence: in the middle of a note, it sounds at once
        const at = R.strikeAtOrBefore(p, c0 + EPS);
        if (at && at.cell < c0 - EPS && c0 < at.cell + at.st.len - EPS) add(R.notesOf(ms, at.st, rk), r0, Math.min((at.cell + at.st.ring) / per, Infinity));
      }
      for (let c = Math.ceil(c0 - EPS), guard = 0; c < c1 - EPS && guard < 200000; c++, guard++) {
        const st = p.byCell.get(mod(c, B));
        if (st) add(R.notesOf(ms, st, rk), c / per, (c + st.ring) / per);
      }
    });
    // WHERE EACH CHORD'S SOUND STOPS: at a change, what is sounding rings on until the next chord's first note (tails);
    // after a modifier (tie) the notes before it ring as struck; with nothing after it, it stops at the region's end
    const firstOf = j => { let f = regs[j].b + regs[j].d; groups[j].forEach(x => { if (x.b < f) f = x.b; }); return f; };
    const out = [], lastE = regs.map(() => -Infinity);
    regs.forEach((r, i) => {
      const j = chainEnd(i);
      const cut = adj(regs[j], regs[j + 1]) ? Math.max(regs[j].b + regs[j].d, firstOf(j + 1)) : regs[j].b + regs[j].d;
      groups[i].forEach(x => {
        if (x.e > cut) {
          x.e = cut;
          if (x.e - x.b < 1 / 16) return;                           // cut to a sliver (a strike kept where it was meant, just
        }                                                           // before this note's start): not heard
        if (x.e > x.b + EPS) { x.ri = i; out.push(x); if (x.e > lastE[i]) lastE[i] = x.e; }   // ri: the chord it belongs to
      });
    });
    out.sort((a, b) => a.b - b.b || a.o - b.o);
    // THE RINGING-ON (the panel draws it faint): after a change, until where the chord before stops sounding
    out.tails = regs.map((r, j) => (j > 0 && !tied(j) && adj(regs[j - 1], r) && lastE[j - 1] > r.b + 1e-3 ? Math.min(lastE[j - 1], r.b + r.d) : null));
    return out;
  }
  /* written notes follow the song's key (D8) as the chords do: by the tonic's move (#14 — before, the smallest step, so
     C→G moved them 5 semitones down while the chords went 7 up: an octave apart in 36 of 132 key changes) */
  function shiftOf(nk, key) {
    if (nk == null) return 0;
    return C.tonicMidi(key) - C.tonicMidi(nk);
  }
  function render() {
    if (!cur) return [];
    if (!rendered) rendered = cur.song.tracks.map(notesOf);
    return rendered;
  }

  /* ================= PLAYING IT ================= */
  let pl = null;                        // { from, rec, done: beats laid up to, ids: [{ id, end }], take }
  const playing = () => !!pl;
  const recording = () => !!(pl && pl.rec);
  function lowerBound(list, b) {
    let lo = 0, hi = list.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (list[mid].b < b) lo = mid + 1; else hi = mid; }
    return lo;
  }
  /* D12 + D9 (the user, 2026-12-07): while recording, the LAST beat keeps going past its end — only if the take began
     before it ended (a take after a deliberate gap leaves the beat as it is) */
  const keepsGoing = (k, ki) => !!(pl && pl.rec && take && ki === cur.song.beat.blocks.length - 1 && take.from <= k.b + k.d + EPS);
  /* the beat track's hits in [b0, b1): each block plays its pattern round and round from its phase o. all: a muted beat
     too (the MIDI file has every note, #17) */
  function beatHits(b0, b1, fn, all) {
    const song = cur.song;
    if (song.beat.muted && !all) return;
    const blocks = song.beat.blocks;
    blocks.forEach((k, ki) => {
      const pat = song.pats[k.pat];
      if (!pat || !(pat.beats > 0)) return;
      const kEnd = keepsGoing(k, ki) ? Infinity : k.b + k.d;
      const s = Math.max(b0, k.b), e = Math.min(b1, kEnd);
      if (s >= e - EPS) return;
      const q0 = s - k.b + k.o, q1 = e - k.b + k.o;
      // every pass in the stretch (#17: before, 64 at most — a 1-bar beat had no sound from bar 65 in the MP3, WAV and MIDI)
      for (let pass = Math.floor(q0 / pat.beats), guard = 0; pass * pat.beats < q1 && guard < 100000; pass++, guard++) {
        pat.hits.forEach(h => {
          const q = pass * pat.beats + h.b;
          if (q >= q0 - EPS && q < q1 - EPS) fn(k.b + q - k.o, h);
        });
      }
    });
  }
  /* the player's pump, while the song plays: lay what falls before the horizon (0.14 s ahead) */
  function pump(t, horizon) {
    if (!pl || !cur) return;
    const b1 = PL.beatAt(horizon);
    if (b1 === null || b1 <= pl.done) return;
    const b0 = pl.done;
    const song = cur.song;
    const spb = PL.spb;
    const notes = render();
    const solo = song.tracks.some(x => x.solo);
    song.tracks.forEach((tr, ti) => {
      if (tr.muted || (solo && !tr.solo) || (pl.rec && ti === armed())) return;   // the armed track is silent while it records
      const list = notes[ti];
      if (!pl.started) {                                          // played from the middle of a long note: it sounds from here (#28)
        for (let i = 0; i < list.length && list[i].b < b0 - EPS; i++) {
          const n = list[i];
          if (n.e <= b0 + 1 / 16) continue;
          const at = Math.max(t, PL.timeOf(b0)) + n.o * 0.006, hold = Math.max(0.03, (n.e - b0) * spb);
          pl.ids.push({ id: Audio.schedule('chords', [440 * Math.pow(2, (n.m - 69) / 12)], tr.sound, at, hold, n.lev * tr.volume), end: at + hold + 1 });
        }
      }
      for (let i = lowerBound(list, b0); i < list.length && list[i].b < b1; i++) {
        const n = list[i];
        const at = PL.timeOf(n.b) + n.o * 0.006;
        if (at < t - 0.02) continue;
        const hold = Math.max(0.03, (n.e - n.b) * spb);              // as layNotes: each note its whole length after its 6 ms
        const id = Audio.schedule('chords', [440 * Math.pow(2, (n.m - 69) / 12)], tr.sound, at, hold, n.lev * tr.volume);
        pl.ids.push({ id, end: at + hold + 1 });
      }
    });
    beatHits(b0, b1, (b, h) => {
      const at = PL.timeOf(b);
      if (at >= t - 0.02) PL.hit(at, h.i, h.r, (h.g == null ? 1 : h.g) * song.beat.volume, h.t);
    });
    pl.done = b1;
    pl.started = true;
    // #58: a song is 200 bars at most — a take stops at the end of bar 200
    if (pl.rec && !pl.ending && PL.beatAt(t) >= maxBeat() - EPS) {
      pl.ending = true;
      setTimeout(() => { if (VC.songPanel && recording()) { VC.songPanel.stopSong(); if (VC.app) VC.app.toast('A song can be ' + MAX_BARS + ' bars long — the take stopped at the end of bar ' + MAX_BARS); } }, 0);
    }
    if (pl.ids.length > 400) pl.ids = pl.ids.filter(x => x.end > t);
    // the end of the song: playback stops by itself (a hidden tab has no frames, so the pump looks, not the screen)
    if (!pl.rec && !pl.ending && PL.beatAt(t) > end() + 0.05 && PL.beatAt(t) > pl.from) {
      pl.ending = true;
      setTimeout(() => { if (VC.app && VC.app.songEnded) VC.app.songEnded(); }, 0);
    }
  }
  PL.setSongPump(pump);

  /* start: the panel calls this as the player's song transport starts (VC.player.play({ song: true, … })) */
  function play(from, rec) {
    if (!cur) return;
    stopPlay();
    pl = { from, rec: !!rec, done: from, ids: [], ending: false };
    rendered = null;
    cur.song.tracks.forEach(tr => { if (window.Samples && Samples.isSampled(tr.sound)) Samples.want(tr.sound); });
    if (rec) startTake(from);
  }
  /* ● while it plays: from this beat on, what is played goes on the armed track (no count-in) */
  function punchIn(from) {
    if (!pl || pl.rec) return;
    pl.rec = true;
    startTake(from);
    // A HOLD ALREADY GOING comes into the take from here (#22: before, that stretch was recorded as silence). If the
    // track has the same chord there, it rings on through the punch-in (a tie), as it was heard
    const held = PL.holding ? PL.holding() : [];
    const h = held[held.length - 1];
    const box = h && VC.app && VC.app.boxPlay ? VC.app.boxPlay(h.place) : null;
    if (box && box.chord && box.midis.length) {
      const m = meterOf(cur.song), tr = cur.song.tracks[armed()];
      const under = tr.regions.find(r => r.b < from - EPS && r.b + r.d > from - EPS);
      openRegion(from, { chord: box.chord, place: h.place, key: h.key }, h.ring ? { rhythm: { kind: 'held' } } : { rhythm: R.clean(box.rhythm, m) }, !!under && sameChord(under.chord, box.chord));
    }
    tellChange();
  }
  function stopPlay() {
    if (!pl) return;
    pl.ids.forEach(x => Audio.stop(x.id));
    pl = null;
    take = null;
  }

  /* ================= THE RECORDER ================= */
  let take = null;                      // { from, regions, strikes, open, down: Map key → strike, lat }
  function startTake(from) {
    take = { from, regions: [], strikes: [], open: null, down: new Map(), lat: VC.songTiming ? VC.songTiming.delay() : PL.latency() };   // Line up the timing (Phase 5), else the browser's figure
  }
  const tBeat = t => PL.beatAt(t - take.lat);                // a press, where it was meant
  const cellBeat = c => c / meterOf(cur.song).per;           // a Hold, where the player put it
  const ceilCell = b => { const per = meterOf(cur.song).per; return Math.ceil(b * per - EPS) / per; };
  const sameChord = (a, b) => !!a && !!b && C.sameSpec(a.spec, b.spec) && (a.voice || []).join() === (b.voice || []).join();
  function snap(chord) { return { spec: clone(chord.spec), voice: chord.voice ? chord.voice.slice() : undefined }; }
  function openRegion(b, ev, play, tie) {
    const o = take.open;
    if (o) {
      if (b <= o.b + EPS) take.regions.splice(take.regions.indexOf(o), 1);   // taken over before it was heard
      else o.d = b - o.b;
    }
    // the chord line never overlaps (#21): a chord before that would still be going here ends here
    const lastR = take.regions[take.regions.length - 1];
    if (lastR && lastR.d != null && lastR.b + lastR.d > b + EPS) { if (b <= lastR.b + EPS) take.regions.pop(); else lastR.d = b - lastR.b; }
    const c = ev.chord || {};
    const r = { b, d: null, chord: snap(c), name: c.name || '', from: ev.place, play, key: ev.key };
    if (tie) r.tie = true;
    if (!r.chord.voice) delete r.chord.voice;
    take.regions.push(r);
    take.open = r;
  }
  function closeOpen(b, tk) {
    tk = tk || take;
    const o = tk.open;
    if (!o) return;
    o.d = Math.max(b - o.b, 1 / meterOf(cur.song).per);
    tk.open = null;
  }
  PL.onEvent(ev => {
    if (!take || !pl || !pl.rec || !cur || !PL.songOn) return;   // only while the song's own clock runs
    const m = meterOf(cur.song);
    const first = take.from - m.beats;                       // the count-in bar: a pick-up (earlier than that: its start)
    switch (ev.type) {
      case 'chord': {
        const b = Math.max(first, cellBeat(ev.cell));
        openRegion(b, ev, { rhythm: R.clean(ev.rhythm, m) });
        break;
      }
      case 'ring': {
        let b = Math.max(first, tBeat(ev.t));
        if (b < take.from && b >= take.from - EARLY) b = take.from;
        openRegion(b, ev, { rhythm: { kind: 'held' } });
        break;
      }
      case 'strike': {
        let b = Math.max(first, tBeat(ev.t));
        if (b < take.from && b >= take.from - EARLY) b = take.from;   // a hair early for the first beat: that beat
        const s = { b, d: null };
        take.strikes.push(s);
        take.down.set(ev.key, s);
        const o = take.open;
        if (!(o && o.play.strikes && sameChord(o.chord, ev.chord))) openRegion(b, ev, { strikes: true });
        break;
      }
      case 'lift': {
        const s = take.down.get(ev.key);
        if (!s) return;
        take.down.delete(ev.key);
        s.d = Math.max(1 / 64, tBeat(ev.t) - s.b);
        break;
      }
      case 'off': {
        // a Hold (or Ring) let go ends where it was HEARD to stop, rounded up to the next sixteenth — the timing delay
        // is for Strikes only (#13: before, it ended early by the delay, and ■ could leave a gap)
        const o = take.open;
        if (o && o.key === ev.key) closeOpen(ceilCell(PL.beatAt(ev.t)));
        break;
      }
      case 'revoice': {
        const o = take.open;
        if (!o || o.key !== ev.key || sameChord(o.chord, ev.chord)) return;
        const b = cellBeat(ev.cell);
        if (b <= o.b + EPS) {                                   // changed before it was first heard: it simply IS that chord (#21 —
          o.chord = snap(ev.chord);                             // before: a tied chord that started before it, over the one before)
          if (!o.chord.voice) delete o.chord.voice;
          o.name = (ev.chord && ev.chord.name) || o.name;
          o.play = { rhythm: R.clean(ev.rhythm, m) };
        } else openRegion(b, ev, { rhythm: R.clean(ev.rhythm, m) }, true);
        break;
      }
    }
    tellChange();
  });
  /* what the take holds so far (the panel draws it as it grows): regions with d null are still open */
  const takeNow = () => take;

  /* ■: the take becomes part of the armed track (the panel calls this before the player stops, Holds let go first) */
  function endTake(stopBeat) {
    if (!take || !cur) return false;
    const tk = take;
    take = null;
    const per = meterOf(cur.song).per;
    tk.down.forEach(s => { s.d = Math.max(1 / 64, stopBeat - s.b); });
    tk.strikes.forEach(s => { if (s.d == null) s.d = Math.max(1 / 64, stopBeat - s.b); });
    if (tk.open) {
      const o = tk.open;
      let e = stopBeat;
      if (o.play.strikes) {                                   // as played: to the end of its last strike
        e = o.b + 1 / per;
        tk.strikes.forEach(s => { if (s.b >= o.b - EPS) e = Math.max(e, s.b + s.d); });
      }
      closeOpen(Math.ceil(e * per - EPS) / per, tk);
    }
    // the chord line in order, never overlapping (#21), and inside the song's 200 bars (#58)
    const hi = maxBeat();
    const regs = tk.regions.filter(r => r.d > EPS && r.b < hi - EPS).map(r => { const o = Object.assign({}, r); delete o.key; o.d = Math.min(o.d, hi - o.b); return o; }).sort((x, y) => x.b - y.b);
    regs.forEach((r, j) => { const nx = regs[j + 1]; if (nx && r.b + r.d > nx.b) r.d = nx.b - r.b; });
    for (let j = regs.length - 1; j >= 0; j--) if (!(regs[j].d > EPS)) regs.splice(j, 1);
    tk.strikes = tk.strikes.filter(s => s.b < hi - EPS);
    tk.strikes.forEach(s => { s.d = Math.min(s.d, hi - s.b); });
    stopBeat = Math.min(stopBeat, hi);
    if (!regs.length && !tk.strikes.length) return false;     // an empty take changes nothing
    pushUndo();
    const tr = cur.song.tracks[armed()];
    let a = tk.from, z = stopBeat;
    regs.forEach(r => { a = Math.min(a, r.b); z = Math.max(z, r.b + r.d); });
    tk.strikes.forEach(s => { a = Math.min(a, s.b); z = Math.max(z, s.b + s.d); });
    clearSpan(tr, a, z);                                      // TAPE: the take replaces [a, z)
    tr.regions = tr.regions.concat(regs).sort((x, y) => x.b - y.b);
    tr.strikes = tr.strikes.concat(tk.strikes.map(s => ({ b: s.b, d: s.d }))).sort((x, y) => x.b - y.b);
    tr.sound = cur.song.board.sound;
    // D12: the last beat kept going while recording — it ends at the song's bar line after the take (#27: a bar line
    // of the song, also when the block starts mid-bar). D9: only if the take began before that beat ended
    const blocks = cur.song.beat.blocks;
    const last = blocks[blocks.length - 1];
    if (last && z > last.b + last.d + EPS && tk.from <= last.b + last.d + EPS) {
      const mb = meterOf(cur.song).beats;
      last.d = Math.max(last.d, Math.min(hi, Math.ceil(z / mb - EPS) * mb) - last.b);
    }
    cur.song.head = tk.from;
    changed();
    return true;
  }

  /* TAPE: [a, z) is cleared on a track — a chord that straddles an edge is cut there, the strikes inside go */
  function clearSpan(tr, a, z) {
    const kept = [];
    tr.regions.forEach(r => {
      const re = r.b + r.d;
      if (re <= a + EPS || r.b >= z - EPS) { kept.push(r); return; }
      if (r.b < a - EPS) kept.push(notesIn(Object.assign(clone(r), { d: a - r.b }), -Infinity, a));
      if (re > z + EPS) { const x = notesIn(Object.assign(clone(r), { b: z, d: re - z }), z, Infinity); delete x.tie; delete x.qb; kept.push(x); }   // (its start moved: no Quantize line to go back to, #20)
    });
    tr.regions = kept;
    tr.strikes = tr.strikes.filter(s => s.b < a - EPS || s.b >= z - EPS);
  }
  /* a written-out region's notes, only those starting in [lo, hi) */
  function notesIn(r, lo, hi) {
    if (r.notes) r.notes = r.notes.filter(n => n.b >= lo - EPS && n.b < hi - EPS);
    return r;
  }

  /* ================= FIXING THE CHORD LINE (Phase 2, §5) ================= */
  const cellOf = () => 1 / meterOf(cur.song).per;           // a sixteenth (a cell): the shortest a chord can be
  const minBeat = () => (cur ? Math.min(start(), -meterOf(cur.song).beats) : 0);   // as early as a pick-up bar
  const maxBeat = () => (cur ? MAX_BARS * meterOf(cur.song).beats : 0);
  const strikesIn = (tr, r) => tr.strikes.filter(s => s.b >= r.b - EPS && s.b < r.b + r.d - EPS);
  /* in order, never overlapping, nothing shorter than a hair */
  function tidy(tr) {
    tr.regions.sort((a, b) => a.b - b.b);
    tr.regions.forEach((r, j) => { const nx = tr.regions[j + 1]; if (nx && r.b + r.d > nx.b) r.d = nx.b - r.b; });
    tr.regions = tr.regions.filter(r => r.d > EPS);
    tr.strikes.sort((a, b) => a.b - b.b);
  }
  /* THE EDITS: each takes a track and changes it (false = nothing to do, nothing changed). The panel finds the
     chord by its index on the track as it is now. */
  const ops = {
    /* the change line before chord j, to beat b: it stops a sixteenth short of either end (§5.1) */
    line(tr, j, b) {
      const a = tr.regions[j - 1], r = tr.regions[j];
      if (!a || !r || !near(a.b + a.d, r.b)) return false;
      const c = cellOf(), e = r.b + r.d;
      b = Math.max(a.b + c, Math.min(e - c, b));
      a.d = b - a.b; r.b = b; r.d = e - b;
      delete r.qb;
      return r;
    },
    /* a free edge (l / r) to beat b: up to the chord beside it, a sixteenth long at least */
    edge(tr, i, side, b) {
      const r = tr.regions[i];
      if (!r) return false;
      const c = cellOf(), pv = tr.regions[i - 1], nx = tr.regions[i + 1], e = r.b + r.d;
      if (side === 'l') { b = Math.max(pv ? pv.b + pv.d : minBeat(), Math.min(e - c, b)); r.b = b; r.d = e - b; delete r.qb; }
      else { b = Math.min(nx ? nx.b : maxBeat(), Math.max(r.b + c, b)); r.d = b - r.b; }
      return r;
    },
    /* the chord, with the strikes it sounds (as played), to start at b; what it lands on is cut (the tape rule) */
    move(tr, i, b) {
      const r = tr.regions[i];
      if (!r) return false;
      b = Math.max(minBeat(), Math.min(maxBeat() - r.d, b));
      const mine = r.play.strikes ? strikesIn(tr, r) : [];
      const dB = b - r.b;
      tr.regions.splice(i, 1);
      tr.strikes = tr.strikes.filter(s => mine.indexOf(s) === -1);
      clearSpan(tr, b, b + r.d);
      const x = Object.assign(clone(r), { b });
      delete x.tie;                                         // away from the chord it rang on from
      if (x.qb != null) x.qb += dB;                         // its as-played start goes with it (#20)
      if (x.notes) x.notes.forEach(n => { n.b += dB; });   // its written notes go with it
      tr.regions.push(x);
      // its strikes, with where they were played (#20: before, Quantize or Back as played put them back in the old place)
      tr.strikes = tr.strikes.concat(mine.map(s => Object.assign(clone(s), { b: s.b + dB }, s.r != null ? { r: s.r + dB } : {})));
      return x;
    },
    /* two chords where there was one: the right half rings on as the same chord (tie), so nothing sounds different
       until one half is changed — a Hold's; an as-played chord's strikes simply carry on */
    split(tr, i, b) {
      const r = tr.regions[i], c = cellOf();
      if (!r || b < r.b + c - EPS || b > r.b + r.d - c + EPS) return false;
      const x = Object.assign(clone(r), { b, d: r.b + r.d - b });
      // the right half rings on as the same chord (a tie), whatever it plays — a Ring is not struck again, written notes and
      // strikes ring across the split (#23); it never had the start Quantize moved (#20)
      x.tie = true;
      delete x.qb;
      r.d = b - r.b;
      if (r.notes) { notesIn(x, b, Infinity); notesIn(r, -Infinity, b); }
      tr.regions.splice(i + 1, 0, x);
      return x;
    },
    /* Delete: its time becomes silence (D16); the strikes under it stay, faint */
    remove(tr, i) { if (!tr.regions[i]) return false; tr.regions.splice(i, 1); },
    /* Join with the chord before: that chord takes this one's time */
    join(tr, i) {
      const r = tr.regions[i], pv = tr.regions[i - 1];
      if (!r || !pv) return false;
      if (pv.notes) {                                       // a written chord before: this one's notes, as they sound, join its own
        const sh = shiftOf(pv.nk, cur.song.board.key);
        notesOf(tr).filter(n => n.ri === i).forEach(n => pv.notes.push({ m: n.m - sh, b: n.b, d: Math.max(1 / 64, n.e - n.b) }));   // as the song plays them (#15)
        pv.notes.sort((x, y) => x.b - y.b || x.m - y.m);
      }
      pv.d = r.b + r.d - pv.b;
      tr.regions.splice(i, 1);
      return pv;
    },
    /* another chord, its rhythm unchanged (§5.3); a different pad's chord is a change of its own (no tie) */
    chord(tr, i, x) {
      const r = tr.regions[i], ch = x && cleanChord(x.chord);
      if (!r || !ch) return false;
      r.chord = ch;
      if (x.name) r.name = String(x.name).slice(0, 24);
      if (x.from) r.from = String(x.from).slice(0, 8);
      if (x.untie) delete r.tie;
    },
    /* how it plays: a rhythm ({ rhythm }), or as played ({ strikes: true }) */
    play(tr, i, p) {
      const r = tr.regions[i];
      if (!r) return false;
      r.play = p && p.strikes ? { strikes: true } : { rhythm: R.clean(p && p.rhythm, meterOf(cur.song)) };
    },
    /* Apply to the whole track: every Hold chord on it plays this rhythm (as-played ones keep their strikes) */
    rhythmAll(tr, rhythm) {
      const rr = R.clean(rhythm, meterOf(cur.song));
      let n = 0;
      tr.regions.forEach(r => { if (!r.play.strikes) { r.play = { rhythm: clone(rr) }; n++; } });
      return n ? n : false;
    }
  };
  /* ================= THE BEAT TRACK'S LOOP BLOCKS (Phase 3, §7.2 — the Studio's D18) =================
     A block { b, o, d, pat } plays its pattern round and round from b for d beats, starting o beats into the pass
     (its PHASE): the pass keeps its place in the music, so pulling the left end in starts it later inside the pass. */
  const passOf = k => { const p = cur.song.pats[k.pat]; return p ? p.beats : 1; };
  /* TAPE for blocks: [a, z) is cleared — a block that straddles an edge is cut there and keeps its place in the pass */
  function clearBlocks(bt, a, z) {
    const kept = [];
    bt.blocks.forEach(k => {
      const e = k.b + k.d;
      if (e <= a + EPS || k.b >= z - EPS) { kept.push(k); return; }
      if (k.b < a - EPS) kept.push(Object.assign(clone(k), { d: a - k.b }));
      if (e > z + EPS) kept.push(Object.assign(clone(k), { b: z, o: mod(k.o + z - k.b, passOf(k)), d: e - z }));
    });
    bt.blocks = kept;
  }
  function tidyBeat(bt) {
    bt.blocks.sort((a, b) => a.b - b.b);
    bt.blocks.forEach((k, j) => { const nx = bt.blocks[j + 1]; if (nx && k.b + k.d > nx.b) k.d = nx.b - k.b; });
    bt.blocks = bt.blocks.filter(k => k.d > EPS);
  }
  /* a pattern no block plays any more is let go (only when an edit is kept: Undo has it) */
  function prunePats() {
    const used = new Set(cur.song.beat.blocks.map(k => k.pat));
    Object.keys(cur.song.pats).forEach(id => { if (!used.has(id)) delete cur.song.pats[id]; });
  }
  const beatOps = {
    /* the block to start at b; what it lands on is cut */
    move(bt, i, b) {
      const k = bt.blocks[i];
      if (!k) return false;
      b = Math.max(minBeat(), Math.min(maxBeat() - k.d, b));
      bt.blocks.splice(i, 1);
      clearBlocks(bt, b, b + k.d);
      const x = Object.assign(clone(k), { b });
      bt.blocks.push(x);
      return x;
    },
    /* an end, to b: the right end = more passes or fewer (a part pass is fine); the left end = it starts later or
       sooner inside the pass. Up to the block beside it; a sixteenth long at least */
    edge(bt, i, side, b) {
      const k = bt.blocks[i];
      if (!k) return false;
      const c = cellOf(), pv = bt.blocks[i - 1], nx = bt.blocks[i + 1], e = k.b + k.d;
      if (side === 'l') {
        b = Math.max(pv ? pv.b + pv.d : minBeat(), Math.min(e - c, b));
        k.o = mod(k.o + (b - k.b), passOf(k));
        k.d = e - b; k.b = b;
      } else {
        b = Math.min(nx ? nx.b : maxBeat(), Math.max(k.b + c, b));
        k.d = b - k.b;
      }
      return k;
    },
    /* where one beat hands over to the next (two blocks side by side): both ends move together */
    line(bt, j, b) {
      const a = bt.blocks[j - 1], k = bt.blocks[j];
      if (!a || !k || !near(a.b + a.d, k.b)) return false;
      const c = cellOf(), e = k.b + k.d;
      b = Math.max(a.b + c, Math.min(e - c, b));
      a.d = b - a.b;
      k.o = mod(k.o + (b - k.b), passOf(k));
      k.d = e - b; k.b = b;
      return k;
    },
    /* ✂: two blocks, each keeping its place in the pass */
    split(bt, i, b) {
      const k = bt.blocks[i], c = cellOf();
      if (!k || b < k.b + c - EPS || b > k.b + k.d - c + EPS) return false;
      const x = Object.assign(clone(k), { b, o: mod(k.o + b - k.b, passOf(k)), d: k.b + k.d - b });
      k.d = b - k.b;
      bt.blocks.splice(i + 1, 0, x);
      return x;
    },
    remove(bt, i) { if (!bt.blocks[i]) return false; bt.blocks.splice(i, 1); },
    add(bt, k) { clearBlocks(bt, k.b, k.b + k.d); bt.blocks.push(k); return k; }
  };

  /* one edit = one Undo step (edits in the same group — a rhythm sheet left open — make one step between them).
     ti: a chord track's index, or 'beat' (the beat track: its blocks; fn may add a pattern) */
  const partOf = ti => (ti === 'beat' ? cur.song.beat : cur.song.tracks[ti]);
  const tidyPart = (ti, x) => (ti === 'beat' ? tidyBeat(x) : tidy(x));
  let lastGroup = null;
  function edit(ti, fn, group) {
    if (!cur || recording() || drag || readOnly()) return false;
    const tr = partOf(ti);
    if (!tr) return false;
    const before = snapshot();
    const res = fn(tr);
    if (res === false) return false;
    if (!batching && !(group && group === lastGroup)) pushStep(before);
    redos = [];
    lastGroup = group || null;
    tidyPart(ti, tr);
    if (ti === 'beat') prunePats();
    changed();
    return res === undefined ? true : res;
  }
  /* A DRAG: the track as it was is kept; every move makes it again from that (so a drag never piles up), and
     letting go keeps it as one Undo step — or puts it back */
  let drag = null;
  function dragStart(ti) {
    if (!cur || recording() || readOnly() || !partOf(ti)) return false;
    drag = { ti, orig: clone(partOf(ti)), before: snapshot() };
    return true;
  }
  function setPart(ti, x) { if (ti === 'beat') cur.song.beat = x; else cur.song.tracks[ti] = x; }
  function dragTo(fn) {
    if (!drag) return null;
    const tr = clone(drag.orig);
    const res = fn(tr);
    tidyPart(drag.ti, tr);
    setPart(drag.ti, tr);
    rendered = null;
    tellChange();
    return res;
  }
  function dragEnd(keep) {
    if (!drag) return false;
    const d = drag;
    drag = null;
    if (keep && JSON.stringify(partOf(d.ti)) !== JSON.stringify(d.orig)) {
      pushStep(d.before);
      lastGroup = null;
      if (d.ti === 'beat') prunePats();
      changed();
      return true;
    }
    setPart(d.ti, d.orig);
    rendered = null;
    tellChange();
    return false;
  }

  /* ================= MORE TRACKS, THE STRIKES, QUANTIZE, COPY/PASTE (Phase 5 — §8, §5.4, §5.5) ================= */
  /* one Undo step over the whole song (Quantize "the whole song", Paste) */
  function editAll(fn) {
    if (!cur || recording() || drag || readOnly()) return false;
    const before = snapshot();
    const res = fn(cur.song);
    if (res === false) return false;
    pushStep(before);
    lastGroup = null;
    cur.song.tracks.forEach(tidy);
    tidyBeat(cur.song.beat);
    prunePats();
    changed();
    return res === undefined ? true : res;
  }
  /* TRACKS (§8): up to 4. The ARMED one takes what is played, and its sound is the pads' (the VK's adoptSound: the
     armed track's sound comes to the instrument, never the other way) */
  const canChange = () => !!cur && !readOnly() && !recording();
  function addTrack() {
    if (!canChange() || cur.song.tracks.length >= MAX_TRACKS) return false;
    pushUndo();
    const used = new Set(cur.song.tracks.map(t => t.id));
    let n = 1;
    while (used.has('t' + n)) n++;
    cur.song.tracks.push(blankTrack(n, cur.song.board.sound));
    cur.song.armed = cur.song.tracks.length - 1;
    changed();
    return cur.song.armed;
  }
  function arm(i) {
    if (!cur || recording() || !cur.song.tracks[i]) return null;
    cur.song.armed = i;
    changed();
    return cur.song.tracks[i].sound;
  }
  function setTrackSound(i, id) {
    if (!cur || readOnly() || !cur.song.tracks[i] || !id) return false;   // #11: a song kept as it came keeps its sounds
    cur.song.tracks[i].sound = String(id).slice(0, 40);
    changed();
    return i === armed();
  }
  /* M · S · volume (no Undo: a mixer is moved, not edited); i: a track, or 'beat' */
  function setMix(i, patch, quiet) {
    if (!cur) return;
    const t = i === 'beat' ? cur.song.beat : cur.song.tracks[i];
    if (!t) return;
    if ('muted' in patch) t.muted = !!patch.muted;
    if ('solo' in patch && i !== 'beat') t.solo = !!patch.solo;
    if ('volume' in patch) t.volume = Math.max(0, Math.min(1.5, +patch.volume || 0));
    if (quiet) { clearTimeout(saveTimer); if (!readOnly()) saveTimer = setTimeout(save, 400); return; }   // a fader as it moves: heard at once, drawn later
    changed();
  }
  /* the head's bin (the VK's rule): a track with music is cleared; an empty one goes (never the last) */
  function clearOrRemove(i) {
    if (!canChange() || !cur.song.tracks[i]) return false;
    const t = cur.song.tracks[i];
    if (t.regions.length || t.strikes.length) {
      pushUndo();
      t.regions = []; t.strikes = [];
      changed();
      return 'cleared';
    }
    if (cur.song.tracks.length < 2) return false;
    pushUndo();
    cur.song.tracks.splice(i, 1);
    if (cur.song.armed >= cur.song.tracks.length || cur.song.armed > i) cur.song.armed = Math.max(0, cur.song.armed - 1);
    changed();
    return 'removed';
  }

  /* STRIKES (§5.4): a strike moved by hand is where it is now (it forgets where it was played: Quantize starts from here) */
  ops.strikeMove = (tr, k, b) => {
    const st = tr.strikes[k];
    if (!st) return false;
    st.b = Math.max(minBeat(), Math.min(maxBeat(), b));
    delete st.r;
    return st;
  };
  ops.strikeAdd = (tr, b, d) => {
    if (b >= maxBeat() - EPS) return false;                 // #58: inside the song's 200 bars
    const st = { b: Math.max(minBeat(), b), d: Math.min(d || 0.5, maxBeat() - b) };
    tr.strikes.push(st);
    return st;
  };
  ops.strikeRemove = (tr, k) => { if (!tr.strikes[k]) return false; tr.strikes.splice(k, 1); };
  /* WRITE IT OUT AS STRIKES: a Hold chord's rhythm becomes strikes you can move one by one — each with the notes it
     played (n: an arpeggio's note), made by the same rules that play it */
  ops.writeOut = (tr, i) => {
    const r = tr.regions[i];
    if (!r || r.play.strikes || r.notes) return false;
    const notes = notesOf(tr).filter(n => n.ri === i);           // as the song plays it, with the chords around it (#15)
    const ms = C.midis(r.chord.spec, r.chord.voice, cur.song.board.key).slice().sort((a, b) => a - b);
    const by = new Map();
    notes.forEach(n => {
      const k = Math.round(n.b * 1e5);
      let g = by.get(k);
      if (!g) by.set(k, g = { b: n.b, e: n.e, ranks: [] });
      g.e = Math.max(g.e, n.e);
      const rk = ms.indexOf(n.m);
      if (rk !== -1 && g.ranks.indexOf(rk) === -1) g.ranks.push(rk);
    });
    tr.strikes = tr.strikes.filter(x => !(x.b >= r.b - EPS && x.b < r.b + r.d - EPS));   // what was under it: replaced
    by.forEach(g => {
      const st = { b: g.b, d: Math.max(1 / 64, g.e - g.b) };
      if (g.ranks.length && g.ranks.length < ms.length) st.n = g.ranks.sort((a, b) => a - b);
      tr.strikes.push(st);
    });
    r.play = { strikes: true };
    return r;
  };

  /* QUANTIZE (§5.5 — the VK's): strikes' starts onto the nearest point of a rhythm — quarter, 8th or 16th notes,
     straight, swung, or with triplets; lengths kept. Always from where they were PLAYED (r), so changing your mind
     never compounds. A change line that sat on a chord's first strike moves with it. A RING's start is a press too (D2,
     2026-12-07): it snaps, and goes back. Hold chords are on the grid already: left alone. In compound time (6/8) the beat goes in threes, and swing and triplets do not apply. */
  function feelFits(grid, feel, m) {
    if (m.compound) return feel === 'none';
    if (feel === 'swing8') return grid >= 8;
    if (feel === 'swing16') return grid >= 16;
    return true;
  }
  function gridPoints(q, m) {
    const feel = feelFits(q.grid, q.feel, m) ? q.feel : 'none';
    if (m.compound) return { cell: 1, at: q.grid === 4 ? [0] : q.grid === 8 ? [0, 1 / 3, 2 / 3] : [0, 1 / 6, 1 / 3, 1 / 2, 2 / 3, 5 / 6] };
    if (q.grid === 4) return feel === 'triplets' ? { cell: 2, at: [0, 2 / 3, 1, 4 / 3] } : { cell: 1, at: [0] };
    if (q.grid === 8) return { cell: 1, at: { none: [0, 1 / 2], swing8: [0, 2 / 3], triplets: [0, 1 / 3, 1 / 2, 2 / 3] }[feel] };
    return { cell: 1, at: { none: [0, 1 / 4, 1 / 2, 3 / 4], swing8: [0, 1 / 3, 2 / 3, 5 / 6], swing16: [0, 1 / 3, 1 / 2, 5 / 6], triplets: [0, 1 / 6, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 5 / 6] }[feel] };
  }
  function snapper(q, m) {
    const g = gridPoints(q, m);
    return t => {
      const c0 = Math.floor(t / g.cell) * g.cell;
      let best = c0 + g.cell, gap = Math.abs(t - best);
      g.at.forEach(a => { const d = Math.abs(t - c0 - a); if (d < gap) { gap = d; best = c0 + a; } });
      return Math.round(best * 1e6) / 1e6;
    };
  }
  /* q: { grid, feel } (null = back as played); scope: null (the whole song) or { ti, b } (the chord starting at b) */
  function quantize(q, scope) {
    if (!cur) return false;
    const m = meterOf(cur.song);
    const snap = q ? snapper(q, m) : null;
    if (q) cur.song.quant = { grid: q.grid, feel: q.feel };
    let moved = 0;
    const res = editAll(song => {
      song.tracks.forEach((tr, ti) => {
        if (scope && scope.ti !== ti) return;
        const win = scope ? tr.regions.find(r => near(r.b, scope.b)) : null;
        if (scope && !win) return;
        const inWin = x => !win || (x.b >= win.b - EPS && x.b < win.b + win.d - EPS);
        // the change lines sitting on a chord's first strike (before anything moves) — or, going back as played,
        // the ones Quantize moved (qb: where each started)
        const lines = [];
        tr.regions.forEach((r, i) => {
          // a RING starts where it was pressed, as a Strike does (D2, 2026-12-07): its start snaps too (not a split's right half)
          const ring = ringR(r) && !r.tie;
          if (!(r.play.strikes || ring) || (win && r !== win)) return;
          if (!snap) { if (r.qb != null) lines.push({ i, to: r.qb }); return; }
          if (ring) { const raw = r.qb != null ? r.qb : r.b; lines.push({ i, to: snap(raw), qb: raw }); return; }
          const first = tr.strikes.find(x => x.b >= r.b - 1e-3 && x.b < r.b + r.d - EPS);
          if (first && Math.abs(first.b - r.b) < 1e-3) lines.push({ i, st: first, qb: r.qb != null ? r.qb : r.b });
        });
        tr.strikes.forEach(x => {
          if (!inWin(x)) return;
          const raw = x.r != null ? x.r : x.b;
          const nb = snap ? snap(raw) : raw;
          if (snap) x.r = raw; else delete x.r;
          if (Math.abs(nb - x.b) > 1e-6) moved++;
          x.b = nb;
        });
        lines.forEach(({ i, st, to, qb }) => {
          const r = tr.regions[i], nb = st ? st.b : to;
          if (!r) return;
          if (Math.abs(nb - r.b) > 1e-6) {
            const pv = tr.regions[i - 1];
            if (pv && near(pv.b + pv.d, r.b)) ops.line(tr, i, nb); else ops.edge(tr, i, 'l', nb);
            moved++;
          }
          if (snap) tr.regions[i].qb = qb; else delete tr.regions[i].qb;    // (the line ops forget it; it is kept here)
        });
      });
      return moved ? true : false;
    });
    return res ? moved : 0;
  }
  const hasRaw = () => !!cur && cur.song.tracks.some(t => t.strikes.some(x => x.r != null && Math.abs(x.r - x.b) > 1e-6) || t.regions.some(r => r.qb != null && Math.abs(r.qb - r.b) > 1e-6));

  /* COPY / PASTE BARS (§5.3): every track and the beat, [a, z) — pasted at a bar, it replaces what is there (tape) */
  function copyBars(a, z) {
    if (!cur || !(z > a)) return null;
    const cut = (r, extra) => {
      const b = Math.max(a, r.b), e = Math.min(z, r.b + r.d);
      if (e <= b + EPS) return null;
      const x = Object.assign(clone(r), { b: b - a, d: e - b }, extra ? extra(r, b) : {});
      if (b > r.b + EPS) { delete x.tie; delete x.qb; }
      else if (x.qb != null) x.qb -= a;                      // (#20: in the clip's beats, as its start is)
      if (x.notes) x.notes = x.notes.filter(n => n.b >= b - EPS && n.b < e - EPS).map(n => Object.assign(n, { b: n.b - a }));
      return x;
    };
    const clip = { len: z - a, meter: meterOf(cur.song).id, tracks: [], blocks: [], pats: {} };
    cur.song.tracks.forEach(tr => {
      clip.tracks.push({
        regions: tr.regions.map(r => cut(r)).filter(Boolean),
        strikes: tr.strikes.filter(x => x.b >= a - EPS && x.b < z - EPS).map(x => Object.assign(clone(x), { b: x.b - a }, x.r != null ? { r: x.r - a } : {}))
      });
    });
    cur.song.beat.blocks.forEach(k => {
      const x = cut(k, (r, b) => ({ o: mod(k.o + b - k.b, passOf(k)) }));
      if (x) { clip.blocks.push(x); clip.pats[k.pat] = clone(cur.song.pats[k.pat]); }
    });
    return clip;
  }
  function pasteBars(clip, at) {
    if (!clip || (clip.meter && clip.meter !== meterOf(cur.song).id)) return false;   // #25: bars in another time signature are refused
    if (at + clip.len > maxBeat() + EPS) return false;                                  // #58: past bar 200
    return editAll(song => {
      const z = at + clip.len;
      clip.tracks.forEach((ct, ti) => {
        const tr = song.tracks[ti];
        if (!tr) return;
        clearSpan(tr, at, z);
        ct.regions.forEach(r => { const x = Object.assign(clone(r), { b: r.b + at }); if (x.qb != null) x.qb += at; if (x.notes) x.notes.forEach(n => { n.b += at; }); tr.regions.push(x); });
        ct.strikes.forEach(x => tr.strikes.push(Object.assign(clone(x), { b: x.b + at }, x.r != null ? { r: x.r + at } : {})));
      });
      clearBlocks(song.beat, at, z);
      const ids = {};
      Object.keys(clip.pats).forEach(id => {
        const same = Object.keys(song.pats).find(k => EVM.stableStringify(song.pats[k]) === EVM.stableStringify(clip.pats[id]));
        if (same) { ids[id] = same; return; }
        let n = 1;
        while (song.pats['p' + n]) n++;
        song.pats['p' + n] = clone(clip.pats[id]);
        ids[id] = 'p' + n;
      });
      clip.blocks.forEach(k => song.beat.blocks.push(Object.assign(clone(k), { b: k.b + at, pat: ids[k.pat] || k.pat })));
    });
  }

  /* ================= THE NOTES VIEW AND THE DRUM EDITOR (Phase 6 — §6, §7.2) ================= */
  /* what a chord plays, as notes the Notes view can change: its written notes, or what it makes now (by the same
     rules that play it), in the song's key, in song beats */
  function notesFor(ti, i) {
    const tr = cur && cur.song.tracks[ti], r = tr && tr.regions[i];
    if (!r) return [];
    if (r.notes) { const sh = shiftOf(r.nk, cur.song.board.key); return r.notes.map(n => ({ m: n.m + sh, b: n.b, d: n.d })); }
    // AS THE SONG PLAYS IT, with the chords around it (#15: before, the chord on its own — so an unchanged Save added a
    // note at its start and cut the chord before it ringing on)
    return notesOf(tr).filter(n => n.ri === i).map(n => ({ m: n.m, b: n.b, d: Math.max(1 / 64, n.e - n.b) }));
  }
  /* Save Changes: the chord is WRITTEN OUT — it keeps these notes (and still shows its chord) */
  ops.setNotes = (tr, i, notes) => {
    const r = tr.regions[i];
    if (!r || !Array.isArray(notes)) return false;
    r.notes = notes.filter(n => n.b >= minBeat() - EPS && n.b < maxBeat()).slice(0, 2000)
      .map(n => ({ m: Math.round(n.m), b: n.b, d: Math.max(1 / 64, Math.min(n.d, maxBeat() - n.b)) })).sort((x, y) => x.b - y.b || x.m - y.m);
    r.nk = cur.song.board.key;
    // (its tie stays: the chord before it rings on as it did — an unchanged Save sounds exactly as before, #15)
    return r;
  };
  /* Back to the chord: the written notes go; it plays its chord and rhythm again */
  ops.unwrite = (tr, i) => {
    const r = tr.regions[i];
    if (!r || !r.notes) return false;
    delete r.notes; delete r.nk;
    return r;
  };
  /* THE DRUM EDITOR (§7.2): a block's pass, changed — every pass of that block. Another block playing the same
     pattern keeps it: this one gets a copy of its own. Each hit's gap to the next of its instrument (r: how long it
     rings) is worked out again, round the pass (the Studio's regap). */
  function regap(hits, beats) {
    const byI = {};
    hits.forEach(h => { (byI[h.i] = byI[h.i] || []).push(h); });
    Object.keys(byI).forEach(k => {
      const list = byI[k].sort((x, y) => x.b - y.b);
      list.forEach((h, j) => { const nx = list[(j + 1) % list.length]; h.r = Math.round(((nx.b - h.b + beats) % beats || beats) * 1e4) / 1e4; });
    });
    return hits.sort((x, y) => x.b - y.b);
  }
  function setBlockHits(i, hits) {
    return edit('beat', bt => {
      const k = bt.blocks[i];
      if (!k || !cur.song.pats[k.pat]) return false;
      const src = cur.song.pats[k.pat];
      const clean = hits.filter(h => h && typeof h.i === 'string' && isFinite(h.b) && h.b >= 0 && h.b < src.beats)
        .map(h => Object.assign({ i: h.i, b: Math.round(h.b * 1e4) / 1e4, g: isFinite(h.g) ? Math.round(h.g * 1e3) / 1e3 : 1, r: 0 }, h.t ? { t: h.t } : {}));
      if (!clean.length) return false;
      let id = k.pat;
      if (bt.blocks.some((x, j) => j !== i && x.pat === k.pat)) {          // shared: this block gets its own copy
        let n = 1;
        while (cur.song.pats['p' + n]) n++;
        id = 'p' + n;
        cur.song.pats[id] = Object.assign(clone(src), { title: /\(changed\)$/.test(src.title) ? src.title : (src.title + ' (changed)').slice(0, 80) });
        k.pat = id;
      }
      cur.song.pats[id].hits = regap(clean, src.beats);
      return k;
    });
  }

  /* HEAR IT (the pop-up): one chord on its own, as the song plays it — two bars at most */
  let heard = null;
  function stopHear() { if (heard) { heard.ids.forEach(id => Audio.stop(id)); heard = null; } }
  function hear(ti, i) {
    stopHear();
    const tr = cur && cur.song.tracks[ti], r = tr && tr.regions[i];
    if (!r) return false;
    PL.audio();
    const m = meterOf(cur.song), spb = 60 / (cur.song.board.bpm || 100);
    if (window.Samples && Samples.isSampled(tr.sound)) Samples.want(tr.sound);
    const one = clone(r);
    delete one.tie;
    const notes = notesOf({ regions: [one], strikes: tr.strikes });
    const until = r.b + Math.min(r.d, 2 * m.beats);
    const t0 = Audio.ensure().currentTime + 0.06;
    heard = { ids: [] };
    notes.forEach(n => {
      if (n.b >= until - EPS) return;
      const at = t0 + (n.b - r.b) * spb + n.o * 0.006;
      heard.ids.push(Audio.schedule('chords', [440 * Math.pow(2, (n.m - 69) / 12)], tr.sound, at, Math.max(0.03, (Math.min(n.e, until) - n.b) * spb), n.lev * tr.volume));
    });
    return true;
  }

  /* ================= UNDO / REDO (whole-song snapshots, 50) ================= */
  let undos = [], redos = [];
  /* WHOSE PADS (2026-12-26, bug 1). In Song mode the song and your chord layout are the same pads, so Undo of a change
     to them is an Undo in both. But only back to where they BECAME the same: Undo of the step in which the song took
     your pads (takePads), and every step before it, is about the song's own pads. Those come back in the song, and the
     layout waits as you made it — before, they were saved over it. Redo joins the two again.
     shared: from this many Undo steps up the pads are both's (Infinity: the song's own only). */
  let shared = Infinity, sharedWith = null;
  function resetUndo() { undos = []; redos = []; lastGroup = null; shared = Infinity; }
  function pushStep(x) {
    if (undos.length < shared) shared = Infinity;          // the song went on with its own pads: the step that took yours is gone
    undos.push(x);
    if (undos.length > UNDO_MAX) { undos.shift(); shared = Math.max(0, shared - 1); }
    redos = [];
  }
  /* a snapshot: the tracks, the beat track and its patterns, and THE SONG'S OWN PADS (#8, 2026-12-07) */
  const snapshot = () => clone({ tracks: cur.song.tracks, beat: cur.song.beat, pats: cur.song.pats, board: cur.song.board });
  function restore(x) {
    const song = cur.song;
    // THE MIXER IS NOT UNDONE (#40): mute, solo, volume and sound stay as they are now on every track still here, and on
    // the beat; the armed track stays armed (found again by its id)
    const mix = {};
    song.tracks.forEach(t => { mix[t.id] = { muted: t.muted, solo: t.solo, volume: t.volume, sound: t.sound }; });
    x.tracks.forEach(t => { if (mix[t.id]) Object.assign(t, mix[t.id]); });
    const armedId = (song.tracks[armed()] || {}).id;
    let ai = x.tracks.findIndex(t => t.id === armedId);
    if (ai < 0) ai = Math.max(0, Math.min(x.tracks.length - 1, song.armed || 0));
    const boardWas = song.board;
    song.tracks = x.tracks;
    song.beat = Object.assign(x.beat, { volume: song.beat.volume, muted: song.beat.muted });
    song.pats = x.pats;
    song.armed = ai;
    const board = Object.assign(x.board || clone(boardWas), { sound: song.tracks[ai].sound });   // the pads play the armed track's sound
    const padsBack = EVM.stableStringify(board) !== EVM.stableStringify(boardWas);
    song.board = board;
    changed();
    if (!padsBack && undos.length < shared && shared !== Infinity) shared = undos.length;   // the same pads: still both's
    if (VC.app && padsBack && VC.app.songBoardBack) {                                // the pads on screen are the song's again
      const parted = VC.app.songBoardBack(board, undos.length < shared);
      if (parted) setTimeout(() => VC.app.toast('“' + cur.title + '” has its own pads back. Your chord layout is kept as you made it: it comes back when you leave Song mode'), 0);
    }
    else if (VC.app && VC.app.trackSound) VC.app.trackSound(song.tracks[ai].sound);
  }
  function pushUndo() {
    if (!cur || batching) return;
    pushStep(snapshot());
    lastGroup = null;
  }
  function undo() { if (!cur || !undos.length || drag || recording() || readOnly()) return false; redos.push(snapshot()); lastGroup = null; restore(undos.pop()); return true; }
  function redo() { if (!cur || !redos.length || drag || recording() || readOnly()) return false; undos.push(snapshot()); lastGroup = null; restore(redos.pop()); return true; }

  VC.song = {
    K, MAX_TRACKS, MAX_BARS,
    open, create, save, changed, boardChanged, takePads, ownPads, addBeat, cleanSong, fromLayout, batch, settle, full: () => full,
    list, openId, saveAs, rename, remove, receive, linkData, fileOf, restoreFile, barsOf, readOnly, songKey, nextTitle,
    current: () => cur, song: () => (cur ? cur.song : null), armed,
    hasContent, start, end, contentEnd, render, notesOf,
    play, stopPlay, punchIn, playing, recording, endTake, take: takeNow,
    undo, redo, canUndo: () => undos.length > 0, canRedo: () => redos.length > 0, pushUndo,
    edit, ops, beatOps, dragStart, dragTo, dragEnd, dragging: () => !!drag, hear, stopHear,
    editAll, addTrack, arm, setTrackSound, setMix, clearOrRemove, quantize, hasRaw, feelFits, copyBars, pasteBars,
    notesFor, setBlockHits, beatHits,
    minBeat, maxBeat, strikesIn,
    onChange
  };
})();
