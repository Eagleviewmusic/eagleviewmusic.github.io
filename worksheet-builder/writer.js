/* writer.js — Step 1 · Topic: Claude writes a whole topic library (like topics/ballet/ballet.js) from
   a topic and an age, and it is saved into this folder as topics/<id>/<id>.js. Shown only to the
   author (WS.author: this Mac, or the website with ?author); teachers get Steps 2 and 3 and need no
   API key.

   How a topic is written:
   1. PLAN, one request: the facts, key words, people, pieces to hear, the music-reading focus and a
      reading passage, all for the chosen age; and which activity styles do not fit the topic or age.
   2. ACTIVITIES, one request each, 4 at a time: every style that fits. Each request carries the plan
      (cached, so it is paid for in full once), the style's rules, Ballet's version of the same activity
      to show its shape, and a short list of what is already written so questions do not repeat. Each
      answer is checked the way tools/check-topics.html checks a topic (shape, the style's own rules,
      and that it draws on the library page, the worksheet, the printout and the key); one with
      problems is asked for again (up to 2 more times) with the problems listed.
   3. LOOK IT OVER: the draft opens in Step 2 like any topic, marked "draft"; ↻ Write again redoes one
      activity (optionally with a note).
   4. SAVE writes topics/<id>/<id>.js and adds it to topics/topics.js (an older file with the same id
      is kept in topics/<id>/old/). Opened through tools/serve.js, the server writes it. Anywhere else
      (the website with ?author), Chrome or Edge writes it into the app folder the author picks once
      (File System Access; the folder is remembered in IndexedDB "wsb_folder"). Such a topic stays in
      this browser, marked "saved in your folder", until the page it is on lists it (after a push).
      In a browser without folder access the file downloads instead.

   A draft lives in this browser (localStorage wsb_drafts_v1) until it is saved or discarded, so a
   closed tab loses nothing: "Continue writing" picks up the activities still missing.

   FORMAT: the age decides which styles a topic is written in. Pre-K to 2nd grade gets Picture Pages
   (format 'young', styles/young.js: 20 picture-based styles, shown Orchestra Instruments · K–2 as the
   example); 3rd grade and up gets the standard 85 styles (shown Ballet as the example). */
