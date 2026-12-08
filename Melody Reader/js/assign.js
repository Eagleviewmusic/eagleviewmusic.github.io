/* ==========================================================================
   Melody Reader — assign.js
   --------------------------------------------------------------------------
   RR.Assign — assignments with a play-through table (2026-12-07, the
   user's design: Melody Reader Design/CLASSROOM-STATS.md). A teacher sets
   one up in the Library (Set up for students, setup.js): the music, the
   look and what students may change, and a TABLE — its columns, a goal row
   ("at the top, the goal for the teacher") and the counts above it. The
   link carries it (lesson.js `a`). A student plays it the Songs way; every
   play-through — the piece (or its section) first slide to last, in order,
   nothing skipped, Practice off — is a ROW, the newest at the top right
   under the goals ("play through #1 happens, 4 wrong notes, but play
   through 2 happens, 1 wrong note").

     the columns   When (always) · Wrong notes · Where (one square a slide,
                   red where a wrong note was) · Stops (a gap of more than
                   two beats at their own tempo) · Steady beat (Rock steady
                   · Steady · Mostly steady · Not yet — points.js rhythm(),
                   between the stops) · Even tempo (the first half's tempo
                   against the second's, 8 %) · Tempo · Metronome (With it ·
                   Drifted · Off) · Helps (which of the Tools helps were
                   on) · Listened (since the last one) · Score (points.js,
                   each slide's, as stars)
     a ★ row       every goal in the row met
     the counts    Play-throughs · ★ Every goal · ★ In a row (the newest
                   ones) · Days

   The rows live on the student's device (rainbow_reader_assignments_v1,
   by assignment id) and are judged against the goals whenever the table is
   drawn, so changing a goal re-colours old rows. What the Classroom shows
   and sends is a CARD (card()): the table already worked out — counts,
   columns with their goals, rows with each cell's text and green / red —
   so the Classroom draws it without knowing Melody Reader. It reaches it
   through window.MelodyReaderWork (at the end of this file).

   measure(), judgeRow(), counts() and card() are pure (the tests use them);
   the tracker below them listens to the music (teach.js songAdvance,
   game.js's wrong bars and Listen).
   ========================================================================== */
