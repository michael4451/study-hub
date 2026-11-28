// Authored study content — Chapters 8–14
OC_ADD(8, {
  mcq: [
    ['Resonance contributors differ only in…', ['the location of π electrons and lone pairs', 'the location of atoms', 'the number of electrons', 'σ-bond connectivity'], 0, 'Atoms never move between resonance contributors; only π electrons and lone pairs do.'],
    ['Which resonance contributor contributes most to the hybrid?', ['the one with all atoms having complete octets and no charge separation', 'the one with the most charge separation', 'the one with a positive charge on the most electronegative atom', 'the one with the most double bonds regardless of octets'], 0, 'Predicted stability: complete octets > negative charge on the more electronegative atom > minimal charge separation.'],
    ['Hückel’s rule: a cyclic, planar, fully conjugated compound is aromatic if it has…', ['4n + 2 π electrons', '4n π electrons', 'an even number of carbons', 'at least one heteroatom'], 0, 'Benzene (6), cyclopentadienyl anion (6), tropylium cation (6), pyrrole (6) are aromatic. 4n π electrons -> antiaromatic.'],
    ['Which is aromatic?', ['cyclopentadienyl anion', 'cyclopentadienyl cation', 'cyclobutadiene', 'cyclooctatetraene (tub-shaped)'], 0, 'C_5H_5^− has 6 π electrons in a planar ring. The cation (4) and cyclobutadiene (4) are antiaromatic; COT is non-planar, so nonaromatic.'],
    ['In pyrrole, the nitrogen lone pair is…', ['part of the aromatic sextet, so pyrrole is a very weak base', 'in an sp^2 orbital in the plane, so pyrrole is a strong base', 'in an sp^3 orbital', 'not delocalized'], 0, 'Protonating pyrrole’s N would destroy aromaticity. In pyridine, the lone pair is in an sp^2 orbital in the plane, not part of the π system.'],
    ['Phenol (pK_a 10) is much more acidic than cyclohexanol (pK_a 16) because…', ['the phenolate anion is stabilized by delocalization into the ring', 'phenol has an sp^3 oxygen', 'cyclohexanol is planar', 'phenol hydrogen-bonds more strongly'], 0, 'Delocalized electrons stabilize the conjugate base; a stronger acid results.'],
    ['HBr adds to buta-1,3-diene at −80 °C to give mainly the 1,2-product, but at 45 °C mainly the 1,4-product. The 1,4-product is…', ['the thermodynamic product (more substituted, more stable alkene)', 'the kinetic product', 'formed by a radical mechanism', 'formed without an allylic cation'], 0, 'Low T: kinetic control (1,2 forms faster, proximity effect). High T: the reaction is reversible, so the more stable 1,4-product wins.'],
    ['The Diels–Alder reaction is…', ['a concerted [4+2] cycloaddition of a diene and a dienophile', 'a stepwise carbocation reaction', 'a radical chain reaction', 'an electrophilic aromatic substitution'], 0, 'The diene must be able to adopt the s-cis conformation. The dienophile’s stereochemistry is retained; endo is favored.'],
    ['Diels–Alder reactions go fastest with…', ['an electron-withdrawing group on the dienophile and electron-donating groups on the diene', 'electron-withdrawing groups on both', 'an unsubstituted ethene dienophile', 's-trans dienes'], 0, 'This lowers the HOMO(diene)–LUMO(dienophile) energy gap.'],
    ['General mechanism of electrophilic aromatic substitution:', ['the electrophile adds to give an arenium ion (σ-complex), then a base removes H^+ to restore aromaticity', 'a nucleophile adds, then a leaving group departs', 'radical chain substitution', 'a concerted four-center reaction'], 0, 'The first step (loss of aromaticity) is rate-determining.'],
    ['Electrophile in the nitration of benzene (HNO_3/H_2SO_4)?', ['NO_2^+ (nitronium ion)', 'NO_3^−', 'HNO_3', 'NO^+'], 0, 'Sulfuric acid protonates nitric acid, which loses water to form the nitronium ion.'],
    ['Why can’t Friedel–Crafts alkylation with 1-chloropropane cleanly give propylbenzene?', ['The primary carbocation-like species rearranges to an isopropyl cation, giving isopropylbenzene', 'Benzene cannot react with alkyl halides', 'AlCl_3 destroys the alkyl halide', 'The product is too deactivated'], 0, 'Use Friedel–Crafts acylation, then reduce the ketone instead. The acylium ion does not rearrange.'],
  ],
  cards: [
    ['Criteria for aromaticity', 'Cyclic · planar · every ring atom has a p orbital (fully conjugated) · 4n + 2 π electrons.'],
    ['Delocalization energy (resonance energy)', 'Extra stability from delocalized electrons, compared with a hypothetical localized structure; ~36 kcal/mol for benzene.'],
    ['Kinetic vs thermodynamic control', 'Kinetic: product that forms fastest dominates (low T, irreversible). Thermodynamic: most stable product dominates (high T, reversible).'],
    ['Inductive electron withdrawal vs donation by resonance', 'Inductive: through σ bonds. Resonance: through p-orbital overlap. –OH and –NH_2 withdraw inductively but donate strongly by resonance.'],
  ],
  rx: [
    ['benzene', 'Br_2, FeBr_3', 'bromobenzene', 'FeBr_3 makes Br_2 more electrophilic; arenium ion; loss of H^+.', 'Halogenation (EAS)'],
    ['benzene', 'HNO_3, H_2SO_4', 'nitrobenzene', 'Electrophile = NO_2^+.', 'Nitration'],
    ['benzene', 'fuming H_2SO_4 (SO_3)', 'benzenesulfonic acid', 'Reversible; heating in dilute acid removes the SO_3H group.', 'Sulfonation'],
    ['benzene', 'CH_3COCl, AlCl_3; then H_2O', 'acetophenone (C_6H_5COCH_3)', 'Electrophile = acylium ion (no rearrangement; single substitution).', 'Friedel–Crafts acylation'],
    ['benzene', '(CH_3)_3CCl, AlCl_3', 'tert-butylbenzene', 'Carbocation electrophile; polyalkylation and rearrangement are the risks.', 'Friedel–Crafts alkylation'],
    ['buta-1,3-diene', 'CH_2=CHCHO, heat', 'cyclohex-3-ene-1-carbaldehyde', 'Concerted [4+2]; electron-withdrawing CHO activates the dienophile.', 'Diels–Alder reaction'],
    ['buta-1,3-diene', 'HBr, 45 °C', '1-bromobut-2-ene (1,4-addition, major)', 'Allylic cation; thermodynamic product at higher temperature.', 'Conjugate (1,4-) addition'],
  ],
});

