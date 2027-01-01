// A real class's Garden: its plan, how its pots go through it, and the wall you see when you turn right.
//
// A class keeps its own plan (cls.gardenPlan, made in the "Plan the garden" window), so a backup holds everything. Classes
// with the same plan are changed together. The plan says which days belong to which theme (planGarden in garden-plan.js);
// attendance does the rest:
//   - One class attended = one step. Away = the pot waits.
//   - A pot dealt by the plan has its own record (cls.gardenPots[student][start]): its theme, the stages it shows, how many
//     classes each lasts, and `until`, the last class day of its round. A pot without one is from before the plan, or of a
//     class without a plan: a flower that grows by Settings > Manage Stages.
//   - Classes nobody took attendance for cost nobody anything: after each class the steps still to go are cut down to the
//     classes the round can still expect, by how often attendance has been taken so far (hurryClassPots). A student's own
//     absences still count.
//   - At the first class after its round what is full-grown goes out into the big garden by itself, if there is time for the
//     next one; by hand it may go any time.
// The plan begins with the first class on or after its first day, so the children see it happen.
//
// Loaded before script.js, which adds these functions to the app.

// Everything that changes when a class's garden does: what Undo brings back
const GARDEN_FIELDS = ['gardenPlan', 'gardenPlants', 'gardenNewPlants', 'gardenPots', 'gardenBorder', 'gardenEdits', 'gardenEmptied'];
const GARDEN_POTS_KEPT = 2;          // records of a student's latest pots: the one on the shelf, and the one before it to go back to
const GARDEN_REVEAL_MS = 650;        // turned to the Garden after attendance: how long you see it as it was before it grows
const GARDEN_GROW_MS = 700;
const GARDEN_CLASS_LINGER_MS = 6000; // a new theme elsewhere: how long you still see the last ones arrive at the old place
const GARDEN_BEGIN_MS = 1900;        // a new pot is first seen with nothing grown yet, then it grows
const GARDEN_UNDO_MS = 12000;
const GARDEN_FIND_MS = 12000;

