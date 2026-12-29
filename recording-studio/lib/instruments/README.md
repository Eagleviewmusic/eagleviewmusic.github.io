`js/virtual-instruments.js` is a byte-identical copy of
`Claude Apps/Virtual Instrument Assets/js/virtual-instruments.js`, which is
authoritative. Change it there, then copy it here (and to the other vendored
copies: Ostinato Builder 2.0, Music Stand, Rhythm Poetry 2.0, Melody Reader,
Song Writer 4.0, virtual-chordophone/lib) and run `sh "EVM Library/check-copies.sh"`.
The Recording Studio uses it to play ostinatos brought in from Ostinato Builder,
and takes from the Virtual Drum Rack, those as loud as the Rack (`levels: 'rack'`).