OC_ADD(9, {
  mcq: [
    ['Rate law of an S_{N}2 reaction:', ['rate = k[alkyl halide][nucleophile]', 'rate = k[alkyl halide]', 'rate = k[nucleophile]', 'rate = k[carbocation]'], 0, 'Bimolecular: both species are in the single, concerted rate-determining step.'],
    ['S_{N}2 at an asymmetric center gives…', ['inversion of configuration', 'retention', 'racemization', 'a meso compound'], 0, 'Back-side attack: the nucleophile enters opposite the leaving group (Walden inversion).'],
    ['Relative S_{N}2 reactivity:', ['methyl > 1° > 2° > 3° (3° essentially unreactive)', '3° > 2° > 1° > methyl', '2° > 1° > methyl > 3°', 'all alike'], 0, 'Steric hindrance blocks back-side attack.'],
    ['Relative S_{N}1 reactivity:', ['3° > 2° > 1° (methyl and 1° essentially do not react)', 'methyl > 1° > 2° > 3°', '1° > 2° > 3°', 'all alike'], 0, 'The rate depends on how stable the carbocation intermediate is.'],
    ['Best leaving group?', ['I^−', 'Br^−', 'Cl^−', 'F^−'], 0, 'The weaker the base, the better the leaving group: HI is the strongest of the hydrogen halides.'],
    ['Polar aprotic solvents (DMSO, DMF, acetone) speed up S_{N}2 reactions with anionic nucleophiles because…', ['they do not hydrogen-bond to (solvate) the nucleophile', 'they stabilize carbocations', 'they are acidic', 'they are nonpolar'], 0, 'In protic solvents, a small anion like F^− is heavily solvated; in aprotic solvents it is "naked" and reactive.'],
    ['In a protic solvent, nucleophilicity among the halides is…', ['I^− > Br^− > Cl^− > F^−', 'F^− > Cl^− > Br^− > I^−', 'equal', 'Cl^− > Br^− > I^− > F^−'], 0, 'Larger ions are less tightly solvated and more polarizable. In aprotic solvents the order follows basicity: F^− > Cl^− > Br^− > I^−.'],
    ['E2 elimination requires the H and the leaving group to be…', ['anti-periplanar (anti and in the same plane)', 'syn-periplanar', 'on the same carbon', 'cis on a cyclohexane'], 0, 'On cyclohexanes both must be **axial** (trans-diaxial).'],
    ['2-Bromo-2-methylbutane with sodium ethoxide mainly gives…', ['2-methylbut-2-ene (Zaitsev, more substituted)', '2-methylbut-1-ene', '2-ethoxy-2-methylbutane', 'no reaction'], 0, 'With a small, strong base, E2 gives the more stable, more substituted alkene.'],
    ['2-Bromo-2-methylbutane with potassium tert-butoxide mainly gives…', ['2-methylbut-1-ene (less substituted)', '2-methylbut-2-ene', 'a tert-butyl ether', 'a racemic substitution product'], 0, 'The bulky base removes the more accessible hydrogen, giving the less substituted (Hofmann-type) alkene.'],
    ['A 3° alkyl halide in methanol (no strong base) undergoes…', ['S_{N}1 and E1 (via a carbocation)', 'S_{N}2 only', 'E2 only', 'no reaction at any temperature'], 0, 'Weak nucleophile/weak base + 3° substrate -> carbocation chemistry; heat favors E1.'],
    ['A 2° alkyl halide with a strong, non-bulky base/nucleophile (e.g., CH_3O^−) gives mainly…', ['E2 (with some S_{N}2)', 'S_{N}1', 'E1', 'only S_{N}2'], 0, 'Secondary substrates with strong bases favor elimination; with weakly basic good nucleophiles (I^−, CN^−, N_3^−, RS^−) S_{N}2 wins.'],
    ['S_{N}1 at an asymmetric center gives…', ['mostly racemization (often with a little excess inversion)', 'complete inversion', 'complete retention', 'no stereochemical change'], 0, 'The planar carbocation is attacked from both faces; ion pairing partly shields the front side.'],
  ],
  cards: [
    ['S_{N}2 summary', 'One step · back-side attack · inversion · methyl > 1° > 2° · strong nucleophile · polar aprotic solvent best.'],
    ['S_{N}1 summary', 'Two steps via a carbocation · racemization · 3° > 2° · weak nucleophile · polar protic solvent · rearrangements possible.'],
    ['E2 summary', 'One step · anti-periplanar H and LG · strong base · Zaitsev with small bases, less substituted alkene with bulky bases.'],
    ['E1 summary', 'Carbocation · Zaitsev product · weak base · 3° > 2° · heat · rearrangements possible.'],
    ['Strong bases that are poor nucleophiles', 'tert-butoxide (bulky), LDA, DBU, DBN.'],
  ],
  rx: [
    ['(R)-2-bromobutane', 'NaOH (S_{N}2 conditions, DMSO)', '(S)-butan-2-ol', 'Back-side attack inverts the configuration.', 'S_{N}2'],
    ['(CH_3)_3CBr', 'H_2O, heat', '(CH_3)_3COH + (CH_3)_2C=CH_2', 'Carbocation intermediate: S_{N}1 and E1 compete.', 'S_{N}1 / E1'],
    ['2-bromo-2-methylbutane', 'CH_3CH_2O^− Na^+, ethanol', '2-methylbut-2-ene (major)', 'E2, Zaitsev product.', 'E2 elimination'],
    ['2-bromo-2-methylbutane', '(CH_3)_3CO^− K^+', '2-methylbut-1-ene (major)', 'Bulky base removes the less hindered H.', 'E2 with a bulky base'],
    ['CH_3CH_2CH_2Br', 'NaCN, DMSO', 'CH_3CH_2CH_2CN', 'Cyanide is a good nucleophile and a weak base: S_{N}2. Adds one carbon.', 'S_{N}2 with cyanide'],
    ['CH_3CH_2Br', 'CH_3O^− Na^+', 'CH_3CH_2OCH_3', 'S_{N}2 of an alkoxide on a 1° halide.', 'Williamson ether synthesis'],
  ],
});

