/* Acid–Base Arena – follows the book's "Acids and Bases" tutorial (after chapter 2).
   Hands-on rounds: pull a proton off / drop a proton on, toss the proton between two reactants,
   tip the equilibrium, rank acids or bases by dragging cards, and set the pH with a slider. No timer. */
(function () {
  'use strict';
  let A, K;
  const sub = s => String(s).replace(/(\d)/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);

  // ---------- content (book tutorial sections, in order) ----------
  // pull: pieces of a formula; {h:true, ok} is a hydrogen chip you can pull off
  // drop: pieces; {site:true, ok} is where H+ can land
  const LEVELS = [
    {
      id: 'ab-conj', title: 'Conjugate acids & bases', icon: '🔁', sec: 'An acid and its conjugate base · A base and its conjugate acid',
      intro: 'An acid <b>loses</b> a proton (it keeps the electron pair); a base <b>gains</b> one with a lone pair. Drag the right proton.',
      rounds: [
        { type: 'pull', q: 'Pull off the proton to make the <b>conjugate base</b> of methanol.', parts: ['C', { h: true, ok: false, n: 3 }, '–O–', { h: true, ok: true }], result: 'CH₃O⁻', why: 'Only the O–H proton is acidic (pK<sub>a</sub> 15.5); C–H bonds are far less acidic. The O keeps the electron pair → methoxide.' },
        { type: 'pull', q: 'Make the <b>conjugate base</b> of acetic acid.', parts: ['C', { h: true, ok: false, n: 3 }, '–C(=O)–O–', { h: true, ok: true }], result: 'CH₃COO⁻', why: 'The carboxylic O–H (pK<sub>a</sub> 4.8). A neutral acid gives a negatively charged conjugate base.' },
        { type: 'pull', q: 'Make the <b>conjugate base</b> of the methylammonium ion.', parts: ['CH₃–N', { h: true, ok: true, n: 3 }, '⁺'], result: 'CH₃NH₂', why: 'A positively charged acid gives a <b>neutral</b> conjugate base (the charge drops by one).' },
        { type: 'drop', q: 'Drop the proton where it bonds to make the <b>conjugate acid</b> of methoxide.', parts: [{ site: true, ok: false, t: 'CH₃' }, { site: true, ok: true, t: 'O' }, '⁻'], result: 'CH₃OH', why: 'A base needs a <b>lone pair</b> to bond to H<sup>+</sup>: O⁻ has three. A negative base gives a neutral conjugate acid.' },
        { type: 'drop', q: 'Make the <b>conjugate acid</b> of ammonia.', parts: [{ site: true, ok: true, t: 'N' }, { site: true, ok: false, t: 'H₃' }], result: 'NH₄⁺', why: 'N’s lone pair bonds to H<sup>+</sup>: a neutral base gives a positively charged conjugate acid.' },
        { type: 'drop', q: 'Make the <b>conjugate acid</b> of methanol.', parts: [{ site: true, ok: false, t: 'CH₃' }, { site: true, ok: true, t: 'O' }, { site: true, ok: false, t: 'H' }], result: 'CH₃OH₂⁺', why: 'Protonating the oxygen (it has two lone pairs) gives the oxonium ion, pK<sub>a</sub> −2.5.' },
      ],
    },
    {
      id: 'ab-who', title: 'Who gives the proton?', icon: '🏐', sec: 'The products of an acid–base reaction',
      intro: 'When both reactants could act as acids, the one with the <b>lower pK<sub>a</sub></b> (the stronger acid) gives up the proton. Drag H<sup>+</sup> from the acid to the base.',
      rounds: [
        { type: 'toss', a: ['CH₃COOH', 4.8], b: ['H₂O', 15.7], why: 'Acetic acid (4.8) is the stronger acid; water accepts the proton → CH<sub>3</sub>COO<sup>−</sup> + H<sub>3</sub>O<sup>+</sup>.' },
        { type: 'toss', a: ['CH₃NH₂', 40], b: ['CH₃OH', 15.5], ans: 'b', why: 'Methanol (15.5) is a far stronger acid than methylamine (40), so methanol protonates the amine.' },
        { type: 'toss', a: ['HBr', -9], b: ['CH₃OH', 15.5], why: 'HBr is a very strong acid; methanol is the base → Br<sup>−</sup> + CH<sub>3</sub>OH<sub>2</sub><sup>+</sup>.' },
        { type: 'toss', a: ['NH₃', 36], b: ['H₂O', 15.7], ans: 'b', why: 'Water (15.7) is more acidic than ammonia (36): H<sub>2</sub>O gives the proton to NH<sub>3</sub> → NH<sub>4</sub><sup>+</sup> + HO<sup>−</sup>.' },
        { type: 'toss', a: ['HCl', -7], b: ['CH₃NH₂', 40], why: 'HCl protonates the amine: Cl<sup>−</sup> + CH<sub>3</sub>NH<sub>3</sub><sup>+</sup>.' },
      ],
    },
    {
      id: 'ab-eq', title: 'Tip the equilibrium', icon: '⚖️', sec: 'The position of equilibrium',
      intro: 'An acid–base equilibrium favours formation of the <b>weaker acid</b> (higher pK<sub>a</sub>). Drag the balance toward the side that is favoured.',
      rounds: [
        { type: 'tilt', left: ['CH₃COOH', 'HO⁻'], right: ['CH₃COO⁻', 'H₂O'], pl: 4.8, pr: 15.7, why: 'Weaker acid H<sub>2</sub>O (15.7) is on the right → products favoured (by 10<sup>10.9</sup>).' },
        { type: 'tilt', left: ['HC≡CH', 'HO⁻'], right: ['HC≡C⁻', 'H₂O'], pl: 25, pr: 15.7, why: 'The weaker acid is the alkyne (25), on the left → reactants favoured. Hydroxide cannot deprotonate a terminal alkyne.' },
        { type: 'tilt', left: ['HC≡CH', 'NH₂⁻'], right: ['HC≡C⁻', 'NH₃'], pl: 25, pr: 36, why: 'NH<sub>3</sub> (36) is the weaker acid → products. That is why NaNH<sub>2</sub> is used to make acetylide ions.' },
        { type: 'tilt', left: ['CH₃NH₃⁺', 'H₂O'], right: ['CH₃NH₂', 'H₃O⁺'], pl: 10.7, pr: -1.7, why: 'The weaker acid, CH<sub>3</sub>NH<sub>3</sub><sup>+</sup> (10.7), is on the left → reactants favoured.' },
        { type: 'tilt', left: ['HCl', 'CH₃NH₂'], right: ['Cl⁻', 'CH₃NH₃⁺'], pl: -7, pr: 10.7, why: 'CH<sub>3</sub>NH<sub>3</sub><sup>+</sup> (10.7) is the weaker acid → products.' },
      ],
    },
    {
      id: 'ab-en', title: 'Electronegativity & hybridisation', icon: '⚡', sec: 'Atoms similar in size · The effect of hybridisation',
      intro: 'For protons on atoms of similar size, the more <b>electronegative</b> the atom, the stronger the acid. sp > sp² > sp³ in electronegativity. Drag to order from <b>strongest</b> to weakest acid.',
      rounds: [
        { type: 'rank', what: 'acid', items: ['HF', 'H₂O', 'NH₃', 'CH₄'], why: 'Electronegativity F > O > N > C, so HF > H<sub>2</sub>O > NH<sub>3</sub> > CH<sub>4</sub>.' },
        { type: 'rank', what: 'acid', items: ['HC≡CH', 'H₂C=CH₂', 'CH₃CH₃'], why: 'sp (50 % s) > sp² > sp³: pK<sub>a</sub> 25, 44, 50.' },
        { type: 'rank', what: 'acid', items: ['CH₃NH₃⁺', 'CH₃OH', 'CH₃NH₂'], why: 'A positively charged atom is more electronegative: CH<sub>3</sub>NH<sub>3</sub><sup>+</sup> (10.7) > CH<sub>3</sub>OH (15.5) > CH<sub>3</sub>NH<sub>2</sub> (40).' },
        { type: 'rank', what: 'acid', items: ['CH₃OH₂⁺', 'CH₃NH₃⁺', 'CH₃OH'], why: 'Same charge → compare electronegativity: O<sup>+</sup> > N<sup>+</sup>. Then the neutral alcohol is weakest.' },
      ],
    },
    {
      id: 'ab-size', title: 'Size & inductive effects', icon: '🧲', sec: 'Atoms very different in size · Inductive electron withdrawal',
      intro: 'Down a column, <b>size</b> wins: the larger atom holds the proton less tightly. Electron-withdrawing groups nearby make an acid stronger – more electronegative and <b>closer</b> means stronger. Order from strongest to weakest.',
      rounds: [
        { type: 'rank', what: 'acid', items: ['HI', 'HBr', 'HCl', 'HF'], why: 'Larger halogen → weaker H–X bond and a more stable, spread-out X<sup>−</sup>: HI > HBr > HCl > HF.' },
        { type: 'rank', what: 'acid', items: ['CH₃SH', 'CH₃OH'], why: 'S is larger than O, so the thiol (pK<sub>a</sub> 10) is more acidic than the alcohol (15.5).' },
        { type: 'rank', what: 'acid', items: ['FCH₂COOH', 'ClCH₂COOH', 'BrCH₂COOH', 'CH₃COOH'], why: 'The more electronegative the substituent, the stronger the inductive pull: F > Cl > Br > H.' },
        { type: 'rank', what: 'acid', items: ['CH₃CHClCOOH', 'ClCH₂CH₂COOH', 'CH₃CH₂COOH'], why: 'Induction fades with distance: Cl on the α-carbon > Cl on the β-carbon > no Cl.' },
      ],
    },
    {
      id: 'ab-base', title: 'Base strength & stability', icon: '🛡️', sec: 'Relative base strengths · Weak bases are stable bases',
      intro: 'The stronger the acid, the <b>weaker</b> (more stable) its conjugate base. Order from <b>strongest base</b> to weakest.',
      rounds: [
        { type: 'rank', what: 'base', items: ['CH₃⁻', 'NH₂⁻', 'HO⁻', 'F⁻'], why: 'Their conjugate acids get stronger CH<sub>4</sub> < NH<sub>3</sub> < H<sub>2</sub>O < HF, so the bases get weaker.' },
        { type: 'rank', what: 'base', items: ['F⁻', 'Cl⁻', 'Br⁻', 'I⁻'], why: 'HI is the strongest acid, so I<sup>−</sup> is the weakest (most stable) base.' },
        { type: 'rank', what: 'base', items: ['CH₃CH₂⁻', 'H₂C=CH⁻', 'HC≡C⁻'], why: 'The conjugate acids: ethane (50) < ethene (44) < ethyne (25). The sp carbanion is most stable.' },
        { type: 'rank', what: 'base', items: ['CH₃O⁻', 'CH₃COO⁻'], why: 'Acetate’s charge is delocalised over two oxygens (resonance), so it is the weaker, more stable base.' },
      ],
    },
    {
      id: 'ab-ph', title: 'pH vs pKₐ', icon: '🎚️', sec: 'The effect of pH on structure',
      intro: 'When pH < pK<sub>a</sub> the compound is mostly in its <b>acidic</b> form (with H); when pH > pK<sub>a</sub>, mostly in its <b>basic</b> form. Slide the pH to hit the target.',
      rounds: [
        { type: 'ph', name: 'acetic acid', pka: 4.8, acid: 'CH₃COOH', base: 'CH₃COO⁻', target: [0.45, 0.55], goal: 'Make it <b>half</b> acid, half conjugate base.', why: 'At pH = pK<sub>a</sub> the two forms are equal (Henderson–Hasselbalch).' },
        { type: 'ph', name: 'methylamine', pka: 10.7, acid: 'CH₃NH₃⁺', base: 'CH₃NH₂', target: [0.99, 1], goal: 'Make at least <b>99 % protonated</b> (CH<sub>3</sub>NH<sub>3</sub><sup>+</sup>).', why: 'Two pH units below the pK<sub>a</sub> (pH ≤ 8.7) the amine is ≥ 99 % protonated – e.g. at pH 7 in the body.' },
        { type: 'ph', name: 'acetic acid', pka: 4.8, acid: 'CH₃COOH', base: 'CH₃COO⁻', target: [0, 0.1], goal: 'Make at least <b>90 % ionised</b> (CH<sub>3</sub>COO<sup>−</sup>).', why: 'One pH unit above pK<sub>a</sub> (≥ 5.8) gives ≥ 90 % carboxylate. At pH 7 it is > 99 % ionised.' },
        { type: 'ph', name: 'phenol', pka: 10.0, acid: 'C₆H₅OH', base: 'C₆H₅O⁻', target: [0.9, 1], goal: 'Keep at least <b>90 %</b> in the neutral (acidic) form.', why: 'Any pH ≤ 9 keeps ≥ 90 % as phenol.' },
      ],
    },
  ];

  const G = () => { const g = K.G(); g.acids = g.acids || {}; return g; };

  function viewMenu(main) {
    const g = G();
    const total = LEVELS.reduce((s, l) => s + (g.acids[l.id] || 0), 0);
    main.append(A.H('div', { class: 'wrap gq' },
      A.H('a', { class: 'btn sm ghost', href: '#/game/tutorials' }, '← Tutorials'),
      A.H('h1', { class: 'mt8' }, '⚖️ Acid–Base Arena'),
      A.H('p', { class: 'lede' }, 'The book’s Acids and Bases tutorial as a game: pull protons off, toss them to the right partner, tip equilibria, rank acids and bases, and drive the pH.'),
      window.OCBookLink ? window.OCBookLink(A, 117) : null,
      A.H('div', { class: 'muted' }, `⭐ ${total} / ${LEVELS.length * 3} stars`),
      A.H('div', { class: 'ap-grid mt16' }, LEVELS.map((l, i) => {
        const s = g.acids[l.id] || 0;
        return A.H('a', { class: 'ap-card' + (s ? ' done' : ''), href: '#/game/acids/' + l.id },
          A.H('div', { class: 'ap-card-i' }, l.icon),
          A.H('div', {}, A.H('div', { class: 'muted', style: { fontSize: '12px' } }, `Level ${i + 1} · ${l.rounds.length} rounds`), A.H('b', {}, l.title), A.H('div', { class: 'muted', style: { fontSize: '12.5px' } }, l.sec)),
          A.H('span', { class: 'gq-stars' }, '★'.repeat(s) + '☆'.repeat(3 - s)));
      }))));
  }

  function viewLevel(main, id) {
    const idx = LEVELS.findIndex(l => l.id === id), L = LEVELS[idx];
    if (!L) { location.hash = '#/game/acids'; return; }
    let r = 0, mistakes = 0;
    const prog = A.H('span', { class: 'gq-score' }), miss = A.H('span', { class: 'gq-score' });
    const stage = A.H('div', { class: 'ab-stage' }), msg = A.H('div', { class: 'gq-msg' });
    const next = A.H('button', { class: 'btn primary', style: { display: 'none' } }, 'Next →');
    main.append(A.H('div', { class: 'wrap gq gq-play ap-play' },
      A.H('div', { class: 'gq-top' }, A.H('a', { class: 'btn sm ghost', href: '#/game/acids' }, '✕'), A.H('b', { class: 'gq-title' }, `${L.icon} ${L.title}`), prog, miss),
      stage, msg,
      A.H('div', { class: 'row', style: { marginTop: '10px', justifyContent: 'flex-end' } }, next)));
    const say = (h, c) => { msg.className = 'gq-msg in ' + (c || ''); msg.innerHTML = h; };
    const hud = () => { prog.textContent = `${Math.min(r + 1, L.rounds.length)} / ${L.rounds.length}`; miss.textContent = mistakes ? `✗ ${mistakes}` : ''; };
    function bad(h) { mistakes++; hud(); K.sfx('bad'); stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); say(h, 'bad'); }
    function good(h) {
      K.sfx('good'); K.addXP(6); A.St.addXP(3, true);
      say('<b>✔ Right.</b> ' + h, 'good');
      next.style.display = ''; next.textContent = r + 1 < L.rounds.length ? 'Next →' : 'Finish →';
      next.onclick = () => { next.style.display = 'none'; r++; r < L.rounds.length ? show() : finish(); };
      A.setKeys(e => { if (e.key === 'Enter') next.click(); });
    }
    function show() {
      hud(); stage.innerHTML = ''; A.setKeys(null);
      const R = L.rounds[r];
      if (r === 0) say(L.intro); else say('');
      ({ pull, drop, toss, tilt, rank, ph })[R.type](R);
    }

    /* ---- pull a proton off ---- */
    function pull(R) {
      say((r === 0 ? L.intro + '<div class="mt8">' : '') + R.q + (r === 0 ? '</div>' : ''));
      let done = false;
      const mol = A.H('div', { class: 'ab-mol' });
      for (const p of R.parts) {
        if (typeof p === 'string') { mol.append(A.H('span', {}, p)); continue; }
        const chip = A.H('span', { class: 'ab-h' }, 'H', p.n > 1 ? A.H('sub', {}, p.n) : null);
        chip.onpointerdown = e => {
          if (done) return; e.preventDefault();
          if (!p.ok) return bad('That H is on carbon – a C–H bond is not acidic here. Find the proton on the <b>more electronegative</b> atom.');
          done = true; chip.classList.add('fly');
          setTimeout(() => { mol.innerHTML = ''; mol.append(A.H('span', { class: 'ab-result' }, R.result), A.H('span', { class: 'ab-plus' }, '+'), A.H('span', { class: 'ab-hplus' }, 'H⁺')); good(R.why); }, 450);
        };
        mol.append(chip);
      }
      stage.append(A.H('div', { class: 'ab-tip muted' }, 'Tap or drag the proton you want to remove'), mol);
    }

    /* ---- drop a proton on ---- */
    function drop(R) {
      say((r === 0 ? L.intro + '<div class="mt8">' : '') + R.q + (r === 0 ? '</div>' : ''));
      let done = false;
      const mol = A.H('div', { class: 'ab-mol' });
      const sites = [];
      for (const p of R.parts) {
        if (typeof p === 'string') { mol.append(A.H('span', {}, p)); continue; }
        const el = A.H('span', { class: 'ab-site' }, p.t); el._ok = p.ok; sites.push(el); mol.append(el);
      }
      const ball = A.H('div', { class: 'ab-ball' }, 'H⁺');
      stage.append(A.H('div', { class: 'ab-tip muted' }, 'Drag the H⁺ onto the atom that bonds to it'), mol, A.H('div', { class: 'ab-dock' }, ball));
      dragBall(ball, sites, el => {
        if (done) return false;
        if (!el._ok) { bad('H<sup>+</sup> needs a <b>lone pair</b> to bond to. Which atom has one?'); return false; }
        done = true; mol.innerHTML = ''; mol.append(A.H('span', { class: 'ab-result' }, R.result)); ball.remove(); good(R.why); return true;
      });
    }

    /* ---- toss the proton from the acid to the base ---- */
    function toss(R) {
      const ans = R.ans || (R.a[1] < R.b[1] ? 'a' : 'b');
      say((r === 0 ? L.intro + '<div class="mt8">' : '') + 'Which one gives up the proton? <b>Drag H⁺ from the acid to the base.</b>' + (r === 0 ? '</div>' : ''));
      let done = false;
      const card = (sp, k) => A.H('div', { class: 'ab-sp', 'data-k': k }, A.H('div', { class: 'ab-f' }, sp[0]), A.H('div', { class: 'muted', style: { fontSize: '13px' } }, `pK`, A.H('sub', {}, 'a'), ` ${sp[1]}`));
      const ca = card(R.a, 'a'), cb = card(R.b, 'b');
      const balls = ['a', 'b'].map(k => { const b = A.H('div', { class: 'ab-ball sm' }, 'H⁺'); b._k = k; return b; });
      ca.append(balls[0]); cb.append(balls[1]);
      stage.append(A.H('div', { class: 'ab-row' }, ca, A.H('div', { class: 'ab-plus' }, '+'), cb));
      balls.forEach(b => dragBall(b, [b._k === 'a' ? cb : ca], () => {
        if (done) return false;
        if (b._k !== ans) { bad(`That one has the <b>higher</b> pK<sub>a</sub> – it is the weaker acid. The stronger acid (lower pK<sub>a</sub>) gives up its proton.`); return false; }
        done = true; balls.forEach(x => x.remove()); (ans === 'a' ? ca : cb).classList.add('gave'); (ans === 'a' ? cb : ca).classList.add('took'); good(R.why); return true;
      }));
    }

    /* ---- tip the equilibrium ---- */
    function tilt(R) {
      const favR = R.pr > R.pl;
      say((r === 0 ? L.intro + '<div class="mt8">' : '') + '<b>Drag the balance toward the side that is favoured.</b>' + (r === 0 ? '</div>' : ''));
      const side = (arr, pk, lab) => A.H('div', { class: 'ab-side' }, A.H('div', { class: 'ab-f' }, arr.join(' + ')), A.H('div', { class: 'muted', style: { fontSize: '13px' } }, `${lab} pK`, A.H('sub', {}, 'a'), ` ${pk}`));
      const beam = A.H('div', { class: 'ab-beam' }, side(R.left, R.pl, 'acid'), A.H('div', { class: 'ab-eq' }, '⇌'), side(R.right, R.pr, 'acid'));
      const knob = A.H('div', { class: 'ab-knob' }, '⚖️');
      const track = A.H('div', { class: 'ab-track' }, A.H('span', {}, '← reactants'), knob, A.H('span', {}, 'products →'));
      stage.append(beam, track);
      let done = false, x0 = 0, dx = 0;
      knob.onpointerdown = e => { if (done) return; x0 = e.clientX; (() => { try { knob.setPointerCapture(e.pointerId); } catch (er) { } })(); knob.classList.add('drag'); };
      knob.onpointermove = e => { if (!knob.classList.contains('drag')) return; dx = Math.max(-120, Math.min(120, e.clientX - x0)); knob.style.transform = `translateX(${dx}px)`; beam.style.transform = `rotate(${dx / 12}deg)`; };
      const release = () => {
        if (!knob.classList.contains('drag')) return; knob.classList.remove('drag');
        if (Math.abs(dx) < 40) { knob.style.transform = ''; beam.style.transform = ''; return; }
        const chose = dx > 0;
        if (chose !== favR) { knob.style.transform = ''; beam.style.transform = ''; dx = 0; bad('Look at which side has the <b>weaker acid</b> (higher pK<sub>a</sub>) – the equilibrium lies toward it.'); return; }
        done = true; knob.style.transform = `translateX(${favR ? 120 : -120}px)`; beam.style.transform = `rotate(${favR ? 8 : -8}deg)`;
        beam.querySelector('.ab-eq').innerHTML = favR ? '<span class="ab-big">⟶</span><br><span class="ab-small">⟵</span>' : '<span class="ab-small">⟶</span><br><span class="ab-big">⟵</span>';
        good(R.why);
      };
      knob.onpointerup = release; knob.onpointercancel = release;
    }

    /* ---- rank by dragging ---- */
    function rank(R) {
      say((r === 0 ? L.intro + '<div class="mt8">' : '') + `<b>Drag to order from strongest ${R.what} (top) to weakest.</b>` + (r === 0 ? '</div>' : ''));
      let order = R.items.slice(); do { order.sort(() => Math.random() - .5); } while (order.join() === R.items.join());
      const list = A.H('div', { class: 'ab-rank' });
      const draw = () => {
        list.innerHTML = '';
        order.forEach((t, i) => {
          const c = A.H('div', { class: 'ab-card' }, A.H('span', { class: 'ab-n' }, i + 1), A.H('span', { class: 'ab-f' }, t),
            A.H('span', { class: 'ab-ud' },
              A.H('button', { class: 'btn sm ghost', onclick: () => { if (i > 0) { [order[i - 1], order[i]] = [order[i], order[i - 1]]; draw(); } } }, '▲'),
              A.H('button', { class: 'btn sm ghost', onclick: () => { if (i < order.length - 1) { [order[i + 1], order[i]] = [order[i], order[i + 1]]; draw(); } } }, '▼')));
          // drag to reorder
          c.onpointerdown = e => {
            if (e.target.closest('button')) return;
            e.preventDefault(); (() => { try { c.setPointerCapture(e.pointerId); } catch (er) { } })(); c.classList.add('drag');
            const y0 = e.clientY, h = c.offsetHeight + 8;
            c.onpointermove = ev => { c.style.transform = `translateY(${ev.clientY - y0}px)`; };
            c.onpointerup = c.onpointercancel = ev => {
              c.onpointermove = null; c.classList.remove('drag'); c.style.transform = '';
              const to = Math.max(0, Math.min(order.length - 1, i + Math.round((ev.clientY - y0) / h)));
              if (to !== i) { const [it] = order.splice(i, 1); order.splice(to, 0, it); }
              draw();
            };
          };
          list.append(c);
        });
      };
      draw();
      const check = A.H('button', { class: 'btn primary' }, 'Check order');
      check.onclick = () => {
        if (order.join('|') === R.items.join('|')) { check.disabled = true; list.classList.add('ok'); good(R.why); }
        else { const first = order.findIndex((t, i) => t !== R.items[i]); bad(`Not quite – position ${first + 1} is wrong. Think about which principle applies here.`); }
      };
      stage.append(list, A.H('div', { class: 'row', style: { justifyContent: 'center', marginTop: '10px' } }, check));
    }

    /* ---- pH slider ---- */
    function ph(R) {
      say((r === 0 ? L.intro + '<div class="mt8">' : '') + `<b>${R.name}</b> (pK<sub>a</sub> ${R.pka}): ${R.goal}` + (r === 0 ? '</div>' : ''));
      const fa = p => 1 / (1 + Math.pow(10, p - R.pka));   // fraction in the acidic form
      const slider = A.H('input', { type: 'range', min: 0, max: 14, step: 0.1, value: 7, class: 'ab-slider' });
      const val = A.H('b', { class: 'ab-phv' });
      const barA = A.H('i', { class: 'a' }), barB = A.H('i', { class: 'b' });
      const labA = A.H('span'), labB = A.H('span');
      const upd = () => {
        const p = +slider.value, f = fa(p);
        val.textContent = 'pH ' + p.toFixed(1);
        barA.style.width = (f * 100) + '%'; barB.style.width = ((1 - f) * 100) + '%';
        labA.innerHTML = `${R.acid} ${(f * 100).toFixed(f > .995 || f < .005 ? 1 : 0)} %`; labB.innerHTML = `${R.base} ${((1 - f) * 100).toFixed(f > .995 || f < .005 ? 1 : 0)} %`;
        stage.style.setProperty('--ph', `hsl(${p / 14 * 240}, 70%, 50%)`);
      };
      slider.oninput = upd;
      const lock = A.H('button', { class: 'btn primary' }, 'Lock it in');
      lock.onclick = () => {
        const f = fa(+slider.value);
        if (f >= R.target[0] - 1e-9 && f <= R.target[1] + 1e-9) { lock.disabled = true; slider.disabled = true; good(R.why); }
        else bad(f > R.target[1] ? 'Too much is still in the <b>acidic</b> (protonated) form – raise the pH.' : 'Too much is in the <b>basic</b> (deprotonated) form – lower the pH.');
      };
      stage.append(A.H('div', { class: 'ab-ph' },
        A.H('div', { class: 'row', style: { justifyContent: 'space-between' } }, A.H('span', { class: 'muted' }, 'acidic 0'), val, A.H('span', { class: 'muted' }, '14 basic')),
        slider,
        A.H('div', { class: 'ab-bars' }, barA, barB),
        A.H('div', { class: 'row', style: { justifyContent: 'space-between', fontWeight: 600 } }, labA, labB),
        A.H('div', { class: 'row', style: { justifyContent: 'center', marginTop: '10px' } }, lock)));
      upd();
    }

    function finish() {
      const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      const g = G(); g.acids[L.id] = Math.max(g.acids[L.id] || 0, stars); K.save();
      if (LEVELS.every(l => g.acids[l.id])) K.award('acidAll');
      K.addXP(20 * stars); K.sfx('win'); K.confetti();
      stage.innerHTML = '';
      const nx = LEVELS[idx + 1];
      say(`<div class="gq-big">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><b>${L.title} – done!</b> ${mistakes ? mistakes + ' mistake' + (mistakes > 1 ? 's' : '') : 'No mistakes'}.`, 'good');
      msg.append(A.H('div', { class: 'row', style: { gap: '8px', marginTop: '10px', justifyContent: 'center', flexWrap: 'wrap' } },
        A.H('button', { class: 'btn', onclick: () => A.route() }, '↻ Again'),
        nx ? A.H('a', { class: 'btn primary', href: '#/game/acids/' + nx.id }, `Next: ${nx.title} →`) : A.H('a', { class: 'btn primary', href: '#/game/acids' }, 'All levels')));
    }
    show();
  }

  // drag a ball onto one of the targets; onDrop(target) returns true when accepted
  function dragBall(ball, targets, onDrop) {
    let sx = 0, sy = 0, moved = false;
    ball.onpointerdown = e => { e.preventDefault(); sx = e.clientX; sy = e.clientY; moved = false; (() => { try { ball.setPointerCapture(e.pointerId); } catch (er) { } })(); ball.classList.add('drag'); };
    ball.onpointermove = e => { if (!ball.classList.contains('drag')) return; moved = true; ball.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px) scale(1.1)`; const t = hit(e); targets.forEach(x => x.classList.toggle('hover', x === t)); };
    const hit = e => targets.find(t => { const r = t.getBoundingClientRect(); return e.clientX >= r.left - 10 && e.clientX <= r.right + 10 && e.clientY >= r.top - 10 && e.clientY <= r.bottom + 10; });
    ball.onpointerup = ball.onpointercancel = e => {
      if (!ball.classList.contains('drag')) return; ball.classList.remove('drag'); targets.forEach(x => x.classList.remove('hover'));
      let t = hit(e);
      if (!moved && targets.length === 1) t = targets[0];   // tap = drop on the only target
      ball.style.transform = '';
      if (t) onDrop(t);
    };
    // tap a target after tapping the ball
    targets.forEach(t => t.addEventListener('click', () => { if (ball.isConnected && ball.classList.contains('armed')) { ball.classList.remove('armed'); onDrop(t); } }));
    ball.addEventListener('click', () => ball.classList.add('armed'));
  }

  window.OCAcidBase = {
    LEVELS,
    view(main, args, api, kit) { A = api; K = kit; if (args[0]) return viewLevel(main, args[0]); viewMenu(main); },
  };
})();
