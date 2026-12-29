import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | '/'
  | '/about'
  | '/capabilities'
  | '/services'
  | '/services/web-development'
  | '/services/application-development'
  | '/services/ai-business-automation'
  | '/services/seo'
  | '/services/graphic-design-branding'
  | '/contact';

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/about') return '/about';
  if (cleaned === '/capabilities') return '/capabilities';
  if (cleaned === '/services') return '/services';
  if (cleaned === '/services/web-development') return '/services/web-development';
  if (cleaned === '/services/application-development') {
    return '/services/application-development';
  }
  if (cleaned === '/services/ai-business-automation') {
    return '/services/ai-business-automation';
  }
  if (cleaned === '/services/seo') return '/services/seo';
  if (cleaned === '/services/graphic-design-branding') {
    return '/services/graphic-design-branding';
  }
  if (cleaned === '/contact') return '/contact';
  return '/';
}

export function useRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  const scrollToTarget = useCallback((hash: string) => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const id = hash.replace(/^#/, '');
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setRoute(next);
      scrollToTarget(window.location.hash);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToTarget]);

  const navigate = useCallback(
    (target: string) => {
      if (target.startsWith('#')) {
        if (window.location.hash !== target) {
          window.history.pushState(null, '', `${route}${target}`);
        }
        scrollToTarget(target);
        return;
      }

      const [rawPath, rawHash] = target.split('#');
      const nextRoute = normalizePath(rawPath || '/');
      const hash = rawHash ? `#${rawHash}` : '';
      const nextUrl = `${nextRoute}${hash}`;

      if (nextRoute === route) {
        if (window.location.hash !== hash) {
          window.history.pushState(null, '', nextUrl);
        }
        if (hash) {
          scrollToTarget(hash);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      window.history.pushState(null, '', nextUrl);
      setRoute(nextRoute);
      scrollToTarget(hash);
    },
    [route, scrollToTarget]
  );

  return { route, navigate };
}
