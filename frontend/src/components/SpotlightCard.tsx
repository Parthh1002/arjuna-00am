import type { CSSProperties, ReactNode } from 'react';
import { usePointerSurface } from '../hooks/useInteractiveMotion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tilt?: number;
  corners?: boolean;
  dark?: boolean;
  style?: CSSProperties;
}

/**
 * Editorial card surface with subtle desktop pointer-tracking radial sheen,
 * optional restrained 3D tilt, and precision corner crosshair brackets.
 */
export function SpotlightCard({
  children,
  className,
  tilt = 2.6,
  corners = true,
  dark = false,
  style,
}: SpotlightCardProps) {
  const ref = usePointerSurface<HTMLDivElement>({ tilt });

  const classes = [
    'spot-card',
    dark ? 'spot-card--dark' : '',
    corners ? 'spot-card--corners' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} className={classes} style={style}>
      {corners && (
        <>
          <span className="spot-card__corner spot-card__corner--tl" aria-hidden="true" />
          <span className="spot-card__corner spot-card__corner--tr" aria-hidden="true" />
          <span className="spot-card__corner spot-card__corner--bl" aria-hidden="true" />
          <span className="spot-card__corner spot-card__corner--br" aria-hidden="true" />
        </>
      )}
      <div className="spot-card__sheen" aria-hidden="true" />
      <div className="spot-card__body">{children}</div>
    </div>
  );
}
