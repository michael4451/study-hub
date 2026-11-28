// Authored study content — Chapters 1–7.  Markup: _2 / _{..} subscript, ^+ / ^{..} superscript, -> arrow, **bold**
OC_ADD(1, {
  mcq: [
    ['What is the hybridization of the carbon in a carbocation such as CH_3^+?', ['sp^2', 'sp^3', 'sp', 'p only — it is unhybridized'], 0, 'A carbocation has three groups and no lone pair, so carbon is sp^2 (trigonal planar, 120°) with an **empty p orbital** perpendicular to the plane.'],
    ['What is the hybridization of the carbon in a methyl anion, CH_3^−?', ['sp^3', 'sp^2', 'sp', 'dsp^2'], 0, 'Three bonds plus a lone pair = four electron groups -> sp^3, like the nitrogen in NH_3. Carbon radicals and carbocations are sp^2; carbanions are sp^3.'],
    ['Which bond is the shortest and strongest?', ['C≡C in ethyne', 'C=C in ethene', 'C–C in ethane', 'All three are equal'], 0, 'More bonds between the atoms and more s character (sp: 50%) mean a shorter, stronger bond. Triple > double > single.'],
    ['Which C–H bond is the strongest?', ['sp C–H (in ethyne)', 'sp^2 C–H (in ethene)', 'sp^3 C–H (in ethane)', 'They are all the same'], 0, 'The more s character in the carbon orbital, the closer the electrons are to the nucleus: the bond is **shorter and stronger**.'],
    ['What is the formal charge on oxygen in H_3O^+?', ['+1', '0', '−1', '+2'], 0, 'Formal charge = valence e^− (6) − lone-pair e^− (2) − ½ bonding e^− (3) = +1.'],
    ['Why does water (104.5°) have a smaller bond angle than the tetrahedral 109.5°?', ['Lone pairs are more diffuse and push the bonding pairs closer together', 'Oxygen is sp^2 hybridized', 'Hydrogen bonding between molecules', 'O–H bonds are longer than C–H bonds'], 0, 'Oxygen is sp^3, but its two lone pairs occupy more space than bonding pairs, compressing the H–O–H angle. NH_3 (one lone pair) is 107.3°.'],
    ['Which molecule has a dipole moment of zero?', ['CCl_4', 'CH_3Cl', 'CH_2Cl_2', 'NH_3'], 0, 'In CCl_4 four identical bond dipoles point symmetrically from the tetrahedral carbon and cancel. Symmetry, not bond polarity, decides.'],
    ['A π bond is formed by…', ['side-to-side overlap of parallel p orbitals', 'end-on overlap of two sp^3 orbitals', 'overlap of an s orbital with a p orbital along the bond axis', 'overlap of two hybrid orbitals'], 0, 'σ bonds are cylindrically symmetrical (end-on overlap); π bonds come from side-to-side overlap of parallel p orbitals and are weaker than σ bonds.'],
    ['In molecular orbital theory, electrons in an antibonding MO…', ['detract from bonding', 'strengthen the bond', 'have lower energy than in the bonding MO', 'are always paired with bonding electrons'], 0, 'Two AOs combine into a lower-energy bonding MO and a higher-energy antibonding MO; antibonding electrons cancel out bonding.'],
    ['What is the hybridization of the nitrogen in HC≡N?', ['sp', 'sp^2', 'sp^3', 'Unhybridized'], 0, 'The nitrogen forms two π bonds (the triple bond), so it is sp with its lone pair in an sp orbital.'],
    ['Which bond is the most polar?', ['H–F', 'H–Cl', 'H–Br', 'H–I'], 0, 'Polarity tracks the electronegativity difference; F is the most electronegative element (4.0).'],
    ['The hybridization of C, N or O can be read from…', ['the number of π bonds it forms: 0 = sp^3, 1 = sp^2, 2 = sp', 'its number of lone pairs only', 'its formal charge', 'its row in the periodic table'], 0, 'This is the book’s shortcut. Exceptions: carbocations and carbon radicals are sp^2.'],
  ],
  cards: [
    ['Bond angles of sp^3, sp^2 and sp hybridized atoms', '109.5° (tetrahedral), 120° (trigonal planar), 180° (linear)'],
    ['Formal charge formula', 'valence electrons − (lone-pair electrons + ½ bonding electrons)'],
    ['Neutral C, N, O and halogens: bonds and lone pairs', 'C: 4 bonds, 0 LP · N: 3 bonds, 1 LP · O: 2 bonds, 2 LP · X: 1 bond, 3 LP'],
    ['Aufbau, Pauli, Hund', 'Fill lowest energy first; max two electrons with opposite spin per orbital; in degenerate orbitals, one electron each before pairing.'],
    ['Dipole moment of a bond', 'μ = e × d (size of the charge × distance between charges), in debyes (D)'],
  ],
});

