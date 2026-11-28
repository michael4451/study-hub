/* Quantum Workbench — numerical tools */
window.QMTools = (function () {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- expression compiler (real) ---------- */
const MATH = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, exp: Math.exp, log: Math.log, ln: Math.log, log10: Math.log10,
  sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, sign: Math.sign, min: Math.min, max: Math.max, pow: Math.pow,
  sec: x => 1 / Math.cos(x), csc: x => 1 / Math.sin(x), cot: x => 1 / Math.tan(x),
  sech: x => 1 / Math.cosh(x), csch: x => 1 / Math.sinh(x), coth: x => 1 / Math.tanh(x),
  pi: Math.PI, PI: Math.PI, e: Math.E, step: x => (x > 0 ? 1 : x < 0 ? 0 : 0.5),
  erf: x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; },
  fact: n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
};
function compile(expr, vars) {
  const src = String(expr).replace(/\^/g, '**');
  // eslint-disable-next-line no-new-func
  const f = new Function('M', ...vars, 'with(M){return (' + src + ');}');
  return (...a) => f(MATH, ...a);
}

/* ---------- numerics ---------- */
const linspace = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));
function simpson(f, a, b, n = 2000) { if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
function bisect(f, a, b, tol = 1e-12) { let fa = f(a), fb = f(b); if (!isFinite(fa) || !isFinite(fb) || fa * fb > 0) return null; for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if (fa * fm <= 0) { b = m; fb = fm; } else { a = m; fa = fm; } if (b - a < tol) break; } return (a + b) / 2; }
function roots(f, a, b, n = 4000) { const out = []; let x0 = a, f0 = f(a); for (let i = 1; i <= n; i++) { const x1 = a + (b - a) * i / n, f1 = f(x1); if (isFinite(f0) && isFinite(f1) && f0 * f1 <= 0 && Math.abs(f0 - f1) < 1e3 * (Math.abs(f0) + Math.abs(f1) + 1e-9)) { const r = bisect(f, x0, x1); if (r !== null && Math.abs(f(r)) < 1e-6 * (1 + Math.abs(f0) + Math.abs(f1))) out.push(r); } x0 = x1; f0 = f1; } return out.filter((r, i) => i === 0 || Math.abs(r - out[i - 1]) > 1e-9); }
// symmetric tridiagonal eigenvalues (Sturm bisection) + inverse iteration
function sturmCount(d, e, x) { let c = 0, q = d[0] - x; if (q < 0) c++; for (let i = 1; i < d.length; i++) { q = d[i] - x - (e[i - 1] * e[i - 1]) / (q === 0 ? 1e-300 : q); if (q < 0) c++; } return c; }
function triEig(d, e, k) {
  const n = d.length; let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i++) { const r = (i > 0 ? Math.abs(e[i - 1]) : 0) + (i < n - 1 ? Math.abs(e[i]) : 0); lo = Math.min(lo, d[i] - r); hi = Math.max(hi, d[i] + r); }
  const vals = [];
  for (let j = 0; j < Math.min(k, n); j++) { let a = lo, b = hi; for (let it = 0; it < 200 && b - a > 1e-13 * Math.max(1, Math.abs(a)); it++) { const m = (a + b) / 2; if (sturmCount(d, e, m) > j) b = m; else a = m; } vals.push((a + b) / 2); }
  const vecs = vals.map(l => {
    let x = new Array(n).fill(1).map((_, i) => 1 + 0.01 * Math.sin(i));
    const shift = l + 1e-10 * Math.max(1, Math.abs(l));
    for (let it = 0; it < 3; it++) {
      // Thomas solve (T - shift) y = x
      const c = new Array(n), dd = new Array(n), y = new Array(n);
      let b0 = d[0] - shift; c[0] = (n > 1 ? e[0] : 0) / b0; dd[0] = x[0] / b0;
      for (let i = 1; i < n; i++) { const m = d[i] - shift - e[i - 1] * c[i - 1]; const mm = Math.abs(m) < 1e-300 ? 1e-300 : m; c[i] = (i < n - 1 ? e[i] : 0) / mm; dd[i] = (x[i] - e[i - 1] * dd[i - 1]) / mm; }
      y[n - 1] = dd[n - 1]; for (let i = n - 2; i >= 0; i--) y[i] = dd[i] - c[i] * y[i + 1];
      const nr = Math.hypot(...y) || 1; x = y.map(v => v / nr);
    }
    let s = 0; for (const v of x) s += v; if (s < 0) x = x.map(v => -v);
    return x;
  });
  return { vals, vecs };
}
function rk4(g, x0, x1, u0, du0, n) {
  const h = (x1 - x0) / n; const xs = [x0], us = [u0]; let x = x0, u = u0, v = du0;
  for (let i = 0; i < n; i++) {
    const k1u = v, k1v = g(x, u);
    const k2u = v + h / 2 * k1v, k2v = g(x + h / 2, u + h / 2 * k1u);
    const k3u = v + h / 2 * k2v, k3v = g(x + h / 2, u + h / 2 * k2u);
    const k4u = v + h * k3v, k4v = g(x + h, u + h * k3u);
    u += h / 6 * (k1u + 2 * k2u + 2 * k3u + k4u); v += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); x += h;
    xs.push(x); us.push(u);
    if (!isFinite(u) || Math.abs(u) > 1e12) break;
  }
  return { xs, us };
}

