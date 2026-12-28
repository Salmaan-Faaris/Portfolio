import { useLayoutEffect } from 'react';

/** Match the original portfolio: prepare before paint, reveal once, never reset on scroll. */
export default function useScrollFlow() {
  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const selector = '.hero-copy > *, .hero-visual, .hero-strip, .section-heading .eyebrow, .section-heading h2, .section-heading > p, .project-card, .experience-entry, .skill-card, .education-panel, .school-card, .achievement, .documents, .game-shell, .contact-copy > *, .contact-form';
    const registered = new WeakSet();
    const pending = new Set();
    const animations = new Map();
    let frame;

    const finish = element => {
      pending.delete(element);
      observer.unobserve(element);
      // Put the underlying style in its final state before releasing the animation layer.
      element.classList.remove('flow-pending', 'flow-entering');
      const animation = animations.get(element);
      animations.delete(element);
      animation?.cancel();
    };
    const reveal = (element, delay) => {
      if (!pending.has(element)) return;
      pending.delete(element);
      observer.unobserve(element);
      if (reduced.matches) { finish(element); return; }
      const animation = element.animate([
        { opacity: 0, translate: '0 24px' },
        { opacity: 1, translate: '0 0' },
      ], { duration: 600, easing: 'cubic-bezier(.25,.46,.45,.94)', delay, fill: 'both' });
      animations.set(element, animation);
      element.classList.add('flow-entering');
      element.classList.remove('flow-pending');
      animation.finished.then(() => {
        if (animations.get(element) === animation) finish(element);
      }, () => {});
    };
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target, 80 + Math.min(order++, 2) * 30);
      }
    }, { rootMargin: '0px 0px -48px 0px', threshold: .06 });

    const register = () => {
      // Remove references to cards that were unmounted by a project filter.
      for (const element of pending) if (!element.isConnected) finish(element);
      for (const element of animations.keys()) if (!element.isConnected) finish(element);
      document.querySelectorAll(selector).forEach(element => {
        if (registered.has(element)) return;
        registered.add(element);
        if (reduced.matches) return;
        // useLayoutEffect (and mutation microtasks for new cards) runs before paint.
        element.classList.add('flow-pending');
        pending.add(element);
        observer.observe(element);
      });
    };
    const update = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty('--scroll-progress', range > 0 ? Math.min(1, scrollY / range) : 0);
      frame = null;
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const preference = () => {
      if (!reduced.matches) return;
      for (const element of [...pending, ...animations.keys()]) finish(element);
    };
    const focus = event => {
      const element = event.target.closest?.('.flow-pending');
      if (element) finish(element);
    };
    const mutation = new MutationObserver(register);
    mutation.observe(document.getElementById('main'), { childList: true, subtree: true });
    register(); update();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', scroll);
    document.addEventListener('focusin', focus);
    reduced.addEventListener('change', preference);
    return () => {
      observer.disconnect(); mutation.disconnect(); cancelAnimationFrame(frame);
      for (const element of [...pending, ...animations.keys()]) finish(element);
      window.removeEventListener('scroll', scroll); window.removeEventListener('resize', scroll);
      document.removeEventListener('focusin', focus); reduced.removeEventListener('change', preference);
    };
  }, []);
}
