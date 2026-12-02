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

  function showLogin(message) {
    $('#login').hidden = false; $('#filters').hidden = true; $('#list').innerHTML = ''; $('#note').hidden = true;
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

  function render() {
    const classes = [...new Map(items.map(m => [m.classId || m.className, m.className || 'Class'])).entries()];
    $('#filters').hidden = classes.length < 2;
    $('#filters').innerHTML = [['all', 'All']].concat(classes).map(([id, name]) =>
      `<button class="drawer-tab${filter === id ? ' on' : ''}" data-filter="${esc(id)}" type="button">${esc(name)}</button>`).join('');
    const shown = shownItems();
    $('#count').className = 'status' + (items.length ? ' waiting' : '');
    $('#count').textContent = items.length === 1 ? '1 message' : items.length + ' messages';
    const allOpen = shown.length > 0 && shown.every(m => opened.has(m.id));
    $('#expand').hidden = !shown.length;
    $('#expand').textContent = allOpen ? '▴ Compact' : '▾ Expand all';
    $('#expand').dataset.open = allOpen ? '1' : '';
    $('#list').innerHTML = shown.length ? shown.map(rowHtml).join('')
      : '<div class="empty-card"><b>No messages yet.</b><br>When students press Send, their work shows up here.</div>';
  }
  const shownItems = () => items.filter(m => filter === 'all' || (m.classId || m.className) === filter);

  function rowHtml(m, i) {
    const link = m.link ? C.parseLink(m.link) : null;
    const isOpen = opened.has(m.id);
    // work: the app the link opens says which (🎼 Song Writer, 📝 Rhythm Poetry)
    const workIcon = link && link.ok && link.app.emoji !== '🔗' && link.app.emoji !== '🦅' ? link.app.emoji : '🎼';
    // their work, in the line: what they did or sent; a message on its own is the work
    const kindish = m.kind === 'done' || m.kind === 'work';
    const work = m.kind === 'done' ? `✅ Did it: <b>${esc(m.item || 'the activity')}</b>`
      : m.kind === 'work' ? `${workIcon} <b>${esc(m.item || (link && link.ok ? link.app.name : 'Song Writer'))}</b>`
      : m.message ? `💬 ${esc(m.message)}`
      : link && link.ok ? `🔗 A link to their ${esc(link.app.name)}` : '';
    const peek = kindish && m.message ? `<span class="msg-peek"> · 💬 ${esc(m.message)}</span>` : '';
    const whose = esc(m.name) + '’s ' + (m.kind === 'work' ? 'work' : link && link.ok ? link.app.name : 'link');
    const open = !link || !link.ok ? ''
      : viewable(link) ? `<a class="btn small primary msg-open" href="#/m/${encodeURIComponent(m.id)}" title="Open ${whose}">${workIcon} Open</a>`
      : `<a class="btn small primary msg-open" href="${esc(link.url)}" target="_blank" rel="noopener" title="Open ${whose} in a new tab">${m.kind === 'work' ? workIcon + ' ' : ''}Open ↗</a>`;
    // opened: the work said in full (the line cuts a long title), then the message in full
    const what = m.kind === 'done' ? `✅ Did it: <b>${esc(m.item || 'the activity')}</b>`
      : m.kind === 'work' ? `${workIcon} Sent their work: <b>${esc(m.item || (link && link.ok ? link.app.name : 'Song Writer'))}</b>` : '';
    const more = `<div class="msg-more" id="msg-more-${i}">
        ${what ? `<div class="msg-what">${what}</div>` : ''}
        <div class="msg-meta">${m.className ? `<span class="msg-class">${esc(m.className)}</span>` : ''}
          <span class="msg-when">${esc(when(m.at))}</span>
          ${m.lesson ? `<span class="msg-lesson">${esc(m.lesson)}</span>` : ''}</div>
        ${m.message ? `<p class="msg-text">${esc(m.message)}</p>` : ''}
        <div class="msg-actions"><button class="btn small danger" data-delete="${esc(m.id)}" type="button">🗑 Delete</button></div>
      </div>`;
    return `<article class="msg msg-${esc(m.kind || 'message')}${isOpen ? ' is-open' : ''}" data-id="${esc(m.id)}">
      <div class="msg-line">
        <button class="msg-toggle" type="button" data-toggle aria-expanded="${isOpen}" aria-controls="msg-more-${i}"
          title="${isOpen ? 'Show less' : 'Show everything'}"><span class="msg-chev" aria-hidden="true">▸</span><b class="msg-name">${esc(m.name)}</b></button>
        <span class="msg-work-text">${work}${peek}</span>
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
    render();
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
  const VIEW_APPS = { 'Rhythm Poetry': 'RhythmPoetryPreview', 'Song Writer': 'SongWriterPreview', 'Ostinato Builder': 'OstinatoPreview' };
  const viewable = link => !!(link && link.ok && link.onSite && VIEW_APPS[link.app.name] && /[#?&](song|work)=/.test(link.url));
  const SIDE_WORD = { rhythm: 'Rhythm', poetry: 'Poem' };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let viewing = null, colors = null;
  const viewer = $('#viewer');
  const pageTitle = document.title;

  // the class's colour for the bar, as the students see it (lessons.json); blue until it has been read
  function colorFor(m) {
    if (!colors) {
      colors = {};
      C.loadPublished().then(d => {
        (d.classes || []).forEach(k => { colors[k.id] = k.color; colors[k.name] = k.color; });
        const bar = viewer.querySelector('.player');
        const shown = viewing && items.find(x => x.id === viewing);
        if (bar && shown && (colors[shown.classId] || colors[shown.className])) bar.setAttribute('style', C.colorVars(colors[shown.classId] || colors[shown.className]));
      }).catch(() => { /* blue it is */ });
    }
    return colors[m.classId] || colors[m.className] || 'blue';
  }
  function frameApi(frame, name) {
    try { const w = frame.contentWindow; return w && w[name] ? w[name] : null; } catch (e) { return null; }
  }

  function showViewer(m) {
    if (viewing === m.id) return;
    const link = C.parseLink(m.link);
    if (!viewable(link)) { back(); return; }
    stopFrame();
    viewing = m.id;
    const apiName = VIEW_APPS[link.app.name];
    const src = new URL(link.url).pathname + '?embed=preview';
    const item = m.item || link.app.name;
    viewer.innerHTML = `<div class="player viewer" style="${C.colorVars(colorFor(m))}">
      <div class="player-bar"><a class="back" href="#/">◀ Inbox</a>
        <span class="player-title viewer-title"><span class="player-icon">${C.iconHtml(link.app)}</span>
          <span class="viewer-names"><b class="viewer-name">${esc(m.name)}</b>
            <small class="viewer-sub">${esc(item)}${m.className ? ' · ' + esc(m.className) : ''} · ${esc(when(m.at))}</small></span></span>
        <span class="viewer-sides" role="group" aria-label="Which part" hidden></span></div>
      ${m.message ? `<div class="player-note">💬 ${esc(m.message)}</div>` : ''}
      <div class="viewer-body">
        <iframe class="player-frame" title="${esc(m.name)}'s work" src="${esc(src)}" allow="autoplay"></iframe>
        <div class="viewer-wait" role="status">Opening ${esc(m.name)}'s work…</div></div></div>`;
    document.body.classList.add('viewing');
    viewer.hidden = false;
    document.title = m.name + '’s work · Inbox';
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
      try { frame.contentWindow.focus(); } catch (e) { /* fine */ }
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

  function stopFrame() {
    const frame = viewer.querySelector('iframe');
    if (!frame) return;
    Object.values(VIEW_APPS).forEach(n => { const A = frameApi(frame, n); if (A && A.stop) try { A.stop(); } catch (e) { /* fine */ } });
  }
  function hideViewer() {
    if (viewer.hidden && !viewing) return;
    stopFrame();
    viewing = null;
    viewer.innerHTML = '';
    viewer.hidden = true;
    document.body.classList.remove('viewing');
    document.title = pageTitle;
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
  // Esc goes back to the Inbox (and from inside the frame: the apps call ClassroomViewer.back)
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && viewing && !document.querySelector('dialog[open]')) { e.preventDefault(); back(); } });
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
  $('#lock').addEventListener('click', () => { forgetPw(); pw = ''; items = []; hideViewer(); showLogin('Locked. The password is forgotten on this computer.'); });
  $('#filters').addEventListener('click', e => { const b = e.target.closest('[data-filter]'); if (b) { filter = b.dataset.filter; render(); } });
  $('#expand').addEventListener('click', () => {
    const shown = shownItems();
    if ($('#expand').dataset.open) shown.forEach(m => opened.delete(m.id));
    else shown.forEach(m => opened.add(m.id));
    render();
  });
  $('#list').addEventListener('click', async e => {
    const b = e.target.closest('[data-delete]');
    if (!b) {
      // anywhere on the line but its Open button opens / closes the rest
      const line = !e.target.closest('a') && e.target.closest('.msg-line');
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
