/* Ballet Builder: the songs a student can pick.

   To add a song:
     1. Put the file in the songs/ folder (mp3 or m4a).
     2. Add one line below.

   title        what the student sees in the Song menu
   file         where the sound file is
   bpm          the song's tempo, in beats per minute
   offset       seconds from the start of the file to the first beat (0 when the music starts on the beat)
   beatsPerBar  beats in a bar (2 for 2/4, 3 for a waltz, 4 for 4/4)
   countEvery   optional. 1 = the dancer moves to every beat. 2 = to every other beat
                (for a fast song, so the moves are not rushed).
*/
export const SONGS = [
  { id: 'sugar-plum', title: 'Dance of the Sugar Plum Fairy', file: 'songs/sugar-plum-fairy.m4a', bpm: 88, offset: 0.016, beatsPerBar: 2 }
];
