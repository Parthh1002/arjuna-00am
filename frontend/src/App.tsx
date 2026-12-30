import { useCallback, useEffect, useRef, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { BrandIdentitySection } from './components/BrandIdentitySection';
import { BrandIntro } from './components/BrandIntro';
import { BrandLoader } from './components/BrandLoader';
import { BrandStatement } from './components/BrandStatement';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';
import { Founder } from './components/Founder';
import { Hero } from './components/Hero';
import { Industries } from './components/Industries';
import { Navbar } from './components/Navbar';
import { PageTransition } from './components/PageTransition';
import { Process } from './components/Process';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SelectedWork } from './components/SelectedWork';
import { Services } from './components/Services';
import { WhyArjuna } from './components/WhyArjuna';
import { PAGE_META, type ServiceItem } from './data/brand';
import { useRouter } from './hooks/useRouter';
import { useScrollState } from './hooks/useScrollState';
import { AboutPage } from './pages/AboutPage';
import { AiAutomationPage } from './pages/AiAutomationPage';
import { ApplicationDevelopmentPage } from './pages/ApplicationDevelopmentPage';
import { BrandingPage } from './pages/BrandingPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { ContactPage } from './pages/ContactPage';
import { SeoPage } from './pages/SeoPage';
import { ServicesPage } from './pages/ServicesPage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';

const HOME_SECTION_IDS = ['home', 'about', 'services', 'work', 'contact'];
const ROUTE_LOADER_HOLD_MS = 460;
const ROUTE_LOADER_EXIT_MS = 260;

export function App() {
  const { route, navigate } = useRouter();
  const { isScrolled, activeId: scrollActiveId } = useScrollState(HOME_SECTION_IDS);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);

  // Reusable branded route loader state (only triggered on genuine cross-route changes)
  const [loaderPhase, setLoaderPhase] = useState<'idle' | 'active' | 'exiting'>('idle');
  const prevRouteRef = useRef(route);
  const loaderTimersRef = useRef<{ hold: number | null; exit: number | null }>({
    hold: null,
    exit: null,
  });

  const activeId =
    route === '/about'
      ? 'about'
      : route === '/contact'
        ? 'contact'
        : route === '/capabilities'
          ? 'work'
          : route === '/services' ||
              route === '/services/web-development' ||
              route === '/services/application-development' ||
              route === '/services/ai-business-automation' ||
              route === '/services/seo' ||
              route === '/services/graphic-design-branding'
            ? 'services'
            : scrollActiveId;

  useEffect(() => {
    const prevRoute = prevRouteRef.current;
    prevRouteRef.current = route;

    if (prevRoute === route) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || showIntro) return;

    if (loaderTimersRef.current.hold !== null) {
      window.clearTimeout(loaderTimersRef.current.hold);
    }
    if (loaderTimersRef.current.exit !== null) {
      window.clearTimeout(loaderTimersRef.current.exit);
    }

    setLoaderPhase('active');

    loaderTimersRef.current.hold = window.setTimeout(() => {
      setLoaderPhase('exiting');
      loaderTimersRef.current.exit = window.setTimeout(() => {
        setLoaderPhase('idle');
      }, ROUTE_LOADER_EXIT_MS);
    }, ROUTE_LOADER_HOLD_MS);
  }, [route, showIntro]);

  useEffect(() => {
    const timers = loaderTimersRef.current;
    return () => {
      if (timers.hold !== null) window.clearTimeout(timers.hold);
      if (timers.exit !== null) window.clearTimeout(timers.exit);
    };
  }, []);

  useEffect(() => {
    const meta =
      route === '/about'
        ? PAGE_META.about
        : route === '/capabilities'
          ? PAGE_META.capabilities
          : route === '/services'
            ? PAGE_META.services
            : route === '/services/web-development'
              ? PAGE_META.webDevelopment
              : route === '/services/application-development'
                ? PAGE_META.applicationDevelopment
                : route === '/services/ai-business-automation'
                  ? PAGE_META.aiAutomation
                  : route === '/services/seo'
                    ? PAGE_META.seo
                    : route === '/services/graphic-design-branding'
                      ? PAGE_META.branding
                      : route === '/contact'
                        ? PAGE_META.contact
                        : PAGE_META.home;

    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }

    const configuredOrigin = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, '');
    if (configuredOrigin) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `${configuredOrigin}${route}`);
    }
  }, [route]);

  const handleToggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleSelectService = useCallback((service: ServiceItem) => {
    setSelectedService(service);
  }, []);

  const handleClearService = useCallback(() => {
    setSelectedService(null);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <BrandIntro onComplete={handleIntroComplete} />}

      <BrandLoader
        active={loaderPhase === 'active'}
        exiting={loaderPhase === 'exiting'}
      />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <ScrollProgressBar />

      <Navbar
        isScrolled={isScrolled}
        activeId={activeId}
        isMenuOpen={isMenuOpen}
        isReady={!showIntro}
        currentRoute={route}
        onToggleMenu={handleToggleMenu}
        onCloseMenu={handleCloseMenu}
        onNavigate={navigate}
      />

      <main id="main-content">
        <PageTransition key={route}>
          {route === '/about' ? (
            <AboutPage
              selectedService={selectedService}
              onSelectService={handleSelectService}
              onClearService={handleClearService}
              onNavigate={navigate}
            />
          ) : route === '/capabilities' ? (
            <CapabilitiesPage onNavigate={navigate} />
          ) : route === '/services' ? (
            <ServicesPage
              selectedService={selectedService}
              onSelectService={handleSelectService}
              onClearService={handleClearService}
              onNavigate={navigate}
            />
          ) : route === '/services/web-development' ? (
            <WebDevelopmentPage
              selectedService={selectedService}
              onSelectService={handleSelectService}
              onClearService={handleClearService}
              onNavigate={navigate}
            />
          ) : route === '/services/application-development' ? (
            <ApplicationDevelopmentPage
              selectedService={selectedService}
              onSelectService={handleSelectService}
              onClearService={handleClearService}
              onNavigate={navigate}
            />
          ) : route === '/services/ai-business-automation' ? (
            <AiAutomationPage
              selectedService={selectedService}
              onSelectService={handleSelectService}
              onClearService={handleClearService}
              onNavigate={navigate}
            />
          ) : route === '/services/seo' ? (
            <SeoPage
              selectedService={selectedService}
              onSelectService={handleSelectService}
              onClearService={handleClearService}
              onNavigate={navigate}
            />
          ) : route === '/services/graphic-design-branding' ? (
            <BrandingPage
              selectedService={selectedService}
              onSelectService={handleSelectService}
              onClearService={handleClearService}
              onNavigate={navigate}
            />
          ) : route === '/contact' ? (
            <ContactPage onNavigate={navigate} />
          ) : (
            <>
              <Hero />
              <BrandStatement />
              <Services
                onSelectService={handleSelectService}
                onNavigate={navigate}
              />
              <SelectedWork onNavigate={navigate} />
              <WhyArjuna />
              <Industries />
              <Process />
              <Founder />
              <BrandIdentitySection />
              <ContactCTA
                selectedService={selectedService}
                onClearService={handleClearService}
              />
            </>
          )}
        </PageTransition>
      </main>

      <Footer onNavigate={navigate} />

      <BackToTop />
    </>
  );
}

export default App;
