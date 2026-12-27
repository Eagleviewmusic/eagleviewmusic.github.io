/* ==========================================================================
   COMPONENT — the value circles                                 #rhythm-panel
   --------------------------------------------------------------------------
   Where a block becomes a note. The top section of the Edit box
   (edit-box.js), out while the construction hat is on — so it STAYS
   STILL while the selection steps along, and a phrase can be written one
   tap per note, left to right, without the target moving under your
   finger (DECISIONS D3).

      RHYTHM        [◎ Colors]   the page's view toggle, beside the kicker
      caption: "Block · G4 — tap a value"
      [𝅝] [𝅗𝅥] [♩]
        [♪] [𝅘𝅥𝅯]                 a short last row sits centred
      [• Dotted] [‿ Tie] [𝄽 Rest]

   Not on the Pitch page (2026-10-30, the user: no rhythms there; since
   2026-12-26 no rests either — edit-box.js BY PAGE).

     • tap a value on a BLOCK    the block is written on the staff with
                                 that value (js/staff.js), plays, and the
                                 selection steps to the next column
     • tap a value on a NOTE     the note's value changes; it stays
                                 selected (editing, not entering)
     • tap the lit value again   the note becomes a rest of that length,
                                 and back (RP's EASY rule — there is no
                                 rest button of its own, DECISIONS D10)
     • Rest on a BLOCK           the block goes quiet (grey), and back
                                 (2026-10-30: the
                                 block circle that did this, and turned a
                                 note back into a block, is gone)
     • the dot                   dotted, half as long again. On a note it
                                 dots that note; on a block (or a value with
                                 no dotted form) it lights and WAITS: the next
                                 value tapped is written dotted, and the
                                 circles show the dotted shapes meanwhile
     • Tie                       holds the note over into a new eighth note
                                 (score.js TIES); on a tied note, unties
     • [ ]                       a shorter / longer value (a block starts
                                 at a quarter)

   Fill bar, ⋯ All notes and Tap in sat under Dotted · Tie · Rest until
   2026-10-26 (the user: not needed any more). Their engines stay —
   flow.js fillBar, score.js notateAll and the rest — with nothing in the
   box calling them (Tap in's went on 2026-11-22: flow.js, bug report L17).

   Colours are RP's EASY_COLOURS, one per base value, so a colour means
   one length everywhere it appears (here, the chips in Layout settings,
   the dots on the syllable pill, the mark under a block when the staff
   is switched off). The caption is 2.0's staff card in the family's
   kicker style; the note itself is drawn in place on the real staff.

   API
     SW.rhythm.render()         redraw for the selected column
     SW.rhythm.step(dir)        shorter (-1) / longer (+1) — the [ ] keys
     SW.rhythm.setValue(id)     write the selected column
     SW.rhythm.unwrite()        back to a block
   ========================================================================== */
