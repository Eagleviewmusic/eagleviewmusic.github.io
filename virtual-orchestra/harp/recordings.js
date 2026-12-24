// Made by virtual-orchestra/_tools/pack-recordings.mjs: change it there, not here.
// The recorded harp (the Virtual Keyboard's "Concert Harp") is loaded from the keyboard's folder. Where it cannot be (this page
// opened straight from the Finder, or a site whose keyboard does not have it), the same recordings come from
// recordings-notes.js, beside this file. There is no made-up stand-in:
// until the recordings are in, the page is silent and says so.
(function () {
  'use strict';
  const ID = 'concert-harp', NAME = 'harp', ENTRY = {"id":"concert-harp","name":"Concert Harp","about":"Concert harp, mezzo-forte","source":"VCSL: Chordophones/Composite Chordophones/Concert Harp","loop":false,"level":0.12875,"zones":[{"m":35,"f":"B1.mp3","t10":0.03297,"dur":5,"c":-24},{"m":38,"f":"D2.mp3","t10":0.04431,"dur":5,"c":-10},{"m":41,"f":"F2.mp3","t10":0.03533,"dur":5,"c":-9},{"m":45,"f":"A2.mp3","t10":0.03909,"dur":5,"c":-6},{"m":52,"f":"E3.mp3","t10":0.04959,"dur":5,"c":-5},{"m":55,"f":"G3.mp3","t10":0.02599,"dur":5,"c":-10},{"m":59,"f":"B3.mp3","t10":0.03134,"dur":5,"c":-14},{"m":62,"f":"D4.mp3","t10":0.01084,"dur":5,"c":-13},{"m":65,"f":"F4.mp3","t10":0.01136,"dur":5,"c":-1},{"m":69,"f":"A4.mp3","t10":0.00465,"dur":5,"c":-11},{"m":72,"f":"C5.mp3","t10":0.00853,"dur":5,"c":-11},{"m":76,"f":"E5.mp3","t10":0.00685,"dur":5,"c":-13},{"m":79,"f":"G5.mp3","t10":0.01469,"dur":4.321,"c":-4},{"m":83,"f":"B5.mp3","t10":0.02111,"dur":3.68,"c":-8},{"m":86,"f":"D6.mp3","t10":0.01517,"dur":2.077,"c":-7},{"m":89,"f":"F6.mp3","t10":0.02254,"dur":2.335,"c":-6},{"m":93,"f":"A6.mp3","t10":0.01068,"dur":2.09,"c":-19},{"m":95,"f":"B6.mp3","t10":0.0129,"dur":2.732,"c":-10}],"bytes":1091657};
  const known = window.VK_SAMPLE_MANIFEST, list = known || (window.VK_SAMPLE_MANIFEST = { instruments: {} });
  // is the keyboard's folder worth asking? Not from the Finder, nor if its own list lacks the instrument (the harp's page has no list: ask)
  const there = location.protocol !== 'file:' && (!known || !!known.instruments[ID]);
  if (!list.instruments[ID]) list.instruments[ID] = ENTRY;

  const asked = {};
  const beside = file => asked[file] || (asked[file] = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = file; s.onload = () => ok(window.ORCHESTRA_NOTES[file]); s.onerror = () => no(new Error(file + ' did not load'));
    document.head.appendChild(s);
  }));
  // whoever asks for one of this instrument's recordings gets it; every other request goes on as before
  const real = window.fetch.bind(window), mine = /[/]samples[/]([^/]+)[/]([^/?]+)[.]mp3$/;
  window.fetch = async function (what, how) {
    const m = typeof what === 'string' && mine.exec(what), plucked = false;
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
