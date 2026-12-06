/* ==========================================================================
   Virtual Chordophone — links.js                               VC.links
   --------------------------------------------------------------------------
   Links, the family's way (2026-12-02, Chordophone 1.5 Design §8):

     #workspace=~…   one workspace (the Virtual Keyboard's name for it)
     #lesson=~…      a lesson (§9): its policy, layout and workspaces
     #work=~…        a student's work, sent through the Classroom (§10)
     #song=~…        a Song Project (Song Projects design §9, D13 — Phase 4)

   "~" = the JSON deflated (CompressionStream) and written in base64url —
   about a tenth of the plain size. A link without the "~" is read as plain
   base64 JSON. Everything lives in the hash, which never reaches the server.

   EMBEDDED ON ANOTHER SITE (a Google Sites page, Song Writer's rule): the
   page reopens its link on every visit, so a link opened there is played for
   that visit only and never filed into the library.

   API  pack(obj) → Promise<'~…'> · unpack(str) → Promise<obj|null>
        fromAddress() → Promise<{ kind, data } | { kind:'in-lesson' } | null>
        urlFor(kind, packed) · cleanAddress() · EMBEDDED_ELSEWHERE · EMBED
   ========================================================================== */
(function () {
  'use strict';
  const VC = window.VC = window.VC || {};

  /* where this page is: ?embed=preview (the Classroom's Inbox, My Work) or ?embed=studio */
  const EMBED = new URLSearchParams(location.search).get('embed') || '';
  /* framed by a page on another site (Google Sites): the frame's top cannot be read */
  const EMBEDDED_ELSEWHERE = (() => {
    if (window.top === window) return false;
    try { return !window.top.location.host; } catch (e) { return true; }
  })();

  function b64url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64(str) {
    let b = String(str).replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, '');
    while (b.length % 4) b += '=';
    const bin = atob(b);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  async function pack(obj) {
    const json = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === 'undefined') return b64url(json);
    const stream = new Blob([json]).stream().pipeThrough(new CompressionStream('deflate'));
    return '~' + b64url(new Uint8Array(await new Response(stream).arrayBuffer()));
  }
  async function unpack(str) {
    // #3 (2026-12-07): a stray % (or a link cut short mid-escape) must never stop the app from starting — the address is
    // decoded already (URLSearchParams); a second decode is tried, and skipped if it cannot be done
    let text = String(str || '').trim();
    if (/%[0-9a-f]{2}/i.test(text)) { try { text = decodeURIComponent(text); } catch (e) {} }
    if (!text) return null;
    try {
      if (text.charAt(0) !== '~') return JSON.parse(new TextDecoder().decode(unb64(text)));
      const stream = new Blob([unb64(text.slice(1))]).stream().pipeThrough(new DecompressionStream('deflate'));
      return JSON.parse(new TextDecoder().decode(await new Response(stream).arrayBuffer()));
    } catch (e) { return null; }
  }

  /* what the address brings: a lesson first, then work, then a workspace */
  async function fromAddress() {
    const hash = new URLSearchParams(location.hash.replace(/^#/, ''));
    const query = new URLSearchParams(location.search);
    if (location.hash === '#in-lesson') return { kind: 'in-lesson' };
    for (const kind of ['lesson', 'work', 'workspace', 'song']) {
      const raw = hash.get(kind) || query.get(kind);
      if (raw) {
        let data = null;
        try { data = await unpack(raw); } catch (e) { data = null; }
        return data && typeof data === 'object' ? { kind, data } : { kind, broken: true };
      }
    }
    return null;
  }
  function urlFor(kind, packed) {
    return location.origin + location.pathname + '#' + kind + '=' + packed;
  }
  /* after filing, the link leaves the address (a reload opens what was filed); an embedded page keeps it */
  function cleanAddress() {
    if (EMBEDDED_ELSEWHERE) return;
    try {
      const q = new URLSearchParams(location.search);              // (the rest of the query stays as it was: ?song=x&embed=y → ?embed=y)
      ['workspace', 'lesson', 'work', 'song'].forEach(k => q.delete(k));
      const s = q.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    } catch (e) {}
  }

  /* Safari wants the clipboard written inside the click: hand it a promise of the text */
  function copyLater(textPromise) {
    try {
      if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        const item = new ClipboardItem({ 'text/plain': textPromise.then(t => new Blob([t], { type: 'text/plain' })) });
        return navigator.clipboard.write([item]).then(() => true, () => textPromise.then(copyNow));
      }
    } catch (e) {}
    return textPromise.then(copyNow);
  }
  function copyNow(text) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => copyOld(text)); } catch (e) {}
    return Promise.resolve(copyOld(text));
  }
  function copyOld(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }

  VC.links = { pack, unpack, fromAddress, urlFor, cleanAddress, copyLater, EMBED, EMBEDDED_ELSEWHERE };
})();
