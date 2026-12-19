/* Parts 3–5: Word Puzzles · Reading & Writing Music · Puzzles & Paths */
(function () {
  'use strict';
  const D = Draw, P = Pics, Z = Puzzles, U = WS.util, R = WS.R, C = WS.chk, S = WS.style, L = 'ABCDEFGH';
  const letters = s => U.plain(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
  const rhythm = (src, o) => D.rhythm(src, Object.assign({ ss: 8.5 }, o));

  /* ================================================================ PART 3 */
  WS.part({ n: 3, title: 'Word Puzzles', blurb: 'Vocabulary practice dressed up as a game.' });

  S({
    id: '15', g: 15, style: 'Word Search', kind: 'closed', does: 'Find hidden words in a letter grid', live: true,
    guide: '8–14 single words or short names related to the topic, each at most 12 letters (spaces and accents are dropped in the grid).',
    check: d => [C.count(d.words, 6, 15, 'words'), ...d.words.map(w => (letters(w).length >= 3 && letters(w).length <= 13 ? null : `"${w}" must be 3–13 letters`))],
    grid(d) {
      const ws = d.words.map(letters).filter(Boolean);
      const size = Math.min(15, Math.max(10, ...ws.map(w => w.length)));
      try { return Z.wordSearch(ws, size, 1892); } catch (e) { return Z.wordSearch(ws, Math.min(15, size + 2), 1892); }
    },
    render(h, d) {
      let grid;
      try { grid = Z.wordSearchHTML(this.grid(d)); } catch (e) { grid = '<p class="err">These words do not fit in the grid. Use fewer or shorter words.</p>'; }
      return `<div class="wsbox">${grid}<div>${R.checks(d.words.map((_, k) => h.t(`words.${k}`)), 'stack')}</div></div>`;
    },
    key(h, d) { try { return `<div class="center small">${Z.wordSearchHTML(this.grid(d), true)}</div>`; } catch (e) { return ''; } }
  });

  S({
    id: '16', g: 16, style: 'Crossword', kind: 'closed', does: 'Solve clues and write the answers in a crossword grid', live: true,
    guide: '10–13 entries; each "a" is one word (no spaces, at most 12 letters) and "clue" is a short kid-friendly clue. Choose words that share common letters so they can cross.',
    check(d) { const cw = Z.crossword(d.entries.map(e => ({ a: letters(e.a), clue: e.clue }))); return [cw.missing.length ? `these words do not cross any others: ${cw.missing.join(', ')}` : null, ...d.entries.map(e => (letters(e.a).length >= 3 && letters(e.a).length <= 12 ? null : `"${e.a}" must be 3–12 letters`))]; },
    build(d) { return Z.crossword(d.entries.map((e, k) => ({ a: letters(e.a), clue: e.clue, k }))); },
    render(h, d) {
      const cw = this.build(d);
      const list = dir => cw.placed.filter(p => p.dir === dir).sort((a, b) => a.num - b.num).map(p => `<li><b>${p.num}.</b> ${h.t(`entries.${p.k}.clue`)} <span class="len">(${p.a.length})</span></li>`).join('');
      return `<div class="cwbox">${Z.crosswordHTML(cw)}<div class="clues"><div><h4>Across →</h4><ul>${list('A')}</ul></div><div><h4>Down ↓</h4><ul>${list('D')}</ul></div></div></div>`
        + (cw.missing.length ? `<p class="err">Left out (no letter to cross): ${cw.missing.join(', ')}</p>` : '')
        + h.edonly(`answers — ${d.entries.map((_, k) => `<span class="chipx">${h.t(`entries.${k}.a`)}</span>`).join('')}`);
    },
    key(h, d) { return `<div class="center small">${Z.crosswordHTML(this.build(d), true)}</div>`; }
  });

  S({
    id: '17', g: 17, style: 'Word Scramble', v: 'with a secret word', kind: 'closed', does: 'Unscramble words; circled letters spell a secret word', live: true,
    guide: '5–7 words (3–9 letters each) with short hints. "ring" is the 0-based position of the circled letter in each word; the circled letters, in order, spell a bonus word that fits the topic.',
    check: d => d.items.map((it, i) => C.idx(it.ring, letters(it.w).length, `word ${i + 1}'s ring`)),
    mix(h, w, k) {
      const a = [...letters(w)], R2 = Z.rng(U.hash(w + k));
      for (let t = 0; t < 8; t++) {
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R2() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        if (a.join('') !== letters(w)) break;
      }
      return a.join('');
    },
    render(h, d) {
      const box = (n, ring) => `<span class="lboxes">${Array.from({ length: n }, (_, i) => `<i${i === ring ? ' class="ring"' : ''}></i>`).join('')}</span>`;
      return `<div class="scram">${d.items.map((it, k) => `<div><b class="mix">${this.mix(h, it.w, k)}</b><small>${h.t(`items.${k}.hint`)}</small>${box(letters(it.w).length, it.ring)}</div>`).join('')}</div>`
        + `<div class="secret"><b>Secret word:</b> ${box(d.items.length, -1)}</div>`
        + h.edonly(`words — ${d.items.map((_, k) => `<span class="chipx">${h.t(`items.${k}.w`)}</span>`).join('')}`);
    },
    key: (h, d) => R.klist(d.items.map((_, k) => h.s(`items.${k}.w`))) + `<p>Secret word: <b>${d.items.map(it => letters(it.w)[it.ring] || '?').join('')}</b></p>`
  });

  const CODE_SYMBOLS = [
    () => D.symbol('gClef', { ss: 7, minH: 72 }), () => D.noteIcon('q', { ss: 8 }), () => D.symbol('accidentalSharp', { ss: 9, minH: 72 }), () => D.noteIcon('h', { ss: 8 }),
    () => D.noteIcon('e', { ss: 8 }), () => D.symbol('accidentalFlat', { ss: 9, minH: 72 }), () => D.symbol('noteheadWhole', { ss: 10, minH: 72 }), () => D.symbol('restQuarter', { ss: 9, minH: 72 }),
    () => D.symbol('fClef', { ss: 8, minH: 72 }), () => D.symbol('accidentalNatural', { ss: 9, minH: 72 }), () => D.noteIcon('s', { ss: 8 }), () => D.symbol('rest8th', { ss: 10, minH: 72 }),
    () => D.noteIcon('dh', { ss: 8 }), () => D.symbol('restHalf', { ss: 10, minH: 72 }), () => D.symbol('accidentalDoubleSharp', { ss: 10, minH: 72 }), () => D.symbol('articAccentAbove', { ss: 10, minH: 72 }),
    () => D.noteIcon('e2', { ss: 8 }), () => D.symbol('accidentalDoubleFlat', { ss: 9, minH: 72 })
  ];
  S({
    id: '18', g: 18, style: 'Secret Code', v: 'symbol cipher', kind: 'closed', does: 'Use a key to turn symbols into letters', live: true,
    guide: '"message" is a short phrase (2–5 words) about the topic that uses at most 18 different letters.',
    check: d => [new Set(letters(d.message)).size <= 18 ? null : 'the message uses more than 18 different letters'],
    render(h, d) {
      const words = U.plain(d.message).toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/\s+/).map(w => w.replace(/[^A-Z]/g, '')).filter(Boolean);
      const uniq = [...new Set(words.join(''))];
      if (uniq.length > CODE_SYMBOLS.length) return `<p class="err">This message uses too many different letters (${uniq.length}); the code has ${CODE_SYMBOLS.length} symbols.</p>` + h.edonly(`message — <span class="chipx">${h.t('message')}</span>`);
      const sym = {}; uniq.forEach((ch, k) => { sym[ch] = CODE_SYMBOLS[k](); });
      const keyOrder = h.shuffle(uniq, 'key');
      return `<div class="codekey">${keyOrder.map(ch => `<div>${sym[ch]}<b>${ch}</b></div>`).join('')}</div>`
        + `<div class="msg">${words.map(w => `<div class="mword">${[...w].map(ch => `<div class="mcell">${sym[ch]}<span></span></div>`).join('')}</div>`).join('')}</div>`
        + h.edonly(`message — <span class="chipx">${h.t('message')}</span>`);
    },
    key: (h, d) => `<p><b>${U.plain(d.message).toUpperCase()}</b></p>`
  });

  S({
    id: '19', g: 19, style: 'Staff Spelling', v: 'note-name words', kind: 'closed', does: 'Name notes on the staff to spell words, then finish a sentence',
    unit: 'items', unitName: 'word',
    guide: 'Each item spells a word using only the letters A–G, written as notes from C4 to A5 separated by spaces (e.g. "B4 A4 G4" spells BAG). "s" is a sentence ending with a ___ blank where that word fits.',
    check: d => d.items.flatMap((it, i) => [C.notes(it.notes), C.blanks(it.s) === 1 ? null : `sentence ${i + 1} needs one ___ blank`]),
    render: (h, d) => `<div class="spell">${h.units('items').map((u, n) => `<div${h.u(u.i)}><b class="qn">${n + 1}</b>${h.pic(`items.${u.i}.notes`, D.staff(u.v.notes.trim().split(/\s+/).map(x => x.replace(/[qhw]$/, '') + 'w').join(' '), { ss: 9, gap: 36, blanks: true, width: 250 }).svg)}<p>${h.t(`items.${u.i}.s`)}</p></div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => u.v.notes.trim().split(/\s+/).map(n => n[0]).join('')))
  });

  S({
    id: '20', g: 20, style: 'Acrostic Poem', kind: 'creative', does: 'Write a line that starts with each letter of a word', live: true,
    guide: '"word" is the word written down the side (4–9 letters).',
    check: d => [letters(d.word).length >= 3 && letters(d.word).length <= 10 ? null : 'the word must be 3–10 letters'],
    render: (h, d) => `<div class="acro">${[...letters(d.word)].map(l => `<div><b>${l}</b><span class="ln"></span></div>`).join('')}</div>` + h.edonly(`word — <span class="chipx">${h.t('word')}</span>`)
  });

  /* ================================================================ PART 4 */
  WS.part({ n: 4, title: 'Reading & Writing Music', blurb: 'Rhythm, beats and notes — the music-literacy core.' });

  S({
    id: '21a', g: 21, style: 'Count the Beats', v: 'write the counts', kind: 'closed', does: 'Write the counting under each note of a rhythm',
    unit: 'lines', unitName: 'line',
    guide: 'Each line is a rhythm of 2–4 measures in its time signature, ending with ||.',
    check: d => d.lines.map(l => C.rhythm(l.r, l.time, { final: true })),
    render: (h, d) => h.units('lines').map(u => `<div${h.u(u.i)}>${R.mus(h, `lines.${u.i}`, rhythm(u.v.r, { time: u.v.time, counts: 'blank' }))}</div>`).join(''),
    key: (h, d) => h.units('lines').map(u => `<div class="mus">${rhythm(u.v.r, { time: u.v.time, counts: 'key', ss: 7.5 }).svg}</div>`).join('')
  });

  S({
    id: '21b', g: 21, style: 'Count the Beats', v: 'rhythm math', kind: 'closed', does: 'Add note values like a math problem',
    unit: 'items', unitName: 'problem',
    guide: 'Each problem adds two note values "a" + "b", each one of q, e2, h, dh, w, qr.',
    check: d => d.items.map((it, i) => (['q', 'e2', 'h', 'dh', 'w', 'qr'].includes(it.a) && ['q', 'e2', 'h', 'dh', 'w', 'qr'].includes(it.b) ? null : `problem ${i + 1} uses an unknown note`)),
    render: (h, d) => `<div class="rmath">${h.units('items').map(u => `<div${h.u(u.i)}>${h.pic(`items.${u.i}.a`, D.noteIcon(u.v.a, { ss: 9 }))}<b>+</b>${h.pic(`items.${u.i}.b`, D.noteIcon(u.v.b, { ss: 9 }))}<b>=</b>${h.blank(54)}<small>beats</small></div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => `${D.BEATS[u.v.a] + D.BEATS[u.v.b]} beats`))
  });

  S({
    id: '22', g: 22, style: 'Word Rhythms', v: 'speech rhythm', kind: 'closed', does: 'Say a word, clap its syllables, match it to a rhythm',
    unit: 'items', unitName: 'word',
    guide: 'Each word or short phrase (syllables split with hyphens) matches rhythm "r" made of q and e2 tokens (one note per syllable), with no bar lines. Give each word a different rhythm. "treats" are 3 rhythms students write their own words for.',
    check: d => [...d.items.map(it => C.rhythm(it.r, null, { noBars: true })), ...d.treats.map(t => C.rhythm(t, null, { noBars: true }))],
    render(h, d) {
      const us = h.units('items'), perm = h.shuffle(us.map(u => u.i), 'match');
      return `<div class="match rh">${us.map((u, k) => `<div class="ml"${h.u(u.i)}>${h.t(`items.${u.i}.word`, 'term')}<i class="dot"></i></div><div></div><div class="mr"><i class="dot"></i>${h.pic(`items.${perm[k]}.r`, D.rhythm(d.items[perm[k]].r, { line: false, ss: 8, beat: 40 }).svg)}</div>`).join('')}</div>`
        + `<div class="treats">${d.treats.map((t, k) => `<div>${h.pic(`treats.${k}`, D.rhythm(t, { line: false, ss: 8, beat: 40 }).svg)}${h.blank(150)}</div>`).join('')}</div>`;
    },
    key: (h, d) => R.klist(h.units('items').map(u => `${h.s(`items.${u.i}.word`)} — ${u.v.r.replace(/e2/g, 'ti-ti').replace(/\bq\b/g, 'ta')}`))
  });

  S({
    id: '23', g: 23, style: 'Add the Bar Lines', kind: 'closed', does: 'Draw bar lines so each measure has the right number of beats',
    unit: 'lines', unitName: 'line',
    guide: 'Write each rhythm WITH its bar lines (3–4 measures, ending ||); the page hides the bar lines for students and shows them in the key.',
    check: d => d.lines.map(l => C.rhythm(l.r, l.time, { final: true })),
    render: (h, d) => h.units('lines').map(u => `<div${h.u(u.i)}>${R.mus(h, `lines.${u.i}`, rhythm(u.v.r.replace(/\|\|?/g, ' ').replace(/\s+/g, ' '), { time: u.v.time, beat: 5.2 * 8.5 }))}</div>`).join(''),
    key: (h, d) => h.units('lines').map(u => `<div class="mus">${rhythm(u.v.r, { time: u.v.time, ss: 7 }).svg}</div>`).join('')
  });

  S({
    id: '24', g: 24, style: 'Complete the Measure', kind: 'closed', does: 'Draw the one missing note so the measure is full',
    unit: 'items', unitName: 'measure',
    guide: 'Each item is ONE measure in its time signature containing exactly one empty box written [n?] where n is the missing beats (1–4); the measure plus the box must add up to the time signature. Do not write bar lines. "ans" names the note that fits.',
    check: d => d.items.flatMap(it => [C.rhythm(it.r, it.time, { box: true, noBars: true }), (it.r.match(/\[\d\?\]/g) || []).length === 1 ? null : `"${it.r}" needs exactly one [n?] box`]),
    render: (h, d) => `<div class="finish">${h.units('items').map((u, n) => `<div${h.u(u.i)}><b class="qn">${'abcdefghijkl'[n]}</b>${h.pic(`items.${u.i}`, rhythm(u.v.r + ' ||', { time: u.v.time }).svg)}</div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.ans`)))
  });

  const huntKey = s => s.split(' ').map(t => (t === 'qr' ? 'qr@' : t === 'h' ? 'h#' : t === 'e2' ? 'e2_' : t === 'w' ? 'w^' : t)).join(' ');
  S({
    id: '25', g: 25, style: 'Music Hunt', v: 'find and mark', kind: 'closed', does: 'Find symbols in music and mark each kind a different way',
    guide: 'Two lines of rhythm in the time signature; the first line ends with | and the second with ||. Use quarter rests, half notes, eighth pairs, quarter notes and one whole note. The page counts them for the key.',
    check: d => d.lines.map(l => C.rhythm(l, d.time)),
    counts: d => { const all = d.lines.join(' ').split(/\s+/); const n = t => all.filter(x => x === t).length; return [['quarter rests', n('qr')], ['half notes', n('h')], ['eighth-note pairs', n('e2')], ['quarter notes', n('q')]]; },
    render(h, d) {
      return d.lines.map((l, k) => R.mus(h, `lines.${k}`, rhythm(l, { time: k ? null : d.time, top: 10 }))).join('')
        + `<div class="tally4">${this.counts(d).map(([w]) => `<span>${w}: ${h.blank(50)}</span>`).join('')}</div>`;
    },
    key(h, d) { return `<div class="key-mark">${d.lines.map((l, k) => `<div class="mus">${rhythm(huntKey(l), { time: k ? null : d.time, ss: 7, top: 10 }).svg}</div>`).join('')}</div>` + R.klist(this.counts(d).map(([w, n]) => `${w}: ${n}`)); }
  });

  S({
    id: '26a', g: 26, style: 'Fix the Mistakes', v: 'in the music', kind: 'closed', does: 'Find measures with the wrong number of beats',
    unit: 'items', unitName: 'measure',
    guide: 'Each item is one measure (no bar lines). About half must have the right number of beats for the time signature and the rest one beat too many or too few.',
    check: d => d.items.map(it => C.rhythm(it.r, null, { noBars: true })),
    render: (h, d) => `<div class="fixm">${h.units('items').map((u, n) => `<div${h.u(u.i)}><b class="qn">${n + 1}</b>${h.pic(`items.${u.i}`, rhythm(u.v.r + ' ||', { time: d.time, ss: 8 }).svg)}<span>${h.blank(40)} beats</span></div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => { const b = C.beats(u.v.r), per = +d.time.split('/')[0]; return `${b} beats — ${b === per ? 'correct' : 'X (wrong)'}`; }))
  });

  S({
    id: '26b', g: 26, style: 'Fix the Mistakes', v: 'in the facts', kind: 'closed', does: 'Proofread a paragraph and correct the wrong facts',
    guide: 'A short paragraph with exactly as many wrong facts as "fixes"; each fix gives the wrong word(s) exactly as written in the text and the right word(s). Say the number of mistakes in "dir".',
    check: d => d.fixes.map(f => (U.plain(d.text).includes(f.wrong) ? null : `"${f.wrong}" is not in the paragraph`)),
    render: (h, d) => `<p class="proof">${h.t('text')}</p>`,
    key: (h, d) => R.klist(d.fixes.map((_, k) => `${h.s(`fixes.${k}.wrong`)} → ${h.s(`fixes.${k}.right`)}`))
  });

  const diffMarks = (a, b) => {
    const ms = s => s.split('|').map(m => m.replace(/\|/g, '').trim().split(/\s+/).filter(Boolean));
    const A = ms(a), B = ms(b);
    let groups = 0;
    const out = B.map((m, k) => {
      let prev = false;
      return m.map((t, j) => { const diff = !A[k] || A[k][j] !== t; if (diff && !prev) groups++; prev = diff; return diff ? t + '@' : t; }).join(' ');
    });
    return { marked: out.filter(Boolean).join(' | ') + ' ||', groups };
  };
  S({
    id: '27', g: 27, style: 'Spot the Difference', kind: 'closed', does: 'Compare two lines of music and circle what changed',
    guide: 'Line "a" and line "b" are rhythms in the same time signature with the same number of measures, ending ||. "b" copies "a" with a few small changes (usually 3–5). Say the number of differences in "dir".',
    check(d) { const g = diffMarks(d.a.replace(/\|\|/, ''), d.b.replace(/\|\|/, '')).groups; return [C.rhythm(d.a, d.time, { final: true }), C.rhythm(d.b, d.time, { final: true }), U.plain(d.dir).includes(String(g)) ? null : `"dir" must say there are ${g} differences`]; },
    render: (h, d) => `<div class="spot"><b>A</b>${h.pic('a', rhythm(d.a, { time: d.time }).svg)}</div><div class="spot"><b>B</b>${h.pic('b', rhythm(d.b, { time: d.time }).svg)}</div>`,
    key(h, d) { const m = diffMarks(d.a.replace(/\|\|/, ''), d.b.replace(/\|\|/, '')); return `<div class="key-mark"><div class="mus">${rhythm(m.marked, { time: d.time, ss: 7 }).svg}</div></div><p>${m.groups} differences, circled.</p>`; }
  });

  S({
    id: '28a', g: 28, style: 'Continue the Pattern', v: 'rhythm', kind: 'closed', does: 'Draw the next measure of a repeating rhythm',
    unit: 'items', unitName: 'pattern',
    guide: 'Each item shows 3 measures "r" of a clear repeating pattern (separated by |, no final bar) and "next" is the measure that comes next (no bar lines).',
    check: d => d.items.flatMap(it => [C.rhythm(it.r, it.time), C.rhythm(it.next, it.time, { noBars: true })]),
    render: (h, d) => h.units('items').map((u, n) => `<div class="spot"${h.u(u.i)}><b>${n + 1}</b>${h.pic(`items.${u.i}`, rhythm(`${u.v.r} | [${+u.v.time.split('/')[0]}] ||`, { time: u.v.time }).svg)}</div>`).join(''),
    key: (h, d) => h.units('items').map(u => `<div class="mus">${rhythm(u.v.next + ' ||', { time: u.v.time, ss: 7 }).svg}</div>`).join('')
  });

  S({
    id: '28b', g: 28, style: 'Continue the Pattern', v: 'dance moves', needs: ['move'], kind: 'closed', does: 'Draw or name the next move in a pattern; invent a pattern',
    unit: 'items', unitName: 'pattern',
    guide: `Each item is a sequence "seq" of 4–6 dancer poses (from ${Object.keys(D.POSES).join(', ')}) following a clear pattern, and "nextPose" is the pose that comes next. "own" is a pattern of letters like "A A B B" for students to invent (or "" to leave it out).`,
    check: d => d.items.flatMap(it => it.seq.concat(it.nextPose).map(p => (D.POSES[p] ? null : `"${p}" is not a pose`))),
    render(h, d) {
      const us = h.units('items');
      return us.map((u, n) => `<div class="moves"${h.u(u.i)}><b class="qn">${n + 1}</b>${u.v.seq.map((p, j) => `<span>${h.pic(`items.${u.i}.seq.${j}`, D.dancer(p, { w: 64 }))}</span>`).join('')}<span class="empty"></span></div>`).join('')
        + (U.plain(d.own).trim() ? `<div class="moves own"><b class="qn">${us.length + 1}</b>${U.plain(d.own).trim().split(/\s+/).map(l => `<span class="empty"><em>${U.esc(l)}</em></span>`).join('')}</div>` : '');
    },
    key: (h, d) => R.klist(h.units('items').map(u => D.NAMES[u.v.nextPose] || u.v.nextPose).concat(U.plain(d.own).trim() ? ['any pattern that follows ' + U.esc(U.plain(d.own))] : []))
  });

  S({
    id: '29', g: 29, style: 'Melody Shape', v: 'contour', kind: 'closed', does: 'Join the noteheads to see the melody’s shape and match it to a move',
    unit: 'items', unitName: 'melody',
    guide: 'The "legend" gives 4 shapes (each a name and what the melody does), lettered A–D by the page. Each item is a 4–6 note melody "notes" (quarter notes like C4q, from C4 to A5) and "a" is the matching legend letter.',
    check: d => d.items.flatMap(it => [C.notes(it.notes), /^[A-D]$/.test(it.a) ? null : `"${it.a}" must be a letter A–D`]),
    render: (h, d) => `<div class="shapes-key">${d.legend.map((_, k) => `<span><b>${L[k]}</b> ${h.t(`legend.${k}`)}</span>`).join('')}</div>`
      + `<div class="shapes">${h.units('items').map((u, n) => `<div${h.u(u.i)}><b class="qn">${n + 1}</b>${h.pic(`items.${u.i}`, D.staff(u.v.notes, { ss: 8.5, gap: 40 }).svg)}<span>Move: ${h.blank(44)}</span></div>`).join('')}</div>`,
    key: (h, d) => `<div class="shapes">${h.units('items').map((u, n) => `<div><b class="qn">${n + 1}</b>${D.staff(u.v.notes, { ss: 6.5, gap: 32, contour: true }).svg}<span class="key-ink">${u.v.a}</span></div>`).join('')}</div>`
  });

  S({
    id: '30', g: 30, style: 'Trace & Move', v: 'conducting patterns', needs: ['move'], kind: 'closed', does: 'Trace a dotted path with a finger, then a pencil, while the music plays',
    guide: 'The three patterns (2, 3 and 4 beats) are fixed; "labels" names them in that order. "q" is one question about them and "a" its answer.',
    check: d => [d.labels.length === 3 ? null : 'there must be exactly 3 labels'],
    render: (h, d) => `<div class="conduct">${[2, 3, 4].map((n, k) => `<figure>${h.pic(`p${n}`, P.conduct(n, 190))}<figcaption>${h.t(`labels.${k}`)}</figcaption></figure>`).join('')}</div><div class="fixline">${h.t('q')} ${h.blank(160)}</div>`,
    key: (h, d) => `<p>${h.s('a')}</p>`
  });

  /* ================================================================ PART 5 */
  WS.part({ n: 5, title: 'Puzzles & Paths', blurb: 'Picture puzzles that hide a skill inside.' });

  S({
    id: '31', g: 31, style: 'Color by Code', needs: ['crayons'], kind: 'closed', does: 'Color each square by the symbol in it to reveal a picture',
    guide: 'The grid picture (a crown) is fixed. "colors" names the crayon for quarter notes, half notes and whole notes, in that order; "rest" says what to do with rest squares.',
    check: d => [d.colors.length === 3 ? null : 'there must be exactly 3 colors'],
    render: (h, d) => `<div class="ccode"><span>${D.noteIcon('q', { ss: 8 })} quarter note = <b>${h.t('colors.0')}</b></span><span>${D.noteIcon('h', { ss: 8 })} half note = <b>${h.t('colors.1')}</b></span><span>${D.symbol('noteheadWhole', { ss: 9, minH: 40 })} whole note = <b>${h.t('colors.2')}</b></span><span>${D.symbol('restQuarter', { ss: 8, minH: 40 })} rest = <b>${h.t('rest')}</b></span></div>`
      + `<div class="center">${h.pic('grid', P.crown(false))}</div>`,
    key: (h, d) => `<div class="center small">${P.crown(true)}</div><p>A crown.</p>`
  });

  S({
    id: '32', g: 32, style: 'Connect the Dots', kind: 'closed', does: 'Join dots in counting order (1, 1&, 2, 2& …) to draw a picture',
    guide: 'The dot picture (a Christmas tree counted 1, 1&, 2 … 8) is fixed; only the title and directions can change.',
    render: (h, d) => `<div class="center">${h.pic('dots', P.connectDots(false))}</div>`,
    key: (h, d) => `<div class="center small">${P.connectDots(true)}</div><p>The Christmas tree.</p>`
  });

  const MAZE = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [2, 2], [2, 1], [3, 1], [4, 1], [4, 2], [4, 3], [4, 4]];
  S({
    id: '33', g: 33, style: 'Beat Maze', v: 'path puzzle', kind: 'closed', does: 'Find a path by stepping only on squares that follow a rule',
    guide: 'The path shape is fixed. "good" lists exactly 13 single measures (no bar lines) that each add up to "beats"; "bad" lists exactly 12 that do NOT (one beat more or less). Say the rule in "dir".',
    check: d => [d.good.length === 13 ? null : '"good" needs exactly 13 measures', d.bad.length === 12 ? null : '"bad" needs exactly 12 measures',
      ...d.good.map(r => (Math.abs(C.beats(r) - d.beats) < 1e-6 ? C.rhythm(r, null, { noBars: true }) : `"${r}" in good does not have ${d.beats} beats`)),
      ...d.bad.map(r => (Math.abs(C.beats(r) - d.beats) < 1e-6 ? `"${r}" in bad has ${d.beats} beats` : C.rhythm(r, null, { noBars: true })))],
    grid(h, d, key) {
      const on = new Map(MAZE.map((p, i) => [p.join(','), i]));
      let b = 0, out = '';
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const i = on.get(r + ',' + c), s = i != null ? d.good[i] : d.bad[b++];
        out += `<div class="${key && i != null ? 'hit' : ''}">${r === 0 && c === 0 ? '<em class="st">START</em>' : ''}${r === 4 && c === 4 ? '<em class="en">STAGE!</em>' : ''}${s ? D.rhythm(s, { line: false, ss: 5.6, beat: 4.1 * 5.6 }).svg : ''}</div>`;
      }
      return `<div class="maze">${out}</div>`;
    },
    render(h, d) { return h.pic('maze', this.grid(h, d, false)); },
    key(h, d) { return `<div class="small">${this.grid(h, d, true)}</div>`; }
  });
})();
