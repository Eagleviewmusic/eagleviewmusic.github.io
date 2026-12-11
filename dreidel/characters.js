// The people at the table. Each one is a small drawn bust (SVG), built from a few choices:
// skin, hair shape + colour, shirt, glasses. Faces change with data-mood on the <svg>:
// smile (resting) · happy · sad · ooh.

const INK = '#3b2a35';

export const CAST = [
  { id: 'maya',    name: 'Maya',    skin: '#8d5a3b', hair: 'puffs',    hairColor: '#1f1512', shirt: '#ff7aa8', trim: '#ffd0e0' },
  { id: 'verity',  name: 'Verity',  skin: '#cf9765', hair: 'short',    hairColor: '#3b2416', shirt: '#3f9b6b', trim: '#d9f2e3', glasses: 'square' },
  { id: 'hannah',  name: 'Hannah',  skin: '#fbdfc9', hair: 'braids',   hairColor: '#c8592b', shirt: '#2fb3a8', trim: '#d4f5f1', freckles: true },
  { id: 'leo',     name: 'Leo',     skin: '#f2cc9c', hair: 'straight', hairColor: '#17171c', shirt: '#e3513f', trim: '#ffd9d2' },
  { id: 'grandma', name: 'Mrs. Cortez', skin: '#f0c9a4', hair: 'grandma',  hairColor: '#26262c', shirt: '#8e5bb5', trim: '#e9d8f6', glasses: 'round', old: true },
  { id: 'sofia',   name: 'Sofia',   skin: '#d9a172', hair: 'long',     hairColor: '#3a2319', shirt: '#f4c542', trim: '#fff1c2' },
  { id: 'dev',     name: 'Dev',     skin: '#b9794c', hair: 'wavy',     hairColor: '#1c1412', shirt: '#f2952c', trim: '#ffe2bf' },
  { id: 'eli',     name: 'Eli',     skin: '#5f3b28', hair: 'fade',     hairColor: '#120d0b', shirt: '#4a7fe0', trim: '#d6e4ff' },
];

function shade(hex, f) {          // f < 0 darker, f > 0 lighter
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v =>
    Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f));
  return '#' + ch.map(v => v.toString(16).padStart(2, '0')).join('');
}

const O = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

function hairBack(c) {
  const h = c.hairColor;
  switch (c.hair) {
    case 'puffs':
      return `<circle cx="44" cy="54" r="30" fill="${h}" ${O}/><circle cx="156" cy="54" r="30" fill="${h}" ${O}/>
        <path d="M34 44q8-10 20-8M146 36q12-2 20 8" fill="none" stroke="${shade(h, 0.25)}" stroke-width="3" stroke-linecap="round"/>`;
    case 'long':
      return `<path d="M42 104C36 52 68 32 100 32s64 20 58 72l8 92c-12 12-28 8-32-2V118H66v78c-4 10-20 14-32 2z" fill="${h}" ${O}/>`;
    case 'grandma':
      return `<circle cx="100" cy="30" r="21" fill="${h}" ${O}/>
        <path d="M86 22q14-10 28 0M84 32q16-9 32 0" fill="none" stroke="#c3c6ce" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="100" cy="92" rx="59" ry="56" fill="${h}" ${O}/>`;
    case 'wavy':
      return `<path d="M46 100C38 60 62 40 100 38s62 22 54 62z" fill="${h}" ${O}/>`;
    default:
      return '';
  }
}

