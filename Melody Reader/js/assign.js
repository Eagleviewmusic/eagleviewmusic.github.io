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
  // { v: 1, a: { <assignment id>: { rows: [...], stopped, listens, first, last } } }. The Classroom reads `rows.length`
  // here directly for its "3 of 5 songs" (classroom-core.js C.mrPlays): keep that shape, or change both.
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
  const COLS = ['wrong', 'where', 'stops', 'steady', 'even', 'tempo', 'metro', 'helps', 'listen', 'ontime', 'score'];
  // in every table, whatever the teacher chose (2026-12-09, Melody Reader Design/CLASSROOM-BOARDS.md §3)
  const ALWAYS = ['ontime', 'score'];
  A.ALWAYS = ALWAYS;
  const COUNTS = ['plays', 'stars', 'inrow', 'days'];
  const LOCKS = ['colour', 'staff', 'labels', 'beat', 'auto'];
  const OFFS = ['listen', 'practice', 'kbd'];
  const HELPS = ['names', 'colours', 'staff'];
  const STEADY = ['Not yet', 'Mostly steady', 'Steady', 'Rock steady'];
  A.COLS = COLS; A.COUNTS = COUNTS; A.LOCKS = LOCKS; A.OFFS = OFFS; A.HELPS = HELPS; A.STEADY = STEADY;
  const int = (v, lo, hi) => { const n = Math.round(+v); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : null; };
  const str = (v, max) => RR.clip((typeof v === 'string' ? v : '').replace(/[\u0000-\u001f]/g, ' ').trim(), max);

  /* the goal a column may have: null = just shown; undefined = not a goal it can have */
  const GOALS = {
    wrong: v => int(v, 0, 99), stops: v => int(v, 0, 99), steady: v => int(v, 1, 3), even: v => (v === true ? true : null),
    tempo: v => int(v, 30, 200), metro: v => (v === true ? true : null), ontime: v => int(v, 1, 100),
    // the score out of 100 (a goal of 1–3 is from when the column showed stars: ★ 50 · ★★ 75 · ★★★ 85)
    score: v => { const n = int(v, 1, 100); return n == null ? null : n <= 3 ? [50, 75, 85][n - 1] : Math.max(50, n); },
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
     slides: [{ len (ticks), beat (a beat's ticks), notes: [{ s (start tick in the slide), t (seconds) }], wrong (bars),
                miss (notes with a wrong bar, through ↻), metro (the metronome's tempo while it was going through the
                whole slide, else null), pts (1–20) }]
     → { w, ws, st, sb, tp, ev, mt, mtT, pt, d, mn (wrong notes), on (On time %, or null), sc (the score),
         sp (Steady beat %, or null; a row from before 2026-12-09 has none) } */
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

  /* ---------------- the score out of 100 (2026-12-09, pure) ----------------
     Melody Reader Design/CLASSROOM-BOARDS.md §3, the user's curve: "100 should be at 132 bpm, and the rhythm has to be
     almost perfect all the way through … around 95, the notes are perfect, the rhythmic accuracy can accept a spot
     or two … 90 … if I just played it without drilling it, 90 would be my natural score … 85, the notes are all
     correct, the rhythms are mostly there … 80, it's ok to miss a note … 75 two or three wrong notes, and below
     that, it drops till 50 just because you reached the end".
       no wrong notes    83 + rhythm points (by On time) + tempo points (by the player's tempo)
       wrong notes       83 − 3 for each of the first three, − 2 for each after; rhythm and tempo move it 2 either way
       everyone          − 2 for each stop; never under 50 or over 100; rounded DOWN (only everything reaches 100)
     On time: the share of notes within a tenth of a quarter of where a steady beat puts them, that beat drawn
     through the eight notes nearest it (the note itself left out), inside its stretch between stops — so a player
     who slowly speeds up isn't marked off on every note (Even tempo shows that).
     SCORE holds every number, to be tuned on the teacher's own cold play-throughs (the score lab, below). */
  const SCORE = A.SCORE = {
    base: 83, onTime: 0.10, around: 4,
    rhythm: [[0.40, 0], [0.60, 2], [0.85, 5], [0.95, 10], [0.98, 12]],
    tempoFrom: 72, tempoPer: 12, tempoMax: 5,
    wrongFirst: 3, wrongFirstN: 3, wrongAfter: 2, wrongSwing: 2,
    stop: 2, floor: 50
  };
  const lerp = (x, pts) => {
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (x - a) / (b - a); }
    return pts[pts.length - 1][1];
  };
  // stretches: [[{ s (ticks), t (seconds) }]] → the share of the notes on time (0–1), or null (too few notes to judge).
  // Each note against a steady line through the 8 notes nearest it in its stretch (4 either side, more on one side
  // at a stretch's ends), itself left out; a neighbour that is off itself is left out too and the line drawn again,
  // so one late note marks only itself (a line through 4 points bends to a bad one and marks a good note off).
  const lineThrough = pts => {
    const ms = pts.reduce((a, x) => a + x.s, 0) / pts.length, mt = pts.reduce((a, x) => a + x.t, 0) / pts.length;
    let cov = 0, vs = 0;
    pts.forEach(x => { cov += (x.s - ms) * (x.t - mt); vs += (x.s - ms) ** 2; });
    const b = vs ? cov / vs : 0;                            // seconds a tick (a sixteenth)
    return { b, at: s => mt + b * (s - ms) };
  };
  A.onTime = function (stretches) {
    let ok = 0, n = 0;
    const W = SCORE.around;
    stretches.forEach(seg => {
      for (let k = 0; k < seg.length; k++) {
        const lo = Math.max(0, Math.min(k - W, seg.length - 1 - 2 * W)), hi = Math.min(seg.length - 1, lo + 2 * W), nb = [];
        for (let j = lo; j <= hi; j++) if (j !== k) nb.push(seg[j]);
        if (nb.length < 4) continue;
        let f = lineThrough(nb);
        if (!(f.b > 0)) { n++; continue; }
        const tol = b => SCORE.onTime * 4 * b;             // a tenth of a quarter
        const keep = nb.filter(x => Math.abs(x.t - f.at(x.s)) <= tol(f.b));
        if (keep.length >= 3 && keep.length < nb.length) { const g = lineThrough(keep); if (g.b > 0) f = g; }
        n++;
        if (Math.abs(seg[k].t - f.at(seg[k].s)) <= tol(f.b)) ok++;
      }
    });
    return n ? ok / n : null;
  };
  /* ON TIME FOR A FEW NOTES (2026-12-17, the Rounds: Levels 1–3 are one bar — two to four notes, too few for A.onTime,
     which needs four neighbours): one line through each stretch of three or more notes; while a note is off it by more
     than a tenth of a quarter (and more than two are left), the one furthest off is dropped and the line drawn again.
     The notes left on it are on time — one late note of four is 75 %, not its neighbours too. Only when A.onTime can
     judge nothing (A.measure `short`), so the Classroom's play-throughs are as they were. → 0–1, or null */
  A.onTimeFew = function (stretches) {
    let ok = 0, n = 0;
    stretches.forEach(seg => {
      if (seg.length < 3) return;
      let keep = seg.slice();
      while (keep.length > 2) {
        const f = lineThrough(keep);
        if (!(f.b > 0)) { keep = []; break; }
        const tol = SCORE.onTime * 4 * f.b;
        let worst = -1, far = tol;
        keep.forEach((x, i) => { const d = Math.abs(x.t - f.at(x.s)); if (d > far) { far = d; worst = i; } });
        if (worst < 0) break;
        keep.splice(worst, 1);
      }
      n += seg.length; ok += keep.length;
    });
    return n ? ok / n : null;
  };
  /* STEADY BEAT as a share (2026-12-09, the user: "steady beat (and can we get that as a percentage?)"): each note
     against the note about two beats before it — the tempo between the two within a tenth of the player's own (the
     middle of all of them) is steady. On time asks whether a note sits right among its neighbours; this asks whether
     the beat itself held: a hesitation, a stop, a rush or a drag through a passage marks the notes it reaches, while
     natural breathing of a few percent, and small slips either side of the beat, don't.
     notes: [{ s (ticks), t (seconds) }] in order, the whole play-through; beat: a beat's ticks → 0–1, or null (fewer
     than four notes two beats on from another) */
  const STEADY_SPAN = 2, STEADY_TOL = 0.10;
  A.steadyShare = function (notes, beat) {
    const span = STEADY_SPAN * (beat || 4), r = [];
    for (let k = 1; k < notes.length; k++) {
      let j = k - 1;
      while (j >= 0 && notes[k].s - notes[j].s < span) j--;
      if (j < 0) continue;
      const dt = notes[k].t - notes[j].t;
      r.push(dt > 0 ? (notes[k].s - notes[j].s) / dt : 0);
    }
    if (r.length < 4) return null;
    const mid = median(r);
    return mid > 0 ? r.filter(x => Math.abs(x / mid - 1) <= STEADY_TOL).length / r.length : null;
  };
  // r: { on (0–100, or null: too few notes to judge, counted as on time), tp (BPM), mn (wrong notes), st (stops) }
  A.scoreOf = function (r) {
    const S = SCORE, on = r.on == null ? 1 : r.on / 100, m = r.mn | 0;
    const R = lerp(on, S.rhythm), P = r.tp ? Math.max(0, Math.min(S.tempoMax, (r.tp - S.tempoFrom) / S.tempoPer)) : 0;
    const top = S.rhythm[S.rhythm.length - 1][1] + S.tempoMax;
    let s = !m ? S.base + R + P
      : S.base - S.wrongFirst * Math.min(m, S.wrongFirstN) - S.wrongAfter * Math.max(0, m - S.wrongFirstN) + ((R + P) / top * 2 - 1) * S.wrongSwing;
    s -= S.stop * (r.st | 0);
    return Math.max(S.floor, Math.min(100, Math.floor(s + 1e-9)));
  };
  /* THE SCORE IN PARTS (2026-12-10, the user: "the top shows the different contributors that led to their score like
     correct notes +83 Rhythm +0 Tempo +5 and then have that equal 88. Maybe that will get them to think in those terms
     change their approach"): A.scoreOf taken apart into whole numbers that add up to it exactly. With wrong notes,
     rhythm and tempo only move the score 2 either way (SCORE.wrongSwing), so their parts are their shares of that and
     the 2 it can lose comes off the notes: 83 − 3 a wrong note … − 2, then rhythm and tempo add 0–4 between them.
     Each part rounded down, the point left over to the larger remainder; `end` lifts a score to the floor (50, for
     reaching the end). r: as scoreOf → { notes, rhythm, tempo, stops, end, sc (= A.scoreOf(r)),
     max: { notes, rhythm, tempo } (what each could add on this run), mn, st } */
  A.scoreParts = function (r) {
    const S = SCORE, on = r.on == null ? 1 : r.on / 100, m = r.mn | 0, st = r.st | 0;
    const R = lerp(on, S.rhythm), P = r.tp ? Math.max(0, Math.min(S.tempoMax, (r.tp - S.tempoFrom) / S.tempoPer)) : 0;
    const rTop = S.rhythm[S.rhythm.length - 1][1], k = m ? 2 * S.wrongSwing / (rTop + S.tempoMax) : 1;
    const notes = m ? S.base - S.wrongFirst * Math.min(m, S.wrongFirstN) - S.wrongAfter * Math.max(0, m - S.wrongFirstN) - S.wrongSwing : S.base;
    const whole = (a, b) => {
      const t = Math.floor(a + b + 1e-9);
      let x = Math.floor(a + 1e-9), y = Math.floor(b + 1e-9);
      if (x + y < t) { if (a - x >= b - y) x++; else y++; }
      return [x, y];
    };
    const [rhythm, tempo] = whole(R * k, P * k), [rMax, tMax] = whole(rTop * k, S.tempoMax * k);
    const stops = -S.stop * st, raw = notes + rhythm + tempo + stops, sc = Math.max(S.floor, Math.min(100, raw));
    return { notes, rhythm, tempo, stops, end: sc - raw, sc, max: { notes: S.base, rhythm: rMax, tempo: tMax }, mn: m, st };
  };

  /* opts.short (2026-12-17, the Rounds' melodies — A.scoreMelody): a melody too short for On time (no stretch of five
     notes) is judged by A.onTimeFew instead, and two notes give their tempo. The Classroom's play-throughs never pass
     it, so their scores are as they were. */
  A.measure = function (slides, opts) {
    const short = !!(opts && opts.short);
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
    if (tp == null && short && notes.length >= 2 && !st) {                 // two notes: their spacing is a tempo
      const a = notes[0], b = notes[notes.length - 1], bpm = b.t > a.t && b.s > a.s ? 15 * (b.s - a.s) / (b.t - a.t) : 0;
      if (bpm >= 30) tp = Math.round(bpm);
    }
    if (slides.length && slides.every(sl => sl.metro)) {
      mtT = slides[0].metro;
      const near = all.bpm && Math.abs(all.bpm / mtT - 1) <= 0.15;
      mt = near && A.steadyOf(all.err) >= 1 ? 'with' : 'drift';
      if (mt === 'with') { tp = mtT; if (ev) ev = 'even'; }
    }
    const pts = slides.map(sl => sl.pts).filter(p => p > 0);
    const pt = pts.length ? Math.round(pts.reduce((a, b) => a + b, 0) / pts.length) : null;
    const d = notes.length > 1 ? Math.round(notes[notes.length - 1].t - notes[0].t) : 0;
    // the score (2026-12-09): wrong notes = the notes a wrong bar was struck for (a slide's miss; before that, its
    // wrong bars), On time, the score
    const mn = slides.reduce((a, sl) => a + (sl.miss != null ? sl.miss | 0 : sl.wrong | 0), 0);
    let share = A.onTime(stretches);
    if (share == null && short) share = A.onTimeFew(stretches);
    const on = share == null ? null : Math.round(share * 100);
    const sc = A.scoreOf({ on, tp, mn, st });
    // steady beat as a share (2026-12-09): not in the score, shown beside it
    const steady = A.steadyShare(notes, beat), sp = steady == null ? null : Math.round(steady * 100);
    return { w, ws, st, sb: all.err == null ? null : Math.round(all.err * 1000) / 1000, tp, ev, mt, mtT, pt, d, mn, on, sc, sp };
  };

  /* ONE MELODY, SCORED THE CLASSROOM'S WAY (2026-12-17, the user: "I want the scoring mechanism used in the Classroom
     version of Melody Reader to be applied to the other score-related systems in melody reader so it's more
     consistent"): a melody in a Round, a Game, Endless, Beat the clock or a Battle is a play-through of one slide —
     A.measure (short melodies allowed) → A.scoreOf, out of 100, its parts adding up to it (A.scoreParts). It replaced
     points.js score (1–20). Pure. o = { starts (ticks), times (seconds; a note with a slip: the first bar struck for
     it), tries (the slips on each note), metro (the metronome's tempo while it went, or null), beat (a beat's ticks),
     len (the melody's ticks) } → { sc, on, tp, mn, st, sp, parts, stars (1–3), pace ('slow'|'moderate'|'fast', by
     the player's tempo, or null), word } */
  A.scoreMelody = function (o) {
    const notes = [];
    o.starts.forEach((s, k) => { const t = o.times[k]; if (t != null && isFinite(t)) notes.push({ s, t }); });
    const tries = o.tries || [], mn = tries.filter(t => t > 0).length, wrong = tries.reduce((a, t) => a + (t | 0), 0);
    const m = A.measure([{ len: o.len || 0, beat: o.beat || 4, notes, wrong, miss: mn, metro: o.metro || null }], { short: true });
    return { sc: m.sc, on: m.on, tp: m.tp, mn: m.mn, st: m.st, sp: m.sp, parts: A.scoreParts(m), stars: A.starsOf(m.sc),
      pace: m.tp ? RR.Points.paceAt(m.tp).id : null, word: m.mn ? 'Found them all!' : 'Every note right!' };
  };
  /* the stars a score is worth (the level ladder, a round's ★★ for the next level): ★ 50 · ★★ 75 · ★★★ 85 — the same
     marks a Score goal of 1–3 stars became (GOALS.score) */
  const STAR_AT = A.STAR_AT = [50, 75, 85];
  A.starsOf = sc => (sc >= STAR_AT[2] ? 3 : sc >= STAR_AT[1] ? 2 : sc >= STAR_AT[0] ? 1 : 0);
  /* a score's parts as words, for a screen reader and a toast: "Correct notes 83 + Rhythm 5 + Tempo 2 = 90" */
  A.partsWords = function (p) {
    if (!p) return '';
    return 'Correct notes ' + p.notes + ' + Rhythm ' + p.rhythm + ' + Tempo ' + p.tempo + (p.stops ? ' − Stops ' + -p.stops : '') +
      (p.end ? ' + Reached the end ' + p.end : '') + ' = ' + p.sc;
  };
  /* parts added together (a round's melodies: the round's score is their sum, 2026-12-17, the user's "Add them up") —
     each part, and what it could have been, summed; still adds up to the sum of the scores */
  A.addParts = function (list) {
    const out = { notes: 0, rhythm: 0, tempo: 0, stops: 0, end: 0, sc: 0, max: { notes: 0, rhythm: 0, tempo: 0 }, mn: 0, st: 0, n: 0 };
    (list || []).forEach(p => {
      if (!p) return;
      ['notes', 'rhythm', 'tempo', 'stops', 'end', 'sc', 'mn', 'st'].forEach(k => { out[k] += p[k] | 0; });
      ['notes', 'rhythm', 'tempo'].forEach(k => { out.max[k] += p.max ? p.max[k] | 0 : 0; });
      out.n++;
    });
    return out;
  };

  /* ---------------- judging (pure) ---------------- */
  const JUDGE = {
    wrong: (r, g) => (r.mn != null ? r.mn : r.w) <= g,
    stops: (r, g) => r.st <= g,
    steady: (r, g) => A.steadyOf(r.sb) >= g,
    even: r => r.ev === 'even',
    tempo: (r, g) => r.tp != null && r.tp >= g,
    metro: r => r.mt === 'with',
    helps: (r, g) => !g.some(h => (r.h || []).includes(h)),
    ontime: (r, g) => r.on != null && r.on >= g,
    score: (r, g) => r.sc != null && r.sc >= g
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
  const HEAD = { wrong: 'Wrong notes', where: 'Where', stops: 'Stops', steady: 'Steady beat', even: 'Even tempo', tempo: 'Tempo',
    metro: 'Metronome', helps: 'Helps', listen: 'Listened', ontime: 'On time', score: 'Score' };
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
    if (k === 'ontime') return g + '% or more';
    if (k === 'score') return g + ' or more';
    return '';
  };
  function cellOf(k, r) {
    if (k === 'wrong') return { t: String(r.mn != null ? r.mn : r.w) };
    if (k === 'where') return { strip: (r.ws || []).map(n => (n > 0 ? 1 : 0)) };
    if (k === 'stops') return { t: String(r.st) };
    if (k === 'steady') return { t: A.steadyOf(r.sb) < 0 ? '—' : STEADY[A.steadyOf(r.sb)] };
    if (k === 'even') return { t: EVEN_WORD[r.ev] || '—' };
    if (k === 'tempo') return { t: r.tp ? String(r.tp) : '—' };
    if (k === 'metro') return { t: METRO_WORD[r.mt] || 'Off' };
    if (k === 'helps') return { t: (r.h || []).map(h => HELP_ICON[h]).join(' ') || 'None' };
    if (k === 'listen') return { t: r.li ? '🎧' : '' };
    if (k === 'ontime') return { t: r.on != null ? r.on + '%' : '—' };
    if (k === 'score') return { t: r.sc != null ? String(r.sc) : '—' };
    return { t: '' };
  }
  A.when = function (ts, now) {
    const d = new Date(ts), n = new Date(now || Date.now());
    const time = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    if (d.toDateString() === n.toDateString()) return 'Today ' + time;
    if (n - d < 6 * DAY) return d.toLocaleDateString(undefined, { weekday: 'short' }) + ' ' + time;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + time;
  };
  // the best score (the newest of equals): the Classroom's boards and summaries (CLASSROOM-BOARDS.md §4, §6)
  // → { sc, n (its play-through), mn, on, tp, sp } or null (no row has a score)
  A.bestOf = function (rows) {
    let best = null;
    (rows || []).forEach((r, i) => { if (r.sc != null && (!best || r.sc >= best.sc)) best = { sc: r.sc, n: i + 1, mn: r.mn != null ? r.mn : r.w, on: r.on, tp: r.tp, sp: r.sp != null ? r.sp : null }; });
    return best;
  };
  /* the play-throughs as numbers, newest first (2026-12-09, the Classroom's stats sheet: "score, play throughs, wrong
     notes, on time, Tempo, steady beat"): [{ n, at (ms), sc, mn, on, tp, sp }] — null where a row has none */
  const num = v => (v == null || !isFinite(+v) ? null : +v);
  A.runsOf = rows => (rows || []).map((r, i) => ({ n: i + 1, at: num(r.at), sc: num(r.sc), mn: num(r.mn != null ? r.mn : r.w),
    on: num(r.on), tp: num(r.tp), sp: num(r.sp) })).reverse();
  /* rec: { rows, stopped, listens }; opt: { now, link, newest (only the newest row, for the end card) } */
  A.card = function (a, rec, opt) {
    opt = opt || {};
    const rows = (rec && rec.rows) || [];
    const shown = COLS.filter(k => k in a.cols || ALWAYS.includes(k));
    const c = A.counts(rows, a);
    const best = A.bestOf(rows);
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
      rows: opt.newest ? out.slice(0, 1) : out, best, plays: rows.length,
      // (2026-12-09) every play-through as numbers, for the Classroom's stats sheet (classroom/stats.js)
      runs: opt.newest ? [] : A.runsOf(rows),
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
    return RR.save(KEY, d);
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
    return writeAll(d);
  }

  /* ================= the tracker: the assignment open on this page ================= */
  let open = null;        // { a, from, to, look, tempo, link }
  let cur = null;         // the play-through under way: { next, slides: [], helps: Set }
  let wrongHere = 0, wrongAt = -1;     // wrong bars on the slide being played (kept through ↻)
  let missHere = new Set();            // and the notes they were struck for (the score's wrong notes, through ↻ too)
  let listened = false;
  const subs = new Set();
  /* CLASSROOM MODE (2026-12-09, Melody Reader Design/CLASSROOM-BOARDS.md §2; the user: "if the student presses the
     melody reader logo or the arrow next to it, it leads them to the landing page … Lets remove those links … the
     library is also not necessary here"): an assignment opened inside the Classroom (its page frames this one, same
     site) has no way out of the songs. No Home, the logo a plain label, no Library, and every back door shut at the
     door itself (home.js View, melodies.js open, library.js Lib.open, lesson.js leave), so one missed button still
     leads nowhere. Outside the Classroom nothing changes. */
  const framedByClassroom = (() => { try { return window.parent !== window && !!window.parent.Classroom; } catch (e) { return false; } })();
  A.inClass = () => !!open && framedByClassroom;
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
    open = { a, from, to, look: RR.clone(t.look || RR.TEACH_LOOK), tempo: o.tempo || RR.TEMPO.DEFAULT, link: o.link || '', auto: s.auto !== false,
      song: L ? L.title || '' : '' };
    cur = null; wrongHere = 0; wrongAt = -1; missHere = new Set(); listened = false;
    if (a.tempo) open.tempo = Math.max(a.tempo.min, Math.min(a.tempo.max, open.tempo));
    document.documentElement.classList.add('as-on');
    OFFS.forEach(k => document.documentElement.classList.toggle('as-no-' + k, a.off.includes(k)));
    // CLASSROOM MODE: the buttons go (style.css html.as-class); the logo and name stay, doing nothing
    document.documentElement.classList.toggle('as-class', framedByClassroom);
    const brand = framedByClassroom && document.getElementById('brand');
    if (brand) { brand.tabIndex = -1; brand.removeAttribute('title'); brand.setAttribute('aria-disabled', 'true'); brand.setAttribute('aria-label', 'Melody Reader'); }
    return true;
  };
  /* Leave the lesson (lesson.js leave, 2026-12-26: the assignment stayed open behind it — its locks and its tempo held,
     Listen stayed away, and another song played went into its table): closed, and everything it took away is back. One
     under way counts as a start that stopped */
  A.close = function () {
    if (!open) return;
    broke();
    open = null; wrongHere = 0; wrongAt = -1; missHere = new Set(); listened = false;
    A.lastRow = null; A.lastRun = null;
    const root = document.documentElement;
    ['as-on', 'as-class'].concat(OFFS.map(k => 'as-no-' + k)).forEach(c => root.classList.remove(c));
    emit();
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
    if (!RR.Teach.songMode()) return;        // Songs with no assignment too (2026-12-17: their end card's score)
    if (wrongAt !== RR.Teach.at) { wrongAt = RR.Teach.at; wrongHere = 0; missHere = new Set(); }
    wrongHere++;
    if (RR.Game.idx >= 0) missHere.add(RR.Game.idx);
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
    if (open && cur && cur.slides.length) change(open.a.id, r => { r.stopped = (r.stopped | 0) + 1; });
    cur = null;
  }
  /* Songs with no assignment (2026-12-17, the user's: Songs' end card shows the Classroom's score): the same
     play-through, measured the same way, but kept nowhere — A.lastRun, for the end card. A song started afresh
     (teach.js T.start) begins with nothing under way */
  A.lastRun = null;
  A.songReset = function () {
    if (open) return;
    cur = null; wrongHere = 0; wrongAt = -1; missHere = new Set(); A.lastRun = null;
  };
  /* THE SCORE LAB (2026-12-09): each play-through's notes as played — every slide's notes (written start in ticks,
     when it was struck in ms from the first note, a wrong bar first or not), its wrong bars and metronome — the
     newest LAB_KEEP on this device, so the score can be tuned on real hands (the teacher's cold play-throughs:
     CLASSROOM-BOARDS.md §3, "Tuning it on you"). Nothing reads it but a person tuning (RR.Assign.labRead()); it
     never leaves the device. */
  const LAB_KEY = 'rainbow_reader_score_lab_v1', LAB_KEEP = 30;
  function lab(slides, row) {
    try {
      const t0 = slides[0] && slides[0].notes.length ? slides[0].notes[0].t : 0;
      const one = { at: row.at, id: open.a.id, name: open.a.name, song: open.song, sc: row.sc, on: row.on, tp: row.tp, mn: row.mn, st: row.st,
        sl: slides.map(sl => ({ len: sl.len, beat: sl.beat, wrong: sl.wrong, miss: sl.miss, metro: sl.metro,
          n: sl.notes.map(x => [x.s, x.t == null ? null : Math.round((x.t - t0) * 1000), x.m]) })) };
      let list = [];
      try { list = JSON.parse(localStorage.getItem(LAB_KEY) || '[]'); } catch (e) { list = []; }
      if (!Array.isArray(list)) list = [];
      list.push(one);
      localStorage.setItem(LAB_KEY, JSON.stringify(list.slice(-LAB_KEEP)));
    } catch (e) { /* full or blocked: the lab is only a help */ }
  }
  // the lab's play-throughs as slides measure() takes again (times back in seconds)
  A.labRead = function () {
    let list = [];
    try { list = JSON.parse(localStorage.getItem(LAB_KEY) || '[]'); } catch (e) { list = []; }
    return (Array.isArray(list) ? list : []).map(p => Object.assign({}, p, {
      slides: (p.sl || []).map(sl => ({ len: sl.len, beat: sl.beat, wrong: sl.wrong, miss: sl.miss, metro: sl.metro,
        notes: (sl.n || []).map(([s, t, m]) => ({ s, t: t == null ? null : t / 1000, m })) })) }));
  };
  A.labClear = () => { try { localStorage.removeItem(LAB_KEY); } catch (e) { /* fine */ } };

  /* a slide played through the Songs way (teach.js songAdvance, before it moves on). running: with the metronome.
     → the newest row, when this finished a play-through */
  A.slideDone = function (running) {
    if (!RR.Teach.songMode()) return null;
    A.lastRow = null;                       // set again below only when this slide finished a play-through
    A.lastRun = null;
    const G = RR.Game, i = RR.Teach.at, from = open ? open.from : RR.Teach.range()[0], to = open ? open.to : RR.Teach.range()[1];
    const wrong = wrongAt === i ? wrongHere : 0, missed = wrongAt === i ? missHere : new Set();
    wrongHere = 0; wrongAt = -1; missHere = new Set();
    if (G.mode.practice || RR.Tools.kbdOn()) { broke(); return null; }      // Practice on: practising, not a play-through
    if (i === from) { if (cur && cur.slides.length) broke(); cur = { next: i, slides: [], helps: new Set(), t0: Date.now() }; }
    if (!cur || i !== cur.next) { broke(); return null; }                     // skipped, or went back: not straight through
    const idx = G.evs.map((e, k) => (e.rest ? -1 : k)).filter(k => k >= 0);
    const time = k => (G.firstAt[k] != null ? G.firstAt[k] : G.times[k]);
    // (each slide's 1–20 points, `pts`, went 2026-12-17 with points.js score: nothing showed them since the score)
    cur.slides.push({
      len: G.evs.reduce((a, e) => a + e.t, 0), beat: RR.meter(G.card.time).beatTicks,
      notes: idx.map(k => ({ s: G.evs[k].start, t: time(k), m: missed.has(k) ? 1 : 0 })), wrong, miss: missed.size,
      metro: running && G.run ? G.run.tempo : null
    });
    helpsNow().forEach(h => cur.helps.add(h));
    cur.next = i + 1;
    if (i < to) return null;
    // the last slide: a play-through — a row
    const row = Object.assign({ at: Date.now() }, A.measure(cur.slides), { h: HELPS.filter(h => cur.helps.has(h)), li: listened ? 1 : 0 });
    if (!open) { cur = null; listened = false; A.lastRun = row; return null; }    // no assignment: for the end card only
    lab(cur.slides, row);
    cur = null; listened = false;
    // not kept (a full browser, 2026-12-26): the end card shows the score and says it isn't in the table
    if (!change(open.a.id, r => { r.rows.push(row); })) { row.lost = true; RR.cantSave('This play-through'); }
    A.lastRow = row;
    emit();
    return row;
  };
  A.cardNow = () => (open ? A.card(open.a, A.record(open.a.id), { link: open.link }) : null);
  /* a row in words (the end card, a section's toast): ★ — or which goals it missed */
  A.rowWords = function (row) {
    if (!open || !row) return '';
    if (row.lost) return 'This one' + (row.sc != null ? ' scored ' + row.sc + ', but it' : '') + ' isn’t in your table: this browser couldn’t save it.';
    const n = A.record(open.a.id).rows.length, j = A.judgeRow(row, open.a), miss = Object.keys(j.ok).filter(k => !j.ok[k]);
    const head = 'Play-through #' + n + (row.sc != null ? ' scored ' + row.sc : '');
    // inside the Classroom: what happened, never "not yet" (2026-12-09, the user: no judgmental colors, "the red is all
    // negative feed back")
    if (A.inClass()) return head + (row.sc != null ? '.' : ' is in your stats.');
    if (j.star) return head + (row.sc != null ? ' · ' : ': ') + '★ every goal!';
    if (!Object.keys(j.ok).length) return row.sc != null ? head + '. It’s in your table.' : head + ' is in your table.';
    return head + ' · not yet: ' + miss.map(k => A.HEAD[k] + ' ' + cellOf(k, row).t + ' (goal: ' + A.goalText(k, open.a.cols[k]) + ')').join(' · ');
  };
  /* the end card's best-score line, inside the Classroom (2026-12-09, the boards: "their top score for each song
     go to the board") → { text, isNew } or null (no score on the row) */
  A.bestWords = function (row) {
    if (!open || !row || row.sc == null) return null;
    const rows = A.record(open.a.id).rows, scored = rows.filter(r => r.sc != null), best = A.bestOf(rows);
    if (scored.length < 2) return { text: 'Your first score! Play it again to beat it.', isNew: false };
    const before = A.bestOf(rows.slice(0, -1));
    if (!before || row.sc > before.sc) return { text: '🏆 Your best score yet!' + (before ? ' (It was ' + before.sc + '.)' : ''), isNew: true };
    return { text: 'Your best: ' + best.sc + ' (play-through #' + best.n + ').', isNew: false };
  };
  /* THE SONG'S STATS, the end card inside the Classroom (2026-12-09, the user: "After the song is finished, a pop up
     window appears. It has too much text that doesn't say anything. Instead, I want it to show the stats for that
     song- just like when it's focused at the song level in the other stats window"): 🏆 the best run as tiles, then
     every run, newest first (the one just played marked new), the best one marked 🏆 there too — the Classroom's
     stats sheet's song (classroom/stats.js statsRunsHtml), in Melody Reader's own copy. Each number in its own
     colour (style.css .as-pop .k-…), no goals, no green or red. row: the play-through just made, or null */
  const POP_NUMS = [['sc', 'score', 'Score', ''], ['mn', 'wrong', 'Wrong notes', ''], ['on', 'ontime', 'On time', '%'],
    ['tp', 'tempo', 'Tempo', ' BPM'], ['sp', 'steady', 'Steady beat', '%']];
  A.statsPopHtml = row => (open ? A.statsPopOf(A.record(open.a.id).rows, row) : '');
  // (pure, for the tests) rows: the assignment's record's rows, oldest first; row: the one just played, or null
  A.statsPopOf = function (rows, row) {
    const runs = A.runsOf(rows), best = A.bestOf(rows), now = Date.now();
    const val = (v, unit) => (v == null ? '—' : esc(String(v)) + unit);
    const newest = row && rows.length && rows[rows.length - 1].at === row.at ? rows.length : -1;      // the record is read fresh: by its time
    let h = '';
    // (2026-12-10) the top: how the score just made was made — its parts adding up to it (A.scoreParts); a run that
    // didn't count shows the best run's. The best run's tiles (below) stay for a row from before the score, or a score
    // its parts can't make (SCORE changed since).
    const shownN = newest > 0 && rows[newest - 1].sc != null ? newest : best ? best.n : -1, shown = shownN > 0 ? rows[shownN - 1] : null;
    const parts = shown && shown.sc != null ? A.scoreParts(shown) : null;
    if (parts && parts.sc === shown.sc) {
      const isNow = shownN === newest, isBest = best && best.n === shownN;
      h += '<div class="as-bestrun as-parts"><div class="as-bestrun-head">' + (isNow ? '<b>Your score</b>' : '🏆 <b>Best run</b>') +
        '<span>Play-through #' + shownN + (shown.at ? ' · ' + esc(A.when(shown.at, now)) : '') + (isNow ? ' · just now' : '') + '</span>' +
        (isNow && best ? '<span class="as-besttag">🏆 ' + (isBest ? 'Your best run' : 'Your best: ' + best.sc) + '</span>' : '') + '</div>' +
        A.partsHtml(parts, A.partsCaps(shown)) + '</div>';
    } else if (best) {
      const b = runs.find(r => r.n === best.n) || best;
      h += '<div class="as-bestrun"><div class="as-bestrun-head">🏆 <b>Best run</b><span>Play-through #' + best.n +
        (b.at ? ' · ' + esc(A.when(b.at, now)) : '') + (best.n === newest ? ' · just now' : '') + '</span></div><div class="as-run">' +
        POP_NUMS.map(([k, c, label, unit]) => '<span class="as-tile k-' + c + '"><small>' + label + '</small><b>' + val(b[k], unit) + '</b>' +
          (unit === '%' && b[k] != null ? '<i style="--v:' + Math.max(0, Math.min(100, b[k])) + '%"></i>' : '') + '</span>').join('') + '</div></div>';
    }
    if (runs.length) {
      h += '<div class="as-allhead">Every run <span>' + runs.length + '</span></div><div class="as-wrap"><table class="as-table as-runs"><thead><tr><th>#</th><th>When</th>' +
        POP_NUMS.map(([, c, label]) => '<th class="k-' + c + '"><span>' + label + '</span></th>').join('') + '</tr></thead><tbody>' +
        runs.map(r => {
          const isBest = best && r.n === best.n, isNew = r.n === newest;
          return '<tr class="' + (isBest ? 'is-best' : '') + (isNew ? ' is-new' : '') + '"><td>#' + r.n + (isBest ? ' <b title="Best run">🏆</b>' : '') + '</td><td class="as-when">' +
            (isNew ? '<em>new</em> ' : '') + esc(r.at ? A.when(r.at, now) : '') + '</td>' + POP_NUMS.map(([k, c, , unit]) => '<td class="k-' + c + '">' + val(r[k], unit) + '</td>').join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    } else h += '<p class="as-none">No runs yet.</p>';
    return h;
  };
  /* A SCORE'S PARTS AS TILES adding up to it — Correct notes + Rhythm + Tempo (− Stops, + Reached the end) = Score —
     the top of the Classroom's song-end pop (above), and since 2026-12-17 the same tiles wherever Melody Reader scores:
     Songs' end card (teach.js), a round's end (board.js, the parts added up). p: A.scoreParts or A.addParts;
     caps: { rhythm, tempo, end, of } the words under those tiles (A.partsCaps: a row's On time and tempo) */
  A.partsCaps = r => ({ rhythm: r && r.on != null ? r.on + '% on time' : '', tempo: r && r.tp != null ? r.tp + ' BPM' : '' });
  A.partsHtml = function (p, caps) {
    caps = caps || {};
    const signed = v => (v < 0 ? '−' + -v : '+' + v), pct = (v, m) => Math.max(0, Math.min(100, m ? v / m * 100 : 0));
    const tile = (c, label, v, max, cap) => '<span class="as-tile as-part k-' + c + '"><small>' + label + '</small><b>' + signed(v) +
      (max != null ? '<em> of ' + max + '</em>' : '') + '</b>' + (max != null ? '<i style="--v:' + pct(v, max) + '%"></i>' : '') +
      (cap ? '<u>' + esc(cap) + '</u>' : '') + '</span>';
    return '<div class="as-run as-sum">' +
        tile('notes', 'Correct notes', p.notes, p.max.notes, p.mn ? p.mn + (p.mn === 1 ? ' wrong note' : ' wrong notes') : 'every note right') +
        tile('ontime', 'Rhythm', p.rhythm, p.max.rhythm, caps.rhythm || '') +
        tile('tempo', 'Tempo', p.tempo, p.max.tempo, caps.tempo || '') +
        (p.st ? tile('stops', 'Stops', p.stops, null, p.st + (p.st === 1 ? ' stop' : ' stops')) : '') +
        (p.end ? tile('end', 'Reached the end', p.end, null, caps.end || 'lowest score ' + p.sc) : '') +
        '<span class="as-eq" aria-hidden="true">=</span>' +
        '<span class="as-tile as-total k-score"><small>Score</small><b>' + p.sc + '</b><u>' + esc(caps.of || 'of 100') + '</u></span></div>' +
      (p.mn ? '<p class="as-parthint">Wrong notes shrink what rhythm and tempo can add.</p>' : '');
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
      cur = null; wrongHere = 0; wrongAt = -1; missHere = new Set();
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
    // + (2026-12-09, the boards) plays: how many play-throughs; best: the best one { sc, n, mn, on, tp } or null
    summary() {
      if (!open) return null;
      const rows = A.record(open.a.id).rows, c = A.counts(rows, open.a), first = c.list[0];
      return { done: c.done, got: first ? first.got : 0, want: first ? first.want : 0, counts: c.list,
        plays: rows.length, best: A.bestOf(rows) };
    },
    inClass: () => A.inClass(),
    /* (2026-12-09, the boards) the card of ANY assignment link, from this computer's record: the Classroom's
       📊 Check my stats and Send read every song of a chain through one Melody Reader, without opening each song.
       → a promise of the card, or null (not an assignment link, or a link this Melody Reader can't read) */
    async cardForLink(url) {
      try {
        await RR.Lesson.unpack(url);
        const l = RR.Lesson.parse(url), a = l && l.assignment && A.clean(l.assignment);
        return a ? A.card(a, A.record(a.id), { link: url }) : null;
      } catch (e) { return null; }
    },
    card: () => A.cardNow(),
    onChange(fn) { if (typeof fn !== 'function') return () => {}; subs.add(fn); return () => subs.delete(fn); },
    startOver: () => A.startOver(),
    stop() { try { RR.Game.pause(); RR.Game.setMetro('off'); } catch (e) { /* fine */ } }
  };
})();
