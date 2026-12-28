// The Virtual Oboe's excerpts: well-known tunes for the oboe, which the page plays itself (the Notes | Excerpts
// switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// Written at the pitch the oboe sounds. `shift` moves a whole tune (12 = up an octave).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs oboe
window.ORCHESTRA_EXCERPTS = [
  { title: 'Swan Lake', by: 'Tchaikovsky', from: 'the swan theme', meter: '4/4', tempo: 84, notes: `
      F#5:h (B4:e C#5 D5 E5) | (F#5:q. D5:e) (F#5:q. D5:e) | (F#5:q. B4:e) (D5 B4 G4 D5) | B4:h+e (E5:e D5 C#5) |
      F#5:h (B4:e C#5 D5 E5) | (F#5:q. D5:e) (F#5:q. D5:e) | (F#5:q. B4:e) (D5 B4 G4 D5) | B4:h.` },
  { title: 'Polovtsian Dances', by: 'Borodin', from: 'Prince Igor: the dance of the maidens', meter: '4/4', tempo: 80, notes: `
      (B4:e C#5 D5:q) (F#5:t E5 D5 C#5:q) | (D5:e C#5:s B4 A4:q) r:h | (F#4:e G#4 A4:q) (C#5:t B4 A4 G#4:q) | A4:h r` },
  { title: "Jesu, Joy of Man's Desiring", by: 'J. S. Bach', from: 'Cantata 147', meter: '9/8', tempo: 100, notes: `
      r:e (G4 A4) (B4 D5 C5) (C5 E5 D5) | (D5 G5 F#5) (G5 D5 B4) (G4 A4 B4) | (C5 D5 E5) (D5 C5 B4) (A4 B4 G4) | (F#4 G4 A4) (D4 F#4 A4) (C5 B4 A4) |
      (B4 G4 A4) (B4 D5 C5) (C5 E5 D5) | (D5 G5 F#5) (G5 D5 B4) (G4 A4 B4) | (E5 D5 C5) (B4 A4 G4) (D4 G4 F#4) | (G4 B4 D5) (G5 D5 B4) G4:q.` },
  { title: 'The Moldau', by: 'Smetana', from: 'Má vlast', meter: '6/8', tempo: 108, notes: `
      B4:e | (E5:q F#5:e) (G5:q A5:e) | B5:q B5:e B5:q. | C6:q. C6 | B5:q.+q B5:e | A5:q. A5:q A5:e | (G5:q A5:e G5:q) G5:e | F#5:q. F#5:q F#5:e | E5:q.` },
  { title: 'Unfinished Symphony', by: 'Schubert', from: 'Symphony No. 8, first theme', meter: '3/4', tempo: 112, notes: `
      F#5:h. | (B4:q. A#4:e B4 C#5) | F#5:h. | (B4:q. A#4:e B4 C#5) | D5:h. | (E5:q F5:q. E5:e) | (D5:q C#5:h) | D5:h.` },
  { title: 'Largo', by: 'Dvořák', from: 'Symphony No. 9, "From the New World"', meter: '4/4', tempo: 52, notes: `
      (F4:e. Ab4:s Ab4:q) (F4:e. Eb4:s Db4:q) | (Eb4:e. F4:s Ab4:e. F4:s Eb4:h) | (F4:e. Ab4:s Ab4:q) (F4:e. Eb4:s Db4:q) | (Eb4:e. F4:s Eb4:e. Db4:s Db4:h)` },
  { title: 'Morning Mood', by: 'Grieg', from: 'Peer Gynt', meter: '6/8', tempo: 96, notes: `
      (B5:e G#5 F#5 E5 F#5 G#5) | (B5 G#5 F#5 E5 F#5:s G#5 F#5 G#5) | (B5:e G#5 B5 C#6 G#5 C#6) | (B5 G#5 F#5 E5:q.)` },
  { title: 'Greensleeves', by: 'English folk song', meter: '6/8', tempo: 100, notes: `
      A4:e | C5:q D5:e (E5:e. F#5:s) E5:e | D5:q B4:e (G4:e. A4:s) B4:e | C5:q A4:e (A4:e. G#4:s) A4:e | B4:q G#4:e E4:q A4:e |
      C5:q D5:e (E5:e. F#5:s) E5:e | D5:q B4:e (G4:e. A4:s) B4:e | (C5:e. B4:s) A4:e (G#4:e. F#4:s) G#4:e | A4:q. A4` },
];
