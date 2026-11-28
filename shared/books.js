/* Study Hub – shared book registry + on-device storage (IndexedDB).
   PDFs never get uploaded anywhere: you pick them once on each device and
   they are copied into this browser's storage, so the apps work offline.

   Each app keeps the storage format it already used, so the apps' own
   "choose PDF" prompts keep working too:
     - OChem Studio:      DB "ochem-books",   store "pdf",   ArrayBuffer per chapter file
     - Quantum Workbench: DB "qm-workbench",  store "files", key "book", ArrayBuffer
     - Biochem / others:  DB "studyhub-books", store "files", Blob (large books are read in
                          slices, so an 800 MB book never has to fit in memory)            */
(function () {
  'use strict';

  const OCHEM_NAMES = { ANS: 'OC_Answers.pdf', APP: 'OC_Appendices.pdf', FG: 'OC_FunctionalGroups.pdf', PT: 'OC_Table.pdf', MM: 'Molecular Models Tutorial.pdf' };
  const OCHEM_KEYS = [];
  for (let i = 1; i <= 28; i++) OCHEM_KEYS.push('C-' + String(i).padStart(2, '0'));
  OCHEM_KEYS.push('ANS', 'APP', 'FG', 'PT', 'MM');
  function ochemKey(name) {
    const n = name.toLowerCase();
    const m = n.match(/^c-(\d\d)/); if (m) return 'C-' + m[1];
    if (n.includes('answers')) return 'ANS';
    if (n.includes('appendices')) return 'APP';
    if (n.includes('functionalgroups')) return 'FG';
    if (n.startsWith('oc_table')) return 'PT';
    if (n.includes('molecular models')) return 'MM';
    return null;
  }

  const BOOKS = [
    { id: 'ochem', app: 'ochem', title: 'Organic Chemistry (Bruice) – chapter files', multi: true,
      db: 'ochem-books', store: 'pdf', format: 'buffer', keys: OCHEM_KEYS, keyFor: ochemKey,
      hint: 'Open the “Book” folder from the Organic Chemistry app and select ALL the PDFs in it (C-01 … C-28, OC_Answers, OC_Appendices, OC_FunctionalGroups, OC_Table, Molecular Models Tutorial).' },
    { id: 'qm', app: 'qm', title: 'Introduction to Quantum Mechanics', file: 'Introduction to Quantum Mechanics.pdf',
      db: 'qm-workbench', store: 'files', key: 'book', format: 'buffer' },
    { id: 'bioc-a', app: 'bioc', title: 'Biochemistry vol. 1 – ⁨ביוכימיה א⁩', file: 'ביוכימיה א.pdf',
      db: 'studyhub-books', store: 'files', key: 'bioc-a', format: 'blob', viewer: true, rtl: true },
    { id: 'bioc-b', app: 'bioc', title: 'Biochemistry vol. 2 – ⁨ביוכימיה ב⁩', file: 'ביוכימיה ב.pdf',
      db: 'studyhub-books', store: 'files', key: 'bioc-b', format: 'blob', viewer: true, rtl: true },
    { id: 'bioinf', app: 'bioinf', title: 'Bioinformatics', file: 'Bioinformatics.pdf',
      db: 'studyhub-books', store: 'files', key: 'bioinf', format: 'blob', viewer: true },
  ];

  /* ---------- IndexedDB helpers ---------- */
  const conns = {};
  function open(db, store) {
    return conns[db] || (conns[db] = new Promise((res, rej) => {
      const r = indexedDB.open(db, 1);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(store)) r.result.createObjectStore(store); };
      r.onsuccess = () => res(r.result);
      r.onerror = () => { delete conns[db]; rej(r.error); };
    }));
  }
  function req(book, mode, fn) {
    return open(book.db, book.store).then(d => new Promise((res, rej) => {
      const t = d.transaction(book.store, mode);
      const q = fn(t.objectStore(book.store));
      let out;
      if (q) q.onsuccess = () => { out = q.result; };
      t.oncomplete = () => res(out);
      t.onerror = t.onabort = () => rej(t.error || new Error('Storage error'));
    }));
  }
  const get = (book, key) => req(book, 'readonly', s => s.get(key)).catch(() => null);
  const put = (book, key, val) => req(book, 'readwrite', s => s.put(val, key));
  const del = (book, key) => req(book, 'readwrite', s => s.delete(key));
  const allKeys = book => req(book, 'readonly', s => s.getAllKeys()).catch(() => []);

  /* ---------- public API ---------- */
  async function status(book) {
    if (book.multi) {
      const have = new Set(await allKeys(book));
      const n = book.keys.filter(k => have.has(k)).length;
      return { have: n, total: book.keys.length, ready: n === book.keys.length, partial: n > 0 && n < book.keys.length };
    }
    const keys = await allKeys(book);
    const ready = keys.includes(book.key);
    let size = 0;
    if (ready && book.format === 'blob') { const b = await get(book, book.key); size = b ? b.size : 0; }
    return { have: ready ? 1 : 0, total: 1, ready, size };
  }

  async function addFiles(book, files, onProgress) {
    try { navigator.storage && navigator.storage.persist && await navigator.storage.persist(); } catch (e) { }
    let saved = 0, skipped = [];
    for (const f of files) {
      const key = book.multi ? book.keyFor(f.name) : book.key;
      if (!key) { skipped.push(f.name); continue; }
      onProgress && onProgress(`Saving ${f.name}…`);
      const val = book.format === 'blob' ? f : await f.arrayBuffer();
      await put(book, key, val);
      // Safari: make sure the blob was really copied in, not just referenced.
      if (book.format === 'blob') {
        const back = await get(book, key);
        if (!back || back.size !== f.size) throw new Error('The device did not keep the file. Is it out of storage?');
      }
      saved++;
    }
    return { saved, skipped };
  }

  async function remove(book) {
    if (book.multi) { for (const k of await allKeys(book)) await del(book, k); }
    else await del(book, book.key);
  }

  /* Open a stored blob book with pdf.js, reading only the byte ranges it needs. */
  async function openPdf(book, pdfjsLib) {
    const blob = await get(book, book.key);
    if (!blob) return null;
    if (!(blob instanceof Blob)) return pdfjsLib.getDocument({ data: new Uint8Array(blob) }).promise;
    const first = new Uint8Array(await blob.slice(0, Math.min(blob.size, 1 << 16)).arrayBuffer());
    const t = new pdfjsLib.PDFDataRangeTransport(blob.size, first);
    t.requestDataRange = (begin, end) => {
      blob.slice(begin, end).arrayBuffer().then(b => t.onDataRange(begin, new Uint8Array(b)));
    };
    return pdfjsLib.getDocument({ range: t, length: blob.size, disableAutoFetch: true, disableStream: true, rangeChunkSize: 1 << 18, isEvalSupported: false }).promise;
  }

  async function storageInfo() {
    try {
      const e = await navigator.storage.estimate();
      const persisted = navigator.storage.persisted ? await navigator.storage.persisted() : false;
      return { usage: e.usage || 0, quota: e.quota || 0, persisted };
    } catch (err) { return null; }
  }

  window.StudyBooks = { BOOKS, byId: id => BOOKS.find(b => b.id === id), status, addFiles, remove, openPdf, storageInfo, OCHEM_NAMES };
})();
