/* Quantum Workbench — main app logic */
(function () {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const main = $('#main');

/* ---------- data ---------- */
function parseHints() {
  for (const t of QM._raw || []) {
    let cur = null;
    for (const raw of t.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      const m = line.match(/^@(\S+)\s*\|\s*(.*)$/);
      if (m) { cur = { topic: m[2], hint: '', steps: [], answer: '' }; QM.hints[m[1]] = cur; continue; }
      if (!cur) continue;
      if (line.startsWith('H:')) cur.hint = line.slice(2).trim();
      else if (line.startsWith('S:')) cur.steps.push(line.slice(2).trim());
      else if (line.startsWith('A:')) cur.answer = line.slice(2).trim();
    }
  }
}
parseHints();
const chapters = QM.chapters;
const chMap = Object.fromEntries(chapters.map(c => [c.id, c]));
const secTitle = Object.fromEntries(QM.sections.map(s => [s[0], s[1]]));
const secPage = Object.fromEntries(QM.sections.map(s => [s[0], s[2]]));
const problems = QM.problemIndex.map(([id, page, sec]) => ({ id, page, sec, ch: id.split('.')[0], ...(QM.hints[id] || { topic: '', hint: '', steps: [], answer: '' }) }));
const pMap = Object.fromEntries(problems.map(p => [p.id, p]));
const byCh = {}; problems.forEach(p => (byCh[p.ch] = byCh[p.ch] || []).push(p));

/* ---------- storage ---------- */
const KEY = 'qm-workbench-v1';
let store = { p: {}, last: null, theme: null, days: {} };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) store = Object.assign(store, s); } catch (e) {}
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
const st = id => store.p[id] || (store.p[id] = { s: 'todo', star: false, notes: '', rev: 0 });
function setStatus(id, s) {
  const r = st(id); const was = r.s; r.s = s; r.t = Date.now();
  if (s === 'solved' && was !== 'solved') { const d = new Date().toISOString().slice(0, 10); store.days[d] = (store.days[d] || 0) + 1; }
  save();
}
function counts(list) {
  const c = { solved: 0, working: 0, stuck: 0, todo: 0, total: list.length };
  list.forEach(p => c[(store.p[p.id] || {}).s || 'todo']++);
  return c;
}
function streak() {
  let n = 0; const d = new Date();
  for (;;) { const k = d.toISOString().slice(0, 10); if (store.days[k]) { n++; d.setDate(d.getDate() - 1); } else break; }
  return n;
}

/* ---------- theme ---------- */
function applyTheme() { if (store.theme) document.documentElement.dataset.theme = store.theme; else delete document.documentElement.dataset.theme; }
applyTheme();
$('#themeBtn').onclick = () => {
  const dark = store.theme ? store.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  store.theme = dark ? 'light' : 'dark'; save(); applyTheme();
};
$('#exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(store, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'quantum-workbench-progress-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
  toast('Progress saved to your Downloads');
};
$('#importIn').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const s = JSON.parse(await f.text()); if (!s.p) throw 0; store = Object.assign({ p: {}, days: {} }, s); save(); toast('Progress restored'); route(); }
  catch (err) { toast('That file is not a Quantum Workbench backup'); }
};
$('#menuBtn').onclick = () => $('#side').classList.toggle('open');

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); }
function math(el) {
  if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
}
function tex(s, display) { try { return katex.renderToString(s, { displayMode: !!display, throwOnError: false }); } catch (e) { return esc(s); } }

