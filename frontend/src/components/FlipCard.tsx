import { useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { FlipCueIcon } from './Icons';

export interface FlipCardProps {
  front: ReactNode;
  back: ReactNode;
  direction?: 'horizontal' | 'vertical';
  variant?: 'dark-back' | 'light-back' | 'accent-back';
  className?: string;
  ariaLabel: string;
  frontHint?: string;
  backHint?: string;
}

/**
 * Accessible, zero-clip architectural 3D Flip Card.
 * - Uses CSS Grid overlay (grid-area: 1 / 1) so neither face ever clips content at any breakpoint.
 * - Desktop fine-pointer: smooth 3D hover flip + click-to-pin toggle.
 * - Touch / mobile: reliable tap to flip + clear visible return cue.
 * - Keyboard: Enter/Space toggles flip; Escape returns to front. Links inside the back face remain clickable.
 */
export function FlipCard({
  front,
  back,
  direction = 'horizontal',
  variant = 'dark-back',
  className,
  ariaLabel,
  frontHint = 'Explore details',
  backHint = 'Back',
}: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const shouldIgnoreToggle = (target: EventTarget | null) => {
    if (!(target instanceof Element)) return false;
    return Boolean(target.closest('a, button:not(.flip-card__toggle-zone)'));
  };

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldIgnoreToggle(event.target)) return;
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (shouldIgnoreToggle(event.target)) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsFlipped((prev) => !prev);
    } else if (event.key === 'Escape' && isFlipped) {
      event.preventDefault();
      setIsFlipped(false);
    }
  };

  const classes = [
    'flip-card',
    `flip-card--${direction}`,
    `flip-card--${variant}`,
    isFlipped ? 'is-flipped' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${ariaLabel}. ${isFlipped ? 'Showing details. Press Enter or click to return.' : 'Press Enter or tap to flip for details.'}`}
    >
      <div className="flip-card__inner">
        <div className="flip-card__face flip-card__front" aria-hidden={isFlipped}>
          <div className="flip-card__content">{front}</div>
          <div className="flip-card__cue" aria-hidden="true">
            <span className="flip-card__cue-label">{frontHint}</span>
            <FlipCueIcon className="flip-card__cue-icon" />
          </div>
        </div>

        <div className="flip-card__face flip-card__back" aria-hidden={!isFlipped}>
          <div className="flip-card__content">{back}</div>
          <div className="flip-card__cue flip-card__cue--back" aria-hidden="true">
            <span className="flip-card__cue-label">{backHint}</span>
            <FlipCueIcon className="flip-card__cue-icon" />
          </div>
        </div>
      </div>
    </div>
  );
}
