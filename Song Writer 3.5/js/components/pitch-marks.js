/* ==========================================================================
   COMPONENT — the rhythm in the Pitch page's blocks             .value-mark
   --------------------------------------------------------------------------
   The Edit box's Beats, on the Pitch page (2026-12-26, the user: "I want to
   keep the button that shows the rhythm in the boxes, but this is also just
   for visuals, not for functionality … it's useful to see that this block of
   pitches will be 16th notes, just like in rhythm how the rhythms go up and
   down to show the direction of the pitch even though it's just focused on
   the rhythm").

   A PICTURE ONLY. This file reads the song and draws on the blocks. It
   writes no value, calls no edit, and nothing reads a mark back: a mark is
   an aria-hidden picture inside the column that no tap can land on
   (pointer-events: none), and the song's model, Undo and links never hold
   one. Marks are only on the page while Beats is on and Pitch is showing.

   What a block shows is what Notation writes for that pitch:
     • one value                     its note (♪, ♩., 𝅗𝅥 …)
     • a tied note, or one held      its notes in a row with the tie, on the
       over a bar line               one block (made smaller to fit it)
     • a pitch with no beat yet, or
       no rhythm written             nothing

   The switch is view.pitchMarks (rhythm-panel.js, on the Note section's
   title row on this page); remembered with the rest of the view.

   API  SW.pitchMarks.draw()
   ========================================================================== */
(function () {
  'use strict';
  const SW = window.SW;
  const score = document.getElementById('score');
  if (!score || !SW.flow || !SW.timing || !SW.engrave) return;

  const showing = () => !!SW.settings && SW.settings.page() === 'pitch' && !!SW.settings.view.pitchMarks;

  /* the values Notation writes for one pitch (its columns, tied): ids, or [] when it has no rhythm yet */
  function valuesOf(stacks, events, le) {
    const out = [];
    for (const st of stacks) {
      const ev = events.get(st);
      if (!ev || !ev.notated) return [];
      const parts = SW.timing.barPieces(ev, le);
      if (parts) parts.forEach(p => out.push(p.id)); else out.push(ev.value.id);
    }
    return out;
  }

  function draw() {
    const keep = new Set();
    if (showing()) {
      score.querySelectorAll('.notation-line').forEach(line => {
        if (!line.querySelector('.harmony-stack.notated')) return;
        const le = SW.timing.lineEvents(line, { pitches: false, natural: true });
        const events = new Map(le.events.map(ev => [ev.stack, ev]));
        SW.flow.sounds(line).forEach(stacks => {
          const ids = valuesOf(stacks, events, le);
          if (!ids.length) return;
          let mark = stacks[0].querySelector(':scope > .value-mark');
          if (!mark) {
            mark = document.createElement('span');
            mark.setAttribute('aria-hidden', 'true');
            stacks[0].appendChild(mark);
          }
          const is = ids.join(' ');
          if (mark.dataset.is !== is) {
            mark.dataset.is = is;
            mark.className = 'value-mark' + (ids.length > 1 ? ' tied' : '');
            mark.innerHTML = SW.engrave.tied(ids, { height: 26 });
          }
          keep.add(mark);
        });
      });
    }
    score.querySelectorAll('.value-mark').forEach(m => { if (!keep.has(m)) m.remove(); });
  }

  // drawn after the page is: every change to the song, a song opened or undone, the page, the switch, the time
  ['score:changed', 'score:loaded', 'view:changed', 'meter:changed'].forEach(evt => SW.bus.on(evt, draw));
  draw();
  SW.pitchMarks = { draw };
})();
