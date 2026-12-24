// Made by virtual-orchestra/_tools/pack-recordings.mjs: change it there, not here.
// The recorded violin (the Virtual Keyboard's "Violins") is loaded from the keyboard's folder. Where it cannot be (this page
// opened straight from the Finder, or a site whose keyboard does not have it), the same recordings come from
// recordings-notes.js, beside this file. Plucked, its notes always come from pluck-notes.js. There is no made-up stand-in:
// until the recordings are in, the page is silent and says so.
(function () {
  'use strict';
  const ID = 'violins', NAME = 'violin', ENTRY = {"id":"violins","name":"Violins","about":"Violin section, sustained with vibrato","source":"VSCO-2-CE: Strings/Violin Section","loop":true,"level":0.16235,"zones":[{"m":55,"f":"G3.mp3","t10":0.0563,"dur":3.91,"c":-3,"ls":2.34912,"le":3.88},{"m":57,"f":"A3.mp3","t10":0.07524,"dur":4.835,"c":-6,"ls":3.56991,"le":4.80451},{"m":59,"f":"B3.mp3","t10":0.04002,"dur":4.97,"c":-3,"ls":2.12243,"le":4.94},{"m":62,"f":"D4.mp3","t10":0.0949,"dur":5.608,"c":12,"ls":1.06327,"le":5.57834},{"m":66,"f":"Fs4.mp3","t10":0.1322,"dur":3.413,"c":1,"ls":1.01009,"le":3.38302},{"m":69,"f":"A4.mp3","t10":0.04932,"dur":4.232,"c":4,"ls":1.13002,"le":4.20177},{"m":72,"f":"C5.mp3","t10":0.03107,"dur":5.366,"c":3,"ls":2.32914,"le":5.33635},{"m":76,"f":"E5.mp3","t10":0.09463,"dur":5.036,"c":4,"ls":2.29592,"le":5.00626},{"m":79,"f":"G5.mp3","t10":0.12365,"dur":4.196,"c":-6,"ls":2.44916,"le":4.16626},{"m":83,"f":"B5.mp3","t10":0.04272,"dur":2.911,"c":6,"ls":0.90823,"le":2.88054},{"m":86,"f":"D6.mp3","t10":0.16011,"dur":4.915,"c":-2,"ls":3.47179,"le":4.88503}],"bytes":697413};
  const PLUCKED = {"id":"violins-pizz","name":"Violins, plucked","about":"plucked, louder layer","source":"VSCO-2-CE: Strings/Violin Section/Pizz","loop":false,"level":0.0878,"zones":[{"m":55,"f":"G3.mp3","t10":0.0024,"dur":3,"c":2},{"m":57,"f":"A3.mp3","t10":0.0027,"dur":0.967,"c":-2},{"m":59,"f":"B3.mp3","t10":0.00501,"dur":0.974,"c":-8},{"m":62,"f":"D4.mp3","t10":0.00485,"dur":1.653,"c":2},{"m":66,"f":"Fs4.mp3","t10":0.00147,"dur":0.89,"c":-6},{"m":69,"f":"A4.mp3","t10":0.00435,"dur":0.928,"c":3},{"m":72.09,"f":"C5.mp3","t10":0.00694,"dur":0.601,"c":9},{"m":76,"f":"E5.mp3","t10":0.0022,"dur":0.832,"c":1},{"m":79,"f":"G5.mp3","t10":0.00406,"dur":0.607,"c":3},{"m":83,"f":"B5.mp3","t10":0.00252,"dur":0.574,"c":0},{"m":86,"f":"D6.mp3","t10":0.00406,"dur":0.518,"c":13}],"bytes":167861};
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
