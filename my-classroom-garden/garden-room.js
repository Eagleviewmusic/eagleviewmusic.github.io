// The garden's wall: a window onto the big garden (garden-world.js) and the shelves with the pots around it, or below it.
// Both the Simulation (simulation.js) and a real class's Garden (garden-class.js) are drawn on such a wall:
//   wall.space   the room there is: { width, height }          wall.zoom    how much CSS zoom enlarges it (1 = none)
//   wall.pots    Map: student -> { seat }, the pots' elements  wall.world   the scene (createGardenWorld)
//   wall.room    what fitGardenWall made of it: { shelves, scene, shape, below }
//   wall.below   the garden over the whole wall, the pots below it
//   wall.look    the place chosen by hand; null = where the class is growing
//   wall.linger  { place, timer } while the view still waits at the old place after a theme is over
//
// Loaded before script.js, which adds these functions to the app.

// The wall: the window to the garden in its top left corner, with shelves beside it and below it; or, in a
// tall window, the whole wall's width with the shelves below. sides: the shares of the width it may have
const GARDEN_ROOM = { sides: [0.68, 0.64, 0.6, 0.56, 0.52, 0.48, 0.44, 0.38], gap: 12, goodPot: 95, goodScale: 0.8, smallPot: 62 };
// With the garden over the whole wall the pots stand below it: how much of them already shows, to scroll to, and their size
const GARDEN_BELOW = { peek: 34, pots: [84, 122] };
const GARDEN_GLIDE_MS = 1000;       // the pots' way to their new places when the window changes its shape

