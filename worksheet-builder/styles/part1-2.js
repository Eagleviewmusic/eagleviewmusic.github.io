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
    data: {
      kid: 'Pick the Best Answer', dir: 'Circle the letter of the best answer.',
      questions: [
        { q: 'Who wrote the music for <i>The Nutcracker</i>?', choices: ['Mozart', 'Tchaikovsky', 'Beethoven', 'Bach'], answer: 1 },
        { q: 'Ballet words like <i>plié</i> and <i>relevé</i> come from which language?', choices: ['Italian', 'Spanish', 'French', 'German'], answer: 2 },
        { q: "The Sugar Plum Fairy's music is played on a bell-like keyboard instrument called the…", choices: ['harp', 'celesta', 'tuba', 'banjo'], answer: 1 },
        { q: 'How many beats are in each measure of a <b>waltz</b>?', choices: ['2', '3', '4', '8'], answer: 1 },
        { q: 'Dancers usually count their steps in groups of…', choices: ['3', '5', '8', '10'], answer: 2 },
        { q: 'Who leads the orchestra during a ballet?', choices: ['the conductor', 'the lead dancer', 'the usher', 'the costume designer'], answer: 0 }
      ]
    },
    check: d => d.questions.flatMap((q, i) => [q.choices.length === 4 ? null : `question ${i + 1} needs exactly 4 choices`, C.idx(q.answer, q.choices.length, `question ${i + 1}'s answer`)]),
    render: (h, d) => R.qs(h, 'questions', u => `${h.t(`questions.${u.i}.q`)}${R.abc(h, `questions.${u.i}.choices`, u.v.choices.length)}`, 'two'),
    key: (h, d) => R.klist(h.units('questions').map(u => `${L[u.v.answer]} ${h.s(`questions.${u.i}.choices.${u.v.answer}`)}`))
  });

  S({
    id: '1b', g: 1, style: 'Multiple Choice', v: 'picture answers', kind: 'closed', does: 'Circle the picture that answers the question',
    unit: 'questions', unitName: 'question',
    guide: `Each question has 3 or 4 picture choices. A picture is {kind, v}: kind "dancer" with v one of ${Object.keys(D.POSES).join(', ')}; kind "note" with v one of q, h, dh, w, e2, qr; kind "time" with v one of 2/4, 3/4, 4/4. All choices in one question use the same kind. "answer" is the 0-based index of the right picture.`,
    data: {
      kid: 'Circle the Picture', dir: 'Circle the letter under the picture that answers the question.',
      questions: [
        { q: 'Which dancer is doing a <b>plié</b> (bending the knees)?', pics: [{ kind: 'dancer', v: 'plie' }, { kind: 'dancer', v: 'first' }, { kind: 'dancer', v: 'releve' }], answer: 0 },
        { q: 'Which note gets <b>2 beats</b>?', pics: [{ kind: 'note', v: 'q' }, { kind: 'note', v: 'h' }, { kind: 'note', v: 'e2' }, { kind: 'note', v: 'w' }], answer: 1 },
        { q: 'Which time signature fits a <b>waltz</b>?', pics: [{ kind: 'time', v: '4/4' }, { kind: 'time', v: '2/4' }, { kind: 'time', v: '3/4' }], answer: 2 },
        { q: 'Which dancer is leaping through the air in a <b>grand jeté</b>?', pics: [{ kind: 'dancer', v: 'saute' }, { kind: 'dancer', v: 'arabesque' }, { kind: 'dancer', v: 'jete' }], answer: 2 }
      ]
    },
    check: d => d.questions.flatMap((q, i) => [C.idx(q.answer, q.pics.length, `question ${i + 1}'s answer`), C.count(q.pics, 2, 4, `question ${i + 1}'s pictures`),
      ...q.pics.map(p => (p.kind === 'dancer' && !D.POSES[p.v]) || (p.kind === 'note' && !['q', 'h', 'dh', 'w', 'e2', 'qr'].includes(p.v)) || (p.kind === 'time' && !['2/4', '3/4', '4/4'].includes(p.v)) ? `"${p.v}" is not a valid ${p.kind} picture` : null)]),
    render: (h, d) => R.qs(h, 'questions', u => `${h.t(`questions.${u.i}.q`)}<div class="picrow">${u.v.pics.map((p, j) => `<figure>${h.pic(`questions.${u.i}.pics.${j}`, R.pictureOf(p))}<b>${L[j]}</b></figure>`).join('')}</div>`, 'two'),
    key: (h, d) => R.klist(h.units('questions').map(u => `${L[u.v.answer]} (${R.describe(u.v.pics[u.v.answer])})`))
  });

  S({
    id: '1c', g: 1, style: 'Multiple Choice', v: 'select all that apply', kind: 'closed', does: 'Tick every answer that fits (more than one is right)',
    unit: 'questions', unitName: 'question',
    guide: 'Each question has 4 or 5 options; "answers" lists the 0-based indexes of every right option (at least 2 right, at least 1 wrong).',
    data: {
      kid: 'Check Every Box That Fits', dir: 'More than one answer is right. Check every box that fits.',
      questions: [
        { q: 'Which of these are <b>instruments</b> in an orchestra?', options: ['violin', 'tutu', 'flute', 'trumpet', 'barre'], answers: [0, 2, 3] },
        { q: 'Which words tell how <b>fast</b> the music goes (tempo)?', options: ['allegro', 'forte', 'adagio', 'presto', 'piano'], answers: [0, 2, 3] },
        { q: 'Who are <b>characters</b> in <i>The Nutcracker</i>?', options: ['Clara', 'the Mouse King', 'Cinderella', 'the Sugar Plum Fairy', 'Peter Pan'], answers: [0, 1, 3] }
      ]
    },
    check: d => d.questions.flatMap((q, i) => [q.answers.length >= 1 && q.answers.every(a => a >= 0 && a < q.options.length) ? null : `question ${i + 1}'s answers must point at its options`]),
    render: (h, d) => R.qs(h, 'questions', u => `${h.t(`questions.${u.i}.q`)}${R.checks(u.v.options.map((_, k) => h.t(`questions.${u.i}.options.${k}`)))}`),
    key: (h, d) => R.klist(h.units('questions').map(u => u.v.answers.map(a => h.s(`questions.${u.i}.options.${a}`)).join(', ')))
  });

  S({
    id: '2a', g: 2, style: 'True or False', v: 'circle T or F', kind: 'closed', does: 'Circle T or F for each statement',
    unit: 'items', unitName: 'statement',
    guide: '"answer" is true or false. For false statements, "why" says briefly what is really true; for true ones "why" is "".',
    data: {
      kid: 'True or False?', dir: 'Circle <b>T</b> if the sentence is true. Circle <b>F</b> if it is false.',
      items: [
        { s: 'The Nutcracker is a ballet about a holiday party and a magical dream.', answer: true, why: '' },
        { s: 'Ballet dancers talk and sing to tell the story.', answer: false, why: 'they tell it with movement and music' },
        { s: 'Tchaikovsky also wrote the music for the ballet <i>Swan Lake</i>.', answer: true, why: '' },
        { s: 'A <i>crescendo</i> means the music gets softer.', answer: false, why: 'it gets louder' },
        { s: '<i>Allegro</i> means fast and lively. Dancers use this word too!', answer: true, why: '' },
        { s: 'The orchestra for a ballet often sits in a low space in front of the stage called the orchestra pit.', answer: true, why: '' }
      ]
    },
    render: (h, d) => R.qs(h, 'items', u => R.tf() + h.t(`items.${u.i}.s`), 'tfl'),
    key: (h, d) => R.klist(h.units('items').map(u => u.v.answer ? 'T' : 'F' + (u.v.why ? ' — ' + h.s(`items.${u.i}.why`) : '')))
  });

  S({
    id: '2b', g: 2, style: 'True or False', v: 'make it true', kind: 'closed', does: 'Every sentence is false: cross out the wrong word and write the right one',
    unit: 'items', unitName: 'sentence',
    guide: 'Every sentence must be false because of one word or short phrase, wrapped in <u>…</u>. "fix" is the word that makes it true.',
    data: {
      kid: 'Make It True', dir: 'Every sentence is <b>false</b>. Cross out the wrong word. Write a word that makes it true.',
      items: [
        { s: 'The Nutcracker music was written by <u>Mozart</u>.', fix: 'Tchaikovsky' },
        { s: 'In ballet, <i>plié</i> means <u>to jump</u>.', fix: 'to bend' },
        { s: '<i>Pianissimo</i> means <u>very loud</u>.', fix: 'very soft' },
        { s: 'A half note gets <u>4</u> beats.', fix: '2' },
        { s: 'The Sugar Plum Fairy welcomes Clara to the Land of <u>Snow</u>.', fix: 'Sweets' }
      ]
    },
    check: d => d.items.map((it, i) => (/<u>/.test(it.s) ? null : `sentence ${i + 1} needs the wrong word inside <u></u>`)),
    render: (h, d) => R.qs(h, 'items', u => `${h.t(`items.${u.i}.s`)}<div class="fixline">Make it true: ${h.blank(220)}</div>`),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.fix`)))
  });

  S({
    id: '3a', g: 3, style: 'Fill in the Blank', v: 'with a word bank', kind: 'closed', does: 'Write the missing word in each sentence, using a word bank',
    unit: 'items', unitName: 'sentence',
    guide: 'Each sentence has exactly one ___ blank; "a" is the word that goes there. The word bank is made from the answers plus "extra" (optional distractor words, may be empty).',
    data: {
      kid: 'Finish the Sentence', dir: 'Use the word bank to fill in each blank.',
      items: [
        { s: 'Dancers who dance on the very tips of their toes wear ____.', a: 'pointe shoes' },
        { s: 'The ____ waves a baton to keep the musicians together.', a: 'conductor' },
        { s: 'How fast or slow the music goes is called the ____.', a: 'tempo' },
        { s: 'Most ballet words are in ____.', a: 'French' },
        { s: 'A big group of musicians playing together is an ____.', a: 'orchestra' },
        { s: 'Dancers count their steps in groups of ___.', a: 'eight' }
      ],
      extra: []
    },
    check: d => d.items.map((it, i) => (C.blanks(it.s) === 1 ? null : `sentence ${i + 1} needs exactly one ___ blank`)),
    render: (h, d) => R.answerBank(h, 'items', 'a', 'extra') + R.qs(h, 'items', u => h.t(`items.${u.i}.s`), 'roomy'),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  S({
    id: '3b', g: 3, style: 'Fill in the Blank', v: 'cloze story', kind: 'closed', does: 'Fill numbered blanks in a short story from a word bank',
    guide: 'A short story (one paragraph) with ___ blanks. "answers" lists the word for each blank in order, so its length must equal the number of blanks. "extra" holds optional distractor words.',
    data: {
      kid: "Clara's Big Night", dir: 'Read the story. Write a word from the bank on each numbered blank.',
      text: "On ____, Clara's family has a big party. Her godfather, Drosselmeyer, gives her a wooden ____. At ___, the Christmas tree grows bigger and bigger! An army of mice, led by the ____, fights the toy ___. Clara throws her slipper and saves the day. The Nutcracker turns into a ___, and they travel to the Land of Sweets, where the _____ welcomes them with dancing.",
      answers: ['Christmas Eve', 'Nutcracker', 'midnight', 'Mouse King', 'soldiers', 'prince', 'Sugar Plum Fairy'],
      extra: []
    },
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
    data: {
      kid: 'Ballet Word Match', dir: 'Draw a line from each ballet word to what it means.',
      pairs: [
        { l: 'plié', r: 'to bend the knees' }, { l: 'relevé', r: 'to rise up onto the toes' }, { l: 'sauté', r: 'to jump' },
        { l: 'pirouette', r: 'to spin around on one foot' }, { l: 'grand jeté', r: 'a big leap through the air' }, { l: 'pas de deux', r: 'a dance for two people' }
      ]
    },
    render: (h, d) => R.match(h, 'pairs', 'l', 'r', 'terms'),
    key: (h, d) => R.klist(h.units('pairs').map(u => `${h.s(`pairs.${u.i}.l`)} — ${h.s(`pairs.${u.i}.r`)}`))
  });

  S({
    id: '4b', g: 4, style: 'Matching', v: 'picture to word', kind: 'closed', does: 'Write the letter of the picture next to each word',
    unit: 'items', unitName: 'pose',
    guide: `Each item is a dancer pose (one of ${Object.keys(D.POSES).join(', ')}) and the word students write it next to. Use each pose at most once.`,
    data: {
      kid: 'Name That Pose', dir: 'Write the letter of the matching picture on each line.',
      items: [{ pose: 'plie', word: 'plié' }, { pose: 'releve', word: 'relevé' }, { pose: 'arabesque', word: 'arabesque' }, { pose: 'jete', word: 'grand jeté' }, { pose: 'pirouette', word: 'pirouette' }, { pose: 'reverence', word: 'révérence (a bow)' }]
    },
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
    data: {
      kid: 'Who Plays Which Dance?', dir: 'Each dance in <i>The Nutcracker</i> has a special sound. Draw a line from the dance to its instrument. (Even better: listen to a short part of each one first!)',
      pairs: [
        { l: 'Dance of the Sugar Plum Fairy', r: '<b>celesta</b> — like tiny bells' }, { l: 'Waltz of the Flowers', r: '<b>harp</b> — sweeping strings at the start' },
        { l: 'Dance of the Reed Flutes', r: '<b>flutes</b> — sweet and high' }, { l: 'Trepak (Russian Dance)', r: '<b>tambourine</b> — jingle-shake, super fast' },
        { l: 'Hot Chocolate (Spanish Dance)', r: '<b>castanets</b> — click-clack!' }, { l: 'March', r: '<b>trumpets</b> — bold and bright' }
      ]
    },
    render: (h, d) => R.match(h, 'pairs', 'l', 'r', 'wide'),
    key: (h, d) => R.klist(h.units('pairs').map(u => `${h.s(`pairs.${u.i}.l`)} — ${h.s(`pairs.${u.i}.r`)}`))
  });

  S({
    id: '5', g: 5, style: 'Short Answer', kind: 'open', does: 'Answer in one or two complete sentences',
    unit: 'questions', unitName: 'question',
    guide: '"lines" is how many writing lines to leave (1–4). "sample" is a model answer for the key.',
    data: {
      kid: 'Tell Me Why', dir: 'Answer each question in a complete sentence.',
      questions: [
        { q: 'Ballet dancers do not use words. How do they tell a story?', lines: 2, sample: 'They use movement, faces, costumes and the music to show what happens.' },
        { q: 'Why is it important for a dancer to listen closely to the music?', lines: 2, sample: 'So their steps match the beat, the tempo and the mood.' },
        { q: 'Why do you think Tchaikovsky picked a twinkly, bell-like sound for the Sugar Plum Fairy?', lines: 2, sample: 'Answers vary: she is magical, sweet and sparkly, and the sound is light and delicate.' }
      ]
    },
    render: (h, d) => R.qs(h, 'questions', u => h.t(`questions.${u.i}.q`) + h.lines(u.v.lines)),
    key: (h, d) => R.klist(h.units('questions').map(u => h.s(`questions.${u.i}.sample`)))
  });

  S({
    id: '6', g: 6, style: 'Odd One Out', kind: 'closed', does: 'Circle the word that does not belong and say why',
    unit: 'rows', unitName: 'row',
    guide: 'Each row has 4 words; "odd" is the 0-based index of the one that does not belong; "why" explains it for the key.',
    data: {
      kid: "Which One Doesn't Belong?", dir: 'Circle the one that does not belong. Then tell why.',
      rows: [
        { words: ['violin', 'cello', 'flute', 'harp'], odd: 2, why: 'the others have strings' },
        { words: ['plié', 'relevé', 'forte', 'arabesque'], odd: 2, why: 'it is a music word (loud); the others are ballet steps' },
        { words: ['Clara', 'Mouse King', 'Sugar Plum Fairy', 'Cinderella'], odd: 3, why: 'she is not in The Nutcracker' },
        { words: ['half note', 'quarter note', 'treble clef', 'whole note'], odd: 2, why: 'it is not a note and gets no beats' },
        { words: ['piano', 'pianissimo', 'forte', 'presto'], odd: 3, why: 'it is a tempo word; the others tell how loud' }
      ]
    },
    check: d => d.rows.map((r, i) => C.idx(r.odd, r.words.length, `row ${i + 1}'s odd`)),
    render: (h, d) => R.qs(h, 'rows', u => `<div class="odd">${u.v.words.map((_, k) => `<span>${h.t(`rows.${u.i}.words.${k}`)}</span>`).join('')}</div><div class="why">Why? ${h.blank(420)}</div>`, 'oddl'),
    key: (h, d) => R.klist(h.units('rows').map(u => `${h.s(`rows.${u.i}.words.${u.v.odd}`)} — ${h.s(`rows.${u.i}.why`)}`))
  });

  S({
    id: '7', g: 7, style: 'Analogies', kind: 'closed', does: 'Finish “A is to B as C is to ___” word pairs',
    unit: 'items', unitName: 'pair',
    guide: 'Each item is an analogy sentence with one ___ blank; "a" is the answer. The word bank is made from the answers plus "extra".',
    data: {
      kid: 'Word Pairs', dir: 'Finish each pair so the second half works the same way as the first half.',
      items: [
        { s: '<b>Fast</b> is to <i>allegro</i> as <b>slow</b> is to ____.', a: 'adagio' },
        { s: '<b>Loud</b> is to <i>forte</i> as <b>soft</b> is to ____.', a: 'piano' },
        { s: '<b>Dancer</b> is to <i>ballet shoes</i> as <b>musician</b> is to ____.', a: 'instrument' },
        { s: '<i>Plié</i> is to <b>bend</b> as <i>relevé</i> is to ____.', a: 'rise up' },
        { s: '<b>Waltz</b> is to <i>three beats</i> as <b>march</b> is to ___ beats.', a: 'four' },
        { s: 'A <b>composer</b> makes up the music as a <b>choreographer</b> makes up the ____.', a: 'dance steps' }
      ],
      extra: []
    },
    check: d => d.items.map((it, i) => (C.blanks(it.s) === 1 ? null : `item ${i + 1} needs exactly one ___ blank`)),
    render: (h, d) => R.answerBank(h, 'items', 'a', 'extra') + R.qs(h, 'items', u => h.t(`items.${u.i}.s`), 'roomy'),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  S({
    id: '8', g: 8, style: 'Two Truths and a Lie', kind: 'closed', does: 'Find the one false statement in each set of three',
    unit: 'sets', unitName: 'set',
    guide: 'Each set has a short title and exactly 3 statements; "lie" is the 0-based index of the false one. Vary its position.',
    data: {
      kid: 'Two Truths and a Lie', dir: 'Two sentences in each set are true. One is a lie! Circle the lie.',
      sets: [
        { title: 'Tchaikovsky', s: ['He was born in Russia.', 'He wrote the music for three famous ballets.', 'He was a famous ballet dancer.'], lie: 2 },
        { title: 'The celesta', s: ['It looks like a small piano.', 'Little hammers hit metal bars to make its sound.', 'You play it by blowing into it.'], lie: 2 },
        { title: 'Ballet class', s: ['Dancers warm up holding a handrail called a barre.', 'Ballet dancers are never allowed to jump.', 'Many ballet steps have French names.'], lie: 1 }
      ]
    },
    check: d => d.sets.flatMap((s, i) => [s.s.length === 3 ? null : `set ${i + 1} needs 3 statements`, C.idx(s.lie, s.s.length, `set ${i + 1}'s lie`)]),
    render: (h, d) => `<div class="ttl">${h.units('sets').map(u => `<div${h.u(u.i)}><h4>${h.t(`sets.${u.i}.title`)}</h4>${R.abc(h, `sets.${u.i}.s`, u.v.s.length, 'stack')}</div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('sets').map(u => `${h.s(`sets.${u.i}.title`)}: ${L[u.v.lie]}`))
  });

  S({
    id: '9', g: 9, style: 'Riddles', v: 'Who am I?', kind: 'closed', does: 'Read clues and name the person, word or thing',
    unit: 'items', unitName: 'riddle',
    guide: 'Each riddle is written in the first person ("I am…"); "a" is the answer.',
    data: {
      kid: 'Who Am I?', dir: 'Read each riddle. Write the answer.',
      items: [
        { riddle: 'I stand in front of the orchestra. I do not play an instrument, but I wave a thin stick called a baton to keep everyone together.', a: 'the conductor' },
        { riddle: 'I am a dance for two people. My French name means “step for two.”', a: 'a pas de deux' },
        { riddle: 'I look like a small piano, but I sound like tiny bells. The Sugar Plum Fairy loves me.', a: 'the celesta' },
        { riddle: "I am a short, stiff skirt that sticks out, so you can see a dancer's legs move.", a: 'a tutu' },
        { riddle: 'I am a dance with three beats in every measure: ONE two three, ONE two three.', a: 'a waltz' }
      ]
    },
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
    data: {
      kid: 'Speed or Volume?', dir: 'Some music words tell how <b>fast</b> (tempo). Some tell how <b>loud</b> (dynamics). Write each word in the right column.',
      cols: [{ title: 'Tempo', sub: 'how fast', words: ['allegro', 'adagio', 'presto', 'andante'] }, { title: 'Dynamics', sub: 'how loud', words: ['forte', 'piano', 'crescendo', 'fortissimo'] }]
    },
    check: d => [d.cols.length === 2 ? null : 'there must be exactly 2 columns'],
    render: sortRender('tchart'), key: sortKey
  });

  S({
    id: '10b', g: 10, style: 'Sorting', v: 'group boxes', kind: 'closed', does: 'Sort items into labelled group boxes',
    guide: 'Exactly 4 groups, each with a title, an optional "sub" hint ("" for none) and its words (2–4 each).',
    data: {
      kid: 'Orchestra Families', dir: 'The Nutcracker orchestra has four families. Write each instrument in its family box.',
      cols: [
        { title: 'Strings', sub: '', words: ['violin', 'cello', 'harp'] }, { title: 'Woodwinds', sub: '', words: ['flute', 'clarinet', 'oboe'] },
        { title: 'Brass', sub: '', words: ['trumpet', 'tuba', 'French horn'] }, { title: 'Percussion', sub: '', words: ['timpani', 'triangle', 'cymbals'] }
      ]
    },
    check: d => [d.cols.length === 4 ? null : 'there must be exactly 4 groups'],
    render: sortRender('fam'), key: sortKey
  });

  S({
    id: '11', g: 11, style: 'Venn Diagram', kind: 'closed', does: 'Place facts in “only A”, “only B” or “both”',
    unit: 'facts', unitName: 'fact',
    guide: '"a" and "b" are the two things compared (short). Each fact says where it belongs: "a", "b" or "both". Include at least one of each.',
    data: {
      kid: 'Ballet and Opera', dir: 'Write the number of each fact in the right part of the diagram. Then add one idea of your own.',
      a: 'Ballet', b: 'Opera',
      facts: [
        { s: 'Dancers tell the story with movement.', where: 'a' }, { s: 'Singers tell the story with their voices.', where: 'b' },
        { s: 'An orchestra plays the music.', where: 'both' }, { s: 'It happens on a stage, with costumes and scenery.', where: 'both' },
        { s: 'Some performers wear pointe shoes.', where: 'a' }, { s: 'The words are sung, sometimes in another language.', where: 'b' }
      ]
    },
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
    data: {
      kid: 'What Happens First?', dir: 'Number the events in the order they happen in <i>The Nutcracker</i>.',
      events: [
        { s: 'The Nutcracker turns into a prince.', order: 4 }, { s: 'Clara gets a nutcracker at the Christmas Eve party.', order: 1 },
        { s: 'The Sugar Plum Fairy welcomes Clara to the Land of Sweets.', order: 6 }, { s: 'The mice and the toy soldiers have a battle.', order: 3 },
        { s: 'At midnight, the Christmas tree grows giant.', order: 2 }, { s: 'Clara and the prince travel through the Land of Snow.', order: 5 }
      ]
    },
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
    data: { kid: 'The Loudness Staircase', dir: 'Write the dynamics on the stairs from <b>softest</b> (bottom) to <b>loudest</b> (top).', items: ['pp', 'p', 'mp', 'mf', 'f', 'ff'], lo: 'softest', hi: 'loudest' },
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
    data: { kid: 'A Theater from Above', dir: 'This is a theater seen from above, like a bird would see it. Use the word bank to label each number.', labels: ['stage', 'wings', 'curtain', 'orchestra pit', "conductor's podium", 'audience'] },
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
    data: { kid: 'Read the Signs', dir: 'Use the word bank to name each numbered part of the music.', labels: ['treble clef', 'time signature', 'quarter note', 'half note', 'bar line', 'whole note', 'double bar line (the end)'] },
    check: d => [d.labels.length === 7 ? null : 'there must be exactly 7 labels'],
    render: (h, d) => R.bank(h.shuffle(d.labels.map((_, k) => `labels.${k}`), 'bank').map(p => h.t(p))) + `<div class="center">${h.pic('signs', signsSVG())}</div>`
      + `<div class="labels">${d.labels.map((_, k) => `<span><b>${k + 1}</b>${h.blank(170)}</span>`).join('')}</div>`,
    key: (h, d) => R.klist(d.labels.map((_, k) => h.s(`labels.${k}`)))
  });

  S({
    id: '14', g: 14, style: 'Complete the Chart', kind: 'closed', does: 'Fill the empty boxes of a table',
    unit: 'rows', unitName: 'row',
    guide: 'Each row is a note value ("note" is one of q, e2, h, dh, w, qr) with its name, beats and rhythm syllable. "hide" says which of [name, beats, say] are left empty for students (true = empty); leave at least one shown in most rows.',
    data: {
      kid: 'Note Value Chart', dir: 'Fill in the empty boxes.', head: ['Note', 'Name', 'Beats', 'Say it'],
      rows: [
        { note: 'q', name: 'quarter note', beats: '1', say: 'ta', hide: [true, false, false] },
        { note: 'e2', name: 'two eighth notes', beats: '1 (½ each)', say: 'ti-ti', hide: [false, true, true] },
        { note: 'h', name: 'half note', beats: '2', say: 'ta-a', hide: [true, false, true] },
        { note: 'dh', name: 'dotted half note', beats: '3', say: 'ta-a-a', hide: [false, true, false] },
        { note: 'w', name: 'whole note', beats: '4', say: 'ta-a-a-a', hide: [true, true, false] },
        { note: 'qr', name: 'quarter rest', beats: '1', say: 'rest (silent)', hide: [false, true, true] }
      ]
    },
    render: (h, d) => `<table class="chart"><tr>${d.head.map((_, k) => `<th>${h.t(`head.${k}`)}</th>`).join('')}</tr>${h.units('rows').map(u =>
      `<tr${h.u(u.i)}><td>${h.pic(`rows.${u.i}.note`, D.noteIcon(u.v.note, { ss: 9 }))}</td>${['name', 'beats', 'say'].map((f, k) => `<td>${u.v.hide[k] ? '' : h.t(`rows.${u.i}.${f}`)}</td>`).join('')}</tr>`).join('')}</table>`,
    key: (h, d) => R.klist(h.units('rows').map(u => ['name', 'beats', 'say'].filter((_, k) => u.v.hide[k]).map(f => h.s(`rows.${u.i}.${f}`)).join(' · ')))
  });
})();
