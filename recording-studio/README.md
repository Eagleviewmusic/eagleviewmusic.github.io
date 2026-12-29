# Recording Studio

A multitrack recorder that holds the Eagle View Music instruments. Pick a
track, pick an instrument — the **Virtual Keyboard**, the **Digital Accordion**,
the **Rainbow Xylophone** or the **Virtual Drum Rack** — and play it right here
in the studio while the other tracks play back. Songs from **Ostinato Builder 2.0** and **Song Writer
3.5** can be brought in as tracks too, so the apps can build one bigger
project together. The mix saves as an MP3 or WAV.

Built 2026-10-22 (sandbox only). Folder `Claude Apps/Recording Studio/`;
launch entry `recording-studio` (port 8830) serves the whole `Claude Apps`
folder, because the studio frames its sibling apps and must share their origin.
A spare entry, `recording-studio-test` (8831), is for testing — its saved
projects are its own.

## Opening it on this Mac

Double-click **`Open the Recording Studio.command`**. It starts a little web
server for the `Claude Apps` folder (`tools/serve.js`, a copy of
`.claude/serve.js`, this Mac only) and opens
`http://localhost:8834/Recording%20Studio/` in Chrome; leave its Terminal window
open while recording. **Opening `index.html` as a file does not record**: a
`file://` page is walled off from the instrument frames (SecurityError — they
can never join the link), the microphone recorder (an AudioWorklet) cannot load,
and Bring in cannot reach the other apps. The page says so in a red note and
refuses ●. On eagleviewmusic.com none of this applies.

Each address keeps its own projects (localhost:8834, Claude's preview on 8830,
the live site): move a project between them with a project file.

## Decisions (made while building — change any of them)

