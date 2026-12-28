// The Virtual Bass's excerpts: well-known tunes for the double bass, which the page plays itself (the Notes |
// Excerpts switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// The page's notes are the ones the bass SOUNDS (an octave below its written music), low E up to the D on the
// G string, so every tune here lies inside them. `shift` moves a whole tune (-12 = down an octave).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs bass
window.ORCHESTRA_EXCERPTS = [
  { title: 'Symphony No. 1', by: 'Mahler', from: 'third movement', meter: '4/4', tempo: 76, shift: -12, notes: `
      (D3:q E3 F3:e E3 D3:q) | (D3:q E3 F3:e E3 D3:q) | (F3:q G3 A3:h) | (F3:q G3 A3:h) |
      (A3:e. Bb3:s A3:e G3 F3 E3 D3:q) | (A3:e. Bb3:s A3:e G3 F3 E3 D3:q) | (A3:q A2 D3:h) | (A3:q A2 D3:h)` },
  { title: 'The Elephant', by: 'Saint-Saëns', from: 'The Carnival of the Animals', meter: '3/8', tempo: 88, shift: -12, notes: `
      Bb2:e Eb3 Eb3 | Eb3:e (F3:s Eb3 D3 Eb3) | Bb2:e F3 F3 | F3:q Ab3:e | (G3:s Ab3) Bb3:e G3 | (Eb3:s F3) G3:e Eb3 | (C3:s D3) Eb3:e F3 | (F3:s Eb3 D3 C3) Bb2:e` },
  { title: 'Ode to Joy', by: 'Beethoven', from: 'Symphony No. 9', meter: '4/4', tempo: 120, shift: -12, notes: `
      (F#3:h G3:q A3) | (A3 G3 F#3 E3) | (D3:h E3:q F#3) | (F#3:q. E3:e) E3:h | (F#3:h G3:q A3) | (A3 G3 F#3 E3) | (D3:h E3:q F#3) | (E3:q. D3:e) D3:h` },
  { title: 'In the Hall of the Mountain King', by: 'Grieg', from: 'Peer Gynt', meter: '4/4', tempo: 120, shift: -12, notes: `
      B2:e' C#3' D3' E3' F#3' D3' F#3:q' | F3:e' C#3' F3:q' E3:e' C3' E3:q' | B2:e' C#3' D3' E3' F#3' D3' F#3' B3' | A3' F#3' D3' F#3' A3:q' r |
      F#3:e' G#3' A#3' B3' C#4' A#3' C#4:q' | D4:e' A#3' D4:q' C#4:e' A#3' C#4:q' | F#3:e' G#3' A#3' B3' C#4' A#3' C#4:q' | D4:e' A#3' D4:q' C#4:q' r` },
  { title: 'Unfinished Symphony', by: 'Schubert', from: 'Symphony No. 8, the opening', meter: '3/4', tempo: 112, notes: `
      (B2:h. | C#3:h D3:q) | (B2:h. | A2:q F#2 G2) | (D2:h C#2:q | F#2:h.) | ^:h.` },
  { title: 'Canon in D', by: 'Pachelbel', meter: '4/4', tempo: 66, notes: `
      D3:q_ A2_ B2_ F#2_ | G2_ D2_ G2_ A2_ | D3_ A2_ B2_ F#2_ | G2_ D2_ G2_ A2_ | D3:h` },
];
