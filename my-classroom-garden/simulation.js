// The Simulation tab: a pretend class whose garden grows through a whole plan (garden-plan.js) in seconds.
//
// The pretend class is made here and kept only here (app.simulation.cls). It is never one of app.classes,
// so nothing done in this tab is saved, exported, or able to touch a real class. Only the plan itself is saved.
//
// Counting the classes, dealing out kinds, replanting and the shelves are the Garden's own functions in script.js:
// change the Garden and this shows it. Which kinds grow when, and how many classes each stage lasts, come from the plan.
//
// Whatever is full-grown goes out into the big garden (garden-world.js): the scene beside or above the shelves
// (garden-room.js, shared with the real classes' Garden).
//
// It also plays a real class's plan before it starts ("Try it", garden-class.js): sim.preview, with what that class has in
// its garden already.
//
// Loaded before script.js, which adds these functions to the app.

const SIM_CLASS_ID = 'class-simulation';
const SIM_NAMES = ['Ada', 'Bruno', 'Cleo', 'Dev', 'Elsie', 'Felix', 'Greta', 'Hugo', 'Iris', 'Jonah', 'Kiki', 'Leo',
  'Mabel', 'Nico', 'Opal', 'Pablo', 'Quinn', 'Rosa', 'Sam', 'Tessa', 'Umar', 'Vera', 'Wes', 'Yuki',
  'Zane', 'Anya', 'Basil', 'Coral', 'Dario', 'Esme', 'Finn', 'Gia', 'Hank', 'Inez', 'Jude', 'Kai', 'Lula', 'Milo', 'Nell', 'Otis'];
