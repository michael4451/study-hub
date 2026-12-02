/* מסע מטבולי – משחק לימוד ביוכימיה.
   בונה המסלולים (מסלולים מטבוליים שלב אחר שלב), התאמות, קמפיין לפי פרקים, מרתון ואתגר יומי.
   אין הגבלת זמן בשום מקום. כל תשובה נרשמת גם בהתקדמות של האפליקציה (שאלות, כרטיסיות, רצף ימים). */
(function () {
  'use strict';
  const PATHS = window.BIOQ_PATHS || [], MATCH = window.BIOQ_MATCH || [];
  let A;   // helpers handed over by app.js (window.BIOC)
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers.clear(); };

  /* ---------------- DOM helper ---------------- */
  function E(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'html') el.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.startsWith('on')) el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(9)) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
    return el;
  }
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => [...new Set(a)];
  const en = s => `<span class="bq-en">${s}</span>`;     // English names inside Hebrew text
  const strip = s => String(s).replace(/<[^>]+>/g, '');

  /* ---------------- persistent state (inside the app's progress → part of every backup) ---------------- */
  function G() {
    const S = A.S;
    S.game = Object.assign({ xp: 0, stars: {}, best: {}, badges: {}, daily: {}, paths: {}, match: {}, bestCombo: 0, sound: true }, S.game || {});
    return S.game;
  }
  const save = () => A.save();
  const RANKS = [[0, 'תא בודד'], [400, 'אברון'], [1200, 'אנזים'], [3000, 'מסלול מטבולי'], [6500, 'רשת מטבולית'], [12000, 'אורגניזם שלם'], [20000, 'מועמד/ת לנובל']];
  const rankOf = xp => { let r = RANKS[0], next = null; for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i][0]) { r = RANKS[i]; next = RANKS[i + 1] || null; } return { name: r[1], from: r[0], next }; };
  const BADGES = {
    first: ['🧬', 'צעד ראשון', 'עונים על השאלה הראשונה'],
    combo10: ['🔥', 'בוער', 'רצף של 10 תשובות נכונות'],
    combo25: ['☄️', 'תגובת שרשרת', 'רצף של 25 תשובות נכונות'],
    perfect: ['💎', 'ללא רבב', 'שלב בקמפיין בלי לאבד לב'],
    world: ['🗺️', 'כובש/ת עולמות', 'מנצחים בוס של עולם'],
    path1: ['🧭', 'מסלול ראשון', 'משלימים מסלול מטבולי'],
    pathPerfect: ['🎯', 'מטבוליזם מושלם', 'מסלול מלא בלי טעות ובלי רמז'],
    pathAll: ['🏆', 'מפת המטבוליזם', 'משלימים את כל המסלולים במצב מלא'],
    match: ['🧩', 'מתאים/ה מושלם/ת', 'ערכת התאמות בלי טעות'],
    mara20: ['🏃', 'סבולת', '20 תשובות נכונות במרתון'],
    mara50: ['🏅', 'מרתוניסט/ית', '50 תשובות נכונות במרתון'],
    lab1: ['🧪', 'חוקר/ת', 'משלימים מעבדה חיה'],
    labAll: ['🔬', 'ראש/ת מעבדה', 'משלימים את כל המעבדות'],
    daily: ['📅', 'יומי', 'פותרים אתגר יומי'],
  };
  function award(key) {
    const g = G(); if (g.badges[key]) return;
    g.badges[key] = Date.now(); save();
    const b = BADGES[key]; banner(`${b[0]} תג חדש: ${b[1]}`); sfx('badge');
  }
  function addXP(n) {
    const g = G(); const before = rankOf(g.xp).name;
    g.xp += n; save();
    const after = rankOf(g.xp).name;
    if (after !== before) { banner(`⬆️ דרגה חדשה: ${after}!`); sfx('win'); confetti(); }
  }

  /* ---------------- sound & effects ---------------- */
  let actx = null;
  function sfx(kind) {
    if (!G().sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { good: [[660, .07], [990, .1]], bad: [[180, .18]], win: [[523, .1], [659, .1], [784, .1], [1047, .22]], badge: [[880, .08], [1175, .08], [1568, .16]], step: [[520, .06], [780, .08]], lose: [[300, .14], [220, .22]] }[kind] || [];
      let t = actx.currentTime;
      for (const [f, d] of notes) {
        const o = actx.createOscillator(), gn = actx.createGain();
        o.type = kind === 'bad' || kind === 'lose' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
        gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(.18, t + .01); gn.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(gn).connect(actx.destination); o.start(t); o.stop(t + d + .02); t += d * .9;
      }
    } catch (e) { }
  }
  function banner(text) {
    const b = E('div', { class: 'bq-banner' }, text); document.body.append(b);
    requestAnimationFrame(() => b.classList.add('on'));
    setTimeout(() => { b.classList.remove('on'); setTimeout(() => b.remove(), 400); }, 2600);
  }
  function confetti() {
    const cv = E('canvas', { class: 'bq-confetti' }); document.body.append(cv);
    const W = cv.width = innerWidth, Hh = cv.height = innerHeight, ctx = cv.getContext('2d');
    const cols = ['#2f6fde', '#1f9d61', '#c98a12', '#d64545', '#8a5cf6'];
    const ps = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - .5) * 200, y: Hh / 3, vx: (Math.random() - .5) * 12, vy: -Math.random() * 12 - 4, s: 4 + Math.random() * 6, c: cols[Math.random() * cols.length | 0], r: Math.random() * 6 }));
    let n = 0;
    (function frame() {
      ctx.clearRect(0, 0, W, Hh);
      for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += .35; p.r += .2; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }
      if (++n < 110) requestAnimationFrame(frame); else cv.remove();
    })();
  }
  function floatText(el, text) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const f = E('div', { class: 'bq-float', style: { left: (r.left + r.width / 2) + 'px', top: (r.top + window.scrollY) + 'px' } }, text);
    document.body.append(f); setTimeout(() => f.remove(), 900);
  }

  /* ---------------- question bank ---------------- */
  // every question: { key, ch, tag, prompt, opts[], correct, why, rec: fn(ok) }
  function mcq(key, ch, tag, prompt, right, wrongs, why, rec) {
    const ws = uniq(wrongs.filter(w => strip(w) !== strip(right))).slice(0, 3);
    const opts = shuffle([right, ...ws]);
    return { key, ch, tag, prompt, opts, correct: opts.indexOf(right), why, rec };
  }
  function recQuiz(id) {
    return ok => { const st = A.S.quiz[id] || { right: 0, wrong: 0 }; ok ? st.right++ : st.wrong++; st.last = ok ? 1 : 0; A.S.quiz[id] = st; };
  }
  function recCard(id) {
    // only cards already in the spaced-repetition deck are re-scheduled; new ones stay new
    return ok => { if (A.S.cards[id]) A.rateCard(id, ok ? 2 : 0); };
  }
  function quizQs(c) {
    return (c.quiz || []).map((x, i) => {
      const id = A.quizId(c, i);
      return mcq('q' + id, c.n, 'שאלה מהפרק', x[0], x[1][x[2]], x[1].filter((_, j) => j !== x[2]), x[3] || '', recQuiz(id));
    });
  }
  function cardQs(c) {
    const cards = c.cards || [];
    const near = A.CHAPTERS.filter(o => Math.abs(o.n - c.n) <= 1 && o !== c).flatMap(o => (o.cards || []).map(x => x[1]));
    return cards.map((x, i) => {
      const id = A.cardId(c, i);
      const others = shuffle(cards.filter((_, j) => j !== i).map(y => y[1]));
      return mcq('c' + id, c.n, 'כרטיסייה', x[0], x[1], others.length >= 3 ? others : others.concat(shuffle(near)), '', recCard(id));
    });
  }
  const ALL_ENZ = uniq(PATHS.flatMap(p => p.steps.map(s => s.e)));
  const ALL_MET = uniq(PATHS.flatMap(p => p.steps.map(s => s.p)));
  function pathQs(p) {
    const enz = p.steps.map(s => s.e), prods = p.steps.map(s => s.p);
    const qs = [];
    p.steps.forEach((s, i) => {
      const wrongE = shuffle(enz.filter(x => x !== s.e)).concat(shuffle(ALL_ENZ));
      const wrongP = shuffle(prods.filter(x => x !== s.p)).concat(shuffle(ALL_MET));
      qs.push(mcq(`pe:${p.id}:${i}`, p.ch, p.title + ' · אנזים', `איזה אנזים מזרז את ההמרה<div class="bq-rx">${en(s.s)} <span class="bq-arr">←</span> ${en(s.p)}</div>`, en(s.e), wrongE.map(en), s.n));
      qs.push(mcq(`pp:${p.id}:${i}`, p.ch, p.title + ' · תוצר', `מה התוצר של ${en(s.e)} ב${p.title}?<div class="bq-rx">${en(s.s)} <span class="bq-arr">←</span> ?</div>`, en(s.p), wrongP.map(en), s.n));
    });
    const y = p.yieldQ;
    if (y) qs.push(mcq(`py:${p.id}`, p.ch, p.title + ' · מאזן', y[0], y[1][y[2]], y[1].filter((_, j) => j !== y[2]), y[3]));
    return qs;
  }
  function matchQs(m) {
    return m.pairs.map(([l, r], i) => mcq(`m:${m.id}:${i}`, m.ch, m.title, `מה מתאים?<div class="bq-rx">${/[a-z]/i.test(strip(l)) ? en(l) : l}</div>`, r, shuffle(m.pairs.filter((_, j) => j !== i).map(x => x[1])), ''));
  }
  let BANK = null;
  function bank() {
    if (BANK) return BANK;
    BANK = {};
    for (const c of A.CHAPTERS) BANK[c.n] = { quiz: quizQs(c), card: cardQs(c), gen: [] };
    for (const p of PATHS) if (BANK[p.ch]) BANK[p.ch].gen.push(...pathQs(p));
    for (const m of MATCH) if (BANK[m.ch]) BANK[m.ch].gen.push(...matchQs(m));
    return BANK;
  }
  // a mixed set for the given chapters: what you got wrong last time comes first, then new material
  function questionsFor(chs, n) {
    const B = bank(), buckets = { quiz: [], card: [], gen: [] };
    for (const c of chs) if (B[c]) for (const k in buckets) buckets[k].push(...B[c][k]);
    const prio = q => {
      if (q.key[0] === 'q') { const st = A.S.quiz[q.key.slice(1)]; return !st ? 1 : st.last === 0 ? 0 : 2; }
      if (q.key[0] === 'c') { const st = A.S.cards[q.key.slice(1)]; return st && st.due <= Date.now() ? 0 : 2; }
      return 1.5;
    };
    for (const k in buckets) buckets[k] = buckets[k].map(q => [prio(q) + Math.random(), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const order = ['quiz', 'gen', 'quiz', 'card', 'gen'], out = [];
    for (let i = 0; out.length < n && Object.values(buckets).some(b => b.length); i++) { const b = buckets[order[i % order.length]]; if (b.length) out.push(b.shift()); }
    // fresh option order each time a question is used
    return out.map(q => { const opts = shuffle(q.opts); return Object.assign({}, q, { opts, correct: opts.indexOf(q.opts[q.correct]) }); });
  }

  /* ---------------- worlds & campaign ---------------- */
  const WORLDS = () => A.PARTS.map((p, i) => ({ w: i + 1, title: p.title, chs: A.CHAPTERS.filter(c => c.n >= p.from && c.n <= p.to).map(c => c.n) }));
  const lvlKey = c => 'ch' + c, bossKey = w => 'boss' + w;
  const totalStars = () => Object.values(G().stars).reduce((s, n) => s + n, 0);
  const starStr = s => '★'.repeat(s) + '☆'.repeat(3 - s);

  /* ================================================================ HUB ================================================================ */
  function viewHub(main) {
    const g = G(), rk = rankOf(g.xp);
    const pct = rk.next ? Math.round((g.xp - rk.from) / (rk.next[0] - rk.from) * 100) : 100;
    const today = A.today();
    const pathsDone = PATHS.filter(p => g.paths[p.id + ':full']).length;
    const wrap = E('div', { class: 'bq' },
      E('div', { class: 'bq-hero' },
        E('div', {},
          E('h1', {}, '🎮 מסע מטבולי'),
          E('p', { class: 'muted' }, 'בונים מסלולים מטבוליים שלב אחר שלב, מתאימים מושגים ומטפסים בדרגות. בלי שעון – לוקחים את הזמן ולומדים מכל טעות: מה שפספסת חוזר עד שתדע/י אותו.')),
        E('div', { class: 'bq-rank card' },
          E('div', { class: 'bq-rank-name' }, rk.name),
          E('div', { class: 'bar', style: { margin: '8px 0 6px' } }, E('i', { style: { width: pct + '%', background: 'linear-gradient(90deg,var(--accent),var(--warn))' } })),
          E('div', { class: 'muted', style: { fontSize: '.8rem' } }, `${g.xp.toLocaleString()} XP${rk.next ? ` · עוד ${(rk.next[0] - g.xp).toLocaleString()} ל"${rk.next[1]}"` : ''} · ⭐ ${totalStars()} · רצף שיא ×${g.bestCombo}`),
          E('button', { class: 'btn', style: { marginTop: '8px', padding: '5px 12px', fontSize: '.85rem' }, onclick: () => { g.sound = !g.sound; save(); A.route(); } }, g.sound ? '🔊 צלילים פועלים' : '🔇 צלילים כבויים'))),
      E('div', { class: 'bq-modes' },
        modeCard('🧪', 'מעבדה חיה', 'חדש: שש סימולציות – מזיזים פרוטונים, חותכים חלבונים, מכווננים אנזימים ומרעילים את שרשרת הנשימה.', '#/game/lab', `${Object.keys(g.labs || {}).length}/${window.BIOLabs ? BIOLabs.total : 0} מעבדות`),
        modeCard('🧭', 'בונה המסלולים', 'גליקוליזה, מעגל קרבס, β-אוקסידציה, מעגל האוראה ועוד: בוחרים את האנזים ואת התוצר בכל שלב.', '#/game/path', `${pathsDone}/${PATHS.length} מסלולים במצב מלא`),
        modeCard('🧩', 'התאמות', 'חומצות אמיניות, ויטמינים, קינטיקה, בקרה ואיתות – מתאימים זוגות.', '#/game/match', `${Object.keys(g.match).length}/${MATCH.length} ערכות`),
        modeCard('🏃', 'מרתון', 'שאלות ללא סוף מכל החומר. שלושה לבבות. כמה רחוק תגיע/י?', '#/game/marathon', `שיא: ${g.best.marathon || 0}`),
        modeCard('📅', 'אתגר יומי', 'מסלול מטבולי אחד ביום, במצב מלא.', '#/game/daily', g.daily[today] ? '✓ נפתר היום' : 'עוד לא נפתר היום')),
      E('h2', {}, 'הקמפיין'),
      E('p', { class: 'muted', style: { marginTop: '-6px' } }, 'שלב לכל פרק – שאלות מהפרק, כרטיסיות ומסלולים. כוכבים לפי הלבבות שנשארו. כוכב אחד לפחות בכל שלבי העולם פותח את הבוס.'));
    for (const w of WORLDS()) {
      const open = w.chs.every(c => (g.stars[lvlKey(c)] || 0) > 0);
      const bs = g.stars[bossKey(w.w)] || 0;
      wrap.append(E('div', { class: 'bq-world' },
        E('div', { class: 'part-title', style: { margin: '14px 0 8px' } }, `עולם ${w.w} · ${w.title}`),
        E('div', { class: 'bq-nodes' },
          w.chs.map(c => { const s = g.stars[lvlKey(c)] || 0; const ch = A.CHAPTERS.find(x => x.n === c); return E('a', { class: 'bq-node' + (s ? ' done' : ''), href: '#/game/level/' + c, title: ch.title }, E('b', {}, c), E('span', { class: 'bq-stars' }, starStr(s)), E('small', {}, ch.title)); }),
          E(open ? 'a' : 'div', { class: 'bq-node boss' + (open ? '' : ' locked') + (bs ? ' done' : ''), href: open ? '#/game/boss/' + w.w : null, title: open ? 'בוס העולם' : 'כוכב אחד לפחות בכל שלב בעולם הזה פותח את הבוס' },
            E('b', {}, open ? '👑' : '🔒'), E('span', { class: 'bq-stars' }, starStr(bs)), E('small', {}, 'בוס')))));
    }
    wrap.append(E('h2', {}, 'תגים'),
      E('div', { class: 'bq-badges' }, Object.entries(BADGES).map(([k, b]) => E('div', { class: 'bq-badge' + (g.badges[k] ? ' got' : ''), title: b[2] }, E('span', {}, b[0]), E('b', {}, b[1]), E('small', {}, b[2])))));
    main.append(wrap);
  }
  function modeCard(icon, title, text, href, meta) {
    return E('a', { class: 'card bq-mode', href }, E('div', { class: 'bq-mode-i' }, icon), E('div', {}, E('b', {}, title), E('p', {}, text), E('small', {}, meta)));
  }

  /* ================================================================ QUIZ RUNNER ================================================================ */
  // cfg: { title, questions, hearts, endless(n) -> question, onDone(result), next, back }
  function runQuiz(main, cfg) {
    const g = G(), maxH = cfg.hearts || 3;
    let queue = cfg.questions.slice(), idx = 0, hearts = maxH, combo = 0, score = 0, answered = 0, right = 0, done = false;
    const missed = [], requeued = new Set();
    const heartsEl = E('span', { class: 'bq-hearts' }), comboEl = E('span', { class: 'bq-combo' }), scoreEl = E('span', { class: 'bq-score' });
    const progEl = E('div', { class: 'bar', style: { margin: '4px 0 14px' } }, E('i', { style: { background: 'var(--accent)', width: '0' } }));
    const card = E('div', { class: 'card bq-card' });
    main.append(E('div', { class: 'bq bq-play' },
      E('div', { class: 'bq-top' }, E('a', { class: 'btn', href: cfg.back || '#/game', title: 'יציאה (ההתקדמות בסבב הזה תאבד)' }, '✕'), E('b', { class: 'bq-title' }, cfg.title), heartsEl, comboEl, scoreEl),
      cfg.endless ? null : progEl, card));
    function hud() {
      heartsEl.textContent = '❤️'.repeat(Math.max(0, hearts)) + '🤍'.repeat(Math.max(0, maxH - hearts));
      comboEl.textContent = combo >= 2 ? `🔥 ×${combo}` : '';
      comboEl.classList.toggle('hot', combo >= 5);
      scoreEl.textContent = cfg.endless ? `${right} ✓` : `${score.toLocaleString()} נק׳`;
      if (!cfg.endless) progEl.firstChild.style.width = (idx / queue.length * 100) + '%';
    }
    const current = () => { if (cfg.endless && !queue[idx]) { const q = cfg.endless(right); if (q) queue.push(q); } return queue[idx]; };
    function show() {
      if (done) return;
      const q = current();
      if (!q) return finish(true);
      hud();
      card.className = 'card bq-card in'; card.innerHTML = '';
      const opts = q.opts.map((o, i) => E('button', { class: 'opt bq-opt', html: `<span class="k">${i + 1}</span><span>${o}</span>`, onclick: () => answer(i) }));
      card.append(
        E('div', { class: 'bq-tag' }, q.tag, q.ch ? E('span', { class: 'muted' }, ' · פרק ' + q.ch) : null),
        E('div', { class: 'q bq-q', html: q.prompt }),
        E('div', { class: 'opts bq-opts' }, opts));
      A.setKeys(e => { const n = +e.key; if (n >= 1 && n <= q.opts.length) answer(n - 1); });
    }
    function answer(i) {
      if (done) return;
      const q = current(), ok = i === q.correct;
      answered++;
      [...card.querySelectorAll('.bq-opt')].forEach((b, j) => { b.disabled = true; if (j === q.correct) b.classList.add('correct'); else if (j === i) b.classList.add('wrong'); });
      if (q.rec) q.rec(ok);
      A.bump(); save();
      award('first');
      let cont;
      const next = () => { if (hearts <= 0) finish(false); else { idx++; show(); } };
      if (ok) {
        right++; combo++;
        g.bestCombo = Math.max(g.bestCombo, combo);
        if (combo >= 10) award('combo10'); if (combo >= 25) award('combo25');
        const mult = Math.min(5, 1 + Math.floor(combo / 3)), pts = 100 * mult;
        score += pts; addXP(4 * mult);
        floatText(card.querySelector('.bq-opt.correct'), `+${pts}${mult > 1 ? ' ×' + mult : ''}`);
        sfx('good'); hud();
        if (!q.why) { later(next, 700); A.setKeys(null); return; }
        cont = E('button', { class: 'btn primary', onclick: next }, 'המשך ←');
        card.append(E('div', { class: 'explain bq-good' }, E('b', {}, '✔ נכון! '), E('span', { html: q.why })), E('div', { class: 'row', style: { justifyContent: 'flex-end', marginTop: '10px' } }, cont));
      } else {
        combo = 0; hearts--;
        card.classList.add('shake'); sfx('bad');
        missed.push(q);
        if (!cfg.endless && !requeued.has(q.key)) { requeued.add(q.key); const again = shuffle(q.opts); queue.push(Object.assign({}, q, { opts: again, correct: again.indexOf(q.opts[q.correct]) })); }   // comes back at the end
        hud();
        cont = E('button', { class: 'btn primary', onclick: next }, hearts <= 0 ? 'לתוצאות' : 'הבנתי – המשך ←');
        card.append(E('div', { class: 'explain bq-bad' }, E('b', {}, 'לא בדיוק. '), E('span', { html: 'התשובה: <b>' + q.opts[q.correct] + '</b>' + (q.why ? '<br>' + q.why : '') })),
          E('div', { class: 'row', style: { justifyContent: 'flex-end', marginTop: '10px' } }, cont));
      }
      A.setKeys(e => { if (e.key === 'Enter' || e.code === 'Space') { e.preventDefault(); cont.click(); } });
    }
    function finish(cleared) {
      done = true; clearTimers();
      const acc = answered ? Math.round(right / answered * 100) : 0;
      const stars = cleared ? Math.max(1, hearts) : 0;
      const prevBest = cfg.key ? g.best[cfg.key] || 0 : 0;
      if (cfg.onDone) cfg.onDone({ cleared, stars, score, right, answered, hearts });
      card.className = 'card bq-card in'; card.innerHTML = '';
      progEl.firstChild.style.width = '100%';
      if ((cleared && stars) || (cfg.endless && right > prevBest)) { sfx('win'); confetti(); } else sfx('lose');
      card.append(
        E('div', { class: 'bq-result' },
          E('div', { class: 'bq-big' }, cfg.endless ? String(right) : cleared ? starStr(stars) : '💔'),
          E('h2', { style: { marginTop: '4px' } }, cfg.endless ? (right > prevBest ? 'שיא חדש!' : 'הסבב הסתיים') : cleared ? (stars === 3 ? 'ללא רבב!' : 'השלב הושלם!') : 'נגמרו הלבבות'),
          E('p', { class: 'muted' }, `${score ? score.toLocaleString() + ' נקודות · ' : ''}${right}/${answered} נכונות (${acc}%)`)),
        missed.length ? E('div', { class: 'bq-review' }, E('h3', {}, 'ללמוד מאלה'),
          uniq(missed.map(q => q.key)).map(k => missed.find(q => q.key === k)).map(q => E('div', { class: 'bq-rev' }, E('div', { html: q.prompt }), E('div', { class: 'bq-rev-a', html: '✔ ' + q.opts[q.correct] }), q.why ? E('div', { class: 'muted', html: q.why }) : null))) : null,
        E('div', { class: 'row', style: { justifyContent: 'center', marginTop: '16px' } },
          E('button', { class: 'btn primary', onclick: () => A.route() }, cleared || cfg.endless ? 'שוב' : 'לנסות שוב'),
          cfg.next && cleared ? E('a', { class: 'btn', href: cfg.next }, 'לשלב הבא ←') : null,
          E('a', { class: 'btn', href: cfg.back || '#/game' }, 'למפה')));
      A.setKeys(e => { if (e.key === 'Enter') A.route(); });
    }
    show();
  }

  function viewLevel(main, n) {
    const c = A.CHAPTERS.find(x => x.n === n); if (!c) { location.hash = '#/game'; return; }
    const next = A.CHAPTERS.find(x => x.n === n + 1);
    runQuiz(main, {
      title: `פרק ${n} · ${c.title}`, questions: questionsFor([n], 12), hearts: 3, next: next ? '#/game/level/' + next.n : null,
      onDone: r => {
        const g = G(), k = lvlKey(n);
        if (r.cleared) { g.stars[k] = Math.max(g.stars[k] || 0, r.stars); addXP(40 * r.stars); if (r.stars === 3) award('perfect'); }
        save();
      },
    });
  }
  function viewBoss(main, w) {
    const W = WORLDS().find(x => x.w === w), g = G();
    if (!W || !W.chs.every(c => (g.stars[lvlKey(c)] || 0) > 0)) { location.hash = '#/game'; return; }
    runQuiz(main, {
      title: `👑 בוס · עולם ${w}`, questions: questionsFor(W.chs, Math.min(20, 8 + W.chs.length * 2)), hearts: 3,
      onDone: r => { if (r.cleared) { g.stars[bossKey(w)] = Math.max(g.stars[bossKey(w)] || 0, r.stars); award('world'); addXP(120 * r.stars); save(); } },
    });
  }
  function viewMarathon(main) {
    const g = G();
    const played = A.CHAPTERS.map(c => c.n).filter(n => g.stars[lvlKey(n)]);
    const chs = played.length >= 2 ? played : A.CHAPTERS.map(c => c.n);
    let pool = [];
    runQuiz(main, {
      title: '🏃 מרתון', questions: [], hearts: 3, key: 'marathon',
      endless: () => { if (!pool.length) pool = questionsFor(chs, 80); return pool.shift(); },
      onDone: r => { g.best.marathon = Math.max(g.best.marathon || 0, r.right); addXP(r.right * 3); if (r.right >= 20) award('mara20'); if (r.right >= 50) award('mara50'); save(); },
    });
  }

  /* ================================================================ PATHWAY BUILDER ================================================================ */
  const MODES = { full: ['מלא', 'בוחרים גם את האנזים וגם את התוצר בכל שלב'], enz: ['אנזימים', 'התוצרים גלויים – בוחרים את האנזים'], prod: ['תוצרים', 'האנזים גלוי – בוחרים את התוצר'] };
  function viewPathMenu(main) {
    const g = G();
    main.append(E('div', { class: 'bq' },
      E('a', { class: 'btn', href: '#/game' }, '→ למסע'),
      E('h1', {}, '🧭 בונה המסלולים'),
      E('p', { class: 'muted' }, 'בכל שלב רואים את המטבוליט הנוכחי ובוחרים מהכרטיסים את האנזים שפועל עליו ואת התוצר. טעות עולה לב – ומסבירה מה האנזים הזה עושה באמת. אחרי כל שלב נכון מופיע הסבר על הבקרה והאנרגיה. בסוף – שאלת מאזן.'),
      E('div', { class: 'bq-paths' }, PATHS.map(p => E('div', { class: 'card bq-path' },
        E('div', { class: 'row' }, E('span', { class: 'bq-mode-i' }, p.icon), E('div', { style: { flex: 1 } }, E('b', {}, p.title), E('div', { class: 'muted', style: { fontSize: '.82rem' }, html: `פרק ${p.ch} · ${p.steps.length} שלבים · ${en(p.sub)}` }))),
        E('div', { class: 'row', style: { marginTop: '10px', gap: '6px' } }, Object.entries(MODES).map(([m, [name, desc]]) => {
          const s = g.paths[p.id + ':' + m] || 0;
          return E('a', { class: 'btn' + (m === 'full' ? ' primary' : ''), href: `#/game/path/${p.id}/${m}`, title: desc }, name, s ? E('span', { class: 'bq-stars', style: { color: m === 'full' ? '#fff' : '' } }, ' ' + '★'.repeat(s)) : null);
        })))))));
  }

  function viewPath(main, id, mode, opts = {}) {
    const p = PATHS.find(x => x.id === id); if (!p) { location.hash = '#/game/path'; return; }
    mode = MODES[mode] ? mode : 'full';
    const g = G();
    const needE = mode !== 'prod', needP = mode !== 'enz';
    const maxH = mode === 'full' ? 5 : 3;
    let i = 0, phase = needE ? 'e' : 'p', hearts = maxH, mistakes = 0, hints = 0, over = false;
    const others = PATHS.filter(x => x !== p);
    const extraE = shuffle(uniq(others.flatMap(x => x.steps.map(s => s.e))).filter(e => !p.steps.some(s => s.e === e))).slice(0, 3);
    const extraP = shuffle(uniq(others.flatMap(x => x.steps.map(s => s.p))).filter(m => !p.steps.some(s => s.p === m))).slice(0, 3);
    const enzPal = shuffle(uniq(p.steps.map(s => s.e)).concat(extraE));
    const prodPal = shuffle(uniq(p.steps.map(s => s.p)).concat(extraP));
    const usedE = new Set(), usedP = new Set();
    const heartsEl = E('span', { class: 'bq-hearts' }), stepEl = E('span', { class: 'bq-score' });
    const chain = E('div', { class: 'bq-chain' }), msg = E('div', { class: 'bq-msg' });
    const palE = E('div', { class: 'bq-pal' }), palP = E('div', { class: 'bq-pal' });
    const secE = E('div', {}, E('h3', { class: 'bq-pal-h' }, '🧪 אנזימים'), palE), secP = E('div', {}, E('h3', { class: 'bq-pal-h' }, '⚗️ תוצרים'), palP);
    const hintBtn = E('button', { class: 'btn', onclick: hint }, '💡 רמז');
    main.append(E('div', { class: 'bq bq-play' },
      E('div', { class: 'bq-top' }, E('a', { class: 'btn', href: opts.back || '#/game/path' }, '✕'), E('b', { class: 'bq-title' }, `${p.icon} ${opts.title || p.title} · ${MODES[mode][0]}`), heartsEl, stepEl),
      E('div', { class: 'muted', style: { fontSize: '.85rem', marginBottom: '8px' }, html: en(p.sub) }),
      chain, msg, secE, secP,
      E('div', { class: 'row', style: { marginTop: '14px' } }, hintBtn, E('button', { class: 'btn', onclick: () => reveal() }, 'להראות את כל המסלול'))));
    function tile(name, kind) {
      const used = (kind === 'e' ? usedE : usedP).has(name);
      return E('button', { class: 'bq-tile ' + kind + (used ? ' used' : ''), disabled: used || over || phase !== kind, html: en(name), onclick: ev => pick(kind, name, ev.currentTarget) });
    }
    function draw() {
      heartsEl.textContent = '❤️'.repeat(hearts) + '🤍'.repeat(maxH - hearts);
      stepEl.textContent = `שלב ${Math.min(i + 1, p.steps.length)}/${p.steps.length}`;
      chain.innerHTML = '';
      p.steps.forEach((s, k) => {
        if (k > i) return;
        const cur = k === i && !over;
        if (k === 0 || s.s !== p.steps[k - 1].p) chain.append(E('div', { class: 'bq-met' + (cur && phase !== 'done' ? ' cur' : ''), html: en(s.s) }));
        const showE = k < i || !needE || (cur && phase === 'p');
        const showP = k < i || (cur && !needP);
        chain.append(E('div', { class: 'bq-enz' + (cur ? ' cur' : '') + (s.irr ? ' irr' : ''), title: s.irr ? 'שלב בלתי הפיך / מווסת' : '' },
          E('span', { html: showE ? en(s.e) : (cur && phase === 'e' ? '❓ אנזים' : '…') }), s.x && k < i ? E('small', { html: en(s.x) }) : null, E('i', {}, '←')));
        chain.append(E('div', { class: 'bq-met' + (cur ? ' next' : '') + (k === p.steps.length - 1 && k < i ? ' final' : ''), html: showP ? en(s.p) : (cur ? (phase === 'p' ? '❓ תוצר' : '?') : '') }));
      });
      chain.scrollLeft = -chain.scrollWidth;
      palE.innerHTML = ''; palP.innerHTML = '';
      enzPal.forEach(n => palE.append(tile(n, 'e')));
      prodPal.forEach(n => palP.append(tile(n, 'p')));
      secE.style.display = needE ? '' : 'none';
      secP.style.display = needP ? '' : 'none';
      secE.classList.toggle('active', phase === 'e'); secP.classList.toggle('active', phase === 'p');
    }
    function say(html, cls) { msg.className = 'bq-msg in ' + (cls || ''); msg.innerHTML = html; }
    function prompt() {
      const s = p.steps[i];
      if (phase === 'e') say(`שלב ${i + 1}: איזה אנזים פועל על ${en(s.s)}?${needP ? '' : ` (התוצר: ${en(s.p)})`}`);
      else say(`שלב ${i + 1}: ${en(s.e)} פועל על ${en(s.s)}. מה התוצר?`);
    }
    function describeE(name) {
      for (const x of PATHS) { const s = x.steps.find(y => y.e === name); if (s) return `${en(name)} מזרז ${en(s.s)} ← ${en(s.p)} (${x.title}).`; }
      return '';
    }
    function pick(kind, name, btn) {
      if (over || kind !== phase) return;
      const s = p.steps[i];
      const ok = kind === 'e' ? name === s.e : name === s.p;
      if (!ok) {
        hearts--; mistakes++; sfx('bad');
        btn.classList.add('shake'); later(() => btn.classList.remove('shake'), 450);
        let why;
        if (kind === 'e') why = describeE(name);
        else { const at = p.steps.findIndex(y => y.p === name); why = at < 0 ? `${en(name)} לא נוצר במסלול הזה.` : at < i ? `${en(name)} נוצר כבר בשלב ${at + 1}.` : `${en(name)} נוצר בהמשך המסלול (שלב ${at + 1}).`; }
        say(`<b>לא זה.</b> ${why}`, 'bad');
        heartsEl.textContent = '❤️'.repeat(Math.max(0, hearts)) + '🤍'.repeat(maxH - Math.max(0, hearts));
        if (hearts <= 0) fail();
        return;
      }
      sfx('step');
      (kind === 'e' ? usedE : usedP).add(name);
      if (kind === 'e' && needP) { phase = 'p'; draw(); prompt(); return; }
      // step done
      i++;
      const last = i >= p.steps.length;
      phase = last ? 'done' : (needE ? 'e' : 'p');
      addXP(6); A.bump(); save();
      draw();
      const cont = E('button', { class: 'btn primary', onclick: () => { if (last) finale(); else { draw(); prompt(); } } }, last ? 'לשאלת המאזן ←' : 'לשלב הבא ←');
      say(`<b>✔ ${en(s.s)} ← ${en(s.p)}</b>${s.x ? ` <span class="chip">${en(s.x)}</span>` : ''}${s.irr ? ' <span class="chip bq-irr">בלתי הפיך / מווסת</span>' : ''}<div style="margin-top:6px">${s.n}</div>`, 'good');
      msg.append(E('div', { class: 'row', style: { justifyContent: 'flex-end', marginTop: '10px' } }, cont));
      A.setKeys(e => { if (e.key === 'Enter' || e.code === 'Space') { e.preventDefault(); A.setKeys(null); cont.click(); } });
      setDisabled();
    }
    const setDisabled = () => main.querySelectorAll('.bq-tile').forEach(b => b.disabled = true);
    function hint() {
      if (over || phase === 'done') return;
      hints++;
      const want = phase === 'e' ? p.steps[i].e : p.steps[i].p;
      main.querySelectorAll('.bq-tile.' + phase).forEach(b => b.classList.toggle('glow', strip(b.innerHTML) === want));
    }
    function finale() {
      A.setKeys(null);
      const y = p.yieldQ;
      if (!y) return win(true);
      const order = shuffle(y[1].map((_, k) => k));
      say(`<b>שאלת מאזן:</b> ${y[0]}`, '');
      const box = E('div', { class: 'opts', style: { marginTop: '10px' } }, order.map(k => E('button', { class: 'opt', html: y[1][k], onclick: ev => {
        box.querySelectorAll('button').forEach(b => b.disabled = true);
        const ok = k === y[2];
        ev.currentTarget.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) { box.children[order.indexOf(y[2])].classList.add('correct'); mistakes++; sfx('bad'); } else sfx('good');
        msg.append(E('div', { class: 'explain', html: y[3] }), E('div', { class: 'row', style: { justifyContent: 'flex-end', marginTop: '10px' } }, E('button', { class: 'btn primary', onclick: () => win(ok) }, 'לסיכום ←')));
      } })));
      msg.append(box);
    }
    function win() {
      over = true;
      const stars = mistakes === 0 && !hints ? 3 : mistakes <= 2 && hints <= 1 ? 2 : 1;
      const k = p.id + ':' + mode;
      g.paths[k] = Math.max(g.paths[k] || 0, stars);
      award('path1');
      if (mode === 'full' && stars === 3) award('pathPerfect');
      if (PATHS.every(x => g.paths[x.id + ':full'])) award('pathAll');
      addXP(30 * stars + 5 * p.steps.length); save();
      if (opts.onWin) opts.onWin(stars);
      sfx('win'); confetti();
      draw(); setDisabled();
      say(`<div class="bq-big">${starStr(stars)}</div><b>${p.title} – הושלם!</b> ${!mistakes ? 'בלי טעויות' : mistakes === 1 ? 'טעות אחת' : `${mistakes} טעויות`}${!hints ? '' : hints === 1 ? ' · רמז אחד' : ` · ${hints} רמזים`}.`, 'good');
      msg.append(summary(p), E('div', { class: 'row', style: { justifyContent: 'center', marginTop: '12px' } },
        E('button', { class: 'btn primary', onclick: () => A.route() }, 'שוב'),
        mode !== 'full' ? E('a', { class: 'btn', href: `#/game/path/${p.id}/full` }, 'במצב מלא ←') : null,
        E('a', { class: 'btn', href: opts.back || '#/game/path' }, 'לכל המסלולים')));
    }
    function fail() {
      over = true; sfx('lose'); setDisabled();
      say('<b>💔 נגמרו הלבבות.</b> הנה המסלול המלא – עברו עליו ונסו שוב.', 'bad');
      msg.append(summary(p), E('div', { class: 'row', style: { justifyContent: 'center', marginTop: '12px' } },
        E('button', { class: 'btn primary', onclick: () => A.route() }, 'לנסות שוב'), E('a', { class: 'btn', href: opts.back || '#/game/path' }, 'לכל המסלולים')));
    }
    function reveal() { if (over) return; over = true; setDisabled(); say('<b>המסלול המלא:</b>'); msg.append(summary(p), E('div', { class: 'row', style: { justifyContent: 'center', marginTop: '12px' } }, E('button', { class: 'btn primary', onclick: () => A.route() }, 'לנסות בעצמי'))); }
    A.setKeys(e => { if (e.key === 'h') hint(); });
    draw(); prompt();
  }
  function summary(p) {
    return E('div', { class: 'bq-sum' }, p.steps.map((s, k) => E('div', { class: 'bq-sum-row' + (s.irr ? ' irr' : '') },
      E('div', { class: 'bq-sum-n' }, k + 1),
      E('div', {}, E('div', { html: `${en(s.s)} <span class="bq-arr">←</span> ${en(s.p)}` }), E('div', { class: 'bq-sum-e', html: en(s.e) + (s.x ? ` · ${en(s.x)}` : '') + (s.irr ? ' · <b>בלתי הפיך / מווסת</b>' : '') }), E('div', { class: 'muted', style: { fontSize: '.88rem' }, html: s.n })))));
  }

  function viewDaily(main) {
    const today = A.today();
    let h = 0; for (const ch of today) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const p = PATHS[h % PATHS.length];
    viewPath(main, p.id, 'full', { title: 'אתגר יומי · ' + p.title, back: '#/game', onWin: s => { const g = G(); g.daily[today] = Math.max(g.daily[today] || 0, s); award('daily'); save(); } });
  }

  /* ================================================================ MATCHING ================================================================ */
  function viewMatchMenu(main) {
    const g = G();
    main.append(E('div', { class: 'bq' },
      E('a', { class: 'btn', href: '#/game' }, '→ למסע'),
      E('h1', {}, '🧩 התאמות'),
      E('p', { class: 'muted' }, 'בוחרים פריט בעמודה אחת ואז את בן הזוג שלו בעמודה השנייה. שלושה סבבים של עד 6 זוגות, שלושה לבבות.'),
      E('div', { class: 'bq-modes' }, MATCH.map(m => modeCard(m.icon, m.title, `${m.hint} · פרק ${m.ch}`, '#/game/match/' + m.id, g.match[m.id] ? starStr(g.match[m.id]) : `${m.pairs.length} זוגות`)))));
  }
  function viewMatch(main, id) {
    const m = MATCH.find(x => x.id === id); if (!m) { location.hash = '#/game/match'; return; }
    const g = G();
    const all = shuffle(m.pairs), rounds = [];
    for (let k = 0; k < all.length && rounds.length < 3; k += 6) rounds.push(all.slice(k, k + 6));
    if (rounds.length > 1 && rounds[rounds.length - 1].length < 3) rounds[rounds.length - 2].push(...rounds.pop());
    let r = 0, hearts = 3, mistakes = 0, sel = null, left = 0, over = false;
    const heartsEl = E('span', { class: 'bq-hearts' }), roundEl = E('span', { class: 'bq-score' });
    const board = E('div', { class: 'bq-board' }), msg = E('div', { class: 'bq-msg' });
    main.append(E('div', { class: 'bq bq-play' },
      E('div', { class: 'bq-top' }, E('a', { class: 'btn', href: '#/game/match' }, '✕'), E('b', { class: 'bq-title' }, `${m.icon} ${m.title}`), heartsEl, roundEl),
      E('p', { class: 'muted', style: { margin: '0 0 10px' } }, m.hint), board, msg));
    const label = s => /[a-z]/i.test(strip(s)) && !/[֐-׿]/.test(strip(s)) ? en(s) : s;
    function hud() { heartsEl.textContent = '❤️'.repeat(Math.max(0, hearts)) + '🤍'.repeat(3 - Math.max(0, hearts)); roundEl.textContent = `סבב ${r + 1}/${rounds.length}`; }
    function deal() {
      const pairs = rounds[r]; left = pairs.length; sel = null;
      board.innerHTML = '';
      const colA = E('div', { class: 'bq-col' }), colB = E('div', { class: 'bq-col' });
      pairs.forEach(([a], k) => colA.append(E('button', { class: 'bq-mt a', 'data-k': k, html: label(a), onclick: ev => tap(ev.currentTarget) })));
      shuffle(pairs.map((p, k) => [p[1], k])).forEach(([b, k]) => colB.append(E('button', { class: 'bq-mt b', 'data-k': k, html: label(b), onclick: ev => tap(ev.currentTarget) })));
      board.append(colA, colB);
      hud(); say('בחרו פריט, ואז את בן הזוג שלו.');
    }
    function say(html, cls) { msg.className = 'bq-msg in ' + (cls || ''); msg.innerHTML = html; }
    function tap(b) {
      if (over || b.classList.contains('done')) return;
      if (!sel || sel.classList.contains(b.classList.contains('a') ? 'a' : 'b')) {
        if (sel) sel.classList.remove('sel');
        sel = b; b.classList.add('sel'); return;
      }
      const a = sel; sel = null; a.classList.remove('sel');
      if (a.dataset.k === b.dataset.k) {
        [a, b].forEach(x => { x.classList.add('done'); x.disabled = true; });
        sfx('good'); addXP(3); left--;
        const pr = rounds[r][+a.dataset.k];
        say(`✔ ${label(pr[0])} ↔ ${label(pr[1])}`, 'good');
        if (!left) later(nextRound, 600);
      } else {
        hearts--; mistakes++; sfx('bad'); hud();
        [a, b].forEach(x => { x.classList.add('shake', 'bad'); later(() => x.classList.remove('shake', 'bad'), 500); });
        const A0 = a.classList.contains('a') ? a : b;
        const pr = rounds[r][+A0.dataset.k];
        say(`<b>לא זוג.</b> ${label(pr[0])} ↔ ${label(pr[1])}`, 'bad');
        if (hearts <= 0) end(false);
      }
    }
    function nextRound() { r++; if (r >= rounds.length) end(true); else deal(); }
    function end(won) {
      over = true; A.bump(); save();
      const stars = won ? (mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1) : 0;
      if (won) { g.match[m.id] = Math.max(g.match[m.id] || 0, stars); addXP(20 * stars); if (!mistakes) award('match'); save(); sfx('win'); confetti(); } else sfx('lose');
      board.innerHTML = '';
      board.append(E('div', { class: 'bq-result', style: { gridColumn: '1 / -1' } }, E('div', { class: 'bq-big' }, won ? starStr(stars) : '💔'), E('h2', {}, won ? (stars === 3 ? 'ללא טעויות!' : 'הושלם!') : 'נגמרו הלבבות')));
      say('<b>כל הזוגות בערכה:</b>');
      msg.append(E('div', { class: 'bq-sum' }, m.pairs.map(([a, b]) => E('div', { class: 'bq-sum-row' }, E('div', { html: `<b>${label(a)}</b> – ${label(b)}` })))),
        E('div', { class: 'row', style: { justifyContent: 'center', marginTop: '12px' } }, E('button', { class: 'btn primary', onclick: () => A.route() }, 'שוב'), E('a', { class: 'btn', href: '#/game/match' }, 'לכל הערכות')));
    }
    deal();
  }

  /* ================================================================ entry ================================================================ */
  window.BIOGame = {
    view(main, args, api) {
      A = api; clearTimers(); BANK = null;
      const [a, b, c] = args;
      main.innerHTML = ''; window.scrollTo(0, 0);
      if (!a) return viewHub(main);
      if (a === 'level') return viewLevel(main, +b);
      if (a === 'boss') return viewBoss(main, +b);
      if (a === 'marathon') return viewMarathon(main);
      if (a === 'path') return b ? viewPath(main, b, c) : viewPathMenu(main);
      if (a === 'match') return b ? viewMatch(main, b) : viewMatchMenu(main);
      if (a === 'lab' && window.BIOLabs) return window.BIOLabs.view(main, b, A, { E, G, sfx, confetti, addXP, award });
      if (a === 'daily') return viewDaily(main);
      viewHub(main);
    },
  };
})();
