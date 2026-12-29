// The Virtual Piccolo's excerpts: well-known tunes for the piccolo and the fife before it, which the page plays itself
// (the Notes | Excerpts switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// Written as piccolo music is printed; they sound an octave higher. `shift` moves a whole tune (12 = up an octave).
// The six folk tunes follow settings in The Session's archive (thesession.org: Yankee Doodle 10574, The Girl I Left
// Behind Me 5418, Garryowen 1372, Soldier's Joy 1356, The British Grenadiers 6850, The Rakes of Mallow 85); the rest are the same notes as in
// the flute's and the violin's lists.
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs piccolo
window.ORCHESTRA_EXCERPTS = [
  { title: 'The Stars and Stripes Forever', by: 'Sousa', from: "the piccolo's solo", meter: '2/2', tempo: 232, notes: `
      Eb6:q Ab6 Ab5 Ab6 | (Eb6:e F6 Eb6 C6) Ab5:q Eb5 | (Ab5:e Bb5 C6 Db6) Eb6:q Ab6 | Eb6:w |
      Eb6:q Ab6 Ab5 Ab6 | (Eb6:e F6 Eb6 C6) Ab5:q Eb5 | (G5:e Ab5 Bb5 C6) Db6:q G6 | Db6:w` },
  { title: 'Yankee Doodle', by: 'American folk song', from: 'a fife tune', meter: '2/4', tempo: 116, shift: 12, notes: `
      G4:e G4 A4 B4 | G4 B4 A4 D4 | G4 G4 A4 B4 | G4:q F#4 | G4:e G4 A4 B4 | C5 B4 A4 G4 | F#4 D4 E4 F#4 | G4:q G4 |
      E4:e. F#4:s E4:e D4 | E4 F#4 G4:q | D4:e. E4:s D4:e C4 | B3:q D4 | E4:e. F#4:s E4:e D4 | E4 F#4 G4 E4 | D4 G4 F#4 A4 | G4:q G4` },
  { title: 'William Tell Overture', by: 'Rossini', from: 'the finale', meter: '2/4', tempo: 132, notes: `
      B4:s B4 | B4:e B4:s B4 B4:e B4:s B4 | E5:e F#5 G#5 B4:s B4 | B4:e B4:s B4 E5:e G#5:s G#5 | F#5:e D#5 B4 B4:s B4 |
      B4:e B4:s B4 B4:e B4:s B4 | E5:e F#5 G#5 E5:s G#5 | B5:q+s (A5:s G#5 F#5) | E5:e G#5 E5:q` },
  { title: 'The Girl I Left Behind Me', by: 'Irish folk song', from: 'a fife tune', meter: '4/4', tempo: 208, notes: `
      G5:e F#5 | E5:q D5:e C5 B4:q A4 | B4 G4 E4 D4 | G4 G4 G4:e A4 B4 C5 | D5:h B4:q G5:e F#5 |
      E5:q D5:e C5 B4:q A4 | B4 G4 E4 G4 | F#4:e G4 A4:q D4 E4:e F#4 | G4:h G4:q D5:e C5 |
      B4:q B4:e C5 D5:q E5:e F#5 | G5:q D5:e C5 B4 A4 G4:q | B4:e C5 D5:q E5 F#5 | G5:h F#5:q G5:e F#5 |
      E5:q D5:e C5 B4:q A4 | B4 G4 E4 G4 | F#4:e G4 A4:q D4 E4:e F#4 | G4:h G4:q` },
  { title: 'Garryowen', by: 'Irish jig', from: 'a fife tune', meter: '6/8', tempo: 168, notes: `
      G5:s F#5 | E5:e. D5:s C5:e B4 A4 G4 | B4:e. C5:s B4:e B4:q G5:s F#5 | E5:e. D5:s C5:e B4 A4 G4 | A4:e. B4:s A4:e A4:q G5:s F#5 |
      E5:e. D5:s C5:e B4 A4 G4 | B4:e. C5:s B4:e B4:q C5:e | D5 D5:s E5 F#5:e G5 D5 B4 | A4:e. B4:s A4:e A4:q. |
      D5:q B4:e D5:q B4:e | D5:q B4:e D5 G5 F#5 | E5:q C5:e E5:q C5:e | E5:q C5:e E5:q F#5:e |
      G5:q A5:e B5:q A5:e | G5 G5:s F#5 E5:e D5:q B4:s C5 | D5:e. E5:s F#5:e G5 D5 B4 | A4:e. B4:s A4:e A4:q.` },
  { title: "Soldier's Joy", by: 'Scottish reel', from: 'a fife and fiddle tune', meter: '4/4', tempo: 200, notes: `
      A4:e F#4 D4 F#4 A4 F#4 D4 F#4 | A4:q D5 D5 C#5:e B4 | A4 F#4 D4 F#4 A4 F#4 D4 F#4 | G4:q E4 E4 F#4:e G4 |
      A4 F#4 D4 F#4 A4 F#4 D4 F#4 | A4:q D5 D5 D5:e E5 | F#5 A5 F#5 D5 E5 G5 E5 C#5 | D5:q D5 D5:h |
      F#5:e D5 F#5 D5 F#5 A5 G5 F#5 | E5 D5 C#5 D5 E5 F#5 G5 E5 | F#5 D5 F#5 D5 F#5 A5 G5 F#5 | E5 D5 C#5 B4 A4:q D5:e E5 |
      F#5 D5 F#5 D5 F#5 A5 G5 F#5 | E5 C#5 A4 C#5 E5 F#5 G5 E5 | F#5 A5 F#5 D5 E5 G5 E5 C#5 | D5:q D5 D5:h` },
  { title: 'The British Grenadiers', by: 'English march', from: 'a fife tune', meter: '2/4', tempo: 100, notes: `
      A4:e | D5 A4 D5 E5 | F#5 G5:s F#5 E5:e F#5:s G5 | A5:e D5 F#5:s E5 D5 C#5 | D5:q D5:e A4 |
      D5 A4 D5 E5 | F#5 G5:s F#5 E5:e F#5:s G5 | A5:e D5 F#5:s E5 D5 C#5 | D5:q D5:e F#5:s G5 |
      A5:q A5:e G5 | F#5:e. G5:s A5:e D5 | D5 E5:s F#5 G5:e F#5 | E5:q. A4:e |
      D5:e C#5:s D5 E5:e D5:s E5 | F#5:e E5:s F#5 G5:e F#5:s G5 | A5:e D5 F#5:s E5 D5 C#5 | D5:q D5` },
  { title: 'Can-can', by: 'Offenbach', from: 'Orpheus in the Underworld', meter: '2/4', tempo: 116, notes: `
      A4:q (B4:s D5 C#5 B4) | E5:e E5 (E5:s F#5 C#5 D5) | B4:e B4 (B4:s D5 C#5 B4) | A4:s A5 G#5 F#5 E5 D5 C#5 B4 |
      A4:q (B4:s D5 C#5 B4) | E5:e E5 (E5:s F#5 C#5 D5) | B4:e B4 (B4:s D5 C#5 B4) | A4:s E5 B4 C#5 A4:q` },
  { title: 'The Rakes of Mallow', by: 'Irish folk song', meter: '2/4', tempo: 126, notes: `
      G4:e B4 G4 B4 | G4 B4 C5:s B4 A4 G4 | F#4:e A4 F#4 A4 | F#4 A4 B4:s A4 G4 F#4 | G4:e B4 G4 B4 | G4 B4 D5:q | C5:s B4 A4 G4 F#4 G4 A4 C5 | B4:e G4 G4:q |
      G5:e F#5 E5 D5 | B4 C5 D5:q | G5:e F#5 E5 D5 | B4 C5 A4:q | G5:e F#5 E5 D5 | B4 C5 D5:q | C5:s B4 A4 G4 F#4 G4 A4 C5 | B4:e G4 G4:q` },
  { title: 'Flight of the Bumblebee', by: 'Rimsky-Korsakov', from: 'The Tale of Tsar Saltan', meter: '2/4', tempo: 152, notes: `
      (E6:s D#6 D6 C#6 D6 C#6 C6 B5) | (C6 B5 Bb5 A5 G#5 G5 F#5 F5) | (E5 D#5 D5 C#5 C5 F5 E5 D#5) | (E5 D#5 D5 C#5 C5 C#5 D5 D#5) |
      (E5 D#5 D5 C#5 C5 F5 E5 D#5) | (E5 D#5 D5 C#5 C5 C#5 D5 D#5) | (E5 D#5 D5 C#5 D5 C#5 C5 B4) | (C5 C#5 D5 D#5 E5 F5 E5 D#5) | E5:q` },
];
