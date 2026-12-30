import { BRAND } from '../data/brand';
import { useInView } from '../hooks/useInView';

const FLOW_NODES = [
  {
    num: '01',
    title: 'Idea',
    tag: 'Clear business goals',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="flow-node__icon" aria-hidden="true">
        <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="14" cy="14" r="3" fill="#315EFB" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Design',
    tag: 'Purposeful interfaces',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="flow-node__icon" aria-hidden="true">
        <rect x="4" y="4" width="20" height="20" stroke="currentColor" strokeWidth="1.3" />
        <line x1="4" y1="14" x2="24" y2="14" stroke="currentColor" strokeWidth="1.2" />
        <line x1="14" y1="4" x2="14" y2="24" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Build',
    tag: 'Reliable engineering',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="flow-node__icon" aria-hidden="true">
        <path d="M9 9L4 14L9 19" stroke="currentColor" strokeWidth="1.3" />
        <path d="M19 9L24 14L19 19" stroke="currentColor" strokeWidth="1.3" />
        <line x1="16" y1="6" x2="12" y2="22" stroke="#315EFB" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Grow',
    tag: 'SEO, AI & support',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="flow-node__icon" aria-hidden="true">
        <path d="M4 21L10.5 14.5L15 18L24 7" stroke="currentColor" strokeWidth="1.3" />
        <path d="M18 7H24V13" stroke="#315EFB" strokeWidth="1.4" />
      </svg>
    ),
  },
] as const;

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
        <div className={`statement__aside statement__aside--sticky reveal${isInView ? ' is-visible' : ''}`}>
          <p className="eyebrow">Our Approach</p>
          <span className="statement__index" aria-hidden="true">
            01 / SYSTEM
          </span>
          <span className="statement__tagline-value" style={{ marginTop: 8 }}>
            {BRAND.tagline}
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

          {/* Scannable 4-step visual system diagram */}
          <div className="flow-diagram" aria-label="Idea to growth visual flow">
            {FLOW_NODES.map((node, idx) => (
              <div
                key={node.num}
                className={`flow-node reveal${isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${160 + idx * 80}ms` }}
              >
                <div className="flow-node__top">
                  <span className="flow-node__num tabular">{node.num}</span>
                  {idx < FLOW_NODES.length - 1 && (
                    <svg className="flow-node__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                    </svg>
                  )}
                </div>
                {node.icon}
                <div>
                  <h3 className="flow-node__title">{node.title}</h3>
                  <p className="flow-node__tag">{node.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
