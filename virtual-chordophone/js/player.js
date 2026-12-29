/* ==========================================================================
   Virtual Chordophone — player.js                              VC.player
   --------------------------------------------------------------------------
   Everything that sounds, on one audio clock.

   THE CLOCK — the BPM made into a grid of sixteenths with bar lines.
     • While Play is on (an Ostinato Builder beat, or the click when no beat
       is loaded) the grid is the beat's: bar 1 is where the beat starts.
     • While it is off, the first chord pressed starts the grid — the press
       is a downbeat — and it keeps going for as long as you keep playing,
       so changing chords keeps the groove. After a bar of silence it lets
       go, and the next press starts it again.

   A BOX'S HOLD CORNER (mode 'pattern') plays its rhythm, round and round, in
   step with the grid, for as long as it is held:
     • pressed just after a strike was due (≤ 70 ms): that strike, now
     • pressed just before one (≤ 80 ms): it waits for it
     • otherwise: the chord sounds at once (as the rhythm has it at that
       moment — the note an arpeggio is on), then follows the grid.
   Let go: everything still to come is called off and what is sounding is
   let go. "Held" is struck once and rings while held.
   (2.0, 2026-12-04: the page no longer lets go when the finger does — Hold
   LATCHES, app.js toggleHold — so "held" here means until release(key).
   Also 2.0: every chord is laid note by note (layNotes); a pad's MODIFIER
   turned on or off is heard from the next note — revoice.)

   A CHANGE COMES IN ON THE NEXT NOTE (the user, 2026-12-04, 2.0: "if the note
   didn't play at that initial instance in the music, it won't play it if it
   becomes activated while that instance is still happening"). A note of a
   rhythm sounds only from its own start:
     • a Hold pressed while another chord is going (a Hold taking over, or a
       Strike ringing) does not sound the note the music is in the middle of —
       it comes in on its next note. The chord before rings on through that
       note (handed over as TAILS) and stops as the new chord comes in. Pressed
       into silence it is heard at once, as before.
     • A NOTE MUST BE READY (the user, same day: "if I time the switch just
       right, just a fraction too late, it plays the previous chord and then
       jumps to the new one… it has to be activated at least a fraction of a
       second before that instance occurs"): a change of chord takes a note
       only when pressed at least READY (0.1 s) before it. Closer than that,
       or after it, that note is the old chord's — it sounds and rings on — and
       the new chord comes in on the note after. (The ≤ 70 ms just-late and
       ≤ 80 ms just-early windows now apply only to a press into silence.)
     • a modifier or the inversion switch moved during a note leaves that note
       as it was struck; the next note has the new chord — in a Hold rhythm
       its next note, in a Strike (or a Ring) the pad's next strike.
     • NEVER ON THE BAR'S LAST SIXTEENTH (the user, 2026-12-05): a change of
       chord or a modifier (in a Hold rhythm) that would first be heard on the
       last sixteenth of a bar waits for the next bar line — the old chord plays
       that sixteenth (changeCell). A press into silence is not a change.

   STRIKE (mode 'strike' — the box's main area, 2026-11-22): the whole chord,
   now, ringing while held — the rhythm is yours.

   ONE CHORD AT A TIME (a setting, on by default): a new chord takes over
   from the one before, even if that box is still held.

   THE BEAT — an Ostinato Builder piece (beat.js): one pass of hits {i, b, g, r}
   in its own beats, round and round, on the shared percussion kit, through
   EVMCountIn.timed so each hit lands on the audio clock to the sample.
   Play can count in first (EVMCountIn, the same card as the other apps).

   SONG PROJECTS (2026-12-05, Chordophone Song Projects Design, every
   recommendation taken). Two things here, the rest is song.js:
     • THE RECORDER LISTENS TO THE PLAYER, not the screen: what the player has
       decided (the next-note rule, READY, never on the last sixteenth) is told
       to onEvent listeners as it happens, so what you heard is what is kept:
         { type: 'chord',  key, place, cell, chord, rhythm }   a Hold's first note's cell
         { type: 'ring',   key, place, t, chord, rhythm }      a Hold whose rhythm is Ring
         { type: 'strike', key, place, t, chord }              a Strike, pressed at t
         { type: 'lift',   key, place, t }                     a Strike let go (or taken over)
         { type: 'off',    key, place, t }                     a Hold (or Ring) let go — not handed over
         { type: 'revoice', key, place, cell, chord, rhythm }  a modifier / the switch: from this cell
       A Hold HANDED OVER to the next chord tells nothing: the next chord's
       event closes it.
     • A SONG TRANSPORT: play({ song, from, rec, count }) puts the song's beat
       `from` where the music starts (bar 1 = beat 0, so a Hold's rhythm keeps
       its place in the bar) and, while it runs, the pump calls the song's own
       pump (setSongPump) to lay its tracks and its beat. The click counts in,
       and clicks along only while recording.

   API  press(place, mode) → key · release(key) · releaseAll() · isSounding(place)
        play(opts?) · stop() · playing() · setBpm(n) · setMeter(m) · setBeat(b) · hear(place)
        position() → { bar, beat, cell, running, beats } · onHit(fn) · onEvent(fn)
        setSongPump(fn) · beatAt(t) · timeOf(beat) · hit(at, i, r, g) · now() · latency()
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC = window.VC || {};
  const R = VC.rhythm;

  const LOOK = 0.14;           // seconds ahead the pump lays sound down
  const TICK_MS = 20;
  const LATE = 0.07;           // a press this soon after a strike was due plays that strike
  const EARLY = 0.08;          // a press this soon before one waits for it
  const READY = 0.10;          // a CHANGE of chord takes a note only when pressed at least this long before it (2.0)
  let ctx = null, timedCk = null;
  let beatBus = null, gate = null, kit = null, clickBus = null;   // chords go through Audio's 'chords' side

  const clock = { t0: null, spb: 0.6, transport: false, lastSound: -1e9, countEnd: 0, start: 0 };
  let meter = R.meterOf('4/4');
  let beat = null;             // { title, beats, hits: [{ i, b, g, r }], meter, bpm }
  let beatNext = { pass: 0, idx: 0 };
  let clickNext = 0;           // the next beat number to click (before clock.start: the count-in)
  let songOn = null;           // the song transport: { rec } while a song plays (song.js lays it: songPump)
  let songPump = null;
  const evFns = [];
  const active = new Map();    // key 'place:mode' → a voice
  let tails = [];              // the notes of a chord taken over, ringing on until the next chord comes in: { id, end, key, cut }
  const hitFns = [];
  let pumpTimer = null;

  const prefs = () => (VC.app && VC.app.prefs()) || {};
  function audio() {
    if (!ctx) {
      ctx = Audio.ensure();
      timedCk = EVMCountIn.timed(ctx);
      beatBus = ctx.createGain(); beatBus.gain.value = 0.9; beatBus.connect(ctx.destination);
      clickBus = ctx.createGain(); clickBus.gain.value = 0.5; clickBus.connect(ctx.destination);
      applyLevels();
    } else Audio.ensure();
    if (!pumpTimer) pumpTimer = setInterval(pump, TICK_MS);
    return ctx;
  }
  function applyLevels() {
    if (!ctx) return;
    const p = prefs();
    Audio.setLevel('chords', p.chordLevel == null ? 0.8 : p.chordLevel);
    Audio.setReverb(p.room == null ? 0.35 : p.room);
    beatBus.gain.setTargetAtTime(p.beatLevel == null ? 0.9 : p.beatLevel, ctx.currentTime, 0.02);
    clickBus.gain.setTargetAtTime(p.clickLevel == null ? 0.5 : p.clickLevel, ctx.currentTime, 0.02);
  }

  const cellSec = () => clock.spb / meter.per;
  const cellAt = t => (t - clock.t0) / cellSec();
  const timeOf = c => clock.t0 + c * cellSec();
  const barSec = () => meter.barCells * cellSec();
  const mod = (a, n) => ((a % n) + n) % n;
  const freqs = ms => ms.map(m => 440 * Math.pow(2, (m - 69) / 12));

  /* ---------------- the strikes ---------------- */
  const notesOf = (v, st) => R.notesOf(v.midis, st, v);     // rhythm.js: the song plays a rhythm by the same rule
  /* A CHORD, NOTE BY NOTE (2.0, 2026-12-04): each note of a strike is laid down on its own — at the loudness and
     with the 6 ms spread Audio gives a chord — so that a modifier can move only the notes that change while the
     rest ring on: a suspension resolving (revoice). n = the notes in the whole chord (for the loudness). */
  const LONG = 3600;           // a Strike (or Ring) sounds until let go: its release is laid far off, release() calls it in
  function layNotes(ms, sound, at, hold, n) {
    n = n || ms.length;
    const lev = n > 1 ? Math.min(1, 1.15 / Math.sqrt(n)) : 1;
    return ms.map((m, i) => {
      const a = at + (ms.length > 1 ? i * 0.006 : 0);
      return { id: Audio.schedule('chords', freqs([m]), sound, a, hold, lev), at: a, end: a + hold, m };
    });
  }
  function lay(v, st, cellStart, when, hold) {
    const t = ctx.currentTime;
    const at = Math.max(when, t + 0.003);
    const ms = notesOf(v, st);
    if (!ms.length) return;
    tailsUntil(at);
    const h = Math.max(0.06, hold - (at - when));
    layNotes(ms, v.sound, at, h).forEach(x => { x.c = cellStart; x.st = st; v.ids.push(x); });
    tellHit(v.place, at, st, cellStart);
  }
  const strikeAtOrBefore = R.strikeAtOrBefore, strikeAfter = R.strikeAfter;
  /* WHERE A CHANGE COMES IN: the first cell at least `lead` seconds away — but never the bar's LAST SIXTEENTH
     (the user, 2026-12-05: "the modifier or chord will never change on the last 16th of bar… if they hit the new
     chord or modifier right after the last 8th has been played, it won't change until the next bar"). */
  function changeCell(lead) {
    let c = Math.ceil(cellAt(ctx.currentTime + lead));
    if (mod(c, meter.barCells) === meter.barCells - 1) c++;
    return c;
  }
  /* a voice's own strikes up to (not including) cell — laid now, however far off: the old chord keeps the notes
     before a change, and the bar's last sixteenth can be further away than LOOK */
  function layUntil(v, cell) {
    const B = v.p.barCells, cs = cellSec();
    let guard = 0;
    while (v.next < cell && guard++ < 64) {
      const st = v.p.byCell.get(mod(v.next, B));
      if (st) lay(v, st, v.next, timeOf(v.next), st.ring * cs);
      v.next++;
    }
  }

  /* ---------------- the chord before, handed over ---------------- */
  /* TAILS: what a chord that was taken over is sounding right now rings on (its laid-ahead notes are called off)
     until the next chord's first note — tailsUntil(at), from lay() and a Strike — or until it ends by itself.
     Any release that is not a hand-over cuts them (Stop, a Hold tapped off, …); a finger lifted from a Strike
     that was taken over cuts its own. */
  /* Each tail keeps its own cut: a chord that comes in cuts the tails ringing THEN, not ones handed over after it. */
  function cutTails(key) {
    tails = tails.filter(x => { if (key && x.key !== key) return true; Audio.stop(x.id); return false; });
  }
  function tailsUntil(at) {
    if (!tails.length) return;
    tails.forEach(x => { if (at < x.cut) x.cut = at; });
    dueTails(ctx.currentTime + 0.01);
  }
  function dueTails(by) {                                   // cut the tails whose next chord has come by now
    const t = ctx.currentTime;
    tails = tails.filter(x => {
      if (x.end <= t) return false;
      if (x.cut <= by) { Audio.stop(x.id); return false; }
      return true;
    });
  }
  function tailsRinging() {
    const t = ctx.currentTime;
    tails = tails.filter(x => x.end > t);
    return tails.length > 0;
  }

  /* ---------------- pressing a box ---------------- */
  /* from: keys the page hands over to this press (the Hold that was going, app.js toggleHold) — with One chord at a
     time on, every other chord is handed over too. */
  /* AN INPUT EVENT'S OWN MOMENT on the audio clock (§13, the review's #49): how long ago it happened by its timeStamp,
     taken from now — at most a quarter of a second (an older stamp is not trusted). A recorder and Line up the timing
     read Strikes by it, so a busy page does not make them jitter. */
  function inputAt(stamp) {
    if (!ctx || !(stamp > 0)) return null;
    const lag = (performance.now() - stamp) / 1000;
    return ctx.currentTime - Math.max(0, Math.min(0.25, lag));
  }
  /* at: when it was pressed (inputAt) — for what a recorder is told; it sounds now */
  function press(place, mode, from, at) {
    audio();
    const key = place + ':' + mode;
    if (active.has(key)) release(key);
    const going = active.size > 0 || tailsRinging();      // a chord is already going: this press CHANGES the chord
    const box = VC.app.boxPlay(place);           // { midis, rhythm, sound }
    const p = !box || !box.midis.length || mode === 'strike' ? null : R.pattern(box.rhythm, meter, box.midis.length);
    const atOnce = mode === 'strike' || (p && p.held);    // a Strike / a Ring: the whole chord, now
    const none = !box || !box.midis.length || (p && p.empty);
    // the first note a change of chord may take: at least READY away and never the bar's last sixteenth (one cell
    // number, so a chord's notes — laid 6 ms apart — are never split between the chord before and this one).
    // Nothing to play: what was going just stops.
    const hand = none ? null : { cell: clock.t0 === null || atOnce ? null : changeCell(READY) };
    (from || []).forEach(k => { if (k !== key) release(k, hand); });
    if (prefs().mono !== false) Array.from(active.keys()).forEach(k => { if (k !== key) release(k, hand); });
    if (!box || !box.midis.length) { cutTails(); return null; }
    if (box.sound && window.Samples && Samples.isSampled(box.sound)) Samples.want(box.sound);
    const t = ctx.currentTime;
    if (atOnce) {
      tailsUntil(t);
      active.set(key, { key, place, mode, held: true, midis: box.midis, sound: box.sound, ids: layNotes(box.midis, box.sound, t, LONG) });
      tellHit(place, t, null, null);
      const tp = at != null ? Math.min(at, t) : t;
      tell(mode === 'strike' ? { type: 'strike', key, place, t: tp, chord: box.chord } : { type: 'ring', key, place, t: tp, chord: box.chord, rhythm: box.rhythm });
      VC.app.light(place, true);
      return key;
    }
    if (p.empty) { cutTails(); VC.app.toast('This chord’s rhythm has no notes in it yet — open its settings ⚙'); return null; }
    const fresh = clock.t0 === null;
    if (fresh) { clock.t0 = t + 0.006; clock.spb = 60 / (prefs().bpm || 100); }   // the press is a downbeat
    const v = { key, place, mode, p, midis: box.midis, sound: box.sound, ids: [], next: 0, lastRank: -1 };
    const pos = cellAt(t);
    const cs = cellSec();
    const prev = strikeAtOrBefore(p, pos);
    const nxt = strikeAfter(p, pos);
    let heard;                                                                  // where it is first heard (a cell), for a recorder
    if (going && !fresh) v.next = hand.cell;                                   // a change of chord: its first note at least READY away
    else if (pos <= 0) v.next = Math.ceil(pos);                                 // the clock starts now (or is counting in)
    else if (prev && (pos - prev.cell) * cs <= LATE) v.next = prev.cell;         // just late: that strike, now
    else if (nxt && (nxt.cell - pos) * cs <= EARLY) v.next = nxt.cell;           // just early: wait for it
    else {
      // in the middle of a note, pressed into silence: it sounds at once
      if (prev && pos < prev.cell + prev.st.len) {
        lay(v, prev.st, prev.cell, t, (prev.cell + prev.st.ring - pos) * cs);
        heard = Math.floor(pos);
      }
      v.next = Math.floor(pos) + 1;
    }
    active.set(key, v);
    tell({ type: 'chord', key, place, cell: heard === undefined ? v.next : heard, chord: box.chord, rhythm: box.rhythm });
    VC.app.light(place, true);
    pump();
    return key;
  }
  /* handOver ({ cell }, from press): the chord is being taken over — what it sounds now, and its notes before that
     cell (due within READY, so laid already: READY < LOOK), ring on as TAILS (above); the rest is called off.
     Otherwise it stops at once, and so does anything handed over before */
  function release(key, handOver, at) {
    const v = active.get(key);
    if (!v) { if (tails.length) cutTails(key); return; }
    active.delete(key);
    const t = ctx ? ctx.currentTime : 0;
    if (v.mode === 'strike') tell({ type: 'lift', key, place: v.place, t: at != null ? Math.min(at, t) : t });   // a finger lifted: when it was
    else if (!handOver) tell({ type: 'off', key, place: v.place, t });       // handed over: the next chord's event closes it
    if (handOver && ctx) {
      // a Hold rhythm keeps its notes before the change — the bar's last sixteenth too, which may not be laid yet
      if (!v.held && handOver.cell != null && clock.t0 !== null) layUntil(v, handOver.cell);
      v.ids.forEach(x => {
        const mine = x.c != null && handOver.cell != null ? x.c < handOver.cell : x.at <= t + 0.004;   // a Strike / Ring: what sounds now
        if (mine && x.end > t) tails.push({ id: x.id, end: x.end, key, cut: Infinity });
        else Audio.stop(x.id);
      });
    } else {
      v.ids.forEach(x => Audio.stop(x.id));
      cutTails();
    }
    if (ctx) clock.lastSound = t;
    VC.app.light(v.place, isSounding(v.place));
  }
  function releaseAll() { Array.from(active.keys()).forEach(k => release(k)); cutTails(); }
  /* A MODIFIER went on or off while its chord sounds (2.0, 2026-12-04: a pad's modifier keys — before, the rail's
     tabs; the inversion switch too). The note sounding now rings on as it was struck — the change comes in on the
     NEXT note (the user, 2026-12-04):
       • a HOLD RHYTHM: its strikes laid ahead and not yet heard are called off and laid again with the new notes,
         and its pattern is the new chord's from then on (an arpeggio over three notes becomes one over four)
       • a STRIKE (or a Ring) is one note that lasts until let go, so nothing moves: the next strike of the pad
         plays the changed chord (the user, same day: "make it wait too" — the first pass moved its notes at once) */
  function revoice() {
    if (!ctx) return;
    active.forEach(v => {
      if (v.held) return;                                  // a Strike, or a Ring: rings on as struck
      const box = VC.app.boxPlay(v.place);
      if (!box || !box.midis.length || box.midis.join() === v.midis.join()) return;
      if (clock.t0 === null) return;
      // the first note with the change: the next one not heard yet — unless that is the bar's last sixteenth, then
      // the first of the next bar. The notes before it are the old chord's: laid now, with the old notes.
      const from = changeCell(0.004);
      layUntil(v, from);
      v.midis = box.midis;
      v.p = R.pattern(box.rhythm, meter, box.midis.length);
      tell({ type: 'revoice', key: v.key, place: v.place, cell: from, chord: box.chord, rhythm: box.rhythm });
      const ids = [];
      v.ids.forEach(x => {
        if (x.c >= from) {                                 // laid ahead with the old notes: the pump lays it again
          Audio.stop(x.id);
          v.next = Math.min(v.next, x.c);
        } else ids.push(x);                                // sounding now, or due before the change: as struck
      });
      v.ids = ids;
    });
    pump();
  }
  const isSounding = place => Array.from(active.values()).some(v => v.place === place);
  /* the Holds going now (a punch-in takes them into the take from its first beat — song.js, the review's #22) */
  const holding = () => Array.from(active.values()).filter(v => v.mode === 'pattern').map(v => ({ key: v.key, place: v.place, ring: !!v.held }));
  const isActive = key => active.has(key);         // 2.0: is this very press ('place:mode') still going — a latched Hold

  /* ---------------- the pump ---------------- */
  function pump() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const horizon = t + LOOK;
    if (tails.length) {                                   // the chord handed over: stops as the next one comes in
      if (!active.size) cutTails();                       // (nothing left to come in: nothing to ring on for)
      else dueTails(t + 0.01);
    }
    active.forEach(v => {
      if (v.held) return;
      v.ids = v.ids.filter(x => x.end > t - 0.5);
      if (clock.t0 === null) return;
      const B = v.p.barCells, cs = cellSec();
      let guard = 0;
      while (timeOf(v.next) < horizon && guard++ < 128) {
        const st = v.p.byCell.get(mod(v.next, B));
        if (st) lay(v, st, v.next, timeOf(v.next), st.ring * cs);
        v.next++;
      }
    });
    if (clock.transport) {
      if (songOn) { if (songPump) { try { songPump(t, horizon); } catch (e) { console.error(e); } } }
      else pumpBeat(t, horizon);
      pumpClick(t, horizon);
    } else if (clock.t0 !== null && active.size === 0 && t - clock.lastSound > Math.max(barSec(), 1.2)) {
      clock.t0 = null;                                                           // a bar of silence: the grid lets go
    }
  }
  function pumpBeat(t, horizon) {
    if (!beat || !beat.hits.length || !kit) return;
    let guard = 0;
    while (guard++ < 512) {
      const h = beat.hits[beatNext.idx];
      const at = clock.t0 + ((beat.offset || 0) + beatNext.pass * beat.beats + h.b) * clock.spb;
      if (at >= horizon) break;
      if (at >= t - 0.03) {
        const gapMs = h.r * clock.spb * 1000;
        const o = Object.assign(gapMs > 0 ? kit.optionsForRepeat(h.i, gapMs) : {}, { gain: h.g == null ? 1 : h.g, tone: h.t || '' });
        timedCk.soundAt(at, () => { try { kit.play(h.i, o); } catch (e) {} });
      }
      beatNext.idx++;
      if (beatNext.idx >= beat.hits.length) { beatNext.idx = 0; beatNext.pass++; }
    }
  }
  /* the click: every beat (the count-in always; after it only with no beat loaded, or "click along").
     A song: the count-in, then only while recording (with no beat in the song, or "click along") */
  function pumpClick(t, horizon) {
    const along = songOn ? songOn.rec && (!songOn.beat || prefs().clickAlong) : !beat || prefs().clickAlong;
    let guard = 0;
    while (guard++ < 64) {
      const at = clock.t0 + clickNext * clock.spb;
      if (at >= horizon) break;
      const counting = clickNext < clock.start;
      if (at >= t - 0.03 && (counting || along)) click(at, mod(clickNext, meter.beats) === 0 && !counting, counting);
      clickNext++;
    }
  }
  function click(at, accent, counting) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = counting ? (accent ? 1568 : 1175) : (accent ? 1760 : 1320);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(accent || counting ? 0.9 : 0.55, at + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.06);
    o.connect(g); g.connect(clickBus);
    o.start(at); o.stop(at + 0.08);
  }

  /* ---------------- the transport ---------------- */
  let starting = false;
  /* opts (a song, song.js): { song: true, from: the song's beat to start at, rec, count: count in?, beat: the song
     has a beat (no click along) } — the song's beat 0 is bar 1, so the grid keeps the song's bars */
  async function play(opts) {
    if (clock.transport || starting) return false;
    const o = opts || {};
    audio();
    starting = true;
    const counts = o.count !== undefined ? o.count : prefs().countIn !== false;
    const count = counts ? EVMCountIn.beats(meter.beats) : 0;
    if (count) EVMCountIn.open(count, meter.beats);
    await EVMCountIn.prime(ctx, { warm: count ? 0.35 : 0.12 });
    if (!starting) return false;                       // stopped while it was getting ready
    starting = false;
    const t = ctx.currentTime;
    const from = o.song ? Math.round((o.from || 0) * 1e6) / 1e6 : 0;
    clock.spb = 60 / (prefs().bpm || 100);
    clock.start = from;
    clock.t0 = t + 0.12 + (count - from) * clock.spb;
    clock.transport = true;
    clock.countEnd = clock.t0 + from * clock.spb;
    songOn = o.song ? { rec: !!o.rec, beat: !!o.beat } : null;
    beatNext = { pass: 0, idx: 0 };
    clickNext = Math.ceil(from - 1e-9) - count;
    if (gate) { try { gate.disconnect(); } catch (e) {} }
    gate = ctx.createGain(); gate.connect(beatBus);
    kit = VirtualInstruments.createKit({ audioContext: timedCk.ctx, destination: gate });
    kit.unlock();
    // chords already held come into step with the new grid
    active.forEach(v => {
      if (v.held) return;
      v.ids.filter(x => x.at > t + 0.005).forEach(x => Audio.stop(x.id));
      v.ids = v.ids.filter(x => x.at <= t + 0.005);
      v.next = Math.ceil(cellAt(t));
    });
    if (count) {
      const times = [];
      const go = clock.t0 + from * clock.spb;
      for (let i = 0; i < count; i++) times.push(EVMCountIn.heardAt(ctx, go - (count - i) * clock.spb));
      EVMCountIn.run(times, EVMCountIn.heardAt(ctx, go));
    }
    VC.app.transportChanged(true);
    pump();
    return true;
  }
  function stop() {
    starting = false;
    if (!clock.transport) { EVMCountIn.close(); return; }
    clock.transport = false;
    songOn = null;
    clock.start = 0;
    EVMCountIn.close();
    if (gate && ctx) {
      const g = gate;
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
      setTimeout(() => { try { g.disconnect(); } catch (e) {} }, 400);
      gate = null; kit = null;
    }
    if (!active.size) clock.t0 = null;                 // chords still held keep the grid going
    else clock.lastSound = ctx.currentTime;
    VC.app.transportChanged(false);
  }
  const playing = () => clock.transport || starting;
  /* STOP, with nothing left going: the grid lets go now, not after a bar of silence — the beat dots stop with the
     music (2.0, 2026-12-04: the Play button stops a Hold too, app.js togglePlay) */
  function letGo() { if (!clock.transport && !starting && !active.size) clock.t0 = null; }

  /* a new tempo: the grid keeps its place (the next sound comes at the new speed) */
  function setBpm(n) {
    const spb = 60 / n;
    if (clock.t0 !== null && ctx) {
      const t = ctx.currentTime;
      const beats = (t - clock.t0) / clock.spb;
      clock.t0 = t - beats * spb;
    }
    clock.spb = spb;
  }
  function setMeter(m) {
    meter = m;
    const was = clock.transport;
    if (was) stop();
    releaseAll();
    clock.t0 = null;
    return was;
  }
  /* a beat chosen while playing comes in at the next bar line (the grid stays where it is) */
  function setBeat(b) {
    beat = b && b.hits && b.hits.length ? Object.assign({}, b, { offset: 0 }) : null;
    beatNext = { pass: 0, idx: 0 };
    if (beat && clock.transport && ctx) {
      const bar = Math.max(0, Math.ceil((ctx.currentTime + 0.05 - clock.t0) / (meter.beats * clock.spb)));
      beat.offset = bar * meter.beats;
    }
  }

  /* ---------------- hearing a chord from its settings ---------------- */
  let hearing = null;
  function hear(place, bars) {
    audio();
    if (hearing) { hearing.ids.forEach(id => Audio.stop(id)); clearTimeout(hearing.timer); }
    const box = VC.app.boxPlay(place, true);                 // its settings' Hear it: the chord itself, no modifier
    if (!box || !box.midis.length) return;
    if (box.sound && window.Samples && Samples.isSampled(box.sound)) Samples.want(box.sound);
    const p = R.pattern(box.rhythm, meter, box.midis.length);
    const t = ctx.currentTime + 0.05, cs = (60 / (prefs().bpm || 100)) / meter.per;
    const ids = [];
    const v = { midis: box.midis, lastRank: -1 };
    if (p.held || p.empty) {
      ids.push(Audio.schedule('chords', freqs(box.midis), box.sound, t, 1.6, 1));
    } else {
      const n = bars || 2;
      for (let b = 0; b < n; b++) p.strikes.forEach(st => {
        const c = b * p.barCells + st.c;
        const ms = notesOf(v, st);
        const hold = Math.min(st.ring, n * p.barCells - c) * cs;
        ids.push(Audio.schedule('chords', freqs(ms), box.sound, t + c * cs, hold, 1));
      });
    }
    hearing = { ids, timer: setTimeout(() => { hearing = null; }, 8000) };
  }
  function stopHearing() { if (hearing) { hearing.ids.forEach(id => Audio.stop(id)); hearing = null; } }

  /* ---------------- what the screen follows ---------------- */
  function onHit(fn) { hitFns.push(fn); }
  function tellHit(place, at, st, cell) {
    const ms = Math.max(0, EVMCountIn.heardAt(ctx, at) - performance.now());
    const info = { place, strike: st, cell: cell == null ? null : mod(cell, meter.barCells) };
    setTimeout(() => hitFns.forEach(fn => { try { fn(info); } catch (e) {} }), ms);
  }
  function position() {
    if (!ctx || clock.t0 === null) return { running: false };
    const lat = ctx.outputLatency || ctx.baseLatency || 0;
    const heard = ctx.currentTime - lat;
    const beats = (heard - clock.t0) / clock.spb;
    return {
      running: true, transport: clock.transport, counting: clock.transport ? beats < clock.start : beats < 0,
      beat: mod(Math.floor(beats), meter.beats), bar: Math.floor(beats / meter.beats),
      cell: mod(Math.floor((heard - clock.t0) / cellSec()), meter.barCells), meter, beats, song: !!songOn
    };
  }

  /* ---------------- for the song (song.js) ---------------- */
  function onEvent(fn) { evFns.push(fn); }
  function tell(ev) { if (evFns.length) evFns.forEach(fn => { try { fn(ev); } catch (e) { console.error(e); } }); }
  const beatAt = t => (clock.t0 === null ? null : (t - clock.t0) / clock.spb);
  const timeOfBeat = b => clock.t0 + b * clock.spb;
  /* one hit of the beat on the shared kit, to the sample (as pumpBeat): r = beats to the next hit of it, tone = which of its sounds */
  function hit(at, i, r, g, tone) {
    if (!kit) return;
    const gapMs = (r || 0) * clock.spb * 1000;
    const o = Object.assign(gapMs > 0 ? kit.optionsForRepeat(i, gapMs) : {}, { gain: g == null ? 1 : g, tone: tone || '' });
    timedCk.soundAt(at, () => { try { kit.play(i, o); } catch (e) {} });
  }
  const latency = () => (ctx ? ctx.outputLatency || ctx.baseLatency || 0 : 0);

  VC.player = {
    press, release, releaseAll, isSounding, isActive, revoice, holding,
    play, stop, playing, letGo, setBpm, setMeter, setBeat, hear, stopHearing,
    position, onHit, applyLevels, audio,
    onEvent, setSongPump: fn => { songPump = fn; }, beatAt, timeOf: timeOfBeat, hit, latency, inputAt,
    now: () => (ctx ? ctx.currentTime : 0), get spb() { return clock.spb; }, get songOn() { return songOn; },
    get meter() { return meter; }, get beat() { return beat; }
  };
})();
