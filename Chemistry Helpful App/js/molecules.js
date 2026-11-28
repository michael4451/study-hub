'use strict';
/* =====================================================================
   Molecule definitions + automatic orbital / bond analysis
   ===================================================================== */
const VALENCE = { H: 1, Be: 2, B: 3, C: 4, N: 5, O: 6, F: 7, Cl: 7, Br: 7, I: 7, S: 6, P: 5, Si: 4 };
const PERIOD_OF = sym => BY_SYM[sym].period;

/* place a substituent: from center, along direction at angle alpha (deg) from axis, azimuth phi */
const at = (c, axis, len, alpha, phi) => V3.add(c, V3.mul(V3.cone(axis, alpha, phi), len));
const ring = (n, r, z = 0, off = 0) => Array.from({ length: n }, (_, k) => [r * Math.cos((k * 360 / n + off) * Math.PI / 180), r * Math.sin((k * 360 / n + off) * Math.PI / 180), z]);
const TET = 109.47, TETA = 180 - 109.47;

function defs() {
  const M = [];
  // ---------- basics
  M.push({ id: 'h2', grp: 'Basics', name: 'Hydrogen', formula: 'H₂', atoms: [['H', [-0.37, 0, 0]], ['H', [0.37, 0, 0]]], bonds: [[0, 1, 1]],
    desc: 'The simplest bond: two 1s orbitals overlap head-on → one σ bond. No hybridization needed.' });
  M.push({ id: 'hf', grp: 'Basics', name: 'Hydrogen fluoride', formula: 'HF', atoms: [['F', [0, 0, 0]], ['H', [0.92, 0, 0]]], bonds: [[0, 1, 1]],
    desc: 'H(1s) overlaps an orbital of F → σ bond. F keeps 3 lone pairs. The bond is very polar: F pulls the electrons toward itself.' });
  // ---------- sp3
  const tet = [[0, 0, 1], V3.cone([0, 0, -1], TETA, 0), V3.cone([0, 0, -1], TETA, 120), V3.cone([0, 0, -1], TETA, 240)];
  M.push({ id: 'ch4', grp: 'sp³ — single bonds', name: 'Methane', formula: 'CH₄', atoms: [['C', [0, 0, 0]], ...tet.map(d => ['H', V3.mul(d, 1.09)])], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
    desc: 'Carbon mixes 2s + three 2p into four sp³ hybrids pointing to the corners of a tetrahedron (109.5°). Each overlaps an H 1s → 4 identical σ bonds.' });
  M.push({ id: 'nh3', grp: 'sp³ — single bonds', name: 'Ammonia', formula: 'NH₃', atoms: [['N', [0, 0, 0]], ...[0, 120, 240].map(p => ['H', at([0, 0, 0], [0, 0, -1], 1.01, 68, p)])], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
    desc: 'N is sp³: 3 hybrids make σ bonds to H and the 4th holds the lone pair (purple). The lone pair pushes the H atoms down → pyramidal shape, ~107°.' });
  M.push({ id: 'h2o', grp: 'sp³ — single bonds', name: 'Water', formula: 'H₂O', atoms: [['O', [0, 0, 0]], ['H', [0.757, -0.586, 0]], ['H', [-0.757, -0.586, 0]]], bonds: [[0, 1, 1], [0, 2, 1]],
    desc: 'O is sp³: two hybrids bond to H, two hold lone pairs. 4 electron domains, but only 2 atoms → bent shape, ~104.5°.' });
  const C1 = [-0.77, 0, 0], C2 = [0.77, 0, 0];
  M.push({ id: 'c2h6', grp: 'sp³ — single bonds', name: 'Ethane', formula: 'C₂H₆', atoms: [['C', C1], ['C', C2], ...[0, 120, 240].map(p => ['H', at(C1, [-1, 0, 0], 1.09, TETA, p)]), ...[0, 120, 240].map(p => ['H', at(C2, [1, 0, 0], 1.09, TETA, p)])],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]],
    desc: 'Both carbons are sp³. The C–C bond is sp³–sp³ σ overlap: cylindrically symmetric, so the two CH₃ groups can rotate freely.' });
  const CO = [1.43, 0, 0];
  M.push({ id: 'ch3oh', grp: 'sp³ — single bonds', name: 'Methanol', formula: 'CH₃OH', atoms: [['C', [0, 0, 0]], ['O', CO], ...[0, 120, 240].map(p => ['H', at([0, 0, 0], [-1, 0, 0], 1.09, TETA, p)]), ['H', at(CO, [1, 0, 0], 0.96, 71.5, 0)]],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1]],
    desc: 'C and O are both sp³. The O has two lone pairs, which is why alcohols are H-bond acceptors and weak bases.' });
  M.push({ id: 'ch3cl', grp: 'sp³ — single bonds', name: 'Chloromethane', formula: 'CH₃Cl', atoms: [['C', [0, 0, 0]], ['Cl', [1.78, 0, 0]], ...[0, 120, 240].map(p => ['H', at([0, 0, 0], [-1, 0, 0], 1.09, TETA, p)])],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
    desc: 'C(sp³)–Cl σ bond. Cl uses n = 3 orbitals, which are bigger → longer bond. Cl keeps 3 lone pairs and leaves as Cl⁻ in substitution reactions.' });
  // ---------- sp2
  M.push({ id: 'c2h4', grp: 'sp² — double bonds', name: 'Ethene (ethylene)', formula: 'C₂H₄', atoms: [['C', [-0.67, 0, 0]], ['C', [0.67, 0, 0]], ['H', [-1.21, 0.935, 0]], ['H', [-1.21, -0.935, 0]], ['H', [1.21, 0.935, 0]], ['H', [1.21, -0.935, 0]]],
    bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]],
    desc: 'Each C is sp²: 3 hybrids in a plane (120°) make σ bonds; the leftover 2p orbitals stand up, parallel, and overlap side-by-side → the π bond. C=C = 1 σ + 1 π. Twisting would break the π overlap → no rotation.' });
  M.push({ id: 'h2co', grp: 'sp² — double bonds', name: 'Formaldehyde', formula: 'H₂C=O', atoms: [['C', [0, 0, 0]], ['O', [1.21, 0, 0]], ['H', [-0.566, 0.943, 0]], ['H', [-0.566, -0.943, 0]]],
    bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1]],
    desc: 'The carbonyl group. C is sp² (3 σ bonds); O is sp² too (1 σ bond + 2 lone pairs in the plane). Their p orbitals form the C=O π bond, polarised toward O → C is electrophilic.' });
  M.push({ id: 'propene', grp: 'sp² — double bonds', name: 'Propene', formula: 'CH₂=CH–CH₃', atoms: [['C', [-0.67, 1.16, 0]], ['C', [0, 0, 0]], ['C', [1.5, 0, 0]], ['H', [-0.13, 2.095, 0]], ['H', [-1.75, 1.16, 0]], ['H', [-0.545, -0.944, 0]], ...[0, 120, 240].map(p => ['H', at([1.5, 0, 0], [1, 0, 0], 1.09, TETA, p)])],
    bonds: [[0, 1, 2], [1, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [2, 6, 1], [2, 7, 1], [2, 8, 1]],
    desc: 'Mixed hybridization in one molecule: the two alkene carbons are sp², the CH₃ carbon is sp³. Every atom decides its own hybridization from its own electron domains.' });
  M.push({ id: 'ch3plus', grp: 'sp² — double bonds', name: 'Methyl cation', formula: 'CH₃⁺', atoms: [['C', [0, 0, 0], { q: 1 }], ...ring(3, 1.09).map(p => ['H', p])], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
    desc: 'A carbocation: C has only 3 bonds and no lone pair → sp², flat, with an EMPTY 2p orbital (grey). Nucleophiles attack that empty p orbital (S<sub>N</sub>1, E1).' });
  M.push({ id: 'bf3', grp: 'sp² — double bonds', name: 'Boron trifluoride', formula: 'BF₃', atoms: [['B', [0, 0, 0]], ...ring(3, 1.31, 0, 90).map(p => ['F', p])], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
    desc: 'B has 3 valence electrons → 3 σ bonds from sp² hybrids and an EMPTY 2p orbital. That empty orbital accepts an electron pair → BF₃ is a classic Lewis acid.' });
  const bz = ring(6, 1.39), bh = ring(6, 2.48);
  M.push({ id: 'benzene', grp: 'sp² — double bonds', name: 'Benzene', formula: 'C₆H₆', atoms: [...bz.map(p => ['C', p]), ...bh.map(p => ['H', p])],
    bonds: [[0, 1, 'ar'], [1, 2, 'ar'], [2, 3, 'ar'], [3, 4, 'ar'], [4, 5, 'ar'], [5, 0, 'ar'], ...[0, 1, 2, 3, 4, 5].map(k => [k, k + 6, 1])], ring: [0, 1, 2, 3, 4, 5],
    desc: 'All 6 C are sp². The six parallel 2p orbitals overlap all the way round the ring, forming one continuous π cloud above and below the ring (delocalized, aromatic). 12 σ + 3 π.' });
  // ---------- sp
  M.push({ id: 'c2h2', grp: 'sp — triple bonds', name: 'Ethyne (acetylene)', formula: 'C₂H₂', atoms: [['C', [-0.6, 0, 0]], ['C', [0.6, 0, 0]], ['H', [-1.66, 0, 0]], ['H', [1.66, 0, 0]]], bonds: [[0, 1, 3], [0, 2, 1], [1, 3, 1]],
    desc: 'Each C is sp: 2 hybrids at 180° make σ bonds. Two leftover p orbitals on each C (at 90° to each other) form TWO π bonds. C≡C = 1 σ + 2 π, and the π clouds merge into a cylinder around the axis.' });
  M.push({ id: 'hcn', grp: 'sp — triple bonds', name: 'Hydrogen cyanide', formula: 'HC≡N', atoms: [['H', [-1.07, 0, 0]], ['C', [0, 0, 0]], ['N', [1.16, 0, 0]]], bonds: [[0, 1, 1], [1, 2, 3]],
    desc: 'The nitrile group. C and N are both sp. N uses one sp hybrid for the σ bond and one for its lone pair (pointing away). Two p–p π bonds complete the triple bond.' });
  M.push({ id: 'n2', grp: 'sp — triple bonds', name: 'Nitrogen', formula: 'N≡N', atoms: [['N', [-0.55, 0, 0]], ['N', [0.55, 0, 0]]], bonds: [[0, 1, 3]],
    desc: 'Each N is sp: one hybrid σ-bonds, the other holds a lone pair. 1 σ + 2 π — one of the strongest bonds known, which is why N₂ is so unreactive.' });
  M.push({ id: 'co2', grp: 'sp — triple bonds', name: 'Carbon dioxide', formula: 'O=C=O', atoms: [['O', [-1.16, 0, 0]], ['C', [0, 0, 0]], ['O', [1.16, 0, 0]]], bonds: [[0, 1, 2], [1, 2, 2]],
    desc: 'The central C is sp (2 σ bonds, linear). Its two leftover p orbitals point in DIFFERENT directions, so the two π bonds are perpendicular: one C=O π is vertical, the other horizontal. Each O is sp².' });
  return M;
}

