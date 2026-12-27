/* Dev Desk — the side panel: one app's whole story (and "Recently deleted"). */
(function () {
  'use strict';
  const { $, esc, fmt } = DD;
  const D = DD.data;
  const drawer = $('#drawer'), scrim = $('#scrim');
  let current = null, lastFocus = null, more = {};

  function open(id) {
    if (!drawer.hidden && current === id) return;
    if (drawer.hidden) lastFocus = document.activeElement;
    current = id; more = {};
    renderApp();
    drawer.hidden = false; scrim.hidden = false;
    document.body.style.overflow = 'hidden';
    drawer.scrollTop = 0;
    drawer.focus();
  }
  function close() {
    if (drawer.hidden) return;
    drawer.hidden = true; scrim.hidden = true; current = null;
    document.body.style.overflow = '';
    DD.tip.hide();
    if (lastFocus && lastFocus.isConnected && lastFocus.focus) lastFocus.focus();
  }

  function head(a) {
    const archived = DD.isArchived(a.id);
    return `<div class="drawer-head" style="--chip-c:${DD.appColor(a)}">
      <span class="em" aria-hidden="true">${esc(a.emoji)}</span>
      <div><h2>${esc(a.name)}</h2><div class="group-line">${esc(DD.group(a.group).name)}${archived ? ' · archived' : ''}</div></div>
      <div class="acts">
        ${a.url ? `<a class="btn btn-small" href="${esc(a.url)}" target="_blank" rel="noopener">Open on the site ↗</a>` : ''}
        <button type="button" class="btn btn-small" data-act="note">+ Note</button>
        <button type="button" class="btn btn-small" data-act="archive">${archived ? 'Unarchive' : 'Archive'}</button>
        <button type="button" class="icon-btn" data-act="close" aria-label="Close">✕</button>
      </div>
    </div>`;
  }

  function issuesCard(a) {
    const list = DD.issues.forApp(a.id);
    const open = list.filter(i => i.status === 'open').sort((x, y) => (!!y.urgent - !!x.urgent) || y.created.localeCompare(x.created));
    const fixed = list.length - open.length;
    const rows = open.slice(0, more.issues ? 99 : 5).map(it => {
      const k = DD.issues.KINDS[it.kind] || DD.issues.KINDS.bug;
      const other = it.app === a.id ? (it.tags || []) : [it.app];
      return `<div class="issue"><div class="issue-kind" title="${k.label}">${k.icon}</div>
        <div class="issue-body"><div class="issue-text">${esc(it.text)}</div>
          <div class="issue-meta">${it.urgent ? '<span class="badge badge-urgent">URGENT</span><span class="sep">·</span>' : ''}${esc(fmt.ago(it.created))}${it.where ? ' · ' + esc(it.where) : ''}${other.length ? ` · ${it.app === a.id ? 'also' : 'from'} ${other.map(t => DD.appChip(DD.app(t), { button: true })).join(' ')}` : ''}</div></div>
        <div class="issue-actions"><button type="button" class="fix-btn" data-fix="${esc(it.id)}"><span class="box" aria-hidden="true"></span>Mark fixed</button></div></div>`;
    }).join('');
    return `<section class="card"><h3>Issues <span class="card-note">${open.length} open${fixed ? ` · ${fixed} fixed` : ''}</span></h3>
      ${rows || '<p class="hint" style="margin:0">No open notes for this app.</p>'}
      ${open.length > 5 && !more.issues ? `<button type="button" class="link-btn" data-more="issues">Show all ${open.length}</button>` : ''}
      <div style="display:flex;gap:8px;margin-top:10px"><button type="button" class="btn btn-small btn-primary" data-act="note">+ Note for ${esc(a.name)}</button>${list.length ? '<button type="button" class="btn btn-small" data-act="see-issues">See them on the Issues side</button>' : ''}</div>
    </section>`;
  }

  function liveCard(a) {
    const d = a.diff;
    let body;
    if (a.site === 'none' || !a.live || !a.live.length) body = '<p class="hint" style="margin:0">This app is not on eagleviewmusic.com.</p>';
    else if (!d) body = `<p class="hint" style="margin:0">On the site at <code>${esc(a.live.join(', '))}</code>. Not compared file by file (no sandbox/site pair in the registry).</p>`;
    else if (d.notLive) body = '<p class="hint" style="margin:0">Its site folder is not live yet.</p>';
    else {
      const list = (title, files, n, note) => n ? `<p style="margin:10px 0 0"><b>${esc(title)}</b> <span class="card-note">${note}</span></p><ul class="file-list">${files.map(f => `<li>${esc(f)}</li>`).join('')}${n > files.length ? `<li>… and ${n - files.length} more</li>` : ''}</ul>` : '';
      body = (!d.changed && !d.added && !d.siteNewer)
        ? '<p class="live-ok" style="margin:0">✓ The sandbox matches what is live.</p>'
        : `<p style="margin:0">${d.changed ? `<span class="live-ahead">${fmt.plural(d.changed, 'file')} changed since the last push</span>` : '<span class="live-ok">✓ No changed files waiting</span>'}</p>` +
          list('Changed in the sandbox, not live yet', d.files, d.changed, 'newer than the last push of that file') +
          list('Only in the sandbox', d.newFiles, d.added, 'never pushed (work files and backups are left out)') +
          list('Newer on the site', d.siteNewerFiles, d.siteNewer, 'changed on the site after the sandbox copy (e.g. published from the app)');
      body += `<p class="hint" style="margin:10px 0 0">Compared: ${d.pairs.map(([s, l]) => `<code>${esc(s)}/</code> ↔ site <code>${esc(l)}/</code>`).join(', ')} as of the last scan.</p>`;
    }
    return `<section class="card"><h3>Sandbox vs the site</h3>${body}</section>`;
  }

  function notesCard(a) {
    if (!a.notes || !a.notes.length) return '';
    const shown = more.notes ? a.notes : a.notes.slice(0, 4);
    return `<section class="card"><h3>What Claude remembers <span class="card-note">${fmt.plural(a.notes.length, 'memory note')}</span></h3>
      ${shown.map(n => `<div class="note-item"><div class="n">${esc(n.name)}</div><div class="d">${esc(n.description)}</div>${n.modified ? `<div class="m">updated ${esc(fmt.date(n.modified))}</div>` : ''}</div>`).join('')}
      ${a.notes.length > 4 && !more.notes ? `<button type="button" class="link-btn" data-more="notes">Show all ${a.notes.length}</button>` : ''}
    </section>`;
  }

  function renderApp() {
    const a = DD.app(current);
    const sessions = D.sessions.filter(s => s.apps.some(x => x[0] === a.id));
    const pushes = D.pushes.filter(p => p.apps.includes(a.id));
    const lastPush = pushes[0];
    const facts = [
      ['Last worked with Claude', a.lastWorked ? `${fmt.date(a.lastWorked)} <span class="muted">· ${esc(fmt.since(a.lastWorked))}</span>` : '<span class="muted">not in the session logs</span>'],
      ['Last file change', a.lastModified ? `${fmt.date(a.lastModified)} <span class="muted">· ${esc(a.lastFile || '')}</span>` : '<span class="muted">—</span>'],
      ['Last pushed live', lastPush ? `${fmt.date(lastPush.d)} <span class="muted">· ${esc(lastPush.s)}</span>` : '<span class="muted">never</span>'],
      ['First pushed', a.firstPush ? fmt.date(a.firstPush, true) : '<span class="muted">—</span>'],
      ['Oldest file', a.firstCreated ? fmt.date(a.firstCreated, true) : '<span class="muted">—</span>'],
      ['Sandbox folders', a.folders && a.folders.length ? a.folders.map(f => `<code>${esc(f)}</code>`).join(', ') + ` <span class="muted">· ${fmt.plural(a.files || 0, 'file')}, ${fmt.bytes(a.bytes)}</span>` : '<span class="muted">none</span>'],
      ['On the site', a.live && a.live.length ? a.live.map(l => `<code>${esc(l)}/</code>`).join(', ') : '<span class="muted">no</span>']
    ];
    drawer.innerHTML = head(a) + `<div class="drawer-body">
      ${a.about ? `<p class="app-about" style="--chip-c:${DD.appColor(a)}">${esc(a.about)}</p>` : ''}
      <div class="mini-tiles">
        <div class="tile"><div class="tile-label">With Claude</div><div class="tile-value">${fmt.hoursNum(a.minutes)}<small>h</small></div></div>
        <div class="tile"><div class="tile-label">Sessions</div><div class="tile-value">${sessions.length}</div></div>
        <div class="tile"><div class="tile-label">Edits</div><div class="tile-value">${fmt.int(a.edits)}</div></div>
        <div class="tile"><div class="tile-label">Pushes</div><div class="tile-value">${pushes.length}</div></div>
      </div>
      <section class="card"><h3>Last 90 days <span class="card-note">hours with Claude per day</span></h3><div class="chart" id="dr-days"></div></section>
      ${issuesCard(a)}
      <section class="card"><h3>Dates</h3><dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></section>
      ${liveCard(a)}
      ${notesCard(a)}
      <section class="card"><h3>Sessions <span class="card-note">${fmt.plural(sessions.length, 'Claude session')} touched it</span></h3>
        <div class="rows">${sessions.slice(0, more.sessions ? 999 : 8).map(s => DD.progress.sessionRow(s, a.id)).join('') || '<p class="hint" style="margin:0">None in the logs (they start ' + esc(fmt.date(D.sources.firstSession)) + ').</p>'}</div>
        ${sessions.length > 8 && !more.sessions ? `<button type="button" class="link-btn" data-more="sessions">Show all ${sessions.length}</button>` : ''}</section>
      <section class="card"><h3>Pushes <span class="card-note">to eagleviewmusic.com</span></h3>
        <div class="rows">${pushes.slice(0, more.pushes ? 999 : 6).map(p => DD.progress.pushRow(p, true)).join('') || '<p class="hint" style="margin:0">Never pushed.</p>'}</div>
        ${pushes.length > 6 && !more.pushes ? `<button type="button" class="link-btn" data-more="pushes">Show all ${pushes.length}</button>` : ''}</section>
      <section class="card"><h3>When its files last changed <span class="card-note">files per week, by their last change — older work shows here too</span></h3><div class="chart" id="dr-files"></div></section>
    </div>`;

    /* last 90 days */
    const end = D.generatedAt ? DD.toDate(D.generatedAt) : new Date(); end.setHours(0, 0, 0, 0);
    const pts = [];
    for (let i = 89; i >= 0; i--) {
      const d = DD.addDays(end, -i), k = DD.dayKey(d), v = (a.daily || {})[k];
      const label = d.getDate() === 1 ? fmt.date(d).replace(/,.*$/, '') : '';
      pts.push({ v: v ? v[0] / 60 : 0, label, tip: `<b>${fmt.weekday(d)}, ${fmt.date(d)}</b><br>${v ? `${fmt.hours(v[0])}${v[1] ? ` · ${fmt.plural(v[1], 'edit')}` : ''}` : 'no Claude work'}` });
    }
    DD.charts.columns($('#dr-days'), pts, { color: DD.appColor(a), height: 120, tickFmt: t => t ? t + 'h' : '0', label: 'Hours per day, last 90 days' });

    /* file weeks, from the oldest week to now */
    const wk = a.fileWeeks || {};
    const keys = Object.keys(wk).sort();
    if (keys.length) {
      const weeks = [];
      for (let d = DD.parseDay(keys[0]); d <= end; d = DD.addDays(d, 7)) weeks.push(DD.dayKey(d));
      DD.charts.columns($('#dr-files'), weeks.map((k, i) => {
        const d = DD.parseDay(k);
        const label = weeks.length <= 16 || i % Math.ceil(weeks.length / 8) === 0 ? fmt.date(d).replace(/,.*$/, '') : '';
        return { v: wk[k] || 0, label, tip: `<b>Week of ${fmt.date(d, true)}</b><br>${fmt.plural(wk[k] || 0, 'file')} last changed that week` };
      }), { color: 'var(--g0)', height: 110, label: 'Files by week of last change' });
    } else $('#dr-files').innerHTML = '<p class="hint" style="margin:0">No files found.</p>';
  }

  function openTrash() {
    lastFocus = document.activeElement; current = '__trash';
    renderTrash();
    drawer.hidden = false; scrim.hidden = false; document.body.style.overflow = 'hidden'; drawer.focus();
  }
  function renderTrash() {
    const t = DD.store.trash();
    drawer.innerHTML = `<div class="drawer-head"><span class="em">🗑️</span><div><h2>Recently deleted</h2><div class="group-line" style="--chip-c:var(--g0)">the last ${t.length} deleted notes</div></div>
      <div class="acts"><button type="button" class="icon-btn" data-act="close" aria-label="Close">✕</button></div></div>
      <div class="drawer-body"><section class="card">${t.map(it => `<div class="issue"><div class="issue-kind">${(DD.issues.KINDS[it.kind] || DD.issues.KINDS.bug).icon}</div>
        <div class="issue-body"><div class="issue-text">${esc(it.text)}</div><div class="issue-meta">${DD.appChip(DD.app(it.app))} · deleted ${esc(fmt.ago(it.deletedAt))}</div></div>
        <div class="issue-actions"><button type="button" class="btn btn-small" data-restore="${esc(it.id)}">Restore</button></div></div>`).join('') || '<p class="hint" style="margin:0">Nothing deleted.</p>'}</section></div>`;
  }

  drawer.addEventListener('click', e => {
    const t = e.target;
    const act = t.closest('[data-act]');
    if (act) {
      const a = act.dataset.act;
      if (a === 'close') close();
      else if (a === 'note') DD.issues.startNote(current);
      else if (a === 'see-issues') DD.issues.showFor(current);
      else if (a === 'archive') {
        const on = !DD.isArchived(current), id = current;
        DD.store.setArchived(id, on);
        DD.toast(on ? `${DD.app(id).name} archived. Its data stays here; find it on the Archive shelf.` : `${DD.app(id).name} is back.`, on ? { action: 'Undo', onAction: () => DD.store.setArchived(id, false) } : {});
      }
      return;
    }
    const m = t.closest('[data-more]');
    if (m) { more[m.dataset.more] = true; renderApp(); return; }
    const fix = t.closest('[data-fix]');
    if (fix) {
      const list = DD.store.issues(), it = list.find(x => x.id === fix.dataset.fix);
      if (it) { it.status = 'fixed'; it.fixed = it.updated = new Date().toISOString(); DD.store.saveIssues(list); DD.toast('Marked fixed.'); }
      return;
    }
    const r = t.closest('[data-restore]');
    if (r) { DD.issues.restore(r.dataset.restore); renderTrash(); return; }
    const app = t.closest('[data-open-app]');
    if (app) { open(app.dataset.openApp); }
  });
  scrim.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden && !e.defaultPrevented) close(); });
  const refresh = () => { if (drawer.hidden || !current) return; if (current === '__trash') renderTrash(); else { const st = drawer.scrollTop; renderApp(); drawer.scrollTop = st; } };
  DD.on('issues', refresh);
  DD.on('archive', refresh);
  window.addEventListener('resize', () => { if (!drawer.hidden && current !== '__trash') refresh(); });

  DD.drawer = { open, close, openTrash };
})();
