import type { MouseEvent } from 'react';
import {
  BrandingAudienceIcon,
  BrandingCardGlyph,
  CreativeApplicationsGallery,
  KoraIdentityShowcase,
} from '../components/BrandingVisuals';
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
  buildMailtoHref,
  buildWhatsAppHref,
  type ServiceItem,
} from '../data/brand';
import {
  BRANDING_AUDIENCES,
  BRANDING_FAQS,
  BRANDING_PHILOSOPHY,
  BRANDING_PROCESS_STEPS,
  BRANDING_SERVICES,
  BRANDING_WHY_ITEMS,
} from '../data/brandingServices';
import { useInView } from '../hooks/useInView';

interface BrandingPageProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem) => void;
  onClearService: () => void;
  onNavigate: (href: string) => void;
}

const BRANDING_HERO_LINES = [
  'Design That Makes',
  'Your Brand',
  'Unforgettable.',
] as const;

const BRANDING_SERVICE_ITEM: ServiceItem = {
  id: 'graphic-design-branding',
  number: 'DESIGN',
  title: 'GRAPHIC DESIGN & BRANDING',
  label: 'Graphic Design & Branding',
  description:
    'Logo design, brand identity systems, social media graphics, marketing visuals, print and packaging design.',
  plannedRoute: '/services/graphic-design-branding',
};

