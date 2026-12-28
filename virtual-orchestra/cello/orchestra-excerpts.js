// The Virtual Orchestra: EXCERPTS for the instruments with notes (flute, oboe, clarinets, bassoon, horn, trumpet,
// trombone, tuba, recorder, violin, viola, cello, bass).
//
// The percussion have ten rhythms each. The instruments with notes have a note pad instead, so this file gives the
// pad a second face: a small switch over it, Notes | Excerpts. On Excerpts the note buttons step aside and ten
// well-known tunes for that instrument take their place. Press one and the instrument plays it: every note goes
// through the page's own press() and release(), so the picture, the fingering and the staff follow along exactly
// as if somebody were pressing the note buttons, and it sounds however the page is set up (an excerpt never changes
// a setting). Press it again, or Stop, to end it. Keys 1 to 0 play them while they are on the page; the note keys
// rest until the switch goes back to Notes.
//
// Its master is virtual-orchestra/_tools/orchestra-excerpts.js; _tools/sync.mjs copies it into each instrument's
// own folder and into each seat. Edit the master, then run the script again. Each instrument's tunes are in its own
// folder (flute-excerpts.js …); _tools/check-excerpts.mjs reads them all and says if a bar does not add up or a
// note is off the instrument.
//
// HOW AN EXCERPT IS WRITTEN
//   { title: 'Ode to Joy', by: 'Beethoven', from: 'Symphony No. 9', meter: '4/4', tempo: 120, notes: '…' }
//   tempo   quarter notes a minute, whatever the meter (6/8 at ♩. = 60 is tempo: 90)
//   shift   (optional) semitones to move every note: the same tune an octave down is shift: -12
//   only    (optional) which of a page's instruments it is for (the clarinets: ['bb', 'eb'])
//   notes   notes and rests with a space between them, in the pitch the page WRITES (a B♭ trumpet's written notes):
//     F#5:q   Bb4:e.   r:h        a note or a rest (r), a colon, how long
//     w h q e s x   whole, half, quarter, eighth, sixteenth, thirty-second;  a dot makes it half as long again
//     t  tq  ts     one note of an eighth-note triplet, a quarter-note triplet, a sixteenth-note triplet
//     h+e           lengths added together (a tie)
//     E5:s D5 C5    a note with no length takes the length of the one before
//     (E5:e F5 G5)  slurred: one breath, one bow
//     G4:q'         staccato        G4:q_   held for its whole length
//     Eb4:h | ^:h   a tie over the bar line: ^ makes the note before it longer
//     |             a bar line. Every bar between two bar lines must add up; the first and the last may be short
//     3/4           a new meter from here on
(function (global) {
  'use strict';

  const TICKS = { w: 48, h: 24, q: 12, e: 6, s: 3, x: 1.5, t: 4, tq: 8, ts: 2 };   // a quarter note is 12
  const SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const KEYS = '1234567890';
  const SPEEDS = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2];
  const barTicks = meter => { const m = /^(\d+)\/(\d+)$/.exec(meter); return m ? Number(m[1]) * 48 / Number(m[2]) : NaN; };

  function pitchMidi(name) {
    const m = /^([A-G])([#b]?)(\d)$/.exec(name);
    if (!m) return null;
    return (Number(m[3]) + 1) * 12 + SEMIS[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  }
  function lengthOf(text) {
    let total = 0;
    for (const part of text.split('+')) {
      const m = /^(tq|ts|[whqesxt])(\.{0,2})$/.exec(part);
      if (!m) return NaN;
      total += TICKS[m[1]] * [1, 1.5, 1.75][m[2].length];
    }
    return total;
  }

  // An excerpt's text -> { events: [{ midi (null: a rest), at, dur, slur, stac, full }], total, problems: [] }
  function parse(x) {
    const problems = [], events = [];
    let meter = barTicks(x.meter || '4/4'), at = 0, barStart = 0, barNo = 0, dur = NaN, slurring = false, bars = 0;
    if (!(meter > 0)) problems.push(`no such meter as ${x.meter}`);
    const tokens = String(x.notes || '').trim().split(/\s+/).filter(Boolean);
    const lastBar = tokens.lastIndexOf('|');
    tokens.forEach((tok, i) => {
      if (tok === '|') {
        const len = at - barStart;
        // the first bar may be short (a pickup); every other bar that is closed must be whole
        if (Math.abs(len - meter) > 0.01 && !(barNo === 0 && len < meter)) problems.push(`bar ${barNo + 1} adds up to ${len} ticks, not ${meter}`);
        barStart = at; barNo++; bars++;
        return;
      }
      if (/^\d+\/\d+$/.test(tok)) { meter = barTicks(tok); return; }
      const tie = /^\^(?::([a-z.+]+))?(\)?)$/.exec(tok);
      if (tie) {                                   // a tie: the note before goes on for this long ( ^:e) also ends a slur )
        if (tie[1]) dur = lengthOf(tie[1]);
        const before = events[events.length - 1];
        if (!before || before.midi == null || !(dur > 0)) { problems.push(`"${tok}" has nothing to tie to`); return; }
        before.dur += dur; at += dur;
        if (tie[2]) { before.slur = false; slurring = false; }
        return;
      }
      const m = /^(\(?)([A-G][#b]?\d|r)(?::([a-z.+]+))?(['_]?)(\)?)$/.exec(tok);
      if (!m) { problems.push(`cannot read "${tok}"`); return; }
      if (m[3]) dur = lengthOf(m[3]);
      if (!(dur > 0)) { problems.push(`"${tok}" has no length`); return; }
      if (m[1]) slurring = true;
      const rest = m[2] === 'r';
      const midi = rest ? null : pitchMidi(m[2]) + (x.shift || 0);
      const ends = !!m[5];
      events.push({ midi, at, dur, slur: slurring && !ends && !rest, stac: m[4] === "'", full: m[4] === '_' });
      if (ends || rest) slurring = false;
      at += dur;
    });
    if (lastBar >= 0 && at - barStart > meter + 0.01) problems.push(`the last bar adds up to ${at - barStart} ticks, more than ${meter}`);
    // a slur cannot run into a rest or off the end
    events.forEach((e, i) => { const next = events[i + 1]; if (e.slur && (!next || next.midi == null)) e.slur = false; });
    if (!events.some(e => e.midi != null)) problems.push('no notes');
    return { events, total: at, problems };
  }

  // ---------- colours: the page's own (its header's), so nothing has to be passed in ----------
  function rgbOf(text) {
    const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(text || '');
    if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
    const h = /^#([0-9a-f]{6})$/i.exec(text || '');
    if (h) { const n = parseInt(h[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
    return [75, 85, 99];
  }
  const css = rgb => `rgb(${rgb.map(v => Math.round(v)).join(', ')})`;
  const blend = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  function luminance(rgb) {
    const [r, g, b] = rgb.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  const STYLE = `
.oe-slot { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; flex: none; }
.oe-slot.oe-column { align-items: stretch; }
.oe-tabs { flex: none; display: inline-flex; gap: 3px; padding: 3px; border-radius: 9999px; background: rgba(255, 255, 255, 0.8); box-shadow: 0 1px 4px rgba(0, 0, 0, 0.16); }
.oe-column .oe-tabs { display: flex; }
.oe-tabs[hidden] { display: none; }
.oe-tabs button { height: 24px; padding: 0 13px; border: 0; border-radius: 9999px; background: transparent; font: 700 12.5px/1 system-ui, -apple-system, sans-serif; color: #4b5563; white-space: nowrap; cursor: pointer; touch-action: manipulation; }
.oe-column .oe-tabs button { flex: 1; padding: 0 4px; }
.oe-tabs button:hover { background: var(--oe-soft); }
.oe-tabs button[aria-selected="true"] { background: var(--oe-accent); color: var(--oe-on); }
.oe-tabs button:focus { outline: none; }
.oe-tabs button:focus-visible { outline: 3px solid #2563eb; outline-offset: 1px; }
.oe-panel { box-sizing: border-box; display: flex; gap: 8px; font-family: system-ui, -apple-system, sans-serif; }
.oe-panel[hidden] { display: none; }
.oe-row .oe-panel { align-items: stretch; }
.oe-column .oe-panel { flex-direction: column; width: 228px; }
.oe-list { flex: 1 1 auto; min-width: 0; min-height: 0; display: grid; gap: 6px; }
.oe-row .oe-list { grid-template-columns: repeat(5, minmax(0, 1fr)); grid-auto-rows: 56px; }
.oe-column .oe-list { grid-template-columns: minmax(0, 1fr); grid-auto-rows: minmax(0, 1fr); }   /* its rows share the height it is given (never more than 60 px each: build) */
.oe-btn { position: relative; overflow: hidden; box-sizing: border-box; min-height: 0; display: flex; align-items: center; gap: 8px; padding: 3px 8px 5px; border: 2px solid #e5e7eb; border-radius: 12px; background: #ffffff; box-shadow: 0 2px 0 rgba(0, 0, 0, 0.12); font: inherit; text-align: left; color: #1f2937; cursor: pointer; touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; transition: transform 0.08s ease, border-color 0.15s, background 0.15s; }
.oe-btn:hover { border-color: var(--oe-accent); }
.oe-btn:active { transform: scale(0.985); }
.oe-btn:focus { outline: none; }
.oe-btn:focus-visible { outline: 3px solid #2563eb; outline-offset: 1px; }
.oe-btn.playing { border-color: var(--oe-accent); background: var(--oe-soft); box-shadow: 0 0 0 3px var(--oe-soft), 0 2px 0 rgba(0, 0, 0, 0.12); }
.oe-key { flex: none; box-sizing: border-box; min-width: 18px; height: 18px; padding: 0 3px; border-radius: 5px; background: var(--oe-accent); font: 700 12px/18px ui-monospace, Menlo, monospace; text-align: center; color: var(--oe-on); }
.oe-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.oe-text b { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font: 700 13px/1.16 system-ui, -apple-system, sans-serif; }
.oe-text small { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: 600 11px/1.2 system-ui, -apple-system, sans-serif; color: #6b7280; }
.oe-column .oe-text b { font-size: calc(13px * var(--oe-f, 1)); }        /* a tall column has taller buttons: their words grow with them (size) */
.oe-column .oe-text small { font-size: calc(11px * var(--oe-f, 1)); }
.oe-prog { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--oe-accent); transform-origin: left center; transform: scaleX(0); }
.oe-btn.playing .oe-prog { transition: transform 0.14s linear; }
.oe-ctl { flex: none; display: flex; align-items: center; justify-content: center; gap: 6px; }
.oe-row .oe-ctl { flex-direction: column; width: 124px; }
.oe-column .oe-ctl { padding: 2px 0; }
.oe-stop { height: 32px; padding: 0 14px; border-radius: 9999px; border: 2px solid #d1d5db; background: #ffffff; font: 700 13px/1 system-ui, -apple-system, sans-serif; color: #374151; white-space: nowrap; cursor: pointer; touch-action: manipulation; }
.oe-stop:hover { border-color: var(--oe-accent); }
.oe-stop:disabled { opacity: 0.4; cursor: default; border-color: #d1d5db; }
.oe-speed { display: inline-flex; align-items: center; gap: 4px; font: 600 11px/1.1 system-ui, -apple-system, sans-serif; color: #4b5563; }
.oe-speed button { width: 28px; height: 28px; padding: 0; border-radius: 9999px; border: 1.5px solid #d1d5db; background: #ffffff; font: 700 16px/1 system-ui, -apple-system, sans-serif; color: #374151; cursor: pointer; touch-action: manipulation; }
.oe-speed button:hover { border-color: var(--oe-accent); }
.oe-speed button:disabled { opacity: 0.4; cursor: default; border-color: #d1d5db; }
.oe-speed span { min-width: 50px; text-align: center; }
.oe-speed b { display: block; font-size: 15px; color: #1f2937; font-variant-numeric: tabular-nums; }
/* While the excerpts are up, a page's idle hint ("Press a note to see…") says what to do with them instead */
.oe-on .hint { font-size: 0 !important; }
.oe-on .hint::after { content: 'Press an excerpt to hear it. The picture shows how each note is played.'; font-size: 13px; }
`;

  // o: { pad (the note pad's element), list (the excerpts), layout: 'row' | 'column' (how the pad lies),
  //      note(midi) -> the page's note for that written pitch (or nothing), press(note), release(note), releaseAll(),
  //      rescale() (fit the page to the window again), quiet() (stop anything else the page is playing),
  //      variant() (which of the page's instruments is up: the clarinets),
//      fit: true (a column whose page has no height to spare: the pad is drawn a little smaller so the switch fits over
//      it, and the slot stays exactly as tall as the pad was) }
  function start(o) {
    const doc = document, pad = o.pad;
    if (!doc.getElementById('oe-style')) {
      const st = doc.createElement('style');
      st.id = 'oe-style'; st.textContent = STYLE;
      doc.head.appendChild(st);
    }
    const el = (tag, cls, html) => { const n = doc.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const column = o.layout === 'column';

    // the slot: the switch, then the note pad or the excerpts
    const slot = el('div', 'oe-slot ' + (column ? 'oe-column' : 'oe-row'));
    slot.id = 'padSlot';
    pad.parentNode.insertBefore(slot, pad);
    const tabs = el('div', 'oe-tabs');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Notes or excerpts');
    tabs.innerHTML = '<button type="button" role="tab" data-mode="notes" aria-selected="true" title="The note buttons">Notes</button>' +
      '<button type="button" role="tab" data-mode="excerpts" aria-selected="false" title="Ten well-known tunes for this instrument">Excerpts</button>';
    const panel = el('div', 'oe-panel');
    panel.hidden = true;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-label', 'Excerpts');
    slot.append(tabs, pad, panel);

    const accent = rgbOf(getComputedStyle(doc.getElementById('app-header') || doc.body).backgroundColor);
    slot.style.setProperty('--oe-accent', css(accent));
    slot.style.setProperty('--oe-soft', css(blend(accent, [255, 255, 255], 0.86)));
    slot.style.setProperty('--oe-on', luminance(accent) > 0.5 ? '#1f2937' : '#ffffff');

    const TABS_H = 30, GAP = 6;   // the switch's height, and the gap under it

    const list = el('div', 'oe-list'), ctl = el('div', 'oe-ctl');
    ctl.innerHTML = '<button type="button" class="oe-stop" disabled>■ Stop</button>' +
      '<div class="oe-speed" role="group" aria-label="Speed"><button type="button" data-step="-1" aria-label="Slower" title="Slower">−</button>' +
      '<span><b></b>speed</span><button type="button" data-step="1" aria-label="Faster" title="Faster">+</button></div>';
    panel.append(list, ctl);
    const stopBtn = ctl.querySelector('.oe-stop'), speedText = ctl.querySelector('.oe-speed b');

    let mode = 'notes', shown = [], playing = null, speedAt = SPEEDS.indexOf(1);

    // ---------- the list ----------
    // An excerpt is on the page when it is for this instrument (only) and every note of it is on the instrument
    function build() {
      stop();
      const variant = o.variant ? o.variant() : null;
      shown = [];
      (o.list || []).forEach(x => {
        if (x.only && variant && !x.only.includes(variant)) return;
        const p = parse(x);
        if (p.problems.length) { console.warn(`[excerpts] "${x.title}": ${p.problems.join('; ')}`); return; }
        const events = p.events.map(e => Object.assign({}, e, { note: e.midi == null ? null : o.note(e.midi) }));
        const off = events.find(e => e.midi != null && !e.note);
        if (off) { console.warn(`[excerpts] "${x.title}" has a note this instrument does not have (midi ${off.midi})`); return; }
        if (shown.length < KEYS.length) shown.push({ x, events, total: p.total });
      });
      list.innerHTML = '';
      shown.forEach((s, i) => {
        const b = el('button', 'oe-btn',
          `<span class="oe-key">${KEYS[i]}</span><span class="oe-text"><b>${esc(s.x.title)}</b><small>${esc(s.x.by || '')}</small></span><span class="oe-prog"></span>`);
        b.type = 'button';
        b.title = [s.x.title, s.x.by, s.x.from].filter(Boolean).join(' · ');
        b.addEventListener('click', () => { if (playing && playing.s === s) stop(); else play(i); b.blur(); });
        b.addEventListener('contextmenu', e => e.preventDefault());
        s.btn = b;
        list.appendChild(b);
      });
      if (column) list.style.maxHeight = (shown.length * 60 + (shown.length - 1) * 6) + 'px';
      else list.style.gridTemplateColumns = `repeat(${Math.max(1, Math.ceil(shown.length / 2))}, minmax(0, 1fr))`;   // two rows
      tabs.hidden = !shown.length;
      if (!shown.length && mode === 'excerpts') setMode('notes');
    }

    // ---------- playing ----------
    // Time is kept in ticks (12 to a quarter note) that run at the excerpt's tempo times the speed, so a change of
    // speed takes hold at once. A timer wakes for the next thing due; what is due is worked out from the clock, so
    // a late timer never makes the tune drift.
    const rate = () => playing.s.x.tempo * 12 / 60000 * SPEEDS[speedAt];   // ticks a millisecond
    function play(i) {
      const s = shown[i];
      if (!s) return;
      stop();
      if (o.quiet) o.quiet();
      playing = { s, k: 0, tick: 0, last: performance.now(), held: null, slur: false, off: null, timer: 0 };
      s.btn.classList.add('playing');
      s.btn.setAttribute('aria-pressed', 'true');
      stopBtn.disabled = false;
      step();
    }
    function step() {
      const P = playing;
      if (!P) return;
      const now = performance.now(), r = rate();
      P.tick += (now - P.last) * r;
      P.last = now;
      const due = t => P.tick >= t - 0.02;
      if (P.held && P.off != null && due(P.off)) { o.release(P.held); P.held = null; P.off = null; }
      while (P.k < P.s.events.length && due(P.s.events[P.k].at)) {
        const e = P.s.events[P.k++];
        if (!e.note) {
          if (P.held) { o.release(P.held); P.held = null; P.off = null; }
          continue;
        }
        // slurred from the note before: the new note goes down before the old one is let go, as on the note buttons
        if (P.held && P.slur && P.held !== e.note) { const before = P.held; o.press(e.note); o.release(before); }
        else { if (P.held) o.release(P.held); o.press(e.note); }
        P.held = e.note; P.slur = e.slur;
        if (e.slur) P.off = null;
        else {
          // a little air before the next note: about an eighth of it, between 25 and 70 ms; staccato is half its length
          const ms = e.dur / r, gap = e.stac ? ms * 0.5 : e.full ? Math.min(18, ms * 0.2) : Math.min(ms * 0.45, Math.max(25, Math.min(70, ms * 0.13)));
          P.off = e.at + e.dur - gap * r;
        }
      }
      P.s.btn.querySelector('.oe-prog').style.transform = `scaleX(${Math.min(1, P.tick / P.s.total).toFixed(3)})`;
      if (P.k >= P.s.events.length && !P.held && due(P.s.total)) return stop();
      let next = P.s.total;
      if (P.off != null) next = Math.min(next, P.off);
      if (P.k < P.s.events.length) next = Math.min(next, P.s.events[P.k].at);
      P.timer = setTimeout(step, Math.max(0, (next - P.tick) / r));
    }
    function stop() {
      const P = playing;
      if (!P) return;
      playing = null;
      clearTimeout(P.timer);
      if (P.held) o.release(P.held);
      if (o.releaseAll) o.releaseAll();
      P.s.btn.classList.remove('playing');
      P.s.btn.removeAttribute('aria-pressed');
      P.s.btn.querySelector('.oe-prog').style.transform = '';
      stopBtn.disabled = true;
    }

    // ---------- the switch ----------
    // The excerpts take the note pad's place: as wide as it lay (a row) or as tall as it stood (a column). The pad's
    // own size is read with nothing of this file's in the way (shown, not drawn smaller), all before the next paint.
    function size() {
      const hidden = pad.style.display === 'none';
      pad.style.zoom = '';
      if (hidden) { pad.style.display = ''; panel.hidden = true; }
      const w = pad.offsetWidth, h = pad.offsetHeight;
      if (hidden) { pad.style.display = 'none'; panel.hidden = false; }
      if (!column) { panel.style.width = Math.max(700, w) + 'px'; return; }
      let tall = Math.max(520, h);
      if (o.fit && h > 120) {
        pad.style.zoom = String((h - TABS_H - GAP) / h);
        tall = h - TABS_H - GAP;
      }
      panel.style.height = tall + 'px';
      const n = Math.max(1, shown.length), row = Math.min(60, (tall - 46 - (n - 1) * 6) / n);   // (46: Stop and the speed)
      panel.style.setProperty('--oe-f', Math.max(1, Math.min(1.2, row / 48)).toFixed(2));
    }
    function setMode(m) {
      m = m === 'excerpts' && shown.length ? 'excerpts' : 'notes';
      if (m === mode) return;
      stop();
      if (o.releaseAll) o.releaseAll();
      size();
      mode = m;
      pad.style.display = m === 'excerpts' ? 'none' : '';
      panel.hidden = m !== 'excerpts';
      tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.mode === m)));
      doc.documentElement.classList.toggle('oe-on', m === 'excerpts');
      if (o.rescale) o.rescale();
    }
    tabs.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b) { setMode(b.dataset.mode); b.blur(); }
    });
    stopBtn.addEventListener('click', () => { stop(); stopBtn.blur(); });

    function showSpeed() {
      speedText.textContent = Math.round(SPEEDS[speedAt] * 100) + '%';
      ctl.querySelector('[data-step="-1"]').disabled = speedAt === 0;
      ctl.querySelector('[data-step="1"]').disabled = speedAt === SPEEDS.length - 1;
    }
    ctl.querySelector('.oe-speed').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (playing) step();                   // bring the clock up to now at the old speed
      speedAt = Math.max(0, Math.min(SPEEDS.length - 1, speedAt + Number(b.dataset.step)));
      showSpeed();
      if (playing) { clearTimeout(playing.timer); step(); }
      b.blur();
    });

    // Keys, while the excerpts are up: 1 to 0 play them (the same key again stops it), Escape stops, and the note
    // keys rest. This listens first (capture), so the page's own note keys never hear a key that is taken here.
    window.addEventListener('keydown', e => {
      if (mode !== 'excerpts' || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t && t.closest && t.closest('input, textarea, select, canvas, [contenteditable]')) return;
      if (e.key === 'Escape') { stop(); return; }
      if (e.key.length !== 1) return;            // arrows, Tab, Enter … are not note keys
      if (e.key === ' ') return;                 // Space presses the button that has the focus
      e.stopImmediatePropagation();
      const d = /^(?:Digit|Numpad)(\d)$/.exec(e.code);
      if (!d || e.repeat) return;
      const i = KEYS.indexOf(d[1]);
      if (!shown[i]) return;
      e.preventDefault();
      if (playing && playing.s === shown[i]) stop(); else play(i);
    }, true);
    window.addEventListener('blur', stop);
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) stop(); });
    window.addEventListener('resize', () => { size(); if (mode === 'excerpts' && o.rescale) o.rescale(); });
    // the page built its note pad again (another view, another key): it may be another size now
    if (global.MutationObserver) new MutationObserver(() => { size(); if (o.rescale) o.rescale(); }).observe(pad, { childList: true });

    showSpeed();
    build();
    size();
    return {
      slot, panel,
      get on() { return mode === 'excerpts'; },
      get playing() { return playing ? playing.s.x.title : null; },
      setMode, stop, play,
      refresh() { build(); size(); if (o.rescale) o.rescale(); },   // the page's instrument changed (the clarinets)
    };
  }

  const api = { start, parse, pitchMidi, TICKS };
  global.OrchestraExcerpts = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
