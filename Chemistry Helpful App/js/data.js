'use strict';
/* ===================== Element data ===================== */
const SYMBOLS = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr ' +
  'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu ' +
  'Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr ' +
  'Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' ');

const NAMES = ['Hydrogen','Helium','Lithium','Beryllium','Boron','Carbon','Nitrogen','Oxygen','Fluorine','Neon',
  'Sodium','Magnesium','Aluminium','Silicon','Phosphorus','Sulfur','Chlorine','Argon','Potassium','Calcium',
  'Scandium','Titanium','Vanadium','Chromium','Manganese','Iron','Cobalt','Nickel','Copper','Zinc',
  'Gallium','Germanium','Arsenic','Selenium','Bromine','Krypton','Rubidium','Strontium','Yttrium','Zirconium',
  'Niobium','Molybdenum','Technetium','Ruthenium','Rhodium','Palladium','Silver','Cadmium','Indium','Tin',
  'Antimony','Tellurium','Iodine','Xenon','Caesium','Barium','Lanthanum','Cerium','Praseodymium','Neodymium',
  'Promethium','Samarium','Europium','Gadolinium','Terbium','Dysprosium','Holmium','Erbium','Thulium','Ytterbium',
  'Lutetium','Hafnium','Tantalum','Tungsten','Rhenium','Osmium','Iridium','Platinum','Gold','Mercury',
  'Thallium','Lead','Bismuth','Polonium','Astatine','Radon','Francium','Radium','Actinium','Thorium',
  'Protactinium','Uranium','Neptunium','Plutonium','Americium','Curium','Berkelium','Californium','Einsteinium','Fermium',
  'Mendelevium','Nobelium','Lawrencium','Rutherfordium','Dubnium','Seaborgium','Bohrium','Hassium','Meitnerium','Darmstadtium',
  'Roentgenium','Copernicium','Nihonium','Flerovium','Moscovium','Livermorium','Tennessine','Oganesson'];

const MASSES = [1.008,4.0026,6.94,9.0122,10.81,12.011,14.007,15.999,18.998,20.180,
  22.990,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,
  44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,
  69.723,72.630,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,
  92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,
  121.76,127.60,126.90,131.29,132.91,137.33,138.91,140.12,140.91,144.24,
  145,150.36,151.96,157.25,158.93,162.50,164.93,167.26,168.93,173.05,
  174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,
  204.38,207.2,208.98,209,210,222,223,226,227,232.04,
  231.04,238.03,237,244,243,247,247,251,252,257,
  258,259,266,267,268,269,270,269,278,281,
  282,285,286,289,290,293,294,294];

const EN = [2.20,null,0.98,1.57,2.04,2.55,3.04,3.44,3.98,null,
  0.93,1.31,1.61,1.90,2.19,2.58,3.16,null,0.82,1.00,
  1.36,1.54,1.63,1.66,1.55,1.83,1.88,1.91,1.90,1.65,
  1.81,2.01,2.18,2.55,2.96,3.00,0.82,0.95,1.22,1.33,
  1.6,2.16,1.9,2.2,2.28,2.20,1.93,1.69,1.78,1.96,
  2.05,2.1,2.66,2.6,0.79,0.89,1.10,1.12,1.13,1.14,
  1.13,1.17,1.2,1.2,1.1,1.22,1.23,1.24,1.25,1.1,
  1.27,1.3,1.5,2.36,1.9,2.2,2.20,2.28,2.54,2.00,
  1.62,1.87,2.02,2.0,2.2,2.2,0.7,0.9,1.1,1.3,
  1.5,1.38,1.36,1.28,1.13,1.28,1.3,1.3,1.3,1.3,
  1.3,1.3,1.3,null,null,null,null,null,null,null,
  null,null,null,null,null,null,null,null];

/* Elements most relevant to organic chemistry */
const ORGANIC = new Set(['H','B','C','N','O','F','Si','P','S','Cl','Br','I']);

