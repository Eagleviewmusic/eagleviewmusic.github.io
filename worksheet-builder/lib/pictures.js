/* pictures.js — the larger drawings: theater map, stage scene, conducting
   patterns, connect-the-dots, color-by-code, fortune teller, graph grids.
   Every function returns an SVG string. */
(function () {
  'use strict';
  const { glyph, svg, dancer, f } = Draw;

  /* a dancer() picture placed inside another SVG */
  function place(pic, x, y) { return pic.replace('<svg ', `<svg x="${f(x)}" y="${f(y)}" `); }
  function tag(n, x, y) {
    return `<g class="tag"><circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="#111" stroke-width="2"/>`
      + `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="700">${n}</text></g>`;
  }

  /* ---- theater seen from above (label it) ---- */
  function theater(key) {
    let s = `<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#bbb" stroke-width="2"/></pattern></defs>`;
    s += `<rect x="40" y="14" width="70" height="118" fill="url(#hatch)" stroke="#111" stroke-width="1.5"/>`;
    s += `<rect x="490" y="14" width="70" height="118" fill="url(#hatch)" stroke="#111" stroke-width="1.5"/>`;
    s += `<rect x="110" y="14" width="380" height="118" fill="#f2f2f2" stroke="#111" stroke-width="2"/>`;
    let scal = 'M110 132';
    for (let x = 110; x < 490; x += 19) scal += ' q9.5 9 19 0';
    s += `<path d="${scal}" fill="none" stroke="#111" stroke-width="3"/>`;
    s += `<path d="M120 146 L480 146 Q480 206 300 210 Q120 206 120 146 Z" fill="#fff" stroke="#111" stroke-width="2"/>`;
    for (let x = 150; x <= 450; x += 25) {
      const y = 158 + 14 * (1 - Math.pow((x - 300) / 170, 2));
      s += `<circle cx="${x}" cy="${f(y)}" r="4.5" fill="#bbb"/>`;
      if (x >= 175 && x <= 425 && Math.abs(x - 300) > 30) s += `<circle cx="${x}" cy="${f(y + 17)}" r="4.5" fill="#bbb"/>`;
    }
    s += `<rect x="288" y="178" width="24" height="18" rx="3" fill="#777"/>`;
    for (let row = 0; row < 3; row++) {
      const y = 232 + row * 22, n = 16 + row * 2, span = 400 + row * 60;
      for (let i = 0; i < n; i++) s += `<rect x="${f(300 - span / 2 + i * span / (n - 1) - 8)}" y="${y}" width="16" height="13" rx="4" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
    }
    s += tag(1, 300, 64) + tag(2, 75, 64) + tag(3, 470, 140) + tag(4, 180, 172) + tag(5, 340, 186) + tag(6, 300, 300);
    if (key) {
      const t = (x, y, w) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="700" class="key-ink">${w}</text>`;
      s += t(300, 96, 'stage') + t(75, 98, 'wings') + t(440, 120, 'curtain') + t(220, 196, 'orchestra pit') + t(388, 190, 'podium') + t(380, 304, 'audience');
    }
    return svg(600, 318, s, 'pic', 'a theater seen from above');
  }

  /* ---- a stage scene for See / Think / Wonder ---- */
  function stageScene() {
    let s = '';
    s += `<rect x="30" y="8" width="540" height="232" fill="#fff" stroke="#111" stroke-width="3"/>`;
    s += `<path d="M30 8 H560 V30 Q545 44 530 30 Q515 44 500 30 Q485 44 470 30 Q455 44 440 30 Q425 44 410 30 Q395 44 380 30 Q365 44 350 30 Q335 44 320 30 Q305 44 290 30 Q275 44 260 30 Q245 44 230 30 Q215 44 200 30 Q185 44 170 30 Q155 44 140 30 Q125 44 110 30 Q95 44 80 30 Q65 44 50 30 Q40 40 30 30 Z" fill="#ddd" stroke="#111" stroke-width="1.6"/>`;
    s += `<path d="M33 30 H112 Q90 100 104 150 Q114 200 84 238 H33 Z" fill="#e7e7e7" stroke="#111" stroke-width="1.6"/>`;
    s += `<path d="M567 30 H488 Q510 100 496 150 Q486 200 516 238 H567 Z" fill="#e7e7e7" stroke="#111" stroke-width="1.6"/>`;
    s += `<line x1="84" y1="226" x2="516" y2="226" stroke="#999" stroke-width="1.5"/>`;
    // tree with a star
    s += `<polygon points="430,78 474,206 386,206" fill="#f4f4f4" stroke="#111" stroke-width="2"/><rect x="423" y="206" width="14" height="18" fill="#999"/>`;
    s += `<text x="430" y="84" text-anchor="middle" font-size="26">★</text>`;
    [[416, 150], [444, 128], [430, 176], [408, 190], [456, 186], [440, 160], [422, 118]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#111" stroke-width="1.6"/>`; });
    // the dancers
    s += place(dancer('arabesque', { w: 118, floor: false }), 170, 92);
    s += place(dancer('releve', { w: 104, floor: false }), 272, 102);
    // the pit with the conductor
    s += `<path d="M70 240 H530 V262 Q300 300 70 262 Z" fill="#f2f2f2" stroke="#111" stroke-width="2"/>`;
    for (let i = 0; i < 15; i++) if (i !== 7) s += `<circle cx="${100 + i * 28.6}" cy="${262 - Math.abs(7 - i) * 1.3}" r="7" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
    s += `<g stroke="#111" stroke-width="2.4" stroke-linecap="round" fill="none"><circle cx="300" cy="246" r="8" fill="#fff"/><line x1="300" y1="254" x2="300" y2="276"/><polyline points="284,240 290,256 300,258 310,256 318,236"/><line x1="318" y1="236" x2="334" y2="222" stroke-width="1.4"/></g>`;
    // the audience
    for (let i = 0; i < 19; i++) s += `<path d="M${16 + i * 30} 330 a13 13 0 0 1 26 0 Z" fill="#555"/>`;
    return svg(600, 332, s, 'pic', 'a ballet on stage, the orchestra pit and the audience');
  }

  /* ---- conducting patterns to trace ---- */
  const CONDUCT = {
    2: { segs: [['L', 65, 100], ['Q', 104, 90, 66, 14]], pts: [[65, 100, 1], [66, 14, 2]] },
    3: { segs: [['L', 65, 100], ['Q', 92, 104, 112, 82], ['Q', 96, 36, 66, 14]], pts: [[65, 100, 1], [112, 82, 2], [66, 14, 3]] },
    4: { segs: [['L', 65, 100], ['Q', 40, 100, 16, 80], ['Q', 64, 96, 114, 80], ['Q', 96, 36, 66, 14]], pts: [[65, 100, 1], [16, 80, 2], [114, 80, 3], [66, 14, 4]] }
  };
  function conduct(n, w) {
    const c = CONDUCT[n];
    let d = 'M65 12', s = '', px = 65, py = 12;
    c.segs.forEach(g => {
      let ex, ey, tx, ty;
      if (g[0] === 'L') { ex = g[1]; ey = g[2]; tx = ex - px; ty = ey - py; d += ` L${ex} ${ey}`; }
      else { ex = g[3]; ey = g[4]; tx = ex - g[1]; ty = ey - g[2]; d += ` Q${g[1]} ${g[2]} ${ex} ${ey}`; }
      const L = Math.hypot(tx, ty), ux = tx / L, uy = ty / L, bx = ex - ux * 8, by = ey - uy * 8;
      s += `<path d="M${f(bx + ux * 5)} ${f(by + uy * 5)} L${f(bx - uy * 4 - ux * 3)} ${f(by + ux * 4 - uy * 3)} L${f(bx + uy * 4 - ux * 3)} ${f(by - ux * 4 - uy * 3)} Z" fill="#888"/>`;
      px = ex; py = ey;
    });
    let out = `<path d="${d}" fill="none" stroke="#9a9a9a" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="0.1 6.5"/>` + s;
    out += `<circle cx="65" cy="12" r="4" fill="#111"/>`;
    c.pts.forEach(([x, y, k]) => { out += `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="700">${k}</text>`; });
    return svg(130, 118, out, 'pic conduct', `${n}-beat conducting pattern`).replace(/width="130" height="118"/, `width="${w || 170}" height="${f((w || 170) * 118 / 130)}"`);
  }

  /* ---- connect the dots: the tree that grows at midnight ---- */
  const TREE = [[100, 8], [140, 58], [122, 58], [162, 108], [138, 108], [184, 160], [110, 160], [110, 196], [90, 196], [90, 160], [16, 160], [62, 108], [38, 108], [78, 58], [60, 58]];
  const TREE_LABELS = ['1', '1&', '2', '2&', '3', '3&', '4', '4&', '5', '5&', '6', '6&', '7', '7&', '8'];
  function connectDots(key) {
    let s = '';
    if (key) s += `<polygon class="key-line" points="${TREE.map(p => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    TREE.forEach(([x, y], i) => {
      let dx = x - 100, dy = y - 112; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      if (i === 0) { dx = 0; dy = -1; }
      s += `<circle cx="${x}" cy="${y}" r="2.6" fill="#111"/>`;
      s += `<text x="${f(x + dx * 10)}" y="${f(y + dy * 10 + 3.2)}" text-anchor="middle" font-size="8.5" font-weight="700">${TREE_LABELS[i]}</text>`;
    });
    return svg(200, 222, `<g transform="translate(0 12)">${s}</g>`, 'pic dots', 'connect the dots').replace('width="200" height="222"', 'width="440" height="488"');
  }

  /* ---- color by code: the Sugar Plum Fairy's crown ---- */
  const CROWN = [
    '.............',
    '.Y....Y....Y.',
    '.YY..YYY..YY.',
    '.YYY.YBY.YYY.',
    '.YYYYYYYYYYY.',
    '.YRYYYBYYYRY.',
    '.YYYYYYYYYYY.',
    '.BBBBBBBBBBB.',
    '.............'
  ];
  const CROWN_FILL = { Y: '#f6c90e', R: '#e2457a', B: '#4b7fd8', '.': '#fff' };
  function crown(key) {
    const c = 46, ss = 6;
    let s = '';
    CROWN.forEach((row, r) => [...row].forEach((ch, k) => {
      const x = k * c, y = r * c;
      s += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${key ? CROWN_FILL[ch] : '#fff'}" stroke="#777" stroke-width="1"/>`;
      if (key) return;
      const cx = x + c / 2, cy = y + c / 2 + 8;
      if (ch === '.') s += glyph('restQuarter', cx - 4, y + c / 2, ss);
      else if (ch === 'B') s += glyph('noteheadWhole', cx - 5, y + c / 2, ss);
      else {
        const name = ch === 'Y' ? 'noteheadBlack' : 'noteheadHalf', hw = 425 * ss / 360;
        s += glyph(name, cx - hw / 2, cy, ss) + `<rect x="${f(cx + hw / 2 - 1)}" y="${f(cy - 20)}" width="1" height="19.4"/>`;
      }
    }));
    return svg(CROWN[0].length * c, CROWN.length * c, s, 'pic crown', 'color by code grid');
  }

  /* ---- fortune teller (cootie catcher) ---- */
  function fortuneTeller(corners, fortunes) {
    const S = 560, c = S / 4;
    let s = `<rect x="1" y="1" width="${S - 2}" height="${S - 2}" fill="#fff" stroke="#111" stroke-width="2" stroke-dasharray="7 4"/>`;
    const ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    let g = '';
    for (let k = 1; k < 4; k++) g += ln(k * c, 0, k * c, S) + ln(0, k * c, S, k * c);
    g += ln(0, 0, S, S) + ln(S, 0, 0, S);
    g += `<polygon points="${2 * c},0 ${S},${2 * c} ${2 * c},${S} 0,${2 * c}" fill="none"/>`;
    s += `<g stroke="#777" stroke-width="1.2">${g}</g>`;
    const txt = (x, y, rot, lines, size, weight) => {
      const lh = size * 1.18, y0 = -((lines.length - 1) * lh) / 2;
      return `<text transform="translate(${f(x)} ${f(y)}) rotate(${rot})" text-anchor="middle" font-size="${size}" font-weight="${weight || 600}">`
        + lines.map((t, i) => `<tspan x="0" y="${f(y0 + i * lh + size * .35)}">${t}</tspan>`).join('') + '</text>';
    };
    // corners: the words you spell out
    [[c / 2, c / 2], [S - c / 2, c / 2], [S - c / 2, S - c / 2], [c / 2, S - c / 2]].forEach(([x, y], i) => { s += txt(x, y, 0, [corners[i]], 19, 800); });
    // number flaps and the fortunes under them, by edge: top, right, bottom, left
    const num = [
      [[4 * c / 3, c / 3], [8 * c / 3, c / 3]], [[S - c / 3, 4 * c / 3], [S - c / 3, 8 * c / 3]],
      [[8 * c / 3, S - c / 3], [4 * c / 3, S - c / 3]], [[c / 3, 8 * c / 3], [c / 3, 4 * c / 3]]
    ];
    const fort = [
      [[5 * c / 3, 4 * c / 3], [7 * c / 3, 4 * c / 3]], [[S - 4 * c / 3, 5 * c / 3], [S - 4 * c / 3, 7 * c / 3]],
      [[7 * c / 3, S - 4 * c / 3], [5 * c / 3, S - 4 * c / 3]], [[4 * c / 3, 7 * c / 3], [4 * c / 3, 5 * c / 3]]
    ];
    const rot = [180, -90, 0, 90];
    const corner = [[2 * c, c], [3 * c, 2 * c], [2 * c, 3 * c], [c, 2 * c]];   // right angle of each fortune triangle
    let k = 0;
    for (let e = 0; e < 4; e++) for (let j = 0; j < 2; j++) {
      const [fx, fy] = fort[e][j], [rx, ry] = corner[e];
      s += txt(num[e][j][0], num[e][j][1], rot[e], [String(k + 1)], 24, 800);
      s += txt(fx + (rx - fx) * .22, fy + (ry - fy) * .22, rot[e], fortunes[k], 9.6, 600);
      k++;
    }
    return svg(S, S, s, 'pic teller', 'fortune teller to cut out and fold');
  }

  /* ---- a grid for a line graph of loudness ---- */
  function loudnessGrid() {
    const L = 54, T = 10, W = 600, H = 220, levels = ['ff', 'f', 'mf', 'mp', 'p', 'pp'];
    let s = '';
    levels.forEach((lv, i) => {
      const y = T + i * H / (levels.length - 1);
      s += `<line x1="${L}" y1="${y}" x2="${L + W}" y2="${y}" stroke="#ccc"/>`;
      s += `<text x="${L - 12}" y="${y + 5}" text-anchor="end" font-size="15" font-style="italic" font-weight="700" font-family="Georgia, serif">${lv}</text>`;
    });
    for (let i = 0; i <= 10; i++) {
      const x = L + i * W / 10;
      s += `<line x1="${x}" y1="${T}" x2="${x}" y2="${T + H}" stroke="${i % 5 ? '#e3e3e3' : '#bbb'}"/>`;
    }
    s += `<text x="${L}" y="${T + H + 22}" font-size="13" font-weight="700">START</text><text x="${L + W / 2}" y="${T + H + 22}" font-size="13" text-anchor="middle" fill="#666">middle</text><text x="${L + W}" y="${T + H + 22}" font-size="13" text-anchor="end" font-weight="700">END</text>`;
    s += `<rect x="${L}" y="${T}" width="${W}" height="${H}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    return svg(L + W + 6, T + H + 30, s, 'pic', 'loudness graph');
  }

  /* ---- bar graph grid ---- */
  function barGrid(cats, max, values) {
    const L = 36, T = 8, step = 22, W = 600, H = max * step, bw = W / cats.length;
    let s = '';
    for (let v = 0; v <= max; v++) {
      const y = T + H - v * step;
      s += `<line x1="${L}" y1="${y}" x2="${L + W}" y2="${y}" stroke="${v % 5 ? '#ddd' : '#aaa'}"/>`;
      s += `<text x="${L - 8}" y="${y + 4.5}" text-anchor="end" font-size="12">${v}</text>`;
    }
    cats.forEach((cname, i) => {
      const x = L + i * bw;
      if (values) s += `<rect class="key-fill" x="${f(x + bw * .2)}" y="${T + H - values[i] * step}" width="${f(bw * .6)}" height="${values[i] * step}"/>`;
      const words = cname.split(' ');
      words.forEach((w, j) => { s += `<text x="${f(x + bw / 2)}" y="${T + H + 18 + j * 15}" text-anchor="middle" font-size="12.5" font-weight="600">${w}</text>`; });
      if (i) s += `<line x1="${x}" y1="${T}" x2="${x}" y2="${T + H}" stroke="#eee"/>`;
    });
    s += `<rect x="${L}" y="${T}" width="${W}" height="${H}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    return svg(L + W + 6, T + H + 52, s, 'pic', 'bar graph');
  }

  /* ---- Venn diagram ---- */
  function venn(a, b) {
    let s = `<circle cx="230" cy="150" r="140" fill="none" stroke="#111" stroke-width="2.2"/><circle cx="410" cy="150" r="140" fill="none" stroke="#111" stroke-width="2.2"/>`;
    s += `<text x="150" y="40" text-anchor="middle" font-size="20" font-weight="800">${a}</text>`;
    s += `<text x="490" y="40" text-anchor="middle" font-size="20" font-weight="800">${b}</text>`;
    s += `<text x="320" y="40" text-anchor="middle" font-size="17" font-weight="800">Both</text>`;
    return svg(640, 296, s, 'pic venn', 'Venn diagram');
  }

  /* ---- concept web ---- */
  function web(center, spokes) {
    const cx = 320, cy = 170;
    let s = '';
    const pos = spokes.map((_, i) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / spokes.length;
      return [cx + Math.cos(a) * 232, cy + Math.sin(a) * 120];
    });
    pos.forEach(([x, y]) => { s += `<line x1="${cx}" y1="${cy}" x2="${f(x)}" y2="${f(y)}" stroke="#888" stroke-width="1.6"/>`; });
    pos.forEach(([x, y], i) => {
      s += `<rect x="${f(x - 82)}" y="${f(y - 34)}" width="164" height="68" rx="14" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
      s += `<text x="${f(x)}" y="${f(y - 15)}" text-anchor="middle" font-size="13" font-weight="800">${spokes[i]}</text>`;
      s += `<line x1="${f(x - 66)}" y1="${f(y + 6)}" x2="${f(x + 66)}" y2="${f(y + 6)}" stroke="#bbb"/><line x1="${f(x - 66)}" y1="${f(y + 24)}" x2="${f(x + 66)}" y2="${f(y + 24)}" stroke="#bbb"/>`;
    });
    s += `<ellipse cx="${cx}" cy="${cy}" rx="78" ry="34" fill="#f1f1f1" stroke="#111" stroke-width="2.4"/>`;
    s += `<text x="${cx}" y="${cy + 7}" text-anchor="middle" font-size="22" font-weight="800" letter-spacing="2">${center}</text>`;
    return svg(640, 340, s, 'pic web', 'concept web');
  }

  window.Pics = { theater, stageScene, conduct, connectDots, crown, fortuneTeller, loudnessGrid, barGrid, venn, web, place, CROWN };
})();