OC_ADD(2, {
  mcq: [
    ['The stronger the acid, the…', ['weaker its conjugate base', 'stronger its conjugate base', 'larger its pK_a', 'smaller its K_a'], 0, 'Strong acids have small (or negative) pK_a values and weak, stable conjugate bases.'],
    ['Approximate pK_a of a carboxylic acid (RCOOH)?', ['5', '10', '16', '−2'], 0, 'Bruice’s four numbers to know: protonated alcohol ≈ −2, carboxylic acid ≈ 5, protonated amine ≈ 10, alcohol ≈ 15.'],
    ['Approximate pK_a of a protonated amine (RNH_3^+)?', ['10', '5', '−2', '36'], 0, 'RNH_3^+ ≈ 10. Compare an amine (RNH_2) acting as an acid: pK_a ≈ 40.'],
    ['An acid–base reaction favors formation of…', ['the weaker acid and weaker base', 'the stronger acid', 'the products, always', 'the species with the lower molecular weight'], 0, 'Equilibrium lies toward the weaker acid (higher pK_a). K_eq = 10^{(pK_a of product acid − pK_a of reactant acid)}.'],
    ['Which is the strongest acid?', ['HI', 'HBr', 'HCl', 'HF'], 0, 'Down a group, **size** dominates: the larger I^− spreads its charge over a bigger volume, making it the most stable (weakest) base.'],
    ['Across the second row, which is the strongest acid?', ['HF', 'H_2O', 'NH_3', 'CH_4'], 0, 'Across a row, **electronegativity** dominates: the more electronegative atom holds the negative charge best. pK_a: HF 3.2, H_2O 15.7, NH_3 36, CH_4 ~60.'],
    ['Why is CF_3COOH (pK_a 0.2) more acidic than CH_3COOH (4.76)?', ['Inductive electron withdrawal by F stabilizes the conjugate base', 'F donates electrons by resonance', 'CF_3COOH is a larger molecule', 'Hydrogen bonding to fluorine'], 0, 'Electron-withdrawing substituents pull electron density through σ bonds and stabilize the carboxylate. The effect falls off with distance.'],
    ['A compound with pK_a 5 is in a solution at pH 7. Mostly…', ['in its basic (deprotonated) form', 'in its acidic (protonated) form', 'exactly 50:50', 'it depends only on concentration'], 0, 'When pH > pK_a, the compound is mainly in its basic form. At pH = pK_a it is half dissociated (Henderson–Hasselbalch).'],
    ['Henderson–Hasselbalch equation:', ['pK_a = pH + log([HA]/[A^−])', 'pH = pK_a + log([HA]/[A^−])', 'K_a = [HA]/[H^+][A^−]', 'pH = −log K_a'], 0, 'Equivalent form: pH = pK_a + log([A^−]/[HA]).'],
    ['Which is the stronger acid: CH_3CH_2OH (pK_a ~16) or CH_3COOH (4.76)? Main reason?', ['Acetic acid — its conjugate base is stabilized by electron delocalization', 'Ethanol — its O–H bond is weaker', 'Acetic acid — it has more hydrogens', 'They are equally acidic'], 0, 'In acetate the negative charge is shared by two oxygens (delocalization), plus the inductive effect of the C=O oxygen.'],
    ['A Lewis acid is…', ['an electron-pair acceptor', 'a proton donor only', 'an electron-pair donor', 'any species with a lone pair'], 0, 'Lewis acids (e.g., BF_3, AlCl_3, ZnCl_2, FeBr_3) accept a pair of electrons; Lewis bases donate one.'],
    ['Buffer solutions resist pH change best when…', ['pH ≈ pK_a of the weak acid', 'pH is 7', 'only the acid form is present', 'the acid is strong'], 0, 'A buffer has comparable amounts of the weak acid and its conjugate base; it works within about ±1 pH unit of the pK_a.'],
  ],
  cards: [
    ['Four pK_a values to know cold (Bruice)', 'ROH_2^+ ≈ −2 · RCOOH ≈ 5 · RNH_3^+ ≈ 10 · ROH ≈ 15 (water 15.7)'],
    ['Factors that make the conjugate base more stable (stronger acid)', 'Size (down a group) > electronegativity (across a row); hybridization (sp > sp^2 > sp^3); inductive withdrawal; electron delocalization.'],
    ['K_eq of an acid–base reaction from pK_a values', 'K_eq = 10^{(pK_a product acid − pK_a reactant acid)}'],
    ['pK_a of ethyne, ammonia, ethene, ethane', '25 · 36 · 44 · 50 (sp C–H is the most acidic C–H)'],
  ],
});

