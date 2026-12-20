/* engine.js — Worksheet Builder.

   The library is a list of STYLES (styles/*.js) filled in by TOPICS
   (topics/<id>/<id>.js). A style is the layout: a `render(h, d)` that draws
   it, an optional `key(h, d)` for the answer key, an optional `unit` — the
   array of questions a teacher can pick one by one — and a `check(d)` that
   lists what is wrong with a piece of content. A topic is the content: for
   each style id it covers, the data that style draws (Ballet covers all).
   Everything a student reads is data, so the same data can be typed over on
   the page, rewritten by Claude, and printed.

   A worksheet ITEM is { uid, topic, sid, data, pick, pics, hist, lib }:
     topic the topic it was taken from
     sid   the style it comes from
     pick  null = the whole set, or the indexes of the questions picked
     pics  picture overrides by slot: { gone:true } or { img:id, w, h }
     hist  earlier versions, for Undo
     lib   still tied to its library card (false once Claude rewrote it)   */
(function () {
  'use strict';

  /* ============================================================ registry */
  const WS = window.WS = { parts: [], styles: [], byId: {}, topics: [], topicById: {} };
  let curPart = null;
  /* A part may set format: 'young' (Picture Pages, styles/young.js: the K–2 styles); the others are 'standard'.
     A topic is written in one format; each format's styles are checked against its own reference topic. */
  WS.part = p => { curPart = Object.assign({ styles: [], format: 'standard' }, p); WS.parts.push(curPart); };
  WS.style = def => { def.partN = curPart.n; def.format = curPart.format; curPart.styles.push(def); WS.styles.push(def); WS.byId[def.id] = def; };
  WS.formatOf = sid => (WS.byId[sid] && WS.byId[sid].format) || 'standard';
  /* the topic whose content shows a style's shape: Ballet for the standard styles, Orchestra K–2 for Picture Pages */
  WS.refOf = sid => WS.topicById[WS.formatOf(sid) === 'young' ? (WS.YOUNG_REF || 'orchestra-k2') : 'ballet'] || null;
  /* a topic = { id, name, icon, title (the worksheet title it starts with), about, grade, made,
     ideas (rewrite suggestions), data: { styleId: content } } — see topics/HOW-TO-ADD-A-TOPIC.md.
     A topic Claude wrote also carries "brief" (the plan it was written from) and "writer".
     A DRAFT (draft: true) is one Step 1 wrote that is not saved into the folder yet (writer.js). */
  WS.topic = t => { t.data = t.data || {}; WS.topics.push(t); WS.topicById[t.id] = t; };
  WS.untopic = id => { const t = WS.topicById[id]; if (!t) return; WS.topics.splice(WS.topics.indexOf(t), 1); delete WS.topicById[id]; };
  const topicData = (tid, sid) => { const t = WS.topicById[tid]; return t && t.data[sid]; };

  /* Which topics load is listed in topics/topics.js (WS.topicFiles([{ id, v }…])); each one is
     topics/<id>/<id>.js. The list is fetched fresh every time, so a topic saved a moment ago shows up. */
  WS.topicFiles = list => { WS.topicList = list; };
  WS.missingTopics = [];
  const loadScript = src => new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.async = false;                   // async=false: they run in the order they were added
    s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
  WS.loadTopics = async (base) => {
    base = base || '';
    WS.topicList = null;
    try { await loadScript(base + 'topics/topics.js?t=' + Date.now()); } catch (e) { console.warn(e.message); }
    const list = WS.topicList || [{ id: 'ballet', v: '' }];
    await Promise.all(list.map(t => loadScript(`${base}topics/${t.id}/${t.id}.js?v=${encodeURIComponent(t.v || '')}`)
      .catch(e => { console.warn(e.message); WS.missingTopics.push(t.id); })));
  };

  /* Author mode = this Mac (localhost): Step 1 (Write a topic with AI) shows. On the website
     teachers get only Choose and Edit & print, and need no API key. ?author turns it on anywhere;
     ?teacher turns it off here (to see the app the way teachers do). */
  WS.author = !/[?&]teacher\b/.test(location.search) &&
    (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:' || /[?&]author\b/.test(location.search));

  /* ============================================================ helpers */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const seg = p => String(p).split('.').filter(Boolean).map(s => (/^\d+$/.test(s) ? +s : s));
  const get = (o, p) => seg(p).reduce((a, k) => (a == null ? a : a[k]), o);
  function set(o, p, v) { const s = seg(p); let a = o; for (let i = 0; i < s.length - 1; i++) a = a[s[i]]; a[s[s.length - 1]] = v; }
  const clone = v => JSON.parse(JSON.stringify(v));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

  /* Text a teacher can type over is limited HTML: <b> <i> <u> <sup>, and
     ___ (three or more underscores) for a write-in blank. */
  const KEEP = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', SUP: 'sup' };
  function walk(node) {
    let out = '';
    node.childNodes.forEach(n => {
      if (n.nodeType === 3) { out += esc(n.nodeValue.replace(/ /g, ' ')); return; }
      if (n.nodeType !== 1) return;
      if (n.classList.contains('auto')) return;
      if (n.classList.contains('blank')) { out += '_'.repeat(+n.dataset.n || 3); return; }
      if (n.tagName === 'BR') { out += ' '; return; }
      const t = KEEP[n.tagName], inner = walk(n);
      out += t ? (inner ? `<${t}>${inner}</${t}>` : '') : inner + (/^(DIV|P|LI)$/.test(n.tagName) ? ' ' : '');
    });
    return out;
  }
  function clean(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = String(html == null ? '' : html);
    return walk(tpl.content).replace(/[ \t\r\n]+/g, ' ');
  }
  function plain(html) { const tpl = document.createElement('template'); tpl.innerHTML = String(html == null ? '' : html); return tpl.content.textContent; }
  const blankW = n => Math.max(70, Math.min(420, 38 * n + 6));
  const fmt = (s, edit) => clean(s).replace(/_{3,}/g, m =>
    `<span class="blank"${edit ? ' contenteditable="false"' : ''} data-n="${m.length}" style="width:${blankW(m.length)}px"></span>`);
  WS.util = { esc, get, set, clone, plain, clean, fmt, hash };

  /* ============================================================ state */
  const LS = 'wsb_state_v1', LSS = 'wsb_settings_v1';
  // title '' = use the topic's own title (set at start, once the topic files have loaded)
  const fresh = () => ({ v: 2, topic: 'ballet', title: '', items: [], opts: { key: true, labels: false } });
  let state = (() => { try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(LS))); } catch (e) { return fresh(); } })();
  let view = 'choose';
  function save() {
    clearTimeout(save.t);
    save.t = setTimeout(() => {
      try { localStorage.setItem(LS, JSON.stringify(state)); }
      catch (e) { toast('Could not save: this browser’s storage is full.'); }
    }, 250);
  }
  const settings = () => Object.assign({ apiKey: '', model: 'claude-opus-5-5' }, (() => { try { return JSON.parse(localStorage.getItem(LSS)) || {}; } catch (e) { return {}; } })());
  const itemBy = u => state.items.find(i => i.uid === u);
  const curTopic = () => WS.topicById[state.topic] || WS.topics[0];
  const libItem = sid => state.items.find(i => i.sid === sid && i.lib && i.topic === curTopic().id);

  /* ============================================================ pictures (IndexedDB) */
  const IMG = (() => {
    const cache = new Map();
    let dbp;
    const db = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('wsb_images', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('img');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
    const req = (mode, fn) => db().then(d => new Promise((res, rej) => { const q = fn(d.transaction('img', mode).objectStore('img')); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }));
    return {
      url: id => cache.get(id) || '',
      async put(id, data) { cache.set(id, data); try { await req('readwrite', s => s.put(data, id)); } catch (e) { toast('Picture kept for now, but it could not be saved for next time.'); } },
      async loadAll() {
        const ids = new Set();
        state.items.forEach(it => Object.values(it.pics || {}).forEach(o => o.img && ids.add(o.img)));
        for (const id of ids) if (!cache.has(id)) { try { const v = await req('readonly', s => s.get(id)); if (v) cache.set(id, v); } catch (e) { /* missing */ } }
      }
    };
  })();

  function shrinkImage(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        res(/png|gif|svg|webp/.test(file.type) ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.88));
      };
      im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('That file is not a picture this browser can read.')); };
      im.src = url;
    });
  }

  /* ============================================================ drawing context */
  function ctx(item, mode) {
    const def = WS.byId[item.sid], d = item.data, edit = mode === 'edit';
    return {
      mode, edit, d, item, def,
      /* editable text at a data path */
      t(path, cls) {
        return `<span class="ed${cls ? ' ' + cls : ''}" data-p="${path}"${edit ? ' contenteditable="true"' : ''}>${fmt(get(d, path), edit)}</span>`;
      },
      s: path => fmt(get(d, path), false),
      p: path => plain(get(d, path)),
      /* the questions on the page: all in the library, the picked ones on a worksheet */
      units(path) {
        const all = (get(d, path) || []).map((v, i) => ({ v, i }));
        if (mode === 'browse' || path !== def.unit || !item.pick) return all;
        return all.filter(u => item.pick.includes(u.i));
      },
      u: i => ` data-u="${i}"`,
      pic(slot, svg) {
        const o = (item.pics || {})[slot];
        if (o && o.gone) return edit ? `<span class="slot gone" data-slot="${slot}"><button type="button" class="putback">↺ Put the picture back</button></span>` : '';
        if (o && o.img) return `<span class="slot" data-slot="${slot}"><img src="${IMG.url(o.img)}" alt="" style="width:${o.w}px;height:${o.h}px"></span>`;
        return `<span class="slot" data-slot="${slot}">${svg}</span>`;
      },
      /* shown only while editing: fields that never print (puzzle answers, fortunes…) */
      edonly: html => (edit ? `<div class="edonly"><b>Only you see this box:</b> ${html}</div>` : ''),
      shuffle(arr, salt) {
        const R = Puzzles.rng(hash(def.id + '|' + (salt || '') + '|' + arr.length));
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        if (a.length > 1 && a.every((x, k) => x === arr[k])) a.push(a.shift());
        return a;
      },
      lines: (n, cls) => `<div class="lines ${cls || ''}">${'<div class="ln"></div>'.repeat(Math.max(0, n | 0))}</div>`,
      blank: w => `<span class="blank" style="width:${w || 130}px"></span>`,
      /* which activity prints a shared reading passage: in the library, the topic's first passage
         style with the same text ({ sid }); on a worksheet, the first item with it */
      passageOwner(paras) {
        const key = JSON.stringify(paras);
        if (mode === 'browse') {
          const t = WS.topicById[item.topic], sid = t && WS.styles.find(s => s.passage && t.data[s.id] && JSON.stringify(t.data[s.id].paras) === key);
          return sid ? { sid: sid.id, uid: 'lib-' + sid.id } : null;
        }
        return state.items.find(it => WS.byId[it.sid] && WS.byId[it.sid].passage && JSON.stringify(it.data.paras) === key);
      }
    };
  }

  const NEED = { listen: ['🎧', 'recording'], crayons: ['🖍️', 'crayons'], scissors: ['✂️', 'scissors + glue'], partner: ['👥', 'partner'], dice: ['🎲', 'dice + markers'], move: ['🩰', 'movement'] };
  const needsHTML = def => (def.needs || []).map(n => `<span>${NEED[n][0]} ${NEED[n][1]}</span>`).join('');

  function itemHTML(item, mode, n) {
    const def = WS.byId[item.sid], h = ctx(item, mode);
    let body;
    try { body = def.render(h, item.data); }
    catch (e) { console.error(def.id, e); body = `<p class="err">This activity could not be drawn (${esc(e.message)}). Undo the last change, or ask Claude to fix it.</p>`; }
    const labels = mode === 'browse' || state.opts.labels, young = def.format === 'young';
    // Picture Pages show what to do as small pictures before the directions (circle, color, cut…)
    const acts = young && def.acts && window.Art ? `<span class="acts">${def.acts.map(a => Art.action(a, 34)).join('')}</span>` : '';
    const tools = mode === 'edit' ? `<div class="itools">
        <button type="button" class="ai" title="Ask Claude to rewrite this activity">✨ Rewrite with AI</button>
        ${item.hist && item.hist.length ? '<button type="button" class="undo" title="Go back one step">↶ Undo</button>' : ''}
        <button type="button" class="dup" title="Add a copy below">⧉ Duplicate</button>
        <button type="button" class="reset" title="Back to the library version">↺ Reset</button>
        <button type="button" class="del" title="Take it off the worksheet">🗑 Remove</button></div>` : '';
    return `<section class="act${young ? ' young' + (def.keep ? ' keep' : '') : ''}" data-uid="${item.uid}" data-sid="${def.id}">${tools}
      <header>${mode === 'browse' ? `<button type="button" class="num addset" aria-pressed="false" title="Click to add the whole set">${def.id}</button>` : `<span class="num">${n}</span>`}<div class="t"><h3>${h.t('kid')}</h3>
      ${labels ? `<div class="style">${def.style}${def.v ? ` <span>· ${def.v}</span>` : ''}</div>` : ''}</div>
      ${labels ? `<div class="needs">${needsHTML(def)}</div>` : ''}</header>
      <p class="dir">${acts}${h.t('dir')}</p><div class="body">${body}</div></section>`;
  }

  function keyHTML(item, n) {
    const def = WS.byId[item.sid];
    if (!def.key) return '';
    let k;
    try { k = def.key(ctx(item, 'print'), item.data); } catch (e) { k = `<p class="err">${esc(e.message)}</p>`; }
    return k ? `<div class="k"><h4><b>${n}</b> ${fmt(item.data.kid)}</h4>${k}</div>` : '';
  }

  /* ============================================================ library (Choose) */
  function buildLibrary() {
    const T = curTopic();
    const parts = WS.parts.map(p => ({ p, styles: p.styles.filter(s => T.data[s.id]) })).filter(x => x.styles.length);
    const count = parts.reduce((a, x) => a + x.styles.length, 0);
    let html = `<div class="topicbar" role="group" aria-label="Topic"><b>Topic</b>${WS.topics.map(t =>
        `<button type="button" class="topicbtn${t === T ? ' on' : ''}${t.draft ? ' isdraft' : ''}" data-topic="${t.id}" aria-pressed="${t === T}">${t.icon || '📚'} ${esc(t.name)} <small>${WS.styles.filter(s => t.data[s.id]).length}</small>${t.draft ? ' <em>draft</em>' : ''}</button>`).join('')}
        <span class="topicabout">${esc([T.about, T.grade].filter(Boolean).join(' · '))}</span></div>
      ${T.draft && WS.writer ? WS.writer.bannerHTML(T) : ''}
      <div class="libhead"><h1>Pick your activities</h1>
      <p>Click an activity's <b class="demo-num">number</b> to take the whole set, or the <b class="demo-plus">＋</b> beside a single question to take just that one. Chosen activities and questions turn <b class="demo-green">green</b>.
      Your picks gather on the right. When you're done, press <b>Done — show my worksheet</b>.</p></div>`;
    parts.forEach(({ p, styles }) => {
      html += `<div class="part" id="part${p.n}"><span>Part ${p.n}</span><h2>${p.title}</h2><p>${p.blurb}</p></div>`;
      styles.forEach(def => {
        const it = { uid: 'lib-' + def.id, topic: T.id, sid: def.id, data: T.data[def.id], pick: null, pics: {} };
        html += `<div class="card" data-sid="${def.id}">${itemHTML(it, 'browse')}</div>`;
      });
    });
    $('#library').innerHTML = html;
    $$('#library .card').forEach(card => {
      const def = WS.byId[card.dataset.sid];
      if (!def.unit) return;
      $$('[data-u]', card).forEach(u => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'pickq'; b.dataset.u = u.dataset.u; b.title = 'Add just this ' + (def.unitName || 'question');
        b.textContent = '＋';
        (u.tagName === 'TR' ? u.firstElementChild : u).prepend(b);
      });
    });
    $('#rail').innerHTML = `<b>${esc(T.name)} · ${count} activities</b>` + parts.map(({ p, styles }) => `<a href="#part${p.n}"><small>Part ${p.n}</small>${p.title}<i>${styles[0].g}${styles.length > 1 && styles[styles.length - 1].g !== styles[0].g ? '–' + styles[styles.length - 1].g : ''}</i></a>`).join('');
    $('.appbar .topic').textContent = `Music class · ${T.name} library${T.draft ? ' (draft)' : ''}`;
    $('.appbar .logo').textContent = T.icon || '📚';
    if (T.draft && WS.writer) WS.writer.decorateLibrary(T);
    markLibrary();
  }

  function markLibrary() {
    $$('#library .card').forEach(card => {
      const it = libItem(card.dataset.sid), whole = it && !it.pick;
      card.classList.toggle('has', !!it);
      const b = $('.addset', card);
      b.classList.toggle('on', !!whole);
      b.classList.toggle('part', !!it && !whole);
      b.setAttribute('aria-pressed', whole ? 'true' : 'false');
      b.title = whole ? 'Whole set added — click to take it off' : it ? 'Some questions added — click to add the whole set' : 'Click to add the whole set';
      card.classList.toggle('whole', !!whole);
      $$('.pickq', card).forEach(q => {
        const on = !!it && (!it.pick || it.pick.includes(+q.dataset.u));
        q.textContent = on ? '✓' : '＋';
        q.classList.toggle('on', on);
        q.parentElement.closest('[data-u]').classList.toggle('picked', on);
      });
    });
  }

  function toggleSet(sid) {
    const it = libItem(sid);
    if (!it) addItem(sid, null);
    else if (it.pick) it.pick = null;
    else removeItem(it.uid, true);
    changed();
  }
  function toggleUnit(sid, i) {
    const def = WS.byId[sid], it = libItem(sid);
    const all = get(topicData(curTopic().id, sid), def.unit).map((_, k) => k);
    if (!it) { addItem(sid, [i]); changed(); return; }
    let pick = it.pick ? it.pick.slice() : all.slice();
    pick = pick.includes(i) ? pick.filter(k => k !== i) : pick.concat(i).sort((a, b) => a - b);
    if (!pick.length) removeItem(it.uid, true);
    else it.pick = pick.length === all.length ? null : pick;
    changed();
  }
  function addItem(sid, pick) {
    const T = curTopic();
    state.items.push({ uid: uid(), topic: T.id, sid, data: clone(T.data[sid]), pick, pics: {}, hist: [], lib: true });
  }
  /* switching topics: the worksheet keeps what is on it (topics can be mixed); an empty worksheet
     whose title is still a topic's own title takes the new topic's title */
  function setTopic(id) {
    const T = WS.topicById[id];
    if (!T || T === curTopic()) return;
    const titles = WS.topics.map(t => t.title);
    if (!state.items.length && (!state.title || titles.includes(plain(state.title)))) state.title = T.title;
    state.topic = id;
    save(); buildLibrary(); buildSide();
    $('#stage').scrollTop = 0;
  }
  function removeItem(u, quiet) {
    const k = state.items.findIndex(i => i.uid === u);
    if (k < 0) return;
    const [gone] = state.items.splice(k, 1);
    if (!quiet) toast('Activity removed.', 'Undo', () => { state.items.splice(k, 0, gone); changed(); });
  }

  /* ============================================================ worksheet (Edit) */
  /* the name line at the top: a worksheet of only Picture Pages (K–2) gets one big "My name" line */
  function whoHTML() {
    const young = state.items.length && state.items.every(it => WS.formatOf(it.sid) === 'young');
    return young ? '<div class="who y-who"><span>My name <span class="blank" style="width:380px"></span></span></div>'
      : '<div class="who"><span>Name <span class="blank" style="width:250px"></span></span><span>Date <span class="blank" style="width:120px"></span></span><span>Class <span class="blank" style="width:90px"></span></span></div>';
  }
  function buildSheet() {
    const items = state.items;
    let html = `<div class="paper sheet" id="sheet">
      <div class="sheethead"><h1 class="wtitle">${`<span class="ed" data-p="__title"${view === 'edit' ? ' contenteditable="true"' : ''}>${fmt(state.title, true)}</span>`}</h1>
      ${whoHTML()}</div>`;
    html += items.length ? items.map((it, k) => itemHTML(it, 'edit', k + 1)).join('')
      : `<div class="sheetempty"><p>Your worksheet is empty.</p><button type="button" class="go-choose">← Pick some activities</button></div>`;
    html += '</div>';
    const keys = items.map((it, k) => keyHTML(it, k + 1)).filter(Boolean);
    html += `<div class="paper keysheet${state.opts.key ? '' : ' off'}" id="keysheet"><div class="part"><span>Teacher page</span><h2>Answer Key</h2><p>${fmt(state.title)} · creative and opinion activities have no key</p></div>
      <div class="keys">${keys.join('') || '<p>No answer key for these activities.</p>'}</div></div>`;
    $('#sheetwrap').innerHTML = html;
    if (picTarget && !document.contains(picTarget)) hidePicTool();
    decorateSheet();
  }
  function decorateSheet() {
    $$('#sheet .act').forEach(sec => {
      const it = itemBy(sec.dataset.uid), def = WS.byId[it.sid];
      const units = $$('[data-u]:not(button)', sec);
      if (!def.unit || units.length < 2) return;
      units.forEach(u => {
        const host = u.tagName === 'TR' ? u.firstElementChild : u;
        if ($(':scope > .uncut', host)) return;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'uncut'; b.dataset.u = u.dataset.u; b.title = 'Take this ' + (def.unitName || 'question') + ' off';
        b.textContent = '×'; b.contentEditable = 'false';
        host.prepend(b);
      });
    });
  }
  function rerender(u) {
    const sec = $(`#sheet .act[data-uid="${u}"]`), it = itemBy(u);
    if (!sec || !it) { buildSheet(); return; }
    const n = state.items.indexOf(it) + 1;
    sec.outerHTML = itemHTML(it, 'edit', n);
    if (picTarget && !document.contains(picTarget)) hidePicTool();
    decorateSheet();
    refreshKeys();
  }
  function refreshKeys() {
    const ks = $('#keysheet .keys');
    if (ks) ks.innerHTML = state.items.map((it, k) => keyHTML(it, k + 1)).filter(Boolean).join('') || '<p>No answer key for these activities.</p>';
  }

  /* ============================================================ side panel */
  function buildSide() {
    const its = state.items;
    const qcount = its.reduce((a, it) => { const def = WS.byId[it.sid]; return a + (def.unit ? (it.pick ? it.pick.length : (get(it.data, def.unit) || []).length) : 1); }, 0);
    const list = its.map((it, k) => {
      const def = WS.byId[it.sid];
      const total = def.unit ? (get(it.data, def.unit) || []).length : 0;
      const info = def.unit ? (it.pick ? ` · ${it.pick.length} of ${total} ${def.unitName || 'question'}s` : ` · all ${total}`) : ' · full set';
      return `<li draggable="true" data-uid="${it.uid}"><span class="grip" title="Drag to reorder">⋮⋮</span><b class="mnum">${k + 1}</b>
        <span class="mt"><span class="mtitle">${esc(plain(it.data.kid))}</span><small>${WS.topics.length > 1 && WS.topicById[it.topic] ? esc(WS.topicById[it.topic].name) + ' · ' : ''}${def.style}${info}${it.lib ? '' : ' · ✨ your version'}</small></span>
        <button type="button" class="mx" title="Remove">×</button></li>`;
    }).join('');
    const choose = view === 'choose';
    $('#side').innerHTML = `<div class="sidehead"><h2>My worksheet</h2><p>${its.length} ${its.length === 1 ? 'activity' : 'activities'} · ${qcount} ${qcount === 1 ? 'question or task' : 'questions and tasks'}</p></div>
      ${its.length ? `<ol class="menu">${list}</ol>` : '<p class="sideempty">Nothing yet. Add a whole set, or single questions, from the library.</p>'}
      <div class="sideactions">${choose
        ? `<button type="button" class="primary go-edit"${its.length ? '' : ' disabled'}>Done — show my worksheet →</button>
           ${its.length ? '<button type="button" class="btn-ghost clear-all">Start over</button>' : ''}`
        : `<button type="button" class="primary make-pdf"${its.length ? '' : ' disabled'}>⬇ Generate PDF</button>
           <button type="button" class="ai-all"${its.length ? '' : ' disabled'}>✨ Rewrite all with AI…</button>
           <label class="opt"><input type="checkbox" id="optKey"${state.opts.key ? ' checked' : ''}> Add the answer key pages</label>
           <label class="opt"><input type="checkbox" id="optLabels"${state.opts.labels ? ' checked' : ''}> Show style names and supply icons</label>
           <button type="button" class="btn-ghost go-choose">← Add more activities</button>`}</div>`;
  }

  function changed() { save(); buildSide(); if (view === 'choose') markLibrary(); else buildSheet(); }

  function setView(v) {
    if (v === 'topic' && !(WS.author && WS.writer)) v = 'choose';
    hidePicTool();
    view = v;
    document.body.dataset.view = v;
    $$('.steps button').forEach(b => b.classList.toggle('on', b.dataset.view === v));
    if (v === 'edit') buildSheet();
    else if (v === 'topic') WS.writer.render();
    else markLibrary();
    buildSide();
    $('#stage').scrollTop = 0;
    if (state.view !== v) { state.view = v; save(); }
  }
  /* the steps in the top bar: Topic · Choose · Edit & print on this Mac, Choose · Edit & print on the website */
  function buildSteps() {
    const steps = (WS.author && WS.writer ? [['topic', 'Topic']] : []).concat([['choose', 'Choose'], ['edit', 'Edit &amp; print']]);
    $('.steps').innerHTML = steps.map(([v, l], k) => `<button type="button" data-view="${v}">${k + 1} · ${l}</button>`).join('');
  }

  /* ============================================================ toast + modal */
  function toast(msg, act, fn) {
    const t = $('#toast');
    t.innerHTML = `<span>${msg}</span>${act ? `<button type="button">${act}</button>` : ''}`;
    t.hidden = false;
    if (act) t.querySelector('button').onclick = () => { t.hidden = true; fn(); };
    clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, act ? 7000 : 3500);
  }
  function modal(html) {
    const m = $('#modal');
    m.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}</div>`;
    m.hidden = false;
    m.onclick = e => { if (e.target === m || e.target.closest('.x')) m.hidden = true; };
    return m;
  }

  /* ============================================================ editing on the page */
  function onInput(e) {
    const ed = e.target.closest('.ed[contenteditable]');
    if (!ed) return;
    const v = walk(ed).replace(/[ \t\r\n]+/g, ' ');
    if (ed.dataset.p === '__title') { state.title = v; save(); return; }
    const sec = ed.closest('.act'), it = itemBy(sec.dataset.uid);
    set(it.data, ed.dataset.p, v);
    sec.dataset.dirty = '1';
    save();
    if (ed.dataset.p === 'kid') { const mk = $(`#side li[data-uid="${it.uid}"] .mtitle`); if (mk) mk.textContent = plain(v); }
  }
  function onFocusOut(e) {
    const ed = e.target.closest('.ed[contenteditable]');
    if (!ed) return;
    const sec = ed.closest('.act');
    if (!sec) return;
    const it = itemBy(sec.dataset.uid), def = WS.byId[it.sid];
    // blanks typed as ___ and puzzle words need a fresh drawing once the typing is done
    const needs = def.live || /_{3,}/.test(ed.textContent);
    setTimeout(() => {
      if (sec.contains(document.activeElement) && !def.live) return;
      if (needs && sec.dataset.dirty) { delete sec.dataset.dirty; rerender(it.uid); }
      else refreshKeys();
    }, 0);
  }
  function onKey(e) {
    const ed = e.target.closest('.ed[contenteditable]');
    if (!ed) return;
    if (e.key === 'Enter') { e.preventDefault(); ed.blur(); }
    if ((e.metaKey || e.ctrlKey) && /^[biu]$/i.test(e.key)) e.preventDefault();
  }
  function onPaste(e) {
    if (!e.target.closest('.ed[contenteditable]')) return;
    e.preventDefault();
    document.execCommand('insertText', false, (e.clipboardData.getData('text/plain') || '').replace(/\s+/g, ' '));
  }

  /* ============================================================ picture tool */
  /* Opens when a picture is clicked; sits just above the picture (below it when
     there is no room) so the picture itself stays in view. × or Esc closes it. */
  let picTarget = null;
  function showPicTool(pic) {
    if (picTarget) picTarget.classList.remove('sel');
    picTarget = pic;
    pic.classList.add('sel');
    $('#pictool').hidden = false;
    placePicTool();
  }
  function placePicTool() {
    const tool = $('#pictool');
    if (!picTarget || tool.hidden) return;
    if (!document.contains(picTarget)) { hidePicTool(); return; }
    const r = picTarget.getBoundingClientRect(), st = $('#stage').getBoundingClientRect();
    const tw = tool.offsetWidth, th = tool.offsetHeight;
    const out = r.bottom < st.top || r.top > st.bottom;
    tool.style.visibility = out ? 'hidden' : '';
    let top = r.top - th - 10, below = false;
    if (top < st.top + 4) { top = r.bottom + 10; below = true; }
    const left = Math.max(st.left + 6, Math.min(st.right - tw - 6, r.left + r.width / 2 - tw / 2));
    tool.classList.toggle('below', below);
    tool.style.top = Math.round(top) + 'px';
    tool.style.left = Math.round(left) + 'px';
    tool.style.setProperty('--ax', Math.round(Math.max(16, Math.min(tw - 16, r.left + r.width / 2 - left))) + 'px');
  }
  function hidePicTool() {
    $('#pictool').hidden = true;
    if (picTarget) picTarget.classList.remove('sel');
    picTarget = null;
  }
  function picAction(kind) {
    if (!picTarget) return;
    const sec = picTarget.closest('.act'), it = itemBy(sec.dataset.uid), slot = picTarget.dataset.slot;
    if (kind === 'remove') {
      it.pics = it.pics || {};
      it.pics[slot] = { gone: true };
      hidePicTool(); save(); rerender(it.uid);
      toast('Picture removed.', 'Undo', () => { delete it.pics[slot]; save(); rerender(it.uid); });
    } else {
      const r = picTarget.getBoundingClientRect(), fi = $('#fileIn');
      fi.onchange = async () => {
        const f = fi.files[0]; fi.value = '';
        if (!f) return;
        try {
          const data = await shrinkImage(f), id = 'img-' + uid();
          await IMG.put(id, data);
          it.pics = it.pics || {};
          it.pics[slot] = { img: id, w: Math.max(40, Math.round(r.width / zoom)), h: Math.max(30, Math.round(r.height / zoom)) };
          save(); rerender(it.uid);
        } catch (err) { toast(esc(err.message)); }
      };
      hidePicTool();
      fi.click();
    }
  }

  /* ============================================================ AI (Claude) */
  const MODELS = [
    ['claude-opus-5-5', 'Claude Opus 5.5 — best writing (recommended)'],
    ['claude-sonnet-5-5', 'Claude Sonnet 5.5 — faster and cheaper'],
    ['claude-haiku-5-5', 'Claude Haiku 5.5 — fastest and cheapest']
  ];
  const POSE_LIST = Object.keys(Draw.POSES);
  const ENUMS = {
    pose: POSE_LIST, seq: POSE_LIST, nextPose: POSE_LIST, time: ['2/4', '3/4', '4/4'], where: ['a', 'b', 'both'],
    kind: ['dancer', 'note', 'time'], note: ['q', 'e2', 'h', 'dh', 'w', 'qr'], sym: ['q', 'h', 'w', 'qr']
  };
  /* the JSON schema of a piece of content, inferred from an example. `en` = the style's own enums
     (def.enums: Picture Pages list their picture fields there), on top of the shared ENUMS */
  function schemaOf(v, key, en) {
    const E = en ? Object.assign({}, ENUMS, en) : ENUMS;
    if (Array.isArray(v)) return { type: 'array', items: v.length ? schemaOf(v[0], key, en) : { type: 'string' } };
    if (v && typeof v === 'object') {
      const props = {};
      Object.keys(v).forEach(k => { props[k] = schemaOf(v[k], k, en); });
      return { type: 'object', properties: props, required: Object.keys(v), additionalProperties: false };
    }
    if (typeof v === 'number') return { type: Number.isInteger(v) ? 'integer' : 'number' };
    if (typeof v === 'boolean') return { type: 'boolean' };
    if (key && E[key]) return { type: 'string', enum: E[key] };
    return { type: 'string' };
  }
  /* what the AI must know to write a Picture Pages activity (K–2) */
  const YOUNG_RULES = () => `This is a Picture Pages activity for children aged 4 to 8 who read few words yet: the teacher reads every word aloud and students answer by circling, coloring, crossing out, cutting and gluing, or drawing lines.
- Keep words very few, short and everyday: questions and sentences 8 words or fewer; "kid" (the title) 2–5 words; "dir" one short sentence the teacher reads aloud.
- Fields that hold a picture take a picture id. The pictures: ${window.Art ? Art.ids().map(id => `${id} (${Art.name(id)}${Art.info[id].family ? ', ' + Art.info[id].family : ''})`).join(', ') : ''}.
- Every picture must show what the question says: never ask about something none of the pictures show.`;

  const RHYTHM_RULES = 'Rhythm strings are tokens separated by spaces: q (quarter note, 1 beat), e2 (two beamed eighth notes, 1 beat together), e (one eighth, ½ beat), h (half, 2), dh (dotted half, 3), w (whole, 4), qr (quarter rest, 1), er (eighth rest, ½), hr (half rest, 2). | is a bar line and || is the final bar line. Every measure must add up exactly to its time signature (2/4 = 2 beats, 3/4 = 3, 4/4 = 4).';
  const NOTE_RULES = 'Pitches are letter + octave, like C4 (middle C), E4 (bottom line of the treble staff), F5 (top line). Use only C4 to A5.';
  const SYSTEM = `You write and revise printable worksheet activities for a school music class.
You receive one activity as JSON and a teacher's request. Return the complete activity as JSON, in exactly the same shape.

- Do what the teacher asks. When the request is narrow ("make question 2 harder"), change only that and keep everything else as it is.
- Unless the teacher asks for a different amount, keep the same number of questions or items.
- Keep the reading level right for the students the topic is written for (named with the activity; about 8 to 10 years old when none is named): short sentences and everyday words for young students, music words explained when they first appear.
- Keep every fact accurate. Do not invent facts about composers, pieces, dates, instruments or history; when unsure, use well-known facts.
- "kid" is the title students see: short and friendly. "dir" is the directions: one or two short sentences.
- Text may use only <b>, <i> and <u> tags. Write ___ (three or more underscores) where a student writes an answer inside a sentence.
- Answer fields (indexes, answers, keys) must match the questions exactly.
- Keep music correct: ${RHYTHM_RULES} ${NOTE_RULES}`;

  function apiError(status, j) {
    const m = j && j.error && j.error.message;
    if (status === 401) return 'Your API key was not accepted. Check it in AI settings.';
    if (status === 403) return 'This API key is not allowed to do that. ' + (m || '');
    if (status === 429) return 'Too many requests right now. Wait a minute and try again.';
    if (status === 529 || status === 503) return 'Claude is very busy right now. Try again in a minute.';
    return `Claude returned an error (${status}). ${m || ''}`;
  }
  /* One request to Claude, streamed, so a long answer never times out. Straight from the browser to
     api.anthropic.com with the teacher's own key (no build step here, so no SDK).
     opts: system (defaults to the rewrite rules), cache (cache the system text: Step 1 sends the same
     topic plan with every activity, so it is paid for in full once), effort, maxTokens.
     Returns { json, usage: { input, output, cacheRead, cacheWrite }, model }. An error carries
     .retry when trying again later may work, and .fatal when nothing will work until the teacher
     fixes something (the key, the account's credit). */
  const oops = (msg, extra) => Object.assign(new Error(msg), extra || {});
  async function claude(messages, schema, opts) {
    opts = opts || {};
    const s = settings(), model = opts.model || s.model;
    if (!s.apiKey) throw oops('Add your Claude API key in AI settings first.', { needKey: true, fatal: true });
    const sys = { type: 'text', text: opts.system || SYSTEM };
    if (opts.cache) sys.cache_control = { type: 'ephemeral' };
    const body = {
      model, max_tokens: opts.maxTokens || 16000, stream: true, system: [sys], messages,
      output_config: { effort: opts.effort || 'medium', format: { type: 'json_schema', schema } }
    };
    const headers = {
      'content-type': 'application/json', 'x-api-key': s.apiKey, 'anthropic-version': '2026-10-21',
      'anthropic-dangerous-direct-browser-access': 'true'
    };
    // a request a safety check turns down is answered by the next model instead of failing
    if (/opus-5-5|sonnet-5-5/.test(model)) { body.fallbacks = 'default'; headers['anthropic-beta'] = 'server-side-fallback-2026-07-01'; }
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), opts.timeout || 600000);
    const lost = e => (e && e.name === 'AbortError' ? oops('Claude took too long to answer.', { retry: true })
      : oops('Could not reach Claude. Check the internet connection (a school network may block api.anthropic.com).', { retry: true, offline: true }));
    let r;
    try { r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers, body: JSON.stringify(body), signal: ctl.signal }); }
    catch (e) { clearTimeout(timer); throw lost(e); }
    if (!r.ok) {
      clearTimeout(timer);
      const j = await r.json().catch(() => null), m = (j && j.error && j.error.message) || '';
      throw oops(apiError(r.status, j), {
        status: r.status, wait: (+r.headers.get('retry-after') || 0) * 1000,
        retry: [408, 409, 429, 500, 502, 503, 504, 529].includes(r.status),
        fatal: r.status === 401 || r.status === 403 || /credit balance/i.test(m)
      });
    }
    /* the event stream: text arrives in pieces; usage in message_start and message_delta. If a
       fallback block arrives, the first model's text (if any) is dropped: the answer starts over. */
    const usage = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
    const take = u => {
      if (!u) return;
      usage.input = Math.max(usage.input, u.input_tokens || 0);
      usage.output = Math.max(usage.output, u.output_tokens || 0);
      usage.cacheRead = Math.max(usage.cacheRead, u.cache_read_input_tokens || 0);
      usage.cacheWrite = Math.max(usage.cacheWrite, u.cache_creation_input_tokens || 0);
    };
    let text = '', stop = null, served = model, bad = null, buf = '';
    const onEvent = d => {
      if (d.type === 'message_start') { served = (d.message && d.message.model) || served; take(d.message && d.message.usage); }
      else if (d.type === 'content_block_start') {
        const b = d.content_block || {};
        if (/fallback/.test(b.type || '')) text = '';
        else if (b.type === 'text' && b.text) text += b.text;
      }
      else if (d.type === 'content_block_delta' && d.delta && d.delta.type === 'text_delta') text += d.delta.text;
      else if (d.type === 'message_delta') { if (d.delta && d.delta.stop_reason) stop = d.delta.stop_reason; take(d.usage); }
      else if (d.type === 'error') bad = d.error || {};
    };
    try {
      const reader = r.body.getReader(), dec = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true }).replace(/\r/g, '');
        let k;
        while ((k = buf.indexOf('\n\n')) >= 0) {
          const data = buf.slice(0, k).split('\n').filter(l => l.startsWith('data:')).map(l => l.slice(5).trim()).join('');
          buf = buf.slice(k + 2);
          if (data) { try { onEvent(JSON.parse(data)); } catch (e) { /* not JSON: skip */ } }
        }
      }
    } catch (e) { throw lost(e); }
    finally { clearTimeout(timer); }
    if (bad) throw oops(bad.type === 'overloaded_error' ? 'Claude is very busy right now. Try again in a minute.' : 'Claude stopped with an error: ' + (bad.message || bad.type), { retry: true, status: bad.type === 'overloaded_error' ? 529 : 500 });
    if (stop === 'refusal') throw oops('Claude declined this request. Try wording it another way.');
    if (stop === 'max_tokens') throw oops('The answer was too long and got cut off. Ask for fewer questions.');
    if (!stop) throw oops('The answer stopped part way (the connection dropped).', { retry: true });
    let json;
    try { json = JSON.parse(text); } catch (e) { throw oops('Claude’s answer could not be read. Try again.', { retry: true }); }
    return { json, usage, model: served };
  }

  /* What is wrong with a piece of content, the same three ways tools/check-topics.html checks a
     topic: its shape against the example (ref), its style's own rules, and that it draws on the
     library page, the worksheet, the printout and the answer key. [] = nothing. */
  const kindOf = v => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);
  function shapeProblems(ref, v, p, out) {
    if (kindOf(ref) !== kindOf(v)) { out.push(`${p || 'the activity'} is ${kindOf(v)}, should be ${kindOf(ref)}`); return; }
    if (kindOf(v) === 'array') {
      if (ref.length && !v.length && !/(^|\.)extra$/.test(p)) out.push(`${p} is empty`);   // word-bank extras may be empty
      if (ref.length) v.forEach((x, i) => shapeProblems(ref[0], x, `${p}[${i}]`, out));
    } else if (kindOf(v) === 'object') {
      Object.keys(ref).filter(k => !(k in v)).forEach(k => out.push(`${p || 'the activity'} is missing "${k}"`));
      Object.keys(ref).forEach(k => { if (k in v) shapeProblems(ref[k], v[k], p ? `${p}.${k}` : k, out); });
    }
  }
  function problemsOf(it, ref) {
    const def = WS.byId[it.sid], out = [];
    if (ref) shapeProblems(ref, it.data, '', out);
    if (out.length) return out.slice(0, 8);
    if (def.check) { try { out.push(...def.check(it.data).filter(Boolean)); } catch (e) { out.push('its rules could not be checked: ' + e.message); } }
    if (out.length) return out;
    const item = { uid: 'test-' + it.sid, topic: it.topic, sid: it.sid, data: it.data, pick: null, pics: {}, hist: [] };
    const errText = html => { const m = String(html).match(/class="err"[^>]*>([\s\S]*?)<\/p>/); return m ? plain(m[1]).trim() : ''; };
    [['browse', 'the library page'], ['edit', 'the worksheet'], ['print', 'the printout']].forEach(([mode, where]) => {
      let html = '';
      try { html = itemHTML(item, mode, 1); } catch (e) { out.push(`it does not draw on ${where}: ${e.message}`); return; }
      if (/class="err"/.test(html)) out.push(`it does not draw on ${where}: ${errText(html) || 'error'}`);
    });
    if (def.key) { const k = keyHTML(item, 1); if (/class="err"/.test(k)) out.push('its answer key does not draw: ' + (errText(k) || 'error')); }
    return [...new Set(out)];
  }

  function subset(it) {
    const def = WS.byId[it.sid], d = clone(it.data);
    if (def.unit && it.pick) set(d, def.unit, get(d, def.unit).filter((_, i) => it.pick.includes(i)));
    return d;
  }
  async function rewrite(it, request) {
    const def = WS.byId[it.sid];
    const cur = subset(it), ref = topicData(it.topic, it.sid) || it.data, schema = schemaOf(ref, null, def.enums);
    const T = WS.topicById[it.topic];
    const ask = `Activity style: ${def.style}${def.v ? ' (' + def.v + ')' : ''}
What students do: ${def.does}
${def.guide ? 'Rules for this style: ' + def.guide + '\n' : ''}${def.format === 'young' ? YOUNG_RULES() + '\n' : ''}
The worksheet's title is "${plain(state.title)}".${T ? `
The activity comes from the topic "${T.name}"${T.about ? ' (' + T.about + ')' : ''}${T.grade ? ', written for students ' + T.grade : ''}.` : ''}

Current activity:
${JSON.stringify(cur, null, 1)}

Teacher's request: ${request}

Return the whole revised activity as JSON in the same shape.`;
    // a version with problems is asked for again in a fresh request that shows it and lists them
    let json = null, problems = [];
    for (let attempt = 0; attempt < 3; attempt++) {
      const msg = attempt ? `${ask}\n\nA first try came back with these problems: ${problems.join('; ')}.\nHere is that try:\n${JSON.stringify(json)}\n\nFix the problems and return the whole activity again.` : ask;
      ({ json } = await claude([{ role: 'user', content: msg }], schema));
      problems = problemsOf({ topic: it.topic, sid: it.sid, data: json }, ref);
      if (!problems.length) return json;
    }
    throw new Error('Claude’s version still had problems: ' + problems.slice(0, 3).join('; '));
  }
  function applyRewrite(it, data) {
    it.hist = (it.hist || []).concat([{ data: it.data, pick: it.pick, lib: it.lib }]).slice(-10);
    it.data = data; it.pick = null; it.lib = false;
  }

  const CHIPS = ['Make it easier', 'Make it harder', 'Shorter', 'Brand-new questions, same topic'];
  function openAI(it) {
    const def = WS.byId[it.sid], T = WS.topicById[it.topic], ideas = (T && T.ideas) || [];
    const m = modal(`<button type="button" class="x" aria-label="Close">×</button>
      <h2>✨ Rewrite with AI</h2>
      <p class="sub">${esc(plain(it.data.kid))} · <span class="soft">${def.style}${def.v ? ' · ' + def.v : ''}</span></p>
      <label class="lab" for="aiAsk">What should change?</label>
      <textarea id="aiAsk" rows="3" placeholder="e.g. ${esc(ideas[1] || ideas[0] || 'Add two more questions')} · Add two more questions · Make question 2 easier"></textarea>
      <div class="chips">${CHIPS.concat(ideas.slice(0, 1)).map(c => `<button type="button" class="chip">${esc(c)}</button>`).join('')}</div>
      <p class="status" id="aiStatus"></p>
      <div class="mrow"><button type="button" class="btn-ghost x">Cancel</button><button type="button" class="primary" id="aiGo">Rewrite</button></div>`);
    const ta = $('#aiAsk', m);
    ta.focus();
    $$('.chip', m).forEach(c => { c.onclick = () => { ta.value = ta.value ? ta.value + '. ' + c.textContent : c.textContent; ta.focus(); }; });
    $('#aiGo', m).onclick = async () => {
      const ask = ta.value.trim();
      if (!ask) { ta.focus(); return; }
      const st = $('#aiStatus', m), go = $('#aiGo', m);
      go.disabled = true; st.className = 'status busy'; st.textContent = 'Claude is rewriting… this can take 10–40 seconds.';
      try {
        const data = await rewrite(it, ask);
        applyRewrite(it, data);
        m.hidden = true; save(); buildSide(); rerender(it.uid);
        const sec = $(`#sheet .act[data-uid="${it.uid}"]`);
        if (sec) { sec.classList.add('glow'); sec.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        toast('Rewritten.', 'Undo', () => undo(it.uid));
      } catch (e) {
        go.disabled = false; st.className = 'status bad'; st.innerHTML = esc(e.message) + (e.needKey ? ' <button type="button" class="link open-settings">Open AI settings</button>' : '');
      }
    };
  }
  function openAIAll() {
    const m = modal(`<button type="button" class="x" aria-label="Close">×</button>
      <h2>✨ Rewrite the whole worksheet</h2>
      <p class="sub">Claude rewrites each activity with the same request, one after another. Every activity keeps its own Undo.</p>
      <label class="lab" for="aiAllAsk">What should change everywhere?</label>
      <textarea id="aiAllAsk" rows="3" placeholder="e.g. Make it all easier for 2nd grade · ${esc(((curTopic().ideas || [])[0]) || 'Change everything to be about another piece')}"></textarea>
      <p class="status" id="aiAllStatus"></p>
      <div class="mrow"><button type="button" class="btn-ghost x">Cancel</button><button type="button" class="primary" id="aiAllGo">Rewrite all ${state.items.length}</button></div>`);
    $('#aiAllAsk', m).focus();
    $('#aiAllGo', m).onclick = async () => {
      const ask = $('#aiAllAsk', m).value.trim();
      if (!ask) return;
      const st = $('#aiAllStatus', m), go = $('#aiAllGo', m);
      go.disabled = true;
      const list = state.items.slice(), bad = [];
      let done = 0;
      st.className = 'status busy';
      const tick = () => { st.textContent = `Rewriting… ${done} of ${list.length} done${bad.length ? ` · ${bad.length} could not be rewritten` : ''}`; };
      tick();
      const queue = list.slice();
      const worker = async () => {
        while (queue.length) {
          const it = queue.shift();
          try { applyRewrite(it, await rewrite(it, ask)); save(); }
          catch (e) { bad.push(`${state.items.indexOf(it) + 1}: ${e.message}`); if (e.needKey) { queue.length = 0; } }
          done++; tick();
        }
      };
      await Promise.all([worker(), worker()]);
      buildSide(); buildSheet();
      if (bad.length) { go.disabled = false; st.className = 'status bad'; st.innerHTML = 'Some activities were not rewritten:<br>' + bad.map(esc).join('<br>'); }
      else { m.hidden = true; toast(`All ${list.length} activities rewritten. Each has its own Undo.`); }
    };
  }
  function undo(u) {
    const it = itemBy(u);
    if (!it || !it.hist || !it.hist.length) return;
    const h = it.hist.pop();
    it.data = h.data; it.pick = h.pick; it.lib = h.lib;
    save(); buildSide(); rerender(u);
  }

  function openSettings() {
    const s = settings();
    const m = modal(`<button type="button" class="x" aria-label="Close">×</button>
      <h2>AI settings</h2>
      <p class="sub">Writing a topic (Step 1) and ✨ Rewrite use your own Claude API key. It is kept only in this browser and is sent only to Anthropic (api.anthropic.com) when Claude is asked to write.</p>
      <label class="lab" for="setKey">Claude API key</label>
      <input id="setKey" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" value="${esc(s.apiKey)}">
      <p class="hint">Get one at <b>platform.claude.com</b> → API keys. Each rewrite is a small charge on that account; writing a whole topic is a few dollars.</p>
      <label class="lab" for="setModel">Model</label>
      <select id="setModel">${MODELS.map(([v, l]) => `<option value="${v}"${v === s.model ? ' selected' : ''}>${l}</option>`).join('')}</select>
      <p class="status" id="setStatus"></p>
      <div class="mrow"><button type="button" class="btn-ghost" id="setTest">Test the key</button><button type="button" class="btn-ghost" id="setForget">Forget the key</button><button type="button" class="primary" id="setSave">Save</button></div>`);
    const read = () => ({ apiKey: $('#setKey', m).value.trim(), model: $('#setModel', m).value });
    $('#setSave', m).onclick = () => { localStorage.setItem(LSS, JSON.stringify(read())); m.hidden = true; toast('AI settings saved.'); };
    $('#setForget', m).onclick = () => { localStorage.setItem(LSS, JSON.stringify({ apiKey: '', model: read().model })); $('#setKey', m).value = ''; $('#setStatus', m).textContent = 'Key removed from this browser.'; };
    $('#setTest', m).onclick = async () => {
      const st = $('#setStatus', m), k = read().apiKey;
      st.className = 'status busy'; st.textContent = 'Checking…';
      try {
        const r = await fetch('https://api.anthropic.com/v1/models?limit=1', { headers: { 'x-api-key': k, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' } });
        st.className = 'status ' + (r.ok ? 'good' : 'bad');
        st.textContent = r.ok ? 'The key works.' : apiError(r.status, await r.json().catch(() => null));
      } catch (e) { st.className = 'status bad'; st.textContent = 'Could not reach Anthropic from this network.'; }
    };
  }

  /* ============================================================ PDF */
  function openPDF() {
    const m = modal(`<button type="button" class="x" aria-label="Close">×</button>
      <h2>⬇ Generate PDF</h2>
      <p class="sub">Your worksheet is laid out on US Letter pages. The browser's own PDF maker keeps the music and text sharp.</p>
      <label class="opt"><input type="checkbox" id="pdfKey"${state.opts.key ? ' checked' : ''}> Add the answer key pages at the end</label>
      <label class="opt"><input type="checkbox" id="pdfLabels"${state.opts.labels ? ' checked' : ''}> Show style names and supply icons</label>
      <ol class="steps-help"><li>Press <b>Generate PDF</b>.</li><li>In the window that opens, set <b>Destination</b> to <b>Save as PDF</b>.</li><li>Press <b>Save</b>. The file is named after your worksheet title.</li></ol>
      <div class="mrow"><button type="button" class="btn-ghost x">Cancel</button><button type="button" class="primary" id="pdfGo">Generate PDF</button></div>`);
    $('#pdfGo', m).onclick = () => {
      state.opts.key = $('#pdfKey', m).checked; state.opts.labels = $('#pdfLabels', m).checked; save();
      m.hidden = true;
      printNow();
    };
  }
  function printNow() {
    const done = layoutPrint();
    const after = () => { done(); window.removeEventListener('afterprint', after); };
    window.addEventListener('afterprint', after);
    setTimeout(() => window.print(), 60);
  }
  function layoutPrint() {
    const oldTitle = document.title, oldView = view;
    const html = `<div class="paper sheet"><div class="sheethead"><h1 class="wtitle">${fmt(state.title)}</h1>
      ${whoHTML()}</div>
      ${state.items.map((it, k) => itemHTML(it, 'print', k + 1)).join('')}</div>`
      + (state.opts.key ? `<div class="paper keysheet"><div class="part"><span>Teacher page</span><h2>Answer Key</h2><p>${fmt(state.title)}</p></div><div class="keys">${state.items.map((it, k) => keyHTML(it, k + 1)).filter(Boolean).join('')}</div></div>` : '');
    $('#printout').innerHTML = html;
    document.title = plain(state.title).replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'Worksheet';
    document.body.classList.add('printing');
    return () => { document.body.classList.remove('printing'); $('#printout').innerHTML = ''; document.title = oldTitle; view = oldView; buildSheet(); };
  }

  /* ============================================================ events */
  function wire() {
    document.addEventListener('click', e => {
      const b = e.target.closest('button, a');
      if (!b) return;
      const card = b.closest('.card'), sec = b.closest('.act[data-uid]'), li = b.closest('#side li');
      if (b.matches('.steps button')) setView(b.dataset.view);
      else if (b.matches('.topicbtn')) setTopic(b.dataset.topic);
      else if (b.matches('.addset')) toggleSet(card.dataset.sid);
      else if (b.matches('.pickq')) toggleUnit(card.dataset.sid, +b.dataset.u);
      else if (b.matches('.go-edit')) setView('edit');
      else if (b.matches('.go-choose')) setView('choose');
      else if (b.matches('.clear-all')) {
        const old = state.items;
        state.items = []; changed();
        toast('Worksheet cleared.', 'Undo', () => { state.items = old; changed(); });
      }
      else if (b.matches('.make-pdf')) openPDF();
      else if (b.matches('.ai-all')) openAIAll();
      else if (b.matches('#settingsBtn, .open-settings')) openSettings();
      else if (b.matches('.mx')) { removeItem(li.dataset.uid); changed(); }
      else if (sec && b.matches('.ai')) openAI(itemBy(sec.dataset.uid));
      else if (sec && b.matches('.undo')) undo(sec.dataset.uid);
      else if (sec && b.matches('.dup')) {
        const it = itemBy(sec.dataset.uid), k = state.items.indexOf(it);
        state.items.splice(k + 1, 0, Object.assign(clone(it), { uid: uid(), lib: false, hist: [] }));
        changed(); toast('Copy added below. Try ✨ Rewrite on the copy for a second version.');
      }
      else if (sec && b.matches('.reset')) {
        const it = itemBy(sec.dataset.uid), orig = topicData(it.topic, it.sid);
        if (!orig) { toast('Its topic is not in the library any more, so there is nothing to reset to.'); return; }
        it.hist = (it.hist || []).concat([{ data: it.data, pick: it.pick, lib: it.lib }]).slice(-10);
        it.data = clone(orig); it.pics = {}; it.lib = true;
        if (state.items.some(o => o !== it && o.sid === it.sid && o.topic === it.topic && o.lib)) it.lib = false;
        save(); buildSide(); rerender(it.uid);
      }
      else if (sec && b.matches('.del')) { removeItem(sec.dataset.uid); changed(); }
      else if (sec && b.matches('.uncut')) {
        const it = itemBy(sec.dataset.uid), def = WS.byId[it.sid];
        const all = get(it.data, def.unit).map((_, k) => k);
        const before = it.pick;
        it.pick = (it.pick || all).filter(k => k !== +b.dataset.u);
        save(); buildSide(); rerender(it.uid);
        toast('Question taken off.', 'Undo', () => { it.pick = before; save(); buildSide(); rerender(it.uid); });
      }
      else if (sec && b.matches('.putback')) {
        const it = itemBy(sec.dataset.uid);
        delete it.pics[b.closest('.slot').dataset.slot];
        save(); rerender(it.uid);
      }
    });
    $('#side').addEventListener('click', e => {
      const li = e.target.closest('li');
      if (li && !e.target.closest('button')) jumpTo(li.dataset.uid);
    });
    $('#side').addEventListener('change', e => {
      if (e.target.id === 'optKey') { state.opts.key = e.target.checked; save(); $('#keysheet').classList.toggle('off', !state.opts.key); }
      if (e.target.id === 'optLabels') { state.opts.labels = e.target.checked; save(); buildSheet(); }
    });
    // drag to reorder the menu
    let dragUid = null;
    $('#side').addEventListener('dragstart', e => { const li = e.target.closest('li'); if (!li) return; dragUid = li.dataset.uid; li.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; });
    $('#side').addEventListener('dragend', () => { dragUid = null; $$('#side li').forEach(l => l.classList.remove('drag', 'over-top', 'over-bot')); });
    $('#side').addEventListener('dragover', e => {
      const li = e.target.closest('li'); if (!li || !dragUid) return;
      e.preventDefault();
      const r = li.getBoundingClientRect(), top = e.clientY < r.top + r.height / 2;
      $$('#side li').forEach(l => l.classList.remove('over-top', 'over-bot'));
      li.classList.add(top ? 'over-top' : 'over-bot');
    });
    $('#side').addEventListener('drop', e => {
      const li = e.target.closest('li'); if (!li || !dragUid) return;
      e.preventDefault();
      const from = state.items.findIndex(i => i.uid === dragUid);
      const [moved] = state.items.splice(from, 1);
      let to = state.items.findIndex(i => i.uid === li.dataset.uid);
      if (li.classList.contains('over-bot')) to++;
      state.items.splice(to, 0, moved);
      changed();
    });
    const sw = $('#sheetwrap');
    sw.addEventListener('input', onInput);
    sw.addEventListener('focusout', onFocusOut);
    sw.addEventListener('keydown', onKey);
    sw.addEventListener('paste', onPaste);
    sw.addEventListener('drop', e => { if (e.target.closest('.ed')) e.preventDefault(); });
    sw.addEventListener('click', e => {
      const pic = e.target.closest('#sheet .slot:not(.gone)');
      if (!pic || e.target.closest('button')) return;
      if (pic === picTarget) hidePicTool(); else showPicTool(pic);
    });
    $('#stage').addEventListener('scroll', placePicTool, { passive: true });
    window.addEventListener('resize', placePicTool);
    $('#picReplace').onclick = () => picAction('replace');
    $('#picRemove').onclick = () => picAction('remove');
    $('#picClose').onclick = hidePicTool;
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#modal').hidden = true; hidePicTool(); } });
  }
  function jumpTo(u) {
    const it = itemBy(u);
    if (!it) return;
    const el = view === 'edit' ? $(`#sheet .act[data-uid="${u}"]`) : (it.lib && it.topic === curTopic().id ? $(`#library .card[data-sid="${it.sid}"]`) : null);
    if (!el) { if (view === 'choose') { setView('edit'); jumpTo(u); } return; }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.remove('glow'); void el.offsetWidth; el.classList.add('glow');
  }

  /* ============================================================ fit to the window */
  let zoom = 1;
  function fit() {
    const st = $('#stage');
    if (!st) return;
    const paper = 8.5 * 96 + 60;                    // a Letter page plus breathing room
    zoom = Math.max(0.3, Math.min(1, (st.clientWidth - 16) / paper));
    document.documentElement.style.setProperty('--fit', zoom.toFixed(3));
  }
  WS.zoom = () => zoom;

  /* ============================================================ start */
  WS.start = async () => {
    await WS.loadTopics();
    if (WS.author && WS.writer) await WS.writer.init();      // drafts kept in this browser, and can we save to the folder?
    if (!WS.topics.length) { $('#stage').innerHTML = '<p class="err" style="padding:40px">No topics could be loaded (topics/topics.js).</p>'; return; }
    // drop items whose style no longer exists, and fill in fields added since they were saved
    // (before topics, every item was Ballet's)
    state.items = state.items.filter(it => WS.byId[it.sid]);
    state.items.forEach(it => { it.topic = it.topic || 'ballet'; it.pics = it.pics || {}; it.hist = it.hist || []; });
    if (!WS.topicById[state.topic]) state.topic = WS.topics[0].id;
    if (!state.title) state.title = curTopic().title;
    state.v = 2;
    await IMG.loadAll();
    buildSteps();
    buildLibrary();
    wire();
    fit();
    new ResizeObserver(fit).observe($('#stage'));
    const topicFirst = WS.author && WS.writer && (location.hash === '#topic' || state.view === 'topic');
    setView(topicFirst ? 'topic' : state.items.length && location.hash === '#edit' ? 'edit' : 'choose');
  };
  /* what writer.js (Step 1) uses */
  WS.app = {
    claude, schemaOf, problemsOf, settings, openSettings, toast, modal, setView, setTopic, buildLibrary, buildSide,
    curTopic, view: () => view, state: () => state, save, MODELS, RHYTHM_RULES, NOTE_RULES, YOUNG_RULES
  };
  WS.debug = { layoutPrint: () => layoutPrint(), state: () => state, setState: s => { state = Object.assign(fresh(), s); changed(); }, schemaOf, rewrite, subset, setView, setTopic, claude, problemsOf,
    itemHTML: (it, mode) => itemHTML(it, mode, 1), keyHTML: it => keyHTML(it, 1) };
})();
