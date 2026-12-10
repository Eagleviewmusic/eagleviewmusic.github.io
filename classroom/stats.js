/* The Classroom: a STATS card on screen (2026-12-07, Melody Reader's assignments — Melody Reader Design/CLASSROOM-STATS.md).
   An app that keeps a table of a student's practice hands the Classroom a card, already worked out (classroom-core.js
   STATS has its shape). This file only draws it, the same way for the student (📊 Check my stats, the send box,
   📁 My Work) and the teacher (the Inbox), so no app is needed to look at one. Every word in it is the student's
   device's: escaped, never trusted.

   THE STATS SHEET (2026-12-09, the user: "Right now there is a lot of green and red- and the red is all negative feed
   back. It's too much. What I want is for it to report: score, play throughs, wrong notes, on time, Tempo, steady
   beat … You can use colors to enhance things … but not judgmental colors like green or red. Also, for the songs at
   the top of the stats sheet, have the user just press the song for it to open a subheading with all their runs …
   At the top will be their best run- but that will also be in the sub-list too.")
     the songs      one line each: its best score, how many play-throughs, and the best run's wrong notes, on time,
                    tempo and steady beat (a song not played yet keeps its line). Press a line: its runs open right
                    under it — 🏆 the best run first, then every run, newest at the top, the best one marked there too.
     the colours    each number has its own (classroom.css THE STATS SHEET): a colour says WHICH number, never good
                    or bad. No goals, no ✓ / ✗, no green or red.
   A card from before 2026-12-09 has no `runs`: its table's cells are read instead (Steady beat then was words, so
   it shows —). */
