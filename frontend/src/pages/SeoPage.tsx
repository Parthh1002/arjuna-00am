import type { MouseEvent } from 'react';
import { ContactCTA } from '../components/ContactCTA';
import { FaqAccordion } from '../components/FaqAccordion';
import { FlipCard } from '../components/FlipCard';
import { ArrowUpRight } from '../components/Icons';
import { InteractivePlate } from '../components/InteractivePlate';
import { InteractiveTimeline } from '../components/InteractiveTimeline';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { SectionHeading } from '../components/SectionHeading';
import {
  SeoAnalyticsPanels,
  SeoAudienceIcon,
  SeoCardGlyph,
} from '../components/SeoVisuals';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  type ServiceItem,
} from '../data/brand';
import {
  SEO_AUDIENCES,
  SEO_FAQS,
  SEO_MATTERS_ITEMS,
  SEO_PROCESS_STEPS,
  SEO_SERVICES,
  SEO_WHY_ITEMS,
} from '../data/seoServices';
import { useInView } from '../hooks/useInView';

interface SeoPageProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem) => void;
  onClearService: () => void;
  onNavigate: (href: string) => void;
}

const SEO_HERO_LINES = [
  'Get Found.',
  'Get Clicked.',
  'Grow Organically.',
] as const;

const SEO_SERVICE_ITEM: ServiceItem = {
  id: 'seo',
  number: 'SEO',
  title: 'SEO SERVICES',
  label: 'SEO Services',
  description:
    'Technical SEO, on-page optimisation, off-page authority, local SEO and transparent reporting.',
  plannedRoute: '/services/seo',
};

