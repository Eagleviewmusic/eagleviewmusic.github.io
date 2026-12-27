/* ==========================================================================
   Melody Reader — setup.js
   --------------------------------------------------------------------------
   RR.Setup — Library → Set up for students (2026-12-07; it was a "soon"
   button since 2026-10-12). One page in the Library window, four parts
   (Melody Reader Design/CLASSROOM-STATS.md §3):

     1 The music       a Songbook song, one of your melody sets, a Practice
                       lesson's exercises — the whole thing or a section;
                       always played the Songs way
     2 How it looks    each Tools setting with a lock (🔒 it stays, and its
                       control is taken away), Listen / Practice / the
                       computer keyboard there or not, the tempo (free, a
                       range, or locked), the bars' text, the hint, the
                       greyed bars
     3 The table       the counts above it, its columns and the GOAL ROW —
                       built as the students will see it; three recipes
                       (Learn it · Polish it · Perform it) fill it in
     4 For the students  its name and directions

   🔗 Make the link saves it in My assignments (a Library folder, so it can
   be opened again, changed — keeping its id, so students' rows carry over
   and are judged by the new goals — or copied again) and copies the link
   for the Classroom's teacher page. The link is the usual short lesson
   link (lesson.js) with the assignment (`a`) inside it.
   ========================================================================== */