OC_ADD(3, {
  mcq: [
    ['Systematic name of (CH_3)_2CHCH_2CH_3?', ['2-methylbutane', 'isopentane-2', '3-methylbutane', 'pentane'], 0, 'Longest chain = 4 carbons (butane); number from the end nearer the substituent -> methyl on C-2.'],
    ['Which has the highest boiling point?', ['butan-1-ol', 'diethyl ether', 'pentane', 'butanal'], 0, 'Alcohols hydrogen-bond. Despite similar molecular weights, butan-1-ol (117 °C) boils far above diethyl ether (35 °C) and pentane (36 °C).'],
    ['Among isomeric alkanes, branching…', ['lowers the boiling point', 'raises the boiling point', 'has no effect', 'raises the melting point always'], 0, 'Branched molecules have less surface area, weaker van der Waals (London) forces, and lower boiling points.'],
    ['A gauche interaction between two methyl groups in butane costs about…', ['0.87 kcal/mol (3.6 kJ/mol)', '0.1 kcal/mol', '3.0 kcal/mol', '9 kcal/mol'], 0, 'The anti conformer is the most stable; gauche is 0.87 kcal/mol higher because of steric strain.'],
    ['In the most stable chair of methylcyclohexane, the methyl group is…', ['equatorial', 'axial', 'in the boat position', 'either: they are equal in energy'], 0, 'An axial methyl suffers two 1,3-diaxial interactions (each equivalent to a gauche interaction), about 1.7 kcal/mol in total.'],
    ['Why is cyclohexane essentially strain-free in the chair conformation?', ['All bond angles ≈ 109.5° and all adjacent C–H bonds are staggered', 'It is planar', 'Its carbons are sp^2', 'It has no 1,3-diaxial hydrogens'], 0, 'The chair has no angle strain and no torsional strain. Cyclopropane, by contrast, has 60° angles and eclipsed bonds.'],
    ['trans-1,4-Dimethylcyclohexane: in its most stable chair the methyls are…', ['both equatorial', 'both axial', 'one axial, one equatorial', 'it cannot adopt a chair'], 0, 'For 1,4-disubstitution, trans = diequatorial or diaxial; diequatorial is far more stable.'],
    ['A tertiary (3°) carbon is bonded to…', ['three other carbons', 'three hydrogens', 'three heteroatoms', 'a triple bond'], 0, 'Classification counts carbon neighbors. For alcohols and alkyl halides, the carbon bearing the OH or X is the one classified.'],
    ['Which amine is tertiary?', ['(CH_3)_3N', '(CH_3)_3CNH_2', 'CH_3NHCH_3', 'CH_3NH_2'], 0, 'Amines are classified by the number of alkyl groups on **nitrogen**. (CH_3)_3CNH_2 is a primary amine even though its carbon is tertiary.'],
    ['Torsional strain comes from…', ['repulsion between bonding electrons of eclipsed bonds', 'deviation from ideal bond angles', 'bulky groups bumping into each other through space', 'ring flipping'], 0, 'Angle strain = bond-angle deviation; steric strain = groups too close in space; torsional strain = eclipsing.'],
    ['Solubility in water: a rule of thumb from the book is that one oxygen or nitrogen can bring about how many carbons into solution?', ['about 4', 'about 1', 'about 10', 'none'], 0, 'Roughly: an alcohol or amine with up to ~4 carbons per O or N is water-soluble; ethers somewhat less.'],
  ],
  cards: [
    ['Alkyl group names: (CH_3)_2CH–, (CH_3)_2CHCH_2–, CH_3CH_2CH(CH_3)–, (CH_3)_3C–', 'isopropyl · isobutyl · sec-butyl · tert-butyl'],
    ['Strain energy of an axial methyl (two 1,3-diaxial interactions)', '≈ 1.7 kcal/mol (7.2 kJ/mol); bigger groups prefer equatorial even more strongly.'],
    ['Order of intermolecular forces (strongest -> weakest)', 'ion–dipole > hydrogen bond > dipole–dipole > induced-dipole (London/van der Waals)'],
    ['Newman projection: staggered vs eclipsed', 'Staggered is lower in energy (no torsional strain); for butane the order is anti < gauche < eclipsed < fully eclipsed.'],
  ],
});