/* ---------- PDF ---------- */
const PDF_NAME = 'Introduction to Quantum Mechanics.pdf';
let pdfDoc = null, pdfLoading = null;
async function setupWorker() {
  // Bundled locally in vendor/ so the app works offline.
  const url = 'vendor/pdf.worker.min.js';
  try {
    const code = await (await fetch(url)).text();
    pdfjsLib.GlobalWorkerOptions.workerPort = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
  } catch (e) { pdfjsLib.GlobalWorkerOptions.workerSrc = url; }
}
function idb() {
  return new Promise((res, rej) => { const r = indexedDB.open('qm-workbench', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
}
async function idbGet(k) { try { const db = await idb(); return await new Promise(r => { const q = db.transaction('files').objectStore('files').get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(null); }); } catch (e) { return null; } }
async function idbPut(k, v) { try { const db = await idb(); db.transaction('files', 'readwrite').objectStore('files').put(v, k); } catch (e) {} }
async function loadPdf() {
  if (pdfDoc) return pdfDoc;
  if (pdfLoading) return pdfLoading;
  if (!window.pdfjsLib) throw new Error('pdf.js could not load (are you offline?)');
  pdfLoading = (async () => {
    await setupWorker();
    let data = null;
    try { const r = await fetch('../' + encodeURIComponent(PDF_NAME)); if (r.ok) data = await r.arrayBuffer(); } catch (e) {}
    if (!data) { const saved = await idbGet('book'); if (saved) data = saved; }
    if (!data) { pdfLoading = null; throw new Error('need-file'); }
    pdfDoc = await pdfjsLib.getDocument({ data: new Uint8Array(data.slice ? data.slice(0) : data) }).promise;
    return pdfDoc;
  })();
  try { return await pdfLoading; } catch (e) { pdfLoading = null; throw e; }
}
$('#pdfIn').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  const buf = await f.arrayBuffer(); await idbPut('book', buf);
  pdfDoc = null; pdfLoading = null; toast('Book loaded — it will be remembered on this device'); route();
};
function needBookHTML() {
  return `<div class="drop"><h3>Open your copy of the book</h3>
  <p class="muted">The app shows each problem straight from your PDF. If you launched with <b>Start Quantum Workbench</b>, this happens automatically.
  Otherwise pick <span class="mono">${esc(PDF_NAME)}</span> once — it's stored only in this browser.</p>
  <button class="btn primary" onclick="document.getElementById('pdfIn').click()">Choose PDF…</button></div>`;
}
/* Continuous view of the WHOLE book: every page has a placeholder you can scroll to,
   and only the pages near the screen are drawn (keeps iPad memory low).
   Returns a controller { goTo(n), current() }. onPage(n) fires as you scroll. */
let renderToken = 0;
async function renderPages(container, first, _unused, scale, findText, onPage) {
  const token = ++renderToken;
  container.onscroll = null;
  container.innerHTML = '<div class="muted" style="padding:30px">Loading book…</div>';
  let doc;
  try { doc = await loadPdf(); } catch (e) { container.innerHTML = e.message === 'need-file' ? needBookHTML() : `<div class="drop">${esc(e.message)}</div>`; return null; }
  if (token !== renderToken) return null;
  const N = doc.numPages;
  first = Math.max(1, Math.min(N, first | 0));
  const p0 = await doc.getPage(first);
  if (token !== renderToken) return null;
  if (container.clientWidth < 760) scale = Math.min(scale, (container.clientWidth - 30) / p0.getViewport({ scale: 1 }).width);
  const base = p0.getViewport({ scale });
  container.innerHTML = '';
  const divs = [];
  for (let n = 1; n <= N; n++) {
    const div = document.createElement('div'); div.className = 'pg'; div.dataset.n = n;
    div.style.cssText = `width:${base.width}px;height:${base.height}px;flex:none;background:#fff;border-radius:4px;opacity:.97`;
    container.appendChild(div); divs.push(div);
  }
  const drawn = new Map();   // n -> {cv, task}
  let target = null;
  async function draw(n) {
    if (drawn.has(n)) return;
    const entry = { cv: null, task: null }; drawn.set(n, entry);
    try {
      const page = await doc.getPage(n);
      if (token !== renderToken || drawn.get(n) !== entry) return;
      const css = page.getViewport({ scale });
      const vp = page.getViewport({ scale: scale * Math.min(window.devicePixelRatio || 1, 2) });
      const div = divs[n - 1];
      div.style.width = css.width + 'px'; div.style.height = css.height + 'px';
      const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
      cv.style.width = css.width + 'px'; cv.style.height = css.height + 'px';
      entry.cv = cv; div.prepend(cv);
      entry.task = page.render({ canvasContext: cv.getContext('2d'), viewport: vp });
      await entry.task.promise;
      if (findText && n === first && !target) {
        const items = (await page.getTextContent()).items;
        const re = new RegExp('Problem\\s*' + findText.replace('.', '\\.') + '(?!\\d)');
        for (let i = 0; i < items.length; i++) {
          const s = items[i].str + (items[i + 1] ? items[i + 1].str : '') + (items[i + 2] ? items[i + 2].str : '');
          if (re.test(s)) {
            const y = css.height - items[i].transform[5] * scale;
            const mk = document.createElement('div'); mk.className = 'mark';
            mk.style.top = (y - 14) + 'px'; mk.style.height = '22px'; div.appendChild(mk);
            target = { div, y };
            container.scrollTop = div.offsetTop + y - 60;
            break;
          }
        }
      }
    } catch (e) { if (!e || e.name !== 'RenderingCancelledException') console.warn(e); }
  }
  function drop(n) {
    const e = drawn.get(n); if (!e) return;
    e.task && e.task.cancel();
    if (e.cv) { e.cv.width = e.cv.height = 0; e.cv.remove(); }
    drawn.delete(n);
  }
  function pageAt(y) {
    let lo = 0, hi = N - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (divs[m].offsetTop <= y) lo = m; else hi = m - 1; }
    return lo + 1;
  }
  const current = () => pageAt(container.scrollTop + container.clientHeight * 0.3);
  let ut = 0, last = 0;
  function update() {
    clearTimeout(ut);
    ut = setTimeout(() => {
      if (token !== renderToken) return;
      const a = pageAt(container.scrollTop - 400), b = pageAt(container.scrollTop + container.clientHeight + 400);
      for (let n = a; n <= b; n++) draw(n);
      for (const n of [...drawn.keys()]) if (n < a - 1 || n > b + 1) drop(n);
      const c = current();
      if (c !== last) { last = c; onPage && onPage(c); }
    }, 50);
  }
  container.onscroll = update;
  const goTo = n => { n = Math.max(1, Math.min(N, n)); container.scrollTop = divs[n - 1].offsetTop - 14; update(); };
  goTo(first);
  return { goTo, current, numPages: N };
}

/* ---------- navigation ---------- */
function buildNav() {
  const cur = location.hash || '#/';
  const item = (href, html) => `<button data-h="${href}" class="${cur === href || (href !== '#/' && cur.startsWith(href + '/')) ? 'on' : ''}">${html}</button>`;
  let h = item('#/', '<span class="num">⌂</span>Dashboard') + item('#/problems', '<span class="num">✎</span>All problems') +
    item('#/book', '<span class="num">❐</span>Read the book') + item('#/tools', '<span class="num">ƒ</span>Tools & solvers') +
    item('#/formulas', '<span class="num">Σ</span>Formula sheet');
  let part = '';
  for (const c of chapters) {
    if (c.part !== part) { part = c.part; h += `<div class="grp">${esc(part)}</div>`; }
    const k = counts(byCh[c.id] || []);
    h += item('#/ch/' + c.id, `<span class="num">${c.id}</span>${esc(c.title)}<span class="mini">${k.solved}/${k.total}</span>`);
  }
  $('#nav').innerHTML = h;
  $('#nav').querySelectorAll('button').forEach(b => b.onclick = () => { location.hash = b.dataset.h; $('#side').classList.remove('open'); });
}

function route() {
  const h = (location.hash || '#/').slice(1).split('/').filter(Boolean);
  buildNav();
  main.scrollTop = 0;
  if (!h.length) return viewDash();
  if (h[0] === 'ch') return viewChapter(h[1]);
  if (h[0] === 'p') return viewProblem(decodeURIComponent(h[1]));
  if (h[0] === 'problems') return viewAll();
  if (h[0] === 'book') return viewBook(+h[1] || null);
  if (h[0] === 'tools') return QMTools.view(main, h[1]);
  if (h[0] === 'formulas') return viewFormulas();
  viewDash();
}
window.addEventListener('hashchange', route);

function progressBar(k) {
  const w = x => (100 * x / Math.max(1, k.total)).toFixed(2) + '%';
  return `<div class="bar"><i class="s" style="width:${w(k.solved)}"></i><i class="w" style="width:${w(k.working)}"></i><i class="k" style="width:${w(k.stuck)}"></i></div>`;
}
function pItem(p) {
  const r = store.p[p.id] || {};
  return `<button class="pitem" data-p="${p.id}"><span class="dot ${r.s || ''}"></span><span><span class="id">${p.id}</span>${r.star ? ' <span class="star">★</span>' : ''}<div class="t">${esc(p.topic || 'Problem ' + p.id)}</div></span></button>`;
}
function bindItems(el) { el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => location.hash = '#/p/' + b.dataset.p); }
function nextUnsolved(after) {
  const i = after ? problems.findIndex(p => p.id === after) : -1;
  for (let k = 1; k <= problems.length; k++) { const p = problems[(i + k) % problems.length]; if ((store.p[p.id] || {}).s !== 'solved') return p; }
  return null;
}

