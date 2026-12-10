/* The Classroom: a STATS card on screen (2026-12-07, Melody Reader's assignments — Melody Reader Design/CLASSROOM-STATS.md).
   An app that keeps a table of a student's practice hands the Classroom a card, already worked out (classroom-core.js
   STATS has its shape): the counts above the table (green or red, and what to do for a red one), the columns with
   the GOAL ROW first, the dashed "next" row, then one row per play-through, the newest at the top, each cell green
   or red against its goal; ★ beside a row that met every goal. This file only draws it, the same way for the
   student (📊 Check my stats, the send box, 📁 My Work) and the teacher (the Inbox), so no app is needed to look
   at one. Every word in it is the student's device's: escaped, never trusted. */
(function () {
  'use strict';
  const C = window.Classroom, esc = C.esc;

  function cell(c) {
    if (c.strip) return `<td><span class="st-strip" title="${c.strip.map((x, i) => `slide ${i + 1}: ${x ? 'a wrong note' : 'clean'}`).join(', ')}">${c.strip.map(x => `<i${x ? ' class="r"' : ''}></i>`).join('')}</span></td>`;
    if (c.ok === true) return `<td class="st-ok">${esc(c.t)} ✓</td>`;
    if (c.ok === false) return `<td class="st-bad">${esc(c.t)} ✗</td>`;
    return `<td>${esc(c.t)}</td>`;
  }
  C.statsCountsHtml = card => card.counts.length ? `<div class="st-counts">${card.counts.map(c =>
    `<span class="st-count ${c.ok ? 'ok' : 'bad'}">${c.ok ? '✓' : '✗'} ${esc(c.label)} ${c.got} of ${c.want}</span>`).join('')}</div>` : '';
  C.statsTableHtml = function (card) {
    const n = card.cols.length + 1;
    let rows = `<tr class="st-goal"><td>Goal</td>${card.cols.map(c => `<td>${c.goal ? esc(c.goal) : ''}</td>`).join('')}</tr>`;
    if (card.next) rows += `<tr class="st-next"><td>#${card.next.n}</td><td colspan="${n - 1}">${esc(card.next.text)}</td></tr>`;
    rows += card.rows.map(r => `<tr${r.star ? ' class="st-star"' : ''}><td>#${r.n}${r.star ? ' <b title="Every goal met">★</b>' : ''}</td>${r.cells.map(cell).join('')}</tr>`).join('');
    if (!card.rows.length && !card.next) rows += `<tr><td colspan="${n}">No play-throughs yet.</td></tr>`;
    return `<div class="st-wrap"><table class="st-table"><thead><tr><th>#</th>${card.cols.map(c => `<th>${esc(c.label)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
  };
  // o: { note: true (the teacher's directions above), music: true (▶ Open the music, for the teacher) }
  C.statsHtml = function (card, o) {
    o = o || {};
    return `<div class="st-card">
      ${o.note !== false && card.note ? `<p class="st-note">${esc(card.note)}</p>` : ''}
      ${C.statsCountsHtml(card)}
      ${card.todo ? `<p class="st-todo">${esc(card.todo)}</p>` : card.counts.length ? '<p class="st-done">Every count is green.</p>' : ''}
      ${C.statsTableHtml(card)}
      ${card.foot ? `<p class="st-foot">${esc(card.foot)}</p>` : ''}
      ${o.music && card.link ? `<p class="st-foot"><a class="btn small" href="${esc(card.link)}" target="_blank" rel="noopener">▶ Open the music ↗</a></p>` : ''}
    </div>`;
  };
  // the counts in a few words, for the send box and the message's line: "3 of 5 play-throughs · 1 of 2 ★ every goal"
  C.statsWords = card => card.counts.map(c => `${c.got} of ${c.want} ${c.label.replace(/^★ /, '★ ').toLowerCase()}`).join(' · ');

  /* EVERY SONG ON ONE PAGE (2026-12-09, Melody Reader Design/CLASSROOM-BOARDS.md §4, the user: "When they look at
     their stats, it should show all of the songs in a similar format that will be sent to me, so if something
     wasn't played, it will be there but with no stats"). The student's 📊 Check my stats and the teacher's copy of a
     send are this same page:
       a summary, one line per song (its best score, how many play-throughs, and the best one's wrong notes, on time
       and tempo; a song not played yet keeps its line), the song showing highlighted, a line a link to its part;
       then each song's part: 🏆 its best, the counts and its table — or "Not played yet".
     songs: [{ n (its place in the chain), title, card (C.cleanStats) or null }]; o: { now (index), music, id (prefix) } */
  const played = s => !!(s.card && (s.card.plays || s.card.rows.length));
  C.statsPlayed = songs => songs.filter(played).length;
  C.statsBookHtml = function (songs, o) {
    o = o || {};
    const id = o.id || 'sb';
    const line = (s, k) => {
      const b = s.card && s.card.best, go = ` data-go="${id}-${k}" tabindex="0"`, now = k === o.now ? ' class="now"' : '';
      if (!played(s)) return `<tr${now}${go}><td>${s.n}</td><td>${esc(s.title)}</td><td class="sb-dash">—</td><td colspan="4" class="sb-none">not played yet</td></tr>`;
      const plays = s.card.plays || s.card.rows.length;
      return `<tr${now}${go}><td>${s.n}</td><td>${esc(s.title)}</td><td class="sb-best">${b ? b.sc : '—'}</td><td>${plays}</td>
        <td>${b && b.mn != null ? b.mn : '—'}</td><td>${b && b.on != null ? b.on + '%' : '—'}</td><td>${b && b.tp != null ? b.tp + ' BPM' : '—'}</td></tr>`;
    };
    const summary = songs.length > 1 ? `<div class="st-wrap sb-sum"><table class="st-table"><thead><tr><th>#</th><th>Song</th><th>Best</th><th>Play-throughs</th>
      <th>Wrong notes</th><th>On time</th><th>Tempo</th></tr></thead><tbody>${songs.map(line).join('')}</tbody></table></div>` : '';
    const part = (s, k) => {
      const b = s.card && s.card.best;
      return `<section class="sb-part${k === o.now ? ' now' : ''}" id="${id}-${k}"><h3><i>${s.n}</i>${esc(s.title)}</h3>
        ${!played(s) ? '<p class="sb-empty">Not played yet</p>'
          : (b ? `<div class="sb-top">🏆 <span>Best:</span> <b>${b.sc}</b> <span>(play-through #${b.n})</span></div>` : '') + C.statsHtml(s.card, { music: o.music })}</section>`;
    };
    return `<div class="sb-book">${summary}${songs.map(part).join('')}</div>`;
  };
  // a summary line → its part (click, Enter or Space)
  C.wireStatsBook = function (box) {
    const go = e => {
      const tr = e.target.closest && e.target.closest('[data-go]');
      if (!tr || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      const to = box.querySelector('#' + CSS.escape(tr.dataset.go));
      if (to) to.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    box.addEventListener('click', go);
    box.addEventListener('keydown', go);
  };
  // the send box's list: each song with its best and its play-throughs (others in a mixed chain: their title)
  // songs: [{ n, title, card or null, emoji (not a Melody Reader song) }]
  C.statsSongsHtml = songs => `<ul class="sb-songs">${songs.map(s => {
    if (s.emoji) return `<li class="other"><i>${s.n}</i><span class="t">${s.emoji} ${esc(s.title)}</span><span class="p">goes too</span></li>`;
    if (!played(s)) return `<li class="none"><i>${s.n}</i><span class="t">${esc(s.title)}</span><span class="b">—</span><span class="p">not played yet</span></li>`;
    const p = s.card.plays || s.card.rows.length, b = s.card.best;
    return `<li><i>${s.n}</i><span class="t">${esc(s.title)}</span><span class="b">${b ? 'best ' + b.sc : ''}</span><span class="p">${p} play-through${p === 1 ? '' : 's'}</span></li>`;
  }).join('')}</ul>`;
})();
