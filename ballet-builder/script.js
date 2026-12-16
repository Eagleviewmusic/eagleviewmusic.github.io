/* Ballet Builder: the timeline, the song, and the controls.

   A dance is a list of blocks: { id, m: move id, s: first beat, n: times repeated } on the Dance row,
   and { id, m, s, d: beats long, r: 1 } on the small Switch row above it. While a Switch block
   lasts, the dancer does ITS move instead of the Dance row's; the Dance row keeps its own time
   underneath, so the dancer drops back into it mid-move.
   Everything on the timeline is placed by "beats": beat k sounds at offset + k * spb seconds
   (spb = seconds per dance beat, from the song's bpm in songs.js).

   THE CLASSROOM (2026-12-15): window.BalletBuilderWork lets the Classroom's Send to the Teacher pack the
   dance on screen into a #work=~ link (and Clear All empty it). That link opens in WATCH mode (the
   Classroom's Inbox and 📁 My Work open it at ?embed=preview through window.BalletBuilderPreview): the
   same stage and timeline, playable, but nothing can be changed and nothing is saved on that computer.

   TRASH, FULL SCREEN, VOICE (2026-12-15, the user's ask): Trash deletes the highlighted block, and a block
   carried onto it is deleted; Full screen fills the screen with the stage (Play far left, Exit bottom
   right); the voice button beside "Dance moves" makes a tapped move say its name in French.

   ADD + FLIP (2026-12-16, the user's ask): the Add button lives in the timeline's row of buttons (no longer
   with the dance moves). The flip button beside the dance moves puts the timeline at the top of the screen,
   under the title bar, with its row of buttons at its BOTTOM; the stage and the moves sit below it
   (on a narrow screen: timeline, stage, moves). Saved as `flip`; never in watch mode. */

import { Stage, MOVES, MOVE, movePose, idlePose, blendInto } from './dancer.js?v=2026-12-15e';
import { SONGS } from './songs.js?v=2026-12-15';

const $ = id => document.getElementById(id);
const STORE = 'ballet_builder_v1';
const EMBED = new URLSearchParams(location.search).get('embed') || '';
const WATCH = EMBED === 'preview' || /(^#|&)work=/.test(location.hash);   // watching a dance someone sent
document.body.classList.toggle('watching', WATCH);
document.body.classList.toggle('embed-preview', EMBED === 'preview');
const ZOOMS = [10, 14, 20, 28, 36, 48, 64, 84];   // pixels per beat
const BLEND = 0.3;                                  // beats used to glide from one move into the next
const PEAK_RATE = 200;                              // waveform points per second

const el = {
  song: $('song'), girl: $('dGirl'), boy: $('dBoy'), moves: $('moves'), addMove: $('addMove'), addName: $('addName'), caption: $('caption'),
  play: $('play'), playIcon: $('playIcon'), playLabel: $('playLabel'), toStart: $('toStart'), pos: $('pos'),
  undo: $('undo'), trash: $('trash'), clear: $('clear'), zoomIn: $('zoomIn'), zoomOut: $('zoomOut'),
  transport: document.querySelector('.transport'), full: $('full'), fullTxt: $('fullTxt'), fsPlay: $('fsPlay'), fsPlayIcon: $('fsPlayIcon'), voice: $('voice'), flip: $('flip'),
  scroll: $('scroll'), inner: $('inner'), ruler: $('ruler'), wave: $('wave'), row: $('row'), top: $('rowTop'), ph: $('ph'), toast: $('toast')
};

/* ------------------------------------------------------------------ state */
let saved = {};
if (!WATCH) try { saved = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) {}
const state = {
  songId: SONGS.some(s => s.id === saved.song) ? saved.song : SONGS[0].id,
  dancer: saved.dancer === 'boy' ? 'boy' : 'girl',
  dances: saved.dances || {},
  ppb: ZOOMS.includes(saved.ppb) ? saved.ppb : 48,
  voice: saved.voice === true,           // a tapped move says its name
  flip: !WATCH && saved.flip === true    // the timeline at the top of the screen
};
let song = null, blocks = [], sel = null, nextId = 1;
let buffer = null, peaks = null, peakMax = 1, duration = 0;
let spb = 0.5, total = 0;                 // seconds per beat, beats in the song
let pos = 0;                              // where the pointer line is, seconds (when not playing)
let playing = false, source = null, startCtx = 0, startPos = 0;
let demo = null;                          // { move, t0, n, from } while a tapped move takes over the dancer
let lastPose = null;                      // the pose drawn last: a tapped move glides in from it
let picked = null;                        // the move last tapped in the list: the Add button adds it
let undoStack = [];
let thumbs = {};
let blockEls = new Map(), nowKey = '', lastCaption = '', lastPosText = '';
let waveDirty = true, lastWaveKey = '';

const stage = new Stage($('gl'));
let ctx = null;
function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  return ctx;
}

function save() {
  if (WATCH) return;                        // someone's sent dance: never kept on this computer
  state.dances[state.songId] = blocks.map(pack);
  try { localStorage.setItem(STORE, JSON.stringify({ song: state.songId, dancer: state.dancer, dances: state.dances, ppb: state.ppb, voice: state.voice, flip: state.flip })); } catch (e) {}
}
let toastTimer = 0;
function toast(text) {
  el.toast.textContent = text; el.toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2400);
}

/* ------------------------------------------------------------ time <-> px */
const pps = () => state.ppb / spb;                              // pixels per second
const xOfBeat = k => (song.offset + k * spb) * pps();
const beatOfTime = t => (t - song.offset) / spb;
const timeOfBeat = k => song.offset + k * spb;
const blen = b => (b.r ? b.d : MOVE[b.m].len * b.n);           // beats a block lasts
const rowOf = b => (b.r ? 1 : 0);                               // 0 Dance row, 1 Switch row
const pack = b => (b.r ? { m: b.m, s: b.s, d: Math.max(1, Math.round(b.d) || 1), r: 1 } : { m: b.m, s: b.s, n: Math.max(1, Math.round(b.n) || 1) });
function beatAtClientX(cx) {
  const r = el.scroll.getBoundingClientRect();
  return ((cx - r.left + el.scroll.scrollLeft) / pps() - song.offset) / spb;
}
function now() {
  if (!playing) return pos;
  const t = startPos + (ctx.currentTime - startCtx) - (ctx.outputLatency || 0);
  return Math.min(duration, Math.max(startPos, t));
}