/* ---------- views ---------- */
function viewDash() {
  const k = counts(problems);
  const last = store.last && pMap[store.last];
  const nxt = nextUnsolved(store.last);
  const stuck = problems.filter(p => (store.p[p.id] || {}).s === 'stuck');
  const starred = problems.filter(p => (store.p[p.id] || {}).star);
  main.innerHTML = `<div class="wrap">
    <h1>Your quantum mechanics workbench</h1>
    <p class="sub">${problems.length} problems from the book, each with a hint, a step-by-step plan and an answer check. Work through them with the book open beside you.</p>
    <div class="grid g4">
      <div class="card stat"><b>${k.solved}</b><span>solved of ${k.total}</span></div>
      <div class="card stat"><b>${k.working}</b><span>in progress</span></div>
      <div class="card stat"><b>${k.stuck}</b><span>marked stuck</span></div>
      <div class="card stat"><b>${streak()}</b><span>day streak</span></div>
    </div>
    <div class="card" style="margin-top:14px">${progressBar(k)}
      <div class="row" style="margin-top:14px">
        ${last ? `<button class="btn primary" data-go="#/p/${last.id}">Continue with ${last.id}</button>` : `<button class="btn primary" data-go="#/p/1.1">Start with Problem 1.1</button>`}
        ${nxt ? `<button class="btn" data-go="#/p/${nxt.id}">Next unsolved: ${nxt.id}</button>` : ''}
        <button class="btn" id="randBtn">🎲 Random unsolved problem</button>
      </div>
    </div>
    <h2>Chapters</h2>
    <div class="grid g3">${chapters.map(c => { const kk = counts(byCh[c.id] || []); return `<button class="card" style="text-align:left;cursor:pointer" data-go="#/ch/${c.id}">
      <div class="row" style="justify-content:space-between"><span class="pill">${c.id === 'A' ? 'Appendix' : 'Chapter ' + c.id}</span><span class="muted" style="font-size:13px">${kk.solved}/${kk.total}</span></div>
      <h3 style="margin:10px 0 10px">${esc(c.title)}</h3>${progressBar(kk)}</button>`; }).join('')}</div>
    ${stuck.length ? `<h2>Marked stuck — revisit these</h2><div class="plist" id="stk">${stuck.map(pItem).join('')}</div>` : ''}
    ${starred.length ? `<h2>Starred</h2><div class="plist" id="str">${starred.map(pItem).join('')}</div>` : ''}
    <h2>How to use this</h2>
    <div class="card"><ul class="tk">
      <li>Open a problem: the book page appears on the left with the problem marked; your workspace is on the right.</li>
      <li>Try it yourself first. Reveal the <b>hint</b>, then <b>steps</b> one at a time, and only then the <b>answer check</b>.</li>
      <li>Write your work in the notes box (LaTeX between <span class="mono">$…$</span> renders live). Notes are saved automatically.</li>
      <li>Use <b>Tools</b> for plotting transcendental equations, numerical eigenvalues ("wag the dog", matrix method), matrices, and a JavaScript sandbox for the computer problems.</li>
      <li>Shortcuts on a problem page: <span class="kbd">←</span>/<span class="kbd">→</span> previous/next problem, <span class="kbd">H</span> reveal next hint, <span class="kbd">S</span> mark solved.</li>
      <li>Progress is saved in this browser. Use <b>Backup</b> in the sidebar to keep a copy.</li>
    </ul></div>
  </div>`;
  main.querySelectorAll('[data-go]').forEach(b => b.onclick = () => location.hash = b.dataset.go);
  bindItems(main);
  $('#randBtn').onclick = () => { const u = problems.filter(p => (store.p[p.id] || {}).s !== 'solved'); if (u.length) location.hash = '#/p/' + u[Math.floor(Math.random() * u.length)].id; };
}

