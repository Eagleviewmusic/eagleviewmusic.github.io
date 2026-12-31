// Pocket Orchestra: every instrument, in the order the picker shows them.
// Read by the pages (as window.POCKET_LIST) and by _tools/build.mjs, which makes one page for each.
//   id      its page here (flute.html)            seat   its folder in ../virtual-orchestra/
//   kind    how it is played: notes (press/release on its page) · harp · piano · bars (xylophone) · timpani · strokes (no notes)
//   key     the key it opens in (0 = C … 11 = B); the key is the one the player reads, as in the Virtual Orchestra
//   home    the row of notes starts on the key note nearest this one (MIDI, as its page names its notes)
//   box     the element its 3D model is drawn in  view   the window name its 3D model is known by
//   lean    how far the picture may lean, in degrees (+ = to the left), so a long instrument lies along the frame's diagonal and is
//           drawn bigger; it leans less when the frame is not that shape
//   lies    true: the instrument lies along the picture from left to right (else it stands)
//   look    [round, up] in degrees: the way it first faces, when not straight at you
//   under   true: the model stays under the button at the top (the ones that reach into that corner)
//   store   what its page finds in "saved settings" when it opens (kept in memory: nobody's saved settings are touched)
(function (root) {
  const wind = (id, name, o) => Object.assign({ id, name, seat: id, kind: 'notes', family: 'Woodwinds', box: id + '3d', view: id + '3d' }, o);
  const list = [
    wind('piccolo', 'Piccolo', { lean: -48, lies: true, key: 10, home: 70 }),
    wind('flute', 'Flute', { lean: -50, lies: true, key: 10, home: 70 }),
    wind('oboe', 'Oboe', { lean: 36, key: 0, home: 72 }),
    wind('clarinet', 'Clarinet', { lean: 36, key: 0, home: 60, store: { model: 'bb' } }),
    wind('bass-clarinet', 'Bass Clarinet', { lean: 24, seat: 'clarinet', box: 'clarinet3d', view: 'clarinet3d', key: 0, home: 60, store: { model: 'bass' } }),
    wind('bassoon', 'Bassoon', { lean: 28, key: 10, home: 46 }),
    wind('recorder', 'Recorder', { lean: 36, key: 0, home: 60, box: 'pocket3d', view: 'pocketRecorder' }),

    wind('horn', 'French Horn', { under: true, family: 'Brass', key: 0, home: 60 }),
    wind('trumpet', 'Trumpet', { look: [24, 12], family: 'Brass', key: 0, home: 60, box: 'trumpet' }),
    wind('trombone', 'Trombone', { lean: 50, lies: true, under: true, family: 'Brass', key: 10, home: 46 }),
    wind('tuba', 'Tuba', { under: true, family: 'Brass', key: 10, home: 34 }),

    wind('violin', 'Violin', { family: 'Strings', key: 2, home: 62, box: 'stage3d', view: 'player3d' }),
    wind('viola', 'Viola', { family: 'Strings', key: 2, home: 50, box: 'stage3d', view: 'player3d' }),
    wind('cello', 'Cello', { family: 'Strings', key: 2, home: 50, box: 'stage3d', view: 'player3d' }),
    wind('bass', 'Double Bass', { family: 'Strings', key: 2, home: 38, box: 'stage3d', view: 'player3d' }),
    { id: 'harp', name: 'Harp', seat: 'harp', kind: 'harp', family: 'Strings', key: 0, home: 60, box: 'harp3d', view: 'harp3d' },

    { id: 'piano', name: 'Piano', seat: 'piano', kind: 'piano', family: 'Keyboards', key: 0, home: 60 },
    { id: 'xylophone', name: 'Xylophone', seat: 'xylophone', kind: 'bars', family: 'Keyboards', key: 0, home: 72 },

    { id: 'timpani', name: 'Timpani', seat: 'timpani', kind: 'timpani', family: 'Percussion', key: 5, home: 41 },
    { id: 'snare-drum', name: 'Snare Drum', seat: 'snare-drum', kind: 'strokes', family: 'Percussion' },
    { id: 'bass-drum', name: 'Bass Drum', seat: 'bass-drum', kind: 'strokes', family: 'Percussion' },
    { id: 'suspended-cymbal', name: 'Suspended Cymbal', seat: 'cymbals', kind: 'strokes', family: 'Percussion', mode: 'sus' },
    { id: 'crash-cymbals', name: 'Crash Cymbals', seat: 'cymbals', kind: 'strokes', family: 'Percussion', mode: 'crash' },
    { id: 'triangle', name: 'Triangle', seat: 'triangle', kind: 'strokes', family: 'Percussion' },
    { id: 'tambourine', name: 'Tambourine', seat: 'tambourine', kind: 'strokes', family: 'Percussion' },
    { id: 'castanets', name: 'Castanets', seat: 'castanets', kind: 'strokes', family: 'Percussion' },
    { id: 'woodblocks', name: 'Woodblocks', seat: 'woodblocks', kind: 'strokes', family: 'Percussion' },
  ];
  list.forEach(i => { if (!i.box) i.box = 'instrument3d'; });
  root.POCKET_LIST = list;
})(typeof window !== 'undefined' ? window : globalThis);
