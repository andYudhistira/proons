import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

import { loadingSwirls, loadingViewBox } from '../loadingSwirls';
import { smoothLoadingStroke } from '../loadingStroke';

export default function LoadingScreen({ onComplete }) {
  const overlay = useRef(null), pens = useRef([]);
  useLayoutEffect(() => {
    pens.current.forEach((path, index) => {
      path.setAttribute('d', loadingSwirls[index].pen);
      path.setAttribute('d', smoothLoadingStroke(path));
    });
  }, []);
  useEffect(() => {
    const el = overlay.current;
    const paths = pens.current.filter(Boolean);
    const lengths = paths.map(path => path.getTotalLength());
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false, ready = false, drawn = reduced.matches, leaving = false;
    let ink, exit;
    const timers = new Set();
    const delay = (callback, ms) => { const id = setTimeout(callback, ms); timers.add(id); return id; };
    const leave = () => {
      if (disposed || leaving || !ready || !drawn) return;
      leaving = true;
      el.dataset.phase = 'leaving';
      if (reduced.matches) { onComplete(); return; }
      exit = gsap.to(el, { opacity: 0, duration: .45, ease: 'power2.inOut', onComplete });
    };
    const completeDrawing = () => {
      drawn = true;
      el.dataset.phase = 'ready';
      leave();
    };
    if (reduced.matches) {
      gsap.set(paths, { opacity: 1, attr: { 'stroke-dashoffset': 0 } });
    } else {
      ink = gsap.timeline({ onComplete: () => delay(completeDrawing, 180) });
      const totalLength = lengths.reduce((sum, length) => sum + length, 0);
      let position = 0;
      paths.forEach((path, index) => {
        const duration = lengths[index] / totalLength * 3.2;
        ink.set(path, { opacity: 1 }, position);
        ink.fromTo(path, { attr: { 'stroke-dashoffset': 1 } }, {
          attr: { 'stroke-dashoffset': 0 }, duration, ease: 'none', immediateRender: false,
        }, position);
        position += duration;
      });
    }

    // Wait for fonts and the initial viewport, not offscreen portfolio photos.
    const visibleImages = [...document.querySelectorAll('.site img')].filter(img => {
      const rect = img.getBoundingClientRect();
      return img.getClientRects().length && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
    });
    const assets = Promise.allSettled([
      document.fonts?.ready,
      ...visibleImages.map(img => img.decode()),
    ]);
    const markReady = () => { if (!disposed) { ready = true; leave(); } };
    // Failed or unusually slow assets must never strand the visitor in an intro.
    const deadline = delay(markReady, 6000);
    assets.then(() => { clearTimeout(deadline); markReady(); });
    const preferenceChanged = () => {
      if (!reduced.matches) return;
      ink?.kill();
      gsap.set(paths, { opacity: 1, attr: { 'stroke-dashoffset': 0 } });
      drawn = true;
      if (leaving) { exit?.kill(); onComplete(); } else leave();
    };
    reduced.addEventListener('change', preferenceChanged);
    return () => {
      disposed = true;
      ink?.kill(); exit?.kill();
      timers.forEach(clearTimeout);
      reduced.removeEventListener('change', preferenceChanged);
    };
  }, [onComplete]);

  return <div ref={overlay} className="loading-screen" data-phase="drawing" role="status" aria-label="Loading PROONS">
    <svg className="loading-swirl" viewBox={loadingViewBox} aria-hidden="true" focusable="false">
      {loadingSwirls.map((swirl,index) => <path key={swirl.id} className="loading-stroke" ref={node => { pens.current[index] = node; }} d={swirl.pen} fill="none" stroke="white" strokeWidth={swirl.width} strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" opacity="0"/>)}
    </svg>
    <span className="sr-only">Loading PROONS</span>
  </div>;
}
