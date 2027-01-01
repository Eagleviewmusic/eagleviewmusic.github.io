# Music Stand

A bridge between **Rhythm Poetry 2.0** and **Ostinato Builder 2.0**: a poem on
one side, an ostinato on the other, and one play button for both.

**And Song Writer 3.5 (2026-12-02).** The top side — the poem's — can hold a
**song** from Song Writer instead, so a song and an ostinato play together. The
user's choices when asked: the song **takes the poem's place** (two panes, never
three: opening a song puts the poem away, and the other way round); it
**follows along**, drawn across its pane at a readable size and scrolling to the
line being played, rather than shrunk to fit; and it is **view and play only**
(a song is written in Song Writer, and a library song follows it there). See
*A song on top* below.

**The song's tabs (2026-12-06).** Song Writer's own tabs come with the song:
**Chords** when it has chords, and a tab for each part (Part 1, Part 2 …) when
it has more than one — one row over the music, there in Present too. They are
the one thing in the song's pane that answers a press, and they change what is
**shown**, never the song (the user: "I want to be able to turn off the visuals
of the chords by pressing that button"). Chords shown or hidden is the same
switch as *Chords* in the pane's View menu, and is remembered with it; the
parts all come back on when the song is opened again, as in Song Writer. What
is heard does not change with them (unless Song Writer's *Hear hidden parts*
is off). Bridge: `onView`.

The Music Stand does not reimplement either app. Each side of the screen is the real
app in a frame, opened in an embedded mode (`?embed=music-stand`). The app draws its
own score and makes its own sounds; the Music Stand chooses the songs, sizes the
panes, keeps time and owns the mixer.

## The screen

The stand is laid out the way both apps are, so moving between the three feels
like one family:

- **Top bar** — the way home (*‹ Eagle View*) and the mark on the left; in the
  middle the one big switch, **Poem · Both · Ostinato** (the stand's version of
  Rhythm Poetry's Rhythm / Poetry); on the right, where the work is going: the
  Library chip (*Sandbox*, *Library*, *Shared* or a book's name, over the title),
  with **Clear** beside it in the sandbox and **Auto-save / Not saving / Save my
  copy** beside it on an arrangement.
- **Pane headings** — each is the pane's song chip: the side and where the song
  came from (*Poem · Library*, *Ostinato · Copy*, *· Sandbox*, *· Shared*, or a
  book), over the title; then the meter and bars, *Edited here* when it applies,
  and — while it plays — which bar it is on. Mute and View on the right.
- **Toolbar** — one row at every width, so the height goes to the scores:
  Play and Loop; the tempo (**BPM**: tap to type, or hover with a mouse for
  Rhythm Poetry's slider to drag left and right); **Mixer** — Count-in at the
  top, then a column each for **Rhythm Poetry** (voices, rhythm sound, strength,
  volume) and **Ostinato Builder** (voices and instruments, the Intro, volume);
  **View** — **Layout** (automatic, stacked, side by side), order, sizes, the **Edit the scores** switch
  (while editing is on the View button says *Editing*; it is where the stand's
  own settings go as it grows) and **How this works** at its foot; and
  **Present**, tinted in the two sides' colours. Present mode keeps only Play
  and Exit, as the apps' present bars do. The Library (the arrangements) is
  reached from the chip at the top right.
- **Sheets** — *Library* is the apps' Library sheet, *Share & backup* is theirs
  card for card, and the song pickers list an app's library in the app's own
  groups: Sandbox, the Teacher Library's books, Shared with you, yours, and the
  examples it came with.

The stand's own colours stay neutral — the orange and the indigo belong to the
two sides — so wherever the apps use their accent, the stand uses its ink.

## Running it

The Music Stand and both apps **must be served from the same website** (same origin).
That is what lets the Music Stand reach into the frames and read each app's library.
Opened as a `file://`, or from a different site, the panes say so and stay empty.

The folder layout it expects is the one in this project — three sibling folders:

```
Claude Apps/
  Music Stand/
  Rhythm Poetry 2.0/
  Ostinato Builder 2.0/
  Song Writer 3.5/
  virtual-keyboard/samples/   (Song Writer's recorded instruments, read by path)
```

A frame is loaded when it is first wanted: the two on the stand at start-up,
and the other top side (Rhythm Poetry or Song Writer) the first time it is
reached for — its picker, a link, an arrangement.

The paths are in `APPS` at the top of `script.js`. `lib/evm-library.js` is a
byte-identical copy of `EVM Library/evm-library.js` (checked by that folder's
`check-copies.sh`), and must be promoted with the stand. Locally, the `music-stand` entry in
`.claude/launch.json` serves the whole `Claude Apps` folder on port 8795; open
`http://localhost:8795/Music%20Stand/`.

Note that each app keeps its library in `localStorage` for **its** website. The
libraries the Music Stand lists are the ones on the site the Music Stand is opened from — on
the deployed site, those are the songs made there.

## Getting songs in

- **From the library** — the picker lists the app's own library, read live. A
  song opened this way stays linked: edit it in the app (another tab is fine)
  and the Music Stand opens the new version — at once, or at the next Stop.
- **From a sandbox** — each app keeps scratch work in a **Sandbox** (Rhythm
  Poetry has two, one per side; Ostinato Builder has one). The picker lists it
  first, under *Sandbox — scratch work*. It is opened live, like a library song:
  edit the sandbox in the app in another tab and the Music Stand follows. The sandbox is
  not part of the library, and the Music Stand never writes to it.
- **From a link** — any Share link from either app. It is sorted by its shape,
  not its address (`tracks` → ostinato, `poetryState`/`rhythmState` → poem), so
  pasting on the wrong side still works. Pasting anywhere on the page works too.
- **Arrangements** — see below. An arrangement is a saved moment, so an app's sandbox in
  it is kept **as a copy**, not by id — the sandbox gets cleared and rewritten,
  and an arrangement that pointed at it would open whatever it held by then. (The
  stand's own sandbox, by contrast, stays linked to it.)

### What the Music Stand sees of the apps' saving

The Music Stand reads what an app has **saved**. With an app's **Auto-save** off (the
default when a library song is opened there), edits made on screen in that tab
are not in the library and so are not seen here until they are saved — which is
the point of the switch. The sandbox and a song just made or saved always save
themselves.

The last session is kept in `music_stand_session_v1`. (Both keys were `pop_*` when
this app was the Poetry Ostinato Player; they are copied across once, and old
`?pair=` links, which mark themselves `pop`, still open.)

## A song on top

`state.lead` is `'poem'` or `'song'`: which of the two is on top. `onStand()`
is the two sides showing; `ALL_SIDES` (`poem`, `song`, `ost`) is every side the
stand keeps state for. The song's pane is a third `<section>`, `#pane-song`; the
one not on top is moved off-screen (`#panes[data-lead]`), never `display: none`,
so its app can still lay out. `body[data-lead]` gives `--lead` the right colour
(Song Writer's plum `--song`, or the poem's orange) for the top switch, the mark,
the chip and Present.

- **Choosing.** The top pane's picker has a switch over the list, *A poem ·
  Rhythm Poetry | A song · Song Writer*; an empty top pane offers the other one
  under its buttons. Taking one puts it on top (`loadInto` → `setLead`, which
  clears the other). A pasted Song Writer link (`#song=` with a `score`, or 1.0's
  `content`) goes on top from any picker or a paste anywhere.
- **Playing.** The conductor's top piece is `plan.main` on side `plan.side` (it
  was `plan.poem`): count-in, intro, pickup and loop work as for a poem. A
  song's timeline carries each note's pitches, so the stand hands the note back
  (`sound(voice, { holdMs, event })`), and **cues** — one per column of the part
  on its page, rests too — that the stand gives to `show(event)` as each is
  heard, muted or not, so the words light (and the page scrolls) even when the
  class sings over a muted melody.
- **The Mixer** shows a *Song Writer* column in the poem's place: Melody (or
  each part by name) and Chords, each on or off, and the volume. Its sounds are
  the ones chosen in Song Writer's Sound menu.
- **View** (the eye on its pane): Page (Pitch · Notation · Rhythm), Size, Text
  size, Lyric font, Note names, Light up (Note · Box · Both · Off), Chords,
  Section colors, Follow along — per pane, never written to Song Writer.
- **Layout.** A song answers `sizing()` with a window onto it — two rows of
  music at a nominal 1000 px wide — and `scrolls: true`. The solver then gives
  it the room the ostinato does not need (`solveSplit`, `give`), since more room
  is more of the song to it and only empty paper to the ostinato. Its width is
  never measured: a song re-flows to the width it is given, and measured in a
  thin pane it looked tall and thin, so the solver squeezed it thinner (seen on
  a portrait tablet).
- **Editing.** None: `editable` is accepted and ignored, and the pane swallows
  every press. The help says a song is changed in Song Writer.

## A lesson (2026-12-03)

An arrangement link whose payload carries `lesson: { id, title, edit }` opens as
a **lesson** (script.js *A LESSON*). The user asked for one the night before a
class: *Over the River and Through the Woods* (Song Writer) over *Starter 6/8
Beat* (Ostinato Builder), editing on, students free to change the rhythms, the
instruments and the tempo but not to choose other music, and their work sent to
the teacher from the Classroom.

- **The music stays put**: no picker (the song chips say *Your teacher chose the
  music for this lesson*), no library chip, no pasted links. Everything else is
  the student's: Edit the scores (on at the start when `edit`), instruments,
  tempo, mixer, view.
- **The student's work is kept** in their browser: the lesson is filed once as
  an ordinary arrangement `lesson_<id>` with auto-save on, and the same link
  opens it again with their changes. The teacher's version is kept beside it
  (`music_stand_lesson_sources_v1`); a link whose music has changed since starts
  the student over from the new version. The Librarian never publishes
  `lesson_` records.
- **The Classroom's hooks** (`window.MusicStandWork`): `current()`,
  `link({ name })` — everything on the stand as an ordinary `#pair=~` link
  titled *Lesson — Name*, with an id of its own — and `startOver()` for
  Clear All.
- **The Inbox's view** (`?embed=preview`, `window.MusicStandPreview`):
  `openLink(url)` shows and plays a sent arrangement. index.html swaps the page's
  storage for a read-through layer before any script runs, so nothing is filed
  in the teacher's own stand. Esc goes back (`parent.ClassroomViewer.back()`).
  The Classroom's `student.js` and `inbox.js` list it in `VIEW_APPS` and treat
  `#pair=` links as viewable.

The first lesson link was built by hand (a script packing the two Teacher
Library files); since 2026-12-06 the stand makes them itself — see below.

## Set up for students (2026-12-06)

**Library → Set up for students**, beside Share & backup — where Ostinato
Builder and Rhythm Poetry keep the sheet of that name (script.js *SET UP FOR
STUDENTS*). The user had made a second arrangement for a linked Classroom
assignment (*Jingle Bells* over *Starter 4/4 Beat*) with Share & backup, found
nothing to lock it with, and students could swap the music for something in
another time signature.

The sheet makes the lesson link for what is on the stand, with `lesson.rules`:

| | |
|---|---|
| `tempo: { min, max, locked }` | Any · Between · Locked. Held in `setBpm()`; a locked tempo reads as plain text (`body.tempo-locked`) |
| `ost: { rhythms, instruments, addBars, removeBars, maxMeasures, maxTracks }` | handed to the ostinato pane as an Ostinato Builder task (`bridge.setTask`, below), so the app's own lesson locks answer in the pane and in the stand's instrument picker |
| `poem: { edit }` | off: the poem's pane is never opened to the pointer |

- **What always stays** is said, not switched: the music (no picker, as any
  lesson) and with it the time signature — a pane has no control for the
  meter, so a lesson on the stand cannot leave it. A song is never edited on
  the stand.
- **A side with nothing left to change is not opened** (`sideEditable`), and
  when no side is, the Edit switch goes (`body.lesson-read`) — a forbidden
  control is removed, not disabled.
- **A lesson without rules** (the hand-made first ones) is exactly as before:
  everything on the scores is the student's.
- **The setup is remembered per arrangement** (`music_stand_lesson_setups_v1`)
  and keeps the lesson's id, so a link made again after a change of mind is
  the same lesson on a student's computer and their work is still there. Only
  different music on the stand makes a new id. Changing the rules alone never
  restarts a student (the lesson's key is its music, tempo, sound and view).
- **Try it as a student** opens the link in a new tab, with `&try=1` after it.
  There `index.html` swaps what the stand stores (`music_stand_…`) for a place in
  that tab alone (`MUSIC_STAND_TRY`), so nothing reaches the teacher's library and
  a reload still has the work. Lessons opened in a browser are listed apart in the Library (*Lessons opened on this computer*).
- **A reload is still the lesson**: the open lesson is kept for the tab
  (sessionStorage `music_stand_open_lessons_v1`, by lesson id — a Classroom
  chain holds two stands in one tab) and the address reads `#in-lesson=<id>`.
  The plain address is the plain stand.
- **An ostinato pane too old to know `setTask`** (a cached copy of the app)
  stays shut when the rules narrow anything, rather than wide open.

## Arrangements — the stand's library

*(An arrangement was called a **pairing** until 2026-09-23. The code, the
storage key `music_stand_pairings_v1`, the `pair_…` ids, the `?pair=` link and
the published kind `pairing` all keep that name — renaming stored data would
strand what is already saved and published — so only the words on screen
changed.)*

An arrangement is a poem and an ostinato kept together, with the tempo, intro and
sound that suit them. The stand keeps them the way every Eagle View Music app
keeps what it saves (`EVM Library/README.md`), and behaves the way a song does
in Rhythm Poetry and Ostinato Builder:

- **The sandbox** is scratch work: whatever is on the stand when no arrangement is
  open. It keeps itself between visits, is never listed as an arrangement, and
  **Clear** (top bar, or its row) empties it. Save as… is how it becomes an
  arrangement. **New arrangement** with the name left blank saves nothing: it
  empties the sandbox without asking and opens it, as the apps' New does.
- **Rename** opens the naming window; **×** asks *Delete "…"?* first, the
  same question the apps ask (it used to be two taps).
- **A saved arrangement opens with auto-save off.** Changes on the stand are not
  kept until the switch is turned on, which first asks whether to save them —
  the apps' own question in the apps' own words. With it off, the arrangement's row
  offers **Reopen** (the saved version, losing the changes). New and Save as…
  start with it on.
- **A shared arrangement** — one that came in a link — is **read-only**: the switch
  reads **Save my copy**, and the copy is yours (`derivedFrom` the shared one).
  It keeps the name it was sent with (no Rename).
- **Links carry the arrangement in the hash** (`#pair=`, since 2026-09-28; the apps'
  song links are `#song=` too). The part after `#` never reaches the server, so a
  big arrangement cannot make the address too long for GitHub Pages (~8 KB, "URI
  too long"). `?pair=` / `?song=` links made before still open.
  Since 2026-11-05 links are short (`#pair=~…` here, `#song=~…` in Rhythm Poetry and
  Ostinato Builder: the JSON deflated, in base64url after the `~`); all of them open
  here, and so do the long ones made before.
- **Links never pile up.** A `#pair=` link is filed before it is opened
  (`EVMLibrary.file`): the same link again finds the arrangement already here; a
  newer version of it (same id, later `updatedAt`) replaces the old one; a link
  from before ids travelled is matched by what it holds. This is what makes a
  arrangement link safe to put on a Google Site, where the page reopens it on every
  visit. The id travels only when the link holds exactly what is saved
  (`EVMLibrary.shareHeader`). A link made in the sandbox says so and lands in
  the other person's sandbox, as the apps' sandbox links do.
- **Share & backup** — send by link; download a backup (an EVM bundle, one
  envelope per arrangement, each saying whether it was shared, and the open one
  as it is on the screen); restore from one
  (the same filing rule, so nothing is added twice); and Start over, which
  deletes every arrangement and clears the sandbox and touches neither app.

### Nothing of yours gets lost (2027-01-01)

Round 4 of `_Design Docs/RP and OB Fix Plan.md`, with the other two apps' rules
and words. Each has its comment in `script.js`; `_Design Docs/Music Stand Bug
Scan/tests/fix-tests-saving.mjs` checks them all.

- **What counts as a change** (`savedPrint`, `hasNewMusic`): the pieces and the
  settings, against a note of what was opened or saved. A piece its app has
  tidied, or a linked one changed in its app, moves the note along (`loadInto`).
  Views are saved but are not a change. **Never touch `pairingKey` for this**:
  links and files already out there are matched by it.
- **Leaving asks** (`okToLeave`) at every way out; choosing another piece asks when
  the one it replaces is nowhere else (`okToSwap`). A lesson does not ask: what was
  on the stand waits in the session.
- **The last session** (`music_stand_session_v1`, v 3) is written only when
  something was done, never by a lesson, and never over another page's unsaved
  changes (`unsaved`, `page`, `screen`). A page whose changes find no place there
  asks before it closes. A tab's own copy is in sessionStorage
  (`music_stand_tab_v1`) for a reload, and only a reload keeps Auto-save on.
- **Two tabs**: `noteBase` / `changedElsewhere` / `catchUp(by)` / `keepBoth`, and
  `putBack` for two saves at the same moment. **Call `noteBase` wherever an
  arrangement is put on the stand without `openPairingRecord`.** Restore and the
  shelf go through `catchUp` too.
- **No room**: `keep(lib, ids, hold)` → `true`, `'held'` or `false`. Whoever calls it
  says which. Links, lessons and the sandbox are held for the tab
  (`music_stand_held_v1`); the person's own arrangements are stored or refused.
  `notice()` is the red message that stays, `toast()` the short one.
- **A lesson changed in two tabs**: the second is filed as `lesson_<id>_<time>` with
  `lessonOf`; the link opens the one changed last. `sentAs` is the fingerprint of
  what the teacher sent.
- **The lettering** never holds up the page (`media="print"` in `index.html`).

### The record

`music_stand_pairings_v1` is an id map. The sandbox is kept in it under the
reserved id `sandbox` (like the apps' sandboxes: in the map, never an item).

```json
{
  "id": "pair_1790214827585_3x6s",
  "title": "Hickory Dickory Dock + Three layers",
  "isCustom": true,
  "createdAt": 1790214827585,
  "updatedAt": 1790214835480,
  "received": true, "receivedAt": 1790214900000,      // shared with you
  "derivedFrom": "pair_…",                            // Save as… / Save my copy
  "book": "Winter Songs",                             // taken out from the shelf
  "filedAs": "f1x2y3…",                               // see below
  "songs": {
    "poem": { "src": "library", "id": "hickory-dickory-dock", "title": "…", "data": { …Rhythm Poetry's share record… } },
    "ost":  { "src": "data", "id": null, "title": "…", "data": { …Ostinato Builder's share record… },
              "edited": true, "origin": { "src": "library", "id": "…" } },
    "song": null                                       // or, in the poem's place, a Song Writer song
  },
  "settings": { "bpm": 92, "countIn": false, "leadIn": 1, "loop": true,
                "wordsSound": "tone", "wordsStrength": 1,
                "mute": {…}, "voiceMute": {…}, "vol": {…} }
}
```

- A song with `src: "library"` is live — opened by id from its app's library,
  with `data` as the copy to fall back on. `src: "data"` is the stand's own copy.
  Links, and anything published, carry copies only.
- **The content key** (what "the same arrangement" means) is both songs' `data`
  (ids and dates left out) and the settings. Blank = nothing on either side,
  which is never filed. A `song` counts only when there is one, so the key of
  every arrangement made before songs could be on the stand is unchanged.
- An arrangement holds a poem or a song on top, never both; one with a song
  opens with the song on top (`leadOf`). A share link carries `song` beside
  `poem` and `ost`.
- `updatedAt` moves only when that key or the title changes (`EVMLibrary.stamp`).
- Opening an arrangement lets the apps tidy the copies inside it; the stored copy
  takes the tidied form without being called a change. An arrangement that arrived
  by link or file keeps `filedAs`, the fingerprint of what it arrived as, so
  that an id-less link is still recognised after its copy has been tidied.
- Records from before arrangements were items (`title`, `savedAt`, `songs`,
  `settings`) are given an id, dates (from `savedAt`, never "now") and
  `isCustom` once, when the stand first opens.

## The Teacher Library

**Everything the teacher's stand shows goes with it.** Each song in an
arrangement carries its own **Layout Settings** — the build rules, EASY's
rhythm choices among them (`layout: { layout }`, from the bridge's
`snapshot()`) — and the arrangement carries its **views**: dots or EASY, text
size, lyric font, bar numbers, for each pane (`views`, the stand's own). In a
pane, each app shows a piece with the piece's own Layout Settings rather than
the browser's stored ones (`embeddedPieceLayout()` in both apps, in memory
only), so a student's stand looks exactly like the teacher's even though the
student's own Rhythm Poetry has other EASY choices. The views are carried but,
like the apps' dots button, not counted as a change (`pairingKey` leaves them
out). *The trap this fixed:* before, both apps skipped a piece's own settings
inside the stand, so the teacher's pane showed the teacher's current app
settings — which happened to be right — and nothing of them was kept or
published.

Arrangements go out to students the way songs do: the teacher publishes them from
the **Librarian**, into a **book**, and students take the book off the shelf.

**One file is everything.** An arrangement links to songs in the teacher's own
Rhythm Poetry and Ostinato Builder, which no student has, so what is published
carries both songs **whole** (a song from Song Writer 3.5's library the same
way as a poem). When the Librarian publishes an arrangement it freezes
each linked song into a copy from the app's library as it is at that moment
(the version the stand itself would open), falling back to the copy the stand
kept if the song has gone. The envelope is `{ app: 'music-stand', kind:
'arrangement', data: { songs: { poem, ost }, settings } }`, every song `{ src:
'data', title, data }`. A student needs nothing else — nothing is looked up in
their own apps.

**It never goes out of date quietly.** In the Librarian an arrangement is as new as
the newest of itself and its two songs, so editing the poem or the ostinato
after publishing shows the arrangement as *Changed since you published*. Publishing
it again sends the new copies; the student's stand replaces its shared copy at
the next visit.

**Its songs can go out too, but need not.** An arrangement row in the Librarian
offers *Tick its songs too*, for when students should also open the poem and
the ostinato in their own apps. It puts them in the same book.

**On the student's stand** the shelf is the same one every app has
(`lib/evm-shelf.js`, adapter in `connectShelf()`, `words: 'pairings'`):
**Library → Teacher Library**. The books out are one list for the whole site,
so a book taken out in Rhythm Poetry is out here too. An arrangement from a book is
Shared (read-only, *Save my copy*), listed under its book with **Put back**,
replaced when the teacher publishes a newer version, and gone when its book is
put back or its file is deleted — a *Save my copy* of it stays.

The teacher's own arrangements are never touched by the shelf (it skips a record
with the same id that is not shared), so the teacher sees the book on the shelf
without it filing a second copy of their own work.

## Layout

A score has a shape, and the room has a shape, and they are usually not the
same shape. A band of eight instruments over one bar is a tall, narrow thing; a
poem is a long, thin one; a screen is neither. Give a tall score a wide, short
band and most of the band stays empty however the line between the panes is
moved — which is why this is not a question about the split.

So a score is not asked how big it is. It is asked **what shapes it can be**
(`sizing().layouts`, one entry per number of bars to a line), and the stand
chooses. Ostinato Builder answers with its **Lines** layout — so many bars
across, then the same instruments again underneath, like a printed score;
Rhythm Poetry with its bars to a line. Three things are then chosen together,
because each one changes what the others are worth:

| | |
| --- | --- |
| layout (called *arrange* in the code) | one above the other, or side by side |
| shape | how many bars to a line, for each score |
| split | where the line between the panes goes |

Every combination is tried and scored by **the size of the smaller of the two
scores** — the one that decides whether the back of the room can read this. It
is all worked out from the box the panes share rather than measured off the
frames, so an arrangement can be judged without first being committed to and
undone.

**Automatic** (the default for both the arrangement and the sizes) hands all
three to the stand. It starts from the screen's own shape — **side by side on a
computer or any screen wider than it is tall, one above the other on a screen
held upright** — and moves off it only when the other arrangement draws the two
scores clearly (more than 2%) larger; a near tie keeps what is on screen. Turning
a tablet round starts it again from the new shape. (Keeping what is on screen
matters: a score's natural size shifts a little with the box it was last fitted
into, so each arrangement can look slightly better measured from the other, and
a fixed "ties go to side by side" rule flipped a portrait tablet back and forth.) Choosing an arrangement yourself, naming a number of bars
in a View menu, or dragging the line takes that one back; the rest stay
automatic. Double-click the line to give the split back.

What this is worth, measured on a 1024×768 screen with a two-bar ostinato and
a two-bar poem: the two scores went from painting **31%** of the screen to
**45%**, and on a tablet at 768×1024 to **62%**, with each pane 85–87% full.
Side by side, where the ostinato's pane is tall and narrow, the stand asks for
one bar to a line and the ostinato fills **83%** of its pane instead of about
a third.

Nothing in the solver knows what a poem or an ostinato is. An app publishes a
menu of shapes and is handed a box, and that is the whole of the contract —
which is what has to hold when a third app arrives.

### A narrow screen

Below 640px the stand stops being a split view and becomes a page: each score
is drawn as large as the **width** allows, is given exactly the height that
takes, and the two of them scroll. Reading a stand on a phone means scrolling;
reading two postage stamps does not mean anything. The shape is chosen on the
same principle, against one dimension — the widest line that still comes out
big enough to read, which on a phone usually means one bar to a line.

Full screen is the opposite promise: **nothing scrolls**. Both scores fit, and
present mode simply gives the solver the whole screen to work with.

## Editing

**Edit the scores**, the switch in the View popover, hands both scores back to the pointer. What you
can reach is the score's own controls: the beat divisions, the joins, the
repeat marks, a word you tap and retype, and a **+** and **×** on the
closing bar line for adding and removing bars. In the ostinato the
instruments themselves open up too: **Add** under the last picture, and,
while the pointer is on a picture, an **×** on its corner and up/down
arrows on its left edge. The apps' own chrome stays
away — the tempo, the sounds and the mutes belong to the Music Stand now,
and Auto-save, the library and sharing mean nothing in a pane.

**Nothing you do here reaches the apps.** Each app, opened in a frame,
has its `localStorage` swapped for a layer that reads the real thing and
keeps every write in memory, so the poem in Rhythm Poetry and the
ostinato in Ostinato Builder cannot be touched from here — not by
editing, and not by anything else. That is what makes this safe to
offer: the score on the stand is yours to pull about.

What it does change is the arrangement. A score edited here stops being the
library's copy and becomes this stand's own: the heading says **Edited
here**, and the arrangement keeps it, changes and all — at once in the sandbox or
with auto-save on, or with Save as…. Where the score
came from a library, the chip is also the way back — press it twice to
throw the changes away and open the saved version again.

Editing stops the music, because the plan the conductor is reading from
was built from the old score. Present mode turns editing off: showing
and working are two different jobs, and the way out of editing is in the
bar present mode hides.

## Sound

The stand owns the one AudioContext, and both panes play into it — that is in
**Timing**. Three things sit on top of it.

**Starting.** Play does not start the instant it is pressed: the context is
resumed and waited for, and a speaker that has gone to sleep is woken, before
beat one is placed on the clock (`EVMCountIn.prime`, in `lib/evm-count-in.js` —
the same start as both apps). With **Count-in** on, the count is one bar of the
lead piece (two of a bar of two), the card that counts it on screen is the one
both apps show, and it is gone as the first note sounds.

**The stand has its own copy of the instrument library.** `lib/instruments/`
holds the shared percussion engine, the same one Ostinato Builder plays and
Rhythm Poetry now sounds its rhythm on. It is not a second way of playing the
music — a pane plays its own score — it is for the stand's own sounds, starting
with hearing an instrument in the picker before you take it. The apps that join
this stand later bring pitched instruments with them, and they go here, which is
why the code asks the library what it holds rather than naming anything.

**The mixer can change an ostinato's instruments.** Tap the picture beside a
line — in the mixer, or on the track head in the pane, with or without Edit on —
and the stand's picker opens, showing what the app offers, narrowed the way the app would narrow it (a lesson can
lock the instruments, and then no picker opens at all). Tapping one plays it and
takes it. It is an edit like any other made in a pane: the ostinato on the stand
becomes its own copy, marked **Edited here**, and the one in the library is not
touched. A picture pressed in the pane reaches the stand through
`onInstrumentPick(voice)`; the pane's swallow guard lets `.instrument-btn:not(.fixed)`
through for it, the same way it lets the mute badge through.

**EASY mode in the panes.** Each pane's View menu has *Above the beats: None /
Dots / EASY* — the same three states each app's dots button cycles through. It is
two view keys, `showDots` and `easyMode`, both in each app's `VIEW_KEYS`, kept per
pane and never written to the app's prefs. The EASY circles show the lit rhythm
at all times and only take a tap while Edit is on; a tap writes ordinary
rhythm data and comes back through `onEdit` like any other edit. The circles
come from the app's own Layout Settings (`layout.easy`), read from its storage.

**What lights while it plays.** Both panes' View menus have *While it plays:
Light up the beat boxes / Light up the notes* — two view keys, `lightBeats` and
`lightNotes`, the same two switches in each app's own View and drawn the same
way in both (the sounding colour's wash, a ring round the edge). They are
independent, kept per pane, and never written to the app's prefs. The stand
starts the poem with the notes lit and the ostinato with both.

**Mutes are the stand's, not the piece's.** The button in the mixer and the badge
on the instrument in the pane are one switch seen twice, and each moves the other
(`setVoiceMuted` / `onVoiceMute`). Neither changes the song: an ostinato arrives
with its own mutes, the stand starts its mixer from them, and from then on the
mixer is the answer. So muting in a pane never marks a piece edited, and the
badges work whether or not editing is on. Both sides keep a mute by voice
number, so when an edit adds, removes or reorders the ostinato's instruments
the pane moves each mute along with its instrument (`reorderHostMutes`) and
`paneEdited` takes the pane's answer back from `info()` — otherwise a mute
would stay on the number and silence whichever instrument slid into it.

**Strength** (Mixer, under Rhythm Poetry) is how full the poem's voice is — ×1, ×2 or
×3. A tone gains the octave above it and then the one above that; a drum gains
another instrument (tom and shaker, then the snare, then the claves). It is
Rhythm Poetry's own switch, reached from here and sent with each note, because
the complaint it answers is one only a stand can hear: on its own the poem is
fine, and under an ostinato it is thin. Rhythm Poetry has the same control in its
own **Sound** popover, where it is remembered between visits.

## The bridge — `window.MusicStandBridge`, version 1

Both apps expose the same object when embedded. A third app joins by exposing
it too and adding an entry to `APPS`.

| member | what it does |
| --- | --- |
| `app`, `version` | `'rhythm-poetry'` / `'ostinato-builder'` / `'song-writer'`, `1` |
| `libraryKey` | the `localStorage` key of the app's library (for live updates) |
| `listSongs()` | `[{ id, title, kind, meter, bpm, measures?, isCustom, createdAt, updatedAt, received, book, preview, sandbox? }]` — the live library, then any sandbox, flagged `sandbox: true` (a sandbox is not a library song: it is not among the app's own lists, so it is offered separately). `received` and `book` let the picker group songs the way the app does: shared with you, and the Teacher Library book a song came in |
| `openLibrarySong(id)` | open a library song; returns `info()` or `null` |
| `loadSong(record)` | open a song record (a share-link payload, or a copy the stand kept); a `layout` in it is applied, in memory, as the piece's own; returns `info()` or `null` |
| `snapshot()` | the open song as a record, the same shape the app shares, plus `layout: { layout }` — the build rules it is shown with (EASY's rhythm choices among them), not the dots/EASY switch |
| `info()` | `{ title, kind, meter, bpm, beatsPerMeasure, beatTicks, pickupBeats, totalBeats, voices:[{ id, label, image?, muted? }] }`. Ostinato Builder adds `sections`: `null` for one section, else `{ count, bars:[…], mode: 'loop'\|'continuous'\|'arranged', order:[[section, times]…], end: 'repeat'\|'stop', current }` — `totalBeats` is then the section on screen's |
| `timeline(opts?)` | `{ beatTicks, totalBeats, notes:[{ tick, voice, holdTicks?, gapTicks?, tone?, cue? }], passes? }` — a note is handed back to `sound()` as `opts.event` (Song Writer's carry their pitches); a note with `cue: true` is not a sound but a moment to show, given to `show()` (Song Writer: each column of its page). It is one pass, every voice, muted ones included. Ostinato Builder's pass is the piece **once through, as it is set to play**: Continuous is every section in turn from the first, Arranged is its order, Looped is the section on screen. `passes:[{ section, beat, beats }]` says which section each stretch is. `opts`: `{ section: k }` for one section alone, `{ play: 'loop'\|'continuous'\|'arranged' }` for another way through |
| `attachAudio(ctx, out)` | use this context and send sound to `out` instead of the speakers |
| `sound(voice, opts)` | sound one voice **now** (by `ctx.currentTime`). Poem: `{ holdMs, style: 'tone'\|'drum', strength: 1\|2\|3 }`; ostinato: `{ gapMs }`; song: `{ holdMs, event }` |
| `show(event)` | song only, optional: a timeline cue has been heard — light it and follow it. Called whether or not the voice or the pane is muted |
| `onView(patch)` | song only: set by the Music Stand; the frame calls it after a tab over the song is pressed (Song Writer's own Chords / Part switches, `#part-strip` — the one thing its pane answers; they change what is shown, never the song). `patch` is the view as it now stands (`{ showLane }`): the stand writes it into its own view for the pane, takes `info()` again, shares the room out again, and — playing — reads the song's `timeline()` again on the next beat. Not an edit |
| `onNeedAudio` | song only: set by the Music Stand; the frame calls it if its sound engine wakes before the stand has attached (the stand makes its context and attaches) |
| `setVoiceMuted(voice, muted)` | ostinato only: show that voice muted in the pane. The mute is the Music Stand's, not the piece's — the song is not changed |
| `onInstrumentPick` | ostinato only: set by the Music Stand; the frame calls it with the voice when an instrument picture in the pane is pressed |
| `onVoiceMute` | ostinato only: set by the Music Stand; the frame calls it when a mute badge in the pane is pressed. Not an edit |
| `instruments(voice)` | ostinato only: `{ editable, current, items:[{ id, label, alt, image }] }` — what this piece may be played on, lesson policy included |
| `setTask(policy)` | ostinato only: a stand lesson's locks, as the two halves of an Ostinato Builder policy that mean anything in a pane — `{ task: { rhythmLocked, instrumentsLocked }, structure: { canAdd, canRemove, maxMeasures, maxTracks } }`. In memory, in the frame only; `null` hands everything back. Returns `{ rhythms, instruments }` |
| `setInstrument(voice, id)` | ostinato only: change one line's instrument; returns `info()` or `null`. **This is an edit**, and the Music Stand asked for it, so `onEdit` does not fire — the caller reports it |
| `highlight(beat, section?)` | light a beat (and follow it on the page); `-1` clears. Ostinato Builder: with `section`, the beat is that section's, and the pane brings it on screen first |
| `setSection(k)` | Ostinato Builder: show section `k` (not an edit); returns `info()` or `null` |
| `stop()` | clear the lights and settle the page |
| `getView()` / `setView(patch)` | how the score is shown (see `VIEW_KEYS` in each app). Rhythm Poetry's include `textPct` (words 60–250 %) and `lyricFont` (`rounded`, `reader`, `clear`, `story`); the Music Stand's own View menu for the poem sets both, per pane, without touching the app's settings |
| `sizing()` | `{ w, h, padW, padH, maxScale, mode: 'page'\|'fit'\|'fixed', fixedScale, layouts?, scrolls? }`. `scrolls`: the score follows along in its pane (a song), so room the other score does not need goes to it. `layouts` is `[{ n, w, h }]` — every shape this score could be drawn in, one per number of bars to a line. It is a list of what the score *could* look like, not of what it currently does, so it must not empty out once the stand has chosen from it |
| `refit()` | re-fit to the frame. The stand calls this straight after it changes a pane's size rather than waiting for the frame to notice, because the next answer is worked out from what the frames report |
| `editable` | `false`: all input is swallowed, save for the mute badges. Set it to `true` and the score answers the pointer — see **Editing** below. Song Writer accepts it and stays view-only |
| `onHostKey` | set by the Music Stand; the frame passes keys up so Space works everywhere |
| `onEdit` | set by the Music Stand; the frame calls it when the score has come out different. Take `snapshot()` and `info()` again on hearing it |

### An ostinato in sections

The stand plays whatever pass `timeline()` hands it, so Continuous and Arranged
need little more: the whole ostinato goes round under the poem, and the pane
turns to each section as it is heard (`highlight(beat, section)`). Unlike a
one-section ostinato it does **not** start again at each of the poem's
downbeats — an order longer than the poem would never get past its first
sections — but runs on from the poem's first downbeat (`runsOn` in the plan). The intro (Mixer → Intro) is the
**first section** that many times, not the whole piece. A **Looped** ostinato is
one section going round, so the stand shows its sections as buttons — in the
ostinato's heading, and on the transport in present mode — and on the keys 1–4:
stopped, a tap shows that section (`setSection`); playing, the one chosen takes
over the next time the ostinato is back at its top (`ostFrom` in the conductor).
A change of section redraws the pane as it is heard, so the opening of the new
one is handed over `SECTION_LEAD` (0.75 s) ahead rather than `LOOKAHEAD`.

## What embedded mode changes in the apps

Each app's `script.js` starts with an **EMBEDDED IN THE MUSIC STAND** block and has a
**THE MUSIC STAND BRIDGE** section; each `style.css` ends with an `EMBEDDED IN THE MUSIC STAND`
block. Outside the Music Stand none of it runs. Inside it:

- `localStorage` is replaced by a layer that reads the real storage and keeps
  every write in memory — nothing the Music Stand does can change an app's library,
  its open song or its settings.
- The body gets `embedded present-mode`: the score and nothing else.
- Lesson and share links in the frame's own address are ignored.
- All clicks and taps are swallowed (scrolling still works); keys go to the Music Stand.
  One exception: Ostinato Builder's **mute badges**, which answer whether or not
  the score is being edited. Muting is the mixer's job, and the mixer is always
  live — see **Sound** below.
- Rhythm Poetry gains a `'page'` size (fit both ways) and chooses its own bars
  per line for the pane; Ostinato Builder shrinks past its usual 55% floor
  rather than scrolling, and centres its grid.
- Ostinato Builder's pane defaults to the **Lines** layout with the number of
  bars left to the stand. A pane that turns its own pages under a stand that
  is already turning them is one page too many, so in a pane the whole
  ostinato is on show. A session saved with the old default (Pages, four to a
  page) is moved on to it; a number anyone actually chose is left alone.
- Everything an app added for editing stays out of the pane until the Music
  Stand asks for it. Present mode hides the beat- and bar-line simile marks,
  the join and division buttons, the bar-line +/× and the top bar (which is
  where the Auto-save switch lives), so a new editing control must be added to
  that list or it will show up, and answer a hover, in the Music Stand.
- `bridge.editable = true` puts `editing` on the body as well. Each stylesheet
  then lets present mode's hiding back off again, control by control — which is
  where the answer to "what may be edited in a pane" is actually written.
  Ostinato Builder's Add row, × and order arrows come back with it (the Add
  row is `display`-toggled, since it takes height; the other two are
  `visibility`). Left hidden on purpose: Rhythm Poetry's line handles
  (the Music Stand chooses the bars per line itself, and would overrule a
  handle at the next re-fit). Ostinato Builder's instrument pictures answer
  whether or not the pane is editing, and open the stand's picker, not the
  app's.
- Every edit in both apps ends in `render()`, so that is where the frame tells
  the Music Stand. It only speaks when the pane has been touched since it last
  spoke *and* the piece has actually come out different — `render()` is also
  the end of a re-fit and of a change of view, and Rhythm Poetry's pads the
  poem out to whole bars as it draws.
- When the poem's lyric font changes, the words are measured again once the
  face has arrived and the Music Stand works out the split again after that; a face
  measured in its fallback would leave the bars the wrong width.

Three changes also apply outside the Music Stand. Two do not change behaviour
there: Rhythm Poetry's brush and tone voices now read the clock once like every
other voice, and Ostinato Builder's `buildTimeline()` reads each track through a
new `trackOnsets()`, which the bridge shares. The third does: Ostinato Builder
has gained the **+** and **×** on its closing bar line, in the app itself as
well as in a pane, because Rhythm Poetry has had them all along and the length
of a piece should be changeable where the music is and not only in the toolbar.
They are drawn once, on the top line, since the length belongs to the piece
rather than to one instrument; the toolbar's stepper still says the same thing
in words.

## Not built yet

- Sharing the room between more than two scores. The solver tries every
  combination, which is fine for two apps and a handful of shapes each and
  will not be for five; when a third arrives it wants a proper packing rather
  than a wider net.
- Editing the time signature or adding and removing tracks in a pane. Those
  are the pieces of the apps the Music Stand deliberately keeps for itself or
  leaves to the app proper. (The instruments are no longer among them.)
- Pitched instruments in the stand's library. The engine there is the
  percussion one; the apps that bring pitched voices have not arrived yet.
- Starting from a chosen bar; a pause that resumes where it left off.
- Other apps. The protocol above is the whole of what one needs to provide
  (Song Writer joined with it, 2026-12-02, plus `show` and the cues).
- Editing a song in its pane, and a poem and a song on the stand together
  (both asked about and left out by the user, 2026-12-02).