OC_ADD(4, {
  mcq: [
    ['A molecule with n asymmetric centers has at most how many stereoisomers?', ['2^n', 'n^2', '2n', 'n!'], 0, 'Fewer if there is a meso compound (internal mirror plane).'],
    ['Enantiomers have…', ['identical physical properties except the direction they rotate plane-polarized light', 'different boiling points', 'different melting points', 'different solubilities in water'], 0, 'Enantiomers differ only in their interaction with other chiral things: polarized light, chiral reagents, enzymes.'],
    ['Diastereomers are stereoisomers that…', ['are not mirror images', 'are non-superimposable mirror images', 'interconvert by bond rotation', 'differ in connectivity'], 0, 'Diastereomers (including cis/trans isomers) have different physical and chemical properties.'],
    ['A meso compound…', ['has asymmetric centers but is achiral', 'is a racemic mixture', 'rotates light strongly', 'has only one asymmetric center'], 0, 'An internal plane of symmetry makes it superimposable on its mirror image, so it is optically inactive.'],
    ['Assigning R/S: if the lowest-priority group points toward you and 1->2->3 runs clockwise, the configuration is…', ['S', 'R', 'meso', 'cannot be determined'], 0, 'With the lowest priority toward the viewer, reverse the answer you read: clockwise -> S.'],
    ['Highest Cahn–Ingold–Prelog priority?', ['–OH', '–CH_2OH', '–CH=CH_2', '–CH(CH_3)_2'], 0, 'Priority goes by atomic number at the first point of difference: O (8) beats C (6).'],
    ['A racemic mixture has an observed specific rotation of…', ['0°', 'twice that of one enantiomer', 'the same as the (+) enantiomer', 'undefined'], 0, 'Equal amounts of the two enantiomers cancel each other’s rotation.'],
    ['Enantiomeric excess when a sample is 75% (R) and 25% (S)?', ['50%', '75%', '25%', '100%'], 0, 'ee = %major − %minor = 75 − 25 = 50%. It also equals observed rotation ÷ specific rotation of the pure enantiomer.'],
    ['Is the sign of rotation (+/−) predictable from R/S?', ['No — they are unrelated; it must be measured', 'Yes, R is always (+)', 'Yes, S is always (+)', 'Only for compounds with one asymmetric center'], 0, 'R/S is a naming convention for spatial arrangement; (+)/(−) is an experimental property.'],
    ['Which is the (E) isomer?', ['the higher-priority groups on each sp^2 carbon are on opposite sides', 'the higher-priority groups are on the same side', 'the two hydrogens are on the same side', 'any trans alkene'], 0, 'E = entgegen (opposite), Z = zusammen (together), using CIP priorities.'],
    ['How are constitutional isomers different from stereoisomers?', ['Atoms are connected differently', 'Same connectivity, different spatial arrangement', 'They are mirror images', 'They differ in molecular formula'], 0, 'Constitutional (structural) isomers have the same formula but different connectivity.'],
    ['cis-1,2-Dimethylcyclohexane is…', ['a meso compound', 'chiral and optically active', 'identical to the trans isomer', 'a constitutional isomer of trans'], 0, 'It has two asymmetric centers, but its two rapidly interconverting chairs are mirror images; it is achiral (meso-like).'],
  ],
  cards: [
    ['Asymmetric center (chirality center)', 'An atom bonded to four different groups.'],
    ['Specific rotation', '[α] = α / (l × c): observed rotation ÷ (path length in dm × concentration in g/mL)'],
    ['Switching two groups on an asymmetric center…', 'converts R to S (and vice versa).'],
    ['Fischer projection rule', 'Horizontal bonds point toward the viewer, vertical bonds away. Rotating 180° in the plane keeps the configuration; 90° inverts it.'],
  ],
});

