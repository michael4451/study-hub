/* Organic Chemistry Studio — offline study app for Bruice, Organic Chemistry */
(function () {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const H = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') { for (const [sk, sv] of Object.entries(v)) { if (sk.startsWith('--')) el.style.setProperty(sk, sv); else el.style[sk] = sv; } }
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // mini chem markup: _2 / _{..} subscripts, ^+ / ^{..} superscripts, -> arrows, **bold**
  const fmt = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
    .replace(/_([0-9n]+|[a-z]{1,3}\b)/g, '<sub>$1</sub>')
    .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
    .replace(/\^([0-9]*[+\-−•‡]|[0-9]+)/g, '<sup>$1</sup>')
    .replace(/&lt;=&gt;/g, '⇌')
    .replace(/-&gt;/g, '→');
  const F = s => H('span', { html: fmt(s) });
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const St = window.OCStore;
  const IDX = window.OC_INDEX;
  const CH = window.OC_CHAPTERS;
  const CONTENT = window.OC_CONTENT || {};

  // ------------------------------------------------------------------ data model
  const problems = [];      // all problems
  const P = {};             // id -> problem
  for (const c of IDX.chapters) for (const p of c.problems) {
    const ans = IDX.answers[c.ch] && IDX.answers[c.ch][p.n];
    const it = { ...p, type: 'p', id: 'p:' + p.id, ans: ans || null, page: p.rects[0][0] };
    problems.push(it); P[it.id] = it;
  }
  const items = {};         // id -> item (all types)
  problems.forEach(p => items[p.id] = p);
  const mcqs = [], rxs = [], cards = [];
  for (const [chS, c] of Object.entries(CONTENT)) {
    const ch = +chS;
    (c.mcq || []).forEach((q, i) => { const it = { type: 'q', id: `q:${ch}.${i + 1}`, ch, q: q[0], opts: q[1], a: q[2], why: q[3] || '' }; mcqs.push(it); items[it.id] = it; });
    (c.rx || []).forEach((r, i) => { const it = { type: 'r', id: `r:${ch}.${i + 1}`, ch, sub: r[0], reag: r[1], prod: r[2], note: r[3] || '', name: r[4] || '' }; rxs.push(it); items[it.id] = it; });
    (c.cards || []).forEach((k, i) => { const it = { type: 'c', id: `c:${ch}.${i + 1}`, ch, front: k[0], back: k[1] }; cards.push(it); items[it.id] = it; });
  }
  // "6.1 THE ADDITION OF ..." -> "6.1 The addition of ..." (keeps S_{N}, acronyms)
  const secTitle = s => {
    if (!s) return '';
    const m = s.match(/^(\d+\.\d+)\s+(.*)$/);
    const num = m ? m[1] + ' ' : '';
    let rest = (m ? m[2] : s).toLowerCase().replace(/_\{n\}\s*/g, '_{N}');
    rest = rest.charAt(0).toUpperCase() + rest.slice(1);
    rest = rest.replace(/\bs_\{N\}/g, 'S_{N}')
      .replace(/\b(nmr|ir|uv|dna|rna|atp|nad|fad|plp|e1|e2|mo|vsepr|ms)\b/gi, w => w.toUpperCase())
      .replace(/\bpka\b/gi, 'pK_a').replace(/\bd-/g, 'D-').replace(/\bl-/g, 'L-');
    return num + rest;
  };
  const byCh = (arr, ch) => arr.filter(x => x.ch === ch);
  const chMeta = ch => CH.find(c => c.ch === ch);
  const chIndex = ch => IDX.chapters.find(c => c.ch === ch);

  // ------------------------------------------------------------------ UI shell
  const ICONS = {
    today: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    practice: '<path d="M4 4h16v4H4zM4 10h16v4H4zM4 16h10v4H4z"/>',
    concepts: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7v.5M12 17h.01"/>',
    reactions: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    read: '<path d="M2 5c3-1.5 6.5-1.5 10 1 3.5-2.5 7-2.5 10-1v14c-3-1.5-6.5-1.5-10 1-3.5-2.5-7-2.5-10-1z"/><path d="M12 6v14"/>',
    figures: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.6"/>',
    game: '<path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="11" r=".9"/><circle cx="17.5" cy="13" r=".9"/><path d="M7 6h10a5 5 0 0 1 5 5v1a4 4 0 0 1-7 2.6l-.6-.6h-4.8l-.6.6A4 4 0 0 1 2 12v-1a5 5 0 0 1 5-5z"/>',
    progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;
  const NAV = [
    ['today', 'Today'], ['game', 'Quest'], ['practice', 'Problems'], ['concepts', 'Concepts'], ['reactions', 'Reactions'], ['read', 'Read'], ['figures', 'Figures & tables'], ['progress', 'Progress'],
  ];

  function applyTheme() {
    const s = St.S.settings;
    const theme = s.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.invert = s.invert ? '1' : '0';
  }

  function dueCount() {
    const now = Date.now(); let n = 0;
    for (const [id, c] of Object.entries(St.S.srs)) if (c.d <= now && items[id]) n++;
    return n;
  }

  function renderShell() {
    const app = $('#app');
    app.innerHTML = '';
    const side = H('aside', { class: 'side' },
      H('div', { class: 'brand', html: `<svg width="34" height="34" viewBox="0 0 40 40"><g fill="none" stroke="var(--accent)" stroke-width="2.2"><path d="M20 4l13.9 8v16L20 36 6.1 28V12z"/><path d="M20 10.5l8.2 4.75v9.5L20 29.5l-8.2-4.75v-9.5z" opacity=".45"/></g><circle cx="20" cy="4" r="2.6" fill="var(--amber)"/></svg><div><b>OChem Studio</b><small>Bruice · 8th ed.</small></div>` }),
      H('nav', { class: 'nav' }, NAV.map(([k, l]) => H('a', { href: '#/' + k, 'data-k': k, html: `${icon(k)}<span class="lbl">${l}</span>${k === 'today' ? '<span class="k" id="dueK"></span>' : ''}` }))),
      H('div', { class: 'spacer' }),
      H('div', { class: 'side-foot' },
        H('div', { class: 'streak', id: 'streakBox' }),
        H('div', { class: 'toggles' },
          H('button', { title: 'Light / dark theme', onclick: () => { const s = St.S.settings; s.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; St.save(); applyTheme(); } }, '◐ Theme'),
          H('button', { title: 'Invert book pages (night reading)', onclick: () => { const s = St.S.settings; s.invert = s.invert ? 0 : 1; St.save(); applyTheme(); toast(s.invert ? 'Night pages on' : 'Night pages off'); } }, '☾ Pages'),
        ),
      ),
    );
    app.append(H('div', { class: 'shell' }, side, H('main', { id: 'main' })));
    updateSide();
  }

  function updateSide() {
    const route = (location.hash.slice(2) || 'today').split('/')[0];
    $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.k === route || (route === 'session' && a.dataset.k === (SESSION && SESSION.home || 'today'))));
    const d = dueCount();
    const k = $('#dueK'); if (k) { k.textContent = d ? d : ''; k.style.display = d ? '' : 'none'; }
    const sb = $('#streakBox');
    if (sb) {
      const s = St.streak();
      const xp = (St.S.log[St.today()] || {}).xp || 0;
      sb.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="${s ? 'var(--amber)' : 'none'}" stroke="var(--amber)" stroke-width="1.6"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5 .2 2 1 3 2 3.2C11 8 11.5 5 12 2z"/></svg><div><span class="n">${s}</span><small>day streak · ${xp} XP today</small></div>`;
    }
  }

  let toastT;
  function toast(msg) {
    let t = $('#toast'); if (!t) { t = H('div', { class: 'toast', id: 'toast' }); document.body.append(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1600);
  }

  // ------------------------------------------------------------------ router
  let keyHandler = null;
  let SESSION = null;
  let cleanup = null;
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    keyHandler = null;
    const parts = (location.hash.slice(2) || 'today').split('/');
    const main = $('#main'); main.innerHTML = ''; window.scrollTo(0, 0);
    const r = parts[0];
    const views = { today: viewToday, practice: viewPractice, concepts: viewConcepts, reactions: viewReactions, read: viewRead, figures: viewFigures, game: (m, a) => window.OCGame && window.OCGame.view(m, a, gameAPI()), progress: viewProgress, session: viewSession, sprint: viewSprint, ref: viewRef };
    (views[r] || viewToday)(main, parts.slice(1));
    updateSide();
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (keyHandler) keyHandler(e);
  });

  // what the game (js/game.js) may use from the app
  function gameAPI() {
    return {
      H, fmt, esc, St, mcqs, rxs, cards, CH, chMeta, toast, route,
      setKeys: fn => { keyHandler = fn; },
      setCleanup: fn => { const prev = cleanup; cleanup = () => { prev && prev(); fn(); }; },
    };
  }

  // ------------------------------------------------------------------ helpers
  function chStats(ch) {
    const ps = problems.filter(p => p.ch === ch);
    const all = ps.concat(byCh(mcqs, ch), byCh(rxs, ch), byCh(cards, ch));
    let m = 0, s = 0;
    for (const it of all) { if (St.mastered(it.id)) m++; else if (St.seen(it.id)) s++; }
    const pm = ps.filter(p => St.mastered(p.id)).length, pseen = ps.filter(p => St.seen(p.id)).length;
    return { total: all.length, m, s, pTotal: ps.length, pm, pseen };
  }
  function ringSVG(frac, size = 120, stroke = 10, color = 'var(--accent)') {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--bg2)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, frac))}" style="transition:stroke-dashoffset .6s ease"/></svg>`;
  }
  function chapterTile(c, onclick, focus) {
    const st = chStats(c.ch);
    const mp = st.total ? st.m / st.total * 100 : 0, sp = st.total ? st.s / st.total * 100 : 0;
    return H('button', { class: 'chtile' + (focus ? ' focus' : ''), onclick },
      H('div', { class: 'num' }, 'Chapter ' + c.ch),
      H('div', { class: 't' }, c.title),
      H('div', { class: 'bar', html: `<i class="m" style="width:${mp}%"></i><i class="s" style="width:${sp}%"></i>` }),
      H('div', { class: 'meta' }, H('span', {}, `${st.pseen}/${st.pTotal} problems`), H('span', {}, Math.round(mp) + '% mastered')),
    );
  }
  function startSession(list, title, home = 'today', opts = {}) {
    if (!list.length) { toast('Nothing to practise here yet'); return; }
    SESSION = { items: list.map(x => typeof x === 'string' ? items[x] : x).filter(Boolean), i: 0, xp: 0, res: [], title, home, t0: Date.now(), opts, requeued: new Set() };
    location.hash = '#/session';
    if ((location.hash || '') === '#/session') route();
  }
  function heatmap(weeks = 18) {
    const box = H('div', { class: 'heat' });
    const d = new Date(); d.setDate(d.getDate() - (weeks * 7 - 1) - d.getDay());
    for (let i = 0; i < weeks * 7; i++) {
      const k = St.today(d), L = St.S.log[k];
      const xp = L ? L.xp : 0;
      const lv = xp === 0 ? 0 : xp < 40 ? 1 : xp < 100 ? 2 : xp < 200 ? 3 : 4;
      box.append(H('i', { class: lv ? 'l' + lv : '', title: `${k}: ${xp} XP` }));
      d.setDate(d.getDate() + 1);
    }
    return box;
  }

  // ------------------------------------------------------------------ TODAY
  function buildDailyMix() {
    const s = St.S.settings, now = Date.now();
    const due = Object.entries(St.S.srs).filter(([id, c]) => c.d <= now && items[id]).sort((a, b) => a[1].d - b[1].d).slice(0, 30).map(([id]) => items[id]);
    const ch = s.focus;
    const newP = problems.filter(p => p.ch === ch && !St.seen(p.id)).sort((a, b) => (a.kind === 'in' ? 0 : 1) - (b.kind === 'in' ? 0 : 1) || a.n - b.n).slice(0, s.newPerDay);
    const newQ = shuffle(byCh(mcqs, ch).filter(q => !St.seen(q.id))).slice(0, 6);
    const newR = byCh(rxs, ch).filter(r => !St.seen(r.id)).slice(0, 4);
    const newC = byCh(cards, ch).filter(r => !St.seen(r.id)).slice(0, 4);
    // interleave: warm-up concepts, then problems with quick items sprinkled in
    const quick = shuffle([...newQ, ...newR, ...newC]);
    const out = [...due];
    let qi = 0;
    for (let i = 0; i < newP.length; i++) { out.push(newP[i]); if (i % 2 === 1 && qi < quick.length) out.push(quick[qi++]); }
    while (qi < quick.length) out.push(quick[qi++]);
    return out;
  }

  function viewToday(main) {
    const s = St.S.settings;
    const L = St.S.log[St.today()] || { xp: 0, n: 0, ok: 0 };
    const due = dueCount();
    const mix = buildDailyMix();
    const hr = new Date().getHours();
    const greet = hr < 5 ? 'Late-night chemistry' : hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
    const focus = chMeta(s.focus);
    const totalM = Object.keys(St.S.srs).filter(id => items[id] && St.mastered(id)).length;
    const totalItems = Object.keys(items).length;

    const sel = H('select', { onchange: e => { s.focus = +e.target.value; St.save(); route(); } }, CH.map(c => H('option', { value: c.ch, selected: c.ch === s.focus }, `Ch ${c.ch} · ${c.title}`)));

    const wrap = H('div', { class: 'wrap' },
      H('div', { class: 'hero' },
        H('div', { class: 'card main' },
          H('div', { class: 'eyebrow' }, greet),
          H('h1', {}, mix.length ? `Your session is ready.` : 'All caught up.'),
          H('p', { class: 'lede', style: { margin: 0 } }, mix.length
            ? `${due ? due + ' due review' + (due > 1 ? 's' : '') + ' + ' : ''}${mix.length - Math.min(due, 30)} new items from Chapter ${s.focus}. Work each problem on paper or the sketch pad, then check against the book.`
            : 'Nothing is due. Pick a new chapter focus, run a sprint, or read ahead.'),
          H('div', { class: 'row mt8' },
            H('button', { class: 'btn primary lg', onclick: () => startSession(mix, `Daily session · Ch ${s.focus}`), disabled: !mix.length }, '▶  Start session', H('kbd', {}, 'Enter')),
            SESSION && SESSION.i < SESSION.items.length ? H('a', { class: 'btn lg', href: '#/session' }, 'Resume “' + SESSION.title + '”') : null,
            H('a', { class: 'btn ghost lg', href: '#/sprint' }, '⚡ 90-second sprint'),
          ),
          H('div', { class: 'row mt8 muted', style: { fontSize: '13.5px' } }, 'Studying', sel),
        ),
        H('div', { class: 'card', style: { display: 'flex', gap: '20px', alignItems: 'center' } },
          H('div', { class: 'ring', html: ringSVG(L.xp / s.goal) + `<div class="lbl"><div><b>${L.xp}</b><small>of ${s.goal} XP</small></div></div>` }),
          H('div', { class: 'grid', style: { gap: '12px' } },
            H('div', { class: 'stat' }, H('b', {}, St.streak()), H('small', {}, 'day streak')),
            H('div', { class: 'stat' }, H('b', {}, L.n), H('small', {}, `answered today · ${L.n ? Math.round(L.ok / L.n * 100) : 0}% right`)),
            H('div', { class: 'stat' }, H('b', {}, totalM), H('small', {}, `of ${totalItems} items mastered`)),
          ),
        ),
      ),
      H('div', { class: 'row between mt32' }, H('h2', {}, 'Chapters'), H('div', { class: 'legend' }, H('span', { style: { '--c': 'var(--accent)' } }, 'mastered'), H('span', { style: { '--c': 'var(--amber)' } }, 'in progress'))),
    );
    let lastPart = 0;
    let grid;
    for (const c of CH) {
      if (c.part !== lastPart) {
        lastPart = c.part;
        wrap.append(H('div', { class: 'part-h' }, H('span', { class: 'eyebrow' }, 'Part ' + c.part), H('span', { class: 'muted', style: { fontSize: '13px' } }, OC_PARTS[c.part])));
        grid = H('div', { class: 'chgrid' }); wrap.append(grid);
      }
      grid.append(chapterTile(c, () => location.hash = '#/practice/' + c.ch, c.ch === s.focus));
    }
    main.append(wrap);
    keyHandler = e => { if (e.key === 'Enter' && mix.length) startSession(mix, `Daily session · Ch ${s.focus}`); };
  }

  // ------------------------------------------------------------------ PRACTICE (problem bank)
  function viewPractice(main, args) {
    const ch = +args[0] || St.S.settings.focus;
    const meta = chMeta(ch), ci = chIndex(ch);
    const ps = problems.filter(p => p.ch === ch);
    const st = chStats(ch);
    const filt = Object.assign({ kind: 'all', ans: false }, viewPractice.f || {});
    viewPractice.f = filt;

    const picker = H('div', { class: 'picker' }, CH.map(c => H('a', { class: 'chip' + (c.ch === ch ? ' on' : ''), href: '#/practice/' + c.ch, title: c.title }, c.ch)));
    const listBox = H('div');
    const dueHere = ps.filter(p => St.isDue(p.id));
    const fresh = ps.filter(p => !St.seen(p.id));

    function filtered() {
      return ps.filter(p => (filt.kind === 'all' || p.kind === filt.kind) && (!filt.ans || p.ans || p.sol));
    }
    function drawList() {
      listBox.innerHTML = '';
      const groups = [['in', 'In-chapter problems', 'Work these as you read — they follow the text closely.'], ['end', 'End-of-chapter problems', 'Mixed review. Best once you’ve finished the chapter.']];
      for (const [k, label, hint] of groups) {
        if (filt.kind !== 'all' && filt.kind !== k) continue;
        const arr = ps.filter(p => p.kind === k && (!filt.ans || p.ans || p.sol));
        if (!arr.length) continue;
        listBox.append(H('div', { class: 'row between mt24' }, H('div', {}, H('h3', {}, label), H('div', { class: 'muted', style: { fontSize: '13px' } }, hint)), H('span', { class: 'muted', style: { fontSize: '13px' } }, arr.length + ' problems')));
        const g = H('div', { class: 'plist mt8' });
        for (const p of arr) {
          const s = St.state(p.id);
          g.append(H('div', {
            class: 'pcell' + (s ? ' g' + Math.min(3, s.g) : '') + (St.S.flags[p.id] ? ' flag' : ''),
            title: `Problem ${p.id.slice(2)}${p.ans ? ' · answer in book' : ''}${p.sol ? ' · worked solution' : ''}${s ? ' · next review ' + new Date(s.d).toLocaleDateString() : ''}`,
            onclick: () => { const from = arr.indexOf(p); startSession(arr.slice(from), `Chapter ${ch} · from problem ${p.n}`, 'practice'); },
          }, p.n, (p.ans || p.sol) ? H('span', { class: 'dot' }) : null));
        }
        listBox.append(g);
      }
    }

    const kindSeg = H('div', { class: 'seg' }, [['all', 'All'], ['in', 'In-chapter'], ['end', 'End-of-chapter']].map(([k, l]) => H('button', { class: filt.kind === k ? 'on' : '', onclick: e => { filt.kind = k; $$('button', kindSeg).forEach(b => b.classList.remove('on')); e.target.classList.add('on'); drawList(); } }, l)));
    const ansT = H('label', { class: 'toggle' }, H('input', { type: 'checkbox', checked: filt.ans, onchange: e => { filt.ans = e.target.checked; drawList(); } }), 'Only problems with a printed answer');

    const wrap = H('div', { class: 'wrap' },
      H('div', { class: 'eyebrow' }, 'Problem bank · ' + problems.length + ' problems from the book'),
      H('div', { class: 'mt8' }, picker),
      H('div', { class: 'card mt24' },
        H('div', { class: 'row between' },
          H('div', {}, H('div', { class: 'eyebrow' }, 'Chapter ' + ch), H('h1', { style: { fontSize: '28px' } }, meta.title), meta.sub ? H('div', { class: 'muted' }, meta.sub) : null),
          H('div', { class: 'ring', style: { width: '92px', height: '92px' }, html: ringSVG(st.pTotal ? st.pm / st.pTotal : 0, 92, 8) + `<div class="lbl"><div><b style="font-size:20px">${st.pm}</b><small>/${st.pTotal}</small></div></div>` }),
        ),
        H('div', { class: 'row mt16' },
          H('button', { class: 'btn primary', onclick: () => startSession(fresh.filter(p => p.kind === 'in').concat(fresh.filter(p => p.kind === 'end')).slice(0, 15), `Chapter ${ch} · new problems`, 'practice'), disabled: !fresh.length }, `New problems (${fresh.length})`),
          H('button', { class: 'btn', onclick: () => startSession(dueHere, `Chapter ${ch} · reviews`, 'practice'), disabled: !dueHere.length }, `Due reviews (${dueHere.length})`),
          H('button', { class: 'btn', onclick: () => startSession(shuffle(filtered()).slice(0, 10), `Chapter ${ch} · random 10`, 'practice') }, 'Random 10'),
          H('button', { class: 'btn', onclick: () => startSession(ps.filter(p => St.S.flags[p.id]), `Chapter ${ch} · starred`, 'practice'), disabled: !ps.some(p => St.S.flags[p.id]) }, '★ Starred'),
          H('a', { class: 'btn ghost', href: '#/read/' + ch }, 'Read chapter →'),
        ),
        H('div', { class: 'filters mt16' }, kindSeg, ansT),
        H('div', { class: 'legend mt16' },
          H('span', { style: { '--c': 'var(--accent-soft)' } }, 'got it'), H('span', { style: { '--c': 'var(--amber-soft)' } }, 'shaky'), H('span', { style: { '--c': 'var(--red-soft)' } }, 'missed'),
          H('span', { style: { '--c': 'var(--blue)' } }, 'answer printed in book')),
        listBox,
      ),
    );
    main.append(wrap);
    drawList();
  }

  // ------------------------------------------------------------------ SESSION
  function viewSession(main) {
    if (!SESSION) { location.hash = '#/today'; return; }
    const S = SESSION;
    const wrap = H('div', { class: 'narrow' });
    main.append(wrap);
    if (S.i >= S.items.length) return sessionDone(wrap);
    const it = S.items[S.i];
    const prog = H('div', { class: 'progress', html: `<i style="width:${S.i / S.items.length * 100}%"></i>` });
    wrap.append(H('div', { class: 'session-top' },
      H('a', { class: 'btn ghost sm', href: '#/' + S.home, title: 'Leave (progress is kept)' }, '✕'),
      prog,
      H('span', { class: 'muted', style: { fontSize: '13px', fontVariantNumeric: 'tabular-nums' } }, `${S.i + 1} / ${S.items.length}`),
      H('span', { class: 'xp-pop', id: 'sxp' }, S.xp + ' XP'),
    ));
    const body = H('div');
    wrap.append(body);
    const next = (g, xp, ok) => {
      St.grade(it.id, g);
      St.addXP(xp, ok);
      S.xp += xp; S.res.push({ id: it.id, g, ok });
      // missed items come back later in the session once
      if (g === 1 && !S.requeued.has(it.id) && S.items.length - S.i > 2) {
        S.requeued.add(it.id);
        S.items.splice(Math.min(S.items.length, S.i + 5), 0, it);
      }
      S.i++;
      toast(`+${xp} XP`);
      route();
    };
    ({ p: renderProblem, q: renderMCQ, r: renderRx, c: renderCard })[it.type](body, it, next);
  }

  function sessionDone(wrap) {
    const S = SESSION;
    const n = S.res.length, ok = S.res.filter(r => r.ok).length;
    const mins = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
    const missed = [...new Set(S.res.filter(r => r.g === 1).map(r => r.id))];
    wrap.append(H('div', { class: 'card done' },
      H('div', { class: 'eyebrow' }, S.title),
      H('div', { class: 'big mt16' }, '+' + S.xp + ' XP'),
      H('p', { class: 'lede', style: { margin: '14px auto' } }, `${n} items in ${mins} min · ${n ? Math.round(ok / n * 100) : 0}% solid. ${missed.length ? missed.length + ' to revisit — they’ll come back soon.' : 'Clean run.'}`),
      H('div', { class: 'row', style: { justifyContent: 'center' } },
        missed.length ? H('button', { class: 'btn', onclick: () => startSession(missed, 'Retry missed', S.home) }, 'Retry missed now') : null,
        H('a', { class: 'btn primary', href: '#/' + S.home }, 'Done'),
      ),
    ));
    keyHandler = e => { if (e.key === 'Enter') location.hash = '#/' + S.home; };
  }

  // Sketch pad for drawing structures / mechanisms
  function sketchPad() {
    const box = H('div', { class: 'sketch' });
    const cv = H('canvas');
    let color = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#222', width = 2.4, erase = false;
    const strokes = []; let cur = null;
    const colors = [['ink', 'var(--ink)'], ['#d23c3c', '#d23c3c'], ['#2f6fd6', '#2f6fd6'], ['#0f8a6c', '#0f8a6c']];
    const tools = H('div', { class: 'tools' },
      ...colors.map(([c, css], i) => H('span', { class: 'sw' + (i === 0 ? ' on' : ''), style: { background: css }, title: 'Pen', onclick: e => { erase = false; color = c === 'ink' ? getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() : c; $$('.sw', tools).forEach(s => s.classList.remove('on')); e.target.classList.add('on'); } })),
      H('button', { class: 'btn sm ghost', onclick: e => { erase = !erase; e.target.classList.toggle('on', erase); e.target.textContent = erase ? 'Eraser ✓' : 'Eraser'; } }, 'Eraser'),
      H('button', { class: 'btn sm ghost', onclick: () => { strokes.pop(); redraw(); } }, 'Undo'),
      H('button', { class: 'btn sm ghost', onclick: () => { strokes.length = 0; redraw(); } }, 'Clear'),
      H('span', { class: 'muted grow', style: { fontSize: '12px', textAlign: 'right' } }, 'Draw structures and curved arrows · mouse, pen or touch'),
    );
    box.append(tools, cv);
    const ctx = cv.getContext('2d');
    function fit() { const r = cv.getBoundingClientRect(); const d = window.devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); redraw(); }
    function drawStroke(s) {
      ctx.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over';
      ctx.strokeStyle = s.color; ctx.lineWidth = s.erase ? 18 : s.w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); s.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] + .1, s.pts[0][1]); ctx.stroke();
    }
    function redraw() { ctx.clearRect(0, 0, cv.width, cv.height); strokes.forEach(drawStroke); ctx.globalCompositeOperation = 'source-over'; }
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); cur = { color, w: width * (e.pressure && e.pointerType === 'pen' ? .6 + e.pressure : 1), erase, pts: [pos(e)] }; strokes.push(cur); redraw(); });
    cv.addEventListener('pointermove', e => { if (!cur) return; cur.pts.push(pos(e)); redraw(); });
    const end = () => { cur = null; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    requestAnimationFrame(fit);
    const ro = new ResizeObserver(fit); ro.observe(cv);
    return box;
  }

  async function cropInto(container, key, rects, opts = {}) {
    container.innerHTML = '<div class="loading">Opening the book…</div>';
    try {
      const avail = Math.max(280, container.clientWidth - 28);
      const canv = [];
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        const w = r[3] - r[1];
        const cssW = Math.min(avail, w * (opts.zoom || 1.5));
        canv.push(await OCPdf.renderCrop(key, r, cssW, { mark: i === 0 ? opts.mark : null }));
      }
      container.innerHTML = '';
      const stack = H('div', { class: 'cropstack' }, canv);
      container.append(stack);
    } catch (e) {
      console.error(e);
      container.innerHTML = `<div class="loading">Could not render this page (${esc(e.message)}).</div>`;
    }
  }

  function renderProblem(body, p, next) {
    const meta = chMeta(p.ch);
    const flagBtn = H('button', { class: 'btn sm ghost', title: 'Star this problem (S)', onclick: () => { const on = St.toggleFlag(p.id); flagBtn.textContent = on ? '★ Starred' : '☆ Star'; } }, St.S.flags[p.id] ? '★ Starred' : '☆ Star');
    const tags = [
      H('span', { class: 'tag' }, p.kind === 'in' ? 'In-chapter' : 'End-of-chapter'),
      p.sol ? H('span', { class: 'tag blue' }, 'Worked solution') : p.ans ? H('span', { class: 'tag green' }, 'Answer in book') : H('span', { class: 'tag amber' }, 'Self-check'),
    ];
    const st = St.state(p.id);
    if (st) tags.push(H('span', { class: 'tag ' + (st.g >= 3 ? 'green' : st.g === 2 ? 'amber' : 'red') }, st.g >= 3 ? 'previously: got it' : st.g === 2 ? 'previously: shaky' : 'previously: missed'));
    body.append(H('div', { class: 'qhead' },
      H('h2', {}, `Problem ${p.ch}.${p.n}`), ...tags, H('span', { class: 'grow' }), flagBtn,
    ));
    body.append(H('div', { class: 'qhead', style: { marginTop: '-6px' } }, H('span', { class: 'sec', html: fmt(`Ch ${p.ch} · ${meta.title}${p.sec ? ' — ' + secTitle(p.sec) : ''} · book p. ${p.page}`) })));
    const paper = H('div', { class: 'paper' });
    body.append(paper);
    cropInto(paper, OCPdf.chKey(p.ch), p.rects);

    let sketch = null;
    const sketchBtn = H('button', { class: 'btn', onclick: toggleSketch }, '✎ Sketch pad ', H('kbd', {}, 'D'));
    function toggleSketch() { if (sketch) { sketch.remove(); sketch = null; } else { sketch = sketchPad(); zone.before(sketch); } }
    const zone = H('div', { class: 'reveal-zone' });
    let revealed = false;
    const revealBtn = H('button', { class: 'btn primary', onclick: reveal }, p.sol ? 'Show worked solution' : p.ans ? 'Check answer' : 'Done — rate myself', ' ', H('kbd', {}, 'Space'));
    const openBtn = H('a', { class: 'btn ghost', href: `#/read/${p.ch}/${p.page}` }, 'Open page in book');
    body.append(H('div', { class: 'row mt16' }, revealBtn, sketchBtn, openBtn));
    body.append(zone);

    function reveal() {
      if (revealed) return; revealed = true; revealBtn.remove();
      if (p.sol) {
        const pp = H('div', { class: 'paper' });
        zone.append(H('div', { class: 'answer-box' }, H('div', { class: 'eyebrow' }, 'Worked solution from the text'), pp));
        cropInto(pp, OCPdf.chKey(p.ch), p.sol);
      }
      if (p.ans) {
        const pp = H('div', { class: 'paper' });
        zone.append(H('div', { class: 'answer-box' }, H('div', { class: 'eyebrow' }, `Answer from the book · problem ${p.n} is highlighted`), pp));
        cropInto(pp, 'ANS', p.ans.rects, { mark: p.ans.mark.slice(1), zoom: 1.9 });
      }
      if (!p.sol && !p.ans) {
        zone.append(H('div', { class: 'no-answer' }, H('b', {}, 'No printed answer for this one. '), 'Check your work against the section it comes from (', H('a', { href: `#/read/${p.ch}/${p.page}` }, 'open p. ' + p.page), '). Then grade yourself honestly — the schedule depends on it.'));
      }
      zone.append(H('div', { class: 'rate' },
        H('button', { class: 'r1', onclick: () => next(1, 3, false) }, H('b', {}, '1 · Missed it'), H('small', {}, 'Back later in this session')),
        H('button', { class: 'r2', onclick: () => next(2, 6, true) }, H('b', {}, '2 · Shaky'), H('small', {}, 'See again tomorrow')),
        H('button', { class: 'r3', onclick: () => next(3, 10, true) }, H('b', {}, '3 · Got it'), H('small', {}, st && st.r ? `Next in ~${Math.max(3, Math.round((st.i || 1) * st.e))} days` : 'Next in 1 day')),
      ));
    }
    keyHandler = e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!revealed) reveal(); }
      else if (revealed && ['1', '2', '3'].includes(e.key)) { const g = +e.key; next(g, [0, 3, 6, 10][g], g > 1); }
      else if (e.key === 'd' || e.key === 'D') toggleSketch();
      else if (e.key === 's' || e.key === 'S') flagBtn.click();
    };
  }

  function renderMCQ(body, q, next, opts = {}) {
    const order = shuffle(q.opts.map((o, i) => i));
    body.append(H('div', { class: 'qhead' }, H('span', { class: 'tag blue' }, 'Concept check'), H('span', { class: 'sec' }, `Ch ${q.ch} · ${chMeta(q.ch).title}`)));
    body.append(H('div', { class: 'mcq-q', html: fmt(q.q) }));
    const box = H('div', { class: 'opts' });
    let answered = false, lastOk = false;
    // hide trailing "(hint)" until answered so the longest option doesn't give the answer away
    const short = s => { const t = s.replace(/\s+\([^()]*\)\s*$/, ''); return t.length >= 3 ? t : s; };
    const btns = order.map((oi, k) => H('button', { class: 'opt', onclick: () => choose(k) }, H('span', { class: 'key' }, k + 1), H('span', { class: 'otext', html: fmt(short(q.opts[oi])) })));
    btns.forEach(b => box.append(b));
    body.append(box);
    const after = H('div');
    body.append(after);
    function choose(k) {
      if (answered) return; answered = true;
      const ok = order[k] === q.a;
      lastOk = ok;
      btns.forEach((b, j) => { if (order[j] === q.a) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); else b.classList.add('dim'); $('.otext', b).innerHTML = fmt(q.opts[order[j]]); });
      if (opts.onAnswer) return opts.onAnswer(ok);
      after.append(H('div', { class: 'explain', html: `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${fmt(q.why)}` }));
      after.append(H('div', { class: 'row mt16' }, H('button', { class: 'btn primary', onclick: () => next(ok ? 3 : 1, ok ? 4 : 1, ok) }, 'Continue ', H('kbd', {}, 'Enter'))));
    }
    keyHandler = e => {
      if (!answered && /^[1-9]$/.test(e.key) && +e.key <= btns.length) choose(+e.key - 1);
      else if (answered && (e.key === 'Enter' || e.key === ' ') && !opts.onAnswer) { e.preventDefault(); next(lastOk ? 3 : 1, lastOk ? 4 : 1, lastOk); }
    };
  }

  function rxMCQ(r) {
    // build a "pick the product" MCQ from reaction cards
    const pool = shuffle(rxs.filter(x => x.id !== r.id && x.prod !== r.prod));
    const near = pool.filter(x => Math.abs(x.ch - r.ch) <= 3);
    const pick = [...near, ...pool].filter((x, i, a) => a.findIndex(y => y.prod === x.prod) === i).slice(0, 3).map(x => x.prod);
    return { type: 'q', id: r.id, ch: r.ch, q: `${r.sub}  **+ ${r.reag}**  ->  ?`, opts: [r.prod, ...pick], a: 0, why: (r.name ? '**' + r.name + '.** ' : '') + r.note };
  }

  function renderRx(body, r, next) {
    if (SESSION && SESSION.opts.rxMode === 'mcq') return renderMCQ(body, rxMCQ(r), (g, xp, ok) => next(g, ok ? 3 : 1, ok));
    body.append(H('div', { class: 'qhead' }, H('span', { class: 'tag green' }, 'Reaction'), H('span', { class: 'sec' }, `Ch ${r.ch} · ${chMeta(r.ch).title}`)));
    const card = H('div', { class: 'card flash' },
      H('div', { class: 'front', html: fmt(r.sub) }),
      H('div', { class: 'arrow' }, '↓'),
      H('div', { class: 'reagent', html: fmt(r.reag) }),
    );
    body.append(card);
    body.append(H('p', { class: 'muted', style: { textAlign: 'center', fontSize: '13px' } }, 'Predict the product (and the mechanism) before revealing.'));
    flashControls(body, card, H('div', { class: 'back' }, r.name ? H('div', { class: 'eyebrow' }, r.name) : null, H('div', { class: 'prod mt8', html: fmt(r.prod) }), r.note ? H('div', { class: 'note', html: fmt(r.note) }) : null), next, [0, 1, 2, 3]);
  }

  function renderCard(body, c, next) {
    body.append(H('div', { class: 'qhead' }, H('span', { class: 'tag amber' }, 'Key idea'), H('span', { class: 'sec' }, `Ch ${c.ch} · ${chMeta(c.ch).title}`)));
    const card = H('div', { class: 'card flash' }, H('div', { class: 'front', html: fmt(c.front) }));
    body.append(card);
    flashControls(body, card, H('div', { class: 'back' }, H('div', { class: 'note', style: { fontSize: '17px', color: 'var(--ink)' }, html: fmt(c.back) })), next, [0, 1, 2, 3]);
  }

  function flashControls(body, card, back, next, xps) {
    let shown = false;
    const zone = H('div');
    const btn = H('button', { class: 'btn primary', onclick: show }, 'Reveal ', H('kbd', {}, 'Space'));
    body.append(H('div', { class: 'row mt16', style: { justifyContent: 'center' } }, btn), zone);
    function show() {
      if (shown) return; shown = true; btn.parentNode.remove(); card.append(back);
      zone.append(H('div', { class: 'rate' },
        H('button', { class: 'r1', onclick: () => next(1, xps[1], false) }, H('b', {}, '1 · Didn’t know'), H('small', {}, 'Again soon')),
        H('button', { class: 'r2', onclick: () => next(2, xps[2], true) }, H('b', {}, '2 · Partly'), H('small', {}, 'Tomorrow')),
        H('button', { class: 'r3', onclick: () => next(3, xps[3], true) }, H('b', {}, '3 · Knew it'), H('small', {}, 'Spaced out')),
      ));
    }
    keyHandler = e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); show(); }
      else if (shown && ['1', '2', '3'].includes(e.key)) { const g = +e.key; next(g, xps[g], g > 1); }
    };
  }

  // ------------------------------------------------------------------ CONCEPTS
  function deckPage(main, opts) {
    const { title, eyebrow, lede, arr, home, extra } = opts;
    const sel = new Set(viewConcepts['sel_' + home] || []);
    const wrap = H('div', { class: 'wrap' },
      H('div', { class: 'eyebrow' }, eyebrow), H('h1', { class: 'mt8' }, title), H('p', { class: 'lede' }, lede),
    );
    const chips = H('div', { class: 'picker mt16' });
    const countFor = ch => arr.filter(x => x.ch === ch).length;
    const refresh = () => {
      chips.innerHTML = '';
      chips.append(H('span', { class: 'chip' + (sel.size === 0 ? ' on' : ''), onclick: () => { sel.clear(); save(); refresh(); } }, 'All chapters'));
      for (const c of CH) {
        const n = countFor(c.ch); if (!n) continue;
        chips.append(H('span', { class: 'chip' + (sel.has(c.ch) ? ' on' : ''), title: c.title + ` (${n})`, onclick: () => { sel.has(c.ch) ? sel.delete(c.ch) : sel.add(c.ch); save(); refresh(); } }, c.ch));
      }
      const pool = arr.filter(x => !sel.size || sel.has(x.ch));
      const due = pool.filter(x => St.isDue(x.id)), fresh = pool.filter(x => !St.seen(x.id)), m = pool.filter(x => St.mastered(x.id));
      statBox.innerHTML = '';
      statBox.append(
        H('div', { class: 'stat' }, H('b', {}, pool.length), H('small', {}, 'in selection')),
        H('div', { class: 'stat' }, H('b', {}, fresh.length), H('small', {}, 'not seen yet')),
        H('div', { class: 'stat' }, H('b', {}, due.length), H('small', {}, 'due for review')),
        H('div', { class: 'stat' }, H('b', {}, m.length), H('small', {}, 'mastered')),
      );
      btns.innerHTML = '';
      btns.append(
        H('button', { class: 'btn primary', disabled: !fresh.length && !due.length, onclick: () => startSession(due.concat(shuffle(fresh)).slice(0, 20), title + ' · study', home, extra && extra()) }, `Study ${Math.min(20, due.length + fresh.length)} `, H('kbd', {}, 'Enter')),
        H('button', { class: 'btn', disabled: !pool.length, onclick: () => startSession(shuffle(pool).slice(0, 15), title + ' · shuffle', home, extra && extra()) }, 'Shuffle 15 from selection'),
      );
      keyHandler = e => { if (e.key === 'Enter') btns.firstChild.click(); };
    };
    const save = () => { viewConcepts['sel_' + home] = [...sel]; };
    const statBox = H('div', { class: 'grid g4 mt16' });
    const btns = H('div', { class: 'row mt16' });
    const card = H('div', { class: 'card mt24' }, H('h3', {}, 'Chapters'), chips, statBox, btns, opts.after || null);
    wrap.append(card);
    if (opts.below) wrap.append(opts.below);
    main.append(wrap);
    refresh();
  }

  function viewConcepts(main) {
    const arr = [...mcqs, ...cards];
    deckPage(main, {
      eyebrow: `Concept checks · ${mcqs.length} questions + ${cards.length} key ideas`,
      title: 'Concepts',
      lede: 'Quick, auto-graded questions on the ideas each chapter builds on. Every answer comes with the reasoning, so a wrong answer still teaches you something.',
      arr, home: 'concepts',
      below: H('div', { class: 'card mt16 row between' }, H('div', {}, H('h3', {}, '⚡ 90-second sprint'), H('div', { class: 'muted' }, 'As many as you can, against the clock. Streaks multiply your score.')), H('a', { class: 'btn', href: '#/sprint' }, 'Start sprint')),
    });
  }

  function viewReactions(main) {
    const mode = viewReactions.mode || 'flash';
    const seg = H('div', { class: 'seg' }, [['flash', 'Flashcards'], ['mcq', 'Pick the product']].map(([k, l]) => H('button', { class: mode === k ? 'on' : '', onclick: () => { viewReactions.mode = k; route(); } }, l)));
    // reaction table
    const table = H('div', { class: 'card mt16' }, H('h3', {}, 'Reaction index'), H('p', { class: 'muted', style: { fontSize: '13.5px' } }, 'Every reaction in the deck, grouped by chapter. Click a row to drill just that chapter.'));
    for (const c of CH) {
      const list = byCh(rxs, c.ch); if (!list.length) continue;
      table.append(H('div', { class: 'mt16' }, H('div', { class: 'eyebrow', style: { cursor: 'pointer' }, onclick: () => startSession(list, `Reactions · Ch ${c.ch}`, 'reactions', { rxMode: viewReactions.mode || 'flash' }) }, `Ch ${c.ch} · ${c.title} →`)));
      const tb = H('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr) minmax(0,1.3fr)', gap: '4px 14px', fontSize: '13.5px', marginTop: '6px' } });
      for (const r of list) {
        const m = St.mastered(r.id);
        tb.append(H('div', { html: fmt(r.sub) }), H('div', { style: { color: 'var(--accent-ink)' }, html: fmt(r.reag) }), H('div', { style: { color: m ? 'var(--ink)' : 'var(--ink3)' }, html: m ? fmt(r.prod) : '<span title="Master this reaction to unlock it here">• • •</span>' }));
      }
      table.append(tb);
    }
    deckPage(main, {
      eyebrow: `Reaction deck · ${rxs.length} reactions`,
      title: 'Reactions',
      lede: 'Starting material plus reagents: predict the product, then recall the mechanism and its stereochemistry or regiochemistry.',
      arr: rxs, home: 'reactions', extra: () => ({ rxMode: viewReactions.mode || 'flash' }),
      after: H('div', { class: 'row mt16' }, H('span', { class: 'muted', style: { fontSize: '13.5px' } }, 'Mode'), seg),
      below: table,
    });
  }

  // ------------------------------------------------------------------ SPRINT
  function viewSprint(main) {
    const pool = shuffle([...mcqs, ...rxs.map(rxMCQ)]);
    const wrap = H('div', { class: 'narrow' }); main.append(wrap);
    if (!pool.length) { wrap.append(H('div', { class: 'empty' }, 'No questions loaded.')); return; }
    const best = St.S.best.sprint || 0;
    let started = false, score = 0, combo = 0, i = 0, n = 0, ok = 0, tLeft = 90, timer = null;
    const head = H('div', { class: 'session-top' });
    const body = H('div');
    wrap.append(head, body);
    function intro() {
      body.innerHTML = '';
      body.append(H('div', { class: 'card done' },
        H('div', { class: 'eyebrow' }, 'Sprint'), H('div', { class: 'big mt16' }, '90 s'),
        H('p', { class: 'lede', style: { margin: '14px auto' } }, 'Mixed concept questions and reactions from the whole book. Use number keys. Each correct answer in a row adds to your multiplier, up to ×5.'),
        H('p', { class: 'muted' }, best ? `Personal best: ${best}` : 'No personal best yet.'),
        H('button', { class: 'btn primary lg', onclick: go }, 'Go ', H('kbd', {}, 'Enter')),
      ));
      keyHandler = e => { if (e.key === 'Enter') go(); };
    }
    function hud() {
      head.innerHTML = '';
      head.append(H('a', { class: 'btn ghost sm', href: '#/concepts' }, '✕'),
        H('div', { class: 'progress', html: `<i style="width:${tLeft / 90 * 100}%;background:${tLeft < 15 ? 'var(--red)' : 'var(--accent)'}"></i>` }),
        H('span', { style: { fontVariantNumeric: 'tabular-nums', fontWeight: 700 } }, tLeft + 's'),
        H('span', { class: 'combo' }, '×' + Math.min(5, 1 + combo)),
        H('span', { class: 'xp-pop' }, score));
    }
    function go() {
      if (started) return; started = true;
      timer = setInterval(() => { tLeft--; hud(); if (tLeft <= 0) finish(); }, 1000);
      ask();
    }
    function ask() {
      hud(); body.innerHTML = '';
      const q = pool[i++ % pool.length];
      renderMCQ(body, q, null, {
        onAnswer: correct => {
          n++;
          if (correct) { ok++; score += 10 * Math.min(5, 1 + combo); combo++; } else combo = 0;
          St.grade(q.id, correct ? 3 : 1);
          setTimeout(() => { if (tLeft > 0) ask(); }, correct ? 350 : 1300);
        },
      });
    }
    function finish() {
      clearInterval(timer); tLeft = 0;
      const xp = Math.round(score / 10);
      St.addXP(xp, true);
      const nb = score > best; if (nb) { St.S.best.sprint = score; St.save(); }
      head.innerHTML = ''; body.innerHTML = '';
      body.append(H('div', { class: 'card done' },
        H('div', { class: 'eyebrow' }, nb ? 'New personal best' : 'Time'),
        H('div', { class: 'big mt16' }, score),
        H('p', { class: 'lede', style: { margin: '14px auto' } }, `${ok}/${n} correct · +${xp} XP${!nb && best ? ' · best ' + best : ''}`),
        H('div', { class: 'row', style: { justifyContent: 'center' } }, H('button', { class: 'btn primary', onclick: () => route() }, 'Again ', H('kbd', {}, 'Enter')), H('a', { class: 'btn', href: '#/today' }, 'Done')),
      ));
      keyHandler = e => { if (e.key === 'Enter') route(); };
      updateSide();
    }
    cleanup = () => clearInterval(timer);
    intro();
  }

  // ------------------------------------------------------------------ READER
  // Reader settings: one page at a time + fit page by default (switchable, remembered).
  const readerPrefs = () => Object.assign({ mode: 'single', fit: 'page' }, St.S.settings.reader || {});
  function setReaderPref(k, v) { St.S.settings.reader = Object.assign(readerPrefs(), { [k]: v }); St.save(); sessionStorage.removeItem('readerZoom'); }

  // drawing, notes and bookmarks (shared/annotate.js) – stored per full-book page so every reader of the book sees them
  function readerNotes(key, bar, current, gotoLocal) {
    if (!window.StudyNotes) return null;
    const fp = (k, p) => OCPdf.fullPage ? OCPdf.fullPage(k, p) : null;
    const full = p => fp(key, p) || p;
    const book = fp(key, 1) ? 'ochem' : 'ochem-' + key;
    const label = n => {
      if (book !== 'ochem') return 'p. ' + n;
      const loc = OCPdf.locate(n); if (!loc) return 'p. ' + n;
      const m = /^C-(\d+)$/.exec(loc.key);
      if (m) return 'Ch ' + (+m[1]) + ' · p. ' + loc.page;
      const r = (window.OC_REFS || []).find(x => x.key === loc.key);
      return (r ? r.title : loc.key) + ' · p. ' + loc.page;
    };
    const goTo = n => {
      if (book !== 'ochem') return gotoLocal(n);
      const loc = OCPdf.locate(n); if (!loc) return;
      if (loc.key === key) return gotoLocal(loc.page);
      const m = /^C-(\d+)$/.exec(loc.key);
      location.hash = m ? '#/read/' + (+m[1]) + '/' + loc.page : '#/ref/' + loc.key + '/' + loc.page;
    };
    const n = StudyNotes.attach({ book, bar, current: () => full(current()), goTo, label });
    return { decorate: (el, p) => n.decorate(el, full(p)), refresh: () => n.refresh(), detach: () => n.detach() };
  }

  function pageViewer(main, key, numPages, opts = {}) {
    return readerPrefs().mode === 'single' ? singlePageViewer(main, key, numPages, opts) : scrollPageViewer(main, key, numPages, opts);
  }

  function readerToggles() {
    const P = readerPrefs();
    const rerender = () => route();
    return H('span', { class: 'seg', style: { display: 'inline-flex', gap: '4px' } },
      H('button', { class: 'btn sm' + (P.fit === 'page' ? ' primary' : ''), title: 'Fit the whole page on screen', onclick: () => { setReaderPref('fit', 'page'); rerender(); } }, 'Fit page'),
      H('button', { class: 'btn sm' + (P.fit === 'width' ? ' primary' : ''), title: 'Fit the page width', onclick: () => { setReaderPref('fit', 'width'); rerender(); } }, 'Fit width'),
      H('button', { class: 'btn sm', title: 'Switch between one page at a time and continuous scrolling', onclick: () => { setReaderPref('mode', P.mode === 'single' ? 'scroll' : 'single'); rerender(); } }, P.mode === 'single' ? '▤ Scroll' : '▢ Single'),
    );
  }

  function singlePageViewer(main, key, numPages, opts = {}) {
    const P = readerPrefs();
    let zoomF = 1, cur = 1, ratio = opts.ratio || (783.36 / 693.36), token = 0, started = false;
    let canvas = H('canvas');
    const pno = H('span', { class: 'pno' }, '1');
    const chipsBox = H('div', { class: 'pchips', style: { position: 'static', marginTop: '10px', justifyContent: 'center' } });
    const pageBox = H('div', { class: 'pagebox', style: { margin: '0 auto', position: 'relative' } }, canvas, pno);
    const stage = H('div', { style: { padding: '10px 0 20px' } }, pageBox, chipsBox);
    const pagesBox = H('div', { class: 'single-pages', style: { overflowX: 'auto' } }, stage);
    const num = H('input', { type: 'number', min: 1, max: numPages, value: 1, style: { width: '64px', textAlign: 'center' }, onchange: () => goto(+num.value) });
    const navBox = H('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '4px' } },
      H('button', { class: 'btn sm', title: 'Previous page (←)', onclick: () => goto(cur - 1) }, '‹'), num, H('span', { class: 'muted', style: { fontSize: '13px' } }, '/ ' + numPages),
      H('button', { class: 'btn sm', title: 'Next page (→)', onclick: () => goto(cur + 1) }, '›'));
    function cssWidth() {
      const availW = Math.max(300, (pagesBox.clientWidth || main.clientWidth || 900) - 8);
      if (P.fit === 'width') return availW * zoomF;
      // the toolbar stays on top while you scroll; with keepTop the page sits below other content (figure caption card)
      const barH = opts.keepTop ? Math.max(80, pagesBox.getBoundingClientRect().top + 24) : (bar.offsetHeight || 50) + 30;
      const availH = Math.max(300, window.innerHeight - barH - (chipsBox.childElementCount ? 44 : 0));
      return Math.min(availW, availH / ratio) * zoomF;
    }
    async function draw() {
      const t = ++token;
      const w = Math.round(cssWidth());
      pageBox.style.width = w + 'px'; pageBox.style.aspectRatio = String(1 / ratio);
      pno.textContent = cur;
      // highlight marks (e.g. a figure caption): [x, y] in PDF points of the book page (crop box starts at 26.82 pt)
      pageBox.querySelectorAll('.fig-mark').forEach(m => m.remove());
      for (const [mx, my] of (opts.marks && opts.marks[cur]) || []) {
        pageBox.append(H('div', { class: 'fig-mark', style: { position: 'absolute', left: ((mx - 26.82 - 6) / 693.36 * 100) + '%', top: ((my - 3) / 783.36 * 100) + '%', width: (84 / 693.36 * 100) + '%', height: (16 / 783.36 * 100) + '%', background: 'rgba(15,154,136,.22)', borderLeft: '3px solid var(--accent)', borderRadius: '3px', pointerEvents: 'none' } }));
      }
      try {
        // draw into a fresh canvas and swap it in only if this is still the latest request
        const cv = H('canvas');
        const sz = await OCPdf.renderPage(key, cur, w, cv);
        if (t !== token) { cv.width = cv.height = 0; return; }
        canvas.replaceWith(cv); canvas.width = canvas.height = 0; canvas = cv;
        if (sz && Math.abs(sz.h / sz.w - ratio) > 0.01) { ratio = sz.h / sz.w; draw(); }
      } catch (e) { console.error(e); }
    }
    function goto(p) {
      p = Math.max(1, Math.min(numPages, p | 0));
      if (p === cur && started) return;
      started = true;
      cur = p; num.value = p;
      chipsBox.innerHTML = ''; const chips = (opts.chips && opts.chips[p]) || []; chips.forEach(c => chipsBox.append(c));
      // bring the page up under the toolbar (e.g. when the section list sits above it)
      const y = pagesBox.getBoundingClientRect().top + window.scrollY - (bar.offsetHeight || 50) - 6;
      if (!opts.keepTop && (P.fit === 'width' || Math.abs(window.scrollY - y) > 4)) window.scrollTo(0, Math.max(0, y));
      draw(); opts.onPage && opts.onPage(p);
      if (notes) { notes.decorate(pageBox, p); notes.refresh(); }
    }
    const zoom = f => { zoomF = Math.max(0.5, Math.min(6, zoomF * f)); draw(); };
    // swipe left/right to turn pages (only when not zoomed in)
    let sx = null, sy = 0;
    stage.addEventListener('touchstart', e => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } else sx = null; }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (sx === null || (window.StudyNotes && StudyNotes.drawing) || pageBox.offsetWidth > pagesBox.clientWidth + 4) return;   // zoomed in or drawing: no page turn
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) goto(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    let rt = 0; const onResize = () => { clearTimeout(rt); rt = setTimeout(draw, 150); };
    window.addEventListener('resize', onResize);
    const bar = H('div', { class: 'reader-bar', style: { flexWrap: 'wrap' } },
      opts.back || null,
      H('span', { class: 'grow', style: { fontWeight: 600 } }, opts.title || ''),
      navBox, readerToggles(),
      H('button', { class: 'btn sm', onclick: () => zoom(1 / 1.15), title: 'Zoom out (−)' }, '−'),
      H('button', { class: 'btn sm', onclick: () => zoom(1.15), title: 'Zoom in (+)' }, '+'),
    );
    // pinch zooms only the page, not the toolbar
    const unpinch = window.StudyPinch ? StudyPinch.attach(pagesBox, { pageSel: '.pagebox', min: 0.5, max: 6, getZoom: () => zoomF, zoomBy: f => { zoomF = Math.max(0.5, Math.min(6, zoomF * f)); draw(); } }) : () => { };
    const notes = readerNotes(key, bar, () => cur, p => goto(p));
    if (notes && started) { notes.decorate(pageBox, cur); notes.refresh(); }
    cleanup = () => { window.removeEventListener('resize', onResize); unpinch(); notes && notes.detach(); };
    keyHandler = e => {
      if (e.key === '+' || e.key === '=') zoom(1.15); else if (e.key === '-') zoom(1 / 1.15);
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); goto(cur + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goto(cur - 1); }
    };
    setTimeout(() => { if (!started) goto(1); }, 30);   // unless the caller already opened a page
    return { bar, pagesBox, goto: p => goto(p), currentPage: () => cur, single: true };
  }

  function scrollPageViewer(main, key, numPages, opts = {}) {
    const zoomKey = 'readerZoom';
    const fitW = Math.min(860, (main.clientWidth || 900) - (opts.toc ? 300 : 40));
    const fitP = Math.min(fitW, (window.innerHeight - 110) / (opts.ratio || (783.36 / 693.36)));
    let width = +(sessionStorage.getItem(zoomKey) || 0) || (readerPrefs().fit === 'page' ? fitP : fitW);
    const pagesBox = H('div', { class: 'pages', style: { overflowX: 'auto' } });
    const boxes = [];
    const io = new IntersectionObserver(entries => {
      for (const en of entries) {
        const b = en.target;
        if (en.isIntersecting) { if (notesS) notesS.decorate(b, +b.dataset.p); if (!b._r) { b._r = true; const cv = b.querySelector('canvas'); OCPdf.renderPage(key, +b.dataset.p, b.clientWidth || width, cv).catch(err => console.error(err)); } }
        else if (b._r) { b._r = false; const cv = b.querySelector('canvas'); cv.width = 1; cv.height = 1; }
      }
    }, { rootMargin: '1400px 0px' });
    const ratio = opts.ratio || (783.36 / 693.36);
    function layout() {
      for (const b of boxes) { b.style.width = width + 'px'; b.style.maxWidth = 'none'; b.style.aspectRatio = String(1 / ratio); if (b._r) { b._r = false; io.unobserve(b); io.observe(b); } }
    }
    for (let p = 1; p <= numPages; p++) {
      const chips = (opts.chips && opts.chips[p]) || [];
      const b = H('div', { class: 'pagebox', 'data-p': p, id: 'pg' + p },
        H('canvas'), H('span', { class: 'pno' }, p),
        chips.length ? H('div', { class: 'pchips' }, chips) : null,
      );
      boxes.push(b); pagesBox.append(b); io.observe(b);
    }
    layout();
    const zoom = f => { width = Math.round(Math.max(260, Math.min(3400, width * f))); sessionStorage.setItem(zoomKey, width); const cur = currentPage(); layout(); goto(cur); };
    function currentPage() { let best = 1; for (const b of boxes) { if (b.getBoundingClientRect().top < 140) best = +b.dataset.p; } return best; }
    function goto(p) { const b = $('#pg' + p, pagesBox); if (b) window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 70); }
    const bar = H('div', { class: 'reader-bar' },
      opts.back || null,
      H('span', { class: 'grow', style: { fontWeight: 600 } }, opts.title || ''),
      readerToggles(),
      H('button', { class: 'btn sm', onclick: () => zoom(1 / 1.15), title: 'Zoom out (−)' }, '−'),
      H('button', { class: 'btn sm', onclick: () => zoom(1.15), title: 'Zoom in (+)' }, '+'),
    );
    const unpinch = window.StudyPinch ? StudyPinch.attach(pagesBox, { pageSel: '.pagebox', min: 0.3, max: 4, getZoom: () => width / 860, zoomBy: f => { width = Math.round(Math.max(260, Math.min(3400, width * f))); sessionStorage.setItem(zoomKey, width); layout(); } }) : () => { };
    const notesS = readerNotes(key, bar, () => currentPage(), p => goto(p));
    let nt = 0; const onSc = () => { clearTimeout(nt); nt = setTimeout(() => notesS && notesS.refresh(), 150); };
    window.addEventListener('scroll', onSc, { passive: true }); onSc();
    cleanup = () => { io.disconnect(); unpinch(); window.removeEventListener('scroll', onSc); notesS && notesS.detach(); };
    keyHandler = e => { if (e.key === '+' || e.key === '=') zoom(1.15); else if (e.key === '-') zoom(1 / 1.15); };
    return { bar, pagesBox, goto, currentPage };
  }

  function viewRead(main, args) {
    const ch = +args[0];
    if (!ch) return readIndex(main);
    const ci = chIndex(ch), meta = chMeta(ch);
    // chips for problems on each page
    const chips = {};
    for (const p of problems.filter(x => x.ch === ch)) {
      const pg = p.page;
      (chips[pg] = chips[pg] || []).push(H('span', { class: 'chip', onclick: () => { const list = problems.filter(x => x.ch === ch && x.page === pg); startSession(list, `Ch ${ch} · problems on p. ${pg}`, 'read'); } }, 'P ' + p.n));
    }
    for (const k in chips) if (chips[k].length > 6) { const n = chips[k].length; const f = chips[k][0]; chips[k] = [f]; f.textContent = `Practise ${n} problems on this page`; }
    const v = pageViewer(main, OCPdf.chKey(ch), ci.pages, { chips, toc: true, title: `Chapter ${ch} · ${meta.title}`, back: H('a', { class: 'btn sm ghost', href: '#/read' }, '← Chapters'), onPage: () => onScroll() });
    const toc = H('div', { class: 'toc' },
      H('div', { class: 'eyebrow', style: { padding: '0 10px 6px' } }, 'Sections'),
      H('a', { onclick: () => v.goto(1) }, 'Opening'),
      ci.sections.map(s => H('a', { onclick: () => v.goto(s.p), title: 'p. ' + s.p, html: fmt(secTitle(s.title)) })),
      H('div', { class: 'mt16', style: { padding: '0 10px' } }, H('a', { class: 'btn sm', href: '#/practice/' + ch, style: { padding: '6px 10px' } }, 'Practise this chapter')),
    );
    main.append(H('div', { class: 'reader' }, toc, H('div', {}, v.bar, v.pagesBox)));
    const startP = +args[1];
    if (startP) setTimeout(() => v.goto(startP), 60);
    else { const saved = +(localStorage.getItem('oc.read.' + ch) || 0); if (saved > 1) setTimeout(() => v.goto(saved), 60); }
    function onScroll() { if (!v || !toc) return; localStorage.setItem('oc.read.' + ch, v.currentPage()); const cp = v.currentPage(); $$('.toc a', toc).forEach(a => a.classList.remove('on')); const secs = ci.sections.filter(s => s.p <= cp); const idx = secs.length; const links = $$('.toc a', toc); if (links[idx]) links[idx].classList.add('on'); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const prevClean = cleanup; cleanup = () => { prevClean && prevClean(); window.removeEventListener('scroll', onScroll); };
  }

  function readIndex(main) {
    const wrap = H('div', { class: 'wrap' }, H('div', { class: 'eyebrow' }, 'The book'), H('h1', { class: 'mt8' }, 'Read'), H('p', { class: 'lede' }, 'Every chapter as printed, rendered offline. Chips at the bottom of each page take you straight to that page’s problems. You’ll come back to where you left off.'));
    let lastPart = 0, grid;
    for (const c of CH) {
      if (c.part !== lastPart) { lastPart = c.part; wrap.append(H('div', { class: 'part-h' }, H('span', { class: 'eyebrow' }, 'Part ' + c.part), H('span', { class: 'muted', style: { fontSize: '13px' } }, OC_PARTS[c.part]))); grid = H('div', { class: 'chgrid' }); wrap.append(grid); }
      const ci = chIndex(c.ch);
      const saved = +(localStorage.getItem('oc.read.' + c.ch) || 0);
      grid.append(H('a', { class: 'chtile', href: '#/read/' + c.ch, style: { textDecoration: 'none', color: 'inherit' } },
        H('div', { class: 'num' }, 'Chapter ' + c.ch), H('div', { class: 't' }, c.title),
        H('div', { class: 'bar', html: `<i class="m" style="width:${saved / ci.pages * 100}%;opacity:.6"></i>` }),
        H('div', { class: 'meta' }, H('span', {}, ci.pages + ' pages'), H('span', {}, saved > 1 ? 'at p. ' + saved : ''))));
    }
    wrap.append(H('div', { class: 'part-h' }, H('span', { class: 'eyebrow' }, 'Reference')));
    const rg = H('div', { class: 'chgrid' });
    for (const r of OC_REFS) rg.append(H('a', { class: 'chtile', href: '#/ref/' + r.key, style: { textDecoration: 'none', color: 'inherit' } }, H('div', { class: 'num' }, 'Reference'), H('div', { class: 't' }, r.title), H('div', { class: 'meta' }, H('span', {}, r.sub))));
    wrap.append(rg);
    main.append(wrap);
  }

  async function viewRef(main, args) {
    const key = args[0]; const r = OC_REFS.find(x => x.key === key);
    if (!r) { location.hash = '#/read'; return; }
    const holder = H('div', { class: 'narrow' }, H('div', { class: 'empty' }, 'Opening…'));
    main.append(holder);
    try {
      const n = await OCPdf.pageCount(key);
      const sz = await OCPdf.pageSize(key, 1);
      holder.remove();
      const v = pageViewer(main, key, n, { title: r.title, ratio: sz.h / sz.w, back: H('a', { class: 'btn sm ghost', href: '#/read' }, '← Back') });
      main.append(H('div', { class: 'narrow', style: { maxWidth: 'none' } }, v.bar, v.pagesBox));
      if (+args[1]) setTimeout(() => v.goto(+args[1]), 60);
    } catch (e) { holder.innerHTML = 'Could not open: ' + esc(e.message); }
  }

  // ------------------------------------------------------------------ FIGURES & TABLES
  // OC_FIGS rows: [kind F|T, chapter, number ("4.2a" style suffix allowed), full-book PDF page, caption y, caption]
  const FIGS = (window.OC_FIGS || []).map(([k, ch, n, p, x, y, cap, box, masks]) => ({ k, ch, n: String(n), p, x, y, cap, box, masks: masks || [], id: k + ch + '.' + n, label: (k === 'F' ? 'Figure ' : 'Table ') + ch + '.' + n }));
  const figPrefs = () => Object.assign({ kind: 'all', ch: 0, q: '' }, JSON.parse(sessionStorage.getItem('oc.figs') || '{}'));
  const setFigPrefs = o => sessionStorage.setItem('oc.figs', JSON.stringify(Object.assign(figPrefs(), o)));
  function parseFigQuery(q) {
    const m = q.trim().toLowerCase().match(/^(fig(?:ure)?\.?|tab(?:le)?\.?)?\s*(\d+)\.(\d+[a-z]?)$/);
    if (!m) return null;
    const kind = m[1] ? (m[1].startsWith('t') ? 'T' : 'F') : null;
    const hits = FIGS.filter(f => f.ch === +m[2] && (f.n === m[3] || f.n.replace(/[a-z]$/, '') === m[3]) && (!kind || f.k === kind));
    return hits;
  }

  function viewFigures(main, args) {
    if (args[0]) return viewFigure(main, decodeURIComponent(args[0]));
    const pr = figPrefs();
    const wrap = H('div', { class: 'wrap' },
      H('div', { class: 'eyebrow' }, 'The book'), H('h1', { class: 'mt8' }, 'Figures & tables'),
      H('p', { class: 'lede' }, `All ${FIGS.filter(f => f.k === 'F').length} figures and ${FIGS.filter(f => f.k === 'T').length} tables, by their number in the book. Type a number like 4.2 or “table 3.1”, or search the captions.`));
    const input = H('input', { type: 'search', placeholder: 'Go to 4.2, table 3.1 … or search captions', value: pr.q, style: { flex: '1', minWidth: '220px', fontSize: '16px', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--line)', background: 'var(--panel)', color: 'var(--ink)' } });
    const kinds = H('span', { style: { display: 'inline-flex', gap: '6px' } }, [['all', 'All'], ['F', 'Figures'], ['T', 'Tables']].map(([k, l]) => H('span', { class: 'chip' + (pr.kind === k ? ' on' : ''), onclick: () => { setFigPrefs({ kind: k }); route(); } }, l)));
    const chips = H('div', { class: 'picker', style: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' } },
      H('span', { class: 'chip' + (!pr.ch ? ' on' : ''), onclick: () => { setFigPrefs({ ch: 0 }); route(); } }, 'All chapters'),
      CH.map(c => H('span', { class: 'chip' + (pr.ch === c.ch ? ' on' : ''), title: c.title, onclick: () => { setFigPrefs({ ch: c.ch }); route(); } }, c.ch)));
    const list = H('div', { class: 'mt16' });
    wrap.append(H('div', { class: 'row mt16', style: { gap: '10px', flexWrap: 'wrap', alignItems: 'center' } }, input, kinds), chips, list);
    main.append(wrap);

    function draw() {
      const q = input.value.trim();
      setFigPrefs({ q });
      let rows;
      const exact = q ? parseFigQuery(q) : null;
      if (exact) rows = exact;
      else {
        const words = q.toLowerCase().split(/\s+/).filter(Boolean);
        rows = FIGS.filter(f => (pr.kind === 'all' || f.k === pr.kind) && (!pr.ch || f.ch === pr.ch) &&
          words.every(w => (f.label + ' ' + f.cap).toLowerCase().includes(w)));
      }
      list.innerHTML = '';
      if (!rows.length) { list.append(H('div', { class: 'empty' }, 'Nothing matches that.')); return; }
      let lastCh = 0, grid;
      for (const f of rows) {
        if (f.ch !== lastCh) {
          lastCh = f.ch; const meta = chMeta(f.ch);
          list.append(H('div', { class: 'part-h' }, H('span', { class: 'eyebrow' }, 'Chapter ' + f.ch), H('span', { class: 'muted', style: { fontSize: '13px' } }, meta ? meta.title : '')));
          grid = H('div', { class: 'chgrid' }); list.append(grid);
        }
        grid.append(H('a', { class: 'chtile', href: '#/figures/' + encodeURIComponent(f.id), style: { textDecoration: 'none', color: 'inherit' } },
          H('div', { class: 'num', style: { color: f.k === 'T' ? 'var(--amber)' : 'var(--accent)', fontWeight: 600 } }, f.label),
          H('div', { class: 't', style: { fontWeight: 400, fontSize: '13px', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '0' } }, f.cap || '—'),
          H('div', { class: 'meta' }, H('span', {}, 'p. ' + (f.p - 1)), H('span', {}, 'Open →'))));
      }
    }
    let t = 0;
    input.oninput = () => { clearTimeout(t); t = setTimeout(draw, 120); };
    input.onkeydown = e => { if (e.key === 'Enter') { const hits = parseFigQuery(input.value); if (hits && hits.length === 1) location.hash = '#/figures/' + encodeURIComponent(hits[0].id); } };
    draw();
    if (!pr.q) setTimeout(() => input.focus({ preventScroll: true }), 50);
  }

  function viewFigure(main, id) {
    const i = FIGS.findIndex(f => f.id === id);
    if (i < 0) { location.hash = '#/figures'; return; }
    const f = FIGS[i], prev = FIGS[i - 1], next = FIGS[i + 1];
    const loc = OCPdf.locate(f.p);
    if (!loc) { main.append(H('div', { class: 'empty' }, 'That page is not in the book index.')); return; }
    const fullPage = sessionStorage.getItem('oc.figPage') === '1';
    const go = x => { location.hash = '#/figures/' + encodeURIComponent(x.id); };
    const head = H('div', { class: 'row', style: { justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', alignItems: 'center', margin: '0 0 12px' } },
      H('div', { class: 'row', style: { gap: '10px', alignItems: 'baseline', flexWrap: 'wrap' } },
        H('a', { class: 'btn sm ghost', href: '#/figures' }, '← All figures'),
        H('b', { style: { fontSize: '18px', color: f.k === 'T' ? 'var(--amber)' : 'var(--accent)' } }, f.label),
        H('span', { class: 'muted', style: { fontSize: '13px' } }, `Chapter ${f.ch} · book p. ${f.p - 1}`)),
      H('span', { class: 'row', style: { gap: '6px', flexWrap: 'wrap' } },
        prev ? H('button', { class: 'btn sm', title: 'Previous ([)', onclick: () => go(prev) }, '‹ ' + prev.label.replace('Figure', 'Fig.')) : null,
        next ? H('button', { class: 'btn sm', title: 'Next (])', onclick: () => go(next) }, next.label.replace('Figure', 'Fig.') + ' ›') : null,
        H('button', { class: 'btn sm' + (fullPage ? ' primary' : ''), onclick: () => { sessionStorage.setItem('oc.figPage', fullPage ? '0' : '1'); route(); } }, fullPage ? 'Just the figure' : 'Show on the page'),
        H('a', { class: 'btn sm ghost', href: `#/read/${f.ch}/${loc.key === OCPdf.chKey(f.ch) ? loc.page : 1}` }, 'Read chapter here')));
    const keys = e => {
      if ((e.key === '[' || (!fullPage && e.key === 'ArrowLeft')) && prev) go(prev);
      else if ((e.key === ']' || (!fullPage && e.key === 'ArrowRight')) && next) go(next);
      else return false;
      return true;
    };

    if (fullPage) {
      // the whole page, with the caption highlighted
      const v = pageViewer(main, loc.key, loc.pages, { title: f.label, marks: { [loc.page]: [[f.x || 0, f.y]] }, keepTop: true });
      main.append(H('div', { class: 'narrow', style: { maxWidth: 'none' } }, head, v.bar, v.pagesBox));
      setTimeout(() => v.goto(loc.page), 0);
      const pk = keyHandler; keyHandler = e => { if (!keys(e)) pk && pk(e); };
      return;
    }

    // just the figure: crop to the figure + its caption, trim blank edges, fit it on screen
    const stage = H('div', { class: 'card', style: { padding: '14px', background: '#fff', display: 'flex', justifyContent: 'center', overflow: 'auto' } }, H('div', { class: 'empty' }, 'Loading…'));
    const capBox = null;   // the printed caption is part of the crop
    main.append(H('div', { class: 'narrow', style: { maxWidth: 'none' } }, head, stage, capBox));
    let zoomF = 1;
    async function draw() {
      try {
        const b = f.box || [60, f.y - 200, 680, f.y + 60];
        const availW = Math.max(280, stage.clientWidth - 28);
        const availH = Math.max(260, window.innerHeight - stage.getBoundingClientRect().top - 40 - (capBox ? 50 : 0));
        // render generously, then trim and scale to fit
        const src = await OCPdf.renderCrop(loc.key, [loc.page, b[0], b[1], b[2], b[3]], Math.min(2400, availW * 3) / Math.min(window.devicePixelRatio || 1, 2.5));
        // white out stray body-text lines that sit inside the box (e.g. beside a long caption)
        const k = src.width / (b[2] - b[0]), sctx = src.getContext('2d');
        sctx.fillStyle = '#fff';
        for (const m of f.masks) sctx.fillRect((m[0] - b[0]) * k, (m[1] - b[1]) * k, (m[2] - m[0]) * k, (m[3] - m[1]) * k);
        const t = trimCanvas(src);
        const fit = Math.min(availW / t.width, availH / t.height) * zoomF;
        const out = H('canvas'); out.width = t.width; out.height = t.height;
        out.getContext('2d').drawImage(src, t.x, t.y, t.width, t.height, 0, 0, t.width, t.height);
        out.style.width = (t.width * fit) + 'px'; out.style.maxWidth = 'none'; out.style.filter = 'var(--page-filter)';
        src.width = src.height = 0;
        stage.innerHTML = ''; stage.append(out);
      } catch (e) { stage.innerHTML = ''; stage.append(H('div', { class: 'empty' }, 'Could not show this figure: ' + e.message)); }
    }
    draw();
    let rt = 0; const onResize = () => { clearTimeout(rt); rt = setTimeout(draw, 200); };
    window.addEventListener('resize', onResize);
    cleanup = () => window.removeEventListener('resize', onResize);
    keyHandler = e => {
      if (keys(e)) return;
      if (e.key === '+' || e.key === '=') { zoomF *= 1.2; draw(); } else if (e.key === '-') { zoomF /= 1.2; draw(); }
    };
    // swipe between figures
    let sx = null, sy = 0;
    stage.addEventListener('touchstart', e => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } else sx = null; }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (sx === null || (window.visualViewport && window.visualViewport.scale > 1.05)) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { const x = dx < 0 ? next : prev; if (x) go(x); }
    }, { passive: true });
  }

  // bounding box of the non-white pixels of a canvas, with a small margin
  function trimCanvas(cv) {
    const w = cv.width, h = cv.height;
    const d = cv.getContext('2d').getImageData(0, 0, w, h).data;
    const ink = i => d[i] < 235 || d[i + 1] < 235 || d[i + 2] < 235;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y += 1) {
      const row = y * w * 4;
      for (let x = 0; x < w; x += 2) if (ink(row + x * 4)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; }
    }
    if (x1 < 0) return { x: 0, y: 0, width: w, height: h };
    const m = Math.round(Math.min(w, h) * 0.02) + 6;
    x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(w - 1, x1 + m); y1 = Math.min(h - 1, y1 + m);
    return { x: x0, y: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
  }

  // ------------------------------------------------------------------ PROGRESS
  function viewProgress(main) {
    const s = St.S.settings;
    const logs = Object.values(St.S.log);
    const totXP = logs.reduce((a, b) => a + b.xp, 0), totN = logs.reduce((a, b) => a + b.n, 0), totOk = logs.reduce((a, b) => a + b.ok, 0);
    const seenP = problems.filter(p => St.seen(p.id)).length, mP = problems.filter(p => St.mastered(p.id)).length;
    const wrap = H('div', { class: 'wrap' },
      H('div', { class: 'eyebrow' }, 'Progress'), H('h1', { class: 'mt8' }, 'How it’s going'),
      H('div', { class: 'grid g4 mt24' },
        H('div', { class: 'card stat' }, H('b', {}, totXP), H('small', {}, 'total XP')),
        H('div', { class: 'card stat' }, H('b', {}, St.streak()), H('small', {}, 'day streak')),
        H('div', { class: 'card stat' }, H('b', {}, `${seenP}`), H('small', {}, `of ${problems.length} problems attempted`)),
        H('div', { class: 'card stat' }, H('b', {}, totN ? Math.round(totOk / totN * 100) + '%' : '—'), H('small', {}, 'overall accuracy')),
      ),
      H('div', { class: 'card mt16' }, H('div', { class: 'row between' }, H('h3', {}, 'Activity'), H('span', { class: 'muted', style: { fontSize: '12.5px' } }, 'last 18 weeks')), H('div', { class: 'mt16', style: { overflowX: 'auto' } }, heatmap(18))),
    );
    const tbl = H('div', { class: 'card mt16' }, H('h3', {}, 'By chapter'));
    const grid = H('div', { style: { display: 'grid', gridTemplateColumns: '1fr 110px 110px 120px', gap: '8px 16px', alignItems: 'center', fontSize: '13.5px', marginTop: '12px' } },
      H('b', { class: 'muted' }, 'Chapter'), H('b', { class: 'muted' }, 'Problems'), H('b', { class: 'muted' }, 'Concepts'), H('b', { class: 'muted' }, 'Mastery'));
    for (const c of CH) {
      const st = chStats(c.ch);
      const qs = byCh(mcqs, c.ch).concat(byCh(cards, c.ch), byCh(rxs, c.ch));
      const qm = qs.filter(x => St.mastered(x.id)).length;
      grid.append(H('a', { href: '#/practice/' + c.ch, style: { color: 'inherit', textDecoration: 'none' } }, H('span', { class: 'muted' }, c.ch + '  '), c.title),
        H('span', {}, `${st.pm}/${st.pTotal}`), H('span', {}, `${qm}/${qs.length}`),
        H('div', { class: 'bar', html: `<i class="m" style="width:${st.total ? st.m / st.total * 100 : 0}%"></i><i class="s" style="width:${st.total ? st.s / st.total * 100 : 0}%"></i>` }));
    }
    tbl.append(grid);
    wrap.append(tbl);
    const fileIn = H('input', { type: 'file', accept: '.json,application/json', style: { display: 'none' }, onchange: e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { St.importJSON(t); toast('Progress restored'); route(); } catch (err) { alert('Could not import: ' + err.message); } }); } });
    wrap.append(H('div', { class: 'card mt16' },
      H('h3', {}, 'Settings'),
      H('div', { class: 'filters mt16' },
        H('label', { class: 'toggle' }, 'Daily XP goal ', H('input', { type: 'number', min: 20, max: 1000, step: 10, value: s.goal, style: { width: '90px' }, onchange: e => { s.goal = Math.max(20, +e.target.value || 150); St.save(); } })),
        H('label', { class: 'toggle' }, 'New problems per session ', H('input', { type: 'number', min: 1, max: 40, value: s.newPerDay, style: { width: '80px' }, onchange: e => { s.newPerDay = Math.max(1, Math.min(40, +e.target.value || 10)); St.save(); } })),
      ),
      H('p', { class: 'muted mt16', style: { fontSize: '13.5px' } }, 'Progress is saved in this browser on this computer. Export a backup now and then, or to move to another device.'),
      H('div', { class: 'row' },
        H('button', { class: 'btn', onclick: () => { const blob = new Blob([St.exportJSON()], { type: 'application/json' }); const a = H('a', { href: URL.createObjectURL(blob), download: `ochem-progress-${St.today()}.json` }); document.body.append(a); a.click(); a.remove(); } }, 'Export progress'),
        H('button', { class: 'btn', onclick: () => fileIn.click() }, 'Import progress'), fileIn,
        H('button', { class: 'btn ghost', style: { color: 'var(--red)' }, onclick: () => { if (confirm('Erase all progress? This cannot be undone.')) { St.reset(); route(); } } }, 'Reset everything'),
      ),
      H('p', { class: 'muted mt16', style: { fontSize: '12.5px' } }, 'Shortcuts: Space/Enter reveal or continue · 1–3 grade yourself · 1–4 pick an option · D sketch pad · S star · +/− zoom in the reader.'),
    ));
    main.append(wrap);
  }

  // ------------------------------------------------------------------ QUICK REFERENCE DRAWER
  // Opens over whatever you are doing (a game, a question, the reader) and closes back to it untouched.
  // Pages of the APP part: I pKa 1–2 · II kinetics 3–7 · III synthesis methods 8–10 · IV C–C bonds 11 · V spectroscopy 12–17 · VI physical properties 18–20
  const QREF = [
    { id: 'pt', t: 'Periodic table', key: 'PT', from: 1, to: 1 },
    { id: 'fg', t: 'Functional groups', key: 'FG', from: 1, to: 2 },
    { id: 'pka', t: 'pKa values', key: 'APP', from: 1, to: 2 },
    { id: 'reag', t: 'Reagents', reagents: true },
    { id: 'spec', t: 'Spectroscopy tables', key: 'APP', from: 12, to: 17 },
    { id: 'syn', t: 'Synthesis methods', key: 'APP', from: 8, to: 10 },
    { id: 'cc', t: 'C–C bond formation', key: 'APP', from: 11, to: 11 },
    { id: 'phys', t: 'Physical properties', key: 'APP', from: 18, to: 20 },
    { id: 'kin', t: 'Kinetics', key: 'APP', from: 3, to: 7 },
    { id: 'mm', t: 'Molecular models', key: 'MM', from: 1, to: 1 },
  ];
  let qref = null;
  function qrefState() { try { return Object.assign({ tab: 'pt', z: 1 }, JSON.parse(sessionStorage.getItem('oc.qref') || '{}')); } catch (e) { return { tab: 'pt', z: 1 }; } }
  function toggleQuickRef(tabId) {
    if (qref && !tabId) return qref.close();
    if (qref) return qref.show(tabId);
    const S = qrefState(); if (tabId) S.tab = tabId;
    const saveS = () => { try { sessionStorage.setItem('oc.qref', JSON.stringify(S)); } catch (e) { } };
    const body = H('div', { class: 'qr-body' });
    const tabs = H('div', { class: 'qr-tabs' });
    const zoom = f => { S.z = Math.max(0.6, Math.min(4, S.z * f)); saveS(); layout(); };
    const openFull = H('a', { class: 'btn sm ghost', title: 'Open this in the full reader (leaves the current screen)' }, 'Open in reader ↗');
    const panel = H('div', { class: 'qr-panel', role: 'dialog', 'aria-label': 'Quick reference' },
      H('div', { class: 'qr-head' },
        H('b', { class: 'grow' }, '📚 Quick reference'),
        H('button', { class: 'btn sm', title: 'Smaller', onclick: () => zoom(1 / 1.2) }, '−'),
        H('button', { class: 'btn sm', title: 'Bigger', onclick: () => zoom(1.2) }, '+'),
        openFull,
        H('button', { class: 'btn sm', title: 'Close (Esc)', onclick: () => close() }, '✕')),
      tabs, body);
    const shade = H('div', { class: 'qr-shade', onclick: () => close() });
    document.body.append(shade, panel);
    requestAnimationFrame(() => { panel.classList.add('on'); shade.classList.add('on'); });
    // keys go to the drawer, not to the game/question underneath (Esc closes)
    const keys = e => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (!(e.target.matches && e.target.matches('input, textarea'))) e.stopPropagation();
    };
    window.addEventListener('keydown', keys, true);
    let io = null, pages = [], unpinch = () => { };
    function show(id) {
      S.tab = id; saveS();
      tabs.innerHTML = '';
      for (const r of QREF) tabs.append(H('button', { class: 'chip' + (r.id === id ? ' on' : ''), onclick: () => show(r.id) }, r.t));
      const r = QREF.find(x => x.id === id) || QREF[0];
      if (io) io.disconnect(); body.innerHTML = ''; body.scrollTop = 0; pages = [];
      openFull.href = r.key ? `#/ref/${r.key}/${r.from}` : '#/game/forge';
      openFull.onclick = () => close();
      if (r.reagents) return showReagents();
      io = new IntersectionObserver(es => { for (const en of es) if (en.isIntersecting) draw(en.target); }, { root: body, rootMargin: '600px 0px' });
      for (let p = r.from; p <= r.to; p++) {
        const box = H('div', { class: 'qr-page' }, H('canvas'));
        box._key = r.key; box._p = p;
        pages.push(box); body.append(box); io.observe(box);
      }
      layout();
    }
    function layout() {
      const w = Math.round((body.clientWidth - 40) * S.z);   // room for a desktop scrollbar
      // height = width × (page height / width), so pages keep their real proportions
      for (const b of pages) { b.style.width = w + 'px'; b.style.height = Math.round(w * (b._ratio || 783.36 / 693.36)) + 'px'; if (b._w && b._w !== w) { b._w = 0; draw(b); } }
    }
    async function draw(b) {
      const w = parseFloat(b.style.width); if (!w || b._w === w || b._busy) return;
      b._busy = true;
      try {
        const cv = H('canvas');
        const sz = await OCPdf.renderPage(b._key, b._p, w, cv);
        if (!b.isConnected) return;
        if (cv.width && cv.height) { b._ratio = cv.height / cv.width; b.style.height = Math.round(w * b._ratio) + 'px'; }   // proportions of the page as actually drawn (handles landscape pages)
        b.querySelector('canvas').replaceWith(cv); b._w = w;
      } catch (e) { b.innerHTML = '<div class="empty">Open the book once in “Read” so this page is available offline.</div>'; }
      finally { b._busy = false; if (b.isConnected && parseFloat(b.style.width) !== b._w && b._w) draw(b); }
    }
    function showReagents() {
      const R = window.OCQ_REAGENTS || {};
      const q = H('input', { class: 'qr-search', placeholder: 'Search reagents or what they do…', type: 'search' });
      const list = H('div', { class: 'qr-reag' });
      const fill = () => {
        const s = q.value.trim().toLowerCase(); list.innerHTML = '';
        for (const [k, [name, what]] of Object.entries(R)) {
          if (s && !(name + ' ' + what + ' ' + k).toLowerCase().includes(s)) continue;
          list.append(H('div', { class: 'qr-r' }, H('b', { html: fmt(name) }), H('div', { class: 'muted', html: fmt(what) })));
        }
        if (!list.children.length) list.append(H('div', { class: 'empty' }, 'No reagent matches.'));
      };
      q.oninput = fill; body.append(q, list); fill();
    }
    if (window.StudyPinch) unpinch = StudyPinch.attach(body, { pageSel: '.qr-page', min: 0.6, max: 4, getZoom: () => S.z, zoomBy: f => { S.z = Math.max(0.6, Math.min(4, S.z * f)); saveS(); layout(); } });
    const onResize = () => layout(); window.addEventListener('resize', onResize);
    function close() {
      window.removeEventListener('keydown', keys, true); window.removeEventListener('resize', onResize);
      if (io) io.disconnect(); unpinch();
      panel.classList.remove('on'); shade.classList.remove('on');
      setTimeout(() => { panel.remove(); shade.remove(); }, 250);
      qref = null; qrefBtn && qrefBtn.classList.remove('on');
    }
    qref = { close, show };
    qrefBtn && qrefBtn.classList.add('on');
    show(S.tab);
  }
  let qrefBtn = null;
  function addQuickRefButton() {
    qrefBtn = H('button', { class: 'qr-fab', title: 'Quick reference: periodic table, functional groups, pKa, spectroscopy, reagents… (\\)', onclick: () => toggleQuickRef() }, '📚 Reference');
    document.body.append(qrefBtn);
    // "\" opens/closes it from anywhere
    window.addEventListener('keydown', e => { if (e.key === '\\' && !(e.target.matches && e.target.matches('input, textarea, [contenteditable]'))) { e.preventDefault(); e.stopPropagation(); toggleQuickRef(); } }, true);
  }

  // ------------------------------------------------------------------ boot
  addQuickRefButton();
  applyTheme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  renderShell();
  route();
  window.__OC = { problems, mcqs, rxs, cards, items, start: startSession };
})();
