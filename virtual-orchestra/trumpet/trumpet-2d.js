// Virtual Trumpet — the flat drawing (2D).
// The same B♭ trumpet as trumpet-3d.js (a Yamaha student trumpet in its real millimetres: D below is copied from
// there), drawn as one SVG from the leadpipe side and a little from above, the way the product photos show it.
// It does what the 3D trumpet does when a note is played:
//   - a pressed valve goes down (a quick sprung move, a touch of overshoot);
//   - its pearl takes the note's colour and glows a little, the button's knurled rim turns a dark shade of that colour,
//     and the brass valve casing turns a metallic shade of it (the nickel caps stay silver);
//   - on the notes played with 1-3 or 1-2-3 the third valve slide slides out (part way for 1-3, all the way for 1-2-3),
//     showing its nickel inner tubes, and its brass takes the note's colour too.
//
//   const t = Trumpet2D.createTrumpet(container, { labels: 'off' });
//   t.setValves([true, false, true], '#e11d48');
//   t.setSlides({ third: 0.55 });          // after setValves: an out slide takes the note's colour (or pass color)
//   t.setLabels('off' | 'fingers' | 'parts');
//   t.idealHeight(width)                   // the box height that fits the drawing at that width
//
// An ordinary script, not a module, so it also works when the page is opened by double-click (file://).
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Measurements (mm), from trumpet-3d.js. +x = toward the bell, +y = up,
   *  +z = toward the viewer (the player's right, the leadpipe side).
   *  Origin: the 2nd valve's axis, at the height of the leadpipe.
   * ------------------------------------------------------------------ */
  const D = {
    zL: 15.6, zB: -19.5, z1: 13.5, V: 24.4,
    casingTop: 7.9, casingBot: -103.2,
    stroke: 16.5, buttonUnder: 31.9,
    mouthRim: -242.6, recvEnd: -176.5, recvFront: -129.9,
    outerR: 6.7, bowR: 6.35,
    leadFerrule: 72.2, slideFerrule: 158.4, bowStart: 170.8, bowCorner: 25.7, bowFront: 196.5,
    lowerY: -67.4,
    s3: { yU: -53.7, yL: -73.8, x0: 47.2, x1: 147.5, out: 25 },
    s1: { yU: -56.7, yL: -74.9, x0: -36.1, x1: -91.6, out: 12 },
    s2: { yU: -54.0, yL: -75.2 },
    bell: { rimX: 310, rimR: 61.5, bowCx: -135.4, bowR: 39.5, lowY: -79 },
  };
  const { zL, zB, z1, V } = D;

  // Seen from 10° above: a point (x, y, z) lands at (x, -y cos + z sin) in the drawing (its y runs down).
  // Level circles (the tops of the caps and buttons) become ellipses r × r·sin.
  const EL = 10 * Math.PI / 180, CE = Math.cos(EL), SE = Math.sin(EL);
  const py = (y, z = 0) => -y * CE + z * SE;
  const P = (x, y, z = 0) => [x, py(y, z)];
  const BELL_OPEN = 0.15;                     // how far we see into the bell (the rim's ellipse, width ÷ height)

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const f = v => Math.round(v * 100) / 100;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const unit = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const pathD = (pts, close) => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + (close ? 'Z' : '');

  // points of an arc in the (x, y) plane, y up, degrees
  function arcPts(cx, cy, R, a0, a1, step = 4) {
    const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / step)), out = [];
    for (let k = 0; k <= n; k++) { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; out.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    return out;
  }
  // a polyline (in the y-up plane) with its corners rounded
  function rounded(pts, R, step = 4) {
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i], a = unit(sub(p, pts[i - 1])), b = unit(sub(pts[i + 1], p));
      const r = Array.isArray(R) ? R[i - 1] : R, cr = a[0] * b[1] - a[1] * b[0];
      const th = Math.acos(clamp(a[0] * b[0] + a[1] * b[1], -1, 1));
      if (th < 1e-4 || !r) { out.push(p); continue; }
      const t = r * Math.tan(th / 2), s = Math.sign(cr);
      const p0 = [p[0] - a[0] * t, p[1] - a[1] * t], c = [p0[0] - a[1] * s * r, p0[1] + a[0] * s * r];
      const a0 = Math.atan2(p0[1] - c[1], p0[0] - c[0]), n = Math.max(2, Math.ceil(th * 180 / Math.PI / step));
      for (let k = 0; k <= n; k++) { const an = a0 + s * th * k / n; out.push([c[0] + r * Math.cos(an), c[1] + r * Math.sin(an)]); }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  // a smooth curve through points (any number of coordinates)
  function catmull(pts, per = 8) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < per; k++) {
        const t = k / per, t2 = t * t, t3 = t2 * t;
        out.push(p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    out.push(pts[pts.length - 1].slice());
    return out;
  }
  const line = (x0, x1, y, step = 0) => {
    if (!step) return [[x0, y], [x1, y]];
    const n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / step)), out = [];
    for (let k = 0; k <= n; k++) out.push([x0 + (x1 - x0) * k / n, y]);
    return out;
  };
  const proj = (pts, z = 0) => pts.map(p => P(p[0], p[1], z));

  /* ------------------------------------------------------------------ *
   *  The bell's radius, d mm back from the rim (the same table and smoothing as the 3D bell)
   * ------------------------------------------------------------------ */
  const BELL = [[0, 61.5], [4, 57.2], [10, 50.6], [17.7, 43.9], [23.7, 37.7], [29.6, 32.6], [35.6, 28.4], [41.6, 25.3], [53.6, 20.8], [65.5, 17.8], [83.4, 14.9], [101, 13.0], [119, 11.4], [150, 10.2], [190, 9.3], [273, 8.3], [334, 7.6], [445.4, 7.0]];
  const bellR = (() => {
    const n = BELL.length, x = BELL.map(p => p[0]), y = BELL.map(p => Math.log(p[1])), h = [], dl = [], m = [];
    for (let i = 0; i < n - 1; i++) { h[i] = x[i + 1] - x[i]; dl[i] = (y[i + 1] - y[i]) / h[i]; }
    m[0] = dl[0]; m[n - 1] = dl[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = dl[i - 1] * dl[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / dl[i - 1] + (h[i] + 2 * h[i - 1]) / dl[i]);
    const raw = d => {
      if (d <= 0) return y[0]; if (d >= x[n - 1]) return y[n - 1];
      let i = 0; while (d > x[i + 1]) i++;
      const t = (d - x[i]) / h[i], t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * h[i] * m[i + 1];
    };
    const TRIM = [[8, 1], [14, 0.95], [20, 0.865], [26.3, 0.875], [34.5, 0.891], [42.8, 0.915], [51, 0.939], [59.3, 0.966], [67.6, 1]];
    const trim = d => { if (d <= TRIM[0][0] || d >= TRIM[TRIM.length - 1][0]) return 1; let i = 0; while (d > TRIM[i + 1][0]) i++; return TRIM[i][1] + (TRIM[i + 1][1] - TRIM[i][1]) * (d - TRIM[i][0]) / (TRIM[i + 1][0] - TRIM[i][0]); };
    const N = 446, S = new Float64Array(N + 1);
    for (let i = 0; i <= N; i++) S[i] = raw(i) + Math.log(trim(i));
    for (let pass = 0; pass < 2; pass++) {
      const T = S.slice(), g = j => j < 0 ? 2 * T[0] - T[-j] : j > N ? 2 * T[N] - T[2 * N - j] : T[j];
      for (let i = 1; i < N; i++) {
        const sig = clamp(2 + i * 0.06, 2, 10), w = Math.ceil(sig * 2.5); let a = 0, b = 0;
        for (let k = -w; k <= w; k++) { const q = Math.exp(-k * k / (2 * sig * sig)); a += g(i + k) * q; b += q; }
        S[i] = a / b;
      }
    }
    const at = j => S[clamp(j, 0, N)];
    return d => {
      if (d <= 0) return BELL[0][1]; if (d >= N) return Math.exp(S[N]);
      const i = Math.floor(d), t = d - i, p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      return Math.exp(p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0))));
    };
  })();

  /* ------------------------------------------------------------------ *
   *  Colours
   * ------------------------------------------------------------------ */
  // Polished metal, drawn in bands across each tube (fractions of its radius, top = −1, bottom = +1), the way a
  // studio lights it: a thin dark edge, a pale band with a white streak above the middle, a darker band below it
  // (the dark floor reflected), a warm light band near the bottom (the floor's bounce) and the dark lower edge.
  // On upright parts the bands slide sideways instead, so the streak is left of the middle (light from the left).
  const PROFILE = [[-1, 1, 'e'], [-0.9, 0.86, 'm'], [-0.8, 0.12, 'l'], [-0.64, -0.3, 'h'], [0.22, 0.5, 'b'], [0.6, 0.76, 'r']];
  const KEYS = ['o', 'e', 'm', 'l', 'h', 'b', 'r'];
  const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const rgbHex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  const mixRgb = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  function rgbHsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx === mn) return [0, 0, l];
    const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h / 6, s, l];
  }
  function hslRgb(h, s, l) {
    s = clamp(s, 0, 1); l = clamp(l, 0, 1);
    if (!s) return [l * 255, l * 255, l * 255];
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const hue = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [hue(h + 1 / 3) * 255, hue(h) * 255, hue(h - 1 / 3) * 255];
  }
  const pal = o => Object.fromEntries(KEYS.map(k => [k, hexRgb(o[k])]));
  const BRASS = pal({ o: '#5a380b', e: '#a26c1c', m: '#dba84a', l: '#f1ce7f', h: '#fff5da', b: '#b5802a', r: '#f3d896' });
  const NICKEL = pal({ o: '#4f545b', e: '#8f959c', m: '#c6cace', l: '#e4e7ea', h: '#ffffff', b: '#a3a8ae', r: '#eef0f2' });
  const PEARL = hexRgb('#ece7dd');
  // the same seven shades made from any one colour
  function paletteOf([h, s, l]) {
    return {
      o: hslRgb(h, s * 0.9, l * 0.3), e: hslRgb(h, s, l * 0.66), m: hslRgb(h, s, l),
      l: hslRgb(h, s * 0.95, l + (1 - l) * 0.38), h: hslRgb(h, s * 0.55, l + (1 - l) * 0.86),
      b: hslRgb(h, s, l * 0.8), r: hslRgb(h, s * 0.9, l + (1 - l) * 0.5),
    };
  }
  // the note's colour as polished metal (the 3D trumpet's metalOf), and as the button rim's dark shade (its darkOf)
  const metalOf = c => { const [h, s, l] = rgbHsl(c); return paletteOf([h, Math.min(1, s * 1.05), clamp(0.18 + l * 0.78, 0.45, 0.66)]); };
  const darkOf = c => { const [h, s, l] = rgbHsl(c); return paletteOf([h, Math.min(1, s * 1.1 + 0.05), clamp(l * 0.6, 0.16, 0.36)]); };
  const varsOf = (a, b, t) => KEYS.map(k => `--${k}:${rgbHex(t > 0 && b ? mixRgb(a[k], b[k], t) : a[k])}`).join(';');
  const setVars = (el, a, b, t) => { for (const k of KEYS) el.style.setProperty('--' + k, rgbHex(t > 0 && b ? mixRgb(a[k], b[k], t) : a[k])); };

  const CSS = `
.vt2d{display:block;width:100%;height:100%;overflow:visible;${varsOf(BRASS)}}
.vt2d .nk{${varsOf(NICKEL)}}
.vt2d .ke{fill:var(--e)}.vt2d .km{fill:var(--m)}.vt2d .kl{fill:var(--l)}.vt2d .kh{fill:var(--h)}.vt2d .kb{fill:var(--b)}.vt2d .kr{fill:var(--r)}
.vt2d .ko{fill:none;stroke:var(--o);stroke-width:.42;stroke-linejoin:round}
.vt2d .kn{fill:none;stroke:var(--o);stroke-width:.3;stroke-opacity:.55}
.vt2d .lines{fill:none;stroke:var(--o);stroke-width:.32;stroke-opacity:.5}
.vt2d .fingers,.vt2d .tags{display:none}
.vt2d.show-fingers .fingers,.vt2d.show-parts .tags{display:inline}
.vt2d .num circle{fill:#fff;stroke:#1f2937;stroke-width:.75}
.vt2d .num text{font:700 8px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#1f2937;text-anchor:middle}
.vt2d .tag rect{fill:#fff;stroke:rgba(31,41,55,.32);stroke-width:.5}
.vt2d .tag text{font:600 6.4px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#1f2937;text-anchor:middle}
.vt2d .tags line{stroke:#1f2937;stroke-width:.45;stroke-opacity:.7}
.vt2d .tags circle{fill:#1f2937}
`;

  function createTrumpet(container, options = {}) {
    const opt = Object.assign({ labels: 'off' }, options);
    const PFX = 'vt2d' + Math.random().toString(36).slice(2, 7) + '-';
    let uid = 0;
    const id = s => PFX + s + (++uid);

    /* ---- drawing tools ---- */

    // A tube along screen points `sp` (radius: a number, an array, or a function of the point and its index):
    // its outline, and the metal's bands inside it. capA / capB round an end off (an elbow seen from the side).
    function tube(sp, rad, o = {}) {
      const n = sp.length;
      const R = sp.map((p, i) => typeof rad === 'function' ? rad(p, i) : Array.isArray(rad) ? rad[i] : rad);
      const T = sp.map((p, i) => unit(sub(sp[Math.min(n - 1, i + 1)], sp[Math.max(0, i - 1)])));
      const N = T.map(t => [-t[1], t[0]]);
      const side = k => sp.map((p, i) => [p[0] + N[i][0] * k * R[i], p[1] + N[i][1] * k * R[i]]);
      const cap = (i, sg) => {
        const out = [];
        for (let k = 1; k < 12; k++) {
          const th = Math.PI * k / 12, c = Math.cos(th), s = Math.sin(th);
          out.push([sp[i][0] + R[i] * sg * (N[i][0] * c + T[i][0] * s), sp[i][1] + R[i] * sg * (N[i][1] * c + T[i][1] * s)]);
        }
        return out;
      };
      const left = side(1), right = side(-1).reverse();
      const outline = [...left, ...(o.capB ? cap(n - 1, 1) : []), ...right, ...(o.capA ? cap(0, -1) : [])];
      // the bands run a radius past each end, so a band moved sideways never stops short of the end
      const ext = (i, s) => [sp[i][0] + s * T[i][0] * R[i] * 1.3, sp[i][1] + s * T[i][1] * R[i] * 1.3];
      const EP = [ext(0, -1), ...sp, ext(n - 1, 1)], ER = [R[0], ...R, R[n - 1]], EN = [N[0], ...N, N[n - 1]], ET = [T[0], ...T, T[n - 1]];
      const band = (a, b) => {
        const c = (a + b) / 2, w = (b - a) / 2, L = [], Rt = [];
        EP.forEach((p, i) => {
          const sx = 0.6 * c * Math.abs(ET[i][1]), sy = c, r = ER[i];
          L.push([p[0] + (sx + EN[i][0] * w) * r, p[1] + (sy + EN[i][1] * w) * r]);
          Rt.push([p[0] + (sx - EN[i][0] * w) * r, p[1] + (sy - EN[i][1] * w) * r]);
        });
        return [...L, ...Rt.reverse()];
      };
      const cid = id('c');
      let s = `<clipPath id="${cid}"><path d="${pathD(outline, true)}"/></clipPath><g clip-path="url(#${cid})">`;
      for (const [a, b, k] of PROFILE) s += `<path class="k${k}" d="${pathD(band(a, b), true)}"/>`;
      s += '</g>';
      if (o.open) {          // no line across a plain end (it runs on into another part)
        const join = (a, b, linked) => a + (linked ? 'L' + b.slice(1) : b);
        let d = join(pathD([...left, ...(o.capB ? cap(n - 1, 1) : [])]), pathD(right), o.capB);
        if (o.capA) d += 'L' + pathD(cap(0, -1)).slice(1);
        s += `<path class="ko" d="${d}"/>`;
      } else s += `<path class="ko" d="${pathD(outline, true)}"/>`;
      return s;
    }
    // a straight piece along x at height y in plane z
    const tx = (x0, x1, y, z, r, o) => tube(proj(line(x0, x1, y), z), r, o);
    // a ring or sleeve: a short, slightly fatter piece of tube
    const ringX = (xc, w, y, z, r) => tx(xc - w / 2, xc + w / 2, y, z, r);

    // Upright cylinders (casings, caps, buttons, stems): shaded across by a gradient made from the same bands.
    const VSTOPS = (() => {
      const S = 400, key = [];
      for (let i = 0; i <= S; i++) {
        const u = -1 + 2 * i / S; let k = 'e';
        for (const [a, b, kk] of PROFILE) { const c = (a + b) / 2, w = (b - a) / 2; if (u >= 0.6 * c - w && u <= 0.6 * c + w) k = kk; }
        key.push(k);
      }
      const st = [[0, key[0]]];
      for (let i = 1; i <= S; i++) if (key[i] !== key[i - 1]) st.push([i / S, key[i - 1]], [i / S, key[i]]);
      st.push([1, key[S]]);
      return st;
    })();
    // the gradient lives inside the group that sets its colours, so each group's own colours are used
    const vgrad = gid => `<linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0">` +
      VSTOPS.map(([o, k]) => `<stop offset="${f(o)}" style="stop-color:var(--${k})"/>`).join('') + '</linearGradient>';
    const hgrad = gid => `<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">` +
      (() => {
        const S = 400, key = [];
        for (let i = 0; i <= S; i++) { const u = -1 + 2 * i / S; let k = 'e'; for (const [a, b, kk] of PROFILE) if (u >= a && u <= b) k = kk; key.push(k); }
        const st = [[0, key[0]]];
        for (let i = 1; i <= S; i++) if (key[i] !== key[i - 1]) st.push([i / S, key[i - 1]], [i / S, key[i]]);
        st.push([1, key[S]]);
        return st.map(([o, k]) => `<stop offset="${f(o)}" style="stop-color:var(--${k})"/>`).join('');
      })() + '</linearGradient>';
    // an upright cylinder from height y0 to y1: its top and bottom edges are the front halves of ellipses
    const cylD = (xc, y0, y1, r, z = 0, openTop = false) => {
      const yt = py(y1, z), yb = py(y0, z), e = f(r * SE);
      return `M${f(xc - r)} ${f(yt)}A${f(r)} ${e} 0 0 ${openTop ? 1 : 0} ${f(xc + r)} ${f(yt)}L${f(xc + r)} ${f(yb)}A${f(r)} ${e} 0 0 1 ${f(xc - r)} ${f(yb)}Z`;
    };
    const cyl = (grad, xc, y0, y1, r, z = 0, openTop = false) => `<path fill="url(#${grad})" d="${cylD(xc, y0, y1, r, z, openTop)}"/><path class="ko" d="${cylD(xc, y0, y1, r, z, openTop)}"/>`;
    // a rounded shoulder: radius r0 at y0 curving in to r1 at y1, with the back of its top showing
    const shoulderD = (xc, y0, y1, r0, r1) => {
      const yb = py(y0), yt = py(y1);
      return `M${f(xc - r0)} ${f(yb)}A${f(r0)} ${f(r0 * SE)} 0 0 0 ${f(xc + r0)} ${f(yb)}Q${f(xc + r0)} ${f(yt)} ${f(xc + r1)} ${f(yt)}` +
        `A${f(r1)} ${f(r1 * SE)} 0 0 0 ${f(xc - r1)} ${f(yt)}Q${f(xc - r0)} ${f(yt)} ${f(xc - r0)} ${f(yb)}Z`;
    };
    // knurling: fine lines round the front of a band, closer together toward its edges
    const knurl = (xc, y0, y1, r, step = 7.5, z = 0) => {
      let d = '';
      for (let a = -82.5; a <= 82.6; a += step) {
        const t = a * Math.PI / 180, x = xc + r * Math.sin(t), e = r * SE * Math.cos(t);
        d += `M${f(x)} ${f(py(y1, z) + e)}V${f(py(y0, z) + e)}`;
      }
      return `<path class="lines" d="${d}"/>`;
    };
    const ell = (cx, cy, rx, ry, attrs) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" ${attrs}/>`;

    /* ---- the drawing, back to front ---- */
    const B = D.bell;
    let svg = '';
    const defs = `<defs>
      <filter id="${PFX}soft" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="3"/></filter>
      <filter id="${PFX}blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.1"/></filter>
      <filter id="${PFX}glow" x="-80%" y="-300%" width="260%" height="700%"><feGaussianBlur stdDeviation="2.2"/></filter>
      <radialGradient id="${PFX}pearl" cx="0.38" cy="0.3" r="0.75">
        <stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#fff" stop-opacity=".25"/>
        <stop offset=".75" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/>
      </radialGradient>
      <linearGradient id="${PFX}mouth" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#4a2a07"/><stop offset=".3" stop-color="#93601a"/><stop offset=".62" stop-color="#dfae52"/>
        <stop offset=".85" stop-color="#f6d991"/><stop offset="1" stop-color="#fbe8b8"/>
      </linearGradient>
      <radialGradient id="${PFX}throat" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#1c1004" stop-opacity=".95"/><stop offset=".55" stop-color="#3a2208" stop-opacity=".7"/><stop offset="1" stop-color="#3a2208" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${PFX}mouthV" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff3cf" stop-opacity=".55"/><stop offset=".3" stop-color="#fff3cf" stop-opacity="0"/>
        <stop offset=".7" stop-color="#2b1803" stop-opacity="0"/><stop offset="1" stop-color="#2b1803" stop-opacity=".35"/>
      </linearGradient>
      <radialGradient id="${PFX}ball" cx="0.36" cy="0.32" r="0.7">
        <stop offset="0" stop-color="#fff7de"/><stop offset=".45" stop-color="#e7b85a"/><stop offset="1" stop-color="#8c5a14"/>
      </radialGradient>
      <linearGradient id="${PFX}rubber" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4b4b4f"/><stop offset=".3" stop-color="#7a7a80"/><stop offset=".55" stop-color="#232326"/><stop offset="1" stop-color="#0e0e10"/>
      </linearGradient>
      <linearGradient id="${PFX}cork" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8a6034"/><stop offset=".4" stop-color="#c99a62"/><stop offset="1" stop-color="#7a522a"/>
      </linearGradient>
    </defs>`;
    const brassV = id('gv'), brassH = id('gh');   // the brass's own gradients, in the static brass layer
    svg += `<g>${vgrad(brassV)}${hgrad(brassH)}</g>`;

    // the soft shadow on the floor
    svg += ell(36, 118, 255, 3.6, `fill="#3b2a12" opacity=".16" filter="url(#${PFX}soft)"`);

    /* bell: knuckle out of valve 1 (an S-bend), the lower leg, the big bow, the tail and the flare */
    {
      const sb = catmull([[-28, B.lowY, zB + 13], [-36, B.lowY, zB + 10.4], [-45, B.lowY, zB + 2.6], [-53, B.lowY, zB]], 6);
      const head = rounded([[-53, B.lowY], [B.bowCx - B.bowR, B.lowY], [B.bowCx - B.bowR, 0], [B.bowCx + 6, 0]], [B.bowR, B.bowR], 3);
      const pts = [...sb.map(p => P(p[0], p[1], p[2])), ...proj(head.slice(1), zB)], rads = [];
      const mm = [...sb.map(p => [p[0], p[1]]), ...head.slice(1)];
      for (const p of mm) {
        if (p[0] < B.bowCx - 1e-3) { const u = Math.atan2(-(p[0] - B.bowCx), -(p[1] + B.bowR)) / Math.PI; rads.push(6.1 + 1.0 * smooth(0, 1, u)); }
        else rads.push(p[1] < -1 ? 6.1 - 0.35 * smooth(-47, -30, p[0]) : bellR(B.rimX - p[0]));
      }
      // the tail and the flare, finer where it opens fast; the rim's rolled bead adds a little at the very end
      const bead = x => 60.8 + Math.sqrt(Math.max(0, 2.3 * 2.3 - (x - 308.3) ** 2));
      for (let x = B.bowCx + 6; x < 310.6;) {
        const d = B.rimX - x; x = Math.min(310.6, x + clamp(d * 0.04, 0.25, 6));
        pts.push(P(x, 0, zB)); rads.push(Math.max(bellR(Math.max(0, B.rimX - x)), x > 306 ? bead(x) : 0));
      }
      svg += tube(pts, rads, { open: true });
      // the sleeve where the bow tube meets the knuckle from valve 1, with its two rings
      svg += tx(-64, -53, B.lowY, zB, 6.75) + ringX(-62.6, 1.5, B.lowY, zB, 7.15) + ringX(-54.4, 1.5, B.lowY, zB, 7.15);
      // looking a little way into the bell: the inside, darker toward the throat, and the rolled rim
      const cx = 309.2, cy = py(0, zB), rr = 60.8;
      svg += ell(cx, cy, rr * BELL_OPEN, rr, `fill="url(#${PFX}mouth)"`);
      svg += ell(cx, cy, rr * BELL_OPEN, rr, `fill="url(#${PFX}mouthV)"`);
      svg += ell(cx - rr * BELL_OPEN * 0.42, cy + 2, rr * BELL_OPEN * 0.5, rr * 0.34, `fill="url(#${PFX}throat)"`);
      svg += ell(cx, cy, rr * BELL_OPEN, rr, 'fill="none" stroke="var(--b)" stroke-width="4.2"');
      svg += ell(cx, cy, rr * BELL_OPEN, rr, 'fill="none" stroke="var(--m)" stroke-width="3"');
      // the bead catches the light along its top and back
      const a0 = 200 * Math.PI / 180, a1 = 300 * Math.PI / 180, rx = rr * BELL_OPEN;
      svg += `<path d="M${f(cx + rx * Math.cos(a0))} ${f(cy + rr * Math.sin(a0))}A${f(rx)} ${f(rr)} 0 0 1 ${f(cx + rx * Math.cos(a1))} ${f(cy + rr * Math.sin(a1))}" fill="none" stroke="var(--h)" stroke-width="1.3" stroke-linecap="round"/>`;
      const b0 = 25 * Math.PI / 180, b1 = 95 * Math.PI / 180;
      svg += `<path d="M${f(cx + rx * Math.cos(b0))} ${f(cy + rr * Math.sin(b0))}A${f(rx)} ${f(rr)} 0 0 1 ${f(cx + rx * Math.cos(b1))} ${f(cy + rr * Math.sin(b1))}" fill="none" stroke="var(--r)" stroke-width="1" stroke-linecap="round"/>`;
      svg += ell(cx, cy, rx + 1.6, rr + 1.6, 'class="ko"') + ell(cx, cy, rx - 1.6, rr - 1.6, 'class="ko" style="stroke-opacity:.7"');
    }

    /* the crossover knuckles behind the valves, and the stays between the casings */
    for (const [xa, y] of [[-V, -64], [0, -72]]) svg += tx(xa + 5, xa + V - 5, y, -2.2, 4.3) + ringX(xa + V / 2 - 0.35, 2.2, y, -2.2, 4.9);
    for (const xa of [-V, 0]) for (const y of [-34.5, -91]) {
      const pts = line(xa + 7, xa + V - 7, y, 0.5);
      svg += tube(proj(pts), pts.map(p => 3.85 + 0.6 * Math.exp(-(((p[0] - (xa + 12.2)) / 2.2) ** 2))));
    }

    /* 3rd valve slide: the stubs on the casing and the nickel inner tubes stay; the rest slides out */
    const S3 = D.s3, rb3 = (S3.yU - S3.yL) / 2, yT3 = S3.yU + 6.6;
    for (const y of [S3.yU, S3.yL]) svg += tx(V + 4, S3.x0, y, 0, 6.0) + ringX(V + 11.6, 1.5, y, 0, 6.5);
    svg += '<g class="nk">';
    for (const y of [S3.yU, S3.yL]) svg += tx(S3.x0 - 1, S3.x0 + 62, y, 0, 5.7);
    // the little stop screw under the lower leg
    {
      const yb = S3.yL - 6.2 - 4.4, g = id('g');
      svg += vgrad(g) + `<path fill="url(#${g})" d="${cylD(96.7, yb + 3.6, S3.yL - 4.5, 1.5, 3.5)}"/>` + cyl(g, 96.7, yb, yb + 3.6, 3.45, 3.5) + knurl(96.7, yb + 0.2, yb + 3.4, 3.45, 15, 3.5);
    }
    svg += '</g>';
    let slide3 = '<g class="slide3">';
    {
      const g3 = id('s3h');
      slide3 += hgrad(g3);
      // the water key on the slide's bow (its brass nipple and posts take the slide's colour)
      slide3 += waterKey(0, [155.7, -77.9], [0.5, -0.866], [[156.6, -82.6], [162.2, -83.4], [167.6, -77.5], [170.6, -68.5], [171.2, -59], [170.2, -51.5], [168.8, -47]], [170.4, -68.0], [165.2, -66.6]);
      for (const y of [S3.yU, S3.yL]) {
        slide3 += tx(S3.x0, S3.x1 - 2.6, y, 0, 6.3) + ringX(S3.x0 + 0.9, 1.8, y, 0, 7.15);
      }
      slide3 += tube(proj(rounded([[S3.x1 - 1, S3.yU], [S3.x1 + rb3, S3.yU], [S3.x1 + rb3, S3.yL], [S3.x1 - 1, S3.yL]], rb3, 3)), 6.1);
      slide3 += tx(S3.x1 - 3.4, S3.x1 + 0.8, S3.yU, 0, 6.6) + tx(S3.x1 - 3.4, S3.x1 + 0.8, S3.yL, 0, 6.6);
      // the finger ring on its bar, the clamp on the slide, its thumb screw, the rubber tip
      slide3 += '<g class="nk">';
      const bar0 = 75.3, bar1 = 127.3, yb = py(yT3 + 2.5), gB = id('g');
      slide3 += hgrad(gB) + `<rect x="${f(bar0)}" y="${f(yb - 1.15)}" width="${f(bar1 - bar0)}" height="2.3" rx=".7" fill="url(#${gB})"/><rect class="ko" x="${f(bar0)}" y="${f(yb - 1.15)}" width="${f(bar1 - bar0)}" height="2.3" rx=".7"/>`;
      const rcx = 73.3, rcy = py(yT3 + 15.1), gR = id('g');
      slide3 += `<radialGradient id="${gR}" cx="0.5" cy="0.5" r="0.5"><stop offset=".86" style="stop-color:var(--e)"/><stop offset=".9" style="stop-color:var(--h)"/><stop offset=".95" style="stop-color:var(--m)"/><stop offset="1" style="stop-color:var(--e)"/></radialGradient>`;
      slide3 += `<path fill-rule="evenodd" fill="url(#${gR})" d="M${f(rcx - 11.4)} ${f(rcy)}a11.4 11.4 0 1 0 22.8 0a11.4 11.4 0 1 0 -22.8 0ZM${f(rcx - 10.2)} ${f(rcy)}a10.2 10.2 0 1 1 20.4 0a10.2 10.2 0 1 1 -20.4 0Z"/>`;
      // the inside of the band, seen a little from above along its bottom
      slide3 += `<path d="M${f(rcx - 10.2)} ${f(rcy)}A10.2 10.2 0 0 0 ${f(rcx + 10.2)} ${f(rcy)}A10.2 9.1 0 0 1 ${f(rcx - 10.2)} ${f(rcy)}Z" style="fill:var(--b)" opacity=".75"/>`;
      slide3 += ell(rcx, rcy, 11.4, 11.4, 'class="ko"') + ell(rcx, rcy, 10.2, 10.2, 'class="ko"');
      slide3 += `<rect x="${f(124.6)}" y="${f(yb - 3.1)}" width="5.2" height="6.2" rx="2.6" fill="url(#${PFX}rubber)"/><rect x="122.6" y="${f(yb - 3.1)}" width="3.6" height="6.2" rx="1" fill="url(#${PFX}rubber)"/>`;
      const sy = yT3 + 8.1, gS = id('g');
      slide3 += vgrad(gS) + cyl(gS, 109, sy, sy + 3.2, 1.3) + cyl(gS, 109, sy + 3.2, sy + 5.2, 3.3) + knurl(109, sy + 3.3, sy + 5.1, 3.3, 15) + ell(109, py(sy + 5.2), 3.3, 3.3 * SE, 'class="kl"');
      slide3 += '</g>';
      // the clamp block (brass: it takes the slide's colour)
      slide3 += `<rect x="104.3" y="${f(py(yT3 + 8.2))}" width="9.4" height="9.2" rx="1.1" fill="url(#${g3})"/><rect class="ko" x="104.3" y="${f(py(yT3 + 8.2))}" width="9.4" height="9.2" rx="1.1"/>`;
    }
    slide3 += '</g>';
    svg += slide3;

    /* the valves: brass casings (each its own colour group), nickel caps, the stems, the buttons */
    const valveX = [-V, 0, V];
    valveX.forEach((xc, i) => {
      const g = id('cv');
      svg += `<g class="casing" data-i="${i}">${vgrad(g)}` +
        cyl(g, xc, D.casingBot, -27.0, 9.25) + cyl(g, xc, -27.0, D.casingTop, 10.1) + cyl(g, xc, -26.6, -25.2, 10.4) + '</g>';
    });
    // the leadpipe's soft shadow across the casings, just under it
    {
      const cid = id('c');
      svg += `<clipPath id="${cid}">${valveX.map(xc => `<rect x="${f(xc - 10.4)}" y="${f(py(D.casingTop))}" width="20.8" height="${f(py(D.casingBot) - py(D.casingTop))}"/>`).join('')}</clipPath>`;
      svg += `<g clip-path="url(#${cid})" opacity=".42" filter="url(#${PFX}blur)"><path d="M-40 ${f(py(0, zL) + 7.6)}H40" stroke="#3d2405" stroke-width="5.5"/>` +
        `<path d="${pathD(proj(rounded([[-28.6, D.s1.yU], [-31.7, D.s1.yU]], 0), z1).map(p => [p[0] + 2, p[1] + 2.5]))}" stroke="#3d2405" stroke-width="11" stroke-linecap="round"/></g>`;
    }
    svg += '<g class="nk">';
    const t0 = D.casingTop, b0 = D.casingBot, gc = id('g');
    svg += vgrad(gc);
    valveX.forEach(xc => {
      // top cap: collar, the knurled band (its widest part), a rounded shoulder; on top a black felt ring
      svg += cyl(gc, xc, t0 - 0.2, t0 + 1.4, 10.75) + cyl(gc, xc, t0 + 1.4, t0 + 4.6, 11.5) + knurl(xc, t0 + 1.5, t0 + 4.5, 11.5);
      svg += `<path fill="url(#${gc})" d="${shoulderD(xc, t0 + 4.6, t0 + 6.6, 11.5, 9.9)}"/><path class="ko" d="${shoulderD(xc, t0 + 4.6, t0 + 6.6, 11.5, 9.9)}"/>`;
      svg += ell(xc, py(t0 + 6.6), 9.9, 9.9 * SE, 'class="kl"') + ell(xc, py(t0 + 6.85), 8.9, 8.9 * SE, 'fill="#211d1a"') + ell(xc, py(t0 + 6.85), 3.2, 3.2 * SE, 'fill="#080706"');
      // bottom cap: band, knurled rim, a slightly domed face
      svg += cyl(gc, xc, b0 - 3.4, b0 + 0.2, 9.9);
      const yk = py(b0 - 7), yb = py(b0 - 8.0);
      svg += `<path fill="url(#${gc})" d="M${f(xc - 10.3)} ${f(py(b0 - 3.4))}A10.3 ${f(10.3 * SE)} 0 0 0 ${f(xc + 10.3)} ${f(py(b0 - 3.4))}L${f(xc + 10.3)} ${f(yk)}Q${f(xc + 10.3)} ${f(yb)} ${f(xc + 9.4)} ${f(yb)}A9.4 ${f(9.4 * SE + 0.6)} 0 0 1 ${f(xc - 9.4)} ${f(yb)}Q${f(xc - 10.3)} ${f(yb)} ${f(xc - 10.3)} ${f(yk)}Z"/>`;
      svg += `<path class="ko" d="M${f(xc - 10.3)} ${f(py(b0 - 3.4))}A10.3 ${f(10.3 * SE)} 0 0 0 ${f(xc + 10.3)} ${f(py(b0 - 3.4))}L${f(xc + 10.3)} ${f(yk)}Q${f(xc + 10.3)} ${f(yb)} ${f(xc + 9.4)} ${f(yb)}A9.4 ${f(9.4 * SE + 0.6)} 0 0 1 ${f(xc - 9.4)} ${f(yb)}Q${f(xc - 10.3)} ${f(yb)} ${f(xc - 10.3)} ${f(yk)}Z"/>`;
      svg += knurl(xc, b0 - 6.9, b0 - 3.5, 10.3) + `<path class="ko" d="M${f(xc - 10.3)} ${f(yk)}A10.3 ${f(10.3 * SE)} 0 0 0 ${f(xc + 10.3)} ${f(yk)}"/>`;
    });
    // the stems (satin nickel): from the felt up to each button; they shorten as a button goes down
    valveX.forEach((xc, i) => { svg += `<g class="stem" data-i="${i}"><path class="stemFill" fill="url(#${gc})"/><path class="ko stemLine"/></g>`; });
    svg += '</g>';

    // the buttons, each in its own moving group: a glow (when lit), the knurled rim, the pearl
    const u = D.buttonUnder, ub = u - 0.9;
    valveX.forEach((xc, i) => {
      const g = id('bv');
      svg += `<g class="button nk" data-i="${i}">${vgrad(g)}`;
      svg += ell(xc, py(u + 3.8), 13.5, 6.5, `style="fill:var(--p);opacity:var(--g)" filter="url(#${PFX}glow)"`);
      svg += cyl(g, xc, ub, ub + 0.95, 7.25) + cyl(g, xc, ub + 0.9, u + 2.6, 8.15) + knurl(xc, ub + 1.0, u + 2.5, 8.15, 9);
      svg += `<path fill="url(#${g})" d="${shoulderD(xc, u + 2.6, u + 3.6, 8.15, 7.15)}"/><path class="ko" d="${shoulderD(xc, u + 2.6, u + 3.6, 8.15, 7.15)}"/>`;
      svg += ell(xc, py(u + 3.6), 7.15, 7.15 * SE, 'class="kl"');
      const yb = py(u + 3.55), e = 6.6 * SE, top = e + 1.0 * CE;
      const dome = `M${f(xc - 6.6)} ${f(yb)}A6.6 ${f(e)} 0 0 0 ${f(xc + 6.6)} ${f(yb)}A6.6 ${f(top)} 0 0 0 ${f(xc - 6.6)} ${f(yb)}Z`;
      svg += `<path d="${dome}" style="fill:var(--p)"/><path d="${dome}" fill="url(#${PFX}pearl)"/><path d="${dome}" fill="none" stroke="rgba(60,50,40,.45)" stroke-width=".35"/>`;
      // the finger number, for the Fingers labels
      svg += `<g class="fingers num"><circle cx="${f(xc)}" cy="${f(py(u + 4.5) - 13)}" r="5.6"/><text x="${f(xc)}" y="${f(py(u + 4.5) - 10.2)}">${i + 1}</text></g>`;
      svg += '</g>';
    });

    /* 2nd valve slide: a short crook pointing out toward you from the middle casing */
    {
      const S = D.s2, a = 40 * Math.PI / 180, ux = -Math.sin(a), uz = Math.cos(a);
      const at = (s, y) => P(2.8 + ux * (s - 8), y, 9.35 + uz * (s - 8));
      const rb = (S.yU - S.yL) / 2, ym = (S.yU + S.yL) / 2;
      for (const y of [S.yU, S.yL]) svg += tube([at(5, y), at(16, y)], 6.4, { capA: true });
      const bow = rounded([[26.5, S.yU], [28 + rb, S.yU], [28 + rb, S.yL], [26.5, S.yL]], rb, 3).map(p => at(p[0], p[1]));
      svg += tube(bow, D.bowR);
      for (const y of [S.yU, S.yL]) svg += tube([at(15.6, y), at(27.2, y)], 6.8) + tube([at(20.6, y), at(21.8, y)], 7.3);
      // the pull knob, in the middle of the C
      const tip = [2.8 + ux * (28 + rb - 8), 9.35 + uz * (28 + rb - 8)], wv = [Math.cos(a), Math.sin(a)];
      const k0 = P(tip[0] + wv[0] * 5.55, ym, tip[1] + wv[1] * 5.55), k1 = P(tip[0] + wv[0] * 10.7, ym, tip[1] + wv[1] * 10.7);
      svg += tube([k0, k1], 1.7) + `<circle cx="${f(k1[0])}" cy="${f(k1[1])}" r="2.6" fill="url(#${PFX}ball)" stroke="var(--o)" stroke-width=".35"/>`;
    }

    /* 1st valve slide (it can slide too, toward the mouthpiece) with the thumb saddle on it */
    const S1 = D.s1, rb1 = (S1.yU - S1.yL) / 2;
    for (const y of [S1.yU, S1.yL]) {
      const xc = y === S1.yU ? -V - 7.3 : -V - 2.1;
      svg += tx(xc, S1.x0 - 1.5, y, z1, 6.0, { capA: true });
    }
    svg += '<g class="nk">' + tx(S1.x0 - 40, S1.x0 - 0.5, S1.yU, z1, 5.7) + tx(S1.x0 - 40, S1.x0 - 0.5, S1.yL, z1, 5.7) + '</g>';
    let slide1 = '<g class="slide1">';
    slide1 += tube(proj(rounded([[S1.x1 + 1, S1.yU], [S1.x1 - rb1, S1.yU], [S1.x1 - rb1, S1.yL], [S1.x1 + 1, S1.yL]], rb1, 3), z1), 6.1);
    for (const y of [S1.yU, S1.yL]) slide1 += tx(S1.x1 + 2.6, S1.x0, y, z1, 6.3) + ringX(S1.x0 - 0.35, 1.8, y, z1, 7.15) + tx(S1.x1 - 1, S1.x1 + 3.2, y, z1, 6.6);
    {
      const yT = S1.yU + 6.6, cx = -50.2, w = 11.0;
      const U = catmull([[cx - w - 1.7, yT + 27.5], [cx - w - 0.9, yT + 25], [cx - w - 0.3, yT + 22], [cx - w, yT + 18], [cx - w, yT + 12], [cx - w * 0.9, yT + 7.2], [cx - w * 0.66, yT + 3.6], [cx - w * 0.34, yT + 1.75], [cx, yT + 1.2], [cx + w * 0.34, yT + 1.75], [cx + w * 0.66, yT + 3.6], [cx + w * 0.9, yT + 7.2], [cx + w, yT + 12], [cx + w, yT + 18], [cx + w + 0.3, yT + 22], [cx + w + 0.9, yT + 25], [cx + w + 1.7, yT + 27.5]], 6);
      const g = id('g');
      slide1 += `<g class="nk">${hgrad(g)}` + tube(proj(U, z1), 1.15) + `<rect x="${f(cx - 4)}" y="${f(py(yT + 0.9, z1))}" width="8" height="1.7" rx=".5" fill="url(#${g})"/><rect class="ko" x="${f(cx - 4)}" y="${f(py(yT + 0.9, z1))}" width="8" height="1.7" rx=".5"/></g>`;
    }
    slide1 += '</g>';
    svg += slide1;

    /* leadpipe, main tuning slide and its lower leg into the 3rd valve (all on the leadpipe's side) */
    {
      const yl = 0, r0 = D.recvEnd;
      // mouthpiece (silver plate): its outline, read off the 3D lathe
      const mp = [[-0.3, 10.4]];
      for (let a = 180; a >= 90; a -= 10) mp.push([2.1 + 2.1 * Math.cos(a * Math.PI / 180), 10.5 + 2.1 * Math.sin(a * Math.PI / 180)]);
      mp.push([8.0, 12.6]);
      for (let a = 90; a >= 0; a -= 15) mp.push([8.0 + 1.1 * Math.cos(a * Math.PI / 180), 11.5 + 1.1 * Math.sin(a * Math.PI / 180)]);
      mp.push([9.3, 11.1], [10.0, 11.1], [10.3, 10.9], [11.4, 10.75], [12.6, 10.4], [13.9, 9.85], [15.2, 9.15], [16.6, 8.35], [18.0, 7.55], [19.4, 6.85], [20.8, 6.3], [22.0, 5.95], [22.6, 5.85]);
      mp.push([22.9, 5.95], [23.7, 5.95], [24.0, 4.5], [28.2, 4.5], [28.5, 5.2], [29.3, 5.2], [29.6, 4.75]);
      for (let a = 180; a >= 0; a -= 20) mp.push([32 + 1.9 * Math.cos(a * Math.PI / 180), 4.6 + 1.9 * Math.sin(a * Math.PI / 180) * 0.75]);
      mp.push([34.4, 4.75], [34.7, 5.2], [35.5, 5.2], [35.8, 4.5], [39.4, 4.5], [40.3, 5.8], [41, 5.85], [66, 5.35], [70, 5.3]);
      for (const q of mp) q[0] = q[0] <= 24 ? q[0] * 0.9 : q[0] <= 39.4 ? q[0] - 2.4 : q[0];
      svg += `<g class="nk silver">` + tube(mp.map(q => P(D.mouthRim + q[0], yl, zL)), mp.map(q => q[1])) + '</g>';
      // receiver: a rounded lip, a bead, then the plain sleeve
      const rc = [];
      for (let k = 0; k <= 14; k++) { const a = (168 - 156 * k / 14) * Math.PI / 180; rc.push([5.2 + 5.3 * Math.cos(a), 6.25 + (5.2 + 5.3 * Math.sin(a) - 6.25) * 0.2]); }
      rc.unshift([0, 6.2]);
      rc.push([10.6, 6.5], [10.9, 6.95], [12.3, 6.95], [12.6, 6.4], [D.recvFront - r0 - 0.5, 6.4], [D.recvFront - r0, 5.9]);
      svg += tube(rc.map(q => P(r0 + q[0], yl, zL)), rc.map(q => q[1]));
      // the leadpipe, growing toward the valves; its ferrule; the outer slide tube
      const lp = line(D.recvFront, D.leadFerrule + 1, yl, 20);
      svg += tube(proj(lp, zL), lp.map(p => 5.25 + 0.95 * (p[0] - D.recvFront) / (D.leadFerrule - D.recvFront)), { open: true });
      svg += tx(D.leadFerrule + 1, D.slideFerrule + 0.3, yl, zL, D.outerR) + tx(D.leadFerrule, D.leadFerrule + 2.6, yl, zL, D.outerR + 0.35);
      // the main tuning slide: the bow, then the two sleeves with their rings on top of it
      svg += tube(proj(rounded([[D.bowStart - 3, 0], [D.bowFront, 0], [D.bowFront, D.lowerY], [D.bowStart - 3, D.lowerY]], D.bowCorner, 3), zL), D.bowR);
      // the lower leg, its ring, and the elbow that turns into the 3rd valve casing (seen from the side: a rounded end)
      svg += tx(27, 38.4, D.lowerY, zL, 6.1, { capA: true }) + tx(38, D.slideFerrule + 0.3, D.lowerY, zL, D.outerR - 0.2) + tx(36.0, 38.4, D.lowerY, zL, 6.8);
      for (const y of [0, D.lowerY]) {
        svg += tx(D.slideFerrule, D.bowStart + 0.6, y, zL, D.outerR + 0.45) + ringX(D.slideFerrule + 1.2, 1.6, y, zL, D.outerR + 0.95) + ringX(D.bowStart - 0.6, 1.6, y, zL, D.outerR + 0.95);
      }
      // the pinky hook on the leadpipe
      const y0 = 6.1, H = catmull([[71, y0 + 0.6], [62, y0 + 0.6], [53.5, y0 + 0.9], [48.4, y0 + 3.2], [45.6, y0 + 8.6], [45.2, y0 + 14.6], [47.2, y0 + 19.3], [51.6, y0 + 22.0], [57.5, y0 + 22.8]], 8);
      let L = 0; const sL = H.map((p, i) => (L += i ? Math.hypot(p[0] - H[i - 1][0], p[1] - H[i - 1][1]) : 0));
      svg += tube(proj(H, zL), H.map((p, i) => { const s = sL[i]; return (1.5 - 0.2 * s / L) * (0.6 + 0.4 * smooth(7, 17, s)) * (0.4 + 0.6 * Math.sqrt(smooth(0, 1.2, L - s))) + 0.05; }), { capB: true });
      // water key on the main tuning slide's bow
      svg += waterKey(zL, [184.2, -70.8], [0.418, -0.908], [[185.0, -75.6], [190.4, -76.6], [196.6, -70.6], [202.4, -61.0], [207.6, -50], [210.6, -41], [211.9, -34.6]], [201.6, -62.2], [197.6, -59.0]);
    }

    // A water key: the brass nipple on the bow, the cork in its nickel cup, the lever along the bow, its posts and screw
    function waterKey(z, base, n, lever, pivot, postFrom) {
      const nn = unit(n), at = (k) => [base[0] + nn[0] * k, base[1] + nn[1] * k];
      let s = tube(proj([at(-3), at(2.4)], z), 3.0);
      s += tube(proj([at(2.2), at(4.4)], z), 4.0).replace(/class="k[embhlr]"/g, `fill="url(#${PFX}cork)"`).replace(/class="ko"/, 'class="ko" style="stroke:#4a2f12"');
      const Lp = catmull(lever, 8), pv = pivot, pf = postFrom;
      let ip = 0; for (let i = 1; i < Lp.length; i++) if ((Lp[i][0] - pv[0]) ** 2 + (Lp[i][1] - pv[1]) ** 2 < (Lp[ip][0] - pv[0]) ** 2 + (Lp[ip][1] - pv[1]) ** 2) ip = i;
      let L = 0; const sL = Lp.map((p, i) => (L += i ? Math.hypot(p[0] - Lp[i - 1][0], p[1] - Lp[i - 1][1]) : 0));
      const tp = sL[ip] / L;
      const postEnd = [pv[0] + (pv[0] - pf[0]) * 0.18, pv[1] + (pv[1] - pf[1]) * 0.18];
      s += tube(proj([pf, postEnd], z), 1.5);
      s += '<g class="nk">' + tube(proj([at(4.0), at(6.2)], z), 4.9, { capB: true });
      s += tube(proj(Lp, z), Lp.map((p, i) => (1.05 + 1.25 * Math.exp(-(((sL[i] / L - tp) / 0.1) ** 2))) * Math.sqrt(smooth(0, 1.5, sL[i]) * smooth(0, 1.5, L - sL[i])) + 0.25));
      const sc = P(pv[0], pv[1], z);
      s += `<circle cx="${f(sc[0])}" cy="${f(sc[1])}" r="2" style="fill:var(--l);stroke:var(--o);stroke-width:.35"/><path d="M${f(sc[0] - 1.2)} ${f(sc[1] + 0.5)}L${f(sc[0] + 1.2)} ${f(sc[1] - 0.5)}" style="stroke:var(--o);stroke-width:.4"/>`;
      return s + '</g>';
    }

    /* ---- name tags (Parts) ---- */
    const TAGS = [
      // text, anchor (x, y, z in mm), row (top / bottom), the tag's centre x, what it rides on
      ['Mouthpiece', [-232, 11, zL], 't', -221],
      ['Mouthpiece receiver', [-160, 6.6, zL], 't', -150],
      ['Leadpipe', [-80, 5.8, zL], 't', -86],
      ['1st valve', [-V, u + 4.6, 0], 't', -44, 0],
      ['2nd valve', [0, u + 4.6, 0], 't', 0, 1],
      ['3rd valve', [V, u + 4.6, 0], 't', 44, 2],
      ['Finger hook (pinky)', [46.2, 20, zL], 't', 104],
      ['Main tuning slide', [186, 5.5, zL], 't', 186],
      ['Bell', [268, 22, zB], 't', 268],
      ['1st valve slide', [-96, -70, z1], 'b', -182, 's1'],
      ['1st slide thumb saddle', [-61.2, -30, z1], 'b', -106, 's1'],
      ['Valve caps', [-V, -110.4, 0], 'b', -40],
      ['2nd valve slide', [-15, -73, 30], 'b', 15],
      ['Valve casings', [V, -92, 0], 'b', 72],
      ['3rd slide ring', [73.3, -42.4, 0], 'b', 130, 's3'],
      ['3rd valve slide', [152, -82.3, 0], 'b', 194, 's3'],
      ['Water key', [196, -74, zL], 'b', 254],
    ];
    const TOP_Y = -84, BOT_Y = 131, TH = 10.4;
    const tagEls = [];
    let tags = '<g class="tags">';
    for (const [text, a, row, tx0, ride] of TAGS) {
      const w = text.length * 3.45 + 8, ty = row === 't' ? TOP_Y : BOT_Y, p = P(a[0], a[1], a[2]);
      const ey = row === 't' ? ty + TH / 2 : ty - TH / 2;
      tags += `<line data-tag="${tagEls.length}" x1="${f(tx0)}" y1="${f(ey)}" x2="${f(p[0])}" y2="${f(p[1])}"/><circle data-tag="${tagEls.length}" cx="${f(p[0])}" cy="${f(p[1])}" r="1.25"/>`;
      tags += `<g class="tag"><rect x="${f(tx0 - w / 2)}" y="${f(ty - TH / 2)}" width="${f(w)}" height="${TH}" rx="2.6"/><text x="${f(tx0)}" y="${f(ty + 2.3)}">${text}</text></g>`;
      tagEls.push({ ride, p });
    }
    tags += '</g>';

    const VB = { off: [-248, -71, 572, 193], fingers: [-248, -71, 572, 193], parts: [-248, -92, 572, 238] };
    const root = document.createElement('div');
    root.className = 'vt2d-root';
    root.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center';
    root.innerHTML = `<svg class="vt2d" xmlns="http://www.w3.org/2000/svg" viewBox="${VB.off.join(' ')}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><style>${CSS}</style>${defs}${svg}${tags}</svg>`;
    container.appendChild(root);
    const el = root.firstChild;

    /* ---- the moving parts ---- */
    const q = s => [...el.querySelectorAll(s)];
    const casings = q('.casing'), buttons = q('.button'), stems = q('.stem');
    const valves = [0, 1, 2].map(i => ({ x: 0, v: 0, to: 0, mix: 0, mixTo: 0, col: PEARL, metal: null, dark: null, casing: casings[i], button: buttons[i], stem: stems[i] }));
    const slides = {
      third: { el: el.querySelector('.slide3'), x: 0, to: 0, len: D.s3.out, dir: 1, mix: 0, mixTo: 0, metal: null, colored: true },
      first: { el: el.querySelector('.slide1'), x: 0, to: 0, len: D.s1.out, dir: -1 },
    };
    const tagLines = q('.tags line'), tagDots = q('.tags circle');
    let lastColor = null, raf = 0, lastT = 0, labelMode = 'off', disposed = false;

    function stemD(xc, top) {
      const y0 = D.casingTop + 6.6, y1 = Math.max(y0 + 0.01, top);
      return cylD(xc, y0, y1, 2.5);
    }
    function apply() {
      valves.forEach((v, i) => {
        const dy = D.stroke * clamp(v.x, -0.03, 1);
        v.button.setAttribute('transform', `translate(0 ${f(dy * CE)})`);
        const d = stemD(valveX[i], ub + 0.2 - dy);
        v.stem.firstChild.setAttribute('d', d); v.stem.lastChild.setAttribute('d', d);
        setVars(v.casing, BRASS, v.metal, v.mix);
        setVars(v.button, NICKEL, v.dark, v.mix);
        v.button.style.setProperty('--p', rgbHex(mixRgb(PEARL, v.col, v.mix)));
        v.button.style.setProperty('--g', (0.85 * v.mix).toFixed(3));
      });
      for (const s of Object.values(slides)) {
        s.el.setAttribute('transform', `translate(${f(s.dir * s.len * s.x)} 0)`);
        if (s.colored) setVars(s.el, BRASS, s.metal, s.mix);
      }
      if (labelMode === 'parts') tagEls.forEach((t, k) => {
        let dx = 0, dy = 0;
        if (typeof t.ride === 'number') dy = D.stroke * clamp(valves[t.ride].x, -0.03, 1) * CE;
        else if (t.ride === 's3') dx = slides.third.len * slides.third.x;
        else if (t.ride === 's1') dx = -slides.first.len * slides.first.x;
        tagLines[k].setAttribute('x2', f(t.p[0] + dx)); tagLines[k].setAttribute('y2', f(t.p[1] + dy));
        tagDots[k].setAttribute('cx', f(t.p[0] + dx)); tagDots[k].setAttribute('cy', f(t.p[1] + dy));
      });
    }
    function step(now) {
      raf = 0;
      if (disposed) return;
      const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016); lastT = now;
      let busy = false;
      for (const v of valves) {
        // the same sprung move as the 3D valves: about 70 ms down, a little slower up, a touch of overshoot
        if (Math.abs(v.to - v.x) > 1e-4 || Math.abs(v.v) > 1e-3) {
          const w = v.to > 0.5 ? 62 : 46, z = 0.72;
          let t = dt; while (t > 0) { const h = Math.min(t, 0.004); v.v += (w * w * (v.to - v.x) - 2 * z * w * v.v) * h; v.x += v.v * h; t -= h; }
          if (Math.abs(v.to - v.x) < 5e-4 && Math.abs(v.v) < 0.02) { v.x = v.to; v.v = 0; }
          busy = true;
        }
        if (Math.abs(v.mixTo - v.mix) > 1e-3) { v.mix += (v.mixTo - v.mix) * Math.min(1, dt * 22); if (Math.abs(v.mixTo - v.mix) < 0.004) v.mix = v.mixTo; busy = true; }
      }
      for (const s of Object.values(slides)) {
        if (Math.abs(s.to - s.x) > 1e-4) { s.x += (s.to - s.x) * Math.min(1, dt * 13); if (Math.abs(s.to - s.x) < 0.002) s.x = s.to; busy = true; }
        if (s.colored && Math.abs(s.mixTo - s.mix) > 1e-3) { s.mix += (s.mixTo - s.mix) * Math.min(1, dt * 22); if (Math.abs(s.mixTo - s.mix) < 0.004) s.mix = s.mixTo; busy = true; }
      }
      apply();
      if (busy) raf = requestAnimationFrame(step); else lastT = 0;
    }
    const kick = () => { if (!raf && !disposed) { lastT = 0; raf = requestAnimationFrame(step); } };

    const api = {
      setValves(pressed, color) {
        const c = color ? hexRgb(color) : null;
        lastColor = c;
        valves.forEach((v, i) => {
          const on = !!(pressed && pressed[i]);
          v.to = on ? 1 : 0;
          if (on && c) { v.col = c; v.metal = metalOf(c); v.dark = darkOf(c); v.mixTo = 1; } else v.mixTo = 0;
        });
        kick();
      },
      setSlides(s = {}) {
        if (s.third != null) {
          const t3 = slides.third, c = s.color ? hexRgb(s.color) : lastColor;   // a slide that goes out takes the note's colour
          t3.to = clamp(+s.third || 0, 0, 1);
          if (t3.to > 0 && c) { t3.metal = metalOf(c); t3.mixTo = 1; } else t3.mixTo = 0;
        }
        if (s.first != null) slides.first.to = clamp(+s.first || 0, 0, 1);
        kick();
      },
      setLabels(mode) {
        labelMode = mode === 'fingers' || mode === 'parts' ? mode : 'off';
        el.classList.toggle('show-fingers', labelMode === 'fingers');
        el.classList.toggle('show-parts', labelMode === 'parts');
        el.setAttribute('viewBox', VB[labelMode].join(' '));
        apply();
      },
      get labels() { return labelMode; },
      // the height a box of this width needs to show the whole drawing at full width
      idealHeight(width) { const vb = VB[labelMode]; return width * vb[3] / vb[2]; },
      resize() {},
      // (jump straight to the end of every move: for screenshots)
      settle() { valves.forEach(v => { v.x = v.to; v.v = 0; v.mix = v.mixTo; }); Object.values(slides).forEach(s => { s.x = s.to; if (s.colored) s.mix = s.mixTo; }); apply(); },
      info() { return { valves: valves.map(v => +v.x.toFixed(3)), third: +slides.third.x.toFixed(3), labels: labelMode }; },
      dispose() { disposed = true; if (raf) cancelAnimationFrame(raf); root.remove(); },
      element: root,
    };
    apply();
    api.setLabels(opt.labels);
    return api;
  }

  window.Trumpet2D = { createTrumpet };
})();
