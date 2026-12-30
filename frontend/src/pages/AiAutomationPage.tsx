import type { MouseEvent } from 'react';
import { AiOfferingPlate } from '../components/AiVisuals';
import { ContactCTA } from '../components/ContactCTA';
import { FaqAccordion } from '../components/FaqAccordion';
import { FlipCard } from '../components/FlipCard';
import { ArrowUpRight, ValueIcon } from '../components/Icons';
import { InteractivePlate } from '../components/InteractivePlate';
import { InteractiveTimeline } from '../components/InteractiveTimeline';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { SectionHeading } from '../components/SectionHeading';
import {
  AI_AUDIENCES,
  AI_BUSINESS_HELP,
  AI_EXPECTATIONS,
  AI_FAQS,
  AI_OFFERINGS,
  AI_PROCESS_STEPS,
  AI_TECH_CATEGORIES,
  AI_WHY_ITEMS,
  RESPONSIBLE_AI_ITEMS,
} from '../data/aiAutomation';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  type ServiceItem,
} from '../data/brand';
import { useInView } from '../hooks/useInView';

interface AiAutomationPageProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem) => void;
  onClearService: () => void;
  onNavigate: (href: string) => void;
}

const AI_HERO_LINES = [
  'Make technology',
  'work smarter for',
  'your business.',
] as const;

const AI_SERVICE_ITEM: ServiceItem = {
  id: 'ai-business-automation',
  number: '03',
  title: 'AI & BUSINESS AUTOMATION',
  label: 'AI & Business Automation',
  description:
    'Intelligent integrations, workflow automation and streamlined business processes.',
  plannedRoute: '/services/ai-business-automation',
};

