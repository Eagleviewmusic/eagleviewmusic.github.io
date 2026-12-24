// Made by virtual-orchestra/_tools/pack-recordings.mjs: change it there, not here.
// The recorded bass (the Virtual Keyboard's "Double Bass") is loaded from the keyboard's folder. Where it cannot be (this page
// opened straight from the Finder, or a site whose keyboard does not have it), the same recordings come from
// recordings-notes.js, beside this file. Plucked, its notes always come from pluck-notes.js. There is no made-up stand-in:
// until the recordings are in, the page is silent and says so.
(function () {
  'use strict';
  const ID = 'double-bass', NAME = 'bass', ENTRY = {"id":"double-bass","name":"Double Bass","about":"Solo double bass, sustained with vibrato","source":"VSCO-2-CE: Strings/Solo Contrabass/SusVib","loop":true,"level":0.21136,"zones":[{"m":30,"f":"Fs1.mp3","t10":0.00585,"dur":4.871,"c":-2,"ls":3.09045,"le":4.8415},{"m":31,"f":"G1.mp3","t10":0.00506,"dur":4.287,"c":1,"ls":2.20998,"le":4.25669},{"m":34,"f":"As1.mp3","t10":0.01639,"dur":3.045,"c":-1,"ls":0.93846,"le":3.01451},{"m":36,"f":"C2.mp3","t10":0.00426,"dur":4.354,"c":0,"ls":2.90138,"le":4.3237},{"m":38,"f":"D2.mp3","t10":0.01227,"dur":5.99,"c":-1,"ls":0.69059,"le":5.96},{"m":40,"f":"E2.mp3","t10":0.00714,"dur":2.193,"c":-2,"ls":0.65891,"le":2.16317},{"m":42,"f":"Fs2.mp3","t10":0.00578,"dur":4.758,"c":-1,"ls":3.65751,"le":4.72803},{"m":44,"f":"Gs2.mp3","t10":0.02624,"dur":3.967,"c":1,"ls":3.12778,"le":3.93653},{"m":45,"f":"A2.mp3","t10":0.02401,"dur":2.795,"c":2,"ls":1.1742,"le":2.76526},{"m":49,"f":"Cs3.mp3","t10":0.00381,"dur":4.297,"c":-2,"ls":3.05478,"le":4.26673},{"m":52,"f":"E3.mp3","t10":0.02494,"dur":5.556,"c":1,"ls":3.89415,"le":5.52603},{"m":56,"f":"Gs3.mp3","t10":0.07197,"dur":4.434,"c":0,"ls":3.32111,"le":4.40417},{"m":59,"f":"B3.mp3","t10":0.0424,"dur":3.788,"c":0,"ls":0.69397,"le":3.7576}],"bytes":767631};
  const PLUCKED = {"id":"double-bass-pizz","name":"Double Bass, plucked","about":"plucked, a solo bass","source":"VSCO-2-CE: Strings/Solo Contrabass/Pizz","loop":false,"level":0.19215,"zones":[{"m":28,"f":"E1.mp3","t10":0.00138,"dur":2.403,"c":-3},{"m":29.86,"f":"Fs1.mp3","t10":0.00508,"dur":1.453,"c":-1},{"m":30.83,"f":"G1.mp3","t10":0.00481,"dur":0.961,"c":-17},{"m":34,"f":"As1.mp3","t10":0.00515,"dur":1.895,"c":-5},{"m":36,"f":"C2.mp3","t10":0.00741,"dur":1.489,"c":-22},{"m":38,"f":"D2.mp3","t10":0.01508,"dur":3.5,"c":7},{"m":40,"f":"E2.mp3","t10":0.01256,"dur":1.668,"c":-13},{"m":42,"f":"Fs2.mp3","t10":0.00195,"dur":3.5,"c":-1},{"m":44,"f":"Gs2.mp3","t10":0.00531,"dur":2.985,"c":-5},{"m":45.23,"f":"A2.mp3","t10":0.00506,"dur":3.25,"c":21},{"m":49,"f":"Cs3.mp3","t10":0.0051,"dur":2.746,"c":2},{"m":52,"f":"E3.mp3","t10":0.00492,"dur":2.331,"c":2},{"m":56,"f":"Gs3.mp3","t10":0.0044,"dur":2.089,"c":-29},{"m":59,"f":"B3.mp3","t10":0.00621,"dur":2.293,"c":-13}],"bytes":462991};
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
