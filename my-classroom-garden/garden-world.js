// The big garden: one painting (garden/world.webp) that everything full-grown goes out into, and a camera
// over it. Its places flow into each other, each with its own close-up, and the camera can pull back to
// show them all. For now only the Simulation uses it (simulation.js); the functions take any class.
//
// A year is a row of themes, each growing one family of things that end up in one of the places. Which of them, and
// when, is the plan's to say (garden-plan.js).
// Loaded before script.js, which adds these functions to the app and holds the kinds' names.

// In the order they come. kinds: garden/<kind>-<1..6>.webp on the shelf, then <kind>-bloom.webp (flowers)
// or <kind>-free.webp out in the garden. inside: lives in its jar or bowl, so a paper label only goes on with
// its name.
const GARDEN_THEMES = [
  { key: 'flowers', name: 'Flowers', icon: '🌼', color: '#e78fb3', place: 'flowers', kinds: () => GARDEN_PLANTS,
    full: 'in full bloom', go: 'Click the flower to replant it.' },
  { key: 'bugs', name: 'Butterflies & bugs', icon: '🦋', color: '#f0a33c', place: 'flowers', kinds: () => GARDEN_BUGS, inside: true,
    full: 'all grown up', go: 'Click it to let it go into the flower garden.' },
  { key: 'vegetables', name: 'Vegetables', icon: '🥕', color: '#7fae4e', place: 'vegetables', kinds: () => GARDEN_VEGETABLES,
    full: 'ready', go: 'Click it to plant it in the vegetable garden.' },
  { key: 'crystals', name: 'Crystals', icon: '💎', color: '#a995e0', place: 'vegetables', kinds: () => GARDEN_CRYSTALS,
    full: 'fully grown', go: 'Click it to set it in the cave under the vegetables.' },
  { key: 'houses', name: 'Elf houses', icon: '🍄', color: '#e5796b', place: 'pond', kinds: () => GARDEN_HOUSES,
    full: 'ready to move into', go: 'Click it to put it by the pond.' },
  { key: 'pondlife', name: 'Pond life', icon: '🐸', color: '#5bb3c4', place: 'pond', kinds: () => GARDEN_POND, inside: true,
    full: 'all grown up', go: 'Click it to let it go into the pond.' },
  { key: 'forest', name: 'Trees & animals', icon: '🌳', color: '#8fb573', place: 'forest', kinds: () => GARDEN_FOREST,
    full: 'fully grown', go: 'Click it to let it go into the forest.' },
  { key: 'dinosaurs', name: 'Dinosaurs', icon: '🦕', color: '#d9a860', place: 'all', kinds: () => GARDEN_DINOSAURS,
    full: 'fully grown', go: 'Click it to let it roam the whole garden.' }
];
// What a pot holds when there is no theme after the last one: nothing, just the name on the shelf
const GARDEN_RESTING = 'resting';

// The painting in its own units, and what each close-up shows of it: x, y, width, height. Two places have a
// second layer below the first: from that theme on, their view opens downward and shows both at once.
const WORLD = { w: 2100, h: 1030 };
const GARDEN_PLACES = [
  { key: 'flowers', name: 'Flowers', icon: '🌼', view: [30, 30, 970, 430] },
  { key: 'vegetables', name: 'Vegetables', icon: '🥕', view: [85, 405, 915, 335], opens: { from: 'crystals', view: [60, 422, 1038, 562] } },
  { key: 'pond', name: 'Pond', icon: '🐸', view: [930, 318, 805, 385], opens: { from: 'pondlife', view: [930, 352, 1050, 640] } },
  { key: 'forest', name: 'Forest', icon: '🌳', view: [1030, 76, 1050, 432] },
  { key: 'all', name: 'Whole garden', icon: '🌍', view: [0, 0, 2100, 1030] }
];

