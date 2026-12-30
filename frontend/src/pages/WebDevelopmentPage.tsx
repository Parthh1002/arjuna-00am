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
import {
  INDUSTRIES,
  buildMailtoHref,
  buildWhatsAppHref,
  type ServiceItem,
} from '../data/brand';
import {
  WEB_EXPECTATIONS,
  WEB_FAQS,
  WEB_OFFERINGS,
  WEB_PRINCIPLES,
  WEB_PROCESS_STEPS,
  WEB_TECH_CATEGORIES,
  type WebOffering,
} from '../data/webDevelopment';
import { useInView } from '../hooks/useInView';

interface WebDevelopmentPageProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem) => void;
  onClearService: () => void;
  onNavigate: (href: string) => void;
}

const WEB_HERO_LINES = [
  'Your business',
  'deserves more than',
  'just a website.',
] as const;

function OfferingIcon({ iconKey }: { iconKey: WebOffering['iconKey'] }) {
  switch (iconKey) {
    case 'corporate':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="value-card__icon" aria-hidden="true">
          <rect x="3" y="5" width="22" height="18" stroke="currentColor" strokeWidth="1.25" />
          <line x1="3" y1="10" x2="25" y2="10" stroke="currentColor" strokeWidth="1.25" />
          <line x1="11" y1="10" x2="11" y2="23" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
          <line x1="14" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'portfolio':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="value-card__icon" aria-hidden="true">
          <rect x="3.5" y="4.5" width="9" height="12" stroke="currentColor" strokeWidth="1.25" />
          <rect x="15.5" y="4.5" width="9" height="8" stroke="currentColor" strokeWidth="1.25" />
          <rect x="15.5" y="15.5" width="9" height="8" stroke="currentColor" strokeWidth="1.25" />
          <rect x="3.5" y="19.5" width="9" height="4" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.5" />
        </svg>
      );
    case 'landing':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="value-card__icon" aria-hidden="true">
          <rect x="4" y="4" width="20" height="20" stroke="currentColor" strokeWidth="1.25" />
          <line x1="8" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1.25" />
          <line x1="10" y1="14" x2="18" y2="14" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.5" />
          <rect x="10" y="17.5" width="8" height="3" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'ecommerce':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="value-card__icon" aria-hidden="true">
          <path d="M5 10H23L21.4 23H6.6L5 10Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M9.5 10V8C9.5 5.5 11.5 3.5 14 3.5C16.5 3.5 18.5 5.5 18.5 8V10" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'webapp':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="value-card__icon" aria-hidden="true">
          <path d="M10 9L5 14L10 19" stroke="currentColor" strokeWidth="1.25" />
          <path d="M18 9L23 14L18 19" stroke="currentColor" strokeWidth="1.25" />
          <line x1="15.5" y1="6.5" x2="12.5" y2="21.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'portal':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="value-card__icon" aria-hidden="true">
          <rect x="3.5" y="4.5" width="21" height="19" stroke="currentColor" strokeWidth="1.25" />
          <line x1="9.5" y1="4.5" x2="9.5" y2="23.5" stroke="currentColor" strokeWidth="1.25" />
          <line x1="13" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="1.25" />
          <rect x="13" y="13.5" width="8" height="6" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
        </svg>
      );
  }
}

