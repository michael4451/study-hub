/* Study Hub – loaded by every sub-app.
   Adds the floating "Home" button and turns on offline mode. */
(function () {
  'use strict';
  const me = document.currentScript && document.currentScript.src;
  const root = me ? new URL('../', me) : new URL('/', location.href);
  const home = new URL('index.html', root).href;

  function addButton() {
    if (document.getElementById('studyhub-home')) return;
    const a = document.createElement('a');
    a.id = 'studyhub-home';
    a.href = home;
    a.title = 'Back to Study Hub';
    a.setAttribute('aria-label', 'Back to Study Hub home');
    a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>Home</span>';
    const s = document.createElement('style');
    s.textContent = `#studyhub-home{position:fixed;z-index:2147483000;right:calc(14px + env(safe-area-inset-right));bottom:calc(14px + env(safe-area-inset-bottom));
      display:inline-flex;align-items:center;gap:6px;padding:9px 14px 9px 12px;border-radius:999px;direction:ltr;
      font:600 14px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;text-decoration:none;
      color:#fff;background:rgba(28,32,48,.82);border:1px solid rgba(255,255,255,.18);
      box-shadow:0 4px 18px rgba(0,0,0,.28);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
      -webkit-tap-highlight-color:transparent;transition:transform .15s,opacity .15s;opacity:.92}
      #studyhub-home:hover{opacity:1;transform:translateY(-1px)}#studyhub-home:active{transform:scale(.96)}
      @media print{#studyhub-home{display:none}}`;
    document.head.appendChild(s);
    document.body.appendChild(a);
  }
  if (document.body) addButton(); else document.addEventListener('DOMContentLoaded', addButton);

  // Offline support: one service worker for the whole hub.
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register(new URL('sw.js', root).href, { scope: root.pathname }).catch(() => { });
  }
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) { }
})();