/* ---------- complex numbers & matrices ---------- */
const C = (re, im = 0) => ({ re, im });
const cadd = (a, b) => C(a.re + b.re, a.im + b.im), csub = (a, b) => C(a.re - b.re, a.im - b.im);
const cmul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const cabs = a => Math.hypot(a.re, a.im), conj = a => C(a.re, -a.im);
const csqrt = a => { const r = cabs(a); const re = Math.sqrt((r + a.re) / 2), im = Math.sign(a.im || 1) * Math.sqrt(Math.max(0, (r - a.re) / 2)); return C(re, a.im === 0 && a.re >= 0 ? 0 : im); };
function cparse(s) {
  let i = 0; s = String(s).replace(/\s+/g, '');
  if (!s) return C(0);
  const peek = () => s[i];
  function prim() {
    if (peek() === '(') { i++; const v = expr(); i++; return v; }
    if (peek() === '-') { i++; const v = factor(); return C(-v.re, -v.im); }
    if (peek() === '+') { i++; return factor(); }
    let m = s.slice(i).match(/^(sqrt|exp|cos|sin)\(/);
    if (m) { i += m[1].length + 1; const v = expr(); i++; const fn = m[1]; if (fn === 'sqrt') return csqrt(v); if (fn === 'exp') { const r = Math.exp(v.re); return C(r * Math.cos(v.im), r * Math.sin(v.im)); } if (fn === 'cos') return C(Math.cos(v.re) * Math.cosh(v.im), -Math.sin(v.re) * Math.sinh(v.im)); return C(Math.sin(v.re) * Math.cosh(v.im), Math.cos(v.re) * Math.sinh(v.im)); }
    m = s.slice(i).match(/^(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)/i);
    if (m) { i += m[1].length; let v = C(parseFloat(m[1])); if (peek() === 'i') { i++; v = C(0, v.re); } return v; }
    if (s.startsWith('pi', i)) { i += 2; return C(Math.PI); }
    if (peek() === 'i') { i++; return C(0, 1); }
    throw new Error('Cannot read "' + s + '"');
  }
  function factor() { let v = prim(); while (peek() === '^') { i++; const p = prim(); let r = C(1); for (let k = 0; k < Math.round(p.re); k++) r = cmul(r, v); v = r; } return v; }
  function term() { let v = factor(); for (;;) { if (peek() === '*') { i++; v = cmul(v, factor()); } else if (peek() === '/') { i++; v = cdiv(v, factor()); } else if (peek() && /[\d(ips]/.test(peek())) { v = cmul(v, factor()); } else return v; } }
  function expr() { let v = term(); while (peek() === '+' || peek() === '-') { const op = s[i++]; const t = term(); v = op === '+' ? cadd(v, t) : csub(v, t); } return v; }
  const v = expr(); if (i < s.length) throw new Error('Cannot read "' + s + '"'); return v;
}
function parseMatrix(txt) {
  const rows = txt.trim().split(/\n|;/).map(r => r.trim()).filter(Boolean).map(r => r.split(/[\s,]+/).filter(Boolean).map(cparse));
  if (!rows.length) throw new Error('Empty matrix');
  if (rows.some(r => r.length !== rows[0].length)) throw new Error('Rows have different lengths');
  return rows;
}
const mmul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => cadd(s, cmul(a, B[k][j])), C(0))));
const madj = A => A[0].map((_, j) => A.map(r => conj(r[j])));
const msub = (A, B) => A.map((r, i) => r.map((a, j) => csub(a, B[i][j])));
function mdet(A) { const n = A.length; const M = A.map(r => r.slice()); let d = C(1); for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (cabs(M[r][c]) > cabs(M[p][c])) p = r; if (cabs(M[p][c]) < 1e-14) return C(0); if (p !== c) { [M[p], M[c]] = [M[c], M[p]]; d = C(-d.re, -d.im); } d = cmul(d, M[c][c]); for (let r = c + 1; r < n; r++) { const f = cdiv(M[r][c], M[c][c]); for (let k = c; k < n; k++) M[r][k] = csub(M[r][k], cmul(f, M[c][k])); } } return d; }
function minv(A) { const n = A.length; const M = A.map((r, i) => r.concat(Array.from({ length: n }, (_, j) => C(i === j ? 1 : 0)))); for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (cabs(M[r][c]) > cabs(M[p][c])) p = r; if (cabs(M[p][c]) < 1e-14) return null; [M[p], M[c]] = [M[c], M[p]]; const pv = M[c][c]; for (let k = 0; k < 2 * n; k++) M[c][k] = cdiv(M[c][k], pv); for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c]; for (let k = 0; k < 2 * n; k++) M[r][k] = csub(M[r][k], cmul(f, M[c][k])); } } return M.map(r => r.slice(n)); }
function charPoly(A) { // Faddeev–LeVerrier: returns c[0..n], p(λ)=Σ c_k λ^k with c_n=1
  const n = A.length; const I = A.map((r, i) => r.map((_, j) => C(i === j ? 1 : 0)));
  let M = I.map(r => r.slice()); const c = new Array(n + 1); c[n] = C(1);
  for (let k = 1; k <= n; k++) {
    const AM = mmul(A, M); let tr = C(0); for (let i = 0; i < n; i++) tr = cadd(tr, AM[i][i]);
    c[n - k] = C(-tr.re / k, -tr.im / k);
    M = AM.map((r, i) => r.map((v, j) => i === j ? cadd(v, c[n - k]) : v));
  }
  return c;
}
function polyRoots(c) { // Durand–Kerner, c[0..n] with leading c[n]=1
  const n = c.length - 1; if (n < 1) return [];
  let z = Array.from({ length: n }, (_, k) => cmul(C(0.4, 0.9), C(Math.cos(k), Math.sin(k))));
  z = z.map((v, k) => { let r = C(1); for (let j = 0; j < k; j++) r = cmul(r, C(0.4, 0.9)); return cmul(r, C(1 + 0.1 * k)); });
  const ev = x => { let r = C(0); for (let k = n; k >= 0; k--) r = cadd(cmul(r, x), c[k]); return r; };
  for (let it = 0; it < 2000; it++) { let mx = 0; z = z.map((zi, i) => { let den = C(1); z.forEach((zj, j) => { if (j !== i) den = cmul(den, csub(zi, zj)); }); const fz = ev(zi); if (cabs(den) < 1e-13 || cabs(fz) < 1e-15) return zi; const d = cdiv(fz, den); mx = Math.max(mx, cabs(d)); return csub(zi, d); }); if (mx < 1e-14) break; }
  return z;
}
function nullVec(A, lam) {
  const n = A.length; const M = A.map((r, i) => r.map((v, j) => i === j ? csub(v, lam) : v));
  const piv = []; let row = 0; const scale = Math.max(1e-300, ...M.flat().map(cabs));
  for (let col = 0; col < n && row < n; col++) {
    let p = row; for (let r = row + 1; r < n; r++) if (cabs(M[r][col]) > cabs(M[p][col])) p = r;
    if (cabs(M[p][col]) < 1e-6 * scale) continue;
    [M[p], M[row]] = [M[row], M[p]]; const pv = M[row][col];
    for (let k = 0; k < n; k++) M[row][k] = cdiv(M[row][k], pv);
    for (let r = 0; r < n; r++) if (r !== row) { const f = M[r][col]; for (let k = 0; k < n; k++) M[r][k] = csub(M[r][k], cmul(f, M[row][k])); }
    piv.push(col); row++;
  }
  const free = []; for (let j = 0; j < n; j++) if (!piv.includes(j)) free.push(j);
  return free.map(fj => { const v = Array.from({ length: n }, () => C(0)); v[fj] = C(1); piv.forEach((pc, r) => { v[pc] = C(-M[r][fj].re, -M[r][fj].im); }); const nr = Math.sqrt(v.reduce((s, x) => s + x.re * x.re + x.im * x.im, 0)); return v.map(x => C(x.re / nr, x.im / nr)); });
}
function jacobiSym(S) { // real symmetric: returns {vals, vecs(columns)}
  const n = S.length; const a = S.map(r => r.slice()); const V = a.map((_, i) => a.map((_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += a[i][j] * a[i][j];
    if (off < 1e-26) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-300) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]); const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
      const c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = a[k][p], akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = a[p][k], aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
    }
  }
  return { vals: a.map((r, i) => r[i]), V };
}
function eigHermitian(A) {
  const n = A.length; const S = [];
  for (let i = 0; i < 2 * n; i++) { S.push([]); for (let j = 0; j < 2 * n; j++) { const a = A[i % n][j % n]; S[i].push(i < n ? (j < n ? a.re : -a.im) : (j < n ? a.im : a.re)); } }
  const { vals, V } = jacobiSym(S);
  const order = vals.map((v, i) => i).sort((x, y) => vals[x] - vals[y]);
  const groups = [];
  order.forEach(i => { const g = groups.find(g => Math.abs(g.v - vals[i]) < 1e-8 * (1 + Math.abs(vals[i]))); const vec = Array.from({ length: n }, (_, k) => C(V[k][i], V[k + n][i])); if (g) g.cands.push(vec); else groups.push({ v: vals[i], cands: [vec] }); });
  return groups.map(g => {
    const basis = [];
    for (const v of g.cands) { // complex Gram–Schmidt
      let w = v.slice(); for (const b of basis) { let d = C(0); b.forEach((bk, k) => d = cadd(d, cmul(conj(bk), w[k]))); w = w.map((x, k) => csub(x, cmul(d, b[k]))); }
      const nr = Math.sqrt(w.reduce((s, x) => s + x.re * x.re + x.im * x.im, 0)); if (nr > 1e-6) basis.push(w.map(x => C(x.re / nr, x.im / nr)));
    }
    // fix phase: make the largest component real & positive
    const vecs = basis.map(b => { let m = b.reduce((p, x) => (cabs(x) > cabs(p) ? x : p), C(0)); const ph = C(m.re / cabs(m), -m.im / cabs(m)); return b.map(x => cmul(x, ph)); });
    return { val: C(Math.abs(g.v) < 1e-12 ? 0 : g.v), mult: vecs.length, vecs };
  });
}
function eig(A) {
  const isH = A.every((r, i) => r.every((v, j) => cabs(csub(v, conj(A[j][i]))) < 1e-12));
  if (isH) return eigHermitian(A);
  const lams = polyRoots(charPoly(A)).map(l => C(Math.abs(l.re) < 1e-10 ? 0 : l.re, Math.abs(l.im) < 1e-9 ? 0 : l.im));
  lams.sort((a, b) => a.re - b.re || a.im - b.im);
  const uniq = []; lams.forEach(l => { const tolE = 2e-4 * (1 + Math.max(...lams.map(cabs))); const u = uniq.find(x => cabs(csub(x.l, l)) < tolE); if (u) { u.l = C((u.l.re * u.mult + l.re) / (u.mult + 1), (u.l.im * u.mult + l.im) / (u.mult + 1)); u.mult++; } else uniq.push({ l, mult: 1 }); });
  return uniq.map(u => { const sn = x => (Math.abs(x - Math.round(x)) < 1e-6 ? Math.round(x) : x); const l = C(sn(u.l.re), Math.abs(u.l.im) < 1e-6 * (1 + cabs(u.l)) ? 0 : sn(u.l.im)); return { val: l, mult: u.mult, vecs: nullVec(A, l) }; });
}
const fmtNum = x => { if (Math.abs(x) < 1e-10) return '0'; const r = Math.round(x); if (Math.abs(x - r) < 1e-9) return String(r); return (+x.toPrecision(6)).toString(); };
const fmtC = z => { const re = fmtNum(z.re), im = fmtNum(z.im); if (im === '0') return re; const ims = im === '1' ? 'i' : im === '-1' ? '-i' : im + 'i'; if (re === '0') return ims; return re + (z.im >= 0 ? '+' : '') + ims; };
const fmtM = M => '<table class="mt">' + M.map(r => '<tr>' + r.map(v => `<td>${fmtC(v)}</td>`).join('') + '</tr>').join('') + '</table>';

