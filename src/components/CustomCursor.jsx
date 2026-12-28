import { useEffect, useRef, useState, useCallback } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rippleContainerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const mouse = useRef({ x: -100, y: -100 });
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);

  // Detect touch device
  useEffect(() => {
    const isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouch(isTouchDevice);
  }, []);

  const animate = useCallback(function animateFrame() {
    // Dot follows immediately
    pos.current.x += (mouse.current.x - pos.current.x) * 0.35;
    pos.current.y += (mouse.current.y - pos.current.y) * 0.35;

    // Ring follows with more lag
    ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.15;
    ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.15;

    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
    }

    rafId.current = requestAnimationFrame(animateFrame);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    rafId.current = requestAnimationFrame(animate);

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onDown = (e) => {
      setIsClicking(true);
      // Spawn ripple
      if (rippleContainerRef.current) {
        const ripple = document.createElement('div');
        ripple.className = 'cursor-ripple';
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        rippleContainerRef.current.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      }
    };

    const onUp = () => setIsClicking(false);

    const onOverInteractive = (e) => {
      const el = e.target.closest(
        'a, button, [data-cursor-hover], .project-card-tilt, .achievement-card-tilt'
      );
      if (el) setIsHovering(true);
    };

    const onOutInteractive = (e) => {
      const el = e.target.closest(
        'a, button, [data-cursor-hover], .project-card-tilt, .achievement-card-tilt'
      );
      if (el) setIsHovering(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onOverInteractive);
    document.addEventListener('mouseout', onOutInteractive);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onOverInteractive);
      document.removeEventListener('mouseout', onOutInteractive);
    };
  }, [isTouch, animate]);

  if (isTouch) return null;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? 10 : 6,
          height: isHovering ? 10 : 6,
          borderRadius: '50%',
          background: isHovering
            ? 'var(--color-accent)'
            : 'var(--color-primary-light)',
          pointerEvents: 'none',
          zIndex: 10001,
          transition: 'width 0.25s, height 0.25s, background 0.25s',
          boxShadow: isHovering
            ? '0 0 14px var(--color-accent), 0 0 30px rgba(0,212,255,0.3)'
            : '0 0 8px var(--color-primary)',
          willChange: 'transform',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? 52 : 36,
          height: isHovering ? 52 : 36,
          borderRadius: '50%',
          border: `2px solid ${isHovering ? 'var(--color-accent)' : 'rgba(108,99,255,0.4)'}`,
          pointerEvents: 'none',
          zIndex: 10000,
          transition:
            'width 0.3s cubic-bezier(.25,.46,.45,.94), height 0.3s cubic-bezier(.25,.46,.45,.94), border-color 0.3s',
          opacity: isClicking ? 0.3 : 0.6,
          willChange: 'transform',
        }}
      />
      {/* Ripple container */}
      <div
        ref={rippleContainerRef}
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 10002,
          overflow: 'hidden',
        }}
      />
    </>
  );
}
