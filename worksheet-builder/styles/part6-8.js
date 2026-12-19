/* Parts 6–8: Listening · Read & Think · Create & Imagine */
(function () {
  'use strict';
  const D = Draw, P = Pics, U = WS.util, R = WS.R, C = WS.chk, S = WS.style, L = 'ABCDEFGH';
  const table = (head, rows, cls) => `<table class="tbl ${cls || ''}"><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr>${rows.join('')}</table>`;

  /* ================================================================ PART 6 */
  WS.part({ n: 6, title: 'Listening', blurb: 'The teacher plays a recording; students respond on paper while they listen.' });

  S({
    id: '34', g: 34, style: 'Listening Log', needs: ['listen'], kind: 'open', does: 'Circle and check what you hear: tempo, dynamics, instruments, mood',
    guide: 'Name the piece in "kid". "heard" lists 4–6 instruments or sounds to check (mix ones really in the piece with one or two that are not). "feel" lists 5–7 mood words. "sample" describes the piece accurately for the key.',
    render: (h, d) => `<div class="log">
      <div><b>Tempo:</b> ${R.circles(d.tempo.map((_, k) => h.t(`tempo.${k}`)))}</div>
      <div><b>Dynamics:</b> mostly ${R.circles(d.dyn.map((_, k) => h.t(`dyn.${k}`)))}</div>
      <div><b>I heard…</b> ${R.checks(d.heard.map((_, k) => h.t(`heard.${k}`)))}</div>
      <div><b>The music feels…</b> ${R.circles(d.feel.map((_, k) => h.t(`feel.${k}`)))}</div>
      <div><b>One word for this music:</b> ${h.blank(220)}</div></div><div class="drawbox" style="height:1.7in"><span>${h.t('draw')}</span></div>`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '35', g: 35, style: 'Predict, Then Listen', needs: ['listen'], kind: 'open', does: 'Guess before listening, then check the guess after',
    unit: 'rows', unitName: 'question',
    guide: 'Name the piece in "kid". Each row is a question students can answer by listening, with the accurate answer "a" for the key.',
    render: (h, d) => table(d.head.map((_, k) => h.t(`head.${k}`)), h.units('rows').map(u => `<tr${h.u(u.i)}><td>${h.t(`rows.${u.i}.q`)}</td><td></td><td></td><td></td></tr>`), 'predict'),
    key: (h, d) => R.klist(h.units('rows').map(u => h.s(`rows.${u.i}.a`)))
  });

  S({
    id: '36', g: 36, style: 'Compare Two Pieces', needs: ['listen'], kind: 'open', does: 'Fill a chart comparing two pieces of music',
    guide: '"a" and "b" name two contrasting pieces. "rows" are 4–6 things to compare (label + short hint). "sample" accurately compares them for the key.',
    render: (h, d) => table(['', h.t('a'), h.t('b')], d.rows.map((_, k) => `<tr><td><b>${h.t(`rows.${k}.label`)}</b><br><small>${h.t(`rows.${k}.sub`)}</small></td><td></td><td></td></tr>`), 'cmp') + `<div class="fixline">${h.t('after')}</div>${h.lines(2)}`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '37', g: 37, style: 'Graph the Music', v: 'line graph of loudness', needs: ['listen'], kind: 'open', does: 'Draw a line that rises and falls with the loudness while listening',
    guide: 'Name the piece in "dir". The graph is fixed. "qs" are 2 questions about the graph; "sample" says what most graphs will show for that piece.',
    render: (h, d) => `<div class="center">${h.pic('graph', P.loudnessGrid())}</div>` + `<ol class="qs roomy">${d.qs.map((_, k) => `<li>${h.t(`qs.${k}`)}</li>`).join('')}</ol>`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '38', g: 38, style: 'Mood & Picture Response', needs: ['listen', 'crayons'], kind: 'creative', does: 'Choose feeling words, draw, and explain with a sentence frame',
    guide: 'Name the piece in "kid". "words" are 10–12 feeling words; "frame" is a sentence frame with ___ blanks.',
    render: (h, d) => `<div>${R.circles(d.words.map((_, k) => h.t(`words.${k}`)))}</div><div class="drawbox" style="height:1.8in"></div><p class="frame">${h.t('frame')}</p>${h.lines(1)}`
  });

  /* ================================================================ PART 7 */
  WS.part({ n: 7, title: 'Read & Think', blurb: 'Reading, reasoning and organizing ideas — the cross-curricular page.' });

  /* the passage prints once per worksheet: later activities that use the same one point back to it */
  function passage(h, d) {
    const o = h.passageOwner(d.paras), owner = o && o.uid !== h.item.uid ? o : null;
    if (owner) {
      const n = h.mode === 'browse' ? owner.sid : WS.debug.state().items.indexOf(owner) + 1;
      return `<p class="see">Use the reading passage in activity <b>${n}</b>.</p>`;
    }
    return `<div class="passage">${d.paras.map((_, k) => `<p><b class="pn">${k + 1}</b>${h.t(`paras.${k}`)}</p>`).join('')}</div>`;
  }
  const passageGuide = 'The passage is 3–5 short paragraphs (8–10 year old reading level) with accurate facts only. Questions must be answerable from the passage.';

  S({
    id: '39a', g: 39, style: 'Reading Passage', v: 'questions about the text', kind: 'closed', does: 'Read a short passage and answer questions about it', passage: true,
    unit: 'questions', unitName: 'question',
    guide: passageGuide + ' "lines" is 0 for a short blank after the question or 1–2 for writing lines; "a" is the answer.',
    render: (h, d) => passage(h, d) + R.qs(h, 'questions', u => h.t(`questions.${u.i}.q`) + (u.v.lines ? h.lines(u.v.lines) : ' ' + h.blank(200))),
    key: (h, d) => R.klist(h.units('questions').map(u => h.s(`questions.${u.i}.a`)))
  });

  S({
    id: '39b', g: 39, style: 'Reading Passage', v: 'find the evidence', kind: 'closed', does: 'Mark the exact sentence in the text that proves an answer', passage: true,
    unit: 'questions', unitName: 'task',
    guide: passageGuide + ' Each task asks students to underline, box or circle the exact words that prove something; "a" quotes the words from the passage.',
    render: (h, d) => passage(h, d) + R.qs(h, 'questions', u => h.t(`questions.${u.i}.q`), 'roomy'),
    key: (h, d) => R.klist(h.units('questions').map(u => h.s(`questions.${u.i}.a`)))
  });

  S({
    id: '39c', g: 39, style: 'Reading Passage', v: 'word meaning in context', kind: 'closed', does: 'Use the sentence around a word to work out what it means', passage: true,
    unit: 'questions', unitName: 'word',
    guide: passageGuide + ' Each question names a word from the passage and gives 4 choices; "answer" is the 0-based index of the meaning it has in the passage.',
    check: d => d.questions.map((q, i) => C.idx(q.answer, q.choices.length, `question ${i + 1}'s answer`)),
    render: (h, d) => passage(h, d) + R.qs(h, 'questions', u => `${h.t(`questions.${u.i}.q`)}${R.abc(h, `questions.${u.i}.choices`, u.v.choices.length)}`, 'two'),
    key: (h, d) => R.klist(h.units('questions').map(u => `${L[u.v.answer]} ${h.s(`questions.${u.i}.choices.${u.v.answer}`)}`))
  });

  S({
    id: '40', g: 40, style: 'Timeline', kind: 'closed', does: 'Put dated events in order on a timeline',
    guide: '4–6 accurate events, each with "year" (a number as text, or "Today" for the last) and a short event. List them in any order; the page mixes them and the key sorts them.',
    sorted: d => d.facts.map((f, k) => ({ f, k })).sort((a, b) => (parseInt(a.f.year, 10) || 1e9) - (parseInt(b.f.year, 10) || 1e9)),
    render: (h, d) => `<div class="factbox">${d.facts.map((_, k) => `<span>${h.t(`facts.${k}.year`)} — ${h.t(`facts.${k}.s`)}</span>`).join('')}</div>`
      + `<div class="timeline" style="grid-template-columns:repeat(${d.facts.length},1fr)">${d.facts.map(() => `<div><i></i><div class="tbox"><span class="yr">Year: ____</span>${h.lines(2)}</div></div>`).join('')}<em class="l">${h.t('lo')}</em><em class="r">${h.t('hi')}</em></div>`,
    key(h, d) { return R.klist(this.sorted(d).map(x => `${h.s(`facts.${x.k}.year`)} — ${h.s(`facts.${x.k}.s`)}`)); }
  });

  S({
    id: '41', g: 41, style: 'Fact or Opinion', kind: 'closed', does: 'Decide whether each sentence can be proven (fact) or is what someone thinks (opinion)',
    unit: 'items', unitName: 'sentence',
    guide: 'Mix facts (accurate and checkable) and opinions; "fact" is true for facts and false for opinions.',
    render: (h, d) => R.qs(h, 'items', u => R.tf('F', 'O') + h.t(`items.${u.i}.s`), 'tfl') + d.own.map((_, k) => `<div class="fixline">${h.t(`own.${k}`)}</div>`).join(''),
    key: (h, d) => R.klist(h.units('items').map(u => (u.v.fact ? 'F' : 'O')))
  });

  S({
    id: '42', g: 42, style: 'Because… So…', v: 'cause and effect', kind: 'open', does: 'Finish sentences that link a cause to its effect',
    unit: 'items', unitName: 'sentence',
    guide: 'Each sentence gives a cause or effect and ends with "<b>so</b> ___" or "<b>because</b> ___"; "a" is a sample ending.',
    render: (h, d) => R.qs(h, 'items', u => h.t(`items.${u.i}.s`), 'roomy'),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  S({
    id: '43', g: 43, style: 'Picture Study', v: 'See · Think · Wonder', kind: 'open', does: 'Look closely at a picture and write what you see, think and wonder',
    guide: 'The picture (a ballet on stage with the orchestra pit and audience) is fixed. "cols" are 3 headings with short hints.',
    render: (h, d) => `<div class="center">${h.pic('scene', P.stageScene())}</div><div class="stw">${d.cols.map((_, k) => `<div><h4>${h.t(`cols.${k}.h`)}</h4><small>${h.t(`cols.${k}.sub`)}</small>${h.lines(3)}</div>`).join('')}</div>`
  });

  S({
    id: '44', g: 44, style: 'Music Math', v: 'word problems', kind: 'closed', does: 'Solve short word problems set in the music lesson',
    unit: 'items', unitName: 'problem',
    guide: 'Grade 3–4 math (addition, subtraction, simple multiplication) with numbers in <b>bold</b>. "a" is the answer with its unit.',
    render: (h, d) => `<div class="wp">${h.units('items').map((u, n) => `<div${h.u(u.i)}><p><b class="qn">${n + 1}</b>${h.t(`items.${u.i}.s`)}</p><div class="work"></div><div class="ans">Answer: ${h.blank(90)}</div></div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  S({
    id: '45a', g: 45, style: 'Vocabulary Builder', v: 'Frayer model', kind: 'open', does: 'Define a word, list facts, examples and non-examples',
    guide: '"word" is one vocabulary word (short). "boxes" are the 4 headings with hints. "sample" gives model answers for the key.',
    render: (h, d) => `<div class="frayer">${d.boxes.map((_, k) => `<div><h4>${h.t(`boxes.${k}.h`)}</h4><small>${h.t(`boxes.${k}.sub`)}</small></div>`).join('')}<b class="word">${h.t('word')}</b></div>`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '45b', g: 45, style: 'Vocabulary Builder', v: 'picture dictionary', needs: ['crayons'], kind: 'open', does: 'Write what a word means and draw it',
    unit: 'items', unitName: 'word',
    guide: 'Each item is a word "w" students can draw, with its meaning "a" for the key.',
    render: (h, d) => `<div class="pdict">${h.units('items').map(u => `<div${h.u(u.i)}><h4>${h.t(`items.${u.i}.w`)}</h4><div class="fixline">means: ${h.blank(190)}</div><div class="dbox"></div></div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => `${h.s(`items.${u.i}.w`)}: ${h.s(`items.${u.i}.a`)}`))
  });

  S({
    id: '46a', g: 46, style: 'Graphic Organizer', v: 'concept web', kind: 'open', does: 'Brainstorm around a big idea, one topic per bubble',
    guide: '"center" is the big idea (one or two words). "spokes" are exactly 6 short sub-topics.',
    check: d => [d.spokes.length === 6 ? null : 'there must be exactly 6 spokes'],
    render(h, d) {
      const n = d.spokes.length, pos = d.spokes.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [320 + Math.cos(a) * 232, 170 + Math.sin(a) * 120]; });
      const lines = pos.map(([x, y]) => `<line x1="320" y1="170" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#888" stroke-width="1.6"/>`).join('');
      return `<div class="webwrap"><svg viewBox="0 0 640 340" width="640" height="340">${lines}</svg>`
        + pos.map(([x, y], i) => `<div class="wbub" style="left:${(x - 82).toFixed(1)}px;top:${(y - 34).toFixed(1)}px"><b>${h.t(`spokes.${i}`)}</b><i></i><i></i></div>`).join('')
        + `<div class="wcenter">${h.t('center')}</div></div>`;
    }
  });

  S({
    id: '46b', g: 46, style: 'Graphic Organizer', v: 'story map', kind: 'open', does: 'Retell a story as characters, setting, beginning, middle and end',
    guide: 'Name the story in "dir". "sample" retells it accurately for the key.',
    render: (h, d) => `<div class="smap"><div class="top">${d.top.map((_, k) => `<div><h4>${h.t(`top.${k}.h`)}</h4><small>${h.t(`top.${k}.sub`)}</small>${h.lines(2)}</div>`).join('')}</div><div class="bme">${d.parts.map((_, k) => `<div><h4>${h.t(`parts.${k}`)}</h4>${h.lines(4)}</div>`).join('<span class="arrow">→</span>')}</div></div>`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '46c', g: 46, style: 'Graphic Organizer', v: 'K-W-L chart', kind: 'open', does: 'Before and after a unit: what I Know, Want to know, Learned',
    guide: 'Three columns with a big letter and a heading.',
    render: (h, d) => `<div class="kwl">${d.cols.map((_, k) => `<div><b class="big">${h.t(`cols.${k}.l`)}</b><h4>${h.t(`cols.${k}.h`)}</h4>${h.lines(5)}</div>`).join('')}</div>`
  });

  /* ================================================================ PART 8 */
  WS.part({ n: 8, title: 'Create & Imagine', blurb: 'Open-ended making: composing, choreographing, designing and writing.' });

  S({
    id: '47a', g: 47, style: 'Compose', v: 'a rhythm', kind: 'creative', does: 'Write your own rhythm from a rhythm bank, then perform it',
    guide: '"measures" is 2–8. "bank" lists 3–5 rhythm choices (t is one of q, e2, h, dh, w, qr; l is its syllable and beats). "checks" are 2–3 self-check sentences.',
    check: d => [d.measures >= 1 && d.measures <= 8 ? null : 'measures must be 1–8', ...d.bank.map(b => (D.BEATS[b.t] != null && b.t !== 's' ? null : `"${b.t}" is not a rhythm token`))],
    render(h, d) {
      const per = +d.time.split('/')[0];
      const src = Array.from({ length: d.measures }, () => `[${per}]`).join(' | ') + ' ||';
      const r = D.rhythm(src, { time: d.time, ss: 9, beat: 40, bottom: 18, overlay: inf => inf.items.filter(i => i.t === 'box').map(b => Array.from({ length: per }, (_, k) => `<circle cx="${b.x0 + 20 + k * 40}" cy="${inf.lineY + 30}" r="2.6" fill="#999"/>`).join('')).join('') });
      return `<div class="rbank"><b>Rhythm bank</b>${d.bank.map((b, k) => `<span>${D.noteIcon(b.t, { ss: 8 })}<small>${h.t(`bank.${k}.l`)}</small></span>`).join('')}</div>`
        + R.mus(h, 'staff', r) + R.checks(d.checks.map((_, k) => h.t(`checks.${k}`)), 'row');
    }
  });

  S({
    id: '47b', g: 47, style: 'Compose', v: 'a melody', needs: ['listen'], kind: 'creative', does: 'Choose pitches for a given rhythm from a short note set',
    guide: '"r" is the given rhythm (2–4 measures ending ||). Say in "dir" which notes to use and which note to end on.',
    check: d => [C.rhythm(d.r, d.time, { final: true })],
    render: (h, d) => R.mus(h, 'rhythm', D.rhythm(d.r, { time: d.time, ss: 9, counts: 'blank' })) + R.mus(h, 'staff', D.staff([], { time: d.time, ss: 9, width: 690 }))
  });

  S({
    id: '47c', g: 47, style: 'Compose', v: 'a picture score', needs: ['move', 'partner'], kind: 'creative', does: 'Invent symbols for sounds or moves, then write a score a partner can perform',
    guide: '"moves" are 3–5 moves or sounds to invent symbols for; "beats" is the length of the score (4–12).',
    render: (h, d) => `<div class="gsym" style="grid-template-columns:repeat(${d.moves.length},1fr)">${d.moves.map((_, k) => `<div><b>${h.t(`moves.${k}`)}</b><span class="sbox"></span></div>`).join('')}</div><div class="gscore" style="grid-template-columns:repeat(${Math.min(12, Math.max(4, d.beats))},1fr)">${Array.from({ length: Math.min(12, Math.max(4, d.beats)) }, (_, n) => `<div><small>${n + 1}</small></div>`).join('')}</div>`
  });

  S({
    id: '48', g: 48, style: 'Choreography Planner', needs: ['move'], kind: 'creative', does: 'Plan a dance on an 8-count grid, then perform it',
    guide: '"bank" lists 6–10 moves students may use; "rows" labels each row of 8 counts (1–3 rows).',
    render: (h, d) => R.bank(d.bank.map((_, k) => h.t(`bank.${k}`)), 'Move bank') + d.rows.map((_, r) => `<div class="eight"><b>${h.t(`rows.${r}`)}</b>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<div><small>${n}</small></div>`).join('')}</div>`).join('')
  });

  S({
    id: '49', g: 49, style: 'Character Sounds', v: 'pick an instrument', kind: 'creative', does: 'Choose an instrument and a style for each character and explain why',
    unit: 'chars', unitName: 'character',
    guide: '"chars" are 3–6 characters from the story; "head" are the 4 column headings.',
    render: (h, d) => table(d.head.map((_, k) => h.t(`head.${k}`)), h.units('chars').map(u => `<tr${h.u(u.i)}><td><b>${h.t(`chars.${u.i}`)}</b></td><td></td><td></td><td></td></tr>`))
  });

  S({
    id: '50', g: 50, style: 'Draw & Explain', needs: ['crayons'], kind: 'creative', does: 'Design something, then explain the choices in writing',
    guide: '"p1" starts the explanation (with a ___ blank); "pairs" are two either/or choices to circle; "p3" is the "because" line.',
    render: (h, d) => `<div class="costume"><div class="ghost">${h.pic('figure', D.dancer('first', { w: 200, ghost: true, floor: false }))}</div><div><p>${h.t('p1')}</p><p>The music would be ${d.pairs.map((p, k) => R.circles(p.map((_, j) => h.t(`pairs.${k}.${j}`)))).join(' and ')}</p><p>${h.t('p3')}</p>${h.lines(3)}</div></div>`
  });

  S({
    id: '51', g: 51, style: 'Comic Strip', needs: ['crayons'], kind: 'creative', does: 'Tell a story in drawn panels',
    guide: '"panels" is 3–6.',
    render: (h, d) => `<div class="comic">${Array.from({ length: Math.min(6, Math.max(2, d.panels)) }, (_, n) => `<div><small>${n + 1}</small></div>`).join('')}</div>`
  });

  S({
    id: '52', g: 52, style: 'Creative Writing', v: 'plan, then write', kind: 'creative', does: 'Fill a short planner, then write a story',
    guide: '"plan" are 3–4 planning headings; "lines" is how many writing lines (5–12).',
    render: (h, d) => `<div class="plan" style="grid-template-columns:repeat(${d.plan.length},1fr)">${d.plan.map((_, k) => `<div><h4>${h.t(`plan.${k}`)}</h4><span class="ln"></span></div>`).join('')}</div>` + h.lines(d.lines)
  });

  S({
    id: '53', g: 53, style: 'Letter or Postcard', kind: 'creative', does: 'Write to a real person (or character) in a real-world format',
    guide: '"greeting" opens the message; "to" is a 3-line address for the person or character.',
    render: (h, d) => `<div class="postcard"><div class="msgside"><p>${h.t('greeting')}</p>${h.lines(5)}<p class="sign">${h.t('from')} ${h.blank(150)}</p></div><div class="addr"><div class="stamp">draw a stamp</div><div class="to">${d.to.map((_, k) => `<span>${h.t(`to.${k}`)}</span>`).join('')}</div></div></div>`
  });

  S({
    id: '54', g: 54, style: 'Fill-in Template', v: 'a real-world document', kind: 'creative', does: 'Fill in a real-world format (here: a show program)',
    guide: '"fields" are 4–7 labels to fill in; "ticket" is 3 short ticket lines.',
    render: (h, d) => `<div class="program"><div class="pcover"><small>${h.t('cover')}</small>${h.blank(260)}<small>title</small><div class="pdraw"></div></div><div class="pinside">`
      + d.fields.map((_, k) => `<p><b>${h.t(`fields.${k}`)}</b> ${h.blank(200)}</p>`).join('')
      + `<div class="ticket">${d.ticket.map((_, k) => `<span>${k ? '' : '<b>'}${h.t(`ticket.${k}`)}${k ? '' : '</b>'}</span>`).join('')}</div></div></div>`
  });
})();
