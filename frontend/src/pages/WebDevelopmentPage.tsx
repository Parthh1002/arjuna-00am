import type { MouseEvent } from 'react';
import { ContactCTA } from '../components/ContactCTA';
import { FaqAccordion } from '../components/FaqAccordion';
import { IndustryIcon } from '../components/Icons';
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
  const process = useInView<HTMLElement>({ threshold: 0.12 });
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

          {/* Original abstract responsive web architecture SVG */}
          <div className="web-hero__visual" aria-hidden="true">
            <div className="web-plate">
              <svg viewBox="0 0 420 380" fill="none" className="web-plate__svg">
                {/* Architectural grid backing */}
                <g stroke="#EAEAEA" strokeWidth="0.8">
                  <line x1="105" y1="0" x2="105" y2="380" />
                  <line x1="210" y1="0" x2="210" y2="380" />
                  <line x1="315" y1="0" x2="315" y2="380" />
                  <line x1="0" y1="95" x2="420" y2="95" />
                  <line x1="0" y1="190" x2="420" y2="190" />
                  <line x1="0" y1="285" x2="420" y2="285" />
                </g>

                {/* Desktop frame */}
                <rect
                  x="34"
                  y="56"
                  width="278"
                  height="194"
                  stroke="#171717"
                  strokeWidth="1.35"
                  fill="#FFFFFF"
                  pathLength={1}
                  className="hero-plate__stroke"
                  style={{ ['--draw-delay' as string]: '280ms' }}
                />
                <line x1="34" y1="84" x2="312" y2="84" stroke="#D4D4D0" strokeWidth="0.95" />
                <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '620ms' }}>
                  <circle cx="50" cy="70" r="2.8" fill="#171717" />
                  <circle cx="62" cy="70" r="2.8" stroke="#171717" strokeOpacity="0.35" strokeWidth="0.9" />
                  <circle cx="74" cy="70" r="2.8" stroke="#171717" strokeOpacity="0.35" strokeWidth="0.9" />
                  <line x1="226" y1="70" x2="294" y2="70" stroke="#315EFB" strokeWidth="1.5" />

                  <rect x="52" y="106" width="128" height="10" stroke="#171717" strokeWidth="1" />
                  <rect x="52" y="124" width="96" height="8" stroke="#171717" strokeOpacity="0.4" strokeWidth="0.9" />
                  <line x1="52" y1="152" x2="176" y2="152" stroke="#D4D4D0" strokeWidth="1" />
                  <line x1="52" y1="164" x2="154" y2="164" stroke="#D4D4D0" strokeWidth="1" />
                  <rect x="52" y="186" width="52" height="16" stroke="#315EFB" strokeWidth="1.25" />

                  <rect x="200" y="106" width="94" height="96" stroke="#D4D4D0" strokeWidth="1" strokeDasharray="3 4" />
                  <circle cx="247" cy="154" r="28" stroke="#171717" strokeOpacity="0.3" strokeWidth="1" />
                  <circle cx="247" cy="154" r="3.5" fill="#315EFB" />
                </g>

                {/* Overlapping Tablet / Mobile responsive frames */}
                <rect
                  x="270"
                  y="148"
                  width="116"
                  height="168"
                  stroke="#171717"
                  strokeWidth="1.3"
                  fill="#FFFFFF"
                  pathLength={1}
                  className="hero-plate__stroke"
                  style={{ ['--draw-delay' as string]: '480ms' }}
                />
                <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '760ms' }}>
                  <line x1="308" y1="162" x2="348" y2="162" stroke="#171717" strokeOpacity="0.35" strokeWidth="1" />
                  <rect x="286" y="180" width="84" height="36" stroke="#D4D4D0" strokeWidth="1" />
                  <line x1="286" y1="232" x2="370" y2="232" stroke="#171717" strokeWidth="1" />
                  <line x1="286" y1="244" x2="348" y2="244" stroke="#D4D4D0" strokeWidth="1" />
                  <rect x="286" y="264" width="42" height="14" stroke="#315EFB" strokeWidth="1.25" />
                  <circle cx="328" cy="298" r="3" fill="#315EFB" />
                </g>

                {/* Interconnecting responsive axis */}
                <path
                  d="M84 250V298H270"
                  stroke="#315EFB"
                  strokeWidth="1.4"
                  pathLength={1}
                  className="hero-plate__accent-stroke"
                />
                <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '880ms' }}>
                  <circle cx="84" cy="250" r="3.5" fill="#315EFB" />
                  <circle cx="270" cy="298" r="3.5" fill="#315EFB" />
                  <text x="34" y="38" className="hero-plate__label">DESKTOP / 1440</text>
                  <text x="386" y="340" textAnchor="end" className="hero-plate__label">RESPONSIVE / 360+</text>
                  <text x="34" y="340" className="hero-plate__label">WEB ARCHITECTURE</text>
                </g>
              </svg>
            </div>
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
            isInView={offerings.isInView}
          />

          <div className="values__grid">
            {WEB_OFFERINGS.map((item, idx) => (
              <article
                key={item.number}
                className={`value-card web-offering-card reveal${offerings.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${80 + idx * 60}ms` }}
              >
                <div className="value-card__top">
                  <span className="value-card__num">{item.number}.</span>
                  <OfferingIcon iconKey={item.iconKey} />
                </div>

                <div>
                  <h3 className="value-card__title">{item.title}</h3>
                  <p className="value-card__desc about-philosophy__desc">
                    {item.description}
                  </p>
                </div>
              </article>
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
        ref={process.ref}
        className="process"
        aria-labelledby="web-process-heading"
      >
        <div className="container">
          <SectionHeading
            id="web-process-heading"
            eyebrow="Our Development Process"
            heading="From your first idea to a live website."
            isInView={process.isInView}
          />

          <ol className={`process__timeline${process.isInView ? ' is-visible' : ''}`}>
            <span className="process__rail" aria-hidden="true">
              <span className="process__rail-fill" />
            </span>

            {WEB_PROCESS_STEPS.map((step, idx) => (
              <li
                key={step.number}
                className={`process-step reveal${process.isInView ? ' is-visible' : ''}`}
                style={{
                  ['--reveal-delay' as string]: `${120 + idx * 90}ms`,
                  ['--step-delay' as string]: `${120 + idx * 90}ms`,
                }}
              >
                <div className="process-step__node-row" aria-hidden="true">
                  <span className="process-step__node" />
                </div>

                <div>
                  <span className="process-step__num">{step.number}</span>
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__note">{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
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