| # | Decision | Why |
|---|---|---|
| D1 | The instruments are **the real apps, in frames** (`?embed=studio`), not copies. Each tells the studio every note it plays. | They look and work exactly as they do on their own — every scale, layout, sound and setting — and there is one copy of each to keep up. The Music Stand set the pattern. |
| D2 | **Up to 16 tracks**; a new project starts with **8**. *+ Add a track* adds more; an empty track can be removed. | Eight is the classic tape portastudio and fits a laptop screen beside an instrument. Bringing in a Song Writer song takes two tracks (melody, chords), so sixteen leaves plenty of room for a big project. |
| D3 | **A track belongs to one instrument**: Keyboard, Accordion, Xylophone, Ostinato or Song (melody or chords). Pick a track and its instrument comes up. On an empty track, the instrument tabs choose what it will be. | "Track 3 · Xylophone" is how a band thinks about it, and it keeps each track's sound right. |
| D4 | A track keeps **what was played** — which note, on which beat, for how long, in which sound — not a recording of the sound. | Exactly the Virtual Keyboard recorder's idea: a new tempo re-times the whole song, a track can change its sound afterwards, and a project is a few kilobytes. |
| D5 | **Tape rules**: a take replaces the track from where it began to where it stopped (punch-in). Undo brings back what was there. | Same as the Virtual Keyboard recorder, which already works well. |
| D6 | Bringing in an ostinato or a song makes a **frozen copy** on its own track(s), starting at a bar and (an ostinato) repeating as many times as asked. Later edits in Ostinato Builder or Song Writer do not change it; the track remembers where it came from. | A project is a moment, like a Music Stand arrangement; a song that changes underneath a finished recording would be a surprise. |
| D7 | **One clock**: everything heard back is played by the studio on one audio context — the keyboard and accordion through the Digital Accordion engine (`audio.js`), the xylophone through the Rainbow Xylophone's own voices (`js/xylo.js`), ostinatos through the shared percussion engine (`lib/instruments/`). While you play, the instrument in the frame makes its own live sound. | Tracks can never drift apart, and the same engines make the MP3. |
| D8 | Saved **on this device** (a list of projects, autosaved) and as **project files**; the mix as **MP3 or WAV**. | As in the Virtual Keyboard recorder. |
| D9 | Not in this version: loops, moving notes one by one. (Zoom came 2026-10-24, D15.) | Each is a chapter of its own. |
| V1 | **Voice tracks** (added 2026-10-22, the user's ask): the fourth tab, **Voice**, records the microphone as real sound. A take is kept in this browser's **IndexedDB** as 16-bit samples; the project only says where each take sits. | Sound is far too big for localStorage; IndexedDB holds hundreds of MB. |
| V2 | **The recording is Vocal Booth's** (2026-11-06, the user's call: "it hurt the sound quality too much"). Nothing sits between the microphone and the take: every call-style process asked off as `ideal` and read back, raw samples from `js/capture-worklet.js` (a copy of Vocal Booth's), no filter, no boost, no echo or backing removal. Everything from the 2026-10-23/24 microphone passes is gone: the 25 Hz high-pass, Boost, the echo checkbox, Line up the microphone (the sweep), the bleed readout, backing removal, the take lining itself up by its own bleed, the spectrum and report, and the speakers' bus (`bus.js`). | The removal subtracted a prediction from the voice on every take, and a singer heard the cost. So **what comes out of the speakers goes into the take: headphones.** |
| V3 | A voice take **keeps its own speed**: a new tempo moves the other tracks under it (a toast says so once). | Stretching a voice changes its pitch or smears it. |
| V4 | **Whole samples, one rate.** The clock runs at the microphone's rate while the project has no takes and at the takes' rate once it has (`Audio.restart`, `matchRate`); a song file is made at the takes' rate; a take plays from a whole sample; pieces of a split take still side by side play as one; a fade under 3 ms only where a take is cut into. | Measured on a 15 kHz tone in Chrome: a start between two samples −5.1 dB, a 48 kHz take in the old fixed 44.1 kHz file −2.7 dB (a browser converts by plain interpolation). The capture alone would not have fixed the sound. |
| V5 | A take is **kept whole**, count-in and all, mono, the louder input chosen at its end, as 32-bit floats in half-second rows written while it runs. The track hears from where Play began (or from a pick-up: sound in the count-in loud beside the rest), to Stop, by the same tape rules; dragging the start back opens up the rest. A closed page costs half a second at most and the take comes back on its track, covering nothing. A quiet or silent take is kept and the toast says what to change. | Nothing thrown away, nothing to redo. Older takes (16-bit, with whatever was done to them then) stay as they were and still play. |
| V6 | **Project files carry the takes** as 16-bit samples inside the JSON, about 6 MB a minute, with the count-in. No live monitoring: a level meter, words and a Too loud light. The microphone is on only while the Voice tab shows. | A project file must open complete on another computer. 16 bits is far below any microphone's noise. Browser latency makes hearing yourself distracting. |
| V7 | **The Voice tab is Vocal Booth's Mic check**: microphone, meter, level advice, room noise, Hear yourself (five seconds and back), Headphones and timing (five chirps: heard = the round trip, per microphone, and a warning that the speakers reach the microphone), where the sound is going. A take moves earlier by the measured round trip, else the browser's figures. | The same words and the same tests as the booth. Stored delays from the old line-up are dropped: they were measured a different way. |
| D10 | **One key for the project** (2026-10-24, the user's ask): a key + scale menu beside the tempo and time signature (the Virtual Keyboard's scales, Minor listed once). Every instrument plays in it — C minor on the keyboard is C minor on the accordion and the xylophone (its Scales window's fitting). It is saved with the project, given to each instrument as it joins and whenever it changes, and a Song Writer song brought in sets it to the song's key. | One place to say what key the band is in. |
| D11 | **The instrument's own controls sit in the studio's tab row** (2026-10-24): the app's header rows (key, view, octaves, sound, Library, gear) are hidden in the frame, and the studio shows the controls it needs beside the tabs (not Library, nor the xylophone's ? tutorial — the user's call), its settings gear at the end — each one clicking or setting the app's real control and reading back what it shows (`js/inst-controls.js`). The line of words that was there ("Track 5 is empty…") is gone. | The user asked for fewer rows of words: the instrument gets two rows' height back. |
| D13 | **Move and trim takes on the timeline** (2026-10-24, the user's ask): drag a take to move it (by whole beats; hold Option/Alt for finer), drag either end to trim it (an end snaps to a beat line within 6 px; Option/Alt for free). Trimming only narrows the take's window onto its recording (`o`, `d`) — nothing is cut from the clip, so the same end dragged back out opens it up again, as far as the recording goes; the whole recording shows faintly behind a take while it is dragged. A take moved or widened over another on its track covers it by the tape rules (`cutRegions`; the covered take keeps its recording too). A click that doesn't move still sets where Play starts. Undo / Redo cover it. | |
| D14 | **Note tracks are kept as blocks** (2026-10-24, the user's ask: the same move and trim for keyboard, accordion, xylophone and brought-in tracks). `tr.clips = [{ b, o, d, len, items }]` in beats: each take (or bring-in) is a block holding everything played (`items`, beats from the block's own 0) and a window onto it. `tr.notes` / `tr.hits` are worked out from the windows (`blockView`) — what plays, draws and goes into a song file — and are still saved as plain notes beside the blocks, so an older copy of the studio opens the file as it sounds. A file without blocks opens as one block per track, from the beat its first note starts on to the beat after its last ends. A new take covers what it overlaps (`cutBlocks`) instead of deleting it; Tidy rounds every note a block holds but never pushes a heard note out of its window; Move a bar and Duplicate carry the blocks. A note held past a block's end stops there. Undo labels say "the part". | The same idea as a voice take's window, so trimming loses nothing. |
| D15 | **Zoom the timeline** (2026-10-24, the user's ask): − / + above the track names halve or double the bars across the lanes; a trackpad pinch over the lanes (Ctrl + wheel in Chrome, Safari's gesture events) or two fingers on a touch screen zoom around the pointer; two fingers sideways slide along, and so does the thumb above the ruler. Zoomed out the lanes show the whole song, as before; zoomed in they show at least one bar, and playback pages the window along as the playhead nears its right edge. **What a drag snaps to follows the zoom**: the finest division the lanes show at 16 px or more — a beat, 8th, 16th or 32nd (a twelfth of a beat where the beat is a dotted quarter) — shown as *snap …* beside the buttons and drawn faintly on the lanes; a moved take or part moves by that grid (Option/Alt free), a trimmed end magnets to it. Zoom in all the way and every move is a 32nd note. | Lining a take up with a recorded part needs finer than a beat, and finer needs more room on screen; tying the grid to the zoom means the grid is always something you can see and hit. |
| D16 | **Kept in step with the Virtual Keyboard** (2026-11-08, the user's ask: the keyboard's recorder should feel like a scaled-back studio, so everything it gained on 2026-11-07 came here). The top bar is the keyboard's — brand, the project's **key and scale** in the middle (◀ C ▶ in the key's colour, a key grid under the name), Bring in · Save song · **Library** (the projects, renamed) · Settings. The bar under it: ⏮ ▶ ● · where · tempo · metre · **Quantize** (the keyboard's button, pencil and sheet: Quarter / 8th / 16th, swing or triplets, "the entire project"; a highlighted part asks to be quantized; parts keep `q` and `raw`) · Count-in · the click face · Undo · Redo. **Track heads are the keyboard's**: a number pill (press to arm, drag to reorder), the sound menu (a Song Writer track shows its name instead; pressing it opens a little window with the sound), mute, solo, volume, **loop**, trash — and the grip beside them drags the heads to three widths (full / number, sound, mute, loop / number, mute, loop). The **trash** deletes the highlighted part when there is one, else clears the track, else (empty) removes it. The ⋯ menu is gone (name, Tidy, Move a bar, Duplicate went with it). **Loops** are the keyboard's (`tr.loop`, `toLoop` / `unloopAll`, `was`); an ostinato brought in loops by nature. **Zoom** is the keyboard's (− ⤢ + in the corner beside Split, a scroll bar under the lanes, − and + keys, Home, drag an empty lane to pan, the view following the playhead) and the drag grid is its too (beat / 8th / 16th at 14 px, a bar when cramped; Option/Alt free). The **note editor** is the keyboard's whole (double-click a keyboard, accordion, xylophone or song track; piano ladder; move, size, box-select, copy / paste / delete, arrows, ⌘Z, Save Changes / Cancel in the bar; the instrument steps away while it is open). Not for voice or ostinato tracks (a toast says so). The splitter between tracks and instrument stays. Saving is unchanged except for the new fields (`loop`, `quant`, `q`/`raw`/`was`); older files open as before. | One design for both apps; the user's call on 2026-11-08. |
| D16 | **Split** (2026-10-25, the user's ask): a ←|→ button beside the zoom buttons lights up; over the lanes the pointer is a pair of scissors, and a line on the take or part under it shows where the cut would fall (on the drag grid, Option/Alt anywhere). A press cuts it in two and the button goes out — it is lit for one cut; only a cut, or pressing it again, turns it off (zooming, reordering tracks, anything else leaves it lit; a press on empty lane just says what to press on). A take's two halves share the recording, so either end dragged back out opens it up; a part's notes go with the half they start in (the ones before the cut left, the rest right), so nothing sounds twice at the seam. Undo / Redo cover it. | A split that stays armed would cut by accident on the next click; one cut per press is what the user asked for. |
| D17 | **A selected take or part** (2026-10-25, the user's ask): a press on a take or part that doesn't drag selects it — a yellow outline and tint show which one — and Delete or Backspace removes it (Undo brings it back; a toast says so). A press on empty lane lets it go; a moved, trimmed or split one stays selected (the left half after a split). Remembered by track and start beat, so it survives the tracks being rebuilt or undone. Keys typed into a field, or with a sheet or menu open, are left alone. | You need to see what is about to go before the key does it. |
| D18 | **Ostinato tracks are loops** (2026-10-25, the user's ask): a brought-in ostinato is a loop block — one pass of hits (`items`, `loop` beats long) that goes round for as long as its window is. Drag its end out and it keeps going, bar after bar; drag its start and the window moves over the loop with the phase kept (`o` is where in the pass the window starts, wrapped to the pass); split it and both halves loop on, in step. A notch on the block marks where each pass begins. Older projects: an ostinato block written out repeat after repeat becomes a loop on opening — the pass length is the shortest whole-beat shift that lands every hit on another of its instrument (the Rock beat is a 2-beat loop), or the whole block when there is none; a trimmed window that used to run past the written-out hits now hears the loop to its end. Saved with `loop`; the derived hits are still saved, so an older studio plays the file as it sounds. Note tracks (keyboard, songs) are not loops. | A drum pattern is a loop in every studio; nobody wants to bring it in again to make it longer. |
| D12 | **Drag a track's name up or down** to reorder the tracks (2026-10-24, the user's ask); a press that doesn't move still arms the track. Undo / Redo cover it. A track's colour goes with its place. | |
| D19 | **Percussion: the Virtual Drum Rack records, and hits are edited** (2026-11-08, the user's ask). A fourth instrument tab, **Drum Rack**, frames `virtual-drum-kit/index.html?embed=studio`; a track recorded from it is kind `drums`, engine `hits` — the same `{ i, b, g, r, t? }` hits as an Ostinato Builder track (`t`, since 2026-12-29: which of its instrument's sounds, the kit's TONES — `'q'` soft, the tabla's `'c'` Na …; absent for the plain one), played by the same kit, so the two kinds are edited and heard alike. **The drum editor**: a double-click on a drum or ostinato track opens the note editor as a drum machine — in the piano's place THE DRUM LADDER, one row for each of the kit's 14 instruments in the kit's own order (bass at the top, as on the rack and in Ostinato Builder); a hit is a mark a quarter-beat wide in its instrument's colour (fainter when softer); drag it along to change its beat (Quantize on: onto the grid), up or down to change its instrument; box-select, copy / paste (hits paste only onto drum tracks, notes only onto note tracks), Delete, arrows, Undo, Save Changes / Cancel as for notes; a loop's passes change together. A hit's `r` (beats to its line's next hit, which shapes a fast repeat) is derived from the track as it plays (`regap` in `partsView`), never stored stale. **The rack in the studio**: its header is hidden; the studio's bar shows an *Instruments: n* menu (how many pads show — the track still holds every instrument) and *Rearrange*, nothing else (the user's call). It plays at the project's tempo in its meter (`offer({ setTempo(bpm, compound) })`, given on join, on every tempo or meter change and on opening a project; not remembered by the rack while framed). **Its repeating pads keep to the studio's beats**: when a run starts the studio hands every instrument the grid (`StudioLink.setGrid(origin, beatMs)`: performance.now() of the run's first beat) and withdraws it when the run stops — the rack seeds its own launch grid from it (a pad latched in the count-in first sounds on beat 1; Play-all falls in on the next grid point, or at once a little past one) and stops its pads when the grid is withdrawn. A repeater's hit is reported with its own moment (`studio.drum(inst, level, when)`) and recorded just there, not moved earlier by the recording delay (it was the machine's, not a hand's behind the speakers); a pad pressed by hand is placed at the key or touch, as notes are. Measured: a hi-hat latched during the count-in landed on 0, 0.5, 1.0 … within ±0.017 beats at 90 bpm, Quantize off. | The user: "like other percussion DAWs — each line an instrument, up or down changes the sound, left and right the beat"; the drum rack as a live instrument on the studio's BPM; one MIDI design for both apps. |
| D20 | **The Virtual Keyboard's recorded instruments play back here** (2026-11-18, the user's ask). Grand Piano, Harpsichord, Pipe Organ, Concert Harp, Vibraphone, Concert Marimba, Xylophone, Violins, Flute and Trumpet are note-track sounds like the synth ones: in a keyboard or Song Writer track's sound menu (grouped as the keyboard groups them, recorded first), in the keyboard's own menu while it is framed here, and in a Song Writer song's sounds when it is brought in. `audio.js` is now the keyboard's (it has the `'sample'` voice) and `lib/samples.js` loads an instrument's notes the first time it is needed — a menu pick, an editor test note, Play — from `../virtual-keyboard/samples/` (one copy on the site, one download the browser keeps for all three apps); until they are in, the instrument's stand-in synth plays. **Play and a song file wait** for every recorded sound the heard tracks use (toast / status *Loading the recorded instruments…*); a menu name says *Violins 40%* while it loads. `EVMStudio.samples = true` tells a framed keyboard or Song Writer that this studio plays them — their `samples.js` lists none for an older studio, where a Violins take would have come back as Piano. The xylophone's own Vibraphone and Marimba are its engine's (`js/xylo.js`) and unchanged. | Before this, the keyboard hid its recorded instruments inside the studio (2026-11-17) because a take would have played back as Piano. |

## Files

| File | What it is |
|---|---|
| `index.html`, `style.css` | The page: top bar, transport, tracks, the instrument area, sheets. |
| `js/studio.js` | The project, tracks, transport, recording, drawing. |
| `js/link.js` | The instrument link (`window.EVMStudio`, below): frames, timing, keys, the project's key handed on. |
| `js/inst-controls.js` | The showing instrument's own controls in the tab row, standing in for the app's hidden header (D11). |
| `theory.js` | Copy of `Digital Accordion/theory.js` (authoritative there; the Virtual Keyboard has one too): the scale list and key spellings. |
| `js/voices.js` | Playing tracks back on the one clock, and rendering them for a file. |
| `js/xylo.js` | The Rainbow Xylophone's vibraphone and marimba, on any audio context. |
| `js/bring-in.js` | Bringing in Ostinato Builder and Song Writer songs. |
| `js/voice.js` | Voice tracks: the microphone, the Voice panel and its meter and tests, the takes in IndexedDB, the rescue of a take cut off by a closed page. From Vocal Booth's `engine.js` + `miccheck.js`. |
| `js/capture-worklet.js` | The AudioWorklet: raw samples on exact frames of the studio's clock, up to two inputs. A copy of `vocal-booth/js/capture-worklet.js`. |
| `audio.js` | Copy of `virtual-keyboard/audio.js` (authoritative there since 2026-11-18 — Digital Accordion's plus the `'sample'` voice) with ONE thing added: `restart(rate)`. |
| `lib/samples.js` | Copy of `virtual-keyboard/samples.js` (authoritative there; Song Writer 3.5 has one too): the keyboard's recorded instruments (D20). Their notes are never copied here — the page loads `../virtual-keyboard/samples/manifest.js` and the MP3s come from the `data-base` folder on the tag. |
| `lib/evm-count-in.*` | Copies of `EVM Library/` (check-copies.sh). |
| `lib/instruments/js/virtual-instruments.js` | Copy of `Virtual Instrument Assets/js/` (authoritative there). |
| `vendor/lame.min.js` | lamejs 1.2.1 (LGPL), for MP3 — as in the Virtual Keyboard. |

## The instrument link — `window.EVMStudio` (version 1)

The studio defines `window.EVMStudio` before any frame loads. An instrument
opened with `?embed=studio` joins it once, and tells it every note it plays
live (not previews — a sound picked in a menu, an editor's test note):

```js
// in the instrument
function joinStudio(app) {
  try {
    if (new URLSearchParams(location.search).get('embed') !== 'studio') return null;
    if (window.parent === window || !window.parent.EVMStudio) return null;
    return window.parent.EVMStudio.join(window, app);
  } catch (e) { return null; }   // framed by another site: not the studio
}
const studio = joinStudio('virtual-keyboard');

studio.on(id, freqs, sound, level)   // a held note or chord starts now
studio.off(id)                       // and ends now (id: unique while held)
studio.hit(freqs, sound, level)      // a struck note that rings on its own
studio.drum(inst, level, when)       // a percussion hit by kit instrument id (the drum rack)
studio.offer({ setSound, setKey, setTempo, setGrid, releaseAll })   // optional: what the studio may ask
```

- `freqs` — the frequencies sounding (one for a note, several for a chord).
- `sound` — the instrument's sound id: an `Audio.PRESETS` id for the keyboard
  and accordion, `'vibraphone'` / `'marimba'` for the xylophone.
- `level` — the instrument's own level for that sound, as the engine is given
  it (the keyboard's `0.8 × volume`; the accordion side's level). 0.8 is "as
  normal".
- **When** is not passed: the studio listens to the frame's own input events
  (capture listeners it adds to the frame's window) and takes the moment of the
  key or touch that caused the call, as the Virtual Keyboard recorder does.
- `offer(api)`: `setSound(id)` puts a track's sound back on the instrument when
  that track is picked again; `setKey(pc, scaleId)` plays in the project's key
  (pitch class 0 = C, a `Theory` scale id; given shortly after `offer` and on
  every change); `releaseAll()` lets go of every held note. The keyboard and
  accordion offer `setKey` in `script.js`; the xylophone in `App.tsx` (as Minor
  for Natural Minor). `setTempo(bpm, compound)` is the project's tempo and
  whether its beat is a dotted quarter; `setGrid(origin, beatMs)` the studio's
  beat grid while it runs (`origin` in the frame's own performance.now() terms,
  `null` when it stops). The drum rack offers all three (D19).
- `drum(inst, level, when)` — a percussion hit: `inst` a kit instrument id
  (`VirtualInstruments.INSTRUMENT_MAP`), `level` 1 = as tuned, `when` the
  frame's performance.now() for a hit the instrument's own clock played
  (recorded at exactly that moment), left out for a hit played by hand.

Who joins:

| App | Where it calls |
|---|---|
| Virtual Keyboard | `startNote` / `stopNote` in `script.js`; embedded, its own recorder is not loaded. |
| Digital Accordion | `startBlock` / `stopBlock` / `retriggerHeld` in `script.js`. |
| Rainbow Xylophone | the bar strike in `App.tsx` (`hit`); built into `bundle.js`. |
| Virtual Drum Rack | `playSound` in `index.html` (`drum`; a repeater step sets `opts.machine`); `STUDIO` at the top of its script. |

The studio also catches **Space** (play / stop) and **Escape** (stop) in the
frames, and hands keys pressed on the studio's own page to the instrument, so
the computer keyboard always plays whichever instrument is showing.

## Bringing songs in

- **Ostinato Builder 2.0** — opened in a hidden frame with its existing Music
  Stand bridge (`?embed=music-stand`, `window.MusicStandBridge`): `listSongs()`,
  `openLibrarySong(id)`, `timeline()`, `snapshot()`. That embed mode cannot
  write the app's storage. Nothing in Ostinato Builder changed.
  An ostinato in **sections** (2026-10-23) gets a *Which part* choice: its
  arrangement (when it is Arranged), every section in turn, or one section
  alone — `timeline({ play })` / `timeline({ section })`. It starts on how the
  piece is set to play; a Looped one, on the section it was left showing. The
  part chosen is the pass that *Plays N times* repeats.
- **Song Writer 3.5** (3.0 until 2026-11-03, 2.5 until 2026-10-30) — opened in a hidden frame with `?embed=studio`
  (`js/embed.js` swaps its storage for a read-through layer first, as Ostinato
  Builder does for the Music Stand) and `window.SongWriterStudio` (`js/studio-bridge.js`):

```js
SongWriterStudio.listSongs()  // [{ id, title, updatedAt, sandbox?, starter?, received?, book? }]
SongWriterStudio.open(id)     // -> plan | null
SongWriterStudio.load(record) // -> plan | null   ({ title, score } from a file)
plan = {
  title, meter: '3/4', bpm, beatTicks, barTicks,
  pickupTicks,                  // ticks before the first downbeat (0: none)
  totalTicks,
  melody: [{ midi, at, ticks, level }],          // ticks from the top; a tie is one note (every part, merged)
  parts: [{ name, sound, volume, notes }],       // 3.5: each part alone — notes as melody has them,
                                                 // sound a preset id, volume 0–100 (a share of melodyVolume)
  chords: [{ midis: [...], at, ticks, level, id, name }],   // every strike
  sounds: { melody, chords, melodyVolume, chordVolume, room }   // Song Writer's Sound choices
}
```

`level` is the engine's level for that call, as `Audio.schedule` takes it (1
for a lone note, ~0.714 in harmony, 0.75 for a chord); `ticks` is how long it
sounds, Song Writer's 0.96 / 0.95 included. The studio folds the side's volume
into each note and gives a chord's notes the engine's 1.15/√n share
(`bring-in.js`). Song Writer's Sound choices are read when its frame loads.

A song with two or more **parts** (Song Writer 3.5, 2026-11-03) comes in as a
track for each part (each its own checkbox, named "<part name> · <title>" — the part first, so a narrow track column still tells them apart,
`from.part` = the part's name), in the part's sound, at its volume × the
melody's — plus the chords track. A one-part song comes in exactly as before.

## How it plays

- **Arming**: the round number on a track picks it to record onto (red). An
  empty track records whichever instrument is showing; a track with notes
  brings its own instrument up (and, for the keyboard, puts its sound back on
  the keyboard). Tracks brought in from another app have a dotted ring and are
  not recorded onto — drag their parts, loop them, or press the name for the sound (D16).
- **The track menu (⋯)** — GONE since D16 (2026-11-08); the heads carry it. It was: name, volume, sound ("As played" or any sound),
  move a bar earlier / later, tidy the timing (beat, eighth, sixteenth,
  triplet), duplicate, clear, remove. Undo (40 steps, this visit) brings any of
  them back, and takes, bring-ins and new tracks too.
- **Mute / Solo**: heard at once, even mid-play. A muted (or soloed-out) track
  is left out of the song file.
- **Keys**: Space plays and stops anywhere; Escape stops; every other key
  plays the instrument showing, whichever page has the keyboard.
- **Song files**: the heard tracks from the first note (0.1 s before) to the
  last note and its ring (2.5 s after), the Room on the keyboard / accordion /
  song tracks. The three engines render apart and are added; a mix that would
  clip is turned down as a whole.
- **Storage** (this device): `evm_studio_projects_v1` (id → project),
  `evm_studio_current_v1`, `evm_studio_prefs_v1` (playback volume, instrument,
  split, folded), `evm_studio_rec_delay_v1` (falls back to the Virtual
  Keyboard's measured `virtual_keyboard_rec_delay_v1`), `evm_studio_theme_v1`.
  A new project is listed once it has a track or a name.
- **Project file**: EVM envelope `{ format: 'evm-item', app: 'recording-studio',
  kind: 'studio-project', title, data }`. Opening one adds it as a project of
  its own; it never replaces one kept here.

## Voice tracks

- **Model**: a voice track's `regions` — `{ c (clip id), b (beat it starts on), o (seconds into the clip), d (seconds) }`.
  Takes no project and no undo step uses are let go when a project is deleted and when the studio opens.
- **Storage**: IndexedDB `evm_studio_audio_v1`, store `clips` (no new version: an older page in another tab still works).
  `<clip id>` → `{ rate, rows: 1, ch, length, at, clipped, mic, delayMs }`; `_r:<id>:<ch>:<row>` → Float32Array, half a second;
  `_take:<id>` → a take still going, with where it belongs and a heartbeat (`alive`), rewritten with each row; `keys()` leaves `_` keys out.
  An older take is `<clip id>` → `{ rate, pcm (Int16 ArrayBuffer), at, … }`.
- **Timing**: sample at audio time `T` is musical time `T − voice delay`. The region begins at beat `from`
  (`anchor + delay` in the clip) or at a pick-up onset sung in the count-in.
- **Prefs**: `evm_studio_voice_v1` (`{ deviceId }`), `evm_studio_mic_delays_v2` (microphone name → `{ ms, at }`), `evm_studio_fold_tips`.
  On opening, the old boost, echo and removal prefs, `evm_studio_mic_delay_v1`, `evm_studio_bleed_v1` and the `_ir` record are cleared.
- **The microphone's constraints** (`openMic` in voice.js): every processing flag `ideal: false`, two channels and the project's rate asked for;
  `exact` only for a chosen `deviceId`, which falls back to the default when unplugged.
- **The rescue**: at opening, and again 5 s later (a page closed moments ago still looks alive), `_take:` records with a heartbeat older than 4 s are
  read back, the louder input kept, and placed on their own track if that place is still free, else on an empty one.
- **Embedding**: inside another page the frame needs `allow="microphone"`; without it the panel's error offers
  "Open the studio in its own tab".
- **Project file**: `data.clips = { id: { rate, pcm16: base64, clipped, mic, delayMs } }` beside the tracks; opening the file puts them back as rows.
- **Song file**: at the takes' rate (the one most of the sound was made at), 44.1 kHz with no takes. MP3 320 kbps. Voice tracks render on an offline context of their own and are added to the mix like the others.
- **Tests**: `node tools/test-voice.mjs` with the Bash sandbox off, launch entry `recording-studio-test` (8831). A real microphone is not exercised: `getUserMedia` never returns in a Chrome launched from this tooling.

## Tested (2026-10-22, headless pane, port 8831)

- Takes from all three instruments through their frames: keyboard keys
  (C D E F, piano, level 1), an accordion chord (four pad notes at the
  engine's chord share) plus melody notes, xylophone number keys (C E G,
  vibraphone).
- Playback lands every note exactly on its beat (0.000 ms error against the
  plan); notes, strikes and hits all play together; it stops by itself at
  the end.
- A key's moment in a frame is put on the studio's clock to within 0.2 ms
  (the frames' clocks start ~44 ms apart — uncorrected, notes would land late).
- A key pressed on the studio's page plays the instrument and moves the
  keyboard to it; Space inside a frame starts and stops the studio.
- Bring in: Ostinato Builder's starters (Rock beat ×8 = 224 hits), Song
  Writer's Twinkle (42 notes); the apps' storage untouched.
- Track menu actions and Undo; projects (name, new, reopen, list); WAV and
  MP3 (33 s, 5.6 MB / 0.8 MB); every engine is in the mix.
- 1280×800 light and dark, 768×1024, 375×812 — no sideways scrolling.

Voice (with a stand-in microphone that hears everything sent to the speakers —
the pane has no real one): Line up the microphone measured its round trip
(21 ms); a take over a keyboard part caught all 8 notes within 0.03 ms of each
other, 5.9 ms after the beat — the engine's compressor delaying the keyboard
itself, so the voice sits with what is heard, and plays back in step the same
way; playback puts a take exactly on its beat; a punch-in from bar 2 split the
older take around itself; count-in clicks leaking into the microphone were not
taken for a pick-up, a note sung on the last count-in beat was (−0.96 beat); a
WAV with only the voices; a 2 MB project file carried all 6 takes and opened
them back after they were wiped; deleting a project kept takes another project
uses; the track menu (move, undo) on a voice track.

2026-10-23, the music-mic pass (stand-in microphone again, port 8831): the
constraints go out with every flag named; the audit list shows noise
suppression / auto gain left on and a "Hands-Free" label as a Bluetooth
warning; the meter's words step Silent → Quiet → A little quiet → Good →
Loud → Too loud as a tone rises, with the clipping advice under the meter;
room noise read −65 dB on the stand-in's hiss; a 0.1-peak take with Boost
300% came out at 0.32 with `gain: 3` kept, a loud one was capped at 0.89
with `gain: 1.774`, and a take past full scale got the "it clipped" toast;
NotReadable / NotAllowed / NotFound each show their own words; Line up the
microphone still measures (21 ms); the report falls back to the console
when the clipboard is refused; 375 px light and 1280 px dark layouts.

2026-10-24, the speakers-in-the-take pass (stand-in microphone with a made-up
mono room: the speakers 30 ms away at 0.8 plus a reflection at 90 ms at 0.3;
the project the user asked for: Ostinato Builder's Rock beat and Song Writer's
Mary Had a Little Lamb brought in, voice takes over them): the sweep measured
51 ms (21 ms of stream latency + the 30 ms room) and 49 dB on itself; a take
over the backing with no voice came out at −58 dBFS against −9 dB of bleed,
"backing taken out 36 dB"; a take with a 0.1 "voice" tone starting after the
count-in kept the tone at 0.108 peak with the backing gone (35 dB). Before
the block check, the same take scored 0 dB when the tone sounded through the
count-in (the old count-in check) and was kept raw — the flaw the user's test
found. Without a line-up, the take is kept raw with a one-time hint to line
up. The user's first real try (quiet takes, the beat light, the browser's
echo filter swallowing the voice) is what V9a records.

2026-10-24, later: the user's four exported recordings (two mixes, the
echo-filtered take, the microphone alone) showed the bleed 63 ms behind the
tracks (envelope cross-correlation; the mixes' other autocorrelation peaks,
167 and 334 ms, are the rock beat's own sixteenths and eighths). With the
stored delay set wrong on purpose (20 ms), a take over the rock beat and Mary
lined itself up at the true 51 ms, placed itself right and came out 35 dB
clean; a synthetic check (clicks 77 ms late in noise and a "voice") measured
77 ms, and the same with no bleed measured nothing, as it should.

2026-11-06, the recording replaced by Vocal Booth's (`tools/test-voice.mjs`, stand-in microphone): a known ramp fed to
the worklet comes back from a take exactly, through the count-in, after a reload and from input 2; into the song file
sample for sample from any start time; across a split; a 37 ms room reads 37 ms and a take lands 0 samples off its
backing; a page closed mid-take gives back 2.56 s of 2.6 s on its own track; old 16-bit takes load, play and go into
project files; keyboard, xylophone and drums play after the clock moves. The earlier entries above describe code
that is gone where they mention the sweep, the bus or the removal.

Not yet: a real microphone and real headphones, by ear (the chirp test through air, the level words, a USB
interface, whether Chrome honours the flags on the user's laptop, the pick-up rule's thresholds), a touch screen /
smart board, Safari and Firefox, a long project (64+ bars).

## Promoting

The studio needs the changes made for it in its neighbours, so they go
together: **Virtual Keyboard** (`script.js`, `recorder.js`, `styles.css`,
`index.html`, `samples.js` and its `samples/` folder — since 2026-11-18 the studio plays its notes), **Digital Accordion** (`script.js`, `README.md`), **Song Writer
3.5** (`js/embed.js`, `js/studio-bridge.js`, `index.html`, `js/library.js`,
`js/lessons.js`, `js/audio.js`, `js/player.js`, `README.md`) and the
**Rainbow Xylophone** (`Claude Apps/rainbow-xylophone/` — its `index.html`
carries the bundle inline; source in `App Projects/rainbow-xylophone/`) and the
**Virtual Drum Rack** (`virtual-drum-kit/index.html`, since 2026-11-08).
Ostinato Builder needs nothing new. Leave `Open the Recording Studio.command` and
`tools/` out of the Eagle View Music copies (the site is served already).
