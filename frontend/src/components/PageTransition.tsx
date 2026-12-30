import type { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Lightweight, non-blocking editorial route transition.
 * Plays an instant cobalt hairline sweep + subtle content settle without hiding content behind loaders.
 */
export function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <div className={className ? `page-transition ${className}` : 'page-transition'}>
      <span className="page-transition__sweep" aria-hidden="true" />
      {children}
    </div>
  );
}
