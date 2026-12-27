/* ==========================================================================
   Melody Reader — app.js
   --------------------------------------------------------------------------
   RR.App — starts everything and wires the page:

     the keys       1 2 3 4 5 6 7 8 9 0 − = (and the number pad) play the
                    bars; Space is Listen (Practice, or a try done) or, in
                    a Test with the metronome on, the count-in; Enter is
                    Test (from Practice) or Next (a try done); Escape
                    closes a window, or stops a count-in (as tapping its
                    Get ready card does: back to Practice)
     the buttons    Listen · Practice / Test · the metronome · Start over ·
                    Next · the level chip · the score chip · the Library
                    (2026-10-12: was ♫ My melodies and the gear) · ‹ Home ·
                    the Melody Reader name (the home page)
     the start      a lesson link if the address has one (straight to the
                    music — a practice, or since 2026-10-13 Practice or
                    Songs, at the link's tempo; a short link is read first,
                    lesson.js); else the practice or level this browser was
                    last on, and the home page (home.js, 2026-10-07)
     the views      the keys above belong to the music; on the home page
                    and My stats they do nothing (Escape on My stats goes
                    back)
     the sound      woken on the first touch or key (the family's priming)
   ========================================================================== */
(function () {
  'use strict';
  const RR = window.RR, $ = RR.$, G = RR.Game;

  const shelfOpen = () => !!document.querySelector('.evm-shelf.show');
  function anyWindow() { return RR.Settings.isOpen() || RR.Board.isOpen() || RR.Melodies.isOpen() || RR.Drop.isOpen() || RR.View.songsOpen() || shelfOpen() || !!document.querySelector('.modal.ask'); }
  function closeWindows() {
    if (shelfOpen()) return;                     // the shelf closes itself on Escape
    if (RR.Settings.isOpen()) RR.Settings.close();
    if (RR.Board.isOpen()) RR.Board.close();
    if (RR.Melodies.isOpen()) RR.Melodies.close();
    if (RR.Drop.isOpen()) RR.Drop.close();
  }

  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if (e.key === 'Escape') {
      if (RR.View.current !== 'play') { if (!anyWindow() && RR.View.current === 'stats') RR.View.back(); else closeWindows(); return; }
      if (RR.Tools.isOpen()) { RR.Tools.close(); $('#btn-tools').focus(); }   // the Tools panel
      else if (G.pickOpen()) { G.closePick(); $('#btn-metro').focus(); }
      else if (RR.Tools.kbdOn() && !anyWindow()) RR.Tools.kbd(false);   // the computer keyboard's picture: back to the music
      else if (RR.Maker.active && RR.Maker.popOpen()) { RR.Maker.closePop(); $('#mk-opts').focus(); }   // the slide's window first
      else if (RR.Maker.active && !anyWindow()) RR.Maker.cancel();
      else if (G.phase === 'countin' && !anyWindow()) G.stopCountIn();
      else if (G.mode.kind === 'teach' && G.phase === 'running' && !anyWindow()) G.setMetro('off');   // Teach Me to Read's round and round: stop
      else closeWindows();
      return;
    }
    if (anyWindow() || RR.View.current !== 'play') return;
    if (RR.Maker.active) {                       // Make a melody: ⌫ takes back, Space hears it
      if (e.key === 'Backspace') { e.preventDefault(); RR.Maker.undo(); return; }
      if (e.key === ' ' && tag !== 'BUTTON') { e.preventDefault(); RR.Maker.hear(); return; }
      if ((e.key === 'r' || e.key === 'R') && !e.repeat) { e.preventDefault(); RR.Maker.add(null); return; }
      if (e.key === '#' && !e.repeat) { e.preventDefault(); RR.Maker.toggleAcc(); return; }      // ♯/♭ (2026-12-09)
      if (e.key === 'Enter' && tag !== 'BUTTON' && !e.repeat) { e.preventDefault(); RR.Maker.newSlide(); return; }   // + New slide (2026-10-12)
    }
    let k = e.key;
    if (/^Numpad\d$/.test(e.code)) k = e.code.slice(6);
    const i = RR.KEYS.indexOf(k);
    if (i >= 0) {
      e.preventDefault();
      if (!e.repeat && i < RR.Xylo.count()) RR.Xylo.press(RR.BARS[i].id, e);
      return;
    }
    if (e.repeat || RR.Maker.active || RR.Tools.kbdOn()) return;
    // Space and Enter on a focused button belong to the button
    if ((e.key === ' ' || e.key === 'Enter') && tag === 'BUTTON') return;
    if (e.key === ' ') {
      e.preventDefault();
      if (G.canHear() || G.hearing || G.metroGoing()) G.hearIt();     // ■ the metronome too
      else G.roll();                               // a Test with the metronome on, waiting: count in
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (G.overlay) { const b = $('#rounddone .pill-btn.go') || $('#rounddone .pill-btn'); if (b) b.click(); }
      else if (G.mode.kind === 'teach') G.next();     // Teach Me to Read: Next, once the exercise is played through
      else if (G.stage === 'practice') G.toGame();   // Practice → Test
      else if (G.phase === 'done') G.next();          // never mid-try: Enter, Enter would skip the melody
    }
  });

  $('#btn-play').addEventListener('click', () => G.hearIt());
  $('#btn-mode').addEventListener('click', () => G.toggleMode());
  // a battle's metronome: the tempo dial and Start / Stop (game.js metroTap; the tempo is never saved into a practice)
  $('#btn-metro').addEventListener('click', () => G.metroTap());
  // Start counts in (a Test); a tap anywhere else closes it
  $('#metro-pick').addEventListener('click', e => { const b = e.target.closest('[data-metro]'); if (b) G.setMetro(b.dataset.metro); });
  document.addEventListener('pointerdown', e => {
    if (G.pickOpen() && !e.target.closest('#metro-pick') && !e.target.closest('#btn-metro')) G.closePick();
  }, true);
  $('#btn-restart').addEventListener('click', () => G.restart());
  $('#btn-next').addEventListener('click', () => G.next());
  // the Get ready card tapped while it counts: stop, back to Practice (the user's wish, 2026-10-05)
  document.addEventListener('pointerdown', e => {
    if (G.phase === 'countin' && e.target.closest && e.target.closest('.evm-count-card')) { e.preventDefault(); G.stopCountIn(); }
  });
  $('#lib-btn').addEventListener('click', () => { if (!RR.Maker.active) RR.Melodies.open(); });
  // the level box: a drop-down to change how this is played (drop.js, 2026-10-08); the Library has everything
  $('#level-chip').addEventListener('click', () => { if (RR.Maker.active) return; if (RR.Drop.isOpen()) RR.Drop.close(); else RR.Drop.open(); });
  $('#score-chip').addEventListener('click', () => { if (!RR.Maker.active) RR.Board.open(); });
  $('#settings').addEventListener('click', e => {
    if (e.target === $('#settings') || e.target.closest('[data-close]')) RR.Settings.close();
    if (e.target.closest('[data-play]')) RR.View.go('play');          // ▶ Play: from the home page too
  });
  // ‹ Home (‹ Back on My stats opened from the music); writing a melody, Cancel comes first
  $('#app-home').addEventListener('click', () => { if (RR.Maker.active) RR.Maker.cancel(); else RR.View.back(); });
  // the name (and the logo): the home page, from anywhere — already there, back to its top
  $('#brand').addEventListener('click', () => {
    if (RR.Maker.active) RR.Maker.cancel();
    else if (RR.View.current === 'home') $('#home').scrollTo({ top: 0, behavior: 'smooth' });
    else RR.View.go('home');
  });
  $('#board').addEventListener('click', e => { if (e.target === $('#board') || e.target.closest('[data-close]')) RR.Board.close(); });

  // the first touch or key wakes the sound, and a sleeping speaker with it
  let primed = false;
  const wake = () => { if (primed) return; primed = true; RR.Sound.prime(0.3); };
  document.addEventListener('pointerdown', wake, { capture: true });
  document.addEventListener('keydown', wake, { capture: true });

  // embedded (a Google Sites page): a press inside the frame takes the keyboard. The bars and the keyboard
  // picture cancel their press, and in Chrome a cancelled press never gives the frame the keyboard, so the
  // number keys went to the outside page even after a bar was clicked (2026-12-15; Solfege Tower's fix)
  if (window.self !== window.top) {
    const grabKeys = () => { if (!document.hasFocus()) window.focus(); };
    document.addEventListener('pointerdown', grabKeys, true);
    document.addEventListener('pointerup', grabKeys, true);
  }

  /* another tab of Melody Reader saved (2026-12-26): its scores, names, checks and exercises are taken in here, so
     both tabs show — and go on from — the same. (A save looks again anyway: core.js RR.shared) */
  window.addEventListener('storage', e => {
    if (!e.key || e.newValue == null || e.key.indexOf('rainbow_reader_') !== 0) return;
    let news = RR.Scores.pull();
    news = RR.TeachMarks.pull() || news;
    news = RR.TeachUnits.pull() || news;
    if (e.key === RR.KEY.device && RR.pullPlayers()) {
      news = true;
      const names = RR.Players.list(), me = RR.device.player || '';
      if (!me && names.length === 1) { RR.device.player = names[0]; RR.saveDevice(); }      // the first name takes over what was nobody's (players.js add)
      else if (me && !names.includes(me)) G.switchPlayer(names[0] || '');                   // playing as someone who was removed there
    }
    if (!news) return;
    G.drawChips();
    if (RR.View.current === 'home' && !anyWindow()) RR.View.render();
    else if (RR.View.current === 'stats') RR.Stats.render();
  });

  /* what this browser was last on, as it is saved now, with what was played just this time on top */
  function restore() {
    const d = RR.device.practice && typeof RR.device.practice === 'object' ? RR.device.practice : null;
    const over = d && d.over && typeof d.over === 'object' ? RR.clone(d.over) : {};
    // before 2026-10-08 a set from My melodies was the browser's, laid over everything: it carries on
    // over what was playing — once, just this time
    if (RR.oldDeviceSet) { if (!over.set) over.set = RR.oldDeviceSet; RR.oldDeviceSet = null; }
    // a session (an old Mine practice: the session it became)
    const ses = d && (d.kind === 'session' ? RR.Sessions.get(d.id) : d.kind === 'mine' ? RR.Sessions.list().find(x => x.name === String(d.name || '').trim().slice(0, 40)) : null);
    // a session played the Practice or Songs way: the session again, at the exercise or slide it was on (2026-10-12)
    const tses = d && d.kind === 'teach' && typeof d.session === 'string' ? RR.Sessions.get(d.session) : null;
    if (tses && (tses.format === 'practice' || tses.format === 'songs')) G.selectSession(tses.id, null, typeof d.at === 'number' ? d.at : undefined);
    else if (d && d.kind === 'teach' && RR.teachLevel(d.id) && RR.Teach.start(d.id, d.at, d.song ? { from: d.from, to: d.to, practice: d.practice, auto: d.auto } : undefined)) { /* Practice (or a song in Songs), where it was */ }
    else if (ses) G.selectSession(ses.id, over);
    else if (d && d.practice && (d.kind === 'custom' || d.kind === 'mine' || d.kind === 'session')) {
      G.usePractice(d.practice, { kind: 'custom', from: d.kind === 'custom' ? d.from || null : d.name || null,
        label: typeof d.label === 'string' ? d.label.slice(0, 60) : undefined, gen: d.gen === true || undefined }, null, over);
    } else {
      G.selectLevel(Math.max(1, Math.min(RR.LEVELS.length, (d && d.kind === 'level' ? d.n : RR.device.level) | 0 || 1)), over);
    }
  }
  RR.App = { restore };

  /* a melody set that arrived by link: say what happened, and show it */
  function arrived(result) {
    const rec = result && result.id && RR.Sets.get(result.id);
    if (!rec) return;
    const t = '“' + rec.title + '”';
    RR.toast({ added: t + ' is in My melodies — play it, or Save my copy to change it', same: t + ' is already in My melodies',
      matched: t + ' is already in My melodies', updated: 'Updated to the newer ' + t, kept: 'You have a newer copy of ' + t }[result.action] || t + ' is in My melodies');
    RR.Melodies.open(rec.id);
  }
  /* the shelf took a set away (a book put back) that was being played: play the level again */
  function shelfChanged() {
    if (G.setup.set && !G.inLesson() && !RR.Sets.get(G.setup.set)) G.playOnce('set', null);
    RR.Melodies.render(); G.drawChips(); RR.View.render();
  }

  function start() {
    RR.Xylo.build(10);
    const lesson = RR.Lesson.fromUrl();
    let got = null;
    if (lesson) {
      const t = lesson.teach;
      if (t) {
        // an assignment (2026-12-07, assign.js): its table, its locks — before the music starts, which plays with them
        if (lesson.assignment) {
          RR.Assign.open({ a: lesson.assignment, teach: t, tempo: lesson.tempo, link: location.href });
          if (t.song && RR.Assign.isOff('practice')) t.song.practice = false;
        }
        // Practice or Songs: its look for as long as the lesson is open, where it opens, its section and ways
        RR.lessonLook = t.look;
        RR.Teach.start(t.id, t.at, t.song || undefined, { lesson: { name: lesson.name } });
      } else G.usePractice(lesson.practice, { kind: 'lesson', name: lesson.name }, lesson.battle);
      if (lesson.tempo) G.tempo = RR.Assign.clampTempo(lesson.tempo);      // the tempo dial where the link's maker had it
      document.title = lesson.name + ' · Melody Reader';
    } else {
      got = RR.Sets.receiveFromUrl();
      restore();
    }
    RR.View.init(lesson ? 'play' : 'home');
    RR.Sets.startShelf(shelfChanged);
    if (got) arrived(got);
    if (window.self !== window.top) document.documentElement.classList.add('in-iframe');
  }
  const fonts = () => { if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => G.draw()); };
  // a short lesson link is inflated first (asynchronously — lesson.js)
  if (RR.Lesson.needsUnpack()) RR.Lesson.unpack().then(start, start).then(fonts);
  else { start(); fonts(); }
})();
