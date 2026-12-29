import { useEffect, useRef, type MouseEvent } from 'react';
import { BRAND, NAV_ITEMS } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { PrimaryButton } from './PrimaryButton';

interface NavbarProps {
  isScrolled: boolean;
  activeId: string;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onNavigate?: (href: string) => void;
}

export function Navbar({
  isScrolled,
  activeId,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onNavigate,
}: NavbarProps) {
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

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
      onCloseMenu();
      return;
    }

    event.preventDefault();
    onCloseMenu();
    onNavigate(href);
  };

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMenu();
        toggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen, onCloseMenu]);

  return (
    <>
      <header className={`nav${isScrolled || isMenuOpen ? ' is-scrolled' : ''}`}>
        <div className="container nav__inner">
          <a
            href="/"
            className="brand-logo"
            aria-label="ARJUNA 00AM — Home"
            onClick={(event) => handleLinkClick(event, '/')}
          >
            <BrandLogo />
          </a>

          <nav className="nav__right" aria-label="Primary navigation">
            <ul className="nav__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav__link${activeId === item.id ? ' is-active' : ''}`}
                    aria-current={activeId === item.id ? 'page' : undefined}
                    onClick={(event) => handleLinkClick(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <PrimaryButton
              href="#contact"
              className="nav__cta"
              onClick={(event) =>
                handleLinkClick(event as MouseEvent<HTMLAnchorElement>, '#contact')
              }
            >
              Start a Project
            </PrimaryButton>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={onToggleMenu}
          >
            <span className="nav__toggle-box" aria-hidden="true">
              <span className="nav__toggle-line" />
              <span className="nav__toggle-line" />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-menu${isMenuOpen ? ' is-open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="mobile-menu__links">
            {NAV_ITEMS.map((item, idx) => (
              <li key={item.id}>
                <a
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  className={`mobile-menu__link${activeId === item.id ? ' is-active' : ''}`}
                  style={{ ['--item-delay' as string]: `${idx * 45}ms` }}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={(event) => handleLinkClick(event, item.href)}
                >
                  <span>{item.label}</span>
                  <span className="mobile-menu__index">0{idx + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu__footer">
          <PrimaryButton
            href="#contact"
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={(event) =>
              handleLinkClick(event as MouseEvent<HTMLAnchorElement>, '#contact')
            }
          >
            Start a Project
          </PrimaryButton>
          <div className="mobile-menu__meta">
            <a href={BRAND.emailHref} tabIndex={isMenuOpen ? 0 : -1}>
              {BRAND.email}
            </a>
            <a
              href={BRAND.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              WhatsApp: {BRAND.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
