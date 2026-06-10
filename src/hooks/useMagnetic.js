import { useEffect, useRef, useCallback } from 'react';

/**
 * useMagnetic — makes an element magnetically attracted to the cursor.
 * @param {number} strength - how strongly element follows cursor (default 0.35)
 * @param {number} radius - attraction radius in px (default 80)
 * @returns {React.RefObject} - attach to the target element
 */
export default function useMagnetic(strength = 0.35, radius = 80) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Disable on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius) {
        const moveX = dx * strength;
        const moveY = dy * strength;
        el.style.transform = `translate(${moveX}px, ${moveY}px)`;
        el.style.transition = 'transform 0.2s ease-out';
      }
    };

    const onLeave = () => {
      el.style.transform = 'translate(0px, 0px)';
      el.style.transition = 'transform 0.5s cubic-bezier(.25,.46,.45,.94)';
    };

    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength, radius]);

  return ref;
}