/* ------------------------------------------------------------------- song */
let loading = 0;                          // only the last song asked for is kept
async function loadSong(id) {
  const ticket = ++loading;
  stop();
  song = SONGS.find(s => s.id === id) || SONGS[0];
  song = { offset: 0, beatsPerBar: 4, countEvery: 1, ...song };
  state.songId = song.id;
  spb = 60 / song.bpm * song.countEvery;
  buffer = null; peaks = null; duration = 0; total = 0; pos = 0; undoStack = []; sel = null;
  blocks = (state.dances[song.id] || []).filter(b => MOVE[b.m]).map(b => ({ id: nextId++, ...pack(b) }));
  el.wave.dataset.msg = 'Loading the song…';
  layout(); renderBlocks(); syncButtons();
  try {
    const data = await (await fetch(song.file)).arrayBuffer();
    const buf = await audio().decodeAudioData(data);
    if (ticket !== loading) return;
    buffer = buf; duration = buf.duration;
    total = Math.max(1, Math.floor((duration - song.offset) / spb + 1e-6));
    makePeaks();
    blocks = blocks.filter(b => b.s >= 0 && b.s + blen(b) <= total);
    el.wave.dataset.msg = '';
  } catch (e) {
    if (ticket !== loading) return;
    el.wave.dataset.msg = 'This song could not be loaded.';
  }
  layout(); renderBlocks();
}
function makePeaks() {
  const n = Math.ceil(duration * PEAK_RATE), step = buffer.sampleRate / PEAK_RATE;
  peaks = new Float32Array(n);
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const d = buffer.getChannelData(c);
    for (let i = 0; i < n; i++) {
      let m = 0;
      const a = Math.floor(i * step), b = Math.min(d.length, Math.floor((i + 1) * step));
      for (let j = a; j < b; j += 2) { const v = d[j] < 0 ? -d[j] : d[j]; if (v > m) m = v; }
      if (m > peaks[i]) peaks[i] = m;
    }
  }
  peakMax = 0.001;
  for (let i = 0; i < n; i++) if (peaks[i] > peakMax) peakMax = peaks[i];
}

/* ----------------------------------------------------------------- layout */
function layout() {
  const w = Math.max(el.scroll.clientWidth, Math.ceil((duration || 60) * pps()) + 60);
  el.inner.style.width = w + 'px';
  el.inner.style.setProperty('--beat-px', state.ppb + 'px');
  el.inner.style.setProperty('--bar-px', state.ppb * song.beatsPerBar + 'px');
  el.inner.style.setProperty('--grid-x', song.offset * pps() + 'px');
  waveDirty = true;
}
function sizeCanvas(c, cssW, dpr) {
  const cssH = c.clientHeight, w = Math.round(cssW * dpr), h = Math.round(cssH * dpr);
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; c.style.width = cssW + 'px'; }
  const g = c.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return [g, cssH];
}
/* The ruler (top) and the sound wave (bottom): only the part in view is drawn. */
function drawWave() {
  const cssW = el.scroll.clientWidth, dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (!cssW || !el.wave.clientHeight) return;
  const left = el.scroll.scrollLeft, tNow = now(), P = pps();
  const key = [cssW, el.wave.clientHeight, left, state.ppb, song.id, !!peaks, Math.round(tNow * P), el.wave.dataset.msg].join('|');
  if (key === lastWaveKey && !waveDirty) return;
  lastWaveKey = key; waveDirty = false;
  const [r, RH] = sizeCanvas(el.ruler, cssW, dpr), [g, H] = sizeCanvas(el.wave, cssW, dpr);
  r.fillStyle = '#f8ecd6'; r.fillRect(0, 0, cssW, RH);
  g.fillStyle = '#fffaf0'; g.fillRect(0, 0, cssW, H);

  /* beat and bar lines, bar numbers */
  const bpb = song.beatsPerBar, barPx = state.ppb * bpb;
  const every = barPx >= 34 ? 1 : barPx >= 17 ? 2 : barPx >= 8.5 ? 4 : 8;
  const k0 = Math.max(0, Math.floor(beatOfTime(left / P)) - 1), k1 = Math.ceil(beatOfTime((left + cssW) / P)) + 1;
  r.font = '700 11px ui-rounded, system-ui, sans-serif'; r.textBaseline = 'middle';
  for (let k = k0; k <= k1; k++) {
    const x = Math.round(xOfBeat(k) - left) + 0.5, bar = k % bpb === 0;
    if (!bar && state.ppb < 14) continue;
    r.strokeStyle = g.strokeStyle = bar ? 'rgba(60,30,80,.32)' : 'rgba(60,30,80,.11)';
    r.beginPath(); r.moveTo(x, bar ? 0 : RH - 6); r.lineTo(x, RH); r.stroke();
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke();
    if (bar && k < total && (k / bpb) % every === 0) { r.fillStyle = '#7b6a86'; r.fillText(String(k / bpb + 1), x + 4, RH / 2); }
  }
  g.fillStyle = '#e3d5c0'; g.fillRect(0, 0, cssW, 1);

  /* the sound wave: what has been played is gold */
  const mid = H / 2 + 0.5, half = H / 2 - 3;
  if (peaks) {
    const xNow = tNow * P - left;
    for (let x = 0; x < cssW; x++) {
      const i0 = Math.floor((left + x) / P * PEAK_RATE), i1 = Math.max(i0 + 1, Math.ceil((left + x + 1) / P * PEAK_RATE));
      if (i0 >= peaks.length) break;
      let m = 0;
      for (let i = i0; i < i1 && i < peaks.length; i++) if (peaks[i] > m) m = peaks[i];
      const hgt = Math.max(0.7, Math.pow(m / peakMax, 0.8) * half);
      g.fillStyle = x < xNow ? '#d99a1e' : '#6d3f8e';
      g.fillRect(x, mid - hgt, 1, hgt * 2);
    }
    const xEnd = duration * P - left;
    if (xEnd < cssW) { g.fillStyle = 'rgba(43,26,54,.07)'; g.fillRect(Math.max(0, xEnd), 0, cssW, H); }
  }
  if (el.wave.dataset.msg) {
    g.fillStyle = '#7b6a86'; g.font = '700 13px ui-rounded, system-ui, sans-serif'; g.textBaseline = 'middle'; g.fillText(el.wave.dataset.msg, 18, mid);
  }
}

