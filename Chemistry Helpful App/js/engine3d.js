'use strict';
/* =====================================================================
   Tiny dependency-free 3D renderer (Canvas 2D, painter's algorithm)
   ===================================================================== */
const V3 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]),
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  perp(a) { const t = Math.abs(a[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]; const u = V3.norm(V3.cross(a, t)); return [u, V3.cross(a, u)]; },
  /* direction at angle alpha (deg) from axis, azimuth phi (deg) */
  cone(axis, alpha, phi) {
    const [u, w] = V3.perp(axis); const a = alpha * Math.PI / 180, p = phi * Math.PI / 180;
    const s = Math.sin(a);
    return V3.norm([axis[0] * Math.cos(a) + (u[0] * Math.cos(p) + w[0] * Math.sin(p)) * s,
      axis[1] * Math.cos(a) + (u[1] * Math.cos(p) + w[1] * Math.sin(p)) * s,
      axis[2] * Math.cos(a) + (u[2] * Math.cos(p) + w[2] * Math.sin(p)) * s]);
  }
};

const COLORS = {
  pos: [64, 140, 255], neg: [240, 82, 82], hyb: [52, 211, 153], lp: [176, 118, 255], h1s: [150, 200, 255],
  empty: [150, 160, 178], sigma: [45, 212, 191], pi: [251, 146, 60]
};

/* Real angular functions (normalised real spherical harmonics) */
const ANG = {
  s: { l: 0, f: () => 0.2821, label: 's' },
  px: { l: 1, f: (x) => 0.4886 * x, label: 'p<sub>x</sub>' },
  py: { l: 1, f: (x, y) => 0.4886 * y, label: 'p<sub>y</sub>' },
  pz: { l: 1, f: (x, y, z) => 0.4886 * z, label: 'p<sub>z</sub>' },
  dxy: { l: 2, f: (x, y) => 1.0925 * x * y, label: 'd<sub>xy</sub>' },
  dxz: { l: 2, f: (x, y, z) => 1.0925 * x * z, label: 'd<sub>xz</sub>' },
  dyz: { l: 2, f: (x, y, z) => 1.0925 * y * z, label: 'd<sub>yz</sub>' },
  dx2y2: { l: 2, f: (x, y) => 0.5463 * (x * x - y * y), label: 'd<sub>x²−y²</sub>' },
  dz2: { l: 2, f: (x, y, z) => 0.3154 * (3 * z * z - 1), label: 'd<sub>z²</sub>' },
  fz3: { l: 3, f: (x, y, z) => 0.3732 * z * (5 * z * z - 3), label: 'f<sub>z³</sub>' },
  fxz2: { l: 3, f: (x, y, z) => 0.4570 * x * (5 * z * z - 1), label: 'f<sub>xz²</sub>' },
  fyz2: { l: 3, f: (x, y, z) => 0.4570 * y * (5 * z * z - 1), label: 'f<sub>yz²</sub>' },
  fxyz: { l: 3, f: (x, y, z) => 2.8906 * x * y * z, label: 'f<sub>xyz</sub>' },
  fzx2y2: { l: 3, f: (x, y, z) => 1.4453 * z * (x * x - y * y), label: 'f<sub>z(x²−y²)</sub>' },
  fxx23y2: { l: 3, f: (x, y) => 0.5900 * x * (x * x - 3 * y * y), label: 'f<sub>x(x²−3y²)</sub>' },
  fy3x2y2: { l: 3, f: (x, y) => 0.5900 * y * (3 * x * x - y * y), label: 'f<sub>y(3x²−y²)</sub>' }
};
const ORB_KEYS = {
  s: ['s'], p: ['px', 'py', 'pz'], d: ['dxy', 'dxz', 'dyz', 'dx2y2', 'dz2'],
  f: ['fz3', 'fxz2', 'fyz2', 'fxyz', 'fzx2y2', 'fxx23y2', 'fy3x2y2']
};

