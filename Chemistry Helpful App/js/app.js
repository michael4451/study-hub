'use strict';
/* =====================================================================
   Orbital Lab — application logic
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SUPC = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' };
const sup = s => String(s).replace(/[0-9+-]/g, c => SUPC[c]);
const hybLabel = h => h === 's' ? '1s' : h.replace(/\d/g, c => SUPC[c]);
const BLOCK_COL = { s: '#f87171', p: '#fbbf24', d: '#60a5fa', f: '#34d399' };
const CAT_COL = { alkali: '#f87171', alkaline: '#fb923c', transition: '#60a5fa', post: '#94a3b8', metalloid: '#2dd4bf', nonmetal: '#a3e635', halogen: '#facc15', noble: '#c084fc', lanthanide: '#f472b6', actinide: '#e879f9' };
const HYB_COEF = { sp: [0.7071, 0.7071, 0], sp2: [0.5774, 0.8165, 0], sp3: [0.5, 0.866, 0] };
const M_LABEL = { s: '0', px: '±1 (real combination)', py: '±1 (real combination)', pz: '0', dz2: '0', dxz: '±1', dyz: '±1', dxy: '±2', dx2y2: '±2', fz3: '0', fxz2: '±1', fyz2: '±1', fxyz: '±2', fzx2y2: '±2', fxx23y2: '±3', fy3x2y2: '±3' };
const plainKey = k => ANG[k].label.replace(/<[^>]+>/g, '');

function showTab(name) {
  $$('.tab').forEach(t => t.classList.toggle('active', t.id === 'tab-' + name));
  $$('#nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  requestAnimationFrame(() => Viewer.all.forEach(v => v.dirty()));
  window.scrollTo({ top: 0 });
}
$$('#nav button').forEach(b => b.onclick = () => showTab(b.dataset.tab));

function segButtons(el, items, current, onPick) {
  el.innerHTML = '';
  items.forEach(it => {
    const b = document.createElement('button'); b.innerHTML = it.label; b.dataset.v = it.v;
    if (it.disabled) b.disabled = true; if (it.v === current) b.classList.add('on');
    b.onclick = () => onPick(it.v); el.appendChild(b);
  });
}
function bindSeg(el, onPick) {
  $$('button', el).forEach(b => b.onclick = () => { $$('button', el).forEach(x => x.classList.toggle('on', x === b)); onPick(b.dataset.m); });
}

/* ---------- configuration rendering ---------- */
function cfgHTML(z, short) {
  const list = configList(z); let core = short ? nobleCore(z) : 0; let html = '';
  let skip = new Set();
  if (core) { html += `<span class="core">[${SYMBOLS[core - 1]}]</span> `; skip = new Set(configList(core).map(x => x[0])); }
  html += list.filter(([s]) => !skip.has(s)).map(([s, c]) => `<span class="sub ${s[1]}">${s}${sup(c)}</span>`).join(' ');
  return html;
}
function valenceInfo(el) {
  const list = configList(el.z); const ns = list.map(x => +x[0][0]); const nmax = Math.max(...ns);
  let subs;
  if (el.block === 's' || el.block === 'p') subs = list.filter(x => +x[0][0] === nmax);
  else if (el.block === 'd') subs = list.filter(x => (x[0] === nmax + 's') || (x[0] === (nmax - 1) + 'd') || (+x[0][0] === nmax && x[0][1] === 'p'));
  else subs = list.filter(x => x[0] === nmax + 's' || x[0] === (nmax - 1) + 'd' || x[0] === (nmax - 2) + 'f');
  const ve = subs.reduce((s, x) => s + x[1], 0);
  const unp = list.reduce((s, [sub, e]) => { const k = NORB[sub[1]]; return s + (e <= k ? e : 2 * k - e); }, 0);
  return { subs: new Set(subs.map(x => x[0])), ve, unp, nmax };
}
function arrows(e, k) {
  return Array.from({ length: k }, (_, i) => (i < Math.min(e, k) ? '↑' : '') + (i < e - k ? '↓' : ''));
}
function boxesHTML(z, opt = {}) {
  const list = configList(z); const core = opt.collapse ? nobleCore(z) : 0;
  const skip = core ? new Set(configList(core).map(x => x[0])) : new Set();
  let html = '<div class="boxes">';
  if (core) html += `<div class="core-pill" data-expand="1" title="Click to show core electrons">[${SYMBOLS[core - 1]}] core · ${core} e⁻ ▸</div>`;
  for (const [s, e] of list) {
    if (skip.has(s)) continue;
    const k = NORB[s[1]], ar = arrows(e, k), val = opt.valence && opt.valence.has(s);
    html += `<div class="sub-group ${s[1]} ${val ? 'val' : ''}"><div class="bx-row">` +
      ar.map((a, i) => `<div class="bx ${opt.click ? 'click' : ''} ${opt.sel && opt.sel.sub === s && opt.sel.i === i ? 'on' : ''}" data-sub="${s}" data-i="${i}" title="${s} orbital ${i + 1}">${a}</div>`).join('') +
      `</div><div class="sl">${s}${val ? ' <span style="color:var(--warn)">valence</span>' : ''}</div></div>`;
  }
  return html + '</div>';
}

/* =====================================================================
   PERIODIC TABLE
   ===================================================================== */
const PT = { mode: 'block', z: 6, collapse: null, orb: null, orbMode: 'shape' };
function buildTable() {
  const g = $('#ptable'); g.innerHTML = '';
  for (let z = 1; z <= 118; z++) {
    const el = ELEMENTS[z], b = document.createElement('button');
    b.className = 'cell' + (ORGANIC.has(el.sym) ? ' org' : ''); b.dataset.z = z;
    b.style.gridRow = el.row; b.style.gridColumn = el.col;
    b.innerHTML = `<span class="z">${z}</span><span class="sym">${el.sym}</span><span class="nm">${el.name}</span>`;
    b.onclick = () => showElement(z);
    b.onmouseenter = e => tip(e, `<b>${el.name}</b> (${el.sym}, Z=${z})<br>${cfgHTML(z, true)}<br><span class="muted">${CAT_NAMES[el.cat]} · ${el.block}-block</span>`);
    b.onmousemove = moveTip; b.onmouseleave = hideTip;
    g.appendChild(b);
  }
  [[6, '57–71'], [7, '89–103']].forEach(([r, t]) => { const d = document.createElement('div'); d.className = 'cell ph'; d.style.gridRow = r; d.style.gridColumn = 3; d.textContent = t; g.appendChild(d); });
  [[9, 'Lanthanides'], [10, 'Actinides']].forEach(([r, t]) => { const d = document.createElement('div'); d.className = 'rowlabel'; d.style.gridRow = r; d.textContent = t; g.appendChild(d); });
  colorTable();
  const chips = $('#orgChips');
  ['H', 'C', 'N', 'O', 'F', 'Cl', 'Br', 'I', 'S', 'P', 'B', 'Si'].forEach(s => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = s; b.onclick = () => showElement(BY_SYM[s].z); chips.appendChild(b); });
  bindSeg($('#colorMode'), m => { PT.mode = m; colorTable(); });
}
function colorTable() {
  $$('#ptable .cell[data-z]').forEach(c => { const el = ELEMENTS[+c.dataset.z]; c.style.setProperty('--c', PT.mode === 'block' ? BLOCK_COL[el.block] : CAT_COL[el.cat]); });
  const lg = $('#legend');
  if (PT.mode === 'block') lg.innerHTML = Object.entries(BLOCK_COL).map(([k, c]) => `<span><i style="background:${c}"></i>${k}-block (filling ${k} orbitals)</span>`).join('') + '<span><i style="background:transparent;box-shadow:0 0 0 2px var(--warn) inset"></i>★ key organic-chemistry elements</span>';
  else lg.innerHTML = Object.entries(CAT_COL).map(([k, c]) => `<span><i style="background:${c}"></i>${CAT_NAMES[k]}</span>`).join('');
}
const tipEl = $('#tooltip');
function tip(e, html) { tipEl.innerHTML = html; tipEl.classList.remove('hidden'); moveTip(e); }
function moveTip(e) { tipEl.style.left = Math.min(window.innerWidth - 260, e.clientX + 14) + 'px'; tipEl.style.top = (e.clientY + 16) + 'px'; }
function hideTip() { tipEl.classList.add('hidden'); }

