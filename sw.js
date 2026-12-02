/* Study Hub service worker – keeps every app available offline.
   The block between the BUILD markers is rewritten by `node tools/build-sw.mjs`.
   Run that before you push changes so devices pick up the new version. */
// BUILD-START
const VERSION = '2026-12-02-51f720e1c3';
const FILES = [
 "./",
 "Biochemistry App/app/app.js",
 "Biochemistry App/app/data/ch01.js",
 "Biochemistry App/app/data/ch02.js",
 "Biochemistry App/app/data/ch03.js",
 "Biochemistry App/app/data/ch04.js",
 "Biochemistry App/app/data/ch05.js",
 "Biochemistry App/app/data/ch06.js",
 "Biochemistry App/app/data/ch07.js",
 "Biochemistry App/app/data/ch08.js",
 "Biochemistry App/app/data/ch09.js",
 "Biochemistry App/app/data/ch10.js",
 "Biochemistry App/app/data/ch11.js",
 "Biochemistry App/app/data/ch12.js",
 "Biochemistry App/app/data/ch13.js",
 "Biochemistry App/app/data/ch14.js",
 "Biochemistry App/app/data/ch15.js",
 "Biochemistry App/app/data/ch16.js",
 "Biochemistry App/app/data/ch17.js",
 "Biochemistry App/app/data/ch18.js",
 "Biochemistry App/app/data/ch19.js",
 "Biochemistry App/app/data/figures.js",
 "Biochemistry App/app/data/game-data.js",
 "Biochemistry App/app/game.css",
 "Biochemistry App/app/game.js",
 "Biochemistry App/app/labs.js",
 "Biochemistry App/app/styles.css",
 "Biochemistry App/index.html",
 "Chemistry Helpful App/index.html",
 "Chemistry Helpful App/js/app.js",
 "Chemistry Helpful App/js/data.js",
 "Chemistry Helpful App/js/engine3d.js",
 "Chemistry Helpful App/js/molecules.js",
 "Chemistry Helpful App/styles.css",
 "Organic Chemistry Learning App/OChem Studio.html",
 "Organic Chemistry Learning App/app/css/app.css",
 "Organic Chemistry Learning App/app/css/game.css",
 "Organic Chemistry Learning App/app/data/chapters.js",
 "Organic Chemistry Learning App/app/data/content/part1.js",
 "Organic Chemistry Learning App/app/data/content/part2.js",
 "Organic Chemistry Learning App/app/data/content/part3.js",
 "Organic Chemistry Learning App/app/data/content/part4.js",
 "Organic Chemistry Learning App/app/data/figures.js",
 "Organic Chemistry Learning App/app/data/index.js",
 "Organic Chemistry Learning App/app/js/acidbase.js",
 "Organic Chemistry Learning App/app/js/app.js",
 "Organic Chemistry Learning App/app/js/arrows-data.js",
 "Organic Chemistry Learning App/app/js/arrows-packs.js",
 "Organic Chemistry Learning App/app/js/arrows.js",
 "Organic Chemistry Learning App/app/js/game-data.js",
 "Organic Chemistry Learning App/app/js/game.js",
 "Organic Chemistry Learning App/app/js/pdf.js",
 "Organic Chemistry Learning App/app/js/stereo.js",
 "Organic Chemistry Learning App/app/js/store.js",
 "Organic Chemistry Learning App/app/vendor/pdf.min.js",
 "Organic Chemistry Learning App/app/vendor/pdf.worker.min.js",
 "Quantum Mechanics App/app/app.js",
 "Quantum Mechanics App/app/data/ch01.js",
 "Quantum Mechanics App/app/data/ch02.js",
 "Quantum Mechanics App/app/data/ch03.js",
 "Quantum Mechanics App/app/data/ch04.js",
 "Quantum Mechanics App/app/data/ch05.js",
 "Quantum Mechanics App/app/data/ch06.js",
 "Quantum Mechanics App/app/data/ch07.js",
 "Quantum Mechanics App/app/data/ch08.js",
 "Quantum Mechanics App/app/data/ch09.js",
 "Quantum Mechanics App/app/data/ch10.js",
 "Quantum Mechanics App/app/data/ch11.js",
 "Quantum Mechanics App/app/data/ch12.js",
 "Quantum Mechanics App/app/data/chA.js",
 "Quantum Mechanics App/app/data/chapters.js",
 "Quantum Mechanics App/app/data/equations.js",
 "Quantum Mechanics App/app/data/index.js",
 "Quantum Mechanics App/app/index.html",
 "Quantum Mechanics App/app/lab.js",
 "Quantum Mechanics App/app/tools.js",
 "Quantum Mechanics App/app/vendor/fonts/fonts.css",
 "Quantum Mechanics App/app/vendor/fonts/inter-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2",
 "Quantum Mechanics App/app/vendor/fonts/inter-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1pL7SUc.woff2",
 "Quantum Mechanics App/app/vendor/fonts/inter-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa25L7SUc.woff2",
 "Quantum Mechanics App/app/vendor/fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPx7cwhsk.woff2",
 "Quantum Mechanics App/app/vendor/fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxDcwg.woff2",
 "Quantum Mechanics App/app/vendor/fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxPcwhsk.woff2",
 "Quantum Mechanics App/app/vendor/katex/auto-render.min.js",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Main-Bold.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Main-Italic.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Main-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Math-Italic.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Script-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2",
 "Quantum Mechanics App/app/vendor/katex/katex.min.css",
 "Quantum Mechanics App/app/vendor/katex/katex.min.js",
 "Quantum Mechanics App/app/vendor/pdf.min.js",
 "Quantum Mechanics App/app/vendor/pdf.worker.min.js",
 "icons/icon-180.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon.svg",
 "index.html",
 "manifest.webmanifest",
 "shared/annotate.js",
 "shared/books.js",
 "shared/hub.js",
 "shared/pinch.js",
 "shared/viewer.html"
];
// BUILD-END

const CACHE = 'studyhub-' + VERSION;
const scope = self.registration.scope;
const abs = f => new URL(f.split('/').map(encodeURIComponent).join('/').replace(/^\.%2F$|^\.$/, './'), scope).href;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // add one by one so a single missing file can't break the whole install
    await Promise.all(FILES.map(f => c.add(new Request(abs(f), { cache: 'reload' })).catch(err => console.warn('precache failed', f, err))));
    if (!(await self.clients.matchAll()).length) self.skipWaiting();
  })());
});

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('studyhub-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.href.startsWith(scope)) return;
  if (/\.pdf$/i.test(url.pathname)) return;               // books live in IndexedDB, never in the cache
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const key = url.origin + url.pathname;                 // "viewer.html?book=x" is the same file as "viewer.html"
    const hit = await c.match(key);
    const net = fetch(req).then(res => {
      // refresh files we already keep, so small fixes arrive even without a rebuild
      if (hit && res.ok && res.type === 'basic' && !res.redirected) c.put(key, res.clone());
      return res;
    });
    if (hit) { e.waitUntil(net.catch(() => { })); return hit; }
    try { return await net; }
    catch (err) {
      if (req.mode === 'navigate') {
        const home = await c.match(abs('index.html'));
        if (home) return home;
      }
      return new Response('Offline and not cached: ' + url.pathname, { status: 504, headers: { 'Content-Type': 'text/plain' } });
    }
  })());
});
