// Rebuilds the offline file list + version inside sw.js.
// Run from anywhere:  node tools/build-sw.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');

// Never shipped / never cached (books are loaded on each device instead).
const SKIP = [
  /^\./,                                   // .git, .claude, .gitignore, .nojekyll
  /^PDFs\//,
  /^tools\//,
  /^sw\.js$/,
  /^Organic Chemistry Learning App\/(Book|tools)\//,
  /^Organic Chemistry Learning App\/app\/book\//,
  /^Quantum Mechanics App\/app\/server\.js$/,
  /\/\.claude\//,
  /\.(bat|md|py|pdf|txt)$/i,
  /(^|\/)node_modules\//,
];

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = relative(ROOT, full).split(sep).join('/');
    if (SKIP.some(r => r.test(rel) || r.test(rel + '/'))) continue;
    if (statSync(full).isDirectory()) walk(full); else files.push(rel);
  }
})(ROOT);
files.sort();

const hash = createHash('sha256');
for (const f of files) { hash.update(f); hash.update(readFileSync(join(ROOT, f))); }
const version = new Date().toISOString().slice(0, 10) + '-' + hash.digest('hex').slice(0, 10);

const swPath = join(ROOT, 'sw.js');
const sw = readFileSync(swPath, 'utf8');
const block = `// BUILD-START\nconst VERSION = '${version}';\nconst FILES = ${JSON.stringify(['./', ...files], null, 1)};\n// BUILD-END`;
const out = sw.replace(/\/\/ BUILD-START[\s\S]*?\/\/ BUILD-END/, block);
if (out === sw && !sw.includes(version)) throw new Error('BUILD markers not found in sw.js');
writeFileSync(swPath, out);

const bytes = files.reduce((n, f) => n + statSync(join(ROOT, f)).size, 0);
console.log(`sw.js updated: version ${version}, ${files.length} files, ${(bytes / 1e6).toFixed(1)} MB cached for offline use.`);