let elViewer;
function initElementDetail() {
  $('#elDetail').innerHTML = `<div class="panel" id="elLeft"></div>
  <div class="panel mini" id="elRight"><h3>3D view of the selected orbital</h3><canvas id="elCanvas" class="c3d"></canvas>
  <div class="cap" id="elCap"></div>
  <div style="display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap"><div class="seg" id="elMode"><button data-m="shape" class="on">Shape</button><button data-m="cloud">Electron cloud</button></div>
  <button class="tagbtn" id="elOpen">Open in Orbital Shapes →</button></div>
  <p class="hint">Click any box in the orbital diagram to see that orbital in 3D.</p></div>`;
  elViewer = new Viewer($('#elCanvas'), { radius: 2.1, auto: true, axes: 1.9 });
  bindSeg($('#elMode'), m => { PT.orbMode = m; drawElOrbital(); });
  $('#elOpen').onclick = () => { const o = PT.orb; gotoOrbital(+o.sub[0], o.sub[1], ORB_KEYS[o.sub[1]][o.i], PT.orbMode); };
}
function showElement(z) {
  PT.z = z; const el = ELEMENTS[z];
  $$('#ptable .cell').forEach(c => c.classList.toggle('sel', +c.dataset.z === z));
  const list = configList(z), vi = valenceInfo(el);
  if (PT.collapse === null || PT._lastZ !== z) PT.collapse = z > 18;
  PT._lastZ = z;
  const last = list[list.length - 1];
  if (!PT.orb || PT.orb.z !== z) PT.orb = { z, sub: last[0], i: 0 };
  const col = PT.mode === 'block' ? BLOCK_COL[el.block] : CAT_COL[el.cat];
  const info = ORG_INFO[el.sym];
  let html = `<div class="el-head"><div class="bigtile" style="--c:${col}"><span class="z">${z}</span><span class="sym">${el.sym}</span><span class="z">${el.mass}</span></div>
    <div><h2>${el.name}</h2><div class="facts">
      <span class="fact">Atomic number <b>${z}</b></span><span class="fact">Mass <b>${el.mass}</b></span>
      <span class="fact"><b>${el.block}</b>-block</span><span class="fact">Period <b>${el.period}</b>${el.group ? ` · Group <b>${el.group}</b>` : ''}</span>
      <span class="fact">${CAT_NAMES[el.cat]}</span>${el.en ? `<span class="fact">Electronegativity <b>${el.en}</b></span>` : ''}
      ${ORGANIC.has(el.sym) ? '<span class="fact" style="color:var(--warn)">★ organic-chemistry essential</span>' : ''}</div></div></div>
  <div class="sec"><h4>Electron configuration</h4>
    <div class="cfgline">${cfgHTML(z, false)}</div>
    ${nobleCore(z) ? `<div class="cfgline" style="font-size:14px">short form: ${cfgHTML(z, true)}</div>` : ''}
    <div class="facts"><span class="fact">Valence electrons <b>${el.block === 'f' ? 'varies' : vi.ve}</b></span><span class="fact">Unpaired electrons <b>${vi.unp}</b></span><span class="fact">Valence shell <b>n = ${vi.nmax}</b></span></div>
  </div>
  <div class="sec"><h4>Orbital box diagram <span style="text-transform:none;letter-spacing:0">(each box = one orbital, each arrow = one electron)</span></h4>
    ${boxesHTML(z, { collapse: PT.collapse, valence: vi.subs, click: true, sel: PT.orb })}
    ${PT.collapse === false && nobleCore(z) ? '<button class="link" data-collapse="1" style="margin-top:6px">collapse core ▴</button>' : ''}
  </div>
  <div class="explain">${explainConfig(el, list, vi)}</div>`;
  html += `<div class="sec"><h4>How ${el.name.toLowerCase()} bonds</h4>`;
  if (info) {
    html += `<div class="facts" style="margin-bottom:6px"><span class="fact" style="color:var(--accent2)"><b>${info.pattern}</b></span></div><p>${info.summary}</p>`;
    if (info.points.length) html += '<ul>' + info.points.map(p => `<li>${p}</li>`).join('') + '</ul>';
    const hybBtns = info.hybs.map(h => `<button class="tagbtn" data-goto="hyb:${h}:${el.sym}">See ${hybLabel(h)} ${el.sym} in 3D →</button>`).join('');
    const molBtns = info.mols.map(m => `<button class="tagbtn" data-goto="mol:${m}">${MOL_BY_ID[m].formula} ${MOL_BY_ID[m].name}</button>`).join('');
    if (hybBtns) html += `<div class="tagbtns">${hybBtns}</div>`;
    if (molBtns) html += `<div class="muted" style="margin-top:8px;font-size:12px">See it in a molecule:</div><div class="tagbtns">${molBtns}</div>`;
  } else html += `<p>${GENERIC_INFO[el.cat]}</p>`;
  html += '</div>';
  const L = $('#elLeft'); L.innerHTML = html;
  $$('.bx.click', L).forEach(b => b.onclick = () => { PT.orb = { z, sub: b.dataset.sub, i: +b.dataset.i }; showElement(z); });
  const ex = $('[data-expand]', L); if (ex) ex.onclick = () => { PT.collapse = false; showElement(z); };
  const co = $('[data-collapse]', L); if (co) co.onclick = () => { PT.collapse = true; showElement(z); };
  drawElOrbital();
}
function explainConfig(el, list, vi) {
  const z = el.z, n = list.length;
  let t = `<b>${el.name}</b> has ${z} electron${z > 1 ? 's' : ''}, filling ${n} subshell${n > 1 ? 's' : ''} in Aufbau order (lowest energy first). `;
  if (el.block === 's' || el.block === 'p') {
    const vs = [...vi.subs].join(' and ');
    t += `Its outermost (valence) shell is <b>n = ${vi.nmax}</b>: the ${vs} orbitals, holding <b>${vi.ve}</b> valence electron${vi.ve > 1 ? 's' : ''}. These are the electrons used in bonding. `;
  } else if (el.block === 'd') t += `It is a d-block element: its valence electrons are in the <b>${vi.nmax}s</b> and <b>${vi.nmax - 1}d</b> orbitals. `;
  else t += 'It is an f-block element: the inner f orbitals are being filled. ';
  if (EXC[z]) t += `<br><span style="color:var(--warn)">⚠ Exception:</span> the real configuration differs from the simple filling order, because a half-filled or completely filled subshell is especially stable (or the energy levels are very close). `;
  const sym = el.sym;
  if (['C', 'Si'].includes(sym)) t += `<br><b>Key puzzle:</b> the ground state has only <b>${vi.unp} unpaired</b> electrons, yet ${sym} makes <b>4 bonds</b>. Promotion of an s electron + hybridization explains this → <button class="link" data-goto="hyb:sp3:${sym}">see how ↗</button>`;
  else if (sym === 'B') t += '<br><b>Key puzzle:</b> only 1 unpaired electron, but boron makes 3 bonds → promotion + sp² hybridization, leaving one empty p orbital. <button class="link" data-goto="hyb:sp2:B">see how ↗</button>';
  else if (['N', 'P'].includes(sym)) t += `<br>${vi.unp} unpaired electrons → ${sym} makes <b>3 bonds</b>; the paired ${vi.nmax}s² electrons become a <b>lone pair</b>.`;
  else if (['O', 'S'].includes(sym)) t += `<br>${vi.unp} unpaired electrons → ${sym} makes <b>2 bonds</b>; the other 4 valence electrons form <b>2 lone pairs</b>.`;
  else if (['F', 'Cl', 'Br', 'I'].includes(sym)) t += '<br>1 unpaired electron → <b>1 bond</b>; the other 6 valence electrons form <b>3 lone pairs</b>.';
  else if (sym === 'H') t += '<br>1 unpaired electron in 1s → <b>exactly 1 bond</b> (always σ).';
  return t;
}
function drawElOrbital() {
  const o = PT.orb; if (!o) return;
  const n = +o.sub[0], l = o.sub[1], key = ORB_KEYS[l][o.i];
  const e = (configList(PT.z).find(x => x[0] === o.sub) || [0, 0])[1];
  const ar = arrows(e, NORB[l])[o.i];
  showOrbitalIn(elViewer, n, key, PT.orbMode);
  $('#elCap').innerHTML = `<b>${n}${ANG[key].label}</b> orbital of ${ELEMENTS[PT.z].name} — contains <b>${ar.length}</b> electron${ar.length !== 1 ? 's' : ''} ${ar ? '(' + ar + ')' : ''}. ` +
    `<span class="muted">${n}${l} subshell: ${NORB[l]} orbital${NORB[l] > 1 ? 's' : ''}, ${e}/${CAP[l]} electrons.</span>`;
}
function showOrbitalIn(v, n, key, mode) {
  v.meshes = []; v.points = null; v.balls = [{ p: [0, 0, 0], r: 0.05, color: [255, 255, 255] }]; v.labels = [];
  if (mode === 'cloud') v.points = sampleCloud(n, key, 11000, 1.75);
  // boundary surface (encloses ~90 % of the electron) of the orbital's textbook shape: the lobes of the
  // node-free orbital of the same type (n = l + 1). The cloud view shows the real size and inner radial nodes.
  else { const odd = (n - ANG[key].l - 1) % 2 === 1;   // the outer lobe of n has this sign relative to the node-free orbital
    v.meshes = [boundaryMesh(ANG[key].l + 1, key, { fitRadius: 1.6, pos: odd ? COLORS.neg : COLORS.pos, neg: odd ? COLORS.pos : COLORS.neg })]; }
  v.dirty();
}

/* =====================================================================
   ORBITAL EXPLORER
   ===================================================================== */
