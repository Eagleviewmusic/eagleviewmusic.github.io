/* Dev Desk — notes from other computers.

   PUSH (any computer that opens Dev Desk on the web, e.g. eagleviewmusic.com/dev-desk/ at school): "Push notes"
   sends this browser's notes, the ones it deleted, and any apps added by hand to the Classroom mailbox
   (PUT /api/devdesk, the Classroom Inbox password). One record per computer, replaced by each push.

   GET (2026-12-15, any computer on the web): "Get notes" reads every other computer's record (GET /api/devdesk,
   same password) and folds it in right away. The Mac's file copy can't reach the mailbox, so there
   Refresh Dev Desk.command runs _tools/scan.mjs, which reads the records into data/desk-data.js as
   `pushedNotes`, and the page folds them in when it opens. Either way the rules are the same: a note it doesn't have is added; for a note it has, the newer edit wins; a note deleted on
   the other computer goes to Recently deleted here (unless it was edited here since); a note deleted here stays
   deleted unless the other computer edited it afterwards. Doing it twice changes nothing. */
(function () {
  'use strict';
  const { $, esc, fmt } = DD;
  const K = { device: 'devdesk_device_v1', pushed: 'devdesk_pushed_v1', got: 'devdesk_got_v1', pw: 'devdesk_mailbox_pw_v1' };
  const CLASSROOM_PW = 'classroom_inbox_pw_v1';   // the Classroom Inbox keeps the same password on this site
  const get = (store, k) => { try { return store.getItem(k); } catch (e) { return null; } };
  const readJson = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* fine */ } };

  /* this computer: a made-up ID (a web page can't read a real one) and the name you gave it */
  function device() {
    let d = readJson(K.device);
    if (!d || !/^[0-9a-f]{32}$/.test(d.id || '')) {
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      d = { id: [...bytes].map(b => b.toString(16).padStart(2, '0')).join(''), name: '' };
      writeJson(K.device, d);
    }
    return d;
  }
  function guessName() {
    const ua = navigator.userAgent;
    return /CrOS/.test(ua) ? 'Chromebook' : /iPad/.test(ua) ? 'iPad' : /Windows/.test(ua) ? 'Windows computer'
      : /Macintosh/.test(ua) ? 'Mac' : 'Other computer';
  }

  /* ------------------------------------------------------------ bring pushed notes in */
  function mergeIn(pushes) {
    if (!Array.isArray(pushes) || !pushes.length) return [];
    const me = device().id;
    const byId = new Map(DD.store.issues().map(i => [i.id, i]));
    const gone = DD.store.deleted();
    const known = new Set(DD.apps().map(a => a.id));
    const report = [];
    let changedAny = false;
    for (const p of pushes.slice().sort((a, b) => (a.at || '').localeCompare(b.at || ''))) {
      if (!p || p.device === me) continue;
      for (const c of p.customApps || []) {
        if (c && c.id && c.name && !known.has(c.id)) { DD.store.addCustomApp({ id: c.id, name: String(c.name).slice(0, 60), emoji: c.emoji || '🧩' }); known.add(c.id); }
      }
      let added = 0, changed = 0, removed = 0;
      for (const it of p.issues || []) {
        if (!it || typeof it.id !== 'string') continue;
        if (gone[it.id] && (it.updated || '') <= gone[it.id]) continue;      // deleted here after that version
        const have = byId.get(it.id);
        if (!have) {
          byId.set(it.id, { ...it, from: it.from || p.name, cameAs: it.updated }); added++;
          if (gone[it.id]) { DD.store.forgetDeleted(it.id); delete gone[it.id]; }
        } else if ((it.updated || '') > (have.updated || '')) {
          byId.set(it.id, { ...it, from: have.from || it.from || p.name, cameAs: it.updated }); changed++;
        }
      }
      for (const d of p.deleted || []) {
        const have = d && byId.get(d.id);
        if (have && (have.updated || '') <= d.at) { byId.delete(d.id); DD.store.toTrash(have, d.at); gone[d.id] = d.at; removed++; }
      }
      if (added || changed || removed) { report.push({ name: p.name, at: p.at, added, changed, removed }); changedAny = true; }
    }
    if (changedAny) {
      DD.store.saveIssues([...byId.values()].sort((a, b) => (b.created || '').localeCompare(a.created || '')));
      const parts = report.map(r => {
        const bits = [];
        if (r.added) bits.push(fmt.plural(r.added, 'new note'));
        if (r.changed) bits.push(fmt.plural(r.changed, 'edited note'));
        if (r.removed) bits.push(`${fmt.plural(r.removed, 'note')} deleted there (now in Recently deleted)`);
        return `From ${r.name}: ${bits.join(', ')}.`;
      });
      DD.toast(parts.join(' '), { ms: 9000 });
    }
    return report;
  }

  /* ------------------------------------------------------------ push */
  const MAILBOX = (() => {
    const host = location.hostname;
    if (/^(localhost|127\.0\.0\.1)$/.test(host)) return get(localStorage, 'devdesk_mailbox_dev') || 'https://eagleviewmusic.com/api';
    if (/(^|\.)eagleviewmusic\.com$/.test(host)) return '/api';
    return 'https://eagleviewmusic.com/api';
  })();
  const canPush = location.protocol === 'http:' || location.protocol === 'https:';   // a file:// page can't reach it
  let skipClassroomPw = false;            // the Inbox's saved password was turned away: ask instead
  const readPw = () => get(localStorage, K.pw) || get(sessionStorage, K.pw)
    || (skipClassroomPw ? '' : get(localStorage, CLASSROOM_PW) || get(sessionStorage, CLASSROOM_PW)) || '';
  const savePw = (pw, remember) => {
    try { localStorage.removeItem(K.pw); sessionStorage.removeItem(K.pw); (remember ? localStorage : sessionStorage).setItem(K.pw, pw); } catch (err) { /* fine */ }
    skipClassroomPw = false;
  };
  const forgetPw = () => { try { localStorage.removeItem(K.pw); sessionStorage.removeItem(K.pw); } catch (e) { /* fine */ } skipClassroomPw = true; };

  function unpushed() {
    const last = readJson(K.pushed);
    const since = last && last.at || '';
    // a note brought in from another computer and not edited here since (cameAs) isn't this computer's to push
    let n = DD.store.issues().filter(i => (i.updated || i.created || '') > since && !(i.cameAs && i.cameAs === i.updated)).length;
    n += Object.values(DD.store.deleted()).filter(at => at > since).length;
    return { n, last };
  }
  function paintButton() {
    if (!canPush) return;
    const { n, last } = unpushed();
    const count = $('#push-count');
    count.textContent = n ? String(n) : '';
    count.hidden = !n;
    $('#push-btn').title = (last ? `Last pushed ${fmt.dateTime(last.at)}` : 'Not pushed from this computer yet')
      + (n ? ` · ${fmt.plural(n, 'change')} since` : ' · nothing new since') + '. Get notes on another computer brings them in.';
  }

  const form = $('#push-form'), F = form.elements;
  /* settings = opened from ⋯ to rename this computer or change the password */
  function openForm(message, settings) {
    const d = device(), saved = !!readPw();
    F.computer.value = d.name || guessName();
    F.pw.value = '';
    F.pw.placeholder = saved ? 'Saved. Type a new one to change it.' : '';
    form.querySelector('.pw-row').hidden = saved && !settings;
    form.querySelector('.push-msg').textContent = message || '';
    form.hidden = false;
    DD.placeMenu(form, $('#push-btn'));
    $('#push-btn').setAttribute('aria-expanded', 'true');
    (form.querySelector('.pw-row').hidden || saved ? F.computer : F.pw).focus();
  }
  function closeForm() { form.hidden = true; $('#push-btn').setAttribute('aria-expanded', 'false'); }

  let pushing = false;
  async function push() {
    const d = device(), pw = readPw();
    if (!d.name || !pw) return openForm();
    if (pushing) return;
    pushing = true;
    $('#push-btn').disabled = true;
    const started = new Date().toISOString();
    const deleted = Object.entries(DD.store.deleted()).sort((a, b) => b[1].localeCompare(a[1])).slice(0, 500).map(([id, at]) => ({ id, at }));
    const body = JSON.stringify({ device: d.id, name: d.name, issues: DD.store.issues(), deleted, customApps: DD.store.customApps() });
    let res = null, answer = {};
    try {
      res = await fetch(MAILBOX + '/devdesk', {
        method: 'PUT', body, cache: 'no-store',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + pw },
        signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined
      });
      answer = await res.json().catch(() => ({}));
    } catch (e) { res = null; }
    pushing = false;
    $('#push-btn').disabled = false;
    if (!res) return DD.toast('Could not reach the mailbox. Check the internet and try again.', { ms: 6000 });
    if (res.status === 401) { forgetPw(); return openForm('Wrong password. Type the Classroom Inbox password.'); }
    if (!res.ok) return DD.toast(answer.error || `The mailbox said no (${res.status}).`, { ms: 6000 });
    writeJson(K.pushed, { at: started, serverAt: answer.at, notes: answer.notes });
    closeForm(); paintButton();
    DD.toast(`Pushed ${fmt.plural(answer.notes || 0, 'note')}. Get notes on another computer brings ${answer.notes === 1 ? 'it' : 'them'} in.`, { ms: 6000 });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = F.computer.value.trim().slice(0, 40);
    if (!name) { form.querySelector('.push-msg').textContent = 'Give this computer a name.'; F.computer.focus(); return; }
    const d = device(); d.name = name; writeJson(K.device, d);
    const pw = F.pw.value;
    if (!form.querySelector('.pw-row').hidden && (pw || !readPw())) {
      if (!pw) { form.querySelector('.push-msg').textContent = 'Type the password.'; F.pw.focus(); return; }
      savePw(pw, F.remember.checked);
    }
    push();
  });
  form.querySelector('[data-act="cancel"]').addEventListener('click', closeForm);
  form.addEventListener('keydown', e => { if (e.key === 'Escape') closeForm(); });

  /* ------------------------------------------------------------ get: every other computer's last push, brought in now */
  const getForm = $('#get-form'), G = getForm.elements;
  function openGetForm(message) {
    G.pw.value = '';
    getForm.querySelector('.push-msg').textContent = message || '';
    getForm.hidden = false;
    DD.placeMenu(getForm, $('#get-btn'));
    $('#get-btn').setAttribute('aria-expanded', 'true');
    G.pw.focus();
  }
  function closeGetForm() { getForm.hidden = true; $('#get-btn').setAttribute('aria-expanded', 'false'); }
  function paintGetButton() {
    const last = readJson(K.got);
    $('#get-btn').title = (last ? `Last got notes ${fmt.dateTime(last.at)}` : 'Not got notes on this computer yet')
      + '. Brings in the notes your other computers pushed.';
  }

  let getting = false;
  async function getNotes() {
    const pw = readPw();
    if (!pw) return openGetForm();
    if (getting) return;
    getting = true;
    $('#get-btn').disabled = true;
    let res = null, answer = {};
    try {
      res = await fetch(MAILBOX + '/devdesk', {
        cache: 'no-store', headers: { Authorization: 'Bearer ' + pw },
        signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined
      });
      answer = await res.json().catch(() => ({}));
    } catch (e) { res = null; }
    getting = false;
    $('#get-btn').disabled = false;
    if (!res) return DD.toast('Could not reach the mailbox. Check the internet and try again.', { ms: 6000 });
    if (res.status === 401) { forgetPw(); return openGetForm('Wrong password. Type the Classroom Inbox password.'); }
    if (!res.ok) return DD.toast(answer.error || `The mailbox said no (${res.status}).`, { ms: 6000 });
    closeGetForm();
    const me = device().id;
    const others = (Array.isArray(answer.pushes) ? answer.pushes : []).filter(p => p && p.device !== me);
    writeJson(K.got, { at: new Date().toISOString() });
    paintGetButton();
    if (mergeIn(others).length) return;          // mergeIn already said what came in
    DD.toast(others.length
      ? `Nothing new. You have everything from ${others.map(p => `${p.name} (pushed ${fmt.dateTime(p.at)})`).join(', ')}.`
      : 'No other computer has pushed notes yet.', { ms: 6000 });
  }

  getForm.addEventListener('submit', e => {
    e.preventDefault();
    const pw = G.pw.value;
    if (!pw) { getForm.querySelector('.push-msg').textContent = 'Type the password.'; G.pw.focus(); return; }
    savePw(pw, G.remember.checked);
    getNotes();
  });
  getForm.querySelector('[data-act="cancel"]').addEventListener('click', closeGetForm);
  getForm.addEventListener('keydown', e => { if (e.key === 'Escape') closeGetForm(); });

  const settingsItem = document.querySelector('#more-menu [data-act="push-settings"]');
  if (settingsItem) settingsItem.hidden = !canPush;
  if (canPush) {
    $('#push-wrap').hidden = false;
    $('#get-wrap').hidden = false;
    $('#push-btn').addEventListener('click', () => { if (!form.hidden) closeForm(); else { closeGetForm(); push(); } });
    $('#get-btn').addEventListener('click', () => { if (!getForm.hidden) closeGetForm(); else { closeForm(); getNotes(); } });
    document.addEventListener('click', e => {
      if (!form.hidden && !e.target.closest('#push-wrap')) closeForm();
      if (!getForm.hidden && !e.target.closest('#get-wrap')) closeGetForm();
    });
    DD.on('issues', paintButton);
    paintButton();
    paintGetButton();
  }

  DD.sync = {
    canPush, mergeIn, device,
    /* ⋯ → Pushing from this computer…: rename it, or type the password again */
    settings() { if (canPush) openForm('', true); }
  };

  mergeIn(DD.data.pushedNotes);
})();