function viewChapter(id) {
  const c = chMap[id]; if (!c) return viewDash();
  const list = byCh[id] || [];
  const k = counts(list);
  const secs = QM.sections.filter(s => s[0].split('.')[0] === id && s[0].includes('.'));
  const secCount = {}; list.forEach(p => secCount[p.sec] = (secCount[p.sec] || 0) + 1);
  main.innerHTML = `<div class="wrap">
    <span class="pill">${esc(c.part)}</span>
    <h1 style="margin-top:8px">${id === 'A' ? '' : id + '. '}${esc(c.title)}</h1>
    <div style="max-width:780px;margin:10px 0 18px">${progressBar(k)}<div class="muted" style="font-size:13px;margin-top:6px">${k.solved} solved · ${k.working} in progress · ${k.stuck} stuck · ${k.total} problems</div></div>
    <div class="card"><h3>The big picture</h3><div class="math">${c.big}</div></div>
    <div class="grid g2" style="margin-top:14px">
      <div class="card"><h3>Problem-solving toolkit</h3><ul class="tk math">${c.toolkit.map(t => `<li>${t}</li>`).join('')}</ul></div>
      <div class="card"><h3>Sections</h3><div class="seclist">${secs.map(s => `<div><span class="sn">${s[0].endsWith('.F') ? '★' : s[0]}</span><button data-page="${s[2]}">${esc(s[1])}</button>${secCount[s[0]] ? `<span class="cnt">${secCount[s[0]]}</span>` : ''}</div>`).join('')}</div></div>
    </div>
    <h2>Key equations</h2>
    <div class="card">${c.formulas.map(f => `<div class="formula"><div class="n">${esc(f[0])}</div><div class="m">${tex(f[1], true)}</div></div>`).join('')}</div>
    <h2>Problems</h2>
    <div class="chips" id="flt" style="margin-bottom:12px">${['all', 'todo', 'working', 'stuck', 'solved', 'starred'].map(f => `<button class="chip${f === 'all' ? ' on' : ''}" data-f="${f}">${f[0].toUpperCase() + f.slice(1)}</button>`).join('')}</div>
    <div id="plistWrap"></div>
  </div>`;
  math(main);
  main.querySelectorAll('[data-page]').forEach(b => b.onclick = () => location.hash = '#/book/' + b.dataset.page);
  const draw = f => {
    const groups = {};
    list.filter(p => { const r = store.p[p.id] || {}; return f === 'all' || (f === 'starred' ? r.star : (r.s || 'todo') === f); })
      .forEach(p => (groups[p.sec] = groups[p.sec] || []).push(p));
    const order = Object.keys(groups);
    $('#plistWrap').innerHTML = order.length ? order.map(s => `<h3 style="margin:18px 0 8px;color:var(--muted);font-weight:600">${s.includes('.') ? (s.endsWith('.F') ? '' : s + ' ') + esc(secTitle[s] || '') : 'Chapter introduction'}</h3><div class="plist">${groups[s].map(pItem).join('')}</div>`).join('') : '<p class="muted">Nothing here yet.</p>';
    bindItems($('#plistWrap'));
  };
  $('#flt').querySelectorAll('.chip').forEach(b => b.onclick = () => { $('#flt').querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.f); });
  draw('all');
}

