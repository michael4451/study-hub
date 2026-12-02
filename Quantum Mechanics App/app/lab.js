/* Quantum Lab – nine hands-on labs. Units: hbar = m = 1 unless a round says otherwise. No timers.
   A round = { q, build(stage), check() → { ok, why, soft }, win?(stage) }. */
(function () {
  'use strict';
  let api;
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const PI = Math.PI;
  function H(tag, at, ...kids) { const e = document.createElement(tag); for (const k in at || {}) { if (k === 'html') e.innerHTML = at[k]; else if (k.startsWith('on')) e[k] = at[k]; else e.setAttribute(k, at[k]); } for (const c of kids.flat()) if (c != null) e.append(c); return e; }
  const btn = (t, cls, fn) => H('button', { class: 'btn ' + cls, type: 'button', html: t, onclick: fn });
  function slider(label, min, max, step, value, unit, cb) {
    const dec = step < 0.01 ? 3 : step < 0.1 ? 2 : step < 1 ? 1 : 0, out = H('b', { class: 'mono' });
    const inp = H('input', { type: 'range', min, max, step, value, class: 'ql-range', 'aria-label': label.replace(/<[^>]+>/g, '') });
    const show = () => { out.textContent = (+inp.value).toFixed(dec) + (unit || ''); };
    const move = d => { inp.value = +inp.value + d * step; inp.oninput(); };
    inp.oninput = () => { show(); cb(+inp.value); }; show();
    return { el: H('div', { class: 'ql-slider' }, H('span', { html: label }), out, H('div', { class: 'ql-track' }, btn('−', 'sm', () => move(-1)), inp, btn('+', 'sm', () => move(1)))), get: () => +inp.value };
  }
  const NS = 'http://www.w3.org/2000/svg';
  const S = (tag, at, p, txt) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; if (p) p.appendChild(e); return e; };
  function graph(x0, x1, y0, y1, xl, h = 270) {
    const W = 560, B = 30, X = x => 12 + (x - x0) / (x1 - x0) * (W - 24), Y = y => h - B - (y - y0) / (y1 - y0) * (h - B - 10);
    const svg = S('svg', { viewBox: `0 0 ${W} ${h}`, class: 'ql-graph' });
    S('line', { x1: X(x0), x2: X(x1), y1: Y(Math.max(y0, 0)), y2: Y(Math.max(y0, 0)), class: 'ql-axis' }, svg);
    for (let i = 0; i <= 4; i++) S('text', { x: X(x0 + (x1 - x0) * i / 4), y: h - 12, 'text-anchor': i === 0 ? 'start' : i === 4 ? 'end' : 'middle', class: 'ql-ax' }, svg, +(x0 + (x1 - x0) * i / 4).toFixed(2));
    S('text', { x: W / 2, y: h - 1, 'text-anchor': 'middle', class: 'ql-ax' }, svg, xl);
    const clip = y => Math.max(y0, Math.min(y1, y));
    return {
      svg, X, Y,
      curve(cls) { const p = S('path', { class: 'ql-curve ' + cls }, svg); return (fn, n = 240) => { let d = ''; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(clip(fn(x))).toFixed(1); } p.setAttribute('d', d); }; },
      vline(cls) { const l = S('line', { y1: Y(y0), y2: Y(y1), class: cls || 'ql-mark' }, svg); return x => { l.setAttribute('x1', X(x)); l.setAttribute('x2', X(x)); }; },
    };
  }

  /* ===================== 1. Normalise it (ch 1) ===================== */
  const SHAPES = [
    ['a flat box', (x, w) => x > 0 && x < w ? 1 : 0, w => 1 / Math.sqrt(w), 'A flat box of height A² and width w has area A²w = 1.', () => 0.5],
    ['half a sine wave', (x, w) => x > 0 && x < w ? Math.sin(PI * x / w) : 0, w => Math.sqrt(2 / w), 'The average of sin² is ½, so A²·w/2 = 1 and A = √(2/w).', () => 0.5],
    ['a straight ramp', (x, w) => x > 0 && x < w ? x / w : 0, w => Math.sqrt(3 / w), 'The area under (x/w)² is w/3, so A²·w/3 = 1 and A = √(3/w). The average position is ¾w, pulled toward the tall side.', () => 0.75],
  ];
  function normRound(sh) {
    const w = rnd([1, 2, 3, 4]), [name, f, A, why, mid] = sh; let sA, sX;
    return {
      q: `ψ is <b>${name}</b> of height A on 0 &lt; x &lt; ${w}. Set <b>A</b> so the total probability is exactly 1. Then move the line to the <b>average position ⟨x⟩</b>.`,
      build(st) { const g = graph(-0.5, 4.5, 0, 3.2, 'x', 240), p = g.curve('ref'), c = g.curve('mine'), v = g.vline(); st.append(g.svg, H('small', { class: 'muted' }, 'Thick line: ψ.  Dashed line: |ψ|².'));
        const draw = () => { c(x => sA.get() * f(x, w)); p(x => (sA.get() * f(x, w)) ** 2); v(sX.get()); };
        sA = slider('A', 0.2, 2, 0.02, 0.4, '', draw); sX = slider('⟨x⟩', 0, 4, 0.05, 0.2, '', draw); draw(); st.append(sA.el, sX.el); },
      check() { const area = (sA.get() / A(w)) ** 2;
        if (Math.abs(area - 1) > 0.06) return { ok: false, why: `Right now the total probability is ${area.toFixed(2)}. It must be 1, because the particle has to be somewhere. Make the wave ${area > 1 ? 'shorter' : 'taller'}.` };
        if (Math.abs(sX.get() - mid() * w) > 0.06 * w + 0.03) return { ok: false, why: 'A is right. Now think of |ψ|² as a cut-out shape: ⟨x⟩ is the point where it would balance.' };
        return { ok: true, why }; },
    };
  }

  /* ===================== 2. Hunt the energy (ch 2) ===================== */
  const WELLS = [
    { n: 'box with hard walls', x0: 0, x1: PI, V: () => 0, emax: 5.5, show: () => 0, win: x => true, end: 'ψ must be exactly 0 at the right wall.' },
    { n: 'spring (harmonic oscillator)', x0: -5, x1: 5, V: x => x * x / 2, emax: 3.2, show: x => x * x / 12.5, win: x => Math.abs(x) < 2.6, end: 'ψ must fade to 0 on the right.' },
    { n: 'well with soft walls', x0: -4, x1: 4, V: x => Math.abs(Math.abs(x) - 1) < 1e-6 ? 5 : Math.abs(x) < 1 ? 0 : 10, emax: 9, show: x => Math.abs(x) < 1 ? 0 : 1, win: x => Math.abs(x) < 1.1, end: 'ψ must fade to 0 on the right.' },
  ];
  function shoot(W, E) {
    const N = 800, dx = (W.x1 - W.x0) / N, y = [0, 1e-4]; const k = x => 2 * (W.V(x) - E);
    for (let i = 1; i < N; i++) { const x = W.x0 + i * dx; y.push(2 * y[i] - y[i - 1] + dx * dx * k(x) * y[i]); }
    return { y, N, dx };
  }
  function levels(W) { const end = E => { const s = shoot(W, E); return s.y[s.N]; }; const out = []; let e0 = 0.05, f0 = end(e0); for (let e = 0.1; e <= W.emax; e += 0.05) { const f = end(e); if (f0 * f < 0) { let a = e0, b = e, fa = f0; for (let i = 0; i < 40; i++) { const m = (a + b) / 2, fm = end(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } out.push((a + b) / 2); } e0 = e; f0 = f; } return out; }
  function shootRound(W) {
    const L = levels(W), n = Math.floor(Math.random() * Math.min(3, L.length)), T = L[n]; let s;
    return {
      q: `A particle in a <b>${W.n}</b>. Turn the energy knob until you catch the state with <b>${n} crossing${n === 1 ? '' : 's'} of zero</b> inside the well. ${W.end}`,
      build(st) { const g = graph(W.x0, W.x1, -1.5, 1.5, 'x'); const v = g.curve('ref'), c = g.curve('mine'); v(x => W.show(x)); st.append(g.svg);
        const draw = () => { const r = shoot(W, s.get()); let m = 1e-30; r.y.forEach((y, i) => { if (W.win(W.x0 + i * r.dx)) m = Math.max(m, Math.abs(y)); }); c(x => r.y[Math.round((x - W.x0) / r.dx)] / m, 400); };
        s = slider('Energy E', 0.1, W.emax, 0.005, 0.1, '', draw); draw(); st.append(s.el, H('small', { class: 'muted' }, 'Dashed line: the potential (not to scale). Use − and + for fine steps.')); },
      check() { const E = s.get(); if (Math.abs(E - T) < 0.03) return { ok: true, why: `E = ${T.toFixed(3)}. Only a few special energies give a wave that fits. At every other energy ψ runs off and cannot be normalised. <b>That is why energy comes in steps.</b>` };
        const near = L.findIndex(e => Math.abs(e - E) < 0.03);
        if (near >= 0) return { ok: false, why: `That is a real state, but it crosses zero ${near} time${near === 1 ? '' : 's'}. You need ${n}.` };
        return { ok: false, why: E < T ? 'Too low. More energy makes the wave wiggle more.' : 'Too high. The wave wiggles too much.' }; },
    };
  }

  /* ===================== 3. Wave mixer (ch 2–3) ===================== */
  const phi = (n, x) => Math.sqrt(2) * Math.sin(n * PI * x);
  function mixRound(kind) {
    let t; do { t = kind === 2 ? [rnd([0.5, 0.7, 0.9]), rnd([-0.8, -0.5, 0.5, 0.8]), 0] : [rnd([0.4, 0.6, 0.9]), rnd([-0.8, -0.4, 0.4, 0.8]), rnd([-0.7, 0.7])]; } while (0);
    const norm = c => { const n = Math.hypot(...c) || 1; return c.map(x => x / n); }; const T = norm(t); let sl, c, info;
    const cur = () => norm(sl.map(s => s.get()));
    return {
      q: `Mix the box states ψ₁, ψ₂${kind === 2 ? '' : ', ψ₃'} until your <b>purple</b> wave sits on the <b>red</b> one.`,
      build(st) { const g = graph(0, 1, -2.8, 2.8, 'x / a'); g.curve('target')(x => T.reduce((s, k, i) => s + k * phi(i + 1, x), 0)); c = g.curve('mine'); info = H('div', { class: 'ql-info' });
        const draw = () => { const k = cur(); c(x => k.reduce((s, v, i) => s + v * phi(i + 1, x), 0)); info.innerHTML = 'Chance of measuring ' + k.slice(0, kind).map((v, i) => `E<sub>${i + 1}</sub>: <b>${(v * v * 100).toFixed(0)}%</b>`).join(' · '); };
        sl = [0, 1, 2].slice(0, kind).map(i => slider(`amount of ψ<sub>${i + 1}</sub>`, -1, 1, 0.02, i ? 0 : 0.5, '', () => draw())); draw(); st.append(g.svg, info, ...sl.map(s => s.el)); },
      check() { const k = cur(); let d = 0; for (let i = 0; i < kind; i++) d = Math.max(d, Math.abs(k[i] - T[i])); if (d < 0.07) return { ok: true, why: `Squaring each amount gives the chance of each energy: ${T.slice(0, kind).map((v, i) => `E<sub>${i + 1}</sub> ${(v * v * 100).toFixed(0)}%`).join(', ')}. Watch: in time the pieces turn at different speeds, so the probability sloshes.` };
        const i = [0, 1, 2].slice(0, kind).sort((a, b) => Math.abs(k[b] - T[b]) - Math.abs(k[a] - T[a]))[0]; return { ok: false, why: `The biggest mismatch is ψ<sub>${i + 1}</sub>: it needs to be ${T[i] > k[i] ? 'higher (more positive)' : 'lower (more negative)'}. Remember the sign matters.` }; },
      win(st) { const g = graph(0, 1, 0, 5, 'x / a', 220), f = g.curve('mine'), t0 = performance.now(); st.append(H('b', {}, '|ψ|² over time'), g.svg);
        (function go(now) { if (!g.svg.isConnected) return; const t = (now - t0) / 900; f(x => { let re = 0, im = 0; T.forEach((k, i) => { const p = k * phi(i + 1, x), w = (i + 1) ** 2 * t; re += p * Math.cos(w); im -= p * Math.sin(w); }); return re * re + im * im; }, 120); requestAnimationFrame(go); })(t0); },
    };
  }

  /* ===================== 4. Squeeze (ch 1–3) ===================== */
  function sqRound(goal) {
    let s;
    return {
      q: `A Gaussian wave packet with the least possible uncertainty (ħ = 1). Change its width until the <b>momentum spread σ<sub>p</sub> is ${goal}</b>.`,
      build(st) { const a = graph(-6, 6, 0, 2.1, 'position x', 190), b = graph(-6, 6, 0, 2.1, 'momentum p', 190), ca = a.curve('mine'), cb = b.curve('target'); const G = (x, sg) => Math.exp(-x * x / (2 * sg * sg)) / (sg * Math.sqrt(2 * PI));
        const draw = () => { const w = s.get(); ca(x => G(x, w)); cb(p => G(p, 0.5 / w)); }; s = slider('position spread σ<sub>x</sub>', 0.2, 2.5, 0.01, 1, '', draw); draw(); st.append(a.svg, b.svg, s.el); },
      check() { const p = 0.5 / s.get(); return Math.abs(p / goal - 1) < 0.05 ? { ok: true, why: `σ<sub>x</sub>σ<sub>p</sub> = ½, so σ<sub>x</sub> = 1/(2·${goal}) = ${(0.5 / goal).toFixed(3)}. Squeeze one and the other spreads. You can never make both small.` } : { ok: false, why: `σ<sub>p</sub> is ${p.toFixed(2)} now. To make it ${p > goal ? 'smaller, let the position spread out' : 'larger, squeeze the position'}. Use σ<sub>x</sub>σ<sub>p</sub> = ½.` }; },
    };
  }

  /* ===================== 5. Tunnel (ch 2) ===================== */
  function Trans(E, V, w) { // square barrier, hbar = m = 1
    if (Math.abs(E - V) < 1e-9) return 1 / (1 + V * w * w / 2);
    const k = Math.sqrt(2 * Math.abs(V - E)) * w, f = E < V ? Math.sinh(k) : Math.sin(k);
    return 1 / (1 + V * V * f * f / (4 * E * Math.abs(V - E)));
  }
  function tunRound(r) {
    let s;
    return {
      q: r.q,
      build(st) { const g = graph(-3, 5, 0, 8, 'x', 230), b = g.curve('ref'), e = g.curve('target'); e(() => r.E); const out = H('div', { class: 'ql-info' });
        const draw = () => { b(x => x > 0 && x < s.get() ? r.V : 0, 800); }; s = slider('barrier width', 0.1, 4, 0.02, r.start, '', draw); draw(); out.innerHTML = `Dashed: barrier V = ${r.V}. Red line: particle energy E = ${r.E}.`; st.append(g.svg, out, s.el); },
      check() { const T = Trans(r.E, r.V, s.get()), p = (T * 100).toFixed(1); return T >= r.lo && T <= r.hi ? { ok: true, why: `T = ${p}%. ${r.why}` } : { ok: false, why: `T = ${p}% gets through. ${r.hint}` }; },
    };
  }
  const TUN = [
    { E: 2, V: 4, start: 3, lo: 0.08, hi: 0.12, q: 'The particle does not have enough energy to go over (E = 2, V = 4). Set the width so about <b>10%</b> still get through.', why: 'Inside the barrier ψ shrinks exponentially but does not hit zero, so some comes out the other side.', hint: 'Thinner lets more through.' },
    { E: 2, V: 4, start: 0.4, lo: 0.0008, hi: 0.0013, q: 'Same barrier. Now let only about <b>0.1%</b> through. How much wider must it be?', why: 'Making it a bit over twice as wide cut it a hundredfold. This is why a scanning tunnelling microscope can feel single atoms.', hint: 'Each extra bit of width divides T by the same factor.' },
    { E: 6, V: 4, start: 0.3, lo: 0.998, hi: 1.01, q: 'Now E = 6 is <b>above</b> the barrier (V = 4), yet some still bounce back. Find a width where <b>everything</b> gets through.', why: 'A whole number of half wavelengths fits inside: √(2(E−V))·w = nπ. The two reflections cancel.', hint: 'Look for √(2(E−V))·w = π, so w = π/2.' },
  ];

  /* ===================== 6. Spin bench (ch 4) ===================== */
  const up = d => Math.cos(d * PI / 360) ** 2;
  function beam(st, frac, label) {
    const svg = S('svg', { viewBox: '0 0 560 130', class: 'ql-graph' }); st.append(svg); S('rect', { x: 180, y: 35, width: 70, height: 60, rx: 8, class: 'ql-mag' }, svg); S('text', { x: 215, y: 69, 'text-anchor': 'middle', class: 'ql-ax' }, svg, 'magnet');
    const N = 300; let n = 0, u = 0; const t = S('text', { x: 550, y: 70, 'text-anchor': 'end', class: 'ql-ax' }, svg);
    const id = setInterval(() => { if (!svg.isConnected || n >= N) return clearInterval(id); for (let i = 0; i < 6; i++) { const isUp = Math.random() < frac; n++; if (isUp) u++; S('circle', { cx: 340 + Math.random() * 90, cy: (isUp ? 26 : 100) + Math.random() * 14, r: 2.2, class: isUp ? 'ql-up' : 'ql-dn' }, svg); } t.textContent = `${label}: ${u} of ${n} = ${(100 * u / n).toFixed(0)}%`; }, 30);
  }
  function spinRound(kind) {
    let s;
    if (kind === 'angle') { const deg = rnd([60, 90, 120]), want = Math.round(up(deg) * 100);
      return { q: `Atoms enter with spin <b>up along z</b>. Tilt the magnet so <b>${want}%</b> come out “up” along the magnet.`,
        build(st) { const svg = S('svg', { viewBox: '0 0 200 170', class: 'ql-dialsvg' }), a = S('line', { x1: 100, y1: 90, class: 'ql-needle' }, svg); S('line', { x1: 100, y1: 90, x2: 100, y2: 20, class: 'ql-axis' }, svg); S('text', { x: 106, y: 22, class: 'ql-ax' }, svg, 'spin (z)');
          const draw = () => { const t = s.get() * PI / 180; a.setAttribute('x2', 100 + 65 * Math.sin(t)); a.setAttribute('y2', 90 - 65 * Math.cos(t)); }; s = slider('magnet tilt', 0, 180, 1, 20, '°', draw); draw(); st.append(svg, s.el); },
        check() { const p = up(s.get()) * 100; return Math.abs(s.get() - deg) <= 3 ? { ok: true, why: `P(up) = cos²(θ/2). At ${deg}° that is ${want}%. Note the <b>half</b> angle.` } : { ok: false, why: `That tilt gives ${p.toFixed(0)}%. Use P = cos²(θ/2).` }; }, win: st => beam(st, up(deg), 'up') }; }
    const deg1 = kind === 'one' ? rnd([60, 90, 120, 180]) : 90, f = kind === 'one' ? up(deg1) : kind === 'two' ? 0.25 : 0;
    const q = { one: `Atoms with spin <b>up along z</b> meet a magnet tilted <b>${deg1}°</b>. Predict what percent come out “up”.`, zero: 'Atoms with spin <b>up along z</b> go straight into a second <b>z</b> magnet. Predict what percent come out <b>down</b>.', two: 'Same atoms, but now an <b>x magnet</b> is put in between and only its “x up” beam is kept. Of all the atoms, what percent now come out <b>z down</b>?' }[kind];
    const why = { one: `P(up) = cos²(${deg1}°/2) = ${(f * 100).toFixed(0)}%.`, zero: 'They are already up along z, so measuring z again always gives up.', two: 'Half pass the x magnet. Measuring x <b>erased</b> the z spin, so half of those come out down: ½ × ½ = 25%. Blocking a beam made “down” atoms appear!' }[kind];
    return { q, build(st) { s = slider('your prediction', 0, 100, 1, kind === 'zero' ? 50 : 10, '%', () => { }); st.append(s.el); },
      check() { return Math.abs(s.get() - f * 100) <= 2 ? { ok: true, why } : { ok: false, why: kind === 'one' ? 'Use P = cos²(θ/2), with half the tilt angle.' : kind === 'zero' ? 'A repeated measurement gives the same answer again.' : 'Do it in two steps: what fraction passes x? Then, starting from x up, what fraction is z down?' }; },
      win: st => beam(st, f, kind === 'one' ? 'up' : 'down') };
  }

  /* ===================== 7. Hydrogen detective (ch 4) ===================== */
  function lag(k, a, x) { let p = 1, q = 1 + a - x; if (!k) return 1; for (let i = 1; i < k; i++) [p, q] = [q, ((2 * i + 1 + a - x) * q - (i + a) * p) / (i + 1)]; return q; }
  const fact = n => n < 2 ? 1 : n * fact(n - 1);
  const Pr = (n, l, r) => { const x = 2 * r / n, R2 = (2 / n) ** 3 * fact(n - l - 1) / (2 * n * fact(n + l)) * Math.exp(-x) * x ** (2 * l) * lag(n - l - 1, 2 * l + 1, x) ** 2; return r * r * R2; };
  function hRound() {
    const n = rnd([2, 3, 4]), l = Math.floor(Math.random() * n), R = 2.2 * n * n + 8; let sn, sl; let top = 0; for (let r = 0; r < R; r += 0.1) top = Math.max(top, Pr(n, l, r));
    return {
      q: 'The red curve shows how far from the nucleus the electron is likely to be. <b>Find n and ℓ</b> so your curve matches.',
      build(st) { const g = graph(0, R, 0, top * 1.35, 'distance r (Bohr radii)'); g.curve('target')(r => Pr(n, l, r)); const c = g.curve('mine'); const draw = () => { if (sl.get() < sn.get()) c(r => Pr(sn.get(), sl.get(), r)); else c(() => 0); };
        sn = slider('n (energy level)', 1, 5, 1, 1, '', draw); sl = slider('ℓ (angular momentum)', 0, 4, 1, 0, '', draw); draw(); st.append(g.svg, sn.el, sl.el); },
      check() { const a = sn.get(), b = sl.get(); if (b >= a) return { ok: false, soft: true, why: 'ℓ must be smaller than n, so that state does not exist.' }; if (a === n && b === l) return { ok: true, why: `n = ${n}, ℓ = ${l} (${n}${'spdf'[l]}). The curve has n − ℓ = ${n - l} hump${n - l > 1 ? 's' : ''}.` };
        return { ok: false, why: `Count the humps in red: the number of humps is n − ℓ = ${n - l}. Yours has ${a - b}. Then compare the size: bigger n reaches farther out.` }; },
    };
  }
  const LINES = [[3, 2, 656, 'red'], [4, 2, 486, 'blue-green'], [2, 1, 122, 'ultraviolet'], [4, 3, 1875, 'infrared']];
  function lineRound([i, f, nm, col]) {
    let a, b; const lam = () => 91.127 / (1 / b.get() ** 2 - 1 / a.get() ** 2);
    return {
      q: `Make hydrogen give off <b>${col} light at ${nm} nm</b>. Choose the level the electron starts at and the level it drops to.`,
      build(st) { const svg = S('svg', { viewBox: '0 0 560 240', class: 'ql-graph' }), Y = n => 20 + 190 / (n * n); for (let n = 1; n <= 5; n++) { S('line', { x1: 60, x2: 500, y1: Y(n), y2: Y(n), class: 'ql-axis' }, svg); S('text', { x: 505, y: Y(n) + (n === 5 ? -2 : 8), class: 'ql-ax' }, svg, 'n=' + n); } const ar = S('line', { x1: 280, x2: 280, class: 'ql-needle' }, svg), dot = S('circle', { cx: 280, r: 6, class: 'ql-up' }, svg);
        const draw = () => { ar.setAttribute('y1', Y(a.get())); ar.setAttribute('y2', Y(b.get())); dot.setAttribute('cy', Y(b.get())); }; a = slider('starts at n', 1, 5, 1, 5, '', draw); b = slider('drops to n', 1, 5, 1, 1, '', draw); draw(); st.append(svg, a.el, b.el); },
      check() { if (a.get() <= b.get()) return { ok: false, soft: true, why: 'To give off light the electron must drop to a lower level.' }; return a.get() === i && b.get() === f ? { ok: true, why: `1/λ = R(1/${f}² − 1/${i}²) gives ${nm} nm.` } : { ok: false, why: `That drop gives ${lam().toFixed(0)} nm. ${lam() < nm ? 'A smaller energy drop makes a longer wavelength.' : 'A bigger energy drop makes a shorter wavelength.'}` }; },
    };
  }

  /* ===================== 8. Nudge the levels (ch 7) ===================== */
  const sh = (n, x) => 2 * Math.sin(n * PI * x) ** 2;
  const NUD = [
    { ns: [2], q: 'Place a tiny bump in the box so that it <b>does not change E₂</b> (to first order). Keep it away from the walls.', ok: x => sh(2, x) < 0.03, why: 'ψ₂ is zero in the middle, so the particle is never there to feel the bump.', hint: 'Find a spot where |ψ₂|² is zero.' },
    { ns: [3], q: 'Now leave <b>E₃</b> unchanged.', ok: x => sh(3, x) < 0.05, why: 'ψ₃ is zero at ⅓ and ⅔ of the box.', hint: 'Find a zero of |ψ₃|² inside the box.' },
    { ns: [1, 2], q: 'Shift <b>E₁ and E₂ by the same amount</b>.', ok: x => Math.abs(sh(1, x) - sh(2, x)) < 0.12, why: 'The shift is the bump times |ψₙ|² at its spot. The two curves cross at ⅓ and ⅔.', hint: 'Find where the two curves cross.' },
    { ns: [1, 2], q: 'Raise <b>E₁ as much as possible</b>.', ok: x => sh(1, x) > 1.98, why: 'The ground state is most likely in the middle, so a bump there costs the most energy.', hint: 'Where is |ψ₁|² tallest?' },
  ];
  function nudRound(r) {
    let s;
    return {
      q: r.q,
      build(st) { const g = graph(0, 1, 0, 2.3, 'x / a', 240); r.ns.forEach((n, i) => g.curve(i ? 'target' : 'mine')(x => sh(n, x))); const v = g.vline('ql-bump'); s = slider('bump position', 0.1, 0.9, 0.005, 0.18, '', v); v(s.get()); st.append(g.svg, H('small', { class: 'muted' }, r.ns.map((n, i) => `${i ? 'Red' : 'Purple'}: |ψ${'₀₁₂₃'[n]}|²`).join('.  ')), s.el); },
      check() { const x = s.get(), d = r.ns.map(n => `E${'₀₁₂₃'[n]} shift: ${sh(n, x).toFixed(2)}`).join(', '); return r.ok(x) ? { ok: true, why: `${d} (× bump strength). ${r.why}` } : { ok: false, why: `${d}. ${r.hint}` }; },
    };
  }

  /* ===================== 9. Lowest guess wins (ch 8) ===================== */
  const VAR = [
    ['a spring, V = x²/2', b => b / 2 + 1 / (8 * b), 0.5, 'This guess has exactly the right shape, so you reach the true answer, 0.5.'],
    ['V = |x|', b => b / 2 + 1 / Math.sqrt(2 * PI * b), Math.pow(2 * PI, -1 / 3), 'The true ground energy is 0.809. Your best guess, 0.813, is just above it.'],
    ['V = x⁴', b => b / 2 + 3 / (16 * b * b), Math.pow(0.75, 1 / 3), 'The true ground energy is 0.668. Your best guess, 0.681, is just above it.'],
  ];
  function varRound([name, f, best, why]) {
    let s, pts = [];
    return {
      q: `Guess the ground state in <b>${name}</b> with the bell curve e<sup>−bx²</sup>. Tap <b>Measure</b> to see the energy of your guess. Find the <b>b with the lowest energy</b>.`,
      build(st) { const g = graph(0.1, 2, 0, 3, 'b', 250), out = H('div', { class: 'ql-info' }, 'No measurements yet.'); s = slider('b', 0.1, 2, 0.01, 1.8, '', () => { });
        st.append(g.svg, out, s.el, btn('Measure', '', () => { const E = f(s.get()); pts.push(E); S('circle', { cx: g.X(s.get()), cy: g.Y(Math.min(3, E)), r: 5, class: 'ql-up' }, g.svg); out.innerHTML = `E(${s.get().toFixed(2)}) = <b>${E.toFixed(4)}</b> · lowest so far ${Math.min(...pts).toFixed(4)}`; })); },
      check() { if (!pts.length) return { ok: false, soft: true, why: 'Measure a few values first.' }; return f(s.get()) < f(best) * 1.003 ? { ok: true, why: `Lowest at b = ${best.toFixed(2)}, E = ${f(best).toFixed(3)}. ${why} A guess can never go <b>below</b> the true ground energy.` } : { ok: false, why: `There is a lower energy at ${s.get() > best ? 'smaller' : 'larger'} b.` }; },
    };
  }

  const LABS = [
    { id: 'norm', icon: '📏', t: 'Normalise it', ch: '1', d: 'Scale a wave so the total chance is 1, then find its balance point.', r: () => SHAPES.map(normRound) },
    { id: 'shoot', icon: '🎯', t: 'Hunt the energy', ch: '2', d: 'Turn the energy knob until the wave fits the well.', r: () => WELLS.map(shootRound) },
    { id: 'mix', icon: '🎚️', t: 'Wave mixer', ch: '2–3', d: 'Blend box states to copy a wave, then watch it slosh.', r: () => [mixRound(2), mixRound(2), mixRound(3)] },
    { id: 'squeeze', icon: '🤏', t: 'Squeeze', ch: '1–3', d: 'Trade position spread for momentum spread.', r: () => shuffle([0.25, 0.4, 1, 2]).slice(0, 3).map(sqRound) },
    { id: 'tunnel', icon: '🚇', t: 'Tunnel it', ch: '2', d: 'Shape a barrier to let just enough through.', r: () => TUN.map(tunRound) },
    { id: 'spin', icon: '🧲', t: 'Spin bench', ch: '4', d: 'Aim magnets, predict, then fire the atoms.', r: () => ['one', 'angle', 'zero', 'two'].map(spinRound) },
    { id: 'hydrogen', icon: '⚛️', t: 'Hydrogen detective', ch: '4', d: 'Identify states and make exact colours of light.', r: () => [hRound(), hRound()].concat(shuffle(LINES).slice(0, 2).map(lineRound)) },
    { id: 'nudge', icon: '📍', t: 'Nudge the levels', ch: '7', d: 'Place a bump to shift some energies and spare others.', r: () => NUD.map(nudRound) },
    { id: 'guess', icon: '⛳', t: 'Lowest guess wins', ch: '8', d: 'Hunt for the best bell curve.', r: () => VAR.map(varRound) },
  ];
  const stars = n => '★'.repeat(n) + '☆'.repeat(3 - n);

  function menu(main) {
    const L = api.store.lab || {}, total = LABS.reduce((s, l) => s + (L[l.id] || 0), 0);
    const w = H('div', { class: 'wrap' }, H('h1', {}, 'Quantum Lab'), H('p', { class: 'sub' }, `Don't pick answers. Turn the knobs and make it happen. No clock; a miss costs a star and tells you why. ⭐ ${total} / ${LABS.length * 3}`));
    w.append(H('div', { class: 'ql-menu' }, LABS.map(l => H('a', { class: 'card ql-card', href: '#/lab/' + l.id }, H('span', { class: 'ql-icon' }, l.icon), H('div', {}, H('b', {}, l.t), H('p', {}, l.d), H('small', {}, `Chapter ${l.ch} · ${stars(L[l.id] || 0)}`))))));
    main.innerHTML = ''; main.append(w);
  }
  function play(main, l) {
    const R = l.r(); let i = 0, miss = 0;
    const info = H('span', { class: 'muted' }), q = H('div', { class: 'ql-q' }), stage = H('div', { class: 'card ql-stage' }), act = H('div', { class: 'row ql-act' }), msg = H('div', { class: 'ql-msg', role: 'status' });
    main.innerHTML = ''; main.append(H('div', { class: 'wrap ql' }, H('div', { class: 'row ql-top' }, H('a', { class: 'btn sm', href: '#/lab', 'aria-label': 'Leave' }, '✕'), H('h1', {}, `${l.icon} ${l.t}`), info), q, stage, act, msg));
    const say = (h, c) => { msg.className = 'ql-msg ' + (c || ''); msg.innerHTML = h; msg.style.display = h ? '' : 'none'; };
    const hud = () => { info.textContent = `${i + 1} / ${R.length}${miss ? ' · misses ' + miss : ''}`; };
    function show() {
      const r = R[i]; hud(); q.innerHTML = r.q; stage.innerHTML = ''; stage.classList.remove('locked'); say(''); r.build(stage); act.innerHTML = '';
      act.append(btn('Check', 'primary', () => {
        const c = r.check(); if (!c.ok) { if (!c.soft) { miss++; hud(); } return say((c.soft ? '' : '<b>Not yet.</b> ') + c.why, c.soft ? '' : 'bad'); }
        stage.classList.add('locked'); if (r.win) r.win(stage); say('<b>✔ Got it.</b> ' + c.why, 'good');
        act.innerHTML = ''; act.append(btn(i + 1 < R.length ? 'Next →' : 'Finish →', 'primary', () => { i++; if (i < R.length) show(); else done(); }));
      }));
    }
    function done() {
      const s = miss === 0 ? 3 : miss <= 2 ? 2 : 1, st = api.store; st.lab = st.lab || {}; st.lab[l.id] = Math.max(st.lab[l.id] || 0, s); api.save();
      q.innerHTML = ''; stage.innerHTML = ''; act.innerHTML = ''; say(''); stage.classList.remove('locked');
      const nx = LABS[(LABS.indexOf(l) + 1) % LABS.length];
      stage.append(H('div', { class: 'ql-big' }, stars(s)), H('b', {}, miss ? `Done, with ${miss} miss${miss > 1 ? 'es' : ''}.` : 'Done, no misses!'), H('div', { class: 'row' }, btn('Again', '', () => play(main, l)), H('a', { class: 'btn primary', href: '#/lab/' + nx.id }, `Next: ${nx.t} →`), H('a', { class: 'btn', href: '#/lab' }, 'All labs')));
    }
    show();
  }
  window.QMLab = { _t: { levels, WELLS, Trans, Pr, VAR, TUN, NUD, SHAPES, LINES }, view(main, id, a) { api = a; const l = LABS.find(x => x.id === id); l ? play(main, l) : menu(main); } };
})();