const SIM_ABSENCES = { none: 0, few: 0.05, many: 0.18 };   // the share of the class away each day
const SIM_YEAR_MS = { slow: 75000, normal: 30000, fast: 10000 };   // how long the whole plan takes to play
const SIM_CLASS_MS = 1500;       // but no class of a short one takes longer than this
const SIM_HOUR = 3600000;
const SIM_LINGER_MS = 1500;      // when a theme is over: how long you still see its last ones go out before the view moves on
const SIMULATION_METHODS = {
  isSimulating() {
    return this.currentViewMode === 'simulation';
  },

  isSimulationClass(cls) {
    return Boolean(cls && this.simulation && cls === this.simulation.cls);
  },

  // ---- The pretend class

  newSimulation(plan, kept) {
    const sim = {
      plan,
      seed: Math.floor(Math.random() * 1e9),
      marks: new Map(),      // absences changed by hand: 'class number|name' -> away or not
      byHand: new Set(),     // flowers replanted by hand: 'class number|name'
      growth: new Map(),     // what getGardenGrowth has worked out, until the next change
      playing: false,
      pots: new Map(),
      look: null,            // the place you chose to look at; null = wherever the class is growing now
      below: false,          // the garden over the whole wall, the pots below it
      preview: false,        // a class's plan being tried: not saved
      already: [],           // what stands in the garden from the first day on (only then)
      ...kept
    };
    this.simulation = sim;
    this.resetSimulationClass();
    return sim;
  },

  // Back to the first day, with this seed's plants
  resetSimulationClass() {
    const sim = this.simulation;
    const names = SIM_NAMES.slice(0, sim.plan.size);
    sim.year = this.planGarden(sim.plan);
    sim.dates = sim.year.dates;
    sim.n = 0;               // classes held so far; the next one is dates[n]
    sim.growth.clear();
    sim.dealing = 0;         // the part of the plan new pots are dealt from
    sim.cls = {
      id: SIM_CLASS_ID, name: 'Simulation', attendancePace: 'daily', classList: names, studentProfiles: {},
      gardenStart: new Date(sim.dates[0]).toISOString(), attendanceDates: [], gardenPlants: {}, gardenNewPlants: {},
      gardenBorder: sim.already.map((thing, i) => ({ ...thing, id: `sim-0-${i}`, student: names[i % names.length], at: 0, isOld: true })),
      gardenPots: {}         // how each pot grows, by student and by what started it (setSimulatedPot)
    };
    this.seedSimulationChance('first plants');
    this.assignGardenPlants(sim.cls);
    names.forEach(name => this.setSimulatedPot(name, 'first', 0, 0));
    sim.growth.clear();
  },

  // ---- The plan

  // The part of the plan (its theme) of class n (0 = the first): its number in year.parts, or their number once it is over
  simulationThemeAt(n) {
    const { parts } = this.simulation.year;
    const part = parts.findIndex(({ to }) => n < to);
    return part < 0 ? parts.length : part;
  },

  simulationRoundAt(n) {
    const { rounds } = this.simulation.year;
    const round = rounds.findIndex(({ to }) => n < to);
    return round < 0 ? rounds.length : round;
  },

  // How long one class takes when the plan plays, in ms
  simulationClassMs() {
    const sim = this.simulation;
    return Math.min(SIM_CLASS_MS, SIM_YEAR_MS[sim.plan.speed] / sim.dates.length);
  },

  // How long a theme is on when the plan plays, in ms
  simulationThemeMs(part) {
    const { from, to } = this.simulation.year.parts[part];
    return this.simulationClassMs() * (to - from);
  },

  // The theme you are looking at: the one of the class just held. The pots of the theme before go out in the
  // first class of a new one, so until then the view stays where they will land.
  simulationThemeNow() {
    return this.simulationThemeAt(Math.max(0, this.simulation.n - 1));
  },

  // The themes that have begun by then; after the last class, all of them
  simulationThemesSoFar() {
    return this.simulation.year.parts.slice(0, this.simulationThemeNow() + 1).map(part => part.theme.key);
  },

  // The themes whose places can be looked at: the plan's, and that of what stood in the garden before it
  simulationPlaceThemes() {
    const { year, already } = this.simulation;
    return GARDEN_THEMES.filter(theme => year.parts.some(part => part.theme === theme) || already.some(thing => theme.kinds().includes(thing.plant)));
  },

  getSimulationKinds() {
    const part = this.simulation.year.parts[this.simulation.dealing];
    return part ? part.kinds : [GARDEN_RESTING];
  },

  // The round a new pot on class n would belong to: the one it falls in, or the next when too little of that is left
  // to grow in. The number of rounds = nothing more to grow.
  simulationRoundFor(n) {
    const { rounds } = this.simulation.year;
    const now = this.simulationRoundAt(n);
    return now < rounds.length && rounds[now].to - n < this.gardenRoundLeast(rounds[now]) ? now + 1 : now;
  },

  // How the student's pot that begins with class n grows: ready with everyone else's of its round. A late one has
  // fewer classes left, so its stages are shorter, and it skips some if it must.
  setSimulatedPot(student, start, round, n) {
    const sim = this.simulation;
    const { rounds } = sim.year;
    const pots = sim.cls.gardenPots[student] || (sim.cls.gardenPots[student] = {});
    if (round >= rounds.length) return;
    pots[start] = { round, ...this.newGardenPot(rounds[round], n) };
  },

  // The pot on the student's shelf, or undefined when it is empty
  getSimulatedPot(student) {
    const { cls } = this.simulation;
    const { starts } = this.getGardenGrowth(cls, student);
    return cls.gardenPots[student][starts[starts.length - 1]];
  },

  // The stage of the pot begun at `start` after so many classes
  simulationStageFor(student, start, sessions) {
    const pot = (this.simulation.cls.gardenPots[student] || {})[start];
    return pot ? this.gardenPotStage(pot, sessions) : 1;
  },

  isFullGrownInSimulation(student) {
    return this.getGardenGrowth(this.simulation.cls, student).stage === GARDEN_STAGES;
  },

  // Does a full-grown pot make way on class n? When its round is over and there is still time for one of the round
  // that is on now: else it stays on show and starts the next round with the class. In the last round nothing is
  // worth waiting for.
  mayGoOutInSimulation(student, n) {
    const { rounds } = this.simulation.year;
    const pot = this.getSimulatedPot(student);
    if (!pot) return false;
    if (pot.round === rounds.length - 1) return true;
    const now = this.simulationRoundAt(n);
    const next = this.simulationRoundFor(n);
    return pot.round < now && (next === now || next === rounds.length);
  },

  // The same luck every time for the same moment, so going back and forth shows the same year
  seedSimulationChance(moment) {
    const sim = this.simulation;
    let a = (this.nameHash(moment) ^ sim.seed) >>> 0;
    sim.chance = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },

  // Is the student away on class n (0 = the first)?
  isAwayInSimulation(student, n) {
    const sim = this.simulation;
    const mark = sim.marks.get(`${n}|${student}`);
    if (mark !== undefined) return mark;
    this.seedSimulationChance(`away ${n} ${student}`);
    return sim.chance() < SIM_ABSENCES[sim.plan.absences];
  },

  // Out into the garden before class n, and a new pot of the round there is then: nobody gets two of one round
  replantInSimulation(student, at, time, n) {
    const sim = this.simulation;
    const { rounds, parts } = sim.year;
    this.seedSimulationChance(`replant ${at} ${student}`);
    const round = Math.max(this.simulationRoundFor(n), this.getSimulatedPot(student).round + 1);
    sim.dealing = round < rounds.length ? rounds[round].part : parts.length;
    let id = `sim-${at}-${student}`;
    if (sim.cls.gardenBorder.some(flower => flower.id === id)) id += '-2';
    const flower = this.replantGardenFlower(sim.cls, student, { id, date: new Date(time).toISOString() });
    flower.at = at;
    this.setSimulatedPot(student, this.gardenReplantStart(flower), round, n);
    sim.growth.delete(student);
  },

  // Holds the next class: what is full-grown goes out into the garden first (it was on show since the class
  // before), then attendance is taken and the pots of everyone present grow
  holdSimulatedClass() {
    const sim = this.simulation;
    const n = sim.n;
    if (n >= sim.dates.length) return;
    const day = sim.dates[n];
    const statuses = {};
    sim.cls.classList.forEach((student, i) => {
      const away = this.isAwayInSimulation(student, n);
      statuses[student] = away ? 'absent' : 'present';
      if (sim.plan.replant === 'auto' && !away && this.isFullGrownInSimulation(student) && this.mayGoOutInSimulation(student, n)) {
        this.replantInSimulation(student, n + 1, day + 8 * SIM_HOUR + i * 1000, n);
      }
    });
    sim.cls.attendanceDates.push({ id: `sim-day-${n}`, timestamp: day, takenAt: day + 9 * SIM_HOUR, statuses });
    sim.n = n + 1;
    sim.growth.clear();
    // After the last class there is no next one to wait for: all that is full-grown goes out
    if (sim.plan.replant === 'auto' && sim.n === sim.dates.length) {
      sim.cls.classList.forEach((student, i) => {
        if (this.getSimulatedPot(student) && this.isFullGrownInSimulation(student)) this.replantInSimulation(student, sim.n, day + 11 * SIM_HOUR + i * 1000, sim.n);
      });
    }
    // Replanted by hand after this class, the last time you were here
    sim.cls.classList.forEach(student => {
      if (sim.byHand.has(`${sim.n}|${student}`)) this.replantByHand(student);
    });
  },

  replantByHand(student) {
    const sim = this.simulation;
    if (sim.n === 0 || !this.getSimulatedPot(student) || !this.isFullGrownInSimulation(student)) return false;
    this.replantInSimulation(student, sim.n, sim.dates[sim.n - 1] + 10 * SIM_HOUR + sim.cls.classList.indexOf(student) * 1000, sim.n);
    return true;
  },

  // To the moment after class n
  goToSimulatedClass(n) {
    const sim = this.simulation;
    n = Math.max(0, Math.min(sim.dates.length, Math.round(n)));
    if (n < sim.n) {
      sim.cls.attendanceDates.length = n;
      sim.cls.gardenBorder = sim.cls.gardenBorder.filter(flower => flower.at <= n);
      sim.n = n;
      sim.growth.clear();
    }
    while (sim.n < n) this.holdSimulatedClass();
  },

  // ---- The buttons

  // Opens the tab, or draws it again after something outside it changed
  showSimulation() {
    if (!this.simulation) this.newSimulation(this.getGardenPlan());
    this.preloadGardenImages();
    this.preloadGardenThemes();
    if (!this.isSimulationWired) {
      this.isSimulationWired = true;
      window.addEventListener('resize', () => this.renderSimulation());
    }
    this.renderSimulation();
  },

  toggleSimulationPlay() {
    const sim = this.simulation;
    if (sim.playing) {
      this.pauseSimulation();
      return;
    }
    if (sim.n >= sim.dates.length) this.goToSimulatedClass(0);
    sim.playing = true;
    this.renderSimulation();
    this.startSimulationClock();
  },

  // Runs by the clock, so a slow computer skips drawings, not time
  startSimulationClock() {
    const sim = this.simulation;
    const from = { n: sim.n, at: performance.now() };
    const each = this.simulationClassMs();
    const tick = now => {
      if (!sim.playing || this.simulation !== sim) return;
      const due = Math.min(sim.dates.length, from.n + Math.floor((now - from.at) / each));
      if (due > sim.n) {
        this.goToSimulatedClass(due);
        if (sim.n >= sim.dates.length) sim.playing = false;
        this.renderSimulation({ popMs: Math.min(380, each * 0.85) });
      }
      if (sim.playing) sim.frame = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(sim.frame);
    sim.frame = requestAnimationFrame(tick);
  },

  pauseSimulation() {
    const sim = this.simulation;
    if (!sim || !sim.playing) return;
    sim.playing = false;
    cancelAnimationFrame(sim.frame);
    if (this.isSimulating()) this.renderSimulationBar();
  },

  // One class on or back
  stepSimulation(by) {
    this.pauseSimulation();
    this.goToSimulatedClass(this.simulation.n + by);
    this.renderSimulation(by > 0 ? { popMs: 380 } : {});
  },

  scrubSimulation(n) {
    this.pauseSimulation();
    this.goToSimulatedClass(Number(n));
    this.renderSimulation();
  },

  // A click on a pot: away for the next class, or back
  toggleSimulatedAbsence(student) {
    const sim = this.simulation;
    if (sim.n >= sim.dates.length) return;
    this.pauseSimulation();
    sim.marks.set(`${sim.n}|${student}`, !this.isAwayInSimulation(student, sim.n));
    this.renderSimulation();
  },

  // Another plan, or some changes to the one there is. The class is worked out again up to the day you were at.
  changeGardenPlan(changes) {
    const sim = this.simulation;
    if (sim.preview) return false;             // a class's plan is changed in its own window
    const plan = this.normalizeGardenPlan({ ...sim.plan, ...changes });
    if (JSON.stringify(plan) === JSON.stringify(sim.plan) || this.planGarden(plan).problem) return false;
    const old = { plan: sim.plan, dates: sim.dates };
    const isOnlySpeed = JSON.stringify({ ...plan, speed: '' }) === JSON.stringify({ ...sim.plan, speed: '' });
    sim.plan = plan;
    this.saveGardenPlan(plan);
    if (isOnlySpeed) {
      if (sim.playing) this.startSimulationClock();
      this.renderSimulationBar();
      return true;
    }
    this.pauseSimulation();
    this.endSimulationLinger();
    let { n } = sim;
    const dates = this.gardenPlanDates(plan);
    if (dates.join() !== old.dates.join()) {
      // The same day; marks made by hand belonged to the other plan's classes
      if (n >= old.dates.length) n = dates.length;
      else if (n > 0) n = dates.filter(d => d < old.dates[n]).length;
      sim.marks.clear();
      sim.byHand.clear();
    }
    if (plan.absences !== old.plan.absences) sim.marks.clear();
    this.resetSimulationClass();
    this.goToSimulatedClass(n);
    if (sim.look && !this.gardenPlacesOf(this.simulationPlaceThemes()).some(place => place.key === sim.look)) sim.look = null;
    sim.theme = undefined;
    this.renderSimulation();
    return true;
  },

  // A new pretend class: other plants, other absences, the first day
  restartSimulation() {
    this.pauseSimulation();
    this.endSimulationLinger();
    const { plan, below, world } = this.simulation;
    this.newSimulation(plan, { below, world });
    this.renderSimulation();
  },

  // ---- Drawing

  renderSimulation({ popMs = 0 } = {}) {
    const sim = this.simulation;
    const container = document.getElementById('simContainer');
    if (!sim || !container || !this.isSimulating()) return;
    this.renderSimulationBar();

    // The wall scrolls inside the window, so the bar above it stays in sight
    const header = document.querySelector('header');
    document.getElementById('simulationAppBody').style.maxHeight = `${window.innerHeight - (header ? header.offsetHeight : 0)}px`;
    const space = this.getGardenSpace('simulationAppBody', 80);
    if (!space || space.width < 50) return;
    const layout = `${space.width}x${space.height}x${sim.plan.size}`;
    const isNewRoom = sim.layout !== layout || sim.drawnClass !== sim.cls || !container.firstChild;
    sim.space = space;

    // A new theme turns the view to where it grows, and has its name shown
    const theme = this.simulationThemeNow();
    const isNewTheme = sim.theme !== undefined && sim.theme !== theme;
    if (isNewTheme || popMs === 0) this.endSimulationLinger();
    const announce = () => {
      if (!sim.year.parts[theme] || this.prefersNoMotion()) return;
      this.announceGardenTheme(sim.world, sim.year.parts[theme].theme, sim.playing ? Math.min(2200, this.simulationThemeMs(theme) * 0.8) : 2200);
    };
    const old = isNewTheme && popMs > 0 && !sim.look && sim.world && sim.world.place;
    if (isNewTheme) sim.look = null;
    sim.theme = theme;
    if (old && old !== 'all' && old !== this.simulationPlace() && !this.prefersNoMotion()) {
      // The theme that is over has its things go out first: the view stays there for a moment
      const ms = sim.playing ? Math.min(SIM_LINGER_MS, this.simulationThemeMs(Math.min(theme, sim.year.parts.length - 1)) * 0.25) : SIM_LINGER_MS;
      this.lingerGardenWall(sim, old, ms, () => {
        if (this.simulation !== sim || !this.isSimulating()) return;
        this.arrangeSimulation(true);
        announce();
      });
    }

    if (isNewRoom) this.furnishSimulation(container, layout);
    this.arrangeSimulation(popMs > 0 && !isNewRoom);
    const counts = this.drawGardenWorld(sim.world, sim.cls, isNewRoom ? 0 : popMs);
    this.renderSimulationCounts(counts);
    this.renderSimulationMonths();           // the counters may have left the year less room
    if (isNewTheme && popMs > 0 && !sim.linger) announce();
    sim.pots.forEach((pot, name) => this.updateSimulatedPot(pot, name, isNewRoom ? 0 : popMs));
  },

  // Sets up the wall for this size of browser window and this class
  furnishSimulation(container, layout) {
    const sim = this.simulation;
    sim.layout = layout;
    sim.drawnClass = sim.cls;
    sim.pots.clear();
    this.furnishGardenWall(sim, container, { onLook: place => this.lookInSimulation(place), onPots: () => this.toggleSimulatedPots() });
    this.showGardenPlaces(sim.world, this.simulationPlaceThemes());
    sim.cls.classList.forEach(name => this.createSimulatedPot(name));
  },

  // Where the class is growing now, or the place you chose. The whole garden gets the whole room.
  simulationPlace() {
    const sim = this.simulation;
    if (sim.look) return sim.look;
    if (sim.linger) return sim.linger.place;
    const part = sim.year.parts[this.simulationThemeNow()];
    return part && sim.n < sim.dates.length ? part.theme.place : 'all';
  },

  endSimulationLinger() {
    this.endGardenLinger(this.simulation);
  },

  arrangeSimulation(glides) {
    const sim = this.simulation;
    this.arrangeGardenWall(sim, {
      names: sim.cls.classList, place: this.simulationPlace(), begun: this.simulationThemesSoFar(), glides,
      growing: sim.year.parts[Math.min(this.simulationThemeNow(), sim.year.parts.length - 1)].theme.place
    });
  },

  lookInSimulation(place) {
    this.endSimulationLinger();
    this.simulation.look = place;
    this.arrangeSimulation(true);
  },

  toggleSimulatedPots() {
    this.toggleGardenPots(this.simulation, this.simulationPlace(), document.querySelector('#simulationAppBody .viewport'), () => this.arrangeSimulation(true));
  },

  // The pictures of the later themes, once the tab is open
  preloadGardenThemes() {
    if (this.gardenThemeImages) return;
    this.gardenThemeImages = ['garden/world.webp', ...GARDEN_THEMES.slice(1).flatMap(theme => theme.kinds().flatMap(kind =>
      [1, 2, 3, 4, 5, 6].map(stage => this.getGardenImage(kind, stage)).concat(this.getGardenFreeImage(kind))))].map(src => {
      const img = new Image();
      img.src = src;
      return img;
    });
  },

  createSimulatedPot(name) {
    const seat = document.createElement('div');
    seat.className = 'seat seat-garden sim-pot';
    seat.dataset.student = name;
    seat.innerHTML = `<div class="sim-plant"></div><div class="student-name" style="--name-len: ${Math.max(4, name.length)}"><span class="student-first-name">${this.escapeHtml(name)}</span></div>`;
    seat.onclick = () => this.toggleSimulatedAbsence(name);
    this.simulation.pots.set(name, { seat, plant: seat.firstChild, look: '' });
    return seat;
  },

  updateSimulatedPot(pot, name, popMs) {
    const sim = this.simulation;
    const isOver = sim.n >= sim.dates.length;
    const away = !isOver && this.isAwayInSimulation(name, sim.n);
    const now = this.describeGardenPot(sim.cls, name, stage => stage === GARDEN_STAGES && !away);
    const theme = this.gardenThemeOf(now.plant);
    const isEmpty = now.plant === GARDEN_RESTING;
    const canGo = now.canReplant && !isEmpty;
    pot.seat.classList.toggle('seat-absent', away);
    pot.seat.classList.toggle('garden-ripe', canGo);
    pot.seat.style.cursor = isOver ? 'default' : 'pointer';
    const about = isEmpty ? '' : now.stage < GARDEN_STAGES ? now.title : `${this.getGardenPlantLabel(now.plant)}, ${theme.full}.${canGo ? ` ${theme.go}` : ''}`;
    pot.seat.title = away ? `${name} is absent for the next class. Click to mark present.`
      : `${about}${about && !about.endsWith('.') ? '.' : ''}${isOver ? '' : ` ${canGo ? 'Click the name' : 'Click'} to mark ${name} absent.`}`.trim();

    const look = isEmpty ? `${GARDEN_RESTING}-${sim.cls.gardenBorder.length}` : `${now.plant}-${now.stage}`;
    if (look === pot.look) return;
    const grew = pot.look !== '';
    pot.look = look;
    if (isEmpty) {
      // Nothing more to grow this year: everything the student has grown stands on the shelf instead
      const grown = sim.cls.gardenBorder.filter(f => f.student === name);
      pot.seat.title = `${name} grew ${grown.length}: ${grown.map(f => this.getGardenPlantLabel(f.plant)).join(', ')}`;
      pot.plant.innerHTML = this.gardenGrownHTML(grown);
      return;
    }
    const next = document.createElement('div');
    next.innerHTML = now.html;
    let img = pot.plant.querySelector('img.garden-plant');
    if (img) {
      // The same picture element with the next picture in it, so nothing blinks
      img.src = next.firstChild.getAttribute('src');
      img.dataset.plant = now.plant;
      const label = pot.plant.querySelector('.garden-pot-label');
      if (label) label.remove();
      if (next.children[1]) pot.plant.appendChild(next.children[1]);
    } else {
      pot.plant.replaceChildren(...next.children);           // after an empty shelf, or the first time
      img = pot.plant.querySelector('img');
    }
    img.onclick = e => {
      if (!pot.seat.classList.contains('garden-ripe')) return;
      e.stopPropagation();
      this.pauseSimulation();
      if (this.replantByHand(name)) sim.byHand.add(`${sim.n}|${name}`);
      this.renderSimulation({ popMs: 300 });
    };
    if (grew && popMs > 60 && !this.prefersNoMotion() && img.animate) {
      this.popGardenPlant(pot.seat, popMs);
      const label = pot.plant.querySelector('.garden-pot-label');
      if (label && now.stage === GARDEN_LABEL_STAGE) label.animate([{ opacity: 0 }, { opacity: 1 }], { duration: popMs });
    }
  },

  renderSimulationBar() {
    const sim = this.simulation;
    const total = sim.dates.length;
    const isOver = sim.n >= total;
    const day = new Date(sim.dates[Math.min(sim.n, total - 1)]);
    const byId = id => document.getElementById(id);

    byId('simDate').textContent = isOver ? 'The end' : day.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    byId('simCount').textContent = isOver ? `${total} classes` : `Class ${sim.n + 1} of ${total}`;
    byId('simPlayBtn').innerHTML = sim.playing ? '<span aria-hidden="true">❚❚</span> Pause' : '<span aria-hidden="true">▶</span> Play';
    byId('simPlayBtn').title = sim.playing ? 'Pause' : isOver ? 'Play it again' : 'Play the rest of the plan';
    byId('simStartBtn').disabled = byId('simBackBtn').disabled = sim.n === 0;
    byId('simNextBtn').disabled = byId('simEndBtn').disabled = isOver;
    byId('simNextBtn').title = 'Take attendance for this class: everyone who isn\'t marked absent grows';

    const slider = byId('simSlider');
    slider.max = total;
    slider.value = sim.n;
    slider.style.setProperty('--done', `${(sim.n / total * 100).toFixed(2)}%`);
    slider.setAttribute('aria-valuetext', `${byId('simDate').textContent}, ${byId('simCount').textContent}`);
    this.renderSimulationMonths();

    // A class's plan being tried: back to it, instead of the plan of this tab
    const setup = byId('simSetupBtn');
    setup.innerHTML = sim.preview ? '<span aria-hidden="true">←</span> Back to the plan' : 'Set up';
    setup.title = sim.preview ? 'Change it, or start it with your classes' : 'What grows, when, and how fast';
    setup.className = `btn ${sim.preview ? 'btn-primary' : 'btn-secondary'}`;
  },

  // The months under the slider, each where its first class falls; one letter each where they'd touch
  renderSimulationMonths() {
    const sim = this.simulation;
    const box = document.getElementById('simMonths');
    const width = box.clientWidth;
    if (sim.monthsYear === sim.year && sim.monthsWidth === width) return;
    Object.assign(sim, { monthsYear: sim.year, monthsWidth: width });
    const total = sim.dates.length;
    this.renderSimulationThemes(total, width);
    const firsts = sim.dates.map((d, i) => ({ d: new Date(d), i })).filter(({ d, i }) => i === 0 || d.getMonth() !== new Date(sim.dates[i - 1]).getMonth());
    const style = width / firsts.length < 30 ? 'narrow' : 'short';
    box.innerHTML = firsts.map(({ d, i }) => `<span style="left: ${(i / total * 100).toFixed(2)}%">${d.toLocaleDateString(undefined, { month: style })}</span>`).join('');
  },

  // The themes under the months, each over its own classes
  renderSimulationThemes(total, width) {
    document.getElementById('simThemes').innerHTML = this.simulation.year.parts.map(({ theme, from, to }) => {
      const w = (to - from) / total * width;
      const words = w > theme.name.length * 6.6 + 26 ? `${theme.icon} ${theme.name}` : theme.icon;
      return `<span title="${theme.name}" style="left: ${(from / total * 100).toFixed(2)}%; width: ${((to - from) / total * 100).toFixed(2)}%; background: ${theme.color}">${words}</span>`;
    }).join('');
  },

  // How many of each have gone out into the garden
  renderSimulationCounts(counts) {
    document.getElementById('simPlanted').innerHTML = this.simulation.year.parts.map(part => part.theme).filter((theme, i) => i === 0 || counts[theme.key] > 0)
      .map(theme => `<span title="${theme.name} in the garden">${theme.icon} <strong data-count="${theme.key}">${counts[theme.key]}</strong></span>`).join('');
  }
};