OC_ADD(5, {
  mcq: [
    ['Degrees of unsaturation in C_6H_{10}?', ['2', '1', '3', '4'], 0, 'Saturated C_6 = C_6H_{14}; (14 − 10)/2 = 2: two rings, two π bonds, or one of each.'],
    ['A nucleophile is…', ['electron-rich and attacks an electron-deficient center', 'electron-poor and accepts electrons', 'always negatively charged', 'always a carbocation'], 0, 'Nucleophiles have a lone pair or π bond (they need not be charged: H_2O, alkenes). Electrophiles are electron-deficient.'],
    ['Curved arrows show movement of…', ['electrons, from the nucleophile (electron source) to the electrophile', 'atoms', 'protons, toward the base', 'positive charge'], 0, 'Arrow tail at the electrons (lone pair or bond); head where they end up.'],
    ['Most stable alkene?', ['2,3-dimethylbut-2-ene (tetrasubstituted)', 'cis-but-2-ene', 'trans-but-2-ene', 'but-1-ene'], 0, 'More alkyl substituents on the sp^2 carbons = more stable (hyperconjugation). trans beats cis because of steric strain.'],
    ['ΔG° < 0 for a reaction means…', ['K_eq > 1; products are favored at equilibrium', 'the reaction is fast', 'the reaction is endothermic', 'the activation energy is small'], 0, 'Thermodynamics (ΔG°) tells you where equilibrium lies, not how fast you get there. Rate depends on ΔG^‡.'],
    ['The Hammond postulate says that the transition state is more similar in structure to…', ['the species it is closer to in energy', 'always the reactants', 'always the products', 'the most stable intermediate'], 0, 'For an endergonic step (like carbocation formation) the TS resembles the product (the carbocation), so more stable carbocations form faster.'],
    ['Order of carbocation stability:', ['3° > 2° > 1° > methyl', 'methyl > 1° > 2° > 3°', '2° > 3° > 1° > methyl', 'all equal'], 0, 'Alkyl groups stabilize the positive charge by hyperconjugation (donation from adjacent C–H/C–C σ bonds).'],
    ['The rate-determining step is…', ['the step with the highest-energy transition state', 'always the first step', 'the most exergonic step', 'the step that forms the product'], 0, 'On a reaction coordinate diagram, the highest peak controls the overall rate.'],
    ['A catalyst…', ['lowers ΔG^‡ without changing ΔG° or K_eq', 'shifts the equilibrium toward products', 'makes ΔG° more negative', 'is consumed in the reaction'], 0, 'A catalyst provides a lower-energy pathway; it speeds both forward and reverse reactions equally.'],
    ['ΔG° = ΔH° − TΔS°. A reaction that forms two molecules from one has…', ['positive ΔS° (favored by higher T)', 'negative ΔS°', 'ΔS° = 0', 'ΔH° = 0'], 0, 'More molecules = more freedom of motion = higher entropy.'],
    ['An intermediate differs from a transition state in that it…', ['sits in an energy minimum and has a finite lifetime', 'is the highest-energy point', 'has partially formed bonds', 'can never be observed'], 0, 'Transition states are energy maxima with partial bonds; intermediates (e.g., carbocations) are local minima.'],
  ],
  cards: [
    ['Degree of unsaturation formula', '(2C + 2 + N − H − X) / 2'],
    ['Heat of hydrogenation and alkene stability', 'The more stable alkene releases less heat on hydrogenation.'],
    ['Rate constant and temperature', 'Arrhenius: k = A e^{−Ea/RT}. Rough rule: rate doubles for each 10 °C rise.'],
    ['Thermodynamic vs kinetic stability', 'Thermodynamic: ΔG° (relative energies). Kinetic: ΔG^‡ (how fast it reacts).'],
  ],
});