/* ---------- plotting ---------- */
const COLORS = ['#5b4bdb', '#e0517a', '#1f9d6b', '#d98a12', '#2f86d1', '#8e44ad', '#16a2a2'];
function plot(canvas, series, opt = {}) {
  const dpr = window.devicePixelRatio || 1; const W = canvas.clientWidth, H = canvas.clientHeight;
  canvas.width = W * dpr; canvas.height = H * dpr; const g = canvas.getContext('2d'); g.scale(dpr, dpr);
  const cs = getComputedStyle(document.documentElement);
  const ink = cs.getPropertyValue('--muted').trim() || '#666', line = cs.getPropertyValue('--line').trim() || '#ddd';
  let xmin = opt.xmin, xmax = opt.xmax, ymin = opt.ymin, ymax = opt.ymax;
  const all = series.flatMap(s => s.xs.map((x, i) => [x, s.ys[i]])).filter(p => isFinite(p[1]) && isFinite(p[0]));
  if (xmin === undefined) xmin = Math.min(...all.map(p => p[0])); if (xmax === undefined) xmax = Math.max(...all.map(p => p[0]));
  if (ymin === undefined || ymax === undefined) {
    const ys = all.map(p => p[1]).sort((a, b) => a - b);
    const lo = ys[Math.floor(ys.length * 0.01)] ?? -1, hi = ys[Math.ceil(ys.length * 0.99) - 1] ?? 1;
    const pad = (hi - lo) * 0.08 || 1; if (ymin === undefined) ymin = lo - pad; if (ymax === undefined) ymax = hi + pad;
  }
  const L = 54, R = 14, T = 14, B = 34;
  const X = x => L + (x - xmin) / (xmax - xmin) * (W - L - R), Y = y => T + (ymax - y) / (ymax - ymin) * (H - T - B);
  g.font = '12px Inter, sans-serif'; g.fillStyle = ink; g.strokeStyle = line; g.lineWidth = 1;
  const ticks = (a, b) => { const span = b - a, step = Math.pow(10, Math.floor(Math.log10(span / 5))); const m = [1, 2, 5, 10].find(k => span / (k * step) <= 7) * step; const out = []; for (let v = Math.ceil(a / m) * m; v <= b + 1e-12; v += m) out.push(+v.toPrecision(10)); return out; };
  ticks(xmin, xmax).forEach(v => { g.beginPath(); g.moveTo(X(v), T); g.lineTo(X(v), H - B); g.stroke(); g.fillText(fmtNum(v), X(v) - 10, H - B + 16); });
  ticks(ymin, ymax).forEach(v => { g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(W - R, Y(v)); g.stroke(); g.fillText(fmtNum(v), 4, Y(v) + 4); });
  g.strokeStyle = ink; g.lineWidth = 1.2;
  if (ymin < 0 && ymax > 0) { g.beginPath(); g.moveTo(L, Y(0)); g.lineTo(W - R, Y(0)); g.stroke(); }
  if (xmin < 0 && xmax > 0) { g.beginPath(); g.moveTo(X(0), T); g.lineTo(X(0), H - B); g.stroke(); }
  g.save(); g.beginPath(); g.rect(L, T, W - L - R, H - T - B); g.clip();
  series.forEach((s, k) => {
    g.strokeStyle = s.color || COLORS[k % COLORS.length]; g.fillStyle = g.strokeStyle; g.lineWidth = s.width || 2; g.setLineDash(s.dash || []);
    if (s.points) { s.xs.forEach((x, i) => { if (isFinite(s.ys[i])) { g.beginPath(); g.arc(X(x), Y(s.ys[i]), s.r || 3, 0, 7); g.fill(); } }); return; }
    g.beginPath(); let pen = false, py = null;
    s.xs.forEach((x, i) => { const y = s.ys[i]; if (!isFinite(y) || (py !== null && Math.abs(y - py) > 4 * (ymax - ymin))) { pen = false; py = isFinite(y) ? y : null; return; } if (pen) g.lineTo(X(x), Y(y)); else { g.moveTo(X(x), Y(y)); pen = true; } py = y; });
    g.stroke();
  });
  g.restore(); g.setLineDash([]);
  let ly = T + 6; series.forEach((s, k) => { if (!s.label) return; g.fillStyle = s.color || COLORS[k % COLORS.length]; g.fillRect(W - R - 150, ly, 12, 3); g.fillStyle = ink; g.fillText(s.label.slice(0, 22), W - R - 132, ly + 5); ly += 16; });
}