(function () {
  'use strict';
  const RR = window.RR, $ = RR.$, G = RR.Game, esc = RR.esc, A = RR.Assign;
  const S = RR.Setup = {};
  const MINE = 'rainbow_reader_my_assignments_v1';
  let d = null;               // the assignment being set up
  let linkTok = 0, linkNow = '', linkShown = false;
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : (many || one + 's'));
  const clone = o => JSON.parse(JSON.stringify(o));

  /* the three recipes ('@' = the tempo it begins at) */
  const RECIPES = {
    learn: { cols: { wrong: null, where: null, stops: 2, listen: null }, counts: { plays: 3, stars: 1, inrow: 0, days: 0 } },
    polish: { cols: { wrong: 1, where: null, stops: 1, steady: 2, metro: true }, counts: { plays: 5, stars: 2, inrow: 0, days: 0 } },
    perform: { cols: { wrong: 0, steady: 2, even: true, tempo: '@', helps: ['names'] }, counts: { plays: 5, stars: 0, inrow: 3, days: 0 } }
  };
  const RECIPE_NAMES = [['learn', 'Learn it'], ['polish', 'Polish it'], ['perform', 'Perform it']];

  /* ---- the music it can play ---- */
  function choices() {
    // your own songs are in Songs (2026-12-09), not with your other sets
    const sets = RR.Sets.list().filter(x => x.melodies.length && !/^lesson/.test(x.id) && !RR.Sets.copyOf(x) && x.song !== true).map(x => RR.teachLevel('M:' + x.id)).filter(Boolean);
    return [['Songs', RR.teachSongs()], ['My melodies', sets], ['Practice lessons', RR.teachLessons()], ['Your exercises', RR.teachExercises()]].filter(g => g[1].length);
  }
  const levelName = L => L ? (L.unit || L.adv || L.kind === 'song' || /^M:/.test(L.id) ? L.title : L.title + ' · ' + L.name) : 'Nothing to play';

  /* ---- a new one: from what is playing ---- */
  function fresh() {
    const m = G.mode, teach = m.kind === 'teach' && RR.teachLevel(m.id);
    const L = teach ? RR.teachLevel(m.id) : RR.teachLevel('S:hot-cross-buns') || RR.teachSongs()[0];
    const n = L ? L.ex.length : 1;
    const from = teach && m.song ? m.from | 0 : 0, to = teach && m.song ? Math.min(n - 1, m.to == null ? n - 1 : m.to | 0) : n - 1;
    const look = RR.teachLook();
    const out = {
      id: A.newId(), edit: false, name: L ? RR.clip(levelName(L), 50) : 'Assignment', note: '',
      music: { id: L ? L.id : '', part: !(from === 0 && to === n - 1), from, to },
      look: { colour: look.colour, staff: look.staff, labels: look.labels, beat: look.beat, auto: true },
      lock: [], off: [],
      tempo: { start: RR.snapTempo(G.tempo || RR.TEMPO.DEFAULT), mode: 'free', min: 60, max: 100 },
      x: { bars: 'both', glow: 'after2', grey: true },
      recipe: 'polish', cols: {}, counts: {}
    };
    useRecipe(out, 'polish');
    return out;
  }
  function useRecipe(o, k) {
    const r = RECIPES[k];
    o.recipe = k;
    o.cols = {};
    Object.keys(r.cols).forEach(c => { o.cols[c] = r.cols[c] === '@' ? o.tempo.start : clone(r.cols[c]); });
    o.counts = clone(r.counts);
  }

  /* ---- My assignments: kept in this browser ---- */
  function readMine() {
    try { const a = JSON.parse(localStorage.getItem(MINE) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.d && x.d.id) : []; } catch (e) { return []; }
  }
  const writeMine = list => RR.save(MINE, list.slice(0, 200));
  function saveMine() {
    const list = readMine().filter(x => x.d.id !== d.id);
    list.unshift({ d: Object.assign(clone(d), { edit: true }), updated: Date.now() });
    if (!writeMine(list)) { RR.cantSave('“' + d.name + '”'); return false; }
    d.edit = true;
    return true;
  }
  S.list = () => readMine().map(x => {
    const L = RR.teachLevel(x.d.music.id);
    const c = x.d.counts, bits = [];
    if (c.plays) bits.push(plural(c.plays, 'play-through'));
    if (c.stars) bits.push('★ ' + c.stars);
    if (c.inrow) bits.push('★ ' + c.inrow + ' in a row');
    return { id: x.d.id, name: x.d.name, sub: (L ? levelName(L) + (x.d.music.part ? ' · slides ' + (x.d.music.from + 1) + '–' + (x.d.music.to + 1) : '') : 'its music isn’t here any more') + (bits.length ? ' · ' + bits.join(' · ') : '') };
  });
  S.remove = function (id) { writeMine(readMine().filter(x => x.d.id !== id)); };

  /* ---- the assignment as the link carries it ---- */
  function assignment() {
    const cols = {};
    Object.keys(d.cols).forEach(k => { cols[k] = d.cols[k]; });
    const t = d.tempo;
    return A.clean({ id: d.id, name: d.name, note: d.note, cols, counts: d.counts, lock: d.lock, off: d.off,
      tempo: t.mode === 'free' ? null : t.mode === 'lock' ? { min: t.start, max: t.start } : { min: Math.min(t.min, t.max), max: Math.max(t.min, t.max) }, x: d.x });
  }
  function linkData() {
    const L = RR.teachLevel(d.music.id);
    if (!L) return null;
    const n = L.ex.length, from = d.music.part ? Math.min(d.music.from, n - 1) : 0, to = d.music.part ? Math.max(from, Math.min(d.music.to, n - 1)) : n - 1;
    let tempo = d.tempo.start;
    if (d.tempo.mode === 'range') tempo = Math.max(Math.min(d.tempo.min, d.tempo.max), Math.min(Math.max(d.tempo.min, d.tempo.max), tempo));
    return RR.Lesson.assignmentData({ id: L.id, from, to, look: d.look, auto: d.look.auto, tempo, a: assignment() });
  }
  /* its music has gone (the song deleted, its slides all taken out): there is no link to make, and the clipboard is
     left alone (2026-12-26: it said "copied", over an emptied clipboard) */
  const noMusic = todo => RR.toast('No link was copied: the music for “' + d.name + '” isn’t here any more. ' + todo, 7000);
  function makeLink() {
    const data = linkData();
    if (!data) return Promise.resolve('');
    const tok = ++linkTok;
    linkNow = '';
    const p = RR.Lesson.shortLink(d.name || 'Assignment', data);
    p.then(l => {
      if (tok !== linkTok) return;
      linkNow = l;
      const out = $('#as-link');
      if (out) out.value = l;
      const len = $('#mel-body .as-link-len');
      if (len) len.textContent = l.length.toLocaleString() + ' characters';
    });
    return p;
  }
  async function copyText(text) {
    if (typeof text !== 'string' && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      try { await navigator.clipboard.write([new ClipboardItem({ 'text/plain': Promise.resolve(text).then(t => new Blob([t], { type: 'text/plain' })) })]); return true; } catch (_) { /* below */ }
    }
    const t = await text;
    try { await navigator.clipboard.writeText(t); return true; } catch (_) { return false; }
  }

  /* ================= the page ================= */
  const seg = (k, list, cur, label) => '<div class="seg" role="group"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '>' + list.map(([v, w]) =>
    '<button type="button" data-as="' + k + '" data-v="' + esc(String(v)) + '" class="' + (String(cur) === String(v) ? 'on' : '') + '" aria-pressed="' + (String(cur) === String(v)) + '">' + w + '</button>').join('') + '</div>';
  const opts = (list, cur) => list.map(([v, w]) => '<option value="' + esc(String(v)) + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + esc(w) + '</option>').join('');
  const lockBtn = k => {
    const on = d.lock.includes(k);
    return '<button type="button" class="as-lock' + (on ? ' on' : '') + '" data-as="lock" data-v="' + k + '" aria-pressed="' + on + '" title="' + (on ? 'Locked: it stays this way, and students don’t see the control' : 'Students can change it (it starts this way)') + '">' +
      (on ? '🔒 Locked' : '🔓 They can change it') + '</button>';
  };
  const offSeg = (k, label) => seg('off', [[k + ':on', 'Allowed'], [k + ':off', 'Off']], k + (d.off.includes(k) ? ':off' : ':on'), label);

  function musicHtml() {
    const L = RR.teachLevel(d.music.id), n = L ? L.ex.length : 1;
    const all = choices(), here = all.some(([, list]) => list.some(x => x.id === d.music.id));
    const groups = (here ? '' : '<option value="" disabled selected>Not here any more — pick the music</option>') + all.map(([g, list]) => '<optgroup label="' + esc(g) + '">' + list.map(x =>
      '<option value="' + esc(x.id) + '"' + (x.id === d.music.id ? ' selected' : '') + '>' + esc(levelName(x)) + ' (' + plural(x.ex.length, 'slide') + ')</option>').join('') + '</optgroup>').join('');
    const nums = Array.from({ length: n }, (_, i) => [i, String(i + 1)]);
    return '<section class="as-part"><h3><span class="as-n">1</span>The music</h3>' +
      '<div class="row"><span class="lbl">Play</span><select id="as-music" aria-label="The music">' + groups + '</select></div>' +
      '<div class="row"><span class="lbl">What</span>' + seg('part', [['whole', 'The whole thing'], ['part', 'A section']], d.music.part ? 'part' : 'whole') +
        (d.music.part ? '<span class="sw-range"><label>Slide <select id="as-from">' + opts(nums, d.music.from) + '</select></label> <label>to <select id="as-to">' + opts(nums, d.music.to) + '</select></label></span>' : '') + '</div>' +
      RR.note('as-m', 'Students play it the Songs way: each slide hands on to the next. A play-through is the whole thing (or the section), first slide to last, without skipping — each one is a row in their table.') + '</section>';
  }
  function lookHtml() {
    const L = d.look, t = d.tempo, marks = RR.TEMPO.MARKS.map(m => [m, m + ' BPM']);
    return '<section class="as-part"><h3><span class="as-n">2</span>How it looks, and what they can change</h3>' +
      '<table class="helps as-look"><tbody>' +
        '<tr><td>Note Colors</td><td>' + seg('look:colour', [['solid', 'Solid'], ['always', 'Transparent'], ['lit', 'When Played'], ['black', 'Black']], L.colour) + '</td><td>' + lockBtn('colour') + '</td></tr>' +
        '<tr><td>Staff Color</td><td>' + seg('look:staff', [['notes', 'Its Notes’ Lines'], ['all', 'All Lines'], ['plain', 'Black']], L.staff) + '</td><td>' + lockBtn('staff') + '</td></tr>' +
        '<tr><td>Text below the notes</td><td>' + seg('look:labels', [['letters', 'Letter Name'], ['solfege', 'Solfège'], ['none', 'Nothing']], L.labels) + '</td><td>' + lockBtn('labels') + '</td></tr>' +
        '<tr><td>Metronome sound</td><td>' + seg('look:beat', [['click', 'Click'], ['drums', 'Drum beat']], L.beat) + '</td><td>' + lockBtn('beat') + '</td></tr>' +
        '<tr><td>Auto-Next Slide</td><td>' + seg('look:auto', [[true, 'On'], [false, 'Off']], L.auto) + '</td><td>' + lockBtn('auto') + '</td></tr>' +
        '<tr><td>Tempo</td><td><label class="as-inline">Begins at <select id="as-tempo">' + opts(marks, t.start) + '</select></label>' +
          seg('tmode', [['free', 'They choose'], ['range', 'A range'], ['lock', 'Locked']], t.mode) +
          (t.mode === 'range' ? '<span class="sw-range"><label>From <select id="as-tmin">' + opts(marks, t.min) + '</select></label> <label>to <select id="as-tmax">' + opts(marks, t.max) + '</select></label></span>' : '') + '</td><td></td></tr>' +
        '<tr><td>Listen</td><td>' + offSeg('listen', 'Listen') + '</td><td></td></tr>' +
        '<tr><td>Practice <small>(a slide goes round until you move on)</small></td><td>' + offSeg('practice', 'Practice') + '</td><td></td></tr>' +
        '<tr><td>Computer keyboard</td><td>' + offSeg('kbd', 'Computer keyboard') + '</td><td></td></tr>' +
        '<tr><td>Xylophone bar</td><td>' + seg('x:bars', [['letters', 'Letter'], ['numbers', 'Number'], ['both', 'Both'], ['neither', 'Neither']], d.x.bars) + '</td><td></td></tr>' +
        '<tr><td>Xylophone hint</td><td>' + seg('x:glow', [['never', 'Never'], ['after2', 'After 2 slips'], ['always', 'Always']], d.x.glow) + '</td><td></td></tr>' +
        '<tr><td>Grey out unused bars</td><td>' + seg('x:grey', [[true, 'On'], [false, 'Off']], d.x.grey) + '</td><td></td></tr>' +
      '</tbody></table>' +
      RR.note('as-l', 'A locked setting stays as you set it, and its control is taken away. Settings without a lock are yours alone: students can’t reach them. Off takes the button away.') + '</section>';
  }

  /* each column's goal, chosen in the goal row */
  const upTo = (one, many) => [['', 'just shown'], [0, 'None']].concat([1, 2, 3, 4, 5, 6, 8, 10].map(n => [n, '≤ ' + n]));
  function goalChoices(k) {
    if (k === 'wrong' || k === 'stops') return upTo();
    if (k === 'steady') return [['', 'just shown'], [1, 'Mostly steady or better'], [2, 'Steady or better'], [3, 'Rock steady']];
    if (k === 'even') return [['', 'just shown'], ['true', 'Even']];
    if (k === 'tempo') return [['', 'just shown']].concat(RR.TEMPO.MARKS.map(m => [m, '≥ ' + m]));
    if (k === 'metro') return [['', 'just shown'], ['true', 'With it']];
    if (k === 'helps') return [['', 'just shown'], ['names', 'Letter names off'], ['names,colours', 'Letter names and colours off'], ['names,colours,staff', 'Every help off'], ['colours', 'Note colours off']];
    if (k === 'ontime') return [['', 'just shown']].concat([60, 75, 85, 90, 95].map(n => [n, n + '% or more']));
    if (k === 'score') return [['', 'just shown']].concat([75, 80, 85, 90, 95].map(n => [n, n + ' or more']));
    return null;
  }
  const goalValue = (k, g) => g == null ? '' : Array.isArray(g) ? g.join(',') : g === true ? 'true'
    : k === 'score' && g <= 3 ? String([50, 75, 85][g - 1] || '') : String(g);     // a score goal saved as stars
  function readGoal(k, v) {
    if (v === '') return null;
    if (k === 'helps') return v.split(',');
    if (v === 'true') return true;
    return +v;
  }
  function countSel(k, label, min) {
    const n = d.counts[k] | 0;
    const list = (min ? [] : [[0, 'not used']]).concat(Array.from({ length: 20 }, (_, i) => [i + 1, String(i + 1)]));
    return '<label class="as-cfield' + (n ? '' : ' unused') + '">' + label + ' <select data-count="' + k + '">' + opts(list, n) + '</select></label>';
  }
  function readback() {
    const c = d.cols, g = [];
    const pl = (n, one, many) => n === 0 ? 'no ' + (many || one + 's') : n + ' ' + (n === 1 ? one : many || one + 's') + ' or fewer';
    if (c.wrong != null && 'wrong' in c) g.push(pl(c.wrong, 'wrong note'));
    if (c.stops != null && 'stops' in c) g.push(pl(c.stops, 'stop'));
    if (c.steady != null && 'steady' in c) g.push(c.steady === 3 ? 'a rock steady beat' : 'a ' + A.STEADY[c.steady].toLowerCase() + ' beat or better');
    if (c.even) g.push('an even tempo');
    if (c.tempo != null && 'tempo' in c) g.push(c.tempo + ' BPM or faster');
    if (c.metro) g.push('the metronome on');
    if (c.helps) g.push(A.goalText('helps', c.helps).toLowerCase().replace(/ off$/, '') + ' off');
    if (c.ontime) g.push(c.ontime + '% of the notes on time');
    if (c.score) g.push('a score of ' + (c.score <= 3 ? [50, 75, 85][c.score - 1] : c.score) + ' or more');
    const goals = g.length > 1 ? g.slice(0, -1).join(', ') + ' and ' + g[g.length - 1] : g[0] || '';
    const k = d.counts, out = [];
    if (k.plays) out.push('Play it ' + (k.plays === 1 ? 'once' : k.plays + ' times') + '.');
    if (goals && k.stars) out.push('At least ' + k.stars + ' of them with ' + goals + '.');
    if (goals && k.inrow) out.push('The last ' + k.inrow + ' in a row with ' + goals + '.');
    if (goals && !k.stars && !k.inrow) out.push('Each row turns green where it has ' + goals + '.');
    if (k.days) out.push('On ' + plural(k.days, 'different day') + '.');
    if (!goals) out.push('No goals yet: every column is just shown.');
    // a help you locked on can't be off: that goal could never turn green
    const stuck = (c.helps || []).filter(h => ({ names: d.lock.includes('labels') && d.look.labels !== 'none', colours: d.lock.includes('colour') && d.look.colour !== 'black', staff: d.lock.includes('staff') && d.look.staff !== 'plain' })[h]);
    if (stuck.length) out.push('Careful: you locked the ' + stuck.map(h => ({ names: 'letter names', colours: 'note colors', staff: 'staff colors' })[h]).join(' and ') + ' on, so the Helps goal can never turn green.');
    return out.join(' ');
  }
  function tableHtml() {
    // On time and Score are in every table (assign.js ALWAYS): no ✕, never in + Add a column
    const always = k => A.ALWAYS.includes(k);
    const shown = A.COLS.filter(k => k in d.cols || always(k)), missing = A.COLS.filter(k => !(k in d.cols) && !always(k));
    const head = '<tr><th>#</th><th>When</th>' + shown.map(k => '<th>' + esc(A.HEAD[k]) + (always(k) ? '' : '<button type="button" class="as-rm" data-as="rm" data-v="' + k + '" aria-label="Take out the ' + esc(A.HEAD[k]) + ' column" title="Take this column out">✕</button>') + '</th>').join('') + '</tr>';
    const goal = '<tr class="as-goal"><td>Goal</td><td></td>' + shown.map(k => {
      const list = goalChoices(k);
      return '<td>' + (list ? '<select data-goal="' + k + '" aria-label="The goal for ' + esc(A.HEAD[k]) + '">' + opts(list, goalValue(k, d.cols[k])) + '</select>' : '<span class="as-just">just shown</span>') + '</td>';
    }).join('') + '</tr>';
    return '<section class="as-part"><h3><span class="as-n">3</span>The table</h3>' +
      '<div class="as-recipes"><span class="lbl">Start from:</span>' + RECIPE_NAMES.map(([k, w]) => '<button type="button" class="pill-btn as-recipe' + (d.recipe === k ? ' on' : '') + '" data-as="recipe" data-v="' + k + '">' + w + '</button>').join('') + '</div>' +
      '<div class="as-counts-row">' + countSel('plays', 'Play-throughs') + countSel('stars', '★ Every goal') + countSel('inrow', '★ In a row') + countSel('days', 'Days') + '</div>' +
      '<div class="as-wrap"><table class="as-table as-build"><thead>' + head + '</thead><tbody>' + goal +
        '<tr class="as-sample"><td>#1</td><td>Today</td>' + shown.map(k => '<td>' + (k === 'where' ? '<span class="as-strip"><i></i><i></i><i class="r"></i><i></i></span>' : '…') + '</td>').join('') + '</tr></tbody></table></div>' +
      (missing.length ? '<div class="as-add"><span class="lbl">+ Add a column:</span>' + missing.map(k => '<button type="button" class="pill-btn as-addcol" data-as="add" data-v="' + k + '">' + esc(A.HEAD[k]) + '</button>').join('') + '</div>' : '') +
      '<p class="as-readback">' + esc(readback()) + '</p>' +
      RR.note('as-t', 'Each play-through is a row, the newest at the top under the goal row; each cell turns green or red against its goal. A row with every goal green gets a ★. The counts above the table are what the assignment needs: “★ Every goal” counts the ★ rows.') + '</section>';
  }
  function studentsHtml() {
    return '<section class="as-part"><h3><span class="as-n">4</span>For the students</h3>' +
      '<div class="row"><span class="lbl">Its name</span><input type="text" id="as-name" maxlength="60" value="' + esc(d.name) + '" placeholder="Hot Cross Buns: polish it"></div>' +
      '<div class="row"><span class="lbl">Directions</span><textarea id="as-note" maxlength="300" rows="2" placeholder="Play it all the way through 5 times. Get at least two with every goal green.">' + esc(d.note) + '</textarea></div></section>';
  }
  function linkHtml() {
    if (!linkShown) return '';
    return '<section class="as-part as-linkbox"><h3>🔗 The link</h3>' +
      '<div class="row"><button type="button" class="pill-btn primary" data-as="copy">Copy the link</button><small class="as-link-len" aria-live="polite"></small></div>' +
      '<div class="row"><input type="text" id="as-link" readonly aria-label="The assignment link" placeholder="Making the link…"></div>' +
      RR.note('as-k', 'Paste it into the Classroom’s teacher page. Students open it inside the Classroom, practise, check their table, and send it to you; Send turns on for it by itself.') + '</section>';
  }
  S.html = function () {
    if (!d) d = fresh();
    if (linkShown) Promise.resolve().then(makeLink);
    return '<div class="as-setup">' + (d.edit ? '<p class="as-editing">Changing “' + esc(d.name) + '”. Students’ rows carry over and are judged by the new goals. <button type="button" class="h-link" data-as="copyof">Make a copy instead</button></p>' : '') +
      musicHtml() + lookHtml() + tableHtml() + studentsHtml() + linkHtml() +
      '<div class="lb-foot"><button type="button" class="pill-btn" data-as="save">Save in My assignments</button>' +
      '<button type="button" class="pill-btn go" data-as="link">🔗 Make the link</button></div></div>';
  };
  /* open it: a new one from what's playing, or one of My assignments */
  S.start = function (id) {
    const got = id && readMine().find(x => x.d.id === id);
    d = got ? Object.assign(fresh(), clone(got.d), { edit: true }) : fresh();
    linkShown = false; linkNow = '';
  };
  const redraw = focus => {
    RR.Melodies.render();
    const f = focus && document.querySelector('#mel-body ' + focus);
    if (f) f.focus({ preventScroll: true });
  };

  S.click = function (t) {
    const b = t.closest('[data-as]');
    if (!b || !d) return false;
    const a = b.dataset.as, v = b.dataset.v;
    const keep = '[data-as="' + a + '"]' + (v != null ? '[data-v="' + v + '"]' : '');
    if (a === 'part') { d.music.part = v === 'part'; redraw(keep); }
    else if (a.indexOf('look:') === 0) { const k = a.slice(5); d.look[k] = k === 'auto' ? v === 'true' : v; redraw(keep); }
    else if (a.indexOf('x:') === 0) { const k = a.slice(2); d.x[k] = k === 'grey' ? v === 'true' : v; redraw(keep); }
    else if (a === 'lock') { d.lock = d.lock.includes(v) ? d.lock.filter(x => x !== v) : d.lock.concat(v); redraw(keep); }
    else if (a === 'off') { const [k, w] = v.split(':'); d.off = d.off.filter(x => x !== k).concat(w === 'off' ? [k] : []); redraw('[data-as="off"][data-v="' + v + '"]'); }
    else if (a === 'tmode') { d.tempo.mode = v; redraw(keep); }
    else if (a === 'recipe') { useRecipe(d, v); redraw(keep); }
    else if (a === 'rm') { delete d.cols[v]; d.recipe = ''; redraw('.as-build'); }
    else if (a === 'add') { d.cols[v] = null; d.recipe = ''; redraw('[data-goal="' + v + '"]'); }
    else if (a === 'copyof') { d.id = A.newId(); d.edit = false; d.name = RR.clip(d.name + ' (copy)', 60); linkShown = false; redraw('#as-name'); RR.toast('A copy: its own new table, saved when you make its link'); }
    else if (a === 'save') { if (saveMine()) RR.toast('“' + d.name + '” is in My assignments'); redraw(); }
    else if (a === 'link') {
      if (!linkData()) { RR.toast('Pick the music first'); return true; }
      saveMine();
      linkShown = true;
      redraw('[data-as="copy"]');
      const box = document.querySelector('#mel-body .as-linkbox'); if (box) box.scrollIntoView({ block: 'nearest' });
    }
    else if (a === 'copy') {
      if (!linkNow && !linkData()) { noMusic('Pick its music again.'); return true; }
      copyText(linkNow || makeLink()).then(ok => {
        if (ok) RR.toast('Assignment link copied — paste it into the Classroom');
        else { const f = $('#as-link'); if (f) f.select(); RR.toast('Select the link and copy it'); }
      });
    }
    else return false;
    return true;
  };
  S.input = function (e) {
    if (!d) return false;
    const id = e.target.id;
    if (id === 'as-name') { d.name = RR.clip(e.target.value, 60); if (linkShown) makeLink(); return true; }
    if (id === 'as-note') { d.note = RR.clip(e.target.value, 300); if (linkShown) makeLink(); return true; }
    return false;
  };
  S.change = function (e) {
    if (!d) return false;
    const el = e.target, id = el.id;
    if (id === 'as-music') {
      const L = RR.teachLevel(el.value);
      if (!L) return true;
      const wasName = d.name, oldL = RR.teachLevel(d.music.id);
      d.music = { id: L.id, part: false, from: 0, to: L.ex.length - 1 };
      if (!wasName || (oldL && wasName === RR.clip(levelName(oldL), 50))) d.name = RR.clip(levelName(L), 50);
      redraw('#as-music');
    }
    else if (id === 'as-from') { d.music.from = +el.value; d.music.to = Math.max(d.music.to, d.music.from); redraw('#as-from'); }
    else if (id === 'as-to') { d.music.to = +el.value; d.music.from = Math.min(d.music.from, d.music.to); redraw('#as-to'); }
    else if (id === 'as-tempo') { d.tempo.start = +el.value; redraw('#as-tempo'); }
    else if (id === 'as-tmin') { d.tempo.min = +el.value; redraw('#as-tmin'); }
    else if (id === 'as-tmax') { d.tempo.max = +el.value; redraw('#as-tmax'); }
    else if (el.dataset.goal) { const k = el.dataset.goal; d.cols[k] = readGoal(k, el.value); d.recipe = ''; redraw('[data-goal="' + k + '"]'); }
    else if (el.dataset.count) { d.counts[el.dataset.count] = +el.value; d.recipe = ''; redraw('[data-count="' + el.dataset.count + '"]'); }
    else return false;
    return true;
  };
  /* My assignments' 🔗: the link made from a saved one, onto the clipboard */
  S.copySaved = function (id) {
    const was = d;
    S.start(id);
    if (!linkData()) { noMusic('Open it (✎) and pick its music again.'); d = was; return; }
    const p = makeLink();
    d = was;
    copyText(p).then(ok => RR.toast(ok ? 'Assignment link copied — paste it into the Classroom' : 'Open it (✎) and copy the link there'));
  };
})();