/* hybrid angular function: a*s + b*p(axis) + d*d(axis²) */
function hybFn(axis, coef) {
  const [ax, ay, az] = axis, [a, b, d] = coef;
  return (x, y, z) => { const c = x * ax + y * ay + z * az; return a * 0.2821 + b * 0.4886 * c + d * 0.3154 * (3 * c * c - 1); };
}
function pFn(axis) { const [ax, ay, az] = axis; return (x, y, z) => x * ax + y * ay + z * az; }

/* ---------- mesh builders ---------- */
const _grids = {};
function sphereGrid(nt, np) {
  const key = nt + 'x' + np; if (_grids[key]) return _grids[key];
  const n = (nt + 1) * np, dirs = new Float32Array(n * 3); let o = 0;
  for (let i = 0; i <= nt; i++) {
    const th = Math.PI * i / nt, st = Math.sin(th), ct = Math.cos(th);
    for (let j = 0; j < np; j++) { const ph = 2 * Math.PI * j / np; dirs[o++] = st * Math.cos(ph); dirs[o++] = st * Math.sin(ph); dirs[o++] = ct; }
  }
  const tris = [];
  for (let i = 0; i < nt; i++) for (let j = 0; j < np; j++) {
    const a = i * np + j, b = i * np + (j + 1) % np, c = (i + 1) * np + j, d = (i + 1) * np + (j + 1) % np;
    if (i > 0) tris.push(a, c, b);
    if (i < nt - 1) tris.push(b, c, d);
  }
  return (_grids[key] = { n, dirs, tris: new Uint32Array(tris) });
}

/* Polar plot of an angular function: radius = (|f|/fmax)^power * size, coloured by sign */
function polarMesh(fn, o = {}) {
  const res = o.res || [30, 44], g = sphereGrid(res[0], res[1]);
  const nv = g.n, fv = new Float32Array(nv); let fmax = 0;
  for (let i = 0; i < nv; i++) { const v = fn(g.dirs[3 * i], g.dirs[3 * i + 1], g.dirs[3 * i + 2]); fv[i] = v; const a = Math.abs(v); if (a > fmax) fmax = a; }
  if (o.fmax) fmax = o.fmax;
  fmax = fmax || 1;
  const pw = o.power ?? 3, size = o.size || 1, c = o.center || [0, 0, 0];
  const verts = new Float32Array(nv * 3), rr = new Float32Array(nv);
  for (let i = 0; i < nv; i++) {
    const r = Math.pow(Math.abs(fv[i]) / fmax, pw); rr[i] = r;
    verts[3 * i] = c[0] + g.dirs[3 * i] * r * size; verts[3 * i + 1] = c[1] + g.dirs[3 * i + 1] * r * size; verts[3 * i + 2] = c[2] + g.dirs[3 * i + 2] * r * size;
  }
  const pos = o.pos || COLORS.pos, neg = o.neg || COLORS.neg;
  const tris = [], rgb = [];
  for (let t = 0; t < g.tris.length; t += 3) {
    const a = g.tris[t], b = g.tris[t + 1], d = g.tris[t + 2];
    if (rr[a] < 0.003 && rr[b] < 0.003 && rr[d] < 0.003) continue;
    const col = (fv[a] + fv[b] + fv[d]) >= 0 ? pos : neg;
    tris.push(a, b, d); rgb.push(col[0], col[1], col[2]);
  }
  return { verts, tris: new Uint32Array(tris), rgb: new Uint8Array(rgb), alpha: o.alpha ?? 1, tag: o.tag };
}

/* Ellipsoid with semi-axis vectors e1,e2,e3 */
function ellipsoidMesh(center, e1, e2, e3, color, o = {}) {
  if (V3.dot(V3.cross(e1, e2), e3) < 0) e3 = V3.mul(e3, -1);
  const res = o.res || [18, 26], g = sphereGrid(res[0], res[1]), nv = g.n, verts = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) {
    const x = g.dirs[3 * i], y = g.dirs[3 * i + 1], z = g.dirs[3 * i + 2];
    for (let k = 0; k < 3; k++) verts[3 * i + k] = center[k] + e1[k] * x + e2[k] * y + e3[k] * z;
  }
  const nt = g.tris.length / 3, rgb = new Uint8Array(nt * 3);
  for (let t = 0; t < nt; t++) { rgb[3 * t] = color[0]; rgb[3 * t + 1] = color[1]; rgb[3 * t + 2] = color[2]; }
  return { verts, tris: g.tris, rgb, alpha: o.alpha ?? 1, tag: o.tag };
}

