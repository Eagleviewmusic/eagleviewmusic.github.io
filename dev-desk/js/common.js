/* Dev Desk — shared pieces: data, storage, formatting, tooltip, toast.
   Everything you type is kept in this browser's localStorage under devdesk_* keys. */
(function () {
  'use strict';
  const DD = (window.DD = {});

  /* ------------------------------------------------------------ data from the scanner */
  const EMPTY = { generatedAt: null, groups: [], apps: [], days: {}, sessions: [], pushes: [], unsorted: [], sources: {} };
  DD.data = window.DEV_DESK_DATA || EMPTY;
  DD.hasData = !!window.DEV_DESK_DATA;

  const GROUP_COLORS = ['var(--g1)', 'var(--g2)', 'var(--g3)', 'var(--g4)', 'var(--g5)', 'var(--g6)', 'var(--g7)', 'var(--g8)'];
  let slot = 0;                                   // Everything Else is grey and takes no colour from the others
  DD.groups = DD.data.groups.map(g => ({ ...g, color: g.id === 'else' ? 'var(--g0)' : GROUP_COLORS[slot++] || 'var(--g0)' }));
  DD.groups.push({ id: 'custom', name: 'Added by you', color: 'var(--g0)' });
  DD.group = id => DD.groups.find(g => g.id === id) || DD.groups[DD.groups.length - 1];

  /* ------------------------------------------------------------ storage */
  const K = {
    issues: 'devdesk_issues_v1',
    archive: 'devdesk_archive_v1',
    prefs: 'devdesk_prefs_v1',
    custom: 'devdesk_custom_apps_v1',
    trash: 'devdesk_trash_v1',
    deleted: 'devdesk_deleted_v1'          // { noteId: when it was deleted }, so a pushed copy can't bring it back
  };
  function read(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { DD.toast('Could not save: this browser’s storage is full or turned off.'); return false; }
  }
  const listeners = {};
  DD.on = (name, fn) => (listeners[name] ||= []).push(fn);
  DD.emit = (name, arg) => (listeners[name] || []).forEach(fn => fn(arg));

  DD.store = {
    issues() { const v = read(K.issues, null); return v && Array.isArray(v.issues) ? v.issues : []; },
    saveIssues(list) { const ok = write(K.issues, { version: 1, issues: list }); if (ok) DD.emit('issues'); return ok; },
    archive() { return read(K.archive, {}); },
    setArchived(id, on) {
      const a = DD.store.archive();
      if (on) a[id] = new Date().toISOString(); else delete a[id];
      write(K.archive, a); DD.emit('archive');
    },
    prefs() { return read(K.prefs, {}); },
    setPref(k, v) { const p = DD.store.prefs(); p[k] = v; write(K.prefs, p); },
    customApps() { return read(K.custom, []); },
    addCustomApp(app) { const list = DD.store.customApps(); list.push(app); write(K.custom, list); rebuildApps(); DD.emit('apps'); },
    trash() { return read(K.trash, []); },
    toTrash(issue, at) {
      const when = at || new Date().toISOString();
      const t = DD.store.trash().filter(x => x.id !== issue.id); t.unshift({ ...issue, deletedAt: when }); write(K.trash, t.slice(0, 60));
      const d = DD.store.deleted(); d[issue.id] = when; write(K.deleted, d);
    },
    /* restoring counts as an edit, so the note also comes back on the Mac after the next push */
    fromTrash(id) {
      const t = DD.store.trash(); const i = t.findIndex(x => x.id === id); if (i < 0) return null;
      const [it] = t.splice(i, 1); write(K.trash, t); delete it.deletedAt;
      it.updated = new Date().toISOString();
      DD.store.forgetDeleted(id);
      return it;
    },
    deleted() { return read(K.deleted, {}); },
    forgetDeleted(id) { const d = DD.store.deleted(); if (d[id]) { delete d[id]; write(K.deleted, d); } },

    exportAll() {
      return {
        app: 'Dev Desk', version: 1, exported: new Date().toISOString(),
        issues: DD.store.issues(), archive: DD.store.archive(), customApps: DD.store.customApps(), trash: DD.store.trash()
      };
    },
    /* merge a backup in: nothing already here is lost; for the same note the newer edit wins */
    importAll(obj) {
      if (!obj || obj.app !== 'Dev Desk' || !Array.isArray(obj.issues)) throw new Error('This file is not a Dev Desk backup.');
      const mine = DD.store.issues(), byId = new Map(mine.map(i => [i.id, i]));
      let added = 0, updated = 0;
      for (const it of obj.issues) {
        if (!it || !it.id) continue;
        const have = byId.get(it.id);
        if (!have) { byId.set(it.id, it); added++; }
        else if ((it.updated || '') > (have.updated || '')) { byId.set(it.id, it); updated++; }
      }
      const arch = { ...(obj.archive || {}), ...DD.store.archive() };
      write(K.archive, arch);
      const customs = DD.store.customApps(), have = new Set(customs.map(c => c.id));
      for (const c of obj.customApps || []) if (c && c.id && !have.has(c.id)) customs.push(c);
      write(K.custom, customs); rebuildApps();
      DD.store.saveIssues([...byId.values()].sort((a, b) => (b.created || '').localeCompare(a.created || '')));
      DD.emit('archive'); DD.emit('apps');
      return { added, updated };
    }
  };
  /* another Dev Desk tab changed something */
  window.addEventListener('storage', e => {
    if (e.key === K.issues) DD.emit('issues');
    if (e.key === K.archive) DD.emit('archive');
    if (e.key === K.custom) { rebuildApps(); DD.emit('apps'); }
  });

  /* ------------------------------------------------------------ apps (scanned + added by hand) */
  let APPS = [], BY_ID = new Map();
  function rebuildApps() {
    const custom = DD.store.customApps().map(c => ({
      id: c.id, name: c.name, emoji: c.emoji || '🧩', group: 'custom', custom: true,
      minutes: 0, edits: 0, sessions: 0, pushes: 0, daily: {}, notes: [], folders: [], live: []
    }));
    APPS = DD.data.apps.concat(custom);
    BY_ID = new Map(APPS.map(a => [a.id, a]));
  }
  rebuildApps();
  DD.apps = () => APPS;
  DD.app = id => BY_ID.get(id) || { id, name: id, emoji: '❔', group: 'custom', missing: true, daily: {}, notes: [], folders: [], live: [] };
  DD.isArchived = id => !!DD.store.archive()[id];
  DD.appColor = a => DD.group(a.group).color;

  /* where an app sits on eagleviewmusic.com, for ordering app lists: the hub first, then the
     unlisted page, then everything else (on the site but unlinked, or not on the site at all) */
  DD.TIERS = [
    { id: 'hub', name: 'On the hub' },
    { id: 'unlisted', name: 'On the unlisted page' },
    { id: 'other', name: 'Not on the hub or the unlisted page' }
  ];
  DD.tierOf = a => a.site === 'hub' ? 0 : a.site === 'unlisted' ? 1 : 2;
  DD.siteNote = a => a.site === 'live' ? 'on the site, unlinked' : '';
  const sortName = a => a.name.replace(/^the\s+/i, '');
  DD.byName = (a, b) => sortName(a).localeCompare(sortName(b), undefined, { sensitivity: 'base' });
  /* every app in tier order (archived last), alphabetical inside each tier */
  DD.tiered = (list = APPS) => list.slice().sort((a, b) =>
    (DD.isArchived(a.id) - DD.isArchived(b.id)) || DD.tierOf(a) - DD.tierOf(b) || DD.byName(a, b));
  /* <optgroup>s for a <select>: the three tiers, then Archived */
  DD.tierOptions = (list, opt) => {
    const sorted = DD.tiered(list), out = [];
    for (const [i, t] of DD.TIERS.entries()) {
      const these = sorted.filter(a => !DD.isArchived(a.id) && DD.tierOf(a) === i);
      if (these.length) out.push(`<optgroup label="${DD.esc(t.name)}">${these.map(opt).join('')}</optgroup>`);
    }
    const arch = sorted.filter(a => DD.isArchived(a.id));
    if (arch.length) out.push(`<optgroup label="Archived">${arch.map(opt).join('')}</optgroup>`);
    return out.join('');
  };

  /* ------------------------------------------------------------ dates + numbers */
  const pad = n => String(n).padStart(2, '0');
  DD.dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  DD.parseDay = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  DD.toDate = v => !v ? null : v instanceof Date ? v : /^\d{4}-\d{2}-\d{2}$/.test(v) ? DD.parseDay(v) : new Date(v);
  DD.today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  DD.addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  DD.daysSince = v => { const d = DD.toDate(v); if (!d) return null; const x = new Date(d); x.setHours(0, 0, 0, 0); return Math.round((DD.today() - x) / 864e5); };

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  DD.fmt = {
    date(v, withYear) {
      const d = DD.toDate(v); if (!d) return '—';
      const y = withYear || d.getFullYear() !== new Date().getFullYear() ? `, ${d.getFullYear()}` : '';
      return `${MONTHS[d.getMonth()]} ${d.getDate()}${y}`;
    },
    weekday(v) { const d = DD.toDate(v); return d ? WEEKDAYS[d.getDay()] : ''; },
    time(v) {
      const d = DD.toDate(v); if (!d) return '';
      let h = d.getHours(); const m = pad(d.getMinutes()), ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
      return `${h}:${m} ${ap}`;
    },
    dateTime(v) { return `${DD.fmt.date(v)}, ${DD.fmt.time(v)}`; },
    /* "just now", "25 min ago", "3 h ago", "yesterday", "Tue", "Nov 30" */
    ago(v) {
      const d = DD.toDate(v); if (!d) return '—';
      const s = (Date.now() - d) / 1000;
      if (s < 60) return 'just now';
      if (s < 3600) return `${Math.floor(s / 60)} min ago`;
      const days = DD.daysSince(d);
      if (days === 0) return `${Math.floor(s / 3600)} h ago`;
      if (days === 1) return 'yesterday';
      if (days < 7) return DD.fmt.weekday(d);
      return DD.fmt.date(d);
    },
    /* days since, as words: "today", "1 day", "12 days" */
    since(v) {
      const n = DD.daysSince(v);
      if (n === null) return '—';
      if (n <= 0) return 'today';
      if (n === 1) return 'yesterday';
      return `${n} days ago`;
    },
    hours(min) {
      if (!min) return '0 h';
      if (min < 60) return `${Math.round(min)} min`;
      const h = min / 60;
      return h < 10 ? `${h.toFixed(1)} h` : `${Math.round(h)} h`;
    },
    hoursNum(min) { const h = (min || 0) / 60; return h < 10 ? h.toFixed(1) : String(Math.round(h)); },
    int(n) { return Math.round(n || 0).toLocaleString(); },
    plural(n, one, many) { return `${n.toLocaleString()} ${n === 1 ? one : (many || one + 's')}`; },
    bytes(b) { if (!b) return '0'; const u = ['B', 'KB', 'MB', 'GB']; let i = 0; while (b >= 1024 && i < 3) { b /= 1024; i++; } return `${b < 10 && i ? b.toFixed(1) : Math.round(b)} ${u[i]}`; }
  };

  /* ------------------------------------------------------------ html */
  DD.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  DD.$ = (sel, root) => (root || document).querySelector(sel);
  DD.$$ = (sel, root) => [...(root || document).querySelectorAll(sel)];
  DD.appChip = (a, opts = {}) => {
    const tag = opts.button ? 'button' : 'span';
    const extra = opts.button ? ` type="button" data-open-app="${DD.esc(a.id)}"` : '';
    return `<${tag} class="chip chip-dot${opts.quiet ? ' chip-quiet' : ''}" style="--chip-c:${DD.appColor(a)}"${extra}>${DD.esc(a.emoji || '')} ${DD.esc(a.name)}${opts.after || ''}</${tag}>`;
  };
  DD.setSeg = (seg, attr, value) => {
    DD.$$('button', seg).forEach(b => b.setAttribute('aria-checked', String(b.dataset[attr] === String(value))));
  };

  /* ------------------------------------------------------------ status of an app */
  /* the most recent sign of life: Claude work or a changed file */
  DD.lastActive = a => {
    const c = [a.lastWorked, a.lastModified].filter(Boolean).map(v => DD.toDate(v)).sort((x, y) => y - x);
    return c[0] || null;
  };
  DD.status = a => {
    const d = DD.lastActive(a);
    if (!d) return { id: 'none', label: 'No activity', icon: '' };
    const n = DD.daysSince(d);
    if (n <= 7) return { id: 'active', label: 'Active', icon: '✓', days: n };
    if (n <= 30) return { id: 'cooling', label: 'Cooling', icon: '!', days: n };
    return { id: 'idle', label: 'Idle', icon: '', days: n };
  };
  DD.statusHtml = s => `<span class="status status-${s.id}"><span class="ic" aria-hidden="true">${s.icon}</span>${s.label}</span>`;

  /* ------------------------------------------------------------ tooltip */
  const tip = () => document.getElementById('tip');
  DD.tip = {
    show(html, x, y) {
      const t = tip(); t.innerHTML = html; t.hidden = false;
      const r = t.getBoundingClientRect(), pad = 14;
      let left = x + pad, top = y + pad;
      if (left + r.width > window.innerWidth - 8) left = x - r.width - pad;
      if (top + r.height > window.innerHeight - 8) top = y - r.height - pad;
      t.style.left = Math.max(8, left) + 'px'; t.style.top = Math.max(8, top) + 'px';
    },
    /* at the pointer; from the keyboard (no pointer position) under the thing itself */
    showAt(html, e, el) {
      if (e && (e.clientX || e.clientY)) return DD.tip.show(html, e.clientX, e.clientY);
      const r = el.getBoundingClientRect(); DD.tip.show(html, r.left, r.bottom - 8);
    },
    hide() { tip().hidden = true; }
  };
  /* on a touch screen a tapped tooltip stays up until the next tap somewhere else */
  document.addEventListener('pointerdown', e => { if (!e.target.closest('[data-i], [data-group]')) DD.tip.hide(); });

  /* ------------------------------------------------------------ toast */
  let toastTimer;
  DD.toast = (msg, opts = {}) => {
    const t = document.getElementById('toast');
    t.innerHTML = `<span>${DD.esc(msg)}</span>` + (opts.action ? `<button type="button">${DD.esc(opts.action)}</button>` : '');
    t.hidden = false;
    if (opts.action) t.querySelector('button').onclick = () => { t.hidden = true; opts.onAction && opts.onAction(); };
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, opts.ms || (opts.action ? 7000 : 3200));
  };

  /* a pop-up menu opens right-aligned under its button, or left-aligned when that would run off the screen */
  DD.placeMenu = (menu, anchor) => {
    menu.style.left = ''; menu.style.right = '';
    const a = anchor.getBoundingClientRect();
    if (a.right - menu.offsetWidth < 8) { menu.style.left = '0'; menu.style.right = 'auto'; }
  };

  DD.download = (name, text, type) => {
    const url = URL.createObjectURL(new Blob([text], { type: type || 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  DD.copyText = async text => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
      ta.remove(); return ok;
    }
  };
  DD.uid = () => 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
})();
