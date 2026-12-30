import type { MouseEvent } from 'react';
import { ContactCTA } from '../components/ContactCTA';
import { FlipCard } from '../components/FlipCard';
import { ArrowUpRight, IndustryIcon, ValueIcon } from '../components/Icons';
import { InteractivePlate } from '../components/InteractivePlate';
import { InteractiveTimeline } from '../components/InteractiveTimeline';
import { PrimaryButton } from '../components/PrimaryButton';
import { SectionHeading } from '../components/SectionHeading';
import { ServicePlate } from '../components/ServicePlates';
import { SpotlightCard } from '../components/SpotlightCard';
import {
  BRAND,
  INDUSTRIES,
  LIVE_SERVICE_ROUTES,
  SERVICES,
  SERVICES_PROCESS_STEPS,
  SERVICES_WHY_ITEMS,
  SERVICE_DIVISIONS,
  type ServiceDivisionDetail,
  type ServiceItem,
} from '../data/brand';
import { useInView } from '../hooks/useInView';

interface ServicesPageProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem) => void;
  onClearService: () => void;
  onNavigate?: (href: string) => void;
}

const SERVICES_HERO_LINES = [
  'Digital solutions',
  'built around your',
  'ambitions.',
] as const;

interface DivisionChapterProps {
  division: ServiceDivisionDetail;
  isReversed: boolean;
  onExplore: () => void;
  onNavigate?: (href: string) => void;
}