/* ----------------------------------------------------------------- blocks */
function renderBlocks() {
  el.row.textContent = ''; el.top.textContent = ''; blockEls = new Map(); nowKey = '';
  const count = [0, 0];
  for (const b of blocks) {
    count[rowOf(b)]++;
    (b.r ? el.top : el.row).appendChild(blockEl(b));
    if (b.r) {                      // the part of the Dance row a Switch block takes over is hatched
      const c = document.createElement('div');
      c.className = 'cover'; c.style.cssText = `left:${xOfBeat(b.s)}px;width:${b.d * state.ppb}px`;
      el.row.appendChild(c);
    }
  }
  const hint = (row, text) => { const h = document.createElement('span'); h.className = 'hint'; h.textContent = text; row.appendChild(h); };
  if (WATCH) { if (!count[0]) hint(el.row, 'No dance moves here'); }
  else {
    if (!count[0]) hint(el.row, 'Drag a dance move here, or tap a move and press Add');
    if (!count[1]) hint(el.top, 'Drag a move up here to switch to it for a moment');
  }
  syncButtons();
}
function blockEl(b, ghost) {
  const m = MOVE[b.m], d = document.createElement('div'), w = blen(b) * state.ppb;
  d.className = 'block' + (b.id === sel ? ' sel' : '') + (ghost ? ' ghost' : '');
  d.style.cssText = `left:${xOfBeat(b.s)}px;width:${w}px;--c:${m.color}`;
  const nm = document.createElement('div');
  nm.className = 'name'; nm.textContent = m.name;
  if (b.r) {
    d.className += ' top' + (w < 70 ? ' tiny' : '');
    d.style.backgroundImage = `url(${thumbs[m.id] || ''})`;
  } else {
    for (let i = 0; i < b.n; i++) {
      const c = document.createElement('div');
      c.className = 'cell'; c.style.width = m.len * state.ppb + 'px';
      const flip = m.alt && i % 2;
      c.style.backgroundImage = `url(${thumbs[m.id + (flip ? '~' : '')] || ''})`;
      d.appendChild(c);
    }
    if (b.n > 1) { const x = document.createElement('b'); x.textContent = '×' + b.n; nm.appendChild(x); }
  }
  d.appendChild(nm);
  if (!ghost) {
    const grip = document.createElement('div'); grip.className = 'grip'; grip.title = b.r ? 'Drag to make it longer or shorter' : 'Drag to repeat';
    d.appendChild(grip);
    d.dataset.id = b.id;
    d.title = `${m.name} (${m.hint})` + (b.r ? `: ${b.d} beat${b.d > 1 ? 's' : ''}` : b.n > 1 ? ` × ${b.n}` : '');
    blockEls.set(b.id, d);
  }
  return d;
}
function syncButtons() {
  el.trash.classList.toggle('idle', sel === null);     /* nothing highlighted: a press only says how it works */
  el.undo.disabled = undoStack.length === 0;
  el.clear.disabled = blocks.length === 0;
  el.zoomOut.disabled = state.ppb === ZOOMS[0];
  el.zoomIn.disabled = state.ppb === ZOOMS[ZOOMS.length - 1];
}
const snapshot = () => JSON.stringify(blocks.map(pack));
function pushUndo(snap = snapshot()) { undoStack.push(snap); if (undoStack.length > 60) undoStack.shift(); }
function changed() { blocks.sort((a, b) => a.s - b.s); save(); renderBlocks(); }
function undo() {
  if (!undoStack.length) return;
  blocks = JSON.parse(undoStack.pop()).map(b => ({ id: nextId++, ...b }));
  sel = null; changed();
}

/* Nearest free place on row `r` for a block `len` beats long that wants to start on beat `want`. */
function fit(want, len, skipId, r = 0) {
  let best = null, a = 0;
  const gap = (g0, g1) => {
    if (g1 - g0 < len) return;
    const c = Math.min(Math.max(want, g0), g1 - len);
    if (best === null || Math.abs(c - want) < Math.abs(best - want)) best = c;
  };
  for (const o of blocks) { if (o.id === skipId || rowOf(o) !== r) continue; gap(a, o.s); a = o.s + blen(o); }
  gap(a, total);
  return best;
}
/* First free place on the Dance row at or after beat `want`. */
function fitAfter(want, len) {
  let a = 0;
  for (const o of blocks) {
    if (o.r) continue;
    const s = Math.max(a, want);
    if (s + len <= o.s) return s;
    a = o.s + blen(o);
  }
  const s = Math.max(a, want);
  return s + len <= total ? s : null;
}
/* Where a new block of move `m` goes when it is dropped on row `r` at `beat`.
   On the Switch row it shrinks (down to one beat) to fit the room under the finger. */
function place(m, beat, r) {
  if (!r) { const s = fit(Math.round(beat - m.len / 2), m.len, null, 0); return s === null ? null : { s, n: 1 }; }
  for (let d = m.len; d >= 1; d--) {
    const s = fit(Math.round(beat - d / 2), d, null, 1);
    if (s !== null && s <= beat + 0.5 && s + d >= beat - 0.5) return { s, d, r: 1 };
  }
  for (let d = m.len; d >= 1; d--) {                       // nothing free under the finger: the nearest free place
    const s = fit(Math.round(beat - d / 2), d, null, 1);
    if (s !== null) return { s, d, r: 1 };
  }
  return null;
}
function addBlock(moveId, spec) {
  pushUndo();
  const b = { id: nextId++, m: moveId, ...spec };
  blocks.push(b); sel = b.id; changed();
  reveal(xOfBeat(b.s), xOfBeat(b.s + blen(b)));
}
function reveal(x0, x1) {
  const L = el.scroll.scrollLeft, W = el.scroll.clientWidth;
  if (x0 < L + 20) el.scroll.scrollLeft = Math.max(0, x0 - 60);
  else if (x1 > L + W - 20) el.scroll.scrollLeft = x1 - W + 60;
}
function removeSel() {
  const b = blocks.find(x => x.id === sel);
  if (!b) return;
  pushUndo(); blocks = blocks.filter(x => x !== b); sel = null; changed();
  toast(`${MOVE[b.m].name} went in the Trash. Undo brings it back.`);
}
function trashPress() {
  if (sel === null) return toast('Tap a move on the timeline first, or drag one onto the Trash.');
  removeSel();
}
/* Is the finger over the Trash button (a little room around it, for small hands and smart boards)? */
function overTrash(x, y) {
  const r = el.trash.getBoundingClientRect();
  return r.width > 0 && x > r.left - 10 && x < r.right + 10 && y > r.top - 10 && y < r.bottom + 10;
}
function select(id) {
  if (sel === id) return;
  sel = id;
  for (const [bid, d] of blockEls) d.classList.toggle('sel', bid === sel);
  syncButtons();
}

