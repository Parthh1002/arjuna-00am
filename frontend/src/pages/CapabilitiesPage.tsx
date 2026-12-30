import type { MouseEvent } from 'react';
import { ContactCTA } from '../components/ContactCTA';
import { FaqAccordion } from '../components/FaqAccordion';
import { FlipCard } from '../components/FlipCard';
import { ArrowUpRight, IndustryIcon } from '../components/Icons';
import { InteractivePlate } from '../components/InteractivePlate';
import { InteractiveTimeline } from '../components/InteractiveTimeline';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';
import { BRAND } from '../data/brand';
import {
  CAPABILITIES_FAQS,
  CAPABILITY_AREAS,
  CAPABILITY_INDUSTRIES,
  CAPABILITY_PHILOSOPHY,
  CAPABILITY_PROCESS,
  ENGAGEMENT_STEPS,
  TECH_CAPABILITY_GROUPS,
  WHY_WORK_WITH_ITEMS,
  type CapabilityArea,
} from '../data/capabilities';
import { useInView } from '../hooks/useInView';

interface CapabilitiesPageProps {
  onNavigate: (href: string) => void;
}

const CAP_HERO_LINES = [
  'Your Vision.',
  'Our Creative &',
  'Technical Expertise.',
] as const;

function CapabilityGlyph({ areaKey }: { areaKey: CapabilityArea['key'] }) {
  switch (areaKey) {
    case 'websites':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="industry-cell__icon" aria-hidden="true">
          <rect x="3" y="5" width="22" height="18" stroke="currentColor" strokeWidth="1.25" />
          <line x1="3" y1="10" x2="25" y2="10" stroke="currentColor" strokeWidth="1.25" />
          <line x1="10" y1="10" x2="10" y2="23" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" />
        </svg>
      );
    case 'webapps':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M10 9L5 14L10 19" stroke="currentColor" strokeWidth="1.25" />
          <path d="M18 9L23 14L18 19" stroke="currentColor" strokeWidth="1.25" />
          <line x1="15.5" y1="6.5" x2="12.5" y2="21.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'mobile':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="industry-cell__icon" aria-hidden="true">
          <rect x="8" y="3" width="12" height="22" stroke="currentColor" strokeWidth="1.25" />
          <line x1="12" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="industry-cell__icon" aria-hidden="true">
          <polygon points="14,3 24,14 14,25 4,14" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="14" cy="14" r="3.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'uiux':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="industry-cell__icon" aria-hidden="true">
          <rect x="4" y="4" width="9" height="20" stroke="currentColor" strokeWidth="1.25" />
          <rect x="15" y="4" width="9" height="9" stroke="currentColor" strokeWidth="1.25" />
          <rect x="15" y="15" width="9" height="9" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'growth':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M4 20L10.5 13.5L15 17.5L23.5 8.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M17.5 8.5H23.5V14.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'branding':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="industry-cell__icon" aria-hidden="true">
          <circle cx="11" cy="14" r="6.5" stroke="currentColor" strokeWidth="1.25" />
          <rect x="14.5" y="7.5" width="9.5" height="13" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
  }
}

