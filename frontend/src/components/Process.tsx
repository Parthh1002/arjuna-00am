import { PROCESS_STEPS } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { InteractiveTimeline } from './InteractiveTimeline';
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
          lead="Select or hover any stage to explore how projects move forward."
          isInView={isInView}
        />

        <InteractiveTimeline steps={PROCESS_STEPS} label="ARJUNA 00AM project stages" />
      </div>
    </section>
  );
}
