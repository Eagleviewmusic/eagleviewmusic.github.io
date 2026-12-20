/* Topic: Orchestra Instruments · K–2 — the instrument families, how each instrument is played, big and
   small, high and low, loud and quiet, all with pictures.
   Written 2026-12-19 by hand (Claude Code) for Kindergarten–2nd grade, in the Picture Pages format (K–2).
   21 activities: every Picture Pages style (p1–p21), none of the standard ones. 2026-12-20: + p21 (trace the
   music symbols), the words Music · Piano · Note · Rest · Guitar in p10, tiptoe/stomp and gentle/crazy in p17.

   This is the REFERENCE topic for Picture Pages: every other K–2 topic's content is checked against these
   shapes (WS.YOUNG_REF in styles/young.js), the way the standard styles are checked against Ballet, and
   Step 1 shows these activities to Claude as the example to follow. Keep every style in it.

   Content only: each key in "data" is a style id (styles/young.js draws it). Pictures are named by the
   ids in lib/kpics.js (all drawn in tools/pictures.html). */
WS.topic({
  "id": "orchestra-k2",
  "name": "Orchestra Instruments · K–2",
  "icon": "🎺",
  "title": "Instruments of the Orchestra",
  "about": "Picture Pages: the four instrument families, how each instrument is played, big and small, high and low, loud and quiet",
  "grade": "Kindergarten–2nd grade (ages 5–8)",
  "format": "young",
  "made": "2026-12-19",
  "ideas": [
    "Make it about Peter and the Wolf",
    "Use only the brass family"
  ],
  "brief": {
    "summary": "Young students meet the orchestra through pictures. They learn the four instrument families (strings, woodwinds, brass, percussion), that the conductor leads, how each family is played (bow or pluck the strings, blow into woodwinds, buzz the lips into brass, hit percussion), that bigger instruments usually sound lower, and they listen for high and low, loud and quiet, fast and slow. Listening uses short, famous pieces that show off one instrument.",
    "facts": [
      "An orchestra is a big group of people playing instruments together.",
      "The conductor leads the orchestra.",
      "The conductor uses a thin stick called a baton.",
      "The four instrument families are strings, woodwinds, brass and percussion.",
      "The violin, viola, cello and double bass are strings.",
      "The harp is a string instrument too. You pluck it.",
      "You play the violin with a bow.",
      "The violin is the smallest string instrument.",
      "The double bass is the biggest string instrument.",
      "Big instruments make low sounds. Small instruments make high sounds.",
      "The flute, clarinet, oboe and bassoon are woodwinds.",
      "You blow to play a woodwind.",
      "The trumpet, French horn, trombone and tuba are brass.",
      "Brass players buzz their lips.",
      "The tuba is the biggest brass instrument and plays low.",
      "The trombone has a slide that moves in and out.",
      "Drums, cymbals, the triangle and the xylophone are percussion.",
      "You hit, shake or scrape percussion instruments.",
      "The timpani are big drums played with mallets.",
      "In Peter and the Wolf, the bird is the flute.",
      "In Peter and the Wolf, the duck is the oboe.",
      "In Peter and the Wolf, the cat is the clarinet.",
      "In Peter and the Wolf, the wolf is played by French horns.",
      "In The Swan, a cello plays the tune.",
      "In The Elephant, a double bass plays the tune."
    ],
    "careful": [
      "The flute is a woodwind even though it is made of metal.",
      "The harp is in the string family, but it is plucked, not bowed.",
      "In Peter and the Wolf the duck is the oboe and the cat is the clarinet, not the other way around.",
      "The Elephant in Carnival of the Animals is the double bass, not the tuba.",
      "The word cello starts with the letter c but sounds like ch: do not use it for first-sound questions."
    ],
    "words": [
      { "w": "orchestra", "m": "a big group playing instruments together" },
      { "w": "conductor", "m": "the leader of the orchestra" },
      { "w": "family", "m": "a group of instruments played the same way" },
      { "w": "strings", "m": "instruments you bow or pluck" },
      { "w": "woodwinds", "m": "instruments you blow into" },
      { "w": "brass", "m": "shiny instruments you buzz your lips into" },
      { "w": "percussion", "m": "instruments you hit or shake" },
      { "w": "bow", "m": "the stick with hair that rubs the strings" },
      { "w": "high", "m": "a sound like a bird" },
      { "w": "low", "m": "a sound like an elephant" },
      { "w": "loud", "m": "a big sound" },
      { "w": "quiet", "m": "a soft sound" }
    ],
    "people": [
      { "name": "the conductor", "who": "leads the orchestra with a baton" }
    ],
    "pieces": [
      { "title": "The Swan (from Carnival of the Animals)", "by": "Camille Saint-Saëns", "note": "A slow, smooth cello tune." },
      { "title": "The Elephant (from Carnival of the Animals)", "by": "Camille Saint-Saëns", "note": "A heavy, low double bass tune." },
      { "title": "Peter and the Wolf", "by": "Sergei Prokofiev", "note": "Bird flute, duck oboe, cat clarinet, grandfather bassoon, wolf French horns, Peter strings." },
      { "title": "Boléro", "by": "Maurice Ravel", "note": "It starts with a soft snare drum playing the same rhythm over and over." },
      { "title": "Flight of the Bumblebee", "by": "Nikolai Rimsky-Korsakov", "note": "Very fast notes, like a buzzing bee." },
      { "title": "Trumpet Voluntary (The Prince of Denmark's March)", "by": "Jeremiah Clarke", "note": "A bright trumpet tune." }
    ],
    "music": "High and low, loud and quiet, fast and slow; a steady beat; quarter notes and half notes in simple patterns.",
    "passage": { "kid": "", "paras": [] }
  },
  "data": {
    "p1": {
      "kid": "Circle the Instrument",
      "dir": "Listen to each question. Circle the right picture.",
      "names": true,
      "questions": [
        { "q": "Which one is a drum?", "pics": ["trumpet", "snare", "flute"], "answer": 1 },
        { "q": "Which one do you play with a bow?", "pics": ["violin", "tuba", "triangle"], "answer": 0 },
        { "q": "Which one do you blow into?", "pics": ["cymbals", "harp", "flute"], "answer": 2 },
        { "q": "Which one is in the brass family?", "pics": ["clarinet", "trombone", "xylophone"], "answer": 1 },
        { "q": "Who leads the orchestra?", "pics": ["harp", "conductor", "timpani"], "answer": 1 },
        { "q": "What do you hit a drum with?", "pics": ["bow", "baton", "sticks"], "answer": 2 }
      ]
    },
    "p2": {
      "kid": "Yes or No?",
      "dir": "Listen to each sentence. Circle thumbs up for yes or thumbs down for no.",
      "items": [
        { "pic": "violin", "s": "I am played with a bow.", "answer": true },
        { "pic": "trumpet", "s": "I am a drum.", "answer": false },
        { "pic": "flute", "s": "You blow to play me.", "answer": true },
        { "pic": "tuba", "s": "I am very, very small.", "answer": false },
        { "pic": "timpani", "s": "You hit me with mallets.", "answer": true },
        { "pic": "harp", "s": "I am in the brass family.", "answer": false }
      ]
    },
    "p3": {
      "kid": "Which One Doesn't Belong?",
      "dir": "Three go together. Cross out the one that does not belong.",
      "rows": [
        { "pics": ["violin", "cello", "trumpet", "bass"], "odd": 2, "why": "The trumpet is brass. The others are strings." },
        { "pics": ["snare", "bassdrum", "timpani", "flute"], "odd": 3, "why": "The flute is a woodwind. The others are drums." },
        { "pics": ["trombone", "harp", "tuba", "horn"], "odd": 1, "why": "The harp is a string instrument. The others are brass." },
        { "pics": ["oboe", "clarinet", "bassoon", "xylophone"], "odd": 3, "why": "The xylophone is percussion. The others are woodwinds." }
      ]
    },
    "p4": {
      "kid": "Peter and the Wolf",
      "dir": "Each animal has its own instrument. Draw a line to match them.",
      "ltitle": "Animal",
      "rtitle": "Instrument",
      "pairs": [
        { "left": "bird", "right": "flute" },
        { "left": "duck", "right": "oboe" },
        { "left": "cat", "right": "clarinet" },
        { "left": "wolf", "right": "horn" }
      ]
    },
    "p5": {
      "kid": "Match the Name",
      "dir": "Draw a line from each picture to its name.",
      "pairs": [
        { "pic": "trumpet", "word": "trumpet" },
        { "pic": "snare", "word": "drum" },
        { "pic": "violin", "word": "violin" },
        { "pic": "harp", "word": "harp" },
        { "pic": "flute", "word": "flute" }
      ]
    },
    "p6": {
      "kid": "Instrument Families",
      "dir": "Cut out the pictures. Glue each one into its family's house.",
      "groups": [
        { "name": "Strings", "icon": "bowing", "pics": ["violin", "bass"] },
        { "name": "Woodwinds", "icon": "blow", "pics": ["flute", "clarinet"] },
        { "name": "Brass", "icon": "buzz", "pics": ["trumpet", "tuba"] },
        { "name": "Percussion", "icon": "hit", "pics": ["snare", "cymbals"] }
      ]
    },
    "p7": {
      "kid": "Color by Family",
      "dir": "Color each instrument with its family's color.",
      "names": true,
      "key": [
        { "fam": "strings", "color": "red", "icon": "bowing" },
        { "fam": "woodwinds", "color": "green", "icon": "blow" },
        { "fam": "brass", "color": "yellow", "icon": "buzz" },
        { "fam": "percussion", "color": "blue", "icon": "hit" }
      ],
      "pics": ["trumpet", "violin", "snare", "flute", "cello", "timpani", "clarinet", "horn", "harp"]
    },
    "p8": {
      "kid": "Small to Big",
      "dir": "Write 1 under the smallest. Keep going to the biggest.",
      "items": ["violin", "viola", "cello", "bass"],
      "lo": "smallest",
      "hi": "biggest",
      "sized": true
    },
    "p9": {
      "kid": "Where Do They Sit?",
      "dir": "Cut out the pictures. Glue one family in each row, from the front to the back.",
      "names": false,
      "rows": [
        { "name": "strings", "pic": "violin" },
        { "name": "woodwinds", "pic": "flute" },
        { "name": "brass", "pic": "trumpet" },
        { "name": "percussion", "pic": "timpani" }
      ]
    },
    "p10": {
      "kid": "Trace the Words",
      "dir": "Trace each word. Then write it on your own.",
      "items": [
        { "pic": "note-e2", "word": "Music" },
        { "pic": "piano", "word": "Piano" },
        { "pic": "note-q", "word": "Note" },
        { "pic": "note-qr", "word": "Rest" },
        { "pic": "guitar", "word": "Guitar" },
        { "pic": "snare", "word": "drum" },
        { "pic": "harp", "word": "harp" },
        { "pic": "tuba", "word": "tuba" },
        { "pic": "flute", "word": "flute" },
        { "pic": "violin", "word": "violin" }
      ]
    },
    "p21": {
      "kid": "Trace the Music Symbols",
      "dir": "Start at the big dot. Trace each one. Then draw one on your own.",
      "names": true,
      "rows": [
        { "sym": "staff" },
        { "sym": "note-q" },
        { "sym": "note-h" },
        { "sym": "note-e2" },
        { "sym": "note-w" },
        { "sym": "note-qr" },
        { "sym": "treble" }
      ]
    },
    "p11": {
      "kid": "First Sound",
      "dir": "Say each instrument's name. Circle the letter it starts with.",
      "items": [
        { "pic": "trumpet", "word": "trumpet", "letters": ["t", "b", "m"], "answer": 0 },
        { "pic": "violin", "word": "violin", "letters": ["f", "v", "s"], "answer": 1 },
        { "pic": "snare", "word": "drum", "letters": ["p", "g", "d"], "answer": 2 },
        { "pic": "harp", "word": "harp", "letters": ["k", "h", "r"], "answer": 1 },
        { "pic": "piano", "word": "piano", "letters": ["b", "d", "p"], "answer": 2 },
        { "pic": "flute", "word": "flute", "letters": ["f", "v", "l"], "answer": 0 }
      ]
    },
    "p12": {
      "kid": "Count the Instruments",
      "dir": "Count each kind of instrument. Circle the number.",
      "items": [
        { "pic": "trumpet", "n": 3 },
        { "pic": "snare", "n": 5 },
        { "pic": "violin", "n": 2 },
        { "pic": "triangle", "n": 4 }
      ]
    },
    "p13": {
      "kid": "What Comes Next?",
      "dir": "Look at the pattern. Circle the picture that comes next.",
      "rows": [
        { "row": ["snare", "trumpet", "snare", "trumpet", "snare"], "opts": ["violin", "trumpet"], "answer": 1 },
        { "row": ["flute", "flute", "harp", "flute", "flute", "harp", "flute"], "opts": ["flute", "harp"], "answer": 0 },
        { "row": ["harp", "trumpet", "timpani", "harp", "trumpet"], "opts": ["tuba", "timpani", "harp"], "answer": 1 },
        { "row": ["note-q", "note-q", "note-h", "note-q", "note-q"], "opts": ["note-h", "note-w"], "answer": 0 }
      ]
    },
    "p14": {
      "kid": "Color the Violin",
      "dir": "Color the violin and its bow. Then trace the word.",
      "pic": "violin",
      "word": "violin",
      "tips": [
        "A violin is made of wood. Color it brown or orange.",
        "The bow has long, white hair."
      ]
    },
    "p15": {
      "kid": "Follow the Brass",
      "dir": "Color only the brass instruments to make a path from start to end.",
      "fam": "brass",
      "pics": ["trumpet", "horn", "trombone", "tuba"],
      "others": ["violin", "flute", "snare", "harp", "clarinet", "cymbals", "xylophone"],
      "start": "start",
      "end": "end"
    },
    "p16": {
      "kid": "What Do You Hear?",
      "dir": "Listen. Circle the instrument you hear.",
      "names": true,
      "items": [
        { "cue": "The Swan from Carnival of the Animals by Saint-Saëns: a cello plays the tune.", "pics": ["trumpet", "cello", "flute"], "answer": 1 },
        { "cue": "The bird in Peter and the Wolf by Prokofiev: a flute.", "pics": ["flute", "tuba", "snare"], "answer": 0 },
        { "cue": "The start of Boléro by Ravel: a snare drum plays the same rhythm again and again.", "pics": ["harp", "violin", "snare"], "answer": 2 },
        { "cue": "The Elephant from Carnival of the Animals by Saint-Saëns: a double bass.", "pics": ["triangle", "bass", "clarinet"], "answer": 1 },
        { "cue": "Trumpet Voluntary by Jeremiah Clarke: a trumpet.", "pics": ["trumpet", "harp", "timpani"], "answer": 0 }
      ]
    },
    "p17": {
      "kid": "High or Low? Loud or Quiet?",
      "dir": "Listen. Circle the picture that matches the sound.",
      "items": [
        { "cue": "A piccolo or a flute plays a high tune.", "pair": "high-low", "answer": 0 },
        { "cue": "A tuba plays a low note.", "pair": "high-low", "answer": 1 },
        { "cue": "The timpani play a big, loud roll.", "pair": "loud-quiet", "answer": 0 },
        { "cue": "A harp plays very softly.", "pair": "loud-quiet", "answer": 1 },
        { "cue": "Flight of the Bumblebee by Rimsky-Korsakov.", "pair": "fast-slow", "answer": 0 },
        { "cue": "The Swan by Saint-Saëns.", "pair": "fast-slow", "answer": 1 },
        { "cue": "The soft, sneaky start of In the Hall of the Mountain King by Grieg.", "pair": "tiptoe-stomp", "answer": 0 },
        { "cue": "The big, loud ending of In the Hall of the Mountain King.", "pair": "tiptoe-stomp", "answer": 1 },
        { "cue": "Clair de Lune by Debussy.", "pair": "gentle-crazy", "answer": 0 },
        { "cue": "The Can-Can (Galop Infernal) by Offenbach.", "pair": "gentle-crazy", "answer": 1 }
      ]
    },
    "p18": {
      "kid": "My Favorite Instrument",
      "dir": "Circle the one you like best. Then draw yourself playing it!",
      "frame": "I like the ___ best.",
      "pics": ["violin", "trumpet", "flute", "snare", "harp"],
      "box": "Me playing my instrument"
    },
    "p19": {
      "kid": "Instrument Bingo",
      "dir": "Cut the cards apart. Cover each picture the teacher calls. Three in a row is BINGO!",
      "free": "FREE",
      "pics": ["violin", "cello", "harp", "flute", "clarinet", "trumpet", "tuba", "trombone", "snare", "timpani", "cymbals", "triangle"]
    },
    "p20": {
      "kid": "How Did I Do?",
      "dir": "Color the face that shows how you feel.",
      "items": [
        { "pic": "violin", "s": "I can name the string family." },
        { "pic": "trumpet", "s": "I can name a brass instrument." },
        { "pic": "hit", "s": "I can show how to play a drum." },
        { "pic": "bird", "s": "I can hear high and low sounds." }
      ]
    }
  }
});
