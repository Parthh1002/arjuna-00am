import { BRAND } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { GlobeIcon, LinkedInIcon } from './Icons';
import { InteractivePlate } from './InteractivePlate';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

interface FounderProps {
  eyebrow?: string;
  heading?: string;
  bioParagraphs?: readonly string[];
  sectionId?: string;
}

export function Founder({
  eyebrow = 'The Person Behind the Vision',
  heading = 'Built with curiosity. Driven by possibility.',
  bioParagraphs,
  sectionId,
}: FounderProps = {}) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.16 });
  const { founder } = BRAND;
  const paragraphs = bioParagraphs ?? [founder.description];

  return (
    <section
      id={sectionId}
      ref={ref}
      className="founder"
      aria-labelledby="founder-heading"
    >
      <div className="container founder__grid">
        <div className={`reveal${isInView ? ' is-visible' : ''}`}>
          <InteractivePlate tilt={3.2} parallax={6}>
            <div
              className="founder-plate"
              aria-hidden="true"
            >
          <div className="founder-plate__top">
            <span>Monograph / 00</span>
            <span>{BRAND.name}</span>
          </div>

          <div className="founder-plate__glyph">
            <svg
              className="founder-plate__svg"
              viewBox="0 0 260 220"
              fill="none"
            >
              {/* Subtle drafting crosshair */}
              <line x1="0" y1="110" x2="260" y2="110" stroke="#E4E4E0" strokeWidth="0.9" />
              <line x1="130" y1="0" x2="130" y2="220" stroke="#E4E4E0" strokeWidth="0.9" />
              <circle cx="130" cy="110" r="82" stroke="#E2E2DE" strokeWidth="0.9" />
              <circle cx="130" cy="110" r="56" stroke="#DCDCD8" strokeWidth="0.8" strokeDasharray="3 5" />

              {/* Geometric typographic P + offset P composition */}
              <text
                x="112"
                y="148"
                textAnchor="middle"
                fill="none"
                stroke="#171717"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                fontFamily="Manrope, sans-serif"
                fontSize="118"
                fontWeight="500"
              >
                P
              </text>
              <text
                x="148"
                y="148"
                textAnchor="middle"
                fill="#171717"
                fontFamily="Manrope, sans-serif"
                fontSize="118"
                fontWeight="500"
              >
                P
              </text>

              {/* Precision cobalt accent marker */}
              <line x1="100" y1="176" x2="160" y2="176" stroke="#315EFB" strokeWidth="1.8" />
              <circle cx="130" cy="28" r="3" fill="#315EFB" />
            </svg>
          </div>

          <div className="founder-plate__bottom">
            <div>
              <div className="founder-plate__name">{founder.name}</div>
              <div className="founder-plate__role">{founder.role}</div>
            </div>
            <span className="founder-plate__bar" />
          </div>
            </div>
          </InteractivePlate>
        </div>

        <div className="founder__content">
          <p
            className={`eyebrow founder__eyebrow reveal${isInView ? ' is-visible' : ''}`}
          >
            {eyebrow}
          </p>

          <h2
            id="founder-heading"
            className={`section-heading founder__heading reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '90ms' }}
          >
            {heading}
          </h2>

          <div
            className={`founder__identity reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '160ms' }}
          >
            <span className="founder__name">{founder.name}</span>
            <span className="founder__role">{founder.role}</span>
          </div>

          <div
            className={`founder__bio-stack reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '220ms' }}
          >
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="founder__bio">
                {paragraph}
              </p>
            ))}
          </div>

          <div
            className={`founder__actions reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '280ms' }}
          >
            <PrimaryButton href={founder.portfolioUrl} external>
              <GlobeIcon className="brand-icon--sm" />
              Personal Portfolio
            </PrimaryButton>
            <SecondaryButton href={founder.linkedinUrl} external>
              <LinkedInIcon className="brand-icon--sm" />
              Connect on LinkedIn
            </SecondaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
