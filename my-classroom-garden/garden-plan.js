// The garden's plan: on which days attendance is taken, between which dates and without which days off, which themes
// grow, and how fast they turn over. planGarden() works out from it when everything grows, spread evenly over the
// class days. The Simulation runs one (simulation.js), and every real class can have its own (garden-class.js).
//
// The "Plan the garden" window edits both: for the Simulation (its "Set up" button) with a pretend class's days and
// size, for real classes (planFor is set) with a list of them, their days from the Schedule, and what is over already.
//
// Every theme gets the same share of the class days, and every student grows `rounds` of each theme in it, one after
// the other. A plant has as many growing steps as its round has classes: with fewer than five it skips stages.
// With `custom` on, the teacher says when each theme begins (`starts`), and a longer theme grows more of its kind.
//
// Loaded before simulation.js and script.js, which adds these functions to the app.

// The stages a plant skips when there are too few classes for all six, the first to go first (user, 2026-12-29:
// "cut out 2/4/5 first")
const GARDEN_STAGES_TO_SKIP = [2, 4, 5, 3];
const GARDEN_PLAN = {
  students: 40,        // at most
  things: 1200,        // no more than this grown in all, and of one theme: a garden you can still see through,
  ofOneTheme: 320,     // and that an old computer still draws
  inAll: 14000,        // in all real classes together: the browser keeps about 5 million characters, 190 for each of these
  days: 370            // from the first day to the last
};
const GARDEN_PLAN_WEEK = [[1, 'Mon', 'Monday'], [2, 'Tue', 'Tuesday'], [3, 'Wed', 'Wednesday'], [4, 'Thu', 'Thursday'], [5, 'Fri', 'Friday']];
// The days first offered for so many times a week
const GARDEN_PLAN_DAYS = { 1: [3], 2: [2, 4], 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5] };
const GARDEN_PLAN_CHOICES = { absences: ['none', 'few', 'many'], replant: ['auto', 'click'], speed: ['slow', 'normal', 'fast'] };

