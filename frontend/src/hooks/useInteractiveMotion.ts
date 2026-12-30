import { useEffect, useRef, useState } from 'react';

function supportsFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Tracks page scroll progress (0..1) via passive listener + rAF.
 * Updates a CSS variable or callback without excessive React renders.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(next);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return progress;
}

/**
 * Subtle desktop magnetic drift for CTA buttons.
 * Updates transform directly via CSS variables—zero React re-renders per frame.
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 5) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !supportsFinePointer()) return;

    let rafId = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        el.style.setProperty('--mag-x', `${(x * strength).toFixed(2)}px`);
        el.style.setProperty('--mag-y', `${(y * strength).toFixed(2)}px`);
      });
    };

    const onLeave = () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [strength]);

  return ref;
}

interface PointerSurfaceOptions {
  /** Max tilt degrees on desktop hover (0 disables tilt). */
  tilt?: number;
  /** Optional subtle inner parallax px translation. */
  parallax?: number;
}

/**
 * Updates CSS custom properties (--spot-x, --spot-y, --tilt-x, --tilt-y, --px, --py)
 * on pointer move for fine-pointer desktop devices. Automatically no-ops on touch/reduced motion.
 */
export function usePointerSurface<T extends HTMLElement = HTMLElement>(
  options: PointerSurfaceOptions = {}
) {
  const { tilt = 0, parallax = 0 } = options;
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !supportsFinePointer()) return;

    let rafId = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const relY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      const normX = relX * 2 - 1;
      const normY = relY * 2 - 1;

      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        el.style.setProperty('--spot-x', `${(relX * 100).toFixed(1)}%`);
        el.style.setProperty('--spot-y', `${(relY * 100).toFixed(1)}%`);
        el.style.setProperty('--spot-active', '1');

        if (tilt > 0) {
          el.style.setProperty('--tilt-x', `${(-normY * tilt).toFixed(2)}deg`);
          el.style.setProperty('--tilt-y', `${(normX * tilt).toFixed(2)}deg`);
        }

        if (parallax > 0) {
          el.style.setProperty('--px', `${(normX * parallax).toFixed(2)}px`);
          el.style.setProperty('--py', `${(normY * parallax).toFixed(2)}px`);
        }
      });
    };

    const onLeave = () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      el.style.setProperty('--spot-active', '0');
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
      el.style.setProperty('--px', '0px');
      el.style.setProperty('--py', '0px');
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [tilt, parallax]);

  return ref;
}
