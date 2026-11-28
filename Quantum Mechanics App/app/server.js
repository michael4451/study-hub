// Tiny local web server for Quantum Workbench (no dependencies).
// Serves the project folder so the app can read your PDF directly.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const PORT = +process.env.PORT || 8642;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.pdf': 'application/pdf', '.png': 'image/png', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') { res.writeHead(302, { Location: '/app/index.html' }); return res.end(); }
  const file = path.join(ROOT, path.normalize(p));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-cache' });
    fs.createReadStream(file).pipe(res);
  });
});
server.listen(PORT, '127.0.0.1', () => {
  const url = `http://localhost:${PORT}/app/index.html`;
  console.log('Quantum Workbench running at ' + url);
  console.log('Keep this window open while you study. Close it to stop.');
  if (!process.env.NO_OPEN) exec((process.platform === 'win32' ? 'start "" ' : process.platform === 'darwin' ? 'open ' : 'xdg-open ') + url);
});
server.on('error', e => {
  if (e.code === 'EADDRINUSE') { console.log('Already running — opening the browser.'); exec('start "" http://localhost:' + PORT + '/app/index.html'); setTimeout(() => process.exit(0), 500); }
  else throw e;
});
