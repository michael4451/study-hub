// Local progress store + spaced-repetition scheduler.
(function () {
  const KEY = 'ochem-studio.v1';
  const DAY = 86400000;
  const blank = () => ({
    srs: {},          // id -> {r, e, i, d, l, g, t}
    flags: {},        // id -> 1
    log: {},          // 'YYYY-MM-DD' -> {xp, n, ok}
    best: {},         // sprint bests
    settings: { theme: null, invert: 0, goal: 150, focus: 1, newPerDay: 10 },
    created: Date.now(),
  });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); }
  catch (e) { S = blank(); }
  S.settings = Object.assign(blank().settings, S.settings || {});

  let saveT = null;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn(e); } }, 150);
  }
  window.addEventListener('beforeunload', () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} });

  const today = (d = new Date()) => {
    const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return z.toISOString().slice(0, 10);
  };

  function addXP(xp, ok) {
    const k = today();
    const L = S.log[k] || (S.log[k] = { xp: 0, n: 0, ok: 0 });
    L.xp += xp; L.n += 1; if (ok) L.ok += 1;
    save();
  }

  function streak() {
    let n = 0; const d = new Date();
    // today counts if active; otherwise start from yesterday
    if (!S.log[today(d)]) d.setDate(d.getDate() - 1);
    while (S.log[today(d)] && S.log[today(d)].n > 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  // grade: 1 = again/missed, 2 = hard/shaky, 3 = good/got it, 4 = easy
  function grade(id, g) {
    const now = Date.now();
    const c = S.srs[id] || { r: 0, e: 2.5, i: 0, d: 0, l: 0 };
    if (g <= 1) {
      c.l = (c.l || 0) + 1; c.r = 0; c.e = Math.max(1.3, c.e - 0.2); c.i = 0; c.d = now + 10 * 60000;
    } else {
      if (g === 2) { c.e = Math.max(1.3, c.e - 0.15); c.i = c.r === 0 ? 1 : Math.max(1, Math.round(c.i * 1.2)); }
      else if (g === 3) { c.i = c.r === 0 ? 1 : c.r === 1 ? 3 : Math.round(Math.max(c.i, 1) * c.e); }
      else { c.e += 0.15; c.i = c.r === 0 ? 4 : Math.round(Math.max(c.i, 1) * c.e * 1.3); }
      c.r += 1; c.d = now + c.i * DAY;
    }
    c.g = g; c.t = now;
    S.srs[id] = c; save();
    return c;
  }

  const isDue = id => { const c = S.srs[id]; return !!c && c.d <= Date.now(); };
  const state = id => S.srs[id] || null;
  const mastered = id => { const c = S.srs[id]; return !!c && c.g >= 3 && c.i >= 3; };
  const seen = id => !!S.srs[id];

  function toggleFlag(id) { if (S.flags[id]) delete S.flags[id]; else S.flags[id] = 1; save(); return !!S.flags[id]; }

  function exportJSON() { return JSON.stringify(S, null, 1); }
  function importJSON(txt) { const o = JSON.parse(txt); if (!o || typeof o !== 'object' || !o.srs) throw new Error('Not a progress file'); S = Object.assign(blank(), o); save(); }
  function reset() { S = blank(); save(); }

  window.OCStore = {
    get S() { return S; }, save, today, addXP, streak, grade, isDue, state, mastered, seen, toggleFlag,
    exportJSON, importJSON, reset, DAY,
  };
})();
