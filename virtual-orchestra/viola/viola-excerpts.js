// The Virtual Viola's excerpts: well-known tunes for the viola, which the page plays itself (the Notes | Excerpts
// switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// The page has the first position's notes (low C to the E on the A string), so every tune here lies inside them.
// `shift` moves a whole tune (-12 = down an octave).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs viola
window.ORCHESTRA_EXCERPTS = [
  { title: 'Ode to Joy', by: 'Beethoven', from: 'Symphony No. 9', meter: '4/4', tempo: 120, shift: 12, notes: `
      (F#3:h G3:q A3) | (A3 G3 F#3 E3) | (D3:h E3:q F#3) | (F#3:q. E3:e) E3:h | (F#3:h G3:q A3) | (A3 G3 F#3 E3) | (D3:h E3:q F#3) | (E3:q. D3:e) D3:h` },
  { title: 'Symphony No. 5', by: 'Beethoven', from: 'second movement', meter: '3/8', tempo: 46, notes: `
      (Eb3:s. Ab3:x) | C4:e' (C4:s. Bb3:x Ab3:s. C4:x) | (F3:e+s. A3:x Bb3:s. C4:x) | (Db4:s. C4:x Bb3:s. Db4:x G3:s. Bb3:x) |
      (E3:s. G3:x) (C4:e+s. Bb3:x) | (A3:s. F3:x) (Bb3:e. Db4:s) | (G3:s. Eb3:x) Ab3:e (Ab3:s. C4:x) | Eb4:q. | C4:e` },
  { title: 'Emperor Quartet', by: 'Haydn', from: 'String Quartet Op. 76 No. 3, second movement', meter: '4/4', tempo: 80, shift: -12, notes: `
      G4:q. A4:e | B4:q A4 C5 B4 | (A4:e F#4) G4:q E5 D5 | C5 B4 A4 (B4:e G4) | D5:h G4:q. A4:e | B4:q A4 C5 B4 | (A4:e F#4) G4:q E5 D5 | C5 B4 A4 (B4:e G4) | D5:h` },
  { title: 'The Moldau', by: 'Smetana', from: 'Má vlast', meter: '6/8', tempo: 108, shift: -12, notes: `
      B4:e | (E5:q F#5:e) (G5:q A5:e) | B5:q B5:e B5:q. | C6:q. C6 | B5:q.+q B5:e | A5:q. A5:q A5:e | (G5:q A5:e G5:q) G5:e | F#5:q. F#5:q F#5:e | E5:q.` },
  { title: 'March of the Kings', by: 'Bizet', from: "L'Arlésienne: Farandole", meter: '4/4', tempo: 104, shift: -12, notes: `
      D5:q A4 | D5:q.. E5:s F5:e. E5:s F5:e. D5:s | A5:q r:e F5 G5:q A5 | Bb5:e A5 G5 F5 E5:q A5 | G5:e F5 E5 F5 D5:q A4 |
      D5:q.. E5:s F5:e. E5:s F5:e. D5:s | A5:q r:e F5 G5:q A5 | Bb5:e A5 G5 F5 F5:q E5 | D5:h` },
  { title: 'Eine kleine Nachtmusik', by: 'Mozart', meter: '4/4', tempo: 132, shift: -12, notes: `
      G4:q r:e D4 G4:q r:e D4 | G4:e D4 G4 B4 D5:q r | C5:q r:e A4 C5:q r:e A4 | C5:e A4 F#4 A4 D4:q r` },
  { title: 'Lullaby', by: 'Brahms', meter: '3/4', tempo: 84, notes: `
      G4:e G4 | Bb4:q. G4:e G4:q | Bb4 r (G4:e Bb4) | Eb5:q D5:q. C5:e | (C5:q Bb4) (F4:e G4) | Ab4:q F4 (F4:e G4) | Ab4:q r (F4:e Ab4) | (D5 C5) Bb4:q D5 | Eb5:h` },
  { title: 'Londonderry Air', by: 'Irish folk song', from: '"Danny Boy"', meter: '4/4', tempo: 72, notes: `
      D4:e Eb4 F4 | G4:q. F4:e G4 C5 Bb4 G4 | F4 Eb4 C4:q r:e Eb4 G4 Ab4 | Bb4:q. C5:e Bb4 G4 Eb4 G4 | F4:h r:e D4 Eb4 F4 |
      G4:q. F4:e G4 C5 Bb4 G4 | F4 Eb4 C4 B3 C4 D4 Eb4 F4 | G4:q. Ab4:e G4 F4 Eb4 F4 | Eb4:h.` },
  { title: 'Skye Boat Song', by: 'Scottish folk song', meter: '6/8', tempo: 96, notes: `
      D4:e. E4:s D4:e G4:q G4:e | A4:e. B4:s A4:e D5:q. | B4:e. A4:s B4:e E4:q E4:e | D4:q. r |
      D4:e. E4:s D4:e G4:q G4:e | A4:e. B4:s A4:e D5:q. | B4:e. A4:s B4:e E4:q E4:e | G4:h.` },
];