(function () {
  'use strict';
  const C = window.Classroom, esc = C.esc;

  // the numbers of a run, in the order they are shown; `cls` is the colour (classroom.css)
  const NUMS = [
    { k: 'sc', cls: 'k-score', label: 'Score', unit: '' },
    { k: 'mn', cls: 'k-wrong', label: 'Wrong notes', unit: '' },
    { k: 'on', cls: 'k-ontime', label: 'On time', unit: '%', bar: true },
    { k: 'tp', cls: 'k-tempo', label: 'Tempo', unit: ' BPM' },
    { k: 'sp', cls: 'k-steady', label: 'Steady beat', unit: '%', bar: true }
  ];
  const val = (v, unit) => (v == null ? '—' : esc(String(v)) + (unit || ''));
  const DAY = 86400000;
  const whenOf = at => {
    if (at == null) return '';
    const d = new Date(at), n = new Date();
    if (isNaN(d)) return '';
    const time = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    if (d.toDateString() === n.toDateString()) return 'Today ' + time;
    if (n - d < 6 * DAY && n - d > 0) return d.toLocaleDateString(undefined, { weekday: 'short' }) + ' ' + time;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + time;
  };

  /* a card's runs, newest first: [{ n, when (words), sc, mn, on, tp, sp }] — from `runs`, or (a card from before)
     its table's cells, found by their column's name */
  const numIn = t => { const m = /-?\d+/.exec(t || ''); return m ? +m[0] : null; };
  function runsOf(card) {
    if (!card) return [];
    if (Array.isArray(card.runs)) return card.runs.map(r => Object.assign({}, r, { when: whenOf(r.at) }));
    const at = label => card.cols.findIndex(c => c.label === label);
    const iw = at('When'), is = at('Score'), im = at('Wrong notes'), io = at('On time'), it = at('Tempo');
    const cell = (r, i) => (i >= 0 && r.cells[i] && !r.cells[i].strip ? r.cells[i].t : '');
    return card.rows.map(r => ({ n: r.n, when: cell(r, iw), sc: numIn(cell(r, is)), mn: numIn(cell(r, im)), on: numIn(cell(r, io)), tp: numIn(cell(r, it)), sp: null }));
  }
  // the best run: the card's best, with its When (and its Steady beat, from its run, for a card that left it out)
  function bestOf(card, runs) {
    const b = card && card.best;
    if (!b) return null;
    const r = runs.find(x => x.n === b.n);
    return Object.assign({}, r || {}, b, { sp: b.sp != null ? b.sp : r ? r.sp : null, mn: b.mn != null ? b.mn : r ? r.mn : null });
  }
  const played = s => !!(s.card && (s.card.plays || s.card.rows.length || (s.card.runs && s.card.runs.length)));
  const playsOf = card => card.plays || (card.runs ? card.runs.length : card.rows.length);
  C.statsPlayed = songs => songs.filter(played).length;

  // a run's numbers as tiles (the best run): each in its colour, the shares with a bar
  const tiles = r => `<div class="sb-tiles">${NUMS.map(x => `<span class="sb-tile ${x.cls}"><small>${x.label}</small><b>${val(r[x.k], x.unit)}</b>${
    x.bar && r[x.k] != null ? `<i style="--v:${Math.max(0, Math.min(100, r[x.k]))}%"></i>` : ''}</span>`).join('')}</div>`;
  const head = () => NUMS.map(x => `<th class="${x.cls}"><span>${x.label}</span></th>`).join('');
  const cells = r => NUMS.map(x => `<td class="${x.cls}">${val(r[x.k], x.unit)}</td>`).join('');

  /* one song's runs: the teacher's words, 🏆 the best run, then every run (newest first, the best marked there too).
     o: { music (▶ Open the music, and the grey line: the teacher's copy) } */
  C.statsRunsHtml = function (card, o) {
    o = o || {};
    const runs = runsOf(card), best = bestOf(card, runs);
    const note = card.note ? `<p class="st-note">${esc(card.note)}</p>` : '';
    const top = best ? `<div class="sb-bestrun"><div class="sb-bestrun-head">🏆 <b>Best run</b><span>Play-through #${best.n}${best.when ? ' · ' + esc(best.when) : ''}</span></div>${tiles(best)}</div>` : '';
    const list = runs.length ? `<div class="sb-allhead">Every run <span>${runs.length}</span></div>
      <div class="st-wrap"><table class="st-table sb-runs-table"><thead><tr><th>#</th><th>When</th>${head()}</tr></thead><tbody>${
        runs.map(r => `<tr${best && r.n === best.n ? ' class="is-best"' : ''}><td>#${r.n}${best && r.n === best.n ? ' <b title="Best run">🏆</b>' : ''}</td><td class="sb-when">${esc(r.when || '')}</td>${cells(r)}</tr>`).join('')
      }</tbody></table></div>` : '<p class="sb-empty">No runs yet.</p>';
    const foot = o.music && card.foot ? `<p class="st-foot">${esc(card.foot)}</p>` : '';
    const music = o.music && card.link ? `<p class="st-foot"><a class="btn small" href="${esc(card.link)}" target="_blank" rel="noopener">▶ Open the music ↗</a></p>` : '';
    return `<div class="sb-runs">${note}${top}${list}${foot}${music}</div>`;
  };
  // one card alone (📁 My Work, a chain's part, a single table): its runs
  C.statsHtml = (card, o) => `<div class="st-card">${C.statsRunsHtml(card, o)}</div>`;
  // the card in a few words, for the send box and the message's line: "3 play-throughs · best 92"
  C.statsWords = card => {
    const p = playsOf(card), b = card.best;
    return `${p} play-through${p === 1 ? '' : 's'}${b && b.sc != null ? ' · best ' + b.sc : ''}`;
  };

  /* EVERY SONG ON ONE PAGE (2026-12-09, Melody Reader Design/CLASSROOM-BOARDS.md §4; the user: "When they look at
     their stats, it should show all of the songs in a similar format that will be sent to me, so if something wasn't
     played, it will be there but with no stats"). The student's 📊 Check my stats and the teacher's copy of a send
     are this same page: the songs, one line each; a line opens its runs right under it (THE STATS SHEET, above).
     The song on screen (o.now) comes open, and a single song always does.
     songs: [{ n (its place in the chain), title, card (C.cleanStats) or null }]; o: { now (index), music, id (prefix) } */
  C.statsBookHtml = function (songs, o) {
    o = o || {};
    const id = o.id || 'sb', cols = 3 + NUMS.length + 1;
    const song = (s, k) => {
      const sid = `${id}-${k}`, now = k === o.now ? ' now' : '';
      if (!played(s)) {
        return `<tbody class="sb-song none${now}" id="${sid}"><tr class="sb-line"><td><i class="sb-n">${s.n}</i></td><td class="sb-title">${esc(s.title)}</td>
          <td colspan="${cols - 2}" class="sb-none">not played yet</td></tr></tbody>`;
      }
      const open = songs.length === 1 || k === o.now;
      const b = bestOf(s.card, runsOf(s.card)) || {};
      const plays = playsOf(s.card);
      const best = NUMS.slice(1).map(x => `<td class="${x.cls}">${val(b[x.k], x.unit)}</td>`).join('');
      return `<tbody class="sb-song${open ? ' open' : ''}${now}" id="${sid}">
        <tr class="sb-line" data-song="${k}"><td><i class="sb-n">${s.n}</i></td>
          <td class="sb-title"><button type="button" class="sb-toggle" aria-expanded="${open}" aria-controls="${sid}-runs">${esc(s.title)}</button></td>
          <td class="k-score sb-score"><b>${val(b.sc, '')}</b></td><td class="k-plays">${plays}</td>${best}
          <td class="sb-chev" aria-hidden="true">▸</td></tr>
        <tr class="sb-open" id="${sid}-runs"${open ? '' : ' hidden'}><td colspan="${cols}">${C.statsRunsHtml(s.card, { music: o.music })}</td></tr></tbody>`;
    };
    return `<div class="sb-book"><div class="st-wrap sb-sum"><table class="st-table sb-table">
      <thead><tr><th>#</th><th>Song</th><th class="k-score"><span>Best score</span></th><th class="k-plays"><span>Play-throughs</span></th>${
        NUMS.slice(1).map(x => `<th class="${x.cls}"><span>${x.label}</span></th>`).join('')}<th></th></tr></thead>
      ${songs.map(song).join('')}</table></div>
      ${songs.some(played) ? '<p class="sb-hint">Each song’s line shows its best run. Press a song to see all of its runs.</p>' : ''}</div>`;
  };
  // a song's line opens and closes its runs (a click anywhere on the line; the title is the button for the keys)
  C.wireStatsBook = function (box) {
    box.addEventListener('click', e => {
      const line = e.target.closest && e.target.closest('tr.sb-line[data-song]');
      if (!line || !box.contains(line) || (e.target.closest('a') && !e.target.closest('.sb-toggle'))) return;
      const body = line.closest('tbody'), btn = line.querySelector('.sb-toggle'), runs = body.querySelector('tr.sb-open');
      if (!runs) return;
      const open = !body.classList.contains('open');
      body.classList.toggle('open', open);
      runs.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (e.target !== btn) btn.focus({ preventScroll: true });
    });
  };
  // the send box's list: each song with its best and its play-throughs (others in a mixed chain: their title)
  // songs: [{ n, title, card or null, emoji (not a Melody Reader song) }]
  C.statsSongsHtml = songs => `<ul class="sb-songs">${songs.map(s => {
    if (s.emoji) return `<li class="other"><i>${s.n}</i><span class="t">${s.emoji} ${esc(s.title)}</span><span class="p">goes too</span></li>`;
    if (!played(s)) return `<li class="none"><i>${s.n}</i><span class="t">${esc(s.title)}</span><span class="b">—</span><span class="p">not played yet</span></li>`;
    const p = playsOf(s.card), b = s.card.best;
    return `<li><i>${s.n}</i><span class="t">${esc(s.title)}</span><span class="b">${b ? 'best ' + b.sc : ''}</span><span class="p">${p} play-through${p === 1 ? '' : 's'}</span></li>`;
  }).join('')}</ul>`;
})();
