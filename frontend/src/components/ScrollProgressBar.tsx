import { useScrollProgress } from '../hooks/useInteractiveMotion';

/**
 * Minimalist 2px cobalt reading progress rail anchored to the top viewport edge.
 */
export function ScrollProgressBar() {
  const progress = useScrollProgress();

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div
        className="scroll-progress__bar"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
      />
    </div>
  );
}
