/* ==========================================================================
   Virtual Viola — viola-art.js
   The drawing: a 16-inch viola seen from the front, standing on its end with
   the scroll at the top, its bow, and the close-up of the fingerboard.
   Everything is SVG markup built from measurements.

   UNITS ARE MILLIMETRES of a real viola: y runs from the top of the scroll
   (0) to the bottom edge of the body (678), x from the centre line (C string
   on the left, A string on the right, as you see a viola facing you).
   The page draws the whole viola at about 0.9 px a millimetre and the
   close-up at 3.7 px a millimetre, from the same numbers.

   KEEP IT A VIOLA. It is the Virtual Violin's sister (virtual-violin/
   violin-art.js, drawn the same way) and the two look much alike, so the
   things that say "viola" are kept on purpose: the measurements in M (body
   406 long, bouts 192 / 130 / 240, string length 370: the violin's are 356,
   168 / 110 / 208 and 325), a body that is broad for its neck with a fuller
   waist, thicker strings with a heavy C, a wider bridge, the darker chestnut
   varnish, the fine tuner on the A string, and a bow whose frog has a rounded
   heel. The two files share no code: each instrument is its own.
   ========================================================================== */
const ViolaArt = (() => {
  const M = {
    nut: 124,            // where the strings leave the nut: the top of the fingerboard
    stringLength: 370,   // nut to bridge
    bodyTop: 272,        // the top edge of the body
    bodyLength: 406,     // a 16-inch viola
    boardEnd: 429,       // the fingerboard is 305 long
    boardNutHalf: 12.5,  // half its width at the nut (25) ...
    boardEndHalf: 23,    // ... and at its end (46)
    bridge: 494,         // 222 down the body, at the notches of the f-holes
    fret: 556,           // the tailpiece's fret, where the strings end
    bow: 464,            // where the bow's hair crosses, between fingerboard and bridge
    nutSpan: 17.4,       // C string to A string at the nut ...
    bridgeSpan: 37.5,    // ... at the bridge ...
    fretSpan: 30,        // ... and at the tailpiece
    strings: 4,
    hair: 645,           // the bow's hair, tip to frog
    bottom: 686,         // the lowest thing drawn: the end button
  };
  const STRING_WIDTH = [1.6, 1.3, 1.05, 0.8];   // C is the thickest; all four are wound
  // The pegs, from the nut up: C (left), A (right), G (left), D (right)
  const PEGS = [{ y: 103.5, side: -1, x: -6 }, { y: 70.5, side: -1, x: -4.4 }, { y: 54.6, side: 1, x: 4 }, { y: 87.6, side: 1, x: 6 }];

  const r1 = v => Math.round(v * 10) / 10;
  const lerp = (a, b, t) => a + (b - a) * t;
  const spread = s => (s - (M.strings - 1) / 2) / (M.strings - 1);   // -0.5 (C) … 0.5 (A)

  // Where string s is at height y, between the nut and the tailpiece
  function stringX(s, y) {
    const o = spread(s);
    if (y <= M.bridge) return o * lerp(M.nutSpan, M.bridgeSpan, (y - M.nut) / M.stringLength);
    return o * lerp(M.bridgeSpan, M.fretSpan, (y - M.bridge) / (M.fret - M.bridge));
  }
  // Where a string ends: in its slot in the tailpiece, the A string at its fine tuner
  const stringEnd = s => s === M.strings - 1 ? M.fret - 7.5 : M.fret + 6;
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
  // The outline, from the top edge at the neck (0 = the body's top edge): upper bout 192 wide, the corner,
  // the waist (C bout) 130 wide, the corner, lower bout 240 wide, and round the bottom.
  const BODY = mirrored([0, 0], [
    [17, 0], [40, 0.5, 59.5, 5.5, 73, 18], [87, 31, 96, 50, 96, 72], [96, 91, 91, 109.5, 86.5, 123],
    [85, 129, 86, 137.5, 93.5, 143], [93, 146.5],
    [82.5, 146.5, 73, 154, 68.5, 167.5], [65, 179, 65, 196, 67, 210], [69.5, 224.5, 82.5, 237, 109, 239], [109, 242.5],
    [101.5, 243.5, 98.5, 250, 100.5, 259], [104, 275, 120, 299, 120, 328.5], [120, 362.5, 99, 391, 63.5, 401.5], [44, 406, 21, 406, 0, 406],
  ]);

  const bez = (p, t) => {
    const u = 1 - t;
    return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]);
  };
  /* The right-hand f-hole (the left is its mirror): the small upper eye near the centre, the stem leaning
     outward as it goes down past the notches at the bridge line (222), the big lower eye further out.
     Its centre line is swept with a width that is thin in the two hooks and full in the stem. */
  function fHole() {
    const line = [
      [[28.4, 187.8], [28.1, 179.3], [35.7, 175.3], [40.9, 182.1]],
      [[40.9, 182.1], [45.6, 188.4], [46.2, 206], [48, 222]],
      [[48, 222], [49.7, 238], [49.7, 256.2], [54.4, 263.6]],
      [[54.4, 263.6], [59.7, 271.6], [67.4, 271], [66.7, 261.9]],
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
      const e = Math.max(0, Math.min(1, (t - 0.07) / 0.4)), w = 1.15 + 3.1 * e * e * (3 - 2 * e);
      left.push([r1(p[0] - dy * w), r1(p[1] + dx * w)]);
      right.push([r1(p[0] + dy * w), r1(p[1] - dx * w)]);
    });
    return `<path d="M${left.join('L')}L${right.reverse().join('L')}Z" />
      <circle cx="28.3" cy="188.3" r="4.3" /><circle cx="66.9" cy="261.4" r="6.2" />
      <path d="M44,220.2 L41.4,222 L44,223.8 Z M52.3,220.4 L54.9,222.2 L52.3,224.1 Z" />`;
  }

  function body() {
    let grain = '';
    for (let x = -119; x <= 119; x += 2.1) grain += `M${r1(x)},0V${M.bodyLength}`;
    const top = M.bodyTop;
    return `
      <circle cx="0" cy="${top + 407.6}" r="6" fill="#17171a" />
      <g transform="translate(0 ${top})">
        <path d="${BODY}" fill="url(#vaVarnish)" />
        <g clip-path="url(#vaBodyClip)">
          <path d="${grain}" fill="none" stroke="#3f1a07" stroke-width="0.4" opacity="0.17" />
          <ellipse cx="-35" cy="333" rx="46" ry="59" fill="#ffe9bd" opacity="0.24" filter="url(#vaSofter)" />
          <ellipse cx="-39" cy="80" rx="30" ry="43" fill="#ffe9bd" opacity="0.18" filter="url(#vaSofter)" />
          <path d="${BODY}" fill="url(#vaEdgeShade)" />
          <path d="${BODY}" fill="none" stroke="#241106" stroke-width="11" />
          <path d="${BODY}" fill="none" stroke="#b06f33" stroke-width="9" />
          <path d="${BODY}" fill="none" stroke="#d59b5b" stroke-width="3.2" opacity="0.5" />
        </g>
        <path d="${BODY}" fill="none" stroke="#33170a" stroke-width="1.1" stroke-linejoin="round" />
        <g fill="#150a04" stroke="#532609" stroke-width="0.55">
          ${fHole()}<g transform="scale(-1 1)">${fHole()}</g>
        </g>
      </g>
      <rect x="-19" y="${top + 401.2}" width="38" height="5.2" rx="1.3" fill="#1b1b1f" stroke="#000" stroke-width="0.4" />`;
  }

  /* ---------------- the head: scroll, pegbox, pegs ---------------- */
  function peg(p) {
    const d = p.side, wall = 11.3;
    // the shaft's far end peeps out of the other cheek; the head is a flat ebony grip with a pip on its end
    return `<g transform="translate(0 ${p.y}) scale(${d * 1.1} 1.1)">
      <rect x="${-wall - 3.2}" y="-2.3" width="3.6" height="4.6" rx="1.4" fill="#1d1d21" />
      <rect x="${wall - 1.6}" y="-2.9" width="7.6" height="5.8" fill="#242428" />
      <rect x="${wall + 5}" y="-4" width="2.6" height="8" rx="1.1" fill="#3a3a41" />
      <path d="M${wall + 7.4},-3.2 C${wall + 13},-4 ${wall + 17},-8.6 ${wall + 23},-8.4 C${wall + 28.5},-8.2 ${wall + 30.5},-4 ${wall + 30.5},0
        C${wall + 30.5},4 ${wall + 28.5},8.2 ${wall + 23},8.4 C${wall + 17},8.6 ${wall + 13},4 ${wall + 7.4},3.2 Z" fill="url(#vaEbonyV)" stroke="#000" stroke-width="0.4" />
      <path d="M${wall + 13},-2.4 C${wall + 18},-5.6 ${wall + 24},-5.8 ${wall + 27.4},-2.6" fill="none" stroke="#6d6d78" stroke-width="0.9" stroke-linecap="round" opacity="0.8" />
      <circle cx="${r1(wall + 31.6)}" cy="0" r="1.7" fill="#2c2c31" stroke="#000" stroke-width="0.3" />
    </g>`;
  }
  // The pegbox's hollow, where the strings wind on to the pegs
  const CAVITY = [[5.8, 51.2], [6.6, 70.5, 7.7, 98, 8.2, 113.8]];
  function head() {
    const box = mirrored([0, 45.5], [[10.6, 45.5], [11.3, 68, 12.3, 100, 12.9, 118.3], [0, 118.3]]);
    const cavity = mirrored([0, 51.2], [...CAVITY, [0, 113.8]]);
    let inside = '';
    PEGS.forEach((p, s) => {
      // the peg's shaft across the box, a few turns of string on it, and the string down to its slot in the nut
      inside += `<rect x="-8.6" y="${r1(p.y - 2.8)}" width="17.2" height="5.6" fill="#2b2b30" />`;
      for (let k = 0; k < 4; k++) inside += `<line x1="${r1(p.x + (k - 1.5) * 1.15 * p.side)}" y1="${r1(p.y - 2.9)}" x2="${r1(p.x + (k - 1.5) * 1.15 * p.side + 0.5)}" y2="${r1(p.y + 2.9)}" stroke="#d6dbe0" stroke-width="${r1(STRING_WIDTH[s] * 0.75)}" />`;
      inside += `<line x1="${p.x}" y1="${p.y + 2}" x2="${r1(stringX(s, M.nut))}" y2="${M.nut - 4.5}" stroke="#cfd5db" stroke-width="${STRING_WIDTH[s]}" />`;
    });
    return `
      ${PEGS.map(peg).join('')}
      <ellipse cx="0" cy="28.5" rx="18.2" ry="15.4" fill="#7a3912" stroke="#33170a" stroke-width="0.9" />
      <circle cx="-20.2" cy="29" r="5.9" fill="url(#vaScrollEye)" stroke="#33170a" stroke-width="0.9" />
      <circle cx="20.2" cy="29" r="5.9" fill="url(#vaScrollEye)" stroke="#33170a" stroke-width="0.9" />
      <circle cx="-20.9" cy="29" r="2.3" fill="#e2ab6c" opacity="0.7" /><circle cx="20.9" cy="29" r="2.3" fill="#e2ab6c" opacity="0.7" />
      <path d="${box}" fill="url(#vaNeckWood)" stroke="#33170a" stroke-width="0.9" />
      <path d="${cavity}" fill="#1a0c05" />
      <g clip-path="url(#vaCavityClip)">${inside}</g>
      <path d="${mirrored([0, 0.7], [[6.2, 0.7, 9.7, 4.6, 11.5, 12.5], [13.6, 20.5, 14.7, 27.3, 14, 35.3], [13.1, 42.1, 11.5, 46.7, 10.8, 52.3], [0, 52.3]])}" fill="url(#vaNeckWood)" stroke="#33170a" stroke-width="0.9" />
      <path d="M0,2.3 V51" stroke="#e9b97c" stroke-width="1.7" opacity="0.75" />
      <path d="M-4.7,5.7 C-8.6,18.2 -8.1,36.4 -5.4,51.2 M4.7,5.7 C8.6,18.2 8.1,36.4 5.4,51.2" fill="none" stroke="#4f240b" stroke-width="1.2" opacity="0.6" />
      <rect x="-12.9" y="${M.nut - 5.8}" width="25.8" height="5.8" rx="1" fill="#2f2f35" stroke="#000" stroke-width="0.4" />
      <rect x="-12.2" y="${M.nut - 5.2}" width="24.4" height="1.4" rx="0.7" fill="#77777f" opacity="0.8" />`;
  }

  /* ---------------- fingerboard, bridge, tailpiece, chinrest, strings ---------------- */
  function board(tapes) {
    const a = M.boardNutHalf, b = M.boardEndHalf, y0 = M.nut, y1 = M.boardEnd;
    let out = `
      <path d="M${-b - 1.5},${M.bodyTop + 2} L${b + 3},${M.bodyTop + 2} L${b + 5},${y1 + 5} L${-b + 1},${y1 + 5} Z" fill="#000" opacity="0.22" filter="url(#vaSoft)" />
      <path d="M${-a},${y0} L${a},${y0} L${b},${y1 - 1} Q0,${y1 + 2.6} ${-b},${y1 - 1} Z" fill="url(#vaBoard)" stroke="#000" stroke-width="0.5" />`;
    if (tapes) out += tapeLines(1.1);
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
    const tail = mirrored([0, 551.9], [
      [10.2, 551.5, 19.2, 552.2, 23.1, 554.2], [24.6, 557.1, 24.6, 563.9, 23.3, 570.6], [20.9, 588.7, 15.3, 622.4, 11.3, 649.5], [10.6, 658.5, 9.7, 668, 0, 668],
    ]);
    let slots = '';
    for (let s = 0; s < M.strings; s++) slots += `<circle cx="${r1(spread(s) * M.fretSpan)}" cy="${M.fret + 6}" r="1.7" fill="#000" />`;
    return `
      <rect x="-24" y="${M.bridge - 2.4}" width="48" height="5.2" rx="1.1" fill="#000" opacity="0.3" transform="translate(1.8 2.6)" filter="url(#vaSoft)" />
      <rect x="-24" y="${M.bridge - 2.6}" width="48" height="5.2" rx="1.1" fill="#e9d2a4" stroke="#7b5a2c" stroke-width="0.55" />
      <rect x="-21" y="${M.bridge - 1.4}" width="42" height="1.6" rx="0.8" fill="#fff7e1" />
      <path d="M-3.4,667 V677.8 M3.4,667 V677.8" stroke="#111" stroke-width="1.4" />
      <path d="${tail}" fill="#000" opacity="0.3" transform="translate(2.6 3.2)" filter="url(#vaSoft)" />
      <path d="${tail}" fill="url(#vaEbony)" stroke="#000" stroke-width="0.5" />
      <path d="M0,559.5 L0,665" stroke="#5c5c66" stroke-width="1.3" opacity="0.7" />
      <path d="M-22.6,${M.fret + 0.6} Q0,${M.fret - 1.1} 22.6,${M.fret + 0.6}" fill="none" stroke="#8c8c96" stroke-width="1.4" />
      ${slots}`;
  }
  // The fine tuner on the A string: the one string most violists tune with a screw rather than the peg
  function fineTuner() {
    const x = r1(spread(M.strings - 1) * M.fretSpan);
    return `<g>
      <rect x="${x - 2.9}" y="${M.fret - 10.5}" width="5.8" height="14.4" rx="1.8" fill="url(#vaGold)" stroke="#6b4a12" stroke-width="0.4" />
      <circle cx="${x}" cy="${M.fret + 10.5}" r="4.1" fill="url(#vaGold)" stroke="#6b4a12" stroke-width="0.5" />
      <circle cx="${x}" cy="${M.fret + 10.5}" r="1.7" fill="#8a6418" opacity="0.7" />
    </g>`;
  }
  function chinrest() {
    const d = 'M-107,629.5 C-108,604.5 -83,590 -55,591 C-32,592 -19.5,603.5 -16,621.5 C-14,636 0,645 16,651 C25.5,654.5 27.5,670 16,677 ' +
      'C-11.5,683.5 -57.5,683.5 -85,670 C-99,662 -106,646.5 -107,629.5 Z';
    return `
      <path d="${d}" fill="#000" opacity="0.32" transform="translate(2.8 3.2)" filter="url(#vaSoft)" />
      <path d="${d}" fill="url(#vaChin)" stroke="#000" stroke-width="0.6" />
      <path d="M-99,629.5 C-99,610 -77,599 -55,600 C-38,601 -27.5,610 -25.5,624 C-23,639.5 -38,656.5 -61,659 C-83,661 -99,648.5 -99,629.5 Z" fill="url(#vaChinCup)" />
      <path d="M-99,629.5 C-99,610 -77,599 -55,600 C-38,601 -27.5,610 -25.5,624" fill="none" stroke="#000" stroke-width="1.8" opacity="0.5" />
      <path d="M-103.5,622.5 C-101,603.5 -78,593.5 -54,595 C-39,596 -27.5,602.5 -22,613.5" fill="none" stroke="#9a9aa6" stroke-width="1.4" stroke-linecap="round" opacity="0.6" />
      <path d="M-80.5,674.5 C-51.5,681.5 -14,681.5 14,674.5" fill="none" stroke="#6d6d78" stroke-width="1.1" stroke-linecap="round" opacity="0.5" />`;
  }
  // One string, from its slot in the nut over the bridge to the tailpiece (the A string to its fine tuner)
  function stringPath(s) {
    return `M${r1(stringX(s, M.nut))},${M.nut - 4.5} L${r1(stringX(s, M.nut))},${M.nut} L${r1(stringX(s, M.bridge))},${M.bridge} L${r1(spread(s) * M.fretSpan)},${stringEnd(s)}`;
  }
  // The two low strings are wound in silver, a shade darker than the two above them
  const stringColor = s => s < 2 ? '#cfd5db' : '#e2e6ea';
  function strings() {
    let out = '';
    for (let s = 0; s < M.strings; s++) {
      out += `<path d="${stringPath(s)}" fill="none" stroke="#3a3a40" stroke-width="${STRING_WIDTH[s] + 0.5}" opacity="0.5" transform="translate(0.5 0.6)" />
        <path d="${stringPath(s)}" fill="none" stroke="${stringColor(s)}" stroke-width="${STRING_WIDTH[s]}" />`;
    }
    return out;
  }

  /* ---------------- gradients and filters the drawings use (one <defs> a page) ---------------- */
  function defs() {
    return `
      <radialGradient id="vaVarnish" gradientUnits="userSpaceOnUse" cx="0" cy="234" r="268">
        <stop offset="0" stop-color="#dc9450" /><stop offset="0.45" stop-color="#b9662c" /><stop offset="0.8" stop-color="#93441a" /><stop offset="1" stop-color="#6c2c0f" />
      </radialGradient>
      <radialGradient id="vaEdgeShade" gradientUnits="userSpaceOnUse" cx="0" cy="217" r="245">
        <stop offset="0.6" stop-color="#2e1004" stop-opacity="0" /><stop offset="1" stop-color="#2e1004" stop-opacity="0.4" />
      </radialGradient>
      <linearGradient id="vaNeckWood" x1="0" x2="1"><stop offset="0" stop-color="#6a2d0d" /><stop offset="0.35" stop-color="#b56a2e" /><stop offset="0.5" stop-color="#cf8a48" /><stop offset="0.7" stop-color="#9d541c" /><stop offset="1" stop-color="#5e270b" /></linearGradient>
      <radialGradient id="vaScrollEye" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stop-color="#c97f3c" /><stop offset="1" stop-color="#6a2d0d" /></radialGradient>
      <linearGradient id="vaBoard" x1="0" x2="1"><stop offset="0" stop-color="#09090b" /><stop offset="0.3" stop-color="#26262b" /><stop offset="0.46" stop-color="#3d3d45" /><stop offset="0.72" stop-color="#1a1a1e" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <linearGradient id="vaEbony" x1="0" x2="1"><stop offset="0" stop-color="#0b0b0d" /><stop offset="0.34" stop-color="#34343b" /><stop offset="0.5" stop-color="#4b4b54" /><stop offset="0.72" stop-color="#1c1c20" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <linearGradient id="vaEbonyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3c44" /><stop offset="0.5" stop-color="#1b1b1f" /><stop offset="1" stop-color="#060607" /></linearGradient>
      <linearGradient id="vaChin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3a42" /><stop offset="0.5" stop-color="#1a1a1e" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <radialGradient id="vaChinCup" cx="0.42" cy="0.4" r="0.8"><stop offset="0" stop-color="#060607" /><stop offset="0.6" stop-color="#131317" /><stop offset="1" stop-color="#3d3d46" /></radialGradient>
      <linearGradient id="vaGold" x1="0" x2="1"><stop offset="0" stop-color="#8a6418" /><stop offset="0.35" stop-color="#f1cf73" /><stop offset="0.5" stop-color="#fff3c0" /><stop offset="0.75" stop-color="#c99a32" /><stop offset="1" stop-color="#7a5510" /></linearGradient>
      <linearGradient id="vaSilver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c858f" /><stop offset="0.35" stop-color="#eef2f5" /><stop offset="0.6" stop-color="#b3bcc5" /><stop offset="1" stop-color="#5f6872" /></linearGradient>
      <linearGradient id="vaStick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a95c33" /><stop offset="0.4" stop-color="#7c391d" /><stop offset="1" stop-color="#421a0c" /></linearGradient>
      <linearGradient id="vaHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf3" /><stop offset="1" stop-color="#d9cfb2" /></linearGradient>
      <radialGradient id="vaPearl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff" /><stop offset="0.5" stop-color="#cfe3ea" /><stop offset="1" stop-color="#8fa3b8" /></radialGradient>
      <filter id="vaSoft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3" /></filter>
      <filter id="vaSofter" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14" /></filter>
      <filter id="vaGlow" x="-400%" y="-20%" width="900%" height="140%" filterUnits="objectBoundingBox"><feGaussianBlur stdDeviation="2.2" /></filter>
      <filter id="vaHalo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.8" /></filter>
      <clipPath id="vaBodyClip"><path d="${BODY}" /></clipPath>
      <clipPath id="vaCavityClip"><path d="${mirrored([0, 51.2], [...CAVITY, [0, 119.4]])}" /></clipPath>`;
  }

  // The whole viola, standing: everything that never changes
  function viola(o) {
    return body() + head() + board(o && o.tapes) + fittings() + strings() + fineTuner() + chinrest();
  }

  /* ---------------- the bow ----------------
     Drawn lying across the strings with the frog on the right, where the player's right hand is as you face
     the viola. In its own millimetres: the hair runs along y = 0 from the tip (x = 0) to the frog (x = 645),
     the stick lies above it (toward the scroll), closest to the hair in the middle, as a tightened bow is.
     A viola bow is a little shorter and heavier than a violin's: a stouter stick, a wider ribbon of hair, and
     a taller frog whose heel (its bottom corner, far right) is rounded where the violin's is square. */
  function bow() {
    const H = M.hair;
    const stickY = x => -(8.8 + 9 * Math.pow(Math.abs(x - H * 0.47) / (H * 0.53), 2.2));
    const thick = x => lerp(2.8, 4.7, Math.max(0, Math.min(1, x / H)));
    const top = [], under = [];
    for (let x = 16; x <= H + 62; x += 14) {
      const xx = Math.min(x, H + 62), y = xx > H ? stickY(H) : stickY(xx), t = thick(xx);
      top.push([r1(xx), r1(y - t)]);
      under.push([r1(xx), r1(y + t)]);
    }
    const yF = stickY(H), tF = thick(H), yT = stickY(16), tT = thick(16);
    const a = r1(yF + tF - 0.4);   // the top of the frog, against the stick
    let wind = '';
    for (let x = H - 92; x < H - 28; x += 2.2) wind += `M${r1(x)},${r1(stickY(x) - thick(x))}V${r1(stickY(x) + thick(x))}`;
    let hairs = '';
    for (let k = -1; k <= 1; k++) hairs += `M-2,${r1(k * 0.65)} H${H + 3}`;
    return `
      <path d="M-2,-1.45 H${H + 4} V1.45 H-2 Z" fill="url(#vaHair)" stroke="#a89c7c" stroke-width="0.25" />
      <path d="${hairs}" fill="none" stroke="#b9ad8c" stroke-width="0.2" opacity="0.7" />
      <path d="M${top.join('L')}L${under.reverse().join('L')}Z" fill="url(#vaStick)" stroke="#2e1108" stroke-width="0.4" stroke-linejoin="round" />
      <path d="M17,${r1(yT - tT)} C6,${r1(yT - tT - 0.6)} -12,${r1(yT + 4)} -24,0.6 L-24.4,2.4 L5,2.4 C6.5,${r1(yT + 9)} 10,${r1(yT + tT + 1.5)} 18,${r1(yT + tT)} Z"
        fill="url(#vaStick)" stroke="#2e1108" stroke-width="0.4" stroke-linejoin="round" />
      <path d="M-24.4,1.4 L5.4,1.4 L5.4,3.1 L-24.9,3.1 Z" fill="#fbf6e6" stroke="#8d8468" stroke-width="0.3" />
      <path d="${wind}" stroke="#dfe5ea" stroke-width="1.3" />
      <rect x="${H - 28}" y="${r1(yF - tF - 0.5)}" width="26" height="${r1(tF * 2 + 1)}" rx="1.6" fill="#1a1a1e" />
      <path d="M${H - 4},${a} L${H + 45},${a} L${H + 45},-6.5 C${H + 45},-0.5 ${H + 40.5},3.4 ${H + 34},3.4 L${H + 9},3.4 L${H + 9},-1.3 L${H + 1},-1.3
        C${H - 1},-5 ${H - 4},${r1(a + 4.4)} ${H - 4},${a} Z" fill="url(#vaEbonyV)" stroke="#000" stroke-width="0.4" stroke-linejoin="round" />
      <rect x="${H + 0.6}" y="-2.8" width="8.6" height="6.4" rx="0.8" fill="url(#vaSilver)" stroke="#4d555e" stroke-width="0.3" />
      <path d="M${H + 43.5},${r1(a + 0.4)} L${H + 43.5},-6.5 C${H + 43.5},-1.2 ${H + 39.8},1.9 ${H + 34.5},1.9" fill="none" stroke="#c6ced6" stroke-width="2.4" />
      <circle cx="${H + 23}" cy="${r1(a / 2 + 1.2)}" r="3.5" fill="url(#vaPearl)" stroke="#59626c" stroke-width="0.5" />
      <rect x="${H + 47}" y="${r1(yF - tF - 0.7)}" width="16.5" height="${r1(tF * 2 + 1.4)}" rx="1.4" fill="url(#vaSilver)" stroke="#4d555e" stroke-width="0.3" />
      <rect x="${H + 51.4}" y="${r1(yF - tF - 0.9)}" width="7.6" height="${r1(tF * 2 + 1.8)}" fill="#1a1a1e" />`;
  }

  /* ---------------- the close-up of the fingerboard ----------------
     The first position (the nut down past the fourth finger), `zoom` px a millimetre.
     at(x, y) turns the viola's millimetres into the close-up's px. */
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
        <path d="${d}" fill="none" stroke="${stringColor(s)}" stroke-width="${r1(w)}" />
        <path d="${d}" fill="none" stroke="#ffffff" stroke-width="${r1(w * 0.3)}" opacity="0.75" transform="translate(${r1(-w * 0.2)} 0)" />`;
    }
    const boxHalf = y => lerp(12.9, 12.4, (M.nut - 5 - y) / 16);
    return {
      at, bottom,
      markup: `
        <path d="M${pt(-boxHalf(y0), y0)} L${pt(boxHalf(y0), y0)} L${pt(12.9, M.nut - 5)} L${pt(-12.9, M.nut - 5)} Z" fill="url(#vaNeckWood)" stroke="#33170a" stroke-width="1.5" />
        <path d="M${pt(-7.8, y0)} L${pt(7.8, y0)} L${pt(8.2, M.nut - 10)} L${pt(-8.2, M.nut - 10)} Z" fill="#1a0c05" />
        <path d="M${pt(-a, M.nut)} L${pt(a, M.nut)} L${pt(b, y1)} L${pt(-b, y1)} Z" fill="url(#vaBoard)" stroke="#000" stroke-width="1.2" />
        ${o.tapes ? tapeLines(3.2, p => at(p[0], p[1])) : ''}
        <rect x="${r1(cx - 12.9 * Z)}" y="${r1(top + (M.nut - 5.8 - y0) * Z)}" width="${r1(25.8 * Z)}" height="${r1(5.8 * Z)}" rx="3" fill="#2f2f35" stroke="#000" stroke-width="1" />
        <rect x="${r1(cx - 12.2 * Z)}" y="${r1(top + (M.nut - 5.2 - y0) * Z)}" width="${r1(24.4 * Z)}" height="4" rx="2" fill="#77777f" opacity="0.8" />
        ${inside}`,
    };
  }

  return { M, STRING_WIDTH, stringX, stringEnd, fingerY, boardHalf, spread, stringPath, defs, viola, bow, closeup, mirrored, BODY };
})();
