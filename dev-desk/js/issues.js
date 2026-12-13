/* Dev Desk — the Issues side.
   A note = { id, app, tags[], text, kind, where, urgent, status, created, updated, fixed, followups[] }.
   `app` is the app it is about; `tags` are other apps it touches (from @mentions or "+ Tag an app"). */
(function () {
  'use strict';
  const { $, $$, esc, fmt } = DD;
  const WHERE = ['Smart board', 'Chromebook', 'iPad', 'Laptop', 'Phone'];
  const KINDS = {
    bug: { icon: '🐞', label: 'Bug' },
    idea: { icon: '💡', label: 'Idea' },
    polish: { icon: '✨', label: 'Polish' }
  };
  const prefs = DD.store.prefs();
  const state = {
    app: null, tags: [], kind: prefs.kind || 'bug', where: prefs.where || '',
    status: prefs.status || 'open', arrange: prefs.arrange || 'app', search: '', appFilter: '',
    editing: null, draft: null, followup: null, menu: null, showArchived: false
  };

  /* ------------------------------------------------------------ finding apps by name */
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '');
  /* every app that matches, in site order: the hub, then the unlisted page, then the rest,
     archived last; inside a part, the best match first, then A to Z */
  function matchApps(q, exclude) {
    const nq = norm(q).trim();
    const out = [];
    for (const a of DD.apps()) {
      if (exclude && exclude.includes(a.id)) continue;
      const n = norm(a.name);
      let s = -1;
      if (!nq) s = 0;
      else if (n.startsWith(nq)) s = 4;
      else if (n.split(/[\s\-·’]+/).some(w => w && w.startsWith(nq))) s = 3;
      else if (n.includes(nq)) s = 2;
      else if (norm(a.id).includes(nq) || (a.folders || []).some(f => norm(f).includes(nq))) s = 1;
      if (s < 0) continue;
      out.push([s, a]);
    }
    if (out.some(x => x[0] >= 2)) out.splice(0, out.length, ...out.filter(x => x[0] !== 1));   // folder-name hits only when nothing else fits
    out.sort(([s1, a], [s2, b]) => (DD.isArchived(a.id) - DD.isArchived(b.id)) || DD.tierOf(a) - DD.tierOf(b) || s2 - s1 || DD.byName(a, b));
    return out.map(x => x[1]);
  }
  const partOf = a => DD.isArchived(a.id) ? 'Archived' : DD.TIERS[DD.tierOf(a)].name;

  /* a dropdown list of apps that the keyboard can drive; a heading starts each part */
  function Suggest(listEl, onPick) {
    let items = [], idx = 0;
    function render() {
      let part = null;
      listEl.innerHTML = items.length
        ? items.map((a, i) => {
          const p = partOf(a), head = p !== part ? `<li class="suggest-head" role="presentation">${esc(p)}</li>` : '';
          part = p;
          const note = DD.siteNote(a);
          return `${head}<li role="option" data-id="${esc(a.id)}" aria-selected="${i === idx}">${esc(a.emoji)} ${esc(a.name)}<span class="g">${esc(DD.group(a.group).name)}${note ? ' · ' + esc(note) : ''}</span></li>`;
        }).join('')
        : '<li class="empty">No app by that name</li>';
      const sel = listEl.querySelector('[aria-selected="true"]');
      if (!sel || idx === 0) { listEl.scrollTop = 0; return; }
      const head = sel.previousElementSibling;                 // first of its part: show the heading too
      if (head && head.classList.contains('suggest-head')) head.scrollIntoView({ block: 'nearest' });
      sel.scrollIntoView({ block: 'nearest' });
    }
    listEl.addEventListener('mousedown', e => {
      e.preventDefault();                                      // a click on a heading keeps the list open
      const li = e.target.closest('li[data-id]'); if (!li) return;
      onPick(DD.app(li.dataset.id));
    });
    return {
      get open() { return !listEl.hidden; },
      show(list) { items = list; idx = 0; render(); listEl.hidden = false; },
      hide() { listEl.hidden = true; items = []; },
      key(e) {
        if (listEl.hidden) return false;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault(); if (!items.length) return true;
          idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; render(); return true;
        }
        if ((e.key === 'Enter' && !e.metaKey && !e.ctrlKey) || e.key === 'Tab') {
          if (!items[idx]) return false;
          e.preventDefault(); onPick(items[idx]); return true;
        }
        if (e.key === 'Escape') { e.preventDefault(); this.hide(); return true; }
        return false;
      }
    };
  }

  /* ------------------------------------------------------------ the capture form */
  const appInput = $('#app-input'), appPicked = $('#app-picked'), noteInput = $('#note-input');
  const appSuggest = Suggest($('#app-suggest'), a => { pickApp(a.id); noteInput.focus(); });
  const atSuggest = Suggest($('#at-suggest'), a => insertMention(a));

  function remember(id) {
    const r = (DD.store.prefs().recentApps || []).filter(x => x !== id);
    r.unshift(id); DD.store.setPref('recentApps', r.slice(0, 6));
  }
  function pickApp(id) {
    state.app = id;
    state.tags = state.tags.filter(t => t !== id);
    appSuggest.hide();
    renderCapture();
  }
  function renderCapture() {
    if (state.app) {
      const a = DD.app(state.app);
      appPicked.innerHTML = `<button type="button" class="chip chip-dot" style="--chip-c:${DD.appColor(a)};font-size:14px" title="Change the app">${esc(a.emoji)} ${esc(a.name)} <span class="x" aria-label="Change app">×</span></button>`;
      appPicked.hidden = false; appInput.hidden = true;
    } else {
      appPicked.hidden = true; appInput.hidden = false; appInput.value = '';
    }
    const recent = (DD.store.prefs().recentApps || []).filter(id => !DD.app(id).missing && !DD.isArchived(id)).slice(0, 6);
    $('#recent-apps').innerHTML = recent.map(id => {
      const a = DD.app(id);
      return `<button type="button" class="chip chip-dot" style="--chip-c:${DD.appColor(a)}" data-pick="${esc(id)}" aria-pressed="${id === state.app}">${esc(a.emoji)} ${esc(a.name)}</button>`;
    }).join('');
    $('#tagged-chips').innerHTML = state.tags.map(id => {
      const a = DD.app(id);
      return `<span class="chip chip-dot" style="--chip-c:${DD.appColor(a)}">${esc(a.emoji)} ${esc(a.name)}<button type="button" class="x" data-untag="${esc(id)}" aria-label="Remove ${esc(a.name)}">×</button></span>`;
    }).join('');
    DD.setSeg($('#kind-seg'), 'kind', state.kind);
    DD.setSeg($('#where-seg'), 'where', state.where);
    $('#save-btn').textContent = state.app ? `Save to ${DD.app(state.app).name}` : 'Save note';
  }
  $('#where-seg').innerHTML = WHERE.map(w => `<button type="button" role="radio" data-where="${esc(w)}">${esc(w)}</button>`).join('');

  appPicked.addEventListener('click', () => { state.app = null; renderCapture(); appInput.focus(); appSuggest.show(matchApps('')); });
  appInput.addEventListener('focus', () => appSuggest.show(matchApps(appInput.value)));
  appInput.addEventListener('input', () => appSuggest.show(matchApps(appInput.value)));
  appInput.addEventListener('blur', () => setTimeout(() => appSuggest.hide(), 120));
  appInput.addEventListener('keydown', e => { appSuggest.key(e); });
  $('#recent-apps').addEventListener('click', e => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    pickApp(b.dataset.pick); noteInput.focus();
  });
  $('#tagged-chips').addEventListener('click', e => {
    const b = e.target.closest('[data-untag]'); if (!b) return;
    state.tags = state.tags.filter(t => t !== b.dataset.untag); renderCapture();
  });
  $('#kind-seg').addEventListener('click', e => {
    const b = e.target.closest('[data-kind]'); if (!b) return;
    state.kind = b.dataset.kind; DD.store.setPref('kind', state.kind); renderCapture();
  });
  $('#where-seg').addEventListener('click', e => {
    const b = e.target.closest('[data-where]'); if (!b) return;
    state.where = state.where === b.dataset.where ? '' : b.dataset.where;     // tap again to clear
    DD.store.setPref('where', state.where); renderCapture();
  });

  /* "+ Tag an app" opens a small finder in place of the button */
  $('#tag-add-btn').addEventListener('click', () => {
    const btn = $('#tag-add-btn');
    const wrap = document.createElement('span');
    wrap.className = 'tag-picker';
    wrap.innerHTML = '<input type="text" placeholder="Tag which app?" autocomplete="off" aria-label="Tag which app?"><ul class="suggest" role="listbox" hidden></ul>';
    btn.replaceWith(wrap);
    const inp = wrap.querySelector('input');
    const sug = Suggest(wrap.querySelector('ul'), a => { addTag(a.id); close(); noteInput.focus(); });
    const close = () => { if (wrap.isConnected) wrap.replaceWith(btn); };
    const refresh = () => sug.show(matchApps(inp.value, [state.app, ...state.tags]));
    inp.addEventListener('input', refresh);
    inp.addEventListener('keydown', e => { if (!sug.key(e) && e.key === 'Escape') close(); });
    inp.addEventListener('blur', () => setTimeout(close, 150));
    inp.focus(); refresh();
  });
  function addTag(id) {
    if (id === state.app || state.tags.includes(id)) return;
    state.tags.push(id); renderCapture();
  }

  /* @mentions inside the note */
  function atQuery() {
    const v = noteInput.value, pos = noteInput.selectionStart;
    if (pos !== noteInput.selectionEnd) return null;
    const m = v.slice(0, pos).match(/(?:^|[\s(,])@([^\n@]{0,24})$/);
    return m ? { q: m[1], start: pos - m[1].length - 1, end: pos } : null;
  }
  function checkAt() {
    const at = atQuery();
    if (!at) return atSuggest.hide();
    const list = matchApps(at.q, [state.app]);
    if (!list.length && /\S\s+\S+\s/.test(at.q)) return atSuggest.hide();   // just writing, not tagging
    atSuggest.show(list);
  }
  function insertMention(a) {
    const at = atQuery(); if (!at) return;
    const v = noteInput.value, ins = '@' + a.name + ' ';
    noteInput.value = v.slice(0, at.start) + ins + v.slice(at.end);
    const caret = at.start + ins.length;
    noteInput.setSelectionRange(caret, caret);
    atSuggest.hide();
    if (a.id !== state.app) addTag(a.id);
    noteInput.focus();
  }
  noteInput.addEventListener('input', checkAt);
  noteInput.addEventListener('click', checkAt);
  noteInput.addEventListener('blur', () => setTimeout(() => atSuggest.hide(), 120));
  noteInput.addEventListener('keydown', e => {
    if (atSuggest.key(e)) return;
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); save(); }
  });
  noteInput.addEventListener('keyup', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') checkAt(); });

  function mentionsIn(text) {
    const t = norm(text), found = [];
    const apps = [...DD.apps()].sort((a, b) => b.name.length - a.name.length);
    for (const a of apps) if (t.includes('@' + norm(a.name))) found.push(a.id);
    return found;
  }

  function save() {
    const text = noteInput.value.trim();
    if (!text) { noteInput.focus(); DD.toast('Write what you noticed first.'); return; }
    const mentioned = mentionsIn(text);
    let app = state.app;
    if (!app && mentioned.length) app = mentioned[0];
    if (!app) { DD.toast('Pick the app first.'); appInput.hidden = false; appInput.focus(); return; }
    const tags = [...new Set([...state.tags, ...mentioned])].filter(id => id !== app);
    const now = new Date().toISOString();
    const issue = {
      id: DD.uid(), app, tags, text, kind: state.kind, where: state.where,
      urgent: $('#urgent-input').checked, status: 'open', created: now, updated: now, fixed: null, followups: []
    };
    const list = DD.store.issues(); list.unshift(issue);
    if (!DD.store.saveIssues(list)) return;
    remember(app);
    state.app = app; state.tags = [];
    noteInput.value = ''; $('#urgent-input').checked = false;
    renderCapture(); noteInput.focus();
    DD.toast(`Saved to ${DD.app(app).name}` + (tags.length ? ` + ${DD.fmt.plural(tags.length, 'tagged app')}` : ''));
  }
  $('#save-btn').addEventListener('click', save);

  /* ------------------------------------------------------------ the list */
  const listEl = $('#issue-list');
  function filtered() {
    const q = norm(state.search).trim();
    return DD.store.issues().filter(it => {
      if (state.status !== 'all' && it.status !== state.status) return false;
      if (state.appFilter && it.app !== state.appFilter && !(it.tags || []).includes(state.appFilter)) return false;
      if (!state.appFilter && !state.showArchived && DD.isArchived(it.app)) return false;
      if (q) {
        const hay = norm([it.text, ...(it.followups || []).map(f => f.text), DD.app(it.app).name, ...(it.tags || []).map(t => DD.app(t).name), it.where].join(' '));
        if (!q.split(/\s+/).every(w => hay.includes(w))) return false;
      }
      return true;
    });
  }
  const byUrgentThenNew = (a, b) => (b.status === 'open') - (a.status === 'open') || (!!b.urgent - !!a.urgent) || (b.created || '').localeCompare(a.created || '');

  function highlight(it) {
    let html = esc(it.text);
    for (const id of [it.app, ...(it.tags || [])]) {
      const name = esc(DD.app(id).name);
      html = html.split('@' + name).join(`<span class="mention">@${name}</span>`);
    }
    return html;
  }

  function issueHtml(it, ctx = {}) {
    const main = DD.app(it.app), kind = KINDS[it.kind] || KINDS.bug;
    const editing = state.editing === it.id;
    const meta = [];
    if (ctx.showApp) meta.push(DD.appChip(main, { button: true }));
    if (ctx.taggedFrom) meta.push(`tagged from ${DD.appChip(main, { button: true })}`);
    const others = (it.tags || []).filter(t => t !== ctx.blockApp);
    if (others.length && !ctx.taggedFrom) meta.push(`also ${others.map(t => DD.appChip(DD.app(t), { button: true })).join(' ')}`);
    if (it.urgent && it.status === 'open') meta.push('<span class="badge badge-urgent">URGENT</span>');
    if (it.where) meta.push(esc(it.where));
    meta.push(`<time datetime="${esc(it.created)}" title="${esc(fmt.dateTime(it.created))}">${esc(fmt.ago(it.created))}</time>`);
    if (it.status === 'fixed' && it.fixed) meta.push(`fixed ${esc(fmt.ago(it.fixed))}`);
    if (it.from) meta.push(`from ${esc(it.from)}`);

    const followups = (it.followups || []).length
      ? `<ul class="followups">${it.followups.map(f => `<li><time title="${esc(fmt.dateTime(f.t))}">${esc(fmt.ago(f.t))}</time>${esc(f.text)}</li>`).join('')}</ul>` : '';
    const followForm = state.followup === it.id
      ? `<form class="followup-form" data-id="${esc(it.id)}"><input type="text" name="f" placeholder="Add a follow-up (still happening, found the cause…)" aria-label="Follow-up"><button class="btn btn-small btn-primary" type="submit">Add</button><button class="btn btn-small" type="button" data-act="followup-cancel">Cancel</button></form>` : '';
    const menu = state.menu === it.id ? `<div class="menu" role="menu">
        <button type="button" data-act="edit" data-id="${esc(it.id)}">Edit</button>
        <button type="button" data-act="followup" data-id="${esc(it.id)}">Add a follow-up</button>
        <button type="button" data-act="copy-one" data-id="${esc(it.id)}">Copy for Claude</button>
        <button type="button" data-act="delete" data-id="${esc(it.id)}" class="btn-danger">Delete</button>
      </div>` : '';

    return `<div class="issue${it.status === 'fixed' ? ' is-fixed' : ''}${ctx.taggedFrom ? ' is-tagged' : ''}" data-issue="${esc(it.id)}">
      <div class="issue-kind" title="${kind.label}" aria-label="${kind.label}">${kind.icon}</div>
      <div class="issue-body">
        ${editing ? '' : `<div class="issue-text">${highlight(it)}</div>`}
        <div class="issue-meta">${meta.join('<span class="sep">·</span>')}</div>
      </div>
      <div class="issue-actions">
        <button type="button" class="fix-btn" data-act="fix" data-id="${esc(it.id)}" aria-pressed="${it.status === 'fixed'}"><span class="box" aria-hidden="true">${it.status === 'fixed' ? '✓' : ''}</span>${it.status === 'fixed' ? 'Fixed' : 'Mark fixed'}</button>
        <span class="menu-wrap"><button type="button" class="more" data-act="menu" data-id="${esc(it.id)}" aria-label="More for this note" aria-expanded="${state.menu === it.id}">⋯</button>${menu}</span>
      </div>
      ${editing ? editHtml(it) : ''}
      ${followups}${followForm}
    </div>`;
  }

  function appOptions(selected, exclude) {
    const apps = DD.apps().filter(a => !(exclude || []).includes(a.id));
    return DD.tierOptions(apps, a => `<option value="${esc(a.id)}"${a.id === selected ? ' selected' : ''}>${esc(a.emoji)} ${esc(a.name)}</option>`);
  }
  function editHtml(it) {
    const d = state.draft;
    return `<div class="issue-edit" data-id="${esc(it.id)}">
      <textarea name="text" aria-label="Note">${esc(d.text)}</textarea>
      <div class="row">
        <label class="field-label">App <select name="app">${appOptions(d.app)}</select></label>
        <label class="field-label">Kind <select name="kind">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}"${k === d.kind ? ' selected' : ''}>${v.icon} ${v.label}</option>`).join('')}</select></label>
        <label class="field-label">Where <select name="where"><option value="">—</option>${WHERE.map(w => `<option${w === d.where ? ' selected' : ''}>${esc(w)}</option>`).join('')}</select></label>
        <label class="urgent-toggle"><input type="checkbox" name="urgent"${d.urgent ? ' checked' : ''}> Urgent</label>
      </div>
      <div class="row"><span class="field-label">Also affects</span>
        ${d.tags.map(t => { const a = DD.app(t); return `<span class="chip chip-dot" style="--chip-c:${DD.appColor(a)}">${esc(a.emoji)} ${esc(a.name)}<button type="button" class="x" data-act="edit-untag" data-tag="${esc(t)}" aria-label="Remove">×</button></span>`; }).join('')}
        <select name="addtag" aria-label="Tag another app"><option value="">+ Tag an app…</option>${appOptions('', [d.app, ...d.tags])}</select>
      </div>
      <div class="row"><button type="button" class="btn btn-primary btn-small" data-act="edit-save">Save changes</button><button type="button" class="btn btn-small" data-act="edit-cancel">Cancel</button></div>
    </div>`;
  }

  function blockHead(a, open, total, tagged) {
    const last = a.lastWorked ? `worked on ${fmt.since(a.lastWorked)}` : '';
    const counts = [total || !tagged ? `${open} open` : '', total > open ? `${total - open} fixed` : '', tagged ? `${tagged} tagged from other apps` : ''].filter(Boolean).join(' · ');
    return `<div class="app-block-head" style="--chip-c:${DD.appColor(a)}">
      <h3>${esc(a.emoji)} ${esc(a.name)}</h3>
      <span class="group-pill">${esc(DD.group(a.group).name)}</span>
      <span class="meta">${counts}${last ? ' · ' + esc(last) : ''}${DD.isArchived(a.id) ? ' · archived' : ''}</span>
      <button type="button" class="btn btn-small" data-act="note-for" data-app="${esc(a.id)}">+ Note</button>
      ${a.missing ? '' : `<button type="button" class="btn btn-small" data-open-app="${esc(a.id)}">Details</button>`}
    </div>`;
  }

  function render() {
    const all = DD.store.issues();
    const list = filtered();
    updateCount();
    renderFilterSelect(all);
    if (!all.length) {
      listEl.innerHTML = `<div class="empty-state"><div class="big">📝</div><p><b>No notes yet.</b></p><p>When something is off in an app, pick the app above, write what you saw, and press Save.<br>Type <b>@</b> in the note to tag any other app it touches.</p></div>`;
      return;
    }
    let html = '';
    if (!list.length) {
      html = `<div class="empty-state"><p>${state.status === 'open' ? 'Nothing open here 🎉' : 'No notes match.'}</p></div>`;
    } else if (state.arrange === 'new') {
      html = list.slice().sort((a, b) => (b.created || '').localeCompare(a.created || '')).map(it => issueHtml(it, { showApp: true })).join('');
    } else {
      /* by app: each note under its app, and again (faded) under every app it tags */
      const blocks = new Map();
      const add = (id, it, tagged) => { if (!blocks.has(id)) blocks.set(id, []); blocks.get(id).push({ it, tagged }); };
      for (const it of list) {
        add(it.app, it, false);
        for (const t of it.tags || []) if (!state.appFilter || state.appFilter === t) add(t, it, true);
      }
      if (state.appFilter) for (const k of [...blocks.keys()]) if (k !== state.appFilter) blocks.delete(k);
      const order = [...blocks.entries()].map(([id, items]) => {
        const own = items.filter(x => !x.tagged);
        const open = own.filter(x => x.it.status === 'open').length;
        const newest = items.reduce((m, x) => (x.it.created > m ? x.it.created : m), '');
        const urgent = own.some(x => x.it.urgent && x.it.status === 'open');
        return { id, items, open, total: own.length, tagged: items.length - own.length, newest, urgent };
      }).sort((a, b) => (b.urgent - a.urgent) || (b.open - a.open) || b.newest.localeCompare(a.newest));
      html = order.map(b => {
        const a = DD.app(b.id);
        const rows = b.items.slice().sort((x, y) => (x.tagged - y.tagged) || byUrgentThenNew(x.it, y.it))
          .map(x => issueHtml(x.it, { taggedFrom: x.tagged, blockApp: b.id })).join('');
        return `<article class="card app-block">${blockHead(a, b.open, b.total, b.tagged)}${rows}</article>`;
      }).join('');
    }
    const hidden = !state.appFilter && !state.showArchived ? all.filter(it => DD.isArchived(it.app) && (state.status === 'all' || it.status === state.status)).length : 0;
    if (hidden) html += `<p class="hint" style="text-align:center">${DD.fmt.plural(hidden, 'note')} ${hidden === 1 ? 'belongs' : 'belong'} to archived apps. <button type="button" class="link-btn" data-act="show-archived">Show them</button></p>`;
    if (state.showArchived && !state.appFilter) html += `<p class="hint" style="text-align:center"><button type="button" class="link-btn" data-act="hide-archived">Hide archived apps’ notes</button></p>`;
    listEl.innerHTML = html;
    if (state.followup) { const f = listEl.querySelector('.followup-form input'); if (f) f.focus(); }
  }

  function renderFilterSelect(all) {
    const sel = $('#issue-app-filter');
    const counts = new Map();
    for (const it of all) for (const id of [it.app, ...(it.tags || [])]) counts.set(id, (counts.get(id) || 0) + (it.status === 'open' ? 1 : 0));
    const ids = [...new Set(all.flatMap(it => [it.app, ...(it.tags || [])]))];
    const opt = a => `<option value="${esc(a.id)}"${a.id === state.appFilter ? ' selected' : ''}>${esc(a.emoji)} ${esc(a.name)} (${counts.get(a.id) || 0} open)</option>`;
    sel.innerHTML = `<option value="">All apps</option>${DD.tierOptions(ids.map(DD.app), opt)}`;
    if (state.appFilter && !ids.includes(state.appFilter)) {
      const a = DD.app(state.appFilter);
      sel.insertAdjacentHTML('beforeend', `<option value="${esc(a.id)}" selected>${esc(a.emoji)} ${esc(a.name)} (0 open)</option>`);
    }
    sel.value = state.appFilter;
  }

  function updateCount() {
    const n = DD.store.issues().filter(it => it.status === 'open' && !DD.isArchived(it.app)).length;
    $('#tab-open-count').textContent = n ? String(n) : '';
  }

  /* ------------------------------------------------------------ list actions */
  function updateIssue(id, fn) {
    const list = DD.store.issues();
    const it = list.find(x => x.id === id); if (!it) return;
    fn(it); it.updated = new Date().toISOString();
    DD.store.saveIssues(list);
  }
  function readDraft() {
    const box = listEl.querySelector('.issue-edit'); if (!box || !state.draft) return;
    state.draft.text = box.querySelector('[name=text]').value;
    state.draft.app = box.querySelector('[name=app]').value;
    state.draft.kind = box.querySelector('[name=kind]').value;
    state.draft.where = box.querySelector('[name=where]').value;
    state.draft.urgent = box.querySelector('[name=urgent]').checked;
    state.draft.tags = state.draft.tags.filter(t => t !== state.draft.app);
  }

  listEl.addEventListener('click', e => {
    const openApp = e.target.closest('[data-open-app]');
    if (openApp) { DD.drawer.open(openApp.dataset.openApp); return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const id = b.dataset.id, act = b.dataset.act;
    if (act !== 'menu') state.menu = null;
    switch (act) {
      case 'menu': state.menu = state.menu === id ? null : id; render(); break;
      case 'fix':
        updateIssue(id, it => {
          it.status = it.status === 'fixed' ? 'open' : 'fixed';
          it.fixed = it.status === 'fixed' ? new Date().toISOString() : null;
        });
        break;
      case 'edit': {
        const it = DD.store.issues().find(x => x.id === id);
        state.editing = id; state.draft = { text: it.text, app: it.app, tags: [...(it.tags || [])], kind: it.kind, where: it.where || '', urgent: !!it.urgent };
        render(); const ta = listEl.querySelector('.issue-edit textarea'); if (ta) ta.focus();
        break;
      }
      case 'edit-untag': readDraft(); state.draft.tags = state.draft.tags.filter(t => t !== b.dataset.tag); render(); break;
      case 'edit-cancel': state.editing = null; state.draft = null; render(); break;
      case 'edit-save': {
        readDraft(); const d = state.draft, eid = state.editing;
        if (!d.text.trim()) { DD.toast('A note needs some words.'); return; }
        const tags = [...new Set([...d.tags, ...mentionsIn(d.text)])].filter(t => t !== d.app);
        state.editing = null; state.draft = null;
        updateIssue(eid, it => { it.text = d.text.trim(); it.app = d.app; it.tags = tags; it.kind = d.kind; it.where = d.where; it.urgent = d.urgent; });
        break;
      }
      case 'followup': state.followup = id; render(); break;
      case 'followup-cancel': state.followup = null; render(); break;
      case 'copy-one': {
        const it = DD.store.issues().find(x => x.id === id);
        DD.copyText(claudeText([it])).then(ok => DD.toast(ok ? 'Copied. Paste it into Claude.' : 'Could not copy.'));
        render(); break;
      }
      case 'delete': {
        const list = DD.store.issues(), i = list.findIndex(x => x.id === id); if (i < 0) return;
        const [gone] = list.splice(i, 1);
        DD.store.toTrash(gone); DD.store.saveIssues(list);
        DD.toast('Note deleted.', { action: 'Undo', onAction: () => restore(gone.id) });
        break;
      }
      case 'note-for': DD.issues.startNote(b.dataset.app); break;
      case 'show-archived': state.showArchived = true; render(); break;
      case 'hide-archived': state.showArchived = false; render(); break;
    }
  });
  listEl.addEventListener('change', e => {
    if (e.target.name === 'addtag' && e.target.value) { readDraft(); state.draft.tags.push(e.target.value); render(); }
    else if (e.target.name === 'app' && e.target.closest('.issue-edit')) { readDraft(); render(); }
  });
  listEl.addEventListener('submit', e => {
    const f = e.target.closest('.followup-form'); if (!f) return;
    e.preventDefault();
    const text = f.querySelector('input').value.trim(); if (!text) return;
    state.followup = null;
    updateIssue(f.dataset.id, it => { (it.followups ||= []).push({ t: new Date().toISOString(), text }); });
  });
  listEl.addEventListener('keydown', e => {
    if (e.key === 'Escape') { state.menu = null; state.followup = null; if (state.editing) { state.editing = null; state.draft = null; } render(); }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.target.closest('.issue-edit')) listEl.querySelector('[data-act="edit-save"]').click();
  });
  document.addEventListener('click', e => {
    if (state.menu && !e.target.closest('.issue-actions')) { state.menu = null; render(); }
    if (!e.target.closest('.menu-wrap')) $('#more-menu').hidden = true;
  });

  function restore(id) {
    const it = DD.store.fromTrash(id); if (!it) return;
    const list = DD.store.issues(); list.push(it);
    list.sort((a, b) => (b.created || '').localeCompare(a.created || ''));
    DD.store.saveIssues(list); DD.toast('Note restored.');
  }

  /* ------------------------------------------------------------ tools row */
  $('#issue-search').addEventListener('input', e => { state.search = e.target.value; render(); });
  $('#issue-app-filter').addEventListener('change', e => { state.appFilter = e.target.value; render(); });
  $('#status-seg').addEventListener('click', e => {
    const b = e.target.closest('[data-status]'); if (!b) return;
    state.status = b.dataset.status; DD.store.setPref('status', state.status); DD.setSeg($('#status-seg'), 'status', state.status); render();
  });
  $('#arrange-seg').addEventListener('click', e => {
    const b = e.target.closest('[data-arrange]'); if (!b) return;
    state.arrange = b.dataset.arrange; DD.store.setPref('arrange', state.arrange); DD.setSeg($('#arrange-seg'), 'arrange', state.arrange); render();
  });

  /* Copy for Claude: the notes you can see, as a to-do list with folder hints */
  function claudeText(items) {
    const byApp = new Map();
    for (const it of items) { if (!byApp.has(it.app)) byApp.set(it.app, []); byApp.get(it.app).push(it); }
    const open = items.filter(i => i.status === 'open').length;
    const lines = [`Notes from my Dev Desk — ${DD.fmt.plural(items.length, 'note')}${open !== items.length ? ` (${open} open)` : ''}, copied ${fmt.dateTime(new Date())}.`,
      'Each is something I noticed while testing. Please look into them; ask me if one is unclear.', ''];
    for (const [id, list] of byApp) {
      const a = DD.app(id);
      const where = (a.folders || []).length ? ` (sandbox: ${a.folders.slice(0, 2).map(f => f + '/').join(', ')})` : '';
      lines.push(`## ${a.name}${where}`);
      list.sort(byUrgentThenNew).forEach((it, n) => {
        const k = KINDS[it.kind] || KINDS.bug;
        const bits = [k.label, it.where, fmt.date(it.created), it.urgent && it.status === 'open' ? 'URGENT' : '', it.status === 'fixed' ? 'marked fixed' : ''].filter(Boolean).join(' · ');
        lines.push(`${n + 1}. [${bits}] ${it.text.replace(/\n+/g, ' ')}`);
        if ((it.tags || []).length) lines.push(`   Also affects: ${it.tags.map(t => DD.app(t).name).join(', ')}`);
        for (const f of it.followups || []) lines.push(`   Follow-up ${fmt.date(f.t)}: ${f.text}`);
      });
      lines.push('');
    }
    return lines.join('\n').trim() + '\n';
  }
  $('#copy-claude-btn').addEventListener('click', async () => {
    const items = filtered();
    if (!items.length) { DD.toast('No notes to copy with these filters.'); return; }
    const ok = await DD.copyText(claudeText(items));
    DD.toast(ok ? `Copied ${DD.fmt.plural(items.length, 'note')}. Paste them into Claude.` : 'Could not copy in this browser.');
  });

  /* ⋯ menu: backup, add app, recently deleted */
  $('#more-btn').addEventListener('click', e => {
    e.stopPropagation();
    const m = $('#more-menu'); m.hidden = !m.hidden; $('#more-btn').setAttribute('aria-expanded', String(!m.hidden));
    if (!m.hidden) DD.placeMenu(m, $('#more-btn'));
  });
  $('#more-menu').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    $('#more-menu').hidden = true;
    if (b.dataset.act === 'export') {
      const d = DD.dayKey(new Date());
      DD.download(`dev-desk-backup-${d}.json`, JSON.stringify(DD.store.exportAll(), null, 2));
      DD.toast('Backup saved to your Downloads.');
    } else if (b.dataset.act === 'import') {
      $('#import-file').click();
    } else if (b.dataset.act === 'add-app') {
      const name = (prompt('Name of the app to add to the list:') || '').trim();
      if (!name) return;
      const existing = DD.apps().find(a => norm(a.name) === norm(name));
      if (existing) { pickApp(existing.id); DD.toast(`${existing.name} is already on the list.`); return; }
      const emoji = (prompt('An emoji for it (optional):', '🧩') || '🧩').trim().slice(0, 4);
      const id = 'custom-' + norm(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      DD.store.addCustomApp({ id, name, emoji, added: new Date().toISOString() });
      pickApp(id); noteInput.focus();
      DD.toast(`${name} added. The next scan can map its folder too.`);
    } else if (b.dataset.act === 'trash') {
      DD.drawer.openTrash();
    } else if (b.dataset.act === 'push-settings') {
      DD.sync.settings();
    }
  });
  $('#import-file').addEventListener('change', async e => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    try {
      const r = DD.store.importAll(JSON.parse(await f.text()));
      DD.toast(`Backup loaded: ${r.added} new, ${r.updated} updated.`);
    } catch (err) { DD.toast(err.message || 'That file could not be read.'); }
  });

  /* ------------------------------------------------------------ public */
  DD.issues = {
    render,
    restore,
    renderCapture,
    claudeText,
    KINDS,
    forApp(id) { return DD.store.issues().filter(it => it.app === id || (it.tags || []).includes(id)); },
    openCount(id) { return DD.store.issues().filter(it => it.status === 'open' && (it.app === id || (it.tags || []).includes(id))).length; },
    issueHtml,
    showFor(id) {
      DD.drawer.close();
      state.appFilter = id;
      location.hash = '#issues';
      render();
      setTimeout(() => $('#issue-list').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    },
    startNote(id) {
      DD.drawer.close();
      location.hash = '#issues';
      pickApp(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => noteInput.focus(), 60);
    }
  };
  DD.on('issues', () => { render(); });
  DD.on('archive', () => { render(); renderCapture(); });
  DD.on('apps', () => { render(); renderCapture(); });

  DD.setSeg($('#status-seg'), 'status', state.status);
  DD.setSeg($('#arrange-seg'), 'arrange', state.arrange);
  renderCapture();
  render();
})();
