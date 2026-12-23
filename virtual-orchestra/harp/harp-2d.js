// Virtual Harp: the three flat drawings, all made from the measurements in harp-shape.js.
//   Harp2D.create(svg)      the whole harp, as seen from the player's left: column, neck, strings, soundboard, base, pedals
//   Harp2D.closeup(svg)     fifteen strings from close by, with the two discs on each, and their names under them
//   Harp2D.pedals(svg)      the seven pedals in their notched slots, as the player sees them
//   Harp2D.markup({lite})   the harp's picture alone, as text (for its seat in the Orchestra Pit)
// They only draw and move; harp.js decides what is played and where the pedals are.
(function (global) {
  'use strict';
  const H = global.HarpShape, S = H.STRINGS, SVG = 'http://www.w3.org/2000/svg';
  const n = v => String(Math.round(v * 10) / 10);
  // (the harp's own measurements are HarpShape.BUILD: the 3D harp, harp-3d.js, is built from the same ones)
  const B = H.BUILD, inkOf = B.inkOf;

  // a smooth line through points (Catmull–Rom, as Béziers)
  function curve(pts, start = 'M') {
    let d = start + n(pts[0][0]) + ',' + n(pts[0][1]);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] || c;
      d += `C${n(b[0] + (c[0] - a[0]) / 6)},${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)},${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])},${n(c[1])}`;
    }
    return d;
  }

  // ==================== the whole harp ====================
  // Millimetres, the floor at y = GROUND. The harp stands leaning a little away from the player, as they do, so
  // everything above the base is slid sideways by LEAN for every millimetre up.
  const GROUND = 1870, LEAN = B.lean, BOX = { x: -365, y: -22, w: 1170, h: 1960 };
  const Y = h => GROUND - h;
  const SEEN = 0.24;                                       // how much of the soundboard shows (we stand a little in front)
  const boardX = B.boardX;                                 // the line the strings are tied along
  const halfBoard = h => B.halfBoard(h) * SEEN;
  const shellDepth = B.shellDepth, pinTop = B.pinTop;
  const NOTCH = B.notch;                                   // how far a pedal on the base moves for each notch (mm)

  function harp(o) {
    o = o || {};
    const id = o.id || 'hp', lite = !!o.lite;
    const steps = (a, b, k) => Array.from({ length: k + 1 }, (_, j) => a + (b - a) * j / k);
    const P = (x, h) => [x, Y(h)];
    const poly = pts => pts.map(p => n(p[0]) + ',' + n(p[1])).join(' ');
    const u = 'gradientUnits="userSpaceOnUse"';
    const stops = list => list.map(([at, c, op]) => `<stop offset="${at}" stop-color="${c}"${op == null ? '' : ` stop-opacity="${op}"`}/>`).join('');
    const defs = `<defs>
      <linearGradient id="${id}Gold" x1="0" x2="1">${stops([[0, '#6d4a10'], [.14, '#b98a2c'], [.34, '#f6dd8d'], [.46, '#fff4c4'], [.6, '#deb350'], [.84, '#9a6d1c'], [1, '#5c3d0c']])}</linearGradient>
      <linearGradient id="${id}GoldV" x1="0" y1="0" x2="0" y2="1">${stops([[0, '#fbe9a8'], [.3, '#dcb04c'], [.7, '#a87b22'], [1, '#6d4a10']])}</linearGradient>
      <linearGradient id="${id}Col" x1="0" x2="1">${stops([[0, '#2c0f06'], [.18, '#6b2c13'], [.4, '#b0602f'], [.52, '#c97a42'], [.68, '#93461f'], [1, '#2a0e05']])}</linearGradient>
      <linearGradient id="${id}Neck" ${u} x1="0" y1="${Y(1790)}" x2="0" y2="${Y(1200)}">${stops([[0, '#b7672f'], [.35, '#8a4119'], [1, '#5a240c']])}</linearGradient>
      <linearGradient id="${id}Plate" ${u} x1="-60" y1="${Y(1760)}" x2="620" y2="${Y(1180)}">${stops([[0, '#e9cb7c'], [.22, '#c89d45'], [.42, '#f3dc97'], [.62, '#bd9038'], [.82, '#eccf80'], [1, '#b0832f']])}</linearGradient>
      <linearGradient id="${id}Board" ${u} x1="-60" y1="${Y(150)}" x2="700" y2="${Y(1275)}">${stops([[0, '#e2b06a'], [.4, '#f0cb8b'], [.75, '#f5d79d'], [1, '#e6bd7b']])}</linearGradient>
      <linearGradient id="${id}Base" x1="0" y1="0" x2="0" y2="1">${stops([[0, '#9b4c22'], [.4, '#7a3515'], [1, '#451a08']])}</linearGradient>
      <radialGradient id="${id}Floor">${stops([[0, '#3a2410', .42], [.6, '#3a2410', .2], [1, '#3a2410', 0]])}</radialGradient>
    </defs>`;

    // ---- the soundbox: a rounded shell of staves behind the soundboard, wide at the bottom ----
    const hs = steps(150, 1275, 14);
    const near = h => boardX(h) + halfBoard(h), far = h => boardX(h) - halfBoard(h), back = h => near(h) + shellDepth(h) - halfBoard(h);
    const STAVES = ['#c17a40', '#ab622d', '#8f4a1f', '#743614', '#57260c', '#3d1806'];
    let shell = '';
    STAVES.forEach((c, k) => {
      // (round a curved back, the staves look narrower and narrower)
      const a = Math.sin(k / STAVES.length * Math.PI / 2), b = Math.sin((k + 1) / STAVES.length * Math.PI / 2);
      const at = f => h => near(h) + (back(h) - near(h)) * f;
      shell += `<path d="${curve(hs.map(h => P(at(a)(h), h)))} ${curve([...hs].reverse().map(h => P(at(b)(h), h)), 'L')}Z" fill="${c}"/>`;
      if (k && !lite) shell += `<path d="${curve(hs.map(h => P(at(a)(h), h)))}" fill="none" stroke="#f0bd7c" stroke-width="1.6" opacity=".35"/>`;
    });
    shell += `<path d="${curve(hs.map(h => P(near(h) + (back(h) - near(h)) * 0.2, h)))}" fill="none" stroke="#ffe0b0" stroke-width="9" opacity=".22" stroke-linecap="round"/>`;
    shell += `<path d="${curve(hs.map(h => P(back(h), h)))}" fill="none" stroke="#260d03" stroke-width="3"/>`;
    // the soundboard: spruce, a dark strip down the middle where the strings are tied, a gold line along each edge
    let board = `<path d="${curve(hs.map(h => P(far(h), h)))} ${curve([...hs].reverse().map(h => P(near(h), h)), 'L')}Z" fill="url(#${id}Board)" stroke="#6b3413" stroke-width="2.4"/>`;
    if (!lite) board += [0.78, -0.78].map(f => `<path d="${curve(hs.map(h => P(boardX(h) + halfBoard(h) * f, h)))}" fill="none" stroke="#b98a2c" stroke-width="2.4" opacity=".85"/>`).join('');
    board += `<path d="M${poly([P(boardX(165), 165)])} L${poly([P(boardX(1268), 1268)])}" stroke="#6a3514" stroke-width="7"/>`;

    // ---- the neck: a wooden arm, the brass plate along it, the pins and the discs ----
    const under = B.neck.under().map(p => P(p[0], p[1])), over = B.neck.over().map(p => P(p[0], p[1]));
    const neck = `<path d="${curve(over)} C${n(730)},${Y(1428)} ${n(776)},${Y(1424)} ${n(790)},${Y(1366)} C${n(798)},${Y(1330)} ${n(792)},${Y(1296)} ${n(back(1275))},${Y(1268)} L${n(near(1262) - 6)},${Y(1262)} ${curve([...under].reverse(), 'L')} Z" fill="url(#${id}Neck)" stroke="#33130500" stroke-width="0"/>`
      + `<path d="${curve(over)} C730,${Y(1428)} 776,${Y(1424)} 790,${Y(1366)}" fill="none" stroke="#e0a066" stroke-width="5" opacity=".6"/>`
      + `<path d="${curve(under)}" fill="none" stroke="#2b0f04" stroke-width="5"/>`;
    const pHigh = B.neck.plateHigh().map(p => P(p[0], p[1])), pLow = B.neck.plateLow().map(p => P(p[0], p[1]));
    const plate = `<path d="${curve(pHigh)} ${curve([...pLow].reverse(), 'L')} Z" fill="url(#${id}Plate)" stroke="#7a571a" stroke-width="2.4"/>`;

    // ---- the strings, each from its tuning pin over its bridge pin to the soundboard ----
    const discR = B.discR;
    let discs = '', strings = '', pins = '', ties = '';
    S.forEach(s => {
      const w = B.stringWidth(s), ink = inkOf(s);
      if (!s.fixed && !lite) s.disc.forEach((h, k) => {
        const r = discR(s);
        discs += `<g class="hp-disc" data-l="${s.letter}" data-k="${k}" data-cx="${n(s.x)}" data-cy="${n(Y(h))}"><circle cx="${n(s.x)}" cy="${n(Y(h))}" r="${n(r)}" fill="#f8edc6" stroke="#6d4a10" stroke-width="1.3"/><path d="M${n(s.x - r * .8)},${n(Y(h))}H${n(s.x + r * .8)}" stroke="#4d3207" stroke-width="${n(r * .5)}" stroke-dasharray="${n(r * .45)} ${n(r * .7)}"/></g>`;
      });
      strings += `<path class="hp-string" data-i="${s.i}" d="M${n(s.x - 3)},${n(Y(pinTop(s)))}L${n(s.x)},${n(Y(s.top))}V${n(Y(s.foot))}" fill="none" stroke="${ink}" stroke-width="${n(w)}"/>`;
      if (!lite || s.i % 2 === 0) pins += `<circle cx="${n(s.x - 3)}" cy="${n(Y(pinTop(s)))}" r="${lite ? 6 : 5}" fill="#e6e9ed" stroke="#4d545e" stroke-width="1.6"/>`;
      if (!lite) {
        pins += `<circle cx="${n(s.x + 1.5)}" cy="${n(Y(s.top))}" r="3" fill="#fdf6dd" stroke="#5c3d0c" stroke-width="1"/>`;
        ties += `<circle cx="${n(s.x)}" cy="${n(Y(s.foot))}" r="3.4" fill="#f4e7c6" stroke="#3d1806" stroke-width="1.2"/>`;
      }
    });

    // ---- the column: fluted wood, a gilded crown at the top and gilded rings below ----
    const CX = B.column.x, W = B.column.r, crown = B.column.crown;
    let column = `<rect x="${CX - W}" y="${Y(1490)}" width="${2 * W}" height="${1490 - 150}" fill="url(#${id}Col)"/>`;
    if (!lite) [-24, -14, -3, 9, 20, 29].forEach((dx, k) => { column += `<path d="M${CX + dx},${Y(1476)}V${Y(700)}" stroke="${k < 3 ? '#3a1507' : '#2a0d04'}" stroke-width="2.6" opacity=".6"/><path d="M${CX + dx + 2.6},${Y(1476)}V${Y(700)}" stroke="#eab37a" stroke-width="1.5" opacity=".42"/>`; });
    const ring = (h, w, t) => `<rect x="${CX - w}" y="${Y(h + t)}" width="${2 * w}" height="${t}" rx="${n(t * .42)}" fill="url(#${id}Gold)" stroke="#5c3d0c" stroke-width="1.6"/>`;
    column += `<path d="${curve(crown.map(([h, w]) => P(CX - w, h)))} ${curve([...crown].reverse().map(([h, w]) => P(CX + w, h)), 'L')}Z" fill="url(#${id}Gold)" stroke="#5c3d0c" stroke-width="2"/>`;
    if (!lite) {
      // the crown's carving: long leaves fanning out to the top, with a bead at each tip
      [-0.72, -0.36, 0, 0.36, 0.72].forEach(f => {
        const at = h => { const k = crown.findIndex(c => c[0] >= h), a = crown[Math.max(0, k - 1)], b = crown[k], t = (h - a[0]) / Math.max(1, b[0] - a[0]); return a[1] + (b[1] - a[1]) * t; };
        const line = off => [1512, 1580, 1650, 1720, 1768].map((h, j) => P(CX + at(h) * f + off * [0.2, 0.9, 1, 0.8, 0][j] * at(h) * 0.15, h));
        column += `<path d="${curve(line(-1))} ${curve(line(1).reverse(), 'L')}Z" fill="#fff0b8" fill-opacity=".5" stroke="#7a5313" stroke-width="2"/><path d="${curve(line(0))}" fill="none" stroke="#7a5313" stroke-width="1.6"/>`;
      });
      column += [-58, -35, -12, 12, 35, 58].map(dx => `<circle cx="${CX + dx}" cy="${Y(1781)}" r="6" fill="#fbe9a8" stroke="#7a5313" stroke-width="1.5"/>`).join('');
      // the lower part of the shaft: a gold rod lying in each flute
      column += [-26, -15.5, -5, 6, 17, 27].map((dx, k) => `<rect x="${n(CX + dx - 3.6)}" y="${Y(664)}" width="${k === 5 ? 6 : 7.2}" height="388" rx="3.6" fill="url(#${id}Gold)" stroke="#5c3d0c" stroke-width="1"/>`).join('');
    }
    column += ring(1790, 84, 24) + `<path d="M${CX - 72},${Y(1814)}q72,-46 144,0Z" fill="url(#${id}Gold)" stroke="#5c3d0c" stroke-width="2"/>`;
    column += ring(1466, 44, 20) + ring(672, 42, 22) + ring(252, 46, 20);
    column += `<path d="M${CX - 40},${Y(252)}C${CX - 42},${Y(205)} ${CX - 68},${Y(190)} ${CX - 72},${Y(150)}H${CX + 72}C${CX + 68},${Y(190)} ${CX + 42},${Y(205)} ${CX + 40},${Y(252)}Z" fill="url(#${id}Gold)" stroke="#5c3d0c" stroke-width="2"/>`;

    // ---- the base, on its four feet, and the pedals in their slots ----
    const foot = (x, d) => `<path d="M${x},${Y(52)}q${30 * d},2 ${34 * d},26q${4 * d},24 ${26 * d},26h${-74 * d}q${-6 * d},-34 ${14 * d},-52Z" fill="url(#${id}GoldV)" stroke="#5c3d0c" stroke-width="2"/>`;
    const slot = x => `<path d="M${x - 8},${Y(131)}h12v25h6v25h6v22h-13v-23h-6v-25h-5Z" fill="#160702"/>`;
    let base = foot(-150, -1) + foot(226, 1)
      + `<path d="M-178,${Y(140)}H262V${Y(52)}H-178Z" fill="url(#${id}Base)" stroke="#2b0f04" stroke-width="2"/>`
      + (lite ? '' : Array.from({ length: 5 }, (_, k) => `<path d="M${-158 + k * 38},${Y(96)}c6,-24 28,-24 32,0c-4,24 -26,24 -32,0Zm8,0h16" fill="none" stroke="#e6bd5c" stroke-width="4" stroke-linecap="round"/>`).join(''))
      + `<rect x="-196" y="${Y(158)}" width="472" height="22" rx="10" fill="url(#${id}GoldV)" stroke="#5c3d0c" stroke-width="2"/>`
      + `<rect x="-192" y="${Y(56)}" width="464" height="16" rx="8" fill="url(#${id}GoldV)" stroke="#5c3d0c" stroke-width="2"/>`;
    // Near side: the left foot's three (D nearest the column, then C, then B by the back). The right foot's four are on the
    // far side of the base and stick out past the end of it: E furthest, then F, G and A more and more hidden.
    const pedal = (l, x, reach, lift, far) => {
      const y = Y(120), cx = x + reach;
      return `<g class="hp-pedal" data-l="${l}"${far ? ' data-far="1"' : ''}><rect x="${cx - 26}" y="${y - lift - 16}" width="58" height="32" fill="transparent"/><path d="M${x},${y - 5}L${cx - 6},${y - lift - 5}v11L${x},${y + 5}Z" fill="${far ? '#9a7226' : '#ecc565'}" stroke="#4d3207" stroke-width="1.8"/>`
        + `<rect x="${cx - 18}" y="${y - lift - 9}" width="40" height="18" rx="8" fill="${far ? '#33363d' : '#15171b'}" stroke="#000" stroke-width="1.4"/><path d="M${cx - 10},${y - lift - 4.5}h24" stroke="#8b919b" stroke-width="2.6" stroke-linecap="round" opacity=".75"/></g>`;
    };
    const farPedals = pedal('A', 236, 58, 30, 1) + pedal('G', 236, 80, 22, 1) + pedal('F', 236, 104, 13, 1) + pedal('E', 236, 130, 3, 1);
    const nearPedals = [66, 132, 198].map(slot).join('') + pedal('D', 66, 26, -4) + pedal('C', 132, 34, -4) + pedal('B', 198, 58, -4);

    const lean = `matrix(1 0 ${LEAN} 1 ${n(-LEAN * GROUND)} 0)`;
    return defs + `<ellipse cx="60" cy="${Y(4)}" rx="${lite ? 330 : 400}" ry="26" fill="url(#${id}Floor)"/>`
      + farPedals
      + `<g class="hp-body" transform="${lean}">${shell}${board}<g class="hp-lens"></g>${neck}${plate}${discs}<g class="hp-hover"></g><g class="hp-strings">${strings}</g>${ties}<g class="hp-glow"></g>${pins}${column}</g>`
      + base + nearPedals;
  }

  // a string that has just been plucked: the part that rings (below whichever disc holds it) swells and blurs in its
  // note's colour, then settles. One of these runs for each drawing.
  function ringer(layer, ends, look) {
    const live = new Map();
    let raf = 0, last = 0;
    function frame(now) {
      raf = 0;
      const dt = Math.min(0.1, (now - last) / 1000 || 0); last = now;
      live.forEach((r, i) => {
        r.t += dt;
        const e = ends(i), a = r.amp * Math.exp(-r.t / r.tau), glow = Math.max(0, 1 - r.t / (r.tau * 2.6));
        if (glow <= 0 || !e) { r.g.remove(); live.delete(i); return; }
        const m = (e.y0 + e.y1) / 2, b = a * look.swing * 2;
        r.blur.setAttribute('d', `M${n(e.x)},${n(e.y0)}Q${n(e.x + b)},${n(m)} ${n(e.x)},${n(e.y1)}Q${n(e.x - b)},${n(m)} ${n(e.x)},${n(e.y0)}Z`);
        r.blur.setAttribute('fill-opacity', n(0.5 * glow + 0.12) === '0' ? '0' : String((0.6 * glow).toFixed(2)));
        r.core.setAttribute('d', `M${n(e.x)},${n(e.y0)}V${n(e.y1)}`);
        r.core.setAttribute('stroke-opacity', glow.toFixed(2));
      });
      if (live.size) raf = requestAnimationFrame(frame);
    }
    const make = (name, at, parent) => { const el = document.createElementNS(SVG, name); Object.keys(at).forEach(k => el.setAttribute(k, at[k])); parent.appendChild(el); return el; };
    return {
      pluck(i, amp, colour) {
        let r = live.get(i);
        if (!r) {
          const g = make('g', { 'pointer-events': 'none' }, layer);
          r = { g, core: make('path', { fill: 'none', 'stroke-width': look.core, 'stroke-linecap': 'round' }, g), blur: make('path', {}, g) };
          live.set(i, r);
        }
        r.t = 0; r.amp = amp; r.tau = 0.35 + 1.0 * Math.pow(1 - i / (H.COUNT - 1), 1.2);
        r.blur.setAttribute('fill', colour); r.core.setAttribute('stroke', colour);
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      },
      tint(i, colour) { const r = live.get(i); if (r) { r.blur.setAttribute('fill', colour); r.core.setAttribute('stroke', colour); } },
      damp(i) { live.forEach((r, k) => { if (i == null || i === k) { r.t = Math.max(r.t, r.tau * 2.1); } }); },
      clear() { live.forEach(r => r.g.remove()); live.clear(); },
    };
  }

  // A disc at rest stands with its two pins side by side, and the string passes between them untouched. Turned, one pin
  // comes round to each side of the string and they grip it.
  const TURN = 62;

  function create(svg, o) {
    svg.setAttribute('viewBox', `${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}`);
    svg.innerHTML = harp(o);
    const body = svg.querySelector('.hp-body'), hover = svg.querySelector('.hp-hover'), lens = svg.querySelector('.hp-lens');
    let pedals = H.setting('');
    const ends = i => { const s = S[i], p = s.fixed ? 0 : pedals[s.letter]; return { x: s.x, y0: Y(s.top - s.len * H.STOP[p]), y1: Y(s.foot) }; };
    const ring = ringer(svg.querySelector('.hp-glow'), ends, { swing: 9, core: 5 });
    const discs = [...svg.querySelectorAll('.hp-disc')], arms = [...svg.querySelectorAll('.hp-pedal')];
    return {
      pluck: (i, amp, colour) => ring.pluck(i, amp, colour), tint: ring.tint, damp: ring.damp, clear: ring.clear,
      setPedals(next) {
        pedals = Object.assign({}, next);
        discs.forEach(d => { d.style.transform = pedals[d.dataset.l] > Number(d.dataset.k) ? `rotate(${TURN}deg)` : ''; });
        arms.forEach(a => { const p = pedals[a.dataset.l]; a.style.transform = `translate(${a.dataset.far ? 0 : p * NOTCH.along}px, ${p * NOTCH.down}px)`; });
      },
      // a point on the screen → where that is on the harp: { x, h } in its own millimetres
      locate(e) {
        const m = body.getScreenCTM();
        if (!m) return null;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        return { x: p.x, h: GROUND - p.y };
      },
      xOf: i => S[i].x,
      hover(i) { const e = i == null ? null : ends(i); hover.innerHTML = e ? `<path d="M${n(e.x)},${n(e.y0)}V${n(e.y1)}" stroke="#ad3f62" stroke-width="13" stroke-linecap="round" opacity=".3"/>` : ''; },
      // which strings the close-up is showing
      lens(a, b) {
        const top = [], foot = [];
        for (let i = a; i <= b; i++) { top.push([S[i].x, Y(S[i].disc[1] - 22)]); foot.push([S[i].x, Y(S[i].foot)]); }
        top[0][0] -= 7; foot[0][0] -= 7; top[top.length - 1][0] += 7; foot[foot.length - 1][0] += 7;
        lens.innerHTML = `<path d="${curve(top)} ${curve(foot.reverse(), 'L')}Z" fill="#ad3f62" fill-opacity=".08" stroke="#ad3f62" stroke-width="3" stroke-dasharray="11 8" stroke-opacity=".75"/>`;
      },
    };
  }

  // the string nearest a point (or null if it is beside the strings), and the strings between two points of a drag
  function nearest(p, slack = 0) {
    if (!p) return null;
    let best = null, gap = 1e9;
    S.forEach(s => { const d = Math.abs(s.x - p.x); if (d < gap) { gap = d; best = s; } });
    return gap <= 11 + slack && p.h <= best.top + 12 && p.h >= best.foot - 14 ? best.i : null;
  }
  function crossed(a, b) {
    const out = [], up = b.x > a.x;
    S.forEach(s => {
      if (up ? s.x > a.x && s.x <= b.x : s.x < a.x && s.x >= b.x) {
        const h = a.h + (b.h - a.h) * (s.x - a.x) / (b.x - a.x);
        if (h <= s.top + 12 && h >= s.foot - 14) out.push(s.i);
      }
    });
    return up ? out : out.reverse();
  }

  // ==================== the close-up ====================
  // The tops of fifteen strings, not to scale: the pin each hangs from, its two discs, then the string running down
  // to its name. The string rings from the lowest disc that is holding it.
  const CU = { w: 452, h: 232, x0: 30, step: 28, pin: 13, disc: [39, 72], plate: 90, foot: 192 };
  function closeup(svg) {
    svg.setAttribute('viewBox', `0 0 ${CU.w} ${CU.h}`);
    let from = 21, pedals = H.setting(''), ring = null;
    const count = 15, X = i => CU.x0 + (i - from) * CU.step;
    const showing = i => i >= from && i < from + count && i < H.COUNT;
    const ends = i => { if (!showing(i)) return null; const s = S[i], p = s.fixed ? 0 : pedals[s.letter]; return { x: X(i), y0: p ? CU.disc[p - 1] : CU.pin, y1: CU.foot }; };
    function draw(labels, keyOf) {
      let g = `<defs><linearGradient id="cuPlate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd08a"/><stop offset=".3" stop-color="#cfa650"/><stop offset=".55" stop-color="#f2dc9c"/><stop offset="1" stop-color="#bd9038"/></linearGradient>
        <linearGradient id="cuWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4119"/><stop offset="1" stop-color="#5a240c"/></linearGradient>
        <radialGradient id="cuDisc" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#ecd48c"/><stop offset="1" stop-color="#a87b22"/></radialGradient>
        <radialGradient id="cuPin" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#c7cdd5"/><stop offset="1" stop-color="#6b7380"/></radialGradient></defs>
        <path d="M0,0H${CU.w}V${CU.plate + 8}H0Z" fill="url(#cuWood)"/><path d="M0,0H${CU.w}V${CU.plate}H0Z" fill="url(#cuPlate)"/><path d="M0,${CU.plate}H${CU.w}" stroke="#7a571a" stroke-width="1.4"/>
        <text x="${CU.w - 5}" y="${CU.disc[0] + 3}" text-anchor="end" class="cu-tag">♮</text><text x="${CU.w - 5}" y="${CU.disc[1] + 3}" text-anchor="end" class="cu-tag">♯</text>
        <text x="5" y="${CU.disc[0] + 3}" class="cu-tag">♮</text><text x="5" y="${CU.disc[1] + 3}" class="cu-tag">♯</text>`;
      const shown = S.slice(from, from + count);
      shown.forEach(s => { if (!s.fixed) CU.disc.forEach((y, k) => { g += `<g class="cu-disc" data-l="${s.letter}" data-k="${k}"><circle cx="${X(s.i)}" cy="${y}" r="10.6" fill="url(#cuDisc)" stroke="#6d4a10" stroke-width="1"/></g>`; }); });
      shown.forEach(s => { g += `<path d="M${X(s.i)},0V${CU.foot}" stroke="${inkOf(s)}" stroke-width="${n(3.4 - s.i * 0.042)}"/>${s.made === 'wire' ? `<path d="M${X(s.i)},0V${CU.foot}" stroke="#fff" stroke-opacity=".4" stroke-width="${n(3 - s.i * 0.042)}" stroke-dasharray=".8 1.6"/>` : ''}`; });
      g += '<g class="cu-glow"></g>';
      shown.forEach(s => {
        const x = X(s.i);
        g += `<circle cx="${x + 1.6}" cy="${CU.pin}" r="3.6" fill="url(#cuPin)" stroke="#3f4650" stroke-width=".8"/>`;
        // the disc's two pins, in front of the string
        if (!s.fixed) CU.disc.forEach((y, k) => { g += `<g class="cu-disc" data-l="${s.letter}" data-k="${k}"><circle cx="${x - 7}" cy="${y}" r="2.9" fill="url(#cuPin)" stroke="#3f4650" stroke-width=".8"/><circle cx="${x + 7}" cy="${y}" r="2.9" fill="url(#cuPin)" stroke="#3f4650" stroke-width=".8"/></g>`; });
        const midi = H.pitch(s, pedals), [a, b] = H.pair(midi), name = H.nameOf(s, pedals), key = labels && keyOf ? keyOf(s.i) : '';
        g += `<g class="cu-chip" data-i="${s.i}"><defs><linearGradient id="cuC${s.i}"><stop offset=".15" stop-color="${a}"/><stop offset=".85" stop-color="${b}"/></linearGradient></defs>
          <rect x="${x - 13}" y="${CU.foot}" width="26" height="34" rx="6" fill="url(#cuC${s.i})" stroke="rgba(0,0,0,.35)"/>
          <text x="${x}" y="${CU.foot + (key ? 16 : 22)}" text-anchor="middle" class="cu-name" fill="${H.inkOn(midi)}">${name[0]}${name[1] ? `<tspan class="cu-acc">${name[1]}</tspan>` : ''}</text>
          ${key ? `<text x="${x}" y="${CU.foot + 29}" text-anchor="middle" class="cu-key" fill="${H.inkOn(midi)}">${key}</text>` : ''}</g>`;
        if (s.i === H.indexOf('C', 4)) g += `<text x="${x}" y="${CU.foot - 5}" text-anchor="middle" class="cu-mid">middle C</text>`;
      });
      g += '<g class="cu-hover"></g>';
      svg.innerHTML = g;
      ring = ringer(svg.querySelector('.cu-glow'), ends, { swing: 6, core: 2.6 });
      turn();
    }
    function turn() { svg.querySelectorAll('.cu-disc').forEach(d => { d.style.transform = pedals[d.dataset.l] > Number(d.dataset.k) ? `rotate(${TURN}deg)` : ''; }); }
    return {
      draw, count, get from() { return from; },
      setFrom(i) { from = Math.max(0, Math.min(H.COUNT - count, i)); return from; },
      setPedals(next) { pedals = Object.assign({}, next); turn(); },
      // the names under the strings, without drawing the discs again (so they are seen to turn)
      rename() {
        svg.querySelectorAll('.cu-chip').forEach(c => {
          const s = S[Number(c.dataset.i)], midi = H.pitch(s, pedals), name = H.nameOf(s, pedals), st = c.querySelectorAll('stop'), [a, b] = H.pair(midi), t = c.querySelector('.cu-name');
          st[0].setAttribute('stop-color', a); st[1].setAttribute('stop-color', b);
          t.innerHTML = name[0] + (name[1] ? `<tspan class="cu-acc">${name[1]}</tspan>` : '');
          c.querySelectorAll('text').forEach(x => x.setAttribute('fill', H.inkOn(midi)));
        });
      },
      pluck(i, amp, colour) {
        if (!showing(i) || !ring) return;
        ring.pluck(i, amp, colour);
        const c = svg.querySelector(`.cu-chip[data-i="${i}"]`);
        if (c) { c.classList.add('on'); clearTimeout(c.offTimer); c.offTimer = setTimeout(() => c.classList.remove('on'), 260); }
      },
      tint: (i, c) => ring && ring.tint(i, c), damp: i => ring && ring.damp(i), clear: () => ring && ring.clear(),
      locate(e) { const m = svg.getScreenCTM(); if (!m) return null; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y }; },
      xOf: X,
      nearest(p) { const i = from + Math.round((p.x - CU.x0) / CU.step); return showing(i) && Math.abs(p.x - X(i)) <= CU.step / 2 ? i : null; },
      crossed(a, b) {
        const out = [], up = b.x > a.x;
        for (let i = from; showing(i); i++) { const x = X(i); if (up ? x > a.x && x <= b.x : x < a.x && x >= b.x) out.push(i); }
        return up ? out : out.reverse();
      },
      hover(i) { const h = svg.querySelector('.cu-hover'); if (h) h.innerHTML = i == null || !showing(i) ? '' : `<path d="M${X(i)},${CU.plate + 8}V${CU.foot}" stroke="#ad3f62" stroke-width="9" stroke-linecap="round" opacity=".22"/>`; },
    };
  }

  // ==================== the pedals ====================
  // The back of the base, as the player sees it. Each slot is cut in three steps, so the pedal can be pushed down and
  // slid sideways under a ledge that holds it there; the steps lead towards the middle on both sides.
  const PB = { w: 452, h: 176, y: [34, 65, 96], dx: 8 };
  const PX = [46, 104, 162, 238, 294, 350, 406];
  function pedals(svg) {
    svg.setAttribute('viewBox', `0 0 ${PB.w} ${PB.h}`);
    const side = k => (k < 3 ? 1 : -1);                        // which way the steps go
    const notch = (k, p) => [PX[k] + side(k) * PB.dx * (p - 1), PB.y[p]];
    let g = `<defs><linearGradient id="pbWood" x1="0" x2="1"><stop offset="0" stop-color="#5e2a10"/><stop offset=".14" stop-color="#a45a2a"/><stop offset=".5" stop-color="#cf8a4e"/><stop offset=".86" stop-color="#a45a2a"/><stop offset="1" stop-color="#5e2a10"/></linearGradient>
      <linearGradient id="pbGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9a8"/><stop offset=".4" stop-color="#dcb04c"/><stop offset="1" stop-color="#8a6118"/></linearGradient>
      <linearGradient id="pbArm" x1="0" x2="1"><stop offset="0" stop-color="#8a6118"/><stop offset=".4" stop-color="#ffeeb0"/><stop offset="1" stop-color="#93691d"/></linearGradient>
      <linearGradient id="pbCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#666d78"/><stop offset=".28" stop-color="#2c3038"/><stop offset="1" stop-color="#0d0f12"/></linearGradient></defs>
      <path d="M4,10Q226,-4 448,10V122Q226,136 4,122Z" fill="url(#pbWood)" stroke="#3d1806" stroke-width="1.5"/>
      <path d="M4,10Q226,-4 448,10v6Q226,2 4,16Z" fill="url(#pbGold)"/><path d="M4,116Q226,130 448,116v7Q226,137 4,123Z" fill="url(#pbGold)"/>
      <path d="M200,12V122" stroke="#5a240c" stroke-width="2" opacity=".55"/><path d="M202,12V122" stroke="#f0c088" stroke-width="1" opacity=".55"/>`;
    H.PEDALS.forEach((l, k) => {
      const d = side(k), box = p => { const [x, y] = notch(k, p); return `M${x - 9},${y - 15}h18v${p === 2 ? 26 : 31}h-18Z`; };
      g += `<g><path d="${[0, 1, 2].map(box).join('')}" fill="#120602"/><path d="${[0, 1].map(p => { const [x, y] = notch(k, p); return `M${x - d * 9},${y + 16}h${d * 9}`; }).join('')}" stroke="#e9b981" stroke-width="1.6" opacity=".8"/>`;
      // ♭ ♮ ♯ beside the three notches, on the outer side; the one in use is lit
      g += [0, 1, 2].map(p => `<text class="pb-mark" data-l="${l}" data-pos="${p}" x="${PX[k] - d * 23}" y="${PB.y[p] + 5}" text-anchor="middle">${H.SIGN[p]}</text>`).join('') + '</g>';
    });
    H.PEDALS.forEach((l, k) => {
      g += `<g class="pb-pedal" data-l="${l}" tabindex="0" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="2" aria-label="${l} pedal">
          <rect x="${PX[k] - 28}" y="8" width="56" height="${PB.h - 10}" fill="transparent"/>
          <g class="pb-arm"><rect x="-7" y="-9" width="14" height="13" rx="2" fill="#c21f31" stroke="#6d0f1b" stroke-width=".8"/><path d="M-5,2L-8,-11H8L5,2Z" fill="url(#pbArm)" stroke="#5c3d0c" stroke-width=".9"/><rect x="-17" y="-23" width="34" height="17" rx="7.5" fill="url(#pbCap)" stroke="#000" stroke-width="1"/><path d="M-10,-18.5H10" stroke="#aab1bc" stroke-width="1.6" stroke-linecap="round" opacity=".6"/></g>
          <g class="pb-name"><defs><linearGradient id="pbC${l}"><stop offset=".15"/><stop offset=".85"/></linearGradient></defs><rect x="${PX[k] - 22}" y="138" width="44" height="33" rx="8" fill="url(#pbC${l})" stroke="rgba(0,0,0,.35)"/><text x="${PX[k]}" y="162" text-anchor="middle"></text></g></g>`;
    });
    svg.innerHTML = g;
    const arms = {};
    svg.querySelectorAll('.pb-pedal').forEach(p => { arms[p.dataset.l] = p; });
    return {
      set(s) {
        H.PEDALS.forEach((l, k) => {
          const el = arms[l], p = s[l], [x, y] = notch(k, p), midi = 60 + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[l] + p - 1, [a, b] = H.pair(midi), st = el.querySelectorAll('stop'), t = el.querySelector('text');
          el.querySelector('.pb-arm').style.transform = `translate(${x}px, ${y}px)`;
          el.setAttribute('aria-valuenow', p); el.setAttribute('aria-valuetext', `${l} ${H.WORD[p]}: the pedal is ${H.PLACE[p]}`);
          st[0].setAttribute('stop-color', a); st[1].setAttribute('stop-color', b);
          t.setAttribute('fill', H.inkOn(midi)); t.textContent = l + H.SIGN[p];
          svg.querySelectorAll(`.pb-mark[data-l="${l}"]`).forEach(m => m.classList.toggle('on', Number(m.dataset.pos) === p));
        });
      },
      // which pedal a point is over, and the notch nearest its height (null below the slots: on the name)
      at(e) {
        const m = svg.getScreenCTM(); if (!m) return null;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        const k = PX.reduce((b, x, j) => Math.abs(x - p.x) < Math.abs(PX[b] - p.x) ? j : b, 0);
        return { letter: H.PEDALS[k], over: Math.abs(PX[k] - p.x) <= 28, pos: p.y > 128 ? null : p.y < (PB.y[0] + PB.y[1]) / 2 - 6 ? 0 : p.y < (PB.y[1] + PB.y[2]) / 2 - 6 ? 1 : 2, y: p.y };
      },
      nudge(l) { const el = arms[l]; el.classList.remove('nudge'); void el.getBoundingClientRect(); el.classList.add('nudge'); },
    };
  }

  // The harpist's own shorthand for a setting (Salzedo's diagram): a mark for each pedal on a line, above it for flat,
  // on it for natural, below it for sharp; the tall stroke stands between the two feet.
  function diagram(s, letters) {
    let g = '<path d="M3,17H87" stroke="currentColor" stroke-width="1.6"/><path d="M40,3V31" stroke="currentColor" stroke-width="1.6"/>';
    H.PEDALS.forEach((l, k) => {
      const x = k < 3 ? 9 + k * 11 : 49 + (k - 3) * 11, y = [5.5, 12, 18.5][s[l]];
      g += `<path d="M${x},${y}v10" stroke="${letters && letters.includes(l) ? '#ad3f62' : 'currentColor'}" stroke-width="3.4"/>`;
    });
    return `<svg class="ped-dia" viewBox="0 0 90 34" role="img" aria-label="Pedals: ${H.spell(s).join(' ')}">${g}</svg>`;
  }

  global.Harp2D = { create, closeup, pedals, diagram, nearest, crossed, markup: harp, BOX };
})(typeof window === 'undefined' ? globalThis : window);
