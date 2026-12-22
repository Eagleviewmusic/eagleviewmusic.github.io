/* ==========================================================================
   Librarian — Eagle View Music
   --------------------------------------------------------------------------
   Turns a teacher's own songs into Teacher Library files.

   Every app lives on the same site (eagleviewmusic.com), so this page can
   read their libraries straight out of localStorage — nothing has to be
   exported from the apps first. It never writes to them.

   For each song ticked it downloads one EVM envelope (see
   ../EVM Library/README.md, §7), named  <app>--<id>.json  so that
   publishing the same song again replaces its file on GitHub instead of
   adding a second one. The GitHub Action in the live repo rebuilds
   Teacher Library/index.json from the files; the apps read that.

   What is never offered: built-ins, sandboxes, lesson exercises, and blank
   songs (the apps would refuse a blank one anyway).

   HIDDEN and WORKING ON TWO COMPUTERS (2026-10-01, the teacher's call). A
   published song can be hidden: kept in the Teacher Library, off the
   students' shelf (index.json lists it under `hidden`; a student who has
   it already keeps that copy until it is shown again, then gets the new
   one). "Hidden from students" in the dock publishes that way; a hidden
   song published again stays hidden; Hide / Show are in the Teacher
   Library tab. That tab also downloads a song's file as YOUR copy
   (`received: false`, so an app files it as yours to edit, not a shared
   one): open it in the app on another computer, keep working, publish
   from there. Back on the first computer the song then reads "Newer in
   the Teacher Library" — download that before editing here, so an older
   version is never published over the newer one.
   ========================================================================== */
