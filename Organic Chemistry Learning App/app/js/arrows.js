/* Arrow Pusher – draw the curved arrows of real mechanisms with your finger or Apple Pencil.
   Drag from electrons (a lone pair or a bond) to where they go (an atom or a bond). Correct arrows send
   electrons flowing along them; when every arrow of a step is drawn the molecules turn into the next
   intermediate. No timer – mistakes only cost stars, and every wrong arrow tells you why. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const MECH = () => window.OCQ_MECH || [];
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = s => s.replace(/\d/g, d => SUBS[d]);
  const S = (tag, attrs, parent) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); if (parent) parent.appendChild(el); return el; };
  let A, K;   // app helpers, game kit

  /* ---------------- geometry helpers ---------------- */
  // half-size of an atom label (ellipse)
  function rx(label) { let w = 0; for (const ch of label) w += /\d/.test(ch) ? 7.5 : (ch === 'l' || ch === 'I' ? 6 : 13.5); return Math.max(9, w / 2 + 2); }
  const RY = 13;
  // distance from the centre to the label's edge in direction (dx, dy)
  function edge(label, dx, dy) { const a = rx(label), l = Math.hypot(dx, dy) || 1, c = dx / l, s = dy / l; return 1 / Math.sqrt((c / a) ** 2 + (s / RY) ** 2); }
  const normB = id => id.split('-').sort().join('-');
  const normTok = t => t.startsWith('b:') ? 'b:' + normB(t.slice(2)) : t;
  const normArrow = a => { const [s, t] = a.split('>'); return normTok(s) + '>' + normTok(t); };

  /* ---------------- scene renderer ---------------- */
  function drawScene(svg, sc) {
    const g = S('g', { class: 'ap-scene' }, svg);
    const at = {}; for (const a of sc.atoms) at[a[0]] = { id: a[0], label: a[1], x: a[2], y: a[3], lp: (a[4] && a[4].lp) || 0, ch: (a[4] && a[4].ch) || 0, dirs: [] };
    const targets = { lp: [], a: [], b: [] };
    // bonds
    for (const [p, q, order] of sc.bonds || []) {
      const A1 = at[p], B1 = at[q]; if (!A1 || !B1) continue;
      const dx = B1.x - A1.x, dy = B1.y - A1.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      A1.dirs.push(Math.atan2(dy, dx)); B1.dirs.push(Math.atan2(-dy, -dx));
      const ra = edge(A1.label, dx, dy) + 3, rb = edge(B1.label, -dx, -dy) + 3;
      const x1 = A1.x + ux * ra, y1 = A1.y + uy * ra, x2 = B1.x - ux * rb, y2 = B1.y - uy * rb;
      const offs = order === 3 ? [-5, 0, 5] : order === 2 ? [-3.6, 3.6] : [0];
      for (const o of offs) S('line', { x1: x1 - uy * o, y1: y1 + ux * o, x2: x2 - uy * o, y2: y2 + ux * o, class: 'ap-bond' }, g);
      targets.b.push({ id: normB(p + '-' + q), x: (A1.x + B1.x) / 2, y: (A1.y + B1.y) / 2, label: `${A1.label}–${B1.label}` });
    }
    // atoms, lone pairs, charges
    for (const a of Object.values(at)) {
      const t = S('text', { x: a.x, y: a.y, class: 'ap-atom', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
      t.textContent = sub(a.label);
      targets.a.push({ id: a.id, x: a.x, y: a.y, label: a.label, el: a });
      // lone pairs and charge sit around the heteroatom letter (the O of "HO", "OH2", "CH3O"…), not the label's middle
      const cw = ch => /d/.test(ch) ? 7.5 : (ch === 'l' || ch === 'I' ? 6 : 13.5);
      const m = /Cl|Br|Mg|O|N|S|F|I|B|C(?![lHd])|C$/.exec(a.label);
      let ax = a.x, arx = rx(a.label), before = false, after = false;
      if (m && a.label.length > 1) {
        let w = 0; for (const ch of a.label) w += cw(ch);
        let off = 0; for (const ch of a.label.slice(0, m.index)) off += cw(ch);
        let mw = 0; for (const ch of m[0]) mw += cw(ch);
        ax = a.x - w / 2 + off + mw / 2; arx = Math.max(9, mw / 2 + 2);
        before = m.index > 0; after = m.index + m[0].length < a.label.length;
      }
      const angDist = (u, v) => { let d = Math.abs(u - v) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; };
      const used = a.dirs.slice(); if (before) used.push(Math.PI); if (after) used.push(0);
      const cands = []; for (let k = 0; k < 8; k++) cands.push(k * Math.PI / 4 - Math.PI / 2);
      const pick = () => { let best = null, bd = -1; for (const c of cands) { const d = Math.min(...used.map(u => angDist(u, c)), 9); if (d > bd + 1e-6) { bd = d; best = c; } } used.push(best); return best; };
      const ring = (th, extra) => { const c = Math.cos(th), sn = Math.sin(th), r = 1 / Math.sqrt((c / arx) ** 2 + (sn / RY) ** 2) + extra; return [ax + c * r, a.y + sn * r]; };
      for (let i = 0; i < a.lp; i++) {
        const th = pick(), [px, py] = ring(th, 6), ox = -Math.sin(th) * 3.6, oy = Math.cos(th) * 3.6;
        S('circle', { cx: px + ox, cy: py + oy, r: 2.6, class: 'ap-lp' }, g); S('circle', { cx: px - ox, cy: py - oy, r: 2.6, class: 'ap-lp' }, g);
        targets.lp.push({ id: a.id, x: px, y: py });
      }
      if (a.ch) {
        const th = pick(), [px, py] = ring(th, 15);
        S('circle', { cx: px, cy: py, r: 7.5, class: 'ap-ch' }, g);
        const ct = S('text', { x: px, y: py + 0.5, class: 'ap-chs', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g); ct.textContent = a.ch > 0 ? '+' : '−';
      }
    }
    for (const [x, y, txt] of sc.plus || []) { const t = S('text', { x, y, class: 'ap-plus', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g); t.textContent = txt; }
    return { g, at, targets };
  }

  // curved arrow path from p to q (bulging to the left of p→q, or upwards)
  function arrowPath(p, q, bend = 0.38) {
    const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1;
    let nx = -dy / L, ny = dx / L; if (ny > 0.25 || (Math.abs(ny) <= 0.25 && nx > 0)) { nx = -nx; ny = -ny; }   // bulge up
    const k = Math.min(70, Math.max(22, L * bend));
    const cx = (p.x + q.x) / 2 + nx * k, cy = (p.y + q.y) / 2 + ny * k;
    return { d: `M${p.x.toFixed(1)} ${p.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`, cx, cy };
  }
  // where an arrow should end for a sink (stop just short of an atom label)
  function sinkPoint(sink, from, sc) {
    if (sink.kind === 'b') return { x: sink.x, y: sink.y };
    const dx = from.x - sink.x, dy = from.y - sink.y, r = edge(sink.label, dx, dy) + 5, L = Math.hypot(dx, dy) || 1;
    return { x: sink.x + dx / L * r, y: sink.y + dy / L * r };
  }

  /* ---------------- menu ---------------- */
  function G() { const g = K.G(); g.arrows = g.arrows || {}; return g; }
  function viewMenu(main) {
    const g = G(), list = MECH();
    const total = list.reduce((s, m) => s + (g.arrows[m.id] || 0), 0);
    const wrap = A.H('div', { class: 'wrap gq' },
      A.H('a', { class: 'btn sm ghost', href: '#/game' }, '← Quest'),
      A.H('h1', { class: 'mt8' }, '🏹 Arrow Pusher'),
      A.H('p', { class: 'lede' }, 'Draw the curved arrows of real mechanisms. Drag from electrons – a lone pair or a bond – to where they go. Get every arrow right and watch the molecules react. This is the skill every orgo exam tests.'),
      A.H('div', { class: 'muted' }, `⭐ ${total} / ${list.length * 3} stars`),
      A.H('div', { class: 'ap-grid mt16' }, list.map((m, i) => {
        const s = g.arrows[m.id] || 0;
        return A.H('a', { class: 'ap-card' + (s ? ' done' : ''), href: '#/game/arrows/' + m.id },
          A.H('div', { class: 'ap-card-i' }, m.icon),
          A.H('div', {}, A.H('div', { class: 'muted', style: { fontSize: '12px' } }, `Level ${i + 1} · Ch ${m.ch}`), A.H('b', { html: m.title }), A.H('div', { class: 'muted', style: { fontSize: '13px' } }, m.sub)),
          A.H('span', { class: 'gq-stars' }, '★'.repeat(s) + '☆'.repeat(3 - s)));
      })),
      A.H('div', { class: 'ap-how mt24' },
        A.H('h3', {}, 'How to play'),
        A.H('ul', {},
          A.H('li', {}, 'Put your finger (or Pencil) on a ', A.H('b', {}, 'lone pair'), ' (the two dots) or on a ', A.H('b', {}, 'bond'), ', and drag.'),
          A.H('li', {}, 'Let go on the ', A.H('b', {}, 'atom'), ' the electrons attack – or on a ', A.H('b', {}, 'bond'), ' if they become a new π bond there.'),
          A.H('li', {}, 'You can also tap the start, then tap the end.'),
          A.H('li', {}, 'Some steps need two or three arrows – draw them in any order. 💡 gives a hint; mistakes only cost stars.'))));
    main.append(wrap);
  }

  /* ---------------- play ---------------- */
  function viewPlay(main, id) {
    const list = MECH(), idx = list.findIndex(m => m.id === id), M = list[idx];
    if (!M) { location.hash = '#/game/arrows'; return; }
    const g = G();
    let step = 0, mistakes = 0, hints = 0, done = new Set(), scene = null, busy = false;
    const svg = S('svg', { viewBox: '0 0 640 320', class: 'ap-svg' });
    const defs = S('defs', {}, svg);
    const mk = S('marker', { id: 'apHead', viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    S('path', { d: 'M0 0 L10 5 L0 10 L3 5 Z', class: 'ap-head' }, mk);
    const mkG = S('marker', { id: 'apHeadGhost', viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    S('path', { d: 'M0 0 L10 5 L0 10 L3 5 Z', class: 'ap-head ghost' }, mkG);
    const stage = S('g', {}, svg), over = S('g', {}, svg);
    const live = S('path', { class: 'ap-arrow live', d: '', 'marker-end': 'url(#apHead)' }, over);
    const ring = S('circle', { class: 'ap-ring', r: 18, cx: -99, cy: -99 }, over);
    const sel = S('circle', { class: 'ap-sel', r: 16, cx: -99, cy: -99 }, over);
    const stepEl = A.H('span', { class: 'gq-score' }), missEl = A.H('span', { class: 'gq-score' });
    const msg = A.H('div', { class: 'gq-msg' });
    const nextBtn = A.H('button', { class: 'btn primary', style: { display: 'none' } }, 'Next step →');
    main.append(A.H('div', { class: 'wrap gq gq-play ap-play' },
      A.H('div', { class: 'gq-top' },
        A.H('a', { class: 'btn sm ghost', href: '#/game/arrows' }, '✕'),
        A.H('b', { class: 'gq-title', html: `${M.icon} ${M.title}` }), stepEl, missEl),
      A.H('div', { class: 'ap-stagebox' }, svg),
      msg,
      A.H('div', { class: 'row', style: { gap: '8px', marginTop: '10px', flexWrap: 'wrap' } },
        A.H('button', { class: 'btn', onclick: () => hint() }, '💡 Hint'),
        A.H('button', { class: 'btn ghost', onclick: () => showAnswer() }, 'Show the arrows'),
        A.H('span', { style: { flex: 1 } }), nextBtn)));
    const say = (html, cls) => { msg.className = 'gq-msg in ' + (cls || ''); msg.innerHTML = html; };
    const hud = () => {
      const n = M.steps.length - 1;
      stepEl.textContent = step < n ? `Step ${step + 1} / ${n}` : 'Done';
      missEl.textContent = mistakes ? `✗ ${mistakes}` : '';
    };
    function need() { return (M.steps[step].arrows || []).map(normArrow); }
    function load(i, fade) {
      step = i; done = new Set();
      const sc = M.steps[i];
      const swap = () => {
        stage.innerHTML = ''; over.querySelectorAll('.ap-arrow.done,.ap-arrow.ghost,.ap-e').forEach(x => x.remove());
        scene = drawScene(stage, sc);
        stage.style.opacity = 1; hud();
        if (i === M.steps.length - 1) return finish();
        const k = need().length;
        say(i === 0 ? `${M.intro}<div class="mt8"><b>Draw ${k} arrow${k > 1 ? 's' : ''}.</b></div>` : `<b>Step ${i + 1}: draw ${k} arrow${k > 1 ? 's' : ''}.</b>`);
      };
      if (fade) { stage.style.opacity = 0; setTimeout(swap, 280); } else swap();
    }

    /* ---- pointer handling: drag from a source to a sink (or tap, tap) ---- */
    const toSvg = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    function nearest(p, kinds) {
      let best = null, bd = 1e9;
      for (const kind of kinds) for (const t of scene.targets[kind]) {
        let d = Math.hypot(t.x - p.x, t.y - p.y);
        const lim = kind === 'a' ? rx(t.label) + 16 : kind === 'lp' ? 20 : 22;
        if (kind === 'a') d = d * 1.08;   // prefer lone pairs / bonds when overlapping
        if (d < lim && d < bd) { bd = d; best = Object.assign({ kind }, t); }
      }
      return best;
    }
    function sourceAt(p) {
      const s = nearest(p, ['lp', 'b', 'a']);
      if (!s) return null;
      if (s.kind === 'a') {
        if (s.el.lp > 0 || s.el.ch < 0) { const l = scene.targets.lp.find(t => t.id === s.id); return { kind: 'lp', id: s.id, x: l ? l.x : s.x, y: l ? l.y : s.y }; }
        return { kind: 'bad', id: s.id, label: s.label, x: s.x, y: s.y };
      }
      return s;
    }
    const tok = t => (t.kind === 'lp' ? 'lp:' : t.kind === 'a' ? 'a:' : 'b:') + t.id;
    let drag = null, picked = null;
    svg.addEventListener('pointerdown', e => {
      if (busy || !scene || step >= M.steps.length - 1) return;
      e.preventDefault();
      const p = toSvg(e);
      if (picked) {   // tap-tap: second tap chooses the sink
        const s = picked; picked = null; sel.setAttribute('cx', -99);
        const t = nearest(p, ['a', 'b']); if (t) return attempt(s, t);
        return;
      }
      const s = sourceAt(p);
      if (!s) return;
      if (s.kind === 'bad') { wrong(`<b>${sub(s.label)}</b> has no lone pair here. Arrows always start at <b>electrons</b>: a lone pair, a bond, or a negative charge.`); return; }
      drag = { s, x0: e.clientX, y0: e.clientY, moved: false };
      try { svg.setPointerCapture(e.pointerId); } catch (er) { }
    });
    svg.addEventListener('pointermove', e => {
      if (!drag) return;
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) drag.moved = true;
      if (!drag.moved) return;
      const p = toSvg(e), t = nearest(p, ['a', 'b']);
      const end = t ? sinkPoint(t, drag.s, scene) : p;
      live.setAttribute('d', arrowPath(drag.s, end).d);
      if (t) { ring.setAttribute('cx', t.x); ring.setAttribute('cy', t.y); } else ring.setAttribute('cx', -99);
    });
    const up = e => {
      if (!drag) return;
      const d = drag; drag = null; live.setAttribute('d', ''); ring.setAttribute('cx', -99);
      if (!d.moved) { picked = d.s; sel.setAttribute('cx', d.s.x); sel.setAttribute('cy', d.s.y); say('Now tap where those electrons go (an atom, or a bond for a new π bond).'); return; }
      const t = nearest(toSvg(e), ['a', 'b']);
      if (t) attempt(d.s, t);
    };
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', () => { drag = null; live.setAttribute('d', ''); ring.setAttribute('cx', -99); });

    function attempt(s, t) {
      if (s.kind === 'b' && t.kind === 'b' && s.id === t.id) return;
      const key = tok(s) + '>' + tok(t), req = need();
      if (req.includes(key) && !done.has(key)) return right(s, t, key);
      if (done.has(key)) { say('You already drew that one.'); return; }
      const sameSrc = req.find(r => r.startsWith(tok(s) + '>') && !done.has(r));
      const sameSink = req.find(r => r.endsWith('>' + tok(t)) && !done.has(r));
      let why;
      if (sameSrc) why = 'Right electrons – but they go somewhere else. Where is the <b>electrophile</b> (the δ+ or + atom, or the atom that has to take the electrons)?';
      else if (sameSink) why = 'That is the right destination, but different electrons go there. Which electrons are <b>moving</b> in this step?';
      else if (s.kind === 'b' && t.kind === 'a' && s.id.split('-').includes(t.id)) why = 'Breaking that bond toward that atom is not part of this step.';
      else why = 'Those electrons don’t move in this step.';
      wrong(why + (mistakes >= 2 ? `<div class="mt8">💡 ${M.steps[step].hint}</div>` : ''));
    }
    function wrong(html) {
      mistakes++; hud(); K.sfx('bad');
      svg.classList.remove('shake'); void svg.offsetWidth; svg.classList.add('shake');
      say(html, 'bad');
    }
    function drawArrow(s, t, cls) {
      const end = sinkPoint(t, s, scene), ap = arrowPath(s, end);
      const path = S('path', { class: 'ap-arrow ' + cls, d: ap.d, 'marker-end': cls === 'ghost' ? 'url(#apHeadGhost)' : 'url(#apHead)' }, over);
      return path;
    }
    function flow(path) {   // electrons travelling along the arrow
      const L = path.getTotalLength(), dots = [0, 0.18].map(() => S('circle', { r: 3.6, class: 'ap-e' }, over));
      const t0 = performance.now();
      const tick = now => {
        const f = (now - t0) / 650;
        dots.forEach((d, i) => { const q = Math.min(1, Math.max(0, f - i * 0.18)); const pt = path.getPointAtLength(q * L); d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); d.style.opacity = q >= 1 ? 0 : 1; });
        if (f < 1.3) requestAnimationFrame(tick); else dots.forEach(d => d.remove());
      };
      requestAnimationFrame(tick);
    }
    function findT(token) {
      const [kind, id] = [token.split(':')[0], token.slice(token.indexOf(':') + 1)];
      if (kind === 'lp') { const l = scene.targets.lp.find(x => x.id === id); const a = scene.targets.a.find(x => x.id === id); return { kind: 'lp', id, x: l ? l.x : a.x, y: l ? l.y : a.y }; }
      const arr = scene.targets[kind]; const t = arr.find(x => x.id === id); return t ? Object.assign({ kind }, t) : null;
    }
    function right(s, t, key) {
      done.add(key); over.querySelectorAll('.ap-arrow.ghost').forEach(x => x.remove()); ring.setAttribute('cx', -99);
      const path = drawArrow(s, t, 'done'); flow(path); K.sfx('step');
      const left = need().length - done.size;
      if (left) { say(`✔ Nice. ${left} more arrow${left > 1 ? 's' : ''} in this step.`, 'good'); return; }
      busy = true; K.addXP(8); A.St.addXP(4, true);
      say(`<b>✔ Step complete.</b> ${M.steps[step].why || ''}`, 'good');
      nextBtn.style.display = ''; nextBtn.textContent = step + 1 >= M.steps.length - 1 ? 'See the product →' : 'Next step →';
      nextBtn.onclick = () => { nextBtn.style.display = 'none'; busy = false; load(step + 1, true); };
      A.setKeys(e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nextBtn.click(); } });
    }
    function hint() {
      if (busy || step >= M.steps.length - 1) return;
      hints++;
      const rem = need().filter(r => !done.has(r)); if (!rem.length) return;
      const [src, snk] = rem[0].split('>'), s = findT(src), t = findT(snk);
      if (hints % 2 === 1 && s) { ring.setAttribute('cx', s.x); ring.setAttribute('cy', s.y); say(`💡 ${M.steps[step].hint}<div class="mt8 muted">The pulsing circle marks where one arrow starts.</div>`); }
      else if (s && t) { drawArrow(s, t, 'ghost'); say('💡 Trace the dashed arrow.'); }
    }
    function showAnswer() {
      if (busy || step >= M.steps.length - 1) return;
      hints += 3;
      for (const r of need()) if (!done.has(r)) { const [a, b] = r.split('>'); const s = findT(a), t = findT(b); if (s && t) right(s, t, r); }
    }
    function finish() {
      const pen = mistakes + hints;
      const stars = pen === 0 ? 3 : pen <= 2 ? 2 : 1;
      g.arrows[M.id] = Math.max(g.arrows[M.id] || 0, stars); K.save();
      K.award('arrow1'); if (stars === 3) K.award('arrowPerfect');
      if (MECH().every(m => g.arrows[m.id])) K.award('arrowAll');
      K.addXP(25 * stars); K.sfx('win'); K.confetti();
      const next = list[idx + 1];
      say(`<div class="gq-big">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><b>Mechanism complete!</b> ${mistakes ? mistakes + ' wrong arrow' + (mistakes > 1 ? 's' : '') : 'No wrong arrows'}${hints ? ' · hints used' : ''}.`, 'good');
      msg.append(A.H('div', { class: 'row', style: { gap: '8px', marginTop: '10px', justifyContent: 'center', flexWrap: 'wrap' } },
        A.H('button', { class: 'btn', onclick: () => A.route() }, '↻ Again'),
        next ? A.H('a', { class: 'btn primary', href: '#/game/arrows/' + next.id, html: `Next: ${next.title} →` }) : A.H('a', { class: 'btn primary', href: '#/game/arrows' }, 'All mechanisms'),
        A.H('a', { class: 'btn ghost', href: '#/game/arrows' }, 'Back')));
      A.setKeys(e => { if (e.key === 'Enter') location.hash = next ? '#/game/arrows/' + next.id : '#/game/arrows'; });
    }
    load(0);
  }

  window.OCArrows = {
    view(main, args, api, kit) {
      A = api; K = kit;
      if (args[0]) return viewPlay(main, args[0]);
      viewMenu(main);
    },
  };
})();
