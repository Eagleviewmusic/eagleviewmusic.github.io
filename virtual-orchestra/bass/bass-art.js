/* ==========================================================================
   Virtual Bass — bass-art.js
   The drawing: a 3/4 double bass (the size nearly every player uses) seen
   from the front, standing on its endpin with the scroll at the top, its bow
   (French or German), and the close-up of the fingerboard.
   Everything is SVG markup built from measurements.

   UNITS ARE MILLIMETRES of a real bass: y runs from the top of the scroll
   (0) down to the rubber tip of the endpin (1965), x from the centre line.
   You are looking at the bass as the audience does: the E string is on the
   left and the G string on the right. The player stands behind it, so the bow
   hand (the player's right) is on YOUR LEFT: the frog is on the left here,
   as on the cello, where the violin's and the viola's are on the right.
   The page draws the whole bass at about 0.32 px a millimetre and the
   close-up at 1.5 px a millimetre, from the same numbers.

   KEEP IT A BASS, NOT A BIG CELLO. What says "bass" and is kept on purpose:
   the SLOPING SHOULDERS (the body runs up in to the neck like a viol's; a
   cello's shoulders are round), the measurements in M (body 1110 long, bouts
   510 / 364 / 660, string length 1060), brass tuning machines with their
   gears and flat keys where the others have wooden pegs, a long pegbox under
   a heavy scroll, four thick steel strings tuned in fourths, no fine tuners,
   a short endpin with a ball of rubber on its end, a brown varnish, and the
   bow: short and heavy, with a French frog (held from above, like a cello
   bow) or a tall German frog (held from the side, like a saw).
   The strings are drawn about twice their real thickness. This file shares
   no code with the violin's, the viola's or the cello's: each is its own.
   ========================================================================== */
