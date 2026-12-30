import { useEffect, useState } from 'react';
import { useScrollProgress } from '../hooks/useInteractiveMotion';
import { ArrowUp } from './Icons';

const RING_CIRCUMFERENCE = 2 * Math.PI * 19;

/**
 * Subtle floating back-to-top button with SVG scroll-progress ring.
 * Appears only after scrolling past 520px to keep hero screens uncluttered.
 */
export function BackToTop() {
  const progress = useScrollProgress();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const distFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setVisible(window.scrollY > 520 && distFromBottom > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <svg className="back-to-top__ring" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r="19"
          stroke="var(--border-strong)"
          strokeWidth="1.2"
        />
        <circle
          cx="22"
          cy="22"
          r="19"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          strokeLinecap="butt"
          transform="rotate(-90 22 22)"
        />
      </svg>
      <ArrowUp className="back-to-top__icon" />
    </button>
  );
}