const GARDEN_PLAN_METHODS = {
  // ---- Days. A plan keeps them as '2026-08-10'; everything is worked out in local midnights.

  readPlanDay(text) {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(String(text || ''));
    if (!m || m[1] < 2000 || m[1] > 2100) return null;
    const day = new Date(Number(m[1]), m[2] - 1, Number(m[3]));
    return day.getDate() === Number(m[3]) ? day : null;
  },

  writePlanDay(day) {
    return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
  },

  planDayAfter(day, days) {
    return new Date(day.getFullYear(), day.getMonth(), day.getDate() + days);
  },

  // The nth such weekday of a month
  nthWeekday(year, month, weekday, n) {
    const first = new Date(year, month, 1).getDay();
    return new Date(year, month, 1 + ((weekday - first + 7) % 7) + (n - 1) * 7);
  },

  // The school year a day belongs to, by the year it starts in: from July on it is the new one
  schoolYearOf(day) {
    return day.getMonth() >= 6 ? day.getFullYear() : day.getFullYear() - 1;
  },

  // The usual days off: about two weeks in November and December, one in March or April, and two Mondays
  usualDaysOff(year) {
    const plus = this.planDayAfter;
    const thanksgiving = this.nthWeekday(year, 10, 4, 4);
    const christmas = new Date(year, 11, 25);
    const winter = plus(christmas, -((christmas.getDay() + 6) % 7));       // the Monday of Christmas week
    const spring = this.nthWeekday(year + 1, 3, 1, 1);
    const labor = this.nthWeekday(year, 8, 1, 1);
    const mlk = this.nthWeekday(year + 1, 0, 1, 3);
    return [
      ['labor', 'Labor Day', labor, labor],
      ['thanksgiving', 'Thanksgiving', plus(thanksgiving, -1), plus(thanksgiving, 1)],
      ['winter', 'Winter break', winter, plus(winter, 11)],
      ['mlk', 'MLK Day', mlk, mlk],
      ['spring', 'Spring break', spring, plus(spring, 4)]
    ].map(([id, name, from, to]) => ({ id, name, from: this.writePlanDay(from), to: this.writePlanDay(to), on: true }));
  },

  // What a new teacher starts from: this school year, from the second Monday of August to the Friday before Memorial
  // Day, three classes a week, all the themes, one of each for every student
  suggestedGardenPlan(today = new Date()) {
    const year = this.schoolYearOf(today);
    const lastOfMay = new Date(year + 1, 4, 31);
    const memorial = this.planDayAfter(lastOfMay, -((lastOfMay.getDay() + 6) % 7));
    return {
      days: [1, 3, 5],
      from: this.writePlanDay(this.nthWeekday(year, 7, 1, 2)), to: this.writePlanDay(this.planDayAfter(memorial, -3)),
      daysOff: this.usualDaysOff(year),
      themes: GARDEN_THEMES.map(theme => theme.key), without: [], rounds: 1, custom: false, starts: {},
      size: 24, absences: 'few', replant: 'auto', speed: 'normal'
    };
  },

  // Anything read back (saved, or from a backup file) made into a whole plan, with the suggested one where something is missing
  normalizeGardenPlan(given) {
    const plan = this.suggestedGardenPlan();
    if (!given || typeof given !== 'object') return plan;
    const list = value => Array.isArray(value) ? value : [];
    const whole = (value, least, most, other) => Number.isFinite(Number(value)) ? Math.max(least, Math.min(most, Math.round(Number(value)))) : other;
    const days = GARDEN_PLAN_WEEK.map(([day]) => day).filter(day => list(given.days).includes(day));
    if (days.length) plan.days = days;
    ['from', 'to'].forEach(key => { if (this.readPlanDay(given[key])) plan[key] = given[key]; });
    if (Array.isArray(given.daysOff)) {
      plan.daysOff = given.daysOff.filter(off => off && this.readPlanDay(off.from) && this.readPlanDay(off.to)).slice(0, 40)
        .map((off, i) => ({ id: String(off.id || `own-${i}`).slice(0, 40), name: String(off.name || '').slice(0, 40), from: off.from, to: off.to, on: off.on !== false }));
    }
    if (Array.isArray(given.themes)) plan.themes = GARDEN_THEMES.map(theme => theme.key).filter(key => given.themes.includes(key));
    plan.without = GARDEN_THEMES.flatMap(theme => theme.kinds()).filter(kind => list(given.without).includes(kind));
    plan.custom = given.custom === true;
    const starts = given.starts && typeof given.starts === 'object' ? given.starts : {};
    GARDEN_THEMES.forEach(({ key }) => { if (this.readPlanDay(starts[key])) plan.starts[key] = starts[key]; });
    plan.rounds = whole(given.rounds, 1, GARDEN_PLAN.days, plan.rounds);
    plan.size = whole(given.size, 1, GARDEN_PLAN.students, plan.size);
    Object.entries(GARDEN_PLAN_CHOICES).forEach(([key, choices]) => { if (choices.includes(given[key])) plan[key] = given[key]; });
    return plan;
  },

  // The saved plan, or the suggested one
  getGardenPlan() {
    const saved = this.readJson(`${STORAGE_PREFIX}gardenPlan_v1`);
    const plan = this.normalizeGardenPlan(saved);
    return this.planGarden(plan).problem ? this.suggestedGardenPlan() : plan;
  },

  saveGardenPlan(plan) {
    return this.store({ gardenPlan_v1: JSON.stringify(plan) });
  },

  // ---- The plan worked out

  // Every day attendance is taken, at midnight
  gardenPlanDates(plan) {
    const from = this.readPlanDay(plan.from);
    const to = this.readPlanDay(plan.to);
    const off = plan.daysOff.filter(d => d.on).map(d => [this.readPlanDay(d.from).getTime(), this.readPlanDay(d.to).getTime()]);
    const dates = [];
    for (let day = from, i = 0; day <= to && i <= GARDEN_PLAN.days; day = this.planDayAfter(day, 1), i++) {
      const time = day.getTime();
      if (plan.days.includes(day.getDay()) && !off.some(([a, b]) => time >= a && time <= b)) dates.push(time);
    }
    return dates;
  },

  // How many classes these days off cost
  classesOff(plan, off) {
    const without = this.gardenPlanDates({ ...plan, daysOff: [] });
    const [a, b] = [this.readPlanDay(off.from).getTime(), this.readPlanDay(off.to).getTime()];
    return without.filter(time => time >= a && time <= b).length;
  },

  // The kinds of a theme this plan uses
  gardenPlanKinds(plan, theme) {
    return theme.kinds().filter(kind => !plan.without.includes(kind));
  },

  // The one that stands for these kinds in a picture
  gardenPlanFace(kinds) {
    return kinds.includes('sunflower') ? 'sunflower' : kinds[0];
  },

  // The stages a plant goes through in this many growing steps
  gardenStagesFor(steps) {
    const skipped = GARDEN_STAGES_TO_SKIP.slice(0, Math.max(0, GARDEN_STAGES - 1 - steps));
    return [1, 2, 3, 4, 5, 6].filter(stage => !skipped.includes(stage));
  },

  // How many steps each of these stages but the last takes: as even as can be, the later ones longer
  gardenStageLengths(steps, stages) {
    const parts = stages.length - 1;
    const extra = steps % parts;
    return Array.from({ length: parts }, (_, i) => Math.floor(steps / parts) + (i >= parts - extra ? 1 : 0));
  },

  // The classes of a round this long that a plant doesn't need: for whoever was away to catch up, and for the
  // full-grown ones to be seen. One in seven, in a long round fewer: about twice what a student usually misses.
  gardenPlanSpare(length, stages) {
    return Math.max(length >= stages.length ? 1 : 0, Math.min(Math.floor(length / 7), 1 + Math.round(length / 12)));
  },

  // ---- One pot of a round

  // With fewer classes than this left in a round, no new pot is begun in it
  gardenRoundLeast(round) {
    return Math.min(2, Math.ceil(round.grows / 2));
  },

  // How a pot begun with class n of this round grows: ready with everyone else's. A late one has fewer classes left, so
  // its stages are shorter, and it skips some if it must. stages: the ones it shows; lengths: classes in each but the last.
  newGardenPot({ grows, to, stages }, n) {
    const steps = Math.max(1, Math.min(grows, to - n));
    const shown = steps >= stages.length - 1 ? stages : this.gardenStagesFor(steps);
    return { stages: [...shown], lengths: this.gardenStageLengths(steps, shown) };
  },

  // The stage it is at after so many classes
  gardenPotStage({ stages, lengths }, sessions) {
    let through = 0;
    for (let i = 0; i < lengths.length; i++) {
      through += lengths[i];
      if (sessions < through) return stages[i];
    }
    return lengths.length ? GARDEN_STAGES : stages[0];        // an empty place on the shelf stays as it is
  },

  // After how many classes a stage begins; a stage it skips begins with the one after it
  gardenPotClassOf({ stages, lengths }, stage) {
    const i = stages.findIndex(s => s >= stage);
    return lengths.slice(0, i < 0 ? lengths.length : i).reduce((sum, n) => sum + n, 0);
  },

  // Makes it full-grown within so many more classes, if it would take longer. What it has grown so far stays.
  hurryGardenPot(pot, sessions, within) {
    const { stages, lengths } = pot;
    if (lengths.reduce((sum, n) => sum + n, 0) - sessions <= within) return;
    let i = 0;
    let begun = 0;                  // the class its stage now began with
    while (sessions >= begun + lengths[i]) begun += lengths[i++];
    let coming = stages.slice(i + 1);
    GARDEN_STAGES_TO_SKIP.forEach(stage => { if (coming.length > Math.max(1, within)) coming = coming.filter(s => s !== stage); });
    const steps = this.gardenStageLengths(within, [0, ...coming]);
    pot.stages = [...stages.slice(0, i + 1), ...coming];
    pot.lengths = [...lengths.slice(0, i), sessions - begun + steps[0], ...steps.slice(1)];
  },

  // When everything grows. Classes are counted from 0; from = the first class of a part, to = the first one after it.
  //   dates    the class days
  //   parts    the themes in their order: { theme, kinds, from, to }
  //   rounds   one after the other over all parts: { part, from, to, stages, grows (steps from planting to full-grown) }
  //   stages   the stages the plants show; with custom, those of the shortest round: isMixed = longer ones show more
  //   each     rounds of a theme (of one of average length); most = the most there is room for
  //   problem  why it can't be done, else ''
  planGarden(plan) {
    const from = this.readPlanDay(plan.from);
    const to = this.readPlanDay(plan.to);
    const themes = GARDEN_THEMES.filter(theme => plan.themes.includes(theme.key)).map(theme => ({ theme, kinds: this.gardenPlanKinds(plan, theme) }))
      .filter(({ kinds }) => kinds.length > 0);
    const none = problem => ({ dates: [], parts: [], rounds: [], stages: [1, 2, 3, 4, 5, 6], isMixed: false, each: 1, most: 1, isCrowded: false, problem });
    if (!from || !to || to <= from) return none('The last day has to come after the first day.');
    if ((to - from) / 86400000 > GARDEN_PLAN.days) return none('That is more than a year. Choose dates within one school year.');
    const dates = this.gardenPlanDates(plan);
    const total = dates.length;
    if (!total) return none('There are no classes between these dates.');
    if (!themes.length) return none('Choose something to grow.');
    if (total < themes.length) return none(`${total} ${total === 1 ? 'class is' : 'classes are'} too few for ${themes.length} themes. Choose fewer themes or more days.`);

    const cut = (length, pieces, i) => Math.round(i * length / pieces);
    const cuts = plan.custom ? this.customGardenCuts(plan, themes.map(({ theme }) => theme.key), dates)
      : Array.from({ length: themes.length + 1 }, (_, i) => cut(total, themes.length, i));
    const parts = themes.map((part, i) => ({ ...part, from: cuts[i], to: cuts[i + 1] }));
    const lengthOf = ({ from: a, to: z }) => z - a;
    const { counts, ...turnover } = this.gardenTurnover(plan, parts.map(lengthOf));
    const rounds = parts.flatMap((part, p) => Array.from({ length: counts[p] }, (_, i) => ({
      part: p, from: part.from + cut(lengthOf(part), counts[p], i), to: part.from + cut(lengthOf(part), counts[p], i + 1)
    })));
    // All plants show the same stages: the ones there is time for in the shortest round. Themes as long as the teacher
    // likes each go by their own shortest one, so a short one takes nothing from the others.
    const stagesOf = some => this.gardenStagesFor(Math.min(...some.map(lengthOf)));
    const stages = stagesOf(rounds);
    rounds.forEach(round => {
      round.stages = plan.custom ? stagesOf(rounds.filter(other => other.part === round.part)) : stages;
      round.grows = lengthOf(round) - this.gardenPlanSpare(lengthOf(round), round.stages);
    });
    return { dates, parts, rounds, stages, isMixed: rounds.some(round => round.stages.length > stages.length), ...turnover, problem: '' };
  },

  // How many rounds a theme of each of these lengths has, and the most the slider offers. The same number of each; with
  // custom the same pace, so a theme twice as long has twice as many.
  gardenTurnover(plan, lengths) {
    const sum = numbers => numbers.reduce((all, n) => all + n, 0);
    const average = sum(lengths) / lengths.length;
    // Two classes are enough for one: planted, half grown, full-grown. One will do if there are no more.
    const countsFor = each => lengths.map(n => plan.custom ? Math.max(1, Math.min(Math.floor(n / 2), Math.round(n * each / average))) : each);
    // A real class shares the browser's storage with all the others (plan.classes of them)
    const things = Math.min(GARDEN_PLAN.things, Math.floor(GARDEN_PLAN.inAll / (plan.classes || 1)));
    const fits = counts => Math.max(...counts) * plan.size <= GARDEN_PLAN.ofOneTheme && sum(counts) * plan.size <= things;
    const byTime = Math.max(1, Math.floor((plan.custom ? average : Math.min(...lengths)) / 2));
    let most = byTime;
    while (most > 1 && !fits(countsFor(most))) most--;
    const each = Math.min(plan.rounds, most);
    return { each, most, isCrowded: most < byTime, counts: countsFor(each) };
  },

  // ---- Custom: how long each theme lasts. `cuts` are the classes the themes begin with, and the number of classes at
  // the end. The themes follow each other without a gap, each at least one class long.

  // How many classes there are before this day
  gardenClassAt(dates, day) {
    return dates.filter(time => time < day.getTime()).length;
  },

  // Cuts too close to each other, moved apart
  tidyGardenCuts(cuts) {
    const tidy = [...cuts];
    const last = tidy.length - 1;
    for (let i = 1; i < last; i++) tidy[i] = Math.max(tidy[i], tidy[i - 1] + 1);
    for (let i = last - 1; i > 0; i--) tidy[i] = Math.min(tidy[i], tidy[i + 1] - 1);
    return tidy;
  },

  // From the days the teacher chose. A theme without one (just switched on) shares the time of the one before it.
  customGardenCuts(plan, keys, dates) {
    const total = dates.length;
    const placed = [[0, 0]];         // the themes that have their place: their number, their first class
    keys.forEach((key, i) => {
      const day = i ? this.readPlanDay(plan.starts[key]) : null;
      const first = day ? this.gardenClassAt(dates, day) : 0;
      if (first > placed[placed.length - 1][1] && first < total) placed.push([i, first]);
    });
    placed.push([keys.length, total]);
    const cuts = placed.slice(0, -1).flatMap(([i, from], p) => {
      const [next, to] = placed[p + 1];
      return Array.from({ length: next - i }, (_, k) => from + Math.round(k * (to - from) / (next - i)));
    });
    return this.tidyGardenCuts([...cuts, total]);
  },

  // One cut moved to another class; the ones in its way are pushed along
  moveGardenCut(cuts, which, to) {
    const last = cuts.length - 1;
    const moved = [...cuts];
    moved[which] = Math.max(which, Math.min(cuts[last] - (last - which), to));
    for (let i = which - 1; i > 0; i--) moved[i] = Math.min(moved[i], moved[i + 1] - 1);
    for (let i = which + 1; i < last; i++) moved[i] = Math.max(moved[i], moved[i - 1] + 1);
    return moved;
  },

  // A theme moved as it is, so that it begins with that class
  moveGardenBlock(cuts, which, to) {
    const length = cuts[which + 1] - cuts[which];
    const last = cuts.length - 1;
    const from = Math.max(which, Math.min(cuts[last] - (last - which - 1) - length, to));
    return this.moveGardenCut(this.moveGardenCut(cuts, which, from), which + 1, from + length);
  },

  // Writes the cuts into the plan as days
  setGardenCuts(plan, { parts, dates }, cuts) {
    const days = parts.map((part, i) => [part.theme.key, this.writePlanDay(new Date(dates[cuts[i]]))]);
    plan.starts = { ...plan.starts, ...Object.fromEntries(days) };
  },

  // Is there a day for every theme, in their order, with a class for each?
  gardenBlocksFit(plan, { parts, dates }) {
    const firsts = parts.slice(1).map(({ theme }) => {
      const day = this.readPlanDay(plan.starts[theme.key]);
      return day ? this.gardenClassAt(dates, day) : -1;
    });
    return firsts.every((first, i) => first > (i ? firsts[i - 1] : 0) && first < dates.length);
  },

  // ---- Its words

  // '14' or '14 or 15'
  gardenPlanSpan(numbers) {
    const [least, most] = [Math.min(...numbers), Math.max(...numbers)];
    return least === most ? String(least) : `${least}${most - least > 1 ? ' to ' : ' or '}${most}`;
  },

  gardenPlanWeeks(weeks) {
    const halves = Math.max(1, Math.round(weeks * 2));
    if (halves === 1) return 'half a week';
    if (halves === 2) return 'a week';
    return `${Math.floor(halves / 2)}${halves % 2 ? '½' : ''} weeks`;
  },

  planDayText(day) {
    return day.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  },

  // 'Dec 21 – Jan 1', 'Nov 25 – 27', 'Sep 7'
  planDaysText(from, to) {
    if (from.getTime() === to.getTime()) return this.planDayText(from);
    const isOneMonth = from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear();
    return `${this.planDayText(from)} – ${isOneMonth ? to.getDate() : this.planDayText(to)}`;
  },

  // ---- The window. It works on a copy of the plan (planDraft). The Simulation takes that over when the window closes;
  // real classes only with Start or Save.

  openGardenPlan() {
    if (this.planDraft) return;
    this.pauseSimulation();
    if (this.simulation.preview) {
      this.backToClassPlan();
      return;
    }
    this.planFor = null;
    this.planDraft = JSON.parse(JSON.stringify(this.simulation.plan));
    this.showGardenPlan();
    document.getElementById('simSetupBtn').setAttribute('aria-expanded', 'true');
  },

  // Opens the window on planDraft
  showGardenPlan() {
    this.planEditing = null;             // the days off being edited
    if (!this.planWindow) this.buildGardenPlan();
    const { el, openPanel } = this.planWindow;
    el.classList.toggle('for-classes', Boolean(this.planFor));
    el.hidden = false;
    openPanel(null);
    if (this.planFor) this.fillPlanClasses();
    this.fillGardenPlan();
    el.querySelectorAll('.plan-scroll, .plan-classes').forEach(box => { box.scrollTop = 0; });
    if (this.planFor) this.planFor.was = this.classPlanState();
    el.querySelector('.plan-sheet').focus({ preventScroll: true });
  },

  // Done: the pretend class goes on with the new plan. A plan that can't be done is dropped.
  closeGardenPlan({ run = false, isNewClass = false } = {}) {
    if (!this.planDraft) return;
    const draft = this.planDraft;
    this.planDraft = null;
    this.planWindow.el.hidden = true;
    const btn = document.getElementById('simSetupBtn');
    btn.setAttribute('aria-expanded', 'false');
    btn.focus({ preventScroll: true });
    if (!this.planGarden(draft).problem) this.changeGardenPlan(draft);
    if (isNewClass) this.restartSimulation();
    if (run) {
      this.scrubSimulation(0);
      this.toggleSimulationPlay();
    }
  },

  // One or more changes in the open window
  draftGardenPlan(changes) {
    Object.assign(this.planDraft, changes);
    this.renderGardenPlan();
  },

  suggestGardenPlan() {
    if (this.planFor) {
      this.planDraft = this.suggestClassPlan(this.planFor.ticked);
      this.showPlanClass(this.planFor.shown);
    } else this.planDraft = this.suggestedGardenPlan();
    this.planEditing = null;
    this.planWindow.openPanel(null);
    this.fillGardenPlan();
  },

  // A date on its way to being typed passes through others (the 1st, then the 14th). Each of them is tried on the plan
  // as it was before, so none leaves a trace.
  startTypingPlanDay() {
    const { from, to, starts, daysOff } = this.planDraft;
    this.planTyping = JSON.stringify({ from, to, starts, daysOff });
  },

  undoTypedPlanDay() {
    if (!this.planTyping) return;
    Object.assign(this.planDraft, JSON.parse(this.planTyping));
    this.fillGardenDaysOff();
  },

  // A new first or last day. In another school year the usual days off move there, and the rest of the plan with them.
  setGardenPlanDay(key, text) {
    const plan = this.planDraft;
    if (!this.readPlanDay(text)) return;
    this.undoTypedPlanDay();
    const before = this.planGarden(plan);
    const old = this.schoolYearOf(this.readPlanDay(plan.from));
    plan[key] = text;
    const years = this.schoolYearOf(this.readPlanDay(plan.from)) - old;
    if (key === 'from' && years) {
      const move = written => this.writePlanDay(this.planDayAfter(this.readPlanDay(written), years * 364));      // to the same weekday
      plan.to = move(plan.to);
      const usual = new Map(this.usualDaysOff(old + years).map(off => [off.id, off]));
      plan.daysOff = plan.daysOff.map(off => usual.has(off.id) ? { ...usual.get(off.id), name: off.name, on: off.on } : { ...off, from: move(off.from), to: move(off.to) });
      plan.starts = Object.fromEntries(Object.entries(plan.starts).map(([theme, start]) => [theme, move(start)]));
      this.fillGardenDaysOff();
    }
    // Blocks made by hand stay on their days while there is room for all of them, else they all shrink alike
    const after = this.planGarden(plan);
    if (plan.custom && !before.problem && !after.problem && !this.gardenBlocksFit(plan, after)) {
      const cuts = before.parts.map(part => Math.round(part.from / before.dates.length * after.dates.length));
      this.setGardenCuts(plan, after, this.tidyGardenCuts([...cuts, after.dates.length]));
    }
    this.renderGardenPlan();
  },

  // Custom on: the blocks start from where they are, or from where they were the last time it was on. Off: even again.
  toggleGardenPlanCustom() {
    const plan = this.planDraft;
    const even = this.planGarden({ ...plan, custom: false });
    plan.custom = !plan.custom;
    if (plan.custom && !even.problem && !this.gardenBlocksFit(plan, even)) this.setGardenCuts(plan, even, even.parts.map(part => part.from));
    this.renderGardenPlan();
  },

  // A theme's own first or last day. The first theme begins and the last one ends with the plan itself.
  setGardenThemeDay(key, end, text) {
    const plan = this.planDraft;
    const day = this.readPlanDay(text);
    if (!day) return;
    this.undoTypedPlanDay();
    const year = this.planGarden(plan);
    const i = year.parts.findIndex(part => part.theme.key === key);
    if (i < 0) return;
    if (i === (end === 'from' ? 0 : year.parts.length - 1)) {
      this.setGardenPlanDay(end, text);
      return;
    }
    const first = this.gardenClassAt(year.dates, end === 'from' ? day : this.planDayAfter(day, 1));
    this.setGardenCuts(plan, year, this.moveGardenCut([...year.parts.map(part => part.from), year.dates.length], end === 'from' ? i : i + 1, first));
    this.renderGardenPlan();
  },

  // ---- Custom: dragging the blocks. An edge makes the theme longer or shorter, the middle moves it.

  // What a pointer on this theme's line would take hold of: 'from' or 'to' (an edge), 'all', 'none' (it can't move), or ''
  // beside the block. The outer edges are the plan's own, so the first and the last block only have their inner edge.
  gardenBlockHold(key, x) {
    const parts = this.planGarden(this.planDraft).parts;
    const i = parts.findIndex(part => part.theme.key === key);
    if (!this.planDraft.custom || i < 0) return '';
    const { left, right, width } = this.planWindow.rows.get(key).bar.getBoundingClientRect();
    if (x < left - 8 || x > right + 8) return '';
    if (parts.length === 1) return 'none';
    if (i === 0) return 'to';
    if (i === parts.length - 1) return 'from';
    const edge = Math.min(10, width / 3);
    return x < left + edge ? 'from' : x > right - edge ? 'to' : 'all';
  },

  grabGardenBlock(e, key) {
    const hold = e.button ? '' : this.gardenBlockHold(key, e.clientX);
    if (!hold) return;
    e.preventDefault();
    if (document.activeElement && document.activeElement.matches('input')) document.activeElement.blur();
    const { track } = this.planWindow.rows.get(key);
    track.setPointerCapture(e.pointerId);
    const year = this.planGarden(this.planDraft);
    const at = this.gardenPlanScale(this.planDraft);
    this.planDrag = {
      key, hold, year, x: e.clientX, isMoving: false, starts: this.planDraft.starts,
      i: year.parts.findIndex(part => part.theme.key === key),
      cuts: [...year.parts.map(part => part.from), year.dates.length],
      places: year.dates.map(time => at(time) / 100 * track.clientWidth)        // where each class lies on the line
    };
  },

  dragGardenBlock(e) {
    const drag = this.planDrag;
    const by = e.clientX - drag.x;
    if (drag.hold === 'none' || (!drag.isMoving && Math.abs(by) < 4)) return;
    drag.isMoving = true;
    this.planWindow.find('.plan-chart').classList.add('is-dragging');
    const which = drag.hold === 'to' ? drag.i + 1 : drag.i;
    const wanted = drag.places[drag.cuts[which]] + by;
    const nearest = drag.places.reduce((best, place, i) => Math.abs(place - wanted) < Math.abs(drag.places[best] - wanted) ? i : best, 0);
    const cuts = drag.hold === 'all' ? this.moveGardenBlock(drag.cuts, which, nearest) : this.moveGardenCut(drag.cuts, which, nearest);
    if (cuts.join() === drag.now) return;
    drag.now = cuts.join();
    this.setGardenCuts(this.planDraft, drag.year, cuts);
    this.renderGardenPlan();
  },

  // Let go. A press without a move opens the theme's dates; a drag the browser broke off is undone.
  dropGardenBlock(isBroken) {
    const drag = this.planDrag;
    this.planDrag = null;
    this.planWindow.find('.plan-chart').classList.remove('is-dragging');
    if (isBroken && this.planDraft) this.planDraft.starts = drag.starts;
    else if (!drag.isMoving) this.planWindow.openPanel(drag.key, 'dates');
    if (this.planDraft) this.renderGardenPlan();
  },

  // ---- For real classes. planFor: ticked = the classes that get this plan with Start or Save (no other class is touched),
  // days = the ones whose days were chosen by hand, shown = the class whose numbers the window shows (planDraft.days and
  // .size are its own), isRunning = the plan is at work and only changed, was = how the window opened (classPlanState).

  // Classes with students; Lunch and Duty have none
  planClasses() {
    return this.classes.filter(c => !this.isTextEntry(c) && (c.classList || []).length > 0);
  },

  // Plans that are the same but for the class's own days
  samePlanKey(plan) {
    return plan ? JSON.stringify({ ...this.normalizeClassPlan(plan), days: 0, daysFrom: 0, counted: 0, daysOff: 0 }) : '';
  },

  // rest: a new plan for all that have none, also when most others have one
  openClassPlan({ rest = false } = {}) {
    if (this.planDraft) return;
    if (this.simulation && this.simulation.preview) {
      this.backToClassPlan();
      return;
    }
    const cls = this.getCurrentClass();
    const classes = this.planClasses();
    if (!cls || !classes.includes(cls)) {
      this.askQuestion({ title: 'No students yet', text: `${cls ? cls.name : 'This class'} needs students before anything can grow. Add them on the seating chart, under Class Roster.`, choices: [{ label: 'OK', style: 'btn-primary', safe: true }] });
      return;
    }
    // With a plan: it, for all the classes that have the same. Without one: a new plan for all that have none yet; or, when
    // most of the others have theirs, this class alone joins the usual one.
    const planned = classes.filter(c => c.gardenPlan);
    const isSample = c => String(c.id).startsWith('class-star-wars-');
    const waiting = classes.filter(c => !c.gardenPlan && (c === cls || (this.usualClassDays(c).length > 0 && !isSample(c))));
    const plans = planned.map(c => this.samePlanKey(c.gardenPlan));
    const usual = [...new Set(plans)].sort((a, b) => plans.filter(p => p === b).length - plans.filter(p => p === a).length)[0];
    const model = cls.gardenPlan ? cls : !rest && planned.length > waiting.length ? planned[plans.indexOf(usual)] : null;
    const ticked = new Set(cls.gardenPlan ? planned.filter((c, i) => plans[i] === this.samePlanKey(cls.gardenPlan)).map(c => c.id) : model ? [cls.id] : waiting.map(c => c.id));
    const days = new Map(planned.filter(c => !c.gardenPlan.daysFrom).map(c => [c.id, [...c.gardenPlan.days]]));
    const isOver = Boolean(model) && this.isClassPlanOver(model);          // last year's: a new one
    this.planFor = { ticked, days, shown: cls.id, isRunning: Boolean(model) && !isOver };
    this.planDraft = this.planFor.isRunning ? this.continueClassPlan(model) : this.suggestClassPlan(ticked);
    this.showPlanClass(cls.id);
    this.showGardenPlan();
  },

  // What to offer for these classes now: from the next school day on; without the flowers if they have grown those already;
  // and no more themes than the class that meets least has time for
  suggestClassPlan(ids) {
    const classes = this.planClasses().filter(c => ids.has(c.id));
    const today = new Date(this.gardenDay(Date.now()));
    const plan = this.normalizeClassPlan(this.suggestedGardenPlan(today));
    if (this.readPlanDay(plan.to) <= this.planDayAfter(today, 13)) {
      Object.assign(plan, this.normalizeClassPlan(this.suggestedGardenPlan(new Date(today.getFullYear(), 7, 1))));       // the year is over: the next one
    }
    // The days off are the school's: those the other classes have
    const other = this.planClasses().find(c => c.gardenPlan && this.schoolYearOf(this.readPlanDay(c.gardenPlan.to)) === this.schoolYearOf(this.readPlanDay(plan.to)));
    if (other) plan.daysOff = JSON.parse(JSON.stringify(other.gardenPlan.daysOff));
    const isOff = day => day.getDay() % 6 === 0 || plan.daysOff.some(off => this.readPlanDay(off.from) <= day && day <= this.readPlanDay(off.to));
    let first = this.readPlanDay(plan.from);
    if (today > first) {
      const isTakenToday = classes.some(c => this.isAttendanceTaken(c, today.getTime()));
      first = isTakenToday ? this.planDayAfter(today, 1) : today;
      while (isOff(first)) first = this.planDayAfter(first, 1);
      plan.from = this.writePlanDay(first);
    }
    // What most of these students have grown already is over (unless that is everything)
    const students = classes.reduce((sum, c) => sum + c.classList.length, 0);
    const summer = new Date(this.schoolYearOf(this.readPlanDay(plan.from)), 6, 1).getTime();           // this school year's only
    const things = classes.flatMap(c => (c.gardenBorder || []).filter(f => f && Date.parse(f.date) >= summer));
    const grown = GARDEN_THEMES.map(theme => ({ theme: theme.key, days: things.filter(f => theme.kinds().includes(f.plant)).map(f => Date.parse(f.date)) })).filter(({ days }) => days.length * 2 > students);
    if (grown.length && grown.length < GARDEN_THEMES.length) {
      plan.themes = plan.themes.filter(key => !grown.some(({ theme }) => theme === key));
      let end = first;
      plan.past = grown.reverse().map(({ theme, days }) => {
        const from = new Date(this.gardenDay(Math.min(...days)));
        const to = this.planDayAfter(end, -1);
        end = from < end ? from : end;
        return { theme, from: this.writePlanDay(from), to: this.writePlanDay(to < from ? from : to) };
      }).reverse();
    }
    const counts = classes.map(c => this.planClassDays(c)).filter(days => days.length).map(days => this.gardenPlanDates({ ...plan, days }).length).sort((a, b) => a - b);
    plan.themes = plan.themes.slice(0, Math.max(1, Math.floor(Math.min(...counts, 1000) / 2)));
    // A class that meets every day would wait five weeks for its first flower: as many of each as take about eight days
    const usual = counts.length ? counts[Math.floor(counts.length / 2)] / plan.themes.length : 8;
    plan.rounds = Math.max(1, Math.round(usual / 8));
    return plan;
  },

  // A plan at work, to be changed: what is over is over, and the rest is spread from the day the theme on now began
  continueClassPlan(cls) {
    const plan = JSON.parse(JSON.stringify(cls.gardenPlan));
    const year = this.getClassGardenYear(cls);
    const today = this.gardenDay(Date.now());
    const now = year ? year.parts.filter(part => year.dates[part.from] <= today).length - 1 : -1;
    if (now <= 0) return plan;
    const day = n => this.writePlanDay(new Date(year.dates[n]));
    plan.past.push(...year.parts.slice(0, now).map(part => ({ theme: part.theme.key, from: day(part.from), to: day(part.to - 1) })));
    plan.from = day(year.parts[now].from);
    plan.themes = year.parts.slice(now).map(part => part.theme.key);
    return plan;
  },

  // The days a class meets as the window has them
  planClassDays(cls) {
    const chosen = this.planFor && this.planFor.days.get(cls.id);
    if (chosen) return chosen;
    return cls.gardenPlan ? this.classPlanDays(cls.gardenPlan, cls) : this.usualClassDays(cls);
  },

  // The class whose numbers are shown
  showPlanClass(id) {
    const cls = this.getClassById(id);
    this.planFor.shown = id;
    Object.assign(this.planDraft, { days: [...this.planClassDays(cls)], size: Math.max(1, cls.classList.length), classes: this.planClasses().length });
  },

  // How the window stands, to know whether there is anything to lose when it is left
  classPlanState() {
    const { ticked, days } = this.planFor;
    return { plan: this.samePlanKey(this.planDraft), off: JSON.stringify(this.planDraft.daysOff), days: JSON.stringify([...days].sort()), ticked: [...ticked] };
  },

  isClassPlanChanged() {
    const { was } = this.planFor;
    const now = this.classPlanState();
    return now.plan !== was.plan || now.off !== was.off || now.days !== was.days || now.ticked.some(id => !was.ticked.includes(id));
  },

  // ---- The list of classes in the window

  fillPlanClasses() {
    const box = this.planWindow.find('.plan-classes');
    box.replaceChildren(...this.planClasses().map(cls => {
      const row = document.createElement('div');
      row.className = 'plan-class';
      row.dataset.id = cls.id;
      row.innerHTML = `<input type="checkbox" data-class="${cls.id}"><button type="button" class="plan-class-name" data-show="${cls.id}"><b></b><span></span><small></small></button><div class="plan-week" role="group" hidden>${
        GARDEN_PLAN_WEEK.map(([day, short, long]) => `<button type="button" data-meets="${day}" title="${long}">${short}</button>`).join('')}</div>`;
      row.querySelector('b').textContent = cls.name;
      row.querySelector('input').setAttribute('aria-label', cls.name);
      row.querySelector('.plan-week').setAttribute('aria-label', `${cls.name} meets on`);
      return row;
    }));
  },

  // 'Class 1B' or '16 classes'
  classNamesText(classes) {
    return classes.length === 1 ? classes[0].name : `${classes.length} classes`;
  },

  renderPlanClasses(press) {
    const { ticked, shown } = this.planFor;
    const { el, find, out } = this.planWindow;
    const classes = this.planClasses();
    const isInOrder = this.readPlanDay(this.planDraft.to) > this.readPlanDay(this.planDraft.from);
    let growing = 0;
    const few = [];                // the ticked ones that meet too seldom to show every stage
    el.querySelectorAll('.plan-class').forEach(row => {
      const cls = this.getClassById(row.dataset.id);
      const days = this.planClassDays(cls);
      const isShown = cls.id === shown;
      const isIn = ticked.has(cls.id);
      const year = days.length && isInOrder ? this.planGarden({ ...this.planDraft, days, size: cls.classList.length }) : null;
      const count = year ? year.dates.length : 0;
      if (isIn && year && !year.problem && year.stages.length < 5) few.push(cls);
      row.classList.toggle('is-shown', isShown);
      row.classList.toggle('is-out', !isIn);
      row.querySelector('input').checked = isIn;
      row.querySelector('.plan-class-name').setAttribute('aria-pressed', isShown ? 'true' : 'false');
      row.querySelector('span').textContent = days.length ? this.classDaysText(days) : 'Choose days';
      row.querySelector('span').classList.toggle('is-missing', !days.length);
      row.querySelector('small').textContent = isIn || !cls.gardenPlan ? `${count} ${this.planUnit(count)}` : 'own plan';
      row.querySelector('small').title = !isIn && cls.gardenPlan ? 'Not ticked: this class goes on with the plan it has' : '';
      const week = row.querySelector('.plan-week');
      week.hidden = !isShown;
      week.querySelectorAll('button').forEach(btn => press(btn, days.includes(Number(btn.dataset.meets))));
      if (isIn && this.hasUnplannedGrowth(cls)) growing++;
    });
    find('.plan-growing').hidden = !growing;
    const isTogether = this.planDraft.together !== false;
    el.querySelectorAll('[data-together]').forEach(btn => press(btn, (btn.dataset.together === 'yes') === isTogether));
    out.together.textContent = isTogether ? `On ${this.planDayText(this.readPlanDay(this.planDraft.from))} they go out into the garden, in full bloom.` : 'Each student joins in when their flower is in full bloom.';

    // What a teacher should know before pressing Start
    const unset = classes.filter(cls => !this.planClassDays(cls).length);
    const names = unset.slice(0, 3).map(cls => cls.name).join(', ') + (unset.length > 3 ? ` and ${unset.length - 3} more` : '');
    out.unset.textContent = unset.length ? `Without days, so left out: ${names}` : '';
    const fewDays = few.length < ticked.size;
    out.few.innerHTML = few.length ? `${this.escapeHtml(this.classNamesText(few))} ${few.length === 1 ? 'meets' : 'meet'} too seldom to show every stage.${fewDays ? ' <button type="button" data-do="planFew">Plan them separately</button>' : ' Fewer themes would show more.'}` : '';
    this.planFor.few = few.map(cls => cls.id);
    const without = this.classesWithoutPlan().filter(cls => !ticked.has(cls.id));
    const isTouched = this.planFor.was && this.isClassPlanChanged();
    out.rest.innerHTML = without.length && classes.some(cls => cls.gardenPlan) ? `${this.escapeHtml(this.classNamesText(without))} ${without.length === 1 ? 'has' : 'have'} no plan yet.${isTouched ? '' : ' <button type="button" data-do="planRest">Plan the rest</button>'}` : '';
    const isOld = classes.some(cls => ticked.has(cls.id) && this.isClassPlanOver(cls) && (cls.gardenBorder || []).length);
    out.old.textContent = isOld ? 'Last year\'s garden is still there. Settings (the gear) > Empty Garden clears it.' : '';

    const mine = classes.filter(cls => ticked.has(cls.id));
    const isNew = !mine.some(cls => cls.gardenPlan);
    const start = find('[data-do="start"]');
    start.textContent = `${isNew ? 'Start' : 'Save for'} ${this.classNamesText(mine)}`;
    const problem = this.classPlanProblem();
    start.disabled = Boolean(problem);
    const stop = find('[data-do="stop"]');
    const planned = mine.filter(cls => cls.gardenPlan);
    stop.hidden = !planned.length;
    stop.textContent = `Stop the plan for ${this.classNamesText(planned)}…`;
    out.shown.textContent = this.getClassById(shown).name;
    const only = find('[data-do="onlyClass"]');
    only.textContent = `Only ${this.getClassById(shown).name}`;
    press(only, ticked.size === 1 && ticked.has(shown));
    return problem;
  },

  // Classes that could have a plan: students, and days they meet
  classesWithoutPlan() {
    return this.planClasses().filter(c => !c.gardenPlan && this.usualClassDays(c).length > 0 && !String(c.id).startsWith('class-star-wars-'));
  },

  planTheRest() {
    const first = this.classesWithoutPlan()[0];
    if (this.planDraft) this.endClassPlan();
    if (!first) return;
    this.openClass(first.id);
    this.openClassPlan({ rest: true });
  },

  // The meetings of a real class are days here: "16 classes" are its classes
  planUnit(n) {
    return this.planFor ? (n === 1 ? 'day' : 'days') : n === 1 ? 'class' : 'classes';
  },

  // Why it can't start, else ''
  classPlanProblem() {
    const { ticked } = this.planFor;
    if (!ticked.size) return 'Choose a class.';
    for (const cls of this.planClasses().filter(c => ticked.has(c.id))) {
      const days = this.planClassDays(cls);
      if (!days.length) return `Choose the days ${cls.name} meets.`;
      const { problem } = this.planGarden({ ...this.planDraft, days, size: cls.classList.length });
      if (/too few|no classes/.test(problem)) return `${cls.name} doesn't meet often enough between these dates. Choose fewer themes or other dates.`;
      if (problem) return problem;
    }
    return '';
  },

  // Plants from before the plan that have begun to grow
  hasUnplannedGrowth(cls) {
    return !cls.gardenPlan && (cls.classList || []).some(name => {
      const { sessions, stage, starts } = this.getGardenGrowth(cls, name);
      return (sessions > 0 || stage > 1) && !this.getClassPot(cls, name, starts[starts.length - 1]);
    });
  },

  togglePlanClass(id, on) {
    const { ticked } = this.planFor;
    if (on) ticked.add(id);
    else ticked.delete(id);
    if (on) this.showPlanClass(id);
    this.renderGardenPlan();
  },

  togglePlanClassDay(id, day) {
    const cls = this.getClassById(id);
    const days = this.planClassDays(cls);
    this.planFor.days.set(id, GARDEN_PLAN_WEEK.map(([d]) => d).filter(d => d === day ? !days.includes(d) : days.includes(d)));
    this.showPlanClass(id);
    this.renderGardenPlan();
  },

  // ---- Start, or Save: every ticked class gets the plan, with its own days. The others keep what they have.
  // But the days off, which are the school's, go to every class with a plan.
  saveClassPlan(isSure = false) {
    if (!this.planFor || this.classPlanProblem()) return;
    const { ticked, days, was } = this.planFor;
    const classes = this.planClasses();
    const began = classes.filter(c => ticked.has(c.id));
    // Ticked in this window, but with another plan of their own until now: that is asked about
    const own = isSure ? [] : began.filter(c => c.gardenPlan && !was.ticked.includes(c.id) && this.samePlanKey(c.gardenPlan) !== this.samePlanKey(this.planDraft));
    if (own.length) {
      const isOne = own.length === 1;
      this.askQuestion({
        title: `${this.classNamesText(own)} ${isOne ? 'has a plan of its' : 'have plans of their'} own`,
        text: `${own.slice(0, 6).map(c => c.name).join(', ')}${own.length > 6 ? ' and others' : ''}: with this, ${isOne ? 'it gets' : 'they get'} the plan in this window instead.`,
        choices: [
          ...(own.length < began.length ? [{ label: `Leave ${isOne ? 'it' : 'them'} as ${isOne ? 'it is' : 'they are'}`, style: 'btn-primary', run: () => { own.forEach(c => ticked.delete(c.id)); this.saveClassPlan(true); } }] : []),
          { label: `Give it to ${isOne ? own[0].name : 'them'} too`, style: 'btn-red', run: () => this.saveClassPlan(true) },
          { label: 'Go back', style: 'btn-secondary', safe: true }
        ]
      });
      return;
    }
    const isNew = !began.some(c => c.gardenPlan);
    const others = classes.filter(c => c.gardenPlan && !ticked.has(c.id));
    const draft = this.normalizeClassPlan(this.planDraft);
    const off = JSON.stringify(draft.daysOff);
    const year = plan => this.schoolYearOf(this.readPlanDay(plan.to));
    const newOff = others.filter(c => year(c.gardenPlan) === year(draft) && JSON.stringify(c.gardenPlan.daysOff) !== off);
    const kept = this.keepGardens([...began, ...newOff]);
    newOff.forEach(cls => {
      cls.gardenPlan.daysOff = JSON.parse(off);
      this.fitPotsToPlan(cls);
    });
    began.forEach(cls => {
      const isChosen = days.has(cls.id);
      const from = cls.gardenPlan && cls.gardenPlan.daysFrom;
      const daysFrom = isChosen ? null : from || (this.classScheduleDays(cls).length ? this.currentScheduleId : null);
      const { counted } = cls.gardenPlan || {};
      cls.gardenPlan = { ...JSON.parse(JSON.stringify(draft)), days: [...this.planClassDays(cls)], daysFrom };
      delete cls.gardenPlan.counted;
      if (counted) cls.gardenPlan.counted = counted;
      this.fitPotsToPlan(cls);
    });
    this.saveData();
    const shown = began.find(c => c.id === this.currentClassId) || began[0];
    this.endClassPlan();
    // The garden of one that has it
    if (!ticked.has(this.currentClassId) && this.getUnfinishedWork().length === 0) this.openClass(shown.id);
    this.render();
    const names = this.classNamesText(began);
    const without = isNew ? this.classesWithoutPlan().length : 0;
    const made = this.getClassGardenYear(shown);
    const isAhead = !this.isClassPlanOn(shown, made) || made.dates[0] > Date.now();
    this.offerGardenUndo(isNew && isAhead
      ? `${names}: ${made.parts[0].theme.name} from ${new Date(this.readPlanDay(made.plan.from)).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}.${without ? ` ${without} ${without === 1 ? 'has' : 'have'} no plan yet.` : ''}`
      : `${names} ${began.length === 1 ? 'has' : 'have'} the ${isNew ? '' : 'changed '}plan.${others.length ? ` The other ${others.length} ${others.length === 1 ? 'keeps its' : 'keep theirs'}${newOff.length ? ', with the new days off' : ''}.` : ''}`,
    kept, undefined, { stays: true, more: without ? { label: 'Plan the rest', run: () => this.planTheRest() } : null });
    if (!this.isChartView()) this.switchViewMode('chart');
    this.lookAt('garden');
  },

  // No plan any more for the ticked classes
  askStopClassPlan() {
    const classes = this.planClasses().filter(c => this.planFor.ticked.has(c.id) && c.gardenPlan);
    const names = this.classNamesText(classes);
    this.askQuestion({
      title: `Stop the plan for ${names}?`,
      text: `Everything in the garden stays, and what is growing now grows on. After that ${classes.length === 1 ? 'the class grows' : 'these classes grow'} flowers again, without themes or dates.`,
      choices: [
        { label: 'Keep the plan', style: 'btn-secondary', safe: true },
        { label: 'Stop it', style: 'btn-red', run: () => {
          const now = classes.map(cls => this.getClassById(cls.id)).filter(Boolean);
          const kept = this.keepGardens(now);
          now.forEach(cls => {
            this.moveWaitingPots(cls, this.writePlanDay(new Date()));       // nothing to wait for any more
            delete cls.gardenPlan;
          });
          this.saveData();
          this.endClassPlan();
          this.render();
          this.offerGardenUndo(`The plan has stopped for ${names}.`, kept, undefined, { stays: true });
        } }
      ]
    });
  },

  // A new or changed plan and the pots there are. Where nothing has begun to grow the first ones stand ready at once.
  // Pots at work: none stays longer than its theme now does, and an empty one of a theme that is gone is exchanged.
  fitPotsToPlan(cls) {
    const year = this.getClassGardenYear(cls);
    if (!year) return;
    this.assignGardenPlants(cls);
    const n = this.nextClassNumber(cls, year);
    const students = cls.classList || [];
    // Pots still waiting for the first day follow it when it is moved
    this.moveWaitingPots(cls, year.plan.from);
    if (!this.hasPlanPots(cls)) {
      if (this.classRoundFor(year, n) >= 0 && students.every(name => this.getGardenGrowth(cls, name).sessions === 0 && this.getGardenGrowth(cls, name).stage === 1)) {
        students.forEach(name => this.exchangeClassPot(cls, name, year, this.classRoundFor(year, n), n));
      }
      return;
    }
    students.forEach(name => {
      const { sessions, starts } = this.getGardenGrowth(cls, name);
      const pot = this.getClassPot(cls, name, starts[starts.length - 1]);
      if (!pot || !pot.theme) return;
      if (year.parts.some(part => part.theme.key === pot.theme)) {
        this.keepPotInRound(year, pot);
        return;
      }
      const round = this.classRoundFor(year, n);
      if (sessions === 0 && round >= 0) this.exchangeClassPot(cls, name, year, round, n);
    });
  },

  moveWaitingPots(cls, day) {
    const today = this.writePlanDay(new Date());
    Object.values(cls.gardenPots || {}).forEach(pots => Object.values(pots).forEach(pot => { if (pot.begins > today) pot.begins = day; }));
  },

  // Closes the window without starting; changes are asked about
  leaveClassPlan() {
    if (!this.isClassPlanChanged() || this.classPlanProblem()) {
      this.endClassPlan();
      return;
    }
    const isNew = !this.planClasses().some(c => c.gardenPlan && this.planFor.ticked.has(c.id));
    this.askQuestion({
      title: isNew ? 'Start this plan?' : 'Save your changes?',
      text: isNew ? 'It hasn\'t been started, so the plan would be gone.' : 'The changes to the plan haven\'t been saved.',
      choices: [
        { label: this.planWindow.find('[data-do="start"]').textContent, style: 'btn-primary', run: () => this.saveClassPlan() },
        { label: isNew ? 'Don\'t start' : 'Don\'t save', style: 'btn-red', run: () => this.endClassPlan() },
        { label: 'Go back', style: 'btn-secondary', safe: true }
      ]
    });
  },

  endClassPlan() {
    this.planDraft = null;
    this.planFor = null;
    this.planWindow.el.hidden = true;
    const btn = document.getElementById('gardenPlanBtn');
    if (btn && btn.offsetParent) btn.focus({ preventScroll: true });
  },

  // ---- Try it: the Simulation plays the plan with a pretend class like the one shown

  tryClassPlan() {
    const cls = this.getClassById(this.planFor.shown);
    const plan = this.normalizeGardenPlan({ ...this.planDraft, size: Math.min(GARDEN_PLAN.students, this.planDraft.size), absences: 'few', replant: 'auto', speed: 'normal' });
    const already = (cls.gardenBorder || []).filter(f => f && this.isGardenKind(f.plant)).map(({ plant, date }) => ({ plant, date }));
    this.planTried = { draft: this.planDraft, planFor: this.planFor, simulation: this.simulation };
    this.planDraft = null;
    this.planFor = null;
    this.planWindow.el.hidden = true;
    this.simulation = null;
    this.newSimulation(plan, { preview: true, already });
    this.switchViewMode('simulation');
    this.toggleSimulationPlay();
  },

  backToClassPlan() {
    const { draft, planFor } = this.planTried;
    this.dropPlanPreview();
    const { was } = planFor;
    // Deleted in the meantime, or another file uploaded
    if (!this.getClassById(planFor.shown)) {
      this.switchViewMode('simulation');
      return;
    }
    planFor.ticked.forEach(id => { if (!this.getClassById(id)) planFor.ticked.delete(id); });
    this.switchViewMode('chart');
    this.lookAt('garden');
    this.planDraft = draft;
    this.planFor = planFor;
    this.showGardenPlan();
    this.planFor.was = was;
  },

  // The Simulation has its own plan and class again
  dropPlanPreview() {
    if (!this.planTried) return;
    this.pauseSimulation();
    if (this.simulation) this.endGardenLinger(this.simulation);
    this.simulation = this.planTried.simulation;
    this.planTried = null;
    if (this.simulation) this.simulation.layout = '';
  },

  // From the Simulation's own window: this plan for real classes
  useInClasses(isSure) {
    const cls = this.getCurrentClass();
    const given = isSure || this.planDraft;
    const { from, to, daysOff, themes, without, rounds, custom, starts, replant } = given;
    if (!isSure) this.closeGardenPlan();
    if (!cls || !this.planClasses().includes(cls)) {
      this.askQuestion({ title: 'Which class?', text: 'Open a class with students in the Seating Chart first.', choices: [{ label: 'OK', style: 'btn-primary', safe: true }] });
      return;
    }
    if (cls.gardenPlan && !isSure) {
      this.askQuestion({
        title: `${cls.name} has a plan already`,
        text: 'Its window opens with the plan of the Simulation instead. Nothing changes in your classes until you press Save.',
        choices: [{ label: 'Open it', style: 'btn-primary', run: () => this.useInClasses(given) }, { label: 'Go back', style: 'btn-secondary', safe: true }]
      });
      return;
    }
    this.openClassPlan();
    // Not from a day that is over
    const first = this.planFor.isRunning ? this.planDraft.from : [from, this.planDraft.from].sort()[1];
    if (this.readPlanDay(to) > this.readPlanDay(first)) Object.assign(this.planDraft, { from: first, to, daysOff, themes, without, rounds, custom, starts, replant });
    this.fillGardenPlan();
  },

  addGardenDaysOff() {
    const plan = this.planDraft;
    // A real class: its next day. The pretend one: a Friday in the middle of the plan.
    const middle = new Date(this.readPlanDay(plan.from).getTime() / 2 + this.readPlanDay(plan.to).getTime() / 2);
    const next = this.planFor && this.gardenPlanDates(plan).find(time => time >= this.gardenDay(Date.now()));
    const day = this.writePlanDay(next ? new Date(next) : this.planDayAfter(middle, (5 - middle.getDay() + 7) % 7));
    const id = `own-${Date.now().toString(36)}`;
    plan.daysOff.push({ id, name: 'Day off', from: day, to: day, on: true });
    this.planEditing = id;
    this.fillGardenDaysOff();
    this.renderGardenPlan();
    const name = this.planWindow.el.querySelector('.plan-off-edit input');
    name.focus();
    name.select();
    name.closest('.plan-off').scrollIntoView({ block: 'nearest' });
  },

  // A theme on or off; one whose kinds were all taken out gets them back
  toggleGardenPlanTheme(key, on) {
    const plan = this.planDraft;
    const theme = GARDEN_THEMES.find(t => t.key === key);
    if (on && !this.gardenPlanKinds(plan, theme).length) plan.without = plan.without.filter(kind => !theme.kinds().includes(kind));
    this.draftGardenPlan({ themes: GARDEN_THEMES.map(t => t.key).filter(k => k === key ? on : plan.themes.includes(k)) });
  },

  // One kind in or out. Without its last one a theme is off; with its first one it is on.
  toggleGardenPlanKind(theme, kind, on) {
    const plan = this.planDraft;
    const isOff = !plan.themes.includes(theme.key);
    const without = new Set(isOff && on ? [...plan.without, ...theme.kinds()] : plan.without);
    if (on) without.delete(kind);
    else without.add(kind);
    plan.without = [...without];
    this.toggleGardenPlanTheme(theme.key, theme.kinds().some(k => !without.has(k)));
  },

  // Where a time lies on the calendar, in % of its width
  gardenPlanScale(plan) {
    const from = this.readPlanDay(plan.from).getTime();
    const end = this.planDayAfter(this.readPlanDay(plan.to), 1).getTime();
    return time => Math.max(0, Math.min(100, (time - from) / (end - from) * 100));
  },

  // ---- Drawing the window

  buildGardenPlan() {
    const el = document.createElement('div');
    el.className = 'plan-overlay';
    el.id = 'gardenPlan';
    el.hidden = true;
    // data-for: only in the Simulation ('sim') or only for real classes ('class')
    const choice = (key, options) => `<div class="sim-choice" role="group">${options.map(([value, label, title]) =>
      `<button type="button" data-choice="${key}" data-value="${value}"${title ? ` title="${title}"` : ''}>${label}</button>`).join('')}</div>`;
    el.innerHTML = `
      <div class="plan-sheet" role="dialog" aria-modal="true" aria-labelledby="gardenPlanTitle" tabindex="-1">
        <div class="plan-body">
          <div class="plan-side plan-scroll">
            <h2 id="gardenPlanTitle">Plan the garden</h2>
            <section data-for="class">
              <div class="plan-classes-top"><h3>Classes</h3><button type="button" class="btn btn-secondary btn-tiny" data-do="allClasses">All</button><button type="button" class="btn btn-secondary btn-tiny plan-only" data-do="onlyClass"></button></div>
              <div class="plan-classes"></div>
              <p class="plan-note" data-out="few"></p>
              <p class="plan-note" data-out="rest"></p>
              <p class="plan-note" data-out="old"></p>
              <p class="plan-note" data-out="unset"></p>
              <button type="button" class="plan-stop" data-do="stop"></button>
            </section>
            <section class="plan-growing" data-for="class">
              <h3>Growing now</h3>
              <div class="sim-choice" role="group" aria-label="What is growing now">
                <button type="button" data-together="yes" title="At the first class the flowers growing now go out into the garden, and everyone who is there begins the first theme together">Start together</button><button type="button" data-together="no" title="Each student's flower grows to full bloom first, then they join in">Finish flowers first</button>
              </div>
              <p class="plan-note" data-out="together"></p>
            </section>
            <section data-for="sim">
              <h3>Attendance</h3>
              <div class="sim-row"><span>Times a week</span><div class="sim-choice" role="group" aria-label="Times a week">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-times="${n}">${n}</button>`).join('')}</div></div>
              <div class="plan-week" role="group" aria-label="On these days">${GARDEN_PLAN_WEEK.map(([day, short, long]) => `<button type="button" data-weekday="${day}" title="${long}">${short}</button>`).join('')}</div>
              <div class="sim-row"><span>Students</span><div class="sim-stepper"><button type="button" data-size="-1" aria-label="One student fewer">−</button><strong data-out="size"></strong><button type="button" data-size="1" aria-label="One student more">+</button></div></div>
            </section>
            <section>
              <h3>Dates</h3>
              <label class="sim-row"><span>First day</span><input type="date" data-day="from"></label>
              <label class="sim-row"><span>Last day</span><input type="date" data-day="to"></label>
            </section>
            <section>
              <h3>Days off<span data-for="class"> · all classes</span></h3>
              <div class="plan-offs"></div>
              <button type="button" class="btn btn-secondary btn-tiny" data-do="addOff">+ Add days off</button>
            </section>
            <section data-for="class">
              <h3>Full-grown ones</h3>
              ${choice('replant', [['auto', 'Go out by themselves', 'At the first class after their theme. You can send them out earlier.'], ['click', 'Wait for me', 'They stay on the shelf until you send them out']])}
            </section>
            <section data-for="sim">
              <h3>Pretend class</h3>
              <div class="sim-row"><span>Absences</span>${choice('absences', [['none', 'None', 'Only the ones you mark'], ['few', 'A few', 'About 1 in 20'], ['many', 'Many', 'About 1 in 5']])}</div>
              <div class="sim-row"><span>Full-grown</span>${choice('replant', [['auto', 'Go out', 'Into the garden when the next one is due'], ['click', 'Wait for me', 'They stay on the shelf until you click them']])}</div>
              <div class="sim-row"><span>Speed</span>${choice('speed', [['slow', 'Slow', 'All of it in about 75 seconds'], ['normal', 'Normal', 'All of it in about 30 seconds'], ['fast', 'Fast', 'All of it in about 10 seconds']])}</div>
              <button type="button" class="btn btn-secondary btn-tiny" data-do="newClass">New pretend class</button>
            </section>
          </div>
          <div class="plan-main plan-scroll">
            <div class="plan-top"><h3>What grows, and when</h3><button type="button" class="btn btn-secondary btn-tiny" data-do="all">All</button><button type="button" class="btn btn-secondary btn-tiny" data-do="none">None</button><button type="button" class="btn btn-secondary btn-tiny plan-custom" data-do="custom" aria-pressed="false" title="Choose how long each theme lasts: drag its block or an edge of it, or click its dates">Custom</button></div>
            <div class="plan-chart">
              <div class="plan-calendar plan-months" aria-hidden="true"></div>
              <div class="plan-themes"></div>
              <div class="plan-breaks" aria-hidden="true"></div>
            </div>
            <div class="plan-turnover">
              <div class="plan-speed">
                <h3><label for="gardenPlanRounds"><span data-for="sim">Turnover</span><span data-for="class">How many each grows · <span data-out="shown"></span></span></label></h3>
                <input type="range" id="gardenPlanRounds" min="1" step="1">
                <div class="plan-ends" aria-hidden="true"><span>Slower</span><span>Faster</span></div>
                <p><strong data-out="each"></strong><span data-out="every"></span></p>
              </div>
              <div class="plan-stages"><div class="plan-strip"></div><p data-out="stages"></p></div>
            </div>
          </div>
        </div>
        <div class="plan-foot">
          <p data-out="summary" role="status"></p>
          <button type="button" class="btn btn-secondary" data-do="suggest" title="Back to the suggested plan">Reset</button>
          <button type="button" class="btn btn-secondary" data-for="sim" data-do="use" title="Take this plan over to your own classes">Use in my classes…</button>
          <button type="button" class="btn btn-secondary" data-for="sim" data-do="done">Done</button>
          <button type="button" class="btn btn-primary" data-for="sim" data-do="run" title="Play this plan from the first day"><span aria-hidden="true">▶</span> Run it</button>
          <button type="button" class="btn btn-secondary" data-for="class" data-do="leave">Cancel</button>
          <button type="button" class="btn btn-secondary" data-for="class" data-do="try" title="Watch the whole plan in half a minute, with a pretend class. Nothing changes in yours."><span aria-hidden="true">▶</span> Try it</button>
          <button type="button" class="btn btn-primary" data-for="class" data-do="start"></button>
        </div>
      </div>`;
    document.body.appendChild(el);

    const find = selector => el.querySelector(selector);
    const rows = new Map();
    GARDEN_THEMES.forEach(theme => {
      const row = document.createElement('div');
      row.className = 'plan-theme';
      row.innerHTML = `
        <div class="plan-name"><label><input type="checkbox" data-theme="${theme.key}"><img alt="" draggable="false"><b>${theme.name}</b></label><button type="button" class="plan-when" data-dates="${theme.key}" aria-expanded="false"></button></div>
        <div class="plan-track"><div class="plan-bar" style="background-color: ${theme.color}"></div></div>
        <button type="button" class="plan-kinds-btn" data-kinds="${theme.key}" aria-expanded="false"></button>
        <div class="plan-dates" hidden><label>First day <input type="date" data-end="from"></label><label>Last day <input type="date" data-end="to"></label></div>
        <div class="plan-kinds" hidden></div>`;
      find('.plan-themes').appendChild(row);
      const track = row.querySelector('.plan-track');
      track.addEventListener('pointerdown', e => this.grabGardenBlock(e, theme.key));
      track.addEventListener('pointermove', e => {
        if (this.planDrag) this.dragGardenBlock(e);
        else track.dataset.hold = this.gardenBlockHold(theme.key, e.clientX);
      });
      track.addEventListener('pointerup', () => { if (this.planDrag) this.dropGardenBlock(false); });
      track.addEventListener('lostpointercapture', () => { if (this.planDrag) this.dropGardenBlock(true); });
      rows.set(theme.key, { theme, row, box: row.querySelector('input'), img: row.querySelector('img'), when: row.querySelector('.plan-when'), dates: row.querySelector('.plan-dates'), track: row.querySelector('.plan-track'),
        bar: row.querySelector('.plan-bar'), btn: row.querySelector('.plan-kinds-btn'), kinds: row.querySelector('.plan-kinds') });
    });
    // Under a theme's line: its kinds or its dates, one at a time. Opened again, it closes.
    const openPanel = (key, which) => rows.forEach(({ theme, kinds, btn, dates, when }) => {
      const isOpen = which === 'kinds' && theme.key === key && kinds.hidden;
      dates.hidden = !(which === 'dates' && theme.key === key && dates.hidden);
      when.setAttribute('aria-expanded', dates.hidden ? 'false' : 'true');
      if (isOpen && !kinds.firstChild) {
        kinds.innerHTML = theme.kinds().map(kind => `<button type="button" data-kind="${kind}"><img src="${this.getGardenFreeImage(kind)}" alt="" draggable="false"><span>${this.escapeHtml(this.getGardenPlantLabel(kind))}</span></button>`).join('');
      }
      kinds.hidden = !isOpen;
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    this.planWindow = { el, find, rows, openPanel, out: Object.fromEntries([...el.querySelectorAll('[data-out]')].map(e => [e.dataset.out, e])) };

    const leave = () => this.planFor ? this.leaveClassPlan() : this.closeGardenPlan();
    el.addEventListener('pointerdown', e => { if (e.target === el) leave(); });
    el.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const { times, weekday, size, choice: key, value, kinds, kind, dates, show, meets, together } = btn.dataset;
      const plan = this.planDraft;
      if (times) this.draftGardenPlan({ days: [...GARDEN_PLAN_DAYS[times]] });
      if (weekday) {
        const day = Number(weekday);
        const days = GARDEN_PLAN_WEEK.map(([d]) => d).filter(d => d === day ? !plan.days.includes(d) : plan.days.includes(d));
        if (days.length) this.draftGardenPlan({ days });         // a class has at least one day
      }
      if (size) this.draftGardenPlan({ size: Math.max(1, Math.min(GARDEN_PLAN.students, plan.size + Number(size))) });
      if (key) this.draftGardenPlan({ [key]: value });
      if (show) {
        this.showPlanClass(show);
        this.renderGardenPlan();
      }
      if (meets) this.togglePlanClassDay(btn.closest('.plan-class').dataset.id, Number(meets));
      if (together) this.draftGardenPlan({ together: together === 'yes' });
      if (kinds || dates) {
        openPanel(kinds || dates, kinds ? 'kinds' : 'dates');
        this.renderGardenPlan();
        rows.get(kinds || dates).row.scrollIntoView({ block: 'nearest' });
      }
      if (kind) {
        const theme = this.gardenThemeOf(kind);
        this.toggleGardenPlanKind(theme, kind, btn.getAttribute('aria-pressed') !== 'true');
      }
      const act = {
        addOff: () => this.addGardenDaysOff(), suggest: () => this.suggestGardenPlan(), done: () => this.closeGardenPlan(),
        run: () => this.closeGardenPlan({ run: true }), newClass: () => this.closeGardenPlan({ isNewClass: true }),
        all: () => this.draftGardenPlan({ themes: GARDEN_THEMES.map(theme => theme.key), without: [] }), none: () => this.draftGardenPlan({ themes: [] }),
        custom: () => this.toggleGardenPlanCustom(), use: () => this.useInClasses(),
        leave: () => this.leaveClassPlan(), try: () => this.tryClassPlan(), start: () => this.saveClassPlan(),
        allClasses: () => { this.planClasses().filter(c => this.planClassDays(c).length).forEach(c => this.planFor.ticked.add(c.id)); this.renderGardenPlan(); },
        onlyClass: () => { this.planFor.ticked = new Set([this.planFor.shown]); this.renderGardenPlan(); },
        planFew: () => { this.planFor.ticked = new Set(this.planFor.few); this.showPlanClass(this.planFor.few[0]); this.renderGardenPlan(); },
        planRest: () => this.planTheRest(), stop: () => this.askStopClassPlan()
      }[btn.dataset.do];
      if (act) act();
    });
    el.addEventListener('change', e => {
      if (e.target.dataset.class) this.togglePlanClass(e.target.dataset.class, e.target.checked);
      if (e.target.dataset.theme) this.toggleGardenPlanTheme(e.target.dataset.theme, e.target.checked);
      if (e.target.dataset.day) this.setGardenPlanDay(e.target.dataset.day, e.target.value);
      if (e.target.dataset.end) this.setGardenThemeDay([...rows.keys()].find(key => rows.get(key).dates.contains(e.target)), e.target.dataset.end, e.target.value);
    });
    const isPlanDay = input => Boolean(input.dataset && (input.dataset.day || input.dataset.end));
    el.addEventListener('focusin', e => {
      if (!isPlanDay(e.target)) return;
      this.planTypedIn = e.target;
      this.startTypingPlanDay();
    });
    // Left, it shows the day that came of it: a whole one, with a class on it
    el.addEventListener('focusout', e => {
      if (!isPlanDay(e.target)) return;
      this.planTypedIn = null;
      this.planTyping = null;
      if (this.planDraft) this.renderGardenPlan();
    });
    find('#gardenPlanRounds').addEventListener('input', e => this.draftGardenPlan({ rounds: Number(e.target.value) }));
    // Escape closes the window; Tab stays inside it
    document.addEventListener('keydown', e => {
      if (!this.planDraft || document.getElementById('askModal').classList.contains('active')) return;
      if (e.key === 'Escape') {
        e.stopPropagation();
        leave();
      }
      if (e.key !== 'Tab') return;
      const stops = [...el.querySelectorAll('button, input')].filter(stop => !stop.disabled && stop.offsetParent);
      const isOutside = !el.contains(document.activeElement);
      const isAtEnd = document.activeElement === (e.shiftKey ? stops[0] : stops[stops.length - 1]) || (e.shiftKey && document.activeElement === find('.plan-sheet'));
      if (!isOutside && !isAtEnd) return;
      e.preventDefault();
      stops[e.shiftKey ? stops.length - 1 : 0].focus();
    }, true);
    window.addEventListener('resize', () => { if (this.planDraft) this.renderGardenPlan(); });
  },

  // All of the window, for a plan it doesn't show yet
  fillGardenPlan() {
    this.fillGardenDaysOff();
    this.renderGardenPlan();
  },

  // The list of days off: a line for each, and the one being edited opened
  fillGardenDaysOff() {
    const box = this.planWindow.find('.plan-offs');
    const plan = this.planDraft;
    box.replaceChildren(...[...plan.daysOff].sort((a, b) => a.from.localeCompare(b.from)).map(off => {
      const isOpen = this.planEditing === off.id;
      const row = document.createElement('div');
      row.className = 'plan-off';
      row.innerHTML = `<label title="Off: these are school days"><input type="checkbox"><span></span></label><button type="button" class="plan-off-when" aria-expanded="${isOpen}" title="Change the days"></button><small></small>${isOpen
        ? `<div class="plan-off-edit"><input type="text" maxlength="40" aria-label="Name"><label>First day<input type="date"></label><label>Last day<input type="date"></label>${
          off.id.startsWith('own-') ? '<button type="button" class="btn btn-secondary btn-tiny">Remove</button>' : ''}</div>` : ''}`;
      const on = row.querySelector('input[type="checkbox"]');
      on.onchange = () => { off.on = on.checked; this.renderGardenPlan(); };
      row.querySelector('.plan-off-when').onclick = () => {
        this.planEditing = isOpen ? null : off.id;
        this.fillGardenDaysOff();
        this.renderGardenPlan();
        const again = [...box.children].find(r => r.dataset.id === off.id);
        again.querySelector('.plan-off-when').focus();
        again.scrollIntoView({ block: 'nearest' });
      };
      row.dataset.id = off.id;
      if (isOpen) {
        const [name, from, to] = row.querySelectorAll('.plan-off-edit input');
        [name.value, from.value, to.value] = [off.name, off.from, off.to];
        name.oninput = () => { off.name = name.value.trim() || 'Days off'; this.renderGardenPlan(); };
        // One day off stays one, and a break moved to later stays as long; else the last day stays. All from where they were before
        // the typing began.
        let before = { from: off.from, to: off.to };
        from.onfocus = to.onfocus = () => { before = { from: off.from, to: off.to }; };
        from.onchange = () => {
          if (!this.readPlanDay(from.value)) return;
          off.from = from.value;
          const length = Math.round((this.readPlanDay(before.to) - this.readPlanDay(before.from)) / 86400000);
          off.to = to.value = length && before.to >= off.from ? before.to : this.writePlanDay(this.planDayAfter(this.readPlanDay(off.from), length));
          this.renderGardenPlan();
        };
        to.onchange = () => {
          if (!this.readPlanDay(to.value)) return;
          off.to = to.value;
          off.from = from.value = before.from > off.to ? off.to : before.from;
          this.renderGardenPlan();
        };
        from.onblur = to.onblur = () => { [from.value, to.value] = [off.from, off.to]; };
        const remove = row.querySelector('.plan-off-edit button');
        if (remove) remove.onclick = () => {
          plan.daysOff = plan.daysOff.filter(other => other !== off);
          this.planEditing = null;
          this.fillGardenDaysOff();
          this.renderGardenPlan();
          this.planWindow.find('[data-do="addOff"]').focus();
        };
      }
      return row;
    }));
  },

  // Everything the choices change, in place, so the bars glide and nothing you are typing in is touched
  renderGardenPlan() {
    const { el, find, rows, out } = this.planWindow;
    const plan = this.planDraft;
    const year = this.planGarden(plan);
    const { problem } = year;
    const press = (btn, on) => { btn.classList.toggle('is-on', on); btn.setAttribute('aria-pressed', on ? 'true' : 'false'); };
    const classProblem = this.planFor ? this.renderPlanClasses(press) : '';

    el.querySelectorAll('[data-times]').forEach(btn => press(btn, Number(btn.dataset.times) === plan.days.length));
    el.querySelectorAll('[data-weekday]').forEach(btn => press(btn, plan.days.includes(Number(btn.dataset.weekday))));
    el.querySelectorAll('[data-choice]').forEach(btn => press(btn, plan[btn.dataset.choice] === btn.dataset.value));
    press(find('[data-do="custom"]'), plan.custom);
    find('.plan-chart').classList.toggle('is-custom', plan.custom);
    out.size.textContent = plan.size;
    // A date you are typing in is left alone
    // (planTypedIn: in between two of its parts Chrome says nothing is active)
    const show = (input, day) => { if (input !== document.activeElement && input !== this.planTypedIn && input.value !== day) input.value = day; };
    el.querySelectorAll('[data-day]').forEach(input => show(input, plan[input.dataset.day]));

    // Days off, each with what it costs
    const from = this.readPlanDay(plan.from);
    const to = this.readPlanDay(plan.to);
    const isInOrder = to > from && (to - from) / 86400000 <= GARDEN_PLAN.days;
    const byId = new Map(plan.daysOff.map(off => [off.id, off]));
    el.querySelectorAll('.plan-off').forEach(row => {
      const off = byId.get(row.dataset.id);
      const [a, b] = [this.readPlanDay(off.from), this.readPlanDay(off.to)];
      const cost = isInOrder ? this.classesOff(plan, off) : 0;
      row.querySelector('input[type="checkbox"]').checked = off.on;
      row.querySelector('label span').textContent = off.name;
      row.querySelector('.plan-off-when').textContent = this.planDaysText(a, b);
      row.querySelector('small').textContent = b < from || a > to ? 'not in it' : `${cost} ${this.planUnit(cost)}`;
      row.classList.toggle('is-off', !off.on || b < from || a > to);
      row.hidden = Boolean(this.planFor) && (b < from || a > to) && this.planEditing !== off.id;       // a break that is over
    });

    // The calendar: the months and the days off, behind every theme's time
    const end = this.planDayAfter(to, 1).getTime();
    const at = this.gardenPlanScale(plan);
    const months = [];
    if (isInOrder) for (let day = from; day <= to; day = new Date(day.getFullYear(), day.getMonth() + 1, 1)) months.push(day);
    const width = find('.plan-months').clientWidth;
    const style = width / Math.max(1, months.length) < 30 ? 'narrow' : 'short';
    find('.plan-months').innerHTML = months.map((day, i) => {
      const wide = (at(i + 1 < months.length ? months[i + 1].getTime() : end) - at(day.getTime())) / 100 * width;
      return `<span style="left: ${at(day.getTime()).toFixed(2)}%">${wide > (style === 'narrow' ? 9 : 24) ? day.toLocaleDateString(undefined, { month: style }) : ''}</span>`;
    }).join('');
    find('.plan-breaks').innerHTML = isInOrder ? plan.daysOff.filter(off => off.on).map(off => {
      const [a, b] = [at(this.readPlanDay(off.from).getTime()), at(this.planDayAfter(this.readPlanDay(off.to), 1).getTime())];
      return b > a ? `<span style="left: ${a.toFixed(2)}%; width: ${(b - a).toFixed(2)}%"></span>` : '';
    }).join('') : '';
    const today = this.gardenDay(Date.now());
    if (this.planFor && isInOrder && today >= from.getTime() && today < end) find('.plan-breaks').insertAdjacentHTML('beforeend', `<i style="left: ${at(today).toFixed(2)}%" title="Today"></i>`);

    rows.forEach(({ theme, row, box, img, when, dates, bar, btn, kinds }) => {
      const mine = this.gardenPlanKinds(plan, theme);
      const all = theme.kinds();
      const isOn = plan.themes.includes(theme.key) && mine.length > 0;
      const part = year.parts.find(p => p.theme === theme);
      box.checked = isOn;
      row.classList.toggle('is-out', !isOn);
      const src = this.getGardenFreeImage(this.gardenPlanFace(mine.length ? mine : all));
      if (img.getAttribute('src') !== src) img.src = src;
      btn.textContent = mine.length === all.length || !isOn ? `${all.length} kinds` : `${mine.length} of ${all.length}`;
      kinds.querySelectorAll('[data-kind]').forEach(b => press(b, isOn && mine.includes(b.dataset.kind)));
      bar.classList.toggle('is-gone', !part);
      if (!part || !plan.custom) dates.hidden = true;
      when.setAttribute('aria-expanded', dates.hidden ? 'false' : 'true');
      when.disabled = !plan.custom || !part;
      const past = !part && (plan.past || []).filter(p => p.theme === theme.key).pop();
      row.classList.toggle('is-past', Boolean(past));
      if (!part) {
        when.textContent = past ? `Grown ${this.planDaysText(this.readPlanDay(past.from), this.readPlanDay(past.to))}` : '';
        return;
      }
      const next = part.to < year.dates.length ? year.dates[part.to] : end;
      const [a, b] = [at(part.from ? year.dates[part.from] : from.getTime()), at(next)];
      bar.style.left = `${a.toFixed(2)}%`;
      bar.style.width = `${(b - a).toFixed(2)}%`;
      // a line where each new round begins
      const lines = year.rounds.filter(round => year.parts[round.part] === part && round.from > part.from).map(round => (at(year.dates[round.from]) - a) / (b - a) * 100);
      const count = part.to - part.from;
      const size = (b - a) / 100 * width;
      const words = size > 74 ? `${count} ${this.planUnit(count)}` : size > 20 ? count : '';
      bar.innerHTML = lines.map(x => `<i style="left: ${x.toFixed(2)}%"></i>`).join('') + (plan.custom ? `<em>${words}</em>` : '');
      bar.classList.toggle('is-tiny', size < 20);
      bar.classList.toggle('is-first', part.from === 0);
      bar.classList.toggle('is-last', part.to === year.dates.length);
      const days = this.planDaysText(new Date(year.dates[part.from]), new Date(year.dates[part.to - 1]));
      when.textContent = days;
      const [first, last] = dates.querySelectorAll('input');
      show(first, part.from === 0 ? plan.from : this.writePlanDay(new Date(year.dates[part.from])));
      show(last, part.to === year.dates.length ? plan.to : this.writePlanDay(new Date(year.dates[part.to - 1])));
      bar.title = `${theme.name}: ${days}, ${count} ${this.planUnit(count)}`;
    });

    // Turnover and what it does to the stages
    const slider = find('#gardenPlanRounds');
    slider.max = year.most;
    slider.value = year.each;
    slider.disabled = year.most === 1 || Boolean(problem);
    slider.style.setProperty('--done', `${year.most > 1 ? (year.each - 1) / (year.most - 1) * 100 : 0}%`);
    const lengths = year.rounds.map(round => round.to - round.from);
    const average = lengths.reduce((sum, n) => sum + n, 0) / Math.max(1, lengths.length);
    const kind = this.gardenPlanFace(year.parts.length ? year.parts[0].kinds : GARDEN_PLANTS);
    if (find('.plan-strip').dataset.kind !== kind) {
      find('.plan-strip').dataset.kind = kind;
      find('.plan-strip').innerHTML = [1, 2, 3, 4, 5, 6].map(stage => `<span data-stage="${stage}"><img src="${this.getGardenImage(kind, stage)}" alt="" draggable="false"><b>${stage}</b></span>`).join('');
    }
    el.querySelectorAll('[data-stage]').forEach(s => {
      const isSkipped = !year.stages.includes(Number(s.dataset.stage));
      s.classList.toggle('is-skipped', isSkipped && !year.isMixed);
      s.classList.toggle('is-partly', isSkipped && year.isMixed);
    });
    if (!problem) {
      const every = this.gardenPlanSpan(lengths);
      const counts = year.parts.map((part, i) => year.rounds.filter(round => round.part === i).length);
      const isEven = Math.min(...counts) === Math.max(...counts);
      out.each.textContent = `Each student grows ${this.gardenPlanSpan(counts)} of every theme${isEven ? '' : ', more of the longer ones'}.`;
      out.every.textContent = ` A new one every ${every === '1' ? this.planUnit(1) : `${every} ${this.planUnit(2)}`}, about ${this.gardenPlanWeeks(average / plan.days.length)}.${
        year.isCrowded && year.each === year.most ? ' More would not fit in the garden.' : ''}`;
      const skipped = [1, 2, 3, 4, 5, 6].filter(stage => !year.stages.includes(stage));
      const list = skipped.length > 1 ? `${skipped.slice(0, -1).join(', ')} and ${skipped[skipped.length - 1]}` : skipped[0];
      const named = `stage${skipped.length > 1 ? 's' : ''} ${list}`;
      out.stages.textContent = !skipped.length ? 'All six stages' : year.isMixed ? `The shortest skip ${named}` : `Skips ${named} to be ready in time`;
    }
    find('.plan-turnover').classList.toggle('is-idle', Boolean(problem));

    const grown = year.rounds.length;
    const about = this.planFor ? `${this.escapeHtml(this.getClassById(this.planFor.shown).name)}: ` : '';
    out.summary.innerHTML = problem || classProblem ? this.escapeHtml(classProblem || problem)
      : `${about}<strong>${year.dates.length} ${this.planUnit(year.dates.length)}</strong>, ${this.gardenPlanSpan(year.parts.map(p => p.to - p.from))} for ${year.parts.length === 1 ? 'the theme' : 'each theme'}. Each student grows ${grown}, the class <strong>${grown * plan.size}</strong>.`;
    out.summary.classList.toggle('is-problem', Boolean(problem || classProblem));
    find('[data-do="run"]').disabled = find('[data-do="use"]').disabled = find('[data-do="try"]').disabled = Boolean(problem);
  }
};
