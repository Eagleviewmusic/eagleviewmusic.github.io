// Virtual Harp: its ten examples, and how they are written down (a grand staff: right hand above, left hand below).
//
// HOW AN EXAMPLE IS WRITTEN. `bars` is a list of [right hand, left hand]; each hand is notes with a space between them:
//   w h q e s   whole, half, quarter, eighth, sixteenth      q. e.   a dot: half as long again      rq rh   rests
//   after a slash, the strings, joined with + for several at once:   q/C5   h/C3+G3+C4
//   then, after commas, how they are plucked:
//     ro   rolled: the strings one after another from the lowest up (the wavy line)
//     o    a harmonic: it sounds an octave higher than written (the little circle)
//     gl   a glissando from this string to the next note, over every string between
// The notes name STRINGS, by letter and octave, never sharps and flats: those come from the pedals, as on a real harp,
// and are printed at the start of the line (`key`). `pedals` is the setting a tune is written for.
//
// AN EXAMPLE NEVER MOVES THE PEDALS. The person playing sets the pedals; harp.js offers to set the ones a tune needs,
// and otherwise the tune is played on the strings as they are. Five examples need nothing but the pedals in the middle,
// and the glissando has no setting of its own: it is there to be heard again and again with different pedals.
//
// All of it is playable: four notes at most in a hand (harpists do not use the little finger), none wider than a tenth.
(function (global) {
  'use strict';
  const H = global.HarpShape, G = global.HARP_GLYPHS;
  const TICKS = { w: 48, h: 24, q: 12, e: 6, s: 3 };
  const METERS = { '4/4': { bar: 48, beat: 12, beam: 24 }, '3/4': { bar: 36, beat: 12, beam: 36 }, '6/8': { bar: 36, beat: 18, beam: 18 } };

  // broken chords for the left hand, eight notes long or six
  const four = (a, b, c) => `e/${a} e/${b} e/${c} e/${b}`;
  const six = (a, b, c, d) => `e/${a} e/${b} e/${c} e/${d} e/${c} e/${b}`;
  const C4 = four('C3', 'G3', 'C4'), F4 = four('F3', 'A3', 'C4'), G4 = four('G2', 'D3', 'G3');
  const EXAMPLES = [
    { group: 'Harp sounds', name: 'Broken chords', meter: '4/4', beat: 92, look: 21, strong: 'l',
      tip: 'A chord one string at a time, low to high, handed from the left hand to the right. This is called an arpeggio, from "arpa": Italian for harp.',
      bars: [['rh e/G4 e/C5 e/E5 e/G5', 'e/C3 e/G3 e/C4 e/E4 rh'], ['rh e/C4 e/F4 e/A4 e/C5', 'e/F2 e/C3 e/F3 e/A3 rh'], ['rh e/D4 e/G4 e/B4 e/D5', 'e/G2 e/D3 e/G3 e/B3 rh'], ['w/E4+G4+C5+E5,ro', 'w/C2+G2+C3+E3,ro']] },
    { group: 'Harp sounds', name: 'Rolled chords', meter: '4/4', beat: 72, look: 21,
      tip: 'The wavy line means roll it: the strings of a chord ripple from the lowest to the highest. Harpists use four fingers of each hand, never the little one.',
      bars: [['h/G4+C5+E5,ro h/G4+B4+D5,ro', 'h/C3+G3+C4,ro h/B2+G3+B3,ro'], ['h/E4+A4+C5,ro h/E4+G4+B4,ro', 'h/A2+E3+A3,ro h/G2+E3+G3,ro'], ['h/C4+F4+A4,ro h/E4+G4+C5,ro', 'h/F2+C3+F3,ro h/E2+C3+E3,ro'], ['h/D4+F4+B4,ro h/E4+G4+C5,ro', 'h/G2+D3+G3,ro h/C2+G2+C3,ro']] },
    { group: 'Harp sounds', name: 'Glissando', meter: '4/4', beat: 76, look: 21, any: true,
      tip: 'A finger slides across the strings. It plays whatever the pedals are set to: choose something from "Pedals set for" (try Whole tones) and play it again.',
      bars: [['h/C4,gl h/C6,gl', 'w/C2+C3'], ['h/C4,gl h/G6,gl', 'w/C2+C3'], ['h/E4,gl h/E6', 'w/C2+C3'], ['w/C4+G4+C5+E5,ro', 'w/C2+C3']] },
    { group: 'Harp sounds', name: 'Harmonics', meter: '4/4', beat: 80, look: 21,
      tip: 'The side of the hand rests half way along the string as the thumb plucks it, and it rings like a small bell, an octave higher than written. A little circle marks each one.',
      bars: [['q/E4,o q/G4,o h/C5,o', 'w/C3+G3+E4,ro'], ['q/D4,o q/F4,o h/A4,o', 'w/D3+A3+F4,ro'], ['q/D4,o q/G4,o h/B4,o', 'w/G2+D3+B3,ro'], ['q/E4,o q/G4,o h/C5,o', 'w/C3+G3+E4,ro']] },
    { group: 'Harp sounds', name: 'Whispering', meter: '4/4', beat: 84, look: 21, soft: true,
      tip: 'Bisbigliando, Italian for whispering: the fingers flutter back and forth over a few strings, quick and very soft.',
      bars: [['s/G4 s/C5 s/E5 s/C5 s/G4 s/C5 s/E5 s/C5 s/G4 s/C5 s/E5 s/C5 s/G4 s/C5 s/E5 s/C5', 'w/C3+G3'], ['s/A4 s/C5 s/E5 s/C5 s/A4 s/C5 s/E5 s/C5 s/A4 s/C5 s/E5 s/C5 s/A4 s/C5 s/E5 s/C5', 'w/A2+E3'], ['s/A4 s/C5 s/F5 s/C5 s/A4 s/C5 s/F5 s/C5 s/A4 s/C5 s/F5 s/C5 s/A4 s/C5 s/F5 s/C5', 'w/F2+C3'], ['s/G4 s/B4 s/D5 s/B4 s/G4 s/B4 s/D5 s/B4 h/G4+C5+E5,ro', 'h/G2+D3 h/C3+G3,ro']] },
    { group: 'Tunes', name: 'Twinkle, Twinkle', meter: '4/4', beat: 104, look: 21,
      tip: 'The tune in the right hand, broken chords in the left. Every pedal in the middle: all naturals.',
      bars: [['q/C5 q/C5 q/G5 q/G5', C4 + ' ' + C4], ['q/A5 q/A5 h/G5', F4 + ' ' + C4], ['q/F5 q/F5 q/E5 q/E5', F4 + ' ' + C4], ['q/D5 q/D5 h/C5', G4 + ' e/C3 e/G3 q/C4'],
        ['q/G5 q/G5 q/F5 q/F5', C4 + ' ' + F4], ['q/E5 q/E5 h/D5', C4 + ' ' + G4], ['q/G5 q/G5 q/F5 q/F5', C4 + ' ' + F4], ['q/E5 q/E5 h/D5', C4 + ' ' + G4],
        ['q/C5 q/C5 q/G5 q/G5', C4 + ' ' + C4], ['q/A5 q/A5 h/G5', F4 + ' ' + C4], ['q/F5 q/F5 q/E5 q/E5', F4 + ' ' + C4], ['q/D5 q/D5 h/E4+G4+C5,ro', G4 + ' h/C2+G2+C3,ro']] },
    { group: 'Tunes', name: 'Scarborough Fair', meter: '3/4', beat: 116, look: 21,
      tip: 'An old English song. It begins and ends on D, but with every pedal in the middle: that is what gives it its ancient sound (the Dorian mode).',
      bars: (() => {
        const Dm = six('D3', 'A3', 'D4', 'F4'), C = six('C3', 'G3', 'C4', 'E4'), F = six('F2', 'C3', 'F3', 'A3'), GG = six('G2', 'D3', 'G3', 'B3');
        return [['h/D5 q/D5', Dm], ['h/A5 q/A5', Dm], ['q./E5 e/F5 q/E5', C], ['h./D5', Dm], ['rq q/A5 q/C6', F], ['h/D6 q/C6', Dm], ['q/A5 q/B5 q/G5', GG], ['h./A5', Dm],
          ['rh q/D6', Dm], ['h/D6 q/D6', Dm], ['h/C6 q/A5', F], ['q/A5 q/G5 q/F5', F], ['q/E5 h/C5', C], ['h./C5', C], ['h/D5 q/A5', Dm], ['h/G5 q/F5', GG], ['q/E5 q/D5 q/C5', C], ['h./F4+A4+D5,ro', 'h./D3+A3+D4,ro']];
      })() },
    { group: 'Tunes', name: 'The Ash Grove', meter: '3/4', beat: 112, look: 28, key: 'F#', pedals: 'D C B E F# G A',
      tip: 'A Welsh tune, from the country whose national instrument is the harp. G major: the F pedal is down.',
      bars: (() => {
        const GG = six('G2', 'D3', 'G3', 'B3'), C = six('C3', 'G3', 'C4', 'E4'), D = six('D3', 'A3', 'D4', 'F4');
        return [['q/D5', 'rq'], ['q/G5 q/B5 e/D6 e/C6', GG], ['q/B5 q/G5 q/G5', GG], ['q/A5 e/C6 e/B5 e/A5 e/G5', C], ['q/F5 q/D5 q/D5', D],
          ['q/G5 e/B5 e/A5 e/G5 e/F5', GG], ['q/E5 q/C5 q/E5', C], ['q/D5 q/G5 q/F5', 'e/D3 e/G3 e/B3 e/D4 e/C4 e/A3'], ['h./D5+G5,ro', 'h./G2+D3+G3+B3,ro']];
      })(), pickup: true },
    { group: 'Tunes', name: 'Canon in D', meter: '4/4', beat: 100, look: 21, key: 'F# C#', pedals: 'D C# B E F# G A',
      tip: 'By Johann Pachelbel, about 1680. The left hand walks round the same eight chords. D major: the F and C pedals are down.',
      bars: (() => {
        const D = four('D3', 'A3', 'D4'), A = four('A2', 'E3', 'A3'), Bm = four('B2', 'F3', 'B3'), Fm = four('F2', 'C3', 'F3'), GG = four('G2', 'D3', 'G3');
        const L = [D + ' ' + A, Bm + ' ' + Fm, GG + ' ' + D, GG + ' ' + A];
        return [['h/F5 h/E5', L[0]], ['h/D5 h/C5', L[1]], ['h/B4 h/A4', L[2]], ['h/B4 h/C5', L[3]],
          ['q/D5 q/F5 q/A5 q/G5', L[0]], ['q/F5 q/D5 q/F5 q/E5', L[1]], ['q/D5 q/B4 q/D5 q/A5', L[2]], ['q/G5 q/B5 q/A5 q/G5', L[3]], ['w/F4+A4+D5+F5,ro', 'w/D2+A2+D3,ro']];
      })() },
    { group: 'Tunes', name: 'Silent Night', meter: '6/8', beat: 44, look: 21, key: 'Bb Eb', pedals: 'D C Bb Eb F G A',
      tip: 'By Franz Gruber, 1818. B flat major: the B and E pedals are up.',
      bars: (() => {
        const Bb = six('B2', 'F3', 'B3', 'D4'), F = six('F2', 'C3', 'F3', 'A3'), Eb = six('E3', 'G3', 'B3', 'E4');
        const calm = ['e./F5 s/G5 e/F5 q./D5', Bb], round = ['q/G5 e/G5 e./B5 s/A5 e/G5', Eb];
        return [calm, calm, ['q/C6 e/C6 q./A5', F], ['q/B5 e/B5 q./F5', Bb], round, calm, round, calm,
          ['q/C6 e/C6 e./E6 s/C6 e/A5', F], ['q./B5 q./D6', Bb], ['e/B5 e/F5 e/D5 e./F5 s/E5 e/C5', 'e/B2 e/F3 e/B3 e/F2 e/C3 e/A3'], ['h./D5+F5+B5,ro', 'h./B2+F3+B3,ro']];
      })() },
  ];

  // ---------- reading them ----------
  function readHand(text, hand, bar, at0, ex) {
    let at = at0;
    return text.split(' ').map(tok => {
      const m = /^(r?)([whqes])(\.?)(?:\/([^,]+)((?:,[a-z]+)*))?$/.exec(tok);
      if (!m || !!m[1] === !!m[4]) throw new Error(`"${ex.name}" bar ${bar + 1}: cannot read "${tok}"`);
      const dur = TICKS[m[2]] * (m[3] ? 1.5 : 1), marks = (m[5] || '').split(',').filter(Boolean);
      const notes = m[4] ? m[4].split('+').map(p => {
        const q = /^([A-G])(\d)$/.exec(p); if (!q) throw new Error(`"${ex.name}" bar ${bar + 1}: no string "${p}"`);
        return { i: H.indexOf(q[1], Number(q[2])), letter: q[1], step: Number(q[2]) * 7 + H.LETTERS.indexOf(q[1]) };
      }).sort((a, b) => a.i - b.i) : [];
      const e = { hand, bar, at, dur, base: m[2], dot: !!m[3], rest: !!m[1], notes, roll: marks.includes('ro'), harm: marks.includes('o'), gliss: marks.includes('gl') };
      at += dur;
      return e;
    });
  }
  EXAMPLES.forEach((ex, n) => {
    ex.n = n;
    const M = METERS[ex.meter];
    ex.events = []; ex.starts = []; ex.lens = [];
    let at = 0;
    ex.bars.forEach(([r, l], b) => {
      const R = readHand(r, 'r', b, at, ex), L = readHand(l, 'l', b, at, ex), sum = a => a.reduce((s, e) => s + e.dur, 0);
      const want = b === 0 && ex.pickup ? sum(R) : M.bar;
      if (sum(R) !== want || sum(L) !== want) throw new Error(`"${ex.name}" bar ${b + 1}: ${sum(R)} and ${sum(L)} ticks, not ${want}`);
      ex.starts.push(at); ex.lens.push(want);
      ex.events.push(...R, ...L);
      at += want;
    });
    ex.total = at;
    ex.events.forEach((e, k) => { e.k = k; });
    // a glissando needs to know where it is going; two hands rolling together make one long roll
    ['r', 'l'].forEach(h => { const seq = ex.events.filter(e => e.hand === h && !e.rest); seq.forEach((e, k) => { if (e.gliss) e.to = seq[k + 1]; }); });
    ex.events.forEach(e => { if (e.roll) e.mate = ex.events.find(o => o !== e && o.at === e.at && o.roll) || null; });
    ex.letters = [...new Set(ex.events.flatMap(e => e.notes.map(q => q.letter)))];
    ex.set = ex.any ? null : H.setting(ex.pedals || '');
  });

  // ---------- writing them down ----------
  const SP = 7.4, GS = SP / 360, GAP = 5.2 * SP, HEIGHT = 164;
  let TOP = 40, LOWTOP = TOP + 4 * SP + GAP;                    // where the two staves stand: set for each example by stand()
  const f = v => v.toFixed(2);
  const glyph = (name, x, y, k = 1) => `<path fill="currentColor" d="${G[name].d}" transform="translate(${f(x)} ${f(y)}) scale(${(GS * k).toFixed(5)})"/>`;
  const line = (x1, y1, x2, y2, w) => `<path d="M${f(x1)},${f(y1)}L${f(x2)},${f(y2)}" stroke="currentColor" stroke-width="${w}"/>`;
  const yOf = (step, hand) => hand === 'r' ? TOP + (38 - step) * SP / 2 : LOWTOP + (26 - step) * SP / 2;      // top lines: F5 (38), A3 (26)
  const KEYS = { r: { 'F#': 38, 'C#': 35, Bb: 34, Eb: 37 }, l: { 'F#': 24, 'C#': 21, Bb: 20, Eb: 23 } };

  // Room above the staves for an example's highest notes, and below for its lowest; what is over is shared out
  function stand(ex) {
    const steps = h => ex.events.filter(e => e.hand === h).flatMap(e => e.notes.map(q => q.step)), quick = ex.events.some(e => e.hand === 'l' && !e.rest && e.dur < 12);
    const above = Math.max(12, (Math.max(...steps('r')) - 38) * SP / 2 + 9), below = Math.max(8, (18 - Math.min(...steps('l'))) * SP / 2 + 7, quick ? 27 : 0);
    TOP = above + Math.max(0, HEIGHT - above - below - 8 * SP - GAP) / 2;
    LOWTOP = TOP + 4 * SP + GAP;
  }

  // One line of music: bars `a` to `b` (not included), `width` wide. Everything that sounds is a <g class="ev" data-k>.
  function engrave(ex, a, b, width) {
    stand(ex);
    let g = '', x = 13;
    const right = width - 5, staff = y => [0, 1, 2, 3, 4].map(k => `<path d="M12,${f(y + k * SP)}H${f(right)}" stroke="#6b7280" stroke-width=".8"/>`).join('');
    g += staff(TOP) + staff(LOWTOP);
    const barline = (bx, w = 1.1) => `<path d="M${f(bx)},${TOP}V${f(LOWTOP + 4 * SP)}" stroke="#374151" stroke-width="${w}"/>`;
    const mid = (TOP + LOWTOP + 4 * SP) / 2, end = LOWTOP + 4 * SP;
    g += barline(12) + `<path d="M9,${TOP}C1,${TOP + 26} 9,${mid - 14} 2.5,${mid}C9,${mid + 14} 1,${end - 26} 9,${end}C5,${end - 22} 11.5,${mid + 16} 5,${mid}C11.5,${mid - 16} 5,${TOP + 22} 9,${TOP}Z" fill="#1f2937"/>`;
    x += 5;
    g += glyph('gClef', x, TOP + 3 * SP) + glyph('fClef', x, LOWTOP + SP);
    x += Math.max(G.gClef.w, G.fClef.w) * GS + 6;
    (ex.key ? ex.key.split(' ') : []).forEach(k => {
      const name = k[1] === '#' ? 'accidentalSharp' : 'accidentalFlat';
      g += glyph(name, x, yOf(KEYS.r[k], 'r')) + glyph(name, x, yOf(KEYS.l[k], 'l'));
      x += G[name].w * GS + 1.6;
    });
    if (ex.key) x += 4;
    if (a === 0) {
      const [n1, n2] = ex.meter.split('/'), w = Math.max(G['timeSig' + n1].w, G['timeSig' + n2].w) * GS;
      [TOP, LOWTOP].forEach(y => { [n1, n2].forEach((d, k) => { const q = G['timeSig' + d]; g += glyph('timeSig' + d, x + (w - q.w * GS) / 2 - q.x0 * GS, y + (1 + 2 * k) * SP - (q.y0 + q.h / 2) * GS); }); });
      x += w + 7;
    }

    // where each moment stands: the same for both hands, more room for longer notes
    const evs = ex.events.filter(e => e.bar >= a && e.bar < b), times = [...new Set(evs.map(e => e.at))].sort((p, q) => p - q);
    const room = [], extra = t => (evs.some(e => e.at === t && e.roll) ? 9 : 0);
    let units = 0, fixed = 0;
    const lastEnd = ex.starts[b - 1] + ex.lens[b - 1];
    times.forEach((t, k) => { const next = k + 1 < times.length ? times[k + 1] : lastEnd, u = Math.pow((next - t) / 6, 0.62); room.push(u); units += u; fixed += extra(t); });
    const PAD = 11, space = right - x - fixed - (b - a) * PAD * 1.5, unit = Math.min(space / units, 44), X = new Map(), barX = [];
    let cx = x;
    times.forEach((t, k) => {
      const at = ex.starts.indexOf(t);
      if (at > a) { barX.push(cx - 1); cx += PAD * 0.5; }
      if (at >= a) cx += PAD * 0.5;
      cx += extra(t);
      X.set(t, cx); cx += room[k] * unit;
      if (at >= a) cx += PAD * 0.5;
    });
    const finish = Math.min(right, cx + 2);
    barX.forEach(bx => { g += barline(bx); });
    if (b === ex.bars.length) g += barline(finish - 5) + barline(finish - 1.5, 3); else g += barline(finish);
    if (finish < right - 2) g = g.split(`H${f(right)}`).join(`H${f(finish)}`);         // (a short last line stops where its music does)

    // which notes are joined by a beam
    const groups = [];
    ['r', 'l'].forEach(hand => {
      let cur = null;
      evs.filter(e => e.hand === hand).forEach(e => {
        const M = METERS[ex.meter], inBar = e.at - ex.starts[e.bar], quick = !e.rest && (e.base === 'e' || e.base === 's');
        const size = e.base === 's' && ex.meter !== '6/8' ? 12 : M.beam, slot = e.bar + ':' + Math.floor(inBar / size) + ':' + size;
        if (!quick) { cur = null; if (!e.rest) groups.push([e]); return; }
        if (cur && cur.slot === slot) cur.push(e); else { cur = [e]; cur.slot = slot; groups.push(cur); }
      });
    });

    const parts = new Map(evs.map(e => [e, '']));
    const add = (e, s) => parts.set(e, parts.get(e) + s);
    evs.forEach(e => {
      const ex0 = X.get(e.at), top = e.hand === 'r' ? TOP : LOWTOP;
      if (e.rest) {
        const name = { w: 'restWhole', h: 'restHalf', q: 'restQuarter', e: 'rest8th', s: 'rest16th' }[e.base];
        // a rest in the middle of the time it fills, when it is long
        add(e, glyph(name, ex0 - 1, top + (e.base === 'w' ? 1 : 2) * SP));
        return;
      }
      const head = { w: 'noteheadWhole', h: 'noteheadHalf' }[e.base] || 'noteheadBlack', w = G[head].w * GS;
      e.w = w; e.x = ex0;
      e.ys = e.notes.map(q => yOf(q.step, e.hand));
      e.notes.forEach((q, k) => {
        const y = e.ys[k];
        for (let l = top - SP; l >= y - 0.1; l -= SP) add(e, line(ex0 - 3, l, ex0 + w + 3, l, 1));
        for (let l = top + 5 * SP; l <= y + 0.1; l += SP) add(e, line(ex0 - 3, l, ex0 + w + 3, l, 1));
        add(e, `<g class="head" data-s="${q.i}">${glyph(head, ex0, y)}</g>`);
        if (e.dot) add(e, glyph('augmentationDot', ex0 + w + 2.6, (Math.round((y - top) / (SP / 2)) % 2 === 0) ? y - SP / 2 : y));
      });
      const ink = `stroke="currentColor" fill="none" stroke-width="1.2"`;
      if (e.harm) add(e, `<circle cx="${f(ex0 + w / 2)}" cy="${f(Math.min(...e.ys) - (e.notes[0].step < 34 ? 3.9 : 1.3) * SP)}" r="2.7" ${ink}/>`);
      if (e.roll && !(e.mate && e.hand === 'l')) {
        const y1 = Math.min(...e.ys) - 4, y2 = Math.max(...(e.mate ? e.mate.notes.map(q => yOf(q.step, 'l')) : e.ys)) + 4;
        let d = `M${f(ex0 - 6)},${f(y1)}`; for (let y = y1, k = 0; y < y2; y += 3.6, k++) d += `q${k % 2 ? -2.6 : 2.6},1.8 0,3.6`;
        add(e, `<path d="${d}" ${ink} style="stroke-width:1.3"/>`);
      }
    });
    // a glissando: a slanting line to the next note (or off the edge, if that is on the next line)
    evs.filter(e => e.gliss).forEach(e => {
      const y1 = e.ys[0], next = e.to, here = X.has(next.at) && next.bar < b, x2 = here ? X.get(next.at) - 4 : finish - 6, y2 = here ? yOf(next.notes[0].step, 'r') : y1 + (yOf(next.notes[0].step, 'r') - y1) * 0.8;
      const x1 = e.x + e.w + 4, ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      add(e, line(x1, y1, x2, y2, 1.2) + `<text x="0" y="-3" text-anchor="middle" font-size="9.5" font-style="italic" font-family="Georgia, serif" fill="currentColor" transform="translate(${f((x1 + x2) / 2)} ${f((y1 + y2) / 2)}) rotate(${f(ang)})">gliss.</text>`);
    });
    // stems, flags and beams
    groups.forEach(gr => {
      const e0 = gr[0]; if (e0.base === 'w') return;
      const midLine = e0.hand === 'r' ? 34 : 22, far = gr.flatMap(e => e.notes.map(q => q.step - midLine)).reduce((p, q) => Math.abs(q) > Math.abs(p) ? q : p, 0);
      const up = far < 0, dir = up ? -1 : 1, sx = e => up ? e.x + e.w - 0.6 : e.x + 0.6, near = e => up ? Math.max(...e.ys) : Math.min(...e.ys), tip = e => up ? Math.min(...e.ys) : Math.max(...e.ys);
      if (gr.length === 1) {
        const y = tip(e0) + dir * 3.4 * SP;
        add(e0, line(sx(e0), near(e0) + dir * 1.2, sx(e0), y, 1.15));
        if (e0.base === 'e' || e0.base === 's') add(e0, glyph((e0.base === 'e' ? 'flag8th' : 'flag16th') + (up ? 'Up' : 'Down'), sx(e0) - 0.5, y));
        return;
      }
      const last = gr[gr.length - 1], run = sx(last) - sx(e0);
      let k = Math.max(-0.22, Math.min(0.22, (tip(last) - tip(e0)) / run * 0.6)), y0 = tip(e0) + dir * 3.1 * SP;
      const at = xx => y0 + k * (xx - sx(e0));
      gr.forEach(e => { const short = dir * (at(sx(e)) - tip(e)), min = (e.base === 's' ? 2.9 : 2.5) * SP; if (short < min) y0 += dir * (min - short); });
      gr.forEach(e => add(e, line(sx(e), near(e) + dir * 1.2, sx(e), at(sx(e)), 1.15)));
      const beam = (x1, x2, off) => `<path d="M${f(x1)},${f(at(x1) + off)}L${f(x2)},${f(at(x2) + off)}v${f(-dir * 3.6)}L${f(x1)},${f(at(x1) + off - dir * 3.6)}Z" fill="currentColor"/>`;
      let s = beam(sx(e0) - 0.55, sx(last) + 0.55, 0);
      gr.forEach((e, j) => {
        if (e.base !== 's') return;
        const nx = gr[j + 1], pv = gr[j - 1];
        if (nx && nx.base === 's') s += beam(sx(e) - 0.5, sx(nx) + 0.5, -dir * 5.4);
        else if (!pv || pv.base !== 's') s += nx ? beam(sx(e), sx(e) + 7, -dir * 5.4) : beam(sx(e) - 7, sx(e), -dir * 5.4);
      });
      g += `<g class="beam">${s}</g>`;
    });
    evs.forEach(e => { g += `<g class="ev" data-k="${e.k}">${parts.get(e)}</g>`; });
    return `<svg class="music" viewBox="0 0 ${f(width)} ${HEIGHT}" width="${f(width)}" height="${HEIGHT}" role="img" aria-label="${ex.name.replace(/"/g, '')}, bars ${a + 1} to ${b}">${g}</svg>`;
  }

  // The bars that share a line: as many as fit without the notes crowding
  function pages(ex, width) {
    const out = [], room = width - 95;
    let a = 0;
    const need = b => { const ts = new Set(ex.events.filter(e => e.bar === b).map(e => e.at)); const t = [...ts].sort((p, q) => p - q); return t.reduce((s, v, k) => s + Math.pow(((k + 1 < t.length ? t[k + 1] : ex.starts[b] + ex.lens[b]) - v) / 6, 0.62) * 18.5, 0) + 24; };
    while (a < ex.bars.length) {
      let b = a, w = 0; const most = a === 0 && ex.pickup ? 5 : 4;
      while (b < ex.bars.length && b - a < most && (b === a || w + need(b) <= room)) { w += need(b); b++; }
      if (b === ex.bars.length - 1 && b > a && w + need(b) <= room * 1.1) b++;       // (one bar left over: squeeze it in)
      out.push([a, b]); a = b;
    }
    // (three bars and then one: two and two)
    const n = out.length; if (n > 1 && out[n - 1][1] - out[n - 1][0] === 1 && out[n - 2][1] - out[n - 2][0] === 3) { out[n - 2][1]--; out[n - 1][0]--; }
    return out;
  }

  global.HarpMusic = { EXAMPLES, METERS, engrave, pages, HEIGHT };
})(window);
