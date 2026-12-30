import { useEffect, useState, type MouseEvent } from 'react';
import { ContactCTA } from '../components/ContactCTA';
import { ContactForm } from '../components/ContactForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { ArrowUpRight, CheckIcon, CopyIcon } from '../components/Icons';
import { InteractivePlate } from '../components/InteractivePlate';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';
import { BRAND } from '../data/brand';
import {
  CONTACT_FAQS,
  CONTACT_SERVICE_TILES,
  ENQUIRY_STEPS,
  TRUST_VALUES,
  type ContactServiceTile,
} from '../data/contact';
import { useInView } from '../hooks/useInView';

interface ContactPageProps {
  onNavigate: (href: string) => void;
}

const CONTACT_HERO_LINES = [
  "Let's Build",
  'Something',
  'Extraordinary.',
] as const;

function ServiceTileIcon({ iconKey }: { iconKey: ContactServiceTile['iconKey'] }) {
  switch (iconKey) {
    case 'web':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" stroke="currentColor" strokeWidth="1.25" />
          <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.25" />
          <line x1="9" y1="9" x2="9" y2="19.5" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" />
        </svg>
      );
    case 'app':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <rect x="6.5" y="2.5" width="11" height="19" stroke="currentColor" strokeWidth="1.25" />
          <line x1="10" y1="18" x2="14" y2="18" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <polygon points="12,3 20,12 12,21 4,12" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'uiux':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <rect x="3.5" y="3.5" width="8" height="17" stroke="currentColor" strokeWidth="1.25" />
          <rect x="12.5" y="3.5" width="8" height="8" stroke="currentColor" strokeWidth="1.25" />
          <rect x="12.5" y="12.5" width="8" height="8" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'marketing':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M4 17L9.5 11.5L13.5 15.5L20 8" stroke="currentColor" strokeWidth="1.25" />
          <path d="M15 8H20V13" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'seo':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="1.25" />
          <line x1="15" y1="15" x2="20" y2="20" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      );
    case 'branding':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <circle cx="9.5" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.25" />
          <rect x="12" y="6.5" width="8.5" height="11" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
  }
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );
  const [copiedChannel, setCopiedChannel] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (!copiedChannel) return;
    const timer = window.setTimeout(() => setCopiedChannel(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedChannel]);

  const handleCopyChannel = async (channel: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedChannel(channel);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedChannel(channel);
    }
  };

  const channels = useInView<HTMLElement>({ threshold: 0.14 });
  const formSection = useInView<HTMLElement>({ threshold: 0.08 });
  const nextSteps = useInView<HTMLElement>({ threshold: 0.14 });
  const services = useInView<HTMLElement>({ threshold: 0.1 });
  const whatsappBand = useInView<HTMLElement>({ threshold: 0.16 });
  const trust = useInView<HTMLElement>({ threshold: 0.12 });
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

  const handlePreselectForForm = (option: string) => {
    setPreselectedService(option);
    const el = document.getElementById('enquiry-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section className="web-hero" aria-labelledby="contact-hero-heading">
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
                  Contact
                </li>
              </ol>
            </nav>

            <h1 id="contact-hero-heading" className="about-hero__title">
              {CONTACT_HERO_LINES.map((line, idx) => (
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
              Have an idea, a business challenge or a project in mind?
              We&apos;d love to hear about it. Tell us what you&apos;re planning,
              and let&apos;s explore how ARJUNA 00AM can help bring it to life.
            </p>

            <div className="web-hero__actions">
              <PrimaryButton href="#enquiry-form">
                Start a Conversation
              </PrimaryButton>
              <SecondaryButton
                href="/services"
                onClick={(event) =>
                  handleInternalLink(event as MouseEvent<HTMLAnchorElement>, '/services')
                }
              >
                Explore Our Services
              </SecondaryButton>
            </div>

            <div className="hero-quick-chips" aria-label="Quick contact options">
              <a
                href={BRAND.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-chip"
              >
                <span>WhatsApp: {BRAND.whatsappDisplay}</span>
                <ArrowUpRight />
              </a>
              <a href={BRAND.emailHref} className="hero-chip">
                <span>{BRAND.email}</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>

          {/* Original collaboration & dialogue SVG composition */}
          <div className="web-hero__visual" aria-hidden="true">
            <InteractivePlate tilt={3.2} parallax={7}>
              <div className="web-plate">
              <svg viewBox="0 0 420 380" fill="none" className="web-plate__svg">
                <g stroke="#EAEAEA" strokeWidth="0.8">
                  <line x1="105" y1="0" x2="105" y2="380" />
                  <line x1="210" y1="0" x2="210" y2="380" />
                  <line x1="315" y1="0" x2="315" y2="380" />
                  <line x1="0" y1="95" x2="420" y2="95" />
                  <line x1="0" y1="190" x2="420" y2="190" />
                  <line x1="0" y1="285" x2="420" y2="285" />
                </g>

                {/* Two intersecting dialogue circles representing collaboration */}
                <circle
                  cx="166"
                  cy="190"
                  r="98"
                  stroke="#171717"
                  strokeWidth="1.25"
                  pathLength={1}
                  className="hero-plate__stroke"
                  style={{ ['--draw-delay' as string]: '280ms' }}
                />
                <circle
                  cx="254"
                  cy="190"
                  r="98"
                  stroke="#171717"
                  strokeOpacity="0.34"
                  strokeWidth="1.15"
                  strokeDasharray="4 6"
                  className="hero-plate__fade"
                  style={{ ['--fade-delay' as string]: '600ms' }}
                />

                {/* Cobalt shared intersection arc */}
                <path
                  d="M210 102A98 98 0 0 1 210 278"
                  stroke="#315EFB"
                  strokeWidth="1.8"
                  pathLength={1}
                  className="hero-plate__accent-stroke"
                />
                <path
                  d="M166 190H254"
                  stroke="#315EFB"
                  strokeWidth="1.2"
                  strokeOpacity="0.7"
                  pathLength={1}
                  className="hero-plate__accent-stroke"
                />

                <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '860ms' }}>
                  <circle cx="166" cy="190" r="4" fill="#171717" />
                  <circle cx="254" cy="190" r="4" fill="#FFFFFF" stroke="#171717" strokeWidth="1.4" />
                  <circle cx="210" cy="190" r="5" fill="#315EFB" className="hero-plate__pulse" />
                  <circle cx="210" cy="190" r="14" stroke="#315EFB" strokeOpacity="0.28" strokeWidth="1" />

                  <text x="44" y="42" className="hero-plate__label">YOUR IDEA</text>
                  <text x="376" y="42" textAnchor="end" className="hero-plate__label">OUR EXECUTION</text>
                  <text x="210" y="340" textAnchor="middle" className="hero-plate__label">
                    COLLABORATION / CONVERSATION
                  </text>
                </g>
              </svg>
              </div>
            </InteractivePlate>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-inner">
            <p className="hero__motto">Listen. Understand. Plan. Build.</p>
            <a
              href="#enquiry-form"
              className="hero__scroll-cue"
              aria-label="Scroll to enquiry form"
            >
              <span>Go to form</span>
              <span className="hero__scroll-track" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Contact Information Cards */}
      <section
        ref={channels.ref}
        className="contact-channels"
        aria-label="Direct contact channels"
      >
        <div className="container">
          <div className="flip-grid flip-grid--2">
            <SpotlightCard
              tilt={2}
              className={`reveal${channels.isInView ? ' is-visible' : ''}`}
            >
              <div className="contact-card">
                <div className="contact-card__top">
                  <span className="contact-card__channel">WhatsApp</span>
                  <a
                    href={BRAND.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card__arrow"
                    aria-label="Open WhatsApp chat"
                  >
                    <ArrowUpRight />
                  </a>
                </div>

                <div className="contact-card__icon-row">
                  <svg viewBox="0 0 28 28" fill="none" className="contact-card__icon" aria-hidden="true">
                    <path
                      d="M5 23L6.8 17.6C5.6 15.8 5 13.7 5.3 11.4C6 6.8 10 3.5 14.6 3.7C19.6 3.9 23.4 8.2 23 13.2C22.6 18 18.6 21.7 13.8 21.7C12.2 21.7 10.7 21.3 9.4 20.5L5 23Z"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                    <path d="M10.5 10.2C11.2 13.2 13.8 15.8 16.8 16.5" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                  <span className="contact-card__label">Let&apos;s Chat</span>
                </div>

                <span className="contact-card__value tabular">
                  {BRAND.whatsappDisplay}
                </span>

                <div className="contact-card__actions">
                  <button
                    type="button"
                    className={`contact-card__copy${copiedChannel === 'phone' ? ' is-copied' : ''}`}
                    onClick={() => handleCopyChannel('phone', BRAND.whatsappDisplay)}
                  >
                    {copiedChannel === 'phone' ? <CheckIcon /> : <CopyIcon />}
                    <span>{copiedChannel === 'phone' ? 'Number copied' : 'Copy number'}</span>
                  </button>

                  <a
                    href={BRAND.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card__open"
                  >
                    <span>Open WhatsApp</span>
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard
              tilt={2}
              className={`reveal${channels.isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '100ms' }}
            >
              <div className="contact-card">
                <div className="contact-card__top">
                  <span className="contact-card__channel">Email</span>
                  <a
                    href={BRAND.emailHref}
                    className="contact-card__arrow"
                    aria-label="Send email"
                  >
                    <ArrowUpRight />
                  </a>
                </div>

                <div className="contact-card__icon-row">
                  <svg viewBox="0 0 28 28" fill="none" className="contact-card__icon" aria-hidden="true">
                    <rect x="3.5" y="6.5" width="21" height="15" stroke="currentColor" strokeWidth="1.25" />
                    <path d="M4 7.5L14 15L24 7.5" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                  <span className="contact-card__label">Send Us an Email</span>
                </div>

                <span className="contact-card__value">{BRAND.email}</span>

                <div className="contact-card__actions">
                  <button
                    type="button"
                    className={`contact-card__copy${copiedChannel === 'email' ? ' is-copied' : ''}`}
                    onClick={() => handleCopyChannel('email', BRAND.email)}
                  >
                    {copiedChannel === 'email' ? <CheckIcon /> : <CopyIcon />}
                    <span>{copiedChannel === 'email' ? 'Email copied' : 'Copy email'}</span>
                  </button>

                  <a href={BRAND.emailHref} className="contact-card__open">
                    <span>Compose email</span>
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 3. Main Contact Form */}
      <section
        id="enquiry-form"
        ref={formSection.ref}
        className="contact-form-section"
        aria-labelledby="enquiry-form-heading"
      >
        <div className="container contact-form__layout">
          <div className={`contact-form__aside reveal${formSection.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">Project Enquiry</p>
            <h2 id="enquiry-form-heading" className="section-heading contact-form__heading">
              Tell Us About Your Project.
            </h2>
            <p className="section-lead">
              Share a few details about your requirements. We&apos;ll use them
              to understand your goals and how we might help.
            </p>

            <div className="contact-form__direct">
              <span className="contact-form__direct-label">Direct Options</span>
              <a href={BRAND.emailHref} className="contact-form__direct-link">
                {BRAND.email}
              </a>
              <a
                href={BRAND.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-form__direct-link tabular"
              >
                WhatsApp: {BRAND.whatsappDisplay}
              </a>
            </div>
          </div>

          <div
            className={`contact-form__wrap reveal${formSection.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <ContactForm preselectedService={preselectedService} />
          </div>
        </div>
      </section>

      {/* 4. What Happens Next? */}
      <section
        ref={nextSteps.ref}
        className="contact-next"
        aria-labelledby="next-steps-heading"
      >
        <div className="container">
          <SectionHeading
            id="next-steps-heading"
            eyebrow="Enquiry Process"
            heading="What happens next?"
            isInView={nextSteps.isInView}
          />

          <ol className="contact-next__grid">
            {ENQUIRY_STEPS.map((step, idx) => (
              <li
                key={step.number}
                className={`contact-next__card reveal${nextSteps.isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${90 + idx * 80}ms` }}
              >
                <span className="contact-next__num tabular">{step.number}.</span>
                <h3 className="contact-next__title">{step.title}</h3>
                <p className="contact-next__desc">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. What Can We Help You Build? */}
      <section
        ref={services.ref}
        className="contact-services"
        aria-labelledby="contact-services-heading"
      >
        <div className="container">
          <SectionHeading
            id="contact-services-heading"
            eyebrow="Capabilities"
            heading="What can we help you build?"
            lead="Explore dedicated service pages where available, or select a focus to pre-fill the enquiry form."
            isInView={services.isInView}
          />

          <div className="contact-services__grid">
            {CONTACT_SERVICE_TILES.map((tile, idx) => {
              const content = (
                <>
                  <div className="contact-tile__top">
                    <ServiceTileIcon iconKey={tile.iconKey} />
                    <span className="contact-tile__arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div>
                    <h3 className="contact-tile__title">{tile.title}</h3>
                    <p className="contact-tile__desc">{tile.description}</p>
                  </div>
                </>
              );

              if (tile.href) {
                return (
                  <a
                    key={tile.id}
                    href={tile.href}
                    className={`contact-tile reveal${services.isInView ? ' is-visible' : ''}`}
                    style={{ ['--reveal-delay' as string]: `${60 + idx * 45}ms` }}
                    onClick={(event) => handleInternalLink(event, tile.href!)}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <button
                  key={tile.id}
                  type="button"
                  className={`contact-tile contact-tile--btn reveal${services.isInView ? ' is-visible' : ''}`}
                  style={{ ['--reveal-delay' as string]: `${60 + idx * 45}ms` }}
                  onClick={() => handlePreselectForForm(tile.formOption!)}
                >
                  {content}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Direct WhatsApp Enquiry Section */}
      <section
        ref={whatsappBand.ref}
        className="contact-whatsapp contact-whatsapp--dark"
        aria-labelledby="whatsapp-cta-heading"
      >
        <div className="container contact-whatsapp__inner">
          <div className={`contact-whatsapp__copy reveal${whatsappBand.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow eyebrow--dark">Direct Message</p>
            <h2 id="whatsapp-cta-heading" className="section-heading">
              Prefer a Quick Conversation?
            </h2>
            <p className="section-lead">
              Skip the form and connect with us directly on WhatsApp to discuss
              your project.
            </p>
          </div>

          <div
            className={`contact-whatsapp__action reveal${whatsappBand.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <PrimaryButton href={BRAND.whatsappBaseUrl} variant="light" external>
              Chat on WhatsApp
            </PrimaryButton>
            <span className="contact-whatsapp__num tabular">
              {BRAND.whatsappDisplay}
            </span>
          </div>
        </div>
      </section>

      {/* 7. Trust-Building Section */}
      <section
        ref={trust.ref}
        className="seo-matters"
        aria-labelledby="trust-heading"
      >
        <div className="container seo-matters__grid">
          <div className={`seo-matters__lead-col reveal${trust.isInView ? ' is-visible' : ''}`}>
            <p className="eyebrow">How We Approach Enquiries</p>
            <h2 id="trust-heading" className="section-heading seo-matters__heading">
              Every Great Project Starts With a Conversation.
            </h2>
            <p className="section-lead">
              No pushy sales scripts—just clear dialogue focused on figuring out
              what makes practical sense for your business.
            </p>
          </div>

          <ol className="seo-matters__list">
            {TRUST_VALUES.map((item, idx) => (
              <li
                key={item.number}
                className={`seo-matters__row reveal${trust.isInView ? ' is-visible' : ''}`}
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

      {/* 8. Frequently Asked Questions */}
      <section
        ref={faq.ref}
        className="web-faq"
        aria-labelledby="contact-faq-heading"
      >
        <div className="container">
          <SectionHeading
            id="contact-faq-heading"
            eyebrow="Frequently Asked Questions"
            heading="Helpful answers before you reach out."
            isInView={faq.isInView}
          />

          <div
            className={`reveal${faq.isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '110ms' }}
          >
            <FaqAccordion items={CONTACT_FAQS} />
          </div>
        </div>
      </section>

      {/* 9. Final CTA Section */}
      <ContactCTA
        selectedService={null}
        onClearService={() => {}}
        eyebrow="Start a Project"
        heading="Have an Idea? Let's Make It Happen."
        lead="Your next digital project could start with one simple conversation. Tell us what you have in mind."
        ctaLabel="Send an Enquiry"
        primaryCtaHref="#enquiry-form"
        primaryCtaExternal={false}
        secondaryCtaLabel="Chat on WhatsApp"
        secondaryCtaHref={BRAND.whatsappBaseUrl}
        secondaryCtaExternal={true}
      />
    </>
  );
}
