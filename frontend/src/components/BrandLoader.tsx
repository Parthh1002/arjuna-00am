import { AnimatedLogo } from './AnimatedLogo';

interface BrandLoaderProps {
  active: boolean;
  exiting?: boolean;
}

/**
 * Reusable signature ARJUNA 00AM route-transition loader.
 * - Uses the untouched official logo artwork centered inside a rotating monochrome/cobalt light ring.
 * - Uses a non-deceptive indeterminate progress beam (no fake percentages).
 * - Fixed full-viewport overlay prevents layout shifts and clears deterministically on completion.
 */
export function BrandLoader({ active, exiting = false }: BrandLoaderProps) {
  if (!active && !exiting) return null;

  return (
    <div
      className={`brand-loader${exiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="brand-loader__ambient" aria-hidden="true" />

      <div className="brand-loader__center">
        <div className="brand-loader__orbit-wrap">
          <span className="brand-loader__halo" aria-hidden="true" />
          <span className="brand-loader__ring" aria-hidden="true" />
          <div className="brand-loader__logo-well">
            <AnimatedLogo variant="loader" priority />
          </div>
        </div>

        <div className="brand-loader__progress" aria-hidden="true">
          <span className="brand-loader__progress-bar" />
        </div>

        <p className="brand-loader__tagline">DREAM. CODE. CREATE.</p>
      </div>
    </div>
  );
}
