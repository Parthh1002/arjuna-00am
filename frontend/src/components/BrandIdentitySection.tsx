import { useInView } from '../hooks/useInView';
import { usePointerSurface } from '../hooks/useInteractiveMotion';
import { AnimatedLogo } from './AnimatedLogo';

/**
 * Editorial homepage brand signature moment placed before the final CTA.
 * Frames the untouched official ARJUNA 00AM logo with generous negative space,
 * monochrome studio typography, hairline drafting rules, and subtle ambient light.
 */
export function BrandIdentitySection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.18 });
  const spotRef = usePointerSurface<HTMLElement>();

  const setSectionRef = (node: HTMLElement | null) => {
    ref.current = node;
    spotRef.current = node;
  };

  return (
    <section
      ref={setSectionRef}
      className={`brand-signature${isInView ? ' is-visible' : ''}`}
      aria-labelledby="brand-signature-heading"
    >
      <div className="brand-signature__ambient" aria-hidden="true" />
      <div className="brand-signature__grid" aria-hidden="true" />

      <div className="container brand-signature__inner">
        <p className={`eyebrow brand-signature__eyebrow reveal${isInView ? ' is-visible' : ''}`}>
          Studio Identity / 00AM
        </p>

        <h2 id="brand-signature-heading" className="brand-signature__headline">
          <span className={`reveal-mask${isInView ? ' is-visible' : ''}`}>
            <span
              className="reveal-mask__inner"
              style={{ ['--reveal-delay' as string]: '60ms' }}
            >
              WE DON&apos;T JUST BUILD
            </span>
          </span>
          <span className={`reveal-mask${isInView ? ' is-visible' : ''}`}>
            <span
              className="reveal-mask__inner"
              style={{ ['--reveal-delay' as string]: '140ms' }}
            >
              DIGITAL EXPERIENCES.
            </span>
          </span>
          <span className={`reveal-mask${isInView ? ' is-visible' : ''}`}>
            <span
              className="reveal-mask__inner brand-signature__headline-next"
              style={{ ['--reveal-delay' as string]: '250ms' }}
            >
              We CREATE WHAT COMES NEXT.
            </span>
          </span>
        </h2>

        <div
          className={`brand-signature__showcase reveal${isInView ? ' is-visible' : ''}`}
          style={{ ['--reveal-delay' as string]: '340ms' }}
        >
          <span className="brand-signature__axis brand-signature__axis--h" aria-hidden="true" />
          <span className="brand-signature__axis brand-signature__axis--v" aria-hidden="true" />

          <span className="brand-signature__corner brand-signature__corner--tl" aria-hidden="true" />
          <span className="brand-signature__corner brand-signature__corner--tr" aria-hidden="true" />
          <span className="brand-signature__corner brand-signature__corner--bl" aria-hidden="true" />
          <span className="brand-signature__corner brand-signature__corner--br" aria-hidden="true" />

          <div className="brand-signature__logo-stage">
            <AnimatedLogo variant="signature" />
          </div>
        </div>

        <div
          className={`brand-signature__meta reveal${isInView ? ' is-visible' : ''}`}
          style={{ ['--reveal-delay' as string]: '460ms' }}
        >
          <span className="brand-signature__meta-line" aria-hidden="true" />
          <span className="brand-signature__meta-text">
            Independent Digital Technology &amp; Creative Solutions
          </span>
          <span className="brand-signature__meta-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
