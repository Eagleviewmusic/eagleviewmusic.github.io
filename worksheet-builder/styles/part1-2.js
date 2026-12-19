/* Parts 1–2: Quick Check · Sort, Order & Label.
   Also the shared render helpers (WS.R) and checks (WS.chk) the other parts use. */
(function () {
  'use strict';
  const D = Draw, P = Pics, U = WS.util, L = 'ABCDEFGH';

  /* ---------------- checks run on Claude's answers ---------------- */
  const C = WS.chk = {
    rhythm(src, time, opt) {
      opt = opt || {};
      const toks = String(src || '').trim().split(/\s+/).filter(Boolean);
      if (!toks.length) return 'a rhythm is empty';
      if (opt.final && toks[toks.length - 1] !== '||') return `"${src}" must end with ||`;
      if (opt.noBars && toks.some(t => t === '|' || t === '||')) return `"${src}" must not contain bar lines`;
      const per = time ? +String(time).split('/')[0] : null, ms = [[]];
      toks.forEach(t => { if (t === '|' || t === '||') ms.push([]); else ms[ms.length - 1].push(t); });
      for (const m of ms) {
        if (!m.length) continue;
        let sum = 0;
        for (const t of m) {
          const b = t.match(/^\[(\d+)\??\]$/);
          if (b) { if (!opt.box) return `"${t}" is not allowed in "${src}"`; sum += +b[1]; continue; }
          if (D.BEATS[t] == null || t === 's') return `"${t}" is not a rhythm token (in "${src}")`;
          sum += D.BEATS[t];
        }
        if (per && !opt.anyLength && Math.abs(sum - per) > 1e-6) return `a measure in "${src}" has ${sum} beats but ${time} needs ${per}`;
      }
      return null;
    },
    beats(src) { return String(src || '').trim().split(/\s+/).reduce((a, t) => { const b = t.match(/^\[(\d+)\??\]$/); return a + (b ? +b[1] : (D.BEATS[t] || 0)); }, 0); },
    notes(src) {
      const bad = String(src || '').trim().split(/\s+/).find(n => {
        const m = n.match(/^([A-G])([45])([qhw]?)$/);
        if (!m) return true;
        const step = (+m[2] * 7 + 'CDEFGAB'.indexOf(m[1])) - 30;
        return step < -2 || step > 10;
      });
      return bad ? `"${bad}" is not a note from C4 to A5` : null;
    },
    idx(v, n, what) { return Number.isInteger(v) && v >= 0 && v < n ? null : `${what} must be a number from 0 to ${n - 1}`; },
    count(arr, lo, hi, what) { return arr && arr.length >= lo && arr.length <= hi ? null : `${what} needs ${lo}–${hi} entries`; },
    blanks(s) { return (String(s).match(/_{3,}/g) || []).length; }
  };

  /* ---------------- render helpers ---------------- */
  const R = WS.R = {
    qs: (h, path, inner, cls) => `<ol class="qs ${cls || ''}">${h.units(path).map(u => `<li${h.u(u.i)}>${inner(u)}</li>`).join('')}</ol>`,
    abc: (h, base, n, cls) => `<div class="abc ${cls || ''}">${Array.from({ length: n }, (_, k) => `<span><b>${L[k]}</b>${h.t(`${base}.${k}`)}</span>`).join('')}</div>`,
    bank: (chips, title) => `<div class="bank"><b>${title || 'Word bank'}</b>${chips.map(c => `<span>${c}</span>`).join('')}</div>`,
    checks: (arr, cls) => `<div class="checks ${cls || ''}">${arr.map(c => `<span><i class="cb"></i>${c}</span>`).join('')}</div>`,
    circles: arr => `<span class="circ">${arr.map(a => `<span>${a}</span>`).join('')}</span>`,
    klist: arr => `<ol class="klist">${arr.map(a => `<li>${a}</li>`).join('')}</ol>`,
    tf: (a, b) => `<span class="tf"><b>${a || 'T'}</b><b>${b || 'F'}</b></span>`,
    mus: (h, slot, r) => `<div class="mus">${h.pic(slot, r.svg)}</div>`,
    match(h, path, lk, rk, cls) {
      const us = h.units(path), perm = h.shuffle(us.map(u => u.i), 'match');
      return `<div class="match ${cls || ''}">${us.map((u, k) => `<div class="ml"${h.u(u.i)}>${h.t(`${path}.${u.i}.${lk}`)}<i class="dot"></i></div><div></div><div class="mr"><i class="dot"></i>${h.t(`${path}.${perm[k]}.${rk}`)}</div>`).join('')}</div>`;
    },
    /* a word bank built from answers (+ extra words), each chip editable at its source */
    answerBank(h, path, key, extraPath, title) {
      const chips = h.units(path).map(u => `${path}.${u.i}.${key}`).concat((U.get(h.d, extraPath) || []).map((_, k) => `${extraPath}.${k}`));
      return R.bank(h.shuffle(chips, 'bank').map(p => h.t(p)), title);
    },
    pictureOf(p, w) {
      if (p.kind === 'dancer') return D.dancer(D.POSES[p.v] ? p.v : 'first', { w: w || 70 });
      if (p.kind === 'time') return D.svg(30, 54, D.timeSig(p.v, 4, 27, 11).svg, 'music icon', p.v + ' time');
      return D.noteIcon(D.BEATS[p.v] != null ? p.v : 'q', { ss: 9 });
    },
    describe(p) { return p.kind === 'dancer' ? (D.NAMES[p.v] || p.v) : p.kind === 'time' ? p.v + ' time' : ({ q: 'quarter note', h: 'half note', dh: 'dotted half note', w: 'whole note', e2: 'two eighth notes', qr: 'quarter rest' }[p.v] || p.v); }
  };
  const S = WS.style;

  /* ================================================================ PART 1 */
  WS.part({ n: 1, title: 'Quick Check', blurb: 'Questions with one right answer — fast to mark, good for warm-ups and quizzes.' });

  S({
    id: '1a', g: 1, style: 'Multiple Choice', v: 'word answers', kind: 'closed', does: 'Circle one of four word answers',
    unit: 'questions', unitName: 'question',
    guide: 'Each question has exactly 4 choices. "answer" is the 0-based index of the right choice (0 = A). Vary which letter is right.',
    check: d => d.questions.flatMap((q, i) => [q.choices.length === 4 ? null : `question ${i + 1} needs exactly 4 choices`, C.idx(q.answer, q.choices.length, `question ${i + 1}'s answer`)]),
    render: (h, d) => R.qs(h, 'questions', u => `${h.t(`questions.${u.i}.q`)}${R.abc(h, `questions.${u.i}.choices`, u.v.choices.length)}`, 'two'),
    key: (h, d) => R.klist(h.units('questions').map(u => `${L[u.v.answer]} ${h.s(`questions.${u.i}.choices.${u.v.answer}`)}`))
  });

  S({
    id: '1b', g: 1, style: 'Multiple Choice', v: 'picture answers', kind: 'closed', does: 'Circle the picture that answers the question',
    unit: 'questions', unitName: 'question',
    guide: `Each question has 3 or 4 picture choices. A picture is {kind, v}: kind "dancer" with v one of ${Object.keys(D.POSES).join(', ')}; kind "note" with v one of q, h, dh, w, e2, qr; kind "time" with v one of 2/4, 3/4, 4/4. All choices in one question use the same kind. "answer" is the 0-based index of the right picture.`,
    check: d => d.questions.flatMap((q, i) => [C.idx(q.answer, q.pics.length, `question ${i + 1}'s answer`), C.count(q.pics, 2, 4, `question ${i + 1}'s pictures`),
      ...q.pics.map(p => (p.kind === 'dancer' && !D.POSES[p.v]) || (p.kind === 'note' && !['q', 'h', 'dh', 'w', 'e2', 'qr'].includes(p.v)) || (p.kind === 'time' && !['2/4', '3/4', '4/4'].includes(p.v)) ? `"${p.v}" is not a valid ${p.kind} picture` : null)]),
    render: (h, d) => R.qs(h, 'questions', u => `${h.t(`questions.${u.i}.q`)}<div class="picrow">${u.v.pics.map((p, j) => `<figure>${h.pic(`questions.${u.i}.pics.${j}`, R.pictureOf(p))}<b>${L[j]}</b></figure>`).join('')}</div>`, 'two'),
    key: (h, d) => R.klist(h.units('questions').map(u => `${L[u.v.answer]} (${R.describe(u.v.pics[u.v.answer])})`))
  });

  S({
    id: '1c', g: 1, style: 'Multiple Choice', v: 'select all that apply', kind: 'closed', does: 'Tick every answer that fits (more than one is right)',
    unit: 'questions', unitName: 'question',
    guide: 'Each question has 4 or 5 options; "answers" lists the 0-based indexes of every right option (at least 2 right, at least 1 wrong).',
    check: d => d.questions.flatMap((q, i) => [q.answers.length >= 1 && q.answers.every(a => a >= 0 && a < q.options.length) ? null : `question ${i + 1}'s answers must point at its options`]),
    render: (h, d) => R.qs(h, 'questions', u => `${h.t(`questions.${u.i}.q`)}${R.checks(u.v.options.map((_, k) => h.t(`questions.${u.i}.options.${k}`)))}`),
    key: (h, d) => R.klist(h.units('questions').map(u => u.v.answers.map(a => h.s(`questions.${u.i}.options.${a}`)).join(', ')))
  });

  S({
    id: '2a', g: 2, style: 'True or False', v: 'circle T or F', kind: 'closed', does: 'Circle T or F for each statement',
    unit: 'items', unitName: 'statement',
    guide: '"answer" is true or false. For false statements, "why" says briefly what is really true; for true ones "why" is "".',
    render: (h, d) => R.qs(h, 'items', u => R.tf() + h.t(`items.${u.i}.s`), 'tfl'),
    key: (h, d) => R.klist(h.units('items').map(u => u.v.answer ? 'T' : 'F' + (u.v.why ? ' — ' + h.s(`items.${u.i}.why`) : '')))
  });

  S({
    id: '2b', g: 2, style: 'True or False', v: 'make it true', kind: 'closed', does: 'Every sentence is false: cross out the wrong word and write the right one',
    unit: 'items', unitName: 'sentence',
    guide: 'Every sentence must be false because of one word or short phrase, wrapped in <u>…</u>. "fix" is the word that makes it true.',
    check: d => d.items.map((it, i) => (/<u>/.test(it.s) ? null : `sentence ${i + 1} needs the wrong word inside <u></u>`)),
    render: (h, d) => R.qs(h, 'items', u => `${h.t(`items.${u.i}.s`)}<div class="fixline">Make it true: ${h.blank(220)}</div>`),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.fix`)))
  });

  S({
    id: '3a', g: 3, style: 'Fill in the Blank', v: 'with a word bank', kind: 'closed', does: 'Write the missing word in each sentence, using a word bank',
    unit: 'items', unitName: 'sentence',
    guide: 'Each sentence has exactly one ___ blank; "a" is the word that goes there. The word bank is made from the answers plus "extra" (optional distractor words, may be empty).',
    check: d => d.items.map((it, i) => (C.blanks(it.s) === 1 ? null : `sentence ${i + 1} needs exactly one ___ blank`)),
    render: (h, d) => R.answerBank(h, 'items', 'a', 'extra') + R.qs(h, 'items', u => h.t(`items.${u.i}.s`), 'roomy'),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  S({
    id: '3b', g: 3, style: 'Fill in the Blank', v: 'cloze story', kind: 'closed', does: 'Fill numbered blanks in a short story from a word bank',
    guide: 'A short story (one paragraph) with ___ blanks. "answers" lists the word for each blank in order, so its length must equal the number of blanks. "extra" holds optional distractor words.',
    check: d => [C.blanks(d.text) === d.answers.length ? null : `the story has ${C.blanks(d.text)} blanks but ${d.answers.length} answers`],
    render(h, d) {
      let n = 0;
      const story = h.t('text').replace(/<span class="blank"/g, () => `<sup class="auto" contenteditable="false">${++n}</sup><span class="blank"`);
      const chips = d.answers.map((_, k) => `answers.${k}`).concat(d.extra.map((_, k) => `extra.${k}`));
      return R.bank(h.shuffle(chips, 'bank').map(p => h.t(p))) + `<p class="story">${story}</p>`;
    },
    key: (h, d) => R.klist(d.answers.map((_, k) => h.s(`answers.${k}`)))
  });

  S({
    id: '4a', g: 4, style: 'Matching', v: 'draw a line', kind: 'closed', does: 'Draw lines between words and their meanings',
    unit: 'pairs', unitName: 'pair',
    guide: 'Pairs of a word (l) and its meaning (r). The page mixes up the right column by itself; list pairs correctly matched.',
    render: (h, d) => R.match(h, 'pairs', 'l', 'r', 'terms'),
    key: (h, d) => R.klist(h.units('pairs').map(u => `${h.s(`pairs.${u.i}.l`)} — ${h.s(`pairs.${u.i}.r`)}`))
  });

  S({
    id: '4b', g: 4, style: 'Matching', v: 'picture to word', kind: 'closed', does: 'Write the letter of the picture next to each word',
    unit: 'items', unitName: 'pose',
    guide: `Each item is a dancer pose (one of ${Object.keys(D.POSES).join(', ')}) and the word students write it next to. Use each pose at most once.`,
    check: d => d.items.map(it => (D.POSES[it.pose] ? null : `"${it.pose}" is not a pose`)),
    render(h, d) {
      const us = h.units('items'), order = h.shuffle(us.map(u => u.i), 'pics');
      return `<div class="picrow six">${order.map((i, k) => `<figure><b>${L[k]}</b>${h.pic(`items.${i}.pose`, D.dancer(d.items[i].pose, { w: 80 }))}</figure>`).join('')}</div>`
        + `<div class="namegrid">${us.map(u => `<span${h.u(u.i)}>${h.blank(40)} ${h.t(`items.${u.i}.word`)}</span>`).join('')}</div>`;
    },
    key(h, d) {
      const us = h.units('items'), order = h.shuffle(us.map(u => u.i), 'pics');
      return R.klist(us.map(u => `${h.s(`items.${u.i}.word`)} — ${L[order.indexOf(u.i)]}`));
    }
  });

  S({
    id: '4c', g: 4, style: 'Matching', v: 'piece to instrument', needs: ['listen'], kind: 'closed', does: 'Match each piece to the instrument you hear in it',
    unit: 'pairs', unitName: 'pair',
    guide: 'Pairs of a piece of music (l) and the instrument heard in it with a short sound description (r). Only use well-known, accurate pairings.',
    render: (h, d) => R.match(h, 'pairs', 'l', 'r', 'wide'),
    key: (h, d) => R.klist(h.units('pairs').map(u => `${h.s(`pairs.${u.i}.l`)} — ${h.s(`pairs.${u.i}.r`)}`))
  });

  S({
    id: '5', g: 5, style: 'Short Answer', kind: 'open', does: 'Answer in one or two complete sentences',
    unit: 'questions', unitName: 'question',
    guide: '"lines" is how many writing lines to leave (1–4). "sample" is a model answer for the key.',
    render: (h, d) => R.qs(h, 'questions', u => h.t(`questions.${u.i}.q`) + h.lines(u.v.lines)),
    key: (h, d) => R.klist(h.units('questions').map(u => h.s(`questions.${u.i}.sample`)))
  });

  S({
    id: '6', g: 6, style: 'Odd One Out', kind: 'closed', does: 'Circle the word that does not belong and say why',
    unit: 'rows', unitName: 'row',
    guide: 'Each row has 4 words; "odd" is the 0-based index of the one that does not belong; "why" explains it for the key.',
    check: d => d.rows.map((r, i) => C.idx(r.odd, r.words.length, `row ${i + 1}'s odd`)),
    render: (h, d) => R.qs(h, 'rows', u => `<div class="odd">${u.v.words.map((_, k) => `<span>${h.t(`rows.${u.i}.words.${k}`)}</span>`).join('')}</div><div class="why">Why? ${h.blank(420)}</div>`, 'oddl'),
    key: (h, d) => R.klist(h.units('rows').map(u => `${h.s(`rows.${u.i}.words.${u.v.odd}`)} — ${h.s(`rows.${u.i}.why`)}`))
  });

  S({
    id: '7', g: 7, style: 'Analogies', kind: 'closed', does: 'Finish “A is to B as C is to ___” word pairs',
    unit: 'items', unitName: 'pair',
    guide: 'Each item is an analogy sentence with one ___ blank; "a" is the answer. The word bank is made from the answers plus "extra".',
    check: d => d.items.map((it, i) => (C.blanks(it.s) === 1 ? null : `item ${i + 1} needs exactly one ___ blank`)),
    render: (h, d) => R.answerBank(h, 'items', 'a', 'extra') + R.qs(h, 'items', u => h.t(`items.${u.i}.s`), 'roomy'),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  S({
    id: '8', g: 8, style: 'Two Truths and a Lie', kind: 'closed', does: 'Find the one false statement in each set of three',
    unit: 'sets', unitName: 'set',
    guide: 'Each set has a short title and exactly 3 statements; "lie" is the 0-based index of the false one. Vary its position.',
    check: d => d.sets.flatMap((s, i) => [s.s.length === 3 ? null : `set ${i + 1} needs 3 statements`, C.idx(s.lie, s.s.length, `set ${i + 1}'s lie`)]),
    render: (h, d) => `<div class="ttl">${h.units('sets').map(u => `<div${h.u(u.i)}><h4>${h.t(`sets.${u.i}.title`)}</h4>${R.abc(h, `sets.${u.i}.s`, u.v.s.length, 'stack')}</div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('sets').map(u => `${h.s(`sets.${u.i}.title`)}: ${L[u.v.lie]}`))
  });

  S({
    id: '9', g: 9, style: 'Riddles', v: 'Who am I?', kind: 'closed', does: 'Read clues and name the person, word or thing',
    unit: 'items', unitName: 'riddle',
    guide: 'Each riddle is written in the first person ("I am…"); "a" is the answer.',
    render: (h, d) => R.qs(h, 'items', u => `${h.t(`items.${u.i}.riddle`)}<div class="fixline">I am ${h.blank(200)}</div>`),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  /* ================================================================ PART 2 */
  WS.part({ n: 2, title: 'Sort, Order & Label', blurb: 'Putting things into groups, in order, or onto a picture.' });

  const sortRender = layout => (h, d) => {
    const chips = d.cols.flatMap((c, k) => c.words.map((_, j) => `cols.${k}.words.${j}`));
    const rows = Math.max(...d.cols.map(c => c.words.length));
    const box = (c, k) => `<div><h4>${h.t(`cols.${k}.title`)} <small>${h.t(`cols.${k}.sub`)}</small></h4>${h.lines(rows)}</div>`;
    return R.bank(h.shuffle(chips, 'sort').map(p => h.t(p)), 'Words to sort') + `<div class="${layout}">${d.cols.map(box).join('')}</div>`;
  };
  const sortKey = (h, d) => R.klist(d.cols.map((c, k) => `${h.s(`cols.${k}.title`)}: ${c.words.map((_, j) => h.s(`cols.${k}.words.${j}`)).join(', ')}`));

  S({
    id: '10a', g: 10, style: 'Sorting', v: 'two-column chart', kind: 'closed', does: 'Write each word in the right column of a T-chart',
    guide: 'Exactly 2 columns, each with a title, a short "sub" hint and the words that belong in it (3–5 each). The page mixes all the words into one bank.',
    check: d => [d.cols.length === 2 ? null : 'there must be exactly 2 columns'],
    render: sortRender('tchart'), key: sortKey
  });

  S({
    id: '10b', g: 10, style: 'Sorting', v: 'group boxes', kind: 'closed', does: 'Sort items into labelled group boxes',
    guide: 'Exactly 4 groups, each with a title, an optional "sub" hint ("" for none) and its words (2–4 each).',
    check: d => [d.cols.length === 4 ? null : 'there must be exactly 4 groups'],
    render: sortRender('fam'), key: sortKey
  });

  S({
    id: '11', g: 11, style: 'Venn Diagram', kind: 'closed', does: 'Place facts in “only A”, “only B” or “both”',
    unit: 'facts', unitName: 'fact',
    guide: '"a" and "b" are the two things compared (short). Each fact says where it belongs: "a", "b" or "both". Include at least one of each.',
    render: (h, d) => R.qs(h, 'facts', u => h.t(`facts.${u.i}.s`), 'facts')
      + `<div class="vennwrap">${h.pic('venn', P.venn('', ''))}<span class="va">${h.t('a')}</span><span class="vb">${h.t('b')}</span></div>`
      + `<div class="fixline">My own idea: ${h.blank(470)}</div>`,
    key(h, d) {
      const us = h.units('facts'), num = i => us.findIndex(u => u.i === i) + 1;
      const where = w => us.filter(u => u.v.where === w).map(u => num(u.i)).join(', ') || '—';
      return R.klist([`${h.s('a')} only: ${where('a')}`, `${h.s('b')} only: ${where('b')}`, `Both: ${where('both')}`]);
    }
  });

  S({
    id: '12a', g: 12, style: 'Put in Order', v: 'story sequence', kind: 'closed', does: 'Number events in the order they happen',
    unit: 'events', unitName: 'event',
    guide: 'Events are listed in a mixed-up order; "order" is each event\'s true position (1 = first). The orders must be 1..n with no repeats.',
    check: d => [d.events.map(e => e.order).sort((a, b) => a - b).every((o, k) => o === k + 1) ? null : 'the orders must be 1, 2, 3… with no repeats'],
    render: (h, d) => `<div class="seq">${h.units('events').map(u => `<div${h.u(u.i)}><i class="sq"></i>${h.t(`events.${u.i}.s`)}</div>`).join('')}</div>`,
    key(h, d) {
      const us = h.units('events'), ranks = us.map(u => u.v.order).sort((a, b) => a - b);
      return R.klist(us.map(u => `${ranks.indexOf(u.v.order) + 1} — ${h.s(`events.${u.i}.s`)}`));
    }
  });

  S({
    id: '12b', g: 12, style: 'Put in Order', v: 'smallest to biggest', kind: 'closed', does: 'Put symbols or words in order on a staircase',
    guide: '"items" are 4–7 short labels listed in the CORRECT order (lowest step first); the page mixes them up. "lo" and "hi" label the two ends.',
    check: d => [C.count(d.items, 3, 7, 'items')],
    render(h, d) {
      const mix = h.shuffle(d.items.map((_, k) => k), 'stairs');
      return `<div class="cards">${mix.map(k => `<span class="dyn">${h.t(`items.${k}`)}</span>`).join('')}</div>`
        + `<div class="stairs">${d.items.map((_, k) => `<div style="--i:${k}"><span></span></div>`).join('')}<em class="lo">${h.t('lo')}</em><em class="hi">${h.t('hi')}</em></div>`;
    },
    key: (h, d) => `<p>${d.items.map((_, k) => `<span class="dyn">${h.s(`items.${k}`)}</span>`).join(' → ')}</p>`
  });

  S({
    id: '13a', g: 13, style: 'Label the Picture', v: 'a place', kind: 'closed', does: 'Write the names of numbered parts of a drawing',
    guide: 'The picture is fixed: number 1 is the stage, 2 the wings, 3 the curtain, 4 the orchestra pit, 5 the conductor\'s podium, 6 the audience. "labels" lists the words for 1–6 in that order (you may reword them). The page mixes them into a word bank.',
    check: d => [d.labels.length === 6 ? null : 'there must be exactly 6 labels'],
    render: (h, d) => R.bank(h.shuffle(d.labels.map((_, k) => `labels.${k}`), 'bank').map(p => h.t(p))) + `<div class="center">${h.pic('theater', P.theater())}</div>`
      + `<div class="labels">${d.labels.map((_, k) => `<span><b>${k + 1}</b>${h.blank(170)}</span>`).join('')}</div>`,
    key: (h, d) => R.klist(d.labels.map((_, k) => h.s(`labels.${k}`)))
  });

  const signsSVG = () => D.staff('E4q F4q G4h | A4h G4h | C5w ||', {
    time: '4/4', ss: 11, gap: 56, top: 66, bottom: 52, overlay: inf => {
      const tg = (n, x, ty, y2) => `<line x1="${x}" y1="${ty < y2 ? ty + 12 : ty - 12}" x2="${x}" y2="${y2}" stroke="#111" stroke-width="1.3"/><circle cx="${x}" cy="${ty}" r="12" fill="#fff" stroke="#111" stroke-width="2"/><text x="${x}" y="${ty + 5}" text-anchor="middle" font-size="15" font-weight="700">${n}</text>`;
      const hd = inf.heads, low = inf.yB + 4.6 * inf.ss + 14;
      return tg(1, inf.clefX + 14, 16, inf.y0 - 20) + tg(3, hd[0].x, 16, hd[0].y - 44) + tg(5, inf.bars[0], 16, inf.y0 - 4) + tg(7, inf.bars[2] + 4, 16, inf.y0 - 4)
        + tg(2, inf.timeX + 9, low, inf.yB + 4) + tg(4, hd[2].x, low, hd[2].y + 8) + tg(6, hd[5].x, low, hd[5].y + 8);
    }
  }).svg;
  S({
    id: '13b', g: 13, style: 'Label the Picture', v: 'music symbols', kind: 'closed', does: 'Name the numbered symbols on a line of music',
    guide: 'The music picture is fixed: 1 treble clef, 2 time signature, 3 quarter note, 4 half note, 5 bar line, 6 whole note, 7 double bar line. "labels" lists the names for 1–7 in that order.',
    check: d => [d.labels.length === 7 ? null : 'there must be exactly 7 labels'],
    render: (h, d) => R.bank(h.shuffle(d.labels.map((_, k) => `labels.${k}`), 'bank').map(p => h.t(p))) + `<div class="center">${h.pic('signs', signsSVG())}</div>`
      + `<div class="labels">${d.labels.map((_, k) => `<span><b>${k + 1}</b>${h.blank(170)}</span>`).join('')}</div>`,
    key: (h, d) => R.klist(d.labels.map((_, k) => h.s(`labels.${k}`)))
  });

  S({
    id: '14', g: 14, style: 'Complete the Chart', kind: 'closed', does: 'Fill the empty boxes of a table',
    unit: 'rows', unitName: 'row',
    guide: 'Each row is a note value ("note" is one of q, e2, h, dh, w, qr) with its name, beats and rhythm syllable. "hide" says which of [name, beats, say] are left empty for students (true = empty); leave at least one shown in most rows.',
    render: (h, d) => `<table class="chart"><tr>${d.head.map((_, k) => `<th>${h.t(`head.${k}`)}</th>`).join('')}</tr>${h.units('rows').map(u =>
      `<tr${h.u(u.i)}><td>${h.pic(`rows.${u.i}.note`, D.noteIcon(u.v.note, { ss: 9 }))}</td>${['name', 'beats', 'say'].map((f, k) => `<td>${u.v.hide[k] ? '' : h.t(`rows.${u.i}.${f}`)}</td>`).join('')}</tr>`).join('')}</table>`,
    key: (h, d) => R.klist(h.units('rows').map(u => ['name', 'beats', 'say'].filter((_, k) => u.v.hide[k]).map(f => h.s(`rows.${u.i}.${f}`)).join(' · ')))
  });
})();