function DivisionChapter({
  division,
  isReversed,
  onExplore,
  onNavigate,
}: DivisionChapterProps) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.12 });
  const isLiveRoute = LIVE_SERVICE_ROUTES.has(division.plannedRoute);

  return (
    <section
      id={division.id}
      ref={ref}
      className={`division-section division-section--${division.tone}`}
      aria-labelledby={`${division.id}-heading`}
    >
      <div
        className={`container division__grid${isReversed ? ' division__grid--reversed' : ''}`}
      >
        <div className="division__content">
          <div className={`division__eyebrow-row reveal${isInView ? ' is-visible' : ''}`}>
            <span className="division__number tabular">{division.number}</span>
            <span className="division__kicker">Service Division</span>
          </div>

          <h2
            id={`${division.id}-heading`}
            className={`division__title reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '60ms' }}
          >
            {division.title}
          </h2>

          <p
            className={`division__short reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            {division.shortDescription}
          </p>

          <p
            className={`division__desc reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '150ms' }}
          >
            {division.detailedDescription}
          </p>

          <div
            className={`division__offerings-wrap reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '200ms' }}
          >
            <span className="division__offerings-label">Key Capabilities</span>
            <ul className="offering-chips">
              {division.offerings.map((offering) => (
                <li key={offering} className="offering-chip">
                  {offering}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`division__action reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '250ms' }}
          >
            <a
              href={isLiveRoute ? division.plannedRoute : '#contact'}
              className="btn btn--primary"
              data-planned-route={division.plannedRoute}
              onClick={(event) => {
                if (
                  isLiveRoute &&
                  onNavigate &&
                  event.button === 0 &&
                  !event.metaKey &&
                  !event.ctrlKey &&
                  !event.shiftKey &&
                  !event.altKey
                ) {
                  event.preventDefault();
                  onNavigate(division.plannedRoute);
                  return;
                }
                onExplore();
              }}
            >
              {division.ctaLabel}
              <svg className="icon-ne" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              </svg>
            </a>
          </div>
        </div>

        <div
          className={`division__visual reveal${isInView ? ' is-visible' : ''}`}
          style={{ ['--reveal-delay' as string]: '140ms' }}
        >
          <InteractivePlate tilt={2.6} parallax={6}>
            <ServicePlate plateKey={division.plateKey} indexNumber={division.number} />
          </InteractivePlate>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage({
  selectedService,
  onSelectService,
  onClearService,
  onNavigate,
}: ServicesPageProps) {
  const intro = useInView<HTMLElement>({ threshold: 0.14 });
  const specialist = useInView<HTMLElement>({ threshold: 0.12 });
  const why = useInView<HTMLElement>({ threshold: 0.12 });
  const industries = useInView<HTMLElement>({ threshold: 0.12 });

  const handleSpecialistNav = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (
      !onNavigate ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(href);
  };

  const handleExploreDivision = (divisionId: string) => {
    const matched = SERVICES.find((s) => s.id === divisionId);
    if (matched) {
      onSelectService(matched);
    }
  };

  return (
    <>
      {/* Section 1: Services Hero */}
      <section className="services-hero" aria-labelledby="services-hero-heading">
        <div className="container services-hero__grid">
          <div className="services-hero__content">
            <p className="eyebrow eyebrow--accent hero__eyebrow">
              What We Do / Our Services
            </p>

            <h1 id="services-hero-heading" className="about-hero__title">
              {SERVICES_HERO_LINES.map((line, idx) => (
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
              From building your digital presence to developing intelligent
              systems, we bring technology, creativity and execution together to
              help businesses move forward.
            </p>

            <div className="services-hero__actions">
              <PrimaryButton href="#contact">
                Let&apos;s Discuss Your Project
              </PrimaryButton>
            </div>
          </div>

          <div className="services-hero__visual" aria-hidden="true">
            <InteractivePlate tilt={3.2} parallax={7}>
              <svg className="services-hero__svg" viewBox="0 0 360 360" fill="none">
              {/* Five precision horizontal tracks symbolising 5 service divisions */}
              <line x1="28" y1="68" x2="332" y2="68" stroke="#EAEAEA" strokeWidth="1" />
              <line x1="28" y1="124" x2="332" y2="124" stroke="#EAEAEA" strokeWidth="1" />
              <line x1="28" y1="180" x2="332" y2="180" stroke="#EAEAEA" strokeWidth="1" />
              <line x1="28" y1="236" x2="332" y2="236" stroke="#EAEAEA" strokeWidth="1" />
              <line x1="28" y1="292" x2="332" y2="292" stroke="#EAEAEA" strokeWidth="1" />

              {/* Vertical calibration axis */}
              <line
                x1="180"
                y1="30"
                x2="180"
                y2="330"
                stroke="#DCDCD8"
                strokeWidth="0.9"
                strokeDasharray="3 5"
              />

              {/* Animated drawn precision vector linking all 5 disciplines */}
              <path
                d="M72 68H180V124H256V180H128V236H220V292H292"
                stroke="#171717"
                strokeWidth="1.45"
                pathLength={1}
                className="hero-plate__stroke"
                style={{ ['--draw-delay' as string]: '300ms' }}
              />
              <path
                d="M180 124H256V180"
                stroke="#315EFB"
                strokeWidth="2"
                pathLength={1}
                className="hero-plate__accent-stroke"
              />

              <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '860ms' }}>
                <circle cx="72" cy="68" r="4" fill="#171717" />
                <circle cx="256" cy="124" r="4.5" fill="#315EFB" />
                <circle cx="128" cy="180" r="4" fill="#FFFFFF" stroke="#171717" strokeWidth="1.4" />
                <circle cx="220" cy="236" r="4" fill="#FFFFFF" stroke="#171717" strokeWidth="1.4" />
                <circle cx="292" cy="292" r="4" fill="#315EFB" />
                <text x="28" y="58" className="hero-plate__label">01 WEB</text>
                <text x="28" y="114" className="hero-plate__label">02 APP</text>
                <text x="28" y="170" className="hero-plate__label">03 AI</text>
                <text x="28" y="226" className="hero-plate__label">04 SOCIAL</text>
                <text x="28" y="282" className="hero-plate__label">05 SUPPORT</text>
              </g>
              </svg>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">
              One vision. Multiple possibilities. Meaningful solutions.
            </p>
            <a
              href="#our-expertise"
              className="hero__scroll-cue"
              aria-label="Scroll to our services"
            >
              <span>Explore divisions</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Services Introduction & Quick Jump Index */}
      <section
        id="our-expertise"
        ref={intro.ref}
        className="services-intro"
        aria-labelledby="expertise-heading"
      >
        <div className="container">
          <SectionHeading
            id="expertise-heading"
            eyebrow="Our Expertise"
            heading="Everything you need to move forward digitally."
            lead="Every business has different challenges. Our services are designed to address those challenges through practical digital solutions, modern technology and thoughtful execution."
            isInView={intro.isInView}
          />

          <nav
            aria-label="Jump to service division"
            className={`services-index reveal${intro.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '160ms' }}
          >
            {SERVICE_DIVISIONS.map((division) => (
              <a
                key={division.id}
                href={`#${division.id}`}
                className="services-index__item"
              >
                <span className="services-index__num tabular">{division.number}</span>
                <span className="services-index__label">{division.shortNavLabel}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Section 3: Five Main Service Divisions */}
      {SERVICE_DIVISIONS.map((division, idx) => (
        <DivisionChapter
          key={division.id}
          division={division}
          isReversed={idx % 2 === 1}
          onExplore={() => handleExploreDivision(division.id)}
          onNavigate={onNavigate}
        />
      ))}

      {/* Specialist Standalone Divisions: SEO & Branding */}
      <section
        ref={specialist.ref}
        className="specialist-section"
        aria-labelledby="specialist-services-heading"
      >
        <div className="container">
          <SectionHeading
            id="specialist-services-heading"
            eyebrow="Specialist Disciplines"
            heading="Visibility and identity, crafted with the same rigour."
            lead="Dedicated SEO and Graphic Design & Branding capabilities that pair directly with your website, application or digital presence."
            isInView={specialist.isInView}
          />

          <div className="specialist-bento">
            <SpotlightCard
              tilt={2.2}
              className={`reveal${specialist.isInView ? ' is-visible' : ''}`}
            >
              <a
                href="/services/seo"
                className="specialist-card specialist-card--media"
                onClick={(event) => handleSpecialistNav(event, '/services/seo')}
              >
                <div className="specialist-card__media">
                  <img
                    src="/visuals/service-seo.webp"
                    alt="3D ascending glass and obsidian prism steps with optical lens"
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="specialist-card__img"
                  />
                </div>
                <div className="specialist-card__pad">
                  <div className="specialist-card__top">
                    <span className="specialist-card__tag">Search Visibility / SEO</span>
                    <ArrowUpRight className="specialist-card__arrow" />
                  </div>

                  <div>
                    <h3 className="specialist-card__title">SEO Services</h3>
                    <p className="specialist-card__desc">
                      Technical, on-page, local SEO &amp; transparent reporting.
                    </p>
                  </div>

                  <span className="specialist-card__cta">
                    Explore SEO Services
                    <ArrowUpRight />
                  </span>
                </div>
              </a>
            </SpotlightCard>

            <SpotlightCard
              dark
              tilt={2.2}
              className={`reveal${specialist.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '120ms' }}
            >
              <a
                href="/services/graphic-design-branding"
                className="specialist-card specialist-card--media"
                onClick={(event) =>
                  handleSpecialistNav(event, '/services/graphic-design-branding')
                }
              >
                <div className="specialist-card__media">
                  <img
                    src="/visuals/service-branding.webp"
                    alt="3D geometric design sculpture with frosted glass swatch plates"
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="specialist-card__img"
                  />
                </div>
                <div className="specialist-card__pad">
                  <div className="specialist-card__top">
                    <span className="specialist-card__tag">Visual Identity / Design</span>
                    <ArrowUpRight className="specialist-card__arrow" />
                  </div>

                  <div>
                    <h3 className="specialist-card__title">
                      Graphic Design &amp; Branding
                    </h3>
                    <p className="specialist-card__desc">
                      Logos, identity systems, social visuals &amp; packaging.
                    </p>
                  </div>

                  <span className="specialist-card__cta">
                    Explore Branding Services
                    <ArrowUpRight />
                  </span>
                </div>
              </a>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Section 4: Why Our Services */}
      <section
        ref={why.ref}
        className="values services-why"
        aria-labelledby="services-why-heading"
      >
        <div className="container">
          <SectionHeading
            id="services-why-heading"
            eyebrow="Why ARJUNA 00AM"
            heading="More than just getting things built."
            lead="We focus on understanding your requirements and delivering solutions that serve a meaningful purpose."
            isInView={why.isInView}
          />

          <div className="flip-grid flip-grid--4">
            {SERVICES_WHY_ITEMS.map((item, idx) => (
              <div
                key={item.number}
                className={`reveal${why.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${100 + idx * 75}ms` }}
              >
                <FlipCard
                  ariaLabel={`${item.number} ${item.title}`}
                  frontHint="View approach"
                  backHint="Return"
                  front={
                    <>
                      <div className="flip-front__top">
                        <span className="flip-front__num">{item.number}.</span>
                        <ValueIcon iconKey={item.iconKey} className="value-card__icon" />
                      </div>
                      <div className="flip-front__spacer" />
                      <h3 className="flip-front__title">{item.title}</h3>
                    </>
                  }
                  back={
                    <>
                      <div className="flip-back__head">
                        <span className="flip-back__tag">Approach / {item.number}</span>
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

      {/* Section 5: How We Work */}
      <section
        className="process"
        aria-labelledby="services-process-heading"
      >
        <div className="container">
          <SectionHeading
            id="services-process-heading"
            eyebrow="How We Work"
            heading="From the first conversation to the final launch."
            lead="Select any stage to inspect its focus and flow."
          />

          <InteractiveTimeline steps={SERVICES_PROCESS_STEPS} label="Service delivery stages" />

          <div className="services-process__action">
            <a
              href="#contact"
              className="btn btn--text"
              data-planned-route="/process"
            >
              Start with Discovery
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      {/* Section 6: Industries We Serve */}
      <section
        ref={industries.ref}
        className="industries"
        aria-labelledby="services-industries-heading"
      >
        <div className="container">
          <SectionHeading
            id="services-industries-heading"
            eyebrow="Industries We Serve"
            heading="Solutions for different industries. Built around different needs."
            lead="We adapt our design, engineering and automation approach to support organisations across a wide range of sectors."
            isInView={industries.isInView}
          />

          <ul className="industries__grid">
            {INDUSTRIES.map((industry, idx) => (
              <li
                key={industry.id}
                className={`industry-cell reveal${industries.isInView ? ' is-visible' : ''}`}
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

      {/* Section 7: Final Call to Action */}
      <ContactCTA
        selectedService={selectedService}
        onClearService={onClearService}
        eyebrow="Need Direction?"
        heading="Not sure which solution you need?"
        lead="Tell us about your business, your challenges and what you want to achieve. We'll help you explore the right digital direction."
        ctaLabel="Discuss Your Project"
        secondaryCtaLabel="Contact Us"
        secondaryCtaHref={BRAND.emailHref}
      />
    </>
  );
}
