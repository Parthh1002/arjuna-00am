import type { MouseEvent } from 'react';
import { ContactCTA } from '../components/ContactCTA';
import { FaqAccordion } from '../components/FaqAccordion';
import { FlipCard } from '../components/FlipCard';
import { ArrowUpRight, ValueIcon } from '../components/Icons';
import { InteractivePlate } from '../components/InteractivePlate';
import { InteractiveTimeline } from '../components/InteractiveTimeline';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';
import {
  APP_AUDIENCES,
  APP_EXPECTATIONS,
  APP_FAQS,
  APP_FEATURES,
  APP_OFFERINGS,
  APP_PROCESS_STEPS,
  APP_TECH_CATEGORIES,
  APP_WHY_ITEMS,
} from '../data/applicationDevelopment';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  type ServiceItem,
} from '../data/brand';
import { useInView } from '../hooks/useInView';

interface ApplicationDevelopmentPageProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem) => void;
  onClearService: () => void;
  onNavigate: (href: string) => void;
}

const APP_HERO_LINES = [
  'Applications that',
  'turn ideas into',
  'experiences.',
] as const;

const APP_SERVICE_ITEM: ServiceItem = {
  id: 'application-development',
  number: '02',
  title: 'APPLICATION DEVELOPMENT',
  label: 'Application Development',
  description:
    'Mobile applications, custom software and app publishing assistance.',
  plannedRoute: '/services/application-development',
};

