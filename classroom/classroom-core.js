/* The Classroom: pieces shared by the student page (index.html) and the teacher page (teacher.html).

   WHERE THE CONTENT LIVES
   lessons.json, next to this file, published with the site. It holds every class: its current
   lesson (the things students see when they tap the class) and its Filing Cabinet (older lessons).
   The teacher page keeps a draft in this browser (localStorage) and saves a new lessons.json to publish.
   Later, a mailbox server can replace the file: only Classroom.loadPublished() needs to change.

   LINKS
   Items are ordinary links from the Eagle View Music apps. A link on eagleviewmusic.com opens INSIDE the
   Classroom (a frame at the same address), so students never leave the page. Any other link opens in a
   new tab. */
(function () {
  'use strict';
  const C = window.Classroom = {};

  C.DRAFT_KEY = 'classroom_draft_v1';
  C.LAST_CLASS_KEY = 'classroom_last_class_v1';
  C.NAME_KEY = 'classroom_name_v1';

  // The mailbox (Claude Apps/classroom-mailbox, a Cloudflare Worker): students send work, the teacher reads it in inbox.html.
  C.MAILBOX = '/api';
  // Testing on this Mac only: localStorage classroom_mailbox_dev = 'http://localhost:8787' (launch entry classroom-mailbox-dev)
  try {
    const dev = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem('classroom_mailbox_dev');
    if (dev) C.MAILBOX = dev;
  } catch (e) { /* fine */ }

  C.COLORS = [
    { id: 'teal',   main: '#0d9488', soft: '#ccfbf1', ink: '#134e4a' },
    { id: 'purple', main: '#7c3aed', soft: '#ede9fe', ink: '#4c1d95' },
    { id: 'orange', main: '#ea580c', soft: '#ffedd5', ink: '#7c2d12' },
    { id: 'blue',   main: '#0284c7', soft: '#e0f2fe', ink: '#0c4a6e' },
    { id: 'pink',   main: '#db2777', soft: '#fce7f3', ink: '#831843' },
    { id: 'green',  main: '#16a34a', soft: '#dcfce7', ink: '#14532d' },
  ];
  C.color = id => C.COLORS.find(c => c.id === id) || C.COLORS[0];
  C.colorVars = id => { const c = C.color(id); return `--main:${c.main};--soft:${c.soft};--ink:${c.ink}`; };

  /* ---------- the apps, matched on the first folder of a link's path ---------- */
  const APPS = [
    { test: /^song writer\b/i,             name: 'Song Writer',          folder: 'Song Writer 3.5',            emoji: '🎼' },
    { test: /^rainbow-xylophone$/i,         name: 'Rainbow Xylophone',    folder: 'rainbow-xylophone',          emoji: '🌈' },
    { test: /^xylophone-play-along$/i,      name: 'Xylophone Play-Along', folder: 'xylophone-play-along',       emoji: '🎬' },
    { test: /^ostinato builder\b/i,         name: 'Ostinato Builder',     folder: 'Ostinato Builder 2.0',       emoji: '🥁' },
    { test: /^rhythm poetry\b/i,            name: 'Rhythm Poetry',        folder: 'Rhythm Poetry 2.0',          emoji: '📝' },
    { test: /^music stand$/i,               name: 'Music Stand',          folder: 'Music Stand',                emoji: '🎵' },
    { test: /^digital accordion$/i,         name: 'Digital Accordion',    folder: 'Digital Accordion',          emoji: '🪗' },
    { test: /^virtual-keyboard\b/i,         name: 'Virtual Keyboard',     folder: 'virtual-keyboard',           emoji: '🎹' },
    { test: /^solfege tower$/i,             name: 'Solfege Tower',        folder: 'Solfege Tower',              emoji: '🗼' },
    { test: /^melody reader$/i,             name: 'Melody Reader',                                              emoji: '📖' },
    { test: /^virtual-drum-kit$/i,          name: 'Virtual Drum Rack',    folder: 'virtual-drum-kit',           emoji: '🥁' },
    { test: /^virtual-chordophone$/i,       name: 'Virtual Chordophone',  folder: 'virtual-chordophone',        emoji: '🎸' },
    { test: /^stringed-instrument-tuner$/i, name: 'Tuner',                folder: 'stringed-instrument-tuner',  emoji: '🎻' },
    { test: /^bpm-tracker$/i,               name: 'BPM Tap Tempo',        folder: 'BPM-tracker',                emoji: '⏱️' },
    { test: /^recording-studio$/i,          name: 'Recording Studio',     folder: 'recording-studio',           emoji: '🎙️' },
    { test: /^vocal-booth$/i,               name: 'Vocal Booth',          folder: 'vocal-booth',                emoji: '🎤' },
    { test: /^virtual-orchestra$/i,         name: 'Virtual Orchestra',    folder: 'virtual-orchestra',          emoji: '🎺' },
    { test: /^virtual-recorder$/i,          name: 'Virtual Recorder',                                           emoji: '🎶' },
    { test: /^virtual-flute$/i,             name: 'Virtual Flute',                                              emoji: '🎶' },
    { test: /^virtual-clarinet$/i,          name: 'Virtual Clarinet',                                           emoji: '🎷' },
    { test: /^virtual-trumpet$/i,           name: 'Virtual Trumpet',                                            emoji: '🎺' },
    { test: /^ballet-builder$/i,            name: 'Ballet Builder',       folder: 'ballet-builder',             emoji: '🩰' },
  ];
  const ORCHESTRA = { flute: 'Virtual Flute', clarinet: 'Virtual Clarinet', trumpet: 'Virtual Trumpet', recorder: 'Virtual Recorder' };

  // segs = the decoded folders of the link's path. Returns { name, emoji, icon (url or null) }.
  C.appFor = function (segs, onSite) {
    if (!onSite) return { name: 'Web page', emoji: '🔗', icon: null };
    const first = segs[0] || '';
    const a = APPS.find(x => x.test.test(first));
    if (!a) return { name: 'Eagle View Music', emoji: '🦅', icon: null };
    let name = a.name;
    if (/^virtual-orchestra$/i.test(first) && ORCHESTRA[(segs[1] || '').toLowerCase()]) name = ORCHESTRA[segs[1].toLowerCase()];
    return { name, emoji: a.emoji, icon: a.folder ? '../' + encodeURI(a.folder) + '/icon.svg' : null };
  };

  /* Reads a pasted link. Returns { ok, url, onSite, local, framePath, app, rehomed } or { ok: false, problem }.
     framePath = the address to open inside the Classroom (same site), or null = open in a new tab.
     REHOMED (2026-12-07, the user: Melody Reader's link "opens it in a new tab. We'll want it to stay within the
     classroom"): a link to one of OUR apps made somewhere else — a preview on this computer (localhost), the
     musicapps4all.com twin, a github.io copy — opens the same app here, at the same path on this site, inside the
     Classroom (rehomed: true; the teacher page says so). Any other site still opens in a new tab. */
  C.parseLink = function (text) {
    let s = String(text || '').trim();
    if (!s) return { ok: false, problem: 'empty' };
    if (/^(www\.)?eagleviewmusic\.com(\/|$)/i.test(s)) s = 'https://' + s;
    let u;
    try { u = new URL(s); } catch (e) { return { ok: false, problem: 'notlink' }; }
    if (!/^https?:$/.test(u.protocol)) return { ok: false, problem: 'notlink' };
    const host = u.hostname.toLowerCase();
    const sameOrigin = u.origin === location.origin;
    const onSite = /(^|\.)eagleviewmusic\.com$/.test(host) || sameOrigin;
    const local = !onSite && (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(host) || host.endsWith('.localhost'));
    let segs = u.pathname.split('/').filter(Boolean).map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } });
    if (!onSite && (local || /(^|\.)musicapps4all\.com$/.test(host) || host.endsWith('.github.io'))) {
      // a github.io copy sits under its repository's folder: our app's folder is the next one
      const skip = host.endsWith('.github.io') && segs[1] && APPS.some(x => x.test.test(segs[1])) ? 1 : 0;
      if (segs[skip] && APPS.some(x => x.test.test(segs[skip]))) {
        const path = '/' + u.pathname.split('/').filter(Boolean).slice(skip).join('/') + (u.pathname.endsWith('/') ? '/' : '');
        segs = segs.slice(skip);
        const here = new URL(path + u.search + u.hash, location.origin);
        return { ok: true, url: here.href, onSite: true, local: false, rehomed: true, from: host, framePath: path + u.search + u.hash, app: C.appFor(segs, true) };
      }
    }
    return {
      ok: true, url: u.href, onSite, local,
      framePath: onSite ? u.pathname + u.search + u.hash : null,
      app: C.appFor(segs, onSite),
    };
  };

  /* ---------- a title from inside the link (song and lesson links carry their name) ---------- */
  function fromBase64Url(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s), out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  async function inflate(bytes, format) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(format));
    return new TextDecoder().decode(await new Response(stream).arrayBuffer());
  }
  function toBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  // the reverse of decodeValue: '~' + base64url of deflated JSON (plain base64url JSON where a browser can't deflate)
  async function encodeValue(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === 'undefined') return toBase64Url(bytes);
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
    return '~' + toBase64Url(new Uint8Array(await new Response(stream).arrayBuffer()));
  }
  async function decodeValue(v) {
    if (!v) return null;
    if (v.charAt(0) === '~') {   // the apps' short links: '~' + base64url of deflated JSON
      if (typeof DecompressionStream === 'undefined') return null;
      let bytes;
      try { bytes = fromBase64Url(v.slice(1)); } catch (e) { return null; }
      for (const format of ['deflate', 'deflate-raw']) {
        try { return JSON.parse(await inflate(bytes, format)); } catch (e) { /* try the next */ }
      }
      return null;
    }
    try { return JSON.parse(v); } catch (e) { /* not plain JSON */ }
    try { return JSON.parse(new TextDecoder().decode(fromBase64Url(v))); } catch (e) { /* not base64 JSON */ }
    return null;
  }
  function findTitle(obj) {
    let level = [obj];
    for (let depth = 0; depth < 4 && level.length; depth++) {
      const keys = depth < 2 ? ['title', 'songTitle', 'lessonTitle', 'songName', 'name'] : ['title', 'songTitle', 'lessonTitle'];
      for (const k of keys) for (const o of level) {
        const v = o && typeof o === 'object' && !Array.isArray(o) ? o[k] : null;
        if (typeof v === 'string' && v.trim() && v.length <= 80) return v.trim();
      }
      const next = [];
      for (const o of level) if (o && typeof o === 'object') for (const v of Object.values(o)) if (v && typeof v === 'object') next.push(v);
      level = next.slice(0, 300);
    }
    return null;
  }
  C.guessTitle = async function (url) {
    try {
      const u = new URL(url);
      const bags = [new URLSearchParams(u.hash.replace(/^#/, '')), u.searchParams];
      for (const bag of bags) for (const key of ['song', 'lesson', 'work', 'workspace', 'pair', 'layout', 'l']) {
        const v = bag.get(key);
        if (!v) continue;
        const t = findTitle(await decodeValue(v));
        if (t) return t;
      }
      for (const bag of bags) { const t = bag.get('title') || bag.get('name'); if (t && t.length <= 80) return t; }
      // Melody Reader's lesson links name the lesson in plain words: ?lesson=Hot+Cross+Buns&z=~…
      const named = u.searchParams.get('lesson');
      if (named && named.length <= 80 && named.charAt(0) !== '~') return named;
    } catch (e) { /* no title in this link */ }
    return null;
  };

  /* ---------- the data ---------- */
  C.uid = () => Math.random().toString(36).slice(2, 9);
  C.today = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  C.niceDate = (iso, long) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.toLocaleDateString(undefined, long ? { weekday: 'long', month: 'long', day: 'numeric' } : { month: 'short', day: 'numeric' });
  };
  C.newLesson = () => ({ id: C.uid(), title: '', note: '', date: C.today(), items: [] });
  C.newClass = (name, color) => ({ id: C.uid(), name, color, lesson: C.newLesson(), cabinet: [] });
  C.emptyData = () => ({ version: 1, published: null, classes: [C.newClass('6th Grade', 'teal'), C.newClass('5th Grade', 'purple')] });

  /* ---------- CHAINS (2026-12-06, the user: "the ability to chain activities together … I could set up one activity,
     and link it to another. In the student window, they would be working on one activity, and then could press a left
     or right arrow at the far centers of the window, and it would flip straight into the other activity … And when they
     send to teacher — the teacher sees it in the same way — flipping back and forth and then giving them one grade for
     the entire thing") ----------
     In lessons.json a chain is two or more things NEXT TO EACH OTHER in a lesson with the same `chain` id. The list
     stays flat, so a page that doesn't know chains (an old copy in a browser's cache) still shows every thing, one
     card each. A lone thing never keeps a chain id, and an id belongs to one run only (tidyChains). */
  // the lesson's things in blocks: a chain, or one thing on its own. [{ start, end (both counted from 0), chain }]
  C.chainBlocks = function (items) {
    const out = [];
    for (let i = 0; i < items.length;) {
      const id = items[i].chain;
      let end = i;
      while (id && end + 1 < items.length && items[end + 1].chain === id) end++;
      out.push({ start: i, end, chain: end > i ? id : null });
      i = end + 1;
    }
    return out;
  };
  // a Filing Cabinet entry that is ONE thing (or one chain), filed on its own (2026-12-06): students open it straight
  // from their drawer. More than one = a whole lesson filed as a folder (the way before).
  C.isThing = L => !!(L && L.items.length && C.chainBlocks(L.items).length === 1);
  // the things chained with this one (two or more, in order), or null
  C.chainAround = function (items, it) {
    const k = items.indexOf(it);
    const b = k < 0 ? null : C.chainBlocks(items).find(x => k >= x.start && k <= x.end);
    return b && b.chain ? items.slice(b.start, b.end + 1) : null;
  };
  // in place: a thing on its own loses its chain id; an id seen in an earlier run gets a new one. Returns items.
  C.tidyChains = function (items) {
    const used = new Set();
    C.chainBlocks(items).forEach(b => {
      if (!b.chain) { if (items[b.start].chain) delete items[b.start].chain; return; }
      let id = b.chain;
      if (used.has(id)) { id = C.uid(); for (let i = b.start; i <= b.end; i++) items[i].chain = id; }
      used.add(id);
    });
    return items;
  };

  /* What a student sends from a chain: ONE message whose link is the Classroom's own chain link,
     <classroom>/#chain=~… = { v: 1, kind: 'chain', title, parts: [{ title, app, kind, link, item }] }, each part
     what that thing sends on its own: kind 'work' + its work link, 'done' (opened, an app that keeps no work) or
     'none' (not opened). The mailbox keeps it as it keeps any link (no change to it); the Inbox and 📁 My Work open
     it as the chain, with the same arrows. */
  C.chainLink = async function (chain) {
    return new URL('./', location.href).href + '#chain=' + await encodeValue(chain);
  };
  C.isChainLink = function (url) {
    if (typeof url !== 'string' || !/[#&]chain=/.test(url)) return false;
    const p = C.parseLink(url);
    return !!(p.ok && p.onSite && /(^|&)chain=/.test(new URL(p.url).hash.replace(/^#/, '')));
  };
  /* STATS (2026-12-07, Melody Reader's assignments: Melody Reader Design/CLASSROOM-STATS.md): what a student sends
     from an app that keeps a TABLE of their practice — one message whose link is the Classroom's own
     <classroom>/#app=<the app's name>&stats=~… = the app's card, already worked out:
       { v: 1, kind: 'table', app, id, title, note, counts: [{ label, got, want, ok }], todo, done,
         cols: [{ label, goal }], next: { n, text } | null, rows: [{ n, star, cells: [{ t, ok } | { strip: [0|1] }] }],
         foot, link (the assignment, to open the music), made,
         plays, best: { sc, n, mn, on, tp, sp } (2026-12-09), runs: [{ n, at, sc, mn, on, tp, sp }] newest first (2026-12-09) }
     The Classroom only draws it (stats.js), so any app can send one; the mailbox keeps it as any link. */
  C.statsLink = async function (card) {
    return new URL('./', location.href).href + '#app=' + encodeURIComponent(card.app || '') + '&stats=' + await encodeValue(card);
  };
  const hashOf = url => { try { return new URLSearchParams(new URL(url).hash.replace(/^#/, '')); } catch (e) { return new URLSearchParams(); } };
  C.isStatsLink = function (url) {
    if (typeof url !== 'string' || !/[#&]stats=/.test(url)) return false;
    const p = C.parseLink(url);
    return !!(p.ok && p.onSite && hashOf(p.url).get('stats'));
  };
  // the app a stats link came from, without reading the card (the Inbox's lines are drawn at once)
  C.statsApp = function (url) {
    const name = hashOf(url).get('app') || '';
    const a = APPS.find(x => x.name === name);
    return a ? { name: a.name, emoji: a.emoji, icon: a.folder ? '../' + encodeURI(a.folder) + '/icon.svg' : null } : { name: name || 'Stats', emoji: '📊', icon: null };
  };
  C.readStats = async function (url) {
    try { return C.cleanStats(await decodeValue(hashOf(url).get('stats'))); } catch (e) { return null; }
  };
  // a card made safe to draw (from a link, or straight from the app in the frame)
  const nums = (o, keys) => keys.reduce((out, k) => { const v = o[k]; out[k] = v == null || v === '' || !isFinite(+v) ? null : +v; return out; }, {});
  C.cleanStats = function (d) {
    try {
      if (!d || d.kind !== 'table' || !Array.isArray(d.cols) || !Array.isArray(d.rows)) return null;
      const s = (v, max) => (typeof v === 'string' ? v : v == null ? '' : String(v)).slice(0, max);
      const ok = v => (v === true ? true : v === false ? false : undefined);
      const cols = d.cols.slice(0, 20).map(c => ({ label: s(c && c.label, 40), goal: s(c && c.goal, 60) }));
      return {
        app: s(d.app, 60), id: s(d.id, 40), title: s(d.title, 120) || 'Stats', note: s(d.note, 400), todo: s(d.todo, 400), done: d.done === true, foot: s(d.foot, 300),
        counts: (Array.isArray(d.counts) ? d.counts : []).slice(0, 6).map(c => ({ label: s(c && c.label, 40), got: +(c && c.got) || 0, want: +(c && c.want) || 0, ok: !!(c && c.ok) })),
        cols,
        next: d.next && typeof d.next === 'object' ? { n: +d.next.n || 0, text: s(d.next.text, 120) } : null,
        rows: d.rows.slice(0, 200).map(r => ({ n: +(r && r.n) || 0, star: !!(r && r.star),
          cells: (Array.isArray(r && r.cells) ? r.cells : []).slice(0, cols.length).map(c => c && Array.isArray(c.strip)
            ? { strip: c.strip.slice(0, 60).map(x => (x ? 1 : 0)) } : { t: s(c && c.t, 40), ok: ok(c && c.ok) }) })),
        link: /^https?:\/\//i.test(d.link || '') ? s(d.link, 20000) : '',
        made: s(d.made, 40),
        // (2026-12-09, the boards) how many play-throughs, and the best one { sc, n, mn, on, tp, sp } (numbers or null)
        plays: Math.max(0, +d.plays || 0) || d.rows.length,
        best: d.best && typeof d.best === 'object' && isFinite(+d.best.sc) && d.best.sc !== null ? nums(d.best, ['sc', 'n', 'mn', 'on', 'tp', 'sp']) : null,
        // (2026-12-09, the stats sheet) every play-through as numbers, newest first: [{ n, at, sc, mn, on, tp, sp }]
        // (a card from before has none: stats.js reads its table instead)
        runs: Array.isArray(d.runs) ? d.runs.slice(0, 200).filter(r => r && typeof r === 'object').map(r => nums(r, ['n', 'at', 'sc', 'mn', 'on', 'tp', 'sp'])) : null
      };
    } catch (e) { return null; }
  };

  /* THE SEND SWITCH (2026-12-09, Melody Reader Design/CLASSROOM-BOARDS.md §5): a Melody Reader ASSIGNMENT (a link
     made with its Set up for students) waits for the teacher's switch, alone or in a chain. Its link says so: the
     assignment `a` is in Melody Reader's short `z=~…` (deflated, as decodeValue reads) or a long link's `a=`.
     → a promise of { id, name } or null. Remembered per link. */
  const mrSeen = new Map();
  C.mrAssignment = function (url) {
    if (mrSeen.has(url)) return mrSeen.get(url);
    const p = (async () => {
      const link = C.parseLink(url);
      if (!link.ok || link.app.name !== 'Melody Reader') return null;
      let q;
      try { q = new URL(link.url).searchParams; } catch (e) { return null; }
      let a = null;
      if (q.get('z')) { const d = await decodeValue(q.get('z')); a = d && d.a; }
      else if (q.get('a')) a = await decodeValue(q.get('a'));
      return a && typeof a === 'object' && typeof a.id === 'string' && a.id ? { id: a.id.slice(0, 40), name: String(a.name || '').slice(0, 120) } : null;
    })().catch(() => null);
    mrSeen.set(url, p);
    return p;
  };
  // how many play-throughs this computer has of a Melody Reader assignment: its record, read directly (same site;
  // Melody Reader's js/assign.js KEY has the shape) — the bar's "3 of 5 songs" needs no song open
  C.mrPlays = function (id) {
    try {
      const d = JSON.parse(localStorage.getItem('rainbow_reader_assignments_v1') || 'null'), r = d && d.a && d.a[id];
      return r && Array.isArray(r.rows) ? r.rows.length : 0;
    } catch (e) { return 0; }
  };

  C.readChain = async function (url) {
    try {
      const raw = new URLSearchParams(new URL(url).hash.replace(/^#/, '')).get('chain');
      const d = await decodeValue(raw);
      if (!d || !Array.isArray(d.parts) || !d.parts.length) return null;
      const s = (v, max) => (typeof v === 'string' ? v : '').slice(0, max);
      return { title: s(d.title, 200), parts: d.parts.slice(0, 30).map(p => ({
        title: s(p && p.title, 120) || 'Activity', app: s(p && p.app, 60), item: s(p && p.item, 200),
        kind: ['work', 'done', 'none'].includes(p && p.kind) ? p.kind : 'none',
        link: /^https?:\/\//i.test((p && p.link) || '') ? p.link : '' })) };
    } catch (e) { return null; }
  };

  /* ONE THING, SENT AGAIN (2026-12-10, the user: "students sometimes press Send to teacher multiple times, giving me
     basically updates to their assignment. So the only one that needs a grade is the last one … when a student sends
     multiple things from the same lesson, can it be grouped together — where it's basically the latest one, but the
     option to expand"). Which thing a send is for, so the Inbox (per student) and 📁 My Work show one line per thing:
     the newest send, the others under it. Sends carry no id of the thing they came from, so it is read from what
     every send, and the mailbox's short summary of older work, has: the class it was sent from + what was sent (`item`:
     the thing's or the work's title, a chain's titles; a Melody Reader table's counts after " · 📊" left out), cut
     where the summary cuts it (100). Grouped by thing, not by lesson: two things in one lesson each want a grade.
     '' = not grouped (a plain message is its own). */
  C.sendThing = function (m) {
    const what = C.sendWhat(m);
    return what ? (m.classId || m.className || '') + '|' + what : '';
  };
  // what was sent, from whichever class box (the Inbox's Bins check: one class of students may send from two boxes)
  C.sendWhat = function (m) {
    if (!m || (m.kind !== 'work' && m.kind !== 'done')) return '';
    return String(m.item || '').slice(0, 100).split(' · 📊')[0].trim().replace(/\s+/g, ' ').toLowerCase();
  };
  // the same, to show: as it was typed (a Melody Reader table's counts left out)
  C.sendLabel = m => String((m && m.item) || '').split(' · 📊')[0].trim();
  /* list (newest first) → [{ key, head (the newest), earlier: [the rest, newest first] }], in the list's order, each
     thing where its newest send is. keyOf(m) → '' = on its own. */
  C.groupSends = function (list, keyOf) {
    const out = [], byKey = new Map();
    list.forEach(m => {
      const k = keyOf(m), g = k && byKey.get(k);
      if (g) { g.earlier.push(m); return; }
      const n = { key: k || 'one|' + m.id, head: m, earlier: [] };
      if (k) byKey.set(k, n);
      out.push(n);
    });
    return out;
  };

  // Makes any loaded file safe to use: fills what is missing, drops what is broken.
  C.clean = function (raw) {
    const str = (v, max) => (typeof v === 'string' ? v : '').slice(0, max || 500);
    const item = it => {
      if (!(it && typeof it === 'object' && typeof it.url === 'string' && it.url)) return null;
      const out = { id: str(it.id, 20) || C.uid(), title: str(it.title, 120), url: it.url.slice(0, 20000), note: str(it.note, 300) };
      if (str(it.chain, 20)) out.chain = str(it.chain, 20);   // CHAINS (only written when linked, so older files stay the same)
      return out;
    };
    const lesson = l => {
      l = l && typeof l === 'object' ? l : {};
      const out = { id: str(l.id, 20) || C.uid(), title: str(l.title, 120), note: str(l.note, 1000),
        date: /^\d{4}-\d{2}-\d{2}$/.test(l.date) ? l.date : C.today(), items: C.tidyChains((Array.isArray(l.items) ? l.items : []).map(item).filter(Boolean)) };
      if (l.sendBack === true) out.sendBack = true;   // students see "Send to Mr. Walby" (only written when on, so older files stay the same)
      if (str(l.from, 120)) out.from = str(l.from, 120);   // a Filing Cabinet entry of one thing: the lesson it was filed from (2026-12-06)
      return out;
    };
    const classes = (raw && Array.isArray(raw.classes) ? raw.classes : []).filter(c => c && typeof c === 'object').map(c => ({
      id: str(c.id, 20) || C.uid(), name: str(c.name, 60) || 'Class', color: C.color(c.color).id,
      lesson: lesson(c.lesson), cabinet: (Array.isArray(c.cabinet) ? c.cabinet : []).map(lesson),
    }));
    return { version: 1, published: typeof (raw && raw.published) === 'string' ? raw.published : null, classes };
  };

  // The published file. The ?t= makes sure a fresh copy comes back, not one the browser or the site kept.
  C.loadPublished = async function () {
    const r = await fetch('lessons.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('lessons.json: ' + r.status);
    return C.clean(await r.json());
  };

  /* Talks to the mailbox. Resolves { ok, status, body }; a network failure (no answer at all, e.g. the school
     network blocks the address) resolves { ok: false, status: 0, blocked: true }. */
  C.mailboxReady = () => !/MAILBOX-SUBDOMAIN/.test(C.MAILBOX);
  C.mailbox = async function (path, opts) {
    const o = opts || {};
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), o.timeout || 15000);
    const headers = {};
    if (o.body) headers['Content-Type'] = 'application/json';
    if (o.password) headers['Authorization'] = 'Bearer ' + o.password;
    try {
      const res = await fetch(C.MAILBOX + path, { method: o.method || 'GET', headers, body: o.body ? JSON.stringify(o.body) : undefined,
        signal: ctrl.signal, cache: 'no-store' });
      let body = null;
      try { body = await res.json(); } catch (e) { /* no JSON */ }
      return { ok: res.ok, status: res.status, body: body || {} };
    } catch (e) {
      return { ok: false, status: 0, blocked: true, body: {} };
    } finally { clearTimeout(timer); }
  };

  C.readDraft = function () {
    try {
      const d = JSON.parse(localStorage.getItem(C.DRAFT_KEY) || 'null');
      return d && d.data ? { data: C.clean(d.data), basedOn: d.basedOn || null } : null;
    } catch (e) { return null; }
  };
  C.writeDraft = function (draft) {
    try { localStorage.setItem(C.DRAFT_KEY, JSON.stringify(draft)); return true; } catch (e) { return false; }
  };

  // Content only (what students would see), for "is the draft the same as the site?"
  C.sameContent = (a, b) => !!a && !!b && JSON.stringify(a.classes) === JSON.stringify(b.classes);

  C.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // Icon markup for an item's app.
  C.iconHtml = app => (app.icon
    ? `<img src="${C.esc(app.icon)}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${app.emoji}'}))">`
    : `<span>${app.emoji}</span>`);
})();
