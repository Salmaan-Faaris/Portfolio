import { useEffect, useRef, useCallback } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const particles = useRef([]);
  const rafId = useRef(null);
  const burstQueue = useRef([]);

  const createParticle = useCallback((x, y, vx, vy, life, size, isBurst) => ({
    x,
    y,
    vx: vx || (Math.random() - 0.5) * 0.18,
    vy: vy || (Math.random() - 0.5) * 0.18,
    size: size || Math.random() * 2 + 0.8,
    alpha: Math.random() * 0.4 + 0.15,
    life: life || Infinity,
    maxLife: life || Infinity,
    isBurst: isBurst || false,
  }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Init particles — spread across the whole viewport
    const count = Math.min(100, Math.floor((canvas.width * canvas.height) / 12000));
    particles.current = [];
    for (let i = 0; i < count; i++) {
      particles.current.push(
        createParticle(
          Math.random() * canvas.width,
          Math.random() * canvas.height
        )
      );
    }

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onClick = (e) => {
      const mx = e.clientX;
      const my = e.clientY;
      // Burst 8 particles
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.5;
        const speed = Math.random() * 1.8 + 1;
        burstQueue.current.push(
          createParticle(
            mx,
            my,
            Math.cos(angle) * speed,
            Math.sin(angle) * speed,
            80,
            Math.random() * 2.5 + 1,
            true
          )
        );
      }
    };

    const onLeave = () => {
      mouse.current.x = -9999;
      mouse.current.y = -9999;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onClick);
    document.addEventListener('mouseleave', onLeave);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add burst particles
      if (burstQueue.current.length > 0) {
        particles.current.push(...burstQueue.current);
        burstQueue.current = [];
      }

      const arr = particles.current;
      const mx = mouse.current.x;
      const my = mouse.current.y;
      const mouseRadius = 110;

      // Update & draw
      for (let i = arr.length - 1; i >= 0; i--) {
        const p = arr[i];

        // Mouse repulsion
        const dxm = p.x - mx;
        const dym = p.y - my;
        const distM = Math.sqrt(dxm * dxm + dym * dym);
        if (distM < mouseRadius && distM > 0) {
          const force = (mouseRadius - distM) / mouseRadius;
          p.vx += (dxm / distM) * force * 0.35;
          p.vy += (dym / distM) * force * 0.35;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Friction — slower drift
        if (p.isBurst) {
          p.vx *= 0.97;
          p.vy *= 0.97;
        } else {
          p.vx *= 0.995;
          p.vy *= 0.995;
          // Gentle random drift to keep particles alive
          p.vx += (Math.random() - 0.5) * 0.005;
          p.vy += (Math.random() - 0.5) * 0.005;
        }

        // Life decay
        if (p.life !== Infinity) {
          p.life--;
          if (p.life <= 0) {
            arr.splice(i, 1);
            continue;
          }
        }

        // Wrap edges (non-burst only)
        if (!p.isBurst) {
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
          if (p.y < -10) p.y = canvas.height + 10;
          if (p.y > canvas.height + 10) p.y = -10;
        }

        const alpha = p.isBurst
          ? (p.life / p.maxLife) * 0.7
          : p.alpha;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isBurst
          ? `rgba(0, 212, 255, ${alpha})`
          : `rgba(108, 99, 255, ${alpha * 0.6})`;
        ctx.fill();
      }

      // Draw connection lines (only non-burst, limit for perf)
      const nonBurst = arr.filter((p) => !p.isBurst);
      const len = nonBurst.length;
      const connectionDist = 120;
      for (let i = 0; i < len; i++) {
        for (let j = i + 1; j < len; j++) {
          const dx = nonBurst[i].x - nonBurst[j].x;
          const dy = nonBurst[i].y - nonBurst[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.1;
            ctx.beginPath();
            ctx.moveTo(nonBurst[i].x, nonBurst[i].y);
            ctx.lineTo(nonBurst[j].x, nonBurst[j].y);
            ctx.strokeStyle = `rgba(108, 99, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Mouse proximity lines
      if (mx > -9000) {
        for (let i = 0; i < len; i++) {
          const dx = nonBurst[i].x - mx;
          const dy = nonBurst[i].y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            const alpha = (1 - dist / 160) * 0.25;
            ctx.beginPath();
            ctx.moveTo(nonBurst[i].x, nonBurst[i].y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [createParticle]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
