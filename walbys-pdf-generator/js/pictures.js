/* Export as pictures: every page of the finished PDF becomes one PNG or JPG.
   The pictures are drawn by pdf.js FROM the exported PDF, so they show
   exactly what the PDF shows (vector pages, text, cut pieces and all). */

import { pdfjs } from './assets.js';

/* iPad / iPhone Safari refuse canvases over ~16.7 million pixels; keep under. */
const MAX_PIXELS = 16e6;

export const PICTURE_TYPES = {
  png: { mime: 'image/png', ext: 'png', label: 'PNG' },
  jpg: { mime: 'image/jpeg', ext: 'jpg', label: 'JPG' },
};

/* bytes: the PDF. Resolves to one Blob per page, in page order. */
export async function pdfToPictures(bytes, { type = 'png', dpi = 150 } = {}, onPage = () => {}) {
  const fmt = PICTURE_TYPES[type] || PICTURE_TYPES.png;
  const lib = await pdfjs();
  const doc = await lib.getDocument({
    data: new Uint8Array(bytes),           // a copy: pdf.js hands its buffer to the worker
    cMapUrl: new URL('../lib/pdfjs/cmaps/', import.meta.url).href,
    cMapPacked: true,
    standardFontDataUrl: new URL('../lib/pdfjs/standard_fonts/', import.meta.url).href,
    isEvalSupported: false,
  }).promise;
  const out = [];
  try {
    for (let i = 1; i <= doc.numPages; i++) {
      onPage(i, doc.numPages);
      const page = await doc.getPage(i);
      const base = page.getViewport({ scale: 1 });
      let scale = dpi / 72;
      const px = base.width * base.height * scale * scale;
      if (px > MAX_PIXELS) scale *= Math.sqrt(MAX_PIXELS / px);
      const vp = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(vp.width));
      canvas.height = Math.max(1, Math.round(vp.height));
      // White paper behind everything, as the page looks on screen and in print.
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp, background: '#ffffff' }).promise;
      page.cleanup();
      const blob = await new Promise((res, rej) => canvas.toBlob(
        (b) => (b ? res(b) : rej(new Error('The browser could not make the picture.'))),
        fmt.mime, fmt.mime === 'image/jpeg' ? 0.92 : undefined));
      canvas.width = canvas.height = 0;     // let the memory go before the next page
      out.push(blob);
    }
  } finally {
    doc.destroy();
  }
  return out;
}

/* "Name.png" for one page; "Name-1.png", "Name-2.png"… (or -01, -02… past 9) for more. */
export function pictureNames(name, count, type) {
  const ext = (PICTURE_TYPES[type] || PICTURE_TYPES.png).ext;
  if (count === 1) return [`${name}.${ext}`];
  const w = String(count).length;
  return Array.from({ length: count }, (_, i) => `${name}-${String(i + 1).padStart(w, '0')}.${ext}`);
}