export function SeoPage({
  selectedService,
  onSelectService,
  onClearService,
  onNavigate,
}: SeoPageProps) {
  const services = useInView<HTMLElement>({ threshold: 0.08 });
  const matters = useInView<HTMLElement>({ threshold: 0.12 });
  const analytics = useInView<HTMLElement>({ threshold: 0.12 });
  const audiences = useInView<HTMLElement>({ threshold: 0.12 });
  const why = useInView<HTMLElement>({ threshold: 0.12 });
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

  const activeFocusLabel = selectedService?.label ?? 'SEO Services';

  return (
    <>
      {/* 1. Hero Section */}
      <section className="web-hero" aria-labelledby="seo-hero-heading">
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
                  SEO Services
                </li>
              </ol>
            </nav>

            <h1 id="seo-hero-heading" className="about-hero__title">
              {SEO_HERO_LINES.map((line, idx) => (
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
              Build a stronger search presence with strategic SEO solutions
              designed to improve your visibility, attract relevant audiences
              and support long-term business growth.
            </p>

            <div className="web-hero__actions">
              <PrimaryButton
                href="#contact"
                onClick={() => onSelectService(SEO_SERVICE_ITEM)}
              >
                Get Started
              </PrimaryButton>
              <SecondaryButton href="#seo-services" icon="down">
                Explore Our SEO Services
              </SecondaryButton>
            </div>
          </div>

          <div className="web-hero__visual">
            <InteractivePlate tilt={3.2} parallax={7}>
              <div className="studio-plate">
                <img
                  src="/visuals/service-seo.webp"
                  alt="3D ascending matte-black and frosted-glass prism steps with cobalt optical lens sphere"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  decoding="sync"
                  className="studio-plate__img"
                />
                <div className="studio-plate__meta">
                  <span>SEO / VISIBILITY</span>
                  <span>ORGANIC MOMENTUM</span>
                </div>
              </div>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">Visibility. Intent. Authority. Growth.</p>
            <a
              href="#seo-services"
              className="hero__scroll-cue"
              aria-label="Scroll to SEO services"
            >
              <span>Scroll to explore</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Six SEO Services We Provide */}
      <section
        id="seo-services"
        ref={services.ref}
        className="seo-services"
        aria-labelledby="seo-services-heading"
      >
        <div className="container">
          <SectionHeading
            id="seo-services-heading"
            eyebrow="SEO Services We Provide"
            heading="Six disciplines working together for organic growth."
            lead="Focused technical, content, authority and reporting services structured around your actual website and search priorities."
            isInView={services.isInView}
          />

          <div className="flip-grid flip-grid--3">
            {SEO_SERVICES.map((card, idx) => (
              <div
                key={card.key}
                className={`reveal${services.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${70 + idx * 55}ms` }}
              >
                <FlipCard
                  ariaLabel={`${card.letter}. ${card.title}`}
                  frontHint="View deliverables"
                  backHint="Return"
                  front={
                    <>
                      <div className="flip-front__top">
                        <span className="flip-front__num">
                          {card.letter}. / 0{idx + 1}
                        </span>
                        <SeoCardGlyph cardKey={card.key} />
                      </div>
                      <div className="flip-front__spacer" />
                      <div>
                        <h3 className="flip-front__title">{card.title}</h3>
                        <p className="flip-front__desc">{card.description}</p>
                      </div>
                    </>
                  }
                  back={
                    <>
                      <div className="flip-back__head">
                        <span className="flip-back__tag">
                          {card.letter}. / Scope Focus
                        </span>
                      </div>
                      <h3 className="flip-back__title">{card.title}</h3>
                      <ul className="flip-back__list">
                        {card.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <a
                        href="#contact"
                        className="flip-back__cta"
                        onClick={() =>
                          onSelectService({
                            ...SEO_SERVICE_ITEM,
                            label: card.title,
                          })
                        }
                      >
                        <span>Discuss {card.title}</span>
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

      {/* 3. Why SEO Matters */}
      <section
        ref={matters.ref}
        className="seo-matters"
        aria-labelledby="seo-matters-heading"
      >
        <div className="container seo-matters__grid">
          <div className={`seo-matters__lead-col reveal${matters.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Why SEO Matters</p>
            <h2 id="seo-matters-heading" className="section-heading seo-matters__heading">
              Your Customers Are Searching. Make Sure They Find You.
            </h2>
            <p className="section-lead">
              Organic search connects your business with people who are already
              looking for answers, comparisons and reliable service providers.
            </p>
          </div>

          <ol className="seo-matters__list">
            {SEO_MATTERS_ITEMS.map((item, idx) => (
              <li
                key={item.number}
                className={`seo-matters__row reveal${matters.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${90 + idx * 55}ms` }}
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

      {/* 4. Our SEO Process */}
      <section
        className="process"
        aria-labelledby="seo-process-heading"
      >
        <div className="container">
          <SectionHeading
            id="seo-process-heading"
            eyebrow="Our SEO Process"
            heading="Structured optimisation from discovery to continuous growth."
            lead="Explore each step of our search optimisation workflow."
          />

          <InteractiveTimeline steps={SEO_PROCESS_STEPS} label="SEO process stages" />
        </div>
      </section>

      {/* 5. SEO Performance & Analytics (Illustrative Only) */}
      <section
        ref={analytics.ref}
        className="seo-analytics"
        aria-labelledby="seo-analytics-heading"
      >
        <div className="container">
          <div className="seo-analytics__header">
            <SectionHeading
              id="seo-analytics-heading"
              eyebrow="Performance & Analytics"
              heading="How SEO progress is evaluated over time."
              lead="We focus on clear indicators that reflect search visibility, technical health and meaningful business outcomes."
              isInView={analytics.isInView}
            />

            <p className={`seo-illustrative-note reveal${analytics.isInView ? ' is-visible' : ''}`}>
              <span className="work-frame__dot" aria-hidden="true" />
              Sample visuals below are illustrative only and do not represent actual client results.
            </p>
          </div>

          <div
            className={`reveal${analytics.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '140ms' }}
          >
            <SeoAnalyticsPanels />
          </div>
        </div>
      </section>

      {/* 6. Who Can Benefit? */}
      <section
        ref={audiences.ref}
        className="seo-audiences"
        aria-labelledby="seo-audiences-heading"
      >
        <div className="container">
          <SectionHeading
            id="seo-audiences-heading"
            eyebrow="Who Can Benefit"
            heading="Organic search foundations tailored to your business model."
            isInView={audiences.isInView}
          />

          <ul className="seo-audiences__grid">
            {SEO_AUDIENCES.map((aud, idx) => (
              <li
                key={aud.key}
                className={`seo-audience-cell reveal${audiences.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${70 + idx * 45}ms` }}
              >
                <SeoAudienceIcon audienceKey={aud.key} />
                <div>
                  <h3 className="seo-audience-cell__name">{aud.name}</h3>
                  <p className="seo-audience-cell__note">{aud.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Why Choose ARJUNA 00AM? */}
      <section
        ref={why.ref}
        className="seo-why"
        aria-labelledby="seo-why-heading"
      >
        <div className="container">
          <SectionHeading
            id="seo-why-heading"
            eyebrow="Why Choose ARJUNA 00AM"
            heading="Ethical strategy. Practical execution. Honest reporting."
            isInView={why.isInView}
          />

          <div className="seo-why__grid">
            {SEO_WHY_ITEMS.map((item, idx) => (
              <article
                key={item.number}
                className={`seo-why-cell reveal${why.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${70 + idx * 50}ms` }}
              >
                <span className="app-feature-cell__num tabular">{item.number}</span>
                <h3 className="app-feature-cell__title">{item.title}</h3>
                <p className="app-feature-cell__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section
        ref={faq.ref}
        className="web-faq"
        aria-labelledby="seo-faq-heading"
      >
        <div className="container">
          <SectionHeading
            id="seo-faq-heading"
            eyebrow="Frequently Asked Questions"
            heading="Honest answers about how SEO works."
            isInView={faq.isInView}
          />

          <div
            className={`reveal${faq.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <FaqAccordion items={SEO_FAQS} />
          </div>
        </div>
      </section>

      {/* Live related service links */}
      <section className="related-service" aria-label="Related services">
        <div className="container related-service__inner">
          <span className="eyebrow">Explore Related Services</span>
          <div className="related-service__links">
            <a
              href="/services/web-development"
              className="related-service__link"
              onClick={(event) =>
                handleInternalLink(event, '/services/web-development')
              }
            >
              <span>Web Development</span>
              <ArrowUpRight />
            </a>
            <a
              href="/services/application-development"
              className="related-service__link"
              onClick={(event) =>
                handleInternalLink(event, '/services/application-development')
              }
            >
              <span>Application Development</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <ContactCTA
        selectedService={selectedService}
        onClearService={onClearService}
        eyebrow="Start Your SEO Journey"
        heading="Let's Make Your Business Easier to Discover."
        lead="Ready to build a stronger organic presence? Let's discuss an SEO strategy that aligns with your business goals."
        ctaLabel="Start Your SEO Journey"
        primaryCtaHref={buildWhatsAppHref(activeFocusLabel)}
        primaryCtaExternal={true}
        secondaryCtaLabel="Contact Us"
        secondaryCtaHref={buildMailtoHref(activeFocusLabel)}
        secondaryCtaExternal={false}
      />
    </>
  );
}