OC_ADD(10, {
  mcq: [
    ['Why doesn’t an alcohol undergo S_{N}2 directly with Br^−?', ['HO^− is a strong base and therefore a poor leaving group', 'alcohols are not electrophilic at all', 'Br^− is a poor nucleophile', 'the C–O bond is too weak'], 0, 'Convert OH into a good leaving group: protonate it (H_2O leaves) or make a sulfonate ester / use PBr_3 or SOCl_2.'],
    ['Converting a 1° alcohol to an alkyl bromide without rearrangement, best reagent:', ['PBr_3', 'HBr with heat (works, but S_{N}1-prone for 2°/3°)', 'NaBr in water', 'Br_2'], 0, 'PBr_3 (and SOCl_2 for chlorides) convert 1° and 2° alcohols via S_{N}2, avoiding carbocations.'],
    ['Acid-catalysed dehydration of alcohols: order of reactivity?', ['3° > 2° > 1°', '1° > 2° > 3°', 'all similar', '2° > 3° > 1°'], 0, 'E1 via the carbocation for 2° and 3° (rearrangement possible); 1° alcohols dehydrate by E2 under harsh conditions.'],
    ['Oxidation of a primary alcohol with chromic acid (Na_2Cr_2O_7, H_2SO_4) gives…', ['a carboxylic acid', 'an aldehyde', 'a ketone', 'an ester'], 0, 'The aldehyde is hydrated in water and oxidized further. PCC (no water) stops at the aldehyde.'],
    ['Which reagent oxidizes a 1° alcohol to an aldehyde?', ['PCC in CH_2Cl_2 (or Swern oxidation)', 'H_2CrO_4', 'KMnO_4, heat', 'NaBH_4'], 0, 'Anhydrous conditions prevent hydrate formation and over-oxidation.'],
    ['A tertiary alcohol with chromic acid…', ['is not oxidized (no H on the carbinol carbon)', 'gives a ketone', 'gives a carboxylic acid', 'gives an aldehyde'], 0, 'Oxidation needs a hydrogen on the carbon bearing the OH.'],
    ['Under acidic conditions, a nucleophile opens an unsymmetrical epoxide at…', ['the more substituted carbon', 'the less substituted carbon', 'either, with no preference', 'the oxygen'], 0, 'The protonated epoxide has more S_{N}1 character; positive charge builds up on the more substituted carbon.'],
    ['Under basic conditions (e.g., CH_3O^−), a nucleophile opens an unsymmetrical epoxide at…', ['the less substituted carbon (S_{N}2)', 'the more substituted carbon', 'both equally', 'the oxygen'], 0, 'Steric control: back-side attack at the less hindered carbon, with inversion.'],
    ['Ethers are cleaved by…', ['concentrated HI or HBr with heat', 'NaOH', 'NaBH_4', 'water'], 0, 'Protonation makes ROH a leaving group; I^− or Br^− then attacks (S_{N}2 at the less hindered side, or S_{N}1 for 3°).'],
    ['Hofmann elimination of a quaternary ammonium hydroxide gives mainly…', ['the less substituted alkene', 'the more substituted alkene', 'an amine oxide', 'an alcohol'], 0, 'The bulky leaving group and E2-like TS with carbanion character favor removing the most accessible, most acidic H.'],
    ['Thiols (RSH) compared with alcohols are…', ['more acidic, and thiolates are excellent nucleophiles', 'less acidic', 'better hydrogen-bond donors', 'higher boiling'], 0, 'pK_a of CH_3CH_2SH ≈ 10.5 vs ethanol ≈ 16. Larger sulfur = weaker S–H bond and a more polarizable anion.'],
    ['Why do amines not undergo substitution or elimination like alkyl halides?', ['–NH_2^− is a very strong base, so a very poor leaving group', 'amines are not nucleophilic', 'the C–N bond is too strong to ever break', 'amines are always protonated'], 0, 'Even protonated, –NH_3^+ leaves poorly; quaternary ammonium salts can undergo Hofmann elimination.'],
  ],
  cards: [
    ['Sulfonate esters (OTs, OMs, OTf)', 'Turn OH into an excellent leaving group with retention at carbon (the C–O bond is not broken when the ester forms).'],
    ['SOCl_2 / PBr_3', '1° and 2° alcohol -> alkyl chloride / bromide via S_{N}2, no rearrangement (pyridine often added).'],
    ['Epoxide opening: acid vs base', 'Acid: nucleophile attacks the more substituted C. Base or strong nucleophile: attacks the less substituted C. Both anti (inversion).'],
    ['Crown ethers', 'Complex metal cations in their cavity (18-crown-6 binds K^+), letting salts dissolve in nonpolar solvents with "naked" anions.'],
  ],
  rx: [
    ['CH_3CH_2CH_2OH', 'PBr_3', 'CH_3CH_2CH_2Br', 'S_{N}2; no carbocation.', 'Alcohol -> alkyl bromide'],
    ['CH_3CH_2CH_2OH', 'SOCl_2, pyridine', 'CH_3CH_2CH_2Cl', 'Chlorosulfite intermediate; S_{N}2.', 'Alcohol -> alkyl chloride'],
    ['cyclohexanol', 'H_2SO_4, heat', 'cyclohexene', 'E1 via the 2° carbocation; water is removed.', 'Dehydration'],
    ['CH_3CH_2CH_2OH', 'PCC, CH_2Cl_2', 'CH_3CH_2CHO', 'Stops at the aldehyde.', 'PCC oxidation'],
    ['CH_3CH_2CH_2OH', 'Na_2Cr_2O_7, H_2SO_4, H_2O', 'CH_3CH_2COOH', '1° alcohol -> carboxylic acid.', 'Chromic acid oxidation'],
    ['cyclohexanol', 'Na_2Cr_2O_7, H_2SO_4', 'cyclohexanone', '2° alcohol -> ketone.', 'Chromic acid oxidation'],
    ['2,2-dimethyloxirane', 'CH_3OH, H^+ (cat.)', '2-methoxy-2-methylpropan-1-ol', 'Acidic: attack at the more substituted carbon.', 'Acid-catalysed epoxide opening'],
    ['2,2-dimethyloxirane', 'CH_3O^− Na^+, CH_3OH', '1-methoxy-2-methylpropan-2-ol', 'Basic: S_{N}2 at the less substituted carbon.', 'Base-promoted epoxide opening'],
    ['CH_3OCH_2CH_3', 'HI (excess), heat', 'CH_3I + CH_3CH_2I', 'Protonated ether; I^− does S_{N}2; the alcohol formed is converted too.', 'Ether cleavage'],
    ['ROH', 'TsCl, pyridine', 'ROTs (tosylate)', 'Retention at carbon; tosylate is an excellent leaving group.', 'Tosylate formation'],
  ],
});