const GARDEN_CLASS_METHODS = {
  // ---- When a class meets

  // The weekdays (1 = Monday) a class has on a schedule
  classScheduleDays(cls, scheduleId = null) {
    const slots = this.getClassScheduleSlots(cls, scheduleId);
    return GARDEN_PLAN_WEEK.filter(([, , name]) => slots.some(slot => this.slotIsOnDay(slot, name))).map(([day]) => day);
  },

  // Those, or, for a class without a time on the schedule, the days its attendance was taken on lately
  usualClassDays(cls) {
    const planned = this.classScheduleDays(cls);
    if (planned.length) return planned;
    const recent = (cls.attendanceDates || []).filter(d => Date.now() - d.timestamp < 60 * 86400000).slice(-12).map(d => new Date(d.timestamp).getDay());
    return GARDEN_PLAN_WEEK.map(([day]) => day).filter(day => recent.filter(d => d === day).length >= 2);
  },

  // The days the class's plan counts with: those of the schedule it was made with, also when that changes, or the chosen ones
  classPlanDays({ days, daysFrom }, cls) {
    const planned = daysFrom ? this.classScheduleDays(cls, daysFrom) : [];
    return planned.length ? planned : days;
  },

  classDaysText(days) {
    return days.length === 5 ? 'Every day' : GARDEN_PLAN_WEEK.filter(([day]) => days.includes(day)).map(([, short]) => short).join(' ');
  },

  // ---- The plan of a class

  // From a file, or from the window, made whole. Its own parts: daysFrom (the schedule its days come from, or null),
  // together (what grew before goes out when it begins) and past (themes that are over: theme, from, to).
  normalizeClassPlan(given) {
    if (!given || typeof given !== 'object') return null;
    const { days, from, to, daysOff, themes, without, rounds, custom, starts, replant } = this.normalizeGardenPlan(given);
    const past = (Array.isArray(given.past) ? given.past : []).filter(p => p && GARDEN_THEMES.some(theme => theme.key === p.theme) && this.readPlanDay(p.from) && this.readPlanDay(p.to))
      .map(p => ({ theme: p.theme, from: p.from, to: p.to }));
    const { counted } = given;       // since when the classes held are counted, and for which weekdays (hurryClassPots)
    return { days, daysFrom: typeof given.daysFrom === 'string' ? given.daysFrom : null, from, to, daysOff, themes, without, rounds, custom, starts, replant, together: given.together !== false, past,
      ...(counted && typeof counted.days === 'string' && this.readPlanDay(counted.from) ? { counted: { days: counted.days, from: counted.from } } : {}) };
  },

  // The class's plan worked out (planGarden, and its plan), or null without a plan or with one that can't be done
  getClassGardenYear(cls) {
    if (!cls || !cls.gardenPlan || this.isSimulationClass(cls)) return null;
    const plan = { ...cls.gardenPlan, days: this.classPlanDays(cls.gardenPlan, cls), size: Math.max(1, (cls.classList || []).length), classes: this.planClasses().length, counted: 0 };
    const key = JSON.stringify(plan);
    if (!this.classYears) this.classYears = new Map();
    let known = this.classYears.get(cls.id);
    if (!known || known.key !== key) {
      known = { key, year: { ...this.planGarden(plan), plan } };
      this.classYears.set(cls.id, known);
    }
    return known.year.problem ? null : known.year;
  },

  // The plan has dealt pots here already
  hasPlanPots(cls) {
    return Object.values(cls.gardenPots || {}).some(pots => Object.keys(pots).length > 0);
  },

  // Is the plan at work: its pots are on the shelves, or its first day has come?
  isClassPlanOn(cls, year = this.getClassGardenYear(cls)) {
    return Boolean(year) && (this.hasPlanPots(cls) || this.gardenDay(Date.now()) >= this.readPlanDay(year.plan.from).getTime());
  },

  // Its first day has come, but no class has been held since: the flowers from before are still there
  isClassPlanDue(cls, year = this.getClassGardenYear(cls)) {
    return this.isClassPlanOn(cls, year) && !this.hasPlanPots(cls);
  },

  isAttendanceTaken(cls, day) {
    return (cls.attendanceDates || []).some(d => this.attendanceDay(d) === day);
  },

  // The day an attendance record is for, at midnight here. It goes by the date written in it ('1/4/27'): its timestamp was
  // midnight where the computer was then, which after a move to another time zone falls on the day before.
  attendanceDay(record) {
    if (!this.attendanceDays) this.attendanceDays = new Map();
    const { date, timestamp } = record;
    if (!date) return this.gardenDay(timestamp || 0);
    if (!this.attendanceDays.has(date)) {
      const m = /^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/.exec(date);
      this.attendanceDays.set(date, m ? new Date(m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]), m[1] - 1, Number(m[2])).getTime() : null);
    }
    const day = this.attendanceDays.get(date);
    return day === null ? this.gardenDay(typeof timestamp === 'number' ? timestamp : Date.parse(date) || 0) : day;
  },

  // The days attendance was taken, without any that are still to come (a slip in the date window)
  attendanceDaysHeld(cls) {
    const today = this.gardenDay(Date.now());
    return (cls.attendanceDates || []).map(d => this.attendanceDay(d)).filter(day => day <= today);
  },

  // The number of the next class (0 = the first): today's, unless its attendance has been taken
  nextClassNumber(cls, year) {
    const today = this.gardenDay(Date.now());
    const isTaken = this.isAttendanceTaken(cls, today);
    return year.dates.filter(day => day < today || (isTaken && day === today)).length;
  },

  // How many classes are over once this day is ('2027-01-29')
  classesThrough(year, day) {
    const last = this.readPlanDay(day);
    return last ? year.dates.filter(time => time <= last.getTime()).length : 0;
  },

  roundUntil(year, round) {
    return this.writePlanDay(new Date(year.dates[round.to - 1]));
  },

  // The round a new pot on class n belongs to: the one on now, or the next when too little of that is left. Never one that
  // is over by `until`, so nobody gets two of a round. -1 = nothing more to grow.
  classRoundFor(year, n, until = '') {
    const { rounds } = year;
    let round = rounds.findIndex(({ to }) => n < to);
    if (round < 0) return -1;
    if (rounds[round].to - n < this.gardenRoundLeast(rounds[round])) round++;
    while (round < rounds.length && this.roundUntil(year, rounds[round]) <= until) round++;
    return round < rounds.length ? round : -1;
  },

  classRoundKinds(year, round) {
    return round < 0 ? [GARDEN_RESTING] : year.parts[year.rounds[round].part].kinds;
  },

  // ---- Its pots

  getClassPot(cls, student, start) {
    return ((cls.gardenPots || {})[student] || {})[start] || null;
  },

  setClassPot(cls, student, start, year, round, n, { until = '', missed = 0 } = {}) {
    if (!cls.gardenPots || typeof cls.gardenPots !== 'object') cls.gardenPots = {};
    const pots = cls.gardenPots[student] || (cls.gardenPots[student] = {});
    delete pots[start];              // the newest one stands last
    const last = Object.values(pots).pop();
    // An empty shelf remembers which theme was its last, so that it isn't given another of it when the last day moves
    pots[start] = round < 0 ? { ...(last && last.theme ? { theme: last.theme } : {}), stages: [1], lengths: [], until }
      : { theme: year.parts[year.rounds[round].part].theme.key, ...this.newGardenPot(year.rounds[round], n), until: this.roundUntil(year, year.rounds[round]) };
    if (missed) pots[start].missed = missed;          // absences from before this pot, on the same count
    if (round >= 0 && this.gardenDay(Date.now()) < this.readPlanDay(year.plan.from).getTime()) pots[start].begins = year.plan.from;       // stands ready, and waits for the first day
    Object.keys(pots).slice(0, -GARDEN_POTS_KEPT).forEach(old => delete pots[old]);
  },

  // Runs `go` with these as the kinds that new pots may get (getGardenKindsNow)
  withGardenKinds(kinds, go) {
    const before = this.gardenKinds;
    this.gardenKinds = kinds;
    try { return go(); } finally { this.gardenKinds = before; }
  },

  // Another plant in the same pot, in which nothing has grown yet
  exchangeClassPot(cls, student, year, round, n) {
    const { starts, missed } = this.getGardenGrowth(cls, student);
    const start = starts[starts.length - 1];
    this.setGardenKind(cls, student, start, this.withGardenKinds(this.classRoundKinds(year, round), () => this.pickNextGardenPlant(cls, student, starts)));
    this.setClassPot(cls, student, start, year, round, n, { missed });
  },

  // Out into the garden, and the pot of this round on the shelf. classDay: it went by itself, with the class of that day.
  sendClassPotOut(cls, student, year, round, n, at, until = '', classDay = '') {
    // Never dated before the last thing done to it, or that would count for the new pot
    const before = [...(cls.gardenEdits || []), ...(cls.gardenBorder || [])].filter(thing => thing && thing.student === student).map(thing => Date.parse(thing.date) + 1).filter(Boolean);
    const thing = this.newGardenThing(Math.max(at, ...before));
    const flower = this.withGardenKinds(this.classRoundKinds(year, round), () => this.replantGardenFlower(cls, student, thing));
    if (classDay) flower.classDay = classDay;
    this.setClassPot(cls, student, this.gardenReplantStart(flower), year, round, n, { until });
    return flower;
  },

  // An empty shelf gets a pot again: one of its own, which starts from nothing whatever was held while it was empty
  refillGardenShelf(cls, student, at) {
    if (!Array.isArray(cls.gardenEdits)) cls.gardenEdits = [];
    cls.gardenEdits.push({ id: this.newGardenThing(at).id, student, date: new Date(at).toISOString(), stage: 1, newPlant: true });
  },

  // The end of a pot's round moves when the plan or the class's days change: it stays in its round, so nobody gets a second one
  keepPotInRound(year, pot) {
    if (!pot || !pot.theme) return;
    const ends = year.rounds.filter(round => year.parts[round.part].theme.key === pot.theme).map(round => this.roundUntil(year, round));
    if (ends.length && !ends.includes(pot.until)) pot.until = ends.find(end => end >= pot.until) || ends[ends.length - 1];
  },

  newGardenThing(at) {
    return { id: `flower_${Math.round(at).toString(36)}_${Math.random().toString(36).slice(2, 7)}`, date: new Date(at).toISOString() };
  },

  // The student is there for class n: what has to go out goes (at the time `at`), and a pot of the round on now is ready to grow
  moveOnClassPot(cls, student, year, n, at, classDay) {
    const { plan, rounds } = year;
    const { stage, sessions, starts } = this.getGardenGrowth(cls, student);
    const start = starts[starts.length - 1];
    const kind = this.getGardenKind(cls, student, start);
    const pot = this.getClassPot(cls, student, start);
    this.keepPotInRound(year, pot);
    const now = this.classRoundFor(year, n);
    const isOver = pot && n >= this.classesThrough(year, pot.until);

    if (kind === GARDEN_RESTING) {
      const more = this.classRoundFor(year, n, pot ? pot.until : '');
      if (more >= 0) {
        this.refillGardenShelf(cls, student, at);
        this.exchangeClassPot(cls, student, year, more, n);
      }
      return;
    }
    if (sessions === 0 && stage === 1 && (!pot || isOver)) {
      if (now >= 0) this.exchangeClassPot(cls, student, year, now, n);
      return;
    }
    if (!pot) {
      // From before the plan. If the plan begins with the same family, this is the first of it
      const theme = now >= 0 ? year.parts[rounds[now].part].theme : null;
      if (theme && stage < GARDEN_STAGES && theme.kinds().includes(kind)) this.adoptGardenPot(cls, student, start, theme, this.roundUntil(year, rounds[now]));
      else if (theme && (plan.together || (stage === GARDEN_STAGES && plan.replant === 'auto'))) this.sendClassPotOut(cls, student, year, now, n, at, '', classDay);
      return;
    }
    if (stage < GARDEN_STAGES || plan.replant !== 'auto') return;
    // Full-grown: it goes when its round is over and there is time for one of the round on now; else it stays on show until
    // the class begins the next one. After the last round nothing is worth waiting for.
    const next = this.classRoundFor(year, n, pot.until);
    const isLast = pot.until >= this.roundUntil(year, rounds[rounds.length - 1]);
    if (isLast || (isOver && (next < 0 || next === rounds.findIndex(({ to }) => n < to)))) this.sendClassPotOut(cls, student, year, next, n, at, pot.until, classDay);
  },

  adoptGardenPot(cls, student, start, theme, until) {
    if (!cls.gardenPots || typeof cls.gardenPots !== 'object') cls.gardenPots = {};
    const { missed } = this.getGardenGrowth(cls, student);
    const lengths = [...this.gardenGrowth[this.getAttendancePace(cls)]];
    (cls.gardenPots[student] || (cls.gardenPots[student] = {}))[start] = { theme: theme.key, stages: [1, 2, 3, 4, 5, 6], lengths, until, ...(missed ? { missed } : {}) };
  },

  // ---- Attendance

  // Called just before these students' marks are saved as present for a day. Only the class's newest day moves the plan on:
  // a day added later on, from last week, just lets the pots grow.
  readyClassPots(cls, timestamp, takenAt, names) {
    this.noteGardenNews(cls);
    this.closeGardenUndo();           // it would take the growth back too
    if (this.classWall) this.classWall.look = null;
    const year = this.getClassGardenYear(cls);
    const day = this.gardenDay(timestamp);
    if (day > this.gardenDay(Date.now())) return;
    this.waterGarden(cls, names);
    if (!year || day < this.readPlanDay(year.plan.from).getTime()) return;
    if (this.attendanceDaysHeld(cls).some(held => held > day)) return;
    const n = this.gardenClassAt(year.dates, new Date(day));
    const time = typeof takenAt === 'number' && this.gardenDay(takenAt) === day ? takenAt : day;
    names.filter(name => (cls.classList || []).includes(name)).forEach(name => this.moveOnClassPot(cls, name, year, n, time - 1, this.writePlanDay(new Date(day))));
  },

  // A student marked absent today is clicked on the chart after attendance was completed: they came late. Today's attendance
  // says so too, and their pot grows. (The other way round nothing is changed: a child who goes home early was there.)
  // Clicked again, or Undo: as it was.
  markLateStudent(cls, name) {
    const record = this.getAttendanceRecordForDate(cls, this.attendanceDateString(new Date()));
    if (!record || !record.statuses || record.statuses[name] !== 'absent') return;
    const kept = this.keepGardens([cls]);
    this.readyClassPots(cls, this.attendanceDay(record), record.takenAt, [name]);
    record.statuses[name] = 'present';
    this.hurryClassPots(cls);
    const back = () => {
      const now = this.getClassById(cls.id);
      const saved = now && this.getAttendanceRecordForDate(now, this.attendanceDateString(new Date()));
      if (saved && saved.statuses) saved.statuses[name] = 'absent';
      if (now) this.setAbsentToday(now, name, true);
      this.lateStudents.delete(key);
    };
    const key = `${cls.id}|${name}`;
    this.offerGardenUndo(`${this.getStudentProfile(cls, name).firstName || name} is here: present in today's attendance.`, kept, back);
    if (!this.lateStudents) this.lateStudents = new Map();
    this.lateStudents.set(key, { day: this.getTodayDateString(), bar: this.gardenUndo.bar });
  },

  // Someone just marked late is clicked again: the first click was a slip. Everything is as before it, also when its Undo is
  // gone. Returns false when this student wasn't marked late today.
  takeBackLateStudent(cls, name) {
    const key = `${cls.id}|${name}`;
    const late = this.lateStudents && this.lateStudents.get(key);
    if (!late || late.day !== this.getTodayDateString()) return false;
    if (this.gardenUndo && this.gardenUndo.bar === late.bar) {
      late.bar.querySelector('button').click();
      return true;
    }
    this.lateStudents.delete(key);
    const record = this.getAttendanceRecordForDate(cls, this.attendanceDateString(new Date()));
    if (record && record.statuses) record.statuses[name] = 'absent';
    this.takeBackClassDay(cls, this.gardenDay(Date.now()), name);
    this.setAbsentToday(cls, name, true);
    this.saveData();
    this.render();
    return true;
  },

  // After the marks are saved: no pot needs more classes than its round can still expect. A class whose attendance was taken
  // on two days out of three counts on two out of three of the days left.
  hurryClassPots(cls) {
    const year = this.getClassGardenYear(cls);
    if (!year || !this.hasPlanPots(cls)) return;
    const days = this.attendanceDaysHeld(cls);
    if (!days.length) return;
    const day = Math.max(...days);
    const held = year.dates.filter(time => time <= day).length;
    // Counted from the first day of the plan, or since the class meets on other days
    const weekdays = year.plan.days.join('');
    const { counted } = cls.gardenPlan;
    if (!counted || counted.days !== weekdays) cls.gardenPlan.counted = { days: weekdays, from: counted ? this.writePlanDay(new Date(day)) : year.plan.from };
    const from = Math.max(this.readPlanDay(cls.gardenPlan.counted.from).getTime(), this.readPlanDay(year.plan.from).getTime());
    const planned = year.dates.filter(time => time >= from && time <= day).length;
    const taken = new Set(days.filter(time => time >= from)).size;
    const share = Math.min(1, (taken + 2) / (planned + 2));          // careful at first: two good days to begin with
    // The last ones of the year are ready early: its last days are the least sure, and the class wants to see them all out
    const end = this.roundUntil(year, year.rounds[year.rounds.length - 1]);
    (cls.classList || []).forEach(student => {
      const { stage, sessions, missed, starts } = this.getGardenGrowth(cls, student);
      const pot = this.getClassPot(cls, student, starts[starts.length - 1]);
      this.keepPotInRound(year, pot);
      if (!pot || !pot.lengths.length || stage === GARDEN_STAGES || pot.begins > this.writePlanDay(new Date(day))) return;
      const left = Math.max(0, this.classesThrough(year, pot.until) - held);
      const sure = Math.max(0, Math.round(left * share * (pot.until >= end ? 0.75 : 1) - 0.25));       // rather a class early than one late
      this.hurryGardenPot(pot, sessions, sure + Math.max(0, missed - (pot.missed || 0)));
    });
  },

  // ---- What grew since you last saw it. Taken before attendance is saved: the wall then shows it as it was for a moment,
  // and grows while you look.

  noteGardenNews(cls) {
    if (!this.gardenNews) this.gardenNews = new Map();
    if (this.gardenNews.has(cls.id) || (this.isFacingGarden() && !this.turn && cls.id === this.currentClassId)) return;
    this.assignGardenPlants(cls);
    const pots = new Map((cls.classList || []).map(name => [name, this.describeGardenPot(cls, name, () => false)]));
    this.gardenNews.set(cls.id, { day: this.getTodayDateString(), pots, things: new Set((cls.gardenBorder || []).map(f => f && f.id)) });
  },

  // Everyone who was there: their pots get water when they are next seen, also those that don't change in this class
  waterGarden(cls, names) {
    if (!this.gardenWater) this.gardenWater = new Map();
    const names0 = this.getGardenWater(cls);
    names.forEach(name => names0.add(name));
    this.gardenWater.set(cls.id, { day: this.getTodayDateString(), names: names0 });
  },

  getGardenWater(cls) {
    const water = this.gardenWater && this.gardenWater.get(cls.id);
    return water && water.day === this.getTodayDateString() ? water.names : new Set();
  },

  showGardenWater(cls, wall) {
    const names = [...this.getGardenWater(cls)].filter(name => wall.pots.has(name));
    if (this.gardenWater) this.gardenWater.delete(cls.id);
    if (this.prefersNoMotion()) return;
    names.forEach((name, i) => {
      const { seat } = wall.pots.get(name);
      const delay = Math.min(700, i * 30);
      const drop = document.createElement('span');
      drop.className = 'garden-drop';
      drop.textContent = seat.classList.contains('garden-ripe') ? '✨' : '💧';
      drop.setAttribute('aria-hidden', 'true');
      seat.appendChild(drop);
      drop.animate([{ opacity: 0, transform: 'translate(-50%, -30%)' }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.7 }, { opacity: 0, transform: 'translate(-50%, 160%)' }],
        { duration: 1100, delay, easing: 'ease-in', fill: 'both' }).onfinish = () => drop.remove();
      if (!wall.changed.has(name)) this.popGardenPlant(seat, 450, delay + 900);
    });
  },

  // Today's news of this class that hasn't been seen, if there is anything to see
  getGardenNews(cls) {
    const news = cls && this.gardenNews && this.gardenNews.get(cls.id);
    if (!news) return null;
    const isNews = news.day === this.getTodayDateString() && (this.getGardenWater(cls).size > 0 || (cls.gardenBorder || []).some(f => f && !news.things.has(f.id))
      || [...news.pots].some(([name, was]) => (cls.classList || []).includes(name) && this.gardenPotLook(was) !== this.gardenPotLook(this.describeGardenPot(cls, name, () => false))));
    if (isNews) return news;
    this.gardenNews.delete(cls.id);
    return null;
  },

  // The Garden's tab glows while there is something to see
  updateGardenTab() {
    const cls = this.getCurrentClass();
    const btn = document.getElementById('edgeGardenBtn');
    const hasNews = Boolean(this.getGardenNews(cls));
    btn.classList.toggle('has-news', hasNews);
    btn.title = hasNews ? 'Something grew! Turn right, to the Garden' : 'Turn right, to the Garden';
  },

  // Once you stand still in front of it
  revealGardenNews() {
    const cls = this.getCurrentClass();
    if (!this.isFacingGarden() || this.turn || !this.getGardenNews(cls)) return;
    clearTimeout(this.gardenRevealTimer);
    this.gardenRevealTimer = setTimeout(() => {
      if (!this.isFacingGarden() || this.turn || !this.gardenNews || this.currentClassId !== cls.id || !this.gardenNews.delete(cls.id)) return;
      this.renderClassGarden(this.getCurrentClass());
    }, GARDEN_REVEAL_MS);
  },

  // ---- Out into the garden by hand

  // Full-grown, and a touch means nothing else now
  canSendOut(cls, student) {
    return this.canReplantGarden(this.getGardenGrowth(cls, student).stage, this.isStudentAbsent(cls, student))
      && this.getGardenPlant(cls, student) !== GARDEN_RESTING;
  },

  sendGardenOut(names) {
    const cls = this.getCurrentClass();
    const ready = names.filter(name => this.canSendOut(cls, name));
    if (!ready.length) return;
    const kept = this.keepGardens([cls]);
    const year = this.getClassGardenYear(cls);
    const isOn = this.isClassPlanOn(cls, year);
    const n = isOn ? this.nextClassNumber(cls, year) : 0;
    const things = ready.map((name, i) => {
      if (!isOn) return this.replantGardenFlower(cls, name, this.newGardenThing(Date.now() + i));
      const { starts } = this.getGardenGrowth(cls, name);
      const pot = this.getClassPot(cls, name, starts[starts.length - 1]);
      this.keepPotInRound(year, pot);
      const until = pot ? pot.until : '';
      return this.sendClassPotOut(cls, name, year, this.classRoundFor(year, n, until), n, Date.now() + i, until);
    });
    // The class sees them arrive, also when they belong somewhere else than what grows now
    const theme = this.gardenThemeOf(things[0].plant);
    if (this.classWall && theme) this.classWall.visit = theme.place;
    this.saveData();
    this.renderChart(cls);
    const first = this.getStudentProfile(cls, ready[0]).firstName || ready[0];
    this.offerGardenUndo(ready.length === 1 ? `${first}'s ${this.getGardenPlantInText(things[0].plant)} is in the garden.` : `${ready.length} went into the garden.`, kept);
  },

  // The class's last attendance was deleted (or a student's mark for it): what went out with it comes back to the shelf.
  // Not that of an earlier day: something else has grown in those pots since.
  takeBackClassDay(cls, day, student = '') {
    if (this.attendanceDaysHeld(cls).some(held => held > day)) return;
    const back = (cls.gardenBorder || []).filter(f => f && f.classDay === this.writePlanDay(new Date(day)) && (!student || f.student === student)).reverse();
    back.forEach(flower => { if (this.isLatestGardenThing(cls, flower)) this.takeBackGardenThing(cls, flower); });
  },

  // The last one the student sent out
  isLatestGardenThing(cls, flower) {
    const theirs = cls.gardenBorder.filter(f => f && f.student === flower.student);
    return theirs[theirs.length - 1] === flower && (cls.classList || []).includes(flower.student);
  },

  // Out of the garden and into its pot again, as if it had never gone: hand edits made to the pot since then go too
  takeBackGardenThing(cls, flower) {
    cls.gardenBorder = cls.gardenBorder.filter(f => f !== flower);
    const since = Date.parse(flower.date);
    if (Array.isArray(cls.gardenEdits)) cls.gardenEdits = cls.gardenEdits.filter(e => !(e && e.student === flower.student && Date.parse(e.date) >= since));
    [cls.gardenNewPlants, cls.gardenPots].forEach(byStudent => {
      if (byStudent && byStudent[flower.student]) delete byStudent[flower.student][this.gardenReplantStart(flower)];
    });
  },

  sendAllGardenOut() {
    this.sendGardenOut(this.getGardenStudents());
  },

  // ---- Undo

  keepGardens(classes) {
    return classes.map(cls => ({ id: cls.id, was: JSON.stringify(Object.fromEntries(GARDEN_FIELDS.filter(key => cls[key] !== undefined).map(key => [key, cls[key]]))) }));
  },

  // `undo`: what else has to be put back. stays: also when another class is opened. more: a second button, { label, run }.
  offerGardenUndo(text, kept, undo, { stays = false, more = null } = {}) {
    this.closeGardenUndo();
    const bar = document.createElement('div');
    bar.className = 'garden-undo';
    bar.setAttribute('role', 'status');
    bar.innerHTML = `<span>${this.escapeHtml(text)}</span><button type="button">Undo</button>`;
    bar.querySelector('button').onclick = () => {
      this.closeGardenUndo();
      kept.forEach(({ id, was }) => {
        const cls = this.getClassById(id);
        if (!cls) return;
        GARDEN_FIELDS.forEach(key => delete cls[key]);
        Object.assign(cls, JSON.parse(was));
      });
      if (undo) undo();
      this.saveData();
      this.render();
    };
    if (more) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = more.label;
      btn.onclick = () => {
        this.closeGardenUndo();
        more.run();
      };
      bar.appendChild(btn);
    }
    document.body.appendChild(bar);
    this.gardenUndo = { bar, stays, timer: setTimeout(() => this.closeGardenUndo(), GARDEN_UNDO_MS * (stays ? 2 : 1)) };
  },

  // Attendance was saved for a day still to come: a slip, most likely
  noteDayAhead(cls, day, isNew) {
    this.offerGardenUndo(`Saved for ${this.gardenDayText(day)}, a day still to come. Nothing grows today.`, [], () => {
      const now = this.getClassById(cls.id);
      if (now && isNew) now.attendanceDates = now.attendanceDates.filter(d => this.attendanceDay(d) !== day);
    });
    if (!isNew) this.gardenUndo.bar.querySelector('button').remove();
  },

  closeGardenUndo() {
    if (!this.gardenUndo) return;
    clearTimeout(this.gardenUndo.timer);
    this.gardenUndo.bar.remove();
    this.gardenUndo = null;
  },

  // ---- The wall

  gardenPotLook({ plant, stage }) {
    return `${plant}-${stage}`;
  },

  // Where the class is growing: the family most of its pots belong to; but while a theme is still on, that one, also when
  // its last ones were sent out early. Everything grown and the year over: null, the whole garden.
  classWallTheme(cls, kinds) {
    const counts = GARDEN_THEMES.map(theme => kinds.filter(kind => theme.kinds().includes(kind)).length);
    const most = Math.max(...counts);
    const potted = most ? counts.indexOf(most) : GARDEN_THEMES.length;
    const year = this.hasPlanPots(cls) && this.getClassGardenYear(cls);
    const now = year && this.classPartNow(cls, year);
    const isOver = !now || (now === year.parts[year.parts.length - 1] && !this.classDaysLeft(cls, year, now));
    return GARDEN_THEMES[isOver ? potted : Math.min(potted, GARDEN_THEMES.indexOf(now.theme))] || null;
  },

  // The part of the plan whose days have come last, or undefined before the first
  classPartNow(cls, year) {
    const today = this.gardenDay(Date.now());
    const now = year.parts.filter(part => year.dates[part.from] <= today).pop();
    // Begun on a day the plan had as a day off
    return now || (this.hasPlanPots(cls) && today >= this.readPlanDay(year.plan.from).getTime() ? year.parts[0] : undefined);
  },

  // How many classes of it are still to be held
  classDaysLeft(cls, year, part) {
    const today = this.gardenDay(Date.now());
    const isTaken = this.isAttendanceTaken(cls, today);
    return year.dates.slice(part.from, part.to).filter(day => day > today || (day === today && !isTaken)).length;
  },

  // Draws the Garden of the class, or brings it up to date: what has changed grows before your eyes
  renderClassGarden(cls) {
    const container = document.getElementById('gardenContainer');
    const names = cls && (cls.classList || []).length ? this.getGardenStudents() : [];
    if (cls && names.length && this.assignGardenPlants(cls)) this.saveData();
    this.renderGardenBar(cls);
    if (!names.length) {
      this.closeClassWall();
      container.className = 'chart-container';
      container.removeAttribute('style');
      container.innerHTML = `<div class="empty-state">${cls && (cls.classList || []).length ? 'No students are seated yet. Give them a seat in the seating chart and their pots appear here.'
        : 'No students in this class yet. Turn to the seating chart and add them under Class Roster.'}</div>`;
      return;
    }

    // The wall scrolls inside the window, so the bar above it stays in sight
    const header = document.querySelector('header');
    document.getElementById('gardenAppBody').style.maxHeight = `${window.innerHeight - (header ? header.offsetHeight : 0)}px`;
    const space = this.getGardenSpace();
    this.gardenSpaceKey = `${space.width}x${space.height}`;

    // After attendance it is first shown as it was
    const news = this.getGardenNews(cls);
    const shown = news ? { ...cls, gardenBorder: (cls.gardenBorder || []).filter(f => f && news.things.has(f.id)) } : cls;
    this.gardenPotsBefore = news ? news.pots : null;

    let wall = this.classWall;
    const isNew = !wall || wall.id !== cls.id || !wall.world.scene.isConnected;
    if (isNew) {
      this.closeClassWall();
      document.querySelector('#gardenAppBody .viewport').scrollTop = 0;
      wall = this.classWall = { id: cls.id, pots: new Map(), looks: new Map(), below: Boolean(this.classPotsBelow), look: null, linger: null };
      this.furnishGardenWall(wall, container, {
        onLook: place => { this.endGardenLinger(wall); wall.look = place; this.arrangeClassWall(true); },
        onPots: () => this.toggleGardenPots(wall, this.classWallPlace(), document.querySelector('#gardenAppBody .viewport'), () => { this.classPotsBelow = wall.below; this.arrangeClassWall(true); })
      });
    }
    this.endStudentGarden();
    const isResized = !isNew && (wall.space.width !== space.width || wall.space.height !== space.height);       // then nothing glides
    wall.space = space;
    wall.zoom = (this.chartZoom || 80) / 80;
    wall.names = names;

    // New elements for the pots, in the places of the old ones
    const looks = new Map();
    const kinds = [];
    const changed = [];
    const begun1 = [];               // pots of a new kind that have already grown
    wall.changed = new Set();
    names.forEach(name => {
      const pot = this.getShownGardenPot(cls, name);
      const seat = this.createSeatElement(name, null);
      const old = wall.pots.get(name);
      if (old && old.seat.parentElement) old.seat.replaceWith(seat);
      wall.pots.set(name, { seat });
      looks.set(name, this.gardenPotLook(pot));
      kinds.push(pot.plant);
      const before = !isNew && wall.looks.get(name);
      if (before && before !== looks.get(name)) {
        changed.push(seat);
        wall.changed.add(name);
        if (pot.stage > 1 && !before.startsWith(`${pot.plant}-`)) begun1.push([seat, pot.plant]);
      }
    });
    [...wall.pots.keys()].filter(name => !looks.has(name)).forEach(name => {
      wall.pots.get(name).seat.remove();
      wall.pots.delete(name);
    });
    wall.looks = looks;
    this.gardenPotsBefore = null;

    // Where the class is growing now. A new theme turns the view there, once its last ones have arrived at the old place.
    const theme = this.classWallTheme(cls, kinds);
    const was = wall.theme;
    wall.theme = theme;
    const year = this.getClassGardenYear(cls);
    const grown = new Set((cls.gardenBorder || []).map(f => f && this.gardenThemeOf(f.plant)));
    const begun = GARDEN_THEMES.filter(t => grown.has(t) || kinds.some(kind => t.kinds().includes(kind)));
    wall.begun = begun.map(t => t.key);
    const places = GARDEN_THEMES.filter(t => begun.includes(t) || (year && year.parts.some(part => part.theme === t)));
    const placesShown = [...places, '', ...begun].map(t => t && t.key).join();
    if (wall.placesShown !== placesShown) {
      wall.placesShown = placesShown;
      this.showGardenPlaces(wall.world, places, begun);
    }
    const visit = wall.visit;
    wall.visit = null;
    if (visit && theme === was && visit !== this.classWallPlace()) {
      this.lingerGardenWall(wall, visit, GARDEN_CLASS_LINGER_MS, () => { if (this.classWall === wall && this.isFacingGarden()) this.arrangeClassWall(true); });
    } else if (!isNew && theme !== was) {
      const old = this.classWallPlace(was);
      wall.look = null;
      const announce = () => { if (theme && this.classWall === wall) this.announceGardenTheme(wall.world, theme, 2600); };
      if (old !== this.classWallPlace() && !this.prefersNoMotion()) {
        this.lingerGardenWall(wall, old, GARDEN_CLASS_LINGER_MS, () => {
          if (this.classWall !== wall || !this.isFacingGarden()) return;
          this.arrangeClassWall(true);
          announce();
        });
      } else if (!this.prefersNoMotion()) setTimeout(announce, 1100);
    }
    this.arrangeClassWall(!isNew && !isResized);
    this.drawGardenWorld(wall.world, shown, isNew ? 0 : GARDEN_GROW_MS);
    this.markGardenEditing(wall);
    changed.forEach((seat, i) => this.popGardenPlant(seat, GARDEN_GROW_MS, Math.min(500, i * 30)));
    this.showPotsBegin(wall, begun1);
    // Under the whole garden the pots stand out of sight: down to them to mark or to see them grow, and up again
    // (when something has gone out into the garden: up at once, to see it arrive).
    const isMarking = this.isAttendanceSessionActive || this.isGradeScoringActive;
    const things = (shown.gardenBorder || []).length;
    const hasArrived = !isNew && things > wall.things;
    wall.things = things;
    if ((hasArrived || !theme) && !isMarking) this.showGardenAgain(wall, 0);
    else {
      if (wall.room.below && (changed.length || (isMarking && !wall.isMarking))) this.showClassPots(wall);
      if (!isMarking && (wall.isMarking || changed.length)) this.showGardenAgain(wall);
    }
    wall.isMarking = isMarking;
    if (!news) this.showGardenWater(cls, wall);
    this.preloadClassPictures(year, theme);
    if (news) this.revealGardenNews();
    this.updateGardenTab();
  },

  // A new theme starts with its first attendance, so its pots have grown before anyone saw them empty: they are shown as
  // they began (the egg, the seed) for a moment
  showPotsBegin(wall, pots) {
    if (!pots.length || this.prefersNoMotion()) return;
    const shown = pots.map(([seat, plant]) => {
      const img = seat.querySelector('img.garden-plant');
      const label = seat.querySelector('.garden-pot-label');
      const { src } = img;
      img.src = this.getGardenImage(plant, 1);
      if (label) label.style.visibility = 'hidden';
      return () => {
        img.src = src;
        if (label) label.style.visibility = '';
        this.popGardenPlant(seat, GARDEN_GROW_MS);
      };
    });
    setTimeout(() => shown.forEach(grow => grow()), GARDEN_BEGIN_MS);
  },

  showClassPots(wall) {
    clearTimeout(wall.upTimer);
    const viewport = document.querySelector('#gardenAppBody .viewport');
    const bar = viewport.querySelector('.garden-bar');
    const by = wall.room.shelves.getBoundingClientRect().top + (wall.room.scene.h + 4) * wall.zoom - bar.getBoundingClientRect().bottom;
    viewport.scrollBy({ top: by, behavior: this.prefersNoMotion() ? 'auto' : 'smooth' });
  },

  showGardenAgain(wall, ms = GARDEN_CLASS_LINGER_MS) {
    clearTimeout(wall.upTimer);
    wall.upTimer = setTimeout(() => {
      if (this.classWall !== wall || !wall.room.below || wall.isMarking) return;
      document.querySelector('#gardenAppBody .viewport').scrollTo({ top: 0, behavior: this.prefersNoMotion() ? 'auto' : 'smooth' });
    }, ms);
  },

  // What stands on a student's place: the pot, or, before the growth is shown, the pot as it was
  getShownGardenPot(cls, student) {
    const before = this.gardenPotsBefore && this.gardenPotsBefore.get(student);
    if (before) return before;
    const isAbsent = this.isAttendanceSessionActive ? this.getLiveAttendanceStatus(cls, student) === 'absent' : this.isStudentAbsent(cls, student);
    return this.describeGardenPot(cls, student, stage => this.canReplantGarden(stage, isAbsent));
  },

  classWallPlace(theme = this.classWall.theme) {
    const { look, linger } = this.classWall;
    if (theme === this.classWall.theme && look) return look;
    if (theme === this.classWall.theme && linger) return linger.place;
    return theme ? theme.place : 'all';
  },

  arrangeClassWall(glides) {
    const wall = this.classWall;
    this.arrangeGardenWall(wall, { names: wall.names, place: this.classWallPlace(), growing: wall.theme ? wall.theme.place : 'all', begun: wall.begun, glides });
  },

  // You turned away from the Garden, or opened another class
  closeClassWall() {
    if (!this.classWall) return;
    this.endGardenLinger(this.classWall);
    this.endStudentGarden();
    clearTimeout(this.classWall.upTimer);
    this.classWall = null;
  },

  // Edit Class Garden: the note over the scene, and everything in it holds still to be clicked
  markGardenEditing(wall) {
    const isEditing = this.isGardenEditing();
    const { scene } = wall.world;
    scene.closest('.sim-room').classList.toggle('garden-editing', isEditing);
    const old = scene.querySelector('.garden-edit-note');
    if (old) old.remove();
    wall.world.things.onclick = isEditing ? e => {
      const thing = e.target.closest('.gw-thing');
      if (thing) this.removeGardenBorderFlower(thing.dataset.id);
    } : null;
    if (!isEditing) return;
    const note = document.createElement('div');
    note.className = 'garden-edit-note';
    note.innerHTML = '<span>✏️ Editing this garden: click a pot to grow it one stage, or something in the garden to remove it.</span><button type="button">Done</button>';
    note.querySelector('button').onclick = () => this.setGardenEditing(false);
    scene.appendChild(note);
  },

  // The pictures that will be needed next
  preloadClassPictures(year, theme) {
    if (!this.gardenPreloaded) this.gardenPreloaded = new Set(['flowers']);          // those come with the page
    const parts = year ? year.parts.map(part => part.theme) : [];
    const at = parts.indexOf(theme);
    [theme, ...(at >= 0 ? [parts[at + 1]] : [parts[0]])].filter(t => t && !this.gardenPreloaded.has(t.key)).forEach(t => {
      this.gardenPreloaded.add(t.key);
      t.kinds().forEach(kind => [1, 2, 3, 4, 5, 6].map(stage => this.getGardenImage(kind, stage)).concat(this.getGardenFreeImage(kind)).forEach(src => {
        const img = new Image();
        img.src = src;
        (this.gardenImages || (this.gardenImages = [])).push(img);
      }));
    });
  },

  // ---- A touch on a pot: what it is, how far, why it waited, what that student has in the garden, and, once it is
  // full-grown, the button that sends it there. Never more than that by itself: children touch the board.

  gardenPotStory(cls, name) {
    const { stage, starts } = this.getGardenGrowth(cls, name);
    const plant = this.getGardenPlant(cls, name);
    if (plant === GARDEN_RESTING) return '';
    const pot = this.getClassPot(cls, name, starts[starts.length - 1]);
    const theme = this.gardenThemeOf(plant);
    if (stage === GARDEN_STAGES) {
      const leave = this.gardenLeavingDay(cls, name);
      return `${this.getGardenPlantLabel(plant)}, ${theme ? theme.full : 'in full bloom'}${leave ? `: goes out ${this.gardenDayText(leave)}` : ''}`;
    }
    if (pot && pot.begins > this.writePlanDay(new Date())) return `Starts to grow ${this.gardenDayText(this.readPlanDay(pot.begins).getTime())}`;
    const marks = (cls.attendanceDates || []).filter(d => d && d.statuses && d.statuses[name] && this.attendanceDay(d) <= this.gardenDay(Date.now()));
    const more = this.classesToNextStage(cls, name);
    const wasAway = marks.length && marks[marks.length - 1].statuses[name] === 'absent';
    return `${stage >= GARDEN_LABEL_STAGE ? this.getGardenPlantLabel(plant) : 'Still a mystery'}: stage ${stage} of ${GARDEN_STAGES}, changes again ${more === 1 ? 'next class' : `in ${more} classes`}${wasAway ? '. It waited while you were away' : ''}`;
  },

  // How many classes until a pot looks different
  classesToNextStage(cls, name) {
    const { sessions, starts } = this.getGardenGrowth(cls, name);
    const pot = this.getClassPot(cls, name, starts[starts.length - 1]);
    const lengths = pot ? pot.lengths : this.gardenGrowth[this.getAttendancePace(cls)];
    let through = 0;
    for (const length of lengths) {
      through += length;
      if (sessions < through) return through - sessions;
    }
    return 1;
  },

  showStudentGarden(name) {
    const wall = this.classWall;
    if (!wall) return;
    const isAgain = wall.finding === name;
    this.endStudentGarden();
    if (isAgain) return;
    const cls = this.getCurrentClass();
    const { scene, shown } = wall.world;
    const isAway = this.isStudentAbsent(cls, name);
    wall.finding = name;
    scene.classList.add('gw-finding');
    shown.forEach(({ el, f }) => el.classList.toggle('is-theirs', f.student === name));
    const pot = wall.pots.get(name);
    if (pot) pot.seat.classList.add('is-finding');
    const grown = (cls.gardenBorder || []).filter(f => f && f.student === name && this.isGardenKind(f.plant));
    const box = document.createElement('div');
    box.className = 'gw-theirs';
    const story = this.gardenPotStory(cls, name);
    const canSend = this.canSendOut(cls, name);
    box.innerHTML = `<strong>${this.escapeHtml(this.getStudentProfile(cls, name).firstName || name)}</strong>${story ? `<span class="gw-story">${this.escapeHtml(story)}</span>` : ''}${canSend ? '<button type="button" class="btn btn-primary btn-tiny" data-do="send">Send it into the garden</button>' : ''}<span>${grown.length ? `${grown.length} in the garden` : 'Nothing in the garden yet'}</span><div>${
      grown.map(f => `<img src="${this.getGardenFreeImage(f.plant)}" alt="${this.escapeHtml(this.getGardenPlantLabel(f.plant))}" title="${this.escapeHtml(this.getGardenPlantLabel(f.plant))}" draggable="false">`).join('')}</div>${isAway ? '<span>Absent today</span><button type="button" class="btn btn-blue btn-tiny" data-do="here">Here now</button>' : ''}`;
    box.onclick = () => this.endStudentGarden();
    if (isAway) box.querySelector('[data-do="here"]').onclick = () => this.toggleStudentAbsent(name);
    if (canSend) box.querySelector('[data-do="send"]').onclick = () => this.sendGardenOut([name]);
    // Pots below the garden: the card stays where you see it
    box.classList.toggle('is-apart', Boolean(wall.room.below));
    (wall.room.below ? document.getElementById('gardenAppBody') : scene).appendChild(box);
    wall.card = box;
    wall.findTimer = setTimeout(() => this.endStudentGarden(), GARDEN_FIND_MS);
  },

  endStudentGarden() {
    const wall = this.classWall;
    if (!wall || !wall.finding) return;
    clearTimeout(wall.findTimer);
    const pot = wall.pots.get(wall.finding);
    if (pot) pot.seat.classList.remove('is-finding');
    wall.finding = null;
    wall.world.scene.classList.remove('gw-finding');
    if (wall.card) wall.card.remove();
    wall.card = null;
    wall.world.shown.forEach(({ el }) => el.classList.remove('is-theirs'));
  },

  // ---- Settings > Empty Garden: a new school year with the same class. Attendance stays; what it grew is gone.

  askEmptyGarden() {
    const cls = this.getCurrentClass();
    if (!cls || !(cls.classList || []).length) return;
    const count = (cls.gardenBorder || []).length;
    const all = this.planClasses().filter(c => (c.gardenBorder || []).length || this.hasPlanPots(c) || c === cls);
    this.closeModal('settingsModal');
    this.askQuestion({
      title: `Empty the garden of ${cls.name}?`,
      text: `${count === 1 ? 'The one thing' : `All ${count} things`} in it and everything growing on the shelves will be gone, and everyone starts again. Attendance and grades stay as they are${cls.gardenPlan ? ', and so does the plan' : ''}.`,
      choices: [
        { label: 'Keep it', style: 'btn-secondary', safe: true },
        { label: `Empty ${cls.name}`, style: 'btn-red', run: () => this.emptyGardens([cls.id]) },
        ...(all.length > 1 ? [{ label: `Empty all ${all.length} classes`, style: 'btn-red', run: () => this.emptyGardens(all.map(c => c.id)) }] : [])
      ]
    });
  },

  emptyGardens(ids) {
    const classes = ids.map(id => this.getClassById(id)).filter(Boolean);       // as they are now: another tab may have saved meanwhile
    if (!classes.length) return;
    const kept = this.keepGardens(classes);
    classes.forEach(cls => {
      ['gardenPlants', 'gardenNewPlants', 'gardenPots', 'gardenBorder', 'gardenEdits'].forEach(key => delete cls[key]);
      cls.gardenEmptied = new Date().toISOString();
      if (this.isClassPlanOver(cls)) delete cls.gardenPlan;          // last year's
      if (this.gardenNews) this.gardenNews.delete(cls.id);
      this.fitPotsToPlan(cls);
    });
    this.saveData();
    this.render();
    this.offerGardenUndo(classes.length === 1 ? `The garden of ${classes[0].name} is empty.` : `${classes.length} gardens are empty.`, kept, undefined, { stays: true });
  },

  isClassPlanOver(cls) {
    return Boolean(cls.gardenPlan) && this.readPlanDay(cls.gardenPlan.to).getTime() < this.gardenDay(Date.now());
  },

  // ---- The camera: the window and all the pots below it, `width` px wide, for html2canvas

  drawClassWallPicture(width) {
    const wall = this.classWall;
    if (!wall) return null;
    this.endStudentGarden();
    const place = this.classWallPlace();
    const view = this.gardenPlaceView(place, wall.begun);
    const room = this.planPotsBelow({ width, height: Math.round(width * 0.62) }, wall.names.length, view, place);
    const box = document.createElement('div');
    box.className = 'chart-container sim-room';
    Object.assign(box.style, { zoom: '1', width: `${width}px`, height: `${room.bottom + 10}px`, flexShrink: '0' });
    const shelves = document.createElement('div');
    shelves.className = 'chart-container layout-garden sim-shelves';
    shelves.style.zoom = '1';
    shelves.style.setProperty('--garden-w', `${room.w}px`);
    let next = 0;
    room.shelves.forEach(shelf => {
      const bed = document.createElement('div');
      bed.className = 'garden-bed';
      Object.assign(bed.style, { left: `${shelf.x}px`, top: `${shelf.y}px`, width: `${shelf.w}px` });
      wall.names.slice(next, next + shelf.pots).forEach(name => bed.appendChild(wall.pots.get(name).seat.cloneNode(true)));
      next += shelf.pots;
      shelves.appendChild(bed);
    });
    shelves.querySelectorAll('.remove-btn, .attendance-live-check-btn').forEach(el => el.remove());
    const scene = wall.world.scene.cloneNode(true);
    scene.querySelectorAll('.garden-edit-note').forEach(el => el.remove());
    const world = { scene, el: scene.querySelector('.gw-world'), card: scene.querySelector('.gw-card'), potsBtn: scene.querySelector('.gw-pots'), camera: '' };
    this.aimGardenWorld(world, place, room.scene, '', view);
    scene.querySelectorAll('.gw-places, .gw-pots, .gw-title, .gw-card').forEach(el => el.remove());
    box.append(shelves, scene);
    return box;
  },

  // ---- The bar over the wall: attendance, where the year is, what is ready to go out, the plan

  renderGardenBar(cls) {
    const year = this.getClassGardenYear(cls);
    const hasStudents = Boolean(cls) && (cls.classList || []).length > 0;
    const planBtn = document.getElementById('gardenPlanBtn');
    planBtn.style.display = hasStudents ? '' : 'none';
    planBtn.textContent = year ? 'Plan' : 'Plan the garden';
    planBtn.className = `btn ${year ? 'btn-secondary' : 'btn-primary'}`;
    document.getElementById('gardenAttendanceBtn').style.display = hasStudents ? '' : 'none';
    this.renderGardenStrip(cls, year);

    const { ready, leave } = hasStudents && !this.getGardenNews(cls) ? this.gardenReady(cls) : { ready: 0, leave: 0 };
    const send = document.getElementById('gardenSendBtn');
    send.style.display = ready ? '' : 'none';
    send.innerHTML = `Send ${ready === 1 ? '1' : `all ${ready}`} <span class="is-long">into the garden</span><span class="is-short">out</span>`;
    send.title = `${ready === 1 ? 'The one that is' : `The ${ready} that are`} full-grown (glowing) go out into the garden. Or click them one by one.`;
    // While their theme is on there is no hurry: they go by themselves when the next one begins
    if (leave) {
      send.textContent = `Send ${ready} out now`;
      send.title = `They go out by themselves with the class on ${this.gardenDayText(leave)}. Sent now, they start their next one early.`;
    }
    send.className = `btn ${leave ? 'btn-secondary' : 'btn-primary'}`;
  },

  gardenDayText(time) {
    return new Date(time).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  },

  // The day on which a student's full-grown one goes out by itself: the first class after its round. 0 = no plan, "Wait for
  // me", or the last round of the year.
  gardenLeavingDay(cls, student) {
    const year = this.getClassGardenYear(cls);
    if (!year || year.plan.replant !== 'auto' || !this.hasPlanPots(cls)) return 0;
    const { starts } = this.getGardenGrowth(cls, student);
    const pot = this.getClassPot(cls, student, starts[starts.length - 1]);
    if (!pot || pot.until >= this.roundUntil(year, year.rounds[year.rounds.length - 1])) return 0;
    return year.dates[Math.max(this.classesThrough(year, pot.until), this.nextClassNumber(cls, year))] || 0;
  },

  // Who is full-grown and may go, and the day most of them go by themselves (0 = there is no such day)
  gardenReady(cls) {
    const names = this.getGardenStudents().filter(name => this.canSendOut(cls, name));
    const days = names.map(name => this.gardenLeavingDay(cls, name));
    const count = day => days.filter(d => d === day).length;
    const leave = [...new Set(days)].sort((a, b) => count(b) - count(a))[0] || 0;
    return { ready: names.length, leave, leaving: leave ? count(leave) : 0 };
  },

  // The year's themes in a row, each as long as it lasts, with today's place among them
  renderGardenStrip(cls, year) {
    const box = document.getElementById('gardenStrip');
    box.style.visibility = year ? 'visible' : 'hidden';
    if (!year) {
      box.innerHTML = '';
      return;
    }
    const { dates, parts, plan } = year;
    const today = this.gardenDay(Date.now());
    const dayText = time => this.gardenDayText(time);
    const now = this.classPartNow(cls, year);
    const next = parts[now ? parts.indexOf(now) + 1 : 0];
    const left = now ? this.classDaysLeft(cls, year, now) : 0;
    const theme = now ? now.theme : next.theme;
    let words;
    if (!now) words = `starts ${dayText(dates[0])}`;
    else if (this.isClassPlanDue(cls, year)) words = 'start when you take attendance';
    else if (left > 1) words = `${left} ${plan.days.length === 5 ? 'school days' : 'classes'} left`;
    else if (left === 1) words = `last ${plan.days.length === 5 ? 'day' : 'class'} ${dates[now.to - 1] === today ? 'today' : dayText(dates[now.to - 1])}`;
    else if (next) words = `next: ${next.theme.name}, ${dayText(dates[next.from])}`;
    else words = 'the garden is complete';
    const { leave, leaving } = this.getGardenNews(cls) ? { leave: 0 } : this.gardenReady(cls);
    if (leave) words += `. ${leaving} ${leaving === 1 ? 'goes' : 'go'} out ${dayText(leave)}`;

    const blocks = [...plan.past.map(({ theme: key, from, to }) => ({ theme: GARDEN_THEMES.find(t => t.key === key), from: this.readPlanDay(from).getTime(), to: this.readPlanDay(to).getTime() })),
      ...parts.map(part => ({ theme: part.theme, part, from: dates[part.from], to: dates[part.to - 1] }))];
    // What is over gets a quarter of the line at most, so there is room for what is still to come
    const start = blocks[0].from;
    const middle = dates[0];
    const end = Math.max(blocks[blocks.length - 1].to, middle + 1);
    const over = middle > start ? Math.min(25, (middle - start) / (end - start) * 100) : 0;
    const at = time => Math.max(0, Math.min(100, time < middle ? (time - start) / (middle - start) * over : over + (time - middle) / (end - middle) * (100 - over)));
    box.innerHTML = `<p><strong>${theme.icon} ${theme.name}</strong> <span>${words}</span></p><div class="garden-strip-line">${blocks.map((block, i) => {
      const from = at(block.from);
      const to = i + 1 < blocks.length ? at(blocks[i + 1].from) : 100;
      const state = block.part === now ? ' is-now' : block.from > today ? ' is-later' : '';
      const when = `${block.theme.name}: ${this.planDaysText(new Date(block.from), new Date(block.to))}`;
      return `<button type="button" class="${state.trim()}" title="${when}" aria-label="${when}" data-when="${block.theme.icon} ${when}" style="left: ${from.toFixed(2)}%; width: ${(to - from).toFixed(2)}%; --theme: ${block.theme.color}">${block.theme.icon}</button>`;
    }).join('')}${today >= start ? `<i style="left: ${at(today).toFixed(2)}%" title="Today"></i>` : ''}</div>`;
    // "When do we get dinosaurs?" A touch on a theme says when, for a moment
    clearTimeout(this.gardenStripTimer);
    box.onclick = e => {
      const block = e.target.closest('[data-when]');
      if (!block) return;
      box.querySelector('p').innerHTML = `<strong>${block.dataset.when}</strong>`;
      clearTimeout(this.gardenStripTimer);
      this.gardenStripTimer = setTimeout(() => { if (this.isFacingGarden()) this.renderGardenBar(this.getCurrentClass()); }, 6000);
    };
  }
};
