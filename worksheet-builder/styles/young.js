/* Picture Pages — the K–2 activity styles (Parts A–E, ids p1…p21; p21 sits in Part C beside p10).

   For children who read few words yet (Pre-K to 2nd grade). Every answer is a picture to circle, color,
   cross out, cut and glue, or a line to draw; words are few and short, and the teacher reads them aloud.
   Each style shows small DIRECTION ICONS before its directions (circle, color, cut, glue, trace…), so a
   child who cannot read the sentence still knows what to do. A list of questions may run on to the next
   printed page (each question stays whole); a style marked keep: true (one picture, a cut-and-glue page,
   lines to draw) always prints on one page.

   Pictures come from lib/kpics.js (Art) and are named by id ("violin", "bird", "bowing"…); every one is
   drawn in tools/pictures.html. A field that holds a picture id is listed in the style's `enums`, so the
   AI can only answer with pictures that exist.

   Topics written in this format carry  format: 'young'  and are checked against the reference topic
   WS.YOUNG_REF (Orchestra Instruments · K–2), the way the other styles are checked against Ballet. */
(function () {
  'use strict';
  const A = Art, U = WS.util, R = WS.R, C = WS.chk, S = WS.style, Z = Puzzles;
  WS.YOUNG_REF = 'orchestra-k2';

  const PICS = A.ids();
  const FAMS = ['strings', 'woodwinds', 'brass', 'percussion', 'keyboard'];
  const COLORS = { red: '#e53935', orange: '#fb8c00', yellow: '#fdd835', green: '#43a047', blue: '#1e88e5', purple: '#8e24aa', pink: '#ec6fa8', brown: '#8d6e63', black: '#222', gray: '#9e9e9e' };
  const PAIRS = {
    'high-low': [['bird', 'high'], ['elephant', 'low']],
    'loud-quiet': [['loud', 'loud'], ['quiet', 'quiet']],
    'fast-slow': [['rabbit', 'fast'], ['turtle', 'slow']],
    'tiptoe-stomp': [['tiptoe', 'tiptoe'], ['stomp', 'stomp']],
    'gentle-crazy': [['gentle', 'gentle'], ['crazy', 'crazy']]
  };
  const en = (...keys) => Object.fromEntries(keys.map(k => [k, PICS]));

  /* ---------------- helpers ---------------- */
  const nm = id => A.name(id);
  const cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  const bad = (id, where) => (A.info[id] ? null : `${where}: "${id}" is not one of the pictures (see tools/pictures.html)`);
  const art = (h, slot, id, px, o) => h.pic(slot, A.pic(id, px, o));
  const fig = (h, slot, id, px, label) => `<figure class="y-fig">${art(h, slot, id, px)}${label ? `<figcaption>${label}</figcaption>` : ''}</figure>`;
  const nums = n => `<span class="y-nums">${Array.from({ length: n }, (_, k) => `<b>${k + 1}</b>`).join('')}</span>`;
  const cutline = () => `<div class="y-cut">${A.action('cut', 22)}<span></span></div>`;
  /* cards to cut out, in even rows (8 cards: two rows of 4) */
  const cardRow = (n, html) => `<div class="y-cards" style="--cols:${n <= 5 ? n : n <= 10 ? Math.ceil(n / 2) : Math.ceil(n / 3)}">${html}</div>`;
  /* a teacher's note (what to play) that shows in the library and while editing, never on the printout */
  const cue = (h, path) => (h.mode === 'browse' ? `<div class="y-cue">${A.action('listen', 18)} ${h.s(path)}</div>` : h.edonly(`what you play — ${h.t(path)}`));
  const rngOf = s => Z.rng(U.hash(s));
  const traceW = (word, xh) => +(A.trace(U.plain(word), xh).match(/width="([\d.]+)"/) || [0, 0])[1];
  /* the next picture in a repeating pattern, or null when it does not repeat */
  function nextOf(row) {
    for (let p = 1; p <= Math.floor(row.length / 2) + 1 && p < row.length; p++) {
      if (row.every((x, i) => i < p || x === row[i - p])) return row[row.length - p];
    }
    return null;
  }

  /* ================================================================ PART A */
  WS.part({ n: 'A', format: 'young', title: 'Look & Circle', blurb: 'Picture answers: read each question aloud, and students circle or cross out a picture.' });

  S({
    id: 'p1', g: 'p1', style: 'Circle the Picture', kind: 'closed', acts: ['circle'], does: 'Circle the picture that answers a question the teacher reads aloud',
    unit: 'questions', unitName: 'question', enums: en('pics'),
    guide: 'Each question "q" is a few words the teacher reads aloud (8 words or fewer, e.g. "Which one do you blow?"), with 2–4 pictures "pics" (ids from the picture list, all different). "answer" is the 0-based index of the right picture; vary its place. "names" true prints each picture\'s name under it (good for 1st–2nd grade), false prints none.',
    check: d => d.questions.flatMap((q, i) => [C.count(q.pics, 2, 4, `question ${i + 1}'s pictures`), C.idx(q.answer, q.pics.length, `question ${i + 1}'s answer`),
      new Set(q.pics).size === q.pics.length ? null : `question ${i + 1} shows the same picture twice`, ...q.pics.map(p => bad(p, `question ${i + 1}`))]),
    render: (h, d) => `<ol class="y-list">${h.units('questions').map(u => `<li${h.u(u.i)}><p class="y-q">${h.t(`questions.${u.i}.q`)}</p>
      <div class="y-pics">${u.v.pics.map((p, j) => fig(h, `questions.${u.i}.pics.${j}`, p, 104, d.names ? nm(p) : '')).join('')}</div></li>`).join('')}</ol>`,
    key: (h, d) => R.klist(h.units('questions').map(u => nm(u.v.pics[u.v.answer])))
  });

  S({
    id: 'p2', g: 'p2', style: 'Thumbs Up or Down', kind: 'closed', acts: ['circle'], does: 'Look at the picture, hear the sentence, and circle thumbs up (yes) or thumbs down (no)',
    unit: 'items', unitName: 'sentence', enums: en('pic'),
    guide: 'Each item is a picture "pic" and a short sentence "s" about it (8 words or fewer, read aloud: "I am played with a bow."). "answer" is true when the sentence is right for the picture. Mix yes and no.',
    check: d => d.items.map((it, i) => bad(it.pic, `sentence ${i + 1}`)),
    render: (h, d) => `<ol class="y-list y-yn">${h.units('items').map(u => `<li${h.u(u.i)}>${art(h, `items.${u.i}.pic`, u.v.pic, 92)}<p class="y-q">${h.t(`items.${u.i}.s`)}</p>
      <span class="y-thumbs">${A.thumb(true, 60)}${A.thumb(false, 60)}</span></li>`).join('')}</ol>`,
    key: (h, d) => R.klist(h.units('items').map(u => (u.v.answer ? 'yes (thumbs up)' : 'no (thumbs down)')))
  });

  S({
    id: 'p3', g: 'p3', style: 'Which One Doesn\'t Belong?', kind: 'closed', acts: ['x'], does: 'Cross out the picture that does not belong with the others',
    unit: 'rows', unitName: 'row', enums: en('pics'),
    guide: 'Each row is 4 pictures "pics", all different; three belong together (same family, played the same way…) and one, at index "odd", does not. "why" says why, for the answer key. Vary the odd one\'s place.',
    check: d => d.rows.flatMap((r, i) => [r.pics.length === 4 ? null : `row ${i + 1} needs exactly 4 pictures`, C.idx(r.odd, r.pics.length, `row ${i + 1}'s odd`), ...r.pics.map(p => bad(p, `row ${i + 1}`))]),
    render: (h, d) => `<ol class="y-list">${h.units('rows').map(u => `<li${h.u(u.i)}><div class="y-pics y-boxed">${u.v.pics.map((p, j) => `<div>${art(h, `rows.${u.i}.pics.${j}`, p, 104)}</div>`).join('')}</div></li>`).join('')}</ol>`,
    key: (h, d) => R.klist(h.units('rows').map(u => `${nm(u.v.pics[u.v.odd])} — ${h.s(`rows.${u.i}.why`)}`))
  });

  /* ================================================================ PART B */
  WS.part({ n: 'B', format: 'young', title: 'Match & Sort', blurb: 'Draw lines between pictures, sort them into groups, put them in order.' });

  const matchRows = (h, us, perm, left, right) => `<div class="y-match">${us.map((u, k) => `<div class="y-ml"${h.u(u.i)}>${left(u)}<i class="dot"></i></div><div></div><div class="y-mr"><i class="dot"></i>${right(us[perm[k]] || u)}</div>`).join('')}</div>`;
  S({
    id: 'p4', g: 'p4', keep: true, style: 'Draw a Line', v: 'picture to picture', kind: 'closed', acts: ['line'], does: 'Draw a line from each picture to the picture that goes with it',
    unit: 'pairs', unitName: 'pair', enums: en('left', 'right'),
    guide: 'Pairs of pictures that go together: "left" and "right" are picture ids (an instrument and what you play it with, a Peter and the Wolf animal and its instrument, an instrument and how you play it…). Use 3–5 pairs and no picture twice. "ltitle" and "rtitle" are short column headings ("" for none). The page mixes up the right column by itself.',
    check: d => [C.count(d.pairs, 2, 6, 'pairs'), new Set(d.pairs.map(p => p.right)).size === d.pairs.length ? null : 'two pairs use the same right picture',
      ...d.pairs.flatMap((p, i) => [bad(p.left, `pair ${i + 1}`), bad(p.right, `pair ${i + 1}`)])],
    render(h, d) {
      const us = h.units('pairs'), perm = h.shuffle(us.map((_, k) => k), 'match');
      return `<div class="y-mhead"><b>${h.t('ltitle')}</b><span></span><b>${h.t('rtitle')}</b></div>`
        + matchRows(h, us, perm, u => art(h, `pairs.${u.i}.left`, u.v.left, 88), u => art(h, `pairs.${u.i}.right`, u.v.right, 88));
    },
    key: (h, d) => R.klist(h.units('pairs').map(u => `${nm(u.v.left)} — ${nm(u.v.right)}`))
  });

  S({
    id: 'p5', g: 'p5', keep: true, style: 'Draw a Line', v: 'picture to word', kind: 'closed', acts: ['line'], does: 'Draw a line from each picture to its name',
    unit: 'pairs', unitName: 'pair', enums: en('pic'),
    guide: 'Each pair is a picture "pic" and its name "word" (one or two short words, lowercase, e.g. "drum", "trumpet"). Use 3–5 pairs. The page mixes up the words by itself.',
    check: d => [C.count(d.pairs, 2, 6, 'pairs'), ...d.pairs.map((p, i) => bad(p.pic, `pair ${i + 1}`))],
    render(h, d) {
      const us = h.units('pairs'), perm = h.shuffle(us.map((_, k) => k), 'match');
      return matchRows(h, us, perm, u => art(h, `pairs.${u.i}.pic`, u.v.pic, 88), u => `<span class="y-word">${h.t(`pairs.${u.i}.word`)}</span>`);
    },
    key: (h, d) => R.klist(h.units('pairs').map(u => `${nm(u.v.pic)} — ${h.s(`pairs.${u.i}.word`)}`))
  });

  S({
    id: 'p6', g: 'p6', keep: true, style: 'Sort into Families', v: 'cut and glue', needs: ['scissors'], kind: 'closed', acts: ['cut', 'glue'], does: 'Cut out the pictures and glue each one into its group',
    enums: en('icon', 'pics'),
    guide: '2–4 "groups", each with a short "name" (e.g. "Strings"), an "icon" picture that is a clue a non-reader can use (for families, how they are played: bowing, blow, buzz, hit, pluck, press) and the 2–3 "pics" that belong in it. Every picture appears once. The page mixes all the pictures into a row of cards to cut out.',
    check: d => {
      const all = d.groups.flatMap(g => g.pics);
      return [C.count(d.groups, 2, 4, 'groups'), new Set(all).size === all.length ? null : 'a picture is in two groups', all.length <= 12 ? null : 'at most 12 pictures in all',
        ...d.groups.flatMap((g, i) => [C.count(g.pics, 1, 4, `group ${i + 1}'s pictures`), bad(g.icon, `group ${i + 1}'s icon`), ...g.pics.map(p => bad(p, `group ${i + 1}`))])];
    },
    render(h, d) {
      const cards = h.shuffle(d.groups.flatMap((g, k) => g.pics.map((p, j) => [k, j, p])), 'cards');
      const most = Math.max(...d.groups.map(g => g.pics.length));
      return `<div class="y-houses n${d.groups.length}">${d.groups.map((g, k) => `<div class="y-house"><div class="y-roof">${art(h, `groups.${k}.icon`, g.icon, 50)}<b>${h.t(`groups.${k}.name`)}</b></div>
          <div class="y-glue">${Array.from({ length: most }, () => '<i></i>').join('')}</div></div>`).join('')}</div>`
        + cutline() + cardRow(cards.length, cards.map(([k, j, p]) => `<div>${art(h, `groups.${k}.pics.${j}`, p, 80)}</div>`).join(''));
    },
    key: (h, d) => R.klist(d.groups.map((g, k) => `${h.s(`groups.${k}.name`)}: ${g.pics.map(nm).join(', ')}`))
  });

  S({
    id: 'p7', g: 'p7', keep: true, style: 'Color by Family', needs: ['crayons'], kind: 'closed', acts: ['color'], does: 'Color each instrument with its family\'s color from the key',
    enums: Object.assign(en('pics', 'icon'), { fam: FAMS, color: Object.keys(COLORS) }),
    guide: `"key" lists 2–4 instrument families ("fam": strings, woodwinds, brass, percussion or keyboard), each with a crayon "color" (${Object.keys(COLORS).join(', ')}; all different) and an "icon" clue (how that family is played: bowing, pluck, blow, buzz, hit, press). "pics" are 6–9 instruments; each must belong to a family in the key.`,
    check: d => {
      const fams = d.key.map(k => k.fam);
      return [C.count(d.key, 2, 4, 'the key'), new Set(d.key.map(k => k.color)).size === d.key.length ? null : 'two families have the same color', C.count(d.pics, 4, 10, 'pictures'),
        ...d.key.map((k, i) => (COLORS[k.color] ? null : `"${k.color}" is not a crayon color`)), ...d.key.map((k, i) => bad(k.icon, `key ${i + 1}'s icon`)),
        ...d.pics.map((p, i) => bad(p, `picture ${i + 1}`) || (fams.includes(A.info[p].family) ? null : `${nm(p)} is ${A.info[p].family || 'not an instrument'}, which is not in the key`))];
    },
    render: (h, d) => `<div class="y-ckey">${d.key.map((k, i) => `<span><i class="y-swatch" style="background:${COLORS[k.color] || '#fff'}"></i><b>${U.esc(k.color)}</b>${art(h, `key.${i}.icon`, k.icon, 44)}<em>${U.esc(cap(k.fam))}</em></span>`).join('')}</div>
      <div class="y-grid">${d.pics.map((p, i) => `<div>${art(h, `pics.${i}`, p, 118)}${d.names ? `<small>${nm(p)}</small>` : ''}</div>`).join('')}</div>`,
    key: (h, d) => R.klist(d.pics.map(p => { const k = d.key.find(x => x.fam === A.info[p].family); return `${nm(p)} — ${k ? k.color : '?'} (${A.info[p].family})`; }))
  });

  S({
    id: 'p8', g: 'p8', keep: true, style: 'Smallest to Biggest', kind: 'closed', acts: ['write'], does: 'Write 1, 2, 3… under the pictures to put them in order',
    enums: en('items'),
    guide: '"items" are 3–5 pictures listed in the RIGHT order (smallest first, or whatever "lo" names); the page mixes them up. "lo" and "hi" name the two ends ("smallest" / "biggest", or "highest sound" / "lowest sound"). "sized" true draws instruments to their real sizes (only for size order).',
    check: d => [C.count(d.items, 3, 5, 'items'), new Set(d.items).size === d.items.length ? null : 'a picture is listed twice', ...d.items.map((p, i) => bad(p, `item ${i + 1}`))],
    render(h, d) {
      const mix = h.shuffle(d.items.map((_, k) => k), 'order'), big = Math.max(...d.items.map(p => (A.info[p] && A.info[p].cm) || 1));
      return `<div class="y-order">${mix.map(k => {
        const p = d.items[k], px = d.sized && A.info[p] && A.info[p].cm ? Math.round(150 * Math.max(.42, Math.sqrt(A.info[p].cm / big))) : 130;
        return `<div><div class="y-op">${art(h, `items.${k}`, p, px)}</div><small>${nm(p)}</small><i class="y-box"></i></div>`;
      }).join('')}</div>
        <div class="y-ends"><span><b>1</b> = ${h.t('lo')}</span><i class="y-wedge"></i><span><b>${d.items.length}</b> = ${h.t('hi')}</span></div>`;
    },
    key: (h, d) => `<p>${d.items.map((p, k) => `${k + 1} ${nm(p)}`).join(' · ')}</p>`
  });

  S({
    id: 'p9', g: 'p9', keep: true, style: 'Where Do They Sit?', needs: ['scissors'], kind: 'closed', acts: ['cut', 'glue'], does: 'Cut out the pictures and glue each one where it sits in the orchestra',
    enums: en('pic'),
    guide: '"rows" are the rows of an orchestra from the FRONT (nearest the conductor) to the BACK, 3 or 4 of them, each a family "name" and one instrument "pic" from it. In most orchestras: strings at the front, then woodwinds, then brass, with percussion at the back. "names" true prints the family names on the rows.',
    check: d => [C.count(d.rows, 3, 4, 'rows'), ...d.rows.map((r, i) => bad(r.pic, `row ${i + 1}`))],
    render(h, d) {
      const n = d.rows.length, cx = 340, base = 352, r0 = 54, band = (334 - r0) / n, bw = 90, bh = Math.min(76, band - 8);
      let s = '';
      for (let i = n - 1; i >= 0; i--) {
        const ro = r0 + band * (i + 1);
        s += `<path d="M${cx - ro} ${base} A${ro} ${ro} 0 0 1 ${cx + ro} ${base} Z" fill="${i % 2 ? '#f2f2f2' : '#fff'}" stroke="#111" stroke-width="2"/>`;
      }
      s += `<path d="M${cx - r0} ${base} A${r0} ${r0} 0 0 1 ${cx + r0} ${base} Z" fill="#fff" stroke="#111" stroke-width="2"/>`;
      d.rows.forEach((r, i) => {
        const mid = r0 + band * (i + .5);
        s += `<rect x="${cx - bw / 2}" y="${base - mid - bh / 2}" width="${bw}" height="${bh}" rx="8" fill="#fff" stroke="#555" stroke-width="1.6" stroke-dasharray="6 4"/>`;
        if (d.names) s += `<text x="${cx + bw / 2 + 14}" y="${base - mid + 6}" font-size="17" font-weight="700">${U.esc(r.name)}</text>`;
        s += `<text x="${cx - bw / 2 - 18}" y="${base - mid + 7}" text-anchor="middle" font-size="19" font-weight="800">${i + 1}</text>`;
      });
      s += A.pic('conductor', 60).replace('<svg ', `<svg x="${cx - 30}" y="${base - 60}" `);
      s += `<text x="${cx}" y="${base + 22}" text-anchor="middle" font-size="14" font-weight="700">front · the conductor</text><text x="${cx}" y="13" text-anchor="middle" font-size="14" font-weight="700">back</text>`;
      const cards = h.shuffle(d.rows.map((_, k) => k), 'cards');
      return `<div class="center"><svg class="pic y-stage" viewBox="0 0 680 380" width="680" height="380" role="img" aria-label="an orchestra's rows, front to back">${s}</svg></div>`
        + cutline() + cardRow(cards.length, cards.map(k => `<div class="y-small-card">${art(h, `rows.${k}.pic`, d.rows[k].pic, 62)}</div>`).join(''));
    },
    key: (h, d) => R.klist(d.rows.map((r, k) => `row ${k + 1}${k === 0 ? ' (front)' : k === d.rows.length - 1 ? ' (back)' : ''}: ${h.s(`rows.${k}.name`)} — ${nm(r.pic)}`))
  });

  /* ================================================================ PART C */
  WS.part({ n: 'C', format: 'young', title: 'Trace, Count & Color', blurb: 'Pencil and crayon practice: names to trace, things to count, patterns and pictures to color.' });

  S({
    id: 'p10', g: 'p10', style: 'Trace the Name', kind: 'creative', acts: ['trace'], does: 'Trace the dotted name of each instrument, then write it on your own',
    unit: 'items', unitName: 'word', enums: en('pic'),
    guide: 'Each item is a picture "pic" and the "word" to trace: letters only (a space is allowed), 10 letters or fewer. Small letters, or a capital first letter like "Music" or "Piano"; e.g. "drum", "violin", "Note". Use 3–5 items.',
    check: d => d.items.flatMap((it, i) => [bad(it.pic, `word ${i + 1}`), A.traceable(it.word) && it.word.length <= 12 ? null : `word ${i + 1} ("${it.word}") must be 12 letters (a–z, A–Z) or fewer`]),
    render: (h, d) => `<ol class="y-list y-trace">${h.units('items').map(u => `<li${h.u(u.i)}>${art(h, `items.${u.i}.pic`, u.v.pic, 86)}
      <div><div class="y-tr">${A.trace(U.plain(u.v.word), 24, { minWidth: 330 })}</div>${A.writeLines(Math.max(330, traceW(u.v.word, 24)), 24)}</div>${h.edonly(`word to trace — ${h.t(`items.${u.i}.word`)}`)}</li>`).join('')}</ol>`
  });

  /* p21 sits here, beside the other tracing page (ids are never renumbered) */
  const SYMS = A.SYMBOLS;
  S({
    id: 'p21', g: 'p21', style: 'Trace the Music Symbols', kind: 'creative', acts: ['trace'], does: 'Start at the big dot and trace a staff, a treble clef, notes and a rest, then draw one on your own',
    unit: 'rows', unitName: 'symbol', enums: { sym: SYMS },
    guide: `Each row is one music symbol "sym" to trace: ${SYMS.map(id => `${id} (${A.symName(id)})`).join(', ')}. A row shows a solid example, then dotted copies that start at a big dot, then room to draw one alone. Use 3–6 rows, each symbol once, easiest first (the staff and the notes before the treble clef). "names" true prints each symbol's name under its example.`,
    check: d => [C.count(d.rows, 1, 7, 'rows'), new Set(d.rows.map(r => r.sym)).size === d.rows.length ? null : 'a symbol is listed twice',
      ...d.rows.map((r, i) => (SYMS.includes(r.sym) ? null : `row ${i + 1}: "${r.sym}" is not one of the symbols (${SYMS.join(', ')})`))],
    render: (h, d) => `<ol class="y-list y-syms">${h.units('rows').map(u => `<li${h.u(u.i)}>${A.traceRow(u.v.sym, 600, { names: d.names })}${h.edonly(`symbol — ${h.t(`rows.${u.i}.sym`)}`)}</li>`).join('')}</ol>`
  });

  S({
    id: 'p11', g: 'p11', style: 'First Sound', kind: 'closed', acts: ['circle'], does: 'Say the instrument\'s name and circle the letter it starts with',
    unit: 'items', unitName: 'picture', enums: en('pic'),
    guide: 'Each item is a picture "pic", the "word" the teacher says for it (lowercase), and 3 different single lowercase "letters" to choose from; letters[answer] must be the first letter of the word. Vary which place is right.',
    check: d => d.items.flatMap((it, i) => [bad(it.pic, `item ${i + 1}`), it.letters.length === 3 && it.letters.every(l => /^[a-z]$/.test(l)) ? null : `item ${i + 1} needs 3 single lowercase letters`,
      new Set(it.letters).size === it.letters.length ? null : `item ${i + 1} shows a letter twice`, C.idx(it.answer, it.letters.length, `item ${i + 1}'s answer`) || (it.letters[it.answer] === U.plain(it.word).trim().charAt(0).toLowerCase() ? null : `item ${i + 1}: "${it.letters[it.answer]}" is not the first letter of "${it.word}"`)]),
    render: (h, d) => `<div class="y-first">${h.units('items').map(u => `<div${h.u(u.i)}>${art(h, `items.${u.i}.pic`, u.v.pic, 88)}
      <div class="y-letters">${u.v.letters.map(l => `<b>${A.letter(U.plain(l).trim(), 64)}</b>`).join('')}</div>${h.edonly(`the word you say — ${h.t(`items.${u.i}.word`)} · letters — ${u.v.letters.map((_, k) => h.t(`items.${u.i}.letters.${k}`)).join(' ')}`)}</div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => `${h.s(`items.${u.i}.word`)} — ${U.esc(u.v.letters[u.v.answer])}`))
  });

  S({
    id: 'p12', g: 'p12', keep: true, style: 'Count Them', kind: 'closed', acts: ['count', 'circle'], does: 'Count each kind of instrument in the picture and circle the number',
    enums: en('pic'),
    guide: '"items" are 2–4 different pictures "pic", each with how many times it appears, "n" (1–6). All of them together: 14 or fewer. The page scatters them in a box.',
    check: d => [C.count(d.items, 2, 4, 'items'), d.items.reduce((a, it) => a + it.n, 0) <= 14 ? null : 'more than 14 pictures in all',
      ...d.items.flatMap((it, i) => [bad(it.pic, `item ${i + 1}`), Number.isInteger(it.n) && it.n >= 1 && it.n <= 6 ? null : `item ${i + 1}'s n must be 1–6`])],
    render(h, d) {
      const all = d.items.flatMap((it, k) => Array.from({ length: Math.max(0, Math.min(6, it.n | 0)) }, () => k));
      const cells = 15, R2 = rngOf(JSON.stringify(d.items)), spot = h.shuffle(Array.from({ length: cells }, (_, k) => k), 'scene').slice(0, all.length);
      const scene = Array.from({ length: cells }, (_, c) => {
        const at = spot.indexOf(c);
        if (at < 0) return '<div></div>';
        const k = all[at], tx = Math.round((R2() - .5) * 18), ty = Math.round((R2() - .5) * 14), rt = Math.round((R2() - .5) * 24);
        return `<div><span style="transform:translate(${tx}px,${ty}px) rotate(${rt}deg)">${art(h, `items.${k}.pic`, d.items[k].pic, 84)}</span></div>`;
      }).join('');
      return `<div class="y-scene">${scene}</div><div class="y-count">${d.items.map((it, k) => `<div>${art(h, `items.${k}.pic`, it.pic, 66)}${nums(6)}</div>`).join('')}</div>`;
    },
    key: (h, d) => R.klist(d.items.map(it => `${nm(it.pic)}: ${it.n}`))
  });

  S({
    id: 'p13', g: 'p13', style: 'What Comes Next?', kind: 'closed', acts: ['circle'], does: 'Find the pattern and circle the picture that comes next',
    unit: 'rows', unitName: 'pattern', enums: en('row', 'opts'),
    guide: 'Each pattern "row" is 4–7 pictures that repeat (AB AB…, AAB AAB…, ABC ABC…), cut off before the next picture. "opts" are 2–3 pictures to choose from, and opts[answer] must be the picture that comes next. Make them harder down the page.',
    check: d => d.rows.flatMap((r, i) => {
      const nx = nextOf(r.row);
      return [C.count(r.row, 4, 7, `pattern ${i + 1}`), C.count(r.opts, 2, 3, `pattern ${i + 1}'s choices`), C.idx(r.answer, r.opts.length, `pattern ${i + 1}'s answer`),
        ...r.row.concat(r.opts).map(p => bad(p, `pattern ${i + 1}`)), nx ? (r.opts[r.answer] === nx ? null : `pattern ${i + 1}: the next picture is ${nm(nx)}, not ${nm(r.opts[r.answer])}`) : `pattern ${i + 1} does not repeat`];
    }),
    render: (h, d) => `<ol class="y-list">${h.units('rows').map(u => `<li${h.u(u.i)}><div class="y-pat">${u.v.row.map((p, j) => `<div>${art(h, `rows.${u.i}.row.${j}`, p, 58)}</div>`).join('')}<div class="y-next">?</div></div>
      <div class="y-opts">${u.v.opts.map((p, j) => `<div>${art(h, `rows.${u.i}.opts.${j}`, p, 70)}</div>`).join('')}</div></li>`).join('')}</ol>`,
    key: (h, d) => R.klist(h.units('rows').map(u => nm(u.v.opts[u.v.answer])))
  });

  S({
    id: 'p14', g: 'p14', keep: true, style: 'Coloring Page', needs: ['crayons'], kind: 'creative', acts: ['color', 'trace'], does: 'Color one big instrument and trace its name',
    enums: en('pic'),
    guide: 'One big picture "pic" and its name "word" to trace (letters only, 12 or fewer; small letters, or a capital first letter like "Guitar"). "tips" are 0–3 short, true coloring hints the teacher reads aloud ("The violin is made of wood. Color it brown.").',
    check: d => [bad(d.pic, 'the picture'), A.traceable(d.word) && d.word.length <= 12 ? null : `"${d.word}" must be 12 letters (a–z, A–Z) or fewer`, d.tips.length <= 3 ? null : 'at most 3 tips'],
    render: (h, d) => `<div class="center">${art(h, 'pic', d.pic, 410, { weight: .62 })}</div>
      <div class="center y-tr">${A.trace(U.plain(d.word), 34)}</div>${h.edonly(`word to trace — ${h.t('word')}`)}
      ${d.tips.length ? `<ul class="y-tips">${d.tips.map((_, k) => `<li>${A.action('color', 22)}${h.t(`tips.${k}`)}</li>`).join('')}</ul>` : ''}`
  });

  S({
    id: 'p15', g: 'p15', keep: true, style: 'Picture Path', needs: ['crayons'], kind: 'closed', acts: ['color'], does: 'Color only the squares with one family\'s instruments to find the path from start to end',
    enums: Object.assign(en('pics', 'others'), { fam: FAMS }),
    guide: '"fam" is the family to follow; "pics" are 2–5 instruments from that family (the path), "others" are 4–8 instruments from OTHER families (the wrong squares). "start" and "end" are short labels for the ends ("conductor", "stage", "start", "end"). The page builds the path by itself.',
    check: d => [C.count(d.pics, 2, 6, 'path pictures'), C.count(d.others, 3, 10, 'other pictures'),
      ...d.pics.map(p => bad(p, 'the path') || (A.info[p].family === d.fam ? null : `${nm(p)} is not in the ${d.fam} family`)),
      ...d.others.map(p => bad(p, 'the others') || (A.info[p].family !== d.fam ? null : `${nm(p)} is in the ${d.fam} family, so it cannot be a wrong square`))],
    render: (h, d) => pathGrid(h, d, false),
    key: (h, d) => `<div class="small">${pathGrid(h, d, true)}</div>`
  });
  function pathGrid(h, d, key) {
    const rows = 4, cols = 5, R3 = rngOf(d.fam + JSON.stringify(d.pics) + JSON.stringify(d.others));
    const on = new Set(['0,0']);
    let r = 0, c = 0;
    while (r < rows - 1 || c < cols - 1) {                       // right or down, at random, until the far corner
      if (r === rows - 1) c++; else if (c === cols - 1) r++; else if (R3() < .5) c++; else r++;
      on.add(r + ',' + c);
    }
    let pi = 0, oi = 0;
    const cell = (rr, cc) => {
      const path = on.has(rr + ',' + cc), list = path ? 'pics' : 'others', arr = d[list], k = path ? pi++ % arr.length : oi++ % arr.length;
      return `<td class="${key && path ? 'hit' : ''}">${art(h, `${list}.${k}`, arr[k], key ? 44 : 78)}</td>`;
    };
    const rowsHTML = Array.from({ length: rows }, (_, rr) => `<tr>${Array.from({ length: cols }, (_, cc) => cell(rr, cc)).join('')}</tr>`).join('');
    return `<div class="y-pathwrap"><span class="y-flag">▶ ${h.t('start')}</span><table class="y-path${key ? ' key' : ''}">${rowsHTML}</table><span class="y-flag end">${h.t('end')} ★</span></div>`;
  }

  /* ================================================================ PART D */
  WS.part({ n: 'D', format: 'young', title: 'Listen', blurb: 'The teacher plays sounds or music; students answer by circling pictures.' });

  S({
    id: 'p16', g: 'p16', style: 'Listen and Circle', needs: ['listen'], kind: 'closed', acts: ['listen', 'circle'], does: 'Listen to the sound and circle the instrument you hear',
    unit: 'items', unitName: 'sound', enums: en('pics'),
    guide: 'Each item has "cue": what the teacher plays (an instrument playing alone, or a famous piece that features it, e.g. "The Swan by Saint-Saëns — a cello"); only real, well-known recordings. "pics" are 2–3 pictures (all different) and pics[answer] is the instrument heard. The cue prints only in the answer key.',
    check: d => d.items.flatMap((it, i) => [C.count(it.pics, 2, 3, `sound ${i + 1}'s pictures`), C.idx(it.answer, it.pics.length, `sound ${i + 1}'s answer`), ...it.pics.map(p => bad(p, `sound ${i + 1}`))]),
    render: (h, d) => `<ol class="y-list">${h.units('items').map(u => `<li${h.u(u.i)}><div class="y-pics">${A.action('listen', 44)}${u.v.pics.map((p, j) => fig(h, `items.${u.i}.pics.${j}`, p, 104, d.names ? nm(p) : '')).join('')}</div>
      ${cue(h, `items.${u.i}.cue`)}</li>`).join('')}</ol>`,
    key: (h, d) => R.klist(h.units('items').map(u => `${nm(u.v.pics[u.v.answer])} <span class="soft">(${h.s(`items.${u.i}.cue`)})</span>`))
  });

  S({
    id: 'p17', g: 'p17', style: 'High or Low? Loud or Quiet?', needs: ['listen'], kind: 'closed', acts: ['listen', 'circle'], does: 'Listen and circle high or low, loud or quiet, fast or slow',
    unit: 'items', unitName: 'sound', enums: { pair: Object.keys(PAIRS) },
    guide: 'Each item has "cue": what the teacher plays or does (e.g. "A piccolo plays a high tune", "The tuba plays one low note"); "pair" is which two pictures to choose from: high-low (bird / elephant), loud-quiet, fast-slow (rabbit / turtle), tiptoe-stomp (soft, sneaky music / big, heavy music) or gentle-crazy (calm, smooth music / wild, silly music); "answer" 0 = the first word (high, loud, fast, tiptoe, gentle), 1 = the second (low, quiet, slow, stomp, crazy). Mix the pairs and the answers.',
    check: d => d.items.flatMap((it, i) => [PAIRS[it.pair] ? null : `sound ${i + 1}'s pair must be one of ${Object.keys(PAIRS).join(', ')}`, C.idx(it.answer, 2, `sound ${i + 1}'s answer`)]),
    render: (h, d) => `<ol class="y-list y-cols">${h.units('items').map(u => `<li${h.u(u.i)}><div class="y-pics y-two">${A.action('listen', 38)}${(PAIRS[u.v.pair] || PAIRS['high-low']).map(([p, word], j) => fig(h, `items.${u.i}.${j ? 'b' : 'a'}`, p, 84, word)).join('<em>or</em>')}</div>
      ${cue(h, `items.${u.i}.cue`)}</li>`).join('')}</ol>`,
    key: (h, d) => R.klist(h.units('items').map(u => `${(PAIRS[u.v.pair] || PAIRS['high-low'])[u.v.answer ? 1 : 0][1]} <span class="soft">(${h.s(`items.${u.i}.cue`)})</span>`))
  });

  /* ================================================================ PART E */
  WS.part({ n: 'E', format: 'young', title: 'Draw, Play & Reflect', blurb: 'Drawing, a picture bingo game, and a smile check at the end.' });

  S({
    id: 'p18', g: 'p18', keep: true, style: 'Draw and Tell', needs: ['crayons'], kind: 'creative', acts: ['circle', 'draw'], does: 'Circle your favorite, finish the sentence, and draw yourself playing it',
    enums: en('pics'),
    guide: '"frame" is a sentence to finish, with one ___ blank (e.g. "I like the ___ best."). "pics" are 3–5 pictures to choose from (circle one). "box" is the short line printed in the drawing box (e.g. "Draw yourself playing it!").',
    check: d => [C.blanks(d.frame) === 1 ? null : 'the frame needs exactly one ___ blank', C.count(d.pics, 2, 5, 'pictures'), ...d.pics.map(p => bad(p, 'the pictures'))],
    render: (h, d) => `<div class="y-pics y-small">${d.pics.map((p, i) => `<div>${art(h, `pics.${i}`, p, 82)}</div>`).join('')}</div>
      <p class="y-frame">${h.t('frame')}</p><div class="y-drawbox"><span>${h.t('box')}</span></div>`
  });

  S({
    id: 'p19', g: 'p19', keep: true, style: 'Picture Bingo', kind: 'closed', acts: ['listen', 'play'], does: 'Two bingo cards of pictures: cover each one the teacher calls',
    enums: en('pics'),
    guide: '"pics" are 8–12 different pictures the teacher calls out. The page makes two 3 × 3 cards (cut apart), each with 8 of them and a FREE middle square. "free" is the word in the middle square.',
    check: d => [C.count(d.pics, 8, 12, 'pictures'), new Set(d.pics).size === d.pics.length ? null : 'a picture is listed twice', ...d.pics.map(p => bad(p, 'the pictures'))],
    render(h, d) {
      const card = salt => {
        const pick = h.shuffle(d.pics.map((_, k) => k), salt).slice(0, 8);
        pick.splice(4, 0, -1);
        return `<table class="y-bingo"><tr>${pick.map((k, j) => `${j && j % 3 === 0 ? '</tr><tr>' : ''}<td>${k < 0 ? `<b>${h.t('free')}</b>` : art(h, `pics.${k}`, d.pics[k], 74)}</td>`).join('')}</tr></table>`;
      };
      return `<div class="y-cards2">${card('card1')}<div class="y-vcut"></div>${card('card2')}</div>`;
    },
    key: (h, d) => `<p>Call list: ${d.pics.map(nm).join(', ')}.</p>`
  });

  S({
    id: 'p20', g: 'p20', style: 'How Did I Do?', needs: ['crayons'], kind: 'open', acts: ['color'], does: 'Color the face that shows how well you can do each thing',
    unit: 'items', unitName: 'thing', enums: en('pic'),
    guide: 'Each item is "I can…" sentence "s" (8 words or fewer, read aloud) with a picture "pic" that shows it. Use 3–4 items.',
    check: d => d.items.map((it, i) => bad(it.pic, `item ${i + 1}`)),
    render: (h, d) => `<ol class="y-list y-self">${h.units('items').map(u => `<li${h.u(u.i)}>${art(h, `items.${u.i}.pic`, u.v.pic, 74)}<p class="y-q">${h.t(`items.${u.i}.s`)}</p>
      <span class="y-faces">${Draw.face('happy', 46)}${Draw.face('ok', 46)}${Draw.face('unsure', 46)}</span></li>`).join('')}</ol>`
  });
})();
