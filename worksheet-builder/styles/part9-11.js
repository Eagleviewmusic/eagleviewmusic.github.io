/* Parts 9–11: Opinion & Discussion · Cut, Fold & Play · Reflect */
(function () {
  'use strict';
  const D = Draw, P = Pics, Z = Puzzles, U = WS.util, R = WS.R, C = WS.chk, S = WS.style;
  const table = (head, rows, cls) => `<table class="tbl ${cls || ''}"><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr>${rows.join('')}</table>`;

  /* ================================================================ PART 9 */
  WS.part({ n: 9, title: 'Opinion & Discussion', blurb: 'No wrong answers — students take a side and give a reason.' });

  S({
    id: '55', g: 55, style: 'Would You Rather?', kind: 'open', does: 'Pick between two choices and give a reason with a sentence frame',
    unit: 'items', unitName: 'question',
    guide: 'Each item is two short choices "a" and "b" (key word in <b>bold</b>). "frame" is the sentence frame with ___ blanks.',
    render: (h, d) => R.qs(h, 'items', u => `<span class="wyr"><span>${h.t(`items.${u.i}.a`)}</span><em>or</em><span>${h.t(`items.${u.i}.b`)}</span></span><p class="frame">${h.s('frame')}</p>`)
      + h.edonly(`sentence frame — <span class="chipx">${h.t('frame')}</span>`)
  });

  S({
    id: '56', g: 56, style: 'Agree or Disagree?', v: 'opinion scale', kind: 'open', does: 'Mark a point on an agree–disagree line, then explain one choice',
    unit: 'items', unitName: 'statement',
    guide: '"items" are statements people could reasonably disagree about. "scale" is 5 labels from disagree to agree.',
    check: d => [d.scale.length === 5 ? null : 'the scale needs 5 labels'],
    render: (h, d) => R.qs(h, 'items', u => `${h.t(`items.${u.i}`)}<div class="agree">${d.scale.map((_, k) => `<span><i></i>${h.t(`scale.${k}`)}</span>`).join('')}</div>`) + `<div class="fixline">${h.t('after')}</div>${h.lines(2)}`
  });

  S({
    id: '57', g: 57, style: 'Ranking', kind: 'open', does: 'Put choices in order of preference and justify the top choice',
    unit: 'items', unitName: 'choice',
    guide: '3–6 choices, each a short name "job" and a short description "d".',
    render: (h, d) => `<div class="rank">${h.units('items').map(u => `<div${h.u(u.i)}><i class="sq"></i><b>${h.t(`items.${u.i}.job`)}</b><small>${h.t(`items.${u.i}.d`)}</small></div>`).join('')}</div><div class="fixline">${h.t('after')}</div>${h.lines(2)}`
  });

  S({
    id: '58', g: 58, style: 'Partner Interview', needs: ['partner'], kind: 'open', does: 'Ask a classmate questions and record the answers',
    unit: 'items', unitName: 'question',
    guide: '3–5 questions to ask a partner, including at most one that asks them to do something.',
    render: (h, d) => `<div class="fixline">${h.t('name')}</div>` + table(d.head.map((_, k) => h.t(`head.${k}`)), h.units('items').map(u => `<tr${h.u(u.i)}><td>${h.t(`items.${u.i}`)}</td><td></td></tr>`), 'interview')
  });

  /* ================================================================ PART 10 */
  WS.part({ n: 10, title: 'Cut, Fold & Play', blurb: 'Hands-on pages: manipulatives, folding, and games.' });

  S({
    id: '59', g: 59, style: 'Cut & Glue', needs: ['scissors'], kind: 'closed', does: 'Cut out cards and glue them into place to complete a task',
    guide: '"cards" are rhythm cards (q, e2, h, dh, qr), and together they must add up to exactly "measures" × the beats in "time".',
    check: d => { const per = +d.time.split('/')[0], sum = d.cards.reduce((a, t) => a + (D.BEATS[t] || 0), 0); return [Math.abs(sum - per * d.measures) < 1e-6 ? null : `the cards add up to ${sum} beats but ${d.measures} measures of ${d.time} need ${per * d.measures}`, ...d.cards.map(t => (['q', 'e2', 'h', 'dh', 'qr'].includes(t) ? null : `"${t}" is not a card`))]; },
    render(h, d) {
      const unit = 0.82;
      return `<div class="gluem">${Array.from({ length: d.measures }, (_, n) => `<div><small>measure ${n + 1}</small><span>${U.esc(d.time)}</span></div>`).join('')}</div>`
        + `<div class="cutline">✂ ${'- '.repeat(70)}</div>`
        + `<div class="cards2">${d.cards.map((t, k) => `<div class="cutcard" style="width:${(unit * Math.max(1, D.BEATS[t])).toFixed(2)}in">${h.pic(`cards.${k}`, D.noteIcon(t, { ss: 9 }))}</div>`).join('')}</div>`;
    },
    key: (h, d) => `<p>Any arrangement with ${d.time.split('/')[0]} beats in each measure works (the cards add up to ${d.cards.reduce((a, t) => a + D.BEATS[t], 0)} beats).</p>`
  });

  S({
    id: '60', g: 60, style: 'Fold-Over Flash Cards', needs: ['scissors'], kind: 'closed', does: 'Cut out cards, fold them, quiz yourself or a partner',
    unit: 'items', unitName: 'card',
    guide: `Each card has a word "w", its meaning "m", and a dancer "pose" to draw on the front (one of ${Object.keys(D.POSES).join(', ')}; use "stand" when no pose fits).`,
    check: d => d.items.map(it => (D.POSES[it.pose] ? null : `"${it.pose}" is not a pose`)),
    render: (h, d) => `<div class="flash">${h.units('items').map(u => `<div${h.u(u.i)}><div class="front">${h.pic(`items.${u.i}.pose`, D.dancer(u.v.pose, { w: 58 }))}<b>${h.t(`items.${u.i}.w`)}</b></div><div class="back">${h.t(`items.${u.i}.m`)}</div></div>`).join('')}</div>`
  });

  S({
    id: '61', g: 61, style: 'Fortune Teller', v: 'fold and play', needs: ['scissors', 'move'], kind: 'open', does: 'Cut and fold a paper game whose flaps hide questions and tasks', live: true,
    guide: '"corners" are 4 short words (to spell while playing). "fortunes" are exactly 8 very short tasks or questions (under 28 characters each); write | where the line should break.',
    check: d => [d.corners.length === 4 ? null : 'there must be 4 corner words', d.fortunes.length === 8 ? null : 'there must be 8 fortunes'],
    render: (h, d) => `<div class="center">${h.pic('teller', P.fortuneTeller(d.corners.map(c => U.esc(U.plain(c))), d.fortunes.map(f => U.plain(f).split('|').map(x => U.esc(x.trim())))))}</div>`
      + h.edonly(`corner words — ${d.corners.map((_, k) => `<span class="chipx">${h.t(`corners.${k}`)}</span>`).join('')}<br>fortunes (| breaks the line) — ${d.fortunes.map((_, k) => `<span class="chipx">${h.t(`fortunes.${k}`)}</span>`).join('')}`)
  });

  S({
    id: '62', g: 62, style: 'Bingo', kind: 'closed', does: 'Teacher reads clues; students cover the matching word',
    guide: 'Exactly 24 words (short), each with a clue the teacher reads aloud. "header" is a 5-letter word across the top.',
    check: d => [d.words.length === 24 ? null : 'there must be exactly 24 words'],
    render(h, d) {
      const cells = h.shuffle(d.words.map((_, k) => k), 'card').map(k => h.t(`words.${k}.w`));
      cells.splice(12, 0, '<b>FREE</b><br>🩰');
      const head = [...U.plain(d.header).toUpperCase().padEnd(5).slice(0, 5)];
      return `<table class="bingo"><tr>${head.map(l => `<th>${U.esc(l)}</th>`).join('')}</tr>${[0, 1, 2, 3, 4].map(r => `<tr>${cells.slice(r * 5, r * 5 + 5).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`
        + h.edonly(`caller’s clues — ${d.words.map((_, k) => `<span class="chipx">${h.s(`words.${k}.w`)}: ${h.t(`words.${k}.clue`)}</span>`).join('')}`);
    },
    key: (h, d) => `<p><b>Caller’s clues:</b> ${d.words.map((_, k) => `${h.s(`words.${k}.w`)} — ${h.s(`words.${k}.clue`)}`).join(' · ')}</p>`
  });

  S({
    id: '63', g: 63, style: 'Board Game', needs: ['dice', 'move'], kind: 'open', does: 'Roll and move; each space is a quick music task',
    guide: 'Exactly 20 spaces: the first is START and the last is FINISH (with a fun name); the others are quick tasks, questions, or "go back 2 / jump ahead 2" surprises. Keep each under 40 characters.',
    check: d => [d.spaces.length === 20 ? null : 'there must be exactly 20 spaces'],
    render: (h, d) => `<div class="board">${d.spaces.map((_, i) => { const row = Math.floor(i / 5), col = row % 2 ? 4 - (i % 5) : i % 5; return `<div style="grid-row:${row + 1};grid-column:${col + 1}" class="${i === 0 || i === d.spaces.length - 1 ? 'end' : ''}"><small>${i + 1}</small>${h.t(`spaces.${i}`)}</div>`; }).join('')}</div>`
  });

  S({
    id: '64', g: 64, style: 'Class Survey & Graph', kind: 'closed', does: 'Collect class votes with tally marks, then draw a bar graph and read it',
    guide: '"q" is the survey question; "cats" are 3–6 short answer choices; "max" is the top of the graph (10–30); "qs" are 2 questions about the graph.',
    check: d => [C.count(d.cats, 2, 6, 'cats')],
    render: (h, d) => `<p class="surveyq"><b>Survey question:</b> ${h.t('q')}</p>` + table(['Choice', 'Tally', 'Total'], d.cats.map((_, k) => `<tr><td><b>${h.t(`cats.${k}`)}</b></td><td></td><td></td></tr>`))
      + `<div class="center">${h.pic('graph', P.barGrid(d.cats.map(c => U.esc(U.plain(c))), Math.min(30, Math.max(5, d.max))))}</div><ol class="qs roomy">${d.qs.map((_, k) => `<li>${h.t(`qs.${k}`)}</li>`).join('')}</ol>`,
    key: () => '<p>Answers depend on the class votes; check that the bars match the totals.</p>'
  });

  /* ================================================================ PART 11 */
  WS.part({ n: 11, title: 'Reflect', blurb: 'Students check their own learning at the end.' });

  S({
    id: '65', g: 65, style: '“I Can” Self-Check', v: 'rating scale', kind: 'open', does: 'Rate your own confidence on each learning goal',
    unit: 'items', unitName: 'goal',
    guide: '"items" are 3–6 "I can…" learning goals; "head" labels the three faces.',
    render: (h, d) => `<table class="selfcheck"><tr><th></th>${d.head.map((_, k) => `<th>${h.t(`head.${k}`)}</th>`).join('')}</tr>${h.units('items').map(u => `<tr${h.u(u.i)}><td>${h.t(`items.${u.i}`)}</td><td>${D.face('happy')}</td><td>${D.face('ok')}</td><td>${D.face('unsure')}</td></tr>`).join('')}</table>`
  });

  S({
    id: '66', g: 66, style: 'Exit Ticket', v: '3-2-1', kind: 'open', does: 'Quick end-of-lesson summary: 3 learned, 2 words, 1 question',
    guide: '"rows" count down (e.g. 3, 2, 1); each has a prompt "s" and writing "lines" (1–3).',
    render: (h, d) => `<div class="exit"><div class="tix">🎟️ <b>${h.t('ticket')}</b></div>${d.rows.map((r, k) => `<div><b class="big">${r.n}</b> ${h.t(`rows.${k}.s`)}${h.lines(r.lines)}</div>`).join('')}</div>`
  });
})();
