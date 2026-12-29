/* ==========================================================================
   Virtual Drum Rack — library.js
   --------------------------------------------------------------------------
   THE LIBRARY (2026-12-21), with the family's rules (EVM Library/README.md;
   closest relative: the Virtual Chordophone).

   A WORKSPACE is everything on the rack: every drum's rhythm and instrument,
   how many drums, the tempo, the time signature, the loop's length and the steady beats
   on offer. Nothing in it says what plays first or for how long. That will be
   an ARRANGEMENT (later): another `kind`, made of workspaces, kept beside them.

     ws = { meter: '4/4' (a name in SIGNATURES, index.html), group?: 1|2 (which grouping
            of 5/4 or 7/8; left out for the first), measures: 1|2, bpm, count, speeds: [1–12],
            drums: [ten of { inst, steady: 0–12, hits: [{ t, v, s?, k?, q?, c? }] }] }
     (before 2026-12-23 meter was 'simple' or 'compound': they open as 4/4 and 12/8)
     (t: a tick, 24 to the beat BPM counts, to a hundredth when it was put there with the lock off; v: volume;
      s: a guiro's stroke; k: a tambourine's; q: 1 = the drum's light tone, how it sounds in quick 32nd notes;
      c: 1 = the other colour of a drum with more sounds, see TONES in index.html)

   WHAT IS OPEN — its MODE says how it is kept:
     sandbox    the scratch workspace you land in; always keeps itself
     own        yours: keeps itself while Auto-save is on (on when just made,
                off when opened from the list)
     shared     from a link or a Teacher Library book: never written over
     lesson     a lesson's exercise (lesson_…): always keeps itself
     visiting   for this visit only: a link on another site's page (Google
                Sites), Preview as a student, the Classroom's Inbox

   THE BUTTON LEFT OF THE LIBRARY says which (showKeep), as in Song Writer,
   Rhythm Poetry and the Ostinato Builder: Clear all in the Sandbox; Auto-save
   or Not saving in a workspace of yours (a press changes it, and asks first
   when there are changes); Save my copy on one that is not yours; nothing in a
   lesson, which always keeps itself and has Start again.

   THE RACK REMEMBERS ITSELF apart from the Library (index.html, writeRack):
   changes nobody saved are still there after a reload, still "Not saving".
   Its row in the Library then says Reopen, which brings back the saved one.
   Nothing leaves the rack without asking; a link that arrives over unsaved
   changes keeps them as a copy.

   LINKS (all in the #hash, which never reaches a server; "~" = deflated):
     #workspace=~{ v, title, w, id?, createdAt?, updatedAt? }
     #lesson=~{ lesson: 1, v, id, title, policy, workspaces: [{ title, w }] }
     #work=~{ v, kind: 'student-work', title, item, student, id, …, w }
   `w` is the ws written small (wire / unwire); a whole `ws` is read too.

   A LESSON (Set up for students). policy =
     { v, task: 'explore'|'build'|'play', note, instruments: 'set'|'free',
       meter: 'set'|'free', tempo: { min, max, locked }, views: ['live', …] }
     explore  they may change every rhythm
     build    the rhythms that came with it stay; the empty drums are theirs
     play     every rhythm stays; they play the drums along with it
   What a lesson keeps is REMOVED from the screen, not greyed out. Playing,
   and bringing a drum in and out with its light, are never locked. The steady
   beats on offer are the workspace's own (Settings → Subdivisions). Each
   exercise is filed once as lesson_<id>_<n>: a returning student keeps their
   work, and Start again brings the teacher's back.

   THE CLASSROOM: window.VirtualDrumRackWork (Send to the Teacher, Clear All);
   at ?embed=preview, window.DrumRackPreview (the Inbox, My Work).
   ========================================================================== */