(function () {
  'use strict';
  const RR = window.RR;
  const A = RR.Assign = {};
  const KEY = 'rainbow_reader_assignments_v1';
  const MAX_ROWS = 100, KEEP_DAYS = 400, DAY = 86400000;

  /* ---------------- the assignment, as a link carries it ----------------
     { id, name, note,
       cols   { wrong: 1, where: null, stops: 1, steady: 2, even: true, tempo: 72, metro: true, helps: ['names'],
                listen: null, score: 2 } — a column there is shown; null = just shown, else its goal
       counts { plays: 5, stars: 2, inrow: 0, days: 0 } — 0: not used
       lock   ['colour', 'staff', 'labels', 'beat', 'auto'] — stays as the link's look has it (the control goes)
       off    ['listen', 'practice', 'kbd'] — not there at all
       tempo  null (free) | { min, max } (min === max: locked)
       x      { bars: 'letters'|'numbers'|'both'|'neither', glow: 'never'|'after2'|'always', grey: bool } } */
  const COLS = ['wrong', 'where', 'stops', 'steady', 'even', 'tempo', 'metro', 'helps', 'listen', 'score'];
  const COUNTS = ['plays', 'stars', 'inrow', 'days'];
  const LOCKS = ['colour', 'staff', 'labels', 'beat', 'auto'];
  const OFFS = ['listen', 'practice', 'kbd'];
  const HELPS = ['names', 'colours', 'staff'];
  const STEADY = ['Not yet', 'Mostly steady', 'Steady', 'Rock steady'];
  A.COLS = COLS; A.COUNTS = COUNTS; A.LOCKS = LOCKS; A.OFFS = OFFS; A.HELPS = HELPS; A.STEADY = STEADY;
  const int = (v, lo, hi) => { const n = Math.round(+v); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : null; };
  const str = (v, max) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);

  /* the goal a column may have: null = just shown; undefined = not a goal it can have */
  const GOALS = {
    wrong: v => int(v, 0, 99), stops: v => int(v, 0, 99), steady: v => int(v, 1, 3), even: v => (v === true ? true : null),
    tempo: v => int(v, 30, 200), metro: v => (v === true ? true : null), score: v => int(v, 1, 3),
    helps: v => { const a = Array.isArray(v) ? HELPS.filter(h => v.includes(h)) : []; return a.length ? a : null; },
    where: () => null, listen: () => null
  };
  A.clean = function (raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = str(raw.id, 16).toLowerCase();
    if (!/^[a-z0-9]{6,16}$/.test(id)) return null;
    const cols = {};
    const rc = raw.cols && typeof raw.cols === 'object' ? raw.cols : {};
    COLS.forEach(k => { if (k in rc) { const g = rc[k] == null ? null : GOALS[k](rc[k]); cols[k] = g == null ? null : g; } });
    const rn = raw.counts && typeof raw.counts === 'object' ? raw.counts : {};
    const counts = {};
    COUNTS.forEach(k => { counts[k] = int(rn[k], 0, 99) || 0; });
    if (!counts.plays && !counts.stars && !counts.inrow && !counts.days) counts.plays = 1;
    const list = (v, of) => Array.isArray(v) ? of.filter(k => v.includes(k)) : [];
    let tempo = null;
    if (raw.tempo && typeof raw.tempo === 'object') {
      const lo = int(raw.tempo.min, RR.TEMPO.MIN, RR.TEMPO.MAX), hi = int(raw.tempo.max, RR.TEMPO.MIN, RR.TEMPO.MAX);
      if (lo != null && hi != null) tempo = { min: RR.snapTempo(Math.min(lo, hi)), max: RR.snapTempo(Math.max(lo, hi)) };
    }
    const rx = raw.x && typeof raw.x === 'object' ? raw.x : {};
    const x = {
      bars: ['letters', 'numbers', 'both', 'neither'].includes(rx.bars) ? rx.bars : 'both',
      glow: ['never', 'after2', 'always'].includes(rx.glow) ? rx.glow : 'after2',
      grey: rx.grey !== false
    };
    return { id, name: str(raw.name, 60) || 'Assignment', note: str(raw.note, 300), cols, counts,
      lock: list(raw.lock, LOCKS), off: list(raw.off, OFFS), tempo, x };
  };
  A.newId = () => { let s = ''; while (s.length < 10) s += Math.random().toString(36).slice(2); return s.slice(0, 10); };

  /* ---------------- one play-through, measured (pure) ----------------
     slides: [{ len (ticks), beat (a beat's ticks), notes: [{ s (start tick in the slide), t (seconds) }], wrong,
                metro (the metronome's tempo while it was going through the whole slide, else null), pts (1–20) }]
     → { w, ws, st, sb, tp, ev, mt, mtT, pt, d } */
  const median = a => { const b = a.slice().sort((x, y) => x - y), m = b.length >> 1; return b.length ? (b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2) : null; };
  // a stretch of notes between stops: its steadiness (the error, in beats) and its tempo (points.js rhythm)
  function fit(seg) {
    if (seg.length < 3) return null;
    const r = RR.Points.rhythm(seg.map(n => n.s), seg.map(n => n.t));
    if (!r.bpm || !(r.bpm >= 30)) return { n: seg.length, err: 0.5, bpm: null };
    return { n: seg.length, err: Math.min(0.5, r.err), bpm: r.bpm };
  }
  // the notes split where they stopped, each stretch fitted; their error and tempo weighted by how many notes
  function pool(stretches) {
    const fits = stretches.map(fit).filter(Boolean);
    const n = fits.reduce((a, f) => a + f.n, 0);
    if (!n) return { err: null, bpm: null };
    const withBpm = fits.filter(f => f.bpm), nb = withBpm.reduce((a, f) => a + f.n, 0);
    return { err: fits.reduce((a, f) => a + f.err * f.n, 0) / n, bpm: nb ? withBpm.reduce((a, f) => a + f.bpm * f.n, 0) / nb : null };
  }
  A.steadyOf = err => err == null ? -1 : err <= 0.06 ? 3 : err <= 0.10 ? 2 : err <= 0.21 ? 1 : 0;
  A.measure = function (slides) {
    const notes = [];
    let at = 0;
    slides.forEach(sl => { sl.notes.forEach(n => { if (n.t != null && isFinite(n.t)) notes.push({ s: at + n.s, t: n.t }); }); at += sl.len; });
    const ws = slides.map(sl => sl.wrong | 0), w = ws.reduce((a, b) => a + b, 0);
    const beat = (slides[0] && slides[0].beat) || 4;
    // their own tempo, to begin with: the middle of the note-to-note spacings (a stop or two can't pull it)
    const per = [];
    for (let k = 1; k < notes.length; k++) {
      const dk = notes[k].s - notes[k - 1].s, dt = notes[k].t - notes[k - 1].t;
      if (dk > 0 && dt > 0) per.push(dt / dk);
    }
    const spt = median(per);
    // the stops: more than two beats later than the written spacing says
    const stretches = [[]], stopAt = new Set();
    let st = 0;
    notes.forEach((n, k) => {
      if (k && spt) {
        const late = (n.t - notes[k - 1].t) - (n.s - notes[k - 1].s) * spt;
        if (late > 2 * beat * spt) { st++; stopAt.add(k); stretches.push([]); }
      }
      stretches[stretches.length - 1].push(n);
    });
    const all = pool(stretches);
    // even: the first half's tempo against the second's (each split at its own stops)
    let ev = null;
    if (notes.length >= 6) {
      const half = notes.length >> 1, split = (from, to) => {
        const out = [[]];
        for (let k = from; k < to; k++) { if (k > from && stopAt.has(k)) out.push([]); out[out.length - 1].push(notes[k]); }
        return out;
      };
      const a = pool(split(0, half)).bpm, b = pool(split(half, notes.length)).bpm;
      if (a && b) ev = b / a >= 1.08 ? 'up' : a / b >= 1.08 ? 'down' : 'even';
    }
    // the metronome: on through every slide — with it (its tempo within 15 %, and a steady beat) or drifted away
    let mt = 'off', mtT = null, tp = all.bpm ? Math.round(all.bpm) : null;
    if (slides.length && slides.every(sl => sl.metro)) {
      mtT = slides[0].metro;
      const near = all.bpm && Math.abs(all.bpm / mtT - 1) <= 0.15;
      mt = near && A.steadyOf(all.err) >= 1 ? 'with' : 'drift';
      if (mt === 'with') { tp = mtT; if (ev) ev = 'even'; }
    }
    const pts = slides.map(sl => sl.pts).filter(p => p > 0);
    const pt = pts.length ? Math.round(pts.reduce((a, b) => a + b, 0) / pts.length) : null;
    const d = notes.length > 1 ? Math.round(notes[notes.length - 1].t - notes[0].t) : 0;
    return { w, ws, st, sb: all.err == null ? null : Math.round(all.err * 1000) / 1000, tp, ev, mt, mtT, pt, d };
  };

  /* ---------------- judging (pure) ---------------- */
  const starsFor = pt => (pt > 0 ? RR.Points.starsFor(pt) : 0);
  const JUDGE = {
    wrong: (r, g) => r.w <= g,
    stops: (r, g) => r.st <= g,
    steady: (r, g) => A.steadyOf(r.sb) >= g,
    even: r => r.ev === 'even',
    tempo: (r, g) => r.tp != null && r.tp >= g,
    metro: r => r.mt === 'with',
    helps: (r, g) => !g.some(h => (r.h || []).includes(h)),
    score: (r, g) => starsFor(r.pt) >= g
  };
  const hasGoal = (a, k) => k in a.cols && a.cols[k] != null && !!JUDGE[k];
  /* a row against the goals: { ok: { col: true|false } (only the columns with a goal), star } */
  A.judgeRow = function (row, a) {
    const ok = {};
    let goals = 0, all = true;
    COLS.forEach(k => { if (hasGoal(a, k)) { goals++; ok[k] = !!JUDGE[k](row, a.cols[k]); if (!ok[k]) all = false; } });
    return { ok, star: goals > 0 && all };
  };
  const dayKey = ts => { const d = new Date(ts); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
  /* the counts above the table: [{ key, label, got, want, ok }] (the ones in use), and what to do for the red ones */
  A.counts = function (rows, a) {
    const stars = rows.map(r => A.judgeRow(r, a).star);
    let inrow = 0;
    for (let k = stars.length - 1; k >= 0 && stars[k]; k--) inrow++;
    const got = { plays: rows.length, stars: stars.filter(Boolean).length, inrow, days: new Set(rows.map(r => dayKey(r.at))).size };
    const LABEL = { plays: 'Play-throughs', stars: '★ Every goal', inrow: '★ In a row', days: 'Days' };
    const list = COUNTS.filter(k => a.counts[k] > 0).map(k => ({ key: k, label: LABEL[k], got: got[k], want: a.counts[k], ok: got[k] >= a.counts[k] }));
    const todo = [];
    list.filter(c => !c.ok).forEach(c => {
      const more = c.want - c.got;
      if (c.key === 'plays') todo.push('Play it ' + (more === 1 ? 'one more time' : more + ' more times') + '.');
      else if (c.key === 'stars') todo.push((more === 1 ? 'One more needs' : more + ' more need') + ' every goal green.');
      else if (c.key === 'inrow') todo.push('Your last ' + c.want + ' need every goal green, one after another.');
      else todo.push('Practise on ' + plural(more, 'more day') + '.');
    });
    return { list, todo: todo.join(' '), done: list.every(c => c.ok) };
  };

  /* ---------------- the card: the table, worked out (pure but for the date words) ---------------- */
  const HELP_ICON = { names: '🔤', colours: '🎨', staff: '📏' };
  const HELP_WORD = { names: 'letter names', colours: 'note colours', staff: 'staff colours' };
  const EVEN_WORD = { even: 'Even', up: 'Sped up', down: 'Slowed down' };
  const METRO_WORD = { with: 'With it', drift: 'Drifted', off: 'Off' };
  const stars = n => '★'.repeat(n);
  const HEAD = { wrong: 'Wrong notes', where: 'Where', stops: 'Stops', steady: 'Steady beat', even: 'Even tempo', tempo: 'Tempo',
    metro: 'Metronome', helps: 'Helps', listen: 'Listened', score: 'Score' };
  A.HEAD = HEAD;
  A.goalText = function (k, g) {
    if (g == null) return '';
    if (k === 'wrong') return g ? '≤ ' + g : 'None';
    if (k === 'stops') return g ? '≤ ' + g : 'None';
    if (k === 'steady') return STEADY[g] + (g < 3 ? ' or better' : '');
    if (k === 'even') return 'Even';
    if (k === 'tempo') return '≥ ' + g;
    if (k === 'metro') return 'With it';
    if (k === 'helps') { const w = g.map(h => HELP_WORD[h]); return w.join(', ').replace(/^./, c => c.toUpperCase()) + ' off'; }
    if (k === 'score') return stars(g) + (g < 3 ? ' or better' : '');
    return '';
  };
  function cellOf(k, r) {
    if (k === 'wrong') return { t: String(r.w) };
    if (k === 'where') return { strip: (r.ws || []).map(n => (n > 0 ? 1 : 0)) };
    if (k === 'stops') return { t: String(r.st) };
    if (k === 'steady') return { t: A.steadyOf(r.sb) < 0 ? '—' : STEADY[A.steadyOf(r.sb)] };
    if (k === 'even') return { t: EVEN_WORD[r.ev] || '—' };
    if (k === 'tempo') return { t: r.tp ? String(r.tp) : '—' };
    if (k === 'metro') return { t: METRO_WORD[r.mt] || 'Off' };
    if (k === 'helps') return { t: (r.h || []).map(h => HELP_ICON[h]).join(' ') || 'None' };
    if (k === 'listen') return { t: r.li ? '🎧' : '' };
    if (k === 'score') return { t: starsFor(r.pt) ? stars(starsFor(r.pt)) : '—' };
    return { t: '' };
  }
  A.when = function (ts, now) {
    const d = new Date(ts), n = new Date(now || Date.now());
    const time = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    if (d.toDateString() === n.toDateString()) return 'Today ' + time;
    if (n - d < 6 * DAY) return d.toLocaleDateString(undefined, { weekday: 'short' }) + ' ' + time;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + time;
  };
  /* rec: { rows, stopped, listens }; opt: { now, link, newest (only the newest row, for the end card) } */
  A.card = function (a, rec, opt) {
    opt = opt || {};
    const rows = (rec && rec.rows) || [];
    const shown = COLS.filter(k => k in a.cols);
    const c = A.counts(rows, a);
    const cols = [{ key: 'when', label: 'When', goal: '' }].concat(shown.map(k => ({ key: k, label: HEAD[k], goal: A.goalText(k, a.cols[k]) })));
    const out = rows.map((r, i) => {
      const j = A.judgeRow(r, a);
      return { n: i + 1, star: j.star, cells: [{ t: A.when(r.at, opt.now) }].concat(shown.map(k => Object.assign(cellOf(k, r), k in j.ok ? { ok: j.ok[k] } : {}))) };
    }).reverse();
    const want = a.counts.plays, more = want - rows.length;
    const foot = [];
    if (rec && rec.stopped) foot.push(plural(rec.stopped, 'start') + ' that stopped before the end');
    if (rec && rec.listens) foot.push('Listen pressed ' + plural(rec.listens, 'time'));
    return {
      v: 1, kind: 'table', app: 'Melody Reader', id: a.id, title: a.name, note: a.note,
      counts: c.list.map(x => ({ label: x.label, got: x.got, want: x.want, ok: x.ok })), todo: c.todo, done: c.done,
      cols: cols.map(x => ({ label: x.label, goal: x.goal })),
      next: more > 0 ? { n: rows.length + 1, text: 'Play it through to fill this row · ' + (more === 1 ? '1 more to go' : more + ' more to go') } : null,
      rows: opt.newest ? out.slice(0, 1) : out,
      foot: foot.length ? 'Also: ' + foot.join(' · ') : '',
      link: opt.link || '', made: new Date(opt.now || Date.now()).toISOString()
    };
  };
  /* the card as a table, for Melody Reader's own pages (the end card, Library → 📊 My stats). The Classroom draws
     the same card with its own copy of this (classroom/stats.js) */
  const esc = s => RR.esc(s);
  A.tableHtml = function (card, o) {
    o = o || {};
    const cell = c => {
      if (c.strip) return '<td><span class="as-strip">' + c.strip.map(x => '<i' + (x ? ' class="r"' : '') + '></i>').join('') + '</span></td>';
      const cls = c.ok === true ? ' class="as-ok"' : c.ok === false ? ' class="as-bad"' : '';
      return '<td' + cls + '>' + esc(c.t) + (c.ok === true ? ' ✓' : c.ok === false ? ' ✗' : '') + '</td>';
    };
    let h = '<div class="as-wrap"><table class="as-table"><thead><tr><th>#</th>' + card.cols.map(c => '<th>' + esc(c.label) + '</th>').join('') + '</tr></thead><tbody>' +
      '<tr class="as-goal"><td>Goal</td>' + card.cols.map(c => '<td>' + (c.goal ? esc(c.goal) : '') + '</td>').join('') + '</tr>';
    if (card.next && !o.noNext) h += '<tr class="as-next"><td>#' + card.next.n + '</td><td colspan="' + card.cols.length + '">' + esc(card.next.text) + '</td></tr>';
    card.rows.forEach(r => { h += '<tr' + (r.star ? ' class="as-star"' : '') + '><td>#' + r.n + (r.star ? ' <b>★</b>' : '') + '</td>' + r.cells.map(cell).join('') + '</tr>'; });
    if (!card.rows.length && !card.next) h += '<tr><td colspan="' + (card.cols.length + 1) + '">No play-throughs yet.</td></tr>';
    return h + '</tbody></table></div>';
  };
  A.countsHtml = card => '<div class="as-counts">' + card.counts.map(c => '<span class="as-count ' + (c.ok ? 'ok' : 'bad') + '">' + (c.ok ? '✓ ' : '✗ ') + esc(c.label) + ' ' + c.got + ' of ' + c.want + '</span>').join('') + '</div>' +
    (card.todo ? '<p class="as-todo">' + esc(card.todo) + '</p>' : '');

  /* ---------------- the record: this device's rows, by assignment ---------------- */
  function readAll() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      return d && d.v === 1 && d.a && typeof d.a === 'object' ? d : { v: 1, a: {} };
    } catch (e) { return { v: 1, a: {} }; }
  }
  function writeAll(d) {
    const now = Date.now();
    Object.keys(d.a).forEach(id => { if (!(d.a[id].last > now - KEEP_DAYS * DAY)) delete d.a[id]; });
    try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; }
  }
  A.record = function (id) {
    const r = readAll().a[id];
    return r && Array.isArray(r.rows) ? { rows: r.rows, stopped: r.stopped | 0, listens: r.listens | 0 } : { rows: [], stopped: 0, listens: 0 };
  };
  function change(id, fn) {
    const d = readAll(), r = d.a[id] = d.a[id] && typeof d.a[id] === 'object' ? d.a[id] : { rows: [], stopped: 0, listens: 0, first: Date.now() };
    if (!Array.isArray(r.rows)) r.rows = [];
    fn(r);
    if (r.rows.length > MAX_ROWS) r.rows.splice(0, r.rows.length - MAX_ROWS);
    r.last = Date.now();
    writeAll(d);
  }

  /* ================= the tracker: the assignment open on this page ================= */
  let open = null;        // { a, from, to, look, tempo, link }
  let cur = null;         // the play-through under way: { next, slides: [], helps: Set }
  let wrongHere = 0, wrongAt = -1;     // wrong bars on the slide being played (kept through ↻)
  let listened = false;
  const subs = new Set();
  A.on = () => !!open;
  A.get = () => (open ? open.a : null);
  A.range = () => (open ? [open.from, open.to] : null);
  /* app.js, with a lesson link that has one: { a (clean), teach (lesson.js readTeach), tempo, link } */
  A.open = function (o) {
    const a = o && A.clean(o.a);
    if (!a) return false;
    const t = o.teach || {}, L = RR.teachLevel(t.id);
    const n = L ? L.ex.length : 1, s = t.song || {};
    const from = Math.max(0, Math.min(n - 1, s.from | 0)), to = Math.max(from, Math.min(n - 1, s.to == null ? n - 1 : s.to | 0));
    open = { a, from, to, look: RR.clone(t.look || RR.TEACH_LOOK), tempo: o.tempo || RR.TEMPO.DEFAULT, link: o.link || '', auto: s.auto !== false };
    cur = null; wrongHere = 0; wrongAt = -1; listened = false;
    if (a.tempo) open.tempo = Math.max(a.tempo.min, Math.min(a.tempo.max, open.tempo));
    document.documentElement.classList.add('as-on');
    OFFS.forEach(k => document.documentElement.classList.toggle('as-no-' + k, a.off.includes(k)));
    return true;
  };
  A.locked = k => !!(open && open.a.lock.includes(k));
  A.isOff = k => !!(open && open.a.off.includes(k));
  A.tempoRule = () => (open ? open.a.tempo : null);
  A.tempoLocked = () => !!(open && open.a.tempo && open.a.tempo.min === open.a.tempo.max);
  A.clampTempo = t => { const r = A.tempoRule(); return r ? Math.max(r.min, Math.min(r.max, t)) : t; };
  /* what the practice it plays with takes from the assignment (teach.js practiceOf): the bars' text, the hint, the
     greyed bars, Listen there or not */
  A.practiceExtras = function () {
    if (!open) return null;
    const x = open.a.x;
    return { letters: x.bars === 'letters' || x.bars === 'both', nums: x.bars === 'numbers' || x.bars === 'both', glow: x.glow, grey: x.grey,
      playHidden: open.a.off.includes('listen') };
  };
  const emit = () => subs.forEach(fn => { try { fn(); } catch (e) { /* a listener in another page that went away */ } });

  // a wrong bar (game.js judgeFind): counted for the slide on screen, through ↻ too
  A.wrong = function () {
    if (!open || !RR.Teach.songMode()) return;
    if (wrongAt !== RR.Teach.at) { wrongAt = RR.Teach.at; wrongHere = 0; }
    wrongHere++;
  };
  // Listen pressed (game.js hearIt, as it starts)
  A.listen = function () {
    if (!open) return;
    listened = true;
    change(open.a.id, r => { r.listens = (r.listens | 0) + 1; });
  };
  const helpsNow = () => {
    const l = RR.Tools.look(), h = [];
    if (l.labels !== 'none') h.push('names');
    if (l.colour !== 'black') h.push('colours');
    if (l.staff !== 'plain') h.push('staff');
    return h;
  };
  function broke() {
    if (cur && cur.slides.length) change(open.a.id, r => { r.stopped = (r.stopped | 0) + 1; });
    cur = null;
  }
  /* a slide played through the Songs way (teach.js songAdvance, before it moves on). running: with the metronome.
     → the newest row, when this finished a play-through */
  A.slideDone = function (running) {
    if (!open || !RR.Teach.songMode()) return null;
    A.lastRow = null;                       // set again below only when this slide finished a play-through
    const G = RR.Game, i = RR.Teach.at;
    const wrong = wrongAt === i ? wrongHere : 0;
    wrongHere = 0; wrongAt = -1;
    if (G.mode.practice || RR.Tools.kbdOn()) { broke(); return null; }      // Practice on: practising, not a play-through
    if (i === open.from) { if (cur && cur.slides.length) broke(); cur = { next: i, slides: [], helps: new Set(), t0: Date.now() }; }
    if (!cur || i !== cur.next) { broke(); return null; }                     // skipped, or went back: not straight through
    const idx = G.evs.map((e, k) => (e.rest ? -1 : k)).filter(k => k >= 0);
    const time = k => (G.firstAt[k] != null ? G.firstAt[k] : G.times[k]);
    let pts = null;
    try { pts = RR.Points.score({ starts: idx.map(k => G.evs[k].start), times: idx.map(time), tries: idx.map(k => G.tries[k]), metro: running && G.run ? G.run.tempo : null }).pts; } catch (e) { /* no points */ }
    cur.slides.push({
      len: G.evs.reduce((a, e) => a + e.t, 0), beat: RR.meter(G.card.time).beatTicks,
      notes: idx.map(k => ({ s: G.evs[k].start, t: time(k) })), wrong,
      metro: running && G.run ? G.run.tempo : null, pts
    });
    helpsNow().forEach(h => cur.helps.add(h));
    cur.next = i + 1;
    if (i < open.to) return null;
    // the last slide: a play-through — a row
    const row = Object.assign({ at: Date.now() }, A.measure(cur.slides), { h: HELPS.filter(h => cur.helps.has(h)), li: listened ? 1 : 0 });
    cur = null; listened = false;
    change(open.a.id, r => { r.rows.push(row); });
    A.lastRow = row;
    emit();
    return row;
  };
  A.cardNow = () => (open ? A.card(open.a, A.record(open.a.id), { link: open.link }) : null);
  /* a row in words (the end card, a section's toast): ★ — or which goals it missed */
  A.rowWords = function (row) {
    if (!open || !row) return '';
    const n = A.record(open.a.id).rows.length, j = A.judgeRow(row, open.a), miss = Object.keys(j.ok).filter(k => !j.ok[k]);
    const head = 'Play-through #' + n;
    if (j.star) return head + ': ★ every goal!';
    if (!Object.keys(j.ok).length) return head + ' is in your table.';
    return head + ' · not yet: ' + miss.map(k => A.HEAD[k] + ' ' + cellOf(k, row).t + ' (goal: ' + A.goalText(k, open.a.cols[k]) + ')').join(' · ');
  };
  /* the end card's table: the goal row and the newest row only */
  A.newestHtml = function () {
    if (!open) return '';
    const c = A.card(open.a, A.record(open.a.id), { newest: true });
    return A.tableHtml(c, { noNext: true });
  };
  /* ↺ Clear All in the Classroom (and the Library's Start over): the look and tempo the teacher set, the first slide,
     the metronome off. The rows stay (the table is the record) */
  A.startOver = function () {
    if (!open) return { ok: false };
    const G = RR.Game;
    try {
      RR.Tools.kbd(false); RR.Tools.close();
      RR.lessonLook = RR.clone(open.look);
      G.tempo = open.tempo;
      if (G.mode.song) { G.mode.practice = false; G.mode.auto = open.auto; }
      RR.Board.hideRound();
      G.overlay = false;
      cur = null; wrongHere = 0; wrongAt = -1;
      RR.Teach.go(open.from);
      G.setMetro('off');
      ['colour', 'labels'].forEach(k => { if (G.setup) G.setup[k] = open.look[k]; if (G.base) G.base[k] = open.look[k]; });
      G.draw();
      return { ok: true };
    } catch (e) { console.error('Start over:', e); return { ok: false }; }
  };

  /* ---------------- for the Classroom (same site, so it can call in) ---------------- */
  window.MelodyReaderWork = {
    version: 1,
    assignment: () => (open ? { id: open.a.id, title: open.a.name } : null),
    summary() {
      if (!open) return null;
      const c = A.counts(A.record(open.a.id).rows, open.a), first = c.list[0];
      return { done: c.done, got: first ? first.got : 0, want: first ? first.want : 0, counts: c.list };
    },
    card: () => A.cardNow(),
    onChange(fn) { if (typeof fn !== 'function') return () => {}; subs.add(fn); return () => subs.delete(fn); },
    startOver: () => A.startOver(),
    stop() { try { RR.Game.pause(); RR.Game.setMetro('off'); } catch (e) { /* fine */ } }
  };
})();
