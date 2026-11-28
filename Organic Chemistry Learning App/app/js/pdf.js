// Offline PDF access: book PDFs are packed as base64 <script> files (app/book/*.js),
// decoded on demand and rendered with pdf.js on the main thread (works from file://).
(function () {
  const lib = window.pdfjsLib;
  const docs = new Map();      // key -> Promise<PDFDocumentProxy>
  const order = [];            // LRU of keys
  const MAX_DOCS = 5;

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

  // ---- Book PDFs picked by the user (used on iPad / web, where app/book/ isn't shipped).
  // Stored in IndexedDB so they're picked once per device.
  const KEY_NAMES = { ANS: 'OC_Answers.pdf', APP: 'OC_Appendices.pdf', FG: 'OC_FunctionalGroups.pdf', PT: 'OC_Table.pdf', MM: 'Molecular Models Tutorial.pdf' };
  function fileKey(name) {
    const n = name.toLowerCase();
    const m = n.match(/^c-(\d\d)/); if (m) return 'C-' + m[1];
    if (n.includes('answers')) return 'ANS';
    if (n.includes('appendices')) return 'APP';
    if (n.includes('functionalgroups')) return 'FG';
    if (n.startsWith('oc_table')) return 'PT';
    if (n.includes('molecular models')) return 'MM';
    return null;
  }
  let dbp = null;
  function db() {
    return dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('ochem-books', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('pdf');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
  }
  async function idbGet(key) {
    try { const d = await db(); return await new Promise(r => { const q = d.transaction('pdf').objectStore('pdf').get(key); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); }); } catch (e) { return null; }
  }
  async function idbPut(key, buf) {
    const d = await db();
    await new Promise((res, rej) => { const t = d.transaction('pdf', 'readwrite'); t.objectStore('pdf').put(buf, key); t.oncomplete = res; t.onerror = () => rej(t.error); });
  }
  async function storedKeys() {
    try { const d = await db(); return await new Promise(r => { const q = d.transaction('pdf').objectStore('pdf').getAllKeys(); q.onsuccess = () => r(q.result || []); q.onerror = () => r([]); }); } catch (e) { return []; }
  }

  // Waiting loads: key -> [{resolve, reject}]
  const waiting = new Map();
  let overlay = null;
  function needFile(key) {
    return new Promise((resolve, reject) => {
      if (!waiting.has(key)) waiting.set(key, []);
      waiting.get(key).push({ resolve, reject });
      showPicker();
    });
  }
  function showPicker() {
    if (overlay) { updatePicker(); return; }
    overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif';
    overlay.innerHTML = `<div style="background:#fff;color:#1b1b1b;max-width:460px;width:100%;border-radius:14px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <h3 style="margin:0 0 8px;font-size:19px">Load the book onto this device</h3>
      <p style="margin:0 0 10px;line-height:1.45;font-size:15px;color:#444">The book PDFs aren't stored on this device yet. Tap <b>Choose PDFs</b>, open your <b>Book</b> folder (for example in OneDrive), select <b>all</b> the PDFs, and tap <b>Open</b>. You only need to do this once.</p>
      <p data-st style="margin:0 0 14px;font-size:13px;color:#0f7a6c"></p>
      <input type="file" accept="application/pdf,.pdf" multiple style="display:none">
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button data-x style="padding:9px 14px;border-radius:9px;border:1px solid #ccc;background:#fff;font-size:15px">Not now</button>
        <button data-go style="padding:9px 16px;border-radius:9px;border:0;background:#0f7a6c;color:#fff;font-size:15px;font-weight:600">Choose PDFs…</button>
      </div></div>`;
    document.body.appendChild(overlay);
    const input = overlay.querySelector('input');
    overlay.querySelector('[data-go]').onclick = () => input.click();
    overlay.querySelector('[data-x]').onclick = () => closePicker(new Error('The book file is not on this device yet.'));
    input.onchange = () => addFiles([...input.files]).finally(() => { input.value = ''; });
    updatePicker();
  }
  async function updatePicker(msg) {
    if (!overlay) return;
    const have = new Set(await storedKeys());
    const need = [...waiting.keys()].filter(k => !have.has(k));
    const st = overlay.querySelector('[data-st]');
    st.textContent = msg || (have.size ? `${have.size} of 33 book files saved on this device.` : '') + (need.length ? ` Needed now: ${need.map(k => KEY_NAMES[k] || k).join(', ')}.` : '');
  }
  function closePicker(err) {
    if (overlay) { overlay.remove(); overlay = null; }
    if (err) { for (const list of waiting.values()) list.forEach(w => w.reject(err)); waiting.clear(); }
  }
  async function addFiles(files) {
    let saved = 0;
    for (const f of files) {
      const key = fileKey(f.name); if (!key) continue;
      await updatePicker(`Saving ${f.name}…`);
      try { await idbPut(key, await f.arrayBuffer()); saved++; } catch (e) { await updatePicker('Could not save ' + f.name + ' — is the device out of storage?'); return; }
    }
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
    for (const [key, list] of [...waiting]) {
      const buf = await idbGet(key);
      if (buf) { list.forEach(w => w.resolve(buf)); waiting.delete(key); }
    }
    if (!waiting.size) closePicker();
    else updatePicker(saved ? `Saved ${saved} file(s), but some needed ones are still missing.` : 'Those don’t look like the book PDFs. Pick the files from the Book folder.');
  }

  async function getBytes(key) {
    const saved = await idbGet(key);
    if (saved) return new Uint8Array(saved);
    try {
      await loadScript(key);                     // desktop: packed app/book/*.js
      const data = b64ToBytes(window.OCPDF[key]);
      delete window.OCPDF[key];                  // free the string; pdf.js keeps the bytes
      return data;
    } catch (e) {
      return new Uint8Array(await needFile(key)); // web/iPad: ask for the PDFs once
    }
  }

  function getDoc(key) {
    if (docs.has(key)) {
      const i = order.indexOf(key); if (i >= 0) order.splice(i, 1); order.push(key);
      return docs.get(key);
    }
    const p = getBytes(key).then(data => lib.getDocument({ data, verbosity: 0, isEvalSupported: false }).promise);
    docs.set(key, p); order.push(key);
    while (order.length > MAX_DOCS) {
      const old = order.shift();
      const op = docs.get(old); docs.delete(old);
      op && op.then(d => d.destroy()).catch(() => {});
    }
    p.catch(() => { docs.delete(key); });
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

  window.OCPdf = { getDoc, renderCrop, renderPage, pageCount, pageSize, chKey: ch => 'C-' + String(ch).padStart(2, '0') };
})();
