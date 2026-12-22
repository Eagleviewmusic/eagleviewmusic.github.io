/* The Classroom: CHAINS on screen (2026-12-06). The data side (chain ids in lessons.json, the chain link a student
   sends) is in classroom-core.js CHAINS; this file is what the pages draw, for the student page (index.html: the
   live chain, and a sent one in 📁 My Work) and the Inbox (inbox.html: a sent one, scored as one).

   THE ARROWS: a tab at the middle of the left and right edges of the work ("a left or right arrow at the far
   centers of the window"), in the class colour. The one for a way that has nothing left is hidden, so on the first
   thing only → shows. Pointing at one (or tabbing to it) slides out the name of the thing it goes to. Numbered dots
   in the bar say where you are, and take you straight to one.

   QUIET WHEN FLIPPED AWAY: every thing in a chain stays open in its own frame (flipping is instant, and nothing is
   lost: a shared song's changes live only in its open page), so one that is playing must stop when it's flipped
   away. The apps don't all have a stop the Classroom can call, so soundHush does it from the outside: it notes
   every sound clock (AudioContext) the frame uses, suspends the running ones when it is flipped away, pauses its
   audio/video, stops speech; and resumes those clocks when it is flipped back to (the music carries on where it
   stopped, like a paused video). */
(function () {
  'use strict';
  const C = window.Classroom, esc = C.esc;
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // what opens a student's work for looking at: the app's own Preview frame (?embed=preview) + its openLink
  C.VIEW_APPS = { 'Rhythm Poetry': 'RhythmPoetryPreview', 'Song Writer': 'SongWriterPreview', 'Ostinato Builder': 'OstinatoPreview',
    'Virtual Chordophone': 'ChordophonePreview', 'Music Stand': 'MusicStandPreview', 'Ballet Builder': 'BalletBuilderPreview',
    'Virtual Drum Rack': 'DrumRackPreview' };
  C.viewableWork = link => !!(link && link.ok && link.onSite && C.VIEW_APPS[link.app.name] && /[#?&](song|work|pair)=/.test(link.url));

  const ARROW = {
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  };

  /* ---------- the arrows + the dots ----------
     o: { stage (the box the arrows sit in), dots (a box in the bar, or null), n, label(i) → name, go(i) }.
     → { draw(i) } — draw puts them right for the thing showing. */
  C.flipControls = function (o) {
    const make = dir => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'flip ' + dir;
      b.innerHTML = ARROW[dir] + '<span class="flip-name"></span>';
      o.stage.appendChild(b);
      return b;
    };
    const prev = make('prev'), next = make('next');
    let at = 0;
    prev.addEventListener('click', () => { if (at > 0) o.go(at - 1); });
    next.addEventListener('click', () => { if (at < o.n - 1) o.go(at + 1); });
    // ← → on an arrow or a dot flip too, and keep the keys there (in the Inbox the page's ← → go to another student)
    const onKey = e => {
      if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      e.stopPropagation();
      const to = at + (e.key === 'ArrowRight' ? 1 : -1), onDot = !!e.target.closest('[data-flip]');
      if (to < 0 || to >= o.n) return;
      o.go(to);
      const same = e.key === 'ArrowRight' ? next : prev, other = same === next ? prev : next;
      const keep = onDot ? o.dots.querySelector(`[data-flip="${to}"]`) : same.hidden ? other : same;
      if (keep) keep.focus();
    };
    prev.addEventListener('keydown', onKey);
    next.addEventListener('keydown', onKey);
    if (o.dots) {
      o.dots.innerHTML = Array.from({ length: o.n }, (_, i) => `<button type="button" data-flip="${i}" data-of="${o.n}">${i + 1}</button>`).join('');
      o.dots.hidden = false;
      o.dots.addEventListener('click', e => { const b = e.target.closest('[data-flip]'); if (b && +b.dataset.flip !== at) o.go(+b.dataset.flip); });
      o.dots.addEventListener('keydown', onKey);
    }
    function draw(i) {
      at = i;
      [[prev, i - 1], [next, i + 1]].forEach(([b, to]) => {
        b.hidden = to < 0 || to >= o.n;
        if (b.hidden) return;
        const name = o.label(to);
        b.querySelector('.flip-name').textContent = name;
        b.title = `${to + 1} of ${o.n}: ${name}`;
        b.setAttribute('aria-label', `${b === prev ? 'Back to' : 'On to'} ${to + 1} of ${o.n}: ${name}`);
      });
      if (o.dots) o.dots.querySelectorAll('[data-flip]').forEach(b => {
        const k = +b.dataset.flip, on = k === i;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on);
        b.title = `${k + 1} of ${o.n}: ${o.label(k)}`;
      });
    }
    return { draw };
  };

  /* ---------- soundHush: quiet a frame that is flipped away, and wake it again ---------- */
  const KEY = '__classroomSound';
  function hookWindow(w) {
    try {
      if (!w || w[KEY] || !w.document) return;
      const seen = new Set();
      w[KEY] = seen;
      const BAC = w.BaseAudioContext || w.AudioContext || w.webkitAudioContext;
      const P = BAC && BAC.prototype;
      const d = P && Object.getOwnPropertyDescriptor(P, 'currentTime');
      if (d && d.get && d.configurable) {      // every player reads the clock while it plays
        Object.defineProperty(P, 'currentTime', { configurable: true, enumerable: d.enumerable,
          get() { seen.add(this); return d.get.call(this); } });
      }
      const NP = w.AudioNode && w.AudioNode.prototype, connect = NP && NP.connect;
      if (connect) NP.connect = function () { try { if (this.context) seen.add(this.context); } catch (e) { /* fine */ } return connect.apply(this, arguments); };
      // frames inside this one (the Music Stand's panes), now and later
      w.document.querySelectorAll('iframe').forEach(f => { try { hookWindow(f.contentWindow); } catch (e) { /* fine */ } });
      w.document.addEventListener('load', e => {
        if (e.target && e.target.tagName === 'IFRAME') try { hookWindow(e.target.contentWindow); } catch (err) { /* fine */ }
      }, true);
    } catch (e) { /* another site's page: nothing to do */ }
  }
  function windowsIn(w, out) {
    out.push(w);
    try { for (let i = 0; i < w.frames.length; i++) windowsIn(w.frames[i], out); } catch (e) { /* fine */ }
    return out;
  }
  C.soundHush = {
    // call on every load of the frame (an app that reloads itself is a new page)
    hook(frame) { try { hookWindow(frame.contentWindow); } catch (e) { /* fine */ } },
    hush(frame) {
      const held = [];
      let wins = [];
      try { wins = windowsIn(frame.contentWindow, []); } catch (e) { /* fine */ }
      wins.forEach(w => {
        try {
          if (w[KEY]) w[KEY].forEach(ctx => { if (ctx.state === 'running') { held.push(ctx); ctx.suspend().catch(() => {}); } });
          w.document.querySelectorAll('audio, video').forEach(m => { if (!m.paused) m.pause(); });
          if (w.speechSynthesis && (w.speechSynthesis.speaking || w.speechSynthesis.pending)) w.speechSynthesis.cancel();
        } catch (e) { /* fine */ }
      });
      frame[KEY] = held;
    },
    wake(frame) {
      (frame[KEY] || []).forEach(ctx => { try { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); } catch (e) { /* fine */ } });
      frame[KEY] = [];
    },
  };

  /* ---------- a SENT chain, read-only: the Inbox and 📁 My Work ----------
     Each part as it is shown first: the app's Preview frame + openLink (as one piece of work opens), or a card
     (opened, not opened, a link that opens in a new tab). Every part stays open, so flipping back is instant.
     o: { stage, dots, sides (the Rhythm | Poem box in the bar), parts, who ('Sam' / 'You'),
          onPart(i, part) — the bar's words, onReady(i, frame) — the work is on screen (who gets the keys) }
     → { show(i), stopAll(), at() } */
  const SIDE_WORD = { rhythm: 'Rhythm', poetry: 'Poem' };
  const frameApi = (frame, name) => { try { const w = frame.contentWindow; return w && w[name] ? w[name] : null; } catch (e) { return null; } };
  C.chainView = function (o) {
    const panels = [];
    let at = -1;
    const flip = C.flipControls({ stage: o.stage, dots: o.dots, n: o.parts.length, label: i => o.parts[i].title, go: i => show(i) });

    function card(html) {
      const el = document.createElement('div');
      el.className = 'chain-card';
      el.innerHTML = `<div class="empty-card">${html}</div>`;
      return el;
    }
    function build(i) {
      const p = o.parts[i], link = p.link ? C.parseLink(p.link) : null, panel = { api: null, info: null };
      if (p.kind === 'work' && C.isStatsLink(p.link)) {
        // STATS (2026-12-07): the table, drawn here (stats.js) — no app to open
        const el = document.createElement('div');
        el.className = 'chain-panel st-view';
        el.innerHTML = '<div class="viewer-wait" role="status">Opening the table…</div>';
        panel.el = el;
        C.readStats(p.link).then(card => {
          if (!el.isConnected && !panels.includes(panel)) return;
          el.innerHTML = card ? C.statsHtml(card, { music: o.who !== 'You' }) : '<div class="empty-card"><b>This table couldn\'t be opened here.</b></div>';
        });
      } else if (p.kind === 'work' && C.viewableWork(link)) {
        const apiName = C.VIEW_APPS[link.app.name];
        const el = document.createElement('div');
        el.className = 'chain-panel';
        el.innerHTML = `<iframe class="player-frame" title="${esc(p.title)}" src="${esc(new URL(link.url).pathname + '?embed=preview')}" allow="autoplay"></iframe>
          <div class="viewer-wait" role="status">Opening ${esc(p.title)}…</div>`;
        panel.el = el;
        const frame = panel.frame = el.querySelector('iframe'), wait = el.querySelector('.viewer-wait');
        frame.addEventListener('load', () => C.soundHush.hook(frame));
        frame.addEventListener('load', async () => {
          let A = null;
          for (let k = 0; k < 100 && !(A = frameApi(frame, apiName)); k++) await sleep(50);
          let info = null;
          try { info = A && A.openLink ? await A.openLink(p.link) : null; } catch (e) { console.error('Chain view:', e); }
          if (!el.isConnected) return;
          if (!info || !info.ok) {
            wait.innerHTML = `<span><b>This part couldn't be opened here.</b><br>
              <a href="${esc(link.url)}" target="_blank" rel="noopener">Open it in ${esc(link.app.name)} ↗</a></span>`;
            return;
          }
          wait.hidden = true;
          panel.api = A; panel.info = info;
          if (panels[at] === panel) { drawSides(); if (o.onReady) o.onReady(i, frame); }
        }, { once: true });
      } else if (p.kind === 'work' && link && link.ok) {
        panel.el = card(`${link.app.emoji} <b>${esc(p.title)}</b><br>This part opens in ${esc(link.app.name)}.<br>
          <a class="big-btn" href="${esc(link.url)}" target="_blank" rel="noopener">Open it ↗</a>`);
      } else if (p.kind === 'done') {
        panel.el = card(`✅ <b>${esc(p.title)}</b><br>${esc(o.who)} opened this one. It keeps no work to send.`);
      } else {
        panel.el = card(`<b>${esc(p.title)}</b><br>${esc(o.who)} didn't open this one.`);
      }
      o.stage.insertBefore(panel.el, o.stage.querySelector('.flip'));
      return panel;
    }
    function quiet(panel) {
      if (!panel || !panel.frame) return;
      try { if (panel.api && panel.api.stop) panel.api.stop(); } catch (e) { /* fine */ }
      C.soundHush.hush(panel.frame);
    }
    function show(i) {
      if (i === at || i < 0 || i >= o.parts.length) return;
      const old = panels[at];
      if (old) { quiet(old); old.el.classList.add('off'); old.el.inert = true; }
      at = i;
      const panel = panels[i] || (panels[i] = build(i));
      panel.el.classList.remove('off');
      panel.el.inert = false;
      flip.draw(i);
      drawSides();
      if (o.onPart) o.onPart(i, o.parts[i]);
      if (panel.api && o.onReady) o.onReady(i, panel.frame);
    }
    // Rhythm Poetry work with both sides: Rhythm | Poem in the bar, for the part showing
    function drawSides() {
      const box = o.sides, panel = panels[at];
      if (!box) return;
      const info = panel && panel.info;
      box.hidden = !(info && panel.api && panel.api.showSide && info.sides && info.sides.length > 1);
      if (box.hidden) { box.innerHTML = ''; return; }
      box.innerHTML = info.sides.map(s => `<button type="button" data-side="${s}" class="${s === info.side ? 'on' : ''}" aria-pressed="${s === info.side}">${SIDE_WORD[s] || s}</button>`).join('');
    }
    if (o.sides) o.sides.addEventListener('click', e => {
      const b = e.target.closest('[data-side]'), panel = panels[at];
      if (!b || !panel || !panel.api || !panel.api.showSide) return;
      const now = panel.api.showSide(b.dataset.side);
      if (now) panel.info = Object.assign({}, panel.info, now);
      drawSides();
    });
    return { show, stopAll: () => panels.forEach(quiet), at: () => at };
  };
})();