function torusMesh(center, normal, R, r, color, o = {}) {
  const [e1, e2] = V3.perp(normal), nu = o.nu || 48, nvv = o.nv || 14;
  const verts = new Float32Array(nu * nvv * 3);
  for (let i = 0; i < nu; i++) {
    const u = 2 * Math.PI * i / nu, cu = Math.cos(u), su = Math.sin(u);
    const rad = [e1[0] * cu + e2[0] * su, e1[1] * cu + e2[1] * su, e1[2] * cu + e2[2] * su];
    for (let j = 0; j < nvv; j++) {
      const v = 2 * Math.PI * j / nvv, k = 3 * (i * nvv + j), rr = R + r * Math.cos(v), h = r * Math.sin(v);
      for (let q = 0; q < 3; q++) verts[k + q] = center[q] + rad[q] * rr + normal[q] * h;
    }
  }
  const tris = [];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nvv; j++) {
    const a = i * nvv + j, b = ((i + 1) % nu) * nvv + j, c = i * nvv + (j + 1) % nvv, d = ((i + 1) % nu) * nvv + (j + 1) % nvv;
    tris.push(a, b, c, b, d, c);
  }
  const nt = tris.length / 3, rgb = new Uint8Array(nt * 3);
  for (let t = 0; t < nt; t++) { rgb[3 * t] = color[0]; rgb[3 * t + 1] = color[1]; rgb[3 * t + 2] = color[2]; }
  return { verts, tris: new Uint32Array(tris), rgb, alpha: o.alpha ?? 1, tag: o.tag };
}

/* ---------- matrices (row-major 3x3) ---------- */
function mat3mul(A, B) {
  const C = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[3 * i + j] = A[3 * i] * B[j] + A[3 * i + 1] * B[3 + j] + A[3 * i + 2] * B[6 + j];
  return C;
}
const RX = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; };
const RY = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; };
const RZ = a => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
const M0 = [1, 0, 0, 0, 0, 1, 0, -1, 0]; // world z -> screen up

function orthonormalize(R) {
  let a = V3.norm([R[0], R[1], R[2]]), b = [R[3], R[4], R[5]];
  b = V3.norm(V3.sub(b, V3.mul(a, V3.dot(a, b)))); const c = V3.cross(a, b);
  return [...a, ...b, ...c];
}

