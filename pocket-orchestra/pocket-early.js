// Pocket Orchestra, before the instrument's own page starts.
// 1. The page keeps its settings in localStorage. Here it is given a stand-in that lives only as long as the page, filled
//    with what Pocket Orchestra wants (the 3D picture), so nothing the Virtual Orchestra has saved is read or changed,
//    and a browser that blocks storage inside another site's page (Google Sites) makes no trouble.
// 2. The page's own computer keys (rhythms, examples, octaves …) are kept from it: pocket.js has one small set for all.
(function () {
  'use strict';
  const P = window.POCKET;
  const seat = P.seat, kept = new Map();
  kept.set('virtual-' + seat + '-settings', JSON.stringify(Object.assign({ version: 1, picture: '3d', view: 'chromatic' }, P.store || {})));
  let real = null;
  try { real = window.localStorage; } catch (e) { /* blocked */ }
  const stand = {
    // (the visit counter's own switch is the one thing read from the real place)
    getItem: k => { k = String(k); if (k === 'skipgc') { try { return real ? real.getItem(k) : null; } catch (e) { return null; } } return kept.has(k) ? kept.get(k) : null; },
    setItem: (k, v) => { kept.set(String(k), String(v)); },
    removeItem: k => { kept.delete(String(k)); },
    clear: () => kept.clear(),
    key: i => [...kept.keys()][i] ?? null,
    get length() { return kept.size; },
  };
  try { Object.defineProperty(window, 'localStorage', { configurable: true, get: () => stand }); } catch (e) { /* the page copes by itself */ }

  // (the arrows, Home and Page Up / Down still turn a model that has been clicked)
  const TURN = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'PageUp', 'PageDown', '+', '-', '=']);
  const keep = type => window.addEventListener(type, e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const inModel = e.target && e.target.closest && e.target.closest('.pk-stage');
    if (inModel && TURN.has(e.key)) return;
    e.stopImmediatePropagation();
    if (P.onKey) P.onKey(e, type === 'keydown');
  }, true);
  keep('keydown'); keep('keyup');

  // 3. The harp's 3D page keeps its camera to itself, and pocket-turn.js needs it. So its OrbitControls is caught as it is
  //    made: the first object that is given a `minPolarAngle`. (Gone again the moment it has been used.)
  if (seat === 'harp') Object.defineProperty(Object.prototype, 'minPolarAngle', { configurable: true, get: () => undefined, set(a) {
    delete Object.prototype.minPolarAngle; this.minPolarAngle = a; P.controls = this;
  } });
  document.documentElement.classList.add('pocket');
})();
