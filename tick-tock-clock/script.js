/* Tick Tock Clock — a clock kids can set by turning its hands.
 *
 * Time lives in one number, T: seconds since midnight (it may wander past
 * 0 or 86400 while a hand is being turned; everything reads it through mod).
 * Every hand is drawn from T, so turning one hand moves the others with it,
 * like real clock gears.
 *
 * The red second hand is the "time machine": when a hand is turned it stops
 * showing T and spins on its own — fast for the big hand, super fast for the
 * little hand, clockwise when time goes forward and backwards when it goes
 * back. When the turning stops it slows down and lands on the right second.
 */
(() => {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const C = 500;                       // centre of the 1000 x 1000 drawing
  const DAY = 86400, HALF_DAY = 43200, HOUR = 3600;
  const R = {
    hub: 128, hourNum: 325, minLabel: 451,
    tickOut: 420, tickIn: 404, tickInBig: 388,
    hourTip: 274, minTip: 414,
  };

  const $ = (id) => document.getElementById(id);
  const svg = $('clock');
  const hands = { hour: $('hourHand'), minute: $('minuteHand') };
  const secondHand = $('secondHand');
  const ghostLayer = $('ghosts');
  const hubGlow = $('hubGlow');
  const dH = $('dH'), dC = $('dC'), dM = $('dM'), ampmEl = $('ampm');
  const runBtn = $('run'), nowBtn = $('now'), travelEl = $('travel');

  const mod = (a, n) => ((a % n) + n) % n;
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const wrap180 = (d) => mod(d + 180, 360) - 180;
  const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3);
  const easeInOutCubic = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const backOut = (p, c1) => { const q = p - 1; return 1 + (c1 + 1) * q * q * q + c1 * q * q; };

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }
  function polar(r, deg) {
    const a = deg * Math.PI / 180;
    return [C + r * Math.sin(a), C - r * Math.cos(a)];
  }

  /* ---------- draw the dial ---------- */
  const tickLayer = $('ticks');
  for (let i = 0; i < 60; i++) {
    const big = i % 5 === 0;
    const [x1, y1] = polar(R.tickOut, i * 6);
    const [x2, y2] = polar(big ? R.tickInBig : R.tickIn, i * 6);
    el('line', { x1, y1, x2, y2, class: big ? 'tick big' : 'tick' }, tickLayer);
  }
  const minLayer = $('minuteLabels');
  for (let i = 0; i < 12; i++) {
    const [x, y] = polar(R.minLabel, i * 30);
    el('text', { x, y, dy: '.35em', class: 'min-label' }, minLayer).textContent = String(i * 5).padStart(2, '0');
  }
  const hourLayer = $('hourNumbers');
  for (let h = 1; h <= 12; h++) {
    const [x, y] = polar(R.hourNum, h * 30);
    el('text', { x, y, dy: '.35em', class: 'hour-num' }, hourLayer).textContent = h;
  }

  // Ghost copies of the second hand: the blur trail when it spins.
  const GHOSTS = 9;
  const ghosts = [];
  for (let i = 0; i < GHOSTS; i++) {
    const g = secondHand.cloneNode(true);
    g.removeAttribute('id');
    g.setAttribute('class', 'ghost');
    g.style.display = 'none';
    ghostLayer.appendChild(g);
    ghosts.push(g);
  }

  /* ---------- state ---------- */
  function nowSeconds() {
    const d = new Date();
    return d.getHours() * HOUR + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
  }

  let T = nowSeconds();
  let running = true;
  let tween = null;            // { from, to, start, dur, ease, snap, spin }
  const drags = new Map();     // pointerId -> { hand, last, lastTime, turned, moved }

  // The second hand: 'true' = shows the time, 'spin' = time travel, 'settle' = landing.
  const sec = { mode: 'true', angle: 0, v: 0, drive: 0, type: 'minute', lastDrive: 0, settle: null };

  const anyMoved = () => { for (const d of drags.values()) if (d.moved) return true; return false; };
  // While a hand is being set the time will snap to a whole minute, so the
  // seconds read 0 until the clock runs on.
  const snapping = () => anyMoved() || !!(tween && tween.snap);

  // The ticking second hand: it jumps at the end of each second, with a tiny bounce.
  function tickAngle(t) {
    const s = mod(t, 60);
    const i = Math.floor(s);
    const p = clamp((s - i - 0.84) / 0.16, 0, 1);
    return (i + backOut(p, 1.4)) * 6;
  }
  const secTarget = (t) => (snapping() ? 0 : tickAngle(t));

  /* ---------- time travel (the spinning second hand) ---------- */
  // type 'minute' = fast, 'hour' = super fast. dT = clock seconds moved, dt = real seconds it took.
  function drive(type, dT, dt, now) {
    if (!dT) return;
    const rate = Math.abs(dT) / Math.max(dt, 1 / 120);
    const revs = type === 'hour'
      ? clamp(4.5 + rate / 12000, 4.5, 8.5)
      : clamp(1.3 + rate / 1500, 1.3, 3.2);
    sec.drive = Math.sign(dT) * revs * 360;
    sec.type = type;
    sec.lastDrive = now;
    if (sec.mode !== 'spin') { sec.mode = 'spin'; sec.settle = null; }
  }

  function startSettle(now) {
    const dir = Math.sign(sec.v) || 1;
    const speed = Math.max(Math.abs(sec.v), 300);
    const futureT = (tween ? tween.to : T) + (running && !drags.size ? 0.8 : 0);
    let D = mod(dir * (secTarget(futureT) - sec.angle), 360);
    if (2 * D / speed < 0.3) D += 360;           // too close to stop nicely: one more lap
    sec.settle = { a0: sec.angle, D, dir, start: now, dur: clamp(2 * D / speed, 0.3, 2) * 1000 };
    sec.mode = 'settle';
  }

  function updateSecond(now, dt) {
    const target = secTarget(T);
    if (sec.mode === 'spin') {
      if (now - sec.lastDrive > 90) sec.drive = 0;
      const speedingUp = sec.drive !== 0 &&
        (Math.abs(sec.drive) > Math.abs(sec.v) || Math.sign(sec.drive) !== Math.sign(sec.v));
      const k = speedingUp ? 9 : 2.2;
      sec.v += (sec.drive - sec.v) * (1 - Math.exp(-k * dt));
      sec.angle += sec.v * dt;
      if (sec.drive === 0 && Math.abs(sec.v) < 760) startSettle(now);
    } else if (sec.mode === 'settle') {
      const s = sec.settle;
      const p = clamp((now - s.start) / s.dur, 0, 1);
      const e = 1 - (1 - p) * (1 - p);           // slows down evenly, like friction
      const end = s.a0 + s.dir * s.D;
      const fix = wrap180(target - end);         // in case the true second moved meanwhile
      const prev = sec.angle;
      sec.angle = s.a0 + s.dir * s.D * e + fix * e;
      sec.v = dt > 0 ? (sec.angle - prev) / dt : 0;
      if (p >= 1) { sec.mode = 'true'; sec.settle = null; sec.v = 0; sec.angle = target; }
    } else {
      sec.angle = target;
      sec.v = 0;
    }
  }

  /* ---------- drawing ---------- */
  const rotCache = new WeakMap();
  function setRot(node, deg) {
    const v = deg.toFixed(2);
    if (rotCache.get(node) === v) return;
    rotCache.set(node, v);
    node.setAttribute('transform', `rotate(${v} ${C} ${C})`);
  }

  let lastDigital = '';
  let lastColonDim = null;
  let travelText = '';
  let traveling = false;

  function render() {
    setRot(hands.minute, mod(T, HOUR) / 10);
    setRot(hands.hour, mod(T, HALF_DAY) / 120);
    setRot(secondHand, sec.angle);

    // blur trail + red glow round the middle while it spins
    const speed = Math.abs(sec.v);
    const dir = Math.sign(sec.v) || 1;
    const span = clamp((speed - 400) * 0.045, 0, 150);
    for (let i = 0; i < GHOSTS; i++) {
      const g = ghosts[i];
      if (span <= 0) { if (g.style.display !== 'none') g.style.display = 'none'; continue; }
      g.style.display = '';
      setRot(g, sec.angle - dir * span * (i + 1) / GHOSTS);
      g.style.opacity = (0.4 * (1 - (i + 1) / (GHOSTS + 1))).toFixed(3);
    }
    hubGlow.style.opacity = clamp((speed - 400) / 2200, 0, 1).toFixed(3);

    // the digital clock in the middle
    const t = mod(T, DAY);
    const totalMin = mod(snapping() ? Math.round(t / 60) : Math.floor(t / 60), 1440);
    const h24 = Math.floor(totalMin / 60), m = totalMin % 60;
    const h12 = h24 % 12 || 12;
    const mm = String(m).padStart(2, '0');
    const ap = h24 < 12 ? 'AM' : 'PM';
    const key = `${h12}:${mm} ${ap}`;
    if (key !== lastDigital) {
      lastDigital = key;
      dH.textContent = h12;
      dM.textContent = mm;
      ampmEl.textContent = ap;
      hands.hour.setAttribute('aria-valuenow', h12);
      hands.minute.setAttribute('aria-valuenow', m);
      hands.hour.setAttribute('aria-valuetext', key);
      hands.minute.setAttribute('aria-valuetext', key);
    }
    const colonDim = running && !drags.size && !tween && mod(T, 1) >= 0.5;
    if (colonDim !== lastColonDim) { lastColonDim = colonDim; dC.classList.toggle('dim', colonDim); }

    // "Forward in time" / "Back in time" under the clock
    const on = sec.mode === 'spin' && speed > (traveling ? 300 : 450);
    if (on) {
      const fwd = sec.v > 0, sup = sec.type === 'hour';
      const text = fwd
        ? (sup ? 'Super fast forward in time! »»' : 'Forward in time »')
        : (sup ? '«« Super fast back in time!' : '« Back in time');
      if (text !== travelText) { travelText = text; travelEl.textContent = text; }
    }
    if (on !== traveling) { traveling = on; document.body.classList.toggle('traveling', on); }
  }

  /* ---------- the loop ---------- */
  let last = performance.now();
  function frame(now) {
    const dtReal = Math.max(0, (now - last) / 1000);
    const dt = Math.min(dtReal, 0.1);
    last = now;

    if (running && !drags.size) {
      if (tween) { tween.from += dtReal; tween.to += dtReal; } else T += dtReal;
    }
    if (tween) {
      const p = clamp((now - tween.start) / tween.dur, 0, 1);
      const next = p >= 1 ? tween.to : tween.from + (tween.to - tween.from) * tween.ease(p);
      if (tween.spin) drive(tween.spin, next - T, dt, now);
      T = next;
      if (p >= 1) tween = null;
    }
    if (!tween && !drags.size) T = mod(T, DAY);

    updateSecond(now, dt);
    render();
    requestAnimationFrame(frame);
  }

  /* ---------- turning the hands ---------- */
  function toSvg(e) {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }
  const angleOf = (p) => mod(Math.atan2(p.x - C, -(p.y - C)) * 180 / Math.PI, 360);

  // distance from point p to a hand pointing at `deg`, `len` long
  function distToHand(p, deg, len) {
    const a = deg * Math.PI / 180;
    const ux = Math.sin(a), uy = -Math.cos(a);
    const px = p.x - C, py = p.y - C;
    const along = px * ux + py * uy;
    const across = Math.abs(px * uy - py * ux);
    if (along < 0) return Math.hypot(px, py) + 40;
    if (along > len) return Math.hypot(along - len, across);
    return across;
  }

  function pickHand(p) {
    const r = Math.hypot(p.x - C, p.y - C);
    if (r < 70 || r > 500) return null;
    const mA = mod(T, HOUR) / 10, hA = mod(T, HALF_DAY) / 120;
    const dm = distToHand(p, mA, R.minTip), dh = distToHand(p, hA, R.hourTip);
    const hitM = dm < 46, hitH = dh < 54;
    if (hitM && hitH) {
      // hands on top of each other: the inside belongs to the little hand, the outside to the big one
      if (Math.abs(wrap180(mA - hA)) < 14) return r <= R.hourTip + 8 ? 'hour' : 'minute';
      return dh < dm ? 'hour' : 'minute';
    }
    if (hitH) return 'hour';
    if (hitM) return 'minute';
    const best = Math.min(dm, dh);              // be kind to small fingers
    if (best < 90) return dm <= dh ? 'minute' : 'hour';
    return null;
  }

  const handBusy = (hand) => { for (const d of drags.values()) if (d.hand === hand) return true; return false; };

  function setHover(hand) {
    hands.hour.classList.toggle('is-hover', hand === 'hour');
    hands.minute.classList.toggle('is-hover', hand === 'minute');
    svg.classList.toggle('can-grab', !!hand);
  }

  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button > 0) return;
    const p = toSvg(e);
    const hand = pickHand(p);
    if (!hand || handBusy(hand)) return;
    e.preventDefault();
    try { svg.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    if (tween) tween = null;                     // grabbing a hand stops any travel in progress
    drags.set(e.pointerId, { hand, last: angleOf(p), lastTime: performance.now(), turned: 0, moved: false });
    hands[hand].classList.add('is-active');
    svg.classList.add('grabbing');
    setHover(null);
  });

  svg.addEventListener('pointermove', (e) => {
    const d = drags.get(e.pointerId);
    const p = toSvg(e);
    if (!d) {
      if (e.pointerType === 'mouse' && !drags.size) setHover(pickHand(p));
      return;
    }
    if (Math.hypot(p.x - C, p.y - C) < 30) return;   // too close to the middle to tell the angle
    const a = angleOf(p);
    const da = wrap180(a - d.last);
    if (Math.abs(da) < 0.01) return;
    const now = performance.now();
    const dT = da / 360 * (d.hand === 'minute' ? HOUR : HALF_DAY);
    T += dT;
    d.last = a;
    d.turned += Math.abs(da);
    if (d.turned > 1.5) d.moved = true;
    drive(d.hand, dT, (now - d.lastTime) / 1000, now);
    d.lastTime = now;
  });

  function endDrag(e) {
    const d = drags.get(e.pointerId);
    if (!d) return;
    drags.delete(e.pointerId);
    hands[d.hand].classList.remove('is-active');
    if (!drags.size) svg.classList.remove('grabbing');
    if (d.moved && !drags.size) {
      // let go: settle onto the nearest whole minute
      const to = Math.round(T / 60) * 60;
      if (to !== T) tween = { from: T, to, start: performance.now(), dur: 220, ease: easeOutCubic, snap: true, spin: null };
    }
  }
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);
  svg.addEventListener('lostpointercapture', endDrag);
  svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !drags.size) setHover(null); });
  svg.addEventListener('contextmenu', (e) => e.preventDefault());

  /* ---------- keyboard: arrows turn the focused hand ---------- */
  function step(hand, deltaSec) {
    const base = tween ? tween.to : T;
    tween = {
      from: T, to: Math.round(base / 60) * 60 + deltaSec, start: performance.now(),
      dur: hand === 'hour' ? 520 : 340, ease: easeInOutCubic, snap: true, spin: hand,
    };
  }
  for (const hand of ['hour', 'minute']) {
    hands[hand].addEventListener('keydown', (e) => {
      const up = e.key === 'ArrowUp' || e.key === 'ArrowRight' || e.key === 'PageUp';
      const down = e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'PageDown';
      if (!up && !down) return;
      e.preventDefault();
      const big = e.shiftKey || e.key === 'PageUp' || e.key === 'PageDown';
      const unit = hand === 'hour' ? HOUR : (big ? 5 * 60 : 60);
      step(hand, up ? unit : -unit);
    });
  }

  /* ---------- buttons ---------- */
  function setRunning(on) {
    running = on;
    runBtn.setAttribute('aria-pressed', String(on));
    runBtn.classList.toggle('is-stopped', !on);
    runBtn.querySelector('.label').textContent = on ? 'Stop' : 'Start';
    if (!on && !tween && !drags.size) {
      // stop on a whole second so the second hand rests on a mark
      const f = mod(T, 1);
      T = f >= 0.84 ? Math.ceil(T) : Math.floor(T);
    }
  }
  runBtn.addEventListener('click', () => setRunning(!running));

  nowBtn.addEventListener('click', () => {
    const cur = mod(T, DAY);
    const delta = wrap180((nowSeconds() - cur) / DAY * 360) / 360 * DAY;   // the shorter way round
    T = cur;
    if (Math.abs(delta) < 1) return;
    tween = {
      from: cur, to: cur + delta, start: performance.now(),
      dur: 700 + Math.min(Math.abs(delta) / HOUR, 6) * 220,
      ease: easeInOutCubic, snap: false,
      spin: Math.abs(delta) >= HOUR ? 'hour' : (Math.abs(delta) >= 60 ? 'minute' : null),
    };
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.code === 'Space') && (e.target === document.body || e.target === document.documentElement)) {
      e.preventDefault();
      setRunning(!running);
    }
  });

  sec.angle = secTarget(T);
  render();
  requestAnimationFrame(frame);
})();