(function () {
  'use strict';
  const SW = window.SW;
  const S = SW.state;
  const V = SW.values;
  const el = document.getElementById('rhythm-panel');
  if (!el) return;

  /* The section's frame is built once; only the circles, the caption and
     the dot are redrawn. The page's Colors / Beats toggle sits on the
     kicker's row: it changes how the page looks, not the song. */
  el.innerHTML =
    '<div class="eb-kicker-row">' +
      '<div class="eb-kicker">Rhythm</div>' +
      '<button class="eb-btn eb-view" id="beats-btn" title="Colors" aria-label="Colors" aria-pressed="false"></button>' +
    '</div>' +
    '<span class="vd-caption" aria-live="polite"></span>' +
    '<div class="vd-row" role="group" aria-label="Note values"></div>' +
    /* Dotted · Tie · Rest (2.5): the picture over the word */
    '<div class="eb-row vd-trio">' +
      '<button class="eb-btn vd-mini vd-tall" id="value-dot-btn" title="Dotted — half as long again" aria-label="Dotted">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/></svg><span>Dotted</span>' +
      '</button>' +
      '<button class="eb-btn vd-mini vd-tall" id="tie-btn" title="Tie" aria-label="Tie">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" style="stroke-width:2.6"><path d="M3.5 9.5c4.5 6.5 12.5 6.5 17 0"/></svg><span>Tie</span>' +
      '</button>' +
      '<button class="eb-btn vd-mini vd-tall" id="rest-btn" title="Rest — then tap a value: a rest that long goes in after this note" aria-label="Rest" aria-pressed="false">' +
        '<span class="vd-rest-pic" aria-hidden="true"></span><span>Rest</span>' +
      '</button>' +
    '</div>';
  const row = el.querySelector('.vd-row');
  const caption = el.querySelector('.vd-caption');
  const dotBtn = el.querySelector('#value-dot-btn');
  const tieBtn = el.querySelector('#tie-btn');
  const restBtn = el.querySelector('#rest-btn');
  restBtn.querySelector('.vd-rest-pic').innerHTML = SW.engrave.value('q', { height: 18, rest: true });
  const beatsBtn = el.querySelector('#beats-btn');
  /* The button means one thing a page (the user, 2026-10-26). RHYTHM page:
     COLORS, a cycle of three — a tap takes the notes' colours away, the next
     takes the circles away too (so the circles only go once the notes are
     black), the third brings colours and circles back; unlocking always
     brings the circles back (the colours stay as chosen). PITCH page: BEATS,
     the rhythm drawn inside the blocks — a picture only, nothing on that
     page changes a rhythm (components/pitch-marks.js; the button sits on
     the Note section's row there, edit-box.js seatBeats). NOTATION page:
     COLORS, the notes in their pitch colours, or
     black (its own switch, apart from the Rhythm page's). The beat strip
     the button used to open is retired. */
  const BEATS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="8" width="8" height="8" rx="4"/><rect x="13.5" y="8" width="8" height="8" rx="4"/><circle cx="6.5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="17.5" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>';
  const COLORS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.5" cy="9.5" r="4.6"/><circle cx="15.5" cy="9.5" r="4.6"/><circle cx="12" cy="15.5" r="4.6"/></svg>';
  // the Rhythm page's step: 0 colours and circles, 1 black notes, 2 black notes and no circles
  const rhythmStep = v => (v.rhythmColours && v.rhythmCircles) ? 0 : (!v.rhythmColours && v.rhythmCircles) ? 1 : 2;
  // a label may be a function of the view: the Rhythm page names its step (2026-12-16, the user: "Look 1, Look 2, Look 3")
  const labelOf = (def, v) => typeof def.label === 'function' ? def.label(v) : def.label;
  const BEATS_BY_PAGE = {
    rhythm: { label: v => 'Look ' + (rhythmStep(v) + 1), icon: COLORS_ICON,
      on: v => rhythmStep(v) === 0,
      title: v => ['Look 1 — the notes in their pitch colours, with the circles; tap for Look 2',
                   'Look 2 — black notes, with the circles; tap for Look 3',
                   'Look 3 — black notes, no circles; tap for Look 1'][rhythmStep(v)],
      next: v => [{ rhythmColours: false }, { rhythmCircles: false }, { rhythmColours: true, rhythmCircles: true }][rhythmStep(v)] },
    pitch: { label: 'Beats', icon: BEATS_ICON,
      on: v => !!v.pitchMarks,
      title: v => v.pitchMarks ? 'Beats — each block shows its rhythm (a picture only); tap to hide it' : 'Beats — show each block’s rhythm (a picture only)',
      next: v => ({ pitchMarks: !v.pitchMarks }) },
    notation: { label: 'Colors', icon: COLORS_ICON,
      on: v => !!v.staffColours,
      title: v => v.staffColours ? 'Colors — the notes in their pitch colours; tap for black notes' : 'Colors — show the notes in their pitch colours',
      next: v => ({ staffColours: !v.staffColours }) }
  };
  let beatsDef = BEATS_BY_PAGE.notation;
  const place = document.createElement('span');
  place.className = 'vd-place';
  caption.after(place);
  /* how much of a bar, in the meter's own beats: 1½, ¾, 2 … — or in
     6/8 9/8 12/8, where a beat is three eighths: ⅓, 1⅔ … */
  const FRACT = { 0: '', 6: '¼', 12: '½', 18: '¾' };
  const FRACT_C = { 0: '', 6: '⅙', 12: '⅓', 18: '½', 24: '⅔', 30: '⅚' };
  function beatParts(ticks) {
    const mt = SW.meters.byId(S.meter);
    const whole = Math.floor(ticks / mt.beatTicks), frac = ticks % mt.beatTicks;
    const f = (mt.compound ? FRACT_C : FRACT)[frac];
    return { whole, f: f !== undefined ? f : '', beat: mt.beatTicks };
  }
  function beatsText(ticks) {
    const b = beatParts(ticks);
    const n = (b.whole ? String(b.whole) : '') + b.f || '0';
    return n + (ticks === b.beat || (b.whole === 0 && b.f) ? ' beat' : ' beats');
  }
  /* The dot, pressed before the value: waits for the next value tapped. */
  let dotPending = false;
  /* The Rest button (2.5): armed, it waits for the next value tapped —
     a rest that long goes in AFTER the selected note or rest (score.js
     insertRestAfterCurrent). The circles show rests meanwhile; Dotted
     makes it a dotted rest. On a block it arms nothing: the block itself
     goes quiet, and back (2026-10-30). */
  let restPending = false;

  function activeStack() {
    const note = SW.score && SW.score.getActiveNote();
    return note ? { note, stack: note.closest('.harmony-stack') } : { note: null, stack: null };
  }

  function offeredBases() {
    const vals = SW.settings.allowedValues();
    return V.BASES.filter(b => vals.some(id => V.byId(id).base === b));
  }
  function dotOffered(base) {
    const id = V.withDot(base, true);
    return !!id && SW.settings.allowedValues().indexOf(id) !== -1;
  }
  function circleSize() {
    const v = parseFloat(getComputedStyle(el).getPropertyValue('--eb-circle'));
    return isFinite(v) && v > 0 ? v : 38;
  }

  function render() {
    const { note, stack } = activeStack();
    const notated = !!stack && SW.score.isNotated(stack);
    const cur = stack ? SW.score.getStackValue(stack) : V.DEFAULT;
    const cv = V.byId(cur);
    const allRest = !!stack && Array.from(stack.querySelectorAll('.note')).every(n => n.classList.contains('rest-note'));
    const bases = offeredBases();
    const anyDot = bases.some(dotOffered);
    const glyphH = Math.round(circleSize() * 0.66);
    const pg = SW.settings.page ? SW.settings.page() : 'notation';

    // nothing waits while the Pitch page is out (the section is away there), and a block is never armed
    if (restPending && (!stack || !SW.settings.can('rest') || pg === 'pitch' || !notated)) restPending = false;
    if (dotPending && pg === 'pitch') dotPending = false;
    /* The block circle left 2026-10-30 (the user): the circles are the
       values only, in rows of three, a short last row centred — a grid of
       six half-columns, each circle two wide. */
    let html = '';
    const lastRow = bases.length % 3 || 3, lastFrom = bases.length - lastRow;
    const preview = dotPending && (!notated || restPending);      // the circles show what a tap will write
    const lastRest = !!stack && allRest && !restPending && !!SW.flow && SW.flow.restAtEnd(stack);
    bases.forEach((b, i) => {
      const plain = V.withDot(b, false) || V.withDot(b, true);
      const shown = preview && dotOffered(b) ? V.withDot(b, true) : plain;
      const on = notated && cv.base === b && !restPending;
      const restName = V.byId(shown).name.replace(' note', ' rest');
      const col = i >= lastFrom ? ';grid-column:' + (2 * (i - lastFrom) + 4 - lastRow) + ' / span 2' : '';
      html += '<button class="value-choice' + (on ? ' on' : '') + (on && allRest ? ' is-rest' : '') + (restPending ? ' rest-preview' : '') + '" data-base="' + b + '" style="--c:' + V.colour(plain) + col +
        '" title="' + (restPending ? restName + ' — goes in after this note'
          : lastRest ? V.byId(on ? cur : shown).name + ' — goes in here, in place of this rest'
          : V.byId(plain).name + (on ? (allRest ? ' — tap for a note' : ' — tap again for a rest') : notated ? '' : ' — writes this block on the staff')) +
        '" aria-label="' + (restPending ? restName : V.byId(plain).name) + '"' + (stack ? '' : ' disabled') + '>' +
        SW.engrave.value(on ? cur : shown, { height: glyphH, rest: (on && allRest) || restPending }) + '</button>';
    });
    row.innerHTML = html;

    dotBtn.hidden = !anyDot;
    const dotsNote = !!stack && notated && dotOffered(cv.base);   // else it waits for the next value
    if (dotsNote && dotPending && !restPending) dotPending = false;
    dotBtn.classList.toggle('on', dotsNote && !restPending ? !!cv.dotted : dotPending);
    dotBtn.disabled = !stack;
    dotBtn.title = dotsNote ? (cv.dotted ? 'Dotted — tap for plain' : 'Dotted — half as long again')
      : dotPending ? 'The next value you tap is written dotted — tap to cancel' : 'Dotted — tap, then a value, for a dotted note';

    // the tie (score.js TIES)
    const ts = SW.score.tieState ? SW.score.tieState() : { can: false, tied: false, why: '' };
    tieBtn.disabled = !ts.can;
    tieBtn.classList.toggle('on', ts.tied);
    tieBtn.title = ts.tied ? 'Tied — tap to part them: the held part goes quiet'
      : ts.why === 'block' ? 'Tie — give this note a rhythm first'
      : ts.why === 'rest' ? 'A rest has nothing to hold over'
      : 'Tie — the note goes on for another eighth, tied (the beats after it stay put)';
    tieBtn.setAttribute('aria-pressed', String(ts.tied));

    // the rest (2.5): removed where Layout settings switch rests off. On a block: the block's own rest
    restBtn.hidden = !SW.settings.can('rest');
    restBtn.disabled = !stack;
    const restLit = restPending || (!!stack && !notated && allRest);
    restBtn.classList.toggle('on', restLit);
    restBtn.setAttribute('aria-pressed', String(restLit));
    restBtn.title = restPending ? 'Tap a value: a rest that long goes in after this note — tap Rest again to cancel'
      : stack && !notated ? (allRest ? 'A rest — tap for the note again' : 'Rest — this block goes quiet (grey)')
      : 'Rest — then tap a value: a rest that long goes in after this note';

    // the caption: 2.0's staff card, in words
    let text = 'Select a block';
    if (stack) {
      const spelled = Array.from(stack.querySelectorAll('.note'))
        .filter(n => !n.classList.contains('rest-note'))
        .map(n => SW.music.spellNote(SW.music.noteClassOf(n), SW.score.getAccidentalFromNote(n)));
      const pitch = spelled.map(SW.engrave.pitchName).join(' ');
      if (!notated) text = (allRest ? 'Rest block' : 'Block · ' + pitch) + (dotPending ? ' — tap a value (dotted)' : ' — tap a value');
      else text = (allRest || !spelled.length) ? cv.name.replace(' note', ' rest')
        : cv.name + (stack.dataset.open ? ' · no pitch yet' : ' · ' + pitch);      // a beat the rhythm made (flow.js R2)
    }
    if (stack && restPending) text = 'A rest after this — tap a value' + (dotPending ? ' (dotted)' : '');
    caption.textContent = text;
    el.classList.toggle('no-selection', !stack);

    // 2.5: where the note sits in its bar, and how much of the bar is left
    const at = stack && SW.timing.placeOf ? SW.timing.placeOf(stack) : null;
    if (at) {
      const into = beatParts(Math.round((at.beat - 1) * at.le.meter.beatTicks));
      const b = into.whole + 1, fr = into.f;
      const bar = at.bar === 0 ? 'Pick-up' : 'Bar ' + at.bar;
      const left = at.crosses ? 'runs over the bar line'
        : at.left === 0 ? 'the bar is full' : beatsText(at.left) + ' left';
      place.textContent = bar + ' · beat ' + b + fr + ' · ' + left;
      place.classList.toggle('over', at.crosses);
    } else place.textContent = '';
    // Beats / Colors: the page's own meaning
    beatsDef = BEATS_BY_PAGE[pg] || BEATS_BY_PAGE.notation;
    const v = SW.settings.view || {};
    const beatsOn = beatsDef.on(v);
    const label = labelOf(beatsDef, v);
    if (beatsBtn.dataset.page !== pg || beatsBtn.dataset.label !== label) {
      beatsBtn.innerHTML = beatsDef.icon + '<span>' + label + '</span>';
      beatsBtn.dataset.page = pg;
      beatsBtn.dataset.label = label;
      beatsBtn.setAttribute('aria-label', label);
    }
    beatsBtn.classList.toggle('on', beatsOn);
    beatsBtn.setAttribute('aria-pressed', String(beatsOn));
    beatsBtn.title = beatsDef.title(v);
  }

  /* Write (or rewrite) the selected column — the circles' way (flow.js
     THE EDIT BOX, 2026-10-26): the column takes its length and the beats
     after it stay where they are; the melody pours. A block that is
     written steps the selection on to the next column, silently. A value
     circle on the line's last rest puts a note of that value in right
     there (flow.js noteOnRest, 2026-11-04); `keepRest` (Dotted, the [ ]
     keys, which shape what is there) writes it as the rest it is. */
  function setValue(v, keepRest) {
    const { stack } = activeStack();
    if (!stack || !S.editing || !SW.settings.can('values') || !SW.flow) return;
    if (SW.settings.allowedValues().indexOf(v) === -1) return;
    const wasBlock = !SW.score.isNotated(stack);
    // (where only the rhythm may change, a beat there and no new pitch: flow.js THE RHYTHM ALONE)
    const noteThere = () => (SW.flow.rhythmAlone() ? SW.flow.restAtEnd(stack) && SW.flow.turnRest(stack, v) : SW.flow.noteOnRest(stack, v));
    const changedIt = (!keepRest && noteThere()) || SW.flow.writeValue(stack, v);
    const now = SW.score.getActiveNote();                                  // the line was drawn anew: the note again
    if (now && !now.classList.contains('rest-note')) SW.score.soundNote(now);   // silent on a tie's held note
    const st = now && now.closest('.harmony-stack');
    if (wasBlock && changedIt && st && !SW.score.selectNextStack(st)) SW.score.emitSelection(false);
    else SW.score.emitSelection(false);
    render();
  }

  function unwrite() {
    const { stack } = activeStack();
    if (!stack || !S.editing || !SW.settings.can('values') || !SW.flow) return;
    if (!SW.score.isNotated(stack)) {
      // the block circle again: the block's rest (and back)
      if (SW.settings.can('rest')) SW.score.toggleRestOnCurrentNote();
      else SW.ui.toast('Rests are switched off in Look → Detail');
      render();
      return;
    }
    SW.flow.writeValue(stack, null);
    SW.score.emitSelection(false);
    render();
  }

  function step(dir) {
    const { stack } = activeStack();
    if (!stack || !S.editing || !SW.settings.can('values')) return;
    const vals = SW.settings.allowedValues().slice().sort((a, b) => V.byId(a).ticks - V.byId(b).ticks);
    if (!SW.score.isNotated(stack)) {
      // a block is written as a quarter first (or the nearest value offered)
      const beatV = SW.meters.beat().value;                 // a quarter, or a dotted quarter in 6/8
      let q = vals.indexOf(beatV) !== -1 ? beatV : vals.indexOf('q') !== -1 ? 'q' : vals[Math.floor(vals.length / 2)];
      if (q && dotPending) { q = withWaitingDot(V.byId(q).base) || q; dotPending = false; }
      if (q) setValue(q, true);
      return;
    }
    const at = vals.indexOf(SW.score.getStackValue(stack));
    const next = vals[Math.max(0, Math.min(vals.length - 1, (at === -1 ? vals.indexOf('q') : at) + dir))];
    if (next) setValue(next, true);
  }

  row.addEventListener('click', e => {
    const c = e.target.closest('.value-choice');
    if (!c) return;
    const { stack } = activeStack();
    if (!stack) return;
    const notated = SW.score.isNotated(stack);
    const cur = V.byId(SW.score.getStackValue(stack));
    const base = c.dataset.base;
    if (restPending) {
      // 2.5: the armed Rest — a rest this long goes in after the selection
      let id = V.withDot(base, false) || V.withDot(base, true);
      if (dotPending) {
        const d = withWaitingDot(base);
        if (d) id = d;
        else SW.ui.toast('There is no dotted ' + V.byId(id).name.toLowerCase().replace(' note', ' rest') + ' — written plain');
      }
      restPending = false;
      dotPending = false;
      if (SW.settings.allowedValues().indexOf(id) === -1) { SW.ui.toast('That value is switched off in Look → Detail'); render(); return; }
      SW.score.insertRestAfterCurrent(id);
      render();
      return;
    }
    if (notated && cur.base === base) {
      // the lit circle on the line's last rest: a note right there, its own length
      if (SW.score.noteOnSelectedRest()) { render(); return; }
      // RP's EASY rule: the lit one again makes the same-length rest
      if (SW.settings.can('rest')) SW.score.toggleRestOnCurrentNote();
      else SW.ui.toast('Rests are switched off in Look → Detail');
      render();
      return;
    }
    let id = null;
    if (dotPending) {
      id = withWaitingDot(base);
      dotPending = false;
      if (!id) SW.ui.toast('There is no dotted ' + V.byId(V.withDot(base, false)).name.toLowerCase() + ' — written plain');
    }
    // a note going in on the last rest does not take the rest's dot
    const dotted = notated && cur.dotted && dotOffered(base) && !SW.flow.restAtEnd(stack);
    setValue(id || V.withDot(base, dotted) || V.withDot(base, false) || V.withDot(base, true));
  });
  /* The waiting dot on `base`, if that value has a dotted form on offer. */
  function withWaitingDot(base) {
    return dotOffered(base) ? V.withDot(base, true) : null;
  }
  dotBtn.addEventListener('click', () => {
    const { stack } = activeStack();
    if (!stack) return;
    if (restPending) { dotPending = !dotPending; render(); return; }    // a dotted rest is on its way
    const cur = V.byId(SW.score.getStackValue(stack));
    if (SW.score.isNotated(stack) && dotOffered(cur.base)) {
      const flip = V.withDot(cur.base, !cur.dotted);
      if (flip) setValue(flip, true);
      return;
    }
    dotPending = !dotPending;                  // a block: the dot waits for the value
    render();
  });
  restBtn.addEventListener('click', e => {
    e.stopPropagation();
    SW.ui.closeAllPopovers();
    if (!SW.settings.can('rest')) return;
    const { stack } = activeStack();
    if (stack && !SW.score.isNotated(stack) && !restPending) {
      // a block: it goes quiet itself (grey), and back — nothing to wait for
      dotPending = false;
      SW.score.toggleRestOnCurrentNote();
      render();
      return;
    }
    restPending = !restPending;
    if (!restPending) dotPending = false;
    render();
  });
  beatsBtn.addEventListener('click', e => {
    e.stopPropagation();
    SW.ui.closeAllPopovers();
    SW.settings.setView(beatsDef.next(SW.settings.view));
  });
  tieBtn.addEventListener('click', e => {
    e.stopPropagation();
    SW.ui.closeAllPopovers();
    SW.score.toggleTie();
    render();
  });

  // a song opened, or Undo / Redo (they redraw the song): an armed Dotted or Rest waited for a value
  // on the song as it was, so it is let go (before the redraw below; bug report, unconfirmed leads)
  SW.bus.on('score:loaded', () => { dotPending = false; restPending = false; });
  ['selection', 'score:loaded', 'score:changed', 'key:changed', 'layout:changed', 'mode:changed', 'view:changed'].forEach(evt => SW.bus.on(evt, render));
  SW.bus.on('mode:changed', () => { if (!S.editing && (dotPending || restPending)) { dotPending = false; restPending = false; render(); } });
  // Dotted or Rest waiting for a value: the box closing takes the circles away, so the wait ends with it
  SW.bus.on('editbox:changed', d => { if (!d.open && (dotPending || restPending)) { dotPending = false; restPending = false; render(); } });
  let rt = 0;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(render, 120); });
  render();
  SW.rhythm = { render, step, setValue, unwrite };
})();
