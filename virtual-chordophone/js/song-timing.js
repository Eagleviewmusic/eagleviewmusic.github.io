/* ==========================================================================
   Virtual Chordophone — song-timing.js                         VC.songTiming
   --------------------------------------------------------------------------
   LINE UP THE TIMING (Song Projects design §4.3, D6 — Phase 5; the Virtual
   Keyboard's tap-along test, ported). Speakers, headphones and the screen
   each add a little delay, so a Strike played along with the song lands
   late. A steady click: four to listen to, then ten to tap along with (on
   the pad, or any key). The first two taps are left out while the player
   settles; the rest are matched to their clicks, and the middle value is the
   delay — one rushed or late tap cannot throw it off. Taps too spread out
   are not trusted. The recorder (song.js) moves Strikes earlier by it;
   Holds are where the player put them, so they need nothing.

   Kept on this device: virtual_chordophone_rec_delay_v1 = { ms, how: 'test' | 'hand' }.
   Until then: the browser's own figure for its output (outputLatency).

   API  delay() (seconds) · delayMs() · open()
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC;
  const $ = id => document.getElementById(id);
  const KEY = 'virtual_chordophone_rec_delay_v1';
  /* 60 BPM (#26, 2026-12-07): a tap belongs to the click up to 0.2 of a beat before it and 0.8 after — at 60 that is
     −200 … +800 ms, so every delay the slider offers (−150 … 600) can be measured. At 80 a delay of 570 ms was taken for
     the next click, −176 ms. */
  const CAL = { bpm: 60, listen: 4, taps: 10, skip: 2, need: 5, spread: 0.04, before: 0.2 };

  function stored() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Number.isFinite(d.ms)) return d; } catch (e) {}
    return null;
  }
  /* the browser's own figure — read from the player's sound, never waking it (a nit). Safari gives none (D13): 0 */
  function guessMs() { return Math.round(((VC.player && VC.player.latency) ? VC.player.latency() : 0) * 1000); }
  const delayMs = () => { const d = stored(); return d ? d.ms : guessMs(); };
  const delay = () => delayMs() / 1000;
  function setDelay(ms, how) {
    try { if (how) localStorage.setItem(KEY, JSON.stringify({ ms: Math.round(ms), how })); else localStorage.removeItem(KEY); } catch (e) {}
    render();
  }
  /* in words, for Options → Song */
  function words() {
    const d = stored(), ms = delayMs();
    return (ms > 0 ? ms + ' ms' : ms < 0 ? '−' + (-ms) + ' ms' : '0 ms') + (d ? (d.how === 'test' ? ', measured' : ', set by hand') : ', the browser’s figure — measure it on an iPad or with Bluetooth');
  }

  /* ---------------- the sheet ---------------- */
  let cal = null, token = 0, doneAt = 0;
  const pad = () => $('cal-pad'), msg = () => $('cal-msg'), dots = () => $('cal-dots');
  function buildDots() {
    dots().innerHTML = '';
    for (let i = 0; i < CAL.listen + CAL.taps; i++) {
      const d = document.createElement('span');
      d.className = 'cal-dot' + (i < CAL.listen ? ' listen' : '');
      dots().appendChild(d);
    }
  }
  const dot = (i, cls) => { const d = dots().children[i]; if (d) d.classList.add(cls); };
  function render() {
    if (!$('cal-range')) return;
    const ms = delayMs();
    $('cal-range').value = ms;
    $('cal-value').textContent = (ms > 0 ? '+' : ms < 0 ? '−' : '') + Math.abs(ms) + ' ms';
    if (!cal) { pad().textContent = pad().dataset.again ? 'Again' : 'Start'; pad().classList.remove('running'); }
  }
  function clickAt(ctx, t, accent) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = accent ? 1760 : 1320;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + 0.06);
    return o;
  }
  /* #12 (2026-12-07): nothing else may sound or record while it measures — a take going is stopped (and kept), the
     song stops, and a latched Hold lets go (it would play under the clicks, and the test would measure it) */
  function quietAll() {
    let was = false;
    if (VC.songPanel && (VC.player.playing() || (VC.song && VC.song.playing()))) { was = VC.song && VC.song.recording(); VC.songPanel.stopSong(); }
    if (VC.app && VC.app.releaseHolds) VC.app.releaseHolds();
    VC.player.releaseAll();
    VC.player.letGo();
    return was;
  }
  async function start() {
    stop();
    quietAll();
    VC.player.audio();
    const ctx = Audio.ensure();
    const my = ++token;
    cal = { token: my, clicks: [], taps: new Map(), timers: [], nodes: [] };
    buildDots();
    pad().textContent = 'Listen…';
    pad().classList.add('running');
    msg().textContent = 'Listen to four clicks, then tap along with the rest.';
    const ok = window.EVMCountIn && EVMCountIn.prime ? await EVMCountIn.prime(ctx, { warm: 0.35 }) : true;
    if (!cal || cal.token !== my) return;
    if (!ok) { stop(); msg().textContent = 'The sound did not start. Tap a key, then try again.'; return; }
    const spb = 60 / CAL.bpm, n = CAL.listen + CAL.taps, t0 = ctx.currentTime + 0.25;
    const heard = t => (window.EVMCountIn && EVMCountIn.heardAt ? EVMCountIn.heardAt(ctx, t) : performance.now() + (t - ctx.currentTime) * 1000);
    for (let i = 0; i < n; i++) {
      const t = t0 + i * spb;
      cal.clicks.push(t);
      cal.nodes.push(clickAt(ctx, t, i % 4 === 0));
      cal.timers.push(setTimeout(() => beat(i), Math.max(0, heard(t) - performance.now())));
    }
    cal.timers.push(setTimeout(finish, Math.max(0, heard(t0 + (n - CAL.before + 0.1) * spb) - performance.now())));   // just after the last tap's window
  }
  function beat(i) {
    if (!cal) return;
    dot(i, 'lit');
    if (i > 0) dots().children[i - 1].classList.remove('lit');
    if (i === CAL.listen) msg().textContent = 'Now tap along with each click.';
    pad().textContent = i < CAL.listen ? 'Listen…' : 'Tap!';
    pad().classList.remove('beat'); void pad().offsetWidth; pad().classList.add('beat');
  }
  /* a tap, on the audio clock as the player reads a press (ctx.currentTime when it is handled), so what is measured
     is what the recorder sees */
  /* the tap's own moment (#49, §13): the event's timeStamp on the audio clock, as the recorder reads a Strike */
  function tap(e) {
    if (!cal || !cal.clicks.length) return;
    const spb = 60 / CAL.bpm, at = e && VC.player.inputAt ? VC.player.inputAt(e.timeStamp) : null;
    const t = at != null ? at : Audio.ensure().currentTime;
    const i = Math.floor((t - cal.clicks[0] + CAL.before * spb) / spb);
    if (i < 0 || i >= cal.clicks.length) return;
    const off = t - cal.clicks[i];
    if (!cal.taps.has(i) || Math.abs(off) < Math.abs(cal.taps.get(i))) cal.taps.set(i, off);
    if (i >= CAL.listen) dot(i, 'hit');
    pad().classList.remove('tapped'); void pad().offsetWidth; pad().classList.add('tapped');
  }
  const median = xs => { const s = xs.slice().sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  function finish() {
    if (!cal) return;
    const offs = Array.from(cal.taps).filter(([i]) => i >= CAL.listen + CAL.skip).map(([, o]) => o);
    stop();
    doneAt = performance.now();
    pad().dataset.again = '1';
    render();
    if (offs.length < CAL.need) {
      msg().textContent = offs.length ? 'Only ' + offs.length + (offs.length === 1 ? ' tap' : ' taps') + ' landed near the clicks. Try again, tapping right on each click.'
        : 'No taps were heard. Press Start, then tap the pad (or any key) with each click.';
      return;
    }
    const mid = median(offs), spread = median(offs.map(o => Math.abs(o - mid)));
    if (spread > CAL.spread) { msg().textContent = 'The taps were too spread out to measure (about ±' + Math.round(spread * 1000) + ' ms). Try again, tapping right on each click.'; return; }
    const ms = Math.round(mid * 1000);
    setDelay(ms, 'test');
    msg().textContent = ms >= 0 ? 'Your setup is ' + ms + ' ms behind. Strikes you record will be moved ' + ms + ' ms earlier.'
      : 'You tap ' + (-ms) + ' ms ahead of the click. Strikes you record will be moved ' + (-ms) + ' ms later.';
  }
  function stop() {
    if (!cal) return;
    cal.timers.forEach(clearTimeout);
    cal.nodes.forEach(o => { try { o.stop(); } catch (e) {} });
    dots().querySelectorAll('.lit').forEach(d => d.classList.remove('lit'));
    pad().classList.remove('beat', 'tapped');
    cal = null;
    render();
  }
  function open() {
    if (quietAll()) VC.app.toast('Recording stopped — the take is kept');
    buildDots();
    delete pad().dataset.again;
    msg().textContent = 'Listen to four clicks, then tap along with the next ten: on the pad, or with any key.';
    render();
    VC.app.openSheet('cal-sheet');
  }
  /* #47 (2026-12-07): a child who keeps tapping after the end does not start it again (and wipe the result): Start /
     Again needs a press on its own, at least 1.2 s after the press before it and after the end */
  let lastPress = 0, gapBefore = Infinity;
  const pressed = () => { const now = performance.now(); gapBefore = now - lastPress; lastPress = now; };
  const sheetUp = () => !!$('cal-sheet') && !$('cal-sheet').hidden;
  const NOT_TAPS = ['Tab', 'Shift', 'Control', 'Alt', 'AltGraph', 'Meta', 'OS', 'CapsLock', 'Fn', 'FnLock', 'NumLock', 'ContextMenu'];
  function wire() {
    if (!$('cal-pad')) return;
    pad().addEventListener('pointerdown', e => { pressed(); if (cal) { e.preventDefault(); tap(e); } });
    pad().addEventListener('click', () => { const now = performance.now(); if (!cal && now - doneAt > 1200 && gapBefore > 1200) start(); });
    window.addEventListener('keydown', e => {                       // while the test runs, any key is a tap and plays nothing
      if (!sheetUp() || e.key === 'Escape') return;
      // #48: ⌘R, ⌘L, Tab and the like still do what they do, and a modifier key alone is not a tap
      if (e.metaKey || e.ctrlKey || e.altKey || NOT_TAPS.indexOf(e.key) !== -1) return;
      if (!cal) { if (!e.repeat) pressed(); return; }
      e.preventDefault(); e.stopImmediatePropagation();
      if (!e.repeat) tap(e);
    }, true);
    new MutationObserver(() => { if ($('cal-sheet').hidden) stop(); }).observe($('cal-sheet'), { attributes: true, attributeFilter: ['hidden'] });
    $('cal-range').addEventListener('input', () => setDelay(+$('cal-range').value, 'hand'));
    $('cal-reset').addEventListener('click', () => { setDelay(0, null); msg().textContent = 'Back to the browser’s own figure (' + guessMs() + ' ms). Press Start to measure.'; });
  }
  wire();

  VC.songTiming = { delay, delayMs, words, open };
})();
