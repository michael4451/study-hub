/* Arrow Pusher – mechanisms as a sequence of scenes. Coordinates are in a 640 × 320 box.
   atom:  [id, label, x, y, { lp: lone pairs, ch: charge }]      (label digits become subscripts)
   bond:  [a, b, order]
   arrows: the curved arrows needed to reach the next scene. Each arrow is 'source>sink':
           sources  lp:X  (a lone pair on atom X)   b:X-Y  (the electrons of bond X–Y)
           sinks    a:X   (atom X)                  b:X-Y  (a bond: the electrons make it a double bond)
   plus:  [[x, y, text]] free text (plus signs, reagent names)
   why:   shown when the step is done.  hint: shown on request / after mistakes. */
window.OCQ_MECH = [
  {
    id: 'acidbase', ch: 2, title: 'Acid + base', sub: 'Proton transfer: the simplest mechanism', icon: '⚖️',
    intro: 'Every curved arrow starts at <b>electrons</b> (a lone pair or a bond) and points to where they go. Hydroxide takes the acidic proton of acetic acid.',
    steps: [
      {
        atoms: [['o1', 'HO', 100, 170, { lp: 3, ch: -1 }], ['h', 'H', 255, 170], ['o2', 'O', 320, 170, { lp: 2 }], ['c1', 'C', 390, 170], ['o3', 'O', 390, 95, { lp: 2 }], ['c2', 'CH3', 460, 215]],
        bonds: [['h', 'o2', 1], ['o2', 'c1', 1], ['c1', 'o3', 2], ['c1', 'c2', 1]],
        plus: [[180, 175, '+']],
        arrows: ['lp:o1>a:h', 'b:h-o2>a:o2'],
        hint: 'Hydroxide’s lone pair grabs the H; the O–H bond electrons stay on the oxygen of the acid.',
        why: 'Two arrows: one makes the new O–H bond, one breaks the old O–H bond. The acid’s O keeps those electrons as a lone pair → acetate (pK<sub>a</sub> 4.8 acid → weaker acid H<sub>2</sub>O, pK<sub>a</sub> 15.7).',
      },
      {
        atoms: [['w', 'H2O', 150, 170, { lp: 2 }], ['o2', 'O', 320, 170, { lp: 3, ch: -1 }], ['c1', 'C', 390, 170], ['o3', 'O', 390, 95, { lp: 2 }], ['c2', 'CH3', 460, 215]],
        bonds: [['o2', 'c1', 1], ['c1', 'o3', 2], ['c1', 'c2', 1]],
        plus: [[235, 175, '+']],
      },
    ],
  },
  {
    id: 'hbr', ch: 6, title: 'HBr + alkene', sub: 'Electrophilic addition (Markovnikov)', icon: '🧲',
    intro: 'The π bond of propene is the nucleophile. It attacks the H of H–Br. Where will the positive charge end up?',
    steps: [
      {
        atoms: [['c1', 'H2C', 190, 150], ['c2', 'CH', 270, 150], ['c3', 'CH3', 340, 105], ['h', 'H', 215, 255], ['br', 'Br', 300, 255, { lp: 3 }]],
        bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['h', 'br', 1]],
        arrows: ['b:c1-c2>a:h', 'b:h-br>a:br'],
        hint: 'π electrons → H, and the H–Br bond electrons → Br. (The H goes to C1 so that the more stable 2° carbocation forms.)',
        why: 'The π bond forms a C–H bond to the terminal carbon, leaving the <b>2° carbocation</b> on C2 (more stable than 1°). Br leaves as bromide.',
      },
      {
        atoms: [['c1', 'CH3', 190, 150], ['c2', 'CH', 270, 150, { ch: 1 }], ['c3', 'CH3', 340, 105], ['br', 'Br', 330, 255, { lp: 4, ch: -1 }]],
        bonds: [['c1', 'c2', 1], ['c2', 'c3', 1]],
        arrows: ['lp:br>a:c2'],
        hint: 'The bromide ion (nucleophile) attacks the carbocation (electrophile).',
        why: 'Bromide’s lone pair forms the C–Br bond at the cationic carbon: <b>2-bromopropane</b>, the Markovnikov product.',
      },
      {
        atoms: [['c1', 'CH3', 190, 150], ['c2', 'CH', 270, 150], ['c3', 'CH3', 340, 105], ['br', 'Br', 270, 230, { lp: 3 }]],
        bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['c2', 'br', 1]],
      },
    ],
  },
  {
    id: 'hydration', ch: 6, title: 'Acid-catalysed hydration', sub: 'Alkene + H₃O⁺ → alcohol', icon: '💧',
    intro: 'Three steps: protonate the alkene, let water attack, then remove the extra proton. The acid comes back at the end – it is a catalyst.',
    steps: [
      {
        atoms: [['c1', 'H2C', 170, 140], ['c2', 'CH', 250, 140], ['c3', 'CH3', 320, 95], ['h', 'H', 230, 245], ['o', 'OH2', 315, 245, { lp: 1, ch: 1 }]],
        bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['h', 'o', 1]],
        arrows: ['b:c1-c2>a:h', 'b:h-o>a:o'],
        hint: 'π bond → H of H₃O⁺; the H–O bond electrons go back to O.',
        why: 'Protonation at C1 gives the 2° carbocation; H<sub>3</sub>O<sup>+</sup> becomes water.',
      },
      {
        atoms: [['c1', 'CH3', 170, 140], ['c2', 'CH', 250, 140, { ch: 1 }], ['c3', 'CH3', 320, 95], ['w', 'OH2', 330, 245, { lp: 2 }]],
        bonds: [['c1', 'c2', 1], ['c2', 'c3', 1]],
        arrows: ['lp:w>a:c2'],
        hint: 'Water is the nucleophile: one of its lone pairs attacks the carbocation.',
        why: 'Water adds to the carbocation, giving a protonated alcohol (an oxonium ion).',
      },
      {
        atoms: [['c1', 'CH3', 170, 140], ['c2', 'CH', 250, 140], ['c3', 'CH3', 320, 95], ['o', 'O', 250, 220, { lp: 1, ch: 1 }], ['ha', 'H', 195, 270], ['hb', 'H', 305, 270], ['w2', 'H2O', 440, 270, { lp: 2 }]],
        bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['c2', 'o', 1], ['o', 'ha', 1], ['o', 'hb', 1]],
        arrows: ['lp:w2>a:hb', 'b:o-hb>a:o'],
        hint: 'A second water molecule acts as a base and removes an H from the O⁺.',
        why: 'Deprotonation gives <b>propan-2-ol</b> and regenerates H<sub>3</sub>O<sup>+</sup>.',
      },
      {
        atoms: [['c1', 'CH3', 170, 140], ['c2', 'CH', 250, 140], ['c3', 'CH3', 320, 95], ['o', 'OH', 250, 220, { lp: 2 }], ['w2', 'H3O', 450, 250, { lp: 1, ch: 1 }]],
        bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['c2', 'o', 1]],
        plus: [[375, 210, '+']],
      },
    ],
  },
  {
    id: 'br2', ch: 6, title: 'Bromine addition', sub: 'Bromonium ion → anti addition', icon: '🟤',
    intro: 'The π bond attacks Br<sub>2</sub>, kicking out bromide. Then bromide opens the bromonium ion from the back.',
    steps: [
      {
        atoms: [['c1', 'H2C', 200, 210], ['c2', 'CH', 280, 210], ['c3', 'CH3', 350, 255], ['br1', 'Br', 240, 135, { lp: 3 }], ['br2', 'Br', 240, 60, { lp: 3 }]],
        bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['br1', 'br2', 1]],
        arrows: ['b:c1-c2>a:br1', 'b:br1-br2>a:br2'],
        hint: 'π electrons attack the near Br; the Br–Br bond electrons leave with the far Br.',
        why: 'A cyclic <b>bromonium ion</b> forms (Br bridges both carbons, so no carbocation rearrangement) and Br<sup>−</sup> leaves.',
      },
      {
        atoms: [['c1', 'H2C', 200, 210], ['c2', 'CH', 280, 210], ['c3', 'CH3', 350, 255], ['br1', 'Br', 240, 140, { lp: 2, ch: 1 }], ['br2', 'Br', 300, 295, { lp: 4, ch: -1 }]],
        bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['br1', 'c1', 1], ['br1', 'c2', 1]],
        arrows: ['lp:br2>a:c2', 'b:br1-c2>a:br1'],
        hint: 'Bromide attacks a ring carbon from the side opposite the bridging Br (backside, like S<sub>N</sub>2); that C–Br⁺ bond breaks.',
        why: 'Backside attack opens the ring: the two Br atoms end up <b>anti</b>. Product: 1,2-dibromopropane.',
      },
      {
        atoms: [['c1', 'H2C', 200, 210], ['c2', 'CH', 280, 210], ['c3', 'CH3', 350, 255], ['br1', 'Br', 200, 135, { lp: 3 }], ['br2', 'Br', 280, 290, { lp: 3 }]],
        bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['br1', 'c1', 1], ['br2', 'c2', 1]],
      },
    ],
  },
  {
    id: 'sn2', ch: 9, title: 'S<sub>N</sub>2', sub: 'One step, backside attack', icon: '🎯',
    intro: 'In S<sub>N</sub>2 the nucleophile attacks and the leaving group leaves <b>at the same time</b> – two arrows, one step.',
    steps: [
      {
        atoms: [['o', 'HO', 110, 170, { lp: 3, ch: -1 }], ['c', 'CH3', 320, 170], ['br', 'Br', 420, 170, { lp: 3 }]],
        bonds: [['c', 'br', 1]],
        arrows: ['lp:o>a:c', 'b:c-br>a:br'],
        hint: 'Nucleophile’s lone pair → the carbon; the C–Br bond electrons → Br.',
        why: 'Concerted: the C–O bond forms as the C–Br bond breaks, with <b>inversion</b> of configuration. Rate = k[CH<sub>3</sub>Br][HO<sup>−</sup>].',
      },
      {
        atoms: [['o', 'HO', 230, 170, { lp: 2 }], ['c', 'CH3', 310, 170], ['br', 'Br', 470, 170, { lp: 4, ch: -1 }]],
        bonds: [['o', 'c', 1]],
        plus: [[395, 175, '+']],
      },
    ],
  },
  {
    id: 'sn1', ch: 9, title: 'S<sub>N</sub>1', sub: 'Carbocation first, then the nucleophile', icon: '🪜',
    intro: 'tert-Butyl bromide in water. The slow step comes first: the leaving group leaves on its own.',
    steps: [
      {
        atoms: [['c', 'C', 260, 165], ['m1', 'CH3', 195, 115], ['m2', 'CH3', 195, 220], ['m3', 'CH3', 330, 105], ['br', 'Br', 345, 215, { lp: 3 }], ['w', 'H2O', 530, 165, { lp: 2 }]],
        bonds: [['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1], ['c', 'br', 1]],
        arrows: ['b:c-br>a:br'],
        hint: 'Only one arrow: the C–Br bond breaks heterolytically; both electrons go to Br.',
        why: 'Ionisation is <b>rate-limiting</b> (rate = k[R–Br]). It is fast here only because the 3° carbocation is stabilised by hyperconjugation.',
      },
      {
        atoms: [['c', 'C', 260, 165, { ch: 1 }], ['m1', 'CH3', 195, 115], ['m2', 'CH3', 195, 220], ['m3', 'CH3', 330, 105], ['w', 'OH2', 400, 200, { lp: 2 }], ['br', 'Br', 560, 270, { lp: 4, ch: -1 }]],
        bonds: [['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1]],
        arrows: ['lp:w>a:c'],
        hint: 'Water’s lone pair attacks the flat carbocation.',
        why: 'The planar carbocation can be attacked from either face (racemisation at a stereocentre).',
      },
      {
        atoms: [['c', 'C', 260, 165], ['m1', 'CH3', 195, 115], ['m2', 'CH3', 195, 220], ['m3', 'CH3', 330, 105], ['o', 'O', 340, 210, { lp: 1, ch: 1 }], ['ha', 'H', 330, 285], ['hb', 'H', 410, 175], ['w2', 'H2O', 520, 175, { lp: 2 }]],
        bonds: [['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1], ['c', 'o', 1], ['o', 'ha', 1], ['o', 'hb', 1]],
        arrows: ['lp:w2>a:hb', 'b:o-hb>a:o'],
        hint: 'Another water removes a proton from the oxonium ion.',
        why: 'Deprotonation gives <b>tert-butyl alcohol</b>.',
      },
      {
        atoms: [['c', 'C', 260, 165], ['m1', 'CH3', 195, 115], ['m2', 'CH3', 195, 220], ['m3', 'CH3', 330, 105], ['o', 'OH', 345, 215, { lp: 2 }], ['w2', 'H3O', 520, 175, { lp: 1, ch: 1 }]],
        bonds: [['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1], ['c', 'o', 1]],
        plus: [[440, 180, '+']],
      },
    ],
  },
  {
    id: 'e2', ch: 9, title: 'E2', sub: 'Three arrows at once', icon: '🌀',
    intro: 'A strong base removes a β-hydrogen while the leaving group leaves. The C–H electrons become the new π bond.',
    steps: [
      {
        atoms: [['b', 'CH3O', 95, 120, { lp: 3, ch: -1 }], ['hb', 'H', 235, 120], ['cb', 'CH2', 300, 170], ['ca', 'CH', 380, 170], ['cm', 'CH3', 440, 115], ['br', 'Br', 410, 250, { lp: 3 }]],
        bonds: [['hb', 'cb', 1], ['cb', 'ca', 1], ['ca', 'cm', 1], ['ca', 'br', 1]],
        arrows: ['lp:b>a:hb', 'b:hb-cb>b:cb-ca', 'b:ca-br>a:br'],
        hint: 'Base lone pair → β-H; the C–H bond electrons → between the two carbons (new π bond); C–Br electrons → Br.',
        why: 'All in one step (rate = k[RBr][base]). The H and Br must be <b>anti-periplanar</b>. Product: propene.',
      },
      {
        atoms: [['b', 'CH3OH', 110, 120, { lp: 2 }], ['cb', 'H2C', 300, 170], ['ca', 'CH', 380, 170], ['cm', 'CH3', 440, 115], ['br', 'Br', 470, 255, { lp: 4, ch: -1 }]],
        bonds: [['cb', 'ca', 2], ['ca', 'cm', 1]],
      },
    ],
  },
  {
    id: 'e1', ch: 9, title: 'E1', sub: 'Carbocation, then lose a proton', icon: '🪂',
    intro: 'The same carbocation as in S<sub>N</sub>1 – but this time water acts as a base, not a nucleophile.',
    steps: [
      {
        atoms: [['c', 'C', 280, 175], ['cb', 'CH2', 210, 125], ['hb', 'H', 150, 80], ['m2', 'CH3', 215, 230], ['m3', 'CH3', 350, 120], ['br', 'Br', 365, 225, { lp: 3 }]],
        bonds: [['c', 'cb', 1], ['cb', 'hb', 1], ['c', 'm2', 1], ['c', 'm3', 1], ['c', 'br', 1]],
        arrows: ['b:c-br>a:br'],
        hint: 'First the leaving group leaves on its own (rate-limiting).',
        why: 'Same first step as S<sub>N</sub>1: a 3° carbocation.',
      },
      {
        atoms: [['c', 'C', 280, 175, { ch: 1 }], ['cb', 'CH2', 210, 125], ['hb', 'H', 150, 80], ['m2', 'CH3', 215, 230], ['m3', 'CH3', 350, 120], ['w', 'OH2', 60, 140, { lp: 2 }], ['br', 'Br', 540, 260, { lp: 4, ch: -1 }]],
        bonds: [['c', 'cb', 1], ['cb', 'hb', 1], ['c', 'm2', 1], ['c', 'm3', 1]],
        arrows: ['lp:w>a:hb', 'b:hb-cb>b:cb-c'],
        hint: 'Water removes the H on the carbon next to C⁺; that C–H bond becomes the π bond.',
        why: 'Loss of a β-proton gives the alkene (2-methylpropene). Heat favours E1 over S<sub>N</sub>1.',
      },
      {
        atoms: [['c', 'C', 280, 175], ['cb', 'H2C', 210, 125], ['m2', 'CH3', 215, 230], ['m3', 'CH3', 350, 120], ['w', 'H3O', 75, 140, { lp: 1, ch: 1 }]],
        bonds: [['c', 'cb', 2], ['c', 'm2', 1], ['c', 'm3', 1]],
      },
    ],
  },
  {
    id: 'acyl', ch: 15, title: 'Nucleophilic acyl substitution', sub: 'Addition, then elimination', icon: '🔁',
    intro: 'Methoxide + acetyl chloride. The C=O π bond opens to make a tetrahedral intermediate, then closes again and kicks out the best leaving group.',
    steps: [
      {
        atoms: [['nu', 'CH3O', 105, 130, { lp: 3, ch: -1 }], ['c', 'C', 320, 170], ['o', 'O', 320, 95, { lp: 2 }], ['m', 'CH3', 255, 220], ['cl', 'Cl', 390, 220, { lp: 3 }]],
        bonds: [['c', 'o', 2], ['c', 'm', 1], ['c', 'cl', 1]],
        arrows: ['lp:nu>a:c', 'b:c-o>a:o'],
        hint: 'Nucleophile → carbonyl carbon; the π electrons of C=O go up onto O.',
        why: 'The <b>tetrahedral intermediate</b> forms: O now carries a negative charge.',
      },
      {
        atoms: [['nu', 'CH3O', 225, 130, { lp: 2 }], ['c', 'C', 320, 170], ['o', 'O', 320, 90, { lp: 3, ch: -1 }], ['m', 'CH3', 260, 235], ['cl', 'Cl', 395, 220, { lp: 3 }]],
        bonds: [['c', 'o', 1], ['c', 'm', 1], ['c', 'cl', 1], ['c', 'nu', 1]],
        arrows: ['lp:o>b:o-c', 'b:c-cl>a:cl'],
        hint: 'A lone pair on O⁻ comes back down to re-form C=O, and chloride (the weakest base) leaves.',
        why: 'The intermediate collapses and expels the <b>weaker base</b> (Cl<sup>−</sup>, not CH<sub>3</sub>O<sup>−</sup>). Product: methyl acetate.',
      },
      {
        atoms: [['nu', 'CH3O', 245, 140, { lp: 2 }], ['c', 'C', 320, 170], ['o', 'O', 320, 95, { lp: 2 }], ['m', 'CH3', 380, 215], ['cl', 'Cl', 500, 220, { lp: 4, ch: -1 }]],
        bonds: [['c', 'o', 2], ['c', 'm', 1], ['c', 'nu', 1]],
      },
    ],
  },
  {
    id: 'grignard', ch: 16, title: 'Grignard + ketone', sub: 'C–C bond formation', icon: '🧪',
    intro: 'The C–Mg bond is polarised so that carbon is nucleophilic. It attacks the carbonyl carbon of acetone.',
    steps: [
      {
        atoms: [['mg', 'BrMg', 60, 165], ['cg', 'CH3', 140, 165], ['c', 'C', 320, 175], ['o', 'O', 320, 100, { lp: 2 }], ['m1', 'CH3', 255, 225], ['m2', 'CH3', 385, 225]],
        bonds: [['mg', 'cg', 1], ['c', 'o', 2], ['c', 'm1', 1], ['c', 'm2', 1]],
        arrows: ['b:mg-cg>a:c', 'b:c-o>a:o'],
        hint: 'The C–Mg bond electrons attack the carbonyl carbon; the C=O π electrons go onto O.',
        why: 'A new <b>C–C bond</b>! The product is a magnesium alkoxide.',
      },
      {
        atoms: [['mg', 'MgBr', 90, 90, { ch: 1 }], ['cg', 'CH3', 320, 250], ['c', 'C', 320, 175], ['o', 'O', 320, 100, { lp: 3, ch: -1 }], ['m1', 'CH3', 250, 175], ['m2', 'CH3', 390, 175], ['h', 'H', 420, 70], ['ow', 'OH2', 500, 70, { lp: 1, ch: 1 }]],
        bonds: [['c', 'cg', 1], ['c', 'o', 1], ['c', 'm1', 1], ['c', 'm2', 1], ['h', 'ow', 1]],
        arrows: ['lp:o>a:h', 'b:h-ow>a:ow'],
        hint: 'Acid work-up: the alkoxide O⁻ takes a proton from H₃O⁺.',
        why: 'Protonation gives the alcohol: <b>2-methylpropan-2-ol</b> (a 3° alcohol from a ketone).',
      },
      {
        atoms: [['cg', 'CH3', 320, 250], ['c', 'C', 320, 175], ['o', 'OH', 320, 100, { lp: 2 }], ['m1', 'CH3', 250, 175], ['m2', 'CH3', 390, 175], ['ow', 'H2O', 510, 90, { lp: 2 }]],
        bonds: [['c', 'cg', 1], ['c', 'o', 1], ['c', 'm1', 1], ['c', 'm2', 1]],
      },
    ],
  },
  {
    id: 'nabh4', ch: 16, title: 'Hydride reduction', sub: 'NaBH₄ + aldehyde', icon: '⚡',
    intro: 'BH<sub>4</sub><sup>−</sup> delivers a hydride (H<sup>−</sup>, the B–H bond electrons) to the carbonyl carbon.',
    steps: [
      {
        atoms: [['b', 'BH3', 90, 170, { ch: -1 }], ['h', 'H', 165, 170], ['c', 'C', 330, 170], ['o', 'O', 330, 95, { lp: 2 }], ['et', 'CH2CH3', 255, 225], ['hc', 'H', 395, 220]],
        bonds: [['b', 'h', 1], ['c', 'o', 2], ['c', 'et', 1], ['c', 'hc', 1]],
        arrows: ['b:b-h>a:c', 'b:c-o>a:o'],
        hint: 'The B–H bond electrons (with the H) go to the carbonyl carbon; the C=O π electrons go onto O.',
        why: 'Hydride adds to the carbonyl carbon: an alkoxide forms.',
      },
      {
        atoms: [['hn', 'H', 330, 245], ['c', 'C', 330, 170], ['o', 'O', 330, 95, { lp: 3, ch: -1 }], ['et', 'CH2CH3', 245, 170], ['hc', 'H', 400, 170], ['h2', 'H', 420, 60], ['ow', 'OCH3', 505, 60, { lp: 2 }]],
        bonds: [['c', 'hn', 1], ['c', 'o', 1], ['c', 'et', 1], ['c', 'hc', 1], ['h2', 'ow', 1]],
        arrows: ['lp:o>a:h2', 'b:h2-ow>a:ow'],
        hint: 'The alkoxide takes a proton from the solvent (methanol).',
        why: 'Protonation gives <b>propan-1-ol</b>. Aldehyde → 1° alcohol; ketone → 2° alcohol.',
      },
      {
        atoms: [['hn', 'H', 330, 245], ['c', 'C', 330, 170], ['o', 'OH', 330, 95, { lp: 2 }], ['et', 'CH2CH3', 245, 170], ['hc', 'H', 400, 170], ['ow', 'OCH3', 520, 80, { lp: 3, ch: -1 }]],
        bonds: [['c', 'hn', 1], ['c', 'o', 1], ['c', 'et', 1], ['c', 'hc', 1]],
      },
    ],
  },
  {
    id: 'enolate', ch: 17, title: 'Enolate formation', sub: 'α-Hydrogen + base', icon: '🔆',
    intro: 'The C–H next to a carbonyl is acidic (pK<sub>a</sub> ≈ 20) because its electrons can be shared with the carbonyl oxygen.',
    steps: [
      {
        atoms: [['b', 'HO', 90, 110, { lp: 3, ch: -1 }], ['ha', 'H', 235, 110], ['ca', 'CH2', 300, 165], ['c', 'C', 380, 165], ['o', 'O', 380, 90, { lp: 2 }], ['m', 'CH3', 445, 215]],
        bonds: [['ha', 'ca', 1], ['ca', 'c', 1], ['c', 'o', 2], ['c', 'm', 1]],
        arrows: ['lp:b>a:ha', 'b:ha-ca>b:ca-c', 'b:c-o>a:o'],
        hint: 'Base → α-H; the C–H electrons → between Cα and the carbonyl C; the C=O π electrons → onto O.',
        why: 'The <b>enolate</b>: the negative charge is shared by carbon and (mostly) oxygen – that resonance is why α-H’s are acidic.',
      },
      {
        atoms: [['b', 'H2O', 110, 110, { lp: 2 }], ['ca', 'CH2', 300, 165], ['c', 'C', 380, 165], ['o', 'O', 380, 90, { lp: 3, ch: -1 }], ['m', 'CH3', 445, 215]],
        bonds: [['ca', 'c', 2], ['c', 'o', 1], ['c', 'm', 1]],
      },
    ],
  },
];
