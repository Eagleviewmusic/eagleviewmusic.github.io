/* ==========================================================================
   Virtual Chordophone — rail.js                                VC.rail
   --------------------------------------------------------------------------
   THE MODIFIER RAIL (2026-12-02, Chordophone 1.5 Design §5, D4–D6): five
   tabs in the box area, on Z X C V B — Digital Accordion's. By default
   sus2 · add9 · sus4 · 7 · maj7; what each does is the workspace's (ws.mods,
   Options → Choose what the tabs do…), an empty tab is hidden.

     HOLD a tab and strike a box: the changed chord (hold 7, tap D: D7).
     Let go: the plain chord again. Tabs stack (7 + sus4 = 7sus4).
     TAP a tab on its own — down and up with no chord struck and none
     sounding — and it STAYS ON (a pin shows) until it is tapped again (D5):
     for one hand at the smart board, and for students who cannot hold two
     things at once. A tab held while a chord is struck, or while one is
     sounding, works only while held.

   The keys work the same way (a key pressed and let go with no chord struck
   stays on). The app is told of every change (onChange) and relabels the
   boxes and re-voices what sounds (VC.player.revoice).

   API  init({ el, slots, label, sounding, onChange }) · render()
        held() → [mod ids] · struck() · keydown(e) → bool · keyup(e) → bool
        releaseAll() · clearLatched()
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC = window.VC || {};
  const KEYS = ['Z', 'X', 'C', 'V', 'B'];
  const CODES = ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB'];
  const tabs = [0, 1, 2, 3, 4].map(() => ({ down: 0, struck: false, latched: false }));
  let o = null;
  const PIN = '<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/><path d="M12 14v7"/></svg>';

  function init(opts) {
    o = opts;
    o.el.addEventListener('pointerdown', e => {
      const t = e.target.closest('.rail-tab');
      if (!t) return;
      if (e.button !== undefined && e.button > 0) return;
      e.preventDefault();
      try { t.setPointerCapture(e.pointerId); } catch (err) {}
      down(+t.dataset.slot);
      t.dataset.pid = e.pointerId;
    });
    const end = e => {
      const t = e.target.closest && e.target.closest('.rail-tab');
      if (!t || t.dataset.pid === undefined || +t.dataset.pid !== e.pointerId) return;
      delete t.dataset.pid;
      up(+t.dataset.slot);
    };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => o.el.addEventListener(n, end));
    o.el.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('blur', () => { tabs.forEach(t => { t.down = 0; }); changed(); });
  }
  function down(i) {
    const t = tabs[i];
    if (!t) return;
    t.down++;
    t.struck = !!(o.sounding && o.sounding());      // a chord already sounding: the tab changes it, and lets go after
    changed();
  }
  function up(i) {
    const t = tabs[i];
    if (!t || !t.down) return;
    t.down--;
    if (!t.down && !t.struck) t.latched = !t.latched;
    changed();
  }
  /* a box was struck: every tab held now is in use (it lets go when let go) */
  function struck() { tabs.forEach(t => { if (t.down) t.struck = true; }); }

  const slotsNow = () => (o && o.slots ? o.slots() : []) || [];
  const isOn = i => !!slotsNow()[i] && (tabs[i].down > 0 || tabs[i].latched);
  function held() {
    const s = slotsNow();
    return tabs.map((t, i) => (s[i] && (t.down > 0 || t.latched) ? s[i] : null)).filter(Boolean);
  }
  let lastSig = '';
  function changed() {
    render();
    const sig = held().join();
    if (sig === lastSig) return;
    lastSig = sig;
    if (o && o.onChange) o.onChange();
  }

  /* the tabs are built once per set of functions and then only lit in place: rebuilding a tab a finger is on
     would lose the finger (its pointer capture), and the tab would never come up */
  let builtSig = null;
  function render() {
    if (!o) return;
    const s = slotsNow();
    const sig = s.join('|');
    if (sig !== builtSig) {
      builtSig = sig;
      o.el.innerHTML = s.map((id, i) => (!id ? '' :
        '<button type="button" class="rail-tab" data-slot="' + i + '" title="' + (o.title ? o.title(id) : id) +
        ' — hold it while you strike, or tap it to keep it on (' + KEYS[i] + ')"><kbd>' + KEYS[i] + '</kbd><b>' + o.label(id) + '</b>' + PIN + '</button>')).join('');
      o.el.classList.toggle('empty', !s.some(Boolean));
    }
    o.el.querySelectorAll('.rail-tab').forEach(b => {
      const i = +b.dataset.slot, on = isOn(i);
      b.classList.toggle('on', on);
      b.classList.toggle('latched', tabs[i].latched);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* the computer's keys: Z X C V B */
  function keydown(e) {
    const i = CODES.indexOf(e.code);
    if (i === -1 || !slotsNow()[i]) return false;
    e.preventDefault();
    if (e.repeat || tabs[i].keyDown) return true;
    tabs[i].keyDown = true;
    down(i);
    return true;
  }
  function keyup(e) {
    const i = CODES.indexOf(e.code);
    if (i === -1 || !tabs[i].keyDown) return false;
    tabs[i].keyDown = false;
    up(i);
    return true;
  }
  function releaseAll() { tabs.forEach(t => { t.down = 0; t.keyDown = false; }); changed(); }
  function clearLatched() { tabs.forEach(t => { t.latched = false; }); changed(); }

  VC.rail = { init, render, held, struck, keydown, keyup, releaseAll, clearLatched, KEYS };
})();
