/* ==========================================================================
   Virtual Chordophone — app.js                                 VC.app
   --------------------------------------------------------------------------
   The page: the chord boxes (most of the screen), the modifier rail, the two
   bars, the popovers and sheets. What is kept, and how, is store.js /
   library.js; lessons are lessons.js; the rail's tabs are rail.js.

   A CHORD BOX has three parts (2026-11-22, the user):
     • the main area = STRIKE       the whole chord once, ringing while held
     • HOLD (bottom-left corner)    the chord's pre-built rhythm, in step with the BPM
     • ⚙ (top-right corner)         its settings: Rhythm · Chord & notes
   Keys: F S D A · G R · E W Q · 1–5 (and T on My board) strike; with Shift
   held, or Caps Lock on, they Hold. Z X C V B are the modifier tabs. Space =
   Play / Stop.

   2026-12-02 (Chordophone 1.5 Design, every recommendation taken):
     • any key, any of Theory's 19 scales; Basic · Full · Extended · Extreme · My board
     • the modifier rail (rail.js): hold 7 and strike D = D7
     • Edit the board (✎): add, take away, move, duplicate and label boxes, up to 16
     • the family's bottom bar: ▶ · beat dots │ Setup · Sound/Look · Options │ Present,
       the board chip and ✎ as the right hand; the Library chip top right
   The skeleton (1.0, folder virtual-chordophone/) is not here: a room in
   Layout settings plus a workspace now does what it did.
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC;
  const C = VC.chords, R = VC.rhythm, PL = VC.player, S = VC.store;
  const T = Theory;
  const $ = id => document.getElementById(id);
  const esc = C.escapeHtml;
  const boxesEl = $('boxes');
  const lessons = () => VC.lessons;
  const can = what => !VC.lessons || VC.lessons.can(what);

  /* ================= STATE ================= */
  let W = S.blankWs();                      // the workspace on screen (library.js opens one with load())
  const PR = S.prefs();                     // this computer's preferences
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const meter = () => R.meterOf(W.meter);
  let editing = false;                      // Edit the board
  function changed() { if (VC.library) VC.library.changed(); }
  function prefsChanged() { S.savePrefs(); }

  /* ================= A BOX ================= */
  const isMine = id => /^b\d+$/.test(id);
  const boxOf = id => W.boxes[id] || {};
  const roleOf = id => (isMine(id) ? boxOf(id).role || null : id);
  /* its chord without the rail: its own (fixed), else the scale's for its place */
  function baseSpec(id) {
    const b = boxOf(id);
    return C.parse(b.spec) || (roleOf(id) ? C.defaultSpec(roleOf(id)) : C.defaultSpec('f'));
  }
  const follows = id => !boxOf(id).spec && !!roleOf(id);
  /* own notes play only while the box's chord is the one they were made for (D8) */
  function voiceOf(id) {
    const b = boxOf(id);
    if (!b.voice) return null;
    if (b.voiceFor && !C.sameSpec(b.voiceFor, baseSpec(id))) return null;
    return C.cleanVoice(b.voice);
  }
  const railOn = () => can('rail') && PR.rail;
  const heldMods = () => (railOn() ? VC.rail.held() : []);
  /* what it plays now: the rail's tabs on top (a box with its own notes keeps them) */
  function specOf(id) {
    const base = baseSpec(id);
    return voiceOf(id) ? base : C.withHeld(base, heldMods()) || base;
  }
  const rhythmOf = id => R.clean(boxOf(id).rhythm || R.defaultRhythm(meter()), meter());
  const midisOf = id => C.midis(specOf(id), voiceOf(id), W.key);
  function setBox(id, patch) {
    const b = Object.assign({}, boxOf(id), patch);
    Object.keys(b).forEach(k => { if (b[k] === null || b[k] === undefined) delete b[k]; });
    if (isMine(id) && !b.role && !b.spec) b.spec = baseSpec(id);
    W.boxes[id] = b;
    changed();
    renderBox(id);
    if (sheetPlace === id && isOpen('box-sheet')) renderBoxSheet();
  }
  const shownOf = ws => (ws.set === 'mine' ? ws.board.slice() : C.placesOf(ws.set));
  const shown = () => shownOf(W);

  /* ---------------- computer keys (§6.4, D12) ---------------- */
  function keyAssign() {
    const out = {};
    if (W.set !== 'mine') { shown().forEach(p => { out[p] = p.toUpperCase(); }); return out; }
    const used = new Set();
    const take = (id, k) => { out[id] = k; used.add(k); };
    W.board.forEach(id => { const b = boxOf(id); if (!b.spec && b.role && !used.has(b.role.toUpperCase())) take(id, b.role.toUpperCase()); });
    W.board.forEach(id => {
      if (out[id]) return;
      const sp = baseSpec(id);
      const p = C.PLACES.find(pl => !used.has(pl.toUpperCase()) && C.sameSpec(C.defaultSpec(pl), sp));
      if (p) take(id, p.toUpperCase());
    });
    const spare = ['T', '1', '2', '3', '4', '5', 'F', 'S', 'D', 'A', 'G', 'R', 'E', 'W', 'Q'];
    W.board.forEach(id => { if (out[id]) return; const k = spare.find(x => !used.has(x)); if (k) take(id, k); });
    return out;
  }
  let keysNow = {};
  const keyLabel = id => keysNow[id] || '';
  function codeMap() {
    const m = {};
    Object.keys(keysNow).forEach(id => {
      const k = keysNow[id];
      if (/^\d$/.test(k)) { m['Digit' + k] = id; m['Numpad' + k] = id; } else m['Key' + k] = id;
    });
    return m;
  }

  /* ================= THE BOXES ================= */
  const GEAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
  const HOLD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>';
  const GRIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg>';
  const DUP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>';
  const XICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function nameParts(id) {
    const d = C.describe(specOf(id), voiceOf(id), W.key);
    return { d, big: PR.names === 'letter' ? d.letter : d.roman, small: PR.names === 'letter' ? d.roman : d.letter };
  }
  function stripHtml(id) {
    const r = rhythmOf(id), m = meter();
    const M = Math.max(1, midisOf(id).length);
    const pat = R.pattern(r, m, M);
    if (pat.held) return '<div class="box-strip held"><i class="held-bar"></i></div>';
    const strip = R.stripOf(pat);
    const hOf = {};
    pat.strikes.forEach(st => {
      if (st.random) hOf[st.c] = -1;
      else if (st.n && st.n.length < M) hOf[st.c] = st.n.reduce((a, b) => a + b, 0) / st.n.length / Math.max(1, M - 1);
    });
    let h = '<div class="box-strip">';
    for (let b = 0; b < m.beats; b++) {
      h += '<span class="sg">';
      for (let i = b * m.per; i < (b + 1) * m.per; i++) {
        const hh = hOf[i];
        h += '<i class="c ' + strip[i].toLowerCase() + (hh !== undefined ? ' dot' : '') + '" data-i="' + i + '"' + (hh !== undefined ? ' style="--h:' + (hh < 0 ? 0.5 : hh).toFixed(2) + '"' : '') + '></i>';
      }
      h += '</span>';
    }
    return h + '</div>';
  }
  const gearShown = () => can('rhythm') || can('editChord') || can('ownNotes');
  function boxHtml(id) {
    const { d, big, small } = nameParts(id);
    const b = boxOf(id);
    const rd = R.describe(rhythmOf(id), meter());
    const own = !!voiceOf(id);
    const tones = PR.showNotes ? '<div class="box-tones">' + d.tones.map(t => '<span style="--tc:' + t.color + '">' + esc(t.name) + '</span>').join('') + '</div>' : '';
    const label = b.label ? '<div class="box-label">' + esc(b.label) + '</div>' : '';
    const k = keyLabel(id);
    const cls = 'box' + (PL.isSounding(id) ? ' on' : '') + (own ? ' own' : '') + (d.inScale ? '' : ' outside') + (editing ? ' editing' : '') + (dragging && dragging.id === id ? ' dragging' : '');
    let h = '<div class="' + cls + '" data-place="' + id + '" style="--c:' + d.color + '">' +
      '<div class="box-main" data-part="main" role="button" aria-label="' + (editing ? 'Change ' : 'Strike ') + esc(d.roman) + '" title="' + (editing ? 'Change this chord' : 'Strike' + (k ? ' (' + k + ')' : '')) + '">' +
        (k ? '<span class="box-key" aria-hidden="true">' + k + '</span>' : '') +
        '<div class="box-face">' + label + '<div class="box-name" style="--s:' + C.nameScale(big) + '">' + C.labelHTML(big) + '</div>' +
        '<div class="box-sub">' + C.labelHTML(small) + '</div>' + tones + '</div>' +
        (editing ? '' : '<div class="box-foot">' + stripHtml(id) + '<div class="box-rhythm">' + esc(rd.title) + '</div></div>') +
      '</div>';
    if (editing) {
      h += '<button class="box-x" data-part="remove" type="button" aria-label="Take ' + esc(d.roman) + ' away" title="Take it away">' + XICON + '</button>' +
        '<div class="box-grip" data-part="grip" role="button" aria-label="Move ' + esc(d.roman) + '" title="Drag to move">' + GRIP + '</div>' +
        '<button class="box-dup" data-part="dup" type="button" aria-label="Duplicate ' + esc(d.roman) + '" title="Duplicate">' + DUP + '</button>';
    } else {
      if (gearShown()) h += '<button class="box-gear" data-part="gear" type="button" aria-label="Settings for ' + esc(d.roman) + '" title="This chord’s settings">' + GEAR + '</button>';
      h += '<div class="box-hold" data-part="hold" role="button" aria-label="Hold ' + esc(d.roman) + ': its rhythm" title="Hold: the chord’s rhythm' + (k ? ' (Shift+' + k + ', or Caps Lock)' : '') + '">' + HOLD + '<span>Hold</span></div>';
    }
    return h + '</div>';
  }
  function renderBoxes() {
    keysNow = keyAssign();
    const ids = shown();
    let h = ids.map(boxHtml).join('');
    if (editing && ids.length < S.MAX_BOXES) h += '<button class="box add-box" data-part="add" type="button"><span>+</span>Add a chord</button>';
    boxesEl.innerHTML = h;
    layoutBoxes();
  }
  function renderBox(id) {
    const el = boxesEl.querySelector('.box[data-place="' + id + '"]');
    if (!el) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = boxHtml(id);
    const nu = tmp.firstChild;
    el.className = nu.className;                       // keep a press in progress: swap the insides, not the box
    el.style.cssText = nu.style.cssText;
    el.innerHTML = nu.innerHTML;
  }
  /* THE GRID (§6.2): for any count up to 16, the columns that give the biggest boxes (wider than tall, not
     too much), a short last row centred. THE RAIL (D6): a row under the boxes, or a column at the left,
     whichever leaves the boxes bigger. */
  function bestGrid(n, w, h, gap) {
    let best = null;
    for (let cols = 1; cols <= n; cols++) {
      const rows = Math.ceil(n / cols);
      if ((rows - 1) * cols >= n) continue;
      const bw = (w - gap * (cols - 1)) / cols, bh = (h - gap * (rows - 1)) / rows;
      if (bw <= 0 || bh <= 0) continue;
      const ar = bw / bh;
      const score = Math.min(bw, bh) * (ar >= 0.8 && ar <= 2.3 ? 1 : 0.85) - (rows * cols - n) * 0.5;
      if (!best || score > best.score) best = { cols, rows, score };
    }
    return best || { cols: 1, rows: n, score: 0 };
  }
  function layoutBoxes() {
    const stage = $('stage');
    const n = boxesEl.children.length || 1;
    const sw = stage.clientWidth || window.innerWidth, sh = stage.clientHeight || window.innerHeight;
    const gap = sw < 760 ? 8 : 12;
    const railShown = !$('rail').hidden && !$('rail').classList.contains('empty');
    const big = sw >= 1500;
    const rowH = big ? 84 : sw < 480 ? 52 : 62, colW = big ? 120 : 96;
    let col = false;
    if (railShown) {
      const a = bestGrid(n, sw - 2 * gap, sh - rowH - 2 * gap, gap), b = bestGrid(n, sw - colW - 2 * gap, sh - 2 * gap, gap);
      col = b.score > a.score * 1.08;
    }
    stage.classList.toggle('rail-col', railShown && col);
    const g = col ? bestGrid(n, sw - colW - 2 * gap, sh - 2 * gap, gap) : bestGrid(n, sw - 2 * gap, sh - (railShown ? rowH : 0) - 2 * gap, gap);
    boxesEl.style.setProperty('--cols', g.cols * 2);
    boxesEl.style.setProperty('--rows', g.rows);
    const kids = Array.from(boxesEl.children);
    const last = n - (g.rows - 1) * g.cols;               // boxes in the last row
    kids.forEach((el, i) => {
      el.style.gridColumn = '';
      if (last < g.cols && i === (g.rows - 1) * g.cols) el.style.gridColumn = (g.cols - last + 1) + ' / span 2';
    });
  }

  /* lit while sounding; a flash and the strip's cell on every strike */
  function light(id, on) {
    const el = boxesEl.querySelector('.box[data-place="' + id + '"]');
    if (el) el.classList.toggle('on', !!on);
  }
  PL.onHit(info => {
    const el = boxesEl.querySelector('.box[data-place="' + info.place + '"]');
    if (!el) return;
    el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit');
    if (info.cell != null) {
      el.querySelectorAll('.box-strip .c.now').forEach(c => c.classList.remove('now'));
      const c = el.querySelector('.box-strip .c[data-i="' + info.cell + '"]');
      if (c) c.classList.add('now');
    }
  });

  /* ================= THE RAIL ================= */
  const MOD_LABEL = id => {
    const f = C.MOD_BY_ID[id];
    if (!f) return '';
    if (id === 'b7') return '7';
    return f.figs ? '<span class="figs"><i>' + f.figs.join('</i><i>') + '</i></span>' : esc(f.name);
  };
  VC.rail.init({
    el: $('rail'),
    slots: () => W.mods,
    label: MOD_LABEL,
    title: id => (C.MOD_BY_ID[id] ? C.MOD_BY_ID[id].does : id),
    sounding: () => shown().some(id => PL.isSounding(id)),
    onChange: () => { shown().forEach(renderBox); PL.revoice(); }
  });
  function renderRail() {
    const el = $('rail');
    el.hidden = !railOn() || editing;
    VC.rail.render();
  }

  /* ================= PLAYING THE BOXES ================= */
  const pointers = new Map();
  let dragging = null;
  boxesEl.addEventListener('pointerdown', e => {
    const box = e.target.closest('.box');
    if (!box) return;
    if (e.button !== undefined && e.button > 0) return;
    const partEl = e.target.closest('[data-part]');
    const part = partEl ? partEl.dataset.part : 'main';
    if (editing) {
      if (part === 'grip') startDrag(e, box.dataset.place);
      return;                                                    // everything else is a click (below)
    }
    if (part === 'gear') return;
    e.preventDefault();
    const target = partEl || box;
    try { target.setPointerCapture(e.pointerId); } catch (err) {}
    VC.rail.struck();
    const key = PL.press(box.dataset.place, part === 'hold' ? 'pattern' : 'strike');
    target.classList.add('pressed');
    pointers.set(e.pointerId, { key, el: target });
  });
  function endPointer(e) {
    if (dragging && dragging.pointerId === e.pointerId) { endDrag(); return; }
    const hold = pointers.get(e.pointerId);
    if (!hold) return;
    pointers.delete(e.pointerId);
    hold.el.classList.remove('pressed');
    if (hold.key) PL.release(hold.key);
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => boxesEl.addEventListener(t, endPointer));
  boxesEl.addEventListener('pointermove', e => { if (dragging && dragging.pointerId === e.pointerId) moveDrag(e); });
  boxesEl.addEventListener('click', e => {
    const box = e.target.closest('.box');
    if (!box) return;
    const partEl = e.target.closest('[data-part]');
    const part = partEl ? partEl.dataset.part : 'main';
    if (!editing) { if (part === 'gear') openBoxSheet(box.dataset.place); return; }
    if (part === 'add') { openChordPicker('add'); return; }
    if (part === 'remove') { removeBox(box.dataset.place); return; }
    if (part === 'dup') { duplicateBox(box.dataset.place); return; }
    if (part === 'grip') return;
    openBoxSheet(box.dataset.place);
  });
  boxesEl.addEventListener('contextmenu', e => e.preventDefault());

  /* the computer's keys */
  const keysDown = new Map();
  const typing = el => !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
  const anySheet = () => !!topSheet();
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (popOpen) { closePop(); e.preventDefault(); return; }
      if (topSheet()) { closeSheet(topSheet()); e.preventDefault(); return; }
      if (editing) { setEditing(false); e.preventDefault(); return; }
      if (document.body.classList.contains('present')) { setPresent(false); e.preventDefault(); }
      return;
    }
    if (typing(document.activeElement) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (anySheet()) return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (e.repeat) return;
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') document.activeElement.blur();
      togglePlay();
      return;
    }
    if (editing) return;
    if (railOn() && VC.rail.keydown(e)) return;
    const id = codeMap()[e.code];
    if (!id) return;
    e.preventDefault();
    if (e.repeat || keysDown.has(e.code)) return;
    const hold = e.shiftKey || (e.getModifierState && e.getModifierState('CapsLock'));
    VC.rail.struck();
    const key = PL.press(id, hold ? 'pattern' : 'strike');
    keysDown.set(e.code, key);
    const el = boxesEl.querySelector('.box[data-place="' + id + '"] [data-part="' + (hold ? 'hold' : 'main') + '"]');
    if (el) { el.classList.add('pressed'); keysDown.set(e.code + ':el', el); }
  });
  document.addEventListener('keyup', e => {
    if (VC.rail.keyup(e)) return;
    if (!keysDown.has(e.code)) return;
    const key = keysDown.get(e.code);
    const el = keysDown.get(e.code + ':el');
    keysDown.delete(e.code); keysDown.delete(e.code + ':el');
    if (el) el.classList.remove('pressed');
    if (key) PL.release(key);
  });
  window.addEventListener('blur', () => {
    keysDown.forEach((v, k) => { if (!k.endsWith(':el') && v) PL.release(v); else if (v && v.classList) v.classList.remove('pressed'); });
    keysDown.clear();
  });

  /* ================= EDIT THE BOARD (§6) ================= */
  function nextId() {
    let n = 0;
    Object.keys(W.boxes).forEach(id => { const m = /^b(\d+)$/.exec(id); if (m) n = Math.max(n, +m[1]); });
    return 'b' + (n + 1);
  }
  /* the first change on a set board makes it My board: a copy of the boxes as they were, in order */
  function ensureMine() {
    if (W.set === 'mine') return;
    W.board.forEach(id => { delete W.boxes[id]; });
    const ids = shown();
    W.board = [];
    ids.forEach(p => {
      const id = nextId();
      W.boxes[id] = Object.assign(S.clone(boxOf(p)), { role: p });
      W.board.push(id);
    });
    W.set = 'mine';
    toast('This is now My board — Basic, Full, Extended and Extreme are still in the board chip');
  }
  function setEditing(on) {
    if (on && !can('editBoard')) return;
    if (on && W.set !== 'mine' && W.board.length) { W.set = 'mine'; toast('Editing My board'); changed(); }
    editing = !!on;
    PL.releaseAll();
    document.body.classList.toggle('editing', editing);
    $('edit-btn').setAttribute('aria-pressed', editing ? 'true' : 'false');
    $('edit-banner').hidden = !editing;
    closePop();
    renderRail();
    renderBar();
    renderBoxes();
  }
  /* a set board's box, once ensureMine has made it My board: the box in the same position */
  function mineId(id) {
    const i = shown().indexOf(id);
    ensureMine();
    return W.board[i];
  }
  function removeBox(id) {
    const realId = mineId(id);
    if (W.board.length <= 1) { toast('A board needs at least one chord'); return; }
    const i = W.board.indexOf(realId);
    const was = { id: realId, box: S.clone(W.boxes[realId]), i };
    const name = C.describe(baseSpec(realId), null, W.key).letter;
    W.board.splice(i, 1);
    delete W.boxes[realId];
    changed(); renderBoxes(); renderBar();
    toastAction('Took ' + name + ' away', 'Put it back', () => {
      W.boxes[was.id] = was.box;
      W.board.splice(Math.min(was.i, W.board.length), 0, was.id);
      changed(); renderBoxes(); renderBar();
    });
  }
  function duplicateBox(id) {
    const real = mineId(id);
    if (W.board.length >= S.MAX_BOXES) { toast(S.MAX_BOXES + ' chords at most'); return; }
    const nid = nextId();
    W.boxes[nid] = S.clone(W.boxes[real]);
    W.board.splice(W.board.indexOf(real) + 1, 0, nid);
    changed(); renderBoxes(); renderBar();
  }
  function startDrag(e, id) {
    const real = mineId(id);
    e.preventDefault();
    dragging = { id: real, pointerId: e.pointerId };
    try { boxesEl.setPointerCapture(e.pointerId); } catch (err) {}
    renderBoxes();
  }
  function moveDrag(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const over = el && el.closest && el.closest('.box[data-place]');
    if (!over || over.dataset.place === dragging.id) return;
    const from = W.board.indexOf(dragging.id), to = W.board.indexOf(over.dataset.place);
    if (from === -1 || to === -1) return;
    W.board.splice(from, 1);
    W.board.splice(to, 0, dragging.id);
    renderBoxes();
  }
  function endDrag() {
    dragging = null;
    changed();
    renderBoxes();
  }

  /* ---------------- the chord picker: Add a chord / Pick a chord ---------------- */
  let pickMode = 'add';
  function chordRow(spec, place, kind) {
    const d = C.describe(spec, null, W.key);
    const key = place ? '<kbd>' + place.toUpperCase() + '</kbd>' : '';
    return '<div class="pick-chord" style="--c:' + d.color + '"><button class="hear-chip" type="button" data-hear=\'' + esc(JSON.stringify(spec)) + '\' title="Hold to hear" aria-label="Hear ' + esc(d.letter) + '">▶</button>' +
      '<div class="pc-text"><b>' + C.labelHTML(d.roman) + '<span class="pc-letter">' + C.labelHTML(d.letter) + '</span>' + key + '</b>' +
      '<small>' + esc(d.tones.map(t => t.name).join(' ')) + ' · ' + esc(d.quality.toLowerCase()) + (d.inScale ? '' : ' · <em>outside the scale</em>') + '</small></div>' +
      '<button class="btn primary" type="button" data-use=\'' + esc(JSON.stringify({ spec, place: place || null, kind })) + '\'>' + (pickMode === 'add' ? 'Add' : 'Use') + '</button></div>';
  }
  function openChordPicker(mode) {
    pickMode = mode;
    const sc = C.scaleChords();
    const scaleName = C.scale().name;
    $('chord-title').textContent = mode === 'add' ? 'Add a chord' : 'Pick a chord';
    const rootOpts = C.ROOTS.map(rt => '<option value="' + rt + '">' + esc(C.romanOfRoot(rt, 'maj').replace(/[^IViv♭♯]+$/, '')) + ' — ' + esc(C.spellPc(T.degreeSemis(rt), W.key)) + '</option>').join('');
    const qOpts = C.QUALITY_CHOICES.map(q => '<option value="' + q + '">' + esc(T.QUALITIES[q].name) + '</option>').join('');
    $('chord-body').innerHTML =
      '<section class="sheet-section"><h3>' + esc(scaleName) + '’s chords, by importance</h3>' + note('pick-rank', 'These follow the scale: change the scale and the box takes the new scale’s chord for that job.') +
        '<div class="pick-chords">' + sc.rank.map(x => chordRow(x.spec, x.place, 'rank')).join('') + '</div></section>' +
      (sc.more.length ? '<section class="sheet-section"><h3>More chords for ' + esc(scaleName) + '</h3><div class="pick-chords">' + sc.more.map(x => chordRow(x.spec, null, 'more')).join('') + '</div></section>' : '') +
      '<section class="sheet-section"><h3>Any chord</h3><div class="chord-row"><label class="opt-inline"><span>Root</span><select id="any-root">' + rootOpts + '</select></label>' +
        '<label class="opt-inline"><span>Kind</span><select id="any-q">' + qOpts + '</select></label>' +
        '<button class="btn primary" type="button" id="any-use">' + (mode === 'add' ? 'Add' : 'Use') + '</button></div></section>';
    $('any-use').addEventListener('click', () => useChord({ spec: { root: $('any-root').value, q: $('any-q').value, mods: [] }, place: null, kind: 'any' }));
    openSheet('chord-sheet');
  }
  let hearId = null;
  $('chord-body').addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-hear]');
    if (!b) return;
    e.preventDefault();
    PL.audio();
    const ms = C.midis(JSON.parse(b.dataset.hear), null, W.key);
    hearId = Audio.play('chords', ms.map(m => 440 * Math.pow(2, (m - 69) / 12)), W.sound);
    try { b.setPointerCapture(e.pointerId); } catch (err) {}
  });
  ['pointerup', 'pointercancel'].forEach(t => $('chord-body').addEventListener(t, () => { if (hearId) { Audio.stop(hearId); hearId = null; } }));
  $('chord-body').addEventListener('click', e => {
    const b = e.target.closest('[data-use]');
    if (b) useChord(JSON.parse(b.dataset.use));
  });
  function useChord(x) {
    const sp = C.parse(x.spec);
    if (!sp) return;
    if (pickMode === 'add') {
      ensureMine();
      if (W.board.length >= S.MAX_BOXES) { toast(S.MAX_BOXES + ' chords at most'); return; }
      const id = nextId();
      W.boxes[id] = x.place ? { role: x.place } : { spec: sp };
      W.board.push(id);
      changed(); renderBoxes(); renderBar();
      closeSheet('chord-sheet');
      toast('Added ' + C.describe(sp, null, W.key).letter);
      return;
    }
    const id = sheetPlace;                           // Pick a chord for the open box
    if (isMine(id) && x.place) setBox(id, { role: x.place, spec: null });
    else setBox(id, { spec: sp });
    closeSheet('chord-sheet');
    hearChord(id);
  }

  /* ---------------- what the tabs do (Options → Choose what the tabs do…) ---------------- */
  function openModsSheet() {
    const keys = VC.rail.KEYS;
    const groups = [['Change the chord', ['sus2', 'add9', 'sus4', 'b7', 'maj7']], ['Invert it — 6/5, 4/3 and 4/2 make it a 7th chord', ['inv6', 'inv64', 'inv65', 'inv43', 'inv42']]];
    $('mods-body').innerHTML = note('mods-what', 'Each tab puts its change on a chord while it is held (or tapped on). Saved with this workspace, so a lesson can give a class only the 7th, or only two inversions.') +
      W.mods.map((cur, i) => '<div class="mods-row"><kbd>' + keys[i] + '</kbd><div class="chips">' +
        groups.map(g => g[1].map(id => '<button type="button" class="chip' + (cur === id ? ' on' : '') + '" data-slot="' + i + '" data-mod="' + id + '" title="' + esc(C.MOD_BY_ID[id].does) + '">' + MOD_LABEL(id) + '</button>').join('')).join('<span class="chips-gap"></span>') +
        '<button type="button" class="chip nothing' + (!cur ? ' on' : '') + '" data-slot="' + i + '" data-mod="">Nothing</button></div></div>').join('') +
      '<div class="sheet-actions left"><button class="btn ghost" id="mods-back" type="button">Back to sus2 · add9 · sus4 · 7 · maj7</button></div>';
    openSheet('mods-sheet');
  }
  $('mods-body').addEventListener('click', e => {
    if (e.target.id === 'mods-back') { W.mods = S.MOD_DEFAULT.slice(); }
    else {
      const b = e.target.closest('[data-slot]');
      if (!b) return;
      W.mods[+b.dataset.slot] = b.dataset.mod || null;
    }
    VC.rail.clearLatched();
    changed(); renderRail(); layoutBoxes(); openModsSheet();
  });

  /* ================= THE BARS ================= */
  function tonicColor(ws) {
    const w = ws || W;
    return withScale(w, () => T.KEY_COLORS[C.keyName(w.key).charAt(0)] || '#FF3B30');
  }
  function renderTop() {
    const kn = C.keyName(W.key);
    const letter = kn.charAt(0);
    document.documentElement.style.setProperty('--tonic', T.KEY_COLORS[letter] || '#FF3B30');
    document.documentElement.style.setProperty('--tonic-ink', letter === 'E' || letter === 'G' ? '#1c1c1e' : '#fff');
    if (VC.library) VC.library.renderChip();
  }
  function renderBar() {
    const kn = C.keyName(W.key);
    $('setup-key').textContent = kn;
    $('setup-scale').textContent = W.scale === 'major' ? '' : C.scale().name;
    $('setup-bpm').textContent = W.bpm;
    $('setup-btn').title = 'Setup — ' + kn + ' ' + C.scale().name + ', ' + W.meter + ', ' + W.bpm + ' BPM' + (W.beat ? ', ' + W.beat.title : '');
    const set = W.set === 'mine' ? 'My board' : (C.SETS.find(s => s.id === W.set) || C.SETS[0]).name;
    $('board-name').textContent = set;
    $('board-short').textContent = { basic: 'Basic', full: 'Full', extended: 'Extd', extreme: 'Xtrm', mine: 'Mine' }[W.set] || set;
    $('board-btn').title = 'Chords on the boxes: ' + set;
    $('play-btn').title = (W.beat ? 'Play ' + W.beat.title : 'Play the click') + ' (Space)';
    $('sl-btn').hidden = !can('sound') && !can('look');
    renderDots();
  }
  function renderDots() {
    const n = meter().beats;
    $('beat-dots').innerHTML = Array.from({ length: n }, (x, i) => '<i data-b="' + i + '"></i>').join('');
  }
  $('play-btn').addEventListener('click', togglePlay);
  $('pill-play').addEventListener('click', togglePlay);
  function togglePlay() { if (PL.playing()) PL.stop(); else PL.play(); }
  function transportChanged(on) {
    document.body.classList.toggle('playing', !!on);
    $('play-btn').setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  (function follow() {
    const pos = PL.position();
    const dots = $('beat-dots').children;
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('lit', !!pos.running && !pos.counting && pos.beat === i);
      dots[i].classList.toggle('count', !!pos.counting && pos.beat === i);
    }
    document.body.classList.toggle('grid-on', !!pos.running);
    requestAnimationFrame(follow);
  })();

  /* ---------------- popovers (they stay open while you change things) ---------------- */
  let popOpen = null;
  const POPS = { 'setup-btn': ['setup-pop', renderSetupPop], 'sl-btn': ['sl-pop', renderSlPop], 'options-btn': ['options-pop', renderOptionsPop], 'board-btn': ['board-pop', renderBoardPop] };
  Object.keys(POPS).forEach(bid => $(bid).addEventListener('click', () => {
    if (popOpen && popOpen.btn === bid) { closePop(); return; }
    openPop(bid);
  }));
  function openPop(bid) {
    closePop();
    const [pid, render] = POPS[bid];
    const el = $(pid);
    render();
    el.hidden = false;
    popOpen = { btn: bid, el };
    $(bid).classList.add('open');
    placePop();
  }
  function placePop() {
    if (!popOpen) return;
    const el = popOpen.el, b = $(popOpen.btn).getBoundingClientRect();
    const bar = $('bottombar').getBoundingClientRect();
    const vw = window.innerWidth;
    el.style.bottom = (window.innerHeight - bar.top + 8) + 'px';
    const w = Math.min(el.offsetWidth || 420, vw - 16);
    el.style.left = clamp(b.left + b.width / 2 - w / 2, 8, vw - w - 8) + 'px';
  }
  function closePop() {
    if (!popOpen) return;
    popOpen.el.hidden = true;
    $(popOpen.btn).classList.remove('open');
    popOpen = null;
  }
  function refreshPop() { if (popOpen) { POPS[popOpen.btn][1](); placePop(); } }
  document.addEventListener('pointerdown', e => {
    if (!popOpen) return;
    if (popOpen.el.contains(e.target) || $(popOpen.btn).contains(e.target)) return;
    if (e.target.closest && e.target.closest('.sheet-back')) return;
    closePop();
  }, true);

  /* ---------------- Setup ---------------- */
  const KEY_ORDER = [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5];
  function renderSetupPop() {
    const L = lessons();
    const kn = C.keyName(W.key);
    let h = '<div class="pop-head">Setup</div>';
    if (can('key')) {
      h += '<div class="pop-row"><span class="pop-label">Key</span><div class="key-chips">' + KEY_ORDER.filter(k => L.keyAllowed(k) || k === W.key).map(k => {
        const n = C.keyName(k);
        return '<button type="button" class="kchip' + (k === W.key ? ' on' : '') + '" data-key="' + k + '" style="--kc:' + (T.KEY_COLORS[n.charAt(0)] || '#888') + '">' + esc(n) + '</button>';
      }).join('') + '</div></div>';
    } else h += '<div class="pop-row fixed"><span class="pop-label">Key</span><span><b>' + esc(kn) + '</b> — the key stays as set in this lesson</span></div>';
    if (can('scale')) {
      const fam = {};
      T.SCALES.filter(s => L.scaleAllowed(s.id) || s.id === W.scale).forEach(s => { (fam[s.family] = fam[s.family] || []).push(s); });
      h += '<div class="pop-row"><span class="pop-label">Scale</span><select id="pop-scale">' + Object.keys(fam).map(f => '<optgroup label="' + esc(f) + '">' +
        fam[f].map(s => '<option value="' + s.id + '"' + (s.id === W.scale ? ' selected' : '') + '>' + esc(s.name) + '</option>').join('') + '</optgroup>').join('') + '</select></div>';
    } else h += '<div class="pop-row fixed"><span class="pop-label">Scale</span><span><b>' + esc(C.scale().name) + '</b> — the scale stays as set in this lesson</span></div>';
    const locked = !!W.beat || !can('meter');
    h += '<div class="pop-row"><span class="pop-label">Time</span><div class="meter-chips">' + R.METER_CHOICES.concat(R.METER_CHOICES.indexOf(W.meter) === -1 ? [W.meter] : []).map(id => {
      const m = R.meterOf(id);
      return '<button type="button" class="mchip' + (id === W.meter ? ' on' : '') + '" data-meter="' + id + '"' + (locked && id !== W.meter ? ' disabled' : '') + '><span class="ts"><b>' + m.num + '</b><b>' + m.den + '</b></span></button>';
    }).join('') + '</div></div>';
    if (W.beat) h += '<p class="pop-note">The beat (' + esc(W.beat.title) + ') is in ' + esc(W.meter) + '. Remove the beat to choose another time signature.</p>';
    else if (!can('meter')) h += '<p class="pop-note">The time signature stays as set in this lesson.</p>';
    const [lo, hi] = L.tempoRange();
    if (can('tempo')) {
      h += '<div class="pop-row"><span class="pop-label">Tempo</span><div class="tempo-ctl"><button type="button" class="tb-btn icon-btn" id="pop-bpm-down" aria-label="Slower"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>' +
        '<label class="bpm-field"><input id="pop-bpm" type="number" inputmode="numeric" min="' + lo + '" max="' + hi + '" value="' + W.bpm + '" aria-label="BPM"><span>BPM</span></label>' +
        '<button type="button" class="tb-btn icon-btn" id="pop-bpm-up" aria-label="Faster"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button></div></div>' +
        '<input type="range" class="bpm-range" id="pop-bpm-range" min="' + lo + '" max="' + hi + '" value="' + W.bpm + '" aria-label="Tempo">';
      if (lo > 30 || hi < 300) h += '<p class="pop-note">Between ' + lo + ' and ' + hi + ' BPM in this lesson.</p>';
    } else h += '<div class="pop-row fixed"><span class="pop-label">Tempo</span><span><b>' + W.bpm + ' BPM</b> — the tempo stays as set in this lesson</span></div>';
    const pol = L.policy();
    if (!(pol && pol.beat === 'none')) {
      h += '<div class="pop-row"><span class="pop-label">Beat</span>';
      if (can('beat')) h += W.beat ? '<span class="beat-name">' + esc(W.beat.title) + '</span><button type="button" class="btn small" id="pop-beat">Change…</button><button type="button" class="btn small ghost" id="pop-beat-rm">Remove</button>'
        : '<button type="button" class="btn small" id="pop-beat">Add a beat…</button>';
      else h += '<span class="beat-name">' + esc(W.beat ? W.beat.title : 'No beat') + '</span>';
      h += '</div>';
    }
    h += '<label class="pop-row switch-row"><span class="pop-label wide">Start with a count-in</span><input type="checkbox" class="switch" id="pop-count"' + (PR.countIn ? ' checked' : '') + '></label>';
    $('setup-pop').innerHTML = h;
    const el = $('setup-pop');
    el.querySelectorAll('.kchip').forEach(b => b.addEventListener('click', () => setKey(+b.dataset.key)));
    if ($('pop-scale')) $('pop-scale').addEventListener('change', e => { setScale(e.target.value); e.target.blur(); });
    el.querySelectorAll('.mchip:not([disabled])').forEach(b => b.addEventListener('click', () => { setMeter(b.dataset.meter); refreshPop(); }));
    if ($('pop-bpm')) {
      $('pop-bpm').addEventListener('input', () => { const n = parseInt($('pop-bpm').value, 10); if (n >= lo && n <= hi) setBpm(n, 'field'); });
      $('pop-bpm').addEventListener('change', () => { const n = parseInt($('pop-bpm').value, 10); setBpm(isFinite(n) ? n : W.bpm); });
      $('pop-bpm').addEventListener('keydown', e => { if (e.key === 'Enter') $('pop-bpm').blur(); });
      repeatButton($('pop-bpm-down'), () => setBpm(W.bpm - 1));
      repeatButton($('pop-bpm-up'), () => setBpm(W.bpm + 1));
      $('pop-bpm-range').addEventListener('input', e => setBpm(+e.target.value, 'range'));
    }
    if ($('pop-beat')) $('pop-beat').addEventListener('click', () => { closePop(); VC.beat.open(); });
    if ($('pop-beat-rm')) $('pop-beat-rm').addEventListener('click', () => { setBeat(null); refreshPop(); });
    $('pop-count').addEventListener('change', e => { PR.countIn = e.target.checked; prefsChanged(); });
  }
  function repeatButton(btn, fn) {
    let t1 = null, t2 = null;
    const stopIt = () => { clearTimeout(t1); clearInterval(t2); t1 = t2 = null; };
    btn.addEventListener('pointerdown', e => { e.preventDefault(); fn(); t1 = setTimeout(() => { t2 = setInterval(fn, 70); }, 420); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => btn.addEventListener(t, stopIt));
    btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
  }
  function setKey(k) {
    if (!can('key')) return;
    k = ((k % 12) + 12) % 12;
    if (k === W.key) return;
    W.key = k;
    changed(); renderAll();
    if (isOpen('box-sheet')) renderBoxSheet();
  }
  function setScale(id) {
    if (!can('scale') || !T.SCALE_BY_ID[id] || id === W.scale) return;
    W.scale = id;
    C.setScale(id);
    PL.releaseAll();
    changed(); renderAll();
    if (isOpen('box-sheet')) renderBoxSheet();
    toast(C.keyName(W.key) + ' ' + C.scale().name + ': ' + shown().slice(0, 6).map(i => C.describe(baseSpec(i), null, W.key).roman).join(' '));
  }
  function setBpm(n, from) {
    const [lo, hi] = lessons().tempoRange();
    n = clamp(Math.round(n), lo, hi);
    if (!isFinite(n)) return;
    W.bpm = n;
    PL.setBpm(n);
    if (from !== 'field' && $('pop-bpm')) $('pop-bpm').value = n;
    if (from !== 'range' && $('pop-bpm-range')) $('pop-bpm-range').value = n;
    $('setup-bpm').textContent = n;
    changed();
  }
  function setMeter(id) {
    const from = meter(), to = R.meterOf(id);
    if (from.id === to.id) return;
    Object.keys(W.boxes).forEach(p => { if (W.boxes[p].rhythm) W.boxes[p].rhythm = R.refit(W.boxes[p].rhythm, from, to); });
    W.meter = to.id;
    PL.setMeter(to);
    changed(); renderBar(); renderBoxes();
    if (isOpen('box-sheet')) renderBoxSheet();
  }
  function setBeat(bt, opts) {
    const was = PL.playing();
    W.beat = bt ? VC.beat.cleanBeat(bt) : null;
    if (W.beat && W.beat.meter !== W.meter) setMeter(W.beat.meter);
    if (W.beat && opts && opts.tempo) setBpm(W.beat.bpm);
    PL.setBeat(W.beat);
    changed(); renderBar();
    if (W.beat) toast(was && PL.playing() ? W.beat.title + ' comes in at the next bar' : W.beat.title + ' is ready — press Play (Space)');
    else toast('The beat is gone — Play plays a click');
  }

  /* ---------------- Sound/Look ---------------- */
  const SOUND_GROUPS = [
    { label: 'Recorded instruments', ids: window.Samples ? Samples.ids : [] },
    { label: 'Keyboards', ids: ['piano', 'epiano', 'organ'] },
    { label: 'Mallets & plucks', ids: ['marimba', 'bell', 'pluck'] },
    { label: 'Long tones', ids: ['pad', 'strings', 'voice'] },
    { label: 'Simple waves', ids: ['sine', 'triangle', 'square', 'sawtooth'] }
  ];
  function soundOptions() {
    const grouped = new Set(SOUND_GROUPS.flatMap(g => g.ids));
    const extra = Audio.PRESET_ORDER.filter(id => !grouped.has(id));
    const groups = extra.length ? SOUND_GROUPS.concat([{ label: 'More sounds', ids: extra }]) : SOUND_GROUPS;
    return groups.filter(g => g.ids.some(id => Audio.PRESETS[id])).map(g =>
      '<optgroup label="' + esc(g.label) + '">' + g.ids.filter(id => Audio.PRESETS[id]).map(id =>
        '<option value="' + id + '"' + (id === W.sound ? ' selected' : '') + '>' + esc(Audio.PRESETS[id].name) + '</option>').join('') + '</optgroup>').join('');
  }
  const pct = v => Math.round(v * 100);
  const slider = (id, label, v) => '<label class="opt"><span>' + label + '</span><input type="range" id="' + id + '" min="0" max="100" value="' + pct(v) + '"></label>';
  const toggleRow = (id, label, on, sub) => '<label class="opt switch-row"><span>' + label + (sub ? '<small>' + sub + '</small>' : '') + '</span><input type="checkbox" class="switch" id="' + id + '"' + (on ? ' checked' : '') + '></label>';
  function renderSlPop() {
    const tabs = [can('sound') && 'sound', can('look') && 'look'].filter(Boolean);
    if (!tabs.length) { closePop(); return; }
    if (tabs.indexOf(PR.slTab) === -1) PR.slTab = tabs[0];
    const theme = document.documentElement.dataset.theme || 'auto';
    let h = '<div class="seg small pop-tabs" id="sl-tabs">' + tabs.map(t => '<button type="button" data-t="' + t + '"' + (t === PR.slTab ? ' class="on"' : '') + '>' + (t === 'sound' ? 'Sound' : 'Look') + '</button>').join('') + '</div>';
    if (PR.slTab === 'sound') {
      h += '<label class="opt"><span>Instrument</span><select id="set-sound">' + soundOptions() + '</select></label><p class="pop-note" id="sound-status"></p>' +
        slider('set-chord-level', 'Chords', PR.chordLevel) + slider('set-beat-level', 'Beat', PR.beatLevel) + slider('set-click-level', 'Click', PR.clickLevel) + slider('set-room', 'Room', PR.room) +
        toggleRow('set-along', 'Click along with the beat', PR.clickAlong, 'With no beat, Play always clicks');
    } else {
      h += '<div class="opt"><span>Big name</span><div class="seg small" id="set-names"><button type="button" data-v="roman"' + (PR.names === 'roman' ? ' class="on"' : '') + '>Numerals (IV)</button><button type="button" data-v="letter"' + (PR.names === 'letter' ? ' class="on"' : '') + '>Letters (F)</button></div></div>' +
        toggleRow('set-notes', 'Each chord’s notes', PR.showNotes) +
        '<div class="opt"><span>Colours</span><div class="seg small" id="set-theme"><button type="button" data-v="auto"' + (theme === 'auto' ? ' class="on"' : '') + '>Device</button><button type="button" data-v="dark"' + (theme === 'dark' ? ' class="on"' : '') + '>Dark</button><button type="button" data-v="light"' + (theme === 'light' ? ' class="on"' : '') + '>Light</button></div></div>';
    }
    const el = $('sl-pop');
    el.innerHTML = h;
    $('sl-tabs').addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (!b) return; PR.slTab = b.dataset.t; prefsChanged(); refreshPop(); });
    if (PR.slTab === 'sound') {
      $('set-sound').addEventListener('change', e => { W.sound = e.target.value; changed(); wantSound(); previewSound(); });
      wantSound();
      const lv = (id, k) => $(id).addEventListener('input', e => { PR[k] = e.target.value / 100; PL.applyLevels(); prefsChanged(); });
      lv('set-chord-level', 'chordLevel'); lv('set-beat-level', 'beatLevel'); lv('set-click-level', 'clickLevel'); lv('set-room', 'room');
      $('set-along').addEventListener('change', e => { PR.clickAlong = e.target.checked; prefsChanged(); });
    } else {
      $('set-names').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; PR.names = b.dataset.v; prefsChanged(); renderBoxes(); refreshPop(); });
      $('set-notes').addEventListener('change', e => { PR.showNotes = e.target.checked; prefsChanged(); renderBoxes(); });
      $('set-theme').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.v === 'auto') { delete document.documentElement.dataset.theme; try { localStorage.removeItem(S.K.THEME); } catch (err) {} }
        else { document.documentElement.dataset.theme = b.dataset.v; try { localStorage.setItem(S.K.THEME, b.dataset.v); } catch (err) {} }
        refreshPop();
      });
    }
  }
  function previewSound() {
    PL.audio();
    const ms = midisOf(shown()[0] || 'f');
    const id = Audio.play('chords', ms.map(m => 440 * Math.pow(2, (m - 69) / 12)), W.sound);
    setTimeout(() => Audio.stop(id), 450);
  }
  function wantSound() {
    const st = $('sound-status');
    if (!window.Samples || !Samples.isSampled(W.sound)) { if (st) st.textContent = ''; return; }
    Samples.want(W.sound);
    showSampleStatus();
  }
  function showSampleStatus() {
    const st = $('sound-status');
    if (!st || !window.Samples) return;
    const s = Samples.status(W.sound);
    st.textContent = s.state === 'loading' ? 'Loading ' + Audio.PRESETS[W.sound].name + '… ' + (s.got || 0) + ' of ' + (s.total || '?') + ' notes (a stand-in plays meanwhile)'
      : s.state === 'failed' ? 'Its notes could not be loaded — the stand-in sound plays.' : s.state === 'ready' ? 'Ready.' : '';
  }
  if (window.Samples) Samples.onChange(() => showSampleStatus());

  /* ---------------- Options ---------------- */
  function renderOptionsPop() {
    let h = '<div class="pop-head">Options</div>' + toggleRow('opt-mono', 'One chord at a time', PR.mono, 'A new chord takes over from the one before');
    if (can('rail')) {
      h += toggleRow('opt-rail', 'The modifier tabs', PR.rail, 'Z X C V B: hold one while you strike, or tap it on');
      if (can('chooseMods')) h += '<button type="button" class="pop-link" id="opt-mods">Choose what the tabs do…</button>';
    }
    if (can('editChord')) h += '<button type="button" class="pop-link" id="opt-reset">Put every chord back as it was</button>';
    if (can('layoutSettings')) h += '<button type="button" class="pop-link" id="opt-layout">Layout settings…</button>';
    h += '<button type="button" class="pop-link" id="opt-help">How this works</button>';
    $('options-pop').innerHTML = h;
    $('opt-mono').addEventListener('change', e => { PR.mono = e.target.checked; prefsChanged(); });
    if ($('opt-rail')) $('opt-rail').addEventListener('change', e => { PR.rail = e.target.checked; prefsChanged(); if (!PR.rail) VC.rail.releaseAll(); renderRail(); layoutBoxes(); shown().forEach(renderBox); });
    if ($('opt-mods')) $('opt-mods').addEventListener('click', () => { closePop(); openModsSheet(); });
    if ($('opt-layout')) $('opt-layout').addEventListener('click', () => { closePop(); lessons().openLayout(); });
    $('opt-help').addEventListener('click', () => { closePop(); openSheet('help-sheet'); });
    let armed = false;
    if ($('opt-reset')) $('opt-reset').addEventListener('click', e => {
      if (!armed) { armed = true; e.target.textContent = 'Sure? Every chord’s rhythm, notes and label go back'; e.target.classList.add('warn'); return; }
      putEveryChordBack();
      closePop();
    });
  }
  function putEveryChordBack() {
    shown().forEach(id => {
      const b = boxOf(id);
      if (isMine(id) && b.role) W.boxes[id] = { role: b.role };
      else if (isMine(id)) W.boxes[id] = { spec: b.spec };
      else delete W.boxes[id];
    });
    changed(); renderBoxes();
    toast('Every chord is back as it was');
  }

  /* ---------------- the board chip ---------------- */
  function renderBoardPop() {
    const L = lessons();
    let h = '<div class="pop-head">Chords on the boxes</div>';
    C.SETS.filter(s => L.setAllowed(s.id) || s.id === W.set).forEach(s => {
      const ids = C.placesOf(s.id);
      const prev = C.SETS[C.SETS.indexOf(s) - 1];
      const adds = prev ? ids.filter(p => C.placesOf(prev.id).indexOf(p) === -1) : ids;
      h += '<button type="button" class="board-pick' + (W.set === s.id ? ' on' : '') + '" data-set="' + s.id + '"><b>' + s.name + '</b><span>' + (prev ? '+ ' : '') +
        adds.map(p => C.labelHTML(C.describe(C.defaultSpec(p), null, W.key).roman)).join(' ') + '</span></button>';
    });
    if (L.setAllowed('mine') || W.set === 'mine') {
      h += '<button type="button" class="board-pick' + (W.set === 'mine' ? ' on' : '') + '" data-set="mine"' + (W.board.length ? '' : ' disabled') + '><b>My board</b><span>' +
        (W.board.length ? W.board.length + ' chord' + (W.board.length === 1 ? '' : 's') : can('editBoard') ? 'Tap ✎ to make one' : 'none yet') + '</span></button>';
      if (W.set !== 'mine' && W.board.length && can('editBoard')) h += '<button type="button" class="pop-link" id="board-copy">Make My board from ' + esc(C.SETS.find(s => s.id === W.set).name) + '</button>';
    }
    $('board-pop').innerHTML = h;
    $('board-pop').querySelectorAll('.board-pick:not([disabled])').forEach(b => b.addEventListener('click', () => chooseSet(b.dataset.set)));
    let armed = false;
    if ($('board-copy')) $('board-copy').addEventListener('click', e => {
      if (!armed) { armed = true; e.target.textContent = 'Sure? My board (' + W.board.length + ' chords) is replaced'; e.target.classList.add('warn'); return; }
      const keep = W.set;
      W.board.forEach(id => { delete W.boxes[id]; });
      W.board = [];
      W.set = keep;
      ensureMine();
      changed(); renderAll(); closePop();
    });
  }
  function chooseSet(id) {
    if (!can('sets') || id === W.set) { closePop(); return; }
    if (id === 'mine' && !W.board.length) return;
    W.set = id;
    PL.releaseAll();
    changed(); renderBar(); renderBoxes();
    refreshPop();
  }
  $('edit-btn').addEventListener('click', () => setEditing(!editing));
  $('edit-done').addEventListener('click', () => setEditing(false));

  /* ---------------- Present ---------------- */
  function setPresent(on) {
    if (on && !can('present')) return;
    document.body.classList.toggle('present', !!on);
    $('present-pill').hidden = !on;
    closePop();
    if (on && window.top === window && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    if (!on && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    requestAnimationFrame(layoutBoxes);
  }
  $('present-btn').addEventListener('click', () => setPresent(true));
  $('pill-exit').addEventListener('click', () => setPresent(false));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('present')) setPresent(false); });

  /* ================= SHEETS ================= */
  const stack = [];
  const isOpen = id => stack.indexOf(id) !== -1;
  const topSheet = () => stack[stack.length - 1] || null;
  function openSheet(id) {
    const el = $(id);
    closePop();
    if (!isOpen(id)) stack.push(id);
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add('open'));
  }
  function closeSheet(id) {
    const el = $(id);
    const i = stack.indexOf(id);
    if (i !== -1) stack.splice(i, 1);
    el.classList.remove('open');
    el.hidden = true;
    if (id === 'box-sheet') { PL.stopHearing(); sheetPlace = null; }
  }
  document.querySelectorAll('.sheet-back').forEach(back => {
    back.addEventListener('pointerdown', e => { if (e.target === back) back.dataset.down = '1'; });
    back.addEventListener('click', e => { if (e.target === back && back.dataset.down) closeSheet(back.id); delete back.dataset.down; });
    back.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeSheet(back.id)));
  });

  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }
  function toastAction(msg, label, fn) {
    const el = $('toast');
    el.innerHTML = esc(msg) + ' <button type="button" class="toast-act">' + esc(label) + '</button>';
    el.classList.add('show', 'has-act');
    el.querySelector('.toast-act').addEventListener('click', () => { el.classList.remove('show', 'has-act'); fn(); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show', 'has-act'), 6000);
  }

  /* FOLDABLE NOTES (the family's ⓘ): an explaining note is open to start; tapping its ⓘ folds it to just the ⓘ
     and that is remembered on this computer; a folded ⓘ shows the text on hover */
  function note(id, text) {
    const folded = !!PR.folded[id];
    return '<p class="note fold-note' + (folded ? ' folded' : '') + '" data-note="' + id + '"' + (folded ? ' title="' + esc(text) + '"' : '') + '>' +
      '<span class="fn-text">' + esc(text) + '</span><button type="button" class="note-i" aria-label="' + (folded ? 'Show the note' : 'Fold the note') + '">ⓘ</button></p>';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.note-i');
    if (!b) return;
    const p = b.closest('.fold-note');
    const id = p.dataset.note;
    const folded = !p.classList.contains('folded');
    p.classList.toggle('folded', folded);
    if (folded) { PR.folded[id] = true; p.title = p.querySelector('.fn-text').textContent; } else { delete PR.folded[id]; p.removeAttribute('title'); }
    b.setAttribute('aria-label', folded ? 'Show the note' : 'Fold the note');
    prefsChanged();
  });

  /* ================= A BOX'S SETTINGS ================= */
  let sheetPlace = null;
  let rhyTab = null;
  let arpBy = 'e', buildBy = 'e';
  /* RHYTHM FOR: THIS CHORD · ALL CHORDS (1.5, 2026-11-23): All chords gives every box on the board the open
     box's rhythm at once, and while it is on every choice goes to all of them (a set board: all 14 places). */
  let rhyAll = false;
  function setRhythm(id, r) {
    if (!rhyAll) { setBox(id, { rhythm: r }); return; }
    const ids = W.set === 'mine' ? W.board : C.PLACES;
    ids.forEach(q => { W.boxes[q] = Object.assign({}, boxOf(q), { rhythm: S.clone(r) }); });
    changed();
    shown().forEach(renderBox);
    if (isOpen('box-sheet')) renderBoxSheet();
  }
  const tabsShown = () => [can('rhythm') && 'rhythm', (can('editChord') || can('ownNotes')) && 'notes'].filter(Boolean);
  function openBoxSheet(id) {
    if (!tabsShown().length) return;
    sheetPlace = id;
    rhyTab = null;
    renderBoxSheet();
    openSheet('box-sheet');
  }
  function stepBox(d) {
    const list = shown();
    const i = list.indexOf(sheetPlace);
    sheetPlace = list[(i + d + list.length) % list.length];
    rhyTab = null;
    PL.stopHearing();
    renderBoxSheet();
  }
  $('bs-prev').addEventListener('click', () => stepBox(-1));
  $('bs-next').addEventListener('click', () => stepBox(1));
  $('bs-close').addEventListener('click', () => closeSheet('box-sheet'));
  $('bs-hear').addEventListener('click', () => { if (sheetPlace) PL.hear(sheetPlace, 2); });
  $('bs-tabs').addEventListener('click', e => {
    const b = e.target.closest('button[data-tab]');
    if (!b) return;
    PR.tab = b.dataset.tab; prefsChanged();
    renderBoxSheet();
  });
  const hearSoon = () => setTimeout(() => { if (sheetPlace) PL.hear(sheetPlace, 1); }, 20);

  function renderBoxSheet() {
    const id = sheetPlace;
    if (!id || shown().indexOf(id) === -1) { if (isOpen('box-sheet')) closeSheet('box-sheet'); return; }
    const { d, big, small } = nameParts(id);
    const tabs = tabsShown();
    if (tabs.indexOf(PR.tab) === -1) PR.tab = tabs[0];
    $('bs-head').style.setProperty('--c', d.color);
    document.querySelector('#box-sheet .sheet').style.setProperty('--c', d.color);
    const k = keyLabel(id);
    $('bs-title').innerHTML = '<span class="bs-big">' + C.labelHTML(big) + '</span><span class="bs-small">' + C.labelHTML(small) + '</span><span class="bs-q">' + esc(d.own ? 'its own notes' : d.mods.length ? '' : d.quality.toLowerCase()) + '</span>' + (k ? '<kbd>' + k + '</kbd>' : '');
    $('bs-tabs').querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.tab === PR.tab); b.hidden = tabs.indexOf(b.dataset.tab) === -1; });
    const body = $('bs-body');
    const keepScroll = body.scrollTop;
    body.innerHTML = PR.tab === 'notes' ? notesHtml(id) : rhythmHtml(id);
    (PR.tab === 'notes' ? wireNotes : wireRhythm)(id, body);
    body.scrollTop = keepScroll;
  }

  /* ---------------- Rhythm ---------------- */
  function tabFor(r) {
    if (r.kind === 'held' || (r.kind === 'block' && Number.isInteger(r.preset))) return 'block';
    if (r.kind === 'arp') return 'arp';
    return 'build';
  }
  function miniStrip(r, M) {
    const m = meter();
    const pat = R.pattern(r, m, M);
    if (pat.held) return '<div class="mini-strip held"><i class="held-bar"></i></div>';
    const s = R.stripOf(pat);
    const hOf = {};
    pat.strikes.forEach(st => { if (st.random) hOf[st.c] = Math.random(); else if (st.n && st.n.length < M) hOf[st.c] = st.n.reduce((a, b) => a + b, 0) / st.n.length / Math.max(1, M - 1); });
    let h = '<div class="mini-strip">';
    for (let b = 0; b < m.beats; b++) {
      h += '<span class="sg">';
      for (let i = b * m.per; i < (b + 1) * m.per; i++) {
        const hh = hOf[i];
        h += '<i class="c ' + s[i].toLowerCase() + (hh !== undefined ? ' dot' : '') + '"' + (hh !== undefined ? ' style="--h:' + hh.toFixed(2) + '"' : '') + '></i>';
      }
      h += '</span>';
    }
    return h + '</div>';
  }
  function speedSeg(id, by) {
    const m = meter();
    return '<div class="seg small speed" id="' + id + '">' + R.BYS.map(b => '<button type="button" data-by="' + b + '"' + (b === by ? ' class="on"' : '') + '>' + R.speedName(b, m) + '</button>').join('') + '</div>';
  }
  function rhythmHtml(id) {
    const L = lessons();
    const r = rhythmOf(id), m = meter(), M = midisOf(id).length;
    const kinds = [['block', 'Block chords', L.rhythmAllowed('block') || L.rhythmAllowed('ring')], ['arp', 'Arpeggios', L.rhythmAllowed('arp')], ['build', 'Build your own', L.rhythmAllowed('build') || L.rhythmAllowed('block')]].filter(x => x[2]);
    if (!rhyTab) rhyTab = tabFor(r);
    if (!kinds.some(x => x[0] === rhyTab)) rhyTab = kinds.length ? kinds[0][0] : 'block';
    if (r.kind === 'arp') arpBy = r.by;
    if (r.kind === 'build') buildBy = r.by;
    const chip = C.labelHTML(nameParts(id).big);
    let h = '<div class="rhy-for' + (rhyAll ? ' all' : '') + '"><span class="rhy-for-label">Rhythm for</span>' +
      '<div class="seg small rhy-scope" id="rhy-scope" role="group" aria-label="This chord, or every chord">' +
        '<button type="button" data-scope="one"' + (rhyAll ? '' : ' class="on"') + ' aria-pressed="' + !rhyAll + '"><span class="scope-chip">' + chip + '</span>This chord</button>' +
        '<button type="button" data-scope="all"' + (rhyAll ? ' class="on"' : '') + ' aria-pressed="' + rhyAll + '" title="A choice here goes to every chord">All chords</button>' +
      '</div></div>';
    h += '<div class="seg sub-tabs" id="rhy-tabs">' + kinds.map(([k, n]) => '<button type="button" data-rt="' + k + '"' + (k === rhyTab ? ' class="on"' : '') + '>' + n + '</button>').join('') + '</div>';
    if (rhyTab === 'block') {
      h += note('rhy-block', 'The whole chord, in a rhythm. Hold the box’s Hold corner and it goes round and round, in step with the BPM.') + '<div class="tiles">';
      if (L.rhythmAllowed('ring')) h += '<button type="button" class="tile' + (r.kind === 'held' ? ' on' : '') + '" data-held>' + miniStrip({ kind: 'held' }, M) + '<b>Ring</b><small>Struck once, rings while you hold</small></button>';
      if (L.rhythmAllowed('block')) R.presets(m).forEach((pr, i) => {
        const on = r.kind === 'block' && r.cells === pr.cells;
        h += '<button type="button" class="tile' + (on ? ' on' : '') + '" data-preset="' + i + '">' + miniStrip({ kind: 'block', cells: pr.cells }, M) + '<b>' + esc(pr.label) + '</b>' + (i === 0 ? '<small>To start: every beat</small>' : '') + '</button>';
      });
      h += '</div>';
    } else if (rhyTab === 'arp') {
      h += note('rhy-arp', 'The chord’s notes one at a time.') + speedSeg('arp-by', arpBy) + '<div class="tiles">';
      R.ARPS.forEach(a => {
        const on = r.kind === 'arp' && r.arp === a;
        h += '<button type="button" class="tile' + (on ? ' on' : '') + '" data-arp="' + a + '">' + miniStrip({ kind: 'arp', arp: a, by: arpBy }, M) + '<b>' + esc(R.ARP_INFO[a][0]) + '</b><small>' + esc(R.ARP_INFO[a][1]) + '</small></button>';
      });
      h += '</div>';
    } else h += buildHtml(id, r, m, M);
    return h;
  }
  function blockCells(r, m) { return r.kind === 'block' ? r.cells : R.presets(m)[0].cells; }
  function buildGrid(r, m, M) {
    if (r.kind === 'build') {
      const cols = r.n === M ? r.cols : R.arpOrder({ o: r.cols, n: r.n }, M);
      return { by: r.by, cols: R.clean({ kind: 'build', by: r.by, n: M, cols }, m).cols };
    }
    const by = buildBy;
    const n = R.colsOf(by, m);
    let cols;
    if (r.kind === 'arp' && r.arp !== 'random') {
      const order = R.arpOrder(r.arp, M);
      const span = R.spanOf(by, m), aspan = R.spanOf(r.by, m);
      cols = Array.from({ length: n }, (x, i) => { const c = i * span; return c % aspan === 0 ? order[(c / aspan) % order.length].slice() : []; });
    } else {
      const order = R.arpOrder('up', M);
      cols = Array.from({ length: n }, (x, i) => order[i % order.length].slice());
    }
    return { by, cols };
  }
  function buildHtml(id, r, m, M) {
    const L = lessons();
    const cells = blockCells(r, m);
    const playing = r.kind === 'block' && !Number.isInteger(r.preset) ? 'block' : r.kind === 'build' ? 'notes' : null;
    let h = '';
    if (L.rhythmAllowed('block')) {
      h += '<section class="build-part' + (playing === 'block' ? ' playing' : '') + '"><h4>Block chord rhythm ' + (playing === 'block' ? '<span class="badge">Playing</span>' : '') + '</h4>' +
        note('build-cells', 'One bar. Tap a step: strike → hold → rest.') + '<div class="cell-edit" id="cell-edit">';
      for (let b = 0; b < m.beats; b++) {
        h += '<span class="sg"><em>' + (b + 1) + '</em>';
        for (let i = b * m.per; i < (b + 1) * m.per; i++) h += '<button type="button" class="ce ' + cells[i].toLowerCase() + '" data-i="' + i + '" aria-label="Step ' + (i + 1) + '"></button>';
        h += '</span>';
      }
      h += '</div></section>';
    }
    if (!L.rhythmAllowed('build')) return h;
    const g = buildGrid(r, m, M);
    const ms = midisOf(id).slice().sort((a, b) => a - b);
    const names = ms.map(x => C.spellPc(((x - C.tonicMidi(W.key)) % 12 + 12) % 12, W.key));
    h += '<section class="build-part' + (playing === 'notes' ? ' playing' : '') + '"><h4>The notes in order ' + (playing === 'notes' ? '<span class="badge">Playing</span>' : '') + '</h4>' +
      note('build-notes', 'Tap where each note plays — two or more in a column sound together; an empty column lets the notes ring on.') +
      speedSeg('build-by', g.by) + '<div class="note-grid-wrap"><div class="note-grid" id="note-grid" style="--cols:' + g.cols.length + '">';
    const span = R.spanOf(g.by, m);
    for (let rk = M - 1; rk >= 0; rk--) {
      h += '<span class="ng-name" style="--tc:' + (T.KEY_COLORS[names[rk].charAt(0)] || '#888') + '">' + esc(names[rk]) + '</span>';
      g.cols.forEach((col, ci) => {
        const beatStart = (ci * span) % m.per === 0;
        h += '<button type="button" class="ng' + (col.indexOf(rk) !== -1 ? ' on' : '') + (beatStart ? ' bs' : '') + '" data-r="' + rk + '" data-c="' + ci + '" style="--tc:' + (T.KEY_COLORS[names[rk].charAt(0)] || '#888') + '" aria-label="' + esc(names[rk]) + ', step ' + (ci + 1) + '"></button>';
      });
    }
    return h + '</div></div></section>';
  }
  function wireRhythm(id, body) {
    const m = meter(), M = midisOf(id).length;
    body.querySelector('#rhy-tabs').addEventListener('click', e => {
      const b = e.target.closest('button[data-rt]'); if (!b) return;
      rhyTab = b.dataset.rt; renderBoxSheet();
    });
    body.querySelectorAll('.tile[data-held]').forEach(b => b.addEventListener('click', () => { setRhythm(id, { kind: 'held' }); hearSoon(); }));
    body.querySelectorAll('.tile[data-preset]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.preset;
      setRhythm(id, { kind: 'block', cells: R.presets(m)[i].cells, preset: i }); hearSoon();
    }));
    body.querySelectorAll('.tile[data-arp]').forEach(b => b.addEventListener('click', () => { setRhythm(id, { kind: 'arp', arp: b.dataset.arp, by: arpBy }); hearSoon(); }));
    const ab = body.querySelector('#arp-by');
    if (ab) ab.addEventListener('click', e => {
      const b = e.target.closest('button[data-by]'); if (!b) return;
      arpBy = b.dataset.by;
      const r = rhythmOf(id);
      if (r.kind === 'arp') { setRhythm(id, { kind: 'arp', arp: r.arp, by: arpBy }); hearSoon(); } else renderBoxSheet();
    });
    const ce = body.querySelector('#cell-edit');
    if (ce) ce.addEventListener('click', e => {
      const b = e.target.closest('button.ce'); if (!b) return;
      const i = +b.dataset.i;
      const c = blockCells(rhythmOf(id), m).split('');
      c[i] = c[i] === 'X' ? (i > 0 && c[i - 1] !== 'R' ? 'O' : 'R') : c[i] === 'O' ? 'R' : 'X';
      setRhythm(id, { kind: 'block', cells: c.join('') });
    });
    const bb = body.querySelector('#build-by');
    if (bb) bb.addEventListener('click', e => {
      const b = e.target.closest('button[data-by]'); if (!b) return;
      const r = rhythmOf(id);
      const g = buildGrid(r, m, M);
      const to = b.dataset.by;
      buildBy = to;
      if (r.kind !== 'build') { renderBoxSheet(); return; }
      const fs = R.spanOf(g.by, m), ts = R.spanOf(to, m), n = R.colsOf(to, m);
      const cols = Array.from({ length: n }, (x, j) => { const c = j * ts; return c % fs === 0 && g.cols[c / fs] ? g.cols[c / fs].slice() : []; });
      setRhythm(id, { kind: 'build', by: to, n: M, cols });
    });
    const ng = body.querySelector('#note-grid');
    if (ng) ng.addEventListener('click', e => {
      const b = e.target.closest('button.ng'); if (!b) return;
      const r = rhythmOf(id);
      const g = buildGrid(r, m, M);
      const rk = +b.dataset.r, ci = +b.dataset.c;
      const cols = g.cols.map(c => c.slice());
      const at = cols[ci].indexOf(rk);
      if (at === -1) { cols[ci].push(rk); cols[ci].sort((x, y) => x - y); tapNote(id, rk); } else cols[ci].splice(at, 1);
      setRhythm(id, { kind: 'build', by: g.by, n: M, cols });
    });
    body.querySelector('#rhy-scope').addEventListener('click', e => {
      const b = e.target.closest('button[data-scope]'); if (!b) return;
      const all = b.dataset.scope === 'all';
      if (all === rhyAll) return;
      rhyAll = all;
      if (all) { const r = rhythmOf(id); setRhythm(id, r); toast('Every chord plays ' + R.describe(r, m).title); } else renderBoxSheet();
    });
  }
  function tapNote(id, rank) {
    PL.audio();
    const ms = midisOf(id).slice().sort((a, b) => a - b);
    const mm = ms[rank];
    if (mm === undefined) return;
    Audio.schedule('chords', [440 * Math.pow(2, (mm - 69) / 12)], W.sound, Audio.ensure().currentTime + 0.01, 0.35, 1);
  }

  /* ---------------- Chord & notes ---------------- */
  const KB_LO = 36, KB_HI = 84;    // C2 – C6
  function notesHtml(id) {
    const b = boxOf(id), spec = baseSpec(id), role = roleOf(id), voice = voiceOf(id);
    const fol = follows(id);
    const dd = C.describe(spec, null, W.key);
    let h = '';
    if (can('editChord')) {
      const rd = role ? C.describe(C.defaultSpec(role), null, W.key) : null;
      h += '<section class="sheet-section"><h3>The chord</h3><div class="chord-state">' +
        (fol ? '<span class="cs-tag follows">Follows the scale</span><span>its ' + C.labelHTML(rd.roman) + ' — change the scale and this box takes the new scale’s chord for that job</span>'
             : '<span class="cs-tag fixed">Fixed</span><span>' + C.labelHTML(dd.letter) + ' (' + C.labelHTML(dd.roman) + ') — it stays when the scale changes</span>') + '</div>' +
        (role ? '<label class="opt switch-row"><span>Keep this chord when the scale changes</span><input type="checkbox" class="switch" id="nt-fixed"' + (fol ? '' : ' checked') + '></label>' : '') +
        '<div class="sheet-actions left"><button class="btn" id="nt-pick" type="button">Pick a chord…</button>' +
        (role && !fol ? '<button class="btn ghost" id="nt-back" type="button">Back to the scale’s chord (' + C.labelHTML(rd.roman) + ')</button>' : '') + '</div></section>';
      const rootOpts = C.ROOTS.map(rt => '<option value="' + rt + '"' + (rt === spec.root ? ' selected' : '') + '>' + esc(C.romanOfRoot(rt, spec.q).replace(/[^IViv♭♯]+$/, '')) + ' — ' + esc(C.spellPc(T.degreeSemis(rt), W.key)) + '</option>').join('');
      const qList = C.QUALITY_CHOICES.indexOf(spec.q) === -1 ? C.QUALITY_CHOICES.concat([spec.q]) : C.QUALITY_CHOICES;
      const qOpts = qList.map(q => '<option value="' + q + '"' + (q === spec.q ? ' selected' : '') + '>' + esc(T.QUALITIES[q].name) + '</option>').join('');
      h += '<section class="sheet-section"><h3>Any chord</h3><div class="chord-row"><label class="opt-inline"><span>Root</span><select id="nt-root">' + rootOpts + '</select></label>' +
        '<label class="opt-inline"><span>Kind</span><select id="nt-q">' + qOpts + '</select></label></div></section>';
      const fx = C.MOD_FUNCS.filter(f => !f.inv), inv = C.MOD_FUNCS.filter(f => f.inv);
      const chip = f => '<button type="button" class="chip' + (spec.mods.indexOf(f.id) !== -1 ? ' on' : '') + '" data-mod="' + f.id + '" title="' + esc(f.does) + '">' + (f.figs ? '<span class="figs"><i>' + f.figs.join('</i><i>') + '</i></span>' : esc(f.name)) + '</button>';
      h += '<section class="sheet-section"><h3>Change it</h3>' + note('nt-change', 'Stuck to this chord, so the box always plays it this way. The tabs (Z X C V B) do the same only while they are on.') +
        '<div class="chips">' + fx.map(chip).join('') + '</div><div class="chips inv"><span class="chips-label">Inversions</span>' + inv.map(chip).join('') + '</div></section>';
      h += '<section class="sheet-section"><h3>Label</h3><input class="text-in" id="nt-label" type="text" maxlength="12" placeholder="e.g. Verse, Chorus (shown above the name)" value="' + esc(b.label || '') + '"></section>';
    }
    if (can('ownNotes')) {
      const ms = midisOf(id), lit = new Set(ms);
      h += '<section class="sheet-section"><h3>Its notes' + (voice ? ' <span class="badge">Your own</span>' : '') + '</h3>' +
        note('nt-notes', 'Tap a key to add a note or take one away. Your own notes belong to this chord: if the box’s chord changes they rest, and come back when it does.') +
        '<div class="kbd-wrap"><div class="kbd" id="nt-kbd" style="--w:' + whiteCount() + '">' + keyboardHtml(lit) + '</div></div>' +
        '<div class="sheet-actions left"><button class="btn ghost" id="nt-down" type="button">▼ Octave down</button><button class="btn ghost" id="nt-up" type="button">▲ Octave up</button>' +
        (voice ? '<button class="btn ghost" id="nt-reset" type="button">The chord’s own notes</button>' : '') + '</div>' +
        '<div class="tone-pills">' + ms.slice().sort((a, b2) => a - b2).map(x => {
          const n = C.spellPc(((x - C.tonicMidi(W.key)) % 12 + 12) % 12, W.key);
          return '<span style="--tc:' + (T.KEY_COLORS[n.charAt(0)] || '#888') + '">' + esc(n) + '<sub>' + (Math.floor(x / 12) - 1) + '</sub></span>';
        }).join('') + '</div></section>';
    }
    return h;
  }
  function keyboardHtml(lit) {
    const whites = [], blacks = [];
    const BLACK = [1, 3, 6, 8, 10];
    let w = 0;
    for (let mm = KB_LO; mm <= KB_HI; mm++) {
      const pc = mm % 12;
      const name = C.spellPc(((mm - C.tonicMidi(W.key)) % 12 + 12) % 12, W.key);
      const col = T.KEY_COLORS[name.charAt(0)] || '#888';
      const on = lit.has(mm);
      if (BLACK.indexOf(pc) === -1) {
        whites.push('<button type="button" class="wk' + (on ? ' on' : '') + '" data-m="' + mm + '" style="--tc:' + col + '" aria-label="' + esc(name) + (Math.floor(mm / 12) - 1) + '">' + (pc === 0 ? '<small>C' + (Math.floor(mm / 12) - 1) + '</small>' : '') + (on ? '<b>' + esc(name) + '</b>' : '') + '</button>');
        w++;
      } else {
        blacks.push('<button type="button" class="bk' + (on ? ' on' : '') + '" data-m="' + mm + '" style="--x:' + w + ';--tc:' + col + '" aria-label="' + esc(name) + (Math.floor(mm / 12) - 1) + '">' + (on ? '<b>' + esc(name) + '</b>' : '') + '</button>');
      }
    }
    return '<div class="whites">' + whites.join('') + '</div>' + blacks.join('');
  }
  function whiteCount() { let w = 0; for (let mm = KB_LO; mm <= KB_HI; mm++) if ([1, 3, 6, 8, 10].indexOf(mm % 12) === -1) w++; return w; }
  function wireNotes(id, body) {
    const t0 = () => C.tonicMidi(W.key);
    const wrap = body.querySelector('.kbd-wrap'), lit = body.querySelectorAll('#nt-kbd .on');
    if (wrap && lit.length && wrap.scrollWidth > wrap.clientWidth) {
      const xs = Array.from(lit).map(k => k.offsetLeft + k.offsetWidth / 2);
      wrap.scrollLeft = Math.max(0, (Math.min(...xs) + Math.max(...xs)) / 2 - wrap.clientWidth / 2);
    }
    /* a new chord: fixed from now on; own notes rest (they belong to the chord they were made for, D8) */
    const chordChanged = spec => { setBox(id, { spec }); hearChord(id); };
    const q = s => body.querySelector(s);
    if (q('#nt-root')) q('#nt-root').addEventListener('change', e => chordChanged({ root: e.target.value, q: baseSpec(id).q, mods: baseSpec(id).mods }));
    if (q('#nt-q')) q('#nt-q').addEventListener('change', e => chordChanged({ root: baseSpec(id).root, q: e.target.value, mods: baseSpec(id).mods }));
    if (q('#nt-fixed')) q('#nt-fixed').addEventListener('change', e => { if (e.target.checked) setBox(id, { spec: S.clone(baseSpec(id)) }); else setBox(id, { spec: null }); });
    if (q('#nt-back')) q('#nt-back').addEventListener('click', () => { setBox(id, { spec: null }); hearChord(id); });
    if (q('#nt-pick')) q('#nt-pick').addEventListener('click', () => openChordPicker('replace'));
    body.querySelectorAll('.chip[data-mod]').forEach(b => b.addEventListener('click', () => chordChanged(C.toggleMod(baseSpec(id), b.dataset.mod))));
    if (q('#nt-label')) q('#nt-label').addEventListener('input', e => {
      const v = e.target.value.trim().slice(0, 12);
      W.boxes[id] = Object.assign({}, boxOf(id));
      if (v) W.boxes[id].label = v; else delete W.boxes[id].label;
      changed(); renderBox(id);
    });
    if (q('#nt-kbd')) q('#nt-kbd').addEventListener('click', e => {
      const k = e.target.closest('button[data-m]'); if (!k) return;
      const mm = +k.dataset.m;
      const cur = midisOf(id);
      let next;
      if (cur.indexOf(mm) !== -1) {
        if (cur.length <= 1) { toast('A chord needs at least one note'); return; }
        next = cur.filter(x => x !== mm);
      } else {
        if (cur.length >= 8) { toast('Eight notes at most'); return; }
        next = cur.concat([mm]);
        PL.audio();
        Audio.schedule('chords', [440 * Math.pow(2, (mm - 69) / 12)], W.sound, Audio.ensure().currentTime + 0.01, 0.4, 1);
      }
      setOwnNotes(id, next.map(x => x - t0()));
    });
    const shift = d => {
      const cur = midisOf(id);
      if (cur.some(x => x + d < KB_LO || x + d > KB_HI)) { toast(d > 0 ? 'That is as high as it goes' : 'That is as low as it goes'); return; }
      setOwnNotes(id, cur.map(x => x + d - t0()));
      hearChord(id);
    };
    if (q('#nt-down')) q('#nt-down').addEventListener('click', () => shift(-12));
    if (q('#nt-up')) q('#nt-up').addEventListener('click', () => shift(12));
    if (q('#nt-reset')) q('#nt-reset').addEventListener('click', () => { setBox(id, { voice: null, voiceFor: null }); hearChord(id); });
  }
  function setOwnNotes(id, voice) {
    const sp = baseSpec(id);
    setBox(id, { voice, voiceFor: { root: sp.root, q: sp.q, mods: sp.mods } });
  }
  function hearChord(id) {
    PL.audio();
    const ms = midisOf(id);
    Audio.schedule('chords', ms.map(m => 440 * Math.pow(2, (m - 69) / 12)), W.sound, Audio.ensure().currentTime + 0.02, 0.9, 1);
  }

  /* ================= WORKSPACES: what other parts ask about ================= */
  function withScale(ws, fn) {
    const was = C.scaleId();
    C.setScale(ws.scale);
    try { return fn(); } finally { C.setScale(was); }
  }
  function keyAndScale(ws) { return withScale(ws, () => C.keyName(ws.key) + ' ' + C.scale().name); }
  function boardColors(ws) {
    return withScale(ws, () => shownOf(ws).slice(0, 16).map(id => {
      const b = ws.boxes[id] || {};
      const sp = C.parse(b.spec) || C.defaultSpec(/^b\d+$/.test(id) ? b.role || 'f' : id);
      return C.describe(sp, null, ws.key).color;
    }));
  }
  function meta(ws) {
    const n = withScale(ws, () => shownOf(ws).length);
    return keyAndScale(ws) + ' · ' + n + ' chord' + (n === 1 ? '' : 's') + (ws.beat ? ' · ' + ws.beat.title : '');
  }

  /* opening a workspace (library.js) */
  function load(ws) {
    PL.stop();
    PL.releaseAll();
    W = S.cleanWs(ws);
    C.setScale(W.scale);
    if (editing) { editing = false; document.body.classList.remove('editing'); $('edit-banner').hidden = true; }
    closePop();
    if (isOpen('box-sheet')) closeSheet('box-sheet');
    VC.rail.clearLatched();
    PL.setMeter(meter());
    PL.setBpm(W.bpm);
    PL.setBeat(W.beat);
    if (window.Samples && Samples.isSampled(W.sound)) Samples.want(W.sound);
    renderAll();
  }
  function renderAll() {
    renderTop();
    renderBar();
    renderRail();
    renderBoxes();
    if (popOpen) refreshPop();
  }

  /* ================= GO ================= */
  VC.app = {
    prefs: () => Object.assign({}, PR, { bpm: W.bpm }),
    state: () => ({ beat: W.beat, meter: W.meter }),
    ws: () => W,
    boxPlay: id => ({ midis: midisOf(id), rhythm: rhythmOf(id), sound: W.sound }),
    light, toast, transportChanged, setBeat, openSheet, closeSheet, note, load, renderAll,
    keyAndScale, boardColors, meta, tonicColor: () => tonicColor()
  };
  window.addEventListener('resize', () => { layoutBoxes(); placePop(); });
  document.addEventListener('pointerdown', () => PL.audio(), { once: true, capture: true });
  document.addEventListener('keydown', () => PL.audio(), { once: true, capture: true });
  if (VC.links.EMBED === 'preview') document.body.classList.add('embed-preview');
  if (window.top !== window) document.documentElement.classList.add('in-iframe');
  lessons().wire();
  renderAll();
  VC.library.boot().then(() => lessons().applyShell());
})();