function viewAll() {
  main.innerHTML = `<div class="wrap"><h1>All problems</h1><p class="sub">Search by number or topic.</p>
    <div class="row" style="margin-bottom:14px"><input type="search" id="q" placeholder="e.g. 4.15, hydrogen, harmonic oscillator, spin" style="flex:1;min-width:240px">
    <select id="fs"><option value="all">Any status</option><option value="todo">Not started</option><option value="working">In progress</option><option value="stuck">Stuck</option><option value="solved">Solved</option><option value="starred">Starred</option></select></div>
    <div class="plist" id="pl"></div></div>`;
  const draw = () => {
    const q = $('#q').value.trim().toLowerCase(), f = $('#fs').value;
    const res = problems.filter(p => {
      const r = store.p[p.id] || {};
      if (f !== 'all' && (f === 'starred' ? !r.star : (r.s || 'todo') !== f)) return false;
      if (!q) return true;
      return p.id.toLowerCase().startsWith(q) || (p.topic + ' ' + (secTitle[p.sec] || '') + ' ' + (r.notes || '')).toLowerCase().includes(q);
    });
    $('#pl').innerHTML = res.slice(0, 500).map(pItem).join('') || '<p class="muted">No matches.</p>';
    bindItems($('#pl'));
  };
  $('#q').oninput = draw; $('#fs').onchange = draw; draw(); $('#q').focus();
}

