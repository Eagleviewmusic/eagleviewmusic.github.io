/* ==========================================================================
   Song Writer — embed.js
   --------------------------------------------------------------------------
   The first script on the page, so nothing after it ever sees the real
   localStorage when it is swapped here. It is swapped in two cases; on any
   other page it stays as it is. It also says, for js/library.js, whether
   this page sits inside someone else's site (EMBEDDED ELSEWHERE, below).

   INSIDE THE RECORDING STUDIO (?embed=studio)

   The Recording Studio (../Recording Studio/, README "Bringing songs in")
   opens this app in a hidden frame to turn a song into notes
   (js/studio-bridge.js). There the app is a guest: it may read its
   library and settings, but nothing it does may write them — opening a
   song for the studio must not change which song is open the next time
   Song Writer is opened on its own, let alone overwrite one.

   Ostinato Builder's guard for the Music Stand, copied (the block at the
   top of Ostinato Builder 2.0/script.js): rather than guard every write,
   localStorage itself is swapped for a layer that reads through to the
   real thing and keeps every write in memory.

   INSIDE THE LIBRARY'S PREVIEW (?embed=preview, 2026-11-11)

   The Library's Preview window (js/library-boxes.js) shows a song in a
   small floating window by opening this app in a frame there, in Present
   mode, locked (js/preview-frame.js). The same guest rules as the studio's
   frame — it reads the library and writes nothing — so the same layer, and
   window.EVM_STUDIO_EMBED is set as there (no shelf, no lessons, no "Leave
   site?"). window.EVM_PREVIEW says which of the two it is, and the page
   gets html.preview-embed before anything is drawn.

   IN THE MUSIC STAND (?embed=music-stand, 2026-12-02)

   The Music Stand (../Music Stand/, README "The bridge") shows a song in
   its top pane, beside an ostinato, and plays both on one clock
   (js/stand-bridge.js). The same guest rules again — it reads the
   library and writes nothing — so the same layer, and EVM_STUDIO_EMBED
   is set as for the studio. window.EVM_MUSIC_STAND says it is the stand,
   and the page gets html.stand-embed before anything is drawn.

   One thing more: THE STAND'S CLOCK. The stand owns the only
   AudioContext and every pane plays into it (README "Timing"). This
   app's sound engine (lib/audio.js, the Virtual Keyboard's, shared by
   many apps) makes its own context the first time it is woken, with
   `new AudioContext()`. So inside the stand that constructor is swapped
   for one that hands back the stand's context instead, seen through a
   view whose `destination` is the pane's own output (EVM_STAND_AUDIO,
   filled in by js/stand-bridge.js attachAudio). The shared engine is not
   touched, and outside the stand none of this happens.

   WHEN THE BROWSER REFUSES STORAGE (2026-11-04, the user's report)

   A page embedded in another site (a Google Site) can be refused storage
   altogether: touching localStorage throws, as it does where third-party
   storage is blocked, or in a sandboxed frame. The app kept its songs only
   there, so a song link was filed into a library that forgot it at once,
   and the sandbox too: the app ran with an empty page ("Library · Untitled")
   and the song could not be opened. So the same layer goes in: everything
   works for as long as the page is open, and js/library.js says so when
   there is something to keep. Storage that is only FULL still reads, and
   is not swapped (js/library.js saveStoredLibrary holds on to that case).

   EMBEDDED ELSEWHERE (2026-11-04, the user)

   window.EVM_EMBEDDED_ELSEWHERE: a frame whose top page is another site's,
   a Google Site. There a song link is opened to be read, on every visit,
   lesson after lesson, so js/library.js keeps nothing of it. A frame inside
   our own site (the Recording Studio's) is not this: the browser lets it
   read the top page's address, and only then.
   ========================================================================== */
