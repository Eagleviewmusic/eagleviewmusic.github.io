/* Dev Desk — the Progress side: tiles, where the time went, day by day, focus map,
   every-app table, sessions, pushes, and the archive shelf. All from data/desk-data.js. */
(function () {
  'use strict';
  const { $, $$, esc, fmt } = DD;
  const D = DD.data;
  const prefs = DD.store.prefs();
  const state = {
    range: prefs.range || '30', group: prefs.group || '', showArchived: false,
    sort: prefs.sort || { key: 'range', dir: -1 },
    hbarAll: false, heatAll: false, sessionsN: 12, pushesN: 12,
    hbarPie: !!prefs.hbarPie, daysPie: !!prefs.daysPie,          // bars or pie, per card
    span: prefs.pieSpan || 'all', spanDay: null,                 // the Day by day pie: how long, and a day inside it
    pins: {}                                                     // chart id -> the category kept lit by a click in its legend
  };

  if (state.group && !DD.groups.some(g => g.id === state.group)) state.group = '';   // a category that was renamed since

  /* ------------------------------------------------------------ the time window */
  const scanDay = D.generatedAt ? DD.toDate(D.generatedAt) : new Date();
  scanDay.setHours(0, 0, 0, 0);
  const firstDay = (() => {
    const ks = Object.keys(D.days || {}).sort();
    return ks.length ? DD.parseDay(ks[0]) : DD.addDays(scanDay, -30);
  })();
  function windowDays() {
    const start = state.range === 'all' ? firstDay : DD.addDays(scanDay, -(Number(state.range) - 1));
    const out = [];
    for (let d = new Date(start); d <= scanDay; d = DD.addDays(d, 1)) out.push(DD.dayKey(d));
    return out;
  }
  const inWindow = (iso, days) => { if (!iso) return false; const k = DD.dayKey(DD.toDate(iso)); return k >= days[0] && k <= days[days.length - 1]; };

  function visibleApps() {
    return DD.apps().filter(a => (!state.group || a.group === state.group) && (state.showArchived || !DD.isArchived(a.id)));
  }
  function sumRange(a, days) {
    let m = 0, e = 0, p = 0;
    for (const d of days) { const v = a.daily && a.daily[d]; if (v) { m += v[0]; e += v[1]; p += v[2] || 0; } }
    return { m, e, p };
  }
  const minutesOn = (a, d) => { const v = a.daily && a.daily[d]; return v ? v[0] : 0; };
  const mondayOf = k => { const d = DD.parseDay(k); return DD.dayKey(DD.addDays(d, -((d.getDay() + 6) % 7))); };
  const rangeName = () => state.range === 'all' ? 'since ' + fmt.date(firstDay) : `last ${state.range} days`;

  /* ------------------------------------------------------------ render all */
  let shown = { days: [], apps: [] };                            // what the bars cover right now, for the legend's hover
  function render() {
    if (!DD.hasData) {
      $('#prog-sub').innerHTML = 'No scan yet. In Terminal, run <code>node dev-desk/_tools/scan.mjs</code> from the Claude Apps folder, then reload.';
      return;
    }
    const days = windowDays();
    const apps = visibleApps();
    const sums = new Map(apps.map(a => [a.id, sumRange(a, days)]));
    const ctx = { days, apps, sums };
    shown = ctx;
    DD.tip.hide();
    renderTiles(ctx);
    renderHbar(ctx);
    renderDays(ctx);
    paintPins();
    renderHeat(ctx);
    renderTable(ctx);
    renderSessions(ctx);
    renderPushes(ctx);
    renderArchive();
  }

  function renderHead() {
    const s = D.sources || {};
    $('#prog-sub').innerHTML = DD.hasData
      ? `Built from ${fmt.plural(s.sessionLogs || 0, 'Claude session')} (${esc(fmt.date(s.firstSession))} – ${esc(fmt.date(D.generatedAt))}), the dates on your app folders, ${D.public ? '' : fmt.plural(s.memoryNotes || 0, 'memory note') + ', '}and ${fmt.plural(s.livePushes || 0, 'push', 'pushes')} to eagleviewmusic.com.`
      : '';
    $('#group-filter').innerHTML = `<option value="">All groups</option>` + DD.groups.filter(g => g.id !== 'custom' || DD.apps().some(a => a.group === 'custom')).map(g => `<option value="${esc(g.id)}"${g.id === state.group ? ' selected' : ''}>${esc(g.name)}</option>`).join('');
    DD.setSeg($('#range-seg'), 'range', state.range);
    const groups = DD.groups.filter(g => !state.group || g.id === state.group).filter(g => DD.apps().some(a => a.group === g.id));
    const legend = groups.map(g => `<button type="button" data-group="${esc(g.id)}"><i style="--c:${g.color}"></i>${esc(g.name)}</button>`).join('');
    $$('.legend-groups').forEach(el => { el.innerHTML = legend; });
    $('#legend-heat').innerHTML = `<span>Less</span><span class="heat-scale">${[1, 2, 3, 4, 5, 6].map(l => `<i style="background:var(--heat-${l})"></i>`).join('')}</span><span>More</span><span class="hint">under 10 min · 10–30 min · 30–60 min · 1–2 h · 2–4 h · 4 h +</span>`;
    const foot = [`<b>How the hours are counted:</b> every 5-minute slice of a Claude session counts toward the app folders it read, edited or opened in the browser; a quiet slice (thinking, talking) counts toward the last app for up to 30 minutes. Sessions can run side by side, so hours can add up past the clock.`,
      D.public
        ? `<b>This is the website copy.</b> Its numbers are from ${esc(fmt.dateTime(D.generatedAt))}; they change when it is refreshed from the Mac. It leaves out the Personal group and Claude's memory notes. Your notes here stay in this browser until you press <b>Push notes</b>.`
        : `<b>To refresh:</b> double-click <code>Refresh Dev Desk.command</code> in the dev-desk folder, or run <code>node dev-desk/_tools/scan.mjs</code> in the Claude Apps folder. Which folders belong to which app lives in <code>dev-desk/_tools/registry.mjs</code>.`];
    if ((D.unsorted || []).length) foot.push(`Folders not yet in the registry: ${D.unsorted.map(u => `<code>${esc(u.folder)}</code> (${fmt.hours(u.minutes)})`).join(', ')}.`);
    $('#prog-foot').innerHTML = foot.join('<br><br>');
  }

  /* ------------------------------------------------------------ tiles */
  function tile(label, value, foot, attrs) {
    const tag = attrs ? 'button' : 'div';
    return `<${tag} class="tile"${attrs ? ' type="button" ' + attrs : ''}><div class="tile-label">${label}</div><div class="tile-value">${value}</div><div class="tile-foot">${foot}</div></${tag}>`;
  }
  function renderTiles({ days, apps, sums }) {
    const ids = new Set(apps.map(a => a.id));
    let minutes = 0; for (const s of sums.values()) minutes += s.m;
    const worked = apps.filter(a => sums.get(a.id).m >= 5);
    const top = worked.slice().sort((a, b) => sums.get(b.id).m - sums.get(a.id).m)[0];
    const sessions = D.sessions.filter(s => (inWindow(s.start, days) || inWindow(s.end, days)) && (state.group ? s.apps.some(x => ids.has(x[0])) : true));
    const pushes = D.pushes.filter(p => inWindow(p.d, days) && p.apps.some(id => ids.has(id)));
    const open = DD.store.issues().filter(it => it.status === 'open' && ids.has(it.app));
    const urgent = open.filter(it => it.urgent).length;
    const quiet = apps.filter(a => DD.status(a).id === 'idle');
    const h = minutes / 60;
    $('#tiles').innerHTML = [
      tile('Time with Claude', `${h < 10 ? h.toFixed(1) : Math.round(h)}<small>h</small>`, `${fmt.plural(sessions.length, 'session')} · ${esc(rangeName())}`),
      tile('Apps worked on', `${worked.length}<small>of ${apps.length}</small>`, esc(rangeName())),
      tile('Most time', top ? `${esc(top.emoji)}<small style="color:var(--ink);font-size:17px;margin-left:6px">${esc(top.name)}</small>` : '—', top ? `${fmt.hours(sums.get(top.id).m)} · ${Math.round(100 * sums.get(top.id).m / Math.max(1, minutes))}% of the time` : '', top ? `data-open-app="${esc(top.id)}"` : ''),
      tile('Pushed to the site', `${pushes.length}`, pushes.length ? `last ${esc(fmt.ago(pushes[0].d))}` : esc(rangeName())),
      tile('Open issues', `${open.length}`, urgent ? `${urgent} urgent` : 'from the Issues side', 'data-go="issues"'),
      tile('Going quiet', `${quiet.length}`, 'apps untouched 30+ days', 'data-go="quiet"')
    ].join('');
  }

  /* ------------------------------------------------------------ bars or pie */
  const ICON = {
    pie: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M8.8 3.2a7.3 7.3 0 1 0 8 8h-8z"/><path d="M11.2 1.4v7.4h7.4a7.4 7.4 0 0 0-7.4-7.4z"/></svg>',
    bars: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="2" y="3" width="16" height="3.6" rx="1"/><rect x="2" y="8.2" width="11" height="3.6" rx="1"/><rect x="2" y="13.4" width="6" height="3.6" rx="1"/></svg>',
    cols: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="3" y="9" width="3.6" height="8" rx="1"/><rect x="8.2" y="3" width="3.6" height="14" rx="1"/><rect x="13.4" y="6" width="3.6" height="11" rx="1"/></svg>'
  };
  const CHEVRON = '<svg class="chev" viewBox="0 0 10 16" width="9" height="14" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg>';
  /* the side arrow: shows the view it goes to */
  function paintSwap(btn, isPie, barsIcon) {
    btn.innerHTML = (isPie ? ICON[barsIcon] : ICON.pie) + CHEVRON;
    btn.title = isPie ? 'Show as bars' : 'Show as a pie';
    btn.setAttribute('aria-label', btn.title);
  }
  const pct = (m, total) => { const p = 100 * m / Math.max(total, 1e-9); return !(m > 0) ? '' : p < 1 ? '<1%' : Math.round(p) + '%'; };
  const mins = m => (m > 0 && m < 1 ? '<1 min' : fmt.hours(m));

  /* one group's apps, most time first: what the legend and the pie show on hover */
  function groupTip(g, apps, days, when, total) {
    const list = apps.filter(a => a.group === g.id).map(a => ({ a, m: sumRange(a, days).m })).sort((x, y) => y.m - x.m || DD.byName(x.a, y.a));
    const on = list.filter(x => x.m > 0), off = list.filter(x => !(x.m > 0));
    const m = on.reduce((s, x) => s + x.m, 0);
    const name = a => `${esc(a.emoji)} ${esc(a.name)}`;
    return `<div class="t-row t-head"><span><i style="--c:${g.color}"></i><b>${esc(g.name)}</b></span><span class="num">${mins(m)}${total && m ? ` · ${esc(pct(m, total))}` : ''}</span></div>
      <div class="t-muted">${esc(when)}</div>
      ${on.length ? `<div class="t-apps${on.length > 10 ? ' t-two' : ''}">${on.map(x => `<div class="t-row"><span>${name(x.a)}</span><span class="num">${mins(x.m)}</span></div>`).join('')}</div>` : ''}
      ${off.length ? `<div class="t-off"><span class="t-muted">No time then:</span> ${off.map(x => name(x.a)).join(', ')}</div>` : ''}`;
  }

  /* a pie of apps: each group's apps sit together in the group's colour, and a group's
     slivers share one slice. The key ranks the apps, most time first. */
  function appPie(el, { apps, sums, days, when, limit, head, least = 0 }) {
    const ranked = apps.filter(a => sums.get(a.id).m > 0 && sums.get(a.id).m >= least).sort((a, b) => sums.get(b.id).m - sums.get(a.id).m);
    const total = ranked.reduce((s, a) => s + sums.get(a.id).m, 0);
    const slices = [], sliceOf = {};
    for (const g of DD.groups) {
      const mine = ranked.filter(a => a.group === g.id);
      let small = mine.filter(a => sums.get(a.id).m / total < 0.015);
      if (small.length < 2) small = [];
      for (const a of mine) {
        if (small.includes(a)) continue;
        sliceOf[a.id] = a.id;
        slices.push({ k: a.id, id: a.id, group: g.id, value: sums.get(a.id).m, color: g.color, label: a.emoji, tip: appTip(a, sums.get(a.id), days, when, total) });
      }
      if (!small.length) continue;
      const m = small.reduce((s, a) => s + sums.get(a.id).m, 0), k = 'rest-' + g.id;
      small.forEach(a => { sliceOf[a.id] = k; });
      slices.push({
        k, group: g.id, value: m, color: g.color, label: '',
        tip: `<div class="t-row t-head"><span><i style="--c:${g.color}"></i><b>${fmt.plural(small.length, 'more app')} in ${esc(g.name)}</b></span><span class="num">${fmt.hours(m)} · ${esc(pct(m, total))}</span></div>
          <div class="t-apps${small.length > 10 ? ' t-two' : ''}">${small.map(a => `<div class="t-row"><span>${esc(a.emoji)} ${esc(a.name)}</span><span class="num">${mins(sums.get(a.id).m)}</span></div>`).join('')}</div>`
      });
    }
    const rows = ranked.slice(0, limit || ranked.length).map(a => ({
      k: sliceOf[a.id], id: a.id, name: `${a.emoji} ${a.name}`, color: DD.appColor(a),
      valueText: mins(sums.get(a.id).m), pctText: pct(sums.get(a.id).m, total), tip: appTip(a, sums.get(a.id), days, when, total)
    }));
    DD.charts.pie(el, slices, rows, { label: `Share of the hours with Claude per app, ${when}`, head, onClick: id => DD.drawer.open(id) });
  }

  /* ------------------------------------------------------------ where the time went */
  function appTip(a, s, days, when = rangeName(), total) {
    const sess = D.sessions.filter(x => (inWindow(x.start, days) || inWindow(x.end, days)) && x.apps.some(y => y[0] === a.id)).length;
    return `<b>${esc(a.emoji)} ${esc(a.name)}</b><br>${mins(s.m)} with Claude${total ? ` (${esc(pct(s.m, total))})` : ''} · ${fmt.plural(s.e, 'edit')}<br>${fmt.plural(sess, 'session')} · ${esc(when)}<br><span class="t-muted">Last active ${esc(fmt.since(DD.lastActive(a)))} · click for details</span>`;
  }
  function renderHbar({ days, apps, sums }) {
    const ranked = apps.filter(a => sums.get(a.id).m >= 1).sort((a, b) => sums.get(b.id).m - sums.get(a.id).m);
    const shown = state.hbarAll ? ranked : ranked.slice(0, 12);
    $('#hbar-note').textContent = `hours with Claude · ${rangeName()}`;
    const el = $('#chart-hbar');
    paintSwap($('#hbar-swap'), state.hbarPie, 'bars');
    if (!ranked.length) { el.innerHTML = `<p class="hint">No Claude work ${esc(rangeName())} for these apps.</p>`; $('#hbar-more').hidden = true; return; }
    if (state.hbarPie) appPie(el, { apps, sums, days, when: rangeName(), limit: state.hbarAll ? 0 : 12, least: 1 });
    else DD.charts.hbar(el, shown.map(a => {
      const s = sums.get(a.id);
      return { id: a.id, group: a.group, label: `${a.emoji} ${a.name}`, value: s.m, color: DD.appColor(a), valueText: fmt.hours(s.m), tip: appTip(a, s, days) };
    }), { label: 'Hours with Claude per app', onClick: id => DD.drawer.open(id) });
    const more = $('#hbar-more');
    more.hidden = ranked.length <= 12;
    more.textContent = state.hbarAll ? 'Show the top 12' : `Show all ${ranked.length}`;
  }

  /* ------------------------------------------------------------ day by day */
  function renderDays(ctx) {
    paintSwap($('#days-swap'), state.daysPie, 'cols');
    $('#legend-days').hidden = state.daysPie;
    $('#pie-when').hidden = !state.daysPie;
    if (state.daysPie) renderDaysPie(ctx); else renderDaysBars(ctx);
  }

  /* the pie picks its own stretch of time: everything, or one month, week (Monday to Sunday) or day */
  const allDays = (() => { const out = []; for (let d = new Date(firstDay); d <= scanDay; d = DD.addDays(d, 1)) out.push(DD.dayKey(d)); return out; })();
  const spanKey = d => state.span === 'month' ? d.slice(0, 7) : state.span === 'week' ? mondayOf(d) : state.span === 'day' ? d : 'all';
  function spanName(key) {
    if (state.span === 'all') return `${fmt.date(firstDay)} – ${fmt.date(scanDay)}`;
    if (state.span === 'month') return DD.parseDay(key + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const d = DD.parseDay(key);
    if (state.span === 'day') return `${fmt.weekday(d)}, ${fmt.date(d)}`;
    const end = DD.addDays(d, 6);
    return `${fmt.date(d)} – ${end.getMonth() === d.getMonth() ? end.getDate() : fmt.date(end)}`;
  }
  /* every stretch with work in it, oldest first: [{ key, days, m }] */
  function spanList(apps) {
    const by = new Map();
    for (const d of allDays) {
      const k = spanKey(d); if (!by.has(k)) by.set(k, { key: k, days: [], m: 0 });
      const s = by.get(k); s.days.push(d); for (const a of apps) s.m += minutesOn(a, d);
    }
    return [...by.values()];
  }
  /* keep the day being looked at when the stretch changes; if nothing happened then, take the last time something did */
  function settleSpan() {
    const list = spanList(visibleApps()), key = spanKey(state.spanDay || allDays[allDays.length - 1]);
    const here = list.find(s => s.key === key);
    if (here && here.m > 0) { state.spanDay ||= allDays[allDays.length - 1]; return; }
    const worked = list.filter(s => s.m > 0), pick = worked.filter(s => s.key < key).pop() || worked[0];
    state.spanDay = pick ? pick.days[pick.days.length - 1] : allDays[allDays.length - 1];
  }
  function renderDaysPie({ apps }) {
    if (!state.spanDay) settleSpan();
    const key = spanKey(state.spanDay);
    const list = spanList(apps).filter(s => s.m > 0 || s.key === key);
    const at = list.findIndex(s => s.key === key), cur = list[at], when = spanName(key);
    DD.setSeg($('#span-seg'), 'span', state.span);
    $('#days-note').textContent = `share of the hours with Claude${state.span === 'all' ? ` · ${when}` : ''}`;
    $('#span-pick').hidden = state.span === 'all';
    if (state.span !== 'all') {
      const opt = s => `<option value="${esc(s.days[s.days.length - 1])}"${s.key === key ? ' selected' : ''}>${esc(spanName(s.key))} · ${esc(mins(s.m))}</option>`;
      const newest = list.slice().reverse();
      let html = '';
      if (state.span === 'day') {
        const months = [...new Set(newest.map(s => s.key.slice(0, 7)))];
        html = months.map(mo => `<optgroup label="${esc(DD.parseDay(mo + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }))}">${newest.filter(s => s.key.startsWith(mo)).map(opt).join('')}</optgroup>`).join('');
      } else html = newest.map(opt).join('');
      const sel = $('#span-select'), what = { month: 'month', week: 'week', day: 'day' }[state.span];
      sel.innerHTML = html; sel.setAttribute('aria-label', `Which ${what}`);
      const prev = $('#span-prev'), next = $('#span-next');
      prev.dataset.day = at > 0 ? list[at - 1].days[list[at - 1].days.length - 1] : ''; prev.disabled = at <= 0;
      next.dataset.day = at < list.length - 1 ? list[at + 1].days[list[at + 1].days.length - 1] : ''; next.disabled = at >= list.length - 1;
      prev.title = `The ${what} before`; next.title = `The ${what} after`;
      prev.setAttribute('aria-label', prev.title); next.setAttribute('aria-label', next.title);
    }
    const el = $('#chart-days'), days = cur ? cur.days : [];
    if (!cur || !(cur.m > 0)) { el.innerHTML = `<p class="hint">No Claude work for these apps, ${esc(when)}.</p>`; return; }
    const sums = new Map(apps.map(a => [a.id, sumRange(a, days)]));
    const head = `<div class="pie-total"><b>${mins(cur.m)}</b> <span>${fmt.plural(apps.filter(a => sums.get(a.id).m > 0).length, 'app')}</span></div>`;
    if (state.group) { appPie(el, { apps, sums, days, when, head }); return; }     // one group on its own: split it into its apps
    /* the slices keep the groups' fixed order, so they stay put while stepping from day to day */
    const parts = DD.groups.filter(g => apps.some(a => a.group === g.id)).map(g => {
      const m = apps.reduce((s, a) => s + (a.group === g.id ? sums.get(a.id).m : 0), 0);
      return { g, m, tip: groupTip(g, apps, days, when, cur.m) };
    });
    DD.charts.pie(el,
      parts.filter(p => p.m > 0).map(p => ({ k: p.g.id, group: p.g.id, value: p.m, color: p.g.color, label: pct(p.m, cur.m), tip: p.tip })),
      parts.map(p => ({ k: p.g.id, name: p.g.name, color: p.g.color, valueText: p.m > 0 ? mins(p.m) : '—', pctText: pct(p.m, cur.m), tip: p.tip, off: !(p.m > 0) })),
      { label: `Share of the hours with Claude per group, ${when}`, head });
  }

  function renderDaysBars({ days, apps }) {
    $('#days-note').textContent = 'hours with Claude, by group';
    const groups = DD.groups.filter(g => !state.group || g.id === state.group);
    const weekly = days.length > 120;
    const buckets = [];
    if (weekly) {
      for (const d of days) { const b = buckets[buckets.length - 1]; if (b && mondayOf(b[0]) === mondayOf(d)) b.push(d); else buckets.push([d]); }
    } else days.forEach(d => buckets.push([d]));
    const cols = buckets.map((ds, i) => {
      const values = {};
      for (const a of apps) for (const d of ds) { const v = a.daily && a.daily[d]; if (v) values[a.group] = (values[a.group] || 0) + v[0] / 60; }
      const total = Object.values(values).reduce((s, v) => s + v, 0);
      const dt = DD.parseDay(ds[0]);
      const sessions = ds.reduce((s, d) => s + ((D.days[d] || {}).sessions || 0), 0);
      const head = weekly ? `Week of ${fmt.date(mondayOf(ds[0]))}` : `${fmt.weekday(dt)}, ${fmt.date(dt)}`;
      const rows = groups.filter(g => values[g.id] > 0).sort((x, y) => values[y.id] - values[x.id])
        .map(g => `<div class="t-row"><span><i style="--c:${g.color}"></i>${esc(g.name)}</span><span class="num">${fmt.hours(values[g.id] * 60)}</span></div>`).join('');
      const mon = fmt.date(dt).replace(/,.*$/, '');
      let label = '';
      if (weekly) label = i % 4 === 0 ? mon : '';
      else if (days.length <= 10) label = `${fmt.weekday(dt).slice(0, 2)} ${dt.getDate()}`;
      else if (days.length <= 45) label = dt.getDay() === 1 ? mon : '';
      else label = dt.getDate() === 1 || (i === 0 && dt.getDate() < 20) ? mon : '';
      return {
        key: ds[0], id: total > 0 ? ds[ds.length - 1] : '', label, values,
        tip: `<b>${esc(head)}</b> · ${fmt.hours(total * 60)}${sessions ? ` · ${fmt.plural(sessions, 'session')}` : ''}${rows ? '<br>' + rows + '<br><span class="t-muted">click for the pie</span>' : '<br><span class="t-muted">no Claude work</span>'}`
      };
    });
    DD.charts.stacked($('#chart-days'), cols, groups.map(g => ({ id: g.id, color: g.color })), {
      label: 'Hours with Claude per day, by group', height: 236, tickFmt: t => t ? t + 'h' : '0',
      onClick: d => { state.daysPie = true; state.span = weekly ? 'week' : 'day'; state.spanDay = d; savePie(); render(); }
    });
  }

  /* ------------------------------------------------------------ focus map */
  function renderHeat({ days, apps, sums }) {
    const ranked = apps.filter(a => sums.get(a.id).m >= 1 || sums.get(a.id).e > 0).sort((a, b) => sums.get(b.id).m - sums.get(a.id).m);
    const shown = state.heatAll ? ranked : ranked.slice(0, 18);
    const el = $('#chart-heat');
    if (!ranked.length) { el.innerHTML = `<p class="hint">Nothing ${esc(rangeName())}.</p>`; $('#heat-more').hidden = true; return; }
    const weekly = days.length > 120;
    let cols = days;
    if (weekly) { cols = []; for (let i = 0; i < days.length; i += 7) cols.push(days[i]); }
    const rows = shown.map(a => {
      const cells = {};
      cols.forEach((d, i) => {
        const span = weekly ? days.slice(i * 7, i * 7 + 7) : [d];
        let m = 0, e = 0;
        for (const x of span) { const v = a.daily && a.daily[x]; if (v) { m += v[0]; e += v[1]; } }
        if (m > 0 || e > 0) {
          const dt = DD.parseDay(d);
          cells[d] = { v: m, edits: e, tip: `<b>${esc(a.emoji)} ${esc(a.name)}</b><br>${weekly ? 'Week of ' + fmt.date(dt) : fmt.weekday(dt) + ', ' + fmt.date(dt)}<br>${fmt.hours(m)}${e ? ` · ${fmt.plural(e, 'edit')}` : ''}` };
        }
      });
      return { id: a.id, label: `${a.emoji} ${a.name}`, cells, tip: appTip(a, sums.get(a.id), days) };
    });
    DD.charts.heatmap(el, rows, cols, { label: 'Hours per app per day', onClick: id => DD.drawer.open(id) });
    const more = $('#heat-more');
    more.hidden = ranked.length <= 18;
    more.textContent = state.heatAll ? 'Show the top 18' : `Show all ${ranked.length} apps`;
  }

  /* ------------------------------------------------------------ every app */
  function liveCell(a) {
    const d = a.diff;
    if (a.site === 'none' || !a.live || !a.live.length) return { html: '<span class="muted">not on the site</span>', sort: -1 };
    if (!d) return { html: `<span class="muted" title="Pushed ${esc(fmt.date(a.lastPush))}">on the site</span>`, sort: 0 };
    if (d.notLive) return { html: '<span class="muted">not on the site</span>', sort: -1 };
    const parts = [];
    if (d.changed) parts.push(`<span class="live-ahead" title="${esc(d.files.join('\n'))}">${fmt.plural(d.changed, 'file')} not live</span>`);
    if (d.added) parts.push(`<span class="muted" title="${esc(d.newFiles.join('\n'))}">+${d.added} new</span>`);
    if (d.siteNewer) parts.push(`<span class="live-behind" title="${esc(d.siteNewerFiles.join('\n'))}">site newer (${d.siteNewer})</span>`);
    if (!parts.length) return { html: '<span class="live-ok">✓ up to date</span>', sort: 0 };
    return { html: parts.join(' '), sort: d.changed * 1000 + d.added };
  }
  const COLS = [
    { key: 'name', label: 'App', get: (a) => a.name.toLowerCase() },
    { key: 'status', label: 'Status', get: (a) => -(DD.lastActive(a) || 0) },
    { key: 'last', label: 'Last active', get: (a) => +(DD.lastActive(a) || 0) },
    { key: 'range', label: 'Time (range)', r: false, get: (a, s) => s.m },
    { key: 'all', label: 'All time', r: true, get: (a) => a.minutes || 0 },
    { key: 'edits', label: 'Edits', r: true, get: (a) => a.edits || 0 },
    { key: 'push', label: 'Last pushed', get: (a) => a.lastPush ? +new Date(a.lastPush) : 0 },
    { key: 'live', label: 'Sandbox vs site', get: (a) => liveCell(a).sort },
    { key: 'issues', label: 'Issues', r: true, get: (a) => DD.issues.openCount(a.id) },
    { key: 'arch', label: '', get: () => 0, nosort: true }
  ];
  function renderTable({ apps, sums }) {
    const col = COLS.find(c => c.key === state.sort.key) || COLS[3];
    const rows = apps.slice().sort((a, b) => {
      const va = col.get(a, sums.get(a.id)), vb = col.get(b, sums.get(b.id));
      return (va < vb ? -1 : va > vb ? 1 : 0) * state.sort.dir || a.name.localeCompare(b.name);
    });
    const maxRange = Math.max(1, ...apps.map(a => sums.get(a.id).m));
    const head = `<thead><tr>${COLS.map(c => {
      const sorted = c.key === state.sort.key;
      const label = c.key === 'range' ? `Time (${state.range === 'all' ? 'all' : state.range + ' d'})` : c.label;
      if (c.nosort) return '<th></th>';
      return `<th class="${c.r ? 'r' : ''}"${sorted ? ` aria-sort="${state.sort.dir > 0 ? 'ascending' : 'descending'}"` : ''}><button type="button" data-sort="${c.key}">${esc(label)}${sorted ? `<span class="arrow">${state.sort.dir > 0 ? '▲' : '▼'}</span>` : ''}</button></th>`;
    }).join('')}</tr></thead>`;
    const body = rows.map(a => {
      const s = sums.get(a.id), st = DD.status(a), last = DD.lastActive(a), live = liveCell(a);
      const issues = DD.issues.openCount(a.id);
      const archived = DD.isArchived(a.id);
      return `<tr data-app="${esc(a.id)}"${archived ? ' style="opacity:.6"' : ''}>
        <td><span class="app-cell" style="--chip-c:${DD.appColor(a)}"><span class="dot"></span>${esc(a.emoji)} ${esc(a.name)}</span></td>
        <td>${DD.statusHtml(st)}</td>
        <td class="num">${last ? `${esc(fmt.date(last))} <span class="muted">· ${esc(fmt.since(last))}</span>` : '<span class="muted">—</span>'}</td>
        <td class="bar-cell"><span class="minibar"><span class="b" style="width:${Math.round(50 * s.m / maxRange)}px;background:${DD.appColor(a)}${s.m ? '' : ';display:none'}"></span><span class="num${s.m ? '' : ' muted'}">${s.m ? fmt.hours(s.m) : '—'}</span></span></td>
        <td class="r num">${a.minutes ? fmt.hours(a.minutes) : '<span class="muted">—</span>'}</td>
        <td class="r num">${a.edits ? fmt.int(a.edits) : '<span class="muted">—</span>'}</td>
        <td class="num">${a.lastPush ? esc(fmt.date(a.lastPush)) : '<span class="muted">never</span>'}</td>
        <td class="live">${live.html}</td>
        <td class="r num">${issues ? `<b>${issues}</b>` : '<span class="muted">0</span>'}</td>
        <td class="r"><button type="button" class="archive-btn" data-archive="${esc(a.id)}">${archived ? 'Unarchive' : 'Archive'}</button></td>
      </tr>`;
    }).join('');
    $('#apps-table').innerHTML = head + `<tbody>${body}</tbody>`;
  }

  /* ------------------------------------------------------------ sessions + pushes */
  function renderSessions({ days, apps }) {
    const ids = new Set(apps.map(a => a.id));
    const list = D.sessions.filter(s => (inWindow(s.start, days) || inWindow(s.end, days)) && (s.apps.some(x => ids.has(x[0])) || (!state.group && !s.apps.length)));
    $('#sessions-note').textContent = `${fmt.plural(list.length, 'session')} · ${rangeName()}`;
    $('#sessions-list').innerHTML = list.slice(0, state.sessionsN).map(s => sessionRow(s)).join('') || '<p class="hint">No sessions in this window.</p>';
    const more = $('#sessions-more');
    more.hidden = list.length <= state.sessionsN;
    more.textContent = `Show more (${list.length - state.sessionsN} left)`;
  }
  function sessionRow(s, onlyApp) {
    const appsHtml = s.apps.filter(x => !DD.isArchived(x[0]) || state.showArchived || onlyApp).slice(0, 4)
      .map(([id, m]) => DD.appChip(DD.app(id), { button: true, after: ` <span class="muted" style="font-weight:500">${fmt.hours(m)}</span>` })).join('');
    const mine = onlyApp ? (s.apps.find(x => x[0] === onlyApp) || [0, 0])[1] : null;
    return `<div class="row-item">
      <span class="when" title="${esc(fmt.dateTime(s.start))}">${esc(fmt.date(s.start))}<br>${esc(fmt.time(s.start))}</span>
      <span class="what${s.named ? '' : ' unnamed'}">${esc(s.title)}</span>
      <span class="how">${onlyApp ? fmt.hours(mine) + ' here' : fmt.hours(s.minutes)}${s.prompts ? ` · ${s.prompts} msg` : ''}</span>
      ${onlyApp ? '' : `<span class="chips">${appsHtml}</span>`}
    </div>`;
  }
  function renderPushes({ days, apps }) {
    const ids = new Set(apps.map(a => a.id));
    const list = D.pushes.filter(p => inWindow(p.d, days) && (p.apps.some(id => ids.has(id)) || (!state.group && !p.apps.length)));
    $('#pushes-list').innerHTML = list.slice(0, state.pushesN).map(p => pushRow(p)).join('') || '<p class="hint">No pushes in this window.</p>';
    const more = $('#pushes-more');
    more.hidden = list.length <= state.pushesN;
    more.textContent = `Show more (${list.length - state.pushesN} left)`;
  }
  function pushRow(p, noChips) {
    return `<div class="row-item">
      <span class="when" title="${esc(fmt.dateTime(p.d))}">${esc(fmt.date(p.d))}<br>${esc(fmt.time(p.d))}</span>
      <span class="what" style="font-weight:500">${esc(p.s)}</span>
      <span class="how"><a href="https://github.com/Eagleviewmusic/eagleviewmusic.github.io/commit/${esc(p.h)}" target="_blank" rel="noopener">${esc(p.h)}</a></span>
      ${noChips || !p.apps.length ? '' : `<span class="chips">${p.apps.slice(0, 5).map(id => DD.appChip(DD.app(id), { button: true })).join('')}${p.apps.length > 5 ? `<span class="chip chip-quiet">+${p.apps.length - 5}</span>` : ''}</span>`}
    </div>`;
  }

  /* ------------------------------------------------------------ archive shelf */
  function renderArchive() {
    const arch = DD.store.archive();
    const ids = Object.keys(arch).filter(id => !DD.app(id).missing).sort((a, b) => arch[b].localeCompare(arch[a]));
    $('#archive-note').textContent = ids.length ? `${fmt.plural(ids.length, 'app')} put away — left out of the charts and the issue list until you open them` : 'empty — archive an app from its row or its details';
    $('#archive-list').innerHTML = ids.map(id => {
      const a = DD.app(id), last = DD.lastActive(a);
      return `<div class="archived-card"><span style="font-size:22px">${esc(a.emoji)}</span><div><div class="t">${esc(a.name)}</div><div class="s">archived ${esc(fmt.date(arch[id]))}${last ? ` · last active ${esc(fmt.date(last))}` : ''}</div></div>
        <div class="acts"><button type="button" class="btn btn-small" data-open-app="${esc(id)}">Open</button><button type="button" class="btn btn-small" data-unarchive="${esc(id)}">Unarchive</button></div></div>`;
    }).join('') || '<p class="hint">Nothing archived.</p>';
  }

  /* ------------------------------------------------------------ events */
  const view = $('#view-progress');
  view.addEventListener('click', e => {
    const t = e.target;
    const open = t.closest('[data-open-app]');
    if (open) { DD.drawer.open(open.dataset.openApp); return; }
    const arch = t.closest('[data-archive]');
    if (arch) {
      const id = arch.dataset.archive, on = !DD.isArchived(id);
      DD.store.setArchived(id, on);
      if (on) DD.toast(`${DD.app(id).name} archived.`, { action: 'Undo', onAction: () => DD.store.setArchived(id, false) });
      return;
    }
    const un = t.closest('[data-unarchive]');
    if (un) { DD.store.setArchived(un.dataset.unarchive, false); DD.toast(`${DD.app(un.dataset.unarchive).name} is back.`); return; }
    const sort = t.closest('[data-sort]');
    if (sort) {
      const k = sort.dataset.sort;
      state.sort = state.sort.key === k ? { key: k, dir: -state.sort.dir } : { key: k, dir: ['name', 'status'].includes(k) ? 1 : -1 };
      DD.store.setPref('sort', state.sort); render(); return;
    }
    const row = t.closest('tr[data-app]');
    if (row) { DD.drawer.open(row.dataset.app); return; }
    const go = t.closest('[data-go]');
    if (go) {
      if (go.dataset.go === 'issues') location.hash = '#issues';
      if (go.dataset.go === 'quiet') {
        state.sort = { key: 'last', dir: 1 }; render();
        $('#apps-table').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
  /* bars or pie, and the pie's own stretch of time */
  function savePie() { DD.store.setPref('hbarPie', state.hbarPie); DD.store.setPref('daysPie', state.daysPie); DD.store.setPref('pieSpan', state.span); }
  $('#hbar-swap').addEventListener('click', () => { state.hbarPie = !state.hbarPie; savePie(); render(); });
  $('#days-swap').addEventListener('click', () => { state.daysPie = !state.daysPie; savePie(); render(); });
  $('#span-seg').addEventListener('click', e => {
    const b = e.target.closest('[data-span]'); if (!b) return;
    state.span = b.dataset.span; settleSpan(); savePie(); render();
  });
  $('#span-pick').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (b && b.dataset.day) { state.spanDay = b.dataset.day; render(); } });
  $('#span-select').addEventListener('change', e => { state.spanDay = e.target.value; render(); });

  /* the category kept lit on each chart. The Day by day pie has no legend above it, so there it waits for the bars */
  function paintPins() {
    $$('.legend-groups').forEach(el => {
      const chart = $('#' + el.dataset.chart), id = state.pins[chart.id];
      const here = !!id && !!$(`[data-group="${id}"]`, el);
      chart.dataset.pin = here && !el.hidden ? id : '';
      $$('[data-group]', el).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.group === id)));
      DD.charts.light(chart, 'g', null);
    });
  }

  /* a category in the legend: its apps on hover or focus, and its part of the chart lit up.
     A click keeps it lit (again to let go) and puts the list away, so the whole chart can be seen. */
  $$('.legend-groups').forEach(el => {
    const chart = $('#' + el.dataset.chart);
    let quiet = null, touch = false;                             // quiet: just clicked, no list until the pointer has left it
    const show = (e, b) => {
      if (!b) { off(); return; }
      if (b === quiet) return;
      quiet = null;
      DD.tip.showAt(groupTip(DD.group(b.dataset.group), shown.apps, shown.days, rangeName()), e, b);
      DD.charts.light(chart, 'g', b.dataset.group);
    };
    const off = () => { quiet = null; DD.tip.hide(); DD.charts.light(chart, 'g', null); };
    const btn = e => e.target.closest('[data-group]');
    el.addEventListener('pointermove', e => show(e, btn(e)));
    el.addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; });
    el.addEventListener('click', e => {
      const b = btn(e); if (!b) return;
      const on = state.pins[chart.id] !== b.dataset.group;
      state.pins[chart.id] = on ? b.dataset.group : null;
      off(); paintPins();
      if (touch && on) show(e, b);                               // no hover on a touch screen, so a tap shows the list too
      else quiet = b;
    });
    el.addEventListener('focusin', e => { const b = btn(e); if (b && b.matches(':focus-visible')) show(null, b); });
    el.addEventListener('pointerleave', off);
    el.addEventListener('focusout', off);
  });

  $('#range-seg').addEventListener('click', e => {
    const b = e.target.closest('[data-range]'); if (!b) return;
    state.range = b.dataset.range; DD.store.setPref('range', state.range);
    state.sessionsN = 12; state.pushesN = 12;
    DD.setSeg($('#range-seg'), 'range', state.range); render();
  });
  $('#group-filter').addEventListener('change', e => { state.group = e.target.value; DD.store.setPref('group', state.group); renderHead(); render(); });
  $('#show-archived').addEventListener('change', e => { state.showArchived = e.target.checked; render(); });
  $('#hbar-more').addEventListener('click', () => { state.hbarAll = !state.hbarAll; render(); });
  $('#heat-more').addEventListener('click', () => { state.heatAll = !state.heatAll; render(); });
  $('#sessions-more').addEventListener('click', () => { state.sessionsN += 20; render(); });
  $('#pushes-more').addEventListener('click', () => { state.pushesN += 20; render(); });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (!view.hidden) render(); }, 150);
  });

  DD.progress = {
    render() { if (!view.hidden) render(); },
    renderHead,
    sessionRow, pushRow
  };
  DD.on('archive', () => DD.progress.render());
  DD.on('issues', () => DD.progress.render());
  DD.on('apps', () => { renderHead(); DD.progress.render(); });
  renderHead();
})();
