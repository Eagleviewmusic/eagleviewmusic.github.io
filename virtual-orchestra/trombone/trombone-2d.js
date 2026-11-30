// Virtual Trombone — the drawing (2D).
// A B♭ tenor trombone, the plain "straight" tenor: no valve, no trigger, no extra tubing. Seen from the player's
// right like a catalogue photo: the bell to the right, the slide in front of the bell, the tuning slide behind the
// player's shoulder. Every measurement below is in millimetres, read off a catalogue photo of a student tenor
// (.500" bore, 8" bell) and scaled by its 204 mm bell:
//   slide tubes 71 mm apart, outer slide 15 mm across, bell rim 305 mm past the mouthpiece's rim, the bell section
//   leaning 2¾° away from the slide, the tuning slide's legs 108 mm apart, 1.14 m from the tuning slide to the bumper.
// What it does when a note is played:
//   - the slide moves out to the note's position (a quick sprung move);
//   - the tubing the air goes through lights up in the note's colour, as polished metal of that colour, the light
//     running from the slide round the tuning slide to the bell (or only the slide: setLight).
//
//   const t = Trombone2D.createTrombone(container, { labels: 'off' });
//   t.setNote({ slide: 260, color: '#30C0C6', mark: { n: 4 } });           // 4th position
//   t.setNote({ slide: 56, color: '#30C0C6', mark: { n: 2, raised: true } });   // a short ("sharp") 2nd
//   t.setNote(null);                       // slide back in, colours back to brass
//   t.setLabels('off' | 'positions' | 'parts');
//   t.setLight('all' | 'moving');
//   t.idealHeight(width)                   // the box height that fits the drawing at that width
//
// An ordinary script, not a module, so it also works when the page is opened by double-click (file://).
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Measurements (mm). +x = toward the bell, +y = up.
   *  Origin: the mouthpiece rim, on the axis of the slide's upper tube.
   * ------------------------------------------------------------------ */
  const S = {                               // the slide
    yU: 0, yL: -71.4,                       // its two tubes, 71 mm apart
    r: 7.4, rIn: 6.7,                       // outer slide, inner slide
    recv: [50.9, 75],                       // the mouthpiece receiver (upper tube)
    barrelU: [75, 111.5], ringU: [111.5, 118],  // upper tube: the cork barrel, the slide lock's ring
    nut: [35.9, 46.8],                      // the bell lock nut (lower tube)
    barrelL: [72, 108], ringL: [108, 115],  // lower tube: the cork barrel and its end ring
    topU: 118.5, topL: 115.5, end: 757,     // the outer slide: the top of each tube, the end of the crook's ferrules
    bendX: 768, crookR: 27.6,               // the crook ("D" shaped): where its bends start, their radius
    innerBrace: 67.7, brace: 130.7,         // left-hand (fixed) brace; right-hand (moving) brace
    innerEnd: 750,                          // where the inner slide tubes stop, inside the crook's ferrules
  };
  // The bell section, in its own frame: the same axes, turned TILT degrees about PIVOT (where the gooseneck bends),
  // so the bell leans away from the slide as it does on the instrument.
  const TILT = 2.75, PIVOT = [-110, S.yL];
  const B = { y: 37, rimX: 310.8, rimR: 102.2 };          // the bell: its axis, its rim
  const T = {                               // the tuning slide (behind the player's shoulder)
    bowX: -262, R: 54.2,                    // where its bow starts, the bow's radius (legs 108 mm apart)
    sleeve: [-260, -184], ferr: [-184, -159],   // on each leg: the slide's own sleeve, the bell section's ferrule
    brace: -248.5, back: -172,              // its own brace (it carries the counterweight); the bell section's
    weight: 22.5,                           // the counterweight's radius
  };
  const NECK_R = 7.8;                       // the gooseneck
  const BRACE_X = 16.2;                     // the bell brace (the left thumb goes round it), just behind the cup

  // Slide positions: how far the slide goes out (mm) for each position, from the tube length the note needs.
  // An effective length of 2.75 m; each position adds a semitone (2 ** (1/12)), and the slide doubles back, so it
  // moves half the added length: 82, 168, 260, 357, 460 and 570 mm (about 3¼" between 1st and 2nd, 4¼" between
  // 6th and 7th). The 7th overtone is 31 cents flat, so its notes (G and G♭ above the staff) are played with the
  // slide a little short of the position: a "short" or "sharp" 2nd and 3rd, about an inch in.
  const L_BB = 2750, FLAT_7TH = 0.312;
  const slideFor = (n, raised) => L_BB / 2 * (Math.pow(2, (n - 1 - (raised ? FLAT_7TH : 0)) / 12) - 1);
  const POS = [1, 2, 3, 4, 5, 6, 7].map(n => slideFor(n));

  const P = (x, y) => [x, -y];             // straight from the side: the drawing's y runs down
  // a point of the bell section (its own frame) -> where it is in the drawing's frame
  const COS_T = Math.cos(TILT * Math.PI / 180), SIN_T = Math.sin(TILT * Math.PI / 180);
  const BF = (x, y) => { const dx = x - PIVOT[0], dy = y - PIVOT[1]; return [PIVOT[0] + dx * COS_T - dy * SIN_T, PIVOT[1] + dx * SIN_T + dy * COS_T]; };
  const BELL_OPEN = 0.17;                   // how far we see into the bell (the rim's ellipse, width ÷ height)

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const f = v => Math.round(v * 100) / 100;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const unit = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const pathD = (pts, close) => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + (close ? 'Z' : '');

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
  // a smooth curve through points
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
  // a straight run split into short pieces (so a tube's radius can change along it)
  const line = (x0, x1, y, step = 0) => {
    if (!step) return [[x0, y], [x1, y]];
    const n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / step)), out = [];
    for (let k = 0; k <= n; k++) out.push([x0 + (x1 - x0) * k / n, y]);
    return out;
  };
  const proj = pts => pts.map(p => P(p[0], p[1]));
  // a path's length so far at each point
  const lengths = pts => { let L = 0; return pts.map((p, i) => (L += i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0)); };

  /* ------------------------------------------------------------------ *
   *  The bell's radius, d mm back from the rim (read off the photo every 2 to 20 mm, then smoothed)
   * ------------------------------------------------------------------ */
  const BELL = [[0, 102.2], [2, 101.9], [4, 101.2], [5.3, 100], [6.5, 98.4], [7.9, 95], [9.2, 91.5], [10.6, 86.5], [12, 81],
    [13.4, 77], [14.6, 75], [15.9, 72.8], [18.4, 69.4], [20.8, 66], [23.3, 63.3], [25.7, 60.5], [28.2, 58.3], [30.6, 56.1],
    [33, 53.4], [36.6, 51], [40.2, 48], [43.8, 45.2], [47.4, 43.6], [50.9, 42], [54.5, 40], [58.1, 38.3], [61.6, 37.3],
    [65.1, 35.7], [68.7, 34.7], [72.2, 33.8], [79.2, 31.8], [86.2, 30.4], [93.3, 29], [100.2, 28.1], [107.3, 26.8],
    [114.3, 25.4], [123.6, 24.5], [132.9, 23.4], [142.2, 22.5], [151.5, 21.9], [160.8, 21.4], [170.1, 20.8], [179.4, 20.2],
    [188.7, 19.6], [197.9, 19.3], [207.2, 18.7], [216.5, 18.5], [235.1, 17.4], [253.7, 16.7], [272.2, 15.9], [300, 15.3],
    [318.6, 14.5], [337.2, 13.9], [355.7, 13.6], [374, 13], [392.8, 12.8], [411.3, 12.2], [430, 12.1], [448.5, 11.6],
    [467, 11.3], [500, 10.9], [520, 10.8]];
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
    const N = 520, Sm = new Float64Array(N + 1);
    for (let i = 0; i <= N; i++) Sm[i] = raw(i);
    const Tm = Sm.slice(), g = j => j < 0 ? 2 * Tm[0] - Tm[-j] : j > N ? 2 * Tm[N] - Tm[2 * N - j] : Tm[j];
    for (let i = 1; i < N; i++) {
      const sig = clamp(1.2 + i * 0.05, 1.2, 9), w = Math.ceil(sig * 2.5); let a = 0, b = 0;
      for (let k = -w; k <= w; k++) { const q = Math.exp(-k * k / (2 * sig * sig)); a += g(i + k) * q; b += q; }
      Sm[i] = a / b;
    }
    return d => { if (d <= 0) return BELL[0][1]; if (d >= N) return Math.exp(Sm[N]); const i = Math.floor(d), t = d - i; return Math.exp(Sm[i] + (Sm[i + 1] - Sm[i]) * t); };
  })();

  /* ------------------------------------------------------------------ *
   *  Colours (the Virtual Trumpet's, so the two brass instruments match)
   * ------------------------------------------------------------------ */
  // Polished metal, drawn in bands across each tube (fractions of its radius, top = −1, bottom = +1): a thin dark
  // edge, a pale band with a white streak above the middle, a darker band below it, a warm light band near the
  // bottom (the floor's bounce) and the dark lower edge. On upright parts the bands slide sideways.
  const PROFILE = [[-1, 1, 'e'], [-0.9, 0.86, 'm'], [-0.8, 0.12, 'l'], [-0.64, -0.3, 'h'], [0.22, 0.5, 'b'], [0.6, 0.76, 'r']];
  const KEYS = ['o', 'e', 'm', 'l', 'h', 'b', 'r'];
  const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const rgbHex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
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
  // chrome and silver plate (the inner slide, the mouthpiece), and lacquered nickel silver (sleeves, braces, ferrules)
  const NICKEL = pal({ o: '#4f545b', e: '#8f959c', m: '#c6cace', l: '#e4e7ea', h: '#ffffff', b: '#a3a8ae', r: '#eef0f2' });
  const SILVER = pal({ o: '#5a5142', e: '#998d78', m: '#d3c8b3', l: '#ebe2cf', h: '#fffdf5', b: '#b3a78f', r: '#f3ecdc' });
  function paletteOf([h, s, l]) {
    return {
      o: hslRgb(h, s * 0.9, l * 0.3), e: hslRgb(h, s, l * 0.66), m: hslRgb(h, s, l),
      l: hslRgb(h, s * 0.95, l + (1 - l) * 0.38), h: hslRgb(h, s * 0.55, l + (1 - l) * 0.86),
      b: hslRgb(h, s, l * 0.8), r: hslRgb(h, s * 0.9, l + (1 - l) * 0.5),
    };
  }
  // the note's colour as polished metal (the trumpet's metalOf)
  const metalOf = c => { const [h, s, l] = rgbHsl(c); return paletteOf([h, Math.min(1, s * 1.05), clamp(0.18 + l * 0.78, 0.45, 0.66)]); };
  const copyPal = p => Object.fromEntries(KEYS.map(k => [k, p[k].slice()]));
  const varsOf = p => KEYS.map(k => `--${k}:${rgbHex(p[k])}`).join(';');

  const CSS = `
.vtb{display:block;width:100%;height:100%;overflow:visible;${varsOf(BRASS)}}
.vtb .nk{${varsOf(NICKEL)}}
.vtb .ns{${varsOf(SILVER)}}
.vtb .ke{fill:var(--e)}.vtb .km{fill:var(--m)}.vtb .kl{fill:var(--l)}.vtb .kh{fill:var(--h)}.vtb .kb{fill:var(--b)}.vtb .kr{fill:var(--r)}
.vtb .ko{fill:none;stroke:var(--o);stroke-width:1.15;stroke-linejoin:round}
.vtb .lines{fill:none;stroke:var(--o);stroke-width:.8;stroke-opacity:.5}
.vtb .positions,.vtb .tags{display:none}
.vtb.show-positions .positions,.vtb.show-parts .tags{display:inline}
.vtb .ruler line{stroke:#4b5563;stroke-width:1.6}
.vtb .ruler .rail{stroke:#9ca3af;stroke-width:2.2;stroke-linecap:round}
.vtb .ruler text{font:700 19px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#4b5563;text-anchor:middle}
.vtb .ruler .cap{font-weight:600;font-size:15px;fill:#8a8272}
.vtb .ruler .short text{fill:#fff;font-size:15px}
.vtb .ruler .short rect{fill:#1f2937}
.vtb .ruler .short line{stroke:#1f2937;stroke-width:2.4}
.vtb .ruler .now circle{fill:#1f2937}
.vtb .ruler .now text{fill:#fff}
.vtb .hand line{stroke:#1f2937;stroke-width:1.8;stroke-dasharray:5 4}
.vtb .hand path{fill:#1f2937}
.vtb .tag rect{fill:#fff;stroke:rgba(31,41,55,.32);stroke-width:1.4}
.vtb .tag text{font:600 18px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;fill:#1f2937;text-anchor:middle}
.vtb .tags line{stroke:#1f2937;stroke-width:1.3;stroke-opacity:.7}
.vtb .tags circle{fill:#1f2937}
`;

  function createTrombone(container, options = {}) {
    const opt = Object.assign({ labels: 'off', light: 'all' }, options);
    const PFX = 'vtb' + Math.random().toString(36).slice(2, 7) + '-';
    let uid = 0;
    const id = s => PFX + s + (++uid);

    /* ---- drawing tools ---- */

    // A tube along screen points `sp` (radius: a number, an array, or a function of the point and its index):
    // its outline, and the metal's bands inside it. capA / capB round an end off. open: no line across the ends.
    function tube(sp, rad, o = {}) {
      const n = sp.length;
      const R = sp.map((p, i) => typeof rad === 'function' ? rad(p, i) : Array.isArray(rad) ? rad[i] : rad);
      const Tg = sp.map((p, i) => unit(sub(sp[Math.min(n - 1, i + 1)], sp[Math.max(0, i - 1)])));
      const N = Tg.map(t => [-t[1], t[0]]);
      const side = k => sp.map((p, i) => [p[0] + N[i][0] * k * R[i], p[1] + N[i][1] * k * R[i]]);
      const cap = (i, sg) => {
        const out = [];
        for (let k = 1; k < 12; k++) {
          const th = Math.PI * k / 12, c = Math.cos(th), s = Math.sin(th);
          out.push([sp[i][0] + R[i] * sg * (N[i][0] * c + Tg[i][0] * s), sp[i][1] + R[i] * sg * (N[i][1] * c + Tg[i][1] * s)]);
        }
        return out;
      };
      const left = side(1), right = side(-1).reverse();
      const outline = [...left, ...(o.capB ? cap(n - 1, 1) : []), ...right, ...(o.capA ? cap(0, -1) : [])];
      const ext = (i, s) => [sp[i][0] + s * Tg[i][0] * R[i] * 1.3, sp[i][1] + s * Tg[i][1] * R[i] * 1.3];
      const EP = [ext(0, -1), ...sp, ext(n - 1, 1)], ER = [R[0], ...R, R[n - 1]], EN = [N[0], ...N, N[n - 1]], ET = [Tg[0], ...Tg, Tg[n - 1]];
      const band = (a, b) => {
        const c = (a + b) / 2, w = (b - a) / 2, L = [], Rt = [];
        EP.forEach((p, i) => {
          // across a level tube the light is above the middle; across an upright one, also left of it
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
      if (o.open) {
        const join = (a, b, linked) => a + (linked ? 'L' + b.slice(1) : b);
        let d = join(pathD([...left, ...(o.capB ? cap(n - 1, 1) : [])]), pathD(right), o.capB);
        if (o.capA) d += 'L' + pathD(cap(0, -1)).slice(1);
        s += `<path class="ko" d="${d}"/>`;
      } else s += `<path class="ko" d="${pathD(outline, true)}"/>`;
      return s;
    }
    // a straight level piece at height y
    const tx = (x0, x1, y, r, o) => tube(proj(line(x0, x1, y)), r, o);
    // an upright piece at x
    const ty = (x, y0, y1, r, o) => tube(proj([[x, y0], [x, y1]]), r, o);
    // a ring or sleeve: a short, slightly fatter piece of tube
    const ringX = (xc, w, y, r) => tx(xc - w / 2, xc + w / 2, y, r);
    const ringY = (x, yc, h, r) => ty(x, yc - h / 2, yc + h / 2, r);
    // knurling across a level band: fine upright lines, closer together toward its top and bottom edges
    const knurlX = (x0, x1, y, r, step = 1.6) => {
      let d = '';
      for (let x = x0 + step / 2; x < x1; x += step) d += `M${f(x)} ${f(-y - r * 0.94)}V${f(-y + r * 0.94)}`;
      return `<path class="lines" d="${d}"/>`;
    };
    // a soft tube-like gradient across (vertical) or along (horizontal) a shape, from the same bands
    const stops = (vertical) => {
      const S2 = 400, key = [];
      for (let i = 0; i <= S2; i++) {
        const u = -1 + 2 * i / S2; let k = 'e';
        for (const [a, b, kk] of PROFILE) { const c = (a + b) / 2, w = (b - a) / 2; const cc = vertical ? 0.6 * c : c; if (u >= cc - w && u <= cc + w) k = kk; }
        key.push(k);
      }
      const st = [[0, key[0]]];
      for (let i = 1; i <= S2; i++) if (key[i] !== key[i - 1]) st.push([i / S2, key[i - 1]], [i / S2, key[i]]);
      st.push([1, key[S2]]);
      return st.map(([o, k]) => `<stop offset="${f(o)}" style="stop-color:var(--${k})"/>`).join('');
    };
    const vgrad = gid => `<linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0">${stops(true)}</linearGradient>`;
    const hgrad = gid => `<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">${stops(false)}</linearGradient>`;
    const ell = (cx, cy, rx, ry, attrs) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" ${attrs}/>`;

    /* ---- the drawing, back to front ---- */
    const defs = `<defs>
      <filter id="${PFX}soft" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="6"/></filter>
      <radialGradient id="${PFX}ball" cx="0.36" cy="0.32" r="0.7">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c9cdd1"/><stop offset="1" stop-color="#5d636a"/>
      </radialGradient>
      <radialGradient id="${PFX}weight" cx="0.38" cy="0.3" r="0.85">
        <stop offset="0" stop-color="#fbfbfa"/><stop offset=".55" stop-color="#dcdad5"/><stop offset="1" stop-color="#a9a69f"/>
      </radialGradient>
      <linearGradient id="${PFX}rubber" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#4b4b4f"/><stop offset=".35" stop-color="#26262a"/><stop offset="1" stop-color="#0b0b0d"/>
      </linearGradient>
      <linearGradient id="${PFX}cork" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8a6034"/><stop offset=".4" stop-color="#c99a62"/><stop offset="1" stop-color="#7a522a"/>
      </linearGradient>
    </defs>`;
    let svg = '';

    // the soft shadow on the floor, under the bell section (the slide carries its own)
    svg += ell(-20, 112, 330, 7, `fill="#3b2a12" opacity=".14" filter="url(#${PFX}soft)"`);

    /* -- the gooseneck: the plain tube from the tuning slide's lower leg forward to the slide receiver. It bends a
          little at PIVOT; from there on it is in line with the slide's lower tube. -- */
    svg += `<g class="lit lit-neck">${tube(proj(rounded([BF(T.ferr[1] - 3, S.yL), PIVOT, [-7, S.yL]], 700, 1)), NECK_R, { open: true })}</g>`;

    /* -- the bell section, leaning away from the slide: the tuning slide's bow, the bell, the sleeves on the tuning
          slide's legs, the two braces across them and the counterweight -- */
    svg += `<g transform="rotate(${-TILT} ${PIVOT[0]} ${f(-PIVOT[1])})">`;
    {
      // the bow: its bore grows all the way round, from the gooseneck's size to the bell tail's
      const bow = rounded([[T.bowX + 4, B.y], [T.bowX - T.R, B.y], [T.bowX - T.R, S.yL], [T.bowX + 4, S.yL]], [T.R, T.R], 3);
      const Lb = lengths(bow), tot = Lb[Lb.length - 1];
      svg += '<g class="lit lit-bow">' + tube(proj(bow), bow.map((p, i) => 10.4 - 2.0 * smooth(0.08, 0.92, Lb[i] / tot))) + '</g>';
    }
    {
      /* the bell: its tail from the tuning slide, the long taper, the flare, the rolled rim */
      const pts = [], rads = [], rimIn = B.rimR - 2.3;
      for (let x = T.ferr[1] - 5; x < B.rimX + 1.6;) {
        const d = B.rimX - x;
        pts.push(P(x, B.y));
        const bead = x > B.rimX - 3.2 ? rimIn + Math.sqrt(Math.max(0, 3.2 * 3.2 - (x - (B.rimX - 1.6)) ** 2)) : 0;
        rads.push(Math.max(bellR(Math.max(0, d)), bead));
        x = Math.min(B.rimX + 1.6, x + clamp(d * 0.04, 0.3, 8));
      }
      const gM = id('mouth'), gT = id('throat'), gV = id('mouthV');
      svg += `<g class="lit lit-bell">
        <linearGradient id="${gM}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--o)"/><stop offset=".3" style="stop-color:var(--e)"/><stop offset=".62" style="stop-color:var(--m)"/><stop offset=".85" style="stop-color:var(--l)"/><stop offset="1" style="stop-color:var(--r)"/></linearGradient>
        <radialGradient id="${gT}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" style="stop-color:var(--o)" stop-opacity=".95"/><stop offset=".55" style="stop-color:var(--o)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--o)" stop-opacity="0"/></radialGradient>
        <linearGradient id="${gV}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e6" stop-opacity=".5"/><stop offset=".3" stop-color="#fff8e6" stop-opacity="0"/><stop offset=".7" stop-color="#1c1004" stop-opacity="0"/><stop offset="1" stop-color="#1c1004" stop-opacity=".3"/></linearGradient>`;
      svg += tube(pts, rads, { open: true });
      // looking a little way into the bell: the inside, darker toward the throat, and the rolled rim
      const cx = B.rimX, cy = -B.y, rr = B.rimR - 1.6, rx = rr * BELL_OPEN;
      svg += ell(cx, cy, rx, rr, `fill="url(#${gM})"`) + ell(cx, cy, rx, rr, `fill="url(#${gV})"`);
      svg += ell(cx - rx * 0.42, cy + 4, rx * 0.5, rr * 0.3, `fill="url(#${gT})"`);
      svg += ell(cx, cy, rx, rr, 'fill="none" stroke="var(--b)" stroke-width="6"') + ell(cx, cy, rx, rr, 'fill="none" stroke="var(--m)" stroke-width="4.2"');
      const a0 = 200 * Math.PI / 180, a1 = 300 * Math.PI / 180;
      svg += `<path d="M${f(cx + rx * Math.cos(a0))} ${f(cy + rr * Math.sin(a0))}A${f(rx)} ${f(rr)} 0 0 1 ${f(cx + rx * Math.cos(a1))} ${f(cy + rr * Math.sin(a1))}" fill="none" stroke="var(--h)" stroke-width="2" stroke-linecap="round"/>`;
      const b0 = 25 * Math.PI / 180, b1 = 95 * Math.PI / 180;
      svg += `<path d="M${f(cx + rx * Math.cos(b0))} ${f(cy + rr * Math.sin(b0))}A${f(rx)} ${f(rr)} 0 0 1 ${f(cx + rx * Math.cos(b1))} ${f(cy + rr * Math.sin(b1))}" fill="none" stroke="var(--r)" stroke-width="1.5" stroke-linecap="round"/>`;
      svg += ell(cx, cy, rx + 2.3, rr + 2.3, 'class="ko"') + ell(cx, cy, rx - 2.3, rr - 2.3, 'class="ko" style="stroke-opacity:.7"');
      svg += '</g>';
    }
    {
      /* nickel silver, never lit: the two braces first (their ends tuck under the sleeves), then on each leg the
         tuning slide's own sleeve (toward the bow) and the bell section's ferrule (toward the bell) */
      const [s0, s1] = T.sleeve, [f0, f1] = T.ferr;
      const post = (x, rLow, rHigh) => {
        const y0 = S.yL + rLow - 1, y1 = B.y - rHigh + 1;
        return ty(x, y0, y1, 4.9) + ty(x, y0, y0 + 13, 5.8) + ringY(x, y0 + 13, 2.2, 6.3) + ty(x, y1 - 13, y1, 5.8) + ringY(x, y1 - 13, 2.2, 6.3);
      };
      svg += '<g class="ns">' + post(T.brace, 8.7, 10.8) + post(T.back, 9.2, 11.5);
      svg += tx(s0, s1 + 1, B.y, 10.8) + ringX(s0 + 1.4, 2.8, B.y, 11.4) + tx(f0, f1, B.y, 11.5) + ringX(f0 + 1.6, 3.2, B.y, 12.3) + ringX(f1 - 1.2, 2.4, B.y, 12.0);
      svg += tx(s0, s1 + 1, S.yL, 8.7) + ringX(s0 + 1.4, 2.8, S.yL, 9.3) + tx(f0, f1, S.yL, 9.2) + ringX(f0 + 1.6, 3.2, S.yL, 9.9) + ringX(f1 - 1.2, 2.4, S.yL, 9.7);
      svg += '</g>';
      // the counterweight: a round weight on the tuning slide's brace, held by one screw. It balances the slide's
      // weight out in front, so the trombone sits level on the shoulder.
      const cx = T.brace - 1, cy = -(B.y + S.yL) / 2, r = T.weight;
      svg += `<circle cx="${f(cx + 1.4)}" cy="${f(cy + 2)}" r="${r}" fill="#8e8b84"/>`;
      svg += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r}" fill="url(#${PFX}weight)" stroke="#6f6c66" stroke-width="1.1"/>`;
      svg += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r - 3)}" fill="none" stroke="#ffffff" stroke-width="1" opacity=".75"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r - 3.9)}" fill="none" stroke="#8e8b84" stroke-width=".7" opacity=".7"/>`;
      svg += `<circle cx="${f(cx - r + 7.6)}" cy="${f(cy)}" r="2.7" fill="#5d5a55" stroke="#3d3b37" stroke-width=".7"/><path d="M${f(cx - r + 7.6)} ${f(cy - 1.9)}V${f(cy + 1.9)}" stroke="#d8d6d1" stroke-width=".9"/>`;
    }
    svg += '</g>';

    /* -- the slide receiver on the gooseneck's end (nickel silver), and the bell brace: a stout post from it up to a
          diamond plate on the bell's stem. The left thumb goes round this brace. -- */
    {
      // where the brace meets the underside of the bell's stem (the stem leans, so look for it)
      let xb = BRACE_X;
      const under = x => BF(x, B.y - bellR(B.rimX - x));
      for (let k = 0; k < 6; k++) xb += BRACE_X - under(xb)[0];
      const yTop = under(xb)[1], g = id('g');
      svg += '<g class="ns">';
      svg += tx(-9.3, S.nut[0] + 1, S.yL, 8.2) + ringX(-8.1, 2.4, S.yL, 8.8);
      svg += ty(BRACE_X, S.yL + 6, yTop + 1, 5.4) + ty(BRACE_X, S.yL + 7, S.yL + 26, 6.4) + ringY(BRACE_X, S.yL + 26, 2.4, 6.9) + ringY(BRACE_X, yTop - 3.4, 4.6, 6.5);
      // the plate it is soldered to: a diamond wrapped round the stem. From the side, the half of it that shows:
      // a low triangle on the stem, its long edge along the stem's underside, the brace under its middle
      const HALF = 27, pts = [];
      for (let u = -HALF; u <= HALF; u += 3) { const q = under(xb + u); pts.push(P(q[0], q[1] - 0.7)); }
      const apex = BF(xb, B.y - bellR(B.rimX - xb) + 12.5), left = pts[0], right = pts[pts.length - 1], ap = P(apex[0], apex[1]);
      const plate = pathD(pts) + `Q${f((right[0] + ap[0]) / 2 - 3)} ${f((right[1] + ap[1]) / 2 + 2.4)} ${f(ap[0])} ${f(ap[1])}Q${f((left[0] + ap[0]) / 2 + 3)} ${f((left[1] + ap[1]) / 2 + 2.4)} ${f(left[0])} ${f(left[1])}Z`;
      svg += hgrad(g) + `<path fill="url(#${g})" d="${plate}"/><path class="ko" d="${plate}"/>`;
      svg += '</g>';
    }

    /* -- the slide. The inner slide (chrome) is fixed to the bell section with the mouthpiece; the outer slide (the
          brass, with the crook, the hand brace, the water key and the bumper) is the part that moves -- */
    // inner slide tubes: only seen once the slide goes out
    svg += '<g class="nk">' + tx(S.ringU[1] - 2, S.innerEnd, S.yU, S.rIn) + tx(S.ringL[1] - 2, S.innerEnd, S.yL, S.rIn) + '</g>';
    const crookX = S.bendX + S.crookR;
    let slide = '<g class="slide">';
    slide += ell(470, 112, 380, 6, `fill="#3b2a12" opacity=".12" filter="url(#${PFX}soft)"`);
    // the "hand" pointer for Positions: from the hand brace down to the ruler
    slide += `<g class="positions hand"><line x1="${S.brace}" y1="${f(-S.yL + 10)}" x2="${S.brace}" y2="104"/><path d="M${S.brace - 6} 98L${S.brace + 6} 98L${S.brace} 108Z"/></g>`;
    slide += '<g class="lit lit-slide">';
    // the water key under the lower tube, where the crook starts to bend: the brass nipple, the cork in its nickel
    // cup, the lever back along the tube to the finger, its posts and spring
    {
      const base = [S.bendX + 2, S.yL - S.r + 1.6], n = unit([0.26, -0.96]);
      const at = k => [base[0] + n[0] * k, base[1] + n[1] * k];
      slide += tube(proj([at(-3), at(3.2)]), 3.9);
      slide += tube(proj([at(2.9), at(5.9)]), 5.1).replace(/class="k[embhlr]"/g, `fill="url(#${PFX}cork)"`).replace(/class="ko"/, 'class="ko" style="stroke:#4a2f12"');
      slide += '<g class="ns">' + tube(proj([at(5.4), at(8.4)]), 6.0, { capB: true });
      const tip = at(7.6);
      const lever = catmull([[tip[0] - 1.4, tip[1]], [S.bendX - 9, S.yL - 13.4], [S.bendX - 20, S.yL - 12.4], [S.bendX - 32, S.yL - 10.8], [S.bendX - 43, S.yL - 9.6]], 8);
      const Lw = lengths(lever), tw = Lw[Lw.length - 1];
      slide += tube(proj(lever), lever.map((p, i) => (1.4 + 1.5 * Math.exp(-(((Lw[i] / tw - 0.42) / 0.14) ** 2))) * Math.sqrt(smooth(0, 2, Lw[i]) * smooth(0, 2, tw - Lw[i])) + 0.4));
      const pv = [S.bendX - 17, S.yL - 12.4];
      slide += tube(proj([[pv[0] - 4, S.yL - 6.8], [pv[0] - 1, pv[1] + 1]]), 1.6) + tube(proj([[pv[0] + 5, S.yL - 7], [pv[0] + 2, pv[1] + 1]]), 1.6);
      slide += `<circle cx="${f(pv[0])}" cy="${f(-pv[1])}" r="2.8" style="fill:var(--l);stroke:var(--o);stroke-width:.6"/><path d="M${f(pv[0] - 1.7)} ${f(-pv[1] + 0.8)}L${f(pv[0] + 1.7)} ${f(-pv[1] - 0.8)}" style="stroke:var(--o);stroke-width:.7"/>`;
      slide += '</g>';
    }
    // the two outer tubes and the crook
    slide += tx(S.topU, S.end - 1, S.yU, S.r) + tx(S.topL, S.end - 1, S.yL, S.r) + ringX(S.topU + 1.3, 2.6, S.yU, S.r + 0.5) + ringX(S.topL + 1.3, 2.6, S.yL, S.r + 0.5);
    const crook = rounded([[S.end - 2, S.yU], [crookX, S.yU], [crookX, S.yL], [S.end - 2, S.yL]], [S.crookR, S.crookR], 3);
    slide += tube(proj(crook), S.r);
    // the slide lock's catch on top of the upper tube
    {
      const g = id('g');
      const x = S.topU + 0.6;
      slide += `<g class="ns">${hgrad(g)}<path fill="url(#${g})" d="M${x} ${f(-S.r + 0.6)}V${f(-S.r - 4.4)}H${x + 9}V${f(-S.r - 1.5)}H${x + 6}V${f(-S.r + 0.6)}Z"/><path class="ko" d="M${x} ${f(-S.r + 0.6)}V${f(-S.r - 4.4)}H${x + 9}V${f(-S.r - 1.5)}H${x + 6}V${f(-S.r + 0.6)}"/></g>`;
    }
    // nickel silver: the ferrules where the crook is soldered on
    slide += '<g class="ns">' + ringX(S.end - 6, 12, S.yU, 8.1) + ringX(S.end - 6, 12, S.yL, 8.1) + '</g>';
    // the hand brace (right hand): a post between the outer tubes, with a collar at each end
    slide += '<g class="ns">' + ty(S.brace, S.yL + 6, S.yU - 6, 4.7) + ringY(S.brace, S.yU - S.r - 3.4, 6.4, 5.7) + ringY(S.brace, S.yL + S.r + 3.4, 6.4, 5.7) + '</g>';
    // the rubber bumper on the end of the crook
    const ym = (S.yU + S.yL) / 2;
    { const x = crookX + S.r - 1.2, y = -ym; slide += `<path d="M${f(x)} ${f(y - 5.6)}H${f(x + 4.4)}A5.6 5.6 0 0 1 ${f(x + 4.4)} ${f(y + 5.6)}H${f(x)}Z" fill="url(#${PFX}rubber)"/>`; }
    slide += '</g></g>';
    svg += slide;

    /* -- the fixed front of the slide: the bell lock nut, the tops of the inner tubes with their cork barrels, the
          left-hand brace, the mouthpiece receiver and the slide lock's ring, and the mouthpiece -- */
    {
      const ib = S.innerBrace, g = id('g');
      svg += '<g class="ns">';
      // the left-hand brace: a stout post, with a small curved gusset into the lower tube on the mouthpiece's side
      const gus = `M${f(ib - 4)} ${f(-(S.yL + 21))}Q${f(ib - 5.5)} ${f(-(S.yL + 10.5))} ${f(ib - 17)} ${f(-(S.yL + 8))}H${f(ib - 4)}Z`;
      svg += hgrad(g) + `<path fill="url(#${g})" d="${gus}"/><path class="ko" d="${gus}"/>`;
      svg += ty(ib, S.yL + 7, S.yU - 7, 5.9) + ty(ib, S.yL + 7, S.yL + 25, 6.7) + ringY(ib, S.yL + 25, 2.2, 7.2) + ringY(ib, S.yU - 12.5, 3, 6.8);
      // lower tube: the slide's tenon in the receiver, the cork barrel, its end ring; then the bell lock nut (knurled)
      svg += tx(S.nut[1] - 1, S.barrelL[0] + 1, S.yL, 8.4) + tx(S.barrelL[0], S.barrelL[1] + 1, S.yL, 9.5) + ringX(S.barrelL[0] + 1.1, 2.2, S.yL, 10.0);
      svg += tx(S.ringL[0], S.ringL[1], S.yL, 11.6) + ringX((S.ringL[0] + S.ringL[1]) / 2, 2.6, S.yL, 12.1);
      svg += tx(S.nut[0], S.nut[1], S.yL, 11.3) + knurlX(S.nut[0] + 1.6, S.nut[1] - 1.6, S.yL, 11.3, 1.5);
      svg += ringX(S.nut[0] + 0.9, 1.8, S.yL, 11.7) + ringX(S.nut[1] - 0.9, 1.8, S.yL, 11.7);
      // upper tube: the mouthpiece receiver, the cork barrel, the slide lock's ring (knurled)
      svg += tx(S.recv[0], S.recv[1] + 1, S.yU, 8.2) + ringX(S.recv[0] + 1.3, 2.6, S.yU, 8.8);
      svg += tx(S.barrelU[0], S.barrelU[1] + 1, S.yU, 10.1) + ringX(S.barrelU[0] + 1.1, 2.2, S.yU, 10.6);
      svg += tx(S.ringU[0], S.ringU[1], S.yU, 11.9) + knurlX(S.ringU[0] + 1.2, S.ringU[1] - 1.2, S.yU, 11.9, 1.4);
      svg += '</g>';
      // the mouthpiece (silver plate): the wide rim, the cup behind it rounding in to the throat, the shank into the receiver
      const mp = [[0, 16.2], [0.6, 18.1], [1.6, 18.7], [7.4, 18.7], [8.4, 18.0], [9.2, 15.4], [10.4, 14.5], [14, 14.5], [18, 14.3],
        [21.5, 13.8], [24.5, 12.6], [27, 10.8], [29, 8.8], [30.5, 7.3], [32, 6.2], [34, 5.8], [35, 5.8], [35.6, 6.6], [37.2, 6.6],
        [37.8, 5.9], [44, 6.1], [52.5, 6.4]];
      svg += '<g class="nk">' + tube(mp.map(q => P(q[0], S.yU)), mp.map(q => q[1])) + '</g>';
    }

    /* ---- Positions: a ruler under the slide, where the hand brace stops for each position ---- */
    const RY = 116;
    let ruler = '<g class="positions ruler">';
    const xb = k => S.brace + POS[k];
    ruler += `<line class="rail" x1="${f(xb(0) - 14)}" y1="${RY}" x2="${f(xb(6) + 18)}" y2="${RY}"/>`;
    for (let k = 0; k < 7; k++) ruler += `<line x1="${f(xb(k))}" y1="${RY - 9}" x2="${f(xb(k))}" y2="${RY + 9}"/><text x="${f(xb(k))}" y="${RY + 31}">${k + 1}</text>`;
    ruler += `<text class="cap" x="${f(xb(0) - 30)}" y="${RY + 6}" style="text-anchor:end">Positions</text>`;
    // the position being played: a dark disc over its number; a short position gets a mark of its own, above the rail
    ruler += `<g class="now" style="display:none"><circle r="15"/><text y="6.5"></text></g>`;
    ruler += `<g class="short" style="display:none"><line y1="${RY - 14}" y2="${RY + 4}"/><rect x="-22" y="${RY - 40}" width="44" height="24" rx="6"/><text y="${RY - 22.5}"></text></g>`;
    ruler += '</g>';

    /* ---- name tags (Parts) ---- */
    const mid = (B.y + S.yL) / 2, a = 125 * Math.PI / 180;
    const TAGS = [
      // text, anchor (x, y in mm), row (top / bottom), the tag's centre x, what it rides on (the slide, or the
      // middle of the inner slide's bare part)
      ['Tuning slide', BF(T.bowX + (T.R + 9.6) * Math.cos(a), mid + (T.R + 9.6) * Math.sin(a)), 't', -268],
      ['Counterweight', BF(T.brace - 1, mid + T.weight - 5), 't', -118],
      ['Mouthpiece', [4.5, 17.6], 't', 22],
      ['Slide lock', [(S.ringU[0] + S.ringU[1]) / 2, 11.9], 't', 152],
      ['Bell', BF(B.rimX - 34, B.y + bellR(34)), 't', 272],
      ['Outer slide', [560, S.r], 't', 560, true],
      ['Slide crook', [S.bendX + (S.crookR + S.r) * 0.707, S.yU - S.crookR + (S.crookR + S.r) * 0.707], 't', 905, true],
      ['Gooseneck', [-72, S.yL - NECK_R], 'b', -236],
      ['Bell brace', [BRACE_X, -42], 'b', -105],
      ['Bell lock nut', [(S.nut[0] + S.nut[1]) / 2, S.yL - 11.3], 'b', 40],
      ['Inner brace', [S.innerBrace, -38], 'b', 185],
      ['Inner slide', [100, S.yL - S.rIn], 'b', 325, 'in'],
      ['Outer brace', [S.brace, -38], 'b', 465, true],
      ['Water key', [S.bendX - 26, S.yL - 12.4], 'b', 762, true],
      ['Bumper', [crookX + S.r + 8.6, ym], 'b', 884, true],
    ];
    const TOP_Y = -196, BOT_Y = 152, TH = 28;
    const tagEls = [];
    let tags = '<g class="tags">';
    for (const [text, an, row, tx0, ride] of TAGS) {
      const w = text.length * 9.6 + 22, ty0 = row === 't' ? TOP_Y : BOT_Y, p = P(an[0], an[1]);
      const ey = row === 't' ? ty0 + TH / 2 : ty0 - TH / 2;
      tags += `<line x1="${f(tx0)}" y1="${f(ey)}" x2="${f(p[0])}" y2="${f(p[1])}"/><circle cx="${f(p[0])}" cy="${f(p[1])}" r="3"/>`;
      tags += `<g class="tag"><rect x="${f(tx0 - w / 2)}" y="${f(ty0 - TH / 2)}" width="${f(w)}" height="${TH}" rx="7"/><text x="${f(tx0)}" y="${f(ty0 + 6.3)}">${text}</text></g>`;
      tagEls.push({ ride, p });
    }
    tags += '</g>';

    // view boxes: the whole width the slide can reach (out to 7th position)
    const X0 = -346, W = crookX + S.r + 10 + POS[6] + 20 - X0;
    const VB = { off: [X0, -172, W, 272], positions: [X0, -172, W, 328], parts: [X0, -218, W, 392] };
    const root = document.createElement('div');
    root.className = 'vtb-root';
    root.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center';
    root.innerHTML = `<svg class="vtb" xmlns="http://www.w3.org/2000/svg" viewBox="${VB.off.join(' ')}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><style>${CSS}</style>${defs}${svg}${ruler}${tags}</svg>`;
    container.appendChild(root);
    const el = root.firstChild;

    /* ---- the moving parts ---- */
    const q = s => [...el.querySelectorAll(s)];
    const slideEl = el.querySelector('.slide');
    const nowEl = el.querySelector('.ruler .now'), shortEl = el.querySelector('.ruler .short');
    const tagLines = q('.tags line'), tagDots = q('.tags circle');
    // the air's way, in order: the slide, the gooseneck, the tuning slide's bow, the bell
    const groups = {
      slide: { els: q('.lit-slide'), base: BRASS },
      neck: { els: q('.lit-neck'), base: BRASS },
      bow: { els: q('.lit-bow'), base: BRASS },
      bell: { els: q('.lit-bell'), base: BRASS },
    };
    for (const g of Object.values(groups)) { g.cur = copyPal(g.base); g.to = g.base; g.at = 0; g.busy = false; }
    const sl = { x: 0, v: 0, to: 0 };
    let raf = 0, lastT = 0, labelMode = 'off', lightMode = opt.light === 'moving' ? 'moving' : 'all', disposed = false, last = null;

    function paint(g) {
      const css = KEYS.map(k => `--${k}:${rgbHex(g.cur[k])}`).join(';');
      g.els.forEach(e => { e.style.cssText = css; });
    }
    function apply() {
      slideEl.setAttribute('transform', `translate(${f(sl.x)} 0)`);
      if (labelMode === 'parts') tagEls.forEach((t, k) => {
        const dx = t.ride === true ? sl.x : t.ride === 'in' ? sl.x * 0.6 : 0;
        tagLines[k].setAttribute('x2', f(t.p[0] + dx)); tagDots[k].setAttribute('cx', f(t.p[0] + dx));
      });
    }
    function step(now) {
      raf = 0;
      if (disposed) return;
      const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016); lastT = now;
      let busy = false;
      // the slide: an arm's quick move with a soft stop (about a fifth of a second)
      if (Math.abs(sl.to - sl.x) > 1e-3 || Math.abs(sl.v) > 1e-2) {
        const w = 24, z = 0.9;
        let t = dt; while (t > 0) { const h = Math.min(t, 0.004); sl.v += (w * w * (sl.to - sl.x) - 2 * z * w * sl.v) * h; sl.x += sl.v * h; t -= h; }
        if (Math.abs(sl.to - sl.x) < 0.05 && Math.abs(sl.v) < 0.5) { sl.x = sl.to; sl.v = 0; }
        busy = true;
      }
      // the colour: each group starts at its own moment, so the light runs along the tubing as the air does
      for (const g of Object.values(groups)) {
        if (!g.busy) continue;
        if (now < g.at) { busy = true; continue; }
        let done = true;
        for (const k of KEYS) for (let c = 0; c < 3; c++) {
          const d = g.to[k][c] - g.cur[k][c];
          if (Math.abs(d) > 0.6) { g.cur[k][c] += d * Math.min(1, dt * 15); done = false; } else g.cur[k][c] = g.to[k][c];
        }
        paint(g);
        if (done) g.busy = false; else busy = true;
      }
      apply();
      if (busy) raf = requestAnimationFrame(step); else lastT = 0;
    }
    const kick = () => { if (!raf && !disposed) { lastT = 0; raf = requestAnimationFrame(step); } };
    function colorTo(name, palTo, delayMs) {
      const g = groups[name];
      g.to = palTo; g.at = performance.now() + (delayMs || 0); g.busy = true;
    }
    function showMark(m) {
      nowEl.style.display = 'none'; shortEl.style.display = 'none';
      if (!m || !(m.n >= 1 && m.n <= 7)) return;
      if (m.raised) {
        shortEl.style.display = '';
        shortEl.setAttribute('transform', `translate(${f(S.brace + slideFor(m.n, true))} 0)`);
        shortEl.querySelector('text').textContent = '♯' + m.n;
      } else {
        nowEl.style.display = '';
        nowEl.setAttribute('transform', `translate(${f(S.brace + POS[m.n - 1])} ${RY + 24})`);
        nowEl.querySelector('text').textContent = m.n;
      }
    }

    const api = {
      // A note: how far the slide goes out (mm), the note's colour, and the position to mark on the ruler
      // ({ n, raised }). null puts the slide back in and the colours back to brass.
      setNote(n) {
        last = n || null;
        const c = n && n.color ? hexRgb(n.color) : null;
        sl.to = n ? clamp(+n.slide || 0, 0, POS[6] + 5) : 0;
        const metal = c ? metalOf(c) : null, all = lightMode === 'all';
        if (!c) { for (const k of Object.keys(groups)) colorTo(k, groups[k].base, 0); }
        else {
          colorTo('slide', metal, 0);
          colorTo('neck', all ? metal : BRASS, all ? 70 : 0);
          colorTo('bow', all ? metal : BRASS, all ? 130 : 0);
          colorTo('bell', all ? metal : BRASS, all ? 200 : 0);
        }
        showMark(n && n.mark);
        kick();
      },
      setLight(mode) {
        lightMode = mode === 'moving' ? 'moving' : 'all';
        if (last) api.setNote(last);
      },
      setLabels(mode) {
        labelMode = mode === 'positions' || mode === 'parts' ? mode : 'off';
        el.classList.toggle('show-positions', labelMode === 'positions');
        el.classList.toggle('show-parts', labelMode === 'parts');
        el.setAttribute('viewBox', VB[labelMode].join(' '));
        apply();
      },
      get labels() { return labelMode; },
      idealHeight(width) { const vb = VB[labelMode]; return width * vb[3] / vb[2]; },
      resize() {},
      // (jump straight to the end of every move: for screenshots)
      settle() {
        sl.x = sl.to; sl.v = 0;
        for (const g of Object.values(groups)) { g.cur = copyPal(g.to); g.busy = false; paint(g); }
        apply();
      },
      info() { return { slide: +sl.x.toFixed(1), labels: labelMode, light: lightMode }; },
      dispose() { disposed = true; if (raf) cancelAnimationFrame(raf); root.remove(); },
      element: root,
    };
    Object.values(groups).forEach(paint);
    apply();
    api.setLabels(opt.labels);
    return api;
  }

  // slideFor(n, raised): how far out (mm) the slide is in position n (1 to 7), or a little short of it
  window.Trombone2D = { createTrombone, POSITIONS: POS.slice(), slideFor };
})();