const BassArt = (() => {
  const M = {
    nut: 290,            // where the strings leave the nut: the top of the fingerboard
    stringLength: 1060,  // nut to bridge
    bodyTop: 740,        // where the shoulders meet the neck
    bodyLength: 1110,    // a 3/4 bass
    boardEnd: 1160,      // the fingerboard is 870 long
    boardNutHalf: 21,    // half its width at the nut (42) ...
    boardEndHalf: 45,    // ... and at its end (90)
    bridge: 1350,        // 610 down the body, at the notches of the f-holes
    fret: 1500,          // the tailpiece's fret, where the strings end
    bow: 1272,           // where the bow's hair crosses, between fingerboard and bridge
    nutSpan: 30,         // E string to G string at the nut ...
    bridgeSpan: 78,      // ... at the bridge ...
    fretSpan: 62,        // ... and at the tailpiece
    strings: 4,
    hair: 550,           // the bow's hair, frog to tip
    bodyBottom: 1850,
    bottom: 1965,        // the lowest thing drawn: the endpin's rubber ball
  };
  const STRING_WIDTH = [5.4, 4.5, 3.7, 3.1];   // E is the thickest
  // The tuning machines, from the nut up: E (left), G (right), A (left), D (right). x is where the string winds on.
  const PEGS = [{ y: 252, side: -1, x: -11 }, { y: 168, side: -1, x: -7.5 }, { y: 126, side: 1, x: 7.5 }, { y: 210, side: 1, x: 11 }];

  const r1 = v => Math.round(v * 10) / 10;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = t => Math.max(0, Math.min(1, t));
  const spread = s => (s - (M.strings - 1) / 2) / (M.strings - 1);   // -0.5 (E) … 0.5 (G)

  // Where string s is at height y, between the nut and the tailpiece
  function stringX(s, y) {
    const o = spread(s);
    if (y <= M.bridge) return o * lerp(M.nutSpan, M.bridgeSpan, (y - M.nut) / M.stringLength);
    return o * lerp(M.bridgeSpan, M.fretSpan, (y - M.bridge) / (M.fret - M.bridge));
  }
  // Where a string ends: its ball sits in a keyhole slot just below the tailpiece's fret
  const stringEnd = () => M.fret + 13;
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
  // The outline, from where it meets the neck (0 = the body's top): the shoulders slope away from the neck and
  // only then round out to the upper bout (510 wide, a third of the way down), the upper corner, the waist
  // (C bout, 364 wide), the lower corner, the broad lower bout (660 wide), and round the bottom.
  const BODY = mirrored([0, 0], [
    [34, 0], [60, 2, 84, 20, 112, 53], [174, 108, 255, 180, 255, 314], [255, 368, 242, 409, 233, 436],
    [229, 448, 232, 459, 247, 466], [246, 475],
    [222, 475, 200, 493, 190, 524], [181, 552, 181, 590, 187, 618], [194, 654, 229, 692, 297, 697], [297, 707],
    [278, 709, 270, 724, 274, 745], [282, 785, 330, 828, 330, 898], [330, 986, 271, 1066, 171, 1097], [116, 1110, 56, 1110, 0, 1110],
  ]);

  const bez = (p, t) => {
    const u = 1 - t;
    return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]);
  };
  /* The right-hand f-hole (the left is its mirror): the small upper eye near the centre, the stem leaning
     outward as it goes down past the notches at the bridge line (610), the big lower eye further out.
     Its centre line is swept with a width that is thin in the two hooks and full in the stem. */
  function fHole() {
    const line = [
      [[72.4, 540.2], [71.7, 522.9], [91, 514.7], [104.3, 528.6]],
      [[104.3, 528.6], [116.3, 541.5], [117.8, 577.4], [122.4, 610]],
      [[122.4, 610], [126.7, 642.6], [126.7, 679.8], [138.7, 694.9]],
      [[138.7, 694.9], [152.2, 711.2], [171.9, 710], [170.1, 691.4]],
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
      const e = clamp01((t - 0.07) / 0.4), w = 2.8 + 5.4 * e * e * (3 - 2 * e);
      left.push([r1(p[0] - dy * w), r1(p[1] + dx * w)]);
      right.push([r1(p[0] + dy * w), r1(p[1] - dx * w)]);
    });
    return `<path d="M${left.join('L')}L${right.reverse().join('L')}Z" />
      <circle cx="72.2" cy="541.4" r="10.6" /><circle cx="170.5" cy="690.4" r="15.4" />
      <path d="M114.8,605.6 L108.2,610 L114.8,614.4 Z M130.2,606 L136.8,610.4 L130.2,614.8 Z" />`;
  }

  // The endpin: the ebony plug in the bottom of the body, its thumb screw, a short steel rod and a ball of rubber
  function endpin() {
    const y = M.bodyBottom, ball = M.bottom - 17;
    return `
      <rect x="-5.6" y="${y + 30}" width="11.2" height="${ball - y - 36}" fill="url(#dbSteel)" stroke="#4a525b" stroke-width="0.7" />
      <path d="M-8,${ball - 12} L8,${ball - 12} L11,${ball - 4} L-11,${ball - 4} Z" fill="#26262b" />
      <circle cx="0" cy="${ball}" r="17" fill="url(#dbRubber)" stroke="#000" stroke-width="0.7" />
      <rect x="14" y="${y + 17}" width="21" height="7" rx="1.6" fill="url(#dbSilverV)" stroke="#4a525b" stroke-width="0.5" />
      <rect x="33" y="${y + 11.5}" width="7.4" height="18" rx="3" fill="url(#dbSilverV)" stroke="#4a525b" stroke-width="0.5" />
      <path d="M-20,${y - 8} L20,${y - 8} L15.5,${y + 31} L-15.5,${y + 31} Z" fill="url(#dbEbony)" stroke="#000" stroke-width="0.7" />
      <rect x="-16.4" y="${y + 26}" width="32.8" height="7" rx="1.6" fill="url(#dbSteel)" stroke="#4a525b" stroke-width="0.5" />`;
  }

  function body() {
    let grain = '';
    for (let x = -327; x <= 327; x += 5.6) grain += `M${r1(x)},0V${M.bodyLength}`;
    const top = M.bodyTop;
    return `
      ${endpin()}
      <g transform="translate(0 ${top})">
        <path d="${BODY}" fill="#000" opacity="0.2" transform="translate(7 10)" filter="url(#dbSoft)" />
        <path d="${BODY}" fill="url(#dbVarnish)" />
        <g clip-path="url(#dbBodyClip)">
          <path d="${grain}" fill="none" stroke="#2f1505" stroke-width="1.1" opacity="0.17" />
          <path d="M0,0V${M.bodyLength}" stroke="#2f1505" stroke-width="1.3" opacity="0.28" />
          <ellipse cx="-105" cy="900" rx="128" ry="160" fill="#ffe4b4" opacity="0.26" filter="url(#dbSofter)" />
          <ellipse cx="-100" cy="290" rx="78" ry="120" fill="#ffe4b4" opacity="0.2" filter="url(#dbSofter)" />
          <ellipse cx="146" cy="940" rx="90" ry="140" fill="#2c1203" opacity="0.15" filter="url(#dbSofter)" />
          <path d="${BODY}" fill="url(#dbEdgeShade)" />
          <path d="${BODY}" fill="none" stroke="#1f0f05" stroke-width="30" />
          <path d="${BODY}" fill="none" stroke="#94592a" stroke-width="23.6" />
          <path d="${BODY}" fill="none" stroke="#cf9a62" stroke-width="8.6" opacity="0.5" />
        </g>
        <path d="${BODY}" fill="none" stroke="#261207" stroke-width="2.8" stroke-linejoin="round" />
        <g fill="#110803" stroke="#40200a" stroke-width="1.4">
          ${fHole()}<g transform="scale(-1 1)">${fHole()}</g>
        </g>
      </g>
      <rect x="-38" y="${M.bodyBottom - 12}" width="76" height="13.5" rx="3" fill="#1b1b1f" stroke="#000" stroke-width="0.8" />
      <rect x="-34" y="${M.bodyBottom - 10.4}" width="68" height="2.8" rx="1.4" fill="#5c5c66" opacity="0.7" />`;
  }

  /* ---------------- the head: scroll, pegbox, tuning machines ---------------- */
  const boxHalf = y => lerp(25, 31, clamp01((y - 98) / 185));   // the pegbox's outer face
  /* One tuning machine. A bass string is far too strong for a wooden peg: it winds on a brass roller turned by a
     worm gear. From the front you see the gear wheel edge-on against the cheek, the worm under it, and the flat
     brass key the player turns standing out to the side; the roller's far end shows in the other cheek. */
  function machine(p) {
    const d = p.side, wall = boxHalf(p.y);
    let teeth = '';
    for (let y = -17; y <= 17; y += 3.4) teeth += `M${r1(wall + 0.6)},${r1(y)}H${r1(wall + 8.4)}`;
    return `<g transform="translate(0 ${p.y}) scale(${d} 1)">
      <rect x="${r1(-wall - 4)}" y="-6.5" width="5" height="13" rx="2" fill="url(#dbBrassV)" stroke="#5c3f0c" stroke-width="0.6" />
      <rect x="${r1(wall + 6)}" y="13" width="26" height="6.4" rx="2" fill="url(#dbBrassV)" stroke="#5c3f0c" stroke-width="0.6" />
      <rect x="${r1(wall + 0.6)}" y="9" width="15" height="14.4" rx="2.4" fill="#8f6a1c" stroke="#5c3f0c" stroke-width="0.7" />
      <rect x="${r1(wall)}" y="-19.5" width="9" height="39" rx="2.4" fill="url(#dbBrass)" stroke="#5c3f0c" stroke-width="0.8" />
      <path d="${teeth}" stroke="#6e4d10" stroke-width="1.1" opacity="0.85" />
      <path d="M${r1(wall + 30)},16.2 C${r1(wall + 31)},5 ${r1(wall + 38)},0.6 ${r1(wall + 46)},1.4 C${r1(wall + 56)},2.4 ${r1(wall + 61.6)},9 ${r1(wall + 61.6)},16.2
        C${r1(wall + 61.6)},23.4 ${r1(wall + 56)},30 ${r1(wall + 46)},31 C${r1(wall + 38)},31.8 ${r1(wall + 31)},27.4 ${r1(wall + 30)},16.2 Z" fill="url(#dbBrass)" stroke="#5c3f0c" stroke-width="0.9" />
      <path d="M${r1(wall + 36)},9.4 C${r1(wall + 41)},5.4 ${r1(wall + 50)},5.4 ${r1(wall + 55.4)},9.8" fill="none" stroke="#fff6cf" stroke-width="1.8" stroke-linecap="round" opacity="0.75" />
      <circle cx="${r1(wall + 46)}" cy="16.2" r="3.2" fill="#8f6a1c" opacity="0.6" />
    </g>`;
  }
  // The pegbox's hollow, where the strings wind on to the rollers
  const CAVITY = [[15, 110], [16.6, 160, 19.4, 245, 20.6, 274]];
  function head() {
    const box = mirrored([0, 98], [[25, 98], [26.6, 150, 29.4, 240, 31, 283], [0, 283]]);
    const cavity = mirrored([0, 110], [...CAVITY, [0, 274]]);
    let inside = '';
    PEGS.forEach((p, s) => {
      // the roller across the box, a few turns of string on it, and the string down to its slot in the nut
      inside += `<rect x="-22" y="${r1(p.y - 7)}" width="44" height="14" fill="url(#dbBrassV)" />`;
      for (let k = 0; k < 4; k++) inside += `<line x1="${r1(p.x + (k - 1.5) * 3 * p.side)}" y1="${r1(p.y - 7.3)}" x2="${r1(p.x + (k - 1.5) * 3 * p.side + 1.2)}" y2="${r1(p.y + 7.3)}" stroke="#d6dbe0" stroke-width="${r1(STRING_WIDTH[s] * 0.55)}" />`;
      inside += `<line x1="${p.x}" y1="${p.y + 5}" x2="${r1(stringX(s, M.nut))}" y2="${M.nut - 9}" stroke="#cfd5db" stroke-width="${r1(STRING_WIDTH[s] * 0.8)}" />`;
    });
    return `
      ${PEGS.map(machine).join('')}
      <ellipse cx="0" cy="58" rx="39" ry="34" fill="#5a2c10" stroke="#261207" stroke-width="2" />
      <path d="M-34,45 C-27,31 -16,25 0,24 C16,25 27,31 34,45" fill="none" stroke="#261207" stroke-width="1.6" opacity="0.55" />
      <circle cx="-43" cy="60" r="12.6" fill="url(#dbScrollEye)" stroke="#261207" stroke-width="2" />
      <circle cx="43" cy="60" r="12.6" fill="url(#dbScrollEye)" stroke="#261207" stroke-width="2" />
      <circle cx="-44.6" cy="60" r="5" fill="#d29c64" opacity="0.7" /><circle cx="44.6" cy="60" r="5" fill="#d29c64" opacity="0.7" />
      <path d="${box}" fill="url(#dbNeckWood)" stroke="#261207" stroke-width="2" />
      <path d="${cavity}" fill="#150a04" />
      <g clip-path="url(#dbCavityClip)">${inside}</g>
      <path d="${mirrored([0, 1.5], [[13.4, 1.5, 21, 10, 25, 27], [29.6, 44, 31.6, 60, 30, 76], [28, 90, 25.6, 100, 25, 112], [0, 112]])}" fill="url(#dbNeckWood)" stroke="#261207" stroke-width="2" />
      <path d="M0,5 V109" stroke="#dba86c" stroke-width="3.6" opacity="0.75" />
      <path d="M-10,12 C-18.6,39 -17.4,78 -11.6,110 M10,12 C18.6,39 17.4,78 11.6,110" fill="none" stroke="#40200a" stroke-width="2.6" opacity="0.6" />
      <rect x="-22" y="${M.nut - 10.5}" width="44" height="10.5" rx="2" fill="#2f2f35" stroke="#000" stroke-width="0.8" />
      <rect x="-20.6" y="${M.nut - 9.3}" width="41.2" height="2.6" rx="1.3" fill="#77777f" opacity="0.8" />`;
  }

  /* ---------------- fingerboard, bridge, tailpiece, strings ---------------- */
  function board(tapes) {
    const a = M.boardNutHalf, b = M.boardEndHalf, y0 = M.nut, y1 = M.boardEnd;
    let out = `
      <path d="M${-b + 12},${M.bodyTop + 30} L${b + 8},${M.bodyTop + 30} L${b + 14},${y1 + 14} L${-b + 7},${y1 + 14} Z" fill="#000" opacity="0.24" filter="url(#dbSoft)" />
      <path d="M${-a},${y0} L${a},${y0} L${b},${y1 - 2} Q0,${y1 + 6.5} ${-b},${y1 - 2} Z" fill="url(#dbBoard)" stroke="#000" stroke-width="1.1" />
      <path d="M${r1(-a * 0.36)},${y0 + 3} L${r1(-b * 0.36)},${y1 - 1.5}" stroke="#63636e" stroke-width="1.6" opacity="0.6" />`;   // the flat facet under the E string
    if (tapes) out += tapeLines(3.3);
    return out;
  }
  // Finger tapes, the strips a teacher sticks across a beginner's fingerboard: fingers 1 and 4 in first position,
  // and again in third position
  const TAPES = [2, 4, 5, 7];
  function tapeLines(width, map) {
    return TAPES.map(n => {
      const y = fingerY(n), h = boardHalf(y) - 0.4;
      const p = map || (v => v);
      const [xa, ya] = p([-h, y]), [xb, yb] = p([h, y]);
      return `<line x1="${r1(xa)}" y1="${r1(ya)}" x2="${r1(xb)}" y2="${r1(yb)}" stroke="#f3e7b4" stroke-width="${width}" opacity="0.72" />`;
    }).join('');
  }
  function fittings() {
    const tail = mirrored([0, 1485], [
      [22, 1484, 42, 1486, 49, 1491], [52.6, 1498, 52.6, 1514, 50, 1530], [45, 1578, 31, 1700, 24, 1770], [22.6, 1794, 20, 1815, 0, 1815],
    ]);
    let slots = '';
    for (let s = 0; s < M.strings; s++) {
      const x = r1(spread(s) * M.fretSpan);
      slots += `<circle cx="${x}" cy="${M.fret + 14}" r="${r1(2.6 + STRING_WIDTH[s] * 0.5)}" fill="#000" /><rect x="${r1(x - 1.6)}" y="${M.fret + 14}" width="3.2" height="20" rx="1.6" fill="#000" />`;
    }
    return `
      <rect x="-76" y="${M.bridge - 7}" width="152" height="15.6" rx="3.2" fill="#000" opacity="0.32" transform="translate(6 8)" filter="url(#dbSoft)" />
      <rect x="-76" y="${M.bridge - 7.2}" width="152" height="15.6" rx="3.2" fill="url(#dbMaple)" stroke="#73522a" stroke-width="1.2" />
      <rect x="-55" y="${M.bridge - 4.2}" width="110" height="5.4" rx="2.7" fill="#fff8e4" />
      <path d="M-8,1806 V${M.bodyBottom + 3} M8,1806 V${M.bodyBottom + 3}" stroke="#9aa2ab" stroke-width="3.2" />
      <path d="${tail}" fill="#000" opacity="0.32" transform="translate(7 9)" filter="url(#dbSoft)" />
      <path d="${tail}" fill="url(#dbEbony)" stroke="#000" stroke-width="1.1" />
      <path d="M0,1546 L0,1806" stroke="#5c5c66" stroke-width="3.2" opacity="0.6" />
      <path d="M-49,${M.fret + 1.4} Q0,${M.fret - 3} 49,${M.fret + 1.4}" fill="none" stroke="#8c8c96" stroke-width="3.4" />
      ${slots}`;
  }
  // One string, from its slot in the nut over the bridge to its slot in the tailpiece
  function stringPath(s) {
    return `M${r1(stringX(s, M.nut))},${M.nut - 9} L${r1(stringX(s, M.nut))},${M.nut} L${r1(stringX(s, M.bridge))},${M.bridge} L${r1(spread(s) * M.fretSpan)},${stringEnd(s)}`;
  }
  const stringColor = () => '#cfd5db';   // all four are wound in steel
  function strings() {
    let out = '';
    for (let s = 0; s < M.strings; s++) {
      const xb = stringX(s, M.bridge + 60), xe = spread(s) * M.fretSpan;
      out += `<path d="${stringPath(s)}" fill="none" stroke="#2c2c31" stroke-width="${STRING_WIDTH[s] + 1.6}" opacity="0.5" transform="translate(1.6 2)" />
        <path d="${stringPath(s)}" fill="none" stroke="${stringColor(s)}" stroke-width="${STRING_WIDTH[s]}" />
        <path d="M${r1(xb)},${M.bridge + 60} L${r1(xe)},${stringEnd(s)}" fill="none" stroke="#2d5a47" stroke-width="${STRING_WIDTH[s]}" />`;   // the silk at the tailpiece end
    }
    return out;
  }

  /* ---------------- gradients and filters the drawings use (one <defs> a page) ---------------- */
  function defs() {
    return `
      <radialGradient id="dbVarnish" gradientUnits="userSpaceOnUse" cx="0" cy="640" r="740">
        <stop offset="0" stop-color="#c48a4a" /><stop offset="0.42" stop-color="#9c5f28" /><stop offset="0.78" stop-color="#753f17" /><stop offset="1" stop-color="#4c260c" />
      </radialGradient>
      <radialGradient id="dbEdgeShade" gradientUnits="userSpaceOnUse" cx="0" cy="610" r="670">
        <stop offset="0.58" stop-color="#241003" stop-opacity="0" /><stop offset="1" stop-color="#241003" stop-opacity="0.42" />
      </radialGradient>
      <linearGradient id="dbNeckWood" x1="0" x2="1"><stop offset="0" stop-color="#4c260c" /><stop offset="0.35" stop-color="#96592a" /><stop offset="0.5" stop-color="#bb8046" /><stop offset="0.7" stop-color="#804a1c" /><stop offset="1" stop-color="#432009" /></linearGradient>
      <radialGradient id="dbScrollEye" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stop-color="#b3763c" /><stop offset="1" stop-color="#4c260c" /></radialGradient>
      <linearGradient id="dbBoard" x1="0" x2="1"><stop offset="0" stop-color="#09090b" /><stop offset="0.3" stop-color="#26262b" /><stop offset="0.46" stop-color="#3d3d45" /><stop offset="0.72" stop-color="#1a1a1e" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <linearGradient id="dbEbony" x1="0" x2="1"><stop offset="0" stop-color="#0b0b0d" /><stop offset="0.34" stop-color="#34343b" /><stop offset="0.5" stop-color="#4b4b54" /><stop offset="0.72" stop-color="#1c1c20" /><stop offset="1" stop-color="#050506" /></linearGradient>
      <linearGradient id="dbEbonyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3c44" /><stop offset="0.5" stop-color="#1b1b1f" /><stop offset="1" stop-color="#060607" /></linearGradient>
      <linearGradient id="dbMaple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1dcb0" /><stop offset="0.6" stop-color="#dfc391" /><stop offset="1" stop-color="#b8975f" /></linearGradient>
      <linearGradient id="dbBrass" x1="0" x2="1"><stop offset="0" stop-color="#8a6418" /><stop offset="0.35" stop-color="#f1cf73" /><stop offset="0.5" stop-color="#fff3c0" /><stop offset="0.75" stop-color="#c99a32" /><stop offset="1" stop-color="#7a5510" /></linearGradient>
      <linearGradient id="dbBrassV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6418" /><stop offset="0.3" stop-color="#f1cf73" /><stop offset="0.45" stop-color="#fff3c0" /><stop offset="0.75" stop-color="#c99a32" /><stop offset="1" stop-color="#7a5510" /></linearGradient>
      <linearGradient id="dbSteel" x1="0" x2="1"><stop offset="0" stop-color="#5f6872" /><stop offset="0.35" stop-color="#eef2f5" /><stop offset="0.6" stop-color="#b3bcc5" /><stop offset="1" stop-color="#4d555e" /></linearGradient>
      <linearGradient id="dbSilverV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c858f" /><stop offset="0.35" stop-color="#eef2f5" /><stop offset="0.6" stop-color="#b3bcc5" /><stop offset="1" stop-color="#5f6872" /></linearGradient>
      <radialGradient id="dbRubber" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#5a5a63" /><stop offset="0.5" stop-color="#232327" /><stop offset="1" stop-color="#09090a" /></radialGradient>
      <linearGradient id="dbStick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a65a36" /><stop offset="0.4" stop-color="#77361c" /><stop offset="1" stop-color="#3c170a" /></linearGradient>
      <linearGradient id="dbHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf3" /><stop offset="1" stop-color="#d6ccae" /></linearGradient>
      <radialGradient id="dbPearl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff" /><stop offset="0.5" stop-color="#cfe3ea" /><stop offset="1" stop-color="#8fa3b8" /></radialGradient>
      <filter id="dbSoft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
      <filter id="dbSofter" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="38" /></filter>
      <clipPath id="dbBodyClip"><path d="${BODY}" /></clipPath>
      <clipPath id="dbCavityClip"><path d="${mirrored([0, 110], [...CAVITY, [0, 286]])}" /></clipPath>`;
  }

  // The whole bass, standing: everything that never changes
  function bass(o) {
    return body() + head() + board(o && o.tapes) + fittings() + strings();
  }

  /* ---------------- the bow ----------------
     Drawn lying across the strings with the frog on the LEFT, where the bassist's right hand is as you face
     the bass. In its own millimetres: the hair runs along y = 0 from the frog (x = 0) to the tip (x = 550),
     the stick lies above it (toward the scroll), closest to the hair in the middle, as a tightened bow is.
     It is the shortest and heaviest bow in the orchestra: a thick stick, the broadest ribbon of hair, a big
     blunt head. There are two kinds, and a player learns one of them:
       'french'  the frog is like a cello's, only bigger, with a rounded heel; held from above.
       'german'  the frog is twice as tall and the stick sits high above the hair at that end, so the hand can
                 go round the frog and hold it from the side; its screw button is long. */
  function bow(kind) {
    const german = kind === 'german';
    const H = M.hair, G0 = german ? 51 : 28, G1 = 29;   // the stick's centre above the hair at the frog, and at the head
    const sag = german ? 17 : 14.5;
    const gap = x => { const t = clamp01(x / H); return lerp(G0, G1, t) - sag * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.3)), 1.6); };   // closest to the hair a little past the middle
    const thick = x => lerp(6.2, 4, clamp01(x / H));   // half the stick's thickness
    const back = german ? -64 : -60;                   // where the stick ends and the button begins
    const top = [], under = [];
    for (let x = back; x < H - 34; x += 11) {
      top.push([r1(x), r1(-gap(x) - thick(x))]);
      under.push([r1(x), r1(-gap(x) + thick(x))]);
    }
    const xh = H - 34;                                   // the stick runs in to the head here
    top.push([xh, r1(-gap(xh) - thick(xh))]);
    under.push([xh, r1(-gap(xh) + thick(xh))]);
    const a = r1(-G0 + thick(0));           // the top of the frog, against the stick
    const yT = -G1, tT = thick(H);
    let wind = '';
    for (let x = 39; x < 100; x += 3) wind += `M${r1(x)},${r1(-gap(x) - thick(x) - 0.6)}V${r1(-gap(x) + thick(x) + 0.6)}`;
    let hairs = '';
    for (let k = -1; k <= 1; k++) hairs += `M-5,${r1(k * 1.05)} H${H + 5}`;
    // the frog, the plate on its heel, its pearl eye, the pearl slide along its foot: French, then German
    const frog = german ? `
      <path d="M-64,${a} L4.5,${a} C-3,${r1(a + 6)} -14.4,${r1(a + 17)} -14,-17 C-13.6,-10.4 -8.6,-8.6 0.6,-8.4 L0.6,5.2 L-40,5.2 Q-52.6,5.2 -53.6,-8
        C-55,-23 -60,${r1(a + 13)} -64,${a} Z" fill="url(#dbEbonyV)" stroke="#000" stroke-width="0.8" stroke-linejoin="round" />
      <rect x="-63" y="${r1(a - 1.2)}" width="66.4" height="2.3" fill="url(#dbSilverV)" />
      <path d="M-55.4,-21 C-54.2,-12 -53.4,-4 -51.8,0.2 Q-49.6,3.4 -40,3.4 L-34,3.4" fill="none" stroke="#c6ced6" stroke-width="3.2" />
      <path d="M-32,4.2 H-13" stroke="#d7e6ee" stroke-width="1.9" />
      <rect x="-12.6" y="-8.8" width="13.6" height="14.4" rx="1.4" fill="url(#dbSilverV)" stroke="#4d555e" stroke-width="0.6" />
      <circle cx="-36" cy="${r1(a / 2 + 1)}" r="7.4" fill="url(#dbSilverV)" stroke="#4d555e" stroke-width="0.6" />
      <circle cx="-36" cy="${r1(a / 2 + 1)}" r="5.4" fill="url(#dbPearl)" stroke="#59626c" stroke-width="0.6" />
      <rect x="-70" y="${r1(-G0 - 7.4)}" width="6.4" height="14.8" rx="1.3" fill="url(#dbSilverV)" stroke="#4d555e" stroke-width="0.5" />
      <rect x="-90" y="${r1(-G0 - 7.2)}" width="20.4" height="14.4" fill="#1a1a1e" />
      <rect x="-98" y="${r1(-G0 - 7.4)}" width="8.4" height="14.8" rx="2" fill="url(#dbSilverV)" stroke="#4d555e" stroke-width="0.5" />` : `
      <path d="M-60,${a} L6.5,${a} C1.6,${r1(a + 3.6)} -8.4,${r1(a + 7)} -8,-10.6 C-7.6,-8.2 -3.8,-7 0.6,-6.9 L0.6,4.8 L-49,4.8 Q-60,4.8 -60,-6.4 Z"
        fill="url(#dbEbonyV)" stroke="#000" stroke-width="0.8" stroke-linejoin="round" />
      <rect x="-59" y="${r1(a - 1.1)}" width="64" height="2.1" fill="url(#dbSilverV)" />
      <path d="M-58.3,${r1(a + 1.2)} L-58.3,-6.4 Q-58.3,3 -49,3 L-42,3" fill="none" stroke="#c6ced6" stroke-width="3.2" />
      <path d="M-41,3.8 H-13" stroke="#d7e6ee" stroke-width="1.9" />
      <rect x="-12.6" y="-7.4" width="13.6" height="12.6" rx="1.4" fill="url(#dbSilverV)" stroke="#4d555e" stroke-width="0.6" />
      <circle cx="-33" cy="${r1(a / 2 + 2)}" r="7" fill="url(#dbSilverV)" stroke="#4d555e" stroke-width="0.6" />
      <circle cx="-33" cy="${r1(a / 2 + 2)}" r="5" fill="url(#dbPearl)" stroke="#59626c" stroke-width="0.6" />
      <rect x="-66.4" y="${r1(-G0 - 7.4)}" width="6.6" height="14.8" rx="1.3" fill="url(#dbSilverV)" stroke="#4d555e" stroke-width="0.5" />
      <rect x="-75" y="${r1(-G0 - 7.2)}" width="8.8" height="14.4" fill="#1a1a1e" />
      <rect x="-82" y="${r1(-G0 - 7.4)}" width="7.2" height="14.8" rx="2" fill="url(#dbSilverV)" stroke="#4d555e" stroke-width="0.5" />`;
    return `
      <path d="M-7,-2.4 H${H + 6} V2.4 H-7 Z" fill="url(#dbHair)" stroke="#a89c7c" stroke-width="0.5" />
      <path d="${hairs}" fill="none" stroke="#b9ad8c" stroke-width="0.4" opacity="0.7" />
      <path d="M${top.join('L')}L${under.reverse().join('L')}Z" fill="url(#dbStick)" stroke="#2e1108" stroke-width="0.8" stroke-linejoin="round" />
      <path d="M${xh},${r1(-gap(xh) - thick(xh))} C${H - 16},${r1(yT - tT - 1.6)} ${H + 4},${r1(yT - tT - 2.2)} ${H + 12},${r1(yT + 2)}
        C${H + 17.6},${r1(yT + 10)} ${H + 23},-8.4 ${H + 31},-1 L${H + 31.4},3.2 L${H - 7.4},3.2
        C${H - 7.8},-9 ${H - 11.6},${r1(yT + tT + 4.2)} ${H - 22},${r1(yT + tT + 0.9)} C${H - 26.4},${r1(yT + tT - 0.2)} ${H - 31},${r1(-gap(xh) + thick(xh))} ${xh},${r1(-gap(xh) + thick(xh))} Z"
        fill="url(#dbStick)" stroke="#2e1108" stroke-width="0.8" stroke-linejoin="round" />
      <path d="M${H - 5},${r1(yT - tT + 1.8)} C${H + 3.4},${r1(yT - tT + 2)} ${H + 8},${r1(yT + 1.4)} ${H + 10.8},${r1(yT + 7)}" fill="none" stroke="#d99a6c" stroke-width="1.3" stroke-linecap="round" opacity="0.6" />
      <path d="M${H - 8},1.9 L${H + 30.6},1.9 L${H + 32.6},-1.8 L${H + 34.2},-0.8 L${H + 32.4},5.2 L${H - 8},5.2 Z" fill="#fbf6e6" stroke="#8d8468" stroke-width="0.5" stroke-linejoin="round" />
      <rect x="5" y="${r1(-gap(5) - thick(5) - 1.1)}" width="35" height="${r1(thick(5) * 2 + 2.2)}" rx="2.8" fill="#1a1a1e" transform="rotate(${r1(Math.atan2(gap(5) - gap(40), 35) * 180 / Math.PI)} 5 ${r1(-gap(5))})" />
      <path d="${wind}" stroke="#dfe5ea" stroke-width="2" />
      ${frog}`;
  }

  /* ---------------- the close-up of the fingerboard ----------------
     Half position, first position and third position (the nut down to the fourth finger in third position),
     `zoom` px a millimetre. at(x, y) turns the bass's millimetres into the close-up's px. */
  function closeup(o) {
    const Z = o.zoom, cx = o.cx, y0 = M.nut - o.above, y1 = M.nut + o.below, top = o.top || 0;
    const at = (x, y) => [cx + x * Z, top + (y - y0) * Z];
    const pt = (x, y) => at(x, y).map(r1).join(',');
    const a = M.boardNutHalf, b = boardHalf(y1), bottom = top + (y1 - y0) * Z;
    let inside = '';
    for (let s = 0; s < M.strings; s++) {
      const w = STRING_WIDTH[s] * Z * 0.5, xa = stringX(s, M.nut), xb = stringX(s, y1);
      const up = PEGS[s];   // toward its roller, off the top of the picture
      const t = (M.nut - 9 - y0) / (M.nut - 9 - up.y - 5), xTop = lerp(xa, up.x, t);
      const d = `M${pt(xTop, y0)} L${pt(xa, M.nut - 9)} L${pt(xa, M.nut)} L${pt(xb, y1)}`;
      inside += `<path d="${d}" fill="none" stroke="#000" stroke-width="${r1(w + 2)}" opacity="0.45" transform="translate(1.5 1.5)" />
        <path d="${d}" fill="none" stroke="${stringColor(s)}" stroke-width="${r1(w)}" />
        <path d="${d}" fill="none" stroke="#ffffff" stroke-width="${r1(w * 0.3)}" opacity="0.75" transform="translate(${r1(-w * 0.2)} 0)" />`;
    }
    return {
      at, bottom,
      markup: `
        <path d="M${pt(-boxHalf(y0), y0)} L${pt(boxHalf(y0), y0)} L${pt(31, M.nut - 8)} L${pt(-31, M.nut - 8)} Z" fill="url(#dbNeckWood)" stroke="#261207" stroke-width="1.5" />
        <path d="M${pt(-20.2, y0)} L${pt(20.2, y0)} L${pt(20.6, M.nut - 16)} L${pt(-20.6, M.nut - 16)} Z" fill="#150a04" />
        <path d="M${pt(-a, M.nut)} L${pt(a, M.nut)} L${pt(b, y1)} L${pt(-b, y1)} Z" fill="url(#dbBoard)" stroke="#000" stroke-width="1.2" />
        <path d="M${pt(-a * 0.36, M.nut)} L${pt(-b * 0.36, y1)}" stroke="#63636e" stroke-width="1.6" opacity="0.6" />
        ${o.tapes ? tapeLines(3.2, p => at(p[0], p[1])) : ''}
        <rect x="${r1(cx - 22 * Z)}" y="${r1(top + (M.nut - 10.5 - y0) * Z)}" width="${r1(44 * Z)}" height="${r1(10.5 * Z)}" rx="3" fill="#2f2f35" stroke="#000" stroke-width="1" />
        <rect x="${r1(cx - 20.6 * Z)}" y="${r1(top + (M.nut - 9.3 - y0) * Z)}" width="${r1(41.2 * Z)}" height="4" rx="2" fill="#77777f" opacity="0.8" />
        ${inside}`,
    };
  }

  return { M, STRING_WIDTH, stringX, stringEnd, fingerY, boardHalf, spread, stringPath, defs, bass, bow, closeup, mirrored, BODY };
})();