/* --------------------------------------------------- dragging on the row */
let drag = null;       // { x, update(clientX), end() } while something is being dragged
function startDrag(e, d) {
  drag = d; drag.x = e.clientX; drag.y = e.clientY;
  window.addEventListener('pointermove', onDragMove);
  window.addEventListener('pointerup', onDragEnd);
  window.addEventListener('pointercancel', onDragEnd);
}
function onDragMove(e) { if (!drag) return; drag.x = e.clientX; drag.y = e.clientY; drag.update(); }
function onDragEnd(e) {
  if (!drag) return;
  const d = drag; drag = null;
  window.removeEventListener('pointermove', onDragMove);
  window.removeEventListener('pointerup', onDragEnd);
  window.removeEventListener('pointercancel', onDragEnd);
  d.end(e.type === 'pointercancel');
}
/* While dragging near the timeline's left or right edge, the timeline slides along. */
function edgeScroll() {
  if (!drag || !drag.scrolls || drag.hot) return;
  const r = el.scroll.getBoundingClientRect(), before = el.scroll.scrollLeft;
  if (drag.x > r.right - 36) el.scroll.scrollLeft += 10;
  else if (drag.x < r.left + 36) el.scroll.scrollLeft -= 10;
  if (el.scroll.scrollLeft !== before) drag.update();
}

/* Which row the finger is over: a block changes row only once it is clearly inside the other one. */
function rowAtY(y, r) {
  const edge = el.row.getBoundingClientRect().top;
  return r ? (y > edge + 8 ? 0 : 1) : (y < edge - 4 ? 1 : 0);
}
function onRowDown(e) {
  const d = e.target.closest('.block');
  if (!d || e.button > 0) return;
  const b = blocks.find(x => x.id === +d.dataset.id);
  if (!b) return;
  e.preventDefault();
  if (WATCH) { seek(timeOfBeat(b.s)); return; }       // watching: a block takes the pointer line to its start
  select(b.id);
  const before = snapshot(), m = MOVE[b.m];
  let moved = false;
  if (e.target.classList.contains('grip')) {
    startDrag(e, {
      scrolls: true,
      update() {
        const next = blocks.filter(o => rowOf(o) === rowOf(b) && o.s > b.s).reduce((v, o) => Math.min(v, o.s), total);
        const to = beatAtClientX(this.x) - b.s;
        if (b.r) {                                  // Switch row: any whole number of beats
          const dd = Math.min(next - b.s, Math.max(1, Math.round(to)));
          if (dd !== b.d) { b.d = dd; moved = true; renderBlocks(); }
        } else {                                    // Dance row: whole goes of the move
          const n = Math.min(Math.max(1, Math.floor((next - b.s) / m.len)), Math.max(1, Math.round(to / m.len)));
          if (n !== b.n) { b.n = n; moved = true; renderBlocks(); }
        }
      },
      end() { if (moved) { pushUndo(before); changed(); } }
    });
  } else {
    const grab = beatAtClientX(e.clientX) - b.s, x0 = e.clientX, y0 = e.clientY, home = JSON.stringify(pack(b));
    startDrag(e, {
      scrolls: true, hot: false,        // hot: over the Trash, so letting go deletes it
      update() {
        if (!moved && Math.hypot(this.x - x0, this.y - y0) < 5) return;
        document.body.classList.add('carrying');
        const hot = overTrash(this.x, this.y);
        if (hot !== this.hot) { this.hot = hot; el.trash.classList.toggle('hot', hot); }
        /* Carried off the rows (on the way to the Trash, which is above them, or below them when the
           screen is flipped): the block waits in its own place, and fades while it is over the Trash.
           Let go anywhere else off the rows and nothing has changed. */
        const rows = el.scroll.getBoundingClientRect();
        if (hot || this.y < rows.top - 4 || this.y > rows.bottom + 4) {
          if (JSON.stringify(pack(b)) !== home) {
            delete b.r; delete b.d; delete b.n; Object.assign(b, JSON.parse(home)); renderBlocks();
          }
          moved = true;
          const d2 = blockEls.get(b.id); if (d2) { d2.classList.add('drag'); d2.classList.toggle('doomed', hot); }
          return;
        }
        const want = Math.round(beatAtClientX(this.x) - grab), r = rowAtY(this.y, rowOf(b));
        if (r !== rowOf(b)) {                       // carried up to the Switch row, or down to the Dance row
          const beats = blen(b), n = Math.max(1, Math.round(beats / m.len));
          const s = fit(want, r ? beats : n * m.len, b.id, r);
          if (s !== null) {
            if (r) { b.r = 1; b.d = beats; delete b.n; } else { delete b.r; delete b.d; b.n = n; }
            b.s = s; renderBlocks();
          }
        } else {
          const s = fit(want, blen(b), b.id, r);
          if (s !== null && s !== b.s) { b.s = s; renderBlocks(); }
        }
        moved = true;
        const d2 = blockEls.get(b.id); if (d2) { d2.classList.add('drag'); d2.classList.remove('doomed'); }
      },
      end(cancelled) {
        document.body.classList.remove('carrying'); el.trash.classList.remove('hot');
        if (this.hot && !cancelled) {               // dropped on the Trash
          pushUndo(before); blocks = blocks.filter(o => o !== b); sel = null; changed();
          return toast(`${m.name} went in the Trash. Undo brings it back.`);
        }
        if (snapshot() !== before) pushUndo(before);
        changed();
      }
    });
  }
}
/* A tap on an empty part of a row puts the pointer line there. */
function onRowClick(e) {
  if (e.target !== e.currentTarget) return;
  select(null);
  seek(timeOfBeat(Math.max(0, Math.min(total, Math.round(beatAtClientX(e.clientX))))));
}
for (const row of [el.row, el.top]) { row.addEventListener('pointerdown', onRowDown); row.addEventListener('click', onRowClick); }