export function ApplicationDevelopmentPage({
  selectedService,
  onSelectService,
  onClearService,
  onNavigate,
}: ApplicationDevelopmentPageProps) {
  const intro = useInView<HTMLElement>({ threshold: 0.14 });
  const offerings = useInView<HTMLElement>({ threshold: 0.08 });
  const features = useInView<HTMLElement>({ threshold: 0.1 });
  const tech = useInView<HTMLElement>({ threshold: 0.12 });
  const audiences = useInView<HTMLElement>({ threshold: 0.12 });
  const why = useInView<HTMLElement>({ threshold: 0.12 });
  const expectations = useInView<HTMLElement>({ threshold: 0.12 });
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

  const activeFocusLabel = selectedService?.label ?? 'Application Development';

  return (
    <>
      {/* Section 1: Application Development Hero */}
      <section className="web-hero" aria-labelledby="app-hero-heading">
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
                <li className="breadcrumb__item">
                  <a
                    href="/services"
                    className="breadcrumb-link"
                    onClick={(event) => handleInternalLink(event, '/services')}
                  >
                    Services
                  </a>
                </li>
                <li className="breadcrumb-sep" aria-hidden="true">/</li>
                <li className="breadcrumb__current" aria-current="page">
                  Application Development
                </li>
              </ol>
            </nav>

            <h1 id="app-hero-heading" className="about-hero__title">
              {APP_HERO_LINES.map((line, idx) => (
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
              From mobile applications to custom business software, we develop
              practical digital solutions that help businesses connect with
              users, simplify operations and bring ideas to life.
            </p>

            <div className="web-hero__actions">
              <PrimaryButton
                href="#contact"
                onClick={() => onSelectService(APP_SERVICE_ITEM)}
              >
                Build Your Application
              </PrimaryButton>
              <SecondaryButton href="#what-we-develop" icon="down">
                Explore Our Capabilities
              </SecondaryButton>
            </div>
          </div>

          {/* Original abstract Application Ecosystem SVG composition */}
          <div className="web-hero__visual" aria-hidden="true">
            <InteractivePlate tilt={3.2} parallax={7}>
              <div className="web-plate">
              <svg viewBox="0 0 420 400" fill="none" className="web-plate__svg">
                {/* Drafting grid */}
                <g stroke="#EAEAEA" strokeWidth="0.8">
                  <line x1="105" y1="0" x2="105" y2="400" />
                  <line x1="210" y1="0" x2="210" y2="400" />
                  <line x1="315" y1="0" x2="315" y2="400" />
                  <line x1="0" y1="100" x2="420" y2="100" />
                  <line x1="0" y1="200" x2="420" y2="200" />
                  <line x1="0" y1="300" x2="420" y2="300" />
                </g>

                {/* Primary mobile device frame */}
                <rect
                  x="56"
                  y="60"
                  width="156"
                  height="280"
                  stroke="#171717"
                  strokeWidth="1.35"
                  fill="#FFFFFF"
                  pathLength={1}
                  className="hero-plate__stroke"
                  style={{ ['--draw-delay' as string]: '260ms' }}
                />
                <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '620ms' }}>
                  <line x1="112" y1="78" x2="156" y2="78" stroke="#171717" strokeOpacity="0.35" strokeWidth="1.2" />
                  <rect x="76" y="102" width="116" height="58" stroke="#D4D4D0" strokeWidth="1" />
                  <circle cx="98" cy="131" r="11" stroke="#315EFB" strokeWidth="1.25" />
                  <line x1="118" y1="125" x2="176" y2="125" stroke="#171717" strokeWidth="1" />
                  <line x1="118" y1="137" x2="156" y2="137" stroke="#D4D4D0" strokeWidth="1" />

                  <rect x="76" y="176" width="52" height="70" stroke="#D4D4D0" strokeWidth="1" />
                  <rect x="140" y="176" width="52" height="70" stroke="#171717" strokeOpacity="0.35" strokeWidth="1" />
                  <circle cx="166" cy="211" r="3.5" fill="#315EFB" />

                  <line x1="76" y1="268" x2="192" y2="268" stroke="#D4D4D0" strokeWidth="1" />
                  <line x1="76" y1="280" x2="162" y2="280" stroke="#D4D4D0" strokeWidth="1" />

                  {/* Tab navigation bar */}
                  <line x1="76" y1="312" x2="192" y2="312" stroke="#EAEAEA" strokeWidth="1" />
                  <rect x="76" y="308" width="24" height="8" fill="#171717" />
                  <rect x="122" y="308" width="24" height="8" stroke="#D4D4D0" strokeWidth="0.9" />
                  <rect x="168" y="308" width="24" height="8" stroke="#D4D4D0" strokeWidth="0.9" />
                </g>

                {/* Connected backend / API module panel */}
                <rect
                  x="266"
                  y="92"
                  width="112"
                  height="88"
                  stroke="#171717"
                  strokeWidth="1.2"
                  fill="#FFFFFF"
                  pathLength={1}
                  className="hero-plate__stroke"
                  style={{ ['--draw-delay' as string]: '460ms' }}
                />
                <rect
                  x="266"
                  y="224"
                  width="112"
                  height="84"
                  stroke="#D4D4D0"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                  fill="#FFFFFF"
                  className="hero-plate__fade"
                  style={{ ['--fade-delay' as string]: '720ms' }}
                />

                {/* Connected data flow lines */}
                <path
                  d="M212 136H266"
                  stroke="#315EFB"
                  strokeWidth="1.5"
                  pathLength={1}
                  className="hero-plate__accent-stroke"
                />
                <path
                  d="M212 266H266"
                  stroke="#171717"
                  strokeOpacity="0.45"
                  strokeWidth="1.1"
                  pathLength={1}
                  className="hero-plate__stroke"
                  style={{ ['--draw-delay' as string]: '660ms' }}
                />
                <path
                  d="M322 180V224"
                  stroke="#315EFB"
                  strokeWidth="1.25"
                  strokeOpacity="0.7"
                  pathLength={1}
                  className="hero-plate__accent-stroke"
                />

                <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '860ms' }}>
                  <circle cx="212" cy="136" r="3.5" fill="#315EFB" />
                  <circle cx="266" cy="136" r="3.5" fill="#315EFB" />
                  <circle cx="239" cy="136" r="5.5" stroke="#315EFB" strokeOpacity="0.3" strokeWidth="1" className="app-pulse" />
                  <circle cx="322" cy="136" r="14" stroke="#171717" strokeOpacity="0.25" strokeWidth="1" />
                  <circle cx="322" cy="136" r="3.5" fill="#171717" />
                  <line x1="286" y1="254" x2="358" y2="254" stroke="#D4D4D0" strokeWidth="1" />
                  <line x1="286" y1="268" x2="340" y2="268" stroke="#D4D4D0" strokeWidth="1" />
                  <line x1="286" y1="282" x2="352" y2="282" stroke="#D4D4D0" strokeWidth="1" />

                  <text x="56" y="42" className="hero-plate__label">MOBILE / UI</text>
                  <text x="266" y="78" className="hero-plate__label">API LAYER</text>
                  <text x="266" y="210" className="hero-plate__label">DATA STORE</text>
                  <text x="56" y="366" className="hero-plate__label">APP ECOSYSTEM</text>
                  <text x="378" y="366" textAnchor="end" className="hero-plate__label">ANDROID / CUSTOM</text>
                </g>
              </svg>
              </div>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">Concept. Interface. Integration. Deployment.</p>
            <a
              href="#app-intro"
              className="hero__scroll-cue"
              aria-label="Scroll to overview"
            >
              <span>Scroll to explore</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Introduction */}
      <section
        id="app-intro"
        ref={intro.ref}
        className="statement"
        aria-labelledby="app-intro-heading"
      >
        <div className="container statement__grid">
          <div className={`statement__aside reveal${intro.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Applications Built With Purpose</p>
            <span className="statement__index" aria-hidden="true">
              01 / OVERVIEW
            </span>
          </div>

          <div className="about-story__body">
            <h2
              id="app-intro-heading"
              className={`section-heading about-story__heading reveal${intro.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '60ms' }}
            >
              More than an interface. A solution designed to work.
            </h2>

            <div className="about-story__paragraphs">
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '130ms' }}
              >
                An effective application should solve a real problem, make
                interactions easier and provide a meaningful experience to its
                users.
              </p>
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '200ms' }}
              >
                At ARJUNA 00AM, we approach application development by
                understanding the purpose behind every project.
              </p>
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '270ms' }}
              >
                From planning and interface implementation to backend
                integration and deployment assistance, we focus on creating
                applications that align with practical business requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: What We Develop (6 Offerings with Deliverables) */}
      <section
        id="what-we-develop"
        ref={offerings.ref}
        className="app-offerings"
        aria-labelledby="app-offerings-heading"
      >
        <div className="container">
          <SectionHeading
            id="app-offerings-heading"
            eyebrow="Our Application Capabilities"
            heading="Different applications. One thoughtful development approach."
            isInView={offerings.isInView}
          />

          <div className="app-offerings__list">
            {APP_OFFERINGS.map((item, idx) => (
              <article
                key={item.number}
                className={`app-offering-row reveal${offerings.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${70 + idx * 55}ms` }}
              >
                <div className="app-offering-row__lead">
                  <span className="division__number tabular">{item.number}.</span>
                  <h3 className="app-offering-row__title">{item.title}</h3>
                  <p className="app-offering-row__desc">{item.description}</p>
                  {item.note && (
                    <p className="app-offering-row__note">{item.note}</p>
                  )}
                </div>

                <div className="app-offering-row__deliverables">
                  <span className="division__offerings-label">
                    Possible deliverables
                  </span>
                  <ul className="app-deliverable-list">
                    {item.deliverables.map((del) => (
                      <li key={del} className="division__offering">
                        <span className="division__offering-mark" aria-hidden="true" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Application Features & Functionality */}
      <section
        ref={features.ref}
        className="app-features"
        aria-labelledby="app-features-heading"
      >
        <div className="container">
          <SectionHeading
            id="app-features-heading"
            eyebrow="Features & Functionality"
            heading="Built around the features your application needs."
            lead="Final functionality depends on the agreed project scope—features are chosen around real operational requirements."
            isInView={features.isInView}
          />

          <ul className="flip-grid flip-grid--4">
            {APP_FEATURES.map((feat, idx) => (
              <li
                key={feat.number}
                className={`reveal${features.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${60 + idx * 45}ms` }}
              >
                <SpotlightCard tilt={2} className="app-feature-cell" style={{ height: '100%' }}>
                  <span className="app-feature-cell__num tabular">
                    {feat.number}
                  </span>
                  <h3 className="app-feature-cell__title">{feat.title}</h3>
                  <p className="app-feature-cell__desc">{feat.description}</p>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 5: Process Timeline */}
      <section
        className="process"
        aria-labelledby="app-process-heading"
      >
        <div className="container">
          <SectionHeading
            id="app-process-heading"
            eyebrow="Our Application Development Process"
            heading="From concept to a working application."
            lead="Explore each stage of how we plan, design, build and ship applications."
          />

          <InteractiveTimeline steps={APP_PROCESS_STEPS} label="Application development stages" />
        </div>
      </section>

      {/* Section 6: Technology & Development Approach */}
      <section
        ref={tech.ref}
        className="web-tech"
        aria-labelledby="app-tech-heading"
      >
        <div className="container">
          <SectionHeading
            id="app-tech-heading"
            eyebrow="Technology & Approach"
            heading="Choosing the right technology for the right application."
            lead="We select technologies according to the application's requirements, complexity, performance needs and long-term maintenance considerations."
            isInView={tech.isInView}
          />

          <ul className="web-tech__list">
            {APP_TECH_CATEGORIES.map((row, idx) => (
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

          <p
            className={`app-tech__note reveal${tech.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '220ms' }}
          >
            Examples considered where suitable include React, JavaScript,
            Node.js, Express, MongoDB, REST APIs and suitable Android
            development technologies. The final stack is always selected per
            project.
          </p>
        </div>
      </section>

      {/* Section 7: Who Can Benefit? */}
      <section
        ref={audiences.ref}
        className="app-audiences"
        aria-labelledby="app-audiences-heading"
      >
        <div className="container statement__grid">
          <div className={`statement__aside reveal${audiences.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Who Can Benefit</p>
            <span className="statement__index" aria-hidden="true">
              06 / SECTORS
            </span>
          </div>

          <div>
            <h2
              id="app-audiences-heading"
              className={`section-heading app-audiences__heading reveal${audiences.isInView ? ' is-visible' : ''}`}
            >
              Applications for businesses with ideas to build.
            </h2>
            <p
              className={`section-lead app-audiences__lead reveal${audiences.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '90ms' }}
            >
              Whether you are planning your first mobile application or looking
              to digitise an existing business process, we can explore an
              appropriate application solution.
            </p>

            <ul className="web-expectations__list">
              {APP_AUDIENCES.map((item, idx) => (
                <li
                  key={item}
                  className={`web-expectations__item reveal${audiences.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${100 + idx * 45}ms` }}
                >
                  <span className="web-expectations__num tabular">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 8: Why ARJUNA 00AM? */}
      <section
        ref={why.ref}
        className="values services-why"
        aria-labelledby="app-why-heading"
      >
        <div className="container">
          <SectionHeading
            id="app-why-heading"
            eyebrow="Why ARJUNA 00AM"
            heading="Thoughtful development. Practical solutions."
            isInView={why.isInView}
          />

          <div className="flip-grid flip-grid--4">
            {APP_WHY_ITEMS.map((item, idx) => (
              <div
                key={item.number}
                className={`reveal${why.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${100 + idx * 75}ms` }}
              >
                <FlipCard
                  ariaLabel={`${item.number} ${item.title}`}
                  frontHint="View focus"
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
                        <span className="flip-back__tag">Why Us / {item.number}</span>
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

      {/* Section 9: What You Can Expect */}
      <section
        ref={expectations.ref}
        className="web-expectations"
        aria-labelledby="app-expectations-heading"
      >
        <div className="container statement__grid">
          <div className={`statement__aside reveal${expectations.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">What You Can Expect</p>
            <span className="statement__index" aria-hidden="true">
              08 / SCOPE
            </span>
          </div>

          <div>
            <h2
              id="app-expectations-heading"
              className={`section-heading web-expectations__heading reveal${expectations.isInView ? ' is-visible' : ''}`}
            >
              A structured approach from beginning to deployment.
            </h2>

            <ul className="web-expectations__list">
              {APP_EXPECTATIONS.map((point, idx) => (
                <li
                  key={point}
                  className={`web-expectations__item reveal${expectations.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${80 + idx * 45}ms` }}
                >
                  <span className="web-expectations__num tabular">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p
              className={`app-tech__note reveal${expectations.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '240ms' }}
            >
              Project deliverables, timelines and costs are finalised according
              to the agreed scope.
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: FAQ Accordion */}
      <section
        ref={faq.ref}
        className="web-faq"
        aria-labelledby="app-faq-heading"
      >
        <div className="container">
          <SectionHeading
            id="app-faq-heading"
            eyebrow="Frequently Asked Questions"
            heading="Clear answers before we begin."
            isInView={faq.isInView}
          />

          <div
            className={`reveal${faq.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <FaqAccordion items={APP_FAQS} />
          </div>
        </div>
      </section>

      {/* Related live service link */}
      <section className="related-service" aria-label="Related service">
        <div className="container related-service__inner">
          <span className="eyebrow">Explore Related Service</span>
          <a
            href="/services/web-development"
            className="related-service__link"
            onClick={(event) =>
              handleInternalLink(event, '/services/web-development')
            }
          >
            <span>Web Development Services</span>
            <ArrowUpRight />
          </a>
        </div>
      </section>

      {/* Section 11: Final Call to Action */}
      <ContactCTA
        selectedService={selectedService}
        onClearService={onClearService}
        eyebrow="Start Your Application Project"
        heading="Have an application idea? Let's bring it to life."
        lead="Whether you have a detailed application plan or just an initial idea, start a conversation with us. Let's explore the possibilities together."
        ctaLabel="Start Your Application Project"
        primaryCtaHref={buildMailtoHref(activeFocusLabel)}
        primaryCtaExternal={false}
        secondaryCtaLabel="Talk on WhatsApp"
        secondaryCtaHref={buildWhatsAppHref(activeFocusLabel)}
        secondaryCtaExternal={true}
      />
    </>
  );
}
