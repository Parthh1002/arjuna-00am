import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { BRAND, NAV_ITEMS } from '../data/brand';
import { NavbarBrandMark } from './NavbarBrandMark';
import { ArrowUpRight, ChevronDownIcon } from './Icons';
import { PrimaryButton } from './PrimaryButton';

interface NavbarProps {
  isScrolled: boolean;
  activeId: string;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onNavigate?: (href: string) => void;
}

const SERVICE_MENU_LINKS = [
  {
    label: 'Services Overview',
    desc: 'All five core agency divisions',
    href: '/services',
  },
  {
    label: 'Web Development',
    desc: 'Websites, e-commerce & web apps',
    href: '/services/web-development',
  },
  {
    label: 'Application Development',
    desc: 'Android apps & custom software',
    href: '/services/application-development',
  },
  {
    label: 'AI & Business Automation',
    desc: 'Chatbots, RAG & workflows',
    href: '/services/ai-business-automation',
  },
  {
    label: 'SEO Services',
    desc: 'Technical, on-page & local SEO',
    href: '/services/seo',
  },
  {
    label: 'Graphic Design & Branding',
    desc: 'Logos, identities & print systems',
    href: '/services/graphic-design-branding',
  },
] as const;

const WORK_MENU_LINKS = [
  {
    label: 'Selected Work',
    desc: 'Verified releases archive',
    href: '/#work',
  },
  {
    label: 'Capabilities & Approach',
    desc: 'What we can create & how we work',
    href: '/capabilities',
  },
] as const;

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
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [openMenu, setOpenMenu] = useState<'services' | 'work' | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const currentPath =
    typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/';

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpenMenu(null);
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
    if (!openMenu) return;

    const onDocClick = (event: Event) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
      }
    };

    document.addEventListener('pointerdown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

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
            <NavbarBrandMark />
          </a>

          <nav ref={navRef} className="nav__center" aria-label="Primary navigation">
            <ul className="nav__links nav__links--glass">
              {NAV_ITEMS.map((item) => {
                if (item.id === 'services' || item.id === 'work') {
                  const menuKey = item.id;
                  const isDropdownOpen = openMenu === menuKey;
                  const isServices = menuKey === 'services';

                  return (
                    <li
                      key={item.id}
                      className={`nav__link-wrap${isDropdownOpen ? ' is-open' : ''}`}
                      onMouseEnter={() => {
                        clearCloseTimer();
                        setOpenMenu(menuKey);
                      }}
                      onMouseLeave={scheduleClose}
                    >
                      <a
                        href={item.href}
                        className={`nav__link nav__link--has-menu${activeId === item.id ? ' is-active' : ''}`}
                        aria-current={activeId === item.id ? 'page' : undefined}
                        aria-haspopup="menu"
                        aria-expanded={isDropdownOpen}
                        onClick={(event) => handleLinkClick(event, item.href)}
                        onKeyDown={(event) => {
                          if (event.key === 'ArrowDown') {
                            event.preventDefault();
                            setOpenMenu(menuKey);
                          }
                        }}
                      >
                        <span>{item.label}</span>
                        <ChevronDownIcon className="nav__chevron" />
                      </a>

                      <div
                        className={`nav__dropdown${isServices ? ' nav__dropdown--wide' : ''}`}
                        role="menu"
                        aria-label={isServices ? 'Services menu' : 'Work & capabilities menu'}
                      >
                        {isServices && (
                          <div className="nav__dropdown-header">
                            <span>ARJUNA 00AM Disciplines</span>
                            <span>06 Pages</span>
                          </div>
                        )}

                        {(isServices ? SERVICE_MENU_LINKS : WORK_MENU_LINKS).map((sub) => (
                          <a
                            key={sub.href}
                            href={sub.href}
                            role="menuitem"
                            className={`nav__dropdown-item${currentPath === sub.href ? ' is-current' : ''}`}
                            onClick={(event) => handleLinkClick(event, sub.href)}
                          >
                            <span className="nav__dropdown-text">
                              <span className="nav__dropdown-title">{sub.label}</span>
                              <span className="nav__dropdown-desc">{sub.desc}</span>
                            </span>
                            <ArrowUpRight className="nav__dropdown-arrow" />
                          </a>
                        ))}

                        {isServices && (
                          <a
                            href="/capabilities"
                            role="menuitem"
                            className="nav__dropdown-footer"
                            onClick={(event) => handleLinkClick(event, '/capabilities')}
                          >
                            <span>Explore Capabilities &amp; Creative Approach</span>
                            <ArrowUpRight />
                          </a>
                        )}
                      </div>
                    </li>
                  );
                }

                return (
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
                );
              })}
            </ul>
          </nav>

          <div className="nav__actions">
            <PrimaryButton
              href="#contact"
              className="nav__cta nav__cta--pill"
              onClick={(event) =>
                handleLinkClick(event as MouseEvent<HTMLAnchorElement>, '#contact')
              }
            >
              Start a Project
            </PrimaryButton>
          </div>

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
            {NAV_ITEMS.map((item, idx) => {
              if (item.id === 'services') {
                return (
                  <li key={item.id} className="mobile-menu__row">
                    <div className="mobile-menu__row-bar">
                      <a
                        href={item.href}
                        className={`mobile-menu__link${activeId === item.id ? ' is-active' : ''}`}
                        style={{ ['--item-delay' as string]: `${idx * 45}ms`, flex: 1 }}
                        tabIndex={isMenuOpen ? 0 : -1}
                        onClick={(event) => handleLinkClick(event, item.href)}
                      >
                        <span>{item.label}</span>
                        <span className="mobile-menu__index">0{idx + 1}</span>
                      </a>
                      <button
                        type="button"
                        className="mobile-menu__expand"
                        aria-label={
                          mobileServicesOpen
                            ? 'Collapse services submenu'
                            : 'Expand services submenu'
                        }
                        aria-expanded={mobileServicesOpen}
                        tabIndex={isMenuOpen ? 0 : -1}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                      >
                        <ChevronDownIcon />
                      </button>
                    </div>

                    <div className={`mobile-menu__sub${mobileServicesOpen ? ' is-open' : ''}`}>
                      <div className="mobile-menu__sub-inner">
                        {SERVICE_MENU_LINKS.map((sub) => (
                          <a
                            key={sub.href}
                            href={sub.href}
                            className={`mobile-menu__sub-link${currentPath === sub.href ? ' is-active' : ''}`}
                            tabIndex={isMenuOpen && mobileServicesOpen ? 0 : -1}
                            onClick={(event) => handleLinkClick(event, sub.href)}
                          >
                            <span>{sub.label}</span>
                            <ArrowUpRight />
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.id} className="mobile-menu__row">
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
              );
            })}

            <li className="mobile-menu__row">
              <a
                href="/capabilities"
                className={`mobile-menu__link${currentPath === '/capabilities' ? ' is-active' : ''}`}
                style={{ ['--item-delay' as string]: '225ms' }}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={(event) => handleLinkClick(event, '/capabilities')}
              >
                <span>Capabilities</span>
                <span className="mobile-menu__index">06</span>
              </a>
            </li>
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