/* ---------- views ---------- */
const TABS = [
  ['plot', 'Plot & solve f(x)'], ['fd', 'Schrödinger solver (matrix method)'], ['shoot', 'Wag the dog (shooting)'],
  ['matrix', 'Matrix calculator'], ['sandbox', 'Code sandbox'], ['units', 'Units & constants']
];
function view(main, tab) {
  tab = TABS.some(t => t[0] === tab) ? tab : 'plot';
  main.innerHTML = `<div class="wrap"><h1>Tools & solvers</h1><p class="sub">Numerical help for the problems that need a computer, and for checking your algebra.</p>
    <div class="tool-tabs">${TABS.map(t => `<button class="chip${t[0] === tab ? ' on' : ''}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div><div id="tool"></div></div>`;
  main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => location.hash = '#/tools/' + b.dataset.t);
  ({ plot: vPlot, fd: vFD, shoot: vShoot, matrix: vMatrix, sandbox: vSandbox, units: vUnits })[tab]($('#tool'));
}
const LS = (k, d) => { try { return localStorage.getItem('qm-tool-' + k) ?? d; } catch (e) { return d; } };
const LSset = (k, v) => { try { localStorage.setItem('qm-tool-' + k, v); } catch (e) {} };

function vPlot(el) {
  el.innerHTML = `<div class="card">
    <p class="muted" style="margin-top:0">One function per line, in terms of <span class="mono">x</span>. Use <span class="mono">^</span> for powers; functions like <span class="mono">tan, sqrt, sech, exp, erf</span> work. Great for transcendental equations (finite well, double delta, Dirac comb).</p>
    <textarea id="fx" rows="3">${esc(LS('plot-f', 'tan(x)\nsqrt((8/x)^2-1)'))}</textarea>
    <div class="row" style="margin:10px 0"><label>x from</label><input id="xa" type="text" value="${esc(LS('plot-a', '0.01'))}" style="width:80px"><label>to</label><input id="xb" type="text" value="${esc(LS('plot-b', '8'))}" style="width:80px">
      <label>y range</label><input id="ya" type="text" placeholder="auto" value="${esc(LS('plot-ya', '-2'))}" style="width:70px"><input id="yb" type="text" placeholder="auto" value="${esc(LS('plot-yb', '6'))}" style="width:70px">
      <button class="btn primary" id="go">Plot</button></div>
    <canvas class="plot" id="cv"></canvas>
    <div class="row" style="margin-top:12px"><button class="btn" id="isect">Find where curve 1 = curve 2</button><button class="btn" id="zeros">Find zeros of curve 1</button><button class="btn" id="integ">Integrate curve 1 over [from, to]</button></div>
    <div class="out" id="res" style="margin-top:10px">Results appear here.</div></div>`;
  const get = () => {
    const fs = $('#fx', el).value.split('\n').map(s => s.trim()).filter(Boolean);
    LSset('plot-f', $('#fx', el).value); ['a', 'b', 'ya', 'yb'].forEach(k => LSset('plot-' + k, $('#x' + k, el) ? $('#x' + k, el).value : $('#' + k, el).value));
    const a = eval1($('#xa', el).value), b = eval1($('#xb', el).value);
    return { fns: fs.map(f => compile(f, ['x'])), labels: fs, a, b };
  };
  const eval1 = s => compile(s || '0', [])();
  const draw = () => {
    try {
      const { fns, labels, a, b } = get(); const xs = linspace(a, b, 1500);
      const ya = $('#ya', el).value.trim(), yb = $('#yb', el).value.trim();
      plot($('#cv', el), fns.map((f, i) => ({ xs, ys: xs.map(x => { try { return f(x); } catch (e) { return NaN; } }), label: labels[i] })), { xmin: a, xmax: b, ymin: ya ? eval1(ya) : undefined, ymax: yb ? eval1(yb) : undefined });
    } catch (e) { $('#res', el).textContent = 'Error: ' + e.message; }
  };
  $('#go', el).onclick = draw;
  $('#isect', el).onclick = () => { try { const { fns, a, b } = get(); if (fns.length < 2) throw new Error('Enter two curves'); const r = roots(x => fns[0](x) - fns[1](x), a, b); $('#res', el).textContent = r.length ? r.map((x, i) => `x${i + 1} = ${x.toPrecision(10)}    (curve value ${fns[0](x).toPrecision(8)})`).join('\n') : 'No crossings found in this range.'; } catch (e) { $('#res', el).textContent = 'Error: ' + e.message; } };
  $('#zeros', el).onclick = () => { try { const { fns, a, b } = get(); const r = roots(fns[0], a, b); $('#res', el).textContent = r.length ? r.map((x, i) => `x${i + 1} = ${x.toPrecision(10)}`).join('\n') : 'No zeros found in this range.'; } catch (e) { $('#res', el).textContent = 'Error: ' + e.message; } };
  $('#integ', el).onclick = () => { try { const { fns, a, b } = get(); $('#res', el).textContent = `∫ f dx from ${a} to ${b} = ${simpson(fns[0], a, b, 20000).toPrecision(10)}`; } catch (e) { $('#res', el).textContent = 'Error: ' + e.message; } };
  draw();
}