const GARDEN_ROOM_METHODS = {
  // The window to the garden and the empty shelves, in an emptied container
  furnishGardenWall(wall, container, { onLook, onPots }) {
    container.innerHTML = '';
    container.className = 'chart-container sim-room';
    if (wall.world) wall.world.camera = '';
    else wall.world = this.createGardenWorld(onLook, onPots);
    const shelves = document.createElement('div');
    shelves.className = 'chart-container layout-garden sim-shelves';
    container.append(shelves, wall.world.scene);
    wall.room = { shelves, shape: '' };
  },

  // The window's shape follows what the place where the class is growing has to show: wide and low for a
  // close-up, taller once a second layer opens below it. The shelves make room. Or it has the whole wall, and
  // the shelves stand below it.
  //   names    whose pots, in order        place    what the window shows
  //   growing  where the class is growing  begun    the themes (their keys) that have begun
  fitGardenWall(wall, { names, place, growing, begun, glides }) {
    const { shelves } = wall.room;
    if (wall.linger && wall.room.shape) return;          // not before the view moves on
    const below = place === 'all' || Boolean(wall.below);
    // Beside the shelves its shape is for where the class is growing, also while you look at another place
    const view = this.gardenPlaceView(below || growing === 'all' ? place : growing, begun);
    const { width, height } = wall.space;
    const tag = this.gardenCardHeight(100);              // taller while scores are given on the pots
    const shape = [below, view, width, height, tag, names.join('|')].join();
    if (wall.room.shape === shape) return;
    const before = glides && !this.prefersNoMotion() ? this.getGardenWallPlaces(wall) : null;
    const room = below ? this.planPotsBelow(wall.space, names.length, view, place) : this.planGardenRoom(wall.space, names.length, view);
    Object.assign(shelves.parentElement.style, { width: `${width}px`, height: `${Math.max(height, room.bottom)}px` });
    shelves.style.setProperty('--garden-w', `${room.w}px`);
    while (shelves.children.length > room.shelves.length) shelves.lastChild.remove();
    let next = 0;
    room.shelves.forEach((shelf, i) => {
      const bed = shelves.children[i] || shelves.appendChild(document.createElement('div'));
      bed.className = 'garden-bed';
      Object.assign(bed.style, { left: `${shelf.x}px`, top: `${shelf.y}px`, width: `${shelf.w}px` });
      bed.replaceChildren(...names.slice(next, next + shelf.pots).map(name => wall.pots.get(name).seat));
      next += shelf.pots;
    });
    wall.room = { scene: room.scene, shelves, shape, below };
    if (before) this.glideGardenWall(wall, before);
  },

  // The shelves and what the window looks at
  arrangeGardenWall(wall, { names, place, growing, begun, glides }) {
    this.fitGardenWall(wall, { names, place, growing, begun, glides });
    this.aimGardenWorld(wall.world, place, wall.room.scene, place === 'all' ? 'See the pots ↓' : wall.below ? 'Pots beside' : 'Pots below', this.gardenPlaceView(place, begun));
  },

  // The view stays at `place` for a moment, then `then` moves it on
  lingerGardenWall(wall, place, ms, then) {
    this.endGardenLinger(wall);
    wall.linger = { place, timer: setTimeout(() => {
      this.endGardenLinger(wall);
      then();
    }, ms) };
  },

  endGardenLinger(wall) {
    if (wall.linger) clearTimeout(wall.linger.timer);
    wall.linger = null;
  },

  // The pots beside the garden or below it. Under the whole garden they always stand below: there the button goes to them.
  toggleGardenPots(wall, place, viewport, arrange) {
    this.endGardenLinger(wall);
    if (place === 'all') {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: this.prefersNoMotion() ? 'auto' : 'smooth' });
      return;
    }
    wall.below = !wall.below;
    arrange();
  },

  getGardenWallPlaces(wall) {
    const places = new Map();
    [...wall.room.shelves.children].forEach((bed, i) => places.set(i, bed.getBoundingClientRect()));
    wall.pots.forEach((pot, name) => places.set(name, pot.seat.getBoundingClientRect()));
    return places;
  },

  // Shelves and pots glide from where they were (getGardenWallPlaces) to where they stand now
  glideGardenWall(wall, before) {
    const beds = new Map();
    const zoom = wall.zoom || 1;
    const move = (el, key, carried, resizes) => {
      const was = before.get(key);
      const is = el.getBoundingClientRect();
      if (!was || !was.width || !is.width) return null;
      const at = resizes ? 0.5 : 0;
      const by = { x: (was.left + was.width * at - is.left - is.width * at) / zoom, y: (was.top + was.height * at - is.top - is.height * at) / zoom };
      const size = resizes ? was.width / is.width : 1;
      return { el, by, x: by.x - (carried ? carried.x : 0), y: by.y - (carried ? carried.y : 0), size };
    };
    const moves = [...wall.room.shelves.children].map((bed, i) => {
      const m = move(bed, i, null, false);
      if (m) beds.set(bed, m.by);
      return m;
    });
    wall.pots.forEach((pot, name) => moves.push(move(pot.seat, name, beds.get(pot.seat.parentElement), true)));
    moves.filter(Boolean).forEach(({ el, x, y, size }) => {
      if (Math.abs(x) < 0.5 && Math.abs(y) < 0.5 && Math.abs(size - 1) < 0.01) return;
      el.animate([{ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${size.toFixed(4)})` }, { transform: 'none' }],
        { duration: GARDEN_GLIDE_MS, easing: 'cubic-bezier(0.45, 0.05, 0.2, 1)' });
    });
  },

  // A picture that has just changed: the plant pops up a little
  popGardenPlant(seat, ms, delay = 0) {
    const img = seat.querySelector('img.garden-plant');
    if (!img || ms <= 60 || this.prefersNoMotion() || !img.animate) return;
    img.animate([{ transform: 'scale(0.97, 0.9)' }, { transform: 'scale(1.01, 1.04)', offset: 0.6 }, { transform: 'none' }],
      { duration: ms, delay, easing: 'ease-out', fill: 'backwards' });
  },

  // The garden over the whole wall, but for the tops of the first pots; and the pots on shelves below it
  planPotsBelow(space, count, view, place) {
    const { gap } = GARDEN_ROOM;
    const frame = { x: 2 * GARDEN.frameX, y: GARDEN.frameTop + GARDEN.frameBottom };
    let scene = { x: 0, y: 0, w: space.width, h: Math.max(180, space.height - GARDEN_BELOW.peek) };
    if (place === 'all') scene = { ...this.fitGardenFrame(scene), y: 0 };
    else scene.h = Math.round(Math.min(scene.h, (space.width - frame.x) * view[3] / view[2] * 1.12 + frame.y));
    // Big pots, in rows as full as can be
    const perRow = w => Math.max(1, Math.floor((space.width - GARDEN.bedPadX) / (w * GARDEN.pitch)));
    let w = GARDEN_BELOW.pots[0];
    let best = 0;
    for (let at = GARDEN_BELOW.pots[1]; at >= GARDEN_BELOW.pots[0]; at--) {
      const rows = Math.ceil(count / perRow(at));
      const score = at / GARDEN_BELOW.pots[1] + count / (rows * perRow(at));
      if (score > best + 1e-6) [w, best] = [at, score];
    }
    const rows = Math.ceil(count / perRow(w));
    const each = this.gardenCardHeight(w) + GARDEN.bedPadY;
    const shelves = [];
    for (let i = 0, left = count; i < rows; i++) {
      const pots = Math.ceil(left / (rows - i));
      left -= pots;
      shelves.push({ x: 0, y: scene.h + gap + i * (each + gap), w: space.width, pots });
    }
    return { w, scene, shelves, bottom: Math.floor(scene.h + rows * (each + gap)) };
  },

  // The way to share the wall that gives both big pots and a good look outside, for this shape of view
  planGardenRoom(space, count, view) {
    const { gap } = GARDEN_ROOM;
    const W = space.width;
    const H = space.height;
    const frame = { x: 2 * GARDEN.frameX, y: GARDEN.frameTop + GARDEN.frameBottom };
    const shelfH = w => this.gardenCardHeight(w) + GARDEN.bedPadY;
    const holds = (width, w) => Math.max(0, Math.floor((width - GARDEN.bedPadX) / (w * GARDEN.pitch)));
    const worth = share => share < 1 ? share : 1 + (share - 1) * 0.5;      // past a good size, bigger counts less
    // With two layers to show, the window counts double: it grows taller and the pots make a little room
    const twice = view[3] / view[2] > 0.52 ? 2 : 1;
    let best = null;
    // This many shelves beside the window (none: it has the wall's whole width) and below it, with pots this wide
    const plan = (sceneW, beside, below, w) => {
      const sideW = beside ? W - sceneW - gap : 0;
      if (beside * holds(sideW, w) + below * holds(W, w) < count) return;
      const row = shelfH(w) + gap;
      const least = Math.max(120, beside * row - gap);
      const most = H - below * row;
      if (most < least) return;
      const h = Math.round(Math.max(least, Math.min(most, (sceneW - frame.x) * view[3] / view[2] + frame.y)));
      const scale = Math.min((sceneW - frame.x) / view[2], (h - frame.y) / view[3]);
      const small = Math.min(1, w / GARDEN_ROOM.smallPot);       // names on the pots must stay readable
      const wasted = Math.max(0, (sceneW - frame.x) / scale / view[2] - 1);      // wider than there is to see
      const score = worth(w / GARDEN_ROOM.goodPot) * small + twice * Math.min(1.12, worth(scale / GARDEN_ROOM.goodScale)) - wasted * 0.1;
      if (!best || score > best.score) best = { score, w, beside, below, sideW, scene: { x: 0, y: 0, w: sceneW, h } };
    };
    for (let w = GARDEN.maxW; w >= GARDEN.minW; w -= 1) {
      GARDEN_ROOM.sides.forEach(share => {
        const sceneW = Math.round((W - gap) * share);
        if (sceneW < 280) return;
        for (let beside = 1; beside <= 4; beside++) {
          for (let below = 0; below <= 3; below++) plan(sceneW, beside, below, w);
        }
      });
      for (let below = 1; below <= 4; below++) plan(W, 0, below, w);
    }
    if (!best) {
      // Too small for everyone: the smallest pots under the window, and the page scrolls
      const h = Math.round(Math.min(W * 0.62, Math.max(200, H * 0.6)));
      best = { w: GARDEN.minW, beside: 0, below: Math.ceil(count / Math.max(1, holds(W, GARDEN.minW))), sideW: 0, scene: { x: 0, y: 0, w: W, h } };
    }

    // Each shelf stands at the foot of its share of the wall beside the window, or below it
    const { w, beside, below, sideW, scene } = best;
    const sideH = (below ? scene.h : Math.max(scene.h, H)) + gap;
    const lowH = below ? Math.max(shelfH(w) + gap, (H - scene.h) / below) : 0;
    const shelves = [];
    for (let i = 0; i < beside; i++) shelves.push({ x: W - sideW, y: (i + 1) * sideH / beside - gap - shelfH(w), w: sideW, most: holds(sideW, w) });
    for (let i = 0; i < below; i++) shelves.push({ x: 0, y: scene.h + (i + 1) * lowH - shelfH(w), w: W, most: holds(W, w) });
    // Everyone's pots over the shelves, each as full as the others for its length
    let left = count;
    let room = shelves.reduce((sum, shelf) => sum + shelf.most, 0);
    shelves.forEach(shelf => {
      shelf.pots = Math.min(shelf.most, Math.ceil(left * shelf.most / Math.max(1, room)));
      left -= shelf.pots;
      room -= shelf.most;
    });
    const last = shelves[shelves.length - 1];
    return { w, scene, shelves: shelves.filter(shelf => shelf.pots > 0), bottom: Math.floor(last.y + shelfH(w)) };
  }
};
