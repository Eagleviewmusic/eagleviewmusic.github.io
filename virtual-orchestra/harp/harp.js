// Virtual Harp: the page. Playing the strings by hand and from the computer keys, working the pedals, playing the
// examples, and the settings. (The instrument is harp-shape.js; its pictures harp-2d.js and, in 3D, harp-3d.js; its
// sound harp-sound.js; the music harp-music.js.)
(function () {
  'use strict';
  const H = HarpShape, S = H.STRINGS, Sound = HarpSound, M = HarpMusic, EX = M.EXAMPLES, $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- what is kept in this browser: how it sounds and looks, never how the pedals are set ----------
  // (every visit starts with the pedals in the middle, so the next person finds a harp in C)
  const KEY = 'virtual-harp-settings', DEFAULTS = { volume: 0.9, room: 0.28, ring: 'long', keys: true, picture: 'drawing' };
  const settings = Object.assign({}, DEFAULTS);
  try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; Object.keys(DEFAULTS).forEach(k => { if (typeof s[k] === typeof DEFAULTS[k]) settings[k] = s[k]; }); } catch (e) { /* private window */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* private window */ } };
  const useSound = () => { Object.assign(Sound.settings, { volume: settings.volume, room: settings.room, ring: settings.ring }); Sound.apply(); };
  useSound();

  // ---------- the pictures ----------
  let pedals = H.setting(''), base = 21;                       // base: the C the Z key plays, and where the close-up starts
  // The harp is shown as the flat drawing or in 3D (the 3D button). Whatever happens to the harp happens to both, so
  // either can be brought out at any moment and is already right: `harp` passes each call on to the drawing and, once
  // it has started, to the 3D harp.
  const flat = Harp2D.create($('harp')), close = Harp2D.closeup($('closeup')), board = Harp2D.pedals($('pedals'));
  let solid = null;                                            // the 3D harp, once it has started (see "the 3D harp")
  const harp = {};
  ['pluck', 'tint', 'damp', 'clear', 'setPedals', 'lens'].forEach(m => { harp[m] = (...a) => { flat[m](...a); if (solid) solid[m](...a); }; });

  // ---------- the computer keys ----------
  // Three rows, an octave apart, each string in turn from C: Z X C V B N M , . /   A S D F G H J K L ;   Q W E R T Y U I O P
  const ROWS = [['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash'], ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'], ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP']];
  const stringOfKey = code => { for (let r = 0; r < 3; r++) { const k = ROWS[r].indexOf(code); if (k >= 0) return base + 7 * r + k; } return null; };
  const keyOf = i => { const k = i - base; return k < 0 || k > 23 ? '' : ROWS[Math.min(2, Math.floor(k / 7))][k - 7 * Math.min(2, Math.floor(k / 7))].slice(-1); };

  const noKeys = window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches;      // a tablet or a phone: no keys to name
  function drawClose() {
    const from = close.setFrom(base), last = Math.min(H.COUNT, from + close.count) - 1;
    close.setPedals(pedals); close.draw(settings.keys && !noKeys, keyOf);
    harp.lens(from, last);
    $('closeRange').textContent = `${S[from].letter}${S[from].oct} to ${S[last].letter}${S[last].oct}`;
    $('lowerBtn').disabled = base <= 0; $('higherBtn').disabled = base >= 35;
  }
  function look(b) { base = Math.max(0, Math.min(35, b)); drawClose(); }

  // ---------- plucking ----------
  let cardFor = null;
  function show(i, amp, midi) { const c = H.blend(midi); harp.pluck(i, amp, c); close.pluck(i, amp, c); }
  function pluck(i, amp) {                                       // by hand
    if (i == null || i < 0 || i >= H.COUNT || !Sound.ensure()) return;
    const midi = H.pitch(S[i], pedals);
    Sound.pluck(i, midi, { amp });
    show(i, amp, midi);
    card(i);
  }
  function card(i) {
    cardFor = i;
    const el = $('infoCard');
    if (i == null) { el.innerHTML = '<span class="hint">Press a string to pluck it. Slide across the strings for a glissando.</span>'; return; }
    const s = S[i], p = s.fixed ? null : pedals[s.letter], midi = H.pitch(s, pedals), [a, b] = H.pair(midi), name = H.nameOf(s, pedals), sounds = 'C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' ')[midi % 12];
    const odd = { 'B♯': 1, 'E♯': 1, 'C♭': 1, 'F♭': 1 }[name] ? ` It sounds the same as ${sounds}.` : '';
    el.innerHTML = `<div class="ic-top"><span class="ic-note" style="background:linear-gradient(90deg,${a} 15%,${b} 85%);color:${H.inkOn(midi)}">${name[0]}${name[1] ? `<span class="cu-acc">${name[1]}</span>` : ''}</span><span><b>${s.colour === 'plain' ? 'A plain string' : `A ${s.colour} string`}</b>${s.i === 21 ? 'middle C' : `number ${s.number} of 47`} · ${s.made}</span></div>`
      + (s.fixed ? 'No discs: the pedals never change this string.' : ['Pedal up: the whole string rings, so it is <b>flat</b>.', 'Pedal in the middle: the upper disc grips it, so it is <b>natural</b>.', 'Pedal down: the lower disc grips it too, so it is <b>sharp</b>.'][p] + odd);
  }

  // A press plucks the string under it; a slide plucks every string it crosses, in order, however fast it goes
  // (own: the 3D harp. There only a press ON a string is taken, and it is kept from the box round the picture, which
  // turns the harp: a press beside the strings is left for that.)
  function playable(svg, view, find, between, inside, own) {
    const hands = new Map();
    svg.addEventListener('pointerdown', e => {
      if (e.button || e.harpTaken) return;
      const p = view.locate(e);
      if (!p || !inside(p, e)) return;
      if (own) { if (find(p) == null) return; e.stopPropagation(); }
      e.preventDefault();
      try { svg.setPointerCapture(e.pointerId); } catch (err) { /* a made-up pointer */ }
      const i = find(p);
      // (the slide starts from the string itself, not from beside it, or setting off across it would pluck it twice)
      hands.set(e.pointerId, { p: i == null ? p : { ...p, x: view.xOf(i) }, t: e.timeStamp });
      view.hover(null);
      pluck(i, 0.82);
    });
    svg.addEventListener('pointermove', e => {
      const h = hands.get(e.pointerId);
      if (!h) { if (e.pointerType === 'mouse' && !e.buttons) { const p = view.locate(e), i = p && inside(p, e) ? find(p) : null; view.hover(i); if (own) svg.parentElement.parentElement.classList.toggle('on-string', i != null); } return; }
      if (own) e.stopPropagation();
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [], moves = list.length ? list : [e];
      moves.forEach(m => {
        const p = view.locate(m); if (!p) return;
        const hit = between(h.p, p);
        // several strings in one move of the mouse: spread them over the time the move took, not all at once
        const span = Math.min(45, Math.max(0, m.timeStamp - h.t));
        hit.forEach((i, k) => { const wait = span * k / hit.length; if (wait < 4) pluck(i, 0.58); else setTimeout(() => pluck(i, 0.58), wait); });
        h.p = p; h.t = m.timeStamp;
      });
    });
    const up = e => hands.delete(e.pointerId);
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up); svg.addEventListener('lostpointercapture', up);
    svg.addEventListener('pointerleave', () => view.hover(null));
    svg.addEventListener('contextmenu', e => e.preventDefault());
  }
  const onPedal = e => e.target.closest && e.target.closest('.hp-pedal');
  playable($('harp'), flat, p => Harp2D.nearest(p, 3), Harp2D.crossed, (p, e) => !onPedal(e));
  playable($('closeup'), close, p => close.nearest(p), close.crossed, () => true);

  function damp() { Sound.damp(); harp.damp(); close.damp(); }
  $('dampBtn').addEventListener('click', damp);
  $('lowerBtn').addEventListener('click', () => look(base - 7));
  $('higherBtn').addEventListener('click', () => look(base + 7));

  // ---------- the pedals ----------
  const sel = $('presetSel');
  sel.innerHTML = '<option value="-1" hidden>your own setting</option>' + [...new Set(H.PRESETS.map(p => p.group))].map(g => `<optgroup label="${esc(g)}">${H.PRESETS.map((p, i) => p.group === g ? `<option value="${i}">${esc(p.name)}</option>` : '').join('')}</optgroup>`).join('');
  function setPedals(next, from) {
    const moved = H.PEDALS.filter(l => next[l] !== pedals[l]);
    if (moved.length === 0 && from !== 'start') return;
    pedals = Object.assign({}, next);
    harp.setPedals(pedals); close.setPedals(pedals); close.rename(); board.set(pedals);
    // every string of that letter follows its pedal, and one that is ringing slides to its new note
    Sound.ringing.forEach(i => { if (moved.includes(S[i].letter) && !S[i].fixed) { const m = H.pitch(S[i], pedals); Sound.bend(i, m); harp.tint(i, H.blend(m)); close.tint(i, H.blend(m)); } });
    sel.value = String(H.PRESETS.findIndex(p => H.same(p.set, pedals)));
    if (cardFor != null) card(cardFor);
    if (typeof sheetHead === 'function' && from !== 'start') sheetHead();
  }
  // (the names: `pedals` is where the seven pedals stand; `board` is the drawing of them under the close-up)
  const movePedal = (l, pos) => setPedals(Object.assign({}, pedals, { [l]: Math.max(0, Math.min(2, pos)) }));
  sel.addEventListener('change', () => { const p = H.PRESETS[Number(sel.value)]; if (p) setPedals(p.set); sel.blur(); });
  // press a notch and the pedal goes there; or take hold of the pedal and drag it; or press its name for the next notch
  const feet = new Map(), pedalSvg = $('pedals');
  pedalSvg.addEventListener('pointerdown', e => {
    const at = board.at(e);
    if (!at || !at.over || e.button) return;
    e.preventDefault();
    const el = pedalSvg.querySelector(`.pb-pedal[data-l="${at.letter}"]`); el.focus({ preventScroll: true });
    if (at.pos == null) { movePedal(at.letter, (pedals[at.letter] + 1) % 3); return; }
    try { pedalSvg.setPointerCapture(e.pointerId); } catch (err) { /* a made-up pointer */ }
    feet.set(e.pointerId, at.letter);
    movePedal(at.letter, at.pos);
  });
  pedalSvg.addEventListener('pointermove', e => { const l = feet.get(e.pointerId); if (!l) return; const at = board.at(e); if (at) movePedal(l, at.pos == null ? 2 : at.pos); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => pedalSvg.addEventListener(t, e => feet.delete(e.pointerId)));
  pedalSvg.addEventListener('keydown', e => {
    const el = e.target.closest('.pb-pedal'); if (!el) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) { e.preventDefault(); e.stopPropagation(); movePedal(el.dataset.l, pedals[el.dataset.l] + step); }
  });
  // the pedals on the harp itself work too: each press takes one to its next notch
  $('harp').addEventListener('pointerdown', e => { const a = onPedal(e); if (a && !e.button) { e.preventDefault(); movePedal(a.dataset.l, (pedals[a.dataset.l] + 1) % 3); board.nudge(a.dataset.l); } });

  // ---------- the examples ----------
  const DIGITS = '1234567890';
  $('exList').innerHTML = EX.map((x, i) => (i === 0 || EX[i - 1].group !== x.group ? `<div class="ex-head">${esc(x.group)}</div>` : '')
    + `<button type="button" class="ex-btn" data-x="${i}" title="Press ${DIGITS[i]} to play it"><span class="ex-key">${DIGITS[i]}</span><span class="ex-name">${esc(x.name)}</span><span class="ex-need">${x.any ? 'any pedals' : x.pedals ? 'pedals: ' + H.PEDALS.filter(l => x.set[l] !== 1).map(l => l + H.SIGN[x.set[l]]).join(' ') : ''}</span></button>`).join('');
  const buttons = [...document.querySelectorAll('.ex-btn')];
  let chosen = null, playing = null, repeat = false, speed = 1, asking = false, page = -1, pageList = [];
  const fits = x => x.any || H.same(x.set, pedals, x.letters);

  const sheetWidth = () => $('sheetMusic').clientWidth;
  function turnTo(p) { page = p; const [a, b] = pageList[p]; $('sheetMusic').innerHTML = M.engrave(chosen, a, b, sheetWidth()); }
  function sheetHead() {
    const el = $('sheetHead'), x = chosen;
    if (!x) { el.innerHTML = '<span class="say">Choose an example to see its music and hear it. The right hand is written above, the left hand below.</span>'; return; }
    if (asking && fits(x)) asking = false;
    const wrong = x.any ? [] : x.letters.filter(l => x.set[l] !== pedals[l]), need = H.PEDALS.filter(l => wrong.includes(l)).map(l => l + H.SIGN[x.set[l]]).join(' ');
    el.innerHTML = `<b>${esc(x.name)}</b>` + (asking
      ? `${Harp2D.diagram(x.set, wrong)}<span class="say">This one is written for <b>${need}</b>. Move ${wrong.length > 1 ? 'those pedals' : 'that pedal'} yourself, or:</span><button type="button" class="go" data-go="set">Set the pedals and play</button><button type="button" class="go plain" data-go="as">Play it as it is</button>`
      : `${x.any ? '' : Harp2D.diagram(x.set)}<span class="say">${esc(x.tip)}</span>`);
  }
  $('sheetHead').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b || !chosen) return; if (b.dataset.go === 'set') setPedals(chosen.set); asking = false; play(chosen); });
  function choose(x) {
    if (chosen !== x) { chosen = x; pageList = M.pages(x, sheetWidth()); turnTo(0); }
    buttons.forEach((b, i) => b.classList.toggle('chosen', EX[i] === x));
    sheetHead();
  }
  // Pressing an example plays it. If it is written for other pedals it asks first: pressing it again is a yes.
  function press(i) {
    const x = EX[i];
    if (playing && playing.x === x) { stop(); return; }
    stop();
    if (fits(x)) { asking = false; choose(x); play(x); return; }
    if (asking && chosen === x) { asking = false; setPedals(x.set); play(x); return; }
    asking = true; choose(x);
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => press(i)));

  // Playing: a little ahead of the clock, note by note, so a pedal moved (or the speed changed) while an example plays
  // is heard from the next note on.
  const AHEAD = 0.13;
  function play(x) {
    if (!Sound.ensure()) return;
    stop();
    choose(x);
    if (base !== x.look) look(x.look);
    const p = playing = { x, next: 0, at: 0, time: 0, timers: new Set(), queue: [...x.events].sort((a, b) => a.at - b.at) };
    refresh();
    // the first time, the recorded strings may still be arriving: wait for them
    if (Sound.state !== 'ready' && window.OrchestraRecordings) OrchestraRecordings.waiting(Sound.state === 'failed');
    const wait = Sound.state === 'ready' || Sound.state === 'failed' ? Promise.resolve() : Sound.load();
    wait.then(() => { if (playing !== p) return; p.time = Sound.now + 0.18; p.tick = setInterval(() => step(p), 25); step(p); });
  }
  const secs = x => 60 / (x.beat * speed) / M.METERS[x.meter].beat;
  function later(p, when, fn) { const id = setTimeout(() => { p.timers.delete(id); if (playing === p) fn(); }, Math.max(0, (when - Sound.now) * 1000)); p.timers.add(id); }
  function step(p) {
    const x = p.x;
    while (playing === p) {
      const e = p.queue[p.next], tick = secs(x), at = e ? e.at : x.total, t = p.time + (at - p.at) * tick;
      if (t > Sound.now + AHEAD) return;
      p.time = Math.max(t, Sound.now); p.at = at;
      if (!e) {
        if (repeat) { p.next = 0; p.at = 0; continue; }
        clearInterval(p.tick);
        later(p, t + 0.05, () => finish(p));
        return;
      }
      p.next++;
      sound(p, e, t, tick);
    }
  }
  function sound(p, e, t, tick) {
    const x = p.x, strings = e.notes.map(n => n.i), bar = e.bar;
    const pg = pageList.findIndex(([a, b]) => bar >= a && bar < b);
    later(p, t - (e.at === x.starts[bar] ? 0.03 : 0), () => { if (pg !== page) turnTo(pg); light(e); });
    // As each bar begins the left hand quietens the low strings of the bar before, or they would blur together
    if (e.at === x.starts[bar] && e.hand === 'r' && !x.any) {
      const coming = new Set(x.events.filter(o => o.bar === bar).flatMap(o => o.notes.map(n => n.i)));
      later(p, t, () => Sound.ringing.forEach(i => { if (i < 21 && !coming.has(i)) { Sound.damp(i); harp.damp(i); close.damp(i); } }));
    }
    if (e.rest) return;
    const amp = (x.soft ? (e.hand === 'r' ? 0.36 : 0.45) : e.hand === 'r' ? 0.82 : 0.6) * (strings.length > 2 ? 0.85 : 1) * (0.95 + 0.1 * Math.random());
    const one = (i, when, a) => { Sound.pluck(i, H.pitch(S[i], pedals), { when, amp: a, harmonic: e.harm }); later(p, when, () => show(i, a, H.pitch(S[i], pedals) + (e.harm ? 12 : 0))); };
    if (e.roll) {
      const all = (e.mate ? [...strings, ...e.mate.notes.map(n => n.i)] : strings).sort((a, b) => a - b), gap = Math.min(0.055, e.dur * tick * 0.6 / all.length);
      strings.forEach(i => one(i, t + all.indexOf(i) * gap, amp));
    } else strings.forEach(i => one(i, t, amp));
    if (e.gliss) {
      const from = strings[0], to = e.to.notes[0].i, dir = to > from ? 1 : -1, count = Math.abs(to - from), dur = e.dur * tick;
      for (let k = 1; k < count; k++) one(from + dir * k, t + dur * Math.pow(k / count, 0.9), 0.42 + 0.2 * k / count);
    }
  }
  function light(e) {
    const box = $('sheetMusic');
    box.querySelectorAll('.ev.on').forEach(el => { if (playing && playing.x.events[Number(el.dataset.k)].hand === e.hand) el.classList.remove('on'); });
    const el = box.querySelector(`.ev[data-k="${e.k}"]`);
    if (el) el.classList.add('on');
  }
  function finish(p) {
    if (playing !== p) return;
    playing = null;
    clearInterval(p.tick); p.timers.forEach(clearTimeout);
    document.querySelectorAll('.music .ev.on').forEach(el => el.classList.remove('on'));
    refresh();
  }
  function stop() { const p = playing; if (!p) return; finish(p); damp(); if (page !== 0) turnTo(0); }
  function refresh() {
    $('stopBtn').disabled = !playing;
    buttons.forEach((b, i) => b.classList.toggle('playing', !!playing && playing.x === EX[i]));
    $('repeatBtn').setAttribute('aria-pressed', String(repeat)); $('repeatLabel').textContent = repeat ? 'Repeat: on' : 'Repeat: off';
    $('speedValue').textContent = Math.round(speed * 100) + '%';
    $('slowerBtn').disabled = speed <= 0.5; $('fasterBtn').disabled = speed >= 1.5;
  }
  const setRepeat = on => { repeat = on; refresh(); }, setSpeed = (v, any) => { speed = any ? v : Math.max(0.5, Math.min(1.5, Math.round(v * 10) / 10)); refresh(); };   // (any: for tests, to play faster than the button goes)
  $('repeatBtn').addEventListener('click', () => setRepeat(!repeat));
  $('stopBtn').addEventListener('click', stop);
  $('slowerBtn').addEventListener('click', () => setSpeed(speed - 0.1));
  $('fasterBtn').addEventListener('click', () => setSpeed(speed + 0.1));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  // ---------- the computer keys ----------
  window.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') { if (panel.classList.contains('open')) closeSettings(); else stop(); return; }
    if (e.target.closest && e.target.closest('input, select, textarea')) return;
    const onButton = e.target.closest && e.target.closest('button');
    if (e.code === 'Space') { if (!onButton) { e.preventDefault(); if (!e.repeat) damp(); } return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); look(base + (e.key === 'ArrowLeft' ? -7 : 7)); return; }
    if (e.repeat) return;
    const letter = e.code.startsWith('Key') ? e.code.slice(3) : '';
    if (e.shiftKey) { if (H.PEDALS.includes(letter)) { e.preventDefault(); movePedal(letter, (pedals[letter] + 1) % 3); board.nudge(letter); } return; }
    const d = /^Digit\d$/.test(e.code) ? DIGITS.indexOf(e.code.slice(5)) : -1;
    if (d >= 0) { e.preventDefault(); press(d); return; }
    const i = stringOfKey(e.code);
    if (i != null && i < H.COUNT) { e.preventDefault(); pluck(i, 0.78); return; }
    if (e.code === 'Backslash') setRepeat(!repeat);
  });

  // ---------- the 3D harp ----------
  // harp-3d.js builds the same harp in 3D (three.js, kept in lib/ so nothing loads from another site), from the same
  // measurements as the drawing. It is only fetched when 3D is wanted: someone who keeps the flat drawing never
  // downloads it. Two ways in. On a web address the page loads harp-3d.js itself (an ES module). A page opened by
  // double-click (file://) may not load modules, so there (and anywhere the module fails) it loads
  // harp-3d.bundle.js: the same code and three.js as ONE ordinary script (sh _tools/build-bundle.sh after every edit).
  const stage = document.querySelector('.stage'), d3Btn = $('d3Btn'), viewBar = $('viewBar'), spinBtn = $('spinBtn');
  let failed3d = false, loading3d = null, spinning = false;
  const in3d = () => settings.picture === '3d' && !failed3d;
  function loadBundle() {
    return new Promise((resolve, reject) => {
      if (window.Harp3D && window.Harp3D.createHarp) return resolve(window.Harp3D);
      const s = document.createElement('script');
      s.src = 'harp-3d.bundle.js?v=1';
      s.onload = () => (window.Harp3D && window.Harp3D.createHarp) ? resolve(window.Harp3D) : reject(new Error('harp-3d.bundle.js loaded without createHarp'));
      s.onerror = () => reject(new Error('harp-3d.bundle.js could not be loaded'));
      document.head.appendChild(s);
    });
  }
  const markLook = name => viewBar.querySelectorAll('[data-look]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.look === name)));
  function start3d() {
    if (solid || failed3d || loading3d) return;
    loading3d = (location.protocol === 'file:' ? loadBundle() : import('./harp-3d.js?v=1').catch(loadBundle)).then(m => {
      const made = m.createHarp($('harp3d'), { view: 'side', onPedal: l => { movePedal(l, (pedals[l] + 1) % 3); board.nudge(l); used3d(); } });
      loading3d = null;
      // it starts as the harp stands now: the pedals where they are, the close-up's strings marked
      made.setPedals(pedals, true);
      made.lens(close.from, Math.min(H.COUNT, close.from + close.count) - 1);
      made.onViewChange(() => { markLook(null); used3d(); if (spinning) { spinning = false; spinBtn.setAttribute('aria-pressed', 'false'); made.setAutoRotate(false); } });
      playable(made.canvas, made, p => Harp2D.nearest(p, 3), Harp2D.crossed, () => true, true);
      made.canvas.addEventListener('pointerdown', used3d);
      // a double-click beside the strings puts the harp back as it was (on them it is two plucks)
      made.box.addEventListener('dblclick', e => { if (Harp2D.nearest(made.locate(e), 3) == null) { made.setView('side'); markLook('side'); } });
      solid = made; window.harp3d = made;
      $('harpNote').classList.add('gone');
      showPicture();
    }).catch(err => {
      // no WebGL (or the files would not load): the flat drawing stays, and the 3D button is greyed out
      console.warn('[Virtual Harp] the 3D harp could not start:', err);
      failed3d = true; loading3d = null;
      showPicture();
    });
  }
  function used3d() { $('harpHint').classList.add('used'); }
  function showPicture() {
    const on = in3d();
    stage.classList.toggle('d3', on);
    d3Btn.setAttribute('aria-pressed', String(on)); d3Btn.disabled = failed3d;
    d3Btn.title = failed3d ? 'The 3D harp cannot start on this computer, so the flat drawing is shown' : on ? '3D is on: click for the flat drawing' : '3D is off: click for the harp you can turn round';
    if (on) start3d();
    if (solid) { solid.setAutoRotate(on && spinning); if (on) solid.resize(); }
    if (typeof refreshSettings === 'function' && panel.firstChild) refreshSettings();
  }
  function setPicture(p) { settings.picture = p === '3d' && !failed3d ? '3d' : 'drawing'; save(); showPicture(); }
  d3Btn.addEventListener('click', () => setPicture(in3d() ? 'drawing' : '3d'));
  viewBar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !solid) return;
    used3d();
    if (b === spinBtn) { spinning = !spinning; spinBtn.setAttribute('aria-pressed', String(spinning)); if (spinning) markLook(null); solid.setAutoRotate(spinning); return; }
    if (spinning) { spinning = false; spinBtn.setAttribute('aria-pressed', 'false'); solid.setAutoRotate(false); }
    solid.setView(b.dataset.look); markLook(b.dataset.look);
  });

  // ---------- the settings ----------
  const panel = $('settingsPanel'), settingsBtn = $('settingsBtn');
  const seg = (name, label, list) => `<div class="seg" role="radiogroup" aria-label="${label}">${list.map(([v, t]) => `<button type="button" role="radio" data-set="${name}" data-v="${v}">${t}</button>`).join('')}</div>`;
  panel.innerHTML = `
    <div class="sp-head"><h2>Settings</h2><button type="button" class="sp-close" id="settingsClose" aria-label="Close settings">×</button></div>
    <div class="sp-section"><h3>The picture</h3>
      <div class="sp-row">${seg('picture', 'The picture', [['drawing', 'Flat drawing'], ['3d', '3D: turn it round']])}<div class="sp-hint">Both are the same harp, and both can be played. The 3D one can be turned round and looked at from close by.</div></div></div>
    <div class="sp-section"><h3>Playing</h3>
      <div class="sp-row"><div class="sp-label">The strings ring</div>${seg('ring', 'The strings ring', [['long', 'Until they fade'], ['short', 'Short']])}<div class="sp-hint">Short: a hand stops each string straight after it is plucked (étouffé).</div></div>
      <div class="sp-row"><div class="sp-label">Computer keys under the strings</div>${seg('keys', 'Computer keys under the strings', [['1', 'Show'], ['', 'Hide']])}</div>
      <table class="sp-table"><tr><td>Z to /</td><td>ten strings, from the C on the left of the close-up</td></tr><tr><td>A to ;</td><td>the same, an octave higher</td></tr><tr><td>Q to P</td><td>an octave higher again</td></tr><tr><td>← →</td><td>move the close-up and the keys an octave</td></tr><tr><td>Shift + letter</td><td>that letter's pedal, down a notch (from the bottom, back to the top)</td></tr><tr><td>Space</td><td>damp the strings</td></tr><tr><td>1 to 0</td><td>play an example, or stop it</td></tr><tr><td>\\ and Esc</td><td>repeat; stop</td></tr></table></div>
    <div class="sp-section"><h3>Sound</h3>
      <div class="sp-row"><label class="sp-label" for="sl-volume">Volume<span class="sp-value" id="sv-volume"></span></label><input type="range" id="sl-volume" min="0" max="1.4" step="0.05"></div>
      <div class="sp-row"><label class="sp-label" for="sl-room">Room<span class="sp-value" id="sv-room"></span></label><input type="range" id="sl-room" min="0" max="1" step="0.01"><div class="sp-ends"><span>Dry</span><span>Concert hall</span></div></div>
      <button type="button" class="sp-btn" id="resetBtn">Reset</button><div class="sp-hint" id="soundState"></div></div>
    <div class="sp-section"><h3>How the pedals work</h3>
      <p class="sp-about">A harp has seven strings in every octave, one for each letter, and none for the sharps and flats. The <b>seven pedals</b> make those. Each pedal works one letter, on every string of that letter at once.</p>
      <p class="sp-about">A rod inside the column joins each pedal to little <b>discs</b> along the neck, two for each string. <b>Up:</b> no disc touches the string, and it is flat. <b>Middle:</b> the upper disc turns and grips it, so less of it rings, and it is a half step higher: natural. <b>Down:</b> the lower disc grips it too, and it is sharp.</p>
      <p class="sp-about">The left foot works <b>D C B</b> and the right foot <b>E F G A</b>. Players learn a sentence for them, such as "Did Columbus Bring Enough Food Going to America?"</p>
      <p class="sp-about">In harp music the setting is drawn as a line with seven marks: above the line for flat, on it for natural, below it for sharp. The tall stroke divides the feet. ${Harp2D.diagram(H.setting('D C# B E F# G A')).replace('ped-dia"', 'ped-dia" style="vertical-align:middle"')} is D major.</p></div>
    <div class="sp-section"><h3>About the harp</h3>
      <p class="sp-about">This is a <b>concert grand pedal harp</b>: 47 strings, from C1 to G7. The C strings are red and the F strings black, so the player can find the rest. The low strings are wound with wire, the middle ones are gut and the top ones nylon. The lowest two and the highest have no discs, so their pedals do not change them.</p>
      <p class="sp-about">You are looking from the player's left. The player sits behind the short strings with the harp leaning on the right shoulder, one hand on each side of the strings.</p>
      <p class="sp-about">The colour a string lights up in goes with the note it sounds: C is red, D orange, E yellow, F green, G teal, A blue and B purple.</p></div>`;
  function refreshSettings() {
    panel.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-checked', String(typeof settings[b.dataset.set] === 'boolean' ? !!b.dataset.v === settings[b.dataset.set] : b.dataset.v === settings[b.dataset.set])));
    panel.querySelectorAll('[data-set="picture"]').forEach(b => { b.setAttribute('aria-checked', String(b.dataset.v === (in3d() ? '3d' : 'drawing'))); if (b.dataset.v === '3d') b.disabled = failed3d; });
    ['volume', 'room'].forEach(k => { $('sl-' + k).value = settings[k]; $('sv-' + k).textContent = Math.round(settings[k] * 100) + '%'; });
    $('soundState').textContent = { idle: '', loading: 'Loading the recorded harp…', ready: 'The strings are recordings of a real concert harp.', failed: 'The recorded harp did not load. Open the page again.' }[Sound.state];
  }
  const changed = () => { save(); useSound(); refreshSettings(); };
  panel.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.set; if (k === 'picture') { setPicture(b.dataset.v); refreshSettings(); return; } settings[k] = typeof DEFAULTS[k] === 'boolean' ? !!b.dataset.v : b.dataset.v; changed(); if (k === 'keys') drawClose(); }));
  ['volume', 'room'].forEach(k => $('sl-' + k).addEventListener('input', e => { settings[k] = Number(e.target.value); changed(); }));
  $('resetBtn').addEventListener('click', () => { settings.volume = DEFAULTS.volume; settings.room = DEFAULTS.room; changed(); });
  Sound.onChange(refreshSettings);
  const openSettings = () => { panel.classList.add('open'); settingsBtn.setAttribute('aria-expanded', 'true'); };
  function closeSettings() { panel.classList.remove('open'); settingsBtn.setAttribute('aria-expanded', 'false'); }
  settingsBtn.addEventListener('click', () => panel.classList.contains('open') ? closeSettings() : openSettings());
  $('settingsClose').addEventListener('click', closeSettings);
  document.body.addEventListener('pointerdown', e => { if (!e.target.closest('.settings-panel, #app-header')) closeSettings(); });

  // ---------- fit the window ----------
  let shape = '';
  function fit() {
    const header = $('app-header').offsetHeight, w = window.innerWidth, h = window.innerHeight - header, lay = $('layout'), box = $('scroller'), outer = $('scaling-outer');
    const want = w < 620 && w < h ? 'phone' : w < h * 1.12 ? 'tall' : '';
    box.style.paddingTop = header + 'px'; panel.style.top = header + 'px';
    if (want !== shape) {
      shape = want;
      ['phone', 'tall'].forEach(c => { lay.classList.toggle(c, c === want); }); box.classList.toggle('phone', want === 'phone');
      if (chosen) { const at = pageList[page] ? pageList[page][0] : 0; pageList = M.pages(chosen, sheetWidth()); turnTo(Math.max(0, pageList.findIndex(([a, b]) => at >= a && at < b))); }
    }
    const k = want === 'phone' ? (w - 12) / lay.offsetWidth : Math.min((h - 16) / lay.offsetHeight, (w - 20) / lay.offsetWidth);
    outer.style.transform = `scale(${Math.max(0.1, k)})`;
    outer.style.marginTop = want === 'phone' ? '8px' : ''; outer.style.marginBottom = want === 'phone' ? `${lay.offsetHeight * (k - 1) + 16}px` : '';
    if (solid && in3d()) solid.resize();
  }
  window.addEventListener('resize', fit); window.addEventListener('load', fit);

  drawClose();
  setPedals(pedals, 'start');
  card(null); sheetHead(); refresh(); refreshSettings(); fit();
  showPicture();
  choose(EX[0]);
  // the recorded strings start to load once the page is up, so the first pluck is already the real harp
  setTimeout(() => Sound.load(), 200);

  // (for looking at it from the console, and for testing)
  window.VirtualHarp = { pluck, play, press, stop, damp, setPedals, movePedal, look, setRepeat, setSpeed, setPicture, settings, get pedals() { return pedals; }, get playing() { return playing && playing.x.name; }, get base() { return base; } };
})();