const FD_PRESETS = {
  'Infinite square well (0<x<1)': ['0', '0', '1'],
  'Harmonic oscillator  V=x²/2': ['x^2/2', '-8', '8'],
  'Finite square well (depth 10)': ['abs(x)<1 ? -10 : 0', '-6', '6'],
  'Double well': ['(x^2-4)^2/8', '-5', '5'],
  'Problem 2.62 bumpy well (a=1, V0=1/2)': ['500*0.5*sin(pi*x)', '0', '1'],
  'Problem 7.7 step well (V0=4)': ['x>0.5 ? 4 : 0', '0', '1'],
  'Hydrogen radial ℓ=0 (atomic units)': ['-1/x', '0', '60'],
  'Hydrogen radial ℓ=1': ['-1/x + 1/x^2', '0', '80'],
  'Linear (bouncing ball) V=x': ['x', '0', '12']
};
function vFD(el) {
  const pre = Object.keys(FD_PRESETS);
  el.innerHTML = `<div class="card">
    <p class="muted" style="margin-top:0">Solves $-\\tfrac12\\psi''+V(x)\\psi=E\\psi$ (units $\\hbar=m=1$) on $[a,b]$ with $\\psi=0$ at both ends, by turning it into a matrix (Problem 2.61). For other units, scale your answer: energies come out in units of $\\hbar^2/m L^2$ for your length unit $L$.</p>
    <div class="row"><label>Preset</label><select id="pre">${pre.map((p, i) => `<option value="${i}">${esc(p)}</option>`).join('')}</select></div>
    <div class="row" style="margin-top:10px"><label>V(x) =</label><input id="vx" type="text" style="flex:1;min-width:200px" class="mono"><label>a</label><input id="a" type="text" style="width:70px"><label>b</label><input id="b" type="text" style="width:70px">
      <label>N</label><input id="n" type="number" value="600" style="width:80px"><label>states</label><input id="k" type="number" value="5" style="width:60px"><button class="btn primary" id="go">Solve</button></div>
    <canvas class="plot" id="cv" style="margin-top:12px;height:420px"></canvas>
    <div class="out" id="res" style="margin-top:10px"></div></div>`;
  QM.app.math(el);
  const setPre = name => { const [v, a, b] = FD_PRESETS[name]; $('#vx', el).value = v; $('#a', el).value = a; $('#b', el).value = b; };
  $('#pre', el).onchange = () => { setPre(pre[+$('#pre', el).value]); solve(); };
  const solve = () => {
    try {
      const V = compile($('#vx', el).value, ['x']); const a = +compile($('#a', el).value, [])(), b = +compile($('#b', el).value, [])();
      const N = Math.min(4000, Math.max(20, +$('#n', el).value | 0)), K = Math.min(20, Math.max(1, +$('#k', el).value | 0));
      const h = (b - a) / (N + 1); const xs = Array.from({ length: N }, (_, j) => a + h * (j + 1));
      const vs = xs.map(x => { const v = V(x); return isFinite(v) ? v : 1e8; });
      const d = vs.map(v => 1 / (h * h) + v), e = new Array(N - 1).fill(-0.5 / (h * h));
      const { vals, vecs } = triEig(d, e, K);
      const span = (vals[vals.length - 1] - vals[0]) || 1, amp = 0.35 * span / Math.max(1, vals.length - 1) * (vals.length > 1 ? 1 : 1);
      const vmin = Math.min(...vs), top = vals[vals.length - 1] + span * 0.4 + 0.5;
      const series = [{ xs, ys: vs.map(v => Math.min(v, top + 10)), color: '#999', label: 'V(x)', width: 1.5 }];
      vecs.forEach((v, i) => { const mx = Math.max(...v.map(Math.abs)) || 1; series.push({ xs, ys: v.map(y => vals[i] + amp * y / mx), label: `n=${i + 1}  E=${vals[i].toPrecision(6)}` }); series.push({ xs: [a, b], ys: [vals[i], vals[i]], color: '#bbb', width: 1, dash: [4, 4] }); });
      plot($('#cv', el), series, { xmin: a, xmax: b, ymin: Math.max(vmin, vals[0] - span * 0.3 - 1) , ymax: top });
      $('#res', el).textContent = vals.map((E, i) => `E_${i + 1} = ${E.toPrecision(8)}`).join('\n') + `\n(grid spacing ${h.toPrecision(3)}; error ~ h² — increase N to check convergence)`;
    } catch (err) { $('#res', el).textContent = 'Error: ' + err.message; }
  };
  $('#go', el).onclick = solve; setPre(pre[0]); solve();
}