export function WebDevelopmentPage({
  selectedService,
  onSelectService,
  onClearService,
  onNavigate,
}: WebDevelopmentPageProps) {
  const intro = useInView<HTMLElement>({ threshold: 0.14 });
  const offerings = useInView<HTMLElement>({ threshold: 0.1 });
  const principles = useInView<HTMLElement>({ threshold: 0.1 });
  const tech = useInView<HTMLElement>({ threshold: 0.12 });
  const industries = useInView<HTMLElement>({ threshold: 0.12 });
  const expectations = useInView<HTMLElement>({ threshold: 0.12 });
  const faq = useInView<HTMLElement>({ threshold: 0.12 });

  const handleBreadcrumbClick = (event: MouseEvent<HTMLAnchorElement>) => {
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
    onNavigate('/services');
  };

  const handleStartWebsiteProject = () => {
    onSelectService({
      id: 'web-development',
      number: '01',
      title: 'WEB DEVELOPMENT',
      label: 'Web Development',
      description:
        'Professional websites, e-commerce platforms, landing pages and custom web applications.',
      plannedRoute: '/services/web-development',
    });
  };

  const activeFocusLabel = selectedService?.label ?? 'Web Development';

  return (
    <>
      {/* Section 1: Web Development Hero */}
      <section className="web-hero" aria-labelledby="web-hero-heading">
        <div className="container web-hero__grid">
          <div className="web-hero__content">
            <p className="eyebrow eyebrow--accent hero__eyebrow">
              <a
                href="/services"
                className="breadcrumb-link"
                onClick={handleBreadcrumbClick}
              >
                Our Services
              </a>
              <span className="breadcrumb-sep" aria-hidden="true">/</span>
              <span>Web Development</span>
            </p>

            <h1 id="web-hero-heading" className="about-hero__title">
              {WEB_HERO_LINES.map((line, idx) => (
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
              We design and develop modern digital experiences that help
              businesses establish their online presence, connect with customers
              and turn ideas into functional digital solutions.
            </p>

            <div className="web-hero__actions">
              <PrimaryButton href="#contact" onClick={handleStartWebsiteProject}>
                Start Your Website Project
              </PrimaryButton>
              <SecondaryButton href="#what-we-build" icon="down">
                Explore Our Capabilities
              </SecondaryButton>
            </div>
          </div>

          {/* Realistic 3D web architecture visual */}
          <div className="web-hero__visual">
            <InteractivePlate tilt={3.2} parallax={7}>
              <div className="studio-plate">
                <img
                  src="/visuals/service-web.webp"
                  alt="3D floating frosted-glass modular web architecture layers with cobalt accent"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  decoding="sync"
                  className="studio-plate__img"
                />
                <div className="studio-plate__meta">
                  <span>01 / WEB ARCHITECTURE</span>
                  <span>RESPONSIVE · 360–1920+</span>
                </div>
              </div>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">Design. Structure. Performance. Scalability.</p>
            <a
              href="#web-intro"
              className="hero__scroll-cue"
              aria-label="Scroll to introduction"
            >
              <span>Scroll to explore</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Introduction */}
      <section
        id="web-intro"
        ref={intro.ref}
        className="statement"
        aria-labelledby="web-intro-heading"
      >
        <div className="container statement__grid">
          <div className={`statement__aside reveal${intro.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">A Stronger Digital Presence</p>
            <span className="statement__index" aria-hidden="true">
              01 / OVERVIEW
            </span>
          </div>

          <div className="about-story__body">
            <h2
              id="web-intro-heading"
              className={`section-heading about-story__heading reveal${intro.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '60ms' }}
            >
              Built to represent your business. Designed to work for your goals.
            </h2>

            <div className="about-story__paragraphs">
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '130ms' }}
              >
                Your website is often one of the first places where people
                discover your business. It should communicate clearly, feel
                intuitive and make it easy for visitors to understand what you
                offer.
              </p>
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '200ms' }}
              >
                At ARJUNA 00AM, we focus on building websites that combine
                thoughtful design, functional development and responsive
                experiences.
              </p>
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '270ms' }}
              >
                Whether you need a simple business website or a more advanced
                digital platform, we approach every project according to its
                actual requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: What We Build (6 Capabilities) */}
      <section
        id="what-we-build"
        ref={offerings.ref}
        className="web-offerings"
        aria-labelledby="web-offerings-heading"
      >
        <div className="container">
          <SectionHeading
            id="web-offerings-heading"
            eyebrow="Our Web Development Capabilities"
            heading="Different websites. Different business needs."
            lead="Hover or tap each card to explore scope focus and enquire directly."
            isInView={offerings.isInView}
          />

          <div className="flip-grid flip-grid--3">
            {WEB_OFFERINGS.map((item, idx) => (
              <div
                key={item.number}
                className={`reveal${offerings.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${80 + idx * 60}ms` }}
              >
                <FlipCard
                  ariaLabel={`${item.number} ${item.title}`}
                  frontHint="View details"
                  backHint="Return"
                  front={
                    <>
                      <div className="flip-front__top">
                        <span className="flip-front__num">{item.number}.</span>
                        <OfferingIcon iconKey={item.iconKey} />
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
                        <span className="flip-back__tag">Web Capability / {item.number}</span>
                      </div>
                      <h3 className="flip-back__title">{item.title}</h3>
                      <p className="flip-back__text">{item.description}</p>
                      <a
                        href="#contact"
                        className="flip-back__cta"
                        onClick={() =>
                          onSelectService({
                            id: 'web-development',
                            number: '01',
                            title: 'WEB DEVELOPMENT',
                            label: item.title,
                            description: item.description,
                            plannedRoute: '/services/web-development',
                          })
                        }
                      >
                        <span>Discuss this solution</span>
                        <ArrowUpRight />
                      </a>
                    </>
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: What Makes a Good Website? */}
      <section
        ref={principles.ref}
        className="services web-principles"
        aria-labelledby="web-principles-heading"
      >
        <div className="container">
          <SectionHeading
            id="web-principles-heading"
            eyebrow="Core Standards"
            heading="Good websites are built around more than appearance."
            isInView={principles.isInView}
          />

          <ul className="services__list">
            {WEB_PRINCIPLES.map((item, idx) => (
              <li
                key={item.number}
                className={`web-principle-row reveal${principles.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${100 + idx * 65}ms` }}
              >
                <span className="service-row__number">{item.number}</span>
                <span className="web-principle-row__title">{item.title}</span>
                <span className="web-principle-row__desc">{item.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 5: Our Development Process */}
      <section
        className="process"
        aria-labelledby="web-process-heading"
      >
        <div className="container">
          <SectionHeading
            id="web-process-heading"
            eyebrow="Our Development Process"
            heading="From your first idea to a live website."
            lead="Select any stage to step through our development workflow."
          />

          <InteractiveTimeline steps={WEB_PROCESS_STEPS} label="Web development stages" />
        </div>
      </section>

      {/* Section 6: Technology & Development Approach */}
      <section
        ref={tech.ref}
        className="web-tech"
        aria-labelledby="web-tech-heading"
      >
        <div className="container">
          <SectionHeading
            id="web-tech-heading"
            eyebrow="Technology & Approach"
            heading="Modern technology. Practical execution."
            lead="We choose development technologies according to the requirements, complexity and long-term goals of each project. Not every project uses the same stack."
            isInView={tech.isInView}
          />

          <ul className="web-tech__list">
            {WEB_TECH_CATEGORIES.map((row, idx) => (
              <li
                key={row.number}
                className={`web-tech__row reveal${tech.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${80 + idx * 50}ms` }}
              >
                <span className="service-row__number">{row.number}</span>
                <span className="web-tech__category">{row.category}</span>
                <span className="web-tech__detail">{row.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 7: Who Can Benefit */}
      <section
        ref={industries.ref}
        className="industries about-approach"
        aria-labelledby="web-industries-heading"
      >
        <div className="container">
          <SectionHeading
            id="web-industries-heading"
            eyebrow="Who We Build For"
            heading="Web solutions for businesses at every stage."
            lead="Whether you're launching something new or improving an existing digital presence, we can explore a solution aligned with your requirements."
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

      {/* Section 8: What You Can Expect */}
      <section
        ref={expectations.ref}
        className="web-expectations"
        aria-labelledby="web-expectations-heading"
      >
        <div className="container statement__grid">
          <div className={`statement__aside reveal${expectations.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Working Together</p>
            <span className="statement__index" aria-hidden="true">
              07 / DELIVERABLES
            </span>
          </div>

          <div>
            <h2
              id="web-expectations-heading"
              className={`section-heading web-expectations__heading reveal${expectations.isInView ? ' is-visible' : ''}`}
            >
              A clear process. A thoughtful outcome.
            </h2>

            <ul className="web-expectations__list">
              {WEB_EXPECTATIONS.map((point, idx) => (
                <li
                  key={point}
                  className={`web-expectations__item reveal${expectations.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${90 + idx * 50}ms` }}
                >
                  <span className="web-expectations__num tabular">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 9: FAQ Accordion */}
      <section
        ref={faq.ref}
        className="web-faq"
        aria-labelledby="web-faq-heading"
      >
        <div className="container">
          <SectionHeading
            id="web-faq-heading"
            eyebrow="Frequently Asked Questions"
            heading="Clear answers before we begin."
            isInView={faq.isInView}
          />

          <div
            className={`reveal${faq.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <FaqAccordion items={WEB_FAQS} />
          </div>
        </div>
      </section>

      {/* Section 10: Final Conversion Section */}
      <ContactCTA
        selectedService={selectedService}
        onClearService={onClearService}
        eyebrow="Start Your Website Project"
        heading="Let's build a website that moves your business forward."
        lead="Tell us about your business and what you want your website to achieve. We'll explore the right approach and turn your requirements into a practical digital solution."
        ctaLabel="Start Your Project"
        primaryCtaHref={buildMailtoHref(activeFocusLabel)}
        primaryCtaExternal={false}
        secondaryCtaLabel="Talk on WhatsApp"
        secondaryCtaHref={buildWhatsAppHref(activeFocusLabel)}
        secondaryCtaExternal={true}
      />
    </>
  );
}
