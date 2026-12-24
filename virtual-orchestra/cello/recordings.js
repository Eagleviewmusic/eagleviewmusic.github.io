// Made by virtual-orchestra/_tools/pack-recordings.mjs: change it there, not here.
// The recorded cello (the Virtual Keyboard's "Cellos") is loaded from the keyboard's folder. Where it cannot be (this page
// opened straight from the Finder, or a site whose keyboard does not have it), the same recordings come from
// recordings-notes.js, beside this file. Plucked, its notes always come from pluck-notes.js. There is no made-up stand-in:
// until the recordings are in, the page is silent and says so.
(function () {
  'use strict';
  const ID = 'cellos', NAME = 'cello', ENTRY = {"id":"cellos","name":"Cellos","about":"Cello section, sustained with vibrato","source":"VSCO-2-CE: Strings/Cello Section/susvib","loop":true,"level":0.18654,"zones":[{"m":36,"f":"C2.mp3","t10":0.041,"dur":5.27,"c":1,"ls":3.55397,"le":5.23959},{"m":40,"f":"E2.mp3","t10":0.01914,"dur":5.347,"c":7,"ls":1.89857,"le":5.31719},{"m":43,"f":"G2.mp3","t10":0.02472,"dur":3.32,"c":-5,"ls":1.19168,"le":3.29},{"m":47,"f":"B2.mp3","t10":0.01692,"dur":4.843,"c":1,"ls":2.05664,"le":4.81252},{"m":50,"f":"D3.mp3","t10":0.00755,"dur":2.164,"c":-5,"ls":1.27533,"le":2.13361},{"m":53,"f":"F3.mp3","t10":0.00578,"dur":5.99,"c":2,"ls":2.85975,"le":5.96},{"m":57,"f":"A3.mp3","t10":0.03154,"dur":4.546,"c":-1,"ls":2.41621,"le":4.51571},{"m":60,"f":"C4.mp3","t10":0.00596,"dur":5.161,"c":0,"ls":3.91751,"le":5.13061},{"m":64,"f":"E4.mp3","t10":0.00302,"dur":2.95,"c":-35,"ls":1.42676,"le":2.92007},{"m":67,"f":"G4.mp3","t10":0.00231,"dur":5.52,"c":2,"ls":2.82828,"le":5.49036},{"m":71,"f":"B4.mp3","t10":0.00671,"dur":5.3,"c":-3,"ls":1.11068,"le":5.27},{"m":74,"f":"D5.mp3","t10":0.00816,"dur":5.21,"c":-1,"ls":2.0093,"le":5.18},{"m":77,"f":"F5.mp3","t10":0.00776,"dur":5.72,"c":3,"ls":2.66018,"le":5.6905}],"bytes":865642};
  const PLUCKED = {"id":"cellos-pizz","name":"Cellos, plucked","about":"plucked, louder layer","source":"VSCO-2-CE: Strings/Cello Section/pizzT","loop":false,"level":0.14313,"zones":[{"m":36,"f":"C2.mp3","t10":0.00773,"dur":3.5,"c":9},{"m":40,"f":"E2.mp3","t10":0.0122,"dur":2.74,"c":-23},{"m":43,"f":"G2.mp3","t10":0.01084,"dur":2.88,"c":0},{"m":47,"f":"B2.mp3","t10":0.00737,"dur":2.439,"c":-5},{"m":50,"f":"D3.mp3","t10":0.00941,"dur":2.537,"c":-7},{"m":53,"f":"F3.mp3","t10":0.01211,"dur":1.811,"c":19},{"m":57,"f":"A3.mp3","t10":0.00565,"dur":2.349,"c":-1},{"m":60,"f":"C4.mp3","t10":0.00796,"dur":1.757,"c":6},{"m":64,"f":"E4.mp3","t10":0.00497,"dur":1.35,"c":1},{"m":67,"f":"G4.mp3","t10":0.00624,"dur":1.517,"c":4},{"m":71,"f":"B4.mp3","t10":0.00662,"dur":0.669,"c":3},{"m":74,"f":"D5.mp3","t10":0.00617,"dur":0.879,"c":25},{"m":77,"f":"F5.mp3","t10":0.00467,"dur":0.784,"c":19}],"bytes":360226};
  const known = window.VK_SAMPLE_MANIFEST, list = known || (window.VK_SAMPLE_MANIFEST = { instruments: {} });
  // is the keyboard's folder worth asking? Not from the Finder, nor if its own list lacks the instrument (the harp's page has no list: ask)
  const there = location.protocol !== 'file:' && (!known || !!known.instruments[ID]);
  if (!list.instruments[ID]) list.instruments[ID] = ENTRY;
  list.instruments[PLUCKED.id] = PLUCKED;

  const asked = {};
  const beside = file => asked[file] || (asked[file] = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = file; s.onload = () => ok(window.ORCHESTRA_NOTES[file]); s.onerror = () => no(new Error(file + ' did not load'));
    document.head.appendChild(s);
  }));
  // whoever asks for one of this instrument's recordings gets it; every other request goes on as before
  const real = window.fetch.bind(window), mine = /[/]samples[/]([^/]+)[/]([^/?]+)[.]mp3$/;
  window.fetch = async function (what, how) {
    const m = typeof what === 'string' && mine.exec(what), plucked = !!m && m[1] === PLUCKED.id;
    if (!m || (m[1] !== ID && !plucked)) return real(what, how);
    if (there && !plucked) { try { const r = await real(what, how); if (r.ok) return r; } catch (e) { /* the copy beside this page, then */ } }
    const all = await beside(plucked ? 'pluck-notes.js' : 'recordings-notes.js');
    return new Response(Uint8Array.from(atob(all[m[2]]), c => c.charCodeAt(0)));
  };

  // a note asked for before its recordings are in
  let pill = null, timer = 0;
  window.OrchestraRecordings = {
    waiting(failed) {
      if (!pill) {
        pill = document.createElement('div');
        pill.setAttribute('role', 'status');
        pill.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9997;padding:9px 16px;border-radius:9999px;background:rgba(30,41,59,.92);color:#fff;font:600 14px/1.2 system-ui,-apple-system,sans-serif;pointer-events:none;transition:opacity .25s';
        document.body.appendChild(pill);
      }
      pill.textContent = failed ? 'The recorded ' + NAME + ' did not load: open the page again' : 'Loading the ' + NAME + '…';
      pill.style.opacity = '1';
      clearTimeout(timer); timer = setTimeout(() => { pill.style.opacity = '0'; }, failed ? 4000 : 1400);
    },
  };
})();
