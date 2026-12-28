// The Virtual French Horn's excerpts: well-known tunes for the horn, which the page plays itself (the Notes |
// Excerpts switch over the note pad; orchestra-excerpts.js, where the way they are written is explained).
// The page's notes are the ones a horn player READS (horn in F); they sound a fifth lower. Most of these tunes are
// taken down at the pitch they sound, and shift: 7 moves each one up to what the horn reads, so it sounds in its own
// key. Mozart's rondo is taken down as his horn in E♭ reads it; shift: -2 turns that into what a horn in F reads.
// After any edit:  node virtual-orchestra/_tools/check-excerpts.mjs horn
window.ORCHESTRA_EXCERPTS = [
  { title: 'Horn Concerto No. 4', by: 'Mozart', from: 'the rondo', meter: '6/8', tempo: 180, shift: -2, notes: `
      G4:e | C5' C5' C5' C5' C5' C5' | (B4 D5 G5) (G5 F5 D5) | C5' C5' C5' (C5 B4 C5) | (D5 G4) G4' G4:q G4:e |
      C5' C5' C5' C5' C5' C5' | (B4 D5 G5) (G5 F5 D5) | (E5 G5) C5' (D5 C5) D5 | C5' C4' C4' C4:q` },
  { title: "Till Eulenspiegel's Merry Pranks", by: 'Richard Strauss', from: "Till's horn call", meter: '6/8', tempo: 132, shift: 7, notes: `
      r:e C4' F4' G4' (G#4:q | ^:e A4) C4' F4' G4' (G#4:e | ^:q A4:e) C4' F4' G4' | G#4:q A4 Bb4:e' B4' |
      D5' C5' A4' F4' C4' A3' | F3:q. C3 | F2:q.` },
  { title: 'Symphony No. 5', by: 'Tchaikovsky', from: 'second movement, the horn solo', meter: '12/8', tempo: 81, shift: 7, notes: `
      (D4:e C#4) B3_ | (D4:q. C#4:h.) (A3:e B3) C#4_ | (E4:q. D4:h.) (D4:e E4) F#4_ | G4:q. G4:q G4:e G4:q.+q G4:e | (G4:q. F#4)` },
  { title: 'Symphony No. 5', by: 'Beethoven', from: 'third movement, the horn call', meter: '3/4', tempo: 264, shift: 7, notes: `
      G4:q G4 G4 | G4:h. | G4:q G4 G4 | G4:h. | G4:q G4 G4 | G4:h. | (Bb4:q Ab4) G4 | F4:h.` },
  { title: 'Jupiter', by: 'Holst', from: 'The Planets', meter: '3/4', tempo: 76, shift: 7, notes: `
      (G3:e Bb3) | C4:q. Eb4:e D4:e. Bb3:s | (Eb4:e F4) Eb4:q D4 | (C4:e D4) C4:q Bb3 | G3:h (G3:e Bb3) |
      C4:q. Eb4:e D4:e. Bb3:s | (Eb4:e F4) G4:q G4 | (G4:e F4) Eb4:q F4 | Eb4:h` },
  { title: 'Londonderry Air', by: 'Irish folk song', from: '"Danny Boy"', meter: '4/4', tempo: 72, shift: 7, notes: `
      D4:e Eb4 F4 | G4:q. F4:e G4 C5 Bb4 G4 | F4 Eb4 C4:q r:e Eb4 G4 Ab4 | Bb4:q. C5:e Bb4 G4 Eb4 G4 | F4:h r:e D4 Eb4 F4 |
      G4:q. F4:e G4 C5 Bb4 G4 | F4 Eb4 C4 B3 C4 D4 Eb4 F4 | G4:q. Ab4:e G4 F4 Eb4 F4 | Eb4:h.` },
];