/* ===================== Electron configuration ===================== */
const AUFBAU = ['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'];
const CAP = { s: 2, p: 6, d: 10, f: 14 };
const NORB = { s: 1, p: 3, d: 5, f: 7 };
/* Known exceptions to the simple Aufbau order (changes applied to the Aufbau result) */
const EXC = {
  24: { '4s': -1, '3d': 1 }, 29: { '4s': -1, '3d': 1 },
  41: { '5s': -1, '4d': 1 }, 42: { '5s': -1, '4d': 1 }, 44: { '5s': -1, '4d': 1 }, 45: { '5s': -1, '4d': 1 },
  46: { '5s': -2, '4d': 2 }, 47: { '5s': -1, '4d': 1 },
  57: { '4f': -1, '5d': 1 }, 58: { '4f': -1, '5d': 1 }, 64: { '4f': -1, '5d': 1 },
  78: { '6s': -1, '5d': 1 }, 79: { '6s': -1, '5d': 1 },
  89: { '5f': -1, '6d': 1 }, 90: { '5f': -2, '6d': 2 }, 91: { '5f': -1, '6d': 1 }, 92: { '5f': -1, '6d': 1 },
  93: { '5f': -1, '6d': 1 }, 96: { '5f': -1, '6d': 1 }, 103: { '6d': -1, '7p': 1 }
};
const NOBLE = [2, 10, 18, 36, 54, 86];

function configMap(z, withExceptions = true) {
  let left = z; const m = {};
  for (const s of AUFBAU) { if (left <= 0) break; const c = Math.min(left, CAP[s[1]]); m[s] = c; left -= c; }
  if (withExceptions && EXC[z]) for (const k in EXC[z]) m[k] = (m[k] || 0) + EXC[z][k];
  return m;
}
function configList(z) { const m = configMap(z); return AUFBAU.filter(s => m[s] > 0).map(s => [s, m[s]]); }

function nobleCore(z) { let c = 0; for (const n of NOBLE) if (n < z) c = n; return c; }

/* ===================== Periodic table layout ===================== */
const PERIOD_START = [1, 3, 11, 19, 37, 55, 87];
function layout(z) {
  if (z >= 57 && z <= 71) return { period: 6, group: null, row: 9, col: z - 57 + 3 };
  if (z >= 89 && z <= 103) return { period: 7, group: null, row: 10, col: z - 89 + 3 };
  let p = 0; for (let i = 0; i < 7; i++) if (z >= PERIOD_START[i]) p = i + 1;
  const idx = z - PERIOD_START[p - 1] + 1;
  let g;
  if (p === 1) g = z === 1 ? 1 : 18;
  else if (p <= 3) g = idx <= 2 ? idx : idx + 10;
  else if (p <= 5) g = idx;
  else g = idx <= 2 ? idx : idx - 14;
  return { period: p, group: g, row: p, col: g };
}
function category(z, L) {
  const has = a => a.includes(z);
  if (has([3, 11, 19, 37, 55, 87])) return 'alkali';
  if (has([4, 12, 20, 38, 56, 88])) return 'alkaline';
  if (has([2, 10, 18, 36, 54, 86, 118])) return 'noble';
  if (has([9, 17, 35, 53, 85, 117])) return 'halogen';
  if (z >= 57 && z <= 71) return 'lanthanide';
  if (z >= 89 && z <= 103) return 'actinide';
  if (has([5, 14, 32, 33, 51, 52])) return 'metalloid';
  if (has([1, 6, 7, 8, 15, 16, 34])) return 'nonmetal';
  if (L.group >= 3 && L.group <= 12) return 'transition';
  return 'post';
}
const CAT_NAMES = {
  alkali: 'Alkali metal', alkaline: 'Alkaline earth metal', noble: 'Noble gas', halogen: 'Halogen',
  lanthanide: 'Lanthanide', actinide: 'Actinide', metalloid: 'Metalloid', nonmetal: 'Reactive nonmetal',
  transition: 'Transition metal', post: 'Post-transition metal'
};

