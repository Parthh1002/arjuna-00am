import { PROCESS_STEPS } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { SectionHeading } from './SectionHeading';

export function Process() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.14 });

  return (
    <section
      ref={ref}
      className="process"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <SectionHeading
          id="process-heading"
          eyebrow="Our Process"
          heading="From first conversation to final delivery."
          isInView={isInView}
        />

        <ol className={`process__timeline${isInView ? ' is-visible' : ''}`}>
          <span className="process__rail" aria-hidden="true">
            <span className="process__rail-fill" />
          </span>

          {PROCESS_STEPS.map((step, idx) => (
            <li
              key={step.number}
              className={`process-step reveal${isInView ? ' is-visible' : ''}`}
              style={{
                ['--reveal-delay' as string]: `${120 + idx * 90}ms`,
                ['--step-delay' as string]: `${120 + idx * 90}ms`,
              }}
            >
              <div className="process-step__node-row" aria-hidden="true">
                <span className="process-step__node" />
              </div>

              <div>
                <span className="process-step__num">{step.number}</span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__note">{step.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
