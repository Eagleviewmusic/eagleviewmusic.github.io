// The Virtual Flute's excerpts: well-known tunes for the flute, which the page plays itself (the Notes | Excerpts
// switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// Written at the pitch the flute sounds. `shift` moves a whole tune (12 = up an octave).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs flute
window.ORCHESTRA_EXCERPTS = [
  { title: 'Badinerie', by: 'J. S. Bach', from: 'Orchestral Suite No. 2', meter: '2/4', tempo: 116, notes: `
      B5:e (D6:s B5) | F#5:e (B5:s F#5) D5:e (F#5:s D5) | B4:q (F#4:s B4 D5 B4) | (C#5 B4 C#5 B4) (A#4 C#5 E5 C#5) |
      D5:e B4 B5 (D6:s B5) | F#5:e (B5:s F#5) D5:e (F#5:s D5) | B4:q r:q` },
  { title: 'Morning Mood', by: 'Grieg', from: 'Peer Gynt', meter: '6/8', tempo: 96, notes: `
      (B5:e G#5 F#5 E5 F#5 G#5) | (B5 G#5 F#5 E5 F#5:s G#5 F#5 G#5) | (B5:e G#5 B5 C#6 G#5 C#6) | (B5 G#5 F#5 E5:q.)` },
  { title: 'Minuet', by: 'Bizet', from: "L'Arlésienne, Suite No. 2", meter: '3/4', tempo: 72, notes: `
      G5:q (G5:e. F5:s) (Eb5 F5 G5 Ab5) | (Bb5:e G5 Eb6 Bb5 G6) r:e | F5:q (F5:e. G5:s) (F5 Eb5 D5 C5) | (Bb4:e D5 F5 D5 Bb5) r:e |
      Eb5:q Eb5 (F5:s Eb5 D5 Eb5) | (F5:e G5 Ab5 Bb5 C6) r:e | F5:q F5 (F5:s E5 F5 G5) | Eb5:h.` },
  { title: 'Farandole', by: 'Bizet', from: "L'Arlésienne, Suite No. 2", meter: '2/4', tempo: 132, notes: `
      D6:e' | C#6' D6' E6' F#6' | E6' D6' C#6' B5' | C#6' D6' E6' C#6' | (D6:s C#6 D6 E6) D6:e' D6' |
      C#6' D6' E6' F#6' | E6' D6' C#6' B5' | C#6' D6' E6' C#6' | D6:q` },
  { title: 'Dance of the Reed Flutes', by: 'Tchaikovsky', from: 'The Nutcracker', meter: '2/4', tempo: 76, notes: `
      D5:s' C#5' D5' C#5' D5:e' C#5' | E5:e' (D5:x F#5 A5 D6) F#6:q | G6:s' F#6' G6' F#6' E6' D6' A5' F#5' | D5:q` },
  { title: 'Flight of the Bumblebee', by: 'Rimsky-Korsakov', from: 'The Tale of Tsar Saltan', meter: '2/4', tempo: 152, notes: `
      (E6:s D#6 D6 C#6 D6 C#6 C6 B5) | (C6 B5 Bb5 A5 G#5 G5 F#5 F5) | (E5 D#5 D5 C#5 C5 F5 E5 D#5) | (E5 D#5 D5 C#5 C5 C#5 D5 D#5) |
      (E5 D#5 D5 C#5 C5 F5 E5 D#5) | (E5 D#5 D5 C#5 C5 C#5 D5 D#5) | (E5 D#5 D5 C#5 D5 C#5 C5 B4) | (C5 C#5 D5 D#5 E5 F5 E5 D#5) | E5:q` },
  { title: 'Boléro', by: 'Ravel', meter: '3/4', tempo: 72, notes: `
      (C5:q+e B4:s C5 D5 C5 B4 A4 | C5:e) (C5:s A4 C5:q+e B4:s C5 | A4 G4 E4 F4 G4:h | ^:s) (F4 E4 D4 E4 F4 G4 A4 G4:q |
      ^:q+s A4:s B4 A4 G4 F4 E4 D4) | (E4 D4 C4:e+e) (C4:s D4 E4:e_ F4_ | D4:q G4:h | ^:h+e) r:e` },
  { title: 'The Stars and Stripes Forever', by: 'Sousa', from: "the piccolo's solo", meter: '2/2', tempo: 232, notes: `
      Eb6:q Ab6 Ab5 Ab6 | (Eb6:e F6 Eb6 C6) Ab5:q Eb5 | (Ab5:e Bb5 C6 Db6) Eb6:q Ab6 | Eb6:w |
      Eb6:q Ab6 Ab5 Ab6 | (Eb6:e F6 Eb6 C6) Ab5:q Eb5 | (G5:e Ab5 Bb5 C6) Db6:q G6 | Db6:w` },
  { title: 'Greensleeves', by: 'English folk song', meter: '6/8', tempo: 100, shift: 12, notes: `
      A4:e | C5:q D5:e (E5:e. F#5:s) E5:e | D5:q B4:e (G4:e. A4:s) B4:e | C5:q A4:e (A4:e. G#4:s) A4:e | B4:q G#4:e E4:q A4:e |
      C5:q D5:e (E5:e. F#5:s) E5:e | D5:q B4:e (G4:e. A4:s) B4:e | (C5:e. B4:s) A4:e (G#4:e. F#4:s) G#4:e | A4:q. A4` },
  { title: 'The Irish Washerwoman', by: 'Irish jig', meter: '6/8', tempo: 180, shift: 12, notes: `
      D5:e C5 | B4 G4 G4 D4 G4 G4 | B4 G4 B4 D5 C5 B4 | C5 A4 A4 E4 A4 A4 | C5 A4 C5 E5 D5 C5 |
      B4 G4 G4 D4 G4 G4 | B4 G4 B4 D5 C5 B4 | C5 B4 C5 A4 D5 C5 | B4 G4 G4 G4:q.` },
];
