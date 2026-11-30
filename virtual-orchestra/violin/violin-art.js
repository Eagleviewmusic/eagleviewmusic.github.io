/* ==========================================================================
   Virtual Violin — violin-art.js
   The drawing: a full-size (4/4) violin seen from the front, standing on its
   end with the scroll at the top, its bow, and the close-up of the
   fingerboard. Everything is SVG markup built from measurements.

   UNITS ARE MILLIMETRES of a real violin: y runs from the top of the scroll
   (0) to the bottom edge of the body (595), x from the centre line (G string
   on the left, E string on the right, as you see a violin facing you).
   The page draws the whole violin at about 1 px a millimetre and the close-up
   at 4 px a millimetre, from the same numbers.

   KEEP IT A VIOLIN. A viola is drawn the same way and looks much the same, so
   the things that say "violin" are kept on purpose: the measurements in M
   (body 356 long, bouts 168 / 110 / 208, string length 325: a viola's body is
   longer and wider for its neck), the slim waist and pegbox, the golden-amber
   varnish, and the fine tuner on the E string. A viola gets its own copy of M
   and its own colours; the code below only reads them.
   ========================================================================== */
const ViolinArt = (() => {
  const M = {
    nut: 109,            // where the strings leave the nut: the top of the fingerboard
    stringLength: 325,   // nut to bridge
    bodyTop: 239,        // the top edge of the body
    bodyLength: 356,
    boardEnd: 379,       // the fingerboard is 270 long
    boardNutHalf: 11.9,  // half its width at the nut (23.8) ...
    boardEndHalf: 21,    // ... and at its end (42)
    bridge: 434,         // 195 down the body, at the notches of the f-holes
    fret: 489,           // the tailpiece's fret, where the strings end
    bow: 409,            // where the bow's hair crosses, between fingerboard and bridge
    nutSpan: 16.4,       // G string to E string at the nut ...
    bridgeSpan: 33.6,    // ... at the bridge ...
    fretSpan: 27,        // ... and at the tailpiece
    strings: 4,
    hair: 650,           // the bow's hair, tip to frog
  };
  const STRING_WIDTH = [1.25, 1.05, 0.9, 0.62];   // G is the thickest (wound), E a bare steel wire
  // The pegs, from the nut up: G (left), E (right), D (left), A (right)
  const PEGS = [{ y: 91, side: -1, x: -5.5 }, { y: 62, side: -1, x: -4 }, { y: 48, side: 1, x: 4 }, { y: 77, side: 1, x: 5.5 }];

  const r1 = v => Math.round(v * 10) / 10;
  const lerp = (a, b, t) => a + (b - a) * t;
  const spread = s => (s - (M.strings - 1) / 2) / (M.strings - 1);   // -0.5 (G) … 0.5 (E)

  // Where string s is at height y, between the nut and the tailpiece
  function stringX(s, y) {
    const o = spread(s);
    if (y <= M.bridge) return o * lerp(M.nutSpan, M.bridgeSpan, (y - M.nut) / M.stringLength);
    return o * lerp(M.bridgeSpan, M.fretSpan, (y - M.bridge) / (M.fret - M.bridge));
  }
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
  // The outline, from the top edge at the neck (0 = the body's top edge): upper bout 168 wide, the corner,
  // the waist (C bout) 110 wide, the corner, lower bout 208 wide, and round the bottom.
  const BODY = mirrored([0, 0], [
    [15, 0], [35, 0.5, 52, 5, 64, 16], [76, 27, 84, 44, 84, 63], [84, 80, 79.5, 96, 75.5, 108],
    [74, 113, 74.5, 120.5, 80.5, 125.5], [80, 128.5],
    [71, 128.5, 62.5, 135, 58.5, 147], [55, 157, 54.5, 172, 57, 184], [59.5, 197, 71, 208, 94, 209.5], [94.5, 212.5],
    [88, 213.5, 85.5, 219, 87, 227], [90, 241, 104, 262, 104, 288], [104, 318, 86, 343, 55, 352], [38, 356, 18, 356, 0, 356],
  ]);

  const bez = (p, t) => {
    const u = 1 - t;
    return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]);
  };
  /* The right-hand f-hole (the left is its mirror): the small upper eye near the centre, the stem leaning
     outward as it goes down past the notches at the bridge line (195), the big lower eye further out.
     Its centre line is swept with a width that is thin in the two hooks and full in the stem. */
  function fHole() {
    const line = [
      [[24.3, 165], [24, 157.5], [30.5, 154], [35, 160]],
      [[35, 160], [39, 165.5], [39.5, 181], [41, 195]],
      [[41, 195], [42.5, 209], [42.5, 225], [46.5, 231.5]],
      [[46.5, 231.5], [51, 238.5], [57.6, 238], [57, 230]],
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
      const e = Math.max(0, Math.min(1, (t - 0.07) / 0.4)), w = 1 + 2.75 * e * e * (3 - 2 * e);
      left.push([r1(p[0] - dy * w), r1(p[1] + dx * w)]);
      right.push([r1(p[0] + dy * w), r1(p[1] - dx * w)]);
    });
    return `<path d="M${left.join('L')}L${right.reverse().join('L')}Z" />
      <circle cx="24.2" cy="165.4" r="3.7" /><circle cx="57.2" cy="229.6" r="5.4" />
      <path d="M37.6,193.4 L35.4,195 L37.6,196.6 Z M44.7,193.6 L46.9,195.2 L44.7,196.8 Z" />`;
  }

  function body() {
    let grain = '';
    for (let x = -103; x <= 103; x += 1.9) grain += `M${r1(x)},0V356`;
    const top = M.bodyTop;
    return `
      <circle cx="0" cy="${top + 357.5}" r="5.6" fill="#17171a" />
      <g transform="translate(0 ${top})">
        <path d="${BODY}" fill="url(#vaVarnish)" />
        <g clip-path="url(#vaBodyClip)">
          <path d="${grain}" fill="none" stroke="#4a1f08" stroke-width="0.35" opacity="0.16" />
          <ellipse cx="-30" cy="292" rx="40" ry="52" fill="#fff0c2" opacity="0.26" filter="url(#vaSofter)" />
          <ellipse cx="-34" cy="70" rx="26" ry="38" fill="#fff0c2" opacity="0.2" filter="url(#vaSofter)" />
          <path d="${BODY}" fill="url(#vaEdgeShade)" />
          <path d="${BODY}" fill="none" stroke="#2a1508" stroke-width="10" />
          <path d="${BODY}" fill="none" stroke="#c9843e" stroke-width="8.2" />
          <path d="${BODY}" fill="none" stroke="#e7b06a" stroke-width="3" opacity="0.55" />
        </g>
        <path d="${BODY}" fill="none" stroke="#3b1b09" stroke-width="1" stroke-linejoin="round" />
        <g fill="#150a04" stroke="#5d2c10" stroke-width="0.5">
          ${fHole()}<g transform="scale(-1 1)">${fHole()}</g>
        </g>
      </g>
      <rect x="-17.5" y="${top + 351.6}" width="35" height="4.8" rx="1.2" fill="#1b1b1f" stroke="#000" stroke-width="0.4" />`;
  }

  /* ---------------- the head: scroll, pegbox, pegs ---------------- */
  function peg(p, s) {
    const d = p.side, wall = 11.5;
    // the shaft's far end peeps out of the other cheek; the head is a flat ebony grip with a pip on its end
    return `<g transform="translate(0 ${p.y}) scale(${d} 1)">
      <rect x="${-wall - 3.2}" y="-2.3" width="3.6" height="4.6" rx="1.4" fill="#1d1d21" />
      <rect x="${wall - 1}" y="-2.9" width="7" height="5.8" fill="#242428" />
      <rect x="${wall + 5}" y="-4" width="2.6" height="8" rx="1.1" fill="#3a3a41" />
      <path d="M${wall + 7.4},-3.2 C${wall + 13},-4 ${wall + 17},-8.6 ${wall + 23},-8.4 C${wall + 28.5},-8.2 ${wall + 30.5},-4 ${wall + 30.5},0
        C${wall + 30.5},4 ${wall + 28.5},8.2 ${wall + 23},8.4 C${wall + 17},8.6 ${wall + 13},4 ${wall + 7.4},3.2 Z" fill="url(#vaEbonyV)" stroke="#000" stroke-width="0.4" />
      <path d="M${wall + 13},-2.4 C${wall + 18},-5.6 ${wall + 24},-5.8 ${wall + 27.4},-2.6" fill="none" stroke="#6d6d78" stroke-width="0.9" stroke-linecap="round" opacity="0.8" />
      <circle cx="${wall + 31.6}" cy="0" r="1.7" fill="#2c2c31" stroke="#000" stroke-width="0.3" />
    </g>`;
  }
  function head() {
    const box = mirrored([0, 40], [[9.4, 40], [10.2, 60, 11.6, 88, 12.4, 104], [0, 104]]);
    const cavity = mirrored([0, 45], [[5.2, 45], [6, 62, 7.2, 86, 7.8, 100], [0, 100]]);
    let inside = '';
    PEGS.forEach((p, s) => {
      // the peg's shaft across the box, a few turns of string on it, and the string down to its slot in the nut
      inside += `<rect x="-8" y="${p.y - 2.6}" width="16" height="5.2" fill="#2b2b30" />`;
      for (let k = 0; k < 4; k++) inside += `<line x1="${r1(p.x + (k - 1.5) * 1.1 * p.side)}" y1="${p.y - 2.7}" x2="${r1(p.x + (k - 1.5) * 1.1 * p.side + 0.5)}" y2="${p.y + 2.7}" stroke="#d6dbe0" stroke-width="${STRING_WIDTH[s] * 0.8}" />`;
      inside += `<line x1="${p.x}" y1="${p.y + 2}" x2="${r1(stringX(s, M.nut))}" y2="${M.nut - 4.5}" stroke="#cfd5db" stroke-width="${STRING_WIDTH[s]}" />`;
    });
    return `
      ${PEGS.map(peg).join('')}
      <ellipse cx="0" cy="25" rx="16" ry="13.5" fill="#8a4315" stroke="#3b1b09" stroke-width="0.8" />
      <circle cx="-17.8" cy="25.5" r="5.2" fill="url(#vaScrollEye)" stroke="#3b1b09" stroke-width="0.8" />
      <circle cx="17.8" cy="25.5" r="5.2" fill="url(#vaScrollEye)" stroke="#3b1b09" stroke-width="0.8" />
      <circle cx="-18.4" cy="25.5" r="2" fill="#f0bd7a" opacity="0.7" /><circle cx="18.4" cy="25.5" r="2" fill="#f0bd7a" opacity="0.7" />
      <path d="${box}" fill="url(#vaNeckWood)" stroke="#3b1b09" stroke-width="0.8" />
      <path d="${cavity}" fill="#1a0c05" />
      <g clip-path="url(#vaCavityClip)">${inside}</g>
      <path d="${mirrored([0, 0.6], [[5.5, 0.6, 8.6, 4, 10.2, 11], [12, 18, 13, 24, 12.4, 31], [11.6, 37, 10.2, 41, 9.6, 46], [0, 46]])}" fill="url(#vaNeckWood)" stroke="#3b1b09" stroke-width="0.8" />
      <path d="M0,2 V45" stroke="#f2c58a" stroke-width="1.5" opacity="0.75" />
      <path d="M-4.2,5 C-7.6,16 -7.2,32 -4.8,45 M4.2,5 C7.6,16 7.2,32 4.8,45" fill="none" stroke="#5a2a0d" stroke-width="1.1" opacity="0.6" />
      <rect x="-12.3" y="${M.nut - 5.6}" width="24.6" height="5.6" rx="1" fill="#2f2f35" stroke="#000" stroke-width="0.4" />
      <rect x="-11.6" y="${M.nut - 5}" width="23.2" height="1.3" rx="0.6" fill="#77777f" opacity="0.8" />`;
  }

  /* ---------------- fingerboard, bridge, tailpiece, chinrest, strings ---------------- */
  function board(tapes) {
    const a = M.boardNutHalf, b = M.boardEndHalf, y0 = M.nut, y1 = M.boardEnd;
    let out = `
      <path d="M${-b - 1.5},${M.bodyTop + 2} L${b + 3},${M.bodyTop + 2} L${b + 5},${y1 + 5} L${-b + 1},${y1 + 5} Z" fill="#000" opacity="0.22" filter="url(#vaSoft)" />
      <path d="M${-a},${y0} L${a},${y0} L${b},${y1 - 1} Q0,${y1 + 2.4} ${-b},${y1 - 1} Z" fill="url(#vaBoard)" stroke="#000" stroke-width="0.5" />`;
    if (tapes) out += tapeLines(1);
    return out;
  }
  // Finger tapes, the strips a teacher sticks across a beginner's fingerboard: fingers 1, 2 (high), 3 and 4
  const TAPES = [2, 4, 5, 7];
  function tapeLines(width, map) {
    return TAPES.map(n => {
      const y = fingerY(n), h = boardHalf(y) - 0.2;
      const p = map || (v => v);
      const [xa, ya] = p([-h, y]), [xb, yb] = p([h, y]);
      return `<line x1="${r1(xa)}" y1="${r1(ya)}" x2="${r1(xb)}" y2="${r1(yb)}" stroke="#f3e7b4" stroke-width="${width}" opacity="0.7" />`;
    }).join('');
  }
  function fittings() {
    const tail = mirrored([0, 485.4], [
      [9, 485, 17, 485.6, 20.4, 487.4], [21.8, 490, 21.8, 496, 20.6, 502], [18.5, 518, 13.5, 548, 10, 572], [9.4, 580, 8.6, 588.5, 0, 588.5],
    ]);
    let slots = '';
    for (let s = 0; s < M.strings; s++) slots += `<circle cx="${r1(spread(s) * M.fretSpan)}" cy="${M.fret + 5.5}" r="1.5" fill="#000" />`;
    return `
      <rect x="-20.75" y="${M.bridge - 2.1}" width="41.5" height="4.6" rx="1" fill="#000" opacity="0.3" transform="translate(1.6 2.4)" filter="url(#vaSoft)" />
      <rect x="-20.75" y="${M.bridge - 2.3}" width="41.5" height="4.6" rx="1" fill="#e9d2a4" stroke="#7b5a2c" stroke-width="0.5" />
      <rect x="-18" y="${M.bridge - 1.2}" width="36" height="1.4" rx="0.7" fill="#fff7e1" />
      <path d="M-3,588 V594.6 M3,588 V594.6" stroke="#111" stroke-width="1.3" />
      <path d="${tail}" fill="#000" opacity="0.3" transform="translate(2.4 3)" filter="url(#vaSoft)" />
      <path d="${tail}" fill="url(#vaEbony)" stroke="#000" stroke-width="0.5" />
      <path d="M0,492 L0,586" stroke="#5c5c66" stroke-width="1.2" opacity="0.7" />
      <path d="M-20,${M.fret + 0.6} Q0,${M.fret - 1} 20,${M.fret + 0.6}" fill="none" stroke="#8c8c96" stroke-width="1.3" />
      ${slots}`;
  }
  // The fine tuner on the E string: nearly every violin has one, a viola rarely does
  function fineTuner() {
    const x = r1(spread(M.strings - 1) * M.fretSpan);
    return `<g>
      <rect x="${x - 2.6}" y="${M.fret - 9.5}" width="5.2" height="13" rx="1.6" fill="url(#vaGold)" stroke="#6b4a12" stroke-width="0.4" />
      <circle cx="${x}" cy="${M.fret + 9.5}" r="3.7" fill="url(#vaGold)" stroke="#6b4a12" stroke-width="0.5" />
      <circle cx="${x}" cy="${M.fret + 9.5}" r="1.5" fill="#8a6418" opacity="0.7" />
    </g>`;
  }
  function chinrest() {
    const d = 'M-93,552 C-94,530 -72,517 -48,518 C-28,519 -17,529 -14,545 C-12,558 0,566 14,571 C22,574 24,588 14,594 ' +
      'C-10,600 -50,600 -74,588 C-86,581 -92,567 -93,552 Z';
    return `
      <path d="${d}" fill="#000" opacity="0.32" transform="translate(2.6 3)" filter="url(#vaSoft)" />
      <path d="${d}" fill="url(#vaChin)" stroke="#000" stroke-width="0.6" />
      <path d="M-86,552 C-86,535 -67,525 -48,526 C-33,527 -24,535 -22,547 C-20,561 -33,576 -53,578 C-72,580 -86,569 -86,552 Z" fill="url(#vaChinCup)" />
      <path d="M-86,552 C-86,535 -67,525 -48,526 C-33,527 -24,535 -22,547" fill="none" stroke="#000" stroke-width="1.6" opacity="0.5" />
      <path d="M-90,546 C-88,529 -68,520 -47,521.5 C-34,522.5 -24,528 -19,538" fill="none" stroke="#9a9aa6" stroke-width="1.3" stroke-linecap="round" opacity="0.6" />
      <path d="M-70,592 C-45,598 -12,598 12,592" fill="none" stroke="#6d6d78" stroke-width="1" stroke-linecap="round" opacity="0.5" />`;
  }
  // One string, from its slot in the nut over the bridge to the tailpiece (the E string to its fine tuner)
  function stringPath(s) {
    const end = s === M.strings - 1 ? M.fret - 7 : M.fret + 5.5;
    return `M${r1(stringX(s, M.nut))},${M.nut - 4.5} L${r1(stringX(s, M.nut))},${M.nut} L${r1(stringX(s, M.bridge))},${M.bridge} L${r1(spread(s) * M.fretSpan)},${end}`;
  }
  function strings() {
    let out = '';
    for (let s = 0; s < M.strings; s++) {
      out += `<path d="${stringPath(s)}" fill="none" stroke="#3a3a40" stroke-width="${STRING_WIDTH[s] + 0.5}" opacity="0.5" transform="translate(0.5 0.6)" />
        <path d="${stringPath(s)}" fill="none" stroke="${s === M.strings - 1 ? '#f1f3f5' : '#d9dee3'}" stroke-width="${STRING_WIDTH[s]}" />`;
    }
    return out;
  }

  /* ---------------- gradients and filters the drawings use (one <defs> a page) ---------------- */
  function defs() {
    return `
      <radialGradient id="vaVarnish" gradientUnits="userSpaceOnUse" cx="0" cy="205" r="235">
        <stop offset="0" stop-color="#e8a44e" /><stop offset="0.45" stop-color="#d27f2e" /><stop offset="0.8" stop-color="#b65a1c" /><stop offset="1" stop-color="#8e3d12" />
      </radialGradient>
      <radialGradient id="vaEdgeShade" gradientUnits="userSpaceOnUse" cx="0" cy="190" r="215">
        <stop offset="0.6" stop-color="#3b1505" stop-opacity="0" /><stop offset="1" stop-color="#3b1505" stop-opacity="0.38" />
      </radialGradient>
      <linearGradient id="vaNeckWood" x1="0" x2="1"><stop offset="0" stop-color="#7a360f" /><stop offset="0.35" stop-color="#c97a34" /><stop offset="0.5" stop-color="#dd9a50" /><stop offset="0.7" stop-color="#b3621f" /><stop offset="1" stop-color="#6e2f0c" /></linearGradient>
      <radialGradient id="vaScrollEye" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stop-color="#d98d43" /><stop offset="1" stop-color="#7a360f" /></radialGradient>
      <linearGradient id="vaBoard" x1="0" x2="1"><stop offset="0" stop-color="#09090b" /><stop offset="0.3" stop-color="#26262b" /><stop offset="0.46" stop-color="#3d3d45" /><stop offset="0.72" stop-color="#1a1a1e" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <linearGradient id="vaEbony" x1="0" x2="1"><stop offset="0" stop-color="#0b0b0d" /><stop offset="0.34" stop-color="#34343b" /><stop offset="0.5" stop-color="#4b4b54" /><stop offset="0.72" stop-color="#1c1c20" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <linearGradient id="vaEbonyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3c44" /><stop offset="0.5" stop-color="#1b1b1f" /><stop offset="1" stop-color="#060607" /></linearGradient>
      <linearGradient id="vaChin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3a42" /><stop offset="0.5" stop-color="#1a1a1e" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <radialGradient id="vaChinCup" cx="0.42" cy="0.4" r="0.8"><stop offset="0" stop-color="#060607" /><stop offset="0.6" stop-color="#131317" /><stop offset="1" stop-color="#3d3d46" /></radialGradient>
      <linearGradient id="vaGold" x1="0" x2="1"><stop offset="0" stop-color="#8a6418" /><stop offset="0.35" stop-color="#f1cf73" /><stop offset="0.5" stop-color="#fff3c0" /><stop offset="0.75" stop-color="#c99a32" /><stop offset="1" stop-color="#7a5510" /></linearGradient>
      <linearGradient id="vaSilver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c858f" /><stop offset="0.35" stop-color="#eef2f5" /><stop offset="0.6" stop-color="#b3bcc5" /><stop offset="1" stop-color="#5f6872" /></linearGradient>
      <linearGradient id="vaStick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b7673a" /><stop offset="0.4" stop-color="#8a4222" /><stop offset="1" stop-color="#4b1f0e" /></linearGradient>
      <linearGradient id="vaHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf3" /><stop offset="1" stop-color="#d9cfb2" /></linearGradient>
      <radialGradient id="vaPearl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff" /><stop offset="0.5" stop-color="#cfe3ea" /><stop offset="1" stop-color="#8fa3b8" /></radialGradient>
      <filter id="vaSoft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3" /></filter>
      <filter id="vaSofter" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="13" /></filter>
      <filter id="vaGlow" x="-400%" y="-20%" width="900%" height="140%" filterUnits="objectBoundingBox"><feGaussianBlur stdDeviation="2.2" /></filter>
      <filter id="vaHalo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.6" /></filter>
      <clipPath id="vaBodyClip"><path d="${BODY}" /></clipPath>
      <clipPath id="vaCavityClip"><path d="${mirrored([0, 45], [[5.2, 45], [6, 62, 7.2, 86, 7.8, 100], [0, 104.6], ])}" /></clipPath>`;
  }

  // The whole violin, standing: everything that never changes
  function violin(o) {
    return body() + head() + board(o && o.tapes) + fittings() + strings() + fineTuner() + chinrest();
  }

  /* ---------------- the bow ----------------
     Drawn lying across the strings with the frog on the right, where the player's right hand is as you face
     the violin. In its own millimetres: the hair runs along y = 0 from the tip (x = 0) to the frog (x = 650),
     the stick lies above it (toward the scroll), closest to the hair in the middle, as a tightened bow is. */
  function bow() {
    const H = M.hair;
    const stickY = x => -(8.2 + 8.6 * Math.pow(Math.abs(x - H * 0.47) / (H * 0.53), 2.2));
    const thick = x => lerp(2.5, 4.3, Math.max(0, Math.min(1, x / H)));
    const top = [], under = [];
    for (let x = 16; x <= H + 62; x += 14) {
      const xx = Math.min(x, H + 62), y = xx > H ? stickY(H) : stickY(xx), t = thick(xx);
      top.push([r1(xx), r1(y - t)]);
      under.push([r1(xx), r1(y + t)]);
    }
    const yF = stickY(H), tF = thick(H), yT = stickY(16), tT = thick(16);
    let wind = '';
    for (let x = H - 92; x < H - 28; x += 2.2) wind += `M${r1(x)},${r1(stickY(x) - thick(x))}V${r1(stickY(x) + thick(x))}`;
    let hairs = '';
    for (let k = -1; k <= 1; k++) hairs += `M-2,${k * 0.55} H${H + 3}`;
    return `
      <path d="M-2,-1.25 H${H + 4} V1.25 H-2 Z" fill="url(#vaHair)" stroke="#a89c7c" stroke-width="0.25" />
      <path d="${hairs}" fill="none" stroke="#b9ad8c" stroke-width="0.2" opacity="0.7" />
      <path d="M${top.join('L')}L${under.reverse().join('L')}Z" fill="url(#vaStick)" stroke="#34140a" stroke-width="0.4" stroke-linejoin="round" />
      <path d="M17,${r1(yT - tT)} C6,${r1(yT - tT - 0.6)} -12,${r1(yT + 4)} -24,0.6 L-24.4,2.2 L5,2.2 C6.5,${r1(yT + 9)} 10,${r1(yT + tT + 1.5)} 18,${r1(yT + tT)} Z"
        fill="url(#vaStick)" stroke="#34140a" stroke-width="0.4" stroke-linejoin="round" />
      <path d="M-24.4,1.3 L5.4,1.3 L5.4,2.9 L-24.9,2.9 Z" fill="#fbf6e6" stroke="#8d8468" stroke-width="0.3" />
      <path d="${wind}" stroke="#dfe5ea" stroke-width="1.3" />
      <rect x="${H - 28}" y="${r1(yF - tF - 0.5)}" width="26" height="${r1(tF * 2 + 1)}" rx="1.6" fill="#1a1a1e" />
      <path d="M${H - 4},${r1(yF + tF - 0.4)} L${H + 43},${r1(yF + tF - 0.4)} L${H + 43},-2 C${H + 43},1.6 ${H + 40},3 ${H + 36},3 L${H + 9},3 L${H + 9},-1.2 L${H + 1},-1.2
        C${H - 1},-5 ${H - 4},${r1(yF + tF + 4)} ${H - 4},${r1(yF + tF - 0.4)} Z" fill="url(#vaEbonyV)" stroke="#000" stroke-width="0.4" stroke-linejoin="round" />
      <rect x="${H + 0.6}" y="-2.6" width="8.6" height="5.8" rx="0.8" fill="url(#vaSilver)" stroke="#4d555e" stroke-width="0.3" />
      <rect x="${H + 39.6}" y="${r1(yF + tF - 0.4)}" width="3.6" height="${r1(-(yF + tF) + 1.4)}" fill="url(#vaSilver)" stroke="#4d555e" stroke-width="0.3" />
      <circle cx="${H + 23}" cy="${r1((yF + tF) / 2 + 1)}" r="3.3" fill="url(#vaPearl)" stroke="#59626c" stroke-width="0.5" />
      <rect x="${H + 46}" y="${r1(yF - tF - 0.7)}" width="16.5" height="${r1(tF * 2 + 1.4)}" rx="1.4" fill="url(#vaSilver)" stroke="#4d555e" stroke-width="0.3" />
      <rect x="${H + 50.4}" y="${r1(yF - tF - 0.9)}" width="7.6" height="${r1(tF * 2 + 1.8)}" fill="#1a1a1e" />`;
  }

  /* ---------------- the close-up of the fingerboard ----------------
     The first position (the nut down past the fourth finger), `zoom` px a millimetre.
     at(x, y) turns the violin's millimetres into the close-up's px. */
  function closeup(o) {
    const Z = o.zoom, cx = o.cx, y0 = M.nut - o.above, y1 = M.nut + o.below, top = o.top || 0;
    const at = (x, y) => [cx + x * Z, top + (y - y0) * Z];
    const pt = (x, y) => at(x, y).map(r1).join(',');
    const a = M.boardNutHalf, b = boardHalf(y1), bottom = top + (y1 - y0) * Z;
    let inside = '';
    for (let s = 0; s < M.strings; s++) {
      const w = STRING_WIDTH[s] * Z * 0.62, xa = stringX(s, M.nut), xb = stringX(s, y1);
      const up = PEGS[s];   // toward its peg, off the top of the picture
      const t = (M.nut - 4.5 - y0) / (M.nut - 4.5 - up.y - 2), xTop = lerp(xa, up.x, t);
      const d = `M${pt(xTop, y0)} L${pt(xa, M.nut - 4.5)} L${pt(xa, M.nut)} L${pt(xb, y1)}`;
      inside += `<path d="${d}" fill="none" stroke="#000" stroke-width="${r1(w + 2)}" opacity="0.45" transform="translate(1.5 1.5)" />
        <path d="${d}" fill="none" stroke="${s === M.strings - 1 ? '#f4f6f8' : '#cfd5db'}" stroke-width="${r1(w)}" />
        <path d="${d}" fill="none" stroke="#ffffff" stroke-width="${r1(w * 0.3)}" opacity="0.75" transform="translate(${r1(-w * 0.2)} 0)" />`;
    }
    const boxHalf = y => lerp(12.4, 11.6, (M.nut - 5 - y) / 16);
    return {
      at, bottom,
      markup: `
        <path d="M${pt(-boxHalf(y0), y0)} L${pt(boxHalf(y0), y0)} L${pt(12.4, M.nut - 5)} L${pt(-12.4, M.nut - 5)} Z" fill="url(#vaNeckWood)" stroke="#3b1b09" stroke-width="1.5" />
        <path d="M${pt(-7.4, y0)} L${pt(7.4, y0)} L${pt(7.8, M.nut - 9)} L${pt(-7.8, M.nut - 9)} Z" fill="#1a0c05" />
        <path d="M${pt(-a, M.nut)} L${pt(a, M.nut)} L${pt(b, y1)} L${pt(-b, y1)} Z" fill="url(#vaBoard)" stroke="#000" stroke-width="1.2" />
        ${o.tapes ? tapeLines(3.2, p => at(p[0], p[1])) : ''}
        <rect x="${r1(cx - 12.3 * Z)}" y="${r1(top + (M.nut - 5.6 - y0) * Z)}" width="${r1(24.6 * Z)}" height="${r1(5.6 * Z)}" rx="3" fill="#2f2f35" stroke="#000" stroke-width="1" />
        <rect x="${r1(cx - 11.6 * Z)}" y="${r1(top + (M.nut - 5 - y0) * Z)}" width="${r1(23.2 * Z)}" height="4" rx="2" fill="#77777f" opacity="0.8" />
        ${inside}`,
    };
  }

  return { M, STRING_WIDTH, stringX, fingerY, boardHalf, spread, stringPath, defs, violin, bow, closeup, mirrored, BODY };
})();