/* ---------- Viewer ---------- */
class Viewer {
  constructor(canvas, opt = {}) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d');
    this.meshes = []; this.balls = []; this.sticks = []; this.labels = []; this.lines = []; this.points = null;
    this.radius = opt.radius || 2; this.zoom = 1; this.alpha = opt.alpha ?? 0.92; this.auto = !!opt.auto;
    this.axes = opt.axes || 0; this.slice = 0; this.links = [];
    this.defElev = opt.elev ?? 22; this.defAzim = opt.azim ?? -32;
    this.setView(this.defElev, this.defAzim);
    this.onPick = null; this._styleCache = new Map(); this._ops = 0;
    this._cap = 0; this._vcap = 0;
    Viewer.all.push(this);
    let drag = null;
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy); this.rotate(dx, dy);
    });
    canvas.addEventListener('pointerup', e => { if (drag && drag.moved < 5) this._pick(e); drag = null; });
    canvas.addEventListener('pointercancel', () => drag = null);
    canvas.addEventListener('wheel', e => { e.preventDefault(); this.zoom = Math.min(6, Math.max(0.3, this.zoom * Math.exp(-e.deltaY * 0.0015))); this.syncLinks(); this.dirty(); }, { passive: false });
    canvas.addEventListener('dblclick', () => { this.setView(this.defElev, this.defAzim); this.zoom = 1; this.syncLinks(); this.dirty(); });
    if (window.ResizeObserver) new ResizeObserver(() => this.dirty()).observe(canvas);
  }
  setView(elev, azim) { this.R = mat3mul(mat3mul(RX(elev * Math.PI / 180), M0), RZ(azim * Math.PI / 180)); }
  rotate(dx, dy) {
    this.R = mat3mul(RX(dy * 0.01), mat3mul(RY(dx * 0.01), this.R));
    if (++this._ops % 40 === 0) this.R = orthonormalize(this.R);
    this.syncLinks(); this.dirty();
  }
  syncLinks() { for (const v of this.links) { v.R = this.R.slice(); v.zoom = this.zoom; v.dirty(); } }
  dirty() {
    if (this._raf) return;
    this._raf = requestAnimationFrame(() => {
      this._raf = 0;
      if (!this.canvas.offsetParent) return;
      if (this.auto) { this.R = mat3mul(this.R, RZ(0.006)); this.syncLinks(); }
      this.render();
      if (this.auto) this.dirty();
    });
  }
  _pick(e) {
    if (!this.onPick || !this._ballScreen) return;
    const r = this.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = null, bd = 1e9;
    for (const b of this._ballScreen) { const d = Math.hypot(b.x - x, b.y - y); if (d < Math.max(12, b.r + 4) && d < bd) { bd = d; best = b; } }
    this.onPick(best ? best.tag : null);
  }
  _style(r, g, b) {
    const k = (r << 16) | (g << 8) | b; let s = this._styleCache.get(k);
    if (!s) { if (this._styleCache.size > 30000) this._styleCache.clear(); s = 'rgb(' + r + ',' + g + ',' + b + ')'; this._styleCache.set(k, s); }
    return s;
  }
  render() {
    const cv = this.canvas, dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = this.ctx; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const R = this.R, s = Math.min(W, H) / (2 * this.radius) * this.zoom, cx = W / 2, cy = H / 2, D = this.radius * 7;
    const proj = p => {
      const X = R[0] * p[0] + R[1] * p[1] + R[2] * p[2], Y = R[3] * p[0] + R[4] * p[1] + R[5] * p[2], Z = R[6] * p[0] + R[7] * p[1] + R[8] * p[2];
      const f = D / (D - Z); return [cx + X * s * f, cy - Y * s * f, Z, f];
    };
    this.project = proj;
    // --- triangles
    let total = 0, maxv = 0;
    for (const m of this.meshes) if (!m.hidden) { total += m.tris.length / 3; maxv = Math.max(maxv, m.verts.length / 3); }
    if (total > this._cap) { this._cap = total; this._dep = new Float64Array(total); this._xy = new Float32Array(total * 6); this._col = new Array(total); this._al = new Float32Array(total); this._idx = new Uint32Array(total); }
    if (maxv > this._vcap) { this._vcap = maxv; this._TX = new Float32Array(maxv); this._TY = new Float32Array(maxv); this._TZ = new Float32Array(maxv); this._SX = new Float32Array(maxv); this._SY = new Float32Array(maxv); }
    const TX = this._TX, TY = this._TY, TZ = this._TZ, SX = this._SX, SY = this._SY, dep = this._dep, xy = this._xy, col = this._col, al = this._al;
    const L = V3.norm([-0.45, 0.62, 0.65]), Hh = V3.norm([L[0], L[1], L[2] + 1]);
    let n = 0;
    for (const m of this.meshes) {
      if (m.hidden) continue;
      const v = m.verts, nv = v.length / 3;
      for (let i = 0; i < nv; i++) {
        const x = v[3 * i], y = v[3 * i + 1], z = v[3 * i + 2];
        const X = R[0] * x + R[1] * y + R[2] * z, Y = R[3] * x + R[4] * y + R[5] * z, Z = R[6] * x + R[7] * y + R[8] * z;
        const f = D / (D - Z); TX[i] = X; TY[i] = Y; TZ[i] = Z; SX[i] = cx + X * s * f; SY[i] = cy - Y * s * f;
      }
      const a0 = (m.alpha ?? 1) * this.alpha * (m.dim ? 0.12 : 1), tr = m.tris, rgb = m.rgb, glow = m.glow ? 1.25 : 1;
      for (let t = 0, q = 0; t < tr.length; t += 3, q++) {
        const i0 = tr[t], i1 = tr[t + 1], i2 = tr[t + 2];
        const ax = SX[i1] - SX[i0], ay = SY[i1] - SY[i0], bx = SX[i2] - SX[i0], by = SY[i2] - SY[i0];
        if (ax * by - ay * bx >= 0) continue;
        const ex = TX[i1] - TX[i0], ey = TY[i1] - TY[i0], ez = TZ[i1] - TZ[i0], fx = TX[i2] - TX[i0], fy = TY[i2] - TY[i0], fz = TZ[i2] - TZ[i0];
        let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
        const diff = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
        const sp = Math.pow(Math.max(0, nx * Hh[0] + ny * Hh[1] + nz * Hh[2]), 28) * 120;
        const br = (0.3 + 0.7 * diff) * glow;
        const r = Math.min(255, rgb[3 * q] * br + sp) | 0, g = Math.min(255, rgb[3 * q + 1] * br + sp) | 0, b = Math.min(255, rgb[3 * q + 2] * br + sp) | 0;
        dep[n] = (TZ[i0] + TZ[i1] + TZ[i2]) / 3;
        const k = 6 * n; xy[k] = SX[i0]; xy[k + 1] = SY[i0]; xy[k + 2] = SX[i1]; xy[k + 3] = SY[i1]; xy[k + 4] = SX[i2]; xy[k + 5] = SY[i2];
        col[n] = this._style(r, g, b); al[n] = a0; n++;
      }
    }
    const idx = this._idx ? this._idx.subarray(0, n) : new Uint32Array(0);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((a, b) => dep[a] - dep[b]);
    // --- sprites
    const sprites = [];
    this._ballScreen = [];
    for (const b of this.balls) {
      const p = proj(b.p), r = b.r * s * p[3];
      sprites.push({ z: p[2] + b.r * 0.6, ball: b, x: p[0], y: p[1], r });
      if (b.tag !== undefined) this._ballScreen.push({ x: p[0], y: p[1], r, tag: b.tag });
    }
    const addStick = (a, b, color, width, order, alpha, dash) => {
      const pa = proj(a), pb = proj(b); const seg = 6;
      let ox = 0, oy = 0; const dx = pb[0] - pa[0], dy = pb[1] - pa[1], dl = Math.hypot(dx, dy) || 1; ox = -dy / dl; oy = dx / dl;
      for (let i = 0; i < seg; i++) {
        const t0 = i / seg, t1 = (i + 1) / seg;
        sprites.push({ z: pa[2] + (pb[2] - pa[2]) * (t0 + t1) / 2, stick: true, x0: pa[0] + dx * t0, y0: pa[1] + dy * t0, x1: pa[0] + dx * t1, y1: pa[1] + dy * t1, color, width: width * pa[3], order: order || 1, ox, oy, alpha: alpha ?? 1, dash });
      }
    };
    for (const st of this.sticks) addStick(st.a, st.b, st.color || '#cbd5e1', st.width || 3, st.order, st.alpha, st.dash);
    if (this.axes) {
      const A = this.axes;
      addStick([-A, 0, 0], [A, 0, 0], 'rgba(248,113,113,.55)', 1.2);
      addStick([0, -A, 0], [0, A, 0], 'rgba(74,222,128,.55)', 1.2);
      addStick([0, 0, -A], [0, 0, A], 'rgba(96,165,250,.55)', 1.2);
    }
    sprites.sort((a, b) => a.z - b.z);
    // --- merged draw
    ctx.lineJoin = 'round';
    let j = 0, curA = -1;
    const drawSprite = sp => {
      if (sp.ball) {
        const b = sp.ball, c = b.color, a = (b.alpha ?? 1) * (b.dim ? 0.25 : 1);
        ctx.globalAlpha = a; curA = -1;
        const g = ctx.createRadialGradient(sp.x - sp.r * 0.35, sp.y - sp.r * 0.35, sp.r * 0.1, sp.x, sp.y, sp.r);
        g.addColorStop(0, `rgb(${Math.min(255, c[0] + 90)},${Math.min(255, c[1] + 90)},${Math.min(255, c[2] + 90)})`);
        g.addColorStop(1, `rgb(${c[0] * 0.45 | 0},${c[1] * 0.45 | 0},${c[2] * 0.45 | 0})`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sp.x, sp.y, Math.max(1, sp.r), 0, 7); ctx.fill();
        if (b.sel) { ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r + 4, 0, 7); ctx.stroke(); }
      } else if (sp.stick) {
        ctx.globalAlpha = sp.alpha; curA = -1; ctx.strokeStyle = sp.color; ctx.lineCap = 'round';
        ctx.setLineDash(sp.dash || []);
        const offs = sp.order === 2 ? [-1, 1] : sp.order === 3 ? [-1.6, 0, 1.6] : sp.order === 1.5 ? [0, 1.5] : [0];
        const w = sp.order >= 2 ? sp.width * 0.6 : sp.width;
        ctx.lineWidth = w;
        offs.forEach((o, k) => {
          const d = o * sp.width * 0.9;
          if (sp.order === 1.5 && k === 1) ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(sp.x0 + sp.ox * d, sp.y0 + sp.oy * d); ctx.lineTo(sp.x1 + sp.ox * d, sp.y1 + sp.oy * d); ctx.stroke();
        });
        ctx.setLineDash([]);
      }
    };
    for (let ii = 0; ii < n; ii++) {
      const t = idx[ii], z = dep[t];
      while (j < sprites.length && sprites[j].z < z) drawSprite(sprites[j++]);
      const a = al[t]; if (a !== curA) { ctx.globalAlpha = a; curA = a; }
      const k = 6 * t, c = col[t];
      ctx.beginPath(); ctx.moveTo(xy[k], xy[k + 1]); ctx.lineTo(xy[k + 2], xy[k + 3]); ctx.lineTo(xy[k + 4], xy[k + 5]); ctx.closePath();
      ctx.fillStyle = c; ctx.fill();
      if (a > 0.97) { ctx.strokeStyle = c; ctx.lineWidth = 0.7; ctx.stroke(); }
    }
    while (j < sprites.length) drawSprite(sprites[j++]);
    ctx.globalAlpha = 1;
    // --- point cloud
    if (this.points) {
      const P = this.points, pos = P.pos, sg = P.sign, sl = this.slice * this.radius;
      ctx.globalCompositeOperation = 'lighter';
      const cp = 'rgba(70,140,255,0.55)', cn = 'rgba(255,85,85,0.55)';
      for (let i = 0; i < P.n; i++) {
        const x = pos[3 * i], y = pos[3 * i + 1], z = pos[3 * i + 2];
        const Z = R[6] * x + R[7] * y + R[8] * z;
        if (sl && Math.abs(Z) > sl) continue;
        const X = R[0] * x + R[1] * y + R[2] * z, Y = R[3] * x + R[4] * y + R[5] * z, f = D / (D - Z);
        ctx.fillStyle = sg[i] > 0 ? cp : cn;
        const sz = 1.7 * f;
        ctx.fillRect(cx + X * s * f - sz / 2, cy - Y * s * f - sz / 2, sz, sz);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    // --- overlay lines (always on top)
    for (const ln of this.lines) {
      ctx.strokeStyle = ln.color || '#fff'; ctx.lineWidth = ln.width || 1.5; ctx.globalAlpha = ln.alpha ?? 0.9;
      ctx.setLineDash(ln.dash || []); ctx.beginPath();
      ln.pts.forEach((p, i) => { const q = proj(p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); });
      ctx.stroke();
    }
    ctx.setLineDash([]); ctx.globalAlpha = 1;
    // --- labels
    const labels = this.labels.slice();
    if (this.axes) { const A = this.axes * 1.06; labels.push({ p: [A, 0, 0], text: 'x', color: '#f87171', plain: true }, { p: [0, A, 0], text: 'y', color: '#4ade80', plain: true }, { p: [0, 0, A], text: 'z', color: '#60a5fa', plain: true }); }
    for (const lb of labels) {
      const p = proj(lb.p); const x = p[0] + (lb.dx || 0), y = p[1] + (lb.dy || 0);
      ctx.font = (lb.size ? lb.size : 12) + 'px ' + (lb.bold === false ? '' : '600 ') + 'system-ui, Segoe UI, sans-serif';
      ctx.font = `${lb.bold === false ? '' : '600 '}${lb.size || 12}px system-ui, "Segoe UI", sans-serif`;
      const tw = ctx.measureText(lb.text).width;
      if (!lb.plain) {
        ctx.globalAlpha = lb.dim ? 0.3 : 0.82; ctx.fillStyle = lb.bg || '#0b1020';
        const hgt = (lb.size || 12) + 6; ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - tw / 2 - 5, y - hgt / 2, tw + 10, hgt, 5); else ctx.rect(x - tw / 2 - 5, y - hgt / 2, tw + 10, hgt);
        ctx.fill();
      }
      ctx.globalAlpha = lb.dim ? 0.35 : 1; ctx.fillStyle = lb.color || '#e2e8f0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(lb.text, x, y + 0.5);
    }
    ctx.globalAlpha = 1;
  }
}
Viewer.all = [];