function viewFormulas() {
  main.innerHTML = `<div class="wrap"><h1>Formula sheet</h1><p class="sub">Key results from every chapter, plus constants and integrals you'll reach for constantly.</p>
    <h2>Physical constants</h2><div class="card"><div class="grid g3">${QM.constants.map(c => `<div>${tex(c[0])} = ${tex(c[1])} <span class="muted">${esc(c[2])}</span></div>`).join('')}</div></div>
    <h2>Handy integrals</h2><div class="card">${QM.integrals.map(i => `<div class="formula" style="grid-template-columns:1fr"><div class="m">${tex(i, true)}</div></div>`).join('')}</div>
    ${chapters.map(c => `<h2>${c.id === 'A' ? '' : c.id + '. '}${esc(c.title)}</h2><div class="card">${c.formulas.map(f => `<div class="formula"><div class="n">${esc(f[0])}</div><div class="m">${tex(f[1], true)}</div></div>`).join('')}</div>`).join('')}
  </div>`;
}

let bookPage = 26, bookScale = 1.3;
function viewBook(page) {
  if (page) bookPage = page;
  main.innerHTML = `<div class="pv" style="grid-template-columns:1fr"><div class="book" style="height:100vh">
    <div class="toolbar">
      <button class="btn sm" id="bp">◀</button><input type="number" id="bn" value="${bookPage}" style="width:76px"><button class="btn sm" id="bx">▶</button>
      <span class="muted" style="font-size:13px" id="bt"></span>
      <select id="bsec" style="max-width:320px"><option value="">Jump to section…</option>${QM.sections.map(s => `<option value="${s[2]}">${s[0].endsWith('.F') ? '' : s[0] + ' '}${esc(s[1])}</option>`).join('')}</select>
      <span class="sp"></span><button class="btn sm" id="zo">−</button><button class="btn sm" id="zi">+</button>
    </div><div class="pdfwrap" id="pw"></div></div></div>`;
  let view = null;
  const label = n => { bookPage = n; $('#bn').value = n; history.replaceState(null, '', '#/book/' + n); $('#bt').textContent = 'book p. ' + (n - 13); };
  const open = () => renderPages($('#pw'), bookPage, 0, bookScale, null, label).then(v => { view = v; });
  const go = n => { n = Math.max(1, n | 0); label(n); if (view) view.goTo(n); else open(); };
  const cur = () => view ? view.current() : bookPage;
  $('#bp').onclick = () => go(cur() - 1); $('#bx').onclick = () => go(cur() + 1);
  $('#bn').onchange = () => go(+$('#bn').value);
  $('#bsec').onchange = () => { if ($('#bsec').value) go(+$('#bsec').value); };
  const zoom = f => { bookScale *= f; bookPage = cur(); view = null; open(); };
  $('#zi').onclick = () => zoom(1.15); $('#zo').onclick = () => zoom(1 / 1.15);
  label(bookPage); open();
}