(function () {
  'use strict';
  const A = () => WS.app;
  const U = WS.util, esc = U.esc, plain = U.plain, clone = U.clone;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const LSD = 'wsb_drafts_v1', LSF = 'wsb_writer_form_v1';
  const WORKERS = 4;

  const AGES = [
    ['prek-k', 'Pre-K and kindergarten (ages 4–6)'],
    ['1-2', '1st–2nd grade (ages 6–8)'],
    ['3-4', '3rd–4th grade (ages 8–10)'],
    ['5-6', '5th–6th grade (ages 10–12)'],
    ['7-8', '7th–8th grade (ages 12–14)'],
    ['hs', 'High school (ages 14–18)']
  ];
  const ageLabel = code => (AGES.find(a => a[0] === code) || AGES[2])[1];
  /* children who read few words yet get Picture Pages (styles/young.js) */
  const YOUNG_AGES = ['prek-k', '1-2'];
  const formatOfAge = code => (YOUNG_AGES.includes(code) ? 'young' : 'standard');
  const fmtOf = d => d.format || (d.w && d.w.spec ? formatOfAge(d.w.spec.age) : 'standard');
  const stylesOf = format => WS.styles.filter(s => (s.format || 'standard') === format);

  /* styles whose fixed drawings need a particular kind of topic (topics/HOW-TO-ADD-A-TOPIC.md, Pictures) */
  const PICTURES = {
    '1b': 'the picture choices are music notes, rests or time signatures (dancer poses only when the topic is about dance)',
    '4b': 'the pictures are ballet dancer poses: dance topics only',
    '13a': 'the drawing is fixed: a theater with stage, wings, curtain, orchestra pit, conductor’s podium and audience',
    '13b': 'the drawing is fixed: a line of music with treble clef, time signature, quarter, half and whole notes, bar line and double bar',
    '28b': 'the pictures are ballet dancer poses: dance topics only',
    '30': 'the drawing is fixed: conducting patterns for 2, 3 and 4 beats (fits any topic)',
    '31': 'the drawing is fixed: a crown coloured by note values (fits any topic)',
    '32': 'the drawing is fixed: a Christmas tree drawn by joining dots counted 1, 1&, 2 … 8',
    '33': 'the maze shape is fixed; its squares are rhythm measures',
    '43': 'the drawing is fixed: a ballet on a stage, with the orchestra pit and audience (ballet, opera or theater topics only)',
    '50': 'the drawing is a costume frame around a dancer: dance topics only',
    '60': 'each card shows a dancer figure: a plain standing dancer unless the topic is about dance'
  };
  const DANCE_ONLY = ['4b', '28b', '50'];
  const STAGE_ONLY = ['43'];
  const NEEDS = { listen: 'a recording to listen to', crayons: 'crayons', scissors: 'scissors and glue', partner: 'a partner', dice: 'dice and markers', move: 'room to move' };
  const PRICES = {   // US$ per million tokens: input, output, cache read, cache write (5-minute)
    'claude-opus-5-5': [4, 20, 0.2, 5], 'claude-sonnet-5-5': [2, 10, 0.1, 2.5], 'claude-haiku-5-5': [0.1, 0.5, 0.01, 0.125]
  };

  /* ============================================================ drafts */
  let drafts = {};          // id → draft topic (also in WS.topics, marked draft: true)
  const runs = {};          // id → { stop, busy: Set, fatal } while a draft is being written
  let studio = null;        // { ok, topics } when tools/serve.js answers: saving goes straight into the folder
  let folder = null;        // otherwise: the app folder this browser may write into (a directory handle), or null
  let lastShown = null;     // the draft whose progress Step 1 shows

  function persist() {
    clearTimeout(persist.t);
    persist.t = setTimeout(() => {
      try { localStorage.setItem(LSD, JSON.stringify(drafts)); }
      catch (e) { A().toast('This browser’s storage is full, so the draft could not be kept. Save or discard another draft.'); }
    }, 300);
  }
  function blank(spec) {
    const base = slug(spec.topic);
    let id = base, n = 2;
    if (WS.topicById[id]) id = `${base}-${spec.age}`;
    while (WS.topicById[id]) id = `${base}-${spec.age}-${n++}`;
    return {
      id, name: spec.topic, icon: '📝', title: spec.topic, about: '', grade: ageLabel(spec.age), made: today(), ideas: [],
      format: formatOfAge(spec.age), data: {}, draft: true,
      w: { spec, model: A().settings().model, status: 'new', skip: {}, fails: {}, dance: false, stage: false, cost: { usd: 0, calls: 0 }, started: new Date().toISOString() }
    };
  }
  const slug = s => (String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 'topic');
  const p2 = n => String(n).padStart(2, '0');
  const dayOf = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;          // local date, not UTC
  const today = () => dayOf(new Date());
  const stamp = () => { const d = new Date(); return `${dayOf(d)}-${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`; };   // as tools/serve.js
  const fits = d => stylesOf(fmtOf(d)).filter(s => !d.w.skip[s.id]);
  const doneCount = d => Object.keys(d.data).length;

  /* ============================================================ the plan */
  const PLAN_SYSTEM = format => `You plan a topic for a music-class worksheet library. A topic library holds up to ${stylesOf(format).length} printable activities in fixed styles (listed in the request). Each activity is written later, separately, from your plan, so the plan must hold everything the activities need.

- Write for the students named in the request: their age decides the reading level, how hard the music is, and which activity styles fit.
- Every fact must be accurate and well established: composers, performers, pieces, dates, instruments, places, history. Never invent a piece, a quote, a date or a number. Prefer famous, easy-to-find recordings for listening.
- "facts" are 25–40 short, separate, true statements at the students' level, covering the whole topic: the activities' true/false items, quiz questions and puzzles are made from them.
- "careful" lists facts about this topic that are often stated wrongly, each stated the right way.
- "words" are 12–20 key words for the topic with meanings the students can understand.
- "music" says what the music-reading activities (rhythm, beats, note names) should practise for this age, using only quarter, eighth, half, dotted half and whole notes, quarter, eighth and half rests, 2/4, 3/4 and 4/4 time, and notes from middle C (C4) up to A5.
- "passage" is a reading passage of 3–5 short paragraphs for the students' reading level, all accurate, with a short title ("kid"). For students too young to read a passage, leave "paras" empty.
- "skip" lists the activity styles that do not fit this topic or age, each with a short reason: for example ones that need reading and writing for children who cannot read yet, and ones whose fixed drawings (noted in the list) do not suit the topic. Keep every style that can work. Do not skip a style only because the topic is not about dance or theater unless its note says so.
- "dance" is true only when the topic is about dance or ballet; "stage" is true when a ballet or opera on a theater stage suits the topic.
- "name" is the short name on the topic's button; "title" is the worksheet title it starts with; "icon" is one emoji; "about" is one line on what it covers; "ideas" are two short suggestions a teacher could type into "Rewrite with AI" for this topic (like "Make it about the Swan" or "Add more questions about the cello").${format === 'young' ? `

THESE STUDENTS ARE 4 TO 8 YEARS OLD AND READ FEW WORDS YET. Their library is PICTURE PAGES: every activity is answered with pictures (circle, color, cross out, cut and glue, draw a line, trace a word), and the teacher reads every word aloud.
- "facts" are 15–25 very short, true sentences (8 words or fewer each) a 6-year-old can understand.
- "words" are 8–12 simple key words, each with a meaning of a few everyday words.
- "music" names the simple ideas to practise: steady beat, high and low, loud and quiet, fast and slow, long and short; at most quarter notes, half notes and quarter rests.
- "passage": leave "paras" empty (no reading passage at this age).
- Activities can only show the pictures in this list, so plan facts and questions those pictures can show: ${A().YOUNG_RULES().split('The pictures: ')[1].split('\n')[0]}
- "skip" lists Picture Pages styles that cannot work for this topic with those pictures (for example "Color by Family" for a topic with no instrument families). Keep every style that can work.` : ''}`;

  const PLAN_SCHEMA = (() => {
    const str = { type: 'string' }, list = items => ({ type: 'array', items }), obj = props => ({ type: 'object', properties: props, required: Object.keys(props), additionalProperties: false });
    return obj({
      name: str, icon: str, title: str, about: str, ideas: list(str), dance: { type: 'boolean' }, stage: { type: 'boolean' },
      brief: obj({
        summary: str,
        facts: list(str),
        careful: list(str),
        words: list(obj({ w: str, m: str })),
        people: list(obj({ name: str, who: str })),
        pieces: list(obj({ title: str, by: str, note: str })),
        music: str
      }),
      passage: obj({ kid: str, paras: list(str) }),
      skip: list(obj({ id: { type: 'string', enum: WS.styles.map(s => s.id) }, why: str }))
    });
  })();

  function styleLine(s) {
    return `${s.id} · ${s.style}${s.v ? ' — ' + s.v : ''}: ${s.does}${(s.needs || []).length ? ` (needs ${s.needs.map(n => NEEDS[n] || n).join(', ')})` : ''}${PICTURES[s.id] ? ` [${PICTURES[s.id]}]` : ''}`;
  }

  async function planTopic(d) {
    const spec = d.w.spec;
    const ask = `Topic: ${spec.topic}
Students: ${ageLabel(spec.age)}
${spec.notes ? `The teacher wants it to include: ${spec.notes}\n` : ''}
The activity styles (id · style: what students do):
${stylesOf(fmtOf(d)).map(styleLine).join('\n')}

Plan the topic and return it as JSON.`;
    const r = await call(d, [{ role: 'user', content: ask }], PLAN_SCHEMA, { system: PLAN_SYSTEM(fmtOf(d)), effort: 'high', maxTokens: 32000 });
    const p = r.json, young = fmtOf(d) === 'young';
    if (!p.brief || (p.brief.facts || []).length < 8) throw Object.assign(new Error('The plan came back too thin (fewer than 8 facts). Try again.'), { retry: true });
    Object.assign(d, {
      name: (p.name || spec.topic).trim(), icon: [...(p.icon || '📝').trim()].slice(0, 2).join('') || '📝',
      title: (p.title || p.name || spec.topic).trim(), about: (p.about || '').trim(), ideas: (p.ideas || []).slice(0, 2),
      brief: Object.assign({}, p.brief, { passage: { kid: (p.passage && p.passage.kid) || '', paras: ((p.passage && p.passage.paras) || []).filter(Boolean) } })
    });
    d.w.dance = !!p.dance; d.w.stage = !!p.stage;
    d.w.skip = {};
    (p.skip || []).forEach(x => { if (WS.byId[x.id] && WS.formatOf(x.id) === fmtOf(d)) d.w.skip[x.id] = x.why || 'does not fit'; });
    if (young) { d.brief.passage.paras = []; return; }            // Picture Pages have no reading passage and no dancer pictures
    if (!d.w.dance) DANCE_ONLY.forEach(id => { d.w.skip[id] = d.w.skip[id] || 'its pictures are ballet dancers'; });
    if (!d.w.stage) STAGE_ONLY.forEach(id => { d.w.skip[id] = d.w.skip[id] || 'its picture is a ballet on stage'; });
    const pa = d.brief.passage.paras.length;
    if (pa < 2 || pa > 6) ['39a', '39b', '39c'].forEach(id => { d.w.skip[id] = d.w.skip[id] || 'no reading passage for this age'; });
  }

  /* ============================================================ one activity */
  const WRITE_RULES = () => `You write one printable activity at a time for a music-class worksheet library on the topic below. A teacher picks activities from the library and prints them, so each one must be ready to use as it is.

- Write for the students named below. Some style rules mention 8–10 year olds or grade 3–4 math because the first library was written for that age: use THIS topic's students instead. Young students get short sentences, everyday words and fewer, easier items; older students get richer vocabulary and harder questions.
- Every fact must agree with the plan below. You may add other well-established facts, but never invent a piece, a quote, a date, a number or an event. When unsure, leave it out.
- "kid" is the title students see: short and friendly. "dir" is the directions: one or two short sentences.
- Text may use only <b>, <i>, <u> and <sup> tags. Write ___ (three or more underscores) where students write an answer inside a sentence.
- Answer fields (indexes, answers, keys) must match the questions exactly. Indexes count from 0 (0 = A). Vary which letter is right.
- Music must be correct: ${A().RHYTHM_RULES} ${A().NOTE_RULES}
- Keep exactly the JSON shape of the example you are shown, with about the same number of items (fewer for very young students), within the style's rules. Its content is about ballet: write all-new content for this topic, and never copy its questions.
- Do not repeat a question or example that is already written for this topic (you are shown a list).`;

  function writeSystem(d) {
    const b = Object.assign({}, d.brief);
    delete b.passage;
    const young = fmtOf(d) === 'young';
    return `${WRITE_RULES()}
${young ? `
PICTURE PAGES (this topic's format)
${A().YOUNG_RULES()}
- Fewer, easier items than the example only if the students are in Pre-K; otherwise about as many as the example.
` : ''}
THE TOPIC
Name: ${d.name}
About: ${d.about}
Students: ${d.grade}
${d.w.spec.notes ? `The teacher wants it to include: ${d.w.spec.notes}\n` : ''}About dance (dancer pictures allowed): ${d.w.dance ? 'yes' : 'no'}

THE PLAN (every fact you use must agree with it)
${JSON.stringify(b, null, 1)}
${young ? '' : `
THE READING PASSAGE (used by the reading-passage activities, word for word)
Title: ${d.brief.passage.kid}
${d.brief.passage.paras.map((p, k) => `${k + 1}. ${p}`).join('\n')}`}`;
  }

  /* a short list of what is already written, so questions do not repeat (same part first) */
  function written(d, sid) {
    const part = WS.byId[sid].partN, out = [];
    const ids = Object.keys(d.data).filter(id => id !== sid).sort((a, b) => (WS.byId[b].partN === part) - (WS.byId[a].partN === part));
    let size = 0;
    for (const id of ids) {
      const bits = [];
      (function walk(v, k) {
        if (bits.length >= 4) return;
        if (typeof v === 'string') { const t = plain(v).replace(/\s+/g, ' ').trim(); if (k !== 'dir' && k !== 'kid' && t.length >= 14) bits.push(t.length > 80 ? t.slice(0, 78) + '…' : t); }
        else if (v && typeof v === 'object') Object.keys(v).forEach(kk => walk(v[kk], kk));
      })(d.data[id], '');
      const line = `${id} “${plain(d.data[id].kid || '')}”: ${bits.join(' | ')}`;
      if (size + line.length > 6000) break;
      out.push(line); size += line.length;
    }
    return out.join('\n');
  }

  function askFor(d, sid, note) {
    const s = WS.byId[sid], ex = exampleOf(sid), already = written(d, sid), ref = WS.refOf(sid);
    return `Write activity ${sid}: ${s.style}${s.v ? ' — ' + s.v : ''}.
What students do: ${s.does}
${(s.needs || []).length ? `It needs: ${s.needs.map(n => NEEDS[n] || n).join(', ')}.\n` : ''}${s.guide ? `Rules for this style: ${s.guide}\n` : ''}${PICTURES[sid] ? `Pictures: ${PICTURES[sid]}.${d.w.dance ? '' : ' This topic is not about dance: use no dancer pictures (for a dancer pose field, use "stand").'}\n` : ''}${s.passage ? `Use the reading passage from the system prompt word for word: its title as "kid" and its paragraphs as "paras".\n` : ''}${note ? `The teacher’s note for this activity: ${note}\n` : ''}
The same activity written for another topic (${ref && ref.data[sid] ? `${ref.name}, for ${ref.grade}` : 'another topic'}), to show the JSON shape and how much to write:
${JSON.stringify(ex)}
${already ? `\nAlready written for this topic (do not repeat these):\n${already}\n` : ''}
Return the activity for ${d.name} as JSON.`;
  }
  function exampleOf(sid) {
    const R = WS.refOf(sid), ref = R && R.data[sid];          // Ballet, or Orchestra K–2 for Picture Pages
    if (ref) return ref;
    const t = WS.topics.find(x => !x.draft && x.data[sid]);
    return t ? t.data[sid] : null;
  }

  /* things the app makes sure of, whatever came back */
  function fixUp(d, sid, data) {
    const s = WS.byId[sid];
    if (s.passage && d.brief.passage.paras.length) { data.paras = d.brief.passage.paras.slice(); data.kid = d.brief.passage.kid || data.kid; }
    if (sid === '60' && !d.w.dance && Array.isArray(data.items)) data.items.forEach(it => { it.pose = 'stand'; });
    return data;
  }
  function extraProblems(d, sid, data) {
    const out = [];
    if (sid === '1b' && !d.w.dance) (data.questions || []).forEach((q, i) => { if ((q.pics || []).some(p => p.kind === 'dancer')) out.push(`question ${i + 1} uses dancer pictures, but this topic is not about dance: use note or time pictures`); });
    return out;
  }

  async function writeActivity(d, sid, note) {
    const ex = exampleOf(sid);
    if (!ex) throw new Error('there is no example of this style to copy the shape from');
    const schema = A().schemaOf(ex, null, WS.byId[sid].enums), base = askFor(d, sid, note);
    let json = null, problems = [];
    for (let attempt = 0; attempt < 3; attempt++) {
      const ask = attempt ? `${base}\n\nA first try came back with these problems: ${problems.join('; ')}.\nHere is that try:\n${JSON.stringify(json)}\n\nFix the problems and return the whole activity again.` : base;
      ({ json } = await call(d, [{ role: 'user', content: ask }], schema, { system: writeSystem(d), cache: true, effort: 'medium', maxTokens: 16000 }));
      json = fixUp(d, sid, json);
      problems = extraProblems(d, sid, json).concat(A().problemsOf({ topic: d.id, sid, data: json }, ex));
      if (!problems.length) return json;
    }
    throw new Error(problems.slice(0, 3).join('; '));
  }

  /* one request, with waiting and trying again when Claude is busy or the line drops */
  async function call(d, messages, schema, opts) {
    for (let k = 0; ; k++) {
      try {
        const r = await A().claude(messages, schema, Object.assign({ model: d.w.model }, opts));
        addCost(d, r.usage);
        return r;
      } catch (e) {
        if (!e.retry || k >= 4 || (runs[d.id] && runs[d.id].stop)) throw e;
        const wait = Math.min(90000, Math.max(e.wait || 0, 8000 * (k + 1)));
        if (runs[d.id]) { runs[d.id].note = `Claude is busy; trying again in ${Math.round(wait / 1000)} s…`; refresh(d); }
        await new Promise(res => setTimeout(res, wait));
        if (runs[d.id]) { runs[d.id].note = ''; refresh(d); }
      }
    }
  }
  function addCost(d, u) {
    const p = PRICES[d.w.model] || PRICES['claude-opus-5-5'];
    const usd = (u.input * p[0] + u.output * p[1] + u.cacheRead * p[2] + u.cacheWrite * p[3]) / 1e6;
    const c = d.w.cost = d.w.cost || { usd: 0, calls: 0 };
    c.usd += usd; c.calls++;
  }

  /* ============================================================ running */
  async function run(d, only) {
    if (runs[d.id]) return;
    const r = runs[d.id] = { stop: false, busy: new Set(), fatal: null, note: '' };
    d.w.status = 'writing'; d.w.error = '';
    persist(); refresh(d);
    try {
      if (!d.brief) {
        r.phase = 'plan'; refresh(d);
        await planTopic(d);
        r.phase = '';
        persist();
        if (A().view() === 'choose') A().buildLibrary();
      }
      const queue = (only || fits(d).map(s => s.id)).filter(id => !d.data[id] && !d.w.skip[id]);
      const worker = async () => {
        while (queue.length && !r.stop && !r.fatal) {
          const sid = queue.shift();
          r.busy.add(sid); refresh(d);
          try { d.data[sid] = await writeActivity(d, sid); delete d.w.fails[sid]; }
          catch (e) { if (e.fatal) { r.fatal = e; queue.unshift(sid); } else d.w.fails[sid] = e.message; }
          r.busy.delete(sid);
          persist(); refresh(d);
        }
      };
      await Promise.all(Array.from({ length: WORKERS }, worker));
      if (r.fatal) throw r.fatal;
      d.w.status = r.stop ? 'stopped' : 'ready';
      if (!r.stop) {
        d.w.finished = new Date().toISOString();
        const bad = Object.keys(d.w.fails).length;
        A().toast(`${d.icon} ${esc(d.name)} is written: ${doneCount(d)} activities${bad ? `, ${bad} could not be written` : ''}. Look it over in Step 2, then save it.`);
      }
    } catch (e) {
      d.w.status = 'stopped'; d.w.error = e.message;
      A().toast(esc(e.message));
    }
    delete runs[d.id];
    persist(); refresh(d);
    if (A().view() === 'choose' && A().curTopic() === d) keepScroll(() => A().buildLibrary());
  }

  function start(spec) {
    const d = blank(spec);
    drafts[d.id] = d;
    WS.topic(d);
    lastShown = d.id;
    persist();
    render();
    run(d);
  }

  async function redo(d, sid, note) {
    const was = d.data[sid];
    const m = A().modal(`<h2>↻ Writing ${sid} again…</h2><p class="status busy" id="redoStatus">Claude is writing ${esc(WS.byId[sid].style)}${WS.byId[sid].v ? ' — ' + esc(WS.byId[sid].v) : ''}. This takes about half a minute.</p>`);
    m.onclick = null;
    try {
      d.data[sid] = await writeActivity(d, sid, note);
      delete d.w.fails[sid];
      if (d.w.skip[sid]) delete d.w.skip[sid];
      persist();
      m.hidden = true;
      keepScroll(() => A().buildLibrary());
      const card = $(`#library .card[data-sid="${sid}"]`);
      if (card) { card.classList.add('glow'); }
      A().toast(`${sid} rewritten.`, 'Undo', () => { if (was) d.data[sid] = was; else delete d.data[sid]; persist(); keepScroll(() => A().buildLibrary()); });
    } catch (e) {
      const st = $('#redoStatus', m);
      st.className = 'status bad';
      st.innerHTML = esc(e.message) + (e.needKey ? ' <button type="button" class="link open-settings">Open AI settings</button>' : '');
      m.onclick = ev => { if (ev.target === m) m.hidden = true; };
      m.querySelector('.box').insertAdjacentHTML('beforeend', '<div class="mrow"><button type="button" class="btn-ghost x">Close</button></div>');
      m.querySelector('.x').onclick = () => { m.hidden = true; };
    }
  }
  function keepScroll(fn) { const st = $('#stage'), y = st.scrollTop; fn(); st.scrollTop = y; }

  /* ============================================================ saving */
  function fileText(d) {
    const clean = s => String(s || '').replace(/\*\//g, '* /').replace(/\s+/g, ' ').trim();
    const left = stylesOf(fmtOf(d)).filter(s => !d.data[s.id]).map(s => s.id);
    const topic = {
      id: d.id, name: d.name, icon: d.icon, title: d.title, about: d.about, grade: d.grade, ...(fmtOf(d) === 'young' ? { format: 'young' } : {}), made: today(), ideas: d.ideas,
      writer: { by: 'Worksheet Builder · Step 1 (Claude)', model: d.w.model, topic: d.w.spec.topic, age: ageLabel(d.w.spec.age), notes: d.w.spec.notes || '', written: dayOf(new Date(d.w.finished || d.w.started || Date.now())) },
      brief: d.brief,
      data: Object.fromEntries(WS.styles.filter(s => d.data[s.id]).map(s => [s.id, d.data[s.id]]))
    };
    return `/* Topic: ${clean(d.name)} — ${clean(d.about)}
   Written ${today()} by the Worksheet Builder's topic writer (Step 1, Claude ${clean(d.w.model)}) for ${clean(d.grade)}${fmtOf(d) === 'young' ? ', in the Picture Pages format (K–2)' : ''}.
   ${d.w.spec.notes ? `The teacher asked for: ${clean(d.w.spec.notes)}` : 'No extra notes from the teacher.'}
   ${Object.keys(topic.data).length} activities${left.length ? `; not in this topic: ${left.join(', ')}` : ''}.

   This file is CONTENT only: each key in "data" is an activity style id (styles/*.js draws it). "brief"
   is the plan the activities were written from (facts, words, pieces, reading passage). To add a topic
   by hand, read topics/HOW-TO-ADD-A-TOPIC.md. */
WS.topic(${JSON.stringify(topic, null, 2)});
`;
  }

  async function saveDraft(d) {
    if (runs[d.id]) { A().toast('It is still being written. Press Stop first, or wait until it finishes.'); return; }
    if (!doneCount(d)) { A().toast('There is nothing written in this draft yet.'); return; }
    const js = fileText(d);
    if (!studio) {
      if (!canPick()) { saveAsDownload(d, js, 'This browser cannot write into a folder (Chrome and Edge can), so the topic was downloaded instead.'); return; }
      if (!folder) folder = (await loadFolder()) || null;   // picked in another tab since this one opened
      if (!folder) { askFolder(d); return; }
      let j;
      try {
        if (!(await allowed(folder))) {
          saveAsDownload(d, js, `The browser did not allow writing into the folder <b>${esc(folder.name)}</b>, so the topic was downloaded instead. Next time choose <b>Allow</b> (or <b>Allow on every visit</b>) when it asks.`);
          return;
        }
        j = await saveToFolder(folder, d.id, js);
      } catch (e) {
        saveAsDownload(d, js, `Writing into the folder <b>${esc(folder.name)}</b> did not work (${esc(e.message)}), so the topic was downloaded instead.`);
        return;
      }
      d.draft = false; d.made = today();
      d.w.status = 'saved'; d.w.saved = { file: j.file, v: j.v, folder: folder.name, at: new Date().toISOString() };
      persist();
      if (A().curTopic() === d && A().view() === 'choose') keepScroll(() => A().buildLibrary());
      refresh(d); render();
      A().toast(`Saved into your folder ${esc(folder.name)}: ${esc(j.file)}${j.kept ? ` (the older copy is in ${esc(j.kept)})` : ''}. Teachers see it on the website once it is pushed.`);
      return;
    }
    let j;
    try {
      const r = await fetch('/api/save-topic', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: d.id, js }) });
      j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || `The server said ${r.status}.`);
    } catch (e) { A().toast('Could not save: ' + esc(e.message)); return; }
    delete drafts[d.id];
    d.draft = false; d.made = today();
    persist();
    if (A().curTopic() === d && A().view() === 'choose') keepScroll(() => A().buildLibrary());
    refresh(d); render();
    A().toast(`Saved into the app folder: ${esc(j.file)}${j.kept ? ` (the older copy is in ${esc(j.kept)})` : ''}. Teachers will see it in Choose.`);
  }
  function download(name, text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/javascript' }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  function saveAsDownload(d, js, why) {
    download(`${d.id}.js`, js);
    A().modal(`<button type="button" class="x" aria-label="Close">×</button>
      <h2>💾 Saved as a download</h2>
      <p class="sub">${why} It is in your Downloads as <b>${esc(d.id)}.js</b>.</p>
      <ol class="steps-help">
        <li>Make a folder <b>topics/${esc(d.id)}/</b> in the Worksheet Generator folder and put <b>${esc(d.id)}.js</b> in it.</li>
        <li>Open <b>topics/topics.js</b> and add a line to the list: <code>{ id: '${esc(d.id)}', v: '${today()}' },</code></li>
      </ol>
      <div class="mrow"><button type="button" class="primary x">OK</button></div>`);
  }

  /* ---------- the app folder, written by the browser (Chrome / Edge: File System Access) ----------
     The author picks the Worksheet Generator folder once; its handle is kept in IndexedDB, so later
     visits only need the browser's "Allow" (Chrome offers "Allow on every visit"). Writes the same
     files tools/serve.js writes. */
  const canPick = () => typeof window.showDirectoryPicker === 'function' && window.isSecureContext;   // checked when used
  const FDB = 'wsb_folder';
  function idb(mode, fn) {
    return new Promise((ok, no) => {
      const rq = indexedDB.open(FDB, 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('h');
      rq.onerror = () => no(rq.error);
      rq.onsuccess = () => {
        const db = rq.result, tx = db.transaction('h', mode), r = fn(tx.objectStore('h'));
        tx.oncomplete = () => { db.close(); ok(r && r.result); };
        tx.onerror = () => { db.close(); no(tx.error); };
      };
    });
  }
  const loadFolder = () => idb('readonly', s => s.get('app')).catch(() => null);
  const keepFolder = h => idb('readwrite', s => h ? s.put(h, 'app') : s.delete('app'));
  async function child(dir, name, kind) {
    try { return kind === 'dir' ? await dir.getDirectoryHandle(name) : await dir.getFileHandle(name); }
    catch (e) { if (e.name === 'NotFoundError' || e.name === 'TypeMismatchError') return null; throw e; }
  }
  async function readText(dir, name) { const f = await child(dir, name, 'file'); return f ? (await f.getFile()).text() : null; }
  async function writeText(dir, name, text) {
    const f = await dir.getFileHandle(name, { create: true }), w = await f.createWritable();
    await w.write(text); await w.close();
  }
  /* is this the app's folder? (it holds engine.js and topics/topics.js) — returns a problem, or '' */
  async function folderProblem(h) {
    if (h.name === 'worksheet-builder') return 'That is a copy of the website’s folder (worksheet-builder). New topics go in the folder called Worksheet Generator, in Claude Apps.';
    const top = await child(h, 'topics', 'dir');
    if (h.name === 'topics' || !(await child(h, 'engine.js', 'file')) || !top || !(await child(top, 'topics.js', 'file')))
      return `The folder “${h.name}” is not the Worksheet Builder’s folder. Pick the folder called Worksheet Generator (it holds engine.js and a topics folder).`;
    return '';
  }
  async function allowed(h) {
    const o = { mode: 'readwrite' };
    if ((await h.queryPermission(o)) === 'granted') return true;
    return (await h.requestPermission(o)) === 'granted';
  }
  async function pickFolder() {
    let h;
    try { h = await window.showDirectoryPicker({ id: 'wsb-app-folder', mode: 'readwrite', startIn: 'documents' }); }
    catch (e) { if (e.name === 'AbortError') return null; throw e; }
    const bad = await folderProblem(h);
    if (bad) { A().toast(esc(bad)); return null; }
    folder = h;
    await keepFolder(h).catch(() => {});
    return h;
  }
  async function saveToFolder(h, id, js) {
    const top = await h.getDirectoryHandle('topics');
    const dir = await top.getDirectoryHandle(id, { create: true });
    const was = await readText(dir, id + '.js');
    let kept = null;
    if (was !== null && was !== js) {
      const name = `${id}-${stamp()}.js`;
      await writeText(await dir.getDirectoryHandle('old', { create: true }), name, was);
      kept = `topics/${id}/old/${name}`;
    }
    await writeText(dir, id + '.js', js);
    const src = (await readText(top, 'topics.js')) || '';
    const list = [...src.matchAll(/\{\s*id:\s*'([a-z0-9-]+)'\s*(?:,\s*v:\s*'([^']*)'\s*)?\}/g)].map(m => ({ id: m[1], v: m[2] || '' }));
    const v = stamp(), have = list.find(x => x.id === id);
    if (have) have.v = v; else list.push({ id, v });
    const at = src.indexOf('WS.topicFiles(');
    const head = at > 0 ? src.slice(0, at) : '/* topics/topics.js — the topics the Worksheet Builder loads, in this order (the first one opens first). */\n';
    await writeText(top, 'topics.js', `${head}WS.topicFiles([\n${list.map(t => `  { id: '${t.id}', v: '${t.v}' }`).join(',\n')}\n]);\n`);
    return { file: `topics/${id}/${id}.js`, kept, v };
  }
  /* first Save without a folder: say which folder to pick, then save */
  function askFolder(d) {
    const m = A().modal(`<button type="button" class="x" aria-label="Close">×</button>
      <h2>💾 Where is the app folder?</h2>
      <p class="sub">Save writes the topic into the Worksheet Builder’s folder on this computer. Pick it once and this browser remembers it:</p>
      <p><b>Documents › App Projects › Claude Apps › Worksheet Generator</b></p>
      <p class="soft small">The browser then asks to let this page edit files in that folder. Choose <b>Allow on every visit</b> if it offers it, so it does not ask each time.</p>
      <div class="mrow"><button type="button" class="btn-ghost x">Cancel</button><button type="button" class="primary" id="wrPickGo">📁 Choose the folder…</button></div>`);
    $('#wrPickGo', m).onclick = async () => {
      let h;
      try { h = await pickFolder(); } catch (e) { A().toast('Could not open that folder: ' + esc(e.message)); return; }
      if (!h) return;
      m.hidden = true;
      if (A().view() === 'topic') render();
      if (d) saveDraft(d);
    };
  }

  function discard(d) {
    const m = A().modal(`<button type="button" class="x" aria-label="Close">×</button>
      <h2>Discard this draft?</h2>
      <p class="sub">${esc(d.icon)} <b>${esc(d.name)}</b> (${doneCount(d)} activities) is thrown away. It was never saved into the app folder, so this cannot be undone.${A().state().items.some(it => it.topic === d.id) ? ' Activities from it already on your worksheet stay there.' : ''}</p>
      <div class="mrow"><button type="button" class="btn-ghost x">Keep it</button><button type="button" class="primary" id="wrDiscardGo">Discard</button></div>`);
    $('#wrDiscardGo', m).onclick = () => {
      m.hidden = true;
      if (runs[d.id]) runs[d.id].stop = true;
      delete drafts[d.id];
      WS.untopic(d.id);
      persist();
      if (A().state().topic === d.id) A().setTopic(WS.topics[0].id);
      if (lastShown === d.id) lastShown = null;
      if (A().view() === 'topic') render(); else A().buildLibrary();
      A().toast('Draft discarded.');
    };
  }

  /* ============================================================ Step 1 page */
  function render() {
    const host = $('#studio');
    if (!host) return;
    const s = A().settings(), f = form();
    const model = (A().MODELS.find(m => m[0] === s.model) || [s.model, s.model])[1].split(' — ')[0];
    const show = WS.topicById[lastShown] && WS.topicById[lastShown].draft ? WS.topicById[lastShown]
      : Object.values(drafts).sort((a, b) => (b.w.started || '').localeCompare(a.w.started || ''))[0];
    host.innerHTML = `<section class="wpanel wnew">
        <span class="kicker">Step 1 · Topic</span>
        <h1>Write a new topic with AI</h1>
        <p class="lead">Name a topic and who it is for. Claude first plans it (the facts, key words, pieces to hear and a reading passage), then writes every activity style that fits the topic and age, up to 85, like the Ballet library. You look it over in Step 2, then save it into the app folder. Saved topics are ready for teachers in <b>Choose</b> and <b>Edit &amp; print</b>, with no API key.</p>
        <form id="wrForm" autocomplete="off">
          <label class="lab" for="wrTopic">Topic</label>
          <input id="wrTopic" type="text" maxlength="90" placeholder="e.g. Carnival of the Animals · The instruments of the orchestra · Mozart · Steady beat and rhythm" value="${esc(f.topic || '')}">
          <label class="lab" for="wrAge">Who is it for?</label>
          <select id="wrAge">${AGES.map(([v, l]) => `<option value="${v}"${v === (f.age || '3-4') ? ' selected' : ''}>${l}${YOUNG_AGES.includes(v) ? ' · Picture Pages' : ''}</option>`).join('')}</select>
          <p class="hint">Pre-K to 2nd grade gets <b>Picture Pages</b>: ${stylesOf('young').length} picture-based activities (circle, color, trace, cut and glue, listen) that the teacher reads aloud, written like the Orchestra Instruments · K–2 topic. 3rd grade and up gets the ${stylesOf('standard').length} written activities, like Ballet.</p>
          <label class="lab" for="wrNotes">Must include <span class="soft">(optional)</span></label>
          <textarea id="wrNotes" rows="2" maxlength="600" placeholder="Pieces, composers, words or facts from your lessons, e.g. “use The Swan and Aquarium; words: tempo, dynamics, timbre”">${esc(f.notes || '')}</textarea>
          <div class="wfoot">
            <p class="hint">${s.apiKey ? `Uses your API key with <b>${esc(model)}</b> (change it in ⚙︎ AI settings). About 80 requests (about 20 for Picture Pages), ${WORKERS} at a time: usually 10–20 minutes, and roughly $4–8 with Opus (about a quarter of that for Picture Pages; about half with Sonnet). The real cost shows as it goes.` : 'Needs your Claude API key: add it in <button type="button" class="link open-settings">⚙︎ AI settings</button>.'}</p>
            <button type="submit" class="primary" id="wrGo">✨ Write the topic</button>
          </div>
        </form>
      </section>
      ${show ? `<section class="wpanel" id="wrRun">${runHTML(show)}</section>` : ''}
      <section class="wpanel">
        <h2>Your topics</h2>
        <p class="soft small">${studio ? 'Saved topics are files in <b>Worksheet Generator/topics/</b>, listed in <b>topics/topics.js</b>.'
          : !canPick() ? 'This browser cannot write into a folder, so Save downloads the file instead. Use Chrome or Edge, or open the app with <b>Open the Worksheet Builder.command</b>, to save straight into the app folder.'
            : folder ? `Save writes into your folder <b>${esc(folder.name)}</b> (topics/&lt;id&gt;/ and topics/topics.js). <button type="button" class="link wr-folder">Change the folder</button>`
              : 'Save writes into the Worksheet Builder’s folder on this computer (Worksheet Generator). <button type="button" class="link wr-folder">📁 Choose the folder</button>'}</p>
        <div class="wlist">${topicRows()}</div>
      </section>`;
  }
  function form() { try { return JSON.parse(localStorage.getItem(LSF)) || {}; } catch (e) { return {}; } }

  function topicRows() {
    const rows = Object.values(drafts).sort((a, b) => (b.w.started || '').localeCompare(a.w.started || '')).concat(WS.topics.filter(t => !t.draft && !drafts[t.id]));
    return rows.map(t => {
      const n = doneCount(t), r = runs[t.id], kept = !t.draft && drafts[t.id];
      const status = kept ? `<span class="pill ok" title="${esc(t.w.saved ? t.w.saved.folder + '/' + t.w.saved.file : '')}">Saved in your folder · on the website once pushed</span>`
        : !t.draft ? `<span class="pill ok" title="topics/${esc(t.id)}/${esc(t.id)}.js">Saved in topics/${esc(t.id)}/</span>`
        : r ? `<span class="pill busy">Writing ${n} of ${fits(t).length}</span>`
          : t.w.status === 'ready' ? `<span class="pill draft">Draft · not saved</span>`
            : `<span class="pill stop">Stopped at ${n} of ${t.brief ? fits(t).length : '…'}</span>`;
      const acts = !t.draft ? `<button type="button" class="btn-ghost wr-open" data-id="${esc(t.id)}">Open in Choose →</button>`
        : `${r ? `<button type="button" class="btn-ghost wr-show" data-id="${esc(t.id)}">Show progress</button>` : ''}
           ${!r && t.w.status !== 'ready' ? `<button type="button" class="btn-ghost wr-go" data-id="${esc(t.id)}">▶ Continue writing</button>` : ''}
           ${n ? `<button type="button" class="btn-ghost wr-open" data-id="${esc(t.id)}">Look it over →</button>` : ''}
           ${!r && n ? `<button type="button" class="primary wr-save" data-id="${esc(t.id)}">💾 Save</button>` : ''}
           ${!r ? `<button type="button" class="btn-ghost wr-discard" data-id="${esc(t.id)}" title="Throw this draft away">🗑</button>` : ''}`;
      return `<div class="wrow${t.draft ? ' isdraft' : ''}"><span class="wicon">${esc(t.icon || '📚')}</span>
        <span class="wname"><b>${esc(t.name)}</b><small>${esc(t.grade || '')}${fmtOf(t) === 'young' ? ' · Picture Pages' : ''} · ${n} activities</small></span>
        <span class="wstat">${status}</span><span class="wacts">${acts}</span></div>`;
    }).join('');
  }

  function runHTML(d) {
    const r = runs[d.id], total = d.brief ? fits(d).length : 0, n = doneCount(d);
    const bad = Object.keys(d.w.fails).filter(id => !d.data[id]);
    const pct = total ? Math.round(100 * n / total) : 0;
    const cost = d.w.cost && d.w.cost.calls ? ` · about $${d.w.cost.usd.toFixed(2)} so far (${d.w.cost.calls} requests)` : '';
    const line = r ? (r.phase === 'plan' ? 'Planning the topic: facts, words, pieces and the reading passage… (1–3 minutes)'
      : `Writing… ${n} of ${total} done${r.busy.size ? ` · now: ${[...r.busy].join(', ')}` : ''}`)
      : d.w.status === 'ready' ? `Done: ${n} activities written${bad.length ? `, ${bad.length} could not be written` : ''}. Look it over, then save it.`
        : `Stopped: ${n} of ${total || '…'} written.${d.w.error ? ' ' + esc(d.w.error) : ''}`;
    const chips = WS.parts.filter(p => (p.format || 'standard') === fmtOf(d)).map(p => `<div class="wpart"><b>Part ${p.n}</b>${p.styles.map(s => {
      const st = d.w.skip[s.id] ? 'skip' : d.data[s.id] ? 'done' : r && r.busy.has(s.id) ? 'busy' : d.w.fails[s.id] ? 'bad' : 'wait';
      const tip = `${s.id} · ${s.style}${s.v ? ' — ' + s.v : ''}${st === 'skip' ? ` — left out: ${d.w.skip[s.id]}` : st === 'bad' ? ` — could not be written: ${d.w.fails[s.id]}` : st === 'done' ? ' — click to look at it' : ''}`;
      return `<button type="button" class="wchip ${st}" data-id="${esc(d.id)}" data-sid="${s.id}" title="${esc(tip)}">${s.id}</button>`;
    }).join('')}</div>`).join('');
    const b = d.brief;
    return `<div class="wrunhead"><span class="wicon big">${esc(d.icon)}</span><div><h2>${esc(d.name)}</h2><p class="soft">${esc(d.grade)}${d.about ? ' · ' + esc(d.about) : ''}</p></div></div>
      <p class="status${r ? ' busy' : d.w.status === 'ready' ? ' good' : ''}">${line}${cost}${r && r.note ? ` · ${esc(r.note)}` : ''}</p>
      <div class="wbar"><i style="width:${pct}%"></i></div>
      <div class="wchips">${chips}</div>
      <p class="wlegend"><i class="wchip done"></i>written <i class="wchip busy"></i>writing <i class="wchip wait"></i>waiting <i class="wchip bad"></i>problem <i class="wchip skip"></i>left out (does not fit)</p>
      ${b ? `<details class="wplan"><summary>What Claude planned</summary>
        <p>${esc(b.summary || '')}</p>
        ${(b.pieces || []).length ? `<p><b>Pieces to hear:</b> ${b.pieces.map(p => `<i>${esc(p.title)}</i> (${esc(p.by)})`).join(', ')}</p>` : ''}
        ${(b.words || []).length ? `<p><b>Key words:</b> ${b.words.map(w => esc(w.w)).join(', ')}</p>` : ''}
        ${(b.people || []).length ? `<p><b>People:</b> ${b.people.map(p => esc(p.name)).join(', ')}</p>` : ''}
        <p><b>Music focus:</b> ${esc(b.music || '')}</p>
        ${b.passage && b.passage.paras.length ? `<p><b>Reading passage:</b> “${esc(b.passage.kid)}”, ${b.passage.paras.length} paragraphs</p>` : ''}
        <p class="soft">${(b.facts || []).length} facts${(b.careful || []).length ? ` · ${b.careful.length} easy-to-get-wrong fact${b.careful.length === 1 ? '' : 's'} stated right` : ''}</p>
      </details>` : ''}
      <div class="mrow wrunacts">
        ${r ? `<button type="button" class="btn-ghost wr-stop" data-id="${esc(d.id)}">⏸ Stop</button>` : ''}
        ${!r && d.w.status !== 'ready' ? `<button type="button" class="btn-ghost wr-go" data-id="${esc(d.id)}">▶ Continue writing</button>` : ''}
        ${!r && bad.length ? `<button type="button" class="btn-ghost wr-retry" data-id="${esc(d.id)}" title="Write the ones with problems again">↻ Try ${bad.length > 4 ? `the ${bad.length}` : bad.join(', ')} again</button>` : ''}
        ${n ? `<button type="button" class="btn-ghost wr-open" data-id="${esc(d.id)}">Look it over in Step 2 →</button>` : ''}
        ${!r && n ? `<button type="button" class="primary wr-save" data-id="${esc(d.id)}">💾 Save to the app folder</button>` : ''}
      </div>`;
  }

  /* progress shows in Step 1, and as a banner on the draft's library page in Step 2 */
  function refresh(d) {
    if (A().view() === 'topic') {
      if (d && (lastShown === d.id || !lastShown)) {
        const box = $('#wrRun');
        if (box) box.innerHTML = runHTML(d); else render();
      }
      const list = $('#studio .wlist');
      if (list) list.innerHTML = topicRows();
    } else if (A().view() === 'choose' && d && A().curTopic() === d) {
      const bar = $('#library .draftbar');
      if (bar) bar.outerHTML = bannerHTML(d);
    }
  }

  function bannerHTML(d) {
    const r = runs[d.id], n = doneCount(d), bad = Object.keys(d.w.fails).filter(id => !d.data[id]).length;
    const shown = $$('#library .card').length;
    return `<div class="draftbar"><div><b>📝 Draft</b> — written by Claude, not saved yet. ${r ? `Writing: ${n} of ${d.brief ? fits(d).length : '…'} done.` : `${n} activities${bad ? `, ${bad} could not be written` : ''}.`}
        Read each activity; <b>↻ Write again</b> on a card redoes it.</div>
      <div class="dbacts">${r && n > shown ? `<button type="button" class="btn-ghost wr-more" data-id="${esc(d.id)}">Show the ${n - shown} new ones</button>` : ''}
        ${r ? `<button type="button" class="btn-ghost wr-step1">Progress in Step 1</button>` : `<button type="button" class="primary wr-save" data-id="${esc(d.id)}">💾 Save to the app folder</button><button type="button" class="btn-ghost wr-discard" data-id="${esc(d.id)}">🗑 Discard</button>`}</div></div>`;
  }
  function decorateLibrary(d) {
    $$('#library .card').forEach(card => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'wr-redo'; b.dataset.id = d.id; b.dataset.sid = card.dataset.sid;
      b.title = 'Ask Claude to write this activity again';
      b.textContent = '↻ Write again';
      const line = card.querySelector('.act > header .style');   // beside the style name, inside the card
      if (line) line.appendChild(b); else card.prepend(b);
    });
  }

  function askRedo(d, sid) {
    const s = WS.byId[sid];
    const m = A().modal(`<button type="button" class="x" aria-label="Close">×</button>
      <h2>↻ Write ${esc(sid)} again</h2>
      <p class="sub">${esc(s.style)}${s.v ? ' — ' + esc(s.v) : ''} · ${esc(d.name)}</p>
      <label class="lab" for="wrRedoNote">Anything to change? <span class="soft">(optional)</span></label>
      <textarea id="wrRedoNote" rows="2" placeholder="e.g. easier words · more about the cello · different questions"></textarea>
      <div class="mrow"><button type="button" class="btn-ghost x">Cancel</button><button type="button" class="primary" id="wrRedoGo">Write it again</button></div>`);
    $('#wrRedoNote', m).focus();
    $('#wrRedoGo', m).onclick = () => redo(d, sid, $('#wrRedoNote', m).value.trim());
  }

  function goLook(d, sid) {
    lastShown = d.id;
    if (A().curTopic() !== d) A().setTopic(d.id); else A().buildLibrary();
    A().setView('choose');
    if (sid) setTimeout(() => { const c = $(`#library .card[data-sid="${sid}"]`); if (c) { c.scrollIntoView({ block: 'start' }); c.classList.add('glow'); } }, 60);
  }

  /* ============================================================ events */
  function wire() {
    document.addEventListener('submit', e => {
      if (e.target.id !== 'wrForm') return;
      e.preventDefault();
      const topic = $('#wrTopic').value.trim(), age = $('#wrAge').value, notes = $('#wrNotes').value.trim();
      localStorage.setItem(LSF, JSON.stringify({ topic: '', age, notes: '' }));
      if (!topic) { $('#wrTopic').focus(); A().toast('Type a topic first.'); return; }
      if (!A().settings().apiKey) { A().openSettings(); return; }
      start({ topic, age, notes });
    });
    document.addEventListener('input', e => {
      if (!e.target.closest('#wrForm')) return;
      localStorage.setItem(LSF, JSON.stringify({ topic: $('#wrTopic').value, age: $('#wrAge').value, notes: $('#wrNotes').value }));
    });
    document.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset.id && drafts[b.dataset.id], t = b.dataset.id && WS.topicById[b.dataset.id];
      if (b.matches('.wr-open') && t) goLook(t);
      else if (b.matches('.wchip') && d && d.data[b.dataset.sid]) goLook(d, b.dataset.sid);
      else if (b.matches('.wr-show') && d) { lastShown = d.id; render(); }
      else if (b.matches('.wr-go') && d) { lastShown = d.id; render(); run(d); }
      else if (b.matches('.wr-retry') && d) { lastShown = d.id; const ids = Object.keys(d.w.fails).filter(id => !d.data[id]); d.w.fails = {}; render(); run(d, ids); }
      else if (b.matches('.wr-stop') && d && runs[d.id]) { runs[d.id].stop = true; runs[d.id].note = 'stopping after the activities being written now…'; refresh(d); }
      else if (b.matches('.wr-save') && d) saveDraft(d);
      else if (b.matches('.wr-discard') && d) discard(d);
      else if (b.matches('.wr-redo') && d) { if (runs[d.id]) A().toast('Wait until it finishes writing (or press Stop in Step 1).'); else askRedo(d, b.dataset.sid); }
      else if (b.matches('.wr-more') && d) keepScroll(() => A().buildLibrary());
      else if (b.matches('.wr-step1')) A().setView('topic');
      else if (b.matches('.wr-folder')) askFolder(null);
    });
    window.addEventListener('beforeunload', e => { if (Object.keys(runs).length) { e.preventDefault(); e.returnValue = ''; } });
  }

  /* ============================================================ start */
  async function init() {
    try { drafts = JSON.parse(localStorage.getItem(LSD)) || {}; } catch (e) { drafts = {}; }
    Object.values(drafts).forEach(d => {
      if (WS.topicById[d.id]) { delete drafts[d.id]; return; }   // saved since (its file now loads)
      d.draft = d.w.status !== 'saved';                           // 'saved' = written into the folder, not on this page yet
      if (!d.draft) { d.made = d.made || today(); WS.topic(d); return; }
      if (d.w.status === 'writing') d.w.status = 'stopped';      // the tab closed while it was writing
      WS.topic(d);
    });
    try {
      const r = await fetch('api/studio', { cache: 'no-store' });
      studio = r.ok ? await r.json() : null;
      if (!studio || !studio.ok) studio = null;
    } catch (e) { studio = null; }
    if (!studio && canPick()) folder = (await loadFolder()) || null;
    wire();
  }

  WS.writer = { init, render, bannerHTML, decorateLibrary, debug: { drafts: () => drafts, runs: () => runs, fileText, planTopic, writeActivity, askFor, writeSystem, PLAN_SCHEMA, PLAN_SYSTEM, formatOfAge, studio: () => studio, folder: () => folder, saveToFolder, folderProblem, start, run } };
})();