function analyzeMolecule(def) {
  const atoms = def.atoms.map((a, i) => ({ i, el: a[0], pos: a[1], q: (a[2] && a[2].q) || 0, nb: [], bonds: [] }));
  const bonds = def.bonds.map(([a, b, o], k) => ({ k, a, b, order: o, comps: [] }));
  bonds.forEach(b => { atoms[b.a].nb.push(b.b); atoms[b.b].nb.push(b.a); atoms[b.a].bonds.push(b); atoms[b.b].bonds.push(b); });
  const count = {};
  atoms.forEach(at => {
    count[at.el] = (count[at.el] || 0) + 1; at.label = at.el + count[at.el];
    const bo = at.bonds.reduce((s, b) => s + (b.order === 'ar' ? 1.5 : b.order), 0);
    at.lp = Math.max(0, Math.round((VALENCE[at.el] - at.q - bo) / 2));
    at.sigma = at.nb.length;
    at.n = PERIOD_OF(at.el);
    at.dirs = at.nb.map(j => V3.norm(V3.sub(atoms[j].pos, at.pos)));
    if (at.el === 'H') { at.hyb = 's'; at.steric = 1; return; }
    at.steric = at.sigma + at.lp;
    at.hyb = at.steric >= 4 ? 'sp3' : at.steric === 3 ? 'sp2' : 'sp';
  });
  atoms.forEach(at => { if (count[at.el] === 1) at.label = at.el; });
  // ----- unhybridized p orbitals
  const nP = { sp: 2, sp2: 1, sp3: 0, s: 0 };
  const up = def.up || [0, 0, 1];
  const pending = [];
  atoms.forEach(at => {
    at.p = []; const k = nP[at.hyb];
    if (!k) return;
    if (k === 2) { at.p = V3.perp(at.dirs[0]); return; }
    if (at.dirs.length >= 2) {
      const nrm = V3.cross(at.dirs[0], at.dirs[1]);
      if (V3.len(nrm) > 1e-3) { let p = V3.norm(nrm); if (V3.dot(p, up) < 0) p = V3.mul(p, -1); at.p = [p]; return; }
    }
    pending.push(at);
  });
  for (let pass = 0; pass < 3; pass++) pending.forEach(at => {
    if (at.p.length) return;
    const b = at.bonds.find(b => b.order === 2 || b.order === 'ar') || at.bonds[0];
    const nbA = atoms[b.a === at.i ? b.b : b.a];
    if (nbA.p.length) { nbA._claim = nbA._claim || 0; at.p = [nbA.p[Math.min(nbA._claim, nbA.p.length - 1)]]; nbA._claim++; }
    else if (pass === 2) at.p = [V3.perp(at.dirs[0])[0]];
  });
  // ----- orbitals on each atom
  atoms.forEach(at => {
    at.orbs = [];
    if (at.el === 'H') { at.orbs.push({ kind: 's', occ: 'bond', to: at.nb[0], e: 1 }); return; }
    at.nb.forEach((j, ix) => at.orbs.push({ kind: 'hyb', dir: at.dirs[ix], occ: 'bond', to: j, e: 1 }));
    lonePairDirs(at).forEach(d => at.orbs.push({ kind: 'hyb', dir: d, occ: 'lp', e: 2 }));
    at.p.forEach(d => at.orbs.push({ kind: 'p', dir: d.slice(), occ: 'free', e: 0 }));
  });
  // ----- bonds: σ + π components
  const orbTo = (at, j) => at.orbs.findIndex(o => o.occ === 'bond' && o.to === j);
  bonds.forEach(b => {
    const A = atoms[b.a], B = atoms[b.b];
    b.comps.push({ type: 'σ', A: [b.a, orbTo(A, b.b)], B: [b.b, orbTo(B, b.a)] });
    const nPi = b.order === 'ar' ? 1 : b.order - 1;
    for (let k = 0; k < nPi; k++) {
      let best = null, bd = -1;
      A.orbs.forEach((oa, ia) => { if (oa.kind !== 'p' || oa.occ !== 'free') return;
        B.orbs.forEach((ob, ib) => { if (ob.kind !== 'p' || ob.occ !== 'free') return; const d = Math.abs(V3.dot(oa.dir, ob.dir)); if (d > bd) { bd = d; best = [ia, ib]; } }); });
      if (!best) continue;
      const oa = A.orbs[best[0]], ob = B.orbs[best[1]];
      if (b.order !== 'ar' && V3.dot(oa.dir, ob.dir) < 0) ob.dir = V3.mul(ob.dir, -1);
      if (b.order !== 'ar') { oa.occ = ob.occ = 'pi'; oa.e = ob.e = 1; }
      b.comps.push({ type: b.order === 'ar' ? 'π (delocalized)' : 'π', A: [b.a, best[0]], B: [b.b, best[1]], dir: oa.dir });
    }
  });
  if (def.ring) def.ring.forEach(i => atoms[i].orbs.forEach(o => { if (o.kind === 'p') { o.occ = 'pi'; o.e = 1; o.arom = true; } }));
  // left-over p orbitals: empty / lone pair
  atoms.forEach(at => {
    const used = at.orbs.reduce((s, o) => s + (o.occ === 'free' ? 0 : o.e), 0);
    let left = VALENCE[at.el] - at.q - used;
    at.orbs.forEach(o => { if (o.occ !== 'free') return; if (left >= 2) { o.occ = 'lp'; o.e = 2; left -= 2; } else if (left === 1) { o.occ = 'rad'; o.e = 1; left = 0; } else { o.occ = 'empty'; o.e = 0; } });
  });
  const nSigma = bonds.length;
  const nPi = bonds.reduce((s, b) => s + (b.order === 'ar' ? 0.5 : b.order - 1), 0);
  const nLP = atoms.reduce((s, a) => s + a.lp, 0);
  return { def, atoms, bonds, nSigma, nPi, nLP };
}