const ELEMENTS = [null];
const BY_SYM = {};
for (let z = 1; z <= 118; z++) {
  const L = layout(z);
  const cat = category(z, L);
  let block;
  if (cat === 'lanthanide' || cat === 'actinide') block = 'f';
  else if (z === 2 || L.group <= 2) block = 's';
  else if (L.group >= 13) block = 'p';
  else block = 'd';
  const el = { z, sym: SYMBOLS[z - 1], name: NAMES[z - 1], mass: MASSES[z - 1], en: EN[z - 1], ...L, cat, block };
  ELEMENTS.push(el); BY_SYM[el.sym] = el;
}

/* CPK-ish colours for atoms in 3D views */
const ATOM_COLORS = {
  H: [235, 238, 245], C: [120, 124, 132], N: [70, 100, 245], O: [235, 45, 45], F: [130, 220, 90], Cl: [40, 220, 60],
  Br: [170, 50, 45], I: [150, 30, 160], S: [240, 220, 60], P: [255, 140, 20], B: [255, 170, 170], Si: [220, 190, 150], Be: [190, 255, 0], Xe: [70, 170, 190]
};

/* ===================== Organic-chemistry bonding notes ===================== */
const ORG_INFO = {
  H: {
    pattern: '1 bond · 0 lone pairs',
    summary: 'Hydrogen has a single electron in its 1s orbital. It forms exactly <b>one σ bond</b> by overlapping its 1s orbital with an orbital of another atom. A sphere has no "sideways" lobes, so hydrogen <b>can never form π bonds</b> and it <b>never hybridizes</b>.',
    points: ['C–H bonds are σ bonds: C(sp³/sp²/sp) + H(1s).', 'O–H and N–H bonds are polar (O and N are more electronegative) → hydrogen bonding.', 'Acidic H in carboxylic acids, alcohols, terminal alkynes (sp C–H is more acidic because sp has 50% s-character).'],
    hybs: [], mols: ['h2', 'ch4', 'h2o']
  },
  C: {
    pattern: '4 bonds · 0 lone pairs',
    summary: 'Carbon has 4 valence electrons (2s² 2p²). Its ground state has only 2 unpaired electrons, yet carbon always forms <b>4 bonds</b>. Hybridization explains this: one 2s and some 2p orbitals mix into equivalent hybrid orbitals.',
    points: ['<b>sp³</b> — 4 single bonds (4 σ). Tetrahedral, 109.5°. Alkanes, CH₃ groups, alcohol carbons.', '<b>sp²</b> — one double bond (3 σ + 1 π). Trigonal planar, 120°. Alkenes, C=O, benzene, carbocations.', '<b>sp</b> — a triple bond or two double bonds (2 σ + 2 π). Linear, 180°. Alkynes, nitriles, CO₂.'],
    hybs: ['sp3', 'sp2', 'sp'], mols: ['ch4', 'c2h6', 'c2h4', 'c2h2', 'benzene', 'ch3plus']
  },
  N: {
    pattern: '3 bonds · 1 lone pair (or 4 bonds & + charge)',
    summary: 'Nitrogen has 5 valence electrons (2s² 2p³). It forms <b>3 bonds</b> and keeps <b>1 lone pair</b>. The lone pair occupies a hybrid orbital and is why amines are bases and nucleophiles.',
    points: ['<b>sp³</b> — amines, NH₃ (trigonal pyramidal, ~107°).', '<b>sp²</b> — imines C=N, pyridine. (Amide N is also sp² because its lone pair is delocalized.)', '<b>sp</b> — nitriles C≡N, N₂.', 'Ammonium (NH₄⁺): 4 bonds, 0 lone pairs, + charge.'],
    hybs: ['sp3', 'sp2', 'sp'], mols: ['nh3', 'hcn', 'n2']
  },
  O: {
    pattern: '2 bonds · 2 lone pairs',
    summary: 'Oxygen has 6 valence electrons (2s² 2p⁴). It forms <b>2 bonds</b> and keeps <b>2 lone pairs</b>. Very electronegative → polar bonds (C–O, O–H).',
    points: ['<b>sp³</b> — water, alcohols, ethers (bent, ~104.5°).', '<b>sp²</b> — carbonyl oxygen in C=O (aldehydes, ketones, acids, esters).', 'Lone pairs make O a hydrogen-bond acceptor and a Lewis base.'],
    hybs: ['sp3', 'sp2'], mols: ['h2o', 'ch3oh', 'h2co', 'co2']
  },
  F: {
    pattern: '1 bond · 3 lone pairs',
    summary: 'Fluorine has 7 valence electrons (2s² 2p⁵) and needs one more: it forms <b>one σ bond</b> and keeps <b>3 lone pairs</b>. Most electronegative element. Usually treated as sp³ (4 electron domains).',
    points: ['C–F is the strongest single bond to carbon.', 'Strong electron-withdrawing (inductive) effect.'],
    hybs: ['sp3'], mols: ['hf', 'bf3']
  },
  Cl: {
    pattern: '1 bond · 3 lone pairs',
    summary: 'Chlorine (3s² 3p⁵) behaves like fluorine: <b>one σ bond, 3 lone pairs</b>, using n = 3 orbitals that are bigger and more diffuse. Usually treated as sp³.',
    points: ['Alkyl chlorides: C–Cl is polar; Cl⁻ is a good leaving group (S<sub>N</sub>1 / S<sub>N</sub>2).', 'Can expand its octet with very electronegative partners (ClF₃, sp³d) — rare in organic chemistry.'],
    hybs: ['sp3'], mols: ['ch3cl']
  },
  Br: {
    pattern: '1 bond · 3 lone pairs',
    summary: 'Bromine (4s² 4p⁵): <b>one σ bond, 3 lone pairs</b>. The n = 4 orbitals are large, so C–Br bonds are longer and weaker than C–Cl.',
    points: ['Br⁻ is an excellent leaving group.', 'Br₂ adds across C=C double bonds (the π electrons attack Br₂).'],
    hybs: ['sp3'], mols: ['ch3cl']
  },
  I: {
    pattern: '1 bond · 3 lone pairs',
    summary: 'Iodine (5s² 5p⁵): <b>one σ bond, 3 lone pairs</b>. Huge, diffuse orbitals → C–I is the weakest carbon–halogen bond and I⁻ the best halide leaving group.',
    points: ['Overlap between a small C orbital and a big I orbital is poor → weak bond.'],
    hybs: ['sp3'], mols: ['ch3cl']
  },
  S: {
    pattern: '2 bonds · 2 lone pairs (like O)',
    summary: 'Sulfur sits below oxygen (3s² 3p⁴) and usually behaves like it: <b>2 bonds + 2 lone pairs</b> (thiols R–SH, sulfides R–S–R). Being in period 3 it can also form more bonds (sulfoxides, sulfones, SF₆).',
    points: ['Thiols are more acidic than alcohols; S is a great nucleophile (big, polarizable).', 'S rarely forms strong π bonds with C (3p–2p overlap is poor).'],
    hybs: ['sp3', 'sp3d2'], mols: ['h2o']
  },
  P: {
    pattern: '3 bonds · 1 lone pair (like N) or 5 bonds',
    summary: 'Phosphorus sits below nitrogen (3s² 3p³): phosphines PR₃ have <b>3 bonds + 1 lone pair</b>. In phosphates and the Wittig reagent P has 4–5 bonds.',
    points: ['PPh₃ is a common nucleophile/ligand (Wittig, Mitsunobu, Appel).', 'PCl₅ is the classic sp³d example.'],
    hybs: ['sp3', 'sp3d'], mols: ['nh3']
  },
  B: {
    pattern: '3 bonds · 0 lone pairs · EMPTY p orbital',
    summary: 'Boron has only 3 valence electrons (2s² 2p¹). It forms <b>3 σ bonds</b> using sp² hybrids and is left with an <b>empty 2p orbital</b>. That empty orbital makes boron compounds strong <b>Lewis acids</b> (electron-pair acceptors).',
    points: ['BF₃, BH₃ — trigonal planar, 120°.', 'Hydroboration: the empty p orbital of BH₃ accepts the π electrons of an alkene.', 'With a 4th group (BH₄⁻, BF₄⁻) boron becomes sp³ and negatively charged.'],
    hybs: ['sp2'], mols: ['bf3']
  },
  Si: {
    pattern: '4 bonds · 0 lone pairs (like C)',
    summary: 'Silicon is below carbon (3s² 3p²) and also forms <b>4 bonds</b>, almost always <b>sp³</b>. Its big 3p orbitals overlap poorly sideways, so Si almost never forms stable π bonds.',
    points: ['Silyl protecting groups (TMS, TBS) on alcohols.', 'Si–O and Si–F bonds are very strong (TBAF removes silyl groups).'],
    hybs: ['sp3'], mols: ['ch4']
  },
  Li: { pattern: '1 valence electron', summary: 'Lithium (2s¹) forms organolithium reagents such as n-BuLi. The C–Li bond is extremely polar, so the carbon behaves like a carbanion: a strong base and nucleophile.', points: [], hybs: [], mols: [] },
  Na: { pattern: '1 valence electron', summary: 'Sodium (3s¹) gives away its electron easily → Na⁺. Used as NaH, NaOH, NaOEt, NaBH₄ and in Birch reductions (Na/NH₃).', points: [], hybs: [], mols: [] },
  Mg: { pattern: '2 valence electrons', summary: 'Magnesium (3s²) forms Grignard reagents R–Mg–X. Like organolithiums, the carbon bonded to Mg acts as a carbanion nucleophile (attacks C=O).', points: [], hybs: [], mols: [] }
};

