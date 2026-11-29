/* Resonance Builder and Radical Arrows levels (same scene format as arrows-data.js), and the pack registry.
   Resonance: each step is one resonance contributor; drawing its arrows gives the next one.
   Radicals (fish: true): half-headed arrows, each moves ONE electron. Atoms can carry rad: n single electrons;
   mids: [[a, b]] are places where a new bond forms between atoms that are not bonded yet. */
(function () {
  // benzene ring geometry
  const R = (i, cx = 320, cy = 165, r = 68) => [cx + r * Math.cos(Math.PI / 2 - i * Math.PI / 3), cy - r * Math.sin(Math.PI / 2 - i * Math.PI / 3)];
  const ring = (labels = ['', '', '', '', '', '']) => labels.map((l, i) => ['c' + (i + 1), l, ...R(i)]);

  const RES = [
    {
      id: 'res-allyl', ch: 8, title: 'Allyl cation', sub: 'π electrons move toward a positive charge', icon: '➕',
      intro: 'Resonance contributors differ only in where the <b>π electrons and lone pairs</b> are – the atoms never move. Here the π bond moves toward the empty p orbital of C⁺.',
      steps: [
        { atoms: [['c1', 'H2C', 220, 175], ['c2', 'CH', 300, 130], ['c3', 'CH2', 380, 175, { ch: 1 }]], bonds: [['c1', 'c2', 2], ['c2', 'c3', 1]],
          arrows: ['b:c1-c2>b:c2-c3'], hint: 'Start at the C=C π bond and end on the bond between the middle carbon and C⁺.',
          why: 'The π electrons now form the C2=C3 bond, so the <b>positive charge moves to C1</b>. The real ion is the hybrid: each end carbon carries ½+.' },
        { atoms: [['c1', 'H2C', 220, 175, { ch: 1 }], ['c2', 'CH', 300, 130], ['c3', 'CH2', 380, 175]], bonds: [['c1', 'c2', 1], ['c2', 'c3', 2]] },
      ],
      final: { q: 'In the resonance hybrid of the allyl cation, where is the positive charge?', opts: ['Shared equally by the two end carbons', 'Only on the CH<sub>2</sub> that started with it', 'On the middle carbon', 'On all three carbons equally'], correct: 0, why: 'The two contributors are equivalent, so each end carbon carries half of the positive charge; the middle carbon never does.' },
    },
    {
      id: 'res-acetate', ch: 8, title: 'Carboxylate ion', sub: 'A lone pair moves in, a π bond moves out', icon: '🔄',
      intro: 'Acetate: a lone pair on O⁻ forms a new π bond, and the old C=O π electrons move onto the other oxygen. <b>Arrows start at a lone pair, never at a charge.</b>',
      steps: [
        { atoms: [['c', 'C', 320, 170], ['o1', 'O', 320, 95, { lp: 2 }], ['o2', 'O', 390, 215, { lp: 3, ch: -1 }], ['m', 'CH3', 250, 215]], bonds: [['c', 'o1', 2], ['c', 'o2', 1], ['c', 'm', 1]],
          arrows: ['lp:o2>b:c-o2', 'b:c-o1>a:o1'], hint: 'Lone pair on O⁻ → the C–O bond (new π bond); the C=O π electrons → the top O.',
          why: 'Now the top oxygen carries the negative charge. Two equivalent contributors → the charge is <b>delocalised</b> over both oxygens. That is why carboxylic acids are so acidic.' },
        { atoms: [['c', 'C', 320, 170], ['o1', 'O', 320, 95, { lp: 3, ch: -1 }], ['o2', 'O', 390, 215, { lp: 2 }], ['m', 'CH3', 250, 215]], bonds: [['c', 'o1', 1], ['c', 'o2', 2], ['c', 'm', 1]] },
      ],
      final: { q: 'In the hybrid, each oxygen of acetate carries…', opts: ['half a negative charge', 'a full negative charge', 'no charge', 'a third of a negative charge'], correct: 0, why: 'One negative charge shared equally by two oxygens: ½− each. Both C–O bonds are the same length.' },
    },
    {
      id: 'res-amide', ch: 8, title: 'Amide', sub: 'Which contributor matters more?', icon: '⚖️',
      intro: 'The nitrogen lone pair of an amide is delocalised onto the carbonyl oxygen. Draw the arrows, then judge the contributors.',
      steps: [
        { atoms: [['c', 'C', 320, 170], ['o', 'O', 320, 95, { lp: 2 }], ['n', 'NH2', 395, 215, { lp: 1 }], ['m', 'CH3', 250, 215]], bonds: [['c', 'o', 2], ['c', 'n', 1], ['c', 'm', 1]],
          arrows: ['lp:n>b:c-n', 'b:c-o>a:o'], hint: 'N lone pair → the C–N bond; C=O π electrons → O.',
          why: 'N now has a + charge and O a − charge. This contributor explains why amides are planar, have restricted C–N rotation and an N that is barely basic.' },
        { atoms: [['c', 'C', 320, 170], ['o', 'O', 320, 95, { lp: 3, ch: -1 }], ['n', 'NH2', 395, 215, { ch: 1 }], ['m', 'CH3', 250, 215]], bonds: [['c', 'o', 1], ['c', 'n', 2], ['c', 'm', 1]] },
      ],
      final: { q: 'Which contributor contributes more to the real structure of the amide?', opts: ['The first one (no separated charges)', 'The second one (separated charges)', 'Both contribute equally'], correct: 0, why: 'Contributors with <b>separated charges</b> are less stable. The neutral one is the major contributor, but the minor one still matters (planarity, rotation barrier).' },
    },
    {
      id: 'res-enone', ch: 8, title: 'Conjugated enone', sub: 'Electrons move toward the more electronegative atom', icon: '🎯',
      intro: 'In but-3-en-2-one the electrons could move left or right – they always move <b>toward the more electronegative atom</b>, oxygen.',
      steps: [
        { atoms: [['c1', 'H2C', 160, 175], ['c2', 'CH', 235, 135], ['c3', 'C', 310, 175], ['o', 'O', 310, 255, { lp: 2 }], ['m', 'CH3', 385, 135]], bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'o', 2], ['c3', 'm', 1]],
          arrows: ['b:c3-o>a:o', 'b:c1-c2>b:c2-c3'], hint: 'C=O π electrons → onto O; then the C=C π electrons → the C2–C3 bond.',
          why: 'O gets the negative charge and the <b>β-carbon (CH<sub>2</sub>) becomes positive</b>. That is why nucleophiles can add to the β-carbon of α,β-unsaturated carbonyls (conjugate addition).' },
        { atoms: [['c1', 'H2C', 160, 175, { ch: 1 }], ['c2', 'CH', 235, 135], ['c3', 'C', 310, 175], ['o', 'O', 310, 255, { lp: 3, ch: -1 }], ['m', 'CH3', 385, 135]], bonds: [['c1', 'c2', 1], ['c2', 'c3', 2], ['c3', 'o', 1], ['c3', 'm', 1]] },
      ],
      final: { q: 'Besides the carbonyl carbon, which carbon of the enone is electrophilic?', opts: ['The terminal CH<sub>2</sub> (β-carbon)', 'The CH next to the C=O (α-carbon)', 'The methyl carbon'], correct: 0, why: 'The contributor puts a + charge on the β-carbon, so it is δ+ in the hybrid.' },
    },
    {
      id: 'res-allylanion', ch: 8, title: 'Allyl anion', sub: 'A lone pair moves toward an sp² carbon', icon: '➖',
      intro: 'A lone pair next to a π bond is delocalised: it moves toward the doubly bonded carbon, and the π bond moves on.',
      steps: [
        { atoms: [['c1', 'H2C', 220, 175], ['c2', 'CH', 300, 130], ['c3', 'CH2', 380, 175, { lp: 1, ch: -1 }]], bonds: [['c1', 'c2', 2], ['c2', 'c3', 1]],
          arrows: ['lp:c3>b:c2-c3', 'b:c1-c2>a:c1'], hint: 'Lone pair on C⁻ → the C2–C3 bond; the C1=C2 π electrons → C1.',
          why: 'The negative charge is shared by the two end carbons – the allyl anion is more stable than a localised carbanion.' },
        { atoms: [['c1', 'H2C', 220, 175, { lp: 1, ch: -1 }], ['c2', 'CH', 300, 130], ['c3', 'CH2', 380, 175]], bonds: [['c1', 'c2', 1], ['c2', 'c3', 2]] },
      ],
    },
    {
      id: 'res-carbonate', ch: 8, title: 'Carbonate ion', sub: 'Three contributors', icon: '🔺',
      intro: 'CO<sub>3</sub><sup>2−</sup> has three equivalent contributors. Draw the arrows twice to visit all three.',
      steps: [
        { atoms: [['c', 'C', 320, 170], ['o1', 'O', 320, 92, { lp: 2 }], ['o2', 'O', 250, 215, { lp: 3, ch: -1 }], ['o3', 'O', 390, 215, { lp: 3, ch: -1 }]], bonds: [['c', 'o1', 2], ['c', 'o2', 1], ['c', 'o3', 1]],
          arrows: ['lp:o2>b:c-o2', 'b:c-o1>a:o1'], hint: 'Lone pair on the lower-left O⁻ → its C–O bond; the C=O π electrons → the top O.',
          why: 'Second contributor: the double bond is now to the lower-left oxygen.' },
        { atoms: [['c', 'C', 320, 170], ['o1', 'O', 320, 92, { lp: 3, ch: -1 }], ['o2', 'O', 250, 215, { lp: 2 }], ['o3', 'O', 390, 215, { lp: 3, ch: -1 }]], bonds: [['c', 'o1', 1], ['c', 'o2', 2], ['c', 'o3', 1]],
          arrows: ['lp:o3>b:c-o3', 'b:c-o2>a:o2'], hint: 'Now the lower-right O⁻ lone pair → its C–O bond; the C=O π electrons → the lower-left O.',
          why: 'Third contributor. All three are equivalent.' },
        { atoms: [['c', 'C', 320, 170], ['o1', 'O', 320, 92, { lp: 3, ch: -1 }], ['o2', 'O', 250, 215, { lp: 3, ch: -1 }], ['o3', 'O', 390, 215, { lp: 2 }]], bonds: [['c', 'o1', 1], ['c', 'o2', 1], ['c', 'o3', 2]] },
      ],
      final: { q: 'In the hybrid, each oxygen of carbonate carries…', opts: ['⅔ of a negative charge', 'a full negative charge', '½ of a negative charge', '⅓ of a negative charge'], correct: 0, why: 'Two negative charges shared by three equivalent oxygens: −⅔ each.' },
    },
    {
      id: 'res-benzene', ch: 8, title: 'Benzene', sub: 'Three π bonds move at once', icon: '⬡',
      intro: 'Benzene’s two Kekulé structures interconvert by moving all three π bonds one position around the ring.',
      steps: [
        { atoms: ring(), bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 2], ['c4', 'c5', 1], ['c5', 'c6', 2], ['c6', 'c1', 1]],
          arrows: ['b:c1-c2>b:c2-c3', 'b:c3-c4>b:c4-c5', 'b:c5-c6>b:c6-c1'], hint: 'Each π bond moves clockwise into the neighbouring single bond.',
          why: 'The two contributors are identical in energy, so the hybrid has six equal C–C bonds – and a large <b>resonance (delocalisation) energy</b>.' },
        { atoms: ring(), bonds: [['c1', 'c2', 1], ['c2', 'c3', 2], ['c3', 'c4', 1], ['c4', 'c5', 2], ['c5', 'c6', 1], ['c6', 'c1', 2]] },
      ],
    },
  ];

  const RAD = [
    {
      id: 'rad-homolysis', ch: 12, fish: true, title: 'Homolysis', sub: 'Cl–Cl breaks into two radicals', icon: '✂️',
      intro: 'Light breaks the Cl–Cl bond so that <b>each Cl keeps one electron</b>. Each electron moves on its own, so you need <b>two half-headed (fishhook) arrows</b>, both starting at the bond.',
      steps: [
        { atoms: [['a', 'Cl', 225, 170, { lp: 3 }], ['b', 'Cl', 415, 170, { lp: 3 }]], bonds: [['a', 'b', 1]], plus: [[320, 105, 'hν']],
          arrows: ['b:a-b>a:a', 'b:a-b>a:b'], hint: 'Drag from the Cl–Cl bond to the left Cl, then again from the bond to the right Cl.',
          why: 'Homolytic cleavage: two chlorine <b>radicals</b>, each with 7 valence electrons. This is the initiation step of radical halogenation.' },
        { atoms: [['a', 'Cl', 220, 170, { lp: 3, rad: 1 }], ['b', 'Cl', 420, 170, { lp: 3, rad: 1 }]], bonds: [], plus: [[320, 175, '+']] },
      ],
    },
    {
      id: 'rad-abstract', ch: 12, fish: true, title: 'H abstraction', sub: 'Cl• takes an H from methane', icon: '🦅',
      intro: 'The chlorine radical takes a hydrogen atom from CH<sub>4</sub>. One bond forms (Cl–H) and one breaks (H–C): three single-electron arrows.',
      steps: [
        { atoms: [['cl', 'Cl', 130, 170, { lp: 3, rad: 1 }], ['h', 'H', 255, 170], ['c', 'CH3', 330, 170]], bonds: [['h', 'c', 1]], mids: [['cl', 'h']],
          arrows: ['r:cl>m:cl-h', 'b:h-c>m:cl-h', 'b:h-c>a:c'], hint: 'Cl’s single electron → the space between Cl and H; one electron of the H–C bond → the same space; the other → C.',
          why: 'H–Cl forms and a <b>methyl radical</b> is left behind. Propagation step 1.' },
        { atoms: [['cl', 'Cl', 170, 170, { lp: 3 }], ['h', 'H', 240, 170], ['c', 'CH3', 400, 170, { rad: 1 }]], bonds: [['cl', 'h', 1]], plus: [[320, 175, '+']] },
      ],
    },
    {
      id: 'rad-propagate', ch: 12, fish: true, title: 'Chain propagation', sub: 'CH₃• + Cl₂', icon: '🔗',
      intro: 'The methyl radical attacks Cl<sub>2</sub>: a new C–Cl bond forms and a new Cl• is released to carry on the chain.',
      steps: [
        { atoms: [['c', 'CH3', 110, 170, { rad: 1 }], ['a', 'Cl', 260, 170, { lp: 3 }], ['b', 'Cl', 370, 170, { lp: 3 }]], bonds: [['a', 'b', 1]], mids: [['c', 'a']],
          arrows: ['r:c>m:c-a', 'b:a-b>m:c-a', 'b:a-b>a:b'], hint: 'C’s single electron → between C and the near Cl; one electron of Cl–Cl → the same place; the other → the far Cl.',
          why: 'Chloromethane forms and Cl• is regenerated – one initiation event can make thousands of molecules.' },
        { atoms: [['c', 'CH3', 190, 170], ['a', 'Cl', 265, 170, { lp: 3 }], ['b', 'Cl', 430, 170, { lp: 3, rad: 1 }]], bonds: [['c', 'a', 1]], plus: [[350, 175, '+']] },
      ],
    },
    {
      id: 'rad-terminate', ch: 12, fish: true, title: 'Termination', sub: 'Two radicals combine', icon: '🤝',
      intro: 'When two radicals meet, each gives one electron to the new bond: two fishhook arrows pointing to the same place.',
      steps: [
        { atoms: [['a', 'H3C', 210, 170, { rad: 1 }], ['b', 'CH3', 410, 170, { rad: 1 }]], bonds: [], mids: [['a', 'b']],
          arrows: ['r:a>m:a-b', 'r:b>m:a-b'], hint: 'Each single electron → the space between the two carbons.',
          why: 'Ethane forms and the chain stops. Termination steps are rare because radicals are scarce.' },
        { atoms: [['a', 'H3C', 280, 170], ['b', 'CH3', 360, 170]], bonds: [['a', 'b', 1]] },
      ],
    },
    {
      id: 'rad-peroxide', ch: 6, fish: true, title: 'Peroxide initiation', sub: 'The weak O–O bond', icon: '💥',
      intro: 'Peroxides (ROOR) start radical reactions because the O–O bond is weak. Break it homolytically.',
      steps: [
        { atoms: [['a', 'RO', 225, 170, { lp: 2 }], ['b', 'OR', 415, 170, { lp: 2 }]], bonds: [['a', 'b', 1]], plus: [[320, 105, 'heat or hν']],
          arrows: ['b:a-b>a:a', 'b:a-b>a:b'], hint: 'Two fishhooks from the O–O bond, one to each O.',
          why: 'Two alkoxy radicals (RO•). With HBr they make Br• (RO• + H–Br → ROH + Br•), which adds to alkenes anti-Markovnikov.' },
        { atoms: [['a', 'RO', 220, 170, { lp: 2, rad: 1 }], ['b', 'OR', 420, 170, { lp: 2, rad: 1 }]], bonds: [], plus: [[320, 175, '+']] },
      ],
    },
    {
      id: 'rad-hbr', ch: 6, fish: true, title: 'Br• + propene', sub: 'Why HBr/peroxide is anti-Markovnikov', icon: '↩️',
      intro: 'The bromine radical adds to the alkene so that the <b>more stable radical</b> forms. One π electron pairs with Br’s electron; the other stays on carbon.',
      steps: [
        { atoms: [['br', 'Br', 140, 110, { lp: 3, rad: 1 }], ['c1', 'H2C', 250, 175], ['c2', 'CH', 330, 175], ['c3', 'CH3', 400, 125]], bonds: [['c1', 'c2', 2], ['c2', 'c3', 1]], mids: [['br', 'c1'], ['br', 'c2']],
          arrows: ['r:br>m:br-c1', 'b:c1-c2>m:br-c1', 'b:c1-c2>a:c2'], hint: 'Br’s electron → between Br and the CH<sub>2</sub> end; one π electron → there too; the other π electron → the CH carbon.',
          why: 'Br adds to the <b>terminal</b> carbon, leaving a 2° radical on C2 (more stable than 1°). H then comes from HBr – so Br ends up on C1: anti-Markovnikov.' },
        { atoms: [['br', 'Br', 250, 100, { lp: 3 }], ['c1', 'H2C', 250, 175], ['c2', 'CH', 330, 175, { rad: 1 }], ['c3', 'CH3', 400, 125]], bonds: [['br', 'c1', 1], ['c1', 'c2', 1], ['c2', 'c3', 1]] },
      ],
      final: { q: 'Why does Br• add to the CH<sub>2</sub> end of propene?', opts: ['It gives the more stable 2° radical', 'It gives a carbocation', 'CH<sub>2</sub> is more electronegative', 'It follows Markovnikov’s rule'], correct: 0, why: 'Radical stability: 3° > 2° > 1°. Adding to C1 leaves the radical on the more substituted C2.' },
    },
    {
      id: 'rad-allyl', ch: 12, fish: true, title: 'Allyl radical resonance', sub: 'Single-electron arrows in resonance', icon: '🌗',
      intro: 'Radicals have resonance contributors too – drawn with half-headed arrows, because only single electrons move.',
      steps: [
        { atoms: [['c1', 'H2C', 220, 175], ['c2', 'CH', 300, 130], ['c3', 'CH2', 380, 175, { rad: 1 }]], bonds: [['c1', 'c2', 2], ['c2', 'c3', 1]],
          arrows: ['r:c3>b:c2-c3', 'b:c1-c2>b:c2-c3', 'b:c1-c2>a:c1'], hint: 'The single electron → the C2–C3 bond; one π electron → the same bond; the other π electron → C1.',
          why: 'The unpaired electron is shared by both end carbons. That delocalisation is why allylic hydrogens are abstracted so easily (NBS bromination).' },
        { atoms: [['c1', 'H2C', 220, 175, { rad: 1 }], ['c2', 'CH', 300, 130], ['c3', 'CH2', 380, 175]], bonds: [['c1', 'c2', 1], ['c2', 'c3', 2]] },
      ],
      final: { q: 'Why is the allyl radical more stable than a propyl radical?', opts: ['The unpaired electron is delocalised over two carbons', 'It is a tertiary radical', 'It has a complete octet', 'It has a negative charge'], correct: 0, why: 'Electron delocalisation (resonance) stabilises it.' },
    },
  ];

  window.OCQ_RES = RES;
  window.OCQ_RAD = RAD;
  window.OCQ_PACKS = {
    mech: { route: '#/game/arrows', title: '🏹 Arrow Pusher', list: window.OCQ_MECH || [], bookPage: 262 },
    res: {
      route: '#/game/resonance', title: '🔄 Resonance Builder', list: RES, bookPage: 419,
      lede: 'Draw the curved arrows that turn one resonance contributor into the next. Only electrons move – π bonds and lone pairs – never atoms. Then judge which contributor matters most.',
      how: ['Drag from a <b>lone pair</b> or a <b>π bond</b> to an atom or bond, exactly as in Arrow Pusher.', 'Electrons move toward an sp² atom or a positive charge – and toward the <b>more electronegative</b> atom when there is a choice.', 'Arrows start at a lone pair, <b>never at a charge</b>.', 'Some levels end with a question about the hybrid.'],
    },
    rad: {
      route: '#/game/radicals', title: '🪝 Radical Arrows', list: RAD, bookPage: 600,
      lede: 'Radical steps move <b>one electron at a time</b>, drawn with half-headed (fishhook) arrows. Break bonds homolytically, form bonds from two single electrons, and follow a radical chain.',
      how: ['Each arrow moves <b>one</b> electron: start at a single dot (unpaired electron) or at a bond.', 'Breaking a bond evenly needs <b>two</b> fishhooks from the same bond, one to each atom.', 'When a new bond forms between two atoms, drop the arrow in the <b>empty space between them</b>.', 'Draw the arrows of a step in any order.'],
    },
  };
})();
