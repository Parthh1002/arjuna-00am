import { BRAND } from '../data/brand';
import { useInView } from '../hooks/useInView';

export function BrandStatement() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      id="about"
      ref={ref}
      className="statement"
      aria-labelledby="statement-heading"
    >
      <div className="container statement__grid">
        <div className={`statement__aside reveal${isInView ? ' is-visible' : ''}`}>
          <p className="eyebrow">Our Approach</p>
          <span className="statement__index" aria-hidden="true">
            01 / PHILOSOPHY
          </span>
        </div>

        <div>
          <h2 id="statement-heading" className="statement__headline">
            <span className={`reveal-mask${isInView ? ' is-visible' : ''}`}>
              <span
                className="reveal-mask__inner"
                style={{ ['--reveal-delay' as string]: '60ms' }}
              >
                Good technology should do more than work.
              </span>
            </span>{' '}
            <span className={`reveal-mask${isInView ? ' is-visible' : ''}`}>
              <span
                className="reveal-mask__inner statement__headline-em"
                style={{
                  ['--reveal-delay' as string]: '170ms',
                  color: isInView ? 'var(--ink)' : 'var(--muted-ink)',
                }}
              >
                It should move you forward.
              </span>
            </span>
          </h2>

          <div
            className={`statement__body-row reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '220ms' }}
          >
            <p className="statement__copy">
              ARJUNA 00AM combines thoughtful design, practical engineering and
              reliable execution. Every project starts by understanding the real
              business objective—so what we build is clear to use, dependable to
              run, and structured to grow with you.
            </p>

            <div className="statement__tagline">
              <span className="statement__tagline-label">Brand Promise</span>
              <span className="statement__tagline-value">{BRAND.tagline}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
