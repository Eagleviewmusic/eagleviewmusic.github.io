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
    data: {
      kid: 'Listen: Dance of the Sugar Plum Fairy', dir: 'Listen carefully. Circle or check what you hear.',
      tempo: ['slow', 'medium', 'fast'], dyn: ['soft', 'loud', 'both'],
      heard: ['celesta (tiny bells)', 'violins being plucked', 'a low, swoopy bass clarinet', 'trumpets', 'big drums'],
      feel: ['mysterious', 'sparkly', 'angry', 'sleepy', 'sneaky', 'bouncy'],
      draw: 'Draw what you imagine while you listen',
      sample: 'Medium-slow and mostly soft. Celesta, plucked strings and the bass clarinet’s low runs; no trumpets or big drums. Mood words vary (mysterious, sparkly, sneaky fit well).'
    },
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
    data: {
      kid: 'Guess, Then Check: Waltz of the Flowers', dir: 'Before you listen, write your guess. After you listen, write what you heard. Check ✓ if your guess was right.',
      head: ['Question', 'My guess (before)', 'What I heard (after)', '✓'],
      rows: [
        { q: 'Which instrument plays a long, sweeping solo near the beginning?', a: 'the harp' }, { q: 'Will it be fast, medium, or slow?', a: 'medium (a waltz tempo)' },
        { q: 'How many beats are in each measure?', a: '3' }, { q: 'Which family plays the first big waltz tune: strings, woodwinds, or brass?', a: 'brass — the French horns' },
        { q: 'Will the very end be loud or soft?', a: 'loud' }
      ]
    },
    render: (h, d) => table(d.head.map((_, k) => h.t(`head.${k}`)), h.units('rows').map(u => `<tr${h.u(u.i)}><td>${h.t(`rows.${u.i}.q`)}</td><td></td><td></td><td></td></tr>`), 'predict'),
    key: (h, d) => R.klist(h.units('rows').map(u => h.s(`rows.${u.i}.a`)))
  });

  S({
    id: '36', g: 36, style: 'Compare Two Pieces', needs: ['listen'], kind: 'open', does: 'Fill a chart comparing two pieces of music',
    guide: '"a" and "b" name two contrasting pieces. "rows" are 4–6 things to compare (label + short hint). "sample" accurately compares them for the key.',
    data: {
      kid: 'Trepak vs. Sugar Plum', dir: 'Listen to both dances. Fill in the chart.', a: 'Trepak (Russian Dance)', b: 'Dance of the Sugar Plum Fairy',
      rows: [{ label: 'Tempo', sub: 'fast or slow?' }, { label: 'Dynamics', sub: 'loud or soft?' }, { label: 'Instruments', sub: 'I noticed' }, { label: 'Mood', sub: 'it feels…' }, { label: 'How I would move', sub: '' }],
      after: 'Which did you like better? Why?',
      sample: 'Trepak: very fast and getting faster at the end, loud, full orchestra with tambourine, excited — big jumps and kicks. Sugar Plum: medium-slow, soft, celesta with plucked strings, mysterious or delicate — tiptoes and small, careful steps.'
    },
    render: (h, d) => table(['', h.t('a'), h.t('b')], d.rows.map((_, k) => `<tr><td><b>${h.t(`rows.${k}.label`)}</b><br><small>${h.t(`rows.${k}.sub`)}</small></td><td></td><td></td></tr>`), 'cmp') + `<div class="fixline">${h.t('after')}</div>${h.lines(2)}`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '37', g: 37, style: 'Graph the Music', v: 'line graph of loudness', needs: ['listen'], kind: 'open', does: 'Draw a line that rises and falls with the loudness while listening',
    guide: 'Name the piece in "dir". The graph is fixed. "qs" are 2 questions about the graph; "sample" says what most graphs will show for that piece.',
    data: {
      kid: 'Draw the Loudness', dir: 'Put your pencil on START. As the <b>Waltz of the Flowers</b> plays, move slowly to the right. Go <b>up</b> when the music gets louder and <b>down</b> when it gets softer.',
      qs: ['Where was the music loudest? ______', 'Did you hear a <i>crescendo</i> (getting louder little by little)? Where? ______'],
      sample: 'Graphs will differ. Most show a soft start, a quieter middle, and the loudest part at the very end, with a long crescendo into it.'
    },
    render: (h, d) => `<div class="center">${h.pic('graph', P.loudnessGrid())}</div>` + `<ol class="qs roomy">${d.qs.map((_, k) => `<li>${h.t(`qs.${k}`)}</li>`).join('')}</ol>`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '38', g: 38, style: 'Mood & Picture Response', needs: ['listen', 'crayons'], kind: 'creative', does: 'Choose feeling words, draw, and explain with a sentence frame',
    guide: 'Name the piece in "kid". "words" are 10–12 feeling words; "frame" is a sentence frame with ___ blanks.',
    data: {
      kid: 'How Does It Feel? Coffee (Arabian Dance)', dir: 'Listen. Circle <b>3</b> words that match how the music feels. Draw a picture of the feeling, then finish the sentence.',
      words: ['calm', 'mysterious', 'excited', 'sleepy', 'scary', 'dreamy', 'silly', 'proud', 'bouncy', 'graceful', 'sad', 'sneaky'],
      frame: 'The music made me feel ____ because ________'
    },
    render: (h, d) => `<div>${R.circles(d.words.map((_, k) => h.t(`words.${k}`)))}</div><div class="drawbox" style="height:1.8in"></div><p class="frame">${h.t('frame')}</p>${h.lines(1)}`
  });

  /* ================================================================ PART 7 */
  WS.part({ n: 7, title: 'Read & Think', blurb: 'Reading, reasoning and organizing ideas — the cross-curricular page.' });

  const PASSAGE = {
    title: "Tchaikovsky's Secret Instrument",
    paras: [
      'Pyotr Ilyich Tchaikovsky (say: chy-KOFF-skee) was a composer from Russia. A composer is a person who writes music. Tchaikovsky wrote the music for three famous ballets: <i>Swan Lake</i>, <i>The Sleeping Beauty</i>, and <i>The Nutcracker</i>.',
      'In 1891, while he was working on <i>The Nutcracker</i>, Tchaikovsky visited Paris, France. There he heard a brand-new instrument called the celesta. It looks like a small piano, but inside, little hammers strike metal bars. Its sound is sweet and twinkly, like tiny bells or drops of water.',
      'Tchaikovsky knew right away that the celesta would be perfect for the Sugar Plum Fairy. He had one sent to Russia, and he wanted it kept a secret! He did not want any other composer in Russia to use the celesta before he did.',
      '<i>The Nutcracker</i> was performed for the first time in St. Petersburg, Russia, in December 1892. When the audience heard the celesta, they were amazed. Today, the Dance of the Sugar Plum Fairy is one of the most famous pieces of music in the world.'
    ]
  };
  /* the passage prints once per worksheet: later activities that use the same one point back to it */
  function passage(h, d) {
    const owner = h.mode === 'browse' ? (h.def.id === '39a' ? null : '39a') : (() => { const o = h.passageOwner(d.paras); return o && o.uid !== h.item.uid ? o : null; })();
    if (owner) {
      const n = h.mode === 'browse' ? '39a' : WS.debug.state().items.indexOf(owner) + 1;
      return `<p class="see">Use the reading passage in activity <b>${n}</b>.</p>`;
    }
    return `<div class="passage">${d.paras.map((_, k) => `<p><b class="pn">${k + 1}</b>${h.t(`paras.${k}`)}</p>`).join('')}</div>`;
  }
  const passageGuide = 'The passage is 3–5 short paragraphs (8–10 year old reading level) with accurate facts only. Questions must be answerable from the passage.';

  S({
    id: '39a', g: 39, style: 'Reading Passage', v: 'questions about the text', kind: 'closed', does: 'Read a short passage and answer questions about it', passage: true,
    unit: 'questions', unitName: 'question',
    guide: passageGuide + ' "lines" is 0 for a short blank after the question or 1–2 for writing lines; "a" is the answer.',
    data: Object.assign({ kid: PASSAGE.title, dir: 'Read the passage. Then answer the questions.' }, { paras: PASSAGE.paras }, {
      questions: [
        { q: 'What is a composer?', lines: 1, a: 'A person who writes music.' }, { q: 'Name the three ballets Tchaikovsky wrote music for.', lines: 1, a: 'Swan Lake, The Sleeping Beauty, The Nutcracker' },
        { q: 'In what city did Tchaikovsky first hear the celesta?', lines: 0, a: 'Paris' }, { q: 'How does a celesta make its sound?', lines: 1, a: 'Little hammers strike metal bars.' }
      ]
    }),
    render: (h, d) => passage(h, d) + R.qs(h, 'questions', u => h.t(`questions.${u.i}.q`) + (u.v.lines ? h.lines(u.v.lines) : ' ' + h.blank(200))),
    key: (h, d) => R.klist(h.units('questions').map(u => h.s(`questions.${u.i}.a`)))
  });

  S({
    id: '39b', g: 39, style: 'Reading Passage', v: 'find the evidence', kind: 'closed', does: 'Mark the exact sentence in the text that proves an answer', passage: true,
    unit: 'questions', unitName: 'task',
    guide: passageGuide + ' Each task asks students to underline, box or circle the exact words that prove something; "a" quotes the words from the passage.',
    data: {
      kid: 'Prove It!', dir: 'Use the reading passage. Mark the words that prove each answer.', paras: PASSAGE.paras,
      questions: [
        { q: '<b>Underline</b> the sentence that tells <i>why</i> Tchaikovsky kept the celesta a secret.', a: '¶3: “He did not want any other composer in Russia to use the celesta before he did.”' },
        { q: 'Draw a <b>box</b> around the sentence that tells what the celesta sounds like.', a: '¶2: “Its sound is sweet and twinkly, like tiny bells or drops of water.”' },
        { q: '<b>Circle</b> the year <i>The Nutcracker</i> was first performed.', a: '¶4: 1892' },
        { q: 'Which paragraph tells how the audience felt? Paragraph ___', a: 'Paragraph 4' }
      ]
    },
    render: (h, d) => passage(h, d) + R.qs(h, 'questions', u => h.t(`questions.${u.i}.q`), 'roomy'),
    key: (h, d) => R.klist(h.units('questions').map(u => h.s(`questions.${u.i}.a`)))
  });

  S({
    id: '39c', g: 39, style: 'Reading Passage', v: 'word meaning in context', kind: 'closed', does: 'Use the sentence around a word to work out what it means', passage: true,
    unit: 'questions', unitName: 'word',
    guide: passageGuide + ' Each question names a word from the passage and gives 4 choices; "answer" is the 0-based index of the meaning it has in the passage.',
    data: {
      kid: 'Word Detective', dir: 'Use the sentences around each word to figure out what it means. Circle the best answer.', paras: PASSAGE.paras,
      questions: [
        { q: 'In paragraph 2, little hammers <b>strike</b> metal bars. <i>Strike</i> means…', choices: ['to hit', 'to stop working', 'a bowling score', 'to light a match'], answer: 0 },
        { q: 'In paragraph 4, the audience was <b>amazed</b>. <i>Amazed</i> means…', choices: ['bored', 'very surprised', 'angry', 'sleepy'], answer: 1 }
      ]
    },
    check: d => d.questions.map((q, i) => C.idx(q.answer, q.choices.length, `question ${i + 1}'s answer`)),
    render: (h, d) => passage(h, d) + R.qs(h, 'questions', u => `${h.t(`questions.${u.i}.q`)}${R.abc(h, `questions.${u.i}.choices`, u.v.choices.length)}`, 'two'),
    key: (h, d) => R.klist(h.units('questions').map(u => `${L[u.v.answer]} ${h.s(`questions.${u.i}.choices.${u.v.answer}`)}`))
  });

  S({
    id: '40', g: 40, style: 'Timeline', kind: 'closed', does: 'Put dated events in order on a timeline',
    guide: '4–6 accurate events, each with "year" (a number as text, or "Today" for the last) and a short event. List them in any order; the page mixes them and the key sorts them.',
    data: {
      kid: 'Tchaikovsky Timeline', dir: 'Put the events in order, from long ago to now. Write the year and the event in each box.',
      facts: [
        { year: '1892', s: '<i>The Nutcracker</i> is performed for the first time' }, { year: '1840', s: 'Tchaikovsky is born in Russia' },
        { year: '1891', s: 'Tchaikovsky hears the celesta in Paris' }, { year: '1877', s: '<i>Swan Lake</i> is performed for the first time' },
        { year: 'Today', s: 'I hear <i>The Nutcracker</i> in music class!' }, { year: '1890', s: '<i>The Sleeping Beauty</i> is performed for the first time' }
      ], lo: 'long ago', hi: 'now'
    },
    sorted: d => d.facts.map((f, k) => ({ f, k })).sort((a, b) => (parseInt(a.f.year, 10) || 1e9) - (parseInt(b.f.year, 10) || 1e9)),
    render: (h, d) => `<div class="factbox">${d.facts.map((_, k) => `<span>${h.t(`facts.${k}.year`)} — ${h.t(`facts.${k}.s`)}</span>`).join('')}</div>`
      + `<div class="timeline" style="grid-template-columns:repeat(${d.facts.length},1fr)">${d.facts.map(() => `<div><i></i><div class="tbox"><span class="yr">Year: ____</span>${h.lines(2)}</div></div>`).join('')}<em class="l">${h.t('lo')}</em><em class="r">${h.t('hi')}</em></div>`,
    key(h, d) { return R.klist(this.sorted(d).map(x => `${h.s(`facts.${x.k}.year`)} — ${h.s(`facts.${x.k}.s`)}`)); }
  });

  S({
    id: '41', g: 41, style: 'Fact or Opinion', kind: 'closed', does: 'Decide whether each sentence can be proven (fact) or is what someone thinks (opinion)',
    unit: 'items', unitName: 'sentence',
    guide: 'Mix facts (accurate and checkable) and opinions; "fact" is true for facts and false for opinions.',
    data: {
      kid: 'Fact or Opinion?', dir: 'A <b>fact</b> can be proven. An <b>opinion</b> is what someone thinks or feels. Circle F or O.',
      items: [
        { s: '<i>The Nutcracker</i> has music by Tchaikovsky.', fact: true }, { s: 'The Waltz of the Flowers is the prettiest dance in the whole ballet.', fact: false },
        { s: 'A waltz has three beats in each measure.', fact: true }, { s: 'Ballet is more fun than soccer.', fact: false },
        { s: 'Ballet dancers wear special shoes.', fact: true }, { s: 'The celesta has the most beautiful sound of any instrument.', fact: false }
      ],
      own: ['My own fact: ____________', 'My own opinion: ____________']
    },
    render: (h, d) => R.qs(h, 'items', u => R.tf('F', 'O') + h.t(`items.${u.i}.s`), 'tfl') + d.own.map((_, k) => `<div class="fixline">${h.t(`own.${k}`)}</div>`).join(''),
    key: (h, d) => R.klist(h.units('items').map(u => (u.v.fact ? 'F' : 'O')))
  });

  S({
    id: '42', g: 42, style: 'Because… So…', v: 'cause and effect', kind: 'open', does: 'Finish sentences that link a cause to its effect',
    unit: 'items', unitName: 'sentence',
    guide: 'Each sentence gives a cause or effect and ends with "<b>so</b> ___" or "<b>because</b> ___"; "a" is a sample ending.',
    data: {
      kid: 'Why Did It Happen?', dir: 'Finish each sentence.',
      items: [
        { s: 'The Trepak music is very fast, <b>so</b> the dancers ________', a: '…move, jump and kick quickly.' }, { s: "The Mouse King's army attacks, <b>so</b> Clara ________", a: '…throws her slipper at the Mouse King.' },
        { s: 'Dancers count to 8 <b>because</b> ________', a: '…two measures of 4 beats make 8, so their steps fit the music.' }, { s: 'The conductor watches the dancers carefully <b>because</b> ______', a: '…the music has to match what the dancers are doing.' }
      ]
    },
    render: (h, d) => R.qs(h, 'items', u => h.t(`items.${u.i}.s`), 'roomy'),
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  S({
    id: '43', g: 43, style: 'Picture Study', v: 'See · Think · Wonder', kind: 'open', does: 'Look closely at a picture and write what you see, think and wonder',
    guide: 'The picture (a ballet on stage with the orchestra pit and audience) is fixed. "cols" are 3 headings with short hints.',
    data: { kid: 'Look Closely', dir: 'Look at the picture for one whole minute. Then write.', cols: [{ h: 'I see…', sub: 'only what is really there' }, { h: 'I think…', sub: 'what might be happening' }, { h: 'I wonder…', sub: 'a question you have' }] },
    render: (h, d) => `<div class="center">${h.pic('scene', P.stageScene())}</div><div class="stw">${d.cols.map((_, k) => `<div><h4>${h.t(`cols.${k}.h`)}</h4><small>${h.t(`cols.${k}.sub`)}</small>${h.lines(3)}</div>`).join('')}</div>`
  });

  S({
    id: '44', g: 44, style: 'Music Math', v: 'word problems', kind: 'closed', does: 'Solve short word problems set in the music lesson',
    unit: 'items', unitName: 'problem',
    guide: 'Grade 3–4 math (addition, subtraction, simple multiplication) with numbers in <b>bold</b>. "a" is the answer with its unit.',
    data: {
      kid: 'Ballet Math', dir: 'Solve each problem. Show your thinking in the box.',
      items: [
        { s: 'A dancer does <b>2 pliés</b> in every measure. The music has <b>8 measures</b>. How many pliés does the dancer do?', a: '16 pliés' },
        { s: 'A waltz has <b>3 beats</b> in each measure. How many beats are in <b>4 measures</b>?', a: '12 beats' },
        { s: 'Clara’s dance is <b>4 sets of 8 counts</b>. How many counts is that in all?', a: '32 counts' },
        { s: 'An orchestra has <b>12 violins</b> and <b>8 cellos</b>. How many more violins than cellos are there?', a: '4 more violins' }
      ]
    },
    render: (h, d) => `<div class="wp">${h.units('items').map((u, n) => `<div${h.u(u.i)}><p><b class="qn">${n + 1}</b>${h.t(`items.${u.i}.s`)}</p><div class="work"></div><div class="ans">Answer: ${h.blank(90)}</div></div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => h.s(`items.${u.i}.a`)))
  });

  S({
    id: '45a', g: 45, style: 'Vocabulary Builder', v: 'Frayer model', kind: 'open', does: 'Define a word, list facts, examples and non-examples',
    guide: '"word" is one vocabulary word (short). "boxes" are the 4 headings with hints. "sample" gives model answers for the key.',
    data: {
      kid: 'All About TEMPO', dir: 'Fill in each part of the chart about the word in the middle.', word: 'TEMPO',
      boxes: [{ h: 'What it means', sub: '' }, { h: 'Facts about it', sub: '' }, { h: 'Examples', sub: 'words or songs that show it' }, { h: 'Non-examples', sub: 'things that are NOT it' }],
      sample: 'Means: how fast or slow the music goes. Examples: allegro, adagio, presto, a fast Trepak, a slow lullaby. Non-examples: forte, piano, a violin, a tutu.'
    },
    render: (h, d) => `<div class="frayer">${d.boxes.map((_, k) => `<div><h4>${h.t(`boxes.${k}.h`)}</h4><small>${h.t(`boxes.${k}.sub`)}</small></div>`).join('')}<b class="word">${h.t('word')}</b></div>`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '45b', g: 45, style: 'Vocabulary Builder', v: 'picture dictionary', needs: ['crayons'], kind: 'open', does: 'Write what a word means and draw it',
    unit: 'items', unitName: 'word',
    guide: 'Each item is a word "w" students can draw, with its meaning "a" for the key.',
    data: {
      kid: 'Draw the Words', dir: 'Write what each word means. Then draw a picture that shows it.',
      items: [{ w: 'crescendo', a: 'getting louder little by little' }, { w: 'pas de deux', a: 'a dance for two' }, { w: 'pirouette', a: 'a spin on one foot' }, { w: 'conductor', a: 'the leader of the orchestra' }]
    },
    render: (h, d) => `<div class="pdict">${h.units('items').map(u => `<div${h.u(u.i)}><h4>${h.t(`items.${u.i}.w`)}</h4><div class="fixline">means: ${h.blank(190)}</div><div class="dbox"></div></div>`).join('')}</div>`,
    key: (h, d) => R.klist(h.units('items').map(u => `${h.s(`items.${u.i}.w`)}: ${h.s(`items.${u.i}.a`)}`))
  });

  S({
    id: '46a', g: 46, style: 'Graphic Organizer', v: 'concept web', kind: 'open', does: 'Brainstorm around a big idea, one topic per bubble',
    guide: '"center" is the big idea (one or two words). "spokes" are exactly 6 short sub-topics.',
    data: { kid: 'Ballet Brain Web', dir: 'Write at least one idea in each bubble.', center: 'BALLET', spokes: ['Music', 'Steps', 'Costumes', 'Instruments', 'Story', 'People'] },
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
    data: {
      kid: 'Nutcracker Story Map', dir: 'Fill in the story map for <i>The Nutcracker</i>.', top: [{ h: 'Characters', sub: '' }, { h: 'Setting', sub: 'where and when' }], parts: ['Beginning', 'Middle', 'End'],
      sample: 'Characters: Clara, Drosselmeyer, the Nutcracker/Prince, the Mouse King, the Sugar Plum Fairy. Setting: a house on Christmas Eve, then the Land of Snow and the Land of Sweets. Beginning: the party and the gift. Middle: midnight, the battle, the prince. End: the Land of Sweets and its dances.'
    },
    render: (h, d) => `<div class="smap"><div class="top">${d.top.map((_, k) => `<div><h4>${h.t(`top.${k}.h`)}</h4><small>${h.t(`top.${k}.sub`)}</small>${h.lines(2)}</div>`).join('')}</div><div class="bme">${d.parts.map((_, k) => `<div><h4>${h.t(`parts.${k}`)}</h4>${h.lines(4)}</div>`).join('<span class="arrow">→</span>')}</div></div>`,
    key: (h, d) => `<p>${h.s('sample')}</p>`
  });

  S({
    id: '46c', g: 46, style: 'Graphic Organizer', v: 'K-W-L chart', kind: 'open', does: 'Before and after a unit: what I Know, Want to know, Learned',
    guide: 'Three columns with a big letter and a heading.',
    data: { kid: 'What I Know About Ballet', dir: 'Fill in <b>K</b> and <b>W</b> before the lesson. Fill in <b>L</b> after.', cols: [{ l: 'K', h: 'What I <b>Know</b>' }, { l: 'W', h: 'What I <b>Want</b> to know' }, { l: 'L', h: 'What I <b>Learned</b>' }] },
    render: (h, d) => `<div class="kwl">${d.cols.map((_, k) => `<div><b class="big">${h.t(`cols.${k}.l`)}</b><h4>${h.t(`cols.${k}.h`)}</h4>${h.lines(5)}</div>`).join('')}</div>`
  });

  /* ================================================================ PART 8 */
  WS.part({ n: 8, title: 'Create & Imagine', blurb: 'Open-ended making: composing, choreographing, designing and writing.' });

  S({
    id: '47a', g: 47, style: 'Compose', v: 'a rhythm', kind: 'creative', does: 'Write your own rhythm from a rhythm bank, then perform it',
    guide: '"measures" is 2–8. "bank" lists 3–5 rhythm choices (t is one of q, e2, h, dh, w, qr; l is its syllable and beats). "checks" are 2–3 self-check sentences.',
    data: {
      kid: "Compose the Mouse King's March", dir: 'Write a 4-measure rhythm for the Mouse King’s army. Use the rhythm bank. Each dot is one beat. Then clap it, or play it on a drum!',
      time: '4/4', measures: 4,
      bank: [{ t: 'q', l: 'ta · 1 beat' }, { t: 'e2', l: 'ti-ti · 1 beat' }, { t: 'h', l: 'ta-a · 2 beats' }, { t: 'qr', l: 'rest · 1 beat' }],
      checks: ['Every measure has 4 beats', 'I clapped it 2 times', 'It sounds like marching mice']
    },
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
    data: { kid: 'A Tune for the Sugar Plum Fairy', dir: 'The rhythm is done. Write a letter name under each note — use only <b>C D E G A</b>. End on <b>C</b>. Sing it or play it on a xylophone. Bonus: draw your notes on the staff.', time: '4/4', r: 'q q h | q q q q | e2 e2 h | w ||' },
    check: d => [C.rhythm(d.r, d.time, { final: true })],
    render: (h, d) => R.mus(h, 'rhythm', D.rhythm(d.r, { time: d.time, ss: 9, counts: 'blank' })) + R.mus(h, 'staff', D.staff([], { time: d.time, ss: 9, width: 690 }))
  });

  S({
    id: '47c', g: 47, style: 'Compose', v: 'a picture score', needs: ['move', 'partner'], kind: 'creative', does: 'Invent symbols for sounds or moves, then write a score a partner can perform',
    guide: '"moves" are 3–5 moves or sounds to invent symbols for; "beats" is the length of the score (4–12).',
    data: { kid: 'Invent Your Own Notation', dir: 'Make up a symbol for each move. Then write an 8-beat dance score with your symbols. Can a partner perform it?', moves: ['leap', 'tiptoe', 'spin', 'stomp'], beats: 8 },
    render: (h, d) => `<div class="gsym" style="grid-template-columns:repeat(${d.moves.length},1fr)">${d.moves.map((_, k) => `<div><b>${h.t(`moves.${k}`)}</b><span class="sbox"></span></div>`).join('')}</div><div class="gscore" style="grid-template-columns:repeat(${Math.min(12, Math.max(4, d.beats))},1fr)">${Array.from({ length: Math.min(12, Math.max(4, d.beats)) }, (_, n) => `<div><small>${n + 1}</small></div>`).join('')}</div>`
  });

  S({
    id: '48', g: 48, style: 'Choreography Planner', needs: ['move'], kind: 'creative', does: 'Plan a dance on an 8-count grid, then perform it',
    guide: '"bank" lists 6–10 moves students may use; "rows" labels each row of 8 counts (1–3 rows).',
    data: { kid: 'Make Up a Dance', dir: 'Dancers plan in 8-counts. Draw a stick figure or write a move in each box. End with a révérence (bow)!', bank: ['plié', 'relevé', 'sauté', 'arabesque', 'pirouette', 'chassé', 'port de bras', 'révérence'], rows: ['First 8', 'Second 8'] },
    render: (h, d) => R.bank(d.bank.map((_, k) => h.t(`bank.${k}`)), 'Move bank') + d.rows.map((_, r) => `<div class="eight"><b>${h.t(`rows.${r}`)}</b>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<div><small>${n}</small></div>`).join('')}</div>`).join('')
  });

  S({
    id: '49', g: 49, style: 'Character Sounds', v: 'pick an instrument', kind: 'creative', does: 'Choose an instrument and a style for each character and explain why',
    unit: 'chars', unitName: 'character',
    guide: '"chars" are 3–6 characters from the story; "head" are the 4 column headings.',
    data: { kid: 'Give Each Character a Sound', dir: 'Composers often give each character their own sound. Pick an instrument for each character and tell why.', head: ['Character', 'Instrument', 'Fast or slow? Loud or soft?', 'Why?'], chars: ['Clara', 'Mouse King', 'Nutcracker Prince', 'Drosselmeyer', 'Snowflakes'] },
    render: (h, d) => table(d.head.map((_, k) => h.t(`head.${k}`)), h.units('chars').map(u => `<tr${h.u(u.i)}><td><b>${h.t(`chars.${u.i}`)}</b></td><td></td><td></td><td></td></tr>`))
  });

  S({
    id: '50', g: 50, style: 'Draw & Explain', needs: ['crayons'], kind: 'creative', does: 'Design something, then explain the choices in writing',
    guide: '"p1" starts the explanation (with a ___ blank); "pairs" are two either/or choices to circle; "p3" is the "because" line.',
    data: { kid: 'Design a Costume', dir: 'Invent a new dancer for the Land of Sweets. Draw the costume on the dancer. Then explain.', p1: 'My dancer is a ________.', pairs: [['fast', 'slow'], ['loud', 'soft']], p3: 'because ________' },
    render: (h, d) => `<div class="costume"><div class="ghost">${h.pic('figure', D.dancer('first', { w: 200, ghost: true, floor: false }))}</div><div><p>${h.t('p1')}</p><p>The music would be ${d.pairs.map((p, k) => R.circles(p.map((_, j) => h.t(`pairs.${k}.${j}`)))).join(' and ')}</p><p>${h.t('p3')}</p>${h.lines(3)}</div></div>`
  });

  S({
    id: '51', g: 51, style: 'Comic Strip', needs: ['crayons'], kind: 'creative', does: 'Tell a story in drawn panels',
    guide: '"panels" is 3–6.',
    data: { kid: 'A Ballet Comic — No Words!', dir: 'Ballets tell stories without words. Draw a 4-part comic of your favorite part of <i>The Nutcracker</i>. <b>No talking!</b> You may only use music words, like <i>crescendo!</i> or <i>forte!</i>', panels: 4 },
    render: (h, d) => `<div class="comic">${Array.from({ length: Math.min(6, Math.max(2, d.panels)) }, (_, n) => `<div><small>${n + 1}</small></div>`).join('')}</div>`
  });

  S({
    id: '52', g: 52, style: 'Creative Writing', v: 'plan, then write', kind: 'creative', does: 'Fill a short planner, then write a story',
    guide: '"plan" are 3–4 planning headings; "lines" is how many writing lines (5–12).',
    data: { kid: 'A New Dance for the Land of Sweets', dir: 'Plan a brand-new dance for the Land of Sweets. Then write about it in at least 5 sentences.', plan: ['Treat that dances', 'Instrument(s)', 'Tempo', 'Dynamics'], lines: 7 },
    render: (h, d) => `<div class="plan" style="grid-template-columns:repeat(${d.plan.length},1fr)">${d.plan.map((_, k) => `<div><h4>${h.t(`plan.${k}`)}</h4><span class="ln"></span></div>`).join('')}</div>` + h.lines(d.lines)
  });

  S({
    id: '53', g: 53, style: 'Letter or Postcard', kind: 'creative', does: 'Write to a real person (or character) in a real-world format',
    guide: '"greeting" opens the message; "to" is a 3-line address for the person or character.',
    data: { kid: 'A Postcard to Tchaikovsky', dir: 'Write to Mr. Tchaikovsky. Tell him your favorite part of his music and ask him one question.', greeting: 'Dear Mr. Tchaikovsky,', to: ['Mr. P. I. Tchaikovsky', 'The Nutcracker Theater', 'St. Petersburg, Russia'], from: 'From,' },
    render: (h, d) => `<div class="postcard"><div class="msgside"><p>${h.t('greeting')}</p>${h.lines(5)}<p class="sign">${h.t('from')} ${h.blank(150)}</p></div><div class="addr"><div class="stamp">draw a stamp</div><div class="to">${d.to.map((_, k) => `<span>${h.t(`to.${k}`)}</span>`).join('')}</div></div></div>`
  });

  S({
    id: '54', g: 54, style: 'Fill-in Template', v: 'a real-world document', kind: 'creative', does: 'Fill in a real-world format (here: a show program)',
    guide: '"fields" are 4–7 labels to fill in; "ticket" is 3 short ticket lines.',
    data: { kid: 'Design the Program', dir: 'A program tells the audience about the show. Make one for your own ballet.', cover: "Tonight's Ballet", fields: ['Music by', 'Dances made up by', 'Starring', 'Act I takes place in', 'Act II takes place in', 'Best dance to watch for'], ticket: ['ADMIT ONE', 'Seat ____ Row ____', 'Price ________'] },
    render: (h, d) => `<div class="program"><div class="pcover"><small>${h.t('cover')}</small>${h.blank(260)}<small>title</small><div class="pdraw"></div></div><div class="pinside">`
      + d.fields.map((_, k) => `<p><b>${h.t(`fields.${k}`)}</b> ${h.blank(200)}</p>`).join('')
      + `<div class="ticket">${d.ticket.map((_, k) => `<span>${k ? '' : '<b>'}${h.t(`ticket.${k}`)}${k ? '' : '</b>'}</span>`).join('')}</div></div></div>`
  });
})();
