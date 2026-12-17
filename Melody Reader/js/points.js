/* ==========================================================================
   Melody Reader — points.js
   --------------------------------------------------------------------------
   RR.Points — the rhythm and the tempo, pure (the tests page tries them).

   2026-12-17, ONE SCORE (the user: "I want the scoring mechanism used in
   the Classroom version of Melody Reader to be applied to the other
   score-related systems in melody reader so it's more consistent"): what
   a melody is worth is no longer worked out here. Every melody — in a
   Round, a Game, Endless, Beat the clock or a Battle — scores out of 100
   the Classroom's way (assign.js scoreMelody → scoreOf, scoreParts):
   Correct notes + Rhythm (On time) + Tempo − Stops. The 1–20 points
   (score, reading, starsFor — Melody Reader Design/POINTS-AND-COUNT-IN.md
   and the 2026-10-13 rule) went with it.

   What stays here:
     rhythm()     a least-squares line through when each note was played;
                  what is left over (RMS, in beats) is the error, and the
                  line's slope the player's tempo — assign.js uses it for
                  Steady beat and the tempo of a stretch between stops
     tempoCheck() the player's tempo against the metronome's — Practice's
                  gold star (teach.js), which is still "with the metronome"
     RR.TEMPO     the metronome's dial (2026-10-13, the user's: "a dial from
                  easy to hard, going from 56 to 132 bpm … the default 72"):
                  the marks of a classic metronome. A quarter note's BPM,
                  whatever the meter.
     PACES        Slow · Moderate · Fast, by the player's tempo — the dial's
                  colours and My stats' Your tempo

   Times are seconds, starts are the notes' written starts in ticks
   (sixteenths).
   ========================================================================== */
(function () {
  'use strict';
  const RR = window.RR;

  /* the dial: Easy (slow) → Hard (fast), on a classic (Maelzel) metronome's marks */
  const MARKS = [56, 58, 60, 63, 66, 69, 72, 76, 80, 84, 88, 92, 96, 100, 104, 108, 112, 116, 120, 126, 132];
  RR.TEMPO = { MIN: MARKS[0], MAX: MARKS[MARKS.length - 1], DEFAULT: 72, MARKS };
  /* the mark nearest a tempo (and its place on the dial) */
  RR.tempoIndex = v => { let best = 0; MARKS.forEach((m, i) => { if (Math.abs(m - v) < Math.abs(MARKS[best] - v)) best = i; }); return best; };
  RR.snapTempo = v => MARKS[RR.tempoIndex(typeof v === 'number' && isFinite(v) ? v : RR.TEMPO.DEFAULT)];
  /* the click's own BPM for a meter: a quarter's — or in 6/8 a dotted quarter's, 2/3 of it (the eighths move as
     fast as in 4/4 at the same tempo) */
  RR.beatTempo = (tempo, time) => Math.round(tempo * 4 / RR.meter(time).beatTicks);

  /* the tempos by name (the user's, 2026-10-13): "around 100 or faster" · "between 70–100" · "less than 70" — once the
     points went by them (15 / 17 / 20); since 2026-12-17 the score's Tempo part does (assign.js SCORE: 72 → 0 … 132 → 5) */
  const PACES = [
    { id: 'slow', name: 'Slow', words: 'under 70 BPM' },
    { id: 'moderate', name: 'Moderate', words: '70–99 BPM' },
    { id: 'fast', name: 'Fast', words: '100 BPM and up' }
  ];
  const FAST_FROM = 98, MODERATE_FROM = 70;
  const paceOf = id => PACES.find(p => p.id === id) || PACES[0];
  /* the pace of a tempo (rounded: 69.6 plays as 70) */
  const paceAt = bpm => { const b = Math.round(bpm || 0); return b >= FAST_FROM ? PACES[2] : b >= MODERATE_FROM ? PACES[1] : PACES[0]; };

  /* the rhythm: how well the strike times keep the written spacing, at the player's own tempo. A least-squares
     line, time = a + b × start; what is left over (RMS), in beats, is the error. grade: 12 ≤ .06 · 11 ≤ .10 ·
     10 ≤ .15 · 9 ≤ .21 · else 8 (and under 30 BPM: finding, not a beat) — 9 and up is "in rhythm" (the grade was
     the old points' rhythm; tempoCheck still asks for 9) */
  function rhythm(starts, times) {
    const n = starts.length;
    if (n < 3) return { grade: 12, err: 0, bpm: null };             // nothing to judge
    const ms = starts.reduce((a, s) => a + s, 0) / n, mt = times.reduce((a, t) => a + t, 0) / n;
    let cov = 0, vs = 0;
    for (let i = 0; i < n; i++) { cov += (starts[i] - ms) * (times[i] - mt); vs += (starts[i] - ms) ** 2; }
    if (!vs) return { grade: 12, err: 0, bpm: null };
    const b = cov / vs, a = mt - b * ms;
    if (!(b > 0)) return { grade: 8, err: Infinity, bpm: null };
    const beat = 4 * b, bpm = 60 / beat;
    let ss = 0;
    for (let i = 0; i < n; i++) ss += (times[i] - (a + b * starts[i])) ** 2;
    // three to five notes leave the line little to fit (it bends to them): what is left over counts for more —
    // ×1.41 for three, ×1.15 for four; six and up as they always were (2026-10-13: three quarters played
    // short-long were "in rhythm", and in rhythm is now worth up to 20)
    const few = n < 6 ? Math.sqrt(2 * n / (3 * (n - 2))) : 1;
    const err = Math.sqrt(ss / n) / beat * few;
    const grade = bpm < 30 ? 8 : err <= 0.06 ? 12 : err <= 0.10 ? 11 : err <= 0.15 ? 10 : err <= 0.21 ? 9 : 8;
    return { grade, err, bpm };
  }

  /* Practice's gold star (teach.js): the player's tempo, from the spacing of their notes, against the
     metronome's — within TEMPO_OK of it and steady (the rhythm's 9 or better). When they started is never asked
     (2026-10-12, the user's: "even if they started on beat 3 instead of beat 1 — count that as correct") */
  const TEMPO_OK = 0.15;
  function tempoCheck(starts, times, tempo) {
    const r = rhythm(starts, times);
    const ratio = r.bpm ? r.bpm / tempo : 1;                    // fewer than three notes: nothing to judge — with it
    return { rhythm: r, ratio, ok: r.grade >= 9 && Math.abs(ratio - 1) <= TEMPO_OK };
  }

  RR.Points = { PACES, paceOf, paceAt, FAST_FROM, MODERATE_FROM, rhythm, tempoCheck, TEMPO_OK };
})();
