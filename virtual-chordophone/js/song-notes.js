/* ==========================================================================
   Virtual Chordophone — song-notes.js                          VC.songNotes
   --------------------------------------------------------------------------
   THE NOTES VIEW and THE DRUM EDITOR (Song Projects design §6, §7.2 —
   Phase 6). One frame takes the pads' place (as the VK hides its keyboard
   while its editor is open); the song panel stays above it.

   NOTES (a chord on the line — double-tap it, or Notes… in its pop-up):
     the VK's note editor, ported. A piano-key ladder at the left, the notes
     as bars on a grid; the chord's window is lit, the rest dimmed.
       • drag a note: time and pitch (it snaps; ⌘/Ctrl: no snap, the VK's);
         drag its right end: its length; Alt/Option-drag: copies (an
         Alt-click that does not move copies nothing)
       • a note moved past the ladder or the grid's ends makes them longer
       • a second finger cancels a drag (everything as it was)
       • tap a note to select it (Shift adds); drag on empty grid: a box
         (the mouse; a finger scrolls); double-tap empty grid: a new note
       • ← → move by the grid, ↑ ↓ a semitone (Shift: an octave);
         Delete; ⌘A ⌘C ⌘X ⌘V; ⌘Z ⇧⌘Z its own Undo; Space: Hear
       • Save Changes: the chord is WRITTEN OUT (✎) — it keeps these notes;
         Back to the chord (its pop-up) lets them go. Cancel: nothing changes
   DRUMS (a beat block — double-tap it, or Drums… in its pop-up): one pass of
     its pattern, an instrument a row. Tap an empty step: a hit; tap a hit:
     gone; drag one to move it (another step, another instrument). It changes
     every pass of that block (a pattern shared with another block is copied).

   Keys are caught at window first while it is open (the pads take letters:
   ⌘C would otherwise play the C pad).

   API  openNotes(ti, i) · openDrums(i) · close() · isOpen()
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC;
  const C = VC.chords, R = VC.rhythm, PL = VC.player, SG = VC.song, T = typeof Theory !== 'undefined' ? Theory : null;   // (a const global: not on window)
  const $ = id => document.getElementById(id);
  const esc = C.escapeHtml;
  const EPS = 1e-6;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const clone = o => JSON.parse(JSON.stringify(o));
  const view = $('notes-view'), keysEl = $('nv-keys'), scroller = $('nv-scroll'), grid = $('nv-grid');
  const titleEl = $('nv-title'), subEl = $('nv-sub'), hintEl = $('nv-hint');
  const toast = m => VC.app.toast(m);
  const BLACK = [1, 3, 6, 8, 10];
  let ed = null;
  let bpx = 60, rowH = 16;

  const song = () => SG.song();
  const meter = () => R.meterOf(song().board.meter);
  const key = () => song().board.key;
  const isOpen = () => !!ed;

  /* ================= THE GRID ================= */
  function step() {
    const m = meter();
    const divs = m.compound ? [1, 1 / 3, 1 / 6] : [1, 1 / 2, 1 / 4, 1 / 8].filter(d => Math.abs(d * m.per - Math.round(d * m.per)) < 1e-9 && d * m.per >= 1);
    let s = 1;
    divs.forEach(d => { if (d * bpx >= 12) s = d; });
    return s;
  }
  const snapTo = (b, free) => (free ? Math.round(b * 96) / 96 : Math.round(b / step()) * step());
  const xOf = b => (b - ed.from) * bpx;
  const bOf = x => ed.from + x / bpx;
  const nameOf = mm => {
    const pc = ((mm - C.tonicMidi(key())) % 12 + 12) % 12;
    let n = '';
    try { n = C.spellPc(pc, key()); } catch (e) { n = ''; }
    return n || ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'][((mm % 12) + 12) % 12];
  };
  const colorOf = mm => (T && T.KEY_COLORS ? T.KEY_COLORS[nameOf(mm).charAt(0)] : null) || '#8fa3bf';

  /* ================= OPENING AND CLOSING ================= */
  function openFrame(mode) {
    if (VC.songPanel) VC.songPanel.prepareEditor();
    view.classList.toggle('drums', mode === 'drums');
    document.body.classList.add('notes-open');
    view.hidden = false;
    PL.releaseAll();
  }
  function openNotes(ti, i) {
    const tr = song() && song().tracks[ti], r = tr && tr.regions[i];
    if (!r || SG.readOnly() || SG.recording()) return false;
    openFrame('notes');
    const d = C.describe(r.chord.spec, r.chord.voice, key());
    ed = {
      mode: 'notes', ti, i, rb: r.b, b0: r.b, b1: r.b + r.d, sound: tr.sound, volume: tr.volume, color: d.color,
      notes: SG.notesFor(ti, i).map(n => ({ m: n.m, b: n.b, d: n.d, s: false })), undo: [], redo: [], changed: false, clip: null, lastTap: null
    };
    titleEl.innerHTML = '<span class="nv-chip" style="--c:' + d.color + '">' + C.labelHTML(d.letter) + '</span> Notes';
    subEl.textContent = 'Track ' + (ti + 1) + ' · ' + where(r.b) + ' → ' + where(r.b + r.d) + (r.notes ? ' · written out' : '');
    layout();
    draw();
    centre();
    hint();
    return true;
  }
  function openDrums(i) {
    const k = song() && song().beat.blocks[i], pat = k && song().pats[k.pat];
    if (!pat || SG.readOnly() || SG.recording()) return false;
    openFrame('drums');
    const used = [];
    pat.hits.forEach(h => { if (used.indexOf(h.i) === -1) used.push(h.i); });
    const order = (window.VirtualInstruments ? VirtualInstruments.INSTRUMENT_IDS : used).filter(id => used.indexOf(id) !== -1);
    used.forEach(id => { if (order.indexOf(id) === -1) order.push(id); });
    ed = {
      mode: 'drums', i, kb: k.b, beats: pat.beats, title: pat.title, rows: order,
      hits: pat.hits.map(h => Object.assign({ i: h.i, b: h.b, g: h.g == null ? 1 : h.g }, h.t ? { t: h.t } : {})), undo: [], redo: [], changed: false,
      shared: song().beat.blocks.some((x, j) => j !== i && x.pat === k.pat)
    };
    titleEl.innerHTML = '<span class="nv-chip beat">▦</span> Drums';
    subEl.textContent = pat.title + ' · one pass of ' + fmtBars(pat.beats) + ' · it changes every pass of this block' + (ed.shared ? ' (the other blocks keep theirs)' : '');
    layout();
    draw();
    hint();
    return true;
  }
  function close(save) {
    if (!ed) return;
    stopHear();
    const e = ed;
    if (save && e.changed && e.mode === 'drums' && !e.hits.length) {   // #44: a beat with no hits is no beat — say so, stay open
      toast('Every hit is gone — a beat needs at least one. To take the beat out, Delete the block in its pop-up.');
      return;
    }
    if (save && e.changed) {
      // found again by where it starts (#2: never by its place in the list, which another edit may have moved)
      if (e.mode === 'notes') {
        const tr = song().tracks[e.ti], idx = tr ? tr.regions.findIndex(r => Math.abs(r.b - e.rb) < 1e-4) : -1;
        if (idx < 0) toast('That chord is not there any more — the notes were not saved');
        else if (SG.edit(e.ti, t => SG.ops.setNotes(t, idx, e.notes))) toast('Written out (✎): it keeps these notes · Back to the chord, in its pop-up, lets them go');
      } else {
        const idx = song().beat.blocks.findIndex(k => Math.abs(k.b - e.kb) < 1e-4);
        if (idx < 0) toast('That beat block is not there any more — the drums were not saved');
        else if (SG.setBlockHits(idx, e.hits)) toast(e.shared ? 'This block has its own drums now · Undo (⌘Z) takes it back' : 'The drums are changed · Undo (⌘Z) takes it back');
      }
    } else if (!save && e.changed) toast('Not saved: as it was');
    ed = null;
    view.hidden = true;
    document.body.classList.remove('notes-open');
    window.dispatchEvent(new Event('resize'));                       // the pads come back
    if (VC.songPanel) VC.songPanel.render();
  }
  const where = b => { const m = meter(), c = Math.round(b * m.per), bar = Math.floor(c / m.barCells), beat = Math.floor((c - bar * m.barCells) / m.per); return 'bar ' + (bar + 1) + ', beat ' + (beat + 1); };
  const fmtBars = beats => { const n = beats / meter().beats; return (Math.round(n * 100) / 100) + (n === 1 ? ' bar' : ' bars'); };

  /* ================= SIZES ================= */
  function layout() {
    const w = Math.max(160, scroller.clientWidth - (parseFloat(getComputedStyle(view).getPropertyValue('--keys-w')) || 52) - 6);
    if (ed.mode === 'notes') {
      const ms = ed.notes.map(n => n.m);
      const lo0 = ms.length ? Math.min.apply(null, ms) : C.tonicMidi(key()) + 0, hi0 = ms.length ? Math.max.apply(null, ms) : lo0 + 12;
      let lo = lo0 - 7, hi = hi0 + 7;
      if (hi - lo < 26) { const c = (hi + lo) / 2; lo = Math.round(c - 13); hi = lo + 26; }
      ed.lo = clamp(lo, 21, 96); ed.hi = clamp(hi, ed.lo + 12, 108);
      ed.from = Math.max(SG.minBeat(), Math.floor(ed.b0 - 1)); ed.to = Math.ceil(ed.b1 + 1);
      bpx = Math.max(innerWidth <= 720 ? 36 : 44, w / (ed.to - ed.from));
      rowH = innerWidth <= 720 ? 18 : 16;
    } else {
      ed.from = 0; ed.to = ed.beats;
      bpx = Math.max(innerWidth <= 720 ? 36 : 48, w / ed.beats);
      rowH = 30;
    }
  }
  function centre() {
    if (ed.mode !== 'notes') return;
    const ms = ed.notes.filter(n => n.b >= ed.b0 - EPS && n.b < ed.b1).map(n => n.m);
    const mid = ms.length ? (Math.min.apply(null, ms) + Math.max.apply(null, ms)) / 2 : (ed.lo + ed.hi) / 2;
    scroller.scrollTop = Math.max(0, (ed.hi - mid) * rowH - scroller.clientHeight / 2);
    scroller.scrollLeft = Math.max(0, xOf(ed.b0) - 30);
  }

  /* ================= DRAWING ================= */
  /* #43 (2026-12-07): a note moved past the ladder or the grid's ends makes them longer — it never disappears out of reach */
  const LO_M = 21, HI_M = 108;                                       // a piano's A0 … C8: where a note can go
  function fit() {
    let lo = ed.lo, hi = ed.hi, from = ed.from, to = ed.to;
    ed.notes.forEach(n => {
      if (n.m - 2 < lo) lo = Math.max(LO_M, n.m - 2);
      if (n.m + 2 > hi) hi = Math.min(HI_M, n.m + 2);
      if (n.b < from) from = Math.floor(n.b);
      if (n.b + n.d > to) to = Math.ceil(n.b + n.d);
    });
    ed.lo = lo; ed.hi = hi; ed.from = Math.max(SG.minBeat(), from); ed.to = Math.min(SG.maxBeat(), to);
  }
  function draw() {
    if (!ed) return;
    const m = meter();
    if (ed.mode === 'notes') {
      fit();
      const rows = ed.hi - ed.lo + 1, W = (ed.to - ed.from) * bpx;
      let k = '';
      for (let mm = ed.hi; mm >= ed.lo; mm--) {
        const pc = ((mm % 12) + 12) % 12, black = BLACK.indexOf(pc) !== -1;
        k += '<button type="button" class="nv-key' + (black ? ' black' : '') + (pc === 0 ? ' c' : '') + '" data-m="' + mm + '" style="height:' + rowH + 'px" tabindex="-1">' + (pc === 0 || mm === ed.hi || mm === ed.lo ? esc(nameOf(mm)) + (Math.floor(mm / 12) - 1) : '') + '</button>';
      }
      keysEl.innerHTML = k;
      keysEl.style.height = (rows * rowH) + 'px';
      let lanes = '';
      for (let mm = ed.hi; mm >= ed.lo; mm--) if (BLACK.indexOf(((mm % 12) + 12) % 12) !== -1) lanes += '<i class="nv-row black" style="top:' + ((ed.hi - mm) * rowH) + 'px;height:' + rowH + 'px"></i>';
      const notes = ed.notes.map((n, j) => '<div class="nv-note' + (n.s ? ' sel' : '') + (n.b < ed.b0 - EPS || n.b >= ed.b1 - EPS ? ' out' : '') + '" data-n="' + j + '" style="left:' + xOf(n.b) + 'px;top:' + ((ed.hi - n.m) * rowH + 1) + 'px;width:' + Math.max(5, n.d * bpx - 1) + 'px;height:' + (rowH - 2) + 'px;--c:' + colorOf(n.m) + '" title="' + esc(nameOf(n.m) + (Math.floor(n.m / 12) - 1) + ' · ' + where(n.b)) + '"><i class="nv-end"></i></div>').join('');
      grid.style.width = W + 'px';
      grid.style.height = (rows * rowH) + 'px';
      grid.style.setProperty('--beat', bpx + 'px');
      grid.style.setProperty('--bar', (m.beats * bpx) + 'px');
      grid.style.setProperty('--bar0', (-(ed.from % m.beats + m.beats) % m.beats * bpx) + 'px');
      grid.innerHTML = lanes +
        '<i class="nv-dim" style="left:0;width:' + Math.max(0, xOf(ed.b0)) + 'px"></i><i class="nv-dim" style="left:' + xOf(ed.b1) + 'px;right:0"></i>' +
        '<i class="nv-win" style="left:' + xOf(ed.b0) + 'px;width:' + ((ed.b1 - ed.b0) * bpx) + 'px;--c:' + ed.color + '"></i>' +
        notes + '<i class="nv-box" id="nv-box" hidden></i><i class="nv-line" id="nv-line" hidden></i>';
    } else {
      const W = ed.beats * bpx;
      keysEl.innerHTML = ed.rows.map(id => '<button type="button" class="nv-key drum" data-i="' + esc(id) + '" style="height:' + rowH + 'px" tabindex="-1">' + esc(instName(id)) + '</button>').join('') +
        '<label class="nv-add" style="height:' + rowH + 'px"><select id="nv-add-row" aria-label="Add an instrument"><option value="">＋ instrument</option>' +
        (window.VirtualInstruments ? VirtualInstruments.INSTRUMENTS : []).filter(x => ed.rows.indexOf(x.id) === -1).map(x => '<option value="' + x.id + '">' + esc(x.label) + '</option>').join('') + '</select></label>';
      keysEl.style.height = ((ed.rows.length + 1) * rowH) + 'px';
      const cells = Math.round(ed.beats * m.per);
      grid.style.width = W + 'px';
      grid.style.height = ((ed.rows.length + 1) * rowH) + 'px';
      grid.style.setProperty('--beat', bpx + 'px');
      grid.style.setProperty('--bar', (m.beats * bpx) + 'px');
      grid.style.setProperty('--bar0', '0px');
      grid.style.setProperty('--cell', (bpx / m.per) + 'px');
      let h = '';
      ed.rows.forEach((id, r) => { h += '<i class="nv-drow" style="top:' + (r * rowH) + 'px;height:' + rowH + 'px"></i>'; });
      h += ed.hits.map((x, j) => { const r = ed.rows.indexOf(x.i); return r < 0 ? '' : '<div class="nv-hit' + (/q/.test(x.t || '') ? ' soft' : '') + (/c/.test(x.t || '') ? ' other' : '') + '" data-h="' + j + '" style="left:' + (xOf(x.b) + bpx / m.per / 2) + 'px;top:' + (r * rowH + rowH / 2) + 'px;--g:' + clamp(x.g, 0.2, 1.5) + '" title="' + esc(instName(x.i) + ' · ' + tonesOf(x.i)[toneIndex(x)].name + ' · ' + where(x.b)) + '"></div>'; }).join('');
      grid.innerHTML = h + '<i class="nv-line" id="nv-line" hidden></i>';
      grid.dataset.cells = cells;
      const add = $('nv-add-row');
      if (add) add.addEventListener('change', () => { if (add.value) { ed.rows.push(add.value); draw(); } });
    }
    $('nv-undo').disabled = !ed.undo.length;
    $('nv-redo').disabled = !ed.redo.length;
    $('nv-save').disabled = !ed.changed;
  }
  /* an instrument's sounds in the order a tap brings them, as in Ostinato Builder (the kit's TONES): hard, soft; the tabla has four */
  const tonesOf = id => (window.VirtualInstruments && VirtualInstruments.tonesOf ? VirtualInstruments.tonesOf(id) : [{ key: '', name: '' }]);
  const toneIndex = x => Math.max(0, tonesOf(x.i).findIndex(t => t.key === (x.t || '')));
  const instName = id => { const x = window.VirtualInstruments && VirtualInstruments.INSTRUMENT_MAP && VirtualInstruments.INSTRUMENT_MAP[id]; return x ? x.label : id; };
  function hint() {
    hintEl.textContent = ed.mode === 'notes'
      ? 'Drag a note to move it (⌘: no snap; Alt: a copy) · its right end for its length · double-tap the grid for a new note · Delete · ⌘Z'
      : 'Tap a step for a hit · tap it again for its soft sound, then to take it away · drag a hit to move it';
  }

  /* ================= UNDO (the editor's own) ================= */
  const notesKey = () => JSON.stringify(ed.notes.map(n => [n.m, Math.round(n.b * 1e5), Math.round(n.d * 1e5)]));
  function keep() {
    ed.undo.push(JSON.stringify(ed.mode === 'notes' ? ed.notes : { hits: ed.hits, rows: ed.rows }));
    if (ed.undo.length > 80) ed.undo.shift();
    ed.redo = [];
    ed.changed = true;
  }
  function back(fromList, toList) {
    if (!fromList.length) return;
    toList.push(JSON.stringify(ed.mode === 'notes' ? ed.notes : { hits: ed.hits, rows: ed.rows }));
    const x = JSON.parse(fromList.pop());
    if (ed.mode === 'notes') ed.notes = x; else { ed.hits = x.hits; ed.rows = x.rows; }
    ed.changed = true;
    draw();
  }

  /* ================= SOUND ================= */
  let heard = null;
  const freq = mm => 440 * Math.pow(2, (mm - 69) / 12);
  const volOf = () => (ed && typeof ed.volume === 'number' ? ed.volume : 1);   // (a nit: `|| 1` played a volume-0 track at full)
  function blip(mm) {
    PL.audio();
    Audio.schedule('chords', [freq(mm)], ed.sound, Audio.ensure().currentTime + 0.01, 0.3, 0.9 * volOf());
  }
  let kit = null, timed = null, kitBus = null;
  function drum(i, at, g, tone) {
    PL.audio();
    const ctx = Audio.ensure();
    if (!kit && window.VirtualInstruments) {
      // the kit plays through the TIMED context, as the player's does (#19: on the plain one, Hear played every hit at
      // once), at the Beat level of Sound (a nit: the previews skipped it)
      timed = window.EVMCountIn && EVMCountIn.timed ? EVMCountIn.timed(ctx) : null;
      kitBus = ctx.createGain();
      kitBus.connect(ctx.destination);
      kit = VirtualInstruments.createKit({ audioContext: timed ? timed.ctx : ctx, destination: kitBus });
      kit.unlock();
    }
    if (!kit) return;
    const p = VC.app.prefsRaw ? VC.app.prefsRaw() : {};
    kitBus.gain.value = p.beatLevel == null ? 0.9 : p.beatLevel;
    const vol = song() ? song().beat.volume : 1;
    const go = () => { try { kit.play(i, { gain: (g == null ? 1 : g) * vol, tone: tone || '' }); } catch (e) {} };
    if (at && timed) timed.soundAt(at, go); else go();
  }
  /* Hear: the chord's window (or one pass of the drums), with a line moving along */
  function hear() {
    if (heard) { stopHear(); return; }
    PL.audio();
    const ctx = Audio.ensure(), spb = 60 / (song().board.bpm || 100), t0 = ctx.currentTime + 0.08;
    heard = { ids: [], t0, spb, from: ed.mode === 'notes' ? ed.b0 : 0, to: ed.mode === 'notes' ? ed.b1 : ed.beats };
    if (ed.mode === 'notes') {
      if (window.Samples && Samples.isSampled(ed.sound)) Samples.want(ed.sound);   // (a nit: a recorded instrument was never asked for)
      ed.notes.forEach(n => {
        if (n.b < ed.b0 - EPS || n.b >= ed.b1 - EPS) return;
        const at = t0 + (n.b - ed.b0) * spb;
        heard.ids.push(Audio.schedule('chords', [freq(n.m)], ed.sound, at, Math.max(0.03, n.d * spb), 0.8 * volOf()));
      });
    } else ed.hits.forEach(x => drum(x.i, t0 + x.b * spb, x.g, x.t));
    $('nv-hear').classList.add('on');
    const line = () => {
      if (!heard || !ed) return;
      const b = heard.from + (Audio.ensure().currentTime - heard.t0) / heard.spb, el = $('nv-line');
      if (b >= heard.to) { stopHear(true); return; }              // played through: the last drums ring out
      if (el) { el.hidden = b < heard.from; el.style.left = xOf(b) + 'px'; }
      heard.raf = requestAnimationFrame(line);
    };
    heard.raf = requestAnimationFrame(line);
  }
  function stopHear(ended) {
    if (!heard) return;
    if (kit && kit.hush) kit.hush(ended === true);
    heard.ids.forEach(id => Audio.stop(id));
    cancelAnimationFrame(heard.raf);
    heard = null;
    const el = $('nv-line'); if (el) el.hidden = true;
    const b = $('nv-hear'); if (b) b.classList.remove('on');
  }

  /* ================= POINTERS ================= */
  let drag = null;
  const gridPoint = e => { const r = grid.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  grid.addEventListener('pointerdown', e => {
    if (!ed || (e.button !== undefined && e.button > 0)) return;
    e.preventDefault();
    if (drag && drag.id !== e.pointerId) { cancelDrag(); return; }   // #45 (§13): a second finger cancels the drag — all as it was
    try { grid.setPointerCapture(e.pointerId); } catch (err) {}
    const p = gridPoint(e), touch = e.pointerType === 'touch';
    if (ed.mode === 'drums') { downDrums(e, p); return; }
    const nEl = e.target.closest('.nv-note');
    if (nEl) {
      let j = +nEl.dataset.n;
      const n = ed.notes[j];
      if (e.shiftKey) { n.s = !n.s; draw(); return; }
      if (!n.s) { ed.notes.forEach(x => { x.s = false; }); n.s = true; }
      const before = JSON.stringify(ed.notes), beforeKey = notesKey();
      if (e.altKey) {                                               // Alt-drag: copies, and the copies move
        const picked = ed.notes.filter(x => x.s), k = picked.indexOf(n);
        const copies = picked.map(x => ({ m: x.m, b: x.b, d: x.d, s: true }));
        ed.notes.forEach(x => { x.s = false; });
        ed.notes = ed.notes.concat(copies);
        j = ed.notes.indexOf(copies[Math.max(0, k)]);
      }
      const r = nEl.getBoundingClientRect();
      const kind = e.clientX > r.right - 9 && r.width > 16 ? 'len' : 'move';
      drag = { id: e.pointerId, kind, x0: e.clientX, y0: e.clientY, j, before, beforeKey, alt: !!e.altKey, orig: ed.notes.map(x => ({ b: x.b, m: x.m, d: x.d })), lastM: ed.notes[j].m, moved: false };
      blip(ed.notes[j].m);
      draw();
      return;
    }
    // empty grid: a box (the mouse) or a scroll (a finger); a double-tap: a new note
    drag = { id: e.pointerId, kind: touch ? 'pan' : 'box', x0: e.clientX, y0: e.clientY, p0: p, sl: scroller.scrollLeft, st: scroller.scrollTop, add: e.shiftKey, moved: false };
  });
  grid.addEventListener('pointermove', e => {
    if (!ed || !drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
    drag.moved = true;
    if (ed.mode === 'drums') { moveDrums(e, dx, dy); return; }
    if (drag.kind === 'pan') { scroller.scrollLeft = drag.sl - dx; scroller.scrollTop = drag.st - dy; return; }
    if (drag.kind === 'box') {
      const p = gridPoint(e), x1 = Math.min(p.x, drag.p0.x), x2 = Math.max(p.x, drag.p0.x), y1 = Math.min(p.y, drag.p0.y), y2 = Math.max(p.y, drag.p0.y);
      const box = $('nv-box');
      if (box) { box.hidden = false; Object.assign(box.style, { left: x1 + 'px', top: y1 + 'px', width: (x2 - x1) + 'px', height: (y2 - y1) + 'px' }); }
      ed.notes.forEach((n, j) => {
        const nx1 = xOf(n.b), nx2 = nx1 + n.d * bpx, ny1 = (ed.hi - n.m) * rowH, ny2 = ny1 + rowH;
        const inside = nx2 > x1 && nx1 < x2 && ny2 > y1 && ny1 < y2;
        n.s = inside || (drag.add && n.s);
      });
      grid.querySelectorAll('.nv-note').forEach(el => el.classList.toggle('sel', !!ed.notes[+el.dataset.n].s));
      return;
    }
    const o = drag.orig[drag.j];
    if (drag.kind === 'move') {
      const nb = snapTo(o.b + dx / bpx, e.metaKey || e.ctrlKey);   // ⌘ / Ctrl: no snap (the VK's)
      const db = nb - o.b, dm = Math.round(-dy / rowH);
      ed.notes.forEach((n, j) => { if (!n.s) return; n.b = clamp(drag.orig[j].b + db, SG.minBeat(), SG.maxBeat() - 1 / 16); n.m = clamp(drag.orig[j].m + dm, LO_M, HI_M); });
      if (ed.notes[drag.j].m !== drag.lastM) { drag.lastM = ed.notes[drag.j].m; blip(drag.lastM); }
    } else {
      const ne = snapTo(o.b + o.d + dx / bpx, e.metaKey || e.ctrlKey), dd = Math.max(step(), ne - o.b) - o.d;
      ed.notes.forEach((n, j) => { if (n.s) n.d = Math.max(Math.min(step(), 1 / 16), drag.orig[j].d + dd); });
    }
    draw();
  });
  function up(e) {
    if (!ed || !drag || drag.id !== e.pointerId) return;
    const d = drag;
    drag = null;
    if (ed.mode === 'drums') { upDrums(e, d); return; }
    const box = $('nv-box'); if (box) box.hidden = true;
    if (d.alt && !d.moved) { ed.notes = JSON.parse(d.before); draw(); return; }   // #24: an Alt-click that never moved copies nothing
    if (d.kind === 'move' || d.kind === 'len') {
      if (notesKey() !== d.beforeKey) { ed.undo.push(d.before); ed.redo = []; ed.changed = true; if (ed.undo.length > 80) ed.undo.shift(); }   // (only picking a note changes nothing)
      draw();
      return;
    }
    if (d.moved || e.type !== 'pointerup') { draw(); return; }
    // a tap on empty grid: the second of two, a new note; else nothing selected
    const now = performance.now(), p = d.p0;
    if (ed.lastTap && now - ed.lastTap.t < 420 && Math.abs(ed.lastTap.x - p.x) < 14 && Math.abs(ed.lastTap.y - p.y) < 14) {
      ed.lastTap = null;
      keep();
      const mm = clamp(ed.hi - Math.floor(p.y / rowH), LO_M, HI_M), b = Math.max(SG.minBeat(), Math.floor(bOf(p.x) / step() + EPS) * step());
      ed.notes.forEach(x => { x.s = false; });
      ed.notes.push({ m: mm, b, d: Math.max(step(), meter().compound ? 1 / 3 : 1 / 2), s: true });
      blip(mm);
      draw();
      return;
    }
    ed.lastTap = { t: now, x: p.x, y: p.y };
    if (!d.add) { ed.notes.forEach(x => { x.s = false; }); draw(); }
  }
  /* put back what a drag has changed so far, and forget it (a second finger, #45) */
  function cancelDrag() {
    const d = drag;
    drag = null;
    if (!d || !ed) return;
    const box = $('nv-box'); if (box) box.hidden = true;
    if (ed.mode === 'drums') { if (d.before) { const x = JSON.parse(d.before); ed.hits = x.hits; ed.rows = x.rows; } }
    else if (d.before) ed.notes = JSON.parse(d.before);
    draw();
  }
  ['pointerup', 'pointercancel'].forEach(t => grid.addEventListener(t, up));
  grid.addEventListener('contextmenu', e => e.preventDefault());
  keysEl.addEventListener('pointerdown', e => {
    const k = e.target.closest('.nv-key');
    if (!k || !ed) return;
    if (ed.mode === 'notes') blip(+k.dataset.m); else drum(k.dataset.i);
  });

  /* drums: a tap on an empty step, a hit; on a hit, its next sound, and after the last one gone; a drag, moved */
  function cellAt(p) {
    const m = meter(), per = m.per;
    const r = Math.floor(p.y / rowH), c = Math.floor(p.x / (bpx / per));
    return { r, b: clamp(c / per, 0, ed.beats - 1 / per) };
  }
  function downDrums(e, p) {
    const hEl = e.target.closest('.nv-hit');
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, p0: p, j: hEl ? +hEl.dataset.h : -1, before: JSON.stringify({ hits: ed.hits, rows: ed.rows }), moved: false, sl: scroller.scrollLeft, touch: e.pointerType === 'touch' };
    if (hEl) { const x = ed.hits[drag.j]; drag.orig = { b: x.b, i: x.i }; }
  }
  function moveDrums(e, dx, dy) {
    if (drag.j < 0) { if (drag.touch) scroller.scrollLeft = drag.sl - dx; return; }
    const x = ed.hits[drag.j], per = meter().per;
    const nb = clamp(Math.round((drag.orig.b + dx / bpx) * per) / per, 0, ed.beats - 1 / per);
    const r = clamp(ed.rows.indexOf(drag.orig.i) + Math.round(dy / rowH), 0, ed.rows.length - 1);
    const ni = ed.rows[r];
    if (ni !== x.i) drum(ni, 0, x.g, x.t);
    x.b = nb; x.i = ni;
    draw();
  }
  function upDrums(e, d) {
    if (e.type !== 'pointerup') { draw(); return; }
    const per = meter().per, sameStep = (x, y) => x.i === y.i && Math.abs(x.b - y.b) < 0.5 / per;
    if (d.moved) {
      if (d.j >= 0) {
        const x = ed.hits[d.j];                                     // dropped on a step that has that hit already: one hit there (#24)
        if (x) ed.hits = ed.hits.filter((y, k) => k === d.j || !sameStep(x, y));
        if (JSON.stringify({ hits: ed.hits, rows: ed.rows }) !== d.before) { ed.undo.push(d.before); ed.redo = []; ed.changed = true; }
      }
      draw();
      return;
    }
    const again = j => {                                             // a tap on a hit: its next sound, then gone
      const x = ed.hits[j], next = tonesOf(x.i)[toneIndex(x) + 1];
      keep();
      if (next) { x.t = next.key; drum(x.i, 0, x.g, x.t); } else ed.hits.splice(j, 1);
      draw();
    };
    if (d.j >= 0) { again(d.j); return; }
    const c = cellAt(d.p0);
    if (c.r < 0 || c.r >= ed.rows.length) return;
    const want = { i: ed.rows[c.r], b: c.b, g: 1 };
    const there = ed.hits.findIndex(y => sameStep(want, y));
    if (there >= 0) { again(there); return; }                        // a tap beside a hit's dot is that hit (#24: never two)
    keep();
    ed.hits.push(want);
    drum(ed.rows[c.r], 0, 1);
    draw();
  }

  /* ================= KEYS (caught first while it is open) ================= */
  window.addEventListener('keydown', e => {
    if (!ed) return;
    if (VC.app.sheetOpen() || VC.app.keysTaken(e)) return;          // (app.js: who has the keys)
    const cmd = e.metaKey || e.ctrlKey, k = e.key;
    const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (cmd && (k === 'z' || k === 'Z')) { stop(); if (e.shiftKey) back(ed.redo, ed.undo); else back(ed.undo, ed.redo); return; }
    if (k === ' ' || e.code === 'Space') { stop(); if (!e.repeat) hear(); return; }
    if (k === 'Escape') { stop(); if (ed.mode === 'notes' && ed.notes.some(n => n.s)) { ed.notes.forEach(n => { n.s = false; }); draw(); } else close(false); return; }
    if (k === 'Enter' && cmd) { stop(); close(true); return; }
    if (ed.mode === 'notes') {
      const sel = ed.notes.filter(n => n.s);
      if (cmd && (k === 'a' || k === 'A')) { stop(); ed.notes.forEach(n => { n.s = true; }); draw(); return; }
      if (cmd && (k === 'c' || k === 'C' || k === 'x' || k === 'X') && sel.length) {
        stop();
        const b0 = Math.min.apply(null, sel.map(n => n.b)), e1 = Math.max.apply(null, sel.map(n => n.b + n.d));
        ed.clip = { span: e1 - b0, notes: sel.map(n => ({ m: n.m, b: n.b - b0, d: n.d })), at: b0 };
        if (k === 'x' || k === 'X') { keep(); ed.notes = ed.notes.filter(n => !n.s); draw(); }
        toast((k === 'x' || k === 'X' ? 'Cut ' : 'Copied ') + sel.length + ' note' + (sel.length === 1 ? '' : 's'));
        return;
      }
      if (cmd && (k === 'v' || k === 'V') && ed.clip) {           // pasted just after what was copied (again: after that), selected
        stop();
        keep();
        const at = ed.clip.at + ed.clip.span;
        ed.notes.forEach(n => { n.s = false; });
        ed.clip.notes.forEach(n => ed.notes.push({ m: n.m, b: at + n.b, d: n.d, s: true }));
        ed.clip.at = at;
        draw();
        return;
      }
      if ((k === 'Delete' || k === 'Backspace') && sel.length) { stop(); keep(); ed.notes = ed.notes.filter(n => !n.s); draw(); return; }
      if (sel.length && (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown')) {
        stop();
        keep();
        const dt = k === 'ArrowLeft' ? -step() : k === 'ArrowRight' ? step() : 0, dm = k === 'ArrowUp' ? (e.shiftKey ? 12 : 1) : k === 'ArrowDown' ? (e.shiftKey ? -12 : -1) : 0;
        sel.forEach(n => { n.b = clamp(n.b + dt, SG.minBeat(), SG.maxBeat() - 1 / 16); n.m = clamp(n.m + dm, LO_M, HI_M); });
        if (dm) blip(sel[0].m);
        draw();
        return;
      }
    }
    if (!cmd) stop();                                               // letters would play the pads underneath
  }, true);

  /* ================= THE BAR ================= */
  $('nv-cancel').addEventListener('click', () => close(false));
  $('nv-save').addEventListener('click', () => close(true));
  $('nv-hear').addEventListener('click', e => { e.currentTarget.blur(); hear(); });
  $('nv-undo').addEventListener('click', e => { e.currentTarget.blur(); back(ed.undo, ed.redo); });
  $('nv-redo').addEventListener('click', e => { e.currentTarget.blur(); back(ed.redo, ed.undo); });
  window.addEventListener('resize', () => { if (ed && !drag) { layout(); draw(); } });

  VC.songNotes = { openNotes, openDrums, close, isOpen };
})();
