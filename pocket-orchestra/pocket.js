// Pocket Orchestra: one 3D instrument, a row of notes, and one button.
//
// Two kinds of page load this file: index.html (it only asks which instrument), and one page for each instrument
// (flute.html …), made by _tools/build.mjs from that instrument's page in ../virtual-orchestra/. On those, the instrument's
// own page is all there, out of sight: its 3D model is moved into this file's stage and its own functions make the sound
// and move the keys, so whatever is improved there is improved here.
//
// Address: flute.html?key=Bb  (C Db D Eb E F Gb G Ab A Bb B, or chromatic) opens in that key.
(function () {
  'use strict';
  const P = window.POCKET || null, LIST = window.POCKET_LIST;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const button = (cls, html) => { const b = el('button', cls, html); b.type = 'button'; return b; };

  // ---------- keys and notes ----------
  const KEYS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'], STEPS = [0, 2, 4, 5, 7, 9, 11, 12];
  const LETTERS = 'CDEFGAB', PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const NATURAL = { 0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B' };
  const COLORS = { C: '#FF3B30', D: '#FF8A00', E: '#FFF200', F: '#34C759', G: '#30C0C6', A: '#007AFF', B: '#AF52DE' };   // the orchestra's note colours
  const BLACK = { 1: ['C♯', 'D♭'], 3: ['D♯', 'E♭'], 6: ['F♯', 'G♭'], 8: ['G♯', 'A♭'], 10: ['A♯', 'B♭'] };
  const inAddress = k => k === 'chromatic' ? 'chromatic' : KEYS[k].replace('♭', 'b');
  const fromAddress = t => {
    if (!t) return null;
    if (/^chrom/i.test(t)) return 'chromatic';
    const m = /^([A-Ga-g])(b|♭|#|♯)?$/.exec(t); if (!m) return null;
    return (PC[m[1].toUpperCase()] + (m[2] ? (/[b♭]/.test(m[2]) ? 11 : 1) : 0)) % 12;
  };
  // a scale note's name: each letter once, going up from the key note
  function spell(key, step) {
    const letter = LETTERS[(LETTERS.indexOf(KEYS[key][0]) + step) % 7];
    let d = ((key + STEPS[step] - PC[letter]) % 12 + 12) % 12; if (d > 6) d -= 12;
    return letter + (d > 0 ? '♯' : d < 0 ? '♭' : '');
  }
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const light = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  function paint(b, midi) {
    const pc = midi % 12, one = COLORS[NATURAL[pc]];
    const a = one || COLORS[NATURAL[pc - 1]], z = one || COLORS[NATURAL[(pc + 1) % 12]], A = rgb(a), Z = rgb(z);
    b.style.setProperty('--note', one || `linear-gradient(100deg, ${a} 20%, ${z} 80%)`);
    b.style.setProperty('--ink', light(A.map((v, i) => (v + Z[i]) / 2)) > 0.3 ? '#1f2937' : '#fff');
  }
  const named = t => t[1] ? `${t[0]}<i>${t[1]}</i>` : t;

  // ---------- going to another instrument ----------
  // (replace, not a new page in the history: inside a Google Site the Back button should leave the site's page, not walk back through instruments)
  const go = (id, key) => location.replace((P ? P.here : '') + id + '.html' + (key != null ? '?key=' + inAddress(key) : ''));

  // ---------- the panel: which key, which instrument ----------
  function panel({ asking, info, key, onKey, note }) {
    const root = el('div', 'pk-panel' + (asking ? ' asking' : ''));
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', asking ? 'Choose an instrument' : 'Key and instrument');
    const head = el('div', 'pk-head', `<h1>Pocket Orchestra</h1>`);
    root.append(head);
    const close = button('pk-close', '×');
    close.setAttribute('aria-label', 'Close');
    if (!asking) head.append(close);
    const body = el('div', 'pk-body');
    root.append(body);
    if (onKey) {
      const sec = el('section', 'pk-keys');
      sec.append(el('h2', '', 'Key'));
      const grid = el('div', 'pk-keygrid'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'Key');
      [...KEYS.keys(), 'chromatic'].forEach(k => {
        const b = button('pk-key' + (k === 'chromatic' ? ' wide' : ''), k === 'chromatic' ? 'Chromatic' : named(KEYS[k]));
        if (k !== 'chromatic') b.setAttribute('aria-label', KEYS[k].replace('♭', ' flat') + ' major');
        b.dataset.key = k;
        b.addEventListener('click', () => onKey(k));
        grid.append(b);
      });
      sec.append(grid);
      if (note) sec.append(note);
      body.append(sec);
      root.markKey = k => grid.querySelectorAll('.pk-key').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === String(k))));
      root.markKey(key);
    }
    const sec = el('section', 'pk-choose');
    sec.append(el('h2', '', asking ? 'Which instrument?' : 'Instrument'));
    const families = [...new Set(LIST.map(i => i.family))];
    families.forEach(f => {
      sec.append(el('h3', '', f));
      const grid = el('div', 'pk-grid');
      LIST.filter(i => i.family === f).forEach(i => {
        const b = button('pk-inst', `<img src="${P ? P.here : ''}thumbs/${i.id}.webp" alt="" width="120" height="120" loading="lazy"><span>${i.name}</span>`);
        if (info && info.id === i.id) b.setAttribute('aria-current', 'true');
        b.addEventListener('click', () => { if (info && info.id === i.id) return root.shut(); b.classList.add('going'); go(i.id, root.carry ? root.carry() : null); });
        grid.append(b);
      });
      sec.append(grid);
    });
    body.append(sec);
    root.shut = () => {};
    close.addEventListener('click', () => root.shut());
    return root;
  }

  if (!P) {            // index.html: only the question
    const asked = fromAddress(new URLSearchParams(location.search).get('key'));
    const ask = panel({ asking: true });
    ask.carry = () => asked;
    document.body.append(ask);
    return;
  }

  // ==================== an instrument's page ====================
  const info = LIST.find(i => i.id === P.id), pitched = info.kind !== 'strokes';
  const wanted = fromAddress(new URLSearchParams(location.search).get('key'));
  let key = pitched ? (wanted != null ? wanted : info.key) : null, chosen = wanted;       // chosen: a key someone picked goes along to the next instrument
  document.title = info.name + ' · Pocket Orchestra';

  const shell = el('main', 'pk'), stage = el('div', 'pk-stage'), bar = el('div', 'pk-bar');
  const wait = el('div', 'pk-wait', `<img src="${P.here}thumbs/${info.id}.webp" alt=""><p>${info.name}</p>`);
  if (info.under) stage.classList.add('under');
  shell.append(stage, bar, wait);
  document.body.append(shell);
  // (its own page puts the instrument back to rest at a press anywhere but on its own buttons: these presses are not for it)
  shell.addEventListener('pointerdown', e => e.stopPropagation());

  // ---------- how each kind of instrument is played ----------
  const app = () => window.OrchestraPercussion && window.OrchestraPercussion.app;
  const model = () => {
    const v = info.box === 'instrument3d' ? app() && app().view3d : window[info.view];
    return v && typeof v.setView === 'function' ? v : v && v.isPocketModel ? v : null;
  };
  const midiOf = pitch => { const m = /^([A-G])(#?)(-?\d)$/.exec(pitch); return (Number(m[3]) + 1) * 12 + PC[m[1]] + (m[2] ? 1 : 0); };
  const PLAY = {
    // the winds, the brass and the strings: their pages' own press(note) and release(note)
    notes() {
      const all = () => (0, eval)('notes');                        // (the page's own list: a `let` in its script, so not on window)
      const find = midi => all().find(n => midiOf(n.pitch) === midi);
      const press = window.press, release = window.release;
      const lit = (n, on) => light1(midiOf(n.pitch), on);
      window.press = (n, ...more) => { press(n, ...more); lit(n, true); };
      window.release = n => { release(n); lit(n, false); };
      return {
        has: midi => !!find(midi),
        down: midi => { const n = find(midi); if (n) window.press(n); },
        up: midi => { const n = find(midi); if (n) window.release(n); },
        key: k => { const s = document.querySelector('.ok-key'); if (s && k !== 'chromatic') { s.value = String(k); s.dispatchEvent(new Event('change')); } },
        says: () => { const c = document.querySelector('.ok-concert'); return key !== 'chromatic' && c && !c.hidden ? c.textContent.replace(' Major', ' major') : ''; },
      };
    },
    // the harp has seven strings an octave: a key is a setting of its pedals, and in Chromatic each note moves its own pedal first
    harp() {
      const V = window.VirtualHarp, H = window.HarpShape, S = H.STRINGS;
      const SHARP = { 0: ['C', 1], 1: ['C', 2], 2: ['D', 1], 3: ['E', 0], 4: ['E', 1], 5: ['F', 1], 6: ['F', 2], 7: ['G', 1], 8: ['A', 0], 9: ['A', 1], 10: ['B', 0], 11: ['B', 1] };
      const string = midi => {
        if (key !== 'chromatic') return S.findIndex(s => H.pitch(s, V.pedals) === midi);
        const [letter, pos] = SHARP[midi % 12];
        return S.findIndex(s => s.letter === letter && s.natural + (s.fixed ? 0 : pos - 1) === midi && (!s.fixed || pos === 1));
      };
      return {
        has: midi => string(midi) >= 0,
        down: midi => { const i = string(midi); if (i < 0) return; if (key === 'chromatic') V.movePedal(...SHARP[midi % 12]); V.pluck(i, 0.82); },
        up() {},
        key: k => {
          const set = {}; H.PEDALS.forEach(l => { set[l] = 1; });
          if (k !== 'chromatic') for (let i = 0; i < 7; i++) { const n = spell(k, i); set[n[0]] = n[1] === '♯' ? 2 : n[1] === '♭' ? 0 : 1; }
          V.setPedals(set);
        },
      };
    },
    piano() {
      const inst = app().inst, was = inst.part3d, LOW = 21;
      const num = id => /^key/.test(id) ? Number(String(id).slice(3)) + LOW : null;
      inst.part3d = (id, slide) => { was(id, slide); if (num(id) != null) light1(num(id), true); };
      onModel(v => { const end = v.onPartEnd; v.onPartEnd = id => { if (end) end(id); if (num(id) != null) light1(num(id), false); }; });
      return {
        has: midi => midi >= LOW && midi < LOW + 88,
        down: midi => inst.part3d('key' + (midi - LOW)),
        up: midi => { const v = model(); if (v && v.onPartEnd) v.onPartEnd('key' + (midi - LOW)); },
        key() {},
      };
    },
    bars() {
      const inst = app().inst, was = inst.part3d, LOW = 65;
      inst.part3d = (id, slide) => { was(id, slide); if (/^bar/.test(id)) blink(Number(String(id).slice(3)) + LOW); };
      return { has: midi => midi >= LOW && midi < LOW + 44, down: midi => inst.part3d('bar' + (midi - LOW)), up() {}, key() {} };
    },
    // four drums, each tuned by its pedal: a key tunes the set (key note, fifth, fourth), and a note no drum has is tuned first
    timpani() {
      const D = { d32: [38, 46, 38, 45], d29: [41, 50, 41, 48], d26: [45, 53, 46, 53], d23: [48, 57, 50, 57] }, ids = Object.keys(D), inst = app().inst;
      const now = () => { let t = null; try { t = JSON.parse(localStorage.getItem('virtual-timpani-tuning')); } catch (e) { /* as it opens */ } return t || { d32: 43, d29: 48, d26: 53, d23: 55 }; };
      const tune = (d, midi) => { for (let n = 0; n < 24; n++) { const at = now()[d]; if (at === midi) return; inst.part3d((midi > at ? 'toe:' : 'heel:') + d); } };
      const drumFor = midi => {
        const t = now(), able = ids.filter(d => midi >= D[d][0] && midi <= D[d][1]);
        const cost = d => t[d] === midi ? -1 : Math.abs(t[d] - midi) + (midi < D[d][2] || midi > D[d][3] ? 6 : 0);
        return able.sort((a, b) => cost(a) - cost(b))[0];
      };
      return {
        has: midi => midi >= 38 && midi <= 57,
        down: midi => { const d = drumFor(midi); if (!d) return; tune(d, midi); app().strike(inst.pads.find(p => p.id === d)); },
        up() {},
        key: k => {
          if (k === 'chromatic') return;
          const good = m => [0, 5, 7].includes(((m - k) % 12 + 12) % 12);
          let best = null;
          (function pick(i, set) {
            if (i === ids.length) {
              const has = s => set.some(m => ((m - k) % 12 + 12) % 12 === s);
              if (!has(0) || !has(7)) return;
              const cost = set.reduce((c, m, j) => c + Math.abs(m - (D[ids[j]][2] + D[ids[j]][3]) / 2), 0);
              if (!best || cost < best.cost) best = { set, cost };
              return;
            }
            for (let m = D[ids[i]][2]; m <= D[ids[i]][3]; m++) if (good(m) && (!i || m > set[i - 1])) pick(i + 1, [...set, m]);
          })(0, []);
          if (best) best.set.forEach((m, i) => tune(ids[i], m));
        },
      };
    },
    strokes() { return null; },
  };

  // ---------- the row of notes ----------
  let play = null, low = 60;            // low: the note the row starts on
  const lit = new Map(), row = el('div', 'pk-notes');
  function light1(midi, on) { on ? lit.set(midi, true) : lit.delete(midi); row.querySelectorAll(`[data-midi="${midi}"]`).forEach(b => b.classList.toggle('on', on)); }
  function blink(midi) { light1(midi, true); setTimeout(() => light1(midi, false), 160); }
  const tonic = () => key === 'chromatic' ? 0 : key;
  const rowAt = start => (key === 'chromatic' ? [...Array(13).keys()] : STEPS).map(s => start + s);
  const count = start => rowAt(start).slice(0, -1).filter(m => play.has(m)).length;
  const lower = button('pk-oct', '<svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2 2 10l8 8"/></svg>'), higher = button('pk-oct', '<svg viewBox="0 0 12 20" aria-hidden="true"><path d="m2 2 8 8-8 8"/></svg>');
  lower.setAttribute('aria-label', 'Lower notes'); higher.setAttribute('aria-label', 'Higher notes'); lower.title = 'Lower (Z)'; higher.title = 'Higher (X)';
  function firstRow() {                  // the key note nearest `home`, among the rows with the most notes to play
    let best = null;
    for (let t = tonic() + 12; t < 120; t += 12) { const c = -20 * Math.min(count(t), key === 'chromatic' ? 11 : 6) + Math.abs(t - info.home); if (count(t) && (!best || c < best.c)) best = { t, c }; }
    low = best.t;
  }
  function drawRow() {
    row.innerHTML = '';
    row.classList.toggle('chromatic', key === 'chromatic');
    let whites = 0;
    rowAt(low).forEach((midi, i) => {
      const pc = midi % 12, black = key === 'chromatic' && BLACK[pc];
      const b = button('pk-note' + (black ? ' black' : ''), black ? `<b>${named(black[0])}</b><b>${named(black[1])}</b>` : `<b>${named(key === 'chromatic' ? NATURAL[pc] : spell(key, i % 7))}</b>`);
      b.dataset.midi = midi; b.dataset.i = i;
      if (black) b.style.setProperty('--at', whites); else b.style.gridColumn = String(++whites);
      paint(b, midi);
      if (!play.has(midi)) { b.disabled = true; b.title = `Out of the ${info.name.toLowerCase()}'s range`; }
      if (lit.has(midi)) b.classList.add('on');
      row.append(b);
    });
    lower.disabled = !count(low - 12); higher.disabled = !rowAt(low + 12).slice(1).some(m => play.has(m));
  }
  const octave = d => { const b = d < 0 ? lower : higher; if (b.disabled) return; letAllGo(); low += 12 * d; drawRow(); };
  lower.addEventListener('click', () => octave(-1)); higher.addEventListener('click', () => octave(1));

  // fingers on the row: each holds a note down, and a finger that slides plays its way along
  const fingers = new Map();
  const noteAt = e => { const x = document.elementFromPoint(e.clientX, e.clientY), b = x && x.closest && x.closest('.pk-note'); return b && !b.disabled ? Number(b.dataset.midi) : null; };
  const start = midi => { play.down(midi); if (info.kind === 'harp' || info.kind === 'timpani') blink(midi); };
  const stop = midi => play.up(midi);
  row.addEventListener('pointerdown', e => {
    if (e.button) return;
    const midi = noteAt(e); if (midi == null) return;
    e.preventDefault();
    try { row.setPointerCapture(e.pointerId); } catch (err) { /* a made-up pointer */ }
    fingers.set(e.pointerId, midi); start(midi);
  });
  row.addEventListener('pointermove', e => {
    if (!fingers.has(e.pointerId)) return;
    const was = fingers.get(e.pointerId), midi = noteAt(e);
    if (midi == null || midi === was) return;
    fingers.set(e.pointerId, midi); start(midi); if (was != null) stop(was);          // (the new note first: a wind slurs into it)
  });
  const lift = e => { if (!fingers.has(e.pointerId)) return; const m = fingers.get(e.pointerId); fingers.delete(e.pointerId); stop(m); };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => row.addEventListener(t, lift));
  row.addEventListener('contextmenu', e => e.preventDefault());
  row.addEventListener('click', e => { const b = e.target.closest('.pk-note'); if (e.detail || !b || b.disabled) return; const m = Number(b.dataset.midi); start(m); setTimeout(() => stop(m), 400); });   // Enter on a focused note

  // the computer's keys: 1 to 8, or A S D F G H J K (in Chromatic, laid out like a piano: W E T Y U the black keys); Z and X the octave
  const typed = new Map(), WHITE = 'asdfghjk', PIANO = 'awsedftgyhujk';
  const letAllGo = () => { [...fingers.values(), ...typed.values()].forEach(m => stop(m)); fingers.clear(); typed.clear(); };
  P.onKey = (e, isDown) => {
    const k = e.key.toLowerCase();
    if (k === 'escape' && isDown) return open && shut();
    if (e.target.closest && e.target.closest('.pk-panel')) return;
    if (!isDown) { if (typed.has(e.code)) { stop(typed.get(e.code)); typed.delete(e.code); } if (pads) pads.up(e); return; }
    if (e.repeat || open) return;
    if (!play) { if (pads) pads.down(e); return; }
    if (k === 'z') return octave(-1);
    if (k === 'x') return octave(1);
    let i = key === 'chromatic' ? PIANO.indexOf(k) : WHITE.indexOf(k);
    if (i < 0 && /^[1-8]$/.test(k)) i = key === 'chromatic' ? [0, 2, 4, 5, 7, 9, 11, 12][k - 1] : k - 1;
    const midi = i >= 0 ? rowAt(low)[i] : null;
    if (midi == null || !play.has(midi)) return;
    e.preventDefault(); typed.set(e.code, midi); start(midi);
  };
  window.addEventListener('blur', () => letAllGo());

  // ---------- an instrument with no notes: its own buttons for each way to strike it ----------
  let pads = null;
  function strokeRow() {
    const own = document.getElementById('padRow');
    if (info.mode && app().inst.setKind) app().inst.setKind(info.mode);
    own.classList.add('pk-pads');
    bar.append(own);
    const shown = () => [...own.querySelectorAll('.pad-btn')].filter(b => !b.hidden);
    const held = new Map();
    const send = (b, type) => b.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 77 }));
    pads = {
      down: e => { let i = WHITE.indexOf(e.key.toLowerCase()); if (i < 0) i = Number(e.key) - 1; const b = shown()[i]; if (!b) return; e.preventDefault(); held.set(e.code, b); send(b, 'pointerdown'); },
      up: e => { const b = held.get(e.code); if (b) { held.delete(e.code); send(b, 'pointerup'); } },
    };
  }

  // ---------- the 3D model ----------
  const waiting = [];
  let view = null;
  function onModel(f) { view ? f(view) : waiting.push(f); }
  // The picture leans: a long instrument lies along the frame's diagonal and so is drawn bigger. Only the last step from
  // the camera to the screen is turned, so the model, its shadow and its lights stay as their own page has them. (P.turn: a drag
  // is turned back by as much, so the instrument still follows the finger.)
  let angle = 0;
  P.turn = (dx, dy) => { const c = Math.cos(angle), s = Math.sin(angle); return [c * dx - s * dy, s * dx + c * dy]; };
  function leanable(v) {
    const cam = v.camera;
    if (v.controls && v.look && !v.setCamera) {        // the trombone: its page keeps the camera still and puts the instrument where the `eye` would see it
      const own = cam.updateMatrixWorld;
      cam.updateMatrixWorld = function (force) {
        own.call(cam, force);
        const c = Math.cos(angle), s = Math.sin(angle), m = cam.matrixWorldInverse.elements;
        for (let j = 0; j < 4; j++) { const x = m[4 * j], y = m[4 * j + 1]; m[4 * j] = c * x - s * y; m[4 * j + 1] = s * x + c * y; }
      };
    } else {
      const own = cam.updateProjectionMatrix;
      cam.updateProjectionMatrix = function () {
        own.call(cam);
        const c = Math.cos(angle), s = Math.sin(angle), a = cam.aspect, m = cam.projectionMatrix.elements;
        for (let j = 0; j < 4; j++) { const x = m[4 * j], y = m[4 * j + 1]; m[4 * j] = c * x - s * y / a; m[4 * j + 1] = s * a * x + c * y; }
        cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      };
    }
  }
  // how far the model reaches toward the picture's edges (1 = it touches one), from the boxes round its parts
  function reach(v, root) {
    v.camera.updateMatrixWorld(true); root.updateMatrixWorld(true);
    let most = 0;
    root.traverse(o => {
      if (!o.isMesh || !o.visible || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox, p = b.min.clone();
      for (let i = 0; i < 8; i++) { p.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld).project(v.camera); if (isFinite(p.x)) most = Math.max(most, Math.abs(p.x), Math.abs(p.y)); }
    });
    return most;
  }
  function home() {
    const v = view; if (!v) return;
    const a = (stage.clientWidth || 1) / (stage.clientHeight || 1), L = info.look || [0, 0];
    if (info.lean) {
      const most = Math.abs(info.lean) * Math.PI / 180;
      angle = Math.sign(info.lean) * Math.min(most, Math.atan(info.lies ? 1 / a : a) * 0.96);
    }
    if (v.setCamera && (info.lean || info.look)) {
      const root = v[info.model || info.box.replace('3d', '')] || v.root;
      v.camera.clearViewOffset();                  // (its page leaves room under it for a row of buttons: here it stands in the middle)
      v.camera.setViewOffset = () => {};
      v.camera.updateProjectionMatrix();
      let back = 1;
      for (let i = 0; i < 4 && root; i++) { v.setCamera(L[0], L[1], back, 0); const r = reach(v, root); if (!r) break; back *= Math.max(0.3, Math.min(3, r / 0.95)); }
      v.setCamera(L[0], L[1], back, 0);
    } else if (info.lean && v.look) {
      const c = Math.cos(angle), s = Math.abs(Math.sin(angle));
      v.look(L[0], L[1], 0.93 * (info.lies ? Math.min(1 / c, 1 / (a * s || 1e-6)) : Math.min(1 / c, a / (s || 1e-6))));
    }
  }
  function ready(v) {
    view = v;
    // (its page draws it inside a box that is scaled to fit; here it is always its own size)
    if (v.setScale) { try { v.setScale(1); } catch (e) { /* no such thing */ } v.setScale = () => {}; }
    if (info.lean) leanable(v);
    if (v.resize) v.resize();
    home();
    // turned any way by hand, and the button that puts it back (pocket-turn.js)
    const own = info.lean || info.look, first = v.view;
    const turning = window.PocketTurn({ view: v, info, stage, lean: P.turn, onMoved: on => back.classList.toggle('on', on),
      home: () => { if (own) return home(); v.setView(first); v.settle(); } });
    back.addEventListener('click', () => { turning.reset(); back.blur(); });
    P.facing = turning.facing; P.reset = turning.reset;
    waiting.splice(0).forEach(f => f(v));
    let t = 0;
    new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { if (own) turning.reset(0); }, 30); }).observe(stage);
    requestAnimationFrame(() => requestAnimationFrame(() => shell.classList.add('ready')));
    window.POCKET.ready = true;
  }
  function failed() {
    const flat = P.flat;
    if (flat) { stage.innerHTML = ''; flat.classList.add('pk-flat'); stage.append(flat); }
    stage.append(el('p', 'pk-sorry', 'This computer cannot show the 3D picture.'));
    shell.classList.add('ready');
  }

  // ---------- the button that turns the instrument back (it comes once the instrument has been turned, moved or brought closer) ----------
  const back = button('pk-back', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.2A8 8 0 1 1 4 12.6"/><path d="M4.6 3.4v5.2h5.2"/></svg>');
  back.setAttribute('aria-label', 'Turn the instrument back to where it started'); back.title = 'Reset the view';
  if (info.lies && info.lean > 0) back.classList.add('right');        // (the trombone's slide reaches into the left corner)
  shell.append(back);

  // ---------- the one button, and the panel behind it ----------
  let open = false;
  const tag = button('pk-tag', ''), says = el('p', 'pk-says');
  tag.setAttribute('aria-haspopup', 'dialog');
  const keyWord = () => key === 'chromatic' ? 'Chromatic' : `${named(KEYS[key])} major`;
  function drawTag() {
    tag.innerHTML = `<span>${info.name}</span>${pitched ? `<em>${keyWord()}</em>` : ''}<svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1.5 1.5 4.5 5 4.5-5"/></svg>`;
    tag.setAttribute('aria-label', `${info.name}${pitched ? ', ' + (key === 'chromatic' ? 'chromatic' : KEYS[key].replace('♭', ' flat') + ' major') : ''}. Change the ${pitched ? 'key or the ' : ''}instrument`);
    tag.setAttribute('aria-expanded', String(open));
  }
  const sheet = panel({ info, key, note: says, onKey: pitched ? k => { setKey(k); chosen = k; shut(); } : null });
  sheet.carry = () => chosen;
  sheet.shut = () => shut();
  sheet.hidden = true;
  shell.append(tag, sheet);
  function shut() { open = false; sheet.hidden = true; drawTag(); tag.focus({ preventScroll: true }); }
  tag.addEventListener('click', () => { letAllGo(); open = true; sheet.hidden = false; drawTag(); sheet.querySelector('.pk-close').focus({ preventScroll: true }); });

  function setKey(k) {
    letAllGo();
    key = k;
    play.key(k);
    firstRow(); drawRow(); drawTag();
    sheet.markKey(k);
    says.textContent = play.says ? play.says() : '';
  }

  // ---------- begin ----------
  const box = document.getElementById(info.box) || (() => { const d = el('div'); d.id = info.box; return d; })();
  const near = box.parentElement; P.flat = document.getElementById(info.seat === 'clarinet' ? 'clarinet' : info.seat) || document.getElementById('instrument') || (near && near.querySelector('svg'));
  stage.append(box);
  box.hidden = false;
  if (P.begin) P.begin(box);
  if (typeof window.updateScale === 'function') window.updateScale = () => {};
  play = PLAY[info.kind]();
  if (play) { bar.append(lower, row, higher); setKey(key); } else { strokeRow(); drawTag(); }
  // some browsers only let sound begin when a finger is lifted
  ['pointerup', 'touchend'].forEach(t => document.addEventListener(t, () => { let c = null; try { c = (0, eval)('typeof audioCtx !== "undefined" ? audioCtx : null'); } catch (e) { /* none by that name */ } if (c && c.state === 'suspended') c.resume(); }, true));
  const t0 = performance.now();
  (function look() {
    const v = model();
    if (v) return ready(v);
    if (performance.now() - t0 > 25000) return failed();
    setTimeout(look, 40);
  })();
})();
