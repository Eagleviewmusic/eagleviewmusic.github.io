/* Dev Desk — small SVG charts, drawn by hand (no libraries, works offline and from file://).
   Mark specs: bars <= 24px with a 4px rounded data end, square at the baseline; 2px surface gaps
   between stacked segments; hairline axis; one shared tooltip. Text never wears the series colour. */
(function () {
  'use strict';
  const { esc } = DD;
  const NS = 'http://www.w3.org/2000/svg';
  const C = (DD.charts = {});

  /* nice round axis steps: 1, 2, 5 × 10^k */
  C.niceTicks = (max, count) => {
    if (!(max > 0)) return [0, 1];
    const raw = max / (count || 4), mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 5, 10].map(m => m * mag).find(s => s >= raw) || 10 * mag;
    const ticks = []; for (let v = 0; v <= max + step * 0.001; v += step) ticks.push(+v.toFixed(6));
    if (ticks[ticks.length - 1] < max) ticks.push(+(ticks[ticks.length - 1] + step).toFixed(6));
    return ticks;
  };

  /* a bar with a 4px rounded far end; dir = 'right' (horizontal) or 'up' (column) */
  function barPath(x, y, w, h, dir, r) {
    r = Math.min(r == null ? 4 : r, dir === 'right' ? w : h, dir === 'right' ? h / 2 : w / 2);
    if (r <= 0.5) return `M${x},${y}h${w}v${h}h${-w}z`;
    if (dir === 'right') return `M${x},${y}h${w - r}a${r},${r} 0 0 1 ${r},${r}v${h - 2 * r}a${r},${r} 0 0 1 ${-r},${r}h${-(w - r)}z`;
    return `M${x},${y + h}v${-(h - r)}a${r},${r} 0 0 1 ${r},${-r}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}v${h - r}z`;
  }

  /* fade every mark that is not part of the thing being pointed at.
     Marks say what they are: data-g = the group they belong to, data-k = their own slice.
     With nothing pointed at, a group kept lit on this chart (data-pin) stays lit. */
  C.light = (root, attr, value) => {
    if (value == null) { const pin = root.closest('.chart').dataset.pin; if (pin) { attr = 'g'; value = pin; } }
    DD.$$('.mark', root).forEach(m => m.classList.toggle('mark-dim', value != null && m.dataset[attr] !== value));
  };

  /* hover + tap tooltips: marks carry data-i, tips[i] holds the html. onHover(mark or null) is optional */
  function wireTips(svg, tips, onClick, onHover) {
    let last = null, over = null;
    const hover = m => { if (onHover && m !== over) { over = m; onHover(m); } };
    const find = e => { const m = e.target.closest('[data-i]'); return m && svg.contains(m) ? m : null; };
    svg.addEventListener('pointermove', e => {
      const m = find(e); hover(m);
      if (!m) { DD.tip.hide(); if (last) last.classList.remove('hover-row'); last = null; return; }
      DD.tip.show(tips[+m.dataset.i], e.clientX, e.clientY);
      const row = m.closest('.row'); if (row !== last) { if (last) last.classList.remove('hover-row'); if (row) row.classList.add('hover-row'); last = row; }
    });
    svg.addEventListener('pointerleave', () => { hover(null); DD.tip.hide(); if (last) last.classList.remove('hover-row'); last = null; });
    svg.addEventListener('click', e => {
      const m = find(e); if (!m) return;
      if (onClick && m.dataset.id) { DD.tip.hide(); onClick(m.dataset.id, m); }
      else { hover(m); DD.tip.showAt(tips[+m.dataset.i], e, m); }
    });
    /* the same details from the keyboard */
    svg.addEventListener('focusin', e => { const m = find(e); if (m && m.matches(':focus-visible')) { hover(m); DD.tip.showAt(tips[+m.dataset.i], null, m); } });
    svg.addEventListener('focusout', () => { hover(null); DD.tip.hide(); });
  }
  const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  /* ------------------------------------------------------------ ranked horizontal bars */
  /* rows: [{ id, group, label, value, color, tip, valueText }] */
  C.hbar = (el, rows, opts = {}) => {
    const width = Math.max(280, el.clientWidth || 600);
    const rowH = 28, barH = 14, top = 4;
    const labelW = Math.min(200, Math.round(width * 0.4)), valueW = 58;
    const plotW = Math.max(40, width - labelW - valueW - 10);
    const max = Math.max(...rows.map(r => r.value), 0.0001);
    const height = top + rows.length * rowH + 4;
    const tips = [];
    let g = '';
    rows.forEach((r, i) => {
      const y = top + i * rowH, w = Math.max(r.value > 0 ? 2 : 0, (r.value / max) * plotW);
      tips.push(r.tip);
      g += `<g class="row">
        <rect class="hit" x="0" y="${y}" width="${width}" height="${rowH}" data-i="${i}" data-id="${esc(r.id)}"></rect>
        <text class="lbl" x="${labelW - 10}" y="${y + rowH / 2 + 4.5}" text-anchor="end" pointer-events="none">${esc(trunc(r.label, Math.floor(labelW / 7.4)))}</text>
        <path class="mark" data-g="${esc(r.group || '')}" d="${barPath(labelW, y + (rowH - barH) / 2, w, barH, 'right')}" fill="${r.color}" pointer-events="none"></path>
        <text class="val" x="${labelW + w + 6}" y="${y + rowH / 2 + 4}" pointer-events="none">${esc(r.valueText)}</text>
      </g>`;
    });
    el.innerHTML = `<svg width="${width}" height="${height}" role="img" aria-label="${esc(opts.label || 'Bar chart')}">
      <line class="axis" x1="${labelW + 0.5}" x2="${labelW + 0.5}" y1="${top}" y2="${height - 4}"></line>${g}</svg>`;
    wireTips(el.querySelector('svg'), tips, opts.onClick);
  };

  /* ------------------------------------------------------------ stacked columns */
  /* cols: [{ key, id, label, values: { seriesId: v }, tip }], series: [{ id, color }]; a column with an id can be clicked */
  C.stacked = (el, cols, series, opts = {}) => {
    const width = Math.max(280, el.clientWidth || 600), height = opts.height || 230;
    const m = { l: 34, r: 6, t: 10, b: 26 };
    const plotW = width - m.l - m.r, plotH = height - m.t - m.b;
    const totals = cols.map(c => series.reduce((s, se) => s + (c.values[se.id] || 0), 0));
    const ticks = C.niceTicks(Math.max(...totals, 0), 4), max = ticks[ticks.length - 1] || 1;
    const band = plotW / Math.max(1, cols.length), barW = Math.max(2, Math.min(24, band - 2)), gap = 2;
    const y = v => m.t + plotH - (v / max) * plotH;
    const tips = [];
    let grid = '', bars = '', labels = '';
    ticks.forEach(t => {
      grid += `<line x1="${m.l}" x2="${width - m.r}" y1="${Math.round(y(t)) + 0.5}" y2="${Math.round(y(t)) + 0.5}"></line>`;
      labels += `<text x="${m.l - 6}" y="${y(t) + 4}" text-anchor="end">${opts.tickFmt ? opts.tickFmt(t) : t}</text>`;
    });
    cols.forEach((c, i) => {
      const x = m.l + i * band + (band - barW) / 2;
      tips.push(c.tip);
      let base = m.t + plotH;
      const segs = series.map(se => ({ se, v: c.values[se.id] || 0 })).filter(s => s.v > 0);
      segs.forEach((s, j) => {
        let h = (s.v / max) * plotH;
        const isTop = j === segs.length - 1;
        const drawH = j === 0 ? h : h - gap;              // 2px surface gap between segments
        if (drawH > 0.4) bars += `<path class="mark" data-g="${esc(s.se.id)}" d="${barPath(x, base - (j === 0 ? 0 : gap) - drawH, barW, drawH, 'up', isTop ? 4 : 0)}" fill="${s.se.color}" pointer-events="none"></path>`;
        base -= h;
      });
      bars += `<rect class="hit" x="${m.l + i * band}" y="${m.t}" width="${band}" height="${plotH}" data-i="${i}"${c.id ? ` data-id="${esc(c.id)}"` : ''}></rect>`;
      if (c.label) labels += `<text x="${m.l + i * band + band / 2}" y="${height - 8}" text-anchor="middle">${esc(c.label)}</text>`;
    });
    el.innerHTML = `<svg width="${width}" height="${height}" role="img" aria-label="${esc(opts.label || 'Column chart')}">
      <g class="grid">${grid}</g>
      <line class="axis" x1="${m.l}" x2="${width - m.r}" y1="${m.t + plotH + 0.5}" y2="${m.t + plotH + 0.5}"></line>
      ${labels}${bars}</svg>`;
    wireTips(el.querySelector('svg'), tips, opts.onClick);
  };

  /* ------------------------------------------------------------ pie, with its key beside it */
  /* slices: [{ k, group, value, color, label, tip, id }], drawn clockwise from 12 o'clock in the order given;
     rows:   [{ k, id, name, color, valueText, pctText, tip, off }], the key. Hovering a slice lights its
     row and the other way round (same k). label sits outside the slice, when the slice is wide enough. */
  C.pie = (el, slices, rows, opts = {}) => {
    const avail = Math.max(240, el.clientWidth || 500);
    const side = avail >= 420;
    const box = Math.min(256, side ? Math.round(avail * 0.48) : avail);
    const c = box / 2, r = c - 26;
    const total = slices.reduce((s, x) => s + x.value, 0) || 1;
    const at = (turn, rad) => [c + rad * Math.sin(turn * 2 * Math.PI), c - rad * Math.cos(turn * 2 * Math.PI)].map(v => v.toFixed(2)).join(',');
    const tips = [];
    let marks = '', labels = '', from = 0;
    slices.forEach(s => {
      const share = s.value / total, to = from + share;
      const d = share > 0.9999
        ? `M${at(0, r)}A${r},${r} 0 1 1 ${at(0.5, r)}A${r},${r} 0 1 1 ${at(0, r)}z`
        : `M${c},${c}L${at(from, r)}A${r},${r} 0 ${share > 0.5 ? 1 : 0} 1 ${at(to, r)}z`;
      marks += `<path class="mark slice" d="${d}" fill="${s.color}" data-i="${tips.length}" data-k="${esc(s.k)}" data-g="${esc(s.group || '')}"${s.id ? ` data-id="${esc(s.id)}"` : ''}></path>`;
      tips.push(s.tip);
      if (s.label && share >= 0.045) {
        const mid = (from + to) * Math.PI;                  // a little further out at the sides, where words are wider than tall
        labels += `<text class="slice-lbl" x="${(c + (r + 18) * Math.sin(mid)).toFixed(2)}" y="${(c - (r + 13) * Math.cos(mid) + 4.5).toFixed(2)}" text-anchor="middle" pointer-events="none">${esc(s.label)}</text>`;
      }
      from = to;
    });
    const key = rows.map(x => {
      const i = tips.push(x.tip) - 1;
      return `<li><button type="button" class="pie-row${x.off ? ' off' : ''}" data-i="${i}" data-k="${esc(x.k)}"${x.id ? ` data-id="${esc(x.id)}"` : ''}>
        <i style="--c:${x.color}"></i><span class="n">${esc(x.name)}</span><span class="v num">${esc(x.valueText)}</span><span class="p num">${esc(x.pctText)}</span></button></li>`;
    }).join('');
    el.innerHTML = `<div class="pie${side ? '' : ' pie-stack'}">
      <svg width="${box}" height="${box}" role="img" aria-label="${esc(opts.label || 'Pie chart')}">${marks}${labels}</svg>
      <div class="pie-key">${opts.head || ''}<ul>${key}</ul></div></div>`;
    const pie = el.querySelector('.pie');
    wireTips(pie, tips, opts.onClick, m => {
      const k = m ? m.dataset.k : null;
      C.light(pie, 'k', k);
      DD.$$('.pie-row', pie).forEach(b => b.classList.toggle('hot', k !== null && b.dataset.k === k));
    });
  };

  /* ------------------------------------------------------------ heat map (apps × days) */
  C.HEAT_BINS = [0, 10, 30, 60, 120, 240];        // minutes: <10, 10–30, 30–60, 1–2 h, 2–4 h, 4 h+
  C.heatLevel = min => {
    if (!(min > 0)) return 0;
    let l = 1; for (let i = 1; i < C.HEAT_BINS.length; i++) if (min >= C.HEAT_BINS[i]) l = i + 1;
    return Math.min(6, l);
  };
  /* rows: [{ id, label, cells: { dayKey: { v, tip } } }], days: ['YYYY-MM-DD', …] */
  C.heatmap = (el, rows, days, opts = {}) => {
    const avail = Math.max(280, el.clientWidth || 600);
    const labelW = Math.min(190, Math.round(avail * 0.3));
    const gap = 2;
    let cell = Math.floor((avail - labelW - 4) / days.length) - gap;
    cell = Math.max(8, Math.min(26, cell));
    const rowH = Math.max(cell, 14) + gap, top = 22;
    const width = labelW + days.length * (cell + gap) + 4;
    const height = top + rows.length * rowH + 4;
    const tips = [];
    let head = '', body = '';
    /* column labels: month starts, plus Mondays when there is room */
    let lastMonth = -1;
    days.forEach((d, i) => {
      const dt = DD.parseDay(d), x = labelW + i * (cell + gap);
      const newMonth = dt.getMonth() !== lastMonth;
      const monday = dt.getDay() === 1;
      if (newMonth || (monday && cell >= 12 && i > 0)) {
        head += `<text x="${x}" y="${top - 8}">${esc(newMonth ? DD.fmt.date(dt).replace(/,.*$/, '') : String(dt.getDate()))}</text>`;
      }
      if (newMonth) lastMonth = dt.getMonth();
      if (dt.getDay() === 1 && i > 0) head += `<line x1="${x - gap / 2}" x2="${x - gap / 2}" y1="${top - 4}" y2="${height - 4}" stroke="var(--grid)" stroke-width="1"></line>`;
    });
    rows.forEach((r, ri) => {
      const y = top + ri * rowH;
      body += `<g class="row"><text class="lbl" x="${labelW - 10}" y="${y + rowH / 2 + 3}" text-anchor="end" data-i="${tips.length}" data-id="${esc(r.id)}" style="cursor:pointer">${esc(trunc(r.label, Math.floor(labelW / 7.4)))}</text>`;
      tips.push(r.tip || esc(r.label));
      days.forEach((d, i) => {
        const c = r.cells[d];
        const lvl = c ? C.heatLevel(c.v) || (c.edits ? 1 : 0) : 0;
        const x = labelW + i * (cell + gap);
        if (c && (c.v > 0 || c.edits)) {
          body += `<rect x="${x}" y="${y + (rowH - gap - Math.max(cell, 14)) / 2}" width="${cell}" height="${Math.max(cell, 14)}" rx="2.5" fill="var(--heat-${lvl})" data-i="${tips.length}" data-id="${esc(r.id)}"></rect>`;
          tips.push(c.tip);
        } else {
          body += `<rect x="${x}" y="${y + (rowH - gap - Math.max(cell, 14)) / 2}" width="${cell}" height="${Math.max(cell, 14)}" rx="2.5" fill="var(--heat-0)" pointer-events="none"></rect>`;
        }
      });
      body += '</g>';
    });
    el.innerHTML = `<svg width="${width}" height="${height}" role="img" aria-label="${esc(opts.label || 'Heat map')}">${head}${body}</svg>`;
    wireTips(el.querySelector('svg'), tips, opts.onClick);
  };

  /* ------------------------------------------------------------ single-series columns (drawer) */
  /* points: [{ label, v, tip }] */
  C.columns = (el, points, opts = {}) => {
    const width = Math.max(240, el.clientWidth || 500), height = opts.height || 120;
    const m = { l: 30, r: 4, t: 8, b: 20 };
    const plotW = width - m.l - m.r, plotH = height - m.t - m.b;
    const ticks = C.niceTicks(Math.max(...points.map(p => p.v), 0), 2), max = ticks[ticks.length - 1] || 1;
    const band = plotW / Math.max(1, points.length), barW = Math.max(1.5, Math.min(24, band - 2));
    const y = v => m.t + plotH - (v / max) * plotH;
    const tips = [];
    let grid = '', bars = '', labels = '';
    ticks.forEach(t => {
      grid += `<line x1="${m.l}" x2="${width - m.r}" y1="${Math.round(y(t)) + 0.5}" y2="${Math.round(y(t)) + 0.5}"></line>`;
      labels += `<text x="${m.l - 5}" y="${y(t) + 4}" text-anchor="end">${opts.tickFmt ? opts.tickFmt(t) : t}</text>`;
    });
    points.forEach((p, i) => {
      const x = m.l + i * band + (band - barW) / 2, h = (p.v / max) * plotH;
      tips.push(p.tip);
      if (h > 0.3) bars += `<path d="${barPath(x, m.t + plotH - h, barW, h, 'up', barW >= 8 ? 4 : barW / 2)}" fill="${opts.color || 'var(--g1)'}" pointer-events="none"></path>`;
      bars += `<rect class="hit" x="${m.l + i * band}" y="${m.t}" width="${band}" height="${plotH}" data-i="${i}"></rect>`;
      if (p.label) labels += `<text x="${m.l + i * band + band / 2}" y="${height - 5}" text-anchor="middle">${esc(p.label)}</text>`;
    });
    el.innerHTML = `<svg width="${width}" height="${height}" role="img" aria-label="${esc(opts.label || 'Columns')}">
      <g class="grid">${grid}</g><line class="axis" x1="${m.l}" x2="${width - m.r}" y1="${m.t + plotH + 0.5}" y2="${m.t + plotH + 0.5}"></line>
      ${labels}${bars}</svg>`;
    wireTips(el.querySelector('svg'), tips);
  };
})();
