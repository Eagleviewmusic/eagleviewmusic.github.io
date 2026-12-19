/* Topic: Ballet — The Nutcracker, ballet steps, Tchaikovsky, waltz time and the theater.
   Written 2026-12-16 for a 9-year-old (about 3rd–4th grade). The first topic: every activity style has one.

   This file is CONTENT only. Each key is an activity style id (see styles/*.js for how it is drawn,
   what shape its content must have, and the rules its "check" enforces). To add a new topic, read
   topics/HOW-TO-ADD-A-TOPIC.md. */
WS.topic({
  id: 'ballet',
  name: 'Ballet',
  icon: '🩰',
  title: 'Ballet & The Nutcracker',
  about: 'The Nutcracker, ballet steps, Tchaikovsky, waltz time and the theater',
  grade: 'about 9 years old (3rd–4th grade)',
  made: '2026-12-16',
  ideas: ['Change the topic to Swan Lake', 'Make it about the Waltz of the Flowers'],
  data: {
    "1a": {
      kid: "Pick the Best Answer",
      dir: "Circle the letter of the best answer.",
      questions: [
        {
          q: "Who wrote the music for <i>The Nutcracker</i>?",
          choices: ["Mozart", "Tchaikovsky", "Beethoven", "Bach"],
          answer: 1
        },
        {
          q: "Ballet words like <i>plié</i> and <i>relevé</i> come from which language?",
          choices: ["Italian", "Spanish", "French", "German"],
          answer: 2
        },
        {
          q: "The Sugar Plum Fairy's music is played on a bell-like keyboard instrument called the…",
          choices: ["harp", "celesta", "tuba", "banjo"],
          answer: 1
        },
        { q: "How many beats are in each measure of a <b>waltz</b>?", choices: ["2", "3", "4", "8"], answer: 1 },
        { q: "Dancers usually count their steps in groups of…", choices: ["3", "5", "8", "10"], answer: 2 },
        {
          q: "Who leads the orchestra during a ballet?",
          choices: ["the conductor", "the lead dancer", "the usher", "the costume designer"],
          answer: 0
        }
      ]
    },

    "1b": {
      kid: "Circle the Picture",
      dir: "Circle the letter under the picture that answers the question.",
      questions: [
        {
          q: "Which dancer is doing a <b>plié</b> (bending the knees)?",
          pics: [{ kind: "dancer", v: "plie" }, { kind: "dancer", v: "first" }, { kind: "dancer", v: "releve" }],
          answer: 0
        },
        {
          q: "Which note gets <b>2 beats</b>?",
          pics: [{ kind: "note", v: "q" }, { kind: "note", v: "h" }, { kind: "note", v: "e2" }, { kind: "note", v: "w" }],
          answer: 1
        },
        {
          q: "Which time signature fits a <b>waltz</b>?",
          pics: [{ kind: "time", v: "4/4" }, { kind: "time", v: "2/4" }, { kind: "time", v: "3/4" }],
          answer: 2
        },
        {
          q: "Which dancer is leaping through the air in a <b>grand jeté</b>?",
          pics: [{ kind: "dancer", v: "saute" }, { kind: "dancer", v: "arabesque" }, { kind: "dancer", v: "jete" }],
          answer: 2
        }
      ]
    },

    "1c": {
      kid: "Check Every Box That Fits",
      dir: "More than one answer is right. Check every box that fits.",
      questions: [
        {
          q: "Which of these are <b>instruments</b> in an orchestra?",
          options: ["violin", "tutu", "flute", "trumpet", "barre"],
          answers: [0, 2, 3]
        },
        {
          q: "Which words tell how <b>fast</b> the music goes (tempo)?",
          options: ["allegro", "forte", "adagio", "presto", "piano"],
          answers: [0, 2, 3]
        },
        {
          q: "Who are <b>characters</b> in <i>The Nutcracker</i>?",
          options: ["Clara", "the Mouse King", "Cinderella", "the Sugar Plum Fairy", "Peter Pan"],
          answers: [0, 1, 3]
        }
      ]
    },

    "2a": {
      kid: "True or False?",
      dir: "Circle <b>T</b> if the sentence is true. Circle <b>F</b> if it is false.",
      items: [
        { s: "The Nutcracker is a ballet about a holiday party and a magical dream.", answer: true, why: "" },
        { s: "Ballet dancers talk and sing to tell the story.", answer: false, why: "they tell it with movement and music" },
        { s: "Tchaikovsky also wrote the music for the ballet <i>Swan Lake</i>.", answer: true, why: "" },
        { s: "A <i>crescendo</i> means the music gets softer.", answer: false, why: "it gets louder" },
        { s: "<i>Allegro</i> means fast and lively. Dancers use this word too!", answer: true, why: "" },
        {
          s: "The orchestra for a ballet often sits in a low space in front of the stage called the orchestra pit.",
          answer: true,
          why: ""
        }
      ]
    },

    "2b": {
      kid: "Make It True",
      dir: "Every sentence is <b>false</b>. Cross out the wrong word. Write a word that makes it true.",
      items: [
        { s: "The Nutcracker music was written by <u>Mozart</u>.", fix: "Tchaikovsky" },
        { s: "In ballet, <i>plié</i> means <u>to jump</u>.", fix: "to bend" },
        { s: "<i>Pianissimo</i> means <u>very loud</u>.", fix: "very soft" },
        { s: "A half note gets <u>4</u> beats.", fix: "2" },
        { s: "The Sugar Plum Fairy welcomes Clara to the Land of <u>Snow</u>.", fix: "Sweets" }
      ]
    },

    "3a": {
      kid: "Finish the Sentence",
      dir: "Use the word bank to fill in each blank.",
      items: [
        { s: "Dancers who dance on the very tips of their toes wear ____.", a: "pointe shoes" },
        { s: "The ____ waves a baton to keep the musicians together.", a: "conductor" },
        { s: "How fast or slow the music goes is called the ____.", a: "tempo" },
        { s: "Most ballet words are in ____.", a: "French" },
        { s: "A big group of musicians playing together is an ____.", a: "orchestra" },
        { s: "Dancers count their steps in groups of ___.", a: "eight" }
      ],
      extra: []
    },

    "3b": {
      kid: "Clara's Big Night",
      dir: "Read the story. Write a word from the bank on each numbered blank.",
      text: "On ____, Clara's family has a big party. Her godfather, Drosselmeyer, gives her a wooden ____. At ___, the Christmas tree grows bigger and bigger! An army of mice, led by the ____, fights the toy ___. Clara throws her slipper and saves the day. The Nutcracker turns into a ___, and they travel to the Land of Sweets, where the _____ welcomes them with dancing.",
      answers: ["Christmas Eve", "Nutcracker", "midnight", "Mouse King", "soldiers", "prince", "Sugar Plum Fairy"],
      extra: []
    },

    "4a": {
      kid: "Ballet Word Match",
      dir: "Draw a line from each ballet word to what it means.",
      pairs: [
        { l: "plié", r: "to bend the knees" },
        { l: "relevé", r: "to rise up onto the toes" },
        { l: "sauté", r: "to jump" },
        { l: "pirouette", r: "to spin around on one foot" },
        { l: "grand jeté", r: "a big leap through the air" },
        { l: "pas de deux", r: "a dance for two people" }
      ]
    },

    "4b": {
      kid: "Name That Pose",
      dir: "Write the letter of the matching picture on each line.",
      items: [
        { pose: "plie", word: "plié" },
        { pose: "releve", word: "relevé" },
        { pose: "arabesque", word: "arabesque" },
        { pose: "jete", word: "grand jeté" },
        { pose: "pirouette", word: "pirouette" },
        { pose: "reverence", word: "révérence (a bow)" }
      ]
    },

    "4c": {
      kid: "Who Plays Which Dance?",
      dir: "Each dance in <i>The Nutcracker</i> has a special sound. Draw a line from the dance to its instrument. (Even better: listen to a short part of each one first!)",
      pairs: [
        { l: "Dance of the Sugar Plum Fairy", r: "<b>celesta</b> — like tiny bells" },
        { l: "Waltz of the Flowers", r: "<b>harp</b> — sweeping strings at the start" },
        { l: "Dance of the Reed Flutes", r: "<b>flutes</b> — sweet and high" },
        { l: "Trepak (Russian Dance)", r: "<b>tambourine</b> — jingle-shake, super fast" },
        { l: "Hot Chocolate (Spanish Dance)", r: "<b>castanets</b> — click-clack!" },
        { l: "March", r: "<b>trumpets</b> — bold and bright" }
      ]
    },

    "5": {
      kid: "Tell Me Why",
      dir: "Answer each question in a complete sentence.",
      questions: [
        {
          q: "Ballet dancers do not use words. How do they tell a story?",
          lines: 2,
          sample: "They use movement, faces, costumes and the music to show what happens."
        },
        {
          q: "Why is it important for a dancer to listen closely to the music?",
          lines: 2,
          sample: "So their steps match the beat, the tempo and the mood."
        },
        {
          q: "Why do you think Tchaikovsky picked a twinkly, bell-like sound for the Sugar Plum Fairy?",
          lines: 2,
          sample: "Answers vary: she is magical, sweet and sparkly, and the sound is light and delicate."
        }
      ]
    },

    "6": {
      kid: "Which One Doesn't Belong?",
      dir: "Circle the one that does not belong. Then tell why.",
      rows: [
        { words: ["violin", "cello", "flute", "harp"], odd: 2, why: "the others have strings" },
        {
          words: ["plié", "relevé", "forte", "arabesque"],
          odd: 2,
          why: "it is a music word (loud); the others are ballet steps"
        },
        { words: ["Clara", "Mouse King", "Sugar Plum Fairy", "Cinderella"], odd: 3, why: "she is not in The Nutcracker" },
        {
          words: ["half note", "quarter note", "treble clef", "whole note"],
          odd: 2,
          why: "it is not a note and gets no beats"
        },
        { words: ["piano", "pianissimo", "forte", "presto"], odd: 3, why: "it is a tempo word; the others tell how loud" }
      ]
    },

    "7": {
      kid: "Word Pairs",
      dir: "Finish each pair so the second half works the same way as the first half.",
      items: [
        { s: "<b>Fast</b> is to <i>allegro</i> as <b>slow</b> is to ____.", a: "adagio" },
        { s: "<b>Loud</b> is to <i>forte</i> as <b>soft</b> is to ____.", a: "piano" },
        { s: "<b>Dancer</b> is to <i>ballet shoes</i> as <b>musician</b> is to ____.", a: "instrument" },
        { s: "<i>Plié</i> is to <b>bend</b> as <i>relevé</i> is to ____.", a: "rise up" },
        { s: "<b>Waltz</b> is to <i>three beats</i> as <b>march</b> is to ___ beats.", a: "four" },
        { s: "A <b>composer</b> makes up the music as a <b>choreographer</b> makes up the ____.", a: "dance steps" }
      ],
      extra: []
    },

    "8": {
      kid: "Two Truths and a Lie",
      dir: "Two sentences in each set are true. One is a lie! Circle the lie.",
      sets: [
        {
          title: "Tchaikovsky",
          s: ["He was born in Russia.", "He wrote the music for three famous ballets.", "He was a famous ballet dancer."],
          lie: 2
        },
        {
          title: "The celesta",
          s: [
            "It looks like a small piano.",
            "Little hammers hit metal bars to make its sound.",
            "You play it by blowing into it."
          ],
          lie: 2
        },
        {
          title: "Ballet class",
          s: [
            "Dancers warm up holding a handrail called a barre.",
            "Ballet dancers are never allowed to jump.",
            "Many ballet steps have French names."
          ],
          lie: 1
        }
      ]
    },

    "9": {
      kid: "Who Am I?",
      dir: "Read each riddle. Write the answer.",
      items: [
        {
          riddle: "I stand in front of the orchestra. I do not play an instrument, but I wave a thin stick called a baton to keep everyone together.",
          a: "the conductor"
        },
        { riddle: "I am a dance for two people. My French name means “step for two.”", a: "a pas de deux" },
        {
          riddle: "I look like a small piano, but I sound like tiny bells. The Sugar Plum Fairy loves me.",
          a: "the celesta"
        },
        { riddle: "I am a short, stiff skirt that sticks out, so you can see a dancer's legs move.", a: "a tutu" },
        { riddle: "I am a dance with three beats in every measure: ONE two three, ONE two three.", a: "a waltz" }
      ]
    },

    "10a": {
      kid: "Speed or Volume?",
      dir: "Some music words tell how <b>fast</b> (tempo). Some tell how <b>loud</b> (dynamics). Write each word in the right column.",
      cols: [
        { title: "Tempo", sub: "how fast", words: ["allegro", "adagio", "presto", "andante"] },
        { title: "Dynamics", sub: "how loud", words: ["forte", "piano", "crescendo", "fortissimo"] }
      ]
    },

    "10b": {
      kid: "Orchestra Families",
      dir: "The Nutcracker orchestra has four families. Write each instrument in its family box.",
      cols: [
        { title: "Strings", sub: "", words: ["violin", "cello", "harp"] },
        { title: "Woodwinds", sub: "", words: ["flute", "clarinet", "oboe"] },
        { title: "Brass", sub: "", words: ["trumpet", "tuba", "French horn"] },
        { title: "Percussion", sub: "", words: ["timpani", "triangle", "cymbals"] }
      ]
    },

    "11": {
      kid: "Ballet and Opera",
      dir: "Write the number of each fact in the right part of the diagram. Then add one idea of your own.",
      a: "Ballet",
      b: "Opera",
      facts: [
        { s: "Dancers tell the story with movement.", where: "a" },
        { s: "Singers tell the story with their voices.", where: "b" },
        { s: "An orchestra plays the music.", where: "both" },
        { s: "It happens on a stage, with costumes and scenery.", where: "both" },
        { s: "Some performers wear pointe shoes.", where: "a" },
        { s: "The words are sung, sometimes in another language.", where: "b" }
      ]
    },

    "12a": {
      kid: "What Happens First?",
      dir: "Number the events in the order they happen in <i>The Nutcracker</i>.",
      events: [
        { s: "The Nutcracker turns into a prince.", order: 4 },
        { s: "Clara gets a nutcracker at the Christmas Eve party.", order: 1 },
        { s: "The Sugar Plum Fairy welcomes Clara to the Land of Sweets.", order: 6 },
        { s: "The mice and the toy soldiers have a battle.", order: 3 },
        { s: "At midnight, the Christmas tree grows giant.", order: 2 },
        { s: "Clara and the prince travel through the Land of Snow.", order: 5 }
      ]
    },

    "12b": {
      kid: "The Loudness Staircase",
      dir: "Write the dynamics on the stairs from <b>softest</b> (bottom) to <b>loudest</b> (top).",
      items: ["pp", "p", "mp", "mf", "f", "ff"],
      lo: "softest",
      hi: "loudest"
    },

    "13a": {
      kid: "A Theater from Above",
      dir: "This is a theater seen from above, like a bird would see it. Use the word bank to label each number.",
      labels: ["stage", "wings", "curtain", "orchestra pit", "conductor's podium", "audience"]
    },

    "13b": {
      kid: "Read the Signs",
      dir: "Use the word bank to name each numbered part of the music.",
      labels: ["treble clef", "time signature", "quarter note", "half note", "bar line", "whole note", "double bar line (the end)"]
    },

    "14": {
      kid: "Note Value Chart",
      dir: "Fill in the empty boxes.",
      head: ["Note", "Name", "Beats", "Say it"],
      rows: [
        { note: "q", name: "quarter note", beats: "1", say: "ta", hide: [true, false, false] },
        { note: "e2", name: "two eighth notes", beats: "1 (½ each)", say: "ti-ti", hide: [false, true, true] },
        { note: "h", name: "half note", beats: "2", say: "ta-a", hide: [true, false, true] },
        { note: "dh", name: "dotted half note", beats: "3", say: "ta-a-a", hide: [false, true, false] },
        { note: "w", name: "whole note", beats: "4", say: "ta-a-a-a", hide: [true, true, false] },
        { note: "qr", name: "quarter rest", beats: "1", say: "rest (silent)", hide: [false, true, true] }
      ]
    },

    "15": {
      kid: "Ballet Word Search",
      dir: "Find each word in the puzzle. Words go across →, down ↓, or slanted ↘. Check off each word you find.",
      words: [
        "BALLET",
        "TUTU",
        "PLIÉ",
        "RELEVÉ",
        "CLARA",
        "WALTZ",
        "CELESTA",
        "TEMPO",
        "BARRE",
        "POINTE",
        "ORCHESTRA",
        "NUTCRACKER",
        "TCHAIKOVSKY"
      ]
    },

    "16": {
      kid: "Nutcracker Crossword",
      dir: "Read each clue. Write one letter in each box.",
      entries: [
        { a: "TCHAIKOVSKY", clue: "Russian composer of <i>The Nutcracker</i>" },
        { a: "CONDUCTOR", clue: "The orchestra leader who uses a baton" },
        { a: "CELESTA", clue: "Keyboard instrument that sounds like tiny bells" },
        { a: "ADAGIO", clue: "Slow (a music word AND a ballet word)" },
        { a: "CLARA", clue: "The girl who gets a nutcracker as a gift" },
        { a: "WALTZ", clue: "A dance with three beats in every measure" },
        { a: "BARRE", clue: "The handrail dancers hold to warm up" },
        { a: "FORTE", clue: "Loud, in music (written <i>f</i>)" },
        { a: "PLIE", clue: "Ballet word that means “to bend”" },
        { a: "TUTU", clue: "A ballet skirt that sticks out" },
        { a: "VIOLIN", clue: "String instrument held under the chin and played with a bow" },
        { a: "TEMPO", clue: "How fast or slow the music goes" }
      ]
    },

    "17": {
      kid: "Unscramble the Steps",
      dir: "Unscramble each word. Write one letter in each box. Then copy the <b>circled</b> letters, in order, to spell the secret word.",
      items: [
        { w: "BARRE", hint: "what dancers hold to warm up", ring: 0 },
        { w: "CLARA", hint: "the girl in the story", ring: 2 },
        { w: "PLIE", hint: "to bend the knees", ring: 1 },
        { w: "WALTZ", hint: "a dance in 3", ring: 2 },
        { w: "TEMPO", hint: "how fast the music goes", ring: 1 },
        { w: "TUTU", hint: "a stiff, puffy skirt", ring: 0 }
      ]
    },

    "18": {
      kid: "The Music Symbol Code",
      dir: "Each music symbol stands for a letter. Use the code key to write the letter under each symbol and read the secret message.",
      message: "DANCE TO THE MUSIC"
    },

    "19": {
      kid: "Spell with Notes",
      dir: "Write the letter name under each note to spell a word. Then write the word to finish the sentence.",
      items: [
        { notes: "F4 A4 C5 E5", s: "The dancer smiled with a happy ____." },
        { notes: "B4 A4 G4", s: "She packed her pointe shoes in her dance ____." },
        { notes: "B4 A4 D5 G5 E4", s: "The usher at the theater wore a shiny name ____." },
        { notes: "B4 E5 D4", s: "After the party, Clara went to ____." },
        { notes: "E4 G4 G5", s: "For breakfast, the Mouse King ate a boiled ____." }
      ]
    },

    "20": {
      kid: "B-A-L-L-E-T Poem",
      dir: "Write a word or a line about ballet that starts with each letter. Example for T: “<b>T</b>iptoe across the stage”",
      word: "BALLET"
    },

    "21a": {
      kid: "Count It Out",
      dir: "Write the counts under each note (like <b>1 2 3 4</b>, and <b>&</b> for the second eighth note). Then clap and count out loud!",
      lines: [
        { time: "4/4", r: "q q e2 q | h q q | e2 e2 h | w ||" },
        { time: "3/4", r: "q q q | h q | e2 q q | dh ||" },
        { time: "4/4", r: "q qr e2 q | e2 e2 q qr | h h ||" }
      ]
    },

    "21b": {
      kid: "Rhythm Math",
      dir: "Add up the beats. Write the answer.",
      items: [
        { a: "q", b: "q" },
        { a: "h", b: "q" },
        { a: "e2", b: "h" },
        { a: "dh", b: "q" },
        { a: "w", b: "h" },
        { a: "h", b: "h" }
      ]
    },

    "22": {
      kid: "Words Have Rhythm",
      dir: "Say each word and clap the syllables. Draw a line to the rhythm that fits. Then write your own Land of Sweets treat under each rhythm in the box.",
      items: [
        { word: "Snow", r: "q" },
        { word: "Cla-ra", r: "e2" },
        { word: "Mouse King", r: "q q" },
        { word: "Su-gar Plum", r: "e2 q" },
        { word: "Mo-ther Gin-ger", r: "e2 e2" }
      ],
      treats: ["e2", "e2 q", "e2 e2"]
    },

    "23": {
      kid: "Build the Measures",
      dir: "Look at the time signature. Draw a bar line after every full measure. Draw a double bar line at the end.",
      lines: [
        { time: "4/4", r: "q q h | e2 e2 q q | h h | w ||" },
        { time: "3/4", r: "q q q | h q | e2 e2 q | dh ||" },
        { time: "2/4", r: "e2 q | q q | h | e2 e2 ||" }
      ]
    },

    "24": {
      kid: "Finish the Measure",
      dir: "Each measure is missing beats. Draw <b>one</b> note in the box to make it complete.",
      items: [
        { time: "4/4", r: "q q q [1?]", ans: "a quarter note (a quarter rest or two eighths also work)" },
        { time: "4/4", r: "q q [2?]", ans: "a half note" },
        { time: "3/4", r: "q [2?]", ans: "a half note" },
        { time: "4/4", r: "[2?] q q", ans: "a half note" },
        { time: "4/4", r: "q [3?]", ans: "a dotted half note" },
        { time: "3/4", r: "[3?]", ans: "a dotted half note" },
        { time: "4/4", r: "h q [1?]", ans: "a quarter note (or a quarter rest)" },
        { time: "4/4", r: "[4?]", ans: "a whole note" }
      ]
    },

    "25": {
      kid: "Symbol Hunt",
      dir: "<b>Circle</b> every quarter rest. Draw a <b>box</b> around every half note. <b>Underline</b> every pair of eighth notes. Put a <b>star</b> over the whole note. Then count them.",
      time: "4/4",
      lines: ["q e2 h | qr q e2 q | h e2 qr |", "e2 e2 q qr | h q q | qr e2 h | w ||"]
    },

    "26a": {
      kid: "The Mouse King Messed Up!",
      dir: "In <b>4/4</b>, every measure needs exactly 4 beats. Write how many beats each measure has. Put a big <b>X</b> on the ones that are wrong.",
      time: "4/4",
      items: [{ r: "q q h" }, { r: "h h q" }, { r: "e2 e2 q q" }, { r: "q q q" }, { r: "w q" }, { r: "qr e2 h" }]
    },

    "26b": {
      kid: "Fix the Facts",
      dir: "The Mouse King wrote about the ballet, but he made <b>5 mistakes</b>. Cross out each mistake and write the right word above it.",
      text: "<i>The Nutcracker</i> is an opera with music by Mozart. It was first performed in Russia in 1992. In the story, a girl named Clara gets a teddy bear as a holiday gift. Later, the Sugar Plum Fairy welcomes her to the Land of Snow.",
      fixes: [
        { wrong: "opera", right: "ballet" },
        { wrong: "Mozart", right: "Tchaikovsky" },
        { wrong: "1992", right: "1892" },
        { wrong: "teddy bear", right: "nutcracker" },
        { wrong: "Land of Snow", right: "Land of Sweets" }
      ]
    },

    "27": {
      kid: "Copycat Rhythms",
      dir: "Line B tried to copy line A, but <b>4 things</b> are different. Circle the 4 differences in line B.",
      time: "4/4",
      a: "q q e2 q | h q q | e2 e2 h | q qr h ||",
      b: "q q q q | h e2 q | e2 qr h | q qr q q ||"
    },

    "28a": {
      kid: "What Comes Next?",
      dir: "Find the pattern. Draw the next measure in the empty box.",
      items: [
        { time: "2/4", r: "q e2 | q e2 | q e2", next: "q e2" },
        { time: "4/4", r: "e2 e2 q qr | e2 e2 q qr", next: "e2 e2 q qr" },
        { time: "3/4", r: "h q | q q q | h q", next: "q q q" }
      ]
    },

    "28b": {
      kid: "Dance Patterns",
      dir: "What move comes next? Draw it or write its name in the empty box. Then make up your own <b>A A B B</b> pattern.",
      items: [
        { seq: ["plie", "releve", "plie", "releve", "plie"], nextPose: "releve" },
        { seq: ["arabesque", "arabesque", "pirouette", "arabesque", "arabesque"], nextPose: "pirouette" }
      ],
      own: "A A B B"
    },

    "29": {
      kid: "Melodies Move Too",
      dir: "Connect the noteheads with a line to see each melody’s shape. Which dance move does it look like? Write the letter.",
      legend: ["relevé — rises up", "plié — sinks down", "grand jeté — leaps up, then lands", "balance — stays still"],
      items: [
        { notes: "C4q E4q G4q C5q", a: "A" },
        { notes: "D4q A4q E5q E4q", a: "C" },
        { notes: "G4q G4q G4q G4q", a: "D" },
        { notes: "D5q B4q G4q E4q", a: "B" }
      ]
    },

    "30": {
      kid: "Conduct Like a Pro",
      dir: "Start at the black dot. Trace each pattern with your finger while you count out loud, then trace it with a pencil. Conductors draw these shapes in the air!",
      labels: ["March: 2 beats", "Waltz: 3 beats", "4 beats"],
      q: "Which pattern would a conductor use for the <b>Waltz of the Flowers</b>?",
      a: "The 3-beat pattern (a waltz has 3 beats in each measure)."
    },

    "31": {
      kid: "The Sugar Plum Fairy's Secret",
      dir: "Color each square by the code to find the hidden picture.",
      colors: ["yellow", "pink", "blue"],
      rest: "leave it white (rests are silent!)"
    },

    "32": {
      kid: "The Tree Grows at Midnight",
      dir: "Dancers count <b>1 & 2 & 3 &…</b> Connect the dots in counting order: 1 → 1& → 2 → 2& … all the way to 8. Then connect 8 back to 1."
    },

    "33": {
      kid: "Path to the Stage",
      dir: "Help Clara get from START to the STAGE. She can only step on measures with <b>exactly 4 beats</b>. Move up, down, left or right — no slanted moves. Color or trace her path.",
      beats: 4,
      good: [
        "q q q q",
        "h h",
        "e2 e2 h",
        "w",
        "dh q",
        "h q q",
        "e2 q q q",
        "q e2 e2 q",
        "qr q h",
        "e2 e2 e2 e2",
        "q h q",
        "h e2 e2",
        "q qr q q"
      ],
      bad: ["q q q", "h h q", "dh", "w q", "e2 e2 e2", "dh h", "q e2 q", "e2 q q h", "h q", "q q q e2 e2", "qr h", "h q e2 e2"]
    },

    "34": {
      kid: "Listen: Dance of the Sugar Plum Fairy",
      dir: "Listen carefully. Circle or check what you hear.",
      tempo: ["slow", "medium", "fast"],
      dyn: ["soft", "loud", "both"],
      heard: ["celesta (tiny bells)", "violins being plucked", "a low, swoopy bass clarinet", "trumpets", "big drums"],
      feel: ["mysterious", "sparkly", "angry", "sleepy", "sneaky", "bouncy"],
      draw: "Draw what you imagine while you listen",
      sample: "Medium-slow and mostly soft. Celesta, plucked strings and the bass clarinet’s low runs; no trumpets or big drums. Mood words vary (mysterious, sparkly, sneaky fit well)."
    },

    "35": {
      kid: "Guess, Then Check: Waltz of the Flowers",
      dir: "Before you listen, write your guess. After you listen, write what you heard. Check ✓ if your guess was right.",
      head: ["Question", "My guess (before)", "What I heard (after)", "✓"],
      rows: [
        { q: "Which instrument plays a long, sweeping solo near the beginning?", a: "the harp" },
        { q: "Will it be fast, medium, or slow?", a: "medium (a waltz tempo)" },
        { q: "How many beats are in each measure?", a: "3" },
        { q: "Which family plays the first big waltz tune: strings, woodwinds, or brass?", a: "brass — the French horns" },
        { q: "Will the very end be loud or soft?", a: "loud" }
      ]
    },

    "36": {
      kid: "Trepak vs. Sugar Plum",
      dir: "Listen to both dances. Fill in the chart.",
      a: "Trepak (Russian Dance)",
      b: "Dance of the Sugar Plum Fairy",
      rows: [
        { label: "Tempo", sub: "fast or slow?" },
        { label: "Dynamics", sub: "loud or soft?" },
        { label: "Instruments", sub: "I noticed" },
        { label: "Mood", sub: "it feels…" },
        { label: "How I would move", sub: "" }
      ],
      after: "Which did you like better? Why?",
      sample: "Trepak: very fast and getting faster at the end, loud, full orchestra with tambourine, excited — big jumps and kicks. Sugar Plum: medium-slow, soft, celesta with plucked strings, mysterious or delicate — tiptoes and small, careful steps."
    },

    "37": {
      kid: "Draw the Loudness",
      dir: "Put your pencil on START. As the <b>Waltz of the Flowers</b> plays, move slowly to the right. Go <b>up</b> when the music gets louder and <b>down</b> when it gets softer.",
      qs: [
        "Where was the music loudest? ______",
        "Did you hear a <i>crescendo</i> (getting louder little by little)? Where? ______"
      ],
      sample: "Graphs will differ. Most show a soft start, a quieter middle, and the loudest part at the very end, with a long crescendo into it."
    },

    "38": {
      kid: "How Does It Feel? Coffee (Arabian Dance)",
      dir: "Listen. Circle <b>3</b> words that match how the music feels. Draw a picture of the feeling, then finish the sentence.",
      words: [
        "calm",
        "mysterious",
        "excited",
        "sleepy",
        "scary",
        "dreamy",
        "silly",
        "proud",
        "bouncy",
        "graceful",
        "sad",
        "sneaky"
      ],
      frame: "The music made me feel ____ because ________"
    },

    "39a": {
      kid: "Tchaikovsky's Secret Instrument",
      dir: "Read the passage. Then answer the questions.",
      paras: [
        "Pyotr Ilyich Tchaikovsky (say: chy-KOFF-skee) was a composer from Russia. A composer is a person who writes music. Tchaikovsky wrote the music for three famous ballets: <i>Swan Lake</i>, <i>The Sleeping Beauty</i>, and <i>The Nutcracker</i>.",
        "In 1891, while he was working on <i>The Nutcracker</i>, Tchaikovsky visited Paris, France. There he heard a brand-new instrument called the celesta. It looks like a small piano, but inside, little hammers strike metal bars. Its sound is sweet and twinkly, like tiny bells or drops of water.",
        "Tchaikovsky knew right away that the celesta would be perfect for the Sugar Plum Fairy. He had one sent to Russia, and he wanted it kept a secret! He did not want any other composer in Russia to use the celesta before he did.",
        "<i>The Nutcracker</i> was performed for the first time in St. Petersburg, Russia, in December 1892. When the audience heard the celesta, they were amazed. Today, the Dance of the Sugar Plum Fairy is one of the most famous pieces of music in the world."
      ],
      questions: [
        { q: "What is a composer?", lines: 1, a: "A person who writes music." },
        {
          q: "Name the three ballets Tchaikovsky wrote music for.",
          lines: 1,
          a: "Swan Lake, The Sleeping Beauty, The Nutcracker"
        },
        { q: "In what city did Tchaikovsky first hear the celesta?", lines: 0, a: "Paris" },
        { q: "How does a celesta make its sound?", lines: 1, a: "Little hammers strike metal bars." }
      ]
    },

    "39b": {
      kid: "Prove It!",
      dir: "Use the reading passage. Mark the words that prove each answer.",
      paras: [
        "Pyotr Ilyich Tchaikovsky (say: chy-KOFF-skee) was a composer from Russia. A composer is a person who writes music. Tchaikovsky wrote the music for three famous ballets: <i>Swan Lake</i>, <i>The Sleeping Beauty</i>, and <i>The Nutcracker</i>.",
        "In 1891, while he was working on <i>The Nutcracker</i>, Tchaikovsky visited Paris, France. There he heard a brand-new instrument called the celesta. It looks like a small piano, but inside, little hammers strike metal bars. Its sound is sweet and twinkly, like tiny bells or drops of water.",
        "Tchaikovsky knew right away that the celesta would be perfect for the Sugar Plum Fairy. He had one sent to Russia, and he wanted it kept a secret! He did not want any other composer in Russia to use the celesta before he did.",
        "<i>The Nutcracker</i> was performed for the first time in St. Petersburg, Russia, in December 1892. When the audience heard the celesta, they were amazed. Today, the Dance of the Sugar Plum Fairy is one of the most famous pieces of music in the world."
      ],
      questions: [
        {
          q: "<b>Underline</b> the sentence that tells <i>why</i> Tchaikovsky kept the celesta a secret.",
          a: "¶3: “He did not want any other composer in Russia to use the celesta before he did.”"
        },
        {
          q: "Draw a <b>box</b> around the sentence that tells what the celesta sounds like.",
          a: "¶2: “Its sound is sweet and twinkly, like tiny bells or drops of water.”"
        },
        { q: "<b>Circle</b> the year <i>The Nutcracker</i> was first performed.", a: "¶4: 1892" },
        { q: "Which paragraph tells how the audience felt? Paragraph ___", a: "Paragraph 4" }
      ]
    },

    "39c": {
      kid: "Word Detective",
      dir: "Use the sentences around each word to figure out what it means. Circle the best answer.",
      paras: [
        "Pyotr Ilyich Tchaikovsky (say: chy-KOFF-skee) was a composer from Russia. A composer is a person who writes music. Tchaikovsky wrote the music for three famous ballets: <i>Swan Lake</i>, <i>The Sleeping Beauty</i>, and <i>The Nutcracker</i>.",
        "In 1891, while he was working on <i>The Nutcracker</i>, Tchaikovsky visited Paris, France. There he heard a brand-new instrument called the celesta. It looks like a small piano, but inside, little hammers strike metal bars. Its sound is sweet and twinkly, like tiny bells or drops of water.",
        "Tchaikovsky knew right away that the celesta would be perfect for the Sugar Plum Fairy. He had one sent to Russia, and he wanted it kept a secret! He did not want any other composer in Russia to use the celesta before he did.",
        "<i>The Nutcracker</i> was performed for the first time in St. Petersburg, Russia, in December 1892. When the audience heard the celesta, they were amazed. Today, the Dance of the Sugar Plum Fairy is one of the most famous pieces of music in the world."
      ],
      questions: [
        {
          q: "In paragraph 2, little hammers <b>strike</b> metal bars. <i>Strike</i> means…",
          choices: ["to hit", "to stop working", "a bowling score", "to light a match"],
          answer: 0
        },
        {
          q: "In paragraph 4, the audience was <b>amazed</b>. <i>Amazed</i> means…",
          choices: ["bored", "very surprised", "angry", "sleepy"],
          answer: 1
        }
      ]
    },

    "40": {
      kid: "Tchaikovsky Timeline",
      dir: "Put the events in order, from long ago to now. Write the year and the event in each box.",
      facts: [
        { year: "1892", s: "<i>The Nutcracker</i> is performed for the first time" },
        { year: "1840", s: "Tchaikovsky is born in Russia" },
        { year: "1891", s: "Tchaikovsky hears the celesta in Paris" },
        { year: "1877", s: "<i>Swan Lake</i> is performed for the first time" },
        { year: "Today", s: "I hear <i>The Nutcracker</i> in music class!" },
        { year: "1890", s: "<i>The Sleeping Beauty</i> is performed for the first time" }
      ],
      lo: "long ago",
      hi: "now"
    },

    "41": {
      kid: "Fact or Opinion?",
      dir: "A <b>fact</b> can be proven. An <b>opinion</b> is what someone thinks or feels. Circle F or O.",
      items: [
        { s: "<i>The Nutcracker</i> has music by Tchaikovsky.", fact: true },
        { s: "The Waltz of the Flowers is the prettiest dance in the whole ballet.", fact: false },
        { s: "A waltz has three beats in each measure.", fact: true },
        { s: "Ballet is more fun than soccer.", fact: false },
        { s: "Ballet dancers wear special shoes.", fact: true },
        { s: "The celesta has the most beautiful sound of any instrument.", fact: false }
      ],
      own: ["My own fact: ____________", "My own opinion: ____________"]
    },

    "42": {
      kid: "Why Did It Happen?",
      dir: "Finish each sentence.",
      items: [
        { s: "The Trepak music is very fast, <b>so</b> the dancers ________", a: "…move, jump and kick quickly." },
        { s: "The Mouse King's army attacks, <b>so</b> Clara ________", a: "…throws her slipper at the Mouse King." },
        {
          s: "Dancers count to 8 <b>because</b> ________",
          a: "…two measures of 4 beats make 8, so their steps fit the music."
        },
        {
          s: "The conductor watches the dancers carefully <b>because</b> ______",
          a: "…the music has to match what the dancers are doing."
        }
      ]
    },

    "43": {
      kid: "Look Closely",
      dir: "Look at the picture for one whole minute. Then write.",
      cols: [
        { h: "I see…", sub: "only what is really there" },
        { h: "I think…", sub: "what might be happening" },
        { h: "I wonder…", sub: "a question you have" }
      ]
    },

    "44": {
      kid: "Ballet Math",
      dir: "Solve each problem. Show your thinking in the box.",
      items: [
        {
          s: "A dancer does <b>2 pliés</b> in every measure. The music has <b>8 measures</b>. How many pliés does the dancer do?",
          a: "16 pliés"
        },
        { s: "A waltz has <b>3 beats</b> in each measure. How many beats are in <b>4 measures</b>?", a: "12 beats" },
        { s: "Clara’s dance is <b>4 sets of 8 counts</b>. How many counts is that in all?", a: "32 counts" },
        {
          s: "An orchestra has <b>12 violins</b> and <b>8 cellos</b>. How many more violins than cellos are there?",
          a: "4 more violins"
        }
      ]
    },

    "45a": {
      kid: "All About TEMPO",
      dir: "Fill in each part of the chart about the word in the middle.",
      word: "TEMPO",
      boxes: [
        { h: "What it means", sub: "" },
        { h: "Facts about it", sub: "" },
        { h: "Examples", sub: "words or songs that show it" },
        { h: "Non-examples", sub: "things that are NOT it" }
      ],
      sample: "Means: how fast or slow the music goes. Examples: allegro, adagio, presto, a fast Trepak, a slow lullaby. Non-examples: forte, piano, a violin, a tutu."
    },

    "45b": {
      kid: "Draw the Words",
      dir: "Write what each word means. Then draw a picture that shows it.",
      items: [
        { w: "crescendo", a: "getting louder little by little" },
        { w: "pas de deux", a: "a dance for two" },
        { w: "pirouette", a: "a spin on one foot" },
        { w: "conductor", a: "the leader of the orchestra" }
      ]
    },

    "46a": {
      kid: "Ballet Brain Web",
      dir: "Write at least one idea in each bubble.",
      center: "BALLET",
      spokes: ["Music", "Steps", "Costumes", "Instruments", "Story", "People"]
    },

    "46b": {
      kid: "Nutcracker Story Map",
      dir: "Fill in the story map for <i>The Nutcracker</i>.",
      top: [{ h: "Characters", sub: "" }, { h: "Setting", sub: "where and when" }],
      parts: ["Beginning", "Middle", "End"],
      sample: "Characters: Clara, Drosselmeyer, the Nutcracker/Prince, the Mouse King, the Sugar Plum Fairy. Setting: a house on Christmas Eve, then the Land of Snow and the Land of Sweets. Beginning: the party and the gift. Middle: midnight, the battle, the prince. End: the Land of Sweets and its dances."
    },

    "46c": {
      kid: "What I Know About Ballet",
      dir: "Fill in <b>K</b> and <b>W</b> before the lesson. Fill in <b>L</b> after.",
      cols: [
        { l: "K", h: "What I <b>Know</b>" },
        { l: "W", h: "What I <b>Want</b> to know" },
        { l: "L", h: "What I <b>Learned</b>" }
      ]
    },

    "47a": {
      kid: "Compose the Mouse King's March",
      dir: "Write a 4-measure rhythm for the Mouse King’s army. Use the rhythm bank. Each dot is one beat. Then clap it, or play it on a drum!",
      time: "4/4",
      measures: 4,
      bank: [
        { t: "q", l: "ta · 1 beat" },
        { t: "e2", l: "ti-ti · 1 beat" },
        { t: "h", l: "ta-a · 2 beats" },
        { t: "qr", l: "rest · 1 beat" }
      ],
      checks: ["Every measure has 4 beats", "I clapped it 2 times", "It sounds like marching mice"]
    },

    "47b": {
      kid: "A Tune for the Sugar Plum Fairy",
      dir: "The rhythm is done. Write a letter name under each note — use only <b>C D E G A</b>. End on <b>C</b>. Sing it or play it on a xylophone. Bonus: draw your notes on the staff.",
      time: "4/4",
      r: "q q h | q q q q | e2 e2 h | w ||"
    },

    "47c": {
      kid: "Invent Your Own Notation",
      dir: "Make up a symbol for each move. Then write an 8-beat dance score with your symbols. Can a partner perform it?",
      moves: ["leap", "tiptoe", "spin", "stomp"],
      beats: 8
    },

    "48": {
      kid: "Make Up a Dance",
      dir: "Dancers plan in 8-counts. Draw a stick figure or write a move in each box. End with a révérence (bow)!",
      bank: ["plié", "relevé", "sauté", "arabesque", "pirouette", "chassé", "port de bras", "révérence"],
      rows: ["First 8", "Second 8"]
    },

    "49": {
      kid: "Give Each Character a Sound",
      dir: "Composers often give each character their own sound. Pick an instrument for each character and tell why.",
      head: ["Character", "Instrument", "Fast or slow? Loud or soft?", "Why?"],
      chars: ["Clara", "Mouse King", "Nutcracker Prince", "Drosselmeyer", "Snowflakes"]
    },

    "50": {
      kid: "Design a Costume",
      dir: "Invent a new dancer for the Land of Sweets. Draw the costume on the dancer. Then explain.",
      p1: "My dancer is a ________.",
      pairs: [["fast", "slow"], ["loud", "soft"]],
      p3: "because ________"
    },

    "51": {
      kid: "A Ballet Comic — No Words!",
      dir: "Ballets tell stories without words. Draw a 4-part comic of your favorite part of <i>The Nutcracker</i>. <b>No talking!</b> You may only use music words, like <i>crescendo!</i> or <i>forte!</i>",
      panels: 4
    },

    "52": {
      kid: "A New Dance for the Land of Sweets",
      dir: "Plan a brand-new dance for the Land of Sweets. Then write about it in at least 5 sentences.",
      plan: ["Treat that dances", "Instrument(s)", "Tempo", "Dynamics"],
      lines: 7
    },

    "53": {
      kid: "A Postcard to Tchaikovsky",
      dir: "Write to Mr. Tchaikovsky. Tell him your favorite part of his music and ask him one question.",
      greeting: "Dear Mr. Tchaikovsky,",
      to: ["Mr. P. I. Tchaikovsky", "The Nutcracker Theater", "St. Petersburg, Russia"],
      from: "From,"
    },

    "54": {
      kid: "Design the Program",
      dir: "A program tells the audience about the show. Make one for your own ballet.",
      cover: "Tonight's Ballet",
      fields: [
        "Music by",
        "Dances made up by",
        "Starring",
        "Act I takes place in",
        "Act II takes place in",
        "Best dance to watch for"
      ],
      ticket: ["ADMIT ONE", "Seat ____ Row ____", "Price ________"]
    },

    "55": {
      kid: "Would You Rather…",
      dir: "Circle your choice. Then finish the sentence.",
      items: [
        { a: "dance to <b>fast</b> music", b: "dance to <b>slow</b> music" },
        { a: "be the <b>conductor</b>", b: "be a <b>dancer</b>" },
        { a: "play the <b>celesta</b>", b: "play the <b>tambourine</b>" }
      ],
      frame: "I would rather ______ because _______"
    },

    "56": {
      kid: "Where Do You Stand?",
      dir: "Read each sentence. Put an <b>X</b> on the line to show what you think.",
      scale: ["strongly disagree", "disagree", "not sure", "agree", "strongly agree"],
      items: [
        "Anyone can learn ballet.",
        "Music with no words can still tell a story.",
        "Ballet music should always be slow and quiet.",
        "Watching a ballet in a theater is better than watching it on a screen."
      ],
      after: "Pick one sentence. Why did you put your X there?"
    },

    "57": {
      kid: "Ballet Jobs",
      dir: "It takes many people to put on a ballet. Number these jobs from <b>1</b> (the one you would most like to do) to <b>5</b>.",
      items: [
        { job: "dancer", d: "performs the steps" },
        { job: "conductor", d: "leads the orchestra" },
        { job: "composer", d: "writes the music" },
        { job: "costume designer", d: "creates what the dancers wear" },
        { job: "set designer", d: "creates the scenery" }
      ],
      after: "Why did you choose your #1?"
    },

    "58": {
      kid: "Interview a Classmate",
      dir: "Ask your partner each question. Write their answer.",
      name: "My partner’s name: ________",
      head: ["Question", "My partner said…"],
      items: [
        "What is your favorite Nutcracker dance? Why?",
        "If you could play one instrument in the orchestra, which would it be?",
        "Show me a plié! Did they do it? (✓)",
        "Write your own question: __________"
      ]
    },

    "59": {
      kid: "Build the Measures",
      dir: "Cut out the rhythm cards on the dashed lines. Glue them into the measures so that every measure has <b>exactly 4 beats</b>. Use every card once.",
      time: "4/4",
      measures: 4,
      cards: ["q", "q", "q", "q", "e2", "e2", "e2", "e2", "qr", "qr", "h", "h", "h"]
    },

    "60": {
      kid: "Ballet Flash Cards",
      dir: "Cut out each card on the dashed lines. Fold it on the dotted line so the word is on the front and the meaning is on the back. Quiz a partner!",
      items: [
        { pose: "plie", w: "plié", m: "to bend the knees" },
        { pose: "releve", w: "relevé", m: "to rise up onto the toes" },
        { pose: "saute", w: "sauté", m: "to jump" },
        { pose: "pirouette", w: "pirouette", m: "a spin on one foot" },
        { pose: "arabesque", w: "arabesque", m: "standing on one leg with the other leg stretched behind" },
        { pose: "reverence", w: "révérence", m: "a bow or curtsy at the end of a dance" }
      ]
    },

    "61": {
      kid: "Ballet Fortune Teller",
      dir: "Cut out the square. Turn it over so the words face down. Fold each corner to the middle. Flip it over and fold the corners to the middle again. Fold it in half, slide your fingers in, and play! Spell the word, count the number, then do what it says.",
      corners: ["TUTU", "PLIÉ", "BARRE", "SAUTÉ"],
      fortunes: [
        "Do 3|pliés!",
        "Clap:|ta ta ti-ti ta",
        "Who wrote|The Nutcracker?",
        "Hold a relevé|for 4 counts",
        "Say a word|for FAST",
        "Waltz around:|1-2-3, 1-2-3",
        "Name 2 string|instruments",
        "Take a bow:|révérence!"
      ]
    },

    "62": {
      kid: "Ballet Bingo",
      dir: "Your teacher reads a clue. If the answer is on your card, cover it or color it in. Five in a row — across, down or slanted — wins!",
      header: "DANCE",
      words: [
        { w: "ballet", clue: "a story told with dance" },
        { w: "tutu", clue: "a stiff, puffy skirt" },
        { w: "plié", clue: "to bend" },
        { w: "relevé", clue: "to rise up" },
        { w: "pirouette", clue: "a spin on one foot" },
        { w: "waltz", clue: "a dance in 3" },
        { w: "march", clue: "music for soldiers to step to" },
        { w: "tempo", clue: "how fast music goes" },
        { w: "allegro", clue: "fast and lively" },
        { w: "adagio", clue: "slow" },
        { w: "forte", clue: "loud" },
        { w: "piano", clue: "soft" },
        { w: "crescendo", clue: "getting louder" },
        { w: "celesta", clue: "bell-like keyboard" },
        { w: "harp", clue: "strings plucked at the start of the Waltz of the Flowers" },
        { w: "flute", clue: "high woodwind played across the lips" },
        { w: "conductor", clue: "leader of the orchestra" },
        { w: "orchestra", clue: "big group of musicians" },
        { w: "Clara", clue: "the girl in the story" },
        { w: "Mouse King", clue: "leader of the mice" },
        { w: "Tchaikovsky", clue: "composer of The Nutcracker" },
        { w: "barre", clue: "handrail for warm-ups" },
        { w: "pointe shoes", clue: "shoes for dancing on your toes" },
        { w: "pas de deux", clue: "a dance for two" }
      ]
    },

    "63": {
      kid: "Race to the Land of Sweets",
      dir: "Play with 2–4 players. Roll a die and move. Do what your space says! First to the Land of Sweets wins.",
      spaces: [
        "START",
        "Clap 4 quarter notes: ta ta ta ta",
        "Do 2 pliés",
        "Name a string instrument",
        "Mouse King! Go back 2",
        "Count “5, 6, 7, 8!” like a dancer",
        "Do a pirouette",
        "Snowstorm! Lose a turn",
        "Say a word that means FAST",
        "Hum a waltz: 1-2-3, 1-2-3",
        "Sugar Plum magic! Jump ahead 2",
        "Clap: ti-ti ta",
        "Who wrote The Nutcracker?",
        "Relevé and hold for 4 counts",
        "Say a word that means LOUD",
        "Candy cane slide! Move ahead 1",
        "Name a brass instrument",
        "Clap the rhythm of your name",
        "Take a bow (révérence)",
        "FINISH: the Land of Sweets!"
      ]
    },

    "64": {
      kid: "Our Favorite Dance",
      dir: "Ask your classmates the survey question. Make a tally mark for each vote. Then draw the bar graph.",
      q: "Which Nutcracker dance is your favorite?",
      cats: ["Sugar Plum Fairy", "Trepak", "Waltz of the Flowers", "March", "Reed Flutes"],
      max: 12,
      qs: ["Which choice got the most votes? ______", "How many more votes did it get than the one with the fewest? ____"]
    },

    "65": {
      kid: "How Am I Doing?",
      dir: "Read each sentence. Circle the face that shows how you feel.",
      head: ["I've got it!", "Almost", "Not yet"],
      items: [
        "I can name 3 ballet steps and show them.",
        "I can count a rhythm with quarter notes and eighth notes.",
        "I can explain why a waltz is counted “1-2-3.”",
        "I can name the composer of <i>The Nutcracker</i>.",
        "I can describe music using tempo and dynamics words."
      ]
    },

    "66": {
      kid: "Exit Ticket",
      dir: "Fill this in before you leave. Cut it out and hand it to your teacher.",
      ticket: "ADMIT ONE — out the door",
      rows: [
        { n: 3, s: "things I learned today", lines: 3 },
        { n: 2, s: "ballet or music words I will remember", lines: 1 },
        { n: 1, s: "question I still have", lines: 1 }
      ]
    }
  }
});
