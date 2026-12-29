import { VALUES } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { ValueIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

export function WhyArjuna() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.14 });

  return (
    <section
      ref={ref}
      className="values"
      aria-labelledby="values-heading"
    >
      <div className="container">
        <SectionHeading
          id="values-heading"
          eyebrow="Why ARJUNA 00AM"
          heading="Built around your business, not just your brief."
          isInView={isInView}
        />

        <div className="values__grid">
          {VALUES.map((item, idx) => (
            <article
              key={item.number}
              className={`value-card reveal${isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: `${100 + idx * 75}ms` }}
            >
              <div className="value-card__top">
                <span className="value-card__num">{item.number}</span>
                <ValueIcon iconKey={item.iconKey} className="value-card__icon" />
              </div>

              <div>
                <h3 className="value-card__title">{item.title}</h3>
                <p className="value-card__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
