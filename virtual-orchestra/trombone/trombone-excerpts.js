// The Virtual Trombone's excerpts: well-known tunes for the trombone, which the page plays itself (the Notes |
// Excerpts switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// Written at the pitch the trombone sounds. `shift` moves a whole tune (-12 = down an octave).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs trombone
window.ORCHESTRA_EXCERPTS = [
  { title: 'Ride of the Valkyries', by: 'Wagner', from: 'Die Walküre', meter: '9/8', tempo: 138, notes: `
      B3:e. F#3:s B3:e | D4:q. B3 D4:e. B3:s D4:e | F#4:q. D4 F#4:e. D4:s F#4:e | A4:q. A3 D4:e. A3:s D4:e | F#4:h.+q.` },
  { title: 'Symphony No. 5', by: 'Beethoven', from: 'the finale', meter: '4/4', tempo: 160, notes: `
      C4:h E4 | G4:h. F4:q | E4 D4 C4 D4 | C4:h r` },
  { title: 'Scheherazade', by: 'Rimsky-Korsakov', from: "the Sultan's theme", meter: '4/4', tempo: 104, notes: `
      E3:h B2 | D3:h+tq C3:tq B2 | C3:h.+e. G2:s | A#2:h' F#2'` },
  { title: 'Dies irae', by: 'Berlioz', from: 'Symphonie fantastique', meter: '3/8', tempo: 172, notes: `
      Eb3:q. | D3 | Eb3 | C3 | D3 | Bb2 | C3 | C3 | Eb3 | Eb3 | F3 | Eb3 | D3 | C3 | Bb2 | D3 | Eb3 | D3 | ^:e.+s C3:e | C3:q. | ^:q.` },
  { title: 'The Stars and Stripes Forever', by: 'Sousa', from: 'the trio', meter: '2/2', tempo: 232, shift: -12, notes: `
      Eb5:h (Db5:q C5) | C5:h (B4:q C5) | C5:w | ^:h (B4:q C5) | C5:h (B4:q C5) | Eb5:h (C5:q. Eb5:e) | (Db5:w | Bb4:h) Bb4 |
      Bb4:h (A4:q Bb4) | Bb4:h (A4:q Bb4) | Db5:w | ^:h (C5:q Bb4) | C5:q Eb5:h. | F5:h. (F5:q | Bb4:w) | ^:h Eb5:h` },
  { title: 'Toreador Song', by: 'Bizet', from: 'Carmen', meter: '4/4', tempo: 112, shift: -12, notes: `
      C5:q D5:e. C5:s A4:q A4 | A4:e. G4:s A4:e. Bb4:s A4:h | Bb4:q G4:e. C5:s A4:h | F4:q D4:e. G4:s C4:h` },
  { title: 'When the Saints Go Marching In', by: 'American spiritual', meter: '2/4', tempo: 120, shift: -2, notes: `
      r:e C4 E4 F4 | G4:h | r:e C4 E4 F4 | G4:h | r:e C4 E4 F4 | G4:q E4 | C4 E4 | D4:h |
      r:e E4 E4 D4 | C4:h | E4:q G4 | G4:e F4:q. | r:q E4:e F4 | G4:q E4 | C4 D4 | C4:h` },
  { title: 'Amazing Grace', by: 'American hymn tune', meter: '3/4', tempo: 84, shift: -12, notes: `
      D4:q | G4:h (B4:e G4) | B4:h A4:q | G4:h E4:q | D4:h D4:q | G4:h (B4:e G4) | B4:h A4:q | D5:h B4:q | (D5:q. B4:e) (D5 B4) |
      G4:h D4:q | (E4:q. G4:e) (G4 E4) | D4:h D4:q | G4:h (B4:e G4) | B4:h A4:q | G4:h.` },
];
