/* ==========================================================================
   Melody Reader — core.js
   --------------------------------------------------------------------------
   The RR namespace and what every other file leans on:

     the bars      thirteen of them, C4 to A5 — id, letter, key, colour,
                   frequency, staff step, height (ENGINE §2.1). High A
                   joined 2026-10-11 (the user's: most school xylophones
                   go up to it): its key is + (Shift and =)
     storage       versioned localStorage keys, every read and write in
                   try/catch; a missing or unreadable key means defaults,
                   never an error (ENGINE §2.4)
     the device    sound, points, stars, folded notes, the current practice
     small helpers $, esc, starsHtml, toast, ask (a yes/no window)
   ========================================================================== */
(function () {
  'use strict';
  const RR = window.RR = window.RR || {};

  RR.$ = sel => document.querySelector(sel);
  RR.now = () => performance.now();
  RR.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  RR.clone = o => JSON.parse(JSON.stringify(o));
  /* a text cut to n places, never through the middle of an emoji (it takes two): half of one shows as a broken letter,
     and a link can't be made with it (2026-12-26: "Making the link…" for ever). Halves already there are dropped */
  RR.clip = (s, n) => String(s == null ? '' : s).slice(0, n).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g, c => c.length === 2 ? c : '');

  /* ---- the bars ---- */
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  // Rainbow Xylophone's own bar colours (Tailwind red-500 … purple-500)
  const COLOUR = { C: '#ef4444', D: '#f97316', E: '#facc15', F: '#22c55e', G: '#2dd4bf', A: '#3b82f6', B: '#a855f7' };
  const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', '+'];
  const SEMI = [0, 2, 4, 5, 7, 9, 11];
  RR.LETTERS = LETTERS;
  RR.COLOUR = COLOUR;
  RR.INK = '#2b1d16';
  RR.KEYS = KEYS;
  RR.BARS = KEYS.map((key, i) => {
    const letter = LETTERS[i % 7], octave = 4 + Math.floor(i / 7);
    const midi = (octave + 1) * 12 + SEMI[i % 7];
    return {
      i, id: letter + octave, letter, octave, key, colour: COLOUR[letter], midi,
      freq: 440 * Math.pow(2, (midi - 69) / 12),
      step: LETTERS.indexOf(letter) + 7 * octave,       // E4 = 30 is the bottom line
      len: 100 - i * 4                                    // the bar's height, %
    };
  });
  RR.BAR = {};
  RR.BARS.forEach(b => { RR.BAR[b.id] = b; });
  RR.TEN = RR.BARS.slice(0, 10).map(b => b.id);
  RR.TWELVE = RR.BARS.slice(0, 12).map(b => b.id);   // C4–G5: the range the fifteen levels were made in (kept as it was)
  RR.ALL = RR.BARS.map(b => b.id);                     // all thirteen, to high A
  /* a bar's key, shown (a real minus) and said */
  RR.keyShow = k => k === '-' ? '−' : k;
  RR.keyName = k => ({ '-': 'minus', '=': 'equals', '+': 'plus (Shift and equals)' })[k] || k;
  /* how many bars the xylophone needs for these notes: ten (to E5), twelve (to G5), or thirteen (high A) */
  RR.barsFor = ids => { const top = Math.max.apply(null, Array.from(ids).map(id => RR.BAR[id] ? RR.BAR[id].i : 0).concat(0)); return top >= 12 ? 13 : top >= 10 ? 12 : 10; };
  RR.STEP = { C4: 28, E4: 30, G4: 32, B4: 34, D5: 36, F5: 38, A5: 40 };

  /* ---- sharps and flats (2026-12-09, the user's: "give the chance to make a note flat or sharp … change the bar
     color a little, and make a sharp or flat in the music", as Rainbow Xylophone does). A note may carry `a`:
     1 sharp, -1 flat (none: natural). It is still played on its letter's bar — the bar is set sharp or flat, as
     a school xylophone's F is swapped for F♯ — so `p` stays the bar's id everywhere and only the sound, the
     bar's colour and the music change. The colours are Rainbow Xylophone's own (constants.ts sharpColor /
     flatColor, Tailwind): a note between two letters takes the colour between them, so C♯ and D♭ match */
  RR.SHARP_COLOUR = { C: '#f87171', D: '#fb923c', E: '#22c55e', F: '#34d399', G: '#22d3ee', A: '#6366f1', B: '#ef4444' };
  RR.FLAT_COLOUR = { C: '#a855f7', D: '#f87171', E: '#fb923c', F: '#facc15', G: '#34d399', A: '#22d3ee', B: '#6366f1' };
  RR.accOf = n => n && n.p && (n.a === 1 || n.a === -1) ? n.a : 0;
  RR.colourOf = (id, a) => { const b = RR.BAR[id]; return !b ? '#9a8f86' : a === 1 ? RR.SHARP_COLOUR[b.letter] : a === -1 ? RR.FLAT_COLOUR[b.letter] : b.colour; };
  RR.accSign = a => a === 1 ? '♯' : a === -1 ? '♭' : '';
  RR.accWord = a => a === 1 ? ' sharp' : a === -1 ? ' flat' : '';
  /* a music sign as its own little picture (the font's ♯ and ♭ are tiny): the notation's glyph — Leland's, as the
     staff draws it — in a box just round it. A text sign when the glyphs aren't there */
  RR.glyphSvg = function (name, cls) {
    const GL = typeof GLYPHS_LELAND !== 'undefined' ? GLYPHS_LELAND : null, g = GL && GL[name];
    if (!g) return ({ accidentalSharp: '♯', accidentalFlat: '♭', accidentalNatural: '♮' })[name] || '';
    const m = 60;
    return '<svg class="' + (cls || 'glyph') + '" viewBox="' + (g.x0 - m) + ' ' + (g.y0 - m) + ' ' + (g.w + 2 * m) + ' ' + (g.h + 2 * m) + '" aria-hidden="true"><path d="' + g.d + '"/></svg>';
  };
  /* a note's name: 'F♯' (with its octave: 'F♯4') */
  RR.noteName = (id, a, octave) => { const b = RR.BAR[id]; return b ? b.letter + RR.accSign(a) + (octave ? b.octave : '') : ''; };

  /* ---- meters (2026-10-07: 6/8 joined 2/4 3/4 4/4) ----
     in ticks, a sixteenth = 1: a bar, a beat (a quarter — or in 6/8 a dotted
     quarter, two to the bar) and how many beats. A melody may also start
     with a pick-up (card.pickup, in ticks): its last bar is that much short */
  RR.METERS = [[2, 4], [3, 4], [4, 4], [6, 8]];
  RR.meter = function (time) {
    const t = Array.isArray(time) && time.length === 2 ? time : [4, 4];
    const compound = t[1] === 8 && t[0] % 3 === 0;
    const barTicks = t[0] * 16 / (t[1] || 4), beatTicks = compound ? 6 : 16 / (t[1] || 4);
    return { barTicks, beatTicks, beats: barTicks / beatTicks, compound };
  };
  RR.meterText = t => t[0] + '/' + t[1];

  /* ---- storage ---- */
  RR.KEY = {
    device: 'rainbow_reader_device_v1',
    scores: 'rainbow_reader_scores_v1',
    mine: 'rainbow_reader_mine_v1',          // the old Mine band — read once, into sessions
    sessions: 'rainbow_reader_sessions_v1',  // My sessions (levels.js)
    levels: 'rainbow_reader_levels_v1'       // your own changes to the fifteen levels (levels.js, 2026-10-08)
  };
  RR.load = function (key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      const v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (_) { return fallback; }
  };
  /* true when it is kept. When it isn't (2026-12-26: a full browser said "Saved" over nothing): why is remembered
     ('full' · 'blocked'), whoever asked for the save must say so (RR.cantSave), and a full browser is said here too,
     at most once in ten minutes, for what saves by itself (scores, a level's changes …) */
  let trouble = null, toldAt = 0;
  const failed = new Set();                          // what couldn't be saved, by key, until it is
  RR.save = function (key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); trouble = null;
      if (failed.delete(key)) warnUntil = 0;         // it goes in now: the warning gives way to "Saved"
      return true;
    } catch (e) {
      failed.add(key);
      trouble = e && (/quota/i.test(e.name || '') || e.code === 22 || e.code === 1014) ? 'full' : 'blocked';
      if (trouble === 'full' && Date.now() - toldAt > 600000) {
        toldAt = Date.now();
        RR.warn('This browser has no room left, so new scores and changes aren’t being saved. Delete something saved here, in Melody Reader or another Eagle View app, to make room.');
      }
      return false;
    }
  };
  RR.saveTrouble = () => trouble;
  /* the last save didn't go in: says so about `what` ("This slide"), and what to do. False when it did go in */
  RR.cantSave = function (what, todo) {
    if (!trouble) return false;
    RR.warn(what + ' isn’t saved: ' + (trouble === 'full' ? 'this browser has no room left. ' + (todo || 'Delete something saved here, in Melody Reader or another Eagle View app, then try again.')
      : 'this browser isn’t letting Melody Reader keep anything here (a private window, perhaps).'));
    return true;
  };

  /* ---- two tabs, one browser (2026-12-26) ----
     Scores, the device and Practice's marks are read once and kept in memory; each save used to write the whole
     copy back, so a second tab wiped what the first had earned. Now a save looks first: when another tab has
     written since, what THIS tab changed is put into what is there (merge3), and both are kept.
     Melody sets, sessions, levels and assignments are read again for every change, so they never had it.

     merge3(base, mine, theirs, rule): base = the copy both began from. What only one side changed is that side's.
     Both: counts add up (theirs + what mine added), lists keep each side's additions and removals, objects go key
     by key, something mine removed stays removed; anything else is mine. rule(path, mine, theirs, base) may answer
     instead ({ v: value }) */
  const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const nums = a => Array.isArray(a) && a.length > 0 && a.every(x => typeof x === 'number');
  /* a list with mine's additions put in and its removals taken out (two alike count as two) */
  RR.mergeList = function (base, mine, theirs) {
    const less = (a, b) => { const left = b.map(x => JSON.stringify(x)); return a.filter(x => { const i = left.indexOf(JSON.stringify(x)); if (i < 0) return true; left.splice(i, 1); return false; }); };
    const b = Array.isArray(base) ? base : [], m = Array.isArray(mine) ? mine : [], t = Array.isArray(theirs) ? theirs : [];
    return less(t, less(b, m)).concat(less(m, b));
  };
  RR.merge3 = function merge3(base, mine, theirs, rule, path) {
    path = path || [];
    if (same(mine, base)) return theirs;
    if (same(theirs, base)) return mine;
    if (mine === undefined) return undefined;                       // taken out here
    const r = rule && rule(path, mine, theirs, base);
    if (r) return r.v;
    if (typeof mine === 'number' && (theirs === undefined || typeof theirs === 'number')) return Math.max(0, (theirs || 0) + mine - (typeof base === 'number' ? base : 0));
    if (nums(mine) && (theirs === undefined || (nums(theirs) && theirs.length === mine.length))) {
      const b = nums(base) ? base : [], t = theirs || [];
      return mine.map((x, i) => Math.max(0, (t[i] || 0) + x - (b[i] || 0)));
    }
    if (Array.isArray(mine)) return RR.mergeList(base, mine, theirs);
    if (isObj(mine)) {
      const out = {}, b = isObj(base) ? base : {}, t = isObj(theirs) ? theirs : {};
      new Set(Object.keys(t).concat(Object.keys(mine))).forEach(k => { const v = merge3(b[k], mine[k], t[k], rule, path.concat(k)); if (v !== undefined) out[k] = v; });
      return out;
    }
    return mine;
  };
  /* a store kept in memory and shared by the tabs: { get, set } its copy here; `rule` as merge3's.
     seen() after it is read · save() · pull() takes in what another tab wrote (true when there was something) */
  RR.shared = function (key, o) {
    let raw = null;                                                  // the saved text this tab's copy began from
    const read = () => { try { return localStorage.getItem(key); } catch (_) { return null; } };
    const parse = t => { try { return JSON.parse(t); } catch (_) { return undefined; } };
    function pull() {
      const now = read();
      if (now == null || now === raw) return false;
      const theirs = parse(now);
      if (!isObj(theirs)) return false;
      o.set(RR.merge3(raw == null ? undefined : parse(raw), o.get(), theirs, o.rule));
      raw = now;
      return true;
    }
    return {
      seen() { raw = read(); },
      pull,
      save() { pull(); const v = o.get(), ok = RR.save(key, v); if (ok) raw = JSON.stringify(v); return ok; }
    };
  };

  /* ---- the device: what belongs to this browser, not to a practice ----
     Since 2026-10-08 nothing here shapes what is played: the game, a My
     melodies set and tricky notes used to be the browser's, laid over every
     level and session, and leaked from one into the next. Now each level and
     session has its own, and what is played "just this time" lives with the
     choice (practice.over) and ends when something else is chosen. */
  const DEVICE = {
    v: 1, voice: 'vibraphone', volume: 0.8, points: true, stars: true, celebrate: true,
    folded: {},                 // ⓘ notes folded away, by id
    level: 1,                   // the level last played (a battle's format cards fall back to it)
    practice: null,             // what is playing: { kind: 'level', n | 'session', id | 'custom', practice, from, over }
    player: '',
    players: []                 // first names on a shared computer (players.js)
  };
  let deviceWas = (function () {                     // the device as this tab last read or saved it (saveDevice)
    const d = RR.load(RR.KEY.device, {});
    return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
  })();
  RR.device = Object.assign(RR.clone(DEVICE), RR.clone(deviceWas));
  if (!RR.device.folded || typeof RR.device.folded !== 'object') RR.device.folded = {};
  delete RR.device.pace;       // the pace pill's (retired 2026-10-05: the metronome is Off each time the page opens)
  // the browser's game, set and tricky notes (retired 2026-10-08): a set being played is carried over
  // once, as "just this time" on what was playing (app.js restore); the rest is dropped
  RR.oldDeviceSet = typeof RR.device.set === 'string' && RR.device.set ? RR.device.set : null;
  ['game', 'clockSecs', 'song', 'songPicks', 'tricky', 'set'].forEach(k => { delete RR.device[k]; });
  /* only what this tab changed is written over what is there (2026-12-26: another tab's players went). The names on
     the computer are everyone's, so they are taken in here too; what is playing, and who, stays each tab's own */
  const deviceNow = () => { const d = RR.load(RR.KEY.device, null); return isObj(d) ? d : null; };
  function takePlayers(d) {
    if (!d || !Array.isArray(d.players)) return false;
    const list = Array.from(new Set(RR.mergeList(deviceWas.players, RR.device.players, d.players)));
    if (same(list, RR.device.players)) return false;
    RR.device.players = list;
    return true;
  }
  RR.saveDevice = function () {
    const there = deviceNow();
    let out = RR.device;
    if (there) {
      takePlayers(there);
      out = there;
      new Set(Object.keys(deviceWas).concat(Object.keys(RR.device))).forEach(k => {
        if (same(RR.device[k], deviceWas[k])) return;
        if (RR.device[k] === undefined) delete out[k]; else out[k] = RR.device[k];
      });
      out.players = RR.device.players;
    }
    const ok = RR.save(RR.KEY.device, out);
    if (ok) deviceWas = RR.clone(RR.device);
    return ok;
  };
  /* names another tab added or took out: true when there were any */
  RR.pullPlayers = function () {
    const d = deviceNow();
    if (!takePlayers(d)) return false;
    deviceWas.players = RR.clone(d.players);
    return true;
  };

  /* ---- links: JSON as base64url, UTF-8 safe (lesson and melody-set links) ---- */
  RR.b64enc = function (obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  RR.b64dec = function (str) {
    let s = String(str).replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
  };
  RR.pageBase = () => location.href.split(/[?#]/)[0];

  /* ---- small pieces of UI ---- */
  /* after a melody (2026-10-05): a green check — played through; a gold star — a high score */
  RR.CHECK_SVG = '<svg class="mk-check" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#16a34a"/><path d="M13.5 24.5l7 7 14-15" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  RR.STAR_SVG = '<svg class="mk-star" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3.5l6.2 13 14.2 1.8-10.4 9.8 2.7 14.1L24 35.3l-12.7 6.9 2.7-14.1L3.6 18.3l14.2-1.8z" fill="#fbbf24" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  RR.HOME_SVG = '<svg class="ib" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.2L12 3.8l8.5 7.4M6 9.6V20h4.6v-5.6h2.8V20H18V9.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* a melody in the round, small: its gold star, its check, or a grey dash (missed notes, skipped) */
  RR.markHtml = function (r) {
    if (r && r.gold && RR.device.stars) return '<span class="mk mk-g" title="Gold star">' + RR.STAR_SVG + '</span>';
    if (r && r.made) return '<span class="mk mk-m" title="Played through">' + RR.CHECK_SVG + '</span>';
    return '<span class="mk mk-x" title="' + (r && r.skip ? 'Skipped' : 'Notes missed') + '">–</span>';
  };
  RR.starsHtml = function (n, of) {
    let h = '';
    for (let i = 0; i < (of || 3); i++) h += i < n ? '★' : '<span class="off">★</span>';
    return h;
  };

  let toastTimer = null, warnUntil = 0;
  /* something is wrong and must be read: it stays 9 s, and an ordinary toast doesn't take its place */
  RR.warn = function (text) { warnUntil = 0; RR.toast(text, 9000); warnUntil = Date.now() + 9000; };
  /* `ms`: how long it stays (2.4 s unless said) */
  RR.toast = function (text, ms) {
    if (Date.now() < warnUntil) return;
    let el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms || 2400);
  };

  /* A small yes/no window — the family's "Delete "X"?" pattern.
     Resolves true for yes. */
  RR.ask = function (question, yes, no) {
    return new Promise(resolve => {
      const wrap = document.createElement('div');
      wrap.className = 'modal ask';
      wrap.innerHTML = '<div class="ask-card" role="alertdialog" aria-modal="true"><p>' + RR.esc(question) + '</p>' +
        '<div class="ask-btns"><button type="button" class="pill-btn" data-a="no">' + RR.esc(no || 'Cancel') + '</button>' +
        '<button type="button" class="pill-btn danger" data-a="yes">' + RR.esc(yes || 'Yes') + '</button></div></div>';
      const done = v => { wrap.remove(); document.removeEventListener('keydown', onKey, true); resolve(v); };
      const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); done(false); } };
      wrap.addEventListener('click', e => {
        const b = e.target.closest('[data-a]');
        if (b) done(b.dataset.a === 'yes'); else if (e.target === wrap) done(false);
      });
      document.addEventListener('keydown', onKey, true);
      document.body.appendChild(wrap);
      wrap.querySelector('[data-a="yes"]').focus();
    });
  };

  /* ---- windows and the keyboard ----
     Tab stays inside the window on top (a yes/no question, the Teacher
     Library shelf, or one of the app's windows), and closing a window puts
     the focus back where it was when the window opened. */
  function topWindow() {
    return document.querySelector('.modal.ask') || document.querySelector('.evm-shelf.show .evm-shelf-panel') ||
      Array.from(document.querySelectorAll('.modal:not([hidden])')).pop() || null;
  }
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const top = topWindow(); if (!top) return;
    const items = Array.from(top.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(x => !x.disabled && x.offsetParent !== null && !x.closest('[hidden]'));
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1], at = document.activeElement;
    if (!top.contains(at)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && at === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  }, true);
  RR.windowOpened = el => { if (el && el.hidden !== false) el._returnFocus = document.activeElement; };
  RR.windowClosed = el => {
    if (RR.Game && RR.Game.syncTick) setTimeout(RR.Game.syncTick, 0);   // the practice metronome, if it was clicking
    const f = el && el._returnFocus;
    if (el) el._returnFocus = null;
    if (f && document.contains(f) && f.focus && !f.closest('[hidden]')) f.focus();
  };

  /* An explaining note that folds into its ⓘ (the user's rule, D25). */
  RR.note = function (id, text) {
    const f = !!RR.device.folded[id];
    return '<p class="note' + (f ? ' folded' : '') + '" data-fold="' + id + '"><span class="note-text">' + text + ' </span>' +
      '<button class="i-btn" type="button" aria-label="' + (f ? 'Open' : 'Fold') + ' this note" title="' + (f ? RR.esc(text.replace(/<[^>]+>/g, '')) : '') + '">ⓘ</button></p>';
  };
  RR.foldClick = function (e) {
    const b = e.target.closest('.i-btn'); if (!b) return false;
    const p = b.closest('.note'); if (!p) return false;
    p.classList.toggle('folded');
    const f = p.classList.contains('folded');
    RR.device.folded[p.dataset.fold] = f;
    b.setAttribute('aria-label', (f ? 'Open' : 'Fold') + ' this note');
    b.title = f ? p.querySelector('.note-text').textContent.trim() : '';
    RR.saveDevice();
    return true;
  };
})();