(function () {
  'use strict';
  const EVM = window.EVMLibrary;
  const $ = id => document.getElementById(id);

  const REPO = 'Eagleviewmusic/eagleviewmusic.github.io';
  const FOLDER = 'Teacher Library';
  const UPLOAD_URL = `https://github.com/${REPO}/upload/main/${encodeURIComponent(FOLDER)}`;
  const FOLDER_URL = `https://github.com/${REPO}/tree/main/${encodeURIComponent(FOLDER)}`;
  const INDEX_URL = '../' + encodeURIComponent(FOLDER) + '/index.json';
  const BOOKS_URL = '../' + encodeURIComponent(FOLDER) + '/books.json';
  const GH = window.LibGitHub;

  /* ------------------------------------------------------------------
     THE APPS — where each keeps its library, and what counts as blank.
     Song Writer 1.0, 2.0, 2.5, 3.0 and 3.5 publish under one slug: a 1.0
     song goes as { content } (1.0's text, which 2.0 also reads), a 2.0,
     2.5, 3.0 or 3.5 song as { score }. When two have the same id, the newer
     one goes — each copied the one before's library on its first run, so
     most songs sit in several; a tie goes to the first source listed (3.5).
     ------------------------------------------------------------------ */
  /* a Song Writer 2.0 / 2.5 / 3.0 / 3.5 song with no words (an instrumental line has none).
     3.5's PARTS: Part 1's syllables are score.lines, every other part's are
     score.parts[i].lines — words in any part make it a song. */
  const scoreBlank = rec => {
    const sc = rec.score || {};
    const lines = (sc.lines || []).concat(...(Array.isArray(sc.parts) ? sc.parts : []).map(p => (p && Array.isArray(p.lines) ? p.lines : [])));
    const words = [];
    lines.forEach(l => (l.syllables || []).forEach(s => {
      const t = String((s && s.text) || '').trim();
      if (t && t !== '-') words.push(t.toLowerCase());
    }));
    return !words.length || words.join(' ') === 'start here';
  };
  const scoreData = rec => (rec.layout ? { score: rec.score, layout: rec.layout } : { score: rec.score });
  const SOURCES = [
    {
      app: 'rhythm-poetry', name: 'Rhythm Poetry', key: 'rhythm_poetry_song_library_v3',
      settings: true,
      reserved: id => /^sandbox-(rhythm|poetry)$/.test(id),
      kind: rec => (rec.side === 'rhythm' ? 'rhythm' : 'poem'),
      blank: rec => {
        if (rec.side === 'rhythm') {
          const beats = (rec.rhythmState && rec.rhythmState.beats) || [];
          return !beats.some(b => Array.isArray(b) ? b.some(Boolean) : !!b);
        }
        const p = rec.poetryState || {};
        const words = (p.rawLyrics && p.rawLyrics.length ? p.rawLyrics : (p.words || []))
          .filter(w => w && w !== '-' && String(w).trim() !== '');
        const said = words.join(' ').toLowerCase();
        return !words.length || said === 'start here' || said === 'press the words to edit.';
      }
    },
    {
      app: 'ostinato-builder', name: 'Ostinato Builder', key: 'ostinato_builder_library_v1',
      settings: true,
      reserved: id => id === 'sandbox',
      kind: () => 'ostinato',
      blank: rec => !(rec.tracks || []).some(t => (t.beats || []).some(b => (b.cells || []).some(Boolean)))
    },
    {
      /* Song Writer 3.5 (2026-11-03): 3.0's record shape under its own key,
         plus PARTS — score.parts, up to four lines of music, sent as they
         are. Listed first so a song 3.5 copied and never changed goes out
         as 3.5's. Song Writer 3.0 and older read Part 1 alone. */
      app: 'song-writer', name: 'Song Writer', from: '3.5', key: 'song_writer_35_library_v1',
      builtIns: ['twinkle', 'mary', 'starspangledbanner'],
      reserved: id => id === 'sandbox',
      kind: () => 'song',
      blank: scoreBlank,
      detail: rec => {
        const n = rec.score && Array.isArray(rec.score.parts) ? Math.min(4, rec.score.parts.length) : 0;
        return n > 1 ? n + ' parts — Song Writer 3.0 and older show Part 1 only' : '';
      },
      data: scoreData,
      settings: true
    },
    {
      /* Song Writer 3.0 (the hub's Song Writer since 2026-10-30): 2.5's
         record shape under its own key — the score may carry a Chord Chart,
         instrumental lines ({ label, bars }) and word hyphens, sent as they
         are. Listed before 2.5 so a song 3.0 copied and never changed goes
         out as 3.0's. */
      app: 'song-writer', name: 'Song Writer', from: '3.0', key: 'song_writer_30_library_v1',
      builtIns: ['twinkle', 'mary', 'starspangledbanner'],
      reserved: id => id === 'sandbox',
      kind: () => 'song',
      blank: scoreBlank,
      data: scoreData,
      settings: true
    },
    {
      /* Song Writer 2.5 (the hub's Song Writer 2026-10-04 → 10-30): 2.0's
         record shape under its own key. Still read: a bookmark can still
         open it. */
      app: 'song-writer', name: 'Song Writer', from: '2.5', key: 'song_writer_25_library_v1',
      builtIns: ['twinkle', 'mary', 'starspangledbanner'],
      reserved: id => id === 'sandbox',
      kind: () => 'song',
      blank: scoreBlank,
      data: scoreData,
      settings: true
    },
    {
      app: 'song-writer', name: 'Song Writer', from: '2.0', key: 'song_writer_2_library_v1',
      builtIns: ['twinkle', 'mary', 'starspangledbanner'],
      reserved: id => id === 'sandbox',
      kind: () => 'song',
      blank: scoreBlank,
      data: scoreData,
      settings: true
    },
    {
      app: 'song-writer', name: 'Song Writer', from: '1.0', key: 'song_writer_library_v1',
      builtIns: ['twinkle', 'mary', 'starspangledbanner'],
      reserved: () => false,
      kind: () => 'song',
      blank: rec => {
        const text = String(rec.content || '');
        const lyric = text.split('\n').some(line => {
          const t = line.trim();
          if (!t || /^\[.*\]$/.test(t)) return false;
          return t.split(/\s+/).some(tok => {
            const m = tok.match(/^(.*)\[(.*)\]$/);
            const w = (m ? m[1] : tok).trim();
            return w && w !== '-';
          });
        });
        const tidy = text.replace(/\s+/g, ' ').trim().toLowerCase();
        return !lyric || tidy === '[key of c] [a] start[d1] here[d1]';
      },
      data: rec => ({ content: rec.content })
    },
    /* Music Stand pairings: a poem and an ostinato kept together, with the
       tempo, intro and sound that suit them. A pairing links to songs in
       the teacher's own Rhythm Poetry and Ostinato Builder, which no
       student has — so what is published carries both of them WHOLE,
       frozen into copies from the apps' libraries at the moment it is
       published (pairingData). One file is then all a student needs.
       A pairing counts as changed when either of its songs has been
       edited since, so it never goes out of date quietly (pairingUpdated). */
    {
      app: 'music-stand', name: 'Music Stand', key: 'music_stand_pairings_v1',
      reserved: id => id === 'sandbox' || /^lesson_/.test(id),    // lesson_: a lesson link's copy (the stand's A LESSON)
      kind: () => 'pairing',
      blank: rec => !PAIR_SIDES.some(side => hasSong(rec.songs && rec.songs[side])),
      data: rec => pairingData(rec),
      updatedAt: rec => pairingUpdated(rec),
      detail: rec => PAIR_SIDES.map(side => {
        const s = rec.songs && rec.songs[side];
        if (!hasSong(s)) return null;
        const live = linkedRecord(side, s);
        return (live && live.title) || s.title || ({ poem: 'a poem', song: 'a song', ost: 'an ostinato' })[side];
      }).filter(Boolean).join(' + '),
      parts: rec => PAIR_SIDES.map(side => {
        const s = rec.songs && rec.songs[side];
        return s && s.src === 'library' && s.id && !/^sandbox/.test(s.id) ? PAIR_APPS[side].app + '|' + s.id : null;
      }).filter(Boolean)
    },
    /* Melody Reader (was Rainbow Reader) melody sets (2026-10-03): a set of one- and two-bar
       melodies a teacher wrote in My melodies, read on the xylophone.
       The envelope's data is { melodies } — Melody Reader/js/sets.js. */
    {
      app: 'rainbow-reader', name: 'Melody Reader', key: 'rainbow_reader_sets_v1',
      reserved: id => id === 'lesson',
      kind: () => 'set',
      blank: rec => !(rec.melodies || []).some(m => m && (m.notes || []).some(n => n && n.p)),
      data: rec => ({ melodies: rec.melodies || [] }),
      detail: rec => { const n = (rec.melodies || []).length; return n + (n === 1 ? ' melody' : ' melodies'); }
    },
    /* Virtual Chordophone (2026-12-03): WORKSPACES — a chord board with its key, scale, every box's
       chord / notes / rhythm, the modifier tabs, the sound and the beat (virtual-chordophone/js/store.js).
       The envelope's data is { ws }. The sandbox and a lesson's workspaces are never published. */
    {
      app: 'virtual-chordophone', name: 'Virtual Chordophone', key: 'virtual_chordophone_library_v1',
      reserved: id => id === 'sandbox' || /^lesson_/.test(id),
      kind: () => 'workspace',
      blank: rec => !rec.ws,
      data: rec => ({ ws: rec.ws }),
      detail: rec => {
        const w = rec.ws || {};
        const n = w.set === 'mine' ? (w.board || []).length : { basic: 4, full: 6, extended: 9, extreme: 14 }[w.set] || 4;
        return n + ' chords' + (w.beat && w.beat.title ? ' · ' + w.beat.title : '');
      }
    },
    /* Virtual Drum Rack (2026-12-21): WORKSPACES — every drum's rhythm and instrument, the tempo, the
       meter, the loop's length and the steady beats on offer (virtual-drum-kit/library.js). The
       envelope's data is { ws }. The sandbox and a lesson's workspaces are never published. */
    {
      app: 'virtual-drum-kit', name: 'Virtual Drum Rack', key: 'virtual_drum_kit_library_v1',
      reserved: id => id === 'sandbox' || /^lesson_/.test(id),
      kind: () => 'workspace',
      blank: rec => !rec.ws,
      data: rec => ({ ws: rec.ws }),
      detail: rec => {
        const w = rec.ws || {};
        const n = (w.drums || []).slice(0, w.count || 10).filter(d => d && (d.steady || (d.hits || []).length)).length;
        return n + (n === 1 ? ' rhythm' : ' rhythms') + (w.bpm ? ' · ' + w.bpm + ' BPM' : '');
      }
    }
  ];

  const APP_ORDER = ['rhythm-poetry', 'ostinato-builder', 'song-writer', 'music-stand', 'rainbow-reader', 'virtual-chordophone', 'virtual-drum-kit'];
  const APP_NAMES = { 'rhythm-poetry': 'Rhythm Poetry', 'ostinato-builder': 'Ostinato Builder', 'song-writer': 'Song Writer', 'music-stand': 'Music Stand', 'rainbow-reader': 'Melody Reader', 'virtual-chordophone': 'Virtual Chordophone', 'virtual-drum-kit': 'Virtual Drum Rack' };
  const KIND_NAMES = { poem: 'Poem', rhythm: 'Rhythm', ostinato: 'Ostinato', song: 'Song', pairing: 'Arrangement', set: 'Melody set', workspace: 'Chord workspace',
                       'virtual-drum-kit|workspace': 'Drum workspace' };    // (an app's own name for a kind goes first)

  /* ------------------------------------------------------------------
     PAIRINGS' SONGS. Each side of a pairing is either a link to a song in
     the teacher's app library ({ src: 'library', id, data }) or the
     stand's own copy ({ src: 'data', data }). A link is resolved against
     the app's library as it is NOW — the stand itself would open that
     version — and falls back to the copy the stand kept if the song has
     gone. Everything published is a copy: { src: 'data', title, data }.
     ------------------------------------------------------------------ */
  /* The stand's top side holds a poem OR a song (Song Writer, 2026-12-02):
     a song is frozen and published the same way, from Song Writer 3.5's
     library. */
  const PAIR_SIDES = ['poem', 'song', 'ost'];
  const PAIR_APPS = {
    poem: { app: 'rhythm-poetry', key: 'rhythm_poetry_song_library_v3' },
    song: { app: 'song-writer', key: 'song_writer_35_library_v1' },
    ost:  { app: 'ostinato-builder', key: 'ostinato_builder_library_v1' }
  };
  const SONG_HEADER = ['id', 'createdAt', 'updatedAt', 'isCustom', 'received', 'receivedAt',
                       'derivedFrom', 'book', 'sandbox', 'savedAt'];
  const hasSong = s => !!(s && typeof s === 'object' && (s.data || s.id));
  let partLibs = {};              // app libraries read for this collect()

  function linkedRecord(side, song) {
    if (!song || song.src !== 'library' || !song.id || /^sandbox/.test(song.id)) return null;
    const key = PAIR_APPS[side].key;
    if (!partLibs[key]) partLibs[key] = readLibrary(key);
    const rec = partLibs[key][song.id];
    return rec && typeof rec === 'object' ? rec : null;
  }

  function frozenSong(side, song) {
    if (!hasSong(song)) return null;
    const live = linkedRecord(side, song);
    const from = live || song.data;
    if (!from || typeof from !== 'object') return null;
    const data = {};
    Object.keys(from).forEach(k => { if (SONG_HEADER.indexOf(k) === -1) data[k] = from[k]; });
    /* Its Layout Settings (EASY's rhythm choices among them): the song's
       own, or else the ones the stand kept with its copy — which are what
       the pane showed. Without them a student's stand would fall back to
       that student's own settings. */
    if (!data.layout && song.data && song.data.layout) data.layout = song.data.layout;
    const title = (live && live.title) || song.title || data.title || '';
    if (title) data.title = title;
    return { src: 'data', id: null, title: title, data: data };
  }

  function pairingData(rec) {
    const songs = {};
    PAIR_SIDES.forEach(side => {
      const frozen = frozenSong(side, rec.songs && rec.songs[side]);
      // a song only when there is one, so an arrangement published before keeps its shape
      if (frozen || side !== 'song') songs[side] = frozen;
    });
    const out = { songs: songs, settings: rec.settings || {} };
    // how each pane is shown — dots or EASY, text size, lyric font…
    if (rec.views && typeof rec.views === 'object') out.views = rec.views;
    return out;
  }

  function pairingUpdated(rec) {
    let t = 0;
    PAIR_SIDES.forEach(side => {
      const live = linkedRecord(side, rec.songs && rec.songs[side]);
      if (live) t = Math.max(t, Number(live.updatedAt || live.createdAt) || 0);
    });
    return t;
  }

  let items = [];              // everything offered, one per app + id
  let published = null;       // { 'app|id': indexEntry } — null until read, false if unreachable
  let filter = 'all';
  const ticked = new Set();

  /* ------------------------------------------------------------------
     BOOKS. Every published song stands in a book on the students' shelf.
     Which book is the Librarian's own note (librarian_books_v1, keyed
     app|id) — it never writes to an app's library — and, for a song
     already published, the book it was published in is the default, so
     another computer starts from what is on the shelf.
     ------------------------------------------------------------------ */
  const BOOKS_KEY = 'librarian_books_v1';
  const DEFAULT_BOOK = 'More songs';
  let bookNotes = {};
  try { bookNotes = JSON.parse(localStorage.getItem(BOOKS_KEY) || '{}') || {}; } catch (e) { bookNotes = {}; }
  function saveBookNotes() { try { localStorage.setItem(BOOKS_KEY, JSON.stringify(bookNotes)); } catch (e) {} }
  const tidyBook = b => String(b || '').replace(/\s+/g, ' ').trim().slice(0, 60);

  function bookOf(item) {
    const k = item.app + '|' + item.id;
    if (bookNotes[k] !== undefined) return tidyBook(bookNotes[k]);
    const e = published && published[k];
    return e && e.book ? tidyBook(e.book) : '';
  }
  function setBook(item, name) {
    bookNotes[item.app + '|' + item.id] = tidyBook(name);
    saveBookNotes();
  }
  function knownBooks() {
    const names = new Set();
    Object.keys(bookNotes).forEach(k => { if (tidyBook(bookNotes[k])) names.add(tidyBook(bookNotes[k])); });
    if (published) Object.keys(published).forEach(k => { if (published[k].book) names.add(tidyBook(published[k].book)); });
    return [...names].sort((a, b) => a.localeCompare(b));
  }

  /* ---------------- reading the apps' libraries ---------------- */
  function readLibrary(key) {
    try {
      const raw = localStorage.getItem(key);
      const lib = raw ? JSON.parse(raw) : null;
      return lib && typeof lib === 'object' ? lib : {};
    } catch (e) { return {}; }
  }

  function collect() {
    partLibs = {};
    const byKey = new Map();
    const NEWEST = SOURCES.find(s => s.app === 'song-writer').from;   // '3.5'
    const inNewest = new Set();      // songs the newest Song Writer has a copy of
    SOURCES.forEach(src => {
      const lib = readLibrary(src.key);
      Object.keys(lib).forEach(id => {
        const rec = lib[id];
        if (!rec || typeof rec !== 'object') return;
        if (src.reserved(id) || /^lesson_/.test(id)) return;
        const builtIn = rec.isCustom === false ||
          (src.builtIns && src.builtIns.indexOf(id) !== -1 && rec.isCustom !== true);
        if (builtIn) return;
        // a book taken off the shelf in this browser: already published
        if (rec.received && rec.book) return;
        /* Older songs (Song Writer 1.0's especially) carry no dates. Take
           one from the id ('song_1789512614629…') rather than "now", or
           every download would look like a newer version to the students. */
        const idTime = Number((String(id).match(/_(\d{12,})/) || [])[1]) || 1;
        const createdAt = Number(rec.createdAt) || idTime;
        /* A pairing is as new as the newest of itself and its two songs. */
        const updatedAt = Math.max(Number(rec.updatedAt) || createdAt, src.updatedAt ? src.updatedAt(rec) : 0);
        const item = {
          app: src.app,
          from: src.from || '',
          id: id,
          kind: src.kind(rec),
          title: rec.title || 'Untitled',
          createdAt: createdAt,
          updatedAt: updatedAt,
          received: !!rec.received,
          blank: src.blank(rec),
          /* Pieces keep the Layout Settings they were saved with, and those
             travel with them (record.layout, inside the envelope's data).
             One saved before that has none: say so, since the students
             would get their own settings instead. */
          noSettings: !!src.settings && !rec.layout,
          detail: src.detail ? src.detail(rec) : '',
          parts: src.parts ? src.parts(rec) : [],
          record: Object.assign({}, rec, { id: id, createdAt: createdAt, updatedAt: updatedAt }),
          dataOf: src.data || null
        };
        const k = src.app + '|' + id;
        if (src.from === NEWEST) inNewest.add(k);
        const had = byKey.get(k);
        if (!had || item.updatedAt > had.updatedAt) byKey.set(k, item);
      });
    });
    items = [...byKey.values()];
    // an older Song Writer's copy won (changed there since the newest copied it): the newest's is the older one
    items.forEach(i => { i.olderNewest = i.app === 'song-writer' && i.from !== NEWEST && inNewest.has(i.app + '|' + i.id) ? NEWEST : ''; });
  }

  /* ---------------- what is already in the Teacher Library ---------------- */
  async function readPublished() {
    try {
      let index;
      if (GH && GH.connected()) {
        index = (await GH.readJSON('index.json')) || { items: [] };
      } else {
        const res = await fetch(INDEX_URL, { cache: 'no-store' });
        if (!res.ok) throw new Error(res.status);
        index = await res.json();
      }
      const map = {};
      (index.items || []).forEach(e => { map[e.app + '|' + e.id] = e; });
      (index.hidden || []).forEach(e => { map[e.app + '|' + e.id] = Object.assign({}, e, { hidden: true }); });
      published = map;
    } catch (e) {
      published = false;
    }
  }

  function stateOf(item) {
    if (item.blank) return 'blank';
    if (!published) return 'unknown';
    const e = published[item.app + '|' + item.id];
    if (!e) return 'new';
    // published from another computer since this copy was last changed
    if ((Number(e.updatedAt) || 0) > item.updatedAt) return 'behind';
    if ((bookOf(item) || DEFAULT_BOOK) !== (tidyBook(e.book) || DEFAULT_BOOK)) return 'moved';
    return item.updatedAt > (Number(e.updatedAt) || 0) ? 'changed' : 'published';
  }

  const STATE_LABEL = {
    blank: 'Empty — nothing to publish',
    unknown: '',
    new: 'Not published',
    changed: 'Changed since you published',
    moved: 'Moved to another book',
    behind: 'Newer in the Teacher Library',
    published: 'Published'
  };
  const TO_PUBLISH = s => s === 'new' || s === 'changed' || s === 'moved';

  /* ---------------- drawing ---------------- */
  function when(ms) {
    if (!ms) return '';
    const d = new Date(ms);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: d.getFullYear() === new Date().getFullYear() ? undefined : 'numeric' });
  }

  function shown(item) {
    const s = stateOf(item);
    if (filter === 'todo') return TO_PUBLISH(s) || s === 'unknown';
    if (filter === 'published') return s === 'published' || s === 'changed' || s === 'moved' || s === 'behind';
    return true;
  }

  function render() {
    renderBookNames();
    const groups = $('groups');
    groups.innerHTML = '';
    $('empty').hidden = items.length > 0;

    APP_ORDER.forEach(app => {
      const list = items.filter(i => i.app === app && shown(i))
        .sort((a, b) => (b.updatedAt - a.updatedAt) || a.title.localeCompare(b.title));
      if (!list.length) return;

      const section = document.createElement('section');
      section.className = 'group group-' + app;
      const head = document.createElement('h3');
      head.className = 'group-head';
      head.textContent = APP_NAMES[app];
      section.appendChild(head);

      list.forEach(item => section.appendChild(row(item)));
      groups.appendChild(section);
    });

    if (items.length && !groups.children.length) {
      const none = document.createElement('p');
      none.className = 'none';
      none.textContent = filter === 'todo' ? 'Everything is published and up to date.' : 'Nothing published yet.';
      groups.appendChild(none);
    }
    updateDock();
  }

  function row(item) {
    const k = item.app + '|' + item.id;
    const s = stateOf(item);
    const wrap = document.createElement('div');
    wrap.className = 'item state-' + s;

    const pick = document.createElement('label');
    pick.className = 'item-pick';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = ticked.has(k);
    box.disabled = s === 'blank';
    box.addEventListener('change', () => {
      if (box.checked) ticked.add(k); else ticked.delete(k);
      wrap.classList.toggle('is-ticked', box.checked);
      updateDock();
    });
    wrap.classList.toggle('is-ticked', box.checked);

    const main = document.createElement('span');
    main.className = 'item-main';
    const title = document.createElement('span');
    title.className = 'item-title';
    title.textContent = item.title;
    const meta = document.createElement('span');
    meta.className = 'item-meta';
    const bits = [KIND_NAMES[item.app + '|' + item.kind] || KIND_NAMES[item.kind] || item.kind];
    if (item.from) bits.push('Song Writer ' + item.from);
    if (item.updatedAt > 1) bits.push('edited ' + when(item.updatedAt));
    meta.textContent = bits.join(' · ');
    main.appendChild(title);
    main.appendChild(meta);
    if (item.detail) {
      const d = document.createElement('span');
      d.className = 'item-detail';
      d.textContent = item.detail;
      main.appendChild(d);
    }
    pick.appendChild(box);
    pick.appendChild(main);

    const side = document.createElement('span');
    side.className = 'item-side';
    if (s !== 'blank') {
      const book = document.createElement('input');
      book.className = 'book-field';
      book.type = 'text';
      book.setAttribute('list', 'book-names');
      book.placeholder = DEFAULT_BOOK;
      book.value = bookOf(item);
      book.title = 'The book this song stands in on the students’ shelf';
      book.setAttribute('aria-label', 'Book for ' + item.title);
      book.addEventListener('change', () => { setBook(item, book.value); render(); });
      side.appendChild(book);
    }
    const tags = document.createElement('span');
    tags.className = 'item-tags';
    if (item.noSettings && s !== 'blank') {
      const t = document.createElement('span');
      t.className = 'tag tag-warn';
      t.textContent = 'No Layout Settings yet';
      t.title = 'This piece was saved before pieces kept their Layout Settings. Open it in the app, set it up, and save it (turn Auto-save on, or Save as…) — then its settings travel with it.';
      tags.appendChild(t);
    }
    if (item.olderNewest && s !== 'blank') {
      const t = document.createElement('span');
      const nv = item.olderNewest;
      t.className = 'tag tag-warn';
      t.textContent = 'Newer in Song Writer ' + item.from;
      t.title = 'This song was changed in Song Writer ' + item.from + ' after Song Writer ' + nv + ' copied it, so that copy is the one that goes out — without what only ' + nv + ' keeps (its parts, Chord Chart, instrumental bars). To send the ' + nv + ' one instead, open it in Song Writer ' + nv + ' and save it there.';
      tags.appendChild(t);
    }
    /* A pairing carries its songs whole, so it needs nothing else to
       work. Its poem and ostinato can still go out on their own too, for
       students to open in the apps — one tap ticks them. */
    const partItems = (item.parts || []).map(k => items.find(i => i.app + '|' + i.id === k))
      .filter(i => i && !i.blank);
    if (item.app === 'music-stand' && s !== 'blank') {
      // its top side: a poem, or (2026-12-02) a song from Song Writer
      const songs = (item.record && item.record.songs) || {};
      const top = hasSong(songs.song) ? 'song' : 'poem';
      const t = document.createElement('span');
      t.className = 'tag';
      t.textContent = 'Carries its ' + top + ' & ostinato';
      t.title = 'Students need only this file: the ' + top + ' and the ostinato travel inside it, as they are now in your apps.';
      tags.appendChild(t);
    }
    if (partItems.length) {
      const all = partItems.every(i => ticked.has(i.app + '|' + i.id));
      const b = document.createElement('button');
      b.className = 'text-btn tick-parts';
      b.type = 'button';
      b.textContent = all ? 'Its songs are ticked' : 'Tick its songs too';
      b.title = 'Also publish ' + partItems.map(i => '“' + i.title + '”').join(' and ') +
        ' in their own apps, so students can open them there as well. Not needed for the arrangement itself.';
      b.disabled = all;
      b.addEventListener('click', () => {
        const book = bookOf(item);
        partItems.forEach(i => {
          ticked.add(i.app + '|' + i.id);
          if (book && !bookOf(i)) setBook(i, book);
        });
        render();
      });
      tags.appendChild(b);
    }
    if (item.received) {
      const t = document.createElement('span');
      t.className = 'tag tag-shared';
      t.textContent = 'Shared with you';
      t.title = 'This song came to this browser in a link. You can still publish it.';
      tags.appendChild(t);
    }
    const pub = published && published[k];
    if (pub && pub.hidden && s !== 'new') {
      const t = document.createElement('span');
      t.className = 'tag tag-hidden';
      t.textContent = 'Hidden from students';
      t.title = 'In the Teacher Library but not on the shelf. Show it from the Teacher Library tab. Publishing it again keeps it hidden.';
      tags.appendChild(t);
    }
    if (STATE_LABEL[s]) {
      const t = document.createElement('span');
      t.className = 'tag tag-' + s;
      t.textContent = STATE_LABEL[s];
      if (s === 'behind') t.title = 'Someone published a newer version — you, from another computer? Download it and open it in the app before you change this one, or publishing from here would put the older version back.';
      tags.appendChild(t);
    }
    if (s === 'behind' && pub) {
      const b = document.createElement('button');
      b.className = 'text-btn';
      b.type = 'button';
      b.textContent = 'Download the newer one';
      b.title = 'Its file, as your own copy: open it in ' + (APP_NAMES[item.app] || 'the app') + ' (Library → Restore from a backup) to carry on from there.';
      b.addEventListener('click', () => downloadPublished(pub));
      tags.appendChild(b);
    }
    side.appendChild(tags);

    wrap.appendChild(pick);
    wrap.appendChild(side);
    return wrap;
  }

  function renderBookNames() {
    const list = $('book-names');
    list.innerHTML = '';
    knownBooks().forEach(n => {
      const o = document.createElement('option');
      o.value = n;
      list.appendChild(o);
    });
  }

  function updateDock() {
    const n = ticked.size;
    const direct = GH && GH.connected();
    $('dock-count').textContent = n ? `${n} song${n === 1 ? '' : 's'} ticked` : 'Nothing ticked';
    $('download-btn').disabled = !n;
    $('download-btn').textContent = direct
      ? (n ? `Publish ${n} song${n === 1 ? '' : 's'}` : 'Publish')
      : (n ? `Download ${n} file${n === 1 ? '' : 's'}` : 'Download');
    $('download-files-btn').hidden = !direct;
    $('download-files-btn').disabled = !n;
  }

  function setStatus() {
    const el = $('status');
    if (published === null) { el.textContent = 'Checking the Teacher Library…'; el.className = 'status'; return; }
    if (published === false) {
      el.textContent = 'Couldn’t reach the Teacher Library, so this page can’t say what is already published. You can still download and upload.';
      el.className = 'status warn';
      return;
    }
    const n = Object.keys(published).length;
    const h = Object.keys(published).filter(k => published[k].hidden).length;
    el.textContent = n
      ? `The Teacher Library holds ${n} song${n === 1 ? '' : 's'}` + (h ? ` (${h} hidden from students).` : '.')
      : 'The Teacher Library is empty so far.';
    el.className = 'status';
  }

  /* ---------------- downloading ---------------- */
  function fileName(item) {
    return item.app + '--' + String(item.id).replace(/[^A-Za-z0-9_.-]/g, '-') + '.json';
  }

  /* `hidden`: kept in the Teacher Library, off the shelf (index.json's
     `hidden` list). Published again, a hidden song stays hidden; the dock's
     "Hidden from students" hides the rest too. */
  function hiddenOnPublish(item) {
    const e = published && published[item.app + '|' + item.id];
    return !!(e && e.hidden) || !!($('publish-hidden') && $('publish-hidden').checked);
  }
  function envelopeOf(item) {
    const env = EVM.toEnvelope(item.record, {
      app: item.app,
      kind: item.kind,
      book: bookOf(item) || DEFAULT_BOOK,
      dataOf: item.dataOf || undefined
    });
    if (env && hiddenOnPublish(item)) env.hidden = true;
    return env;
  }

  function download(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  /* ------------------------------------------------------------------
     THE INDEX, as the Action writes it (.github/scripts/build-teacher-
     index.js) — the same entries in the same order, so when the Librarian
     writes it itself the Action finds nothing to change.
     ------------------------------------------------------------------ */
  function indexEntry(env, path) {
    const e = {
      app: String(env.app), kind: String(env.kind || 'song'), id: String(env.id),
      title: String(env.title || 'Untitled'),
      updatedAt: Number(env.updatedAt || env.createdAt) || 0,
      path: path
    };
    if (env.book && String(env.book).trim()) e.book = String(env.book).trim();
    if (env.hidden === true) e.hidden = true;
    return e;
  }
  /* Entries with `hidden: true` go in their own list, as the Action writes
     them; `hidden` only when there is one. */
  function indexText(entries) {
    const all = entries.slice().sort((a, b) => (a.book || '').localeCompare(b.book || '') ||
      a.app.localeCompare(b.app) || a.title.localeCompare(b.title) || a.id.localeCompare(b.id));
    const out = { format: 'evm-index', formatVersion: 1, generatedAt: new Date().toISOString(),
      items: all.filter(e => !e.hidden) };
    const hidden = all.filter(e => e.hidden);
    if (hidden.length) out.hidden = hidden;
    return JSON.stringify(out, null, 2) + '\n';
  }

  /* A published song's file, downloaded as the teacher's OWN copy
     (`received: false`): an app files it as yours to keep working on —
     same id, so publishing it again from there replaces the published one.
     Read from GitHub when connected (it is newest there), else from the
     site. Its name says it is a copy, so it is never mistaken for an
     upload. */
  async function downloadPublished(entry) {
    try {
      let env = null;
      if (GH && GH.connected()) env = await GH.readJSON(entry.path);
      else {
        const res = await fetch('../' + encodeURIComponent(FOLDER) + '/' + encodeURIComponent(entry.path), { cache: 'no-store' });
        if (res.ok) env = await res.json();
      }
      if (!env || env.format !== 'evm-item') throw new Error('The file could not be read.');
      env.received = false;
      delete env.hidden;
      download(String(entry.path).replace(/\.json$/i, '') + '--my-copy.json', JSON.stringify(env, null, 2) + '\n');
      return true;
    } catch (e) {
      alert('Couldn’t download “' + (entry.title || 'that song') + '”.\n\n' + (e.message || e));
      return false;
    }
  }

  /* Connected: the ticked songs go straight into the Teacher Library, one
     commit with the index (and books.json, if a new book appeared). */
  async function publishTicked() {
    const chosen = items.filter(i => ticked.has(i.app + '|' + i.id) && !i.blank);
    if (!chosen.length) return;
    const behind = chosen.filter(i => stateOf(i) === 'behind');
    if (behind.length && !confirm('The Teacher Library has a newer version of ' +
        behind.map(i => '“' + i.title + '”').join(', ') + ' than this computer.\n\n' +
        'Publishing puts this older version back. Publish anyway?')) return;
    const btn = $('download-btn');
    btn.disabled = true;
    btn.textContent = 'Publishing…';
    try {
      const index = (await GH.readJSON('index.json')) || { items: [] };
      const booksJson = await GH.readJSON('books.json');
      const files = {};
      const byKey = {};
      (index.items || []).forEach(e => { byKey[e.app + '|' + e.id] = e; });
      (index.hidden || []).forEach(e => { byKey[e.app + '|' + e.id] = Object.assign({}, e, { hidden: true }); });
      chosen.forEach(item => {
        const env = envelopeOf(item);
        const path = fileName(item);
        const old = byKey[item.app + '|' + item.id];
        if (old && old.path !== path) files[old.path] = null;   // uploaded by hand under another name
        files[path] = JSON.stringify(env, null, 2) + '\n';
        byKey[item.app + '|' + item.id] = indexEntry(env, path);
      });
      const entries = Object.keys(byKey).map(k => byKey[k]);
      files['index.json'] = indexText(entries);
      const names = new Set(((booksJson && booksJson.books) || []).map(b => b && b.name).filter(Boolean));
      const before = names.size;
      entries.forEach(e => names.add(e.book || DEFAULT_BOOK));
      if (names.size !== before || !booksJson) {
        files['books.json'] = JSON.stringify({ format: 'evm-books', formatVersion: 1,
          books: [...names].sort((a, b) => a.localeCompare(b)).map(name => ({ name })) }, null, 2) + '\n';
      }
      const nHidden = chosen.filter(i => byKey[i.app + '|' + i.id].hidden).length;
      await GH.commit(files, 'Librarian: published ' + chosen.length + ' song' + (chosen.length === 1 ? '' : 's') +
        (nHidden ? ' (' + nHidden + ' hidden)' : '') +
        ' (' + chosen.map(i => i.title).slice(0, 3).join(', ') + (chosen.length > 3 ? ', …' : '') + ')');
      setPublished(entries);
      ticked.clear();
      render();
      toast(nHidden === chosen.length ? 'Published, hidden from students'
        : `Published — students see ${chosen.length === 1 ? 'it' : 'them'} in about a minute`);
      if (window.LibrarianPanel) window.LibrarianPanel.reload();
    } catch (e) {
      alert('Nothing was published.\n\n' + (e.message || e));
    }
    updateDock();
  }

  function setPublished(entries) {
    const map = {};
    entries.forEach(e => { map[e.app + '|' + e.id] = e; });
    published = map;
    setStatus();
    render();
  }

  async function downloadTicked() {
    const chosen = items.filter(i => ticked.has(i.app + '|' + i.id) && !i.blank);
    if (!chosen.length) return;
    const behind = chosen.filter(i => stateOf(i) === 'behind');
    if (behind.length && !confirm('The Teacher Library has a newer version of ' +
        behind.map(i => '“' + i.title + '”').join(', ') + ' than this computer.\n\n' +
        'Uploading these files would put the older version back. Download anyway?')) return;
    /* One at a time, a beat apart: browsers drop downloads fired in the
       same instant (Chrome asks once to allow several). */
    for (const item of chosen) {
      download(fileName(item), JSON.stringify(envelopeOf(item), null, 2) + '\n');
      await new Promise(r => setTimeout(r, 350));
    }
    $('done-title').textContent = `Downloaded ${chosen.length} file${chosen.length === 1 ? '' : 's'}`;
    $('done').hidden = false;
    $('done').scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast('Check your Downloads folder');
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
  }

  /* ---------------- wiring ---------------- */
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filter = btn.dataset.filter;
      document.querySelectorAll('.seg-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      render();
    });
  });
  $('select-todo').addEventListener('click', () => {
    items.forEach(i => { if (TO_PUBLISH(stateOf(i))) ticked.add(i.app + '|' + i.id); });
    render();
  });
  $('select-none').addEventListener('click', () => { ticked.clear(); render(); });
  $('bulk-book-apply').addEventListener('click', () => {
    const name = tidyBook($('bulk-book').value);
    const chosen = items.filter(i => ticked.has(i.app + '|' + i.id) && !i.blank);
    if (!name) { toast('Type a book name first'); return; }
    if (!chosen.length) { toast('Tick some songs first'); return; }
    chosen.forEach(i => setBook(i, name));
    render();
    toast(`${chosen.length} song${chosen.length === 1 ? '' : 's'} put in “${name}”`);
  });
  $('download-btn').addEventListener('click', () => (GH && GH.connected() ? publishTicked() : downloadTicked()));
  $('download-files-btn').addEventListener('click', downloadTicked);
  $('upload-link').href = UPLOAD_URL;
  $('folder-link').href = FOLDER_URL;

  /* Another tab may be where the song is being written: keep up with it. */
  window.addEventListener('storage', e => {
    if (SOURCES.some(s => s.key === e.key)) { collect(); render(); }
  });

  window.Librarian = {
    APP_NAMES, KIND_NAMES, DEFAULT_BOOK, INDEX_URL, BOOKS_URL,
    indexText, toast, setPublished, downloadPublished,
    setBookNote: (app, id, name) => { bookNotes[app + '|' + id] = tidyBook(name); saveBookNotes(); render(); },
    hasLocal: (app, id) => items.some(i => i.app === app && i.id === id),
    connectionChanged: () => { updateDock(); readPublished().then(() => { setStatus(); render(); }); }
  };

  collect();
  setStatus();
  render();
  readPublished().then(() => { setStatus(); render(); });
})();
