import { useEffect, useRef } from 'react';

/** Optional pointer tilt. Attach to a stable card; keep animation transforms on other elements. */
export default function useTilt(maxTilt = 3) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const original = { transform: element.style.transform, willChange: element.style.willChange };
    let frame;
    let bounds;
    const restore = () => {
      cancelAnimationFrame(frame);
      if (!bounds) return;
      element.style.transform = original.transform;
      element.style.willChange = original.willChange;
      bounds = null;
    };
    const allowed = () => finePointer.matches && !reducedMotion.matches;
    const enter = event => {
      if (!allowed() || event.pointerType === 'touch') return;
      bounds = element.getBoundingClientRect();
      element.style.willChange = 'transform';
    };
    const move = event => {
      if (!allowed() || event.pointerType === 'touch') return;
      // Scrolling invalidates the cached rectangle even when the pointer never leaves the card.
      if (!bounds) { bounds = element.getBoundingClientRect(); element.style.willChange = 'transform'; }
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * maxTilt * 2}deg) rotateY(${(x - 0.5) * maxTilt * 2}deg)`;
      });
    };
    element.addEventListener('pointerenter', enter);
    element.addEventListener('pointermove', move, { passive: true });
    element.addEventListener('pointerleave', restore);
    finePointer.addEventListener('change', restore);
    reducedMotion.addEventListener('change', restore);
    window.addEventListener('scroll', restore, { passive: true });
    window.addEventListener('resize', restore);
    return () => {
      restore();
      element.removeEventListener('pointerenter', enter);
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', restore);
      finePointer.removeEventListener('change', restore);
      reducedMotion.removeEventListener('change', restore);
      window.removeEventListener('scroll', restore);
      window.removeEventListener('resize', restore);
    };
  }, [maxTilt]);
  return ref;
}
