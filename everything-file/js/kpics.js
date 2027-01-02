/* kpics.js — the pictures for Picture Pages (the K–2 activity styles in styles/young.js).

   Coloring-book line art: black outlines filled white, so every picture prints sharp in black and white
   and can be colored in. Each picture is drawn in a 100 × 100 box and returned as an SVG string:

     Art.pic('violin', 110)            a picture 110 px square
     Art.pic('violin', 340, { weight: .7 })   bigger, with thinner lines (a coloring page)
     Art.name('bass')                  'double bass' — the word printed under it
     Art.info.violin                   { name, group, family, how, cm }
     Art.trace('violin', 26)           the word in dotted letters on handwriting lines, to trace
     Art.action('cut', 30)             a small direction icon (circle, color, cut, glue, line, trace…)

   Topics name pictures by these ids, so never rename one (add a new id instead). The list with every
   picture drawn is tools/pictures.html. */
(function () {
  'use strict';
  const f = n => +(+n).toFixed(2);
  let W = 2.6, w = 1.5;            // main and detail line widths for the picture being drawn (set by pic())

  /* ---------------------------------------------------------------- small helpers */
  const g = (body, extra) => `<g${extra ? ' ' + extra : ''}>${body}</g>`;
  const P = (d, o) => `<path d="${d}" fill="${(o && o.fill) || '#fff'}" stroke-width="${(o && o.sw) || W}"/>`;
  const L = (d, sw) => `<path d="${d}" fill="none" stroke-width="${sw || w}"/>`;
  const C = (x, y, r, o) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${(o && o.fill) || '#fff'}" stroke-width="${(o && o.sw) || W}"/>`;
  const E = (x, y, rx, ry, o) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${(o && o.fill) || '#fff'}" stroke-width="${(o && o.sw) || W}"${o && o.rot ? ` transform="rotate(${o.rot} ${f(x)} ${f(y)})"` : ''}/>`;
  const R = (x, y, wd, ht, r, o) => `<rect x="${f(x)}" y="${f(y)}" width="${f(wd)}" height="${f(ht)}" rx="${f(r || 0)}" fill="${(o && o.fill) || '#fff'}" stroke-width="${(o && o.sw) || W}"/>`;
  const dot = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r || 1.1)}" fill="#111" stroke="none"/>`;

  /* A closed outline that is the same on both sides of x = cx. `segs` is the RIGHT half, from the top
     centre `start` down to the bottom centre: [c1x, c1y, c2x, c2y, x, y] curves or [x, y] lines. */
  function mirror(cx, start, segs) {
    const m = x => f(2 * cx - x);
    let d = `M${f(start[0])} ${f(start[1])}`;
    segs.forEach(s => { d += s.length === 2 ? ` L${f(s[0])} ${f(s[1])}` : ` C${s.map(f).join(' ')}`; });
    for (let i = segs.length - 1; i >= 0; i--) {
      const s = segs[i], p = i ? segs[i - 1].slice(-2) : start;
      d += s.length === 2 ? ` L${m(p[0])} ${f(p[1])}` : ` C${m(s[2])} ${f(s[3])} ${m(s[0])} ${f(s[1])} ${m(p[0])} ${f(p[1])}`;
    }
    return d + ' Z';
  }
  /* a tube from a to b (a polygon `wa` wide at a and `wb` wide at b) */
  function tube(ax, ay, bx, by, wa, wb) {
    const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    const p = [[ax + nx * wa / 2, ay + ny * wa / 2], [bx + nx * wb / 2, by + ny * wb / 2], [bx - nx * wb / 2, by - ny * wb / 2], [ax - nx * wa / 2, ay - ny * wa / 2]];
    return `M${p.map(q => q.map(f).join(' ')).join(' L')} Z`;
  }
  /* a point on a cubic Bézier */
  const bez = (p0, p1, p2, p3, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); };

  /* ================================================================ STRINGS */
  /* The violin family, seen from the front. o: body top/bottom (bt, bb), half-widths of the upper bout,
     waist and lower bout (ub, cb, lb), nut, scroll top, endpin length, sloped shoulders (the bass). */
  function bowed(o) {
    const cx = 50, bt = o.bt, bb = o.bb, Lb = bb - bt, ub = o.ub, cb = o.cb, lb = o.lb;
    const U = [cx + cb + (ub - cb) * .62, bt + .33 * Lb], Wst = [cx + cb, bt + .46 * Lb], Lc = [cx + cb + (lb - cb) * .55, bt + .58 * Lb];
    const top = o.slope
      ? [[cx + o.neckW / 2 + 1.5, bt], [cx + o.neckW / 2 + 3, bt + .02 * Lb, cx + ub * .8, bt + .1 * Lb, cx + ub, bt + .22 * Lb]]
      : [[cx + ub * .62, bt, cx + ub, bt + .04 * Lb, cx + ub, bt + .155 * Lb]];
    const body = mirror(cx, [cx, bt], top.concat([
      [cx + ub, bt + .25 * Lb, U[0] + 1.6, U[1] - 3.2, U[0], U[1]],
      [U[0] - 2.4, U[1] + .4, Wst[0], Wst[1] - .07 * Lb, Wst[0], Wst[1]],
      [Wst[0], Wst[1] + .07 * Lb, Lc[0] - 2.4, Lc[1] - .4, Lc[0], Lc[1]],
      [Lc[0] + 1.6, Lc[1] + 3.2, cx + lb, bt + .63 * Lb, cx + lb, bt + .76 * Lb],
      [cx + lb, bt + .93 * Lb, cx + lb * .6, bb, cx, bb]
    ]));
    let s = '';
    if (o.endpin) s += L(`M${cx} ${bb} V${bb + o.endpin}`, W * 1.1) + dot(cx, bb + o.endpin, W * .5);
    s += P(body);
    // f-holes: the top eye nearer the middle, the bottom eye further out
    const fy1 = bt + .43 * Lb, fy2 = bt + .66 * Lb, fx = cb * .62;
    [1, -1].forEach(sg => {
      const x1 = cx + sg * fx * .78, x2 = cx + sg * fx * 1.12;
      s += L(`M${f(x1)} ${f(fy1)} C${f(x1 + sg * 2.4)} ${f(fy1 + 5)} ${f(x2 - sg * 2.6)} ${f(fy2 - 5)} ${f(x2)} ${f(fy2)}`, w * 1.15)
        + dot(x1, fy1, w * .85) + dot(x2, fy2, w * .85);
    });
    // tailpiece, then the bridge
    const tt = bt + .7 * Lb, tb = bb - .05 * Lb, tw = cb * .32;
    s += P(`M${f(cx - tw)} ${f(tt)} L${f(cx + tw)} ${f(tt)} L${f(cx + tw * 1.45)} ${f(tb - 2)} Q${cx} ${f(tb + 2)} ${f(cx - tw * 1.45)} ${f(tb - 2)} Z`, { sw: w });
    if (o.chinrest) s += P(`M${f(cx - tw * 1.6)} ${f(bb - .02 * Lb)} Q${f(cx - lb * .5)} ${f(bb - .13 * Lb)} ${f(cx - lb * .86)} ${f(bb - .1 * Lb)} Q${f(cx - lb * .7)} ${f(bb - .02 * Lb)} ${f(cx - tw * 1.6)} ${f(bb - .02 * Lb)} Z`, { sw: w });
    // the neck and fingerboard, from the nut down onto the body
    const fbEnd = bt + .5 * Lb, nw = o.neckW;
    s += P(`M${f(cx - nw / 2)} ${o.nut} L${f(cx + nw / 2)} ${o.nut} L${f(cx + nw * .72)} ${f(fbEnd)} Q${cx} ${f(fbEnd + 2.2)} ${f(cx - nw * .72)} ${f(fbEnd)} Z`, { sw: w * 1.2 });
    const by = bt + .56 * Lb, bw = cb * .58;
    s += P(`M${f(cx - bw)} ${f(by + 1.6)} L${f(cx - bw * .82)} ${f(by - .8)} Q${cx} ${f(by - 2.4)} ${f(cx + bw * .82)} ${f(by - .8)} L${f(cx + bw)} ${f(by + 1.6)} Z`, { sw: w });
    // four strings from the nut over the bridge to the tailpiece
    for (let i = 0; i < 4; i++) {
      const a = cx - nw * .3 + i * nw * .2, b = cx - tw * .75 + i * tw * .5;
      s += L(`M${f(a)} ${o.nut} L${f(b)} ${f(tt)}`, w * .55);
    }
    // the pegbox and scroll above the nut; the bass has metal tuning gears instead of pegs
    const pt = o.scrollTop + 7, pw = nw * .85;
    if (o.gears) {
      [[pt + 4, 1], [pt + 9.5, 1], [pt + 4, -1], [pt + 9.5, -1]].forEach(([y, sg]) => {
        s += L(`M${f(cx + sg * pw / 2)} ${f(y)} H${f(cx + sg * (pw / 2 + 4))}`, w) + E(cx + sg * (pw / 2 + 6.4), y, 2.6, 1.8, { sw: w });
      });
    } else {
      [[pt + 3.5, 1], [pt + 8.5, 1], [pt + 3.5, -1], [pt + 8.5, -1]].forEach(([y, sg]) => {
        s += L(`M${f(cx + sg * pw / 2)} ${f(y)} H${f(cx + sg * (pw / 2 + 3))}`, w * 1.2) + E(cx + sg * (pw / 2 + 5.2), y, 2.4, 1.7, { sw: w });
      });
    }
    s += P(`M${f(cx - pw / 2)} ${o.nut} L${f(cx - pw / 2)} ${f(pt)} Q${cx} ${f(pt - 2)} ${f(cx + pw / 2)} ${f(pt)} L${f(cx + pw / 2)} ${o.nut} Z`, { sw: w * 1.2 });
    const sr = Math.max(3.4, nw * .72), sy = o.scrollTop + sr;
    s += C(cx, sy, sr, { sw: w * 1.2 }) + L(`M${cx} ${f(sy)} m${f(-sr * .35)} 0 a${f(sr * .35)} ${f(sr * .35)} 0 1 0 ${f(sr * .7)} 0 a${f(sr * .6)} ${f(sr * .6)} 0 1 0 ${f(-sr * 1.15)} ${f(-sr * .2)}`, w * .8);
    return s;
  }
  /* a bow lying behind an instrument, from (x1, y1) at the frog to (x2, y2) at the tip */
  function bowArt(x1, y1, x2, y2, gap) {
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = uy, ny = -ux, gp = gap || 3.4;
    const mid = [(x1 + x2) / 2 - nx * .8, (y1 + y2) / 2 - ny * .8];
    let s = L(`M${f(x1 + nx * gp)} ${f(y1 + ny * gp)} Q${f(mid[0] + nx * gp * .55)} ${f(mid[1] + ny * gp * .55)} ${f(x2 + nx * gp * .6)} ${f(y2 + ny * gp * .6)}`, W * .85);    // the stick
    s += L(`M${f(x1)} ${f(y1)} L${f(x2 - ux * 1.5)} ${f(y2 - uy * 1.5)}`, w * .7);                                                // the hair
    s += P(`M${f(x2 + nx * gp * .6)} ${f(y2 + ny * gp * .6)} L${f(x2 + nx * gp * .6 + ux * 2.4)} ${f(y2 + ny * gp * .6 + uy * 2.4)} L${f(x2 + ux * 1)} ${f(y2 + uy * 1)} L${f(x2 - ux * 1.5)} ${f(y2 - uy * 1.5)} Z`, { sw: w });   // the tip
    const fx = x1 + ux * 3, fy = y1 + uy * 3;                                                                                     // the frog
    s += `<path d="M${f(fx - ux * 4)} ${f(fy - uy * 4)} L${f(fx + ux * 5)} ${f(fy + uy * 5)} L${f(fx + ux * 5 + nx * gp * 1.05)} ${f(fy + uy * 5 + ny * gp * 1.05)} L${f(fx - ux * 4 + nx * gp * 1.05)} ${f(fy - uy * 4 + ny * gp * 1.05)} Z" fill="#fff" stroke-width="${w}"/>`;
    s += L(`M${f(x1 + nx * gp - ux * 1)} ${f(y1 + ny * gp - uy * 1)} l${f(-ux * 4)} ${f(-uy * 4)}`, W * .9);                       // the screw button
    return s;
  }

  const DRAW = {};
  DRAW.violin = () => bowArt(10, 84, 92, 24) + bowed({ bt: 41, bb: 95, ub: 12.4, cb: 8.2, lb: 15.4, nut: 22, scrollTop: 4, neckW: 5.2, chinrest: true });
  DRAW.viola = () => bowArt(8, 86, 93, 22) + bowed({ bt: 40, bb: 96, ub: 13.6, cb: 9, lb: 16.8, nut: 21, scrollTop: 3, neckW: 5.6, chinrest: true });
  DRAW.cello = () => bowArt(6, 74, 94, 40) + bowed({ bt: 35, bb: 86, ub: 12.6, cb: 8.6, lb: 16.2, nut: 15, scrollTop: 2, neckW: 5.4, endpin: 10 });
  DRAW.bass = () => bowArt(8, 80, 94, 50, 3.6) + bowed({ bt: 36, bb: 87, ub: 13.6, cb: 9.6, lb: 18.4, nut: 15, scrollTop: 1.5, neckW: 5.6, endpin: 10, slope: true, gears: true });

  DRAW.harp = () => {
    // soundbox: the slanted body from the base up to the top of the neck, wide at the bottom
    const A = [34, 88], B = [86, 17], wa = 15, wb = 4.5;
    const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy), nx = dy / l, ny = -dx / l;
    const sb = `M${f(A[0] - nx * wa / 2)} ${f(A[1] - ny * wa / 2)} L${f(B[0] - nx * wb / 2)} ${f(B[1] - ny * wb / 2)} Q${f(B[0] + 1)} ${f(B[1] - 3)} ${f(B[0] + nx * wb / 2)} ${f(B[1] + ny * wb / 2)} L${f(A[0] + nx * wa / 2)} ${f(A[1] + ny * wa / 2)} Z`;
    // the neck: from the top of the column to the top of the soundbox, an S curve
    const n0 = [22, 15], n1 = [36, 2], n2 = [52, 26], n3 = [66, 19], m1 = [76, 14], m2 = [80, 8], m3 = [89, 15];
    const neckTop = `M${n0} C${n1} ${n2} ${n3} C${m1} ${m2} ${m3}`, nT = 5.5;
    let s = '';
    // strings, from the neck down to the soundboard's centre line
    const yNeck = x => { let best = null; for (let t = 0; t <= 1.001; t += .02) { const p = x <= 66 ? bez(n0, n1, n2, n3, t) : bez(n3, m1, m2, m3, t); if (!best || Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p; } return best[1] + nT; };
    const ySb = x => A[1] + (x - A[0]) / dx * dy - 2;
    for (let x = 30; x <= 80; x += 3.6) s += L(`M${f(x)} ${f(yNeck(x))} V${f(Math.min(ySb(x), 86))}`, x % 7.2 < 3.6 ? w * .55 : w * .9);
    s += P(`M22 15 L22 88 L28 88 L28 18 Z`, { sw: W });                                       // the column
    s += P(`M18 10 Q25 4 30 10 L28 17 L22 17 Z`, { sw: w });                                   // the crown on top
    s += P(`${neckTop} L${m3[0] - 1} ${m3[1] + nT} C${m2[0] - 1} ${m2[1] + nT} ${m1[0]} ${m1[1] + nT} ${n3[0]} ${n3[1] + nT} C${n2[0]} ${n2[1] + nT} ${n1[0]} ${n1[1] + nT} ${n0[0] + 4} ${n0[1] + nT} Z`, { sw: W });
    s += P(sb);
    for (let t = .15; t < .9; t += .17) { const x = A[0] + dx * t, y = A[1] + dy * t; s += C(x + nx * .2, y, 1.1, { sw: w * .7 }); }   // sound holes along the back
    s += P('M14 88 H50 Q54 88 54 92 V96 H12 V92 Q12 88 14 88 Z');                              // the base
    for (let x = 17; x <= 49; x += 8) s += L(`M${x} 96 v2.4`, w * 1.3);                         // the pedals
    return s;
  };

  /* ================================================================ WOODWINDS */
  const rot = (deg, body) => g(body, `transform="rotate(${deg} 50 50)"`);
  /* a flute (or piccolo), drawn level and turned. len: the length; from x0 */
  function fluteArt(x0, len, keys) {
    const y = 50, h = 5, x1 = x0 + len;
    let s = P(`M${f(x0 + 3)} ${f(y - h / 2)} H${f(x1)} V${f(y + h / 2)} H${f(x0 + 3)} Z`);
    s += P(`M${f(x0)} ${f(y - h / 2 - .4)} H${f(x0 + 4)} V${f(y + h / 2 + .4)} H${f(x0)} Q${f(x0 - 1.6)} ${y} ${f(x0)} ${f(y - h / 2 - .4)} Z`, { sw: w * 1.2 });   // the crown
    const jx = x0 + len * .3;
    s += L(`M${f(jx)} ${f(y - h / 2)} V${f(y + h / 2)}`, w) + L(`M${f(jx + 1.6)} ${f(y - h / 2)} V${f(y + h / 2)}`, w * .7);   // the joint
    const lip = x0 + len * .12;
    s += E(lip, y - h / 2 + .4, 4.6, 2.2, { sw: w * 1.1 }) + E(lip, y - h / 2 + .3, 1.8, .9, { fill: '#111', sw: w * .5 });   // lip plate and blow hole
    s += L(`M${f(x0 + len * .36)} ${f(y + h / 2 + 1.3)} H${f(x0 + len * .92)}`, w * .8);                                   // the key rod
    keys.forEach(([t, r]) => { const kx = x0 + len * t; s += C(kx, y - .4, r, { sw: w }) + C(kx, y - .4, r * .38, { sw: w * .6 }); });
    s += L(`M${f(x1 - len * .1)} ${f(y - h / 2)} V${f(y + h / 2)}`, w);                                                    // foot joint
    return s;
  }
  DRAW.flute = () => rot(-34, fluteArt(-7, 114, [[.42, 2.3], [.48, 2.3], [.54, 2.3], [.62, 2.3], [.68, 2.3], [.74, 2.3], [.83, 2.1], [.88, 2.1], [.93, 2.1]]));
  DRAW.piccolo = () => rot(-34, fluteArt(18, 64, [[.44, 2.1], [.52, 2.1], [.6, 2.1], [.7, 2.1], [.78, 2.1], [.86, 2.1]]));

  /* a reed instrument's tone holes and keys down a tube centred on x = 50 */
  function holes(list, r) { return list.map(y => C(50, y, r || 1.6, { sw: w * .9 })).join(''); }
  DRAW.clarinet = () => rot(16, ''
    + P('M47.9 13 L52.1 13 L51.4 5.6 Q50 3.2 48.6 5.6 Z', { sw: w * 1.2 })                                   // mouthpiece
    + L('M48.6 6.2 L49.2 12.6', w * .6)                                                                       // the reed under it
    + R(46.9, 9.6, 6.2, 2.4, .6, { sw: w })                                                                   // ligature
    + P('M46.6 13 L53.4 13 Q54.4 17 53.4 21 L46.6 21 Q45.6 17 46.6 13 Z')                                     // barrel
    + P('M47 21 L53 21 L53.2 50 L46.8 50 Z')                                                                  // upper joint
    + R(45.9, 47.8, 8.2, 3.6, 1, { sw: w })                                                                   // the middle ring
    + P('M46.8 51.4 L53.2 51.4 L53.6 79 L46.4 79 Z')                                                          // lower joint
    + P('M46.4 79 L53.6 79 Q54 88 60 94 Q50 97.4 40 94 Q46 88 46.4 79 Z')                                     // bell
    + E(50, 94, 10.1, 2.1, { sw: w })
    + L('M54 24 V47 M54.4 53 V76', w * .8)                                                                    // key rods
    + holes([27, 32, 37.5, 43]) + holes([57, 62.5, 68]) + C(50, 27, 2.7, { fill: 'none', sw: w * .7 }) + C(50, 62.5, 2.7, { fill: 'none', sw: w * .7 })
    + R(44.6, 71.5, 2.4, 5.4, 1.1, { sw: w * .8 }) + R(53.1, 30, 2.6, 4.2, 1.1, { sw: w * .8 }));

  DRAW.oboe = () => rot(-14, ''
    + P('M49 3 L51 3 L50.9 11 L49.1 11 Z', { sw: w })                                                           // the double reed
    + L('M50 3.6 V10.4', w * .5)
    + R(48.4, 10.6, 3.2, 4.6, .8, { sw: w })                                                                 // thread wrapping
    + P('M48 15 L52 15 L52.5 47 L47.5 47 Z')                                                                 // top joint
    + R(47.1, 45.4, 5.8, 3, .8, { sw: w })
    + P('M47.4 48.4 L52.6 48.4 L53.2 80 L46.8 80 Z')                                                         // lower joint
    + P('M46.8 80 L53.2 80 Q55.8 86 55.6 91 Q55.4 94 54.2 95.6 L45.8 95.6 Q44.6 94 44.4 91 Q44.2 86 46.8 80 Z')   // the bell, with its lip
    + L('M45 93.4 H55', w * .8)
    + L('M53.4 18 V44 M46.6 19 V43 M53.8 51 V77 M46.2 52 V76', w * .65)                                    // the key work, both sides
    + holes([21, 27, 33, 39], 1.3) + holes([55, 61, 67], 1.4)
    + [[24, 1], [30, -1], [36, 1], [58, -1], [64, 1], [72, -1]].map(([y, sg]) => R(sg > 0 ? 53 : 44.6, y - 1.4, 2.4, 2.8, 1, { sw: w * .7 })).join(''));

  DRAW.bassoon = () => rot(6, ''
    + L('M44 31 C44 20 37 16 29 19 L23 22', W * .8)                                                          // the bocal (crook)
    + P('M23.6 20.4 L19.6 22.6 L20.6 24.6 L24.4 22.6 Z', { sw: w })                                           // the reed
    + P('M40.2 30 H47.8 L48 84 H40 Z')                                                                        // wing joint
    + P('M47.8 15 H56.2 L56.4 84 H47.6 Z')                                                                    // long joint
    + P('M47.2 4 H56.8 L56.6 16 H47.4 Z') + R(46.4, 2.4, 11.2, 3, 1, { sw: w })                               // bell joint and its rim
    + R(46.8, 14.2, 10.4, 2.6, .8, { sw: w })
    + P('M38.6 82 H57.8 V90 Q57.8 97.4 50 97.4 H46.4 Q38.6 97.4 38.6 90 Z')                                   // boot joint
    + R(37.8, 80.4, 20.8, 3.2, 1, { sw: w })
    + [40, 47, 54].map(y => C(44, y, 1.5, { sw: w * .8 })).join('')                                            // finger holes on the wing joint
    + L('M42.4 60 V76 M52 22 V78', w * .7)
    + R(49.4, 62, 4.6, 9, 2, { sw: w * .8 }) + L('M42 87 V93 M41 94.4 Q48 96.4 55 94.4', w * .7));

  /* ================================================================ BRASS */
  /* a pipe along a path: a thick black line with a thinner white one inside, so it reads as tubing */
  const pipe = (d, t) => `<path d="${d}" fill="none" stroke-width="${f(t + W * 1.1)}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${f(t)}"/>`;
  DRAW.trumpet = () => {
    let s = '';
    s += pipe('M60 63 H74 A5.5 5.5 0 0 0 74 52 H18', 3.4);                                 // leadpipe out to the main tuning slide and back
    s += pipe('M40 40 H26 A6.5 6.5 0 0 0 26 53 H38', 3.4);                                  // back bow, from the valves to the bell pipe
    s += pipe('M40 70 V75 A4 4 0 0 0 48 75 V70', 2.6) + pipe('M56 70 V76 A4.4 4.4 0 0 0 64.8 76 V71', 2.6);   // 1st and 3rd valve slides
    s += R(66, 76, 3.6, 3.6, 1.8, { sw: w });                                               // the 3rd slide ring
    // bell pipe and bell, along the top
    s += P('M37 37.6 H63 C76 37.6 84 33 91 23 Q94 21 95 24 L95 56 Q94 59 91 57 C84 47 76 42.4 63 42.4 H37 Z');
    s += E(95, 40, 3, 16.4, { sw: W });
    // the three valves with their finger buttons
    [41, 49, 57].forEach(x => {
      s += L(`M${x + 2.6} 21 V29`, W * .9) + E(x + 2.6, 19.4, 3.4, 1.6, { sw: w * 1.1 });
      s += R(x, 29, 5.2, 4, 1, { sw: w }) + R(x - .4, 33, 6, 36, 1.4) + R(x, 69, 5.2, 4, 1, { sw: w });
      s += L(`M${x} 46 H${x + 5.2} M${x} 56 H${x + 5.2}`, w * .6);
    });
    // mouthpiece
    s += P('M18 50.4 L8 49.4 Q4 46.8 3 49 L3 55 Q4 57.2 8 54.6 L18 53.6 Z', { sw: w * 1.1 });
    return s;
  };

  DRAW.horn = () => {
    let s = '';
    s += pipe('M51 75 A30 30 0 1 1 70 56 L62 58', 4.2);                                    // the big outer coil
    s += pipe('M53 64 A20 20 0 1 1 61 50', 3);                                              // the inner coil
    s += pipe('M34 56 C26 48 30 34 42 32 C52 30 56 38 54 46', 2.4);                         // a valve slide inside
    s += pipe('M50 50 L14 18', 3);                                                          // leadpipe up to the mouthpiece
    s += P('M15.6 19.6 L9 12.6 Q7 10.4 5.4 12 L4.4 13.4 Q3.6 15.6 6.4 16.4 L12.8 22.4 Z', { sw: w * 1.1 });
    // the bell: from the bottom of the coil, flaring out to the right
    s += P('M46 72.8 C66 72.6 80 68 92 54 L92 98 C80 85 66 79.4 46 79.2 Z');
    s += E(92, 76, 4.6, 22, { sw: W });
    // three rotary valves with their levers (the left hand's fingers)
    [[52, 54], [59, 58], [66, 62]].forEach(([x, y]) => {
      s += C(x, y, 4, { sw: w * 1.2 }) + C(x, y, 1.4, { sw: w * .7 });
      s += L(`M${x - 2} ${y - 3.4} L${x - 8} ${y - 13}`, w * 1.2) + E(x - 9, y - 14.6, 2.4, 1.5, { sw: w, rot: -60 });
    });
    return s;
  };

  DRAW.trombone = () => g(''
    + pipe('M72 56 H10 A3 3 0 0 0 10 62 H80', 2.6)                                              // the hand slide: out to the front and back
    + pipe('M40 36 H82 A6 6 0 0 1 82 48 H72 V56', 2.8)                                         // bell section, tuning slide at the back
    + P('M44 33.6 H34 C24 33.6 16 30 9 20 Q6.4 17.6 5.6 21 L5.6 51 Q6.4 54.4 9 52 C16 42 24 38.4 34 38.4 H44 Z')   // the bell
    + E(5.6, 36, 3, 15.4, { sw: W })
    + R(14, 54, 3, 10, 1.2, { sw: w }) + L('M57 38.6 V55.4', W)                                // the slide's crossbar and the bell brace
    + R(68, 53.8, 3.6, 10.4, 1.2, { sw: w })                                                   // the slide lock
    + P('M80 60.6 L90 60 Q94 57.6 95 60 L95 64 Q94 66.4 90 64 L80 63.4 Z', { sw: w * 1.1 }),  // the mouthpiece
    'transform="rotate(-6 50 50)"');

  DRAW.tuba = () => {
    let s = '';
    s += pipe('M30 58 C26 50 18 48 12 52', 3.2);                                               // leadpipe out to the left
    s += P('M8.8 49.4 L13.6 55.8 Q10 59 7 58 Q3.4 55 5 51.6 Z', { sw: w * 1.1 });              // mouthpiece
    // the big bow at the bottom: down the right, round the bottom, up the left into the valves
    s += P('M54 50 H72 V82 C72 98 26 98 26 82 V60 Q26 52 34 52 Q40 52 40 60 V82 Q40 86 49 86 Q58 86 58 82 V50 Z');
    // the bell: wide at the top, narrowing down into the body
    s += P('M42 8 C50 10 54 18 56 30 L58 52 H70 L72 30 C74 18 78 10 86 8 Z');
    s += E(64, 8, 22, 5, { sw: W });
    s += E(64, 8, 17, 3, { sw: w * .6, fill: 'none' });
    // four valves in a row, with their buttons on top
    [38, 44, 50, 56].forEach((x, i) => {
      s += L(`M${x + 2.2} 54 V58`, W * .9) + E(x + 2.2, 53, 2.8, 1.3, { sw: w });
      s += R(x, 58, 4.4, 24, 1.2) + L(`M${x} 64 H${x + 4.4} M${x} 76 H${x + 4.4}`, w * .6);
    });
    return s;
  };

  /* ================================================================ PERCUSSION */
  /* a mallet from the handle end (x1, y1) to the head (x2, y2) */
  function mallet(x1, y1, x2, y2, r, soft) {
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), hx = x2 + dx / l * r * .6, hy = y2 + dy / l * r * .6;
    let s = L(`M${x1} ${y1} L${f(x2)} ${f(y2)}`, W * .9);
    s += C(hx, hy, r, { sw: w * 1.2 });
    if (soft) { const ux = dx / l, uy = dy / l, cx = x2 - ux * r * .35, cy = y2 - uy * r * .35; s += L(`M${f(cx - uy * 1.8)} ${f(cy + ux * 1.8)} L${f(cx + uy * 1.8)} ${f(cy - ux * 1.8)}`, W); }
    return s;
  }
  DRAW.timpani = () => {
    let s = '';
    s += L('M30 76 L22 95 M70 76 L78 95 M50 82 V96', W) + L('M22 95 H78', w * 1.2);             // legs and base
    s += P('M62 92 H84 L82 97 H62 Z', { sw: w });                                               // the pedal
    s += P('M12 38 C12 64 30 82 50 82 C70 82 88 64 88 38 Z');                                  // the copper bowl
    s += L('M20 54 C30 62 70 62 80 54', w * .7);
    s += P('M11 34 H89 V39 C89 44 11 44 11 39 Z', { sw: w * 1.2 });                            // the hoop
    s += E(50, 34, 39, 8.4);                                                                     // the drumhead
    [-30, -15, 0, 15, 30].forEach(x => { s += L(`M${50 + x} ${f(42 - Math.abs(x) * .06)} v8`, w * 1.1) + L(`M${50 + x - 2.6} ${f(51 - Math.abs(x) * .06)} h5.2`, w * 1.3); });   // tuning handles
    s += mallet(22, 22, 44, 31, 3.6, true) + mallet(80, 20, 58, 30, 3.6, true);
    return s;
  };
  function drumSticks(a, b) {
    const stick = (x1, y1, x2, y2) => { const t = tube(x1, y1, x2, y2, 4.4, 1.8); return `<path d="${t}" fill="#fff" stroke-width="${w * 1.1}"/>` + E(x2, y2, 2.2, 1.6, { sw: w, rot: Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI }); };
    return stick(...a) + stick(...b);
  }
  DRAW.snare = () => {
    let s = '';
    s += P('M14 44 V72 C14 80 86 80 86 72 V44 Z');                                              // the shell
    s += P('M13 68 H87 V73 C87 82 13 82 13 73 Z', { sw: w * 1.2 });                            // bottom hoop
    [22, 36, 50, 64, 78].forEach(x => { const dy = Math.abs(x - 50) * .1; s += L(`M${x} ${f(48 + 3.6 - dy)} V${f(70 + 3.6 - dy)}`, w) + R(x - 2.2, 56 - dy, 4.4, 8, 1.4, { sw: w }); });
    s += P('M13 41 H87 V46 C87 55 13 55 13 46 Z', { sw: w * 1.2 });                            // top hoop
    s += E(50, 41, 37, 8);                                                                       // the head
    s += R(86, 58, 5, 7, 1.4, { sw: w });                                                        // the snare lever
    s += drumSticks([20, 6, 58, 36], [82, 6, 44, 36]);
    return s;
  };
  DRAW.bassdrum = () => {
    let s = '';
    s += L('M30 80 L20 96 M66 80 L78 96 M22 92 H76', W);                                      // the stand
    s += P('M42 14 H64 A14 35 0 0 1 64 84 H42 Z');                                              // the shell, going back to the right
    s += P('M64 14 A14 35 0 0 1 64 84', { fill: 'none', sw: w });
    s += E(42, 49, 16, 36);                                                                       // the front head
    s += E(42, 49, 12.6, 31.6, { fill: 'none', sw: w });
    for (let a = 0; a < 360; a += 45) { const r = a * Math.PI / 180, x = 42 + Math.cos(r) * 16, y = 49 + Math.sin(r) * 36; s += L(`M${f(x)} ${f(y)} l${f(Math.cos(r) * 2.4)} ${f(Math.sin(r) * 2.4)}`, W * .9); }
    s += mallet(8, 6, 24, 26, 6, true);
    return s;
  };
  DRAW.cymbals = () => {
    let s = '';
    [[28, 1], [72, -1]].forEach(([x, sg]) => {
      s += P(`M${x - sg * 11} 46 C${x - sg * 22} 40 ${x - sg * 22} 62 ${x - sg * 11} 56`, { fill: 'none', sw: W * 1.1 });   // the strap
      s += E(x, 51, 13, 38, { rot: sg * 10 });                                                                           // the cymbal
      s += E(x, 51, 9, 28, { rot: sg * 10, fill: 'none', sw: w * .5 });                                                  // its grooves
      s += E(x + sg * .6, 51, 4, 9, { rot: sg * 10, sw: w * 1.1 });                                                     // the bell in the middle
    });
    s += L('M50 24 V34 M50 68 V78 M44 30 l-1 6 M56 30 l1 6 M44 72 l-1 -6 M56 72 l1 -6', w * 1.2);                       // the crash
    return s;
  };
  DRAW.triangle = () => {
    // a steel triangle open at its lower left corner, hanging from a cord loop on a clip; the beater strikes it
    let s = '';
    s += L('M50 3 V12', W) + R(45, 1, 10, 5, 1.4, { sw: w });                                 // the clip
    s += L('M50 12 Q46 18 50 22 Q54 18 50 12', w);                                             // the cord loop
    s += `<path d="M19 82 L49 26 Q50 24 51 26 L82 82 Q83 84 80 84 H26" fill="none" stroke-width="${W * 1.6}" stroke-linecap="round"/>`;
    s += `<path d="M19 82 L49 26 Q50 24 51 26 L82 82 Q83 84 80 84 H26" fill="none" stroke="#fff" stroke-width="${W * .5}"/>`;
    s += L('M96 52 L70 62', W * .9) + C(68.6, 62.6, 1.4, { sw: w, fill: '#111' });           // the beater
    s += L('M76 50 l4 -4 M80 58 l6 -1 M73 46 l1 -5', w);
    return s;
  };
  DRAW.xylophone = () => {
    let s = '';
    s += L('M14 74 L10 96 M86 74 L90 96 M12 86 H88', W);                                     // the frame's legs
    s += R(8, 70, 84, 5, 1.6, { sw: w * 1.2 });
    const n = 9;
    for (let i = 0; i < n; i++) {
      const x = 10 + i * 9, h = 54 - i * 3.4, y = 42 - h / 2;
      s += R(x, y, 7, h, 1.6);
      s += dot(x + 3.5, y + h * .22, .9) + dot(x + 3.5, y + h * .78, .9);
    }
    s += L('M10 27.4 L91 35 M10 56.6 L91 49', w * .7);                                          // the rails under the bars
    s += mallet(70, 94, 44, 52, 3.4) + mallet(86, 90, 66, 46, 3.4);
    return s;
  };
  DRAW.piano = () => {
    let s = '';
    s += P('M10 46 L74 16 Q80 14 84 18 L86 22 L24 50 Z', { sw: w * 1.2 });                    // the open lid
    s += L('M58 48 L64 30', W * .9);                                                             // the lid prop
    s += P('M6 48 H64 C86 48 96 52 96 60 V70 H6 Z');                                             // the case
    s += L('M6 54 H96', w * .7);
    s += L('M14 70 V92 M64 70 V92 M88 70 V90', W * 1.4) + L('M10 92 H18 M60 92 H68 M84 90 H92', W);   // the legs
    s += P('M34 70 L32 86 H42 L40 70', { sw: w });                                               // the pedal lyre
    s += R(6, 58, 30, 7, .6, { sw: w });                                                         // the keyboard
    for (let x = 10; x < 36; x += 4.2) s += L(`M${f(x)} 58 V65`, w * .5);
    for (let x = 9; x < 35; x += 4.2) if (Math.round((x - 9) / 4.2) % 7 !== 2 && Math.round((x - 9) / 4.2) % 7 !== 6) s += R(x + 1.6, 58, 2, 4, 0, { fill: '#111', sw: .1 });
    return s;
  };
  DRAW.guitar = () => {
    // an acoustic guitar, standing a little tilted
    let s = P(mirror(50, [50, 43], [[58, 43, 65.6, 45, 65.6, 53.6], [65.6, 60.4, 61, 62.4, 61, 67.4], [61, 72, 72, 74.6, 72, 85], [72, 95.4, 61, 98, 50, 98]]));   // the body
    s += R(43, 83, 14, 3.6, 1.2, { sw: w });                                                     // the bridge
    s += C(50, 62.6, 6.6, { sw: w * 1.2 }) + C(50, 62.6, 4.6, { fill: 'none', sw: w * .6 });    // the sound hole and its ring
    s += P('M46.8 12.6 L53.2 12.6 L53.6 55.4 L46.4 55.4 Z', { sw: w * 1.1 });                   // the neck
    [17, 21.4, 25.6, 29.4, 33, 36.4, 39.6, 42.6, 45.4, 48, 50.4].forEach(y => { s += L(`M46.6 ${y} H53.4`, w * .5); });   // frets
    s += P('M45.4 13 L44.2 2.6 Q50 0.4 55.8 2.6 L54.6 13 Z', { sw: w * 1.1 });                  // the head
    [4.6, 7.6, 10.6].forEach(y => { s += L(`M44.6 ${y} H41.6 M55.4 ${y} H58.4`, w) + C(40.4, y, 1.5, { sw: w * .8 }) + C(59.6, y, 1.5, { sw: w * .8 }); });   // tuning pegs
    s += L('M46.6 12.8 H53.4', w * 1.2);                                                         // the nut
    for (let i = 0; i < 6; i++) s += L(`M${f(47.5 + i)} 12.8 L${f(45.6 + i * 1.76)} 84.4`, w * .42);   // six strings
    return rot(14, s);
  };

  /* ================================================================ PEOPLE AND TOOLS */
  DRAW.conductor = () => {
    let s = '';
    s += R(26, 84, 48, 12, 1.6);                                                                 // the podium
    s += P('M44 84 L46 62 H54 L56 84 Z', { sw: w * .9 });                                        // legs (tails coat below)
    s += P('M41 32 Q50 28 59 32 L60 64 Q50 68 40 64 Z');                                          // the coat
    s += L('M50 32 V64', w * .7) + P('M47 32 L50 37 L53 32 Z', { sw: w * .8 });                 // the front and the shirt
    s += L('M47.4 33.6 L52.6 33.6 L50 35.8 Z', w * .8);                                          // bow tie
    s += C(50, 21, 8.6);                                                                          // head
    s += L('M46.4 23.4 Q50 26.4 53.6 23.4', w * .9) + dot(47, 19.6, 1) + dot(53, 19.6, 1);
    s += L('M59 35 L70 30 L76 18', W * 1.4) + L('M76 18 L92 4', w * 1.1);                       // right arm and baton
    s += L('M41 35 L30 38 L24 28', W * 1.4);                                                     // left arm
    s += C(76.6, 17.4, 2.4, { sw: w }) + C(23.6, 27, 2.4, { sw: w });                           // hands
    return s;
  };
  DRAW.bow = () => bowArt(8, 86, 94, 12, 4.2);
  DRAW.mallets = () => mallet(24, 94, 62, 26, 8.6, true) + mallet(76, 94, 38, 26, 8.6, true);
  DRAW.sticks = () => drumSticks([18, 96, 68, 8], [82, 96, 32, 8]);
  DRAW.baton = () => L('M24 76 L94 8', w * 1.3) + E(18, 82, 9, 4.6, { rot: -44, sw: W });

  /* ================================================================ HOW YOU PLAY IT */
  const face = (x, y, r) => C(x, y, r) + dot(x - r * .36, y - r * .2, r * .07) + dot(x + r * .36, y - r * .2, r * .07);
  DRAW.blow = () => face(36, 50, 26) + C(48, 58, 4, { sw: w * 1.2 })
    + L('M56 52 C66 46 76 52 90 46 M57 59 C68 58 76 63 94 60 M55 66 C64 72 76 70 90 76', w * 1.3)
    + L('M17 58 q4 4 9 1 M46 58 q4 4 9 1', w * .9);                                                    // puffed cheeks
  DRAW.buzz = () => face(36, 50, 26) + P('M40 62 Q48 58 56 62 Q48 66 40 62 Z', { sw: w * 1.2 })
    + L('M62 54 l4 -4 l4 4 l4 -4 l4 4 l4 -4 M62 63 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 M62 72 l4 -4 l4 4 l4 -4 l4 4', w * 1.2);
  DRAW.hit = () => {
    let s = P('M14 66 V78 C14 86 86 86 86 78 V66 Z') + E(50, 66, 36, 8);                       // a drum
    s += mallet(90, 10, 58, 52, 4.4, true);
    s += L('M38 52 l-6 -8 M30 58 l-10 -2 M44 48 l-2 -10 M66 50 l8 -6', w * 1.3);              // the hit
    return s;
  };
  DRAW.pluck = () => {
    let s = L('M76 4 L66 50 L76 96', W);                                                         // a string, pulled
    s += L('M84 20 q3 6 0 12 M86 64 q3 6 0 12', w);
    s += P('M2 40 H54 Q66 40 66 50 Q66 60 54 60 H2 Z');                                         // a finger
    s += L('M56 44 Q61 46 61 50 Q61 54 56 56', w);                                               // its nail
    s += L('M30 42 q2 8 0 16 M38 42 q2 8 0 16', w * .7);                                         // knuckle lines
    return s;
  };
  DRAW.bowing = () => {
    let s = '';
    [38, 46, 54, 62].forEach(x => { s += L(`M${x} 4 V96`, w * (x === 38 || x === 46 ? 1.2 : .9)); });
    s += bowArt(6, 56, 94, 44, 4.2);
    s += L('M24 76 H76 M24 76 l5 -4 M24 76 l5 4 M76 76 l-5 -4 M76 76 l-5 4', w * 1.2);           // back and forth
    return s;
  };
  DRAW.press = () => {
    let s = R(8, 46, 84, 34, 1.6);                                                               // piano keys
    for (let x = 20; x < 92; x += 12) s += L(`M${x} 46 V80`, w);
    [17, 29, 53, 65, 77].forEach(x => { s += R(x - 3, 46, 6, 20, .8, { fill: '#111', sw: w * .5 }); });
    s += P('M38 2 H50 V34 Q50 42 44 42 Q38 42 38 34 Z');                                         // a finger pressing a key
    s += L('M30 34 l-4 4 M58 34 l4 4', w);
    return s;
  };

  /* ================================================================ ANIMALS (Peter and the Wolf, high/low, fast/slow) */
  DRAW.bird = () => {
    let s = L('M14 88 H86', W) + L('M46 74 L44 88 M56 74 L56 88 M40 88 l4 -3 M52 88 l4 -3', w * 1.2);   // branch and legs
    s += P('M30 58 L10 46 L12 56 L4 60 L28 66 Z');                                                        // tail
    s += P('M26 62 C26 46 42 40 56 44 C70 48 74 62 66 72 C58 80 36 80 26 62 Z');                         // body
    s += P('M34 58 C40 50 54 52 58 60 C50 66 40 66 34 58 Z', { sw: w });                                // wing
    s += C(66, 36, 13);                                                                                   // head
    s += P('M78 32 L92 36 L78 40 Z', { sw: w * 1.1 }) + dot(69, 32, 1.8);
    return s;
  };
  DRAW.duck = () => {
    let s = L('M4 82 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0', w * 1.1);                            // water
    s += P('M8 56 Q14 50 22 56 C30 60 44 58 52 56 C60 54 66 50 72 54 C84 60 86 72 70 78 C56 84 28 84 16 74 Q8 66 8 56 Z');   // body
    s += P('M30 66 C38 58 54 58 60 64 C52 72 38 72 30 66 Z', { sw: w });                                // wing
    s += P('M56 56 C54 46 58 38 64 34 L72 34 C76 40 76 48 72 56 Z', { sw: W });                         // neck
    s += C(66, 26, 12);                                                                                   // head
    s += P('M76 24 C84 22 92 24 94 28 C92 32 84 32 76 31 Z', { sw: w * 1.1 }) + dot(68, 22, 1.8);       // bill and eye
    return s;
  };
  DRAW.cat = () => {
    let s = P('M66 84 C84 84 92 72 86 60 C84 56 80 58 82 62 C86 70 80 78 66 78 Z', { sw: w * 1.2 });   // tail
    s += P('M50 40 C34 40 26 56 28 72 C29 84 36 90 50 90 C64 90 71 84 72 72 C74 56 66 40 50 40 Z');     // body
    s += L('M42 90 V78 M58 90 V78', w);                                                                  // front legs
    s += P('M32 22 L30 4 L44 14 Q50 12 56 14 L70 4 L68 22 Q72 34 62 40 Q50 46 38 40 Q28 34 32 22 Z');   // head with ears
    s += L('M33 9 L38 15 M67 9 L62 15', w * .7);
    s += dot(43, 25, 1.9) + dot(57, 25, 1.9);
    s += P('M48 31 H52 L50 33.4 Z', { sw: w * .8, fill: '#111' }) + L('M50 33.4 V35.6 M50 35.6 Q47 38 45 36 M50 35.6 Q53 38 55 36', w * .8);
    s += L('M40 32 L26 30 M40 34.4 L27 36.6 M60 32 L74 30 M60 34.4 L73 36.6', w * .6);              // whiskers
    return s;
  };
  DRAW.wolf = () => {
    // a wolf sitting, howling with its nose in the air
    let s = P('M58 88 C76 90 92 86 94 74 C95 68 90 66 86 70 C82 78 70 80 58 80 Z', { sw: w * 1.2 });   // bushy tail
    s += P('M31 34 C24 54 24 74 30 88 H66 C72 80 72 66 64 56 C58 48 50 46 48 38 Z');                   // body
    s += L('M38 88 V64 M46 88 V66 M60 88 C64 78 62 70 56 66', w * 1.1);                                // legs and haunch
    s += P('M48 38 C54 30 59 23 64 15 L67 9.6 Q68 7.4 65.6 7 L62.6 7.6 C59 10.6 55.6 13 52.6 14.6 L46.4 14.4 L41 3 L36.4 18 C32.4 22 30.4 28 31 34 Z');   // head, ear and snout
    s += P('M65.2 12 L57.6 21.6 L60.6 13.6 Z', { fill: '#111', sw: w * .6 });                           // open mouth
    s += dot(48.4, 20, 1.7) + dot(65.4, 8.2, 1.3);
    s += L('M71 12 q4 -2 6 1 M72 19 q5 -1 6 3 M70 4 q3 -3 6 -1', w);                                    // the howl
    return s;
  };
  DRAW.elephant = () => {
    let s = P('M84 52 L92 64', { fill: 'none', sw: w * 1.2 });                                          // tail
    s += P('M30 40 C34 26 60 22 76 28 C90 34 90 56 84 64 L84 88 H72 L70 72 H48 L46 88 H34 L34 70 C28 64 28 52 30 40 Z');   // body and legs
    s += P('M8 86 C4 80 8 74 14 78 C18 70 18 60 22 52 C24 40 20 30 28 24 C36 18 46 24 46 36 C46 48 34 52 30 62 C26 72 22 88 8 86 Z');   // head and trunk
    s += P('M36 26 C46 18 60 22 60 34 C60 46 52 54 44 52 C40 44 34 38 36 26 Z', { sw: w * 1.2 });      // the ear
    s += dot(32, 34, 2) + P('M30 50 Q24 56 20 52', { fill: 'none', sw: w * 1.1 });                      // eye and tusk
    s += L('M38 88 H46 M74 88 H84', w);
    return s;
  };
  DRAW.swan = () => {
    let s = L('M4 84 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0', w * 1.1);
    s += P('M10 62 Q16 56 24 62 C34 66 50 66 60 62 L70 64 C80 70 76 80 62 80 H24 Q10 78 10 62 Z');      // body
    s += P('M28 66 C38 54 60 54 72 58 C62 70 42 72 28 66 Z', { sw: w });                                // wing
    s += pipe('M68 64 C60 52 60 42 66 34 C72 26 72 14 63 12 C57 11 53 14 52 18', 5.6);                  // the S neck
    s += C(52.6, 17.6, 5.2) + P('M48 16.4 L38 22.4 L48.4 21.2 Z', { sw: w }) + dot(54, 15.6, 1.4);      // head, beak and eye
    return s;
  };
  DRAW.rabbit = () => {
    let s = C(18, 70, 7, { sw: w * 1.2 });                                                               // tail
    s += P('M22 74 C20 56 34 46 50 48 C66 50 74 62 72 76 C70 86 60 88 52 88 H30 C24 88 22 82 22 74 Z');  // body
    s += P('M44 38 C38 20 40 6 46 6 C52 6 54 22 54 38 Z', { sw: W }) + P('M56 38 C56 20 62 8 68 10 C74 12 70 28 64 40 Z', { sw: W });   // ears
    s += C(60, 46, 14);                                                                                   // head
    s += dot(64, 43, 1.8) + P('M73 48 L76 50 L73 52 Z', { fill: '#111', sw: w * .6 }) + L('M74 52 L86 50 M74 53 L86 56', w * .6);
    s += P('M50 88 Q60 86 66 88 Q62 92 50 92 Z', { sw: w });                                            // a foot
    return s;
  };
  DRAW.turtle = () => {
    let s = P('M70 70 C76 62 90 62 92 70 C92 76 84 78 76 76 Z');                                        // head
    s += dot(84, 68, 1.6);
    s += P('M22 74 L16 86 H28 L30 76 Z M64 76 L64 86 H76 L72 74 Z', { sw: w * 1.2 });                  // legs
    s += P('M10 74 L4 78 L12 78 Z', { sw: w });                                                          // tail
    s += P('M12 76 C12 46 30 32 46 32 C62 32 78 46 78 76 Z');                                           // the shell
    s += L('M12 76 H78', W);
    s += L('M34 50 L46 42 L58 50 L56 64 H36 Z M46 42 V34 M34 50 L20 56 M58 50 L72 56 M36 64 L28 76 M56 64 L64 76 M46 64 V76', w);   // shell plates
    return s;
  };
  DRAW.mouse = () => {
    // a little mouse, sitting, with a long curly tail
    let s = L('M22 80 C8 84 2 70 10 62 C16 56 12 46 4 46', w * 1.4);                                   // tail
    s += C(58, 44, 9.4);                                                                               // the far ear
    s += P('M18 79 C13 60 28 47 46 47 C56 47 63 50 70 54 C78 58 87 62 91 66 Q93 69 89 71 C81 75 73 81 60 83 C46 86 23 86 18 79 Z');   // body and head
    s += L('M64 56 Q60 66 66 76', w * .8);                                                             // where the head starts
    s += C(70, 45, 12.6) + C(70, 45.6, 7.4, { sw: w * .9 });                                         // the near ear, big and round
    s += dot(79.4, 60, 2.1) + C(91, 67.4, 2.2, { fill: '#111', sw: w * .5 });                        // eye and nose
    s += L('M86 65 L98 59 M86.6 67.6 L99 68 M86 70 L97 76', w * .55);                                 // whiskers
    s += E(44, 85, 7, 2.6, { sw: w }) + E(69, 82, 5.6, 2.4, { sw: w });                              // feet
    return s;
  };
  DRAW.cheetah = () => {
    // a cheetah running as fast as it can, legs stretched out front and back
    let s = L('M2 30 H12 M4 40 H12 M2 50 H9', w);                                                     // speed lines
    s += pipe('M26 45 C16 46 12 52 7 48 C3 45 4 39 9 40', 4);                                         // the long tail, its tip curling up
    s += L('M9.4 45.6 l2.6 -3.4 M5.4 44.6 l3.6 -2', W * .9);                                          // rings on its tail
    s += pipe('M30 52 L20 63 L8 66', 7.4) + pipe('M38 54 L44 68 L54 74', 7.4);                        // back legs: one stretched behind, one swinging under
    s += pipe('M70 52 L84 62 L95 62', 7.4) + pipe('M64 55 L60 70 L68 78', 7.4);                       // front legs: one reaching ahead, one tucked
    s += E(6, 66.4, 4, 2.8, { sw: w }) + E(56, 75, 4, 2.8, { sw: w, rot: 20 }) + E(95.4, 62.4, 4, 2.8, { sw: w }) + E(70.4, 79, 4, 2.8, { sw: w });   // paws
    s += P('M22 44 C28 35 50 33 64 34 C72 34 78 37 80 44 C80 52 76 57 70 58 C62 58 54 52 46 53 C38 54 32 58 26 56 C20 54 18 49 22 44 Z');   // the long body: deep chest, thin waist
    [[30, 42], [38, 39], [46, 43], [54, 38], [62, 42], [70, 39], [34, 49], [42, 48], [66, 50], [58, 47], [74, 47], [27, 50]].forEach(([x, y]) => { s += dot(x, y, 1.6); });   // spots
    s += P('M76.6 29 Q76 24 80 25.4 Z', { sw: w }) + P('M82.4 27 Q83 22.6 86.4 25.4 Z', { sw: w });   // small ears
    s += E(83, 35, 8, 7.4) + E(90.6, 38.4, 5, 3.8, { sw: w * 1.2 });                                  // small head and muzzle
    s += dot(86, 32.6, 1.7) + C(94.6, 36.8, 1.5, { fill: '#111', sw: w * .5 });                       // eye and nose
    s += L('M86.6 34.6 Q85.6 39.6 88.4 42.6', W * .8) + L('M94.6 38.6 Q94 41.6 90.8 41.8', w * .9);    // the black "tear" line and its mouth
    return s;
  };

  /* ================================================================ LOUD AND QUIET */
  DRAW.loud = () => face(50, 52, 30)
    + E(50, 66, 9, 10, { fill: '#111', sw: w })
    + L('M10 34 q-6 18 0 36 M4 26 q-9 26 0 52 M90 34 q6 18 0 36 M96 26 q9 26 0 52', w * 1.3);
  DRAW.quiet = () => C(50, 48, 30) + L('M35 42 q4 3 8 0 M57 42 q4 3 8 0', w * 1.2)              // closed eyes
    + L('M41 62 H59', w * 1.3)                                                                            // lips
    + P('M38 78 Q38 70 46 70 H58 Q64 70 64 78 V88 Q64 96 56 96 H46 Q38 96 38 88 Z', { sw: w * 1.2 })    // the hand
    + P('M46.4 72 V56 Q46.4 52 50 52 Q53.6 52 53.6 56 V72 Z', { sw: w * 1.2 })                           // one finger on the lips
    + L('M70 30 q5 -3 9 0 M74 22 q5 -3 9 0', w);

  /* ================================================================ HOW TO MOVE TO THE MUSIC (tiptoe and stomp; gentle and crazy) */
  const kid = (x, y) => C(x, y, 9.6) + L(`M${x - 9.2} ${y - 3} Q${x - 6} ${y - 11} ${x} ${y - 9.6} Q${x + 6} ${y - 11} ${x + 9.2} ${y - 3}`, w * .9);   // a child's head with a fringe of hair
  DRAW.tiptoe = () => {
    // a child sneaking on tiptoe: one knee up with the toes pointing down, the other foot up on its toes,
    // elbows out and hands up, looking around
    let s = L('M6 96 H94', w * .8);
    s += pipe('M45 30 L33 39 L37 27', 5.4) + E(38, 24.6, 3, 3.8, { sw: w, rot: 20 });                  // the far arm, hand drooping
    s += pipe('M46 55 L45 73 L46 86', 6.4) + P('M42.4 84 L49.6 84 L50.2 94.4 Q47.2 97 44.6 94.4 Z', { sw: w * 1.2 });   // standing on tiptoe
    s += P('M41 29 Q50 24 59 29 L58 57 Q50 60 42 57 Z');                                                // shirt
    s += pipe('M54 55 L69 56 L69 72', 6.4) + P('M65.4 70 L72.6 70 L73.4 80.4 Q70.6 83 68 80.4 Z', { sw: w * 1.2 });   // the knee up, toes pointing down
    s += pipe('M56 31 L68 39 L64 27', 5.4) + E(65, 24.6, 3, 3.8, { sw: w, rot: -20 });                 // the near arm, hand drooping
    s += kid(50, 14) + dot(53, 13.4, 1.5) + dot(58, 13.4, 1.5) + C(56, 19.6, 1.5, { sw: w * .9 });    // head: eyes looking sideways, a little "o" mouth
    s += L('M74 10 q3 -3 6 0 M76 18 q3 -3 6 0 M20 14 q3 -3 6 0', w);                                  // sneaky lines
    s += L('M36 91 h4 M56 92 h4 M76 88 l4 2 M78 82 l4 -1', w * .9);                                     // tip, tip
    return s;
  };
  DRAW.stomp = () => {
    // a child stomping one foot down: BOOM!
    let s = L('M4 95 H96', w * .9);
    s += pipe('M44 62 L41 86', 6) + pipe('M57 62 L70 56 L72 70', 6);                                    // one leg down, one knee up
    s += P('M31 84 H47 Q51 84 51 89 V95 H31 Z') + P('M64 68 H78 Q82 68 82 72.6 V77.6 H64 Z');           // big boots
    s += L('M24 82 l-8 -5 M22 89 l-10 -1 M58 82 l8 -5 M60 89 l10 -1', w * 1.3);                         // the stomp shakes the ground
    s += L('M66 50 q4 4 8 0 M80 52 q3 4 7 1', w);                                                       // the other foot, swinging
    s += pipe('M41 33 L29 42 L28 28', 5.4) + pipe('M59 33 L71 42 L72 28', 5.4);                         // arms up, marching
    s += C(28, 25, 4.2, { sw: w * 1.2 }) + C(72, 25, 4.2, { sw: w * 1.2 });                            // fists
    s += P('M39 30 Q50 25 61 30 L63 58 H37 Z') + R(37, 56, 26, 9, 2);                                   // shirt and shorts
    s += kid(50, 15) + L('M44 11.6 l4 1.6 M56 11.6 l-4 1.6', w * 1.1) + dot(46, 15, 1.4) + dot(54, 15, 1.4);   // head, a strong face
    s += P('M45.4 19.4 H54.6 Q54.6 24.6 50 24.6 Q45.4 24.6 45.4 19.4 Z', { fill: '#111', sw: w * .8 });   // the shout
    return s;
  };
  DRAW.gentle = () => {
    // a calm, gentle face, and a feather floating down beside it
    let s = C(40, 56, 29);
    s += L('M24 51 q5.4 -5.4 10.8 0 M45.2 51 q5.4 -5.4 10.8 0', w * 1.3);                              // smiling eyes, closed
    s += L('M31 66 Q40 73 49 66', w * 1.3);                                                             // a soft smile
    s += C(23, 62, 3.6, { fill: 'none', sw: w * .6 }) + C(57, 62, 3.6, { fill: 'none', sw: w * .6 });   // rosy cheeks
    s += P('M68 4 C76 4 86 12 91 22 L88.6 23.4 L93 27 C95 33 95 38 93 42 L90 40 L91 45 C86 44 80 40 76 34 L79 33 L73 29 C69 22 67 12 68 4 Z', { sw: w * 1.1 });   // the feather, with little notches in its edge
    s += L('M68 4 C74 16 82 30 90 42 L97 50', w * 1.1);                                                 // its quill
    s += L('M74 14 l6 -4 M78 20 l8 -3 M82 26 l9 -1 M86 33 l6 1 M72 18 l-2.6 3.6 M75 24 l-2.4 4 M79 30 l-1 4', w * .5);   // soft lines across it
    s += L('M86 58 q-4 4 0 8 q4 4 0 8', w * .8);                                                         // drifting down
    return s;
  };
  DRAW.crazy = () => {
    // a wild, silly face: spinning eyes, hair sticking up, tongue out
    let s = P('M24 50 L18 26 L32 38 L32 14 L44 32 L50 8 L56 32 L68 14 L68 38 L82 26 L76 50 Z', { sw: W });   // hair sticking up
    s += C(50, 60, 28);
    const spiral = (x, y) => L(`M${x} ${y} a1.4 1.4 0 1 1 1.4 1.4 a3 3 0 1 1 -3 -3 a4.8 4.8 0 1 1 4.8 4.8`, w * 1.1);
    s += spiral(38, 54) + spiral(62, 54);                                                               // spinning eyes
    s += P('M35 66 Q50 84 65 66 Q50 72 35 66 Z', { sw: W });                                            // a big grin
    s += P('M48 74 C47 86 59 86 57 74 Z', { sw: w * 1.2 }) + L('M52.6 75 V80', w * .7);                 // tongue out
    s += L('M8 44 l7 4 l-7 4 l7 4 M92 44 l-7 4 l7 4 l-7 4 M10 82 l6 -4 l2 7 l6 -4 M90 82 l-6 -4 l-2 7 l-6 -4', w * 1.1);   // zigzags
    return s;
  };

  /* ================================================================ the list */
  const I = (name, family, how, cm) => ({ name, group: 'instrument', family, how, cm });
  const info = {
    violin: I('violin', 'strings', 'bow', 60), viola: I('viola', 'strings', 'bow', 70), cello: I('cello', 'strings', 'bow', 125),
    bass: I('double bass', 'strings', 'bow', 185), harp: I('harp', 'strings', 'pluck', 180),
    flute: I('flute', 'woodwinds', 'blow', 67), piccolo: I('piccolo', 'woodwinds', 'blow', 32), clarinet: I('clarinet', 'woodwinds', 'blow', 66),
    oboe: I('oboe', 'woodwinds', 'blow', 65), bassoon: I('bassoon', 'woodwinds', 'blow', 134),
    trumpet: I('trumpet', 'brass', 'buzz', 50), horn: I('French horn', 'brass', 'buzz', 60), trombone: I('trombone', 'brass', 'buzz', 110), tuba: I('tuba', 'brass', 'buzz', 100),
    timpani: I('timpani', 'percussion', 'hit', 80), snare: I('snare drum', 'percussion', 'hit', 36), bassdrum: I('bass drum', 'percussion', 'hit', 90),
    cymbals: I('cymbals', 'percussion', 'hit', 50), triangle: I('triangle', 'percussion', 'hit', 20), xylophone: I('xylophone', 'percussion', 'hit', 150),
    piano: I('piano', 'keyboard', 'press', 200), guitar: I('guitar', 'strings', 'pluck', 100),
    conductor: { name: 'conductor', group: 'person' },
    bow: { name: 'bow', group: 'tool' }, mallets: { name: 'mallets', group: 'tool' }, sticks: { name: 'drumsticks', group: 'tool' }, baton: { name: 'baton', group: 'tool' },
    blow: { name: 'blow', group: 'how' }, buzz: { name: 'buzz your lips', group: 'how' }, hit: { name: 'hit', group: 'how' },
    pluck: { name: 'pluck', group: 'how' }, bowing: { name: 'bow the strings', group: 'how' }, press: { name: 'press the keys', group: 'how' },
    bird: { name: 'bird', group: 'animal' }, duck: { name: 'duck', group: 'animal' }, cat: { name: 'cat', group: 'animal' }, wolf: { name: 'wolf', group: 'animal' },
    elephant: { name: 'elephant', group: 'animal' }, swan: { name: 'swan', group: 'animal' }, rabbit: { name: 'rabbit', group: 'animal' }, turtle: { name: 'turtle', group: 'animal' },
    mouse: { name: 'mouse', group: 'animal' }, cheetah: { name: 'cheetah', group: 'animal' },
    loud: { name: 'loud', group: 'idea' }, quiet: { name: 'quiet', group: 'idea' },
    tiptoe: { name: 'tiptoe', group: 'idea' }, stomp: { name: 'stomp', group: 'idea' }, gentle: { name: 'gentle', group: 'idea' }, crazy: { name: 'crazy', group: 'idea' }
  };
  // notes, rests and the treble clef, drawn with the same engraved symbols as the rest of the app
  const NOTES = { 'note-q': ['q', 'quarter note'], 'note-e2': ['e2', 'two eighth notes'], 'note-h': ['h', 'half note'], 'note-w': ['w', 'whole note'], 'note-qr': ['qr', 'quarter rest'], treble: ['clef', 'treble clef'] };
  Object.keys(NOTES).forEach(id => { info[id] = { name: NOTES[id][1], group: 'note' }; });
  const FAMILIES = { strings: 'strings', woodwinds: 'woodwinds', brass: 'brass', percussion: 'percussion' };

  function pic(id, size, o) {
    o = o || {};
    const k = o.weight || 1;
    W = 2.6 * k; w = 1.5 * k;
    size = size || 100;
    let body;
    if (NOTES[id] && window.Draw && typeof GLYPHS_BRAVURA !== 'undefined' && id !== 'note-e2') {     // (a const, so not on window)
      // one note or rest, big and centred, from the same engraved symbols as the rest of the app
      const G = GLYPHS_BRAVURA, ss = 22, gw = n => G[n].w * ss / 360, t = NOTES[id][0];
      let g = '';
      if (t === 'clef') { const cs = 90 * 360 / G.gClef.h; g = Draw.glyph('gClef', 50 - G.gClef.w * cs / 720, 5 - G.gClef.y0 * cs / 360, cs); }   // 90 tall, centred
      else if (t === 'qr') g = Draw.glyph('restQuarter', 50 - gw('restQuarter') / 2, 52, ss * 1.15);
      else if (t === 'w') g = Draw.glyph('noteheadWhole', 50 - gw('noteheadWhole') / 2, 56, ss);
      else {
        const head = t === 'h' ? 'noteheadHalf' : 'noteheadBlack', hw = gw(head), x0 = 50 - hw / 2, y = 84;
        g = Draw.glyph(head, x0, y, ss) + `<rect x="${f(x0 + hw - 1.6)}" y="${f(y - 3.4 * ss)}" width="1.9" height="${f(3.4 * ss - 2)}"/>`;
      }
      return `<svg class="art music" viewBox="0 0 100 100" width="${f(size)}" height="${f(size)}" role="img" aria-label="${info[id].name}"><g fill="#111">${g}</g></svg>`;
    }
    if (NOTES[id] && window.Draw && NOTES[id][0] !== 'clef') {
      const icon = Draw.noteIcon(NOTES[id][0], { ss: 16 });
      const m = icon.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), vw = +m[1], vh = +m[2], sc = Math.min(80 / vw, 80 / vh);
      body = `<g transform="translate(${f(50 - vw * sc / 2)} ${f(50 - vh * sc / 2)}) scale(${f(sc)})">${icon.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`;
      return `<svg class="art" viewBox="0 0 100 100" width="${f(size)}" height="${f(size)}" role="img" aria-label="${info[id].name}">${body}</svg>`;
    }
    if (!DRAW[id]) {
      body = `<rect x="6" y="6" width="88" height="88" rx="10" fill="#fff" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/><text x="50" y="60" text-anchor="middle" font-size="30" fill="#999">?</text>`;
    } else body = `<g stroke="#111" stroke-linecap="round" stroke-linejoin="round">${DRAW[id]()}</g>`;
    return `<svg class="art" viewBox="0 0 100 100" width="${f(size)}" height="${f(size)}" role="img" aria-label="${(info[id] && info[id].name) || 'picture'}">${body}</svg>`;
  }
  const name = id => (info[id] ? info[id].name : String(id || ''));
  const ids = group => Object.keys(info).filter(id => !group || info[id].group === group);

  /* ================================================================ TRACING LETTERS
     Ball-and-stick print letters, one stroke each, drawn as dots to trace. Units: the x-height is 10,
     the baseline is y = 0, tall letters reach y = -20 and tails go down to y = 9. [width, path] */
  const LET = {
    a: [10, 'M8.6 -7.6 A4.6 5 0 1 0 8.6 -2.4 M9.2 -10 V0'],
    b: [10, 'M0.4 -20 V0 M0.4 -5 A4.6 5 0 1 1 9.6 -5 A4.6 5 0 1 1 0.4 -5'],
    c: [9, 'M8.4 -8.2 A4.6 5 0 1 0 8.4 -1.8'],
    d: [10, 'M8.6 -7.6 A4.6 5 0 1 0 8.6 -2.4 M9.2 -20 V0'],
    e: [10, 'M0.4 -5 H9.4 A4.6 5 0 1 0 8.4 -1.6'],
    f: [7, 'M7 -18.6 C6 -20.4 2.4 -20.6 2.4 -16.4 V0 M0 -10 H6'],
    g: [10, 'M8.6 -7.6 A4.6 5 0 1 0 8.6 -2.4 M9.2 -10 V5.4 Q9.2 9 5 9 Q1.6 9 0.8 6.6'],
    h: [10, 'M0.4 -20 V0 M0.4 -6 Q0.4 -10 4.8 -10 Q9.2 -10 9.2 -6 V0'],
    i: [4, 'M2 -10 V0 M2 -15.4 V-15.2'],
    j: [7, 'M5 -10 V5.6 Q5 9 2 9 Q0 9 -0.6 7.4 M5 -15.4 V-15.2'],
    k: [9, 'M0.4 -20 V0 M8 -10 L0.6 -4 M3 -6 L8.4 0'],
    l: [4, 'M2 -20 V0'],
    m: [15, 'M0.4 -10 V0 M0.4 -6 Q0.4 -10 3.8 -10 Q7.2 -10 7.2 -6 V0 M7.2 -6 Q7.2 -10 10.6 -10 Q14 -10 14 -6 V0'],
    n: [10, 'M0.4 -10 V0 M0.4 -6 Q0.4 -10 4.8 -10 Q9.2 -10 9.2 -6 V0'],
    o: [10, 'M5 -10 A4.6 5 0 1 0 5 0 A4.6 5 0 1 0 5 -10'],
    p: [10, 'M0.4 -10 V9 M0.4 -5 A4.6 5 0 1 1 9.6 -5 A4.6 5 0 1 1 0.4 -5'],
    q: [10, 'M8.6 -7.6 A4.6 5 0 1 0 8.6 -2.4 M9.2 -10 V9'],
    r: [7, 'M0.4 -10 V0 M0.4 -5.6 Q1 -10 6.6 -9.4'],
    s: [9, 'M7.8 -8.6 Q6.6 -10.2 4.2 -10 Q1 -9.8 1 -7.4 Q1 -5.4 4.4 -5 Q8.4 -4.4 8.2 -2.2 Q8 0.2 4.4 0.2 Q1.6 0.2 0.6 -1.6'],
    t: [7, 'M3 -16 V0 M0 -10 H6.4'],
    u: [10, 'M0.6 -10 V-4 Q0.6 0 4.8 0 Q9.2 0 9.2 -4 M9.2 -10 V0'],
    v: [10, 'M0.4 -10 L5 0 L9.6 -10'],
    w: [14, 'M0.4 -10 L3.6 0 L7 -10 L10.4 0 L13.6 -10'],
    x: [10, 'M0.6 -10 L9.4 0 M9.4 -10 L0.6 0'],
    y: [10, 'M0.4 -10 L5 0 M9.6 -10 L3 9'],
    z: [9, 'M0.6 -10 H8.6 L0.6 0 H8.6'],
    ' ': [6, ''],
    // capitals reach the top line (y = -20), like the tall letters
    A: [14, 'M7 -20 L0.6 0 M7 -20 L13.4 0 M3.2 -7 H10.8'],
    B: [12, 'M0.6 -20 V0 M0.6 -20 H6 Q11 -20 11 -15 Q11 -10 6 -10 H0.6 M6 -10 Q11.8 -10 11.8 -5 Q11.8 0 6 0 H0.6'],
    C: [14, 'M12.4 -17.4 A7 10 0 1 0 12.4 -2.6'],
    D: [13, 'M0.6 -20 V0 M0.6 -20 H4 Q12.4 -20 12.4 -10 Q12.4 0 4 0 H0.6'],
    E: [11, 'M0.6 -20 V0 M0.6 -20 H10.4 M0.6 -10 H8.4 M0.6 0 H10.4'],
    F: [10, 'M0.6 -20 V0 M0.6 -20 H10 M0.6 -10 H8'],
    G: [15, 'M12.8 -17.2 A7 10 0 1 0 14.6 -8 H9'],
    H: [13, 'M0.6 -20 V0 M12.4 -20 V0 M0.6 -10 H12.4'],
    I: [6, 'M3 -20 V0 M0 -20 H6 M0 0 H6'],
    J: [10, 'M8.6 -20 V-5 Q8.6 0 4.4 0 Q0.8 0 0.4 -4'],
    K: [12, 'M0.6 -20 V0 M11.4 -20 L0.8 -8 M4.4 -11.6 L11.6 0'],
    L: [10, 'M0.6 -20 V0 H10'],
    M: [16, 'M0.6 -20 V0 M0.6 -20 L8 -4 L15.4 -20 V0'],
    N: [13, 'M0.6 -20 V0 M0.6 -20 L12.4 0 V-20'],
    O: [16, 'M8 -20 A7.4 10 0 1 0 8 0 A7.4 10 0 1 0 8 -20'],
    P: [11, 'M0.6 -20 V0 M0.6 -20 H5.6 Q11 -20 11 -15 Q11 -10 5.6 -10 H0.6'],
    Q: [16, 'M8 -20 A7.4 10 0 1 0 8 0 A7.4 10 0 1 0 8 -20 M10 -5 L15.4 1'],
    R: [12, 'M0.6 -20 V0 M0.6 -20 H5.6 Q11 -20 11 -15 Q11 -10 5.6 -10 H0.6 M5.6 -10 L11.4 0'],
    S: [12, 'M11 -17.4 Q9.6 -20.2 6 -20.2 Q1.2 -20.2 1.2 -15.2 Q1.2 -11 6 -10 Q11.4 -9 11.4 -4.8 Q11.4 0.2 6 0.2 Q2 0.2 0.6 -3'],
    T: [12, 'M0 -20 H12 M6 -20 V0'],
    U: [13, 'M0.6 -20 V-6 Q0.6 0.2 6.5 0.2 Q12.4 0.2 12.4 -6 V-20'],
    V: [14, 'M0.4 -20 L7 0 L13.6 -20'],
    W: [19, 'M0.4 -20 L4.8 0 L9.5 -20 L14.2 0 L18.6 -20'],
    X: [13, 'M0.6 -20 L12.4 0 M12.4 -20 L0.6 0'],
    Y: [13, 'M0.6 -20 L6.5 -10 L12.4 -20 M6.5 -10 V0'],
    Z: [12, 'M0.6 -20 H11.4 L0.6 0 H11.4']
  };
  const traceable = word => String(word || '').split('').every(ch => LET[ch]);
  /* the word in dots on handwriting lines; xh = the x-height in px. Small and capital letters both. */
  function trace(word, xh, o) {
    o = o || {};
    xh = xh || 24;
    const sc = xh / 10, gap = 3.4, chars = String(word || '').split('').map(ch => (LET[ch] ? ch : ch.toLowerCase())).filter(ch => LET[ch]);
    let x = 6, s = '';
    chars.forEach(ch => {
      const [cw, d] = LET[ch];
      if (d) {
        s += `<path d="${d}" transform="translate(${f(x)} 0)" fill="none" stroke="${o.ink || '#333'}" stroke-width="1.45" stroke-linecap="round" stroke-dasharray="0.01 2.7"/>`;
        const m = d.match(/^M(-?[\d.]+) (-?[\d.]+)/);
        if (m && !o.plain) s += `<circle cx="${f(x + +m[1])}" cy="${f(+m[2])}" r="1.25" fill="#111"/>`;   // where to start
      }
      x += cw + gap;
    });
    const wd = Math.max(o.minWidth ? o.minWidth / sc : 0, x + 4);
    const lines = `<line x1="0" y1="-20" x2="${f(wd)}" y2="-20" stroke="#777" stroke-width=".35"/><line x1="0" y1="-10" x2="${f(wd)}" y2="-10" stroke="#999" stroke-width=".35" stroke-dasharray="1.6 1.4"/><line x1="0" y1="0" x2="${f(wd)}" y2="0" stroke="#333" stroke-width=".5"/>`;
    return `<svg class="tracew" viewBox="0 -23 ${f(wd)} 34" width="${f(wd * sc)}" height="${f(34 * sc)}" role="img" aria-label="trace: ${String(word || '').replace(/"/g, '')}">${lines}${s}</svg>`;
  }
  /* empty handwriting lines of the same size, for writing it yourself */
  function writeLines(width, xh) {
    xh = xh || 24;
    const sc = xh / 10, wd = width / sc;
    return `<svg class="tracew" viewBox="0 -23 ${f(wd)} 34" width="${f(width)}" height="${f(34 * sc)}" aria-hidden="true"><line x1="0" y1="-20" x2="${f(wd)}" y2="-20" stroke="#777" stroke-width=".35"/><line x1="0" y1="-10" x2="${f(wd)}" y2="-10" stroke="#999" stroke-width=".35" stroke-dasharray="1.6 1.4"/><line x1="0" y1="0" x2="${f(wd)}" y2="0" stroke="#333" stroke-width=".5"/></svg>`;
  }

  /* ================================================================ MUSIC SYMBOLS TO TRACE
     Drawn the way a child draws them, one pencil line at a time, so the dotted copy shows the way to go
     (the big dot is where to start). Units: one staff space is 10; the staff's top line is y = 0 and its
     bottom line y = 40. Each symbol: its name, width, top and bottom, px per unit, the lines (paths), which
     of them are filled in on the example (noteheads), and a beam. */
  function oval(cx, cy, rx, ry, deg) {            // a closed oval that starts at its top and goes round to the left
    const r = deg * Math.PI / 180, pt = t => [cx + rx * Math.cos(t) * Math.cos(r) - ry * Math.sin(t) * Math.sin(r), cy + rx * Math.cos(t) * Math.sin(r) + ry * Math.sin(t) * Math.cos(r)];
    const a = pt(-Math.PI / 2), b = pt(Math.PI / 2);
    return `M${f(a[0])} ${f(a[1])} A${rx} ${ry} ${deg} 1 0 ${f(b[0])} ${f(b[1])} A${rx} ${ry} ${deg} 1 0 ${f(a[0])} ${f(a[1])}`;
  }
  const nhead = (cx, cy) => oval(cx, cy, 6.4, 4.6, -20);
  /* the treble clef: start on the G line (the second line up), curl around it, sweep up across into a loop
     above the staff, come straight down through the curl, and finish with a hook below the staff */
  function clefPath() {
    const cx = 14.4, cy = 31.2, pts = [];
    for (let a = -200; a <= 200; a += 10) { const t = a * Math.PI / 180, r = 3 + 10.4 * ((a + 200) / 400); pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); }   // the curl, growing outward, clockwise
    return `M${pts.map(p => p.map(f).join(' ')).join(' L')}`
      + ' C2.6 18 12 11 17.4 4.6'                     // up across, to the right
      + ' C21.2 0 21.6 -9.6 18.6 -13.6'               // up into the loop
      + ' C16.2 -16.8 12.4 -14.2 12.2 -8.6'           // over the top
      + ' C12 -3 13.6 2 14.6 8'                       // down its left side
      + ' L16.6 47'                                   // straight down through the curl
      + ' C17 54.4 11.6 57.6 8 55.6 C5.4 54.2 5.2 50.6 7.2 49.6';   // the hook at the bottom
  }
  const SYM = {
    staff: { name: 'staff', w: 0, top: -2, bot: 42, k: 1.5, lines: [] },
    treble: { name: 'treble clef', w: 24, top: -18, bot: 59, k: 1.5, lines: [clefPath()], ball: [6.6, 50.4], onStaff: true },
    'note-q': { name: 'quarter note', w: 16, top: -1, bot: 41, k: 1.9, lines: [nhead(7, 35), 'M12.9 33.6 V1'], fill: [0] },
    'note-h': { name: 'half note', w: 16, top: -1, bot: 41, k: 1.9, lines: [nhead(7, 35), 'M12.9 33.6 V1'] },
    'note-w': { name: 'whole note', w: 19, top: 22, bot: 41, k: 1.9, lines: [oval(9.4, 35, 8.4, 5.4, 0)] },
    'note-e2': { name: 'two eighth notes', w: 38, top: -1, bot: 41, k: 1.9, lines: [nhead(7, 35), 'M12.9 33.6 V1', nhead(30, 35), 'M35.9 33.6 V1', 'M11.7 3 H37.1'], fill: [0, 2], beam: 4.4 },
    'note-qr': { name: 'quarter rest', w: 14, top: -1, bot: 41, k: 1.9, thick: 3.4, lines: ['M4 6 L11 14.6 Q7 18.6 5.8 21.6 L12.4 31 C6.4 28.4 3.2 33.4 8.4 39.6'] }
  };
  /* one row to trace: the example in solid black, then dotted copies, then room to draw your own.
     width in px; o.names prints the symbol's name under the example. */
  function traceRow(id, width, o) {
    o = o || {};
    const S = SYM[id];
    if (!S) return '';
    const k = S.k, padT = 6, H = (S.bot - S.top) * k, lab = o.names ? 18 : 0, ht = padT + H + lab + 4;
    const y = v => padT + (v - S.top) * k;                       // a unit's y in px
    const sw = 2.6 / k, dash = `0.01 ${f(5.2 / k)}`, ink = '#2a2a2a';
    const model = (x0) => `<g transform="translate(${f(x0)} ${f(y(0))}) scale(${k})" stroke="#111" stroke-linecap="round" stroke-linejoin="round">`
      + S.lines.map((d, i) => `<path d="${d}" fill="${(S.fill || []).includes(i) ? '#111' : 'none'}" stroke-width="${S.beam && i === S.lines.length - 1 ? `${S.beam}" stroke-linecap="butt` : S.thick || 2.4}"/>`).join('')
      + (S.ball ? `<circle cx="${S.ball[0]}" cy="${S.ball[1]}" r="2.8" fill="#111" stroke="none"/>` : '') + '</g>';
    const dotted = (x0) => {
      const m = S.lines[0].match(/^M(-?[\d.]+) (-?[\d.]+)/);
      return `<g transform="translate(${f(x0)} ${f(y(0))}) scale(${k})" stroke-linecap="round">`
        + S.lines.map(d => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${f(sw)}" stroke-dasharray="${dash}"/>`).join('')
        + (m ? `<circle cx="${m[1]}" cy="${m[2]}" r="${f(2.6 / k)}" fill="#111"/>` : '') + '</g>';
    };
    let s = '';
    const staffLines = (x1, x2, dots) => [0, 10, 20, 30, 40].map(v => dots
      ? `<line x1="${f(x1)}" y1="${f(y(v))}" x2="${f(x2)}" y2="${f(y(v))}" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0.01 5.6"/><circle cx="${f(x1)}" cy="${f(y(v))}" r="2.6" fill="#111"/>`
      : `<line x1="${f(x1)}" y1="${f(y(v))}" x2="${f(x2)}" y2="${f(y(v))}" stroke="${o.solid || '#111'}" stroke-width="${o.solid ? 1 : 2}"/>`).join('');
    const label = x => (o.names ? `<text x="${f(x)}" y="${f(ht - 5)}" font-size="13" font-weight="700" fill="#333">${S.name}</text>` : '');
    if (id === 'staff') {
      const mw = 80;
      s += staffLines(4, 4 + mw) + label(4);
      s += `<line x1="${4 + mw + 14}" y1="${padT}" x2="${4 + mw + 14}" y2="${f(padT + H)}" stroke="#bbb" stroke-width="1"/>`;
      s += staffLines(4 + mw + 32, width - 8, true);
    } else {
      const sl = S.w * k, gap = id === 'treble' ? 34 : 30, slot = sl + gap, x0 = 10;
      if (S.onStaff) s += staffLines(0, width, false).replace(/stroke="#111" stroke-width="2"/g, 'stroke="#999" stroke-width="1.2"');
      s += model(x0) + label(4);
      const sep = x0 + sl + gap / 2;
      s += `<line x1="${f(sep)}" y1="${padT}" x2="${f(sep)}" y2="${f(padT + H)}" stroke="#bbb" stroke-width="1"/>`;
      const room = width - sep - gap / 2, n = Math.max(2, Math.floor((room - slot * 1.2) / slot));
      for (let i = 0; i < n; i++) s += dotted(sep + gap / 2 + i * slot);
    }
    return `<svg class="tracesym" viewBox="0 0 ${f(width)} ${f(ht)}" width="${f(width)}" height="${f(ht)}" role="img" aria-label="trace: ${S.name}">${s}</svg>`;
  }

  /* ================================================================ DIRECTION ICONS
     Small pictures beside the directions, so a child who cannot read yet knows what to do. */
  const ACT = {
    circle: ['circle it', 'M50 16 C78 16 92 32 90 52 C88 74 66 86 46 84 C22 82 8 66 10 48 C12 30 30 18 56 20', '<path d="M50 34 L54.7 44.6 L66 45.4 L57.4 52.8 L60 64 L50 58 L40 64 L42.6 52.8 L34 45.4 L45.3 44.6 Z" fill="#fff" stroke-width="4"/>'],
    color: ['color it', '', '<path d="M22 78 L66 22 L80 34 L36 90 Z" fill="#fff" stroke-width="5"/><path d="M66 22 L72 12 L86 24 L80 34" fill="#fff" stroke-width="5"/><path d="M22 78 L14 94 L36 90" fill="#111" stroke-width="4"/><path d="M34 74 L64 36" fill="none" stroke-width="3"/>'],
    cut: ['cut', '', '<circle cx="26" cy="72" r="12" fill="#fff" stroke-width="5"/><circle cx="58" cy="82" r="12" fill="#fff" stroke-width="5"/><path d="M34 63 L84 14 M50 72 L88 30" fill="none" stroke-width="5"/><path d="M6 46 h8 m6 0 h8 m6 0 h8" fill="none" stroke-width="3"/>'],
    glue: ['glue', '', '<path d="M30 40 H70 V86 Q70 92 64 92 H36 Q30 92 30 86 Z" fill="#fff" stroke-width="5"/><path d="M40 40 L46 22 H54 L60 40" fill="#fff" stroke-width="5"/><path d="M50 22 V8" fill="none" stroke-width="5"/><path d="M38 60 H62 M38 72 H56" fill="none" stroke-width="3"/>'],
    line: ['draw a line', '', '<circle cx="16" cy="70" r="8" fill="#111"/><circle cx="84" cy="30" r="8" fill="#111"/><path d="M16 70 L84 30" fill="none" stroke-width="5"/>'],
    trace: ['trace', '', '<path d="M18 80 L40 20 L62 80 M26 60 H54" fill="none" stroke-width="6" stroke-dasharray="0.1 10"/><path d="M60 92 L88 44 L96 50 L68 98 Z" fill="#fff" stroke-width="4"/>'],
    count: ['count', '', '<text x="50" y="66" text-anchor="middle" font-size="40" font-weight="800" fill="#111" stroke="none">123</text>'],
    listen: ['listen', '', '<path d="M30 40 C30 18 76 14 76 44 C76 62 60 62 58 76 C56 90 40 92 36 80" fill="#fff" stroke-width="5"/><path d="M46 44 C46 34 62 34 62 44 C62 52 54 52 54 60" fill="none" stroke-width="4"/><path d="M84 30 q8 14 0 28 M90 22 q12 22 0 44" fill="none" stroke-width="4"/>'],
    draw: ['draw', '', '<rect x="10" y="14" width="64" height="74" rx="6" fill="#fff" stroke-width="5"/><path d="M22 66 q10 -24 20 -6 t18 -14" fill="none" stroke-width="4"/><path d="M60 92 L88 40 L96 46 L68 98 Z" fill="#fff" stroke-width="4"/>'],
    x: ['cross it out', '', '<path d="M22 22 L78 78 M78 22 L22 78" fill="none" stroke-width="9"/>'],
    write: ['write the number', '', '<text x="40" y="70" text-anchor="middle" font-size="56" font-weight="800" fill="#111" stroke="none">2</text><path d="M62 92 L88 44 L96 50 L70 98 Z" fill="#fff" stroke-width="4"/>'],
    play: ['play a game', '', '<rect x="16" y="16" width="68" height="68" rx="12" fill="#fff" stroke-width="5"/><circle cx="34" cy="34" r="6" fill="#111"/><circle cx="66" cy="66" r="6" fill="#111"/><circle cx="50" cy="50" r="6" fill="#111"/>'],
    think: ['think', '', '<circle cx="50" cy="50" r="34" fill="#fff" stroke-width="5"/><circle cx="38" cy="44" r="4" fill="#111"/><circle cx="62" cy="44" r="4" fill="#111"/><path d="M36 64 Q50 74 64 64" fill="none" stroke-width="5"/>']
  };
  function action(kind, size) {
    const a = ACT[kind];
    if (!a) return '';
    size = size || 30;
    const ring = a[1] ? `<path d="${a[1]}" fill="none" stroke-width="5"/>` : '';
    return `<svg class="acticon" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${a[0]}"><g stroke="#111" stroke-linecap="round" stroke-linejoin="round">${ring}${a[2]}</g></svg>`;
  }

  /* thumbs up (yes) or down (no), for yes/no questions */
  function thumb(up, size) {
    const body = `<rect x="6" y="44" width="18" height="46" rx="3" fill="#fff" stroke-width="5"/>`
      + `<path d="M24 48 L36 42 C40 30 40 18 46 11 C52 5 60 9 58 21 L55 38 H80 C89 38 89 51 80 51 C89 51 89 63 80 63 C87 63 87 75 78 75 C85 75 85 87 76 87 H36 Q24 87 24 80 Z" fill="#fff" stroke-width="5"/>`
      + `<path d="M58 51 H80 M58 63 H80 M58 75 H78" fill="none" stroke-width="3.4"/>`;
    return `<svg class="thumb" viewBox="0 0 100 100" width="${size || 48}" height="${size || 48}" role="img" aria-label="thumbs ${up ? 'up: yes' : 'down: no'}"><g stroke="#111" stroke-linecap="round" stroke-linejoin="round"${up ? '' : ' transform="rotate(180 50 50)"'}>${body}</g></svg>`;
  }
  /* one print letter, drawn solid the way children learn to write it (for First Sound) */
  function letter(ch, size) {
    const L = LET[String(ch || '')] || LET[String(ch || '').toLowerCase()];
    if (!L || !L[1]) return `<span class="letterx">${String(ch || '').replace(/</g, '&lt;')}</span>`;
    const wd = L[0];
    return `<svg class="letter" viewBox="-2.5 -22 ${f(wd + 5)} 33" width="${f((wd + 5) * (size || 54) / 33)}" height="${size || 54}" role="img" aria-label="letter ${ch}"><path d="${L[1].replace(/M(-?[\d.]+) (-?[\d.]+) V(-?[\d.]+)$/, (m, x, y, y2) => (Math.abs(+y - +y2) < 1 ? `M${x} ${y} v0.01` : m))}" fill="none" stroke="#111" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  window.Art = { pic, name, info, ids, FAMILIES, trace, traceable, writeLines, action, thumb, letter, traceRow, SYMBOLS: Object.keys(SYM), symName: id => (SYM[id] ? SYM[id].name : String(id || '')), ACTIONS: Object.keys(ACT), LETTERS: LET };
})();
