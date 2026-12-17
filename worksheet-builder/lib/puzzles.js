/* puzzles.js — word search and crossword builders. Seeded, so the same
   words always give the same puzzle (and the answer key always matches). */
(function () {
  'use strict';

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* dirs: [row step, col step]; the default is across, down and diagonal
     (no backwards words — right for age 9). */
  function wordSearch(words, size, seed, dirs) {
    dirs = dirs || [[0, 1], [1, 0], [1, 1]];
    const list = words.map(w => w.toUpperCase().replace(/[^A-Z]/g, '')).sort((a, b) => b.length - a.length);
    for (let attempt = 0; attempt < 300; attempt++) {
      const R = rng(seed + attempt * 7919);
      const grid = Array.from({ length: size }, () => Array(size).fill(''));
      const placed = [];
      let ok = true;
      for (const w of list) {
        let done = false;
        for (let k = 0; k < 500 && !done; k++) {
          const [dr, dc] = dirs[Math.floor(R() * dirs.length)];
          const r0 = Math.floor(R() * size), c0 = Math.floor(R() * size);
          const r1 = r0 + dr * (w.length - 1), c1 = c0 + dc * (w.length - 1);
          if (r1 < 0 || r1 >= size || c1 < 0 || c1 >= size) continue;
          let fits = true;
          for (let i = 0; i < w.length; i++) {
            const ch = grid[r0 + dr * i][c0 + dc * i];
            if (ch && ch !== w[i]) { fits = false; break; }
          }
          if (!fits) continue;
          for (let i = 0; i < w.length; i++) grid[r0 + dr * i][c0 + dc * i] = w[i];
          placed.push({ w, r0, c0, dr, dc });
          done = true;
        }
        if (!done) { ok = false; break; }
      }
      if (!ok) continue;
      const ABC = 'ABCDEEFGHIKLMNOOPRSTTUVWY';
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (!grid[r][c]) grid[r][c] = ABC[Math.floor(R() * ABC.length)];
      return { grid, placed, size };
    }
    throw new Error('wordSearch: could not fit the words');
  }

  function wordSearchHTML(ws, key) {
    const on = new Set();
    if (key) ws.placed.forEach(p => { for (let i = 0; i < p.w.length; i++) on.add((p.r0 + p.dr * i) + ',' + (p.c0 + p.dc * i)); });
    let h = '<table class="ws">';
    ws.grid.forEach((row, r) => {
      h += '<tr>' + row.map((ch, c) => `<td${on.has(r + ',' + c) ? ' class="hit"' : ''}>${ch}</td>`).join('') + '</tr>';
    });
    return h + '</table>';
  }

  /* entries: [{a:'ANSWER', clue:'...'}] — a simple greedy builder: longest
     word first, each next word placed where it crosses the most letters
     and keeps the grid most compact. */
  function crossword(entries) {
    const words = entries.map(e => Object.assign({}, e, { a: e.a.toUpperCase().replace(/[^A-Z]/g, '') }))
      .sort((x, y) => y.a.length - x.a.length);
    const cells = new Map(), used = new Set(), placed = [];
    const get = (r, c) => cells.get(r + ',' + c);
    function score(w, r, c, dir) {
      const dr = dir === 'D' ? 1 : 0, dc = dir === 'A' ? 1 : 0;
      if (get(r - dr, c - dc) || get(r + dr * w.length, c + dc * w.length)) return -1;
      let cross = 0;
      for (let i = 0; i < w.length; i++) {
        const rr = r + dr * i, cc = c + dc * i, ch = get(rr, cc);
        if (ch) {
          if (ch !== w[i] || used.has(rr + ',' + cc + dir)) return -1;
          cross++;
        } else if (get(rr + dc, cc + dr) || get(rr - dc, cc - dr)) return -1;
      }
      return cross;
    }
    function put(e, r, c, dir) {
      const dr = dir === 'D' ? 1 : 0, dc = dir === 'A' ? 1 : 0;
      for (let i = 0; i < e.a.length; i++) { cells.set((r + dr * i) + ',' + (c + dc * i), e.a[i]); used.add((r + dr * i) + ',' + (c + dc * i) + dir); }
      placed.push(Object.assign({}, e, { r, c, dir }));
    }
    function bounds(extra) {
      let r0 = 1e9, r1 = -1e9, c0 = 1e9, c1 = -1e9;
      for (const k of cells.keys()) { const [r, c] = k.split(',').map(Number); r0 = Math.min(r0, r); r1 = Math.max(r1, r); c0 = Math.min(c0, c); c1 = Math.max(c1, c); }
      if (extra) { r0 = Math.min(r0, extra.r0); r1 = Math.max(r1, extra.r1); c0 = Math.min(c0, extra.c0); c1 = Math.max(c1, extra.c1); }
      return { r0, r1, c0, c1 };
    }
    put(words[0], 0, 0, 'A');
    let left = words.slice(1);
    for (let pass = 0; pass < 4 && left.length; pass++) {
      const next = [];
      for (const e of left) {
        let best = null;
        for (const [k, ch] of cells) {
          const [rr, cc] = k.split(',').map(Number);
          for (let i = 0; i < e.a.length; i++) {
            if (e.a[i] !== ch) continue;
            for (const dir of ['A', 'D']) {
              const r = dir === 'D' ? rr - i : rr, c = dir === 'A' ? cc - i : cc;
              const sc = score(e.a, r, c, dir);
              if (sc < 1) continue;
              const b = bounds({ r0: r, c0: c, r1: dir === 'D' ? r + e.a.length - 1 : r, c1: dir === 'A' ? c + e.a.length - 1 : c });
              const h = b.r1 - b.r0 + 1, w = b.c1 - b.c0 + 1;
              const val = sc * 100 - Math.max(h, w) * 3 - h * w * .05;
              if (!best || val > best.val) best = { r, c, dir, val };
            }
          }
        }
        if (best) put(e, best.r, best.c, best.dir); else next.push(e);
      }
      left = next;
    }
    const b = bounds();
    const rows = b.r1 - b.r0 + 1, cols = b.c1 - b.c0 + 1;
    placed.forEach(p => { p.r -= b.r0; p.c -= b.c0; });
    const grid = Array.from({ length: rows }, () => Array(cols).fill(''));
    for (const [k, ch] of cells) { const [r, c] = k.split(',').map(Number); grid[r - b.r0][c - b.c0] = ch; }
    // numbering in reading order
    const starts = {};
    placed.forEach(p => { (starts[p.r + ',' + p.c] = starts[p.r + ',' + p.c] || []).push(p); });
    let n = 0;
    const nums = {};
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (starts[r + ',' + c]) { n++; nums[r + ',' + c] = n; starts[r + ',' + c].forEach(p => { p.num = n; }); }
    return { grid, rows, cols, placed, nums, missing: left.map(e => e.a) };
  }

  function crosswordHTML(cw, key) {
    let h = '<table class="cw">';
    for (let r = 0; r < cw.rows; r++) {
      h += '<tr>';
      for (let c = 0; c < cw.cols; c++) {
        const ch = cw.grid[r][c], n = cw.nums[r + ',' + c];
        h += ch ? `<td class="on">${n ? `<i>${n}</i>` : ''}${key ? `<b class="key-ink">${ch}</b>` : ''}</td>` : '<td></td>';
      }
      h += '</tr>';
    }
    return h + '</table>';
  }

  function crosswordClues(cw) {
    const list = dir => cw.placed.filter(p => p.dir === dir).sort((a, b) => a.num - b.num)
      .map(p => `<li><b>${p.num}.</b> ${p.clue} <span class="len">(${p.a.length})</span></li>`).join('');
    return `<div class="clues"><div><h4>Across →</h4><ul>${list('A')}</ul></div><div><h4>Down ↓</h4><ul>${list('D')}</ul></div></div>`;
  }

  window.Puzzles = { rng, wordSearch, wordSearchHTML, crossword, crosswordHTML, crosswordClues };
})();
