// The Virtual Trumpet's excerpts: well-known tunes for the trumpet, which the page plays itself (the Notes |
// Excerpts switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// The page's notes are the ones a B♭ trumpet player READS; they sound a whole step lower. A tune taken down at the
// pitch it sounds has shift: 2, which moves it up to what the trumpet reads, so it sounds in its own key. The bugle
// calls and When the Saints are written in C, as a trumpet player reads them. Two are moved to a key whose top
// note the page has: the Rondeau (from D to the trumpet's C) and William Tell (from E to the trumpet's C).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs trumpet
window.ORCHESTRA_EXCERPTS = [
  { title: 'Trumpet Voluntary', by: 'Jeremiah Clarke', from: "The Prince of Denmark's March", meter: '2/4', tempo: 92, shift: 2, notes: `
      D5:q E5 | F#5:e. G5:s F#5:e E5 | D5:e E5 F#5 E5:s D5 | E5:e A4 A4 A4 | D5:q E5 | F#5:e. G5:s F#5:e E5 | D5:s E5 D5 E5 E5:e. D5:s | D5:h` },
  { title: 'Rondeau', by: 'Mouret', from: 'Suite de symphonies No. 1', meter: '4/4', tempo: 112, shift: -2, notes: `
      F#5:e E5 | D5:q A4 D5 E5 | F#5:e G5 F#5 E5 D5 E5 F#5 G5 | A5:q A5:e A5 A5:q B5 | A5:q. G5:e F#5:q F#5:e G5 |
      A5:q D6 A5 A5 | F#5:q E5:e F#5 G5 A5 F#5 G5 | E5 A5 G5 F#5 E5:q. D5:e | D5:h` },
  { title: 'Trumpet Concerto', by: 'Haydn', from: 'third movement', meter: '2/4', tempo: 126, shift: 2, notes: `
      Bb4:q. Eb5:e | C5:q. Eb5:e | D5 F5 Bb4 D5 | Eb5:q r:e Eb5 | D5 F5 Bb4 D5 | Eb5:q r:e Eb5 | (D5:s Eb5 F5 D5) (Bb4 C5 D5 Bb4) | Eb5:q. (F5:s G5) |
      Ab5:e' Ab5' G5' G5' | F5' F5' Eb5' Eb5' | (D5:s Eb5 F5 G5 F5 Eb5 D5 C5) | Bb4:q` },
  { title: 'Promenade', by: 'Mussorgsky', from: 'Pictures at an Exhibition', meter: '5/4', tempo: 104, shift: 2, notes: `
      G4:q_ F4_ Bb4_ (C5:e F5 D5:q) | 6/4 (C5:e F5 D5:q) Bb4_ C5_ G4_ F4_ |
      5/4 G4:q_ F4_ Bb4_ (C5:e F5 D5:q) | 6/4 (C5:e F5 D5:q) Bb4_ C5_ G4_ F4_` },
  { title: 'Prelude to the Te Deum', by: 'Charpentier', meter: '4/4', tempo: 126, shift: 2, notes: `
      A4:q | D5 D5:e E5 F#5:q D5 | A5:h F#5:q. F#5:e | G5:q A5:e G5 F#5 G5 A5:q | E5:e D5 E5 F#5 E5:q A4 |
      D5 D5:e E5 F#5:q D5 | A5:h F#5:q. F#5:e | G5:e A5 F#5 G5 E5:q. D5:e | D5:h.` },
  { title: 'William Tell Overture', by: 'Rossini', from: 'the finale', meter: '2/4', tempo: 132, shift: -4, notes: `
      B4:s B4 | B4:e B4:s B4 B4:e B4:s B4 | E5:e F#5 G#5 B4:s B4 | B4:e B4:s B4 E5:e G#5:s G#5 | F#5:e D#5 B4 B4:s B4 |
      B4:e B4:s B4 B4:e B4:s B4 | E5:e F#5 G#5 E5:s G#5 | B5:q+s (A5:s G#5 F#5) | E5:e G#5 E5:q` },
  { title: 'First Call', by: 'Bugle call', from: 'the call to the post', meter: '3/8', tempo: 144, notes: `
      (G4:ts C5 E5) | G5:e' G5:ts G5 G5 G5:e' | E5:e' E5:ts E5 E5 E5:e' | C5:e' E5' C5' | G4:e r (G4:ts C5 E5) |
      G5:e' G5:ts G5 G5 G5:e' | G5:e' E5' C5' | G4:e' G4:ts G4 G4 G4:e' | C5:q.` },
  { title: 'Taps', by: 'Bugle call', meter: '4/4', tempo: 56, notes: `
      G4:e. G4:s | C5:h. G4:e. C5:s | E5:h. G4:e C5 | E5:q G4:e C5 E5:q G4:e C5 | E5:h. C5:e. E5:s | G5:h E5:q C5 | G4:h. G4:e. G4:s | C5:w` },
  { title: 'Also sprach Zarathustra', by: 'Richard Strauss', from: 'the sunrise', meter: '4/4', tempo: 72, shift: 2, notes: `
      C4:h G4 | C5:w | ^:h. r:e. E5:s | Eb5:w | C4:h G4 | C5:w | ^:h. r:e. Eb5:s | E5:w` },
  { title: 'When the Saints Go Marching In', by: 'American spiritual', meter: '2/4', tempo: 120, shift: 12, notes: `
      r:e C4 E4 F4 | G4:h | r:e C4 E4 F4 | G4:h | r:e C4 E4 F4 | G4:q E4 | C4 E4 | D4:h |
      r:e E4 E4 D4 | C4:h | E4:q G4 | G4:e F4:q. | r:q E4:e F4 | G4:q E4 | C4 D4 | C4:h` },
];
