interface BrandLogoProps {
  className?: string;
}

/**
 * Authoritative ARJUNA 00AM brand logo.
 * Renders the untouched original asset verbatim without cropping, filters, or redrawing.
 */
export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <img
      src="/brand/arjuna-00am-logo.jpg"
      alt="ARJUNA 00AM — Dream. Code. Create."
      width={2000}
      height={1500}
      className={className ? `brand-logo__img ${className}` : 'brand-logo__img'}
      decoding="sync"
    />
  );
}
