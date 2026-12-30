import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { BRAND, NAV_ITEMS } from '../data/brand';
import { NavbarBrandMark } from './NavbarBrandMark';
import {
  ArrowUpRight,
  ChevronDownIcon,
  GmailIcon,
  WhatsAppIcon,
} from './Icons';
import { PrimaryButton } from './PrimaryButton';

interface NavbarProps {
  isScrolled: boolean;
  activeId: string;
  isMenuOpen: boolean;
  isReady?: boolean;
  currentRoute?: string;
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
  isReady = true,
  currentRoute,
  onToggleMenu,
  onCloseMenu,
  onNavigate,
}: NavbarProps) {
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const dropStartRef = useRef<number | null>(null);
  const dropEndRef = useRef<number | null>(null);
  const wasReadyRef = useRef(false);
  const prevRouteRef = useRef<string | undefined>(currentRoute);
  const [openMenu, setOpenMenu] = useState<'services' | 'work' | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [overDark, setOverDark] = useState({ nav: false, cta: false, toggle: false });
  const [isDropping, setIsDropping] = useState(false);
  const [dropKey, setDropKey] = useState(0);

  const currentPath =
    currentRoute !== undefined
      ? currentRoute
      : typeof window !== 'undefined'
        ? window.location.pathname.replace(/\/+$/, '') || '/'
        : '/';

  // Liquid drop-release entrance on initial load (after BrandIntro) and whenever returning to Home
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isReady || prefersReduced) return;

    const justBecameReady = !wasReadyRef.current;
    const returnedHome = prevRouteRef.current !== '/' && currentPath === '/';
    wasReadyRef.current = true;
    prevRouteRef.current = currentPath;

    if (!justBecameReady && !returnedHome) return;

    if (dropStartRef.current !== null) window.clearTimeout(dropStartRef.current);
    if (dropEndRef.current !== null) window.clearTimeout(dropEndRef.current);

    const startDelay = returnedHome && !justBecameReady ? 560 : 60;
    setIsDropping(false);

    dropStartRef.current = window.setTimeout(() => {
      setDropKey((k) => k + 1);
      setIsDropping(true);
      dropEndRef.current = window.setTimeout(() => {
        setIsDropping(false);
      }, 1150);
    }, startDelay);

    return () => {
      if (dropStartRef.current !== null) window.clearTimeout(dropStartRef.current);
      if (dropEndRef.current !== null) window.clearTimeout(dropEndRef.current);
    };
  }, [isReady, currentPath]);

  useEffect(() => {
    const isElementDark = (el: Element | null): boolean => {
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return false;
      const x = Math.min(Math.max(rect.left + rect.width / 2, 1), window.innerWidth - 1);
      const y = Math.min(Math.max(rect.top + rect.height / 2, 1), window.innerHeight - 1);
      const stack = document.elementsFromPoint(x, y);

      for (const node of stack) {
        if (
          node.closest('.nav') ||
          node.closest('.mobile-menu') ||
          node.closest('.scroll-progress') ||
          node.closest('.brand-loader') ||
          node.closest('.brand-intro')
        ) {
          continue;
        }
        const bg = window.getComputedStyle(node).backgroundColor;
        const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (!match) continue;
        const alpha = match[4] !== undefined ? Number(match[4]) : 1;
        if (alpha < 0.5) continue;
        const r = Number(match[1]);
        const g = Number(match[2]);
        const b = Number(match[3]);
        const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        return luminance < 0.45;
      }

      return false;
    };

    let rafId = 0;
    const sample = () => {
      rafId = 0;
      if (isMenuOpen) {
        setOverDark({ nav: false, cta: false, toggle: false });
        return;
      }
      const next = {
        nav: isElementDark(navRef.current),
        cta: isElementDark(ctaRef.current),
        toggle: isElementDark(toggleRef.current),
      };
      setOverDark((prev) =>
        prev.nav === next.nav && prev.cta === next.cta && prev.toggle === next.toggle
          ? prev
          : next
      );
    };

    const scheduleSample = () => {
      if (rafId === 0) rafId = window.requestAnimationFrame(sample);
    };

    scheduleSample();
    const routeTimer = window.setTimeout(scheduleSample, 120);
    window.addEventListener('scroll', scheduleSample, { passive: true });
    window.addEventListener('resize', scheduleSample, { passive: true });

    return () => {
      window.clearTimeout(routeTimer);
      window.removeEventListener('scroll', scheduleSample);
      window.removeEventListener('resize', scheduleSample);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [currentPath, isMenuOpen, isScrolled]);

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
      <header
        className={`nav${isScrolled ? ' is-scrolled' : ''}${isMenuOpen ? ' is-menu-open' : ''}`}
      >
        <div className="container nav__inner">
          <a
            href="/"
            className="brand-logo"
            aria-label="ARJUNA 00AM — Home"
            onClick={(event) => handleLinkClick(event, '/')}
          >
            <NavbarBrandMark />
          </a>

          <div className={`nav__floating${isDropping ? ' is-dropping' : ''}`}>
            <div className="container nav__floating-inner">
              {isDropping && (
                <>
                  <span key={`drop-${dropKey}`} className="nav__drop" aria-hidden="true" />
                  <span key={`ripple-${dropKey}`} className="nav__drop-ripple" aria-hidden="true" />
                </>
              )}
              <div className="nav__spacer" aria-hidden="true" />

              <nav
                ref={navRef}
                className={`nav__center${overDark.nav ? ' is-over-dark' : ''}`}
                aria-label="Primary navigation"
              >
                <ul className="nav__links nav__links--glass">
                  {NAV_ITEMS.map((item, idx) => {
                    if (item.id === 'services' || item.id === 'work') {
                      const menuKey = item.id;
                      const isDropdownOpen = openMenu === menuKey;
                      const isServices = menuKey === 'services';

                      return (
                        <li
                          key={item.id}
                          style={{ ['--item-idx' as string]: idx }}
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
                      <li key={item.id} style={{ ['--item-idx' as string]: idx }}>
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

              <div
                ref={ctaRef}
                className={`nav__actions${overDark.cta ? ' is-over-dark' : ''}`}
              >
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
            </div>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={`nav__toggle${overDark.toggle ? ' is-over-dark' : ''}`}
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
            <a
              href={BRAND.emailHref}
              className="contact-inline-link"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              <GmailIcon className="brand-icon--sm" />
              <span>{BRAND.email}</span>
            </a>
            <a
              href={BRAND.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-inline-link tabular"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              <WhatsAppIcon className="brand-icon--sm" />
              <span>{BRAND.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
