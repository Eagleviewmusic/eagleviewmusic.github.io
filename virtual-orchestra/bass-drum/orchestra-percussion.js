// The Virtual Orchestra: what the percussion share (triangle, woodblocks, castanets, tambourine, timpani, snare drum, xylophone, cymbals).
//
// These instruments have no notes to finger, so instead of a note pad each one has TEN RHYTHMS, one bar long:
// five in 4/4 and five in 6/8, easy at the top. Press one and it plays once; with Repeat on it goes round until Stop.
// This file is the part that is the same for all four: reading a rhythm, drawing it as notation, playing it in
// time on the audio clock, the buttons, the settings panel and the page's scaling. Each instrument's own file
// (triangle.js …) brings its picture, its sound and its ten rhythms, and ends with OrchestraPercussion.start({...}).
//
// Its master is virtual-orchestra/_tools/orchestra-percussion.js; _tools/sync.mjs copies it into each instrument's
// own folder and into each seat. Edit the master, then run the script again.
//
// THE PICTURE is the instrument's flat drawing (its own `art`) or, behind the 3D button, a model that can be turned
// round. The models are not written here: they are percussion-3d.bundle.js, built in percussion-3d/ (see the top of
// percussion-3d.js there) and fetched only when 3D is first switched on. Both pictures are told about every stroke
// in the same words, so an instrument's own file needs nothing extra for 3D.
//
// HOW A RHYTHM IS WRITTEN (the `notes` of a rhythm): notes and rests with a space between them.
//   w h q e s   whole, half, quarter, eighth, sixteenth note      t   one note of an eighth-note triplet
//   q.  e.      a dot makes it half as long again                 rq re rs rh   the same lengths as rests
//   after a slash, how it is played, with commas between:  q/>   e/+   h/roll,cresc
//     >  accent     roll  a roll (three slashes on the stem)     cresc  the roll grows (a hairpin under it)
//     fl  flam: one grace note     dr  drag: two     ru  ruff: three
//     hi lo  which line of a two-line staff (the woodblocks)
//     anything else is the instrument's own (o + kn fi th sh …): its `marks` say what to print over the note,
//     its `rolls` which of them draw as a roll, and its `strokes` what they sound like.
//     st  staccato: the note is stopped short (for the timpani: damped by the fingers straight after)
// A bar must add up: 48 ticks in 4/4, 36 in 6/8 (a quarter note is 12). The page stops with an error if it does not.
//
// THE TIMPANI are the one percussion instrument here with notes. Their file says `pitched: { pitchOf }`, and the
// rhythms are written on a bass staff at whatever notes the four drums are tuned to (engravePitched, below); when a
// pedal changes a note, the file calls app.renotate() and every rhythm is written again. Its other hooks: no3d,
// hall (a number: how much of the orchestra's hall this instrument gets at the same Room setting; 1 unless said),
// tipText(r), hint, settingsHtml + refreshSettings(panel), ready(app), and for its 3D model ready3d(view) (called once
// the model is there) and part3d(id) (a part of the model that is not struck was pressed: a pedal).
// The xylophone's 3D hooks: part3d(id, slide) is how its bars are played (slide: the press has slid on from another
// bar), pictured(on, view) is told whenever the picture changes (on: the 3D model is the one showing), and hint3d
// is what to say about the model in place of "drag the instrument to turn it round".
//
// THE SNARE DRUM's one hook of its own: `heads: { mod: 'x' }` (notes with that mark are written as an x: played on
// the rim). How the drum is set (snares on or off, sticks or brushes, …) is the player's choice, never a rhythm's:
// every rhythm plays on the drum as it stands. When the brushes are picked up it calls app.renotate(), which also
// shows the rhythm's words again (its tipText says what the same notes mean for brushes).
//
// THE XYLOPHONE has whole tunes' worth of notes, chords and stickings, so it draws its own notation: `notate(r)`
// (it borrows the glyphs from here: OrchestraPercussion.GLYPHS, .glyph, .SS, .GS). It also has TWO sets of ten
// examples, one for two mallets and one for four: each rhythm says its `slot` (0 to 9: its key and its number), and
// `shown(r)` says whether it is on the page now; when the player picks up the other mallets the file calls
// app.reshow(). Instruments without these hooks are untouched: slot = the rhythm's place in the list, all shown.
//
// THE CYMBALS are two instruments on one page (a suspended cymbal and a pair of crash cymbals), each with its own ten
// examples (set by `shown` and `slot`, like the xylophone's) and its own ways to strike: `padShown(p)` says which of
// the `pads` are on the page now (the others' buttons hide and their keys are free); app.reshow() looks again.
// Their notation adds three things any instrument may use:
//   a mark whose value in `marks` is 'lv'   a short open tie after the note: let it ring (laissez vibrer)
//   dim                                      a hairpin that closes: it fades (cresc is the one that opens)
//   `under: { p: 'p', ff: 'ff' }`            marks printed UNDER the staff, as dynamics are
(function (global) {
  'use strict';

  // Leland music glyphs (SIL Open Font Licence), 360 units to a staff space: the same as the other virtual
  // instruments. Copied from notation assets/glyphs-leland.js (only the ones a rhythm needs).
  const GLYPHS = {
    noteheadWhole: { w: 537, h: 389, x0: 0, y0: -196, d: 'M 269 -196 C 71 -196 0 -95 0 -1 C 0 92 71 193 269 193 C 468 193 537 92 537 -1 C 537 -95 468 -196 269 -196 Z M 343 138 C 325 144 302 147 281 147 C 240 147 213 135 194 99 C 176 63 150 -29 148 -68 C 145 -107 160 -130 194 -141 C 212 -147 235 -150 256 -150 C 297 -150 323 -141 343 -102 C 363 -63 389 29 389 65 C 389 102 377 128 343 138 Z' },
    noteheadHalf: { w: 468, h: 382, x0: 0, y0: -190, d: 'M 307 -190 C 167 -190 0 -73 0 60 C 0 122 45 192 161 192 C 311 192 468 69 468 -58 C 468 -143 396 -190 307 -190 Z M 268 63 C 264 66 158 124 108 124 C 60 124 50 85 50 72 C 50 12 194 -59 200 -62 C 206 -65 308 -122 360 -122 C 395 -122 418 -102 418 -71 C 418 -9 272 60 268 63 Z' },
    noteheadBlack: { w: 468, h: 382, x0: 0, y0: -190, d: 'M 0 60 C 0 122 45 192 161 192 C 311 192 468 69 468 -58 C 468 -143 396 -190 307 -190 C 167 -190 0 -72 0 60 Z' },
    flag8thUp: { w: 416, h: 1193, x0: 0, y0: -17, d: 'M 0 327 C 0 331 1 338 12 343 C 73 363 197 441 291 600 C 317 645 359 707 359 827 C 359 930 331 1037 294 1140 C 291 1149 288 1156 289 1162 C 289 1168 291 1172 297 1175 C 300 1176 302 1176 304 1176 C 314 1176 321 1171 327 1161 C 395 1041 418 888 416 798 C 416 791 416 786 416 780 C 409 595 302 458 302 458 C 307 458 170 281 131 220 C 78 138 53 56 50 50 C 49 46 36 -6 36 -6 C 35 -12 27 -17 19 -17 C 9 -17 0 -9 0 1 Z' },
    flag16thUp: { w: 402, h: 1198, x0: 0, y0: -17, d: 'M 301 681 C 262 631 219 585 148 514 C 92 458 66 409 56 372 C 55 364 53 354 52 343 C 125 343 219 442 271 510 C 327 583 340 641 340 696 C 340 710 338 724 337 739 C 325 716 312 697 301 681 Z M 0 549 C 0 553 12 559 22 563 C 59 576 171 648 258 776 C 307 850 318 901 318 950 C 318 959 318 966 317 975 C 317 1009 307 1083 285 1140 C 284 1148 279 1156 279 1164 C 279 1169 282 1175 289 1179 C 292 1181 294 1181 297 1181 C 307 1181 312 1169 318 1161 C 344 1120 382 1043 382 962 C 382 920 379 886 374 855 C 389 802 402 749 402 678 C 402 603 382 536 333 471 C 265 382 192 307 137 228 C 82 148 42 -0 42 -0 C 39 -10 37 -17 22 -17 C 4 -17 0 -10 0 -0 Z' },
    restHalf: { w: 468, h: 196, x0: 0, y0: -190, d: 'M 0 -14 C 0 6 0 6 20 6 L 448 6 C 468 6 468 6 468 -14 L 468 -170 C 468 -190 468 -190 448 -190 L 20 -190 C 0 -190 0 -190 0 -170 Z' },
    restQuarter: { w: 338, h: 1054, x0: 0, y0: -577, d: 'M 331 239 C 330 238 327 235 323 229 L 157 24 C 156 23 154 19 154 16 C 154 12 156 6 157 3 L 304 -219 C 305 -222 307 -226 307 -229 L 307 -242 C 307 -246 305 -251 302 -253 L 69 -569 C 69 -569 63 -577 55 -577 C 50 -577 48 -576 43 -573 C 37 -569 36 -563 36 -559 C 36 -550 40 -543 40 -543 L 150 -393 C 153 -389 154 -383 154 -376 C 154 -370 153 -363 150 -359 L 4 -137 C 3 -134 1 -128 1 -125 L 1 -112 C 1 -108 3 -104 6 -101 L 167 99 C 161 98 148 95 131 95 C 107 95 75 101 49 124 C 17 153 0 193 0 229 C 0 249 4 269 16 285 C 46 331 154 468 154 468 C 154 468 161 477 171 477 C 174 477 177 477 180 474 C 187 468 190 462 190 456 C 190 451 187 446 186 444 C 181 436 135 353 135 353 C 135 353 125 333 125 307 C 125 288 131 265 150 246 C 167 229 187 223 206 223 C 225 223 240 229 252 236 L 308 272 C 308 272 314 275 320 275 C 325 275 330 274 334 268 C 337 262 338 259 338 255 C 338 251 337 248 334 243 Z' },
    rest8th: { w: 397, h: 661, x0: 0, y0: -294, d: 'M 384 -292 C 383 -292 380 -294 379 -294 C 370 -294 363 -289 360 -282 C 354 -274 310 -189 245 -141 C 226 -127 203 -117 180 -112 C 196 -131 206 -154 206 -181 C 206 -238 160 -284 104 -284 C 46 -284 0 -238 0 -181 C 0 -137 27 -101 65 -85 C 86 -75 115 -68 144 -68 C 186 -68 230 -81 269 -109 C 287 -122 304 -140 320 -157 L 156 356 L 194 367 L 396 -268 C 397 -269 397 -272 397 -275 C 397 -282 393 -288 384 -292 Z' },
    rest16th: { w: 494, h: 1024, x0: 1, y0: -294, d: 'M 494 -268 C 495 -271 495 -272 495 -275 C 495 -282 491 -289 482 -292 C 480 -294 477 -294 475 -294 C 467 -294 461 -289 456 -282 C 422 -213 364 -135 285 -115 C 302 -135 310 -158 310 -184 C 310 -240 259 -284 203 -284 C 145 -281 104 -233 104 -177 C 105 -134 134 -98 171 -84 C 197 -72 225 -69 252 -69 C 324 -72 380 -108 423 -164 L 423 -164 L 359 65 C 338 132 256 226 183 245 C 199 225 207 200 207 176 C 207 118 158 76 102 76 C 45 76 1 125 1 183 C 1 226 32 262 69 275 C 96 287 121 289 150 289 C 222 287 278 251 321 194 L 174 720 L 213 730 Z' },
    timeSig4: { w: 616, h: 716, x0: 20, y0: -359, d: 'M 300 183 L 300 289 L 180 289 C 170 289 160 298 160 310 L 160 337 C 160 348 170 357 180 357 L 616 357 C 628 357 636 348 636 337 L 636 310 C 636 298 628 289 616 289 L 487 289 L 487 183 L 616 183 C 628 183 636 173 636 161 L 636 134 C 636 124 628 114 616 114 L 487 114 L 487 -115 C 487 -124 482 -131 477 -134 L 459 -143 C 456 -144 455 -144 452 -144 C 451 -144 451 -144 449 -144 C 445 -144 439 -143 436 -140 L 305 -20 C 301 -16 300 -10 300 -4 L 300 114 L 132 114 C 132 114 294 -59 464 -287 C 469 -294 471 -301 471 -307 C 471 -314 468 -320 467 -321 L 435 -353 C 431 -356 426 -359 420 -359 C 412 -359 217 -359 206 -359 C 196 -359 189 -350 187 -341 C 187 -341 180 -235 143 -118 C 105 -1 62 71 24 124 C 24 124 20 131 20 140 C 20 143 20 145 22 148 C 26 158 36 174 36 174 C 36 174 39 183 52 183 Z' },
    timeSig6: { w: 535, h: 704, x0: 22, y0: -353, d: 'M 356 -69 C 268 -69 236 -43 216 -22 C 212 -52 209 -75 209 -98 C 209 -121 212 -141 216 -167 C 225 -220 261 -287 338 -287 C 374 -287 396 -275 410 -259 C 380 -246 356 -207 356 -174 C 356 -122 396 -82 448 -82 C 500 -82 541 -122 541 -174 L 541 -177 C 541 -177 541 -177 541 -179 C 541 -192 539 -213 533 -225 C 514 -276 454 -353 310 -353 C 180 -353 86 -229 58 -163 C 43 -128 22 -58 22 23 C 22 111 46 210 131 285 C 215 348 268 351 318 351 C 369 351 557 292 557 125 C 557 -16 446 -69 356 -69 Z M 302 291 C 255 291 216 226 216 145 C 216 65 255 -1 302 -1 C 350 -1 390 65 390 145 C 390 226 350 291 302 291 Z' },
    timeSig8: { w: 544, h: 711, x0: 22, y0: -354, d: 'M 467 -26 C 514 -62 547 -108 547 -166 C 547 -269 433 -354 294 -354 C 154 -354 40 -269 40 -166 C 40 -108 55 -56 122 -13 C 58 24 22 78 22 147 C 22 264 144 357 294 357 C 444 357 566 264 566 147 C 566 78 541 13 467 -26 Z M 294 276 C 202 276 122 226 122 145 C 122 49 197 26 197 26 C 295 59 435 108 435 187 C 435 226 384 276 294 276 Z M 386 -65 C 288 -96 180 -144 180 -209 C 180 -265 232 -288 294 -288 C 383 -288 444 -246 444 -180 C 444 -111 412 -78 386 -65 Z' },
    articAccentAbove: { w: 520, h: 338, x0: 0, y0: -338, d: 'M 26 -337 C 24 -337 22 -338 20 -338 C 9 -338 0 -330 0 -318 L 0 -285 C 0 -276 7 -269 14 -266 L 323 -170 L 14 -72 C 7 -69 0 -62 0 -53 L 0 -20 C 0 -9 9 -0 20 -0 C 22 -0 24 -1 26 -1 L 505 -150 C 513 -153 520 -161 520 -170 C 520 -179 513 -186 505 -189 Z' },
    // for a pitched instrument (the timpani): the bass clef, accidentals, down-stem flags, the staccato dot
    fClef: { w: 956, h: 1249, x0: 0, y0: -361, d: 'M 366 -361 C 256 -361 168 -298 167 -298 C 84 -236 50 -163 37 -112 C 30 -86 27 -60 27 -36 C 27 -1 33 30 46 58 C 63 96 96 124 140 138 C 157 144 176 147 194 147 C 226 147 259 138 287 122 C 331 98 359 46 359 -10 C 359 -60 333 -107 289 -134 C 259 -154 230 -160 206 -160 C 189 -160 173 -157 160 -153 C 145 -147 121 -132 109 -122 C 114 -150 131 -192 147 -215 C 163 -238 194 -266 219 -279 C 255 -300 301 -308 351 -308 C 498 -308 570 -190 570 52 C 570 186 520 314 477 399 C 429 494 366 585 310 635 C 160 772 19 837 17 837 C 17 837 0 847 0 864 C 0 867 1 868 1 871 C 6 886 19 888 27 888 C 29 888 33 887 35 887 C 36 887 200 819 331 717 C 405 664 471 606 528 544 C 580 488 625 428 661 367 C 724 259 760 147 760 50 C 760 -69 729 -168 670 -239 C 602 -320 500 -361 366 -361 Z M 818 -179 C 818 -138 850 -107 887 -107 C 924 -107 956 -138 956 -179 C 956 -219 924 -252 887 -252 C 850 -252 818 -219 818 -179 Z M 818 177 C 818 217 850 251 887 251 C 924 251 956 217 956 177 C 956 137 924 104 887 104 C 850 104 818 137 818 177 Z' },
    accidentalSharp: { w: 351, h: 961, x0: 0, y0: -481, d: 'M 336 -151 C 344 -153 351 -163 351 -171 L 351 -256 C 351 -268 343 -276 331 -276 C 330 -276 330 -276 328 -276 L 281 -266 L 281 -481 L 240 -481 L 240 -258 L 112 -232 L 112 -435 L 72 -435 L 72 -223 L 16 -212 C 7 -210 0 -200 0 -192 L 0 -189 L 0 -105 L 0 -108 C 0 -96 9 -88 20 -88 C 22 -88 23 -88 24 -88 L 72 -98 L 72 140 L 16 151 C 7 153 0 163 0 171 L 0 255 C 0 266 9 275 20 275 C 22 275 23 275 24 275 L 72 265 L 72 480 L 112 480 L 112 256 L 240 230 L 240 433 L 281 433 L 281 222 L 336 212 C 344 210 351 200 351 192 L 351 107 C 351 95 343 86 331 86 C 330 86 330 86 328 86 L 281 96 L 281 -141 Z M 112 -107 L 240 -132 L 240 105 L 112 132 Z' },
    accidentalFlat: { w: 292, h: 905, x0: 0, y0: -652, d: 'M 289 -114 C 281 -170 246 -223 173 -223 C 101 -223 59 -179 52 -170 L 58 -632 C 58 -644 49 -652 37 -652 L 20 -652 C 9 -652 0 -644 0 -632 L 7 233 C 7 245 16 253 27 253 C 30 253 36 252 39 251 C 45 248 138 202 216 114 C 271 52 292 -19 292 -78 C 292 -91 291 -102 289 -114 Z M 190 -58 C 190 -36 184 30 148 85 C 124 122 75 161 48 183 L 52 -98 C 55 -111 76 -153 134 -153 C 186 -153 190 -104 190 -73 C 190 -66 190 -62 190 -58 Z' },
    accidentalNatural: { w: 246, h: 933, x0: 0, y0: -468, d: 'M 239 -264 C 236 -266 232 -268 228 -268 C 226 -268 223 -266 222 -266 L 40 -216 L 40 -468 L 0 -468 L 0 245 C 0 256 9 264 20 264 C 22 264 24 264 26 264 L 207 213 L 207 465 L 246 465 C 246 226 246 -1 246 -248 C 246 -253 243 -261 239 -264 Z M 40 140 L 40 -96 L 207 -144 L 207 94 Z' },
    flag8thDown: { w: 445, h: 1193, x0: 0, y0: -1176, d: 'M 0 -1 C 0 9 9 17 19 17 C 26 17 35 12 36 6 C 36 4 49 -46 50 -50 C 52 -56 65 -111 117 -196 C 173 -289 259 -357 331 -458 C 402 -559 445 -654 445 -780 C 445 -912 415 -1021 338 -1161 C 334 -1171 325 -1176 317 -1176 C 314 -1176 311 -1176 310 -1175 C 302 -1172 300 -1166 300 -1158 C 300 -1153 301 -1146 304 -1140 C 361 -1007 384 -930 384 -827 C 384 -707 343 -645 317 -600 C 223 -441 72 -363 12 -343 C 1 -338 0 -331 0 -327 Z' },
    flag16thDown: { w: 445, h: 1193, x0: 0, y0: -1156, d: 'M 53 -346 C 55 -353 56 -359 56 -363 C 66 -399 78 -452 163 -517 C 246 -582 346 -662 384 -732 C 382 -621 354 -552 317 -503 C 229 -395 122 -364 53 -346 Z M 0 14 C 0 26 10 37 22 37 C 33 37 40 26 43 14 C 65 -134 109 -177 167 -232 C 243 -305 445 -416 445 -683 C 445 -730 441 -783 432 -837 C 438 -855 441 -881 441 -919 C 441 -1032 374 -1112 327 -1149 C 321 -1153 312 -1156 304 -1156 C 298 -1156 292 -1155 287 -1152 C 281 -1149 279 -1148 279 -1145 C 279 -1140 288 -1135 294 -1129 C 344 -1076 382 -1027 382 -930 C 382 -912 380 -893 374 -876 L 373 -871 C 373 -871 373 -871 373 -871 C 366 -842 350 -815 327 -789 C 226 -672 86 -612 22 -598 C 12 -593 0 -562 0 -559 Z' },
    articStaccatoAbove: { w: 113, h: 113, x0: 0, y0: -112, d: 'M 16 -16 C 39 6 73 6 96 -16 C 118 -39 118 -73 96 -95 C 73 -118 39 -118 16 -95 C -6 -73 -6 -39 16 -16 Z' },
  };

  const SS = 7, GS = SS / 360;           // a staff space in the notation's own pixels
  const INK = '#1f2937';
  const TICKS = { w: 48, h: 24, q: 12, e: 6, s: 3, t: 4 };
  const METERS = {
    '4/4': { bar: 48, beat: 12, beats: 4, top: '4', bottom: '4', say: 'four beats in a bar' },
    '6/8': { bar: 36, beat: 18, beats: 2, top: '6', bottom: '8', say: 'two big beats, three eighth notes in each' },
  };
  const GRACES = { fl: 1, dr: 2, ru: 3 };
  const LEAD = 0.045;                    // the picture starts moving this long before the sound, so a stick lands on time
  const KEYS = '1234567890';
  const f = v => Math.round(v * 100) / 100;
  const sum = (list, fn) => list.reduce((a, x) => a + fn(x), 0);

  // ---------- reading a rhythm ----------
  function parseRhythm(r) {
    const meter = METERS[r.meter];
    if (!meter) throw new Error(`"${r.name}": no such meter as ${r.meter}`);
    let at = 0;
    const events = r.notes.trim().split(/\s+/).map((tok, i) => {
      const [head, how] = tok.split('/');
      const m = /^(r?)([whqest])(\.?)$/.exec(head);
      if (!m) throw new Error(`"${r.name}": cannot read "${tok}"`);
      const e = { i, rest: !!m[1], base: m[2], dotted: !!m[3], dur: TICKS[m[2]] * (m[3] ? 1.5 : 1), at, mods: new Set(how ? how.split(',') : []) };
      at += e.dur;
      return e;
    });
    if (at !== meter.bar) throw new Error(`"${r.name}" adds up to ${at} ticks; a ${r.meter} bar has ${meter.bar}`);
    return events;
  }

  // ---------- drawing a rhythm ----------
  function glyph(name, x, y, scale, cls) {
    return `<path${cls ? ` class="${cls}"` : ''} fill="currentColor" d="${GLYPHS[name].d}" transform="translate(${f(x)} ${f(y)}) scale(${(GS * (scale || 1)).toFixed(5)})"/>`;
  }
  const graceCount = e => e.rest ? 0 : Math.max(0, ...Object.keys(GRACES).map(k => e.mods.has(k) ? GRACES[k] : 0));

  // One bar on a one-line staff (or two lines: `staff: 2`, high notes on the top line). Each note or rest is a
  // <g class="ev" data-i>, so the one that is sounding can light up.
  function engrave(r, inst) {
    const W = 268, H = 86, two = inst.staff === 2, meter = METERS[r.meter], ev = r.events;
    const lines = two ? [49, 63] : [55], midY = two ? 56 : 55, stemTop = lines[0] - 23.5;
    const marks = inst.marks || {}, rollMods = inst.rolls || ['roll'];
    const isRoll = e => rollMods.some(m => e.mods.has(m));
    // what is printed under the staff at a note (a dynamic: p, ff …), and how wide it is
    const under = inst.under || {};
    const underOf = e => { let t = ''; if (e && !e.rest) e.mods.forEach(m => { if (under[m]) t = under[m]; }); return t; };
    const underW = e => underOf(e).length * 6.4;

    // where each one sits: a longer note gets more room, and the bar is stretched to fill the staff
    const X0 = 42, X1 = W - 13;
    const pre = e => graceCount(e) ? graceCount(e) * 6.5 + 2 : 0, post = e => 11 * Math.pow(e.dur / 3, 0.55);
    const stretch = (X1 - X0 - sum(ev, pre)) / sum(ev, post);
    let x = X0;
    ev.forEach(e => {
      x += pre(e); e.x = x; x += post(e) * stretch;
      if (e.rest) return;
      e.y = two && e.mods.has('lo') ? lines[1] : lines[0];
      e.head = e.base === 'w' ? 'noteheadWhole' : e.base === 'h' ? 'noteheadHalf' : 'noteheadBlack';
      e.hw = GLYPHS[e.head].w * GS;
      e.cross = !!inst.heads && [...e.mods].some(m => inst.heads[m] === 'x');   // written as an x (on the rim)
      e.sx = e.x + e.hw - 0.55;          // its stem
      e.beamed = e.tuplet = false;
    });

    // beams: the short notes of one beat join up; a rest or a longer note breaks the beam
    let beams = '';
    const runs = [];
    let run = null;
    ev.forEach(e => {
      const g = Math.floor(e.at / meter.beat);
      if (!e.rest && e.dur < 12) { if (run && run.g === g) run.ev.push(e); else runs.push(run = { g, ev: [e] }); }
      else run = null;
    });
    const bar = (x1, x2, y) => `<rect x="${f(x1 - 0.55)}" y="${f(y)}" width="${f(x2 - x1 + 1.1)}" height="3.3"/>`;
    runs.forEach(({ ev: n }) => {
      if (n.length < 2) return;
      n.forEach(e => { e.beamed = true; });
      beams += bar(n[0].sx, n[n.length - 1].sx, stemTop);
      n.forEach((e, j) => {              // the sixteenths' second beam, or a stub towards a neighbour
        if (e.dur > 3) return;
        const next = n[j + 1], prev = n[j - 1];
        if (next && next.dur <= 3) beams += bar(e.sx, next.sx, stemTop + 5);
        else if (!(prev && prev.dur <= 3)) beams += prev ? bar(e.sx - 5.5, e.sx, stemTop + 5) : bar(e.sx, e.sx + 5.5, stemTop + 5);
      });
      if (n.every(e => e.base === 't')) {
        n.forEach(e => { e.tuplet = true; });
        beams += `<text x="${f((n[0].sx + n[n.length - 1].sx) / 2)}" y="${f(stemTop - 3)}" font-family="Georgia, 'Times New Roman', serif" font-size="10.5" font-style="italic" font-weight="bold" text-anchor="middle" stroke="none">3</text>`;
      }
    });

    let notes = '';
    ev.forEach((e, idx) => {
      let g = '';
      if (e.rest) {
        const name = { w: 'restHalf', h: 'restHalf', q: 'restQuarter', e: 'rest8th', s: 'rest16th', t: 'rest8th' }[e.base], G = GLYPHS[name];
        // a half rest sits on the line; the others are centred on it
        g += glyph(name, e.x - G.x0 * GS, name === 'restHalf' ? midY - (G.y0 + G.h) * GS : midY - (G.y0 + G.h / 2) * GS);
        if (e.dotted) g += `<circle cx="${f(e.x + G.w * GS + 3.2)}" cy="${f(midY - SS / 2)}" r="1.55" fill="currentColor"/>`;
      } else {
        const y = e.y, sx = e.sx, cx = e.x + e.hw / 2, stem = e.base !== 'w';
        g += e.cross ? `<path class="head-x" d="M${f(e.x + 1)},${f(y - 3.3)}L${f(e.x + e.hw - 1)},${f(y + 3.3)}M${f(e.x + 1)},${f(y + 3.3)}L${f(e.x + e.hw - 1)},${f(y - 3.3)}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" fill="none"/>` : glyph(e.head, e.x, y, 1, 'head');
        if (stem) g += `<line x1="${f(sx)}" y1="${f(y - (e.cross ? 3.3 : 1.2))}" x2="${f(sx)}" y2="${f(stemTop)}" stroke="currentColor" stroke-width="1.1"/>`;
        if (stem && !e.beamed && e.dur < 12) g += glyph(e.dur <= 3 ? 'flag16thUp' : 'flag8thUp', sx - 0.55, stemTop);
        if (e.dotted) g += `<circle cx="${f(e.x + e.hw + 3.4)}" cy="${f(y - SS / 2)}" r="1.55" fill="currentColor"/>`;
        if (isRoll(e)) {                 // three slashes through the stem (over the note, when it has no stem)
          const rx = stem ? sx : cx, ry = stem ? y - 13.2 : y - 12;
          g += `<path d="${[-3.7, 0, 3.7].map(d => `M${f(rx - 4.6)},${f(ry + d + 1.7)}L${f(rx + 4.6)},${f(ry + d - 1.7)}`).join('')}" stroke="currentColor" stroke-width="2.1" fill="none"/>`;
        }
        // grace notes: small, just before the note; one has a slash through it, two or three share a double beam
        const n = graceCount(e);
        for (let j = 0; j < n; j++) {
          const gx = e.x - 3 - (n - j) * 6.5, gsx = gx + 5.2;
          g += glyph('noteheadBlack', gx, y, 0.62) + `<line x1="${f(gsx)}" y1="${f(y - 0.8)}" x2="${f(gsx)}" y2="${f(y - 15)}" stroke="currentColor" stroke-width="0.85"/>`;
          if (n === 1) g += glyph('flag8thUp', gsx - 0.4, y - 15, 0.62) + `<path d="M${f(gsx - 3.6)},${f(y - 5.6)}L${f(gsx + 4.6)},${f(y - 11.4)}" stroke="currentColor" stroke-width="0.9" fill="none"/>`;
          else if (j === n - 1) {
            const first = e.x - 3 - n * 6.5 + 5.2;
            g += `<rect x="${f(first - 0.4)}" y="${f(y - 15)}" width="${f(gsx - first + 0.8)}" height="1.7" fill="currentColor"/><rect x="${f(first - 0.4)}" y="${f(y - 12.2)}" width="${f(gsx - first + 0.8)}" height="1.7" fill="currentColor"/>`;
          }
        }
        // what is printed over the note: the instrument's own marks first, the accent on top
        let my = (stem ? stemTop - 5 : y - 22) - (e.tuplet ? 9 : 0);
        e.mods.forEach(m => {
          const mark = marks[m];
          if (!mark) return;
          if (mark === 'lv') {           // let it ring: a short open tie from the notehead, curving away from the stem
            const x1 = e.x + e.hw + (e.dotted ? 1.2 : 1.6), x2 = x1 + 10.5, ty = y + 3.1;
            g += `<path d="M${f(x1)},${f(ty)}Q${f((x1 + x2) / 2)},${f(ty + 7.4)} ${f(x2)},${f(ty)}Q${f((x1 + x2) / 2)},${f(ty + 5)} ${f(x1)},${f(ty)}Z" fill="currentColor" stroke="currentColor" stroke-width=".35" stroke-linejoin="round"/>`;
            return;
          }
          if (mark === 'o') g += `<circle cx="${f(cx)}" cy="${f(my - 3.3)}" r="3" fill="none" stroke="currentColor" stroke-width="1.25"/>`;
          else if (mark === '+') g += `<path d="M${f(cx - 3.6)},${f(my - 3.3)}h7.2M${f(cx)},${f(my - 6.9)}v7.2" stroke="currentColor" stroke-width="1.5" fill="none"/>`;
          else {
            const word = mark.length > 2;
            g += `<text x="${f(cx)}" y="${f(my)}" font-family="${word ? "Georgia, 'Times New Roman', serif" : 'Arial, Helvetica, sans-serif'}" font-size="${word ? 9.5 : 9}" font-weight="bold"${word ? ' font-style="italic"' : ''} text-anchor="middle" fill="currentColor">${mark}</text>`;
          }
          my -= 10;
        });
        if (e.mods.has('>')) { const G = GLYPHS.articAccentAbove; g += glyph('articAccentAbove', cx - G.w * GS / 2, my + 0.5); }
        // under the staff: a dynamic, and a hairpin from this note to the next one (cresc opens, dim closes);
        // the hairpin starts after this note's dynamic and stops short of the next note's
        const dyn = underOf(e);
        if (dyn) g += `<text x="${f(cx)}" y="${H - 4.6}" font-family="Georgia, 'Times New Roman', serif" font-size="12.5" font-style="italic" font-weight="bold" text-anchor="middle" fill="currentColor">${dyn}</text>`;
        const opens = e.mods.has('cresc'), closes = !opens && e.mods.has('dim');
        if (opens || closes) {
          const next = ev[idx + 1], yc = H - 9;
          const x1 = dyn ? cx + underW(e) / 2 + 3 : e.x;
          const x2 = (next ? next.x - pre(next) - 4 - Math.max(0, underW(next) / 2 - 1.5) : X1);
          g += opens ? `<path d="M${f(x2)},${f(yc - 3.6)}L${f(x1)},${yc}L${f(x2)},${f(yc + 3.6)}" stroke="currentColor" stroke-width="1" fill="none"/>`
            : `<path d="M${f(x1)},${f(yc - 3.6)}L${f(x2)},${yc}L${f(x1)},${f(yc + 3.6)}" stroke="currentColor" stroke-width="1" fill="none"/>`;
        }
      }
      notes += `<g class="ev" data-i="${e.i}">${g}</g>`;
    });

    const top = two ? lines[0] : midY - SS, bottom = two ? lines[1] : midY + SS;
    const sig = (d, cy) => { const G = GLYPHS['timeSig' + d]; return `<path d="${G.d}" transform="translate(${f(27 - (G.x0 + G.w / 2) * GS)} ${f(cy - (G.y0 + G.h / 2) * GS)}) scale(${GS.toFixed(5)})"/>`; };
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="1" fill="none">${lines.map(y => `<line x1="3" y1="${y}" x2="${W - 3}" y2="${y}"/>`).join('')}<line x1="${W - 3.5}" y1="${top}" x2="${W - 3.5}" y2="${bottom}"/></g>
      <g fill="${INK}"><rect x="7" y="${midY - SS}" width="2.5" height="${2 * SS}"/><rect x="11.6" y="${midY - SS}" width="2.5" height="${2 * SS}"/>${sig(meter.top, midY - SS)}${sig(meter.bottom, midY + SS)}${beams}</g>
      ${notes}</svg>`;
  }

  // ---------- drawing a rhythm with notes in it (the timpani) ----------
  // The same bar on a five-line bass staff. Which drum plays a note is in the rhythm (d32 d29 d26 d23); WHAT NOTE that is
  // comes from the instrument at the moment it is drawn: inst.pitched.pitchOf(e) -> { letter: 'G', oct: 2, acc: '' | '#' | 'b' }.
  // So when a drum is tuned to another note, the page draws every rhythm again (renotate) and the notes move.
  // Engraved as a part would be: stems by where the notes sit, accidentals once a bar, dots and accents on the
  // notehead side, ledger lines if a note ever needs one.
  const LETTERS = 'CDEFGAB';
  const ACC_GLYPH = { '#': 'accidentalSharp', b: 'accidentalFlat', n: 'accidentalNatural' };
  function engravePitched(r, inst) {
    const W = 268, H = 86, meter = METERS[r.meter], ev = r.events;
    const MID = 45, yOf = pos => MID - pos * SS / 2;            // pos: steps from the middle line (D3 on the bass staff)
    const TOP = yOf(4), BOT = yOf(-4), STEM = 3.5 * SS;
    const isRoll = e => (inst.rolls || ['roll']).some(m => e.mods.has(m));

    // where each note sits, and the accidentals it needs (one carries on to the end of the bar)
    const held = {};
    ev.forEach(e => {
      if (e.rest) return;
      const p = inst.pitched.pitchOf(e), acc = p.acc || '';
      e.pos = p.oct * 7 + LETTERS.indexOf(p.letter) - 22;
      e.y = yOf(e.pos);
      e.acc = acc === (held[e.pos] || '') ? '' : (acc || 'n');
      held[e.pos] = acc;
    });
    const accW = e => e.acc ? GLYPHS[ACC_GLYPH[e.acc]].w * GS + 2.4 : 0;

    const X0 = 47, X1 = W - 13;
    const pre = e => (graceCount(e) ? graceCount(e) * 6.5 + 2 : 0) + accW(e), post = e => 11 * Math.pow(e.dur / 3, 0.55);
    const stretch = (X1 - X0 - sum(ev, pre)) / sum(ev, post);
    let x = X0;
    ev.forEach(e => {
      x += pre(e); e.x = x; x += post(e) * stretch;
      if (e.rest) return;
      e.head = e.base === 'w' ? 'noteheadWhole' : e.base === 'h' ? 'noteheadHalf' : 'noteheadBlack';
      e.hw = GLYPHS[e.head].w * GS;
      e.up = e.pos < 0;                  // below the middle line: stem up
      e.beamed = e.tuplet = false;
    });

    // beams: the short notes of one beat join; the note furthest from the middle line decides which way they all go
    const runs = [];
    let run = null;
    ev.forEach(e => {
      const g = Math.floor(e.at / meter.beat);
      if (!e.rest && e.dur < 12) { if (run && run.g === g) run.ev.push(e); else runs.push(run = { g, ev: [e] }); }
      else run = null;
    });
    let beams = '';
    const bar = (x1, x2, y) => `<rect x="${f(x1 - 0.55)}" y="${f(y)}" width="${f(x2 - x1 + 1.1)}" height="3.3"/>`;
    ev.forEach(e => { if (!e.rest) { e.sx = e.up ? e.x + e.hw - 0.55 : e.x + 0.55; e.end = e.up ? e.y - STEM : e.y + STEM; } });
    runs.forEach(({ ev: n }) => {
      if (n.length < 2) return;
      const above = Math.max(...n.map(e => Math.max(0, e.pos))), below = Math.max(...n.map(e => Math.max(0, -e.pos)));
      const up = below > above;
      const end = up ? Math.min(...n.map(e => e.y)) - STEM : Math.max(...n.map(e => e.y)) + STEM;
      n.forEach(e => { e.beamed = true; e.up = up; e.sx = up ? e.x + e.hw - 0.55 : e.x + 0.55; e.end = end; });
      const y1 = up ? end : end - 3.3, y2 = up ? end + 5 : end - 8.3;      // the main beam, and where a second one goes
      beams += bar(n[0].sx, n[n.length - 1].sx, y1);
      n.forEach((e, j) => {
        if (e.dur > 3) return;
        const next = n[j + 1], prev = n[j - 1];
        if (next && next.dur <= 3) beams += bar(e.sx, next.sx, y2);
        else if (!(prev && prev.dur <= 3)) beams += prev ? bar(e.sx - 5.5, e.sx, y2) : bar(e.sx, e.sx + 5.5, y2);
      });
      if (n.every(e => e.base === 't')) {
        n.forEach(e => { e.tuplet = true; });
        beams += `<text x="${f((n[0].sx + n[n.length - 1].sx) / 2)}" y="${f(up ? end - 3 : end + 10.5)}" font-family="Georgia, 'Times New Roman', serif" font-size="10.5" font-style="italic" font-weight="bold" text-anchor="middle" stroke="none">3</text>`;
      }
    });

    let notes = '';
    ev.forEach((e, idx) => {
      let g = '';
      if (e.rest) {
        const name = { w: 'restHalf', h: 'restHalf', q: 'restQuarter', e: 'rest8th', s: 'rest16th', t: 'rest8th' }[e.base], G = GLYPHS[name];
        g += glyph(name, e.x - G.x0 * GS, name === 'restHalf' ? MID - (G.y0 + G.h) * GS : MID - (G.y0 + G.h / 2) * GS);
        if (e.dotted) g += `<circle cx="${f(e.x + G.w * GS + 3.2)}" cy="${f(MID - SS / 2)}" r="1.55" fill="currentColor"/>`;
      } else {
        const y = e.y, sx = e.sx, cx = e.x + e.hw / 2, stem = e.base !== 'w', side = e.up ? 1 : -1;   // side: the notehead's side (1 = below)
        // ledger lines, for a note above or below the staff
        for (let k = 6; k <= e.pos; k += 2) g += `<line x1="${f(e.x - 3)}" y1="${f(yOf(k))}" x2="${f(e.x + e.hw + 3)}" y2="${f(yOf(k))}" stroke="currentColor" stroke-width="1"/>`;
        for (let k = -6; k >= e.pos; k -= 2) g += `<line x1="${f(e.x - 3)}" y1="${f(yOf(k))}" x2="${f(e.x + e.hw + 3)}" y2="${f(yOf(k))}" stroke="currentColor" stroke-width="1"/>`;
        if (e.acc) { const G = GLYPHS[ACC_GLYPH[e.acc]]; g += glyph(ACC_GLYPH[e.acc], e.x - 2.4 - G.w * GS, y); }
        g += glyph(e.head, e.x, y, 1, 'head');
        if (stem) g += `<line x1="${f(sx)}" y1="${f(y - 1.2 * side)}" x2="${f(sx)}" y2="${f(e.end)}" stroke="currentColor" stroke-width="1.1"/>`;
        if (stem && !e.beamed && e.dur < 12) g += glyph(e.dur <= 3 ? (e.up ? 'flag16thUp' : 'flag16thDown') : (e.up ? 'flag8thUp' : 'flag8thDown'), sx - 0.55, e.end);
        if (e.dotted) g += `<circle cx="${f(e.x + e.hw + 3.4)}" cy="${f(e.pos % 2 === 0 ? y - SS / 2 : y)}" r="1.55" fill="currentColor"/>`;   // a note on a line: its dot goes in the space above
        if (isRoll(e)) {                 // three slashes through the middle of the stem
          const rx = stem ? sx : cx, ry = stem ? y - side * 12.5 : y - 12;
          g += `<path d="${[-3.7, 0, 3.7].map(d => `M${f(rx - 4.6)},${f(ry + d + 1.7)}L${f(rx + 4.6)},${f(ry + d - 1.7)}`).join('')}" stroke="currentColor" stroke-width="2.1" fill="none"/>`;
        }
        const n = graceCount(e);         // grace notes: small, stems up, before the note (and before its accidental)
        for (let j = 0; j < n; j++) {
          const gx = e.x - accW(e) - 3 - (n - j) * 6.5, gsx = gx + 5.2;
          g += glyph('noteheadBlack', gx, y, 0.62) + `<line x1="${f(gsx)}" y1="${f(y - 0.8)}" x2="${f(gsx)}" y2="${f(y - 15)}" stroke="currentColor" stroke-width="0.85"/>`;
          if (n === 1) g += glyph('flag8thUp', gsx - 0.4, y - 15, 0.62) + `<path d="M${f(gsx - 3.6)},${f(y - 5.6)}L${f(gsx + 4.6)},${f(y - 11.4)}" stroke="currentColor" stroke-width="0.9" fill="none"/>`;
          else if (j === n - 1) {
            const first = e.x - accW(e) - 3 - n * 6.5 + 5.2;
            g += `<rect x="${f(first - 0.4)}" y="${f(y - 15)}" width="${f(gsx - first + 0.8)}" height="1.7" fill="currentColor"/><rect x="${f(first - 0.4)}" y="${f(y - 12.2)}" width="${f(gsx - first + 0.8)}" height="1.7" fill="currentColor"/>`;
          }
        }
        // on the notehead's side: the staccato dot close to it, the accent beyond it (outside the staff)
        // (a dot goes in a space: the one next to a note in a space, the one after that for a note on a line in the staff)
        let my = y + side * SS * (e.pos % 2 === 0 && Math.abs(e.pos) <= 4 ? 1.5 : 1);
        let clear = y + side * (SS / 2 + 2.5);                    // what the accent must stay beyond
        if (e.mods.has('st')) { g += `<circle cx="${f(cx)}" cy="${f(my)}" r="1.45" fill="currentColor"/>`; clear = my + side * 3.5; }
        if (e.mods.has('>')) {
          const G = GLYPHS.articAccentAbove, h = G.h * GS;
          const ay = side > 0 ? Math.max(clear, BOT + 3.5) : Math.min(clear, TOP - 3.5) - h;   // its top edge
          g += glyph('articAccentAbove', cx - G.w * GS / 2, ay + h);
        }
        if (e.mods.has('cresc')) {       // a hairpin from this note to the next one, under the staff
          const next = ev[idx + 1], x1 = e.x, x2 = (next ? next.x - pre(next) - 4 : X1), yc = H - 5;
          g += `<path d="M${f(x2)},${f(yc - 3.6)}L${f(x1)},${yc}L${f(x2)},${f(yc + 3.6)}" stroke="currentColor" stroke-width="1" fill="none"/>`;
        }
      }
      notes += `<g class="ev" data-i="${e.i}">${g}</g>`;
    });

    const C = GLYPHS.fClef, sig = (d, cy) => { const G = GLYPHS['timeSig' + d]; return `<path d="${G.d}" transform="translate(${f(33 - (G.x0 + G.w / 2) * GS)} ${f(cy - (G.y0 + G.h / 2) * GS)}) scale(${GS.toFixed(5)})"/>`; };
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="1" fill="none">${[-4, -2, 0, 2, 4].map(k => `<line x1="3" y1="${f(yOf(k))}" x2="${W - 3}" y2="${f(yOf(k))}"/>`).join('')}<line x1="${W - 3.5}" y1="${f(TOP)}" x2="${W - 3.5}" y2="${f(BOT)}"/></g>
      <g fill="${INK}"><path d="${C.d}" transform="translate(${f(5 - C.x0 * GS)} ${f(yOf(2))}) scale(${GS.toFixed(5)})"/>${sig(meter.top, MID - SS)}${sig(meter.bottom, MID + SS)}${beams}</g>
      ${notes}</svg>`;
  }

  // ---------- making sounds ----------
  // Every sound is worked out once, as numbers, when the page opens (no recordings to load), then played from memory.
  // `sr` is the rate the sounds are made at; the browser plays them at whatever rate its own audio runs.
  function makeLib() {
    const sr = 44100, voices = [];
    let seed = 20261128;
    const rand = () => {                 // the same "random" numbers every time, so the instrument always sounds the same
      seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    const lib = {
      sr, rand, ctx: null, out: null,
      data: seconds => new Float32Array(Math.ceil(seconds * sr)),
      // a pure tone that dies away. o: { at (seconds in), phase, rise (seconds) }
      sine(d, freq, amp, tau, o) {
        o = o || {};
        if (freq > sr * 0.46) return;
        const start = Math.floor((o.at || 0) * sr), w = 2 * Math.PI * freq / sr, ph = o.phase == null ? rand() * 6.2832 : o.phase;
        const k = Math.exp(-1 / (tau * sr)), rise = Math.max(1, Math.floor((o.rise || 0.0003) * sr));
        let a = amp;
        for (let n = start, i = 0; n < d.length && a > 2e-5; n++, i++) { d[n] += a * (i < rise ? i / rise : 1) * Math.sin(w * i + ph); a *= k; }
      },
      // a burst of noise that dies away; with o.f it rings at that frequency (o.q: how sharply)
      noise(d, amp, tau, o) {
        o = o || {};
        const start = Math.floor((o.at || 0) * sr), k = Math.exp(-1 / (tau * sr));
        const w = o.f ? 2 * Math.PI * o.f / sr : 0, r = o.f ? Math.exp(-w / (2 * (o.q || 2))) : 0, c1 = 2 * r * Math.cos(w), c2 = r * r;
        let a = amp, y1 = 0, y2 = 0;
        for (let n = start; n < d.length && (a > 2e-5 || Math.abs(y1) > 2e-5); n++) {
          const x = (rand() * 2 - 1) * a;
          a *= k;
          if (o.f) { const y = x * (1 - r) + c1 * y1 - c2 * y2; y2 = y1; y1 = y; d[n] += y; } else d[n] += x;
        }
      },
      // a layer made on its own and brought to full size, so layers can be mixed by ear: lib.mix(d, layer, 0.5)
      layer(seconds, fill) { const d = lib.data(seconds); fill(d); return lib.level(d, 1); },
      level(d, peak) { let m = 0; for (let i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i])); if (m > 0) { const g = peak / m; for (let i = 0; i < d.length; i++) d[i] *= g; } return d; },
      mix(d, layer, gain, at) { const s = Math.floor((at || 0) * sr); for (let i = 0; i < layer.length && s + i < d.length; i++) d[s + i] += layer[i] * gain; },
      // numbers -> a sound the browser can play (brought to `peak`, with the last few milliseconds faded so it never clicks)
      buffer(d, peak, loops) {
        lib.level(d, peak || 0.9);
        const fade = loops ? 0 : Math.min(d.length, Math.floor(0.006 * sr));   // (a sound that goes round and round has no end to fade)
        for (let i = 0; i < fade; i++) d[d.length - 1 - i] *= i / fade;
        let buf;
        try { buf = new AudioBuffer({ length: d.length, sampleRate: sr, numberOfChannels: 1 }); }
        catch (e) { if (!lib.ctx) throw e; buf = lib.ctx.createBuffer(1, d.length, sr); }
        buf.getChannelData(0).set(d);
        return buf;
      },
      // play one at time t. o: { gain, rate, damp (seconds: it is stopped by hand, this fast), group (so it can be choked later) }
      fire(buf, t, o) {
        o = o || {};
        const ctx = lib.ctx, src = ctx.createBufferSource(), g = ctx.createGain();
        t = Math.max(t, ctx.currentTime);
        src.buffer = buf;
        if (o.rate) src.playbackRate.value = o.rate;
        g.gain.value = o.gain == null ? 1 : o.gain;
        if (o.damp) g.gain.setTargetAtTime(0, t + (o.hold || 0.006), o.damp);
        src.connect(g); g.connect(lib.out);
        src.start(t);
        const v = { g, t, end: t + buf.duration / (o.rate || 1), group: o.group };
        if (o.group) voices.push(v);
        src.onended = () => { const i = voices.indexOf(v); if (i >= 0) voices.splice(i, 1); g.disconnect(); };
        return v;
      },
      // stop what is still ringing in a group at time t (a hand closing on the triangle)
      choke(t, group, tau) {
        t = Math.max(t, lib.ctx.currentTime);
        voices.forEach(v => { if (v.group === group && v.t < t - 0.001 && v.end > t) v.g.gain.setTargetAtTime(0, t, tau || 0.03); });
      },
      // a sound that goes round and round for `len` seconds, its loudness following `curve` (a list of numbers)
      swell(buf, t, len, curve, o) {
        o = o || {};
        const ctx = lib.ctx, src = ctx.createBufferSource(), g = ctx.createGain();
        t = Math.max(t, ctx.currentTime + 0.003);
        src.buffer = buf; src.loop = true;
        if (o.rate) src.playbackRate.value = o.rate;
        g.gain.value = 0;
        g.gain.setValueCurveAtTime(curve, t, len);
        src.connect(g); g.connect(lib.out);
        src.start(t, rand() * buf.duration * 0.8);
        src.stop(t + len + 0.03);
        src.onended = () => g.disconnect();
      },
    };
    return lib;
  }

  // The hall the orchestra sits in: a second and a half of soft echo, made the same way (no recording)
  function hallBuffer(ctx) {
    const sr = ctx.sampleRate, n = Math.floor(sr * 1.9), buf = ctx.createBuffer(2, n, sr);
    let s = 987654321;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2147483648 - 1;
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      let energy = 0, lp = 0;
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        lp += 0.5 * (rnd() - lp);          // a little darker than plain noise
        d[i] = t < 0.012 ? 0 : lp * Math.exp(-(t - 0.012) / 0.36);
        energy += d[i] * d[i];
      }
      const g = 1 / Math.sqrt(energy);
      for (let i = 0; i < n; i++) d[i] *= g;
    }
    return buf;
  }

  // ---------- the page ----------
  function start(inst) {
    const $ = id => document.getElementById(id);
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

    // saved settings (this browser only). Repeat is not kept: a rhythm plays once until someone asks for more.
    const STORE_KEY = 'virtual-' + inst.id + '-settings';
    const DEFAULTS = { tempo: inst.tempo || 84, click: false, volume: 1, room: 0.25 };   // (what Reset puts back; the picture is not one of them)
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { /* private window */ }
    const num = (v, lo, hi, d) => typeof v === 'number' && v >= lo && v <= hi ? v : d;
    const settings = {
      tempo: num(saved.tempo, 50, 132, DEFAULTS.tempo), click: saved.click === true,
      volume: num(saved.volume, 0, 1.5, DEFAULTS.volume), room: num(saved.room, 0, 1, DEFAULTS.room),
      picture: saved.picture === '3d' ? '3d' : 'drawing',
    };
    const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(Object.assign({ version: 1 }, settings))); } catch (e) { /* private window */ } };
    let repeat = false;

    const rhythms = inst.rhythms.map((r, i) => { const o = Object.assign({}, r, { i }); o.events = parseRhythm(o); return o; });
    // ----- the picture: the flat drawing, or the 3D model once it has been asked for -----
    const svg = $('instrument'), flat = inst.art(svg);
    let solid = null, solidFailed = false, solidLoading = null, pageScale = 1;
    // every stroke goes to the picture that is showing; "back to rest" goes to both
    const art = { stroke: s => (solid && settings.picture === '3d' ? solid : flat).stroke(s), idle: () => { flat.idle(); if (solid) solid.idle(); } };
    const d3Btn = document.createElement('button');
    d3Btn.type = 'button'; d3Btn.className = 'd3-btn'; d3Btn.id = 'd3Btn'; d3Btn.textContent = '3D';
    const has3d = !inst.no3d;              // (an instrument with no model yet, the snare drum: no 3D button, no picture setting)
    if (has3d) $('app-header').insertBefore(d3Btn, $('settingsBtn'));
    const box3d = document.createElement('div'), viewBar = document.createElement('div'), modeBar = document.createElement('div');
    box3d.className = 'perc-3d'; box3d.id = 'instrument3d'; box3d.hidden = true;
    box3d.setAttribute('role', 'img'); box3d.setAttribute('aria-label', inst.name + ', in 3D');
    box3d.title = inst.hint3d || 'Drag to turn it round. Press it to play.';
    viewBar.className = 'view-bar'; viewBar.hidden = true;
    viewBar.setAttribute('role', 'group'); viewBar.setAttribute('aria-label', 'Look at the ' + inst.name.toLowerCase() + ' from');
    // (a model that comes in several modes, the timpani: the set of four, or one drum alone, gets a row to choose from)
    modeBar.className = 'view-bar mode-bar'; modeBar.hidden = true;
    modeBar.setAttribute('role', 'group'); modeBar.setAttribute('aria-label', 'Show');
    svg.after(box3d, modeBar, viewBar);
    const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    function load3d() {                    // the models and three.js, as one ordinary script (so a double-clicked page can load it too)
      if (global.Percussion3D) return Promise.resolve();
      return solidLoading || (solidLoading = new Promise((ok, no) => {
        const s = document.createElement('script');
        s.src = 'percussion-3d.bundle.js';
        s.onload = () => global.Percussion3D ? ok() : no(new Error('percussion-3d.bundle.js loaded empty'));
        s.onerror = () => no(new Error('percussion-3d.bundle.js did not load'));
        document.head.appendChild(s);
      }));
    }
    function start3d() {
      if (solid || solidFailed) return;
      solid = global.Percussion3D.create(box3d, inst.id, {
        accent: css('--accent'), soft: css('--accent-soft'), ink: css('--accent-ink'),
        onPad: id => { const p = pads.find(p => p.id === id); if (p) strike(p); },
        onPart: (id, slide) => { if (inst.part3d) inst.part3d(id, slide); },   // a part that is not struck (a timpani pedal), or a xylophone bar
        onView: refreshViews, onSpin: refreshViews, onMode: () => { buildViews(); refreshViews(); },
      });
      if (solid.modes) {
        modeBar.innerHTML = solid.modes.map(([id, label, title]) => `<button type="button" data-mode="${id}" aria-pressed="false"${title ? ` title="${esc(title)}"` : ''}>${esc(label)}</button>`).join('');
        modeBar.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => solid.setMode(b.dataset.mode)));
      }
      buildViews();
      if (inst.ready3d) inst.ready3d(solid);   // the instrument's own state, shown on the model (how the timpani are tuned)
    }
    function buildViews() {                  // (again whenever the mode changes: each mode has its own views)
      viewBar.innerHTML = solid.views.map(([id, label]) => `<button type="button" data-view="${id}" aria-pressed="false">${label}</button>`).join('')
        + '<span class="sep"></span><button type="button" data-spin aria-pressed="false" title="Turn it slowly, all the way round">Spin</button>';
      viewBar.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { solid.setView(b.dataset.view); refreshViews(); }));
      viewBar.querySelector('[data-spin]').addEventListener('click', () => solid.setSpin(!solid.spin));
    }
    function refreshViews() {
      if (!solid) return;
      modeBar.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(solid.mode === b.dataset.mode)));
      viewBar.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(!solid.spin && solid.view === b.dataset.view)));
      viewBar.querySelector('[data-spin]').setAttribute('aria-pressed', String(solid.spin));
    }
    function showPicture() {
      const on = settings.picture === '3d' && !!solid;
      svg.style.display = on ? 'none' : '';
      box3d.hidden = viewBar.hidden = !on;
      modeBar.hidden = !on || !solid.modes;
      flat.idle();
      if (solid) { solid.idle(); if (!on) solid.setSpin(false); }
      d3Btn.setAttribute('aria-pressed', String(settings.picture === '3d' && !solidFailed));
      d3Btn.disabled = solidFailed;
      d3Btn.title = solidFailed ? 'The 3D ' + inst.name.toLowerCase() + ' cannot start on this computer, so the flat drawing is shown'
        : settings.picture === '3d' ? '3D on: drag the ' + inst.name.toLowerCase() + ' to turn it round. Press for the flat drawing' : '3D off: the flat drawing. Press for a ' + inst.name.toLowerCase() + ' you can turn round';
      d3Btn.setAttribute('aria-label', '3D ' + inst.name.toLowerCase());
      if (typeof refreshSettings === 'function' && panel.firstChild) refreshSettings();
      updateScale();
      refreshViews();
      if (inst.pictured) inst.pictured(on, solid);   // (the xylophone: its own switches under the picture change with it)
    }
    // (a computer that cannot draw 3D keeps the flat drawing; what was chosen stays saved for one that can)
    function setPicture(mode, keep) {
      settings.picture = mode === '3d' && has3d ? '3d' : 'drawing';
      if (!keep) save();
      showPicture();
      if (settings.picture !== '3d' || solid || solidFailed || !has3d) return;
      load3d().then(start3d).catch(e => { solidFailed = true; solid = null; if (global.console) console.warn('The 3D picture could not start:', e && e.message); }).then(showPicture);
    }
    d3Btn.addEventListener('click', () => setPicture(settings.picture === '3d' ? 'drawing' : '3d'));

    // ----- the ten rhythm buttons: 4/4 down the left, 6/8 down the right -----
    const pad = $('rhythmPad');
    const notate = r => inst.notate ? inst.notate(r) : inst.pitched ? engravePitched(r, inst) : engrave(r, inst);
    // (an instrument with more than one set of ten, the xylophone: which are on the page, and each one's key)
    const shown = r => !inst.shown || inst.shown(r), slotOf = r => r.slot == null ? r.i : r.slot;
    // every rhythm written again (the timpani, after a drum is tuned to another note); the note sounding stays lit
    function renotate() {
      buttons.forEach((b, i) => {
        const lit = b.querySelector('.ev.on'), on = lit && lit.dataset.i;
        b.querySelector('svg').outerHTML = notate(rhythms[i]);
        if (on != null) { const el = b.querySelector(`.ev[data-i="${on}"]`); if (el) el.classList.add('on'); }
      });
      showTip(tipFor);
    }
    pad.innerHTML = ['4/4', '6/8'].map(m =>
      `<div class="meter-head">${m} time <small>${METERS[m].say}</small></div>` +
      rhythms.filter(r => r.meter === m).map(r =>
        `<button type="button" class="rhythm-btn" data-r="${r.i}"${shown(r) ? '' : ' hidden'} title="Press ${KEYS[slotOf(r)]} to play it" aria-label="Rhythm ${slotOf(r) + 1}: ${esc(r.name)}, in ${m} time">
          <span class="rb-top"><span class="rb-key">${KEYS[slotOf(r)]}</span><span class="rb-name">${esc(r.name)}</span><span class="rb-state"></span></span>
          ${notate(r)}</button>`).join('')).join('');
    const buttons = [];
    pad.querySelectorAll('.rhythm-btn').forEach(b => {
      const i = Number(b.dataset.r);
      buttons[i] = b;
      b.addEventListener('click', () => pressRhythm(i));
      b.addEventListener('contextmenu', e => e.preventDefault());
    });

    // the other set of ten comes onto the page (what was playing stops: its button may be going away)
    function reshow() {
      stop();
      buttons.forEach((b, i) => { b.hidden = !shown(rhythms[i]); });
      padRow.querySelectorAll('.pad-btn').forEach(b => { b.hidden = !padOn(pads[Number(b.dataset.p)]); });
      showTip(null);
    }

    // ----- play it yourself: one button for each way to strike it (and the picture itself) -----
    // (an instrument that is two instruments, the cymbals: `padShown` says which buttons are on the page now)
    const padRow = $('padRow'), pads = inst.pads || [];
    const padOn = p => !inst.padShown || inst.padShown(p);
    padRow.innerHTML = pads.map((p, i) => `<button type="button" class="pad-btn" data-p="${i}"${padOn(p) ? '' : ' hidden'} title="Press ${p.key.toUpperCase()}">${esc(p.label)}<span class="key">${p.key}</span></button>`).join('');
    padRow.querySelectorAll('.pad-btn').forEach(b => {
      b.addEventListener('pointerdown', e => { e.preventDefault(); strike(pads[Number(b.dataset.p)]); });
      b.addEventListener('click', e => { if (e.detail === 0) strike(pads[Number(b.dataset.p)]); });   // Enter or Space on a focused button
      b.addEventListener('contextmenu', e => e.preventDefault());
    });
    $('instrument').addEventListener('pointerdown', e => {
      const el = e.target.closest('[data-pad]');
      const p = el && pads.find(p => p.id === el.dataset.pad);
      if (p) { e.preventDefault(); strike(p); }
    });
    $('instrument').addEventListener('contextmenu', e => e.preventDefault());
    box3d.addEventListener('contextmenu', e => e.preventDefault());

    // ----- Repeat, Stop, the speed -----
    const controls = $('percControls');
    controls.innerHTML = `
      <button type="button" class="ctl-btn" id="repeatBtn" aria-pressed="false" title="Repeat (R)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>
        <span id="repeatLabel">Repeat: off</span></button>
      <button type="button" class="ctl-btn" id="stopBtn" disabled title="Stop (Esc)">■ Stop</button>
      <div class="tempo" role="group" aria-label="Speed">
        <button type="button" id="slowerBtn" aria-label="Slower" title="Slower">−</button>
        <span class="tempo-value"><b id="tempoValue"></b>beats a minute</span>
        <button type="button" id="fasterBtn" aria-label="Faster" title="Faster">+</button>
      </div>`;
    $('repeatBtn').addEventListener('click', () => setRepeat(!repeat));
    $('stopBtn').addEventListener('click', () => stop());
    $('slowerBtn').addEventListener('click', () => setTempo(settings.tempo - 4));
    $('fasterBtn').addEventListener('click', () => setTempo(settings.tempo + 4));

    // ----- the words under the picture -----
    const tipArea = $('tipArea'), techTag = $('techTag');
    let tipFor = null;
    function showTip(r) {
      tipFor = r;
      tipArea.innerHTML = r
        ? `<div><b>${slotOf(r) + 1}. ${esc(r.name)}</b> · ${r.meter}</div><div>${esc(inst.tipText ? inst.tipText(r) : r.tip)}</div>`
        : `<span class="hint">Press a rhythm to hear it once. Turn on Repeat to keep it going round.${pads.length ? '<br>Or play it yourself: press the picture.' : ''}${inst.hint ? '<br>' + inst.hint : ''}</span>`;
    }
    let techTimer = 0;
    function showTech(text, forMs) {
      clearTimeout(techTimer);
      techTag.textContent = text || '';
      if (text && forMs) techTimer = setTimeout(() => { techTag.textContent = ''; }, forMs);
    }

    // ----- sound -----
    const AC = global.AudioContext || global.webkitAudioContext;
    let ctx = null, lib = null, voice = null, master = null, send = null, wet = null, freeBus = null;
    // the sounds are worked out a moment after the page opens, so the first press does not wait for them
    setTimeout(() => { if (!voice) try { const l = makeLib(); voice = inst.voice(l); lib = l; } catch (e) { voice = lib = null; } }, 250);
    function ensureAudio() {
      if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
      if (!AC) return false;
      ctx = new AC({ latencyHint: 'interactive' });
      const limiter = ctx.createDynamicsCompressor();   // keeps a loud roll from distorting
      limiter.threshold.value = -9; limiter.knee.value = 6; limiter.ratio.value = 12; limiter.attack.value = 0.002; limiter.release.value = 0.12;
      limiter.connect(ctx.destination);
      master = ctx.createGain(); master.connect(limiter);
      send = ctx.createGain();
      const hall = ctx.createConvolver();
      hall.buffer = hallBuffer(ctx);
      wet = ctx.createGain();
      send.connect(hall); hall.connect(wet); wet.connect(limiter);
      applySound();
      if (!voice) { lib = makeLib(); lib.ctx = ctx; voice = inst.voice(lib); }
      lib.ctx = ctx;
      freeBus = newBus();
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    }
    function applySound() {
      if (!ctx) return;
      master.gain.value = 0.7 * settings.volume;
      wet.gain.value = 1.1 * settings.room * (inst.hall || 1) * settings.volume;      // (hall: an instrument that wants less of it)
    }
    function newBus() { const b = ctx.createGain(); b.connect(master); b.connect(send); return b; }
    function click(t, strong) {            // the click on the beat (Settings)
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = strong ? 1568 : 1175;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(strong ? 0.22 : 0.14, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.07);
      o.connect(g); g.connect(playing.bus); o.start(t); o.stop(t + 0.09);
    }

    // ----- playing a rhythm -----
    // Everything in a bar is handed to the audio clock at once, so the rhythm is exact however busy the page is.
    // Whether the bar comes round again is decided a fifth of a second before it ends: Repeat can be switched
    // on or off while it plays.
    let playing = null, last = null;
    const beatSec = () => 60 / settings.tempo;
    function later(p, t, fn) {
      p.timers.push(setTimeout(() => { if (playing === p) fn(); }, Math.max(0, (t - ctx.currentTime) * 1000)));
    }
    function scheduleBar(p, t0) {
      const meter = METERS[p.r.meter], tick = beatSec() / meter.beat, barDur = meter.bar * tick;
      lib.out = p.bus;
      p.r.events.forEach(e => {
        const t = t0 + e.at * tick, dur = e.dur * tick;
        later(p, t, () => { light(p, e.i); showTech(e.rest ? '' : inst.tech ? inst.tech(e) : ''); });
        if (e.rest) return;
        inst.strokes(e, dur, e.mods.has('>') ? 1 : 0.68, lib).forEach(s => {
          voice.stroke(s, t + s.at);
          later(p, t + s.at - LEAD, () => art.stroke(s));
        });
      });
      if (settings.click) for (let b = 0; b < meter.beats; b++) click(t0 + b * beatSec(), b === 0);
      later(p, t0 + barDur - 0.2, () => {
        if (repeat) scheduleBar(p, t0 + barDur);
        else later(p, t0 + barDur, () => finish(p));
      });
    }
    function light(p, i) {
      buttons[p.r.i].querySelectorAll('.ev.on').forEach(el => el.classList.remove('on'));
      const el = i == null ? null : buttons[p.r.i].querySelector(`.ev[data-i="${i}"]`);
      if (el) el.classList.add('on');
    }
    function play(i) {
      if (!ensureAudio()) return;
      stop();
      const r = rhythms[i];
      const p = playing = { r, bus: newBus(), timers: [] };
      last = i;
      buttons[i].classList.add('playing');
      refreshState();
      showTip(r);
      scheduleBar(p, ctx.currentTime + 0.2);    // room for grace notes before the first beat
    }
    function finish(p) {
      if (playing !== p) return;
      playing = null;
      p.timers.forEach(clearTimeout);
      light(p, null);
      buttons[p.r.i].classList.remove('playing');
      showTech('');
      art.idle();
      refreshState();
    }
    function stop() {
      const p = playing;
      if (!p) return;
      p.bus.gain.setTargetAtTime(0, ctx.currentTime, 0.012);   // what was already handed to the clock goes quiet with its bus
      setTimeout(() => p.bus.disconnect(), 400);
      finish(p);
    }
    // A press on the rhythm that is going round stops it; anything else starts the pressed one from its first beat
    function pressRhythm(i) {
      if (playing && playing.r.i === i && repeat) stop(); else play(i);
    }
    function refreshState() {
      $('stopBtn').disabled = !playing;
      buttons.forEach(b => { b.querySelector('.rb-state').textContent = repeat ? '↻ repeating' : 'playing'; });
    }

    // ----- one stroke, by hand -----
    function strike(p) {
      if (!ensureAudio()) return;
      const e = { rest: false, base: 'q', dur: 12, mods: new Set(p.mods || []), pad: p }, t = ctx.currentTime + 0.012;
      lib.out = freeBus;
      inst.strokes(e, p.len || 0.5, 0.85, lib).forEach(s => {
        const at = Math.max(0, s.at);
        voice.stroke(s, t + at);
        setTimeout(() => art.stroke(s), Math.max(0, (at - LEAD) * 1000));
      });
      const b = padRow.querySelector(`[data-p="${pads.indexOf(p)}"]`);
      if (b) { b.classList.add('active'); setTimeout(() => b.classList.remove('active'), 140); }
      if (!playing) { showTech(inst.tech ? inst.tech(e) : p.label, 900); clearTimeout(idleTimer); idleTimer = setTimeout(() => { if (!playing) art.idle(); }, (p.len || 0.5) * 1000 + 900); }
    }
    let idleTimer = 0;

    function setRepeat(on) {
      repeat = !!on;
      $('repeatBtn').setAttribute('aria-pressed', String(repeat));
      $('repeatLabel').textContent = repeat ? 'Repeat: on' : 'Repeat: off';
      refreshSettings();
      refreshState();
    }
    function setTempo(v) {
      settings.tempo = Math.min(132, Math.max(50, Math.round(v)));
      save();
      refreshSettings();
    }

    // ----- keys: 1 to 0 the rhythms, R repeat, Esc stop, and the instrument's own keys for single strokes -----
    global.addEventListener('keydown', e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') { if (panel.classList.contains('open')) closeSettings(); else stop(); return; }
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      const k = e.key.toLowerCase(), i = KEYS.indexOf(k);
      const byKey = k.length === 1 && i >= 0 ? rhythms.find(r => slotOf(r) === i && shown(r)) : null;
      if (byKey) { e.preventDefault(); pressRhythm(byKey.i); return; }
      if (k === 'r') { setRepeat(!repeat); return; }
      const p = pads.find(p => p.key === k && padOn(p));
      if (p) { e.preventDefault(); strike(p); }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

    // ----- the settings panel -----
    const panel = $('settingsPanel'), settingsBtn = $('settingsBtn');
    const pct = v => Math.round(v * 100) + '%';
    panel.innerHTML = `
      <div class="sp-head"><h2>Settings</h2><button type="button" class="sp-close" id="settingsClose" aria-label="Close settings">×</button></div>
      <div class="sp-section">
        <h3>The rhythms</h3>
        <div class="sp-row">
          <label class="sp-label" for="sl-tempo">Speed<span class="sp-value" id="sv-tempo"></span></label>
          <input type="range" id="sl-tempo" min="50" max="132" step="2">
          <div class="sp-ends"><span>Slow</span><span>Fast</span></div>
          <div class="sp-hint">The beat is a quarter note in 4/4 and a dotted quarter note in 6/8.</div>
        </div>
        <div class="sp-row"><div class="sp-label">Repeat</div>
          <div class="seg" role="radiogroup" aria-label="Repeat"><button type="button" role="radio" data-repeat="0">Play once</button><button type="button" role="radio" data-repeat="1">Round and round</button></div>
          <div class="sp-hint">Round and round: the rhythm keeps going until you press it again, or Stop.</div>
        </div>
        <div class="sp-row"><div class="sp-label">Click on the beat</div>
          <div class="seg" role="radiogroup" aria-label="Click on the beat"><button type="button" role="radio" data-click="0">Off</button><button type="button" role="radio" data-click="1">On</button></div>
          <div class="sp-hint">A soft click on every beat, to hear where the rhythm sits.</div>
        </div>
      </div>
      ${inst.settingsHtml || ''}
      <div class="sp-section"${has3d ? '' : ' hidden'}>
        <h3>The picture</h3>
        <div class="sp-row"><div class="sp-label">${esc(inst.name)} picture</div>
          <div class="seg" role="radiogroup" aria-label="${esc(inst.name)} picture"><button type="button" role="radio" data-picture="drawing">Flat drawing</button><button type="button" role="radio" data-picture="3d">3D</button></div>
          <div class="sp-hint" id="pictureHint"></div>
        </div>
      </div>
      <div class="sp-section">
        <h3>Sound</h3>
        <div class="sp-row"><label class="sp-label" for="sl-volume">Volume<span class="sp-value" id="sv-volume"></span></label><input type="range" id="sl-volume" min="0" max="1.5" step="0.05"></div>
        <div class="sp-row"><label class="sp-label" for="sl-room">Room<span class="sp-value" id="sv-room"></span></label><input type="range" id="sl-room" min="0" max="1" step="0.01">
          <div class="sp-ends"><span>Dry</span><span>Concert hall</span></div></div>
        <div class="sp-actions"><button type="button" class="sp-btn" id="resetBtn">Reset</button></div>
      </div>
      <div class="sp-section">
        <h3>Reading the rhythms</h3>
        ${(inst.legend || []).map(t => `<p class="sp-about">${t}</p>`).join('')}
      </div>
      <div class="sp-section">
        <h3>About the ${esc(inst.name.toLowerCase())}</h3>
        ${(inst.about || []).map(t => `<p class="sp-about">${t}</p>`).join('')}
      </div>`;
    function refreshSettings() {
      $('tempoValue').textContent = settings.tempo;
      $('sl-tempo').value = settings.tempo; $('sv-tempo').textContent = settings.tempo + ' beats a minute';
      $('sl-volume').value = settings.volume; $('sv-volume').textContent = pct(settings.volume);
      $('sl-room').value = settings.room; $('sv-room').textContent = pct(settings.room);
      panel.querySelectorAll('[data-repeat]').forEach(b => b.setAttribute('aria-checked', String((b.dataset.repeat === '1') === repeat)));
      panel.querySelectorAll('[data-click]').forEach(b => b.setAttribute('aria-checked', String((b.dataset.click === '1') === settings.click)));
      if (inst.refreshSettings) inst.refreshSettings(panel);
      panel.querySelectorAll('[data-picture]').forEach(b => { b.setAttribute('aria-checked', String(b.dataset.picture === (settings.picture === '3d' && !solidFailed ? '3d' : 'drawing'))); b.disabled = solidFailed && b.dataset.picture === '3d'; });
      $('pictureHint').textContent = solidFailed ? 'The 3D picture cannot start on this computer.' : '3D: ' + (inst.hint3d || 'drag the instrument to turn it round.') + ' Pinch, or roll the mouse wheel, to come closer.' + (inst.hint3d ? '' : ' Press it to play.');
    }
    $('sl-tempo').addEventListener('input', e => setTempo(Number(e.target.value)));
    $('sl-volume').addEventListener('input', e => { settings.volume = Number(e.target.value); save(); applySound(); refreshSettings(); });
    $('sl-room').addEventListener('input', e => { settings.room = Number(e.target.value); save(); applySound(); refreshSettings(); });
    panel.querySelectorAll('[data-repeat]').forEach(b => b.addEventListener('click', () => setRepeat(b.dataset.repeat === '1')));
    panel.querySelectorAll('[data-click]').forEach(b => b.addEventListener('click', () => { settings.click = b.dataset.click === '1'; save(); refreshSettings(); }));
    panel.querySelectorAll('[data-picture]').forEach(b => b.addEventListener('click', () => setPicture(b.dataset.picture)));
    $('resetBtn').addEventListener('click', () => { Object.assign(settings, DEFAULTS); save(); applySound(); refreshSettings(); });
    function openSettings() { panel.classList.add('open'); settingsBtn.setAttribute('aria-expanded', 'true'); }
    function closeSettings() { panel.classList.remove('open'); settingsBtn.setAttribute('aria-expanded', 'false'); }
    settingsBtn.addEventListener('click', () => panel.classList.contains('open') ? closeSettings() : openSettings());
    $('settingsClose').addEventListener('click', closeSettings);
    document.body.addEventListener('pointerdown', e => { if (!e.target.closest('.settings-panel, #app-header')) closeSettings(); });

    // ----- fit the window: the whole app shrinks or grows in proportion; a tall window puts the picture on top -----
    function updateScale() {
      const outer = $('scaling-outer'), wrapper = $('scaling-wrapper'), header = $('app-header');
      const headerHeight = header ? header.offsetHeight : 0;
      document.querySelector('.app-center-container').style.paddingTop = headerHeight + 'px';
      panel.style.top = headerHeight + 'px';
      wrapper.classList.toggle('tall', global.innerWidth < global.innerHeight * 0.95);
      const designHeight = wrapper.offsetHeight || 620, designWidth = wrapper.offsetWidth || 916;
      const scale = Math.min((global.innerHeight - headerHeight - 20) / designHeight, (global.innerWidth - 20) / designWidth);
      outer.style.transform = `scale(${Math.max(0.1, scale)})`;
      pageScale = Math.max(0.1, scale);
      if (solid && !box3d.hidden) { solid.setScale(pageScale); solid.resize(); }
    }
    global.addEventListener('resize', updateScale);
    global.addEventListener('load', updateScale);

    showTip(null);
    setRepeat(false);
    refreshSettings();
    updateScale();
    setPicture(settings.picture, true);

    // (for looking at it from the console, and for testing: OrchestraPercussion.app)
    const app = { inst, play, stop, strike, rhythms, settings, setRepeat, setTempo, setPicture, renotate, reshow, showTech, ensureAudio, panel, get view3d() { return solid; }, get playing() { return playing ? playing.r.i : null; }, get audio() { return { ctx, lib, voice }; } };
    global.OrchestraPercussion.app = app;
    if (inst.ready) inst.ready(app);       // the instrument's own part of the page (the timpani's pedals and tuning)
    return app;
  }

  global.OrchestraPercussion = { start, parseRhythm, engrave, engravePitched, makeLib, METERS, GLYPHS, glyph, SS, GS };
})(window);
