/* ==========================================================================
   Virtual Chordophone — song-panel.js                          VC.songPanel
   --------------------------------------------------------------------------
   SONG MODE's panel (Song Projects design §1, §5, §11): it comes down
   between the top bar and the pads; the pads get shorter but stay the
   instrument.
     • the RULER: bar numbers; tap it to put the playhead there
     • the CHORD LANE (track 1, armed ●): the chord line — each chord in its
       pad's colour, its name, and a strip: a Hold's rhythm lights, bar by
       bar; the strikes of an "as played" chord as ticks; a chord after a
       modifier (tie) joined to the one before; after a change, the chord
       before RINGING ON (faint stripes) until the new chord's first note
     • the BEAT LANE: the beat's blocks, a notch at every pass
     • the PLAYHEAD: a red line; the panel pages along as it plays
     • the TOOLS row under them: ↶ ↷ · − ⤢ + (zoom; what chords snap to) · ✂
   The TRANSPORT (the bottom bar, in Song mode): ⏮ · ▶/■ · ● · SONG.
     ▶ plays the song from the playhead; ● counts in a bar and records from
     it (pressed while it plays: records from the next beat). ■ / Space stop;
     the playhead goes back to where it started. Home = to the start.

   FIXING THE CHORD LINE (Phase 2, §5) — heard from the next note, also while
   the song plays (D15); every change is one Undo (⌘Z ⇧⌘Z, ↶ ↷):
     • DRAG THE LINE between two chords: the change moves (F from bar 2, beat 2
       to beat 1 — the rhythm stays the bar's). It snaps to the grid (finer as
       you zoom in; Alt/Option: no snap) and to the new chord's own notes
     • DRAG A CHORD: it moves, with the strikes it sounds; what it lands on is
       cut. On a touch screen, tap it first (a finger on an unselected chord
       scrolls, so a scroll never moves a chord)
     • DRAG A FREE EDGE (one with a gap beside it): longer or shorter
     • TAP A CHORD: selected, and its POP-UP opens under the panel: the song's
       pads as chips (with the pop-up open a pad you play does the same), the
       six changes and the inversions; its rhythm (Change… = the pad's Rhythm
       window; As played; Apply to the whole track); Hear it · Split here ·
       Join with the chord before · Delete (its time becomes silence, D16)
     • ✂ then tap a chord: split there. Delete / Backspace removes the chord
       selected; Esc lets go. − and + (or ⌘/Ctrl + scroll, or pinch) zoom

   THE BEAT LANE (Phase 3, §7.2 — the Studio's loop blocks): ▦ in its head
   brings a beat in from Ostinato Builder (beat.js) at the playhead's bar.
   Each block shows its title, a notch at every pass and its hits as dots.
   The same gestures as chords: drag it to move it (snaps to bars, to beats
   zoomed in); pull its right end for more passes or fewer (a part pass is
   fine); pull its left end to start it later in the pass; the line between
   two blocks side by side moves where one hands over to the next; ✂ splits;
   tap it for its pop-up (passes, Split here, Delete).
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC;
  const C = VC.chords, R = VC.rhythm, PL = VC.player, SG = VC.song;
  const $ = id => document.getElementById(id);
  const esc = C.escapeHtml;
  const EPS = 1e-6;
  const near = (a, b) => Math.abs(a - b) < 1e-4;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const panel = $('song-panel'), side = $('sp-side'), scroller = $('sp-scroll'), canvas = $('sp-canvas');
  const tools = $('sp-tools'), pop = $('sp-pop'), tag = $('sp-tag');
  let shown = false;
  const ZOOM_MIN = 1.5, ZOOM_MAX = 32, ZOOM_STEP = 1.5;
  let cellPx = 7.5;                      // a sixteenth, in pixels
  let drawnBars = 0, origin = 0, drawnOnce = false;
  let sel = null;                        // the chord selected: { ti, b (where it starts: found again by that), at (where it was tapped) }
  let cutMode = false;                   // ✂: the next tap on a chord splits it there
  let drag = null;                       // a finger or the mouse, pressed in the lanes (see pointerdown)
  let pinch = null;
  const fingers = new Map();
  /* Phase 5: what else can be picked (one at a time, with the chord or block selected above): a strike, a track's
     settings, a stretch of bars on the ruler — and the bars copied */
  let selStrike = null;                  // { ti, b }
  let trackPop = null;                   // a track's index: its settings in the pop-up
  let beatPop = false;                   // the beat's Mute · Volume · Add a beat… in the pop-up (phones: D12, the user 2026-12-07)
  let range = null;                      // { a, z } in bars (z after the last)
  let clip = null;                       // bars copied: { len, …, bars }
  let lastTap = null;                    // for a double-tap on an as-played chord (a new strike)
  const LANE_KEY = 'virtual_chordophone_song_lane_v1';

  const song = () => SG.song();
  const meter = () => R.meterOf(song().board.meter);
  const beatPx = () => meter().per * cellPx;
  const X = b => (b - origin) * beatPx();
  const toast = m => VC.app.toast(m);
  const setHtml = (el, h) => { if (el._h !== h) { el.innerHTML = h; el._h = h; } };

  function barBeat(b) {
    const m = meter();
    const bar = Math.floor(b / m.beats + EPS);
    const beat = Math.floor(b - bar * m.beats + EPS);
    return (bar + 1) + '.' + (beat + 1);
  }
  /* "bar 2, beat 1 &" — counted as a class counts it (1 e & a; 1 & a in compound time), to the nearest sixteenth */
  const SAY = { 4: ['', ' e', ' &', ' a'], 2: ['', ' &'], 6: ['', '', ' &', '', ' a', ''], 8: ['', '', ' e', '', ' &', '', ' a', ''] };
  function where(b) {
    const m = meter();
    const c = Math.round(b * m.per);
    const bar = Math.floor(c / m.barCells), inBar = c - bar * m.barCells;
    const beat = Math.floor(inBar / m.per), sub = inBar - beat * m.per;
    const say = (SAY[m.per] || [])[sub];
    return 'bar ' + (bar + 1) + ', beat ' + (beat + 1) + (sub ? (say || ' +') : '');
  }

  /* ================= THE GRID: what a drag snaps to ================= */
  /* the finest of beat, 8th, 16th (thirds of the beat in compound time) the zoom spreads 14 px apart — a bar when
     even beats are cramped (the Studio's snapGrid) */
  function gridStep() {
    const m = meter(), bp = beatPx();
    if (bp < 7) return m.beats;
    const divs = m.compound ? [1, 1 / 3, 1 / 6] : [1, 1 / 2, 1 / 4, 1 / 8].filter(d => Math.abs(d * m.per - Math.round(d * m.per)) < 1e-9 && d * m.per >= 1);
    let s = 1;
    divs.forEach(d => { if (d * bp >= 14) s = d; });
    return s;
  }
  const NOTE = { 1: '16th', 2: '8th', 3: 'dotted 8th', 4: 'quarter', 6: 'dotted quarter', 8: 'half', 12: 'dotted half', 16: 'whole' };
  function gridName() {
    const m = meter(), s = gridStep();
    if (near(s, m.beats) && s > 1) return 'bar';
    return NOTE[Math.round(s * m.per)] || 'beat';
  }
  /* where a chord starts can catch on its own notes, so a change rarely lands mid-note (§5.1) */
  function noteStarts(tr, r, around) {
    const m = meter(), out = [];
    if (r.play.strikes) { tr.strikes.forEach(s => { if (Math.abs(s.b - around) < m.beats) out.push(s.b); }); return out; }
    const p = R.pattern(r.play.rhythm, m, Math.max(1, C.midis(r.chord.spec, r.chord.voice, song().board.key).length));
    if (p.held || p.empty) return out;
    const c0 = Math.floor((around - m.beats) * m.per), c1 = Math.ceil((around + m.beats) * m.per);
    for (let c = c0; c <= c1; c++) if (p.byCell.get(((c % m.barCells) + m.barCells) % m.barCells)) out.push(c / m.per);
    return out;
  }
  function snapB(b, free, starts) {
    if (free) return Math.round(b * 96) / 96;
    const s = gridStep();
    let best = Math.round(b / s) * s;
    if (starts && starts.length) {
      const pull = 9 / beatPx();                         // 9 px
      let d = Infinity;
      starts.forEach(x => { const dd = Math.abs(x - b); if (dd < pull && dd < d) { d = dd; best = x; } });
    }
    return best;
  }

  /* ================= DRAWING ================= */
  const STRIP = { X: 'var(--sp-hit)', O: 'var(--sp-ring)', R: 'transparent' };
  /* a Hold's rhythm as lights, one bar wide, repeating — placed so its bar lines are the song's */
  function stripStyle(r, ms) {
    const m = meter();
    const p = R.pattern(r.play.rhythm, m, ms.length);
    if (p.empty) return '';
    if (p.held) return 'background:var(--sp-ring);box-shadow:inset 2px 0 0 var(--sp-hit)';
    const st = R.stripOf(p);
    const stops = [];
    for (let i = 0; i < st.length; i++) {
      const a = i * cellPx, z = (i + 1) * cellPx;
      if (st[i] === 'X') stops.push('rgba(0,0,0,.55) ' + a + 'px ' + (a + 1) + 'px', STRIP.X + ' ' + (a + 1) + 'px ' + z + 'px');
      else stops.push(STRIP[st[i]] + ' ' + a + 'px ' + z + 'px');
    }
    const off = ((r.b * m.per) % m.barCells + m.barCells) % m.barCells * cellPx;
    return 'background-image:linear-gradient(90deg,' + stops.join(',') + ');background-size:' + (m.barCells * cellPx) + 'px 100%;background-position:' + (-off) + 'px 0';
  }
  function regionHtml(r, tr, cls, i) {
    const sg = song();
    const d = C.describe(r.chord.spec, r.chord.voice, sg.board.key);
    const w = Math.max(2, (r.d == null ? 0.25 : r.d) * beatPx());
    let strip = '';
    if (r.notes && i != null) {                                     // WRITTEN OUT (Phase 6): its own notes, small
      const ins = r.notes.filter(n => n.b >= r.b - EPS && n.b < r.b + r.d - EPS);
      const ms = ins.map(n => n.m), lo = Math.min.apply(null, ms.concat([60])), hi = Math.max.apply(null, ms.concat([lo + 1]));
      strip = '<span class="sp-strip notes">' + ins.map(n => '<i style="left:' + ((n.b - r.b) * beatPx()) + 'px;width:' + Math.max(2, n.d * beatPx() - 1) + 'px;bottom:' + Math.round((n.m - lo) / Math.max(1, hi - lo) * 80) + '%"></i>').join('') + '</span>';
    } else if (r.play.strikes && i != null) strip = '<span class="sp-strip played"></span>';   // its strikes: the lane's ticks (Phase 5)
    else if (r.play.strikes) {
      const e = r.b + (r.d == null ? 1e9 : r.d);
      strip = '<span class="sp-strip ticks">' + tr.strikes.filter(s => s.b >= r.b - EPS && s.b < e - EPS).map(s =>
        '<i style="left:' + ((s.b - r.b) * beatPx()) + 'px;width:' + Math.max(3, (s.d == null ? 0.25 : s.d) * beatPx()) + 'px"></i>').join('') + '</span>';
    } else {
      strip = '<span class="sp-strip" style="' + stripStyle(r, C.midis(r.chord.spec, r.chord.voice, sg.board.key)) + '"></span>';
    }
    return '<div class="sp-reg' + (r.tie ? ' tie' : '') + (cls ? ' ' + cls : '') + (d.inScale ? '' : ' outside') + '"' + (i != null ? ' data-i="' + i + '"' : '') +
      ' style="left:' + X(r.b) + 'px;width:' + w + 'px;--c:' + d.color + '" title="' + esc(d.letter + ' — ' + where(r.b) + (r.play.strikes ? ', as played' : ', ' + R.describe(r.play.rhythm, meter()).title)) + '">' +
      '<span class="sp-cn">' + C.labelHTML(d.letter) + (r.notes ? '<sup class="sp-pen" title="Written out: it keeps its own notes">✎</sup>' : '') + '</span>' + strip + '</div>';
  }
  function laneHtml(tr, ti) {
    const tk = SG.recording() && ti === SG.armed() ? SG.take() : null;
    const regs = tr.regions, key = song().board.key;
    let h = '';
    h += regs.map((r, i) => regionHtml(r, tr, (tk && r.b + r.d > tk.from - EPS ? 'under' : '') + (sel && sel.ti === ti && near(sel.b, r.b) && !tk ? ' sel' : ''), i)).join('');
    // THE STRIKES (Phase 5, §5.4): ticks with a tail for their length — strong where an as-played chord sounds them,
    // faint where none does (so dragging a line back brings them back); drag one, double-tap a chord to add one
    const inStrikeReg = s => regs.some(r => r.play.strikes && !r.notes && s.b >= r.b - EPS && s.b < r.b + r.d - EPS);
    h += tr.strikes.map((s, k) => '<i class="sp-tick' + (inStrikeReg(s) ? '' : ' ghost') + (selStrike && selStrike.ti === ti && near(selStrike.b, s.b) ? ' sel' : '') + '" data-s="' + k + '" style="left:' + X(s.b) + 'px;width:' + Math.max(3, s.d * beatPx()) + 'px"></i>').join('');
    if (tk) {
      const ttr = { strikes: tk.strikes };
      h += tk.regions.map(r => regionHtml(r, ttr, 'rec' + (r === tk.open ? ' open' : ''))).join('');
      return h;
    }
    // the chord before, ringing on until the new one's first note
    const tails = (SG.render()[ti] || {}).tails || [];
    regs.forEach((r, i) => {
      const t = tails[i];
      if (t == null) return;
      const pd = C.describe(regs[i - 1].chord.spec, regs[i - 1].chord.voice, key);
      h += '<i class="sp-tail" style="left:' + X(r.b) + 'px;width:' + Math.max(2, (t - r.b) * beatPx()) + 'px;--c:' + pd.color + '"></i>';
    });
    if (SG.readOnly()) return h;                                   // kept as it came: nothing to drag
    // what can be dragged: the line between two chords; an edge with a gap beside it
    regs.forEach((r, i) => {
      const pv = regs[i - 1], nx = regs[i + 1];
      const ew = Math.max(4, Math.min(12, r.d * beatPx() / 3));
      if (pv && near(pv.b + pv.d, r.b)) {
        h += '<i class="sp-cl' + (drag && drag.live && drag.kind === 'line' && drag.ti === ti && drag.j === i ? ' on' : '') + '" data-j="' + i + '" style="left:' + X(r.b) + 'px" title="Drag to move the change"></i>';
      } else h += '<i class="sp-edge l" data-i="' + i + '" style="left:' + X(r.b) + 'px;width:' + ew + 'px" title="Drag to make it start sooner or later"></i>';
      if (!(nx && near(r.b + r.d, nx.b))) h += '<i class="sp-edge r" data-i="' + i + '" style="left:' + (X(r.b + r.d) - ew) + 'px;width:' + ew + 'px" title="Drag to make it longer or shorter"></i>';
    });
    return h;
  }
  /* a pass of a beat as small dots, a row an instrument (an SVG one pass wide, repeated along the block) */
  const hitsCache = new Map();
  function hitsBg(pat) {
    const w = Math.max(1, pat.beats * beatPx()), key = pat.title + '|' + pat.beats + '|' + pat.hits.length + '|' + w;
    if (hitsCache.has(key)) return hitsCache.get(key);
    const insts = [];
    pat.hits.forEach(x => { if (insts.indexOf(x.i) === -1 && insts.length < 5) insts.push(x.i); });
    const h = 12, rh = h / Math.max(1, insts.length);
    let dots = '';
    pat.hits.forEach(x => {
      const r = insts.indexOf(x.i);
      if (r !== -1) dots += '<circle cx="' + (x.b * beatPx() + 1.5).toFixed(1) + '" cy="' + (h - r * rh - rh / 2).toFixed(1) + '" r="1.4"/>';
    });
    const url = "url('data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w.toFixed(1) + '" height="' + h + '" fill="#fff" fill-opacity=".8">' + dots + '</svg>') + "')";   // single quotes: it sits in a style="" attribute
    if (hitsCache.size > 60) hitsCache.clear();
    hitsCache.set(key, url);
    return url;
  }
  function beatHtml() {
    const sg = song(), bl = sg.beat.blocks, rec = SG.recording();
    let h = bl.map((k, i) => {
      const pat = sg.pats[k.pat];
      if (!pat) return '';
      const pass = pat.beats * beatPx(), off = -k.o * beatPx();
      const isSel = !rec && sel && sel.ti === 'beat' && near(sel.b, k.b);
      return '<div class="sp-blk' + (isSel ? ' sel' : '') + '" data-i="' + i + '" style="left:' + X(k.b) + 'px;width:' + (k.d * beatPx()) + 'px;--pass:' + pass + 'px;background-position:' + off + 'px 0" title="' + esc(pat.title + ' — ' + where(k.b) + ' to ' + where(k.b + k.d)) + '">' +
        '<i class="sp-hits" style="background-image:' + hitsBg(pat) + ';background-size:' + pass + 'px 12px;background-position:' + off + 'px 0"></i><span>' + esc(pat.title) + '</span></div>';
    }).join('');
    if (rec || SG.readOnly()) return h;
    // what can be dragged: where one beat hands over to the next; an end with a gap beside it
    bl.forEach((k, i) => {
      const pv = bl[i - 1], nx = bl[i + 1];
      const ew = Math.max(4, Math.min(12, k.d * beatPx() / 3));
      if (pv && near(pv.b + pv.d, k.b)) h += '<i class="sp-cl' + (drag && drag.live && drag.kind === 'line' && drag.ti === 'beat' && drag.j === i ? ' on' : '') + '" data-j="' + i + '" style="left:' + X(k.b) + 'px" title="Drag to move where one beat hands over to the next"></i>';
      else h += '<i class="sp-edge l" data-i="' + i + '" style="left:' + X(k.b) + 'px;width:' + ew + 'px" title="Drag to start it later or sooner in the pass"></i>';
      if (!(nx && near(k.b + k.d, nx.b))) h += '<i class="sp-edge r" data-i="' + i + '" style="left:' + (X(k.b + k.d) - ew) + 'px;width:' + ew + 'px" title="Drag for more passes, or fewer"></i>';
    });
    return h;
  }
  const ICON = {
    undo: '<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
    redo: '<svg viewBox="0 0 24 24"><path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg>',
    zout: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    zin: '<svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg>',
    fit: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    beat: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>',
    cut: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    quant: '<svg viewBox="0 0 24 24"><path d="M4 20V4M10 20V4M16 20V4M22 20V4" opacity=".45"/><path d="M4 9h3M10 14h3M16 7h3"/></svg>',
    paste: '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>'
  };
  const hasStrikes = () => !!song() && song().tracks.some(t => t.strikes.length || t.regions.some(r => !r.tie && !r.notes && !r.play.strikes && r.play.rhythm && r.play.rhythm.kind === 'held'));   // (Rings too: D2)
  /* A CHORD LANE'S HEIGHT: shorter as tracks come (the pads keep their room), or what the grip was set to on this device */
  function storedLane() { try { const v = +localStorage.getItem(LANE_KEY); return v >= 30 && v <= 160 ? v : 0; } catch (e) { return 0; } }
  /* the tallest a lane may be: the whole panel at most about half the window, so the pads always keep their room (#33: the
     grip's height was per lane and never capped, so four tall tracks pushed the pads off the screen) */
  const laneCap = n => Math.max(30, Math.floor((innerHeight * 0.5 - 22 - 38 - 40) / Math.max(1, n)));
  function laneHeight(n) {
    const st = storedLane();
    if (st) return Math.min(st, laneCap(n));
    const small = innerWidth <= 720;
    return n <= 1 ? (small ? 58 : 64) : n === 2 ? (small ? 50 : 60) : n === 3 ? (small ? 42 : 52) : (small ? 38 : 46);
  }
  const barSpan = () => (range ? (range.z - range.a > 1 ? (range.a + 1) + '–' + range.z : String(range.a + 1)) : '');
  /* A TRACK'S HEAD (Phase 5, §8 — the VK's, narrower): its number (tap = arm it; the armed one again = its settings),
     its sound, M · S · volume · the bin. Narrow screens show the number only: its settings come up in the pop-up. */
  const BIN = '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
  function trackHead(tr, ti) {
    const on = ti === SG.armed(), n = ti + 1, snd = VC.app.soundName(tr.sound);
    return '<div class="sp-head sp-h-track' + (tr.muted ? ' muted' : '') + (on ? ' armed' : '') + '" data-ti="' + ti + '">' +
      '<button type="button" class="sp-num' + (on ? ' armed' : '') + '" data-arm="' + ti + '" aria-pressed="' + on + '" title="' + (on ? 'Track ' + n + ' is armed: what you play goes here. Tap for its settings' : 'Tap to arm track ' + n + ': what you play goes here') + '">' + n + '</button>' +
      '<div class="sp-hcol"><select class="sp-snd" data-snd="' + ti + '" aria-label="Track ' + n + ' sound" title="' + esc(snd) + '">' + VC.app.soundGroups(tr.sound) + '</select>' +
        '<div class="sp-hrow"><button type="button" class="sp-m' + (tr.muted ? ' on' : '') + '" data-mute="' + ti + '" aria-pressed="' + tr.muted + '" title="Mute">M</button>' +
          '<button type="button" class="sp-m sp-s' + (tr.solo ? ' on' : '') + '" data-solo="' + ti + '" aria-pressed="' + tr.solo + '" title="Solo: only the tracks with S on play">S</button>' +
          '<input type="range" class="sp-vol" data-vol="' + ti + '" min="0" max="150" value="' + Math.round(tr.volume * 100) + '" aria-label="Track ' + n + ' volume" title="Volume">' +
          '<button type="button" class="sp-m sp-bin" data-bin="' + ti + '" title="' + (tr.regions.length || tr.strikes.length ? 'Clear this track' : 'Remove this track') + '"' + (SG.readOnly() ? ' disabled' : '') + '>' + BIN + '</button></div></div>' +
      '</div>';
  }
  function sideHtml() {
    const sg = song();
    const pat = sg.beat.blocks.length ? { title: VC.app.songBeatName() } : null;
    return '<div class="sp-corner"></div>' + sg.tracks.map(trackHead).join('') +
      '<div class="sp-head sp-h-beat' + (sg.beat.muted ? ' muted' : '') + '">' +
        '<button type="button" class="sp-num beat" id="sp-beat-pick" title="' + (narrow() ? 'The beat: Mute, Volume, Add a beat…' : 'Add a beat from Ostinato Builder — it goes in at the playhead’s bar') + '" aria-label="' + (narrow() ? 'The beat' : 'Add a beat') + '">' +
          '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg></button>' +
        '<span class="sp-name' + (pat ? '' : ' none') + '">' + esc(pat ? pat.title : 'No beat') + '</span>' +
        '<button type="button" class="sp-m' + (sg.beat.muted ? ' on' : '') + '" data-mute="beat" aria-pressed="' + sg.beat.muted + '" title="Mute the beat"' + (pat ? '' : ' disabled') + '>M</button>' +
        '<input type="range" class="sp-vol beat" data-vol="beat" min="0" max="150" value="' + Math.round(sg.beat.volume * 100) + '" aria-label="Beat volume" title="Volume"' + (pat ? '' : ' disabled') + '>' +
      '</div>';
  }
  function hintText() {
    if (SG.readOnly()) return 'This song came from someone else — Save my copy (top right) to change it';
    if (SG.recording()) return 'Recording — what you play goes on track ' + (SG.armed() + 1);
    if (range) return 'Bars ' + barSpan() + ' chosen · Copy, then put the playhead where they go and Paste';
    if (selStrike) return 'Drag the strike to move it · Delete takes it away';
    if (cutMode) return 'Tap a chord where it should split · Esc to stop';
    if (sel && sel.ti === 'beat') return 'Drag it to move it · pull its right end for more passes · its left end starts it later in the pass';
    if (sel) return 'Drag it to move it · its edges or the lines beside it to change where it starts and stops';
    return 'Tap a chord to change it · drag the line between two chords · drag along the bar numbers to choose bars';
  }
  function toolsHtml() {
    const rec = SG.recording();
    return '<button type="button" class="sp-ic" id="sp-undo" title="Undo (⌘Z)" aria-label="Undo"' + (SG.canUndo() && !rec ? '' : ' disabled') + '>' + ICON.undo + '</button>' +
      '<button type="button" class="sp-ic" id="sp-redo" title="Redo (⇧⌘Z)" aria-label="Redo"' + (SG.canRedo() && !rec ? '' : ' disabled') + '>' + ICON.redo + '</button>' +
      '<span class="sp-sep"></span>' +
      '<button type="button" class="sp-ic" id="sp-zout" title="Zoom out (−)" aria-label="Zoom out"' + (cellPx <= ZOOM_MIN + 1e-6 ? ' disabled' : '') + '>' + ICON.zout + '</button>' +
      '<button type="button" class="sp-ic" id="sp-zfit" title="The whole song" aria-label="Zoom to the whole song">' + ICON.fit + '</button>' +
      '<button type="button" class="sp-ic" id="sp-zin" title="Zoom in (+) — or ⌘/Ctrl + scroll, or pinch" aria-label="Zoom in"' + (cellPx >= ZOOM_MAX - 1e-6 ? ' disabled' : '') + '>' + ICON.zin + '</button>' +
      '<span class="sp-grid" title="A dragged chord snaps to this — zoom in for finer; hold Alt/Option for no snap">Snap <b>' + gridName() + '</b></span>' +
      '<span class="sp-sep"></span>' +
      '<button type="button" class="sp-ic sp-cut' + (cutMode ? ' on' : '') + '" id="sp-cut" aria-pressed="' + cutMode + '" title="Split: then tap a chord where it should split"' + (rec || SG.readOnly() ? ' disabled' : '') + '>' + ICON.cut + '<span>Split</span></button>' +
      '<button type="button" class="sp-ic sp-lbl" id="sp-quant" title="Quantize: strikes onto a rhythm"' + (rec || SG.readOnly() || !hasStrikes() ? ' disabled' : '') + '>' + ICON.quant + '<span>Quantize</span></button>' +
      '<button type="button" class="sp-ic sp-lbl" id="sp-add" title="Another track (up to ' + SG.MAX_TRACKS + ')"' + (rec || SG.readOnly() || song().tracks.length >= SG.MAX_TRACKS ? ' disabled' : '') + '>' + ICON.plus + '<span>Track</span></button>' +
      (clip ? '<button type="button" class="sp-ic sp-lbl sp-paste" id="sp-paste" title="Paste the ' + clip.bars + ' bar' + (clip.bars === 1 ? '' : 's') + ' copied at the playhead’s bar (⌘V)"' + (rec || SG.readOnly() ? ' disabled' : '') + '>' + ICON.paste + '<span>Paste ' + clip.bars + '</span></button>' : '') +
      '<span class="sp-hint">' + esc(hintText()) + '</span>';
  }
  function rulerHtml(bars) {
    const m = meter();
    let h = '';
    const first = Math.round(origin / m.beats);
    const every = beatPx() * m.beats < 26 ? (beatPx() * m.beats < 13 ? 4 : 2) : 1;    // zoomed far out: every 2nd or 4th number
    for (let i = 0; i < bars; i++) {
      const bar = first + i;
      if ((bar + 1) % every && bar + 1 !== 1 && bar >= 0) continue;
      h += '<span class="sp-bar' + (bar < 0 ? ' pre' : '') + '" style="left:' + X(bar * m.beats) + 'px">' + (bar + 1) + '</span>';
    }
    return h;
  }
  function barsNeeded(extra) {
    const m = meter(), sg = song();
    const tk = SG.take();
    // where it is playing counts too (#29: a long first take was drawn again every frame from bar 15, the ruler stopping at 16)
    const playAt = SG.playing() ? nowBeat() + 2 * m.beats : 0;
    const until = Math.min(SG.maxBeat() + m.beats, Math.max(SG.end(), sg.head, extra || 0, tk ? tk.from + m.beats : 0, playAt));
    const fill = Math.ceil((scroller.clientWidth || 0) / (m.barCells * cellPx)) + 1;
    return Math.max(16, fill, Math.ceil((until - origin) / m.beats - EPS) + 4);
  }
  function originNow() {
    const m = meter();
    let o = SG.start();
    const tk = SG.take();
    if (tk) {
      tk.regions.forEach(r => { o = Math.min(o, r.b); });
      tk.strikes.forEach(s => { o = Math.min(o, s.b); });
      o = Math.min(o, Math.floor(o / m.beats + EPS) * m.beats);
    }
    return o;
  }
  /* THE CANVAS'S PARTS are kept between renders, and each is drawn again only when what it shows changed (#34: before,
     every drag move and zoom step rebuilt the whole panel) */
  let skel = null;
  function skeleton(n) {
    if (skel && skel.n === n && skel.ruler.parentNode === canvas) return skel;
    canvas.innerHTML = '<div class="sp-ruler" id="sp-ruler"></div>' + Array.from({ length: n }, (_, ti) => '<div class="sp-lane" data-track="' + ti + '"></div>').join('') +
      '<div class="sp-lane sp-beatlane" data-track="beat"></div><div class="sp-range" hidden></div><div class="sp-head-line" id="sp-line"></div>';
    skel = { n, ruler: canvas.children[0], lanes: Array.from(canvas.querySelectorAll('.sp-lane:not(.sp-beatlane)')), beat: canvas.querySelector('.sp-beatlane'), range: canvas.querySelector('.sp-range') };
    return skel;
  }
  function render() {
    if (!shown || !song()) return;
    const was = origin;
    // while something is dragged the pick-up bar never goes away under it (#30: dragging a chord out of bar 0 jumped it a
    // bar to the right, as the view shifted under the pointer) — it may only come
    origin = drag && drag.live ? Math.min(was, originNow()) : originNow();
    const m = meter();
    const bars = barsNeeded();
    drawnBars = bars;
    const sg = song();
    if (sel && selIndex() < 0 && !(drag && drag.live)) { sel = null; }   // Undo took it away
    if (selStrike && strikeIndex() < 0 && !(drag && drag.live)) selStrike = null;
    if (trackPop != null && !sg.tracks[trackPop]) trackPop = null;
    if (sliding !== 'side') setHtml(side, sideHtml());           // (#35: never under a volume slider being dragged)
    setHtml(tools, toolsHtml());
    canvas.style.width = (bars * m.barCells * cellPx) + 'px';
    canvas.style.setProperty('--bar-px', (m.barCells * cellPx) + 'px');
    canvas.style.setProperty('--beat-px', beatPx() + 'px');
    const n = sg.tracks.length;
    panel.style.setProperty('--sp-lane', laneHeight(n) + 'px');
    side.style.gridTemplateRows = canvas.style.gridTemplateRows = 'var(--sp-ruler) repeat(' + n + ', var(--sp-lane)) var(--sp-beat)';
    if (range && SG.recording()) range = null;
    const k = skeleton(n);
    k.ruler.className = 'sp-ruler' + (range ? ' ranging' : '');
    setHtml(k.ruler, rulerHtml(bars));
    sg.tracks.forEach((tr, ti) => { const el = k.lanes[ti]; el.className = 'sp-lane' + (ti === SG.armed() ? ' armed' : '') + (tr.muted ? ' muted' : ''); setHtml(el, laneHtml(tr, ti)); });
    k.beat.className = 'sp-lane sp-beatlane' + (sg.beat.muted ? ' muted' : '');
    setHtml(k.beat, beatHtml());
    k.range.hidden = !range;
    if (range) { k.range.style.left = X(range.a * m.beats) + 'px'; k.range.style.width = ((range.z - range.a) * m.beats * beatPx()) + 'px'; }
    if (drawnOnce && !near(was, origin)) scroller.scrollLeft += (was - origin) * beatPx();   // a pick-up bar came or went: the view stays put
    drawnOnce = true;
    canvas.classList.toggle('recording', SG.recording());
    canvas.classList.toggle('cutting', cutMode);
    renderSlim();
    renderPop();
    tick(true);
  }
  let renderQueued = false;
  function soon() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(() => { renderQueued = false; render(); });
  }
  SG.onChange(() => { if (shown) soon(); });

  /* ================= PRESENT (Phase 7, §11.3): THE SLIM CHORD LINE =================
     In Present the bars and the panel hide; what stays is the pads, the Play pill, and this: one lane (the track
     with the most chord changes — the one that says the most about what is coming) moving under a still playhead,
     and the next chord coming, counted down. */
  const slim = $('sp-slim'), slimStrip = $('slim-strip'), slimNext = $('slim-next');
  const SLIM_PX = 36;                                            // a beat
  const presenting = () => document.body.classList.contains('present');
  function slimTrack() {
    let best = -1, n = 0;
    song().tracks.forEach((t, i) => { if (t.regions.length > n) { n = t.regions.length; best = i; } });
    return best;
  }
  function renderSlim() {
    const on = shown && presenting() && !!song();
    if (slim) slim.hidden = !on;
    if (!on) return;
    const ti = slimTrack(), regs = ti >= 0 ? song().tracks[ti].regions : [], m = meter();
    slimStrip.style.setProperty('--bar', (m.beats * SLIM_PX) + 'px');
    slimStrip.style.width = (Math.max(SG.end(), 1) * SLIM_PX + 4000) + 'px';
    setHtml(slimStrip, regs.map(r => {
      const d = C.describe(r.chord.spec, r.chord.voice, song().board.key);
      return '<div class="slim-reg' + (r.tie ? ' tie' : '') + '" style="left:' + (r.b * SLIM_PX) + 'px;width:' + Math.max(4, r.d * SLIM_PX - 2) + 'px;--c:' + d.color + '"><b>' + C.labelHTML(d.letter) + '</b></div>';
    }).join(''));
  }
  function tickSlim(b) {
    if (!slim || slim.hidden) return;
    const w = slim.querySelector('.slim-lane').clientWidth;
    slimStrip.style.transform = 'translateX(' + Math.round(w * 0.3 - b * SLIM_PX) + 'px)';
    const ti = slimTrack(), regs = ti >= 0 ? song().tracks[ti].regions : [];
    const now = regs.find(r => b >= r.b - EPS && b < r.b + r.d - EPS);
    const nx = regs.find(r => r.b > b + 1e-3 && !(now && near(now.b + now.d, r.b) && sameName(now, r)));
    const m = meter(), bar = Math.floor(b / m.beats + EPS) + 1;
    const html = nx                                                // (a nit: it named the bar playing, not the bar the next chord comes in)
      ? '<span class="k">Next · bar ' + (Math.floor(nx.b / m.beats + EPS) + 1) + '</span><b style="--c:' + C.describe(nx.chord.spec, nx.chord.voice, song().board.key).color + '">' + C.labelHTML(C.describe(nx.chord.spec, nx.chord.voice, song().board.key).letter) + '</b><small>' + countIn(nx.b - b) + '</small>'
      : '<span class="k">Bar ' + bar + '</span><b class="end">' + (regs.length && b >= regs[regs.length - 1].b + regs[regs.length - 1].d - EPS ? 'The end' : '–') + '</b><small></small>';
    setHtml(slimNext, html);
  }
  const sameName = (a, b) => C.describe(a.chord.spec, a.chord.voice, 0).letter === C.describe(b.chord.spec, b.chord.voice, 0).letter;
  function countIn(beats) {
    const n = Math.ceil(beats - 1e-3);
    return n <= 1 ? 'now' : 'in ' + n + ' beats';
  }

  /* ================= EVERY FRAME: the playhead, the take as it grows, the display ================= */
  function nowBeat() {
    const pos = PL.position();
    if (SG.playing() && pos.running && pos.song) return pos.beats;
    return song() ? song().head : 0;
  }
  function tick(once) {
    if (shown && song()) {
      const b = nowBeat();
      const line = $('sp-line');
      const x = X(b);
      if (line) line.style.transform = 'translateX(' + Math.max(0, x) + 'px)';
      if (SG.playing()) {
        const vw = scroller.clientWidth;
        if (!drag && !pinch && (x > scroller.scrollLeft + vw - 40 || x < scroller.scrollLeft)) scroller.scrollLeft = Math.max(0, x - 40);   // pages along (the VK's follow)
        if (b - origin > (drawnBars - 2) * meter().beats) soon();
        const tk = SG.take();
        if (tk && tk.open) {                                       // the chord being recorded grows with the music
          const el = canvas.querySelector('.sp-reg.open');
          if (el) el.style.width = Math.max(2, (b - tk.open.b) * beatPx()) + 'px';
        }
      }
      tickSlim(b);
      const lcd = $('lcd-bar');
      if (lcd) lcd.textContent = barBeat(Math.max(b, origin));
      const k = $('lcd-bar-k');
      if (k) {
        const st = SG.recording() ? 'rec' : SG.playing() ? 'play' : '';
        if (k.dataset.st !== st) { k.dataset.st = st; k.textContent = st === 'rec' ? '● Rec' : st === 'play' ? '▶ Play' : 'Bar'; }
      }
    }
    if (!once) requestAnimationFrame(() => tick());
  }
  requestAnimationFrame(() => tick());

  /* ================= THE TRANSPORT ================= */
  async function playSong(rec) {
    const sg = song();
    if (!sg || PL.playing()) return;
    const s = SG.start(), e = SG.end();
    let from = sg.head;
    if (!rec) {
      if (e <= s + EPS) { toast('Nothing to play yet — press ● to record'); return; }
      if (from >= e - EPS || from < s) from = s;               // past the end: from the start
    }
    if (rec) { cancelDrag(); setCut(false); deselect(); }
    if (rec && VC.app.prefsRaw().mono === false) toast('One chord at a time is on while recording');
    SG.stopHear();
    PL.releaseAll();                                           // a Hold that was going would have no start in the take
    SG.play(from, rec);
    const ok = await PL.play({ song: true, from, rec, count: rec ? VC.app.prefsRaw().countIn !== false : false, beat: sg.beat.blocks.length > 0 && !sg.beat.muted });
    if (!ok) SG.stopPlay();
    sync();
    render();
  }
  function stopSong() {
    if (!SG.playing()) { PL.stop(); PL.letGo(); sync(); return; }
    const rec = SG.recording();
    const at = PL.beatAt(PL.now());
    VC.app.releaseHolds();                                     // the Holds let go first: their chords end here
    if (rec) {
      const kept = SG.endTake(at == null ? song().head : at);
      if (!kept) toast('Nothing was played — the take is not kept');
      else toast('Recorded · Undo (⌘Z) takes it back');
    }
    SG.stopPlay();
    PL.stop();
    PL.releaseAll();
    PL.letGo();
    sync();
    render();
  }
  /* ● while the song plays: recording from the next beat (no count-in) */
  function punchIn() {
    const at = PL.beatAt(PL.now());
    if (at == null || !SG.playing() || SG.recording()) return;
    cancelDrag(); setCut(false); deselect();
    SG.punchIn(Math.ceil(at - EPS));
    if (PL.songOn) PL.songOn.rec = true;
    sync();
    render();
  }
  function togglePlay() { if (VC.songNotes && VC.songNotes.isOpen()) return; if (PL.playing() || SG.playing()) stopSong(); else playSong(false); }
  function toggleRec() {
    if (VC.songNotes && VC.songNotes.isOpen()) return;
    if (!SG.recording() && SG.readOnly()) { toast('This song came from someone else — Save my copy (top right) to change it'); return; }
    if (SG.recording()) stopSong();
    else if (SG.playing()) punchIn();
    else if (!PL.playing()) playSong(true);
  }
  function rewind() {
    if (SG.recording()) return;
    const sg = song();
    if (!sg) return;
    const wasPlaying = SG.playing();
    if (wasPlaying) stopSong();
    sg.head = SG.start();
    SG.changed();
    scroller.scrollLeft = 0;
    if (wasPlaying) playSong(false);
  }
  function sync() {
    const rec = SG.recording();
    document.body.classList.toggle('song-rec', rec);
    const rb = $('rec-btn');
    if (rb) { rb.setAttribute('aria-pressed', rec ? 'true' : 'false'); rb.title = rec ? 'Stop recording (Space)' : SG.playing() ? 'Record from here' : 'Record (a bar of count-in, then what you play goes on track 1)'; }
    VC.app.transportChanged();
  }
  function ended() { if (SG.playing() && !SG.recording()) stopSong(); }
  function setHead(b) {
    const was = SG.playing();
    if (was) stopSong();
    song().head = b;
    SG.changed();
    if (was) playSong(false);
  }

  /* ================= THE CHORD (OR BEAT BLOCK) SELECTED, AND ITS POP-UP (§5.3, §7.2) ================= */
  /* sel.ti: a chord track's index, or 'beat' — whose list is its blocks */
  const listOf = ti => { const sg = song(); if (!sg) return null; if (ti === 'beat') return sg.beat.blocks; return sg.tracks[ti] ? sg.tracks[ti].regions : null; };
  const opsOf = ti => (ti === 'beat' ? SG.beatOps : SG.ops);
  function selIndex() {
    if (!sel || !song()) return -1;
    const list = listOf(sel.ti);
    return list ? list.findIndex(r => near(r.b, sel.b)) : -1;
  }
  const selRegion = () => { const i = selIndex(); return i < 0 ? null : listOf(sel.ti)[i]; };
  function select(ti, i, at) {
    const r = (listOf(ti) || [])[i];
    if (!r) return;
    clearPicks();
    sel = { ti, b: r.b, at: at == null ? null : at };
    pop.hidden = false;
    render();
  }
  function deselect() {
    SG.stopHear();
    if (!sel && !selStrike && trackPop == null && !range && !beatPop && pop.hidden) return;
    clearPicks();
    pop.hidden = true;
    if (shown) soon();
  }
  const rhythmOrPad = r => (r.play.strikes ? VC.app.padRhythm(r.from) || R.defaultRhythm(meter()) : r.play.rhythm);
  /* where Split here splits: where it was tapped (on the grid — a beat block's: bars, or beats zoomed in), else its middle */
  function splitPoint(r, at, ti) {
    const m = meter(), c = 1 / m.per;
    const ok = b => b != null && b >= r.b + c - EPS && b <= r.b + r.d - c + EPS;
    const sn = b => (ti === 'beat' ? snapBlock(b, false) : snapB(b, false, null));
    let b = at == null ? null : sn(at);
    if (!ok(b)) b = sn(r.b + r.d / 2);
    if (!ok(b)) b = snapB(r.b + r.d / 2, false, null);
    if (!ok(b)) b = Math.round((r.b + r.d / 2) * m.per) / m.per;
    return ok(b) ? b : null;
  }
  function popHtml(tr, r, i) {
    const info = VC.app.lineInfo(r.chord, r.from);
    if (!info) return '';
    const m = meter(), d = info.d;
    const played = !!r.play.strikes;
    const n = SG.strikesIn(tr, r).length;
    const ms = C.midis(r.chord.spec, r.chord.voice, song().board.key);
    const sp = splitPoint(r, sel.at, sel.ti);
    let h = '<div class="spp-head" style="--c:' + d.color + '"><span class="spp-name">' + C.labelHTML(d.letter) + '</span>' +
      '<span class="spp-where"><span class="spp-roman">' + C.labelHTML(d.roman) + '</span> ' + esc(where(r.b)) + ' → ' + esc(where(r.b + r.d)) + '</span><span class="tb-spacer"></span>' +
      '<button type="button" class="btn small hear-btn" data-act="hear" title="Hear this chord on its own (two bars at most)"' + (SG.playing() ? ' disabled' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="none"/></svg> Hear it</button>' +
      '<button type="button" class="tb-btn small icon-btn" data-act="close" aria-label="Close (Esc)">' + ICON.x + '</button></div>';
    h += '<div class="spp-row"><span class="spp-k">Chord</span><div class="spp-chips">' + info.pads.map(p =>
      '<button type="button" class="kchip spp-pad' + (p.on ? ' on' : '') + '" data-pad="' + esc(p.id) + '" style="--kc:' + p.color + '" title="' + esc(p.letter + ' · ' + p.roman) + ' — or play its pad">' + C.labelHTML(p.letter) + '</button>').join('') + '</div></div>';
    h += '<div class="spp-row spp-mods"><span class="spp-k">Change</span><div class="spp-chips">' + info.mods.map(x =>
      '<button type="button" class="chip' + (x.on ? ' on' : '') + '" data-mod="' + x.id + '" aria-pressed="' + x.on + '" title="' + esc(x.does) + '">' + esc(x.label) + '</button>').join('') + '</div></div>';
    if (!info.voice) h += '<div class="spp-row spp-invs"><span class="spp-k">Inversion</span><div class="spp-chips">' + info.invs.map(x =>
      '<button type="button" class="chip inv' + (x.on ? ' on' : '') + '" data-inv="' + x.id + '" aria-pressed="' + x.on + '" title="Inversion: ' + esc(x.name) + '">' + esc(x.name) + '</button>').join('') + '</div></div>';
    if (r.notes) h += '<div class="spp-row"><span class="spp-k">Notes</span><span class="spp-rname">✎ Written out · ' + r.notes.filter(x => x.b >= r.b - EPS && x.b < r.b + r.d - EPS).length + ' notes</span><span class="tb-spacer"></span>' +
      '<button type="button" class="btn small" data-act="unwrite" title="Its own notes go: it plays its chord and rhythm again">Back to the chord</button>' +
      '<button type="button" class="btn small primary" data-act="notes" title="The Notes view (double-tap the chord)">Notes…</button></div>';
    else h += '<div class="spp-row"><span class="spp-k">Rhythm</span>' +
      (played ? '<span class="spp-rname">As played · ' + n + ' strike' + (n === 1 ? '' : 's') + '</span>'
        : '<span class="spp-well" style="--c:' + d.color + '">' + VC.app.miniStrip(r.play.rhythm, Math.max(1, ms.length)) + '</span><span class="spp-rname">' + esc(R.describe(r.play.rhythm, m).title) + '</span>') +
      '<span class="tb-spacer"></span>' +
      (n || played ? '<button type="button" class="chip spp-played' + (played ? ' on' : '') + '" data-act="played" aria-pressed="' + played + '" title="' + (played ? 'Tap for a rhythm instead' : 'The strikes you played under it') + '">As played</button>' : '') +
      '<button type="button" class="btn small" data-act="rhythm" title="The Rhythm window, for this chord">Change…</button></div>';
    h += '<div class="spp-acts">' +
      (r.notes ? '' : '<button type="button" class="btn small" data-act="notes" title="' + (played ? 'Change single notes (a double-tap on this chord adds a strike)' : 'Change single notes (double-tap the chord)') + '">♪ Notes…</button>') +
      (r.notes ? '' : played ? '<button type="button" class="btn small" data-act="quant-this"' + (n ? '' : ' disabled') + ' title="Its strikes onto a rhythm">' + ICON.quant + 'Quantize…</button>'
        : '<button type="button" class="btn small" data-act="writeout" title="Its rhythm becomes strikes you can move one by one">Write it out as strikes</button>') +
      '<button type="button" class="btn small" data-act="split"' + (sp == null ? ' disabled' : ' title="Splits it at ' + esc(where(sp)) + '"') + '>' + ICON.cut + 'Split here</button>' +
      '<button type="button" class="btn small" data-act="join"' + (i > 0 ? '' : ' disabled') + ' title="The chord before takes this one’s time">Join with the chord before</button>' +
      '<span class="tb-spacer"></span>' +
      '<button type="button" class="btn small spp-del" data-act="delete" title="Its time becomes silence (Delete)">Delete</button></div>';
    return h;
  }
  /* a beat block's pop-up: what it is, where, how many passes; Split here · Delete */
  /* a count of passes or bars: 1½, 2¼, 1⅓ … and, for any other part, two decimals (#39: it read "+") */
  const FR = [[1 / 2, '½'], [1 / 4, '¼'], [3 / 4, '¾'], [1 / 3, '⅓'], [2 / 3, '⅔'], [1 / 8, '⅛'], [3 / 8, '⅜'], [5 / 8, '⅝'], [7 / 8, '⅞'], [1 / 6, '⅙'], [5 / 6, '⅚']];
  const fmtN = x => {
    const w = Math.floor(x + 1e-6), f = x - w;
    if (f < 1e-3) return String(w);
    const hit = FR.find(([v]) => Math.abs(f - v) < 1e-3);
    return hit ? (w ? w : '') + hit[1] : String(Math.round(x * 100) / 100);
  };
  function blockPopHtml(k) {
    const pat = song().pats[k.pat];
    if (!pat) return '';
    const m = meter(), passes = k.d / pat.beats, bars = pat.beats / m.beats;
    const sp = splitPoint(k, sel.at, 'beat');
    const inPass = Math.round(k.o * m.per) / m.per;
    let h = '<div class="spp-head"><span class="spp-name beat">' + ICON.beat + '</span>' +
      '<span class="spp-where"><b class="spp-btitle">' + esc(pat.title) + '</b> ' + esc(where(k.b)) + ' → ' + esc(where(k.b + k.d)) + '</span><span class="tb-spacer"></span>' +
      '<button type="button" class="tb-btn small icon-btn" data-act="close" aria-label="Close (Esc)">' + ICON.x + '</button></div>';
    h += '<div class="spp-row"><span class="spp-k">Plays</span><span class="spp-rname">' + fmtN(passes) + ' pass' + (Math.abs(passes - 1) < 1e-6 ? '' : 'es') + ' of ' + fmtN(bars) + ' bar' + (Math.abs(bars - 1) < 1e-6 ? '' : 's') +
      (inPass > 1e-6 ? ' · from beat ' + fmtN(inPass + 1) + ' of the pass' : '') + '</span></div>';
    h += '<p class="spp-tip">Drag it to move it · pull its right end for more passes or fewer · pull its left end to start it later in the pass</p>';
    h += '<div class="spp-acts">' +
      '<button type="button" class="btn small" data-act="drums" title="Change its hits (double-tap the block)">▦ Drums…</button>' +
      '<button type="button" class="btn small" data-act="split"' + (sp == null ? ' disabled' : ' title="Splits it at ' + esc(where(sp)) + '"') + '>' + ICON.cut + 'Split here</button>' +
      '<span class="tb-spacer"></span>' +
      '<button type="button" class="btn small spp-del" data-act="delete" title="Take this beat out (Delete)">Delete</button></div>';
    return h;
  }
  /* THE BEAT'S POP-UP (D12 / #57 — the user, 2026-12-07): on a phone the beat lane's head is only ▦, so ▦ opens this —
     Mute, Volume and Add a beat… — as a track's number opens its settings there. Wider screens: ▦ is Add a beat… */
  const narrow = () => !!(window.matchMedia && matchMedia('(max-width: 480px)').matches);
  function openBeatPop() { if (SG.recording()) return; clearPicks(); beatPop = true; pop.hidden = false; render(); }
  /* Add a beat… — refused in a song kept as it came, and where the room has it switched off (#51: Layout settings →
     The beat; before, Song mode ignored it) */
  function addBeat() {
    if (SG.readOnly()) { toast('This song came from someone else — Save my copy (top right) to change it'); return; }
    if (VC.lessons && !VC.lessons.can('beat')) { toast('Adding a beat from Ostinato Builder is switched off here (Options → Layout settings → The beat)'); return; }
    if (!SG.recording()) VC.beat.open();
  }
  function beatPopHtml() {
    const sg = song(), has = sg.beat.blocks.length > 0, canAdd = !SG.readOnly() && (!VC.lessons || VC.lessons.can('beat'));
    return '<div class="spp-head"><span class="spp-name beat">' + ICON.beat + '</span><span class="spp-where"><b class="spp-btitle">The beat</b>' + esc(VC.app.songBeatName()) + '</span><span class="tb-spacer"></span>' +
        '<button type="button" class="tb-btn small icon-btn" data-act="close" aria-label="Close (Esc)">' + ICON.x + '</button></div>' +
      (has ? '<div class="spp-row"><span class="spp-k">Mix</span><button type="button" class="chip' + (sg.beat.muted ? ' on' : '') + '" data-act="beat-mute" aria-pressed="' + sg.beat.muted + '">Mute</button>' +
        '<input type="range" class="spp-vol" data-pvol="beat" min="0" max="150" value="' + Math.round(sg.beat.volume * 100) + '" aria-label="Beat volume"></div>'
        : '<p class="spp-tip">No beat yet: add one from Ostinato Builder.</p>') +
      '<div class="spp-acts"><span class="tb-spacer"></span><button type="button" class="btn small primary" data-act="beat-add"' + (canAdd ? '' : ' disabled') + '>' + ICON.beat + 'Add a beat…</button></div>';
  }
  /* PHASE 5's POP-UPS: a track's settings · bars chosen on the ruler · a strike */
  function trackPopHtml(ti) {
    const tr = song().tracks[ti], on = ti === SG.armed(), full = tr.regions.length || tr.strikes.length, ro = SG.readOnly();
    return '<div class="spp-head"><span class="spp-name trk' + (on ? ' armed' : '') + '">' + (ti + 1) + '</span><span class="spp-where"><b class="spp-btitle">Track ' + (ti + 1) + '</b>' +
        (on ? 'armed: what you play goes here' : 'not armed') + '</span><span class="tb-spacer"></span>' +
        '<button type="button" class="tb-btn small icon-btn" data-act="close" aria-label="Close (Esc)">' + ICON.x + '</button></div>' +
      '<div class="spp-row"><span class="spp-k">Sound</span><select class="spp-sel" data-psnd="' + ti + '" aria-label="Sound">' + VC.app.soundGroups(tr.sound) + '</select></div>' +
      '<div class="spp-row"><span class="spp-k">Mix</span><button type="button" class="chip' + (tr.muted ? ' on' : '') + '" data-pmute="' + ti + '" aria-pressed="' + tr.muted + '">Mute</button>' +
        '<button type="button" class="chip' + (tr.solo ? ' on' : '') + '" data-psolo="' + ti + '" aria-pressed="' + tr.solo + '">Solo</button>' +
        '<input type="range" class="spp-vol" data-pvol="' + ti + '" min="0" max="150" value="' + Math.round(tr.volume * 100) + '" aria-label="Volume"></div>' +
      '<div class="spp-acts">' + (on ? '' : '<button type="button" class="btn small primary" data-act="arm" data-ti="' + ti + '">Arm it</button>') +
        '<span class="tb-spacer"></span>' +
        (full ? '<button type="button" class="btn small spp-del" data-act="bin" data-ti="' + ti + '"' + (ro ? ' disabled' : '') + '>Clear this track</button>'
          : song().tracks.length > 1 ? '<button type="button" class="btn small spp-del" data-act="bin" data-ti="' + ti + '"' + (ro ? ' disabled' : '') + '>Remove this track</button>' : '') + '</div>';
  }
  function rangePopHtml() {
    return '<div class="spp-head"><span class="spp-name beat">' + ICON.copy + '</span><span class="spp-where"><b class="spp-btitle">Bars ' + barSpan() + '</b>every track and the beat</span><span class="tb-spacer"></span>' +
        '<button type="button" class="tb-btn small icon-btn" data-act="close" aria-label="Close (Esc)">' + ICON.x + '</button></div>' +
      '<p class="spp-tip">Copy them, put the playhead where they go (tap a bar number), then Paste: what is there is replaced.</p>' +
      '<div class="spp-acts"><button type="button" class="btn small primary" data-act="copy">' + ICON.copy + 'Copy</button>' +
        (clip ? '<button type="button" class="btn small" data-act="paste-here" title="Paste what was copied at bar ' + (range.a + 1) + '"' + (SG.readOnly() ? ' disabled' : '') + '>' + ICON.paste + 'Paste here</button>' : '') + '</div>';
  }
  function strikePopHtml(tr, k) {
    const x = tr.strikes[k];
    return '<div class="spp-head"><span class="spp-name beat">ˈ</span><span class="spp-where"><b class="spp-btitle">A strike</b>' + esc(where(x.b)) + (x.r != null && Math.abs(x.r - x.b) > 1e-6 ? ' · quantized' : '') + '</span><span class="tb-spacer"></span>' +
        '<button type="button" class="tb-btn small icon-btn" data-act="close" aria-label="Close (Esc)">' + ICON.x + '</button></div>' +
      '<p class="spp-tip">Drag it to move it. Double-tap an as-played chord to add one.</p>' +
      '<div class="spp-acts"><span class="tb-spacer"></span><button type="button" class="btn small spp-del" data-act="strike-del"' + (SG.readOnly() ? ' disabled' : '') + '>Delete</button></div>';
  }
  function strikeIndex() {
    if (!selStrike || !song() || !song().tracks[selStrike.ti]) return -1;
    return song().tracks[selStrike.ti].strikes.findIndex(x => near(x.b, selStrike.b));
  }
  /* one thing picked at a time */
  function clearPicks() { sel = null; selStrike = null; trackPop = null; range = null; beatPop = false; }
  function renderPop() {
    if (pop.hidden) return;
    if (beatPop || trackPop != null || range || selStrike) {
      if (SG.recording() || (drag && drag.live && drag.kind !== 'range')) { pop.classList.add('away'); if (SG.recording()) { clearPicks(); pop.hidden = true; } return; }
      pop.classList.remove('away');
      pop.classList.add('blk');
      let h = '';
      if (beatPop) { h = beatPopHtml(); pop.setAttribute('aria-label', 'The beat'); }
      else if (trackPop != null) { h = trackPopHtml(trackPop); pop.setAttribute('aria-label', 'Track ' + (trackPop + 1)); }
      else if (range) { h = rangePopHtml(); pop.setAttribute('aria-label', 'Bars ' + barSpan()); }
      else { const k = strikeIndex(); if (k < 0) { selStrike = null; pop.hidden = true; return; } h = strikePopHtml(song().tracks[selStrike.ti], k); pop.setAttribute('aria-label', 'A strike'); }
      if (sliding !== 'pop') setHtml(pop, h);
      placePop();
      return;
    }
    const i = selIndex();
    if (i < 0 || SG.recording()) { if (!(drag && drag.live)) { sel = null; pop.hidden = true; } return; }
    if (drag && drag.live) { pop.classList.add('away'); return; }
    pop.classList.remove('away');
    pop.classList.toggle('blk', sel.ti === 'beat');
    pop.setAttribute('aria-label', sel.ti === 'beat' ? 'This beat' : 'This chord');
    if (sel.ti === 'beat') setHtml(pop, blockPopHtml(listOf('beat')[i]));
    else { const tr = song().tracks[sel.ti]; setHtml(pop, popHtml(tr, tr.regions[i], i)); }
    placePop();
  }
  function placePop() {
    if (pop.hidden) return;
    const el = beatPop ? $('sp-beat-pick') : trackPop != null ? side.querySelector('.sp-h-track[data-ti="' + trackPop + '"] .sp-num') : range ? canvas.querySelector('.sp-range') : selStrike ? canvas.querySelector('.sp-tick.sel') : canvas.querySelector('.sp-reg.sel, .sp-blk.sel');
    const pr = panel.getBoundingClientRect(), sr = scroller.getBoundingClientRect();
    let cx = sr.left + sr.width / 2;
    if (el && (trackPop != null || beatPop)) cx = el.getBoundingClientRect().left + el.getBoundingClientRect().width / 2;   // a track's (or the beat's) head: at its number
    else {
      if (el) { const r = el.getBoundingClientRect(); cx = (Math.max(r.left, sr.left) + Math.min(r.right, sr.right)) / 2; }
      cx = clamp(cx, sr.left + 10, sr.right - 10);
    }
    const w = pop.offsetWidth;
    const left = clamp(cx - w / 2, 6, Math.max(6, innerWidth - w - 6));
    pop.style.left = left + 'px';
    pop.style.top = (pr.bottom + 10) + 'px';
    pop.style.setProperty('--ax', clamp(cx - left, 14, w - 14) + 'px');
    // never off the bottom of the screen (#32, D11): taller than the room under the panel, it scrolls inside itself
    const room = Math.max(140, innerHeight - (pr.bottom + 10) - 8);
    pop.style.maxHeight = '';
    const tall = pop.scrollHeight > room + 1;
    pop.classList.toggle('scroll', tall);
    if (tall) pop.style.maxHeight = room + 'px';
  }
  scroller.addEventListener('scroll', placePop, { passive: true });
  window.addEventListener('resize', () => { if (shown) { soon(); } });

  /* the edits from the pop-up (one Undo each) */
  function editSel(fn, group) {
    const i = selIndex();
    if (i < 0) return false;
    return SG.edit(sel.ti, tr => fn(tr, i), group);
  }
  function changeChord(how, hear) {
    const r = selRegion();
    if (!r) return;
    const x = VC.app.lineChord(r.chord, r.from, how);
    if (!x) return;
    const wasWritten = !!r.notes;
    if (editSel((tr, i) => { SG.ops.chord(tr, i, x); if (wasWritten) SG.ops.unwrite(tr, i); }) && hear && !SG.playing()) SG.hear(sel.ti, selIndex());
    if (wasWritten) toast('Another chord: its own notes went, it plays the chord again · Undo (⌘Z) brings them back');
  }
  function removeSel() {
    const i = selIndex();
    if (i < 0) return;
    const r = selRegion(), beat = sel.ti === 'beat';
    const name = beat ? (song().pats[r.pat] || {}).title || 'The beat' : C.describe(r.chord.spec, r.chord.voice, song().board.key).letter;
    if (!editSel((tr, k) => opsOf(sel.ti).remove(tr, k))) return;
    deselect();
    VC.app.toastAction(beat ? name + ' is out of the song there' : name + ' is gone — its time is silence now', 'Undo', () => SG.undo());
  }
  function splitSel(at) {
    const r = selRegion();
    if (!r) return;
    const b = splitPoint(r, at, sel.ti);
    if (b == null) { toast('Too short to split'); return; }
    if (editSel((tr, i) => opsOf(sel.ti).split(tr, i, b))) toast('Split at ' + where(b) + (sel.ti === 'beat' ? ' — each part keeps its place in the pass' : ' — change one half’s chord to make a change there'));
  }
  function openRhythm() {
    const i = selIndex();
    if (i < 0) return;
    const ti = sel.ti, group = 'rhythm-' + Date.now();
    const cur = () => selRegion();
    VC.app.openLineRhythm({
      alive: () => !!cur(),
      describe: () => {
        const r = cur(), d = C.describe(r.chord.spec, r.chord.voice, song().board.key);
        return { color: d.color, big: d.letter, where: where(r.b) + ' → ' + where(r.b + r.d), played: !!r.play.strikes };
      },
      rhythm: () => rhythmOrPad(cur()),
      midis: () => { const r = cur(); return C.midis(r.chord.spec, r.chord.voice, song().board.key); },
      set: rh => { editSel((tr, k) => SG.ops.play(tr, k, { rhythm: rh }), group); },
      hear: () => { const k = selIndex(); if (k >= 0) SG.hear(ti, k); },
      applyAll: () => {
        const r = cur();
        if (!r) return;
        const rh = rhythmOrPad(r);
        if (SG.edit(ti, tr => SG.ops.rhythmAll(tr, rh))) VC.app.toastAction('Every Hold chord on the track plays ' + R.describe(rh, meter()).title, 'Undo', () => SG.undo());
      },
      closed: () => { SG.stopHear(); renderPop(); }
    });
  }
  pop.addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault(); });   // the keys stay with the pads
  pop.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    b.blur();
    if (SG.recording()) return;
    if (b.dataset.act === 'close') { deselect(); return; }
    if (beatPop) {                                                 // the beat (phones)
      if (b.dataset.act === 'beat-mute') SG.setMix('beat', { muted: !song().beat.muted });
      else if (b.dataset.act === 'beat-add') { deselect(); addBeat(); }
      return;
    }
    if (trackPop != null) {                                        // a track's settings
      const ti = trackPop;
      if (b.dataset.pmute != null) SG.setMix(ti, { muted: !song().tracks[ti].muted });
      else if (b.dataset.psolo != null) SG.setMix(ti, { solo: !song().tracks[ti].solo });
      else if (b.dataset.act === 'arm') armTrack(ti);
      else if (b.dataset.act === 'bin') binTrack(ti);
      return;
    }
    if (range) {
      if (b.dataset.act === 'copy') copyRange();
      else if (b.dataset.act === 'paste-here') paste(range.a);
      return;
    }
    if (selStrike) {
      if (b.dataset.act === 'strike-del') removeStrike();
      return;
    }
    const r = selRegion();
    if (!r) { deselect(); return; }
    if (sel.ti === 'beat') {
      if (b.dataset.act === 'close') deselect();
      else if (b.dataset.act === 'drums') { if (VC.songNotes) VC.songNotes.openDrums(selIndex()); }
      else if (b.dataset.act === 'split') splitSel(sel.at);
      else if (b.dataset.act === 'delete') removeSel();
      return;
    }
    if (b.dataset.pad) { changeChord({ pad: b.dataset.pad }, true); return; }
    if (b.dataset.mod) { changeChord({ mod: b.dataset.mod }, true); return; }
    if (b.dataset.inv) { changeChord({ inv: b.dataset.inv }, true); return; }
    switch (b.dataset.act) {
      case 'close': deselect(); break;
      case 'hear': SG.hear(sel.ti, selIndex()); break;
      case 'played': editSel((tr, i) => SG.ops.play(tr, i, r.play.strikes ? { rhythm: rhythmOrPad(r) } : { strikes: true })); break;
      case 'rhythm': openRhythm(); break;
      case 'split': splitSel(sel.at); break;
      case 'join': { const x = editSel((tr, i) => SG.ops.join(tr, i)); if (x && x.b != null) { sel.b = x.b; sel.at = null; toast('Joined — the chord before plays on through'); } break; }
      case 'delete': removeSel(); break;
      case 'writeout': if (editSel((tr, i) => SG.ops.writeOut(tr, i))) toast('Written out: drag a strike to move it · Undo (⌘Z) puts the rhythm back'); break;
      case 'quant-this': openQuant({ ti: sel.ti, b: sel.b }); break;
      case 'notes': if (VC.songNotes) VC.songNotes.openNotes(sel.ti, selIndex()); break;
      case 'unwrite': if (editSel((tr, i) => SG.ops.unwrite(tr, i))) VC.app.toastAction('Back to the chord: it plays its chord and rhythm again', 'Undo', () => SG.undo()); break;
    }
  });
  pop.addEventListener('change', e => { const t = e.target; if (t.dataset.psnd != null) { setSound(+t.dataset.psnd, t.value); t.blur(); } else if (t.type === 'range') t.blur(); });
  pop.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.pvol != null) SG.setMix(t.dataset.pvol === 'beat' ? 'beat' : +t.dataset.pvol, { volume: t.value / 100 }, true);
  });
  /* A VOLUME SLIDER held (#35): nothing is drawn over it until it is let go, and then the keys go back to the pads */
  let sliding = null;
  [[side, 'side'], [pop, 'pop']].forEach(([el, name]) => el.addEventListener('pointerdown', e => { if (e.target.matches && e.target.matches('input[type="range"]')) sliding = name; }));
  ['pointerup', 'pointercancel'].forEach(t => window.addEventListener(t, e => {
    if (!sliding) return;
    sliding = null;
    if (e.target && e.target.matches && e.target.matches('input[type="range"]')) e.target.blur();
    if (shown) soon();
  }, true));

  /* ================= TRACKS (Phase 5, §8) ================= */
  function setSound(ti, id) {                                      // the armed track's sound comes to the pads
    if (SG.readOnly()) { toast('This song came from someone else — Save my copy (top right) to change it'); side._h = pop._h = null; render(); return; }   // #11
    if (SG.setTrackSound(ti, id)) VC.app.trackSound(id);
  }
  function armTrack(ti) {
    if (SG.recording() || !song().tracks[ti]) return;
    if (ti === SG.armed()) { openTrackPop(ti); return; }
    const snd = SG.arm(ti);
    if (snd) VC.app.trackSound(snd);
    if (trackPop != null) trackPop = ti;
    toast('Track ' + (ti + 1) + ' is armed — what you play goes here (' + VC.app.soundName(snd) + ')');
  }
  function openTrackPop(ti) { clearPicks(); trackPop = ti; pop.hidden = false; render(); }
  function addTrack() {
    const ti = SG.addTrack();
    if (ti === false) return;
    VC.app.trackSound(song().tracks[ti].sound);
    toast('Track ' + (ti + 1) + ' — armed: choose its sound, then press ● to record over the others');
    openTrackPop(ti);
  }
  function binTrack(ti) {
    const res = SG.clearOrRemove(ti);
    if (!res) return;
    if (res === 'removed') {
      trackPop = null; pop.hidden = true; VC.app.trackSound(song().tracks[SG.armed()].sound);
      // what was picked on a track after it moves up with its track; on the track that went, nothing stays picked (#36: the
      // selection jumped to the next track, so Delete took a chord there)
      if (sel && sel.ti !== 'beat') { if (sel.ti === ti) sel = null; else if (sel.ti > ti) sel.ti--; }
      if (selStrike) { if (selStrike.ti === ti) selStrike = null; else if (selStrike.ti > ti) selStrike.ti--; }
      render();
    } else if (res === 'cleared') {
      if (sel && sel.ti === ti) sel = null;
      if (selStrike && selStrike.ti === ti) selStrike = null;
    }
    VC.app.toastAction(res === 'cleared' ? 'Track ' + (ti + 1) + ' is cleared' : 'Track ' + (ti + 1) + ' is gone', 'Undo', () => SG.undo());
  }

  /* ================= STRIKES (§5.4) ================= */
  function selectStrike(ti, k) {
    const x = song().tracks[ti] && song().tracks[ti].strikes[k];
    if (!x) return;
    clearPicks();
    selStrike = { ti, b: x.b };
    pop.hidden = false;
    render();
  }
  function removeStrike() {
    const k = strikeIndex();
    if (k < 0) return;
    if (SG.edit(selStrike.ti, tr => SG.ops.strikeRemove(tr, k))) { deselect(); toast('The strike is gone · Undo (⌘Z) brings it back'); }
  }
  /* a double-tap on an as-played chord: a new strike there, an 8th long (a third of the beat in compound time) */
  function addStrike(ti, at) {
    const m = meter(), b = snapB(at, false, null);
    const st = SG.edit(ti, tr => SG.ops.strikeAdd(tr, b, m.compound ? 1 / 3 : 1 / 2));
    if (st) { selStrike = { ti, b: st.b }; sel = null; pop.hidden = false; render(); toast('A new strike at ' + where(b)); }
  }

  /* ================= COPY / PASTE BARS ================= */
  function copyRange() {
    if (!range) return;
    const m = meter();
    clip = SG.copyBars(range.a * m.beats, range.z * m.beats);
    if (!clip) return;
    clip.bars = range.z - range.a;
    toast('Copied bars ' + barSpan() + ' — tap a bar number to put the playhead where they go, then Paste (⌘V)');
    soon();
  }
  function paste(atBar) {
    if (!clip || SG.readOnly()) return;
    const m = meter();
    // #25: bars from a song in another time signature are refused, with the reason (§7.3's rule for beats)
    if (clip.meter && clip.meter !== m.id) { toast('These bars are in ' + clip.meter + '; this song is in ' + m.id + ' — they cannot go in here'); return; }
    const bar = atBar != null ? atBar : Math.floor(Math.max(SG.minBeat(), song().head) / m.beats + EPS);
    if (bar * m.beats + clip.len > SG.maxBeat() + EPS) { toast('A song can be ' + SG.MAX_BARS + ' bars long — paste them nearer the start'); return; }
    if (SG.pasteBars(clip, bar * m.beats)) {
      clearPicks();
      range = { a: bar, z: bar + clip.bars };
      pop.hidden = false;
      toast('Pasted ' + clip.bars + ' bar' + (clip.bars === 1 ? '' : 's') + ' at bar ' + (bar + 1) + ' · Undo (⌘Z) takes it back');
      render();
    }
  }

  /* ================= QUANTIZE (§5.5 — the VK's sheet) ================= */
  let quantScope = null;
  function openQuant(scope) {
    quantScope = scope || null;
    renderQuant();
    VC.app.openSheet('quant-sheet');
  }
  function renderQuant() {
    const m = meter(), q = song().quant || { grid: 8, feel: 'none' };
    const scopeR = quantScope ? (listOf(quantScope.ti) || []).find(r => near(r.b, quantScope.b)) : null;
    const names = m.compound ? { 4: 'The beat', 8: '8th', 16: '16th' } : m.per === 4 ? { 4: 'Quarter', 8: '8th', 16: '16th' } : { 4: 'The beat', 8: '½ beat', 16: '¼ beat' };
    const feels = [['none', 'None'], ['swing8', 'Swing 8ths'], ['swing16', 'Swing 16ths'], ['triplets', 'Allow triplets']];
    const seg = (name, list, on, fits) => '<div class="seg" data-q="' + name + '">' + list.map(([v, t]) => '<button type="button" data-v="' + v + '"' + (String(v) === String(on) ? ' class="on"' : '') + (fits && !fits(v) ? ' disabled' : '') + '>' + esc(t) + '</button>').join('') + '</div>';
    const scopeName = scopeR ? C.describe(scopeR.chord.spec, scopeR.chord.voice, song().board.key).letter : '';
    $('quant-body').innerHTML =
      VC.app.note('quant-what', 'Moves where your strikes start onto a rhythm; how long each one rings stays. It always starts from how you played them, so you can change your mind. A Ring’s start moves too; Hold chords are on the beat already.') +
      '<div class="pop-row"><span class="pop-label">Rhythm</span>' + seg('grid', [4, 8, 16].map(g => [g, names[g]]), q.grid) + '</div>' +
      '<div class="pop-row"><span class="pop-label">Feel</span>' + seg('feel', feels, SG.feelFits(q.grid, q.feel, m) ? q.feel : 'none', v => SG.feelFits(q.grid, v, m)) + '</div>' +
      (m.compound ? '<p class="pop-note">In ' + esc(m.id) + ' the beat goes in threes: no swing or triplets.</p>' : '') +
      (scopeR ? '<div class="pop-row"><span class="pop-label">Which</span>' + seg('scope', [['chord', 'This ' + scopeName], ['all', 'The whole song']], quantScope.all ? 'all' : 'chord') + '</div>' : '') +
      '<div class="sheet-actions"><button type="button" class="btn ghost" id="quant-back"' + (SG.hasRaw() ? '' : ' disabled') + ' title="Every strike back where it was played">Back as played</button>' +
        '<button type="button" class="btn primary" id="quant-go">Quantize</button></div>';
  }
  function quantChosen() {
    const q = song().quant || { grid: 8, feel: 'none' };
    return { q, scope: quantScope && !quantScope.all ? { ti: quantScope.ti, b: quantScope.b } : null };
  }
  $('quant-body').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const sg = b.closest('[data-q]');
    if (sg) {
      const k = sg.dataset.q, v = b.dataset.v, q = Object.assign({}, song().quant || { grid: 8, feel: 'none' });
      if (k === 'grid') { q.grid = +v; if (!SG.feelFits(q.grid, q.feel, meter())) q.feel = 'none'; song().quant = q; }
      else if (k === 'feel') { q.feel = v; song().quant = q; }
      else if (k === 'scope' && quantScope) quantScope.all = v === 'all';
      renderQuant();
      return;
    }
    if (b.id === 'quant-go') {
      const c = quantChosen(), n = SG.quantize(c.q, c.scope);
      VC.app.closeSheet('quant-sheet');
      toast(n ? n + ' strike' + (n === 1 ? '' : 's') + ' moved onto the rhythm · Undo (⌘Z) takes it back' : 'They are on that rhythm already');
    }
    if (b.id === 'quant-back') {
      const c = quantChosen(), n = SG.quantize(null, c.scope);
      VC.app.closeSheet('quant-sheet');
      toast(n ? 'Back as played (' + n + ' strike' + (n === 1 ? '' : 's') + ')' : 'They are as played already');
    }
  });
  /* a pad played with the pop-up open: the chord selected takes its chord (its rhythm stays) — app.js */
  /* D11 (2026-12-07): only while the song is stopped — a pad played along with it, or in Present, is just played */
  function padPicked(id) {
    if (!shown || pop.hidden || !sel || sel.ti === 'beat' || SG.playing() || PL.playing() || presenting()) return;
    changeChord({ pad: id }, false);
  }

  /* ================= ZOOM ================= */
  function zoomTo(px, ax) {
    px = clamp(px, ZOOM_MIN, ZOOM_MAX);
    if (Math.abs(px - cellPx) < 1e-3 || !song()) return;
    const sr = scroller.getBoundingClientRect();
    const ox = clamp((ax == null ? sr.left + sr.width / 2 : ax) - sr.left, 0, sr.width);
    const b = origin + (scroller.scrollLeft + ox) / beatPx();     // the beat under the pointer (or the middle) stays there
    cellPx = px;
    // wide enough at once, the rest drawn at the next frame — a pinch draws once a frame, not on every move (#34)
    canvas.style.width = (barsNeeded() * meter().barCells * cellPx) + 'px';
    scroller.scrollLeft = Math.max(0, (b - origin) * beatPx() - ox);
    soon();
    placePop();
  }
  const zoomStep = f => zoomTo(cellPx * f);
  function zoomFit() {
    const m = meter();
    const s = SG.start(), e = Math.max(SG.end(), s + 4 * m.beats);
    zoomTo(Math.max(1, scroller.clientWidth - 24) / ((e - s) * m.per));
    scroller.scrollLeft = 0;
    placePop();
  }
  scroller.addEventListener('wheel', e => {
    if (!shown) return;
    const k = e.deltaMode === 1 ? 16 : 1;
    if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoomTo(cellPx * Math.exp(-e.deltaY * k * 0.01), e.clientX); return; }   // a trackpad pinch comes as Ctrl + scroll
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.shiftKey) { e.preventDefault(); scroller.scrollLeft += e.deltaY * k; }    // a mouse wheel scrolls along the song
  }, { passive: false });
  let gesture0 = null;                   // Safari's pinch
  scroller.addEventListener('gesturestart', e => { e.preventDefault(); gesture0 = cellPx; pinch = null; });   // (#31: Safari's own pinch; the fingers' is left alone)
  scroller.addEventListener('gesturechange', e => { e.preventDefault(); if (gesture0) zoomTo(gesture0 * e.scale, e.clientX); });
  scroller.addEventListener('gestureend', () => { gesture0 = null; });

  /* ================= THE LANES: tap, drag, pinch ================= */
  const scrollBeats = () => origin + scroller.scrollLeft / beatPx();
  const beatAtX = x => origin + (x - canvas.getBoundingClientRect().left) / beatPx();
  function setCut(on) {
    if (cutMode === !!on) return;
    cutMode = !!on;
    if (shown) soon();
  }
  function hitAt(e) {
    const el = e.target.closest('.sp-cl, .sp-edge, .sp-tick, .sp-reg, .sp-blk');
    if (!el || el.classList.contains('rec')) return null;
    const lane = el.closest('.sp-lane');
    if (!lane || lane.dataset.track == null) return null;
    const ti = lane.dataset.track === 'beat' ? 'beat' : +lane.dataset.track;
    if (el.classList.contains('sp-tick')) return { kind: 'tick', ti, s: +el.dataset.s };
    if (el.classList.contains('sp-cl')) return { kind: 'line', ti, j: +el.dataset.j };
    if (el.classList.contains('sp-edge')) return { kind: 'edge', ti, i: +el.dataset.i, side: el.classList.contains('l') ? 'l' : 'r' };
    return { kind: 'region', ti, i: +el.dataset.i };
  }
  canvas.addEventListener('pointerdown', e => {
    // a new touch begins (the first finger, or the mouse): no finger from before is still down (#31: a finger lifted off the
    // panel after a sloppy pinch stayed counted, so drags zoomed). A drag whose release was lost is let go first, as it
    // stands (#38: it kept every edit locked until another drag ended)
    if (e.isPrimary) { fingers.clear(); pinch = null; if (drag) { if (drag.live && drag.kind !== 'pan' && drag.kind !== 'range') { cancelAnimationFrame(edgeRaf); tag.hidden = true; drag = null; SG.dragEnd(true); } else drag = null; } }
    if (SG.dragging() && !drag) SG.dragEnd(true);
    fingers.set(e.pointerId, e.clientX);
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}   // every finger: its release always comes here
    if (fingers.size >= 2) {                                    // a second finger: zooming, not dragging
      cancelDrag();
      const xs = Array.from(fingers.values());
      pinch = { d0: Math.max(8, Math.abs(xs[0] - xs[1])), px0: cellPx };
      return;
    }
    if (e.button !== undefined && e.button > 0) return;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    const base = { pointerId: e.pointerId, x0: e.clientX, x: e.clientX, sb0: scrollBeats(), sl0: scroller.scrollLeft, live: false, alt: e.altKey, at: beatAtX(e.clientX), touch: e.pointerType === 'touch' };
    const onRuler = !!e.target.closest('.sp-ruler');
    if (onRuler && !SG.recording()) { e.preventDefault(); drag = Object.assign(base, { kind: 'range', bar0: Math.floor(base.at / meter().beats + EPS) }); return; }   // a tap: the playhead; a drag: bars
    const h = onRuler || SG.recording() ? null : hitAt(e);
    if (h && SG.readOnly()) { drag = Object.assign(base, { kind: 'pan', roTap: true }); return; }   // kept as it came: a tap says so, a drag scrolls
    if (!h) { drag = Object.assign(base, { kind: 'pan', ruler: onRuler, lane: !!e.target.closest('.sp-lane') }); return; }
    e.preventDefault();
    if (h.kind === 'tick') {                                       // a strike: the mouse moves it at once; a finger, once it is picked
      const x = song().tracks[h.ti].strikes[h.s];
      if (!x) { drag = Object.assign(base, { kind: 'pan' }); return; }
      const picked = !!selStrike && selStrike.ti === h.ti && near(selStrike.b, x.b);
      drag = Object.assign(base, h, { kind: base.touch && !picked ? 'ticktap' : 'tickmove', from: x.b, selWas: null, regs: [] });
      return;
    }
    const list = listOf(h.ti) || [];
    const r = h.kind === 'line' ? list[h.j] : list[h.i];
    if (!r) { drag = Object.assign(base, { kind: 'pan' }); return; }
    const picked = !!sel && sel.ti === h.ti && near(sel.b, r.b);
    // a finger on a chord (or beat) that is not selected scrolls (tap it first to move it); the mouse moves it straight away
    const kind = h.kind === 'region' && (cutMode || (base.touch && !picked)) ? 'tap' : h.kind === 'region' ? 'move' : h.kind;
    drag = Object.assign(base, h, {
      kind, regs: list.map(x => JSON.parse(JSON.stringify(x))), strikes: h.ti === 'beat' ? [] : song().tracks[h.ti].strikes,
      from: h.kind === 'line' ? r.b : h.kind === 'edge' ? (h.side === 'l' ? r.b : r.b + r.d) : r.b,
      selWas: sel && sel.ti === h.ti ? sel.b : null
    });
  });
  canvas.addEventListener('pointermove', e => {
    if (fingers.has(e.pointerId)) fingers.set(e.pointerId, e.clientX);
    if (pinch) {
      if (gesture0) return;                                        // Safari zooms by its own gesture events: not twice (#31)
      const xs = Array.from(fingers.values());
      if (xs.length >= 2) zoomTo(pinch.px0 * Math.max(8, Math.abs(xs[0] - xs[1])) / pinch.d0, (xs[0] + xs[1]) / 2);
      return;
    }
    if (!drag || drag.pointerId !== e.pointerId) return;
    drag.x = e.clientX;
    drag.alt = e.altKey;
    const far = Math.abs(e.clientX - drag.x0) >= (drag.touch ? 8 : 4);
    if (drag.kind === 'pan' || drag.kind === 'tap' || drag.kind === 'ticktap') {
      if (!drag.live && !far) return;
      drag.live = true;
      drag.kind = 'pan';
      scroller.scrollLeft = Math.max(0, drag.sl0 - (e.clientX - drag.x0));
      return;
    }
    if (drag.kind === 'range') {                                   // dragging along the bar numbers: those bars
      if (!drag.live && !far) return;
      drag.live = true;
      applyRange();
      edgeScroll();
      return;
    }
    if (!drag.live) {
      if (!far) return;
      if (!SG.dragStart(drag.ti)) { drag = null; return; }
      drag.live = true;
      SG.stopHear();
      if (drag.kind === 'tickmove') { clearPicks(); selStrike = { ti: drag.ti, b: drag.from }; }
      else if (drag.kind !== 'line') { const keep = sel; clearPicks(); sel = keep; sel = { ti: drag.ti, b: drag.regs[drag.i].b, at: null }; }
    }
    applyDrag();
    edgeScroll();
  });
  /* the drag, from how far the pointer has moved since it was pressed (and the view scrolled since), never from
     what is under it now — the lane is drawn again as it goes */
  function applyDrag() {
    const d = drag;
    const raw = d.from + (d.x - d.x0) / beatPx() + (scrollBeats() - d.sb0);
    if (d.ti === 'beat') { applyBlockDrag(d, raw); return; }
    if (d.kind === 'tickmove') {
      const b = snapB(raw, d.alt, null);
      const x = SG.dragTo(tr => SG.ops.strikeMove(tr, d.s, b));
      if (x) { selStrike = { ti: d.ti, b: x.b }; showTag(x.b, 'Strike at ' + where(x.b)); }
      return;
    }
    const nameOf = r => C.describe(r.chord.spec, r.chord.voice, song().board.key).letter;
    let res = null, label = '', at = raw;
    if (d.kind === 'line') {
      const nx = d.regs[d.j];
      const b = snapB(raw, d.alt, noteStarts({ strikes: d.strikes }, nx, raw));
      res = SG.dragTo(tr => SG.ops.line(tr, d.j, b));
      if (res) { label = nameOf(res) + ' from ' + where(res.b); at = res.b; if (d.selWas != null && near(d.selWas, nx.b)) sel = { ti: d.ti, b: res.b, at: null }; }
    } else if (d.kind === 'edge') {
      const r0 = d.regs[d.i];
      const b = snapB(raw, d.alt, d.side === 'l' ? noteStarts({ strikes: d.strikes }, r0, raw) : null);
      res = SG.dragTo(tr => SG.ops.edge(tr, d.i, d.side, b));
      if (res) { at = d.side === 'l' ? res.b : res.b + res.d; label = nameOf(res) + (d.side === 'l' ? ' from ' : ' to ') + where(at); sel = { ti: d.ti, b: res.b, at: null }; }
    } else if (d.kind === 'move') {
      const b = snapB(raw, d.alt, null);
      res = SG.dragTo(tr => SG.ops.move(tr, d.i, b));
      if (res) { at = res.b; label = nameOf(res) + ' from ' + where(res.b); sel = { ti: d.ti, b: res.b, at: null }; }
    }
    if (label) showTag(at, label);
  }
  /* a beat block: it snaps to bars (to beats zoomed in; Alt/Option: to the chords' grid) */
  function applyBlockDrag(d, raw) {
    const B = SG.beatOps, b = snapBlock(raw, d.alt);
    const title = k => (song().pats[k.pat] || {}).title || 'The beat';
    let res = null, label = '', at = b;
    if (d.kind === 'line') {
      res = SG.dragTo(bt => B.line(bt, d.j, b));
      if (res) { at = res.b; label = title(res) + ' from ' + where(res.b); if (d.selWas != null && near(d.selWas, d.regs[d.j].b)) sel = { ti: 'beat', b: res.b, at: null }; }
    } else if (d.kind === 'edge') {
      res = SG.dragTo(bt => B.edge(bt, d.i, d.side, b));
      if (res) {
        at = d.side === 'l' ? res.b : res.b + res.d;
        const pat = song().pats[res.pat], passes = pat ? res.d / pat.beats : 0;
        label = title(res) + (d.side === 'l' ? ' from ' + where(at) : ' to ' + where(at) + ' · ' + fmtN(Math.round(passes * 4) / 4) + ' pass' + (Math.abs(passes - 1) < 1e-6 ? '' : 'es'));
        sel = { ti: 'beat', b: res.b, at: null };
      }
    } else if (d.kind === 'move') {
      res = SG.dragTo(bt => B.move(bt, d.i, b));
      if (res) { at = res.b; label = title(res) + ' from ' + where(res.b); sel = { ti: 'beat', b: res.b, at: null }; }
    }
    if (label) showTag(at, label);
  }
  function snapBlock(b, free) {
    if (free) return snapB(b, false, null);
    const m = meter(), s = beatPx() * m.beats >= 160 ? 1 : m.beats;
    return Math.round(b / s) * s;
  }
  function showTag(b, text) {
    const pr = panel.getBoundingClientRect(), cr = canvas.getBoundingClientRect(), sr = scroller.getBoundingClientRect();
    const x = clamp(cr.left + X(b), sr.left + 40, sr.right - 40) - pr.left;
    tag.textContent = text;
    tag.style.left = x + 'px';
    tag.hidden = false;
  }
  /* bars chosen on the ruler, from the one pressed to the one under the pointer (and the view scrolled since) */
  function applyRange() {
    const d = drag, m = meter();
    const b = d.at + (d.x - d.x0) / beatPx() + (scrollBeats() - d.sb0);
    const bar = Math.floor(b / m.beats + EPS);
    const a = Math.max(Math.floor(SG.minBeat() / m.beats), Math.min(d.bar0, bar)), z = Math.max(d.bar0, bar) + 1;
    if (!range || range.a !== a || range.z !== z) { const keep = { a, z }; clearPicks(); range = keep; pop.hidden = false; soon(); }
    showTag(z * m.beats, 'Bars ' + barSpan());
  }
  let edgeRaf = 0;
  function edgeScroll() {
    cancelAnimationFrame(edgeRaf);
    if (!drag || !drag.live || drag.kind === 'pan') return;
    const sr = scroller.getBoundingClientRect(), zone = 36;
    let v = 0;
    if (drag.x < sr.left + zone) v = -Math.ceil((sr.left + zone - drag.x) / 3);
    else if (drag.x > sr.right - zone) v = Math.ceil((drag.x - (sr.right - zone)) / 3);
    if (!v) return;
    const before = scroller.scrollLeft;
    scroller.scrollLeft = Math.max(0, before + v);
    if (scroller.scrollLeft !== before) { if (drag.kind === 'range') applyRange(); else applyDrag(); }
    edgeRaf = requestAnimationFrame(edgeScroll);
  }
  function cancelDrag() {
    cancelAnimationFrame(edgeRaf);
    tag.hidden = true;
    if (!drag) return;
    const d = drag;
    drag = null;
    if (d.live && d.kind === 'range') return;                    // the bars chosen so far stay chosen
    if (d.live && d.kind !== 'pan') {
      if (d.kind === 'tickmove') selStrike = null;
      else if (d.selWas != null) sel = { ti: d.ti, b: d.selWas, at: null }; else if (d.kind !== 'line') sel = null;
      SG.dragEnd(false);
    }
  }
  function up(e) {
    fingers.delete(e.pointerId);
    if (pinch) { if (fingers.size < 2) pinch = null; return; }
    if (!drag || drag.pointerId !== e.pointerId) return;
    const d = drag;
    drag = null;
    cancelAnimationFrame(edgeRaf);
    tag.hidden = true;
    if (e.type !== 'pointerup') {                                // the system took the pointer: put it back
      if (d.live && d.kind !== 'pan') { drag = d; cancelDrag(); }
      return;
    }
    if (d.live) {
      if (d.kind === 'pan') return;
      if (d.kind === 'range') { pop.hidden = !range; soon(); return; }
      SG.dragEnd(true);
      pop.hidden = !sel && !selStrike;
      soon();
      return;
    }
    // A TAP
    if (d.kind === 'range') {                                      // on the ruler: the playhead goes there
      if (range) deselect();
      setHead(Math.max(SG.start(), Math.round(d.at)));
      return;
    }
    if (d.kind === 'pan') {
      if (d.roTap) toast('This song came from someone else — Save my copy (top right) to change it');
      else if (d.ruler && !SG.recording()) setHead(Math.max(SG.start(), Math.round(d.at)));
      else if (d.lane) { setCut(false); deselect(); }
      return;
    }
    if (d.kind === 'tickmove' || d.kind === 'ticktap') { selectStrike(d.ti, d.s); return; }
    const i = d.kind === 'line' ? d.j : d.i;
    // A DOUBLE-TAP: on an as-played chord, a new strike there (§5.4); on any other chord, its Notes view (§6); on a
    // beat block, its drums (§7.2)
    const now = performance.now(), r0 = d.regs[i];
    if (d.kind !== 'line' && r0 && lastTap && lastTap.ti === d.ti && near(lastTap.b, r0.b) && now - lastTap.t < 420 && Math.abs(lastTap.x - d.x0) < 14 && !cutMode && !SG.readOnly()) {
      lastTap = null;
      if (d.ti === 'beat') { if (VC.songNotes) VC.songNotes.openDrums(i); }
      else if (r0.play.strikes && !r0.notes) addStrike(d.ti, d.at);
      else if (VC.songNotes) VC.songNotes.openNotes(d.ti, i);
      return;
    }
    lastTap = d.kind !== 'line' && r0 && !cutMode ? { ti: d.ti, b: r0.b, t: now, x: d.x0 } : null;   // (#37: a ✂ tap starts no double-tap)
    if (cutMode) {
      if (d.kind === 'line') { toast('That is the line between two chords — tap inside a chord to split it'); return; }   // #37: not its middle
      sel = { ti: d.ti, b: d.regs[i].b, at: d.at };
      splitSel(d.at);
      setCut(false);
      pop.hidden = false;
      soon();
      return;
    }
    select(d.ti, i, d.kind === 'line' ? null : d.at);
  }
  ['pointerup', 'pointercancel'].forEach(t => canvas.addEventListener(t, up));
  canvas.addEventListener('lostpointercapture', e => {
    if (drag && drag.pointerId === e.pointerId) up(Object.assign(new Event('pointercancel'), { pointerId: e.pointerId }));
    fingers.delete(e.pointerId);                                    // (#31: a finger let go anywhere is not down any more)
    if (pinch && fingers.size < 2) pinch = null;
  });
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  /* ================= THE SIDE AND THE TOOLS ================= */
  side.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t || t.disabled) return;
    t.blur();
    if (t.id === 'sp-beat-pick') { if (narrow()) openBeatPop(); else addBeat(); return; }
    if (t.dataset.mute === 'beat') { SG.setMix('beat', { muted: !song().beat.muted }); return; }
    if (t.dataset.mute != null) { const ti = +t.dataset.mute; SG.setMix(ti, { muted: !song().tracks[ti].muted }); return; }
    if (t.dataset.solo != null) { const ti = +t.dataset.solo; SG.setMix(ti, { solo: !song().tracks[ti].solo }); return; }
    if (t.dataset.arm != null) { armTrack(+t.dataset.arm); return; }
    if (t.dataset.bin != null) binTrack(+t.dataset.bin);
  });
  side.addEventListener('change', e => { const t = e.target; if (t.dataset.snd != null) { setSound(+t.dataset.snd, t.value); t.blur(); } });
  side.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.vol != null) SG.setMix(t.dataset.vol === 'beat' ? 'beat' : +t.dataset.vol, { volume: t.value / 100 }, true);
  });
  side.addEventListener('pointerup', e => { if (e.target.matches && e.target.matches('input[type="range"]')) e.target.blur(); });   // the keys go back to the pads
  tools.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t || t.disabled) return;
    t.blur();
    if (t.id === 'sp-undo') { cancelDrag(); if (SG.undo()) toast('Undone'); return; }
    if (t.id === 'sp-redo') { cancelDrag(); if (SG.redo()) toast('Redone'); return; }
    if (t.id === 'sp-zout') { zoomStep(1 / ZOOM_STEP); return; }
    if (t.id === 'sp-zin') { zoomStep(ZOOM_STEP); return; }
    if (t.id === 'sp-zfit') { zoomFit(); return; }
    if (t.id === 'sp-cut') { setCut(!cutMode); return; }
    if (t.id === 'sp-quant') { openQuant(sel && sel.ti !== 'beat' && selRegion() && selRegion().play.strikes ? { ti: sel.ti, b: sel.b } : null); return; }
    if (t.id === 'sp-add') { addTrack(); return; }
    if (t.id === 'sp-paste') paste(null);
  });
  /* keys, caught before the pads (which take letters): ⌘Z ⇧⌘Z (Ctrl on Windows), Home, Esc, Delete, − + */
  const typing = el => !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
  window.addEventListener('keydown', e => {
    if (!shown || typing(document.activeElement) || VC.app.sheetOpen()) return;
    // #2 (2026-12-07): the Notes view or the drum editor has the keys while it is open (its own Delete, ⌘Z, ⌘C ⌘V) —
    // these would act on the song under it. In Present (#9) nothing is picked: Esc is the app's (it leaves Present).
    if ((VC.songNotes && VC.songNotes.isOpen()) || presenting()) return;
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    if ((e.metaKey || e.ctrlKey) && !e.altKey && (e.key === 'z' || e.key === 'Z')) {
      stop();
      if (SG.recording()) return;
      cancelDrag();
      if (e.shiftKey ? SG.redo() : SG.undo()) toast(e.shiftKey ? 'Redone' : 'Undone');
      return;
    }
    if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (e.key === 'c' || e.key === 'C') && range) { stop(); copyRange(); return; }
    if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (e.key === 'v' || e.key === 'V') && clip && !SG.recording()) { stop(); paste(range ? range.a : null); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Home') { stop(); rewind(); return; }
    if (e.key === 'Escape') {
      if (document.querySelector('.pop:not(.sp-pop):not([hidden])')) return;   // a pop-up of the bars closes first
      if (drag && drag.live) { stop(); cancelDrag(); return; }
      if (cutMode) { stop(); setCut(false); return; }
      if (sel || selStrike || range || trackPop != null || beatPop) { stop(); deselect(); }
      return;
    }
    if ((e.key === 'Delete' || e.key === 'Backspace') && selStrike && !SG.recording()) { stop(); removeStrike(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && sel && !SG.recording()) { stop(); removeSel(); return; }
    if (e.key === '-' || e.key === '_') { stop(); zoomStep(1 / ZOOM_STEP); return; }
    if (e.key === '=' || e.key === '+') { stop(); zoomStep(ZOOM_STEP); }
  }, true);

  /* THE GRIP under the panel: drag it to make the lanes taller or shorter (kept on this device); double-click = as it was */
  const grip = $('sp-grip');
  if (grip) {
    let g = null, raf = 0;
    grip.addEventListener('pointerdown', e => {
      if (!song()) return;
      e.preventDefault();
      try { grip.setPointerCapture(e.pointerId); } catch (err) {}
      g = { id: e.pointerId, y0: e.clientY, h0: laneHeight(song().tracks.length), n: song().tracks.length };
      grip.classList.add('on');
    });
    grip.addEventListener('pointermove', e => {
      if (!g || e.pointerId !== g.id) return;
      const h = Math.round(clamp(g.h0 + (e.clientY - g.y0) / g.n, 34, Math.min(140, laneCap(g.n))));
      g.h = h;                                                     // kept when it is let go (a nit: before, written on every move)
      panel.style.setProperty('--sp-lane', h + 'px');
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; window.dispatchEvent(new Event('resize')); });   // the pads take what is left
    });
    const end = e => { if (g && e.pointerId === g.id) { if (g.h) { try { localStorage.setItem(LANE_KEY, String(g.h)); } catch (err) {} } g = null; grip.classList.remove('on'); soon(); } };
    grip.addEventListener('pointerup', end);
    grip.addEventListener('pointercancel', end);
    grip.addEventListener('dblclick', () => { try { localStorage.removeItem(LANE_KEY); } catch (err) {} soon(); setTimeout(() => window.dispatchEvent(new Event('resize')), 30); });
  }

  $('rec-btn').addEventListener('click', e => { e.currentTarget.blur(); toggleRec(); });
  $('rw-btn').addEventListener('click', e => { e.currentTarget.blur(); rewind(); });

  function show() {
    shown = true;
    panel.hidden = false;
    drawnOnce = false;
    render();
    const x = X(song().head);
    scroller.scrollLeft = Math.max(0, x - 40);
  }
  /* the Notes view / drum editor is opening (song-notes.js): the song stops, nothing is being dragged */
  function prepareEditor() {
    cancelDrag();
    if (SG.playing() || PL.playing()) stopSong();
    setCut(false);
    SG.stopHear();
    pop.hidden = true;
  }
  function hide() {
    if (VC.songNotes && VC.songNotes.isOpen()) VC.songNotes.close(false);
    cancelDrag();
    if (SG.playing() || PL.playing()) stopSong();
    setCut(false);
    deselect();
    shown = false;
    panel.hidden = true;
    if (slim) slim.hidden = true;
  }

  /* PRESENT (⛶) came or went (#9): nothing stays picked — no pop-up, no ✂, no drag — so a pad played while performing
     never changes the song, and Esc leaves Present */
  function present(on) {
    if (on) { cancelDrag(); setCut(false); deselect(); }
    render();
  }

  VC.songPanel = { show, hide, render, togglePlay, toggleRec, stopSong, playSong, rewind, ended, sync, padPicked, prepareEditor, present, shown: () => shown };
})();
