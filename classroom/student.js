/* The Classroom, student side.
   Screens (the address after # keeps the place, so Back and reload work):
     #/                     the class boxes + the Filing Cabinet box
     #/c/<class>            that class's current lesson
     #/c/<class>/<item>     one thing from it, open inside the Classroom
     #/f[/<class>]          the Filing Cabinet, one drawer per class
     #/f/<class>/<lesson>[/<item>]   an older lesson, and one thing from it
     #/w[/<id>]             📁 My Work: what this computer sent, with the teacher's scores; one copy, read-only
   ?draft shows the teacher's unpublished draft from this browser (Preview as a student). */
(function () {
  'use strict';
  const C = window.Classroom, esc = C.esc;
  const root = document.getElementById('app');
  const PREVIEW = /[?&]draft\b/.test(location.search);
  let data = null, shownJson = '', openFrameKey = '';
  let chain = null;      // CHAINS: the chain on screen { key, c, run, itemBase, frames: Map id → frame or card, opened: Set, at, flip }

  const parts = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const findClass = id => data.classes.find(c => c.id === id);
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);

  function setLastClass(id) { try { localStorage.setItem(C.LAST_CLASS_KEY, id); } catch (e) { /* fine */ } }
  function lastClass() { try { return localStorage.getItem(C.LAST_CLASS_KEY); } catch (e) { return null; } }

  /* ---------- screens ---------- */
  function homeHtml() {
    const boxes = data.classes.map(c => {
      const n = c.lesson.items.length;
      const today = n ? (c.lesson.title ? `<span class="box-line">Today: <b>${esc(c.lesson.title)}</b></span>` : '<span class="box-line">Today\'s lesson is ready</span>')
                      : '<span class="box-line quiet">Nothing new yet</span>';
      return `<a class="class-box" href="#/c/${encodeURIComponent(c.id)}" style="${C.colorVars(c.color)}">
        <span class="box-name">${esc(c.name)}</span>${today}
        ${n ? `<span class="box-count">${plural(n, 'thing', 'things')}</span>` : ''}</a>`;
    }).join('');
    const cabinet = `<a class="class-box cabinet-box" href="#/f">
        <span class="cab-drawers" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="box-name">Filing Cabinet</span><span class="box-line">Older assignments to practice</span></a>`;
    // MY WORK: once something has been sent from this computer
    const mine = readWork(), fresh = mine.filter(w => w.fresh).length;
    const work = mine.length ? `<a class="class-box work-box" href="#/w">
        <span class="work-folder" aria-hidden="true">📁</span>
        <span class="box-name">My Work</span><span class="box-line">What you sent your teacher, and your scores</span>
        <span class="box-count${fresh ? ' fresh' : ''}">${fresh ? '✨ ' + plural(fresh, 'new score', 'new scores') : plural(workGroups(mine).length, 'thing sent', 'things sent')}</span></a>` : '';
    return `<header class="top"><div class="brand">🦅 Eagle View Music</div><h1>The Classroom</h1></header>
      <main class="home"><p class="lead">Tap your class</p>
        <div class="class-grid">${boxes}${cabinet}${work}</div>
        ${data.classes.length ? '' : '<p class="empty">No classes yet.</p>'}</main>`;
  }

  const appOf = it => { const link = C.parseLink(it.url); return link.ok ? link.app : { name: 'Link', emoji: '🔗', icon: null }; };
  function itemsHtml(items, hrefBase) {
    if (!items.length) return '';
    // CHAINS: things linked on the teacher page are one card, numbered in order; Open starts at the first
    return `<div class="items">${C.chainBlocks(items).map(b => {
      if (b.chain) {
        const run = items.slice(b.start, b.end + 1);
        return `<a class="item chain-item" href="${hrefBase}/${encodeURIComponent(run[0].id)}">
          <span class="chain-icons">${run.slice(0, 4).map(it => `<span class="item-icon">${C.iconHtml(appOf(it))}</span>`).join('')}</span>
          <span class="item-text"><span class="chain-label">🔗 ${run.length} together · flip between them with the ◀ ▶ arrows</span>
            <span class="chain-steps">${run.map((it, k) => `<span class="chain-step"><i>${k + 1}</i><span><span class="item-title">${esc(it.title || appOf(it).name)}</span>
              ${it.note ? `<span class="item-note">${esc(it.note)}</span>` : ''}</span></span>`).join('')}</span></span>
          <span class="item-go">Open</span></a>`;
      }
      const it = items[b.start], app = appOf(it);
      return `<a class="item" href="${hrefBase}/${encodeURIComponent(it.id)}">
        <span class="item-icon">${C.iconHtml(app)}</span>
        <span class="item-text"><span class="item-title">${esc(it.title || app.name)}</span>
          <span class="item-app">${esc(app.name)}</span>
          ${it.note ? `<span class="item-note">${esc(it.note)}</span>` : ''}</span>
        <span class="item-go">Open</span></a>`;
    }).join('')}</div>`;
  }

  const canSend = L => !!(L.sendBack && C.mailboxReady());
  function sendCardHtml(c) {
    return `<a class="item send-item" href="#/c/${encodeURIComponent(c.id)}/~send">
      <span class="item-icon">📬</span>
      <span class="item-text"><span class="item-title">Send to the Teacher</span>
        <span class="item-app">Send a message, or a link to your work</span></span>
      <span class="item-go">Send</span></a>`;
  }

  function classHtml(c) {
    const L = c.lesson, base = `#/c/${encodeURIComponent(c.id)}`;
    const body = L.items.length || canSend(L)
      ? `<div class="lesson-head"><h2>${esc(L.title || 'Today\'s lesson')}</h2><span class="lesson-date">${esc(C.niceDate(L.date, true))}</span></div>
         ${L.note ? `<p class="lesson-note">${esc(L.note)}</p>` : ''}${itemsHtml(L.items, base)}
         ${canSend(L) ? `<div class="items">${sendCardHtml(c)}</div>` : ''}`
      : `<div class="empty-card"><b>Nothing here yet.</b><br>Mr. Walby will put today's lesson here.</div>`;
    return `<header class="bar" style="${C.colorVars(c.color)}"><a class="back" href="#/">◀ All classes</a><h1>${esc(c.name)}</h1></header>
      <main class="lesson" style="${C.colorVars(c.color)}">${body}
        <a class="to-cabinet" href="#/f/${encodeURIComponent(c.id)}">Looking for something older? <b>Open the Filing Cabinet</b></a></main>`;
  }

  function cabinetHtml(c) {
    const tabs = data.classes.map(k => `<a class="drawer-tab${k === c ? ' on' : ''}" href="#/f/${encodeURIComponent(k.id)}" style="${C.colorVars(k.color)}">${esc(k.name)}</a>`).join('');
    /* FILED ONE AT A TIME (2026-12-06, the user: "allow individual class assignments to be saved … one thing among
       many"): an entry that is one thing (or one chain) is a row with its icon, title, date and the lesson it came
       from, and opens the thing straight away (◀ Filing Cabinet comes back here). A whole lesson filed before is
       still a folder. */
    const folders = c ? c.cabinet.map(L => {
      if (C.isThing(L)) {
        const run = L.items, chained = run.length > 1, app = appOf(run[0]);
        const icons = chained ? `<span class="chain-icons">${run.slice(0, 4).map(it => `<span class="item-icon">${C.iconHtml(appOf(it))}</span>`).join('')}</span>`
                              : `<span class="item-icon">${C.iconHtml(app)}</span>`;
        const sub = [C.niceDate(L.date), chained ? `🔗 ${run.length} together` : app.name, L.from].filter(Boolean).join(' · ');
        return `<a class="folder cab-thing" href="#/f/${encodeURIComponent(c.id)}/${encodeURIComponent(L.id)}/${encodeURIComponent(run[0].id)}" style="${C.colorVars(c.color)}">
          ${icons}<span class="cab-thing-text"><span class="cab-thing-sub">${esc(sub)}</span>
            <span class="folder-title">${esc(run.map(it => it.title || appOf(it).name).join(' · '))}</span></span>
          <span class="item-go">Open</span></a>`;
      }
      const apps = [...new Set(L.items.map(it => { const p = C.parseLink(it.url); return p.ok ? p.app.emoji : '🔗'; }))].join(' ');
      return `<a class="folder" href="#/f/${encodeURIComponent(c.id)}/${encodeURIComponent(L.id)}" style="${C.colorVars(c.color)}">
        <span class="folder-date">${esc(C.niceDate(L.date))}</span>
        <span class="folder-title">${esc(L.title || 'Lesson')}</span>
        <span class="folder-apps">${apps}</span></a>`;
    }).join('') : '';
    return `<header class="bar cab-bar"><a class="back" href="#/">◀ All classes</a><h1>Filing Cabinet</h1></header>
      <main class="cabinet"><nav class="drawer-tabs" aria-label="Classes">${tabs}</nav>
        <div class="drawer"${c ? ` style="${C.colorVars(c.color)}"` : ''}>
          ${folders || `<p class="empty">${c ? 'This drawer is empty for now.' : 'No classes yet.'}</p>`}</div></main>`;
  }

  function oldLessonHtml(c, L) {
    const base = `#/f/${encodeURIComponent(c.id)}/${encodeURIComponent(L.id)}`;
    return `<header class="bar" style="${C.colorVars(c.color)}"><a class="back" href="#/f/${encodeURIComponent(c.id)}">◀ Filing Cabinet</a><h1>${esc(c.name)}</h1></header>
      <main class="lesson" style="${C.colorVars(c.color)}">
        <p class="from-cabinet">From the Filing Cabinet</p>
        <div class="lesson-head"><h2>${esc(L.title || 'Lesson')}</h2><span class="lesson-date">${esc(C.niceDate(L.date, true))}</span></div>
        ${L.note ? `<p class="lesson-note">${esc(L.note)}</p>` : ''}
        ${itemsHtml(L.items, base) || '<p class="empty">This folder is empty.</p>'}</main>`;
  }

  // One thing, open inside the Classroom. The frame is kept when the screen is drawn again for the same thing.
  // sendable: the lesson lets students send work back → "Send to the Teacher" at the top right.
  // Every thing open in the frame has ↺ Clear All beside it (2026-12-01): back the way the teacher sent it.
  // (The ↗ "open in its own tab" button was taken out 2026-11-23, the user's ask: students stay in the Classroom.)
  // itemBase: the address its things are under (+ '/<id>'), when not backHref (a filed thing: Back goes to the drawer)
  function showPlayer(c, L, it, backHref, backLabel, sendable, itemBase) {
    const run = C.chainAround(L.items, it);
    if (run) { showChain(c, run, it, backHref, backLabel, sendable, itemBase || backHref); return; }
    const link = C.parseLink(it.url);
    const app = link.ok ? link.app : { name: 'Link', emoji: '🔗', icon: null };
    const key = backHref + '|' + it.id + '|' + it.url + '|' + !!sendable;
    if (key === openFrameKey && root.querySelector('.player')) return;
    openFrameKey = key;
    chain = null; gate = null; solo = null;
    const title = esc(it.title || app.name);
    const framed = link.ok && link.framePath;
    const bar = `<div class="player-bar" style="${C.colorVars(c.color)}"><a class="back" href="${backHref}">◀ ${esc(backLabel)}</a>
      <span class="player-title"><span class="player-icon">${C.iconHtml(app)}</span>${title}</span>
      ${framed ? '<button class="clear-btn" type="button"' + (link.app.name === 'Melody Reader' ? ' hidden' : '') + ' title="Put it back the way your teacher sent it">↺ <span class="clear-word">Clear All</span><span class="clear-short">Clear</span></button>' : ''}
      ${framed ? STATS_BTN : ''}
      ${framed ? `<button class="send-btn" type="button" data-sendable="${sendable ? 1 : 0}"${sendable ? '' : ' hidden'}>📬 <span class="send-word">Send to the Teacher</span><span class="send-short">Send</span></button>` : ''}</div>`;
    if (framed) {
      root.innerHTML = `<div class="player">${bar}
        ${it.note ? `<div class="player-note">${esc(it.note)}</div>` : ''}
        <iframe class="player-frame" title="${title}" src="${esc(link.framePath)}"
          allow="autoplay; fullscreen; microphone; camera; midi; clipboard-read; clipboard-write"></iframe></div>`;
      focusOnLoad(root.querySelector('.player-frame'));
      // the frame is looked up at the press: Clear All may have put a fresh one in its place
      const sendBtn = root.querySelector('.send-btn');
      if (sendBtn) sendBtn.addEventListener('click', () => {
        if (!sendAllowed(sendBtn)) return;
        if (gated()) openSwitchSendDialog(c); else openSendDialog(c, it, root.querySelector('.player-frame'));
      });
      root.querySelector('.clear-btn').addEventListener('click', () => openClearDialog(c, it, link));
      root.querySelector('.stats-btn').addEventListener('click', () => { if (gated()) openBookDialog(c); else openStatsDialog(c, root.querySelector('.player-frame')); });
      solo = it;
      setupSwitch(c, [it], it.id);                   // THE SEND SWITCH: a Melody Reader assignment waits for it
      watchStats();
    } else {
      root.innerHTML = `<div class="player">${bar}<main class="lesson"><div class="empty-card">
        ${link.ok ? `<b>This one opens in its own tab.</b><br><a class="big-btn" href="${esc(link.url)}" target="_blank" rel="noopener">Open ${title}</a>`
                  : '<b>This link doesn\'t work.</b><br>Tell Mr. Walby.'}</div></main></div>`;
    }
    document.title = (it.title || app.name) + ' · The Classroom';
  }
  function focusOnLoad(frame) {
    frame.addEventListener('load', () => { try { frame.contentWindow.focus(); } catch (e) { /* fine */ } });
  }

  /* ---------- CHAINS (2026-12-06, the user: "they would be working on one activity, and then could press a left or
     right arrow at the far centers of the window, and it would flip straight into the other activity. This way, they
     could flip back and forth with ease") ----------
     A thing chained to others opens as the chain: the bar says which one is showing (and numbered dots, 1 2 3, go
     straight to one), and the arrows at the middle of the left and right edges flip to the one before / after
     (chain.js). Each thing gets its own frame the first time it is shown, and KEEPS it: flipping back is instant and
     finds the work as it was left (a shared song's changes live only in its open page). One flipped away from goes
     quiet (chain.js soundHush). The address follows the one showing without a step in the history, so a reload comes
     back to it and Back still goes to the lesson. Send to the Teacher sends the whole chain as one; ↺ Clear All puts
     back the one showing. */
  const chainItem = () => chain && chain.run.find(x => x.id === chain.at);
  const chainFrame = () => { const el = chain && chain.frames.get(chain.at); return el && el.tagName === 'IFRAME' ? el : null; };
  function showChain(c, run, it, backHref, backLabel, sendable, itemBase) {
    const key = 'chain|' + backHref + '|' + run.map(x => [x.id, x.url, x.title, x.note].join(' ')).join('|') + '|' + !!sendable;
    if (key === openFrameKey && chain && root.querySelector('.chain-player')) { flipTo(it.id); return; }
    openFrameKey = key;
    root.innerHTML = `<div class="player chain-player" style="${C.colorVars(c.color)}">
      <div class="player-bar"><a class="back" href="${backHref}">◀ ${esc(backLabel)}</a>
        <span class="player-title"><span class="player-icon"></span><span class="chain-now"></span></span>
        <span class="chain-dots" role="group" aria-label="The activities in this chain" hidden></span>
        <button class="clear-btn" type="button" aria-label="Clear All" title="Put the one showing back the way your teacher sent it">↺ <span class="clear-word">Clear All</span><span class="clear-short">Clear</span></button>
        ${STATS_BTN}
        <button class="send-btn" type="button" title="Sends all ${run.length} together" data-sendable="${sendable ? 1 : 0}"${sendable ? '' : ' hidden'}>📬 <span class="send-word">Send to the Teacher</span><span class="send-short">Send</span></button></div>
      <div class="player-note" hidden></div>
      <div class="chain-stage"></div></div>`;
    chain = { key, c, run, itemBase, frames: new Map(), opened: new Set(), at: null };
    chain.flip = C.flipControls({ stage: root.querySelector('.chain-stage'), dots: root.querySelector('.chain-dots'), n: run.length,
      label: i => run[i].title || appOf(run[i]).name, go: i => goTo(run[i].id) });
    root.querySelector('.clear-btn').addEventListener('click', () => {
      const now = chainItem();
      if (now) openClearDialog(c, now, C.parseLink(now.url));
    });
    const sendBtn = root.querySelector('.send-btn');
    if (sendBtn) sendBtn.addEventListener('click', () => {
      if (!sendAllowed(sendBtn)) return;
      if (gated()) openSwitchSendDialog(c); else openChainSendDialog(c);
    });
    root.querySelector('.stats-btn').addEventListener('click', () => { if (gated()) openBookDialog(c); else openStatsDialog(c, chainFrame()); });
    solo = null;
    setupSwitch(c, run, run[0].chain || it.id);    // THE SEND SWITCH: one for the chain, if it has a Melody Reader assignment
    flipTo(it.id);
    watchStats();
  }
  // an arrow or a dot
  function goTo(id) {
    if (!chain) return;
    history.replaceState(null, '', chain.itemBase + '/' + encodeURIComponent(id));
    flipTo(id);
  }
  function flipTo(id) {
    const i = chain.run.findIndex(x => x.id === id);
    if (i < 0 || chain.at === id) return;
    const old = chain.frames.get(chain.at);
    if (old) {
      if (old.tagName === 'IFRAME') C.soundHush.hush(old);
      old.classList.add('off'); old.inert = true;
    }
    chain.at = id;
    chain.opened.add(id);
    const it = chain.run[i], link = C.parseLink(it.url), app = appOf(it);
    let el = chain.frames.get(id);
    if (el) {
      el.classList.remove('off'); el.inert = false;
      if (el.tagName === 'IFRAME') C.soundHush.wake(el);
    } else el = makeChainFrame(it);
    // the bar and the note strip: the one showing
    root.querySelector('.chain-player .player-icon').innerHTML = C.iconHtml(app);
    root.querySelector('.chain-now').textContent = it.title || app.name;
    const note = root.querySelector('.chain-player .player-note');
    note.textContent = it.note || '';
    note.hidden = !it.note;
    root.querySelector('.chain-player .clear-btn').hidden = !(link.ok && link.framePath);
    chain.flip.draw(i);
    document.title = (it.title || app.name) + ' · The Classroom';
    if (el.tagName === 'IFRAME') try { el.contentWindow.focus(); } catch (e) { /* fine */ }
    drawBar();                                       // its buttons at once (no ↺ on a Melody Reader song)
  }
  // its frame (or, for a link that opens in its own tab, a card), the first time it is shown; hidden: made only to
  // pack its work for Send (one the student never flipped to)
  function makeChainFrame(it, hidden) {
    const link = C.parseLink(it.url), stage = root.querySelector('.chain-stage');
    let el;
    if (link.ok && link.framePath) {
      el = document.createElement('iframe');
      el.className = 'player-frame';
      el.title = it.title || link.app.name;
      el.allow = 'autoplay; fullscreen; microphone; camera; midi; clipboard-read; clipboard-write';
      el.src = link.framePath;
      wireChainFrame(el, it.id);
    } else {
      el = document.createElement('div');
      el.className = 'chain-card';
      el.innerHTML = `<div class="empty-card">${link.ok
        ? `<b>This one opens in its own tab.</b><br><a class="big-btn" href="${esc(link.url)}" target="_blank" rel="noopener">Open ${esc(it.title || link.app.name)}</a>`
        : '<b>This link doesn\'t work.</b><br>Tell Mr. Walby.'}</div>`;
    }
    if (hidden) { el.classList.add('off'); el.inert = true; }
    stage.insertBefore(el, stage.querySelector('.flip'));
    chain.frames.set(it.id, el);
    return el;
  }
  function wireChainFrame(frame, id) {
    frame.addEventListener('load', () => {
      frame.__loadedAt = Date.now();          // Send waits a moment after this for its work (readyPacker)
      C.soundHush.hook(frame);
      if (chain && chain.at === id && chain.frames.get(id) === frame) try { frame.contentWindow.focus(); } catch (e) { /* fine */ }
    });
  }

  /* ---------- 📊 STATS (2026-12-07, Melody Reader's assignments: Melody Reader Design/CLASSROOM-STATS.md) ----------
     A Melody Reader link set up for students carries a TABLE: one row per play-through, the teacher's goal row on top.
     While one is open here, the bar has 📊 Check my stats with the first count as it grows ("3 of 5"; green when every
     count is met), and Send becomes Send my stats — on by itself, whether or not the lesson lets students send work
     back. Check my stats shows the table the teacher will see (stats.js); Send packs it into a #stats= link. The bar
     looks at the app in the frame once a second (same site, so it can): a reload, Clear All, a chain's flip, all
     just show up. */
  const STATS_BTN = '<button class="stats-btn" type="button" hidden title="Your stats: every play-through">📊 <span class="stats-word">Check my stats</span><span class="stats-short">Stats</span><span class="stats-cnt" hidden></span></button>';
  function melodyReaderIn(frame) {
    try {
      const w = frame && frame.contentWindow, R = w && w.MelodyReaderWork;
      return R && R.version >= 1 && typeof R.card === 'function' && R.assignment && R.assignment() ? R : null;
    } catch (e) { return null; }
  }
  let statsTimer = 0;
  function watchStats() {
    clearInterval(statsTimer);
    const tick = () => { if (!drawBar()) clearInterval(statsTimer); };
    tick();
    statsTimer = setInterval(tick, 1000);
  }
  /* the bar's buttons for what is showing — every second, and at once when the switch answers or the chain flips.
     false = no player on screen (the timer stops) */
  function drawBar() {
    const bar = root.querySelector('.player-bar'), btn = bar && bar.querySelector('.stats-btn');
    if (!btn) return false;
    const send = bar.querySelector('.send-btn'), clear = bar.querySelector('.clear-btn'), cnt = btn.querySelector('.stats-cnt');
    const now = chain ? chainItem() : solo, g = gated();
    // ↺ Clear All: never on a Melody Reader assignment (CLASSROOM-BOARDS.md §2) — the other apps of a chain keep it
    if (clear) clear.hidden = !(now && framedLink(now)) || isSwitchPart(now);
    let words = '', done = false;
    if (g) {
      // THE SEND SWITCH's lessons: 📊 always (a chain counts its songs played), 📬 always, greyed while closed
      btn.hidden = false;
      if (chain) {
        const n = g.mr.filter(it => C.mrPlays(g.ids.get(it.id)) > 0).length;
        words = `${n} of ${plural(g.mr.length, 'song', 'songs')}`; done = n === g.mr.length;
      } else {
        let sum = null;
        try { const api = melodyReaderIn(currentFrame()); sum = api && api.summary(); } catch (e) { /* not ready */ }
        words = sum && sum.want ? `${sum.got} of ${sum.want}` : ''; done = !!(sum && sum.done);
      }
      if (send) {
        const shut = !(g.open && g.reach);
        send.hidden = false;
        send.classList.toggle('shut', shut);
        send.setAttribute('aria-disabled', shut ? 'true' : 'false');
        send.title = shut ? switchWords(g) : chain ? `Sends all ${chain.run.length} together` : '';
      }
    } else {
      // everything else, as before: 📊 for a Melody Reader table in the frame; 📬 as the lesson says (held back
      // while a Melody Reader link is still being read: it may be a switch's)
      const api = melodyReaderIn(currentFrame());
      btn.hidden = !api;
      if (send) {
        send.classList.remove('shut'); send.removeAttribute('aria-disabled');
        send.hidden = (send.dataset.sendable !== '1' && !api) || switchPending();
      }
      if (api) {
        let sum = null;
        try { sum = api.summary(); } catch (e) { /* not ready */ }
        words = sum && sum.want ? `${sum.got} of ${sum.want}` : ''; done = !!(sum && sum.done);
      }
    }
    if (cnt.textContent !== words) cnt.textContent = words;
    cnt.hidden = !words;
    btn.classList.toggle('done', done);
    return true;
  }

  /* ---------- THE SEND SWITCH (2026-12-09, Melody Reader Design/CLASSROOM-BOARDS.md §4–5; the user: "I want it to
     be greyed out until I'm ready- and then open for them to send … The only thing I want to control is when they
     can send") ----------
     A Melody Reader ASSIGNMENT on screen — alone, or anywhere in a chain — waits for the teacher's switch: one per
     class per chain (or per single thing), kept by the mailbox (GET /gate; the Inbox's Boards flip it). Until it is
     open, 📬 Send to the Teacher is greyed, and tapping it says why; nothing else is ever locked (the arrows, the
     dots, 📊, playing). The page asks every 30 seconds while it is in view, and again when it comes back into view.
     A send names its switch (`gate`), and the mailbox turns it away while the switch is closed. No ↺ Clear All on
     the Melody Reader songs. 📊 Check my stats shows every song on one page (stats.js C.statsBookHtml), the page the
     teacher gets; the send box lists them; the whole chain goes as one message, as before. */
  let gate = null;     // { classId, id, run, ready, mr: [items], ids: Map item id → assignment id, open, reach }
  let solo = null;     // the single thing on screen (not a chain)
  const gated = () => (gate && gate.ready && gate.mr.length ? gate : null);
  const framedLink = it => { const l = C.parseLink(it.url); return !!(l.ok && l.framePath); };
  const isMelodyReaderLink = it => { const l = C.parseLink(it.url); return l.ok && l.app.name === 'Melody Reader'; };
  // a Melody Reader song of the switch's (before its links are read: any Melody Reader link, so no button flashes)
  const isSwitchPart = it => !!(gate && it && (gate.ready ? gate.mr.includes(it) : isMelodyReaderLink(it)));
  const switchPending = () => !!(gate && !gate.ready && gate.run.some(isMelodyReaderLink));
  const switchWords = g => (g.reach ? 'Your teacher will turn this on when it’s time to send.'
    : 'Can’t reach the mailbox right now. If it stays grey, tell your teacher.');
  async function setupSwitch(c, run, id) {
    const mine = gate = { classId: c.id, id, run, ready: false, mr: [], ids: new Map(), open: null, reach: true };
    const found = await Promise.all(run.map(it => C.mrAssignment(it.url)));
    if (gate !== mine) return;
    run.forEach((it, k) => { if (found[k]) { mine.mr.push(it); mine.ids.set(it.id, found[k].id); } });
    mine.ready = true;
    drawBar();
    checkSwitch();
  }
  async function checkSwitch() {
    const g = gated();
    if (!g || !root.querySelector('.player-bar .stats-btn')) return;
    const r = await C.mailbox('/gate?c=' + encodeURIComponent(g.classId) + '&g=' + encodeURIComponent(g.id), { timeout: 10000 });
    if (gate !== g) return;
    g.reach = r.ok;
    if (r.ok) g.open = r.body.open === true;
    drawBar();
  }
  setInterval(() => { if (document.visibilityState === 'visible') checkSwitch(); }, 30000);
  // a tap on the greyed button: why, under it
  function sendTip(btn, text) {
    let tip = document.querySelector('.send-tip');
    if (!tip) { tip = document.createElement('div'); tip.className = 'send-tip'; tip.setAttribute('role', 'status'); document.body.appendChild(tip); }
    tip.textContent = text;
    const r = btn.getBoundingClientRect();
    tip.style.top = Math.round(r.bottom + 8) + 'px';
    tip.style.right = Math.round(Math.max(8, window.innerWidth - r.right)) + 'px';
    tip.classList.add('on');
    clearTimeout(sendTip.t);
    sendTip.t = setTimeout(() => tip.classList.remove('on'), 3500);
  }
  // Send pressed: false = held back (the switch is closed, or its links are still being read)
  function sendAllowed(btn) {
    const g = gated();
    if (g && !(g.open && g.reach)) { sendTip(btn, switchWords(g)); checkSwitch(); return false; }
    return !switchPending();
  }
  // a dialog that also closes on a click outside it (its backdrop)
  function closeOnOutside(dlg, close) {
    dlg.addEventListener('click', e => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
    });
  }
  // a Melody Reader in a frame of what is on screen, ready (a chain with none open yet opens its first song out of
  // sight) → its MelodyReaderWork, or null after 15 s
  async function melodyReaderReady(g) {
    const frames = chain ? [...chain.frames.values()] : [currentFrame()];
    for (const f of frames) { const api = f && f.tagName === 'IFRAME' && melodyReaderIn(f); if (api) return api; }
    let f = chain ? g.mr.map(it => chain.frames.get(it.id)).find(x => x && x.tagName === 'IFRAME') : currentFrame();
    if (!f && chain) f = makeChainFrame(g.mr[0], true);
    for (let k = 0; f && k < 150; k++) { const api = melodyReaderIn(f); if (api) return api; await sleep(100); }
    return null;
  }
  /* every Melody Reader song of the switch, as it is on this computer now: [{ n (place in the chain), title, card
     (cleaned, to draw), raw (the card as Melody Reader made it, to send), it }] — through ONE Melody Reader
     (MelodyReaderWork.cardForLink reads any of its assignment links), so no song has to be opened. null: none can */
  async function switchSongs(g) {
    const api = await melodyReaderReady(g);
    if (!api || typeof api.cardForLink !== 'function') return null;
    return Promise.all(g.mr.map(async it => {
      const link = C.parseLink(it.url);
      let raw = null;
      try { raw = await api.cardForLink(new URL(link.framePath, location.href).href); } catch (e) { /* none */ }
      const card = raw ? C.cleanStats(raw) : null;
      return { n: (chain ? chain.run.indexOf(it) : 0) + 1, title: it.title || (card && card.title) || 'Song', card, raw, it };
    }));
  }

  // what the numbers are (under 📊 Check my stats; THE STATS SHEET, stats.js)
  const STATS_HOW = `<p class="stats-how">Each time you play a song all the way through (first slide to last, without skipping), that is a new run.
    🏆 is your best run. <b>On time</b>: how many notes landed right in the rhythm. <b>Steady beat</b>: how many notes kept your own beat steady.</p>`;
  /* 📊 Check my stats, for a switch's lesson: every song on one page, the page the teacher gets. No buttons:
     ✕, Esc or a click outside closes it. */
  async function openBookDialog(c) {
    const g = gated();
    if (!g) return;
    const old = document.querySelector('dialog.stats-dialog');
    if (old) old.remove();
    const dlg = document.createElement('dialog');
    dlg.className = 't-dialog stats-dialog book-dialog';
    dlg.style.cssText = C.colorVars(c.color);
    dlg.innerHTML = `<div class="stats-head"><h2>📊 My stats</h2><span class="stats-of"></span>
        <button class="dlg-x" type="button" aria-label="Close" title="Close">✕</button></div>
      <div class="book-body"><p class="sb-wait">Getting your songs ready…</p></div>`;
    document.body.appendChild(dlg);
    const close = () => { dlg.close(); dlg.remove(); try { currentFrame().contentWindow.focus(); } catch (e) { /* fine */ } };
    dlg.querySelector('.dlg-x').addEventListener('click', close);
    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    closeOnOutside(dlg, close);
    dlg.showModal();
    dlg.querySelector('.dlg-x').focus();
    const songs = await switchSongs(g), body = dlg.querySelector('.book-body');
    if (!dlg.isConnected) return;
    if (!songs) { body.innerHTML = '<p class="sb-wait">Your songs couldn’t be read. Reload the page, then try again.</p>'; return; }
    const n = C.statsPlayed(songs);
    dlg.querySelector('.stats-of').textContent = songs.length > 1 ? `${n} of ${plural(songs.length, 'song', 'songs')} played`
      : (songs[0].card ? songs[0].card.title : songs[0].title);
    body.innerHTML = C.statsBookHtml(songs, { now: songs.length > 1 ? g.mr.indexOf(chain ? chainItem() : solo) : -1 }) + STATS_HOW;
    C.wireStatsBook(body);
  }

  /* 📬 Send to the Teacher, for a switch's lesson (only while it is open): the send box lists every song with its best
     and its play-throughs (others in a mixed chain: their title), then the name and the message. The whole page goes
     as ONE message — a chain as before (each song's table a part of it), a single song as its table — with `gate`. */
  async function openSwitchSendDialog(c) {
    const g = gated();
    if (!g) return;
    const run = chain ? chain.run : [solo];
    // the others in a chain that keep work, never flipped to: opened out of sight now, so their saved work goes too
    if (chain) run.forEach(it => {
      const link = C.parseLink(it.url);
      if (!g.mr.includes(it) && !chain.frames.has(it.id) && link.ok && link.framePath && WORK_APPS.includes(link.app.name)) makeChainFrame(it, true);
    });
    const old = document.querySelector('dialog.send-dialog');
    if (old) old.remove();
    const dlg = document.createElement('dialog');
    dlg.className = 't-dialog send-dialog';
    dlg.style.cssText = C.colorVars(c.color);
    dlg.innerHTML = `<form novalidate>
      <h2>📬 Send to the Teacher</h2>
      <div class="send-what">${chain ? `🔗 All ${run.length} go together, as one:` : '📊 Your table goes with it:'}
        <div class="sb-list"><p class="sb-wait">Getting your songs ready…</p></div></div>
      <label>Your first name<input class="field" name="name" maxlength="40" autocomplete="given-name" value="${esc(savedName())}"></label>
      <label>Anything to add? <span class="optional">(you don't have to)</span><textarea class="field" name="message" rows="2" maxlength="2000"></textarea></label>
      <p class="send-msg" role="status"></p>
      <div class="row"><button class="btn" type="button" data-cancel>Cancel</button><button class="btn primary" type="submit" disabled>📬 Send</button></div>
    </form>`;
    document.body.appendChild(dlg);
    const form = dlg.querySelector('form'), msg = dlg.querySelector('.send-msg'), btn = form.querySelector('[type=submit]');
    const close = () => { dlg.close(); dlg.remove(); try { currentFrame().contentWindow.focus(); } catch (e) { /* fine */ } };
    const fail = text => { btn.disabled = false; btn.textContent = '📬 Try again'; msg.className = 'send-msg bad'; msg.textContent = text; };
    dlg.querySelector('[data-cancel]').addEventListener('click', close);
    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dlg.showModal();
    (form.name.value ? form.message : form.name).focus();
    form.addEventListener('submit', e => e.preventDefault());    // (Enter before the songs are read does nothing)
    const listOf = songs => run.map((it, k) => {
      const s = songs.find(x => x.it === it);
      return s || { n: k + 1, title: it.title || appOf(it).name, emoji: appOf(it).emoji };
    });
    const first = await switchSongs(g);
    if (!dlg.isConnected) return;
    if (!first) { dlg.querySelector('.sb-list').innerHTML = ''; fail('Your songs couldn’t be read. Reload the page, then try again.'); btn.disabled = true; return; }
    dlg.querySelector('.sb-list').innerHTML = C.statsSongsHtml(listOf(first));
    btn.disabled = false;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const name = form.name.value.trim(), message = form.message.value.trim();
      msg.className = 'send-msg';
      if (!name) { msg.textContent = 'Type your first name.'; form.name.focus(); return; }
      try { localStorage.setItem(C.NAME_KEY, name); } catch (err) { /* fine */ }
      btn.disabled = true; btn.textContent = 'Packing up…'; msg.textContent = '';
      const songs = await switchSongs(g);            // as it is now: a play-through since the box opened goes too
      if (!songs) { fail('Your songs couldn’t be packed up. Reload the page, then try again.'); return; }
      // the songs' tables (music links left out if it ever came out too big: the tables and scores always go)
      const pack = async withMusic => {
        const parts = [];
        for (const it of run) {
          const app = appOf(it), title = it.title || app.name, s = songs.find(x => x.it === it);
          if (s) {
            const raw = s.raw ? Object.assign({}, s.raw, withMusic ? {} : { link: '' }) : null;
            parts.push({ title, app: app.name, kind: raw ? 'work' : 'none', link: raw ? await C.statsLink(raw) : '', item: raw ? raw.title || title : '' });
            continue;
          }
          const part = { title, app: app.name, kind: chain && chain.opened.has(it.id) ? 'done' : 'none', link: '' };
          const el = chain && chain.frames.get(it.id);
          if (el && el.tagName === 'IFRAME' && WORK_APPS.includes(app.name)) {
            const packer = await readyPacker(el);
            if (packer) {
              const work = await packer(name);
              Object.assign(part, { kind: 'work', link: work.link, item: work.item });
            }
          }
          parts.push(part);
        }
        return parts;
      };
      let parts, link;
      try {
        for (const withMusic of [true, false]) {
          parts = await pack(withMusic);
          link = chain ? await C.chainLink({ v: 1, kind: 'chain', title: parts.map(p => p.title).join(' · '), parts }) : parts[0].link;
          if (link.length <= 59000) break;
        }
      } catch (err) { fail('Your work couldn’t be packed up. Try again, or tell your teacher.'); return; }
      if (link.length > 59000) { fail('That is too much to send at once. Tell your teacher.'); return; }
      const one = !chain && songs[0], item = chain ? parts.map(p => p.title).join(' · ')
        : (one.title + (one.card ? ' · 📊 ' + C.statsWords(one.card) : '')).slice(0, 120);
      btn.textContent = 'Sending…';
      const body = { classId: c.id, className: c.name, lesson: c.lesson.title || C.niceDate(c.lesson.date), item: item.slice(0, 120),
        name, message, kind: 'work', link, ticket: newTicket(), device: deviceId(), gate: g.id };
      const r = await C.mailbox('/send', { method: 'POST', body });
      if (r.ok) {
        keepCopy(body, r);
        form.innerHTML = `<h2>Sent! ✓</h2><p>Your teacher has your scores, ${esc(name)}. If you beat a score, you can send again.
          A copy is in <b>📁 My Work</b>.</p>
          <div class="row"><button class="btn primary" type="button" data-cancel>OK</button></div>`;
        form.querySelector('[data-cancel]').addEventListener('click', close);
        form.querySelector('[data-cancel]').focus();
        return;
      }
      if (r.body && r.body.closed && gate === g) { g.open = false; drawBar(); }      // closed since the box opened
      fail(r.blocked
        ? 'Couldn\'t reach the mailbox. The school network may be blocking it. Tell your teacher: "the mailbox didn\'t work."'
        : (r.body.error || 'The mailbox had a problem. Try again.'));
    });
  }
  function openStatsDialog(c, frame) {
    const api = melodyReaderIn(frame);
    let card = null;
    try { card = api && C.cleanStats(api.card()); } catch (e) { /* below */ }
    if (!card) { flash('Your table isn’t ready yet: try again in a moment'); return; }
    const send = root.querySelector('.player-bar .send-btn');
    const old = document.querySelector('dialog.stats-dialog');
    if (old) old.remove();
    const dlg = document.createElement('dialog');
    dlg.className = 't-dialog stats-dialog';
    dlg.style.cssText = C.colorVars(c.color);
    dlg.innerHTML = `<div class="stats-head"><h2>📊 My stats</h2><span class="stats-of">${esc(card.title)}</span></div>
      ${C.statsHtml(card)}${STATS_HOW}
      <div class="row"><button class="btn" type="button" data-cancel>Keep practising</button>
        ${send && !send.hidden ? '<button class="btn primary" type="button" data-send>📬 Send my stats</button>' : ''}</div>`;
    document.body.appendChild(dlg);
    const close = () => { dlg.close(); dlg.remove(); try { frame.contentWindow.focus(); } catch (e) { /* fine */ } };
    dlg.querySelector('[data-cancel]').addEventListener('click', close);
    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    const go = dlg.querySelector('[data-send]');
    if (go) go.addEventListener('click', () => { close(); send.click(); });
    dlg.showModal();
    dlg.querySelector('[data-cancel]').focus();
  }

  /* ---------- Clear All (2026-12-01, the user: "a Clear All button that reverts the work to what the teacher
     sent out … when I show the kids how to do something and I change it … I need to change it back. If a kid goes
     crazy and messes it all up, they need a way to return to the original version of what was assigned") ----------
     The apps keep a lesson's work on the computer (a student who comes back finds yesterday's work), and keep the
     teacher's untouched copy beside it: Clear All puts every exercise of the lesson back from that copy, the one
     on screen too (Rhythm Poetry: RhythmPoetryWork.startOver, Ostinato Builder: OstinatoBuilderWork.startOver,
     Song Writer: its own Start again, SW.lessons.restoreSong, for each exercise). Anything else (a shared song,
     which is never saved over; an app that keeps no work) opens the teacher's link again in a fresh frame. */
  function startOverIn(frame) {
    let w = null;
    try { w = frame && frame.contentWindow; } catch (e) { return false; }
    if (!w) return false;
    try {
      const MR = w.MelodyReaderWork && w.MelodyReaderWork.assignment && w.MelodyReaderWork.assignment() ? w.MelodyReaderWork : null;
      const A = MR || w.MusicStandWork || w.RhythmPoetryWork || w.OstinatoBuilderWork || w.VirtualChordophoneWork;
      if (A && typeof A.startOver === 'function') { const r = A.startOver(); return !!(r && r.ok); }
      const L = w.SW && w.SW.lessons;
      const meta = L && typeof L.meta === 'function' && L.meta();
      if (meta && Array.isArray(meta.songIds) && typeof L.restoreSong === 'function' && !(L.isPreviewing && L.isPreviewing())) {
        return meta.songIds.slice().filter(id => L.restoreSong(id)).length > 0;
      }
    } catch (e) { console.error('Clear All:', e); }
    return false;
  }
  // the frame on screen (in a chain: the one showing)
  const currentFrame = () => (chain ? chainFrame() : root.querySelector('.player-frame'));
  function freshFrame(src) {
    const old = currentFrame();
    if (!old) return;
    const fresh = old.cloneNode(false);
    fresh.src = src;
    if (chain) { C.soundHush.hush(old); wireChainFrame(fresh, chain.at); chain.frames.set(chain.at, fresh); }
    else focusOnLoad(fresh);
    old.replaceWith(fresh);
  }
  function openClearDialog(c, it, link) {
    const thing = it.title || link.app.name;
    const old = document.querySelector('dialog.clear-dialog');
    if (old) old.remove();
    const dlg = document.createElement('dialog');
    dlg.className = 't-dialog clear-dialog';
    dlg.style.cssText = C.colorVars(c.color);
    dlg.innerHTML = `<form method="dialog">
      <h2>↺ Clear All?</h2>
      <p><b>“${esc(thing)}”</b> goes back to the way your teacher sent it. ${melodyReaderIn(currentFrame()) ? 'Your table keeps every play-through.' : 'Everything you changed in it will be gone.'}</p>
      <div class="row"><button class="btn" type="button" data-cancel>Cancel</button><button class="btn warn" type="submit">↺ Clear All</button></div>
    </form>`;
    document.body.appendChild(dlg);
    const close = () => { dlg.close(); dlg.remove(); try { currentFrame().contentWindow.focus(); } catch (e) { /* fine */ } };
    dlg.querySelector('[data-cancel]').addEventListener('click', close);
    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dlg.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      const frame = currentFrame();
      if (!startOverIn(frame)) freshFrame(link.framePath);
      close();
      flash('↺ Back to the way your teacher sent it');
    });
    dlg.showModal();
    dlg.querySelector('[data-cancel]').focus();     // Enter on a stray press must not clear anything
  }
  function flash(text) {
    let t = document.querySelector('.cl-toast');
    if (!t) { t = document.createElement('div'); t.className = 'cl-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = text;
    t.classList.add('on');
    clearTimeout(flash.timer);
    flash.timer = setTimeout(() => t.classList.remove('on'), 2800);
  }

  /* ---------- Send to the Teacher, from the app bar ----------
     In Song Writer the student's song goes with it: a #work= link (Song Writer's own "returned work" link — it reads
     it and asks the teacher "open as they had it" or "add to my library as Song — Name"), built here from the
     Song Writer in the frame (same site, so the Classroom can read it).
     In Rhythm Poetry the rhythm or poem on screen goes with it: Rhythm Poetry's own #song= link, made by the app
     (window.RhythmPoetryWork, added 2026-11-29): the teacher opens it as a read-only shared song, "Exercise — Name".
     In Ostinato Builder the ostinato on screen goes with it the same way (window.OstinatoBuilderWork.link,
     2026-12-01): an #song= link the Inbox opens in its classroom view.
     Any other app sends a check-in ("did it"). */
  function workApiIn(frame, name) {
    try { const w = frame.contentWindow, R = w && w[name]; return R && R.version >= 1 && typeof R.link === 'function' ? R : null; } catch (e) { return null; }
  }
  const rhythmPoetryIn = frame => workApiIn(frame, 'RhythmPoetryWork');
  const ostinatoIn = frame => workApiIn(frame, 'OstinatoBuilderWork');
  // the Music Stand (2026-12-03): what is on the stand goes with it — an arrangement link (#pair=~) the Inbox opens and plays
  const musicStandIn = frame => workApiIn(frame, 'MusicStandWork');
  // Virtual Chordophone (2026-12-03): the workspace on screen goes with it — a #work= link the Inbox opens and plays
  const chordophoneIn = frame => workApiIn(frame, 'VirtualChordophoneWork');
  function songWriterIn(frame) {
    try { const w = frame.contentWindow; return w && w.SW && w.SW.library && w.SW.score && w.SW.settings ? w : null; } catch (e) { return null; }
  }
  async function songWriterWorkLink(w, name) {
    const SW = w.SW, L = SW.library, clone = o => JSON.parse(JSON.stringify(o));
    const id = L.currentId();
    const rec = L.normalizeSong(clone(L.getStoredLibrary()[id] || { title: L.currentTitle() }), id);
    rec.score = SW.score.read();                       // what is on the page now, saved or not
    rec.title = L.currentTitle() || rec.title;
    rec.updatedAt = Date.now();
    ['received', 'receivedAt', 'derivedFrom', 'book', 'layout'].forEach(k => { delete rec[k]; });
    // the student version's rules, as Song Writer's own Save my work writes them (lessons.js policyForLink);
    // a plain song has none: {} opens with every tool, as the student had it
    let policy = {};
    const p = SW.lessons && SW.lessons.policy && SW.lessons.policy();
    if (p) {
      policy = clone(p);
      policy.task.melodyLocked = !!(p.task.pitchLocked || p.task.rhythmLocked);
      if (policy.kind !== 'student-version') { delete policy.kind; delete policy.save; delete policy.student; delete policy.look; }
      else if (policy.shell && policy.shell.lookPage) delete policy.look;
    }
    const meta = SW.lessons && SW.lessons.meta && SW.lessons.meta();
    const payload = {
      v: 1, kind: 'student-work', title: rec.title,
      version: { id: (meta && meta.id) || '', title: (meta && meta.title) || '' },
      student: { name },
      policy,
      layout: SW.settings.layoutSnapshot(),
      song: rec,
      savedAt: new Date().toISOString(),
    };
    return { link: await L.shortLinkFor(payload, 'work'), title: rec.title };
  }

  /* CHAINS: Send to the Teacher sends every thing in the chain, as ONE message (one score): each thing's work as it
     would go on its own, packed into the Classroom's chain link (classroom-core.js). A thing never flipped to that
     keeps work (one of WORK_APPS) is opened out of sight when the dialog opens, so its saved work goes too. */
  const WORK_APPS = ['Song Writer', 'Rhythm Poetry', 'Ostinato Builder', 'Music Stand', 'Virtual Chordophone', 'Melody Reader'];
  // the frame's work, packed: (name) → { link, item }; null for an app that keeps no work (a check-in)
  function workPacker(frame) {
    const mr = melodyReaderIn(frame);      // STATS: a Melody Reader assignment's table
    if (mr) return async () => { const card = mr.card(); return { link: await C.statsLink(card), item: card.title || '' }; };
    const sw = songWriterIn(frame);
    if (sw) return async name => { const w = await songWriterWorkLink(sw, name); return { link: w.link, item: w.title || '' }; };
    const api = musicStandIn(frame) || ostinatoIn(frame) || chordophoneIn(frame) || rhythmPoetryIn(frame);
    if (!api) return null;
    return async name => {
      const w = await api.link({ name });
      if (!w || !/^https?:\/\//.test(w.link || '')) throw new Error('no link');
      return { link: w.link, item: w.item || '' };
    };
  }
  // waits for the app in the frame to be ready to pack (one just opened: a moment more, to open its lesson)
  async function readyPacker(frame) {
    for (let k = 0; k < 150; k++) {
      let doc = null;
      try { doc = frame.contentDocument; } catch (e) { return null; }
      const pack = doc && doc.readyState === 'complete' && doc.URL !== 'about:blank' && frame.__loadedAt ? workPacker(frame) : null;
      if (pack) {
        const settle = 1500 - (Date.now() - frame.__loadedAt);
        if (settle > 0) await sleep(settle);
        return workPacker(frame);
      }
      await sleep(100);
    }
    return null;
  }
  function openChainSendDialog(c) {
    const ch = chain;
    if (!ch) return;
    ch.run.forEach(it => {
      const link = C.parseLink(it.url);
      if (!ch.frames.has(it.id) && link.ok && link.framePath && WORK_APPS.includes(link.app.name)) makeChainFrame(it, true);
    });
    const steps = ch.run.map((it, k) => `<li><i>${k + 1}</i><span>${appOf(it).emoji} ${esc(it.title || appOf(it).name)}</span></li>`).join('');
    const old = document.querySelector('dialog.send-dialog');
    if (old) old.remove();
    const dlg = document.createElement('dialog');
    dlg.className = 't-dialog send-dialog';
    dlg.style.cssText = C.colorVars(c.color);
    dlg.innerHTML = `<form novalidate>
      <h2>📬 Send to the Teacher</h2>
      <div class="send-what">🔗 All ${ch.run.length} go together, as one:<ol class="send-chain">${steps}</ol>
        Your teacher flips through them and gives one score.</div>
      <label>Your first name<input class="field" name="name" maxlength="40" autocomplete="given-name" value="${esc(savedName())}"></label>
      <label>Anything to add? <span class="optional">(you don't have to)</span><textarea class="field" name="message" rows="2" maxlength="2000"></textarea></label>
      <p class="send-msg" role="status"></p>
      <div class="row"><button class="btn" type="button" data-cancel>Cancel</button><button class="btn primary" type="submit">📬 Send</button></div>
    </form>`;
    document.body.appendChild(dlg);
    const form = dlg.querySelector('form'), msg = dlg.querySelector('.send-msg'), btn = form.querySelector('[type=submit]');
    const close = () => { dlg.close(); dlg.remove(); try { currentFrame().contentWindow.focus(); } catch (e) { /* fine */ } };
    const fail = text => { btn.disabled = false; btn.textContent = '📬 Try again'; msg.className = 'send-msg bad'; msg.textContent = text; };
    dlg.querySelector('[data-cancel]').addEventListener('click', close);
    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dlg.showModal();
    (form.name.value ? form.message : form.name).focus();
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const name = form.name.value.trim(), message = form.message.value.trim();
      msg.className = 'send-msg';
      if (!name) { msg.textContent = 'Type your first name.'; form.name.focus(); return; }
      try { localStorage.setItem(C.NAME_KEY, name); } catch (err) { /* fine */ }
      btn.disabled = true; btn.textContent = 'Packing up…'; msg.textContent = '';
      const parts = [];
      for (const it of ch.run) {
        const app = appOf(it), title = it.title || app.name;
        const part = { title, app: app.name, kind: ch.opened.has(it.id) ? 'done' : 'none', link: '' };
        const el = ch.frames.get(it.id);
        if (el && el.tagName === 'IFRAME' && WORK_APPS.includes(app.name)) {
          const pack = await readyPacker(el);
          if (pack) {
            try {
              const work = await pack(name);
              Object.assign(part, { kind: 'work', link: work.link, item: work.item });
            } catch (err) { fail(`Your work on “${title}” couldn't be packed up. Try again, or tell your teacher.`); return; }
          }
        }
        parts.push(part);
      }
      const summary = parts.map(p => p.title).join(' · ');
      let link = '';
      try { link = await C.chainLink({ v: 1, kind: 'chain', title: summary, parts }); }
      catch (err) { fail('Your work couldn\'t be packed up. Try again, or tell your teacher.'); return; }
      btn.textContent = 'Sending…';
      const body = { classId: c.id, className: c.name, lesson: c.lesson.title || C.niceDate(c.lesson.date), item: summary.slice(0, 120),
        name, message, kind: parts.some(p => p.kind === 'work') ? 'work' : 'done', link, ticket: newTicket(), device: deviceId() };
      const r = await C.mailbox('/send', { method: 'POST', body });
      if (r.ok) {
        keepCopy(body, r);
        form.innerHTML = `<h2>Sent! ✓</h2><p>Your teacher got all ${parts.length}, ${esc(name)}. A copy is in <b>📁 My Work</b>, where your score will show up. You can keep working: send again any time.</p>
          <div class="row"><button class="btn primary" type="button" data-cancel>OK</button></div>`;
        form.querySelector('[data-cancel]').addEventListener('click', close);
        form.querySelector('[data-cancel]').focus();
        return;
      }
      fail(r.blocked
        ? 'Couldn\'t reach the mailbox. The school network may be blocking it. Tell your teacher: "the mailbox didn\'t work."'
        : (r.body.error || 'The mailbox had a problem. Try again.'));
    });
  }

  function openSendDialog(c, it, frame) {
    const mr = melodyReaderIn(frame);
    const mrCard = mr ? C.cleanStats(mr.card()) : null;
    const sw = mr ? null : songWriterIn(frame);
    const ms = sw ? null : musicStandIn(frame);
    const ob = sw || ms ? null : ostinatoIn(frame);
    const vc = sw || ms || ob ? null : chordophoneIn(frame);
    const rp = sw || ms || ob || vc ? null : rhythmPoetryIn(frame);
    let songTitle = '', rpNow = null;
    try { songTitle = sw ? sw.SW.library.currentTitle() : ''; } catch (e) { /* fine */ }
    try { rpNow = rp ? rp.current() : ms ? ms.current() : ob ? ob.current() : vc ? vc.current() : null; } catch (e) { /* fine */ }
    const thing = it.title || (C.parseLink(it.url).ok ? C.parseLink(it.url).app.name : 'this');
    const rpWord = ms ? 'music stand' : ob ? 'ostinato' : vc ? 'chord workspace' : rpNow && rpNow.side === 'poetry' ? 'poem' : 'rhythm';
    const icon = ms ? '🎵' : ob ? '🥁' : vc ? '🎸' : '📝';
    // (2026-12-09, the stats sheet: what was played, never "still red")
    const what = mrCard ? `📊 Your stats for <b>“${esc(mrCard.title)}”</b> go with it: ${esc(C.statsWords(mrCard))}.`
      : sw ? `🎼 Your song <b>“${esc(songTitle || thing)}”</b> goes with it, so your teacher can open your work.`
      : rp || ms || ob || vc ? (rpNow && rpNow.title ? `${icon} Your work on <b>“${esc(rpNow.title)}”</b> goes with it, so your teacher can see what you made.`
                                         : `${icon} Your ${rpWord} goes with it, so your teacher can see what you made.`)
      : `✅ Your teacher will see that you did <b>“${esc(thing)}”</b>.`;
    const old = document.querySelector('dialog.send-dialog');
    if (old) old.remove();
    const dlg = document.createElement('dialog');
    dlg.className = 't-dialog send-dialog';
    dlg.style.cssText = C.colorVars(c.color);
    dlg.innerHTML = `<form novalidate>
      <h2>📬 ${mr ? 'Send my stats' : 'Send to the Teacher'}</h2>
      <p class="send-what">${what}</p>
      <label>Your first name<input class="field" name="name" maxlength="40" autocomplete="given-name" value="${esc(savedName())}"></label>
      <label>Anything to add? <span class="optional">(you don't have to)</span><textarea class="field" name="message" rows="2" maxlength="2000"></textarea></label>
      <p class="send-msg" role="status"></p>
      <div class="row"><button class="btn" type="button" data-cancel>Cancel</button><button class="btn primary" type="submit">📬 Send</button></div>
    </form>`;
    document.body.appendChild(dlg);
    const form = dlg.querySelector('form'), msg = dlg.querySelector('.send-msg'), btn = form.querySelector('[type=submit]');
    const close = () => { dlg.close(); dlg.remove(); try { frame.contentWindow.focus(); } catch (e) { /* fine */ } };
    dlg.querySelector('[data-cancel]').addEventListener('click', close);
    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dlg.showModal();
    (form.name.value ? form.message : form.name).focus();
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const name = form.name.value.trim(), message = form.message.value.trim();
      msg.className = 'send-msg';
      if (!name) { msg.textContent = 'Type your first name.'; form.name.focus(); return; }
      try { localStorage.setItem(C.NAME_KEY, name); } catch (err) { /* fine */ }
      btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
      const body = { classId: c.id, className: c.name, lesson: c.lesson.title || C.niceDate(c.lesson.date), item: thing, name, message, kind: 'done', link: '' };
      if (mr) {
        // STATS: the table as it is now (a play-through since the box opened goes too); its counts in the line
        try {
          const card = mr.card(), clean = C.cleanStats(card);
          body.kind = 'work'; body.link = await C.statsLink(card);
          body.item = ((clean.title || thing) + ' · 📊 ' + C.statsWords(clean)).slice(0, 120);
        } catch (err) {
          btn.disabled = false; btn.textContent = '📬 Try again';
          msg.className = 'send-msg bad'; msg.textContent = 'Your table couldn\'t be packed up. Try again, or tell your teacher.';
          return;
        }
      } else if (sw) {
        try {
          const work = await songWriterWorkLink(sw, name);
          body.kind = 'work'; body.link = work.link; body.item = work.title || thing;
        } catch (err) {
          btn.disabled = false; btn.textContent = '📬 Try again';
          msg.className = 'send-msg bad'; msg.textContent = 'Your song couldn\'t be packed up. Try again, or tell your teacher.';
          return;
        }
      } else if (rp || ms || ob || vc) {
        try {
          const work = await (rp || ms || ob || vc).link({ name });
          if (!work || !/^https?:\/\//.test(work.link || '')) throw new Error('no link');
          body.kind = 'work'; body.link = work.link; body.item = work.item || thing;
        } catch (err) {
          btn.disabled = false; btn.textContent = '📬 Try again';
          msg.className = 'send-msg bad'; msg.textContent = 'Your work couldn\'t be packed up. Try again, or tell your teacher.';
          return;
        }
      }
      body.ticket = newTicket();                     // MY WORK: the score finds its way back with this
      body.device = deviceId();                      // BINS: the Inbox files it in this computer's bin
      const r = await C.mailbox('/send', { method: 'POST', body });
      if (r.ok) {
        keepCopy(body, r);
        form.innerHTML = `<h2>Sent! ✓</h2><p>Your teacher got it, ${esc(name)}. A copy is in <b>📁 My Work</b>, where your score will show up.${mr ? ' Keep practising: you can send your table again any time.' : sw || rp || ms || ob || vc ? ' You can keep working: send again any time.' : ''}</p>
          <div class="row"><button class="btn primary" type="button" data-cancel>OK</button></div>`;
        form.querySelector('[data-cancel]').addEventListener('click', close);
        form.querySelector('[data-cancel]').focus();
        return;
      }
      btn.disabled = false; btn.textContent = '📬 Try again';
      msg.className = 'send-msg bad';
      msg.textContent = r.blocked
        ? 'Couldn\'t reach the mailbox. The school network may be blocking it. Tell your teacher: "the mailbox didn\'t work."'
        : (r.body.error || 'The mailbox had a problem. Try again.');
    });
  }

  /* ---------- 📁 MY WORK + SCORES (2026-12-01, the user: "a student sends their assignment to the teacher, but in
     doing so, it puts that assignment in a special folder on their computer as well. And in this place, it will be
     read-only, just like the teacher's copy. If the teacher then gave it a score, is it possible to send that score
     back to … their copy" — students have their own devices; "lets just do 10/10") ----------
     Every send keeps a copy here, in this browser (localStorage on eagleviewmusic.com: the student's own device), with
     a return ticket, 32 random hex characters that go to the mailbox with the send (it keeps only their hash).
     📁 My Work (#/w, a box on the home page once something has been sent) lists the copies, newest first; one opens
     read-only (#/w/<id>) in the view the teacher's Inbox uses: the app's Preview frame + openLink, held in memory,
     nothing filed in the student's own library.
     Scores come back by themselves: when the Classroom opens, comes back into view, or goes to the home page or My
     Work (at most every 2 minutes; 30 s on My Work), it asks the mailbox (POST /scores) about the tickets of the last
     31 days (the teacher can score a message only while it is in the Inbox: 30 days). A new score wears ✨ until My
     Work has been looked at. */
  const WORK_KEY = 'classroom_my_work_v1';
  const WORK_MAX = 150, WORK_BYTES = 1000000, DAY = 86400000;
  const VIEW_APPS = C.VIEW_APPS, viewable = C.viewableWork;     // chain.js (the Inbox uses the same)
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function readWork() {
    try { const a = JSON.parse(localStorage.getItem(WORK_KEY) || '[]'); return Array.isArray(a) ? a.filter(w => w && w.id) : []; } catch (e) { return []; }
  }
  // newest first; the oldest go first if it grows too big (the apps share this storage)
  function writeWork(list) {
    list = list.slice(0, WORK_MAX);
    let json = JSON.stringify(list);
    while (json.length > WORK_BYTES && list.length > 1) { list.pop(); json = JSON.stringify(list); }
    try { localStorage.setItem(WORK_KEY, json); return true; } catch (e) { return false; }
  }
  function newTicket() {
    const b = new Uint8Array(16);
    crypto.getRandomValues(b);
    return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  // the mailbox took it: keep the copy, with its ticket and the mailbox's number for it
  function keepCopy(body, r) {
    const list = readWork();
    list.unshift({ id: (r.body && r.body.id) || 'local-' + Date.now().toString(36), ticket: body.ticket, at: new Date().toISOString(),
      name: body.name, classId: body.classId, className: body.className, lesson: body.lesson, item: body.item || '',
      kind: body.kind || 'message', message: body.message || '', link: body.link || '', score: null, fresh: false,
      linked: !!(r.body && r.body.dev) });
    writeWork(list);
  }

  /* ---------- BINS (2026-12-07, the user: "a series of bins … based on their unique computer IDs and their names …
     regardless of what they write down as the name, it will go to that particular bin when they turn it in") ----------
     A web page can't read a computer's own ID, so the Classroom makes one the first time it is needed: 32 random hex
     characters kept in this browser (on eagleviewmusic.com; a student's own device). Every send carries it; the
     mailbox keeps only a short hash of it, and the teacher's Inbox files the work in the bin that has that computer.
     Work sent before this has none, so this computer also links its own earlier sends (the ones in 📁 My Work) to
     its ID: POST /link, each proved with the send's return ticket. That runs with the score check, once per send. */
  const DEVICE_KEY = 'classroom_device_v1';
  let device = '';
  function deviceId() {
    if (device) return device;
    try { device = localStorage.getItem(DEVICE_KEY) || ''; } catch (e) { /* fine */ }
    if (!/^[0-9a-f]{32}$/.test(device)) {
      device = newTicket();
      try { localStorage.setItem(DEVICE_KEY, device); } catch (e) { /* this page only, then */ }
    }
    return device;
  }
  let canLink = true;           // false once an older mailbox says it can't (404): not asked again on this page
  async function linkSends(list) {
    const due = list.filter(w => !w.linked && w.ticket && /^[0-9]{13}-[0-9a-f]{8}$/.test(w.id) && Date.now() - Date.parse(w.at) < 31 * DAY).slice(0, 60);
    if (!canLink || !due.length) return;
    const r = await C.mailbox('/link', { method: 'POST', body: { device: deviceId(), claims: due.map(w => ({ id: w.id, ticket: w.ticket })) }, timeout: 10000 });
    if (r.status === 404 || r.status === 405) { canLink = false; return; }
    if (!r.ok || !Array.isArray(r.body.linked)) return;
    const now = readWork();       // read again: a send may have happened meanwhile
    let changed = false;
    due.forEach((w, i) => {
      const mine = now.find(x => x.id === w.id);
      if (mine && r.body.linked[i]) { mine.linked = true; changed = true; }    // any answer: never asked again
    });
    if (changed) writeWork(now);
  }

  let lastCheck = 0, checking = false;
  async function checkScores(minGap) {
    if (checking || !C.mailboxReady() || Date.now() - lastCheck < (minGap == null ? 120000 : minGap)) return;
    const due = readWork().filter(w => w.ticket && Date.now() - Date.parse(w.at) < 31 * DAY).slice(0, 60);
    if (!due.length) return;
    checking = true; lastCheck = Date.now();
    let r = null;
    try {
      r = await C.mailbox('/scores', { method: 'POST', body: { tickets: due.map(w => w.ticket) }, timeout: 10000 });
      await linkSends(readWork()).catch(() => { /* next time */ });       // BINS
    }
    finally { checking = false; }
    if (!r || !r.ok || !Array.isArray(r.body.scores)) return;
    const list = readWork();               // read again: a send may have happened meanwhile
    let changed = false, arrived = 0;
    due.forEach((w, i) => {
      const s = r.body.scores[i] || null, mine = list.find(x => x.id === w.id);
      if (!mine || (s ? s.label : '') === (mine.score ? mine.score.label : '')) return;
      mine.score = s; mine.fresh = !!s; changed = true;
      if (s) arrived++;
    });
    if (!changed) return;
    writeWork(list);
    const p = parts();
    if (!p[0] || (p[0] === 'w' && !p[1])) render();
    else if (p[0] === 'w') { const w = list.find(x => x.id === p[1]); if (w) drawWorkScore(w); }
    if (arrived && (!p[0] || p[0] === 'w')) flash(arrived === 1 ? '✨ Your teacher sent a score' : `✨ Your teacher sent ${arrived} scores`);
  }

  const classColor = id => { const c = data && findClass(id); return c ? c.color : 'blue'; };
  function workApp(w) {
    if (C.isChainLink(w.link)) return { name: 'Chain', emoji: '🔗', icon: null };
    if (C.isStatsLink(w.link)) return C.statsApp(w.link);
    const link = w.link ? C.parseLink(w.link) : null;
    if (link && link.ok) return link.app;
    return w.kind === 'done' ? { name: 'Did it', emoji: '✅', icon: null } : { name: 'Message', emoji: '💬', icon: null };
  }
  const workTitle = w => w.item || (w.link && C.parseLink(w.link).ok ? C.parseLink(w.link).app.name : '') || 'Message';
  function sentWhen(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return '';
    const today = new Date().toDateString() === d.toDateString();
    return (today ? 'Today' : d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }))
      + ' ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  }
  const scoreHtml = w => w.score
    ? `<span class="work-score${w.fresh ? ' fresh' : ''}" title="Your teacher's score">${w.fresh ? '✨ ' : ''}${esc(w.score.label)}</span>`
    : '<span class="work-wait">No score yet</span>';

  /* ONE THING, SENT AGAIN (2026-12-10, the user: "for the student, in their mailbox, make it so they don't see all these
     versions either, but also the latest send on top with all the others like a subheading"): the sends of one thing
     (C.sendThing: the class it came from + what was sent) are one row, the newest; "▸ 2 earlier sends" under it opens
     the others, smaller, each with when it went and its own score (a ✨ new score on one of them shows on the button).
     Opening an earlier one keeps its row open for the way back. */
  const workOpen = new Set();                        // the things showing their earlier sends; while the page is open
  const workGroups = list => C.groupSends(list, w => C.sendThing(w));
  function myWorkHtml() {
    const list = readWork();
    const rows = workGroups(list).map(g => {
      const w = g.head, n = g.earlier.length, showing = n > 0 && workOpen.has(g.key), id = 'work-earlier-' + encodeURIComponent(w.id);
      const color = C.colorVars(classColor(w.classId)), fresh = g.earlier.filter(x => x.fresh).length;
      const head = `<a class="work-row" href="#/w/${encodeURIComponent(w.id)}" style="${color}">
        <span class="item-icon">${C.iconHtml(workApp(w))}</span>
        <span class="work-text"><span class="work-title">${esc(workTitle(w))}</span>
          <span class="work-meta">${n ? 'Your newest · ' : ''}${esc(sentWhen(w.at))}${w.className ? ' · ' + esc(w.className) : ''}${w.lesson ? ' · ' + esc(w.lesson) : ''}</span></span>
        ${scoreHtml(w)}</a>`;
      if (!n) return head;
      // an earlier send: when it went (and what, where that changed: a Melody Reader table's counts), its score
      const sub = x => {
        const what = workTitle(x) !== workTitle(w) ? workTitle(x) : x.message ? '💬 ' + x.message : '';
        return `<a class="work-row work-sub" href="#/w/${encodeURIComponent(x.id)}" style="${color}">
          <span class="work-text"><span class="work-title">Sent ${esc(sentWhen(x.at))}</span>
            ${what ? `<span class="work-meta">${esc(what)}</span>` : ''}</span>
          ${scoreHtml(x)}</a>`;
      };
      return `<div class="work-group" style="${color}">${head}
        <button class="work-more" type="button" data-work-group="${esc(g.key)}" aria-expanded="${showing}" aria-controls="${id}"><span class="sends-chev" aria-hidden="true">▸</span>
          ${n === 1 ? '1 earlier send' : n + ' earlier sends'}${fresh ? ' <span class="work-new">✨ new score</span>' : ''}</button>
        <div class="work-earlier" id="${id}" role="group" aria-label="Your earlier sends of this"${showing ? '' : ' hidden'}>${g.earlier.map(sub).join('')}</div></div>`;
    }).join('');
    return `<header class="bar work-bar"><a class="back" href="#/">◀ All classes</a><h1>📁 My Work</h1></header>
      <main class="cabinet my-work"><p class="work-lead">What you sent your teacher from this computer. Your scores show up here.</p>
        ${rows ? `<div class="work-list">${rows}</div>`
               : '<div class="empty-card"><b>Nothing here yet.</b><br>When you press Send, a copy of what you sent goes here.</div>'}</main>`;
  }
  function seen(ids) {
    const list = readWork();
    let n = 0;
    list.forEach(w => { if (w.fresh && (!ids || ids.includes(w.id))) { w.fresh = false; n++; } });
    if (n) writeWork(list);
  }

  // one copy, read-only: the app's Preview frame shows it the way the teacher sees it
  function frameApi(frame, name) { try { const w = frame.contentWindow; return w && w[name] ? w[name] : null; } catch (e) { return null; } }
  function drawWorkScore(w) {
    const box = root.querySelector('.work-bar-score');
    if (box) box.innerHTML = w.score ? `⭐ ${esc(w.score.label)}` : 'No score yet';
    if (box) box.classList.toggle('none', !w.score);
  }
  function showWork(w) {
    const key = 'work|' + w.id;
    if (key === openFrameKey && root.querySelector('.player')) { drawWorkScore(w); return; }
    openFrameKey = key;
    chain = null;
    const link = w.link ? C.parseLink(w.link) : null, app = workApp(w), title = workTitle(w);
    // ONE THING, SENT AGAIN: which send of the thing this is (an earlier one keeps its row open for the way back)
    const g = workGroups(readWork()).find(x => x.earlier.length && (x.head.id === w.id || x.earlier.some(y => y.id === w.id)));
    const total = g ? g.earlier.length + 1 : 1, no = !g || g.head.id === w.id ? total : total - 1 - g.earlier.findIndex(y => y.id === w.id);
    if (g && no !== total) workOpen.add(g.key);
    const sendNo = g ? `<span class="viewer-send${no === total ? '' : ' older'}">${no === total ? `your newest of ${total} sends` : `send ${no} of ${total}`}</span>` : '';
    const bar = `<div class="player-bar" style="${C.colorVars(classColor(w.classId))}"><a class="back" href="#/w">◀ My Work</a>
      <span class="player-title viewer-title"><span class="player-icon">${C.iconHtml(app)}</span>
        <span class="viewer-names"><b class="viewer-name">${esc(title)}</b>
          <small class="viewer-sub">Sent ${esc(sentWhen(w.at))}${w.className ? ' · ' + esc(w.className) : ''}</small></span>${sendNo}</span>
      ${C.isChainLink(w.link) ? '<span class="chain-dots" role="group" aria-label="The activities you sent" hidden></span>' : ''}
      <span class="viewer-sides" role="group" aria-label="Which part" hidden></span>
      <span class="work-bar-score${w.score ? '' : ' none'}" title="Your teacher's score">${w.score ? `⭐ ${esc(w.score.label)}` : 'No score yet'}</span></div>`;
    const note = w.message ? `<div class="player-note">💬 ${esc(w.message)}</div>` : '';
    if (C.isChainLink(w.link)) {
      // CHAINS: every part, flipped with the same arrows; one score (in the bar) for all of them
      root.innerHTML = `<div class="player viewer" style="${C.colorVars(classColor(w.classId))}">${bar}${note}
        <div class="viewer-body chain-stage"><div class="viewer-wait" role="status">Opening your work…</div></div></div>`;
      const stage = root.querySelector('.chain-stage'), sub = root.querySelector('.viewer-sub');
      C.readChain(w.link).then(ch => {
        if (openFrameKey !== key) return;
        if (!ch) { stage.querySelector('.viewer-wait').innerHTML = '<span><b>Your work couldn’t be opened here.</b></span>'; return; }
        stage.querySelector('.viewer-wait').remove();
        C.chainView({ stage, dots: root.querySelector('.chain-dots'), sides: root.querySelector('.viewer-sides'), parts: ch.parts, who: 'You',
          onPart: (i, p) => { sub.textContent = `${i + 1} of ${ch.parts.length}: ${p.title} · Sent ${sentWhen(w.at)}${w.className ? ' · ' + w.className : ''}`; },
          onReady: (i, frame) => { try { frame.contentWindow.focus(); } catch (e) { /* fine */ } } }).show(0);
      });
    } else if (C.isStatsLink(w.link)) {
      // STATS: the table as it was sent (stats.js), the score in the bar
      root.innerHTML = `<div class="player viewer" style="${C.colorVars(classColor(w.classId))}">${bar}${note}
        <main class="lesson st-view"><div class="viewer-wait" role="status">Opening your table…</div></main></div>`;
      C.readStats(w.link).then(card => {
        const box = root.querySelector('.st-view');
        if (openFrameKey !== key || !box) return;
        box.innerHTML = card ? C.statsHtml(card) : '<div class="empty-card"><b>Your table couldn’t be opened here.</b></div>';
      });
    } else if (viewable(link)) {
      const apiName = VIEW_APPS[link.app.name];
      root.innerHTML = `<div class="player viewer">${bar}${note}<div class="viewer-body">
        <iframe class="player-frame" title="Your work" src="${esc(new URL(link.url).pathname + '?embed=preview')}" allow="autoplay"></iframe>
        <div class="viewer-wait" role="status">Opening your work…</div></div></div>`;
      const frame = root.querySelector('iframe'), wait = root.querySelector('.viewer-wait');
      frame.addEventListener('load', async () => {
        let A = null;
        for (let i = 0; i < 100 && !(A = frameApi(frame, apiName)); i++) await sleep(50);
        if (openFrameKey !== key) return;
        let info = null;
        try { info = A && A.openLink ? await A.openLink(w.link) : null; } catch (e) { console.error('My Work:', e); }
        if (openFrameKey !== key) return;
        if (!info || !info.ok) { wait.innerHTML = '<span><b>Your work couldn’t be opened here.</b></span>'; return; }
        wait.hidden = true;
        workSides(info, A);
        try { frame.contentWindow.focus(); } catch (e) { /* fine */ }
      }, { once: true });
    } else {
      const what = w.kind === 'done' ? `✅ You told your teacher you did <b>“${esc(title)}”</b>.`
        : link && link.ok ? `🔗 You sent a link to your ${esc(link.app.name)} work.<br><a class="big-btn" href="${esc(link.url)}" target="_blank" rel="noopener">Open it</a>`
        : '💬 You sent your teacher a message.';
      root.innerHTML = `<div class="player viewer">${bar}${note}<main class="lesson"><div class="empty-card">${what}</div></main></div>`;
    }
    document.title = title + ' · My Work';
    if (w.fresh) seen([w.id]);
  }
  // Rhythm Poetry work with both sides (a two-sided lesson): Rhythm | Poem in the bar, as in the Inbox
  function workSides(info, A) {
    const box = root.querySelector('.viewer-sides');
    if (!box || !A.showSide || !info.sides || info.sides.length < 2) return;
    const WORD = { rhythm: 'Rhythm', poetry: 'Poem' };
    const draw = now => { box.innerHTML = now.sides.map(s => `<button type="button" data-side="${s}" class="${s === now.side ? 'on' : ''}" aria-pressed="${s === now.side}">${WORD[s] || s}</button>`).join(''); };
    draw(info);
    box.hidden = false;
    box.addEventListener('click', e => { const b = e.target.closest('[data-side]'); if (b) draw(A.showSide(b.dataset.side)); });
  }
  // Esc goes back to My Work (also from inside the work: the apps' Preview frames call ClassroomViewer.back)
  // ONE THING, SENT AGAIN: "▸ 2 earlier sends" opens / closes them in place (no redraw: the page stays where it is)
  root.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-work-group]');
    if (!b) return;
    const k = b.dataset.workGroup, show = !workOpen.has(k), box = document.getElementById(b.getAttribute('aria-controls'));
    if (show) workOpen.add(k); else workOpen.delete(k);
    b.setAttribute('aria-expanded', String(show));
    if (box) box.hidden = !show;
  });
  const workBack = () => { const p = parts(); if (p[0] === 'w' && p[1]) location.hash = '#/w'; };
  window.ClassroomViewer = { back: workBack };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && parts()[0] === 'w' && parts()[1] && !document.querySelector('dialog[open]')) { e.preventDefault(); workBack(); }
  });

  /* ---------- Send to the Teacher (the card on the lesson page) ---------- */
  function savedName() { try { return localStorage.getItem(C.NAME_KEY) || ''; } catch (e) { return ''; } }
  function showSend(c) {
    openFrameKey = '';
    chain = null;
    const back = `#/c/${encodeURIComponent(c.id)}`;
    root.innerHTML = `<header class="bar" style="${C.colorVars(c.color)}"><a class="back" href="${back}">◀ ${esc(c.name)}</a><h1>📬 Send to the Teacher</h1></header>
      <main class="lesson send" style="${C.colorVars(c.color)}">
        <form class="send-form" novalidate>
          <label>Your first name<input class="field" name="name" maxlength="40" autocomplete="given-name" value="${esc(savedName())}"></label>
          <label>Your message<textarea class="field" name="message" rows="4" maxlength="2000" placeholder="What did you make? What do you want your teacher to know?"></textarea></label>
          <label>Link to your work <span class="optional">(if you have one)</span>
            <input class="field" name="link" maxlength="30000" placeholder="Paste it here, e.g. from Song Writer: Save my work → Copy" autocomplete="off"></label>
          <button class="big-btn" type="submit">📬 Send</button>
          <p class="send-msg" role="status"></p>
        </form></main>`;
    document.title = 'Send to the Teacher · The Classroom';
    window.scrollTo(0, 0);
    const form = root.querySelector('.send-form'), msg = form.querySelector('.send-msg'), btn = form.querySelector('button');
    form.name.focus();
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const name = form.name.value.trim(), message = form.message.value.trim(), link = form.link.value.trim();
      msg.className = 'send-msg';
      if (!name) { msg.textContent = 'Type your first name.'; form.name.focus(); return; }
      if (!message && !link) { msg.textContent = 'Write a message or paste a link.'; form.message.focus(); return; }
      if (link && !/^https?:\/\//i.test(link)) { msg.textContent = 'That link should start with https://'; form.link.focus(); return; }
      try { localStorage.setItem(C.NAME_KEY, name); } catch (err) { /* fine */ }
      btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
      const body = { classId: c.id, className: c.name, lesson: c.lesson.title || C.niceDate(c.lesson.date), name, message, link, ticket: newTicket(), device: deviceId() };
      const r = await C.mailbox('/send', { method: 'POST', body });
      if (r.ok) {
        keepCopy(body, r);
        form.outerHTML = `<div class="empty-card sent"><b>Sent! ✓</b><br>Your teacher got your message, ${esc(name)}. A copy is in 📁 My Work.<br>
          <a class="big-btn" href="${back}">Back to ${esc(c.name)}</a> <a class="big-btn ghost" href="${back}/~send" data-again>Send another</a></div>`;
        const again = root.querySelector('[data-again]');
        if (again) again.addEventListener('click', ev => { ev.preventDefault(); showSend(c); });
        return;
      }
      btn.disabled = false; btn.textContent = '📬 Try again';
      msg.className = 'send-msg bad';
      msg.textContent = r.blocked
        ? 'Couldn\'t reach the mailbox. The school network may be blocking it. Tell your teacher: "the mailbox didn\'t work."'
        : (r.body.error || 'The mailbox had a problem. Try again.');
    });
  }

  /* ---------- drawing the screen for the address ---------- */
  function render() {
    const p = parts();
    const preview = PREVIEW ? '<div class="preview-ribbon">Preview of your unpublished changes</div>' : '';
    if (p[0] === 'c' && p[1]) {
      const c = findClass(p[1]);
      if (c) {
        setLastClass(c.id);
        if (p[2] === '~send' && canSend(c.lesson)) {
          if (!root.querySelector('.send-form, .sent')) showSend(c);   // a refresh of the data mustn't wipe what they're typing
          return;
        }
        const it = p[2] && c.lesson.items.find(x => x.id === p[2]);
        if (it) { showPlayer(c, c.lesson, it, `#/c/${encodeURIComponent(c.id)}`, c.name, canSend(c.lesson)); return; }
        draw(preview + classHtml(c), c.name);
        return;
      }
    }
    if (p[0] === 'f') {
      const c = findClass(p[1]) || findClass(lastClass()) || data.classes[0];
      if (c && p[1] === c.id && p[2]) {
        const L = c.cabinet.find(x => x.id === p[2]);
        if (L) {
          const it = p[3] && L.items.find(x => x.id === p[3]);
          const lessonHref = `#/f/${encodeURIComponent(c.id)}/${encodeURIComponent(L.id)}`;
          if (it && C.isThing(L)) { showPlayer(c, L, it, `#/f/${encodeURIComponent(c.id)}`, 'Filing Cabinet', false, lessonHref); return; }
          if (it) { showPlayer(c, L, it, lessonHref, L.title || 'Filing Cabinet'); return; }
          draw(preview + oldLessonHtml(c, L), 'Filing Cabinet');
          return;
        }
      }
      draw(preview + cabinetHtml(c), 'Filing Cabinet');
      return;
    }
    if (p[0] === 'w') {                              // MY WORK
      const w = p[1] && readWork().find(x => x.id === p[1]);
      if (w) { showWork(w); return; }
      draw(preview + myWorkHtml(), 'My Work');
      seen();                                        // the ✨ stay on screen; next time they're plain
      checkScores(30000);
      return;
    }
    draw(preview + homeHtml(), '');
    checkScores();
  }
  function draw(html, title) {
    openFrameKey = '';
    chain = null; gate = null; solo = null;
    root.innerHTML = html;
    document.title = (title ? title + ' · ' : '') + 'The Classroom';
    window.scrollTo(0, 0);
  }

  /* ---------- loading, and checking for Mr. Walby's changes ---------- */
  async function load() {
    if (PREVIEW) {
      const d = C.readDraft();
      if (d) return d.data;
    }
    return C.loadPublished();
  }
  async function refresh(first) {
    try {
      const fresh = await load();
      const json = JSON.stringify(fresh.classes);
      if (json === shownJson) return;
      data = fresh; shownJson = json;
      render();
    } catch (e) {
      if (first) root.innerHTML = `<header class="top"><div class="brand">🦅 Eagle View Music</div><h1>The Classroom</h1></header>
        <main class="home"><div class="empty-card"><b>The Classroom can't load right now.</b><br>Check the internet, then <a href="">try again</a>.</div></main>`;
    }
  }

  window.addEventListener('hashchange', () => { if (data) render(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { refresh(); if (data) checkScores(); checkSwitch(); } });
  setInterval(() => { if (document.visibilityState === 'visible') refresh(); }, 60000);
  if (PREVIEW) window.addEventListener('storage', e => { if (e.key === C.DRAFT_KEY) refresh(); });
  refresh(true);
})();