// Where things stand. back and front: the y of the last and first row and the ground's left and right end
// there; fits: up to how many, in rows of these lengths (back to front), at this picture height. Or, for a
// ground in pieces, strips: y, x0, x1 of each, back to front, sharing them out by their length.
const GARDEN_GROUNDS = {
  flowers: {
    back: { y: 358, x0: 190, x1: 880 }, front: { y: 428, x0: 128, x1: 926 },
    aspect: 252 / 291, foot: 0.064,          // foot: the share of the picture below the soil line
    fits: [
      { most: 25, rows: [8, 8, 9], size: 142 }, { most: 50, rows: [11, 12, 13, 14], size: 116 },
      { most: 90, rows: [16, 17, 18, 19, 20], size: 96 }, { most: 160, rows: [24, 26, 27, 28, 28, 28], size: 78 },
      { most: Infinity, rows: [40, 42, 44, 46, 48, 50, 52], size: 62 }
    ]
  },
  vegetables: {
    back: { y: 585, x0: 300, x1: 850 }, front: { y: 694, x0: 175, x1: 940 },
    aspect: 336 / 480, foot: 0.155,
    fits: [
      { most: 25, rows: [8, 8, 9], size: 176 }, { most: 50, rows: [11, 12, 13, 14], size: 142 },
      { most: 90, rows: [16, 17, 18, 19, 20], size: 114 }, { most: 160, rows: [24, 26, 27, 28, 28, 28], size: 92 },
      { most: Infinity, rows: [40, 42, 44, 46, 48, 50, 52], size: 74 }
    ]
  },
  // The floor of the cave
  crystals: {
    back: { y: 888, x0: 330, x1: 822 }, front: { y: 958, x0: 205, x1: 985 },
    aspect: 1, foot: 0.045,
    fits: [
      { most: 25, rows: [7, 8, 10], size: 122 }, { most: 50, rows: [10, 12, 14, 15], size: 102 },
      { most: 90, rows: [15, 17, 18, 20, 21], size: 84 }, { most: 160, rows: [22, 25, 27, 29, 29, 30], size: 70 },
      { most: Infinity, rows: [38, 41, 44, 47, 50, 52, 54], size: 56 }
    ]
  },
  // The pond's far bank and its left one, all of it in the close-up; clear of the path and the water
  houses: {
    strips: [[476, 985, 1690], [502, 972, 1690], [529, 972, 1195], [529, 1345, 1640],
      [566, 966, 1108], [607, 966, 1072], [648, 975, 1068], [690, 1015, 1140]],
    aspect: 1, foot: 0.03, near: [0.8, 1.14],          // how big the houses at the back and at the front are drawn
    fits: [{ most: 26, size: 134 }, { most: 50, size: 104 }, { most: 90, size: 84 }, { most: 160, size: 66 }, { most: Infinity, size: 50, count: 400 }]
  },
  // The far side of the forest's glade: the trees among the class's trees and animals. The animals walk in front of
  // them, and the elf houses stand lower down, by the pond.
  trees: {
    of: 'forest', kinds: () => GARDEN_TREES,
    strips: [[316, 1420, 1700], [330, 1372, 1780], [346, 1262, 1780]],
    aspect: 1, foot: 0.03, near: [0.86, 1.04],
    fits: [{ most: 14, size: 226 }, { most: 26, size: 178 }, { most: 50, size: 138 }, { most: 90, size: 108 }, { most: Infinity, size: 80, count: 240 }]
  }
};
// How the insects behave. width: across the wings, in the painting's units. Fluttering ones are drawn from
// above and beat their wings; the others face right. sits: stays on a flower.
const BUG_WAYS = {
  monarch: { width: 74, flutters: true }, lunamoth: { width: 82, flutters: true }, tigerswallowtail: { width: 82, flutters: true },
  paintedlady: { width: 64, flutters: true }, bluemorpho: { width: 88, flutters: true }, zebralongwing: { width: 74, flutters: true },
  ladybug: { width: 46 }, firefly: { width: 56 }, bumblebee: { width: 50 }, greendarner: { width: 74 },
  mantis: { width: 66, sits: true }, cicada: { width: 50, sits: true }
};
// How the other animals live. All are drawn from the side, facing right (the owl from the front). lives: where, in
// ANIMAL_HOMES. aspect: height / width of its picture.
const ANIMAL_WAYS = {
  // the pond: in the water they swim to and fro, on the bottom they walk slowly, on the surface they drift; the
  // frogs sit on lily pads and stones and the herons stand where it is shallow
  koi: { lives: 'water', width: 128, aspect: 0.42 }, rainbowtrout: { lives: 'water', width: 126, aspect: 0.41 },
  bluegill: { lives: 'water', width: 92, aspect: 0.64 }, newt: { lives: 'water', width: 92, aspect: 0.26 },
  riverotter: { lives: 'water', width: 162, aspect: 0.4 }, paintedturtle: { lives: 'water', width: 106, aspect: 0.47 },
  axolotl: { lives: 'floor', width: 104, aspect: 0.41 }, crayfish: { lives: 'floor', width: 90, aspect: 0.54 },
  pondsnail: { lives: 'floor', width: 56, aspect: 0.62 }, mallard: { lives: 'surface', width: 96, aspect: 0.53 },
  treefrog: { lives: 'perch', width: 58, aspect: 0.78 }, heron: { lives: 'shallow', width: 104, aspect: 1.4 },
  // the forest: they walk about in the glade, the owls sit in the big trees
  redfox: { lives: 'glade', width: 98, aspect: 0.56 }, deer: { lives: 'glade', width: 112, aspect: 1.035 },
  blackbear: { lives: 'glade', width: 138, aspect: 0.63 }, raccoon: { lives: 'glade', width: 84, aspect: 0.475 },
  barnowl: { lives: 'branch', width: 42, aspect: 1.48 },
  // dinosaurs walk all over the garden
  trex: { lives: 'land', width: 250, aspect: 0.545 }, brachiosaurus: { lives: 'land', width: 300, aspect: 0.705 },
  triceratops: { lives: 'land', width: 210, aspect: 0.595 }, stegosaurus: { lives: 'land', width: 216, aspect: 0.6 },
  ankylosaurus: { lives: 'land', width: 210, aspect: 0.6 }, velociraptor: { lives: 'land', width: 142, aspect: 0.61 },
  parasaurolophus: { lives: 'land', width: 216, aspect: 0.74 }, spinosaurus: { lives: 'land', width: 244, aspect: 0.59 },
  pachycephalosaurus: { lives: 'land', width: 160, aspect: 0.72 }, therizinosaurus: { lives: 'land', width: 190, aspect: 0.86 },
  pteranodon: { lives: 'sky', width: 190, aspect: 0.55 }, elasmosaurus: { lives: 'surface', width: 178, aspect: 0.69 }
};
// Boxes to move about in; lists of places to sit or stand (x, y of the feet); and for the dinosaurs strips of land all
// over the garden: y, x0, x1 and how near (big) it is
const ANIMAL_HOMES = {
  water: { x0: 1236, x1: 1836, y0: 742, y1: 888, hangs: true, speed: 34 },       // where all of a swimming animal stays
  floor: { x0: 1335, x1: 1762, y0: 914, y1: 960, speed: 5 },                     // where the feet of a walking one are
  surface: { x0: 1175, x1: 1850, y0: 612, y1: 694, near: [0.74, 1.1], speed: 11 },   // the waterline of a floating one
  glade: { x0: 1212, x1: 1800, y0: 354, y1: 386, near: [0.8, 0.94], speed: 9 },
  bigtree: { x0: 1770, x1: 2096, y0: 468, y1: 500, near: [1.04, 1.14], speed: 9 },      // every third one: under the big tree
  sky: { x0: 30, x1: 2070, y0: 24, y1: 250, hangs: true, speed: 52 },
  perch: [[1375, 688], [1783, 686], [1255, 681], [1610, 597], [1707, 661], [1557, 581], [1323, 650], [1368, 591],
    [1168, 574], [1336, 540], [1642, 545], [1822, 588]],
  shallow: [[1214, 650], [1868, 662], [1300, 586], [1688, 588], [1455, 566], [1790, 640], [1540, 560], [1160, 628]],
  branch: [[1262, 116], [1820, 104], [1100, 106], [2036, 114], [1312, 99], [1778, 100], [1232, 128], [1856, 116]],
  land: [[318, 20, 985, 0.7], [336, 1262, 1890, 0.7], [436, 1000, 1700, 0.84], [500, 1830, 2095, 0.9], [541, 150, 900, 0.86],
    [588, 1790, 2095, 0.94], [690, 0, 200, 1], [698, 1890, 2095, 1.02], [842, 1908, 2034, 0.45]]          // the last: the old burrow
};
// No more than this many of a family are on the move at once; the rest keep still, so an old computer keeps up
const ANIMALS_MOVING = { pondlife: 40, forest: 16, dinosaurs: 40 };
const BUGS_IN_FLIGHT = 40;      // more than this and the rest sit still, so an old computer keeps up