/* Ruler and sound wave: press or drag to move the pointer line. */
for (const c of [el.ruler, el.wave]) c.addEventListener('pointerdown', e => {
  if (e.button > 0 || !duration) return;
  e.preventDefault();
  const go = x => seek(Math.max(0, Math.min(duration, timeOfBeat(beatAtClientX(x)))));
  go(e.clientX);
  startDrag(e, { scrolls: true, update() { go(this.x); }, end() {} });
});

/* ---------------------------------------------------------- the move list */
function buildMoves() {
  el.moves.textContent = '';
  for (const m of MOVES) {
    const d = document.createElement('div');
    d.className = 'move'; d.dataset.id = m.id; d.style.setProperty('--c', m.color);
    d.innerHTML = `<img alt="" draggable="false"><div class="txt"><div class="nm"></div><div class="sub"></div></div>`;
    d.tabIndex = 0; d.setAttribute('role', 'button');
    d.querySelector('.nm').textContent = m.name;
    d.querySelector('.sub').textContent = `${m.hint} · ${m.len} beat${m.len > 1 ? 's' : ''}`;
    d.title = `${m.name}: ${m.hint}`;
    el.moves.appendChild(d);
  }
}
function makeThumbs() {
  const girl = state.dancer === 'girl';
  thumbs = {};
  for (const m of MOVES) {
    thumbs[m.id] = stage.thumb(movePose(m, m.show, girl));
    if (m.alt) thumbs[m.id + '~'] = stage.thumb(movePose(m, m.len + m.show, girl));
  }
  for (const d of el.moves.children) d.querySelector('img').src = thumbs[d.dataset.id];
}
/* Pressing a move card. With a mouse: a click watches the move, a drag carries it to the timeline
   (the wheel scrolls the list). With a finger the list must also scroll, so the first movement decides:
   up or down scrolls the list, sideways carries the card, and so does holding still for a moment. */
el.moves.addEventListener('pointerdown', e => {
  const card = e.target.closest('.move');
  if (!card || e.button > 0) return;
  e.preventDefault();
  const m = MOVE[card.dataset.id], x0 = e.clientX, y0 = e.clientY;
  let ghost = null, shadow = null, at = null, far = false, lastY = y0;
  let mode = e.pointerType === 'mouse' ? 'drag' : 'wait';          // wait -> scroll | drag
  const d = {
    scrolls: false,
    update() {
      const dx = Math.abs(this.x - x0), dy = Math.abs(this.y - y0);
      if (Math.max(dx, dy) >= 7) far = true;
      if (mode === 'wait') { if (!far) return; mode = dy > dx ? 'scroll' : 'drag'; }
      if (mode === 'scroll') { el.moves.scrollTop -= this.y - lastY; lastY = this.y; return; }
      if (!ghost) {
        if (!far && mode !== 'held') return;
        ghost = document.createElement('div');
        ghost.className = 'drag-ghost'; ghost.textContent = m.name; ghost.style.setProperty('--c', m.color);
        document.body.appendChild(ghost);
      }
      ghost.style.left = this.x + 'px'; ghost.style.top = this.y + 'px';
      const r = el.scroll.getBoundingClientRect();
      const over = total > 0 && this.y > r.top - 10 && this.y < r.bottom + 30 && this.x > r.left - 20 && this.x < r.right + 20;
      this.scrolls = over;
      const onTop = this.y < el.row.getBoundingClientRect().top ? 1 : 0;   // over the Switch row or the Dance row
      at = over ? place(m, beatAtClientX(this.x), onTop) : null;
      if (shadow) { shadow.remove(); shadow = null; }
      if (at !== null) { shadow = blockEl({ id: -1, m: m.id, ...at }, true); (onTop ? el.top : el.row).appendChild(shadow); }
    },
    end(cancelled) {
      clearTimeout(hold);
      if (ghost) ghost.remove();
      if (shadow) shadow.remove();
      if (mode === 'scroll') return;
      if (!far) return showMove(m, card);                // a tap (or a press held still): watch the move
      if (!cancelled && at !== null) addBlock(m.id, at);
      else if (!cancelled && this.scrolls) toast('There is no room for that move.');
    }
  };
  const hold = mode === 'wait' ? setTimeout(() => { if (drag === d && mode === 'wait') { mode = 'held'; d.update(); } }, 230) : 0;
  startDrag(e, d);
});
el.moves.addEventListener('keydown', e => {
  const card = e.target.closest('.move');
  if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); showMove(MOVE[card.dataset.id], card); }
});
/* Add (in the timeline's row of buttons): the picked move goes in the first free place at or after the
   pointer line. Before a move is picked it looks dimmed and says "Add a move"; a press says how it works. */
el.addMove.onclick = () => {
  const m = MOVE[picked];
  if (!m) return toast('Tap a dance move first, then Add puts it at the pointer line.');
  if (!total) return;
  const s = fitAfter(Math.max(0, Math.ceil(beatOfTime(now()) - 1e-6)), m.len);
  if (s === null) return toast('There is no room after the pointer line.');
  addBlock(m.id, { s, n: 1 });
};
function showMove(m, card) {
  picked = m.id;
  if (state.voice) say(m.name);
  el.addMove.classList.remove('idle'); el.addMove.title = `Add ${m.name} at the pointer line`;
  el.addName.textContent = m.name; fitTransport();
  for (const c of el.moves.children) c.classList.toggle('on', c === card);
  /* The tapped move takes over the dancer, whatever the timeline says: once while the song plays
     (tap again for more), a few times when it is paused. Then the dancer goes back to the timeline. */
  demo = { move: m, t0: performance.now() / 1000, n: playing ? 1 : Math.max(2, Math.round(4 / m.len)), from: lastPose };
}

