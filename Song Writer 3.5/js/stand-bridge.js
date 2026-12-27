/* ==========================================================================
   Song Writer — stand-bridge.js
   --------------------------------------------------------------------------
   window.MusicStandBridge (version 1) — Song Writer in the Music Stand
   (2026-12-02, the user: "make it so Song Writer and Ostinato Builder can
   work together in the Music Stand").

   The stand's top pane holds a poem from Rhythm Poetry OR a song from
   here, with an ostinato from Ostinato Builder under either. This is the
   same bridge Rhythm Poetry and Ostinato Builder give the stand (its
   README, "The bridge"), for a song. Decisions the user made when asked:

     - the song TAKES THE POEM'S PLACE: two panes, never three;
     - it FOLLOWS ALONG: drawn at a readable size, the full width of its
       pane, and the pane scrolls itself to the line being played — a whole
       song squeezed into a pane would be too small to read;
     - it is VIEW AND PLAY ONLY: a song is written in Song Writer, and a
       library song on the stand follows it there. `editable` is accepted
       and never turns editing on.

   Only in the stand's frame (?embed=music-stand, js/embed.js: the storage
   there is a read-through layer, so nothing here can write the user's
   songs, settings or which song is open). Anywhere else it does nothing.

   THE SOUND is the song's own: what js/studio-bridge.js plan() reads with
   the player's own modules (every part, the chord track, the swing), in
   the sounds Song Writer's Sound popover chose. It is played through the
   STAND'S clock: the stand hands this pane its AudioContext (attachAudio),
   and js/embed.js has already made the sound engine take that context
   for its own the first time it wakes. Each note is sounded when the
   stand says (sound(), with `currentTime` reading as the note's due
   time), so the song and the ostinato land on the same sample.

   THE LIGHTS: Song Writer's player lights the column sounding and moves
   the selection with it, which is what scrolls the page along. The
   stand's beat (highlight) is too coarse for that — an eighth between two
   beats would never light — so the timeline also carries CUES: one per
   column of the part on the page, rests included, with no sound
   (`cue: true`). The stand calls show(cue) as each is heard, muted or not
   (students singing over a muted melody still need to see where it is).

   THE TABS (2026-12-06, the user: "can those songs include the tabs like
   chords and parts 1/parts 2 … I want to be able to turn off the visuals
   of the chords by pressing that button"): Song Writer's own strip over
   the song (#part-strip, js/components/parts-ui.js) — a Chords switch
   when the song has chords, a switch for each part when it has more than
   one — is on show in the pane, and is the one thing there that answers
   a press (js/embed.js lets it through). The tabs change what is SHOWN,
   as they do in Song Writer; the song is not touched. After a press the
   stand is told (onView), so its own View menu, what it remembers for
   the pane and the room it gives the song stay true.

   Extra members beside the README's table:
     show(event)       a timeline cue has been heard: light it (and follow)
     onView(patch)     set by the stand: a tab in the pane was pressed —
                       `patch` is the view as it now is ({ showLane });
                       info(), sizing() and timeline() may all answer
                       differently from here on
     onNeedAudio       set by the stand: the engine woke before the stand had
                       handed its context over — the stand makes one and
                       attaches (js/embed.js THE STAND'S CLOCK)
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EVM_MUSIC_STAND || !window.EVM_STUDIO_EMBED) return;
  const SW = window.SW;
  const S = SW.state;
  const L = SW.library;
  const M = SW.music;
  const STUDIO = window.SongWriterStudio;        // js/studio-bridge.js: plan(), listSongs(), liveLibrary()
  const AUDIO = window.EVM_STAND_AUDIO;           // js/embed.js: the stand's context, as this pane sees it
  if (!STUDIO || !AUDIO) return;

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const safe = (fn, fallback) => { try { return fn(); } catch (e) { console.error('MusicStandBridge:', e); return fallback; } };

  /* ---------------- a guest: looked at, never changed ----------------
     Present mode (the music, not the tools), locked, the Edit box and the
     keyboard away — as the Library's Preview shows a song (preview-frame.js).
     Each of these writes only to the frame's memory. */
  function settle() {
    const v = SW.settings.view;
    const patch = {};
    if (!v.lockScore) patch.lockScore = true;
    if (v.editOpen) patch.editOpen = false;
    if (v.showDock) patch.showDock = false;
    if (Object.keys(patch).length) SW.settings.setView(patch);
    if (S.sound) S.sound.countIn = false;
    if (SW.app && !S.present) SW.app.setPresent(true);
    applyScale();
  }

  /* ---------------- how big ----------------
     Song Writer's own Justify width (settings.js autoBlockScale) reads the
     window's width AND height, so in a short pane it would shrink the music
     to fit a page that is meant to scroll. Here the width alone decides:
     a song is drawn at 100% across REF_W pixels of pane, and in proportion
     to that (50% to 160%) — times the stand's own Size for this pane. The
     result is a fixed block size, held in the frame's memory.
     REF_W is also the width sizing() tells the stand a song is at a scale
     of 1, so the stand's sum and the size it is drawn at are one rule. */
  const REF_W = 1000;
  const standView = { sizePct: 100 };

  function widthScale() {
    return clamp((window.innerWidth || REF_W) / REF_W, 0.5, 1.6);
  }
  function scalePatch() {
    const pct = Math.round(clamp(widthScale() * standView.sizePct, 40, 240));
    const v = SW.settings.view;
    return v.blockSize === 'fixed' && v.blockPct === pct ? null : { blockSize: 'fixed', blockPct: pct };
  }
  function applyScale() {
    const p = scalePatch();
    if (p) SW.settings.setView(p);
  }

  /* ---------------- the view ----------------
     What the stand's View menu for the song can set, kept per pane by the
     stand and never written to Song Writer's own settings. */
  const PAGES = ['pitch', 'notation', 'rhythm'];
  const LIGHTS = ['note', 'box', 'both', 'off'];
  const NAMES = ['off', 'letter', 'sol'];

  function getView() {
    const v = SW.settings.view;
    return {
      page: SW.settings.page(),
      sizePct: standView.sizePct,
      textPct: v.textPct,
      lyricFont: v.lyricFont,
      followScroll: v.followScroll !== false,
      colours: !!v.colours,
      showLane: !!v.showLane,
      noteNames: v.noteNames,
      playLight: v.playLight
    };
  }

  function setView(patch) {
    if (!patch || typeof patch !== 'object') return getView();
    const p = {};
    if ('sizePct' in patch && Number(patch.sizePct)) standView.sizePct = clamp(Math.round(Number(patch.sizePct)), 50, 200);
    if ('textPct' in patch && Number(patch.textPct)) p.textPct = clamp(Math.round(Number(patch.textPct)), 60, 250);
    if (typeof patch.lyricFont === 'string') p.lyricFont = patch.lyricFont;
    ['followScroll', 'colours', 'showLane'].forEach(k => { if (k in patch) p[k] = !!patch[k]; });
    if (NAMES.indexOf(patch.noteNames) !== -1) p.noteNames = patch.noteNames;
    if (LIGHTS.indexOf(patch.playLight) !== -1) p.playLight = patch.playLight;
    if (PAGES.indexOf(patch.page) !== -1 && patch.page !== SW.settings.page()) {
      if (patch.page === 'rhythm') p.rhythmPage = true;
      else { p.rhythmPage = false; p.showStaff = patch.page === 'notation'; }
    }
    Object.assign(p, scalePatch() || {});
    if (Object.keys(p).length) SW.settings.setView(p);
    // Display Note Names is drawn by the score, not the view (score.js setNames)
    if ('noteNames' in p && SW.score.setNames) safe(() => SW.score.setNames(p.noteNames));
    return getView();
  }

  /* ---------------- the library ---------------- */
  function scoreOf(raw) {
    return raw && typeof raw === 'object' && raw.score && typeof raw.score === 'object' ? raw.score : {};
  }
  function previewOf(sc) {
    const line = Array.isArray(sc.lines) ? sc.lines.find(l => l && Array.isArray(l.syllables) && l.syllables.some(s => s && s.text && s.text !== '-')) : null;
    if (!line) return '';
    let out = '';
    line.syllables.forEach(s => {
      if (!s || !s.text || s.text === '-') return;
      out += s.text + (s.hy ? '' : ' ');
    });
    out = out.trim();
    return out.length > 40 ? out.slice(0, 39).trim() + '…' : out;
  }

  /* The live library, in the Library window's order (studio-bridge.js
     listSongs), with what the stand's picker shows of each song. */
  function listSongs() {
    const songs = STUDIO.listSongs();
    const lib = L.getStoredLibrary();
    return songs.map(s => {
      const raw = lib[s.id] || {};
      const sc = scoreOf(raw);
      const meter = String(sc.meter || '4/4').split('/').map(Number);
      return Object.assign({
        kind: 'song',
        meter: meter.length === 2 && meter[0] && meter[1] ? meter : [4, 4],
        bpm: Number(sc.bpm) || 100,
        isCustom: !s.starter,
        createdAt: raw.createdAt || 0,
        preview: previewOf(sc)
      }, s);
    });
  }

  function opened() {
    quiet();
    settle();
    // nothing is selected on a stand until it plays (the app's own last selection would glow on the first note)
    safe(() => SW.score.deselect && SW.score.deselect(null));
    // a recorded instrument the song uses starts coming in now, so the first Play is not its stand-in
    safe(() => SW.audio.ready(SW.audio.soundsInUse()));
    const stage = document.getElementById('stage');
    if (stage) stage.scrollTop = 0;
    return info();
  }

  function openLibrarySong(id) {
    if (id === undefined || id === null) return null;
    STUDIO.liveLibrary();                          // the live library: what this frame read earlier may be old
    const ok = safe(() => L.loadSongById(String(id)), false);
    if (ok) heldTitle = false;                     // the library's own title from here
    return ok ? opened() : null;
  }

  /* A record: a share link's payload ({ v, title, score }), a copy the
     stand kept (the same, from snapshot()), a library record, or a 1.0
     { title, content }. Drawn as the studio's Bring in draws one, without
     filing it anywhere; its own Layout Settings, when it carries them, are
     applied in memory as the piece's. */
  /* loadSongById sets the library's own title; a loaded record is not in
     the library, so its title is kept here — until a song is opened from
     the library again (openLibrarySong). Not on 'score:loaded': a part
     coming onto the page (a tab pressed) draws the song again and sends
     that too, and the song is still the one that was loaded. */
  let loadedTitle = '', heldTitle = false;
  function title() {
    return (heldTitle ? loadedTitle : L.currentTitle()) || 'Untitled Song';
  }

  function loadSong(record) {
    if (!record || typeof record !== 'object') return null;
    if (!(record.score && typeof record.score === 'object') && typeof record.content !== 'string') return null;
    return safe(() => {
      const rec = L.normalizeSong(record, record.id || 'stand');
      if (!rec) return null;
      quiet();
      SW.settings.usePieceLayout(rec.layout || null, !!rec.received);
      SW.score.render(rec.score);
      loadedTitle = rec.title || '';
      heldTitle = true;
      return opened();
    }, null);
  }

  /* The song on the page as a record: what Song Writer's own Share link
     carries, and the Layout Settings it is shown with. */
  function snapshot() {
    return safe(() => {
      const out = { v: 2, title: title(), score: SW.score.read() };
      const lay = SW.settings.layoutSnapshot ? SW.settings.layoutSnapshot() : null;
      if (lay) out.layout = lay;
      return out;
    }, null);
  }

  /* ---------------- what the stand needs to know ---------------- */

  /* A pick-up shorter than a beat (an eighth) would start the song between
     two of the stand's beats, and the stand counts whole beats. So the song
     is moved along to the next beat: `pk` whole beats of pick-up, the notes
     `off` ticks later. A pick-up of whole beats moves nothing. */
  function frame(pickupTicks, bt) {
    const p = Math.max(0, pickupTicks || 0);
    const pk = Math.ceil(p / bt - 1e-9);
    return { pk, off: pk * bt - p };
  }

  function voicesNow() {
    const out = [];
    const n = SW.parts.count();
    heardParts().forEach(i => out.push({ id: 'part' + i, label: n > 1 ? SW.parts.label(i) : 'Melody' }));
    if (chordsHeard() && hasChords()) out.push({ id: 'chords', label: 'Chords' });
    return out;
  }

  function info() {
    return safe(() => {
      const p = STUDIO.plan(title());
      const parts = String(p.meter || '4/4').split('/').map(Number);
      const bt = p.beatTicks;
      const f = frame(p.pickupTicks, bt);
      return {
        title: title(),
        kind: 'song',
        meter: [parts[0] || 4, parts[1] || 4],
        bpm: p.bpm,
        beatsPerMeasure: Math.max(1, Math.round(p.barTicks / bt)),
        beatTicks: bt,
        pickupBeats: f.pk,
        totalBeats: Math.max(1, Math.ceil((p.totalTicks + f.off) / bt - 1e-9)),
        voices: voicesNow()
      };
    }, null);
  }

  /* Who is heard — the player's own rules (player.js makePlan, chordsHeard):
     the part on the page always; the others too, unless Sound → Hear hidden
     parts is off and they are turned off. */
  function heardParts() {
    const focus = SW.parts.focused();
    const all = SW.settings.view.hearHidden !== false;
    const out = [];
    for (let i = 0; i < SW.parts.count(); i++) {
      if (i === focus || all || SW.parts.isShown(i)) out.push(i);
    }
    return out;
  }
  function chordsHeard() {      // as player.js: the Chords switch's on and hear-only sound, its off does not (2026-12-16)
    return !!SW.settings.view.laneChordsPlay && SW.settings.can('chordsListen');
  }
  function hasChords() {
    return safe(() => {
      const g = SW.track ? SW.track.grid(SW.timing.song()) : null;
      return !!(g && SW.track.events(g).some(ce => ce.id && SW.chords.isKnown(ce.id)));
    }, false);
  }

  /* One pass of the song, from its top, for the stand to go round:
       sounds  { tick, voice: 'part<i>' | 'chords', holdTicks, midis, level?, part?, chord? }
       cues    { tick, voice: 'cue', cue: true, ev } — a column of the part on the
               page, to light as it is heard (no sound); `end` where the melody stops
               and the chords go on */
  function timeline() {
    return safe(() => {
      const p = STUDIO.plan(title());
      const bt = p.beatTicks;
      const f = frame(p.pickupTicks, bt);
      const notes = [];
      const parts = heardParts();
      p.parts.forEach((part, i) => {
        if (parts.indexOf(i) === -1) return;
        part.notes.forEach(n => notes.push({ tick: n.at + f.off, voice: 'part' + i, holdTicks: n.ticks, midis: [n.midi], level: n.level, part: i }));
      });
      if (chordsHeard()) {
        p.chords.forEach(c => notes.push({ tick: c.at + f.off, voice: 'chords', holdTicks: c.ticks, midis: c.midis.slice(), chord: true }));
      }
      // the columns of the part on the page, rests too, where the player would light them
      const song = SW.timing.song();
      const sw = SW.timing.swing(song.shift || 0, song.meter);
      song.lines.forEach(le => le.events.forEach(ev => {
        notes.push({ tick: sw.at(ev.at) + f.off, voice: 'cue', cue: true, ev });
      }));
      if (p.totalTicks > song.total) notes.push({ tick: sw.at(song.total) + f.off, voice: 'cue', cue: true, end: true });
      notes.sort((a, b) => a.tick - b.tick);
      return { beatTicks: bt, totalBeats: Math.max(1, Math.ceil((p.totalTicks + f.off) / bt - 1e-9)), notes };
    }, { beatTicks: 24, totalBeats: 0, notes: [] });
  }

  /* ---------------- sound ---------------- */

  /* The stand's context and this pane's way into its mixer. The view is
     made once (js/embed.js lends it to the engine as its own context); the
     way out is moved to each Play's fresh gate. */
  function attachAudio(ctx, out) {
    if (!ctx || !out || !out.context) return;
    const real = out.context;
    if (!AUDIO.out || AUDIO.out.context !== real) {
      AUDIO.out = real.createGain();
      AUDIO.view = new Proxy(ctx, {
        get(target, prop) { return prop === 'destination' ? AUDIO.out : Reflect.get(target, prop); },
        set(target, prop, value) { return Reflect.set(target, prop, value); }
      });
    }
    try { AUDIO.out.disconnect(); } catch (e) {}
    AUDIO.out.connect(out);
  }
  AUDIO.need = () => { if (bridge.onNeedAudio) bridge.onNeedAudio(); };

  /* One sound of the timeline, now — `now` being, inside the stand, the
     moment it is due. `opts`: { holdMs, event } — the event is the
     timeline's own note, handed back. */
  function sound(voice, opts) {
    const ev = opts && opts.event;
    if (!ev || ev.cue || !Array.isArray(ev.midis)) return;
    const ac = SW.audio.context();
    const at = ac.currentTime;
    const hold = Math.max(0.05, ((opts && opts.holdMs) || 0) / 1000);
    if (ev.chord) {
      SW.audio.playChordFrequencies(ev.midis.map(M.midiToFreq), at, hold);
    } else {
      const meta = SW.parts.meta(ev.part || 0);
      ev.midis.forEach(m => SW.audio.tone(M.midiToFreq(m), at, hold, (ev.level || 1) * SW.audio.PLAYER_PEAK, meta));
    }
  }

  /* ---------------- the lights ---------------- */
  let soundingSyl = null, soundingStack = null, lit = false;

  function markSounding(syl, stack) {
    if (soundingStack !== (stack || null)) {
      if (soundingStack) soundingStack.classList.remove('sounding');
      soundingStack = stack || null;
      if (soundingStack) soundingStack.classList.add('sounding');
    }
    if (soundingSyl === (syl || null)) return;
    if (soundingSyl) soundingSyl.classList.remove('sounding');
    soundingSyl = syl || null;
    if (soundingSyl) soundingSyl.classList.add('sounding');
  }

  /* Playing, as far as the page is concerned: the lights are drawn under
     body.playing, and the Rhythm page lights a beat 'playing' rather than
     selected. Song Writer's own player is not running — nothing here
     starts it. */
  function setLit(on) {
    if (lit === on) return;
    lit = on;
    S.playing = on;
    document.body.classList.toggle('playing', on);
    SW.bus.emit('play:changed', { playing: on });
  }

  function show(ev) {
    if (!ev || !ev.cue) return;
    setLit(true);
    if (ev.end) { markSounding(null); return; }
    const e = ev.ev;
    if (!e || !e.stack || !document.contains(e.stack)) return;
    const at = SW.score.shownFor(e.stack);                  // (the Pitch page: the block that stands for it, as player.js)
    const first = at && at.querySelector('.note');
    if (first) SW.score.setNoteAsActive(first, false);      // the selection follows, which scrolls the page along
    markSounding(at && at.closest('.syllable'), at);
  }

  function highlight(beat) {
    if (beat < 0) markSounding(null);
  }

  function quiet() {
    markSounding(null);
    if (lit) {
      setLit(false);
      safe(() => SW.score.deselect && SW.score.deselect('afterEnd'));
    }
  }

  /* ---------------- fitting the pane ----------------
     Asked how big it is, a song that scrolls answers with a window onto
     it: two rows of music (two systems on Notation — the one playing and
     the next, both whole), or the whole song when it is shorter. That is
     the room the stand should keep for it; anything the ostinato does not
     need comes to it as well (`scrolls`).
     Measured at the width it is drawn across, both divided back to a
     scale of 1. */
  function rowTops() {
    const stage = document.getElementById('stage');
    if (!stage) return [];
    const sr = stage.getBoundingClientRect();
    const rhythm = SW.settings.page() === 'rhythm';
    // a row: the Rhythm page's bar stacks (never the line around them), or the words of the other two pages
    const sel = rhythm ? '#rhythm-stage .rp-stack' : '.notation-line .syllable';
    const tops = [];
    document.querySelectorAll(sel).forEach(el => {
      if (!el.offsetParent) return;
      const t = el.getBoundingClientRect().top - sr.top + stage.scrollTop;
      if (!tops.some(x => Math.abs(x - t) < 12)) tops.push(t);
    });
    return tops.sort((a, b) => a - b);
  }

  /* TRAP (found testing a portrait tablet): a song re-flows to whatever
     width it is given, so measured in a pane squeezed thin it is a tall,
     thin thing — and told so, the stand squeezed it thinner. So the width
     reported is always REF_W, and the rows are measured only at a width a
     song reads at (SANE_W); squeezed thinner, the last good measurement
     (or a system and a half of Notation, WINDOW) stands in. */
  const SANE_W = 420;
  const WINDOW = 480;                 // two systems of Notation, at a scale of 1
  /* the tabs over the song (#part-strip): a row of their own above the
     stage, the same height at every size of music */
  const tabs = document.getElementById('part-strip');
  const tabsHeight = () => (tabs && !tabs.hidden ? tabs.offsetHeight : 0);
  const lastWin = {};                 // page → the window last measured at a sane width
  function sizing() {
    return safe(() => {
      const stage = document.getElementById('stage');
      const bs = SW.settings.blockScale() || 1;
      const cs = getComputedStyle(stage);
      const padW = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      const padH = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      const page = SW.settings.page();
      let win = lastWin[page] || WINDOW;
      if (stage.clientWidth - padW >= SANE_W) {
        const whole = Math.max(1, stage.scrollHeight - padH);
        const tops = rowTops();
        const pitch = tops.length > 1 ? tops[1] - tops[0] : 0;
        win = (tops.length > 2 ? Math.min(whole, tops[2] - tops[0] + Math.max(0, Math.min(tops[0], pitch))) : whole) / bs;
        if (tops.length > 2) lastWin[page] = win;
      }
      return {
        w: REF_W, h: clamp(win, 60, 760), padW, padH: padH + tabsHeight(),
        maxScale: 1.6, mode: 'page', fixedScale: 1,
        scrolls: true            // follows along: any room the ostinato does not need is more of the song
      };
    }, null);
  }

  function refit() {
    applyScale();
  }

  /* The pane takes nothing in — every press, tap and key is the stand's.
     That guard is set up in js/embed.js, before any of the app's own
     listeners, so none of them hears a press first. */

  const bridge = {
    app: 'song-writer',
    version: 1,
    get libraryKey() { return L.STORAGE_KEY; },
    listSongs: () => safe(listSongs, []),
    openLibrarySong,
    loadSong,
    snapshot,
    info,
    timeline,
    attachAudio,
    sound,
    show,
    highlight,
    stop: quiet,
    getView,
    setView,
    sizing,
    refit,
    get editable() { return false; },
    set editable(v) { /* view and play only (the user, 2026-12-02): a song is written in Song Writer */ },
    onHostKey: null,
    onEdit: null,
    onNeedAudio: null,
    onView: null
  };

  /* THE TABS (top of this file): a press has been answered by parts-ui.js
     by now (its listener is on the strip too, and was there first) — the
     stand hears how the view stands after it. */
  if (tabs) tabs.addEventListener('click', () => setTimeout(() => {
    // a part come onto the page is drawn with its first note selected: nothing is, on a stand, until it plays
    if (!lit) safe(() => SW.score.deselect && SW.score.deselect(null));
    if (typeof bridge.onView === 'function') safe(() => bridge.onView({ showLane: !!SW.settings.view.showLane }));
  }, 0));

  settle();
  window.addEventListener('resize', () => setTimeout(applyScale, 0));
  window.MusicStandBridge = bridge;
})();