const OS = { n: 2, l: 'p', key: 'pz', mode: 'shape', all: false, slice: false };
let oViewer, gridViewers = [];
const L_DESC = {
  s: 'A <b>sphere</b>. Only one orientation, so every shell has exactly one s orbital. No angular nodes.',
  p: 'A <b>dumbbell</b>: two lobes of opposite phase on either side of the nucleus, separated by a flat <b>nodal plane</b>. Three p orbitals point along x, y and z (90° apart).',
  d: '<b>Four-leaf clover</b> shapes (two nodal planes). The fifth, d<sub>z²</sub>, is two lobes along z with a donut (torus) round the middle.',
  f: 'Complex shapes with 3 angular nodes (6 or 8 lobes). Filled in the lanthanides and actinides; almost never relevant for organic chemistry.'
};
function fillRange(sub) {
  const zs = []; for (let z = 1; z <= 118; z++) { let left = z, last = null; for (const s of AUFBAU) { if (left <= 0) break; last = s; left -= CAP[s[1]]; } if (last === sub) zs.push(z); }
  return zs.length ? `${SYMBOLS[zs[0] - 1]} → ${SYMBOLS[zs[zs.length - 1] - 1]}` : '—';
}
function initOrbitals() {
  oViewer = new Viewer($('#oCanvas'), { radius: 2.3, auto: true, axes: 1.8 });
  $('#oAll').onchange = e => { OS.all = e.target.checked; updateOrbital(); };
  $('#oSlice').onchange = e => { OS.slice = e.target.checked; applyOrbFlags(); };
  $('#oAxes').onchange = applyOrbFlags; $('#oAuto').onchange = applyOrbFlags;
  bindSeg($('#oMode'), m => { OS.mode = m; updateOrbital(); });
  updateOrbital();
}
function applyOrbFlags() {
  const ax = $('#oAxes').checked ? 1.8 : 0, au = $('#oAuto').checked;
  [oViewer, ...gridViewers].forEach(v => { v.axes = ax; v.slice = OS.slice ? 0.14 : 0; v.auto = au; v.dirty(); });
  if (gridViewers[0]) gridViewers[0].auto = au;
  gridViewers.slice(1).forEach(v => v.auto = false);
}
function updateOrbital() {
  const Ls = ['s', 'p', 'd', 'f'];
  if (Ls.indexOf(OS.l) >= OS.n) OS.l = Ls[OS.n - 1];
  if (!ORB_KEYS[OS.l].includes(OS.key)) OS.key = ORB_KEYS[OS.l][OS.l === 'p' ? 2 : 0];
  segButtons($('#oN'), [1, 2, 3, 4, 5, 6, 7].map(n => ({ v: n, label: n })), OS.n, v => { OS.n = v; updateOrbital(); });
  segButtons($('#oL'), Ls.map((l, i) => ({ v: l, label: l, disabled: i >= OS.n })), OS.l, v => { OS.l = v; updateOrbital(); });
  segButtons($('#oM'), ORB_KEYS[OS.l].map(k => ({ v: k, label: OS.n + ANG[k].label })), OS.key, v => { OS.key = v; updateOrbital(); });
  $$('#oMode button').forEach(b => b.classList.toggle('on', b.dataset.m === OS.mode));
  $('#oAll').checked = OS.all; $('#oSlice').checked = OS.slice;
  // views
  Viewer.all = Viewer.all.filter(v => !gridViewers.includes(v)); gridViewers = [];
  const grid = $('#oGrid');
  if (OS.all && OS.l !== 's') {
    $('#oCanvas').classList.add('hidden'); grid.classList.remove('hidden'); grid.innerHTML = '';
    ORB_KEYS[OS.l].forEach(k => {
      const c = document.createElement('div'); c.className = 'cellv'; c.innerHTML = `<canvas></canvas><span class="nm">${OS.n}${ANG[k].label}</span>`; grid.appendChild(c);
      const v = new Viewer($('canvas', c), { radius: 2.3, axes: 1.8 }); gridViewers.push(v);
      showOrbitalIn(v, OS.n, k, OS.mode);
    });
    gridViewers.forEach(v => v.links = gridViewers.filter(w => w !== v));
  } else {
    $('#oCanvas').classList.remove('hidden'); grid.classList.add('hidden'); grid.innerHTML = '';
    showOrbitalIn(oViewer, OS.n, OS.key, OS.mode);
  }
  applyOrbFlags();
  // info
  const n = OS.n, l = OS.l, li = Ls.indexOf(l), sub = n + l;
  $('#oInfo').innerHTML = `<h2>${n}${ANG[OS.key].label} orbital</h2>
  <div class="kv"><span>Shell n</span><span>${n} (size & energy)</span><span>Subshell l</span><span>${li} = ${l}</span><span>m<sub>l</sub></span><span>${M_LABEL[OS.key]}</span>
  <span>Angular nodes</span><span>${li} (nodal planes / cones)</span><span>Radial nodes</span><span>${n - li - 1} (spherical shells)</span><span>Total nodes</span><span>${n - 1}</span>
  <span>Capacity</span><span>2 e⁻ per orbital · ${CAP[l]} e⁻ in ${sub}</span><span>Filled in</span><span>${fillRange(sub)}</span></div>
  <h4>Shape</h4><p>${L_DESC[l]}</p>
  <h4>Shape view vs. cloud view</h4><p><b>Shape</b> shows the <i>direction</i> of the orbital (angular part) — the picture used in textbooks and bonding diagrams. <b>Electron cloud</b> shows where the electron actually is (each dot = one possible position), including the size and the inner radial nodes. Tick “cut-away slice” to look inside.</p>
  ${n - li - 1 > 0 ? `<p class="tip">💡 This orbital has <b>${n - li - 1} radial node${n - li - 1 > 1 ? 's' : ''}</b>: in the cloud view with the cut-away, you'll see ${n - li} separate layer${n - li > 1 ? 's' : ''} of dots.</p>` : ''}
  ${n === 2 && li <= 1 ? '<p class="tip">⭐ 2s and 2p are <b>the</b> orbitals of organic chemistry: C, N, O and F bond using them (directly or as hybrids).</p>' : ''}
  ${li === 1 ? '<p>p orbitals are the ones that make <b>π bonds</b> when two of them line up side by side. <button class="link" data-goto="mol:c2h4">see it in ethene →</button></p>' : ''}`;
}
function gotoOrbital(n, l, key, mode) {
  OS.n = n; OS.l = l; OS.key = key; if (mode) OS.mode = mode; if (mode === 'cloud') OS.slice = true;
  showTab('orbitals'); updateOrbital();
}

/* =====================================================================
   HYBRIDIZATION LAB
   ===================================================================== */
const S3 = 0.9428;
const HYB = {
  sp: { n: 2, mix: '1 s + 1 p', dirs: [[1, 0, 0], [-1, 0, 0]], coef: () => [0.7071, 0.7071, 0], leftP: [[0, 1, 0], [0, 0, 1]], d: 0, geom: 'Linear', angle: '180°', s: '50%', angles: [[0, 1, '180°']], pure: ['s', 'px'] },
  sp2: { n: 3, mix: '1 s + 2 p', dirs: [[1, 0, 0], [-0.5, 0.866, 0], [-0.5, -0.866, 0]], coef: () => [0.5774, 0.8165, 0], leftP: [[0, 0, 1]], d: 0, geom: 'Trigonal planar', angle: '120°', s: '33%', angles: [[0, 1, '120°'], [1, 2, '120°'], [2, 0, '120°']], pure: ['s', 'px', 'py'] },
  sp3: { n: 4, mix: '1 s + 3 p', dirs: [[0, 0, 1], [S3, 0, -1 / 3], [-S3 / 2, 0.8165, -1 / 3], [-S3 / 2, -0.8165, -1 / 3]], coef: () => [0.5, 0.866, 0], leftP: [], d: 0, geom: 'Tetrahedral', angle: '109.5°', s: '25%', angles: [[0, 1, '109.5°'], [1, 2, '109.5°']], pure: ['s', 'pz', 'px', 'py'] },
  sp3d: { n: 5, mix: '1 s + 3 p + 1 d', dirs: [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-0.5, 0.866, 0], [-0.5, -0.866, 0]], coef: i => i < 2 ? [0, 0.7071, 0.7071] : [0.5774, 0.8165, 0], leftP: [], d: 1, geom: 'Trigonal bipyramidal', angle: '90° and 120°', s: '20%', angles: [[0, 2, '90°'], [2, 3, '120°']], pure: ['pz', 'dz2', 's', 'px', 'py'] },
  sp3d2: { n: 6, mix: '1 s + 3 p + 2 d', dirs: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], coef: () => [0.4082, 0.7071, 0.5774], leftP: [], d: 2, geom: 'Octahedral', angle: '90°', s: '17%', angles: [[0, 2, '90°'], [0, 4, '90°']], pure: ['px', 'dx2y2', 'py', 's', 'pz', 'dz2'] }
};
const HYB_VE = { Be: 2, B: 3, C: 4, Si: 4, N: 5, P: 5, O: 6, S: 6, F: 7, Cl: 7, Br: 7, I: 7, Xe: 8 };
const ATOM_HYBS = { C: ['sp3', 'sp2', 'sp'], N: ['sp3', 'sp2', 'sp'], O: ['sp3', 'sp2'], B: ['sp2', 'sp3'], Be: ['sp'], Si: ['sp3'], P: ['sp3', 'sp3d'], S: ['sp3', 'sp3d2'], F: ['sp3'], Cl: ['sp3', 'sp3d'], Br: ['sp3'], I: ['sp3', 'sp3d2'], Xe: ['sp3d2'] };
const HYB_EX = {
  'C:sp3': ['Alkanes: CH₄, ethane; any carbon with 4 single bonds', ['ch4', 'c2h6', 'ch3oh']],
  'C:sp2': ['Alkenes (C=C), carbonyl carbon (C=O), benzene, carbocations', ['c2h4', 'h2co', 'benzene', 'ch3plus']],
  'C:sp': ['Alkynes (C≡C), nitriles (C≡N), the middle C of CO₂', ['c2h2', 'hcn', 'co2']],
  'N:sp3': ['Amines, ammonia (3 bonds + 1 lone pair)', ['nh3']], 'N:sp2': ['Imines C=N, pyridine, amide N', []], 'N:sp': ['Nitriles C≡N, N₂', ['hcn', 'n2']],
  'O:sp3': ['Water, alcohols, ethers (2 bonds + 2 lone pairs)', ['h2o', 'ch3oh']], 'O:sp2': ['Carbonyl oxygen C=O (1 σ + 1 π + 2 lone pairs)', ['h2co', 'co2']],
  'B:sp2': ['BF₃, BH₃ — empty p orbital → Lewis acid', ['bf3']], 'B:sp3': ['BH₄⁻, BF₄⁻ (after accepting a 4th group)', []], 'Be:sp': ['BeH₂, BeCl₂ (gas phase)', []],
  'Si:sp3': ['Silanes, silyl ethers (TMS, TBS)', []], 'P:sp3': ['Phosphines PR₃, PH₃', []], 'P:sp3d': ['PCl₅, PF₅ (trigonal bipyramid)', []],
  'S:sp3': ['H₂S, thiols, sulfides', []], 'S:sp3d2': ['SF₆ (octahedral)', []], 'F:sp3': ['HF, C–F bonds', ['hf']], 'Cl:sp3': ['HCl, C–Cl bonds', ['ch3cl']], 'Cl:sp3d': ['ClF₃ (T-shaped)', []],
  'Br:sp3': ['C–Br bonds (alkyl bromides)', []], 'I:sp3': ['C–I bonds (alkyl iodides)', []], 'I:sp3d2': ['IF₅ (square pyramidal)', []], 'Xe:sp3d2': ['XeF₄ (square planar: 4 bonds + 2 lone pairs)', []]
};
const HUES = [[52, 211, 153], [251, 191, 36], [56, 189, 248], [244, 114, 182], [163, 230, 53], [192, 132, 252]];
const NEG_DARK = [215, 70, 70];
const HPOW = 5, PPOW = 3.5;
const HS = { type: 'sp3', atom: 'C', mix: 1 };
let hViewer, hAnim = 0;

function hybFill(ve, h, np) {
  let e = ve; const P = new Array(np).fill(0), H = new Array(h).fill(0);
  if (ve >= 4) for (let i = 0; i < np && e > 0; i++) { P[i] = 1; e--; }
  for (let i = 0; i < h && e > 0; i++) { H[i] = 1; e--; }
  for (let i = 0; i < h && e > 0; i++) { H[i] = 2; e--; }
  for (let i = 0; i < np && e > 0; i++) { P[i]++; e--; }
  H.sort((a, b) => b - a);
  return { H, P };
}
function hund(arr, e) { for (let i = 0; i < arr.length && e > 0; i++) { arr[i] = 1; e--; } for (let i = 0; i < arr.length && e > 0; i++) { arr[i] = 2; e--; } return e; }
function hybStates(sym, type) {
  const H = HYB[type], ve = HYB_VE[sym], fill = hybFill(ve, H.n, H.leftP.length);
  const target = fill.H.filter(x => x === 1).length + fill.P.filter(x => x === 1).length;
  const g = { s: [Math.min(2, ve)], p: [0, 0, 0], d: H.d ? [0, 0, 0, 0, 0] : [] };
  hund(g.p, ve - g.s[0]);
  const pr = { s: g.s.slice(), p: g.p.slice(), d: g.d.slice() };
  const unp = st => [...st.s, ...st.p, ...st.d].filter(x => x === 1).length;
  let moves = 0;
  while (unp(pr) < target && moves < 4) {
    let src = null; const pi = pr.p.indexOf(2);
    if (pi >= 0 && H.d) src = ['p', pi]; else if (pr.s[0] === 2) src = ['s', 0]; else if (pi >= 0) src = ['p', pi];
    if (!src) break;
    let dst = null;
    if (src[0] === 's') { const e0 = pr.p.indexOf(0); if (e0 >= 0) dst = ['p', e0]; }
    if (!dst && pr.d.length) { const e0 = pr.d.indexOf(0); if (e0 >= 0) dst = ['d', e0]; }
    if (!dst) break;
    pr[src[0]][src[1]]--; pr[dst[0]][dst[1]]++; moves++;
  }
  return { g, pr, promoted: moves > 0, fill, ve, groundU: unp(g), target };
}

function initHybrid() {
  hViewer = new Viewer($('#hCanvas'), { radius: 2.3, auto: true, elev: 20, azim: -35 });
  $('#hMix').oninput = e => { HS.mix = e.target.value / 100; cancelAnimationFrame(hAnim); hAnim = 0; buildHybridScene(); };
  $('#hPlay').onclick = () => {
    cancelAnimationFrame(hAnim); const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 2600); HS.mix = k < 0.15 ? 0 : (k - 0.15) / 0.85; $('#hMix').value = HS.mix * 100; buildHybridScene(); if (k < 1) hAnim = requestAnimationFrame(step); else hAnim = 0; };
    hAnim = requestAnimationFrame(step);
  };
  ['hLeft', 'hAng', 'hEl', 'hAxes'].forEach(id => $('#' + id).onchange = buildHybridScene);
  $('#hAuto').onchange = e => { hViewer.auto = e.target.checked; hViewer.dirty(); };
  updateHybrid();
}
function updateHybrid() {
  if (!ATOM_HYBS[HS.atom].includes(HS.type)) HS.atom = ATOM_HYBS.C.includes(HS.type) ? 'C' : Object.keys(ATOM_HYBS).find(a => ATOM_HYBS[a].includes(HS.type));
  segButtons($('#hType'), Object.keys(HYB).map(k => ({ v: k, label: hybLabel(k) })), HS.type, v => { HS.type = v; updateHybrid(); });
  segButtons($('#hAtom'), Object.keys(ATOM_HYBS).map(a => ({ v: a, label: a, disabled: !ATOM_HYBS[a].includes(HS.type) })), HS.atom, v => { HS.atom = v; updateHybrid(); });
  buildHybridScene(); drawEnergy(); hybInfo();
}
function slerpArc(a, b, r, n = 24) {
  const d = Math.max(-1, Math.min(1, V3.dot(a, b)));
  if (d < -0.999) { const m = Math.abs(a[2]) < 0.9 ? [0, 0, 1] : [0, 1, 0]; return [...slerpArc(a, m, r, n / 2), ...slerpArc(m, b, r, n / 2)]; }
  const w = Math.acos(d), s = Math.sin(w), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, ka = Math.sin((1 - t) * w) / s, kb = Math.sin(t * w) / s; pts.push(V3.mul(V3.add(V3.mul(a, ka), V3.mul(b, kb)), r)); }
  return pts;
}
function buildHybridScene() {
  const H = HYB[HS.type], t = HS.mix, st = hybStates(HS.atom, HS.type), v = hViewer;
  v.meshes = []; v.labels = []; v.lines = [];
  const ac = ATOM_COLORS[HS.atom] || [200, 200, 200];
  v.balls = [{ p: [0, 0, 0], r: 0.13, color: ac }];
  $('#hMixLbl').textContent = t < 0.02 ? 'pure s and p orbitals (not mixed)' : t > 0.98 ? hybLabel(HS.type) + ' hybrid orbitals' : `mixing… ${Math.round(t * 100)}%`;
  H.dirs.forEach((d, i) => {
    const hf = hybFn(d, H.coef(i)), pf = ANG[H.pure[i]].f;
    const fn = (x, y, z) => (1 - t) * pf(x, y, z) + t * hf(x, y, z);
    v.meshes.push(polarMesh(fn, { size: 1.6, pos: HUES[i], neg: NEG_DARK, res: [28, 40], alpha: 0.9, power: HPOW }));
    if ($('#hEl').checked && t > 0.9) {
      const e = st.fill.H[i];
      v.labels.push({ p: V3.mul(d, 1.78), text: e === 2 ? '↑↓ lone pair' : e === 1 ? '↑ (bonds)' : 'empty', color: e === 2 ? '#d8b4fe' : e === 1 ? '#bbf7d0' : '#94a3b8' });
    }
  });
  if ($('#hLeft').checked) H.leftP.forEach((d, i) => {
    v.meshes.push(polarMesh(pFn(d), { size: 1.35, alpha: 0.72, res: [26, 36], power: PPOW }));
    if ($('#hEl').checked) { const e = st.fill.P[i]; v.labels.push({ p: V3.mul(d, 1.5), text: `p ${e === 2 ? '↑↓' : e === 1 ? '↑ → π bond' : '(empty)'}`, color: '#93c5fd' }); }
  });
  if ($('#hAng').checked && t > 0.9) H.angles.forEach(([i, j, txt]) => {
    const pts = slerpArc(H.dirs[i], H.dirs[j], 0.75); v.lines.push({ pts, color: '#facc15', width: 2, alpha: 0.95 });
    const mid = pts[pts.length >> 1]; v.labels.push({ p: V3.mul(mid, 1.25), text: txt, color: '#facc15', size: 13 });
    v.lines.push({ pts: [[0, 0, 0], V3.mul(H.dirs[i], 1.7)], color: 'rgba(250,204,21,.5)', dash: [4, 4], width: 1 });
    v.lines.push({ pts: [[0, 0, 0], V3.mul(H.dirs[j], 1.7)], color: 'rgba(250,204,21,.5)', dash: [4, 4], width: 1 });
  });
  v.axes = $('#hAxes').checked ? 2.1 : 0;
  $('#hKey').innerHTML = `${H.dirs.map((_, i) => `<span class="dot" style="background:rgb(${HUES[i]})"></span>`).join('')} ${hybLabel(HS.type)} hybrids (small back lobe = − phase) ${H.leftP.length && $('#hLeft').checked ? '&nbsp; <span class="dot pos"></span><span class="dot neg" style="margin-left:0"></span> leftover p' : ''}`;
  v.dirty();
}
function hybInfo() {
  const H = HYB[HS.type], st = hybStates(HS.atom, HS.type), ex = HYB_EX[HS.atom + ':' + HS.type] || ['', []];
  const bondsH = st.fill.H.filter(x => x === 1).length, lp = st.fill.H.filter(x => x === 2).length + st.fill.P.filter(x => x === 2).length;
  const emptyH = st.fill.H.filter(x => x === 0).length, piP = st.fill.P.filter(x => x === 1).length, emptyP = st.fill.P.filter(x => x === 0).length;
  $('#hInfo').innerHTML = `<h2>${hybLabel(HS.type)} ${HS.atom}</h2>
  <div class="kv"><span>Orbitals mixed</span><span>${H.mix}</span><span>Hybrids formed</span><span>${H.n} equivalent ${hybLabel(HS.type)}</span>
  <span>Leftover p</span><span>${H.leftP.length}${H.leftP.length ? ' (can make π bonds)' : ' (no π bonds possible)'}</span>
  <span>Geometry</span><span>${H.geom}</span><span>Bond angle</span><span>${H.angle}</span><span>s-character</span><span>${H.s}</span>
  <span>Electron domains</span><span>${H.n} (σ bonds + lone pairs)</span></div>
  <h4>${HS.atom} with ${hybLabel(HS.type)} hybridization</h4>
  <p>${HS.atom} brings <b>${st.ve}</b> valence electrons. In this state it can form <b>${bondsH} σ bond${bondsH !== 1 ? 's' : ''}</b>${piP ? ` + <b>${piP} π bond${piP > 1 ? 's' : ''}</b>` : ''}${lp ? `, and keeps <b>${lp} lone pair${lp > 1 ? 's' : ''}</b>` : ''}.
  ${emptyH ? `<br>${emptyH} hybrid is <b>empty</b> (it can accept a lone pair).` : ''}${emptyP ? `<br>${emptyP} p orbital${emptyP > 1 ? 's are' : ' is'} <b>empty</b> → Lewis acid / electrophile.` : ''}</p>
  ${ex[0] ? `<h4>Where you see it</h4><p>${ex[0]}</p>` : ''}
  ${ex[1].length ? `<div class="tagbtns">${ex[1].map(m => `<button class="tagbtn" data-goto="mol:${m}">${MOL_BY_ID[m].formula}</button>`).join('')}</div>` : ''}
  ${H.d ? '<p class="tip">⚠ The d-orbital hybrid models (sp³d, sp³d²) are a classic textbook simplification for “expanded octets”. Modern calculations show d orbitals contribute very little — but the geometry predictions are correct.</p>' : ''}
  <h4>Why the shape?</h4><p>Electron domains repel each other and spread out as far as possible. ${H.n} domains → ${H.geom.toLowerCase()}, ${H.angle}. The hybrids simply point to where the electron pairs want to be.</p>`;
}
function drawEnergy() {
  const sym = HS.atom, H = HYB[HS.type], st = hybStates(sym, HS.type), n = sym === 'Xe' ? 5 : PERIOD_OF(sym);
  const Y = { d: 55, p: 125, s: 225 };
  const hy = (Y.s * 1 + Y.p * 3 * (H.n - 1 - H.d) / 3 + Y.d * H.d) / (1 + (H.n - 1 - H.d) + H.d);
  const yH = H.d ? (Y.s + Y.p * 3 + Y.d * H.d) / (4 + H.d) : (Y.s + Y.p * (H.n - 1)) / H.n;
  const cols = [['Ground state', st.g]]; if (st.promoted) cols.push(['After promotion', st.pr]); cols.push(['Hybridized', null]);
  const CW = 250, W = 70 + cols.length * CW, HH = 290, bw = 28;
  let s = `<svg width="${W}" height="${HH}" viewBox="0 0 ${W} ${HH}" font-family="system-ui,Segoe UI,sans-serif">`;
  s += `<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8b97b3"/></marker></defs>`;
  s += `<line x1="30" y1="270" x2="30" y2="25" stroke="#8b97b3" stroke-width="1.5" marker-end="url(#arr)"/><text x="22" y="150" fill="#8b97b3" font-size="12" transform="rotate(-90 22 150)" text-anchor="middle">Energy</text>`;
  const row = (cx, y, arr, label, color, sub) => {
    const w = arr.length * bw, x0 = cx - w / 2; let o = `<text x="${x0 - 8}" y="${y + 19}" fill="${color}" font-size="13" font-weight="700" text-anchor="end">${label}</text>`;
    arr.forEach((e, i) => {
      const c = Array.isArray(color) ? color[i] : color;
      o += `<rect x="${x0 + i * bw}" y="${y}" width="${bw}" height="28" fill="#0f1629" stroke="${sub || '#4b5a80'}" stroke-width="1.5"/>`;
      const ar = e === 2 ? '↑↓' : e === 1 ? '↑' : '';
      if (ar) o += `<text x="${x0 + i * bw + bw / 2}" y="${y + 20}" fill="#fff" font-size="16" font-weight="700" text-anchor="middle" letter-spacing="-2">${ar}</text>`;
    });
    return o;
  };
  cols.forEach(([title, stt], ci) => {
    const cx = 70 + ci * CW + CW / 2;
    s += `<text x="${cx}" y="18" fill="#e5e9f3" font-size="13" font-weight="700" text-anchor="middle">${title}</text>`;
    if (stt) {
      s += row(cx + 10, Y.s, stt.s, n + 's', '#f87171');
      s += row(cx + 10, Y.p, stt.p, n + 'p', '#fbbf24');
      if (stt.d.length) s += row(cx + 10, Y.d, stt.d, n + 'd', '#60a5fa');
    } else {
      const hcols = st.fill.H;
      const w = hcols.length * bw, x0 = cx + 10 - w / 2;
      s += `<text x="${x0 - 8}" y="${yH + 19}" fill="#34d399" font-size="13" font-weight="700" text-anchor="end">${hybLabel(HS.type)}</text>`;
      hcols.forEach((e, i) => { const c = `rgb(${HUES[i]})`; s += `<rect x="${x0 + i * bw}" y="${yH}" width="${bw}" height="28" fill="#0f1629" stroke="${c}" stroke-width="2"/>`; const ar = e === 2 ? '↑↓' : e === 1 ? '↑' : ''; if (ar) s += `<text x="${x0 + i * bw + bw / 2}" y="${yH + 20}" fill="#fff" font-size="16" font-weight="700" text-anchor="middle" letter-spacing="-2">${ar}</text>`; });
      if (st.fill.P.length) s += row(cx + 10, Y.p, st.fill.P, n + 'p', '#60a5fa');
      if (H.d) s += row(cx + 10, Y.d, new Array(5 - H.d).fill(0), n + 'd', '#60a5fa');
      s += `<text x="${cx + 10}" y="${HH - 8}" fill="#8b97b3" font-size="11" text-anchor="middle">${H.n} hybrids (same energy)${st.fill.P.length ? ' + ' + st.fill.P.length + ' unmixed p' : ''}</text>`;
    }
    if (ci < cols.length - 1) {
      const xa = 70 + (ci + 1) * CW - 18;
      s += `<line x1="${xa - 24}" y1="160" x2="${xa + 12}" y2="160" stroke="#8b97b3" stroke-width="2" marker-end="url(#arr)"/><text x="${xa - 6}" y="150" fill="#8b97b3" font-size="11" text-anchor="middle">${cols[ci + 1][1] ? 'promote' : 'mix'}</text>`;
    }
  });
  s += '</svg>';
  $('#hEnergy').innerHTML = s;
  const gs = `${n}s${sup(st.g.s[0])} ${n}p${sup(st.g.p.reduce((a, b) => a + b, 0))}${st.g.d.some(x => x) ? ` ${n}d${sup(st.g.d.reduce((a, b) => a + b, 0))}` : ''}`;
  const ps = `${n}s${sup(st.pr.s[0])} ${n}p${sup(st.pr.p.reduce((a, b) => a + b, 0))}${st.pr.d.length ? ` ${n}d${sup(st.pr.d.reduce((a, b) => a + b, 0))}` : ''}`;
  const steps = [];
  steps.push(`<b class="n">1</b><b>Ground state</b><br>${sym}: ${gs} → <b>${st.groundU}</b> unpaired electron${st.groundU !== 1 ? 's' : ''}.`);
  if (st.promoted) steps.push(`<b class="n">2</b><b>Promotion</b><br>An electron jumps to an empty, slightly higher orbital: ${ps} → <b>${st.target}</b> unpaired electrons. It costs some energy, but forming ${st.target - st.groundU} extra bond${st.target - st.groundU > 1 ? 's' : ''} pays it back many times over.`);
  else steps.push(`<b class="n">2</b><b>No promotion needed</b><br>${sym} already has the unpaired electrons it needs. Its paired electrons simply become <b>lone pairs</b>.`);
  const bonds = st.fill.H.filter(x => x === 1).length, lp = st.fill.H.filter(x => x === 2).length, pi = st.fill.P.filter(x => x === 1).length;
  steps.push(`<b class="n">3</b><b>Hybridization</b><br>${H.mix} orbitals mix → <b>${H.n} identical ${hybLabel(HS.type)}</b> hybrids at an energy in between. Electrons spread out one per hybrid first (Hund's rule).${H.leftP.length ? ` ${H.leftP.length} p orbital${H.leftP.length > 1 ? 's stay' : ' stays'} unmixed.` : ''}`);
  steps.push(`<b class="n">4</b><b>Result</b><br>${bonds} half-filled hybrid${bonds !== 1 ? 's' : ''} → <b>${bonds} σ bond${bonds !== 1 ? 's' : ''}</b>${lp ? `; ${lp} filled hybrid${lp > 1 ? 's' : ''} → <b>${lp} lone pair${lp > 1 ? 's' : ''}</b>` : ''}${pi ? `; ${pi} half-filled p → <b>${pi} π bond${pi > 1 ? 's' : ''}</b>` : ''}${st.fill.P.some(x => x === 0) ? '; an <b>empty p</b> orbital' : ''}.`);
  $('#hSteps').innerHTML = steps.map(x => `<div class="step">${x}</div>`).join('');
}
function gotoHybrid(type, atom) { HS.type = type; if (atom && ATOM_HYBS[atom] && ATOM_HYBS[atom].includes(type)) HS.atom = atom; HS.mix = 1; $('#hMix').value = 100; showTab('hybrid'); updateHybrid(); }