OC_ADD(6, {
  mcq: [
    ['Markovnikov’s rule, as the book frames it: the electrophile (H^+) adds to the sp^2 carbon…', ['bonded to the greater number of hydrogens, giving the more stable carbocation', 'bonded to fewer hydrogens', 'that is more substituted', 'at random'], 0, 'The real reason is carbocation stability: H^+ goes where it creates the more substituted (more stable) carbocation.'],
    ['Which reaction proceeds through a carbocation that can rearrange?', ['Addition of HBr to 3-methylbut-1-ene', 'Hydroboration–oxidation', 'Bromination with Br_2', 'Oxymercuration'], 0, 'A 2° carbocation next to a 3° carbon undergoes a 1,2-hydride shift to the 3° cation. Hydroboration, bromination (bromonium ion) and oxymercuration (mercurinium ion) do not rearrange.'],
    ['Hydroboration–oxidation of propene gives…', ['propan-1-ol (anti-Markovnikov, syn addition)', 'propan-2-ol', 'propanal', 'propane-1,2-diol'], 0, 'Boron adds to the less-substituted carbon (sterics + partial positive charge in the concerted TS); oxidation replaces B with OH with retention.'],
    ['Br_2 adds to cyclohexene to give…', ['trans-1,2-dibromocyclohexane (anti addition)', 'cis-1,2-dibromocyclohexane', '3-bromocyclohexene', 'bromocyclohexane'], 0, 'A cyclic bromonium ion forms; Br^− attacks from the opposite face -> anti addition, racemic trans product.'],
    ['Br_2 in water adds to propene to give mainly…', ['1-bromopropan-2-ol', '2-bromopropan-1-ol', '1,2-dibromopropane only', 'propan-2-ol'], 0, 'Water (in large excess) opens the bromonium ion at the more substituted carbon, which carries more positive charge: a halohydrin.'],
    ['Catalytic hydrogenation (H_2, Pd/C) of 1,2-dimethylcyclohexene gives…', ['cis-1,2-dimethylcyclohexane (syn addition)', 'trans-1,2-dimethylcyclohexane', 'a racemic mixture of trans isomers', 'no reaction'], 0, 'Both hydrogens are delivered from the metal surface to the same face.'],
    ['A stereospecific reaction is one in which…', ['each stereoisomeric reactant gives a different stereoisomeric product', 'one stereoisomer forms preferentially', 'only one constitutional isomer forms', 'a racemic mixture always forms'], 0, 'Example: cis-but-2-ene + Br_2 -> racemic (2R,3R)/(2S,3S); trans-but-2-ene -> meso. Stereoselective = one stereoisomer preferred.'],
    ['Epoxidation of an alkene with a peroxyacid (RCO_3H) is…', ['a concerted syn addition that keeps the alkene’s cis/trans geometry', 'an anti addition via a carbocation', 'a radical chain reaction', 'Markovnikov hydration'], 0, 'One step, so the relative configuration of substituents is retained in the epoxide.'],
    ['Ozonolysis of 2-methylbut-2-ene followed by (CH_3)_2S (or Zn/H_2O) gives…', ['acetone + acetaldehyde', 'two equivalents of acetone', 'acetic acid + acetone', 'butanone + formaldehyde'], 0, 'O_3 cleaves the C=C; each sp^2 carbon becomes a C=O. (CH_3)_2C= -> acetone; =CHCH_3 -> acetaldehyde.'],
    ['Oxymercuration–demercuration of 3,3-dimethylbut-1-ene gives…', ['3,3-dimethylbutan-2-ol (Markovnikov, no rearrangement)', '2,3-dimethylbutan-2-ol', '3,3-dimethylbutan-1-ol', '2,2-dimethylbutan-1-ol'], 0, 'The cyclic mercurinium ion prevents the methyl shift that acid-catalysed hydration would give.'],
    ['Adding HBr to an alkene in the presence of peroxides gives…', ['the anti-Markovnikov alkyl bromide (radical mechanism)', 'the Markovnikov alkyl bromide', 'a dibromide', 'a bromohydrin'], 0, 'Br• adds to give the more stable carbon radical (covered in the Radicals chapter). Works only for HBr.'],
    ['A reaction that forms one asymmetric center from achiral reactants gives…', ['a racemic mixture', 'only R', 'only S', 'a meso compound'], 0, 'The planar carbocation (or alkene) is attacked equally from both faces.'],
  ],
  cards: [
    ['Regioselective vs stereoselective vs stereospecific', 'Regio: one constitutional isomer favored. Stereoselective: one stereoisomer favored. Stereospecific: each stereoisomeric reactant gives a specific stereoisomeric product.'],
    ['Which alkene additions are syn?', 'Hydroboration, catalytic hydrogenation, epoxidation (and OsO_4 dihydroxylation).'],
    ['Which alkene additions are anti?', 'Br_2/Cl_2 (halonium ion) and halohydrin formation.'],
    ['Carbocation rearrangements', '1,2-hydride or 1,2-methyl shift occurs when it produces a more stable carbocation.'],
  ],
  rx: [
    ['CH_3CH=CH_2', 'HBr', 'CH_3CHBrCH_3', 'Markovnikov: H^+ adds to give the 2° carbocation, then Br^− attacks.', 'Electrophilic addition of HX'],
    ['CH_3CH=CH_2', 'H_2O, H_2SO_4 (cat.)', 'CH_3CH(OH)CH_3', 'Acid-catalysed hydration via a carbocation; Markovnikov; rearrangements possible.', 'Acid-catalysed hydration'],
    ['CH_3CH=CH_2', '1. BH_3/THF  2. H_2O_2, HO^−, H_2O', 'CH_3CH_2CH_2OH', 'Anti-Markovnikov, syn addition, no rearrangement.', 'Hydroboration–oxidation'],
    ['CH_3CH=CH_2', '1. Hg(OAc)_2, H_2O  2. NaBH_4', 'CH_3CH(OH)CH_3', 'Markovnikov via a mercurinium ion, no rearrangement. Use ROH instead of water to make an ether.', 'Oxymercuration–demercuration'],
    ['cyclohexene', 'Br_2, CH_2Cl_2', 'trans-1,2-dibromocyclohexane', 'Bromonium ion; anti addition; racemic.', 'Halogenation'],
    ['CH_3CH=CH_2', 'Br_2, H_2O', 'CH_3CH(OH)CH_2Br', 'OH ends up on the more substituted carbon (halohydrin).', 'Halohydrin formation'],
    ['cis-but-2-ene', 'RCO_3H (e.g., mCPBA)', 'cis-2,3-dimethyloxirane', 'Concerted, syn; alkene geometry retained.', 'Epoxidation'],
    ['(CH_3)_2C=CHCH_3', '1. O_3, −78 °C  2. (CH_3)_2S', '(CH_3)_2C=O + CH_3CHO', 'Cleaves the C=C; each alkene carbon becomes a carbonyl carbon.', 'Ozonolysis'],
    ['1-methylcyclohexene', 'H_2, Pd/C', 'methylcyclohexane', 'Syn addition on the catalyst surface.', 'Catalytic hydrogenation'],
    ['3-methylbut-1-ene', 'HCl', '2-chloro-2-methylbutane', '2° carbocation undergoes a 1,2-hydride shift to the 3° carbocation.', 'Addition with rearrangement'],
  ],
});