const GARDEN_WORLD_METHODS = {
  gardenThemeOf(kind) {
    return GARDEN_THEMES.find(theme => theme.kinds().includes(kind)) || null;
  },

  isGardenKind(kind) {
    return kind === GARDEN_RESTING || Object.prototype.hasOwnProperty.call(GARDEN_PLANT_NAMES, String(kind));
  },

  // The full name for hover text and the name card: "Eastern Tiger Swallowtail (Papilio glaucus)"
  getGardenFullName(kind) {
    const names = GARDEN_PLANT_NAMES[kind] || {};
    return (names.full || names.name || String(kind || '')) + (names.latin ? ` (${names.latin})` : '');
  },

  getGardenFreeImage(kind) {
    return GARDEN_PLANTS.includes(kind) ? this.getGardenBloomImage(kind) : `garden/${kind}-free.webp`;
  },

  // ---- The scene: a window onto the painting, with buttons for where to look

  createGardenWorld(onLook, onPots) {
    const scene = document.createElement('div');
    scene.className = 'garden-scene';
    scene.innerHTML = `
      <div class="gw-world" style="width: ${WORLD.w}px; height: ${WORLD.h}px"><img class="gw-painting" src="garden/world.webp" alt="" draggable="false"><div class="gw-things"></div></div>
      <div class="gw-places" role="group" aria-label="Look at"></div>
      <button type="button" class="gw-pots"></button>
      <div class="gw-title" aria-hidden="true"></div>
      <div class="gw-card" hidden></div>`;
    const world = {
      scene, el: scene.querySelector('.gw-world'), things: scene.querySelector('.gw-things'),
      title: scene.querySelector('.gw-title'), card: scene.querySelector('.gw-card'), potsBtn: scene.querySelector('.gw-pots'),
      shown: new Map(), fits: {}, camera: ''
    };
    scene.querySelector('.gw-places').onclick = e => {
      const btn = e.target.closest('[data-place]');
      if (btn) onLook(btn.dataset.place);
    };
    world.potsBtn.onclick = () => onPots();
    const cardFor = e => {
      const thing = e.target.closest && e.target.closest('.gw-thing');
      this.showGardenCard(world, thing);
    };
    world.things.addEventListener('pointerover', cardFor);
    world.things.addEventListener('pointerleave', () => this.showGardenCard(world, null));
    scene.addEventListener('pointerdown', cardFor);
    return world;
  },

  // The places these themes live in, and the whole garden. A place whose own family isn't among them goes by the
  // name of the first one that is (the vegetable garden with only crystals in it).
  // begun: themes that have; two that share a place then both give it their names.
  gardenPlacesOf(themes, begun = []) {
    return GARDEN_PLACES.map(place => {
      const here = themes.filter(theme => theme.place === place.key);
      if (place.key === 'all') return place;
      if (!here.length) return null;
      const both = here.filter(theme => begun.includes(theme));
      if (place.key === 'pond' && begun.some(theme => theme.key === 'houses')) return { ...place, name: 'Elf houses & pond' };
      if (both.length > 1 && place.key !== 'pond') return { ...place, name: `${both[0].name} & ${both[1].key}` };
      return place.key === 'pond' || here.some(theme => theme.key === place.key) ? place : { ...place, name: here[0].name, icon: here[0].icon };
    }).filter(Boolean);
  },

  // The buttons for where to look
  showGardenPlaces(world, themes, begun) {
    world.scene.querySelector('.gw-places').innerHTML = this.gardenPlacesOf(themes, begun).map(p =>
      `<button type="button" data-place="${p.key}" title="${p.name}" aria-label="${p.name}"><i aria-hidden="true">${p.icon}</i><span>${p.name}</span></button>`).join('');
  },

  // What a place's close-up shows once these themes (their keys) have begun
  gardenPlaceView(place, begun) {
    const at = GARDEN_PLACES.find(p => p.key === place) || GARDEN_PLACES[GARDEN_PLACES.length - 1];
    return at.opens && begun.includes(at.opens.from) ? at.opens.view : at.view;
  },

  // The scene's place on the wall and what the camera sees there: the given view of the place
  aimGardenWorld(world, place, box, potsLabel, view) {
    const at = GARDEN_PLACES.find(p => p.key === place) || GARDEN_PLACES[GARDEN_PLACES.length - 1];
    if (at.key === 'all') box = this.fitGardenFrame(box);
    Object.assign(world.scene.style, { left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px` });
    const [x, y, w, h] = view || at.view;
    const inside = { w: Math.max(1, box.w - 2 * GARDEN.frameX), h: Math.max(1, box.h - GARDEN.frameTop - GARDEN.frameBottom) };
    const cover = Math.max(inside.w / WORLD.w, inside.h / WORLD.h);
    let scale = Math.min(inside.w / w, inside.h / h);
    scale = Math.max(scale, cover);          // never past the painting's edge
    const slide = (size, middle, room) => {
      const free = room - size * scale;
      return free >= 0 ? free / 2 : Math.max(free, Math.min(0, room / 2 - middle * scale));
    };
    const tx = slide(WORLD.w, x + w / 2, inside.w);
    const ty = slide(WORLD.h, y + h / 2, inside.h);
    const camera = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`;
    if (camera !== world.camera) {
      world.scene.classList.toggle('gw-still', !world.camera);     // the first look is just there, without a move
      world.camera = camera;
      world.el.style.transform = camera;
      this.showGardenCard(world, null);
    }
    world.place = at.key;
    world.scene.querySelectorAll('[data-place]').forEach(btn => {
      const on = btn.dataset.place === at.key;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    world.potsBtn.textContent = potsLabel;
  },

  // The whole garden's frame: all of the wall when that hides only a little of the painting, else as wide or
  // as high as the painting is, in the middle
  fitGardenFrame(box) {
    const edge = { w: 2 * GARDEN.frameX, h: GARDEN.frameTop + GARDEN.frameBottom };
    const inside = { w: Math.max(1, box.w - edge.w), h: Math.max(1, box.h - edge.h) };
    const across = inside.w / WORLD.w;
    const down = inside.h / WORLD.h;
    if (Math.max(across, down) / Math.min(across, down) < 1.08) return box;
    const scale = Math.min(across, down);
    const w = Math.round(WORLD.w * scale) + edge.w;
    const h = Math.round(WORLD.h * scale) + edge.h;
    return { x: box.x + Math.round((box.w - w) / 2), y: box.y + Math.round((box.h - h) / 2), w, h };
  },

  // A theme's name across the scene when it begins
  announceGardenTheme(world, theme, ms) {
    if (!world.title.animate) return;
    world.title.textContent = `${theme.icon} ${theme.name}`;
    if (world.titleMove) world.titleMove.cancel();
    world.titleMove = world.title.animate(
      [{ opacity: 0, transform: 'translate(-50%, 12px)' }, { opacity: 1, transform: 'translate(-50%, 0)', offset: 0.18 },
        { opacity: 1, transform: 'translate(-50%, 0)', offset: 0.75 }, { opacity: 0, transform: 'translate(-50%, 0)' }],
      { duration: ms, easing: 'ease-out' });
  },

  // ---- Everything that lives in it

  gardenHash(text) {
    let h = 7;
    for (const ch of String(text)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    return (h ^ (h >>> 13)) >>> 0;
  },

  // The places on a ground for this many things, in the order they fill up: spread out from the start,
  // and the same for as long as they fit
  getGardenSpots(groundKey, count) {
    if (!this.gardenSpots) this.gardenSpots = {};
    const ground = GARDEN_GROUNDS[groundKey];
    const fit = ground.fits.findIndex(f => count <= f.most);
    const key = `${groundKey}|${fit}`;
    if (this.gardenSpots[key]) return this.gardenSpots[key];
    const { size } = ground.fits[fit];
    const spots = [];
    this.getGardenRows(ground, ground.fits[fit]).forEach(({ n, x0, x1, y, near }, row) => {
      const step = (x1 - x0) / n;
      for (let i = 0; i < n; i++) {
        const luck = this.gardenHash(`${key}|${row}|${i}`);
        spots.push({
          x: x0 + (i + 0.5) * step + ((luck % 100) / 100 - 0.5) * step * 0.3 + (row % 2 ? step * 0.18 : -step * 0.18),
          y: y + (((luck >>> 7) % 100) / 100 - 0.5) * 5,
          size: size * near * (0.95 + ((luck >>> 14) % 10) / 100),
          order: this.gardenHash(`order ${luck}`)
        });
      }
    });
    spots.sort((a, b) => a.order - b.order);
    return (this.gardenSpots[key] = { fit, spots });
  },

  // A ground's rows from back to front: how many stand in each, from where to where, and how near (big) they are
  getGardenRows(ground, fit) {
    if (ground.strips) {
      const most = fit.count || fit.most;
      const rowsFor = step => ground.strips.map(([y, x0, x1]) => ({ y, x0, x1, n: Math.max(1, Math.round((x1 - x0) / step)) }));
      let step = 200;
      while (rowsFor(step).reduce((sum, row) => sum + row.n, 0) < most) step -= 0.5;
      const ys = ground.strips.map(strip => strip[0]);
      const back = Math.min(...ys);
      const front = Math.max(...ys);
      return rowsFor(step).map(row => ({ ...row, near: ground.near[0] + (ground.near[1] - ground.near[0]) * (row.y - back) / (front - back) }));
    }
    return fit.rows.map((n, row) => {
      const t = fit.rows.length > 1 ? row / (fit.rows.length - 1) : 1;
      const mix = (a, b) => a + (b - a) * t;
      return { n, y: mix(ground.back.y, ground.front.y), x0: mix(ground.back.x0, ground.front.x0), x1: mix(ground.back.x1, ground.front.x1), near: mix(0.84, 1.04) };
    });
  },

  // Draws what a class has let out (its gardenBorder). New ones pop up or fly in when popMs is given.
  drawGardenWorld(world, currentClass, popMs = 0) {
    const all = (currentClass.gardenBorder || []).filter(f => f && f.id && this.isGardenKind(f.plant));
    const by = {};
    GARDEN_THEMES.forEach(theme => { by[theme.key] = []; });
    all.forEach(f => {
      const theme = this.gardenThemeOf(f.plant);
      if (theme) by[theme.key].push(f);
    });

    const wanted = new Map();
    Object.keys(GARDEN_GROUNDS).forEach(key => {
      const ground = GARDEN_GROUNDS[key];
      const standing = ground.of ? by[ground.of].filter(f => ground.kinds().includes(f.plant)) : by[key];
      const { spots } = this.getGardenSpots(key, standing.length);
      standing.forEach((f, i) => {
        const spot = spots[i % spots.length];
        const w = spot.size * ground.aspect;
        wanted.set(f.id, {
          f, look: `${spot.x.toFixed(1)}|${spot.y.toFixed(1)}|${spot.size.toFixed(1)}`, z: Math.round(spot.y * 2), plant: true,
          style: { left: `${(spot.x - w / 2).toFixed(1)}px`, top: `${(spot.y - spot.size * (1 - ground.foot)).toFixed(1)}px`, width: `${w.toFixed(1)}px`, height: `${spot.size.toFixed(1)}px` },
          flip: this.gardenHash(f.id) % 2 === 1
        });
      });
    });
    const flowerSpots = this.getGardenSpots('flowers', by.flowers.length).spots;
    const bugSize = by.bugs.length <= 40 ? 1 : by.bugs.length <= 80 ? 0.84 : 0.7;      // a crowd is drawn a little smaller
    by.bugs.forEach((f, i) => wanted.set(f.id, this.placeGardenBug(f, i, flowerSpots, by.flowers.length, bugSize)));
    // Animals: a crowd of one family is drawn a little smaller
    const crowd = (n, steps) => steps.find(([most]) => n <= most)[1];
    const animals = (key, things, steps) => {
      const counts = { moving: 0, most: ANIMALS_MOVING[key] };
      const size = crowd(things.length, steps);
      things.forEach((f, i) => wanted.set(f.id, this.placeGardenAnimal(f, i, counts, size)));
    };
    animals('pondlife', by.pondlife, [[30, 1], [60, 0.82], [90, 0.7], [Infinity, 0.58]]);
    animals('forest', by.forest.filter(f => ANIMAL_WAYS[f.plant]), [[16, 1], [30, 0.84], [48, 0.7], [Infinity, 0.58]]);
    animals('dinosaurs', by.dinosaurs, [[26, 1.24], [50, 1], [80, 0.78], [Infinity, 0.6]]);

    world.shown.forEach((shown, id) => {
      if (wanted.has(id)) return;
      shown.el.remove();
      world.shown.delete(id);
    });
    wanted.forEach((thing, id) => {
      let shown = world.shown.get(id);
      // The same id may be another kind after the year was worked out again
      const kind = `${thing.f.plant}${thing.way || ''}`;
      if (shown && shown.kind !== kind) {
        shown.el.remove();
        shown = null;
      }
      const isNew = !shown;
      if (isNew) {
        const el = document.createElement('div');
        el.className = `gw-thing ${thing.plant ? 'gw-plant' : 'gw-animal'}${thing.way || ''}`;
        el.dataset.id = id;
        el.innerHTML = `<img src="${this.getGardenFreeImage(thing.f.plant)}" alt="" draggable="false">`;
        if (thing.flip) el.firstChild.classList.add('gw-flip');
        shown = { el, look: '', kind };
        world.shown.set(id, shown);
        world.things.appendChild(el);
      }
      shown.f = thing.f;
      if (shown.look !== thing.look) {
        shown.look = thing.look;
        Object.assign(shown.el.style, thing.style, { zIndex: thing.z });
        Object.entries(thing.vars || {}).forEach(([name, value]) => shown.el.style.setProperty(name, value));
      }
      if (isNew && popMs > 60 && !this.prefersNoMotion() && shown.el.firstChild.animate) {
        const turn = thing.flip ? 'scaleX(-1)' : '';
        shown.el.firstChild.animate(thing.plant
          ? [{ transform: `scale(0.2, 0) ${turn}` }, { transform: `scale(1.04, 1.1) ${turn}`, offset: 0.65 }, { transform: turn || 'none' }]
          : thing.drops ? [{ transform: `translate(0, -150px) scale(0.6) ${turn}`, opacity: 0 }, { transform: turn || 'none', opacity: 1 }]
            : [{ transform: `translate(260px, 160px) scale(0.3) ${turn}`, opacity: 0 }, { transform: turn || 'none', opacity: 1 }],
        { duration: Math.min(900, popMs * 2), easing: 'ease-out' });
      }
    });
    world.currentClass = currentClass;
    return Object.fromEntries(Object.entries(by).map(([key, things]) => [key, things.length]));
  },

  // An insect sits on one of the class's flowers, or flies a round of its own over them
  placeGardenBug(f, i, flowerSpots, flowers, size) {
    const way = BUG_WAYS[f.plant] || { width: 56 };
    const luck = n => (this.gardenHash(`${f.id} ${n}`) % 1000) / 1000;
    const width = way.width * size * (0.92 + luck('size') * 0.2);
    const sits = way.sits || i >= BUGS_IN_FLIGHT || luck('sits') < 0.22;
    let x = 130 + luck('x') * 780;
    let y = 150 + luck('y') * 170;
    if (sits && flowers) {
      const spot = flowerSpots[Math.floor(luck('flower') * Math.min(flowers, flowerSpots.length))];
      x = spot.x + (luck('lean') - 0.5) * spot.size * 0.3;
      y = spot.y - spot.size * (0.5 + luck('high') * 0.35);
    } else if (sits) {
      // No flowers to sit on: on the ground they would stand on
      const { back, front } = GARDEN_GROUNDS.flowers;
      x = back.x0 + luck('x') * (back.x1 - back.x0);
      y = back.y + luck('y') * (front.y - back.y) - width * 0.2;
    }
    const vars = {};
    if (!sits) {
      // Four places to fly to and back, never out of the flower garden's close-up
      for (let n = 1; n <= 4; n++) {
        vars[`--x${n}`] = `${(100 + luck(`x${n}`) * 840 - x).toFixed(0)}px`;
        vars[`--y${n}`] = `${(130 + luck(`y${n}`) * 230 - y).toFixed(0)}px`;
        vars[`--r${n}`] = way.flutters ? `${((luck(`r${n}`) - 0.5) * 70).toFixed(0)}deg` : `${((luck(`r${n}`) - 0.5) * 16).toFixed(0)}deg`;
      }
      vars['--round'] = `${(24 + luck('round') * 18).toFixed(1)}s`;
    } else {
      vars['--r0'] = way.flutters ? `${((luck('r0') - 0.5) * 60).toFixed(0)}deg` : '0deg';
    }
    vars['--beat'] = `${(sits ? 2.6 + luck('beat') * 2 : 0.34 + luck('beat') * 0.22).toFixed(2)}s`;
    vars['--since'] = `${(-luck('since') * 40).toFixed(1)}s`;
    return {
      f, vars, z: 2000 + i, plant: false, look: `${x.toFixed(0)}|${y.toFixed(0)}|${size}`,
      way: `${sits ? ' gw-sits' : ' gw-flies'}${way.flutters ? ' gw-flutters' : ''}`,
      style: { left: `${(x - width / 2).toFixed(1)}px`, top: `${(y - width / 2.6).toFixed(1)}px`, width: `${width.toFixed(1)}px` },
      flip: !way.flutters && f.plant !== 'greendarner' && luck('flip') < 0.5
    };
  },

  // An animal where its kind lives. counts: how many there are of each way of living so far.
  placeGardenAnimal(f, i, counts, size) {
    const way = { ...ANIMAL_WAYS[f.plant] };
    if (way.lives === 'glade' && (counts.glade || 0) >= 2 * (counts.bigtree || 0) + 2) way.lives = 'bigtree';
    const home = ANIMAL_HOMES[way.lives];
    const luck = n => (this.gardenHash(`${f.id} ${n}`) % 1000) / 1000;
    const nth = counts[way.lives] = (counts[way.lives] || 0) + 1;
    let width = way.width * size * (0.92 + luck('size') * 0.18);
    let flip = luck('flip') < 0.5;
    const vars = {};
    let left, foot, z;
    let by = 0;               // how far it goes to the side, and down
    let down = 0;
    if (way.lives === 'perch' || way.lives === 'shallow' || way.lives === 'branch') {
      const [x, y] = home[(nth - 1) % home.length];
      const again = Math.floor((nth - 1) / home.length);      // a second one on the same spot sits beside the first
      if (way.lives !== 'branch') width *= 0.72 + 0.32 * (y - 540) / 150;
      left = x - width / 2 + (again ? (again % 2 ? 1 : -1) * Math.ceil(again / 2) * width * 0.5 : 0);
      foot = y;
      z = Math.round(y * 2) + (way.lives === 'perch' ? 1 : 0);
    } else if (way.lives === 'land') {
      // Along all the strips of land laid end to end, each one as far from the last as can be
      const total = home.reduce((sum, [, x0, x1]) => sum + x1 - x0, 0);
      let at = (nth * 0.618034 + luck('x') * 0.05) % 1 * total;
      const [y, x0, x1, near] = home.find(([, a, b]) => at < b - a || (at -= b - a) < 0) || home[0];
      width *= near;
      left = Math.max(x0, Math.min(x1 - width, x0 + at - width / 2));
      if (x1 - x0 < width) left = x0 + (x1 - x0 - width) / 2;
      left = Math.max(4, Math.min(WORLD.w - 4 - width, left));
      foot = y + (luck('y') - 0.5) * 6;
      z = Math.round(foot * 2);
      const side = flip ? left - x0 : x1 - width - left;
      by = (flip ? -1 : 1) * Math.max(0, Math.min(side, 60 + luck('far') * 150));
      if (Math.abs(by) < 24) by = 0;
    } else {
      // In a box: from one place to another and back. They spread out: each one goes on from the one before by these
      // two shares of the width and the height, which never fall into rows (the plane's own golden ratio).
      const high = home.hangs ? width * way.aspect : 0;
      const y = home.y0 + high + (nth * 0.5698 + 0.3 + luck('y') * 0.12) % 1 * (home.y1 - home.y0 - high);
      if (home.near) width *= home.near[0] + (home.near[1] - home.near[0]) * (y - home.y0) / (home.y1 - home.y0);
      const room = Math.max(1, home.x1 - home.x0 - width);
      const x = (nth * 0.7549 + luck('x') * 0.12) % 1 * room;
      const far = { water: 0.32 + luck('far') * 0.4, sky: 0.3 + luck('far') * 0.4, floor: 0.1 + luck('far') * 0.14 }[way.lives] || 0.14 + luck('far') * 0.2;
      // to the side with more room, or either when both have enough; never past the box
      const fits = [x, room - x].map(side => side >= room * far);
      const goesLeft = fits[0] && fits[1] ? luck('way') < 0.5 : x > room - x;
      by = goesLeft ? -Math.min(x, room * far) : Math.min(room - x, room * far);
      left = home.x0 + x;
      foot = y;
      z = { water: 3000 + i % 300, floor: 3300 + Math.round(y - home.y0), sky: 2900 + i % 100 }[way.lives] || Math.round(y * 2);
      if (home.hangs) down = Math.max(home.y0 + high - y, Math.min(home.y1 - y, (luck('down') - 0.5) * 60));
    }
    const moves = by !== 0 && counts.moving < counts.most;
    if (moves) {
      counts.moving++;
      flip = false;
      const speed = (home.speed || 13) * (0.8 + luck('speed') * 0.5);
      vars['--x1'] = `${by.toFixed(0)}px`;
      vars['--y1'] = `${down.toFixed(0)}px`;
      vars['--face'] = by < 0 ? '-1' : '1';
      vars['--round'] = `${(2.3 * Math.abs(by) / speed + 4).toFixed(1)}s`;
      vars['--since'] = `${(-luck('since') * 90).toFixed(1)}s`;
    }
    const height = width * way.aspect;
    const walks = ['land', 'glade', 'bigtree'].includes(way.lives);
    return {
      f, vars, z, plant: false, drops: true, look: `${left.toFixed(0)}|${foot.toFixed(0)}|${width.toFixed(0)}`,
      way: `${moves ? ' gw-swims' : ''}${moves && walks ? ' gw-walks' : ''}${way.lives === 'surface' ? ' gw-floats' : way.lives === 'shallow' ? ' gw-wades' : ''}`,
      style: { left: `${left.toFixed(1)}px`, top: `${(foot - height).toFixed(1)}px`, width: `${width.toFixed(1)}px` },
      flip: flip && way.lives !== 'branch'
    };
  },

  // The name card beside a plant or animal you point at: its name, whose it is
  showGardenCard(world, thing) {
    const card = world.card;
    const shown = thing && world.shown.get(thing.dataset.id);
    if (!shown) {
      card.hidden = true;
      return;
    }
    const names = GARDEN_PLANT_NAMES[shown.f.plant] || {};
    const name = this.getStudentProfile(world.currentClass, shown.f.student).firstName || shown.f.student;
    card.innerHTML = `<strong>${this.escapeHtml(names.full || names.name || '')}</strong>${names.latin ? `<em>${this.escapeHtml(names.latin)}</em>` : ''}<span>${this.escapeHtml(name)}</span>`;
    card.hidden = false;
    const box = world.scene.getBoundingClientRect();
    const at = thing.firstChild.getBoundingClientRect();
    const x = Math.max(6, Math.min(box.width - card.offsetWidth - 22, at.left + at.width / 2 - box.left - card.offsetWidth / 2));
    const above = at.top - box.top - card.offsetHeight - 8;
    card.style.left = `${x}px`;
    card.style.top = `${above > 40 ? above : Math.min(box.height - card.offsetHeight - 26, at.bottom - box.top + 6)}px`;
  }
};