/* -------------------------------------------------------------- transport */
function seek(t) {
  demoOff();
  if (playing) { const was = t; stop(); pos = was; play(); } else pos = t;
  waveDirty = true;
}
async function play() {
  if (playing || !buffer) return;
  demoOff();
  const c = audio();
  if (c.state !== 'running') { try { await c.resume(); } catch (e) {} }
  if (pos >= duration - 0.05) pos = 0;
  source = c.createBufferSource(); source.buffer = buffer; source.connect(c.destination);
  startCtx = c.currentTime + 0.06; startPos = pos;
  source.start(startCtx, pos);
  playing = true; setPlayUi();
}
function stop() {
  if (!playing) return;
  pos = now(); playing = false;
  try { source.onended = null; source.stop(); } catch (e) {}
  source = null; setPlayUi();
}
function setPlayUi() {
  const d = playing ? 'M6.5 5h4v14h-4zM13.5 5h4v14h-4z' : 'M7 4.5v15l13-7.5z';
  el.playLabel.textContent = playing ? 'Pause' : 'Play';
  el.playIcon.setAttribute('d', d);
  el.fsPlayIcon.setAttribute('d', d); el.fsPlay.setAttribute('aria-label', playing ? 'Pause' : 'Play');
}
function demoOff() { demo = null; }

/* ---------------------------------------------------------- the dancer now */
/* Pose at beat `c` of a list of blocks (sorted). Moves glide into each other over BLEND beats. */
function poseAt(c, list, tIdle, girl) {
  let cur = null, prev = null;
  for (const b of list) {
    if (b.s <= c + 1e-9) { if (c < b.s + blen(b)) cur = b; else prev = b; } else break;
  }
  const endPose = b => movePose(MOVE[b.m], blen(b), girl, b.n);
  if (cur) {
    const q = c - cur.s;
    let p = movePose(MOVE[cur.m], q, girl, cur.n);
    if (q < BLEND) {
      const from = prev && Math.abs(prev.s + blen(prev) - cur.s) < 1e-6 ? endPose(prev) : idlePose(tIdle);
      p = blendInto(from, p, smooth(q / BLEND));
    }
    return { pose: p, block: cur };
  }
  let p = idlePose(tIdle);
  if (prev) { const q = c - prev.s - blen(prev); if (q < BLEND) p = blendInto(endPose(prev), p, smooth(q / BLEND)); }
  return { pose: p, block: null };
}
const smooth = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
/* The whole dance at beat `c`: the Dance row, with a Switch block on top of it where there is one.
   block = the block whose move is being danced; under = the Dance-row block it is covering. */
function dancePose(c, tIdle, girl) {
  const main = poseAt(c, blocks.filter(b => !b.r), tIdle, girl);
  let cur = null, prev = null;
  for (const b of blocks) {
    if (!b.r) continue;
    if (b.s <= c + 1e-9) { if (c < b.s + b.d) cur = b; else prev = b; } else break;
  }
  const endPose = b => movePose(MOVE[b.m], b.d, girl);
  if (cur) {
    const q = c - cur.s;
    let p = movePose(MOVE[cur.m], q, girl);
    if (q < BLEND) p = blendInto(prev && Math.abs(prev.s + prev.d - cur.s) < 1e-6 ? endPose(prev) : main.pose, p, smooth(q / BLEND));
    return { pose: p, block: cur, under: main.block };
  }
  if (prev) {
    const q = c - prev.s - prev.d;
    if (q < BLEND) return { pose: blendInto(endPose(prev), main.pose, smooth(q / BLEND)), block: main.block, under: null };
  }
  return { pose: main.pose, block: main.block, under: null };
}

function frame() {
  requestAnimationFrame(frame);
  edgeScroll();
  if (!song) return;
  const t = now(), tIdle = performance.now() / 1000, girl = state.dancer === 'girl';
  if (playing && t >= duration - 0.01) { stop(); pos = duration; }
  const beat = beatOfTime(t);

  const res = dancePose(beat, tIdle, girl);            // what the timeline says
  let pose = res.pose, shown = res.block ? MOVE[res.block.m] : null;
  if (demo) {                                          // a tapped move is on top of it
    const c = (tIdle - demo.t0) / spb, L = demo.move.len * demo.n;
    if (c >= L + BLEND) demoOff();
    else {
      const p = movePose(demo.move, Math.min(c, L), girl, demo.n);
      pose = c < BLEND ? blendInto(demo.from || res.pose, p, smooth(c / BLEND))
        : c > L ? blendInto(p, res.pose, smooth((c - L) / BLEND)) : p;
      if (c <= L) shown = demo.move;
    }
  }
  lastPose = pose;
  stage.render(pose);

  /* pointer line, and keep it in view while the song plays */
  const x = t * pps();
  el.ph.style.transform = `translateX(${x}px)`;
  if (playing && !drag) {
    const W = el.scroll.clientWidth, L = el.scroll.scrollLeft;
    if (x > L + W * 0.55 || x < L) el.scroll.scrollLeft = Math.max(0, x - W * 0.55);
  }
  drawWave();

  /* words: where we are, and the move being danced */
  const k = Math.max(0, Math.floor(beat + 1e-6)), bpb = song.beatsPerBar;
  const mm = Math.floor(t / 60), ss = Math.floor(t % 60);
  const txt = `Bar ${Math.floor(k / bpb) + 1} · beat ${k % bpb + 1}|${mm}:${String(ss).padStart(2, '0')}`;
  if (txt !== lastPosText) { lastPosText = txt; const [a, b] = txt.split('|'); el.pos.textContent = a; const s = document.createElement('small'); s.textContent = b; el.pos.appendChild(s); }
  const m = shown, cap = m ? m.name + '|' + m.hint : '';
  if (cap !== lastCaption) {
    lastCaption = cap; el.caption.textContent = m ? m.name + ' ' : '';
    if (m) { const s = document.createElement('small'); s.textContent = '· ' + m.hint; el.caption.appendChild(s); }
  }
  const ids = [res.block, res.under].filter(Boolean).map(b => b.id), key = ids.join(',');
  if (key !== nowKey) {
    for (const [bid, d] of blockEls) d.classList.toggle('now', ids.includes(bid));
    nowKey = key;
  }
}

