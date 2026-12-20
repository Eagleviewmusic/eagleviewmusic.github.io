/* topics/topics.js — the topics the Worksheet Builder loads, in this order (the first one opens first).

   Each entry is a folder in topics/ that holds <id>.js. Step 1 (Write a topic with AI) adds an entry when
   it saves a topic; "v" is when that file last changed, so browsers fetch the new copy. To take a topic
   out of the app, delete its line (its folder can stay). See topics/HOW-TO-ADD-A-TOPIC.md. */
WS.topicFiles([
  { id: 'ballet', v: '2026-12-16' },
  { id: 'instruments-of-the-orchestra', v: '2026-12-19-193405' },
  { id: 'orchestra-k2', v: '2026-12-20-more' },
  { id: 'great-composers', v: '2026-12-19-200431' },
  { id: 'the-notes-of-the-treble-clef', v: '2026-12-19-201701' },
  { id: 'peter-and-the-wolf', v: '2026-12-19-203052' },
  { id: 'musical-genres', v: '2026-12-19-204222' },
  { id: 'instrument-of-the-orchestra', v: '2026-12-20-093235' }
]);
