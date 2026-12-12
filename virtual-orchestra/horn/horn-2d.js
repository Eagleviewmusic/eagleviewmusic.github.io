// The Virtual French Horn's flat drawing: a single horn in F seen from its rotor-cap face, as in a catalogue photo.
// An ordinary script (works when the page is opened by double-click): window.Horn2D.createHorn(el, { labels, light }).
// Every tube comes from horn-shape.js (the same measurements the 3D model is built from), so the two pictures agree.
//
//   setValves([b1, b2, b3], colour)   which levers are down, and the note's colour (null = nothing shown)
//   setLight('all' | 'moving')        all = the whole path the air takes for that note; moving = the pressed valves
//   setLabels('off' | 'fingers' | 'parts'),  idealHeight(width),  settle(),  info()
(function (root) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  // outline, edge (the shaded side), mid, light, highlight
  const PAL = {
    brass: { o: '#6f4d12', e: '#b08a2c', m: '#e3bf5e', l: '#f7e6a6', h: '#fffbe8' },
    nickel: { o: '#5d5e62', e: '#9c9c99', m: '#d2d2cc', l: '#f1f1ed', h: '#ffffff' },
    silver: { o: '#5a5e66', e: '#a3a8ae', m: '#dfe3e6', l: '#f6f8f9', h: '#ffffff' },
  };
  const ROLES = ['o', 'e', 'm', 'l', 'h'];
  const hex = c => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const toHex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
  // a metal in the note's colour: the same five shades, built round the colour
  function litPalette(colour, metal) {
    const p = { o: mix(colour, '#000000', 0.62), e: mix(colour, '#000000', 0.3), m: mix(colour, '#ffffff', 0.12), l: mix(colour, '#ffffff', 0.55), h: mix(colour, '#ffffff', 0.9) };
    if (metal === 'brass') return p;
    const base = PAL[metal], out = {};
    ROLES.forEach(r => out[r] = mix(base[r], p[r], 0.6));   // nickel takes a paler tint
    return out;
  }
  const f = v => (Math.round(v * 10) / 10).toString();

  function createHorn(container, options) {
    const H = root.HornShape;
    if (!H || !container) return null;
    options = options || {};
    let labels = options.labels || 'off', light = options.light === 'moving' ? 'moving' : 'all';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'horn2d');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.style.cssText = 'display:block;width:100%;height:100%;overflow:visible';
    container.appendChild(svg);

    // ----- the groups that can light: key = light group + metal -----
    const keys = {};                                   // key -> { lit, metal }
    const keyOf = (lit, metal) => { const k = lit + (metal === 'brass' ? 'B' : metal === 'nickel' ? 'N' : 'S'); keys[k] = keys[k] || { lit, metal }; return k; };
    [1, 2, 3].forEach(n => { keys['lv' + n] = { lit: 'lv' + n, metal: 'nickel' }; keys['cap' + n] = { lit: 'cap' + n, metal: 'nickel' }; });

    // ----- drawing: everything is a piece with a depth, painted back to front -----
    const pieces = [];
    const Y = y => -y;
    const LX = -0.5, LY = -0.86;                        // the light comes from the upper left (screen directions)
    // a stretch of tube as five strokes: outline, body, shaded side, lit side, highlight
    function strokes(pts, r, key, z, thin) {
      const P = pts.map(p => [p[0], Y(p[1])]);
      const side = P.map((p, i) => {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
        let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
        const nx = -ty, ny = tx, s = nx * LX + ny * LY;
        return [nx * s, ny * s];
      });
      const d = k => P.map((p, i) => (i ? 'L' : 'M') + f(p[0] + side[i][0] * k) + ' ' + f(p[1] + side[i][1] * k)).join('');
      let s = `<path class="${key}-o" stroke-width="${f(2 * r + 1)}" d="${d(0)}"/><path class="${key}-m" stroke-width="${f(2 * r)}" d="${d(0)}"/>`;
      if (!thin) s += `<path class="${key}-e" stroke-width="${f(r * 0.95)}" d="${d(-0.46 * r)}"/><path class="${key}-l" stroke-width="${f(r * 0.7)}" d="${d(0.36 * r)}"/><path class="${key}-h" stroke-width="${f(r * 0.2)}" d="${d(0.44 * r)}"/>`;
      pieces.push({ z, s });
    }
    // a stretch of a FAT tube as bands that follow it (its width changes along it, which strokes cannot do)
    function fat(all, i0, i1, key, z) {
      const A = all.map(q => [q[0], Y(q[1]), q[3]]), P = A.slice(i0, i1 + 1);
      // each point's own direction, taken from its neighbours on the WHOLE tube, so neighbouring stretches meet exactly
      const N = P.map((q, i) => { const a = A[Math.max(0, i0 + i - 1)], b = A[Math.min(A.length - 1, i0 + i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
      const sg = N.map(n => n[0] * LX + n[1] * LY);                                   // how far that side faces the light (-1 to 1)
      const side = fr => P.map((q, i) => f(q[0] + N[i][0] * q[2] * fr) + ' ' + f(q[1] + N[i][1] * q[2] * fr));
      // the same three bands the thin tubes' strokes make: each slides across the tube as it turns to or from the light
      const at = (c, w) => P.map((q, i) => { const o = Math.max(-1, Math.min(1, c * sg[i] + w)) * q[2]; return f(q[0] + N[i][0] * o) + ' ' + f(q[1] + N[i][1] * o); });
      const band = (c, w) => 'M' + at(c, -w).join('L') + 'L' + at(c, w).reverse().join('L') + 'Z';
      pieces.push({ z, s: `<path class="f${key}-m" d="M${side(-1).join('L')}L${side(1).reverse().join('L')}Z"/><path class="${key}-o" stroke-width="1" d="M${side(-1).join('L')}"/><path class="${key}-o" stroke-width="1" d="M${side(1).join('L')}"/>` +
        `<path class="f${key}-e" d="${band(-0.46, 0.475)}"/><path class="f${key}-l" d="${band(0.36, 0.35)}"/><path class="f${key}-h" d="${band(0.44, 0.1)}"/>` });
    }
    const CH = 5, FAT = 10.5;
    for (const t of H.tubes) {
      if (t.id === 'flare') continue;
      const key = keyOf(t.lit, t.metal), p = t.pts;
      for (let i = 0; i < p.length - 1; i += CH) {
        const seg = p.slice(i, Math.min(p.length, i + CH + 2));
        if (seg.length < 2) continue;
        const z = seg.reduce((a, q) => a + q[2], 0) / seg.length, r = seg.reduce((a, q) => a + q[3], 0) / seg.length;
        if (r > FAT) fat(p, i, Math.min(p.length - 1, i + CH), key, z); else strokes(seg, r, key, z);
      }
    }
    for (const s of H.sleeves) strokes([s.a, s.b], s.r, keyOf(s.lit, s.metal), (s.a[2] + s.b[2]) / 2 + 1.5);
    for (const p of H.posts) {
      const key = keyOf(p.part === 'mainSlide' ? 'main' : 'fixed', p.metal), z = (p.a[2] + p.b[2]) / 2 - 2;
      strokes([p.a, p.b], p.r, key, z, true);
      // a small diamond-shaped foot where the brace meets each tube, lying along the tube (across the brace)
      const dx = p.b[0] - p.a[0], dy = -(p.b[1] - p.a[1]), l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, L = 4.2, W = 1.9;
      let feet = '';
      for (const q of [p.a, p.b]) { const x = q[0], y = Y(q[1]); feet += `<path class="f${key}-m ${key}-o" stroke-width="0.7" d="M${f(x - uy * L)} ${f(y + ux * L)}L${f(x + ux * W)} ${f(y + uy * W)}L${f(x + uy * L)} ${f(y - ux * L)}L${f(x - ux * W)} ${f(y - uy * W)}Z"/>`; }
      pieces.push({ z: z + 9, s: feet });
    }

    // flat parts: a plain face with one light line along it
    function flat(pts, half, key, z) {
      strokes(pts, half, key, z, true);
      if (half > 1.5) pieces.push({ z: z + 0.01, s: `<path class="${key}-l" stroke-width="${f(half * 0.36)}" d="${pts.map((q, i) => (i ? 'L' : 'M') + f(q[0] - half * 0.3) + ' ' + f(Y(q[1]) - half * 0.2)).join('')}"/>` });
    }
    // the two plates the lever rack stands on, and the flat straps (seen edge-on when their face looks down)
    for (const p of H.saddles || []) flat([p.a, p.b], p.width / 2, keyOf('fixed', p.metal), (p.a[2] + p.b[2]) / 2 + 2);
    for (const st of H.straps || []) flat(st.pts, Math.max(0.8, (st.face && Math.abs(st.face[2]) > 0.5 ? st.width : st.thick) / 2), keyOf('fixed', st.metal), st.pts.reduce((a, q) => a + q[2], 0) / st.pts.length + 6);

    // the small fixed ring
    { const g = H.ring, k = keyOf('fixed', 'brass');
      pieces.push({ z: g.c[2], s: `<circle class="${k}-o" cx="${g.c[0]}" cy="${Y(g.c[1])}" r="${g.r}" stroke-width="5"/><circle class="${k}-m" cx="${g.c[0]}" cy="${Y(g.c[1])}" r="${g.r}" stroke-width="4"/><circle class="${k}-l" cx="${g.c[0] - 0.5}" cy="${Y(g.c[1]) - 0.6}" r="${g.r}" stroke-width="1.3"/>` }); }

    // the rotor casings (brass) and their caps (nickel, knurled rim, a slot across the middle)
    for (const r of H.rotors) {
      const k = keyOf('valves', 'brass'), c = 'cap' + r.n, x = r.c[0], y = Y(r.c[1]);
      pieces.push({ z: r.zFront - 4, s: `<circle class="f${k}-m ${k}-o" cx="${x}" cy="${y}" r="${r.rCase + 0.6}" stroke-width="1"/>` });
      pieces.push({ z: r.zFront + 2, s:
        `<circle class="f${c}-m ${c}-o" cx="${x}" cy="${y}" r="${r.rCap}" stroke-width="1"/>` +
        `<circle class="${c}-e" cx="${x}" cy="${y}" r="${r.rCap - 1.3}" stroke-width="2" stroke-dasharray="0.9 0.8"/>` +
        `<circle class="f${c}-l" cx="${x}" cy="${y}" r="${r.rCap - 2.6}"/>` +
        `<circle class="f${c}-m ${c}-e" cx="${x + 0.6}" cy="${y + 0.5}" r="6.4" stroke-width="0.7"/>` +
        `<circle class="f${c}-h" cx="${x - 1.2}" cy="${y - 1.6}" r="3.6"/>` +
        `<path class="${c}-o" stroke-width="1.1" d="M${f(x + 0.4)} ${f(y - 3.4)}L${f(x + 0.9)} ${f(y + 3.6)}"/>` });
    }

    // the hinge rod with its springs
    { const a = H.rod.a, b = H.rod.b, k = keyOf('fixed', 'nickel');
      strokes([a, b], H.rod.r, k, a[2] - 1, true);
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]), at = t => f(a[0] + (b[0] - a[0]) * t) + ' ' + f(Y(a[1] + (b[1] - a[1]) * t));
      const feet = H.levers.map(L => Math.hypot(L.pivot[0] - a[0], L.pivot[1] - a[1]) / len), gap = 4.5 / len;
      const d = [[0.04, feet[0] - gap], [feet[0] + gap, feet[1] - gap], [feet[1] + gap, feet[2] - gap], [feet[2] + gap, 0.96]].map(([t0, t1]) => 'M' + at(t0) + 'L' + at(t1)).join('');
      pieces.push({ z: a[2], s: `<path class="${k}-m" stroke-width="6" d="${d}"/><path class="${k}-o" stroke-width="6" stroke-dasharray="0.55 0.95" d="${d}"/><circle class="f${k}-m ${k}-o" cx="${a[0] - 2}" cy="${Y(a[1]) - 0.4}" r="3" stroke-width="0.8"/><circle class="f${k}-m ${k}-o" cx="${b[0] + 2}" cy="${Y(b[1]) + 0.4}" r="3" stroke-width="0.8"/>` }); }

    // the hooks
    { const h = H.hooks.finger, k = keyOf('fixed', 'nickel'), a = h.plate[0], b = h.plate[1];
      const ux = (b[0] - a[0]), uy = (b[1] - a[1]), l = Math.hypot(ux, uy), tx = ux / l, ty = uy / l, w = h.width / 2;
      const pt = (s, o) => f(a[0] + tx * s - ty * o) + ' ' + f(Y(a[1] + ty * s + tx * o));
      pieces.push({ z: 40, s: `<path class="f${k}-m ${k}-o" stroke-width="1" stroke-linejoin="round" d="M${pt(-7, 0)}L${pt(2, w)}L${pt(l, w)}L${pt(l + 5, w * 0.4)}L${pt(l + 6.5, -w * 1.5)}L${pt(l + 1, -w * 1.9)}L${pt(l - 3, -w)}L${pt(2, -w)}Z"/><path class="${k}-h" stroke-width="1.6" d="M${pt(3, w * 0.35)}L${pt(l - 2, w * 0.35)}"/>` }); }
    { const h = H.hooks.thumb; flat(h.pts, h.width / 2, keyOf('fixed', h.metal || 'nickel'), 38); }

    // the mouthpiece: a wide flat rim, a deep funnel cup running into a slim stem
    { const m = H.mouthpiece, k = keyOf('mouthpiece', 'silver'), x0 = m.rim[0], y0 = Y(m.rim[1]), x1 = x0 + m.length - m.inside;
      const prof = [[0, m.rimR], [2.2, m.rimR], [3.4, m.rimR - 1.6], [8, 9.6], [14, 7.4], [20, 5.9], [25, 5.2], [27, 5.9], [29.5, 5.9], [31, 4.6], [x1 - x0, 3.9]];
      const top = prof.map(p => f(x0 + p[0]) + ' ' + f(y0 - p[1])), bot = prof.slice().reverse().map(p => f(x0 + p[0]) + ' ' + f(y0 + p[1]));
      const band = (a, b) => 'M' + prof.map(p => f(x0 + p[0]) + ' ' + f(y0 + p[1] * a)).join('L') + 'L' + prof.slice().reverse().map(p => f(x0 + p[0]) + ' ' + f(y0 + p[1] * b)).join('L') + 'Z';
      pieces.push({ z: m.rim[2] + 3, s: `<path class="f${k}-m ${k}-o" stroke-width="1" stroke-linejoin="round" d="M${top.join('L')}L${bot.join('L')}Z"/><path class="f${k}-e" d="${band(0.35, 0.9)}"/><path class="f${k}-l" d="${band(-0.75, -0.2)}"/><path class="f${k}-h" d="${band(-0.56, -0.4)}"/>` }); }

    // the bell flare, seen from behind: long bands that follow the flare, the near half of the rim beyond them
    { const t = H.tubeById('flare'), k = keyOf('flare', 'brass'), B = H.bell, p = t.pts;
      const P = p.map(q => [q[0], Y(q[1]), q[3]]);
      const N = P.map((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
      const sgn = (N[N.length - 1][0] * LX + N[N.length - 1][1] * LY) > 0 ? 1 : -1;       // +1 across = toward the light
      const edge = fr => P.map((q, i) => f(q[0] + N[i][0] * q[2] * fr * sgn) + ' ' + f(q[1] + N[i][1] * q[2] * fr * sgn));
      const band = (a, b) => 'M' + edge(a).join('L') + 'L' + edge(b).reverse().join('L') + 'Z';
      // the rim: an ellipse lying across the end; its near half shows beyond the flare
      const c = [B.c[0], Y(B.c[1])], ax = [-B.n[0], B.n[1]], al = Math.hypot(ax[0], ax[1]), un = [ax[0] / al, ax[1] / al];   // screen direction from the rim back up the bell
      const across = [-un[1], un[0]], tip = B.r * Math.abs(B.n[2]);
      const ell = (k1, k2) => { const o = []; for (let a = 0; a <= 180; a += 6) { const ca = Math.cos(a * Math.PI / 180), sa = Math.sin(a * Math.PI / 180); o.push(f(c[0] + across[0] * B.r * ca * k1 - un[0] * tip * sa * k2) + ' ' + f(c[1] + across[1] * B.r * ca * k1 - un[1] * tip * sa * k2)); } return o; };
      const outer = ell(1, 1);
      let s = `<path class="f${k}-l ${k}-o" stroke-width="1.1" stroke-linejoin="round" d="M${outer.join('L')}Z"/>`;
      s += `<path class="f${k}-m ${k}-o" stroke-width="1.1" stroke-linejoin="round" d="${band(-1, 1)}"/>`;
      s += `<path class="f${k}-e" d="${band(-1, -0.74)}"/><path class="f${k}-l" d="${band(-0.2, 0.62)}"/><path class="f${k}-h" opacity="0.85" d="${band(0.12, 0.4)}"/><path class="f${k}-e" opacity="0.55" d="${band(0.86, 1)}"/>`;
      s += `<path class="f${k}-m" opacity="0.7" d="M${ell(1, 1).join('L')}L${ell(0.985, 0.62).reverse().join('L')}Z"/>`;
      s += `<path class="${k}-o" stroke-width="1.1" stroke-linejoin="round" d="M${outer.join('L')}"/><path class="${k}-h" stroke-width="1.5" d="M${ell(0.992, 0.93).slice(3, 22).join('L')}"/>`;
      pieces.push({ z: 60, s });
      // the screw ring: a knurled nickel band where the flare comes off
      const R = B.ring, kn = keyOf('fixed', 'nickel'), rn = [R.n[0], -R.n[1]], rl = Math.hypot(rn[0], rn[1]), ru = [rn[0] / rl, rn[1] / rl], ra = [-ru[1], ru[0]], rc = [R.c[0], Y(R.c[1])];
      const q = (u, v) => f(rc[0] + ru[0] * u + ra[0] * v) + ' ' + f(rc[1] + ru[1] * u + ra[1] * v), h = R.len / 2;
      pieces.push({ z: 61, s: `<path class="f${kn}-m ${kn}-o" stroke-width="1" stroke-linejoin="round" d="M${q(-h, -R.r)}L${q(h, -R.r)}L${q(h, R.r)}L${q(-h, R.r)}Z"/><path class="${kn}-e" stroke-width="${f(R.len - 2.4)}" stroke-dasharray="0.9 1.1" d="M${q(0, -R.r + 1)}L${q(0, R.r - 1)}"/><path class="${kn}-h" stroke-width="1.2" d="M${q(-h + 1.4, -R.r * 0.55)}L${q(-h + 1.4, R.r * 0.1)}"/>` }); }

    pieces.sort((a, b) => a.z - b.z);

    // the levers: on top of everything, each its own group so it can dip and take the note's colour
    let leverHtml = '';
    for (const L of H.levers) {
      const k = 'lv' + L.n, a = L.pivot, b = L.tip, len = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
      const w = L.width / 2, nk = L.neck / 2;
      // drawn along +x from the hinge (0) to the tip (len): foot, slim neck, wide rounded spatula with a gentle curve
      const d = `M-4 -3.2 L6 -3.4 C${f(len * 0.3)} ${f(-nk - 0.4)} ${f(len * 0.42)} ${f(-nk)} ${f(len * 0.55)} ${f(-nk - 0.6)} C${f(len * 0.7)} ${f(-w * 0.9)} ${f(len * 0.8)} ${f(-w - 0.6)} ${f(len - w)} ${f(-w - 0.4)} A${f(w + 0.2)} ${f(w + 0.2)} 0 0 1 ${f(len - w)} ${f(w - 0.2)} C${f(len * 0.8)} ${f(w - 0.6)} ${f(len * 0.68)} ${f(nk + 1.6)} ${f(len * 0.55)} ${f(nk + 0.6)} C${f(len * 0.42)} ${f(nk)} ${f(len * 0.3)} ${f(nk + 0.6)} 6 3.4 L-4 3.2 Z`;
      leverHtml += `<g class="lever" data-n="${L.n}" transform="translate(${f(a[0])} ${f(Y(a[1]))}) rotate(${f(ang)})"><g class="dip">` +
        `<path class="f${k}-m ${k}-o" stroke-width="1" stroke-linejoin="round" d="${d}"/>` +
        `<path class="${k}-h" stroke-width="1.5" fill="none" d="M${f(len * 0.56)} ${f(-nk + 0.4)} C${f(len * 0.72)} ${f(-w * 0.6)} ${f(len * 0.82)} ${f(-w * 0.55)} ${f(len - w * 0.9)} ${f(-w * 0.5)}"/>` +
        `<path class="${k}-e" stroke-width="1" fill="none" d="M8 2.2 C${f(len * 0.3)} ${f(nk - 0.2)} ${f(len * 0.42)} ${f(nk - 0.6)} ${f(len * 0.55)} ${f(nk - 0.1)}"/>` +
        `</g></g>`;
    }

    // ----- the page of the drawing -----
    let css = '.horn2d path,.horn2d circle{fill:none;stroke:none;stroke-linecap:butt;stroke-linejoin:round}.horn2d .lever .dip{transition:none}.horn2d text{font:600 13px system-ui,-apple-system,Arial,sans-serif}';
    Object.keys(keys).forEach(k => ROLES.forEach(r => { css += `.horn2d .${k}-${r}{stroke:var(--${k}-${r})}.horn2d .f${k}-${r}{fill:var(--${k}-${r})}`; }));
    svg.innerHTML = `<style>${css}</style><g class="glow"></g><g class="art">${pieces.map(p => p.s).join('')}</g><g class="levers">${leverHtml}</g><g class="tags"></g>`;
    const tags = svg.querySelector('.tags');
    const dips = [1, 2, 3].map(n => svg.querySelector(`.lever[data-n="${n}"] .dip`));

    // ----- light and movement -----
    const order = ['mouthpiece', 'leadpipe', 'main', 'return', 'valves', 'v1', 'v2', 'v3', 'body', 'tail', 'flare'];
    const state = {};                                   // light group -> { amt, target, colour, wait }
    Object.keys(keys).forEach(k => { state[keys[k].lit] = state[keys[k].lit] || { amt: 0, target: 0, colour: '#ffffff', wait: 0 }; });
    let valves = [false, false, false], colour = null, press = [0, 0, 0], vel = [0, 0, 0], raf = 0, last = 0;
    function paint() {
      const st = svg.style;
      Object.keys(keys).forEach(k => {
        const g = keys[k], s = state[g.lit], base = PAL[g.metal];
        if (s.amt < 0.004) ROLES.forEach(r => st.setProperty(`--${k}-${r}`, base[r]));
        else { const lit = litPalette(s.colour, g.lit.startsWith('lv') || g.lit.startsWith('cap') ? 'brass' : g.metal); ROLES.forEach(r => st.setProperty(`--${k}-${r}`, mix(base[r], lit[r], s.amt * (g.lit.startsWith('cap') ? 0.75 : 1)))); }
      });
      dips.forEach((d, i) => { if (d) { const p = press[i]; d.setAttribute('transform', `scale(${f(100 - 7 * p) / 100} ${f(100 - 4 * p) / 100})`); d.style.filter = p > 0.05 && colour ? `drop-shadow(0 0 ${f(3 * p)}px ${colour})` : ''; } });
    }
    function aim() {
      const on = !!colour;
      order.forEach((name, i) => {
        const s = state[name]; if (!s) return;
        const v = /^v[123]$/.test(name) ? +name[1] : 0;
        let t = 0;
        if (on && name !== 'mouthpiece') t = v ? (valves[v - 1] ? 1 : 0) : (light === 'all' ? 1 : 0);
        if (t > s.target) s.wait = light === 'all' ? i * 0.045 : 0;      // the light runs along the air's path
        s.target = t; if (t) s.colour = colour;
      });
      [1, 2, 3].forEach(n => { for (const k of ['lv' + n, 'cap' + n]) { const s = state[k]; s.target = on && valves[n - 1] ? 1 : 0; s.wait = 0; if (s.target) s.colour = colour; } });
      state.fixed && (state.fixed.target = 0);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    }
    function step(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; let busy = false;
      Object.keys(state).forEach(k => {
        const s = state[k];
        if (s.wait > 0 && s.target > s.amt) { s.wait -= dt; busy = true; return; }
        const d = s.target - s.amt;
        if (Math.abs(d) > 0.003) { s.amt += d * (1 - Math.exp(-dt * (d > 0 ? 22 : 12))); busy = true; } else s.amt = s.target;
      });
      for (let i = 0; i < 3; i++) {                     // the levers: a quick spring, like a real key (small steps keep it steady)
        const goal = valves[i] ? 1 : 0, k = valves[i] ? 62 : 46, n = Math.ceil(dt / 0.003), h = dt / n;
        for (let j = 0; j < n; j++) { vel[i] += ((goal - press[i]) * k * k - 2 * 0.72 * k * vel[i]) * h; press[i] += vel[i] * h; }
        if (Math.abs(goal - press[i]) > 0.002 || Math.abs(vel[i]) > 0.02) busy = true; else { press[i] = goal; vel[i] = 0; }
      }
      paint();
      raf = busy ? requestAnimationFrame(step) : 0;
    }
    function settle() {
      Object.keys(state).forEach(k => { state[k].amt = state[k].target; state[k].wait = 0; });
      press = valves.map(v => v ? 1 : 0); vel = [0, 0, 0];
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      paint();
    }

    // ----- labels -----
    const VIEW = { off: [-246, -166, 428, 602], fingers: [-246, -178, 428, 614], parts: [-372, -166, 680, 602] };
    function drawLabels() {
      const v = VIEW[labels] || VIEW.off;
      svg.setAttribute('viewBox', v.join(' '));
      let s = '';
      if (labels === 'fingers') {
        for (const L of H.levers) { const x = L.tip[0] + 1.5, y = Y(L.tip[1]) - 14;
          s += `<circle cx="${f(x)}" cy="${f(y)}" r="8.5" style="fill:#1f2937;stroke:#fff;stroke-width:1.4"/><text x="${f(x)}" y="${f(y + 4.6)}" text-anchor="middle" style="fill:#fff">${L.n}</text>`; }
      } else if (labels === 'parts') {
        const cols = { left: [], right: [] };
        H.labels.forEach(l => cols[l.at[0] < 0 ? 'left' : 'right'].push(l));
        for (const side of ['left', 'right']) {
          const list = cols[side].sort((a, b) => b.at[1] - a.at[1]), n = list.length, top = -150, gap = Math.min(64, 560 / Math.max(1, n - 1));
          list.forEach((l, i) => {
            const w = l.text.length * 6.9 + 14, ty = Math.max(top + i * gap, Math.min(Y(l.at[1]), top + i * gap + 30)), yy = i ? Math.max(ty, list[i - 1]._y + 24) : ty; l._y = yy;
            const x = side === 'left' ? -366 : 304 - w, ex = side === 'left' ? x + w : x;
            s += `<path d="M${f(ex)} ${f(yy)}L${f(l.at[0])} ${f(Y(l.at[1]))}" style="stroke:#6b7280;stroke-width:1.1"/><circle cx="${f(l.at[0])}" cy="${f(Y(l.at[1]))}" r="2.4" style="fill:#1f2937;stroke:#fff;stroke-width:0.8"/>` +
              `<rect x="${f(x)}" y="${f(yy - 10.5)}" width="${f(w)}" height="21" rx="6" style="fill:#fff;stroke:#9ca3af;stroke-width:1"/><text x="${f(x + w / 2)}" y="${f(yy + 4.6)}" text-anchor="middle" style="fill:#1f2937">${l.text}</text>`;
          });
        }
      }
      tags.innerHTML = s;
    }

    drawLabels();
    aim(); settle();

    const api = {
      element: svg,
      setValves(v, c) { valves = [0, 1, 2].map(i => !!(v && v[i])); colour = c || null; aim(); },
      setLight(m) { light = m === 'moving' ? 'moving' : 'all'; aim(); },
      setLabels(m) { labels = VIEW[m] ? m : 'off'; drawLabels(); },
      idealHeight(width) { const v = VIEW[labels] || VIEW.off; return width * v[3] / v[2]; },
      resize() {},
      settle,
      info() { return { valves: valves.slice(), colour, light, labels, lit: Object.keys(state).filter(k => state[k].target > 0), pieces: pieces.length, press: press.slice() }; },
    };
    return api;
  }

  root.Horn2D = { createHorn };
})(window);