OC_ADD(11, {
  mcq: [
    ['In a Grignard reagent (RMgBr), the carbon bonded to Mg behaves as…', ['a nucleophile and strong base (carbanion-like)', 'an electrophile', 'a radical', 'a Lewis acid'], 0, 'Mg is less electronegative than C, so the C–Mg bond is polarized with δ− on carbon.'],
    ['Why must Grignard reactions be run in dry ether?', ['Water (or any acidic H) protonates the reagent, giving an alkane', 'Grignards explode in water', 'Water oxidizes Mg', 'Ether is needed only for solubility'], 0, 'RMgBr + H_2O -> RH. Even OH, NH and terminal alkyne C–H in the substrate destroy the reagent.'],
    ['Gilman reagents (R_2CuLi) are especially useful because they…', ['couple with alkyl, vinyl and aryl halides to form C–C bonds', 'reduce carbonyls', 'add 1,2 to ketones', 'are stable in water'], 0, 'Organocuprates replace a halogen with an R group (and give 1,4-addition to α,β-unsaturated carbonyls).'],
    ['The Suzuki reaction couples an organoboron compound with…', ['an aryl or vinyl halide, using a Pd catalyst and base', 'a ketone', 'an alkene using Ni', 'CO_2'], 0, 'Catalytic cycle: oxidative addition -> transmetallation -> reductive elimination.'],
    ['The Heck reaction couples an aryl/vinyl halide with…', ['an alkene (Pd catalyst, base)', 'an organoboron compound', 'an alkyne using Cu only', 'a Grignard reagent'], 0, 'Gives a substituted alkene (usually trans), with H on the less substituted carbon replaced.'],
    ['Alkene metathesis (Grubbs catalyst) does what?', ['exchanges the alkylidene halves of two alkenes', 'adds H_2 across a C=C', 'cleaves alkenes to carbonyls', 'polymerizes alkynes'], 0, 'Ring-closing metathesis (RCM) releases ethene and forms rings.'],
    ['First step of a Pd(0) cross-coupling catalytic cycle:', ['oxidative addition of R–X to Pd(0)', 'reductive elimination', 'transmetallation', 'β-hydride elimination'], 0, 'Pd(0) -> Pd(II) on oxidative addition; reductive elimination forms the new C–C bond and regenerates Pd(0).'],
    ['CH_3CH_2MgBr + CO_2, then H_3O^+ gives…', ['propanoic acid', 'propan-1-ol', 'butanoic acid', 'ethane'], 0, 'Carboxylation adds one carbon as COOH.'],
  ],
  cards: [
    ['Making organolithiums and Grignards', 'R–X + 2 Li -> RLi + LiX (hexane); R–X + Mg -> RMgX (diethyl ether or THF).'],
    ['Transmetallation', 'Transfer of an organic group from one metal to another (B -> Pd in Suzuki; Sn -> Pd in Stille).'],
    ['Umpolung by organometallics', 'An electrophilic carbon (in R–X) becomes nucleophilic (in R–M).'],
  ],
  rx: [
    ['CH_3CH_2Br', 'Mg, diethyl ether', 'CH_3CH_2MgBr', 'Polarity reversal: carbon becomes nucleophilic.', 'Grignard formation'],
    ['CH_3CH_2MgBr', 'D_2O', 'CH_3CH_2D', 'Strong base: deuterium labeling.', 'Protonolysis (deuterolysis)'],
    ['CH_3CH_2CH_2Br', '(CH_3)_2CuLi', 'CH_3CH_2CH_2CH_3', 'Cuprate couples with the alkyl halide.', 'Gilman (organocuprate) coupling'],
    ['C_6H_5Br', 'C_6H_5B(OH)_2, Pd(PPh_3)_4, NaOH', 'biphenyl', 'Oxidative addition, transmetallation, reductive elimination.', 'Suzuki coupling'],
    ['C_6H_5Br', 'CH_2=CHCOOCH_3, Pd(OAc)_2, Et_3N', 'C_6H_5CH=CHCOOCH_3 (trans)', 'Aryl group added to the alkene’s less substituted carbon.', 'Heck reaction'],
    ['diene (two terminal alkenes)', 'Grubbs catalyst', 'cycloalkene + CH_2=CH_2', 'Ring-closing metathesis.', 'Alkene metathesis'],
  ],
});

