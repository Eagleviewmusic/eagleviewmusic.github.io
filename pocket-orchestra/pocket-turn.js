// Pocket Orchestra: turning the instrument freely, and putting it back.
//
// The orchestra's 3D pages turn an instrument like a globe on its stand: round an upright axis, and over as far as the top
// and the bottom, where it stops. Here it turns like a thing held in the hands, any way and as far as you like:
//   a drag turns it the way the finger goes, always as the picture stands now;
//   taken hold of far out, near the frame's edge, it also swings round in the picture, following the finger;
//   two fingers can twist it (as well as bring it closer).
// Nothing in the orchestra's own files is changed: its viewers go on doing the pressing, the zooming and the drawing, and
// only their turning is taken over, in one of two ways:
//   the camera goes round the instrument (the winds, the brass, the harp: three.js's OrbitControls)
//   the instrument turns before the camera (the percussion, the piano, the recorder; and, a third viewer, the four strings)
//
//   const t = PocketTurn({ view, info, stage, lean, home, onMoved })
//     lean(dx, dy)   a step on the screen -> the same step in the picture before it was made to lean
//     home()         the viewer's own way to its first view, at once (only for the camera kind)
//     onMoved(bool)  it has left its first view, or is back in it
//   t.reset(ms)   back to the first view        t.facing()   how it is turned: [x, y, z, w]
(function () {
  'use strict';
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const clamp1 = x => Math.min(1, Math.max(-1, x));

  window.PocketTurn = function ({ view: v, info, stage, lean, home, onMoved }) {
    const k = v.controls || window.POCKET.controls || null, cam = v.camera || k.object, scene = v.scene || cam.parent;
    const Q = cam.quaternion.constructor, V = cam.position.constructor, M = cam.matrix.constructor, E = cam.rotation.constructor;
    const X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1);
    let free = false, moved = false, going = null;            // free: turned by hand, so no longer upright by itself; going: on its way back
    const say = on => { if (moved !== on) { moved = on; onMoved(on); } };

    // ---------- the fingers on the model ----------
    const fingers = new Map();
    let step = null, twist = null;
    stage.addEventListener('pointerdown', e => { fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); twist = null; twisted(); if (going) going.stop(); }, true);
    window.addEventListener('pointermove', e => {
      const f = fingers.get(e.pointerId); if (!f) return;
      step = { e, f, dx: e.clientX - f.x, dy: e.clientY - f.y };
      f.x = e.clientX; f.y = e.clientY;
    }, true);
    ['pointerup', 'pointercancel'].forEach(t => window.addEventListener(t, e => { fingers.delete(e.pointerId); twist = null; }, true));
    const inMove = () => !!step && window.event === step.e;    // (is a viewer handling a finger's move just now?)

    // A step of a finger, as a turn (right, down, in radians) and a roll (clockwise). In the middle of the picture it all
    // turns. Near the edge the part of it that goes round the middle rolls instead: whoever holds the end of a flute and
    // moves it up means the end to go up. A drag that began in the middle never rolls, so a plain turn stays plain.
    function split(ax, ay) {
      if (!inMove()) return [ax, ay, 0];
      const r = stage.getBoundingClientRect(), m = Math.min(r.width, r.height) / 2, cx = r.left + r.width / 2, cy = r.top + r.height / 2, f = step.f;
      const x = f.x - cx, y = f.y - cy, d = Math.hypot(x, y), far = q => smooth(0.7, 1, q / m);
      const w = Math.min(far(d), far(Math.hypot(f.x0 - cx, f.y0 - cy)));
      if (!w) return [ax, ay, 0];
      const tx = -y / d, ty = x / d, round = ax * tx + ay * ty;
      return [ax - w * round * tx, ay - w * round * ty, w * (step.dx * tx + step.dy * ty) / d];
    }
    // two fingers: how far they have twisted since the last step (not before they clearly mean to: a pinch is never quite straight)
    function twisted() {
      const p = [...fingers.values()]; if (p.length !== 2) return 0;
      const a = Math.atan2(p[1].y - p[0].y, p[1].x - p[0].x);
      if (!twist) { twist = { a, sum: 0, on: false }; return 0; }
      let d = a - twist.a; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI;
      twist.a = a; twist.sum += d;
      if (twist.on) return d;
      if (Math.abs(twist.sum) < 0.14) return 0;
      twist.on = true;
      return twist.sum - Math.sign(twist.sum) * 0.14;
    }

    // ---------- the shadow on the floor ----------
    // It belongs to an instrument that stands: as it is tipped over, its shadow goes. (up: the instrument's own upright, as the picture shows it)
    const up = new V(), flip = new Q();
    const upright = () => { if (!free) return 1; facing(flip); up.copy(Y).applyQuaternion(flip); return (1 - smooth(0.12, 0.42, Math.abs(up.x))) * smooth(-0.35, -0.05, up.y); };
    scene.traverse(o => {
      const m = o.isMesh && o.material; if (!m) return;
      const slot = m.uniforms && m.uniforms.k ? [m.uniforms.k, 'value'] : m.isShadowMaterial || (info.id === 'harp' && o.renderOrder === -1 && m.map) ? [m, 'opacity'] : null;
      if (!slot) return;
      const [at, name] = slot, own = o.onBeforeRender;
      let base = at[name], put = base;
      o.onBeforeRender = function (...a) { if (own) own.apply(this, a); if (at[name] !== put) base = at[name]; put = at[name] = base * upright(); };
    });

    const kind = k ? orbiting() : v.motion ? pivoting() : strung();
    const facing = kind.facing;

    // ==================== the camera goes round the instrument ====================
    // OrbitControls keeps the camera's `up` and measures round it. So before each of its steps, `up` is set to what is up in
    // the picture at that moment: then the camera always stands level with it, far from the ends where turning stops.
    function orbiting() {
      const left = k._rotateLeft.bind(k), over = k._rotateUp.bind(k), pan = k._pan.bind(k), update = k.update.bind(k), two = k._handleTouchMoveDollyPan.bind(k);
      const back = new V(), env = v.setCamera && scene.environmentRotation;
      const q0 = new Q(), q = new Q(), m0 = new M(), m = new M(), e = new E();
      let across = 0, rolled = 0;
      k.minPolarAngle = 0; k.maxPolarAngle = Math.PI;
      const loosen = () => { if (!free) { free = true; q0.copy(cam.quaternion); if (env) m0.makeRotationFromEuler(e.set(-env.x, -env.y, -env.z)); } };
      function by(ax, ay, roll) { loosen(); say(true); rolled += roll; const [x, y] = lean(ax, ay); left(x); over(y); }
      k._rotateLeft = a => { across = a; };
      k._rotateUp = a => { by(...split(across, a)); across = 0; };
      k._handleTouchMoveDollyPan = ev => { two(ev); const d = twisted(); if (d) by(0, 0, d); };
      k._pan = (x, y) => { say(true); pan(...lean(x, y)); };
      ['_dollyIn', '_dollyOut'].forEach(n => { const own = k[n].bind(k); k[n] = s => { say(true); own(s); }; });
      k.update = dt => {
        if (free) {
          cam.up.copy(Y).applyQuaternion(cam.quaternion);
          if (rolled) cam.up.applyAxisAngle(back.copy(Z).applyQuaternion(cam.quaternion), rolled);
          rolled = 0;
          k._quat.setFromUnitVectors(cam.up, Y); k._quatInverse.copy(k._quat).invert();
        }
        return update(dt);
      };
      // The studio round the winds is turned after the camera by their pages, but only round the upright axis. Turned
      // freely, it goes with the camera altogether: the lights stay where they are while the instrument turns under them.
      if (env) {
        const y = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(env), 'y');
        Object.defineProperty(env, 'y', { configurable: true, get() { return y.get.call(this); }, set(a) {
          if (!free) return y.set.call(this, a);
          m.makeRotationFromQuaternion(q.copy(cam.quaternion).invert().premultiply(q0)).premultiply(m0);
          e.setFromRotationMatrix(m, 'XYZ'); env.set(-e.x, -e.y, -e.z);
        } });
      }
      if (v.tracer && env) {                                  // (the trumpet's mirror has a studio of its own)
        const aim = v.tracer.aim, c = Math.cos(7 * Math.PI / 180), s = Math.sin(7 * Math.PI / 180);
        v.tracer.aim = (az, el) => {
          aim(az, el);
          if (!free) return;
          const a = m.makeRotationFromQuaternion(cam.quaternion).elements;
          v.tracer.uniforms.vtRot.value.set(a[0], a[1], a[2], c * a[4] + s * a[8], c * a[5] + s * a[9], c * a[6] + s * a[10], c * a[8] - s * a[4], c * a[9] - s * a[5], c * a[10] - s * a[6]);
        };
      }
      if (info.id === 'oboe') {                               // (and its plates a dark bar, which stands where the plates mirror it)
        const own = cam.getWorldDirection; let bar = null;
        cam.getWorldDirection = function (to) {
          if (!bar) bar = to;
          if (!free || to !== bar) return own.call(cam, to);
          to.copy(Z).applyQuaternion(q.copy(cam.quaternion).invert()); to.z *= -1;
          return to;
        };
      }
      const draw = () => k.dispatchEvent({ type: 'change' });
      function level() {
        free = false; rolled = across = 0; cam.up.copy(Y);
        k._quat.identity(); k._quatInverse.identity(); k._sphericalDelta.set(0, 0, 0); k._panOffset.set(0, 0, 0);
        if (env) { env.x = 0; env.z = 0; }
      }
      const pose = () => ({ q: cam.quaternion.clone(), at: k.target.clone(), dist: cam.position.distanceTo(k.target) });
      return {
        facing: to => to.copy(cam.quaternion).invert(),
        key: (x, y) => { by(x, y, 0); k.update(); draw(); },
        // where it is now, and a way to draw it part of the way home
        homeward() {
          const from = pose();
          loosen(); level(); home();
          const to = pose();
          const put = t => {
            free = true;
            cam.quaternion.slerpQuaternions(from.q, to.q, t); cam.up.copy(Y).applyQuaternion(cam.quaternion);
            k.target.lerpVectors(from.at, to.at, t);
            cam.position.copy(Z).applyQuaternion(cam.quaternion).multiplyScalar(from.dist * Math.pow(to.dist / from.dist, t)).add(k.target);
            draw();
          };
          return { put, done() { level(); home(); draw(); } };
        },
      };
    }

    // ==================== the instrument turns before the camera ====================
    // one turn on top of the last, in the picture's own directions
    function turner(group, draw) {
      const now = new Q(), d = new Q(), set = group.rotation.set.bind(group.rotation), axis = new V();
      group.rotation.set = (...a) => (free ? group.quaternion.copy(now) : set(...a));
      const loosen = () => { if (!free) { now.copy(group.quaternion); free = true; } say(true); };
      return {
        now, draw,
        by(ax, ay, roll) {
          loosen();
          const [x, y] = lean(ax, ay), a = Math.hypot(x, y);
          if (a) now.premultiply(d.setFromAxisAngle(axis.set(y / a, x / a, 0), a));
          if (roll) now.premultiply(d.setFromAxisAngle(Z, -roll));
          now.normalize(); draw();
        },
        // home: its own two angles there
        homeward(el, az, extra) {
          const from = (free ? now : group.quaternion).clone(), to = new Q().setFromAxisAngle(X, el).multiply(d.setFromAxisAngle(Y, az));
          return { put(t) { free = true; now.slerpQuaternions(from, to, t); if (extra) extra(t); draw(); }, done() { free = false; if (extra) extra(1); draw(); } };
        },
      };
    }
    function pivoting() {
      const group = v.model.group.parent, t = turner(group, () => v.kick()), PX = 0.011, set = v.motion.set.bind(v.motion), update = v.model.update;
      v.motion.set = (key, value) => {
        if (key === 'view.zoom') { say(true); const d = inMove() ? twisted() : 0; if (d) t.by(0, 0, d); }
        else if (inMove() && key === 'view.az') return;
        else if (inMove() && key === 'view.el') return t.by(...split(step.dx * PX, step.dy * PX));
        return set(key, value);
      };
      // (some models look at how far over they are turned: the piano's and the xylophone's floor)
      v.model.update = function (now, state) {
        if (!free) return update.call(this, now, state);
        up.copy(Y).applyQuaternion(t.now);
        return update.call(this, now, Object.assign({}, state, { el: Math.asin(clamp1(up.z)) }));
      };
      return {
        facing: to => to.copy(group.quaternion), key: (x, y) => t.by(x, y, 0),
        homeward(ms) {
          if (info.kind === 'strokes') v.idle();              // (sticks and plates too: after a crash the two cymbals stay held open)
          const at = (v.model.views.find(a => a[0] === v.home) || v.model.views[0])[2];
          v.setView(v.home, Math.max(1, ms));
          return t.homeward(at[1], at[0]);
        },
      };
    }
    function strung() {
      const group = v.body.parent, t = turner(group, () => v.renderNow()), PX = 0.009, kept = { yaw: v.view.yaw, pitch: v.view.pitch, zoom: v.view.zoom };
      const own = (name, set) => Object.defineProperty(v.view, name, { configurable: true, enumerable: true, get: () => kept[name], set });
      own('yaw', a => { if (!inMove()) kept.yaw = a; });
      own('pitch', a => { if (inMove()) t.by(...split(step.dx * PX, step.dy * PX)); else kept.pitch = a; });
      own('zoom', a => { const d = inMove() ? twisted() : 0; if (d) t.by(0, 0, d); if (a !== kept.zoom && !going) say(true); kept.zoom = a; });
      return {
        facing: to => to.copy(group.quaternion), key: (x, y) => t.by(x, y, 0),
        homeward() {
          const zoom = kept.zoom, focus = v.view.focus.clone();
          v.setView(v.home, true);
          const z1 = kept.zoom, f1 = v.view.focus.clone();
          return t.homeward(kept.pitch, kept.yaw, a => { kept.zoom = zoom * Math.pow(z1 / zoom, a); v.view.focus.lerpVectors(focus, f1, a); });
        },
      };
    }

    // ---------- back to the first view ----------
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function reset(ms) {
      if (ms == null) ms = 650;
      if (calm) ms = 0;
      if (going) going.stop();
      const g = going = { stop() { cancelAnimationFrame(g.raf); clearTimeout(g.timer); going = null; } };
      const way = kind.homeward(ms), t0 = performance.now();
      const end = () => { g.stop(); way.done(); say(false); };
      if (!ms) return end();
      (function next() {
        cancelAnimationFrame(g.raf); clearTimeout(g.timer);
        const t = (performance.now() - t0) / ms;
        if (t >= 1) return end();
        way.put(smooth(0, 1, t));
        g.raf = requestAnimationFrame(next); g.timer = setTimeout(next, 180);       // (a page that is not in front gets no frames)
      })();
    }
    // the arrow keys, once the model has been clicked (or reached with Tab); Home puts it back
    const face = stage.querySelector('canvas');
    if (face && face.tabIndex < 0) face.tabIndex = 0;
    if (face && !face.hasAttribute('aria-label')) { face.setAttribute('role', 'img'); face.setAttribute('aria-label', info.name + ' in 3D. Arrow keys turn it, Home puts it back.'); }
    stage.addEventListener('keydown', e => {
      const a = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (/^Page/.test(e.key)) say(true);
      if (!a && e.key !== 'Home') return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (going) going.stop();
      if (a) kind.key(a[0] * 0.17, a[1] * 0.17); else reset();
    }, true);
    // a double-click too, where it is not two strokes of a drum
    if (info.kind === 'notes') stage.addEventListener('dblclick', e => { e.preventDefault(); e.stopImmediatePropagation(); reset(); }, true);
    v.resetView = () => reset();
    return { reset, facing: () => facing(new Q()).toArray(), get free() { return free; } };
  };
})();