export function AiAutomationPage({
  selectedService,
  onSelectService,
  onClearService,
  onNavigate,
}: AiAutomationPageProps) {
  const intro = useInView<HTMLElement>({ threshold: 0.14 });
  const help = useInView<HTMLElement>({ threshold: 0.1 });
  const tech = useInView<HTMLElement>({ threshold: 0.1 });
  const audiences = useInView<HTMLElement>({ threshold: 0.12 });
  const responsible = useInView<HTMLElement>({ threshold: 0.12 });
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

  const activeFocusLabel =
    selectedService?.label ?? 'AI & Business Automation';

  return (
    <>
      {/* 1. Hero Section */}
      <section className="web-hero" aria-labelledby="ai-hero-heading">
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
                  AI &amp; Business Automation
                </li>
              </ol>
            </nav>

            <h1 id="ai-hero-heading" className="about-hero__title">
              {AI_HERO_LINES.map((line, idx) => (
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
              From intelligent AI solutions to automated business workflows, we
              help businesses simplify repetitive tasks, improve operational
              efficiency and explore new possibilities through practical
              technology.
            </p>

            <div className="web-hero__actions">
              <PrimaryButton href="#ai-solutions">
                Explore AI Solutions
              </PrimaryButton>
              <SecondaryButton href="#how-ai-helps" icon="down">
                Discover What We Automate
              </SecondaryButton>
            </div>
          </div>

          <div className="web-hero__visual">
            <InteractivePlate dark tilt={3.4} parallax={8}>
              <div className="studio-plate studio-plate--dark">
                <img
                  src="/visuals/service-ai.webp"
                  alt="3D crystalline AI neural core suspended in anodized orbital rings with cobalt optical links"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  decoding="sync"
                  className="studio-plate__img"
                />
                <div className="studio-plate__meta">
                  <span>03 / AI &amp; AUTOMATION</span>
                  <span>ORCHESTRATION CORE</span>
                </div>
              </div>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">Intelligence. Automation. Precision. Reliability.</p>
            <a
              href="#ai-intro"
              className="hero__scroll-cue"
              aria-label="Scroll to introduction"
            >
              <span>Scroll to explore</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section
        id="ai-intro"
        ref={intro.ref}
        className="statement"
        aria-labelledby="ai-intro-heading"
      >
        <div className="container statement__grid">
          <div className={`statement__aside reveal${intro.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Intelligence Meets Automation</p>
            <span className="statement__index" aria-hidden="true">
              01 / OVERVIEW
            </span>
          </div>

          <div className="about-story__body">
            <h2
              id="ai-intro-heading"
              className={`section-heading about-story__heading reveal${intro.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '60ms' }}
            >
              Less repetitive work. More room for meaningful progress.
            </h2>

            <div className="about-story__paragraphs">
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '130ms' }}
              >
                Businesses spend valuable time managing repetitive tasks,
                processing information and handling workflows that can often be
                simplified through technology.
              </p>
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '200ms' }}
              >
                At ARJUNA 00AM, we explore practical ways to combine artificial
                intelligence and automation to make everyday business operations
                more efficient.
              </p>
              <p
                className={`about-story__text reveal${intro.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: '270ms' }}
              >
                From intelligent assistants and AI-powered applications to
                workflow automation and data-driven solutions, our approach
                begins with understanding the actual problem before selecting
                the right technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Six AI & Automation Offerings (Alternating Bespoke Chapters) */}
      <div id="ai-solutions">
        <div className="ai-solutions__header">
          <div className="container">
            <SectionHeading
              id="ai-solutions-heading"
              eyebrow="What We Can Build"
              heading="Intelligent solutions for real business challenges."
              isInView={true}
            />
          </div>
        </div>

        {AI_OFFERINGS.map((offering, idx) => (
          <AiOfferingChapter
            key={offering.key}
            offering={offering}
            isReversed={idx % 2 === 1}
            onDiscuss={() =>
              onSelectService({
                ...AI_SERVICE_ITEM,
                label: offering.title,
              })
            }
          />
        ))}
      </div>

      {/* 4. How AI Can Help Your Business */}
      <section
        id="how-ai-helps"
        ref={help.ref}
        className="services"
        aria-labelledby="ai-help-heading"
      >
        <div className="container">
          <SectionHeading
            id="ai-help-heading"
            eyebrow="Practical Impact"
            heading="Turn everyday business challenges into smarter workflows."
            isInView={help.isInView}
          />

          <ul className="services__list">
            {AI_BUSINESS_HELP.map((item, idx) => (
              <li
                key={item.number}
                className={`web-principle-row reveal${help.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${80 + idx * 60}ms` }}
              >
                <span className="service-row__number">{item.number}</span>
                <span className="web-principle-row__title">{item.title}</span>
                <span className="web-principle-row__desc">{item.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Our AI Development Process */}
      <section
        className="process"
        aria-labelledby="ai-process-heading"
      >
        <div className="container">
          <SectionHeading
            id="ai-process-heading"
            eyebrow="Our AI Development Process"
            heading="From identifying a problem to building an intelligent solution."
            lead="Step through how we identify, validate and deploy practical AI workflows."
          />

          <InteractiveTimeline steps={AI_PROCESS_STEPS} label="AI development stages" />
        </div>
      </section>

      {/* 6. Technology & AI Development Approach */}
      <section
        ref={tech.ref}
        className="web-tech"
        aria-labelledby="ai-tech-heading"
      >
        <div className="container">
          <SectionHeading
            id="ai-tech-heading"
            eyebrow="Technology & Approach"
            heading="Combining intelligent technology with practical engineering."
            lead="We select AI models, development frameworks and infrastructure according to the problem being solved, the available data, technical requirements and long-term project goals."
            isInView={tech.isInView}
          />

          <ul className="web-tech__list">
            {AI_TECH_CATEGORIES.map((row, idx) => (
              <li
                key={row.number}
                className={`web-tech__row reveal${tech.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${70 + idx * 45}ms` }}
              >
                <span className="service-row__number">{row.number}</span>
                <span className="web-tech__category">{row.category}</span>
                <span className="web-tech__detail">{row.examples}</span>
              </li>
            ))}
          </ul>

          <p
            className={`app-tech__note reveal${tech.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '220ms' }}
          >
            Technology examples are illustrative—not every project uses all of
            them. The stack is always chosen around individual requirements.
          </p>
        </div>
      </section>

      {/* 7. Who Can Benefit? */}
      <section
        ref={audiences.ref}
        className="app-audiences"
        aria-labelledby="ai-audiences-heading"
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
              id="ai-audiences-heading"
              className={`section-heading app-audiences__heading reveal${audiences.isInView ? ' is-visible' : ''}`}
            >
              Smarter possibilities for businesses of every size.
            </h2>
            <p
              className={`section-lead app-audiences__lead reveal${audiences.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '90ms' }}
            >
              Whether you want to automate a repetitive process, improve
              customer interactions or introduce intelligent functionality into
              an existing application, we can explore a suitable technical
              solution.
            </p>

            <ul className="web-expectations__list">
              {AI_AUDIENCES.map((item, idx) => (
                <li
                  key={item}
                  className={`web-expectations__item reveal${audiences.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${80 + idx * 40}ms` }}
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

      {/* 8. Responsible AI & Security Considerations */}
      <section
        ref={responsible.ref}
        className="ai-responsible"
        aria-labelledby="responsible-ai-heading"
      >
        <div className="container">
          <SectionHeading
            id="responsible-ai-heading"
            eyebrow="Responsible AI & Security"
            heading="Intelligence should be useful, reliable and thoughtfully implemented."
            isInView={responsible.isInView}
          />

          <div className="flip-grid flip-grid--4">
            {RESPONSIBLE_AI_ITEMS.map((item, idx) => (
              <div
                key={item.number}
                className={`reveal${responsible.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${90 + idx * 65}ms` }}
              >
                <FlipCard
                  ariaLabel={`${item.number} ${item.title}`}
                  frontHint="Read safeguard"
                  backHint="Return"
                  direction={idx % 2 === 0 ? 'horizontal' : 'vertical'}
                  front={
                    <>
                      <div className="flip-front__top">
                        <span className="flip-front__num">{item.number}.</span>
                        <span className="ai-shield-dot" aria-hidden="true" />
                      </div>
                      <div className="flip-front__spacer" />
                      <h3 className="flip-front__title">{item.title}</h3>
                    </>
                  }
                  back={
                    <>
                      <div className="flip-back__head">
                        <span className="flip-back__tag">Safeguard / {item.number}</span>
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

      {/* 9. Why ARJUNA 00AM? */}
      <section
        ref={why.ref}
        className="values services-why"
        aria-labelledby="ai-why-heading"
      >
        <div className="container">
          <SectionHeading
            id="ai-why-heading"
            eyebrow="Why ARJUNA 00AM"
            heading="Not AI for the sake of AI. Technology with a purpose."
            isInView={why.isInView}
          />

          <div className="values__grid">
            {AI_WHY_ITEMS.map((item, idx) => (
              <article
                key={item.number}
                className={`value-card reveal${why.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${90 + idx * 65}ms` }}
              >
                <div className="value-card__top">
                  <span className="value-card__num">{item.number}.</span>
                  <ValueIcon iconKey={item.iconKey} className="value-card__icon" />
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

      {/* 10. What You Can Expect */}
      <section
        ref={expectations.ref}
        className="web-expectations"
        aria-labelledby="ai-expectations-heading"
      >
        <div className="container statement__grid">
          <div className={`statement__aside reveal${expectations.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">What You Can Expect</p>
            <span className="statement__index" aria-hidden="true">
              09 / SCOPE
            </span>
          </div>

          <div>
            <h2
              id="ai-expectations-heading"
              className={`section-heading web-expectations__heading reveal${expectations.isInView ? ' is-visible' : ''}`}
            >
              A thoughtful process from idea to implementation.
            </h2>

            <ul className="web-expectations__list">
              {AI_EXPECTATIONS.map((point, idx) => (
                <li
                  key={point}
                  className={`web-expectations__item reveal${expectations.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${80 + idx * 40}ms` }}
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
              Project functionality, deliverables, costs and timelines depend on
              the agreed requirements and scope.
            </p>
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section
        ref={faq.ref}
        className="web-faq"
        aria-labelledby="ai-faq-heading"
      >
        <div className="container">
          <SectionHeading
            id="ai-faq-heading"
            eyebrow="Frequently Asked Questions"
            heading="Clear, realistic answers about AI and automation."
            isInView={faq.isInView}
          />

          <div
            className={`reveal${faq.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <FaqAccordion items={AI_FAQS} />
          </div>
        </div>
      </section>

      {/* Related live service links */}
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
            <a
              href="/services/graphic-design-branding"
              className="related-service__link"
              onClick={(event) =>
                handleInternalLink(event, '/services/graphic-design-branding')
              }
            >
              <span>Graphic Design &amp; Branding</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      {/* 12. Final Call to Action */}
      <ContactCTA
        selectedService={selectedService}
        onClearService={onClearService}
        eyebrow="Start Your AI Project"
        heading="Your next big idea could start with a smarter solution."
        lead="Have a business challenge, an automation idea or an AI-powered product in mind? Tell us what you want to achieve. Let's explore how intelligent technology can help bring your idea to life."
        ctaLabel="Discuss Your AI Project"
        primaryCtaHref={buildMailtoHref(activeFocusLabel)}
        primaryCtaExternal={false}
        secondaryCtaLabel="Talk on WhatsApp"
        secondaryCtaHref={buildWhatsAppHref(activeFocusLabel)}
        secondaryCtaExternal={true}
      />
    </>
  );
}

function AiOfferingChapter({
  offering,
  isReversed,
  onDiscuss,
}: {
  offering: (typeof AI_OFFERINGS)[number];
  isReversed: boolean;
  onDiscuss: () => void;
}) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.12 });

  return (
    <section
      id={`ai-${offering.key}`}
      ref={ref}
      className={`division-section division-section--${offering.tone}`}
      aria-labelledby={`ai-${offering.key}-heading`}
    >
      <div
        className={`container division__grid${isReversed ? ' division__grid--reversed' : ''}`}
      >
        <div className="division__content">
          <div className={`division__eyebrow-row reveal${isInView ? ' is-visible' : ''}`}>
            <span className="division__number tabular">{offering.number}.</span>
            <span className="division__kicker">AI &amp; Automation</span>
          </div>

          <h3
            id={`ai-${offering.key}-heading`}
            className={`division__title reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '60ms' }}
          >
            {offering.title}
          </h3>

          <p
            className={`division__desc reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            {offering.description}
          </p>

          <div
            className={`division__offerings-wrap reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '160ms' }}
          >
            <span className="division__offerings-label">
              Possible capabilities
            </span>
            <ul className="division__offerings">
              {offering.capabilities.map((cap) => (
                <li key={cap} className="division__offering">
                  <span className="division__offering-mark" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`division__action reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '210ms' }}
          >
            <a href="#contact" className="btn btn--text" onClick={onDiscuss}>
              Discuss {offering.title}
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <div
          className={`division__visual reveal${isInView ? ' is-visible' : ''}`}
          style={{ ['--reveal-delay' as string]: '140ms' }}
        >
          <InteractivePlate tilt={2.8} parallax={6}>
            <AiOfferingPlate plateKey={offering.key} number={offering.number} />
          </InteractivePlate>
        </div>
      </div>
    </section>
  );
}