const SH_PRESETS = {
  'Oscillator even  u″=(x²−K)u  (2.55)': ['(x^2-K)*u', '0', '6', '1', '0', '0.9'],
  'Oscillator odd   u″=(x²−K)u  (2.56)': ['(x^2-K)*u', '0', '6', '0', '1', '2.9'],
  'Infinite well    u″=−K u, want u(1)=0  (2.57)': ['-K*u', '0', '1', '0', '1', '9'],
  'Hydrogen ℓ=0  u″=(−2/x+1/K²)u  [K≈n]  (4.69)': ['(-2/x + 1/K^2)*u', '1e-6', '40', '1e-6', '1', '0.9'],
  'Hydrogen ℓ=1  u″=(−2/x+2/x²+1/K²)u  (4.69)': ['(-2/x + 2/x^2 + 1/K^2)*u', '1e-4', '60', '1e-8', '2e-4', '1.9'],
  'Bouncing ball  u″=(x−K)u  (2.59)': ['(x-K)*u', '0', '10', '0', '1', '2']
};
function vShoot(el) {
  const pre = Object.keys(SH_PRESETS);
  el.innerHTML = `<div class="card">
    <p class="muted" style="margin-top:0">"Wagging the dog": integrate $u''=f(x,u;K)$ from the left and tune the parameter $K$ until the tail stops blowing up. Drag the slider and watch the tail flip sign as you cross an eigenvalue; then press <b>Auto-find</b>.</p>
    <div class="row"><label>Preset</label><select id="pre">${pre.map((p, i) => `<option value="${i}">${esc(p)}</option>`).join('')}</select></div>
    <div class="row" style="margin-top:10px"><label>u″ =</label><input id="f" type="text" class="mono" style="flex:1;min-width:200px"><label>x from</label><input id="x0" style="width:70px" type="text"><label>to</label><input id="x1" style="width:70px" type="text"><label>u(x₀)</label><input id="u0" style="width:70px" type="text"><label>u′(x₀)</label><input id="du0" style="width:70px" type="text"></div>
    <div class="row" style="margin-top:10px"><label>K</label><input id="K" type="text" style="width:120px" class="mono"><input id="Ks" type="range" min="0" max="1" step="0.0001" style="flex:1;min-width:200px"><button class="btn primary" id="auto">Auto-find nearest eigenvalue</button></div>
    <canvas class="plot" id="cv" style="margin-top:12px"></canvas><div class="out" id="res" style="margin-top:10px"></div></div>`;
  QM.app.math(el);
  let g, base = 1;
  const setPre = name => { const [f, x0, x1, u0, du0, K] = SH_PRESETS[name]; $('#f', el).value = f; $('#x0', el).value = x0; $('#x1', el).value = x1; $('#u0', el).value = u0; $('#du0', el).value = du0; $('#K', el).value = K; base = +K; $('#Ks', el).value = 0.5; };
  const run = K => { const fn = compile($('#f', el).value, ['x', 'u', 'K']); const x0 = +$('#x0', el).value, x1 = +$('#x1', el).value; return rk4((x, u) => fn(x, u, K), x0, x1, +$('#u0', el).value, +$('#du0', el).value, 4000); };
  const tail = K => { const r = run(K); return r.us[r.us.length - 1]; };
  const draw = () => {
    try {
      const K = +$('#K', el).value; const r = run(K); const sc = Math.max(1e-30, ...r.us.slice(0, Math.floor(r.us.length * 0.6)).map(Math.abs));
      plot($('#cv', el), [{ xs: r.xs, ys: r.us.map(u => u / sc), label: 'u(x), K=' + K }], { xmin: +$('#x0', el).value, xmax: +$('#x1', el).value, ymin: -2, ymax: 2 });
      $('#res', el).textContent = `K = ${K}\ntail value u(x_max) = ${r.us[r.us.length - 1].toExponential(3)}`;
    } catch (e) { $('#res', el).textContent = 'Error: ' + e.message; }
  };
  $('#pre', el).onchange = () => { setPre(pre[+$('#pre', el).value]); draw(); };
  $('#Ks', el).oninput = () => { $('#K', el).value = +(base * (0.6 + 0.8 * $('#Ks', el).value)).toPrecision(8); draw(); };
  $('#K', el).onchange = () => { base = +$('#K', el).value; $('#Ks', el).value = 0.5; draw(); };
  $('#auto', el).onclick = () => {
    try {
      const K = +$('#K', el).value; const step = Math.max(1e-3, Math.abs(K) * 0.02);
      let found = null;
      for (let k = 1; k < 200 && !found; k++) for (const s of [1, -1]) { const a = K + s * (k - 1) * step, b = K + s * k * step; if (tail(a) * tail(b) <= 0) { found = bisect(tail, Math.min(a, b), Math.max(a, b), 1e-12); if (found !== null) break; } }
      if (found === null) { $('#res', el).textContent = 'No sign change found nearby — try another starting K.'; return; }
      $('#K', el).value = +found.toPrecision(9); base = found; $('#Ks', el).value = 0.5; draw();
      $('#res', el).textContent += `\nEigenvalue found: K = ${found.toPrecision(9)}`;
    } catch (e) { $('#res', el).textContent = 'Error: ' + e.message; }
  };
  setPre(pre[0]); draw();
}

