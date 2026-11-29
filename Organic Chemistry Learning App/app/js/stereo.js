/* Stereo Studio – follows the book's "Interconverting Structural Representations" tutorial (after chapter 4).
   Assign R/S in Fischer projections, perspective (wedge/dash) formulas and Newman projections, and rebuild a
   structure in another representation by dragging the groups into place. Configurations are computed from
   3D geometry, so every randomly generated round is graded exactly. */
(function () {
  'use strict';
  let A, K;
  const NS = 'http://www.w3.org/2000/svg';
  const S = (tag, at, p) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (p) p.appendChild(e); return e; };
  const sub = s => String(s).replace(/(\d)/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);

  // CIP priorities of common groups (higher = higher priority)
  const PRI = { Br: 10, Cl: 9, OCH3: 8.1, OH: 8, NH2: 7, COOH: 6, CHO: 5, CH2OH: 4, CH2CH3: 3, CH3: 2, H: 1 };
  const POOL = ['Br', 'Cl', 'OH', 'NH2', 'COOH', 'CHO', 'CH2OH', 'CH2CH3', 'CH3'];

  // 3D directions (x right, y up, z toward the viewer)
  const FISCHER = { top: [0, 1, -1], bottom: [0, -1, -1], left: [-1, 0, 1], right: [1, 0, 1] };
  const PERSP = { up: [0, 1, 0], left: [-0.89, -0.45, 0], wedge: [0.7, -0.45, 0.6], dash: [0.7, 0.3, -0.6] };
  const det = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  // groups: [{name, dir, pri}] → 'R' | 'S'
  function config(groups) {
    const g = groups.slice().sort((a, b) => b.pri - a.pri);
    return det(g[0].dir, g[1].dir, g[2].dir) < 0 ? 'R' : 'S';
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };

  function randomCenter() {
    const pick = shuffle(POOL).slice(0, Math.random() < 0.85 ? 3 : 4);
    if (pick.length === 3) pick.push('H');
    return pick;   // 4 different groups
  }

  /* ---------- drawing ---------- */
  function svgBox(w = 400, h = 300) { return S('svg', { viewBox: `0 0 ${w} ${h}`, class: 'st-svg' }); }
  function label(svg, x, y, t, cls = 'st-g') { const e = S('text', { x, y, class: cls, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg); e.textContent = sub(t); return e; }
  // Fischer projection; slots: {top,bottom,left,right} → name (or null for an empty drop slot)
  function drawFischer(svg, slots, cx = 200, cy = 150, L = 62) {
    const P = { top: [cx, cy - L - 20], bottom: [cx, cy + L + 20], left: [cx - L - 42, cy], right: [cx + L + 42, cy] };
    S('line', { x1: cx, y1: cy - L, x2: cx, y2: cy + L, class: 'st-b' }, svg);
    S('line', { x1: cx - L, y1: cy, x2: cx + L, y2: cy, class: 'st-b' }, svg);
    const out = {};
    for (const k in P) out[k] = slotOrLabel(svg, P[k], slots[k], k);
    return out;
  }
  function drawPersp(svg, slots, cx = 200, cy = 150) {
    label(svg, cx, cy, 'C', 'st-c');
    const P = { up: [cx, cy - 85], left: [cx - 85, cy + 45], wedge: [cx + 82, cy + 52], dash: [cx + 82, cy - 32] };
    S('line', { x1: cx, y1: cy - 14, x2: cx, y2: cy - 66, class: 'st-b' }, svg);
    S('line', { x1: cx - 13, y1: cy + 7, x2: cx - 66, y2: cy + 35, class: 'st-b' }, svg);
    // solid wedge toward lower right
    const wx = cx + 64, wy = cy + 41; S('polygon', { points: `${cx + 12},${cy + 6} ${wx - 4},${wy - 8} ${wx + 4},${wy + 7}`, class: 'st-wedge' }, svg);
    // hashed wedge toward upper right
    const dx = cx + 64, dy = cy - 25;
    for (let i = 1; i <= 7; i++) { const t = i / 7, x = cx + 12 + (dx - cx - 12) * t, y = cy - 4 + (dy - cy + 4) * t, w = 1.5 + 7 * t; S('line', { x1: x - w * 0.35, y1: y - w * 0.9, x2: x + w * 0.35, y2: y + w * 0.9, class: 'st-hash' }, svg); }
    const out = {};
    for (const k in P) out[k] = slotOrLabel(svg, P[k], slots[k], k);
    return out;
  }
  function slotOrLabel(svg, [x, y], name, key) {
    if (name) return label(svg, x, y, name);
    const r = S('rect', { x: x - 34, y: y - 17, width: 68, height: 34, rx: 9, class: 'st-slot' }, svg);
    r._key = key; r._x = x; r._y = y; return r;
  }
  // two-centre Fischer: { top, c2: {left,right}, c3: {left,right}, bottom }
  function drawFischer2(svg, m, cx = 200) {
    const y2 = 115, y3 = 195;
    S('line', { x1: cx, y1: 55, x2: cx, y2: 255, class: 'st-b' }, svg);
    for (const y of [y2, y3]) S('line', { x1: cx - 70, y1: y, x2: cx + 70, y2: y, class: 'st-b' }, svg);
    label(svg, cx, 40, m.top); label(svg, cx, 272, m.bottom);
    label(svg, cx - 110, y2, m.c2.left); label(svg, cx + 110, y2, m.c2.right);
    label(svg, cx - 110, y3, m.c3.left); label(svg, cx + 110, y3, m.c3.right);
    label(svg, cx + 14, y2 - 14, '2', 'st-num'); label(svg, cx + 14, y3 - 14, '3', 'st-num');
  }
  // Newman projection; front/back: {deg: name}
  function drawNewman(svg, front, back, cx = 200, cy = 150) {
    S('circle', { cx, cy, r: 42, class: 'st-ring' }, svg);
    const pt = (deg, r) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
    for (const d in back) { const [x1, y1] = pt(+d, 42), [x2, y2] = pt(+d, 80); S('line', { x1, y1, x2, y2, class: 'st-b' }, svg); const [lx, ly] = pt(+d, 100); label(svg, lx, ly, back[d]); }
    for (const d in front) { const [x2, y2] = pt(+d, 80); S('line', { x1: cx, y1: cy, x2, y2, class: 'st-b front' }, svg); const [lx, ly] = pt(+d, 100); label(svg, lx, ly, front[d]); }
  }

  /* ---------- molecules with two asymmetric centres ---------- */
  // pri: priorities at each centre (the other centre is called 'C3' / 'C2')
  const TWO = [
    { name: '2,3-dibromobutane', top: 'CH3', bottom: 'CH3', sub2: ['Br', 'H'], sub3: ['Br', 'H'], p2: { Br: 4, C3: 3, CH3: 2, H: 1 }, p3: { Br: 4, C2: 3, CH3: 2, H: 1 } },
    { name: '2-bromo-3-chlorobutane', top: 'CH3', bottom: 'CH3', sub2: ['Br', 'H'], sub3: ['Cl', 'H'], p2: { Br: 4, C3: 3, CH3: 2, H: 1 }, p3: { Cl: 4, C2: 3, CH3: 2, H: 1 } },
    { name: '2,3-dihydroxybutanal', top: 'CHO', bottom: 'CH3', sub2: ['OH', 'H'], sub3: ['OH', 'H'], p2: { OH: 4, CHO: 3, C3: 2, H: 1 }, p3: { OH: 4, C2: 3, CH3: 2, H: 1 } },
    { name: '2,3-dichloropentane', top: 'CH3', bottom: 'CH2CH3', sub2: ['Cl', 'H'], sub3: ['Cl', 'H'], p2: { Cl: 4, C3: 3, CH3: 2, H: 1 }, p3: { Cl: 4, C2: 3, CH2CH3: 2, H: 1 } },
  ];
  function randomTwo() {
    const m = TWO[Math.random() * TWO.length | 0];
    const s2 = shuffle(m.sub2), s3 = shuffle(m.sub3);
    const f = { top: m.top, bottom: m.bottom, c2: { left: s2[0], right: s2[1] }, c3: { left: s3[0], right: s3[1] } };
    // C2: top=top group (away), bottom=C3 (away), left/right toward viewer
    const g2 = [{ name: m.top, dir: FISCHER.top }, { name: 'C3', dir: FISCHER.bottom }, { name: s2[0], dir: FISCHER.left }, { name: s2[1], dir: FISCHER.right }].map(g => Object.assign(g, { pri: m.p2[g.name] }));
    const g3 = [{ name: 'C2', dir: FISCHER.top }, { name: m.bottom, dir: FISCHER.bottom }, { name: s3[0], dir: FISCHER.left }, { name: s3[1], dir: FISCHER.right }].map(g => Object.assign(g, { pri: m.p3[g.name] }));
    return { m, f, ans: [config(g2), config(g3)], g2, g3 };
  }
  function randomNewman() {
    const m = TWO[Math.random() * TWO.length | 0];
    // looking down C2→C3: C2 in front. Front substituents (top group + two subs) at 90/210/330, back (bottom + two subs) at 30/150/270
    const fr = shuffle([m.top, ...m.sub2]), bk = shuffle([m.bottom, ...m.sub3]);
    const rot = [0, 120, 240][Math.random() * 3 | 0];
    const front = {}, back = {};
    const fa = [90, 210, 330].map(a => (a + rot) % 360), ba = [30, 150, 270].map(a => (a + rot) % 360);
    fa.forEach((a, i) => front[a] = fr[i]); ba.forEach((a, i) => back[a] = bk[i]);
    const v = (deg, z) => [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180), z];
    const g2 = fa.map((a, i) => ({ name: fr[i], dir: v(a, 0.35), pri: m.p2[fr[i]] })).concat([{ name: 'C3', dir: [0, 0, -1], pri: m.p2.C3 }]);
    const g3 = ba.map((a, i) => ({ name: bk[i], dir: v(a, -0.35), pri: m.p3[bk[i]] })).concat([{ name: 'C2', dir: [0, 0, 1], pri: m.p3.C2 }]);
    return { m, front, back, ans: [config(g2), config(g3)], g2, g3 };
  }

  /* ---------- levels ---------- */
  const LEVELS = [
    { id: 'st-fis', title: 'R/S in Fischer projections', icon: '✚', type: 'rsF', n: 6, intro: 'Rank the four groups (1 = highest atomic number). In a Fischer projection, <b>horizontal bonds point toward you</b>, vertical bonds point away. If the lowest-priority group is on a <b>vertical</b> bond, read 1→2→3 directly; if it is <b>horizontal</b>, reverse your answer.' },
    { id: 'st-per', title: 'R/S in perspective formulas', icon: '◭', type: 'rsP', n: 6, intro: 'Solid wedge = toward you; hashed wedge = away; plain lines = in the plane. If the lowest-priority group is on the hashed wedge, read 1→2→3 directly; if it points toward you, reverse.' },
    { id: 'st-f2p', title: 'Fischer → perspective', icon: '🔁', type: 'f2p', n: 5, intro: 'The book’s method: find the configuration of the Fischer projection, then draw the perspective formula with the <b>same</b> configuration – start by putting the lowest-priority group on the hashed wedge. Drag the groups into place.' },
    { id: 'st-p2f', title: 'Perspective → Fischer', icon: '🔄', type: 'p2f', n: 5, intro: 'Determine the configuration of the perspective formula, then build a Fischer projection with the same configuration. Drag the groups onto the cross.' },
    { id: 'st-two', title: 'Two asymmetric centres', icon: '✳️', type: 'two', n: 4, intro: 'Assign each centre on its own. For C-2 the group below it is C-3 (and the other way round) – rank it by the atoms attached to it.' },
    { id: 'st-new', title: 'Newman projections', icon: '◎', type: 'newman', n: 4, intro: 'Looking down the C2–C3 bond: C-2 is the <b>front</b> carbon (bonds meet in the centre), C-3 is the <b>back</b> carbon (bonds come from the circle). The back carbon points away from you from C-2, and C-2 points toward you from C-3.' },
  ];
  const G = () => { const g = K.G(); g.stereo = g.stereo || {}; return g; };

  function viewMenu(main) {
    const g = G(), total = LEVELS.reduce((s, l) => s + (g.stereo[l.id] || 0), 0);
    main.append(A.H('div', { class: 'wrap gq' },
      A.H('a', { class: 'btn sm ghost', href: '#/game/tutorials' }, '← Tutorials'),
      A.H('h1', { class: 'mt8' }, '🪞 Stereo Studio'),
      A.H('p', { class: 'lede' }, 'The book’s “Interconverting Structural Representations” tutorial as a game: assign R and S in Fischer, perspective and Newman projections, and rebuild a molecule in another representation with the same configuration. Rounds are generated fresh every time.'),
      window.OCBookLink ? window.OCBookLink(A, 224) : null,
      A.H('div', { class: 'muted' }, `⭐ ${total} / ${LEVELS.length * 3} stars`),
      A.H('div', { class: 'ap-grid mt16' }, LEVELS.map((l, i) => {
        const s = g.stereo[l.id] || 0;
        return A.H('a', { class: 'ap-card' + (s ? ' done' : ''), href: '#/game/stereo/' + l.id },
          A.H('div', { class: 'ap-card-i' }, l.icon),
          A.H('div', {}, A.H('div', { class: 'muted', style: { fontSize: '12px' } }, `Level ${i + 1} · ${l.n} rounds`), A.H('b', {}, l.title)),
          A.H('span', { class: 'gq-stars' }, '★'.repeat(s) + '☆'.repeat(3 - s)));
      }))));
  }

  function priList(groups) {
    return groups.slice().sort((a, b) => b.pri - a.pri).map((g, i) => `${sub(g.name === 'C2' ? 'C-2' : g.name === 'C3' ? 'C-3' : g.name)} (${i + 1})`).join(' > ');
  }
  function explain(groups, rep) {
    const low = groups.slice().sort((a, b) => a.pri - b.pri)[0];
    let where;
    if (rep === 'F') where = low.dir[2] > 0 ? 'The lowest-priority group is on a <b>horizontal</b> bond (toward you), so the direction you see is reversed.' : 'The lowest-priority group is on a <b>vertical</b> bond (away from you), so read 1→2→3 directly.';
    else if (rep === 'P') where = low.dir[2] < -0.1 ? 'The lowest-priority group is on the <b>hashed wedge</b> (away), so read 1→2→3 directly.' : low.dir[2] > 0.1 ? 'The lowest-priority group is on the <b>solid wedge</b> (toward you), so the direction you see is reversed.' : 'The lowest-priority group is in the plane – imagine turning the molecule so it points away.';
    else where = '';
    return `Priorities: ${priList(groups)}. ${where}`;
  }

  function viewLevel(main, id) {
    const idx = LEVELS.findIndex(l => l.id === id), L = LEVELS[idx];
    if (!L) { location.hash = '#/game/stereo'; return; }
    let r = 0, mistakes = 0;
    const prog = A.H('span', { class: 'gq-score' }), miss = A.H('span', { class: 'gq-score' });
    const stage = A.H('div', { class: 'st-stage' }), msg = A.H('div', { class: 'gq-msg' }), ctl = A.H('div', { class: 'st-ctl' });
    const next = A.H('button', { class: 'btn primary', style: { display: 'none' } }, 'Next →');
    main.append(A.H('div', { class: 'wrap gq gq-play ap-play' },
      A.H('div', { class: 'gq-top' }, A.H('a', { class: 'btn sm ghost', href: '#/game/stereo' }, '✕'), A.H('b', { class: 'gq-title' }, `${L.icon} ${L.title}`), prog, miss),
      stage, ctl, msg, A.H('div', { class: 'row', style: { marginTop: '10px', justifyContent: 'flex-end' } }, next)));
    const say = (h, c) => { msg.className = 'gq-msg in ' + (c || ''); msg.innerHTML = h; };
    const hud = () => { prog.textContent = `${Math.min(r + 1, L.n)} / ${L.n}`; miss.textContent = mistakes ? `✗ ${mistakes}` : ''; };
    const bad = h => { mistakes++; hud(); K.sfx('bad'); stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); say(h, 'bad'); };
    const good = h => {
      K.sfx('good'); K.addXP(6); A.St.addXP(3, true); say('<b>✔ Correct.</b> ' + h, 'good');
      next.style.display = ''; next.textContent = r + 1 < L.n ? 'Next →' : 'Finish →';
      next.onclick = () => { next.style.display = 'none'; r++; r < L.n ? round() : finish(); };
      A.setKeys(e => { if (e.key === 'Enter') next.click(); });
    };
    const rsButtons = (onPick, lab = '') => A.H('div', { class: 'st-rs' }, lab ? A.H('span', { class: 'st-rs-l' }, lab) : null,
      ['R', 'S'].map(c => A.H('button', { class: 'btn st-big', onclick: ev => onPick(c, ev.currentTarget) }, c)));

    function round() {
      hud(); stage.innerHTML = ''; ctl.innerHTML = ''; A.setKeys(null);
      say(r === 0 ? L.intro : '');
      ({ rsF, rsP, f2p, p2f, two, newman })[L.type]();
    }
    function rsF() {
      const names = randomCenter(), keys = shuffle(['top', 'bottom', 'left', 'right']), slots = {};
      const groups = names.map((n, i) => { slots[keys[i]] = n; return { name: n, dir: FISCHER[keys[i]], pri: PRI[n] }; });
      const svg = svgBox(); drawFischer(svg, slots); stage.append(svg);
      const ans = config(groups);
      ctl.append(rsButtons((c, b) => { if (c === ans) { ctl.querySelectorAll('button').forEach(x => x.disabled = true); b.classList.add('primary'); good(explain(groups, 'F') + ` → <b>${ans}</b>.`); } else bad('Not that one. ' + explain(groups, 'F')); }));
    }
    function rsP() {
      const names = randomCenter(), keys = shuffle(['up', 'left', 'wedge', 'dash']), slots = {};
      const groups = names.map((n, i) => { slots[keys[i]] = n; return { name: n, dir: PERSP[keys[i]], pri: PRI[n] }; });
      const svg = svgBox(); drawPersp(svg, slots); stage.append(svg);
      const ans = config(groups);
      ctl.append(rsButtons((c, b) => { if (c === ans) { ctl.querySelectorAll('button').forEach(x => x.disabled = true); b.classList.add('primary'); good(explain(groups, 'P') + ` → <b>${ans}</b>.`); } else bad('Not that one. ' + explain(groups, 'P')); }));
    }
    // build: show a source representation, fill the other one
    function build(fromF) {
      const names = randomCenter();
      const srcKeys = shuffle(fromF ? ['top', 'bottom', 'left', 'right'] : ['up', 'left', 'wedge', 'dash']), slots = {};
      const groups = names.map((n, i) => { slots[srcKeys[i]] = n; return { name: n, dir: (fromF ? FISCHER : PERSP)[srcKeys[i]], pri: PRI[n] }; });
      const target = config(groups);
      const left = svgBox(400, 300), right = svgBox(400, 300);
      fromF ? drawFischer(left, slots) : drawPersp(left, slots);
      const empty = fromF ? { up: null, left: null, wedge: null, dash: null } : { top: null, bottom: null, left: null, right: null };
      const drop = fromF ? drawPersp(right, empty) : drawFischer(right, empty);
      stage.append(A.H('div', { class: 'st-two' }, A.H('div', {}, A.H('div', { class: 'eyebrow' }, fromF ? 'Fischer projection' : 'Perspective formula'), left), A.H('div', { class: 'st-arrow' }, '→'), A.H('div', {}, A.H('div', { class: 'eyebrow' }, fromF ? 'Your perspective formula' : 'Your Fischer projection'), right)));
      const placed = {}; let armed = null, done = false;
      const chips = A.H('div', { class: 'st-chips' });
      const redraw = () => {
        // labels inside slots
        for (const k in drop) {
          const slot = drop[k]; if (slot._t) slot._t.remove();
          if (placed[k]) slot._t = label(right, slot._x, slot._y, placed[k], 'st-g placed');
          slot.classList.toggle('filled', !!placed[k]);
        }
        chips.querySelectorAll('.st-chip').forEach(c => c.classList.toggle('used', Object.values(placed).includes(c._n)));
      };
      const put = (k, n) => { for (const kk in placed) if (placed[kk] === n) delete placed[kk]; placed[k] = n; redraw(); K.sfx('step'); };
      for (const n of shuffle(names)) {
        const c = A.H('button', { class: 'st-chip', html: sub(n) }); c._n = n;
        c.onclick = () => { armed = n; chips.querySelectorAll('.st-chip').forEach(x => x.classList.toggle('armed', x === c)); };
        c.onpointerdown = e => {
          const sx = e.clientX, sy = e.clientY; let moved = false; (() => { try { c.setPointerCapture(e.pointerId); } catch (er) { } })();
          c.onpointermove = ev => { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) moved = true; if (moved) { c.style.transform = `translate(${ev.clientX - sx}px,${ev.clientY - sy}px)`; c.classList.add('drag'); } };
          c.onpointerup = c.onpointercancel = ev => {
            c.onpointermove = null; c.style.transform = ''; c.classList.remove('drag');
            if (!moved) return;
            const k = Object.keys(drop).find(kk => { const b = drop[kk].getBoundingClientRect(); return ev.clientX > b.left - 12 && ev.clientX < b.right + 12 && ev.clientY > b.top - 12 && ev.clientY < b.bottom + 12; });
            if (k && !done) put(k, n);
          };
        };
        chips.append(c);
      }
      for (const k in drop) drop[k].addEventListener('click', () => { if (armed && !done) { put(k, armed); armed = null; chips.querySelectorAll('.st-chip').forEach(x => x.classList.remove('armed')); } });
      const check = A.H('button', { class: 'btn primary' }, 'Check');
      check.onclick = () => {
        if (Object.keys(placed).length < 4) { say('Place all four groups first.'); return; }
        const mine = Object.entries(placed).map(([k, n]) => ({ name: n, dir: (fromF ? PERSP : FISCHER)[k], pri: PRI[n] }));
        const got = config(mine);
        if (got === target) { done = true; check.disabled = true; good(`Both are <b>${target}</b>. ${explain(groups, fromF ? 'F' : 'P')}`); }
        else bad(`Your structure is <b>${got}</b>, but the original is <b>${target}</b> – they are enantiomers. Swapping any two groups switches R ↔ S.`);
      };
      ctl.append(A.H('div', { class: 'muted', style: { fontSize: '13px', textAlign: 'center' } }, 'Drag each group onto a position (or tap a group, then a position).'), chips, A.H('div', { class: 'row', style: { justifyContent: 'center', marginTop: '8px' } }, check));
    }
    const f2p = () => build(true), p2f = () => build(false);

    function twoCentre(drawFn, data, rep) {
      const svg = svgBox(400, 290); drawFn(svg); stage.append(A.H('div', { class: 'eyebrow', style: { textAlign: 'center' } }, data.m.name), svg);
      const picked = [null, null];
      const row = (i) => rsButtons((c, b) => { picked[i] = c; b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('primary', x === b)); }, i ? 'C-3' : 'C-2');
      const check = A.H('button', { class: 'btn primary' }, 'Check');
      check.onclick = () => {
        if (!picked[0] || !picked[1]) { say('Pick R or S for both centres.'); return; }
        const ok = picked[0] === data.ans[0] && picked[1] === data.ans[1];
        const why = `C-2: ${priList(data.g2)} → <b>${data.ans[0]}</b>. C-3: ${priList(data.g3)} → <b>${data.ans[1]}</b>.` + (data.m.name === '2,3-dibromobutane' && data.ans[0] !== data.ans[1] ? ' (2R,3S) here is the <b>meso</b> compound.' : '');
        if (ok) { check.disabled = true; good(why); } else bad(`Not both right. ${picked[0] === data.ans[0] ? 'C-2 is correct; check C-3.' : picked[1] === data.ans[1] ? 'C-3 is correct; check C-2.' : 'Check both centres.'}`);
      };
      ctl.append(row(0), row(1), A.H('div', { class: 'row', style: { justifyContent: 'center', marginTop: '8px' } }, check));
    }
    function two() { const d = randomTwo(); twoCentre(svg => drawFischer2(svg, d.f), d, 'F'); }
    function newman() { const d = randomNewman(); twoCentre(svg => drawNewman(svg, d.front, d.back), d, 'N'); }

    function finish() {
      const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      const g = G(); g.stereo[L.id] = Math.max(g.stereo[L.id] || 0, stars); K.save();
      if (LEVELS.every(l => g.stereo[l.id])) K.award('stereoAll');
      K.addXP(20 * stars); K.sfx('win'); K.confetti();
      stage.innerHTML = ''; ctl.innerHTML = '';
      const nx = LEVELS[idx + 1];
      say(`<div class="gq-big">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><b>${L.title} – done!</b> ${mistakes ? mistakes + ' mistake' + (mistakes > 1 ? 's' : '') : 'No mistakes'}.`, 'good');
      msg.append(A.H('div', { class: 'row', style: { gap: '8px', marginTop: '10px', justifyContent: 'center', flexWrap: 'wrap' } },
        A.H('button', { class: 'btn', onclick: () => A.route() }, '↻ Again (new molecules)'),
        nx ? A.H('a', { class: 'btn primary', href: '#/game/stereo/' + nx.id }, `Next: ${nx.title} →`) : A.H('a', { class: 'btn primary', href: '#/game/stereo' }, 'All levels')));
    }
    round();
  }

  window.OCStereo = {
    LEVELS, config, FISCHER, PERSP,
    view(main, args, api, kit) { A = api; K = kit; if (args[0]) return viewLevel(main, args[0]); viewMenu(main); },
  };
})();
