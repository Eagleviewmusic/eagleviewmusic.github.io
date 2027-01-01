/* ============================================================
   Music Stand
   ------------------------------------------------------------
   A bridge between Rhythm Poetry 2.0 and Ostinato Builder 2.0:
   a poem on one side, an ostinato on the other, one play button.
   Since 2026-12-02 the poem's side can hold a song from Song Writer
   3.5 instead (the user: "make it so Song Writer and Ostinato Builder
   can work together in the Music Stand") — see THE APPS.

   Three ideas carry it:

   1. Each side is the real app, in a frame, in an embedded mode
      (?embed=music-stand). The app draws its own score and makes its own
      sounds, so nothing here can drift from what the app shows.
      The Music Stand talks to each through a small bridge
      (window.MusicStandBridge) — see README.md for the contract.

   2. There is one clock. The Music Stand owns the only AudioContext and
      hands it to both apps, and a single scheduler here sounds
      both sides: events that land together are fired from the
      same timer callback, so they reach the speakers in the same
      audio block. Two apps each running their own loop would
      drift apart; one conductor cannot.

   3. Both sides count the same beat. A beat is a beat — a quarter
      in 4/4, a dotted quarter in 6/8 — so one tempo drives both,
      and the ostinato simply goes round under the poem, starting
      again with each pass of it.

   The frames are guests. The apps swap their storage for an
   in-memory layer when embedded, so nothing the Music Stand does can
   change a library or a setting in either app.
   ============================================================ */