export function BrandingPage({
  selectedService,
  onSelectService,
  onClearService,
  onNavigate,
}: BrandingPageProps) {
  const services = useInView<HTMLElement>({ threshold: 0.08 });
  const showcase = useInView<HTMLElement>({ threshold: 0.08 });
  const philosophy = useInView<HTMLElement>({ threshold: 0.12 });
  const gallery = useInView<HTMLElement>({ threshold: 0.08 });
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

  const activeFocusLabel =
    selectedService?.label ?? 'Graphic Design & Branding';

  return (
    <>
      {/* 1. Hero Section */}
      <section className="web-hero" aria-labelledby="branding-hero-heading">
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
                  Graphic Design &amp; Branding
                </li>
              </ol>
            </nav>

            <h1 id="branding-hero-heading" className="about-hero__title">
              {BRANDING_HERO_LINES.map((line, idx) => (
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
              From powerful brand identities to impactful visual experiences, we
              create designs that help businesses communicate clearly, stand out
              confidently and leave a lasting impression.
            </p>

            <div className="web-hero__actions">
              <PrimaryButton
                href="#contact"
                onClick={() => onSelectService(BRANDING_SERVICE_ITEM)}
              >
                Start Your Design Project
              </PrimaryButton>
              <SecondaryButton href="#creative-services" icon="down">
                Explore Our Creative Services
              </SecondaryButton>
            </div>
          </div>

          <div className="web-hero__visual">
            <InteractivePlate tilt={3.2} parallax={7}>
              <div className="studio-plate">
                <img
                  src="/visuals/service-branding.webp"
                  alt="3D minimalist branding composition of anodized cube, ceramic sphere, and frosted-glass swatch plates"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  decoding="sync"
                  className="studio-plate__img"
                />
                <div className="studio-plate__meta">
                  <span>DESIGN / BRANDING</span>
                  <span>IDENTITY SYSTEMS</span>
                </div>
              </div>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">Identity. Typography. Systems. Craft.</p>
            <a
              href="#creative-services"
              className="hero__scroll-cue"
              aria-label="Scroll to creative services"
            >
              <span>Scroll to explore</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Our Creative Services (6 Cards A–F) */}
      <section
        id="creative-services"
        ref={services.ref}
        className="seo-services"
        aria-labelledby="creative-services-heading"
      >
        <div className="container">
          <SectionHeading
            id="creative-services-heading"
            eyebrow="Our Creative Services"
            heading="Visual communication crafted across every touchpoint."
            lead="Six focused design disciplines structured to give your brand clarity, cohesion and confidence."
            isInView={services.isInView}
          />

          <div className="flip-grid flip-grid--3">
            {BRANDING_SERVICES.map((card, idx) => (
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
                        <BrandingCardGlyph cardKey={card.key} />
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
                          {card.letter}. / Deliverables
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
                            ...BRANDING_SERVICE_ITEM,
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

      {/* 3. Brand Identity Showcase (Fictional Conceptual Sample) */}
      <section
        ref={showcase.ref}
        className="kora-section"
        aria-labelledby="brand-showcase-heading"
      >
        <div className="container">
          <div className="seo-analytics__header">
            <SectionHeading
              id="brand-showcase-heading"
              eyebrow="Brand Identity Showcase"
              heading="More Than a Logo. A Complete Brand Experience."
              lead="A fictional identity specimen—KORA (Quiet Utility.)—demonstrating how mark, colour, type, graphic rules and applications connect into one system."
              isInView={showcase.isInView}
            />

            <p className={`seo-illustrative-note reveal${showcase.isInView ? ' is-visible' : ''}`}>
              <span className="work-frame__dot" aria-hidden="true" />
              Conceptual design — fictional sample brand created for demonstration, not an actual client project.
            </p>
          </div>

          <div
            className={`reveal${showcase.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '130ms' }}
          >
            <KoraIdentityShowcase />
          </div>
        </div>
      </section>

      {/* 4. Our Creative Process */}
      <section
        className="process"
        aria-labelledby="branding-process-heading"
      >
        <div className="container">
          <SectionHeading
            id="branding-process-heading"
            eyebrow="Our Creative Process"
            heading="From initial brief to ready-to-use brand assets."
            lead="Select any stage to follow our creative workflow."
          />

          <InteractiveTimeline steps={BRANDING_PROCESS_STEPS} label="Creative design stages" />
        </div>
      </section>

      {/* 5. Our Design Philosophy */}
      <section
        ref={philosophy.ref}
        className="seo-matters"
        aria-labelledby="branding-philosophy-heading"
      >
        <div className="container seo-matters__grid">
          <div className={`seo-matters__lead-col reveal${philosophy.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Our Design Philosophy</p>
            <h2
              id="branding-philosophy-heading"
              className="section-heading seo-matters__heading"
            >
              Great Design Is Not Just Seen. It&apos;s Remembered.
            </h2>
            <p className="section-lead">
              Lasting identities rely on discipline, clarity and purposeful
              restraint rather than short-lived decoration.
            </p>
          </div>

          <ol className="seo-matters__list">
            {BRANDING_PHILOSOPHY.map((item, idx) => (
              <li
                key={item.number}
                className={`seo-matters__row reveal${philosophy.isInView ? ' is-visible' : ''}`}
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

      {/* 6. Creative Applications Gallery (Conceptual Examples) */}
      <section
        ref={gallery.ref}
        className="apps-gallery"
        aria-labelledby="applications-gallery-heading"
      >
        <div className="container">
          <div className="seo-analytics__header">
            <SectionHeading
              id="applications-gallery-heading"
              eyebrow="Creative Applications"
              heading="How cohesive design extends across real touchpoints."
              lead="Original CSS and SVG mockups illustrating how a single visual grammar adapts from digital screens to printed collateral."
              isInView={gallery.isInView}
            />

            <p className={`seo-illustrative-note reveal${gallery.isInView ? ' is-visible' : ''}`}>
              <span className="work-frame__dot" aria-hidden="true" />
              All gallery compositions are conceptual examples, not completed client work.
            </p>
          </div>

          <div
            className={`reveal${gallery.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '130ms' }}
          >
            <CreativeApplicationsGallery />
          </div>
        </div>
      </section>

      {/* 7. Who We Design For */}
      <section
        ref={audiences.ref}
        className="seo-why"
        aria-labelledby="branding-audiences-heading"
      >
        <div className="container">
          <SectionHeading
            id="branding-audiences-heading"
            eyebrow="Who We Design For"
            heading="Built for brands launching fresh or evolving with purpose."
            isInView={audiences.isInView}
          />

          <ul className="seo-audiences__grid">
            {BRANDING_AUDIENCES.map((aud, idx) => (
              <li
                key={aud.key}
                className={`seo-audience-cell reveal${audiences.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${70 + idx * 45}ms` }}
              >
                <BrandingAudienceIcon audienceKey={aud.key} />
                <div>
                  <h3 className="seo-audience-cell__name">{aud.name}</h3>
                  <p className="seo-audience-cell__note">{aud.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Why Choose ARJUNA 00AM? */}
      <section
        ref={why.ref}
        className="seo-audiences"
        aria-labelledby="branding-why-heading"
      >
        <div className="container">
          <SectionHeading
            id="branding-why-heading"
            eyebrow="Why Choose ARJUNA 00AM"
            heading="Strategic craft built around your brand goals."
            isInView={why.isInView}
          />

          <div className="seo-why__grid">
            {BRANDING_WHY_ITEMS.map((item, idx) => (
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

      {/* 9. Frequently Asked Questions */}
      <section
        ref={faq.ref}
        className="web-faq"
        aria-labelledby="branding-faq-heading"
      >
        <div className="container">
          <SectionHeading
            id="branding-faq-heading"
            eyebrow="Frequently Asked Questions"
            heading="Practical details before we start creating."
            isInView={faq.isInView}
          />

          <div
            className={`reveal${faq.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <FaqAccordion items={BRANDING_FAQS} />
          </div>
        </div>
      </section>

      {/* Related live services */}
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
            <a
              href="/services/seo"
              className="related-service__link"
              onClick={(event) =>
                handleInternalLink(event, '/services/seo')
              }
            >
              <span>SEO Services</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      {/* 10. Final Call to Action */}
      <ContactCTA
        selectedService={selectedService}
        onClearService={onClearService}
        eyebrow="Start Your Design Project"
        heading="Your Brand Deserves to Stand Out."
        lead="Let's create a visual identity that communicates your value, connects with your audience and makes your business memorable."
        ctaLabel="Let's Create Together"
        primaryCtaHref={buildWhatsAppHref(activeFocusLabel)}
        primaryCtaExternal={true}
        secondaryCtaLabel="Contact Us"
        secondaryCtaHref={buildMailtoHref(activeFocusLabel)}
        secondaryCtaExternal={false}
      />
    </>
  );
}
