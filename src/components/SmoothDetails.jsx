import React, { useLayoutEffect, useRef } from 'react';

// Keep native details/summary semantics, including Enter/Space and multiple open items.
export default function SmoothDetails({ open = false, children, ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current, summary = el.querySelector('summary');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let expanded = el.open, animation;
    const finish = () => {
      el.open = expanded;
      animation?.cancel();
      animation = null;
      el.style.height = '';
      el.style.overflow = '';
    };
    const toggle = event => {
      event.preventDefault();
      const start = el.getBoundingClientRect().height;
      expanded = !expanded;
      el.dataset.expanded = String(expanded);
      animation?.cancel();
      if (reduced.matches) { finish(); return; }
      // Measure both states so borders/padding never jump at the end of a close.
      el.style.height = '';
      el.open = false;
      const closed = el.getBoundingClientRect().height;
      el.open = true;
      const end = expanded ? el.getBoundingClientRect().height : closed;
      el.style.overflow = 'hidden';
      el.style.height = `${start}px`;
      animation = el.animate([{ height: `${start}px` }, { height: `${end}px` }], {
        duration: 340, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both',
      });
      animation.onfinish = finish;
    };
    const preferenceChanged = () => { if (reduced.matches) finish(); };
    summary.addEventListener('click', toggle);
    reduced.addEventListener('change', preferenceChanged);
    return () => {
      animation?.cancel();
      summary.removeEventListener('click', toggle);
      reduced.removeEventListener('change', preferenceChanged);
    };
  }, []);
  return <details ref={ref} open={open} {...props}>{children}</details>;
}