/* =====================================================================
   Hydrogen-like wavefunctions → electron-density point clouds
   ===================================================================== */
function radialR(n, l, r) {
  const rho = 2 * r / n, k = n - l - 1, alpha = 2 * l + 1;
  let L0 = 1, L1 = 1 + alpha - rho, Lk;
  if (k === 0) Lk = L0; else if (k === 1) Lk = L1;
  else { for (let i = 1; i < k; i++) { const L2 = ((2 * i + 1 + alpha - rho) * L1 - (i + alpha) * L0) / (i + 1); L0 = L1; L1 = L2; } Lk = L1; }
  return Math.pow(rho, l) * Math.exp(-rho / 2) * Lk;
}
function sampleCloud(n, key, N = 12000, fitRadius = 1.7) {
  const l = ANG[key].l, af = ANG[key].f, rmax = 2.6 * n * n + 6, steps = 1500;
  const cdf = new Float64Array(steps + 1);
  for (let i = 1; i <= steps; i++) { const r = rmax * i / steps, R = radialR(n, l, r); cdf[i] = cdf[i - 1] + r * r * R * R; }
  const tot = cdf[steps]; for (let i = 0; i <= steps; i++) cdf[i] /= tot;
  let r95 = rmax; for (let i = 0; i <= steps; i++) if (cdf[i] >= 0.95) { r95 = rmax * i / steps; break; }
  const scale = fitRadius / r95;
  let ymax = 0; for (let i = 0; i < 4000; i++) { const d = randDir(); const y = af(d[0], d[1], d[2]); ymax = Math.max(ymax, y * y); }
  ymax *= 1.05;
  const pos = new Float32Array(N * 3), sign = new Int8Array(N), amp = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const u = Math.random(); let lo = 0, hi = steps;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cdf[m] < u) lo = m; else hi = m; }
    const r = rmax * (lo + (u - cdf[lo]) / ((cdf[hi] - cdf[lo]) || 1)) / steps;
    let d, y; do { d = randDir(); y = af(d[0], d[1], d[2]); } while (Math.random() * ymax > y * y);
    pos[3 * i] = d[0] * r * scale; pos[3 * i + 1] = d[1] * r * scale; pos[3 * i + 2] = d[2] * r * scale;
    const psi = radialR(n, l, r) * y; sign[i] = psi >= 0 ? 1 : -1; amp[i] = Math.abs(psi);
  }
  return { pos, sign, amp, n: N, scale, rmax };
}
function randDir() {
  const z = 2 * Math.random() - 1, p = 2 * Math.PI * Math.random(), s = Math.sqrt(1 - z * z);
  return [s * Math.cos(p), s * Math.sin(p), z];
}

