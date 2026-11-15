import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

import { logo } from '../materials';
import { loadingSwirls } from '../loadingSwirls';

export default function LoadingScreen({ onComplete }) {
  const overlay = useRef(null), pens = useRef([]), finishes = useRef([]);
  useEffect(() => {
    const el = overlay.current;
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
      gsap.set(pens.current, { attr: { 'stroke-dashoffset': 0 } });
      gsap.set(finishes.current, { opacity: 1 });
    } else {
      ink = gsap.timeline({ onComplete: completeDrawing });
      loadingSwirls.forEach((_, index) => {
        const start = index * 1.02;
        ink.fromTo(pens.current[index], { attr: { 'stroke-dashoffset': 1 } }, {
          attr: { 'stroke-dashoffset': 0 }, duration: 1, ease: 'sine.inOut',
        }, start);
        // Finish on the exact logo artwork, including its fine texture.
        ink.to(finishes.current[index], { opacity: 1, duration: .12 }, start + .94);
      });
    }

    const graphic = new Image();
    graphic.src = logo;
    // Wait for fonts and the initial viewport, not offscreen portfolio photos.
    const visibleImages = [...document.querySelectorAll('.site img')].filter(img => {
      const rect = img.getBoundingClientRect();
      return img.getClientRects().length && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
    });
    const assets = Promise.allSettled([
      document.fonts?.ready,
      graphic.decode(),
      ...visibleImages.map(img => img.decode()),
    ]);
    const markReady = () => { if (!disposed) { ready = true; leave(); } };
    // Failed or unusually slow assets must never strand the visitor in an intro.
    const deadline = delay(markReady, 6000);
    assets.then(() => { clearTimeout(deadline); markReady(); });
    const preferenceChanged = () => {
      if (!reduced.matches) return;
      ink?.kill();
      gsap.set(pens.current, { attr: { 'stroke-dashoffset': 0 } });
      gsap.set(finishes.current, { opacity: 1 });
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
    <svg className="loading-swirl" viewBox="315 410 405 285" aria-hidden="true" focusable="false">
      <defs>
        {loadingSwirls.map((swirl,index) => <React.Fragment key={swirl.id}>
          <clipPath id={`loading-logo-${swirl.id}`} clipPathUnits="userSpaceOnUse"><polygon points={swirl.clip}/></clipPath>
          <mask id={`loading-ink-${swirl.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1080" style={{ maskType: 'luminance' }}>
            <path ref={node => { pens.current[index] = node; }} d={swirl.pen} fill="none" stroke="white" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1"/>
            <rect ref={node => { finishes.current[index] = node; }} width="1080" height="1080" fill="white" opacity="0"/>
          </mask>
        </React.Fragment>)}
      </defs>
      {loadingSwirls.map(swirl => <image key={swirl.id} href={logo} width="1080" height="1080" clipPath={`url(#loading-logo-${swirl.id})`} mask={`url(#loading-ink-${swirl.id})`}/>)}
    </svg>
    <span className="sr-only">Loading PROONS</span>
  </div>;
}