/* ------------------------------------------------------------ full screen */
/* The stage alone fills the screen: a Play button on the far left, Exit full screen on the bottom right.
   The page asks the browser for real full screen where it may (an iPhone, or a frame that is not allowed
   to, says no); the stage fills the window or the frame either way. Esc leaves it. */
let full = false;
const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;
function setFull(on) {
  if (on === full) return;
  full = on;
  document.body.classList.toggle('stage-full', on);
  el.full.setAttribute('aria-pressed', String(on));
  el.fullTxt.textContent = on ? 'Exit full screen' : 'Full screen';
  el.full.title = on ? 'Back to the timeline' : 'Fill the screen with the stage';
  const de = document.documentElement;
  try {
    let p = null;
    if (on && !fsElement()) { const req = de.requestFullscreen || de.webkitRequestFullscreen; if (req) p = req.call(de); }
    else if (!on && fsElement()) { const ex = document.exitFullscreen || document.webkitExitFullscreen; if (ex) p = ex.call(document); }
    if (p && p.catch) p.catch(() => {});
  } catch (e) {}
}
for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, () => { if (full && !fsElement()) setFull(false); });
el.full.onclick = () => setFull(!full);
el.fsPlay.onclick = () => (playing ? stop() : play());

/* ---------------------------------------------------------- say the names */
/* The voice button beside "Dance moves": when it is on, a tapped move says its name. The browser speaks
   it itself (nothing is sent anywhere, no sound files): the names are French, so it picks a French voice,
   a clear one that lives on the computer first. Macs, iPads, Chromebooks and Windows all come with one. */
const speech = window.speechSynthesis || null;
let frVoice = null;
function pickVoice() {
  if (!speech) return;
  let best = null, bestScore = -1e9;
  for (const v of speech.getVoices()) {
    if (!/^fr\b/i.test(v.lang.replace('_', '-'))) continue;
    let sc = /^fr-FR/i.test(v.lang.replace('_', '-')) ? 4 : 2;
    if (/Am[ée]lie|Thomas|Audrey|Aur[ée]lie|Marie|Denise|Hortense|Julie|Henri|Eloise|Vivienne|Paul|Google/i.test(v.name)) sc += 3;
    if (/Eddy|Flo\b|Grand(ma|pa)|Jacques|Reed|Rocko|Sandy|Shelley/i.test(v.name)) sc -= 5;   // the joke voices
    if (v.localService) sc += 1;                                                            // works with no internet
    if (sc > bestScore) { best = v; bestScore = sc; }
  }
  frVoice = best;
}
if (speech) { pickVoice(); speech.addEventListener ? speech.addEventListener('voiceschanged', pickVoice) : (speech.onvoiceschanged = pickVoice); }
function say(text) {
  if (!speech) return;
  try {
    speech.cancel();                          // a new tap cuts off the last name
    const u = new SpeechSynthesisUtterance(text);
    if (frVoice) u.voice = frVoice;
    u.lang = frVoice ? frVoice.lang : 'fr-FR';
    u.rate = 0.9;
    speech.speak(u);
  } catch (e) {}
}
function setVoice(on) {
  state.voice = on;
  el.voice.setAttribute('aria-pressed', String(on));
  el.voice.title = 'Say the name of each move I tap: ' + (on ? 'on' : 'off');
}
el.voice.onclick = () => {
  setVoice(!state.voice); save();
  if (state.voice && !speech) toast('This browser cannot speak. Try Chrome, Edge or Safari.');
  else toast(state.voice ? 'Tap a move to hear its name.' : 'Move names are quiet now.');
};

/* ------------------------------------------------- the controls on one line */
/* The timeline's row of buttons always stays on one line (the user's ask, 2026-12-15). When it does not fit,
   the move's name on Add goes first ("＋ Add Arabesque" → "＋ Add"), then the clock beside "Bar 1 · beat 1",
   then those words too, then the words on Play, Undo and Trash, then on Start over (their pictures stay, and
   the words are still read out to a screen reader); then every button gets narrower, and last of all Add is
   just "＋". */
const FIT_STEPS = ['add-short', 'pos-short', 'no-pos', 'tight', 'tighter', 'squeeze', 'add-icon'];
const LONGEST_NAME = MOVES.reduce((a, m) => (m.name.length > a.length ? m.name : a), 'a move');
function fitTransport() {
  const t = el.transport, label = el.playLabel.textContent, name = el.addName.textContent;
  el.playLabel.textContent = 'Pause';                 // measured with the wider word, so playing never overflows
  el.addName.textContent = LONGEST_NAME;              // and with the longest move, so tapping moves never shifts the row
  t.classList.remove(...FIT_STEPS);
  for (const c of FIT_STEPS) {
    if (t.scrollWidth <= t.clientWidth + 1) break;
    t.classList.add(c);
  }
  el.playLabel.textContent = label; el.addName.textContent = name;
}

/* ------------------------------------------------------------------- flip */
/* The flip button beside the dance moves: the timeline goes to the top of the screen (its buttons under it),
   the stage and the moves below. Narrow screens: timeline, stage, moves. */
function setFlip(on) {
  state.flip = on;
  document.body.classList.toggle('flip', on);
  el.flip.setAttribute('aria-pressed', String(on));
  const t = on ? 'Flip: put the timeline back at the bottom' : 'Flip: put the timeline at the top';
  el.flip.title = t; el.flip.setAttribute('aria-label', t);
  stage.resize(); waveDirty = true;
}
el.flip.onclick = () => { setFlip(!state.flip); save(); };

