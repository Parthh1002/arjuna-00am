import { BrandLogo } from './BrandLogo';

export type AnimatedLogoVariant = 'navbar' | 'signature' | 'footer' | 'loader';

interface AnimatedLogoProps {
  variant?: AnimatedLogoVariant;
  className?: string;
  priority?: boolean;
}

/**
 * Refined presentation wrapper around the untouched official ARJUNA 00AM logo.
 * Adds gentle container scale, translucent light-sweep sheen, and subtle underline
 * accent on hover—never filtering, cropping, or distorting the original artwork.
 */
export function AnimatedLogo({
  variant = 'navbar',
  className,
  priority = false,
}: AnimatedLogoProps) {
  const classes = [
    'animated-logo',
    `animated-logo--${variant}`,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <BrandLogo priority={priority} className={`animated-logo__img--${variant}`} />
      <span className="animated-logo__sheen" aria-hidden="true" />
      {(variant === 'navbar' || variant === 'footer') && (
        <span className="animated-logo__rule" aria-hidden="true" />
      )}
    </span>
  );
}