function hairFront(c) {
  const h = c.hairColor, hi = shade(h, 0.22);
  switch (c.hair) {
    case 'short':
      // a short cut brushed straight forward: one even fringe across the forehead, no part
      return `<path d="M49 102C44 58 70 37 100 37s56 21 51 65c-2-12-6-21-12-27q-39-11-78 0c-6 6-10 15-12 27z" fill="${h}" ${O}/>
        <path d="M74 60l-2 8M87 56l-1 9M100 55v9M113 56l1 9M126 60l2 8" fill="none" stroke="${hi}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M78 47q20-7 44 0" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round"/>`;
    case 'straight':
      return `<path d="M48 106C42 56 70 36 100 36s58 20 52 70l-6-22-10 4-8-8-10 6-10-8-10 8-10-6-10 8-10-6z" fill="${h}" ${O}/>
        <path d="M78 50q12-7 28-6" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round"/>`;
    case 'fade':
      return `<path d="M51 92C50 58 74 41 100 41s50 17 49 51c-7-18-24-28-49-28s-42 10-49 28z" fill="${h}" ${O}/>
        <path d="M70 60q6 3 4 8M88 52q6 3 4 8M108 52q6 3 4 8M126 60q6 3 4 8" fill="none" stroke="${hi}" stroke-width="2.4" stroke-linecap="round"/>`;
    case 'wavy': {
      const bumps = [[56, 78, 13], [64, 60, 14], [82, 48, 15], [102, 44, 15], [122, 49, 15], [138, 61, 14], [145, 79, 12], [92, 62, 13], [116, 63, 13], [74, 70, 11]];
      return bumps.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${h}" ${O}/>`).join('') +
        bumps.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 1.4}" fill="${h}"/>`).join('') +
        `<path d="M78 46q6-6 14-4M112 44q8-3 14 3" fill="none" stroke="${hi}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    case 'puffs':
      return `<path d="M51 94C50 60 74 43 100 43s50 17 49 51c-8-18-24-27-49-27s-41 9-49 27z" fill="${h}" ${O}/>
        <ellipse cx="62" cy="68" rx="7" ry="5" transform="rotate(-40 62 68)" fill="#ffd23f" ${O}/>
        <ellipse cx="138" cy="68" rx="7" ry="5" transform="rotate(40 138 68)" fill="#ffd23f" ${O}/>`;
    case 'braids': {
      const braid = (x, dir) => [0, 1, 2, 3, 4].map(i =>
        `<ellipse cx="${x + dir * i * 1.5}" cy="${118 + i * 17}" rx="11" ry="11.5" fill="${h}" ${O}/>`).join('') +
        `<rect x="${x + dir * 7.5 - 9}" y="${118 + 5 * 17 - 9}" width="18" height="8" rx="4" fill="#5fd0ff" ${O}/>
         <path d="M${x + dir * 7.5 - 6} ${118 + 5 * 17}l-3 14M${x + dir * 7.5} ${118 + 5 * 17}v15M${x + dir * 7.5 + 6} ${118 + 5 * 17}l3 14" stroke="${h}" stroke-width="4" stroke-linecap="round"/>`;
      return braid(44, -1) + braid(156, 1) +
        `<path d="M48 104C42 58 70 37 100 37s58 21 52 67c-4-20-20-38-52-44-32 6-48 24-52 44z" fill="${h}" ${O}/>
         <path d="M100 38v22" stroke="${shade(h, -0.25)}" stroke-width="2.5" stroke-linecap="round"/>
         <path d="M72 54q10-8 22-9" fill="none" stroke="${shade(h, 0.3)}" stroke-width="3" stroke-linecap="round"/>`;
    }
    case 'long':
      return `<path d="M49 100C46 60 72 40 100 40s54 20 51 60c-8-18-22-28-40-31-14 11-38 16-58 13z" fill="${h}" ${O}/>
        <path d="M52 76C66 50 134 50 148 76" fill="none" stroke="#ff5d8f" stroke-width="7" stroke-linecap="round"/>
        <path d="M52 76C66 50 134 50 148 76" fill="none" stroke="#ffc2d6" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 9"/>`;
    case 'grandma':
      return `<path d="M100 44c-24 0-46 16-50 52 16-8 36-22 50-40 14 18 34 32 50 40-4-36-26-52-50-52z" fill="${h}" ${O}/>
        <path d="M62 82q14-16 30-28M54 92q4-18 22-34M138 82q-14-16-30-28M146 92q-4-18-22-34M44 104q-3 14 4 26M156 104q3 14-4 26"
          fill="none" stroke="#c3c6ce" stroke-width="4.5" stroke-linecap="round"/>`;
    default:
      return '';
  }
}

function glasses(c) {
  if (!c.glasses) return '';
  const frame = c.glasses === 'round' ? '#8a2f4f' : '#2a2a33';
  const lens = c.glasses === 'round'
    ? `<circle cx="80" cy="104" r="16.5" fill="rgba(255,255,255,.28)" stroke="${frame}" stroke-width="4"/>
       <circle cx="120" cy="104" r="16.5" fill="rgba(255,255,255,.28)" stroke="${frame}" stroke-width="4"/>`
    : `<rect x="63" y="90" width="33" height="27" rx="8" fill="rgba(255,255,255,.28)" stroke="${frame}" stroke-width="4"/>
       <rect x="104" y="90" width="33" height="27" rx="8" fill="rgba(255,255,255,.28)" stroke="${frame}" stroke-width="4"/>`;
  return `<g class="glasses">${lens}
    <path d="M96.5 102q3.5-4 7 0" fill="none" stroke="${frame}" stroke-width="4" stroke-linecap="round"/>
    <path d="M63.5 100L51 96M136.5 100L149 96" stroke="${frame}" stroke-width="4" stroke-linecap="round"/>
    <path d="M70 97l6-4M110 97l6-4" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/></g>`;
}

