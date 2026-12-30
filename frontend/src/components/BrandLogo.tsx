interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

/**
 * Authoritative ARJUNA 00AM brand logo (dead outer white margin trimmed for bold crisp display).
 * Original artwork pixels remain 100% untouched—zero redrawing, filters, or distortion.
 */
export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <img
      src="/brand/arjuna-00am-logo-tight.webp"
      alt="ARJUNA 00AM — Dream. Code. Create."
      width={1112}
      height={892}
      className={className ? `brand-logo__img ${className}` : 'brand-logo__img'}
      decoding="sync"
      loading="eager"
      fetchPriority={priority ? 'high' : undefined}
    />
  );
}
