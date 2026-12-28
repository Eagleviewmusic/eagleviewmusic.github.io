// The Virtual Recorder's excerpts: the tunes recorder players know, which the page plays itself (the Notes |
// Excerpts switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// Written as recorder music is written (a soprano recorder sounds an octave higher).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs recorder
window.ORCHESTRA_EXCERPTS = [
  { title: 'Hot Cross Buns', by: 'English nursery song', meter: '4/4', tempo: 112, notes: `
      B4:q A4 G4:h | B4:q A4 G4:h | G4:e G4 G4 G4 A4 A4 A4 A4 | B4:q A4 G4:h` },
  { title: 'Mary Had a Little Lamb', by: 'American nursery song', meter: '4/4', tempo: 120, notes: `
      B4:q A4 G4 A4 | B4 B4 B4:h | A4:q A4 A4:h | B4:q D5 D5:h | B4:q A4 G4 A4 | B4 B4 B4 B4 | A4 A4 B4 A4 | G4:w` },
  { title: 'Au clair de la lune', by: 'French folk song', meter: '4/4', tempo: 112, notes: `
      G4:q G4 G4 A4 | B4:h A4 | G4:q B4 A4 A4 | G4:w | G4:q G4 G4 A4 | B4:h A4 | G4:q B4 A4 A4 | G4:w` },
  { title: 'Frère Jacques', by: 'French folk song', meter: '4/4', tempo: 116, notes: `
      G4:q A4 B4 G4 | G4 A4 B4 G4 | B4 C5 D5:h | B4:q C5 D5:h | (D5:e E5 D5 C5) B4:q G4 | (D5:e E5 D5 C5) B4:q G4 | G4 D4 G4:h | G4:q D4 G4:h` },
  { title: 'Ode to Joy', by: 'Beethoven', from: 'Symphony No. 9', meter: '4/4', tempo: 120, notes: `
      B4:q B4 C5 D5 | D5 C5 B4 A4 | G4 G4 A4 B4 | B4:q. A4:e A4:h | B4:q B4 C5 D5 | D5 C5 B4 A4 | G4 G4 A4 B4 | A4:q. G4:e G4:h` },
  { title: 'Yankee Doodle', by: 'American folk song', meter: '2/4', tempo: 112, notes: `
      G4:e G4 A4 B4 | G4 B4 A4 D4 | G4 G4 A4 B4 | G4:q F#4 | G4:e G4 A4 B4 | C5 B4 A4 G4 | F#4 D4 E4 F#4 | G4:q G4` },
  { title: 'Amazing Grace', by: 'American hymn tune', meter: '3/4', tempo: 88, notes: `
      D4:q | G4:h (B4:e G4) | B4:h A4:q | G4:h E4:q | D4:h D4:q | G4:h (B4:e G4) | B4:h A4:q | D5:h B4:q | (D5:q. B4:e) (D5 B4) |
      G4:h D4:q | (E4:q. G4:e) (G4 E4) | D4:h D4:q | G4:h (B4:e G4) | B4:h A4:q | G4:h.` },
  { title: 'Minuet in G', by: 'Petzold', from: "Anna Magdalena Bach's notebook", meter: '3/4', tempo: 120, notes: `
      D5:q (G4:e A4 B4 C5) | D5:q G4 G4 | E5:q (C5:e D5 E5 F#5) | G5:q G4 G4 | C5:q (D5:e C5 B4 A4) | B4:q (C5:e B4 A4 G4) | F#4:q (G4:e A4 B4 G4) | A4:h. |
      D5:q (G4:e A4 B4 C5) | D5:q G4 G4 | E5:q (C5:e D5 E5 F#5) | G5:q G4 G4 | C5:q (D5:e C5 B4 A4) | B4:q (C5:e B4 A4 G4) | A4:q (B4:e A4 G4 F#4) | G4:h.` },
  { title: 'Greensleeves', by: 'English folk song', meter: '6/8', tempo: 100, notes: `
      A4:e | C5:q D5:e (E5:e. F#5:s) E5:e | D5:q B4:e (G4:e. A4:s) B4:e | C5:q A4:e (A4:e. G#4:s) A4:e | B4:q G#4:e E4:q A4:e |
      C5:q D5:e (E5:e. F#5:s) E5:e | D5:q B4:e (G4:e. A4:s) B4:e | (C5:e. B4:s) A4:e (G#4:e. F#4:s) G#4:e | A4:q. A4` },
  { title: 'Skye Boat Song', by: 'Scottish folk song', meter: '6/8', tempo: 96, notes: `
      D4:e. E4:s D4:e G4:q G4:e | A4:e. B4:s A4:e D5:q. | B4:e. A4:s B4:e E4:q E4:e | D4:q. r |
      D4:e. E4:s D4:e G4:q G4:e | A4:e. B4:s A4:e D5:q. | B4:e. A4:s B4:e E4:q E4:e | G4:h.` },
];
