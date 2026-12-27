/* ==========================================================================
   Virtual Chordophone — app.js                                 VC.app
   --------------------------------------------------------------------------
   The page: the chord boxes (most of the screen), the two bars, the
   popovers and sheets. What is kept, and how, is store.js / library.js;
   lessons are lessons.js. (2.0: rail.js is gone — each pad has its own
   modifier keys, below.)

   A CHORD BOX has three parts (2026-11-22, the user):
     • the main area = STRIKE       the whole chord once, ringing while held
                                    (with its Hold switch on: the chord's rhythm — 2026-12-16)
     • HOLD (bottom-left corner)    a switch: what the main area plays (below)
     • ⚙ (top-right corner)         its settings: Rhythm · Chord & notes
   Keys: F S D A · G R · E W Q · 1–5 (and T on My board) play the pads as
   their Hold switch says; with Shift held, or Caps Lock on, the other one.
   Z X C V B are the modifier keys of the pad played last (2.0).
   Space = Play / Stop.

   2026-12-02 (Chordophone 1.5 Design, every recommendation taken):
     • any key, any of Theory's 19 scales; Basic · Full · Extended · Extreme · My board
     • the modifier rail (rail.js): hold 7 and strike D = D7 — REPLACED in 2.0 (below)
     • Edit the board (✎): add, take away, move, duplicate and label boxes, up to 16
     • the family's bottom bar: ▶ · beat dots │ Setup · Sound/Look · Options │ Present,
       the board chip and ✎ as the right hand; the Library chip top right
   The skeleton (1.0, folder virtual-chordophone/) is not here: a room in
   Layout settings plus a workspace now does what it did.

   2.0 (2026-12-04, folder virtual-chordophone-2.0/): the chrome faceplate.
   The same instrument and the same storage as virtual-chordophone/; what
   differs here is the page, not the music:
     • Setup is THE DISPLAY in the top bar (key · scale · tempo · time · beat ·
       the chord sounding now); its pop-up opens under it
     • the bottom bar is transport │ the CHORD BANK (a button a set on a wide
       screen, the chip on a narrow one) + ✎ │ Sound/Look · Options · Present
     • Sound/Look → Look → Finish: Chrome · Black (its own key, S.K.THEME)
     • HOLD LATCHES (the user, 2026-12-04): a tap on a pad's Hold key starts
       its rhythm and it keeps going with the finger gone — until Hold is
       tapped again, or another pad's Hold is (which takes over, so chords
       change without a gap). Shift / Caps Lock + a key the same. Stop ends it
       too; so does a strike while One chord at a time is on (toggleHold)
     • HOLD IS A SWITCH (the user, 2026-12-16 — replaces "a tap on Hold starts
       the rhythm"): tap Hold and it stays down, lit; now a tap on the PAD
       plays the chord's rhythm (latched as above: the pad again stops it,
       another pad takes over). Hold off, the pad strikes the chord. Keys go
       by the switch; Shift or Caps Lock plays the other one (Hold on: F
       strikes; Hold off: F plays the rhythm). Hold switched off stops that
       pad's rhythm. Not kept: a reload, or another layout, starts every
       pad off, as the modifiers do (padHold, setHoldSwitch, playPad)
     • a chord's Rhythm tab has APPLY TO ALL CHORDS (the user, 2026-12-04): one
       press sends its rhythm to every chord, with Undo (it replaces the
       This chord · All chords switch)
     • A PAD'S OWN KEY (the user, 2026-12-04): in Edit the board, tap a pad's
       key cap — it shows ? — and the next key pressed is its key; Esc keeps
       the old one (box.hot, startCapture / setHotKey)
     • EACH PAD HAS ITS OWN MODIFIERS (the user, 2026-12-04 — the rail's five
       tabs for every chord are gone): chosen with ticks in the chord's ⚙ →
       Modifiers, they sit as small keys above its Hold key and rhythm window
       (four a row at most). Tap one on: the pad plays the changed chord from
       its next note (a Hold that is going, or the next strike); tap it off
       and the chord is itself again — tension and resolution. Modifiers of its own are made
       there on a keyboard that starts from the chord's notes (padMod,
       toggleMod, the Modifiers tab, modEdit)
     • SONG MODE (2026-12-05, Song Projects design — the user: "Take all,
       start"; Phase 1): the SONG key beside Play opens the song panel
       (song-panel.js) above the pads. Play plays the song, ● records (One
       chord at a time is on for a take, D5). setSong / padsForSong.
     • THE PADS STAY (the user, 2026-12-16 — reverses D3, "the song has its
       own pads"): pressing SONG changes nothing on screen. The song open
       takes the pads (VC.song.takePads), and a change to them in Song mode
       goes to the song AND the chord layout. Only a song from someone else
       (read-only) or one with music in another time signature shows its own
       pads, with the layout waiting in layoutW (VC.app.ws() answers with it).
       Save my copy of someone else's song files its pads as a chord layout of
       yours and opens it (songCopyKept).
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
  let songOn = false;                       // Song mode: the pads stay the chord layout's, and the song plays with them (2026-12-16)
  let layoutW = null;                       // set only while a song shows ITS OWN pads (someone else's, or another time): the layout waits here
  let layoutSound = null;                   // in Song mode: the chord layout's own instrument (the pads may play a track's)
  const SG = () => VC.song;
  function changed() {
    if (songOn) {
      SG().boardChanged(W);                                // the song keeps the pads it plays with (refused in someone else's)
      if (layoutW) return;                                 // the song's own pads on screen: your chord layout waits, untouched
    }
    if (VC.library) VC.library.changed();
    noteUnsaved();
  }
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
  /* ---------------- A PAD'S MODIFIERS (2.0, the user 2026-12-04) ----------------
     A pad's modifier keys are box.mods, in this order: the CHORD CHANGES (PAD_MOD — six, so they make three full
     rows of two in its ⚙: sus2 sus4 7sus4 add9 7 maj7), 'inv' = THE INVERSION SWITCH, then its own (box.myMods
     [{ id, name?, voice, for }]). One change is on at a time on a pad (padMod, not kept): tapping another moves
     straight to it. An own modifier works while the pad plays the chord it was made for (as own notes do, D8);
     else it rests, unseen.
     THE INVERSION SWITCH (the user, same day, second pass): a vertical switch, Root at the bottom, then 6, 6/4,
     6/5, 4/3, 4/2 at the top (box.invPts: the points it has; none = all five). Where it stands (padInv, not kept;
     untouched = the chord as set, its own inversion if Chord & notes gave it one) goes WITH the change that is
     on: sus2 at 6/4 is G C D, not C G D. On own notes it puts that member of the chord in the bass, below the rest.
     Keys: Z X C V B = the first five changes of the pad played last (curPad), ↑ ↓ = its switch. */
  const PAD_MOD = {
    sus2: { label: 'sus2', adds: ['sus2'], does: 'The 3rd drops to the 2nd' },
    sus4: { label: 'sus4', adds: ['sus4'], does: 'The 3rd rises to the 4th' },
    '7sus4': { label: '7sus4', adds: ['b7', 'sus4'], does: 'The 4th for the 3rd, and the minor 7th: resolve it to 7, or to the chord' },
    add9: { label: 'add9', adds: ['add9'], does: 'Adds the 9th' },
    b7: { label: '7', adds: ['b7'], does: 'Adds the minor 7th' },
    maj7: { label: 'maj7', adds: ['maj7'], does: 'Adds the major 7th' }
  };
  const PAD_IDS = S.PAD_MODS;                              // their order
  const INV_IDS = S.INV_POINTS;                            // inv6 inv64 inv65 inv43 inv42, low to high on the switch
  const INV_N = { inv6: 1, inv64: 2, inv65: 1, inv43: 2, inv42: 3 };
  const invName = p => (p === 'root' ? 'Root' : C.MOD_BY_ID[p].name);
  const padMod = {};                                       // pad → the change on now
  const padInv = {};                                       // pad → where its switch stands ('root', 'inv6' …), if moved
  const padHold = {};                                      // pad → its Hold switch is on: the pad plays its rhythm (2026-12-16, not kept)
  const holdOn = id => !!padHold[id];
  let curPad = null;                                      // the pad played last (setCurrent)
  const MOD_KEYS = ['Z', 'X', 'C', 'V', 'B'];
  const MOD_CODES = ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB'];
  const modsOn = () => can('rail');
  const myModsOf = id => boxOf(id).myMods || [];
  const myModOf = (id, m) => myModsOf(id).find(x => x.id === m) || null;
  const myModFits = (id, x) => !!x && C.sameSpec(x.for, baseSpec(id));
  function padMods(id) {                                    // the modifier keys on the pad now (not the switch)
    if (!modsOn()) return [];
    return (boxOf(id).mods || []).filter(m => PAD_MOD[m] || myModFits(id, myModOf(id, m)));
  }
  const hasSwitch = id => modsOn() && (boxOf(id).mods || []).indexOf('inv') !== -1;
  const ownInv = id => baseSpec(id).mods.find(x => INV_N[x]) || 'root';
  /* the switch's points, bottom to top: Root, then the ones chosen (and the chord's own inversion, if it has one) */
  function invPoints(id) {
    const pts = boxOf(id).invPts || INV_IDS, own = ownInv(id);
    return ['root'].concat(INV_IDS.filter(p => pts.indexOf(p) !== -1 || p === own));
  }
  function modNow(id) { const m = padMod[id]; return m && padMods(id).indexOf(m) !== -1 ? m : null; }
  /* where the switch stands: moved (padInv), else the chord's own; null when the pad has no switch */
  function invNow(id) {
    if (!hasSwitch(id)) return null;
    const p = padInv[id];
    return p && invPoints(id).indexOf(p) !== -1 ? p : ownInv(id);
  }
  const moved = id => hasSwitch(id) && !!padInv[id] && padInv[id] !== ownInv(id);
  /* what it plays now: its chord, with the change that is on and the switch's inversion (plain: the chord itself) */
  function specOf(id, plain) {
    const base = baseSpec(id);
    if (plain) return base;
    const m = modNow(id), inv = invNow(id);
    let sp = base;
    if (inv === 'root' && base.mods.some(x => INV_N[x])) sp = Object.assign({}, base, { mods: base.mods.filter(x => !INV_N[x]) });
    const add = (m && PAD_MOD[m] ? PAD_MOD[m].adds : []).concat(inv && inv !== 'root' ? [inv] : []);
    return add.length ? C.withHeld(sp, add) || sp : sp;
  }
  /* notes of its own (an own modifier's while it is on; its own notes unless a change is on), with the switch:
     its inversion puts that member of the chord — counted up from the root as the engine counts them (3rd, 5th,
     7th; the 2nd or 4th where there is no 3rd) — in the bass, just below the lowest note */
  function invertVoice(v, rootSemis, n) {
    const iv = s => ((s - rootSemis) % 12 + 12) % 12;
    const ivs = Array.from(new Set(v.map(iv)));
    const has3 = ivs.some(i => i === 3 || i === 4);
    const members = ivs.filter(i => i === 3 || i === 4 || (i >= 6 && i <= 8) || i >= 9 || (!has3 && (i === 2 || i === 5))).sort((a, b) => a - b);
    const t = members[n - 1];
    const low = Math.min(...v);
    if (t === undefined || iv(low) === t) return v;
    return C.cleanVoice(v.concat([low - ((iv(low) - t + 12) % 12 || 12)])) || v;
  }
  function voiceNow(id, plain) {
    const m = plain ? null : modNow(id);
    const v = !m ? voiceOf(id) : PAD_MOD[m] ? null : C.cleanVoice(myModOf(id, m).voice);
    if (!v || plain) return v;
    const inv = invNow(id);
    return inv && inv !== 'root' ? invertVoice(v, T.degreeSemis(baseSpec(id).root), INV_N[inv]) : v;
  }
  const rhythmOf = id => R.clean(boxOf(id).rhythm || R.defaultRhythm(meter()), meter());
  const midisOf = (id, plain) => C.midis(specOf(id, plain), voiceNow(id, plain), W.key);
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
    W.board.forEach(id => { const h = boxOf(id).hot; if (h && !used.has(h)) take(id, h); });   // 2.0: a pad's own key comes first
    W.board.forEach(id => { if (out[id]) return; const b = boxOf(id); if (!b.spec && b.role && !used.has(b.role.toUpperCase())) take(id, b.role.toUpperCase()); });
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
  function nameParts(id, plain) {
    const d = C.describe(specOf(id, plain), voiceNow(id, plain), W.key);
    return { d, big: PR.names === 'letter' ? d.letter : d.roman, small: PR.names === 'letter' ? d.roman : d.letter };
  }
  /* a modifier's name on its key: sus4, 7sus4, 7, an own one's name (or the chord it makes) */
  function modLabel(id, m) {
    if (PAD_MOD[m]) return esc(PAD_MOD[m].label);
    const x = myModOf(id, m);
    if (!x) return '';
    return x.name ? esc(x.name) : C.labelHTML(C.describe(baseSpec(id), x.voice, W.key).letter);
  }
  function modChord(id, m) {                               // the chord a modifier makes on this pad (in root position): { letter, roman, tones }
    return PAD_MOD[m] ? C.describe(C.withHeld(baseSpec(id), PAD_MOD[m].adds), null, W.key) : C.describe(baseSpec(id), (myModOf(id, m) || {}).voice, W.key);
  }
  const modWords = m => (PAD_MOD[m] ? PAD_MOD[m].does : 'Your own');
  /* THE MODIFIER KEYS: rows above Hold and the rhythm window, four a row at most (5–6 make two rows of three).
     With the INVERSION SWITCH it stands at the left, two keys high, and the keys sit beside it in two rows (three a
     row at most), any more in rows below. */
  function modLayout(id) {
    const n = padMods(id).length, sw = hasSwitch(id);
    if (!sw) { if (!n) return { rows: 0, cols: 0, sw }; const rows = Math.ceil(n / 4); return { rows, cols: Math.ceil(n / rows), sw }; }
    if (!n) return { rows: 2, cols: 1, sw };
    const mc = Math.min(3, Math.ceil(n / 2));
    return { rows: 2 + Math.ceil(Math.max(0, n - 2 * mc) / (mc + 1)), cols: mc + 1, sw };
  }
  function invHtml(id) {
    const pts = invPoints(id), cur = invNow(id), i = pts.indexOf(cur);
    return '<div class="box-inv' + (moved(id) ? ' moved' : '') + '" data-part="inv" role="slider" aria-orientation="vertical" aria-label="Inversion" aria-valuemin="0" aria-valuemax="' + (pts.length - 1) +
      '" aria-valuenow="' + i + '" aria-valuetext="' + invName(cur) + '" title="Inversion — slide it, or tap a point (↑ ↓ on the pad you played last)" style="--n:' + pts.length + ';--i:' + i + '">' +
      '<span class="inv-slot"><i class="inv-knob"></i></span><span class="inv-pts">' +
      pts.slice().reverse().map(p => '<span class="inv-pt' + (p === cur ? ' on' : '') + '" data-inv="' + p + '">' + invName(p) + '</span>').join('') + '</span></div>';
  }
  function modsHtml(id) {
    const ms = padMods(id), L = modLayout(id);
    if (!L.rows) return '';
    const on = modNow(id);
    return '<div class="box-mods' + (L.sw ? ' with-inv' : '') + '" style="--mcols:' + L.cols + '" role="group" aria-label="Modifiers">' + (L.sw ? invHtml(id) : '') + ms.map((m, i) => {
      const d = modChord(id, m);
      return '<button type="button" class="box-mod' + (m === on ? ' on' : '') + '" data-part="mod" data-mod="' + m + '" aria-pressed="' + (m === on) + '"' +
        ' aria-label="' + esc(d.letter) + ' — ' + (m === on ? 'on: tap for the chord again' : 'tap it on') + '" title="' + esc(d.letter + ' · ' + modWords(m) + (i < 5 ? ' (' + MOD_KEYS[i] + ')' : '')) + '">' +
        (i < 5 ? '<kbd>' + MOD_KEYS[i] + '</kbd>' : '') + '<b>' + modLabel(id, m) + '</b></button>';
    }).join('') + '</div>';
  }
  const modRows = id => modLayout(id).rows;
  function faceHtml(id) {
    const { d, big, small } = nameParts(id);
    const b = boxOf(id);
    const tones = PR.showNotes ? '<div class="box-tones">' + d.tones.map(t => '<span style="--tc:' + t.color + '">' + esc(t.name) + '</span>').join('') + '</div>' : '';
    const label = b.label ? '<div class="box-label">' + esc(b.label) + '</div>' : '';
    return label + '<div class="box-name" style="--s:' + C.nameScale(big) + '">' + C.labelHTML(big) + '</div>' + '<div class="box-sub">' + C.labelHTML(small) + '</div>' + tones;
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
  const gearShown = () => can('rhythm') || can('editChord') || can('ownNotes') || (modsOn() && can('chooseMods'));
  const footHtml = id => stripHtml(id) + '<div class="box-rhythm">' + esc(R.describe(rhythmOf(id), meter()).title) + '</div>';
  function boxCls(id, d) {
    return 'box' + (PL.isSounding(id) ? ' on' : '') + (!modNow(id) && voiceOf(id) ? ' own' : '') + (d.inScale ? '' : ' outside') + (editing ? ' editing' : '') +
      (dragging && dragging.id === id ? ' dragging' : '') + (curPad === id ? ' keyed' : '') + (modNow(id) || moved(id) ? ' modded' : '') + (!editing && modRows(id) >= 2 ? ' mods-many' : '') + (!editing && hasSwitch(id) ? ' has-inv' : '');
  }
  /* THE HOLD SWITCH (the user, 2026-12-16): on, the pad plays the chord's rhythm; off, it strikes. These are its words,
     and the pad's — which say what Shift or Caps Lock + its key does (the other one). setHoldSwitch keeps them up to date. */
  const mainWords = (id, roman) => (holdOn(id) ? 'Play the rhythm of ' : 'Strike ') + esc(roman);
  function mainTitle(id, k) {
    const on = holdOn(id);
    return (on ? 'The chord’s rhythm — tap again to stop it' : 'Strike') + (k ? ' (' + k + ') · Shift+' + k + ' or Caps Lock: ' + (on ? 'strike it' : 'its rhythm') : '');
  }
  const holdWords = (id, roman) => 'Hold for ' + esc(roman) + ': ' + (holdOn(id) ? 'on, the pad plays its rhythm' : 'off, the pad strikes the chord');
  const holdTitle = id => (holdOn(id) ? 'Hold is on: the pad plays the chord’s rhythm. Tap to switch it off' : 'Hold: switch it on and the pad plays the chord’s rhythm');
  function boxHtml(id) {
    const { d } = nameParts(id);
    const k = keyLabel(id);
    const rows = editing ? 0 : modRows(id);
    let h = '<div class="' + boxCls(id, d) + '" data-place="' + id + '" style="--c:' + d.color + ';--mod-rows:' + rows + '">' +
      '<div class="box-main" data-part="main" role="button" aria-label="' + (editing ? 'Change ' + esc(d.roman) : mainWords(id, d.roman)) + '" title="' + (editing ? 'Change this chord' : mainTitle(id, k)) + '">' +
        (editing ? '<button type="button" class="box-key box-key-set' + (capturing === id ? ' asking' : '') + '" data-part="hotkey" aria-label="The computer key for ' + esc(d.roman) + (k ? ': ' + k : '') + '. Change it" title="Give this chord another key">' + (capturing === id ? '?' : k || '–') + '</button>'
          : k ? '<span class="box-key" aria-hidden="true">' + k + '</span>' : '') +
        '<div class="box-face">' + faceHtml(id) + '</div>' +
        (editing ? '' : '<div class="box-foot">' + footHtml(id) + '</div>') +
      '</div>' + (editing ? '' : modsHtml(id));
    if (editing) {
      h += '<button class="box-x" data-part="remove" type="button" aria-label="Take ' + esc(d.roman) + ' away" title="Take it away">' + XICON + '</button>' +
        '<div class="box-grip" data-part="grip" role="button" aria-label="Move ' + esc(d.roman) + '" title="Drag to move">' + GRIP + '</div>' +
        '<button class="box-dup" data-part="dup" type="button" aria-label="Duplicate ' + esc(d.roman) + '" title="Duplicate">' + DUP + '</button>';
    } else {
      if (gearShown()) h += '<button class="box-gear" data-part="gear" type="button" aria-label="Settings for ' + esc(d.roman) + '" title="This chord’s settings">' + GEAR + '</button>';
      const on = holdOn(id), going = PL.isActive(holdKey(id));
      h += '<div class="box-hold' + (on ? ' on' : '') + (going ? ' going' : '') + '" data-part="hold" role="button" aria-pressed="' + on + '" aria-label="' + holdWords(id, d.roman) + '" title="' + holdTitle(id) + '">' + HOLD + '<span>Hold</span></div>';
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
  /* a modifier on or off: the pad's name, notes, rhythm window and keys change IN PLACE — a finger on its Strike
     or Hold keeps its press (rebuilding those would lose the finger) */
  function refreshPad(id) {
    const el = boxesEl.querySelector('.box[data-place="' + id + '"]');
    if (!el || editing) return;
    const { d } = nameParts(id);
    el.className = boxCls(id, d);
    el.style.setProperty('--c', d.color);
    const face = el.querySelector('.box-face'), foot = el.querySelector('.box-foot');
    if (face) face.innerHTML = faceHtml(id);
    if (foot) foot.innerHTML = footHtml(id);
    const sw = el.querySelector('.box-inv');
    if (sw) {
      const pts = invPoints(id), cur = invNow(id), i = pts.indexOf(cur);
      sw.style.setProperty('--i', i);
      sw.classList.toggle('moved', moved(id));
      sw.setAttribute('aria-valuenow', i); sw.setAttribute('aria-valuetext', invName(cur));
      sw.querySelectorAll('.inv-pt').forEach(x => x.classList.toggle('on', x.dataset.inv === cur));
    }
    const on = modNow(id);
    el.querySelectorAll('.box-mod').forEach(b => {
      const yes = b.dataset.mod === on;
      b.classList.toggle('on', yes);
      b.setAttribute('aria-pressed', yes ? 'true' : 'false');
      b.setAttribute('aria-label', modChord(id, b.dataset.mod).letter + ' — ' + (yes ? 'on: tap for the chord again' : 'tap it on'));
    });
  }
  /* THE SWITCH MOVED: heard at once, with the change that is on */
  function setInv(id, p) {
    setCurrent(id);
    if (invNow(id) === p) return;
    padInv[id] = p;
    refreshPad(id);
    PL.revoice();
    renderNow();
  }
  function stepInv(id, d) {
    const pts = invPoints(id), i = pts.indexOf(invNow(id));
    const j = clamp(i + d, 0, pts.length - 1);
    if (j !== i) setInv(id, pts[j]);
  }
  /* a finger on the switch: the point nearest it, and on as it slides */
  let invDrag = null;
  function invAt(sw, y) {
    let best = null, bd = Infinity;
    sw.querySelectorAll('.inv-pt').forEach(x => { const r = x.getBoundingClientRect(), dd = Math.abs(r.top + r.height / 2 - y); if (dd < bd) { bd = dd; best = x.dataset.inv; } });
    return best;
  }
  /* TAP A MODIFIER: on (the one before on this pad goes off), or off — heard at once (player.revoice) */
  function toggleMod(id, m) {
    if (padMod[id] === m) delete padMod[id]; else padMod[id] = m;
    setCurrent(id);
    refreshPad(id);
    PL.revoice();
    renderNow();
  }
  /* the pad played last: Z X C V B work its modifier keys (they show on it) */
  function setCurrent(id) {
    if (curPad === id) return;
    curPad = id;
    boxesEl.querySelectorAll('.box[data-place]').forEach(el => el.classList.toggle('keyed', el.dataset.place === id));
  }
  /* THE GRID (§6.2): for any count up to 16, the columns that give the biggest boxes (wider than tall, not
     too much), a short last row centred. (2.0: no rail — each pad carries its own modifier keys.) */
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
    const g = bestGrid(n, sw - 2 * gap, sh - 2 * gap, gap);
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
  let nowId = null;
  function light(id, on) {
    const el = boxesEl.querySelector('.box[data-place="' + id + '"]');
    if (el) el.classList.toggle('on', !!on);
    const hk = el && el.querySelector('.box-hold');
    if (hk) hk.classList.toggle('going', PL.isActive(holdKey(id)));   // its arrows turn while the rhythm is going
    syncPlay();                                          // a Hold on or off turns the Play button on or off
    if (on) nowId = id;
    else if (nowId === id) nowId = shown().find(x => x !== id && PL.isSounding(x)) || null;
    renderNow();
  }
  /* the display's CHORD field: the chord sounding now, by letter with its numeral */
  function renderNow() {
    const el = $('lcd-now');
    if (!el) return;
    if (!nowId || shown().indexOf(nowId) === -1) { nowId = null; el.textContent = '– –'; return; }
    const d = C.describe(specOf(nowId), voiceNow(nowId), W.key);
    el.innerHTML = C.labelHTML(d.letter) + '<small>' + C.labelHTML(d.roman) + '</small>';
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

  /* ================= PLAYING THE BOXES ================= */
  /* THE RHYTHM LATCHES (2.0): one press starts the chord's rhythm and it stays on; the same pad again stops it,
     another pad's rhythm moves to that chord (the one before lets go, also with One chord at a time off). The
     player lights the pad, and light() turns each Hold key's arrows while its rhythm is really going.
     (2026-12-16: the press is the PAD's, with its Hold switch on — or its key with Shift / Caps Lock — not Hold's.) */
  const holdKey = id => id + ':pattern';
  function toggleHold(id, at) {
    setCurrent(id);
    if (PL.isActive(holdKey(id))) { PL.release(holdKey(id)); return; }
    // the Hold that was going is HANDED OVER, not cut: the note it is in rings on and this chord comes in on its
    // next note (the user, 2026-12-04 — player.js "A change comes in on the next note")
    PL.press(id, 'pattern', shown().filter(x => x !== id && PL.isActive(holdKey(x))).map(holdKey), at);
  }
  function releaseHolds(but) { shown().forEach(x => { if (x !== but && PL.isActive(holdKey(x))) PL.release(holdKey(x)); }); }
  /* THE HOLD SWITCH (the user, 2026-12-16): a tap puts it on — down, its light lit — and the pad plays the chord's
     rhythm; another tap puts it off and the pad strikes again. Off also stops that pad's rhythm, if it is going
     (as a tap on Hold always did). Nothing sounds as it goes on: the pad does that. */
  function setHoldSwitch(id, on) {
    if (on) padHold[id] = true; else delete padHold[id];
    setCurrent(id);
    if (!on && PL.isActive(holdKey(id))) PL.release(holdKey(id));
    const el = boxesEl.querySelector('.box[data-place="' + id + '"]');
    if (!el) return;
    const roman = nameParts(id).d.roman;
    const hk = el.querySelector('.box-hold'), main = el.querySelector('.box-main');
    if (hk) { hk.classList.toggle('on', !!on); hk.setAttribute('aria-pressed', on ? 'true' : 'false'); hk.setAttribute('aria-label', holdWords(id, roman)); hk.title = holdTitle(id); }
    if (main) { main.setAttribute('aria-label', mainWords(id, roman)); main.title = mainTitle(id, keyLabel(id)); }
  }
  /* A PAD PRESSED (a finger on its main area, or its key): the rhythm (latched) or a strike — rhythm is its Hold
     switch, turned the other way by Shift / Caps Lock on a key. Returns the strike's key, for the lift to let go */
  function playPad(id, rhythm, at) {
    let key = null;
    if (rhythm) toggleHold(id, at);                       // latched: lifting the finger or the key lets nothing go
    else { setCurrent(id); key = PL.press(id, 'strike', undefined, at); }
    if (songOn) VC.songPanel.padPicked(id);               // a chord on the song's line is open: it takes this pad's chord
    return key;
  }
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
    if (part === 'mod') { toggleMod(box.dataset.place, partEl.dataset.mod); return; }   // a modifier key: on / off, nothing struck
    if (part === 'inv') {                                                                // the inversion switch: the point under the finger, and on as it slides
      try { partEl.setPointerCapture(e.pointerId); } catch (err) {}
      invDrag = { pointerId: e.pointerId, id: box.dataset.place, el: partEl };
      partEl.classList.add('pressed');
      const p = invAt(partEl, e.clientY);
      if (p) setInv(invDrag.id, p);
      return;
    }
    const target = partEl || box;
    try { target.setPointerCapture(e.pointerId); } catch (err) {}
    target.classList.add('pressed');
    const at = PL.inputAt(e.timeStamp);                          // when it was pressed (a recorder reads a Strike by it, #49)
    const id = box.dataset.place;
    if (part === 'hold') { setHoldSwitch(id, !holdOn(id)); pointers.set(e.pointerId, { key: null, el: target }); return; }   // the switch: on, off
    pointers.set(e.pointerId, { key: playPad(id, holdOn(id), at), el: target });
  });
  function endPointer(e) {
    if (dragging && dragging.pointerId === e.pointerId) { endDrag(); return; }
    if (invDrag && invDrag.pointerId === e.pointerId) { invDrag.el.classList.remove('pressed'); invDrag = null; return; }
    const hold = pointers.get(e.pointerId);
    if (!hold) return;
    pointers.delete(e.pointerId);
    hold.el.classList.remove('pressed');
    if (hold.key) PL.release(hold.key, undefined, PL.inputAt(e.timeStamp));
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => boxesEl.addEventListener(t, endPointer));
  boxesEl.addEventListener('pointermove', e => {
    if (dragging && dragging.pointerId === e.pointerId) moveDrag(e);
    else if (invDrag && invDrag.pointerId === e.pointerId) { const p = invAt(invDrag.el, e.clientY); if (p) setInv(invDrag.id, p); }
  });
  boxesEl.addEventListener('click', e => {
    const box = e.target.closest('.box');
    if (!box) return;
    const partEl = e.target.closest('[data-part]');
    const part = partEl ? partEl.dataset.part : 'main';
    if (!editing) {
      if (part === 'gear') openBoxSheet(box.dataset.place);
      else if (part === 'mod' && e.detail === 0) toggleMod(box.dataset.place, partEl.dataset.mod);   // Enter on a focused modifier key
      return;
    }
    if (part === 'hotkey') { startCapture(box.dataset.place); return; }
    if (part === 'add') { openChordPicker('add'); return; }
    if (part === 'remove') { removeBox(box.dataset.place); return; }
    if (part === 'dup') { duplicateBox(box.dataset.place); return; }
    if (part === 'grip') return;
    openBoxSheet(box.dataset.place);
  });
  boxesEl.addEventListener('contextmenu', e => e.preventDefault());

  /* the computer's keys */
  const keysDown = new Map();
  /* WHO HAS THE KEYS (2026-12-26, bug 10). A field you type in does. A menu, a slider or a switch does only for someone
     who came to it with Tab: one worked with the mouse or a finger gives the keys back to the pads at the next key —
     before, S after choosing an instrument chose Strings, and after a slider the pads were silent until the window
     closed. (A slider keeps the arrow keys, to nudge it; a menu that is still open keeps them all.)
     True: leave this key alone. The song panel and the Notes view ask here too. */
  const NOT_TEXT = /^(range|checkbox|radio|button|submit|reset|color|file)$/;
  const isText = el => el.isContentEditable || el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !NOT_TEXT.test(el.type));
  const isControl = el => el.tagName === 'SELECT' || (el.tagName === 'INPUT' && NOT_TEXT.test(el.type));
  const menuOpen = el => { try { return el.tagName === 'SELECT' && el.matches(':open'); } catch (err) { return false; } };   // (older browsers do not know :open)
  let tabbing = false, tabbed = null;                    // tabbed: the control Tab came to
  document.addEventListener('keydown', e => { tabbing = e.key === 'Tab' && !e.metaKey && !e.ctrlKey && !e.altKey; }, true);
  document.addEventListener('pointerdown', () => { tabbing = false; tabbed = null; }, true);
  document.addEventListener('focusin', e => { tabbed = tabbing || e.target === tabbed ? e.target : null; });
  function keysTaken(e) {
    const el = document.activeElement;
    if (!el || el === document.body) return false;
    if (isText(el)) {
      // a letter or Space is nothing to a number field (the tempo): the number is kept, and the key is the pads'
      if (el.type !== 'number' || e.metaKey || e.ctrlKey || e.altKey || !/^(Key[A-Z]|Space)$/.test(e.code)) return true;
      el.blur();
      return false;
    }
    if (!isControl(el)) return false;
    if (el === tabbed || menuOpen(el)) return true;
    if (el.type === 'range' && /^(Arrow|Home$|End$|Page)/.test(e.key)) return true;
    if (e.key.length === 1) el.blur();                   // a letter, a number or Space: the control lets go before it can take it
    return false;
  }
  const anySheet = () => !!topSheet();
  document.addEventListener('keydown', e => {
    if (capturing && !e.metaKey && !e.ctrlKey && !e.altKey) { captureKey(e); return; }   // a pad is waiting for its new key
    if (e.key === 'Escape') {
      if (popOpen) { closePop(); e.preventDefault(); return; }
      if (topSheet()) { closeSheet(topSheet()); e.preventDefault(); return; }
      if (editing) { setEditing(false); e.preventDefault(); return; }
      if (document.body.classList.contains('present')) { setPresent(false); e.preventDefault(); }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || anySheet() || keysTaken(e)) return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (e.repeat) return;
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') document.activeElement.blur();
      togglePlay();
      return;
    }
    if (editing) return;
    const id = codeMap()[e.code];
    if (!id) {                                           // Z X C V B: the modifier keys of the pad played last; ↑ ↓ its switch
      if ((e.code === 'ArrowUp' || e.code === 'ArrowDown') && curPad && shown().indexOf(curPad) !== -1 && hasSwitch(curPad)) {
        e.preventDefault();
        if (!e.repeat) stepInv(curPad, e.code === 'ArrowUp' ? 1 : -1);
        return;
      }
      const mi = MOD_CODES.indexOf(e.code);
      const m = mi !== -1 && curPad && shown().indexOf(curPad) !== -1 ? padMods(curPad)[mi] : null;
      if (m) { e.preventDefault(); if (!e.repeat) toggleMod(curPad, m); }
      return;
    }
    e.preventDefault();
    if (e.repeat || keysDown.has(e.code)) return;
    // the pad's Hold switch says rhythm or strike; Shift held, or Caps Lock on, plays the other one (2026-12-16)
    const other = e.shiftKey || (e.getModifierState && e.getModifierState('CapsLock'));
    const key = playPad(id, holdOn(id) !== !!other, PL.inputAt(e.timeStamp));
    keysDown.set(e.code, key);
    const el = boxesEl.querySelector('.box[data-place="' + id + '"] [data-part="main"]');
    if (el) { el.classList.add('pressed'); keysDown.set(e.code + ':el', el); }
  });
  document.addEventListener('keyup', e => {
    if (!keysDown.has(e.code)) return;
    const key = keysDown.get(e.code);
    const el = keysDown.get(e.code + ':el');
    keysDown.delete(e.code); keysDown.delete(e.code + ':el');
    if (el) el.classList.remove('pressed');
    if (key) PL.release(key, undefined, PL.inputAt(e.timeStamp));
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
    toast('This is now My board — Basic, Full, Extended and Extreme are still in the chord bank');
  }
  function setEditing(on) {
    if (on && !can('editBoard')) return;
    if (on && songRO()) return;                            // #11: a song kept as it came
    if (on && W.set !== 'mine' && W.board.length) { W.set = 'mine'; toast('Editing My board'); changed(); }
    editing = !!on;
    capturing = null;
    renderEditHint();
    PL.releaseAll();
    document.body.classList.toggle('editing', editing);
    $('edit-btn').setAttribute('aria-pressed', editing ? 'true' : 'false');
    $('edit-banner').hidden = !editing;
    closePop();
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
    delete W.boxes[nid].hot;                             // the copy takes a key of its own
    W.board.splice(W.board.indexOf(real) + 1, 0, nid);
    changed(); renderBoxes(); renderBar();
  }
  /* ---------------- a pad's own computer key (2.0, the user 2026-12-04) ----------------
     In Edit the board a pad's key cap is a button. Tap it: it shows ? and the next key pressed is the pad's key.
     Esc — or a tap anywhere else — keeps the old one. Letters and numbers; Z X C V B stay the modifier keys' while
     a pad on the board has modifiers. A key another pad has is swapped: that pad takes this one's old key. The first change writes every
     pad's key down (box.hot), so nothing else on the board moves. */
  let capturing = null;                                  // the pad (as shown) waiting for its key
  const EDIT_HINT = $('edit-hint').innerHTML;
  function renderEditHint() {
    if (!capturing) { $('edit-hint').innerHTML = EDIT_HINT; return; }
    const was = keysNow[capturing];
    $('edit-hint').innerHTML = '<b>Press a key for ' + C.labelHTML(C.describe(baseSpec(capturing), null, W.key).letter) + '</b> · a letter or a number' +
      (was ? ' · <kbd>Esc</kbd> keeps <kbd>' + was + '</kbd>' : ' · <kbd>Esc</kbd> to leave it');
  }
  function startCapture(id) {
    capturing = capturing === id ? null : id;            // its key cap again: never mind
    renderEditHint(); renderBoxes();
  }
  function cancelCapture() {
    if (!capturing) return;
    capturing = null;
    renderEditHint(); renderBoxes();
  }
  function captureKey(e) {
    if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].indexOf(e.key) !== -1) return;
    e.preventDefault();
    if (e.key === 'Escape') { cancelCapture(); return; }
    if (e.repeat) return;
    const m = /^Key([A-Z])$/.exec(e.code) || /^(?:Digit|Numpad)(\d)$/.exec(e.code);
    if (!m) { toast(e.code === 'Space' ? 'Space is Play — choose a letter or a number' : 'Choose a letter or a number'); return; }
    if (MOD_CODES.indexOf(e.code) !== -1 && shown().some(x => padMods(x).length)) { toast(m[1] + ' is one of the modifier keys (Z X C V B) — choose another'); return; }
    setHotKey(capturing, m[1]);
  }
  function setHotKey(id, k) {
    const ids = shown();
    const i = ids.indexOf(id);
    const was = keysNow[id] || null;
    capturing = null;
    renderEditHint();
    if (i === -1 || was === k) { renderBoxes(); return; }
    const j = ids.findIndex(x => x !== id && keysNow[x] === k);       // the pad that has that key now
    const keys = ids.map(x => keysNow[x] || null);
    keys[i] = k;
    if (j !== -1) keys[j] = was;
    ensureMine();                                        // a set board becomes My board, its pads in the same order
    W.board.forEach((bid, n) => {
      const b = Object.assign({}, boxOf(bid));
      if (keys[n]) b.hot = keys[n]; else delete b.hot;
      W.boxes[bid] = b;
    });
    changed(); renderBoxes(); renderBar();
    const name = n => C.describe(baseSpec(W.board[n]), null, W.key).letter;
    toast(name(i) + ' is on ' + k + (j !== -1 ? (was ? ' · ' + name(j) + ' takes ' + was : ' · ' + name(j) + ' has no key now') : ''));
  }
  document.addEventListener('pointerdown', e => {         // a tap anywhere but a key cap: never mind
    if (capturing && !(e.target.closest && e.target.closest('.box-key-set'))) cancelCapture();
  }, true);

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
    $('setup-scale').textContent = C.scale().name;
    $('lcd-time').textContent = W.meter;
    $('lcd-beat').textContent = W.beat ? W.beat.title : 'Click';
    $('setup-bpm').textContent = W.bpm;
    $('setup-btn').title = 'Setup — ' + kn + ' ' + C.scale().name + ', ' + W.meter + ', ' + W.bpm + ' BPM' + (W.beat ? ', ' + W.beat.title : '');
    const set = W.set === 'mine' ? 'My board' : (C.SETS.find(s => s.id === W.set) || C.SETS[0]).name;
    $('board-name').textContent = set;
    $('board-short').textContent = { basic: 'Basic', full: 'Full', extended: 'Extd', extreme: 'Xtrm', mine: 'Mine' }[W.set] || set;
    $('board-btn').title = 'Chords on the boxes: ' + set;
    syncPlay();
    $('sl-btn').hidden = !can('sound') && !can('look');
    renderBank();
    renderNow();
    renderDots();
  }
  /* THE CHORD BANK (2.0): a button a set, each with its light — the board chip's list, laid out on the faceplate.
     A wide screen shows it; a narrow one keeps the chip (style.css). The same rules as the list: a lesson's sets only. */
  const BANK_SHORT = { basic: 'Basic', full: 'Full', extended: 'Extended', extreme: 'Extreme' };
  function renderBank() {
    const L = lessons();
    let h = '';
    C.SETS.filter(s => L.setAllowed(s.id) || s.id === W.set).forEach(s => {
      const ids = C.placesOf(s.id);
      h += '<button type="button" class="bank-btn' + (W.set === s.id ? ' on' : '') + '" data-set="' + s.id + '" aria-pressed="' + (W.set === s.id) + '" title="' + esc(s.name) + ': ' +
        esc(ids.map(p => C.describe(C.defaultSpec(p), null, W.key).roman).join(' ')) + '"><i class="led" aria-hidden="true"></i><span>' + esc(BANK_SHORT[s.id] || s.name) + '</span></button>';
    });
    if (L.setAllowed('mine') || W.set === 'mine') {
      h += '<button type="button" class="bank-btn' + (W.set === 'mine' ? ' on' : '') + '" data-set="mine" aria-pressed="' + (W.set === 'mine') + '"' + (W.board.length ? '' : ' disabled') + ' title="My board' +
        (W.board.length ? ': ' + W.board.length + ' chord' + (W.board.length === 1 ? '' : 's') : can('editBoard') ? ' — tap ✎ to make one' : '') + '"><i class="led" aria-hidden="true"></i><span>My board</span></button>';
    }
    $('bank').innerHTML = h;
  }
  $('bank').addEventListener('click', e => {
    const b = e.target.closest('.bank-btn');
    if (!b || b.disabled || editing) return;
    chooseSet(b.dataset.set);
  });
  function renderDots() {
    const n = meter().beats;
    $('beat-dots').innerHTML = Array.from({ length: n }, (x, i) => '<i data-b="' + i + '"></i>').join('');
  }
  $('play-btn').addEventListener('click', togglePlay);
  $('pill-play').addEventListener('click', togglePlay);
  /* THE PLAY BUTTON IS ON WHILE ANYTHING PLAYS (the user, 2026-12-04): a Hold tapped on turns it on — it shows Stop —
     as the beat does; Stop (or Space) ends the beat and every Hold, and the dots stop with them. Pressed with nothing
     going it is Play, as before: the count-in, then the beat or the click. (A Hold does not start the beat or the
     click: the user plans more for this button later.) */
  function holdsOn() { return shown().some(x => PL.isActive(holdKey(x))); }
  function togglePlay() {
    if (songOn && VC.songNotes && VC.songNotes.isOpen()) return;   // the Notes view / drum editor has the music (a nit: the guard was the panel's, unused)
    if (songOn && (PL.playing() || SG().playing())) { VC.songPanel.stopSong(); syncPlay(); return; }
    if (songOn && !holdsOn()) { VC.songPanel.playSong(false); syncPlay(); return; }
    if (PL.playing()) { PL.stop(); releaseHolds(); PL.letGo(); }
    else if (holdsOn()) { releaseHolds(); PL.letGo(); }
    else PL.play();
    syncPlay();
  }
  function transportChanged() { syncPlay(); }
  function syncPlay() {
    const on = PL.playing() || holdsOn();
    document.body.classList.toggle('playing', on);
    const pb = $('play-btn');
    pb.setAttribute('aria-pressed', on ? 'true' : 'false');
    pb.setAttribute('aria-label', on ? 'Stop (Space)' : 'Play (Space)');
    pb.title = on ? 'Stop (Space)' : songOn ? 'Play the song from the playhead (Space)' : (W.beat ? 'Play ' + W.beat.title : 'Play the click') + ' (Space)';
    $('pill-play').setAttribute('aria-label', on ? 'Stop (Space)' : 'Play (Space)');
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
    if ($(popOpen.btn).closest('#topbar')) {             // the display (Setup): its pop-up hangs under the top bar
      const tb = $('topbar').getBoundingClientRect();
      el.style.top = (tb.bottom + 8) + 'px'; el.style.bottom = 'auto';
      el.style.maxHeight = Math.max(200, bar.top - tb.bottom - 16) + 'px';
    } else { el.style.bottom = (window.innerHeight - bar.top + 8) + 'px'; el.style.top = 'auto'; }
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
    const songLock = songOn && SG().hasContent();
    const locked = (!songOn && !!W.beat) || !can('meter') || songLock;   // in Song mode the song's own beat track counts, not the pads'
    h += '<div class="pop-row"><span class="pop-label">Time</span><div class="meter-chips">' + R.METER_CHOICES.concat(R.METER_CHOICES.indexOf(W.meter) === -1 ? [W.meter] : []).map(id => {
      const m = R.meterOf(id);
      return '<button type="button" class="mchip' + (id === W.meter ? ' on' : '') + '" data-meter="' + id + '"' + (locked && id !== W.meter ? ' disabled' : '') + '><span class="ts"><b>' + m.num + '</b><b>' + m.den + '</b></span></button>';
    }).join('') + '</div></div>';
    if (songLock) h += '<p class="pop-note">This song has music in it, in ' + esc(W.meter) + '. The time signature stays as it is.</p>';
    else if (!songOn && W.beat) h += '<p class="pop-note">The beat (' + esc(W.beat.title) + ') is in ' + esc(W.meter) + '. Remove the beat to choose another time signature.</p>';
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
      if (songOn) h += '<span class="beat-name">' + esc(songBeatName()) + '</span>' + (can('beat') && !SG().readOnly() ? '<button type="button" class="btn small" id="pop-beat">Add a beat…</button>' : '');   // #51: the room's switch
      else if (can('beat')) h += W.beat ? '<span class="beat-name">' + esc(W.beat.title) + '</span><button type="button" class="btn small" id="pop-beat">Change…</button><button type="button" class="btn small ghost" id="pop-beat-rm">Remove</button>'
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
    if (!can('key') || songRO()) return;
    k = ((k % 12) + 12) % 12;
    if (k === W.key) return;
    W.key = k;
    PL.revoice();
    changed(); renderAll();
    if (isOpen('box-sheet')) renderBoxSheet();
  }
  function setScale(id) {
    if (!can('scale') || !T.SCALE_BY_ID[id] || id === W.scale) return;
    if (songRO()) { refreshPop(); return; }
    W.scale = id;
    C.setScale(id);
    PL.releaseAll();
    changed(); renderAll();
    if (isOpen('box-sheet')) renderBoxSheet();
    toast(C.keyName(W.key) + ' ' + C.scale().name + ': ' + shown().slice(0, 6).map(i => C.describe(baseSpec(i), null, W.key).roman).join(' '));
  }
  function setBpm(n, from) {
    if (songRO()) { if (from !== 'field') refreshPop(); return; }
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
    if (from.id === to.id || songRO()) return;
    Object.keys(W.boxes).forEach(p => { if (W.boxes[p].rhythm) W.boxes[p].rhythm = R.refit(W.boxes[p].rhythm, from, to); });
    W.meter = to.id;
    PL.setMeter(to);
    changed(); renderBar(); renderBoxes();
    if (isOpen('box-sheet')) renderBoxSheet();
  }
  function setBeat(bt, opts) {
    const was = PL.playing();
    const nb = bt ? VC.beat.cleanBeat(bt) : null;
    if (songOn) {                                          // Song mode (Phase 3): a beat goes ON the beat track, at the playhead's bar
      if (!nb) return;
      if (SG().readOnly()) { toast('This song came from someone else — Save my copy to change it'); return; }
      if (nb.meter !== W.meter && SG().hasContent()) { toast(nb.title + ' is in ' + nb.meter + '; this song is in ' + W.meter); return; }   // §7.3
      // the time signature (the first beat sets it), its tempo and the block: ONE Undo step (#8, 2026-12-07)
      const k = SG().batch(() => {
        if (nb.meter !== W.meter) setMeter(nb.meter);
        if (opts && opts.tempo) setBpm(nb.bpm);
        return SG().addBeat(nb, SG().song().head);
      });
      if (k) toast(nb.title + ' goes in at bar ' + (Math.round(k.b / meter().beats) + 1) + ' · Undo (⌘Z) takes it back');
      renderBar();
      return;
    }
    W.beat = nb;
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
  function soundOptions(sel) {
    const pick = sel || W.sound;
    const grouped = new Set(SOUND_GROUPS.flatMap(g => g.ids));
    const extra = Audio.PRESET_ORDER.filter(id => !grouped.has(id));
    const groups = extra.length ? SOUND_GROUPS.concat([{ label: 'More sounds', ids: extra }]) : SOUND_GROUPS;
    return groups.filter(g => g.ids.some(id => Audio.PRESETS[id])).map(g =>
      '<optgroup label="' + esc(g.label) + '">' + g.ids.filter(id => Audio.PRESETS[id]).map(id =>
        '<option value="' + id + '"' + (id === pick ? ' selected' : '') + '>' + esc(Audio.PRESETS[id].name) + '</option>').join('') + '</optgroup>').join('');
  }
  const pct = v => Math.round(v * 100);
  const slider = (id, label, v) => '<label class="opt"><span>' + label + '</span><input type="range" id="' + id + '" min="0" max="100" value="' + pct(v) + '"></label>';
  const toggleRow = (id, label, on, sub) => '<label class="opt switch-row"><span>' + label + (sub ? '<small>' + sub + '</small>' : '') + '</span><input type="checkbox" class="switch" id="' + id + '"' + (on ? ' checked' : '') + '></label>';
  function renderSlPop() {
    const tabs = [can('sound') && 'sound', can('look') && 'look'].filter(Boolean);
    if (!tabs.length) { closePop(); return; }
    if (tabs.indexOf(PR.slTab) === -1) PR.slTab = tabs[0];
    const theme = document.documentElement.dataset.theme === 'black' ? 'black' : 'chrome';
    let h = '<div class="seg small pop-tabs" id="sl-tabs">' + tabs.map(t => '<button type="button" data-t="' + t + '"' + (t === PR.slTab ? ' class="on"' : '') + '>' + (t === 'sound' ? 'Sound' : 'Look') + '</button>').join('') + '</div>';
    if (PR.slTab === 'sound') {
      h += '<label class="opt"><span>Instrument</span><select id="set-sound">' + soundOptions() + '</select></label><p class="pop-note" id="sound-status"></p>' +
        slider('set-chord-level', 'Chords', PR.chordLevel) + slider('set-beat-level', 'Beat', PR.beatLevel) + slider('set-click-level', 'Click', PR.clickLevel) + slider('set-room', 'Room', PR.room) +
        toggleRow('set-along', 'Click along with the beat', PR.clickAlong, 'With no beat, Play always clicks');
    } else {
      h += '<div class="opt"><span>Big name</span><div class="seg small" id="set-names"><button type="button" data-v="roman"' + (PR.names === 'roman' ? ' class="on"' : '') + '>Numerals (IV)</button><button type="button" data-v="letter"' + (PR.names === 'letter' ? ' class="on"' : '') + '>Letters (F)</button></div></div>' +
        toggleRow('set-notes', 'Each chord’s notes', PR.showNotes) +
        '<div class="opt"><span>Finish</span><div class="seg small" id="set-theme"><button type="button" data-v="chrome"' + (theme === 'chrome' ? ' class="on"' : '') + '>Chrome</button><button type="button" data-v="black"' + (theme === 'black' ? ' class="on"' : '') + '>Black</button></div></div>';
    }
    const el = $('sl-pop');
    el.innerHTML = h;
    $('sl-tabs').addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (!b) return; PR.slTab = b.dataset.t; prefsChanged(); refreshPop(); });
    if (PR.slTab === 'sound') {
      $('set-sound').addEventListener('change', e => { if (songRO()) { e.target.value = W.sound; return; } W.sound = layoutSound = e.target.value; changed(); wantSound(); previewSound(); });
      wantSound();
      const lv = (id, k) => $(id).addEventListener('input', e => { PR[k] = e.target.value / 100; PL.applyLevels(); prefsChanged(); });
      lv('set-chord-level', 'chordLevel'); lv('set-beat-level', 'beatLevel'); lv('set-click-level', 'clickLevel'); lv('set-room', 'room');
      $('set-along').addEventListener('change', e => { PR.clickAlong = e.target.checked; prefsChanged(); });
    } else {
      $('set-names').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; PR.names = b.dataset.v; prefsChanged(); renderBoxes(); refreshPop(); });
      $('set-notes').addEventListener('change', e => { PR.showNotes = e.target.checked; prefsChanged(); renderBoxes(); });
      $('set-theme').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.v === 'black') { document.documentElement.dataset.theme = 'black'; try { localStorage.setItem(S.K.THEME, 'black'); } catch (err) {} }
        else { delete document.documentElement.dataset.theme; try { localStorage.removeItem(S.K.THEME); } catch (err) {} }
        const tc = document.querySelector('meta[name="theme-color"]');
        if (tc) tc.content = b.dataset.v === 'black' ? '#15171b' : '#c3c7cd';
        refreshPop();
      });
    }
  }
  function previewSound() {
    PL.audio();
    const ms = midisOf(shown()[0] || 'f', true);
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
    if (songOn && VC.songTiming) h += '<button type="button" class="pop-link" id="opt-timing">Line up the timing… <small class="pop-small">' + esc(VC.songTiming.words()) + '</small></button>';
    if (songOn && VC.songExport) h += '<button type="button" class="pop-link" id="opt-export">Save the song as a file… <small class="pop-small">MP3 · WAV · MIDI</small></button>';
    if (songOn && layoutW) h += '<button type="button" class="pop-link" id="opt-pads">Save these pads as a chord layout… <small class="pop-small">the song’s own pads, on the Chord layouts shelf</small></button>';   // only a song's own pads: yours are a layout already
    if (can('editChord')) h += '<button type="button" class="pop-link" id="opt-reset">Put every chord back as it was</button>';
    if (can('layoutSettings')) h += '<button type="button" class="pop-link" id="opt-layout">Layout settings…</button>';
    h += '<button type="button" class="pop-link" id="opt-help">How this works</button>';
    $('options-pop').innerHTML = h;
    $('opt-mono').addEventListener('change', e => { PR.mono = e.target.checked; prefsChanged(); });
    if ($('opt-layout')) $('opt-layout').addEventListener('click', () => { closePop(); lessons().openLayout(); });
    $('opt-help').addEventListener('click', () => { closePop(); openSheet('help-sheet'); });
    if ($('opt-timing')) $('opt-timing').addEventListener('click', () => { closePop(); VC.songTiming.open(); });
    if ($('opt-export')) $('opt-export').addEventListener('click', () => { closePop(); VC.songExport.open(); });
    if ($('opt-pads')) $('opt-pads').addEventListener('click', () => {
      closePop();
      VC.library.askName({ head: 'Save these pads as a chord layout', ok: 'Save', value: (SG().song().title + ' pads').slice(0, 60),
        note: 'A copy of the song’s pads (chords, rhythms, modifiers, sound) goes on the Chord layouts shelf. The song keeps its own.',
        done: t => { if (t) VC.library.saveBoardAs(t, W); } });
    });
    let armed = false;
    if ($('opt-reset')) $('opt-reset').addEventListener('click', e => {
      if (!armed) { armed = true; e.target.textContent = 'Sure? Every chord’s rhythm, notes and label go back'; e.target.classList.add('warn'); return; }
      putEveryChordBack();
      closePop();
    });
  }
  function putEveryChordBack() {
    if (songRO()) return;
    shown().forEach(id => {
      const b = boxOf(id);
      if (isMine(id) && b.role) W.boxes[id] = { role: b.role };
      else if (isMine(id)) W.boxes[id] = { spec: b.spec };
      else delete W.boxes[id];
      if (isMine(id) && b.hot) W.boxes[id].hot = b.hot;  // its own key is the board's, like its place: it stays
      if (b.mods || b.myMods) {                          // so are its modifier keys (2.0): they stay
        W.boxes[id] = Object.assign(W.boxes[id] || {}, b.mods ? { mods: b.mods } : {}, b.myMods ? { myMods: b.myMods } : {});
      }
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
      if (songRO()) { closePop(); return; }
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
    if (songRO()) { closePop(); return; }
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
    if (songOn) VC.songPanel.present(!!on);                  // Song mode: the slim chord line (Phase 7); nothing stays picked (#9)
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
    if (id === 'box-sheet') {
      PL.stopHearing(); sheetPlace = null; modEdit = null; stopHearMod();
      if (lineCtx) { const c = lineCtx; lineCtx = null; if (c.closed) c.closed(); }
    }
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
  /* APPLY TO ALL CHORDS (2.0, the user 2026-12-04; it takes the place of 1.5's This chord · All chords switch):
     one press gives every chord the open chord's rhythm (a set board: all 14 places, the hidden ones too, so
     Full and Extended have it as well). Undo, in the toast, puts each chord's own rhythm back. */
  function setRhythm(id, r) {
    if (onLine(id)) { lineCtx.set(r); renderBoxSheet(); return; }
    setBox(id, { rhythm: r });
  }
  /* SONG MODE (Phase 2): THE SAME RHYTHM TAB FOR A CHORD ON THE SONG'S LINE — its pop-up's Change… (song-panel.js).
     sheetPlace is LINE while it is open; lineCtx says what the chord is ({ alive, describe, rhythm, midis }) and
     takes what is chosen ({ set, hear, applyAll, closed }). Nothing on the pads changes. */
  const LINE = '@line';
  let lineCtx = null;
  const onLine = id => id === LINE && !!lineCtx;
  const rhythmFor = id => (onLine(id) ? R.clean(lineCtx.rhythm(), meter()) : rhythmOf(id));
  const midisFor = id => (onLine(id) ? lineCtx.midis() : midisOf(id, true));
  function openLineRhythm(ctx) {
    lineCtx = ctx;
    sheetPlace = LINE;
    rhyTab = null;
    modEdit = null;
    PL.releaseAll();
    renderBoxSheet();
    openSheet('box-sheet');
  }
  const hearSheet = bars => { if (onLine(sheetPlace)) lineCtx.hear(); else if (sheetPlace) PL.hear(sheetPlace, bars); };
  function applyRhythmToAll(id) {
    const r = rhythmOf(id);
    const ids = (W.set === 'mine' ? W.board : C.PLACES).slice();
    const was = {};
    ids.forEach(q => { was[q] = boxOf(q).rhythm ? S.clone(boxOf(q).rhythm) : null; });
    ids.forEach(q => { W.boxes[q] = Object.assign({}, boxOf(q), { rhythm: S.clone(r) }); });
    const redraw = () => { changed(); shown().forEach(renderBox); if (isOpen('box-sheet')) renderBoxSheet(); };
    redraw();
    toastAction('Every chord plays ' + R.describe(r, meter()).title, 'Undo', () => {
      ids.forEach(q => {
        if (isMine(q) && !W.boxes[q]) return;            // taken off the board since
        const b = Object.assign({}, boxOf(q));
        if (was[q]) b.rhythm = was[q]; else delete b.rhythm;
        if (Object.keys(b).length) W.boxes[q] = b; else delete W.boxes[q];
      });
      redraw();
      toast('Each chord has its own rhythm back');
    });
  }
  const tabsShown = () => [can('rhythm') && 'rhythm', (can('editChord') || can('ownNotes')) && 'notes', modsOn() && can('chooseMods') && 'mods'].filter(Boolean);
  function openBoxSheet(id) {
    if (!tabsShown().length || songRO()) return;
    sheetPlace = id;
    rhyTab = null;
    modEdit = null;
    tryInv = 'root';
    PL.releaseAll();                                     // a Hold left on would play under Hear it
    renderBoxSheet();
    openSheet('box-sheet');
  }
  function stepBox(d) {
    const list = shown();
    const i = list.indexOf(sheetPlace);
    sheetPlace = list[(i + d + list.length) % list.length];
    rhyTab = null;
    modEdit = null;
    tryInv = 'root';
    PL.stopHearing();
    renderBoxSheet();
  }
  $('bs-prev').addEventListener('click', () => stepBox(-1));
  $('bs-next').addEventListener('click', () => stepBox(1));
  $('bs-close').addEventListener('click', () => closeSheet('box-sheet'));
  $('bs-hear').addEventListener('click', () => hearSheet(2));
  $('bs-tabs').addEventListener('click', e => {
    const b = e.target.closest('button[data-tab]');
    if (!b) return;
    PR.tab = b.dataset.tab; prefsChanged();
    modEdit = null;
    renderBoxSheet();
  });
  const hearSoon = () => setTimeout(() => hearSheet(1), 20);

  function renderBoxSheet() {
    const id = sheetPlace;
    const line = onLine(id);
    $('bs-prev').hidden = $('bs-next').hidden = $('bs-tabs').hidden = line;
    if (line) {                                              // a chord on the song's line: its Rhythm, nothing else
      if (!lineCtx.alive()) { closeSheet('box-sheet'); return; }
      const ld = lineCtx.describe();
      $('bs-head').style.setProperty('--c', ld.color);
      document.querySelector('#box-sheet .sheet').style.setProperty('--c', ld.color);
      $('bs-title').innerHTML = '<span class="bs-big">' + C.labelHTML(ld.big) + '</span><span class="bs-small">' + esc(ld.where) + '</span>';
      const lb = $('bs-body'), keep = lb.scrollTop;
      lb.innerHTML = rhythmHtml(id);
      wireRhythm(id, lb);
      lb.scrollTop = keep;
      return;
    }
    if (!id || shown().indexOf(id) === -1) { if (isOpen('box-sheet')) closeSheet('box-sheet'); return; }
    const { d, big, small } = nameParts(id, true);          // the chord itself, whatever modifier is on
    const tabs = tabsShown();
    if (tabs.indexOf(PR.tab) === -1) PR.tab = tabs[0];
    $('bs-head').style.setProperty('--c', d.color);
    document.querySelector('#box-sheet .sheet').style.setProperty('--c', d.color);
    const k = keyLabel(id);
    $('bs-title').innerHTML = '<span class="bs-big">' + C.labelHTML(big) + '</span><span class="bs-small">' + C.labelHTML(small) + '</span><span class="bs-q">' + esc(d.own ? 'its own notes' : d.mods.length ? '' : d.quality.toLowerCase()) + '</span>' + (k ? '<kbd>' + k + '</kbd>' : '');
    $('bs-tabs').querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.tab === PR.tab); b.hidden = tabs.indexOf(b.dataset.tab) === -1; });
    const body = $('bs-body');
    const keepScroll = body.scrollTop;
    const [html, wire] = PR.tab === 'notes' ? [notesHtml, wireNotes] : PR.tab === 'mods' ? [modsTabHtml, wireModsTab] : [rhythmHtml, wireRhythm];
    body.innerHTML = html(id);
    wire(id, body);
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
    const r = rhythmFor(id), m = meter(), M = midisFor(id).length;
    const kinds = [['block', 'Block chords', L.rhythmAllowed('block') || L.rhythmAllowed('ring')], ['arp', 'Arpeggios', L.rhythmAllowed('arp')], ['build', 'Build your own', L.rhythmAllowed('build') || L.rhythmAllowed('block')]].filter(x => x[2]);
    if (!rhyTab) rhyTab = tabFor(r);
    if (!kinds.some(x => x[0] === rhyTab)) rhyTab = kinds.length ? kinds[0][0] : 'block';
    if (r.kind === 'arp') arpBy = r.by;
    if (r.kind === 'build') buildBy = r.by;
    const line = onLine(id);
    const chip = C.labelHTML(line ? lineCtx.describe().big : nameParts(id, true).big);
    let h = '<div class="rhy-for"><span class="rhy-for-label">Rhythm for</span><span class="scope-chip">' + chip + '</span>' +
      '<span class="rhy-now">' + esc(line && lineCtx.describe().played ? 'As played' : R.describe(r, m).title) + '</span><span class="tb-spacer"></span>' +
      '<button type="button" class="btn small rhy-all" id="rhy-all" title="' + (line ? 'Every Hold chord on this track plays this rhythm' : 'Send this rhythm to every chord') + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>' + (line ? 'Apply to the whole track' : 'Apply to all chords') + '</button></div>';
    h += '<div class="seg sub-tabs" id="rhy-tabs">' + kinds.map(([k, n]) => '<button type="button" data-rt="' + k + '"' + (k === rhyTab ? ' class="on"' : '') + '>' + n + '</button>').join('') + '</div>';
    if (rhyTab === 'block') {
      h += note(line ? 'rhy-block-line' : 'rhy-block', line ? 'The whole chord, in a rhythm. The rhythm belongs to the bar: a chord that comes in on beat 2 plays the bar from beat 2 on.' : 'The whole chord, in a rhythm. Switch the pad’s Hold on, then tap the pad: it goes round and round, in step with the BPM, until you tap the pad again.') + '<div class="tiles">';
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
    const ms = midisFor(id).slice().sort((a, b) => a - b);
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
    const m = meter(), M = midisFor(id).length;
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
      const r = rhythmFor(id);
      if (r.kind === 'arp') { setRhythm(id, { kind: 'arp', arp: r.arp, by: arpBy }); hearSoon(); } else renderBoxSheet();
    });
    const ce = body.querySelector('#cell-edit');
    if (ce) ce.addEventListener('click', e => {
      const b = e.target.closest('button.ce'); if (!b) return;
      const i = +b.dataset.i;
      const c = blockCells(rhythmFor(id), m).split('');
      c[i] = c[i] === 'X' ? (i > 0 && c[i - 1] !== 'R' ? 'O' : 'R') : c[i] === 'O' ? 'R' : 'X';
      setRhythm(id, { kind: 'block', cells: c.join('') });
    });
    const bb = body.querySelector('#build-by');
    if (bb) bb.addEventListener('click', e => {
      const b = e.target.closest('button[data-by]'); if (!b) return;
      const r = rhythmFor(id);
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
      const r = rhythmFor(id);
      const g = buildGrid(r, m, M);
      const rk = +b.dataset.r, ci = +b.dataset.c;
      const cols = g.cols.map(c => c.slice());
      const at = cols[ci].indexOf(rk);
      if (at === -1) { cols[ci].push(rk); cols[ci].sort((x, y) => x - y); tapNote(id, rk); } else cols[ci].splice(at, 1);
      setRhythm(id, { kind: 'build', by: g.by, n: M, cols });
    });
    body.querySelector('#rhy-all').addEventListener('click', () => { if (onLine(id)) lineCtx.applyAll(); else applyRhythmToAll(id); });
  }
  function tapNote(id, rank) {
    PL.audio();
    const ms = midisFor(id).slice().sort((a, b) => a - b);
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
      h += '<section class="sheet-section"><h3>Change it</h3>' + note('nt-change2', 'Stuck to this chord, so the pad always plays it this way. A modifier key on the pad (the Modifiers tab) does the same only while it is on.') +
        '<div class="chips">' + fx.map(chip).join('') + '</div><div class="chips inv"><span class="chips-label">Inversions</span>' + inv.map(chip).join('') + '</div></section>';
      h += '<section class="sheet-section"><h3>Label</h3><input class="text-in" id="nt-label" type="text" maxlength="12" placeholder="e.g. Verse, Chorus (shown above the name)" value="' + esc(b.label || '') + '"></section>';
    }
    if (can('ownNotes')) {
      const ms = midisOf(id, true), lit = new Set(ms);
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
      const cur = midisOf(id, true);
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
      const cur = midisOf(id, true);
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
    const ms = midisOf(id, true);
    Audio.schedule('chords', ms.map(m => 440 * Math.pow(2, (m - 69) / 12)), W.sound, Audio.ensure().currentTime + 0.02, 0.9, 1);
  }

  /* ---------------- Modifiers (2.0, the user 2026-12-04; laid out again the same day) ----------------
     The pad's modifier keys, chosen with ticks, in cards two to a row (tick, then ▶ hold to hear, then what it
     makes): the six CHANGES (three full rows), the INVERSION SWITCH (one card: on the pad or not, its points, and a
     switch to try — tap a point to hear the chord that way), and modifiers of the pad's OWN. MAKE YOUR OWN starts
     from the notes the chord has now; change them on the keyboard (or start from one of the changes), name it if
     you like, Save — it is ticked, so it is on the pad at once. Apply to all chords gives every chord this one's
     changes and switch (each chord's own modifiers are its own notes, so they stay as they are), with Undo. */
  let modEdit = null;                                      // making or changing an own modifier: { pad, mid, voice, name }
  const ORDER_OF = id => PAD_IDS.concat(['inv'], myModsOf(id).map(x => x.id));
  const specOnly = sp => ({ root: sp.root, q: sp.q, mods: sp.mods.slice() });
  const toneNames = ms => Array.from(new Set(ms.slice().sort((a, b) => a - b).map(x => C.spellPc(((x - C.tonicMidi(W.key)) % 12 + 12) % 12, W.key))));   // low to high, each once
  const EDIT_I = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  function setPadMods(id, list) {
    const ms = ORDER_OF(id).filter(m => list.indexOf(m) !== -1);
    const wasMod = modNow(id), wasInv = invNow(id);
    setBox(id, { mods: ms.length ? ms : null });
    if (padMod[id] && ms.indexOf(padMod[id]) === -1) delete padMod[id];
    if (ms.indexOf('inv') === -1) delete padInv[id];
    layoutBoxes();
    if (wasMod !== modNow(id) || wasInv !== invNow(id)) { PL.revoice(); renderNow(); }
  }
  function modCardHtml(id, m) {
    const on = (boxOf(id).mods || []).indexOf(m) !== -1;
    const x = PAD_MOD[m] ? null : myModOf(id, m);
    const fits = !x || myModFits(id, x);
    const d = modChord(id, m);
    const sub = x && !fits ? 'resting — made for ' + C.describe(x.for, null, W.key).letter
      : toneNames(x ? C.midis(baseSpec(id), x.voice, W.key) : C.midis(C.withHeld(baseSpec(id), PAD_MOD[m].adds), null, W.key)).join(' ');
    return '<label class="mod-card' + (on ? ' on' : '') + (fits ? '' : ' rests') + (x ? ' own' : '') + '" title="' + esc(d.letter + ' · ' + (x && !fits ? 'it comes back when the pad plays the chord it was made for' : modWords(m))) + '">' +
      '<input type="checkbox" class="mod-check" data-mod="' + m + '"' + (on ? ' checked' : '') + (fits ? '' : ' disabled') + '>' +
      (fits ? '<button type="button" class="hear-chip" data-hearmod="' + m + '" title="Hold to hear it" aria-label="Hear ' + esc(d.letter) + '">▶</button>' : '<span class="hear-gap"></span>') +
      '<span class="mod-what"><span class="mw-top"><span class="mod-cap">' + modLabel(id, m) + '</span><b>' + C.labelHTML(d.letter) + '</b></span><small>' + esc(sub) + '</small></span>' +
      (x ? '<span class="mc-tools"><button type="button" class="tb-btn icon-btn small" data-editmod="' + m + '" title="Change its notes or its name" aria-label="Change ' + esc(d.letter) + '">' + EDIT_I + '</button>' +
        '<button type="button" class="tb-btn icon-btn small" data-delmod="' + m + '" title="Take it away" aria-label="Take ' + esc(d.letter) + ' away">' + XICON + '</button></span>' : '') +
      '</label>';
  }
  /* THE INVERSION SWITCH's card: on the pad or not, its points, and a switch to try (tap a point: hear it) */
  let tryInv = 'root';
  function invCardHtml(id) {
    const on = (boxOf(id).mods || []).indexOf('inv') !== -1;
    const pts = boxOf(id).invPts || INV_IDS;
    const shownPts = ['root'].concat(INV_IDS.filter(p => pts.indexOf(p) !== -1));
    if (shownPts.indexOf(tryInv) === -1) tryInv = 'root';
    const i = shownPts.indexOf(tryInv);
    const try_ = C.describe(tryInv === 'root' ? baseSpec(id) : C.withHeld(baseSpec(id), [tryInv]), null, W.key);
    return '<div class="inv-card' + (on ? ' on' : '') + '">' +
      '<label class="inv-tick"><input type="checkbox" class="mod-check" data-mod="inv"' + (on ? ' checked' : '') + '><span class="mod-what"><b>Inversion switch</b>' +
        '<small>Root at the bottom, 4/2 at the top. Slide it while the chord plays: the change that is on goes with it — sus2 at 6/4 is not sus2 at Root.</small></span></label>' +
      '<div class="inv-try"><div class="box-inv inv-preview" id="inv-try" style="--n:' + shownPts.length + ';--i:' + i + '" title="Tap a point to hear it">' +
        '<span class="inv-slot"><i class="inv-knob"></i></span><span class="inv-pts">' +
        shownPts.slice().reverse().map(p => '<span class="inv-pt' + (p === tryInv ? ' on' : '') + '" data-inv="' + p + '">' + invName(p) + '</span>').join('') + '</span></div>' +
        '<div class="inv-side"><span class="chips-label">Its points</span><div class="chips">' +
          INV_IDS.map(p => '<button type="button" class="chip' + (pts.indexOf(p) !== -1 ? ' on' : '') + '" data-invpt="' + p + '" title="' + esc(C.MOD_BY_ID[p].does) + '">' + esc(C.MOD_BY_ID[p].name) + '</button>').join('') + '</div>' +
          '<p class="inv-heard"><span class="chips-label">Try it</span><b>' + C.labelHTML(try_.letter) + '</b> ' + esc(toneNames(C.midis(tryInv === 'root' ? baseSpec(id) : C.withHeld(baseSpec(id), [tryInv]), null, W.key)).join(' ')) + '</p></div></div></div>';
  }
  function modsTabHtml(id) {
    if (modEdit && modEdit.pad === id) return modEditHtml(id);
    const mine = myModsOf(id);
    const n = padMods(id).length + (hasSwitch(id) ? 1 : 0);
    let h = '<div class="rhy-for"><span class="rhy-for-label">Modifiers for</span><span class="scope-chip">' + C.labelHTML(nameParts(id, true).big) + '</span>' +
      '<span class="rhy-now">' + (n ? n + ' on the pad' : 'none on the pad yet') + '</span><span class="tb-spacer"></span>' +
      '<button type="button" class="btn small rhy-all" id="mod-all" title="Give every chord these changes and the switch">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>Apply to all chords</button></div>';
    h += note('mods-what2', 'Each one ticked is a key on the pad, above Hold. Tap it on and the chord changes until you tap it off — a rhythm keeps playing, so the tension can wait, then resolve.');
    h += '<section class="sheet-section"><h3>Change the chord</h3><div class="mod-grid">' + PAD_IDS.map(m => modCardHtml(id, m)).join('') + '</div></section>';
    h += '<section class="sheet-section"><h3>Inversions</h3>' + invCardHtml(id) + '</section>';
    h += '<section class="sheet-section"><h3>Your own</h3>' + (mine.length ? '<div class="mod-grid">' + mine.map(x => modCardHtml(id, x.id)).join('') + '</div>' : '') +
      '<div class="sheet-actions left"><button class="btn primary" id="mod-new" type="button"' + (mine.length >= S.MAX_MY_MODS ? ' disabled title="' + S.MAX_MY_MODS + ' of its own at most"' : '') + '>+ Make your own…</button></div></section>';
    return h;
  }
  function wireModsTab(id, body) {
    if (modEdit && modEdit.pad === id) { wireModEdit(id, body); return; }
    body.querySelectorAll('.mod-check').forEach(c => c.addEventListener('change', () => {
      const cur = (boxOf(id).mods || []).filter(m => m !== c.dataset.mod);
      setPadMods(id, c.checked ? cur.concat([c.dataset.mod]) : cur);
    }));
    body.querySelectorAll('[data-hearmod], [data-editmod], [data-delmod]').forEach(b => b.addEventListener('click', e => e.preventDefault()));   // inside a card's label: never its tick
    body.querySelector('#mod-all').addEventListener('click', () => applyModsToAll(id));
    body.querySelector('#mod-new').addEventListener('click', () => {
      modEdit = { pad: id, mid: null, voice: C.cleanVoice(midisOf(id, true).map(x => x - C.tonicMidi(W.key))), name: '' };
      renderBoxSheet();
    });
    body.querySelectorAll('[data-editmod]').forEach(b => b.addEventListener('click', () => {
      const x = myModOf(id, b.dataset.editmod);
      if (!x) return;
      modEdit = { pad: id, mid: x.id, voice: x.voice.slice(), name: x.name || '' };
      renderBoxSheet();
    }));
    body.querySelectorAll('[data-delmod]').forEach(b => b.addEventListener('click', () => {
      const m = b.dataset.delmod, x = myModOf(id, m);
      if (!x) return;
      const was = { list: myModsOf(id).map(y => S.clone(y)), mods: (boxOf(id).mods || []).slice() };
      const name = modChord(id, m).letter;
      if (padMod[id] === m) { delete padMod[id]; PL.revoice(); renderNow(); }
      const list = myModsOf(id).filter(y => y.id !== m), mods = (boxOf(id).mods || []).filter(y => y !== m);
      setBox(id, { myMods: list.length ? list : null, mods: mods.length ? mods : null });
      layoutBoxes();
      toastAction('Took ' + name + ' away', 'Put it back', () => {
        if (shown().indexOf(id) === -1 && !W.boxes[id]) return;
        setBox(id, { myMods: was.list, mods: was.mods.length ? was.mods : null });
        layoutBoxes();
      });
    }));
    body.querySelectorAll('[data-invpt]').forEach(b => b.addEventListener('click', () => {
      const cur = (boxOf(id).invPts || INV_IDS).slice(), p = b.dataset.invpt, at = cur.indexOf(p);
      if (at !== -1 && cur.length === 1) { toast('The switch needs a point above Root'); return; }
      const next = at !== -1 ? cur.filter(x => x !== p) : INV_IDS.filter(x => x === p || cur.indexOf(x) !== -1);
      const was = invNow(id);
      setBox(id, { invPts: next.length === INV_IDS.length ? null : next });
      layoutBoxes();
      if (was !== invNow(id)) { PL.revoice(); renderNow(); }
    }));
    const tr = body.querySelector('#inv-try');
    if (tr) {
      const hearAt = y => {
        const p = invAt(tr, y);
        if (!p || p === tryInv) return;
        tryInv = p;
        renderBoxSheet();
        PL.audio();
        hearMidis(C.midis(p === 'root' ? baseSpec(id) : C.withHeld(baseSpec(id), [p]), null, W.key), Audio.ensure().currentTime + 0.02, 1.1);
      };
      tr.addEventListener('pointerdown', e => { e.preventDefault(); tryInv = tryInv === invAt(tr, e.clientY) ? null : tryInv; hearAt(e.clientY); });
    }
  }
  /* hold ▶ to hear a modifier's chord */
  let hearModId = null;
  function stopHearMod() { if (hearModId) { Audio.stop(hearModId); hearModId = null; } }
  $('bs-body').addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-hearmod]');
    if (!b || !sheetPlace) return;
    e.preventDefault();
    PL.audio();
    stopHearMod();
    const m = b.dataset.hearmod, x = myModOf(sheetPlace, m);
    const ms = PAD_MOD[m] ? C.midis(C.withHeld(baseSpec(sheetPlace), PAD_MOD[m].adds), null, W.key) : C.midis(baseSpec(sheetPlace), x && x.voice, W.key);
    hearModId = Audio.play('chords', ms.map(mm => 440 * Math.pow(2, (mm - 69) / 12)), W.sound);
    try { b.setPointerCapture(e.pointerId); } catch (err) {}
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => $('bs-body').addEventListener(t, e => { if (e.target.closest && e.target.closest('[data-hearmod]')) stopHearMod(); }));
  function applyModsToAll(id) {
    const built = (boxOf(id).mods || []).filter(m => PAD_MOD[m] || m === 'inv');
    const pts = boxOf(id).invPts ? boxOf(id).invPts.slice() : null;
    const ids = (W.set === 'mine' ? W.board : C.PLACES).slice();
    const was = {};
    ids.forEach(q => { was[q] = { mods: boxOf(q).mods ? boxOf(q).mods.slice() : null, invPts: boxOf(q).invPts ? boxOf(q).invPts.slice() : null }; });
    ids.forEach(q => {
      const own = (boxOf(q).mods || []).filter(m => !PAD_MOD[m] && m !== 'inv');
      const ms = ORDER_OF(q).filter(m => built.indexOf(m) !== -1 || own.indexOf(m) !== -1);
      const b = Object.assign({}, boxOf(q));
      if (ms.length) b.mods = ms; else delete b.mods;
      if (pts) b.invPts = pts.slice(); else delete b.invPts;
      if (Object.keys(b).length) W.boxes[q] = b; else delete W.boxes[q];
      if (padMod[q] && ms.indexOf(padMod[q]) === -1) delete padMod[q];
      if (ms.indexOf('inv') === -1) delete padInv[q];
    });
    const redraw = () => { changed(); renderBoxes(); PL.revoice(); renderNow(); if (isOpen('box-sheet')) renderBoxSheet(); };
    redraw();
    const list = built.map(m => (m === 'inv' ? 'the inversion switch' : PAD_MOD[m].label)).join(' · ');
    toastAction(list ? 'Every chord has ' + list : 'No chord has a change or the switch now', 'Undo', () => {
      ids.forEach(q => {
        if (isMine(q) && !W.boxes[q]) return;            // taken off the board since
        const b = Object.assign({}, boxOf(q));
        if (was[q].mods) b.mods = was[q].mods; else delete b.mods;
        if (was[q].invPts) b.invPts = was[q].invPts; else delete b.invPts;
        if (Object.keys(b).length) W.boxes[q] = b; else delete W.boxes[q];
      });
      redraw();
      toast('Each chord has its own modifiers back');
    });
  }

  /* MAKE YOUR OWN: a keyboard that starts from the chord's notes */
  function modEditHtml(id) {
    const e = modEdit, base = baseSpec(id);
    const ms = C.midis(base, e.voice, W.key), lit = new Set(ms);
    const d = C.describe(base, e.voice, W.key);
    const same = e.voice.join() === (C.cleanVoice(midisOf(id, true).map(x => x - C.tonicMidi(W.key))) || []).join();
    let h = '<div class="rhy-for"><button class="btn small ghost me-back" id="me-back" type="button">‹ Modifiers</button><span class="rhy-for-label">' + (e.mid ? 'Change a modifier for' : 'Make a modifier for') + '</span>' +
      '<span class="scope-chip">' + C.labelHTML(nameParts(id, true).big) + '</span></div>';
    h += '<section class="sheet-section"><h3>Its notes <span class="me-makes">' + C.labelHTML(d.letter) + '</span></h3>' +
      note('me-notes', 'It starts with the chord’s own notes. Tap a key to add a note or take one away: while the modifier is on, the pad plays these notes instead.') +
      '<div class="chips me-from"><span class="chips-label">Start from</span><button type="button" class="chip" data-from="">The chord</button>' +
        PAD_IDS.map(m => '<button type="button" class="chip" data-from="' + m + '" title="' + esc(PAD_MOD[m].does) + '">' + esc(PAD_MOD[m].label) + '</button>').join('') + '</div>' +
      '<div class="kbd-wrap"><div class="kbd" id="me-kbd" style="--w:' + whiteCount() + '">' + keyboardHtml(lit) + '</div></div>' +
      '<div class="sheet-actions left"><button class="btn ghost" id="me-down" type="button">▼ Octave down</button><button class="btn ghost" id="me-up" type="button">▲ Octave up</button>' +
        '<button class="btn ghost" id="me-hear" type="button">▶ Hear it</button><button class="btn ghost" id="me-resolve" type="button" title="The modifier, then the chord">▶ Hear it, then the chord</button></div>' +
      '<div class="tone-pills">' + ms.slice().sort((a, b) => a - b).map(x => {
        const n = C.spellPc(((x - C.tonicMidi(W.key)) % 12 + 12) % 12, W.key);
        return '<span style="--tc:' + (T.KEY_COLORS[n.charAt(0)] || '#888') + '">' + esc(n) + '<sub>' + (Math.floor(x / 12) - 1) + '</sub></span>';
      }).join('') + '</div></section>';
    h += '<section class="sheet-section"><h3>Name</h3><input class="text-in" id="me-name" type="text" maxlength="12" placeholder="' + esc(d.letter) + ' (the name on its key)" value="' + esc(e.name) + '"></section>';
    h += '<div class="sheet-actions"><button class="btn ghost" id="me-cancel" type="button">Cancel</button><button class="btn primary" id="me-save" type="button"' + (same ? ' disabled title="Change a note first: these are the chord’s own notes"' : '') + '>' + (e.mid ? 'Save changes' : 'Save modifier') + '</button></div>';
    return h;
  }
  function hearMidis(ms, at, dur) {
    Audio.schedule('chords', ms.map(m => 440 * Math.pow(2, (m - 69) / 12)), W.sound, at, dur, 1);
  }
  function wireModEdit(id, body) {
    const e = modEdit, t0 = () => C.tonicMidi(W.key);
    const q = sel => body.querySelector(sel);
    const wrap = body.querySelector('.kbd-wrap'), lit = body.querySelectorAll('#me-kbd .on');
    if (wrap && lit.length && wrap.scrollWidth > wrap.clientWidth) {
      const xs = Array.from(lit).map(k => k.offsetLeft + k.offsetWidth / 2);
      wrap.scrollLeft = Math.max(0, (Math.min(...xs) + Math.max(...xs)) / 2 - wrap.clientWidth / 2);
    }
    const draft = () => C.midis(baseSpec(id), e.voice, W.key);
    const setVoice = ms => { e.voice = C.cleanVoice(ms.map(x => x - t0())) || e.voice; renderBoxSheet(); };
    q('#me-kbd').addEventListener('click', ev => {
      const k = ev.target.closest('button[data-m]'); if (!k) return;
      const mm = +k.dataset.m, cur = draft();
      if (cur.indexOf(mm) !== -1) {
        if (cur.length <= 1) { toast('A modifier needs at least one note'); return; }
        setVoice(cur.filter(x => x !== mm));
      } else {
        if (cur.length >= 8) { toast('Eight notes at most'); return; }
        PL.audio();
        hearMidis([mm], Audio.ensure().currentTime + 0.01, 0.4);
        setVoice(cur.concat([mm]));
      }
    });
    body.querySelectorAll('[data-from]').forEach(b => b.addEventListener('click', () => {
      const m = b.dataset.from;
      setVoice(m ? C.midis(C.withHeld(baseSpec(id), PAD_MOD[m].adds), null, W.key) : midisOf(id, true));
      PL.audio(); hearMidis(draft(), Audio.ensure().currentTime + 0.02, 0.9);
    }));
    const shift = dd => {
      const cur = draft();
      if (cur.some(x => x + dd < KB_LO || x + dd > KB_HI)) { toast(dd > 0 ? 'That is as high as it goes' : 'That is as low as it goes'); return; }
      setVoice(cur.map(x => x + dd));
      PL.audio(); hearMidis(draft(), Audio.ensure().currentTime + 0.02, 0.9);
    };
    q('#me-down').addEventListener('click', () => shift(-12));
    q('#me-up').addEventListener('click', () => shift(12));
    q('#me-hear').addEventListener('click', () => { PL.audio(); hearMidis(draft(), Audio.ensure().currentTime + 0.02, 1.1); });
    q('#me-resolve').addEventListener('click', () => {
      PL.audio();
      const t = Audio.ensure().currentTime + 0.02, beat = 60 / W.bpm;
      hearMidis(draft(), t, beat * 2);
      hearMidis(midisOf(id, true), t + beat * 2, beat * 2);
    });
    q('#me-name').addEventListener('input', ev => { e.name = ev.target.value.slice(0, 12); });
    q('#me-name').addEventListener('keydown', ev => { if (ev.key === 'Enter') q('#me-save').click(); });
    const back = () => { modEdit = null; renderBoxSheet(); };
    q('#me-back').addEventListener('click', back);
    q('#me-cancel').addEventListener('click', back);
    q('#me-save').addEventListener('click', () => {
      if (q('#me-save').disabled) return;
      const name = e.name.trim().slice(0, 12);
      const list = myModsOf(id).map(x => S.clone(x));
      let mid = e.mid;
      const rec = { id: mid, voice: e.voice.slice(), for: specOnly(baseSpec(id)) };
      if (name) rec.name = name;
      if (mid && list.some(x => x.id === mid)) list.splice(list.findIndex(x => x.id === mid), 1, rec);
      else {
        let n = 0;
        list.forEach(x => { n = Math.max(n, +x.id.slice(1)); });
        mid = rec.id = 'm' + (n + 1);
        list.push(rec);
      }
      const mods = (boxOf(id).mods || []).filter(m => m !== mid).concat([mid]);
      const order = PAD_IDS.concat(['inv'], list.map(x => x.id));
      modEdit = null;
      setBox(id, { myMods: list, mods: order.filter(m => mods.indexOf(m) !== -1) });
      layoutBoxes();
      if (padMod[id] === mid) { PL.revoice(); renderNow(); }
      toast((e.mid ? 'Saved ' : 'Made ') + (name || C.describe(baseSpec(id), rec.voice, W.key).letter) + ' — it is on the pad');
    });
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

  /* opening a workspace (library.js) — in Song mode, Song mode closes first (the song is kept) */
  function load(ws) {
    if (songOn) leaveSong(true);
    swapIn(S.cleanWs(ws));
  }
  /* a set of pads onto the screen (a layout, or a song's own) */
  function swapIn(ws) {
    PL.stop();
    PL.releaseAll();
    W = ws;
    C.setScale(W.scale);
    capturing = null;
    if (editing) { editing = false; document.body.classList.remove('editing'); $('edit-banner').hidden = true; renderEditHint(); }
    closePop();
    if (isOpen('box-sheet')) closeSheet('box-sheet');
    Object.keys(padMod).forEach(k => { delete padMod[k]; });
    Object.keys(padInv).forEach(k => { delete padInv[k]; });
    Object.keys(padHold).forEach(k => { delete padHold[k]; });
    curPad = null;
    PL.setMeter(meter());
    PL.setBpm(W.bpm);
    PL.setBeat(songOn ? null : W.beat);                    // Song mode: the song's beat track plays, not the pads' loop
    if (window.Samples && Samples.isSampled(W.sound)) Samples.want(W.sound);
    renderAll();
  }

  /* ================= SONG MODE (Song Projects, Phase 1) ================= */
  const songAllowed = () => !(lessons().active() || lessons().previewing() || VC.links.EMBED === 'preview');
  /* THE PADS STAY (the user, 2026-12-16: "if I make a custom chord set up and press song, all it does is enable the
     song, it won't change the chords I'm using" — this reverses D3, the song's own copy of the pads on screen).
     Your songs play with the pads on screen: the song open takes them (song.js takePads) — key, scale, time, tempo,
     every pad — and a change to them in Song mode is a change to your chord layout too. Two songs still show their
     OWN pads, with yours waiting behind them (layoutW) until Song mode ends or one of your songs opens:
       • a song from someone else (read-only, or visiting) — it is kept as it came;
       • a song with music in another time signature — a song's time cannot change once it has music. */
  function padsForSong(fresh) {
    const song = SG().song();
    const last = fresh || SG().readOnly() ? null : unsavedPads(song);     // changed here last time, and never saved in the layout
    const own = !!last || (!SG().readOnly() && !(SG().hasContent() && song.board.meter !== (layoutW || W).meter));
    if (!own) {
      if (!layoutW) layoutW = W;
      swapIn(S.cleanWs(S.clone(song.board)));
      if (!SG().readOnly()) { SG().ownPads(); toast('“' + song.title + '” is in ' + song.board.meter + ', so its own pads are on the screen — yours come back when you leave Song mode'); }
      return;
    }
    if (layoutW) { const back = layoutW; layoutW = null; swapIn(back); }   // back from a song's own pads: yours again
    layoutSound = W.sound;
    if (last) swapIn(last);
    else settleForSong();
    const took = SG().takePads(W, layoutId());
    if (!took) return;
    if (took.sound !== W.sound) {                            // a track with music keeps its sound: the pads play it
      W.sound = took.sound;
      if (window.Samples && Samples.isSampled(W.sound)) Samples.want(W.sound);
      if (VC.library) VC.library.changed();
      renderAll();
    }
    noteUnsaved();
    if (last) toastAction('The pads you changed in “' + song.title + '” are back. They are not saved in “' + VC.library.current().title + '” yet', 'Save them', () => VC.library.keepPads());
    else if (took.changed && !fresh && SG().hasContent()) toastAction('“' + song.title + '” plays with these pads now', 'Undo', () => SG().undo());
  }
  /* PADS CHANGED IN SONG MODE, NOT SAVED IN THE LAYOUT (2026-12-26, bug 2). A layout that says Not saving (or one kept
     as it came) does not get what you change in Song mode — but the song does: a song saves itself. After a reload the
     layout is the saved one again, and SONG gave the song those old pads too. So it is noted (store.js SONG_PADS)
     which song has pads its layout lacks; the first SONG after a reload brings them back on screen, as they were
     before it — while the layout is as the app opened it (nothing changed, nothing opened) and was not saved since. */
  const layoutId = () => (VC.library ? VC.library.current().id : null);
  function noteUnsaved() {
    if (!songOn || !VC.library || SG().readOnly()) return;
    const l = VC.library.current();
    S.songPads(!layoutW && VC.library.padsUnsaved() ? { song: SG().current().id, layout: l.id, at: l.baseAt } : null);
  }
  function unsavedPads(song) {
    const n = S.songPads(), l = VC.library && VC.library.current();
    if (!n || !l || layoutW || !l.booted || VC.library.dirty()) return null;
    if (n.song !== SG().current().id || n.layout !== l.id || n.at !== l.baseAt) return null;
    return S.keyOf({ ws: Object.assign({}, song.board, { sound: W.sound }) }) === S.keyOf({ ws: W }) ? null : S.cleanWs(S.clone(song.board));
  }
  /* Song mode on or off with the same pads: what was playing stops, and the beat is the song's beat track (in Song
     mode) or the pads' own loop (out of it) — what swapIn did when the pads changed too */
  function settleForSong() {
    PL.stop();
    PL.releaseAll();
    if (editing) { editing = false; document.body.classList.remove('editing'); $('edit-banner').hidden = true; capturing = null; renderEditHint(); }
    closePop();
    if (isOpen('box-sheet')) closeSheet('box-sheet');
    PL.setBeat(songOn ? null : W.beat);
    renderAll();
  }
  function setSong(on) {
    if (!!on === songOn) return;
    if (on) {
      if (!songAllowed()) return;
      if (VC.library) VC.library.save();                    // the layout keeps itself first
      const made = !SG().open();
      if (made) SG().create(W);
      songOn = true;
      document.body.classList.add('song');
      padsForSong(made);
      VC.songPanel.show();
      if (made) toast(SG().full() ? 'This browser is full — this new song will not be kept. Download your songs, then delete some.' : 'A new song, with these pads — press ● to record');
    } else leaveSong(false);
    syncSong();
    requestAnimationFrame(layoutBoxes);
  }
  function leaveSong(quiet) {
    if (!songOn) return;
    VC.songPanel.hide();
    SG().save();
    songOn = false;
    document.body.classList.remove('song', 'song-rec');
    const back = layoutW;
    layoutW = null;
    if (!quiet) { if (back) swapIn(back); else settleForSong(); }   // the same pads stay; a song's own give yours back
    syncSong();
  }
  /* A SONG COMES ONTO THE SCREEN (Phase 4: opened from the shelf, made new, a copy, or from a link): Song mode
     opens with it, or — already in Song mode — it takes the pads on screen (padsForSong). keep: a copy of the song
     open (Save as…) — if that one shows its own pads, so does the copy */
  function showSong(keep) {
    if (!SG().song()) return;
    if (!songOn) { setSong(true); return; }
    VC.songPanel.hide();
    if (!(keep && layoutW)) padsForSong(false);
    VC.songPanel.show();
    syncSong();
    requestAnimationFrame(layoutBoxes);
  }
  /* SAVE MY COPY of someone else's song (2026-12-16): the copy is yours, and so are the pads it came with — they stay
     on the screen and are filed as a chord layout of yours by the same name, which opens (nothing of yours is written
     over). From then on the song and the layout are the same pads. False: nothing done (the caller shows the song). */
  function songCopyKept(title) {
    if (!songOn || !layoutW || SG().readOnly() || !VC.library) return false;
    const id = VC.library.saveBoardAs(title, W, true);
    if (!id) return false;                                 // the browser is full: as before, the copy takes your pads
    VC.library.open(id, { fresh: true, keepScreen: () => { layoutW = null; } });
    layoutSound = W.sound;
    SG().takePads(W, id);                                  // the song and that layout are the same pads from here on
    syncSong();
    return true;
  }
  /* the song open was deleted: the newest one left opens, or Song mode closes (a new one is made next time) */
  function songRemoved() {
    if (!songOn) { syncSong(); return; }
    const next = SG().list()[0];
    if (next && SG().openId(next.id)) showSong();
    else leaveSong(false);
  }
  /* THE ARMED TRACK'S SOUND COMES TO THE PADS (Phase 5, the VK's adoptSound): arming a track, or giving the armed
     one another sound, sets what the pads play — never the other way round */
  function trackSound(id) {
    if (!songOn || !id || W.sound === id) return;
    W.sound = id;
    if (window.Samples && Samples.isSampled(id)) Samples.want(id);
    changed();
    if (popOpen) refreshPop();
  }
  /* THE SONG'S OWN PADS COME BACK onto the screen (2026-12-07): Undo / Redo of a change to them (#8), a change refused
     in a song kept as it came (#11), or another tab's newer version (#6). The song keeps playing (only a new time
     signature stops it, and that can only come back in an empty song).
     own (2026-12-26, bug 1): these pads are the song's own, not your layout's (song.js: shared) — your layout goes
     behind them as you made it, its own instrument too, until Song mode ends. Not own: the layout follows them.
     True: the layout has just gone behind. */
  function songBoardBack(ws, own) {
    if (!songOn || !ws) return false;
    const was = W, parted = !!own && !layoutW;
    if (parted) { layoutW = W; if (layoutSound) layoutW.sound = layoutSound; }
    else if (!own) layoutW = null;
    W = S.cleanWs(S.clone(ws));
    C.setScale(W.scale);
    if (W.meter !== was.meter) PL.setMeter(meter());
    if (W.bpm !== was.bpm) PL.setBpm(W.bpm);
    if (isOpen('box-sheet') && sheetPlace !== LINE) closeSheet('box-sheet');
    if (editing) { editing = false; document.body.classList.remove('editing'); $('edit-banner').hidden = true; renderEditHint(); }
    Object.keys(padMod).forEach(k => { if (shown().indexOf(k) === -1) delete padMod[k]; });
    PL.revoice();
    renderAll();
    if (VC.library) VC.library.changed();                  // the layout (behind or not) keeps itself, and says if it is not saving
    noteUnsaved();
    return parted;
  }
  /* a song kept as it came (from a link): its pads, key, tempo and sound are refused, with the way to change them (#11) */
  function songRO() {
    if (!songOn || !SG().readOnly()) return false;
    toast('This song came from someone else — Save my copy (top right) to change it');
    return true;
  }
  /* a new song from your pads (the chord layout's — not a song's own, if one is on screen) */
  function newSong(title) {
    SG().create(layoutW || W, title);
    showSong();
  }
  function syncSong() {
    const b = $('song-btn');
    if (!b) return;
    b.setAttribute('aria-pressed', songOn ? 'true' : 'false');
    b.hidden = !songAllowed();
    document.body.classList.toggle('song-ro', songOn && SG().readOnly());
    if (VC.library) VC.library.renderChip();
    syncPlay();
  }
  /* A CHORD ON THE SONG'S LINE (Phase 2, §5.3) — what its pop-up offers, and the chord each choice makes. The song's
     pads are the chips; the changes are the pads' six (sus2 … maj7), made on the chord without its change — the pad
     it came from, if that pad still plays it — and keeping its inversion; the inversions are the switch's points. */
  const noInv = sp => Object.assign({}, sp, { mods: sp.mods.filter(x => !INV_N[x]) });
  const CHANGE_ADDS = new Set([].concat.apply([], PAD_IDS.map(m => PAD_MOD[m].adds)));
  function lineBase(sp, from) {
    if (from && shown().indexOf(from) !== -1) {
      const b = baseSpec(from);
      if (b.root === sp.root && b.q === sp.q) return noInv(b);
    }
    return noInv(Object.assign({}, sp, { mods: sp.mods.filter(x => !CHANGE_ADDS.has(x)) }));
  }
  function lineInfo(ch, from) {
    const sp = C.parse(ch && ch.spec);
    if (!sp) return null;
    const base = lineBase(sp, from), now = noInv(sp);
    const change = C.sameSpec(base, now) ? null : PAD_IDS.find(m => C.sameSpec(C.withHeld(base, PAD_MOD[m].adds), now)) || null;
    const inv = sp.mods.find(x => INV_N[x]) || 'root';
    const four = new Set(C.midis(now, null, W.key).map(x => ((x % 12) + 12) % 12)).size >= 4;   // a 7th chord: 6/5 4/3 4/2 too
    const d = C.describe(sp, ch.voice, W.key);
    const same = id => C.sameSpec(noInv(baseSpec(id)), base);
    const fromOk = !!from && shown().indexOf(from) !== -1 && same(from);
    return {
      d, change, inv, voice: !!ch.voice,
      pads: shown().map(id => {
        const pd = C.describe(baseSpec(id), voiceOf(id), W.key);
        return { id, letter: pd.letter, roman: pd.roman, color: pd.color, on: fromOk ? id === from : same(id) };
      }),
      mods: PAD_IDS.map(m => ({ id: m, label: PAD_MOD[m].label, does: PAD_MOD[m].does, on: m === change })),
      invs: ['root'].concat(INV_IDS.filter(p => four || p === 'inv6' || p === 'inv64')).map(p => ({ id: p, name: invName(p), on: p === inv }))
    };
  }
  /* how: { pad } a pad's chord (its own notes too) · { mod } a change on / off · { inv } an inversion */
  function lineChord(ch, from, how) {
    if (how.pad) {
      const sp = baseSpec(how.pad), v = voiceOf(how.pad);
      return { chord: { spec: sp, voice: v || undefined }, name: C.describe(sp, v, W.key).letter, from: how.pad, untie: true };
    }
    const sp = C.parse(ch.spec);
    if (!sp) return null;
    const base = lineBase(sp, from), inv = sp.mods.find(x => INV_N[x]) || 'root';
    let out, voice;
    if (how.mod && PAD_MOD[how.mod]) {
      const info = lineInfo(ch, from);
      const to = info.change === how.mod ? base : C.withHeld(base, PAD_MOD[how.mod].adds);
      out = inv !== 'root' ? C.withHeld(to, [inv]) || to : to;
      // a change plays the chord's own notes no more (as on a pad); back to the chord: the pad's own notes again
      if (to === base && inv === 'root' && from && shown().indexOf(from) !== -1 && C.sameSpec(noInv(baseSpec(from)), base)) voice = voiceOf(from) || undefined;
    } else if (how.inv) {
      out = how.inv === 'root' ? noInv(sp) : C.withHeld(noInv(sp), [how.inv]) || sp;
      voice = ch.voice;
    } else return null;
    return { chord: { spec: out, voice }, name: C.describe(out, voice, W.key).letter };
  }
  /* the song's beat track in a few words: "Rock beat", "Rock beat + 1 more", "No beat" */
  function songBeatName() {
    const sg = SG().song();
    if (!sg) return 'No beat';
    const titles = [];
    sg.beat.blocks.forEach(k => { const p = sg.pats[k.pat]; if (p && titles.indexOf(p.title) === -1) titles.push(p.title); });
    return !titles.length ? 'No beat' : titles[0] + (titles.length > 1 ? ' + ' + (titles.length - 1) + ' more' : '');
  }
  /* the Library chip, in Song mode: the song that is open */
  function songChip() {
    if (!songOn || !SG().song()) return;
    const c = SG().current();
    $('lib-chip').classList.remove('sandbox');
    $('lib-chip').classList.add('song');
    $('lib-kicker').textContent = c.visiting ? 'Song · visiting' : c.received ? (c.book || 'Shared song') : 'Song project';
    $('lib-title').textContent = SG().song().title;
    $('lib-chip').title = 'The Library — the song “' + SG().song().title + '” is open' + (SG().readOnly() ? ' (kept as it came: Save my copy to change it)' : '');
    document.body.classList.toggle('song-ro', SG().readOnly());
    document.title = SG().song().title + ' · Virtual Chordophone 2.0';
  }
  $('song-btn').addEventListener('click', e => { e.currentTarget.blur(); setSong(!songOn); });
  const soundName = id => (Audio.PRESETS[id] && Audio.PRESETS[id].name) || (window.Samples && Samples.nameOf ? Samples.nameOf(id) : null) || id;
  function renderAll() {
    renderTop();
    renderBar();
    renderBoxes();
    if (popOpen) refreshPop();
  }

  /* ================= GO ================= */
  VC.app = {
    prefs: () => Object.assign({}, PR, { bpm: W.bpm }, songOn && SG().recording() ? { mono: true } : {}),   // D5: one chord at a time for a take
    prefsRaw: () => PR,
    state: () => ({ beat: W.beat, meter: W.meter }),
    ws: () => (songOn && layoutW ? layoutW : W),           // the chord layout (the Library's), also behind a song's own pads
    board: () => W,                                        // the pads on screen (a song's own, while one shows them)
    boxPlay: (id, plain) => {
      const spec = specOf(id, plain), voice = voiceNow(id, plain);
      const chord = { spec, voice: voice || undefined, name: C.describe(spec, voice, W.key).letter };
      return { midis: midisOf(id, plain), rhythm: rhythmOf(id), sound: W.sound, chord };
    },
    songOn: () => songOn, padsShared: () => songOn && !layoutW && !SG().readOnly(), layoutSound: () => (songOn && !layoutW ? layoutSound : null), setSong, songChip, soundName, releaseHolds, songEnded: () => VC.songPanel.ended(), songBoardBack, songRO,
    lineInfo, lineChord, openLineRhythm, padRhythm: id => (shown().indexOf(id) !== -1 ? rhythmOf(id) : null),
    showSong, songRemoved, newSong, songCopyKept, songAllowed, syncSong, trackSound, soundGroups: sel => soundOptions(sel),
    sheetOpen: () => !!topSheet(), keysTaken, miniStrip, toastAction, songBeatName,
    light, toast, transportChanged, setBeat, openSheet, closeSheet, note, load, renderAll,
    keyAndScale, boardColors, meta, tonicColor: () => tonicColor()
  };
  window.addEventListener('resize', () => { layoutBoxes(); placePop(); });
  document.addEventListener('pointerdown', () => PL.audio(), { once: true, capture: true });
  document.addEventListener('keydown', () => PL.audio(), { once: true, capture: true });
  if (VC.links.EMBED === 'preview') document.body.classList.add('embed-preview');
  if (window.top !== window) document.documentElement.classList.add('in-iframe');
  // embedded (a Google Sites page): a press inside the frame takes the keyboard. The pads cancel their press,
  // and in Chrome a cancelled press never gives the frame the keyboard, so the hot keys went to the outside
  // page even after a pad was clicked (2026-12-15; the Solfege Tower's fix of 2026-11-16)
  if (window.top !== window) {
    const grabKeys = () => { if (!document.hasFocus()) window.focus(); };
    document.addEventListener('pointerdown', grabKeys, true);
    document.addEventListener('pointerup', grabKeys, true);
  }
  lessons().wire();
  renderAll();
  VC.library.boot().then(() => { lessons().applyShell(); syncSong(); });
})();