export function CapabilitiesPage({ onNavigate }: CapabilitiesPageProps) {
  const areas = useInView<HTMLElement>({ threshold: 0.08 });
  const philosophy = useInView<HTMLElement>({ threshold: 0.12 });
  const tech = useInView<HTMLElement>({ threshold: 0.12 });
  const industries = useInView<HTMLElement>({ threshold: 0.12 });
  const why = useInView<HTMLElement>({ threshold: 0.1 });
  const engagement = useInView<HTMLElement>({ threshold: 0.12 });
  const faq = useInView<HTMLElement>({ threshold: 0.1 });

  const handleInternalLink = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (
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

  return (
    <>
      {/* 1. Hero Section */}
      <section className="web-hero" aria-labelledby="cap-hero-heading">
        <div className="container web-hero__grid">
          <div className="web-hero__content">
            <nav aria-label="Breadcrumb" className="hero__eyebrow">
              <ol className="breadcrumb">
                <li className="breadcrumb__item">
                  <a
                    href="/"
                    className="breadcrumb-link"
                    onClick={(event) => handleInternalLink(event, '/')}
                  >
                    Home
                  </a>
                </li>
                <li className="breadcrumb-sep" aria-hidden="true">/</li>
                <li className="breadcrumb__current" aria-current="page">
                  Capabilities
                </li>
              </ol>
            </nav>

            <h1 id="cap-hero-heading" className="about-hero__title">
              {CAP_HERO_LINES.map((line, idx) => (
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
              Great digital experiences begin with the right thinking. Explore
              our capabilities across design, development and digital solutions,
              and discover how we can help bring your next idea to life.
            </p>

            <div className="web-hero__actions">
              <PrimaryButton
                href="/contact"
                onClick={(event) =>
                  handleInternalLink(
                    event as MouseEvent<HTMLAnchorElement>,
                    '/contact'
                  )
                }
              >
                Discuss Your Project
              </PrimaryButton>
              <SecondaryButton
                href="/services"
                onClick={(event) =>
                  handleInternalLink(
                    event as MouseEvent<HTMLAnchorElement>,
                    '/services'
                  )
                }
              >
                Explore Our Services
              </SecondaryButton>
            </div>
          </div>

          {/* Original abstract intersecting-disciplines SVG */}
          <div className="web-hero__visual" aria-hidden="true">
            <InteractivePlate tilt={3.2} parallax={7}>
              <div className="web-plate">
              <svg viewBox="0 0 420 400" fill="none" className="web-plate__svg">
                <g stroke="#EAEAEA" strokeWidth="0.8">
                  <line x1="105" y1="0" x2="105" y2="400" />
                  <line x1="210" y1="0" x2="210" y2="400" />
                  <line x1="315" y1="0" x2="315" y2="400" />
                  <line x1="0" y1="100" x2="420" y2="100" />
                  <line x1="0" y1="200" x2="420" y2="200" />
                  <line x1="0" y1="300" x2="420" y2="300" />
                </g>

                {/* Intersecting creative / technical / strategic shapes */}
                <circle
                  cx="166"
                  cy="176"
                  r="88"
                  stroke="#171717"
                  strokeWidth="1.25"
                  pathLength={1}
                  className="hero-plate__stroke"
                  style={{ ['--draw-delay' as string]: '280ms' }}
                />
                <rect
                  x="170"
                  y="112"
                  width="162"
                  height="162"
                  stroke="#171717"
                  strokeOpacity="0.34"
                  strokeWidth="1.15"
                  pathLength={1}
                  className="hero-plate__stroke"
                  style={{ ['--draw-delay' as string]: '420ms' }}
                />
                <polygon
                  points="210,80 318,284 102,284"
                  stroke="#315EFB"
                  strokeWidth="1.5"
                  strokeOpacity="0.85"
                  pathLength={1}
                  className="hero-plate__accent-stroke"
                />

                {/* Central calibration crosshair */}
                <line x1="60" y1="200" x2="360" y2="200" stroke="#D4D4D0" strokeWidth="0.9" strokeDasharray="3 5" />
                <line x1="210" y1="54" x2="210" y2="346" stroke="#D4D4D0" strokeWidth="0.9" strokeDasharray="3 5" />

                <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '820ms' }}>
                  <circle cx="210" cy="200" r="16" stroke="#315EFB" strokeOpacity="0.3" strokeWidth="1" className="hero-plate__pulse" />
                  <circle cx="210" cy="200" r="5" fill="#315EFB" />
                  <rect x="167.5" y="109.5" width="5" height="5" fill="#171717" />
                  <rect x="329.5" y="271.5" width="5" height="5" fill="#171717" />

                  <text x="44" y="42" className="hero-plate__label">DESIGN / STRATEGY</text>
                  <text x="376" y="42" textAnchor="end" className="hero-plate__label">ENGINEERING / AI</text>
                  <text x="210" y="368" textAnchor="middle" className="hero-plate__label">
                    CAPABILITY ARCHITECTURE
                  </text>
                </g>
              </svg>
              </div>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">Think. Design. Build. Refine.</p>
            <a
              href="#what-we-can-create"
              className="hero__scroll-cue"
              aria-label="Scroll to capabilities"
            >
              <span>Explore capabilities</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. What We Can Create (7 Capability Areas) */}
      <section
        id="what-we-can-create"
        ref={areas.ref}
        className="seo-services"
        aria-labelledby="create-heading"
      >
        <div className="container">
          <SectionHeading
            id="create-heading"
            eyebrow="What We Can Create"
            heading="Possibilities Start Here."
            lead="Our core creative and technical capabilities—ready to be shaped around real business requirements."
            isInView={areas.isInView}
          />

          <div className="cap-bento">
            {[
              ...CAPABILITY_AREAS.filter((a) => a.key === 'websites' || a.key === 'ai'),
              ...CAPABILITY_AREAS.filter((a) => a.key === 'growth' || a.key === 'branding'),
              ...CAPABILITY_AREAS.filter((a) => a.key === 'webapps' || a.key === 'mobile' || a.key === 'uiux'),
            ].map((area, idx) => {
              const isDark = area.key === 'ai';
              const thumb =
                area.key === 'websites'
                  ? '/visuals/service-web.webp'
                  : area.key === 'ai'
                    ? '/visuals/service-ai.webp'
                    : area.key === 'growth'
                      ? '/visuals/service-seo.webp'
                      : area.key === 'branding'
                        ? '/visuals/service-branding.webp'
                        : null;
              const isMediaRow = thumb !== null;

              return (
                <div
                  key={area.number}
                  className={`cap-bento__item${isMediaRow ? ' cap-bento__item--featured' : ''} reveal${areas.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${60 + idx * 45}ms` }}
                >
                  <SpotlightCard
                    dark={isDark}
                    tilt={2.2}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <a
                      href={area.href}
                      className={`cap-bento__link${isDark ? ' cap-bento__link--dark' : ''}${thumb ? ' cap-bento__link--media' : ''}`}
                      onClick={(event) => handleInternalLink(event, area.href)}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={`${area.title} 3D visual`}
                          width={1200}
                          height={675}
                          loading="lazy"
                          className="cap-bento__thumb"
                        />
                      )}

                      <div className="cap-bento__pad">
                        <div className="contact-tile__top">
                          <div className="cap-tile__id">
                            <span className="service-row__number">{area.number}.</span>
                            <CapabilityGlyph areaKey={area.key} />
                          </div>
                          <span className="contact-tile__arrow" aria-hidden="true">
                            <ArrowUpRight />
                          </span>
                        </div>

                        <div>
                          <h3 className="contact-tile__title">{area.title}</h3>
                          <p className="contact-tile__desc">{area.description}</p>
                        </div>
                      </div>
                    </a>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Our Creative Philosophy */}
      <section
        ref={philosophy.ref}
        className="seo-matters"
        aria-labelledby="cap-philosophy-heading"
      >
        <div className="container seo-matters__grid">
          <div className={`seo-matters__lead-col reveal${philosophy.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Our Creative Philosophy</p>
            <h2
              id="cap-philosophy-heading"
              className="section-heading seo-matters__heading"
            >
              We Believe Every Business Has a Digital Opportunity.
            </h2>
            <p className="section-lead">
              A disciplined way of thinking guides every project before a single
              line of code or layout decision is made.
            </p>
          </div>

          <ol className="seo-matters__list">
            {CAPABILITY_PHILOSOPHY.map((item, idx) => (
              <li
                key={item.number}
                className={`seo-matters__row reveal${philosophy.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${80 + idx * 55}ms` }}
              >
                <span className="service-row__number">{item.number}</span>
                <div>
                  <h3 className="seo-matters__title">{item.title}</h3>
                  <p className="seo-matters__desc">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Approach to Building Digital Solutions */}
      <section
        className="process"
        aria-labelledby="cap-process-heading"
      >
        <div className="container">
          <SectionHeading
            id="cap-process-heading"
            eyebrow="Our Approach"
            heading="A structured process for building digital solutions."
            lead="Interact with each stage to inspect how concepts move into dependable delivery."
          />

          <InteractiveTimeline steps={CAPABILITY_PROCESS} label="Capability approach stages" />
        </div>
      </section>

      {/* 5. Technology & Creative Capabilities */}
      <section
        ref={tech.ref}
        className="cap-tech"
        aria-labelledby="cap-tech-heading"
      >
        <div className="container">
          <SectionHeading
            id="cap-tech-heading"
            eyebrow="Technology & Creative Capabilities"
            heading="Tools and disciplines we can work with."
            lead="Selected according to individual project scope and practicality."
            isInView={tech.isInView}
          />

          <div className="flip-grid flip-grid--4">
            {TECH_CAPABILITY_GROUPS.map((group, idx) => (
              <div
                key={group.number}
                className={`reveal${tech.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${80 + idx * 60}ms` }}
              >
                <FlipCard
                  ariaLabel={`${group.number} ${group.category}`}
                  frontHint="View toolkit"
                  backHint="Return"
                  direction={idx % 2 === 0 ? 'horizontal' : 'vertical'}
                  front={
                    <>
                      <div className="flip-front__top">
                        <span className="app-feature-cell__num tabular">
                          {group.number}
                        </span>
                      </div>
                      <div className="flip-front__spacer" />
                      <div>
                        <h3 className="flip-front__title">{group.category}</h3>
                        <p className="flip-front__desc">
                          {group.items.slice(0, 2).join(' · ')} &amp; more
                        </p>
                      </div>
                    </>
                  }
                  back={
                    <>
                      <div className="flip-back__head">
                        <span className="flip-back__tag">
                          Discipline / {group.number}
                        </span>
                      </div>
                      <h3 className="flip-back__title">{group.category}</h3>
                      <ul className="flip-back__list">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  }
                />
              </div>
            ))}
          </div>

          <p className={`app-tech__note reveal${tech.isInView ? ' is-visible' : ''}`}>
            Technologies above are presented as agency capabilities—not as
            claims of completed client deployments.
          </p>
        </div>
      </section>

      {/* 6. Industries We Can Work With */}
      <section
        ref={industries.ref}
        className="industries about-approach"
        aria-labelledby="cap-industries-heading"
      >
        <div className="container">
          <SectionHeading
            id="cap-industries-heading"
            eyebrow="Industries We Can Work With"
            heading="Sectors we can explore and serve."
            lead="We adapt our research, design and engineering approach to the distinct requirements of each industry."
            isInView={industries.isInView}
          />

          <ul className="industries__grid">
            {CAPABILITY_INDUSTRIES.map((industry, idx) => (
              <li
                key={industry.id}
                className={`industry-cell cap-industry-cell reveal${industries.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${70 + idx * 45}ms` }}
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

      {/* 7. Why Work With ARJUNA 00AM? */}
      <section
        ref={why.ref}
        className="seo-matters"
        aria-labelledby="cap-why-heading"
      >
        <div className="container seo-matters__grid">
          <div className={`seo-matters__lead-col reveal${why.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Why Work With Us</p>
            <h2
              id="cap-why-heading"
              className="section-heading seo-matters__heading"
            >
              Clear collaboration, thoughtful craft.
            </h2>
            <p className="section-lead">
              Built on direct communication, realistic planning and genuine care
              for every detail of the finished work.
            </p>
          </div>

          <ol className="seo-matters__list">
            {WHY_WORK_WITH_ITEMS.map((item, idx) => (
              <li
                key={item.number}
                className={`seo-matters__row reveal${why.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${70 + idx * 45}ms` }}
              >
                <span className="service-row__number">{item.number}</span>
                <div>
                  <h3 className="seo-matters__title">{item.title}</h3>
                  <p className="seo-matters__desc">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Our Engagement Approach */}
      <section
        ref={engagement.ref}
        className="cap-engagement"
        aria-labelledby="cap-engagement-heading"
      >
        <div className="container">
          <SectionHeading
            id="cap-engagement-heading"
            eyebrow="Our Engagement Approach"
            heading="How a new project begins."
            isInView={engagement.isInView}
          />

          <ol className="cap-engagement__grid cap-engagement__grid--connected">
            {ENGAGEMENT_STEPS.map((step, idx) => (
              <li
                key={step.number}
                className={`contact-next__card reveal${engagement.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${80 + idx * 65}ms` }}
              >
                <span className="contact-next__num tabular">
                  Step {step.number}
                </span>
                <h3 className="contact-next__title">{step.title}</h3>
                <p className="contact-next__desc">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section
        ref={faq.ref}
        className="web-faq"
        aria-labelledby="cap-faq-heading"
      >
        <div className="container">
          <SectionHeading
            id="cap-faq-heading"
            eyebrow="Frequently Asked Questions"
            heading="Straightforward answers before we talk."
            isInView={faq.isInView}
          />

          <div
            className={`reveal${faq.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <FaqAccordion items={CAPABILITIES_FAQS} />
          </div>
        </div>
      </section>

      {/* 10. Final Call to Action */}
      <ContactCTA
        selectedService={null}
        onClearService={() => {}}
        eyebrow="Start a Conversation"
        heading="Your Next Big Idea Deserves a Great Beginning."
        lead="Tell us what you're planning. Let's discuss the possibilities and find the right digital direction for your business."
        ctaLabel="Start a Conversation"
        primaryCtaHref={BRAND.whatsappBaseUrl}
        primaryCtaExternal={true}
        secondaryCtaLabel="Contact Us"
        secondaryCtaHref="/contact"
        secondaryCtaExternal={false}
      />
    </>
  );
}
