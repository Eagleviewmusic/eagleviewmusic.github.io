// The Virtual Violin's excerpts: well-known tunes for the violin, which the page plays itself (the Notes | Excerpts
// switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// The page has the first position's notes (low G to the B on the E string), so every tune here lies inside them.
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs violin
window.ORCHESTRA_EXCERPTS = [
  { title: 'Spring', by: 'Vivaldi', from: 'The Four Seasons', meter: '4/4', tempo: 100, notes: `
      E5:e | G#5 G#5 G#5 (F#5:s E5) B5:q. (B5:s A5) | G#5:e G#5 G#5 (F#5:s E5) B5:q. (B5:s A5) | G#5:e (A5:s B5) A5:e G#5 F#5 D#5 B4 E5 | ^:h` },
  { title: 'Eine kleine Nachtmusik', by: 'Mozart', meter: '4/4', tempo: 132, notes: `
      G4:q r:e D4 G4:q r:e D4 | G4:e D4 G4 B4 D5:q r | C5:q r:e A4 C5:q r:e A4 | C5:e A4 F#4 A4 D4:q r` },
  { title: 'Canon in D', by: 'Pachelbel', meter: '4/4', tempo: 72, notes: `
      F#5:q_ E5_ D5_ C#5_ | B4_ A4_ B4_ C#5_ | D5_ C#5_ B4_ A4_ | G4_ F#4_ G4_ E4_ |
      D4:e F#4 A4 G4 F#4 D4 F#4 E4 | D4 B3 D4 A4 G4 B4 A4 G4 | F#4 D4 E4 C#5 D5 F#5 A5 A4 | B4 G4 A4 F#4 D4 D5 D5:e. C#5:s | D5:h` },
  { title: 'Symphony No. 5', by: 'Beethoven', meter: '2/4', tempo: 200, notes: `
      r:e G4 G4 G4 | Eb4:h | ^:h | r:e F4 F4 F4 | D4:h | ^:h | ^:h |
      r:e G4 G4 G4 | Eb4:e Ab4 Ab4 Ab4 | G4:e Eb5 Eb5 Eb5 | C5:h | ^:h` },
  { title: 'Symphony No. 40', by: 'Mozart', meter: '4/4', tempo: 200, notes: `
      (Eb5:e D5) | D5:q (Eb5:e D5) D5:q (Eb5:e D5) | D5:q Bb5 r (Bb5:e A5) | G5:q (G5:e F5) Eb5:q (Eb5:e D5) | C5:q C5 r (D5:e C5) |
      C5:q (D5:e C5) C5:q (D5:e C5) | C5:q A5 r (A5:e G5) | F#5:q (F#5:e Eb5) D5:q (D5:e C5) | Bb4:q Bb4 r:h` },
  { title: 'William Tell Overture', by: 'Rossini', from: 'the finale', meter: '2/4', tempo: 132, notes: `
      B4:s B4 | B4:e B4:s B4 B4:e B4:s B4 | E5:e F#5 G#5 B4:s B4 | B4:e B4:s B4 E5:e G#5:s G#5 | F#5:e D#5 B4 B4:s B4 |
      B4:e B4:s B4 B4:e B4:s B4 | E5:e F#5 G#5 E5:s G#5 | B5:q+s (A5:s G#5 F#5) | E5:e G#5 E5:q` },
  { title: 'Hungarian Dance No. 5', by: 'Brahms', meter: '2/4', tempo: 92, shift: 1, notes: `
      (C#4:q. F#4:e) | (A4:q. F#4:e) | (F4:q. F#4:s G#4) | F#4:h | (D4:q. E4:s F#4) | C#4:h | (B3:s A3) (A3 G#3) (G#3:e. C#4:s) | F#3:h` },
  { title: 'Can-can', by: 'Offenbach', from: 'Orpheus in the Underworld', meter: '2/4', tempo: 116, notes: `
      A4:q (B4:s D5 C#5 B4) | E5:e E5 (E5:s F#5 C#5 D5) | B4:e B4 (B4:s D5 C#5 B4) | A4:s A5 G#5 F#5 E5 D5 C#5 B4 |
      A4:q (B4:s D5 C#5 B4) | E5:e E5 (E5:s F#5 C#5 D5) | B4:e B4 (B4:s D5 C#5 B4) | A4:s E5 B4 C#5 A4:q` },
  { title: 'The Blue Danube', by: 'Johann Strauss II', meter: '3/4', tempo: 174, notes: `
      D4:q | D4 F#4 A4 | A4:h A5:q' | A5' r F#5' | F#5' r D4 | D4 F#4 A4 | A4:h A5:q' | A5' r G5' | G5' r C#4 |
      C#4 E4 B4 | B4:h B5:q' | B5' r G5' | G5' r C#4 | C#4 E4 B4 | B4:h B5:q' | B5' r F#5' | F#5:q' r:h` },
  { title: 'Surprise Symphony', by: 'Haydn', from: 'Symphony No. 94, second movement', meter: '2/4', tempo: 84, notes: `
      C4:e' C4' E4' E4' | G4' G4' E4:q | F4:e' F4' D4' D4' | B3' B3' G3:q | C4:e' C4' E4' E4' | G4' G4' E4:q | C5:e' C5' F#4' F#4' | G4:q G3:e r` },
];
