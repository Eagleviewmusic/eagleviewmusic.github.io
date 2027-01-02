/* app.js — the page: folders on the left, pictures in the middle, My file on the right.
   An entry in My file is { k, id, o, look, name, make? }: which picture, the options and look it was added with, its
   file name, and for something built on a maker page, what was built. Pictures are always drawn again from that. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], { CATS, ITEMS } = Catalog, KEY = 'everything_file_v1';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };

  /* ------------------------------------------------ what can be set */
  const NOTESETS = { evm: { C: '#ff3b30', D: '#ff9500', E: '#ffcc00', F: '#34c759', G: '#48c4c8', A: '#007aff', B: '#af52de' }, file: { C: '#cc0000', D: '#ff6600', E: '#ffe600', F: '#00a000', G: '#00a3a3', A: '#0000d6', B: '#cc00a0' }, tubes: { C: '#e3242b', D: '#f58220', E: '#fff200', F: '#8dc63f', G: '#008a5e', A: '#6a3d9a', B: '#ec2f92' } };
  const INKS = [['#16181d', 'Black'], ['#ffffff', 'White'], ['#6b7280', 'Gray'], ['#d3222a', 'Red'], ['#f07d00', 'Orange'], ['#f2c200', 'Yellow'], ['#1f9d4d', 'Green'], ['#14a3a8', 'Teal'], ['#1d5fd6', 'Blue'], ['#8b3fd0', 'Purple'], ['#d62b8a', 'Pink']];
  const SKINS = [['#fbe0c8', 'Skin 1'], ['#e8bf97', 'Skin 2'], ['#cf9a6b', 'Skin 3'], ['#a56a3f', 'Skin 4'], ['#7a4526', 'Skin 5'], ['#4e2c1a', 'Skin 6'], ['#ffffff', 'White'], ['#16181d', 'Black']];
  const OPTS = {
    syll: ['Words under the notes', [['none', 'None'], ['kodaly', 'Ta, ti-ti (Kodály)'], ['beat', 'Ta, ta-ti (beat-centered)'], ['gordon', 'Du, du-de (Gordon)'], ['takadimi', 'Ta, ta-di (Takadimi)'], ['count', '1 e & a'], ['fruit', 'Fruit words']], 'select'],
    box: ['Beat boxes', [['color', 'Color'], ['outline', 'White'], ['none', 'None']]], sticks: ['Notes', [['off', 'With heads'], ['on', 'Sticks']]],
    value: ['Note', [['q', 'Quarter'], ['h', 'Half'], ['w', 'Whole'], ['e', 'Eighth'], ['s', 'Sixteenth']], 'select'], names: ['Names', [['none', 'None'], ['in', 'In the note'], ['below', 'Under it'], ['solfa', 'Do re mi']], 'select'], lines: ['Draw', [['staff', 'Staff and clef'], ['noclef', 'Staff only'], ['off', 'Note only']], 'select'],
    clef: ['Clef', [['treble', 'Treble'], ['bass', 'Bass'], ['alto', 'Alto'], ['tenor', 'Tenor']], 'select'], sigstaff: ['Draw', [['on', 'On a staff'], ['off', 'Signs only']]], mean: ['Meaning under it', [['off', 'Off'], ['on', 'On']]],
    skin: ['Skin', SKINS, 'skin'], signword: ['Under the hand', [['none', 'Nothing'], ['word', 'Do'], ['letter', 'd']]], names2: ['Letters', [['on', 'On'], ['off', 'Off']]],
    kbname: ['Letters', [['lit', 'Lit keys'], ['all', 'Every key'], ['off', 'Off']]], kbcolor: ['Key color', [['lit', 'Note color'], ['plain', 'One color'], ['pale', 'Pale rainbow'], ['full', 'Full rainbow']], 'select'], kbmark: ['Show a key with', [['fill', 'Color'], ['dot', 'Dot'], ['arrow', 'Arrow']]],
    recview: ['Draw', [['whole', 'Whole recorder'], ['dots', 'Holes only']]], reccolor: ['Covered holes', [['note', 'Note color'], ['black', 'Black'], ['ink', 'Picture color']], 'select'], recname: ['Note name', [['on', 'On'], ['off', 'Off']]],
    chname: ['Chord name', [['on', 'On'], ['off', 'Off']]], chfinger: ['Finger numbers', [['on', 'On'], ['off', 'Off']]], chcolor: ['Dots', [['ink', 'Picture color'], ['color', 'Blue']]], chstrings: ['String names', [['off', 'Off'], ['on', 'On']]], bandstaff: ['Note on a staff', [['on', 'On'], ['off', 'Off']]],
    art: ['Style', [['color', 'Color'], ['line', 'To color in'], ['shadow', 'Shadow']]]
  };
  const FIRST = { box: 'color', syll: 'none', sticks: 'off', value: 'q', names: 'none', lines: 'staff', clef: 'treble', sigstaff: 'on', mean: 'off', skin: '#e8bf97', signword: 'none', names2: 'on', kbname: 'lit', kbcolor: 'lit', kbmark: 'fill', recview: 'whole', reccolor: 'note', recname: 'on', chname: 'on', chfinger: 'on', chcolor: 'ink', chstrings: 'off', bandstaff: 'on', art: 'color' };
  const LOOK = { ink: '#16181d', rainbow: false, set: 'evm', edge: '', edgeW: 2, card: 'none', cardColor: '#ffffff', label: false };
  const SIZES = { S: [3, 300, 'Small', 'worksheets'], M: [6, 600, 'Medium', 'slides'], L: [12, 1200, 'Large', 'full-screen slides'], X: [24, 2400, 'Extra large', 'posters'] };

  const S = { at: 'start', o: Object.assign({}, FIRST), look: Object.assign({}, LOOK), file: [], size: 'M', match: true, folders: false, svg: false, zip: '', makers: {}, mine: null, fold: {} };
  try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); for (const k of Object.keys(S)) if (v[k] !== undefined) S[k] = v[k]; S.o = Object.assign({}, FIRST, S.o); S.look = Object.assign({}, LOOK, S.look); S.file = (Array.isArray(S.file) ? S.file : []).filter(e => e && (e.make ? Makers[e.make.t] : ITEMS.has(e.id))); } catch (e) { console.warn(e); }
  let saving = 0; const keep = () => { clearTimeout(saving); saving = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('This browser is not letting the page save. Download your pictures before you close it.'); } }, 200); };

  /* ------------------------------------------------ drawing an entry */
  const lookFor = e => Object.assign({}, LOOK, e.look, { notes: (e.look.set === 'mine' && e.look.mine) || NOTESETS[e.look.set] || NOTESETS.evm, skin: e.o.skin && e.o.skin !== 'none' ? e.o.skin : '#e8bf97' });
  function build(e, src) {
    const p = new Pic(), it = e.make ? null : ITEMS.get(e.id), kind = e.make ? Makers[e.make.t].kind(e.make.d) : it.kind;
    if (e.make) Makers[e.make.t].draw(p, e.make.d, e); else it.draw(p, e.o);
    const f = Draw.finish(p, lookFor(e), { art: it && it.cat !== 'solfege' && uses(it).includes('art') && !it.photo ? e.o.art : 'color', name: e.name.replace(/ Drawing$/, ''), unit: kind === 'staff' ? 10 : kind === 'slide' ? 18 : 12, pad: kind === 'slide' ? 0 : undefined, src: src || (id => 'pics3d/' + id + '.webp') });
    f.kind = kind; f.photo = it && it.photo ? it.file : null; return f;
  }
  const uses = it => (CATS.find(c => c.id === it.cat) || { uses: [] }).uses;
  function pixels(f, size) {
    const [k, side] = SIZES[size || S.size]; let s = f.kind === 'staff' && S.match ? k : f.kind === 'slide' ? { S: 960, M: 1920, L: 1920, X: 3840 }[size || S.size] / f.w : side * (f.w / f.h > 3 ? 2 : 1) / Math.max(f.w, f.h);
    if (f.photo) s = Math.min(s, Math.max(...PICS3D_SIZES[f.photo]) / 100); s = Math.min(s, 8000 / Math.max(f.w, f.h), Math.sqrt(36e6 / (f.w * f.h)));
    return { w: Math.max(1, Math.round(f.w * s)), h: Math.max(1, Math.round(f.h * s)), dpi: f.kind === 'staff' && S.match ? s * 40 : f.kind === 'slide' ? f.w * s / 10 : Math.max(f.w, f.h) * s / (f.w / f.h > 3 ? 5 : 2.5) };
  }
  async function toPng(e, size) { const it = !e.make && ITEMS.get(e.id); let src; if (it && it.photo) { const d = await Export.photo(it.file); src = () => d; } const f = build(e, src), q = pixels(f, size); return { png: await Export.png(f, q.w, q.h, q.dpi), f, q }; }
  const thumb = (f, w, h) => { const k = Math.min(w / f.w, h / f.h, f.kind === 'staff' ? 1.7 : 9); return f.svg(Math.round(f.w * k * 10) / 10, Math.round(f.h * k * 10) / 10); };
  /* white pictures need something behind them to be seen */
  const ground = look => look.card !== 'none' ? '' : Draw.light(look.ink) > .6 && !look.rainbow ? 'dark' : look.edge && Draw.light(look.edge) > .6 ? 'mid' : '';

  /* names: what the picture is, then only what is different from plain */
  function nameOf(it, o, look) {
    const u = uses(it), t = [], say = (k, map) => { if (u.includes(k) && map[o[k]]) t.push(map[o[k]]); };
    if (it.cat === 'onstaff') say('value', { h: 'Half', w: 'Whole', e: 'Eighth', s: 'Sixteenth' }); if (it.cat === 'scales' || (it.cat === 'signs' && o.sigstaff === 'on')) say('clef', { bass: 'Bass Clef', alto: 'Alto Clef', tenor: 'Tenor Clef' });
    if (it.cat === 'rhythm') { say('syll', { kodaly: 'Kodaly', beat: 'Beat-centered', gordon: 'Gordon', takadimi: 'Takadimi', count: 'Counting', fruit: 'Fruit' }); say('sticks', { on: 'Sticks' }); } say('names', { in: 'Named', below: 'Named', solfa: 'Solfege' }); if (!it.photo) say('art', { line: 'To Color', shadow: 'Shadow' });
    if (!it.photo && it.cat !== 'inst' && it.cat !== 'body' && look.rainbow && /^(onstaff|scales|solfege|signs|names)$/.test(it.cat)) t.push('Color'); else if (look.ink !== LOOK.ink && !it.photo && !(it.cat === 'inst' || it.cat === 'body') ) { const c = INKS.find(i => i[0] === look.ink); t.push(c ? c[1] : 'Color'); }
    return it.name + (t.length ? ' - ' + t.join(' ') : '');
  }
  const pick = (o, ks) => Object.fromEntries(ks.map(k => [k, o[k]]));
  const sig = e => e.make ? 'make' + JSON.stringify(e.make) + JSON.stringify(e.look) : e.id + '|' + uses(ITEMS.get(e.id)).map(k => e.o[k]).join() + '|' + [e.look.ink, e.look.rainbow ? 1 : 0, e.look.set, e.look.edge, e.look.edge && e.look.edgeW, e.look.card, e.look.card !== 'none' && e.look.cardColor, e.look.label ? 1 : 0].join();
  let seq = Date.now(); const lookNow = () => Object.assign({}, S.look, S.look.set === 'mine' ? { mine: Object.assign({}, S.mine || NOTESETS.evm) } : {});
  function entry(id, o, look) { const it = ITEMS.get(id); o = Object.assign({}, S.o, o); look = Object.assign(lookNow(), look); return { k: ++seq, id, o: pick(o, uses(it)), look, name: nameOf(it, o, look) }; }

  /* ------------------------------------------------ the page */
  const main = $('#main'), rail = $('#rail'), lookBar = $('#look'), total = ITEMS.size;
  function drawRail() {
    const b = (id, t, c, n) => `<button class="tab${S.at === id && !query ? ' on' : ''}" data-at="${id}"${S.at === id && !query ? ' aria-current="page"' : ''}><i style="--c:${c}"></i><span>${t}</span>${n ? `<small>${n}</small>` : ''}</button>`;
    rail.innerHTML = b('start', 'Start here', '#f4b92b') + '<h2>Make your own</h2>' + Object.keys(Makers).map(k => b('make-' + k, Makers[k].title, '#2446c8')).join('') + '<h2>Pictures</h2>' + CATS.map(c => b(c.id, c.title, c.color, c.secs.reduce((a, s) => a + s.items.length, 0))).join('');
  }
  const control = (k, v, set) => {
    const [t, list, how] = OPTS[k]; if (how === 'select') return `<label class="opt"><span>${t}</span><select data-opt="${k}">${list.map(([a, b]) => `<option value="${a}"${a === v ? ' selected' : ''}>${b}</option>`).join('')}</select></label>`;
    if (how === 'skin') return `<div class="opt" role="group" aria-label="${t}"><span>${t}</span><div class="dots">${list.map(([c, n]) => `<button class="dot${c === v ? ' on' : ''}" style="--c:${c}" data-opt="${k}" data-v="${c}" title="${n}" aria-label="${n}" aria-pressed="${c === v}"></button>`).join('')}</div></div>`;
    return `<div class="opt" role="group" aria-label="${t}"><span>${t}</span><div class="seg">${list.map(([a, b]) => `<button class="${a === v ? 'on' : ''}" data-opt="${k}" data-v="${a}" aria-pressed="${a === v}">${b}</button>`).join('')}</div></div>`;
  };
  function drawLook() {
    const L = S.look, seg = (k, list) => `<div class="seg">${list.map(([a, b]) => `<button class="${String(L[k]) === String(a) ? 'on' : ''}" data-look="${k}" data-v="${a}" aria-pressed="${String(L[k]) === String(a)}">${b}</button>`).join('')}</div>`, pull = (k, list) => `<select data-lookpick="${k}">${list.map(([a, b]) => `<option value="${a}"${L[k] === a ? ' selected' : ''}>${b}</option>`).join('')}</select>`, own = !INKS.some(i => i[0] === L.ink);
    lookBar.innerHTML = `<div class="opt" role="group" aria-label="Color"><span>Color</span><div class="dots">${INKS.map(([c, n]) => `<button class="dot${!L.rainbow && c === L.ink ? ' on' : ''}" style="--c:${c}" data-look="ink" data-v="${c}" title="${n}" aria-label="${n}" aria-pressed="${!L.rainbow && c === L.ink}"></button>`).join('')}<label class="dot any${own && !L.rainbow ? ' on' : ''}" title="Any color" style="--c:${own ? L.ink : '#fff'}"><input type="color" data-color="ink" value="${L.ink}" aria-label="Any color"></label><button class="dot rain${L.rainbow ? ' on' : ''}" data-look="rainbow" data-v="1" title="Note colors: C red, D orange…" aria-label="Note colors" aria-pressed="${L.rainbow}"></button></div></div>
      <label class="opt"><span>Edge</span>${pull('edge', [['', 'None'], ['#ffffff', 'White'], ['#16181d', 'Black']])}</label><div class="opt"><label class="opt"><span>Behind it</span>${pull('card', [['none', 'Nothing'], ['card', 'Card'], ['square', 'Square'], ['circle', 'Circle']])}</label>${L.card !== 'none' ? `<label class="dot any on" title="Card color" style="--c:${L.cardColor}"><input type="color" data-color="cardColor" value="${L.cardColor}" aria-label="Card color"></label>` : ''}</div>
      <div class="opt"><span>Name on it</span>${seg('label', [['false', 'Off'], ['true', 'On']])}</div><button class="link" data-do="colors">Note colors…</button>`;
  }
  /* an explaining note that folds away into a circled i */
  const note = (id, t) => `<p class="note${S.fold[id] ? ' shut' : ''}" data-note="${id}"><span>${t}</span><button data-fold="${id}" title="${S.fold[id] ? esc(t) : 'Hide this note'}" aria-label="${S.fold[id] ? 'Show the note' : 'Hide the note'}">i</button></p>`;
  const cardHtml = (it, o, look) => { const e = { k: 0, id: it.id, o: pick(o, uses(it)), look, name: nameOf(it, o, look) }, f = build(e), on = mineSigs.get(sig(e)); return `<div class="card ${ground(look)}${on ? ' on' : ''}${f.w / f.h > 3.2 ? ' wide' : ''}" data-id="${it.id}"><button class="pick" aria-pressed="${!!on}" title="${esc(it.name)}"><span class="pic">${thumb(f, f.w / f.h > 3.2 ? 236 : 104, 84)}</span><span class="nm">${esc(it.name)}</span></button><button class="look" data-see="${it.id}" title="Look closer" aria-label="Look closer at ${esc(it.name)}"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.500" cy="8.500" r="5.500"/><path d="M12.600 12.600L17.500 17.500"/></svg></button></div>`; };
  let query = '', mineSigs = new Map(); const readMine = () => { mineSigs = new Map(S.file.map(e => [sig(e), e])); };
  const secHtml = (c, s, i) => `<section class="sec" data-sec="${c.id}:${i}"><header><h3>${esc(s.title)}</h3><button class="link" data-all="${c.id}:${i}">Add all ${s.items.length}</button></header><div class="grid">${s.items.map(x => cardHtml(x, S.o, S.look)).join('')}</div></section>`;
  function draw(top) {
    readMine(); drawRail(); document.body.classList.toggle('no-look', S.at === 'start' && !query); drawLook(); const c = CATS.find(x => x.id === S.at);
    if (query) { const w = query.toLowerCase().split(/\s+/).filter(Boolean), hits = [...ITEMS.values()].filter(i => { const t = ' ' + (i.name + ' ' + (i.tags || '') + ' ' + i.sec + ' ' + CATS.find(x => x.id === i.cat).title).toLowerCase().replace(/[^a-z0-9#♯♭/é]+/g, ' '); return w.every(q => t.includes(' ' + q)); }).sort((a, b) => w.every(q => b.name.toLowerCase().includes(q)) - w.every(q => a.name.toLowerCase().includes(q)));
      main.innerHTML = `<div class="head"><h1>${hits.length ? hits.length + (hits.length === 1 ? ' picture' : ' pictures') : 'No pictures'} for “${esc(query)}”</h1></div>` + (hits.length ? `<div class="grid">${hits.slice(0, 180).map(i => cardHtml(i, S.o, S.look)).join('')}</div>${hits.length > 180 ? '<p class="more">Only the first 180 are shown. Add a word to narrow it down.</p>' : ''}` : `<p class="more">Try one plain word, like <b>treble</b>, <b>rest</b>, <b>drum</b> or <b>clap</b>. For any other word as a picture, use <button class="link" data-at="make-words">Words</button>.</p>`);
    } else if (S.at === 'start') start(); else if (S.at.startsWith('make-')) Makers[S.at.slice(5)].page(main, api);
    else if (c) main.innerHTML = `<div class="head"><h1>${c.title}</h1>${c.uses.length ? `<div class="opts">${c.uses.map(k => control(k, S.o[k])).join('')}</div>` : ''}</div>` + c.secs.map((s, i) => S.o.art !== 'color' && s.items.every(x => x.photo) ? '' : secHtml(c, s, i)).join('');
    else { S.at = 'start'; return draw(top); }
    if (top) { main.scrollTop = 0; const t = $('.tab.on', rail); t && t.scrollIntoView({ block: 'nearest', inline: 'center' }); } drawFile(); keep();
  }

  /* ------------------------------------------------ start here: ready-made sets */
  const from = (cat, secs, f) => { const c = CATS.find(x => x.id === cat); return c.secs.filter(s => !secs || secs.includes(s.title)).flatMap(s => s.items).filter(f || (() => true)).map(i => i.id); };
  const SETS = [
    ['Rhythm slide show', 'The blocks from the first Everything File, with a slide to lay them on', () => [...from('rhythm', ['One beat', 'Two beats', 'Three and four beats']), 'sheet/sl-bank44', 'sheet/sl-bank34'], { syll: 'kodaly', box: 'color' }, {}, ['rhythm/1-e_e', 'rhythm/1-s_s_s_s', 'rhythm/2-h', 'sheet/sl-bank44']],
    ['Write music on a slide', 'Staffs, clefs, notes, rests and bar lines that fit each other', () => [...from('staff', ['Empty staffs'], i => /treble|bass|blank/.test(i.id)), ...from('notes', ['Notes', 'Stems down', 'Beamed together', 'Middle C, with its own line']), ...from('rests', ['Rests']), ...from('bars', ['Bar lines']), ...from('signs', ['Time signatures'], i => /2-4|3-4|4-4|6-8/.test(i.id)), 'marks/sharp', 'marks/flat', 'marks/natural'], { sigstaff: 'off' }, {}, ['staff/treble-120', 'notes/up-q', 'notes/up-h', 'rests/q']],
    ['Reading treble notes', 'Middle C to high G, and the names of the lines and spaces', () => [...from('onstaff', ['Treble clef'], i => /[C-G]5$|4$/.test(i.id)), 'staff/lines-treble', 'staff/spaces-treble', 'staff/clef-treble'], { names: 'none', value: 'q' }, {}, ['onstaff/treble-G4', 'onstaff/treble-B4', 'staff/lines-treble', 'staff/spaces-treble']],
    ['Solfège', 'Hand signs, circles and the ladder', () => [...from('solfege', ['Hand signs', 'Circles', 'Ladders and steps'])], { signword: 'word' }, { rainbow: true }, ['solfege/hand-Do', 'solfege/hand-Mi', 'solfege/hand-So', 'solfege/steps']],
    ['First recorder notes', 'B A G E D, high C and high D, with the staff', () => [...from('recorder', ['First notes']), ...['B4', 'A4', 'G4', 'E4', 'D4', 'C5', 'D5'].map(n => 'onstaff/treble-' + n), 'inst/3d-recorder'], { names: 'none' }, {}, ['recorder/B4', 'recorder/A4', 'recorder/G4', 'onstaff/treble-B4']],
    ['Instruments of the orchestra', 'Every instrument, see-through all around', () => from('inst', ['Strings', 'Woodwinds', 'Brass', 'Percussion and piano']), {}, {}, ['inst/3d-violin', 'inst/3d-horn', 'inst/3d-timpani', 'inst/3d-harp']],
    ['Classroom instruments', 'Drums, shakers, bars and bells', () => from('inst', ['Classroom percussion', 'Drums', 'Bars and tubes']), { art: 'color' }, {}, ['inst/tambourine', 'inst/maracas', 'inst/glock', 'inst/djembe']],
    ['Body percussion', 'Cue cards to put in any order', () => from('body', ['Cue cards']), { art: 'color' }, {}, ['body/card-clap', 'body/card-snap', 'body/card-patleft', 'body/card-stompright']],
    ['Word wall', 'Dynamics and tempo, with what they mean', () => from('dyn', ['Dynamic signs', 'Tempo words'], i => !/sfz|sf$|fp|fz|sfp|-n$|pppp|ffff/.test(i.id)), { mean: 'on' }, {}, ['dyn/d-p', 'dyn/d-ff', 'dyn/t-Allegro', 'dyn/t-Largo']],
    ['Beat and form', 'Hearts, beat boxes, and ABA', () => from('form', ['Steady beat', 'Beat boxes', 'Form letters']), {}, {}, ['form/hearts4', 'form/box4', 'form/form-ABA', 'form/s-Verse']],
    ['First ukulele chords', 'Eleven chords with finger numbers', () => [...from('chords', ['Ukulele: first chords', 'Strumming']), 'inst/ukulele'], { chstrings: 'on' }, {}, ['chords/u-C', 'chords/u-F', 'chords/u-G7', 'inst/ukulele']],
    ['First piano notes', 'Where each key is, and both hands', () => from('piano', ['Find the key', 'Hands and fingers', 'Keyboards'], i => !/52|21/.test(i.id)), { kbname: 'lit', kbcolor: 'lit', kbmark: 'fill' }, {}, ['piano/key-C', 'piano/key-F#', 'piano/rh', 'piano/key-G']]
  ];
  const setEntries = i => SETS[i][2]().map(id => entry(id, SETS[i][3], Object.assign({}, LOOK, { set: S.look.set, mine: lookNow().mine }, SETS[i][4])));
  function start() {
    main.innerHTML = `<div class="hello"><h1>Music pictures for slides and worksheets</h1><p>${total.toLocaleString()} pictures, in any color and size, with nothing behind them. Click the ones you want. They wait in <b>My file</b> until you download them together.</p></div>
      <div class="sec"><header><h3>Make your own</h3></header><div class="makes">${Object.keys(Makers).map(k => `<button class="make" data-at="make-${k}"><span>${makeThumb(k)}</span><b>${Makers[k].title}</b><small>${Makers[k].about}</small></button>`).join('')}</div></div>
      <div class="sec"><header><h3>Ready-made sets</h3></header><div class="sets">${SETS.map(([n, d, ids, o, l, show], i) => { const c = ids().length; return `<article class="set"><div class="four">${show.map(id => `<span>${thumb(build(entry(id, o, Object.assign({}, LOOK, l))), 76, 54)}</span>`).join('')}</div><h4>${n}</h4><p>${d}</p><button class="add" data-set="${i}">Add ${c} pictures</button></article>`; }).join('')}</div></div>`;
  }
  const makeThumb = k => { const e = { k: 0, make: { t: k, d: Makers[k].sample }, o: {}, look: Object.assign({}, LOOK), name: '' }; return thumb(build(e), 150, 60); };

  /* ------------------------------------------------ My file */
  const list = $('#mine'), tray = $('#tray'), plural = n => n + (n === 1 ? ' picture' : ' pictures');
  function drawFile() {
    readMine(); $('#count').textContent = S.file.length; tray.classList.toggle('empty', !S.file.length);
    list.innerHTML = S.file.map(e => { let t; try { t = thumb(build(e), 46, 40); } catch (x) { t = '?'; } return `<li data-k="${e.k}"><button class="th ${ground(e.look)}" data-open="${e.k}" title="Look closer">${t}</button><input value="${esc(e.name)}" title="${esc(e.name)}" aria-label="File name" spellcheck="false" data-name="${e.k}"><button class="x" data-del="${e.k}" title="Take it out" aria-label="Take out ${esc(e.name)}">×</button></li>`; }).join('');
    $('#get').disabled = !S.file.length; $('#get span').textContent = S.file.length ? 'Download ' + plural(S.file.length) : 'Download'; $('#size').innerHTML = Object.keys(SIZES).map(k => `<button class="${k === S.size ? 'on' : ''}" data-size="${k}" aria-pressed="${k === S.size}" title="${SIZES[k][2]}: ${SIZES[k][3]}">${k === 'X' ? 'XL' : k}</button>`).join(''); $('#sizesay').textContent = SIZES[S.size][2] + ', good for ' + SIZES[S.size][3];
    $('#match').checked = S.match; $('#folders').checked = S.folders; $('#svg').checked = S.svg; if (document.activeElement !== $('#zipname')) $('#zipname').value = S.zip;
  }
  const marks = () => { readMine(); $$('.card', main).forEach(c => { const it = ITEMS.get(c.dataset.id), on = mineSigs.has(sig({ id: it.id, o: pick(S.o, uses(it)), look: S.look })); c.classList.toggle('on', on); $('.pick', c).setAttribute('aria-pressed', on); }); };
  function add(es, say) { readMine(); const fresh = es.filter(e => !mineSigs.has(sig(e))), dup = es.length - fresh.length; if (!fresh.length) { toast(es.length === 1 ? 'That one is already in My file.' : 'Those are already in My file.'); return 0; } const was = S.file.slice(); S.file.push(...fresh); drawFile(); marks(); keep(); list.scrollTop = list.scrollHeight; tray.classList.remove('bump'); void tray.offsetWidth; tray.classList.add('bump');
    if (say !== false) toast(`Added ${plural(fresh.length)}.` + (dup ? ` ${dup} ${dup === 1 ? 'was' : 'were'} already there.` : ''), 'Undo', () => { S.file = was; drawFile(); marks(); keep(); }); return fresh.length; }
  function drop(k) { const i = S.file.findIndex(e => e.k === k); if (i < 0) return; const [e] = S.file.splice(i, 1); drawFile(); marks(); keep(); toast(`Took out ${e.name}.`, 'Undo', () => { S.file.splice(i, 0, e); drawFile(); marks(); keep(); }); }
  let busy = false;
  async function download() {
    if (busy || !S.file.length) return; busy = true; const b = $('#get'), bar = $('#bar'), out = [], es = S.file.slice(), names = Export.unique(es.map(e => Export.clean(e.name))), bad = []; document.body.classList.add('busy');
    for (let i = 0; i < es.length; i++) { b.querySelector('span').textContent = `Drawing ${i + 1} of ${es.length}…`; bar.style.width = i / es.length * 100 + '%';
      try { const r = await toPng(es[i]), dir = S.folders ? Export.clean(es[i].make ? 'My own' : CATS.find(c => c.id === ITEMS.get(es[i].id).cat).title) + '/' : ''; out.push({ name: dir + names[i] + '.png', data: r.png }); if (S.svg && !r.f.photo) out.push({ name: dir + names[i] + '.svg', data: new TextEncoder().encode(r.f.svg(r.q.w, r.q.h)) }); } catch (e) { console.error(e); bad.push(es[i].name); } if (i % 6 === 5) await new Promise(r => setTimeout(r)); }
    bar.style.width = '100%'; const zn = Export.clean(S.zip || 'Everything File ' + plural(es.length - bad.length)); if (out.length) Export.save(Export.zip(out), zn + '.zip'); busy = false; document.body.classList.remove('busy'); bar.style.width = 0; drawFile();
    toast(bad.length ? `${plural(bad.length)} could not be made: ${bad.slice(0, 3).join(', ')}. The rest are in the zip.` : `${zn}.zip is in your downloads.`); return { files: out.length, bad };
  }

  /* ------------------------------------------------ looking closer */
  const box = $('#close'); let seen = null;
  function see(e, inFile) {
    seen = { e, inFile }; const f = build(e), q = pixels(f), it = !e.make && ITEMS.get(e.id), tint = !it || (!it.photo && it.cat !== 'inst' && it.cat !== 'body');
    $('#closeup').innerHTML = `<div class="big ${ground(e.look)}">${thumb(f, Math.min(520, innerWidth - 80), Math.min(300, innerHeight - 250))}</div><div class="info"><input id="bigname" value="${esc(e.name)}" aria-label="File name" spellcheck="false"><small>${q.w} × ${q.h} dots, ${SIZES[S.size][2].toLowerCase()} size</small></div><div class="acts">${inFile ? (e.make ? '<button data-do="change" class="main">Change it</button>' : '') : '<button data-do="addone" class="main">Add to My file</button>'}<button data-do="copy">Copy picture</button><button data-do="one">Download this one</button>${tint ? '<button data-do="seven">Add one in each note color</button>' : ''}</div>`;
    if (!box.open) box.showModal();
  }
  async function copy(e) { try { if (!navigator.clipboard || !window.ClipboardItem) throw 0; await navigator.clipboard.write([new ClipboardItem({ 'image/png': toPng(e).then(r => new Blob([r.png], { type: 'image/png' })) })]); toast('Copied. Paste it into your slide.'); } catch (x) { toast('This browser will not copy pictures. Use Download this one.'); } }

  /* ------------------------------------------------ little messages */
  let tt = 0; function toast(t, act, fn) { const b = $('#toast'); b.innerHTML = `<span>${esc(t)}</span>${act ? `<button>${act}</button>` : ''}`; if (act) b.lastChild.onclick = () => { b.classList.remove('on'); fn(); }; b.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => b.classList.remove('on'), act ? 6000 : 4200); }

  /* ------------------------------------------------ note colors */
  const cbox = $('#colors'); function drawColors() { const P = S.look.set === 'mine' ? (S.mine || NOTESETS.evm) : NOTESETS[S.look.set]; $('#colorset').innerHTML = `<div class="seg">${[['evm', 'Eagle View Music'], ['file', 'First Everything File'], ['tubes', 'Tuned tubes'], ['mine', 'My own']].map(([k, n]) => `<button class="${S.look.set === k ? 'on' : ''}" data-set7="${k}" aria-pressed="${S.look.set === k}">${n}</button>`).join('')}</div><div class="seven">${[...'CDEFGAB'].map(c => `<label style="--c:${P[c]};color:${Draw.readOn(P[c])}">${c}<input type="color" value="${P[c]}" data-c7="${c}" aria-label="Color for ${c}"></label>`).join('')}</div>`; }

  /* ------------------------------------------------ everything that can be pressed */
  const go = at => { S.at = at; query = ''; $('#find').value = ''; document.body.classList.remove('filing'); draw(true); };
  document.addEventListener('click', ev => {
    const t = ev.target.closest('button,[data-at]'); if (!t) { if (ev.target === box) box.close(); if (ev.target === cbox) cbox.close(); return; } const d = t.dataset;
    if (d.at) return go(d.at); if (d.opt && d.v !== undefined) { S.o[d.opt] = d.v; return draw(); }
    if (d.look) { if (d.look === 'rainbow') S.look.rainbow = !S.look.rainbow; else if (d.look === 'label') S.look.label = d.v === 'true'; else { S.look[d.look] = d.v; if (d.look === 'ink') S.look.rainbow = false; } return draw(); }
    if (d.fold) { S.fold[d.fold] = !S.fold[d.fold]; const n = t.closest('.note'), x = $('span', n).textContent; n.classList.toggle('shut', S.fold[d.fold]); t.title = S.fold[d.fold] ? x : 'Hide this note'; t.setAttribute('aria-label', S.fold[d.fold] ? 'Show the note' : 'Hide the note'); return keep(); }
    if (t.classList.contains('pick')) { const e = entry(t.closest('.card').dataset.id), was = mineSigs.get(sig(e)); return was ? drop(was.k) : add([e], false); }
    if (d.see) return see(entry(d.see)); if (d.all) { const [c, i] = d.all.split(':'); return add(CATS.find(x => x.id === c).secs[i].items.map(x => entry(x.id))); } if (d.set) return add(setEntries(+d.set));
    if (d.open) { const e = S.file.find(x => x.k === +d.open); return e && see(e, true); } if (d.del) return drop(+d.del); if (d.size) { S.size = d.size; drawFile(); return keep(); }
    if (d.set7) { if (d.set7 === 'mine' && !S.mine) S.mine = Object.assign({}, NOTESETS[S.look.set] || NOTESETS.evm); S.look.set = d.set7; drawColors(); return draw(); }
    switch (d.do) {
      case 'colors': drawColors(); return cbox.showModal(); case 'closecolors': return cbox.close(); case 'close': return box.close();
      case 'tray': return document.body.classList.toggle('filing'); case 'get': return download();
      case 'clear': { if (!S.file.length) return; const was = S.file; S.file = []; drawFile(); marks(); keep(); return toast(`Took out ${plural(was.length)}.`, 'Undo', () => { S.file = was; drawFile(); marks(); keep(); }); }
      case 'addone': { const e = seen.e; if (add([Object.assign({}, e, { k: ++seq, name: $('#bigname').value.trim() || e.name })], false)) { box.close(); toast('Added to My file.'); } return; }
      case 'copy': return copy(seen.e); case 'one': return toPng(seen.e).then(r => Export.save(new Blob([r.png], { type: 'image/png' }), Export.clean($('#bigname').value || seen.e.name) + '.png')).catch(x => toast(x.message));
      case 'seven': { const P = lookFor(seen.e).notes, base = (seen.e.make ? seen.e.name : ITEMS.get(seen.e.id).name); add([...'CDEFGAB'].map(c => Object.assign({}, seen.e, { k: ++seq, look: Object.assign({}, seen.e.look, { ink: P[c], rainbow: false }), name: base + ' - ' + c + ' Color' }))); return box.close(); }
      case 'change': { const m = seen.e.make; S.makers[m.t] = JSON.parse(JSON.stringify(m.d)); box.close(); return go('make-' + m.t); }
    }
  });
  document.addEventListener('change', ev => { const d = ev.target.dataset; if (d.opt) { S.o[d.opt] = ev.target.value; draw(); } if (d.lookpick) { S.look[d.lookpick] = ev.target.value; draw(); } if (ev.target.id === 'match') { S.match = ev.target.checked; keep(); } if (ev.target.id === 'folders') { S.folders = ev.target.checked; keep(); } if (ev.target.id === 'svg') { S.svg = ev.target.checked; keep(); } if (d.color) draw(); if (d.c7) draw(); });
  let find = 0; document.addEventListener('input', ev => { const t = ev.target, d = t.dataset; if (t.id === 'find') { clearTimeout(find); find = setTimeout(() => { query = t.value.trim(); draw(true); }, 140); } if (d.name) { const e = S.file.find(x => x.k === +d.name); if (e) { e.name = t.value; keep(); } } if (t.id === 'zipname') { S.zip = t.value; keep(); } if (t.id === 'bigname' && seen && seen.inFile) { seen.e.name = t.value; drawFile(); keep(); }
    if (d.color) { S.look[d.color] = t.value; if (d.color === 'ink') S.look.rainbow = false; t.parentNode.style.setProperty('--c', t.value); } if (d.c7) { S.mine = Object.assign({}, S.look.set === 'mine' ? S.mine : NOTESETS[S.look.set]); S.mine[d.c7] = t.value; S.look.set = 'mine'; t.parentNode.style.setProperty('--c', t.value); } });
  document.addEventListener('focusout', ev => { const d = ev.target.dataset; if (d && d.name) { const e = S.file.find(x => x.k === +d.name); if (e && !e.name.trim()) { e.name = e.make ? Makers[e.make.t].name(e.make.d) : nameOf(ITEMS.get(e.id), Object.assign({}, FIRST, e.o), e.look); ev.target.value = e.name; keep(); } } });
  document.addEventListener('keydown', ev => { if (ev.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) { ev.preventDefault(); $('#find').focus(); } });

  /* what the maker pages may use */
  const api = { S, $, $$, el, esc, note, thumb, build, keep, toast, add, ground, draw, look7: l => lookFor({ look: l, o: {} }).notes,
    state: k => S.makers[k] || (S.makers[k] = JSON.parse(JSON.stringify(Makers[k].first))), entry: (t, d, name) => ({ k: ++seq, make: { t, d: JSON.parse(JSON.stringify(d)) }, o: {}, look: lookNow(), name: name || Makers[t].name(d) }) };
  window.App = { S, draw, go, add, entry, build, toPng, pixels, download, setEntries, SETS, sig, api, drawFile };
  draw(true);
})();
