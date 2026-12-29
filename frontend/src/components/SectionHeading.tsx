interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  heading: string;
  lead?: string;
  isInView?: boolean;
  eyebrowAccent?: boolean;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  heading,
  lead,
  isInView = true,
  eyebrowAccent = false,
  className,
}: SectionHeadingProps) {
  const headerClass = [
    'section-header',
    lead ? '' : 'section-header--single',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={headerClass}>
      <div className={`section-header__stack reveal${isInView ? ' is-visible' : ''}`}>
        <p className={`eyebrow${eyebrowAccent ? ' eyebrow--accent' : ''}`}>{eyebrow}</p>
        <h2 id={id} className="section-heading">
          {heading}
        </h2>
      </div>

      {lead && (
        <p
          className={`section-lead reveal${isInView ? ' is-visible' : ''}`}
          style={{ ['--reveal-delay' as string]: '110ms' }}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