(function () {
  window.EVM_EMBEDDED_ELSEWHERE = (function () {
    if (window.self === window.top) return false;
    try { void window.top.location.origin; return false; }   // readable: the top page is ours
    catch (e) { return true; }                               // another site's: the browser will not say
  })();

  function refused() {
    try {
      const s = window.localStorage;                    // a refused page throws here
      if (!s) return true;
      s.setItem('evm_storage_probe', '1');
      s.removeItem('evm_storage_probe');
      return false;
    } catch (e) {
      return !/quota/i.test((e && e.name) || '');       // full: it can still be read
    }
  }

  let embedded = false, preview = false, stand = false;
  try {
    const as = new URLSearchParams(window.location.search).get('embed');
    embedded = (as === 'studio' || as === 'preview' || as === 'music-stand') && window.parent !== window;
    preview = embedded && as === 'preview';
    stand = embedded && as === 'music-stand';
  } catch (e) {}
  const refusedNow = !embedded && refused();
  if (!embedded && !refusedNow) return;

  let real = null;
  if (embedded) { try { real = window.localStorage; } catch (e) {} }    // storage blocked: everything stays in memory
  const writes = new Map();             // key -> value, or null once removed
  const layer = {
    getItem(k) {
      k = String(k);
      if (writes.has(k)) return writes.get(k);
      try { return real ? real.getItem(k) : null; } catch (e) { return null; }
    },
    setItem(k, v) { writes.set(String(k), String(v)); },
    removeItem(k) { writes.set(String(k), null); },
    clear() { writes.clear(); },
    key(i) { try { return real ? real.key(i) : null; } catch (e) { return null; } },
    get length() { try { return real ? real.length : 0; } catch (e) { return 0; } }
  };
  try {
    Object.defineProperty(window, 'localStorage', { value: layer, configurable: true });
  } catch (e) {}

  /* If the swap did not take, this is not a safe guest: run as the plain
     app, and the studio finds no bridge (SongWriterStudio) and says so. */
  if (window.localStorage !== layer) return;
  if (refusedNow) { window.EVM_STORAGE_MEMORY = true; return; }
  window.EVM_STUDIO_EMBED = {
    /* Drop what this frame wrote for a key, so the next read is the real,
       current value — the studio's song picker wants the live library. */
    forget(k) { writes.delete(String(k)); }
  };
  if (preview) {
    window.EVM_PREVIEW = true;
    document.documentElement.classList.add('preview-embed');
  }
  if (stand) {
    window.EVM_MUSIC_STAND = true;
    document.documentElement.classList.add('stand-embed');
    /* THE STAND'S CLOCK (above). `view` is the stand's context as this pane
       sees it, set by attachAudio; `need` asks the stand for it, should the
       engine wake before the stand has handed it over (it never should —
       nothing in a pane is pressed — but a context of the pane's own would
       play outside the stand's mixer and clock for good). */
    const Real = window.AudioContext || window.webkitAudioContext;
    const A = window.EVM_STAND_AUDIO = { view: null, need: null };
    function StandAudioContext(opts) {
      if (!A.view && typeof A.need === 'function') { try { A.need(); } catch (e) {} }
      if (A.view) return A.view;
      return new Real(opts);
    }
    if (Real) {
      window.AudioContext = StandAudioContext;
      if (window.webkitAudioContext) window.webkitAudioContext = StandAudioContext;
    }

    /* NOTHING IS PRESSED IN THE PANE: a song there is shown and played,
       never changed (js/stand-bridge.js). Set up here, before any of the
       app's own listeners, so none of them hears a press first. As in
       Ostinato Builder's pane, only a click's own action is cancelled, so
       a scrollbar still drags; a wheel and a finger still scroll. Keys go
       up to the stand (Space plays from anywhere).
       THE ONE EXCEPTION (2026-12-06, the user: "I want to be able to turn
       off the visuals of the chords by pressing that button"): the tabs
       over the song (#part-strip — Chords, Part 1, Part 2 …) answer a
       press. They change what is shown, never the song. */
    const swallow = e => {
      if (e.target && e.target.closest && e.target.closest('#part-strip')) return;
      e.stopImmediatePropagation();
      if (e.type === 'click' || e.type === 'dblclick' || e.type === 'contextmenu') e.preventDefault();
    };
    ['click', 'dblclick', 'contextmenu', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend']
      .forEach(type => window.addEventListener(type, swallow, { capture: true, passive: false }));
    ['keydown', 'keyup', 'keypress'].forEach(type => window.addEventListener(type, e => {
      e.stopImmediatePropagation();
      const bridge = window.MusicStandBridge;
      if (type !== 'keydown' || !bridge || typeof bridge.onHostKey !== 'function') return;
      if (e.code === 'Space' || e.key === ' ' || e.key === 'Escape' || /^[1-4]$/.test(e.key || '')) e.preventDefault();
      try {
        bridge.onHostKey({ key: e.key, code: e.code, shiftKey: e.shiftKey,
          metaKey: e.metaKey, ctrlKey: e.ctrlKey, altKey: e.altKey });
      } catch (err) { console.error(err); }
    }, true));
  }
})();