(async function () {
  'use strict';

  /* ==================================================================
     THE APPS
     Written as data, so a third could join without the rest of this
     file knowing it is there — each side is only ever reached through
     its bridge. And one did (2026-12-02): Song Writer.

     Three sides, two on the stand. The TOP side — the LEAD, the piece
     the ostinato goes round under — holds a poem from Rhythm Poetry OR
     a song from Song Writer (the user's call when asked: the song takes
     the poem's place; two panes, never three). `state.lead` says which,
     and onStand() is the two sides showing. Opening a song puts the
     poem away (and the other way round). A song is shown and played
     only — it is written in Song Writer, and a library song follows it
     there (the user, also when asked).
     ================================================================== */

  const ALL_SIDES = ['poem', 'song', 'ost'];
  const LEADS = ['poem', 'song'];
  const isLead = side => LEADS.indexOf(side) !== -1;

  const APPS = {
    poem: {
      app: 'rhythm-poetry',
      name: 'Rhythm Poetry',
      noun: 'poem',
      a: 'a poem',
      Kind: 'Poem',
      url: '../Rhythm Poetry 2.0/index.html'
    },
    song: {
      app: 'song-writer',
      name: 'Song Writer',
      noun: 'song',
      a: 'a song',
      Kind: 'Song',
      url: '../Song Writer 3.5/index.html'
    },
    ost: {
      app: 'ostinato-builder',
      name: 'Ostinato Builder',
      noun: 'ostinato',
      a: 'an ostinato',
      Kind: 'Ostinato',
      url: '../Ostinato Builder 2.0/index.html'
    }
  };

  const BPM_MIN = 30, BPM_MAX = 300;
  const SESSION_KEY  = 'music_stand_session_v1';
  const PAIRINGS_KEY = 'music_stand_pairings_v1';
  /* A LESSON's music as the teacher sent it, for Clear All (see A LESSON) */
  const LESSON_SOURCES_KEY = 'music_stand_lesson_sources_v1';
  /* THE INBOX'S VIEW (?embed=preview, 2026-12-03): index.html has already
     swapped this page's storage for a read-through layer, so nothing here
     is saved — see MusicStandPreview. */
  const PREVIEW = !!window.MUSIC_STAND_PREVIEW;
  /* TRY IT AS A STUDENT (2027-01-01): the same trick for a teacher trying
     out a lesson. index.html keeps everything this page would store in the
     tab alone, so no student's copy is left in the teacher's library. */
  const TRY = !!window.MUSIC_STAND_TRY;

  /* This app was the Poetry Ostinato Player ("the POP") and kept its work
     under pop_*. Carry that over once; the old keys are left in place so
     nothing is destroyed. */
  [['pop_session_v1', SESSION_KEY], ['pop_pairings_v1', PAIRINGS_KEY]].forEach(([from, to]) => {
    try {
      if (localStorage.getItem(to) === null && localStorage.getItem(from) !== null) {
        localStorage.setItem(to, localStorage.getItem(from));
      }
    } catch (e) {}
  });

  const $ = id => document.getElementById(id);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const mod = (a, n) => ((a % n) + n) % n;


  /* ==================================================================
     STATE
     Everything the Music Stand decides. The songs themselves live in the
     frames; this keeps where each came from and a copy of it, so a
     pairing still opens if the original is later deleted.
     ================================================================== */

  const state = {
    /* What is open: the sandbox (pairingId null) or a pairing from the
       stand's library. `name` is that arrangement's title; `shared` and `book`
       say it came from someone else, and so is never saved into; and
       `autoSave` is the switch on the top bar — off when a pairing is
       opened, as in both apps. See PAIRINGS below. */
    name: '',
    pairingId: null,
    shared: false,
    book: '',
    autoSave: false,
    bpm: 92,
    countIn: false,
    leadIn: 1,            // times round the ostinato goes before the poem
    loop: true,
    wordsSound: 'tone',   // 'tone' | 'drum'
    /* How full the poem's voice is — 1, 2 or 3 deep. The complaint it
       answers is one only a stand can hear: on its own the poem is fine,
       and under an ostinato it is thin. Rhythm Poetry has the same
       switch, and this one is simply that switch reached from here. */
    wordsStrength: 1,
    /* what is on top: the poem, or a song (THE APPS) */
    lead: 'poem',
    /* a lesson from a teacher's link (A LESSON): { id, title, edit } or null */
    lesson: null,
    mute: { poem: false, song: false, ost: false },
    /* per voice, keyed by the voice id the bridge gives. The steady beat
       starts muted: with an ostinato underneath, it is already there. */
    voiceMute: { poem: { beat: true }, song: {}, ost: {} },
    vol: { poem: 100, song: 100, ost: 100 },
    /* Editing in the panes. A mode of the stand rather than of a pane:
       what is being worked on is the pairing, and reaching for the other
       score is part of that. Kept with the session, not with the pairing
       — a pairing opened to be played should open ready to play. */
    editing: false,
    /* the split is kept per arrangement: a size chosen for two scores one
       above the other means nothing once they sit side by side */
    /* `auto` lets the stand choose one above the other or side by side,
       whichever draws the two scores larger — see FITTING TWO SCORES
       INTO ONE SCREEN. The split is kept per arrangement still: a size
       chosen for two scores one above the other means nothing once they
       sit side by side. */
    /* `first` and `show` name the top side as 'lead' — whichever of the
       poem and a song is on it ('poem' until 2026-12-02; read as 'lead') */
    layout: { arrange: 'auto', first: 'lead', show: 'both',
              split: { stacked: 'auto', side: 'auto' } },
    views: {
      poem: { sizeMode: 'page', zoomPct: 100, measuresPerLine: 'auto',
              textPct: 100, lyricFont: 'rounded',
              showDots: true, easyMode: false, showMeasureNumbers: true, followPlayback: true,
              lightBeats: false, lightNotes: true },
      /* Song Writer's pane (its bridge's VIEW: js/stand-bridge.js). It
         follows along, so it is drawn across the pane and scrolls; Size is
         a share of that. */
      song: { page: 'notation', sizePct: 100, textPct: 100, lyricFont: 'rounded',
              noteNames: 'off', playLight: 'note', showLane: true, colours: true, followScroll: true },
      /* `Lines` with the number left to the stand: in a pane the whole
         ostinato should be on show — a pane that turns its own pages
         under a stand that is already turning them is one page too many
         — and how many bars to a line is a question about the pane,
         which is the stand's to answer. */
      ost:  { layout: 'systems', measuresPerPage: 'auto', zoomPct: 100, showDots: true, easyMode: false,
              lightBeats: true, lightNotes: true, showSyllables: false, showBarNumbers: true,
              showBeatNumbers: true }
    },
    /* { src: 'library' | 'data', id, title, data, edited?, origin? } —
       `data` is always the latest snapshot and `id` only means something
       while src is 'library'. A song edited here is no longer the library
       song, so it becomes 'data': `origin` remembers where it came from,
       which is all that is needed to put it back. */
    songs: { poem: null, song: null, ost: null }
  };

  const sides = {};
  ALL_SIDES.forEach(side => {
    sides[side] = {
      frame: $('frame-' + side),
      empty: $('empty-' + side),
      status: $('status-' + side),
      pane: $('pane-' + side),
      bridge: null,
      info: null,
      pending: null,
      booted: false
    };
  });

  /* The top side, and the two sides on the stand. */
  function lead() { return state.lead; }
  function onStand() { return [state.lead, 'ost']; }


  /* ==================================================================
     STORAGE
     ================================================================== */

  function readJSON(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  /* → whether it was stored. Whoever asked says so if it was not (NOT SAVED). */
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }

  /* The session is what is on the stand right now, saved or not. Every
     save of it also saves the work where it belongs — into the sandbox,
     or into the open pairing while auto-save is on (saveWorking).

     WHAT WAS OPEN LAST TIME (2027-01-01, bugs 1, 2 and 3). One record
     (SESSION_KEY) serves every tab, and it is the only place changes that
     nobody is saving are kept until the next visit. So:
     - a tab writes it when something was done in it, never merely because
       it is closed or looked away from (`sessionDirty`);
     - it says whether it holds unsaved changes (`unsaved`) and from which
       page they are (`page`), and no other page writes over those. A page
       whose own changes find no place there asks before it closes;
     - a lesson never writes it, so the plain stand opens afterwards on
       what was there before.
     Each tab also keeps its own copy (sessionStorage), for a reload: what
     comes back is this tab's stand, still saving itself if it was. */
  const SAVE_MS = 250;
  const TAB_KEY = 'music_stand_tab_v1';
  const PAGE = (window.history.state && window.history.state.stand) || Math.random().toString(36).slice(2, 10);
  const pageState = { stand: PAGE };
  function setAddress(url) {
    try { window.history.replaceState(pageState, document.title, url); } catch (e) {}
  }
  setAddress(window.location.href);
  const tabReloaded = (() => {
    const nav = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    return !!document.wasDiscarded || !!(nav && nav.type === 'reload');
  })();
  // this tab's own stand, when it was reloaded (read before it is written again)
  const tabSession = (() => {
    if (PREVIEW || TRY || !tabReloaded) return null;
    try {
      const was = JSON.parse(sessionStorage.getItem(TAB_KEY) || 'null');
      return was && was.page === PAGE && (was.leaving || document.wasDiscarded) ? was : null;
    } catch (e) { return null; }
  })();

  let sessionTimer = null;
  let sessionDirty = false;     // something was done here that the session does not have yet
  let quietly = 0;              // opening, or catching up with another tab: nothing the person did
  let gone = false;             // the page is hidden for good (pagehide; it is looked away from after that)
  let leavingAnyway = false;    // the page is going and the question has been asked already

  function saveSession() {
    if (!quietly) sessionDirty = true;
    saveSoon();
  }
  function saveSoon() {
    clearTimeout(sessionTimer);
    sessionTimer = setTimeout(flushSession, SAVE_MS);
  }
  function flushSession() {
    clearTimeout(sessionTimer);
    saveWorking();
    writeSession();
    refreshLibraryChrome();
  }

  function writeSession() {
    if (PREVIEW || state.lesson || baseKey === undefined) return;      // (undefined: still starting up)
    const rec = sessionRecord();
    try { sessionStorage.setItem(TAB_KEY, JSON.stringify(Object.assign({ leaving: gone }, rec))); } catch (e) {}
    if (!sessionDirty) return;
    const there = readJSON(SESSION_KEY);
    if (there && there.unsaved && there.page !== PAGE && there.screen !== rec.screen) return;
    if (writeJSON(SESSION_KEY, rec)) sessionDirty = false;
  }

  /* Would the next visit find the unsaved changes on this screen again? */
  function keptForNextTime() {
    if (state.lesson) return false;
    const has = () => {
      const there = readJSON(SESSION_KEY);
      return !!(there && there.unsaved && there.screen === screenPrint());
    };
    if (has()) return true;
    sessionDirty = true;
    writeSession();
    return has();
  }

  /* On the way out: what is saving itself is saved, and what is not waits
     in the session. The browser asks only when neither has the work. */
  window.addEventListener('beforeunload', e => {
    flushSession();
    if (PREVIEW || TRY || leavingAnyway) return;
    if (workOnlyHere() || (hasUnsavedChanges() && !keptForNextTime())) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
  window.addEventListener('pagehide', () => { gone = true; writeSession(); });
  window.addEventListener('pageshow', e => { gone = false; if (e.persisted) { writeSession(); catchUp(); } });
  // looked away from: saved. Looked at again: caught up with another tab (ANOTHER TAB)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushSession();
    else catchUp();
  });

  function settingsRecord() {
    return {
      bpm: state.bpm, countIn: state.countIn, leadIn: state.leadIn, loop: state.loop,
      wordsSound: state.wordsSound,
      wordsStrength: state.wordsStrength,
      mute: Object.assign({}, state.mute),
      voiceMute: JSON.parse(JSON.stringify(state.voiceMute)),
      vol: Object.assign({}, state.vol)
    };
  }

  function sessionRecord() {
    return Object.assign(settingsRecord(), {
      v: 3,
      page: PAGE,
      unsaved: hasUnsavedChanges(),
      saved: savedPrint,          // what the arrangement was when it was opened or saved (WHAT COUNTS AS A CHANGE)
      base: baseKey,              // …and the stored one it was read from (ANOTHER TAB)
      screen: screenPrint(),
      lead: state.lead,
      name: state.name,
      pairingId: state.pairingId,
      autoSave: state.autoSave,
      editing: state.editing,
      layout: JSON.parse(JSON.stringify(state.layout)),
      views: JSON.parse(JSON.stringify(state.views)),
      songs: JSON.parse(JSON.stringify(state.songs))
    });
  }

  /* Whatever was read goes through here, so a hand-edited or old record
     cannot put the Music Stand into a state it has no controls for. */
  function adoptSettings(src) { readSettings(src, state); }
  function readSettings(src, to) {
    if (!src || typeof src !== 'object') return to;
    if (Number(src.bpm)) to.bpm = clamp(Math.round(Number(src.bpm)), BPM_MIN, BPM_MAX);
    if (typeof src.countIn === 'boolean') to.countIn = src.countIn;
    if ([0, 1, 2, 4].indexOf(src.leadIn) !== -1) to.leadIn = src.leadIn;
    if (typeof src.loop === 'boolean') to.loop = src.loop;
    if (src.wordsSound === 'drum' || src.wordsSound === 'tone') to.wordsSound = src.wordsSound;
    if ([1, 2, 3].indexOf(src.wordsStrength) !== -1) to.wordsStrength = src.wordsStrength;
    ALL_SIDES.forEach(side => {
      if (src.mute && typeof src.mute[side] === 'boolean') to.mute[side] = src.mute[side];
      if (src.voiceMute && src.voiceMute[side] && typeof src.voiceMute[side] === 'object') {
        to.voiceMute[side] = Object.assign({}, src.voiceMute[side]);
      }
      if (src.vol && Number.isFinite(src.vol[side])) to.vol[side] = clamp(src.vol[side], 0, 100);
    });
    return to;
  }

  function adoptLayout(src) {
    if (!src || typeof src !== 'object') return;
    const L = state.layout;
    if (['auto', 'side', 'stacked'].indexOf(src.arrange) !== -1) L.arrange = src.arrange;
    // 'poem' was the top side's name until a song could be there too (2026-12-02)
    const top = v => (v === 'poem' ? 'lead' : v);
    if (top(src.first) === 'lead' || src.first === 'ost') L.first = top(src.first);
    if (['both', 'lead', 'ost'].indexOf(top(src.show)) !== -1) L.show = top(src.show);
    const ok = v => v === 'auto' || (typeof v === 'number' && v > 0 && v < 1);
    if (src.split && typeof src.split === 'object') {
      ['stacked', 'side'].forEach(k => { if (ok(src.split[k])) L.split[k] = src.split[k]; });
    }
  }

  function currentSplit() { return state.layout.split[effectiveArrange()]; }
  function setSplit(v) { state.layout.split[effectiveArrange()] = v; }

  function adoptViews(src) {
    if (!src || typeof src !== 'object') return;
    ALL_SIDES.forEach(side => {
      if (src[side] && typeof src[side] === 'object') {
        Object.keys(state.views[side]).forEach(k => {
          if (src[side][k] !== undefined) state.views[side][k] = src[side][k];
        });
      }
    });
    upgradeOstDefault(src && src.ost);
  }

  /* The ostinato used to be shown in pages, four bars at a time, and a
     saved session still says so. A default that has been replaced should
     not outlive it — but a choice someone made should. So only the old
     default itself is moved on: pages, four to a page, and nothing else. */
  function upgradeOstDefault(saved) {
    if (!saved) return;
    if (saved.layout === 'pages' && saved.measuresPerPage === 4) {
      state.views.ost.layout = 'systems';
      state.views.ost.measuresPerPage = 'auto';
    }
  }


  /* ==================================================================
     CONNECTING TO THE FRAMES
     ================================================================== */

  function frameUrl(side) {
    return encodeURI(APPS[side].url) + '?embed=music-stand';
  }

  /* A frame is the whole app, so it is loaded when it is first wanted:
     the two on the stand at start-up, and the other top side the first
     time it is reached for (its picker, a link, an arrangement). */
  function bootFrame(side) {
    const s = sides[side];
    if (s.booted) return;
    s.booted = true;
    s.frame.addEventListener('load', () => connect(side));
    s.frame.src = frameUrl(side);
  }
  ALL_SIDES.forEach(side => {
    document.querySelectorAll('[data-make="' + side + '"]').forEach(a => {
      a.href = encodeURI(APPS[side].url);
    });
  });

  function connect(side) {
    const s = sides[side];
    let bridge = null;
    try { bridge = s.frame.contentWindow.MusicStandBridge || null; } catch (e) { bridge = null; }

    if (!bridge || bridge.version !== 1) {
      s.bridge = null;
      showStatus(side, 'Could not reach ' + APPS[side].name + '. The Music Stand has to be opened from the same '
        + 'website as ' + APPS[side].name + ' — not from a file on this computer.');
      return;
    }

    s.bridge = bridge;
    forgetShapes();
    bridge.onHostKey = handleKey;
    bridge.onEdit = () => paneEdited(side);
    /* An instrument picture pressed in the ostinato pane: the same
       picker the mixer's pictures open. */
    if (side === 'ost') bridge.onInstrumentPick = voice => openInstrumentSheet(voice, false);
    /* Song Writer's sound engine wakes on its own first note, and must
       wake on the stand's context (its js/embed.js): should it ever wake
       before the stand has handed the context over, it asks for it. */
    bridge.onNeedAudio = () => { if (ensureAudio()) attachSide(side); };
    /* A tab pressed over the song (Song Writer's Chords / Part switches,
       the one thing its pane answers): the view has changed in the pane. */
    bridge.onView = patch => paneViewed(side, patch);
    /* A badge pressed in a pane. Not an edit — the piece is untouched;
       what moved is this stand's mixer, so that is all that is written
       down. The pane has already changed its own badge. */
    bridge.onVoiceMute = (id, muted) => {
      const k = String(id);
      if (muted) state.voiceMute[side][k] = true;
      else delete state.voiceMute[side][k];
      renderMixer();
      saveSession();
    };
    attachSide(side);
    safe(() => bridge.setView(viewFor(side)));
    /* A lesson's locks go on before the pane is opened to the pointer
       (SET UP FOR STUDENTS). */
    if (side === 'ost') pushLessonTask();
    safe(() => { bridge.editable = state.editing && sideEditable(side); });
    showStatus(side, '');

    if (s.pending) {
      const job = s.pending;
      s.pending = null;
      job();
    } else {
      /* A frame that reloads (it never should, but a browser may) comes
         back holding its own last song; put ours back. */
      const song = state.songs[side];
      if (song) loadInto(side, song, { keepTempo: true, keepMutes: true, quiet: true, keepLead: true });
    }
    // the picker may be open on this app, waiting for it
    if (pickerSheet.classList.contains('open') && picker.side === side) renderPickerList();
  }

  /* The apps' sandboxes are scratch work kept beside the library, under
     ids of their own ('sandbox-poetry', 'sandbox-rhythm', 'sandbox'). */
  function isSandboxId(id) { return typeof id === 'string' && id.indexOf('sandbox') === 0; }

  /* A song opened from an app's library is the live one: edited in that
     app in another tab, it is opened again here — straight away when
     nothing is playing, or at the next Stop. */
  window.addEventListener('storage', e => {
    ALL_SIDES.forEach(side => {
      const s = sides[side], song = state.songs[side];
      if (!s.bridge || !song || song.src !== 'library' || e.key !== s.bridge.libraryKey) return;
      if (isPlaying()) { s.stale = true; return; }
      reopen(side);
    });
  });

  function reopen(side) {
    const song = state.songs[side];
    sides[side].stale = false;
    if (song) loadInto(side, song, { keepTempo: true, keepMutes: true, quiet: true, keepLead: true });
  }

  function showStatus(side, text) {
    const el = sides[side].status;
    el.textContent = text;
    el.hidden = !text;
  }

  /* One side failing must never take the other down with it. */
  function safe(fn, fallback) {
    try { return fn(); } catch (e) { console.error(e); return fallback; }
  }


  /* ==================================================================
     OPENING A SONG ON ONE SIDE
     ================================================================== */

  /* `entry` is { src: 'library', id } for a song in the app's library, or
     { data } for one that came by link. A library song is opened by id so
     it is the current version — edited in its app since, it opens edited;
     deleted since, the copy we kept is opened instead. */
  function loadInto(side, entry, opts) {
    const o = opts || {};
    const s = sides[side];
    /* A poem or a song chosen for the top puts the other one away —
       unless the caller has already said what is on top (an arrangement
       opening, a frame putting back its own song). */
    if (isLead(side) && side !== state.lead && !o.keepLead) setLead(side);
    if (!s.bridge) {
      bootFrame(side);
      /* Held until the frame is ready. What to open is written down now,
         so a page closed before then does not forget it. */
      s.pending = () => loadInto(side, entry, opts);
      state.songs[side] = { src: entry.src || 'data', id: entry.id || null,
                            title: entry.title || '', data: entry.data || null,
                            edited: !!entry.edited, origin: entry.origin || null };
      s.empty.classList.add('opening');
      return true;
    }
    s.empty.classList.remove('opening');
    if (isPlaying()) stopPlayback();

    /* The piece the arrangement was saved with? Then it still is once its
       app has tidied it, or brought it up to date (WHAT COUNTS AS A CHANGE). */
    const asSaved = savedPrint && sidePrint(entry) === savedPrint[side];

    let info = null;
    let src = 'data';
    if (entry.src === 'library' && entry.id) {
      info = safe(() => s.bridge.openLibrarySong(entry.id));
      if (info) src = 'library';
    }
    if (!info && entry.data) info = safe(() => s.bridge.loadSong(entry.data));
    if (!info) {
      if (!o.quiet) toast('That ' + APPS[side].noun + ' could not be opened');
      return false;
    }

    state.songs[side] = {
      src: src,
      id: src === 'library' ? entry.id : null,
      title: info.title,
      data: safe(() => s.bridge.snapshot(), entry.data || null),
      /* An edited song is opened here again every time the page is — from
         the session, or from a pairing that kept it. It has to come back
         still wearing both, or it would look like the library version and
         the way back to that version would be lost. */
      edited: !!entry.edited,
      origin: entry.origin || null
    };
    s.info = info;
    s.from = src === 'library' ? libraryEntry(side, entry.id) : null;
    /* A copy kept in a pairing comes back from the app a little tidied
       (the app fills in what the link left out). That is the same piece,
       so the stored copy takes the tidied form quietly — otherwise the
       pairing would look changed the moment it was opened. */
    if (asSaved) savedPrint[side] = sidePrint(state.songs[side]);
    if (o.settle) settleStored(o.settle, side, entry);

    if (!o.keepMutes) resetVoiceMutes(side, info);
    if (!o.keepTempo && (side === lead() || !state.songs[lead()])) setBpm(info.bpm, { quiet: true });

    s.empty.hidden = true;
    requestAnimationFrame(() => safe(() => s.bridge.refit()));
    if (isLead(side)) resplitWhenFontsSettle(side);

    refreshHeads();
    renderMixer();
    pushVoiceMutes(side);
    scheduleSplit();
    // put back, or opened with its arrangement, is not something done here
    if (o.quiet || o.settle !== undefined) saveSoon(); else saveSession();
    return true;
  }

  /* What the app's library says about a song opened from it — whether it
     is the app's sandbox, a song shared with this browser, or one from a
     Teacher Library book — for the pane's heading. Read once, when the
     song is opened. */
  function libraryEntry(side, id) {
    const b = sides[side].bridge;
    const list = b ? safe(() => b.listSongs(), []) : [];
    return list.find(song => song.id === id) || null;
  }

  function resetVoiceMutes(side, info) {
    if (side === 'poem') {
      state.voiceMute.poem = { beat: true };
    } else {
      const m = {};
      (info.voices || []).forEach(v => { if (v.muted) m[v.id] = true; });
      state.voiceMute[side] = m;
    }
  }

  /* ---- what is on top: the poem, or a song ----
     The one not on top leaves the stand: its pane is moved out of the way
     (style.css, data-lead) and its song is cleared, so an arrangement
     never holds a poem and a song at once. Its frame stays loaded, ready
     for the next time. */
  function setLead(side) {
    if (!isLead(side) || side === state.lead) return;
    if (isPlaying()) stopPlayback();
    const was = state.lead;
    state.lead = side;
    bootFrame(side);
    if (state.songs[was]) clearSide(was);
    applyLead();
    forgetShapes();
    refreshHeads();
    renderMixer();
    syncViewPops();
    applyArrangement();
    scheduleSplit();
    saveSession();
  }

  /* Everything on the page that says which is on top. */
  function applyLead() {
    const L0 = state.lead;
    panesEl.dataset.lead = L0;
    document.body.dataset.lead = L0;
    $('show-lead-label').textContent = APPS[L0].Kind;
    const tab = document.querySelector('[data-show-tab="lead"]');
    if (tab) tab.title = 'The ' + APPS[L0].noun + ' alone';
    $('first-lead').textContent = APPS[L0].Kind + ' first';
    $('readout-lead').className = 'readout-part ' + L0;
    document.querySelectorAll('.mixer-col.poem, .mixer-col.song').forEach(col => {
      col.hidden = !col.classList.contains(L0);
    });
  }

  /* ==================================================================
     EDITING IN THE PANES
     The frames hold the whole app, and an app in a frame cannot reach
     its own storage (each swaps localStorage for a read-through layer on
     the way in), so a score edited here is edited here and nowhere else.
     That is the whole of the guarantee: the poem in Rhythm Poetry and the
     ostinato in Ostinato Builder are not touched, and cannot be. What the
     Music Stand keeps is the edited version, and a pairing saves it whole.
     ================================================================== */

  function setEditing(on) {
    on = !!on;
    if (on === state.editing) return;
    state.editing = on;
    document.body.classList.toggle('editing', on);
    syncEditSwitch();
    /* Editing while the music runs would be writing under the plan the
       conductor is already reading from. */
    if (on && isPlaying()) stopPlayback();
    ALL_SIDES.forEach(side => {
      const b = sides[side].bridge;
      if (b) safe(() => { b.editable = on && sideEditable(side); });
    });
    /* Controls appear on the score and the score changes size with them. */
    onStand().forEach(side => safe(() => sides[side].bridge && sides[side].bridge.refit()));
    scheduleSplit();
    saveSession();
  }

  /* A pane says its score came out different. The song here is now that
     score: the snapshot is taken again, and a song that came from a
     library stops being the library's — it keeps where it came from so it
     can be put back, but it is a copy from this moment on. Left as
     'library' it would be reopened from the library the next time that
     app saved anything in another tab, and the edit would vanish. */
  function paneEdited(side) {
    const s = sides[side], song = state.songs[side];
    if (!s.bridge || !song) return;
    if (isPlaying()) stopPlayback();

    if (!song.edited) {
      song.edited = true;
      if (song.src === 'library' && song.id) song.origin = { src: 'library', id: song.id };
      song.src = 'data';
      song.id = null;
    }
    s.stale = false;
    const info = safe(() => s.bridge.info());
    if (info) { s.info = info; song.title = info.title; }
    /* Mutes are kept by voice number, and an edit in the ostinato pane
       can add, remove or reorder its instruments. The pane moves each
       mute along with its instrument, so its answer is the one to keep —
       otherwise a mute would stay on the number and silence whichever
       instrument slid into it. */
    if (side === 'ost' && info) resetVoiceMutes(side, info);
    song.data = safe(() => s.bridge.snapshot(), song.data);

    refreshHeads();
    renderMixer();
    scheduleSplit();
    saveSession();
  }

  /* Back to the version the score was opened from. Only ever offered for
     a song that came from a library — one that arrived by link or in a
     pairing has no other version to go back to, so its chip only says
     that it has been edited. */
  function revertSide(side) {
    const song = state.songs[side];
    if (!song || !song.origin) return;
    const from = song.origin;
    if (loadInto(side, { src: from.src, id: from.id }, { keepTempo: true, keepMutes: true })) {
      toast('Back to the saved ' + APPS[side].noun);
    } else {
      toast('That ' + APPS[side].noun + ' is no longer in the library');
    }
  }

  function clearSide(side) {
    state.songs[side] = null;
    sides[side].info = null;
    sides[side].from = null;
    sides[side].pending = null;
    sides[side].stale = false;
    sides[side].empty.classList.remove('opening');
    sides[side].empty.hidden = false;
    refreshHeads();
    renderMixer();
    scheduleSplit();
  }


  /* ==================================================================
     THE HEADINGS
     ================================================================== */

  function meterText(info) { return info.meter[0] + '/' + info.meter[1]; }

  function barsOf(info) {
    const body = Math.max(0, info.totalBeats - (info.pickupBeats || 0));
    return Math.max(1, Math.ceil(body / Math.max(1, info.beatsPerMeasure)));
  }

  function refreshHeads() {
    ALL_SIDES.forEach(side => {
      const info = state.songs[side] ? sides[side].info : null;
      $(side + '-title').textContent = info ? info.title : 'Choose ' + APPS[side].a;
      let meta = '';
      if (info && info.sections) {
        // an ostinato in sections: how many, and how they follow one another
        meta = meterText(info) + ' · ' + info.sections.count + ' sections · '
             + (SECTION_MODES[info.sections.mode] || '');
      } else if (info) {
        const bars = barsOf(info);
        meta = meterText(info) + ' · ' + bars + (bars === 1 ? ' bar' : ' bars')
             + (info.pickupBeats ? ' + pickup' : '');
      }
      $(side + '-meta').textContent = meta;
      const src = sourceOf(side);
      $(side + '-src').textContent = src.word;
      sides[side].pane.querySelector('.pane-title').title = src.title
        || ('Choose ' + APPS[side].a);

      /* Said in the heading rather than left to be noticed: from here on
         this is not the song that is in the app, and anyone coming back
         to the stand later needs to know that before they wonder why. */
      const song = state.songs[side];
      const chip = $(side + '-edited');
      const revertable = !!(song && song.edited && song.origin);
      chip.hidden = !(song && song.edited);
      chip.classList.toggle('revertable', revertable);
      chip.classList.remove('confirm');
      chip.textContent = 'Edited here';
      chip.title = revertable
        ? 'Changed on the stand. The ' + APPS[side].noun + ' in '
          + APPS[side].name + ' is untouched — press to go back to it.'
        : state.lesson ? 'Changed on the stand. Your changes are kept on this computer.'
        : 'Changed on the stand. Save the arrangement to keep these changes.';

      sides[side].pane.classList.toggle('muted', state.mute[side]);
      const muteBtn = sides[side].pane.querySelector('.pane-mute');
      muteBtn.setAttribute('aria-pressed', String(state.mute[side]));
      muteBtn.title = (state.mute[side] ? 'Unmute the ' : 'Mute the ') + APPS[side].noun;
    });

    /* When the two count their bars differently, say so once, quietly.
       Nothing is wrong — an ostinato crossing the bar line is a thing
       composers do on purpose — but it should not come as a surprise. */
    const note = $('meter-note');
    const top = lead(), topNoun = APPS[top].noun;
    const p = state.songs[top] && sides[top].info;
    const q = state.songs.ost && sides.ost.info;
    let text = '', title = '';
    if (p && q) {
      if (p.beatTicks !== q.beatTicks) {
        text = meterText(q) + ' against ' + meterText(p);
        title = 'One side is in simple time and the other in compound. The beats line up; the notes between them do not.';
      } else if (p.beatsPerMeasure !== q.beatsPerMeasure) {
        text = q.beatsPerMeasure + ' beats against ' + p.beatsPerMeasure;
        title = 'The ostinato’s bars are ' + q.beatsPerMeasure + ' beats long and the ' + topNoun + '’s are '
              + p.beatsPerMeasure + ', so the ostinato will cross the ' + topNoun + '’s bar lines.';
      }
    }
    note.textContent = text;
    note.title = title;
    note.hidden = !text;

    renderOstSections();
    refreshLibraryChrome();
  }

  /* ---- an ostinato in sections ----
     Continuous and Arranged need nothing from here: the pass the
     ostinato hands over is already the whole of it, in order. Looped is
     a section going round until another is chosen, so for that one the
     sections are buttons — in the pane's heading, and in present mode on
     the transport, where the heading is hidden — and 1–4 on the keys.
     Stopped, a tap shows that section; playing, it takes over the next
     time the ostinato comes back to its top. */
  const SECTION_MODES = { loop: 'Looped', continuous: 'Continuous', arranged: 'Arranged' };

  function renderOstSections() {
    const info = state.songs.ost ? sides.ost.info : null;
    const looped = ostLooped(info);
    const here = play.on && play.ostSection >= 0 ? play.ostSection : (info && info.sections ? info.sections.current : 0);
    const html = !looped ? '' : info.sections.bars.map((bars, k) => {
      const title = k === play.ostQueue ? 'Section ' + (k + 1) + ' comes in next — tap again to change your mind'
        : play.on ? (k === here ? 'Section ' + (k + 1) + ' is going round' : 'Section ' + (k + 1) + ' next')
        : 'Section ' + (k + 1) + ' (' + bars + (bars === 1 ? ' bar' : ' bars') + ')';
      return '<button class="sec-chip' + (k === here ? ' active' : '') + (k === play.ostQueue ? ' queued' : '')
        + '" data-section="' + k + '" title="' + title + '">' + (k + 1) + '</button>';
    }).join('');
    ['ost-sections', 'transport-sections'].forEach(id => {
      const el = $(id);
      if (!el) return;
      el.innerHTML = html;
      el.hidden = !looped;
    });
  }

  function chooseOstSection(k) {
    const s = sides.ost, info = state.songs.ost ? s.info : null;
    if (!s.bridge || !ostLooped(info) || k < 0 || k >= info.sections.count) return;
    if (play.on) {
      const going = play.ostSection >= 0 ? play.ostSection : info.sections.current;
      play.ostQueue = (play.ostQueue === k || k === going) ? -1 : k;
    } else {
      const next = safe(() => s.bridge.setSection(k));
      if (next) s.info = next;
      scheduleSplit();   // another section may be another size
    }
    renderOstSections();
  }

  ['ost-sections', 'transport-sections'].forEach(id => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('click', e => {
      const chip = e.target.closest('.sec-chip');
      if (!chip) return;
      e.stopPropagation();
      chooseOstSection(Number(chip.dataset.section));
    });
  });

  /* Where a pane's song came from, in a word for the heading and a
     sentence for its title: the same words the apps' own song chips use.
     A library song is live — edited in its app, it opens edited here; a
     copy is the stand's own and does not follow the app. */
  function sourceOf(side) {
    const song = state.songs[side];
    const name = APPS[side].name;
    if (!song) return { word: '', title: '' };
    if (song.src === 'library') {
      const e = sides[side].from;
      if (isSandboxId(song.id)) {
        return { word: 'Sandbox', title: name + '’s sandbox, as it is there now. Change it in ' + name + ' and it changes here.' };
      }
      if (e && e.book) return { word: e.book, title: 'From the “' + e.book + '” book of the Teacher Library, in ' + name + '.' };
      if (e && e.received) return { word: 'Shared', title: 'Shared with you, in your ' + name + ' library.' };
      return { word: 'Library', title: 'From your ' + name + ' library. Change it there and it changes here.' };
    }
    return { word: 'Copy', title: 'A copy kept on the stand' + (state.pairingId ? ', in this arrangement' : '')
      + '. Changing it in ' + name + ' does not change it here.' };
  }


  /* ==================================================================
     SOUND
     ------------------------------------------------------------------
     The Music Stand owns the only AudioContext. Each side has its own gain on it
     (the mixer's volume), and in front of that a gate that lasts one
     play: the apps connect to the gate in place of the speakers. Notes
     are scheduled a little ahead of time, so on Stop some are already
     waiting in the audio graph — closing that play's gate silences them,
     and the next play gets a fresh one.

     The apps' sound code reads `currentTime` once per note and schedules
     everything from that reading. What they are handed is a view of the
     context whose `currentTime` the Music Stand can set: while a note is being
     sounded it reads as the moment the note is due. So a note is placed
     on the audio clock to the sample, not left to when a timer fires —
     without either app, or the shared instrument library, knowing.
     ================================================================== */

  const audio = { ctx: null, timed: null, master: null, gain: {}, gate: {} };

  function makeTimedContext(ctx) {
    let at = null;
    const view = new Proxy(ctx, {
      get(target, prop) {
        if (prop === 'currentTime') return at != null ? at : target.currentTime;
        const value = Reflect.get(target, prop, target);
        return typeof value === 'function' ? value.bind(target) : value;
      },
      set(target, prop, value) { return Reflect.set(target, prop, value, target); }
    });
    return {
      ctx: view,
      /* run `fn` with the clock reading `time` — never in the past */
      soundAt(time, fn) {
        at = Math.max(time, ctx.currentTime);
        try { fn(); } finally { at = null; }
      }
    };
  }

  function ensureAudio() {
    if (!audio.ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      const ctx = new Ctor({ latencyHint: 'interactive' });
      audio.ctx = ctx;
      audio.timed = makeTimedContext(ctx);
      audio.master = ctx.createGain();
      audio.master.connect(ctx.destination);
      ALL_SIDES.forEach(side => {
        const g = ctx.createGain();
        g.connect(audio.master);
        audio.gain[side] = g;
      });
      applyVolumes();
      openGates();
    }
    if (audio.ctx.state === 'suspended') audio.ctx.resume();
    return audio.ctx;
  }

  function attachSide(side) {
    const b = sides[side].bridge;
    if (b && audio.ctx) safe(() => b.attachAudio(audio.timed.ctx, audio.gate[side]));
  }

  function openGates() {
    ALL_SIDES.forEach(side => {
      const gate = audio.ctx.createGain();
      gate.connect(audio.gain[side]);
      audio.gate[side] = gate;
      attachSide(side);
    });
  }

  function closeGates() {
    if (!audio.ctx) return;
    const t = audio.ctx.currentTime;
    ALL_SIDES.forEach(side => {
      const gate = audio.gate[side];
      if (!gate) return;
      gate.gain.setValueAtTime(gate.gain.value, t);
      gate.gain.linearRampToValueAtTime(0, t + 0.015);
      setTimeout(() => gate.disconnect(), 500);
    });
  }

  /* Squared, so the slider's travel is spread evenly to the ear. */
  function applyVolumes() {
    if (!audio.ctx) return;
    ALL_SIDES.forEach(side => {
      const v = state.vol[side] / 100;
      audio.gain[side].gain.setTargetAtTime(v * v, audio.ctx.currentTime, 0.02);
    });
  }

  /* The count-in. Plain and quiet, like Ostinato Builder's metronome, and
     through the top side's gate so Stop silences it with everything else. */
  function playClick(strong, time) {
    const ctx = audio.ctx;
    if (!ctx) return;
    const t = Math.max(time, ctx.currentTime);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(strong ? 1600 : 1050, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(strong ? 0.16 : 0.09, t + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    osc.connect(gain);
    gain.connect(audio.gate[lead()] || audio.master);
    osc.start(t);
    osc.stop(t + 0.06);
  }


  /* ==================================================================
     THE SOUND LIBRARY
     ------------------------------------------------------------------
     The stand keeps its own copy of the shared instrument engine — the
     same one Ostinato Builder plays and Rhythm Poetry now sounds its
     rhythm on — so it can let a sound be heard without a frame having to
     make it. Today that is the 24 percussion instruments; the apps that
     join this stand later bring pitched instruments with them, and they
     go here, which is why what follows asks the library what it holds
     rather than naming anything.

     It is not a second way of playing the music. A pane plays its own
     score, through the same context, on the same clock — see attachAudio.
     This is for the stand's own sounds: an instrument heard in a picker
     before it is chosen, and whatever comes next.
     ================================================================== */

  const VI = window.VirtualInstruments || null;
  let library = null;

  /* Built on the stand's context, straight on to the master — a preview
     is the stand speaking, not either side, so neither side's volume and
     neither side's gate should touch it. */
  function sounds() {
    if (!VI) return null;
    if (!library) {
      const ctx = ensureAudio();
      if (!ctx) return null;
      library = VI.createKit({ audioContext: ctx, destination: audio.master, volume: 0.9 });
      library.unlock();
    }
    return library;
  }

  /* One instrument, now. `id` is the library's own — 'tom', 'shaker'. */
  function previewSound(id) {
    const k = sounds();
    if (k && k.has(id)) k.play(id, {});
  }


  /* ==================================================================
     THE CONDUCTOR
     ------------------------------------------------------------------
     Time is counted in beats from the moment Play is pressed. Each side
     hands over one pass of its piece as events in its own ticks; those
     are filed by beat, so the question "what sounds on beat g?" is a
     lookup, and the answer to "which beat of each piece is g?" is
     worked out by resolveBeat() from four landmarks:

        count-in   C beats of clicks, if asked for
        intro      L beats of ostinato alone (its first section, L times
                   round — the whole ostinato, when it has only one)
        T0         the top piece's first downbeat (the poem's, or the
                   song's: `main` below is whichever is on top)
        passes     the poem, then again if looping; the ostinato starts
                   again at every pass's downbeat, so its bar 1 always
                   lands on the poem's bar 1

     A pickup comes in on the last beat before T0, over the end of the
     intro.

     An ostinato in sections hands over the whole of itself, once
     through, in the way it is set to play — every section in turn, or
     its arranged order — and that is the pass that goes round. It does
     not start again with each pass of the poem, which would cut it off
     wherever the poem ends; it runs on from T0, round and round. Looped is
     the one exception: its pass is one section, and another chosen while
     it plays (the section buttons, or 1–4) takes over the next time the
     ostinato comes back to its top, from that beat on (`ostFrom`).

     Beats are placed on the audio clock: beat g is at
     audioAnchor + g * secPerBeat. A pump running every few milliseconds
     walks forward through the events, one at a time, and hands each to
     its app a short way (LOOKAHEAD) before it is due. Only that far is
     ever committed, so a mute or a tempo change is heard almost at once.
     The lights are timers, set to go off when each beat is heard.
     ================================================================== */

  const LOOKAHEAD = 0.12;    // seconds of sound committed ahead of time
  const PUMP_MS = 20;
  const LEAD_IN = 0.1;       // a moment to settle before beat one

  const play = {
    on: false,
    plan: null,
    audioAnchor: 0,   // ctx time of global beat 0
    spb: 0,           // seconds per beat
    beat: 0,          // the beat the cursor is in
    items: null,      // that beat's events, in time order
    index: 0,         // the next of them to hand over
    ending: false,
    timers: new Set(),
    pump: null,
    priming: false,   // Play pressed, the sound still being made ready
    token: 0,         // a start still getting ready is dropped if this moves
    ostQueue: -1,     // a Looped ostinato's section chosen while it plays
    ostSection: -1,   // the ostinato section last lit
    handedSection: null,  // …and the last one handed over
    leadUntil: 0,     // sound handed over this far ahead, round a change of section
    mainStale: false  // the top pane drew its score again (a tab pressed): read its plan again
  };

  /* A change of section redraws the ostinato's pane as it is heard, and a
     big score can hold the page up for longer than LOOKAHEAD — so the
     opening of a new section is handed over this far ahead, before the
     redraw, and cannot be made late by it. */
  const SECTION_LEAD = 0.75;

  function isPlaying() { return play.on; }

  /* `opts` goes to the timeline: `{ section }` is one section of an
     ostinato, for a Looped one that has been told to change. */
  function sidePlan(side, opts) {
    const s = sides[side];
    if (!s.bridge || !state.songs[side]) return null;
    const info = safe(() => s.bridge.info());
    const tl = safe(() => s.bridge.timeline(opts));
    if (!info || !tl || !tl.totalBeats) return null;
    s.info = info;

    const n = tl.totalBeats;
    const bt = tl.beatTicks;
    const byBeat = Array.from({ length: n }, () => []);
    tl.notes.forEach(ev => {
      const b = Math.floor(ev.tick / bt + 1e-9);
      if (b < 0 || b >= n) return;
      byBeat[b].push({
        frac: (ev.tick - b * bt) / bt,
        voice: ev.voice,
        key: String(ev.voice),
        hold: (ev.holdTicks || 0) / bt,
        gap: (ev.gapTicks || 0) / bt,
        /* The timeline's own note, handed back when it sounds — Song
           Writer's carries its pitches. A CUE is no sound, only a moment
           for the pane to show (Song Writer lights each column as it is
           heard, between the beats too): show(), muted or not. */
        event: ev,
        cue: !!ev.cue
      });
    });
    /* Which section each beat is in, and which beat of it, for an
       ostinato in sections; null otherwise, and the beat is lit as it is. */
    const passes = Array.isArray(tl.passes) && info.sections ? tl.passes : null;
    let secOf = null, localOf = null;
    if (passes) {
      secOf = new Array(n);
      localOf = new Array(n);
      passes.forEach(p => {
        for (let b = 0; b < p.beats && p.beat + b < n; b++) {
          secOf[p.beat + b] = p.section;
          localOf[p.beat + b] = b;
        }
      });
    }
    return {
      info: info,
      n: n,
      byBeat: byBeat,
      bpb: Math.max(1, info.beatsPerMeasure),
      pickup: info.pickupBeats || 0,
      // one time round the first section: what the intro goes round
      first: passes ? passes[0].beats : n,
      // more than one pass (Continuous, Arranged): not cut short by the poem
      runsOn: !!(passes && passes.length > 1),
      secOf: secOf,
      localOf: localOf
    };
  }

  // A Looped ostinato in sections: the one kind whose section is chosen while it plays
  function ostLooped(info) {
    return !!(info && info.sections && info.sections.mode === 'loop');
  }

  /* `main` is the top piece — the poem, or the song — and `side` says
     which; `lead` (an older name) is whichever piece counts the count-in:
     the top one, or the ostinato when it is alone. */
  function buildPlan() {
    const side = lead();
    const main = sidePlan(side);
    const ost = sidePlan('ost');
    if (!main && !ost) return null;

    const first = main || ost;
    /* one bar of the lead piece — two of a bar of two (EVMCountIn.beats) */
    const C = state.countIn ? EVMCountIn.beats(first.bpb) : 0;
    const pk = main ? main.pickup : 0;
    const L = (main && ost) ? state.leadIn * ost.first : 0;
    let T0 = C + L;
    if (main && L === 0) T0 = Math.max(T0, pk);

    return {
      side: side,
      main: main,
      ost: ost,
      lead: first,
      C: C,
      L: L,
      T0: T0,
      pk: pk,
      mainStart: main ? T0 - pk : Infinity,
      ostStart: ost ? (main ? T0 - L : T0) : Infinity,
      ostFrom: -Infinity    // where a Looped ostinato last changed section
    };
  }

  /* Which beat of each piece global beat g is, or null where a side is
     silent. `end` marks the first beat past the end, when not looping. */
  function resolveBeat(plan, g) {
    const r = { pb: null, ob: null, pass: 0, click: 0, end: false };
    const firstSound = Math.min(plan.mainStart, plan.ostStart);

    if (g < firstSound) {
      if (g < plan.C) r.click = g % plan.lead.bpb === 0 ? 2 : 1;
      return r;
    }

    const poem = plan.main, ost = plan.ost;
    if (poem) {
      if (g >= plan.mainStart) {
        const rel = g - plan.mainStart;
        const k = Math.floor(rel / poem.n);
        if (!state.loop && k >= 1) { r.end = true; return r; }
        r.pass = k;
        r.pb = rel - k * poem.n;
      }
      if (ost && g >= plan.ostStart) {
        if (g < plan.T0) {
          // the intro: the first section, round and round, ending on T0
          r.ob = mod(g - Math.max(plan.ostStart, plan.ostFrom), ost.first);
        } else {
          /* Each pass of the poem starts the ostinato again — unless it is
             a whole order of sections, which would then never get past
             the ones that fit in one pass; that goes on through, from T0. */
          const k = Math.floor((g - plan.mainStart) / poem.n);
          const base = ost.runsOn ? plan.T0 : plan.T0 + k * poem.n;
          r.ob = mod(g - Math.max(base, plan.ostFrom), ost.n);
        }
      }
    } else if (ost) {
      const rel = g - Math.max(plan.ostStart, plan.ostFrom);
      const k = Math.floor(rel / ost.n);
      if (!state.loop && k >= 1) { r.end = true; return r; }
      r.pass = k;
      r.ob = rel - k * ost.n;
    }
    if (r.ob != null && ost.secOf) {
      r.os = ost.secOf[r.ob];
      r.ol = ost.localOf[r.ob];
    }
    return r;
  }

  /* One beat's events, in time order. The beat marker comes after any
     notes at the same instant, so sound goes out first. */
  function beatItems(g) {
    const plan = play.plan;
    /* The top pane changed what it shows (paneViewed): its plan is read
       again here, between two beats — the same music in the same beats
       (anything else waits for the next Play), now pointing at the page
       as it is drawn. */
    if (play.mainStale) {
      play.mainStale = false;
      const again = plan.main ? sidePlan(plan.side) : null;
      if (again && again.n === plan.main.n && again.pickup === plan.main.pickup) plan.main = again;
    }
    let r = resolveBeat(plan, g);
    /* A Looped ostinato back at its top, with another section chosen:
       that one takes over from here. Beats are asked for in order, once
       each, so this happens exactly once, on the beat it should. */
    if (r.ob === 0 && play.ostQueue >= 0 && plan.ost) {
      const next = sidePlan('ost', { section: play.ostQueue });
      play.ostQueue = -1;
      if (next) {
        plan.ost = next;
        plan.ostFrom = g;
        r = resolveBeat(plan, g);
      }
    }
    const items = [];
    if (r.end) {
      items.push({ frac: 0, kind: 'end' });
      return items;
    }
    if (r.pb != null) plan.main.byBeat[r.pb].forEach(ev => items.push({ frac: ev.frac, kind: 'main', ev: ev }));
    if (r.ob != null) plan.ost.byBeat[r.ob].forEach(ev => items.push({ frac: ev.frac, kind: 'ost', ev: ev }));
    items.push({ frac: 0, kind: 'beat', r: r });
    items.sort((a, b) => a.frac - b.frac || (a.kind === 'beat') - (b.kind === 'beat'));
    return items;
  }

  function itemTime(g, item) {
    return play.audioAnchor + (g + item.frac) * play.spb;
  }

  /* When an audio time will be heard, in performance.now() terms — for
     the lights, which should change with the sound rather than with the
     scheduling of it. */
  function heardAt(time) {
    const ctx = audio.ctx;
    const latency = (ctx.outputLatency || ctx.baseLatency || 0);
    return performance.now() + (time - ctx.currentTime + latency) * 1000;
  }

  function later(perfDue, fn) {
    const id = setTimeout(() => { play.timers.delete(id); safe(fn); },
                          Math.max(0, perfDue - performance.now()));
    play.timers.add(id);
  }

  function clearTimers() {
    play.timers.forEach(clearTimeout);
    play.timers.clear();
  }

  function pump() {
    if (!play.on || play.ending || play.priming) return;
    let horizon = Math.max(audio.ctx.currentTime + LOOKAHEAD, play.leadUntil);
    for (let guard = 0; guard < 2000; guard++) {
      if (!play.items) { play.items = beatItems(play.beat); play.index = 0; }
      if (play.index >= play.items.length) {
        play.beat++;
        play.items = null;
        continue;
      }
      const item = play.items[play.index];
      const time = itemTime(play.beat, item);
      if (time > horizon) break;
      dispatch(play.beat, item, time);
      play.index++;
      if (play.ending) break;
      horizon = Math.max(horizon, play.leadUntil);
    }
  }

  function dispatch(g, item, time) {
    if (item.kind === 'main') soundMain(item.ev, time);
    else if (item.kind === 'ost') soundOst(item.ev, time);
    else if (item.kind === 'beat') {
      if (item.r.click) playClick(item.r.click === 2, time);
      const r = item.r;
      /* the first beat of another ostinato section: hand its opening over
         now, ahead of the redraw that lighting it will cause */
      if (r.os != null && r.os !== play.handedSection) {
        if (play.handedSection != null) play.leadUntil = time + SECTION_LEAD;
        play.handedSection = r.os;
      }
      later(heardAt(time), () => onBeat(g, r));
    } else if (item.kind === 'end') {
      play.ending = true;
      later(heardAt(time), () => stopPlayback());
    }
  }

  /* The top piece's note. A poem is told how to sound (Pitch or Drum,
     and how strong); a song sounds as Song Writer would, from the note it
     handed over. A cue is shown, not sounded — when it is heard, whether
     or not its voice is muted. */
  function soundMain(ev, time) {
    const side = play.plan.side;
    const b = sides[side].bridge;
    if (!b) return;
    if (ev.cue) {
      if (typeof b.show === 'function') later(heardAt(time), () => b.show(ev.event));
      return;
    }
    if (state.mute[side] || state.voiceMute[side][ev.key]) return;
    const opts = side === 'poem'
      ? { holdMs: ev.hold * play.spb * 1000, style: state.wordsSound, strength: state.wordsStrength }
      : { holdMs: ev.hold * play.spb * 1000, event: ev.event };
    safe(() => audio.timed.soundAt(time, () => b.sound(ev.voice, opts)));
  }

  function soundOst(ev, time) {
    if (state.mute.ost || state.voiceMute.ost[ev.key]) return;
    const b = sides.ost.bridge;
    if (!b) return;
    /* the note itself goes back too: a tambourine is played the way it is written */
    const opts = { gapMs: ev.gap * play.spb * 1000, event: ev.event };
    safe(() => audio.timed.soundAt(time, () => b.sound(ev.voice, opts)));
  }

  function onBeat(g, r) {
    const top = play.plan ? play.plan.side : lead();
    if (sides[top].bridge && state.songs[top]) safe(() => sides[top].bridge.highlight(r.pb == null ? -1 : r.pb));
    if (sides.ost.bridge && state.songs.ost) {
      /* in sections, the beat of its own section — which the pane brings
         on screen first, if it is not showing */
      if (r.os != null) safe(() => sides.ost.bridge.highlight(r.ol, r.os));
      else safe(() => sides.ost.bridge.highlight(r.ob == null ? -1 : r.ob));
    }
    if (r.os != null && r.os !== play.ostSection) {
      play.ostSection = r.os;
      renderOstSections();
    }
    updateReadout(g, r);
  }

  /* Play does not start the instant it is pressed. The sound is made
     ready first — the context resumed and waited for, a sleeping speaker
     woken (EVMCountIn.prime) — and only then is beat one placed on the
     clock. With a count-in it waits a moment longer: the count has to be
     right from its first click, or nobody can come in on bar 1. */
  async function startPlayback() {
    const plan = buildPlan();
    if (!plan) {
      toast('Choose ' + APPS[lead()].a + ' or an ostinato first');
      return;
    }
    const ctx = ensureAudio();
    if (!ctx) {
      toast('This browser cannot play sound');
      return;
    }
    closePopovers();
    if (play.on) stopPlayback();
    const token = ++play.token;
    openGates();

    play.plan = plan;
    play.on = true;
    play.priming = true;
    play.ending = false;
    play.ostQueue = -1;
    play.ostSection = -1;
    play.handedSection = null;
    play.leadUntil = 0;
    play.mainStale = false;
    setPlayGlyph(true);

    /* The card is up at once, so the room knows a count is coming while
       the sound is still being made ready. */
    const clicks = countClicks(plan);
    if (clicks > 0) EVMCountIn.open(clicks, plan.lead.bpb);

    const ready = await EVMCountIn.prime(ctx, { warm: clicks > 0 ? 0.35 : 0.12 });
    if (token !== play.token || !play.on) return;   // stopped while it was getting ready
    if (!ready) {
      stopPlayback();
      toast('The sound would not start — press Play again');
      return;
    }

    play.priming = false;
    play.spb = 60 / state.bpm;
    play.audioAnchor = ctx.currentTime + LEAD_IN;
    play.beat = 0;
    play.items = null;
    play.index = 0;
    if (clicks > 0) showCount();
    pump();
    clearInterval(play.pump);
    play.pump = setInterval(pump, PUMP_MS);
  }

  /* The clicks actually sounded: the count-in, less any beat a pickup
     has already taken — the pickup comes in on the count's last beat. */
  function countClicks(plan) {
    return Math.max(0, Math.min(plan.C, plan.mainStart, plan.ostStart));
  }

  /* The card, lit from the plan: each number as its click is heard, and
     gone as the first note sounds. Worked out again after a change of
     tempo, since the clicks still to come have moved. */
  function showCount() {
    const n = countClicks(play.plan);
    const times = [];
    for (let g = 0; g < n; g++) times.push(heardAt(play.audioAnchor + g * play.spb));
    EVMCountIn.run(times, heardAt(play.audioAnchor + n * play.spb));
  }

  function stopPlayback() {
    const was = play.on;
    play.token++;
    play.priming = false;
    EVMCountIn.close();
    play.on = false;
    play.ending = false;
    clearInterval(play.pump);
    play.pump = null;
    clearTimers();
    if (was) closeGates();
    ALL_SIDES.forEach(side => {
      const b = sides[side].bridge;
      if (b && state.songs[side]) safe(() => b.stop());
    });
    ['readout-lead', 'readout-ost', 'where-poem', 'where-song', 'where-ost'].forEach(id => { $(id).textContent = ''; });
    play.ostQueue = -1;
    play.ostSection = -1;
    // a Looped ostinato may have stopped on another section than it started on
    if (sides.ost.bridge && state.songs.ost) sides.ost.info = safe(() => sides.ost.bridge.info(), sides.ost.info);
    renderOstSections();
    setPlayGlyph(false);
    ALL_SIDES.forEach(side => { if (sides[side].stale) reopen(side); });
    if (standStale) { standStale = false; setTimeout(catchUp, 0); }
  }

  /* A question while the music plays: the page stands still, but the
     music's clock does not, and every note that came due meanwhile would
     sound at once. So the music waits too, and goes on where it was. */
  function askOverMusic(question) {
    const from = play.on && !play.priming && audio.ctx ? audio.ctx.currentTime : null;
    const yes = confirm(question);
    if (from !== null && play.on) {
      play.audioAnchor += audio.ctx.currentTime - from;
      if (play.beat < countClicks(play.plan)) showCount();
    }
    return yes;
  }

  function togglePlayback() {
    if (play.on) stopPlayback(); else startPlayback();
  }

  /* A new tempo takes effect from where the music is, not from the top.
     Everything already handed over keeps its time; the clock is
     re-anchored so the next event not yet handed over lands exactly where
     it would have, and everything after it follows the new tempo. */
  function retime() {
    if (!play.on || play.priming) return;   // still getting ready: the start reads the tempo afresh
    const newSpb = 60 / state.bpm;
    const items = play.items || beatItems(play.beat);
    const item = items[Math.min(play.index, items.length - 1)];
    const pos = play.beat + (item ? item.frac : 0);
    const keep = play.audioAnchor + pos * play.spb;
    play.spb = newSpb;
    play.audioAnchor = keep - pos * newSpb;
    if (play.beat < countClicks(play.plan)) showCount();
  }

  function setPlayGlyph(playing) {
    const btn = $('play-btn');
    btn.classList.toggle('playing', playing);
    $('play-glyph').textContent = playing ? '■' : '▶';
  }

  function updateReadout(g, r) {
    const plan = play.plan;
    if (!plan) return;
    const poemEl = $('readout-lead'), ostEl = $('readout-ost');
    let p = '', o = '';

    if (r.click) {
      const count = 'Count-in ' + (g + 1);
      if (plan.main) p = count; else o = count;
    }
    if (plan.main && !r.click) {
      if (r.pb == null) p = 'Intro';
      else if (r.pb < plan.pk) p = 'Pickup';
      else {
        const bar = Math.floor((r.pb - plan.pk) / plan.main.bpb) + 1;
        p = 'Bar ' + bar + ' of ' + barsOf(plan.main.info) + (r.pass > 0 ? ' · round ' + (r.pass + 1) : '');
      }
    }
    if (plan.ost && r.ob != null) {
      const sec = plan.ost.info.sections;
      if (r.os != null && sec) {
        const bar = Math.floor(r.ol / plan.ost.bpb) + 1;
        o = 'Section ' + (r.os + 1) + ' · bar ' + bar + ' of ' + sec.bars[r.os];
      } else {
        const bar = Math.floor(r.ob / plan.ost.bpb) + 1;
        o = 'Bar ' + bar + ' of ' + barsOf(plan.ost.info);
      }
    }
    poemEl.textContent = p;
    ostEl.textContent = o;
    /* The same words in each pane's heading, beside the score they are
       about; the toolbar's copy is for present mode, where the headings
       are hidden. */
    $('where-' + plan.side).textContent = p;
    $('where-ost').textContent = o;
  }


  /* ==================================================================
     TEMPO
     ================================================================== */

  const bpmBtn = $('bpm-btn');
  const bpmValue = $('bpm-value');

  /* A lesson can keep the tempo inside a range, or hold it still
     (SET UP FOR STUDENTS): every way of setting it comes through here. */
  function tempoBounds() {
    const r = lessonRules();
    return r ? [r.tempo.min, r.tempo.max] : [BPM_MIN, BPM_MAX];
  }
  function tempoLocked() { const r = lessonRules(); return !!(r && r.tempo.locked); }

  function setBpm(value, opts) {
    const b = tempoBounds();
    const v = clamp(Math.round(Number(value) || state.bpm), b[0], b[1]);
    const changed = v !== state.bpm;
    state.bpm = v;
    bpmValue.textContent = String(v);
    if (changed) { retime(); saveSession(); }
  }

  /* Tap to type, as in Rhythm Poetry. The number is taken as soon as it
     is a real tempo — focus can fail to land in a background tab — and
     the box closes on Enter, on blur, or on a tap anywhere else. */
  bpmBtn.addEventListener('click', () => {
    if (bpmBtn.querySelector('.bpm-input')) return;
    if (tempoLocked()) { toast('Your teacher set the tempo for this lesson'); return; }
    $('bpm-gauge-wrap').classList.remove('show');
    const before = state.bpm;
    const unit = bpmBtn.querySelector('.bpm-unit');
    const input = document.createElement('input');
    input.type = 'number';
    input.inputMode = 'numeric';
    const bounds = tempoBounds();
    input.min = String(bounds[0]);
    input.max = String(bounds[1]);
    input.value = String(state.bpm);
    input.className = 'bpm-input';
    input.setAttribute('aria-label', 'Tempo in beats per minute');
    bpmBtn.replaceChildren(input);
    input.focus();
    input.select();

    const typed = () => {
      const n = parseInt(input.value, 10);
      return n >= bounds[0] && n <= bounds[1] ? n : null;
    };
    let closed = false;
    const close = keep => {
      if (closed) return;
      closed = true;
      document.removeEventListener('pointerdown', onOutside, true);
      if (!keep) setBpm(before);
      bpmBtn.replaceChildren(bpmValue, unit);
      bpmValue.textContent = String(state.bpm);
    };
    const onOutside = ev => { if (ev.target !== input) close(true); };
    input.addEventListener('input', () => { const n = typed(); if (n !== null) setBpm(n); });
    input.addEventListener('blur', () => close(true));
    input.addEventListener('click', ev => ev.stopPropagation());
    input.addEventListener('keydown', ev => {
      if (ev.key === 'Enter') { ev.preventDefault(); close(true); }
      else if (ev.key === 'Escape') { ev.preventDefault(); close(false); }
      else if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        setBpm(state.bpm + (ev.key === 'ArrowUp' ? 1 : -1) * (ev.shiftKey ? 5 : 1));
        input.value = String(state.bpm);
      }
    });
    setTimeout(() => document.addEventListener('pointerdown', onOutside, true), 0);
  });

  /* Hover to slide, as in Rhythm Poetry: a slider above the button, for a
     real mouse only (on a board or a touch laptop a tap would open it on
     top of its own typing). A short grace period lets the mouse cross the
     gap from the button to the slider. */
  (function tempoGauge() {
    const wrap = $('bpm-gauge-wrap'), slider = $('bpm-gauge'), label = $('bpm-gauge-label');
    let hideTimer = null, dragging = false;
    const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    function show() {
      if (!fine() || bpmBtn.querySelector('.bpm-input') || tempoLocked()) return;
      clearTimeout(hideTimer);
      const bounds = tempoBounds();
      slider.min = String(bounds[0]);
      slider.max = String(bounds[1]);
      slider.value = String(state.bpm);
      label.textContent = state.bpm + ' BPM';
      wrap.classList.add('show');
      const r = bpmBtn.getBoundingClientRect();
      const w = wrap.offsetWidth || 260;
      wrap.style.bottom = (window.innerHeight - r.top + 10) + 'px';
      wrap.style.left = clamp(r.left + r.width / 2 - w / 2, 10, window.innerWidth - w - 10) + 'px';
    }
    function scheduleHide() {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => { if (!dragging) wrap.classList.remove('show'); }, 150);
    }
    bpmBtn.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(); });
    bpmBtn.addEventListener('mouseleave', scheduleHide);
    wrap.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    wrap.addEventListener('mouseleave', scheduleHide);
    slider.addEventListener('pointerdown', () => { dragging = true; });
    window.addEventListener('pointerup', () => { if (dragging) { dragging = false; scheduleHide(); } });
    slider.addEventListener('input', () => {
      const v = parseInt(slider.value, 10);
      label.textContent = v + ' BPM';
      setBpm(v);
    });
  })();


  /* ==================================================================
     COUNT-IN, INTRO, LOOP
     ================================================================== */

  function syncSequence() {
    $('countin-btn').classList.toggle('on', state.countIn);
    $('countin-btn').setAttribute('aria-checked', String(state.countIn));
    $('loop-btn').setAttribute('aria-pressed', String(state.loop));
    document.querySelectorAll('#leadin-seg [data-leadin]').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.leadin) === state.leadIn);
    });
  }

  $('countin-btn').addEventListener('click', () => {
    state.countIn = !state.countIn;
    syncSequence();
    saveSession();
    if (play.on) toast('The count-in starts with the next play');
  });
  $('loop-btn').addEventListener('click', () => {
    state.loop = !state.loop;
    syncSequence();
    saveSession();
  });
  document.querySelectorAll('#leadin-seg [data-leadin]').forEach(b => {
    b.addEventListener('click', () => {
      state.leadIn = Number(b.dataset.leadin);
      syncSequence();
      saveSession();
      if (play.on) toast('The intro changes with the next play');
    });
  });


  /* ==================================================================
     MIXER
     ================================================================== */

  /* Whether the ostinato's instruments may be changed from here. The app
     answers, not this file: a lesson can lock the instruments, and a
     locked line has to stay locked wherever it is being looked at.
     Asked once a render, because every row asks. */
  let swapOffered = false;

  function refreshSwapOffered() {
    const b = sides.ost.bridge;
    if (!b || typeof b.instruments !== 'function' || !state.songs.ost) {
      swapOffered = false;
      return;
    }
    const got = safe(() => b.instruments(null), null);
    const r = lessonRules();
    swapOffered = !!(got && got.editable && got.items && got.items.length > 1) && !(r && !r.ost.instruments);
  }

  function canSwapInstrument(side) { return side === 'ost' && swapOffered; }

  /* One voice, as it reads in the mixer: a picture and a name. The
     picture is the instrument and the name is the switch — the same two
     things, in the same order, as the track head in Ostinato Builder, so
     a line muted in a pane and a line muted here are plainly the one
     line. A voice with no picture (the poem's two) is only the switch. */
  function voiceRow(side, voice) {
    const row = document.createElement('div');
    row.className = 'voice-row';

    const muted = !!state.voiceMute[side][String(voice.id)];

    if (voice.image) {
      const pic = document.createElement(canSwapInstrument(side) ? 'button' : 'div');
      pic.className = 'voice-pic' + (muted ? ' muted' : '');
      const img = document.createElement('img');
      img.src = voice.image;
      img.alt = '';
      pic.appendChild(img);
      if (canSwapInstrument(side)) {
        pic.title = 'Change this instrument';
        pic.setAttribute('aria-label', 'Change ' + voice.label);
        pic.addEventListener('click', () => openInstrumentSheet(voice.id, true));
      } else {
        pic.title = voice.label;
      }
      row.appendChild(pic);
    }

    const btn = document.createElement('button');
    btn.className = 'voice-btn';
    btn.classList.toggle('muted', muted);
    const label = document.createElement('span');
    label.className = 'voice-label';
    label.textContent = voice.label;
    const st = document.createElement('span');
    st.className = 'voice-state';
    st.textContent = muted ? 'Off' : 'On';
    btn.append(label, st);
    btn.title = (muted ? 'Turn on ' : 'Turn off ') + voice.label;
    btn.addEventListener('click', () => setVoiceMute(side, voice.id, !muted));
    row.appendChild(btn);

    return row;
  }

  /* The one place a voice is muted, wherever the asking came from — the
     mixer here or the badge on the instrument in the pane. The pane is
     told either way, so the two never show different answers. */
  function setVoiceMute(side, id, muted) {
    const k = String(id);
    if (muted) state.voiceMute[side][k] = true;
    else delete state.voiceMute[side][k];
    pushVoiceMute(side, id, muted);
    renderMixer();
    saveSession();
  }

  function pushVoiceMute(side, id, muted) {
    const b = sides[side].bridge;
    if (b && typeof b.setVoiceMuted === 'function') safe(() => b.setVoiceMuted(id, muted));
  }

  /* After a song is opened, the whole picture at once: the pane has just
     seeded itself from the piece's own mutes, and this puts back anything
     the stand is keeping on top of them (a pairing's, a session's). */
  function pushVoiceMutes(side) {
    const info = sides[side].info;
    if (!info) return;
    (info.voices || []).forEach(v => {
      pushVoiceMute(side, v.id, !!state.voiceMute[side][String(v.id)]);
    });
  }

  function renderMixer() {
    refreshSwapOffered();
    ALL_SIDES.forEach(side => {
      const box = $('mixer-' + side);
      box.innerHTML = '';
      const info = state.songs[side] && sides[side].info;
      if (!info) {
        const empty = document.createElement('div');
        empty.className = 'mixer-empty';
        empty.textContent = 'No ' + APPS[side].noun + ' chosen yet.';
        box.appendChild(empty);
      } else {
        info.voices.forEach(v => box.appendChild(voiceRow(side, v)));
      }
      $('vol-' + side).value = String(state.vol[side]);
    });
    $('words-tone').classList.toggle('active', state.wordsSound === 'tone');
    $('words-drum').classList.toggle('active', state.wordsSound === 'drum');
    syncStrength();
    $('mixer-ost-note').hidden = !(state.songs.ost && canSwapInstrument('ost'));
  }

  /* What x2 means depends on which sound is playing, so it is written
     out rather than left as a number to be tried. The words are Rhythm
     Poetry's own — one switch, said the same way in both places. */
  const STRENGTH_WORDS = {
    tone: ['One voice on every note.',
           'The note, and the octave above it.',
           'The note, and the two octaves above it.'],
    drum: ['Tom and shaker together.',
           'Tom, shaker and snare.',
           'Tom, shaker, snare and claves.']
  };

  function syncStrength() {
    document.querySelectorAll('#mixer-pop [data-strength]').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.strength) === state.wordsStrength);
    });
    $('strength-note').textContent =
      STRENGTH_WORDS[state.wordsSound][state.wordsStrength - 1];
  }

  ALL_SIDES.forEach(side => {
    $('vol-' + side).addEventListener('input', e => {
      state.vol[side] = Number(e.target.value);
      applyVolumes();
      saveSession();
    });
  });
  $('words-tone').addEventListener('click', () => { state.wordsSound = 'tone'; renderMixer(); saveSession(); });
  $('words-drum').addEventListener('click', () => { state.wordsSound = 'drum'; renderMixer(); saveSession(); });
  document.querySelectorAll('#mixer-pop [data-strength]').forEach(b => {
    b.addEventListener('click', () => {
      state.wordsStrength = Number(b.dataset.strength);
      syncStrength();
      saveSession();
    });
  });

  /* ---- changing an instrument ----
     The kit is the app's, and so is the answer about which of it this
     piece may use — the stand only draws it and plays the one tapped, so
     an instrument can be heard before it is taken. What comes back is an
     edit like any other made in a pane: the ostinato on this stand
     becomes its own copy, and the one in the library is not touched. */
  const instrumentSheet = $('instrument-sheet');
  let pickingVoice = null;
  let pickedFromMixer = false;

  /* From a picture in the mixer, or from the instrument's own picture
     in the pane (bridge.onInstrumentPick). Only the mixer is put back
     afterwards — a pane's picture was pressed where the answer shows. */
  function openInstrumentSheet(voiceId, fromMixer) {
    const b = sides.ost.bridge;
    if (!b || typeof b.instruments !== 'function') return;
    const got = safe(() => b.instruments(voiceId), null);
    if (!got || !got.editable || !got.items || !got.items.length) return;
    if (lessonRules() && !lessonRules().ost.instruments) return;

    pickingVoice = voiceId;
    pickedFromMixer = !!fromMixer;
    const grid = $('instrument-grid');
    grid.innerHTML = '';
    got.items.forEach(item => {
      const card = document.createElement('button');
      card.className = 'instrument-card' + (item.id === got.current ? ' selected' : '');
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.alt || '';
      const name = document.createElement('span');
      name.textContent = item.label;
      card.append(img, name);
      card.addEventListener('click', () => chooseInstrument(item.id));
      grid.appendChild(card);
    });
    instrumentSheet.querySelector('.sheet').style.setProperty('--side', 'var(--ost)');
    openSheet(instrumentSheet);
  }

  function chooseInstrument(id) {
    const b = sides.ost.bridge;
    if (!b) return;
    previewSound(id);                       // heard as it is taken
    const info = safe(() => b.setInstrument(pickingVoice, id), null);
    if (!info) return;
    pickingVoice = null;
    closeSheet(instrumentSheet);
    /* The stand asked for the change, so the pane will not report it —
       nothing in there was reached for. It is still an edit. */
    paneEdited('ost');
    if (pickedFromMixer) togglePopover($('mixer-pop'), $('mixer-btn'));
  }

  document.querySelectorAll('.pane-mute').forEach(btn => {
    btn.addEventListener('click', () => {
      const side = btn.dataset.side;
      state.mute[side] = !state.mute[side];
      refreshHeads();
      saveSession();
    });
  });


  /* ==================================================================
     LAYOUT
     ------------------------------------------------------------------
     One number, --split, is the top score's share of the room; order and
     arrangement are attributes. None of it reloads a frame — each app
     sees its window change size and re-fits its own score, the same as
     if the browser had been resized.

     Left to itself ('auto'), the stacked layout asks the ostinato how
     tall a page of it is at this width and gives it exactly that, so
     it is drawn as large as its width allows, and the poem gets the
     rest. Dragging the line takes over; double-clicking gives it back.
     ================================================================== */

  const panesEl = $('panes');
  const divider = $('divider');

  /* Below this a screen is a column and nothing else will do, whatever
     anyone has asked for: two scores side by side on a phone are two
     scores nobody can read. */
  const NARROW_W = 640;

  /* What is actually on screen. With the arrangement left to the stand
     this is the solver's answer, so it cannot be read back off the
     setting — and everything that measures the room needs the answer,
     not the setting. */
  /* Where Automatic starts: side by side on a computer or any screen
     wider than it is tall, one above the other on a screen held upright.
     The solver moves off it only when the other arrangement draws the two
     scores clearly larger (see `better`). */
  const shapeDefault = () => (window.innerWidth >= window.innerHeight ? 'side' : 'stacked');
  let liveArrange = shapeDefault();
  let liveLandscape = window.innerWidth >= window.innerHeight;

  function effectiveArrange() { return liveArrange; }

  function isNarrow() { return window.innerWidth <= NARROW_W; }

  function applyArrangeAttrs(arrange) {
    if (isNarrow()) arrange = 'stacked';
    liveArrange = arrange;
    document.body.classList.toggle('narrow', isNarrow());
    panesEl.dataset.arrange = arrange;
    document.body.classList.toggle('arrange-side', arrange === 'side');
    divider.setAttribute('aria-orientation', arrange === 'side' ? 'vertical' : 'horizontal');
  }

  function applyArrangement() {
    /* Left to the stand, the arrangement on screen stands until the
       solver says otherwise — applySplit() is a moment away, and
       flicking to a default in between would be a visible twitch. */
    applyArrangeAttrs(state.layout.arrange === 'auto' ? liveArrange : state.layout.arrange);
    const arrange = effectiveArrange();
    panesEl.dataset.first = state.layout.first;
    panesEl.dataset.show = state.layout.show;
    panesEl.dataset.lead = state.lead;

    $('arrange-auto').classList.toggle('active', state.layout.arrange === 'auto');
    $('arrange-stacked').classList.toggle('active', state.layout.arrange === 'stacked');
    $('arrange-side').classList.toggle('active', state.layout.arrange === 'side');
    $('first-lead').classList.toggle('active', state.layout.first === 'lead');
    $('first-ost').classList.toggle('active', state.layout.first === 'ost');
    document.querySelectorAll('[data-show-tab]').forEach(b => {
      const on = b.dataset.showTab === state.layout.show;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    $('split-auto').classList.toggle('active', currentSplit() === 'auto');
    $('split-even').classList.toggle('active', currentSplit() === 0.5);
    applySplit();
  }

  /* ==================================================================
     FITTING TWO SCORES INTO ONE SCREEN
     ------------------------------------------------------------------
     The hard part of a stand is not sharing the room out. It is that a
     score has a shape, and the room has a shape, and they are usually
     not the same shape: a band of eight instruments over one bar is a
     tall, narrow thing, and a poem is a long, thin one, and a screen is
     neither. Giving a tall score a wide, short band leaves most of the
     band empty however the line between the panes is moved.

     So a score is not asked how big it is. It is asked what shapes it
     can be — `sizing().layouts`, one entry per number of bars to a line
     — and the stand chooses. Ostinato Builder answers with its Lines
     layout (bars across, then again underneath); Rhythm Poetry with its
     bars to a line. Three things are chosen together, because each one
     changes what the others are worth:

        arrangement  one above the other, or side by side
        shape        how many bars to a line, for each score
        split        where the line between the panes goes

     Every combination is tried and scored by the size of the SMALLER of
     the two scores — the one that decides whether a class at the back of
     the room can read this. Everything is worked out from the box the
     panes share, not measured off the frames, so an arrangement can be
     judged without first being committed to and undone.

     This is the part that has to hold when a third app arrives. Nothing
     here knows what a poem or an ostinato is: an app publishes a menu of
     shapes and is handed a box, and that is the whole of the contract.
     ================================================================== */

  /* The room the two panes share along the split, less the line between. */
  function splitRoom() {
    return paneGeometry(effectiveArrange()).room;
  }

  function paneHeadHeight() {
    const head = sides[lead()].pane.querySelector('.pane-head');
    return (head && head.offsetParent ? head.offsetHeight : 0) + 2;
  }

  /* The two boxes an arrangement would make, without making it.
       room   the length the two panes share, along the split
       cross  each pane's other side, which neither of them shares
       chrome what each pane's heading takes off the split */
  function paneGeometry(arrange) {
    const cs = getComputedStyle(panesEl);
    const W = panesEl.clientWidth  - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const H = panesEl.clientHeight - parseFloat(cs.paddingTop)  - parseFloat(cs.paddingBottom);
    const side = arrange === 'side';
    /* The line between the panes is the same thickness whichever way it
       lies, and the one that is *not* its thickness is the whole width of
       the stand — so reading the wrong one takes the entire room away and
       the arrangement being judged can never win. Its thickness is simply
       the smaller of the two, whatever it is lying as right now. */
    const gap = Math.min(divider.offsetWidth, divider.offsetHeight);
    const head = paneHeadHeight();
    return {
      side: side,
      room:  Math.max(1, (side ? W : H) - gap),
      cross: Math.max(1, side ? H - head : W),
      chrome: side ? 0 : head
    };
  }

  /* One score's demand on the split, as a function of a common scale s,
     and the scale it is actually drawn at then — it stops growing once it
     has filled the side it does not share. */
  function sizeCurve(sz, geo) {
    const along  = geo.side ? sz.w : sz.h,    padAlong  = geo.side ? sz.padW : sz.padH;
    const across = geo.side ? sz.h : sz.w,    padAcross = geo.side ? sz.padH : sz.padW;
    const cap = Math.min(sz.maxScale, Math.max(0.05, (geo.cross - padAcross) / across));

    const scrolls = !!sz.scrolls;
    if (sz.mode === 'fixed') {
      return { size: () => along * sz.fixedScale + padAlong, drawn: () => sz.fixedScale, scrolls };
    }
    if (sz.mode === 'fit' && !geo.side) {
      return { size: () => along * cap + padAlong, drawn: () => cap, scrolls };
    }
    const top = sz.mode === 'fit' ? sz.maxScale : cap;
    return { size: s => along * Math.min(s, top) + padAlong, drawn: s => Math.min(s, top), scrolls };
  }

  function sizingOf(side) {
    const b = sides[side].bridge;
    const sz = b && typeof b.sizing === 'function' ? safe(() => b.sizing(), null) : null;
    return sz && sz.w && sz.h ? sz : null;
  }

  /* Whether the shape of a score is the stand's to choose. Asking for
     `auto` is what hands it over; naming a number in the View menu takes
     it back, and then there is one shape and it is the user's. A song has
     one shape: it fills its pane's width and scrolls along. */
  function shapeFree(side) {
    if (side === 'poem') return state.views.poem.measuresPerLine === 'auto';
    if (side === 'ost') return state.views.ost.measuresPerPage === 'auto' && state.views.ost.layout === 'systems';
    return false;
  }

  /* The shapes a score offers, as whole sizings. A score that offers
     none, or whose shape is not ours to choose, has exactly one: the one
     it is already in. */
  function shapeMenu(side, sz) {
    if (!shapeFree(side) || !sz.layouts || !sz.layouts.length) {
      return [Object.assign({ n: null }, sz)];
    }
    return sz.layouts.map(L => Object.assign({}, sz, { n: L.n, w: L.w, h: L.h }));
  }

  /* The largest common scale both fit at, the top score's share of the
     room there, and how big the smaller of the two is then drawn — which
     is what every choice here is judged by. */
  function solveSplit(cp, co, geo) {
    const chrome = geo.chrome * 2;
    const total = s => cp.size(s) + co.size(s) + chrome;
    const room = geo.room;
    let lo = 0.05, hi = 1.8, s;
    if (total(hi) <= room) s = hi;
    else if (total(lo) > room) {
      /* even tiny does not fit: share by what each asks for at that size */
      return { least: 0, share: (cp.size(lo) + geo.chrome) / total(lo) };
    } else {
      for (let i = 0; i < 28; i++) {
        const mid = (lo + hi) / 2;
        if (total(mid) <= room) lo = mid; else hi = mid;
      }
      s = lo;
    }
    const spare = Math.max(0, room - total(s));
    /* Room neither needs is shared out evenly — unless one of them
       SCROLLS (a song, which follows along: sizing().scrolls). Room is
       more of the song to it, and only empty paper to the other. */
    const give = cp.scrolls === co.scrolls ? 0.5 : cp.scrolls ? 1 : 0;
    return {
      least: Math.min(cp.drawn(s), co.drawn(s)),
      share: (cp.size(s) + geo.chrome + spare * give) / room
    };
  }

  /* Which arrangements are on the table. A narrow screen is a column and
     that is that; otherwise it is the user's, unless they have left it to
     the stand. */
  function arrangeChoices() {
    if (window.innerWidth <= NARROW_W) return ['stacked'];
    return state.layout.arrange === 'auto' ? ['stacked', 'side'] : [state.layout.arrange];
  }

  /* Near enough is a tie, and a tie must not make the screen jump about:
     it goes to what is already on screen — which starts as the screen's
     own shape (shapeDefault) — and then to the longer line, which is the
     choice a reader would make.
     Trap: a score's natural size shifts a little with the box it was last
     fitted into, so each arrangement can look slightly better when measured
     from the other one. A fixed preference ("ties go to side by side") made
     the second settling pass flip a portrait tablet from stacked back to
     side. Keeping what is on screen is what holds it still. */
  const TIE = 0.02;

  function better(cand, best) {
    if (!best) return true;
    if (cand.least > best.least * (1 + TIE)) return true;
    if (cand.least < best.least * (1 - TIE)) return false;
    const now = effectiveArrange();
    if (cand.arrange !== best.arrange) return cand.arrange === now;
    if (cand.leadN !== best.leadN) return (cand.leadN || 0) > (best.leadN || 0);
    return (cand.ostN || 0) > (best.ostN || 0);
  }

  function solveLayout() {
    const top = lead();
    if (!state.songs[top] || !state.songs.ost) return null;
    const sp = sizingOf(top), so = sizingOf('ost');
    if (!sp || !so) return null;

    const poems = shapeMenu(top, sp), osts = shapeMenu('ost', so);
    let best = null;
    arrangeChoices().forEach(arrange => {
      const geo = paneGeometry(arrange);
      poems.forEach(P => {
        const cp = sizeCurve(P, geo);
        osts.forEach(O => {
          const r = solveSplit(cp, sizeCurve(O, geo), geo);
          const cand = { arrange: arrange, leadN: P.n, ostN: O.n,
                         least: r.least, share: clamp(r.share, 0.15, 0.85) };
          if (better(cand, best)) best = cand;
        });
      });
    });
    return best;
  }

  /* The shape each score was promised. Asked for only when it changes —
     a setView rebuilds the score in the frame, and rebuilding it on every
     re-fit would make a drag of the line into a slideshow. */
  const shownShape = { poem: null, song: null, ost: null };

  function askForShape(side, n) {
    if (n == null || side === 'song' || shownShape[side] === n) return;
    const b = sides[side].bridge;
    if (!b) return;
    shownShape[side] = n;
    /* Sent, never written down: the stand's own view keeps saying `auto`,
       so the user's setting survives a shape being chosen for them. */
    safe(() => b.setView(side === 'poem'
      ? { measuresPerLine: n }
      : { layout: 'systems', measuresPerPage: n }));
  }

  function forgetShapes() { shownShape.poem = null; shownShape.song = null; shownShape.ost = null; }

  /* ---- a narrow screen ----
     Nothing is shared, so there is nothing to solve: each score is drawn
     as large as the width allows and given exactly the height that takes,
     and the column scrolls. The shape is chosen on the same principle as
     everywhere else, only against one dimension — the widest line that
     still comes out big enough to read, which on a phone usually means
     one bar to a line.

     The height has to be worked out here rather than left to the frame:
     a frame in a column has no height of its own to fit into, so it
     would fit to whatever it was last given and never grow. */
  const COMFORT = 1;   /* big enough; past this, prefer fewer lines */

  function widthFit(sz, w) {
    return Math.max(0.05, Math.min(sz.maxScale, (w - sz.padW) / sz.w));
  }

  function narrowShape(side, sz, w) {
    let best = null;
    shapeMenu(side, sz).forEach(S => {
      const s = widthFit(S, w);
      /* the widest line that still reads: past COMFORT the extra size is
         worth less than the scrolling it costs */
      const score = Math.min(s, COMFORT);
      if (!best || score > best.score + 1e-4
               || (Math.abs(score - best.score) <= 1e-4 && (S.n || 0) > (best.n || 0))) {
        best = { n: S.n, score: score, scale: s, h: S.h * s + S.padH };
      }
    });
    return best;
  }

  function applyNarrow() {
    const headH = paneHeadHeight();
    onStand().forEach(side => {
      const pane = sides[side].pane;
      if (!state.songs[side]) { pane.style.height = ''; return; }
      const sz = sizingOf(side);
      if (!sz) { pane.style.height = ''; return; }
      const shape = narrowShape(side, sz, sides[side].frame.clientWidth);
      if (!shape) { pane.style.height = ''; return; }
      askForShape(side, shape.n);
      /* Read the score again, because asking for a shape changed it: a
         poem set to fewer bars a line re-flows its words, and the height
         that follows from the shape we asked for is not the height of
         the shape we got. Measuring the promise instead of the thing was
         worth 140% of the pane's width. */
      const now = sizingOf(side) || sz;
      const w = sides[side].frame.clientWidth;
      pane.style.height = Math.ceil(now.h * widthFit(now, w) + now.padH + headH) + 'px';
    });
  }

  function clearNarrow() {
    ALL_SIDES.forEach(side => { sides[side].pane.style.height = ''; });
  }

  /* Put the answer on the screen. The arrangement is an attribute and the
     split is a number, so neither reloads a frame; the shapes are asked
     for last, because a frame that has just been handed a new shape is
     about to re-fit anyway. */
  function applySplit() {
    if (isNarrow()) { applyNarrow(); return; }
    clearNarrow();
    let split = currentSplit();
    if (split === 'auto' || state.layout.arrange === 'auto') {
      const best = solveLayout();
      if (best) {
        if (state.layout.arrange === 'auto') applyArrangeAttrs(best.arrange);
        if (split === 'auto') split = best.share;
        askForShape(lead(), best.leadN);
        askForShape('ost', best.ostN);
      }
    }
    if (split === 'auto') split = 0.5;
    panesEl.style.setProperty('--split', String(clamp(split, 0.12, 0.88)));
  }

  /* Each app re-fits on its own resize, a moment after ours, and the poem
     may then choose a different number of bars to a line — which changes
     what it asks for. So the auto size is worked out once the apps have
     settled, and once more after that answer has settled in turn. */
  let splitTimer = null, settleTimer = null;

  /* Fit each score to the box it has just been given. A frame does notice
     its own size changing, but only after its own delay, and the stand
     works out the next answer from what the frames report — so waiting
     for them means solving against sizes that are one step out of date.
     Asking is cheap and it is exact. */
  function refitAll() {
    onStand().forEach(side => {
      if (sides[side].bridge && state.songs[side]) safe(() => sides[side].bridge.refit());
    });
  }

  function scheduleSplit() {
    clearTimeout(splitTimer);
    clearTimeout(settleTimer);
    splitTimer = setTimeout(() => {
      applySplit();
      refitAll();
      /* Round again: a score re-fitted into its new box may be a
         different size — a poem re-flows its words — and the room is
         shared out from what the scores are, not what they were. */
      settleTimer = setTimeout(() => {
        applySplit();
        refitAll();
        setTimeout(endBooting, 350);
      }, 450);
    }, 180);
  }

  /* On the first load the scores are hidden until the sizes have settled,
     so the page does not visibly shuffle itself into place. */
  function endBooting() { document.body.classList.remove('booting'); }

  function setLayout(patch) {
    const p = Object.assign({}, patch);
    if ('split' in p) { setSplit(p.split); delete p.split; }
    Object.assign(state.layout, p);
    applyArrangement();
    scheduleSplit();
    saveSession();
  }

  $('arrange-auto').addEventListener('click', () => setLayout({ arrange: 'auto' }));
  $('arrange-stacked').addEventListener('click', () => setLayout({ arrange: 'stacked' }));
  $('arrange-side').addEventListener('click', () => setLayout({ arrange: 'side' }));
  $('first-lead').addEventListener('click', () => setLayout({ first: 'lead' }));
  $('first-ost').addEventListener('click', () => setLayout({ first: 'ost' }));
  $('split-auto').addEventListener('click', () => setLayout({ split: 'auto' }));
  $('split-even').addEventListener('click', () => setLayout({ split: 0.5 }));
  document.querySelectorAll('[data-show-tab]').forEach(b => {
    b.addEventListener('click', () => setLayout({ show: b.dataset.showTab }));
  });

  /* ---- dragging the line between them ---- */

  function leadShareAt(clientX, clientY) {
    const rect = panesEl.getBoundingClientRect();
    const cs = getComputedStyle(panesEl);
    const side = effectiveArrange() === 'side';
    const start = side ? rect.left + parseFloat(cs.paddingLeft) : rect.top + parseFloat(cs.paddingTop);
    const room = splitRoom();
    const half = (side ? divider.offsetWidth : divider.offsetHeight) / 2;
    let firstShare = ((side ? clientX : clientY) - start - half) / room;
    firstShare = clamp(firstShare, 0.12, 0.88);
    return state.layout.first === 'lead' ? firstShare : 1 - firstShare;
  }

  divider.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault();
    divider.setPointerCapture(e.pointerId);
    document.body.classList.add('dragging');
    const move = ev => {
      setSplit(Math.round(leadShareAt(ev.clientX, ev.clientY) * 1000) / 1000);
      applySplit();
    };
    const up = () => {
      divider.removeEventListener('pointermove', move);
      divider.removeEventListener('pointerup', up);
      divider.removeEventListener('pointercancel', up);
      document.body.classList.remove('dragging');
      applyArrangement();
      saveSession();
    };
    divider.addEventListener('pointermove', move);
    divider.addEventListener('pointerup', up);
    divider.addEventListener('pointercancel', up);
  });

  divider.addEventListener('dblclick', () => setLayout({ split: 'auto' }));

  divider.addEventListener('keydown', e => {
    const side = effectiveArrange() === 'side';
    const back = side ? 'ArrowLeft' : 'ArrowUp';
    const fwd = side ? 'ArrowRight' : 'ArrowDown';
    if (e.key !== back && e.key !== fwd) {
      if (e.key === 'Enter') setLayout({ split: 'auto' });
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    const solved = solveLayout();
    const current = currentSplit() === 'auto'
      ? (solved ? solved.share : 0.5)
      : currentSplit();
    const towardFirst = e.key === back ? -0.03 : 0.03;
    const delta = state.layout.first === 'lead' ? towardFirst : -towardFirst;
    setLayout({ split: Math.round(clamp(current + delta, 0.12, 0.88) * 1000) / 1000 });
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    closePopovers();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      /* Turned from wide to tall or back (a tablet rotated, a window
         dragged narrow): Automatic starts again from the new shape. */
      const landscape = window.innerWidth >= window.innerHeight;
      if (landscape !== liveLandscape) {
        liveLandscape = landscape;
        if (state.layout.arrange === 'auto') liveArrange = shapeDefault();
      }
      applyArrangement();
      scheduleSplit();
    }, 120);
  });


  /* ==================================================================
     HOW EACH SCORE IS SHOWN
     Handed straight to the app, which already knows how to do all of
     it; the Music Stand only remembers the choices, separately from the app's
     own settings, so a pane can be set up for the room without touching
     how the app looks when it is opened on its own.
     ================================================================== */

  /* The view as the frame should hear it. `auto` is a word the stand says
     to itself — the app is told a number, by askForShape(), once one has
     been worked out. Sent through, it would land as a guess. */
  function viewFor(side) {
    const out = Object.assign({}, state.views[side]);
    if (side === 'ost' && out.measuresPerPage === 'auto') delete out.measuresPerPage;
    return out;
  }

  function setView(side, patch) {
    Object.assign(state.views[side], patch);
    const b = sides[side].bridge;
    if (b) safe(() => b.setView(viewFor(side)));
    /* A view the user chose outranks a shape the stand chose for them,
       so the next solve starts again rather than assuming what is up. */
    forgetShapes();
    syncViewPops();
    scheduleSplit();
    if (isLead(side) && 'lyricFont' in patch) resplitWhenFontsSettle(side);
    saveSession();
  }

  /* A pane changed how its score is shown by itself — a tab pressed over
     the song (Chords, Part 1, Part 2 …: Song Writer's own switches, which
     come to the stand with the song). The pane has already redrawn; what
     the stand does is keep up: the choice is written down as if its own
     View menu had made it (so the next thing sent to the pane does not
     undo it), the room is shared out again (a part shown or hidden is a
     taller or a shorter song), and the mixer reads the voices again.
     Not an edit: the song is as it was.
     While it plays, the top piece's plan is read again on the next beat
     (beatItems): a part coming onto the page is a page drawn again, and
     the lights are told which notes to light by the plan. */
  function paneViewed(side, patch) {
    const s = sides[side];
    if (!s.bridge || !state.songs[side]) return;
    const v = state.views[side];
    Object.keys(patch || {}).forEach(k => { if (k in v) v[k] = patch[k]; });
    const info = safe(() => s.bridge.info());
    if (info) s.info = info;
    if (play.on) play.mainStale = true;
    renderMixer();
    syncViewPops();
    scheduleSplit();
    saveSession();
  }

  /* A typeface that has not arrived yet is measured in its fallback, and
     the poem's natural size changes when it does — so once the frame has
     its fonts, the split is worked out again. */
  function resplitWhenFontsSettle(side) {
    const doc = safe(() => sides[side].frame.contentDocument, null);
    if (!doc || !doc.fonts || !doc.fonts.ready) return;
    doc.fonts.ready.then(() => setTimeout(scheduleSplit, 80)).catch(() => {});
  }

  function syncViewPops() {
    const rp = state.views.poem;
    document.querySelectorAll('[data-rp-size]').forEach(b => {
      b.classList.toggle('active', b.dataset.rpSize === rp.sizeMode);
    });
    $('rp-zoom').value = String(rp.zoomPct);
    $('rp-zoom-val').textContent = rp.zoomPct + '%';
    $('rp-text').value = String(rp.textPct);
    $('rp-text-val').textContent = rp.textPct + '%';
    document.querySelectorAll('#rp-font [data-font]').forEach(b => {
      b.classList.toggle('active', b.dataset.font === rp.lyricFont);
    });
    document.querySelectorAll('#rp-mpl [data-mpl]').forEach(b => {
      b.classList.toggle('active', String(rp.measuresPerLine) === b.dataset.mpl);
    });
    document.querySelectorAll('[data-rp-switch]').forEach(b => {
      b.classList.toggle('on', !!rp[b.dataset.rpSwitch]);
    });
    syncDotsSeg('poem');

    const ob = state.views.ost;
    document.querySelectorAll('[data-ob-layout]').forEach(b => {
      b.classList.toggle('active', b.dataset.obLayout === ob.layout);
    });
    const obBlocks = ob.layout === 'pages' || ob.layout === 'systems';
    $('ob-perpage-section').hidden = !obBlocks;
    $('ob-zoom-section').hidden = obBlocks;
    $('ob-perpage-label').textContent = ob.layout === 'systems' ? 'Bars on a line' : 'Bars on a page';
    document.querySelectorAll('#ob-perpage [data-per-page]').forEach(b => {
      const v = b.dataset.perPage === 'auto' ? 'auto' : Number(b.dataset.perPage);
      b.classList.toggle('active', v === ob.measuresPerPage);
    });
    /* Auto is only ever the stand's answer, and the stand only answers
       when it is drawing both scores. */
    $('ob-perpage-note').hidden = ob.measuresPerPage !== 'auto';
    $('ob-zoom').value = String(ob.zoomPct);
    $('ob-zoom-val').textContent = ob.zoomPct + '%';
    document.querySelectorAll('[data-ob-switch]').forEach(b => {
      b.classList.toggle('on', !!ob[b.dataset.obSwitch]);
    });
    syncDotsSeg('ost');

    const sw = state.views.song;
    document.querySelectorAll('[data-sw-page]').forEach(b => b.classList.toggle('active', b.dataset.swPage === sw.page));
    document.querySelectorAll('[data-sw-names]').forEach(b => b.classList.toggle('active', b.dataset.swNames === sw.noteNames));
    document.querySelectorAll('[data-sw-light]').forEach(b => b.classList.toggle('active', b.dataset.swLight === sw.playLight));
    document.querySelectorAll('#sw-font [data-font]').forEach(b => b.classList.toggle('active', b.dataset.font === sw.lyricFont));
    document.querySelectorAll('[data-sw-switch]').forEach(b => b.classList.toggle('on', !!sw[b.dataset.swSwitch]));
    $('sw-size').value = String(sw.sizePct);
    $('sw-size-val').textContent = sw.sizePct + '%';
    $('sw-text').value = String(sw.textPct);
    $('sw-text-val').textContent = sw.textPct + '%';
  }

  /* The dots above each beat, three ways — the same three the dots
     button in either app cycles through: none, the ordinary dots, or
     EASY's one coloured circle per rhythm. Two view keys say it between
     them, because that is how both apps keep it. */
  function dotsMode(side) {
    const v = state.views[side];
    return !v.showDots ? 'off' : v.easyMode ? 'easy' : 'dots';
  }

  function syncDotsSeg(side) {
    const mode = dotsMode(side);
    document.querySelectorAll('[data-dots-side="' + side + '"]').forEach(b => {
      b.classList.toggle('active', b.dataset.dots === mode);
    });
  }

  document.querySelectorAll('[data-dots-side]').forEach(b => {
    b.addEventListener('click', () => {
      const mode = b.dataset.dots;
      setView(b.dataset.dotsSide, { showDots: mode !== 'off', easyMode: mode === 'easy' });
    });
  });

  document.querySelectorAll('[data-rp-size]').forEach(b => {
    b.addEventListener('click', () => setView('poem', { sizeMode: b.dataset.rpSize }));
  });
  $('rp-zoom').addEventListener('input', e => {
    $('rp-zoom-val').textContent = e.target.value + '%';
    setView('poem', { zoomPct: Number(e.target.value) });
  });
  $('rp-text').addEventListener('input', e => {
    $('rp-text-val').textContent = e.target.value + '%';
    setView('poem', { textPct: Number(e.target.value) });
  });
  document.querySelectorAll('#rp-font [data-font]').forEach(b => {
    b.addEventListener('click', () => setView('poem', { lyricFont: b.dataset.font }));
  });
  document.querySelectorAll('#rp-mpl [data-mpl]').forEach(b => {
    b.addEventListener('click', () => {
      setView('poem', { measuresPerLine: b.dataset.mpl === 'auto' ? 'auto' : Number(b.dataset.mpl) });
    });
  });
  document.querySelectorAll('[data-rp-switch]').forEach(b => {
    b.addEventListener('click', () => {
      const k = b.dataset.rpSwitch;
      setView('poem', { [k]: !state.views.poem[k] });
    });
  });

  document.querySelectorAll('[data-ob-layout]').forEach(b => {
    b.addEventListener('click', () => setView('ost', { layout: b.dataset.obLayout }));
  });
  document.querySelectorAll('#ob-perpage [data-per-page]').forEach(b => {
    b.addEventListener('click', () => setView('ost', {
      measuresPerPage: b.dataset.perPage === 'auto' ? 'auto' : Number(b.dataset.perPage)
    }));
  });
  $('ob-zoom').addEventListener('input', e => {
    $('ob-zoom-val').textContent = e.target.value + '%';
    setView('ost', { zoomPct: Number(e.target.value) });
  });
  document.querySelectorAll('[data-ob-switch]').forEach(b => {
    b.addEventListener('click', () => {
      const k = b.dataset.obSwitch;
      setView('ost', { [k]: !state.views.ost[k] });
    });
  });

  // the song's (Song Writer's bridge reads these: js/stand-bridge.js setView)
  document.querySelectorAll('[data-sw-page]').forEach(b => {
    b.addEventListener('click', () => setView('song', { page: b.dataset.swPage }));
  });
  document.querySelectorAll('[data-sw-names]').forEach(b => {
    b.addEventListener('click', () => setView('song', { noteNames: b.dataset.swNames }));
  });
  document.querySelectorAll('[data-sw-light]').forEach(b => {
    b.addEventListener('click', () => setView('song', { playLight: b.dataset.swLight }));
  });
  document.querySelectorAll('#sw-font [data-font]').forEach(b => {
    b.addEventListener('click', () => setView('song', { lyricFont: b.dataset.font }));
  });
  document.querySelectorAll('[data-sw-switch]').forEach(b => {
    b.addEventListener('click', () => {
      const k = b.dataset.swSwitch;
      setView('song', { [k]: !state.views.song[k] });
    });
  });
  $('sw-size').addEventListener('input', e => {
    $('sw-size-val').textContent = e.target.value + '%';
    setView('song', { sizePct: Number(e.target.value) });
  });
  $('sw-text').addEventListener('input', e => {
    $('sw-text-val').textContent = e.target.value + '%';
    setView('song', { textPct: Number(e.target.value) });
  });


  /* ==================================================================
     POPOVERS
     ================================================================== */

  let openPop = null;
  let openPopTrigger = null;

  function closePopovers() {
    if (!openPop) return;
    openPop.classList.remove('open');
    if (openPopTrigger) openPopTrigger.classList.remove('open');
    openPop = null;
    openPopTrigger = null;
  }

  /* Above the trigger if it sits in the lower half of the screen (the
     transport), below it otherwise; nudged back on screen at the edges. */
  function togglePopover(pop, trigger) {
    if (openPop === pop) { closePopovers(); return; }
    closePopovers();
    pop.classList.add('open');
    trigger.classList.add('open');
    openPop = pop;
    openPopTrigger = trigger;

    const t = trigger.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight;
    const vw = window.innerWidth, vh = window.innerHeight;
    let left = t.left + t.width / 2 - w / 2;
    left = clamp(left, 8, vw - w - 8);
    const above = t.top > vh / 2;
    const top = above ? t.top - h - 8 : t.bottom + 8;
    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(clamp(top, 8, vh - h - 8)) + 'px';
  }

  function wirePopover(triggerId, popId, before) {
    const trigger = $(triggerId), pop = $(popId);
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      if (before) before();
      togglePopover(pop, trigger);
    });
  }

  wirePopover('view-btn', 'view-pop', syncEditSwitch);
  wirePopover('mixer-btn', 'mixer-pop', () => { renderMixer(); syncSequence(); });
  document.querySelectorAll('.pane-view').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      syncViewPops();
      togglePopover($('view-' + btn.dataset.side + '-pop'), btn);
    });
  });

  document.addEventListener('pointerdown', e => {
    if (!openPop) return;
    if (openPop.contains(e.target) || (openPopTrigger && openPopTrigger.contains(e.target))) return;
    closePopovers();
  });
  /* A click inside a frame never reaches this document — but it does take
     focus away from this window, which is the signal to close. */
  window.addEventListener('blur', () => closePopovers());


  /* ==================================================================
     SHEETS
     ================================================================== */

  function openSheet(el) { closePopovers(); el.classList.add('open'); }
  function closeSheet(el) { el.classList.remove('open'); }
  function openSheetEl() { return document.querySelector('.sheet-backdrop.open'); }

  document.querySelectorAll('.sheet-backdrop').forEach(sheet => {
    sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(sheet); });
    sheet.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeSheet(sheet)));
  });

  /* How this works, from the foot of the View popover. */
  $('help-btn').addEventListener('click', () => openSheet($('help-sheet')));


  /* ---- choosing a song for one side ---- */

  const picker = { side: 'poem', filter: 'poetry', tab: 'library' };
  const pickerSheet = $('picker-sheet');

  /* For the top side the sheet opens on what is there now — or on the
     app the button named (an empty pane offers the other one) — with a
     switch above it between Rhythm Poetry's poems and Song Writer's
     songs. Taking one puts it on top (loadInto → setLead). */
  function openPicker(side, tab) {
    if (state.lesson) { toast('Your teacher chose the music for this lesson'); return; }
    picker.tab = tab || 'library';
    setPickerSide(side);
    $('link-status').textContent = '';
    $('link-status').className = 'status-msg';
    showPickerTab(picker.tab);
    openSheet(pickerSheet);
    if (tab === 'link') setTimeout(() => $('link-input').focus(), 40);
  }

  function setPickerSide(side) {
    picker.side = side;
    bootFrame(side);
    const sheet = pickerSheet.querySelector('.sheet');
    sheet.style.setProperty('--side', 'var(--' + side + ')');
    $('picker-heading').textContent = 'Choose ' + APPS[side].a;
    $('picker-app-name').textContent = APPS[side].name;
    $('picker-filter').hidden = side !== 'poem';
    $('picker-app').hidden = !isLead(side);
    document.querySelectorAll('#picker-app [data-app-side]').forEach(b => {
      b.classList.toggle('active', b.dataset.appSide === side);
    });
  }

  document.querySelectorAll('#picker-app [data-app-side]').forEach(b => {
    b.addEventListener('click', () => {
      setPickerSide(b.dataset.appSide);
      showPickerTab(picker.tab);
    });
  });

  function showPickerTab(tab) {
    picker.tab = tab;
    $('picker-tab-library').classList.toggle('active', tab === 'library');
    $('picker-tab-link').classList.toggle('active', tab === 'link');
    $('picker-library').hidden = tab !== 'library';
    $('picker-link').hidden = tab !== 'link';
    if (tab === 'library') renderPickerList();
  }

  $('picker-tab-library').addEventListener('click', () => showPickerTab('library'));
  $('picker-tab-link').addEventListener('click', () => {
    showPickerTab('link');
    $('link-input').focus();
  });
  document.querySelectorAll('#picker-filter [data-filter]').forEach(b => {
    b.addEventListener('click', () => { picker.filter = b.dataset.filter; renderPickerList(); });
  });

  /* ---- the library, drawn the apps' way ----
     A group is a heading with its icon and a rule, then rows; a row is a
     badge, the name (with a Shared tag where it applies) and a line
     under it, and its buttons. The pickers and the pairings list both
     use these, so the stand's lists read like the apps' Songs sheets. */
  const ICONS = {
    sandbox: '<path d="M4 20h16"/><path d="M6 20l1.5-6h9L18 20"/><path d="M12 14V4"/><path d="M12 4l5 3-5 3"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    shared: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    poem: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    song: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    ost: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="15" r="3"/><path d="M9 17V5l12-2v12"/><path d="M9 9l12-2"/>',
    pair: '<rect x="3" y="4.5" width="8" height="15" rx="2"/><rect x="13" y="4.5" width="8" height="15" rx="2"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>'
  };

  function libGroup(list, icon, title, opts) {
    const o = opts || {};
    const group = document.createElement('section');
    group.className = 'library-group';
    if (o.color) group.style.setProperty('--group', o.color);
    const head = document.createElement('div');
    head.className = 'library-group-head';
    head.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[icon] + '</svg>'
      + '<span class="library-group-title"></span><span class="library-group-rule"></span>';
    head.querySelector('.library-group-title').textContent = title;
    if (o.headButton) head.appendChild(o.headButton);
    group.appendChild(head);
    list.appendChild(group);
    return group;
  }

  function libEmpty(group, text) {
    const empty = document.createElement('div');
    empty.className = 'library-empty';
    empty.textContent = text;
    group.appendChild(empty);
  }

  /* One row. `badge` is a text (a meter) or an element; `whole` makes the
     row itself the button, as in the pickers, where opening is the only
     thing to do. */
  function libRow(o) {
    const row = document.createElement(o.whole ? 'button' : 'div');
    row.className = 'lib-row' + (o.current ? ' is-current' : '') + (o.extraClass ? ' ' + o.extraClass : '');
    const badge = document.createElement('span');
    badge.className = 'meter-badge';
    if (typeof o.badge === 'string') badge.textContent = o.badge;
    else if (o.badge) { badge.classList.add('pair-badge'); badge.appendChild(o.badge); }
    const main = document.createElement('span');
    main.className = 'lib-main';
    const title = document.createElement('span');
    title.className = 'lib-title';
    title.textContent = o.title;
    if (o.shared) {
      const tag = document.createElement('span');
      tag.className = 'shared-tag';
      tag.textContent = 'Shared';
      tag.title = 'Shared with you: it stays as it was sent.';
      title.appendChild(tag);
    }
    main.appendChild(title);
    if (o.sub) {
      const sub = document.createElement('span');
      sub.className = 'lib-sub';
      sub.textContent = o.sub;
      main.appendChild(sub);
    }
    const actions = document.createElement('span');
    actions.className = 'lib-actions';
    (o.actions || []).forEach(a => actions.appendChild(a));
    row.append(badge, main, actions);
    if (o.whole && o.onOpen) row.addEventListener('click', o.onOpen);
    return row;
  }

  function libButton(label, cls, onClick, title) {
    const b = document.createElement(onClick ? 'button' : 'span');
    b.className = 'lib-btn' + (cls ? ' ' + cls : '');
    b.textContent = label;
    if (title) b.title = title;
    if (onClick) b.addEventListener('click', e => { e.stopPropagation(); onClick(e, b); });
    return b;
  }

  function songRow(song, current, onPick) {
    const bits = [];
    if (song.sections > 1) bits.push(song.sections + ' sections');
    else if (song.measures) bits.push(song.measures + (song.measures === 1 ? ' bar' : ' bars'));
    bits.push(song.bpm + ' BPM');
    if (song.preview) bits.push(song.preview);
    return libRow({
      whole: true,
      current: current,
      badge: song.meter[0] + '/' + song.meter[1],
      title: song.title,
      shared: !!song.received && !song.book,
      sub: bits.join(' · '),
      extraClass: song.sandbox ? 'sandbox-row' : '',
      actions: [current ? libButton('Open now', 'is-active') : libButton('Open', 'open-btn')],
      onOpen: onPick
    });
  }

  function renderPickerList() {
    const side = picker.side;
    const list = $('picker-list');
    const foot = $('picker-foot');
    list.innerHTML = '';
    document.querySelectorAll('#picker-filter [data-filter]').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === picker.filter);
    });

    const bridge = sides[side].bridge;
    if (!bridge) {
      list.innerHTML = '<div class="library-empty">' + APPS[side].name + ' is still opening…</div>';
      foot.textContent = '';
      return;
    }

    let songs = safe(() => bridge.listSongs(), []);
    if (side === 'poem') songs = songs.filter(s => s.kind === picker.filter);

    const current = state.songs[side];
    const color = 'var(--' + side + ')';
    const add = (group, items) => items.forEach(song => {
      const isCurrent = !!current && current.src === 'library' && current.id === song.id;
      group.appendChild(songRow(song, isCurrent, () => {
        if (!okToSwap(side, { src: 'library', id: song.id })) return;
        if (loadInto(side, { src: 'library', id: song.id })) closeSheet(pickerSheet);
      }));
    });

    /* The app's own order: scratch work, the teacher's books, what was
       shared, your own, and the examples it came with. */
    const scratch = songs.filter(s => s.sandbox);
    const books = {};
    songs.filter(s => !s.sandbox && s.book).forEach(s => { (books[s.book] = books[s.book] || []).push(s); });
    const shared = songs.filter(s => !s.sandbox && !s.book && s.received);
    const mine = songs.filter(s => !s.sandbox && !s.book && !s.received && s.isCustom);
    const theirs = songs.filter(s => !s.sandbox && !s.isCustom);

    if (scratch.length) add(libGroup(list, 'sandbox', 'Sandbox — scratch work'), scratch);
    Object.keys(books).sort((a, b) => a.localeCompare(b)).forEach(book => add(libGroup(list, 'book', book), books[book]));
    if (shared.length) add(libGroup(list, 'shared', 'Shared with you'), shared);
    const yours = libGroup(list, side, side === 'ost' ? 'Your ostinatos' : side === 'song' ? 'Your songs'
      : picker.filter === 'rhythm' ? 'Your rhythms' : 'Your poems', { color: color });
    if (mine.length) add(yours, mine);
    else libEmpty(yours, 'None of your own yet — make one in ' + APPS[side].name + ' and it appears here.');
    if (theirs.length) add(libGroup(list, 'star', side === 'ost' ? 'Starters' : 'Examples'), theirs);

    foot.textContent = 'This is your ' + APPS[side].name + ' library in this browser. Songs are opened, never changed. '
      + 'A song opened from here stays linked: change it in ' + APPS[side].name + ' and it changes on the stand.';
  }

  /* ---- a pasted link ---- */

  function decodeBase64Json(str) {
    try {
      const clean = String(str).trim().replace(/ /g, '+').replace(/\s/g, '');
      const bin = atob(clean);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  function encodeBase64Json(value) {
    const bytes = new TextEncoder().encode(JSON.stringify(value));
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  /* A short link (#pair=~… and the apps' #song=~…, since 2026-11-05): the
     JSON deflated, in base64url after a '~'. A browser that cannot deflate
     still makes the long form. */
  async function packLink(value) {
    try {
      const bytes = new TextEncoder().encode(JSON.stringify(value));
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
      const out = new Uint8Array(await new Response(stream).arrayBuffer());
      let bin = '';
      for (let i = 0; i < out.length; i++) bin += String.fromCharCode(out[i]);
      return '~' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } catch (e) {
      return encodeURIComponent(encodeBase64Json(value));
    }
  }

  /* And reading one. Anything without the '~' is plain base64. Asynchronous
     either way, since inflating is. */
  async function readLinkData(str) {
    const text = String(str).trim();
    if (text.charAt(0) !== '~') return decodeBase64Json(text);
    try {
      let b = text.slice(1).replace(/-/g, '+').replace(/_/g, '/');
      while (b.length % 4) b += '=';
      const bin = atob(b);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
      return JSON.parse(new TextDecoder().decode(await new Response(stream).arrayBuffer()));
    } catch (e) {
      return null;
    }
  }

  /* Which side a payload belongs to is read from its shape, not from the
     address it came from: an ostinato has tracks, a poem or rhythm has a
     poetry or rhythm state, a song has a score (Song Writer 2.0 on; 1.0's
     links held its text as `content`). Any app's link can be pasted
     anywhere. */
  function classify(key, data) {
    if (key === 'lesson') {
      return { error: 'That is a lesson link, which holds a whole set of songs. Open it in its app and share the one song you want.' };
    }
    if (!data || typeof data !== 'object') {
      return { error: 'That link could not be read — it may have been cut short when it was copied.' };
    }
    if (key === 'pair' || data.stand || data.pop) return { kind: 'pair', data: data };
    if (Array.isArray(data.tracks)) return { kind: 'ost', data: data };
    if (data.poetryState || data.rhythmState || Array.isArray(data.words)) return { kind: 'poem', data: data };
    if ((data.score && typeof data.score === 'object') || typeof data.content === 'string') return { kind: 'song', data: data };
    return { error: 'That link opened, but it is not a poem, a song or an ostinato.' };
  }

  async function parseLink(text) {
    const raw = String(text || '').trim();
    if (!raw) return { error: 'Paste a link first.' };
    let url = null;
    try { url = new URL(raw); } catch (e) { url = null; }
    if (url) {
      const sources = [url.searchParams, new URLSearchParams(url.hash.replace(/^#/, ''))];
      for (const params of sources) {
        for (const key of ['pair', 'song', 'lesson']) {
          if (params.has(key)) return classify(key, key === 'lesson' ? {} : await readLinkData(params.get(key)));
        }
      }
      return { error: 'That link has no song in it. Make the link from the app’s Share & backup sheet.' };
    }
    const data = await readLinkData(raw);
    return data ? classify('song', data) : { error: 'That doesn’t look like a share link.' };
  }

  function openParsed(parsed, opts) {
    if (parsed.kind === 'pair') { closeSheet(pickerSheet); return openLinkPairing(parsed.data); }
    if (!okToSwap(parsed.kind, { data: parsed.data })) return false;
    const ok = loadInto(parsed.kind, { data: parsed.data });
    if (ok && opts && opts.from && opts.from !== parsed.kind) {
      toast('That link is ' + APPS[parsed.kind].a + ' — it is open '
        + (isLead(parsed.kind) && isLead(opts.from) ? 'on top' : 'on that side'));
    }
    return ok;
  }

  $('link-open').addEventListener('click', async () => {
    const parsed = await parseLink($('link-input').value);
    const status = $('link-status');
    if (parsed.error) {
      status.textContent = parsed.error;
      status.className = 'status-msg error';
      return;
    }
    if (openParsed(parsed, { from: picker.side })) {
      $('link-input').value = '';
      closeSheet(pickerSheet);
    }
  });

  /* A link pasted anywhere on the page, outside a text field, goes
     straight to the side it belongs to. */
  document.addEventListener('paste', async e => {
    const t = e.target;
    if (state.lesson || PREVIEW) return;            // a lesson keeps its music; the Inbox's view only shows
    if (t && t.matches && t.matches('input, textarea')) return;
    const text = e.clipboardData && e.clipboardData.getData('text');
    if (!text || !/song=|pair=/.test(text)) return;
    e.preventDefault();
    const parsed = await parseLink(text);
    if (parsed.error) { toast(parsed.error); return; }
    if (openParsed(parsed)) toast('Opened from the link');
  });

  document.querySelectorAll('[data-pick]').forEach(b => {
    b.addEventListener('click', () => openPicker(b.dataset.pick, b.dataset.tab));
  });


  /* ==================================================================
     PAIRINGS — THE STAND'S OWN LIBRARY
     ------------------------------------------------------------------
     A pairing is a poem and an ostinato kept together, with the tempo,
     intro and sound that suit them. It is kept the way every Eagle View
     Music app keeps what it saves (EVM Library/README.md): an item with
     an id made once, `createdAt` and `updatedAt` (which moves only when
     something actually changed), and the header that says it was shared
     with you (`received`), which pairing it was saved from
     (`derivedFrom`) and — once the Teacher Library shelf reaches the
     stand — which book it came in (`book`).

     And it behaves the way a song does in Rhythm Poetry and Ostinato
     Builder:
       - the SANDBOX is scratch work, kept under the reserved id
         'sandbox' in the same map, always saving itself, and never
         listed, shared by id, or published as a pairing;
       - a saved pairing opens with AUTO-SAVE off, and turning it on is
         what keeps the changes (New and Save as… start with it on);
       - a pairing that came in a link is SHARED: read-only, with Save my
         copy in place of Auto-save, and opening the same link again
         finds it instead of adding another (EVMLibrary.file).

     Stored in PAIRINGS_KEY as an id map, which is what the Librarian
     reads. Nothing here writes to either app's library.
     ================================================================== */

  const EVM = window.EVMLibrary;
  const APP_SLUG = 'music-stand';
  const SANDBOX_ID = 'sandbox';
  const SANDBOX_TITLE = 'Arrangement sandbox';
  const isReserved = id => id === SANDBOX_ID;
  const clone = v => JSON.parse(JSON.stringify(v));
  /* Read before any session is adopted: what New and a cleared sandbox
     start from. */
  const DEFAULT_SETTINGS = clone(settingsRecord());

  const pairSheet = $('pair-sheet');
  const shareSheet = $('share-sheet');
  const nameSheet = $('name-sheet');

  /* An old record that says nothing of its date is dated by its id
     (pair_<ms>) — never "now", or it would look newer than it is. */
  function idTime(id) {
    const m = /_(\d{12,})/.exec(String(id || ''));
    return m ? Number(m[1]) : 0;
  }

  function cleanSong(s) {
    if (!s || typeof s !== 'object' || !(s.data || s.id)) return null;
    const linked = s.src === 'library' && !!s.id;
    const out = { src: linked ? 'library' : 'data', id: linked ? String(s.id) : null,
                  title: typeof s.title === 'string' ? s.title : '', data: s.data || null };
    if (s.edited) out.edited = true;
    if (s.origin && s.origin.id) out.origin = { src: s.origin.src || 'library', id: String(s.origin.id) };
    return out;
  }

  /* Every record read goes through here, so an old one (title, savedAt,
     songs, settings — from before pairings were items) comes out in the
     same shape as a new one. */
  function normalizePairing(rec, id) {
    if (!rec || typeof rec !== 'object') return null;
    const sandbox = id === SANDBOX_ID;
    const created = Number(rec.createdAt) || Number(rec.savedAt) || idTime(id) || Date.now();
    const title = typeof rec.title === 'string' && rec.title.trim() ? rec.title.trim().slice(0, 60) : '';
    const out = {
      id: id,
      title: sandbox ? SANDBOX_TITLE : (title || 'Untitled arrangement'),
      isCustom: true,
      createdAt: created,
      updatedAt: Number(rec.updatedAt) || Number(rec.savedAt) || created,
      songs: { poem: cleanSong(rec.songs && rec.songs.poem), song: cleanSong(rec.songs && rec.songs.song),
               ost: cleanSong(rec.songs && rec.songs.ost) },
      settings: rec.settings && typeof rec.settings === 'object' ? clone(rec.settings) : {}
    };
    /* how each pane is shown (dots or EASY, text size, lyric font…) —
       carried with it, but not part of what counts as a change */
    if (rec.views && typeof rec.views === 'object') out.views = clone(rec.views);
    if (!sandbox) EVM.carry(rec, out);
    if (typeof rec.filedAs === 'string') out.filedAs = rec.filedAs;
    // a lesson's: the fingerprint of what the teacher sent, and the lesson a second copy belongs to
    if (typeof rec.sentAs === 'string') out.sentAs = rec.sentAs;
    if (typeof rec.lessonOf === 'string') out.lessonOf = rec.lessonOf;
    return out;
  }

  /* ------------------------------------------------------------------
     NO ROOM (2027-01-01, bugs 5 and 6 — the way of Ostinato Builder and
     Rhythm Poetry). The browser can be full (every app on the site shares
     about 5 MB) or not store anything at all (BLOCKED). Then:
     - the person's own arrangements are stored or they are not (keep →
       true or false), and the stand says which;
     - what arrived in a link, a lesson's work and the sandbox are HELD:
       in this tab's memory, and in its sessionStorage so a reload still
       has them. They open and work as ever, a message says that they
       will be gone with the page, and the first save that fits stores
       them. `mine` marks what the person has changed: closing asks.
     - in a browser that stores nothing, everything is held, or a student
       there could not even open their own backup.
     ------------------------------------------------------------------ */
  const HELD_KEY = 'music_stand_held_v1';
  const BLOCKED = (() => {
    try {
      localStorage.setItem('music_stand_probe', '1');
      localStorage.removeItem('music_stand_probe');
      return false;
    } catch (e) {
      // refused with nothing in it stores nothing; with something in it, it is full
      try { return localStorage.length === 0; } catch (e2) { return true; }
    }
  })();
  const held = (() => {
    const none = { lib: {}, sources: {}, mine: {} };
    if (PREVIEW || TRY) return none;
    try {
      const was = JSON.parse(sessionStorage.getItem(HELD_KEY) || 'null');
      return was && was.lib && was.sources ? { lib: was.lib, sources: was.sources, mine: was.mine || {} } : none;
    } catch (e) { return none; }
  })();
  let heldSafe = true;          // a reload of this tab would find it again

  function keepHeld() {
    if (PREVIEW || TRY) return;
    const none = !Object.keys(held.lib).length && !Object.keys(held.sources).length;
    heldSafe = none;
    try {
      if (none) sessionStorage.removeItem(HELD_KEY);
      else sessionStorage.setItem(HELD_KEY, JSON.stringify(held));
      heldSafe = true;
    } catch (e) {}
  }
  function dropHeld(id) { delete held.lib[id]; delete held.mine[id]; }
  // something the person has made or changed is nowhere but in this tab
  function workOnlyHere() { return Object.keys(held.mine).some(id => held.lib[id]); }

  // the library as it is stored, without what this tab holds
  function storedLibrary() {
    const raw = readJSON(PAIRINGS_KEY);
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  }
  // one arrangement as it is stored (where nothing is, what is held is the stored one)
  function storedRec(id) {
    const rec = (BLOCKED ? held.lib : storedLibrary())[id];
    return rec ? normalizePairing(rec, id) : null;
  }

  function readLibrary() {
    const lib = {};
    const raw = Object.assign({}, storedLibrary(), held.lib);
    Object.keys(raw).forEach(id => {
      const rec = normalizePairing(raw[id], id);
      if (rec) lib[id] = rec;
    });
    return lib;
  }
  function writeLibrary(lib) { return writeJSON(PAIRINGS_KEY, lib); }

  /* Stores the library. `ids`: what in it is new (one id, several, or
     null when something was only taken out).
     → true once those are stored; 'held' when only this tab has them
     (`hold`, or a browser that stores nothing); false when there was no
     room: nothing was written. */
  function keep(lib, ids, hold) {
    const wanted = [].concat(ids || []);
    Object.keys(held.lib).forEach(id => { if (!lib[id]) dropHeld(id); });
    if (writeLibrary(lib)) {
      const here = state.pairingId || SANDBOX_ID;
      if (held.lib[here] && wanted.indexOf(here) === -1) noteBase(lib[here]);
      Object.keys(held.lib).forEach(dropHeld);
      Object.keys(held.sources).forEach(id => keepSource(id, held.sources[id]));
      keepHeld();
      saidOnlyHere = {};
      closeNotice(SANDBOX_ID);
      closeNotice('held');
      return true;
    }
    /* What is held beside it may be all that does not fit, and the
       person's own work must not go unsaved for that. */
    const others = Object.keys(held.lib).filter(id => wanted.indexOf(id) === -1);
    if (others.length && !BLOCKED) {
      const there = storedLibrary(), rest = Object.assign({}, lib);
      others.forEach(id => { if (there[id]) rest[id] = there[id]; else delete rest[id]; });
      if (writeLibrary(rest)) {
        wanted.forEach(dropHeld);
        keepHeld();
        return true;
      }
    }
    if (hold || BLOCKED) {
      wanted.forEach(id => { held.lib[id] = clone(lib[id]); });
      keepHeld();
      return 'held';
    }
    keepHeld();
    return false;
  }

  /* What the teacher sent, for Clear All: held too, where it does not fit. */
  function readSources() { return Object.assign({}, readJSON(LESSON_SOURCES_KEY) || {}, held.sources); }
  function keepSource(id, source) {
    const all = readJSON(LESSON_SOURCES_KEY) || {};
    all[id] = source;
    if (writeJSON(LESSON_SOURCES_KEY, all)) delete held.sources[id];
    else held.sources[id] = source;
    keepHeld();
  }

  /* ---- the words for it ---- */
  const quoted = name => '\u201c' + name + '\u201d';
  function noRoomTo(verb, name, then) {
    return 'There was no room to ' + verb + ' ' + name + ' \u2014 the browser storage is full. '
      + then + ' To make room, delete something from your library.';
  }
  function stillHereWords() {
    return 'You are still in ' + (state.pairingId ? quoted(state.name || 'Untitled arrangement') : 'your sandbox')
      + ', with everything on your screen as it was.';
  }
  function notKeptWords() {
    return BLOCKED
      ? 'This browser does not let the app save, so your work will be gone when you close this page.'
      : 'This browser is full, so your work will be gone when you close this page.';
  }
  let saidOnlyHere = {};        // said once for each, until it is stored after all
  function sayHeld(opened) {
    saidOnlyHere.held = true;
    notice((opened || '') + notKeptWords(), 'held');
  }

  /* ---- what counts as the same pairing ----
     The content key (EVMLibrary's `key`): both scores and the settings,
     with ids, titles-of-the-pairing and dates left out. A score is
     compared by what it holds, not by where it came from, so a pairing
     linked to a library song changes when that song does, and a link to
     it and a copy of it with the same notes are the same pairing. Blank —
     nothing on either side — is null, and is never filed. */
  const DATA_SKIP = ['id', 'createdAt', 'updatedAt', 'isCustom', 'received', 'receivedAt',
                     'derivedFrom', 'book', 'sandbox', 'savedAt'];

  function songContent(s) {
    if (!s || !(s.data || s.id)) return null;
    if (!s.data) return { ref: s.id };
    const d = {};
    Object.keys(s.data).forEach(k => { if (DATA_SKIP.indexOf(k) === -1) d[k] = s.data[k]; });
    return d;
  }

  function settingsContent(st) {
    const s = st || {};
    return {
      bpm: s.bpm, countIn: !!s.countIn, leadIn: s.leadIn, loop: s.loop !== false,
      wordsSound: s.wordsSound || 'tone', wordsStrength: s.wordsStrength || 1,
      mute: s.mute || {}, voiceMute: s.voiceMute || {}, vol: s.vol || {}
    };
  }

  function pairingKey(rec) {
    if (!rec) return null;
    const songs = { poem: songContent(rec.songs && rec.songs.poem), ost: songContent(rec.songs && rec.songs.ost) };
    /* a song only when there is one, so every arrangement made before
       songs could be on the stand keeps the key it had */
    const song = songContent(rec.songs && rec.songs.song);
    if (song) songs.song = song;
    if (!songs.poem && !songs.ost && !songs.song) return null;
    return EVM.stableStringify({ songs: songs, settings: settingsContent(rec.settings) });
  }

  /* What a link or a file is matched by when it arrives. A pairing that
     came that way remembers the fingerprint of what it arrived as
     (`filedAs`), because opening it lets the apps tidy the scores inside
     (see settleStored) — and a link from before ids travelled can only be
     recognised by its content, which must still be the content it came
     with, or every visit to a page with that link on it would add another
     copy. */
  function fingerprint(text) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'f' + (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36);
  }

  function fileKey(rec) {
    const k = pairingKey(rec);
    if (k === null) return null;
    return rec.filedAs || fingerprint(k);
  }

  const fileOpts = received => ({
    key: fileKey, reserved: isReserved, newId: () => EVM.newId('pair'), received: !!received
  });

  /* A pairing is a saved moment. An app's sandbox is scratch work that
     gets cleared and rewritten, so a pairing keeps the copy it had rather
     than the sandbox's id — which would open whatever the sandbox holds by
     the time the pairing is next used. The stand's own sandbox stays live. */
  function pairingSongs() {
    const songs = clone(state.songs);
    ALL_SIDES.forEach(side => {
      const song = songs[side];
      if (song && isSandboxId(song.id)) { song.src = 'data'; song.id = null; }
    });
    return songs;
  }

  /* What is on the stand, as a pairing would keep it. The views go with
     it — a student's stand should open showing what the teacher's did —
     but, like the dots button in both apps, they are carried rather than
     counted: pairingKey leaves them out. */
  function workingRecord() {
    return { title: state.name, songs: pairingSongs(), settings: settingsRecord(), views: clone(state.views) };
  }

  function standTitles() {
    return onStand().map(side => state.songs[side] && state.songs[side].title).filter(Boolean);
  }

  /* ------------------------------------------------------------------
     WHAT COUNTS AS A CHANGE (2027-01-01, bugs 1 and 23)

     The stand used to compare the saved arrangement with what is on the
     stand, and that has just been filled in, tidied and brought up to date
     by the apps: an arrangement looked changed when nobody had touched it.
     Now it notes what was opened or saved, piece by piece (`savedPrint`),
     and a piece that only its app has changed moves that note along with
     it (loadInto):
     - a piece linked to an app's library is that piece, whatever has been
       done to it there since;
     - a copy is its notes and words;
     - the tempo, the mixer and the rest count as they are read, so an old
       arrangement that says nothing of a song has not changed.
     Dots, EASY, text size and the other views are worth a save, but are
     not a change (`views`). pairingKey is left alone: links and files
     already out there are matched by it.
     ------------------------------------------------------------------ */
  let savedPrint = null;        // { poem, song, ost, settings, views }

  const printOf = v => fingerprint(EVM.stableStringify(clone(v === undefined ? null : v)));
  function sidePrint(song) {
    if (!song || !(song.data || song.id)) return '';
    if (song.src === 'library' && song.id) return 'linked:' + song.id;
    return printOf(songContent({ data: song.data }));
  }
  // everything an arrangement does not say is the stand's default
  function fullSettings(src) { return readSettings(src, clone(DEFAULT_SETTINGS)); }
  function settingsPrint(st) {
    const off = {};
    ALL_SIDES.forEach(side => {
      const m = st.voiceMute[side] || {};
      off[side] = Object.keys(m).filter(k => m[k]).sort();
    });
    return printOf([st.bpm, st.countIn, st.leadIn, st.loop, st.wordsSound, st.wordsStrength,
                    ALL_SIDES.map(side => !!st.mute[side]), off, ALL_SIDES.map(side => st.vol[side])]);
  }
  function printsOf(songs, settings, views) {
    const out = { settings: settingsPrint(settings), views: printOf(views) };
    ALL_SIDES.forEach(side => { out[side] = sidePrint(songs && songs[side]); });
    return out;
  }
  function printNow() { return printsOf(state.songs, state, state.views); }
  const PRINTS = ['poem', 'song', 'ost', 'settings'];
  const samePrints = (a, b) => !!a && !!b && PRINTS.every(k => a[k] === b[k]);
  function screenPrint() {
    const now = printNow();
    return (state.pairingId || SANDBOX_ID) + '|' + PRINTS.map(k => now[k]).join('|');
  }
  function markSaved() { savedPrint = printNow(); }

  // what is on the stand is not what this tab last read or stored
  function hasNewMusic() {
    return overwritten || waitingForRoom() || !samePrints(savedPrint, printNow());
  }
  // held here until it can be stored: tried again at every save
  function waitingForRoom() { return !BLOCKED && !!held.mine[state.pairingId || SANDBOX_ID]; }

  let saveFailed = false;       // the last save of it did not fit: it says Not saving, and leaving asks
  function autoSaveOn() { return state.autoSave && !state.shared && !saveFailed; }
  // what the button says: not while a browser that stores nothing only holds it
  function savingNow() { return autoSaveOn() && !held.lib[state.pairingId]; }
  function hasUnsavedChanges() { return !!state.pairingId && !autoSaveOn() && hasNewMusic(); }

  /* LEAVING WITH CHANGES THAT ARE NOT SAVED: the question the other apps
     ask, wherever the arrangement on the stand makes way for another. */
  function okToLeave(where) {
    flushSession();
    if (!hasUnsavedChanges()) return true;
    return askOverMusic('Leave ' + quoted(state.name || 'this arrangement') + ' without saving your changes?\n\n'
      + (saveFailed ? 'This browser has no room left' : 'Auto-save is off' + (state.shared ? ' (it is a shared arrangement)' : ''))
      + ', so the changes you have made since opening it are not saved. '
      + 'OK ' + where + ' and leaves them behind. Cancel stays here'
      + (saveFailed ? '.' : state.shared ? ' \u2014 then Save my copy to keep them.'
        : ' \u2014 then Save as\u2026 (or turn auto-save on) to keep them.'));
  }

  /* ANOTHER PIECE IN ITS PLACE (bug 4): a poem edited here, or one that
     came with a link, may be nowhere but on the stand. Choosing another
     asks first \u2014 unless it is also in its app's library, or in a saved
     arrangement (this one, as long as it is not saving itself). */
  const MUSIC_KEYS = { poem: ['poetryState', 'rhythmState'], song: ['score', 'content'],
                       ost: ['tracks', 'sections', 'measures', 'timeSignatureNumerator', 'timeSignatureDenominator'] };
  function musicPrint(side, data) { return data ? printOf(MUSIC_KEYS[side].map(k => data[k] === undefined ? null : data[k])) : ''; }
  function keptElsewhere(side, song, notIn) {
    if (!song || !(song.data || song.id)) return true;
    if (song.src === 'library' && song.id) return true;
    const print = sidePrint(song), music = musicPrint(side, song.data);
    const lib = readLibrary();
    if (Object.keys(lib).some(id => id !== notIn && lib[id].songs[side] && sidePrint(lib[id].songs[side]) === print)) return true;
    const b = sides[side].bridge;
    const theirs = b && b.libraryKey ? readJSON(b.libraryKey) : null;
    return !!theirs && typeof theirs === 'object'
      && Object.keys(theirs).some(id => theirs[id] && typeof theirs[id] === 'object' && musicPrint(side, theirs[id]) === music);
  }
  function okToSwap(side, next) {
    const going = isLead(side) ? lead() : side, song = state.songs[going];
    if (going === side && sidePrint(song) === sidePrint(next)) return true;
    const saving = !state.pairingId || autoSaveOn();
    if (keptElsewhere(going, song, saving ? state.pairingId || SANDBOX_ID : null)) return true;
    return askOverMusic('Take ' + quoted(song.title || 'this ' + APPS[going].noun) + ' off the stand?\n\n'
      + (song.edited ? 'You changed this ' + APPS[going].noun + ' here, and it is not saved anywhere else. '
                     : 'This ' + APPS[going].noun + ' came with a link or an arrangement, and it is not in your library. ')
      + 'OK puts the new ' + APPS[side].noun + ' in its place and leaves it behind. '
      + 'Cancel keeps it \u2014 then Save as\u2026 to keep it in an arrangement.');
  }

  /* ------------------------------------------------------------------
     ANOTHER TAB (2027-01-01, bugs 3, 9 and 10 \u2014 as in the other apps)

     A tab with nothing new on it never writes. It remembers the stored
     arrangement as it last read or wrote it (the BASE) and looks before it
     writes. If that has changed since:
     \u2022 with nothing new here, the tab catches up: it shows the newer one
       (or, if it was deleted, the sandbox as it is), and says so;
     \u2022 with changes here too, both are kept: this tab's work is saved as
       \u201cTitle (copy)\u201d, and the arrangement keeps the other tab's;
     \u2022 deleted there but changed here: it stays on the stand, and saving
       it keeps it.
     A tab with changes nobody is saving is never caught up; it says why,
     once. While the music plays it waits for Stop, as a changed piece does.
     A restored backup and a book from the Teacher Library change what is
     stored in the same way, and take the same path.

     AT THE SAME MOMENT. Two tabs that save within a few thousandths of a
     second do not see each other, and the second library goes over the
     first. The first can tell: a change is stored SAVE_MS after it is made,
     so a library that comes sooner than that after its own holds nothing it
     has just stored. Another version of this arrangement there now: both
     are kept (`overwritten`). What was there before is back: it is put back
     beside the other's (putBack).
     ------------------------------------------------------------------ */
  let baseKey;                  // what the stored one held (recKey; null: none stored; undefined: nothing opened yet)
  let toldKey;                  // the stored version this tab has said it is keeping its own changes over
  let toldBy = 'tab';           // \u2026and what had changed it
  let overwritten = false;
  let savedHereAt = 0;
  let standStale = false;       // catch up at the next Stop
  let justSaved = [];           // { id, raw, at, over }: what this tab stored in the last moment
  const CHANGED_BY = {
    tab:    { changed: 'was changed in another tab', gone: 'was deleted in another tab', too: 'was changed in another tab too', theirs: 'the other tab\u2019s' },
    backup: { changed: 'was newer in that file', gone: 'was deleted', too: 'was newer in that file', theirs: 'the newer version' },
    shelf:  { changed: 'was updated by your teacher', gone: 'has left your library', too: 'was updated by your teacher', theirs: 'your teacher\u2019s' }
  };

  // what of an arrangement counts: its pieces, its settings and its name
  function recKey(rec) {
    if (!rec) return null;
    const p = printsOf(rec.songs, fullSettings(rec.settings), null);
    return PRINTS.map(k => p[k]).join('|') + '|' + (rec.title || '');
  }
  function noteBase(rec) { baseKey = recKey(rec); toldKey = undefined; overwritten = false; }
  const rawOf = (rec, id) => rec ? JSON.stringify(normalizePairing(rec, id)) : null;
  function noteStored(id, rec, over) {
    const now = Date.now(), raw = rawOf(rec, id), before = rawOf(over, id);
    justSaved = justSaved.filter(s => now - s.at < SAVE_MS);
    const was = justSaved.find(s => s.id === id);
    if (was) { was.over.push(was.raw, before); was.raw = raw; was.at = now; }
    else justSaved.push({ id: id, raw: raw, at: now, over: [before] });
    savedHereAt = now;
  }
  function putBack() {
    if (BLOCKED) return;
    const now = Date.now(), there = storedLibrary();
    const lost = justSaved.filter(s => {
      const raw = rawOf(there[s.id], s.id);
      return now - s.at < SAVE_MS && !held.lib[s.id] && raw !== s.raw && s.over.indexOf(raw) !== -1;
    });
    if (!lost.length) return;
    const lib = readLibrary();
    lost.forEach(s => { lib[s.id] = JSON.parse(s.raw); });
    if (keep(lib, lost.map(s => s.id), false) !== true
        && lost.some(s => s.id === (state.pairingId || SANDBOX_ID))) { overwritten = true; saveSoon(); }
  }

  function changedElsewhere(rec) {
    if (baseKey === undefined || PREVIEW) return false;
    const key = recKey(rec);
    if (key === baseKey) return false;
    if (rec && baseKey !== null) {
      // the very thing that is on this stand: nothing to catch up with
      const mine = Object.assign(workingRecord(), { title: state.pairingId ? state.name : SANDBOX_TITLE });
      if (!state.pairingId) mine.songs = state.songs;
      if (key === recKey(mine) && !overwritten) { noteBase(rec); markSaved(); return false; }
    }
    return true;
  }
  function nameOnStand() { return state.pairingId ? quoted(state.name || 'This arrangement') : 'Your sandbox'; }
  function refreshOpenList() { if (pairSheet.classList.contains('open')) renderPairList(); }

  /* \u2192 true when it said something. `by`: 'tab', 'backup' or 'shelf'. */
  function catchUp(by) {
    if (PREVIEW || baseKey === undefined || document.hidden) return false;
    const id = state.pairingId || SANDBOX_ID, sandbox = !state.pairingId;
    const rec = storedRec(id);
    if (!changedElsewhere(rec)) return false;
    const how = CHANGED_BY[by] || CHANGED_BY.tab, name = nameOnStand();

    if (hasNewMusic()) {
      const key = recKey(rec), told = toldKey === key;
      toldKey = key;
      if (!told) toldBy = CHANGED_BY[by] ? by : 'tab';
      // saving itself: the save keeps both, and says so
      if (sandbox || autoSaveOn()) return saveWorking() === 'copied';
      if (told) return false;
      toast(name + ' ' + (rec ? how.changed : how.gone) + '. This tab has changes of its own, so they stay here \u2014 '
        + (state.shared ? 'Save my copy keeps them.'
          : rec ? 'saving them makes a copy, so nothing is lost.' : 'saving them keeps the arrangement.'), 9000);
      return true;
    }
    if (isPlaying()) { standStale = true; return false; }
    if (!rec) {
      /* A lesson has nowhere else to go: it stays on the stand, and is
         kept again once something is changed in it. */
      if (state.lesson) return false;
      openSandbox({ noFlush: true, still: true });
      refreshOpenList();
      toast(sandbox ? 'Your sandbox was cleared in another tab.'
        : name + ' ' + how.gone + ', so this tab has gone to your sandbox.', 7000);
      return true;
    }
    if (samePrints(savedPrint, printsOf(rec.songs, fullSettings(rec.settings), null))) {
      // the same music: at most a new name
      noteBase(rec);
      const renamed = !sandbox && rec.title !== state.name;
      if (renamed) {
        state.name = rec.title;
        saveSoon();
        refreshLibraryChrome();
        toast('Renamed ' + quoted(rec.title) + (by === 'tab' || !CHANGED_BY[by] ? ' in another tab' : ''));
      }
      refreshOpenList();
      return renamed;
    }
    if (sandbox) openSandbox({ noFlush: true, still: true });
    else openPairingRecord(id, { noFlush: true, quiet: true, still: true, autoSave: state.autoSave });
    if (state.lesson) applyLesson();
    refreshOpenList();
    toast(name + ' ' + how.changed + (by === 'backup' ? ', so you now see the newest version.' : ', so this tab now shows the newest version.'), 7000);
    return true;
  }

  /* Changed here and somewhere else: this tab's work becomes a copy, and
     the tab carries on in it. A lesson's copy stays the lesson's: its link
     opens whichever of the two was changed last (openLessonLink).
     \u2192 'copied', or false when there was no room for it. */
  function keepBoth(lib, theirs) {
    const from = state.pairingId, sandbox = !from, now = Date.now();
    const was = sandbox ? SANDBOX_TITLE : (state.name || 'Untitled arrangement');
    const title = was.slice(0, 53) + ' (copy)';
    const id = state.lesson ? from + '_' + now.toString(36) : EVM.newId('pair');
    const rec = Object.assign(workingRecord(), { id: id, title: title, isCustom: true, createdAt: now, updatedAt: now });
    if (state.lesson) { rec.lessonOf = state.lesson.id; if (theirs.sentAs) rec.sentAs = theirs.sentAs; }
    else if (!sandbox) rec.derivedFrom = from;
    lib[from || SANDBOX_ID] = theirs;
    lib[id] = rec;
    const kept = keep(lib, id, !!state.lesson);
    if (!kept) return false;
    dropHeld(from || SANDBOX_ID);
    if (kept === 'held') { held.mine[id] = true; }
    keepHeld();
    const how = CHANGED_BY[toldKey === undefined ? 'tab' : toldBy];
    state.songs = clone(rec.songs);
    state.pairingId = id;
    state.name = title;
    state.shared = false;
    state.book = '';
    state.autoSave = true;
    saveFailed = false;
    noteBase(kept === true || BLOCKED ? rec : null);
    if (kept === true) noteStored(id, rec, null);
    markSaved();
    if (state.lesson) { state.lesson.work = id; rememberOpenLesson(); }
    sessionDirty = true;
    refreshHeads();
    refreshOpenList();
    toast(sandbox
      ? 'Your sandbox ' + how.too + '. So nothing is lost, your changes here are saved in your library as ' + quoted(title) + '.'
      : quoted(was) + ' ' + how.too + '. So nothing is lost, your changes here are saved as ' + quoted(title)
        + ', and ' + quoted(was) + ' keeps ' + how.theirs + '.', 10000);
    if (kept === 'held') sayHeld();
    return 'copied';
  }

  /* The person's own arrangement did not fit. The button says so, the
     changes stay on the stand, leaving asks, and the next change tries
     again. Said once, and again when they ask by the button. */
  function saveRefused(asked) {
    const again = saveFailed && !asked;
    saveFailed = true;
    refreshLibraryChrome();
    if (again) return false;
    refreshOpenList();
    notice(noRoomTo('save', quoted(state.name || 'Untitled arrangement'),
      'Your changes are still on the screen, but they will be gone when you close this page.'), state.pairingId);
    return false;
  }

  /* The sandbox or a lesson's work (where nothing is stored, anything),
     held for this tab. `changed`: by the person \u2014 merely opened, it is no loss. */
  function onlyHeld(id, changed) {
    if (changed) held.mine[id] = true;
    keepHeld();
    markSaved();
    overwritten = false;
    if (BLOCKED) noteBase(held.lib[id]);
    if (changed && !saidOnlyHere[id] && !saidOnlyHere.held) {
      saidOnlyHere[id] = true;
      if (BLOCKED || state.lesson) sayHeld();
      else notice(noRoomTo('save', 'your sandbox', 'What is in it will be gone when you close this page.'), SANDBOX_ID);
    }
    return 'held';
  }

  /* ---- saving ----
     Called with every save of the session. The sandbox always keeps
     itself; a pairing only while auto-save is on, or when `force` is true;
     a shared pairing never.
     \u2192 true once what is on the stand is stored, 'copied' when it went into
     a copy (ANOTHER TAB), 'held' when only this tab has it, false when
     there was no room; undefined when there was nothing to do. */
  function saveWorking(force) {
    if (PREVIEW || baseKey === undefined) return;
    const asked = force === true, sandbox = !state.pairingId, id = state.pairingId || SANDBOX_ID;
    if (!sandbox && (state.shared || (!asked && !state.autoSave))) return;
    const theirs = storedRec(id), elsewhere = changedElsewhere(theirs), fresh = hasNewMusic();
    const lib = readLibrary();
    if (elsewhere) {
      if (!fresh) { setTimeout(catchUp, 0); return; }
      if (theirs) {
        const both = keepBoth(lib, theirs);
        if (both) return both;
        if (!sandbox) return saveRefused(asked);
        // no room for the copy: this tab holds its sandbox, and the other tab's stays stored
        held.lib[id] = standRecord(lib[id]);
        return onlyHeld(id, true);
      }
      toast(nameOnStand() + ' was deleted in another tab, but this tab had changes to it, so it is kept.', 8000);
    } else if (!asked && !fresh && !worthASave(lib[id])) {
      saveNoLongerRefused();
      return;
    }

    const next = standRecord(lib[id]);
    lib[id] = next;
    const kept = keep(lib, id, sandbox || !!state.lesson);
    if (kept === 'held') return onlyHeld(id, fresh);
    // (only the dots put away, and no room for that: no work is at stake)
    if (!kept) return fresh || asked ? saveRefused(asked) : false;
    noteBase(next);
    noteStored(id, next, theirs);
    markSaved();
    saveNoLongerRefused();
    return true;
  }
  function saveNoLongerRefused() {
    closeNotice(state.pairingId || SANDBOX_ID);
    if (!saveFailed) return;
    saveFailed = false;
    refreshLibraryChrome();
    refreshOpenList();
  }

  // the stand as its record would be, over the one it had
  function standRecord(prev) {
    const now = Date.now();
    if (!state.pairingId) {
      const next = { id: SANDBOX_ID, title: SANDBOX_TITLE, isCustom: true, createdAt: prev ? prev.createdAt : now,
                     songs: clone(state.songs), settings: settingsRecord(), views: clone(state.views) };
      next.updatedAt = prev && pairingKey(prev) === pairingKey(next) ? prev.updatedAt : now;
      return next;
    }
    const next = Object.assign({}, prev || { id: state.pairingId, isCustom: true, createdAt: now },
      workingRecord(), { title: state.name || (prev && prev.title) || 'Untitled arrangement' });
    delete next.updatedAt;
    return EVM.stamp(next, prev || null, pairingKey);
  }

  /* No change, but worth storing: how the panes are shown, and the copy
     kept of a linked piece, which has moved on in its own app. */
  function worthASave(prev) {
    if (savedPrint && savedPrint.views !== printOf(state.views)) return true;
    return !!prev && ALL_SIDES.some(side => {
      const song = state.songs[side], kept = prev.songs[side];
      return !!(song && song.src === 'library' && song.data && kept && printOf(kept.data) !== printOf(song.data));
    });
  }

  /* See loadInto: a copy the app has tidied is put back tidied, without
     calling it a change. Only a copy (a linked song follows its app and
     is saved the ordinary way), only while that pairing is open, and only
     over the very copy that was opened (another tab may have saved since). */
  function settleStored(id, side, entry) {
    if (!id || state.pairingId !== id) return;
    const song = state.songs[side];
    if (!song || song.src !== 'data' || song.edited || !song.data) return;
    const lib = readLibrary();
    const rec = lib[id];
    const kept = rec && rec.songs[side];
    if (!kept || kept.src !== 'data' || sidePrint(kept) !== sidePrint(entry)) return;
    if (sidePrint(kept) === sidePrint(song)) return;
    const inStep = !changedElsewhere(storedRec(id));
    kept.data = clone(song.data);
    if (held.lib[id]) { held.lib[id] = clone(rec); keepHeld(); }
    else if (!writeLibrary(Object.assign({}, storedLibrary(), { [id]: rec }))) return;
    if (inStep) { const t = toldKey; noteBase(storedRec(id)); toldKey = t; }
  }

  /* Exactly what is stored under its id, for a link that carries the id:
     stricter than hasUnsavedChanges, since a linked piece may have moved on. */
  function sameAsStored() {
    const rec = state.pairingId ? storedRec(state.pairingId) : null;
    return !!rec && !held.lib[state.pairingId] && pairingKey(rec) === pairingKey(workingRecord())
      && (state.shared || (state.name || rec.title) === rec.title);
  }

  /* ---- opening ---- */

  /* Everything a pairing does not say goes back to the stand's defaults,
     so one pairing's count-in cannot leak into the next. */
  /* What an arrangement has on top: a song if it holds one, else the
     poem (an empty one keeps whatever is on top now). */
  function leadOf(songs) {
    const has = side => !!(songs && songs[side] && (songs[side].data || songs[side].id));
    return has('song') ? 'song' : has('poem') ? 'poem' : state.lead;
  }

  function applyPairing(songs, settings, id, views) {
    if (isPlaying()) stopPlayback();
    quietly++;                     // opening is nothing the person did
    Object.assign(state, fullSettings(settings));
    setLead(leadOf(songs));
    savedPrint = printsOf({ [state.lead]: songs && songs[state.lead], ost: songs && songs.ost }, state, null);
    overwritten = false;
    saveFailed = false;
    /* A pairing saved before it kept its views leaves the panes as they are. */
    if (views && typeof views === 'object') {
      adoptViews(views);
      forgetShapes();
      ALL_SIDES.forEach(side => {
        const b = sides[side].bridge;
        if (b) safe(() => b.setView(viewFor(side)));
      });
    }
    ALL_SIDES.forEach(side => {
      const song = songs && songs[side];
      // the top holds one of the two: a poem kept beside a song (a hand-made record) stays off the stand
      if (song && (song.data || song.id) && (side === 'ost' || side === state.lead)) {
        loadInto(side, song, { keepTempo: true, keepMutes: true, settle: id || null, keepLead: true });
      } else {
        clearSide(side);
      }
    });
    savedPrint.views = printOf(state.views);
    syncAll();
    quietly--;
  }

  /* `still`: the stand catches up, or starts, so nothing was done here.
     `noFlush` when the session on screen must not be saved first: at
     start-up, before it has been put back, and after a link has just
     written the sandbox. */
  function openPairingRecord(id, opts) {
    const o = opts || {};
    if (id === SANDBOX_ID) return openSandbox(o);
    const rec = readLibrary()[id];
    if (!rec) return false;
    if (!o.noFlush) flushSession();
    state.pairingId = id;
    state.name = rec.title;
    state.shared = !!rec.received;
    state.book = rec.received && rec.book ? String(rec.book) : '';
    state.autoSave = !!o.autoSave && !state.shared;
    noteBase(storedRec(id));
    applyPairing(rec.songs, rec.settings, id, o.views || rec.views);
    noticesLeftBehind();
    if (o.still) saveSoon(); else saveSession();
    if (!o.quiet) toast('Opened “' + rec.title + '”');
    return true;
  }

  function openSandbox(opts) {
    const o = opts || {};
    if (!o.noFlush) flushSession();
    const rec = readLibrary()[SANDBOX_ID];
    state.pairingId = null;
    state.name = '';
    state.shared = false;
    state.book = '';
    state.autoSave = false;
    noteBase(storedRec(SANDBOX_ID));
    applyPairing(rec ? rec.songs : null, rec ? rec.settings : null, null, rec ? rec.views : null);
    noticesLeftBehind();
    if (o.still) saveSoon(); else saveSession();
    return true;
  }

  /* ---- the top bar: where the work is going ---- */

  const ICON_SAVING = '<path d="M20 6 9 17l-5-5"/>';
  const ICON_NOT_SAVING = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
  const ICON_COPY = '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>';

  function chipKicker() {
    if (state.lesson) return 'Lesson';
    if (!state.pairingId) return 'Sandbox';
    if (state.shared) return state.book || 'Shared';
    return 'Library';
  }

  function refreshLibraryChrome() {
    const sandbox = !state.pairingId;
    const titles = standTitles();
    const label = sandbox ? (titles.length ? titles.join(' + ') : 'Empty stand') : (state.name || 'Untitled arrangement');

    const chip = $('pair-chip');
    chip.classList.toggle('is-sandbox', sandbox);
    $('pair-chip-kicker').textContent = chipKicker();
    $('pair-chip-label').textContent = label;
    chip.title = sandbox
      ? 'Sandbox — scratch work, kept between visits but not in your library'
      : (state.shared ? 'Shared with you: ' : 'Library: ') + label;

    $('sandbox-clear-btn').hidden = !sandbox || !!state.lesson;
    if (state.lesson) chip.title = 'A lesson from your teacher. Your changes are kept on this computer.';

    const t = $('autosave-toggle');
    t.hidden = sandbox || !!state.lesson;
    if (!sandbox) {
      const on = savingNow();
      t.classList.toggle('is-off', !on);
      t.classList.toggle('is-shared', state.shared);
      t.setAttribute('aria-pressed', String(on));
      t.title = state.shared
        ? 'A shared arrangement stays exactly as it was sent, so you can always go back to it. Press to save your own copy and keep your changes.'
        : on
        ? 'Auto-save is on: every change is saved to this arrangement. Press to stop saving.'
        : state.autoSave
        ? (BLOCKED ? notKeptWords() : 'This browser has no room, so your changes are not being saved. Press to try again.')
        : 'Auto-save is off: your changes are not being saved. Press to save them and start saving again.';
      $('autosave-label').textContent = state.shared ? 'Save my copy' : (on ? 'Auto-save' : 'Not saving');
      t.querySelector('.autosave-icon').innerHTML = state.shared ? ICON_COPY : (on ? ICON_SAVING : ICON_NOT_SAVING);
    }

    document.title = (sandbox ? (titles.join(' + ') || 'Music Stand') : label)
      + (titles.length || !sandbox ? ' — Music Stand' : '');
  }

  /* Turning it back on is the moment to ask about the work done while it
     was off: save it, or leave it on screen only and stay off. The same
     question, in the same words, as both apps ask. */
  function setAutoSave(on) {
    if (!state.pairingId) return;
    if (state.shared) { openNameSheet('copy'); return; }
    catchUp();
    if (on && (hasUnsavedChanges() || held.lib[state.pairingId])) {
      const title = state.name || 'this arrangement';
      const ok = !hasUnsavedChanges() || askOverMusic('Save the changes you have made to “' + title + '”?\n\n'
        + 'OK saves them and turns auto-save on.\n'
        + 'Cancel leaves auto-save off, and “' + title + '” stays as it was saved.');
      if (!ok) { refreshLibraryChrome(); return; }
      state.autoSave = true;
      sessionDirty = true;
      const kept = saveWorking(true);
      // (a copy, or no room: the save has said so)
      if (kept === true) toast('Saved — auto-save on');
      else if (kept === 'held') sayHeld();
      flushSession();
    } else {
      state.autoSave = !!on;
      saveFailed = false;
      sessionDirty = true;
      flushSession();
    }
    if (pairSheet.classList.contains('open')) renderPairList();
  }

  $('autosave-toggle').addEventListener('click', () => setAutoSave(!savingNow()));
  $('sandbox-clear-btn').addEventListener('click', clearSandbox);

  function clearSandbox() {
    if (!askOverMusic('Clear the sandbox and start with an empty stand? This cannot be undone.')) return;
    forgetSandbox();
    if (!state.pairingId) openSandbox({ noFlush: true });
    if (pairSheet.classList.contains('open')) renderPairList();
    toast('Sandbox cleared');
  }
  function forgetSandbox() {
    const lib = readLibrary();
    delete lib[SANDBOX_ID];
    dropHeld(SANDBOX_ID);
    keep(lib, null);
  }

  /* ---- the Pairings sheet ---- */

  function openPairSheet() {
    renderPairList();
    openSheet(pairSheet);
  }

  function pairBadge(rec) {
    const frag = document.createDocumentFragment();
    const top = rec.songs && rec.songs.song && (rec.songs.song.data || rec.songs.song.id) ? 'song' : 'poem';
    [top, 'ost'].forEach(side => {
      const i = document.createElement('i');
      i.className = side + (rec.songs && rec.songs[side] ? ' on' : '');
      frag.appendChild(i);
    });
    return frag;
  }

  function pairSub(rec) {
    const parts = ALL_SIDES.map(side => rec.songs && rec.songs[side] && rec.songs[side].title).filter(Boolean);
    const bpm = rec.settings && rec.settings.bpm;
    return (parts.join(' + ') || 'Nothing on the stand yet') + (bpm ? ' · ' + bpm + ' BPM' : '');
  }

  function renderPairList() {
    const lib = readLibrary();
    const sandbox = !state.pairingId;

    /* what is open */
    $('now-open-title').textContent = sandbox ? 'Sandbox' : (state.name || 'Untitled arrangement');
    const badge = $('now-open-badge');
    badge.textContent = sandbox ? 'Sandbox' : state.shared ? (state.book ? 'From a book' : 'Shared') : 'Library';
    badge.className = 'kind-badge' + (sandbox ? ' is-sandbox' : state.shared ? ' is-shared' : '');
    $('now-open-note').textContent = sandbox
      ? 'Scratch work. It stays here between visits but is not in your library — use Save as… to keep it there.'
      : state.shared
      ? 'Shared with you. It stays exactly as it was sent, so you can always come back to it — use Save my copy to keep your own with your changes.'
      : (savingNow() ? '' : 'Auto-save is off: changes on the stand are not kept until you turn it on.');
    $('pair-saveas').textContent = state.shared ? 'Save my copy' : 'Save as…';

    const list = $('pair-list');
    list.innerHTML = '';

    /* the sandbox, first and on its own, as in both apps */
    const sb = lib[SANDBOX_ID] || { songs: {}, settings: {} };
    const sbGroup = libGroup(list, 'sandbox', 'Sandbox');
    sbGroup.appendChild(libRow({
      current: sandbox,
      extraClass: 'sandbox-row',
      badge: pairBadge(sb),
      title: 'Arrangement sandbox',
      sub: 'Scratch work — not in your library · ' + pairSub(sb),
      actions: [
        sandbox ? libButton('Open now', 'is-active')
                : libButton('Open', 'open-btn', () => {
                  if (!okToLeave('opens the sandbox')) return;
                  openSandbox();
                  closeSheet(pairSheet);
                }),
        libButton('Clear', '', clearSandbox, 'Start the sandbox over with an empty stand')
      ]
    }));

    const ids = Object.keys(lib).filter(id => !isReserved(id))
      .sort((a, b) => String(lib[a].title).localeCompare(String(lib[b].title)));

    /* books from the Teacher Library, each with its way back */
    const books = {};
    ids.filter(id => lib[id].received && lib[id].book).forEach(id => {
      (books[lib[id].book] = books[lib[id].book] || []).push(id);
    });
    Object.keys(books).sort((a, b) => a.localeCompare(b)).forEach(book => {
      let back = null;
      if (window.EVMShelf && shelfConnected) {
        back = document.createElement('button');
        back.className = 'book-head-btn';
        back.textContent = 'Put back';
        back.title = 'Put this book back on the Teacher Library shelf';
        back.addEventListener('click', () => EVMShelf.putBack(book));
      }
      const g = libGroup(list, 'book', book, { headButton: back });
      books[book].forEach(id => g.appendChild(pairRow(lib[id])));
    });

    const shared = ids.filter(id => lib[id].received && !lib[id].book);
    if (shared.length) {
      const g = libGroup(list, 'shared', 'Shared with you');
      shared.forEach(id => g.appendChild(pairRow(lib[id])));
    }

    /* Lessons opened in this browser (A LESSON files each as lesson_<id>):
       a student's work — or the teacher's own try-out of a lesson link —
       kept apart, so a lesson is never taken for the arrangement it was
       made from. */
    const lessons = ids.filter(id => !lib[id].received && /^lesson_/.test(id));
    if (lessons.length) {
      const lg = libGroup(list, 'shared', 'Lessons opened on this computer');
      lessons.forEach(id => lg.appendChild(pairRow(lib[id])));
    }

    const mine = ids.filter(id => !lib[id].received && !/^lesson_/.test(id));
    const g = libGroup(list, 'pair', 'Your arrangements', { color: 'var(--ink)' });
    if (mine.length) mine.forEach(id => g.appendChild(pairRow(lib[id])));
    else libEmpty(g, 'Nothing saved yet. Put a poem or a song and an ostinato on the stand, then Save as… to keep them together.');
  }

  function pairRow(rec) {
    const id = rec.id;
    const current = id === state.pairingId;
    const actions = [];

    /* With auto-save off, the pairing on the stand and the one saved are
       two different things — so where the button would say "Open now" it
       offers the saved one back instead. */
    if (current && hasUnsavedChanges()) {
      actions.push(libButton('Reopen', 'open-btn', () => {
        if (!confirm('Reopen “' + rec.title + '” as it was saved?\n\nThe changes you have made since opening it are lost.')) return;
        openPairingRecord(id, { noFlush: true, quiet: true });
        closeSheet(pairSheet);
        toast('Reopened as saved');
      }, 'Open the saved version again, losing the changes on the stand'));
    } else if (current) {
      actions.push(libButton('Open now', 'is-active'));
    } else {
      actions.push(libButton('Open', 'open-btn', () => {
        if (!okToLeave('opens the other arrangement')) return;
        openPairingRecord(id);
        closeSheet(pairSheet);
      }));
    }

    /* A shared pairing keeps the name it was sent with, so it stays
       recognisable; one from a book leaves with its book (Put back). */
    if (!rec.received) {
      actions.push(libButton('Rename', 'rename-btn', () => openNameSheet('rename', id)));
    }
    if (!(rec.received && rec.book)) {
      actions.push(libButton('×', 'delete-btn', () => {
        if (!confirm('Delete “' + rec.title + '”?')) return;
        deletePairing(id);
      }, 'Delete this arrangement'));
    }

    return libRow({
      current: current,
      badge: pairBadge(rec),
      title: rec.title,
      shared: !!rec.received && !rec.book,
      sub: pairSub(rec),
      actions: actions
    });
  }

  function deletePairing(id) {
    const lib = readLibrary();
    const title = lib[id] ? lib[id].title : 'pairing';
    delete lib[id];
    dropHeld(id);
    if (!keep(lib, null)) { notice('“' + title + '” could not be deleted — the browser would not store the change.', 'refused'); return; }
    if (state.pairingId === id) openSandbox({ noFlush: true });
    renderPairList();
    toast('Deleted “' + title + '”');
  }

  /* ---- naming: New, Save as…, Save my copy, Rename ---- */

  let naming = null;   // { mode, id }

  const NAMING = {
    new:    { heading: 'New arrangement', ok: 'Create',
              sub: 'Give it a name and it saves itself as you work, or leave it blank for an empty stand in your sandbox.' },
    saveAs: { heading: 'Save as a new arrangement', ok: 'Save',
              sub: 'Everything on the stand now — both scores, the tempo, the intro and the sound — kept together under a name.' },
    copy:   { heading: 'Save my copy', ok: 'Save my copy',
              sub: 'A shared arrangement stays exactly as it was sent. Your copy is yours to change, and saves itself.' },
    rename: { heading: 'Rename', ok: 'Rename', sub: 'A new name for this arrangement.' }
  };

  function openNameSheet(mode, id) {
    const m = NAMING[mode];
    naming = { mode: mode, id: id || null };
    $('name-heading').textContent = m.heading;
    $('name-sub').textContent = m.sub;
    $('name-ok').textContent = m.ok;
    const input = $('name-input');
    const lib = readLibrary();
    input.value = mode === 'rename' ? (lib[id] ? lib[id].title : '')
      : mode === 'new' ? ''
      : (state.name || standTitles().join(' + '));
    input.classList.remove('input-error');
    if (mode !== 'rename' && mode !== 'new' && !state.songs[lead()] && !state.songs.ost) {
      toast('Put ' + APPS[lead()].a + ' or an ostinato on the stand first');
      return;
    }
    openSheet(nameSheet);
    setTimeout(() => { input.focus(); input.select(); }, 40);
  }

  function confirmName() {
    const input = $('name-input');
    const name = input.value.replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!name && naming && naming.mode === 'new') {
      /* No name, so nothing goes in the library: an empty stand in the
         sandbox instead, cleared without asking (the user's call). */
      if (!okToLeave('opens an empty stand in your sandbox')) return;
      closeSheet(nameSheet);
      closeSheet(pairSheet);
      forgetSandbox();
      openSandbox({ noFlush: true });
      toast('An empty stand in your sandbox');
      return;
    }
    if (!name) {
      input.classList.add('input-error');
      input.focus();
      return;
    }
    const mode = naming && naming.mode;
    /* What is open keeps what is on the stand first — or asks, if New
       would leave changes behind. */
    if (mode === 'new') { if (!okToLeave('makes the new arrangement')) return; }
    else flushSession();
    const lib = readLibrary();
    const now = Date.now();

    if (mode === 'rename') {
      const rec = lib[naming.id];
      if (rec && rec.title !== name) {
        const was = rec.title, open = state.pairingId === naming.id;
        const inStep = open && !changedElsewhere(storedRec(naming.id));
        rec.title = name;
        rec.updatedAt = now;
        const kept = keep(lib, naming.id, false);
        if (!kept) notice(noRoomTo('save', 'the new name', 'It is still called ' + quoted(was) + '.'), 'refused');
        else {
          closeNotice('refused');
          if (kept === 'held') sayHeld();
          if (open) state.name = name;
          if (inStep) noteBase(rec);
          saveSession();
        }
      }
      closeSheet(nameSheet);
      refreshLibraryChrome();
      renderPairList();
      return;
    }

    const id = EVM.newId('pair');
    if (mode === 'new') {
      lib[id] = { id: id, title: name, isCustom: true, createdAt: now, updatedAt: now,
                  songs: { poem: null, song: null, ost: null }, settings: clone(DEFAULT_SETTINGS) };
      /* Stored first, and opened only then: with no room for it nothing
         moves, and the message says so (NO ROOM). */
      const made = keep(lib, id, false);
      closeSheet(nameSheet);
      closeSheet(pairSheet);
      if (!made) { notice(noRoomTo('make', quoted(name), stillHereWords()), 'refused'); return; }
      openPairingRecord(id, { autoSave: true, quiet: true, noFlush: true });
      if (made === 'held') sayHeld();
      else toast('Made “' + name + '” — it saves itself as you work');
      return;
    }

    /* Save as… and Save my copy: what is on the stand, under a new id,
       remembering which pairing it came from. The stand does not reopen
       anything — it is already showing it — it simply starts saving
       there. An app's sandbox is frozen into a copy on the way in. */
    const rec = Object.assign(workingRecord(), {
      id: id, title: name, isCustom: true, createdAt: now, updatedAt: now
    });
    if (state.pairingId) rec.derivedFrom = state.pairingId;
    lib[id] = rec;
    const kept = keep(lib, id, false);
    if (!kept) {
      closeSheet(nameSheet);
      closeSheet(pairSheet);
      notice(noRoomTo('save', quoted(name), stillHereWords()), 'refused');
      return;
    }
    if (kept === 'held') { held.mine[id] = true; keepHeld(); }
    state.songs = clone(rec.songs);
    state.pairingId = id;
    state.name = name;
    state.shared = false;
    state.book = '';
    state.autoSave = true;
    saveFailed = false;
    noteBase(rec);
    if (kept === true) noteStored(id, rec, null);
    markSaved();
    noticesLeftBehind();
    closeSheet(nameSheet);
    closeSheet(pairSheet);
    refreshHeads();
    saveSession();
    if (kept === 'held') sayHeld();
    else toast(mode === 'copy' ? 'Saved your copy — auto-save on' : 'Saved “' + name + '” — auto-save on');
  }

  $('name-ok').addEventListener('click', confirmName);
  $('name-input').addEventListener('keydown', e => { if (e.key === 'Enter') confirmName(); });
  $('name-input').addEventListener('input', () => $('name-input').classList.remove('input-error'));

  $('pair-chip').addEventListener('click', () => { if (!state.lesson) openPairSheet(); });
  $('pair-new').addEventListener('click', () => openNameSheet('new'));
  $('pair-saveas').addEventListener('click', () => openNameSheet(state.shared ? 'copy' : 'saveAs'));
  $('pair-share-open').addEventListener('click', openShareSheet);

  /* ---- links ----
     A pairing link carries both scores whole, so it works for anyone. It
     also carries the pairing's id and dates — but only when the link
     holds exactly what is saved under that id (EVMLibrary.shareHeader),
     so a link made from unsaved changes can never overwrite the saved
     pairing at the other end. A link made in the sandbox says so, and
     lands in the other person's sandbox, as the apps' sandbox links do. */

  function songPayload(side) {
    const song = state.songs[side];
    return song && song.data ? clone(song.data) : null;
  }

  function makeShareLink() {
    if (!state.songs[lead()] && !state.songs.ost) {
      toast('Put ' + APPS[lead()].a + ' or an ostinato on the stand first');
      return null;
    }
    flushSession();
    const payload = {
      stand: 1,
      title: state.name || standTitles().join(' + '),
      poem: songPayload('poem'),
      ost: songPayload('ost'),
      song: songPayload('song'),
      settings: settingsRecord(),
      views: clone(state.views)
    };
    if (!state.pairingId) payload.sandbox = true;
    else if (sameAsStored()) Object.assign(payload, EVM.shareHeader(readLibrary()[state.pairingId], pairingKey));
    /* In the HASH (#pair=, 2026-09-28): an arrangement holds two whole
       pieces, and as ?pair= a big one made an address too long for the
       server (GitHub Pages refuses past ~8 KB), so the stand never loaded.
       The part after # never leaves the browser. ?pair= links still open.
       A promise of the address, since packing it is asynchronous (packLink). */
    const base = window.location.origin + window.location.pathname;
    return packLink(payload).then(packed => base + '#pair=' + packed);
  }

  /* From a link, pasted or followed. Filed first — "make sure this is
     here", not "add a pairing" — then opened, read-only. */
  /* Does this link hold any music the stand can show? */
  function linkHasMusic(data) {
    return !!data && typeof data === 'object'
      && ALL_SIDES.some(side => data[side] && typeof data[side] === 'object' && classify('', data[side]).kind === side);
  }

  /* The sandbox is about to be filled by a link. What was changed in it
     here, and is nowhere else, is not simply written over (bugs 4 and 5):
     → the names of such pieces. */
  function changedInSandbox(lib, incoming) {
    const sb = lib[SANDBOX_ID];
    if (!sb) return [];
    return ALL_SIDES.filter(side => sb.songs[side] && sb.songs[side].edited
      && sidePrint(sb.songs[side]) !== sidePrint(incoming.songs[side])
      && !keptElsewhere(side, sb.songs[side], SANDBOX_ID)).map(side => quoted(sb.songs[side].title || APPS[side].Kind));
  }

  function openLinkPairing(data, opts) {
    const o = opts || {};
    if (data && data.lesson && lessonIdOf(data) && linkHasMusic(data)) return openLessonLink(data, o);
    const songs = {};
    ALL_SIDES.forEach(side => {
      const d = data && data[side];
      if (d && typeof d === 'object') songs[side] = { src: 'data', title: typeof d.title === 'string' ? d.title : '', data: d };
    });
    if (!linkHasMusic(data)) { toast('That arrangement link has nothing in it'); return false; }
    const titles = ALL_SIDES.map(side => songs[side] && songs[side].title).filter(Boolean);
    const base = {
      title: typeof data.title === 'string' && data.title.trim() ? data.title : (titles.join(' + ') || 'Shared arrangement'),
      songs: songs,
      settings: data.settings && typeof data.settings === 'object' ? data.settings : {},
      views: data.views && typeof data.views === 'object' ? data.views : undefined
    };

    if (!o.boot && !okToLeave('opens the link')) return false;
    const lib = readLibrary();

    if (data.sandbox) {
      const incoming = normalizePairing(Object.assign(base, { createdAt: Date.now() }), SANDBOX_ID);
      const yours = changedInSandbox(lib, incoming), ids = [SANDBOX_ID];
      let copy = '';
      if (yours.length && !o.boot) {
        if (!askOverMusic('Replace what is in your sandbox?\n\n' + yours.join(' and ')
          + (yours.length > 1 ? ' were' : ' was') + ' changed there, and that is not saved anywhere else. '
          + 'OK opens the link in your sandbox and leaves it behind. '
          + 'Cancel keeps your sandbox — then Save as… to keep it in your library.')) return false;
      } else if (yours.length) {
        // a page that is only just opening does not ask: both are kept
        const now = Date.now(), id = EVM.newId('pair');
        copy = SANDBOX_TITLE + ' (copy)';
        lib[id] = Object.assign(clone(lib[SANDBOX_ID]), { id: id, title: copy, createdAt: now, updatedAt: now });
        ids.push(id);
      }
      lib[SANDBOX_ID] = incoming;
      let kept = keep(lib, ids, copy ? false : true);
      if (!kept) { copy = ''; held.lib[SANDBOX_ID] = clone(incoming); keepHeld(); kept = 'held'; }
      openSandbox({ noFlush: true });
      if (kept === 'held') sayHeld('That arrangement is in your sandbox. ');
      else toast(copy ? 'That arrangement is in your sandbox. What you had changed there is in your library as ' + quoted(copy) + '.'
        : 'That arrangement is in your sandbox', copy ? 9000 : 0);
      return true;
    }

    const id = data.id && !isReserved(String(data.id)) && String(data.id) !== 'shared' ? String(data.id) : null;
    const incoming = normalizePairing(Object.assign(base, { createdAt: data.createdAt, updatedAt: data.updatedAt }), id || 'incoming');
    if (!id) delete incoming.id;
    incoming.filedAs = fingerprint(pairingKey(incoming) || '');
    const result = EVM.file(lib, incoming, fileOpts(true));
    if (result.action === 'blank') { toast('That arrangement link has nothing in it'); return false; }
    /* Shown whether or not there is room to store it (NO ROOM). */
    const isNew = result.action === 'added' || result.action === 'updated';
    const kept = isNew ? keep(lib, result.id, true) : true;
    const t = result.record.title;
    openPairingRecord(result.id, { noFlush: true, quiet: true });
    if (kept === 'held') { sayHeld('Opened “' + t + '”. '); return true; }
    toast({
      added: 'Added “' + t + '” to your library',
      same: 'Opened “' + t + '” from your library',
      matched: 'Opened “' + t + '” from your library',
      updated: 'Updated “' + t + '” to the newest version',
      kept: 'Opened “' + t + '” — you already have a newer version'
    }[result.action] || 'Opened “' + t + '”');
    return true;
  }

  /* ==================================================================
     A LESSON (2026-12-03, the user: "a student link that uses Starter 6/8
     Beat and Over the River and Through the Woods. The edit feature should
     be on, allowing students to edit the rhythms and change the instrument
     sounds, and change the tempo over all, but [not the] ability to choose
     a different song or beat … after the students edit the ostinato
     builder section, I need the send to teacher button to send that file
     to the teacher so I can easily open and play it")
     ------------------------------------------------------------------
     An arrangement link whose payload carries `lesson: { id, title, edit }`
     (made by hand or by a tool; the stand has no button for it yet).
       - Its music stays put: no picker, no library, no pasted links. Everything
         else is the student's: Edit the scores (on to start when `edit`), the
         instruments, the tempo, the mixer, the view.
       - The student's work is kept on their computer: the lesson is filed
         once as an ordinary arrangement `lesson_<id>` with auto-save on, and
         the same link opens it again, changes and all. The teacher's version
         is kept beside it (LESSON_SOURCES_KEY) for Clear All; a link whose
         music the teacher has since changed starts the student again from it.
       - The Classroom's Send to the Teacher packs what is on the stand into
         an ordinary arrangement link (MusicStandWork.link), which the
         Classroom Inbox opens in this page's ?embed=preview view.

     THE LESSON'S RULES (2026-12-06, SET UP FOR STUDENTS below). A lesson
     made with the sheet also carries `lesson.rules` — what the students
     may change, in the stand's own words:
         tempo: { min, max, locked }
         ost:   { rhythms, instruments, addBars, removeBars,
                  maxMeasures, maxTracks }
         poem:  { edit }
     A lesson without rules (the first ones, made by hand) is as it always
     was: everything on the scores is the student's. The ostinato's rules
     are handed to its pane as an Ostinato Builder task (bridge.setTask),
     so the app's own lesson locks answer there; a side with nothing left
     to change is never opened to the pointer; the tempo is held in
     setBpm(). The music never changes in a lesson, and a pane has no
     control for the time signature, so that always stays as written.
     ================================================================== */

  const OPEN_LESSONS_KEY = 'music_stand_open_lessons_v1';   // sessionStorage: this tab's lessons

  function blankRules() {
    return {
      v: 1,
      tempo: { min: BPM_MIN, max: BPM_MAX, locked: false },
      ost: { rhythms: true, instruments: true, addBars: true, removeBars: true,
             maxMeasures: null, maxTracks: null },
      poem: { edit: true }
    };
  }

  function normalizeRules(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const r = blankRules();
    const whole = (v, lo, hi) => { const k = parseInt(v, 10); return isNaN(k) || k < lo ? null : Math.min(hi, k); };
    if (raw.tempo && typeof raw.tempo === 'object') {
      const lo = whole(raw.tempo.min, BPM_MIN, BPM_MAX), hi = whole(raw.tempo.max, BPM_MIN, BPM_MAX);
      if (lo !== null) r.tempo.min = lo;
      if (hi !== null) r.tempo.max = hi;
      if (r.tempo.min > r.tempo.max) { const t = r.tempo.min; r.tempo.min = r.tempo.max; r.tempo.max = t; }
      r.tempo.locked = !!raw.tempo.locked;
      if (r.tempo.locked) r.tempo.max = r.tempo.min;
    }
    if (raw.ost && typeof raw.ost === 'object') {
      ['rhythms', 'instruments', 'addBars', 'removeBars'].forEach(k => { r.ost[k] = raw.ost[k] !== false; });
      r.ost.maxMeasures = whole(raw.ost.maxMeasures, 1, 16);
      r.ost.maxTracks = whole(raw.ost.maxTracks, 1, 10);
    }
    if (raw.poem && typeof raw.poem === 'object') r.poem.edit = raw.poem.edit !== false;
    return r;
  }

  function lessonRules() { return state.lesson && state.lesson.rules ? state.lesson.rules : null; }

  /* The rules as an Ostinato Builder task: the two locks and the structure. */
  function ostTask(r) {
    return {
      task: { rhythmLocked: !r.ost.rhythms, instrumentsLocked: !r.ost.instruments },
      structure: { canAdd: r.ost.addBars, canRemove: r.ost.removeBars,
                   maxMeasures: r.ost.maxMeasures, maxTracks: r.ost.maxTracks }
    };
  }
  function ostNarrowed(r) {
    return !r.ost.rhythms || !r.ost.instruments || !r.ost.addBars || !r.ost.removeBars
      || !!r.ost.maxMeasures || !!r.ost.maxTracks;
  }

  /* May this side be opened to the pointer at all? A song never is; the
     others unless a lesson has left nothing in them to change. An
     ostinato pane too old to be told its task (a cached copy of the app)
     stays shut rather than wide open. */
  function sideEditable(side, rules) {
    const r = rules === undefined ? lessonRules() : rules;
    if (!r) return true;
    if (side === 'poem') return r.poem.edit;
    if (side === 'ost') {
      if (!r.ost.rhythms && !r.ost.instruments) return false;
      const b = sides.ost.bridge;
      if (b && typeof b.setTask !== 'function' && ostNarrowed(r)) return false;
      return true;
    }
    return true;
  }
  function anythingEditable(rules) {
    return onStand().some(side => side !== 'song' && state.songs[side] && sideEditable(side, rules));
  }

  function pushLessonTask() {
    const b = sides.ost.bridge;
    if (!b || typeof b.setTask !== 'function') return;
    const r = lessonRules();
    safe(() => b.setTask(r ? ostTask(r) : null));
  }

  /* This tab's lesson, kept so a reload is still the lesson (the link
     itself leaves the address once it is read; the address says
     #in-lesson=<id> instead). A tab, not the browser: the plain stand
     opened afterwards is the plain stand. */
  function rememberOpenLesson() {
    if (!state.lesson || PREVIEW) return;
    try {
      const all = JSON.parse(sessionStorage.getItem(OPEN_LESSONS_KEY) || '{}') || {};
      all[state.lesson.id] = state.lesson;
      sessionStorage.setItem(OPEN_LESSONS_KEY, JSON.stringify(all));
      setAddress(window.location.pathname + window.location.search + '#in-lesson=' + state.lesson.id + (TRY ? '&try=1' : ''));
    } catch (e) {}
  }
  function lessonOfThisTab() {
    try {
      const m = /^#in-lesson=([A-Za-z0-9_-]+)(?:&try=1)?$/.exec(window.location.hash);
      if (!m) return null;
      const got = (JSON.parse(sessionStorage.getItem(OPEN_LESSONS_KEY) || '{}') || {})[m[1]];
      const lib = readLibrary();
      if (!got || got.id !== m[1] || !(lib[got.work] || lib[got.id])) return null;
      return { id: got.id, work: lib[got.work] ? got.work : got.id, title: String(got.title || 'Lesson').slice(0, 60), edit: got.edit !== false,
               rules: normalizeRules(got.rules) };
    } catch (e) { return null; }
  }
  function reopenLesson(meta) {
    state.lesson = meta;
    openPairingRecord(meta.work, { noFlush: true, quiet: true, still: true, autoSave: true });
    applyLesson();
    if (held.lib[meta.work]) sayHeld();
    return true;
  }

  function lessonIdOf(data) {
    const raw = data && data.lesson && typeof data.lesson === 'object' ? data.lesson.id : null;
    const s = String(raw || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
    return s ? 'lesson_' + s : null;
  }
  function lessonTitle(data) {
    const t = data.lesson && typeof data.lesson.title === 'string' && data.lesson.title.trim()
      ? data.lesson.title : typeof data.title === 'string' ? data.title : '';
    return t.trim().slice(0, 60) || 'Lesson';
  }
  // what the teacher sent, as content: a change to any of it is a new version of the lesson
  function lessonKey(data) {
    return EVM.stableStringify({ poem: data.poem || null, song: data.song || null, ost: data.ost || null,
                                 settings: data.settings || {}, views: data.views || null });
  }
  function lessonRecord(data, lid) {
    const songs = {};
    ALL_SIDES.forEach(side => {
      const d = data[side];
      if (d && typeof d === 'object') songs[side] = { src: 'data', title: typeof d.title === 'string' ? d.title : '', data: clone(d) };
    });
    const now = Date.now();
    return normalizePairing({ title: lessonTitle(data), songs: songs,
      settings: data.settings && typeof data.settings === 'object' ? data.settings : {},
      views: data.views && typeof data.views === 'object' ? data.views : undefined,
      createdAt: now, updatedAt: now }, lid);
  }

  function openLessonLink(data, opts) {
    const o = opts || {};
    const lid = lessonIdOf(data);
    if (!lid || !linkHasMusic(data)) return false;
    /* A lesson never takes the place of what was open last time, so what is
       on the stand waits in the session, unsaved changes and all. It asks
       only where the session could not keep them. */
    if (!o.boot) {
      flushSession();
      if (hasUnsavedChanges() && !keptForNextTime() && !okToLeave('opens the lesson')) return false;
    }
    const key = lessonKey(data), sentAs = fingerprint(key);
    const source = readSources()[lid];
    const lib = readLibrary(), cur = lib[lid];
    const again = !!cur && (source ? source.key === key : cur.sentAs === sentAs);
    let kept = true, work = lid;
    if (!again) {
      lib[lid] = lessonRecord(data, lid);
      lib[lid].sentAs = sentAs;
      dropHeld(lid);
      kept = keep(lib, lid, true);       // (shown whether or not there is room: NO ROOM)
    } else {
      // two tabs changed it: the one changed last
      Object.keys(lib).forEach(id => {
        if (lib[id].lessonOf === lid && lib[id].sentAs === sentAs && lib[id].updatedAt > lib[work].updatedAt) work = id;
      });
    }
    if (!source || !again) keepSource(lid, { key: key, data: clone(data), at: Date.now() });
    state.lesson = { id: lid, work: work, title: lessonTitle(data), edit: data.lesson.edit !== false,
                     rules: normalizeRules(data.lesson.rules) };
    openPairingRecord(work, { noFlush: true, quiet: true, autoSave: true });
    applyLesson();
    rememberOpenLesson();
    if (kept === 'held' || held.lib[work]) sayHeld('Opened “' + state.lesson.title + '”. ');
    else if (TRY) toast('You are trying this out as a student. Nothing you do here is stored.', 7000);
    return true;
  }

  function applyLesson() {
    const L = state.lesson, r = lessonRules();
    document.body.classList.toggle('lesson', !!L);
    /* with rules: editing is on wherever there is something to edit, and
       the switch goes when there is nothing (a forbidden control is
       removed, not disabled) */
    const open = r ? anythingEditable() : true;
    document.body.classList.toggle('lesson-read', !!L && !open);
    document.body.classList.toggle('tempo-locked', tempoLocked());
    pushLessonTask();
    if (L) {
      if (r) setEditing(open);
      else if (L.edit) setEditing(true);
      // the switch may not have moved while what it opens did
      ALL_SIDES.forEach(side => {
        const b = sides[side].bridge;
        if (b) safe(() => { b.editable = state.editing && sideEditable(side); });
      });
      setBpm(state.bpm);                 // inside the lesson's range
      bpmValue.textContent = String(state.bpm);
    }
    if (!bpmBtn.dataset.plainTitle) bpmBtn.dataset.plainTitle = bpmBtn.title;
    bpmBtn.title = tempoLocked() ? 'Tempo — set by your teacher for this lesson' : bpmBtn.dataset.plainTitle;
    renderMixer();
    refreshLibraryChrome();
  }

  /* Clear All: the teacher's version again, over the student's work. */
  function startLessonOver() {
    if (!state.lesson) return { ok: false };
    const src = readSources()[state.lesson.id];
    if (!src || !src.data) return { ok: false };
    if (isPlaying()) stopPlayback();
    const lib = readLibrary();
    const id = state.pairingId, was = lib[id];        // (this tab's own copy, where two tabs changed the lesson)
    lib[id] = lessonRecord(src.data, id);
    if (was && was.sentAs) lib[id].sentAs = was.sentAs;
    if (was && was.lessonOf) { lib[id].lessonOf = was.lessonOf; lib[id].title = was.title; }
    delete held.mine[id];
    if (!keep(lib, id, true)) return { ok: false };
    openPairingRecord(id, { noFlush: true, quiet: true, autoSave: true });
    applyLesson();
    return { ok: true };
  }

  /* What goes to the teacher: everything on the stand now, as an ordinary
     arrangement link — both scores whole (the student's ostinato as they
     left it), the tempo, the sound and the view — under "Lesson — Name",
     with an id of its own, so the teacher's copy never meets the lesson. */
  async function studentWorkLink(name) {
    flushSession();
    const item = (state.lesson ? state.lesson.title : state.name) || standTitles().join(' + ') || 'Music Stand';
    const who = String(name || '').trim().slice(0, 40);
    const now = Date.now();
    const payload = {
      stand: 1,
      id: EVM.newId('work'), createdAt: now, updatedAt: now,
      title: (item + (who ? ' — ' + who : '')).slice(0, 60),
      poem: songPayload('poem'),
      song: songPayload('song'),
      ost: songPayload('ost'),
      settings: settingsRecord(),
      views: clone(state.views)
    };
    if (!payload.poem && !payload.song && !payload.ost) return { link: '', title: item, item: item, blank: true };
    const packed = await packLink(payload);
    return { link: window.location.origin + window.location.pathname + '#pair=' + packed,
             title: payload.title, item: item, blank: false };
  }

  /* The Classroom's hooks (classroom/student.js: Send to the Teacher, Clear All). */
  if (!PREVIEW) {
    window.MusicStandWork = {
      version: 1,
      current: () => ({ title: (state.lesson ? state.lesson.title : state.name) || standTitles().join(' + ') }),
      link: opts => studentWorkLink(opts && opts.name),
      startOver: () => startLessonOver()
    };
  }

  /* THE INBOX'S VIEW: the Classroom Inbox (and a student's 📁 My Work) opens
     this page as ?embed=preview and hands it the link a student sent. It is
     shown and played, held in memory only (index.html's storage layer):
     nothing is filed in the teacher's own stand, and the stand the teacher
     has open elsewhere does not change. Esc goes back to the list. */
  if (PREVIEW) {
    window.MusicStandPreview = {
      version: 1,
      async openLink(url) {
        let data = null;
        try {
          const u = new URL(String(url), window.location.href);
          const raw = new URLSearchParams(u.hash.replace(/^#/, '')).get('pair') || u.searchParams.get('pair');
          data = raw ? await readLinkData(raw) : null;
        } catch (e) { data = null; }
        if (!data || typeof data !== 'object') return { ok: false };
        const songs = {};
        ALL_SIDES.forEach(side => {
          const d = data[side];
          if (d && typeof d === 'object') songs[side] = { src: 'data', title: typeof d.title === 'string' ? d.title : '', data: d };
        });
        if (!songs.poem && !songs.song && !songs.ost) return { ok: false };
        state.pairingId = null;
        state.name = typeof data.title === 'string' ? data.title : '';
        state.shared = false;
        state.book = '';
        state.autoSave = false;
        state.lesson = null;
        setEditing(false);
        noteBase(null);
        applyPairing(songs, data.settings, null, data.views);
        return { ok: true, title: state.name };
      },
      stop() { if (isPlaying()) stopPlayback(); }
    };
  }

  /* ==================================================================
     SET UP FOR STUDENTS (2026-12-06, the user: "when I created the Jingle
     Bells version in Music Stand, I didn't see a Set up for students
     section that lets me lock sections down … so they can change rhythms
     and sounds, but not change out of 4/4")
     ------------------------------------------------------------------
     Library → Set up for students, beside Share & backup — where
     Ostinato Builder and Rhythm Poetry keep theirs. It makes the lesson
     link A LESSON opens: what is on the stand now, with the rules the
     switches spell (THE LESSON'S RULES). The music and its time signature
     always stay; the sheet says so rather than offering a switch that
     could only ever be on.

     The setup is remembered per arrangement (SETUPS_KEY), so the sheet
     opens as it was left, and — the part that matters — the lesson keeps
     its id: a link made again after a change of mind is the same lesson
     to a student's computer, and their work is still there. The id is
     only made new when different music is on the stand.
     ================================================================== */

  const SETUPS_KEY = 'music_stand_lesson_setups_v1';
  const lessonSheet = $('lesson-sheet');
  let setup = null;        // { key, id, title, music, rules }

  function setupKey() { return state.pairingId || SANDBOX_ID; }
  function standMusic() { return onStand().map(side => (state.songs[side] && state.songs[side].title) || '').join(' + '); }
  function lessonSlug(text) {
    return String(text || 'lesson').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'lesson';
  }
  function newLessonId(title) {
    return lessonSlug(title) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function loadSetup() {
    const key = setupKey();
    const kept = (readJSON(SETUPS_KEY) || {})[key];
    const music = standMusic();
    const title = state.name || standTitles().join(' + ') || 'Lesson';
    if (kept && kept.music === music && kept.id) {
      return { key: key, id: String(kept.id), title: String(kept.title || title).slice(0, 60), music: music,
               rules: normalizeRules(kept.rules) || blankRules() };
    }
    return { key: key, id: newLessonId(title), title: title.slice(0, 60), music: music, rules: blankRules() };
  }
  function keepSetup() {
    if (!setup) return;
    const all = readJSON(SETUPS_KEY) || {};
    all[setup.key] = { id: setup.id, title: setup.title, music: setup.music, rules: setup.rules, at: Date.now() };
    if (!writeJSON(SETUPS_KEY, all)) toast('There was no room to save these choices — the browser storage is full', 5000);
  }

  function openLessonSheet() {
    if (state.lesson || PREVIEW) return;
    if (!state.songs[lead()] && !state.songs.ost) {
      toast('Put ' + APPS[lead()].a + ' or an ostinato on the stand first');
      return;
    }
    setup = loadSetup();
    $('lesson-link').value = '';
    $('lesson-status').textContent = '';
    $('lesson-name').value = setup.title;
    closeSheet(pairSheet);
    renderLessonSheet();
    openSheet(lessonSheet);
  }

  function setupSwitch(id, on, flip) {
    const b = $(id);
    b.classList.toggle('on', !!on);
    b.setAttribute('aria-checked', String(!!on));
    b.onclick = () => { flip(); keepSetup(); lessonLinkStale(); renderLessonSheet(); };
  }

  /* The link in the box is the setup as it was when it was made. */
  function lessonLinkStale() {
    if (!$('lesson-link').value) return;
    $('lesson-link').value = '';
    $('lesson-status').textContent = 'Changed — create the link again.';
    $('lesson-status').className = 'status-msg';
  }

  function renderLessonSheet() {
    if (!setup) return;
    const r = setup.rules;
    const top = lead(), topSong = state.songs[top], ost = state.songs.ost;
    const ostInfo = sides.ost.info, topInfo = sides[top].info;

    /* what always stays */
    const fixed = $('lesson-fixed');
    fixed.innerHTML = '';
    const say = text => { const li = document.createElement('li'); li.textContent = text; fixed.appendChild(li); };
    const names = [topSong && topSong.title, ost && ost.title].filter(Boolean).map(t => '“' + t + '”');
    say(names.join(' and ') + (names.length > 1 ? ' stay' : ' stays') + ' on the stand. Students cannot pick different music.');
    const meters = [];
    if (ost && ostInfo && ostInfo.meter) meters.push(meterText(ostInfo));
    if (topSong && topInfo && topInfo.meter && meters.indexOf(meterText(topInfo)) === -1) meters.push(meterText(topInfo));
    if (meters.length) say('The time signature stays ' + meters.join(' and ') + '.');
    say('Their changes are kept on their own computer, and the same link opens their work again.');

    /* the ostinato */
    $('lesson-ost-card').hidden = !ost;
    if (ost) {
      $('lesson-ost-name').textContent = ost.title || 'Ostinato';
      setupSwitch('lesson-sw-rhythms', r.ost.rhythms, () => { r.ost.rhythms = !r.ost.rhythms; });
      setupSwitch('lesson-sw-instruments', r.ost.instruments, () => { r.ost.instruments = !r.ost.instruments; });
      setupSwitch('lesson-sw-addbars', r.ost.addBars, () => { r.ost.addBars = !r.ost.addBars; });
      setupSwitch('lesson-sw-removebars', r.ost.removeBars, () => { r.ost.removeBars = !r.ost.removeBars; });
      // bars are rhythm: with the rhythms fixed there is no bar to add
      $('lesson-sw-addbars').hidden = $('lesson-sw-removebars').hidden = !r.ost.rhythms;
      $('lesson-max-bars-wrap').hidden = !(r.ost.rhythms && r.ost.addBars);
      $('lesson-max-tracks-wrap').hidden = !r.ost.instruments;
      $('lesson-limits').hidden = $('lesson-max-bars-wrap').hidden && $('lesson-max-tracks-wrap').hidden;
      $('lesson-max-bars').value = r.ost.maxMeasures || '';
      $('lesson-max-tracks').value = r.ost.maxTracks || '';
      const kind = r.ost.rhythms && r.ost.instruments ? 'Explore: the rhythms and the instruments are both theirs.'
        : r.ost.rhythms ? 'Write the parts: your instruments are fixed, and they write a rhythm for each.'
        : r.ost.instruments ? 'Orchestrate it: your rhythms are fixed, and they choose who plays them.'
        : 'Read and play: nothing in the ostinato changes.';
      $('lesson-ost-kind').textContent = kind;
    }

    /* the top: a poem can be opened or shut; a song is never edited here */
    $('lesson-poem-card').hidden = !(top === 'poem' && topSong);
    $('lesson-song-card').hidden = !(top === 'song' && topSong);
    if (top === 'poem' && topSong) {
      $('lesson-poem-name').textContent = topSong.title || 'Poem';
      setupSwitch('lesson-sw-poem', r.poem.edit, () => { r.poem.edit = !r.poem.edit; });
    }
    if (top === 'song' && topSong) $('lesson-song-name').textContent = topSong.title || 'Song';

    /* tempo */
    const mode = r.tempo.locked ? 'locked' : (r.tempo.min > BPM_MIN || r.tempo.max < BPM_MAX) ? 'range' : 'any';
    document.querySelectorAll('#lesson-tempo-seg .seg-btn').forEach(b => {
      const on = b.dataset.tempo === (setup.tempoMode || mode);
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const shown = setup.tempoMode || mode;
    $('lesson-tempo-range').hidden = shown !== 'range';
    if (shown === 'range') {
      if (document.activeElement !== $('lesson-tempo-min')) $('lesson-tempo-min').value = r.tempo.min;
      if (document.activeElement !== $('lesson-tempo-max')) $('lesson-tempo-max').value = r.tempo.max;
    }
    $('lesson-tempo-note').textContent = shown === 'locked'
      ? 'Held at ' + state.bpm + ' BPM, the tempo on the stand now. Students see it and cannot change it.'
      : shown === 'range' ? 'It starts at ' + clamp(state.bpm, r.tempo.min, r.tempo.max) + ' BPM. Students can move it inside this range.'
      : 'It starts at ' + state.bpm + ' BPM, the tempo on the stand now. Students can change it.';
  }

  $('pair-lesson-open').addEventListener('click', openLessonSheet);
  $('lesson-name').addEventListener('input', () => {
    if (!setup) return;
    setup.title = $('lesson-name').value.replace(/\s+/g, ' ').trim().slice(0, 60);
    $('lesson-name').classList.remove('input-error');
    keepSetup();
    lessonLinkStale();
  });
  document.querySelectorAll('#lesson-tempo-seg .seg-btn').forEach(b => {
    b.addEventListener('click', () => {
      if (!setup) return;
      const t = setup.rules.tempo, mode = b.dataset.tempo;
      setup.tempoMode = mode;
      t.locked = mode === 'locked';
      if (mode === 'any' || mode === 'locked') { t.min = BPM_MIN; t.max = BPM_MAX; }
      if (mode === 'range' && t.min === BPM_MIN && t.max === BPM_MAX) {
        // a sensible first range, around the tempo on the stand
        t.min = clamp(Math.round((state.bpm - 20) / 5) * 5, BPM_MIN, BPM_MAX);
        t.max = clamp(Math.round((state.bpm + 20) / 5) * 5, BPM_MIN, BPM_MAX);
      }
      keepSetup();
      lessonLinkStale();
      renderLessonSheet();
    });
  });
  ['min', 'max'].forEach(k => {
    const input = $('lesson-tempo-' + k);
    input.addEventListener('input', () => {
      if (!setup) return;
      const v = parseInt(input.value, 10);
      if (isNaN(v) || v < BPM_MIN || v > BPM_MAX) return;
      setup.rules.tempo[k] = v;
      keepSetup();
      lessonLinkStale();
      renderLessonSheet();
    });
    input.addEventListener('blur', () => {
      if (!setup) return;
      const t = setup.rules.tempo;
      if (t.min > t.max) { const x = t.min; t.min = t.max; t.max = x; keepSetup(); }
      input.value = t[k];
      renderLessonSheet();
    });
  });
  [['lesson-max-bars', 'maxMeasures', 16], ['lesson-max-tracks', 'maxTracks', 10]].forEach(([id, key, most]) => {
    $(id).addEventListener('input', () => {
      if (!setup) return;
      const v = parseInt($(id).value, 10);
      setup.rules.ost[key] = isNaN(v) || v < 1 ? null : Math.min(most, v);
      keepSetup();
      lessonLinkStale();
    });
  });

  /* The lesson link: the arrangement as it stands, and the rules. A
     locked tempo is locked where it is now; switches for a card that is
     not showing (bars under fixed rhythms, a poem that is not there) go
     out as their open selves, so they say nothing. */
  function makeLessonLink() {
    if (!setup) return null;
    if (!state.songs[lead()] && !state.songs.ost) {
      toast('Put ' + APPS[lead()].a + ' or an ostinato on the stand first');
      return null;
    }
    const title = setup.title || state.name || standTitles().join(' + ') || 'Lesson';
    flushSession();
    const rules = normalizeRules(setup.rules) || blankRules();
    if (rules.tempo.locked) rules.tempo.min = rules.tempo.max = state.bpm;
    if (!rules.ost.rhythms) { rules.ost.addBars = rules.ost.removeBars = true; rules.ost.maxMeasures = null; }
    if (!rules.ost.rhythms || !rules.ost.addBars) rules.ost.maxMeasures = null;
    if (!rules.ost.instruments) rules.ost.maxTracks = null;
    const settings = settingsRecord();
    settings.bpm = clamp(settings.bpm, rules.tempo.min, rules.tempo.max);
    const payload = {
      stand: 1,
      title: title,
      lesson: { id: setup.id, title: title, edit: anythingEditable(rules), rules: rules },
      poem: null, song: null,
      ost: songPayload('ost'),
      settings: settings,
      views: clone(state.views)
    };
    payload[lead()] = songPayload(lead());
    const base = window.location.origin + window.location.pathname;
    return packLink(payload).then(packed => base + '#pair=' + packed);
  }

  $('lesson-make').addEventListener('click', () => {
    const link = makeLessonLink();
    if (!link) return;
    $('lesson-link').value = '';
    link.then(address => { $('lesson-link').value = address; });
    copyTextLater(link).then(ok => {
      $('lesson-status').textContent = ok ? 'Lesson link copied to your clipboard.' : 'Select the link and copy it.';
      $('lesson-status').className = 'status-msg ' + (ok ? 'ok' : '');
      if (!ok) { $('lesson-link').focus(); $('lesson-link').select(); }
    });
  });
  $('lesson-copy').addEventListener('click', () => {
    const v = $('lesson-link').value;
    if (!v) return;
    copyText(v).then(ok => {
      $('lesson-status').textContent = ok ? 'Lesson link copied to your clipboard.' : 'Select the link and copy it.';
      $('lesson-status').className = 'status-msg ' + (ok ? 'ok' : '');
    });
  });
  /* As a student would get it, in a tab of its own — the tab is opened
     in the click (a tab opened later is a pop-up, and is blocked) and
     sent to the link once the link is packed. */
  $('lesson-try').addEventListener('click', () => {
    const link = makeLessonLink();
    if (!link) return;
    const tab = window.open('about:blank', '_blank');
    link.then(address => {
      if (tab) tab.location.href = address + '&try=1';       // (nothing done there is stored: index.html)
      else { $('lesson-link').value = address; $('lesson-status').textContent = 'Your browser blocked the new tab — open this link yourself.'; }
    });
  });

  /* ---- Share & backup ---- */

  function openShareSheet() {
    $('share-link').value = '';
    $('share-status').textContent = '';
    $('import-status').textContent = '';
    $('reset-status').textContent = '';
    $('share-desc').textContent = !state.pairingId
      ? 'Both scores travel inside the link, with the tempo, intro and sound settings, so it works for anyone. A link from the sandbox lands in their sandbox.'
      : 'Both scores travel inside the link, with the tempo, intro and sound settings, so it works for anyone. It arrives as a shared arrangement, and opening it again never makes a second copy.';
    renderExportList();
    closeSheet(pairSheet);
    openSheet(shareSheet);
  }

  $('share-make').addEventListener('click', () => {
    const link = makeShareLink();
    if (!link) return;
    $('share-link').value = '';
    link.then(address => { $('share-link').value = address; });
    copyTextLater(link).then(ok => {
      $('share-status').textContent = ok ? 'Link copied to your clipboard.' : 'Select the link and copy it.';
      $('share-status').className = 'status-msg ' + (ok ? 'ok' : '');
      if (!ok) { $('share-link').focus(); $('share-link').select(); }
    });
  });
  $('share-copy').addEventListener('click', () => {
    const v = $('share-link').value;
    if (!v) return;
    copyText(v).then(ok => {
      $('share-status').textContent = ok ? 'Link copied to your clipboard.' : 'Select the link and copy it.';
      $('share-status').className = 'status-msg ' + (ok ? 'ok' : '');
    });
  });

  function renderExportList() {
    const lib = readLibrary();
    const box = $('export-list');
    box.innerHTML = '';
    const ids = Object.keys(lib).filter(id => !isReserved(id))
      .sort((a, b) => String(lib[a].title).localeCompare(String(lib[b].title)));
    if (!ids.length) {
      box.innerHTML = '<div class="lib-sub" style="padding:10px">Nothing saved yet.</div>';
      return;
    }
    ids.forEach(id => {
      const label = document.createElement('label');
      label.className = 'export-item';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = id;
      cb.checked = true;
      const title = document.createElement('span');
      title.textContent = lib[id].title;
      const sub = document.createElement('span');
      sub.className = 'lib-sub';
      sub.textContent = lib[id].received ? (lib[id].book || 'Shared') : '';
      label.append(cb, title, sub);
      box.appendChild(label);
    });
  }

  $('export-all').addEventListener('click', () => { $('export-list').querySelectorAll('input').forEach(i => { i.checked = true; }); });
  $('export-none').addEventListener('click', () => { $('export-list').querySelectorAll('input').forEach(i => { i.checked = false; }); });

  /* A backup is an EVM bundle — the same envelopes the Librarian writes,
     one per pairing — so it is already the shape the Teacher Library
     takes. A backup is yours: each envelope says whether it was shared,
     so it comes back the way it went. Library-linked songs keep their
     link and their copy: restored here they open live, restored anywhere
     else they open from the copy. */
  $('export-go').addEventListener('click', () => {
    flushSession();
    const lib = readLibrary();
    const ids = [...$('export-list').querySelectorAll('input:checked')].map(i => i.value).filter(id => lib[id]);
    if (!ids.length) { toast('Tick at least one arrangement'); return; }
    /* What is on the stand goes along as it is on the screen, saved or not
       (2027-01-01, bug 26). A shared one stays as it was sent, so the
       changes go beside it, as a copy of the person's own. */
    const now = Date.now(), open = state.pairingId;
    const records = ids.map(id => lib[id]);
    let withChanges = false;
    if (ids.indexOf(open) !== -1 && hasUnsavedChanges()) {
      withChanges = true;
      if (state.shared) {
        records.push(Object.assign(workingRecord(), { id: EVM.newId('pair'), title: lib[open].title.slice(0, 53) + ' (copy)',
          isCustom: true, createdAt: now, updatedAt: now, derivedFrom: open }));
      } else records[ids.indexOf(open)] = Object.assign(standRecord(lib[open]), { updatedAt: now });
    }
    const items = records.map(rec => {
      const env = EVM.toEnvelope(rec, { app: APP_SLUG, kind: 'pairing' });
      env.received = !!rec.received;
      return env;
    });
    const bundle = { format: 'evm-bundle', formatVersion: EVM.FORMAT_VERSION, app: APP_SLUG,
                     exportedAt: new Date().toISOString(), items: items };
    const name = ($('export-name').value.trim() || 'my-arrangements').replace(/[\\/:*?"<>|]+/g, '-');
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast((ids.length === 1 ? 'Downloaded 1 arrangement' : 'Downloaded ' + ids.length + ' arrangements')
      + (!withChanges ? '' : state.shared ? ', and a copy with your changes' : ', with the changes on your screen'), withChanges ? 5000 : 0);
  });

  $('import-btn').addEventListener('click', () => $('import-file').click());
  $('import-file').addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const status = $('import-status');
    const reader = new FileReader();
    reader.onload = () => {
      let json = null;
      try { json = JSON.parse(String(reader.result)); } catch (err) { json = null; }
      const items = json ? EVM.readItems(json, {
        app: APP_SLUG, looksLike: v => !!(v && typeof v === 'object' && v.songs)
      }) : [];
      if (!items.length) {
        status.textContent = items.otherApp
          ? 'That file is for another app — there are no arrangements in it.'
          : 'No arrangements were found in that file.';
        status.className = 'status-msg error';
        return;
      }
      flushSession();
      const lib = readLibrary();
      const count = { added: 0, updated: 0, same: 0 }, fresh = [];
      items.forEach(item => {
        const id = item.id && !isReserved(String(item.id)) ? String(item.id) : null;
        const incoming = normalizePairing(item, id || 'incoming');
        if (!incoming) return;
        if (!id) delete incoming.id;
        const r = EVM.file(lib, incoming, fileOpts(false));
        if (r.action === 'added' || r.action === 'updated') fresh.push(r.id);
        if (r.action === 'added') count.added++;
        else if (r.action === 'updated') count.updated++;
        else if (r.action !== 'blank') count.same++;
      });
      // all of it or none: a file half restored would be hard to put right
      const kept = fresh.length ? keep(lib, fresh, false) : true;
      if (!kept) {
        status.textContent = 'There was no room for these arrangements — the browser storage is full. Nothing from the file was stored. To make room, delete something from your library.';
        status.className = 'status-msg error';
        return;
      }
      if (fresh.length) closeNotice('refused');
      /* A newer version of the one on the stand: show it, or the next save
         would put the old one back (bug 10). Changes on the stand stay. */
      catchUp('backup');
      const bits = [];
      if (count.added) bits.push(count.added + ' added');
      if (count.updated) bits.push(count.updated + ' updated');
      if (count.same) bits.push(count.same + ' already here');
      status.textContent = (bits.length ? 'Done: ' + bits.join(', ') + '.' : 'Nothing to add.')
        + (kept === 'held' ? ' ' + notKeptWords() : '');
      if (kept === 'held') sayHeld();
      status.className = 'status-msg ok';
      renderExportList();
    };
    reader.readAsText(file);
  });

  $('reset-btn').addEventListener('click', () => {
    if (!confirm('Delete every arrangement you have saved, and clear the sandbox?\n\n'
      + 'The poems, songs and ostinatos in Rhythm Poetry, Song Writer and Ostinato Builder are not touched. This cannot be undone.')) return;
    Object.keys(held.lib).forEach(dropHeld);
    keep({}, null);
    openSandbox({ noFlush: true });
    flushSession();
    renderExportList();
    $('reset-status').textContent = 'Every arrangement has been deleted.';
    $('reset-status').className = 'status-msg ok';
  });

  /* ---- the Teacher Library ----
     The shelf (lib/evm-shelf.js, shared with every app) takes a book out,
     keeps it in step with the Teacher Library on every visit, and puts it
     back; this adapter is all the stand hands it. The books a student has
     out are one list for the whole site, so a book taken out in Rhythm
     Poetry is out here too, and its pairings arrive the next time the
     stand opens.

     A published pairing carries its poem and its ostinato whole (the
     Librarian freezes them into copies when it publishes), so one file is
     everything a student needs: nothing is looked up in their own
     Rhythm Poetry or Ostinato Builder. The stand writes only its own
     pairings here — unlike the apps in its panes, it may have a shelf. */
  let shelfConnected = false;

  function connectShelf() {
    if (!window.EVMShelf) return false;
    EVMShelf.init({
      app: APP_SLUG,
      disabled: false,
      load: shelfLoad,
      save: shelfSave,
      incoming: rec => normalizePairing(rec, rec.id || 'incoming'),
      key: pairingKey,
      changed: shelfChanged,
      openSong: id => {
        if (!okToLeave('opens the other arrangement')) return;
        openPairingRecord(id);
        closeSheet(pairSheet);
      },
      words: 'arrangements'
    });
    shelfConnected = true;
    EVMShelf.sync();
    return true;
  }

  /* The shelf reads the library, waits on the network for the books, then
     writes the whole library it had read. What was saved, renamed or
     deleted meanwhile would go back, so only what the shelf did to the
     books' arrangements is put on the library as it is by then. */
  const shelfReads = new WeakMap();
  const isShelfRec = rec => !!(rec && rec.received && rec.book);
  let shelfKept = true;
  function shelfLoad() {
    const lib = readLibrary(), then = {};
    Object.keys(lib).forEach(id => { then[id] = JSON.stringify(lib[id]); });
    shelfReads.set(lib, then);
    return lib;
  }
  function shelfSave(lib) {
    const then = shelfReads.get(lib) || {}, now = readLibrary(), fresh = [];
    Object.keys(then).forEach(id => { if (!lib[id] && isShelfRec(now[id])) { delete now[id]; dropHeld(id); } });
    Object.keys(lib).forEach(id => {
      if (isShelfRec(lib[id]) && JSON.stringify(lib[id]) !== then[id]) { now[id] = lib[id]; fresh.push(id); }
    });
    shelfKept = !!keep(now, fresh, false);
    if (!shelfKept) toast('There was no room for the arrangements from your books — the browser storage is full', 7000);
  }

  /* After the shelf filed or removed pairings: move off one that left,
     show a newer version of the one on the stand, and redraw. */
  function shelfChanged(summary) {
    const told = catchUp('shelf');
    if (pairSheet.classList.contains('open')) renderPairList();
    refreshLibraryChrome();
    if (told || !shelfKept) return;
    const n = summary.added.length, up = summary.updated.length, gone = summary.removed.length;
    if (n) toast(n === 1 ? 'An arrangement from your books is in your library' : n + ' arrangements from your books are in your library');
    else if (up) toast(up === 1 ? 'Your teacher updated an arrangement in your books' : 'Your teacher updated ' + up + ' arrangements in your books');
    else if (gone) toast(gone === 1 ? 'An arrangement from your books left your library' : gone + ' arrangements from your books left your library');
  }

  $('shelf-btn').addEventListener('click', () => {
    if (!shelfConnected) { toast('The Teacher Library could not be loaded'); return; }
    closeSheet(pairSheet);
    EVMShelf.openSheet();
  });

  /* Another tab wrote the library (ANOTHER TAB). What it wrote over is seen
     to at once; catching up waits a moment, or something this tab wrote in
     answer could land on top of the next thing the other one writes. */
  let catchUpTimer = null;
  if (!PREVIEW && !TRY) window.addEventListener('storage', e => {
    if (e.key !== null && e.key !== PAIRINGS_KEY) return;
    putBack();
    if (baseKey && Date.now() - savedHereAt < SAVE_MS) {
      const rec = storedRec(state.pairingId || SANDBOX_ID);
      if (rec && changedElsewhere(rec)) overwritten = true;
    }
    clearTimeout(catchUpTimer);
    catchUpTimer = setTimeout(catchUp, 150);
    refreshOpenList();
    refreshLibraryChrome();
  });

  /* navigator.clipboard is missing outright on plain http, so the throw
     has to land inside the try. */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (e2) {
        return false;
      }
    }
  }

  /* The same, for a short link still being packed: the clipboard is asked
     inside the click, with the text to follow, because Safari refuses a
     copy made after the click is over. Where that is not possible, the
     text is copied once it is ready. */
  async function copyTextLater(promisedText) {
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      try {
        const blob = promisedText.then(text => new Blob([text], { type: 'text/plain' }));
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
        return true;
      } catch (e) { /* fall through to the plain copy */ }
    }
    return copyText(await promisedText);
  }


  /* ==================================================================
     PRESENT MODE
     ================================================================== */

  let presenting = false;

  function setPresent(on) {
    presenting = !!on;
    /* Present mode is the two scores and nothing else, and the way back
       out of editing is in the bar it hides. Showing and editing are two
       different jobs anyway. */
    if (presenting) setEditing(false);
    document.body.classList.toggle('present', presenting);
    closePopovers();
    if (presenting && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!presenting && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    requestAnimationFrame(() => { applySplit(); scheduleSplit(); });
  }

  $('edit-btn').addEventListener('click', () => setEditing(!state.editing));

  /* The Edit switch in the View popover, and the flag on the View button
     that says editing is on while the popover is closed. */
  function syncEditSwitch() {
    const sw = $('edit-btn');
    sw.classList.toggle('on', state.editing);
    sw.setAttribute('aria-checked', String(state.editing));
    $('view-btn').title = state.editing
      ? 'View — editing is on: the scores answer the pointer'
      : 'View — how the stand is laid out, and editing';
  }

  /* Two taps to undo a piece of work: the first turns the chip into the
     question, the way the pairing list's delete does. (A song is never
     edited here, so its chip never shows; it is wired all the same.) */
  ALL_SIDES.forEach(side => {
    const chip = $(side + '-edited');
    chip.addEventListener('click', () => {
      const song = state.songs[side];
      if (!song || !song.origin) return;
      if (!chip.classList.contains('confirm')) {
        chip.classList.add('confirm');
        chip.textContent = 'Undo my changes?';
        setTimeout(() => { if (chip.isConnected) refreshHeads(); }, 3000);
        return;
      }
      revertSide(side);
    });
  });

  $('present-btn').addEventListener('click', () => setPresent(true));
  $('present-exit').addEventListener('click', () => setPresent(false));
  /* Leaving full screen with the browser's own Esc leaves present mode too. */
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && presenting) setPresent(false);
  });


  /* ==================================================================
     KEYS
     Also called by the frames, which pass their keys up — Space starts
     the Music Stand wherever focus happens to be.
     ================================================================== */

  function isSpace(k) { return k.code === 'Space' || k.key === ' ' || k.key === 'Spacebar'; }

  function handleKey(k) {
    if (isSpace(k)) {
      togglePlayback();
      return;
    }
    // 1–4: a Looped ostinato's sections, as its buttons
    if (/^[1-4]$/.test(k.key || '') && !k.metaKey && !k.ctrlKey && !k.altKey
        && !openSheetEl() && ostLooped(state.songs.ost ? sides.ost.info : null)) {
      if (k.preventDefault) k.preventDefault();
      chooseOstSection(Number(k.key) - 1);
      return;
    }
    if (k.key === 'Escape') {
      const sheet = openSheetEl();
      if (sheet) closeSheet(sheet);
      else if (openPop) closePopovers();
      else if (presenting) setPresent(false);
      else if (PREVIEW) {
        // the Inbox's view (or My Work): Esc goes back to the list, as in the apps' previews
        if (isPlaying()) stopPlayback();
        try { if (window.parent.ClassroomViewer) window.parent.ClassroomViewer.back(); } catch (e) { /* fine */ }
      }
      else if (isPlaying()) stopPlayback();
    }
  }

  document.addEventListener('keydown', e => {
    const t = e.target;
    const inField = t && t.matches && t.matches('input, textarea');
    if (inField) {
      if (e.key === 'Escape') t.blur();
      return;
    }
    if (isSpace(e) && t && t.matches && t.matches('button, [role="button"]')) {
      /* Space on a focused button presses it; only take it for play when
         the button is the play button itself or nothing is focused. */
      if (t.id !== 'play-btn') return;
    }
    if (isSpace(e)) e.preventDefault();
    handleKey(e);
  });

  $('play-btn').addEventListener('click', e => {
    e.preventDefault();
    togglePlayback();
  });
  /* A mouse click on Play leaves it focused, and Space would then press
     it a second time on keyup; clicking should not keep the focus. */
  $('play-btn').addEventListener('mouseup', () => $('play-btn').blur());


  /* ==================================================================
     TOAST
     ================================================================== */

  const toastEl = $('toast');
  let toastTimer = null;
  function toast(message, ms) {        // `ms`: longer for one that must not be missed
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms || 2600);
  }

  /* A message that must be read (2027-01-01, as in the other apps): it
     stays until it is closed, or is no longer true (closeNotice(about)).
     The latest is the one shown, and the one before it is back when that
     goes. `about`: an arrangement's id, the sandbox's, 'refused' (New, Save
     as… or Rename had no room), 'held' (only this tab has it) or 'link' (a
     link that could not be read). */
  const noticeEl = $('notice');
  let notices = [];
  function notice(message, about) {
    notices = notices.filter(n => n.about !== about);
    notices.push({ text: message, about: about });
    showNotice();
  }
  function closeNotice(about) {
    if (about === undefined) notices.pop();
    else notices = notices.filter(n => n.about !== about);
    showNotice();
  }
  function showNotice() {
    const last = notices[notices.length - 1];
    noticeEl.hidden = !last;
    if (!last) { document.body.style.removeProperty('--notice-h'); return; }
    $('notice-text').textContent = last.text;
    document.body.style.setProperty('--notice-h', (noticeEl.offsetHeight + 10) + 'px');
  }
  // something else is on the stand now
  function noticesLeftBehind() {
    notices = notices.filter(n => n.about === 'held' || n.about === state.pairingId || n.about === SANDBOX_ID);
    showNotice();
  }
  $('notice-close').addEventListener('click', () => closeNotice());


  /* ==================================================================
     GO
     ================================================================== */

  function syncAll() {
    applyLead();
    bpmValue.textContent = String(state.bpm);
    syncSequence();
    syncViewPops();
    renderMixer();
    refreshHeads();
    applyVolumes();
    applyArrangement();
  }

  /* A pairing link wins over the last session: following a link is a
     deliberate act. Either way the songs are queued, and each opens the
     moment its frame is ready. */
  const session = PREVIEW ? null : tabSession || readJSON(SESSION_KEY);
  if (session) {
    adoptSettings(session);
    adoptLayout(session.layout);
    adoptViews(session.views);
    // what was on top: said since 2026-12-02; a session from before had a poem there
    const ss = session.songs || {};
    state.lead = ss.song && (ss.song.data || ss.song.id) ? 'song' : isLead(session.lead) ? session.lead : 'poem';
  }

  /* Before the frames are booted, so each connects already knowing. */
  if (session && session.editing === true) {
    state.editing = true;
    document.body.classList.add('editing');
    syncEditSwitch();
  }

  let linkPair = null, badLink = false;
  try {
    // #pair= (links since 2026-09-28), or ?pair= (links made before)
    const inHash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const params = inHash.has('pair') ? inHash : new URLSearchParams(window.location.search);
    if (params.has('pair')) {
      // the one wait in starting up, and why the function around all this is async
      linkPair = await readLinkData(params.get('pair'));
      setAddress(window.location.pathname + (TRY ? '#try=1' : ''));
      if (!linkHasMusic(linkPair)) { linkPair = null; badLink = true; }
    }
  } catch (e) {}

  /* Pairings saved before they were items (title, savedAt, songs,
     settings) are given an id, dates and isCustom, once, so the
     Librarian and a backup find the same shape in every record. */
  (function upgradeLibrary() {
    const raw = readJSON(PAIRINGS_KEY);
    if (!raw || typeof raw !== 'object') return;
    const old = Object.keys(raw).some(id => raw[id] && (!raw[id].id || !raw[id].updatedAt));
    if (old && !Object.keys(held.lib).length) writeLibrary(readLibrary());
  })();

  /* Before there was a sandbox, what was on the stand with no pairing
     open lived only in the session. It becomes the sandbox, once — before
     a link followed on this very visit can put something else on the
     stand. */
  (function sandboxFromOldSession() {
    if (!session || session.pairingId || !session.songs || PREVIEW) return;
    const lib = readLibrary();
    if (lib[SANDBOX_ID]) return;
    const songs = { poem: cleanSong(session.songs.poem), song: cleanSong(session.songs.song), ost: cleanSong(session.songs.ost) };
    if (!songs.poem && !songs.song && !songs.ost) return;
    const now = Date.now();
    lib[SANDBOX_ID] = { id: SANDBOX_ID, title: SANDBOX_TITLE, isCustom: true, createdAt: now, updatedAt: now,
                        songs: songs, settings: settingsRecord(), views: clone(state.views) };
    keep(lib, SANDBOX_ID, true);
  })();

  /* An arrangement link pasted into the address bar of the stand already
     open changes only the hash, which loads nothing: start again, so it is
     read. First it is looked at here, so a link that cannot be read changes
     nothing, and one that would leave changes behind asks (a lesson leaves
     nothing behind: openLessonLink). To stay, the address goes back. */
  const BAD_LINK = 'That link could not be read — it may have been cut short on the way. Ask for it to be sent again.';
  window.addEventListener('hashchange', async e => {
    const raw = new URLSearchParams(window.location.hash.replace(/^#/, '')).get('pair');
    if (!raw) return;
    const back = () => setAddress(e.oldURL);
    const data = await readLinkData(raw);
    if (!linkHasMusic(data)) { back(); notice(BAD_LINK, 'link'); return; }
    flushSession();
    if (lessonIdOf(data)) {
      if (hasUnsavedChanges() && !keptForNextTime() && !okToLeave('opens the lesson')) { back(); return; }
    } else {
      if (!okToLeave('opens the link')) { back(); return; }
      // left behind on purpose, so they need not be waiting there any more
      const there = readJSON(SESSION_KEY);
      if (there && there.unsaved && there.page === PAGE) writeJSON(SESSION_KEY, Object.assign(there, { unsaved: false }));
    }
    leavingAnyway = heldSafe;        // (what only this tab holds comes through a reload; if it cannot, the browser asks)
    window.location.reload();
  });

  /* ---- what was on the stand last time ----
     With nothing unsaved it is simply opened again, as it is stored now: it
     may be newer. Unsaved changes come back as they were, beside what was
     stored when they were made, so saving them never writes over something
     newer. Auto-save comes back with a reload of the tab, not with a new
     visit (as in the other apps). */
  function openLastTime() {
    const s = session, lib = readLibrary();
    let id = s && s.pairingId ? String(s.pairingId) : null;
    /* Until 2027 a lesson wrote itself down here (bug 2). Its work is in the
       library; the stand is the person's own again. */
    if (id && /^lesson_/.test(id) && !(s.v >= 3)) { id = null; setEditing(false); }
    if (!id) return openSandbox({ noFlush: true, still: true });

    const rec = lib[id] || null, mine = {};
    ALL_SIDES.forEach(side => { mine[side] = cleanSong(s.songs && s.songs[side]); });
    let unsaved = !!s.unsaved;
    if (!(s.v >= 3)) {
      /* A session from before: it does not say. What only the apps have
         tidied since is not a change (WHAT COUNTS AS A CHANGE). */
      if (rec) ALL_SIDES.forEach(side => {
        const a = mine[side], b = rec.songs[side];
        if (a && b && !a.edited && !b.edited && a.src === 'data' && b.src === 'data' && a.title === b.title) mine[side] = clone(b);
      });
      unsaved = s.autoSave !== true
        && (!rec || !samePrints(printsOf(mine, fullSettings(s), null), printsOf(rec.songs, fullSettings(rec.settings), null)));
    }
    const saving = s === tabSession && s.autoSave === true;
    if (!unsaved) {
      if (rec) return openPairingRecord(id, { noFlush: true, quiet: true, still: true, autoSave: saving, views: s.views });
      openSandbox({ noFlush: true, still: true });
      toast(quoted(s.name || 'The arrangement you had open') + ' is no longer in your library, so this is your sandbox.', 7000);
      return true;
    }

    state.pairingId = id;
    state.name = rec ? rec.title : (s.name || 'Untitled arrangement');
    state.shared = !!(rec && rec.received);
    state.book = state.shared && rec.book ? String(rec.book) : '';
    state.autoSave = saving && !state.shared;
    Object.assign(state, fullSettings(s));
    savedPrint = s.saved && typeof s.saved === 'object' ? clone(s.saved)
      : printsOf(rec && rec.songs, fullSettings(rec && rec.settings), state.views);
    baseKey = typeof s.base === 'string' ? s.base : rec ? recKey(rec) : 'gone';
    onStand().forEach(side => {
      if (mine[side]) loadInto(side, mine[side], { keepTempo: true, keepMutes: true, quiet: true, keepLead: true });
    });
    // this page looks after them now
    if (s.v >= 3 && s !== tabSession) writeJSON(SESSION_KEY, Object.assign({}, s, { page: PAGE }));
    else sessionDirty = true;
    setTimeout(catchUp, 600);
    return true;
  }

  if (PREVIEW) {
    /* the Inbox's view: an empty stand until MusicStandPreview.openLink */
  } else {
    const inLesson = linkPair ? null : lessonOfThisTab();
    if (linkPair && openLinkPairing(linkPair, { boot: true })) { /* a link followed wins over the last session */ }
    else if (inLesson) reopenLesson(inLesson);      // a reload inside a lesson: still the lesson
    else openLastTime();
    if (badLink) notice(BAD_LINK, 'link');
    else if (BLOCKED && !state.lesson && !saidOnlyHere.held) sayHeld();
  }

  if (!PREVIEW && !TRY) connectShelf();
  syncAll();
  document.body.classList.add('booting');
  setTimeout(endBooting, 3000);        // never leave the scores hidden
  // the two on the stand; the other top side's app loads the first time it is wanted
  // (the Inbox's view loads only what the work it is given needs)
  if (!PREVIEW) onStand().forEach(bootFrame);
})();
