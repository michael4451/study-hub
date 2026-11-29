/* Pinch-to-zoom that zooms only the book pages, never the toolbar.
   The browser's own page zoom is blocked while a reader is open; a two-finger pinch
   (or ctrl/⌘ + trackpad pinch / wheel on a computer) scales the pages live with a CSS
   transform, then the reader re-renders the PDF sharply at the new size, keeping the
   spot under your fingers in place.

   StudyPinch.attach(target, {
     pageSel: '.page',            // elements that hold a page (used as the anchor)
     zoomBy(f) { ... },           // change the reader's zoom by factor f and lay out synchronously
     getZoom() -> number,         // optional, for clamping
     min, max,                    // optional zoom limits (default 0.5 … 4)
   }) -> detach()
*/
(function () {
  'use strict';
  // nearest ancestor that scrolls along an axis (null = the page itself)
  function scrollerOf(el, axis) {
    for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e), ov = axis === 'x' ? cs.overflowX : cs.overflowY;
      if ((ov === 'auto' || ov === 'scroll') && (axis === 'x' ? e.scrollWidth > e.clientWidth : e.scrollHeight > e.clientHeight)) return e;
    }
    return null;
  }
  function attach(target, o) {
    const min = o.min || 0.5, max = o.max || 4;
    const prevTA = target.style.touchAction;
    target.style.touchAction = 'pan-x pan-y';          // no native pinch / double-tap zoom on the pages

    const clampF = f => { if (!o.getZoom) return f; const z = o.getZoom(); return Math.max(min, Math.min(max, z * f)) / z; };
    let live = null;   // { f, cx, cy, anchor, fx, fy }

    function begin(cx, cy) {
      let el = document.elementFromPoint(cx, cy);
      let anchor = el && el.closest && el.closest(o.pageSel || '*');
      if (!anchor || !target.contains(anchor)) anchor = target.querySelector(o.pageSel) || target;
      const r = anchor.getBoundingClientRect();
      const t = target.getBoundingClientRect();
      live = { f: 1, cx, cy, anchor, fx: (cx - r.left) / (r.width || 1), fy: (cy - r.top) / (r.height || 1) };
      target.style.transformOrigin = `${cx - t.left}px ${cy - t.top}px`;
      target.style.willChange = 'transform';
    }
    function show(f) { live.f = clampF(f); target.style.transform = `scale(${live.f})`; }
    function end() {
      if (!live) return;
      const { f, cx, cy, anchor, fx, fy } = live; live = null;
      target.style.transform = ''; target.style.transformOrigin = ''; target.style.willChange = '';
      if (Math.abs(f - 1) < 0.01) return;
      o.zoomBy(f);
      // keep the point that was under the fingers under the fingers
      const a = anchor.isConnected ? anchor : (target.querySelector(o.pageSel) || target);
      const r = a.getBoundingClientRect();
      const dx = r.left + fx * r.width - cx, dy = r.top + fy * r.height - cy;
      const sx = scrollerOf(a, 'x'), sy = scrollerOf(a, 'y');
      if (sx) sx.scrollLeft += dx; else window.scrollBy(dx, 0);
      if (sy) sy.scrollTop += dy; else window.scrollBy(0, dy);
    }

    /* ---- touch ---- */
    let d0 = 0;
    const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const mid = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];
    const ts = e => { if (e.touches.length === 2) { d0 = dist(e.touches); const [x, y] = mid(e.touches); begin(x, y); e.preventDefault(); } };
    const tm = e => { if (e.touches.length === 2 && live) { e.preventDefault(); show(dist(e.touches) / (d0 || 1)); } else if (e.touches.length > 1) e.preventDefault(); };
    const te = e => { if (live && e.touches.length < 2) end(); };
    target.addEventListener('touchstart', ts, { passive: false });
    target.addEventListener('touchmove', tm, { passive: false });
    target.addEventListener('touchend', te);
    target.addEventListener('touchcancel', te);

    /* ---- Safari gesture events (iPad / Mac trackpad) – block the browser's own zoom everywhere ---- */
    let gOn = false;
    const gs = e => { e.preventDefault(); if (!live && target.contains(e.target)) { gOn = true; begin(e.clientX, e.clientY); } };
    const gc = e => { e.preventDefault(); if (gOn && live) show(e.scale); };
    const ge = e => { e.preventDefault(); if (gOn) { gOn = false; end(); } };
    document.addEventListener('gesturestart', gs, { passive: false });
    document.addEventListener('gesturechange', gc, { passive: false });
    document.addEventListener('gestureend', ge, { passive: false });
    // pinching on the toolbar does nothing (instead of zooming the whole page)
    document.addEventListener('touchmove', docTM, { passive: false });
    function docTM(e) { if (e.touches.length > 1) e.preventDefault(); }

    /* ---- ctrl/⌘ + wheel (trackpad pinch in Chrome/Edge, ctrl+scroll) ---- */
    let wt = 0;
    const wheel = e => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      if (!target.contains(e.target)) return;
      if (!live) begin(e.clientX, e.clientY);
      show(live.f * Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * 0.005));   // gentle for mouse wheels, smooth for trackpads
      clearTimeout(wt); wt = setTimeout(end, 180);
    };
    window.addEventListener('wheel', wheel, { passive: false });
    // ctrl/⌘ + / − / 0 zoom the pages instead of the browser
    const keys = e => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      let f = 0;
      if (e.key === '+' || e.key === '=') f = 1.2; else if (e.key === '-') f = 1 / 1.2;
      if (!f) return;
      e.preventDefault();
      const r = target.getBoundingClientRect();
      begin(Math.max(r.left, 0) + Math.min(r.width, innerWidth) / 2, innerHeight / 2); live.f = clampF(f); end();
    };
    window.addEventListener('keydown', keys);

    return function detach() {
      target.style.touchAction = prevTA; target.style.transform = '';
      target.removeEventListener('touchstart', ts); target.removeEventListener('touchmove', tm);
      target.removeEventListener('touchend', te); target.removeEventListener('touchcancel', te);
      document.removeEventListener('gesturestart', gs); document.removeEventListener('gesturechange', gc); document.removeEventListener('gestureend', ge);
      document.removeEventListener('touchmove', docTM);
      window.removeEventListener('wheel', wheel); window.removeEventListener('keydown', keys);
      clearTimeout(wt);
    };
  }
  window.StudyPinch = { attach };
})();
