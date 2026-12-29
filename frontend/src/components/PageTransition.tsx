import type { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle editorial page-mount transition respecting prefers-reduced-motion.
 * Wrap page content inside <main> so sticky Navbar positioning stays unaffected.
 */
export function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <div className={className ? `page-transition ${className}` : 'page-transition'}>
      {children}
    </div>
  );
}
