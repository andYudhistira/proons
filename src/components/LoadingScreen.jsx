import React, { useEffect } from 'react';
import { gsap } from 'gsap';

// The HTML owns the first frame and drawing, so neither waits for React to download.
export default function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const el = document.getElementById('boot-loader');
    if (!el || document.documentElement.dataset.intro !== 'loading') { onComplete(); return; }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false, ready = false, drawn = reduced.matches, leaving = false, exit;
    const timers = new Set();
    const delay = (callback, ms) => { const id = setTimeout(callback, ms); timers.add(id); return id; };
    const leave = () => {
      if (disposed || leaving || !ready || !drawn) return;
      leaving = true;
      el.dataset.phase = 'leaving';
      if (reduced.matches) { onComplete(); return; }
      exit = gsap.to(el, { opacity: 0, duration: .4, ease: 'power2.inOut', onComplete });
    };
    const completeDrawing = () => {
      if (disposed) return;
      drawn = true;
      el.dataset.phase = 'ready';
      leave();
    };
    const drawing = el.getAnimations({ subtree: true }).filter(animation => animation.animationName === 'loading-draw');
    Promise.allSettled(drawing.map(animation => animation.finished)).then(() => {
      if (!disposed && !drawn) delay(completeDrawing, 180);
    });

    // Wait only for the initial viewport; lazy offscreen photos stay deferred.
    const visibleImages = [...document.querySelectorAll('.site img')].filter(img => {
      const rect = img.getBoundingClientRect();
      return img.getClientRects().length && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
    });
    const assets = Promise.allSettled([document.fonts?.ready, ...visibleImages.map(img => img.decode())]);
    const markReady = () => { if (!disposed) { ready = true; leave(); } };
    const deadline = delay(markReady, 6000);
    assets.then(() => { clearTimeout(deadline); markReady(); });
    const preferenceChanged = () => {
      if (!reduced.matches) return;
      drawn = true;
      if (leaving) { exit?.kill(); onComplete(); } else leave();
    };
    reduced.addEventListener('change', preferenceChanged);
    return () => {
      disposed = true;
      exit?.kill();
      timers.forEach(clearTimeout);
      reduced.removeEventListener('change', preferenceChanged);
    };
  }, [onComplete]);
  return null;
}
