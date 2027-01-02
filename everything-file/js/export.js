/* export.js — from a drawing to a PNG, and from many PNGs to one zip. No libraries: everything happens on this computer. */
(function () {
  'use strict';
  const T = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = (b, c) => { c = ~(c || 0); for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const enc = new TextEncoder();

  /* a PNG says how big it means to be on paper, so PowerPoint and Word place every size at the same inches, only sharper */
  function withDpi(png, dpi) {
    const ppm = Math.round(dpi / .0254), c = new Uint8Array(21), v = new DataView(c.buffer); v.setUint32(0, 9); c.set(enc.encode('pHYs'), 4); v.setUint32(8, ppm); v.setUint32(12, ppm); c[16] = 1; v.setUint32(17, crc(c.subarray(4, 17)));
    const out = new Uint8Array(png.length + 21); out.set(png.subarray(0, 33)); out.set(c, 33); out.set(png.subarray(33), 54); return out;
  }
  const photos = {};
  const photo = id => photos[id] || (photos[id] = new Promise((ok, no) => { if (window.PICS3D && PICS3D[id]) return ok(PICS3D[id]); const s = document.createElement('script'); s.src = 'pics3d/' + id + '.js'; s.onload = () => ok(PICS3D[id]); s.onerror = () => { delete photos[id]; no(new Error('The picture of the ' + id + ' did not load.')); }; document.head.append(s); }));

  /* f = Draw.finish(...), w × h in pixels */
  async function png(f, w, h, dpi) {
    const url = URL.createObjectURL(new Blob([f.svg(w, h)], { type: 'image/svg+xml' }));
    try {
      const im = new Image(); im.width = w; im.height = h; await new Promise((ok, no) => { im.onload = ok; im.onerror = () => no(new Error('This picture could not be drawn.')); im.src = url; });
      const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h);
      const b = await new Promise(ok => c.toBlob(ok, 'image/png')); c.width = c.height = 0; if (!b) throw new Error('This picture is too large for this computer. Try a smaller size.');
      return withDpi(new Uint8Array(await b.arrayBuffer()), dpi || 240);
    } finally { URL.revokeObjectURL(url); }
  }

  /* files: [{ name, data: Uint8Array }] ; PNGs are already squeezed, so they are only packed */
  function zip(files) {
    const d = new Date(), time = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, date = (d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate(), parts = [], dir = []; let at = 0, dirSize = 0;
    for (const f of files) {
      const n = enc.encode(f.name), c = crc(f.data), head = (sig, extra) => { const b = new Uint8Array((extra ? 46 : 30) + n.length), v = new DataView(b.buffer); let p = 0; const u2 = x => { v.setUint16(p, x, true); p += 2; }, u4 = x => { v.setUint32(p, x, true); p += 4; };
        u4(sig); if (extra) u2(20); u2(20); u2(0x0800); u2(0); u2(time); u2(date); u4(c); u4(f.data.length); u4(f.data.length); u2(n.length); u2(0); if (extra) { u2(0); u2(0); u2(0); u4(0); u4(at); } b.set(n, p); return b; };
      const central = head(0x02014b50, true), local = head(0x04034b50, false); parts.push(local, f.data); dir.push(central); dirSize += central.length; at += local.length + f.data.length;
    }
    const e = new Uint8Array(22), v = new DataView(e.buffer); v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, dirSize, true); v.setUint32(16, at, true);
    return new Blob([...parts, ...dir, e], { type: 'application/zip' });
  }
  const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
  /* a name every computer can keep */
  const clean = s => String(s).replace(/[\\/]/g, '-').replace(/[:*?"<>|\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().replace(/^\.+|\.+$/g, '').slice(0, 110) || 'Picture';
  function unique(names) { const seen = new Map(); return names.map(n => { const k = n.toLowerCase(), c = seen.get(k) || 0; seen.set(k, c + 1); if (!c) return n; let m, i = c + 1; do { m = n + ' ' + i++; } while (seen.has(m.toLowerCase())); seen.set(m.toLowerCase(), 1); return m; }); }

  window.Export = { png, zip, save, clean, unique, photo, crc, withDpi };
})();
