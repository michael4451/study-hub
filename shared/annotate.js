/* Drawing, sticky notes and bookmarks on book pages – shared by every reader in Study Hub.
   Everything is saved on this device (localStorage "studyhub-notes.<book>") and is part of the hub's backup file.

   const notes = StudyNotes.attach({
     book: 'bioc-a',                 // which book the marks belong to
     bar: element,                   // toolbar: the ✏️ 📝 🔖 📑 buttons are added here
     current: () => pageNumber,      // page you are looking at
     goTo: n => { … },               // open a page
     label: n => 'p. ' + n,          // optional: how to name a page in lists
   });
   notes.decorate(pageEl, n);        // call whenever a page element shows page n (safe to call often)
   notes.refresh();                  // after the current page changed (updates the bookmark button)
   notes.detach();
   StudyNotes.drawing                // true while the pen is out (readers skip swipe-to-turn then)

   Page coordinates: x and y are in units of 1/1000 of the page WIDTH, so marks stay put at any zoom. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const PENS = { pen: [['#1b1f27', 'Black'], ['#2f6fde', 'Blue'], ['#d64545', 'Red'], ['#1f9d61', 'Green']], hl: [['#ffd400', 'Yellow'], ['#6ee07a', 'Green'], ['#ff7eb6', 'Pink'], ['#5cc8ff', 'Blue']] };
  const SIZES = { pen: [2, 3.5, 6], hl: [14, 22, 32] };
  let css = false;
  function addCSS() {
    if (css) return; css = true;
    const s = document.createElement('style');
    s.textContent = `
.sn-layer{position:absolute;inset:0;z-index:3;pointer-events:none}
.sn-layer svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.sn-layer.draw{pointer-events:auto;touch-action:none;cursor:crosshair}
.sn-layer.place{pointer-events:auto;cursor:copy}
.sn-pin{position:absolute;transform:translate(-50%,-100%);pointer-events:auto;cursor:pointer;font-size:24px;line-height:1;filter:drop-shadow(0 1px 2px rgba(0,0,0,.45));user-select:none;-webkit-user-select:none;background:none;border:0;padding:4px}
.sn-pin:hover{transform:translate(-50%,-100%) scale(1.15)}
.sn-flag{position:absolute;top:-2px;right:14px;z-index:4;font-size:26px;pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4))}
.sn-btn.on{background:#3b5bdb !important;color:#fff !important;border-color:#3b5bdb !important}
.sn-tools{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9000;display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;max-width:calc(100vw - 24px);background:#1c1f26;color:#eef0f4;padding:8px 10px;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.4);font:14px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}
.sn-tools button{appearance:none;border:1px solid #3a3f4b;background:#272b34;color:#eef0f4;border-radius:10px;min-width:38px;height:38px;padding:0 9px;font:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px}
.sn-tools button.on{border-color:#fff;box-shadow:0 0 0 2px #7c95ff}
.sn-tools .sw{width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,255,255,.7)}
.sn-tools .sep{width:1px;height:26px;background:#3a3f4b;margin:0 2px}
.sn-tools .dot{display:inline-block;border-radius:50%;background:#eef0f4}
.sn-toast{position:fixed;left:50%;top:calc(80px + env(safe-area-inset-top));transform:translateX(-50%);z-index:9001;background:#1c1f26;color:#fff;padding:9px 16px;border-radius:12px;font:600 14px -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.sn-modal{position:fixed;inset:0;z-index:9100;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px}
.sn-card{background:#1c1f26;color:#eef0f4;border-radius:16px;padding:16px;width:min(520px,100%);box-shadow:0 20px 60px rgba(0,0,0,.5);font:15px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}
.sn-card h3{margin:0 0 10px;font-size:16px}
.sn-card textarea,.sn-card input{width:100%;box-sizing:border-box;background:#272b34;color:#eef0f4;border:1px solid #3a3f4b;border-radius:10px;padding:10px;font:inherit}
.sn-card textarea{min-height:160px;resize:vertical}
.sn-row{display:flex;gap:8px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap}
.sn-row .grow{flex:1}
.sn-card button,.sn-panel button{appearance:none;border:1px solid #3a3f4b;background:#272b34;color:#eef0f4;border-radius:10px;padding:8px 14px;font:inherit;cursor:pointer}
.sn-card button.pri{background:#3b5bdb;border-color:#3b5bdb;font-weight:600}
.sn-card button.del{color:#ff8a8a}
.sn-panel{position:fixed;top:0;right:0;bottom:0;z-index:9050;width:min(380px,92vw);background:#1c1f26;color:#eef0f4;box-shadow:-10px 0 40px rgba(0,0,0,.4);display:flex;flex-direction:column;font:14.5px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;padding-top:env(safe-area-inset-top)}
.sn-panel header,.sn-panel .sn-ph{position:static;display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2e333e;background:none}
.sn-tabs{display:flex;gap:4px;padding:10px 14px 0}
.sn-tabs button{flex:1;padding:7px 6px;font-size:13px}
.sn-tabs button.on{background:#3b5bdb;border-color:#3b5bdb}
.sn-list{flex:1;overflow:auto;padding:10px 14px 30px}
.sn-item{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:12px;background:#232731;margin-bottom:8px;cursor:pointer}
.sn-item:hover{background:#2a2f3b}
.sn-item .pg{flex:none;min-width:48px;font-weight:700;color:#9fb2ff}
.sn-item .tx{flex:1;min-width:0;white-space:pre-wrap;word-break:break-word}
.sn-item .act{flex:none;display:flex;gap:4px}
.sn-item .act button{padding:4px 8px;font-size:13px}
.sn-empty{color:#9aa1ad;text-align:center;padding:30px 10px}
.sn-search{margin:10px 14px 0;width:calc(100% - 28px);box-sizing:border-box;background:#272b34;color:#eef0f4;border:1px solid #3a3f4b;border-radius:10px;padding:8px 10px;font:inherit}`;
    document.head.append(s);
  }
  const E = (tag, attrs, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(attrs || {})) { if (v == null) continue; if (k.startsWith('on')) el[k] = v; else if (k === 'html') el.innerHTML = v; else el.setAttribute(k, v); } for (const c of kids.flat()) if (c != null) el.append(c.nodeType ? c : document.createTextNode(c)); return el; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let lastToast = null;
  function toast(t) { if (lastToast) lastToast.remove(); const d = lastToast = E('div', { class: 'sn-toast' }, t); document.body.append(d); setTimeout(() => d.remove(), 2200); }

  /* smooth path through points (quadratic curves via midpoints) */
  function pathD(pts) {
    if (!pts.length) return '';
    if (pts.length < 3) { const [a, b = a] = [pts[0], pts[pts.length - 1]]; return `M${a[0]} ${a[1]}L${b[0] + .01} ${b[1]}`; }
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) { const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; d += `Q${pts[i][0]} ${pts[i][1]} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }
    const l = pts[pts.length - 1]; return d + `L${l[0]} ${l[1]}`;
  }
  const enc = pts => pts.filter(p => isFinite(p[0]) && isFinite(p[1])).map(p => Math.round(p[0] * 2) / 2 + ',' + Math.round(p[1] * 2) / 2).join(' ');
  const dec = s => s ? s.split(' ').map(t => t.split(',').map(Number)).filter(p => isFinite(p[0]) && isFinite(p[1])) : [];

  const api = { drawing: false, attach };
  window.StudyNotes = api;

  function attach(o) {
    addCSS();
    const KEY = 'studyhub-notes.' + o.book;
    const label = o.label || (n => 'p. ' + n);
    let D;
    try { D = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { D = null; }
    D = Object.assign({ v: 1, bm: {}, notes: {}, ink: {} }, D || {});
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { toast('Could not save – device storage is full'); } };
    const layers = new Set();           // live page layers
    let mode = null;                    // null | 'draw' | 'place'
    let tool = 'pen', color = { pen: PENS.pen[0][0], hl: PENS.hl[0][0] }, size = { pen: 1, hl: 1 };
    try { const t = JSON.parse(localStorage.getItem('studyhub-notes.tool') || 'null'); if (t) { tool = t.tool || tool; Object.assign(color, t.color); Object.assign(size, t.size); } } catch (e) { }
    const saveTool = () => { try { localStorage.setItem('studyhub-notes.tool', JSON.stringify({ tool: tool === 'erase' ? 'pen' : tool, color, size })); } catch (e) { } };
    const undo = [];                    // [{type:'add'|'del', page, stroke}]

    /* ---------------- toolbar buttons ---------------- */
    const mkBtn = (txt, title, fn) => { const b = E('button', { class: 'sn-btn', title, type: 'button' }, txt); b.onclick = fn; return b; };
    const bDraw = mkBtn('✏️', 'Draw / highlight on the page', () => setMode(mode === 'draw' ? null : 'draw'));
    const bNote = mkBtn('📝', 'Add a note: tap where it should go on the page', () => setMode(mode === 'place' ? null : 'place'));
    const bMark = mkBtn('🔖', 'Bookmark this page', toggleBookmark);
    const bList = mkBtn('📑', 'Bookmarks, notes and drawings', openPanel);
    const group = E('span', { class: 'sn-group', style: 'display:inline-flex;gap:4px;align-items:center' }, bDraw, bNote, bMark, bList);
    o.bar.append(group);

    /* ---------------- page layers ---------------- */
    function decorate(el, n) {
      if (!el) return;
      let L = el.querySelector(':scope > .sn-layer');
      if (!L) {
        L = E('div', { class: 'sn-layer' });
        const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('preserveAspectRatio', 'none');
        L.append(svg); el.append(L);
        L._ro = new ResizeObserver(() => sizeLayer(L)); L._ro.observe(el);
        wire(L);
      }
      L._el = el;
      if (L._page !== n) { L._page = n; paint(L); }
      sizeLayer(L);
      layers.add(L);
      L.classList.toggle('draw', mode === 'draw'); L.classList.toggle('place', mode === 'place');
      flag(L);
    }
    function sizeLayer(L) {
      const w = L._el.clientWidth || 1, h = L._el.clientHeight || 1;
      const H = 1000 * h / w;
      L._H = H;
      L.firstChild.setAttribute('viewBox', `0 0 1000 ${H.toFixed(1)}`);
      L.querySelectorAll('.sn-pin').forEach(p => { p.style.left = (p._x / 10) + '%'; p.style.top = (p._y / H * 100) + '%'; });
    }
    function strokeEl(s) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', pathD(dec(s.p)));
      p.setAttribute('fill', 'none'); p.setAttribute('stroke', s.c); p.setAttribute('stroke-width', s.w);
      p.setAttribute('stroke-linecap', s.h ? 'butt' : 'round'); p.setAttribute('stroke-linejoin', 'round');
      if (s.h) { p.setAttribute('stroke-opacity', '.38'); p.style.mixBlendMode = 'multiply'; }
      p._s = s; return p;
    }
    function paint(L) {
      const svg = L.firstChild; svg.innerHTML = '';
      const hl = document.createElementNS(NS, 'g'), pen = document.createElementNS(NS, 'g');
      svg.append(hl, pen);
      for (const s of D.ink[L._page] || []) (s.h ? hl : pen).append(strokeEl(s));
      L.querySelectorAll('.sn-pin').forEach(p => p.remove());
      for (const nt of D.notes[L._page] || []) L.append(pin(L, nt));
      sizeLayer(L);
    }
    function flag(L) {
      const has = !!D.bm[L._page];
      let f = L._el.querySelector(':scope > .sn-flag');
      if (has && !f) L._el.append(E('div', { class: 'sn-flag', title: 'Bookmarked' }, '🔖'));
      if (!has && f) f.remove();
    }
    function pin(L, nt) {
      const p = E('button', { class: 'sn-pin', type: 'button', title: nt.text.slice(0, 80) }, '📝');
      p._x = nt.x; p._y = nt.y;
      p.onclick = e => { e.stopPropagation(); editNote(L._page, nt); };
      p.onpointerdown = e => e.stopPropagation();
      return p;
    }
    const pt = (L, e) => { const r = L.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1000, (e.clientY - r.top) / r.width * 1000]; };

    function wire(L) {
      let cur = null, pts = null, path = null; const active = new Set();
      L.addEventListener('pointerdown', e => {
        if (mode === 'place') { e.preventDefault(); const [x, y] = pt(L, e); setMode(null); newNote(L._page, x, y); return; }
        if (mode !== 'draw') return;
        if (!L.getBoundingClientRect().width) return;   // page not laid out yet
        active.add(e.pointerId);
        if (active.size > 1) { cancel(); return; }          // second finger: that's a pinch, not a stroke
        e.preventDefault();
        try { L.setPointerCapture(e.pointerId); } catch (er) { }
        if (tool === 'erase') { cur = 'erase'; eraseAt(L, pt(L, e)); return; }
        const s = { c: color[tool], w: SIZES[tool][size[tool]], h: tool === 'hl' ? 1 : 0, p: '' };
        pts = [pt(L, e)]; s.p = enc(pts);
        path = strokeEl(s); (s.h ? L.firstChild.firstChild : L.firstChild.lastChild).append(path);
        cur = s;
      });
      L.addEventListener('pointermove', e => {
        if (!cur || !active.has(e.pointerId)) return;
        e.preventDefault();
        if (cur === 'erase') { eraseAt(L, pt(L, e)); return; }
        let evs = e.getCoalescedEvents ? e.getCoalescedEvents() : null;   // Apple Pencil: many samples per frame
        if (!evs || !evs.length) evs = [e];
        for (const ev of evs) {
          const q = pt(L, ev), l = pts[pts.length - 1];
          if (Math.hypot(q[0] - l[0], q[1] - l[1]) < 1.2) continue;
          pts.push(q);
        }
        path.setAttribute('d', pathD(pts));
      });
      const up = e => {
        active.delete(e.pointerId);
        if (!cur) return;
        if (cur !== 'erase' && pts.length) {
          cur.p = enc(pts);
          if (!cur.p) { if (path) path.remove(); cur = null; pts = null; path = null; return; }
          (D.ink[L._page] = D.ink[L._page] || []).push(cur);
          undo.push({ type: 'add', page: L._page, stroke: cur }); save(); repaintPage(L._page, L);
        }
        cur = null; pts = null; path = null;
      };
      function cancel() { if (path) path.remove(); cur = null; pts = null; path = null; }
      L.addEventListener('pointerup', up); L.addEventListener('pointercancel', e => { active.delete(e.pointerId); cancel(); });
    }
    function eraseAt(L, [x, y]) {
      const list = D.ink[L._page]; if (!list) return;
      const r = 14;
      for (let i = list.length - 1; i >= 0; i--) {
        const s = list[i], pts = dec(s.p), rr = r + s.w / 2;
        if (pts.some(p => Math.hypot(p[0] - x, p[1] - y) < rr)) { list.splice(i, 1); undo.push({ type: 'del', page: L._page, stroke: s }); }
      }
      if (!list.length) delete D.ink[L._page];
      save(); repaintPage(L._page);
    }
    function repaintPage(n, except) { for (const L of [...layers]) { if (!L.isConnected) { layers.delete(L); continue; } if (L._page === n && L !== except) paint(L); } }
    function refreshAll() { for (const L of [...layers]) { if (!L.isConnected) { layers.delete(L); continue; } paint(L); flag(L); } }

    /* ---------------- modes & pen palette ---------------- */
    let tools = null;
    function setMode(m) {
      mode = m; api.drawing = m === 'draw';
      bDraw.classList.toggle('on', m === 'draw'); bNote.classList.toggle('on', m === 'place');
      for (const L of [...layers]) { if (!L.isConnected) { layers.delete(L); continue; } L.classList.toggle('draw', m === 'draw'); L.classList.toggle('place', m === 'place'); }
      if (tools) { tools.remove(); tools = null; }
      if (lastToast && m !== 'place') { lastToast.remove(); lastToast = null; }
      if (m === 'draw') { tools = E('div', { class: 'sn-tools' }); document.body.append(tools); drawTools(); }
      if (m === 'place') toast('Tap the page where the note should go');
    }
    function drawTools() {
      tools.innerHTML = '';
      const tb = (t, txt, title) => { const b = E('button', { type: 'button', title, class: tool === t ? 'on' : '' }, txt); b.onclick = () => { tool = t; saveTool(); drawTools(); }; return b; };
      tools.append(tb('pen', '🖊️', 'Pen'), tb('hl', '🖍️', 'Highlighter'), tb('erase', '🧽', 'Eraser – drag over a line to remove it'), E('span', { class: 'sep' }));
      if (tool !== 'erase') {
        for (const [c, name] of PENS[tool]) { const b = E('button', { type: 'button', title: name, class: color[tool] === c ? 'on' : '' }, E('span', { class: 'sw', style: `background:${c}` })); b.onclick = () => { color[tool] = c; saveTool(); drawTools(); }; tools.append(b); }
        tools.append(E('span', { class: 'sep' }));
        SIZES[tool].forEach((w, i) => { const d = tool === 'pen' ? [5, 8, 12][i] : [8, 12, 16][i]; const b = E('button', { type: 'button', title: ['Thin', 'Medium', 'Thick'][i], class: size[tool] === i ? 'on' : '' }, E('span', { class: 'dot', style: `width:${d}px;height:${d}px` })); b.onclick = () => { size[tool] = i; saveTool(); drawTools(); }; tools.append(b); });
        tools.append(E('span', { class: 'sep' }));
      }
      const u = E('button', { type: 'button', title: 'Undo' }, '↶'); u.onclick = doUndo;
      const done = E('button', { type: 'button', title: 'Stop drawing', style: 'background:#3b5bdb;border-color:#3b5bdb;font-weight:600' }, 'Done'); done.onclick = () => setMode(null);
      tools.append(u, done);
    }
    function doUndo() {
      const a = undo.pop(); if (!a) { toast('Nothing to undo'); return; }
      const list = D.ink[a.page] = D.ink[a.page] || [];
      if (a.type === 'add') { const i = list.indexOf(a.stroke); if (i >= 0) list.splice(i, 1); }
      else list.push(a.stroke);
      if (!list.length) delete D.ink[a.page];
      save(); repaintPage(a.page);
    }

    /* ---------------- notes ---------------- */
    function newNote(page, x, y) {
      const ok = v => isFinite(v) ? Math.round(v) : 500;
      const nt = { id: Date.now().toString(36), x: Math.max(0, Math.min(1000, ok(x))), y: Math.max(0, ok(y)), text: '', at: Date.now() };
      editNote(page, nt, true);
    }
    function editNote(page, nt, isNew) {
      const ta = E('textarea', { placeholder: 'Write a note to yourself…' }); ta.value = nt.text;
      const close = () => m.remove();
      const saveIt = () => {
        const t = ta.value.trim();
        const list = D.notes[page] = D.notes[page] || [];
        if (!t) { const i = list.indexOf(nt); if (i >= 0) list.splice(i, 1); }
        else { nt.text = t; nt.at = Date.now(); if (!list.includes(nt)) list.push(nt); }
        if (!list.length) delete D.notes[page];
        save(); repaintPage(page); close(); if (panel) renderPanel();
      };
      const del = E('button', { type: 'button', class: 'del' }, 'Delete');
      del.onclick = () => { if (!confirm('Delete this note?')) return; ta.value = ''; saveIt(); };
      const m = E('div', { class: 'sn-modal' }, E('div', { class: 'sn-card' },
        E('h3', {}, (isNew ? 'New note · ' : 'Note · ') + label(page)), ta,
        E('div', { class: 'sn-row' }, isNew ? null : del, E('span', { class: 'grow' }), E('button', { type: 'button', onclick: close }, 'Cancel'), E('button', { type: 'button', class: 'pri', onclick: saveIt }, 'Save'))));
      m.onclick = e => { if (e.target === m) close(); };
      ta.onkeydown = e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) saveIt(); if (e.key === 'Escape') close(); e.stopPropagation(); };
      document.body.append(m); setTimeout(() => ta.focus(), 50);
    }

    /* ---------------- bookmarks ---------------- */
    function toggleBookmark() {
      const n = o.current(); if (!n) return;
      if (D.bm[n]) { delete D.bm[n]; toast('Bookmark removed'); }
      else { D.bm[n] = { t: '', at: Date.now() }; toast('🔖 Bookmarked ' + label(n)); }
      save(); refresh(); if (panel) renderPanel();
    }
    function refresh() {
      const n = o.current();
      bMark.classList.toggle('on', !!D.bm[n]);
      bMark.title = D.bm[n] ? 'Remove the bookmark from this page' : 'Bookmark this page';
      for (const L of [...layers]) { if (!L.isConnected) { layers.delete(L); continue; } flag(L); }
    }

    /* ---------------- panel ---------------- */
    let panel = null, tab = 'bm', q = '';
    function openPanel() {
      if (panel) { panel.remove(); panel = null; return; }
      panel = E('div', { class: 'sn-panel' });
      document.body.append(panel); renderPanel();
    }
    const pages = obj => Object.keys(obj).map(Number).sort((a, b) => a - b);
    function renderPanel() {
      panel.innerHTML = '';
      const nb = pages(D.bm).length, nn = Object.values(D.notes).reduce((s, l) => s + l.length, 0), ni = pages(D.ink).length;
      const close = E('button', { type: 'button' }, '✕'); close.onclick = () => { panel.remove(); panel = null; };
      const tabs = E('div', { class: 'sn-tabs' }, [['bm', `🔖 Bookmarks (${nb})`], ['nt', `📝 Notes (${nn})`], ['ink', `✏️ Drawn (${ni})`]].map(([k, t]) => { const b = E('button', { type: 'button', class: tab === k ? 'on' : '' }, t); b.onclick = () => { tab = k; renderPanel(); }; return b; }));
      const list = E('div', { class: 'sn-list' });
      panel.append(E('div', { class: 'sn-ph' }, E('b', { style: 'flex:1' }, 'My marks in this book'), close), tabs);
      if (tab === 'nt') { const s = E('input', { class: 'sn-search', placeholder: 'Search notes…', value: q }); s.oninput = () => { q = s.value; fill(); }; s.onkeydown = e => e.stopPropagation(); panel.append(s); }
      panel.append(list);
      const go = n => { o.goTo(n); if (innerWidth < 700) { panel.remove(); panel = null; } };
      function fill() {
        list.innerHTML = '';
        const items = [];
        if (tab === 'bm') for (const n of pages(D.bm)) {
          const b = D.bm[n];
          const ren = E('button', { type: 'button', title: 'Rename' }, '✎'), del = E('button', { type: 'button', title: 'Remove' }, '✕');
          ren.onclick = e => { e.stopPropagation(); const t = prompt('Name for this bookmark:', b.t || ''); if (t != null) { b.t = t.trim(); save(); fill(); } };
          del.onclick = e => { e.stopPropagation(); delete D.bm[n]; save(); refresh(); renderPanel(); };
          items.push(item(n, b.t || '—', () => go(n), ren, del));
        }
        if (tab === 'nt') for (const n of pages(D.notes)) for (const nt of D.notes[n]) {
          if (q && !nt.text.toLowerCase().includes(q.toLowerCase())) continue;
          const ed = E('button', { type: 'button', title: 'Edit' }, '✎'); ed.onclick = e => { e.stopPropagation(); editNote(n, nt); };
          items.push(item(n, nt.text, () => go(n), ed));
        }
        if (tab === 'ink') for (const n of pages(D.ink)) {
          const del = E('button', { type: 'button', title: 'Erase all drawing on this page' }, '🧽');
          del.onclick = e => { e.stopPropagation(); if (!confirm('Erase all drawing on ' + label(n) + '?')) return; for (const s of D.ink[n]) undo.push({ type: 'del', page: n, stroke: s }); delete D.ink[n]; save(); repaintPage(n); renderPanel(); };
          items.push(item(n, `${D.ink[n].length} mark${D.ink[n].length > 1 ? 's' : ''}`, () => go(n), del));
        }
        if (!items.length) list.append(E('div', { class: 'sn-empty' }, tab === 'bm' ? 'No bookmarks yet. Tap 🔖 in the toolbar to bookmark the page you are on.' : tab === 'nt' ? (q ? 'No notes match.' : 'No notes yet. Tap 📝, then tap the page where the note should go.') : 'Nothing drawn yet. Tap ✏️ to draw or highlight.'));
        else list.append(...items);
      }
      fill();
    }
    function item(n, text, onclick, ...acts) {
      const it = E('div', { class: 'sn-item' }, E('span', { class: 'pg' }, label(n)), E('span', { class: 'tx' }, text), E('span', { class: 'act' }, acts));
      it.onclick = onclick; return it;
    }

    // keyboard: Esc leaves drawing / note placing
    const onKey = e => { if (e.key === 'Escape' && mode) setMode(null); };
    document.addEventListener('keydown', onKey);
    // another tab / the backup restore changed the data
    const onStorage = e => { if (e.key === KEY) { try { D = Object.assign({ v: 1, bm: {}, notes: {}, ink: {} }, JSON.parse(e.newValue || '{}')); } catch (er) { } refreshAll(); refresh(); } };
    window.addEventListener('storage', onStorage);

    return {
      decorate, refresh,
      detach() { setMode(null); if (panel) panel.remove(); panel = null; group.remove(); document.removeEventListener('keydown', onKey); window.removeEventListener('storage', onStorage); for (const L of layers) { L._ro && L._ro.disconnect(); } layers.clear(); },
    };
  }
})();
