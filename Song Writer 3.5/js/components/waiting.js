/* ==========================================================================
   COMPONENT — pitches with no beat yet                          .wait-chip
   --------------------------------------------------------------------------
   The Pitch page's string and the Rhythm page's onsets are two sequences
   (js/flow.js TWO SEQUENCES, 2026-12-26). When a line has more pitches than
   beats, the last of them wait: they are on the Pitch page with their words,
   and take no time — so they are not on the staff, not under a circle and
   not heard. Notation and Rhythm say so, in the line's top right corner,
   while the score can change:

        ┌ ■ star ┐      each pitch in its colour, with its word

   A tap on it offers the two things that can be done from there: give them
   a beat each at the line's end, or delete them. A circle tapped on the
   Rhythm page gives the first of them its beat as well, wherever it is.
   The Pitch page shows no mark: there they are pitches like the others.

   API  SW.waiting.draw()     (the Rhythm page calls it after its own redraw)
   ========================================================================== */
(function () {
  'use strict';
  const SW = window.SW;
  const S = SW.state;
  const ui = SW.ui;
  const score = document.getElementById('score');
  const rhythm = document.getElementById('rhythm-stage');
  const pop = document.getElementById('wait-popover');
  if (!score || !pop || !SW.flow) return;

  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const SHOWN = 4;                          // as many as the chip draws; then + the rest
  let open = null;                          // the line its menu is out for

  /* a line's waiting pitches: { colour, text } */
  function listOf(line) {
    const stacks = Array.from(line.querySelectorAll('.harmony-stack[data-wait]'));
    if (!stacks.length) return [];
    return SW.flow.waiting(line).map((w, i) => {
      const n = stacks[i] && stacks[i].querySelector('.note');
      return { colour: (n && n.style.backgroundColor) || '#9487A2', text: w.text };
    });
  }
  const chips = list => list.map(w => '<span class="wait-note"><i style="--c:' + w.colour + '"></i>' + (w.text ? esc(w.text) : '') + '</span>').join('');

  function draw() {
    document.querySelectorAll('.wait-chip').forEach(b => b.remove());
    const page = SW.settings.page ? SW.settings.page() : 'notation';
    if (!S.editing || S.present || page === 'pitch') return;
    Array.from(score.querySelectorAll('.notation-line')).forEach((line, i) => {
      const list = listOf(line);
      if (!list.length) return;
      const host = page === 'rhythm' ? rhythm && rhythm.querySelector('.rp-line[data-line="' + i + '"]') : line;
      if (!host) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wait-chip';
      b.tabIndex = -1;
      b.setAttribute('data-html2canvas-ignore', 'true');
      b.title = (list.length === 1 ? 'A pitch with no beat yet' : list.length + ' pitches with no beat yet') + ' — tap to give ' + (list.length === 1 ? 'it one' : 'them one each') + ', or to delete ' + (list.length === 1 ? 'it' : 'them');
      b.setAttribute('aria-label', b.title);
      b.innerHTML = chips(list.slice(0, SHOWN)) + (list.length > SHOWN ? '<span class="wait-more">+' + (list.length - SHOWN) + '</span>' : '');
      ['pointerdown', 'pointerup', 'dblclick'].forEach(t => b.addEventListener(t, e => e.stopPropagation()));
      b.addEventListener('mousedown', e => { e.preventDefault(); e.stopPropagation(); });
      b.addEventListener('click', e => { e.stopPropagation(); menu(b, line); });
      host.appendChild(b);
    });
  }

  function menu(b, line) {
    const was = open === line && pop.classList.contains('show');
    ui.closeAllPopovers();
    open = was ? null : line;
    if (was) return;
    const list = listOf(line), one = list.length === 1;
    pop.innerHTML = '<div class="popover-title">No beat yet</div>' +
      '<div class="wait-list">' + chips(list) + '</div>' +
      '<div class="wait-acts">' +
        (SW.settings.can('values') ? '<button type="button" class="btn btn-primary" data-wait="seat">' + (one ? 'Give it a beat' : 'Give them a beat each') + '</button>' : '') +
        (SW.settings.can('structure') ? '<button type="button" class="btn" data-wait="drop">' + (one ? 'Delete it' : 'Delete them') + '</button>' : '') +
      '</div>';
    pop.classList.add('show');
    ui.positionPopover(b, pop);
  }
  pop.addEventListener('click', e => {
    e.stopPropagation();
    const b = e.target.closest('[data-wait]');
    if (!b) return;
    const line = open;
    open = null;
    ui.closeAllPopovers();
    if (!line || !document.contains(line) || !S.editing) return;
    if (b.dataset.wait === 'seat') SW.flow.seatWaiting(line);
    else SW.flow.dropWaiting(line);
  });

  let timer = 0;
  function schedule() { clearTimeout(timer); timer = setTimeout(draw, 40); }
  SW.bus.on('staff:drawn', draw);
  ['score:changed', 'score:loaded', 'view:changed', 'mode:changed', 'present:changed', 'policy:changed'].forEach(evt => SW.bus.on(evt, schedule));
  SW.bus.on('score:loaded', () => { open = null; pop.classList.remove('show'); });

  SW.waiting = { draw };
})();