OC_ADD(12, {
  mcq: [
    ['Order of radical stability:', ['3° > 2° > 1° > methyl', 'methyl > 1° > 2° > 3°', 'all equal', '1° > 3° > 2°'], 0, 'Like carbocations, radicals are stabilized by alkyl groups (hyperconjugation). Allylic and benzylic radicals are even more stable.'],
    ['Three stages of a radical chain reaction:', ['initiation, propagation, termination', 'addition, elimination, substitution', 'protonation, attack, deprotonation', 'oxidation, reduction, transfer'], 0, 'Propagation steps make the product and regenerate the chain carrier; termination removes radicals.'],
    ['Bromination is much more selective than chlorination because…', ['the H-abstraction step is endothermic for Br•, so its transition state is product-like', 'Br_2 is more reactive', 'Br• is smaller', 'chlorination does not use radicals'], 0, 'Hammond postulate: a late TS reflects the stability differences of the radicals. Relative rates (3°:2°:1°): Br 1600:82:1; Cl 5:3.8:1.'],
    ['NBS (N-bromosuccinimide) with light or peroxide is used to…', ['brominate at an allylic or benzylic position', 'add Br_2 across a double bond', 'make bromohydrins', 'brominate benzene rings'], 0, 'It keeps [Br_2] low, so radical substitution beats ionic addition to the alkene.'],
    ['HBr + peroxide adds to propene to give…', ['1-bromopropane', '2-bromopropane', '1,2-dibromopropane', 'no reaction'], 0, 'Br• adds first, to the terminal carbon, forming the more stable 2° radical (anti-Markovnikov).'],
    ['Radical halogenation creating a new asymmetric center gives…', ['a racemic mixture', 'only R', 'only S', 'a meso compound'], 0, 'The radical intermediate is (nearly) planar and reacts equally on both faces.'],
    ['Antioxidants such as vitamin E and BHT work by…', ['trapping radicals to form stable radicals that cannot propagate the chain', 'reducing peroxides to alcohols', 'absorbing UV light only', 'chelating metals only'], 0, 'They are radical inhibitors: they donate an H atom to the chain-carrying radical.'],
    ['Single-headed (fishhook) arrows show…', ['movement of a single electron', 'movement of an electron pair', 'proton transfers', 'resonance'], 0, 'Homolytic bond cleavage: each atom keeps one electron.'],
  ],
  cards: [
    ['Reactivity–selectivity principle', 'The more reactive a species, the less selective it is (Cl• vs Br•).'],
    ['Bond dissociation energy and radical stability', 'The more stable the radical formed, the weaker the C–H bond that is broken.'],
    ['Why HBr is the only HX that adds anti-Markovnikov with peroxides', 'For HCl and HI one propagation step is too endothermic; both steps are exothermic only for HBr.'],
  ],
  rx: [
    ['(CH_3)_3CH', 'Br_2, hν', '(CH_3)_3CBr', 'Highly selective for the 3° C–H.', 'Radical bromination'],
    ['CH_3CH_2CH_3', 'Cl_2, hν', '1-chloropropane + 2-chloropropane (mixture)', 'Chlorination is poorly selective.', 'Radical chlorination'],
    ['cyclohexene', 'NBS, hν (or ROOR), CCl_4', '3-bromocyclohexene', 'Allylic substitution via a resonance-stabilized allylic radical.', 'Allylic bromination'],
    ['CH_3CH=CH_2', 'HBr, ROOR', 'CH_3CH_2CH_2Br', 'Radical chain; anti-Markovnikov.', 'Radical addition of HBr'],
    ['toluene', 'NBS, hν', 'benzyl bromide', 'Benzylic radical is resonance-stabilized.', 'Benzylic bromination'],
  ],
});