function vMatrix(el) {
  el.innerHTML = `<div class="card">
    <p class="muted" style="margin-top:0">One row per line, entries separated by spaces or commas. Complex numbers like <span class="mono">1-2i</span>, <span class="mono">i</span>, <span class="mono">sqrt(2)</span>, <span class="mono">1/sqrt(2)</span> are fine. Good for spin matrices, degenerate perturbation theory ($W$ matrices), and the Appendix.</p>
    <div class="grid g2"><div><label class="muted">Matrix A</label><textarea id="A" rows="5">${esc(LS('mA', '2 i 1\n-i 2 i\n1 -i 2'))}</textarea></div>
    <div><label class="muted">Matrix B (optional)</label><textarea id="B" rows="5">${esc(LS('mB', '0 1\n1 0'))}</textarea></div></div>
    <div class="row" style="margin-top:10px">${[['eig', 'Eigenvalues & vectors of A'], ['det', 'det, trace of A'], ['inv', 'A⁻¹'], ['adj', 'A† (adjoint)'], ['mul', 'A·B'], ['com', '[A, B]'], ['herm', 'Is A hermitian / unitary?']].map(o => `<button class="btn${o[0] === 'eig' ? ' primary' : ''}" data-op="${o[0]}">${o[1]}</button>`).join('')}</div>
    <div class="out" id="res" style="margin-top:12px;white-space:normal"></div></div>`;
  const out = $('#res', el);
  el.querySelectorAll('[data-op]').forEach(b => b.onclick = () => {
    LSset('mA', $('#A', el).value); LSset('mB', $('#B', el).value);
    try {
      const A = parseMatrix($('#A', el).value); const sq = A.length === A[0].length;
      const op = b.dataset.op; let h = '';
      if (['eig', 'det', 'inv', 'herm'].includes(op) && !sq) throw new Error('A must be square');
      if (op === 'eig') { if (A.length > 8) throw new Error('Keep it to 8×8 or smaller'); h = eig(A).map(r => `<div style="margin:8px 0"><b>λ = ${fmtC(r.val)}</b>${r.mult > 1 ? ` (multiplicity ${r.mult})` : ''}<br>${r.vecs.map(v => '  v = (' + v.map(fmtC).join(', ') + ')').join('<br>')}</div>`).join(''); h += '<div class="muted">Eigenvectors are normalized; within a degenerate eigenvalue any combination works (orthonormalize with Gram–Schmidt if needed).</div>'; }
      if (op === 'det') { let tr = C(0); A.forEach((r, i) => tr = cadd(tr, r[i])); h = `det A = ${fmtC(mdet(A))}<br>Tr A = ${fmtC(tr)}`; }
      if (op === 'inv') { const I = minv(A); h = I ? fmtM(I) : 'A is singular (no inverse).'; }
      if (op === 'adj') h = fmtM(madj(A));
      if (op === 'mul' || op === 'com') { const B = parseMatrix($('#B', el).value); if (A[0].length !== B.length) throw new Error('Sizes do not match'); h = op === 'mul' ? fmtM(mmul(A, B)) : fmtM(msub(mmul(A, B), mmul(B, A))); }
      if (op === 'herm') { const Ad = madj(A); const isH = A.every((r, i) => r.every((v, j) => cabs(csub(v, Ad[i][j])) < 1e-10)); const P = mmul(Ad, A); const isU = P.every((r, i) => r.every((v, j) => cabs(csub(v, C(i === j ? 1 : 0))) < 1e-10)); h = `Hermitian: <b>${isH ? 'yes' : 'no'}</b><br>Unitary: <b>${isU ? 'yes' : 'no'}</b>`; }
      out.innerHTML = h;
    } catch (e) { out.textContent = 'Error: ' + e.message; }
  });
  el.querySelector('[data-op="eig"]').click();
}

