import type { MouseEvent } from 'react';
import { BRAND } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { AnimatedLogo } from './AnimatedLogo';
import {
  ArrowUp,
  ArrowUpRight,
  GlobeIcon,
  GmailIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './Icons';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

const FOOTER_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Contact', href: '/contact' },
] as const;

const FOOTER_SERVICE_LINKS = [
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Application Development', href: '/services/application-development' },
  { label: 'AI & Business Automation', href: '/services/ai-business-automation' },
  { label: 'SEO Services', href: '/services/seo' },
  { label: 'Graphic Design & Branding', href: '/services/graphic-design-branding' },
] as const;

/**
 * Grand editorial closing footer anchored by the complete untouched ARJUNA 00AM logo,
 * bold responsive brand statement, choreographed scroll reveals, animated hairline divider,
 * verified navigation/services/contact/social links, and minimal copyright signature.
 */
export function Footer({ onNavigate }: FooterProps) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.08 });
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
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

  return (
    <footer
      ref={ref}
      className={`footer footer--grand${isInView ? ' is-visible' : ''}`}
      aria-label="Site footer"
    >
      <div className="container">
        {/* Tier A: Monumental Brand Signature + Statement */}
        <div className="footer-grand__hero">
          <div
            className={`footer-grand__brand-stage reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '120ms' }}
          >
            <a
              href="/"
              className="footer-grand__logo-link"
              aria-label="ARJUNA 00AM — Home"
              onClick={(event) => handleLinkClick(event, '/')}
            >
              <AnimatedLogo variant="footer" />
            </a>
            <p className="footer-grand__positioning">
              Digital technology and creative solutions built with clarity,
              precision, and long-term purpose.
            </p>
          </div>

          <div className="footer-grand__statement-col">
            <span
              className={`footer-grand__eyebrow reveal${isInView ? ' is-visible' : ''}`}
            >
              {BRAND.name} / Next Chapter
            </span>

            <h2 className="footer-grand__statement">
              <span className={`reveal-mask${isInView ? ' is-visible' : ''}`}>
                <span
                  className="reveal-mask__inner"
                  style={{ ['--reveal-delay' as string]: '40ms' }}
                >
                  LET&apos;S BUILD SOMETHING
                </span>
              </span>
              <span className={`reveal-mask${isInView ? ' is-visible' : ''}`}>
                <span
                  className="reveal-mask__inner footer-grand__statement-accent"
                  style={{ ['--reveal-delay' as string]: '140ms' }}
                >
                  EXTRAORDINARY.
                </span>
              </span>
            </h2>

            <div
              className={`footer-grand__actions reveal${isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: '220ms' }}
            >
              <PrimaryButton
                href="/contact"
                onClick={(event) =>
                  handleLinkClick(event as MouseEvent<HTMLAnchorElement>, '/contact')
                }
              >
                Start a Project
              </PrimaryButton>
              <SecondaryButton href={BRAND.whatsappBaseUrl} variant="text" external>
                <WhatsAppIcon className="brand-icon--sm" />
                Chat on WhatsApp
              </SecondaryButton>
            </div>
          </div>
        </div>

        {/* Tier B: Animated Hairline Divider */}
        <span className="footer-grand__divider" aria-hidden="true" />

        {/* Tier C: Balanced Staggered Columns */}
        <div className="footer-grand__grid">
          <div
            className={`footer-grand__col reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '180ms' }}
          >
            <h3 className="footer__heading">Navigation</h3>
            <ul className="footer__list">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="footer__link"
                    onClick={(event) => handleLinkClick(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`footer-grand__col reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '250ms' }}
          >
            <h3 className="footer__heading">Services</h3>
            <ul className="footer__list">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="footer__link"
                    onClick={(event) => handleLinkClick(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`footer-grand__col reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '320ms' }}
          >
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__list">
              <li>
                <a href={BRAND.emailHref} className="footer__link contact-inline-link">
                  <GmailIcon className="brand-icon--sm" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappBaseUrl}
                  className="footer__link contact-inline-link tabular"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="brand-icon--sm" />
                  <span>{BRAND.whatsappDisplay}</span>
                  <ArrowUpRight />
                </a>
              </li>
            </ul>
          </div>

          <div
            className={`footer-grand__col reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '390ms' }}
          >
            <h3 className="footer__heading">Connect</h3>
            <ul className="footer__list">
              <li>
                <a
                  href={BRAND.founder.linkedinUrl}
                  className="footer__link contact-inline-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon className="brand-icon--sm" />
                  <span>LinkedIn</span>
                  <ArrowUpRight />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.founder.portfolioUrl}
                  className="footer__link contact-inline-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GlobeIcon className="brand-icon--sm" />
                  <span>Personal Portfolio</span>
                  <ArrowUpRight />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Tier D: Minimal Copyright Signature Bar */}
        <div
          className={`footer-grand__bottom reveal${isInView ? ' is-visible' : ''}`}
          style={{ ['--reveal-delay' as string]: '460ms' }}
        >
          <p className="footer-grand__copy">
            &copy; {currentYear} {BRAND.name}. ALL RIGHTS RESERVED.
          </p>
          <span className="footer-grand__signature" aria-hidden="true">
            DREAM. CODE. CREATE.
          </span>
          <button
            type="button"
            className="footer__back-top"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

export { Footer as PremiumFooter };
