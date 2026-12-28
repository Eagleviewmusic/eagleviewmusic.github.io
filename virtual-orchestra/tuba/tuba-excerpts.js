// The Virtual Tuba's excerpts: well-known tunes for the tuba, which the page plays itself (the Notes | Excerpts
// switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// Written at the pitch the tuba sounds. `shift` moves a whole tune (-12 = down an octave).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs tuba
window.ORCHESTRA_EXCERPTS = [
  { title: 'Bydło (The Ox Cart)', by: 'Mussorgsky', from: 'Pictures at an Exhibition', meter: '2/4', tempo: 54, shift: -12, notes: `
      r:q (D#3:q | ^:e F#3:s E3) D#3:e_ E3_ | D#3_ G#3_ A#3_ B3_ | A#3:q_ G#3:e_ r | (C#4:q G#4:e) r | (C#4:q G#4:e) G#4:e_ |
      D#4:q_ C#4_ | (B3:e D#4 A#3) r | G#3:q (F#3:e E3 | D#3:q)` },
  { title: 'Dies irae', by: 'Berlioz', from: 'Symphonie fantastique', meter: '3/4', tempo: 180, shift: -12, notes: `
      Eb3:h. | D3 | Eb3 | C3 | D3 | Bb2 | C3 | C3 | Eb3 | Eb3 | F3 | Eb3 | D3 | C3 | Bb2 | D3 | Eb3 | D3 | ^:q.+e C3:q | C3:h. | ^:h.` },
  { title: 'Symphony No. 1', by: 'Mahler', from: 'third movement', meter: '4/4', tempo: 76, shift: -12, notes: `
      (D3:q E3 F3:e E3 D3:q) | (D3:q E3 F3:e E3 D3:q) | (F3:q G3 A3:h) | (F3:q G3 A3:h) |
      (A3:e. Bb3:s A3:e G3 F3 E3 D3:q) | (A3:e. Bb3:s A3:e G3 F3 E3 D3:q) | (A3:q A2 D3:h) | (A3:q A2 D3:h)` },
  { title: 'In the Hall of the Mountain King', by: 'Grieg', from: 'Peer Gynt', meter: '4/4', tempo: 120, shift: -12, notes: `
      B2:e' C#3' D3' E3' F#3' D3' F#3:q' | F3:e' C#3' F3:q' E3:e' C3' E3:q' | B2:e' C#3' D3' E3' F#3' D3' F#3' B3' | A3' F#3' D3' F#3' A3:q' r` },
  { title: 'Ride of the Valkyries', by: 'Wagner', from: 'Die Walküre', meter: '9/8', tempo: 138, shift: -12, notes: `
      B3:e. F#3:s B3:e | D4:q. B3 D4:e. B3:s D4:e | F#4:q. D4 F#4:e. D4:s F#4:e | A4:q. A3 D4:e. A3:s D4:e | F#4:h.+q.` },
  { title: 'Scheherazade', by: 'Rimsky-Korsakov', from: "the Sultan's theme", meter: '4/4', tempo: 104, shift: -12, notes: `
      E3:h B2 | D3:h+tq C3:tq B2 | C3:h.+e. G2:s | A#2:h' F#2'` },
  { title: 'The Elephant', by: 'Saint-Saëns', from: 'The Carnival of the Animals', meter: '3/8', tempo: 88, shift: -12, notes: `
      Bb2:e Eb3 Eb3 | Eb3:e (F3:s Eb3 D3 Eb3) | Bb2:e F3 F3 | F3:q Ab3:e | (G3:s Ab3) Bb3:e G3 | (Eb3:s F3) G3:e Eb3 | (C3:s D3) Eb3:e F3 | (F3:s Eb3 D3 C3) Bb2:e` },
];
