/* The Classroom Inbox: what students sent with "Send to Mr. Walby".
   Opens with the inbox password (a secret on the mailbox; set with `npx wrangler secret put INBOX_PASSWORD` in
   Claude Apps/classroom-mailbox). "Remember on this computer" keeps it in localStorage, otherwise only for this tab. */
(function () {
  'use strict';
  const C = window.Classroom, esc = C.esc, $ = s => document.querySelector(s);
  const PW_KEY = 'classroom_inbox_pw_v1';
  let pw = '', items = [], filter = 'all';

  const readPw = () => { try { return localStorage.getItem(PW_KEY) || sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } };
  const forgetPw = () => { try { localStorage.removeItem(PW_KEY); sessionStorage.removeItem(PW_KEY); } catch (e) { /* fine */ } };
  const when = iso => {
    const d = new Date(iso);
    const today = new Date().toDateString() === d.toDateString();
    return (today ? 'Today' : d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }))
      + ' ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  };

  /* ---------- CLASSES (2026-12-01, the user: "I want the All, 5th, 6th grade categories, no test category anymore.
     On the far right of this, I want an edit button that when toggled on, will allow the teacher to create more
     categories. The core categories — those that go to the classrooms and all — cannot be deleted, but the custom
     categories can be added and deleted. … When the box is checked, give the option to move the name to one of the
     custom categories. When this happens, change the color for that message to the color chosen for that category
     (allow the user to change all the colors of custom and core categories). The name will remain in the 6th grade
     and all categories … That list, too will show their message. … lets call these categories 'Classes'") ----------
     The tabs: All, the Classroom's classes (lessons.json: the class boxes students tap — made on the teacher page,
     never deleted here; a message from a class that isn't one any more, e.g. a test, is in All only), then the
     teacher's own classes. ✎ Edit, at the far right: add, rename and delete the teacher's own classes, and pick any
     class's colour (for the Inbox only: the class boxes students see keep the teacher page's colours).
     Tick messages → Move to <class>: that puts each STUDENT in the class (their first name + the class they sent
     from), so the rest of what they sent, and what they send later, is there too. A message is always in All and in
     the class it came from; once its student is in one of the teacher's classes it is in that one as well, in its
     colour. (Two students with the same first name in one grade count as one.)
     2026-12-07: a student is a BIN now (below): one computer, whatever name is typed. Moving a message moves its bin.
     Kept in the mailbox (PUT /prefs; GET /inbox hands it back), so the classes follow the teacher to any computer,
     and in this browser (drawn at once; and kept here if the mailbox can't keep them yet). The newer copy wins. */
  const PREFS_KEY = 'classroom_inbox_classes_v1';
  const PALETTE = C.COLORS.concat([      // the Classroom's six, and four more: a grade may have several classes
    { id: 'red',    main: '#dc2626', soft: '#fee2e2', ink: '#7f1d1d' },
    { id: 'amber',  main: '#d97706', soft: '#fef3c7', ink: '#78350f' },
    { id: 'indigo', main: '#4f46e5', soft: '#e0e7ff', ink: '#312e81' },
    { id: 'slate',  main: '#475569', soft: '#e2e8f0', ink: '#1e293b' },
  ]);
  const COLOR_WORD = { teal: 'Teal', purple: 'Purple', orange: 'Orange', blue: 'Blue', pink: 'Pink', green: 'Green',
    red: 'Red', amber: 'Gold', indigo: 'Indigo', slate: 'Grey' };
  const paint = id => { const c = PALETTE.find(x => x.id === id) || C.color(id); return `--main:${c.main};--soft:${c.soft};--ink:${c.ink}`; };
  const isColor = id => PALETTE.some(x => x.id === id);

  const blankPrefs = () => ({ v: 2, at: 0, classes: [], colors: {}, students: {}, bins: [], pins: {}, hide: {} });
  const BIN_ID = /^[A-HJ-NP-Z2-9]{5}$/, MESSAGE_ID = /^[0-9]{13}-[0-9a-f]{8}$/;
  const cleanName = n => String(n || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  function tidyPrefs(p) {
    const out = blankPrefs();
    if (!p || typeof p !== 'object') return out;
    out.at = Number(p.at) || 0;
    (Array.isArray(p.classes) ? p.classes : []).slice(0, 60).forEach(k => {
      if (!k || typeof k.id !== 'string' || !/^own_[a-z0-9]{1,24}$/.test(k.id) || out.classes.some(x => x.id === k.id)) return;
      const name = String(k.name || '').trim().slice(0, 40);
      // GRADES (below): the grade the teacher set for the class ('mixed', or a Classroom class's id); none = guessed
      const grade = typeof k.grade === 'string' && /^[A-Za-z0-9_-]{1,30}$/.test(k.grade) ? k.grade : '';
      if (name) out.classes.push(Object.assign({ id: k.id, name, color: isColor(k.color) ? k.color : 'blue' }, grade ? { grade } : {}));
    });
    if (p.colors && typeof p.colors === 'object') Object.keys(p.colors).forEach(id => { if (isColor(p.colors[id])) out.colors[id] = p.colors[id]; });
    if (p.students && typeof p.students === 'object') Object.keys(p.students).forEach(key => {
      if (out.classes.some(k => k.id === p.students[key])) out.students[key] = p.students[key];
    });
    // BINS (below): one computer is in one bin; a class deleted leaves its bins in no class
    const seen = new Set();
    (Array.isArray(p.bins) ? p.bins : []).slice(0, 600).forEach(b => {
      if (!b || typeof b.id !== 'string' || !BIN_ID.test(b.id) || out.bins.some(x => x.id === b.id)) return;
      const name = cleanName(b.name);
      if (!name) return;
      const devs = (Array.isArray(b.devs) ? b.devs : []).filter(d => typeof d === 'string' && /^[0-9a-f]{16}$/.test(d) && !seen.has(d) && seen.add(d));
      const bin = { id: b.id, name, named: !!b.named, first: cleanName(b.first) || name, from: typeof b.from === 'string' ? b.from.slice(0, 30) : '',
        cls: out.classes.some(k => k.id === b.cls) ? b.cls : '', grade: typeof b.grade === 'string' ? b.grade.slice(0, 20) : '',
        devs: devs.slice(0, 100), at: Number(b.at) || 0 };
      // MERGE (below): work dragged in from another bin keeps its name there: a computer or a message id → that name
      if (b.by && typeof b.by === 'object') Object.keys(b.by).slice(0, 500).forEach(k => {
        const n = cleanName(b.by[k]);
        if (n && (/^[0-9a-f]{16}$/.test(k) || MESSAGE_ID.test(k))) (bin.by = bin.by || {})[k] = n;
      });
      out.bins.push(bin);
    });
    if (p.pins && typeof p.pins === 'object') Object.keys(p.pins).forEach(id => {
      if (MESSAGE_ID.test(id) && out.bins.some(b => b.id === p.pins[id])) out.pins[id] = p.pins[id];
    });
    // BOARDS' ✎ Edit (below): '<message id>|<assignment id>' → when it was taken off; a year at most
    if (p.hide && typeof p.hide === 'object') Object.keys(p.hide).slice(0, 3000).forEach(k => {
      const [id, aid] = k.split('|'), at = Number(p.hide[k]) || 0;
      if (MESSAGE_ID.test(id) && /^[a-z0-9]{1,40}$/.test(aid || '') && at > Date.now() - 366 * 86400000) out.hide[k] = at;
    });
    return out;
  }
  let devIndex = new Map();     // BINS: a computer → its bin (indexBins)
  let prefs = (() => { try { return tidyPrefs(JSON.parse(localStorage.getItem(PREFS_KEY) || 'null')); } catch (e) { return blankPrefs(); } })();
  let core = [];               // the Classroom's classes, [{ id, name, color }], from lessons.json
  let mailboxKeeps = null;     // the mailbox keeps the classes: true, false (an older mailbox), null (not known yet)
  let editing = false, loaded = false, saveTimer = 0;
  let pushedAt = 0;            // KV QUOTA: the newest classes the mailbox said it kept (a stale answer doesn't send them again)
  const picked = new Set();    // the ticked messages (always ones in the tab showing: a new tab unticks them)
  // ▾ Expand all (2026-12-07, the user: "Expand all next to the edit button"): one button, kept just before ✎ Edit in
  // the class tabs (drawTabs) and, on a bin's page (no tabs there), at the end of the bin's tools (render)
  const expandBtn = $('#expand');

  const keepHere = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) { /* fine */ } };
  function savePrefs() {
    indexBins();
    prefs.at = Date.now();
    keepHere();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(pushPrefs, 400);
  }
  async function pushPrefs() {
    clearTimeout(saveTimer); saveTimer = 0;
    if (!pw || mailboxKeeps === false) return;
    const at = prefs.at;
    const r = await C.mailbox('/prefs', { method: 'PUT', password: pw, body: { prefs } });
    if (r.status === 404 || r.status === 405) mailboxKeeps = false;
    else if (r.ok) { mailboxKeeps = true; pushedAt = Math.max(pushedAt, at); }
    drawSaved(r.ok || mailboxKeeps === false ? '' : 'Couldn’t reach the mailbox just now: kept on this computer, and sent with your next change.');
  }
  // what the mailbox keeps, from GET /inbox. The newer copy wins; this browser's newer copy is sent up. → changed here?
  function adoptPrefs(body) {
    if (!body || !('prefs' in body)) { mailboxKeeps = false; return false; }
    mailboxKeeps = true;
    const theirs = body.prefs ? tidyPrefs(body.prefs) : null;
    if (theirs && theirs.at > prefs.at) { prefs = theirs; keepHere(); indexBins(); return true; }
    // made before the mailbox could keep them (or not sent yet); not again just because KV answered with an older copy
    // for a minute after a save (each save is one of the mailbox's 1,000 writes a day)
    if (prefs.at > (theirs ? theirs.at : 0) && prefs.at > pushedAt && !saveTimer) pushPrefs();
    return false;
  }

  // the Classroom's classes, sorted by name (5th Grade, 6th Grade); the Inbox still works without them
  C.loadPublished().then(d => {
    published = d; findBoards();                     // BOARDS (below): the Melody Reader assignments in the lessons
    core = (d.classes || []).map(k => ({ id: k.id, name: k.name, color: k.color }))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    if (loaded) render();
    const bar = viewer.querySelector('.player'), m = viewing && known(viewing);
    if (bar && m) bar.setAttribute('style', paint(colorOf(m) || 'blue'));
  }).catch(() => { /* All and the teacher's own classes */ });

  const normName = n => String(n || '').trim().replace(/\s+/g, ' ').toLowerCase();
  const studentKey = m => (m.classId || m.className || '') + '|' + normName(m.name);
  const coreOf = m => core.find(k => k.id === m.classId) || (m.className && core.find(k => k.name === m.className)) || null;
  // the teacher's class a message is in: its bin's (BINS); a message no bin has yet, its student's (the first Classes)
  const ownOf = m => { const b = binOf(m), id = b ? b.cls : prefs.students[studentKey(m)]; return (id && prefs.classes.find(k => k.id === id)) || null; };
  const coreColor = k => prefs.colors[k.id] || k.color;
  const colorOf = m => { const own = ownOf(m); if (own) return own.color; const k = coreOf(m); return k ? coreColor(k) : null; };
  const inTab = (m, id) => id === 'all' || (coreOf(m) || {}).id === id || (ownOf(m) || {}).id === id;
  const tabIds = () => ['all'].concat(core.map(k => k.id), prefs.classes.map(k => k.id));

  function drawTabs() {
    // CLASS BOARDS: on the Boards, a tab's number is its students on the board (on #/boards, on any of them)
    const onBoards = isBoards() ? boardTabCounter() : null;
    // ONE THING, SENT AGAIN: in Messages, the lines (a student's sends of one thing count once)
    const count = id => mode === 'bins' ? binsIn(id).length : onBoards ? onBoards(id) : groupsOf(items.filter(m => inTab(m, id))).length;
    const tab = (id, name, color, own) => `<button class="drawer-tab class-tab${filter === id ? ' on' : ''}${own ? ' own' : ''}" data-filter="${esc(id)}"
        type="button" style="${paint(color || 'slate')}">${color ? '<i class="tab-dot" aria-hidden="true"></i>' : ''}${esc(name)}<span class="tab-n">${count(id)}</span></button>`;
    $('#filters').hidden = mode === 'bin';
    // the boards have their own ✎ Edit (take an entry off), so the classes' one stays on Messages and Bins
    $('#filters').innerHTML = tab('all', 'All', null)
      + core.map(k => tab(k.id, k.name, coreColor(k))).join('')
      + prefs.classes.map(k => tab(k.id, k.name, k.color, true)).join('')
      + (onBoards ? '' : `<button class="btn small classes-edit${editing ? ' on' : ''}" id="classes-edit" type="button" aria-pressed="${editing}" aria-controls="classes"
          title="${editing ? 'Finished with the classes' : 'Add classes of your own, delete them, pick colours and grades'}">${editing ? '✓ Done' : '✎ Edit'}</button>`);
    $('#filters').insertBefore(expandBtn, $('#classes-edit'));
  }

  function drawClasses() {
    const box = $('#classes');
    if (isBoards()) editing = false;                    // CLASS BOARDS: the classes' ✎ Edit isn't on the boards
    box.hidden = !editing;
    if (!editing) { box.innerHTML = ''; return; }
    const dots = (id, now) => `<span class="dots" role="group" aria-label="Colour">${PALETTE.map(c =>
      `<button type="button" class="dot${c.id === now ? ' on' : ''}" data-color="${c.id}" data-for="${esc(id)}" style="background:${c.main}"
        title="${COLOR_WORD[c.id]}" aria-label="${COLOR_WORD[c.id]}" aria-pressed="${c.id === now}"></button>`).join('')}</span>`;
    // GRADES: the grade each of the teacher's classes counts in (the boards' grade tabs, the Bins'); first, the guess
    const counts = gradeCounts();
    const guessWords = k => { const x = guessOf(counts.get(k.id)); return x === 'mixed' ? 'Mixed (from its students)' : x ? gradeName(x) + ' (from its students)' : 'From its students'; };
    const grade = k => core.length ? `<label class="cp-grade" title="The grade this class counts in, on the boards and in the grade tabs of the Bins">Grade
        <select class="field" data-grade-for="${esc(k.id)}"><option value="">${esc(guessWords(k))}</option>
          ${core.map(c => `<option value="${esc(c.id)}"${k.grade === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}
          <option value="mixed"${k.grade === 'mixed' ? ' selected' : ''}>Mixed: each student’s own grade</option></select></label>` : '';
    box.innerHTML = `<div class="cp-head"><b>Classes</b><span class="fine">Your own classes can be added and deleted.
        The Classroom's classes come from the teacher page and stay. Colours here are for the Inbox only.</span></div>
      ${core.map(k => `<div class="cp-row" style="${paint(coreColor(k))}"><span class="cp-name">${esc(k.name)}</span>${dots(k.id, coreColor(k))}
        <span class="cp-core" title="Made on the teacher page; it can't be deleted here">🔒 From the Classroom</span></div>`).join('')}
      ${prefs.classes.map(k => `<div class="cp-row own" style="${paint(k.color)}">
        <input class="field cp-rename" data-rename="${esc(k.id)}" value="${esc(k.name)}" maxlength="40" aria-label="Class name" title="Type to rename">
        ${dots(k.id, k.color)}${grade(k)}<button type="button" class="btn small danger" data-remove="${esc(k.id)}">🗑 Delete</button></div>`).join('')}
      <form class="cp-add" id="cp-add"><input class="field" name="cls" maxlength="40" placeholder="A new class, e.g. 6th Grade · Monday" aria-label="New class name">
        <button class="btn small primary" type="submit">+ Add class</button></form>
      <p class="fine cp-saved" role="status"></p>`;
    drawSaved();
  }
  function drawSaved(problem) {
    const el = document.querySelector('.cp-saved');
    if (!el) return;
    el.textContent = problem || (mailboxKeeps === true ? '✓ Kept in the mailbox: your classes show on any computer you open the Inbox on.'
      : mailboxKeeps === false ? 'Kept on this computer only for now (the mailbox can’t keep classes yet).' : '');
  }

  // the tick-all box; with messages ticked: Move to <each of the teacher's classes> · Take out of their class · ✕
  function drawPicker(shown) {
    const bar = $('#picker');
    bar.hidden = !shown.length || mode === 'bin';
    if (bar.hidden) { bar.innerHTML = ''; return; }
    const n = shown.filter(m => picked.has(m.id)).length, all = n === shown.length;
    const isBins = mode === 'bins';
    let rest;
    if (!n) rest = `<span class="pick-hint">${isBins ? 'Tick bins to put them in a class.' : 'Tick messages to put those students in a class.'}</span>`;
    else if (!prefs.classes.length) rest = `<b class="pick-n">${n} ticked</b><span class="pick-hint">Make a class of your own first:</span>
        <button class="btn small" type="button" data-open-edit>✎ Edit classes</button>`;
    else {
      const anyIn = shown.some(m => picked.has(m.id) && (isBins ? !!m.cls : ownOf(m)));
      rest = `<b class="pick-n">${n} ticked</b><span class="pick-hint">Move to</span>`
        + prefs.classes.map(k => `<button type="button" class="pick-to" data-move="${esc(k.id)}" style="${paint(k.color)}"><i class="tab-dot" aria-hidden="true"></i>${esc(k.name)}</button>`).join('')
        + (anyIn ? '<button type="button" class="btn small" data-move="">Take out of their class</button>' : '')
        + '<button type="button" class="btn small" data-unpick title="Untick them all" aria-label="Untick them all">✕</button>';
    }
    const word = isBins ? 'bin' : 'message';
    bar.innerHTML = `<label class="pick-all" title="${all ? 'Untick' : 'Tick'} every ${word} shown"><input type="checkbox" id="pick-all"${all ? ' checked' : ''}
      aria-label="Tick every ${word} shown"></label>${rest}`;
    $('#pick-all').indeterminate = n > 0 && !all;
  }

  // BINS: ticked messages (or, in Bins, ticked bins) → their bins go into the class (each student once)
  function moveTo(classId) {
    const them = new Map();
    if (mode === 'bins') prefs.bins.forEach(b => { if (picked.has(b.id)) them.set(b.id, b); });
    else items.filter(m => picked.has(m.id)).forEach(m => {
      const b = binOf(m);
      if (b) { if (!them.has(b.id)) them.set(b.id, b); return; }
      const key = studentKey(m);     // no bin yet (it gets one on the next load): the first Classes' way
      if (!them.has(key)) them.set(key, { name: m.name.trim(), key });
    });
    them.forEach(b => {
      if (b.key) { if (classId) prefs.students[b.key] = classId; else delete prefs.students[b.key]; }
      else b.cls = classId || '';
    });
    savePrefs();
    picked.clear();
    render();
    const names = [...them.values()].map(b => b.name), k = prefs.classes.find(x => x.id === classId);
    const said = names.length <= 3 ? names.join(', ').replace(/, ([^,]*)$/, ' and $1') : `${names.slice(0, 2).join(', ')} and ${names.length - 2} more`;
    toast(k ? `${said} ${names.length === 1 ? 'is' : 'are'} in ${k.name} now` : `${said} taken out of their class`);
  }

  /* ---------- BINS (2026-12-07, the user: "In the teacher side, I want to create a series of bins, organized by class
     (not grade), and based on their unique computer IDs and their names. Each bin should have a unique id, and a name
     based on that initial assignment they turned in. … I want power to edit the name- so regardless of what they write
     down as the name, it will go to that particular bin when they turn it in.") ----------
     A bin is one student: { id: 5 letters/digits, name, named (the teacher typed it), first + from (the name on the
     first work in it, and when that was sent), cls (one of the teacher's classes, or ''), grade (the class box it was
     first sent from), devs (the computers it has) }. A web page can't read a computer's own ID, so the student's
     Classroom makes one up and keeps it (student.js BINS); the mailbox keeps a short hash of it on each message (`dev`).
     • Work with a computer goes to the bin that has that computer, whatever name was typed. A computer no bin has yet
       gets a new bin, named from that work (or the name-made bin below, same grade and name, takes the computer).
     • Work sent before computers were known has no computer: it is filed by its name (one bin per grade + first name,
       the way the first Classes grouped students: prefs.pins, message id → bin). When that student's Classroom next
       opens, it links its own earlier sends to its computer (proved with their return tickets), and the bin learns
       the computer. If that bin already has another computer, the work gets a bin of its own (one computer, one bin;
       👥 marks two bins with the same name in a grade, and Join puts two bins together).
     • The teacher renames a bin, puts bins in classes (tick + Move to, or the bin's own Class box), joins two bins
       (a student with two computers, or one who cleared the browser), moves one piece of work to another bin, and
       deletes an empty bin. Kept with the Classes in the mailbox (PUT /prefs), so they are on any computer.
     • A YEAR (2026-12-07, below): a bin keeps its work for a year; the Messages list shows the last 30 days. */
  let mode = 'messages', openBin = null, place = '#/';     // #/ · #/bins · #/b/<bin id>
  // MERGE: the id of the bin that wiggles (Bins page); the drag going on ({ id, card, pid, … }); a drawing put off by it
  let wiggle = null, drag = null, drawLater = false;
  const binById = id => (id && prefs.bins.find(b => b.id === id)) || null;
  function indexBins() { devIndex = new Map(); prefs.bins.forEach(b => b.devs.forEach(d => devIndex.set(d, b))); }
  indexBins();
  const binOf = m => (m.dev && devIndex.get(m.dev)) || binById(prefs.pins[m.id]);
  // MERGE: the name work dragged in from another bin had there ('' = the bin's own student)
  const authorOf = (b, m) => (b && b.by && ((m.dev && b.by[m.dev]) || b.by[m.id])) || '';
  const ownDevs = b => b.devs.filter(d => !(b.by && b.by[d]));        // the computers of the bin's own student
  const who = m => { const b = binOf(m); return b ? authorOf(b, m) || b.name : m.name; };       // the name the teacher sees
  /* A YEAR (2026-12-07, the user: "Can we get the bins to hold the contents longer than 30 days?"): the mailbox keeps
     a message a year now, but the Messages list (POST /inbox) still gets only the last 30 days. Work older than that
     comes to the bins in two steps: GET /kept, a summary of each (who, class, when, what, score, computer: read from
     the list alone, so it costs the mailbox almost nothing), fetched when the Bins are opened (then at most every 10
     minutes, or with ↻ Refresh); and POST /messages, the whole messages (link, message, lesson) of one bin, when that
     bin is opened. Until then an older line shows without its Open button. */
  let older = [], olderAt = 0, olderLoading = null, olderGone = false;
  const full = new Map();                       // older work read whole for a bin: id → message
  const DAY = 86400000, KEEP_DAYS = 365;
  const timeOfId = id => 9999999999999 - Number(String(id).slice(0, 13));
  const known = id => (id && (items.find(x => x.id === id) || full.get(id))) || null;
  // all the work: the list's (30 days) and the older (each newest first). Made again only when one of them changed
  // (every bin card asks); the caller must not change the array it gets
  let work = null, workOf = [];
  function allWork() {
    if (work && workOf[0] === items && workOf[1] === older && workOf[2] === full.size) return work;
    const ids = new Set(items.map(m => m.id));
    work = items.concat(older.filter(o => !ids.has(o.id)).map(o => full.get(o.id) || o));
    workOf = [items, older, full.size];
    return work;
  }
  function loadOlder(force) {
    if (!pw || olderGone || olderLoading || (!force && olderAt && Date.now() - olderAt < 10 * 60000)) return olderLoading;
    const asked = pw;
    olderLoading = C.mailbox('/kept', { password: pw, timeout: 20000 }).then(r => {
      if (pw !== asked) return;
      if (r.status === 404 || r.status === 405) { olderGone = true; return; }    // an older mailbox: nothing past 30 days
      if (!r.ok || !Array.isArray(r.body.older)) return;
      older = r.body.older.filter(o => o && typeof o.id === 'string');
      olderAt = Date.now();
      fileMessages();
      redraw();
    }).finally(() => { olderLoading = null; });
    return olderLoading;
  }
  // a bin opened: its older work, whole
  let readingWhole = false;
  async function readWhole(b) {
    const ids = binItems(b).filter(m => m.summary && !full.has(m.id)).map(m => m.id).slice(0, 100);
    if (!ids.length || readingWhole || !pw) return;
    readingWhole = true;
    let r;
    try { r = await C.mailbox('/messages', { method: 'POST', password: pw, body: { ids } }); } finally { readingWhole = false; }
    if (!r.ok || !Array.isArray(r.body.items)) return;
    const got = new Set();
    r.body.items.forEach(e => {
      if (!e || typeof e.id !== 'string') return;
      const m = Object.assign({}, e);
      m._r = Number(m.r) || 0; delete m.r;
      full.set(m.id, m); got.add(m.id);
    });
    older = older.filter(o => !ids.includes(o.id) || got.has(o.id));      // asked for and not there: deleted
    if (mode === 'bin' && openBin === b.id) redraw();
  }
  // drawn again for older work, unless something is being typed in the list (it shows with the next drawing)
  function redraw() {
    if (!loaded) return;
    const a = document.activeElement;
    if (a && a.closest && a.closest('#list form[data-score-for], #list [data-rename-bin], #list select, #classes input')) return;
    render({ keepPanel: true });
  }
  const binItems = b => allWork().filter(m => binOf(m) === b);                 // newest first
  const byName = (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true });
  function gradeName(id) {
    const k = core.find(x => x.id === id);
    if (k) return k.name;
    const m = allWork().find(x => x.classId === id && x.className);
    return m ? m.className : id || 'No class box';
  }
  const ownName = id => (prefs.classes.find(k => k.id === id) || {}).name || '';
  function binColor(b) {
    const own = b.cls && prefs.classes.find(k => k.id === b.cls);
    if (own) return own.color;
    const k = core.find(x => x.id === b.grade);
    return k ? coreColor(k) : 'slate';
  }
  /* GRADES (2026-12-10, for the CLASS BOARDS below): each of the teacher's classes is in a grade: the Classroom's
     class box (5th Grade, 6th Grade) that two in three or more of its students' bins send from; with no such box its
     students are of mixed grades. ✎ Edit can set it instead (a grade, or Mixed). A student in a class counts in the
     class's grade wherever they sent from (2026-12-10 a second 5th-grade group sent from the 6th Grade box to keep
     its scores apart); a student in no class, or in a mixed one, counts in the grade their bin sends from. The Bins'
     grade tabs and the boards' go by this. */
  const GRADE_SHARE = 2 / 3;
  const isGrade = id => !!id && core.some(k => k.id === id);
  // each of the teacher's classes → how many of its bins send from each grade
  function gradeCounts() {
    const n = new Map();
    prefs.bins.forEach(b => {
      if (!b.cls || !isGrade(b.grade)) return;
      const c = n.get(b.cls) || new Map();
      c.set(b.grade, (c.get(b.grade) || 0) + 1);
      n.set(b.cls, c);
    });
    return n;
  }
  // the grade a class's students make it: '' (no one in it yet), 'mixed', or a class box's id
  function guessOf(c) {
    if (!c) return '';
    let top = '', most = 0, all = 0;
    c.forEach((v, g) => { all += v; if (v > most) { most = v; top = g; } });
    return most / all >= GRADE_SHARE ? top : 'mixed';
  }
  // each of the teacher's classes → its grade (the one set in ✎ Edit, else the guess)
  function classGrades() {
    const n = gradeCounts(), out = new Map();
    prefs.classes.forEach(k => out.set(k.id, k.grade === 'mixed' || isGrade(k.grade) ? k.grade : guessOf(n.get(k.id))));
    return out;
  }
  // the grade a bin counts in (g: classGrades(), made once by a caller asking about many bins)
  function gradeOfBin(b, g) {
    const x = b.cls ? (g || classGrades()).get(b.cls) : '';
    return x && x !== 'mixed' ? x : b.grade;
  }
  // the bins under a tab: All, a grade (GRADES above), one of the teacher's classes
  function binsIn(id) {
    if (id === 'all') return prefs.bins;
    if (isGrade(id)) { const g = classGrades(); return prefs.bins.filter(b => gradeOfBin(b, g) === id); }
    return prefs.bins.filter(b => b.cls === id);
  }
  const twinsOf = b => prefs.bins.filter(x => x !== b && x.grade === b.grade && normName(x.name) === normName(b.name));
  const computers = b => b.devs.length ? `💻 ${b.devs.length === 1 ? '1 computer' : b.devs.length + ' computers'}` : '⏳ Computer not known yet';

  const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';     // no 0/O, 1/I
  function newBinId() {
    let id;
    do id = [...crypto.getRandomValues(new Uint8Array(5))].map(x => LETTERS[x % 32]).join('');
    while (binById(id));
    return id;
  }
  function newBin(m, cls) {
    const own = cls != null ? cls : prefs.students[studentKey(m)];       // the first Classes put this name in a class
    const name = cleanName(m.name) || 'Student';
    const b = { id: newBinId(), name, named: false, first: name, from: m.at || '', cls: own && prefs.classes.some(k => k.id === own) ? own : '',
      grade: m.classId || '', devs: m.dev ? [m.dev] : [], at: Date.now() };
    prefs.bins.push(b);
    if (m.dev) devIndex.set(m.dev, b);
    return b;
  }

  // every message into its bin (after each load) → true when the bins changed (they are saved then)
  function fileMessages() {
    indexBins();
    let changed = false;
    const oldest = allWork().slice().sort((a, b) => String(a.at).localeCompare(String(b.at)));   // A YEAR: older work too
    // 1. work filed by its name that has its computer now: the bin learns the computer, unless it has another one
    oldest.forEach(m => {
      if (!m.dev || !(m.id in prefs.pins)) return;
      const b = binById(prefs.pins[m.id]);
      delete prefs.pins[m.id];
      changed = true;
      if (devIndex.has(m.dev)) return;
      // MERGE: work dragged in from another bin stays in this one, its computer with it, under its name
      const by = b && b.by && b.by[m.id];
      if (b && (by || !ownDevs(b).length)) { b.devs.push(m.dev); devIndex.set(m.dev, b); if (by) b.by[m.dev] = by; }
      else newBin(m, b ? b.cls : undefined);
    });
    // 2. a computer no bin has: a bin made from names (same grade and first name, no computer yet) takes it, or a new bin
    oldest.forEach(m => {
      if (!m.dev || devIndex.has(m.dev)) return;
      const twin = prefs.bins.find(b => !ownDevs(b).length && b.grade === (m.classId || '') && normName(b.first) === normName(m.name));
      if (twin) { twin.devs.push(m.dev); devIndex.set(m.dev, twin); } else newBin(m);
      changed = true;
    });
    // 3. work with no computer and no bin: the bin of that first name in that grade (one without a computer first), or a new one
    oldest.forEach(m => {
      if (m.dev || binById(prefs.pins[m.id])) return;
      const same = prefs.bins.filter(b => b.grade === (m.classId || '') && normName(b.first) === normName(m.name));
      prefs.pins[m.id] = (same.find(b => !ownDevs(b).length) || same[0] || newBin(m)).id;
      changed = true;
    });
    // 4. a bin is named from the first work in it, until the teacher names it (not from work dragged in from another bin)
    oldest.forEach(m => {
      const b = binOf(m);
      if (!b || b.named || authorOf(b, m) || (b.from && String(m.at) >= b.from) || !cleanName(m.name)) return;
      b.name = b.first = cleanName(m.name); b.from = m.at; changed = true;
    });
    // 5. A YEAR: forget pins of work past the mailbox's year (a pin stays while its work is kept, shown or not: older
    //    work isn't in the list); bins made from names that hold nothing now go (not named, no class, no computer,
    //    no work, nothing pinned)
    const cutoff = Date.now() - (KEEP_DAYS + 1) * DAY;
    Object.keys(prefs.pins).forEach(id => { if (timeOfId(id) < cutoff) { delete prefs.pins[id]; changed = true; } });
    const used = new Set(Object.values(prefs.pins));
    oldest.forEach(m => { const b = binOf(m); if (b) used.add(b.id); });
    const before = prefs.bins.length;
    prefs.bins = prefs.bins.filter(b => b.named || b.cls || b.devs.length || used.has(b.id));
    if (prefs.bins.length !== before) changed = true;
    // MERGE: a name kept for a computer or a piece of work that isn't in the bin any more goes
    prefs.bins.forEach(b => {
      if (!b.by) return;
      Object.keys(b.by).forEach(k => { if (!b.devs.includes(k) && prefs.pins[k] !== b.id) { delete b.by[k]; changed = true; } });
      if (!Object.keys(b.by).length) delete b.by;
    });
    if (changed) savePrefs(); else indexBins();
    return changed;
  }

  function renameBin(b, text) {
    const name = cleanName(text);
    if (!name) { if (!b.named) return false; b.name = b.first; b.named = false; }     // emptied: back to the name on the first work
    else if (name === b.name && b.named) return false;
    else { b.name = name; b.named = true; }
    savePrefs();
    return true;
  }
  // gone's computers and work go into keep; gone goes away
  function joinBins(keep, gone) {
    gone.devs.forEach(d => { if (!keep.devs.includes(d)) keep.devs.push(d); });
    Object.keys(prefs.pins).forEach(id => { if (prefs.pins[id] === gone.id) prefs.pins[id] = keep.id; });
    if (!keep.cls) keep.cls = gone.cls;
    if (!keep.named && gone.named) { keep.name = gone.name; keep.named = true; }
    if (gone.from && (!keep.from || gone.from < keep.from)) { keep.first = gone.first; keep.from = gone.from; if (!keep.named) keep.name = gone.first; }
    if (gone.by) keep.by = Object.assign(keep.by || {}, gone.by);     // work gone had from other bins keeps its names
    prefs.bins = prefs.bins.filter(b => b !== gone);
    savePrefs();
  }
  /* MERGE (2026-12-07, the user: "a button on the top right of each bin that when pressed, the bin wiggles, and I can
     drag it and drop it into another bin. When it goes into another, the wiggle bin is deleted and the other bin will
     aquire its contents. the name of the author will remain the same as it was in the previous bin.")
     gone's computers and work go into keep, and each piece keeps the name it had in gone (keep.by: a computer or a
     message id → that name), so the Messages list, the viewer and the bin show whose it is. keep keeps its own name,
     class and first work; gone goes away. Unlike Join (a bin's page: the same student on another computer), which puts
     the work under keep's name. Work from a computer gone had goes on coming to keep, under that name; ✎ Move to
     → "A new bin of its own" on one of its pieces takes it out again. */
  function mergeBins(keep, gone) {
    const by = keep.by || {}, had = gone.by || {};
    const tag = k => { const n = had[k] || gone.name; if (normName(n) !== normName(keep.name)) by[k] = n; else delete by[k]; };
    gone.devs.forEach(d => { if (!keep.devs.includes(d)) keep.devs.push(d); tag(d); });
    Object.keys(prefs.pins).forEach(id => { if (prefs.pins[id] === gone.id) { prefs.pins[id] = keep.id; tag(id); } });
    if (Object.keys(by).length) keep.by = by; else delete keep.by;
    prefs.bins = prefs.bins.filter(b => b !== gone);
    savePrefs();
  }
  // one piece of work to another bin, or a new one. Work with a computer takes the computer: all it sent goes too
  function moveMessage(m, toId) {
    const from = binOf(m), was = authorOf(from, m);
    if (was) {                                         // MERGE: it takes the name of the bin it goes to
      delete from.by[m.id]; if (m.dev) delete from.by[m.dev];
      if (!Object.keys(from.by).length) delete from.by;
    }
    let to = toId === 'new' ? null : binById(toId);
    const made = !to;
    if (m.dev) {
      if (from) from.devs = from.devs.filter(d => d !== m.dev);
      // a new bin is named from the first work that computer sent
      const first = items.filter(x => x.dev === m.dev).sort((a, b) => String(a.at).localeCompare(String(b.at)))[0] || m;
      if (!to) to = newBin(first, from ? from.cls : undefined);
      else if (!to.devs.includes(m.dev)) to.devs.push(m.dev);
    } else {
      if (!to) to = newBin(m, from ? from.cls : undefined);
      prefs.pins[m.id] = to.id;
    }
    // MERGE: work dragged in from another bin, taken out again into a bin of its own, gets back the name it had there
    if (made && was && normName(was) !== normName(to.name)) { to.name = was; to.named = true; }
    savePrefs();
    return to;
  }
  function deleteBin(b) {
    Object.keys(prefs.pins).forEach(id => { if (prefs.pins[id] === b.id) delete prefs.pins[id]; });
    prefs.bins = prefs.bins.filter(x => x !== b);
    savePrefs();
  }

  // Messages | Bins, in the header
  function drawViews() {
    const v = $('#views');
    v.hidden = !loaded;
    v.innerHTML = `<a class="view-tab${mode === 'messages' ? ' on' : ''}" href="#/"${mode === 'messages' ? ' aria-current="page"' : ''}>📨 Messages</a>`
      + `<a class="view-tab${mode === 'bins' || mode === 'bin' ? ' on' : ''}" href="#/bins"${mode === 'bins' ? ' aria-current="page"' : ''}>🗃️ Bins<span class="tab-n">${prefs.bins.length}</span></a>`
      + `<a class="view-tab${isBoards() ? ' on' : ''}" href="#/boards"${mode === 'boards' ? ' aria-current="page"' : ''}>🏆 Boards</a>`;    // BOARDS
  }

  // the Bins page: by the teacher's classes, then the bins in no class yet (by the grade they send from)
  /* ---------- THE CHECK (2026-12-10, the user: "Instead of saying '3 things sent' and a bunch of scores inside each
     bin, lets create a system that detect if there is a current assignment — such as if others in the class are
     turning in something — and then it would show if it's turned in and a grade if graded. If not turned in, it will
     show that too. The goal is for the teacher to look at the bins at the end of class and instantly know who did and
     did not turn it in.") ----------
     For each box on the Bins page (one of the teacher's classes, or "Not in a class yet · <grade>"): the assignment =
     what at least two of its students sent on the same day (C.sendWhat: what was sent, from any class box), on the
     latest such day; the one most of them sent (the others sent that day are buttons: "Also sent today"; one thing
     at a time keeps the cards clear: a student who did the other thing isn't red for this one). Each bin then says:
     ✓ and the score of its newest send (the only one that needs a grade: ONE THING, SENT AGAIN), ✓ Turned in (no
     score yet), or ✗ Not turned in. A send counts from 30 days before that day on, so a late one or one from another day's class
     counts too. The box's head says what is checked, from which day, how many turned it in, and who hasn't (names →
     their bins). Its menu picks another recent thing, or none; the pick lasts while the page is open (a new day's
     assignment is found by itself after a reload). A student who never sent anything has no bin, so can't show. */
  const CHECK_BACK = 30 * DAY;
  const checkPick = new Map();         // box key → what key ('' = no check); not there = found by itself
  const dayStart = iso => { const d = new Date(iso); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const dayWords = t => {
    const today = dayStart(new Date().toISOString());
    return t === today ? 'today' : t === today - DAY ? 'yesterday'
      : new Date(t).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  };
  const iconOf = m => {
    if (m.kind === 'done') return '✅';
    if (C.isChainLink(m.link)) return '🔗';
    if (C.isStatsLink(m.link)) return C.statsApp(m.link).emoji;
    const l = m.link ? C.parseLink(m.link) : null;
    return l && l.ok && l.app.emoji !== '🔗' && l.app.emoji !== '🦅' ? l.app.emoji : '📄';
  };
  // the work of each bin (bin id → its messages, newest first), made once per drawing of the Bins page
  function workByBin() {
    const out = new Map();
    allWork().forEach(m => { const b = binOf(m); if (!b) return; if (!out.has(b.id)) out.set(b.id, []); out.get(b.id).push(m); });
    return out;
  }
  // one box's check: { key, things: [{ what, label, icon, day, from }] (one, or none), also (the other things sent that
  // day), menu, pick, of(bin) → [{ t, send }] } or null
  function checkOf(key, bins, byBin) {
    if (!bins.length) return null;
    const things = new Map();          // what → { what, sample (its newest send), days: Map(day → Set of bin ids) }
    bins.forEach(b => (byBin.get(b.id) || []).forEach(m => {
      const what = C.sendWhat(m);
      if (!what) return;
      let t = things.get(what);
      if (!t) things.set(what, t = { what, sample: m, days: new Map() });
      if (!t.sample.link && m.link && dayStart(m.at) === dayStart(t.sample.at)) t.sample = m;        // an icon to show
      const d = dayStart(m.at);
      if (!t.days.has(d)) t.days.set(d, new Set());
      t.days.get(d).add(b.id);
    }));
    const need = Math.min(2, bins.length);
    // each thing's latest day with enough students; the menu = the things sent by enough students, latest first
    const rated = [...things.values()].map(t => {
      const days = [...t.days].filter(([, s]) => s.size >= need).map(([d]) => d);
      return days.length ? Object.assign(t, { day: Math.max(...days), label: C.sendLabel(t.sample) || 'Their work', icon: iconOf(t.sample) }) : null;
    }).filter(Boolean).sort((a, b) => b.day - a.day || b.days.get(b.day).size - a.days.get(a.day).size);
    const pick = checkPick.has(key) ? checkPick.get(key) : null;
    let chosen, also = [];
    if (pick === '') chosen = [];
    else if (pick && rated.some(t => t.what === pick)) chosen = rated.filter(t => t.what === pick);
    else {
      // the latest day; on it, the thing the most students sent (then the one sent last)
      const top = rated.length ? rated[0].day : null, many = t => t.days.get(top).size;
      const that = rated.filter(t => t.day === top).sort((a, b) => many(b) - many(a) || Date.parse(b.sample.at) - Date.parse(a.sample.at));
      chosen = that.slice(0, 1);
      also = that.slice(1).map(t => ({ t, n: many(t) }));
    }
    chosen.forEach(t => { t.from = t.day - CHECK_BACK; });
    const of = b => chosen.map(t => ({ t, send: (byBin.get(b.id) || []).find(m => C.sendWhat(m) === t.what && Date.parse(m.at) >= t.from) || null }));
    return { key, things: chosen, also, menu: rated.slice(0, 12), pick: pick != null && (pick === '' || rated.some(t => t.what === pick)) ? pick : null, of };
  }
  // the box's head: what is checked (and the menu), then for each thing: turned in, graded, and who hasn't
  function checkHtml(c, bins) {
    if (!c || (!c.menu.length && !c.things.length)) return '';
    const opt = (v, text) => `<option value="${esc(v)}"${(c.pick == null ? 'auto' : c.pick === '' ? 'none' : 'w:' + c.pick) === v ? ' selected' : ''}>${esc(text)}</option>`;
    const cut = s => s.length > 48 ? s.slice(0, 46) + '…' : s;
    const menu = `<select class="field check-pick" data-check="${esc(c.key)}" aria-label="What to check in these bins">
        ${opt('auto', 'The latest assignment (found by itself)')}
        ${c.menu.map(t => opt('w:' + t.what, `${t.icon} ${cut(t.label)} · ${dayWords(t.day)}`)).join('')}
        ${opt('none', 'Nothing: no check')}</select>`;
    const lines = c.things.map(t => {
      const st = bins.map(b => ({ b, send: c.of(b).find(x => x.t === t).send }));
      const done = st.filter(x => x.send), graded = done.filter(x => x.send.score), out = st.filter(x => !x.send);
      return `<div class="check-line">
          <span class="check-thing" title="${esc(t.label)}">${t.icon} <b>${esc(t.label)}</b></span>
          <span class="check-day">${dayWords(t.day) === 'today' ? 'today' : 'from ' + esc(dayWords(t.day))}</span>
          <span class="check-n in">✓ ${done.length} turned in${done.length ? ` <small>(${graded.length === done.length ? 'all graded'
            : graded.length ? graded.length + ' graded' : 'none graded yet'})</small>` : ''}</span>
          ${out.length ? `<span class="check-n out">✗ ${out.length} not yet: ${out.map(x => `<a href="#/b/${x.b.id}">${esc(x.b.name)}</a>`).join(', ')}</span>`
            : '<span class="check-n all">Everyone turned it in</span>'}
        </div>`;
    }).join('');
    // the other things sent that day: one press checks that one instead
    const also = c.also.length ? `<div class="check-also">Also sent ${esc(dayWords(c.things[0].day))}:
        ${c.also.map(({ t, n }) => `<button type="button" class="btn small check-to" data-check-to="${esc(t.what)}" data-check-box="${esc(c.key)}"
          title="Check ${esc(t.label)} in these bins instead">${t.icon} ${esc(cut(t.label))} <small>· ${n} sent it</small></button>`).join('')}</div>` : '';
    return `<div class="check">
        <label class="check-head">📋 <b>Checking</b> ${menu}</label>
        ${lines || '<p class="fine check-none">No check in these bins.</p>'}${also}
      </div>`;
  }

  function binsHtml() {
    if (!prefs.bins.length) return `<div class="empty-card"><b>No bins yet.</b><br>Each student gets a bin the first time their work comes in.</div>`;
    const list = binsIn(filter).slice().sort(byName), ownTab = prefs.classes.find(k => k.id === filter);
    const groups = [];
    prefs.classes.forEach(k => { const bs = list.filter(b => b.cls === k.id); if (bs.length || ownTab === k) groups.push({ key: k.id, title: k.name, color: k.color, bins: bs }); });
    const loose = list.filter(b => !b.cls);
    [...new Set(loose.map(b => b.grade))].sort((a, b) => gradeName(a).localeCompare(gradeName(b), undefined, { numeric: true }))
      .forEach(g => groups.push({ key: 'loose|' + g, title: 'Not in a class yet · ' + gradeName(g), color: null, bins: loose.filter(b => b.grade === g), loose: true }));
    if (!groups.length) return `<div class="empty-card"><b>No bins here.</b></div>`;
    const hint = prefs.classes.length ? 'Tick bins, then <b>Move to</b> one of your classes.'
      : 'Make your classes with <b>✎ Edit</b> (at the end of the tabs), then tick bins and <b>Move to</b> a class.';
    const w = binById(wiggle);
    const byBin = workByBin();                                 // THE CHECK
    groups.forEach(g => { g.check = checkOf(g.key, g.bins, byBin); });
    return groups.map(g => `<section class="bin-group${g.loose ? ' loose' : ''}" style="${paint(g.color || 'slate')}">
        <h2 class="bin-group-head"><i class="tab-dot" aria-hidden="true"></i>${esc(g.title)}<span class="tab-n">${g.bins.length}</span></h2>
        ${g.loose ? `<p class="fine bin-hint">${hint}</p>` : ''}
        ${checkHtml(g.check, g.bins)}
        ${g.bins.length ? `<div class="bin-grid">${g.bins.map(b => binCard(b, g.check, byBin)).join('')}</div>`
          : `<p class="fine bin-hint">No one in ${esc(g.title)} yet. In <b>All</b> or a grade, tick bins and press <b>Move to ${esc(g.title)}</b>.</p>`}
      </section>`).join('')
      // MERGE: while a bin wiggles, what to do with it (over the bottom of the page; the space keeps the last bins clear of it)
      + (w ? `<div class="wiggle-space" aria-hidden="true"></div><div class="wiggle-bar" role="status">
          <span>Drag <b>${esc(w.name)}</b>’s bin onto another bin, or press <b>⤵ Here</b> on one. Everything in it moves there, still under ${esc(w.name)}’s name.</span>
          <button class="btn small" type="button" data-grab-stop>Done</button></div>` : '');
  }
  const MOVE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2l3.2 3.2h-2.2V11h5.8V8.8L22 12l-3.2 3.2V13H13v5.8h2.2L12 22l-3.2-3.2H11V13H5.2v2.2L2 12l3.2-3.2V11H11V5.2H8.8z"/></svg>';
  function binCard(b, check, byBin) {
    const ms = byBin.get(b.id) || [], isPicked = picked.has(b.id), twins = twinsOf(b).length;
    // THE CHECK: for each thing checked, ✓ and its score, ✓ Turned in, or ✗ Not turned in; no check → when they last sent
    const st = check ? check.of(b) : [], many = st.length > 1, missing = st.some(x => !x.send);
    const short = s => s.length > 22 ? s.slice(0, 20) + '…' : s;
    const status = st.length ? `<span class="bin-check">${st.map(({ t, send }) => {
        const what = many ? `<span class="bc-what" title="${esc(t.label)}">${t.icon} ${esc(short(t.label))}</span>` : '';
        const tip = send ? `Sent ${when(send.at)}${send.score ? ' · scored ' + send.score.label : ' · no score yet'}` : `Nothing of “${t.label}” from ${b.name}`;
        return `<span class="bc ${send ? send.score ? 'bc-graded' : 'bc-in' : 'bc-out'}" title="${esc(tip)}">${what}${send
          ? send.score ? `✓ <b>${esc(send.score.label)}</b>` : '✓ Turned in <small>no score yet</small>' : '✗ Not turned in'}</span>`;
      }).join('')}</span>`
      : `<span class="bin-stats">${ms.length ? 'Last sent ' + esc(when(ms[0].at)) : 'Nothing yet'}</span>`;
    const also = [...new Set(Object.values(b.by || {}))];      // MERGE: the names of work dragged in from other bins
    // MERGE: top right, the move arrows make the bin wiggle (then it can be dragged); while one wiggles, the others say ⤵ Here
    const w = binById(wiggle), shaking = w === b;
    const corner = shaking ? `<button class="bin-grab on" type="button" data-grab="${b.id}" aria-pressed="true" title="Stop: ${esc(b.name)}’s bin stays where it is">Done</button>`
      : w ? `<button class="bin-grab here" type="button" data-drop-into="${b.id}" title="Put everything in ${esc(w.name)}’s bin into ${esc(b.name)}’s">⤵ Here</button>`
      : `<button class="bin-grab" type="button" data-grab="${b.id}" aria-pressed="false" title="Put ${esc(b.name)}’s bin into another bin: press, then drag it onto one"
          aria-label="Put ${esc(b.name)}’s bin into another bin">${MOVE_ICON}</button>`;
    return `<article class="bin-card${isPicked ? ' is-picked' : ''}${shaking ? ' wiggling' : ''}${st.length ? missing ? ' check-out' : ' check-in' : ''}" data-bin="${b.id}" style="${paint(binColor(b))}">
      <label class="msg-pick" title="Tick to put ${esc(b.name)} in a class"><input type="checkbox" data-pick="${b.id}"${isPicked ? ' checked' : ''}
        aria-label="Tick ${esc(b.name)}’s bin"></label>
      <a class="bin-main" href="#/b/${b.id}" title="${shaking ? 'Drag me onto another bin' : `Open ${esc(b.name)}’s bin`}"${shaking ? ' draggable="false"' : ''}>
        <span class="bin-top"><b class="bin-name">${esc(b.name)}</b>${twins ? `<span class="bin-twin" title="Another bin from ${esc(gradeName(b.grade))} has this name">👥</span>` : ''}</span>
        ${also.length ? `<span class="bin-also" title="Work from other bins, under the names it had there">＋ ${also.map(esc).join(', ')}</span>` : ''}
        <span class="bin-sub">Bin ${b.id} · ${computers(b)}</span>
        ${status}
      </a>${corner}</article>`;
  }
  // one bin's page: its name (type to rename), ID, class, computers, the names typed; Join, Delete; then its work
  function binPageHtml(b) {
    const ms = binItems(b), twins = twinsOf(b), others = prefs.bins.filter(x => x !== b).sort(byName);
    const typed = [...new Set(ms.map(m => cleanName(m.name)).filter(Boolean))];
    const also = [...new Set(ms.map(m => authorOf(b, m)).filter(Boolean))];        // MERGE
    const where = x => x.cls ? ownName(x.cls) : gradeName(x.grade);
    return `<section class="bin-page" style="${paint(binColor(b))}">
      <div class="bin-head">
        <a class="btn small" href="#/bins">◀ Bins</a>
        <input class="field bin-rename" data-rename-bin="${b.id}" value="${esc(b.name)}" maxlength="40" aria-label="The bin’s name"
          title="Type a name, then press Enter">
        <span class="bin-id" title="This bin’s own ID: it never changes">Bin <b>${b.id}</b></span>
      </div>
      <div class="bin-facts">
        <label class="bin-class">Class <select class="field" data-bin-class="${b.id}"><option value="">Not in a class</option>
          ${prefs.classes.map(k => `<option value="${esc(k.id)}"${k.id === b.cls ? ' selected' : ''}>${esc(k.name)}</option>`).join('')}</select></label>
        <span>Sends from <b>${esc(gradeName(b.grade))}</b>${gradeOfBin(b) !== b.grade
          ? ` · counts in <b title="The grade of ${esc(ownName(b.cls))} (✎ Edit on the tabs)">${esc(gradeName(gradeOfBin(b)))}</b>` : ''}</span>
        <span>${computers(b)}</span>
        ${typed.length ? `<span>${typed.length > 1 ? 'Names' : 'Name'} typed: ${typed.map(n => `<b>${esc(n)}</b>`).join(', ')}</span>` : ''}
        ${also.length ? `<span title="Bins dragged into this one: their work keeps its name">From other bins: ${also.map(n => `<b>${esc(n)}</b>`).join(', ')}</span>` : ''}
      </div>
      <p class="fine bin-explain">${b.devs.length
        ? `Whatever name is typed, work sent from ${b.devs.length > 1 ? 'these computers' : 'this computer'} comes to this bin.`
        : 'No computer in this bin yet. Work sent before computers were known is filed here by its name, and the bin learns the student’s computer the next time they open the Classroom.'}
        ${b.named ? '' : 'Named from the first work in it: type a new name above.'}
        ${olderAt || olderGone ? '' : ' Looking for their work from before the last 30 days…'}</p>
      ${twins.length ? `<p class="bin-twin-note">👥 ${twins.map(x => `<a href="#/b/${x.id}">${esc(x.name)} (Bin ${x.id}, ${esc(where(x))})</a>`).join(', ')}
        ${twins.length > 1 ? 'have' : 'has'} the same name. The same student on another computer?
        <button class="btn small" type="button" data-join-to="${twins[0].id}">Join ${twins.length > 1 ? 'the first' : 'it'} into this bin</button>
        Two students? Rename one.</p>` : ''}
      <div class="bin-tools">
        <label>Join another bin into this one <select class="field" data-join="${b.id}"><option value="">Pick a bin…</option>
          ${others.map(x => `<option value="${x.id}">${esc(x.name)} · ${esc(where(x))} · ${x.id}</option>`).join('')}</select></label>
        <button class="btn small danger" type="button" data-delete-bin="${b.id}"${ms.length ? ' disabled title="Only an empty bin can be deleted: Join it into another one instead"' : ''}>🗑 Delete bin</button>
      </div>
    </section>`;
  }
  // in an opened message: its bin, and Move to another bin
  function msgBinHtml(m) {
    const b = binOf(m);
    if (!b) return '';
    const others = prefs.bins.filter(x => x !== b).sort(byName);
    return `<div class="msg-bin">🗃️ ${mode === 'bin' ? '' : `In <a href="#/b/${b.id}">${esc(b.name)}’s bin</a> (${b.id}) ·`}
      <label>Move to <select class="field" data-move-msg="${esc(m.id)}"><option value="">another bin…</option><option value="new">A new bin of its own</option>
        ${others.map(x => `<option value="${x.id}">${esc(x.name)} · ${esc(x.cls ? ownName(x.cls) : gradeName(x.grade))} · ${x.id}</option>`).join('')}</select></label>
      ${m.dev ? '<span class="fine">Everything sent from that computer goes with it.</span>' : ''}</div>`;
  }

  /* ---------- BOARDS (2026-12-09, Melody Reader Design/CLASSROOM-BOARDS.md §5–6; the user: "I want the app to list
     their top score for each song, so if it's 5 … each one will have a list of names and their top score for that
     song" … "lets show the name the student submitted, but lets also include a button that says 'Show student's
     name'- and if I press it, it will replace the name they wrote with the name from the bin") ----------
     📨 Messages | 🗃️ Bins | 🏆 Boards. A board is a set of Melody Reader songs — a chain of them, or one song — in the
     classes' lessons (lessons.json; one in the Filing Cabinet too, while sends to it are in the list).
     CLASS BOARDS (2026-12-10, the user: "can their score board be connected to the class, so as soon as the app
     recognizes who they are, they put them in that class, and then that score goes with that class. But can we also
     have a letter board for the All tab and the 6th and 5th grade tabs? This way we can enjoy it as a class, or a
     grade, or to see who the top performers of the school are."):
     • The same songs in more than one class box (the holiday songs are in 5th Grade AND 6th Grade) are ONE board: its
       key is the songs' assignment ids. Each class box it is in keeps its own SEND SWITCH (the mailbox's GET / PUT
       /gate, per class box and chain; student.js greys the button; a switch nobody opened is closed).
     • The class tabs show over the boards: All (everyone: the whole school), a grade, one of the teacher's classes.
       A student is known by their bin (their computer, BINS above): they count in their bin's class and in that
       class's grade (GRADES above), whatever box they sent from. One not in a class yet counts in All and in the grade
       their bin sends from, and is named under the board so the teacher can put them in a class (Bins).
     • #/boards: a card per board: its songs, its switch(es), how many of the tab's students sent.
     • #/board/<key> (an old #/board/<class>/<switch> still finds its board): the switch(es) at the top, then one
       column per song, in the chain's order: each student's top score for that song from all their sends (one line
       per student: their bin, else their computer, else the name typed), highest first, ties sharing a place, with
       what made it (wrong notes · on time · BPM); under it, who sent without playing it. A name opens that student's
       newest send (the all-songs page, at that song), to give the 10-point score as usual: the board never grades.
     • 👤 Show student's name: the bins' names (Bins) in place of the names typed, and back; kept on this computer.
     • ⛶ Show on the board: full screen, big type, the tab's top 10 of each song, for the smart board. Esc goes back.
     Sends counted: the Messages list's (the last 30 days) to one of the board's switches. Each is read once: its
     tables are inside its link. */
  let published = null;            // lessons.json, for the boards (C.loadPublished, above)
  // [{ key, title, lesson, songs: [{ n, title, aid }], filed, boxes: [{ key: '<class>|<switch>', classId, className, color, gate, filed }] }]
  let boards = null;
  let gates = null, gatesAt = 0, gatesLoading = null, noGates = false;
  let openBoard = null;            // a board's key on its page (or an old '<class id>|<switch id>')
  const scoresOf = new Map();      // message id → Map(assignment id → { sc, mn, on, tp, plays })
  const NAMES_KEY = 'classroom_board_names_v1';
  let binNames = (() => { try { return localStorage.getItem(NAMES_KEY) === 'bin'; } catch (e) { return false; } })();
  const boardByKey = key => (boards && (boards.find(b => b.key === key) || boards.find(b => b.boxes.some(x => x.key === key)))) || null;
  const boxByKey = key => { for (const b of boards || []) { const x = b.boxes.find(y => y.key === key); if (x) return x; } return null; };
  const isBoards = () => mode === 'boards' || mode === 'board';

  // the boards in the lessons: every block (a chain, or one thing) with a Melody Reader assignment in it. The same
  // songs in another class box (or another lesson) join that board as one more box. The current lessons go first:
  // they name the board and order its songs.
  async function findBoards() {
    const d = published;
    if (!d) return;
    const out = [];
    const where = d.classes.map(c => ({ c, L: c.lesson, filed: false }))
      .concat(...d.classes.map(c => c.cabinet.map(L => ({ c, L, filed: true }))));
    for (const { c, L, filed } of where) {
      for (const blk of C.chainBlocks(L.items)) {
        const run = L.items.slice(blk.start, blk.end + 1), gate = blk.chain || run[0].id, at = c.id + '|' + gate;
        if (out.some(b => b.boxes.some(x => x.key === at))) continue;
        const found = await Promise.all(run.map(it => C.mrAssignment(it.url)));
        const songs = run.map((it, k) => found[k] ? { n: k + 1, title: it.title || found[k].name || 'Song', aid: found[k].id } : null).filter(Boolean);
        if (!songs.length) continue;
        const key = [...new Set(songs.map(s => s.aid))].sort().join('.');
        const box = { key: at, classId: c.id, className: c.name, color: c.color, gate, filed };
        const same = out.find(b => b.key === key);
        if (same) { same.boxes.push(box); same.filed = same.filed && filed; continue; }
        out.push({ key, songs, boxes: [box], filed,
          title: run.length > 1 ? (L.title || 'Songs') : (run[0].title || songs[0].title), lesson: L.title || C.niceDate(L.date) });
      }
    }
    if (d !== published) return;
    out.forEach(b => b.boxes.sort((x, y) => x.className.localeCompare(y.className, undefined, { numeric: true })));     // 5th, then 6th
    boards = out;
    if (isBoards()) redraw();
  }
  // every switch, from the mailbox (anyone may ask; its answer is at most 30 s old)
  function loadGates(force) {
    if (noGates || gatesLoading || (!force && gates && Date.now() - gatesAt < 20000)) return gatesLoading;
    gatesLoading = C.mailbox('/gate', { timeout: 10000 }).then(r => {
      if (r.status === 404 || r.status === 405) noGates = true;              // a mailbox from before the switch
      else if (r.ok && r.body.gates && typeof r.body.gates === 'object') { gates = r.body.gates; gatesAt = Date.now(); }
      if (isBoards()) redraw();
    }).finally(() => { gatesLoading = null; });
    return gatesLoading;
  }
  // a class box's switch (x: one of a board's boxes)
  const isOpen = x => !!(gates && gates[x.key] && gates[x.key].open);
  let flipping = false;
  async function flip(x, open) {
    if (flipping) return;
    flipping = true;
    let r;
    try { r = await C.mailbox('/gate', { method: 'PUT', password: pw, body: { classId: x.classId, gate: x.gate, open } }); } finally { flipping = false; }
    if (r.ok && r.body.gates) {
      gates = r.body.gates; gatesAt = Date.now();
      render({ keepPanel: true });
      const again = document.querySelector(`#list [data-switch="${CSS.escape(x.key)}"]`);
      if (again) again.focus();
      toast(open ? `Sending is open in ${x.className}: their buttons light up within half a minute.` : `Sending is closed in ${x.className}. What was sent stays.`);
      return;
    }
    if (r.status === 404 || r.status === 405) { noGates = true; render({ keepPanel: true }); toast('The mailbox needs its update before the switch can work.'); return; }
    toast(r.blocked ? 'Couldn’t reach the mailbox. Try again.' : r.body.error || 'Couldn’t reach the mailbox. Try again.');
  }

  // the sends to a board (newest first): to any of its boxes' switches; each one's scores, read out of its link once
  const sendsOf = b => items.filter(m => m.gate && b.boxes.some(x => x.classId === m.classId && x.gate === m.gate));
  let readingSends = false;
  async function readSends(list) {
    const todo = list.filter(m => !scoresOf.has(m.id));
    if (!todo.length || readingSends) return;
    readingSends = true;
    try {
      for (const m of todo) {
        const got = new Map();
        try {
          const links = C.isChainLink(m.link) ? (((await C.readChain(m.link)) || {}).parts || []).map(p => p.link).filter(l => C.isStatsLink(l))
            : C.isStatsLink(m.link) ? [m.link] : [];
          for (const l of links) {
            const card = await C.readStats(l), b = card && card.best;
            if (card && card.id) got.set(card.id, { sc: b ? b.sc : null, mn: b ? b.mn : null, on: b ? b.on : null, tp: b ? b.tp : null, plays: card.plays });
          }
        } catch (e) { /* unreadable: no scores from it */ }
        scoresOf.set(m.id, got);
      }
    } finally { readingSends = false; }
    if (isBoards()) redraw();
    if (bigBoard) bigBoard.draw();
  }
  // one line per student: their bin, else their computer, else the name typed
  const personOf = m => { const bin = binOf(m); return bin ? 'b:' + bin.id : m.dev ? 'd:' + m.dev : 'n:' + normName(m.name); };
  const shownName = m => (binNames ? who(m) : m.name) || 'Someone';
  // a board's students: { key, newest (their newest send), sends }
  function peopleOf(b) {
    const people = new Map();
    sendsOf(b).forEach(m => { const k = personOf(m); let p = people.get(k); if (!p) people.set(k, p = { key: k, newest: m, sends: [] }); p.sends.push(m); });
    return people;
  }
  // CLASS BOARDS: is the student who sent m in a tab? All: yes. One of the teacher's classes: their bin is in it. A
  // grade: their bin counts in it (GRADES), or (no bin) they sent from that class box. g: classGrades()
  function inBoardTab(m, id, g) {
    if (id === 'all') return true;
    const bin = binOf(m);
    if (isGrade(id)) return (bin ? gradeOfBin(bin, g) : m.classId) === id;
    return !!bin && bin.cls === id;
  }
  const shownBoards = () => (boards || []).filter(b => !b.filed || sendsOf(b).length);
  // the open board's sends from the tab's students (← → in the viewer walk these)
  function boardSendsInTab() {
    const b = boardByKey(openBoard);
    if (!b) return [];
    const g = classGrades();
    return sendsOf(b).filter(m => inBoardTab(m, filter, g));
  }
  // the tabs' numbers on the boards: the board's students in each tab (on #/boards: every board's)
  function boardTabCounter() {
    const g = classGrades(), b = mode === 'board' ? boardByKey(openBoard) : null, seen = new Map();
    (b ? [b] : shownBoards()).forEach(x => sendsOf(x).forEach(m => { const k = personOf(m); if (!seen.has(k)) seen.set(k, m); }));
    const ms = [...seen.values()];
    return id => ms.filter(m => inBoardTab(m, id, g)).length;
  }
  // a tab's words and colour on the boards: All is the whole school, in gold
  const tabTitle = id => id === 'all' ? 'The whole school' : (core.find(k => k.id === id) || prefs.classes.find(k => k.id === id) || {}).name || '';
  function tabColor(id) {
    const k = core.find(x => x.id === id), own = prefs.classes.find(x => x.id === id);
    return k ? coreColor(k) : own ? own.color : 'amber';
  }
  const tabPaint = id => paint(tabColor(id));
  const andList = ws => ws.length > 1 ? ws.slice(0, -1).join(', ') + ' and ' + ws[ws.length - 1] : ws[0] || '';
  // where a board is: "5th Grade and 6th Grade"
  const boxNames = b => andList([...new Set(b.boxes.map(x => x.className))]);
  /* ✎ EDIT (2026-12-09, the user: "give me an edit toggle, when on, allow me to delete an entry off the board. This
     is especially useful if I make a high score and need to delete it"): with ✎ Edit on, each entry has a ✕. It takes
     that student's line off that song's board: the sends they have made so far no longer count for that song (kept in
     the Inbox's prefs, `hide`, so every computer of the teacher's sees the same board). Nothing is deleted from the
     Inbox, the other songs keep their scores, and a send they make after it counts again. Undo in the toast; ↺ Bring
     them back puts every one taken off this board back (in every tab). */
  let boardEdit = false;
  const hideKey = (m, aid) => m.id + '|' + aid;
  const isHidden = (m, aid) => !!prefs.hide[hideKey(m, aid)];
  const hiddenOn = b => sendsOf(b).reduce((n, m) => n + b.songs.filter(s => isHidden(m, s.aid)).length, 0);
  // a board as one tab sees it: its students in the tab, a column per song; `loose`: those in no class of the
  // teacher's yet (All and the grades, once the teacher has classes)
  function boardModel(b, tab) {
    const g = classGrades(), people = new Map();
    peopleOf(b).forEach((p, k) => { if (inBoardTab(p.newest, tab, g)) people.set(k, p); });
    const cols = b.songs.map(song => {
      const rows = [], none = [];
      people.forEach(p => {
        const counted = p.sends.filter(m => !isHidden(m, song.aid));
        if (!counted.length) return;                         // taken off this song's board (✎ Edit)
        let best = null;
        counted.forEach(m => { const x = scoresOf.has(m.id) && scoresOf.get(m.id).get(song.aid); if (x && x.sc != null && (!best || x.sc > best.sc)) best = x; });
        if (best) rows.push({ p, best }); else if (counted.every(m => scoresOf.has(m.id))) none.push(p);
      });
      rows.sort((x, y) => y.best.sc - x.best.sc || shownName(x.p.newest).localeCompare(shownName(y.p.newest), undefined, { sensitivity: 'base' }));
      let place = 0, last = null;
      rows.forEach((r, k) => { if (r.best.sc !== last) place = k + 1; r.place = place; last = r.best.sc; });
      return { song, rows, none };
    });
    const loose = prefs.classes.length && !prefs.classes.some(k => k.id === tab)
      ? [...people.values()].filter(p => { const bin = binOf(p.newest); return !bin || !bin.cls; }) : [];
    return { people: people.size, cols, loose, reading: [...people.values()].some(p => p.sends.some(m => !scoresOf.has(m.id))) };
  }
  const boardHref = b => `#/board/${encodeURIComponent(b.key)}`;
  // the switches a tab shows: the class boxes the board is in now (else the filed ones); on a grade's tab, or the tab
  // of a class in a grade, only that grade's box when the board is in it
  function boxesFor(b, tab) {
    const now = b.boxes.filter(x => !x.filed), pool = now.length ? now : b.boxes;
    const own = prefs.classes.find(k => k.id === tab);
    const grade = isGrade(tab) ? tab : own ? classGrades().get(own.id) : '';
    const mine = isGrade(grade) ? pool.filter(x => x.classId === grade) : [];
    return mine.length ? mine : pool;
  }
  // one box's switch; `named` when the board is in more than one class box (each says whose it is)
  function switchHtml(x, named) {
    if (noGates) return '<span class="send-switch is-off" title="Deploy the mailbox (classroom-mailbox) for the switch">📬 The switch needs the mailbox’s update</span>';
    if (!gates) return '<span class="send-switch is-waiting">📬 …</span>';
    const open = isOpen(x), where = named ? esc(x.className) + ': ' : '';
    return `<button type="button" class="send-switch ${open ? 'is-open' : 'is-closed'}" data-switch="${esc(x.key)}" aria-pressed="${open}"
        title="${open ? `Students in ${esc(x.className)} can send now. Press to close sending.` : `Students in ${esc(x.className)} can’t send yet. Press to open sending.`}">
      <span class="sw-words"><b>📬 ${where}Sending is ${open ? 'OPEN' : 'CLOSED'}</b><small>${open ? 'tap to close' : 'Students see a greyed button · tap to open'}</small></span>
      <span class="sw-knob" aria-hidden="true"></span></button>`;
  }
  function switchesHtml(b, tab) {
    const xs = boxesFor(b, tab), named = new Set(b.boxes.map(x => x.classId)).size > 1;
    return xs.length > 1 && gates && !noGates ? `<div class="send-switches">${xs.map(x => switchHtml(x, named)).join('')}</div>` : switchHtml(xs[0], named);
  }
  function boardsHtml() {
    if (!published) return '<p class="loading">Reading the lessons…</p>';
    if (!boards) return '<p class="loading">Finding the Melody Reader songs in the lessons…</p>';
    const shown = shownBoards();
    if (!shown.length) return `<div class="empty-card"><b>No song boards yet.</b><br>Each Melody Reader assignment in a class’s lesson gets a board
      (Melody Reader → Library → Set up for students): one song, or a chain of them.</div>`;
    const g = classGrades(), whose = filter === 'all' ? '' : ' in ' + esc(tabTitle(filter));
    const card = b => {
      const n = [...peopleOf(b).values()].filter(p => inBoardTab(p.newest, filter, g)).length;
      return `<article class="board-card" style="${tabPaint(filter)}">
        <a class="board-main" href="${boardHref(b)}">
          <span class="board-title">🏆 ${esc(b.title)}</span>
          <span class="board-songs">${b.songs.map(s => esc(s.title)).join(' · ')}</span>
          <span class="board-sub">${b.songs.length === 1 ? '1 song' : b.songs.length + ' songs'} · ${b.filed ? 'filed' : 'in'} the ${esc(boxNames(b))} lesson${new Set(b.boxes.map(x => x.classId)).size > 1 ? 's' : ''}</span>
          <span class="board-count">${n === 1 ? '1 student' : n + ' students'}${whose} sent</span></a>
        ${switchesHtml(b, filter)}</article>`;
    };
    const group = (bs, title) => bs.length ? `<section class="board-group" style="${tabPaint(filter)}"><h2 class="bin-group-head"><i class="tab-dot" aria-hidden="true"></i>${title}</h2>
        <div class="board-grid">${bs.map(card).join('')}</div></section>` : '';
    return group(shown.filter(b => !b.filed), esc(tabTitle(filter)))
      + group(shown.filter(b => b.filed), esc(tabTitle(filter)) + ' · in the Filing Cabinet');
  }
  const madeOf = x => [x.mn != null ? `${x.mn} wrong` : '', x.on != null ? `${x.on}% on time` : '', x.tp != null ? `${x.tp} BPM` : ''].filter(Boolean).join(' · ');
  function boardHtml(b) {
    if (!b) return `<div class="empty-card"><b>${boards ? 'This board isn’t in the lessons any more.' : 'Finding the board…'}</b><br><a href="#/boards">◀ All the boards</a></div>`;
    const M = boardModel(b, filter), tabStyle = tabPaint(filter), own = prefs.classes.find(k => k.id === filter);
    const del = (c, r) => boardEdit ? `<button type="button" class="bd-del" data-del="${esc(r.p.key)}" data-del-song="${esc(c.song.aid)}"
          aria-label="Take ${esc(shownName(r.p.newest))} off ${esc(c.song.title)}" title="Take this off the board">✕</button>` : '';
    const cols = M.cols.map(c => `<section class="bd-col"><h3><i>${c.song.n}</i><span>${esc(c.song.title)}</span></h3>
        ${c.rows.length ? `<ol>${c.rows.map(r => `<li class="p${r.place}"><span class="pl">${r.place}</span>
          <a class="nm" href="#/m/${encodeURIComponent(r.p.newest.id)}" data-open-at="${esc(c.song.aid)}" title="Open ${esc(shownName(r.p.newest))}’s send at this song">${esc(shownName(r.p.newest))}<small>${esc(madeOf(r.best))}</small></a>
          <span class="s">${r.best.sc}</span>${del(c, r)}</li>`).join('')}</ol>` : `<p class="bd-empty">${M.reading ? 'Reading the sends…' : 'No scores yet.'}</p>`}
        <div class="bd-foot">${c.rows.length} played${c.none.length ? ` · Sent, not played: ${c.none.map(p => esc(shownName(p.newest))).join(', ')}` : ''}</div></section>`).join('');
    // under the board: who is in no class yet; in a class's tab, who in it hasn't sent; in a grade's, what it counts
    const notes = [];
    if (M.loose.length) notes.push(`<p class="bd-loose">🗃️ Not in one of your classes yet: ${M.loose.map(p => `<b>${esc(who(p.newest))}</b>`).join(', ')}.
        Put them in a class in <a href="#/bins">Bins</a>, and their scores count on that class’s board too.</p>`);
    if (own) {
      const sent = new Set(peopleOf(b).keys()), yet = binsIn(own.id).filter(x => !sent.has('b:' + x.id)).sort(byName);
      if (yet.length) notes.push(`<p class="fine bd-how">Not sent yet from ${esc(own.name)}: ${yet.map(x => esc(x.name)).join(', ')}.</p>`);
    }
    if (isGrade(filter) && prefs.classes.length) {
      const g = classGrades(), ks = prefs.classes.filter(k => g.get(k.id) === filter).map(k => esc(k.name));
      notes.push(`<p class="fine bd-how">${esc(tabTitle(filter))} counts ${ks.length ? `your ${ks.length === 1 ? 'class' : 'classes'} ${andList(ks)}, and ` : ''}the students
        in no class (or a mixed one) who send from ${esc(tabTitle(filter))}. ✎ Edit, on Messages or Bins, sets a class’s grade.</p>`);
    }
    return `<div class="board-head" style="${tabStyle}">
        <a class="btn small" href="#/boards">◀ Boards</a>
        <div class="bh-title"><h2>🏆 ${esc(b.title)}</h2>
          <small><span class="bh-class">${esc(tabTitle(filter))}</span>${b.songs.length === 1 ? '1 song' : b.songs.length + ' songs'} · ${M.people === 1 ? '1 student sent' : M.people + ' students sent'}${b.filed ? ' · in the Filing Cabinet' : ''}</small></div>
        <button type="button" class="btn small names-btn${binNames ? ' on' : ''}" data-names aria-pressed="${binNames}"
          title="${binNames ? 'The names the students typed' : 'The names of their bins (Bins), in place of the names they typed'}">${binNames ? '👤 Show names as typed' : '👤 Show student’s name'}</button>
        ${switchesHtml(b, filter)}
        <button type="button" class="btn small" data-show-board title="Full screen, big type: the top 10 of each song">⛶ Show on the board</button>
        <button type="button" class="btn small edit-board${boardEdit ? ' on' : ''}" data-board-edit aria-pressed="${boardEdit}"
          title="${boardEdit ? 'Done taking entries off' : 'Take entries off the board (a test score of yours, say)'}">${boardEdit ? '✓ Done' : '✎ Edit'}</button></div>
      ${boardEdit ? `<div class="bd-editing" role="status">✎ <b>Editing:</b> ✕ takes a student off that song’s board. Their sends stay in the Inbox, and a new send counts again.
        ${hiddenOn(b) ? `<span>${hiddenOn(b) === 1 ? '1 entry' : hiddenOn(b) + ' entries'} taken off.</span>
          <button type="button" class="btn small" data-unhide-board>↺ Bring them back</button>` : ''}</div>` : ''}
      <div class="bd-cols${boardEdit ? ' editing' : ''}" style="${tabStyle}">${cols}</div>
      ${notes.join('')}
      ${M.people ? '<p class="fine bd-how">Each student’s top score for each song from all their sends. A name opens their newest send at that song, to give it a score.</p>'
        : `<p class="fine bd-how">${own ? `No one in ${esc(own.name)} has sent these songs yet.` : isGrade(filter) ? `No one in ${esc(tabTitle(filter))} has sent these songs yet.` : 'No sends yet.'}
          Open sending when the class has had time to play every song.</p>`}`;
  }
  /* ⛶ Show on the board: full screen (where the browser allows it), the tab's top 10 of each song; kept up to date
     while it shows. Esc, ✕ or leaving full screen closes it. */
  let bigBoard = null;
  function showOnBoard(b, tab) {
    if (bigBoard) bigBoard.close();
    const el = document.createElement('div');
    el.className = 'board-show';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Top scores, ' + b.title + ', ' + tabTitle(tab));
    el.style.cssText = tabPaint(tab);
    const draw = () => {
      const M = boardModel(b, tab);
      el.innerHTML = `<button class="bs-x" type="button" aria-label="Close">✕</button><h2>🏆 ${esc(b.title)}</h2><p class="bs-sub">${esc(tabTitle(tab))} · top scores</p>
        <div class="bs-cols">${M.cols.map(c => `<section><h3>${esc(c.song.title)}</h3>${c.rows.length ? `<ol>${c.rows.slice(0, 10).map(r =>
          `<li class="p${r.place}"><span class="pl">${r.place}</span><span class="nm">${esc(shownName(r.p.newest))}</span><span class="s">${r.best.sc}</span></li>`).join('')}</ol>`
          : '<p class="bs-none">No scores yet</p>'}</section>`).join('')}</div>`;
    };
    const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    const onFull = () => { if (!document.fullscreenElement && el.isConnected && el.dataset.full) close(); };
    function close() {
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('fullscreenchange', onFull);
      if (document.fullscreenElement === el) document.exitFullscreen().catch(() => { /* fine */ });
      el.remove();
      bigBoard = null;
      const again = document.querySelector('#list [data-show-board]');
      if (again) again.focus();
    }
    draw();
    el.addEventListener('click', e => { if (e.target.closest('.bs-x')) close(); });
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('fullscreenchange', onFull);
    document.body.appendChild(el);
    bigBoard = { b, tab, draw, close };
    if (el.requestFullscreen) el.requestFullscreen().then(() => { el.dataset.full = '1'; }).catch(() => { /* a page-size overlay then */ });
  }
  $('#list').addEventListener('click', e => {
    if (!isBoards()) return;
    const sw = e.target.closest('[data-switch]');
    if (sw) { const x = boxByKey(sw.dataset.switch); if (x) flip(x, !isOpen(x)); return; }
    if (e.target.closest('[data-names]')) {
      binNames = !binNames;
      try { localStorage.setItem(NAMES_KEY, binNames ? 'bin' : 'typed'); } catch (err) { /* fine */ }
      render({ keepPanel: true });
      const again = document.querySelector('#list [data-names]');
      if (again) again.focus();
      return;
    }
    if (e.target.closest('[data-show-board]')) { const b = boardByKey(openBoard); if (b) showOnBoard(b, filter); return; }
    // ✎ EDIT (above): the toggle, a ✕, ↺ Bring them back
    const again = sel => { render({ keepPanel: true }); const el = sel && document.querySelector('#list ' + sel); if (el) el.focus(); };
    if (e.target.closest('[data-board-edit]')) { boardEdit = !boardEdit; again('[data-board-edit]'); return; }
    const x = e.target.closest('[data-del]'), b = boardByKey(openBoard);
    if (x && b) {
      const song = b.songs.find(s => s.aid === x.dataset.delSong);
      const p = song && boardModel(b, filter).cols.find(c => c.song === song).rows.map(r => r.p).find(q => q.key === x.dataset.del);
      if (!p) return;
      const keys = p.sends.map(m => hideKey(m, song.aid)).filter(k => !prefs.hide[k]), now = Date.now();
      keys.forEach(k => { prefs.hide[k] = now; });
      savePrefs();
      again('[data-board-edit]');
      toast(`${shownName(p.newest)} is off the ${song.title} board.`, { label: 'Undo', run: () => {
        keys.forEach(k => { delete prefs.hide[k]; });
        savePrefs();
        if (isBoards()) render({ keepPanel: true });
        if (bigBoard) bigBoard.draw();
      } });
      if (bigBoard) bigBoard.draw();
      return;
    }
    if (e.target.closest('[data-unhide-board]') && b) {
      sendsOf(b).forEach(m => b.songs.forEach(s => { delete prefs.hide[hideKey(m, s.aid)]; }));
      savePrefs();
      again('[data-board-edit]');
      toast('Every entry taken off this board is back.');
      return;
    }
    const at = e.target.closest('[data-open-at]');
    if (at) openAt = at.dataset.openAt;                // the send opens at that song (showBook)
  });

  /* ---------- SCORES (2026-12-01, the user: "If the teacher then gave it a score, is it possible to send that score
     back to … their copy of their assignment?" … "lets just do 10/10") ----------
     A message sent since then carries a return ticket (`scorable`: the student's computer keeps the ticket with its
     copy of the work in 📁 My Work; the mailbox keeps only its hash). Its score out of 10 is given here — in the bar
     over the work, beside ← →, or in the opened line — and the mailbox files it where only that computer can fetch
     it: the student sees it the next time their Classroom opens. Change it any time; empty the box to take it back.
     A score is { scale: 'ten', value, label: '8/10' } so other kinds can come later (the student's side shows the
     label). Older messages have no ticket, so no score box. */
  const OUT_OF = 10;
  // '' → null (take it back) · '8', '9.5' → a score · anything else → false
  function readScore(text) {
    const t = String(text == null ? '' : text).trim().replace(',', '.');
    if (!t) return null;
    if (!/^\d{1,2}(\.\d+)?$/.test(t)) return false;
    const v = Math.round(parseFloat(t) * 2) / 2;            // whole and half points
    return v >= 0 && v <= OUT_OF ? { scale: 'ten', value: v, label: `${v}/${OUT_OF}` } : false;
  }
  const sameScore = (m, s) => (m.score ? m.score.value : null) === (s ? s.value : null);
  const scoreBox = (m, cls) => `<form class="${cls}" data-score-for="${esc(m.id)}" autocomplete="off" novalidate>
      <label>Score <input class="score-in" name="score" inputmode="decimal" maxlength="4" value="${m.score ? esc(m.score.value) : ''}"
        aria-label="Score out of ${OUT_OF} for ${esc(who(m))}" title="0 to ${OUT_OF}; empty it to take the score back"><span class="score-of">/ ${OUT_OF}</span></label>
      <button class="score-send" type="submit">${m.score ? '✓ Sent' : 'Send'}</button></form>`;
  // the button says whether what is typed is what the student will get
  function scoreState(form) {
    const m = known(form.dataset.scoreFor), s = readScore(form.score.value), b = form.querySelector('.score-send');
    if (!m) return;
    form.classList.toggle('bad', s === false);
    b.textContent = s === false ? 'Send' : sameScore(m, s) ? (m.score ? '✓ Sent' : 'Send') : s === null ? 'Take back' : 'Send';
    b.classList.toggle('done', s !== false && sameScore(m, s) && !!m.score);
  }
  // → true when the student will get what the box says
  async function submitScore(form) {
    const m = known(form.dataset.scoreFor), s = readScore(form.score.value), b = form.querySelector('.score-send');
    if (!m) return false;
    if (s === false) { form.classList.add('bad'); toast(`A score from 0 to ${OUT_OF}`); form.score.focus(); return false; }
    if (sameScore(m, s)) return true;
    b.disabled = true; b.textContent = '…';
    const r = await C.mailbox('/score/' + encodeURIComponent(m.id), { method: 'PUT', password: pw, body: { score: s } });
    b.disabled = false;
    if (!r.ok) {
      scoreState(form);
      toast(r.status === 404 ? 'That message is gone (messages last 30 days)' : r.body.error || 'Couldn’t reach the mailbox. Try again.');
      return false;
    }
    m.score = r.body.score || null;
    if (r.body.r) m._r = Math.max(m._r || 0, Number(r.body.r) || 0);     // KV QUOTA: an older list can't take it back
    const o = older.find(x => x.id === m.id);                             // A YEAR: its summary too
    if (o) o.score = m.score;
    scoreState(form);
    toast(m.score ? `${who(m)} gets ${m.score.label}` : `${who(m)}’s score taken back`);
    const inList = !!form.closest('#list');
    render({ keepPanel: true });                     // the line's score (under the view too, for the way back)
    if (inList) { const again = document.querySelector(`#list [data-score-for="${CSS.escape(m.id)}"] .score-in`); if (again) again.focus(); }
    return true;
  }

  let toastTimer = 0;
  // act: { label, run } → a button in the notice (MERGE: ↶ Undo), which then stays a while longer
  function toast(text, act) {
    let t = document.querySelector('.cl-toast');
    if (!t) { t = document.createElement('div'); t.className = 'cl-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = text;
    t.classList.toggle('has-act', !!act);
    if (act) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'toast-act'; b.textContent = act.label;
      b.addEventListener('click', () => { clearTimeout(toastTimer); t.classList.remove('on', 'has-act'); act.run(); }, { once: true });
      t.append(' ', b);
    }
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on', 'has-act'), act ? 9000 : 2800);
  }

  function showLogin(message) {
    $('#login').hidden = false; $('#filters').hidden = true; $('#list').innerHTML = ''; $('#note').hidden = true; $('#views').hidden = true;
    $('#classes').hidden = true; $('#picker').hidden = true; editing = false; picked.clear(); loaded = false;
    $('#refresh').hidden = true; $('#lock').hidden = true; $('#expand').hidden = true;
    $('#login-msg').textContent = message || '';
    $('#login').pw.focus();
  }

  /* ---------- the list: one line per message (2026-12-01, the user: "a compact version of the messages … with just
     the student name and their work- so it's all one line. The teacher can then expand the email to see all the
     other details") ----------
     The line: ▸ name · their work (what they sent, cut to the line) · Open. Pressing the line opens the rest under
     it: class, when, lesson, the whole message, Delete. A message as long as you like wraps in there and nowhere
     else, so "Hi!!!!!!…" can't push the page sideways and Delete off the screen (it did, 2026-12-01). */
  const opened = new Set();     // the messages showing everything; kept through the 30 s refresh

  /* ---------- ONE THING, SENT AGAIN (2026-12-10, the user: "students sometimes press Send to teacher multiple times,
     giving me basically updates to their assignment. So the only one that needs a grade is the last one, but there
     may be differences within them, so I don't want to just discard the others … grouped together — where it's
     basically the latest one, but the option to expand, and then it shows me a subheading with all the other sends")
     ----------
     One student's sends of one thing (C.sendThing: the class it came from + what was sent; one student = one bin, and
     in a bin with work dragged in from another, one name in it) make ONE line in the Messages list and on a bin's
     page: the newest send, wearing "▸ 2 earlier". Pressing that opens "Earlier sends" under it, one line each (when
     it was sent, what, its score, Open; pressed, the rest of it). Nothing is thrown away: each send is still its own
     message, with its own score, Delete and Move to. The tab numbers count the lines. The ← → arrows walk the newest
     of each thing (a quick grading pass) and the earlier sends of the things opened (opening an earlier one opens its
     thing). Not on the Boards (they count every send). */
  const sendsOpen = new Set();  // the things showing their earlier sends (keys); kept through the refresh
  const sendKey = m => {
    const t = C.sendThing(m);
    if (!t) return '';
    const b = binOf(m);
    return (b ? b.id + '|' + normName(authorOf(b, m)) : studentKey(m)) + '#' + t;
  };
  const groupsOf = list => C.groupSends(list, sendKey);
  const grouping = () => mode === 'messages' || mode === 'bin';
  // the lines as they show: the newest of each thing, then (opened) its earlier sends
  const linesOf = groups => groups.flatMap(g => [g.head].concat(sendsOpen.has(g.key) ? g.earlier : []));
  // m's thing in the list showing (null: on its own, or not in it)
  const groupWith = m => (grouping() && groupsOf(shownItems()).find(g => g.earlier.length && (g.head.id === m.id || g.earlier.some(x => x.id === m.id)))) || null;

  // keepPanel: the 30 s refresh leaves the Edit panel alone (a class name half typed in it stays)
  function render(o) {
    if (drag) { drawLater = true; return; }                 // MERGE: not under a bin being dragged (drawn when it lands)
    if (!tabIds().includes(filter)) filter = 'all';
    // BINS: a bin that is gone (joined, deleted, here or on another computer) → the Bins page
    if (mode === 'bin' && !binById(openBin)) { mode = 'bins'; openBin = null; place = '#/bins'; history.replaceState(null, '', '#/bins'); }
    // MERGE: the wiggle stops when its bin isn't showing (another page or tab, or gone)
    if (wiggle && (mode !== 'bins' || !binsIn(filter).some(b => b.id === wiggle))) wiggle = null;
    const pool = pickPool();
    [...picked].forEach(id => { if (!pool.some(x => x.id === id)) picked.delete(id); });
    drawViews();
    drawTabs();
    if (!(o && o.keepPanel) || (isBoards() && editing)) drawClasses();     // CLASS BOARDS: no classes' panel on the boards
    drawPicker(pool);
    $('#note').textContent = mode === 'messages' ? 'New messages can take a minute or two to show. Messages leave this list after 30 days; each student’s bin keeps their work for a year.'
      : 'Each bin keeps its student’s work for a year.';
    if (isBoards()) {                                          // BOARDS
      $('#expand').hidden = true;
      $('#note').textContent = 'A board counts the sends in the Messages list (the last 30 days).';
      loadGates();
      const b = mode === 'board' ? boardByKey(openBoard) : null;
      // CLASS BOARDS: an old address (#/board/<class>/<switch>) becomes its board's
      if (b && openBoard !== b.key && location.hash.startsWith('#/board/')) { openBoard = b.key; place = boardHref(b); history.replaceState(null, '', place); }
      if (b) readSends(sendsOf(b));
      $('#list').innerHTML = mode === 'boards' ? boardsHtml() : boardHtml(b);
      return;
    }
    if (mode !== 'messages') loadOlder();                      // A YEAR (at most every 10 minutes)
    if (mode === 'bins') { $('#expand').hidden = true; $('#list').innerHTML = binsHtml(); return; }
    const shown = shownItems(), groups = groupsOf(shown);       // ONE THING, SENT AGAIN: a line per thing
    const allOpen = groups.length > 0 && groups.every(g => opened.has(g.head.id) && (!g.earlier.length || sendsOpen.has(g.key)));
    $('#expand').hidden = !shown.length;
    $('#expand').textContent = allOpen ? '▴ Compact' : '▾ Expand all';
    $('#expand').dataset.open = allOpen ? '1' : '';
    const lines = groups.map((g, i) => rowHtml(g.head, i, { group: g })).join('');
    if (mode === 'bin') {
      const b = binById(openBin);
      $('#list').innerHTML = binPageHtml(b) + (shown.length ? lines
        : `<div class="empty-card"><b>Nothing from ${esc(b.name)} yet.</b><br>Their next work comes here, whatever name they type.</div>`);
      const tools = document.querySelector('#list .bin-tools');
      if (tools) tools.appendChild(expandBtn);               // the class tabs (and ✎ Edit) aren't on a bin's page
      readWhole(b);                                            // A YEAR: its older work, whole
      return;
    }
    const own = prefs.classes.find(k => k.id === filter);
    $('#list').innerHTML = shown.length ? lines
      : own ? `<div class="empty-card"><b>No one in ${esc(own.name)} yet.</b><br>In All or a grade, tick their messages and press <b>Move to ${esc(own.name)}</b>.</div>`
      : '<div class="empty-card"><b>No messages yet.</b><br>When students press Send, their work shows up here.</div>';
  }
  // the messages showing: the tab's, or (BINS) one bin's
  const shownItems = () => mode === 'bin' ? allWork().filter(m => { const b = binOf(m); return !!b && b.id === openBin; })
    : mode === 'board' ? boardSendsInTab()                    // BOARDS: ← → walk the board's sends (the tab's students)
    : mode === 'bins' || mode === 'boards' ? [] : items.filter(m => inTab(m, filter));
  // what the tick boxes are on: messages (the newest of each thing: the lines), or (BINS) bins
  const pickPool = () => mode === 'bins' ? binsIn(filter) : mode === 'bin' || isBoards() ? [] : groupsOf(shownItems()).map(g => g.head);

  // o.group: m is the newest of its thing (its earlier sends: the pill, and under it when opened); o.sub: m is one of
  // those earlier sends (no tick box; when it was sent in the name's place)
  function rowHtml(m, i, o) {
    const g = o && o.group, sub = !!(o && o.sub);
    const link = m.link ? C.parseLink(m.link) : null;
    const isOpen = opened.has(m.id);
    // work: the app the link opens says which (🎼 Song Writer, 📝 Rhythm Poetry)
    const isChain = C.isChainLink(m.link), isStats = C.isStatsLink(m.link);
    const workIcon = isChain ? '🔗' : isStats ? C.statsApp(m.link).emoji : link && link.ok && link.app.emoji !== '🔗' && link.app.emoji !== '🦅' ? link.app.emoji : '🎼';
    // their work, in the line: what they did or sent; a message on its own is the work
    const kindish = m.kind === 'done' || m.kind === 'work';
    const work = isChain ? `🔗 <b>${esc(m.item || 'A chain')}</b>`
      : m.kind === 'done' ? `✅ Did it: <b>${esc(m.item || 'the activity')}</b>`
      : m.kind === 'work' ? `${workIcon} <b>${esc(m.item || (link && link.ok ? link.app.name : 'Song Writer'))}</b>`
      : m.message ? `💬 ${esc(m.message)}`
      : link && link.ok ? `🔗 A link to their ${esc(link.app.name)}` : '';
    const peek = kindish && m.message ? `<span class="msg-peek"> · 💬 ${esc(m.message)}</span>` : '';
    const name = who(m), bin = binOf(m);                    // BINS: the bin's name; the name typed, if it differs
    const typed = bin && normName(m.name) !== normName(name) ? `<span class="msg-typed">typed “${esc(m.name)}”</span>` : '';
    const whose = esc(name) + '’s ' + (m.kind === 'work' || isChain ? 'work' : link && link.ok ? link.app.name : 'link');
    const open = !link || !link.ok ? ''
      : opensHere(m) ? `<a class="btn small primary msg-open" href="#/m/${encodeURIComponent(m.id)}" title="Open ${whose}">${workIcon} Open</a>`
      : `<a class="btn small primary msg-open" href="${esc(link.url)}" target="_blank" rel="noopener" title="Open ${whose} in a new tab">${m.kind === 'work' ? workIcon + ' ' : ''}Open ↗</a>`;
    // opened: the work said in full (the line cuts a long title), then the message in full
    const what = isChain ? `🔗 Sent a chain: <b>${esc(m.item || 'their work')}</b>`
      : m.kind === 'done' ? `✅ Did it: <b>${esc(m.item || 'the activity')}</b>`
      : m.kind === 'work' ? `${workIcon} Sent their work: <b>${esc(m.item || (link && link.ok ? link.app.name : 'Song Writer'))}</b>` : '';
    const more = `<div class="msg-more" id="msg-more-${i}">
        ${what ? `<div class="msg-what">${what}</div>` : ''}
        <div class="msg-meta">${m.className ? `<span class="msg-class">${esc(m.className)}</span>` : ''}
          <span class="msg-when">${esc(when(m.at))}</span>
          ${m.lesson ? `<span class="msg-lesson">${esc(m.lesson)}</span>` : ''}${typed}</div>
        ${m.message ? `<p class="msg-text">${esc(m.message)}</p>` : ''}
        <div class="msg-actions">${m.scorable ? scoreBox(m, 'msg-score-form') : ''}<button class="btn small danger" data-delete="${esc(m.id)}" type="button">🗑 Delete</button></div>
        ${msgBinHtml(m)}
      </div>`;
    // its class's colour (the teacher's class its student is in, else the class it was sent from); a tick box first
    const own = ownOf(m), color = sub ? null : colorOf(m), isPicked = !sub && picked.has(m.id);
    // ONE THING, SENT AGAIN: "▸ 2 earlier" on the newest; opened, the earlier sends under it
    const n = g ? g.earlier.length : 0, showing = n > 0 && sendsOpen.has(g.key);
    const sends = n ? `<button class="msg-sends" type="button" data-sends="${esc(g.key)}" aria-expanded="${showing}" aria-controls="msg-earlier-${i}"
        title="${showing ? 'Hide' : 'Show'} ${esc(name)}’s ${n === 1 ? 'earlier send' : n + ' earlier sends'} of this"><span class="sends-chev" aria-hidden="true">▸</span><span class="sends-n">${n}</span><span class="sends-word"> earlier</span></button>` : '';
    const earlier = showing ? `<div class="msg-earlier${mode === 'bin' ? ' no-pick' : ''}" id="msg-earlier-${i}" role="group" aria-label="${esc(name)}’s earlier sends of this">
        <div class="earlier-head">Earlier sends <span class="earlier-n">${n}</span></div>
        ${g.earlier.map((x, j) => rowHtml(x, i + '-' + (j + 1), { sub: true })).join('')}</div>` : '';
    return `<article class="msg msg-${esc(m.kind || 'message')}${sub ? ' msg-sub' : ''}${isOpen ? ' is-open' : ''}${color ? ' has-color' : ''}${isPicked ? ' is-picked' : ''}${n ? ' has-sends' : ''}"
        data-id="${esc(m.id)}"${color ? ` style="${paint(color)}"` : ''}>
      <div class="msg-line">
        ${mode === 'bin' || sub ? '' : `<label class="msg-pick" title="Tick to put ${esc(name)} in a class"><input type="checkbox" data-pick="${esc(m.id)}"${isPicked ? ' checked' : ''}
          aria-label="Tick ${esc(name)}’s message"></label>`}
        <button class="msg-toggle" type="button" data-toggle aria-expanded="${isOpen}" aria-controls="msg-more-${i}"
          title="${isOpen ? 'Show less' : 'Show everything'}${typed ? ' (they typed “' + esc(m.name) + '”)' : ''}"><span class="msg-chev" aria-hidden="true">▸</span>${sub
            ? `<b class="msg-name msg-sent" title="Sent ${esc(when(m.at))}">${esc(when(m.at))}</b>` : `<b class="msg-name">${esc(name)}</b>`}</button>
        ${own && !sub && filter !== own.id && mode !== 'bin' ? `<span class="msg-chip" title="In your class ${esc(own.name)}">${esc(own.name)}</span>` : ''}
        <span class="msg-work-text">${work}${peek}</span>
        ${sends}
        ${m.score ? `<span class="msg-score" title="Score sent to ${esc(name)}">${esc(m.score.label)}</span>` : ''}
        ${open}
      </div>
      ${isOpen ? more : ''}
      ${earlier}
    </article>`;
  }

  /* ---------- KV QUOTA (2026-12-07) ----------
     The mailbox is on Cloudflare's free plan: 100,000 reads and 1,000 lists a day, counted from 00:00 UTC (7 pm here,
     in winter); when one runs out, that kind of call fails until then, for this Inbox and the students' scores. The
     Inbox used to read every message on every 30 s refresh: with 208 messages, an Inbox left open used up the day's
     reads in about 4 hours (sooner with more). Now:
     • it tells the mailbox which messages it has (POST /inbox { have }), and only new ones are read: a refresh is about
       3 operations, not 210. What can change on a message it has (its computer, its score) comes with the list, and
       `r` (kept as m._r) says how new that is, so a list a minute old can't take back a score just given.
     • it refreshes every minute while the teacher is using the page (KV can take that long to show a new message
       anyway), every 5 minutes once the page has sat untouched for 5 minutes, never while the tab is hidden, and
       at once when the teacher comes back to it. ↻ Refresh is as cheap as any refresh.
     An older mailbox (no POST /inbox) is asked the old way. */
  let oldMailbox = false, loading = false, lastLoad = 0;
  async function askInbox() {
    if (!oldMailbox) {
      const r = await C.mailbox('/inbox', { method: 'POST', password: pw, body: { have: items.map(m => m.id) } });
      if (r.status !== 404 && r.status !== 405) return r;
      oldMailbox = true;
    }
    return C.mailbox('/inbox', { password: pw });
  }
  // the answer's list → the messages: one the Inbox has ({ id, same }) is the one here, with its computer and score
  // from the list when they are newer than what the Inbox has
  function mergeItems(list) {
    const had = new Map(items.map(m => [m.id, m]));
    return list.map(e => {
      if (!e || typeof e.id !== 'string') return null;
      if (!e.same) { const m = Object.assign({}, e); m._r = Number(m.r) || 0; delete m.r; return m; }
      const m = had.get(e.id);
      if (!m) return null;           // deleted here while the mailbox answered (if it is still there, it is read next time)
      if (Number(e.r) > (m._r || 0)) {
        m._r = Number(e.r);
        if (e.dev) m.dev = e.dev; else delete m.dev;
        if (e.score) m.score = e.score; else delete m.score;
      }
      return m;
    }).filter(Boolean);
  }

  async function load(quiet) {
    if (!quiet) $('#list').innerHTML = '<p class="loading">Opening the Inbox…</p>';
    const asked = pw;
    loading = true; lastLoad = Date.now();
    let r;
    try { r = await askInbox(); } finally { loading = false; }
    if (pw !== asked) return;        // locked (or another password typed) while the mailbox answered
    if (r.status === 401 || r.status === 429) { forgetPw(); pw = ''; hideViewer(); showLogin(r.body.error || 'Wrong password.'); return; }
    if (!r.ok) {
      $('#list').innerHTML = `<div class="empty-card"><b>Couldn't reach the mailbox.</b><br>${r.blocked ? 'This network may block it, or it is offline.' : esc(r.body.error || 'Try again.')}</div>`;
      return;
    }
    $('#login').hidden = true; $('#refresh').hidden = false; $('#lock').hidden = false; $('#note').hidden = false;
    items = mergeItems(r.body.items || []);
    loaded = true;
    const changed = adoptPrefs(r.body);
    fileMessages();                                   // BINS: every message into its bin
    // the 30 s refresh never redraws a line's score box while a score is being typed in it (nor a bin's name, a menu)
    const typing = quiet && document.activeElement && document.activeElement.closest
      && document.activeElement.closest('#list form[data-score-for], #list [data-rename-bin], #list select');
    if (!typing) render({ keepPanel: quiet && !changed });
    route();
  }

  /* ---------- THE CLASSROOM VIEW (2026-11-29, the user: "instead of opening them in the app and then having that
     shared file now in their app — have the teacher open it in a classroom view. Have the sender's name at the top
     of the file, the teacher looks at it there, and then clicks back in the same way the student would") ----------
     Rhythm Poetry, Song Writer and (2026-12-01) Ostinato Builder work opens INSIDE the Inbox, the way an app opens inside the Classroom for a
     student: a bar with "◀ Inbox" and the sender's name, the app below. The app is its own Preview frame
     (?embed=preview — the frame Rhythm Poetry's and Song Writer's Library previews use): it reads the student's
     link and shows the work, held in the frame's memory only, so nothing is added to the teacher's library and
     nothing the teacher has open changes. #/m/<message id> keeps the place, so the browser's Back works too.
     Any other link still opens in a new tab. */
  // #pair=: a Music Stand arrangement (2026-12-03), opened in the stand's own ?embed=preview view (chain.js: shared with My Work)
  const VIEW_APPS = C.VIEW_APPS, viewable = C.viewableWork;
  // CHAINS (2026-12-06): a chain a student sent (classroom-core.js) opens here too, every part, one score
  // STATS (2026-12-07): a Melody Reader assignment's table, drawn here (stats.js)
  const opensHere = m => !!m && (C.isChainLink(m.link) || C.isStatsLink(m.link) || viewable(C.parseLink(m.link)));
  const SIDE_WORD = { rhythm: 'Rhythm', poetry: 'Poem' };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let viewing = null;
  const viewer = $('#viewer');
  const pageTitle = document.title;

  function frameApi(frame, name) {
    try { const w = frame.contentWindow; return w && w[name] ? w[name] : null; } catch (e) { return null; }
  }

  /* ---------- ← → THROUGH EVERYONE'S WORK (2026-12-01, the user: "a left and right arrow, the right arrow moves to
     the next message up, and the left arrow moves to the next message down … this allows the teacher to quickly look
     through all the assignments") ----------
     The arrows walk the work that opens here, in the order of the list as it is showing (the class tab picked),
     stepping over check-ins and links that open in a new tab. The list is newest first, so → (up) is the next one
     sent after this and ← (down) the one before; the count between them goes the same way (1 = the first sent).
     At either end that arrow greys out. The keyboard's ← → do the same while the page (not the work) has the keys,
     e.g. after pressing an arrow. Each step replaces the place in the browser's history, so Back still goes
     straight to the Inbox. Every message gets a fresh frame: the apps' openLink keeps some of the last work's look
     (Song Writer's held layout, Ostinato Builder's show), so one student's work never opens with another's. */
  const ARROW = {
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  function walk() {
    // ONE THING, SENT AGAIN: the lines showing (the newest of each thing; an opened thing's earlier sends after it)
    const list = grouping() ? linesOf(groupsOf(shownItems())) : shownItems();
    const pool = list.some(x => x.id === viewing) ? list : items;
    const seq = pool.filter(opensHere);
    const at = seq.findIndex(x => x.id === viewing);
    return { seq, at, up: at > 0 ? seq[at - 1] : null, down: at >= 0 && at < seq.length - 1 ? seq[at + 1] : null };
  }
  function drawNav() {
    drawSendNo();
    const nav = viewer.querySelector('.viewer-nav');
    if (!nav) return;
    const w = walk();
    nav.hidden = w.seq.length < 2 || w.at < 0;
    if (nav.hidden) return;
    const set = (dir, to) => {
      const b = nav.querySelector(`[data-go="${dir}"]`);
      b.disabled = !to;
      b.title = to ? `${dir === 'up' ? 'Up' : 'Down'} the list: ${who(to)}’s work${to.item ? ' · ' + to.item : ''}`
        : dir === 'up' ? 'This is the newest' : 'This is the oldest';
      b.setAttribute('aria-label', to ? `${dir === 'up' ? 'Next message up' : 'Next message down'}: ${who(to)}` : b.title);
    };
    set('up', w.up);
    set('down', w.down);
    nav.querySelector('.viewer-count').textContent = `${w.seq.length - w.at} of ${w.seq.length}`;
  }
  // ONE THING, SENT AGAIN: which send of its thing this is, in the bar ("send 2 of 3", in yellow; the newest says so). Drawn
  // again by the refresh (a newer send can come in while it is open)
  function drawSendNo() {
    const el = viewer.querySelector('.viewer-send'), m = viewing && known(viewing);
    if (!el) return;
    const g = m && groupWith(m);
    el.hidden = !g;
    if (!g) return;
    const total = g.earlier.length + 1, no = g.head.id === m.id ? total : total - 1 - g.earlier.findIndex(x => x.id === m.id);
    el.textContent = no === total ? `the newest of ${total} sends` : `send ${no} of ${total}`;
    el.classList.toggle('older', no !== total);
    el.title = no === total ? `${who(m)} sent this ${total} times: this is the last one` : `${who(m)} sent this again later: this is an earlier send`;
  }
  function go(dir) {
    const to = walk()[dir];
    if (!to) return;
    history.replaceState(null, '', '#/m/' + encodeURIComponent(to.id));
    showViewer(to, dir);
  }

  // from: 'up' / 'down' when an arrow brought it here (that arrow keeps the keys, so the next press goes on)
  function showViewer(m, from) {
    if (viewing === m.id) { drawNav(); return; }
    const link = C.parseLink(m.link);
    if (!opensHere(m)) { back(); return; }
    stopFrame();
    viewing = m.id;
    // ONE THING, SENT AGAIN: an earlier send opens its thing in the list (the arrows walk it; Back lands on it)
    const g = groupWith(m);
    if (g && g.head.id !== m.id && !sendsOpen.has(g.key)) { sendsOpen.add(g.key); render({ keepPanel: true }); }
    const isChain = C.isChainLink(m.link), isStats = C.isStatsLink(m.link);
    const apiName = isChain || isStats ? '' : VIEW_APPS[link.app.name];
    const src = isChain || isStats ? '' : new URL(link.url).pathname + '?embed=preview';
    const item = m.item || (isChain ? 'A chain' : isStats ? 'Stats' : link.app.name), own = ownOf(m), name = who(m);
    const icon = isChain ? '<span>🔗</span>' : C.iconHtml(isStats ? C.statsApp(m.link) : link.app);
    // the bar in the message's colour (CLASSES): the teacher's class its student is in, else the class it came from
    viewer.innerHTML = `<div class="player viewer" style="${paint(colorOf(m) || 'blue')}">
      <div class="player-bar"><a class="back" href="${esc(place)}">◀ ${mode === 'bin' && binById(openBin) ? esc(binById(openBin).name) : mode === 'bins' ? 'Bins' : mode === 'board' ? 'Board' : mode === 'boards' ? 'Boards' : 'Inbox'}</a>
        <span class="player-title viewer-title"><span class="player-icon">${icon}</span>
          <span class="viewer-names"><b class="viewer-name"${name !== m.name ? ` title="They typed “${esc(m.name)}”"` : ''}>${esc(name)}</b>
            <small class="viewer-sub">${esc(item)}${m.className ? ' · ' + esc(m.className) : ''}${own ? ' · ' + esc(own.name) : ''} · ${esc(when(m.at))}</small></span><span class="viewer-send" hidden></span></span>
        ${isChain ? '<span class="chain-dots" role="group" aria-label="The parts of this work" hidden></span>' : ''}
        <span class="viewer-sides" role="group" aria-label="Which part" hidden></span>
        ${m.scorable ? scoreBox(m, 'viewer-score') : ''}
        <span class="viewer-nav" role="group" aria-label="Other students' work" hidden>
          <button type="button" class="viewer-go" data-go="down">${ARROW.down}</button>
          <span class="viewer-count" aria-live="polite"></span>
          <button type="button" class="viewer-go" data-go="up">${ARROW.up}</button></span></div>
      ${m.message ? `<div class="player-note">💬 ${esc(m.message)}</div>` : ''}
      ${isChain ? `<div class="viewer-body chain-stage"><div class="viewer-wait" role="status">Opening ${esc(name)}'s work…</div></div></div>`
      : isStats ? `<div class="viewer-body st-view"><div class="viewer-wait" role="status">Opening ${esc(name)}'s table…</div></div></div>`
      : `<div class="viewer-body">
        <iframe class="player-frame" title="${esc(name)}'s work" src="${esc(src)}" allow="autoplay"></iframe>
        <div class="viewer-wait" role="status">Opening ${esc(name)}'s work…</div></div></div>`}`;
    document.body.classList.add('viewing');
    viewer.hidden = false;
    document.title = name + '’s work · Inbox';
    drawNav();
    // came by an arrow: straight into this one's score box (type, then ← → or Enter), else the arrow keeps the keys
    if (from) {
      const nav = viewer.querySelector('.viewer-nav'), box = viewer.querySelector('.viewer-score .score-in');
      const b = nav.querySelector(`[data-go="${from}"]:not(:disabled)`) || nav.querySelector('[data-go]:not(:disabled)');
      if (box) { box.focus(); box.select(); } else if (b) b.focus();
    }
    if (isChain) { openChain(m, own); return; }
    if (isStats) { showBook(m, viewer.querySelector('.st-view'), [{ title: '', link: m.link }]); return; }
    const frame = viewer.querySelector('iframe'), wait = viewer.querySelector('.viewer-wait');
    frame.addEventListener('load', async () => {
      let A = null;
      for (let i = 0; i < 100 && !(A = frameApi(frame, apiName)); i++) await sleep(50);
      if (viewing !== m.id) return;
      let info = null;
      try { info = A && A.openLink ? await A.openLink(m.link) : null; } catch (e) { console.error('Inbox view:', e); }
      if (viewing !== m.id) return;
      if (!info || !info.ok) {
        wait.innerHTML = `<span><b>This work couldn't be opened here.</b><br>
          <a href="${esc(link.url)}" target="_blank" rel="noopener">Open it in ${esc(link.app.name)} ↗</a> (that adds it to your library)</span>`;
        return;
      }
      wait.hidden = true;
      showSides(info, A);
      // the work gets the keys (Space plays, Esc goes back), unless the bar has them: the teacher is flipping or scoring
      const bar = viewer.querySelector('.player-bar');
      if (!(bar && bar.contains(document.activeElement))) try { frame.contentWindow.focus(); } catch (e) { /* fine */ }
    }, { once: true });
  }

  // a Rhythm Poetry work with both sides (a two-sided lesson): Rhythm | Poem in the bar
  function showSides(info, A) {
    const box = viewer.querySelector('.viewer-sides');
    if (!box || !A.showSide || !info.sides || info.sides.length < 2) return;
    const draw = now => {
      box.innerHTML = now.sides.map(s => `<button type="button" data-side="${s}" class="${s === now.side ? 'on' : ''}" aria-pressed="${s === now.side}">${SIDE_WORD[s] || s}</button>`).join('');
    };
    draw(info);
    box.hidden = false;
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-side]');
      if (b) draw(A.showSide(b.dataset.side));
    });
  }

  /* CHAINS (2026-12-06, the user: "when they send to teacher — the teacher sees it in the same way — flipping back and
     forth and then giving them one grade for the entire thing"): a chain opens as the student had it, with the same
     arrows at the middle of the left and right edges and numbered dots in the bar (chain.js chainView); the line
     under the name says which part is showing. The score in the bar is for the whole chain, and ← N of M → still go
     from student to student. */
  let chainNow = null;
  function openChain(m, own) {
    const stage = viewer.querySelector('.chain-stage'), sub = viewer.querySelector('.viewer-sub');
    const rest = [m.className, own && own.name, when(m.at)].filter(Boolean).join(' · ');
    C.readChain(m.link).then(ch => {
      if (viewing !== m.id || !stage.isConnected) return;
      const wait = stage.querySelector('.viewer-wait');
      if (!ch) { wait.innerHTML = '<span><b>This work couldn\'t be opened here.</b></span>'; return; }
      if (onlySongs(ch.parts)) {                       // EVERY SONG ON ONE PAGE (below)
        stage.className = 'viewer-body st-view';
        sub.textContent = `${ch.parts.length} songs · ${rest}`;
        showBook(m, stage, ch.parts);
        return;
      }
      wait.remove();
      chainNow = C.chainView({ stage, dots: viewer.querySelector('.chain-dots'), sides: viewer.querySelector('.viewer-sides'),
        parts: ch.parts, who: who(m),
        onPart: (i, p) => { sub.textContent = `${i + 1} of ${ch.parts.length}: ${p.title} · ${rest}`; },
        // the work gets the keys, unless the bar has them (the teacher is flipping or scoring)
        onReady: (i, frame) => {
          const bar = viewer.querySelector('.player-bar');
          if (!(bar && bar.contains(document.activeElement))) try { frame.contentWindow.focus(); } catch (e) { /* fine */ }
        } });
      chainNow.show(0);
    });
  }

  /* EVERY SONG ON ONE PAGE (2026-12-09, Melody Reader Design/CLASSROOM-BOARDS.md §4, §6): a send of Melody Reader
     songs — a chain of only them, or one — opens as the page the student saw in 📊 Check my stats (stats.js
     C.statsBookHtml): the summary, then each song's best and table, ▶ Open the music under each. Brought here by a
     name on a board (openAt: that song's assignment id), it opens at that song. The score in the bar is the same
     10-point score, for the whole send. A chain with other apps in it still flips (chainView), its songs as tables. */
  let openAt = '';
  const onlySongs = parts => parts.length > 0 && parts.every(p => p.app === 'Melody Reader' && (!p.link || C.isStatsLink(p.link)));
  async function showBook(m, box, parts) {
    const songs = await Promise.all(parts.map(async (p, k) => {
      const card = p.link ? await C.readStats(p.link) : null;
      return { n: k + 1, title: p.title || (card && card.title) || 'Song', card };
    }));
    if (viewing !== m.id || !box || !box.isConnected) return;
    const at = openAt ? songs.findIndex(s => s.card && s.card.id === openAt) : -1;
    openAt = '';
    if (!songs.some(s => s.card) && parts.length === 1) { box.innerHTML = '<div class="viewer-wait"><b>This table couldn\'t be opened here.</b></div>'; return; }
    box.innerHTML = C.statsBookHtml(songs, { music: true, id: 'vb', now: songs.length > 1 ? at : -1 });
    C.wireStatsBook(box);
    const to = at > 0 && box.querySelector('#vb-' + at);
    if (to) to.scrollIntoView({ block: 'start' });
  }

  function stopFrame() {
    if (chainNow) { chainNow.stopAll(); chainNow = null; }
    const frame = viewer.querySelector('iframe');
    if (!frame) return;
    Object.values(VIEW_APPS).forEach(n => { const A = frameApi(frame, n); if (A && A.stop) try { A.stop(); } catch (e) { /* fine */ } });
  }
  function hideViewer() {
    if (viewer.hidden && !viewing) return;
    if (document.activeElement && viewer.contains(document.activeElement)) document.activeElement.blur();
    stopFrame();
    const last = viewing;
    viewing = null;
    viewer.innerHTML = '';
    viewer.hidden = true;
    document.body.classList.remove('viewing');
    document.title = pageTitle;
    // back in the list where the arrows left off: the last one looked at, in sight and lit for a moment
    const row = last && [...document.querySelectorAll('#list .msg')].find(a => a.dataset.id === last);
    if (row) {
      row.scrollIntoView({ block: 'nearest' });
      row.classList.add('just-seen');
      setTimeout(() => row.classList.remove('just-seen'), 1800);
    }
  }
  // back from the work: to where it was opened from (the list, or a bin)
  function back() { if ((location.hash || '#/') !== place) location.hash = place; else hideViewer(); }

  const askedFor = new Set();
  function route() {
    const h = location.hash || '#/';
    const hit = /^#\/m\/(.+)$/.exec(h);
    const id = hit ? decodeURIComponent(hit[1]) : null;
    const m = id && pw ? known(id) : null;
    if (m) { showViewer(m); return; }
    // A YEAR: older work opened by its address (a reload, a link): read it whole, then try again
    if (id && pw && loaded && MESSAGE_ID.test(id) && !askedFor.has(id)) {
      askedFor.add(id);
      C.mailbox('/messages', { method: 'POST', password: pw, body: { ids: [id] } }).then(r => {
        const e = r.ok && Array.isArray(r.body.items) && r.body.items.find(x => x && x.id === id);
        if (e) { const w = Object.assign({}, e); w._r = Number(w.r) || 0; delete w.r; full.set(id, w); }
        route();
      });
      return;
    }
    // BINS: the page under the work: the messages, the Bins, one bin
    // BOARDS: #/boards, #/board/<key> (CLASS BOARDS; an old #/board/<class>/<switch> finds its board)
    const bh = /^#\/b\/([A-Z0-9]{5})$/.exec(h), bd = /^#\/board\/([^/]+)(?:\/([^/]+))?$/.exec(h);
    const next = bh ? 'bin' : h === '#/bins' ? 'bins' : h === '#/boards' ? 'boards' : bd ? 'board' : 'messages', nextBin = bh ? bh[1] : null;
    const nextBoard = bd ? (bd[2] ? decodeURIComponent(bd[1]) + '|' + decodeURIComponent(bd[2]) : decodeURIComponent(bd[1])) : null;
    if (!hit) place = next === 'messages' ? '#/' : h;
    if (next !== mode || nextBin !== openBin || nextBoard !== openBoard) {
      if (nextBoard !== openBoard) boardEdit = false;        // BOARDS' ✎ Edit: off on another board, or away from them
      mode = next; openBin = nextBin; openBoard = nextBoard; picked.clear(); wiggle = null;
      if (loaded) { render({ keepPanel: true }); window.scrollTo(0, 0); }
    }
    hideViewer();
    if (id && pw && items.length) history.replaceState(null, '', place);      // gone (deleted, or 30 days old)
  }
  window.addEventListener('hashchange', route);
  // Esc goes back to the Inbox (and from inside the frame: the apps call ClassroomViewer.back); ← → walk the work
  document.addEventListener('keydown', e => {
    if (!viewing || document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') { e.preventDefault(); back(); return; }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey
        && !(e.target.closest && e.target.closest('input, textarea, select, [contenteditable]'))) {
      e.preventDefault();
      go(e.key === 'ArrowRight' ? 'up' : 'down');
    }
  });
  viewer.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && !b.disabled) go(b.dataset.go); });

  // SCORES: the score boxes (the bar over the work, an opened line). Enter sends; the button says what will happen.
  let scoring = false;
  document.addEventListener('submit', async e => {
    const form = e.target.closest && e.target.closest('form[data-score-for]');
    if (!form) return;
    e.preventDefault();
    if (scoring) return;
    scoring = true;
    try { await submitScore(form); } finally { scoring = false; }
  });
  document.addEventListener('input', e => { const form = e.target.closest && e.target.closest('form[data-score-for]'); if (form) scoreState(form); });
  // ← → in the bar's score box: its score goes (when it changed), then on to the next message — a quick scoring pass
  viewer.addEventListener('keydown', async e => {
    if (!e.target.matches('.viewer-score .score-in') || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')
        || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    e.stopPropagation();
    if (scoring) return;
    scoring = true;
    let sent = false;
    try { sent = await submitScore(e.target.form); } finally { scoring = false; }
    if (sent) go(e.key === 'ArrowRight' ? 'up' : 'down');
  });
  window.ClassroomViewer = { back };

  $('#login').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    pw = f.pw.value;
    if (!pw) { $('#login-msg').textContent = 'Type the password.'; return; }
    try { (f.remember.checked ? localStorage : sessionStorage).setItem(PW_KEY, pw); } catch (err) { /* fine */ }
    f.pw.value = '';
    load();
  });
  $('#refresh').addEventListener('click', () => { load(); if (mode === 'bins' || mode === 'bin') loadOlder(true); if (isBoards()) loadGates(true); });
  $('#lock').addEventListener('click', () => {
    if (saveTimer) pushPrefs();         // a change to the classes not sent yet goes first (it reads the password now)
    forgetPw(); pw = ''; items = []; older = []; full.clear(); olderAt = 0; hideViewer(); showLogin('Locked. The password is forgotten on this computer.');
  });
  $('#filters').addEventListener('click', e => {
    if (e.target.closest('#classes-edit')) {
      editing = !editing;
      render();
      if (editing) { const f = document.querySelector('#cp-add [name=cls]'); if (f && !prefs.classes.length) f.focus(); }
      else $('#classes-edit').focus();
      return;
    }
    const b = e.target.closest('[data-filter]');
    if (b && b.dataset.filter !== filter) { filter = b.dataset.filter; picked.clear(); render({ keepPanel: true }); }
  });

  // ✎ Edit's panel: a colour for any class; add, rename, delete the teacher's own
  $('#classes').addEventListener('click', e => {
    const dot = e.target.closest('[data-color]');
    if (dot) {
      const id = dot.dataset.for, color = dot.dataset.color, own = prefs.classes.find(k => k.id === id), k = core.find(x => x.id === id);
      if (own) own.color = color;
      else if (k) { if (color === k.color) delete prefs.colors[id]; else prefs.colors[id] = color; }
      else return;
      savePrefs();
      render();
      const again = document.querySelector(`#classes [data-for="${CSS.escape(id)}"][data-color="${color}"]`);
      if (again) again.focus();
      return;
    }
    const rm = e.target.closest('[data-remove]');
    const k = rm && prefs.classes.find(x => x.id === rm.dataset.remove);
    if (!k) return;
    const n = prefs.bins.filter(b => b.cls === k.id).length;
    if (!confirm(`Delete the class “${k.name}”?\n\n${n ? (n === 1 ? 'The bin in it goes' : `The ${n} bins in it go`) + ' back to Not in a class. ' : ''}No messages or bins are deleted.`)) return;
    prefs.classes = prefs.classes.filter(x => x !== k);
    Object.keys(prefs.students).forEach(key => { if (prefs.students[key] === k.id) delete prefs.students[key]; });
    prefs.bins.forEach(b => { if (b.cls === k.id) b.cls = ''; });
    savePrefs();
    render();
  });
  // rename: when the name box is left or Enter is pressed. Only the tabs and list are drawn again, so a click on
  // something else in the panel (which is what left the box) still lands
  $('#classes').addEventListener('change', e => {
    // GRADES: a class's grade picked (the first choice = the guess from its students)
    const sel = e.target.closest('[data-grade-for]');
    if (sel) {
      const k = prefs.classes.find(x => x.id === sel.dataset.gradeFor);
      if (!k) return;
      if (sel.value) k.grade = sel.value; else delete k.grade;
      savePrefs();
      render({ keepPanel: true });
      toast(`${k.name} counts in ${k.grade === 'mixed' ? 'each student’s own grade' : sel.value ? gradeName(k.grade) : 'the grade its students send from'} now`);
      return;
    }
    const inp = e.target.closest('[data-rename]');
    const k = inp && prefs.classes.find(x => x.id === inp.dataset.rename);
    if (!k) return;
    const name = inp.value.trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!name) { inp.value = k.name; return; }
    if (name !== k.name) { k.name = name; savePrefs(); render({ keepPanel: true }); }
  });
  $('#classes').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('[data-rename]')) { e.preventDefault(); e.target.blur(); } });
  $('#classes').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target.elements.cls, name = f.value.trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!name) { f.focus(); return; }
    if (core.concat(prefs.classes).some(k => normName(k.name) === normName(name))) { toast(`There is already a class called ${name}`); f.select(); return; }
    if (prefs.classes.length >= 60) { toast('That’s as many classes as the Inbox keeps'); return; }
    // the first colour no class has yet
    const used = new Set(core.map(coreColor).concat(prefs.classes.map(k => k.color)));
    const color = (PALETTE.find(c => !used.has(c.id)) || PALETTE[prefs.classes.length % PALETTE.length]).id;
    prefs.classes.push({ id: 'own_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, color });
    savePrefs();
    render();
    const again = document.querySelector('#cp-add [name=cls]');
    if (again) again.focus();
  });

  // the tick boxes: one message, or every one shown; then Move to <class>
  $('#picker').addEventListener('change', e => {
    if (e.target.id !== 'pick-all') return;
    pickPool().forEach(m => { if (e.target.checked) picked.add(m.id); else picked.delete(m.id); });
    render({ keepPanel: true });
    $('#pick-all').focus();
  });
  $('#picker').addEventListener('click', e => {
    const mv = e.target.closest('[data-move]');
    if (mv) { moveTo(mv.dataset.move); return; }
    if (e.target.closest('[data-unpick]')) { picked.clear(); render({ keepPanel: true }); return; }
    if (e.target.closest('[data-open-edit]')) {
      editing = true;
      render();
      const f = document.querySelector('#cp-add [name=cls]');
      if (f) { f.scrollIntoView({ block: 'nearest' }); f.focus(); }
    }
  });
  // THE CHECK: "Also sent today: …" → check that one instead
  $('#list').addEventListener('click', e => {
    const to = e.target.closest('[data-check-to]');
    if (!to) return;
    const key = to.dataset.checkBox;
    checkPick.set(key, to.dataset.checkTo);
    render({ keepPanel: true });
    const again = [...document.querySelectorAll('#list [data-check]')].find(x => x.dataset.check === key);
    if (again) again.focus({ preventScroll: true });
  });
  $('#list').addEventListener('change', e => {
    // THE CHECK: what a box of bins is checked for (found by itself, a thing, or none)
    const ck = e.target.closest('[data-check]');
    if (ck) {
      const v = ck.value, key = ck.dataset.check;
      if (v === 'auto') checkPick.delete(key); else checkPick.set(key, v === 'none' ? '' : v.slice(2));
      render({ keepPanel: true });
      const again = [...document.querySelectorAll('#list [data-check]')].find(x => x.dataset.check === key);
      if (again) again.focus({ preventScroll: true });
      return;
    }
    if (binChange(e)) return;
    const box = e.target.closest('[data-pick]');
    if (!box) return;
    if (box.checked) picked.add(box.dataset.pick); else picked.delete(box.dataset.pick);
    const row = box.closest('.msg, .bin-card');
    if (row) row.classList.toggle('is-picked', box.checked);
    drawPicker(pickPool());
  });

  // BINS: a bin's name, class, Join; one message to another bin
  function binChange(e) {
    const t = e.target;
    if (t.matches('[data-rename-bin]')) {
      const b = binById(t.dataset.renameBin);
      if (b && renameBin(b, t.value)) { render({ keepPanel: true }); toast(b.named ? `The bin is called ${b.name} now` : `Back to the name on the first work: ${b.name}`); }
      else if (b) t.value = b.name;
      return true;
    }
    if (t.matches('[data-bin-class]')) {
      const b = binById(t.dataset.binClass);
      if (!b) return true;
      b.cls = prefs.classes.some(k => k.id === t.value) ? t.value : '';
      savePrefs();
      render({ keepPanel: true });
      toast(b.cls ? `${b.name} is in ${ownName(b.cls)} now` : `${b.name} is in no class now`);
      const again = document.querySelector('[data-bin-class]');
      if (again) again.focus();
      return true;
    }
    if (t.matches('[data-join]')) {
      const keep = binById(t.dataset.join), gone = binById(t.value);
      if (!keep || !gone) return true;
      if (!confirm(`Put ${gone.name}’s bin (${gone.id}) into ${keep.name}’s bin (${keep.id})?\n\nIts work and computers come here, and ${gone.id} goes away.`)) { t.value = ''; return true; }
      joinBins(keep, gone);
      render({ keepPanel: true });
      toast(`${gone.name}’s bin is part of ${keep.name}’s now`);
      return true;
    }
    if (t.matches('[data-move-msg]')) {
      const m = known(t.dataset.moveMsg);
      if (!m || !t.value) return true;
      const to = moveMessage(m, t.value);
      render({ keepPanel: true });
      toast(t.value === 'new' ? `A new bin: ${to.name} (${to.id})` : m.dev ? `Everything from that computer is in ${to.name}’s bin now` : `Moved to ${to.name}’s bin`);
      return true;
    }
    return false;
  }
  $('#list').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-rename-bin]')) { e.preventDefault(); e.target.blur(); } });
  $('#list').addEventListener('click', e => {
    const j = e.target.closest('[data-join-to]');
    if (j) {
      const keep = binById(openBin), gone = binById(j.dataset.joinTo);
      if (!keep || !gone || !confirm(`Put ${gone.name}’s bin (${gone.id}) into this one (${keep.id})?\n\nIts work and computers come here, and ${gone.id} goes away.`)) return;
      joinBins(keep, gone);
      render({ keepPanel: true });
      toast(`${gone.name}’s bin is part of this one now`);
      return;
    }
    const d = e.target.closest('[data-delete-bin]');
    const b = d && binById(d.dataset.deleteBin);
    if (!b || d.disabled) return;
    if (!confirm(`Delete ${b.name}’s bin (${b.id})?\n\nIf ${b.devs.length ? 'its computer sends' : 'they send'} again, a new bin is made.`)) return;
    deleteBin(b);
    location.hash = '#/bins';
    toast(`${b.name}’s bin is deleted`);
  });

  /* ---------- MERGE: the wiggle and the drag (Bins page) ----------
     The move arrows at a bin card's top right make it wiggle; pressing them again (Done), Done in the bar, Esc or a
     click anywhere else stops it. A wiggling card is dragged with pointer events (mouse, touch screen, pen alike): a
     copy follows the pointer, the card under it lights up, the page scrolls near the top and bottom, and letting go
     over another card puts the wiggling bin into that one (mergeBins). Every other card says ⤵ Here meanwhile: a
     press does the same (for the keyboard, or a drag that's awkward on a long page). The notice offers ↶ Undo. */
  const binCardOf = id => document.querySelector(`#list .bin-card[data-bin="${id}"]`);
  function setWiggle(id) {
    wiggle = id;
    render({ keepPanel: true });
    const card = id && binCardOf(id);
    const again = card ? card.querySelector('[data-grab]') : null;
    if (again) again.focus({ preventScroll: true });
  }
  function stopWiggle(focusId) {
    if (drag) endDrag(false);
    if (!wiggle) return;
    const was = wiggle;
    wiggle = null;
    render({ keepPanel: true });
    const card = binCardOf(focusId || was), again = card && card.querySelector('[data-grab]');
    if (again && focusId !== false) again.focus({ preventScroll: true });
  }
  function dropInto(keep, gone) {
    const before = JSON.stringify(prefs), name = gone.name;
    wiggle = null;
    mergeBins(keep, gone);
    render({ keepPanel: true });
    const card = binCardOf(keep.id);
    if (card) { card.classList.add('just-merged'); card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    toast(`${name}’s work is in ${keep.name}’s bin now`, { label: '↶ Undo', run: () => {
      prefs = tidyPrefs(JSON.parse(before));
      fileMessages();                       // anything that came in meanwhile
      savePrefs();
      render({ keepPanel: true });
      toast(`${name}’s bin is back`);
    } });
  }
  $('#list').addEventListener('click', e => {
    const g = e.target.closest('[data-grab]');
    if (g) { if (wiggle === g.dataset.grab) stopWiggle(g.dataset.grab); else setWiggle(g.dataset.grab); return; }
    if (e.target.closest('[data-grab-stop]')) { stopWiggle(); return; }
    const h = e.target.closest('[data-drop-into]');
    const keep = h && binById(h.dataset.dropInto), gone = binById(wiggle);
    if (keep && gone && keep !== gone) dropInto(keep, gone);
  });

  let dragEnded = 0;            // when a drag let go: the click that comes with it opens nothing
  // the pointer down on the wiggling card: a drag once it moves a little (a tap does nothing)
  $('#list').addEventListener('pointerdown', e => {
    if (!wiggle || drag || mode !== 'bins' || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const card = e.target.closest('.bin-card.wiggling');
    if (!card || e.target.closest('button, input, label')) return;
    e.preventDefault();         // no text picked up on the way
    drag = { id: card.dataset.bin, card, pid: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY,
      live: false, ghost: null, over: null, dx: 0, dy: 0, raf: 0 };
    try { card.setPointerCapture(e.pointerId); } catch (err) { /* fine: the document still hears it */ }
  });
  // the browser's own link drag never starts from a wiggling card
  $('#list').addEventListener('dragstart', e => { if (wiggle && e.target.closest && e.target.closest('.bin-card.wiggling')) e.preventDefault(); });
  function liftCard() {
    const r = drag.card.getBoundingClientRect(), g = drag.card.cloneNode(true);
    g.classList.remove('wiggling', 'is-picked'); g.classList.add('bin-ghost');
    g.removeAttribute('data-bin'); g.setAttribute('aria-hidden', 'true');
    g.querySelectorAll('input, button, a').forEach(n => n.setAttribute('tabindex', '-1'));
    g.style.width = r.width + 'px'; g.style.height = r.height + 'px';
    drag.dx = drag.x0 - r.left; drag.dy = drag.y0 - r.top;
    document.body.appendChild(g);
    drag.ghost = g; drag.live = true;
    drag.card.classList.add('lifted');
    document.body.classList.add('bin-dragging');
    drag.raf = requestAnimationFrame(edgeScroll);
  }
  function moveGhost() {
    drag.ghost.style.transform = `translate(${drag.x - drag.dx}px, ${drag.y - drag.dy}px) rotate(2deg)`;
    const under = document.elementFromPoint(drag.x, drag.y);
    const card = under && under.closest ? under.closest('#list .bin-card') : null;
    const over = card && card !== drag.card ? card : null;
    if (over === drag.over) return;
    if (drag.over) drag.over.classList.remove('drop-over');
    if (over) over.classList.add('drop-over');
    drag.over = over;
  }
  // near the top (under the header, which stays put on a wide screen) or the bottom: the page scrolls
  function edgeScroll() {
    if (!drag || !drag.live) return;
    const head = document.querySelector('.t-top'), hb = head ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
    const top = hb + 50, bottom = window.innerHeight - 60;
    const v = drag.y < top ? -Math.ceil((top - drag.y) / 4) : drag.y > bottom ? Math.ceil((drag.y - bottom) / 4) : 0;
    if (v) { window.scrollBy(0, Math.max(-24, Math.min(24, v))); moveGhost(); }
    drag.raf = requestAnimationFrame(edgeScroll);
  }
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.pid) return;
    drag.x = e.clientX; drag.y = e.clientY;
    if (!drag.live) { if (Math.hypot(drag.x - drag.x0, drag.y - drag.y0) < 6) return; liftCard(); }
    moveGhost();
  });
  // drop: true = let go (over another card: into it); false = called off (Esc, the browser took the pointer)
  function endDrag(drop) {
    const d = drag;
    if (!d) return;
    drag = null;
    cancelAnimationFrame(d.raf);
    if (d.ghost) d.ghost.remove();
    d.card.classList.remove('lifted');
    if (d.over) d.over.classList.remove('drop-over');
    document.body.classList.remove('bin-dragging');
    if (d.live) dragEnded = Date.now();
    const keep = drop && d.over && binById(d.over.dataset.bin), gone = binById(d.id);
    const later = drawLater;
    drawLater = false;
    if (keep && gone && keep !== gone) dropInto(keep, gone);
    else if (later) render({ keepPanel: true });
  }
  document.addEventListener('pointerup', e => { if (drag && e.pointerId === drag.pid) endDrag(true); });
  document.addEventListener('pointercancel', e => { if (drag && e.pointerId === drag.pid) endDrag(false); });
  // a click: the one that ends a drag does nothing; while a bin wiggles, a click on it does nothing, and one anywhere
  // else (but ⤵ Here, Done and the bar) stops the wiggle; a click on another bin's card doesn't open it then
  document.addEventListener('click', e => {
    if (Date.now() - dragEnded < 400) { e.preventDefault(); e.stopPropagation(); return; }
    if (!wiggle || !e.target.closest) return;
    if (e.target.closest('[data-grab], [data-drop-into], .wiggle-bar')) return;
    if (e.target.closest('#list .bin-card.wiggling')) { e.preventDefault(); return; }
    if (e.target.closest('#list .bin-main')) e.preventDefault();
    stopWiggle(false);
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || (!wiggle && !drag) || viewing) return;
    e.preventDefault();
    stopWiggle();
  });
  $('#expand').addEventListener('click', () => {
    // ONE THING, SENT AGAIN: Expand all = every line's rest + every thing's earlier sends (those stay one line each)
    const groups = groupsOf(shownItems());
    if ($('#expand').dataset.open) groups.forEach(g => { opened.delete(g.head.id); g.earlier.forEach(x => opened.delete(x.id)); sendsOpen.delete(g.key); });
    else groups.forEach(g => { opened.add(g.head.id); if (g.earlier.length) sendsOpen.add(g.key); });
    render();
    expandBtn.focus({ preventScroll: true });                 // drawn again in its place: the keyboard stays on it
  });
  $('#list').addEventListener('click', async e => {
    // ONE THING, SENT AGAIN: "▸ 2 earlier" shows / hides the earlier sends (the line's own rest stays as it is)
    const s = e.target.closest('[data-sends]');
    if (s) {
      const k = s.dataset.sends;
      if (sendsOpen.has(k)) sendsOpen.delete(k); else sendsOpen.add(k);
      render();
      const again = [...document.querySelectorAll('#list [data-sends]')].find(x => x.dataset.sends === k);
      if (again) again.focus({ preventScroll: true });
      return;
    }
    const b = e.target.closest('[data-delete]');
    if (!b) {
      // anywhere on the line but its Open button and its tick box opens / closes the rest
      const line = !e.target.closest('a, .msg-pick') && e.target.closest('.msg-line');
      if (!line) return;
      if (!e.target.closest('[data-toggle]') && String(window.getSelection ? window.getSelection() : '').length) return;   // selecting text
      const id = line.parentElement.dataset.id;
      if (opened.has(id)) opened.delete(id); else opened.add(id);
      render();
      // from the keyboard (Enter / Space on the name), keep the place: the line was drawn again
      const again = e.detail === 0 && [...document.querySelectorAll('#list .msg')].find(a => a.dataset.id === id);
      if (again) again.querySelector('[data-toggle]').focus();
      return;
    }
    const m = known(b.dataset.delete);
    if (!m || !confirm(`Delete ${who(m)}'s message? This can't be undone.`)) return;
    b.disabled = true;
    const r = await C.mailbox('/inbox/' + encodeURIComponent(m.id), { method: 'DELETE', password: pw });
    if (r.ok) {
      items = items.filter(x => x !== m); opened.delete(m.id);
      full.delete(m.id); older = older.filter(o => o.id !== m.id);          // A YEAR
      if (m.id in prefs.pins) { delete prefs.pins[m.id]; savePrefs(); }
      render();
    }
    else { b.disabled = false; alert(r.body.error || 'Couldn\'t delete it. Try again.'); }
  });
  // KV QUOTA: every minute while the page is in use, every 5 once it has sat untouched 5 minutes, never hidden;
  // the tab shown again, or a touch after 5 minutes away, refreshes at once (at most once a minute)
  const IN_USE_EVERY = 60000, AWAY_AFTER = 300000, AWAY_EVERY = 300000;
  let lastTouch = Date.now();
  const due = every => !!pw && !loading && $('#login').hidden && Date.now() - lastLoad >= every;
  const touched = () => {
    const back = Date.now() - lastTouch >= AWAY_AFTER;
    lastTouch = Date.now();
    if (back && due(IN_USE_EVERY)) load(true);
  };
  ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'].forEach(t => document.addEventListener(t, touched, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && due(IN_USE_EVERY)) load(true); });
  setInterval(() => {
    if (document.visibilityState === 'visible' && due(Date.now() - lastTouch < AWAY_AFTER ? IN_USE_EVERY : AWAY_EVERY)) load(true);
  }, 10000);

  route();                    // the page the address names (#/bins, #/b/<id>), before the first drawing
  pw = readPw();
  if (pw) load(); else showLogin();
})();