/* Boundary surface of a hydrogen-like orbital: the surface |psi| = c around the outermost radial lobe,
   with c chosen so the surface encloses ~90 % of the electron. Each lobe is a closed surface: an outer
   sheet and an inner sheet (the side facing the nucleus) that meet at the lobe's rim. Drawn at the same
   scale as the electron cloud (fitRadius), so shape and cloud views match. */
function boundaryMesh(n, key, o = {}) {
  const l = ANG[key].l, af = ANG[key].f, fit = o.fitRadius || 1.75, res = o.res || [56, 84];
  const cl = sampleCloud(n, key, 6000, fit);
  const sorted = Array.from(cl.amp).sort((a, b) => a - b);
  const c = sorted[Math.floor(sorted.length * (o.outside ?? 0.1))] || 1e-9;
  const S = 1600, rmax = cl.rmax, Rt = new Float64Array(S + 1);
  for (let i = 0; i <= S; i++) Rt[i] = radialR(n, l, rmax * i / S);
  // outermost radial lobe: from the last radial node outwards; its peak is where the rim closes
  let i0 = 0; for (let i = 1; i <= S; i++) if (Rt[i] * Rt[i - 1] < 0) i0 = i;
  let ip = i0; for (let i = i0; i <= S; i++) if (Math.abs(Rt[i]) > Math.abs(Rt[ip])) ip = i;
  const peak = Math.abs(Rt[ip]), rPeak = rmax * ip / S;
  const cross = (i, t) => { const a = Math.abs(Rt[i]), b = Math.abs(Rt[i + 1]); const f = a === b ? 0 : (t - a) / (b - a); return rmax * (i + Math.min(1, Math.max(0, f))) / S; };
  const g = sphereGrid(res[0], res[1]), nv = g.n;
  const verts = new Float32Array(nv * 6), ok = new Uint8Array(nv), sv = new Int8Array(nv);
  for (let v = 0; v < nv; v++) {
    const dx = g.dirs[3 * v], dy = g.dirs[3 * v + 1], dz = g.dirs[3 * v + 2], y = af(dx, dy, dz), ay = Math.abs(y);
    let rin = rPeak, rout = rPeak;
    sv[v] = (Rt[ip] * y) >= 0 ? 1 : -1;
    if (ay > 1e-9 && peak * ay > c) {
      const t = c / ay; ok[v] = 1;
      let k = ip; while (k < S && Math.abs(Rt[k + 1]) >= t) k++; rout = k >= S ? rmax : cross(k, t);
      k = ip; while (k > i0 && Math.abs(Rt[k - 1]) >= t) k--; rin = k <= i0 ? (l === 0 && i0 === 0 ? 0 : rmax * k / S) : cross(k - 1, t);
    }
    const so = rout * cl.scale, si = rin * cl.scale;
    verts[3 * v] = dx * so; verts[3 * v + 1] = dy * so; verts[3 * v + 2] = dz * so;            // outer sheet
    verts[3 * (nv + v)] = dx * si; verts[3 * (nv + v) + 1] = dy * si; verts[3 * (nv + v) + 2] = dz * si;   // inner sheet
  }
  const pos = o.pos || COLORS.pos, neg = o.neg || COLORS.neg, tris = [], rgb = [];
  const inner = !(l === 0 && i0 === 0);   // 1s has no inner sheet (the lobe reaches the nucleus)
  for (let t = 0; t < g.tris.length; t += 3) {
    const a = g.tris[t], b = g.tris[t + 1], d = g.tris[t + 2];
    if (!ok[a] && !ok[b] && !ok[d]) continue;
    const col = (sv[a] + sv[b] + sv[d]) > 0 ? pos : neg;
    tris.push(a, b, d); rgb.push(col[0], col[1], col[2]);
    if (inner) { tris.push(nv + a, nv + d, nv + b); rgb.push(col[0], col[1], col[2]); }   // reversed winding: faces the nucleus
  }
  return { verts, tris: new Uint32Array(tris), rgb: new Uint8Array(rgb), alpha: o.alpha ?? 1, tag: o.tag };
}
