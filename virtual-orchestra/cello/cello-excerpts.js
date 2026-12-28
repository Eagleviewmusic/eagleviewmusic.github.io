// The Virtual Cello's excerpts: well-known tunes for the cello, which the page plays itself (the Notes | Excerpts
// switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// The page has the first position's notes (low C to the E♭ on the A string), so every tune here lies inside them.
// `shift` moves a whole tune (-12 = down an octave).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs cello
window.ORCHESTRA_EXCERPTS = [
  { title: 'Cello Suite No. 1: Prelude', by: 'J. S. Bach', meter: '4/4', tempo: 72, notes: `
      (G2:s D3 B3 A3 B3 D3 B3 D3) (G2 D3 B3 A3 B3 D3 B3 D3) | (G2 E3 C4 B3 C4 E3 C4 E3) (G2 E3 C4 B3 C4 E3 C4 E3) |
      (G2 F#3 C4 B3 C4 F#3 C4 F#3) (G2 F#3 C4 B3 C4 F#3 C4 F#3) | (G2 G3 B3 A3 B3 G3 B3 G3) (G2 G3 B3 A3 B3 G3 B3 F#3) | G3:h` },
  { title: 'The Swan', by: 'Saint-Saëns', from: 'The Carnival of the Animals', meter: '6/4', tempo: 84, shift: -12, notes: `
      (G4:q F#4 B3 E4 D4 G3) | (A3:h+e B3:e C4:h) r:q | (E3:h F#3:e G3 A3 B3 C4 D4 E4 F#4 | B4:h.+e) r:e r:h` },
  { title: 'Canon in D', by: 'Pachelbel', meter: '4/4', tempo: 66, notes: `
      D3:q_ A2_ B2_ F#2_ | G2_ D2_ G2_ A2_ | D3_ A2_ B2_ F#2_ | G2_ D2_ G2_ A2_ | D3:h` },
  { title: 'Unfinished Symphony', by: 'Schubert', from: 'Symphony No. 8, second theme', meter: '3/4', tempo: 100, notes: `
      (G3:q D3:q. G3:e) | (F#3:e. G3:s A3:q. G3:e) | (F#3:e. G3:s A3:e D3 E3 F#3) | (G3:q D3:h) |
      (G3:q D3:q. G3:e) | (G#3:e. A3:s B3:q. A3:e) | (G#3:e. A3:s B3:e E3 F#3 G#3) | (A3:q E3:q. G#3:e) | (A3:q D3 E3:e F#3) | G3:h.` },
  { title: 'Ode to Joy', by: 'Beethoven', from: 'Symphony No. 9', meter: '4/4', tempo: 120, notes: `
      (F#3:h G3:q A3) | (A3 G3 F#3 E3) | (D3:h E3:q F#3) | (F#3:q. E3:e) E3:h | (F#3:h G3:q A3) | (A3 G3 F#3 E3) | (D3:h E3:q F#3) | (E3:q. D3:e) D3:h` },
  { title: 'Symphony No. 5', by: 'Beethoven', from: 'third movement', meter: '3/4', tempo: 240, notes: `
      (G2:q | C3 Eb3 G3 | C4:h Eb4:q | D4:h F#3:q | G3:h. | ^:h.)` },
  { title: 'In the Hall of the Mountain King', by: 'Grieg', from: 'Peer Gynt', meter: '4/4', tempo: 120, notes: `
      B2:e' C#3' D3' E3' F#3' D3' F#3:q' | F3:e' C#3' F3:q' E3:e' C3' E3:q' | B2:e' C#3' D3' E3' F#3' D3' F#3' B3' | A3' F#3' D3' F#3' A3:q' r |
      F#3:e' G#3' A#3' B3' C#4' A#3' C#4:q' | D4:e' A#3' D4:q' C#4:e' A#3' C#4:q' | F#3:e' G#3' A#3' B3' C#4' A#3' C#4:q' | D4:e' A#3' D4:q' C#4:q' r` },
  { title: 'Londonderry Air', by: 'Irish folk song', from: '"Danny Boy"', meter: '4/4', tempo: 72, shift: -12, notes: `
      D4:e Eb4 F4 | G4:q. F4:e G4 C5 Bb4 G4 | F4 Eb4 C4:q r:e Eb4 G4 Ab4 | Bb4:q. C5:e Bb4 G4 Eb4 G4 | F4:h r:e D4 Eb4 F4 |
      G4:q. F4:e G4 C5 Bb4 G4 | F4 Eb4 C4 B3 C4 D4 Eb4 F4 | G4:q. Ab4:e G4 F4 Eb4 F4 | Eb4:h.` },
];