function body(c) {
  const s = c.shirt, dark = shade(s, -0.22);
  const neck = `<path d="M85 146h30v30q-15 10-30 0z" fill="${shade(c.skin, -0.12)}" ${O}/>`;
  if (c.old) {
    // a cardigan over a cream blouse, and a string of pearls
    return neck + `<path d="M22 250c0-46 20-70 60-78l18 12 18-12c40 8 60 32 60 78z" fill="${s}" ${O}/>
      <path d="M82 172l18 12 18-12 8 78H74z" fill="#fff6e6" ${O}/>
      <path d="M82 172c-10 24-12 50-10 78M118 172c10 24 12 50 10 78" fill="none" stroke="${dark}" stroke-width="5" stroke-linecap="round"/>
      <g fill="#fffdf6" stroke="${INK}" stroke-width="1.6">${[[84, 181], [90, 187], [97, 190], [104, 190], [111, 187], [117, 181]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`;
  }
  return neck + `<path d="M28 250c0-44 20-68 56-76q16 14 32 0c36 8 56 32 56 76z" fill="${s}" ${O}/>
    <path d="M84 174q16 14 32 0" fill="none" stroke="${c.trim}" stroke-width="6" stroke-linecap="round"/>
    <path d="M52 250q0-24 6-38M148 250q0-24-6-38" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>`;
}

function face(c) {
  const sk = c.skin, sd = shade(sk, -0.28);
  const dark = parseInt(sk.slice(1, 3), 16) < 150;           // darker skin: lighter blush
  const blush = dark ? 'rgba(255,140,120,.32)' : 'rgba(255,110,120,.32)';
  const brow = c.old ? '#6d6d76' : shade(c.hairColor, 0.12);
  const eye = (x) => `<g class="eye"><ellipse cx="${x}" cy="105" rx="${c.old ? 4.2 : 5}" ry="${c.old ? 5.2 : 6.5}" fill="${INK}"/><circle cx="${x + 1.8}" cy="102.6" r="1.7" fill="#fff"/></g>`;
  return `
    <ellipse cx="50" cy="107" rx="8.5" ry="11.5" fill="${sk}" ${O}/><ellipse cx="150" cy="107" rx="8.5" ry="11.5" fill="${sk}" ${O}/>
    ${c.old ? `<circle cx="50" cy="121" r="3.2" fill="#ffd23f" stroke="${INK}" stroke-width="1.5"/><circle cx="150" cy="121" r="3.2" fill="#ffd23f" stroke="${INK}" stroke-width="1.5"/>` : ''}
    <ellipse cx="100" cy="100" rx="50" ry="55" fill="${sk}" ${O}/>
    <ellipse cx="68" cy="122" rx="9.5" ry="6.5" fill="${blush}"/><ellipse cx="132" cy="122" rx="9.5" ry="6.5" fill="${blush}"/>
    ${c.freckles ? `<g fill="${shade(sk, -0.32)}">${[[62, 116], [68, 119], [74, 115], [126, 115], [132, 119], [138, 116], [96, 113], [104, 113]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5"/>`).join('')}</g>` : ''}
    ${c.old ? `<path d="M82 78q18-5 36 0M88 70q12-3 24 0M64 112q-4 5-2 10M136 112q4 5 2 10M82 128q-6 8-2 16M118 128q6 8 2 16"
        fill="none" stroke="${sd}" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>` : ''}
    <path d="M71 ${c.old ? 89 : 91}q9-5 18-1M111 ${c.old ? 88 : 90}q9-4 18 1" fill="none" stroke="${brow}" stroke-width="3.2" stroke-linecap="round"/>
    <g class="eyes-open">${eye(80)}${eye(120)}</g>
    <g class="eyes-happy" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"><path d="M73 107q7-9 14 0M113 107q7-9 14 0"/></g>
    <path d="M96 117q4 5 8 0" fill="none" stroke="${sd}" stroke-width="2.6" stroke-linecap="round"/>
    <g class="m m-smile"><path d="M85 128q15 13 30 0" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/></g>
    <g class="m m-happy"><path d="M83 126q17 26 34 0z" fill="#7b2634" ${O}/><path d="M91 138q9-6 18 0-9 8-18 0z" fill="#ff8fa3"/></g>
    <g class="m m-sad"><path d="M88 136q12-10 24 0" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/></g>
    <g class="m m-ooh"><ellipse cx="100" cy="133" rx="6.5" ry="7.5" fill="#7b2634" ${O}/></g>`;
}

// Returns the SVG markup of one person.
export function drawPerson(c) {
  return `<svg class="bust" viewBox="0 0 200 250" data-mood="smile" aria-hidden="true">
    ${hairBack(c)}${body(c)}${face(c)}${hairFront(c)}${glasses(c)}</svg>`;
}
