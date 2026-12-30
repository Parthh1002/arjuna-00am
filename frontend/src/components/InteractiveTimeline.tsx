import { useState, type KeyboardEvent } from 'react';
import { useInView } from '../hooks/useInView';

export interface TimelineStep {
  number: string;
  title: string;
  note: string;
  focus?: string;
}

interface InteractiveTimelineProps {
  steps: readonly TimelineStep[];
  label?: string;
}

/**
 * Premium interactive process timeline.
 * - Desktop: connected horizontal rail with animated cobalt progress fill advancing to active stage,
 *   plus a clean editorial detail strip underneath that transitions smoothly on click/hover/keyboard.
 * - Mobile (<= 768px): vertical connected timeline with inline expanding detail panel per tapped stage.
 */
export function InteractiveTimeline({
  steps,
  label = 'Process stages',
}: InteractiveTimelineProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.14 });
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = Math.min(activeIndex, Math.max(0, steps.length - 1));
  const activeStep = steps[safeIndex];
  const progressRatio =
    steps.length > 1 ? safeIndex / (steps.length - 1) : 1;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((idx + 1) % steps.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((idx - 1 + steps.length) % steps.length);
    }
  };

  return (
    <div
      ref={ref}
      className={`it-timeline${isInView ? ' is-visible' : ''}`}
      style={{
        ['--it-progress' as string]: String(progressRatio),
        ['--it-count' as string]: String(steps.length),
      }}
    >
      <div className="it-timeline__track-wrap" role="tablist" aria-label={label}>
        <span className="it-timeline__rail" aria-hidden="true">
          <span className="it-timeline__rail-fill" />
          <span className="it-timeline__rail-active" />
        </span>

        {steps.map((step, idx) => {
          const isActive = idx === safeIndex;
          const isCompleted = idx < safeIndex;
          return (
            <div
              key={step.number}
              className={`it-step reveal${isInView ? ' is-visible' : ''}${isActive ? ' is-active' : ''}${isCompleted ? ' is-completed' : ''}`}
              style={{ ['--reveal-delay' as string]: `${100 + idx * 75}ms` }}
              onMouseEnter={() => {
                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                  setActiveIndex(idx);
                }
              }}
            >
              <button
                type="button"
                role="tab"
                id={`tl-tab-${step.number}-${step.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                aria-selected={isActive}
                className="it-step__trigger"
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(event) => handleKeyDown(event, idx)}
              >
                <span className="it-step__node-row" aria-hidden="true">
                  <span className="it-step__node" />
                </span>

                <span className="it-step__meta">
                  <span className="it-step__num tabular">{step.number}</span>
                  <span className="it-step__title">{step.title}</span>
                  <span className="it-step__note">{step.note}</span>
                </span>
              </button>

              {/* Mobile inline expanded detail indicator */}
              <div className={`it-step__mobile-detail${isActive ? ' is-open' : ''}`}>
                <div className="it-step__mobile-detail-inner">
                  <span className="it-detail__tag">
                    Stage {step.number} / {String(steps.length).padStart(2, '0')}
                    {step.focus ? ` — ${step.focus}` : ''}
                  </span>
                  <p className="it-detail__copy">{step.note}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop editorial active-stage spotlight bar */}
      {activeStep && (
        <div
          className={`it-detail reveal${isInView ? ' is-visible' : ''}`}
          style={{ ['--reveal-delay' as string]: '280ms' }}
          role="tabpanel"
          aria-live="polite"
        >
          <div className="it-detail__left">
            <span className="it-detail__counter tabular">
              {activeStep.number}
              <span className="it-detail__counter-sep">
                {' '}
                / {String(steps.length).padStart(2, '0')}
              </span>
            </span>
            <h3 className="it-detail__title" key={activeStep.number}>
              {activeStep.title}
            </h3>
          </div>

          <div className="it-detail__right" key={`copy-${activeStep.number}`}>
            <p className="it-detail__lead">{activeStep.note}</p>
            <div className="it-detail__nav">
              <button
                type="button"
                className="it-detail__step-btn"
                onClick={() => setActiveIndex((safeIndex - 1 + steps.length) % steps.length)}
                aria-label="Previous stage"
              >
                Prev
              </button>
              <span className="it-detail__dots" aria-hidden="true">
                {steps.map((s, i) => (
                  <span
                    key={s.number}
                    className={`it-detail__dot${i === safeIndex ? ' is-active' : ''}`}
                  />
                ))}
              </span>
              <button
                type="button"
                className="it-detail__step-btn"
                onClick={() => setActiveIndex((safeIndex + 1) % steps.length)}
                aria-label="Next stage"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
