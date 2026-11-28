// Dump text items with coordinates for each PDF page: [{p, w, h, items:[[x,y,w,h,str,font]]}]
const pdfjs = require('pdfjs-dist/legacy/build/pdf.js');
const fs = require('fs');
const path = require('path');
const [src, out] = process.argv.slice(2);
(async () => {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(src)), verbosity: 0 }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const items = [];
    for (const it of tc.items) {
      if (!it.str || !it.str.trim()) continue;
      const [a, b, c, d, e, f] = it.transform;
      const fh = Math.hypot(c, d);
      // convert to top-left origin
      items.push([+e.toFixed(1), +(vp.height - f).toFixed(1), +it.width.toFixed(1), +fh.toFixed(1), it.str, it.fontName]);
    }
    pages.push({ p: i, w: vp.width, h: vp.height, items });
  }
  fs.writeFileSync(out, JSON.stringify(pages));
  console.log(path.basename(src), doc.numPages);
})();