/* =====================================================================
   MOLECULES
   ===================================================================== */
const MS = { id: 'c2h4', mode: 'orb', sel: null, quiz: null };
const ANALYSIS = {};
const getMol = id => ANALYSIS[id] || (ANALYSIS[id] = analyzeMolecule(MOL_BY_ID[id]));
let mViewer;
function initMolecules() {
  mViewer = new Viewer($('#mCanvas'), { radius: 3, elev: 24, azim: -28, alpha: 0.85 });
  const list = $('#molList'); let grp = '';
  MOLECULES.forEach(m => {
    if (m.grp !== grp) { grp = m.grp; const g = document.createElement('div'); g.className = 'grp'; g.textContent = grp; list.appendChild(g); }
    const b = document.createElement('button'); b.dataset.id = m.id; b.innerHTML = `<b>${m.formula}</b><span>${m.name}</span>`; b.onclick = () => selectMol(m.id); list.appendChild(b);
  });
  bindSeg($('#mMode'), m => { MS.mode = m; buildMolScene(); });
  ['mHyb', 'mP', 'mLP', 'mH', 'mLab'].forEach(id => $('#' + id).onchange = buildMolScene);
  $('#mAuto').onchange = e => { mViewer.auto = e.target.checked; mViewer.dirty(); };
  $('#mAlpha').oninput = e => { mViewer.alpha = e.target.value / 100; mViewer.dirty(); };
  mViewer.onPick = tag => { MS.sel = tag && tag.atom !== undefined ? { atom: tag.atom } : null; buildMolScene(); molInfo(); };
  $('#quizBtn').onclick = startQuiz;
  selectMol(MS.id);
}
function selectMol(id) {
  MS.id = id; MS.sel = null;
  $$('#molList button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
  const A = getMol(id);
  const c = A.atoms.reduce((s, a) => V3.add(s, a.pos), [0, 0, 0]).map(x => x / A.atoms.length);
  A.center = c; A.rad = Math.max(...A.atoms.map(a => V3.len(V3.sub(a.pos, c)))) + 0.95;
  mViewer.radius = Math.max(1.6, A.rad * 0.85); mViewer.setView(34, -28); mViewer.zoom = 1;
  buildMolScene(); molInfo();
}
const orbName = (at, o) => o.kind === 's' ? '1s' : o.kind === 'hyb' ? hybLabel(at.hyb) : `${at.n}p`;
function geomOf(at) {
  if (at.el === 'H') return '—';
  const s = at.steric, lp = at.lp, k = at.sigma;
  if (s >= 4) return k === 4 ? 'tetrahedral, 109.5°' : k === 3 ? 'trigonal pyramidal, ~107°' : k === 2 ? 'bent, ~104.5°' : 'terminal (1 bond)';
  if (s === 3) return k === 3 ? 'trigonal planar, 120°' : k === 2 ? 'bent, ~120°' : 'terminal (1 bond)';
  return k === 2 ? 'linear, 180°' : 'terminal (1 bond)';
}
function compHighlights(A, sel) {
  // returns predicate(tag)->bool for highlighted meshes, and set of highlighted atom indices
  if (!sel) return null;
  if (sel.atom !== undefined) {
    const i = sel.atom, bonds = A.atoms[i].bonds.map(b => b.k);
    return { atoms: new Set([i, ...A.atoms[i].nb]), f: t => t.atom === i || (t.bond !== undefined && bonds.includes(t.bond)) || (t.ring && A.def.ring && A.def.ring.includes(i)) };
  }
  const b = A.bonds[sel.bond], c = b.comps[sel.comp];
  const arom = c.type.startsWith('π (');
  return {
    atoms: new Set(arom ? A.def.ring : [b.a, b.b]),
    f: t => (t.bond === sel.bond && t.comp === sel.comp) || (t.atom !== undefined && ((t.atom === c.A[0] && t.orb === c.A[1]) || (t.atom === c.B[0] && t.orb === c.B[1]))) ||
      (arom && (t.ring || (t.atom !== undefined && A.def.ring.includes(t.atom) && A.atoms[t.atom].orbs[t.orb].kind === 'p')))
  };
}
function buildMolScene() {
  const A = getMol(MS.id), v = mViewer, C = A.center, mode = MS.mode;
  const P = p => V3.sub(p, C);
  const sh = { hyb: $('#mHyb').checked, p: $('#mP').checked, lp: $('#mLP').checked, h: $('#mH').checked, lab: $('#mLab').checked };
  v.meshes = []; v.balls = []; v.sticks = []; v.labels = []; v.lines = [];
  const big = A.atoms.length > 8, res = big ? [18, 26] : [24, 34];
  const hl = compHighlights(A, MS.sel);
  A.atoms.forEach(at => {
    const stick = mode === 'stick';
    v.balls.push({ p: P(at.pos), r: stick ? (at.el === 'H' ? 0.24 : 0.36) : (at.el === 'H' ? 0.12 : 0.19), color: ATOM_COLORS[at.el] || [200, 120, 200], tag: { atom: at.i }, sel: MS.sel && MS.sel.atom === at.i, dim: hl && !hl.atoms.has(at.i) });
  });
  A.bonds.forEach(b => v.sticks.push({ a: P(A.atoms[b.a].pos), b: P(A.atoms[b.b].pos), order: b.order === 'ar' ? 1.5 : b.order, width: mode === 'stick' ? 5 : 2.5, color: '#cbd5e1', alpha: mode === 'stick' ? 1 : 0.7 }));
  if (mode === 'orb' || mode === 'bond') {
    A.atoms.forEach(at => at.orbs.forEach((o, k) => {
      const c = P(at.pos), tag = { atom: at.i, orb: k };
      let m = null;
      if (o.kind === 's') { if (mode === 'orb' && sh.h) m = polarMesh(() => 1, { center: c, size: 0.36, pos: COLORS.h1s, res, tag, power: HPOW }); }
      else if (o.kind === 'hyb') {
        if (o.occ === 'lp') { if (sh.lp) m = polarMesh(hybFn(o.dir, HYB_COEF[at.hyb]), { center: c, size: 0.9, pos: COLORS.lp, neg: [150, 80, 200], res, tag, power: HPOW }); }
        else if (mode === 'orb' && sh.hyb) m = polarMesh(hybFn(o.dir, HYB_COEF[at.hyb]), { center: c, size: at.n >= 3 ? 1.2 : 1.0, pos: COLORS.hyb, neg: NEG_DARK, res, tag, power: HPOW });
      } else if (o.kind === 'p') {
        if (o.occ === 'empty') { if (sh.p) m = polarMesh(pFn(o.dir), { center: c, size: 0.8, pos: COLORS.empty, neg: COLORS.empty, res, alpha: 0.45, tag, power: PPOW }); }
        else if (o.occ === 'lp') { if (sh.lp) m = polarMesh(pFn(o.dir), { center: c, size: 0.8, pos: COLORS.lp, neg: [150, 80, 200], res, tag, power: PPOW }); }
        else if (mode === 'orb' && sh.p) m = polarMesh(pFn(o.dir), { center: c, size: 0.95, res, tag, power: PPOW });
      }
      if (m) { if (hl) { m.dim = !hl.f(tag); m.glow = !m.dim; } v.meshes.push(m); }
    }));
  }
  if (mode === 'bond') {
    A.bonds.forEach(b => {
      const pa = P(A.atoms[b.a].pos), pb = P(A.atoms[b.b].pos), ax = V3.sub(pb, pa), L = V3.len(ax), u = V3.norm(ax), mid = V3.lerp(pa, pb, 0.5);
      const [e2, e3] = V3.perp(u);
      const heavy = A.atoms[b.a].n >= 3 || A.atoms[b.b].n >= 3;
      b.comps.forEach((c, ci) => {
        const tag = { bond: b.k, comp: ci }; const ms = [];
        if (c.type === 'σ') ms.push(ellipsoidMesh(mid, V3.mul(u, L / 2 * 0.95 + 0.1), V3.mul(e2, heavy ? 0.33 : 0.27), V3.mul(e3, heavy ? 0.33 : 0.27), COLORS.sigma, { tag }));
        else if (c.type === 'π') {
          let d = V3.norm(V3.sub(c.dir, V3.mul(u, V3.dot(c.dir, u)))), w = V3.cross(u, d);
          [1, -1].forEach(sg => ms.push(ellipsoidMesh(V3.add(mid, V3.mul(d, 0.48 * sg)), V3.mul(u, L / 2 * 0.95 + 0.15), V3.mul(d, 0.26), V3.mul(w, 0.34), COLORS.pi, { tag, alpha: 0.9 })));
        }
        ms.forEach(m => { if (hl) { m.dim = !hl.f(tag); m.glow = !m.dim; } v.meshes.push(m); });
      });
      if (sh.lab && A.atoms.length <= 8) {
        const t = b.order === 1 ? 'σ' : b.order === 2 ? 'σ + π' : b.order === 3 ? 'σ + 2π' : 'σ + ½π';
        v.labels.push({ p: mid, text: t, color: b.order === 1 ? '#5eead4' : '#fdba74', size: 11, dy: -14, dim: hl && !(hl.atoms.has(b.a) && hl.atoms.has(b.b)) });
      }
    });
    if (A.def.ring) {
      const rp = A.def.ring.map(i => P(A.atoms[i].pos)), c = rp.reduce((s, p) => V3.add(s, p), [0, 0, 0]).map(x => x / rp.length);
      const R = V3.len(V3.sub(rp[0], c)), nrm = A.atoms[A.def.ring[0]].p[0];
      [1, -1].forEach(sg => { const m = torusMesh(V3.add(c, V3.mul(nrm, 0.5 * sg)), nrm, R, 0.27, COLORS.pi, { tag: { ring: true }, alpha: 0.9 }); if (hl) { m.dim = !hl.f(m.tag); m.glow = !m.dim; } v.meshes.push(m); });
    }
  }
  if (sh.lab) A.atoms.forEach(at => {
    if (at.el === 'H') return;
    v.labels.push({ p: P(at.pos), text: MS.quiz ? at.label : `${at.label} · ${hybLabel(at.hyb)}`, dy: -24, color: '#fde68a', dim: hl && !hl.atoms.has(at.i) });
  });
  // key
  const key = {
    orb: `<span class="dot hyb"></span>σ-bonding hybrid <span class="dot lp"></span>lone pair <span class="dot h"></span>H 1s<br><span class="dot pos"></span><span class="dot neg" style="margin-left:0"></span>p orbital (π) <span class="dot empty"></span>empty p`,
    bond: `<span class="dot sigma"></span>σ bond (head-on overlap, on the axis)<br><span class="dot pi"></span>π bond (side-on, above &amp; below) <span class="dot lp"></span>lone pair`,
    stick: 'Ball &amp; stick: double line = double bond, dashed = aromatic'
  };
  $('#mKey').innerHTML = key[mode] + '<br><span style="opacity:.7">click an atom or a bond in the list to highlight it</span>';
  v.dirty();
}
function molInfo() {
  const A = getMol(MS.id), d = A.def;
  const hs = A.atoms.filter(a => a.el === 'H').length;
  let html = `<h2>${d.formula}</h2><div class="muted" style="margin-top:-4px">${d.name}</div><p>${d.desc}</p>
   <div class="sum"><div class="s"><b>${A.nSigma}</b>σ bonds</div><div class="p"><b>${A.nPi}</b>π bonds</div><div class="l"><b>${A.nLP}</b>lone pairs</div></div>
   <h4>Atoms (click to highlight)</h4>`;
  A.atoms.forEach(at => {
    if (at.el === 'H') return;
    const pOrbs = at.orbs.filter(o => o.kind === 'p');
    const pTxt = pOrbs.length ? pOrbs.map(o => o.occ === 'pi' ? (o.arom ? 'in aromatic π system' : 'used in a π bond') : o.occ === 'empty' ? '<b style="color:#cbd5e1">EMPTY</b>' : o.occ === 'lp' ? 'holds a lone pair' : 'single electron').join(', ') : 'none';
    html += `<div class="item ${MS.sel && MS.sel.atom === at.i ? 'on' : ''}" data-atom="${at.i}"><div class="t">${at.label} — ${hybLabel(at.hyb)}${at.q ? ` (charge ${at.q > 0 ? '+' : '−'})` : ''}</div>
      <div class="d">${at.sigma} σ bond${at.sigma !== 1 ? 's' : ''} + ${at.lp} lone pair${at.lp !== 1 ? 's' : ''} = steric number <b>${at.steric}</b> → ${hybLabel(at.hyb)} · ${geomOf(at)}<br>leftover p orbitals: ${pTxt}</div></div>`;
  });
  if (hs) html += `<div class="item" style="cursor:default"><div class="t">H × ${hs} — 1s</div><div class="d">Hydrogen never hybridizes: it bonds with its 1s orbital (σ only).</div></div>`;
  html += '<h4>Bonds (click a σ or π part)</h4>';
  A.bonds.forEach(b => {
    const a1 = A.atoms[b.a], a2 = A.atoms[b.b], sym = b.order === 1 ? '–' : b.order === 2 ? '=' : b.order === 3 ? '≡' : '⋯';
    const kind = b.order === 1 ? 'single' : b.order === 2 ? 'double' : b.order === 3 ? 'triple' : 'aromatic';
    const on = MS.sel && MS.sel.bond === b.k;
    html += `<div class="item ${on ? 'on' : ''}" data-bond="${b.k}"><div class="t">${a1.label}${sym}${a2.label} <span class="muted" style="font-weight:400">(${kind})</span></div><div>` +
      b.comps.map((c, ci) => {
        const oa = a1.orbs[c.A[1]], ob = a2.orbs[c.B[1]];
        const isS = c.type === 'σ';
        return `<span class="comp ${isS ? 'sig' : 'pib'} ${on && MS.sel.comp === ci ? 'on' : ''}" data-bond="${b.k}" data-comp="${ci}">${c.type}: ${a1.label}(${orbName(a1, oa)}) + ${a2.label}(${orbName(a2, ob)})</span>`;
      }).join('') + '</div></div>';
  });
  $('#mInfo').innerHTML = html;
  $$('#mInfo .item[data-atom]').forEach(e => e.onclick = () => { const i = +e.dataset.atom; MS.sel = MS.sel && MS.sel.atom === i ? null : { atom: i }; buildMolScene(); molInfo(); });
  $$('#mInfo .item[data-bond]').forEach(e => e.onclick = ev => {
    const c = ev.target.closest('.comp'); const k = +e.dataset.bond, ci = c ? +c.dataset.comp : 0;
    MS.sel = MS.sel && MS.sel.bond === k && MS.sel.comp === ci ? null : { bond: k, comp: ci }; buildMolScene(); molInfo();
  });
}
function gotoMol(id) { showTab('molecules'); selectMol(id); }

/* ---------- quiz ---------- */
function startQuiz() {
  const pool = MOLECULES.filter(m => m.id !== 'h2');
  const m = pool[Math.floor(Math.random() * pool.length)], A = getMol(m.id);
  const heavy = A.atoms.filter(a => a.el !== 'H'), at = heavy[Math.floor(Math.random() * heavy.length)];
  MS.mode = 'stick'; $$('#mMode button').forEach(b => b.classList.toggle('on', b.dataset.m === 'stick'));
  selectMol(m.id); MS.sel = { atom: at.i }; buildMolScene(); molInfo();
  $('#mInfo').style.filter = 'blur(6px)';
  MS.quiz = { id: m.id, atom: at.i, step: 1 };
  const box = $('#quizBox'); box.classList.remove('hidden');
  box.innerHTML = `<b>Question 1 of 2</b><p>Molecule: <b>${m.formula}</b> (${m.name}).<br>What is the hybridization of the highlighted <b style="color:#facc15">${at.label}</b>?</p>
    <div class="opts">${['sp', 'sp2', 'sp3'].map(h => `<button data-h="${h}">${hybLabel(h)}</button>`).join('')}</div><div class="fb"></div>`;
  $$('.opts button', box).forEach(b => b.onclick = () => {
    const ok = b.dataset.h === at.hyb;
    $$('.opts button', box).forEach(x => { x.disabled = true; if (x.dataset.h === at.hyb) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    $('.fb', box).innerHTML = `${ok ? '✅ Correct!' : '❌ Not quite.'} ${at.label} has <b>${at.sigma}</b> bonded atom${at.sigma > 1 ? 's' : ''} + <b>${at.lp}</b> lone pair${at.lp !== 1 ? 's' : ''} = steric number ${at.steric} → <b>${hybLabel(at.hyb)}</b>.<div class="row" style="margin-top:8px"><button class="tagbtn" id="qNext">Next question →</button></div>`;
    $('#qNext').onclick = () => quizQ2(A, box);
  });
}
function quizQ2(A, box) {
  const ans = `${A.nSigma}σ, ${A.nPi}π`;
  const opts = new Set([ans]);
  while (opts.size < 4) { const s = Math.max(1, A.nSigma + Math.floor(Math.random() * 5) - 2), p = Math.max(0, A.nPi + Math.floor(Math.random() * 3) - 1); opts.add(`${s}σ, ${p}π`); }
  const arr = [...opts].sort(() => Math.random() - 0.5);
  box.innerHTML = `<b>Question 2 of 2</b><p>How many σ and π bonds does <b>${A.def.formula}</b> have in total?</p><div class="opts">${arr.map(o => `<button data-o="${o}">${o}</button>`).join('')}</div><div class="fb"></div>`;
  $$('.opts button', box).forEach(b => b.onclick = () => {
    const ok = b.dataset.o === ans;
    $$('.opts button', box).forEach(x => { x.disabled = true; if (x.dataset.o === ans) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    $('.fb', box).innerHTML = `${ok ? '✅ Correct!' : '❌ Not quite.'} Every bond has exactly 1 σ; each double bond adds 1 π and each triple bond adds 2 π. Answer: <b>${ans}</b>.
      <div class="row" style="margin-top:8px"><button class="tagbtn" id="qShow">Show orbitals</button><button class="tagbtn" id="qAgain">Another one 🎯</button><button class="tagbtn" id="qClose">Close</button></div>`;
    $('#qShow').onclick = () => { endQuiz(); MS.mode = 'bond'; $$('#mMode button').forEach(b => b.classList.toggle('on', b.dataset.m === 'bond')); buildMolScene(); };
    $('#qAgain').onclick = startQuiz; $('#qClose').onclick = endQuiz;
  });
}
function endQuiz() { $('#quizBox').classList.add('hidden'); $('#mInfo').style.filter = ''; MS.quiz = null; }

/* =====================================================================
   LEARN
   ===================================================================== */
function initLearn() {
  $('#toc').innerHTML = $$('.lesson').map(s => `<a href="#${s.id}">${$('h2', s).textContent}</a>`).join('');
  $$('#toc a').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({ behavior: 'smooth' }); });
  // Aufbau diagram
  const rows = 7, cell = 46; let s = `<svg width="${4 * cell + 70}" height="${rows * cell + 30}" font-family="system-ui,Segoe UI,sans-serif">`;
  const colOf = { s: 0, p: 1, d: 2, f: 3 }, col = { s: '#f87171', p: '#fbbf24', d: '#60a5fa', f: '#34d399' };
  for (let n = 1; n <= 7; n++) for (const l of 'spdf') {
    const li = colOf[l]; if (li >= n || (n >= 5 && li === 3 && n > 5) || (n === 7 && li > 1) || (n === 6 && li > 2)) continue;
    const x = 40 + li * cell, y = 20 + (n - 1) * cell;
    s += `<text x="${x}" y="${y + 5}" fill="${col[l]}" font-size="15" font-weight="700" text-anchor="middle">${n}${l}</text>`;
  }
  for (let k = 1; k <= 8; k++) {
    // diagonal n + l = k; from (n = k - l) — draw from highest l to lowest
    const cells = []; for (let li = 3; li >= 0; li--) { const n = k - li; if (n > li && n >= 1 && n <= 7) cells.push([n, li]); }
    if (!cells.length) continue;
    const [n0, l0] = cells[0], [n1, l1] = cells[cells.length - 1];
    const x0 = 40 + l0 * cell + 14, y0 = 20 + (n0 - 1) * cell - 12, x1 = 40 + l1 * cell - 12, y1 = 20 + (n1 - 1) * cell + 14;
    s += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="rgba(148,163,184,.45)" stroke-width="1.5" marker-end="url(#aa)"/>`;
  }
  s += `<defs><marker id="aa" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="rgba(148,163,184,.7)"/></marker></defs>`;
  s += '</svg>';
  $('#aufbauSvg').innerHTML = s + `<div class="cfgline" style="font-size:13px">${AUFBAU.join(' → ')}</div>`;
  // build-an-atom
  const bz = $('#buildZ');
  const upd = () => { const z = +bz.value, el = ELEMENTS[z]; $('#buildName').textContent = `${el.name} (${el.sym}, Z = ${z})`; $('#buildCfg').innerHTML = cfgHTML(z, false); $('#buildBoxes').innerHTML = boxesHTML(z, { valence: valenceInfo(el).subs }); };
  bz.oninput = upd; upd();
  // practice
  practice();
  // overlap lab
  initOverlap();
}
function practice() {
  const pool = MOLECULES.filter(m => m.id !== 'h2'), m = pool[Math.floor(Math.random() * pool.length)], A = getMol(m.id);
  const heavy = A.atoms.filter(a => a.el !== 'H'), at = heavy[Math.floor(Math.random() * heavy.length)];
  const nbs = at.nb.map(j => A.atoms[j].el).join(', ');
  const box = $('#practice');
  box.innerHTML = `<b>Practice:</b> In <b>${m.formula}</b> (${m.name}), atom <b>${at.label}</b> is bonded to <b>${at.sigma}</b> atom${at.sigma > 1 ? 's' : ''} (${nbs}) and has <b>${at.lp}</b> lone pair${at.lp !== 1 ? 's' : ''}. What is its hybridization?
   <div class="opts">${['sp', 'sp2', 'sp3'].map(h => `<button data-h="${h}">${hybLabel(h)}</button>`).join('')}</div><div class="fb"></div>`;
  $$('.opts button', box).forEach(b => b.onclick = () => {
    const ok = b.dataset.h === at.hyb; $$('.opts button', box).forEach(x => { x.disabled = true; if (x.dataset.h === at.hyb) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
    $('.fb', box).innerHTML = `${ok ? '✅' : '❌'} ${at.sigma} + ${at.lp} = ${at.steric} → <b>${hybLabel(at.hyb)}</b>. <button class="link" data-goto="mol:${m.id}">view in 3D</button> · <button class="link" id="pNext">another →</button>`;
    $('#pNext').onclick = practice;
  });
}

const OV_TYPES = [
  { id: 'ss', name: 's + s (head-on) → σ   e.g. H–H', A: 's', B: 's', res: 'sigma', text: 'Two spheres overlap along the line between the nuclei. The shared electron density sits right between them → a <b>σ bond</b>. This is the bond in H₂.' },
  { id: 'sp', name: 's + p (head-on) → σ   e.g. H–F', A: 's', B: 'p-x', res: 'sigma', text: 'The s orbital overlaps the lobe of the p orbital that points at it (same phase). Overlap is on the bond axis → <b>σ bond</b>.' },
  { id: 'pp', name: 'p + p (head-on) → σ   e.g. F–F', A: 'p+x', B: 'p-x', res: 'sigma', text: 'Two p orbitals pointing straight at each other overlap end-to-end → <b>σ bond</b>. Rotating one atom around the axis does not change the overlap → free rotation.' },
  { id: 'hs', name: 'sp³ hybrid + s → σ   e.g. C–H', A: 'sp3', B: 's', res: 'sigma', text: 'The big lobe of a hybrid orbital is aimed at the H atom, giving much better overlap than a pure p orbital would. This is every C–H bond in alkanes.' },
  { id: 'hh', name: 'sp² + sp² (head-on) → σ   e.g. C–C in C=C', A: 'sp2+', B: 'sp2-', res: 'sigma', text: 'Two hybrids overlap head-on → the <b>σ part</b> of the C=C double bond in ethene. The π part comes from the leftover p orbitals (next option).' },
  { id: 'pi', name: 'p + p (side-by-side) → π   e.g. second bond of C=C', A: 'pz', B: 'pz', res: 'pi', text: 'Two <b>parallel</b> p orbitals overlap sideways, above and below the axis → <b>π bond</b>. Overlap is weaker than head-on, so π bonds are weaker. Twisting one atom by 90° would destroy the overlap → no rotation around double bonds.' },
  { id: 'anti', name: 'p + p, opposite phases → π* (antibonding)', A: 'pz', B: 'mz', res: 'anti', text: 'If the lobes facing each other have <b>opposite phases</b> (blue next to red), the waves cancel: a node appears between the atoms and there is <b>no bond</b> (an antibonding π* orbital). Phase matters!' },
  { id: 'perp', name: 'p_z + p_y (perpendicular) → no overlap', A: 'pz', B: 'py', res: 'none', text: 'These p orbitals are at 90° to each other. The + lobe of one meets the + and − lobes of the other equally, so the overlap cancels to <b>zero</b>. This is why the two π bonds of a triple bond are independent and perpendicular.' }
];
let ovViewer;
function initOverlap() {
  const sel = $('#ovType'); sel.innerHTML = OV_TYPES.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
  ovViewer = new Viewer($('#ovCanvas'), { radius: 2.2, elev: 18, azim: -20 });
  sel.onchange = buildOverlap; $('#ovDist').oninput = buildOverlap; $('#ovRes').onchange = buildOverlap;
  buildOverlap();
}
function ovFn(k) {
  switch (k) {
    case 's': return [() => 1, 0.62];
    case 'p+x': return [pFn([1, 0, 0]), 1.05]; case 'p-x': return [pFn([-1, 0, 0]), 1.05];
    case 'pz': return [pFn([0, 0, 1]), 1.05]; case 'mz': return [pFn([0, 0, -1]), 1.05]; case 'py': return [pFn([0, 1, 0]), 1.05];
    case 'sp3': return [hybFn([1, 0, 0], HYB_COEF.sp3), 1.15];
    case 'sp2+': return [hybFn([1, 0, 0], HYB_COEF.sp2), 1.15]; case 'sp2-': return [hybFn([-1, 0, 0], HYB_COEF.sp2), 1.15];
  }
}
function buildOverlap() {
  const t = OV_TYPES.find(x => x.id === $('#ovType').value), v = ovViewer;
  const d = 3.3 - 2.3 * $('#ovDist').value / 100, show = $('#ovRes').checked && d < 2.3 && (t.res === 'sigma' || t.res === 'pi');
  const A = [-d / 2, 0, 0], B = [d / 2, 0, 0];
  const [fa, sa] = ovFn(t.A), [fb, sb] = ovFn(t.B);
  v.meshes = [polarMesh(fa, { center: A, size: sa, power: 2, alpha: show ? 0.35 : 0.9, pos: t.A === 's' ? COLORS.h1s : COLORS.pos }), polarMesh(fb, { center: B, size: sb, power: 2, alpha: show ? 0.35 : 0.9, pos: t.B === 's' ? COLORS.h1s : COLORS.pos })];
  v.balls = [{ p: A, r: 0.08, color: [255, 255, 255] }, { p: B, r: 0.08, color: [255, 255, 255] }];
  v.lines = [{ pts: [V3.sub(A, [0.6, 0, 0]), V3.add(B, [0.6, 0, 0])], color: 'rgba(250,204,21,.5)', dash: [5, 5], width: 1 }];
  v.labels = [];
  if (show && t.res === 'sigma') v.meshes.push(ellipsoidMesh([0, 0, 0], [d / 2 + 0.35, 0, 0], [0, 0.42, 0], [0, 0, 0.42], COLORS.sigma, { alpha: 0.85 }));
  if (show && t.res === 'pi') [1, -1].forEach(sg => v.meshes.push(ellipsoidMesh([0, 0, 0.6 * sg], [d / 2 + 0.5, 0, 0], [0, 0, 0.32], [0, 0.42, 0], COLORS.pi, { alpha: 0.85 })));
  if (show) v.labels.push({ p: [0, 0, t.res === 'pi' ? 1.25 : 0.75], text: t.res === 'pi' ? 'π bond: above & below the axis' : 'σ bond: on the axis', color: t.res === 'pi' ? '#fdba74' : '#5eead4' });
  if (t.res === 'anti' && d < 2.3) v.labels.push({ p: [0, 0, 1.1], text: 'node — no bond', color: '#fca5a5' });
  if (t.res === 'none' && d < 2.3) v.labels.push({ p: [0, 0, 1.1], text: 'net overlap = 0', color: '#fca5a5' });
  let q = d > 2.6 ? 'Too far apart — the orbitals barely touch. Drag the slider to bring the nuclei closer.' : d < 1.25 ? 'Very close — in reality the nuclei would start repelling here. The real bond length is a balance.' : 'The orbitals overlap.';
  $('#ovText').innerHTML = `<p>${t.text}</p><p class="muted">${q}</p>`;
  v.dirty();
}

/* =====================================================================
   global navigation links
   ===================================================================== */
document.addEventListener('click', e => {
  const g = e.target.closest('[data-goto]'); if (!g) return;
  const p = g.dataset.goto.split(':');
  if (p[0] === 'orb') gotoOrbital(+p[1], p[2], p[3], p[4] || 'shape');
  else if (p[0] === 'hyb') gotoHybrid(p[1], p[2]);
  else if (p[0] === 'mol') gotoMol(p[1]);
  else if (p[0] === 'el') { showTab('table'); showElement(BY_SYM[p[1]].z); }
});

/* ---------- boot ---------- */
buildTable();
initElementDetail();
showElement(6);
initOrbitals();
initHybrid();
initMolecules();
initLearn();
