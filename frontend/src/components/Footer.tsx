import type { MouseEvent } from 'react';
import { BRAND, NAV_ITEMS } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { ArrowUp, ArrowUpRight } from './Icons';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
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
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <a
              href="/"
              className="brand-logo footer__logo"
              aria-label="ARJUNA 00AM — Home"
              onClick={(event) => handleLinkClick(event, '/')}
            >
              <BrandLogo />
            </a>
            <p className="footer__tagline">{BRAND.tagline}</p>
            <p className="footer__positioning">
              Digital technology and creative solutions built with clarity and
              purpose.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Navigation</h3>
            <ul className="footer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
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

          <div>
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__list">
              <li>
                <a href={BRAND.emailHref} className="footer__link">
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappBaseUrl}
                  className="footer__link tabular"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {BRAND.whatsappDisplay}
                  <ArrowUpRight />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Connect</h3>
            <ul className="footer__list">
              <li>
                <a
                  href={BRAND.founder.linkedinUrl}
                  className="footer__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.founder.portfolioUrl}
                  className="footer__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Personal Portfolio
                  <ArrowUpRight />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {currentYear} {BRAND.name}. All rights reserved.</p>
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
