// Build problem index (with crop rectangles) for all chapters + answers index.
const fs = require('fs');
const path = require('path');
const POS = process.argv[2];
const OUT = process.argv[3];

const isNum = s => /^\d+\.(\s|$)/.test(s.trim());
const top = t => t[1] - t[3];

function lineText(items) {
  // join items into reading-order text
  const sorted = [...items].sort((a, b) => (Math.abs(a[1] - b[1]) < 3 ? a[0] - b[0] : a[1] - b[1]));
  let out = '', lastY = null, lastX1 = null;
  for (const t of sorted) {
    if (lastY !== null && Math.abs(t[1] - lastY) >= 3) out += '\n';
    else if (lastX1 !== null && t[0] - lastX1 > 1.5) out += ' ';
    out += t[4];
    lastY = t[1]; lastX1 = t[0] + t[2];
  }
  return out.replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, '\n').trim();
}

function contentItems(pg) {
  return pg.items.filter(t => t[1] > 22 && !(/^\d{1,4}$/.test(t[4].trim()) && t[3] >= 9.5 && t[1] > pg.h - 70 && (t[0] < 90 || t[0] > pg.w - 110)));
}

const chapters = [];
for (let ch = 1; ch <= 28; ch++) {
  const id = String(ch).padStart(2, '0');
  const pages = JSON.parse(fs.readFileSync(path.join(POS, `C-${id}.json`), 'utf8'));
  // chapter title = first page big text
  const problems = [];
  let section = '';
  const sections = [];
  // find PROBLEMS (end-of-chapter) start
  let endStart = null;
  for (const pg of pages) {
    for (const t of pg.items) {
      if (t[4].trim() === 'PROBLEMS' && t[3] >= 13) endStart = { p: pg.p, y: t[1] };
    }
  }

  // ---- in-chapter problems ----
  for (let pi = 0; pi < pages.length; pi++) {
    const pg = pages[pi];
    if (endStart && pg.p > endStart.p) break;
    const items = contentItems(pg);
    // section headings (size 16)
    const doneY = [];
    for (const t of items) {
      if (t[3] >= 15.5 && t[3] <= 17) {
        if (doneY.some(y => Math.abs(y - t[1]) < 5)) continue;
        doneY.push(t[1]);
        const parts = items.filter(u => Math.abs(u[1] - t[1]) < 5 && u[3] >= 8 && (u[3] >= 13 || /^[A-Za-z0-9]{1,2}$/.test(u[4].trim()))).sort((a, b) => a[0] - b[0]);
        let line = '';
        for (const u of parts) {
          const small = u[3] < 13 && /^[A-Za-z0-9]{1,2}$/.test(u[4].trim());
          line += small ? '_{' + u[4].trim() + '}' : (line ? ' ' : '') + u[4];
        }
        line = line.replace(/\s+/g, ' ').replace(/ _\{/g, '_{').trim();
        const base = line;
        const numIt = items.find(u => u[3] >= 18 && /^\d+\.\d+$/.test(u[4].trim()) && Math.abs(u[1] - t[1]) < 16 && u[0] < t[0]);
        if (numIt && !line.startsWith(numIt[4].trim())) line = numIt[4].trim() + ' ' + line;
        const prev = sections[sections.length - 1];
        if (prev && prev.p === pg.p && t[1] - prev.y2 > 0 && t[1] - prev.y2 < 26) { if (!prev.title.includes(base)) { prev.title += ' ' + base; } prev.y2 = t[1]; continue; }
        if (!sections.find(s => s.title === line)) sections.push({ p: pg.p, y: t[1], y2: t[1], title: line });
      }
    }
    const headers = items.filter(t => t[4].trim() === 'P R O B L E M').sort((a, b) => a[1] - b[1]);
    for (const h of headers) {
      if (endStart && pg.p === endStart.p && h[1] > endStart.y) continue;
      const sameLine = items.filter(u => Math.abs(u[1] - h[1]) < 2 && u[0] > h[0] && u[0] < h[0] + 160).sort((a, b) => a[0] - b[0]);
      const numItem = sameLine.find(u => /^\d[\d ]*$/.test(u[4].trim()));
      if (!numItem) continue;
      const n = parseInt(numItem[4].replace(/\s/g, ''));
      const solved = sameLine.some(u => /S\s?O\s?L\s?V\s?E\s?D/.test(u[4]));
      const diamond = sameLine.some(u => u[4].includes('♦'));
      const colFor = (P, fallbackLeft) => {
        const body = P.items.filter(t => t[3] === 10.5 && t[4].length > 20);
        const left = body.length ? Math.min(...body.map(t => t[0])) < 150 : fallbackLeft;
        return left ? [77, 500] : [248, 672];
      };
      let col = h[0] < 200 ? [77, 500] : [248, 672];
      const inCol = t => t[0] >= col[0] - 2 && t[0] < col[1] - 5;
      const rects = [];
      let solStart = null;
      let textItems = [];
      // walk pages
      let p = pi, y0 = top(h) - 3, done = false, first = true;
      while (!done && p < pages.length) {
        const P = pages[p];
        if (!first) col = colFor(P, col[0] < 200);
        const its = contentItems(P).filter(inCol).filter(t => first ? t[1] > h[1] - 1 : true).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
        let bottom = null, lastBase = y0;
        for (const t of its) {
          if (first && Math.abs(t[1] - h[1]) < 2) { textItems.push(t); continue; }
          const s = t[4].trim();
          const isTerm = (t[3] >= 10 && t[3] <= 12 && s.length >= 2 && !/^[a-z]\.$/.test(s)) || t[3] >= 13 ||
            s === 'P R O B L E M' || /^PROBLEM-SOLVING/.test(s) || /^P R O B L E M - S O L V I N G/.test(s) ||
            (endStart && P.p === endStart.p && t[1] >= endStart.y - 1);
          if (isTerm) { bottom = top(t) - 3; break; }
          if (/^S\s?O\s?L\s?U\s?T\s?I\s?O\s?N/.test(s) && !solStart) solStart = { r: rects.length, y: top(t) - 3 };
          textItems.push(t); lastBase = Math.max(lastBase, t[1]);
        }
        if (bottom !== null) {
          if (!first && bottom - y0 < 14) { done = true; break; } // next page starts with body text: nothing to add
          rects.push([P.p, col[0], y0, col[1], Math.max(bottom, y0 + 12)]); done = true;
        } else {
          rects.push([P.p, col[0], y0, col[1], Math.min(P.h - 20, lastBase + 8)]);
          // only continue onto the next page if this one ran to the bottom
          if (lastBase < P.h - 95) { done = true; break; }
          p++; y0 = 22; first = false;
          if (rects.length >= 3) done = true;
        }
      }
      let solRects = null, probRects = rects;
      if (solStart) {
        const r = rects[solStart.r];
        probRects = rects.slice(0, solStart.r).concat(solStart.y - r[2] > 8 ? [[r[0], r[1], r[2], r[3], solStart.y]] : []);
        solRects = [[r[0], r[1], solStart.y, r[3], r[4]]].concat(rects.slice(solStart.r + 1));
      }
      const sec = [...sections].reverse().find(s => s.p < pg.p || (s.p === pg.p && s.y < h[1]));
      problems.push({ id: `${ch}.${n}`, ch, n, kind: 'in', solved, diamond, sec: sec ? sec.title : '', rects: probRects, sol: solRects, text: lineText(textItems).slice(0, 1200) });
    }
  }

  // ---- end-of-chapter problems ----
  if (endStart) {
    const starts = [];
    for (let pi = 0; pi < pages.length; pi++) {
      const pg = pages[pi];
      if (pg.p < endStart.p) continue;
      const its = contentItems(pg).filter(t => !(pg.p === endStart.p && t[1] <= endStart.y));
      if (!its.length) continue;
      const nums = its.filter(t => isNum(t[4]) && t[3] >= 9 && t[3] <= 10.5);
      if (!nums.length) continue;
      const minX = Math.min(...nums.map(t => t[0]));
      for (const t of nums) if (t[0] < minX + 6) starts.push({ pi, t, n: parseInt(t[4]) });
    }
    // keep monotonic sequence
    const seq = [];
    for (const s of starts) { if (!seq.length || s.n === seq[seq.length - 1].n + 1 || (s.n > seq[seq.length - 1].n && s.n < seq[seq.length - 1].n + 4)) seq.push(s); }
    for (let k = 0; k < seq.length; k++) {
      const s = seq[k], nx = seq[k + 1];
      const rects = [], textItems = [];
      let pi = s.pi, y0 = top(s.t) - 3;
      while (pi < pages.length) {
        const P = pages[pi];
        const its = contentItems(P);
        const xs = its.map(t => t[0]);
        const x0 = Math.max(40, Math.min(...xs) - 4), x1 = Math.min(P.w - 10, Math.max(...its.map(t => t[0] + t[2])) + 6);
        if (nx && nx.pi === pi) {
          const yb = top(nx.t) - 3;
          rects.push([P.p, x0, y0, x1, yb]);
          textItems.push(...its.filter(t => t[1] > y0 && t[1] < yb + 3));
          break;
        }
        const lastBase = Math.max(...its.map(t => t[1]));
        rects.push([P.p, x0, y0, x1, Math.min(P.h - 20, lastBase + 8)]);
        textItems.push(...its.filter(t => t[1] > y0));
        if (!nx) break;
        pi++; y0 = 22;
        if (rects.length >= 3) break;
      }
      problems.push({ id: `${ch}.${s.n}`, ch, n: s.n, kind: 'end', rects, text: lineText(textItems).slice(0, 1200) });
    }
  }
  // dedupe by id (keep first)
  for (const p of problems) {
    const keep = p.rects.filter((r, i) => i === 0 || r[4] - r[2] >= 12);
    p.rects = keep;
    if (p.sol) p.sol = p.sol.filter((r, i) => i === 0 || r[4] - r[2] >= 12);
  }
  const seen = new Set();
  const uniq = problems.filter(p => (seen.has(p.id) ? false : (seen.add(p.id), true))).sort((a, b) => a.n - b.n);
  // chapter title from first page
  const p1 = pages[0].items.filter(t => t[3] >= 18).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  chapters.push({ ch, pages: pages.length, sections, problems: uniq, titleGuess: lineText(p1).replace(/\n/g, ' ') });
}

// ---- answers ----
const ans = JSON.parse(fs.readFileSync(path.join(POS, 'ANS.json'), 'utf8'));
const tokens = [];
for (const pg of ans) {
  const its = contentItems(pg);
  const mid = pg.w / 2 + 10;
  for (const t of its) {
    const colI = t[0] < mid ? 0 : 1;
    tokens.push({ p: pg.p, col: colI, t });
  }
}
tokens.sort((a, b) => a.p - b.p || a.col - b.col || (Math.abs(a.t[1] - b.t[1]) < 2.5 ? a.t[0] - b.t[0] : a.t[1] - b.t[1]));
const answers = {}; // ch -> n -> {starts:[{p,col,x,y}]}
let curCh = 0, last = 0, sub = 0, letter = false;
const marks = [];
for (const tk of tokens) {
  const s = tk.t[4];
  const mCh = s.match(/^CHAPTER\s+(\d+)/);
  if (mCh) { curCh = +mCh[1]; last = 0; sub = 0; letter = false; marks.push({ type: 'ch', ch: curCh, ...tk }); continue; }
  if (!curCh) continue;
  if (!/f4$/.test(tk.t[5]) && !/^\s*\d+\.\s*$/.test(s)) continue;
  // split bold token into words, estimating x
  const parts = s.split(/(\s+)/);
  let off = 0;
  for (const part of parts) {
    const w = part.trim();
    const x = tk.t[0] + (tk.t[2] * off) / Math.max(1, s.length);
    off += part.length;
    if (!w) continue;
    if (/^[a-z]\.$/.test(w)) { letter = true; sub = 0; continue; }
    const m = w.match(/^(\d+)\.$/);
    if (!m) continue;
    const n = +m[1];
    if (letter && n === sub + 1) { sub = n; continue; }
    if (n > last && n <= last + 25) {
      last = n; sub = 0; letter = false;
      marks.push({ type: 'a', ch: curCh, n, p: tk.p, col: tk.col, x, y: tk.t[1], h: tk.t[3] });
    } else if (n === sub + 1) { sub = n; }
  }
}
// rects: from start line top to next start line top in same column (if on same line, single line)
const ansPages = Object.fromEntries(ans.map(p => [p.p, p]));
for (let i = 0; i < marks.length; i++) {
  const m = marks[i]; if (m.type !== 'a') continue;
  const pg = ansPages[m.p];
  const mid = pg.w / 2 + 10;
  const cx0 = m.col === 0 ? 60 : mid - 12, cx1 = m.col === 0 ? mid + 2 : pg.w - 16;
  let nx = marks[i + 1];
  // extend upward over structure-drawing labels (short tokens) that sit above the number line
  let y0 = m.y - m.h - 3;
  {
    const prev = marks[i - 1];
    const floor = prev && prev.type === 'a' && prev.p === m.p && prev.col === m.col && prev.y < m.y - 3 ? prev.y + 2 : (prev && prev.type === 'ch' && prev.p === m.p && prev.col === m.col ? prev.t[1] + 2 : 22);
    const colIts = contentItems(pg).filter(t => (m.col === 0 ? t[0] < mid : t[0] >= mid) && t[0] >= m.x - 8 && t[0] <= m.x + 260 && t[1] < m.y - 3 && t[1] > floor);
    const lines = {};
    for (const t of colIts) { const k = Math.round(t[1]); (lines[k] = lines[k] || []).push(t); }
    const ys = Object.keys(lines).map(Number).sort((a, b) => b - a);
    let topY = y0;
    for (const ly of ys) {
      if (m.y - ly > 70) break;
      const toks = lines[ly];
      const structural = toks.every(t => t[4].trim().length <= 6 && !/^\d+\.$/.test(t[4].trim()));
      if (!structural) break;
      topY = Math.min(topY, ly - Math.max(...toks.map(t => t[3])) - 3);
    }
    y0 = topY;
  }
  let rects = [];
  if (nx && nx.p === m.p && nx.col === m.col) {
    // a chapter heading mark has no .y; stop just above its text instead
    let y1 = nx.type === 'ch' ? nx.t[1] - nx.t[3] - 3 : nx.y - (nx.h || 8) - 2;
    if (y1 < m.y + 2) y1 = m.y + 3; // same line
    rects.push([m.p, cx0, y0, cx1, y1]);
  } else {
    // to bottom of column, then maybe continue at top of next column/page
    const colItems = contentItems(pg).filter(t => (m.col === 0 ? t[0] < mid : t[0] >= mid) && t[1] > m.y - 1);
    const yb = Math.max(m.y + 3, ...colItems.map(t => t[1])) + 3;
    rects.push([m.p, cx0, y0, cx1, Math.min(pg.h - 20, yb)]);
    if (nx && nx.type === 'a' && nx.ch === m.ch) {
      // continuation in next column
      const np = nx.p, ncol = nx.col;
      const npg = ansPages[np];
      const nmid = npg.w / 2 + 10;
      const top2 = Math.min(...contentItems(npg).filter(t => (ncol === 0 ? t[0] < nmid : t[0] >= nmid)).map(t => t[1] - t[3])) - 3;
      const y1 = nx.y - nx.h - 2;
      if (y1 - top2 > 6) rects.push([np, ncol === 0 ? 60 : nmid - 12, top2, ncol === 0 ? nmid + 2 : npg.w - 16, y1]);
    }
  }
  answers[m.ch] = answers[m.ch] || {};
  if (!answers[m.ch][m.n]) answers[m.ch][m.n] = { rects, mark: [m.p, m.x, m.y - m.h, m.h] };
}

fs.writeFileSync(OUT, 'window.OC_INDEX=' + JSON.stringify({ chapters, answers }) + ';\n');
let tot = 0, totIn = 0, totEnd = 0, totAns = 0;
for (const c of chapters) {
  const inn = c.problems.filter(p => p.kind === 'in'), end = c.problems.filter(p => p.kind === 'end');
  const a = Object.keys(answers[c.ch] || {}).length;
  tot += c.problems.length; totIn += inn.length; totEnd += end.length; totAns += a;
  const nums = c.problems.map(p => p.n); const max = Math.max(...nums);
  const missing = []; for (let i = 1; i <= max; i++) if (!nums.includes(i)) missing.push(i);
  console.log(`Ch${c.ch}: in=${inn.length} end=${end.length} max=${max} missing=[${missing.join(',')}] answers=${a} secs=${c.sections.length}`);
}
console.log('total', tot, totIn, totEnd, 'answers', totAns);
