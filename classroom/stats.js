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
})();
