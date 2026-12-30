import { ContactCTA } from '../components/ContactCTA';
import { FlipCard } from '../components/FlipCard';
import { Founder } from '../components/Founder';
import { ArrowUpRight, IndustryIcon, ValueIcon } from '../components/Icons';
import { InteractivePlate } from '../components/InteractivePlate';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';
import {
  ABOUT_FOUNDER_BIO,
  ABOUT_MISSION,
  ABOUT_PHILOSOPHY,
  ABOUT_STORY,
  ABOUT_VISION,
  INDUSTRIES,
  LIVE_SERVICE_ROUTES,
  SERVICES,
  type ServiceItem,
} from '../data/brand';
import { useInView } from '../hooks/useInView';

interface AboutPageProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem) => void;
  onClearService: () => void;
  onNavigate?: (href: string) => void;
}

const ABOUT_HERO_LINES = [
  'Turning ambitious ideas',
  'into meaningful digital',
  'experiences.',
] as const;

export function AboutPage({
  selectedService,
  onSelectService,
  onClearService,
  onNavigate,
}: AboutPageProps) {
  const story = useInView<HTMLElement>({ threshold: 0.14 });
  const vm = useInView<HTMLElement>({ threshold: 0.16 });
  const philosophy = useInView<HTMLElement>({ threshold: 0.12 });
  const divisions = useInView<HTMLElement>({ threshold: 0.1 });
  const approach = useInView<HTMLElement>({ threshold: 0.12 });

  return (
    <>
      {/* Section 1: About Hero */}
      <section className="about-hero" aria-labelledby="about-hero-heading">
        <div className="container about-hero__grid">
          <div className="about-hero__content">
            <p className="eyebrow eyebrow--accent hero__eyebrow">
              Who We Are / About ARJUNA 00AM
            </p>

            <h1 id="about-hero-heading" className="about-hero__title">
              {ABOUT_HERO_LINES.map((line, idx) => (
                <span key={line} className="hero__line">
                  <span
                    className={`hero__line-inner${idx === 2 ? ' hero__accent' : ''}`}
                    style={{ ['--line-delay' as string]: `${160 + idx * 100}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p className="about-hero__subtitle">
              ARJUNA 00AM is an independent digital technology and creative
              solutions brand focused on helping businesses transform ideas into
              practical, impactful and future-ready digital solutions.
            </p>
          </div>

          <div className="about-hero__visual" aria-hidden="true">
            <InteractivePlate tilt={3.4} parallax={7}>
              <svg
                className="about-hero__svg"
                viewBox="0 0 320 320"
                fill="none"
              >
              <line x1="0" y1="160" x2="320" y2="160" stroke="#EAEAEA" strokeWidth="0.9" />
              <line x1="160" y1="0" x2="160" y2="320" stroke="#EAEAEA" strokeWidth="0.9" />
              <circle
                cx="160"
                cy="160"
                r="128"
                stroke="#DCDCD8"
                strokeWidth="0.95"
                pathLength={1}
                className="hero-plate__stroke"
                style={{ ['--draw-delay' as string]: '260ms' }}
              />
              <circle
                cx="160"
                cy="160"
                r="82"
                stroke="#171717"
                strokeOpacity="0.18"
                strokeWidth="0.9"
                strokeDasharray="3 6"
                className="hero-plate__fade"
                style={{ ['--fade-delay' as string]: '560ms' }}
              />
              <path
                d="M160 32A128 128 0 0 1 288 160"
                stroke="#315EFB"
                strokeWidth="1.75"
                pathLength={1}
                className="hero-plate__accent-stroke"
              />
              <line
                x1="69"
                y1="251"
                x2="251"
                y2="69"
                stroke="#171717"
                strokeOpacity="0.24"
                strokeWidth="0.9"
                pathLength={1}
                className="hero-plate__stroke"
                style={{ ['--draw-delay' as string]: '480ms' }}
              />
              <circle cx="160" cy="160" r="4" fill="#315EFB" className="hero-plate__fade" style={{ ['--fade-delay' as string]: '860ms' }} />
              <circle cx="288" cy="160" r="3" fill="#171717" className="hero-plate__fade" style={{ ['--fade-delay' as string]: '900ms' }} />
              <text x="14" y="24" className="hero-plate__label">ABOUT / 00</text>
              <text x="306" y="304" textAnchor="end" className="hero-plate__label">EST. IN</text>
              </svg>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">Technology. Creativity. Execution.</p>
            <a href="#our-story" className="hero__scroll-cue" aria-label="Scroll to our story">
              <span>Scroll to read</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Our Story */}
      <section
        id="our-story"
        ref={story.ref}
        className="statement"
        aria-labelledby="our-story-heading"
      >
        <div className="container statement__grid">
          <div className={`statement__aside statement__aside--sticky reveal${story.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Our Story</p>
            <span className="statement__index" aria-hidden="true">
              01 / ORIGIN
            </span>
          </div>

          <div className="about-story__body">
            <h2
              id="our-story-heading"
              className={`section-heading about-story__heading reveal${story.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '60ms' }}
            >
              Built on curiosity. Driven by possibilities.
            </h2>

            <div className="about-story__paragraphs">
              {ABOUT_STORY.map((paragraph, idx) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={`about-story__text reveal${story.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${130 + idx * 75}ms` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Vision & Mission */}
      <section
        ref={vm.ref}
        className="about-vm"
        aria-label="Our Vision and Mission"
      >
        <div className="container">
          <div className="about-vm__grid about-vm__grid--enhanced">
            <SpotlightCard
              tilt={1.8}
              className={`about-vm__panel about-vm__panel--light reveal${vm.isInView ? ' is-visible' : ''}`}
            >
              <div className="about-vm__header">
                <p className="eyebrow">Our Vision</p>
                <svg className="about-vm__glyph" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <path d="M4 24C8 15 13 11 18 11C23 11 28 15 32 24" stroke="currentColor" strokeWidth="1.25" />
                  <circle cx="18" cy="18" r="3" stroke="#315EFB" strokeWidth="1.25" />
                  <line x1="2" y1="24" x2="34" y2="24" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.4" />
                </svg>
              </div>
              <p className="about-vm__statement">{ABOUT_VISION}</p>
            </SpotlightCard>

            <SpotlightCard
              dark
              tilt={1.8}
              className={`about-vm__panel about-vm__panel--dark reveal${vm.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '120ms' }}
            >
              <div className="about-vm__header">
                <p className="eyebrow eyebrow--dark">Our Mission</p>
                <svg className="about-vm__glyph" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="1.25" />
                  <line x1="18" y1="6" x2="18" y2="30" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.35" />
                  <line x1="6" y1="18" x2="30" y2="18" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.35" />
                  <circle cx="18" cy="18" r="3" fill="#315EFB" />
                </svg>
              </div>
              <p className="about-vm__statement">{ABOUT_MISSION}</p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Section 4: What We Believe In */}
      <section
        ref={philosophy.ref}
        className="values"
        aria-labelledby="philosophy-heading"
      >
        <div className="container">
          <SectionHeading
            id="philosophy-heading"
            eyebrow="Our Philosophy"
            heading="Good technology should do more than work. It should move you forward."
            isInView={philosophy.isInView}
          />

          <div className="flip-grid flip-grid--2">
            {ABOUT_PHILOSOPHY.map((item, idx) => (
              <div
                key={item.number}
                className={`reveal${philosophy.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${100 + idx * 75}ms` }}
              >
                <FlipCard
                  ariaLabel={`${item.number} ${item.title}`}
                  frontHint="Read belief"
                  backHint="Return"
                  front={
                    <>
                      <div className="flip-front__top">
                        <span className="flip-front__num">{item.number}.</span>
                        <ValueIcon iconKey={item.iconKey} className="value-card__icon" />
                      </div>

                      <div className="flip-front__spacer" />

                      <div>
                        <h3 className="flip-front__title">{item.title}</h3>
                      </div>
                    </>
                  }
                  back={
                    <>
                      <div className="flip-back__head">
                        <span className="flip-back__tag">Philosophy / {item.number}</span>
                      </div>
                      <h3 className="flip-back__title">{item.title}</h3>
                      <p className="flip-back__text">{item.description}</p>
                    </>
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: What We Do */}
      <section
        ref={divisions.ref}
        className="services"
        aria-labelledby="about-services-heading"
      >
        <div className="container">
          <SectionHeading
            id="about-services-heading"
            eyebrow="What We Do"
            heading="From digital foundations to intelligent solutions."
            lead="Five focused divisions working together to plan, design, build and maintain dependable digital systems."
            isInView={divisions.isInView}
          />

          <ul className="services__list">
            {SERVICES.map((service, idx) => {
              const isLiveRoute = LIVE_SERVICE_ROUTES.has(service.plannedRoute);
              return (
                <li
                  key={service.id}
                  className={`reveal${divisions.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${120 + idx * 65}ms` }}
                >
                  <a
                    href={isLiveRoute ? service.plannedRoute : '#contact'}
                    className="service-row"
                    data-planned-route={service.plannedRoute}
                    aria-label={
                      isLiveRoute
                        ? `Explore ${service.label}`
                        : `Discuss ${service.label}`
                    }
                    onClick={(event) => {
                      if (isLiveRoute && onNavigate && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                        event.preventDefault();
                        onNavigate(service.plannedRoute);
                        return;
                      }
                      onSelectService(service);
                    }}
                  >
                    <span className="service-row__number">{service.number}</span>
                    <span className="service-row__title">{service.label}</span>
                    <span className="service-row__desc">{service.description}</span>
                    <span className="service-row__arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Section 6: Our Approach & Industries */}
      <section
        ref={approach.ref}
        className="industries about-approach"
        aria-labelledby="approach-heading"
      >
        <div className="container">
          <SectionHeading
            id="approach-heading"
            eyebrow="Our Approach"
            heading="Different challenges. One thoughtful approach."
            lead="ARJUNA 00AM works with businesses across different industries, adapting every strategy, interface and technical decision to fit actual operational needs."
            isInView={approach.isInView}
          />

          <ul className="industries__grid">
            {INDUSTRIES.map((industry, idx) => (
              <li
                key={industry.id}
                className={`industry-cell reveal${approach.isInView ? ' is-visible' : ''}`}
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

      {/* Section 7: Meet the Founder */}
      <Founder
        sectionId="founder"
        eyebrow="The Person Behind the Brand"
        heading="Meet the founder."
        bioParagraphs={ABOUT_FOUNDER_BIO}
      />

      {/* Section 8: Final Call to Action */}
      <ContactCTA
        selectedService={selectedService}
        onClearService={onClearService}
        eyebrow="Start a Conversation"
        heading="Have an idea worth building?"
        lead="Let's turn your next idea into something meaningful. Tell us what you're planning, and let's explore how we can bring it to life."
        ctaLabel="Start a Project"
      />
    </>
  );
}
