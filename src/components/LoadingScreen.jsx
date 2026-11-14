import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const swirl = '/assets/SUPERGRAPHIC-SWIRL-2.png';
// A continuous pen path follows the loops of the supplied artwork. It reveals
// the actual PNG through an SVG mask, rather than replacing the brand drawing.
const penPath = `M 458 109
 C 318 144 237 346 246 582
 C 251 824 335 984 490 966
 C 651 949 793 792 829 574
 C 869 342 771 125 637 106
 C 475 63 338 196 282 410
 C 215 662 324 818 486 742
 C 656 663 742 519 715 351
 C 697 213 606 160 550 186
 C 445 235 430 516 504 732
 C 545 851 625 886 692 754
 C 776 590 747 380 643 294
 C 529 201 420 275 374 454
 C 308 704 340 866 459 932
 C 565 992 690 828 717 637
 C 751 423 670 286 588 280
 C 466 272 461 455 472 590
 C 481 722 573 762 644 638
 C 725 498 676 386 616 375
 C 535 353 529 521 513 655
 L 511 770 C 500 839 534 866 579 852
 C 676 822 747 655 742 507
 C 740 363 681 231 595 210`;

export default function LoadingScreen({ onComplete }) {
  const overlay = useRef(null), pen = useRef(null), finish = useRef(null);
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
      gsap.set(pen.current, { attr: { 'stroke-dashoffset': 0 } });
      gsap.set(finish.current, { opacity: 1 });
    } else {
      ink = gsap.timeline({ onComplete: completeDrawing });
      ink.fromTo(pen.current, { attr: { 'stroke-dashoffset': 1 } }, {
        attr: { 'stroke-dashoffset': 0 }, duration: 2.05, ease: 'sine.inOut',
      });
      // Settle the tiny texture gaps at the end; the completed mark is the PNG.
      ink.to(finish.current, { opacity: 1, duration: .18 }, '-=.08');
    }

    const graphic = new Image();
    graphic.src = swirl;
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
      gsap.set(pen.current, { attr: { 'stroke-dashoffset': 0 } });
      gsap.set(finish.current, { opacity: 1 });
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
    <svg className="loading-swirl" viewBox="160 20 760 1040" aria-hidden="true" focusable="false">
      <defs>
        <mask id="loading-swirl-ink" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1080" style={{ maskType: 'luminance' }}>
          <path ref={pen} d={penPath} fill="none" stroke="white" strokeWidth="100" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1"/>
          <rect ref={finish} width="1080" height="1080" fill="white" opacity="0"/>
        </mask>
      </defs>
      <image href={swirl} width="1080" height="1080" mask="url(#loading-swirl-ink)"/>
    </svg>
    <span className="sr-only">Loading PROONS</span>
  </div>;
}
