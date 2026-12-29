import { INDUSTRIES } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { IndustryIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

export function Industries() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.12 });

  return (
    <section
      ref={ref}
      className="industries"
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <SectionHeading
          id="industries-heading"
          eyebrow="Industries"
          heading="Different industries. Different challenges. One thoughtful approach."
          isInView={isInView}
        />

        <ul className="industries__grid">
          {INDUSTRIES.map((industry, idx) => (
            <li
              key={industry.id}
              className={`industry-cell reveal${isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: `${80 + idx * 45}ms` }}
            >
              <IndustryIcon
                iconKey={industry.iconKey}
                className="industry-cell__icon"
              />
              <span className="industry-cell__name">{industry.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