function lonePairDirs(at) {
  const k = at.dirs.length, L = at.lp, d = at.dirs;
  if (!L) return [];
  const sum = d.reduce((s, v) => V3.add(s, v), [0, 0, 0]);
  let out = [];
  if (at.hyb === 'sp3') {
    if (k === 3) out = [V3.norm(V3.mul(sum, -1))];
    else if (k === 2) {
      const b = V3.norm(V3.mul(sum, -1)), n = V3.norm(V3.cross(d[0], d[1]));
      out = [V3.norm(V3.add(V3.mul(b, 0.5774), V3.mul(n, 0.8165))), V3.norm(V3.sub(V3.mul(b, 0.5774), V3.mul(n, 0.8165)))];
    } else if (k === 1) out = [60, 180, 300].map(p => V3.cone(d[0], TET, p));
    else if (k === 0) out = [[0, 0, 1], ...[0, 120, 240].map(p => V3.cone([0, 0, -1], TETA, p))];
  } else if (at.hyb === 'sp2') {
    if (k === 2) out = [V3.norm(V3.mul(sum, -1))];
    else if (k === 1) {
      const u = V3.norm(V3.cross(at.p[0], d[0]));
      out = [V3.norm(V3.add(V3.mul(d[0], -0.5), V3.mul(u, 0.866))), V3.norm(V3.sub(V3.mul(d[0], -0.5), V3.mul(u, 0.866)))];
    }
  } else if (at.hyb === 'sp') {
    if (k === 1) out = [V3.mul(d[0], -1)];
  }
  return out.slice(0, L);
}

const MOLECULES = defs();
const MOL_BY_ID = Object.fromEntries(MOLECULES.map(m => [m.id, m]));
