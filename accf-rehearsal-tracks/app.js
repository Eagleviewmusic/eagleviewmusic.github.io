/* Rehearsal Tracks: pick a voice part, play the songs.
   The audio files in a/ are scrambled; this page fetches one, unscrambles it in memory and plays
   it from there. There is no <audio controls> on the page, so the browser's own Download / Save
   audio menus never appear. */
(() => {
  'use strict';
  const D = window.RT_DATA;
  const app = document.getElementById('app');
  const LAST = 'rt.lastPart';

  const byKey = Object.fromEntries(D.parts.map((p) => [p.key, p]));
  const VIEWS = {};
  D.parts.forEach((p) => { VIEWS[p.slug] = { type: 'part', part: p, hex: p.hex }; });
  VIEWS[D.full.slug] = { type: 'full', hex: D.full.hex };
  VIEWS[D.accompaniment.slug] = { type: 'acc', hex: D.accompaniment.hex };

  const TRACKS = new Map();
  D.songs.forEach((song) => song.tracks.forEach((t) => { if (t.id) TRACKS.set(t.id, { t, song }); }));
  // A song with nothing to play yet (every track still "coming soon").
  const allSoon = (song) => song.soon || !song.tracks.some((t) => !t.soon);

  /* ---------- small helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };

  const ICON = {
    play: '<svg class="ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.6v12.8a1 1 0 0 0 1.53.85l10.1-6.4a1 1 0 0 0 0-1.7L9.53 4.75A1 1 0 0 0 8 5.6z"/></svg>',
    pause: '<svg class="ic-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
    spin: '<svg class="ic-spin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="34 100"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 5.4 14 4l-8 8 8 8 1.4-1.4L8.8 12z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.6-13H11v6.3l5 3 .8-1.3-4.2-2.5V7z"/></svg>',
  };
  const PP = ICON.play + ICON.pause + ICON.spin;

  /* ---------- describing a track ---------- */
  function partNames(keys) { return keys.map((k) => byKey[k].name).join(' + '); }

  function describe(t, view) {
    const part = view && view.type === 'part' ? view.part : null;
    switch (t.kind) {
      case 'part': return { sub: partNames(t.parts), hex: part && t.parts.includes(part.key) ? part.hex : byKey[t.parts[0]].hex };
      case 'full': return { sub: 'Full performance (all parts)', hex: D.full.hex };
      case 'acc': return { sub: t.label, hex: D.accompaniment.hex };
      case 'accMelody': return { sub: t.long || t.label, hex: D.accompaniment.hex };
      case 'diction': return { sub: t.long || t.label, hex: part ? part.hex : D.full.hex };
      default: return { sub: '', hex: D.full.hex };
    }
  }

  function chipLabel(t) {
    if (t.kind === 'full') return 'Full performance';
    if (t.kind === 'diction') return 'Diction';
    return t.label;
  }

  /* ---------- home ---------- */
  function pickButton(slug, name, sub, hex, extra) {
    const mine = store.get(LAST) === slug;
    return `<a class="pick ${extra || ''}${mine ? ' is-mine' : ''}" href="#${slug}" style="--c:${hex}">
      <span class="pick-name">${esc(name)}</span>${sub ? ` <span class="pick-sub">(${esc(sub)})</span>` : ''}
      ${mine ? '<span class="pick-badge">Your part</span>' : ''}</a>`;
  }

  function renderHome() {
    const groups = [];
    D.parts.forEach((p) => {
      let g = groups.find((x) => x.name === p.group);
      if (!g) groups.push(g = { name: p.group, parts: [] });
      g.parts.push(p);
    });
    const sched = D.rehearsals.map((r) => {
      const songs = D.songs.filter((s) => s.rehearsal === r.n);
      return `<div class="sched">
        <h3>${esc(r.title)}</h3><p class="sched-date">${esc(r.date)}</p>
        <ul>${songs.map((s) => `<li>${esc(s.title)}${allSoon(s) ? ' <em>(coming soon)</em>' : ''}</li>`).join('')}</ul>
      </div>`;
    }).join('');

    app.innerHTML = `
      <header class="home-head">
        <h1>${esc(D.title)}</h1>
        <p class="lead">Choose your voice part.</p>
      </header>
      <nav class="picks" aria-label="Voice parts">
        ${pickButton(D.full.slug, D.full.name, D.full.note, D.full.hex, 'pick-wide')}
        <div class="pick-groups">
          ${groups.map((g) => `<section class="pick-group" aria-label="${esc(g.name)}">
            <h2>${esc(g.name)}</h2>
            ${g.parts.map((p) => pickButton(p.slug, p.name, p.color, p.hex)).join('')}
          </section>`).join('')}
        </div>
        ${pickButton(D.accompaniment.slug, D.accompaniment.name, '', D.accompaniment.hex, 'pick-wide pick-light')}
      </nav>
      <section class="schedule" aria-label="Rehearsals">${sched}</section>`;
  }

  /* ---------- a list (one part, Full Performance or Accompaniment) ---------- */
  function soonRow(song, text, extras, slug) {
    return `<li class="song is-soon">
      <div class="song-btn"><span class="pp">${ICON.note}</span>
        <span class="song-text"><span class="song-title">${esc(song.title)}</span></span>
        <span class="soon-badge">${esc(text)}</span></div>
      ${extras && extras.length ? `<div class="extras">${extras.map((t) => chip(t, song, slug)).join('')}</div>` : ''}</li>`;
  }

  function chip(t, song, slug) {
    if (t.soon) {
      return `<span class="chip is-soon" title="Coming soon" aria-label="${esc(song.title)}: ${esc(chipLabel(t))}, coming soon"><span class="chip-pp">${ICON.clock}</span>${esc(chipLabel(t))}</span>`;
    }
    const d = describe(t, VIEWS[slug]);
    return `<button type="button" class="chip" data-tid="${t.id}" data-view="${slug}" style="--c:${d.hex}"
      aria-label="Play ${esc(song.title)}: ${esc(d.sub)}"><span class="chip-pp">${PP}</span>${esc(chipLabel(t))}</button>`;
  }

  function songRow(song, view, slug) {
    if (song.soon) return soonRow(song, 'Coming soon!');
    const of = (kind) => song.tracks.filter((t) => t.kind === kind);
    let main, extras = [], sub = '';
    if (view.type === 'part') {
      const key = view.part.key;
      main = song.tracks.find((t) => t.kind === 'part' && t.parts.includes(key));
      if (!main) return soonRow(song, 'No track yet');
      const others = main.parts.filter((k) => k !== key);
      if (others.length) {
        sub = 'with ' + others.map((k) => `<span class="dot" style="--c:${byKey[k].hex}"></span>${esc(byKey[k].name)}`).join(', ');
      }
      extras = [of('full')[0], of('acc')[0], of('accMelody')[0],
        song.tracks.find((t) => t.kind === 'diction' && t.parts.includes(key))].filter(Boolean);
    } else if (view.type === 'full') {
      main = of('full')[0];
      if (!main) return soonRow(song, 'Coming soon!');
    } else {
      main = of('acc')[0];
      if (!main) return soonRow(song, 'No accompaniment track');
      extras = of('accMelody');
    }
    if (main.soon) return soonRow(song, 'Coming soon!', extras, slug);
    const d = describe(main, view);
    return `<li class="song">
      <button type="button" class="song-btn" data-tid="${main.id}" data-view="${slug}" style="--c:${d.hex}"
        aria-label="Play ${esc(song.title)}: ${esc(d.sub)}">
        <span class="pp">${PP}</span>
        <span class="song-text"><span class="song-title">${esc(song.title)}</span>${sub ? `<span class="song-sub">${sub}</span>` : ''}</span>
        <span class="dur">${fmt(main.dur)}</span>
      </button>
      ${extras.length ? `<div class="extras">${extras.map((t) => chip(t, song, slug)).join('')}</div>` : ''}
    </li>`;
  }

  function renderList(slug, view) {
    let name, sub = '', lead;
    if (view.type === 'part') {
      name = view.part.name; sub = view.part.color;
      lead = 'Your part in every song. The small buttons play the full song, the accompaniment and more.';
      store.set(LAST, slug);
    } else if (view.type === 'full') {
      name = D.full.name; sub = D.full.note;
      lead = 'Every part singing together.';
    } else {
      name = D.accompaniment.name;
      lead = 'Just the accompaniment, to sing your part along with.';
    }
    app.innerHTML = `
      <header class="list-head${view.type === 'acc' ? ' is-light' : ''}" style="--c:${view.hex}">
        <a class="back" href="#">${ICON.back}All parts</a>
        <h1><span class="list-name">${esc(name)}</span>${sub ? ` <span class="list-sub">(${esc(sub)})</span>` : ''}</h1>
      </header>
      <p class="list-lead">${esc(lead)}</p>
      <div class="rehearsals">
        ${D.rehearsals.map((r) => `<section class="rehearsal">
          <header class="reh-head"><h2>${esc(r.title)}</h2><p>${esc(r.date)}</p></header>
          <ol class="songs">${D.songs.filter((s) => s.rehearsal === r.n).map((s) => songRow(s, view, slug)).join('')}</ol>
        </section>`).join('')}
      </div>`;
    document.title = `${name} · ${D.title}`;
  }

  function route() {
    const slug = location.hash.replace(/^#\/?/, '');
    const view = VIEWS[slug];
    if (view) renderList(slug, view);
    else { renderHome(); document.title = D.title; }
    window.scrollTo(0, 0);
    syncButtons();
  }

  /* ---------- audio ---------- */
  const audio = new Audio();
  audio.preload = 'auto';
  audio.preservesPitch = true; audio.webkitPreservesPitch = true; audio.mozPreservesPitch = true;

  let cur = null;          // { id, song, t, view, desc }
  let loadingId = null;
  let loadPct = 0;
  let token = 0;
  let speed = 1;
  let unlocked = false;
  const blobs = new Map(); // id -> object URL, most recent last
  const MAX_BLOBS = 6;

  // Same keystream as _tools/build.mjs. XOR undoes itself.
  function unscramble(buf, id) {
    let h = 2166136261 >>> 0;
    const seed = 'rt:' + id;
    for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    let x = h || 1;
    const words = buf.length >> 2;
    const u32 = new Uint32Array(buf.buffer, buf.byteOffset, words);
    for (let i = 0; i < words; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; u32[i] ^= x; }
    for (let i = words * 4; i < buf.length; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; buf[i] ^= x & 255; }
    return buf;
  }

  // Audio endings so the server labels the files as audio (same table as _tools/build.mjs).
  // The bytes inside are scrambled: the file does not play on its own.
  const EXT = { 'audio/mpeg': '.mp3', 'audio/mp4': '.m4a' };

  async function fetchBytes(t, onProgress) {
    const res = await fetch('a/' + t.id + (EXT[t.mime] || '.m4a'));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const total = +res.headers.get('Content-Length') || 0;
    if (!res.body || !res.body.getReader || !total) return new Uint8Array(await res.arrayBuffer());
    const reader = res.body.getReader();
    const chunks = []; let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value); got += value.length;
      onProgress(Math.min(got / total, 0.99));
    }
    const out = new Uint8Array(got); let o = 0;   // fresh buffer, offset 0, so it is 4-byte aligned
    for (const c of chunks) { out.set(c, o); o += c.length; }
    return out;
  }

  async function urlFor(t, onProgress) {
    if (blobs.has(t.id)) { const u = blobs.get(t.id); blobs.delete(t.id); blobs.set(t.id, u); return u; }
    const bytes = unscramble(await fetchBytes(t, onProgress), t.id);
    const url = URL.createObjectURL(new Blob([bytes], { type: t.mime }));
    blobs.set(t.id, url);
    for (const [id, u] of blobs) {
      if (blobs.size <= MAX_BLOBS) break;
      if (id === t.id || (cur && cur.id === id)) continue;
      URL.revokeObjectURL(u); blobs.delete(id);
    }
    return url;
  }

  // iPhones only let a page start sound from inside a tap. Starting a silent sound on the first tap
  // unlocks the player so the real track can start once it has loaded.
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    const n = 800, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 16000, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
    audio.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
    const p = audio.play();
    if (p && p.catch) p.catch(() => {});
  }

  async function play(id, slug) {
    const hit = TRACKS.get(id);
    if (!hit) return;
    if (cur && cur.id === id && loadingId !== id) { toggle(); return; }
    unlock();
    const view = VIEWS[slug];
    const my = ++token;
    cur = { id, song: hit.song, t: hit.t, view, desc: describe(hit.t, view) };
    loadingId = id; loadPct = 0;
    audio.pause();
    showPlayer();
    syncAll();
    try {
      const url = await urlFor(hit.t, (p) => { if (my === token) { loadPct = p; syncInfo(); } });
      if (my !== token) return;
      audio.src = url;
      audio.defaultPlaybackRate = speed; audio.playbackRate = speed;
      audio.loop = repeatBtn.getAttribute('aria-pressed') === 'true';
      loadingId = null;
      await audio.play();
    } catch (e) {
      if (my !== token) return;
      loadingId = null;
      if (e && e.name === 'NotAllowedError') setMsg('');     // the play button in the bar will start it
      else setMsg('This track didn’t load. Check the internet connection and press play again.');
      if (!(e && e.name === 'NotAllowedError')) cur.failed = true;
    }
    if (my === token) syncAll();
  }

  function toggle() {
    if (!cur || loadingId) return;
    if (cur.failed) { const { id, view } = cur; cur = null; play(id, slugOf(view)); return; }
    if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(() => {}); } else audio.pause();
  }

  function slugOf(view) { return Object.keys(VIEWS).find((k) => VIEWS[k] === view) || ''; }

  function stop() {
    token++;
    audio.pause();
    cur = null; loadingId = null;
    player.hidden = true; document.body.classList.remove('has-player');
    syncButtons();
    if ('mediaSession' in navigator) navigator.mediaSession.metadata = null;
  }

  /* ---------- the player bar ---------- */
  const player = document.getElementById('player');
  const q = (s) => player.querySelector(s);
  const titleEl = q('.pl-title'), subEl = q('.pl-sub'), swatch = q('.pl-swatch');
  const playBtn = q('.pl-play'), range = q('.pl-range'), timeEl = q('.pl-time'), durEl = q('.pl-dur');
  const repeatBtn = q('.pl-repeat');
  let msg = '';
  let dragging = false;

  // Keep room under the page for the player bar, whatever height its layout gives it.
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (!player.hidden) document.body.style.setProperty('--player-h', player.offsetHeight + 'px');
    }).observe(player);
  }

  function setMsg(m) { msg = m; syncInfo(); }

  function showPlayer() {
    msg = '';
    player.hidden = false;
    document.body.classList.add('has-player');
    const d = cur.desc;
    swatch.style.setProperty('--c', d.hex);
    player.style.setProperty('--c', d.hex);
    titleEl.textContent = cur.song.title;
    range.max = String(cur.t.dur || 100);
    range.value = '0';
    durEl.textContent = fmt(cur.t.dur);
    timeEl.textContent = '0:00';
    paintRange();
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: cur.song.title, artist: d.sub, album: D.title });
    }
  }

  function syncInfo() {
    if (!cur) return;
    subEl.classList.toggle('is-msg', !!msg);
    if (msg) subEl.textContent = msg;
    else if (loadingId) subEl.textContent = `${cur.desc.sub} · Loading${loadPct ? ' ' + Math.round(loadPct * 100) + '%' : '…'}`;
    else subEl.textContent = cur.desc.sub;
  }

  function paintRange() {
    const max = +range.max || 1;
    range.style.setProperty('--p', (Math.min(+range.value / max, 1) * 100).toFixed(2) + '%');
  }

  function syncTime() {
    // While a track loads, the element may still hold the silent unlock sound or the last track:
    // leave the bar on the new track's length until its own audio is in.
    if (!cur || dragging || loadingId) { paintRange(); return; }
    const d = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : cur.t.dur;
    if (Math.abs(+range.max - d) > 0.05) { range.max = String(d); durEl.textContent = fmt(d); }
    range.value = String(audio.currentTime); timeEl.textContent = fmt(audio.currentTime);
    paintRange();
  }

  function syncButtons() {
    const playing = cur && !loadingId && !audio.paused;
    document.querySelectorAll('[data-tid]').forEach((b) => {
      const me = cur && b.dataset.tid === cur.id;
      b.classList.toggle('is-current', !!me);
      b.classList.toggle('is-loading', !!(me && loadingId));
      b.classList.toggle('is-playing', !!(me && playing));
      b.closest('.song') && b.classList.contains('song-btn') && b.closest('.song').classList.toggle('is-current', !!me);
    });
    player.classList.toggle('is-loading', !!loadingId);
    player.classList.toggle('is-playing', !!playing);
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : (cur ? 'paused' : 'none');
  }

  function syncAll() { syncInfo(); syncTime(); syncButtons(); }

  ['play', 'pause', 'ended', 'waiting', 'playing'].forEach((ev) => audio.addEventListener(ev, syncButtons));
  ['timeupdate', 'durationchange', 'seeked'].forEach((ev) => audio.addEventListener(ev, syncTime));
  audio.addEventListener('error', () => {
    if (!cur || loadingId || !audio.src.startsWith('blob:') || !blobs.has(cur.id)) return;
    cur.failed = true;
    setMsg('This track couldn’t play here. Press play to try again.');
    syncButtons();
  });

  playBtn.addEventListener('click', toggle);
  q('.pl-back').addEventListener('click', () => { if (cur && !loadingId) audio.currentTime = Math.max(0, audio.currentTime - 5); });
  q('.pl-close').addEventListener('click', stop);

  range.addEventListener('input', () => {
    dragging = true;
    timeEl.textContent = fmt(+range.value);
    paintRange();
  });
  range.addEventListener('change', () => {
    dragging = false;
    if (cur && !loadingId) audio.currentTime = +range.value;
    syncTime();
  });

  player.querySelectorAll('[data-rate]').forEach((b) => b.addEventListener('click', () => {
    speed = +b.dataset.rate;
    audio.defaultPlaybackRate = speed; audio.playbackRate = speed;
    audio.preservesPitch = true; audio.webkitPreservesPitch = true;
    player.querySelectorAll('[data-rate]').forEach((x) => x.classList.toggle('on', x === b));
  }));

  repeatBtn.addEventListener('click', () => {
    const on = repeatBtn.getAttribute('aria-pressed') !== 'true';
    repeatBtn.setAttribute('aria-pressed', String(on));
    audio.loop = on;
  });

  if ('mediaSession' in navigator) {
    const set = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) { /* unsupported */ } };
    set('play', () => { if (cur && audio.paused) toggle(); });
    set('pause', () => { if (cur && !audio.paused) toggle(); });
    set('seekbackward', () => { if (cur) audio.currentTime = Math.max(0, audio.currentTime - 5); });
    set('stop', stop);
  }

  /* ---------- clicks, keys ---------- */
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tid]');
    if (b) { e.preventDefault(); play(b.dataset.tid, b.dataset.view); }
  });

  document.addEventListener('keydown', (e) => {
    if (!cur || e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (e.key === ' ' && tag !== 'button' && tag !== 'a' && tag !== 'input') { e.preventDefault(); toggle(); }
    if (tag === 'input') return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); if (!loadingId) audio.currentTime = Math.max(0, audio.currentTime - 5); }
    if (e.key === 'ArrowRight') { e.preventDefault(); if (!loadingId) audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5); }
  });

  // No right-click menu (it is where "Save as" lives on most pages).
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('hashchange', route);
  route();
})();
