import { SELECTED_PROJECTS } from '../data/projects';
import { useInView } from '../hooks/useInView';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { SectionHeading } from './SectionHeading';

export function SelectedWork() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.14 });
  const hasProjects = SELECTED_PROJECTS.length > 0;

  return (
    <section
      id="work"
      ref={ref}
      className="work"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <SectionHeading
          id="work-heading"
          eyebrow="Selected Work"
          heading="Work worth talking about."
          isInView={isInView}
        />

        {hasProjects ? (
          <div className="work-list">
            {SELECTED_PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className={`work-item reveal${isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${120 + idx * 80}ms` }}
              >
                <div className="work-item__meta">
                  <span>{project.index} — {project.category}</span>
                  <span>{project.year}</span>
                </div>
                <div>
                  <h3 className="work-item__title">{project.title}</h3>
                  <p className="work-item__summary">{project.summary}</p>
                </div>
                {project.href && (
                  <SecondaryButton href={project.href} variant="text" external>
                    View Case Study
                  </SecondaryButton>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div
            className={`work-frame reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '120ms' }}
          >
            <span className="work-frame__corner work-frame__corner--tl" aria-hidden="true" />
            <span className="work-frame__corner work-frame__corner--tr" aria-hidden="true" />
            <span className="work-frame__corner work-frame__corner--bl" aria-hidden="true" />
            <span className="work-frame__corner work-frame__corner--br" aria-hidden="true" />

            <svg
              className="work-frame__bg-svg"
              viewBox="0 0 320 320"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="240" cy="80" r="140" stroke="#EAEAEA" strokeWidth="1" />
              <circle cx="240" cy="80" r="96" stroke="#EAEAEA" strokeWidth="1" strokeDasharray="3 5" />
              <line x1="60" y1="260" x2="320" y2="0" stroke="#EAEAEA" strokeWidth="1" />
            </svg>

            <div className="work-frame__meta">
              <span className="work-frame__status">
                <span className="work-frame__dot" aria-hidden="true" />
                Portfolio Archive — In Progress
              </span>
              <span>Index 00 / Verified Releases Only</span>
            </div>

            <div className="work-frame__body">
              <div className="work-frame__copy-stack">
                <p className="work-frame__message">
                  We&apos;re currently building meaningful digital experiences.
                  Our selected work will be featured here as projects are
                  completed.
                </p>
                <p className="work-frame__note">
                  We publish verified work only—no concept mockups disguised as
                  client launches. If you have a project in mind, we&apos;d be
                  glad to talk through your goals directly.
                </p>
              </div>

              <div className="work-frame__action">
                <PrimaryButton href="#contact">Discuss Your Project</PrimaryButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