OC_ADD(13, {
  mcq: [
    ['In a mass spectrum, M and M+2 peaks of about equal height indicate…', ['a bromine atom', 'a chlorine atom', 'a nitrogen atom', 'a sulfur atom'], 0, '^{79}Br and ^{81}Br are nearly 1:1. Chlorine gives M:M+2 ≈ 3:1.'],
    ['A molecular ion with an odd m/z means the compound contains…', ['an odd number of nitrogen atoms', 'an even number of nitrogens', 'oxygen', 'a halogen'], 0, 'The nitrogen rule.'],
    ['The base peak in a mass spectrum is…', ['the most intense peak (set to 100%)', 'the molecular ion', 'the peak at highest m/z', 'the M+1 peak'], 0, 'It need not be the molecular ion.'],
    ['Strong, sharp IR absorption near 1700 cm^{−1} indicates…', ['a C=O group', 'an O–H group', 'a C≡N group', 'an sp^3 C–H'], 0, 'Conjugation lowers the C=O frequency slightly; esters ~1740, ketones ~1715, amides ~1660.'],
    ['A broad, strong IR band at 3200–3550 cm^{−1} is typical of…', ['an alcohol O–H (hydrogen-bonded)', 'a C=C', 'a C≡C', 'a C–O'], 0, 'Carboxylic acid O–H is broader still (2500–3300 cm^{−1}), often overlapping the C–H region.'],
    ['C–H stretches just above 3000 cm^{−1} indicate…', ['sp^2 C–H (alkene or aromatic)', 'sp^3 C–H', 'an aldehyde only', 'an O–H'], 0, 'sp C–H ≈ 3300 · sp^2 C–H ≈ 3100 · sp^3 C–H ≈ 2900 cm^{−1}.'],
    ['A medium band near 2250 cm^{−1} points to…', ['C≡N', 'C=O', 'O–H', 'C=C'], 0, 'C≡C stretches appear at 2100–2260 cm^{−1} and are weak (absent for symmetric internal alkynes).'],
    ['Increasing conjugation in a polyene shifts λ_max…', ['to longer wavelengths', 'to shorter wavelengths', 'not at all', 'to the IR region always'], 0, 'More conjugation -> smaller HOMO–LUMO gap -> lower energy (longer λ) absorption. Enough conjugation makes compounds colored.'],
    ['Beer–Lambert law:', ['A = εcl', 'A = λ/c', 'A = c/εl', 'ε = Acl'], 0, 'Absorbance = molar absorptivity × concentration × path length.'],
    ['Wavenumber vs bond strength: stronger bonds and lighter atoms vibrate…', ['at higher wavenumbers', 'at lower wavenumbers', 'at the same frequency', 'not at all'], 0, 'Hooke’s-law model: ν ∝ √(k/μ). C≡C > C=C > C–C; C–H > C–D.'],
    ['Common fragmentation of a ketone in MS:', ['α-cleavage, giving an acylium ion', 'loss of H_2O only', 'loss of 15 from the carbonyl oxygen', 'no fragmentation'], 0, 'Also the McLafferty rearrangement when a γ-hydrogen is present.'],
  ],
  cards: [
    ['Key IR regions', '3300 O–H/N–H/≡C–H · 3100 =C–H · 2900 C–H · 2250 C≡N · 2150 C≡C · 1700 C=O · 1650 C=C · 1600/1500 aromatic · 1100 C–O'],
    ['Isotope patterns in MS', 'Cl: M:M+2 = 3:1 · Br: 1:1 · M+1 ≈ 1.1% per carbon.'],
    ['High-resolution MS', 'Exact mass distinguishes formulas with the same nominal mass (e.g., C_3H_8O vs C_2H_4O_2).'],
  ],
});

