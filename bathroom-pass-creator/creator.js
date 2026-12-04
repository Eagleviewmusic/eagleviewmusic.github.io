/* Bathroom Pass Creator
   Builds a one-file bathroom pass (index.html) from pass-template.html.
   Nothing here is sent anywhere except the optional test row, which goes
   straight to the school's own Google Form. Work in progress is saved in
   this browser only. */
(function () {
  'use strict';

  /* ===== The shared template form =====================================
     "Bathroom Pass Google Form" in the FCPS account.
     - copyUrl: https://docs.google.com/forms/d/<EDIT_ID>/copy. The edit id is
       the one in the address bar while editing, not the /d/e/ responder id.
     - entries: the six entry numbers. Because copies keep them, a plain
       responder link from a principal's copy is enough. */
  var TEMPLATE_FORM = {
    // The template's responder id (the part after /forms/d/e/). Used only to
    // stop a principal from connecting the shared template instead of a copy.
    publishedId: '1FAIpQLSf9yfdOjub6ZE8t0rRJCCMqFs8HmfMTQsEWYHeGf0xzhGqhZA',
    copyUrl: 'https://docs.google.com/forms/d/1MUs1Wj86cyR0ObD9Br_9bYgOXb13werQh2dHk2YDEfk/copy',
    // Read from the published template on 2026-12-03. They are the same numbers
    // as the Eagle View form it was copied from, so a copy keeps them.
    entries: {
      student1: 'entry.2003066211', student2: 'entry.872434750', grade: 'entry.208129474',
      teacher: 'entry.625481236', color: 'entry.308708653', action: 'entry.1553351055'
    }
  };

  var KEYS = ['student1', 'student2', 'grade', 'teacher', 'color', 'action'];
  var QUESTION = {
    student1: 'Student 1 Name', student2: 'Student 2 Name', grade: 'Grade Level',
    teacher: 'Teacher Name', color: 'Bathroom Color', action: 'Action'
  };
  var PALETTE = [
    ['Red', '#ef4444'], ['Orange', '#f97316'], ['Yellow', '#facc15'], ['Green', '#22c55e'], ['Teal', '#14b8a6'],
    ['Blue', '#3b82f6'], ['Purple', '#8b5cf6'], ['Pink', '#ec4899'], ['Brown', '#92400e'], ['Gray', '#6b7280']
  ];
  var STD_GRADES = [{ id: 'k', name: 'K', label: 'Kindergarten' }];
  for (var gi = 1; gi <= 12; gi++) STD_GRADES.push({ id: 'g' + gi, name: ordinal(gi) });
  var STEPS = [
    { id: 'form', label: 'Google Form' }, { id: 'school', label: 'School' }, { id: 'grades', label: 'Grades' },
    { id: 'classes', label: 'Classes' }, { id: 'bathrooms', label: 'Bathrooms' }, { id: 'students', label: 'Buddies' },
    { id: 'download', label: 'Download' }
  ];
  var STORE = 'bathroomPassCreator:v1';

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ordinal(n) {
    var t = n % 100;
    return n + (t >= 11 && t <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));
  }
  function colorName(hex) {
    for (var i = 0; i < PALETTE.length; i++) if (PALETTE[i][1].toLowerCase() === String(hex).toLowerCase()) return PALETTE[i][0];
    return '';
  }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function iconButton(label, onClick) {
    var b = el('button', 'icon-btn', '×');
    b.type = 'button';
    b.title = label;
    b.setAttribute('aria-label', label);
    b.onclick = onClick;
    return b;
  }

  /* ===== Grades (helpers that work on any state object) =============== */
  function normGrade(g) {
    var s = String(g || '').trim();
    if (!s) return '';
    if (/^(k|kg|kinder|kindergarten)$/i.test(s)) return 'K';
    var words = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
    var w = s.toLowerCase().replace(/\s*grade\s*/g, ' ').trim();
    if (words.indexOf(w) >= 0) s = String(words.indexOf(w) + 1);
    var m = s.match(/^(?:grade\s*)?(\d{1,2})\s*(st|nd|rd|th)?(\s*grade)?$/i);
    if (m) return ordinal(Number(m[1]));
    return s;
  }
  function stdByName(name) {
    var n = normGrade(name).toLowerCase();
    return STD_GRADES.filter(function (g) { return g.name.toLowerCase() === n; })[0] || null;
  }
  function stdIndex(id) {
    for (var i = 0; i < STD_GRADES.length; i++) if (STD_GRADES[i].id === id) return i;
    return 100;
  }
  function sortGradesIn(s) {
    s.grades.sort(function (a, b) { return (a.std ? stdIndex(a.id) : 100) - (b.std ? stdIndex(b.id) : 100); });
  }
  function ensureGradeIn(s, name) {
    var std = stdByName(name);
    if (std) {
      var have = s.grades.filter(function (g) { return g.id === std.id; })[0];
      if (have) return have;
      var g = { id: std.id, name: std.name, std: true };
      s.grades.push(g);
      sortGradesIn(s);
      return g;
    }
    var clean = String(name).trim().slice(0, 24);
    var found = s.grades.filter(function (x) { return x.name.trim().toLowerCase() === clean.toLowerCase(); })[0];
    if (found) return found;
    var custom = { id: uid(), name: clean, std: false };
    s.grades.push(custom);
    return custom;
  }
  function gradeLabel(g) {
    if (!g) return '';
    if (g.id === 'k') return 'Kindergarten';
    if (g.std) return g.name + ' grade';
    return g.name.trim() || 'Unnamed group';
  }

  /* ===== State ======================================================== */
  function defaults() {
    return {
      step: 'form', visited: {}, formLink: '', form: null, tested: false,
      school: { name: '', welcome: '', primary: '#1e3a8a', accent: '#f59e0b', background: '', logo: '' }, // background '' = automatic
      buddy: 'optional',
      grades: [],      // [{ id, name, std }]
      classes: [],     // [{ id, name, grade, off: [bathroom ids] }]
      useBathrooms: false, // the switch at the top of step 5: do students choose a bathroom?
      bathrooms: [],   // [{ id, name, color }]
      gradeOff: {}     // { gradeId: [bathroom ids turned off for the whole grade] }
    };
  }
  /* Brings saved work or a pass file from any version into today's shape.
     Version 1 had "passes" (one per class) and classes with a teacher, a
     grade name and a pass. */
  function migrate(v) {
    v = v || {};
    var s = Object.assign(defaults(), v);
    s.school = Object.assign(defaults().school, v.school || {});
    s.visited = v.visited && typeof v.visited === 'object' ? v.visited : {};
    if (!Array.isArray(v.bathrooms) && Array.isArray(v.passes)) {
      s.bathrooms = v.passes.map(function (p) {
        return { id: p.id || uid(), name: (p.name || '') + (p.where ? ' – ' + p.where : ''), color: p.color || '#6b7280' };
      });
      s.grades = [];
      s.gradeOff = {};
      s.classes = [];
      (Array.isArray(v.classes) ? v.classes : []).forEach(function (c) {
        var name = String(c.teacher || c.name || '').trim();
        if (!name) return;
        var g = ensureGradeIn(s, c.grade || 'All classes');
        var off = c.pass ? s.bathrooms.filter(function (b) { return b.id !== c.pass; }).map(function (b) { return b.id; }) : [];
        s.classes.push({ id: uid(), name: name, grade: g.id, off: off });
      });
    }
    delete s.passes;
    s.grades = (Array.isArray(s.grades) ? s.grades : []).filter(function (g) { return g && g.id; })
      .map(function (g) { return { id: g.id, name: String(g.name || ''), std: !!g.std }; });
    s.bathrooms = (Array.isArray(s.bathrooms) ? s.bathrooms : []).filter(Boolean)
      .map(function (b) { return { id: b.id || uid(), name: String(b.name || ''), color: b.color || '#6b7280' }; });
    /* Saved work and pass files from before the switch: on if they listed bathrooms. */
    s.useBathrooms = typeof v.useBathrooms === 'boolean' ? v.useBathrooms : s.bathrooms.length > 0;
    s.classes = (Array.isArray(s.classes) ? s.classes : []).filter(Boolean).map(function (c) {
      return { id: c.id || uid(), name: String(c.name != null ? c.name : (c.teacher || '')), grade: c.grade, off: Array.isArray(c.off) ? c.off : [] };
    });
    s.gradeOff = s.gradeOff && typeof s.gradeOff === 'object' && !Array.isArray(s.gradeOff) ? s.gradeOff : {};
    if (s.step === 'passes') s.step = 'bathrooms';
    if (!STEPS.some(function (x) { return x.id === s.step; })) s.step = 'form';
    sortGradesIn(s);
    return s;
  }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(STORE));
      if (v && v.school) return migrate(v);
    } catch (e) { /* fall through */ }
    return defaults();
  }
  var S = load();
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(S)); }
    catch (e) { toast('Your work could not be saved in this browser. The school picture may be too large.'); }
  }
  function changed() {
    save();
    renderStepper();
    schedulePreview();
  }
  function gradeById(id) { return S.grades.filter(function (g) { return g.id === id; })[0] || null; }
  function bathById(id) { return S.bathrooms.filter(function (b) { return b.id === id; })[0] || null; }
  /* The bathrooms that go into the pass: none while the switch is off.
     The list itself is kept, so turning the switch back on brings it back. */
  function liveBaths() { return S.useBathrooms ? S.bathrooms : []; }
  function liveClasses() { return S.classes.filter(function (c) { return c.name.trim() && gradeById(c.grade); }); }
  function allowedFor(c) {
    var off = (S.gradeOff[c.grade] || []).concat(c.off || []);
    return S.bathrooms.filter(function (b) { return off.indexOf(b.id) < 0; });
  }

  /* ===== Toast ======================================================== */
  var toastTimer = null;
  function toast(text) {
    var t = $('toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 4200);
  }

  /* ===== Reading the form link ======================================== */
  function parseFormLink(raw) {
    var s = String(raw || '').trim();
    if (!s) return { state: 'empty' };
    if (/(^|\/\/|\.)forms\.gle\//i.test(s) || /^forms\.gle/i.test(s)) {
      return { state: 'bad', title: 'That is a short link.',
        text: 'Short links (forms.gle) hide the form\'s address. Use the pre-filled link steps above instead.' };
    }
    var u;
    try { u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s); }
    catch (e) { return { state: 'bad', title: 'That doesn\'t look like a web address.', text: 'Copy the whole link from Google Forms and paste it here.' }; }
    if (!/(^|\.)docs\.google\.com$/i.test(u.hostname)) {
      return { state: 'bad', title: 'That isn\'t a Google Forms link.', text: 'The link should start with https://docs.google.com/forms/' };
    }
    var m = u.pathname.match(/\/forms\/(?:u\/\d+\/)?d\/e\/([A-Za-z0-9_-]{20,})(?:\/|$)/);
    if (!m) {
      if (/\/forms\/(?:u\/\d+\/)?d\/[A-Za-z0-9_-]+\/edit/.test(u.pathname)) {
        return { state: 'bad', title: 'That is the link for editing your form.',
          text: 'Students\' answers need the form\'s other link. Follow the steps above to get it.' };
      }
      return { state: 'bad', title: 'We couldn\'t find a form in that link.', text: 'Follow the steps above and paste the link Google gives you.' };
    }
    var id = m[1];
    if (TEMPLATE_FORM.publishedId && id === TEMPLATE_FORM.publishedId) {
      return { state: 'bad', title: 'That is the shared template form, not your copy.',
        text: 'Make your own copy first (part A above), then paste the link from your copy. Your copy is the one that saves your school\'s records.' };
    }
    var found = [];
    u.searchParams.forEach(function (value, key) {
      if (/^entry\.\d+$/.test(key)) found.push({ key: key, value: value.trim() });
    });
    if (!found.length) {
      if (TEMPLATE_FORM.entries) return { state: 'ok', id: id, entries: Object.assign({}, TEMPLATE_FORM.entries), source: 'template' };
      return { state: 'bad', title: 'This link has your form, but not its questions.',
        text: 'Use Get pre-filled link and type 1 to 6 in the boxes, as the steps above show.' };
    }
    var entries = {};
    // 1. The numbers 1 to 6 typed into the boxes.
    found.forEach(function (f) { if (/^[1-6]$/.test(f.value)) entries[KEYS[Number(f.value) - 1]] = f.key; });
    // 2. Otherwise, the question's own words typed into the boxes.
    if (Object.keys(entries).length < 6) {
      var byWords = {};
      found.forEach(function (f) {
        var v = f.value.toLowerCase(), k = null;
        if (/student\s*1|first/.test(v)) k = 'student1';
        else if (/student\s*2|buddy|second/.test(v)) k = 'student2';
        else if (/grade/.test(v)) k = 'grade';
        else if (/teacher|class/.test(v)) k = 'teacher';
        else if (/colou?r|bathroom|pass/.test(v)) k = 'color';
        else if (/action/.test(v)) k = 'action';
        if (k && !byWords[k]) byWords[k] = f.key;
      });
      if (Object.keys(byWords).length > Object.keys(entries).length) entries = byWords;
    }
    // 3. Otherwise, six boxes in question order.
    if (Object.keys(entries).length < 6 && found.length === 6) {
      entries = {};
      found.forEach(function (f, i) { entries[KEYS[i]] = f.key; });
    }
    var missing = KEYS.filter(function (k) { return !entries[k]; });
    if (missing.length) {
      return { state: 'bad', title: 'We found ' + (6 - missing.length) + ' of the 6 questions.',
        text: 'Missing: ' + missing.map(function (k) { return QUESTION[k]; }).join(', ') +
          '. Google leaves out any box you leave empty, so make the pre-filled link again with a number in every box.' };
    }
    return { state: 'ok', id: id, entries: entries, source: 'prefilled' };
  }

  function renderLinkStatus() {
    var box = $('link-status');
    box.className = 'status';
    box.replaceChildren();
    if (S.form) {
      box.classList.add('good');
      box.append(el('strong', '', 'Your form is connected.'),
        el('span', '', S.form.source === 'prefilled' ? 'Found your form and all six questions.' : 'Found your form.'));
    } else {
      var r = parseFormLink(S.formLink);
      if (r.state === 'bad') {
        box.classList.add('bad');
        box.append(el('strong', '', r.title), el('span', '', r.text));
      }
    }
    $('test-btn').disabled = !S.form;
  }

  /* ===== Test row ===================================================== */
  var testSentAt = null;
  function renderTest() {
    var box = $('test-status');
    box.className = 'status';
    box.replaceChildren();
    if (!S.form) return;
    if (S.tested) {
      box.classList.add('good');
      box.append(el('strong', '', 'Your form works.'), el('span', '', 'You can delete the TEST row from your spreadsheet.'));
      return;
    }
    if (testSentAt === 'failed') {
      box.classList.add('bad');
      box.append(el('strong', '', 'This computer could not reach Google Forms.'), el('span', '', 'Check your internet connection and try again.'));
      return;
    }
    if (typeof testSentAt === 'number') {
      box.append(el('strong', '', 'A test row was sent at ' + new Date(testSentAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.'),
        el('span', '', 'Open your form\'s spreadsheet (or its Responses tab). Do you see a row that says TEST?'));
      var actions = el('div', 'actions');
      var yes = el('button', 'btn primary small', 'Yes, I see it');
      var no = el('button', 'btn small', 'No, nothing came');
      yes.type = no.type = 'button';
      yes.onclick = function () { S.tested = true; changed(); renderTest(); };
      no.onclick = function () { testSentAt = 'missing'; renderTest(); };
      actions.append(yes, no);
      box.append(actions);
      return;
    }
    if (testSentAt === 'missing') {
      box.classList.add('warn');
      box.append(el('strong', '', 'Here is what usually fixes it:'));
      var ol = el('ol');
      [
        'Wait a minute and refresh the spreadsheet. Then check the form\'s Responses tab too.',
        'Make sure the form is published and that anyone with the link can respond, not only people in your school.',
        'Check that all six questions are still Short answer.',
        'Copy the responder link again, paste it above, and send another test row.'
      ].forEach(function (t) { ol.append(el('li', '', t)); });
      box.append(ol);
    }
  }
  function sendTest() {
    if (!S.form) return;
    var vals = { student1: 'TEST (you can delete this row)', grade: 'TEST', teacher: 'TEST', color: 'TEST', action: 'TEST' };
    var body = new URLSearchParams();
    KEYS.forEach(function (k) { if (vals[k]) body.append(S.form.entries[k], vals[k]); });
    var btn = $('test-btn');
    btn.disabled = true;
    fetch('https://docs.google.com/forms/d/e/' + encodeURIComponent(S.form.id) + '/formResponse', {
      method: 'POST', mode: 'no-cors', body: body
    }).then(function () { testSentAt = Date.now(); }, function () { testSentAt = 'failed'; })
      .then(function () { btn.disabled = false; S.tested = false; changed(); renderTest(); });
  }

  /* ===== Step 1: form ================================================= */
  /* Copies text, with a fallback for browsers that block the clipboard. */
  function copyToClipboard(text, input, btn) {
    var label = btn.textContent;
    var done = function () {
      btn.textContent = 'Copied \u2713';
      btn.classList.add('copied');
      clearTimeout(btn.copiedTimer);
      btn.copiedTimer = setTimeout(function () { btn.textContent = label; btn.classList.remove('copied'); }, 2000);
    };
    var byHand = function () {
      input.focus();
      input.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      if (ok) done(); else toast('The link is selected. Press Ctrl+C (\u2318C on a Mac) to copy it.');
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, byHand);
    else byHand();
  }
  /* "How it works" folds into its ⓘ; this device remembers. */
  function setupHowTo() {
    var KEY = STORE + ':howtoFolded', box = $('howto'), btn = $('howto-toggle');
    var show = function (folded) {
      box.classList.toggle('folded', folded);
      btn.setAttribute('aria-expanded', folded ? 'false' : 'true');
      btn.title = folded ? 'Show how it works' : 'Fold this away';
    };
    var folded = false;
    try { folded = localStorage.getItem(KEY) === '1'; } catch (e) { /* storage blocked */ }
    show(folded);
    btn.onclick = function () {
      folded = !box.classList.contains('folded');
      show(folded);
      try { folded ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
    };
  }
  function setupFormStep() {
    if (TEMPLATE_FORM.copyUrl) {
      $('copy-ready').hidden = false;
      $('copy-missing').hidden = true;
      $('copy-link').href = TEMPLATE_FORM.copyUrl;
      /* The same link, to copy and open in another browser or profile. */
      var url = $('copy-url'), copyBtn = $('copy-url-btn');
      url.value = TEMPLATE_FORM.copyUrl;
      url.addEventListener('focus', function () { url.select(); });
      url.addEventListener('click', function () { url.select(); });
      copyBtn.onclick = function () { copyToClipboard(TEMPLATE_FORM.copyUrl, url, copyBtn); };
    }
    setupHowTo();
    var prefill = [
      'In your form, click the <b>⋮</b> menu at the top right and choose <b>Get pre-filled link</b>.',
      'Type <b>1</b>, <b>2</b>, <b>3</b>, <b>4</b>, <b>5</b> and <b>6</b> in the six boxes, one number per box, from top to bottom.',
      'Click <b>Get link</b>, then <b>Copy link</b>, and paste it below.'
    ];
    document.querySelectorAll('.prefill-steps').forEach(function (ol) {
      ol.innerHTML = prefill.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    });
    if (TEMPLATE_FORM.entries) {
      $('link-simple').hidden = false;
      $('link-prefill').hidden = true;
      $('form-link').placeholder = 'https://docs.google.com/forms/d/e/…/viewform';
    }
    var input = $('form-link');
    input.value = S.formLink;
    input.addEventListener('input', function () {
      S.formLink = input.value;
      var r = parseFormLink(S.formLink);
      var before = S.form && S.form.id + JSON.stringify(S.form.entries);
      S.form = r.state === 'ok' ? { id: r.id, entries: r.entries, source: r.source, link: S.formLink.trim() } : null;
      var after = S.form && S.form.id + JSON.stringify(S.form.entries);
      if (before !== after) { S.tested = false; testSentAt = null; }
      renderLinkStatus();
      renderTest();
      changed();
    });
    $('test-btn').onclick = sendTest;
  }

  /* ===== Step 2: school =============================================== */
  /* The automatic background is a soft blend of the two school colors;
     the picker shows its middle shade (the pass uses the same recipe). */
  function autoBackground() {
    var a = normHex(S.school.accent) || '#f59e0b';
    var c = [1, 3, 5].map(function (i) { return Math.round(255 + (parseInt(a.substr(i, 2), 16) - 255) * 0.1); });
    return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  }
  function normHex(v) {
    var s = String(v || '').trim().replace(/^#?/, '#');
    if (/^#[0-9a-f]{3}$/i.test(s)) s = '#' + s.slice(1).split('').map(function (c) { return c + c; }).join('');
    return /^#[0-9a-f]{6}$/i.test(s) ? s.toLowerCase() : null;
  }
  function initials(name) {
    var words = String(name || '').trim().split(/\s+/).filter(function (w) {
      return w && !/^(elementary|middle|high|school|es|ms|hs|the|of|academy|center)$/i.test(w);
    });
    return words.slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join('');
  }
  function renderLogo() {
    var box = $('logo-box');
    box.replaceChildren();
    if (S.school.logo) {
      var img = new Image();
      img.alt = 'School picture';
      img.src = S.school.logo;
      box.append(img);
    } else {
      box.textContent = initials(S.school.name) || '?';
    }
    $('logo-remove').hidden = !S.school.logo;
  }
  function setupSchoolStep() {
    var name = $('school-name'), welcome = $('school-welcome');
    name.value = S.school.name;
    welcome.value = S.school.welcome;
    name.addEventListener('input', function () { S.school.name = name.value; renderLogo(); changed(); });
    welcome.addEventListener('input', function () { S.school.welcome = welcome.value; changed(); });
    /* Background: blank means automatic (a soft blend of the two colors). */
    var showBackground = function (typing) {
      var own = normHex(S.school.background);
      $('c-bg').value = own || autoBackground();
      if (!typing) $('c-bg-hex').value = own ? own.toUpperCase() : ''; /* never rewrite the box mid-typing */
      $('c-bg-auto').hidden = !own;
      $('c-bg-note').textContent = own
        ? 'Fills the page behind the cards.'
        : 'Automatic: a soft blend of your two colors. Pick a color to choose your own.';
    };
    var showColors = function () {
      [['primary', 'c-primary'], ['accent', 'c-accent']].forEach(function (pair) {
        $(pair[1]).value = S.school[pair[0]];
        $(pair[1] + '-hex').value = S.school[pair[0]].toUpperCase();
      });
      showBackground();
    };
    $('c-bg').addEventListener('input', function () { S.school.background = $('c-bg').value; showBackground(); changed(); });
    $('c-bg-hex').addEventListener('input', function () {
      var raw = $('c-bg-hex').value.trim(), v = normHex(raw);
      if (!raw) { S.school.background = ''; showBackground(true); changed(); }
      else if (v) { S.school.background = v; showBackground(true); changed(); }
    });
    $('c-bg-hex').addEventListener('blur', function () { showBackground(); });
    $('c-bg-auto').onclick = function () { S.school.background = ''; showBackground(); changed(); };
    showBackground();
    /* The button between the colors flips them, to see the pass both ways. */
    $('swap-colors').onclick = function () {
      var b = $('swap-colors'), main = S.school.primary;
      S.school.primary = S.school.accent;
      S.school.accent = main;
      showColors();
      b.classList.remove('spin');
      void b.offsetWidth;
      b.classList.add('spin');
      changed();
      schedulePreview(true); /* redraw at once, not after the usual pause */
    };
    [['primary', 'c-primary'], ['accent', 'c-accent']].forEach(function (pair) {
      var key = pair[0], picker = $(pair[1]), hex = $(pair[1] + '-hex');
      picker.value = S.school[key];
      hex.value = S.school[key].toUpperCase();
      picker.addEventListener('input', function () { S.school[key] = picker.value; hex.value = picker.value.toUpperCase(); showBackground(); changed(); });
      hex.addEventListener('input', function () {
        var v = normHex(hex.value);
        if (v) { S.school[key] = v; picker.value = v; showBackground(); changed(); }
      });
      hex.addEventListener('blur', function () { hex.value = S.school[key].toUpperCase(); });
    });
    $('logo-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var max = 240, scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * scale));
        c.height = Math.max(1, Math.round(img.naturalHeight * scale));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        S.school.logo = c.toDataURL('image/png');
        URL.revokeObjectURL(url);
        renderLogo();
        changed();
      };
      img.onerror = function () { URL.revokeObjectURL(url); toast('That picture could not be opened. Try a PNG or JPG.'); };
      img.src = url;
    });
    $('logo-remove').onclick = function () { S.school.logo = ''; renderLogo(); changed(); };
    renderLogo();
  }

  /* ===== Step 3: grades =============================================== */
  function removeGrade(id) {
    var g = gradeById(id);
    if (!g) return true;
    var n = S.classes.filter(function (c) { return c.grade === id; }).length;
    if (n && !confirm('Remove ' + gradeLabel(g) + '? Its ' + plural(n, 'class', 'classes') + ' will be removed too.')) return false;
    S.grades = S.grades.filter(function (x) { return x.id !== id; });
    S.classes = S.classes.filter(function (c) { return c.grade !== id; });
    delete S.gradeOff[id];
    return true;
  }
  function addStd(std) {
    if (gradeById(std.id)) return;
    S.grades.push({ id: std.id, name: std.name, std: true });
    sortGradesIn(S);
  }
  function renderGradesStep() {
    var box = $('grade-checks');
    box.replaceChildren();
    STD_GRADES.forEach(function (std) {
      var on = !!gradeById(std.id);
      var label = el('label', 'gcheck' + (on ? ' on' : '') + (std.id === 'k' ? ' wide' : ''));
      var cb = el('input');
      cb.type = 'checkbox';
      cb.checked = on;
      cb.addEventListener('change', function () {
        if (cb.checked) addStd(std);
        else if (!removeGrade(std.id)) cb.checked = true;
        renderGradesStep();
        changed();
      });
      label.append(cb, el('span', '', std.label || std.name));
      box.append(label);
    });
    var list = $('custom-list');
    list.replaceChildren();
    S.grades.filter(function (g) { return !g.std; }).forEach(function (g) {
      var row = el('div', 'custom-row');
      var input = el('input', 'input');
      input.value = g.name;
      input.maxLength = 24;
      input.setAttribute('aria-label', 'Group name');
      input.addEventListener('input', function () { g.name = input.value; renderGradeStatus(); changed(); });
      row.append(input, iconButton('Remove ' + (g.name || 'this group'), function () {
        if (removeGrade(g.id)) { renderGradesStep(); changed(); }
      }));
      list.append(row);
    });
    renderGradeStatus();
  }
  function gradeProblems() {
    if (!S.grades.length) return 'Check at least one grade, or add your own group.';
    if (S.grades.some(function (g) { return !g.name.trim(); })) return 'One of your own groups has no name.';
    return null;
  }
  function renderGradeStatus() {
    var box = $('grade-status'), msg = gradeProblems();
    box.className = 'status ' + (msg ? (S.grades.length ? 'bad' : '') : 'good');
    if (msg) { box.textContent = S.grades.length ? msg : ''; return; }
    box.textContent = S.grades.length === 1
      ? 'One group: ' + gradeLabel(S.grades[0]) + '. Students will go straight to their class.'
      : S.grades.length + (S.grades.some(function (g) { return !g.std; }) ? ' grades and groups: ' : ' grades: ') + S.grades.map(function (g) { return g.name; }).join(', ') + '.';
  }
  function addCustomGrade() {
    var input = $('custom-grade'), name = input.value.trim();
    if (!name) return;
    var before = S.grades.length;
    ensureGradeIn(S, name);
    if (S.grades.length === before) toast(name + ' is already on your list.');
    input.value = '';
    renderGradesStep();
    changed();
    input.focus();
  }
  function setupGradesStep() {
    var ranges = { 'k-6': ['k', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6'], '7-8': ['g7', 'g8'], '9-12': ['g9', 'g10', 'g11', 'g12'] };
    document.querySelectorAll('[data-range]').forEach(function (b) {
      b.onclick = function () {
        var r = b.dataset.range;
        if (r === 'none') {
          S.grades.filter(function (g) { return g.std; }).forEach(function (g) { removeGrade(g.id); });
        } else {
          STD_GRADES.filter(function (g) { return ranges[r].indexOf(g.id) >= 0; }).forEach(addStd);
        }
        renderGradesStep();
        changed();
      };
    });
    $('custom-add-btn').onclick = addCustomGrade;
    $('custom-grade').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addCustomGrade(); } });
    renderGradesStep();
  }

  /* ===== Step 4: classes ============================================== */
  function addClasses(gradeId, text) {
    var names = String(text || '').split(/\r?\n|\t/).map(function (s) { return s.trim(); }).filter(Boolean);
    names.forEach(function (n) { S.classes.push({ id: uid(), name: n.slice(0, 40), grade: gradeId, off: [] }); });
    return names.length;
  }
  function renderClassGroups(focusGrade) {
    var box = $('class-groups');
    box.replaceChildren();
    if (!S.grades.length) {
      var empty = el('div', 'status warn');
      var go = el('button', 'btn small', 'Go to Grades');
      go.type = 'button';
      go.onclick = function () { goTo('grades'); };
      empty.append(el('strong', '', 'Choose your grades first.'), el('span', '', 'Classes are listed under each grade. '), go);
      box.append(empty);
      renderClassStatus();
      return;
    }
    S.grades.forEach(function (g) {
      var mine = S.classes.filter(function (c) { return c.grade === g.id; });
      var group = el('div', 'class-group');
      var head = el('div', 'cg-head');
      head.append(el('h2', '', gradeLabel(g)), el('span', 'cg-count', mine.length ? plural(mine.length, 'choice', 'choices') : 'None yet'));
      var list = el('div', 'cg-list');
      mine.forEach(function (c) {
        var row = el('div', 'cg-row');
        var input = el('input', 'input');
        input.value = c.name;
        input.maxLength = 40;
        input.placeholder = 'Teacher, class or room';
        input.setAttribute('aria-label', 'Class in ' + gradeLabel(g));
        input.addEventListener('input', function () { c.name = input.value; renderClassStatus(); changed(); });
        row.append(input, iconButton('Remove ' + (c.name || 'this class'), function () {
          S.classes = S.classes.filter(function (x) { return x !== c; });
          renderClassGroups();
          changed();
        }));
        list.append(row);
      });
      var add = el('div', 'cg-add');
      var ai = el('input', 'input');
      ai.placeholder = 'Add a teacher, class or room';
      ai.maxLength = 2000;
      ai.dataset.gradeAdd = g.id;
      ai.setAttribute('aria-label', 'Add a class to ' + gradeLabel(g));
      var ab = el('button', 'btn', 'Add');
      ab.type = 'button';
      var doAdd = function (text) {
        if (!addClasses(g.id, text)) return;
        renderClassGroups(g.id);
        changed();
      };
      ai.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); doAdd(ai.value); } });
      ai.addEventListener('paste', function (e) {
        var t = (e.clipboardData || window.clipboardData).getData('text');
        if (/\r?\n|\t/.test(t.trim())) { e.preventDefault(); doAdd(t); }
      });
      ab.onclick = function () { doAdd(ai.value); };
      add.append(ai, ab);
      group.append(head, list, add);
      box.append(group);
    });
    if (focusGrade) {
      var next = box.querySelector('[data-grade-add="' + focusGrade + '"]');
      if (next) next.focus();
    }
    renderClassStatus();
  }
  /* Classes are optional: a grade with none is a choice on its own. */
  function classProblems() {
    if (!S.grades.length) return 'Choose at least one grade first.';
    return null;
  }
  function emptyGrades() {
    return S.grades.filter(function (g) { return !S.classes.some(function (c) { return c.grade === g.id && c.name.trim(); }); });
  }
  function renderClassStatus() {
    var box = $('class-status'), msg = classProblems();
    if (msg) {
      box.className = 'status' + (S.grades.length ? ' warn' : '');
      box.textContent = S.grades.length ? msg : '';
      return;
    }
    var n = liveClasses().length, gaps = emptyGrades();
    box.className = 'status good';
    if (!n) { box.textContent = 'No classes, and that\'s fine: students pick just their grade and go on.'; return; }
    box.textContent = plural(n, 'class', 'classes') + ' in all.' + (gaps.length
      ? ' ' + gaps.map(gradeLabel).join(', ') + (gaps.length === 1 ? ' has' : ' have') + ' no classes, so students there pick just the grade and go on.'
      : '');
  }
  function parseList(text) {
    var added = 0, skipped = 0;
    String(text || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (line, i) {
      var parts = (line.indexOf('\t') >= 0 ? line.split('\t') : line.split(',')).map(function (s) { return s.trim(); });
      var name = parts[0] || '', grade = parts[1] || '';
      if (i === 0 && /^(teacher|class|room|name)/i.test(name) && (!grade || /^grade/i.test(grade))) return;
      if (!name) return;
      var g = null;
      if (grade) g = ensureGradeIn(S, grade);
      else if (S.grades.length === 1) g = S.grades[0];
      if (!g) { skipped++; return; }
      S.classes.push({ id: uid(), name: name.slice(0, 40), grade: g.id, off: [] });
      added++;
    });
    return { added: added, skipped: skipped };
  }
  function setupClassesStep() {
    $('paste-add').onclick = function () {
      var r = parseList($('paste-text').value);
      if (!r.added) {
        toast(r.skipped ? 'Add a grade after each name, like "Meyers, 1st".' : 'Nothing found. Put one class on each line.');
        return;
      }
      $('paste-text').value = '';
      $('paste-box').open = false;
      renderGradesStep();
      renderClassGroups();
      changed();
      toast('Added ' + plural(r.added, 'class', 'classes') + '.' + (r.skipped ? ' ' + plural(r.skipped, 'line had', 'lines had') + ' no grade and ' + (r.skipped === 1 ? 'was' : 'were') + ' skipped.' : ''));
    };
    renderClassGroups();
  }

  /* ===== Step 5: bathrooms ============================================ */
  var paletteFor = null;
  function renderBathSwitch() {
    $('bath-switch').checked = S.useBathrooms;
    $('bath-body').hidden = !S.useBathrooms;
    $('bath-switch-sub').textContent = S.useBathrooms
      ? 'On: students pick a bathroom on the pass.'
      : 'Off: students don\'t pick a bathroom. Each pass computer has one bathroom pass, one trip out at a time.';
  }
  function renderBathrooms() {
    renderBathSwitch();
    var list = $('bath-list');
    list.replaceChildren();
    $('no-bath-note').hidden = S.bathrooms.length > 0;
    $('bath-head').hidden = !S.bathrooms.length;
    S.bathrooms.forEach(function (b) {
      var row = el('div', 'bath-row');
      var sw = el('button', 'swatch');
      sw.type = 'button';
      sw.style.background = b.color;
      sw.setAttribute('aria-label', 'Color of ' + (b.name || 'this bathroom'));
      sw.onclick = function (e) { e.stopPropagation(); openPalette(b, sw); };
      var name = el('input', 'input');
      name.value = b.name;
      name.maxLength = 30;
      name.placeholder = 'e.g. Orange, or Upstairs girls';
      name.setAttribute('aria-label', 'Bathroom name');
      name.addEventListener('input', function () { b.name = name.value; renderAvailHeads(); renderBathStatus(); changed(); });
      row.append(sw, name, iconButton('Remove ' + (b.name || 'this bathroom'), function () {
        S.bathrooms = S.bathrooms.filter(function (x) { return x !== b; });
        Object.keys(S.gradeOff).forEach(function (k) { S.gradeOff[k] = S.gradeOff[k].filter(function (id) { return id !== b.id; }); });
        S.classes.forEach(function (c) { c.off = c.off.filter(function (id) { return id !== b.id; }); });
        renderBathrooms();
        changed();
      }));
      list.append(row);
    });
    renderAvail();
    renderBathStatus();
  }
  function toggleIn(arr, id, on) {
    var i = arr.indexOf(id);
    if (on && i < 0) arr.push(id);
    if (!on && i >= 0) arr.splice(i, 1);
    return arr;
  }
  function renderAvailHeads() {
    document.querySelectorAll('#avail-table thead th[data-bath]').forEach(function (th) {
      var b = bathById(th.dataset.bath);
      if (b) th.querySelector('.bname').textContent = b.name.trim() || 'Unnamed';
    });
  }
  function renderAvail() {
    var block = $('avail-block'), table = $('avail-table');
    block.hidden = !S.bathrooms.length || !S.grades.length;
    table.replaceChildren();
    if (block.hidden) return;
    var thead = el('thead'), hr = el('tr');
    hr.append(el('th', 'corner', ''));
    S.bathrooms.forEach(function (b) {
      var th = el('th');
      th.dataset.bath = b.id;
      var dot = el('span', 'dot');
      dot.style.background = b.color;
      th.append(dot, el('span', 'bname', b.name.trim() || 'Unnamed'));
      hr.append(th);
    });
    thead.append(hr);
    var tbody = el('tbody');
    S.grades.forEach(function (g) {
      var gOff = S.gradeOff[g.id] || [];
      var tr = el('tr', 'grade-row');
      tr.append(el('th', '', gradeLabel(g)));
      S.bathrooms.forEach(function (b) {
        var td = el('td'), cb = el('input');
        cb.type = 'checkbox';
        cb.checked = gOff.indexOf(b.id) < 0;
        cb.setAttribute('aria-label', (b.name || 'Bathroom') + ' for all of ' + gradeLabel(g));
        cb.addEventListener('change', function () {
          S.gradeOff[g.id] = toggleIn(S.gradeOff[g.id] || [], b.id, !cb.checked);
          if (!S.gradeOff[g.id].length) delete S.gradeOff[g.id];
          renderAvail();
          renderBathStatus();
          changed();
        });
        td.append(cb);
        tr.append(td);
      });
      tbody.append(tr);
      S.classes.filter(function (c) { return c.grade === g.id && c.name.trim(); }).forEach(function (c) {
        var r = el('tr', 'class-row');
        r.append(el('th', '', c.name));
        S.bathrooms.forEach(function (b) {
          var td = el('td'), cb = el('input');
          var offForGrade = gOff.indexOf(b.id) >= 0;
          cb.type = 'checkbox';
          cb.checked = !offForGrade && c.off.indexOf(b.id) < 0;
          cb.disabled = offForGrade;
          if (offForGrade) td.title = 'Turned off for all of ' + gradeLabel(g);
          cb.setAttribute('aria-label', (b.name || 'Bathroom') + ' for ' + c.name);
          cb.addEventListener('change', function () {
            toggleIn(c.off, b.id, !cb.checked);
            renderBathStatus();
            changed();
          });
          td.append(cb);
          r.append(td);
        });
        tbody.append(r);
      });
    });
    table.append(thead, tbody);
  }
  function bathProblems() {
    if (!S.useBathrooms || !S.bathrooms.length) return null;
    if (S.bathrooms.some(function (b) { return !b.name.trim(); })) return 'Every bathroom needs a name.';
    var seen = {};
    for (var i = 0; i < S.bathrooms.length; i++) {
      var k = S.bathrooms[i].name.trim().toLowerCase();
      if (seen[k]) return 'Two bathrooms are both called "' + S.bathrooms[i].name.trim() + '". Give each one its own name.';
      seen[k] = true;
    }
    var none = liveClasses().filter(function (c) { return !allowedFor(c).length; });
    if (none.length) {
      return plural(none.length, 'class has', 'classes have') + ' no bathroom turned on: ' +
        none.slice(0, 4).map(function (c) { return c.name.trim(); }).join(', ') + (none.length > 4 ? ', …' : '') + '.';
    }
    /* A grade with no classes uses its own row of switches. */
    var bare = emptyGrades().filter(function (g) {
      var off = S.gradeOff[g.id] || [];
      return !S.bathrooms.some(function (b) { return off.indexOf(b.id) < 0; });
    });
    if (bare.length) return bare.map(gradeLabel).join(', ') + (bare.length === 1 ? ' has' : ' have') + ' no bathroom turned on.';
    return null;
  }
  function renderBathStatus() {
    var box = $('bath-status'), msg = bathProblems();
    /* One bathroom is allowed, but then there is nothing to choose. */
    var one = !msg && S.useBathrooms && S.bathrooms.length === 1;
    box.className = 'status' + (msg ? ' bad' : one ? ' warn' : '');
    box.textContent = msg || (one ? 'With one bathroom, students have nothing to choose. Add another bathroom, or turn the switch off.' : '');
  }
  function openPalette(b, anchor) {
    var pal = $('palette');
    if (paletteFor === b && !pal.hidden) { closePalette(); return; }
    paletteFor = b;
    pal.replaceChildren();
    var grid = el('div', 'swatches');
    PALETTE.forEach(function (c) {
      var sw = el('button', 'sw' + (c[1].toLowerCase() === b.color.toLowerCase() ? ' on' : ''));
      sw.type = 'button';
      sw.style.background = c[1];
      sw.title = c[0];
      sw.setAttribute('aria-label', c[0]);
      sw.onclick = function () { pickColor(b, c[1]); };
      grid.append(sw);
    });
    var custom = el('label', 'custom');
    var picker = el('input');
    picker.type = 'color';
    picker.value = b.color;
    picker.addEventListener('input', function () { pickColor(b, picker.value, true); });
    custom.append(picker, document.createTextNode('Another color'));
    pal.append(grid, custom);
    var panel = $('panel').getBoundingClientRect(), a = anchor.getBoundingClientRect();
    pal.style.left = (a.left - panel.left) + 'px';
    pal.style.top = (a.bottom - panel.top + 6) + 'px';
    pal.hidden = false;
  }
  function closePalette() { $('palette').hidden = true; paletteFor = null; }
  function pickColor(b, hex, keepOpen) {
    var oldName = colorName(b.color);
    if (!b.name.trim() || (oldName && b.name.trim() === oldName)) b.name = colorName(hex) || b.name;
    b.color = hex;
    if (!keepOpen) closePalette();
    renderBathrooms();
    changed();
  }
  function addBathroom(preferred) {
    var used = S.bathrooms.map(function (b) { return b.color.toLowerCase(); });
    var free = PALETTE.filter(function (c) { return used.indexOf(c[1].toLowerCase()) < 0; });
    var next = free.filter(function (c) { return c[0] === preferred; })[0] || free[0] || PALETTE[0];
    var taken = S.bathrooms.some(function (b) { return b.name.trim().toLowerCase() === next[0].toLowerCase(); });
    S.bathrooms.push({ id: uid(), name: taken ? '' : next[0], color: next[1] });
  }
  function setupBathroomsStep() {
    $('panel').style.position = 'relative';
    $('bath-switch').addEventListener('change', function () {
      S.useBathrooms = $('bath-switch').checked;
      closePalette();
      /* Turned on with an empty list: start with two bathrooms to rename. */
      if (S.useBathrooms && !S.bathrooms.length) { addBathroom('Orange'); addBathroom('Blue'); }
      renderBathrooms();
      changed();
    });
    $('add-bath').onclick = function () {
      addBathroom();
      renderBathrooms();
      changed();
      var inputs = $('bath-list').querySelectorAll('.bath-row:last-child .input');
      if (inputs[0]) inputs[0].focus();
    };
    document.addEventListener('click', function (e) {
      if (!$('palette').hidden && !$('palette').contains(e.target)) closePalette();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePalette(); });
    renderBathrooms();
  }

  /* ===== Step 6: buddies ============================================== */
  function setupStudentsStep() {
    document.querySelectorAll('input[name=buddy]').forEach(function (r) {
      r.checked = r.value === S.buddy;
      r.addEventListener('change', function () { if (r.checked) { S.buddy = r.value; changed(); } });
    });
  }

  /* ===== Step 7: download ============================================= */
  function problems() {
    return {
      form: S.form ? null : 'Connect your Google Form.',
      school: S.school.name.trim() ? null : 'Type your school\'s name.',
      grades: gradeProblems(),
      classes: classProblems(),
      bathrooms: bathProblems()
    };
  }
  function renderReady() {
    var p = problems(), list = $('ready-list');
    list.replaceChildren();
    var n = liveClasses().length, gaps = emptyGrades();
    var items = [
      { ok: !p.form, text: p.form || 'Google Form connected', step: 'form' },
      { ok: S.tested ? true : (S.form ? 'maybe' : false), text: S.tested ? 'Test row arrived in your spreadsheet' : 'Test row not confirmed yet (recommended)', step: 'form' },
      { ok: !p.school, text: p.school || 'School: ' + S.school.name.trim(), step: 'school' },
      { ok: !p.grades, text: p.grades || S.grades.length + (S.grades.some(function (g) { return !g.std; }) ? ' grades and groups: ' : (S.grades.length === 1 ? ' grade: ' : ' grades: ')) + S.grades.map(function (g) { return g.name.trim(); }).join(', '), step: 'grades' },
      { ok: !p.classes, text: p.classes || (n ? plural(n, 'class', 'classes') + (gaps.length ? ' (' + gaps.map(gradeLabel).join(', ') + ': grade only)' : '') : 'No classes: students pick just their grade'), step: 'classes' },
      { ok: !p.bathrooms, text: p.bathrooms || (liveBaths().length ? plural(S.bathrooms.length, 'bathroom', 'bathrooms') + ', and every class has at least one' : 'Students don\'t choose a bathroom: one bathroom pass on each computer'), step: 'bathrooms' }
    ];
    items.forEach(function (it) {
      var li = el('li', it.ok === true ? 'ok' : it.ok === 'maybe' ? 'maybe' : 'no');
      li.append(el('span', 'mark', it.ok === true ? '✓' : '!'), el('span', 'txt', it.text));
      if (it.ok !== true) {
        var go = el('button', 'btn ghost small go', 'Fix this');
        go.type = 'button';
        go.onclick = function () { goTo(it.step); };
        li.append(go);
      }
      list.append(li);
    });
    $('download-btn').disabled = !!(p.form || p.school || p.grades || p.classes || p.bathrooms);
  }
  function download() {
    if (!TEMPLATE) { toast('The pass template has not loaded yet. Try again in a moment.'); return; }
    var html = buildHtml(false);
    var blob = new Blob([html], { type: 'text/html' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'index.html';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    toast('Downloaded index.html. Next, put it online with GitHub (steps below).');
  }

  /* ===== Building the pass ============================================ */
  var TEMPLATE = null;
  function passConfig(preview) {
    var bathIds = liveBaths().map(function (b) { return b.id; });
    var keep = function (ids) { return (ids || []).filter(function (id) { return bathIds.indexOf(id) >= 0; }); };
    var gradeOff = {};
    Object.keys(S.gradeOff).forEach(function (k) {
      var ids = keep(S.gradeOff[k]);
      if (ids.length && gradeById(k)) gradeOff[k] = ids;
    });
    return {
      version: 2,
      made: new Date().toISOString().slice(0, 10),
      preview: !!preview,
      school: {
        name: S.school.name.trim(), welcome: S.school.welcome.trim(),
        primary: S.school.primary, accent: S.school.accent, background: normHex(S.school.background) || '', logo: S.school.logo
      },
      form: S.form ? { id: S.form.id, entries: S.form.entries, link: S.form.link || S.formLink.trim() } : null,
      buddy: S.buddy,
      grades: S.grades.filter(function (g) { return g.name.trim(); })
        .map(function (g) { return { id: g.id, name: g.name.trim(), std: !!g.std }; }),
      classes: liveClasses().map(function (c) { return { id: c.id, name: c.name.trim(), grade: c.grade, off: keep(c.off) }; }),
      bathrooms: liveBaths().map(function (b) { return { id: b.id, name: b.name.trim(), color: b.color }; }),
      gradeOff: gradeOff,
      resetSeconds: 5
    };
  }
  function buildHtml(preview) {
    var LS = new RegExp(String.fromCharCode(0x2028), 'g'), PS = new RegExp(String.fromCharCode(0x2029), 'g');
    var json = JSON.stringify(passConfig(preview), null, 2)
      .replace(/</g, '\\u003c').replace(LS, '\\u2028').replace(PS, '\\u2029');
    var title = esc((S.school.name.trim() || 'School') + ' Bathroom Pass');
    return TEMPLATE
      .replace(/\/\*CONFIG-START\*\/[\s\S]*?\/\*CONFIG-END\*\//, function () {
        return '/*CONFIG-START*/\nwindow.PASS_CONFIG = ' + json + ';\n/*CONFIG-END*/';
      })
      .replace(/<title>[^<]*<\/title>/, function () { return '<title>' + title + '</title>'; });
  }
  function readPassFile(text) {
    var m = String(text).match(/\/\*CONFIG-START\*\/\s*window\.PASS_CONFIG\s*=\s*([\s\S]*?);\s*\/\*CONFIG-END\*\//);
    if (!m) throw new Error('not a pass');
    return JSON.parse(m[1]);
  }
  function adopt(cfg) {
    var form = cfg.form && cfg.form.id && cfg.form.entries ? cfg.form : null;
    S = migrate({
      step: 'form',
      visited: { form: true, school: true, grades: true, classes: true, bathrooms: true, students: true },
      formLink: form ? (form.link || 'https://docs.google.com/forms/d/e/' + form.id + '/viewform') : '',
      form: form ? { id: form.id, entries: form.entries, source: 'opened', link: form.link || '' } : null,
      tested: !!form,
      school: cfg.school,
      buddy: cfg.buddy === 'off' || cfg.buddy === 'required' ? cfg.buddy : 'optional',
      grades: cfg.grades,
      classes: cfg.classes,
      bathrooms: cfg.bathrooms,
      gradeOff: cfg.gradeOff,
      passes: cfg.passes
    });
  }

  /* ===== Live preview ================================================= */
  var FRAME_W = 1280, FRAME_H = 800, previewTimer = null;
  function schedulePreview(now) {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function () {
      if (TEMPLATE) $('preview-frame').srcdoc = buildHtml(true);
    }, now ? 0 : 350);
  }
  function fitPreview() {
    var box = $('device'), frame = $('preview-frame');
    var s = box.clientWidth / FRAME_W;
    frame.style.transform = 'scale(' + s + ')';
    box.style.height = (FRAME_H * s + 16) + 'px';
  }

  /* ===== Steps and navigation ========================================= */
  function stepDone(id) {
    if (!S.visited || !S.visited[id]) return false;
    var p = problems();
    if (id === 'form') return !p.form;
    if (id === 'school') return !p.school;
    if (id === 'grades') return !p.grades;
    if (id === 'classes') return !p.classes;
    if (id === 'bathrooms') return !p.bathrooms;
    if (id === 'students') return true;
    return false;
  }
  function renderStepper() {
    var nav = $('stepper');
    nav.replaceChildren();
    STEPS.forEach(function (s, i) {
      var done = s.id !== S.step && stepDone(s.id);
      var b = el('button', (s.id === S.step ? 'on ' : '') + (done ? 'done' : ''));
      b.type = 'button';
      if (s.id === S.step) b.setAttribute('aria-current', 'step');
      b.append(el('span', 'sn', done ? '✓' : String(i + 1)), document.createTextNode(s.label));
      b.onclick = function () { goTo(s.id); };
      nav.append(b);
    });
  }
  function goTo(id) {
    closePalette();
    S.step = id;
    S.visited = S.visited || {};
    S.visited[id] = true;
    var i = STEPS.map(function (s) { return s.id; }).indexOf(id);
    document.querySelectorAll('.step').forEach(function (sec) {
      sec.hidden = sec.dataset.step !== id;
      if (sec.dataset.step === id) sec.querySelector('.eyebrow').textContent = 'Step ' + (i + 1) + ' of ' + STEPS.length;
    });
    $('prev').style.visibility = i > 0 ? 'visible' : 'hidden';
    $('next').hidden = i === STEPS.length - 1;
    if (i < STEPS.length - 1) $('next').textContent = 'Next: ' + STEPS[i + 1].label;
    if (id === 'grades') renderGradesStep();
    if (id === 'classes') renderClassGroups();
    if (id === 'bathrooms') renderBathrooms();
    if (id === 'download') renderReady();
    save();
    renderStepper();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function move(delta) {
    var ids = STEPS.map(function (s) { return s.id; });
    var i = ids.indexOf(S.step) + delta;
    if (i >= 0 && i < ids.length) goTo(ids[i]);
  }

  /* ===== Open / start over ============================================ */
  function setupFileActions() {
    $('open-btn').onclick = function () { $('open-file').click(); };
    $('open-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      file.text().then(function (text) {
        var cfg;
        try { cfg = readPassFile(text); }
        catch (err) { toast('That file is not a pass made with the Bathroom Pass Creator.'); return; }
        adopt(cfg);
        save();
        try { sessionStorage.setItem('bpcOpened', S.school.name || 'your'); } catch (err) { /* ignore */ }
        location.reload();
      });
    });
    $('reset-btn').onclick = function () {
      if (!confirm('Start over? This clears everything you have entered on this page. Passes you already downloaded are not affected.')) return;
      S = defaults();
      save();
      location.reload();
    };
  }

  /* ===== Start ======================================================== */
  setupFormStep();
  setupSchoolStep();
  setupGradesStep();
  setupClassesStep();
  setupBathroomsStep();
  setupStudentsStep();
  setupFileActions();
  $('prev').onclick = function () { move(-1); };
  $('next').onclick = function () { move(1); };
  $('download-btn').onclick = download;
  renderLinkStatus();
  renderTest();
  goTo(S.step);
  if (window.ResizeObserver) new ResizeObserver(fitPreview).observe($('device'));
  window.addEventListener('resize', fitPreview);
  fitPreview();

  fetch('pass-template.html', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (text) { TEMPLATE = text; schedulePreview(true); })
    .catch(function () { $('preview-error').hidden = false; });

  try {
    var opened = sessionStorage.getItem('bpcOpened');
    if (opened) {
      sessionStorage.removeItem('bpcOpened');
      toast('Opened ' + (opened === 'your' ? 'your' : opened + '’s') + ' pass. Change what you need, then download it again.');
    }
  } catch (err) { /* ignore */ }
})();