OC_ADD(7, {
  mcq: [
    ['pK_a of a terminal alkyne C–H?', ['≈ 25', '≈ 44', '≈ 50', '≈ 15'], 0, 'The sp-hybridized carbon (50% s) holds the electron pair close to the nucleus, making the anion relatively stable.'],
    ['Which base can deprotonate a terminal alkyne essentially completely?', ['NaNH_2 (pK_a of NH_3 = 36)', 'NaOH (pK_a of H_2O = 15.7)', 'NaOCH_3 (pK_a of CH_3OH = 15.5)', 'NaHCO_3'], 0, 'The base’s conjugate acid must be weaker (higher pK_a) than the alkyne (25).'],
    ['H_2 with Lindlar catalyst converts an internal alkyne into…', ['a cis alkene', 'a trans alkene', 'an alkane', 'a ketone'], 0, 'Syn addition on a poisoned Pd catalyst that stops at the alkene.'],
    ['Na (or Li) in liquid NH_3 reduces an internal alkyne to…', ['a trans alkene', 'a cis alkene', 'an alkane', 'an allene'], 0, 'Dissolving-metal reduction via a radical anion; the more stable trans vinyl anion is protonated.'],
    ['Hydration of but-1-yne (H_2O, H_2SO_4, HgSO_4) gives…', ['butan-2-one', 'butanal', 'butan-1-ol', 'but-1-en-2-ol, isolated as is'], 0, 'Markovnikov addition gives an enol, which tautomerizes to the ketone (keto–enol tautomerism).'],
    ['Hydroboration–oxidation of a terminal alkyne (using a hindered borane such as disiamylborane or 9-BBN) gives…', ['an aldehyde', 'a methyl ketone', 'a primary alcohol', 'a carboxylic acid'], 0, 'Anti-Markovnikov enol -> tautomerizes to the aldehyde. The bulky borane stops a second addition.'],
    ['Acetylide ions are good nucleophiles in S_{N}2 reactions with…', ['methyl and primary alkyl halides', 'tertiary alkyl halides', 'aryl halides', 'vinyl halides'], 0, 'Acetylides are also strong bases; with 2° and 3° halides they mostly cause E2 elimination.'],
    ['Excess HBr with propyne gives…', ['2,2-dibromopropane', '1,2-dibromopropane', '1,1-dibromopropane', '2-bromopropene only'], 0, 'Two Markovnikov additions; the second goes through a carbocation stabilized by the Br lone pair (geminal dihalide).'],
    ['An alkyne is less reactive than an alkene toward electrophilic addition because…', ['the vinyl cation intermediate is less stable', 'alkynes have fewer π electrons', 'alkynes are not nucleophiles', 'the triple bond is weaker'], 0, 'Vinyl cations (sp carbon with a positive charge) are relatively unstable.'],
    ['Retrosynthetic analysis means…', ['working backward from the target to simpler starting materials', 'running a reaction in reverse', 'predicting the mechanism', 'analyzing yields'], 0, 'Disconnect the target into synthons and pick reactions that form those bonds.'],
  ],
  cards: [
    ['Two ways to make a C–C bond in Chapter 7', 'Alkylating an acetylide ion with a methyl or 1° alkyl halide (S_{N}2).'],
    ['Keto–enol tautomerism', 'Enol (C=C–OH) ⇌ keto (C=O–CH); the keto form is usually much more stable.'],
    ['Alkyne -> cis alkene vs trans alkene', 'H_2/Lindlar -> cis; Na/NH_3(l) -> trans; H_2/Pd/C -> alkane.'],
  ],
  rx: [
    ['RC≡CH', 'NaNH_2, then CH_3CH_2Br', 'RC≡CCH_2CH_3', 'Deprotonate (pK_a 25), then S_{N}2 on a 1° halide. Forms a C–C bond.', 'Acetylide alkylation'],
    ['CH_3C≡CCH_3', 'H_2, Lindlar catalyst', 'cis-but-2-ene', 'Syn addition; stops at the alkene.', 'Lindlar reduction'],
    ['CH_3C≡CCH_3', 'Na, NH_3 (l), −78 °C', 'trans-but-2-ene', 'Dissolving-metal reduction; anti.', 'Dissolving-metal reduction'],
    ['CH_3CH_2C≡CH', 'H_2O, H_2SO_4, HgSO_4', 'CH_3CH_2COCH_3', 'Markovnikov enol -> ketone.', 'Mercuric-ion-catalysed hydration'],
    ['CH_3CH_2C≡CH', '1. R_2BH (disiamylborane)  2. H_2O_2, HO^−', 'CH_3CH_2CH_2CHO', 'Anti-Markovnikov enol -> aldehyde.', 'Hydroboration–oxidation of an alkyne'],
    ['CH_3C≡CH', 'excess HBr', 'CH_3CBr_2CH_3', 'Two Markovnikov additions: geminal dibromide.', 'Addition of HX to an alkyne'],
    ['RC≡CR', 'H_2 (excess), Pd/C', 'RCH_2CH_2R', 'Full reduction to the alkane.', 'Catalytic hydrogenation'],
  ],
});
