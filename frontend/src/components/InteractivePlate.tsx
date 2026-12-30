import type { ReactNode } from 'react';
import { usePointerSurface } from '../hooks/useInteractiveMotion';

interface InteractivePlateProps {
  children: ReactNode;
  className?: string;
  tilt?: number;
  parallax?: number;
  dark?: boolean;
}

/**
 * Gives architectural SVG plates gentle 3D perspective depth, pointer parallax,
 * and a refined monochrome/cobalt ambient sheen on desktop without distorting SVGs.
 */
export function InteractivePlate({
  children,
  className,
  tilt = 3.2,
  parallax = 7,
  dark = false,
}: InteractivePlateProps) {
  const ref = usePointerSurface<HTMLDivElement>({ tilt, parallax });

  const classes = [
    'interactive-plate',
    dark ? 'interactive-plate--dark' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} className={classes}>
      <div className="interactive-plate__stage">
        <div className="interactive-plate__glow" aria-hidden="true" />
        <div className="interactive-plate__inner">{children}</div>
      </div>
    </div>
  );
}