const SANDBOX_DEFAULT = `// JavaScript sandbox. Helpers: print(...), plot([{x:[...], y:[...], label}], opts),
// plotf(f, a, b, label), linspace(a,b,n), integrate(f,a,b), roots(f,a,b), eigTri(diag, off, k),
// rk4(g, x0, x1, u0, du0, n), eig(matrixText). Math functions are global (sin, exp, sqrt, pi...).

// Example — Problem 1.13: classical oscillator density from random times
const N = 10000, bins = 60, h = new Array(bins).fill(0);
for (let i = 0; i < N; i++) { const x = cos(2*pi*Math.random()); h[Math.min(bins-1, Math.floor((x+1)/2*bins))]++; }
const xs = linspace(-1 + 1/bins, 1 - 1/bins, bins), dx = 2/bins;
plot([{x: xs, y: h.map(c => c/(N*dx)), label: 'histogram', points: true},
      {x: linspace(-0.999, 0.999, 400), y: linspace(-0.999, 0.999, 400).map(x => 1/(pi*sqrt(1-x*x))), label: 'ρ(x)'}],
     {ymin: 0, ymax: 3});
print('total probability (should be ~1):', h.reduce((a,b)=>a+b)/N);`;
function vSandbox(el) {
  el.innerHTML = `<div class="card">
    <textarea id="code" rows="16" spellcheck="false">${esc(LS('sandbox', SANDBOX_DEFAULT))}</textarea>
    <div class="row" style="margin:10px 0"><button class="btn primary" id="run">Run ▸ <span class="kbd" style="margin-left:4px">Ctrl+Enter</span></button><button class="btn" id="reset">Reset example</button></div>
    <canvas class="plot" id="cv"></canvas><div class="out" id="res" style="margin-top:10px"></div></div>`;
  const run = () => {
    const code = $('#code', el).value; LSset('sandbox', code);
    const lines = []; const out = $('#res', el); out.textContent = '';
    const env = Object.assign({}, MATH, {
      print: (...a) => { lines.push(a.map(v => typeof v === 'object' ? JSON.stringify(v) : String(v)).join(' ')); out.textContent = lines.join('\n'); },
      plot: (series, opts) => plot($('#cv', el), series.map(s => ({ xs: s.x, ys: s.y, label: s.label, points: s.points, color: s.color })), opts || {}),
      plotf: (f, a, b, label) => { const xs = linspace(a, b, 800); plot($('#cv', el), [{ xs, ys: xs.map(f), label }]); },
      linspace, integrate: (f, a, b, n) => simpson(f, a, b, n || 4000), roots, eigTri: triEig, rk4,
      eig: txt => eig(parseMatrix(txt)).map(r => ({ value: fmtC(r.val), vectors: r.vecs.map(v => v.map(fmtC)) }))
    });
    try { const fn = new Function('env', 'with(env){' + code + '\n}'); fn(env); if (!lines.length) out.textContent = '(done)'; }
    catch (e) { out.textContent = (lines.length ? lines.join('\n') + '\n' : '') + 'Error: ' + e.message; }
  };
  $('#run', el).onclick = run;
  $('#reset', el).onclick = () => { $('#code', el).value = SANDBOX_DEFAULT; run(); };
  $('#code', el).onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } if (e.key === 'Tab') { e.preventDefault(); const t = e.target, s = t.selectionStart; t.value = t.value.slice(0, s) + '  ' + t.value.slice(t.selectionEnd); t.selectionStart = t.selectionEnd = s + 2; } };
  run();
}

function vUnits(el) {
  const k = QM.app.tex;
  el.innerHTML = `<div class="grid g2">
    <div class="card"><h3>Energy converter</h3>
      <div class="row"><input id="ev" type="text" value="13.6" style="width:120px"><select id="eu"><option value="1">eV</option><option value="1.602176634e-19">J</option><option value="1e6">MeV</option><option value="1e-3">meV</option></select><button class="btn primary" id="cv">Convert</button></div>
      <div class="out" id="er" style="margin-top:10px"></div></div>
    <div class="card"><h3>Quick hydrogen calculator</h3>
      <div class="row"><label>Z</label><input id="hz" value="1" style="width:50px" type="text"><label>n<sub>i</sub></label><input id="hi" value="3" style="width:50px" type="text"><label>n<sub>f</sub></label><input id="hf" value="2" style="width:50px" type="text"><label>μ/m<sub>e</sub></label><input id="hm" value="1" style="width:70px" type="text"><button class="btn primary" id="hg">Go</button></div>
      <div class="out" id="hr" style="margin-top:10px"></div></div>
    <div class="card"><h3>Handy combinations</h3><div style="line-height:2.1">
      ${k('\\hbar c = 197.327\\ \\text{MeV·fm} = 1973.27\\ \\text{eV·Å}')}<br>${k('m_ec^2 = 0.511\\ \\text{MeV},\\ m_pc^2 = 938.27\\ \\text{MeV}')}<br>
      ${k('\\frac{\\hbar^2}{2m_e} = 3.81\\ \\text{eV·Å}^2')}<br>${k('\\frac{e^2}{4\\pi\\epsilon_0} = 14.40\\ \\text{eV·Å} = 1.44\\ \\text{MeV·fm}')}<br>
      ${k('k_BT\\,(300\\text{ K}) = 0.02585\\ \\text{eV}')}<br>${k('hc = 1239.84\\ \\text{eV·nm}')}</div></div>
    <div class="card"><h3>Constants</h3><div style="line-height:2">${QM.constants.map(c => `${k(c[0])} = ${k(c[1])} <span class="muted">${esc(c[2])}</span>`).join('<br>')}</div></div></div>`;
  const conv = () => {
    const eV = $('#eu', el).value === '1.602176634e-19' ? parseFloat($('#ev', el).value) / 1.602176634e-19 : parseFloat($('#ev', el).value) * parseFloat($('#eu', el).value);
    const J = eV * 1.602176634e-19, nu = J / 6.62607015e-34, lam = 1239.84193 / eV;
    $('#er', el).textContent = `${eV.toPrecision(6)} eV\n${J.toExponential(5)} J\nfrequency ν = ${nu.toExponential(5)} Hz\nwavelength λ = ${lam.toPrecision(6)} nm\ntemperature E/k_B = ${(eV / 8.617333e-5).toExponential(4)} K`;
  };
  const hyd = () => {
    const Z = +$('#hz', el).value, ni = +$('#hi', el).value, nf = +$('#hf', el).value, mu = +$('#hm', el).value;
    const E = n => -13.605693 * Z * Z * mu / (n * n); const dE = E(ni) - E(nf);
    $('#hr', el).textContent = `E(n_i) = ${E(ni).toPrecision(6)} eV\nE(n_f) = ${E(nf).toPrecision(6)} eV\nphoton energy = ${Math.abs(dE).toPrecision(6)} eV\nλ = ${(1239.84193 / Math.abs(dE)).toPrecision(6)} nm\nBohr radius a/Z = ${(0.0529177 / Z / mu).toPrecision(5)} nm`;
  };
  $('#cv', el).onclick = conv; $('#hg', el).onclick = hyd; conv(); hyd();
}

return { view, compile, plot, eig, parseMatrix, triEig, fmtC };
})();
