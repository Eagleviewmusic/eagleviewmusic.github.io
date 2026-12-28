// The Virtual Clarinet's excerpts: well-known tunes for the clarinet, which the page plays itself (the Notes |
// Excerpts switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// Written as a clarinet player reads them (the page's written notes): on the B♭ clarinet they sound a whole step
// lower, on the E♭ a minor third higher, on the bass clarinet an octave and a whole step lower. The same fingers
// play them on all three. A tune taken down at the pitch it sounds has shift: 2, which moves it up to what a B♭
// clarinet reads.
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs clarinet
window.ORCHESTRA_EXCERPTS = [
  { title: 'Clarinet Concerto: Adagio', by: 'Mozart', from: 'second movement', meter: '3/4', tempo: 54, notes: `
      (C5:q F5:q. A5:e) | (A5:e G5) F5:q r | (C5:q. F5:e A5 C6) | (C6:e Bb5) A5:q r` },
  { title: 'Clarinet Concerto: Rondo', by: 'Mozart', from: 'third movement', meter: '6/8', tempo: 120, notes: `
      (E5:s F5) | G5:e' G5' G5' (A5:s G5 F#5 G5 A5 G5) | (F5:q. E5:e) r:e (C6:s B5) | A5:e' A5' (A5:s G5) F5:e' (F5:s E5 D5 C5) | B4:e' C5' C#5' D5:q.` },
  { title: 'Clarinet Concerto: Allegro', by: 'Mozart', from: 'first movement', meter: '4/4', tempo: 120, notes: `
      G5:h (E5:q. F5:e) | (A5:e G5) F5' E5' E5:q r | (F5:q D5:e) r (F5:q D5:e) r | (C5:h B4:e) r:e r:q` },
  { title: 'Rhapsody in Blue', by: 'Gershwin', from: 'the opening', meter: '4/4', tempo: 80, notes: `
      (G3:ts A3 G3 A3 G3 A3 G3 A3 G3 A3 G3 A3 G3:q A3:ts B3 C4 D4 E4 F4 G4:s A4 B4 C5 D5 E5 F5 G5 A5 B5 C6:w)` },
  { title: 'Boléro', by: 'Ravel', meter: '3/4', tempo: 72, shift: 2, notes: `
      (C5:q+e B4:s C5 D5 C5 B4 A4 | C5:e) (C5:s A4 C5:q+e B4:s C5 | A4 G4 E4 F4 G4:h | ^:s) (F4 E4 D4 E4 F4 G4 A4 G4:q |
      ^:q+s A4:s B4 A4 G4 F4 E4 D4) | (E4 D4 C4:e+e) (C4:s D4 E4:e_ F4_ | D4:q G4:h | ^:h+e) r:e` },
  { title: 'Unfinished Symphony', by: 'Schubert', from: 'Symphony No. 8, first theme', meter: '3/4', tempo: 112, shift: 2, notes: `
      F#5:h. | (B4:q. A#4:e B4 C#5) | F#5:h. | (B4:q. A#4:e B4 C#5) | D5:h. | (E5:q F5:q. E5:e) | (D5:q C#5:h) | D5:h.` },
  { title: 'Simple Gifts', by: 'Shaker song', meter: '4/4', tempo: 132, notes: `
      G4:q G4 | C5:q C5:e D5 E5 C5 E5 F5 | G5:q G5:e G5 E5:q D5:e C5 | D5:q D5 D5 D5 | D5:e E5 D5 B4 G4:q G4 |
      C5:e B4 C5 D5 E5:q D5:e D5 | E5:q F5 G5:q. G5:e | D5:q D5:e E5 D5:q C5:e C5 | D5:q C5:e B4 C5:h` },
  { title: 'Hava Nagila', by: 'Jewish folk song', meter: '4/4', tempo: 132, notes: `
      E4:q E4:q. G#4:e F4 E4 | G#4:q G#4:q. B4:e A4 G#4 | A4:q A4:q. C5:e B4 A4 | G#4:q (F4:s E4 F4:e) E4:h |
      E4:q E4:q. G#4:e F4 E4 | G#4:q G#4:q. B4:e A4 G#4 | A4:q A4:q. C5:e B4 A4 | G#4:q (F4:s E4 F4:e) E4:h |
      G#4:e G#4:q F4:e E4' E4' E4:q | F4:e F4:q E4:e D4' D4' D4:q | D4:q F4:e. E4:s D4:e D4 A4:q | G#4:q (F4:s E4 F4:e) E4:h` },
];
