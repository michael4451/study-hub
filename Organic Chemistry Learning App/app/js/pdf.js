// Offline PDF access.
// On iPad / the web: the whole Bruice book is ONE PDF the user picks once ("Paula Yurkanis Bruice -
// Organic chemistry-Pearson (2017).pdf"). It is stored on the device by Study Hub (shared/books.js)
// and each "file" the app asks for (C-01 … C-28, answers, appendices …) is a page range inside it.
// The ranges were checked page by page: same text and same page boxes as the old split files,
// so all problem positions in data/index.js still line up.
// Fallbacks (desktop): per-file PDFs saved earlier, or packed base64 <script> files in app/book/.
(function () {
  const lib = window.pdfjsLib;
  const docs = new Map();      // key -> Promise<PDFDocumentProxy>
  const order = [];            // LRU of keys
  const MAX_DOCS = 5;

  // key -> [first page in the full book, number of pages]
  const RANGES = {
    'C-01': [39, 48], 'C-02': [87, 38], 'C-03': [125, 53], 'C-04': [180, 47], 'C-05': [227, 45], 'C-06': [272, 53],
    'C-07': [325, 30], 'C-08': [355, 72], 'C-09': [428, 67], 'C-10': [495, 50], 'C-11': [545, 24], 'C-12': [569, 34],
    'C-13': [604, 53], 'C-14': [657, 65], 'C-15': [723, 53], 'C-16': [776, 62], 'C-17': [838, 66], 'C-18': [905, 56],
    'C-19': [961, 25], 'C-20': [987, 36], 'C-21': [1023, 44], 'C-22': [1067, 33], 'C-23': [1100, 36], 'C-24': [1136, 28],
    'C-25': [1164, 28], 'C-26': [1192, 26], 'C-27': [1219, 30], 'C-28': [1249, 29],
    ANS: [1298, 10], APP: [1278, 20], FG: [1339, 2], PT: [1338, 1], MM: [179, 1],
  };
  const FULL_PAGES = 1340;
  const FULL_NAME = 'Paula Yurkanis Bruice - Organic chemistry-Pearson (2017).pdf';

  function loadScript(key) {
    return new Promise((resolve, reject) => {
      if (window.OCPDF && window.OCPDF[key]) return resolve();
      const s = document.createElement('script');
      s.src = 'app/book/' + key + '.js';
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Could not load book file ' + key));
      document.head.appendChild(s);
    });
  }

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const out = new Uint8Array(len);
    for (let i = 0; i < len; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  // ---- the full book, stored on this device by Study Hub
  const SB = () => window.StudyBooks;
  const fullBook = () => SB() && SB().byId('ochem');
  let fullP = null;
  function fullDoc() {
    if (!fullP) {
      fullP = (async () => {
        if (!fullBook()) return null;
        const d = await SB().openPdf(fullBook(), lib);
        if (d && d.numPages !== FULL_PAGES) console.warn(`Book has ${d.numPages} pages, expected ${FULL_PAGES}. Is it the right edition?`);
        return d;
      })().catch(e => { console.warn(e); return null; });
      fullP.then(d => { if (!d) fullP = null; });   // try again after the user picks it
    }
    return fullP;
  }
  function slice(full, key) {
    const r = RANGES[key];
    if (!r) throw new Error('Unknown book part ' + key);
    return { numPages: r[1], getPage: n => full.getPage(r[0] + n - 1), destroy() { } };
  }

  // ---- per-file PDFs saved by an older version of the app (still honoured)
  let dbp = null;
  function db() {
    return dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('ochem-books', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('pdf');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
  }
  async function idbGet(key) {
    const look = (async () => {
      try { const d = await db(); return await new Promise(r => { const q = d.transaction('pdf').objectStore('pdf').get(key); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); }); } catch (e) { return null; }
    })();
    // never let an old/locked database stall the app
    return Promise.race([look, new Promise(r => setTimeout(() => r(null), 1500))]);
  }

  // ---- ask for the book once
  let waiting = [];
  let overlay = null;
  function needBook() {
    return new Promise((resolve, reject) => { waiting.push({ resolve, reject }); showPicker(); });
  }
  function showPicker() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif';
    overlay.innerHTML = `<div style="background:#fff;color:#1b1b1b;max-width:460px;width:100%;border-radius:14px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <h3 style="margin:0 0 8px;font-size:19px">Load the book onto this device</h3>
      <p style="margin:0 0 10px;line-height:1.45;font-size:15px;color:#444">The book isn't stored on this device yet. Tap <b>Choose PDF</b> and pick <b>${FULL_NAME}</b> (for example from iCloud Drive or OneDrive). You only need to do this once; it is never uploaded.</p>
      <p data-st style="margin:0 0 14px;font-size:13px;color:#0f7a6c"></p>
      <input type="file" accept="application/pdf,.pdf" style="display:none">
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button data-x style="padding:9px 14px;border-radius:9px;border:1px solid #ccc;background:#fff;font-size:15px">Not now</button>
        <button data-go style="padding:9px 16px;border-radius:9px;border:0;background:#0f7a6c;color:#fff;font-size:15px;font-weight:600">Choose PDF…</button>
      </div></div>`;
    document.body.appendChild(overlay);
    const input = overlay.querySelector('input');
    const st = overlay.querySelector('[data-st]');
    overlay.querySelector('[data-go]').onclick = () => input.click();
    overlay.querySelector('[data-x]').onclick = () => closePicker(new Error('The book is not on this device yet.'));
    input.onchange = async () => {
      const f = input.files[0]; input.value = ''; if (!f) return;
      if (!SB()) { st.textContent = 'Open the app from Study Hub to load the book.'; return; }
      try {
        await SB().addFiles(fullBook(), [f], m => st.textContent = m);
        fullP = null;
        const d = await fullDoc();
        if (!d) throw new Error('That file could not be opened as a PDF.');
        if (d.numPages !== FULL_PAGES) st.textContent = `Note: this PDF has ${d.numPages} pages (expected ${FULL_PAGES}); pages may not line up.`;
        const w = waiting; waiting = []; w.forEach(x => x.resolve());
        closePicker();
      } catch (e) { st.textContent = 'Could not save: ' + e.message; }
    };
  }
  function closePicker(err) {
    if (overlay) { overlay.remove(); overlay = null; }
    if (err) { const w = waiting; waiting = []; w.forEach(x => x.reject(err)); }
  }

  async function loadDoc(key) {
    const open = data => lib.getDocument({ data, verbosity: 0, isEvalSupported: false }).promise;
    let full = await fullDoc();
    if (full) return slice(full, key);
    const saved = await idbGet(key);
    if (saved) return open(new Uint8Array(saved));
    try {
      await loadScript(key);                     // desktop: packed app/book/*.js
      const data = b64ToBytes(window.OCPDF[key]);
      delete window.OCPDF[key];
      return open(data);
    } catch (e) { }
    await needBook();                            // web/iPad: ask for the book once
    full = await fullDoc();
    if (!full) throw new Error('The book could not be opened.');
    return slice(full, key);
  }

  function getDoc(key) {
    if (docs.has(key)) {
      const i = order.indexOf(key); if (i >= 0) order.splice(i, 1); order.push(key);
      return docs.get(key);
    }
    const p = loadDoc(key);
    docs.set(key, p); order.push(key);
    while (order.length > MAX_DOCS) {
      const old = order.shift();
      const op = docs.get(old); docs.delete(old);
      op && op.then(d => d.destroy()).catch(() => {});
    }
    p.catch(() => { docs.delete(key); const i = order.indexOf(key); if (i >= 0) order.splice(i, 1); });
    return p;
  }

  const pageCache = new Map();
  async function getPage(key, n) {
    const doc = await getDoc(key);
    return doc.getPage(n);
  }

  // Render a crop [page, x0, y0, x1, y1] (PDF points, top-left origin) into a canvas.
  // cssWidth: desired CSS width of the crop. Returns the canvas.
  async function renderCrop(key, rect, cssWidth, opts = {}) {
    const page = await getPage(key, rect[0]);
    // index coords: x = raw user-space x, y = (viewHeight - user-space y); shift into viewport space
    const ox = page.view[0], oy = page.view[1];
    const [pn, x0, y0, x1, y1] = [rect[0], rect[1] - ox, rect[2] + oy, rect[3] - ox, rect[4] + oy];
    if (opts.mark) opts = Object.assign({}, opts, { mark: [opts.mark[0] - ox, opts.mark[1] + oy, opts.mark[2]] });
    const w = Math.max(10, x1 - x0), h = Math.max(6, y1 - y0);
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const scale = (cssWidth / w);
    const s = scale * dpr;
    const vp = page.getViewport({ scale: s });
    const canvas = opts.canvas || document.createElement('canvas');
    canvas.width = Math.ceil(w * s);
    canvas.height = Math.ceil(h * s);
    canvas.style.width = Math.round(w * scale) + 'px';
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp, transform: [1, 0, 0, 1, -x0 * s, -y0 * s] }).promise;
    if (opts.mark) {
      // mark = [x, y, h] highlight location (PDF pts)
      const [mx, my, mh] = opts.mark;
      ctx.fillStyle = 'rgba(15,122,108,.18)';
      ctx.fillRect((mx - x0 - 3) * s, (my - y0 - 2) * s, 26 * s, (mh + 5) * s);
      ctx.fillStyle = 'rgba(15,122,108,.9)';
      ctx.fillRect((mx - x0 - 6) * s, (my - y0 - 2) * s, 2.2 * s, (mh + 5) * s);
    }
    return canvas;
  }

  async function renderPage(key, pn, cssWidth, canvas) {
    const page = await getPage(key, pn);
    const base = page.getViewport({ scale: 1 });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const scale = cssWidth / base.width;
    const vp = page.getViewport({ scale: scale * dpr });
    canvas.width = Math.ceil(vp.width); canvas.height = Math.ceil(vp.height);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    return { w: base.width, h: base.height };
  }

  async function pageCount(key) { return (await getDoc(key)).numPages; }
  async function pageSize(key, pn) { const p = await getPage(key, pn); const v = p.getViewport({ scale: 1 }); return { w: v.width, h: v.height }; }

  // full-book page number -> { key, page } inside the chapter/reference part that contains it
  function locate(fullPage) {
    for (const [key, [s, n]] of Object.entries(RANGES)) if (fullPage >= s && fullPage < s + n) return { key, page: fullPage - s + 1, pages: n };
    return null;
  }

  // page number in the full book PDF for page p of a split part (null if unknown)
  const fullPage = (key, p) => RANGES[key] ? RANGES[key][0] + p - 1 : null;
  window.OCPdf = { locate, fullPage, getDoc, renderCrop, renderPage, pageCount, pageSize, chKey: ch => 'C-' + String(ch).padStart(2, '0') };
})();
