import { useCallback, useEffect, useRef, useState } from 'react';

const INTRO_EXIT_START_MS = 2650;
const INTRO_COMPLETE_MS = 3200;
const REDUCED_EXIT_START_MS = 850;
const REDUCED_COMPLETE_MS = 1150;
const SKIP_EXIT_MS = 300;

interface BrandIntroProps {
  onComplete: () => void;
}

/**
 * Cinematic opening brand sequence.
 * Plays on every initial load and browser refresh (never replays during internal SPA route changes).
 * Uses the exact tight-trimmed official ARJUNA 00AM logo layered through pixel-exact reveal bands:
 *   Symbol (0%..71%) -> ARJUNA 00AM wordmark (71%..90.8%) -> DREAM. CODE. CREATE. tagline (90.8%..100%).
 * Respects prefers-reduced-motion with a brief calm static fade instead of heavy motion.
 */
export function BrandIntro({ onComplete }: BrandIntroProps) {
  const [phase, setPhase] = useState<'playing' | 'exiting'>('playing');
  const finishedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (doneTimerRef.current !== null) {
      window.clearTimeout(doneTimerRef.current);
      doneTimerRef.current = null;
    }
  };

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.style.overflow = '';
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    clearTimers();
    setPhase('exiting');
    doneTimerRef.current = window.setTimeout(finishIntro, SKIP_EXIT_MS);
  }, [finishIntro]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    exitTimerRef.current = window.setTimeout(
      () => setPhase('exiting'),
      prefersReduced ? REDUCED_EXIT_START_MS : INTRO_EXIT_START_MS
    );

    doneTimerRef.current = window.setTimeout(
      finishIntro,
      prefersReduced ? REDUCED_COMPLETE_MS : INTRO_COMPLETE_MS
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleSkip();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimers();
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [finishIntro, handleSkip]);

  return (
    <div
      className={`brand-intro${phase === 'exiting' ? ' is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="ARJUNA 00AM opening brand presentation"
    >
      <div className="brand-intro__ambient" aria-hidden="true" />
      <div className="brand-intro__grid" aria-hidden="true" />

      <div className="brand-intro__stage">
        <span className="brand-intro__corner brand-intro__corner--tl" aria-hidden="true" />
        <span className="brand-intro__corner brand-intro__corner--tr" aria-hidden="true" />
        <span className="brand-intro__corner brand-intro__corner--bl" aria-hidden="true" />
        <span className="brand-intro__corner brand-intro__corner--br" aria-hidden="true" />

        <div className="brand-intro__logo-frame">
          <img
            src="/brand/arjuna-00am-logo-tight.webp"
            alt="ARJUNA 00AM — Dream. Code. Create."
            width={1112}
            height={892}
            decoding="sync"
            loading="eager"
            fetchPriority="high"
            className="brand-intro__layer brand-intro__layer--symbol"
          />

          <img
            src="/brand/arjuna-00am-logo-tight.webp"
            alt=""
            aria-hidden="true"
            width={1112}
            height={892}
            decoding="sync"
            loading="eager"
            className="brand-intro__layer brand-intro__layer--wordmark"
          />

          <img
            src="/brand/arjuna-00am-logo-tight.webp"
            alt=""
            aria-hidden="true"
            width={1112}
            height={892}
            decoding="sync"
            loading="eager"
            className="brand-intro__layer brand-intro__layer--tagline"
          />

          <span className="brand-intro__sweep" aria-hidden="true" />
        </div>

        <span className="brand-intro__rule" aria-hidden="true">
          <span className="brand-intro__rule-fill" />
        </span>
      </div>

      <button
        type="button"
        className="brand-intro__skip"
        onClick={handleSkip}
        aria-label="Skip opening animation"
      >
        <span>Skip intro</span>
        <span className="brand-intro__skip-line" aria-hidden="true" />
      </button>
    </div>
  );
}
