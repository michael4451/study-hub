/* מעבדה חיה – שש סימולציות אינטראקטיביות (פרקים 3, 5, 6, 14–19). ללא שעון.
   כל מעבדה היא רשימת סבבים; סבב בונה את עצמו בתוך stage ומחזיר פונקציית בדיקה → {ok, why}. */
(function () {
  'use strict';
  let A, K, E;
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const en = s => `<span class="bq-en">${s}</span>`;
  const btn = (t, cls, fn) => E('button', { class: 'btn ' + (cls || ''), type: 'button', onclick: fn, html: t });
  function slider(label, min, max, step, value, unit, onInput) {
    const out = E('b', { class: 'bq-en' }), inp = E('input', { type: 'range', min, max, step, value, class: 'lb-range', dir: 'ltr', 'aria-label': label.replace(/<[^>]+>/g, '') });
    const show = () => { out.textContent = (+inp.value).toFixed(step < 0.1 ? 2 : step < 1 ? 1 : 0) + (unit ? ' ' + unit : ''); };
    inp.oninput = () => { show(); onInput(+inp.value); }; show();
    return { el: E('label', { class: 'lb-slider' }, E('span', { html: label }), out, inp), get: () => +inp.value };
  }
  const NS = 'http://www.w3.org/2000/svg';
  const S = (tag, at, p, txt) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; if (p) p.appendChild(e); return e; };
  // גרף: מחזיר {svg, curve(cls) → set(fn)}
  function graph(xmax, ymax, xl, yl) {
    const W = 520, H = 280, L = 50, B = 42, X = x => L + x / xmax * (W - L - 14), Y = y => H - B - y / ymax * (H - B - 14);
    const svg = S('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lb-graph', direction: 'ltr' });
    for (let i = 0; i <= 4; i++) {
      S('line', { x1: L, x2: W - 14, y1: Y(ymax * i / 4), y2: Y(ymax * i / 4), class: 'lb-grid' }, svg);
      S('text', { x: L - 7, y: Y(ymax * i / 4) + 4, 'text-anchor': 'end', class: 'lb-ax' }, svg, +(ymax * i / 4).toFixed(1));
      S('text', { x: X(xmax * i / 4), y: H - B + 17, 'text-anchor': 'middle', class: 'lb-ax' }, svg, +(xmax * i / 4).toFixed(1));
    }
    S('text', { x: (W + L) / 2, y: H - 6, 'text-anchor': 'middle', class: 'lb-ax' }, svg, xl);
    S('text', { x: 13, y: (H - B) / 2, 'text-anchor': 'middle', class: 'lb-ax', transform: `rotate(-90 13 ${(H - B) / 2})` }, svg, yl);
    return {
      svg, X, Y,
      curve(cls) { const p = S('path', { class: 'lb-curve ' + cls }, svg); return fn => { let d = ''; for (let i = 0; i <= 120; i++) { const x = xmax * i / 120; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(Math.min(ymax, fn(x))).toFixed(1); } p.setAttribute('d', d); }; },
    };
  }

  /* ============================== 1. מטען חומצות אמיניות ============================== */
  // pKa: לנינג'ר, טבלה 3-1.  [שם, pK1, pK2, pKR, צורה מפורטת של R, צורה חסרת פרוטון, האם R חיובי כשהוא מפורטן]
  const AA = [
    ['Gly', 2.34, 9.60], ['Ala', 2.34, 9.69],
    ['Asp', 1.88, 9.60, 3.65, 'CH₂–COOH', 'CH₂–COO⁻', 0], ['Glu', 2.19, 9.67, 4.25, '(CH₂)₂–COOH', '(CH₂)₂–COO⁻', 0],
    ['His', 1.82, 9.17, 6.00, 'Im–H⁺', 'Im', 1], ['Cys', 1.96, 10.28, 8.18, 'CH₂–SH', 'CH₂–S⁻', 0],
    ['Tyr', 2.20, 9.11, 10.07, 'Ph–OH', 'Ph–O⁻', 0], ['Lys', 2.18, 8.95, 10.53, '(CH₂)₄–NH₃⁺', '(CH₂)₄–NH₂', 1],
    ['Arg', 2.17, 9.04, 12.48, 'Gua–H⁺', 'Gua', 1],
  ];
  function groupsOf(a) {
    const g = [{ n: 'α-COOH', pk: a[1], on: 'COOH', off: 'COO⁻', pos: 0 }, { n: 'α-NH₃⁺', pk: a[2], on: 'NH₃⁺', off: 'NH₂', pos: 1 }];
    if (a[3]) g.push({ n: 'R', pk: a[3], on: a[4], off: a[5], pos: a[6] });
    return g;
  }
  const chargeOf = (g, isOn) => g.reduce((s, x, i) => s + (x.pos ? (isOn(x, i) ? 1 : 0) : (isOn(x, i) ? 0 : -1)), 0);
  const sgn = n => n > 0 ? '+' + n : n < 0 ? '−' + (-n) : '0';
  function pI(a) {   // ממוצע שני ערכי pKa שמשני צידי הצורה הנייטרלית
    const g = groupsOf(a), pks = g.map(x => x.pk).sort((x, y) => x - y);
    let q = g.filter(x => x.pos).length;
    for (let i = 0; i < pks.length; i++) { if (q === 1) return (pks[i] + pks[i + 1]) / 2; q--; }
    return null;
  }
  function chargeRound() {
    const a = rnd(AA), g = groupsOf(a);
    let pH; do { pH = Math.round((0.5 + Math.random() * 13) * 2) / 2; } while (g.some(x => Math.abs(x.pk - pH) < 1));
    const state = g.map(() => true);
    return {
      q: `ה־pH הוא <b>${pH}</b>. הקישו על כל קבוצה של ${en(a[0])} כדי להביא אותה לצורה השלטת.`,
      build(stage) {
        const row = E('div', { class: 'lb-mol' }), net = E('div', { class: 'lb-net' });
        const draw = () => {
          row.innerHTML = '';
          g.forEach((x, i) => row.append(E('button', { type: 'button', class: 'lb-grp' + (state[i] ? ' on' : ''), onclick: () => { state[i] = !state[i]; K.sfx('step'); draw(); } },
            E('b', {}, state[i] ? x.on : x.off), E('small', { html: `pK<sub>a</sub> ${x.pk.toFixed(2)}` }))));
          net.innerHTML = `מטען כולל: ${en(sgn(chargeOf(g, (x, i) => state[i])))}`;
        };
        draw(); stage.append(row, net);
      },
      check() {
        const bad = g.findIndex((x, i) => state[i] !== (pH < x.pk));
        if (bad < 0) return { ok: true, why: `${g.map(x => `${en(x.n)}: pH ${pH} ${pH < x.pk ? 'נמוך' : 'גבוה'} מ־${x.pk.toFixed(2)} ⇒ ${en(pH < x.pk ? x.on : x.off)}`).join('; ')}. מטען ${en(sgn(chargeOf(g, x => pH < x.pk)))}.` };
        return { ok: false, why: `בדקו את ${en(g[bad].n)} (pK<sub>a</sub> ${g[bad].pk.toFixed(2)}): כש־pH נמוך מ־pK<sub>a</sub> הפרוטון נשאר, וכשהוא גבוה ממנו הפרוטון משתחרר.` };
      },
    };
  }
  function piRound() {
    const a = rnd(AA), g = groupsOf(a), target = pI(a); let s;
    return {
      q: `כווננו את ה־pH לנקודה האיזואלקטרית (pI) של ${en(a[0])}.`,
      build(stage) {
        stage.append(E('div', { class: 'lb-mol' }, g.map(x => E('div', { class: 'lb-grp on' }, E('b', {}, x.on), E('small', { html: `pK<sub>a</sub> ${x.pk.toFixed(2)}` })))));
        s = slider('pH', 0, 14, 0.1, 7, '', () => { }); stage.append(s.el);
      },
      check() {
        if (Math.abs(s.get() - target) <= 0.3) return { ok: true, why: `pI = ${target.toFixed(2)}: ממוצע שני ערכי ה־pK<sub>a</sub> שמשני צידי הצורה שמטענה הכולל 0.` };
        const net = g.reduce((t, x) => { const f = 1 / (1 + Math.pow(10, s.get() - x.pk)); return t + (x.pos ? f : f - 1); }, 0);
        return { ok: false, why: `ב־pH הזה המטען הממוצע ${net > 0 ? 'חיובי – צריך pH גבוה יותר' : 'שלילי – צריך pH נמוך יותר'}. מצאו את הצורה שמטענה 0 ומצעו את שני ה־pK<sub>a</sub> שלצידה.` };
      },
    };
  }

  /* ============================== 2. מספרי חלבון ============================== */
  const CUT = [
    ['טריפסין', 'C', 'KR', 'Lys, Arg'], ['כימוטריפסין', 'C', 'FWY', 'Phe, Trp, Tyr'], ['ציאנוגן ברומיד (CNBr)', 'C', 'M', 'Met'],
    ['פרוטאז V8', 'C', 'DE', 'Asp, Glu'], ['פרוטאז Asp-N', 'N', 'DE', 'Asp, Glu'],
  ];
  const cutsOf = (pep, [, side, set]) => { const r = []; for (let i = 0; i < pep.length - 1; i++) if (set.includes(side === 'C' ? pep[i] : pep[i + 1])) r.push(i); return r; };
  function cutRound() {
    const c = rnd(CUT); let pep, want;
    do { pep = Array.from({ length: 10 }, () => rnd([...'AGSVTNQLKRFWYDEMHI'])); for (let i = 0; i < 2; i++) pep[2 + Math.floor(Math.random() * 6)] = rnd([...c[2]]); want = cutsOf(pep, c); } while (want.length < 2 || want.length > 4);
    const cut = new Set();
    return {
      q: `חתכו את הפפטיד ב<b>${c[0]}</b>: הקישו על הקשרים הפפטידיים שייחתכו.`,
      build(stage) {
        const row = E('div', { class: 'lb-pep', dir: 'ltr' }, E('span', { class: 'lb-end' }, 'N'));
        pep.forEach((x, i) => {
          row.append(E('span', { class: 'lb-aa' }, x));
          if (i < pep.length - 1) { const b = E('button', { type: 'button', class: 'lb-bond', 'aria-label': `קשר ${i + 1}` }); b.onclick = () => { cut.has(i) ? cut.delete(i) : cut.add(i); b.classList.toggle('cut', cut.has(i)); K.sfx('step'); }; row.append(b); }
        });
        row.append(E('span', { class: 'lb-end' }, 'C')); stage.append(row);
      },
      check() {
        const extra = [...cut].filter(i => !want.includes(i)), miss = want.filter(i => !cut.has(i));
        if (!extra.length && !miss.length) {
          const frag = []; let cur = ''; pep.forEach((x, i) => { cur += x; if (cut.has(i)) { frag.push(cur); cur = ''; } }); frag.push(cur);
          return { ok: true, why: `${c[0]} חותך בצד ה־${c[1]} של ${en(c[3])}. המקטעים: ${en(frag.join(' · '))}` };
        }
        return { ok: false, why: `${extra.length ? `${extra.length} חיתוכים מיותרים. ` : ''}${miss.length ? `חסרים ${miss.length} חיתוכים. ` : ''}זכרו: ${c[0]} חותך בצד ה־<b>${c[1]}</b> של ${en(c[3])}.` };
      },
    };
  }

  /* ============================== 3. קינטיקה ועיכוב ============================== */
  const INH = {
    comp: ['תחרותי', [[100, 4], [100, 6], [100, 8]], 'המעכב מתחרה על האתר הפעיל: K<sub>m</sub> הנראה עולה, V<sub>max</sub> לא משתנה – עודף מצע מנצח אותו.'],
    unc: ['אל־תחרותי (uncompetitive)', [[50, 1], [67, 1.33], [40, 0.8]], 'המעכב נקשר רק ל־ES: K<sub>m</sub> ו־V<sub>max</sub> יורדים באותו יחס.'],
    mix: ['מעורב', [[50, 4], [67, 4], [50, 3]], 'המעכב נקשר גם ל־E וגם ל־ES: V<sub>max</sub> יורד, ו־K<sub>m</sub> משתנה גם הוא.'],
  };
  function kinRound(only) {
    const key = only || rnd(Object.keys(INH)), [V, Km] = rnd(INH[key][1]); let sk, sv, type = null;
    return {
      q: `העקומה המקווקוות: אנזים ללא מעכב (V<sub>max</sub> 100, K<sub>m</sub> 2). העקומה האדומה: עם מעכב. <b>הניחו את העקומה הכחולה על האדומה</b>, ואז זהו את סוג העיכוב.`,
      build(stage) {
        const gr = graph(20, 110, '[S] (mM)', 'V₀'); stage.append(gr.svg);
        gr.curve('ref')(x => 100 * x / (2 + x)); gr.curve('target')(x => V * x / (Km + x));
        const mine = gr.curve('mine'); const draw = () => mine(x => sv.get() * x / (sk.get() + x));
        sv = slider('V<sub>max</sub>', 20, 110, 1, 80, '', () => draw()); sk = slider('K<sub>m</sub>', 0.4, 10, 0.1, 2, 'mM', () => draw()); draw();
        const row = E('div', { class: 'row lb-pick' });
        for (const k in INH) row.append(btn(INH[k][0], '', ev => { type = k; row.querySelectorAll('button').forEach(b => b.classList.toggle('primary', b === ev.currentTarget)); }));
        stage.append(sv.el, sk.el, row);
      },
      check() {
        if (Math.abs(sv.get() - V) / V > 0.08) return { ok: false, why: 'הגובה שאליו העקומה שואפת (V<sub>max</sub>) עדיין לא תואם.' };
        if (Math.abs(sk.get() - Km) / Km > 0.18) return { ok: false, why: 'ה־V<sub>max</sub> טוב. כווננו את K<sub>m</sub>: ריכוז המצע שבו מגיעים לחצי מ־V<sub>max</sub>.' };
        if (!type) return { ok: false, soft: true, why: 'העקומות תואמות! עכשיו בחרו את סוג העיכוב.' };
        if (type !== key) return { ok: false, why: `העקומות תואמות, אבל לא סוג העיכוב. השוו: V<sub>max</sub> 100 → ${V}, K<sub>m</sub> 2 → ${Km}.` };
        return { ok: true, why: `V<sub>max</sub> 100 → ${V}, K<sub>m</sub> 2 → ${Km}. ${INH[key][2]}` };
      },
    };
  }

  /* ============================== 4. המוגלובין ============================== */
  // מודל היל מפושט: n = 2.8, P50 = 3.5 kPa ב־pH 7.4 ו־5 mM BPG
  const p50 = (pH, bpg) => (1.6 + 0.38 * bpg) * Math.pow(10, -0.5 * (pH - 7.4));
  const sat = (p, P) => Math.pow(p, 2.8) / (Math.pow(p, 2.8) + Math.pow(P, 2.8));
  const HB = [
    { q: 'עליתם לגובה 4,500 מ׳: לחץ החמצן בריאות צנח ל־7 kPa. שנו את ה־<b>BPG</b> כדי למסור לפחות <b>36%</b> מהחמצן לרקמה (4 kPa).', lung: 7, use: 'bpg', bpg: 5, pH: 7.4, min: 36, why: 'יותר BPG מייצב את מצב T ומוריד את הזיקה: קצת פחות חמצן נקשר בריאות, אבל הרבה יותר משתחרר ברקמה. זו ההסתגלות לגובה.', tip: 'איזה שינוי ב־BPG יסיט את העקומה ימינה?' },
    { q: 'מאמץ: השריר מייצר חומצה ו־CO₂. שנו את <b>ה־pH ברקמה</b> כדי למסור לפחות <b>50%</b> מהחמצן.', lung: 13.3, use: 'pH', bpg: 5, pH: 7.4, min: 50, why: 'אפקט בוהר: H⁺ ו־CO₂ מייצבים את מצב T, ולכן pH נמוך ברקמה פעילה משחרר יותר חמצן.', tip: 'מה קורה ל־pH ברקמה פעילה?' },
    { q: 'דם מאוחסן איבד את ה־BPG שלו, וכמעט אינו משחרר חמצן. החזירו את המסירה ל־<b>35%</b> לפחות.', lung: 13.3, use: 'bpg', bpg: 0.5, pH: 7.4, min: 35, why: 'בלי BPG הזיקה של המוגלובין לחמצן גבוהה מדי: הוא נטען היטב בריאות אך לא פורק ברקמות.', tip: 'המוגלובין נטען מצוין – הבעיה היא בפריקה.' },
  ];
  function hbRound(h) {
    let s, val = h[h.use];
    const now = () => { const pT = h.use === 'pH' ? val : h.pH, b = h.use === 'bpg' ? val : h.bpg; const L = sat(h.lung, p50(7.4, b)), T = sat(4, p50(pT, b)); return { L, T, d: (L - T) * 100, pT, b }; };
    return {
      q: h.q,
      build(stage) {
        const gr = graph(16, 1, 'pO₂ (kPa)', 'Y'); gr.curve('ref')(x => sat(x, 3.5)); const c = gr.curve('mine');
        for (const [x, t] of [[4, 'רקמה'], [h.lung, 'ריאות']]) { S('line', { x1: gr.X(x), x2: gr.X(x), y1: gr.Y(0), y2: gr.Y(1), class: 'lb-mark' }, gr.svg); S('text', { x: gr.X(x) + 4, y: gr.Y(0.04), class: 'lb-ax' }, gr.svg, t); }
        const out = E('div', { class: 'lb-net' });
        const draw = () => { const n = now(); c(x => sat(x, p50(n.pT, n.b))); out.innerHTML = `רוויה בריאות ${en((n.L * 100).toFixed(0) + '%')} · ברקמה ${en((n.T * 100).toFixed(0) + '%')} · <b>נמסר ${en(n.d.toFixed(0) + '%')}</b>`; };
        s = h.use === 'bpg' ? slider('BPG', 0, 10, 0.1, h.bpg, 'mM', v => { val = v; draw(); }) : slider('pH ברקמה', 7, 7.8, 0.02, h.pH, '', v => { val = v; draw(); });
        draw(); stage.append(gr.svg, out, s.el, E('small', { class: 'muted' }, 'מודל מפושט. הקו המקווקו: תנאים רגילים (pH 7.4, 5 mM BPG).'));
      },
      check() { const n = now(); return n.d >= h.min ? { ok: true, why: h.why } : { ok: false, why: `נמסר רק ${en(n.d.toFixed(0) + '%')}. ${h.tip}` }; },
    };
  }

  /* ============================== 5. מרכז הבקרה ============================== */
  const V = {
    pfk: 'PFK-1 · גליקוליזה', fbp: 'FBPase-1 · גלוקונאוגנזה', gs: 'Glycogen synthase · בניית גליקוגן', gp: 'Glycogen phosphorylase · פירוק גליקוגן',
    pdh: 'PDH · פירובט ל־acetyl-CoA', acc: 'ACC · בניית חומצות שומן', cpt: 'CPT I · חמצון חומצות שומן', pc: 'Pyruvate carboxylase · גלוקונאוגנזה', cs: 'Citrate synthase', idh: 'Isocitrate DH',
  };
  const CTRL = [
    { t: '🍝 כבד אחרי ארוחה עשירה בפחמימות', s: 'אינסולין גבוה, גלוקוז גבוה', v: { pfk: [1, 'F2,6BP גבוה מפעיל'], fbp: [0, 'F2,6BP גבוה מעכב'], gs: [1, 'אינסולין ⇒ דפוספורילציה ⇒ פעיל'], gp: [0, 'דפוספורילציה ⇒ כבוי'], pdh: [1, 'אינסולין מפעיל את הפוספטאז ⇒ פעיל'], acc: [1, 'אינסולין וציטראט מפעילים'], cpt: [0, 'malonyl-CoA מ־ACC חוסם'] } },
    { t: '🌙 כבד בצום לילה', s: 'גלוקגון גבוה, חומצות שומן מתחמצנות', v: { pfk: [0, 'F2,6BP נמוך'], fbp: [1, 'אין F2,6BP שיעכב'], pc: [1, 'acetyl-CoA מחמצון השומן מפעיל'], gs: [0, 'PKA מפעיל מפל ⇒ מזורחן ⇒ כבוי'], gp: [1, 'phosphorylase kinase מזרחן ⇒ פעיל'], pdh: [0, 'acetyl-CoA ו־NADH מעכבים'], acc: [0, 'מזורחן ⇒ כבוי'], cpt: [1, 'malonyl-CoA נמוך'] } },
    { t: '🏃 שריר שלד בספרינט', s: 'אדרנלין, Ca²⁺ ו־AMP גבוהים', v: { pfk: [1, 'AMP ו־ADP מפעילים'], gp: [1, 'Ca²⁺, AMP וזרחון מפעילים'], gs: [0, 'זרחון מכבה'], pdh: [1, 'Ca²⁺ מפעיל את הפוספטאז'], idh: [1, 'ADP ו־Ca²⁺ מפעילים'] } },
    { t: '🛋️ תא במנוחה', s: 'ATP, NADH, acetyl-CoA וציטראט גבוהים', v: { pfk: [0, 'ATP וציטראט מעכבים'], pdh: [0, 'ATP, acetyl-CoA ו־NADH מעכבים'], cs: [0, 'NADH, succinyl-CoA, ציטראט ו־ATP מעכבים'], idh: [0, 'ATP מעכב'] } },
    { t: '🪫 תא רעב לאנרגיה', s: 'AMP גבוה ⇒ AMPK פעיל', v: { pfk: [1, 'AMP מפעיל'], fbp: [0, 'AMP מעכב'], acc: [0, 'AMPK מזרחן ⇒ כבוי'], cpt: [1, 'malonyl-CoA יורד'], idh: [1, 'ADP מפעיל'] } },
  ];
  function ctrlRound(c) {
    const keys = shuffle(Object.keys(c.v)), st = {}, els = {}; keys.forEach(k => st[k] = null);
    return {
      q: `<b>${c.t}</b> – ${c.s}. קבעו לכל אנזים: ברז פתוח או סגור.`,
      build(stage) {
        stage.append(E('div', { class: 'lb-valves' }, keys.map(k => {
          const note = E('small', {}), pipe = E('i', { class: 'lb-pipe' });
          const set = v => { st[k] = v; pipe.className = 'lb-pipe ' + (v ? 'open' : 'shut'); bo.classList.toggle('primary', v === 1); bc.classList.toggle('primary', v === 0); note.textContent = ''; els[k].classList.remove('bad', 'good'); K.sfx('step'); };
          const bo = btn('פתוח', '', () => set(1)), bc = btn('סגור', '', () => set(0));
          els[k] = E('div', { class: 'lb-valve' }, E('b', {}, V[k]), pipe, E('span', { class: 'row' }, bo, bc), note); els[k]._note = note; return els[k];
        })));
      },
      check() {
        if (keys.some(k => st[k] === null)) return { ok: false, soft: true, why: 'קבעו מצב לכל הברזים.' };
        const bad = keys.filter(k => st[k] !== c.v[k][0]);
        keys.forEach(k => { const g = !bad.includes(k); els[k].classList.toggle('good', g); els[k].classList.toggle('bad', !g); els[k]._note.textContent = g ? c.v[k][1] : 'בדקו שוב'; });
        return bad.length ? { ok: false, why: `${bad.length === 1 ? 'ברז אחד' : bad.length + ' ברזים'} במצב הלא נכון (מסומנים באדום). חשבו מה התא צריך עכשיו, ואילו שליחים גבוהים.` } : { ok: true, why: 'כל הברזים מכוונים. ההסבר מופיע ליד כל אנזים.' };
      },
    };
  }

  /* ============================== 6. שרשרת הנשימה ============================== */
  const CAR = ['NADH', 'Q', 'cyt b', 'cyt c₁', 'cyt c', 'cyt a+a₃'];
  const BLOCK = [['רוטנון', 1, 'קומפלקס I, לפני Q'], ['אנטימיצין A', 3, 'קומפלקס III, אחרי cyt b'], ['ציאניד', 6, 'קומפלקס IV, במסירה ל־O₂']];
  function blockRound(b) {
    const st = CAR.map(() => null);
    return {
      q: `הוספנו <b>${b[0]}</b> למיטוכונדריה שמקבלת NADH וחמצן. הקישו על כל נשא: <b>מחוזר</b> (מלא אלקטרונים) או <b>מחומצן</b> (ריק).`,
      build(stage) {
        const row = E('div', { class: 'lb-etc', dir: 'ltr' });
        CAR.forEach((n, i) => { const t = E('small', { dir: 'rtl' }, '?'), el = E('button', { type: 'button', class: 'lb-car' }, E('b', {}, n), t); el.onclick = () => { st[i] = st[i] === 1 ? 0 : 1; el.className = 'lb-car ' + (st[i] ? 'red' : 'ox'); t.textContent = st[i] ? 'מחוזר' : 'מחומצן'; K.sfx('step'); }; row.append(el, E('span', { class: 'lb-arr' }, '→')); });
        row.append(E('span', { class: 'lb-car o2' }, 'O₂')); stage.append(row);
      },
      check() {
        if (st.includes(null)) return { ok: false, soft: true, why: 'קבעו מצב לכל הנשאים.' };
        const bad = st.findIndex((v, i) => v !== (i < b[1] ? 1 : 0));
        return bad < 0 ? { ok: true, why: `${b[0]} חוסם ב${b[2]}. הנשאים שלפני החסימה "מתמלאים" ונשארים מחוזרים, ואלה שאחריה ממשיכים למסור אלקטרונים ונעשים מחומצנים.` } : { ok: false, why: `בדקו את ${en(CAR[bad])}. היכן החסימה – לפניו או אחריו?` };
      },
    };
  }
  const DIAL = [
    ['אוליגומיצין (חוסם את ATP synthase)', [-1, -1], 'הפרוטונים אינם יכולים לחזור, המפל מצטבר ועוצר את זרימת האלקטרונים: גם צריכת החמצן יורדת. זה צימוד.'],
    ['DNP (מנתק צימוד)', [1, -1], 'DNP מחזיר פרוטונים דרך הממברנה: הזרימה משתחררת ומאיצה, אבל האנרגיה הופכת לחום ולא ל־ATP.'],
    ['ציאניד', [-1, -1], 'בלי מסירה ל־O₂ אין זרימת אלקטרונים, אין מפל ואין ATP.'],
  ];
  function dialRound(d) {
    const st = [null, null];
    return {
      q: `למיטוכונדריה פעילה ומצומדת הוספנו <b>${d[0]}</b>. מה יקרה לצריכת החמצן ולייצור ה־ATP?`,
      build(stage) {
        ['צריכת O₂', 'ייצור ATP'].forEach((n, i) => { const g = E('i', {}), row = E('div', { class: 'lb-dial' }, E('b', {}, n), E('span', { class: 'lb-gauge' }, g)); g.style.width = '50%';
          for (const [v, t] of [[-1, '↓ יורד'], [0, '= ללא שינוי'], [1, '↑ עולה']]) row.append(btn(t, '', ev => { st[i] = v; g.style.width = (50 + v * 40) + '%'; row.querySelectorAll('button').forEach(b => b.classList.toggle('primary', b === ev.currentTarget)); K.sfx('step'); }));
          stage.append(row); });
      },
      check() {
        if (st.includes(null)) return { ok: false, soft: true, why: 'קבעו את שני המדדים.' };
        return st[0] === d[1][0] && st[1] === d[1][1] ? { ok: true, why: d[2] } : { ok: false, why: `${st[0] !== d[1][0] ? 'צריכת החמצן' : 'ייצור ה־ATP'} – חשבו מה קורה למפל הפרוטונים, ומה זה עושה לזרימת האלקטרונים.` };
      },
    };
  }

  /* ============================== מעבדות ============================== */
  const LABS = [
    { id: 'charge', icon: '🔋', t: 'מטען חומצות אמיניות', ch: 3, d: 'מסירים ומוסיפים פרוטונים לפי ה־pH, ומוצאים את ה־pI.', r: () => [chargeRound(), chargeRound(), chargeRound(), piRound(), piRound()] },
    { id: 'cut', icon: '✂️', t: 'מספרי חלבון', ch: 3, d: 'חותכים פפטידים עם טריפסין, כימוטריפסין, CNBr ועוד.', r: () => [cutRound(), cutRound(), cutRound(), cutRound()] },
    { id: 'kin', icon: '📈', t: 'מעבדת עיכוב', ch: 6, d: 'מתאימים עקומה חיה לנתונים ומזהים את סוג המעכב.', r: () => shuffle(['comp', 'unc', 'mix']).concat([null]).map(k => kinRound(k)) },
    { id: 'hb', icon: '🩸', t: 'מסירת חמצן', ch: 5, d: 'גובה, מאמץ ודם מאוחסן: מסיטים את עקומת ההמוגלובין.', r: () => HB.map(hbRound) },
    { id: 'ctrl', icon: '🎛️', t: 'מרכז הבקרה', ch: '14–17', d: 'פותחים וסוגרים אנזימים לפי מצב הגוף: צום, ארוחה, ספרינט.', r: () => CTRL.map(ctrlRound) },
    { id: 'etc', icon: '⚡', t: 'חבלה בשרשרת הנשימה', ch: 19, d: 'מוסיפים רעלים ומנבאים מי מחוזר, ומה קורה לחמצן ול־ATP.', r: () => shuffle(BLOCK).map(blockRound).concat(shuffle(DIAL).map(dialRound)) },
  ];
  const st = n => '★'.repeat(n) + '☆'.repeat(3 - n);

  function menu(main) {
    const L = K.G().labs || {};
    main.append(E('div', { class: 'bq' }, E('a', { class: 'btn', href: '#/game' }, '→ למסע'), E('h1', {}, '🧪 מעבדה חיה'),
      E('p', { class: 'muted' }, 'לא בוחרים תשובה – מפעילים את המערכת. מזיזים, חותכים ומכווננים, ורואים את הביוכימיה מגיבה. בלי שעון: טעות מורידה כוכב ומסבירה למה.'),
      E('div', { class: 'bq-modes' }, LABS.map(l => E('a', { class: 'card bq-mode', href: '#/game/lab/' + l.id }, E('div', { class: 'bq-mode-i' }, l.icon), E('div', {}, E('b', {}, l.t), E('p', {}, l.d), E('small', {}, `פרק ${l.ch} · ${st(L[l.id] || 0)}`)))))));
  }
  function play(main, l) {
    const rounds = l.r(); let i = 0, miss = 0;
    const info = E('span', { class: 'bq-score' }), ask = E('div', { class: 'lb-q' }), stage = E('div', { class: 'card lb-stage' }), msg = E('div', { class: 'bq-msg', role: 'status' }), act = E('div', { class: 'row lb-act' });
    main.append(E('div', { class: 'bq bq-play' }, E('div', { class: 'bq-top' }, E('a', { class: 'btn', href: '#/game/lab', 'aria-label': 'יציאה' }, '✕'), E('b', { class: 'bq-title' }, `${l.icon} ${l.t}`), info), ask, stage, act, msg));
    const say = (h, c) => { msg.className = 'bq-msg in ' + (c || ''); msg.innerHTML = h; msg.style.display = h ? '' : 'none'; };
    function show() {
      const R = rounds[i]; let wrong = 0;
      info.textContent = `${i + 1}/${rounds.length}${miss ? ' · ✗ ' + miss : ''}`;
      ask.innerHTML = R.q; stage.innerHTML = ''; stage.classList.remove('locked'); say(''); R.build(stage);
      const b = btn('בדיקה', 'primary', () => {
        const r = R.check();
        if (!r.ok) { if (!r.soft) { miss++; wrong++; K.sfx('bad'); info.textContent = `${i + 1}/${rounds.length} · ✗ ${miss}`; } say((r.soft ? '' : '<b>עוד לא.</b> ') + r.why, r.soft ? '' : 'bad'); return; }
        K.sfx('good'); K.addXP(wrong ? 5 : 12); A.bump(); A.save(); stage.classList.add('locked'); say('<b>✔ מצוין!</b> ' + r.why, 'good');
        act.innerHTML = ''; act.append(btn(i + 1 < rounds.length ? 'הלאה ←' : 'לסיום ←', 'primary', () => { i++; i < rounds.length ? show() : done(); }));
      });
      act.innerHTML = ''; act.append(b);
    }
    function done() {
      const s = miss === 0 ? 3 : miss <= 2 ? 2 : 1, g = K.G(); g.labs = g.labs || {}; g.labs[l.id] = Math.max(g.labs[l.id] || 0, s); A.save();
      K.addXP(25 * s); K.award('lab1'); if (LABS.every(x => g.labs[x.id])) K.award('labAll'); K.sfx('win'); K.confetti();
      ask.innerHTML = ''; stage.innerHTML = ''; act.innerHTML = ''; say('');
      stage.append(E('div', { class: 'bq-result' }, E('div', { class: 'bq-big' }, st(s)), E('h2', {}, s === 3 ? 'בלי אף טעות!' : 'המעבדה הושלמה!'), E('p', { class: 'muted' }, miss === 0 ? 'עבודה נקייה.' : miss === 1 ? 'טעות אחת בדרך.' : `${miss} טעויות בדרך.`),
        E('div', { class: 'row', style: { justifyContent: 'center' } }, btn('שוב', 'primary', () => A.route()), E('a', { class: 'btn', href: '#/game/lab' }, 'לכל המעבדות'))));
    }
    show();
  }
  window.BIOLabs = {
    _t: { AA, pI, cutsOf, CUT, p50, sat, HB, CTRL, V },
    total: LABS.length,
    view(main, id, api, kit) { A = api; K = kit; E = kit.E; const l = LABS.find(x => x.id === id); l ? play(main, l) : menu(main); },
  };
})();