(function () {
  'use strict';
  if (STUDIO) return;                                        // the Recording Studio keeps its own projects

  const EVM = window.EVMLibrary;
  const APP = 'virtual-drum-kit', KIND = 'workspace', SANDBOX = 'sandbox';
  const K = {
    LIB: 'virtual_drum_kit_library_v1',                      // id → { id, title, createdAt, updatedAt, isCustom, ws, … }
    SRC: 'vdr_lesson_sources_v1',                            // a lesson's exercises as they came, for Start again
    MADE: 'vdr_lessons_made_v1',                             // the lessons set up in this browser
    LESSON: 'vdr_open_lesson_v1'                             // sessionStorage: the lesson open in this tab
  };
  const EMBED = new URLSearchParams(location.search).get('embed') || '';
  const PREVIEW = EMBED === 'preview';                       // the Classroom's Inbox and My Work: nothing is stored
  const ELSEWHERE = (() => {                                 // on another site's page (Google Sites): the top window cannot be read
    if (window.top === window) return false;
    try { return !window.top.location.host; } catch (e) { return true; }
  })();
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  const cleanTitle = (t) => (typeof t === 'string' ? t.replace(/\s+/g, ' ').trim().slice(0, 60) : '');
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
  const isLesson = (id) => /^lesson_/.test(String(id));
  const reserved = (id) => id === SANDBOX || isLesson(id) || !/^[\w-]{1,64}$/.test(String(id)) || /^__/.test(String(id));
  const newId = () => EVM.newId('drums');

  /* ══ A WORKSPACE ═════════════════════════════════════════════════════════ */
  const repeaterIn = (ws, state) => { const r = speedsOf(ws.meter, ws.group, ws.measures)[state]; return r && !r.needsTwo ? r : null; };
  const lengthOf = (ws) => ws.measures * SIGNATURES[ws.meter].measure;
  const known = (inst) => Object.prototype.hasOwnProperty.call(INSTRUMENT_MAP, inst);
  const STROKES = ['short', 'flick', 'part2', 'long'];

  // Anything missing, unknown or out of range falls back, so every link and file opens
  function cleanWs(raw) {
    const w = raw && typeof raw === 'object' ? raw : {};
    const named = signatureOf(w.meter), meter = SIGNATURES[named].studioOnly ? '4/4' : named, measures = w.measures === 2 ? 2 : 1;
    const ways = SIGNATURES[meter].groupings, group = ways && ways[w.group] ? w.group : 0, shape = { meter, group, measures }, length = lengthOf(shape);
    const list = Array.isArray(w.drums) ? w.drums : [];
    const out = {
      meter, measures,
      bpm: clamp(Math.round(+w.bpm) || 120, 40, 240),
      count: clamp(Math.round(+w.count) || MAX_DRUMS, 1, MAX_DRUMS),
      speeds: ALL_SUBDIVISIONS.filter(s => Array.isArray(w.speeds) && w.speeds.includes(s)),
      drums: INSTRUMENT_LIST.slice(0, MAX_DRUMS).map((fallback, i) => {
        const d = list[i] && typeof list[i] === 'object' ? list[i] : {}, at = new Map();
        (Array.isArray(d.hits) ? d.hits : []).forEach(h => {
          const t = h && Number.isFinite(h.t) ? tidyTick(h.t) : -1;
          if (t < 0 || t >= length || at.has(t)) return;
          const hit = { t, v: h.v > 0 && h.v < 1 ? Math.max(0.05, Math.round(h.v * 100) / 100) : 1 };
          if (h.q) hit.q = 1;                                  // (a hit has one stroke: the light tone, a guiro's or a tambourine's)
          else if (STROKES.includes(h.s)) hit.s = h.s;
          else if (h.k === 'turn') hit.k = 'turn';
          if (h.c && !hit.s && !hit.k) hit.c = 1;
          at.set(t, hit);
        });
        return {
          inst: known(d.inst) ? d.inst : fallback.id,
          steady: Number.isInteger(d.steady) && repeaterIn(shape, d.steady) ? d.steady : 0,
          hits: [...at.values()].sort((a, b) => a.t - b.t)
        };
      })
    };
    if (group) out.group = group;
    if (!out.speeds.some(s => s <= 6)) out.speeds = ALL_SUBDIVISIONS.slice();
    if (!out.speeds.some(s => s <= 6 && repeaterIn(shape, s))) out.speeds.push(3);      // (the beat, which every time signature has)
    const used = out.drums.map(d => d.steady).filter(Boolean);     // a speed it plays is a speed it offers
    out.speeds = ALL_SUBDIVISIONS.filter(s => out.speeds.includes(s) || used.includes(s));
    return out;
  }
  const keyOf = (rec) => (rec && rec.ws ? EVM.stableStringify(cleanWs(rec.ws)) : null);      // never blank: any rack is worth keeping
  const rackWs = () => cleanWs(Object.assign(beatData(), { bpm: BPM, count: drumCount, speeds: enabledSubdivisions }));
  const rackKey = () => keyOf({ ws: rackWs() });
  const blankLike = (ws) => Object.assign(clone(ws), { drums: ws.drums.map(d => ({ inst: d.inst, steady: 0, hits: [] })) });
  const withLine = (d) => Boolean(d.steady || d.hits.length);

  // Written small for a link: a drum is "bass:4:0.o.1cV60", its hits as ticks in base 36
  // (_ = and so many hundredths; S F P L T Q N U = a stroke, Q the light tone, N the other colour, U both; V = volume)
  const CODE = { short: 'S', flick: 'F', part2: 'P', long: 'L' };
  const STROKE_OF = { S: 'short', F: 'flick', P: 'part2', L: 'long' };
  function wire(ws) {
    const w = { b: ws.bpm, d: ws.drums.map(d => d.inst + ':' + (d.steady || '') + ':' + d.hits.map(h =>
      Math.floor(h.t).toString(36) + (Number.isInteger(h.t) ? '' : '_' + Math.round(h.t % 1 * 100).toString(36)) + (h.c ? h.q ? 'U' : 'N' : h.q ? 'Q' : h.s ? CODE[h.s] : h.k ? 'T' : '') + (h.v < 1 ? 'V' + Math.round(h.v * 100) : '')).join('.')).join('|') };
    if (ws.meter !== '4/4') w.m = ws.meter === '12/8' ? 1 : ws.meter;      // (1: the "compound" of the first links)
    if (ws.group) w.g = ws.group;
    if (ws.measures === 2) w.n = 2;
    if (ws.count !== MAX_DRUMS) w.c = ws.count;
    if (ws.speeds.length !== ALL_SUBDIVISIONS.length) w.s = ws.speeds;
    return w;
  }
  function unwire(w) {
    return {
      meter: typeof w.m === 'string' ? w.m : w.m ? '12/8' : '4/4', group: w.g, measures: w.n, bpm: w.b, count: w.c, speeds: w.s,
      drums: String(w.d || '').split('|').slice(0, MAX_DRUMS).map(text => {
        const [inst, steady, hits] = text.split(':');
        return {
          inst, steady: +steady || 0,
          hits: (hits || '').split('.').map(x => /^([0-9a-z]+)(?:_([0-9a-z]+))?([SFPLTQNU])?(?:V(\d+))?$/.exec(x)).filter(Boolean).map(m => {
            const hit = { t: parseInt(m[1], 36) + (m[2] ? parseInt(m[2], 36) / 100 : 0), v: m[4] ? +m[4] / 100 : 1 };
            if (m[3] === 'Q') hit.q = 1; else if (m[3] === 'N') hit.c = 1; else if (m[3] === 'U') hit.q = hit.c = 1; else if (m[3] === 'T') hit.k = 'turn'; else if (m[3]) hit.s = STROKE_OF[m[3]];
            return hit;
          })
        };
      })
    };
  }
  const wsFrom = (x) => (x && x.ws && typeof x.ws === 'object' ? cleanWs(x.ws) : x && x.w && typeof x.w === 'object' ? cleanWs(unwire(x.w)) : null);

  // In a few words, and as a little picture of its lines
  function saying(ws) {
    const names = ws.drums.slice(0, ws.count).filter(withLine).map(d => INSTRUMENT_MAP[d.inst].label);
    const who = !names.length ? 'No rhythms yet' : names.length <= 3 ? names.join(', ') : names.slice(0, 2).join(', ') + ` and ${names.length - 2} more`;
    return [who, `${ws.bpm} BPM`, ws.meter, ws.measures === 2 ? '2 measures' : ''].filter(Boolean).join(' · ');
  }
  function picture(ws) {
    const W = 92, H = 46, length = lengthOf(ws), measure = SIGNATURES[ws.meter].measure, used = ws.drums.slice(0, ws.count).filter(withLine);
    const row = H / Math.max(used.length, 4), top = (H - row * used.length) / 2, u = Math.min(row * 0.62, 5);
    let s = '';
    const felt = [...beatsOf(ws.meter, ws.group).entries()].filter(([, b]) => b.gap).sort((a, b) => a[0] - b[0]);
    for (let m = 0; m < ws.measures; m++) felt.forEach(([t, b], k) => { if (k % 2) s += `<rect x="${((m * measure + t) * W / length).toFixed(2)}" width="${(b.gap * W / length).toFixed(2)}" height="${H}" fill="#21323E"/>`; });
    if (ws.measures === 2) s += `<rect x="${W / 2 - 0.5}" width="1" height="${H}" fill="#FDF6E7" opacity="0.5"/>`;
    used.forEach((d, i) => {
      const y = top + row * (i + 0.5), taken = new Set(d.hits.map(h => h.t)), r = repeaterIn(ws, d.steady);
      const step = r ? r.ticks : 0, color = SPEED_COLORS[repeatSlot(d.steady)];
      if (r) for (const t of r.hits.keys()) if (!taken.has(t)) s += `<circle cx="${(2.6 + t / length * (W - 1)).toFixed(1)}" cy="${y.toFixed(1)}" r="${(Math.min(u, step * W / length * 0.8) / 2).toFixed(1)}" fill="${color}"/>`;
      d.hits.forEach(h => { s += `<rect x="${(0.8 + h.t / length * (W - 1)).toFixed(1)}" y="${(y - u * 0.6).toFixed(1)}" width="${(h.q ? 1.2 : Math.max(1.6, u * 0.72)).toFixed(1)}" height="${(u * 1.2).toFixed(1)}" rx="1" fill="${h.c ? '#4ECDC4' : '#FDF6E7'}"/>`; });
    });
    return `<svg class="lib-pic" viewBox="0 0 ${W} ${H}" aria-hidden="true">${s}</svg>`;
  }

  /* ══ KEPT IN THIS BROWSER ════════════════════════════════════════════════ */
  const readJSON = (key, fallback) => { try { const v = JSON.parse(localStorage.getItem(key)); return v && typeof v === 'object' ? v : fallback; } catch (e) { return fallback; } };
  const writeJSON = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } };
  function cleanRecord(rec) {
    const id = rec.id, out = { id, title: cleanTitle(rec.title) || 'Untitled', createdAt: Number(rec.createdAt) || Date.now(), isCustom: true, ws: cleanWs(rec.ws) };
    return EVM.carry(rec, out);
  }
  function loadLib() {
    const raw = readJSON(K.LIB, {}), lib = {};
    Object.keys(raw).forEach(id => { const r = raw[id]; if (r && typeof r === 'object' && r.ws && typeof r.ws === 'object') lib[id] = cleanRecord(Object.assign({}, r, { id })); });
    return lib;
  }
  const saveLib = (lib) => writeJSON(K.LIB, lib);
  const FULL = 'This browser is full, so that could not be kept';

  /* ══ WHAT IS OPEN ════════════════════════════════════════════════════════ */
  let cur = { id: SANDBOX, mode: 'visiting', title: 'Sandbox', auto: false, baseKey: null, at: 0, book: null };
  let loading = false, saveSoon = null;
  const modeOf = (rec) => (rec.id === SANDBOX ? 'sandbox' : isLesson(rec.id) ? 'lesson' : rec.received ? 'shared' : 'own');
  const keepsItself = () => cur.mode === 'sandbox' || cur.mode === 'lesson' || (cur.mode === 'own' && cur.auto);
  const changedSince = () => rackKey() !== cur.baseKey;
  const unsaved = () => (cur.mode === 'own' && !cur.auto || cur.mode === 'shared') && changedSince();

  // A workspace onto the rack: the beat stops, and everything on the screen is its own
  function putOnRack(ws) {
    loading = true;
    letGo();
    if (playing) stop();
    closeCard();
    undoStack.length = 0;
    tookThisTake = false;
    enabledSubdivisions = ws.speeds.slice();
    takeBeat(clone(ws));
    drums.forEach(d => { d.on = true; });
    chosen = Math.max(0, drums.findIndex(withLine));
    setBpm(ws.bpm);
    setVoiceCount(ws.count);
    drawInstruments();
    showMeter();
    linesChanged();
    loading = false;
  }
  // `opts`: mode, fresh (just made: Auto-save on), asIs (it is on the rack already), changed (…with changes since it was saved)
  function openRecord(rec, opts) {
    const o = opts || {}, mode = o.mode || modeOf(rec);
    keepRack = mode !== 'lesson' && mode !== 'visiting';
    if (!o.asIs) putOnRack(rec.ws);
    cur = {
      id: rec.id, mode, title: mode === 'sandbox' ? 'Sandbox' : rec.title, auto: mode === 'own' && Boolean(o.fresh),
      baseKey: o.changed ? keyOf(rec) : rackKey(), at: Number(rec.updatedAt) || 0, book: rec.book || null
    };
    settled();
  }
  function settled() {
    rackOpen = { id: cur.id, auto: cur.auto, at: cur.at };
    writeRack();
    showButton();
    if (isOpen()) render();
  }
  function openById(id) {
    const lib = loadLib();
    openRecord(lib[id] || lib[SANDBOX] || makeSandbox(lib, blankLike(rackWs())));
  }
  function makeSandbox(lib, ws) {
    const now = Date.now();
    lib[SANDBOX] = { id: SANDBOX, title: 'Sandbox', createdAt: now, updatedAt: now, isCustom: true, ws };
    saveLib(lib);
    return lib[SANDBOX];
  }

  /* ---- saving ---- */
  rackChanged = () => {
    if (loading) return;
    clearTimeout(saveSoon);
    saveSoon = setTimeout(() => { save(); showButton(); }, 300);
  };
  function save(force) {
    clearTimeout(saveSoon);
    if (loading || !(keepsItself() || (force === true && cur.mode === 'own')) || !changedSince()) return true;
    const lib = loadLib(), before = lib[cur.id], ws = rackWs();
    // saved in another tab since it was opened here: ours is kept beside it, never over it
    if (cur.mode === 'own' && before && (Number(before.updatedAt) || 0) > cur.at) {
      const rec = fileCopy(lib, cleanTitle(cur.title.slice(0, 45) + ' (this tab)'), ws);
      if (!saveLib(lib)) { toast(FULL); return false; }
      openRecord(rec, { asIs: true, fresh: cur.auto });
      toast(`It was changed in another tab too: yours is kept as “${rec.title}”`);
      return true;
    }
    const next = EVM.stamp({ id: cur.id, title: cur.title, isCustom: true, ws }, before || null, keyOf);
    lib[cur.id] = next;
    if (!saveLib(lib)) { toast(FULL); return false; }
    cur.baseKey = keyOf(next);
    cur.at = next.updatedAt;
    rackOpen = { id: cur.id, auto: cur.auto, at: cur.at };
    writeRack();
    return true;
  }
  window.addEventListener('pagehide', () => { save(); writeRack(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); writeRack(); } });

  function freeTitle(lib, title) {
    const taken = Object.values(lib).filter(r => !isLesson(r.id)).map(r => r.title.toLowerCase());
    if (!taken.includes(title.toLowerCase())) return title;
    for (let n = 2; ; n++) if (!taken.includes(`${title} ${n}`.toLowerCase())) return `${title} ${n}`;
  }
  // (the caller saves the library)
  function fileCopy(lib, title, ws, from) {
    const rec = EVM.stamp({ id: newId(), title: freeTitle(lib, title), isCustom: true, ws: clone(ws) }, null, keyOf);
    if (from && from !== SANDBOX && !isLesson(from) && cur.mode !== 'visiting') rec.derivedFrom = from;
    lib[rec.id] = rec;
    return rec;
  }
  function saveAs(title) {
    save();
    const lib = loadLib(), rec = fileCopy(lib, title, rackWs(), cur.id);
    if (!saveLib(lib)) { toast(FULL); return null; }
    openRecord(rec, { asIs: true, fresh: true });               // the beat plays on: it is the same one
    toast(`Saved as “${rec.title}”`);
    return rec;
  }
  function makeNew(title) {
    const lib = loadLib(), rec = fileCopy(lib, title, blankLike(rackWs()));
    if (!saveLib(lib)) { toast(FULL); return; }
    openRecord(rec, { fresh: true });
    toast(`“${rec.title}” is ready: the same drums, with no rhythms`);
  }
  function rename(id, title) {
    const lib = loadLib(), rec = lib[id];
    if (!rec || rec.received || id === SANDBOX || !title || title === rec.title) return;
    rec.title = title;
    rec.updatedAt = Date.now();
    if (!saveLib(lib)) { toast(FULL); return; }
    if (cur.id === id) { cur.title = title; cur.at = rec.updatedAt; settled(); }
  }
  function remove(id) {
    const lib = loadLib(), rec = lib[id];
    if (!rec || id === SANDBOX || rec.book) return;
    delete lib[id];
    saveLib(lib);
    if (cur.id === id) openById(SANDBOX);
    toast(`“${rec.title}” is gone`);
  }

  /* ══ LINKS ═══════════════════════════════════════════════════════════════ */
  function b64url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64url(str) {
    const b = str.replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, ''), bin = atob(b + '==='.slice((b.length + 3) % 4));
    return Uint8Array.from(bin, c => c.charCodeAt(0));
  }
  async function pack(obj) {
    const json = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === 'undefined') return b64url(json);
    return '~' + b64url(new Uint8Array(await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()));
  }
  async function unpack(str) {
    try {
      let text = String(str || '').trim();
      if (/%[0-9a-f]{2}/i.test(text)) { try { text = decodeURIComponent(text); } catch (e) {} }
      if (text[0] !== '~') return JSON.parse(new TextDecoder().decode(unb64url(text)));
      return JSON.parse(await new Response(new Blob([unb64url(text.slice(1))]).stream().pipeThrough(new DecompressionStream('deflate'))).text());
    } catch (e) { return null; }
  }
  const KINDS = ['lesson', 'work', 'workspace'];
  function linkIn(url) {
    const hash = new URLSearchParams(url.hash.replace(/^#/, '')), query = url.searchParams;
    for (const kind of KINDS) { const value = hash.get(kind) || query.get(kind); if (value) return { kind, value }; }
    return null;
  }
  const urlFor = (kind, packed) => location.origin + location.pathname.replace(/index\.html$/, '') + '#' + kind + '=' + packed;
  // Once it is filed the link leaves the address: a reload opens the rack as it is now. (Another site's page keeps its own.)
  function cleanAddress(hash) {
    if (ELSEWHERE) return;
    const q = new URLSearchParams(location.search);
    KINDS.forEach(k => q.delete(k));
    try { history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + (hash || '')); } catch (e) {}
  }
  async function workspaceLink(title) {
    save();
    const p = { v: 1, title, w: wire(rackWs()) };
    if (cur.mode === 'own' || cur.mode === 'shared') Object.assign(p, EVM.shareHeader(loadLib()[cur.id], keyOf, rackKey()));
    return urlFor('workspace', await pack(p));
  }
  async function workLink(name) {
    const item = lesson || cur.mode !== 'sandbox' ? cur.title : 'Drum beat', now = Date.now();
    const title = (item + (name ? ' — ' + name : '')).slice(0, 60);
    const link = urlFor('work', await pack({ v: 1, kind: 'student-work', title, item, student: { name }, id: EVM.newId('work'), createdAt: now, updatedAt: now, w: wire(rackWs()) }));
    return { link, title, item, blank: !drums.some(withLine) };
  }
  // Safari lets the clipboard be written only inside the click, so it is handed a promise of the text there
  function copyLater(promise) {
    const now = (text) => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text).then(() => true, () => copyOld(text)) : copyOld(text));
    try {
      if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        return navigator.clipboard.write([new ClipboardItem({ 'text/plain': promise.then(t => new Blob([t], { type: 'text/plain' })) })]).then(() => true, () => promise.then(now));
      }
    } catch (e) {}
    return promise.then(now);
  }
  function copyOld(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }

  // A workspace somebody sent: filed once (opening the link again finds it), and put on the rack
  function arrive(data) {
    const ws = wsFrom(data);
    if (!ws) { toast('That link opened, but there is no drum workspace in it'); return; }
    const title = cleanTitle(data.title) || 'Shared beat';
    if (ELSEWHERE || PREVIEW) { openRecord({ id: 'visiting', title, ws }, { mode: 'visiting' }); return; }
    const lib = loadLib();
    const got = EVM.file(lib, { id: reserved(data.id) ? null : data.id, title, createdAt: +data.createdAt || undefined, updatedAt: +data.updatedAt || undefined, isCustom: true, ws },
      { key: keyOf, reserved, newId, received: true });
    if (got.id === cur.id && got.action !== 'updated') {          // it is on the rack already, perhaps with changes: they stay
      toast(changedSince() ? `“${cur.title}” is open, with your changes` : `“${cur.title}” is open`);
      return;
    }
    const mine = unsaved() ? fileCopy(lib, cleanTitle(cur.title.slice(0, 45) + ' (my changes)'), rackWs(), cur.id) : null;
    if (!saveLib(lib)) { toast(FULL); openRecord({ id: 'visiting', title, ws }, { mode: 'visiting' }); return; }
    openRecord(lib[got.id]);
    toast((got.action === 'added' ? `“${title}” is in your Library` : got.action === 'updated' ? `“${title}” is now the newest version`
      : got.action === 'kept' ? `You already have a newer “${lib[got.id].title}”` : `Opened “${lib[got.id].title}” from your Library`) +
      (mine ? `. What was on the rack is kept as “${mine.title}”` : ''));
  }

  /* ══ LESSONS ═════════════════════════════════════════════════════════════ */
  const VIEWS = ['live', 'loop', 'compose'];
  const TASKS = [
    { id: 'explore', name: 'Explore', line: 'They can change every rhythm' },
    { id: 'build', name: 'Add to the beat', line: 'Your rhythms stay; they fill the empty drums' },
    { id: 'play', name: 'Play along', line: 'Every rhythm stays; they play the drums with it' }
  ];
  const taskOf = (p) => TASKS.find(t => t.id === p.task);
  const TASK_SAYS = { explore: 'Make this beat your own', build: 'Add rhythms on the empty drums', play: 'Play the drums along with the beat' };
  function cleanPolicy(raw) {
    const p = raw && typeof raw === 'object' ? raw : {}, t = p.tempo && typeof p.tempo === 'object' ? p.tempo : {};
    const task = TASKS.some(x => x.id === p.task) ? p.task : 'explore';
    const min = clamp(Math.round(+t.min) || 40, 40, 240), views = VIEWS.filter(v => Array.isArray(p.views) && p.views.includes(v));
    return {
      v: 1, task, note: typeof p.note === 'string' ? p.note.replace(/\s+/g, ' ').trim().slice(0, 160) : '',
      instruments: p.instruments === 'free' ? 'free' : 'set',
      meter: task === 'explore' && p.meter === 'free' ? 'free' : 'set',      // (a rhythm that stays needs its meter)
      tempo: { min, max: clamp(Math.round(+t.max) || 240, min, 240), locked: t.locked === true },
      views: views.length ? views : VIEWS.slice()
    };
  }
  let lesson = null;            // { id, title, policy, ids, current }: open in this tab
  let trying = null;            // Preview as a student: { title, policy, back }
  const sources = () => readJSON(K.SRC, {});

  // What the teacher set, for the rack: `source` is the exercise as it came (its rhythms are the ones that stay)
  function setRules(policy, source) {
    rules = !policy ? null : {
      lines: new Set(policy.task === 'explore' ? [] : source.drums.map((d, i) => i).filter(i => policy.task === 'play' || withLine(source.drums[i]))),
      instruments: policy.instruments === 'set',
      setup: policy.meter === 'set',
      tempo: policy.tempo.locked ? { min: source.bpm, max: source.bpm } : { min: policy.tempo.min, max: policy.tempo.max },
      views: policy.views
    };
    if (rules && !rules.views.includes(view)) { view = rules.views[0]; showView(); }
    const low = rules ? rules.tempo.min : 40, high = rules ? rules.tempo.max : 240;
    [bpmInput, bpmSlider].forEach(x => { x.min = low; x.max = high; });
    document.querySelectorAll('.bpm-preset-btn').forEach(b => { b.hidden = +b.dataset.bpm < low || +b.dataset.bpm > high; });
    bpmBtn.disabled = low === high;
    const has = (name, on) => document.documentElement.classList.toggle(name, Boolean(on));
    has('no-count', rules && rules.instruments);
    has('no-speeds', rules);
    has('no-settings', rules && rules.instruments);
    meterBtn.disabled = Boolean(rules && rules.setup);           // (it still shows which one it is)
    toggleMeterPopover(false);
    has('no-record', !mayRecord());
    has('no-edit', rules && rules.instruments && rules.lines.size === MAX_DRUMS);
    document.querySelectorAll('.view-btn').forEach(b => { b.hidden = Boolean(rules && !rules.views.includes(b.dataset.view)); });
    document.querySelector('.view-switch').hidden = Boolean(rules && rules.views.length === 1);
    showStrip();
  }
  function showStrip() {
    const el = $('lesson-strip'), p = lesson ? lesson.policy : trying ? trying.policy : null;
    document.documentElement.classList.toggle('has-strip', Boolean(p));
    el.hidden = !p;
    if (!p) { el.innerHTML = ''; return; }
    el.innerHTML = `<span class="strip-tag">${trying ? 'Preview' : 'Lesson'}</span><b>${esc(trying ? trying.title : lesson.title)}</b><span class="strip-note">${esc(p.note || TASK_SAYS[p.task])}</span>` +
      (trying ? '<button class="pill" type="button" data-lib="leave-preview">Leave the preview</button>' : '<button class="pill" type="button" data-lib="again">Start again</button>');
  }
  function openLesson(data) {
    const list = (Array.isArray(data.workspaces) ? data.workspaces : []).slice(0, 24).map(x => ({ title: cleanTitle(x && x.title), ws: wsFrom(x) })).filter(x => x.ws);
    if (!list.length) { toast('That lesson has no drum workspaces in it'); return false; }
    const title = cleanTitle(data.title) || 'Lesson', now = Date.now();
    const base = 'lesson_' + (String(data.id || title).replace(/[^\w-]+/g, '-').slice(0, 40) || 'x');
    const lib = loadLib(), src = sources();
    const ids = list.map((x, i) => {
      const id = base + '_' + i, name = x.title || `Beat ${i + 1}`;
      if (!lib[id]) lib[id] = { id, title: name, createdAt: now, updatedAt: now, isCustom: true, ws: x.ws };      // (a returning student keeps their work)
      src[id] = { title: name, ws: x.ws };
      return id;
    });
    // a shared computer collects lessons: the sixty exercises touched last stay
    Object.values(lib).filter(r => isLesson(r.id) && !ids.includes(r.id)).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(60)
      .forEach(r => { delete lib[r.id]; delete src[r.id]; });
    if (!saveLib(lib) || !writeJSON(K.SRC, src)) toast('This browser is full: send your work before you close the page');
    startLesson({ id: String(data.id || base), title, policy: cleanPolicy(data.policy), ids, current: ids[0] }, lib);
    cleanAddress('#in-lesson');                                  // a reload carries on; the plain address ends the lesson
    return true;
  }
  function startLesson(state, lib) {
    lesson = state;
    openExercise(state.ids.includes(state.current) ? state.current : state.ids[0], lib);
  }
  function openExercise(id, lib) {
    save();
    const rec = (lib || loadLib())[id];
    if (!rec) return;
    lesson.current = id;
    try { sessionStorage.setItem(K.LESSON, JSON.stringify(lesson)); } catch (e) {}
    setRules(null);                                              // the exercise goes on whole, then what stays is fixed
    openRecord(rec, { mode: 'lesson' });
    setRules(lesson.policy, sources()[id] ? cleanWs(sources()[id].ws) : rec.ws);
    refreshRack();
  }
  function resumeLesson() {
    let state = null;
    try { state = JSON.parse(sessionStorage.getItem(K.LESSON)); } catch (e) {}
    const lib = loadLib();
    if (!state || !Array.isArray(state.ids)) return false;
    state.ids = state.ids.filter(id => lib[id]);
    if (!state.ids.length) return false;
    state.policy = cleanPolicy(state.policy);
    startLesson(state, lib);
    return true;
  }
  function restoreExercise(lib, src, id) {
    if (!src[id]) return false;
    lib[id] = { id, title: src[id].title, isCustom: true, createdAt: (lib[id] && lib[id].createdAt) || Date.now(), updatedAt: Date.now(), ws: cleanWs(src[id].ws) };
    return true;
  }
  function startAgain(ids) {
    const lib = loadLib(), src = sources(), n = ids.filter(id => restoreExercise(lib, src, id)).length;
    saveLib(lib);
    if (ids.includes(cur.id)) { cur.mode = 'visiting'; openExercise(cur.id, lib); }        // (visiting: what is on the rack is not saved on the way out)
    return n;
  }
  function leaveLesson() {
    save();
    try { sessionStorage.removeItem(K.LESSON); } catch (e) {}
    location.href = location.pathname + location.search;
  }
  // The lines, names and buttons again, after what stays has changed
  function refreshRack() { loading = true; closeCard(); drawInstruments(); linesChanged(); showView(); loading = false; }

  /* ---- Preview as a student: the teacher's own rack waits behind it ---- */
  function startPreview(p) {
    save();
    writeRack();
    trying = { title: p.title, policy: p.policy, back: { cur, ws: rackWs(), view } };
    closeLibrary();
    openRecord({ id: 'visiting', title: p.workspaces[0].title, ws: p.workspaces[0].ws }, { mode: 'visiting' });
    setRules(p.policy, p.workspaces[0].ws);
    refreshRack();
  }
  function leavePreview() {
    const { back } = trying;
    trying = null;
    setRules(null);
    putOnRack(back.ws);
    view = back.view;
    showView();
    cur = back.cur;
    keepRack = true;
    settled();
    openLibrary('setup');
  }

  /* ---- Set up for students ---- */
  let draft = null;             // { title, policy, picks }
  function freshDraft() {
    return { title: '', picks: ['screen'], policy: cleanPolicy({ instruments: 'free', meter: 'free' }) };
  }
  function pickList() {
    const lib = loadLib();
    return [{ id: 'screen', title: 'What is on the rack now', ws: rackWs() }].concat(
      Object.values(lib).filter(r => r.id !== SANDBOX && !isLesson(r.id)).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)));
  }
  function lessonFromDraft() {
    const all = pickList();
    const workspaces = draft.picks.map(id => all.find(r => r.id === id)).filter(Boolean)
      .map(r => ({ title: r.id === 'screen' ? (cur.mode === 'sandbox' ? cleanTitle(draft.title) || 'Beat' : cur.title) : r.title, ws: r.ws }));
    if (!workspaces.length) return null;
    return { lesson: 1, v: 1, id: 'lsn_' + Date.now(), title: cleanTitle(draft.title) || workspaces[0].title, policy: cleanPolicy(draft.policy), workspaces };
  }
  function setupPage() {
    const p = draft.policy, all = pickList(), picked = all.filter(r => draft.picks.includes(r.id));
    const seg = (name, value, opts) => `<span class="lib-seg" role="group">${opts.map(([v, label]) => `<button type="button" data-set="${name}" data-v="${v}" aria-pressed="${v === value}">${label}</button>`).join('')}</span>`;
    const between = p.tempo.min > 40 || p.tempo.max < 240, tempo = p.tempo.locked ? 'locked' : between ? 'between' : 'any';
    const lines = (r) => r.ws.drums.slice(0, r.ws.count).filter(withLine).length;
    let warn = '';
    if (p.task === 'build' && picked.some(r => lines(r) === r.ws.count) && p.instruments === 'set') warn = 'Every drum already has a rhythm, so there is no empty one for them. Clear a drum, or let them choose the instruments (they can add drums then).';
    else if (p.task === 'play' && picked.some(r => !lines(r))) warn = 'There is no rhythm to play along with yet.';
    const made = madeList();
    return note('setup', 'Makes a link for your class. Students who open it get the workspaces you tick, with the choices you leave them. Their work is kept on their own computer, and never changes yours.') +
      `<section><h3>Name</h3><input class="lib-input" id="su-title" type="text" maxlength="60" placeholder="Our first drum beat" value="${esc(draft.title)}" aria-label="The lesson's name"></section>` +
      `<section><h3>What they do</h3><div class="lib-tasks">${TASKS.map(t => `<button type="button" class="lib-task" data-set="task" data-v="${t.id}" aria-pressed="${t.id === p.task}"><b>${t.name}</b><small>${t.line}</small></button>`).join('')}</div>${warn ? `<p class="lib-warn">${warn}</p>` : ''}` +
      `<input class="lib-input" id="su-note" type="text" maxlength="160" placeholder="Directions at the top of their screen (you can leave this out)" value="${esc(p.note)}" aria-label="Directions"></section>` +
      `<section><h3>What they can choose</h3>` +
      `<div class="lib-opt"><span>Instruments, and how many drums</span>${seg('instruments', p.instruments, [['free', 'Their choice'], ['set', 'Stay as set']])}</div>` +
      (p.task === 'explore' ? `<div class="lib-opt"><span>Time signature and loop length</span>${seg('meter', p.meter, [['free', 'Their choice'], ['set', 'Stay as set']])}</div>` : '') +
      `<div class="lib-opt"><span>Tempo</span>${seg('tempo', tempo, [['any', 'Any'], ['between', 'Between'], ['locked', 'Stays as set']])}</div>` +
      (tempo === 'between' ? `<div class="lib-opt"><span></span><span class="lib-range"><input class="lib-input" id="su-min" type="number" min="40" max="240" value="${p.tempo.min}" aria-label="Slowest"> to <input class="lib-input" id="su-max" type="number" min="40" max="240" value="${p.tempo.max}" aria-label="Fastest"> BPM</span></div>` : '') +
      `<div class="lib-opt"><span>Screens</span><span class="lib-seg" role="group">${VIEWS.map(v => `<button type="button" data-set="view" data-v="${v}" aria-pressed="${p.views.includes(v)}">${v[0].toUpperCase() + v.slice(1)}</button>`).join('')}</span></div>` +
      note('setup-speeds', 'The steady beats they can pick are the ones each workspace has on in Settings → Subdivisions. Recording needs the Loop screen.') + '</section>' +
      `<section><h3>Workspaces</h3>${all.length > 1 ? note('setup-picks', 'Tick more than one and they become exercises the students move between.') : ''}<div class="lib-list">${all.map(r => `<label class="lib-row lib-pick"><input type="checkbox" data-pick="${esc(r.id)}"${draft.picks.includes(r.id) ? ' checked' : ''}>${picture(r.ws)}<span class="lib-text"><b>${esc(r.title)}</b><small>${esc(saying(r.ws))}</small></span></label>`).join('')}</div></section>` +
      `<div class="lib-acts lib-end"><button class="pill" type="button" data-lib="preview"${picked.length ? '' : ' disabled'}>Preview as a student</button><button class="pill is-main" type="button" data-lib="make-lesson"${picked.length ? '' : ' disabled'}>Create the link</button></div>` +
      linkRow() +
      (made.length ? `<section><h3>Links you have made</h3><div class="lib-list">${made.map((m, i) => `<div class="lib-row"><span class="lib-text"><b>${esc(m.title)}</b><small>${esc((TASKS.find(t => t.id === m.task) || TASKS[0]).name)} · ${esc(new Date(m.at).toLocaleDateString())}</small></span><span class="lib-acts"><button class="pill" type="button" data-lib="made-copy" data-n="${i}">Copy the link</button><button class="pill is-x" type="button" data-lib="made-drop" data-n="${i}" title="Take it off this list (the link still works)" aria-label="Take ${esc(m.title)} off this list">✕</button></span></div>`).join('')}</div></section>` : '');
  }
  const madeList = () => { const v = readJSON(K.MADE, []); return Array.isArray(v) ? v.filter(m => m && m.title && m.link) : []; };
  function setChoice(name, v) {
    const p = draft.policy;
    if (name === 'task') { p.task = v; p.instruments = v === 'explore' ? 'free' : 'set'; p.meter = v === 'explore' ? 'free' : 'set'; }
    else if (name === 'instruments' || name === 'meter') p[name] = v;
    else if (name === 'tempo') p.tempo = { locked: v === 'locked', min: v === 'between' ? clamp(BPM - 20, 40, 220) : 40, max: v === 'between' ? clamp(BPM + 20, 60, 240) : 240 };
    else if (name === 'view') { const next = VIEWS.filter(x => (x === v) !== p.views.includes(x)); if (next.length) p.views = next; }
    newLink();
  }

  /* ══ THE LIBRARY BUTTON ══════════════════════════════════════════════════ */
  function showButton() {
    const chip = $('library-btn'), lost = unsaved();
    $('lb-kicker').textContent = cur.mode === 'shared' ? cur.book || 'Shared' : cur.mode === 'lesson' ? 'Lesson' : 'Library';
    $('lb-title').textContent = cur.title;
    chip.title = `The Library: “${cur.title}” is open${lost ? ', with changes that are not saved' : ''}`;
    chip.setAttribute('aria-label', chip.title);
    showKeep(lost);
  }

  /* ---- left of it: what happens to the work ---- */
  const keepBtn = $('keep-btn');
  const keepIcon = (cls, paths) => `<svg class="${cls}" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const KEEPS = {
    on: { label: ['Auto-', 'save'], icon: keepIcon('keep-yes', '<path d="M20 6 9 17l-5-5"/>'), says: (t) => `Auto-save is on: every change to “${t}” is saved. Press to stop saving.` },
    off: { label: ['Not', ' saving'], icon: keepIcon('', '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'), says: (t) => `Not saving: “${t}” stays as it was last saved. Press to save every change again.` },
    copy: { label: ['Save my', ' copy'], icon: keepIcon('', '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'), says: (t) => `Save my copy: “${t}” stays as it came. Press to keep one of your own.` }
  };
  function showKeep(lost) {
    const how = cur.mode === 'own' ? (cur.auto ? 'on' : 'off') : cur.mode === 'shared' || (cur.mode === 'visiting' && !trying) ? 'copy' : null;
    loopClearBtn.hidden = cur.mode !== 'sandbox';
    keepBtn.hidden = !how;
    if (!how) return;
    const k = KEEPS[how];
    if (keepBtn.dataset.how !== how) { keepBtn.dataset.how = how; keepBtn.innerHTML = `${k.icon}<span class="keep-label"><span>${k.label[0]}</span><span>${k.label[1]}</span></span>`; }
    keepBtn.classList.toggle('is-off', how === 'off');
    keepBtn.classList.toggle('has-changes', how === 'copy' && lost);
    if (how === 'copy') keepBtn.removeAttribute('aria-pressed'); else keepBtn.setAttribute('aria-pressed', how === 'on');
    keepBtn.title = k.says(cur.title);
    keepBtn.setAttribute('aria-label', keepBtn.title);
  }
  // Auto-save on or off. Changes made while it was off are never saved, or lost, without asking
  function setAuto(on) {
    if (cur.mode !== 'own') return;
    if (on && changedSince()) { if (isOpen()) go('keep'); else straightTo(() => go('keep')); return; }
    if (!on) save();                                             // (what was done a moment ago, while it was still on)
    cur.auto = on;
    settled();
    toast(on ? 'Auto-save is on' : `Not saving: “${cur.title}” stays as it is now`);
  }
  function saveAndKeep() {
    const id = cur.id;
    cur.auto = true;
    if (!save(true)) { cur.auto = false; return; }
    settled();
    if (cur.id === id) toast('Saved. Auto-save is on');            // (else another tab had changed it, and save() has said so)
    afterwards();
  }
  function dropAndKeep() {
    openById(cur.id);
    if (cur.mode === 'own') { cur.auto = true; settled(); toast(`“${cur.title}” is back as it was saved. Auto-save is on`); }
    afterwards();
  }
  keepBtn.addEventListener('click', () => { if (cur.mode === 'own') setAuto(!cur.auto); else straightTo(askSaveAs); });
  loopClearBtn.addEventListener('click', () => toast('Every drum is cleared. Undo brings it back'));

  /* ══ THE LIBRARY WINDOW ══════════════════════════════════════════════════ */
  const box = document.createElement('div');
  box.className = 'lib-back';
  box.hidden = true;
  box.innerHTML = `<div class="lib-win" role="dialog" aria-modal="true" aria-labelledby="lib-head" tabindex="-1">
    <div class="lib-top"><button class="card-x" id="lib-prev" type="button" data-lib="prev" aria-label="Back"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
      <h2 id="lib-head"></h2><button class="card-x" type="button" data-lib="close" aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <div class="lib-body" id="lib-body"></div></div>`;
  document.body.appendChild(box);
  const toastEl = document.createElement('div');
  toastEl.className = 'lib-toast';
  toastEl.setAttribute('role', 'status');
  document.body.appendChild(toastEl);
  let toastTimer = null;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), clamp(text.length * 70, 2600, 7000));
  }

  // page: 'home' | 'name' | 'share' | 'setup' | 'leave' | 'keep' | 'lesson'
  let page = 'home', asking = null, sure = null, link = null, linkSays = '', linkRun = 0, cameFrom = null;
  const isOpen = () => !box.hidden;
  function openLibrary(to) {
    if (trying) { toast('In a lesson, students find the lesson and their work here'); return; }
    if (recording) endRecording();                               // nothing else may be opened under a take; the loop plays on
    save();
    closeCard(); toggleSettings(false); toggleBpmPopover(false); toggleMeterPopover(false);
    if (!isOpen()) cameFrom = document.activeElement;
    box.hidden = false;
    rack.inert = true;
    document.documentElement.classList.add('lib-open');
    go(to || (lesson ? 'lesson' : 'home'));
    box.firstElementChild.focus({ preventScroll: true });
  }
  function closeLibrary() {
    if (!isOpen()) return;
    box.hidden = true;
    rack.inert = false;
    document.documentElement.classList.remove('lib-open');
    asking = sure = null;
    straight = false;
    if (cameFrom && document.contains(cameFrom)) cameFrom.focus({ preventScroll: true });
  }
  // The button beside the Library opens the window at one question, and Cancel goes back to the drums
  let straight = false;
  function straightTo(fn) { openLibrary('home'); if (isOpen()) { straight = true; fn(); } }
  const afterwards = () => { if (straight) closeLibrary(); else go('home'); };
  function go(to) { page = to; sure = null; newLink(); render(); $('lib-body').scrollTop = 0; }
  function newLink() { link = null; linkSays = ''; linkRun++; }
  const HEADS = { home: 'Library', share: 'Share & backup', setup: 'Set up for students', lesson: 'This lesson', leave: 'Before it goes', keep: 'Turn Auto-save on' };
  function render() {
    if (!isOpen()) return;
    const at = $('lib-body').scrollTop, was = document.activeElement, back = box.contains(was) && was !== box.firstElementChild
      ? was.id ? '#' + was.id : [...was.attributes].filter(a => /^data-/.test(a.name)).map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join('') : '';
    $('lib-head').textContent = page === 'name' ? asking.head : HEADS[page];
    $('lib-prev').hidden = page === 'home' || page === 'lesson' || straight;
    $('lib-body').innerHTML = { home: homePage, name: namePage, share: sharePage, setup: setupPage, lesson: lessonPage, leave: leavePage, keep: keepPage }[page]();
    $('lib-body').scrollTop = at;
    const same = back && box.querySelector(back);                 // (the keyboard stays where it was)
    if (same) same.focus({ preventScroll: true });
    else if (back) box.firstElementChild.focus({ preventScroll: true });
  }
  // An explaining note folds away into its ⓘ, and stays the way it was left
  function note(id, text) {
    const shut = readStore('vdr_fold_' + id) === '1';
    return `<p class="lib-note${shut ? ' is-shut' : ''}"><span>${text}</span><button type="button" data-lib="fold" data-id="${id}" aria-expanded="${!shut}" aria-label="${shut ? 'Show' : 'Hide'} this note" title="${shut ? esc(text.replace(/<[^>]+>/g, '')) : 'Hide this note'}">i</button></p>`;
  }
  const button = (act, label, cls, more) => `<button class="pill${cls ? ' ' + cls : ''}" type="button" data-lib="${act}"${more || ''}>${label}</button>`;

  function homePage() {
    const lib = loadLib(), all = Object.values(lib).filter(r => !isLesson(r.id)), changed = changedSince();
    const newest = (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0);
    const own = all.filter(r => r.id !== SANDBOX && !r.received).sort(newest), shared = all.filter(r => r.received && !r.book).sort(newest), books = {};
    all.filter(r => r.received && r.book).forEach(r => { (books[r.book] = books[r.book] || []).push(r); });
    let says = '', acts = '';
    if (cur.mode === 'sandbox') { says = 'A place to try things. It always keeps itself.'; acts = button('save-as', 'Save workspace…', 'is-main'); }
    else if (cur.mode === 'own') {
      says = cur.auto ? 'Every change is saved.' : changed ? 'You have changes that are not saved.' : 'Saved.';
      acts = (cur.auto || !changed ? '' : button('save', 'Save', 'is-main') + button('reopen', 'Undo my changes')) + button('auto', `<i class="lib-switch"></i>Auto-save`, cur.auto ? 'is-on' : '', ` role="switch" aria-checked="${cur.auto}"`) + button('save-as', 'Save as…');
    } else {
      says = cur.mode === 'visiting' ? 'It is here for this visit. Save your own copy to keep it.' : changed ? 'Somebody sent you this one, so it stays as it came. Save your own copy to keep your changes.' : 'Somebody sent you this one. It stays as it came.';
      acts = button('save-as', 'Save my copy…', 'is-main') + (changed && cur.mode === 'shared' ? button('reopen', 'Undo my changes') : '');
    }
    const group = (name, rows, empty) => (rows.length || empty ? `<section><h3>${name}</h3><div class="lib-list">${rows.map(row).join('') || `<p class="lib-empty">${empty}</p>`}</div></section>` : '');
    return `<div class="lib-now">${picture(rackWs())}<span class="lib-text"><small>On the rack now</small><b>${esc(cur.title)}</b><small>${esc(saying(rackWs()))}</small></span><p>${says}</p><div class="lib-acts">${acts}</div></div>` +
      `<div class="lib-acts lib-tools">${button('new', '+ New workspace')}${button('share', 'Share &amp; backup')}${ELSEWHERE ? '' : button('setup', 'Set up for students') + button('shelf', '📚 Teacher Library')}</div>` +
      (lib[SANDBOX] && cur.id !== SANDBOX ? group('Sandbox', [lib[SANDBOX]]) : '') +
      Object.keys(books).sort().map(b => group('📚 ' + esc(b), books[b])).join('') +
      group('Shared with you', shared) +
      group('My workspaces', own, 'Nothing here yet. <b>Save workspace…</b> keeps everything on the rack under a name: every drum’s rhythm, the instruments, the tempo and the time signature.');
  }
  function row(rec) {
    if (sure === rec.id) return `<div class="lib-row is-sure"><span class="lib-text"><b>Delete “${esc(rec.title)}”?</b><small>This cannot be undone.</small></span><span class="lib-acts">${button('delete-yes', 'Delete', 'is-danger', ` data-id="${esc(rec.id)}"`)}${button('delete-no', 'Keep it')}</span></div>`;
    const here = rec.id === cur.id, own = rec.id !== SANDBOX && !rec.received, id = ` data-id="${esc(rec.id)}"`;
    const back = here && unsaved();                              // changed on the rack, not in here: this one can be opened again, as it was saved
    if (back && sure === 'reopen') return `<div class="lib-row is-sure"><span class="lib-text"><b>Reopen “${esc(rec.title)}” as it ${own ? 'was saved' : 'came'}?</b><small>The changes on the rack will be lost.</small></span><span class="lib-acts">${button('reopen-yes', 'Reopen', 'is-main')}${button('delete-no', 'Keep my changes')}</span></div>`;
    return `<div class="lib-row${here ? ' is-here' : ''}">${picture(rec.ws)}<span class="lib-text"><b>${esc(rec.title)}</b><small>${esc(saying(rec.ws))}</small></span><span class="lib-acts">` +
      (back ? button('reopen-ask', 'Reopen', 'is-main') : here ? '<span class="lib-here">On the rack</span>' : button('open', 'Open', 'is-main', id)) +
      (own ? button('rename', 'Rename', '', id) + button('download', 'Download', '', id) : '') +
      (rec.id !== SANDBOX && !rec.book ? button('delete', '✕', 'is-x', `${id} title="Delete" aria-label="Delete ${esc(rec.title)}"`) : '') + '</span></div>';
  }

  /* ---- a name ---- */
  function askName(o) { asking = Object.assign({ from: page }, o); go('name'); const x = $('lib-name'); x.focus(); x.select(); }
  const namePage = () => `<form class="lib-name" id="lib-form"><input class="lib-input" id="lib-name" type="text" maxlength="60" autocomplete="off" value="${esc(asking.value || '')}" placeholder="A name" aria-label="Name">` +
    (asking.note ? `<p class="lib-says">${asking.note}</p>` : '') + `<div class="lib-acts lib-end">${button('prev', 'Cancel')}<button class="pill is-main" type="submit">${asking.ok}</button></div></form>`;
  function askSaveAs() {
    const other = cur.mode === 'shared' || cur.mode === 'visiting';
    askName({ head: other ? 'Save my copy' : cur.mode === 'sandbox' ? 'Save workspace' : 'Save as', ok: 'Save',
      value: other ? cleanTitle(cur.title.slice(0, 48) + ' (my copy)') : cur.mode === 'sandbox' ? freeTitle(loadLib(), 'My beat') : freeTitle(loadLib(), cur.title),
      done: (t) => { if (saveAs(t)) afterwards(); } });
  }

  /* ---- something else is about to go on the rack ---- */
  let next = null;
  function leaving(fn) {
    if (!unsaved()) { fn(); return; }
    next = fn;
    go('leave');
  }
  const leavePage = () => `<p class="lib-says">You changed <b>“${esc(cur.title)}”</b>, and the changes are not saved.</p><div class="lib-acts">` +
    (cur.mode === 'own' ? button('leave-save', 'Save them', 'is-main') : button('leave-copy', 'Save my copy', 'is-main')) + button('leave-drop', 'Let them go') + button('prev', 'Cancel') + '</div>';

  // Auto-save comes on over changes made while it was off
  const keepPage = () => `<p class="lib-says">You changed <b>“${esc(cur.title)}”</b> while it was not saving. What should happen to those changes?</p><div class="lib-acts">` +
    button('keep-save', 'Save them', 'is-main') + button('keep-drop', 'Let them go') + button('prev', 'Cancel') + '</div>';

  /* ---- sharing, and files ---- */
  const linkRow = () => (link || linkSays ? `<div class="lib-link">${link ? `<input class="lib-input" id="lib-link" type="text" readonly value="${esc(link)}" aria-label="The link">${button('copy', 'Copy')}` : ''}<p class="lib-says" role="status">${linkSays}</p></div>` : '');
  function giveLink(promise, says) {
    const run = ++linkRun;
    copyLater(promise).then(ok => promise.then(url => {
      if (run !== linkRun) return;
      link = url;
      linkSays = `${ok ? 'Copied. ' : 'Copy the link above. '}${says}`;
      render();
      const x = $('lib-link');
      if (x) x.scrollIntoView({ block: 'nearest' });
    })).catch(() => { if (run === linkRun) { linkSays = 'The link could not be made. Try again.'; render(); } });
  }
  const ownList = () => Object.values(loadLib()).filter(r => r.id !== SANDBOX && !r.received && !isLesson(r.id));
  let shareName = '';
  function sharePage() {
    const n = ownList().length;
    return '<section><h3>A link to what is on the rack</h3>' +
      note('share', 'Whoever opens it gets this workspace in their own Library, as it is now. They cannot change yours, and can save their own copy. To choose what students can change, use <b>Set up for students</b>.') +
      (cur.mode === 'sandbox' ? `<input class="lib-input" id="share-name" type="text" maxlength="60" placeholder="A name for it" value="${esc(shareName)}" aria-label="A name for it">` : '') +
      `<div class="lib-acts">${button('make-link', `Create a link to “${esc(cur.mode === 'sandbox' ? cleanTitle(shareName) || 'Drum beat' : cur.title)}”`, 'is-main')}</div>${linkRow()}</section>` +
      '<section><h3>Files</h3>' + note('files', 'Your workspaces live in this browser. A file keeps them safe, or takes them to another computer.') +
      `<div class="lib-acts">${button('download-now', 'Download this workspace')}${button('download-all', `Download all my workspaces (${n})`, '', n ? '' : ' disabled')}${button('upload', 'Open a file…')}</div></section>`;
  }
  function download(recs, name) {
    const items = recs.map(r => Object.assign(EVM.toEnvelope(r, { app: APP, kind: KIND }), { received: false }));    // (received: false = it opens as your own)
    const json = items.length === 1 ? items[0] : { format: 'evm-bundle', formatVersion: 1, app: APP, title: name, savedAt: new Date().toISOString(), items };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(json, null, 1)], { type: 'application/json' }));
    a.download = (name.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Drum workspace') + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(`Downloaded ${a.download}`);
  }
  const filePick = document.createElement('input');
  filePick.type = 'file';
  filePick.accept = '.json,application/json';
  filePick.hidden = true;
  document.body.appendChild(filePick);
  filePick.addEventListener('change', async () => {
    const f = filePick.files[0];
    filePick.value = '';
    if (!f) return;
    let json = null;
    try { json = JSON.parse(await f.text()); } catch (e) { toast('That file could not be read'); return; }
    takeFile(json);
  });
  function takeFile(json) {
    const recs = EVM.readItems(json, { app: APP, looksLike: r => Boolean(r.ws) }).filter(r => r && r.ws && typeof r.ws === 'object');
    if (!recs.length) { toast('There are no drum workspaces in that file'); return; }
    const lib = loadLib(), n = { added: 0, updated: 0, here: 0 };
    let last = null;
    recs.slice(0, 500).forEach(r => {
      const mine = lib[r.id] && !reserved(r.id) && !lib[r.id].received ? lib[r.id] : null;
      const got = EVM.file(lib, Object.assign({ received: r.received, updatedAt: +r.updatedAt || undefined }, cleanRecord(Object.assign({}, r, { id: reserved(r.id) ? null : r.id, book: null }))), { key: keyOf, reserved, newId });
      // a newer version of one of yours takes its place; yours, if it was different, stays beside it
      if (got.action === 'updated' && mine && keyOf(mine) !== keyOf(got.record)) fileCopy(lib, cleanTitle(mine.title.slice(0, 48) + ' (before)'), mine.ws);
      n[got.action === 'added' ? 'added' : got.action === 'updated' ? 'updated' : 'here']++;
      last = got;
    });
    if (!saveLib(lib)) { toast(FULL); return; }
    if (last.action === 'updated' && last.id === cur.id && !changedSince()) openRecord(lib[last.id]);
    go('home');
    toast(recs.length === 1 ? (last.action === 'added' ? `“${last.record.title}” is in your Library` : last.action === 'updated' ? `“${last.record.title}” is now the newest version` : `“${last.record.title}” was here already`)
      : [n.added ? `${plural(n.added, 'workspace')} added` : '', n.updated ? `${n.updated} updated` : '', n.here ? `${n.here} here already` : ''].filter(Boolean).join(', '));
  }

  /* ---- a lesson's page, for the student ---- */
  let workName = '';
  function lessonPage() {
    const lib = loadLib(), p = lesson.policy, many = lesson.ids.length > 1;
    return `<div class="lib-now">${picture(rackWs())}<span class="lib-text"><small>Lesson</small><b>${esc(lesson.title)}</b><small>${esc(p.note || TASK_SAYS[p.task])}</small></span><p>Your work is kept on this computer. Open the lesson again to carry on.</p></div>` +
      (many ? `<section><h3>Beats in this lesson</h3><div class="lib-list">${lesson.ids.map(id => lib[id]).filter(Boolean).map(r => `<div class="lib-row${r.id === cur.id ? ' is-here' : ''}">${picture(r.ws)}<span class="lib-text"><b>${esc(r.title)}</b><small>${esc(saying(r.ws))}</small></span><span class="lib-acts">${r.id === cur.id ? '<span class="lib-here">On the rack</span>' : button('exercise', 'Open', 'is-main', ` data-id="${esc(r.id)}"`)}</span></div>`).join('')}</div></section>` : '') +
      `<section><h3>Send my work</h3><input class="lib-input" id="work-name" type="text" maxlength="40" placeholder="Your first name" value="${esc(workName)}" aria-label="Your first name"><div class="lib-acts">${button('send-work', 'Create a link to my work', 'is-main')}</div>${linkRow()}</section>` +
      `<div class="lib-acts lib-end">${sure === 'again' ? `<span class="lib-says">Take away your changes to “${esc(cur.title)}”?</span>${button('again-yes', 'Yes, start again', 'is-danger')}${button('delete-no', 'Keep my work')}` : button('again', 'Start again')}${window.top === window ? button('leave-lesson', 'Leave the lesson') : ''}</div>`;
  }

  /* ══ THE TEACHER LIBRARY (lib/evm-shelf.js) ══════════════════════════════ */
  function startShelf() {
    if (!window.EVMShelf) return;
    const disabled = PREVIEW || ELSEWHERE || Boolean(lesson);
    EVMShelf.init({
      app: APP, disabled, words: 'workspaces', load: loadLib, save: saveLib, key: keyOf,
      incoming: (rec) => (rec && rec.ws ? cleanRecord(rec) : null),
      changed() {
        const rec = loadLib()[cur.id];
        if (cur.mode === 'shared' && !rec) openById(SANDBOX);                                    // its book went back
        else if (cur.mode === 'shared' && !changedSince() && keyOf(rec) !== cur.baseKey) openRecord(rec);      // a newer one came
        if (isOpen()) render();
      },
      openSong(id) { document.querySelector('.evm-shelf').classList.remove('show'); leaving(() => { openById(id); closeLibrary(); }); }
    });
    if (!disabled) EVMShelf.sync().catch(() => {});
  }

  /* ══ WHAT THE BUTTONS DO ═════════════════════════════════════════════════ */
  const DO = {
    close: closeLibrary,
    prev() { if (straight) { closeLibrary(); return; } go(page === 'name' && asking.from !== 'name' ? asking.from : 'home'); },
    fold(b) { const k = 'vdr_fold_' + b.dataset.id; writeStore(k, readStore(k) === '1' ? '0' : '1'); render(); },
    open: (b) => leaving(() => { openById(b.dataset.id); closeLibrary(); toast(`Opened “${cur.title}”`); }),
    save() { if (save(true)) { settled(); toast(`Saved “${cur.title}”`); } },
    auto: () => setAuto(!cur.auto),
    'keep-save': saveAndKeep,
    'keep-drop': dropAndKeep,
    reopen() { openById(cur.id); toast(`“${cur.title}” is back as it was saved`); },
    'reopen-ask'() { sure = 'reopen'; render(); },
    'reopen-yes'() { DO.reopen(); closeLibrary(); },
    'save-as': askSaveAs,
    new: () => leaving(() => askName({ head: 'New workspace', ok: 'Make it', from: 'home', value: freeTitle(loadLib(), 'New beat'), note: 'The same drums, tempo and time signature as now, with no rhythms yet.', done: (t) => { makeNew(t); closeLibrary(); } })),
    rename(b) { const rec = loadLib()[b.dataset.id]; if (rec) askName({ head: 'Rename', ok: 'Rename', value: rec.title, done: (t) => { rename(rec.id, t); go('home'); } }); },
    delete(b) { sure = b.dataset.id; render(); },
    'delete-no'() { sure = null; render(); },
    'delete-yes'(b) { sure = null; remove(b.dataset.id); render(); },
    download(b) { save(); const rec = loadLib()[b.dataset.id]; if (rec) download([rec], rec.title); },
    'download-all'() { save(); download(ownList(), 'My drum workspaces'); },
    'download-now'() {
      const now = Date.now(), title = cur.mode === 'sandbox' ? cleanTitle(shareName) || 'Drum beat' : cur.title, rec = cur.mode === 'own' && !changedSince() ? loadLib()[cur.id] : null;
      download([rec || { id: newId(), title, createdAt: now, updatedAt: now, isCustom: true, ws: rackWs() }], title);
    },
    upload: () => filePick.click(),
    share: () => go('share'),
    'make-link'() { const t = cur.mode === 'sandbox' ? cleanTitle(shareName) || 'Drum beat' : cur.title; giveLink(workspaceLink(t), `Whoever opens it gets “${esc(t)}”.`); },
    copy() { copyLater(Promise.resolve(link)).then(ok => { linkSays = ok ? 'Copied.' : 'Copy the link above.'; render(); }); },
    setup() { draft = draft || freshDraft(); go('setup'); },
    preview() { const p = lessonFromDraft(); if (p) startPreview(p); },
    'leave-preview': leavePreview,
    'make-lesson'() {
      const p = lessonFromDraft();
      if (!p) return;
      const promise = pack(Object.assign({}, p, { workspaces: p.workspaces.map(x => ({ title: x.title, w: wire(x.ws) })) })).then(packed => {
        const url = urlFor('lesson', packed);
        writeJSON(K.MADE, [{ title: p.title, task: p.policy.task, at: Date.now(), link: url }].concat(madeList()).slice(0, 40));
        return url;
      });
      giveLink(promise, 'Paste it into the Classroom, Schoology, an email or a page.');
    },
    'made-copy'(b) { const m = madeList()[+b.dataset.n]; if (m) copyLater(Promise.resolve(m.link)).then(ok => toast(ok ? `Copied the link to “${m.title}”` : 'The link could not be copied')); },
    'made-drop'(b) { const list = madeList(); list.splice(+b.dataset.n, 1); writeJSON(K.MADE, list); render(); },
    shelf: () => { if (window.EVMShelf) EVMShelf.openSheet(); },
    'leave-save'() { if (save(true)) { const fn = next; next = null; fn(); } },
    'leave-copy'() { const lib = loadLib(), rec = fileCopy(lib, cleanTitle(cur.title.slice(0, 48) + ' (my copy)'), rackWs(), cur.id); if (!saveLib(lib)) { toast(FULL); return; } cur.baseKey = rackKey(); const fn = next; next = null; fn(); toast(`Your changes are kept as “${rec.title}”`); },
    'leave-drop'() { cur.baseKey = rackKey(); const fn = next; next = null; fn(); },
    exercise(b) { openExercise(b.dataset.id); closeLibrary(); },
    again() { if (!isOpen()) openLibrary('lesson'); sure = 'again'; render(); const x = box.querySelector('[data-lib="again-yes"]'); if (x) x.scrollIntoView({ block: 'nearest' }); },
    'again-yes'() { sure = null; startAgain([cur.id]); closeLibrary(); toast(`“${cur.title}” is back as it came`); },
    'send-work': () => giveLink(workLink(cleanTitle(workName).slice(0, 40)).then(w => w.link), 'Send it to your teacher.'),
    'leave-lesson': leaveLesson
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lib]');
    if (b) { DO[b.dataset.lib](b); return; }
    const c = e.target.closest('.lib-win [data-set]');
    if (c) { setChoice(c.dataset.set, c.dataset.v); render(); return; }
    if (e.target === box) closeLibrary();
  });
  box.addEventListener('submit', (e) => { e.preventDefault(); const t = cleanTitle($('lib-name').value); if (t) asking.done(t); });
  box.addEventListener('input', (e) => {
    const x = e.target;
    if (x.id === 'share-name') { shareName = x.value; newLink(); const b = box.querySelector('[data-lib="make-link"]'), old = box.querySelector('.lib-link'); b.textContent = `Create a link to “${cleanTitle(shareName) || 'Drum beat'}”`; if (old) old.remove(); }
    else if (x.id === 'work-name') workName = x.value;
    else if (x.id === 'su-title') { draft.title = x.value; dropLinkRow(); }
    else if (x.id === 'su-note') { draft.policy.note = x.value.slice(0, 160); dropLinkRow(); }
  });
  const dropLinkRow = () => { newLink(); const old = box.querySelector('.lib-link'); if (old) old.remove(); };
  box.addEventListener('change', (e) => {
    const x = e.target, t = draft && draft.policy.tempo;
    if (x.dataset.pick) { draft.picks = pickList().map(r => r.id).filter(id => (id === x.dataset.pick ? x.checked : draft.picks.includes(id))); newLink(); render(); }
    else if (x.id === 'su-min' || x.id === 'su-max') {
      const a = clamp(Math.round(+$('su-min').value) || 40, 40, 240), b = clamp(Math.round(+$('su-max').value) || 240, 40, 240);
      t.min = Math.min(a, b); t.max = Math.max(a, b);
      if (t.min === 40 && t.max === 240) t.max = 239;            // (still "between")
      newLink(); render();
    }
  });
  // Escape puts the window away, and leaves the beat playing
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !isOpen() || document.querySelector('.evm-shelf.show')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (page === 'home' || page === 'lesson') closeLibrary(); else DO.prev();
  }, true);
  $('library-btn').addEventListener('click', () => openLibrary());

  /* ══ THE CLASSROOM ═══════════════════════════════════════════════════════ */
  if (PREVIEW) {
    window.DrumRackPreview = {
      version: 1,
      async openLink(url) {
        try {
          const got = linkIn(new URL(url, location.href)), data = got && await unpack(got.value), ws = wsFrom(data);
          if (!ws) return { ok: false };
          const title = cleanTitle(data.title) || 'Work';
          openRecord({ id: 'visiting', title, ws }, { mode: 'visiting' });
          return { ok: true, title };
        } catch (e) { return { ok: false }; }
      },
      stop() { letGo(); stop(); }
    };
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || card || playing) return;
      try { if (window.parent.ClassroomViewer) window.parent.ClassroomViewer.back(); } catch (err) {}
    });
  } else {
    window.VirtualDrumRackWork = {
      version: 1,
      current: () => ({ title: cur.mode === 'sandbox' ? '' : cur.title }),
      link: (opts) => workLink(cleanTitle(opts && opts.name).slice(0, 40)),
      startOver() { if (!lesson) return null; const n = startAgain(lesson.ids); return { ok: n > 0, count: n }; }
    };
  }

  /* ══ START ═══════════════════════════════════════════════════════════════ */
  (async function start() {
    document.documentElement.classList.add('has-library');
    if (PREVIEW) {
      keepRack = false;
      document.documentElement.classList.add('no-library');
      cur.baseKey = rackKey();
      return;
    }
    // the rack is as it was left: which workspace is that?
    const lib = loadLib(), was = savedRack && savedRack.open;
    const rec = was && was.id !== SANDBOX && !isLesson(was.id) && lib[was.id];
    if (rec) {
      openRecord(rec, { asIs: true, changed: true, fresh: was.auto === true });
      cur.at = Number(was.at) || cur.at;
    } else if (was && was.id !== SANDBOX && lib[SANDBOX]) {
      openRecord(lib[SANDBOX]);                                    // it was deleted in another tab
    } else {
      openRecord(lib[SANDBOX] || makeSandbox(lib, rackWs()), { asIs: true, changed: true });       // (before the Library: the beat that was here is the Sandbox)
      save();
    }
    settled();
    const got = linkIn(new URL(location.href));
    if (got) {
      const data = await unpack(got.value);
      if (!data || typeof data !== 'object') { toast('That link could not be read. It may have been cut short: ask for it again.'); cleanAddress(); }
      else if (got.kind === 'lesson') { if (!openLesson(data)) cleanAddress(); }
      else { arrive(data); cleanAddress(); }
    } else if (location.hash === '#in-lesson' && !resumeLesson()) cleanAddress();
    startShelf();
  })();
  window.addEventListener('hashchange', () => { if (linkIn(new URL(location.href))) { save(); writeRack(); location.reload(); } });
})();
