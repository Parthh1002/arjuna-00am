import { ABOUT_PHILOSOPHY, VALUES } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { FlipCard } from './FlipCard';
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
          lead="Hover or tap any principle card to see how it shapes every engagement."
          isInView={isInView}
        />

        <div className="flip-grid flip-grid--4">
          {VALUES.map((item, idx) => {
            const detail = ABOUT_PHILOSOPHY[idx];
            return (
              <div
                key={item.number}
                className={`reveal${isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${100 + idx * 75}ms` }}
              >
                <FlipCard
                  ariaLabel={`${item.number} ${item.title}`}
                  frontHint="View principle"
                  backHint="Return"
                  direction={idx % 2 === 0 ? 'horizontal' : 'vertical'}
                  front={
                    <>
                      <div className="flip-front__top">
                        <span className="flip-front__num">{item.number}</span>
                        <ValueIcon iconKey={item.iconKey} className="value-card__icon" />
                      </div>

                      <div className="flip-front__spacer" />

                      <div>
                        <h3 className="flip-front__title">{item.title}</h3>
                        <p className="flip-front__desc">{item.description}</p>
                      </div>
                    </>
                  }
                  back={
                    <>
                      <div className="flip-back__head">
                        <span className="flip-back__tag">Principle / {item.number}</span>
                      </div>

                      <h3 className="flip-back__title">
                        {detail?.title ?? item.title}
                      </h3>
                      <p className="flip-back__text">
                        {detail?.description ?? item.description}
                      </p>
                    </>
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