const GENERIC_INFO = {
  alkali: 'Has a single electron in its outer <b>ns</b> orbital, which it loses very easily → forms <b>+1 ions</b> and ionic compounds. No hybridization or π bonding in everyday chemistry.',
  alkaline: 'Has 2 electrons in its outer <b>ns</b> orbital → usually forms <b>+2 ions</b> and ionic compounds.',
  noble: 'Its valence shell is completely full (ns² np⁶ — or 1s² for He). No unpaired electrons and no empty low-energy orbitals → it almost never forms bonds (Xe and Kr can bond to F and O).',
  halogen: 'Has 7 valence electrons (ns² np⁵) — one short of a full shell. Forms one σ bond and keeps 3 lone pairs, or gains an electron to become X⁻.',
  transition: 'Its valence electrons are in the <b>(n−1)d</b> and <b>ns</b> orbitals. Partially filled d orbitals let transition metals bind many ligands (coordination complexes), change oxidation states and act as catalysts (Pd cross-couplings, Pt/Ni hydrogenation, Fe, Cu…). Their bonding is usually described with d-orbital / ligand-field ideas rather than sp hybrids.',
  lanthanide: 'f-block element: electrons are filling the <b>4f</b> orbitals, which are buried deep inside the atom. Chemistry is dominated by +3 ions; f orbitals barely take part in bonding.',
  actinide: 'f-block element: electrons are filling the <b>5f</b> (and 6d) orbitals. Radioactive; chemistry often involves several oxidation states.',
  metalloid: 'Intermediate between metals and nonmetals. Uses ns and np valence orbitals, often forming covalent bonds with sp³-like geometry.',
  nonmetal: 'Uses its ns and np valence orbitals to form covalent bonds, often with hybridization.',
  post: 'A p-block metal. Uses ns and np valence electrons; forms both ionic and covalent compounds.'
};
