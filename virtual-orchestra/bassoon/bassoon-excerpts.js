// The Virtual Bassoon's excerpts: well-known tunes for the bassoon, which the page plays itself (the Notes | Excerpts
// switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// Written at the pitch the bassoon sounds. `shift` moves a whole tune (-12 = down an octave).
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs bassoon
window.ORCHESTRA_EXCERPTS = [
  { title: "The Sorcerer's Apprentice", by: 'Dukas', meter: '3/8', tempo: 174, notes: `
      F3:q' r:e | C4:q' r:e | C3:e' D3' E3' | F3' r Ab3' | F3' r Ab3' | G3' F3' E3' | F3' r Ab3' | F3' r Ab3' | G3' F3' E3' | F3:q'` },
  { title: 'Bassoon Concerto', by: 'Mozart', from: 'first movement', meter: '4/4', tempo: 116, notes: `
      Bb3:q Bb3:h (D4:e. Bb3:s) | F3:q F3:h (D3:e. Bb2:s) | F2:q Eb4:h Eb4:q | Eb4:q D4 r (F4:e Eb4:s D4) | C4:q (Bb3:h A3:q) |
      Bb3:s F3 G3 A3 Bb3 C4 D4 Eb4 F4 (F4 E4 F4) F4:e (Eb4:s D4) | (D4:s C4 Eb4 C4) Bb3:h A3:q | Bb3:q.` },
  { title: 'In the Hall of the Mountain King', by: 'Grieg', from: 'Peer Gynt', meter: '4/4', tempo: 120, notes: `
      B2:e' C#3' D3' E3' F#3' D3' F#3:q' | F3:e' C#3' F3:q' E3:e' C3' E3:q' | B2:e' C#3' D3' E3' F#3' D3' F#3' B3' | A3' F#3' D3' F#3' A3:q' r |
      F#3:e' G#3' A#3' B3' C#4' A#3' C#4:q' | D4:e' A#3' D4:q' C#4:e' A#3' C#4:q' | F#3:e' G#3' A#3' B3' C#4' A#3' C#4:q' | D4:e' A#3' D4:q' C#4:q' r` },
  { title: 'Scheherazade', by: 'Rimsky-Korsakov', from: 'the Kalendar Prince', meter: '3/8', tempo: 66, notes: `
      r:e (F#4:s E4) F#4:e | (E4:s D4) E4:e (D4:s C#4) | D4:e B3 (D4:s C#4) | D4:e (C#4:s E4 D4 C#4) | B3:q.` },
  { title: 'Symphony No. 1', by: 'Mahler', from: 'third movement', meter: '4/4', tempo: 76, notes: `
      (D3:q E3 F3:e E3 D3:q) | (D3:q E3 F3:e E3 D3:q) | (F3:q G3 A3:h) | (F3:q G3 A3:h) |
      (A3:e. Bb3:s A3:e G3 F3 E3 D3:q) | (A3:e. Bb3:s A3:e G3 F3 E3 D3:q) | (A3:q A2 D3:h) | (A3:q A2 D3:h)` },
  { title: 'Dies irae', by: 'Berlioz', from: 'Symphonie fantastique', meter: '3/4', tempo: 180, notes: `
      Eb3:h. | D3 | Eb3 | C3 | D3 | Bb2 | C3 | C3 | Eb3 | Eb3 | F3 | Eb3 | D3 | C3 | Bb2 | D3 | Eb3 | D3 | ^:q.+e C3:q | C3:h. | ^:h.` },
  { title: 'March of the Kings', by: 'Bizet', from: "L'Arlésienne: Farandole", meter: '4/4', tempo: 104, shift: -24, notes: `
      D5:q A4 | D5:q.. E5:s F5:e. E5:s F5:e. D5:s | A5:q r:e F5 G5:q A5 | Bb5:e A5 G5 F5 E5:q A5 | G5:e F5 E5 F5 D5:q A4 |
      D5:q.. E5:s F5:e. E5:s F5:e. D5:s | A5:q r:e F5 G5:q A5 | Bb5:e A5 G5 F5 F5:q E5 | D5:h` },
];
