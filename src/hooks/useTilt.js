import { useEffect, useRef } from 'react';

/**
 * useTilt — applies 3D perspective tilt to an element on mouse hover.
 * @param {number} maxTilt - max tilt degrees (default 12)
 * @param {number} glowStrength - glow intensity 0-1 (default 0.15)
 * @returns {React.RefObject} - attach to the target element
 */
export default function useTilt(maxTilt = 12, glowStrength = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Disable on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    el.style.transformStyle = 'preserve-3d';
    el.style.willChange = 'transform';

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
      el.style.transition = 'transform 0.1s ease-out';

      // Inner glow shift
      const glowX = (x / rect.width) * 100;
      const glowY = (y / rect.height) * 100;
      el.style.background = `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(108,99,255,${glowStrength}) 0%, transparent 60%), var(--bg-surface)`;
    };

    const onLeave = () => {
      el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      el.style.transition = 'transform 0.5s cubic-bezier(.25,.46,.45,.94), background 0.5s ease';
      el.style.background = 'var(--bg-surface)';
    };

    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [maxTilt, glowStrength]);

  return ref;
}