/* --------------------------------------------------------------- controls */
function setDancer(kind) {
  state.dancer = kind;
  el.girl.setAttribute('aria-pressed', kind === 'girl'); el.boy.setAttribute('aria-pressed', kind === 'boy');
  stage.setDancer(kind); makeThumbs(); renderBlocks(); save();
}
function setZoom(dir) {
  const i = ZOOMS.indexOf(state.ppb) + dir;
  if (i < 0 || i >= ZOOMS.length) return;
  const W = el.scroll.clientWidth, t = now(), xOld = t * pps(), L = el.scroll.scrollLeft;
  const anchorT = xOld >= L && xOld <= L + W ? t : (L + W / 2) / pps(), anchorX = anchorT * pps() - L;
  state.ppb = ZOOMS[i];
  layout(); renderBlocks();
  el.scroll.scrollLeft = Math.max(0, anchorT * pps() - anchorX);
  save();
}
el.girl.onclick = () => setDancer('girl');
el.boy.onclick = () => setDancer('boy');
el.play.onclick = () => (playing ? stop() : play());
el.toStart.onclick = () => { seek(0); el.scroll.scrollLeft = 0; };
el.undo.onclick = undo;
el.trash.onclick = trashPress;
el.clear.onclick = () => { if (!blocks.length) return; pushUndo(); blocks = []; sel = null; changed(); toast('The dance is cleared. Undo brings it back.'); };
el.zoomIn.onclick = () => setZoom(1);
el.zoomOut.onclick = () => setZoom(-1);
el.song.onchange = () => { save(); loadSong(el.song.value).then(save); };
el.scroll.addEventListener('scroll', () => { waveDirty = true; }, { passive: true });
window.addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('select, input, textarea')) return;
  if (e.key === 'Escape' && full) { e.preventDefault(); setFull(false); }      // full screen first, then anything else
  else if (e.code === 'Space') { e.preventDefault(); playing ? stop() : play(); }
  else if (WATCH) {             // in the Classroom's Inbox or My Work, Esc goes back to the list
    if (e.key === 'Escape') { try { if (parent !== window && parent.ClassroomViewer) parent.ClassroomViewer.back(); } catch (err) {} }
  }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && sel !== null) { e.preventDefault(); removeSel(); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
});
new ResizeObserver(() => { stage.resize(); fitTransport(); if (song) layout(); }).observe(document.body);
new ResizeObserver(() => stage.resize()).observe($('stage'));
let transportW = 0;                       // the row of buttons can change width without the page doing so (a scroll bar)
new ResizeObserver(() => { if (el.transport.clientWidth !== transportW) { transportW = el.transport.clientWidth; fitTransport(); } }).observe(el.transport);
document.addEventListener('contextmenu', e => { if (e.target.closest('.move, .block, #wave, #ruler')) e.preventDefault(); });

/* ---------------------------------------------------------- the Classroom */
/* A dance as a link: '~' + base64url of deflated JSON (the Classroom reads the same shape). */
function toB64u(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function fromB64u(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s), out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
async function packValue(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  if (typeof CompressionStream === 'undefined') return toB64u(bytes);
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
  return '~' + toB64u(new Uint8Array(await new Response(stream).arrayBuffer()));
}
async function unpackValue(v) {
  try {
    if (v.charAt(0) !== '~') return JSON.parse(new TextDecoder().decode(fromB64u(v)));
    const stream = new Blob([fromB64u(v.slice(1))]).stream().pipeThrough(new DecompressionStream('deflate'));
    return JSON.parse(new TextDecoder().decode(await new Response(stream).arrayBuffer()));
  } catch (e) { return null; }
}
/* The dance a #work= link carries, or null. */
async function readWork(url) {
  let raw = null;
  try {
    const u = new URL(url, location.href);
    raw = new URLSearchParams(u.hash.replace(/^#/, '')).get('work') || u.searchParams.get('work');
  } catch (e) { return null; }
  const w = raw && await unpackValue(raw);
  if (!w || w.kind !== 'student-work' || !Array.isArray(w.blocks) || !SONGS.some(s => s.id === w.song)) return null;
  return w;
}

if (!WATCH) {
  window.BalletBuilderWork = {
    version: 1,
    current: () => ({ title: song ? song.title : '', side: '', moves: blocks.length }),
    /* Send to the Teacher: the dance on screen, its song and its dancer. */
    async link(opts) {
      const name = String((opts && opts.name) || '').trim().slice(0, 40);
      const item = song.title, title = (item + (name ? ' — ' + name : '')).slice(0, 80);
      const work = {
        v: 1, kind: 'student-work', app: 'Ballet Builder', title, item, student: { name },
        song: song.id, dancer: state.dancer, blocks: blocks.map(pack), sentAt: new Date().toISOString()
      };
      return { link: location.origin + location.pathname + '#work=' + await packValue(work), title, item, blank: !blocks.length };
    },
    /* Clear All: the song on screen goes back to an empty timeline (Undo still brings the dance back). */
    startOver() {
      if (blocks.length) { pushUndo(); blocks = []; sel = null; changed(); }
      demoOff();
      return { ok: true };
    }
  };
} else {
  window.BalletBuilderPreview = {
    version: 1,
    async openLink(url) {
      const w = await readWork(url);
      if (!w) return { ok: false };
      state.dancer = w.dancer === 'boy' ? 'boy' : 'girl';
      el.girl.setAttribute('aria-pressed', state.dancer === 'girl'); el.boy.setAttribute('aria-pressed', state.dancer === 'boy');
      stage.setDancer(state.dancer); makeThumbs();
      state.dances = { [w.song]: w.blocks };
      el.song.value = w.song;
      $('watchTag').textContent = w.title || 'A dance';
      await loadSong(w.song);
      return { ok: true, title: w.title || '' };
    },
    stop() { stop(); demoOff(); }
  };
}

/* ------------------------------------------------------------------ start */
for (const s of SONGS) { const o = document.createElement('option'); o.value = s.id; o.textContent = s.title; el.song.appendChild(o); }
el.song.value = state.songId;
buildMoves();
el.girl.setAttribute('aria-pressed', state.dancer === 'girl'); el.boy.setAttribute('aria-pressed', state.dancer === 'boy');
setVoice(state.voice);
setFlip(state.flip);
stage.setDancer(state.dancer);
makeThumbs();
if (EMBED === 'preview') { /* the Classroom calls BalletBuilderPreview.openLink */ }
else if (WATCH) window.BalletBuilderPreview.openLink(location.href).then(r => {
  if (r.ok) return;
  loadSong(state.songId);
  toast('This dance could not be opened.');
});
else loadSong(state.songId);
fitTransport();
requestAnimationFrame(frame);
