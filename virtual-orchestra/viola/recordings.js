// Made by virtual-orchestra/_tools/pack-recordings.mjs: change it there, not here.
// The recorded viola (the Virtual Keyboard's "Violas") is loaded from the keyboard's folder. Where it cannot be (this page
// opened straight from the Finder, or a site whose keyboard does not have it), the same recordings come from
// recordings-notes.js, beside this file. Plucked, its notes always come from pluck-notes.js. There is no made-up stand-in:
// until the recordings are in, the page is silent and says so.
(function () {
  'use strict';
  const ID = 'violas', NAME = 'viola', ENTRY = {"id":"violas","name":"Violas","about":"Viola section, sustained with vibrato","source":"VSCO-2-CE: Strings/Viola Section","loop":true,"level":0.17495,"zones":[{"m":48,"f":"C3.mp3","t10":0.03739,"dur":2.229,"c":3,"ls":0.62079,"le":2.19884},{"m":50,"f":"D3.mp3","t10":0.01807,"dur":5.625,"c":-2,"ls":2.88467,"le":5.59483},{"m":52,"f":"E3.mp3","t10":0.00383,"dur":3.585,"c":1,"ls":1.58587,"le":3.55506},{"m":55,"f":"G3.mp3","t10":0.01585,"dur":5.806,"c":2,"ls":2.80816,"le":5.77567},{"m":59,"f":"B3.mp3","t10":0.01129,"dur":4.747,"c":1,"ls":2.89104,"le":4.71651},{"m":62,"f":"D4.mp3","t10":0.03989,"dur":3.599,"c":-16,"ls":2.60732,"le":3.56912},{"m":65,"f":"F4.mp3","t10":0.00923,"dur":3.556,"c":-3,"ls":2.12848,"le":3.52635},{"m":69,"f":"A4.mp3","t10":0.03909,"dur":1.832,"c":7,"ls":0.77379,"le":1.80204},{"m":72,"f":"C5.mp3","t10":0.02363,"dur":5.397,"c":2,"ls":2.82057,"le":5.3668},{"m":76,"f":"E5.mp3","t10":0.01676,"dur":5.001,"c":6,"ls":3.3658,"le":4.97134},{"m":79,"f":"G5.mp3","t10":0.01311,"dur":4.034,"c":0,"ls":3.16546,"le":4.00408},{"m":83,"f":"B5.mp3","t10":0.09356,"dur":5.469,"c":-6,"ls":3.01626,"le":5.4385},{"m":86,"f":"D6.mp3","t10":0.13302,"dur":5.304,"c":-1,"ls":2.09057,"le":5.27401}],"bytes":794327};
  const PLUCKED = {"id":"violas-pizz","name":"Violas, plucked","about":"plucked, louder layer","source":"VSCO-2-CE: Strings/Viola Section/pizz","loop":false,"level":0.14029,"zones":[{"m":48,"f":"C3.mp3","t10":0.00447,"dur":2.328,"c":-2},{"m":52,"f":"E3.mp3","t10":0.00637,"dur":0.999,"c":-2},{"m":55,"f":"G3.mp3","t10":0.01082,"dur":1.994,"c":-6},{"m":58.85,"f":"B3.mp3","t10":0.00478,"dur":1.764,"c":-18},{"m":62,"f":"D4.mp3","t10":0.00719,"dur":2.104,"c":0},{"m":64.89,"f":"F4.mp3","t10":0.00415,"dur":0.864,"c":-12},{"m":69,"f":"A4.mp3","t10":0.00252,"dur":0.756,"c":7},{"m":72,"f":"C5.mp3","t10":0.00181,"dur":0.822,"c":8},{"m":76,"f":"E5.mp3","t10":0.00322,"dur":1.153,"c":5},{"m":79,"f":"G5.mp3","t10":0.00501,"dur":0.814,"c":19},{"m":83,"f":"B5.mp3","t10":0.00132,"dur":0.5,"c":3}],"bytes":204065};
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
