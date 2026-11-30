/* ==========================================================================
   Virtual Cello — cello-art.js
   The drawing: a full-size cello seen from the front, standing on its endpin
   with the scroll at the top, its bow, and the close-up of the fingerboard.
   Everything is SVG markup built from measurements.

   UNITS ARE MILLIMETRES of a real cello: y runs from the top of the scroll
   (0) down to the rubber tip of the endpin (1400), x from the centre line.
   You are looking at the cello as the audience does: the C string is on the
   left and the A string on the right. The player sits behind it, so the bow
   hand (the player's right) is on YOUR LEFT: the frog is on the left here,
   where the violin's and the viola's are on the right.
   The page draws the whole cello at about 0.45 px a millimetre and the
   close-up at 2.6 px a millimetre, from the same numbers.

   KEEP IT A CELLO. What says "cello" and is kept on purpose: the measurements
   in M (body 755 long, bouts 340 / 231 / 440, string length 685), a long slim
   neck and fingerboard on a broad body, the flat facet in the fingerboard
   under the C string, four fine tuners in the tailpiece, no chinrest, the
   endpin, a deep red-brown varnish, and a bow that is shorter and stouter
   than a violin's with a tall frog whose heel is rounded.
   The strings are drawn about twice their real thickness (a real C string is
   under 2 mm and would vanish at this size). This file shares no code with
   the violin's, the viola's or the bass's: each instrument is its own.
   ========================================================================== */
