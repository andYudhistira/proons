import { useCallback, useLayoutEffect, useRef } from 'react';

export default function useModalMotion(ref, onClose, centered = false) {
  const animation = useRef(null), closing = useRef(false);
  const end = centered ? 'translateY(16px) scale(.985)' : 'translateX(36px)';
  useLayoutEffect(() => {
    const el = ref.current;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animation.current = el.animate([
        { opacity: 0, transform: end }, { opacity: 1, transform: 'none' },
      ], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    return () => animation.current?.cancel();
  }, [ref, end]);
  return useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const el = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { onClose(); return; }
    const style = getComputedStyle(el);
    const start = { opacity: style.opacity, transform: style.transform };
    animation.current?.cancel();
    el.classList.add('is-closing');
    animation.current = el.animate([start, { opacity: 0, transform: end }], {
      duration: 200, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards',
    });
    animation.current.onfinish = onClose;
  }, [ref, onClose, end]);
}