OC_ADD(14, {
  mcq: [
    ['Number of ^1H NMR signals for CH_3CH_2OCH_2CH_3?', ['2', '3', '4', '1'], 0, 'Chemically equivalent protons give one signal: both CH_3 groups are equivalent, and so are both CH_2 groups.'],
    ['Electron-withdrawing groups near a proton…', ['deshield it, moving its signal downfield (higher δ)', 'shield it (upfield)', 'have no effect', 'always split it into doublets'], 0, 'Less electron density around the nucleus = less shielding from the applied field.'],
    ['By the N + 1 rule, the CH_2 signal in CH_3CH_2Br is a…', ['quartet', 'triplet', 'doublet', 'singlet'], 0, 'Three equivalent neighboring H -> 3 + 1 = 4 peaks. The CH_3 is a triplet.'],
    ['An isopropyl group typically shows…', ['a 6H doublet and a 1H septet', 'a 6H triplet and a 1H quartet', 'two singlets', 'a 3H triplet and a 2H quartet'], 0, 'Six equivalent CH_3 protons split by one H (doublet); the CH is split by six (septet).'],
    ['Typical δ of an aldehyde proton?', ['9–10 ppm', '2 ppm', '5 ppm', '0.9 ppm'], 0, 'Strongly deshielded by the C=O anisotropy and electronegativity. Carboxylic acid OH ≈ 10–12 ppm; aromatic H ≈ 6.5–8.'],
    ['The integral of an NMR signal tells you…', ['the relative number of protons giving that signal', 'the number of neighboring protons', 'the coupling constant', 'the carbon count'], 0, 'Compare ratios of step heights.'],
    ['Adding D_2O makes which signal disappear?', ['O–H (or N–H)', 'aromatic C–H', 'CH_3', 'aldehyde C–H'], 0, 'Exchangeable protons are replaced by D, which does not show in ^1H NMR.'],
    ['Coupling constant for trans vinylic protons vs cis:', ['trans (11–18 Hz) is larger than cis (6–15 Hz)', 'cis is larger', 'they are equal', 'trans protons do not couple'], 0, 'J values help assign alkene geometry.'],
    ['A DEPT-135 spectrum shows CH_2 carbons as…', ['negative (pointing down) signals', 'positive signals', 'absent', 'doublets'], 0, 'DEPT-135: CH and CH_3 up, CH_2 down, quaternary C absent.'],
    ['In ^{13}C NMR, a C=O carbon of a ketone typically appears at…', ['~205–220 ppm', '~20 ppm', '~70 ppm', '~130 ppm'], 0, 'Carbonyl carbons are the furthest downfield (acids and esters ~165–185).'],
    ['Why is the ^{13}C spectrum usually not split by neighboring carbons?', ['^{13}C is only 1.1% abundant, so two ^{13}C are rarely adjacent', '^{13}C has no spin', 'carbons never couple', 'the spectrometer filters it'], 0, 'C–H coupling is removed by broadband proton decoupling, so each carbon is a singlet.'],
    ['Diastereotopic protons…', ['are chemically non-equivalent and can give separate signals', 'are always equivalent', 'exist only in rings', 'are enantiotopic'], 0, 'Test: replace each H in turn with Z; if diastereomers result, the protons are diastereotopic.'],
  ],
  cards: [
    ['Approximate ^1H chemical shifts', 'alkyl 0.9–1.7 · allylic/α to C=O ~2–2.5 · next to O or halogen 3.3–4.5 · vinylic 4.6–5.7 · aromatic 6.5–8 · CHO 9–10 · COOH 10–12'],
    ['N + 1 rule', 'A signal for protons with N equivalent neighbors splits into N + 1 peaks.'],
    ['2D NMR', 'COSY: which protons couple to each other. HETCOR/HSQC: which proton sits on which carbon.'],
  ],
});
