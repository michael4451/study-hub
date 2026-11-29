/* Synthesis Quest — a game that trains the core skills of organic chemistry:
   predicting products, choosing reagents, recognising reaction types, concepts,
   and planning multi-step syntheses. Every answer also feeds the app's spaced repetition. */
(function () {
  'use strict';
  const COMP = window.OCQ_COMPOUNDS, REAG = window.OCQ_REAGENTS, RXN = window.OCQ_RXNS;
  let A;                       // helpers handed over by app.js
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers.clear(); };

  /* ---------------- persistent game state (inside the app's progress, so backups include it) --------------- */
  function G() {
    const S = A.St.S;
    S.game = Object.assign({ stars: {}, best: {}, xp: 0, bestCombo: 0, forge: { solved: 0, perfect: 0, played: 0 }, badges: {}, daily: {}, sound: true }, S.game || {});
    return S.game;
  }
  const save = () => A.St.save();
  const RANKS = [[0, 'Novice'], [400, 'Lab Apprentice'], [1200, 'Bench Chemist'], [3000, 'Mechanism Maven'], [6500, 'Synthesis Wizard'], [12000, 'Grand Synthesist'], [20000, 'Nobel Contender']];
  const rankOf = xp => { let r = RANKS[0], next = null; for (let i = 0; i < RANKS.length; i++) { if (xp >= RANKS[i][0]) { r = RANKS[i]; next = RANKS[i + 1] || null; } } return { name: r[1], from: r[0], next }; };
  const BADGES = {
    first: ['🧪', 'First reaction', 'Answer your first question'],
    combo10: ['🔥', 'On fire', 'Reach a ×10 streak'],
    combo25: ['☄️', 'Chain reaction', 'Reach a ×25 streak'],
    perfect: ['💎', 'Flawless', 'Clear a level without losing a heart'],
    world: ['🗺️', 'World conqueror', 'Beat a world boss'],
    forge1: ['⚗️', 'First synthesis', 'Solve a Forge puzzle'],
    forge10: ['🏗️', 'Architect', 'Solve 10 Forge puzzles'],
    forgePerfect: ['🎯', 'Most efficient route', 'Solve a hard Forge puzzle in the minimum steps'],
    rush20: ['⚡', 'Lightning', 'Score 20 in Reaction Rush'],
    rush50: ['🌩️', 'Storm chaser', 'Score 50 in Reaction Rush'],
    daily: ['📅', 'Daily chemist', 'Solve a daily puzzle'],
    allstars: ['🌟', 'Star collector', 'Earn 50 stars'],
    arrow1: ['🏹', 'Arrow pusher', 'Complete a mechanism in Arrow Pusher'],
    arrowPerfect: ['🎯', 'Clean arrows', 'A mechanism with no wrong arrows and no hints'],
    arrowAll: ['🧠', 'Mechanism master', 'Complete every Arrow Pusher mechanism'],
    resAll: ['🔄', 'Resonance pro', 'Complete every Resonance Builder level'],
    radAll: ['🪝', 'Radical thinker', 'Complete every Radical Arrows level'],
    acidAll: ['⚖️', 'pKa sense', 'Complete every Acid–Base Arena level'],
    stereoAll: ['🪞', 'Mirror master', 'Complete every Stereo Studio level'],
    retroAll: ['🔙', 'Retro thinker', 'Solve a retrosynthesis on every difficulty'],
  };
  function award(key) {
    const g = G(); if (g.badges[key]) return;
    g.badges[key] = Date.now(); save();
    const b = BADGES[key]; banner(`${b[0]} Badge unlocked: ${b[1]}`);
    sfx('badge');
  }
  function addXP(n) {
    const g = G(); const before = rankOf(g.xp).name;
    g.xp += n; save();
    const after = rankOf(g.xp).name;
    if (after !== before) { banner(`⬆️ New rank: ${after}!`); sfx('win'); confetti(); }
  }

  /* ---------------- sound (tiny synth, no files) ---------------- */
  let actx = null;
  function sfx(kind) {
    if (!G().sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { good: [[660, .07], [990, .1]], bad: [[180, .18]], tick: [[1200, .03]], win: [[523, .1], [659, .1], [784, .1], [1047, .22]], badge: [[880, .08], [1175, .08], [1568, .16]], step: [[520, .06], [780, .08]], lose: [[300, .14], [220, .22]] }[kind] || [];
      let t = actx.currentTime;
      for (const [f, d] of notes) {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === 'bad' || kind === 'lose' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .02); t += d * .9;
      }
    } catch (e) { }
  }

  /* ---------------- effects ---------------- */
  function banner(text) {
    const b = A.H('div', { class: 'gq-banner' }, text); document.body.append(b);
    requestAnimationFrame(() => b.classList.add('on'));
    setTimeout(() => { b.classList.remove('on'); setTimeout(() => b.remove(), 400); }, 2400);
  }
  function confetti() {
    const cv = A.H('canvas', { class: 'gq-confetti' }); document.body.append(cv);
    const W = cv.width = innerWidth, Hh = cv.height = innerHeight, ctx = cv.getContext('2d');
    const cols = ['#3cc4ae', '#f0a840', '#ef7a7a', '#7c95ff', '#ffd34d'];
    const ps = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - .5) * 200, y: Hh / 3, vx: (Math.random() - .5) * 12, vy: -Math.random() * 12 - 4, s: 4 + Math.random() * 6, c: cols[Math.random() * cols.length | 0], r: Math.random() * 6 }));
    let n = 0;
    (function frame() {
      ctx.clearRect(0, 0, W, Hh);
      for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += .35; p.r += .2; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }
      if (++n < 110) requestAnimationFrame(frame); else cv.remove();
    })();
  }
  function floatText(el, text, cls) {
    const r = el.getBoundingClientRect();
    const f = A.H('div', { class: 'gq-float ' + (cls || ''), style: { left: (r.left + r.width / 2) + 'px', top: (r.top + window.scrollY) + 'px' } }, text);
    document.body.append(f); setTimeout(() => f.remove(), 900);
  }

  /* ---------------- question generation ---------------- */
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickN = (arr, n) => shuffle(arr).slice(0, n);
  const uniqBy = (arr, key) => { const s = new Set(); return arr.filter(x => { const k = key(x); if (s.has(k)) return false; s.add(k); return true; }); };
  const cmpd = k => COMP[k] ? `<b>${A.fmt(COMP[k][1])}</b><small>${A.esc(COMP[k][0])}</small>` : k;
  const reagHTML = k => A.fmt(REAG[k][0]);

  function rxQuestion(r, kind) {
    const pool = A.rxs.filter(x => x !== r);
    const near = (x) => Math.abs(x.ch - r.ch);
    const byNear = pool.slice().sort((a, b) => near(a) - near(b) + (Math.random() - .5) * 3);
    if (kind === 'prod') {
      const opts = uniqBy([r.prod, ...byNear.map(x => x.prod)].filter(p => p !== r.sub), x => x).slice(0, 4);
      if (opts.length < 4) return null;
      return mk('Predict the product', r.id, r.ch, `<div class="gq-rx"><span class="gq-f">${A.fmt(r.sub)}</span> <span class="gq-arrow">—${A.fmt(r.reag)}→</span> <span class="gq-q">?</span></div>`, opts.map(A.fmt), 0, A.fmt(r.note) + (r.name ? `<div class="gq-tagline">${A.esc(r.name)}</div>` : ''));
    }
    if (kind === 'reag') {
      const opts = uniqBy([r.reag, ...byNear.filter(x => x.prod !== r.prod).map(x => x.reag)], x => x).slice(0, 4);
      if (opts.length < 4) return null;
      return mk('Choose the reagent', r.id, r.ch, `<div class="gq-rx"><span class="gq-f">${A.fmt(r.sub)}</span> <span class="gq-arrow">—?→</span> <span class="gq-f">${A.fmt(r.prod)}</span></div>`, opts.map(A.fmt), 0, A.fmt(r.note));
    }
    if (kind === 'name' && r.name) {
      const opts = uniqBy([r.name, ...byNear.map(x => x.name).filter(Boolean)], x => x.toLowerCase()).slice(0, 4);
      if (opts.length < 4) return null;
      return mk('Name the reaction', r.id, r.ch, `<div class="gq-rx"><span class="gq-f">${A.fmt(r.sub)}</span> <span class="gq-arrow">—${A.fmt(r.reag)}→</span> <span class="gq-f">${A.fmt(r.prod)}</span></div>`, opts.map(A.esc), 0, A.fmt(r.note));
    }
    return null;
  }
  function mcqQuestion(q) {
    return mk('Concept', q.id, q.ch, `<div class="gq-prompt">${A.fmt(q.q)}</div>`, q.opts.map(A.fmt), q.a, A.fmt(q.why));
  }
  function netQuestion(e, kind) {
    const [from, rg, to, ch, why] = e;
    if (kind === 'nprod') {
      const others = uniqBy([to, ...shuffle(RXN.filter(x => (x[1] === rg || x[0] === from) && x[2] !== to).map(x => x[2])), ...shuffle(Object.keys(COMP))].filter(k => k !== from), x => x).slice(0, 4);
      return mk('Predict the product', null, ch, `<div class="gq-rx">${cmpd(from)} <span class="gq-arrow">—${reagHTML(rg)}→</span> <span class="gq-q">?</span></div>`, others.map(cmpd), 0, A.fmt(why));
    }
    const sameResult = new Set(RXN.filter(x => x[0] === from && x[2] === to).map(x => x[1]));
    const others = uniqBy([rg, ...shuffle(RXN.filter(x => x[0] === from && !sameResult.has(x[1])).map(x => x[1])), ...shuffle(Object.keys(REAG).filter(k => !sameResult.has(k)))], x => x).slice(0, 4);
    return mk('Choose the reagent', null, ch, `<div class="gq-rx">${cmpd(from)} <span class="gq-arrow">—?→</span> ${cmpd(to)}</div>`, others.map(reagHTML), 0, A.fmt(why));
  }
  function mk(tag, id, ch, prompt, opts, correct, why) {
    // shuffle options, remember where the right one went
    const order = shuffle(opts.map((o, i) => i));
    return { tag, id, ch, prompt, opts: order.map(i => opts[i]), correct: order.indexOf(correct), why };
  }
  // questions for a set of chapters; items that are due or new come first
  function questionsFor(chs, n) {
    const set = new Set(chs);
    const st = id => A.St.state(id);
    const prio = it => { const s = st(it.id); if (!s) return 1 + Math.random(); if (s.d <= Date.now()) return Math.random(); return 2 + Math.random() + (s.i || 0) / 10; };
    const rx = A.rxs.filter(r => set.has(r.ch)).sort((a, b) => prio(a) - prio(b));
    const mq = A.mcqs.filter(q => set.has(q.ch)).sort((a, b) => prio(a) - prio(b));
    const ne = shuffle(RXN.filter(e => set.has(e[3])));
    const out = [];
    const kinds = ['prod', 'reag', 'prod', 'name'];
    let i = 0;
    while (out.length < n && (rx.length || mq.length || ne.length)) {
      const turn = i++ % 4;
      if ((turn === 0 || turn === 2) && rx.length) { const r = rx.shift(); const q = rxQuestion(r, kinds[(Math.random() * 4) | 0]) || rxQuestion(r, 'prod'); if (q) out.push(q); }
      else if (turn === 1 && mq.length) out.push(mcqQuestion(mq.shift()));
      else if (turn === 3 && ne.length) out.push(netQuestion(ne.shift(), Math.random() < .5 ? 'nprod' : 'nreag'));
      else if (mq.length) out.push(mcqQuestion(mq.shift()));
      else if (rx.length) { const q = rxQuestion(rx.shift(), 'prod'); if (q) out.push(q); }
      else if (ne.length) out.push(netQuestion(ne.shift(), 'nprod'));
    }
    return out;
  }

  /* ---------------- campaign structure ---------------- */
  const WORLDS = () => {
    const parts = {};
    for (const c of A.CH) (parts[c.part] = parts[c.part] || []).push(c.ch);
    return Object.entries(parts).map(([p, chs]) => ({ part: +p, title: (window.OC_PARTS || {})[p] || 'Part ' + p, chs }));
  };
  const lvlKey = ch => 'ch' + ch, bossKey = p => 'boss' + p;
  const totalStars = () => Object.values(G().stars).reduce((s, n) => s + n, 0);

  /* ================================================================ HUB ================================================================ */
  function viewHub(main) {
    const g = G(), rk = rankOf(g.xp), ts = totalStars();
    const pct = rk.next ? Math.round((g.xp - rk.from) / (rk.next[0] - rk.from) * 100) : 100;
    const today = A.St.today();
    const wrap = A.H('div', { class: 'wrap gq' },
      A.H('div', { class: 'gq-hero' },
        A.H('div', {},
          A.H('div', { class: 'eyebrow' }, 'Game'),
          A.H('h1', { class: 'mt8' }, 'Synthesis Quest'),
          A.H('p', { class: 'lede' }, 'Predict products, pick reagents, plan syntheses — at your own pace. Everything you miss comes back until you know it.')),
        A.H('div', { class: 'gq-rank' },
          A.H('div', { class: 'gq-rank-name' }, rk.name),
          A.H('div', { class: 'gq-xpbar' }, A.H('i', { style: { width: pct + '%' } })),
          A.H('div', { class: 'muted', style: { fontSize: '12px' } }, `${g.xp.toLocaleString()} XP${rk.next ? ' · ' + (rk.next[0] - g.xp).toLocaleString() + ' to ' + rk.next[1] : ''} · ⭐ ${ts} · best streak ×${g.bestCombo}`),
          A.H('button', { class: 'btn sm ghost', style: { marginTop: '6px' }, onclick: () => { g.sound = !g.sound; save(); A.route(); } }, g.sound ? '🔊 Sound on' : '🔇 Sound off'))),
      A.H('a', { class: 'gq-feature', href: '#/game/arrows' },
        A.H('div', { class: 'gq-feature-i' }, '🏹'),
        A.H('div', {}, A.H('div', { class: 'eyebrow' }, 'New · hands-on'), A.H('b', {}, 'Arrow Pusher'),
          A.H('p', {}, 'Drag curved arrows with your finger or Pencil and watch the electrons flow: acid–base, S', A.H('sub', {}, 'N'), '2, S', A.H('sub', {}, 'N'), '1, E2, additions, acyl substitution, Grignard… The skill every orgo exam tests.'), A.H('small', {}, (() => { const s = Object.values((G().arrows || {})).reduce((a, b) => a + b, 0); return `⭐ ${s} / ${(window.OCQ_MECH || []).length * 3} stars · Play →`; })()))),
      A.H('a', { class: 'gq-feature alt', href: '#/game/tutorials' },
        A.H('div', { class: 'gq-feature-i' }, '📚'),
        A.H('div', {}, A.H('div', { class: 'eyebrow' }, 'Every tutorial in the book'), A.H('b', {}, 'Book tutorials'),
          A.H('p', {}, 'One game per Essential Skill tutorial: Acid–Base Arena, Stereo Studio (Fischer, wedge & Newman), Arrow Pusher, Resonance Builder, Radical Arrows and Retrosynthesis.'), A.H('small', {}, 'Open →'))),
      A.H('div', { class: 'gq-modes' },
        modeCard('⚗️', 'Synthesis Forge', 'Turn a starting compound into the target, one reagent at a time. The skill that makes orgo click.', () => location.hash = '#/game/forge', `${g.forge.solved} solved`),
        modeCard('⚡', 'Reaction Rush', 'Endless products, reagents and concepts — no clock, take your time. Three lives. How far can you go?', () => location.hash = '#/game/rush', `best ${g.best.rush || 0}`),
        modeCard('📅', 'Daily puzzle', 'One Forge puzzle a day — same for everyone, new every morning.', () => location.hash = '#/game/daily', g.daily[today] ? '✓ solved today' : 'not solved yet'),
      ),
      A.H('h2', { class: 'mt24' }, 'Campaign'),
      A.H('p', { class: 'muted', style: { marginTop: '-4px' } }, 'One level per chapter. Earn stars by losing no hearts. Clear every level of a world to face its boss.'),
    );
    for (const w of WORLDS()) {
      const done = w.chs.every(ch => (g.stars[lvlKey(ch)] || 0) > 0);
      const bs = g.stars[bossKey(w.part)] || 0;
      const row = A.H('div', { class: 'gq-world' },
        A.H('div', { class: 'gq-world-h' }, A.H('span', { class: 'eyebrow' }, 'World ' + w.part), A.H('span', { class: 'muted', style: { fontSize: '13px' } }, w.title)),
        A.H('div', { class: 'gq-nodes' },
          w.chs.map(ch => { const s = g.stars[lvlKey(ch)] || 0; const m = A.chMeta(ch); return A.H('a', { class: 'gq-node' + (s ? ' done' : ''), href: '#/game/level/' + ch, title: m ? m.title : '' }, A.H('b', {}, ch), A.H('span', { class: 'gq-stars' }, '★'.repeat(s) + '☆'.repeat(3 - s)), A.H('small', {}, m ? m.title : '')); }),
          A.H(done ? 'a' : 'div', { class: 'gq-node boss' + (done ? '' : ' locked') + (bs ? ' done' : ''), href: done ? '#/game/boss/' + w.part : null, title: done ? 'World boss' : 'Earn at least one star in every level of this world to unlock the boss' },
            A.H('b', {}, done ? '👑' : '🔒'), A.H('span', { class: 'gq-stars' }, '★'.repeat(bs) + '☆'.repeat(3 - bs)), A.H('small', {}, 'Boss'))));
      wrap.append(row);
    }
    wrap.append(A.H('h2', { class: 'mt24' }, 'Badges'),
      A.H('div', { class: 'gq-badges' }, Object.entries(BADGES).map(([k, b]) => A.H('div', { class: 'gq-badge' + (g.badges[k] ? ' got' : ''), title: b[2] }, A.H('span', {}, b[0]), A.H('b', {}, b[1]), A.H('small', {}, b[2])))));
    main.append(wrap);
  }
  function modeCard(icon, title, text, go, meta) {
    return A.H('button', { class: 'gq-mode', onclick: go }, A.H('div', { class: 'gq-mode-i' }, icon), A.H('div', {}, A.H('b', {}, title), A.H('p', {}, text), A.H('small', {}, meta)));
  }

  /* ================================================================ QUIZ RUNNER ================================================================ */
  // cfg: { title, questions, hearts, timer(s) | null, endless: fn() -> question, key (stars key) , onDone }
  function runQuiz(main, cfg) {
    const g = G();
    let queue = cfg.questions.slice(), idx = 0, hearts = cfg.hearts || 3, combo = 0, score = 0, answered = 0, right = 0, done = false;
    const missed = [], requeued = new Set();
    const total = () => cfg.endless ? null : queue.length;
    const heartsEl = A.H('span', { class: 'gq-hearts' });
    const comboEl = A.H('span', { class: 'gq-combo' });
    const scoreEl = A.H('span', { class: 'gq-score' });
    const progEl = A.H('div', { class: 'gq-prog' }, A.H('i'));
    const timeEl = A.H('div', { class: 'gq-time' }, A.H('i'));
    const card = A.H('div', { class: 'gq-card' });
    const top = A.H('div', { class: 'gq-top' },
      A.H('a', { class: 'btn sm ghost', href: '#/game', title: 'Leave (progress in this run is lost)' }, '✕'),
      A.H('b', { class: 'gq-title' }, cfg.title), heartsEl, comboEl, scoreEl);
    main.append(A.H('div', { class: 'wrap gq gq-play' }, top, progEl, cfg.timer ? timeEl : null, card));
    let tStart = 0, tLimit = 0, raf = 0;
    function hud() {
      heartsEl.textContent = '❤️'.repeat(Math.max(0, hearts)) + '🖤'.repeat(Math.max(0, (cfg.hearts || 3) - hearts));
      comboEl.textContent = combo >= 2 ? `🔥 ×${Math.min(combo, 99)}` : '';
      comboEl.classList.toggle('hot', combo >= 5);
      scoreEl.textContent = cfg.endless ? `${right} ✓` : `${score.toLocaleString()} pts`;
      if (!cfg.endless) progEl.firstChild.style.width = (idx / queue.length * 100) + '%';
    }
    function current() {
      if (cfg.endless) { if (!queue[idx]) queue.push(cfg.endless(right)); }
      return queue[idx];
    }
    function show() {
      if (done) return;
      const q = current();
      if (!q) return finish(true);
      hud();
      card.className = 'gq-card in';
      card.innerHTML = '';
      const opts = q.opts.map((o, i) => A.H('button', { class: 'gq-opt', 'data-i': i, html: `<kbd>${i + 1}</kbd><span>${o}</span>`, onclick: () => answer(i) }));
      card.append(
        A.H('div', { class: 'gq-tag' }, q.tag, q.ch ? A.H('span', { class: 'muted' }, ' · Ch ' + q.ch) : null),
        A.H('div', { class: 'gq-qtext', html: q.prompt }),
        A.H('div', { class: 'gq-opts' }, opts));
      tStart = performance.now();
      if (cfg.timer) {
        tLimit = typeof cfg.timer === 'function' ? cfg.timer(right) : cfg.timer;
        cancelAnimationFrame(raf);
        const bar = timeEl.firstChild;
        const tick = () => {
          const left = 1 - (performance.now() - tStart) / (tLimit * 1000);
          bar.style.width = Math.max(0, left * 100) + '%';
          bar.classList.toggle('low', left < .3);
          if (left <= 0) { answer(-1); return; }
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }
      A.setKeys(e => { const n = +e.key; if (n >= 1 && n <= q.opts.length) answer(n - 1); });
    }
    function answer(i) {
      if (done) return;
      cancelAnimationFrame(raf);
      const q = current(); const ok = i === q.correct;
      answered++;
      $$('.gq-opt', card).forEach((b, j) => { b.disabled = true; if (j === q.correct) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
      if (q.id) A.St.grade(q.id, ok ? 4 : 1);
      A.St.addXP(ok ? 10 : 2, ok);
      award('first');
      if (ok) {
        right++; combo++;
        g.bestCombo = Math.max(g.bestCombo, combo);
        if (combo >= 10) award('combo10'); if (combo >= 25) award('combo25');
        const mult = Math.min(5, 1 + Math.floor(combo / 3));
        const pts = 100 * mult;
        score += pts; addXP(5 * mult);
        floatText(card.querySelector('.gq-opt.right'), `+${pts}${mult > 1 ? ' ×' + mult : ''}`, 'good');
        sfx('good'); hud();
        later(() => { idx++; show(); }, 650);
      } else {
        combo = 0; hearts--;
        card.classList.add('shake'); sfx('bad');
        missed.push(q);
        if (!cfg.endless && !requeued.has(q)) { requeued.add(q); queue.push(q); }   // comes back at the end of the level
        hud();
        const cont = A.H('button', { class: 'btn primary', onclick: () => { if (hearts <= 0) finish(false); else { idx++; show(); } } }, hearts <= 0 ? 'See results' : 'Got it — continue ', A.H('kbd', {}, 'Space'));
        card.append(A.H('div', { class: 'gq-why' }, A.H('b', {}, i === -1 ? '⏱ Time’s up. ' : 'Not quite. '), A.H('span', { html: q.why || '' })), A.H('div', { class: 'row', style: { justifyContent: 'flex-end', marginTop: '10px' } }, cont));
        A.setKeys(e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); cont.click(); } });
        save();
      }
    }
    function finish(cleared) {
      done = true; cancelAnimationFrame(raf); clearTimers();
      const acc = answered ? Math.round(right / answered * 100) : 0;
      const stars = cleared ? Math.max(1, hearts) : 0;
      if (cfg.onDone) cfg.onDone({ cleared, stars, score, right, answered, hearts });
      card.className = 'gq-card in'; card.innerHTML = '';
      progEl.firstChild.style.width = '100%';
      if (cleared && stars > 0) { sfx('win'); confetti(); } else sfx('lose');
      card.append(
        A.H('div', { class: 'gq-result' },
          A.H('div', { class: 'gq-big' }, cfg.endless ? `${right}` : (cleared ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '💥')),
          A.H('h2', {}, cfg.endless ? (right >= (g.best[cfg.key] || 0) && right > 0 ? 'New best!' : 'Run over') : cleared ? (stars === 3 ? 'Flawless!' : 'Level cleared!') : 'Out of hearts'),
          A.H('p', { class: 'muted' }, `${score ? score.toLocaleString() + ' points · ' : ''}${right}/${answered} correct (${acc}%) · best streak ×${g.bestCombo}`)),
        missed.length ? A.H('div', { class: 'gq-review' }, A.H('div', { class: 'eyebrow' }, 'Learn from these'), uniqBy(missed, q => q.prompt).map(q => A.H('div', { class: 'gq-rev' }, A.H('div', { html: q.prompt }), A.H('div', { class: 'gq-rev-a', html: '→ ' + q.opts[q.correct] }), A.H('div', { class: 'muted', html: q.why || '' })))) : null,
        A.H('div', { class: 'row', style: { justifyContent: 'center', gap: '10px', marginTop: '16px', flexWrap: 'wrap' } },
          A.H('button', { class: 'btn primary', onclick: () => A.route() }, cfg.endless ? 'Play again' : cleared ? 'Play again' : 'Try again'),
          cfg.next ? A.H('a', { class: 'btn', href: cfg.next }, 'Next level →') : null,
          A.H('a', { class: 'btn ghost', href: '#/game' }, 'Back to the map')));
      A.setKeys(e => { if (e.key === 'Enter') A.route(); });
    }
    const $$ = (s, el) => [...el.querySelectorAll(s)];
    A.setCleanup(() => { cancelAnimationFrame(raf); clearTimers(); });
    show();
  }

  function viewLevel(main, ch) {
    const m = A.chMeta(ch); if (!m) { location.hash = '#/game'; return; }
    let qs = questionsFor([ch], 12);
    if (qs.length < 8) qs = qs.concat(questionsFor([ch - 1, ch + 1].filter(c => c >= 1 && c <= 28), 8 - qs.length));
    const nextCh = A.CH.find(c => c.ch === ch + 1);
    runQuiz(main, {
      title: `Ch ${ch} · ${m.title}`, questions: qs, hearts: 3, timer: null, next: nextCh ? '#/game/level/' + nextCh.ch : null,
      onDone: r => {
        const g = G(); const k = lvlKey(ch);
        if (r.cleared) { g.stars[k] = Math.max(g.stars[k] || 0, r.stars); addXP(50 * r.stars); if (r.stars === 3) award('perfect'); }
        if (totalStars() >= 50) award('allstars');
        save();
      },
    });
  }

  function viewRush(main) {
    const g = G();
    const played = A.CH.map(c => c.ch).filter(ch => g.stars[lvlKey(ch)]);
    const chs = played.length >= 2 ? played : A.CH.map(c => c.ch);
    let pool = [];
    const refill = () => { pool = shuffle(questionsFor(chs, 60)); };
    runQuiz(main, {
      title: 'Reaction Rush', questions: [], hearts: 3, key: 'rush',
      endless: () => { if (!pool.length) refill(); return pool.shift(); },
      onDone: r => {
        g.best.rush = Math.max(g.best.rush || 0, r.right); addXP(r.right * 4);
        if (r.right >= 20) award('rush20'); if (r.right >= 50) award('rush50');
        save();
      },
    });
  }

  /* ================================================================ SYNTHESIS FORGE ================================================================ */
  const OUT = {}; for (const e of RXN) (OUT[e[0]] = OUT[e[0]] || []).push(e);
  function bfs(start, allowed) {
    const dist = { [start]: 0 }, prev = {}, q = [start];
    while (q.length) { const u = q.shift(); for (const e of (OUT[u] || [])) { if (allowed && !allowed(e)) continue; const v = e[2]; if (dist[v] == null) { dist[v] = dist[u] + 1; prev[v] = e; q.push(v); } } }
    return { dist, prev };
  }
  function pathTo(b, target) { const p = []; let v = target; while (b.prev[v]) { p.unshift(b.prev[v]); v = b.prev[v][0]; } return p; }
  function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  function makePuzzle(level, rand = Math.random, allowed = null) {
    const [lo, hi] = { easy: [2, 2], medium: [3, 4], hard: [5, 7] }[level];
    const starts = Object.keys(OUT);
    for (let tries = 0; tries < 400; tries++) {
      const s = starts[(rand() * starts.length) | 0];
      const b = bfs(s, allowed);
      const ts = Object.keys(b.dist).filter(t => b.dist[t] >= lo && b.dist[t] <= hi);
      if (!ts.length) continue;
      const t = ts[(rand() * ts.length) | 0];
      const sol = pathTo(b, t);
      // reagent palette: one shortest route + tempting reagents that react along it + a few random ones
      const pal = new Set(sol.map(e => e[1]));
      for (const e of sol) for (const x of (OUT[e[0]] || [])) if (pal.size < 9) pal.add(x[1]);
      const all = Object.keys(REAG);
      while (pal.size < 12) pal.add(all[(rand() * all.length) | 0]);
      return { start: s, target: t, par: sol.length, sol, palette: [...pal].sort(() => rand() - .5), level, allowed };
    }
    return null;
  }

  function viewForgeMenu(main) {
    const g = G();
    main.append(A.H('div', { class: 'wrap gq' },
      A.H('a', { class: 'btn sm ghost', href: '#/game' }, '← Quest'),
      A.H('h1', { class: 'mt8' }, '⚗️ Synthesis Forge'),
      A.H('p', { class: 'lede' }, 'You get a starting compound and a target. Tap a reagent card to run that reaction on your current compound. Reach the target in as few steps as possible. A reagent that does nothing useful costs a heart — and tells you what it really does.'),
      A.H('div', { class: 'gq-modes' },
        modeCard('🟢', 'Easy · 2 steps', 'Warm up with two-step conversions.', () => location.hash = '#/game/forge/easy', ''),
        modeCard('🟠', 'Medium · 3–4 steps', 'Real synthesis planning: oxidation levels, C–C bonds, functional-group swaps.', () => location.hash = '#/game/forge/medium', ''),
        modeCard('🔴', 'Hard · 5–7 steps', 'Long routes through the whole reaction map.', () => location.hash = '#/game/forge/hard', '')),
      A.H('p', { class: 'muted mt16' }, `Solved ${g.forge.solved} · in the minimum steps ${g.forge.perfect} · played ${g.forge.played}`),
      A.H('h2', { class: 'mt24' }, 'The reaction map'),
      A.H('p', { class: 'muted' }, `${RXN.length} reactions between ${Object.keys(COMP).length} compounds — alkenes, alkynes, alkyl halides, alcohols, epoxides, carbonyls, acid derivatives, Grignards, nitriles and amines.`),
      A.H('div', { class: 'gq-map' }, Object.keys(COMP).map(k => A.H('div', { class: 'gq-mapc' }, A.H('span', { html: cmpd(k) }), A.H('em', {}, COMP[k][2]),
        A.H('ul', {}, (OUT[k] || []).map(e => A.H('li', { html: `${reagHTML(e[1])} → ${A.esc(COMP[e[2]][0])}` }))))))));
  }

  function viewForge(main, level, opts = {}) {
    const g = G();
    const pz = opts.puzzle || makePuzzle(level);
    if (!pz) { main.append(A.H('div', { class: 'empty' }, 'Could not make a puzzle.')); return; }
    let cur = pz.start, path = [], hearts = 3, hints = 0, over = false;
    g.forge.played++; save();
    const chain = A.H('div', { class: 'gq-chain' });
    const msg = A.H('div', { class: 'gq-msg' });
    const heartsEl = A.H('span', { class: 'gq-hearts' });
    const pal = A.H('div', { class: 'gq-pal' });
    const stepsEl = A.H('span', { class: 'gq-score' });
    main.append(A.H('div', { class: 'wrap gq gq-play' },
      A.H('div', { class: 'gq-top' }, A.H('a', { class: 'btn sm ghost', href: opts.back || '#/game/forge' }, '✕'), A.H('b', { class: 'gq-title' }, opts.title || `Forge · ${level}`), heartsEl, stepsEl),
      A.H('div', { class: 'gq-goal' },
        A.H('div', { class: 'gq-cmp start', html: `<em>Start</em>${cmpd(pz.start)}` }),
        A.H('div', { class: 'gq-goal-arrow' }, `→ ${pz.par} step${pz.par > 1 ? 's' : ''} (par) →`),
        A.H('div', { class: 'gq-cmp target', html: `<em>Target</em>${cmpd(pz.target)}` })),
      chain, msg,
      A.H('div', { class: 'eyebrow mt16' }, 'Your reagents — tap one to use it on the current compound'),
      pal,
      A.H('div', { class: 'row', style: { gap: '8px', marginTop: '14px', flexWrap: 'wrap' } },
        A.H('button', { class: 'btn', onclick: undo }, '↶ Undo step'),
        A.H('button', { class: 'btn', onclick: hint }, '💡 Hint'),
        A.H('button', { class: 'btn ghost', onclick: () => giveUp() }, 'Show a solution'))));
    function hud() {
      heartsEl.textContent = '❤️'.repeat(hearts) + '🖤'.repeat(3 - hearts);
      stepsEl.textContent = `${path.length} step${path.length === 1 ? '' : 's'} · par ${pz.par}`;
      chain.innerHTML = '';
      chain.append(A.H('div', { class: 'gq-cmp small', html: cmpd(pz.start) }));
      for (const e of path) chain.append(A.H('div', { class: 'gq-step', html: `<span>${reagHTML(e[1])}</span><i>→</i>` }), A.H('div', { class: 'gq-cmp small' + (e[2] === pz.target ? ' target' : ''), html: cmpd(e[2]) }));
      chain.scrollLeft = chain.scrollWidth;
      pal.innerHTML = '';
      pz.palette.forEach((k, i) => pal.append(A.H('button', { class: 'gq-reag', html: reagHTML(k), title: A.fmt(REAG[k][1]).replace(/<[^>]+>/g, ''), onclick: ev => use(k, ev.currentTarget) })));
    }
    function say(html, cls) { msg.className = 'gq-msg in ' + (cls || ''); msg.innerHTML = html; }
    function use(k, btn) {
      if (over) return;
      const e = (OUT[cur] || []).find(x => x[1] === k && (!pz.allowed || pz.allowed(x)));
      if (e) {
        path.push(e); cur = e[2]; sfx('step');
        say(`<b>${A.esc(COMP[e[0]][0])} → ${A.esc(COMP[e[2]][0])}.</b> ${A.fmt(e[4])}`, 'good');
        hud();
        if (cur === pz.target) win();
      } else {
        hearts--; sfx('bad'); btn.classList.add('shake'); setTimeout(() => btn.classList.remove('shake'), 500);
        say(`<b>No useful reaction with ${A.esc(COMP[cur][2])}.</b> ${A.fmt(REAG[k][0])}: ${A.fmt(REAG[k][1])}`, 'bad');
        hud();
        if (hearts <= 0) giveUp(true);
      }
    }
    function undo() { if (over || !path.length) return; path.pop(); cur = path.length ? path[path.length - 1][2] : pz.start; say('Step undone.'); hud(); }
    function hint() {
      if (over) return;
      const b = bfs(cur, pz.allowed);
      if (b.dist[pz.target] == null) { say('You are on a dead end — no route from here reaches the target. Undo a step.', 'bad'); return; }
      const next = pathTo(b, pz.target)[0]; hints++;
      say(`💡 Try <b>${reagHTML(next[1])}</b> on ${A.esc(COMP[cur][0])}.`, '');
      $$('.gq-reag').forEach(x => x.classList.toggle('glow', x.innerHTML === reagHTML(next[1])));
    }
    function win() {
      over = true;
      const steps = path.length;
      const stars = steps <= pz.par && hearts === 3 && !hints ? 3 : (steps <= pz.par + 1 && hints <= 1 ? 2 : 1);
      g.forge.solved++; if (steps <= pz.par) g.forge.perfect++;
      award('forge1'); if (g.forge.solved >= 10) award('forge10'); if (pz.level === 'hard' && steps <= pz.par && !hints) award('forgePerfect');
      addXP(40 * stars + 20 * pz.par); A.St.addXP(20 * pz.par, true); save();
      sfx('win'); confetti();
      if (opts.onWin) opts.onWin(stars);
      say(`<div class="gq-big">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><b>Synthesised in ${steps} step${steps > 1 ? 's' : ''}${steps <= pz.par ? ' — the shortest possible!' : ` (shortest is ${pz.par}).`}</b>${steps > pz.par ? '<div class="muted">A shortest route: ' + routeText(pz.sol) + '</div>' : ''}`, 'good');
      msg.append(A.H('div', { class: 'row', style: { gap: '8px', marginTop: '10px', justifyContent: 'center' } },
        opts.next ? A.H('button', { class: 'btn primary', onclick: opts.next }, 'Next puzzle →') : A.H('button', { class: 'btn primary', onclick: () => A.route() }, 'New puzzle'),
        A.H('a', { class: 'btn ghost', href: opts.back || '#/game/forge' }, 'Back')));
    }
    function giveUp(out) {
      over = true; sfx('lose');
      if (opts.onFail) opts.onFail();
      say(`<b>${out ? 'Out of hearts.' : 'Here is a shortest route:'}</b><div class="mt8">${routeText(pz.sol)}</div>`, out ? 'bad' : '');
      msg.append(A.H('div', { class: 'row', style: { gap: '8px', marginTop: '10px', justifyContent: 'center' } },
        A.H('button', { class: 'btn primary', onclick: () => A.route() }, 'Try another'), A.H('a', { class: 'btn ghost', href: opts.back || '#/game/forge' }, 'Back')));
    }
    const $$ = s => [...pal.querySelectorAll(s)];
    A.setKeys(e => { if (e.key === 'z' || e.key === 'Backspace') undo(); else if (e.key === 'h') hint(); });
    say(`Turn <b>${A.esc(COMP[pz.start][0])}</b> into <b>${A.esc(COMP[pz.target][0])}</b>.`);
    hud();
  }
  const routeText = sol => sol.map(e => `${A.esc(COMP[e[0]][0])} <span class="gq-arrow">—${reagHTML(e[1])}→</span>`).join(' ') + ' ' + A.esc(COMP[sol[sol.length - 1][2]][0]);

  function viewDaily(main) {
    const today = A.St.today(); const seed = +today.replace(/-/g, '');
    const pz = makePuzzle('medium', rng(seed * 7919));
    viewForge(main, 'medium', {
      puzzle: pz, title: 'Daily puzzle · ' + today, back: '#/game',
      onWin: s => { const g = G(); g.daily[today] = Math.max(g.daily[today] || 0, s); award('daily'); save(); },
    });
  }

  function viewBoss(main, part) {
    const w = WORLDS().find(x => x.part === part); if (!w) { location.hash = '#/game'; return; }
    const g = G();
    if (!w.chs.every(ch => (g.stars[lvlKey(ch)] || 0) > 0)) { location.hash = '#/game'; return; }
    const maxCh = Math.max(...w.chs);
    const allowed = e => e[3] <= maxCh;
    const allowedCount = RXN.filter(allowed).length;
    const finishBoss = stars => { g.stars[bossKey(part)] = Math.max(g.stars[bossKey(part)] || 0, stars); award('world'); addXP(150 * stars); save(); };
    if (allowedCount >= 15) {
      // three Forge puzzles in a row, using only the reactions learned so far
      let round = 0, sum = 0;
      const next = () => {
        round++;
        main.innerHTML = '';
        if (round > 3) { finishBoss(Math.max(1, Math.round(sum / 3))); banner('👑 World boss defeated!'); location.hash = '#/game'; return; }
        const pz = makePuzzle(round === 3 ? 'hard' : 'medium', Math.random, allowed) || makePuzzle('medium', Math.random, allowed);
        viewForge(main, pz.level, { puzzle: pz, title: `👑 Boss · World ${part} · round ${round}/3`, back: '#/game', next, onWin: s => { sum += s; } });
      };
      next();
    } else {
      // a concept gauntlet across the whole world
      runQuiz(main, {
        title: `👑 Boss · World ${part}`, questions: questionsFor(w.chs, 15), hearts: 3, timer: null,
        onDone: r => { if (r.cleared) finishBoss(r.stars); },
      });
    }
  }

  /* ================================================================ entry ================================================================ */
  /* ================================================================ RETROSYNTHESIS ================================================================ */
  // The book's "Synthesis and Retrosynthetic Analysis" tutorial: start at the target and work BACKWARD to an
  // available starting material. Each step: which compound + reagent could have made the current one?
  const INTO = {}; for (const e of RXN) (INTO[e[2]] = INTO[e[2]] || []).push(e);
  const CC = new Set(['CH3I', 'CO2', 'HCHO', 'NaCN']);   // reagents that make a new C–C bond
  function viewRetroMenu(main) {
    const g = G(); g.retro = g.retro || {};
    main.append(A.H('div', { class: 'wrap gq' },
      A.H('a', { class: 'btn sm ghost', href: '#/game/tutorials' }, '← Tutorials'),
      A.H('h1', { class: 'mt8' }, '🔙 Retrosynthesis'),
      A.H('p', { class: 'lede' }, 'Work backward like a synthetic chemist. You see the target and the starting material you are allowed to use. At each step choose the compound and reagent that could have made what you have – until you reach the starting material. Then read your synthesis forward.'),
      window.OCBookLink ? window.OCBookLink(A, 891) : null,
      A.H('div', { class: 'gq-modes' },
        modeCard('🟢', 'Easy · 2 steps', 'Change a functional group.', () => location.hash = '#/game/retro/easy', g.retro.easy ? '✓ solved' : ''),
        modeCard('🟠', 'Medium · 3–4 steps', 'Change the functional group and its position, or add a carbon.', () => location.hash = '#/game/retro/medium', g.retro.medium ? '✓ solved' : ''),
        modeCard('🔴', 'Hard · 5–6 steps', 'Long routes with C–C bond disconnections.', () => location.hash = '#/game/retro/hard', g.retro.hard ? '✓ solved' : '')),
      A.H('div', { class: 'ap-how mt24' }, A.H('h3', {}, 'Strategy from the book'), A.H('ul', {},
        A.H('li', {}, 'First compare the ', A.H('b', {}, 'carbon skeletons'), '. Same skeleton → you only need to change or move the functional group.'),
        A.H('li', {}, 'One more carbon in the target → look for a C–C bond-forming step (Grignard + CO', A.H('sub', {}, '2'), ' or HCHO, cyanide, acetylide + CH', A.H('sub', {}, '3'), 'I).'),
        A.H('li', {}, 'Ask: “which functional group could I turn into this one?” – e.g. a ketone comes from a 2° alcohol or an alkyne.'),
        A.H('li', {}, 'Keep it as short as possible: the fewer steps, the better the synthesis.')))));
  }
  function viewRetro(main, level) {
    if (!['easy', 'medium', 'hard'].includes(level)) { location.hash = '#/game/retro'; return; }
    const g = G(); g.retro = g.retro || {};
    const pz = makePuzzle(level === 'hard' ? 'hard' : level);
    if (!pz) { main.append(A.H('div', { class: 'empty' }, 'Could not make a puzzle.')); return; }
    const reach = bfs(pz.start);   // what can be made from the starting material
    let cur = pz.target, chain = [], mistakes = 0, over = false;
    const chainEl = A.H('div', { class: 'gq-chain rt-chain' }), msg = A.H('div', { class: 'gq-msg' }), opts = A.H('div', { class: 'rt-opts' });
    const stepsEl = A.H('span', { class: 'gq-score' });
    main.append(A.H('div', { class: 'wrap gq gq-play' },
      A.H('div', { class: 'gq-top' }, A.H('a', { class: 'btn sm ghost', href: '#/game/retro' }, '✕'), A.H('b', { class: 'gq-title' }, `🔙 Retrosynthesis · ${level}`), stepsEl),
      A.H('div', { class: 'gq-goal' },
        A.H('div', { class: 'gq-cmp start', html: `<em>Available starting material</em>${cmpd(pz.start)}` }),
        A.H('div', { class: 'gq-goal-arrow' }, `⇐ ${pz.par} step${pz.par > 1 ? 's' : ''} (shortest) ⇐`),
        A.H('div', { class: 'gq-cmp target', html: `<em>Target</em>${cmpd(pz.target)}` })),
      chainEl, msg,
      A.H('div', { class: 'eyebrow mt16' }, 'Which compound + reagent could have made the left-most compound?'), opts,
      A.H('div', { class: 'row', style: { gap: '8px', marginTop: '12px', flexWrap: 'wrap' } },
        A.H('button', { class: 'btn', onclick: () => undo() }, '↶ Undo step'),
        A.H('button', { class: 'btn', onclick: () => hint() }, '💡 Hint'),
        A.H('button', { class: 'btn ghost', onclick: () => reveal() }, 'Show a route'))));
    const say = (h, c) => { msg.className = 'gq-msg in ' + (c || ''); msg.innerHTML = h; };
    function draw() {
      stepsEl.textContent = `${chain.length} step${chain.length === 1 ? '' : 's'} back · ${mistakes ? '✗ ' + mistakes : 'no mistakes'}`;
      chainEl.innerHTML = '';
      // retrosynthetic chain, target on the right
      const nodes = [pz.target, ...chain.map(e => e[0])];
      nodes.slice().reverse().forEach((k, i, arr) => {
        chainEl.append(A.H('div', { class: 'gq-cmp small' + (k === pz.target ? ' target' : '') + (k === pz.start ? ' start' : ''), html: cmpd(k) }));
        if (i < arr.length - 1) { const e = chain[arr.length - 2 - i]; chainEl.append(A.H('div', { class: 'gq-step', html: `<span>${reagHTML(e[1])}</span><i>→</i>` })); }
      });
      chainEl.scrollLeft = 0;
      opts.innerHTML = '';
      if (over) return;
      const real = INTO[cur] || [];
      const decoys = shuffle(RXN.filter(e => e[2] !== cur && !real.some(r => r[0] === e[0] && r[1] === e[1]))).slice(0, Math.max(3, 6 - real.length));
      for (const e of shuffle(real.concat(decoys))) {
        const b = A.H('button', { class: 'rt-opt', html: `${cmpd(e[0])}<span class="gq-arrow">—${reagHTML(e[1])}→</span><span class="rt-q">?</span>` });
        b.onclick = () => pick(e, b);
        opts.append(b);
      }
    }
    function pick(e, btn) {
      if (over) return;
      if (e[2] !== cur) {
        mistakes++; sfx('bad'); btn.classList.add('shake'); setTimeout(() => btn.classList.remove('shake'), 450);
        say(`<b>No.</b> ${A.esc(COMP[e[0]][0])} + ${reagHTML(e[1])} gives <b>${A.esc(COMP[e[2]][0])}</b>, not ${A.esc(COMP[cur][0])}.`, 'bad'); draw(); return;
      }
      if (e[0] === pz.target || chain.some(c => c[0] === e[0])) {
        mistakes++; sfx('bad');
        say(`You already passed through <b>${A.esc(COMP[e[0]][0])}</b> – that step goes in a circle. Pick a precursor that brings you closer to the starting material.`, 'bad'); return;
      }
      if (reach.dist[e[0]] == null) {
        mistakes++; sfx('bad');
        say(`That reaction does make ${A.esc(COMP[cur][0])} – but <b>${A.esc(COMP[e[0]][0])}</b> cannot be made from your starting material with these reactions. A dead end – choose another precursor.`, 'bad'); return;
      }
      chain.push(e); cur = e[0]; sfx('step');
      say(`<b>✔ ${A.esc(COMP[e[0]][0])} ⟹ ${A.esc(COMP[e[2]][0])}</b> with ${reagHTML(e[1])}. ${A.fmt(e[4])}${CC.has(e[1]) ? '<div class="mt8">🔪 <b>C–C disconnection</b>: this step builds the carbon skeleton.</div>' : ''}`, 'good');
      if (cur === pz.start) return win();
      draw();
    }
    function undo() { if (over || !chain.length) return; chain.pop(); cur = chain.length ? chain[chain.length - 1][0] : pz.target; say('Step undone.'); draw(); }
    function hint() {
      if (over) return; mistakes++;
      // the precursor on a shortest route from the start
      const best = (INTO[cur] || []).filter(e => reach.dist[e[0]] != null).sort((a, b) => reach.dist[a[0]] - reach.dist[b[0]])[0];
      if (!best) { say('Dead end – undo a step.', 'bad'); return; }
      say(`💡 Think about how to make <b>${A.esc(COMP[cur][2])}</b>: what functional group could become it? (One good precursor is a <b>${A.esc(COMP[best[0]][2])}</b>.)`);
      draw();
    }
    function reveal() { if (over) return; over = true; sfx('lose'); say(`<b>A shortest route (read forward):</b><div class="mt8">${routeText(pz.sol)}</div>`); draw(); opts.append(A.H('button', { class: 'btn primary', onclick: () => A.route() }, 'New target')); }
    function win() {
      over = true;
      const stars = mistakes === 0 && chain.length <= pz.par ? 3 : mistakes <= 2 ? 2 : 1;
      g.retro[level] = Math.max(g.retro[level] || 0, stars);
      if (g.retro.easy && g.retro.medium && g.retro.hard) award('retroAll');
      addXP(30 * stars + 15 * pz.par); A.St.addXP(15 * pz.par, true); save();
      sfx('win'); confetti(); draw();
      const fwd = chain.slice().reverse();
      say(`<div class="gq-big">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><b>Retrosynthesis complete!</b> Your synthesis, read forward:<div class="mt8">${routeText(fwd)}</div>${chain.length > pz.par ? `<div class="muted mt8">Shortest possible: ${pz.par} steps.</div>` : ''}`, 'good');
      msg.append(A.H('div', { class: 'row', style: { gap: '8px', marginTop: '10px', justifyContent: 'center' } }, A.H('button', { class: 'btn primary', onclick: () => A.route() }, 'New target'), A.H('a', { class: 'btn ghost', href: '#/game/retro' }, 'Back')));
    }
    say(`Start at the target, <b>${A.esc(COMP[pz.target][0])}</b>, and work back to <b>${A.esc(COMP[pz.start][0])}</b>.`);
    draw();
  }

  /* ================================================================ BOOK TUTORIALS ================================================================ */
  function viewTutorials(main) {
    const g = G();
    const stars = (obj, ids) => ids.reduce((s, id) => s + ((obj || {})[id] || 0), 0);
    const packStars = pk => { const P = (window.OCQ_PACKS || {})[pk]; return P ? [stars(g.arrows, P.list.map(m => m.id)), P.list.length * 3] : [0, 0]; };
    const T = [
      { p: 117, t: 'Acids and Bases', after: 'Chapter 2', game: '#/game/acids', name: '⚖️ Acid–Base Arena', s: window.OCAcidBase ? [stars(g.acids, OCAcidBase.LEVELS.map(l => l.id)), OCAcidBase.LEVELS.length * 3] : [0, 0] },
      { p: 179, t: 'Using Molecular Models', after: 'Chapter 3', game: null, name: 'Hands-on with a model kit', note: 'This one needs a physical model kit. For 3D shapes on screen, Orbital Lab’s “Molecules & Bonds” tab can help.' },
      { p: 224, t: 'Interconverting Structural Representations', after: 'Chapter 4', game: '#/game/stereo', name: '🪞 Stereo Studio', s: window.OCStereo ? [stars(g.stereo, OCStereo.LEVELS.map(l => l.id)), OCStereo.LEVELS.length * 3] : [0, 0] },
      { p: 262, t: 'Drawing Curved Arrows', after: 'Chapter 5', game: '#/game/arrows', name: '🏹 Arrow Pusher', s: packStars('mech') },
      { p: 419, t: 'Drawing Resonance Contributors', after: 'Chapter 8', game: '#/game/resonance', name: '🔄 Resonance Builder', s: packStars('res') },
      { p: 600, t: 'Drawing Curved Arrows in Radical Systems', after: 'Chapter 12', game: '#/game/radicals', name: '🪝 Radical Arrows', s: packStars('rad') },
      { p: 891, t: 'Synthesis and Retrosynthetic Analysis', after: 'Chapter 17', game: '#/game/retro', name: '🔙 Retrosynthesis', s: [['easy', 'medium', 'hard'].reduce((s, k) => s + (((g.retro || {})[k]) || 0), 0), 9] },
    ];
    main.append(A.H('div', { class: 'wrap gq' },
      A.H('a', { class: 'btn sm ghost', href: '#/game' }, '← Quest'),
      A.H('h1', { class: 'mt8' }, '📚 Book tutorials'),
      A.H('p', { class: 'lede' }, 'Every “Essential Skill” tutorial in Bruice has its own hands-on game here, following the tutorial step by step. Read the tutorial in the book, then master it in the game.'),
      A.H('div', { class: 'tu-list' }, T.map(x => A.H('div', { class: 'tu-row' },
        A.H('div', { class: 'tu-t' }, A.H('div', { class: 'muted', style: { fontSize: '12px' } }, `Tutorial after ${x.after} · p. ${x.p}`), A.H('b', {}, x.t)),
        A.H('div', { class: 'tu-g' },
          x.game ? A.H('a', { class: 'btn primary', href: x.game }, x.name) : A.H('span', { class: 'muted', style: { fontSize: '13px' } }, x.note),
          x.s ? A.H('span', { class: 'gq-stars', style: { marginLeft: '8px' } }, `⭐ ${x.s[0]}/${x.s[1]}`) : null,
          window.OCBookLink ? window.OCBookLink(A, x.p) : null))))));
  }

  // shared with Arrow Pusher (arrows.js)
  const KIT = { G, save: () => save(), sfx: k => sfx(k), confetti: () => confetti(), addXP: n => addXP(n), award: k => award(k) };
  window.OCGame = {
    view(main, args, api) {
      A = api; clearTimers();
      const [a, b] = args;
      if (!a) return viewHub(main);
      if (a === 'level') return viewLevel(main, +b);
      if (a === 'rush') return viewRush(main);
      if (a === 'forge') return b ? viewForge(main, ['easy', 'medium', 'hard'].includes(b) ? b : 'medium') : viewForgeMenu(main);
      if (a === 'daily') return viewDaily(main);
      if (a === 'boss') return viewBoss(main, +b);
      if (a === 'arrows' && window.OCArrows) return window.OCArrows.view(main, args.slice(1), A, KIT, 'mech');
      if (a === 'resonance' && window.OCArrows) return window.OCArrows.view(main, args.slice(1), A, KIT, 'res');
      if (a === 'radicals' && window.OCArrows) return window.OCArrows.view(main, args.slice(1), A, KIT, 'rad');
      if (a === 'acids' && window.OCAcidBase) return window.OCAcidBase.view(main, args.slice(1), A, KIT);
      if (a === 'stereo' && window.OCStereo) return window.OCStereo.view(main, args.slice(1), A, KIT);
      if (a === 'retro') return b ? viewRetro(main, b) : viewRetroMenu(main);
      if (a === 'tutorials') return viewTutorials(main);
      viewHub(main);
    },
    // for checking the map: every reaction's start and end compound exists
    _check() { return RXN.filter(e => !COMP[e[0]] || !COMP[e[2]] || !REAG[e[1]]); },
  };
})();