let probScale = 1.25;
function viewProblem(id) {
  const p = pMap[id]; if (!p) return viewDash();
  store.last = id; save();
  const r = st(id);
  const idx = problems.indexOf(p);
  const prev = problems[idx - 1], next = problems[idx + 1];
  const c = chMap[p.ch];
  const total = 1 + p.steps.length + (p.answer ? 1 : 0);
  main.innerHTML = `<div class="pv">
    <div class="book">
      <div class="toolbar">
        <b>Problem ${p.id}</b><span class="muted" style="font-size:13px">PDF p. ${p.page} · book p. ${p.page - 13}</span>
        <span class="sp"></span>
        <button class="btn sm" id="pgUp" title="Previous page">▲ page</button><button class="btn sm" id="pgDn" title="Next page">▼ page</button>
        <button class="btn sm" id="zo">−</button><button class="btn sm" id="zi">+</button>
      </div>
      <div class="pdfwrap" id="pw"></div>
    </div>
    <div class="side">
      <div class="row" style="justify-content:space-between">
        <a href="#/ch/${p.ch}" style="font-size:13px;text-decoration:none">← ${p.ch === 'A' ? 'Appendix' : 'Chapter ' + p.ch}: ${esc(c.title)}</a>
        <span class="row"><button class="btn sm" id="prv" ${prev ? '' : 'disabled'}>◀ ${prev ? prev.id : ''}</button><button class="btn sm" id="nxt" ${next ? '' : 'disabled'}>${next ? next.id : ''} ▶</button></span>
      </div>
      <h1 style="margin-top:14px">Problem ${p.id} <button id="starBtn" class="btn sm" title="Star">${r.star ? '<span class="star">★</span>' : '☆'}</button></h1>
      <div class="math" style="font-weight:600;font-size:16px">${p.topic ? esc(p.topic) : ''}</div>
      <div class="muted" style="font-size:13px;margin:4px 0 14px">${p.sec.includes('.') ? (p.sec.endsWith('.F') ? 'Further problems' : '§' + p.sec + ' ' + esc(secTitle[p.sec] || '')) : ''}</div>
      <div class="status" id="stat">${[['todo', 'Not started'], ['working', 'Working on it'], ['stuck', 'Stuck'], ['solved', 'Solved ✓']].map(([k, l]) => `<button data-s="${k}" class="${k}${r.s === k ? ' on' : ''}">${l}</button>`).join('')}</div>
      <h2 style="margin-top:22px">Guided help <span class="muted" style="font-size:13px;font-weight:400" id="revInfo"></span></h2>
      <div id="rv"></div>
      <div class="row" style="margin-top:6px"><button class="btn" id="revNext">Reveal next</button><button class="btn sm" id="revHide">Hide all</button></div>
      <h2>Your work</h2>
      <textarea id="notes" rows="9" placeholder="Work it out here. Use $\\psi(x)$ for inline math and $$\\int_0^a |\\psi|^2dx = 1$$ for display math.">${esc(r.notes || '')}</textarea>
      <div class="notes-prev" id="np"></div>
      <h2>Related</h2>
      <div class="row"><button class="btn sm" data-go="#/ch/${p.ch}">Chapter ${p.ch} summary & equations</button>
        ${p.sec.includes('.') && secPage[p.sec] ? `<button class="btn sm" data-go="#/book/${secPage[p.sec]}">Read §${p.sec.endsWith('.F') ? 'Further' : p.sec}</button>` : ''}
        <button class="btn sm" data-go="#/tools">Open tools</button></div>
    </div></div>`;
  const pw = $('#pw');
  let first = p.page, view = null;
  const draw = () => renderPages(pw, first, 0, probScale, first === p.page ? p.id : null).then(v => { view = v; });
  draw();
  const step = d => { if (view) view.goTo(view.current() + d); };
  $('#pgUp').onclick = () => step(-1);
  $('#pgDn').onclick = () => step(1);
  const zoom = f => { probScale *= f; if (view) first = view.current(); view = null; draw(); };
  $('#zi').onclick = () => zoom(1.15);
  $('#zo').onclick = () => zoom(1 / 1.15);
  if (prev) $('#prv').onclick = () => location.hash = '#/p/' + prev.id;
  if (next) $('#nxt').onclick = () => location.hash = '#/p/' + next.id;
  main.querySelectorAll('[data-go]').forEach(b => b.onclick = () => location.hash = b.dataset.go);
  $('#starBtn').onclick = () => { r.star = !r.star; save(); $('#starBtn').innerHTML = r.star ? '<span class="star">★</span>' : '☆'; };
  $('#stat').querySelectorAll('button').forEach(b => b.onclick = () => {
    setStatus(id, b.dataset.s);
    $('#stat').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    buildNav();
    if (b.dataset.s === 'solved') toast(next ? `Nice! Next up: ${next.id} (press →)` : 'Nice work!');
  });
  // reveals
  const blocks = [];
  if (p.hint) blocks.push(['Hint', p.hint, '']);
  p.steps.forEach((s, i) => blocks.push(['Step ' + (i + 1), s, '']));
  if (p.answer) blocks.push(['Answer check', p.answer, 'ans']);
  if (!blocks.length) blocks.push(['Hint', 'Re-read the relevant section and identify which equations from the Key equations list apply.', '']);
  const rv = $('#rv');
  const drawRev = () => {
    rv.innerHTML = blocks.map((b, i) => {
      const open = i < r.rev;
      return `<div class="reveal ${b[2]} ${open ? 'open' : 'locked'}" data-i="${i}"><div class="hd"><span class="k">${b[0]}</span>${open ? '' : `<span class="muted" style="font-weight:400;font-size:13px">${i === r.rev ? 'click to reveal' : 'locked'}</span>`}</div><div class="bd">${open ? b[1] : ''}</div></div>`;
    }).join('');
    math(rv);
    $('#revInfo').textContent = `${Math.min(r.rev, blocks.length)} of ${blocks.length} revealed`;
    $('#revNext').disabled = r.rev >= blocks.length;
    rv.querySelectorAll('.reveal').forEach(el => el.querySelector('.hd').onclick = () => {
      const i = +el.dataset.i; if (i === r.rev) { revealNext(); }
    });
  };
  const revealNext = () => {
    if (r.rev >= blocks.length) return;
    if (blocks[r.rev][2] === 'ans' && !confirm('Reveal the answer check? Try to finish first — then use it to verify.')) return;
    r.rev++; if (r.s === 'todo') { setStatus(id, 'working'); $('#stat').querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.s === 'working')); buildNav(); }
    save(); drawRev();
  };
  $('#revNext').onclick = revealNext;
  $('#revHide').onclick = () => { r.rev = 0; save(); drawRev(); };
  drawRev();
  // notes
  const ta = $('#notes'), np = $('#np');
  const prevNotes = () => { np.textContent = ta.value; math(np); };
  let nt; ta.oninput = () => { r.notes = ta.value; clearTimeout(nt); nt = setTimeout(() => { save(); prevNotes(); }, 350); };
  prevNotes();
  document.onkeydown = e => {
    if (!location.hash.startsWith('#/p/')) return;
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight' && next) location.hash = '#/p/' + next.id;
    else if (e.key === 'ArrowLeft' && prev) location.hash = '#/p/' + prev.id;
    else if (e.key.toLowerCase() === 'h') revealNext();
    else if (e.key.toLowerCase() === 's') main.querySelector('#stat [data-s="solved"]').click();
  };
}

QM.app = { toast, tex, math, esc };
route();
})();