const CelloArt = (() => {
  const M = {
    nut: 200,            // where the strings leave the nut: the top of the fingerboard
    stringLength: 685,   // nut to bridge
    bodyTop: 480,        // the top edge of the body: the neck is 280 long
    bodyLength: 755,     // a full-size (4/4) cello
    boardEnd: 780,       // the fingerboard is 580 long
    boardNutHalf: 15.75, // half its width at the nut (31.5) ...
    boardEndHalf: 31.5,  // ... and at its end (63)
    bridge: 885,         // 405 down the body, at the notches of the f-holes
    fret: 1003,          // the tailpiece's fret, where the strings end
    bow: 838,            // where the bow's hair crosses, between fingerboard and bridge
    nutSpan: 22.5,       // C string to A string at the nut ...
    bridgeSpan: 48,      // ... at the bridge ...
    fretSpan: 42,        // ... and at the tailpiece
    strings: 4,
    hair: 600,           // the bow's hair, frog to tip
    bodyBottom: 1235,
    bottom: 1400,        // the lowest thing drawn: the endpin's rubber tip
  };
  const STRING_WIDTH = [3.4, 2.8, 2.3, 1.8];   // C is the thickest
  // The pegs, from the nut up: C (left), A (right), G (left), D (right). x is where the string winds on.
  const PEGS = [{ y: 168, side: -1, x: -8.4 }, { y: 116, side: -1, x: -6 }, { y: 90, side: 1, x: 5.4 }, { y: 142, side: 1, x: 8.4 }];

  const r1 = v => Math.round(v * 10) / 10;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = t => Math.max(0, Math.min(1, t));
  const spread = s => (s - (M.strings - 1) / 2) / (M.strings - 1);   // -0.5 (C) … 0.5 (A)

  // Where string s is at height y, between the nut and the tailpiece
  function stringX(s, y) {
    const o = spread(s);
    if (y <= M.bridge) return o * lerp(M.nutSpan, M.bridgeSpan, (y - M.nut) / M.stringLength);
    return o * lerp(M.bridgeSpan, M.fretSpan, (y - M.bridge) / (M.fret - M.bridge));
  }
  // Where a string ends: every string has its own fine tuner, just above the tailpiece's fret
  const stringEnd = () => M.fret - 9;
  // Where a finger stops the string n semitones above the open string
  const fingerY = n => M.nut + M.stringLength * (1 - Math.pow(2, -n / 12));
  const boardHalf = y => lerp(M.boardNutHalf, M.boardEndHalf, (y - M.nut) / (M.boardEnd - M.nut));

  /* A shape that is the same on both sides: `segs` runs down the right side from `start` (on or near the
     centre line) — each one a line [x, y] or a curve [x1, y1, x2, y2, x, y] — and comes back up the left. */
  function mirrored(start, segs) {
    let d = `M${start}`;
    segs.forEach(s => { d += (s.length === 2 ? 'L' : 'C') + s; });
    for (let i = segs.length - 1; i >= 0; i--) {
      const s = segs[i], to = i ? segs[i - 1].slice(-2) : start;
      d += s.length === 2 ? `L${-to[0]},${to[1]}` : `C${-s[2]},${s[3]} ${-s[0]},${s[1]} ${-to[0]},${to[1]}`;
    }
    return d + 'Z';
  }

  /* ---------------- the body ---------------- */
  // The outline, from the top edge at the neck (0 = the body's top edge): the round shoulders of the upper
  // bout (340 wide), the upper corner, the waist (C bout, 231 wide), the lower corner, the lower bout
  // (440 wide), and round the bottom.
  const BODY = mirrored([0, 0], [
    [23, 0], [60, 1.5, 100, 11.5, 128, 35.5], [154, 58.5, 170, 93, 170, 134], [170, 170, 162, 204, 154.5, 229],
    [151.5, 240, 153, 255, 166.5, 265], [165.5, 272],
    [147, 272, 131, 286, 122.5, 311], [115.5, 333, 115.5, 365, 119.5, 391], [124.5, 418, 149, 441, 196, 444.5], [196, 451.5],
    [182.5, 453.5, 177, 465.5, 180.5, 482], [187, 512, 220, 556, 220, 611], [220, 674, 181.5, 727, 116.5, 746.5], [80, 755, 38, 755, 0, 755],
  ]);

  const bez = (p, t) => {
    const u = 1 - t;
    return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]);
  };
  /* The right-hand f-hole (the left is its mirror): the small upper eye near the centre, the stem leaning
     outward as it goes down past the notches at the bridge line (405), the big lower eye further out.
     A cello's f-holes are 140 long, small for so big a body, and set wide apart.
     Its centre line is swept with a width that is thin in the two hooks and full in the stem. */
  function fHole() {
    const line = [
      [[48.8, 355.4], [48.3, 343.1], [61.4, 337.3], [70.3, 347.1]],
      [[70.3, 347.1], [78.4, 356.3], [79.5, 381.8], [82.6, 405]],
      [[82.6, 405], [85.5, 428.2], [85.5, 454.6], [93.6, 465.3]],
      [[93.6, 465.3], [102.7, 476.9], [115.9, 476.1], [114.7, 462.9]],
    ];
    const pts = [];
    line.forEach((seg, i) => { for (let k = i ? 1 : 0; k <= 16; k++) pts.push(bez(seg, k / 16)); });
    const along = [0];
    for (let i = 1; i < pts.length; i++) along.push(along[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = along[along.length - 1], left = [], right = [];
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / len, dy = (b[1] - a[1]) / len;
      const t = Math.min(along[i], total - along[i]) / total;
      const e = clamp01((t - 0.07) / 0.4), w = 1.9 + 3.6 * e * e * (3 - 2 * e);
      left.push([r1(p[0] - dy * w), r1(p[1] + dx * w)]);
      right.push([r1(p[0] + dy * w), r1(p[1] - dx * w)]);
    });
    return `<path d="M${left.join('L')}L${right.reverse().join('L')}Z" />
      <circle cx="48.7" cy="356.2" r="7.1" /><circle cx="115" cy="462.3" r="10.4" />
      <path d="M77.6,402 L73.2,405 L77.6,408 Z M87.7,402.3 L92.1,405.3 L87.7,408.4 Z" />`;
  }

  // The endpin: the ebony plug in the bottom of the body, its thumb screw, the steel rod and its rubber tip
  function endpin() {
    const y = M.bodyBottom;
    return `
      <rect x="-4.3" y="${y + 24}" width="8.6" height="${M.bottom - y - 44}" fill="url(#ceSteel)" stroke="#4a525b" stroke-width="0.5" />
      <path d="M-5.2,${M.bottom - 25} L5.2,${M.bottom - 25} L8.6,${M.bottom - 17} L8.6,${M.bottom - 7} Q8.6,${M.bottom} 0,${M.bottom} Q-8.6,${M.bottom} -8.6,${M.bottom - 7} L-8.6,${M.bottom - 17} Z" fill="#18181b" stroke="#000" stroke-width="0.5" />
      <path d="M-5.6,${M.bottom - 14} H5.6" stroke="#4b4b54" stroke-width="1.2" stroke-linecap="round" />
      <rect x="10" y="${y + 13.5}" width="15" height="5" rx="1.2" fill="url(#ceSilverV)" stroke="#4a525b" stroke-width="0.4" />
      <rect x="23.5" y="${y + 9.5}" width="5.4" height="13" rx="2.2" fill="url(#ceSilverV)" stroke="#4a525b" stroke-width="0.4" />
      <path d="M-14,${y - 6} L14,${y - 6} L11,${y + 24} L-11,${y + 24} Z" fill="url(#ceEbony)" stroke="#000" stroke-width="0.5" />
      <rect x="-11.6" y="${y + 20.5}" width="23.2" height="5" rx="1.2" fill="url(#ceSteel)" stroke="#4a525b" stroke-width="0.4" />`;
  }

  function body() {
    let grain = '';
    for (let x = -218; x <= 218; x += 3.7) grain += `M${r1(x)},0V${M.bodyLength}`;
    const top = M.bodyTop;
    return `
      ${endpin()}
      <g transform="translate(0 ${top})">
        <path d="${BODY}" fill="#000" opacity="0.2" transform="translate(5 7)" filter="url(#ceSoft)" />
        <path d="${BODY}" fill="url(#ceVarnish)" />
        <g clip-path="url(#ceBodyClip)">
          <path d="${grain}" fill="none" stroke="#3a1505" stroke-width="0.75" opacity="0.17" />
          <path d="M0,0V${M.bodyLength}" stroke="#3a1505" stroke-width="0.9" opacity="0.28" />
          <ellipse cx="-70" cy="610" rx="86" ry="108" fill="#ffe2b0" opacity="0.26" filter="url(#ceSofter)" />
          <ellipse cx="-74" cy="140" rx="56" ry="78" fill="#ffe2b0" opacity="0.2" filter="url(#ceSofter)" />
          <ellipse cx="96" cy="640" rx="60" ry="96" fill="#3a1203" opacity="0.14" filter="url(#ceSofter)" />
          <path d="${BODY}" fill="url(#ceEdgeShade)" />
          <path d="${BODY}" fill="none" stroke="#241006" stroke-width="21" />
          <path d="${BODY}" fill="none" stroke="#a65a26" stroke-width="16.6" />
          <path d="${BODY}" fill="none" stroke="#d99a5c" stroke-width="6" opacity="0.5" />
        </g>
        <path d="${BODY}" fill="none" stroke="#2c1307" stroke-width="2" stroke-linejoin="round" />
        <g fill="#130903" stroke="#4a2008" stroke-width="1">
          ${fHole()}<g transform="scale(-1 1)">${fHole()}</g>
        </g>
        <path d="M-52,360 L-49,352 M52,360 L55,352" stroke="#e0a468" stroke-width="1" opacity="0.4" />
      </g>
      <rect x="-27" y="${M.bodyBottom - 8.5}" width="54" height="9.5" rx="2.2" fill="#1b1b1f" stroke="#000" stroke-width="0.6" />
      <rect x="-24" y="${M.bodyBottom - 7.4}" width="48" height="2" rx="1" fill="#5c5c66" opacity="0.7" />`;
  }

  /* ---------------- the head: scroll, pegbox, pegs ---------------- */
  const boxHalf = y => lerp(16.5, 20.6, clamp01((y - 70) / 124.5));   // the pegbox's outer face
  function peg(p) {
    const d = p.side, wall = boxHalf(p.y);
    // the shaft's far end peeps out of the other cheek; the head is a flat ebony grip with a pip on its end
    return `<g transform="translate(0 ${p.y}) scale(${d} 1)">
      <rect x="${r1(-wall - 5)}" y="-3.6" width="5.8" height="7.2" rx="2.2" fill="#1d1d21" />
      <rect x="${r1(wall - 2)}" y="-4.6" width="12.4" height="9.2" fill="#242428" />
      <rect x="${r1(wall + 8.6)}" y="-6.4" width="4.2" height="12.8" rx="1.8" fill="#3a3a41" />
      <path d="M${r1(wall + 12.4)},-5.1 C${r1(wall + 21)},-6.4 ${r1(wall + 27.5)},-13.8 ${r1(wall + 37)},-13.5 C${r1(wall + 46)},-13.2 ${r1(wall + 49.4)},-6.4 ${r1(wall + 49.4)},0
        C${r1(wall + 49.4)},6.4 ${r1(wall + 46)},13.2 ${r1(wall + 37)},13.5 C${r1(wall + 27.5)},13.8 ${r1(wall + 21)},6.4 ${r1(wall + 12.4)},5.1 Z" fill="url(#ceEbonyV)" stroke="#000" stroke-width="0.6" />
      <path d="M${r1(wall + 21)},-3.9 C${r1(wall + 29)},-9 ${r1(wall + 39)},-9.4 ${r1(wall + 44.4)},-4.2" fill="none" stroke="#70707b" stroke-width="1.5" stroke-linecap="round" opacity="0.8" />
      <circle cx="${r1(wall + 51.2)}" cy="0" r="2.7" fill="#2c2c31" stroke="#000" stroke-width="0.5" />
    </g>`;
  }
  // The pegbox's hollow, where the strings wind on to the pegs
  const CAVITY = [[9.4, 80], [10.6, 112, 12.4, 160, 13.2, 187]];
  function head() {
    const box = mirrored([0, 70], [[16.5, 70], [17.7, 110, 19.6, 165, 20.6, 194.5], [0, 194.5]]);
    const cavity = mirrored([0, 80], [...CAVITY, [0, 187]]);
    let inside = '';
    PEGS.forEach((p, s) => {
      // the peg's shaft across the box, a few turns of string on it, and the string down to its slot in the nut
      inside += `<rect x="-14" y="${r1(p.y - 4.5)}" width="28" height="9" fill="#2b2b30" />`;
      for (let k = 0; k < 4; k++) inside += `<line x1="${r1(p.x + (k - 1.5) * 1.9 * p.side)}" y1="${r1(p.y - 4.7)}" x2="${r1(p.x + (k - 1.5) * 1.9 * p.side + 0.8)}" y2="${r1(p.y + 4.7)}" stroke="#d6dbe0" stroke-width="${r1(STRING_WIDTH[s] * 0.55)}" />`;
      inside += `<line x1="${p.x}" y1="${p.y + 3}" x2="${r1(stringX(s, M.nut))}" y2="${M.nut - 7}" stroke="#cfd5db" stroke-width="${r1(STRING_WIDTH[s] * 0.8)}" />`;
    });
    return `
      ${PEGS.map(peg).join('')}
      <ellipse cx="0" cy="43.5" rx="28.5" ry="25" fill="#6a2a0f" stroke="#2c1307" stroke-width="1.5" />
      <path d="M-25,34 C-20,24 -12,19 0,18 C12,19 20,24 25,34" fill="none" stroke="#2c1307" stroke-width="1.2" opacity="0.55" />
      <circle cx="-31.4" cy="44.5" r="9.2" fill="url(#ceScrollEye)" stroke="#2c1307" stroke-width="1.5" />
      <circle cx="31.4" cy="44.5" r="9.2" fill="url(#ceScrollEye)" stroke="#2c1307" stroke-width="1.5" />
      <circle cx="-32.6" cy="44.5" r="3.6" fill="#dc9d62" opacity="0.7" /><circle cx="32.6" cy="44.5" r="3.6" fill="#dc9d62" opacity="0.7" />
      <path d="${box}" fill="url(#ceNeckWood)" stroke="#2c1307" stroke-width="1.5" />
      <path d="${cavity}" fill="#170a04" />
      <g clip-path="url(#ceCavityClip)">${inside}</g>
      <path d="${mirrored([0, 1], [[9.8, 1, 15.4, 7.2, 18.2, 19.6], [21.5, 32.2, 23.2, 43.4, 22, 55.6], [20.6, 66, 18, 73.6, 17, 82.4], [0, 82.4]])}" fill="url(#ceNeckWood)" stroke="#2c1307" stroke-width="1.5" />
      <path d="M0,3.6 V80.4" stroke="#e3ad70" stroke-width="2.7" opacity="0.75" />
      <path d="M-7.4,9 C-13.6,28.6 -12.8,57.4 -8.5,80.6 M7.4,9 C13.6,28.6 12.8,57.4 8.5,80.6" fill="none" stroke="#48200a" stroke-width="1.9" opacity="0.6" />
      <rect x="-16.4" y="${M.nut - 8}" width="32.8" height="8" rx="1.5" fill="#2f2f35" stroke="#000" stroke-width="0.6" />
      <rect x="-15.4" y="${M.nut - 7.1}" width="30.8" height="2" rx="1" fill="#77777f" opacity="0.8" />`;
  }

  /* ---------------- fingerboard, bridge, tailpiece, strings ---------------- */
  function board(tapes) {
    const a = M.boardNutHalf, b = M.boardEndHalf, y0 = M.nut, y1 = M.boardEnd;
    let out = `
      <path d="M${-b + 4},${M.bodyTop + 4} L${b + 7},${M.bodyTop + 4} L${b + 10},${y1 + 10} L${-b + 5},${y1 + 10} Z" fill="#000" opacity="0.24" filter="url(#ceSoft)" />
      <path d="M${-a},${y0} L${a},${y0} L${b},${y1 - 1.5} Q0,${y1 + 4.5} ${-b},${y1 - 1.5} Z" fill="url(#ceBoard)" stroke="#000" stroke-width="0.8" />
      <path d="M${r1(-a * 0.36)},${y0 + 2} L${r1(-b * 0.36)},${y1 - 1}" stroke="#63636e" stroke-width="1.1" opacity="0.6" />`;   // the flat facet under the C string
    if (tapes) out += tapeLines(2.3);
    return out;
  }
  // Finger tapes, the strips a teacher sticks across a beginner's fingerboard: fingers 1, 3 and 4
  const TAPES = [2, 4, 5];
  function tapeLines(width, map) {
    return TAPES.map(n => {
      const y = fingerY(n), h = boardHalf(y) - 0.3;
      const p = map || (v => v);
      const [xa, ya] = p([-h, y]), [xb, yb] = p([h, y]);
      return `<line x1="${r1(xa)}" y1="${r1(ya)}" x2="${r1(xb)}" y2="${r1(yb)}" stroke="#f3e7b4" stroke-width="${width}" opacity="0.72" />`;
    }).join('');
  }
  function fittings() {
    const tail = mirrored([0, 992], [
      [16, 991.3, 31, 992.6, 36.6, 996], [39.2, 1001, 39.2, 1012, 37.2, 1024], [33, 1056, 23, 1140, 17.6, 1188], [16.6, 1204, 14.6, 1218, 0, 1218],
    ]);
    const tailBottom = 1218;
    let slots = '';
    for (let s = 0; s < M.strings; s++) slots += `<rect x="${r1(spread(s) * M.fretSpan - 1.6)}" y="${M.fret + 26}" width="3.2" height="9" rx="1.6" fill="#000" opacity="0.8" />`;
    return `
      <rect x="-46" y="${M.bridge - 4.4}" width="92" height="10.4" rx="2.2" fill="#000" opacity="0.32" transform="translate(4 5.5)" filter="url(#ceSoft)" />
      <rect x="-46" y="${M.bridge - 4.6}" width="92" height="10.4" rx="2.2" fill="url(#ceMaple)" stroke="#73522a" stroke-width="0.9" />
      <rect x="-33" y="${M.bridge - 2.6}" width="66" height="3.6" rx="1.8" fill="#fff8e4" />
      <path d="M-6,${tailBottom - 6} V${M.bodyBottom + 2} M6,${tailBottom - 6} V${M.bodyBottom + 2}" stroke="#101012" stroke-width="2.6" />
      <path d="${tail}" fill="#000" opacity="0.32" transform="translate(5 6.5)" filter="url(#ceSoft)" />
      <path d="${tail}" fill="url(#ceEbony)" stroke="#000" stroke-width="0.8" />
      <path d="M0,1012 L0,1212" stroke="#5c5c66" stroke-width="2.2" opacity="0.6" />
      <path d="M-36,${M.fret + 1} Q0,${M.fret - 2} 36,${M.fret + 1}" fill="none" stroke="#8c8c96" stroke-width="2.4" />
      ${slots}`;
  }
  // The four fine tuners built in to the tailpiece: a cellist tunes with these far more than with the pegs
  function fineTuners() {
    let out = '';
    for (let s = 0; s < M.strings; s++) {
      const x = r1(spread(s) * M.fretSpan);
      out += `<rect x="${r1(x - 3.4)}" y="${M.fret - 14}" width="6.8" height="20" rx="2.2" fill="#1c1c20" stroke="#000" stroke-width="0.5" />
        <rect x="${r1(x - 1.3)}" y="${M.fret - 12}" width="2.6" height="6" rx="1.2" fill="#8d8d97" />
        <circle cx="${x}" cy="${M.fret + 16.5}" r="5.3" fill="url(#ceGold)" stroke="#6b4a12" stroke-width="0.7" />
        <circle cx="${x}" cy="${M.fret + 16.5}" r="2.1" fill="#8a6418" opacity="0.75" />`;
    }
    return out;
  }
  // One string, from its slot in the nut over the bridge to its fine tuner
  function stringPath(s) {
    return `M${r1(stringX(s, M.nut))},${M.nut - 7} L${r1(stringX(s, M.nut))},${M.nut} L${r1(stringX(s, M.bridge))},${M.bridge} L${r1(spread(s) * M.fretSpan)},${stringEnd(s)}`;
  }
  // The two low strings are wound in tungsten and silver, a shade darker than the two above them
  const stringColor = s => s < 2 ? '#cdd3d9' : '#e2e6ea';
  function strings() {
    let out = '';
    for (let s = 0; s < M.strings; s++) {
      const xb = stringX(s, M.bridge + 30), xe = spread(s) * M.fretSpan;
      out += `<path d="${stringPath(s)}" fill="none" stroke="#2c2c31" stroke-width="${STRING_WIDTH[s] + 1.1}" opacity="0.5" transform="translate(1.1 1.4)" />
        <path d="${stringPath(s)}" fill="none" stroke="${stringColor(s)}" stroke-width="${STRING_WIDTH[s]}" />
        <path d="M${r1(xb)},${M.bridge + 30} L${r1(xe)},${stringEnd(s)}" fill="none" stroke="#7a2136" stroke-width="${STRING_WIDTH[s]}" />`;   // the silk at the tailpiece end
    }
    return out;
  }

  /* ---------------- gradients and filters the drawings use (one <defs> a page) ---------------- */
  function defs() {
    return `
      <radialGradient id="ceVarnish" gradientUnits="userSpaceOnUse" cx="0" cy="430" r="505">
        <stop offset="0" stop-color="#cf8442" /><stop offset="0.42" stop-color="#ad5a25" /><stop offset="0.78" stop-color="#873816" /><stop offset="1" stop-color="#5e230c" />
      </radialGradient>
      <radialGradient id="ceEdgeShade" gradientUnits="userSpaceOnUse" cx="0" cy="405" r="455">
        <stop offset="0.58" stop-color="#2a0e03" stop-opacity="0" /><stop offset="1" stop-color="#2a0e03" stop-opacity="0.42" />
      </radialGradient>
      <linearGradient id="ceNeckWood" x1="0" x2="1"><stop offset="0" stop-color="#5c240a" /><stop offset="0.35" stop-color="#a75c26" /><stop offset="0.5" stop-color="#c88142" /><stop offset="0.7" stop-color="#914a18" /><stop offset="1" stop-color="#521f08" /></linearGradient>
      <radialGradient id="ceScrollEye" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stop-color="#c0753a" /><stop offset="1" stop-color="#5e240a" /></radialGradient>
      <linearGradient id="ceBoard" x1="0" x2="1"><stop offset="0" stop-color="#09090b" /><stop offset="0.3" stop-color="#26262b" /><stop offset="0.46" stop-color="#3d3d45" /><stop offset="0.72" stop-color="#1a1a1e" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <linearGradient id="ceEbony" x1="0" x2="1"><stop offset="0" stop-color="#0b0b0d" /><stop offset="0.34" stop-color="#34343b" /><stop offset="0.5" stop-color="#4b4b54" /><stop offset="0.72" stop-color="#1c1c20" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <linearGradient id="ceEbonyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3c44" /><stop offset="0.5" stop-color="#1b1b1f" /><stop offset="1" stop-color="#060607" /></linearGradient>
      <linearGradient id="ceMaple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1dcb0" /><stop offset="0.6" stop-color="#dfc391" /><stop offset="1" stop-color="#b8975f" /></linearGradient>
      <linearGradient id="ceGold" x1="0" x2="1"><stop offset="0" stop-color="#8a6418" /><stop offset="0.35" stop-color="#f1cf73" /><stop offset="0.5" stop-color="#fff3c0" /><stop offset="0.75" stop-color="#c99a32" /><stop offset="1" stop-color="#7a5510" /></linearGradient>
      <linearGradient id="ceSteel" x1="0" x2="1"><stop offset="0" stop-color="#5f6872" /><stop offset="0.35" stop-color="#eef2f5" /><stop offset="0.6" stop-color="#b3bcc5" /><stop offset="1" stop-color="#4d555e" /></linearGradient>
      <linearGradient id="ceSilverV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c858f" /><stop offset="0.35" stop-color="#eef2f5" /><stop offset="0.6" stop-color="#b3bcc5" /><stop offset="1" stop-color="#5f6872" /></linearGradient>
      <linearGradient id="ceStick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b0613a" /><stop offset="0.4" stop-color="#7f3a1e" /><stop offset="1" stop-color="#40190b" /></linearGradient>
      <linearGradient id="ceHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf3" /><stop offset="1" stop-color="#d6ccae" /></linearGradient>
      <radialGradient id="cePearl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff" /><stop offset="0.5" stop-color="#cfe3ea" /><stop offset="1" stop-color="#8fa3b8" /></radialGradient>
      <filter id="ceSoft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6" /></filter>
      <filter id="ceSofter" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
      <clipPath id="ceBodyClip"><path d="${BODY}" /></clipPath>
      <clipPath id="ceCavityClip"><path d="${mirrored([0, 80], [...CAVITY, [0, 196]])}" /></clipPath>`;
  }

  // The whole cello, standing: everything that never changes
  function cello(o) {
    return body() + head() + board(o && o.tapes) + fittings() + strings() + fineTuners();
  }

  /* ---------------- the bow ----------------
     Drawn lying across the strings with the frog on the LEFT, where the cellist's right hand is as you face
     the cello. In its own millimetres: the hair runs along y = 0 from the frog (x = 0) to the tip (x = 600),
     the stick lies above it (toward the scroll), closest to the hair in the middle, as a tightened bow is.
     A cello bow is shorter than a violin's and a good deal heavier: a stout stick, a broad ribbon of hair,
     a tall frog with a rounded heel (its bottom corner, far left), and a head that is tall and blunt. */
  function bow() {
    const H = M.hair, G0 = 23;   // G0: how far the stick's centre is above the hair at the frog and at the head
    const gap = x => G0 - 12.4 * Math.pow(Math.sin(Math.PI * clamp01(x / H)), 1.6);
    const thick = x => lerp(5, 3.2, clamp01(x / H));   // half the stick's thickness
    const top = [], under = [];
    for (let x = -52; x < H - 29; x += 11) {
      top.push([r1(x), r1(-gap(x) - thick(x))]);
      under.push([r1(x), r1(-gap(x) + thick(x))]);
    }
    top.push([H - 29, r1(-gap(H - 29) - thick(H - 29))]);   // the stick runs in to the head here
    under.push([H - 29, r1(-gap(H - 29) + thick(H - 29))]);
    const a = r1(-G0 + thick(0));           // the top of the frog, against the stick
    const yT = -G0, tT = thick(H);          // the stick where it runs in to the head
    let wind = '';
    for (let x = 31; x < 96; x += 2.6) wind += `M${r1(x)},${r1(-gap(x) - thick(x) - 0.5)}V${r1(-gap(x) + thick(x) + 0.5)}`;
    let hairs = '';
    for (let k = -1; k <= 1; k++) hairs += `M-4,${r1(k * 0.85)} H${H + 4}`;
    return `
      <path d="M-6,-1.9 H${H + 5} V1.9 H-6 Z" fill="url(#ceHair)" stroke="#a89c7c" stroke-width="0.4" />
      <path d="${hairs}" fill="none" stroke="#b9ad8c" stroke-width="0.3" opacity="0.7" />
      <path d="M${top.join('L')}L${under.reverse().join('L')}Z" fill="url(#ceStick)" stroke="#2e1108" stroke-width="0.6" stroke-linejoin="round" />
      <path d="M${H - 30},${r1(-gap(H - 30) - thick(H - 30))} C${H - 14},${r1(yT - tT - 1.4)} ${H + 3},${r1(yT - tT - 1.8)} ${H + 10.5},${r1(yT + 1.6)}
        C${H + 15.5},${r1(yT + 8)} ${H + 21},-7 ${H + 28.5},-0.8 L${H + 28.8},2.6 L${H - 6.4},2.6
        C${H - 6.8},-7 ${H - 10},${r1(yT + tT + 3.4)} ${H - 19},${r1(yT + tT + 0.7)} C${H - 23},${r1(yT + tT - 0.2)} ${H - 27},${r1(-gap(H - 30) + thick(H - 30))} ${H - 30},${r1(-gap(H - 30) + thick(H - 30))} Z"
        fill="url(#ceStick)" stroke="#2e1108" stroke-width="0.6" stroke-linejoin="round" />
      <path d="M${H - 4},${r1(yT - tT + 1.4)} C${H + 3},${r1(yT - tT + 1.6)} ${H + 7},${r1(yT + 1)} ${H + 9.4},${r1(yT + 6)}" fill="none" stroke="#d99a6c" stroke-width="1" stroke-linecap="round" opacity="0.6" />
      <path d="M${H - 7},1.5 L${H + 28},1.5 L${H + 29.8},-1.5 L${H + 31.2},-0.7 L${H + 29.6},4.2 L${H - 7},4.2 Z" fill="#fbf6e6" stroke="#8d8468" stroke-width="0.4" stroke-linejoin="round" />
      <rect x="4" y="${r1(-G0 - thick(4) - 0.9)}" width="28" height="${r1(thick(4) * 2 + 1.8)}" rx="2.2" fill="#1a1a1e" />
      <path d="${wind}" stroke="#dfe5ea" stroke-width="1.7" />
      <path d="M-52,${a} L5.5,${a} C1.5,${r1(a + 3)} -7,${r1(a + 5.6)} -6.6,-8.6 C-6.3,-6.6 -3.2,-5.7 0.4,-5.6 L0.4,3.8 L-43,3.8 Q-52,3.8 -52,-5.2 Z"
        fill="url(#ceEbonyV)" stroke="#000" stroke-width="0.6" stroke-linejoin="round" />
      <rect x="-51" y="${r1(a - 0.9)}" width="55" height="1.7" fill="url(#ceSilverV)" />
      <path d="M-50.6,${r1(a + 1)} L-50.6,-5.2 Q-50.6,2.4 -43,2.4 L-37,2.4" fill="none" stroke="#c6ced6" stroke-width="2.6" />
      <path d="M-36,3 H-11" stroke="#d7e6ee" stroke-width="1.5" />
      <rect x="-10.4" y="-6" width="11.2" height="10.2" rx="1.1" fill="url(#ceSilverV)" stroke="#4d555e" stroke-width="0.5" />
      <circle cx="-28" cy="${r1(a / 2 + 1.6)}" r="5.6" fill="url(#ceSilverV)" stroke="#4d555e" stroke-width="0.5" />
      <circle cx="-28" cy="${r1(a / 2 + 1.6)}" r="4" fill="url(#cePearl)" stroke="#59626c" stroke-width="0.5" />
      <rect x="-57.5" y="${r1(-G0 - 6)}" width="5.6" height="12" rx="1.1" fill="url(#ceSilverV)" stroke="#4d555e" stroke-width="0.4" />
      <rect x="-65" y="${r1(-G0 - 6.2)}" width="7.6" height="12.4" fill="#1a1a1e" />
      <rect x="-71" y="${r1(-G0 - 6)}" width="6.2" height="12" rx="1.6" fill="url(#ceSilverV)" stroke="#4d555e" stroke-width="0.4" />`;
  }

  /* ---------------- the close-up of the fingerboard ----------------
     The first position (the nut down past the stretched fourth finger), `zoom` px a millimetre.
     at(x, y) turns the cello's millimetres into the close-up's px. */
  function closeup(o) {
    const Z = o.zoom, cx = o.cx, y0 = M.nut - o.above, y1 = M.nut + o.below, top = o.top || 0;
    const at = (x, y) => [cx + x * Z, top + (y - y0) * Z];
    const pt = (x, y) => at(x, y).map(r1).join(',');
    const a = M.boardNutHalf, b = boardHalf(y1), bottom = top + (y1 - y0) * Z;
    let inside = '';
    for (let s = 0; s < M.strings; s++) {
      const w = STRING_WIDTH[s] * Z * 0.5, xa = stringX(s, M.nut), xb = stringX(s, y1);
      const up = PEGS[s];   // toward its peg, off the top of the picture
      const t = (M.nut - 7 - y0) / (M.nut - 7 - up.y - 3), xTop = lerp(xa, up.x, t);
      const d = `M${pt(xTop, y0)} L${pt(xa, M.nut - 7)} L${pt(xa, M.nut)} L${pt(xb, y1)}`;
      inside += `<path d="${d}" fill="none" stroke="#000" stroke-width="${r1(w + 2)}" opacity="0.45" transform="translate(1.5 1.5)" />
        <path d="${d}" fill="none" stroke="${stringColor(s)}" stroke-width="${r1(w)}" />
        <path d="${d}" fill="none" stroke="#ffffff" stroke-width="${r1(w * 0.3)}" opacity="0.75" transform="translate(${r1(-w * 0.2)} 0)" />`;
    }
    return {
      at, bottom,
      markup: `
        <path d="M${pt(-boxHalf(y0), y0)} L${pt(boxHalf(y0), y0)} L${pt(20.6, M.nut - 6)} L${pt(-20.6, M.nut - 6)} Z" fill="url(#ceNeckWood)" stroke="#2c1307" stroke-width="1.5" />
        <path d="M${pt(-12.9, y0)} L${pt(12.9, y0)} L${pt(13.2, M.nut - 13)} L${pt(-13.2, M.nut - 13)} Z" fill="#170a04" />
        <path d="M${pt(-a, M.nut)} L${pt(a, M.nut)} L${pt(b, y1)} L${pt(-b, y1)} Z" fill="url(#ceBoard)" stroke="#000" stroke-width="1.2" />
        <path d="M${pt(-a * 0.36, M.nut)} L${pt(-b * 0.36, y1)}" stroke="#63636e" stroke-width="1.6" opacity="0.6" />
        ${o.tapes ? tapeLines(3.2, p => at(p[0], p[1])) : ''}
        <rect x="${r1(cx - 16.4 * Z)}" y="${r1(top + (M.nut - 8 - y0) * Z)}" width="${r1(32.8 * Z)}" height="${r1(8 * Z)}" rx="3" fill="#2f2f35" stroke="#000" stroke-width="1" />
        <rect x="${r1(cx - 15.4 * Z)}" y="${r1(top + (M.nut - 7.1 - y0) * Z)}" width="${r1(30.8 * Z)}" height="4" rx="2" fill="#77777f" opacity="0.8" />
        ${inside}`,
    };
  }

  return { M, STRING_WIDTH, stringX, stringEnd, fingerY, boardHalf, spread, stringPath, defs, cello, bow, closeup, mirrored, BODY };
})();
