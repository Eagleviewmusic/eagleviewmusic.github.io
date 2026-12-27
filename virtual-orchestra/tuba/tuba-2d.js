// The Virtual Tuba's flat drawing: a BB♭ tuba with four top-action pistons, seen from the front (the audience's side),
// from where a catalogue photograph is taken. An ordinary script (it works when the page is opened by double-click):
// window.Tuba2D.createTuba(el, { labels, light }).
// Every tube comes from tuba-shape.js (the design document's measurements), so nothing here is placed by eye: each
// tube is cut into short stretches, and the stretches are painted from the back of the tuba to the front. That is what
// gets every crossing right, the two tubes that pass each other behind the 1st valve slide included.
//
//   setValves([b1, b2, b3, b4], colour)   which pistons are down, and the note's colour (null = nothing shown)
//   setSlides({ main, v1, v2, v3, v4 })   how far each slide is pulled, 0 to 1 (left out = pushed in)
//   setLight('all' | 'moving')            all = the whole way the air goes for that note; moving = the pressed valves
//   setLabels('off' | 'parts')            the part names (nothing is written on the whole tuba otherwise)
//   setCloseUp(true | false)              the four pistons close up, each with its number; a number is filled in while its piston is down
//   idealHeight(width),  resize(),  settle(),  info()
(function (root) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  // outline, deep shadow, shaded side, the metal itself, its lighter side, light, highlight
  const PAL = {
    brass:  { o: '#6b4a10', d: '#9c6f1c', e: '#c29b3c', m: '#e6c86a', w: '#f0da8e', l: '#f9ecb6', h: '#fffbe9' },
    rose:   { o: '#6e3d22', d: '#98593a', e: '#bf8259', m: '#dca27a', w: '#e8ba98', l: '#f5d5bc', h: '#fff3ea' },
    nickel: { o: '#55585d', d: '#74777d', e: '#9c9fa4', m: '#c8cbcf', w: '#d9dbde', l: '#eceef0', h: '#ffffff' },
    silver: { o: '#5a5e66', d: '#7d828a', e: '#a3a8ae', m: '#dfe3e6', w: '#e9ecee', l: '#f6f8f9', h: '#ffffff' },
  };
  const ROLES = ['o', 'd', 'e', 'm', 'w', 'l', 'h'];
  const SUFFIX = { brass: 'B', rose: 'R', nickel: 'N', silver: 'S' };
  const hex = c => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const toHex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
  // a metal in the note's colour: the same seven shades, built round the colour
  function litPalette(colour, metal) {
    const p = { o: mix(colour, '#000000', 0.62), d: mix(colour, '#000000', 0.42), e: mix(colour, '#000000', 0.24), m: mix(colour, '#ffffff', 0.14),
      w: mix(colour, '#ffffff', 0.36), l: mix(colour, '#ffffff', 0.6), h: mix(colour, '#ffffff', 0.9) };
    if (metal === 'brass' || metal === 'rose') return p;
    const base = PAL[metal], out = {};
    ROLES.forEach(r => out[r] = mix(base[r], p[r], 0.6));   // nickel takes a paler tint
    return out;
  }
  const f = v => (Math.round(v * 10) / 10).toString();
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // The bands of light and shade across a tube: [shade, where its middle sits, half its width, how strong].
  // "Where" is in tube radii and is multiplied by how squarely that side of the tube faces the light, so every band
  // slides across the tube as the tube turns: a bow is lit along its outside at the top and its inside at the bottom.
  const BANDS_THIN = [['e', -0.46, 0.475, 1], ['l', 0.36, 0.35, 1], ['h', 0.44, 0.1, 1]];
  const BANDS_BIG = [['w', 0.26, 0.6, 0.75], ['e', -0.5, 0.44, 0.9], ['d', -0.68, 0.1, 0.75], ['w', -0.88, 0.05, 0.9], ['l', 0.4, 0.3, 1], ['h', 0.47, 0.085, 1]];
  const BANDS_BELL = [['w', 0.26, 0.6, 0.75], ['e', -0.5, 0.44, 0.55], ['d', -0.68, 0.055, 0.4], ['w', -0.88, 0.05, 0.9], ['l', 0.4, 0.3, 1], ['h', 0.47, 0.085, 1]];
  const BIG_R = 13;                                     // from this radius up a tube is wide enough for the fuller set
  const LX = -0.5, LY = -0.86;                          // the light comes from the upper left (screen directions)

  function createTuba(container, options) {
    const T = root.TubaShape;
    if (!T || !container) return null;
    options = options || {};
    let labels = options.labels || 'off', light = options.light === 'moving' ? 'moving' : 'all';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'tuba2d');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.style.cssText = 'display:block;width:100%;height:100%;overflow:visible';
    container.appendChild(svg);

    // ----- the camera: where the front photograph was taken from (1.85 m away, at the height of the valve caps) -----
    // A point lands at [across, down, how much bigger it looks than at the tuba's middle, how near it is], in mm.
    const cam = Object.assign({ yaw: 0, roll: 0 }, T.camera, options.camera || {});
    const RAD = Math.PI / 180, ct = Math.cos(cam.yaw * RAD), st = Math.sin(cam.yaw * RAD), cp = Math.cos(cam.pitch * RAD), sp = Math.sin(cam.pitch * RAD),
      cr = Math.cos(cam.roll * RAD), sr = Math.sin(cam.roll * RAD);
    function proj(p) {
      const X = p[0], Y = p[1] - cam.y0, Z = p[2];
      const x1 = X * ct + Z * st, z1 = -X * st + Z * ct, y2 = Y * cp - z1 * sp, z2 = Y * sp + z1 * cp, q = cam.D / (cam.D - z2);
      return [(x1 * cr - y2 * sr) * q, -(x1 * sr + y2 * cr) * q, q, z2];
    }

    // ----- what can light: key = light group + metal -----
    const keys = {};
    const keyOf = (lit, metal) => { const k = lit + SUFFIX[metal]; if (!keys[k]) keys[k] = { lit, metal }; return k; };

    // ----- drawing: everything is a piece with a depth, painted back to front. A piece may move with a slide or a button. -----
    const pieces = [];
    const add = (z, s, mv) => { if (s) pieces.push({ z, s, mv: mv || null }); };
    const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

    // The near half of a ring of radius r round a tube whose axis runs along dir at c: the screen points from one side of
    // the tube (across = +1) to the other (-1). A band on a ring, or the end of a tube, is drawn along it, so rings on
    // the wide tubes curve the way they do in a photograph (seen from above low down, from below up at the bell).
    function ringFrame(dir) {
      let e1 = [dir[1], -dir[0], 0];
      const l = Math.hypot(e1[0], e1[1]);
      e1 = l < 1e-6 ? [1, 0, 0] : [e1[0] / l, e1[1] / l, 0];
      let e2 = [e1[1] * dir[2], -e1[0] * dir[2], e1[0] * dir[1] - e1[1] * dir[0]];
      if (e2[2] < 0) e2 = e2.map(v => -v);
      return [e1, e2];
    }
    function ringPts(c, frame, r, o1, o2, steps) {
      const out = [], [e1, e2] = frame;
      for (let k = 0; k <= steps; k++) {
        const o = o1 + (o2 - o1) * k / steps, s = Math.sqrt(Math.max(0, 1 - o * o)), q = proj([c[0] + r * (o * e1[0] + s * e2[0]), c[1] + r * (o * e1[1] + s * e2[1]), c[2] + r * (o * e1[2] + s * e2[2])]);
        out.push(f(q[0]) + ' ' + f(q[1]));
      }
      return out;
    }
    const facing = frame => { const a = proj([0, cam.y0, 0]), b = proj([frame[0][0] * 10, cam.y0 + frame[0][1] * 10, frame[0][2] * 10]); const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return ((b[0] - a[0]) * LX + (b[1] - a[1]) * LY) / l; };

    // A tube. Where it runs across the view it is drawn as bands that follow it; where it runs straight at the viewer
    // (an elbow coming forward out of a valve casing) it is drawn as the round end it shows.
    function drawTube(pts, key, o) {
      o = o || {};
      const n = pts.length;
      if (n < 2) return;
      const S = pts.map(p => { const s = proj(p); return [s[0], s[1], p[3] * s[2], s[3], s[2]]; });
      const endOn = [];
      for (let i = 0; i < n - 1; i++) { const real = d3(pts[i], pts[i + 1]) * S[i][4], seen = Math.hypot(S[i + 1][0] - S[i][0], S[i + 1][1] - S[i][1]); endOn.push(real > 0.01 && seen < 0.4 * real); }
      // each point's own direction across the tube, taken from its neighbours on the WHOLE tube, so neighbouring stretches meet exactly
      const N = new Array(n).fill(null);
      for (let i = 0; i < n; i++) { const a = S[Math.max(0, i - 1)], b = S[Math.min(n - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty); if (l > 0.5) N[i] = [-ty / l, tx / l]; }
      for (let i = 1; i < n; i++) if (!N[i]) N[i] = N[i - 1];
      for (let i = n - 2; i >= 0; i--) if (!N[i]) N[i] = N[i + 1];
      if (!N[0]) N.fill([1, 0]);
      const sg = N.map(v => v[0] * LX + v[1] * LY);       // how far that side faces the light (-1 to 1)
      const at = (i, k) => f(S[i][0] + N[i][0] * S[i][2] * k) + ' ' + f(S[i][1] + N[i][1] * S[i][2] * k);
      const depth = (i0, i1) => { let z = 0; for (let i = i0; i <= i1; i++) z += S[i][3]; return z / (i1 - i0 + 1) + (o.z || 0); };

      function stretch(i0, i1) {
        const j1 = i1 < n - 1 && !endOn[i1] ? i1 + 1 : i1, idx = [];          // one point more than its share, so no seam shows
        for (let i = i0; i <= j1; i++) idx.push(i);
        const rev = idx.slice().reverse();
        const edge = k => idx.map(i => at(i, k)).join('L');
        const band = (c, w) => 'M' + idx.map(i => at(i, clamp(c * sg[i] - w, -1, 1))).join('L') + 'L' + rev.map(i => at(i, clamp(c * sg[i] + w, -1, 1))).join('L') + 'Z';
        let r = 0; idx.forEach(i => { r += pts[i][3]; }); r /= idx.length;
        let s = `<path class="f${key}-m" d="M${edge(-1)}L${rev.map(i => at(i, 1)).join('L')}Z"/>`;
        for (const [role, c, w, op] of (o.bands || (r >= BIG_R ? BANDS_BIG : BANDS_THIN)))
          s += `<path class="f${key}-${role}"${op < 1 ? ` opacity="${op}"` : ''} d="${band(c, w)}"/>`;
        s += `<path class="${key}-o ol" d="M${edge(-1)}M${edge(1)}"/>`;
        add(depth(i0, i1), s, o.mv);
      }
      function roundEnd(i0, i1) {
        const idx = []; for (let i = i0; i <= i1; i++) idx.push(i);
        idx.sort((a, b) => S[a][3] - S[b][3]);                                  // far to near
        let s = '';
        for (const i of idx) s += `<circle class="f${key}-o" cx="${f(S[i][0])}" cy="${f(S[i][1])}" r="${f(S[i][2] + 0.8)}"/>`;
        for (const i of idx) s += `<circle class="f${key}-m" cx="${f(S[i][0])}" cy="${f(S[i][1])}" r="${f(S[i][2])}"/>`;
        const k = idx[idx.length - 1], x = S[k][0], y = S[k][1], r = S[k][2];
        s += `<circle class="f${key}-e" opacity=".6" cx="${f(x + 0.2 * r)}" cy="${f(y + 0.3 * r)}" r="${f(0.6 * r)}"/><circle class="f${key}-l" cx="${f(x - 0.24 * r)}" cy="${f(y - 0.3 * r)}" r="${f(0.42 * r)}"/><circle class="f${key}-h" cx="${f(x - 0.3 * r)}" cy="${f(y - 0.38 * r)}" r="${f(0.17 * r)}"/>`;
        add(depth(i0, i1), s, o.mv);
      }
      const way = i => { const a = S[i], b = S[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      let i = 0;
      while (i < n - 1) {
        if (endOn[i]) { let j = i; while (j < n - 1 && endOn[j]) j++; roundEnd(i, j); i = j; continue; }
        let j = i + 1; const z0 = S[i][3], w0 = way(i);
        while (j < n - 1 && !endOn[j] && j - i < 10 && Math.abs(S[j][3] - z0) < 3) { const w = way(j); if (w0[0] * w[0] + w0[1] * w[1] < 0.9) break; j++; }
        stretch(i, j); i = j;
      }
      // a tube whose ends show (a slide's sleeve, a ring): the line across each end
      if (o.capped) for (const e of [0, n - 1]) {
        const a = pts[e], b = pts[e ? e - 1 : 1], l = d3(a, b) || 1, dir = [(a[0] - b[0]) / l, (a[1] - b[1]) / l, (a[2] - b[2]) / l];
        add(S[e][3] + (o.z || 0) + 0.2, `<path class="${key}-o ol" d="M${ringPts(a, ringFrame(dir), a[3], -1, 1, 10).join('L')}"/>`, o.mv);
      }
    }
    // a thin rod (a brace, a lever): an outline and a body, no bands
    function rod(a, b, r, key, z, mv) {
      const A = proj(a), B = proj(b), w = 2 * r * (A[2] + B[2]) / 2, d = `M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`;
      add(z, `<path class="${key}-o" stroke-width="${f(w + 1.6)}" stroke-linecap="round" d="${d}"/><path class="${key}-m" stroke-width="${f(w)}" stroke-linecap="round" d="${d}"/><path class="${key}-l" stroke-width="${f(w * 0.3)}" transform="translate(${f(-w * 0.14)} ${f(-w * 0.2)})" d="${d}"/>`, mv);
    }
    const spot = (c, r, key, z, mv) => { const q = proj(c); add(z, `<circle class="f${key}-m ${key}-o ol" cx="${f(q[0])}" cy="${f(q[1])}" r="${f(r * q[2])}"/><circle class="f${key}-l" cx="${f(q[0] - r * 0.25)}" cy="${f(q[1] - r * 0.3)}" r="${f(r * 0.4)}"/>`, mv); };

    // ----- the tubes -----
    const bySlide = {};                                  // slide id -> how much bigger its parts look (for moving them)
    const same = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 0.2;
    for (const t of T.tubes) {
      if (t.id === 'bell') continue;
      // where this tube carries straight on from another of the same metal, it starts one point back along that one:
      // the two then overlap by a hair and no seam shows between them
      const before = t.inner ? null : T.tubes.find(q => q !== t && !q.inner && q.metal === t.metal && (q.slide || '') === (t.slide || '') && same(q.pts[q.pts.length - 1], t.pts[0]));
      drawTube(before ? [before.pts[before.pts.length - 2], ...t.pts] : t.pts, keyOf(t.lit, t.metal), { mv: t.slide, capped: t.capped, z: t.inner ? -0.8 : 0 });
      if (t.slide && !t.inner) { const q = proj(t.pts[Math.floor(t.pts.length / 2)])[2]; bySlide[t.slide] = bySlide[t.slide] ? (bySlide[t.slide] + q) / 2 : q; }
    }

    // ----- the bell: bands that run up its length and end on the rim, which shows as the near half of a circle seen from below -----
    {
      const t = T.tubes.find(q => q.id === 'bell'), k = keyOf('bell', 'brass');
      const P = t.pts.filter((p, i) => i % 3 === 0 || i === t.pts.length - 1), last = P.length - 1;
      const frame = [[1, 0, 0], [0, 0, 1]], sg = LX;                           // across the bell runs to the right
      const pt = (i, o) => { const p = P[i], q = proj([p[0] + p[3] * o, p[1], p[2] + p[3] * Math.sqrt(Math.max(0, 1 - o * o))]); return f(q[0]) + ' ' + f(q[1]); };
      const up = o => P.map((_, i) => pt(i, o));
      const arc = (i, o1, o2) => ringPts(P[i], frame, P[i][3], o1, o2, Math.max(4, Math.round(Math.abs(o2 - o1) * 16)));
      const band = (o1, o2) => 'M' + up(o1).join('L') + 'L' + arc(last, o1, o2).join('L') + 'L' + up(o2).reverse().join('L') + 'L' + arc(0, o2, o1).join('L') + 'Z';
      let s = `<path class="f${k}-m" d="${band(-1, 1)}"/>`;
      for (const [role, c, w, op] of BANDS_BELL) s += `<path class="f${k}-${role}"${op < 1 ? ` opacity="${op}"` : ''} d="${band(clamp(c * sg - w, -1, 1), clamp(c * sg + w, -1, 1))}"/>`;
      // a second, softer light down the right of the middle and a dark edge at the far left, as a wide polished bell shows
      s += `<path class="f${k}-l" opacity=".45" d="${band(0.52, 0.62)}"/><path class="f${k}-e" opacity=".5" d="${band(-1, -0.92)}"/>`;
      const rim = arc(last, -1, 1).join('L'), q = proj(P[last])[2];
      s += `<path class="${k}-o ol" d="M${up(-1).join('L')}M${up(1).join('L')}"/>`;
      // the rim, rolled over its wire
      s += `<path class="${k}-o" stroke-width="${f(5.4 * q)}" stroke-linecap="round" d="M${rim}"/><path class="${k}-m" stroke-width="${f(3.8 * q)}" stroke-linecap="round" d="M${rim}"/><path class="${k}-h" stroke-width="${f(1.3 * q)}" d="M${arc(last, -0.86, 0.2).join('L')}"/>`;
      let z = 0; P.forEach(p => { z += proj(p)[3]; });
      add(z / P.length, s);
    }

    // ----- rings round the tubes -----
    function drawRing(g, key, o) {
      o = o || {};
      const frame = ringFrame(g.dir), sg = facing(frame), r = g.r + (o.grow || 0);
      const n = Math.max(1, Math.ceil(g.h * Math.abs(g.dir[2]) / 4));          // short lengths where it runs toward the viewer
      for (let k = 0; k < n; k++) {
        const u0 = -g.h / 2 + g.h * k / n, u1 = u0 + g.h / n + (k < n - 1 ? 0.6 : 0);
        const a = g.c.map((v, i) => v + g.dir[i] * u0), b = g.c.map((v, i) => v + g.dir[i] * u1);
        const A = (o1, o2) => ringPts(a, frame, r, o1, o2, Math.max(3, Math.round(Math.abs(o2 - o1) * 9))), B = (o1, o2) => ringPts(b, frame, r, o1, o2, Math.max(3, Math.round(Math.abs(o2 - o1) * 9)));
        const band = (o1, o2) => 'M' + A(o1, o2).join('L') + 'L' + B(o2, o1).join('L') + 'Z';
        let s = `<path class="f${key}-m" d="${band(-1, 1)}"/>`;
        for (const [role, c, w, op] of (g.r >= BIG_R ? BANDS_BIG : BANDS_THIN)) s += `<path class="f${key}-${role}"${op < 1 ? ` opacity="${op}"` : ''} d="${band(clamp(c * sg - w, -1, 1), clamp(c * sg + w, -1, 1))}"/>`;
        s += `<path class="${key}-o ol" d="${k === 0 ? 'M' + A(-1, 1).join('L') : ''}${k === n - 1 ? 'M' + B(-1, 1).join('L') : ''}M${A(-1, -1)[0]}L${B(-1, -1)[0]}M${A(1, 1)[0]}L${B(1, 1)[0]}"/>`;
        add(proj(g.c.map((v, i) => v + g.dir[i] * (u0 + u1) / 2))[3] + 2 + (o.z || 0), s, o.mv);
      }
    }
    for (const g of T.ferrules) {
      const key = keyOf(g.lit, g.metal);
      if (g.kind === 'joint') {
        // where two branches meet: a plain band with a thin raised ring at each edge
        drawRing(g, key, { grow: 0.4 });
        for (const side of [-1, 1]) drawRing({ c: g.c.map((v, i) => v + g.dir[i] * side * (g.h / 2 - 1.6)), dir: g.dir, r: g.r + 1.5, h: 3.2 }, key, { z: 0.3 });
      } else drawRing(g, key);
    }

    // ----- the bow guards: the edge of the thin plate over the outside of a bow shows as a fine line following it -----
    function guard(id, centre, inFrom, keep) {
      const t = T.tubes.find(q => q.id === id), k = keyOf(t.lit, 'brass'), c = proj(centre), out = [];
      let z = -1e9;
      t.pts.forEach((p, i) => {
        if (!keep(p)) return;
        const s = proj(p), a = proj(t.pts[Math.max(0, i - 1)]), b = proj(t.pts[Math.min(t.pts.length - 1, i + 1)]), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        let nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
        if (nx * (s[0] - c[0]) + ny * (s[1] - c[1]) < 0) { nx = -nx; ny = -ny; }      // the side away from the bow's middle
        const o = (p[3] - inFrom) * s[2];
        out.push(f(s[0] + nx * o) + ' ' + f(s[1] + ny * o));
        z = Math.max(z, s[3]);
      });
      if (out.length > 2) add(z + 1.2, `<path class="${k}-d" stroke-width="1.5" opacity=".75" d="M${out.join('L')}"/><path class="${k}-h" stroke-width="0.9" transform="translate(0.5 -0.9)" d="M${out.join('L')}"/>`);
    }
    guard('bottombow', [0, 228, -4], T.extras.bowGuard && T.extras.bowGuard.in || 18, p => p[1] < 214);
    guard('topbow', [-57, 790, -30], 14, p => p[1] > 818 && p[0] < -92 && p[0] > -168);

    // ----- the pistons: casing, caps, stem and finger button -----
    const C = T.casing, pressBy = [];
    for (const v of T.valves) {
      const n = v.n, top = C.top - (n === 4 ? C.v4lower : 0), bTop = C.buttonTop - (n === 4 ? C.v4lower : 0), bBot = bTop - C.buttonThick;
      const kCase = keyOf('case' + n, 'brass'), kCap = keyOf('cap' + n, 'brass'), kBtn = keyOf('btn' + n, 'brass');
      const up = (y0, y1, r) => [[v.x, y0, v.z, r], [v.x, (y0 + y1) / 2, v.z, r], [v.x, y1, v.z, r]];
      drawTube(up(C.capBottom[1], top - 13, C.r), kCase);
      drawTube(up(C.capBottom[0], C.capBottom[1], C.capR), kCap, { capped: true, z: 0.2 });
      drawTube(up(top - 13, top, C.capR), kCap, { capped: true, z: 0.2 });
      // the knurled grip round each cap: fine upright lines, closer together toward the sides, as on anything round
      const knurl = (y0, y1, r, key, mv) => {
        let d = '';
        for (let a = -78; a <= 78; a += 9) { const x = v.x + r * Math.sin(a * RAD), p0 = proj([x, y0, v.z + r * Math.cos(a * RAD)]), p1 = proj([x, y1, v.z + r * Math.cos(a * RAD)]); d += `M${f(p0[0])} ${f(p0[1])}L${f(p1[0])} ${f(p1[1])}`; }
        add(proj([v.x, y0, v.z])[3] + 0.5, `<path class="${key}-d" stroke-width="0.5" opacity=".5" d="${d}"/>`, mv);
      };
      knurl(top - 12, top - 7, C.capR, kCap);
      knurl(C.capBottom[0] + 0.8, C.capBottom[1] - 0.6, C.capR, kCap);
      // the stem and the button go down together; the stem's lower end is always inside the casing
      const mv = 'btn' + n, zq = proj([v.x, bTop, v.z]);
      pressBy[n - 1] = C.stroke * zq[2];
      drawTube(up(top - C.stroke - 4, bBot, C.stemR), kBtn, { mv, z: -0.6, bands: [['e', -0.46, 0.475, 1], ['l', 0.3, 0.3, 1]] });
      const a = proj([v.x - C.buttonR, bTop, v.z]), b = proj([v.x + C.buttonR, bBot, v.z]), w = b[0] - a[0], h = b[1] - a[1], x = a[0], y = a[1];
      let s = `<rect class="f${kBtn}-m ${kBtn}-o ol" x="${f(x + w * 0.3)}" y="${f(y + h)}" width="${f(w * 0.4)}" height="${f(h * 0.42)}" rx="1"/>`;       // the boss under the button
      s += `<path class="f${kBtn}-m ${kBtn}-o ol" d="M${f(x + 1.6)} ${f(y)}Q${f(x + w / 2)} ${f(y - 2.2)} ${f(x + w - 1.6)} ${f(y)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + 1.6)}V${f(y + h - 1.4)}Q${f(x + w)} ${f(y + h)} ${f(x + w - 1.4)} ${f(y + h)}H${f(x + 1.4)}Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - 1.4)}V${f(y + 1.6)}Q${f(x)} ${f(y)} ${f(x + 1.6)} ${f(y)}Z"/>`;
      s += `<rect class="f${kBtn}-e" opacity=".8" x="${f(x + w * 0.62)}" y="${f(y + 0.9)}" width="${f(w * 0.36)}" height="${f(h - 1.8)}" rx="1"/><rect class="f${kBtn}-l" x="${f(x + w * 0.12)}" y="${f(y + 0.9)}" width="${f(w * 0.3)}" height="${f(h - 1.8)}" rx="1"/><rect class="f${kBtn}-h" x="${f(x + w * 0.2)}" y="${f(y + 0.6)}" width="${f(w * 0.12)}" height="${f(h * 0.4)}" rx=".6"/>`;
      let kn = '';
      for (let g = -78; g <= 78; g += 12) { const kx = x + w / 2 + (w / 2) * Math.sin(g * RAD); kn += `M${f(kx)} ${f(y + h * 0.5)}V${f(y + h - 0.9)}`; }
      s += `<path class="${kBtn}-d" stroke-width="0.45" opacity=".45" d="${kn}"/>`;
      add(zq[3] + 0.6, s, mv);
    }
    // the small turned spacers between neighbouring casings
    for (let i = 0; i < T.valves.length - 1; i++) {
      const a = T.valves[i], b = T.valves[i + 1];
      for (const y of [627, 548]) rod([a.x, y, a.z], [b.x, y, b.z], 2.6, keyOf('fixed', 'brass'), proj([(a.x + b.x) / 2, y, Math.min(a.z, b.z)])[3] - 1.5);
    }

    // ----- braces -----
    for (const b of T.braces) {
      const key = keyOf('fixed', 'brass'), z = (proj(b.a)[3] + proj(b.b)[3]) / 2 + 2, mid = [0, 1, 2].map(i => (b.a[i] + b.b[i]) / 2), mv = b.slide;
      const part = (u0, u1, r, dz) => rod([0, 1, 2].map(i => b.a[i] + (b.b[i] - b.a[i]) * u0), [0, 1, 2].map(i => b.a[i] + (b.b[i] - b.a[i]) * u1), r, key, z + (dz || 0), mv);
      part(0, 1, b.r);
      if (b.kind === 'adjustable') {            // a socket on the slide's side, a small screw at mid length, a round flange on the big tube
        part(0, 0.5, b.r + 1.3, 0.1);
        spot(mid, 2.3, keyOf('fixed', 'nickel'), z + 0.3, mv);
        spot(b.b, 7.5, key, z - 0.2, mv);
      } else if (b.kind === 'stub') spot(b.a, 7, key, z - 0.2, mv);
      else if (b.kind === 'post') { part(0.3, 0.7, b.r + 1.4, 0.1); spot(b.a, 4.6, key, z - 0.2, mv); spot(b.b, 4.6, key, z - 0.2, mv); }
      else { spot(b.a, 4.4, key, z - 0.2, mv); spot(b.b, 4.4, key, z - 0.2, mv); }
    }
    for (const c of T.discs || []) spot(c, 5.2, keyOf('fixed', 'brass'), proj(c)[3] + 1);

    // ----- small parts -----
    const X = T.extras || {};
    const loop = (g, key, mv) => { const q = proj([g.x, g.y, g.z]), r = g.r * q[2], w = g.wire * 2 * q[2];
      add(q[3] + 1, `<circle class="${key}-o" cx="${f(q[0])}" cy="${f(q[1])}" r="${f(r - w / 2)}" stroke-width="${f(w + 1.5)}"/><circle class="${key}-m" cx="${f(q[0])}" cy="${f(q[1])}" r="${f(r - w / 2)}" stroke-width="${f(w)}"/><circle class="${key}-h" cx="${f(q[0] - 0.5)}" cy="${f(q[1] - 0.7)}" r="${f(r - w / 2)}" stroke-width="${f(w * 0.3)}" stroke-dasharray="${f(r * 1.7)} ${f(r * 9)}" stroke-dashoffset="${f(-r * 3.2)}"/>`, mv); };
    if (X.pullRing) loop(X.pullRing, keyOf('v2', 'brass'), 'v2');
    for (const g of X.strapRings || []) loop(g, keyOf('fixed', 'brass'));
    if (X.lyre) {                                      // the music lyre's holder: a small box with a thumb screw
      const g = X.lyre, k = keyOf('fixed', 'brass'), a = proj([g.x - g.w / 2, g.y + g.h / 2, g.z]), b = proj([g.x + g.w / 2, g.y - g.h / 2, g.z]);
      add(a[3] + 1, `<rect class="f${k}-m ${k}-o ol" x="${f(a[0])}" y="${f(a[1])}" width="${f(b[0] - a[0])}" height="${f(b[1] - a[1])}" rx="1.6"/><rect class="f${k}-l" x="${f(a[0] + 1.6)}" y="${f(a[1] + 1.6)}" width="${f((b[0] - a[0]) * 0.3)}" height="${f(b[1] - a[1] - 3.2)}" rx="1"/>` +
        `<circle class="f${k}-m ${k}-o ol" cx="${f(b[0] + 4.6)}" cy="${f((a[1] + b[1]) / 2)}" r="4.4"/><circle class="f${k}-h" cx="${f(b[0] + 3.6)}" cy="${f((a[1] + b[1]) / 2 - 1.2)}" r="1.5"/>`);
    }
    if (X.waterKey) {                                  // under the main tuning slide's crook: a lever on a saddle, a cork over the hole
      const g = X.waterKey, kn = keyOf('fixed', 'nickel'), kb = keyOf('fixed', 'brass'), z = proj(g.pivot)[3] + 14;
      rod([g.pivot[0], g.pivot[1] + 7, g.pivot[2]], [g.pivot[0], g.pivot[1] - 1, g.pivot[2]], 3, kb, z - 0.2, 'mts');
      rod(g.cork, g.tip, 1.9, kn, z, 'mts');
      const c = proj(g.cork), t = proj(g.tip);
      add(z + 0.1, `<circle class="${kn}-o ol" cx="${f(c[0])}" cy="${f(c[1])}" r="4.6" style="fill:#b9774a"/><ellipse class="f${kn}-m ${kn}-o ol" cx="${f(t[0])}" cy="${f(t[1])}" rx="6" ry="3.4"/>`, 'mts');
    }

    // ----- the mouthpiece: it points away from the viewer and to the right, so it is drawn as it is seen, one round
    //       slice in front of another from the rim (the far end) to the shank -----
    {
      const m = T.mouthpiece, k = keyOf('mouthpiece', 'silver'), slices = [];
      const ax = proj(m.rim), bx = proj(m.rim.map((v, i) => v + m.into[i] * 20)), ang = Math.atan2(bx[1] - ax[1], bx[0] - ax[0]) / RAD;
      const squash = Math.abs(m.into[2]);                                  // how round each slice looks
      for (let i = 0; i < m.profile.length - 1; i++) {
        const [d0, r0] = m.profile[i], [d1, r1] = m.profile[i + 1], n = Math.max(1, Math.round((d1 - d0) / 1.5));
        for (let j = i ? 1 : 0; j <= n; j++) { const d = d0 + (d1 - d0) * j / n, r = r0 + (r1 - r0) * j / n, q = proj(m.rim.map((v, a) => v + m.into[a] * d)); slices.push([q[0], q[1], r * q[2], q[3], d]); }
      }
      const el = (c, cls, grow) => `<ellipse class="${cls}" cx="${f(c[0])}" cy="${f(c[1])}" rx="${f((c[2] + grow) * squash)}" ry="${f(c[2] + grow)}" transform="rotate(${f(ang)} ${f(c[0])} ${f(c[1])})"/>`;
      // three parts, each in front of the one before: the rim, the bowl of the cup (seen from behind), the shank
      let s = '';
      const part = (d0, d1) => { const list = slices.filter(c => c[4] >= d0 && c[4] <= d1); for (const c of list) s += el(c, `f${k}-o`, 0.9); for (const c of list) s += el(c, `f${k}-m`, 0); return list; };
      part(0, 7);
      const bowl = part(7, 33);
      // light on the upper left of the bowl, shade on its lower right
      const side = (list, kx, ky) => list.map(c => f(c[0] + kx * c[2]) + ' ' + f(c[1] + ky * c[2])).join('L');
      s += `<path class="${k}-e" stroke-width="6" stroke-linecap="round" opacity=".7" d="M${side(bowl, 0.2, 0.6)}"/><path class="${k}-l" stroke-width="6" stroke-linecap="round" d="M${side(bowl, -0.22, -0.5)}"/><path class="${k}-h" stroke-width="2.2" stroke-linecap="round" d="M${side(bowl, -0.26, -0.58)}"/>`;
      const shank = part(33, 999);
      s += `<path class="${k}-h" stroke-width="1.6" stroke-linecap="round" d="M${side(shank, -0.1, -0.42)}"/>`;
      add(slices[slices.length - 1][3] - 2, s);
    }

    pieces.sort((a, b) => a.z - b.z);

    // ----- the page of the drawing -----
    let css = '.tuba2d path,.tuba2d circle,.tuba2d rect,.tuba2d ellipse{fill:none;stroke:none;stroke-linecap:butt;stroke-linejoin:round}' +
      '.tuba2d .ol{stroke-width:1px;vector-effect:non-scaling-stroke}.tuba2d text{font:600 25px system-ui,-apple-system,Arial,sans-serif}' +
      // a piston's number: an open circle while the piston is up, filled in while it is down (as the chart's circles are)
      '.tuba2d .num circle{fill:#fff;stroke:rgba(31,41,55,.6);stroke-width:1.5}.tuba2d .num text{fill:#1f2937;font-size:15px;font-weight:700}' +
      '.tuba2d .num.down circle{fill:#1f2937;stroke:#fff}.tuba2d .num.down text{fill:#fff}';
    Object.keys(keys).forEach(k => ROLES.forEach(r => { css += `.tuba2d .${k}-${r}{stroke:var(--${k}-${r})}.tuba2d .f${k}-${r}{fill:var(--${k}-${r})}`; }));
    svg.innerHTML = `<style>${css}</style><g class="art">${pieces.map(p => p.mv ? `<g data-mv="${p.mv}">${p.s}</g>` : p.s).join('')}</g><g class="tags"></g>`;
    const tags = svg.querySelector('.tags');
    const movers = {};
    svg.querySelectorAll('[data-mv]').forEach(g => (movers[g.dataset.mv] = movers[g.dataset.mv] || []).push(g));

    // ----- light and movement -----
    const order = T.lights;
    const state = {};                                   // light group -> { amt, target, colour, wait }
    Object.keys(keys).forEach(k => { state[keys[k].lit] = state[keys[k].lit] || { amt: 0, target: 0, colour: '#ffffff', wait: 0 }; });
    const painted = {};
    let valves = [false, false, false, false], colour = null, press = [0, 0, 0, 0], vel = [0, 0, 0, 0], raf = 0, last = 0;
    let closeUp = false, zoom = 0, zoomTo = 0, zoomFrom = 0, zoomAt = 0, numbers = [];   // the close-up: how far in the view is (0 the whole tuba, 1 the pistons)
    const slideAt = {}, slideTo = {};
    T.slides.forEach(s => { slideAt[s.id] = 0; slideTo[s.id] = 0; });
    function paint() {
      const st = svg.style;
      Object.keys(keys).forEach(k => {
        const g = keys[k], s = state[g.lit], sig = s.amt < 0.004 ? '0' : s.amt.toFixed(3) + s.colour;
        if (painted[k] === sig) return;
        painted[k] = sig;
        const base = PAL[g.metal];
        if (sig === '0') ROLES.forEach(r => st.setProperty(`--${k}-${r}`, base[r]));
        else { const lit = litPalette(s.colour, g.metal); ROLES.forEach(r => st.setProperty(`--${k}-${r}`, mix(base[r], lit[r], s.amt))); }
      });
      for (let i = 0; i < 4; i++) {
        const p = press[i], sig = p.toFixed(3) + (colour || '');
        if (painted['p' + i] === sig) continue;
        painted['p' + i] = sig;
        (movers['btn' + (i + 1)] || []).forEach(g => { g.setAttribute('transform', `translate(0 ${f(p * pressBy[i])})`); g.style.filter = p > 0.05 && colour ? `drop-shadow(0 0 ${f(5 * p)}px ${colour})` : ''; });
      }
      numbers.forEach((g, i) => { const sig = valves[i] ? 'd' : 'u'; if (painted['n' + i] !== sig) { painted['n' + i] = sig; g.setAttribute('class', valves[i] ? 'num down' : 'num'); } });
      T.slides.forEach(s => {
        const sig = slideAt[s.id].toFixed(3);
        if (painted['s' + s.id] === sig) return;
        painted['s' + s.id] = sig;
        (movers[s.id] || []).forEach(g => g.setAttribute('transform', `translate(0 ${f(slideAt[s.id] * s.out * (bySlide[s.id] || 1))})`));
      });
    }
    function aim() {
      const on = !!colour, all = light === 'all';
      order.forEach((name, i) => {
        const s = state[name]; if (!s) return;
        const v = /^v[1-4]$/.test(name) ? +name[1] : 0;
        const t = !on ? 0 : v ? (valves[v - 1] ? 1 : 0) : (all ? 1 : 0);
        if (t > s.target) s.wait = all ? i * 0.04 : 0;                 // the light runs along the air's path
        s.target = t; if (t) s.colour = colour;
      });
      for (let n = 1; n <= 4; n++) {
        const down = on && valves[n - 1];
        [['btn' + n, down, 0], ['cap' + n, down, 0], ['case' + n, all ? on : down, all ? 0.04 : 0]].forEach(([k, t, wait]) => {
          const s = state[k]; if (!s) return;
          if (t && !s.target) s.wait = wait;
          s.target = t ? 1 : 0; if (t) s.colour = colour;
        });
      }
      if (state.fixed) state.fixed.target = 0;
      if (state.mouthpiece) state.mouthpiece.target = 0;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    }
    function step(now) {
      const dt = Math.min(0.1, (now - last) / 1000); last = now; let busy = false;
      Object.keys(state).forEach(k => {
        const s = state[k];
        if (s.wait > 0 && s.target > s.amt) { s.wait -= dt; busy = true; return; }
        const d = s.target - s.amt;
        if (Math.abs(d) > 0.003) { s.amt += d * (1 - Math.exp(-dt * (d > 0 ? 22 : 12))); busy = true; } else s.amt = s.target;
      });
      for (let i = 0; i < 4; i++) {                     // the pistons: a quick spring, like a real valve (small steps keep it steady)
        const goal = valves[i] ? 1 : 0, k = valves[i] ? 62 : 46, n = Math.ceil(dt / 0.003), h = dt / n;
        for (let j = 0; j < n; j++) { vel[i] += ((goal - press[i]) * k * k - 2 * 0.72 * k * vel[i]) * h; press[i] += vel[i] * h; }
        if (Math.abs(goal - press[i]) > 0.002 || Math.abs(vel[i]) > 0.02) busy = true; else { press[i] = goal; vel[i] = 0; }
      }
      T.slides.forEach(s => {                           // the slides: a hand pulls them, so they move more slowly
        const d = slideTo[s.id] - slideAt[s.id];
        if (Math.abs(d) > 0.002) { slideAt[s.id] += d * (1 - Math.exp(-dt * 9)); busy = true; } else slideAt[s.id] = slideTo[s.id];
      });
      if (zoom !== zoomTo) {                            // the view going in to the pistons, or back out: by the clock, so a
        const u = (now - zoomAt) / 1000 / (ZOOM_TIME * Math.abs(zoomTo - zoomFrom) || 1e-3);   // slow computer still gets there on time
        zoom = u >= 1 ? zoomTo : zoomFrom + (zoomTo - zoomFrom) * Math.max(0, u);
        frame(); busy = busy || zoom !== zoomTo;
      }
      paint();
      raf = busy ? requestAnimationFrame(step) : 0;
    }
    function settle() {
      Object.keys(state).forEach(k => { state[k].amt = state[k].target; state[k].wait = 0; });
      press = valves.map(v => v ? 1 : 0); vel = [0, 0, 0, 0];
      T.slides.forEach(s => { slideAt[s.id] = slideTo[s.id]; });
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (zoom !== zoomTo) { zoom = zoomTo; frame(); }
      paint();
    }

    // ----- labels, and the close-up -----
    // Nothing is written on the whole tuba unless the part names are asked for: numbers on it only clutter the picture.
    // The close-up brings the four pistons up to fill the box and numbers them there. Seen from the front they read
    // 4 3 2 1 from left to right (the 1st is the one nearest the bell), so nobody has to count from the wrong end.
    const VIEW = { off: [-226, -434, 638, 1104], fingers: [-226, -434, 638, 1104], parts: [-440, -434, 1066, 1104] };
    const NUM_UP = 21, NUM_R = 10.5;                    // a number sits this far above its button's top; its circle's radius
    const ZOOM_TIME = 0.4;                              // seconds to go in or out
    const still = () => { try { return root.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
    // What the close-up shows: the pistons from their numbers down past the bottom caps with the tubing beside them,
    // widened or heightened to the box's own shape so that it fills the box.
    function closeBox() {
      let x0 = Infinity, x1 = -Infinity;
      for (const p of T.valves) { const q = proj([p.x, C.buttonTop, p.z]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); }
      const v1 = T.valves[0], top = proj([v1.x, C.buttonTop, v1.z])[1] - NUM_UP - NUM_R - 26, bottom = proj([v1.x, C.bottom, v1.z])[1] + 46;
      const needW = x1 - x0 + 2 * 84, needH = bottom - top;
      const bw = container.clientWidth || 460, bh = container.clientHeight || 796, k = Math.min(bw / needW, bh / needH), w = bw / k, h = bh / k;
      return [(x0 + x1) / 2 - w / 2, (top + bottom) / 2 - h / 2, w, h];
    }
    // The view box for where the view is now. Going in is one steady zoom toward a fixed point (not a slide and a zoom).
    function frame() {
      const a = VIEW[labels] || VIEW.off, e = zoom * zoom * (3 - 2 * zoom);
      let v = a;
      if (e > 0) {
        const b = closeBox(), w = a[2] * Math.pow(b[2] / a[2], e), h = a[3] * Math.pow(b[3] / a[3], e);
        const u = Math.abs(a[2] - b[2]) < 1e-6 ? e : (a[2] - w) / (a[2] - b[2]);      // how far the centre has gone, by how far the width has
        const cx = a[0] + a[2] / 2 + (b[0] + b[2] / 2 - a[0] - a[2] / 2) * u, cy = a[1] + a[3] / 2 + (b[1] + b[3] / 2 - a[1] - a[3] / 2) * u;
        v = [cx - w / 2, cy - h / 2, w, h];
      }
      svg.setAttribute('viewBox', v.map(n => +n.toFixed(2)).join(' '));
      // nearer in, the rest of the tuba must stop at the box's edge (the page may frame the box: class "close-up")
      svg.style.overflow = e > 0 ? 'hidden' : 'visible';
      container.classList.toggle('close-up', e > 0);
      tags.style.opacity = closeUp ? clamp((zoom - 0.5) / 0.4, 0, 1).toFixed(2) : '';       // the numbers come up as the view arrives
    }
    function drawLabels() {
      const v = VIEW[labels] || VIEW.off;
      let s = '';
      if (closeUp || labels === 'fingers') {
        for (const p of T.valves) { const q = proj([p.x, C.buttonTop - (p.n === 4 ? C.v4lower : 0), p.z]), y = proj([p.x, C.buttonTop, p.z])[1] - NUM_UP;
          s += `<g class="num" data-num="${p.n}"><circle cx="${f(q[0])}" cy="${f(y)}" r="${NUM_R}"/><text x="${f(q[0])}" y="${f(y + 5.4)}" text-anchor="middle">${p.n}</text></g>`; }
      } else if (labels === 'parts') {
        const cols = { left: [], right: [] };
        T.labels.forEach(l => { const q = proj(l.at); cols[l.side === 'left' ? 'left' : 'right'].push({ text: l.text, x: q[0], y: q[1] }); });
        for (const side of ['left', 'right']) {
          const list = cols[side].sort((a, b) => a.y - b.y);
          list.forEach((l, i) => {
            const w = l.text.length * 13.4 + 26, yy = i ? Math.max(l.y, list[i - 1]._y + 46) : l.y; l._y = yy;
            const x = side === 'left' ? v[0] + 6 : v[0] + v[2] - 6 - w, ex = side === 'left' ? x + w : x;
            s += `<path d="M${f(ex)} ${f(yy)}L${f(l.x)} ${f(l.y)}" style="stroke:#6b7280;stroke-width:2"/><circle cx="${f(l.x)}" cy="${f(l.y)}" r="4.4" style="fill:#1f2937;stroke:#fff;stroke-width:1.5"/>` +
              `<rect x="${f(x)}" y="${f(yy - 19)}" width="${f(w)}" height="38" rx="11" style="fill:#fff;stroke:#9ca3af;stroke-width:1.8"/><text x="${f(x + w / 2)}" y="${f(yy + 8.6)}" text-anchor="middle" style="fill:#1f2937">${l.text}</text>`;
          });
        }
      }
      tags.innerHTML = s;
      numbers = Array.from(tags.querySelectorAll('.num')).sort((p, q) => p.dataset.num - q.dataset.num);
      numbers.forEach((g, i) => { delete painted['n' + i]; });
      frame();
      paint();
    }

    drawLabels();
    aim(); settle();

    const SLIDE_NAMES = { main: 'mts', mts: 'mts', v1: 'v1', v2: 'v2', v3: 'v3', v4: 'v4' };
    const api = {
      element: svg,
      setValves(v, c) { valves = [0, 1, 2, 3].map(i => !!(v && v[i])); colour = c || null; aim(); },
      setSlides(o) {
        Object.keys(slideTo).forEach(id => { slideTo[id] = 0; });
        Object.keys(o || {}).forEach(k => { if (SLIDE_NAMES[k]) slideTo[SLIDE_NAMES[k]] = clamp(Number(o[k]) || 0, 0, 1); });
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
      },
      setLight(m) { light = m === 'moving' ? 'moving' : 'all'; aim(); },
      setLabels(m) { labels = VIEW[m] ? m : 'off'; drawLabels(); },
      // the pistons close up, with their numbers (the part names wait until the whole tuba is back)
      setCloseUp(on) {
        on = !!on;
        if (on === closeUp) return;
        closeUp = on; zoomTo = on ? 1 : 0; zoomFrom = zoom; zoomAt = performance.now();
        if (still()) zoom = zoomTo;
        drawLabels();
        if (zoom !== zoomTo && !raf) { last = performance.now(); raf = requestAnimationFrame(step); }
      },
      // (the same for every kind of label: the name tags widen the view, they must not shorten the box)
      idealHeight(width) { return width * VIEW.off[3] / VIEW.off[2]; },
      resize() { if (zoom > 0) frame(); },                // the close-up fills the box, whatever its shape
      settle,
      info() { return { valves: valves.slice(), colour, light, labels, closeUp, zoom, lit: Object.keys(state).filter(k => state[k].target > 0), pieces: pieces.length, press: press.slice(), slides: Object.assign({}, slideAt) }; },
    };
    return api;
  }

  root.Tuba2D = { createTuba };
})(window);
