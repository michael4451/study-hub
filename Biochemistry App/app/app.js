/* לומדים ביוכימיה – אפליקציית לימוד מבוססת לנינג'ר */
(function () {
  'use strict';
  const CHAPTERS = (window.BOOK && window.BOOK.chapters || []).slice().sort((a, b) => a.n - b.n);
  const PDF = { 'א': 'bioc-a', 'ב': 'bioc-b' };   // book ids in Study Hub (shared/books.js)
  const PARTS = [
    { from: 1, to: 1, title: 'מבוא' },
    { from: 2, to: 12, title: 'חטיבה I – מבנה וקטליזה' },
    { from: 13, to: 19, title: 'חטיבה II – ביואנרגטיקה ומטבוליזם' }
  ];
  const DAY = 86400000;
  const NEW_PER_DAY_DEFAULT = 20;

  /* ---------- storage ---------- */
  const KEY = 'bioc-study-v1';
  let S = load();
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.cards) return fix(s); } catch (e) { }
    return fix({});
  }
  function fix(s) {
    s.cards = s.cards || {}; s.quiz = s.quiz || {}; s.read = s.read || {};
    s.settings = s.settings || { newPerDay: NEW_PER_DAY_DEFAULT };
    s.log = s.log || {}; // yyyy-mm-dd -> count of actions
    return s;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  function today() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function bump() { const t = today(); S.log[t] = (S.log[t] || 0) + 1; }
  function streak() {
    let n = 0; const d = new Date();
    for (; ;) {
      const k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      if (S.log[k]) { n++; d.setDate(d.getDate() - 1); }
      else if (n === 0 && k === today()) { d.setDate(d.getDate() - 1); }
      else break;
    }
    return n;
  }

  /* ---------- theme ---------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem('bioc-theme'); if (t) root.dataset.theme = t; } catch (e) { }
  document.getElementById('themeBtn').onclick = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('bioc-theme', root.dataset.theme); } catch (e) { }
  };

  /* ---------- helpers ---------- */
  const $app = document.getElementById('app');
  const ch = n => CHAPTERS.find(c => c.n === +n);
  const cardId = (c, i) => c.n + '-c' + i;
  const quizId = (c, i) => c.n + '-q' + i;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  function pdfLink(c, page, label) {
    // Opens the book stored on this device (Study Hub reader), at this page.
    const href = '../shared/viewer.html?book=' + PDF[c.vol] + '&page=' + page;
    return `<a class="pdf" href="${href}" title="פתיחת הספר בעמוד זה">📖 ${label || 'לספר'}</a>`;
  }
  function h(html) { $app.innerHTML = html; window.scrollTo(0, 0); }
  function allCards() { const r = []; CHAPTERS.forEach(c => (c.cards || []).forEach((x, i) => r.push({ c, i, id: cardId(c, i), q: x[0], a: x[1] }))); return r; }
  function allQuiz() { const r = []; CHAPTERS.forEach(c => (c.quiz || []).forEach((x, i) => r.push({ c, i, id: quizId(c, i), q: x[0], opts: x[1], ans: x[2], ex: x[3] }))); return r; }

  function chapterProgress(c) {
    const secs = c.sections.length || 1;
    const read = c.sections.filter(s => S.read[c.n + ':' + s.id]).length / secs;
    const cards = (c.cards || []).length ? (c.cards.filter((_, i) => { const st = S.cards[cardId(c, i)]; return st && st.reps > 0; }).length / c.cards.length) : 0;
    const quiz = (c.quiz || []).length ? (c.quiz.filter((_, i) => { const st = S.quiz[quizId(c, i)]; return st && st.right > 0; }).length / c.quiz.length) : 0;
    return { read, cards, quiz, total: Math.round((read + cards + quiz) / 3 * 100) };
  }

  /* ---------- spaced repetition (SM-2 מפושט) ---------- */
  function rateCard(id, grade) { // 0 שוב, 1 קשה, 2 טוב, 3 קל
    const st = S.cards[id] || { reps: 0, ivl: 0, ef: 2.5, due: 0 };
    if (grade === 0) { st.reps = 0; st.ivl = 0; st.ef = Math.max(1.3, st.ef - 0.2); st.due = Date.now() + 60000; st.lapses = (st.lapses || 0) + 1; }
    else {
      let ivl;
      if (st.reps === 0) ivl = grade === 1 ? 1 : grade === 2 ? 1 : 3;
      else if (st.reps === 1) ivl = grade === 1 ? 2 : grade === 2 ? 3 : 6;
      else ivl = grade === 1 ? Math.max(1, st.ivl * 1.2) : grade === 2 ? st.ivl * st.ef : st.ivl * st.ef * 1.35;
      if (grade === 1) st.ef = Math.max(1.3, st.ef - 0.15);
      if (grade === 3) st.ef += 0.15;
      st.ivl = Math.round(ivl); st.reps++; st.due = Date.now() + st.ivl * DAY;
    }
    S.cards[id] = st; bump(); save();
  }
  function nextIvlLabel(id, grade) {
    const st = S.cards[id] || { reps: 0, ivl: 0, ef: 2.5 };
    if (grade === 0) return 'עכשיו';
    let ivl;
    if (st.reps === 0) ivl = grade === 3 ? 3 : 1;
    else if (st.reps === 1) ivl = grade === 1 ? 2 : grade === 2 ? 3 : 6;
    else ivl = grade === 1 ? Math.max(1, st.ivl * 1.2) : grade === 2 ? st.ivl * st.ef : st.ivl * st.ef * 1.35;
    ivl = Math.round(ivl);
    return ivl === 1 ? 'יום' : ivl < 31 ? ivl + ' ימים' : Math.round(ivl / 30) + ' חוד׳';
  }
  function dueCards() { const now = Date.now(); return allCards().filter(x => S.cards[x.id] && S.cards[x.id].due <= now); }
  function newCardsToday() {
    const t = today(); const introduced = (S.newLog && S.newLog[t]) || 0;
    const left = Math.max(0, (S.settings.newPerDay || NEW_PER_DAY_DEFAULT) - introduced);
    return allCards().filter(x => !S.cards[x.id]).slice(0, left);
  }
  function markNewIntroduced() { const t = today(); S.newLog = S.newLog || {}; S.newLog[t] = (S.newLog[t] || 0) + 1; }

  /* ---------- router ---------- */
  let keyHandler = null;
  document.addEventListener('keydown', e => { if (keyHandler && !e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== 'INPUT') keyHandler(e); });
  function route() {
    keyHandler = null; window.onresize = null;
    const hash = location.hash.replace(/^#\/?/, '');
    const [path, qs] = hash.split('?');
    const parts = path.split('/').filter(Boolean);
    const params = new URLSearchParams(qs || '');
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === (parts[0] || 'home') || (parts[0] === 'ch' && a.dataset.nav === 'chapters')));
    if (!parts.length) return home();
    if (parts[0] === 'chapters') return chaptersView();
    if (parts[0] === 'ch') { const c = ch(parts[1]); if (!c) return notFound(); return chapterView(c, parts[2] || 'summary'); }
    if (parts[0] === 'review') return reviewView();
    if (parts[0] === 'exam') return examSetup();
    if (parts[0] === 'search') return searchView(params.get('q') || '');
    if (parts[0] === 'game') { $app.innerHTML = ''; return window.BIOGame ? window.BIOGame.view($app, parts.slice(1), BIOC) : notFound(); }
    if (parts[0] === 'figures') return parts[1] ? figureView(parts[1], decodeURIComponent(parts[2] || '')) : figuresView(params);
    notFound();
  }
  window.addEventListener('hashchange', route);
  // helpers for the game (app/game.js)
  const BIOC = {
    get S() { return S; }, save, bump, route, today, rateCard, cardId, quizId, CHAPTERS, PARTS,
    setKeys: f => { keyHandler = f || null; },
  };
  function notFound() { h('<div class="empty">הדף לא נמצא. <a href="#/">חזרה לדף הבית</a></div>'); }

  /* ---------- figures & tables (cropped straight from the book on this device) ---------- */
  // BIO_FIGS rows: [volume a|b, kind F|T, chapter, number, PDF page, caption, crop box [x0,y0,x1,y1] in pt from the page top]
  const FIGS = (window.BIO_FIGS || []).map(([vol, k, chn, n, p, cap, box]) => ({ vol, k, ch: chn, n: String(n), p, cap, box, id: k + chn + '.' + n, label: (k === 'F' ? 'איור ' : 'טבלה ') + chn + '.' + n }));
  const BOOK_ID = { a: 'bioc-a', b: 'bioc-b' };
  // the book's font shows final letters (ם ן ך ף ץ) as regular ones, so compare without the difference
  const fold = s => String(s).toLowerCase().replace(/[ךםןףץ]/g, c => ({ 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' }[c]));
  const bookDocs = {};
  function bookDoc(vol) {
    if (!bookDocs[vol]) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = '../Organic Chemistry Learning App/app/vendor/pdf.worker.min.js';
      bookDocs[vol] = StudyBooks.openPdf(StudyBooks.byId(BOOK_ID[vol]), pdfjsLib).then(d => { if (!d) { delete bookDocs[vol]; throw new Error('need-book'); } return d; }, e => { delete bookDocs[vol]; throw e; });
    }
    return bookDocs[vol];
  }
  function figPrefs() { try { return Object.assign({ kind: 'all', ch: 0, q: '' }, JSON.parse(sessionStorage.getItem('bioc-figs') || '{}')); } catch (e) { return { kind: 'all', ch: 0, q: '' }; } }
  function setFigPrefs(o) { try { sessionStorage.setItem('bioc-figs', JSON.stringify(Object.assign(figPrefs(), o))); } catch (e) { } }
  function parseFigNum(q) {
    const m = fold(q).trim().match(/^(איור|טבלה|fig\w*|tab\w*)?\s*(\d+)\.(\d+[א-ת]?)$/);
    if (!m) return null;
    const kind = m[1] ? (/^(טבלה|tab)/.test(m[1]) ? 'T' : 'F') : null;
    return FIGS.filter(f => f.ch === +m[2] && f.n === m[3] && (!kind || f.k === kind));
  }

  function figuresView() {
    const pr = figPrefs();
    const nF = FIGS.filter(f => f.k === 'F').length, nT = FIGS.filter(f => f.k === 'T').length;
    h(`<h1>איורים וטבלאות</h1>
      <p class="muted">כל ${nF} האיורים ו־${nT} הטבלאות בשני הכרכים, לפי המספר שלהם בספר. הקלידו מספר (למשל 4.21 או "טבלה 3.2") או מילים מהכיתוב.</p>
      <input class="search-box" id="fq" placeholder="מספר איור או טבלה, או מילה מהכיתוב…" value="${esc(pr.q)}" autocomplete="off">
      <div class="row" style="margin:12px 0;gap:6px;flex-wrap:wrap" id="fkind">
        ${[['all', 'הכול'], ['F', 'איורים'], ['T', 'טבלאות']].map(([k, l]) => `<button class="btn${pr.kind === k ? ' primary' : ''}" data-k="${k}" style="padding:5px 12px">${l}</button>`).join('')}
      </div>
      <div class="row" style="gap:5px;flex-wrap:wrap" id="fch">
        <button class="chip${!pr.ch ? ' vol' : ''}" data-c="0" style="cursor:pointer">כל הפרקים</button>
        ${CHAPTERS.map(c => `<button class="chip${pr.ch === c.n ? ' vol' : ''}" data-c="${c.n}" title="${esc(c.title)}" style="cursor:pointer">${c.n}</button>`).join('')}
      </div>
      <div id="flist" style="margin-top:14px"></div>`);
    const input = document.getElementById('fq'), list = document.getElementById('flist');
    document.querySelectorAll('#fkind [data-k]').forEach(b => b.onclick = () => { setFigPrefs({ kind: b.dataset.k }); figuresView(); });
    document.querySelectorAll('#fch [data-c]').forEach(b => b.onclick = () => { setFigPrefs({ ch: +b.dataset.c }); figuresView(); });
    function draw() {
      const q = input.value.trim(); setFigPrefs({ q });
      let rows = q ? parseFigNum(q) : null;
      if (!rows) {
        const words = fold(q).split(/\s+/).filter(Boolean);
        rows = FIGS.filter(f => (pr.kind === 'all' || f.k === pr.kind) && (!pr.ch || f.ch === pr.ch) && words.every(w => fold(f.label + ' ' + f.cap).includes(w)));
      }
      if (!rows.length) { list.innerHTML = '<div class="empty">לא נמצא דבר.</div>'; return; }
      let html = '', last = 0;
      for (const f of rows) {
        if (f.ch !== last) {
          if (last) html += '</div>';
          last = f.ch; const c = ch(f.ch);
          html += `<h2 style="margin-top:22px">פרק ${f.ch}${c ? ' · ' + esc(c.title) : ''} <span class="chip vol">כרך ${f.vol === 'a' ? 'א' : 'ב'}</span></h2><div class="grid cols">`;
        }
        html += `<a class="card chcard" href="#/figures/${f.vol}/${encodeURIComponent(f.id)}" style="display:block">
          <b style="color:${f.k === 'T' ? 'var(--warn,#c77700)' : 'var(--accent)'}">${f.label}</b>
          <div class="muted" style="font-size:.88rem;line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(f.cap || '')}</div>
          <div class="muted" style="font-size:.8rem;margin-top:4px">עמ׳ PDF ${f.p}</div></a>`;
      }
      list.innerHTML = html + '</div>';
    }
    let t = 0;
    input.oninput = () => { clearTimeout(t); t = setTimeout(draw, 150); };
    input.onkeydown = e => { if (e.key === 'Enter') { const hits = parseFigNum(input.value); if (hits && hits.length === 1) location.hash = '#/figures/' + hits[0].vol + '/' + encodeURIComponent(hits[0].id); } };
    draw();
  }

  function figureView(vol, id) {
    const i = FIGS.findIndex(f => f.vol === vol && f.id === id);
    if (i < 0) return figuresView();
    const f = FIGS[i], prev = FIGS[i - 1], next = FIGS[i + 1];
    const link = x => '#/figures/' + x.vol + '/' + encodeURIComponent(x.id);
    const c = ch(f.ch);
    h(`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center">
        <div class="row" style="gap:10px;align-items:baseline;flex-wrap:wrap">
          <a href="#/figures">→ כל האיורים</a>
          <h1 style="margin:0;font-size:1.5rem;color:${f.k === 'T' ? 'var(--warn,#c77700)' : 'var(--accent)'}">${f.label}</h1>
          <span class="muted">פרק ${f.ch}${c ? ' · ' + esc(c.title) : ''} · כרך ${vol === 'a' ? 'א' : 'ב'} · עמ׳ PDF ${f.p}</span>
        </div>
        <div class="row" style="gap:6px;flex-wrap:wrap">
          ${prev ? `<a class="btn" href="${link(prev)}" title="הקודם">‹ ${prev.label}</a>` : ''}
          ${next ? `<a class="btn" href="${link(next)}" title="הבא">${next.label} ›</a>` : ''}
          <a class="btn" href="../shared/viewer.html?book=${BOOK_ID[vol]}&page=${f.p}">הצגה בעמוד בספר</a>
        </div></div>
      <div class="card" id="fstage" style="margin-top:12px;background:#fff;display:flex;justify-content:center;padding:14px;overflow:auto"><div class="muted" style="padding:30px">טוען את האיור… (בעמודים כבדים זה עשוי לקחת כמה שניות)</div></div>`);
    const stage = document.getElementById('fstage');
    let zoom = 1, token = 0;
    async function draw() {
      const t = ++token;
      try {
        const doc = await bookDoc(vol);
        const page = await doc.getPage(f.p);
        const [x0, y0, x1, y1] = f.box;
        const availW = Math.max(260, stage.clientWidth - 28);
        const availH = Math.max(260, window.innerHeight - stage.getBoundingClientRect().top - 30);
        // render generously, trim the white edges, then fit on screen
        const S = Math.min(4, Math.min(2400, availW * Math.min(window.devicePixelRatio || 1, 2) * 1.5) / (x1 - x0));
        const cv = document.createElement('canvas'); cv.width = Math.ceil((x1 - x0) * S); cv.height = Math.ceil((y1 - y0) * S);
        const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
        await page.render({ canvasContext: ctx, viewport: page.getViewport({ scale: S }), transform: [1, 0, 0, 1, -x0 * S, -y0 * S] }).promise;
        if (t !== token) return;
        const tr = trimCanvas(cv);
        const out = document.createElement('canvas'); out.width = tr.width; out.height = tr.height;
        out.getContext('2d').drawImage(cv, tr.x, tr.y, tr.width, tr.height, 0, 0, tr.width, tr.height);
        cv.width = cv.height = 0;
        const fit = Math.min(availW / out.width, availH / out.height) * zoom;
        out.style.width = (out.width * fit) + 'px'; out.style.maxWidth = 'none';
        stage.innerHTML = ''; stage.appendChild(out);
      } catch (e) {
        if (t !== token) return;
        stage.innerHTML = e.message === 'need-book'
          ? `<div style="padding:24px;color:#333">הספר (כרך ${vol === 'a' ? 'א' : 'ב'}) עוד לא נמצא במכשיר הזה. טענו אותו פעם אחת דרך <a href="../shared/viewer.html?book=${BOOK_ID[vol]}&page=${f.p}">פתיחת הספר</a> או בדף הבית של Study Hub.</div>`
          : `<div style="padding:24px;color:#333">לא ניתן להציג את האיור: ${esc(e.message)}</div>`;
      }
    }
    draw();
    let rt = 0; window.onresize = () => { clearTimeout(rt); rt = setTimeout(() => { if (document.body.contains(stage)) draw(); }, 200); };
    keyHandler = e => {
      if (e.key === 'ArrowLeft' && next) location.hash = link(next);        // RTL: left = forward
      else if (e.key === 'ArrowRight' && prev) location.hash = link(prev);
      else if (e.key === '+' || e.key === '=') { zoom *= 1.2; draw(); }
      else if (e.key === '-') { zoom /= 1.2; draw(); }
    };
    let sx = null, sy = 0;
    stage.addEventListener('touchstart', e => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } else sx = null; }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (sx === null || (window.visualViewport && window.visualViewport.scale > 1.05)) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { const x = dx > 0 ? next : prev; if (x) location.hash = link(x); }   // RTL swipe
    }, { passive: true });
  }
  function trimCanvas(cv) {
    const w = cv.width, hh = cv.height, d = cv.getContext('2d').getImageData(0, 0, w, hh).data;
    let x0 = w, y0 = hh, x1 = -1, y1 = -1;
    for (let y = 0; y < hh; y++) { const r = y * w * 4; for (let x = 0; x < w; x += 2) { const i = r + x * 4; if (d[i] < 235 || d[i + 1] < 235 || d[i + 2] < 235) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; } } }
    if (x1 < 0) return { x: 0, y: 0, width: w, height: hh };
    const m = Math.round(Math.min(w, hh) * 0.02) + 6;
    x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(w - 1, x1 + m); y1 = Math.min(hh - 1, y1 + m);
    return { x: x0, y: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
  }

  /* ---------- home ---------- */
  function home() {
    const cards = allCards(), quiz = allQuiz();
    const learned = cards.filter(x => S.cards[x.id] && S.cards[x.id].reps > 0).length;
    const due = dueCards().length, nw = newCardsToday().length;
    let r = 0, w = 0; Object.values(S.quiz).forEach(q => { r += q.right || 0; w += q.wrong || 0; });
    const acc = r + w ? Math.round(r / (r + w) * 100) + '%' : '—';
    const secTotal = CHAPTERS.reduce((s, c) => s + c.sections.length, 0);
    const secRead = Object.keys(S.read).filter(k => S.read[k]).length;
    // chapter to continue: first with progress < 100
    const cont = CHAPTERS.find(c => chapterProgress(c).total < 100) || CHAPTERS[0];
    h(`
      <h1>שלום! מה לומדים היום?</h1>
      <p class="muted">האפליקציה מלווה את שני כרכי לנינג'ר: סיכומים לפי סעיפים, כרטיסיות לחזרה מרווחת, תרגול ומבחנים.</p>
      <div class="stats">
        <div class="stat"><div class="v">${due + nw}</div><div class="l">כרטיסיות לחזרה היום</div></div>
        <div class="stat"><div class="v">${learned}/${cards.length}</div><div class="l">כרטיסיות שנלמדו</div></div>
        <div class="stat"><div class="v">${acc}</div><div class="l">דיוק בשאלות</div></div>
        <div class="stat"><div class="v">${secRead}/${secTotal}</div><div class="l">סעיפים שסומנו כנקראו</div></div>
        <div class="stat"><div class="v">${streak()} 🔥</div><div class="l">ימי לימוד ברצף</div></div>
      </div>
      <div class="grid cols">
        <a class="card chcard" href="#/review"><h3>🔁 חזרה יומית</h3><span class="muted">${due} לחזרה · ${nw} חדשות. חזרה מרווחת על כל החומר.</span></a>
        <a class="card chcard" href="#/ch/${cont.n}"><h3>▶️ להמשיך ללמוד</h3><span class="muted">פרק ${cont.n}: ${cont.title}</span></a>
        <a class="card chcard" href="#/game"><h3>🎮 מסע מטבולי</h3><span class="muted">משחק: בונים מסלולים מטבוליים, מתאימים מושגים ועוברים שלבים בכל פרק – בלי שעון.</span></a>
        <a class="card chcard" href="#/exam"><h3>📝 מבחן תרגול</h3><span class="muted">שאלות אמריקאיות מעורבות מהפרקים שתבחר/י (${quiz.length} שאלות במאגר).</span></a>
      </div>
      <h2>הפרקים</h2>
      ${chapterGrid()}
      <h2>הגדרות וגיבוי</h2>
      <div class="card row">
        <label>כרטיסיות חדשות ביום: <input type="number" id="npd" min="0" max="200" value="${S.settings.newPerDay}" style="width:80px"></label>
        <span class="spacer"></span>
        <button class="btn" id="exp">⬇️ ייצוא התקדמות</button>
        <label class="btn">⬆️ ייבוא<input type="file" id="imp" accept=".json" hidden></label>
        <button class="btn" id="reset">איפוס</button>
      </div>`);
    document.getElementById('npd').onchange = e => { S.settings.newPerDay = Math.max(0, +e.target.value || 0); save(); };
    document.getElementById('exp').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
      a.download = 'biochem-progress-' + today() + '.json'; a.click();
    };
    document.getElementById('imp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { try { S = fix(JSON.parse(t)); save(); route(); alert('ההתקדמות יובאה בהצלחה'); } catch (er) { alert('קובץ לא תקין'); } });
    };
    document.getElementById('reset').onclick = () => { if (confirm('למחוק את כל ההתקדמות? לא ניתן לבטל.')) { S = fix({}); save(); route(); } };
  }

  function chapterGrid() {
    return PARTS.map(p => {
      const list = CHAPTERS.filter(c => c.n >= p.from && c.n <= p.to);
      if (!list.length) return '';
      return `<div class="part-title">${p.title}</div><div class="grid cols">` + list.map(c => {
        const pr = chapterProgress(c);
        return `<a class="card chcard" href="#/ch/${c.n}">
          <div class="row"><span class="num">פרק ${c.n}</span><span class="spacer"></span><span class="chip vol">כרך ${c.vol}</span></div>
          <h3>${c.title}</h3>
          <span class="muted" style="font-size:.88rem">${c.sections.length} סעיפים · ${(c.cards || []).length} כרטיסיות · ${(c.quiz || []).length} שאלות</span>
          <div class="bar"><i style="width:${pr.total}%"></i></div>
          <span class="muted" style="font-size:.8rem">${pr.total}% הושלם</span>
        </a>`;
      }).join('') + '</div>';
    }).join('');
  }

  function chaptersView() { h(`<h1>כל הפרקים</h1>${chapterGrid()}`); }

  /* ---------- chapter ---------- */
  function chapterView(c, tab) {
    const prev = ch(c.n - 1), next = ch(c.n + 1);
    const pr = chapterProgress(c);
    const head = `
      <div class="row muted" style="font-size:.9rem">
        <a href="#/chapters">פרקים</a> / פרק ${c.n}
        <span class="spacer"></span>
        ${prev ? `<a href="#/ch/${prev.n}">→ פרק ${prev.n}</a>` : ''}
        ${next ? `<a href="#/ch/${next.n}">פרק ${next.n} ←</a>` : ''}
      </div>
      <h1>פרק ${c.n}: ${c.title}</h1>
      <div class="row"><span class="chip vol">כרך ${c.vol}</span>${pdfLink(c, c.page, 'פתיחת הפרק בספר (עמ׳ PDF ' + c.page + ')')}
        <span class="spacer"></span><span class="muted" style="font-size:.88rem">קריאה ${Math.round(pr.read * 100)}% · כרטיסיות ${Math.round(pr.cards * 100)}% · שאלות ${Math.round(pr.quiz * 100)}%</span></div>
      <div class="tabs">
        <a href="#/ch/${c.n}" class="${tab === 'summary' ? 'active' : ''}">📚 סיכום</a>
        <a href="#/ch/${c.n}/cards" class="${tab === 'cards' ? 'active' : ''}">🃏 כרטיסיות (${(c.cards || []).length})</a>
        <a href="#/ch/${c.n}/quiz" class="${tab === 'quiz' ? 'active' : ''}">✅ תרגול (${(c.quiz || []).length})</a>
      </div>`;
    if (tab === 'cards') return flashSession(head, (c.cards || []).map((x, i) => ({ c, i, id: cardId(c, i), q: x[0], a: x[1] })), { title: 'כרטיסיות הפרק', allowShuffle: true });
    if (tab === 'quiz') return quizSession(head, (c.quiz || []).map((x, i) => ({ c, i, id: quizId(c, i), q: x[0], opts: x[1], ans: x[2], ex: x[3] })), { back: `#/ch/${c.n}` });
    h(head + `
      ${c.intro ? `<div class="card intro">${c.intro}</div>` : ''}
      <h2>סיכום לפי סעיפים</h2>
      ${c.sections.map(s => {
      const k = c.n + ':' + s.id, rd = !!S.read[k];
      return `<div class="card section ${rd ? 'read' : ''}" data-k="${k}">
          <div class="section-head"><h3>${s.id} ${s.title}</h3>${pdfLink(c, s.page, 'עמ׳ ' + s.page)}
          <label class="check"><input type="checkbox" ${rd ? 'checked' : ''}> קראתי</label></div>
          <ul>${s.points.map(p => `<li>${p}</li>`).join('')}</ul>
        </div>`;
    }).join('')}
      ${c.terms && c.terms.length ? `<h2>מונחים חשובים</h2><div class="card"><ul>${c.terms.map(t => `<li><b>${t[0]}</b> – ${t[1]}</li>`).join('')}</ul></div>` : ''}
      <div class="row" style="margin-top:20px">
        <a class="btn primary" href="#/ch/${c.n}/cards">להמשיך לכרטיסיות ←</a>
        <a class="btn" href="#/ch/${c.n}/quiz">לתרגול ←</a>
      </div>`);
    $app.querySelectorAll('.section').forEach(el => {
      el.querySelector('input').onchange = e => { S.read[el.dataset.k] = e.target.checked; if (e.target.checked) bump(); save(); el.classList.toggle('read', e.target.checked); };
    });
  }

  /* ---------- flashcards ---------- */
  function flashSession(head, items, opt) {
    if (!items.length) { h(head + '<div class="empty">אין כרטיסיות.</div>'); return; }
    let queue = opt.queue ? items.slice() : items.slice();
    let idx = 0, flipped = false, done = 0, again = 0;
    const isReview = !!opt.review;
    function render() {
      if (idx >= queue.length) {
        h(head + `<div class="card flash-wrap" style="text-align:center">
          <div class="result-big">🎉</div><h2>סיימת את הסבב!</h2>
          <p class="muted">${done} דירוגים · ${again} סומנו "שוב"</p>
          <div class="row" style="justify-content:center">
            <button class="btn primary" id="restart">סבב נוסף</button>
            <a class="btn" href="#/">לדף הבית</a></div></div>`);
        document.getElementById('restart').onclick = () => { if (isReview) route(); else { queue = shuffle(items); idx = 0; render(); } };
        keyHandler = null; return;
      }
      const it = queue[idx]; flipped = false;
      const st = S.cards[it.id];
      h(head + `<div class="flash-wrap">
        <div class="progress-line"><span>${idx + 1} / ${queue.length}</span>
          <span>${st ? (st.reps > 0 ? 'חזרה' : 'בלמידה') : 'חדשה'} · פרק ${it.c.n}</span>
          ${opt.allowShuffle ? '<a href="#" id="shuf">🔀 ערבוב</a>' : ''}</div>
        <div class="bar"><i style="width:${idx / queue.length * 100}%;background:var(--accent)"></i></div>
        <div class="flash" id="flash"><div class="flash-inner">
          <div class="face front"><span class="tag">שאלה</span><div>${it.q}</div></div>
          <div class="face back"><span class="tag">תשובה</span><div>${it.a}</div></div>
        </div></div>
        <div id="controls"><button class="btn primary" id="flip" style="width:100%;justify-content:center">הצגת התשובה <span class="kbd">(רווח)</span></button></div>
        <p class="kbd" style="text-align:center">לחיצה על הכרטיס הופכת אותו · אחרי ההיפוך: 1 שוב · 2 קשה · 3 טוב · 4 קל</p>
      </div>`);
      const flash = document.getElementById('flash');
      const flip = () => {
        flipped = !flipped; flash.classList.toggle('flipped', flipped);
        if (flipped) document.getElementById('controls').innerHTML = `<div class="rate">
          <button class="btn bad" data-g="0">שוב<small>${nextIvlLabel(it.id, 0)}</small></button>
          <button class="btn warn" data-g="1">קשה<small>${nextIvlLabel(it.id, 1)}</small></button>
          <button class="btn good" data-g="2">טוב<small>${nextIvlLabel(it.id, 2)}</small></button>
          <button class="btn primary" data-g="3">קל<small>${nextIvlLabel(it.id, 3)}</small></button></div>`;
        document.querySelectorAll('[data-g]').forEach(b => b.onclick = ev => { ev.stopPropagation(); rate(+b.dataset.g); });
      };
      const rate = g => {
        if (!S.cards[it.id] && isReview) markNewIntroduced();
        rateCard(it.id, g); done++;
        if (g === 0) { again++; queue.splice(Math.min(queue.length, idx + 4), 0, it); }
        idx++; render();
      };
      flash.onclick = flip; document.getElementById('flip').onclick = flip;
      const sh = document.getElementById('shuf'); if (sh) sh.onclick = e => { e.preventDefault(); queue = shuffle(items); idx = 0; render(); };
      keyHandler = e => {
        if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); if (!flipped) flip(); }
        else if (flipped && /^[1-4]$/.test(e.key)) rate(+e.key - 1);
      };
    }
    render();
  }

  function reviewView() {
    const due = shuffle(dueCards()), nw = newCardsToday();
    const items = due.concat(nw);
    const head = `<h1>🔁 חזרה יומית</h1><p class="muted">${due.length} כרטיסיות לחזרה · ${nw.length} חדשות (לפי סדר הפרקים). אפשר לשנות את מספר החדשות ביום בדף הבית.</p>`;
    if (!items.length) { h(head + '<div class="card empty">✨ אין כרטיסיות לחזרה כרגע. כל הכבוד! אפשר לתרגל פרק מסוים או לגשת למבחן.</div>'); return; }
    flashSession(head, items, { review: true });
  }

  /* ---------- quiz ---------- */
  function quizSession(head, items, opt) {
    if (!items.length) { h(head + '<div class="empty">אין שאלות.</div>'); return; }
    let qs = shuffle(items).map(x => { const order = shuffle(x.opts.map((_, i) => i)); return Object.assign({}, x, { order }); });
    let idx = 0, score = 0, wrong = [];
    function render() {
      if (idx >= qs.length) return finish();
      const q = qs[idx]; let answered = false;
      h(head + `<div class="flash-wrap">
        <div class="progress-line"><span>שאלה ${idx + 1} מתוך ${qs.length}</span><span>פרק ${q.c.n} · ציון: ${score}</span></div>
        <div class="bar" style="margin-bottom:14px"><i style="width:${idx / qs.length * 100}%;background:var(--accent)"></i></div>
        <div class="card"><div class="q">${q.q}</div>
          <div class="opts">${q.order.map((oi, k) => `<button class="opt" data-oi="${oi}"><span class="k">${'אבגד'[k]}</span><span>${q.opts[oi]}</span></button>`).join('')}</div>
          <div id="after"></div></div>
        <p class="kbd" style="text-align:center">מקשים 1–4 לבחירה · Enter להמשך</p></div>`);
      const btns = [...document.querySelectorAll('.opt')];
      const choose = b => {
        if (answered) return; answered = true;
        const oi = +b.dataset.oi, ok = oi === q.ans;
        btns.forEach(x => { x.disabled = true; if (+x.dataset.oi === q.ans) x.classList.add('correct'); });
        if (!ok) { b.classList.add('wrong'); wrong.push(q); } else score++;
        const st = S.quiz[q.id] || { right: 0, wrong: 0 }; ok ? st.right++ : st.wrong++; st.last = ok ? 1 : 0; S.quiz[q.id] = st; bump(); save();
        document.getElementById('after').innerHTML = `<div class="explain"><b>${ok ? '✔ נכון!' : '✘ לא נכון.'}</b> ${q.ex || ''}
          <div style="margin-top:6px">${pdfLink(q.c, q.c.page, 'לפרק ' + q.c.n + ' בספר')}</div></div>
          <div class="row" style="margin-top:12px"><span class="spacer"></span><button class="btn primary" id="nextq">${idx + 1 < qs.length ? 'לשאלה הבאה ←' : 'לסיכום ←'}</button></div>`;
        document.getElementById('nextq').onclick = () => { idx++; render(); };
      };
      btns.forEach(b => b.onclick = () => choose(b));
      keyHandler = e => {
        if (!answered && /^[1-4]$/.test(e.key) && btns[+e.key - 1]) choose(btns[+e.key - 1]);
        else if (answered && (e.key === 'Enter' || e.code === 'Space')) { e.preventDefault(); idx++; render(); }
      };
    }
    function finish() {
      keyHandler = null;
      const pct = Math.round(score / qs.length * 100);
      h(head + `<div class="card flash-wrap" style="text-align:center">
        <div class="result-big" style="color:${pct >= 80 ? 'var(--good)' : pct >= 55 ? 'var(--warn)' : 'var(--bad)'}">${pct}</div>
        <p>${score} תשובות נכונות מתוך ${qs.length}</p>
        <p class="muted">${pct >= 90 ? 'מצוין! 🌟' : pct >= 75 ? 'יפה מאוד – עוד קצת חזרה ואת/ה שם.' : pct >= 55 ? 'לא רע, כדאי לחזור על הסיכום והכרטיסיות.' : 'כדאי לחזור לסיכום הפרק ולנסות שוב.'}</p>
        <div class="row" style="justify-content:center">
          ${wrong.length ? '<button class="btn primary" id="redo">תרגול השאלות שטעיתי בהן</button>' : ''}
          <button class="btn" id="again">סבב חדש</button>
          ${opt.back ? `<a class="btn" href="${opt.back}">חזרה לסיכום</a>` : ''}</div></div>
        ${wrong.length ? `<h2>השאלות שטעית בהן</h2>` + wrong.map(q => `<div class="card section"><div class="q">${q.q}</div>
          <div>✔ <b>${q.opts[q.ans]}</b></div><div class="explain">${q.ex || ''}</div></div>`).join('') : ''}`);
      const r = document.getElementById('redo'); if (r) r.onclick = () => quizSession(head, wrong, opt);
      document.getElementById('again').onclick = () => quizSession(head, items, opt);
    }
    render();
  }

  /* ---------- exam ---------- */
  function examSetup() {
    const all = allQuiz();
    const wrongCount = all.filter(q => S.quiz[q.id] && S.quiz[q.id].last === 0).length;
    h(`<h1>📝 מבחן תרגול</h1>
      <div class="card">
        <h3>בחירת פרקים</h3>
        <div class="row" style="margin-bottom:8px"><a href="#" id="selAll">בחירת הכול</a> · <a href="#" id="selA">כרך א</a> · <a href="#" id="selB">כרך ב</a> · <a href="#" id="selNone">ניקוי</a></div>
        <div class="pick">${CHAPTERS.map(c => `<label><input type="checkbox" value="${c.n}" data-vol="${c.vol}" checked> ${c.n}. ${c.title}</label>`).join('')}</div>
        <div class="row" style="margin-top:16px">
          <label>מספר שאלות: <select id="cnt"><option>10</option><option selected>20</option><option>30</option><option>50</option><option value="9999">הכול</option></select></label>
          <label class="check"><input type="checkbox" id="onlyWrong"> רק שאלות שטעיתי בהן בפעם האחרונה (${wrongCount})</label>
          <span class="spacer"></span><button class="btn primary" id="go">התחלת מבחן</button>
        </div>
      </div>`);
    const boxes = [...document.querySelectorAll('.pick input')];
    const set = f => e => { e.preventDefault(); boxes.forEach(b => b.checked = f(b)); };
    document.getElementById('selAll').onclick = set(() => true);
    document.getElementById('selNone').onclick = set(() => false);
    document.getElementById('selA').onclick = set(b => b.dataset.vol === 'א');
    document.getElementById('selB').onclick = set(b => b.dataset.vol === 'ב');
    document.getElementById('go').onclick = () => {
      const chosen = new Set(boxes.filter(b => b.checked).map(b => +b.value));
      let pool = all.filter(q => chosen.has(q.c.n));
      if (document.getElementById('onlyWrong').checked) pool = pool.filter(q => S.quiz[q.id] && S.quiz[q.id].last === 0);
      if (!pool.length) { alert('אין שאלות מתאימות לבחירה'); return; }
      pool = shuffle(pool).slice(0, +document.getElementById('cnt').value);
      quizSession(`<h1>📝 מבחן תרגול</h1>`, pool, { back: '#/exam' });
    };
  }

  /* ---------- search ---------- */
  function searchView(q) {
    h(`<h1>🔎 חיפוש</h1><input class="search-box" id="sq" placeholder="חיפוש מונח, למשל: המוגלובין, Km, גליקוליזה..." value="${esc(q)}" autofocus><div id="res"></div>`);
    const inp = document.getElementById('sq');
    const run = () => {
      const term = inp.value.trim(); const res = document.getElementById('res');
      history.replaceState(null, '', '#/search' + (term ? '?q=' + encodeURIComponent(term) : ''));
      if (term.length < 2) { res.innerHTML = '<p class="muted">הקלד/י לפחות 2 תווים.</p>'; return; }
      const low = term.toLowerCase(); const hits = [];
      const mark = s => { const t = strip(s); const i = t.toLowerCase().indexOf(low); if (i < 0) return null; const a = Math.max(0, i - 90); return (a ? '…' : '') + esc(t.slice(a, i)) + '<mark>' + esc(t.slice(i, i + term.length)) + '</mark>' + esc(t.slice(i + term.length, i + term.length + 140)) + '…'; };
      CHAPTERS.forEach(c => {
        c.sections.forEach(s => { [s.title].concat(s.points).forEach(p => { const m = mark(p); if (m) hits.push({ c, kind: 'סיכום ' + s.id, link: '#/ch/' + c.n, m }); }); });
        (c.terms || []).forEach(t => { const m = mark(t[0] + ' – ' + t[1]); if (m) hits.push({ c, kind: 'מונח', link: '#/ch/' + c.n, m }); });
        (c.cards || []).forEach(x => { const m = mark(x[0] + ' — ' + x[1]); if (m) hits.push({ c, kind: 'כרטיסייה', link: '#/ch/' + c.n + '/cards', m }); });
        (c.quiz || []).forEach(x => { const m = mark(x[0] + ' ' + x[1].join(' ') + ' ' + (x[3] || '')); if (m) hits.push({ c, kind: 'שאלה', link: '#/ch/' + c.n + '/quiz', m }); });
      });
      res.innerHTML = `<p class="muted">${hits.length} תוצאות</p>` + hits.slice(0, 150).map(x => `<div class="card hit"><div class="row"><a href="${x.link}"><b>פרק ${x.c.n}: ${x.c.title}</b></a><span class="chip">${x.kind}</span></div><div>${x.m}</div></div>`).join('');
    };
    let t; inp.oninput = () => { clearTimeout(t); t = setTimeout(run, 180); };
    run(); inp.focus();
  }

  route();
})();
