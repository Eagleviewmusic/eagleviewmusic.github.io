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

  const blankPrefs = () => ({ v: 1, at: 0, classes: [], colors: {}, students: {} });
  function tidyPrefs(p) {
    const out = blankPrefs();
    if (!p || typeof p !== 'object') return out;
    out.at = Number(p.at) || 0;
    (Array.isArray(p.classes) ? p.classes : []).slice(0, 60).forEach(k => {
      if (!k || typeof k.id !== 'string' || !/^own_[a-z0-9]{1,24}$/.test(k.id) || out.classes.some(x => x.id === k.id)) return;
      const name = String(k.name || '').trim().slice(0, 40);
      if (name) out.classes.push({ id: k.id, name, color: isColor(k.color) ? k.color : 'blue' });
    });
    if (p.colors && typeof p.colors === 'object') Object.keys(p.colors).forEach(id => { if (isColor(p.colors[id])) out.colors[id] = p.colors[id]; });
    if (p.students && typeof p.students === 'object') Object.keys(p.students).forEach(key => {
      if (out.classes.some(k => k.id === p.students[key])) out.students[key] = p.students[key];
    });
    return out;
  }
  let prefs = (() => { try { return tidyPrefs(JSON.parse(localStorage.getItem(PREFS_KEY) || 'null')); } catch (e) { return blankPrefs(); } })();
  let core = [];               // the Classroom's classes, [{ id, name, color }], from lessons.json
  let mailboxKeeps = null;     // the mailbox keeps the classes: true, false (an older mailbox), null (not known yet)
  let editing = false, loaded = false, saveTimer = 0;
  const picked = new Set();    // the ticked messages (always ones in the tab showing: a new tab unticks them)

  const keepHere = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) { /* fine */ } };
  function savePrefs() {
    prefs.at = Date.now();
    keepHere();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(pushPrefs, 400);
  }
  async function pushPrefs() {
    clearTimeout(saveTimer); saveTimer = 0;
    if (!pw || mailboxKeeps === false) return;
    const r = await C.mailbox('/prefs', { method: 'PUT', password: pw, body: { prefs } });
    if (r.status === 404 || r.status === 405) mailboxKeeps = false;
    else if (r.ok) mailboxKeeps = true;
    drawSaved(r.ok || mailboxKeeps === false ? '' : 'Couldn’t reach the mailbox just now: kept on this computer, and sent with your next change.');
  }
  // what the mailbox keeps, from GET /inbox. The newer copy wins; this browser's newer copy is sent up. → changed here?
  function adoptPrefs(body) {
    if (!body || !('prefs' in body)) { mailboxKeeps = false; return false; }
    mailboxKeeps = true;
    const theirs = body.prefs ? tidyPrefs(body.prefs) : null;
    if (theirs && theirs.at > prefs.at) { prefs = theirs; keepHere(); return true; }
    if (prefs.at > (theirs ? theirs.at : 0) && !saveTimer) pushPrefs();   // made before the mailbox could keep them
    return false;
  }

  // the Classroom's classes, sorted by name (5th Grade, 6th Grade); the Inbox still works without them
  C.loadPublished().then(d => {
    core = (d.classes || []).map(k => ({ id: k.id, name: k.name, color: k.color }))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    if (loaded) render();
    const bar = viewer.querySelector('.player'), m = viewing && items.find(x => x.id === viewing);
    if (bar && m) bar.setAttribute('style', paint(colorOf(m) || 'blue'));
  }).catch(() => { /* All and the teacher's own classes */ });

  const normName = n => String(n || '').trim().replace(/\s+/g, ' ').toLowerCase();
  const studentKey = m => (m.classId || m.className || '') + '|' + normName(m.name);
  const coreOf = m => core.find(k => k.id === m.classId) || (m.className && core.find(k => k.name === m.className)) || null;
  const ownOf = m => prefs.classes.find(k => k.id === prefs.students[studentKey(m)]) || null;
  const coreColor = k => prefs.colors[k.id] || k.color;
  const colorOf = m => { const own = ownOf(m); if (own) return own.color; const k = coreOf(m); return k ? coreColor(k) : null; };
  const inTab = (m, id) => id === 'all' || (coreOf(m) || {}).id === id || (ownOf(m) || {}).id === id;
  const tabIds = () => ['all'].concat(core.map(k => k.id), prefs.classes.map(k => k.id));

  function drawTabs() {
    const tab = (id, name, color, own) => `<button class="drawer-tab class-tab${filter === id ? ' on' : ''}${own ? ' own' : ''}" data-filter="${esc(id)}"
        type="button" style="${paint(color || 'slate')}">${color ? '<i class="tab-dot" aria-hidden="true"></i>' : ''}${esc(name)}<span class="tab-n">${items.filter(m => inTab(m, id)).length}</span></button>`;
    $('#filters').hidden = false;
    $('#filters').innerHTML = tab('all', 'All', null)
      + core.map(k => tab(k.id, k.name, coreColor(k))).join('')
      + prefs.classes.map(k => tab(k.id, k.name, k.color, true)).join('')
      + `<button class="btn small classes-edit${editing ? ' on' : ''}" id="classes-edit" type="button" aria-pressed="${editing}" aria-controls="classes"
          title="${editing ? 'Finished with the classes' : 'Add classes of your own, delete them, pick colours'}">${editing ? '✓ Done' : '✎ Edit'}</button>`;
  }

  function drawClasses() {
    const box = $('#classes');
    box.hidden = !editing;
    if (!editing) { box.innerHTML = ''; return; }
    const dots = (id, now) => `<span class="dots" role="group" aria-label="Colour">${PALETTE.map(c =>
      `<button type="button" class="dot${c.id === now ? ' on' : ''}" data-color="${c.id}" data-for="${esc(id)}" style="background:${c.main}"
        title="${COLOR_WORD[c.id]}" aria-label="${COLOR_WORD[c.id]}" aria-pressed="${c.id === now}"></button>`).join('')}</span>`;
    box.innerHTML = `<div class="cp-head"><b>Classes</b><span class="fine">Your own classes can be added and deleted.
        The Classroom's classes come from the teacher page and stay. Colours here are for the Inbox only.</span></div>
      ${core.map(k => `<div class="cp-row" style="${paint(coreColor(k))}"><span class="cp-name">${esc(k.name)}</span>${dots(k.id, coreColor(k))}
        <span class="cp-core" title="Made on the teacher page; it can't be deleted here">🔒 From the Classroom</span></div>`).join('')}
      ${prefs.classes.map(k => `<div class="cp-row own" style="${paint(k.color)}">
        <input class="field cp-rename" data-rename="${esc(k.id)}" value="${esc(k.name)}" maxlength="40" aria-label="Class name" title="Type to rename">
        ${dots(k.id, k.color)}<button type="button" class="btn small danger" data-remove="${esc(k.id)}">🗑 Delete</button></div>`).join('')}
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
    bar.hidden = !shown.length;
    if (!shown.length) { bar.innerHTML = ''; return; }
    const n = shown.filter(m => picked.has(m.id)).length, all = n === shown.length;
    let rest;
    if (!n) rest = '<span class="pick-hint">Tick messages to put those students in a class.</span>';
    else if (!prefs.classes.length) rest = `<b class="pick-n">${n} ticked</b><span class="pick-hint">Make a class of your own first:</span>
        <button class="btn small" type="button" data-open-edit>✎ Edit classes</button>`;
    else {
      const anyIn = shown.some(m => picked.has(m.id) && ownOf(m));
      rest = `<b class="pick-n">${n} ticked</b><span class="pick-hint">Move to</span>`
        + prefs.classes.map(k => `<button type="button" class="pick-to" data-move="${esc(k.id)}" style="${paint(k.color)}"><i class="tab-dot" aria-hidden="true"></i>${esc(k.name)}</button>`).join('')
        + (anyIn ? '<button type="button" class="btn small" data-move="">Take out of their class</button>' : '')
        + '<button type="button" class="btn small" data-unpick title="Untick them all" aria-label="Untick them all">✕</button>';
    }
    bar.innerHTML = `<label class="pick-all" title="${all ? 'Untick' : 'Tick'} every message shown"><input type="checkbox" id="pick-all"${all ? ' checked' : ''}
      aria-label="Tick every message shown"></label>${rest}`;
    $('#pick-all').indeterminate = n > 0 && !all;
  }

  function moveTo(classId) {
    const ms = items.filter(m => picked.has(m.id));
    const who = new Map();       // each student once, named as on their newest message (the list is newest first)
    ms.forEach(m => { if (!who.has(studentKey(m))) who.set(studentKey(m), m.name.trim()); });
    who.forEach((name, key) => { if (classId) prefs.students[key] = classId; else delete prefs.students[key]; });
    savePrefs();
    picked.clear();
    render();
    const names = [...who.values()], k = prefs.classes.find(x => x.id === classId);
    const said = names.length <= 3 ? names.join(', ').replace(/, ([^,]*)$/, ' and $1') : `${names.slice(0, 2).join(', ')} and ${names.length - 2} more`;
    toast(k ? `${said} ${names.length === 1 ? 'is' : 'are'} in ${k.name} now` : `${said} taken out of their class`);
  }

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
        aria-label="Score out of ${OUT_OF} for ${esc(m.name)}" title="0 to ${OUT_OF}; empty it to take the score back"><span class="score-of">/ ${OUT_OF}</span></label>
      <button class="score-send" type="submit">${m.score ? '✓ Sent' : 'Send'}</button></form>`;
  // the button says whether what is typed is what the student will get
  function scoreState(form) {
    const m = items.find(x => x.id === form.dataset.scoreFor), s = readScore(form.score.value), b = form.querySelector('.score-send');
    if (!m) return;
    form.classList.toggle('bad', s === false);
    b.textContent = s === false ? 'Send' : sameScore(m, s) ? (m.score ? '✓ Sent' : 'Send') : s === null ? 'Take back' : 'Send';
    b.classList.toggle('done', s !== false && sameScore(m, s) && !!m.score);
  }
  // → true when the student will get what the box says
  async function submitScore(form) {
    const m = items.find(x => x.id === form.dataset.scoreFor), s = readScore(form.score.value), b = form.querySelector('.score-send');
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
    scoreState(form);
    toast(m.score ? `${m.name} gets ${m.score.label}` : `${m.name}’s score taken back`);
    const inList = !!form.closest('#list');
    render({ keepPanel: true });                     // the line's score (under the view too, for the way back)
    if (inList) { const again = document.querySelector(`#list [data-score-for="${CSS.escape(m.id)}"] .score-in`); if (again) again.focus(); }
    return true;
  }

  let toastTimer = 0;
  function toast(text) {
    let t = document.querySelector('.cl-toast');
    if (!t) { t = document.createElement('div'); t.className = 'cl-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = text;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), 2800);
  }

  function showLogin(message) {
    $('#login').hidden = false; $('#filters').hidden = true; $('#list').innerHTML = ''; $('#note').hidden = true;
    $('#classes').hidden = true; $('#picker').hidden = true; editing = false; picked.clear(); loaded = false;
    $('#refresh').hidden = true; $('#lock').hidden = true; $('#expand').hidden = true; $('#count').textContent = '';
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

  // keepPanel: the 30 s refresh leaves the Edit panel alone (a class name half typed in it stays)
  function render(o) {
    if (!tabIds().includes(filter)) filter = 'all';
    [...picked].forEach(id => { if (!items.some(m => m.id === id && inTab(m, filter))) picked.delete(id); });
    drawTabs();
    if (!(o && o.keepPanel)) drawClasses();
    const shown = shownItems();
    drawPicker(shown);
    $('#count').className = 'status' + (items.length ? ' waiting' : '');
    $('#count').textContent = items.length === 1 ? '1 message' : items.length + ' messages';
    const allOpen = shown.length > 0 && shown.every(m => opened.has(m.id));
    $('#expand').hidden = !shown.length;
    $('#expand').textContent = allOpen ? '▴ Compact' : '▾ Expand all';
    $('#expand').dataset.open = allOpen ? '1' : '';
    const own = prefs.classes.find(k => k.id === filter);
    $('#list').innerHTML = shown.length ? shown.map(rowHtml).join('')
      : own ? `<div class="empty-card"><b>No one in ${esc(own.name)} yet.</b><br>In All or a grade, tick their messages and press <b>Move to ${esc(own.name)}</b>.</div>`
      : '<div class="empty-card"><b>No messages yet.</b><br>When students press Send, their work shows up here.</div>';
  }
  const shownItems = () => items.filter(m => inTab(m, filter));

  function rowHtml(m, i) {
    const link = m.link ? C.parseLink(m.link) : null;
    const isOpen = opened.has(m.id);
    // work: the app the link opens says which (🎼 Song Writer, 📝 Rhythm Poetry)
    const isChain = C.isChainLink(m.link);
    const workIcon = isChain ? '🔗' : link && link.ok && link.app.emoji !== '🔗' && link.app.emoji !== '🦅' ? link.app.emoji : '🎼';
    // their work, in the line: what they did or sent; a message on its own is the work
    const kindish = m.kind === 'done' || m.kind === 'work';
    const work = isChain ? `🔗 <b>${esc(m.item || 'A chain')}</b>`
      : m.kind === 'done' ? `✅ Did it: <b>${esc(m.item || 'the activity')}</b>`
      : m.kind === 'work' ? `${workIcon} <b>${esc(m.item || (link && link.ok ? link.app.name : 'Song Writer'))}</b>`
      : m.message ? `💬 ${esc(m.message)}`
      : link && link.ok ? `🔗 A link to their ${esc(link.app.name)}` : '';
    const peek = kindish && m.message ? `<span class="msg-peek"> · 💬 ${esc(m.message)}</span>` : '';
    const whose = esc(m.name) + '’s ' + (m.kind === 'work' || isChain ? 'work' : link && link.ok ? link.app.name : 'link');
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
          ${m.lesson ? `<span class="msg-lesson">${esc(m.lesson)}</span>` : ''}</div>
        ${m.message ? `<p class="msg-text">${esc(m.message)}</p>` : ''}
        <div class="msg-actions">${m.scorable ? scoreBox(m, 'msg-score-form') : ''}<button class="btn small danger" data-delete="${esc(m.id)}" type="button">🗑 Delete</button></div>
      </div>`;
    // its class's colour (the teacher's class its student is in, else the class it was sent from); a tick box first
    const own = ownOf(m), color = colorOf(m), isPicked = picked.has(m.id);
    return `<article class="msg msg-${esc(m.kind || 'message')}${isOpen ? ' is-open' : ''}${color ? ' has-color' : ''}${isPicked ? ' is-picked' : ''}"
        data-id="${esc(m.id)}"${color ? ` style="${paint(color)}"` : ''}>
      <div class="msg-line">
        <label class="msg-pick" title="Tick to put ${esc(m.name)} in a class"><input type="checkbox" data-pick="${esc(m.id)}"${isPicked ? ' checked' : ''}
          aria-label="Tick ${esc(m.name)}’s message"></label>
        <button class="msg-toggle" type="button" data-toggle aria-expanded="${isOpen}" aria-controls="msg-more-${i}"
          title="${isOpen ? 'Show less' : 'Show everything'}"><span class="msg-chev" aria-hidden="true">▸</span><b class="msg-name">${esc(m.name)}</b></button>
        ${own && filter !== own.id ? `<span class="msg-chip" title="In your class ${esc(own.name)}">${esc(own.name)}</span>` : ''}
        <span class="msg-work-text">${work}${peek}</span>
        ${m.score ? `<span class="msg-score" title="Score sent to ${esc(m.name)}">${esc(m.score.label)}</span>` : ''}
        ${open}
      </div>
      ${isOpen ? more : ''}
    </article>`;
  }

  async function load(quiet) {
    if (!quiet) $('#list').innerHTML = '<p class="loading">Opening the Inbox…</p>';
    const r = await C.mailbox('/inbox', { password: pw });
    if (r.status === 401 || r.status === 429) { forgetPw(); pw = ''; hideViewer(); showLogin(r.body.error || 'Wrong password.'); return; }
    if (!r.ok) {
      $('#list').innerHTML = `<div class="empty-card"><b>Couldn't reach the mailbox.</b><br>${r.blocked ? 'This network may block it, or it is offline.' : esc(r.body.error || 'Try again.')}</div>`;
      return;
    }
    $('#login').hidden = true; $('#refresh').hidden = false; $('#lock').hidden = false; $('#note').hidden = false;
    items = r.body.items || [];
    loaded = true;
    const changed = adoptPrefs(r.body);
    // the 30 s refresh never redraws a line's score box while a score is being typed in it
    const typing = quiet && document.activeElement && document.activeElement.closest && document.activeElement.closest('#list form[data-score-for]');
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
  const opensHere = m => !!m && (C.isChainLink(m.link) || viewable(C.parseLink(m.link)));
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
    const list = shownItems();
    const pool = list.some(x => x.id === viewing) ? list : items;
    const seq = pool.filter(opensHere);
    const at = seq.findIndex(x => x.id === viewing);
    return { seq, at, up: at > 0 ? seq[at - 1] : null, down: at >= 0 && at < seq.length - 1 ? seq[at + 1] : null };
  }
  function drawNav() {
    const nav = viewer.querySelector('.viewer-nav');
    if (!nav) return;
    const w = walk();
    nav.hidden = w.seq.length < 2 || w.at < 0;
    if (nav.hidden) return;
    const set = (dir, to) => {
      const b = nav.querySelector(`[data-go="${dir}"]`);
      b.disabled = !to;
      b.title = to ? `${dir === 'up' ? 'Up' : 'Down'} the list: ${to.name}’s work${to.item ? ' · ' + to.item : ''}`
        : dir === 'up' ? 'This is the newest' : 'This is the oldest';
      b.setAttribute('aria-label', to ? `${dir === 'up' ? 'Next message up' : 'Next message down'}: ${to.name}` : b.title);
    };
    set('up', w.up);
    set('down', w.down);
    nav.querySelector('.viewer-count').textContent = `${w.seq.length - w.at} of ${w.seq.length}`;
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
    const isChain = C.isChainLink(m.link);
    const apiName = isChain ? '' : VIEW_APPS[link.app.name];
    const src = isChain ? '' : new URL(link.url).pathname + '?embed=preview';
    const item = m.item || (isChain ? 'A chain' : link.app.name), own = ownOf(m);
    // the bar in the message's colour (CLASSES): the teacher's class its student is in, else the class it came from
    viewer.innerHTML = `<div class="player viewer" style="${paint(colorOf(m) || 'blue')}">
      <div class="player-bar"><a class="back" href="#/">◀ Inbox</a>
        <span class="player-title viewer-title"><span class="player-icon">${isChain ? '<span>🔗</span>' : C.iconHtml(link.app)}</span>
          <span class="viewer-names"><b class="viewer-name">${esc(m.name)}</b>
            <small class="viewer-sub">${esc(item)}${m.className ? ' · ' + esc(m.className) : ''}${own ? ' · ' + esc(own.name) : ''} · ${esc(when(m.at))}</small></span></span>
        ${isChain ? '<span class="chain-dots" role="group" aria-label="The parts of this work" hidden></span>' : ''}
        <span class="viewer-sides" role="group" aria-label="Which part" hidden></span>
        ${m.scorable ? scoreBox(m, 'viewer-score') : ''}
        <span class="viewer-nav" role="group" aria-label="Other students' work" hidden>
          <button type="button" class="viewer-go" data-go="down">${ARROW.down}</button>
          <span class="viewer-count" aria-live="polite"></span>
          <button type="button" class="viewer-go" data-go="up">${ARROW.up}</button></span></div>
      ${m.message ? `<div class="player-note">💬 ${esc(m.message)}</div>` : ''}
      ${isChain ? `<div class="viewer-body chain-stage"><div class="viewer-wait" role="status">Opening ${esc(m.name)}'s work…</div></div></div>`
      : `<div class="viewer-body">
        <iframe class="player-frame" title="${esc(m.name)}'s work" src="${esc(src)}" allow="autoplay"></iframe>
        <div class="viewer-wait" role="status">Opening ${esc(m.name)}'s work…</div></div></div>`}`;
    document.body.classList.add('viewing');
    viewer.hidden = false;
    document.title = m.name + '’s work · Inbox';
    drawNav();
    // came by an arrow: straight into this one's score box (type, then ← → or Enter), else the arrow keeps the keys
    if (from) {
      const nav = viewer.querySelector('.viewer-nav'), box = viewer.querySelector('.viewer-score .score-in');
      const b = nav.querySelector(`[data-go="${from}"]:not(:disabled)`) || nav.querySelector('[data-go]:not(:disabled)');
      if (box) { box.focus(); box.select(); } else if (b) b.focus();
    }
    if (isChain) { openChain(m, own); return; }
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
      wait.remove();
      chainNow = C.chainView({ stage, dots: viewer.querySelector('.chain-dots'), sides: viewer.querySelector('.viewer-sides'),
        parts: ch.parts, who: m.name,
        onPart: (i, p) => { sub.textContent = `${i + 1} of ${ch.parts.length}: ${p.title} · ${rest}`; },
        // the work gets the keys, unless the bar has them (the teacher is flipping or scoring)
        onReady: (i, frame) => {
          const bar = viewer.querySelector('.player-bar');
          if (!(bar && bar.contains(document.activeElement))) try { frame.contentWindow.focus(); } catch (e) { /* fine */ }
        } });
      chainNow.show(0);
    });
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
  function back() { if (location.hash && location.hash !== '#/') location.hash = '#/'; else hideViewer(); }

  function route() {
    const hit = /^#\/m\/(.+)$/.exec(location.hash);
    const id = hit ? decodeURIComponent(hit[1]) : null;
    const m = id && pw ? items.find(x => x.id === id) : null;
    if (m) showViewer(m);
    else {
      hideViewer();
      if (id && pw && items.length) history.replaceState(null, '', '#/');      // gone (deleted, or 30 days old)
    }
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
  $('#refresh').addEventListener('click', () => load());
  $('#lock').addEventListener('click', () => {
    if (saveTimer) pushPrefs();         // a change to the classes not sent yet goes first (it reads the password now)
    forgetPw(); pw = ''; items = []; hideViewer(); showLogin('Locked. The password is forgotten on this computer.');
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
    const n = Object.values(prefs.students).filter(v => v === k.id).length;
    if (!confirm(`Delete the class “${k.name}”?\n\n${n ? (n === 1 ? 'The student in it goes' : `The ${n} students in it go`) + ' back to just All and the class they sent from. ' : ''}No messages are deleted.`)) return;
    prefs.classes = prefs.classes.filter(x => x !== k);
    Object.keys(prefs.students).forEach(key => { if (prefs.students[key] === k.id) delete prefs.students[key]; });
    savePrefs();
    render();
  });
  // rename: when the name box is left or Enter is pressed. Only the tabs and list are drawn again, so a click on
  // something else in the panel (which is what left the box) still lands
  $('#classes').addEventListener('change', e => {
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
    shownItems().forEach(m => { if (e.target.checked) picked.add(m.id); else picked.delete(m.id); });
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
  $('#list').addEventListener('change', e => {
    const box = e.target.closest('[data-pick]');
    if (!box) return;
    if (box.checked) picked.add(box.dataset.pick); else picked.delete(box.dataset.pick);
    const row = box.closest('.msg');
    if (row) row.classList.toggle('is-picked', box.checked);
    drawPicker(shownItems());
  });
  $('#expand').addEventListener('click', () => {
    const shown = shownItems();
    if ($('#expand').dataset.open) shown.forEach(m => opened.delete(m.id));
    else shown.forEach(m => opened.add(m.id));
    render();
  });
  $('#list').addEventListener('click', async e => {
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
    const m = items.find(x => x.id === b.dataset.delete);
    if (!m || !confirm(`Delete ${m.name}'s message? This can't be undone.`)) return;
    b.disabled = true;
    const r = await C.mailbox('/inbox/' + encodeURIComponent(m.id), { method: 'DELETE', password: pw });
    if (r.ok) { items = items.filter(x => x !== m); opened.delete(m.id); render(); }
    else { b.disabled = false; alert(r.body.error || 'Couldn\'t delete it. Try again.'); }
  });
  setInterval(() => { if (pw && document.visibilityState === 'visible') load(true); }, 30000);

  pw = readPw();
  if (pw) load(); else showLogin();
})();
