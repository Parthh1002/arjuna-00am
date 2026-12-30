import type { ServiceDivisionDetail } from '../data/brand';

interface ServicePlateProps {
  plateKey: ServiceDivisionDetail['plateKey'];
  indexNumber: string;
}

const PHOTO_PLATES: Partial<
  Record<
    ServiceDivisionDetail['plateKey'],
    { src: string; alt: string; label: string; dark?: boolean }
  >
> = {
  web: {
    src: '/visuals/service-web.webp',
    alt: 'Modular frosted-glass web architecture 3D visual',
    label: '3D SYSTEM / WEB',
  },
  ai: {
    src: '/visuals/service-ai.webp',
    alt: 'Precision AI neural core and orbital rings 3D visual',
    label: '3D CORE / AI',
    dark: true,
  },
  maintenance: {
    src: '/visuals/service-maintenance.webp',
    alt: 'Precision concentric gimbal rings representing continuous reliability',
    label: '3D SYSTEM / SUPPORT',
  },
};

/**
 * Showcases photorealistic 3D studio renders where available, paired with
 * bespoke precision architectural SVG diagrams for App Dev & Social Media.
 */
export function ServicePlate({ plateKey, indexNumber }: ServicePlateProps) {
  const photo = PHOTO_PLATES[plateKey];

  if (photo) {
    return (
      <div
        className={`service-plate service-plate--photo${photo.dark ? ' service-plate--photo-dark' : ''}`}
      >
        <div className="service-plate__meta">
          <span>DIVISION / {indexNumber}</span>
          <span>{photo.label}</span>
        </div>
        <img
          src={photo.src}
          alt={photo.alt}
          width={1200}
          height={900}
          loading="lazy"
          className="service-plate__photo"
        />
      </div>
    );
  }

  return (
    <div className="service-plate" aria-hidden="true">
      <div className="service-plate__meta">
        <span>DIVISION / {indexNumber}</span>
        <span>
          {plateKey === 'app' && 'MODULAR BUILD'}
          {plateKey === 'social' && 'CADENCE MATRIX'}
        </span>
      </div>

      <div className="service-plate__canvas">
        {plateKey === 'app' && (
          <svg viewBox="0 0 360 280" fill="none" className="service-plate__svg">
            <rect x="148" y="34" width="136" height="218" stroke="#D4D4D0" strokeWidth="1" strokeDasharray="3 5" />
            <rect x="86" y="24" width="136" height="232" stroke="#171717" strokeWidth="1.25" fill="#FFFFFF" />
            <line x1="130" y1="38" x2="178" y2="38" stroke="#171717" strokeOpacity="0.4" strokeWidth="1.2" />
            <rect x="104" y="58" width="100" height="44" stroke="#171717" strokeOpacity="0.3" strokeWidth="1" />
            <circle cx="122" cy="80" r="9" stroke="#315EFB" strokeWidth="1.25" />
            <line x1="140" y1="74" x2="190" y2="74" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="140" y1="86" x2="174" y2="86" stroke="#D4D4D0" strokeWidth="1" />
            <rect x="104" y="116" width="45" height="62" stroke="#D4D4D0" strokeWidth="1" />
            <rect x="159" y="116" width="45" height="62" stroke="#171717" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="181.5" cy="147" r="3.5" fill="#315EFB" />
            <line x1="104" y1="196" x2="204" y2="196" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="104" y1="208" x2="180" y2="208" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="104" y1="234" x2="204" y2="234" stroke="#EAEAEA" strokeWidth="1" />
            <rect x="104" y="230" width="22" height="8" fill="#171717" />
            <rect x="143" y="230" width="22" height="8" stroke="#D4D4D0" strokeWidth="0.9" />
            <rect x="182" y="230" width="22" height="8" stroke="#D4D4D0" strokeWidth="0.9" />
            <path d="M222 104H260V128" stroke="#315EFB" strokeWidth="1.2" />
            <circle cx="260" cy="128" r="3.5" fill="#315EFB" />
            <circle cx="260" cy="168" r="3.5" stroke="#171717" strokeWidth="1.1" fill="#FFFFFF" />
            <line x1="222" y1="168" x2="256" y2="168" stroke="#171717" strokeOpacity="0.35" strokeWidth="1" />
          </svg>
        )}

        {plateKey === 'social' && (
          <svg viewBox="0 0 360 280" fill="none" className="service-plate__svg">
            <g stroke="#D4D4D0" strokeWidth="1">
              <rect x="44" y="42" width="60" height="58" />
              <rect x="114" y="42" width="60" height="58" stroke="#171717" />
              <rect x="184" y="42" width="60" height="58" />
              <rect x="254" y="42" width="60" height="58" />
              <rect x="44" y="110" width="60" height="58" />
              <rect x="114" y="110" width="60" height="58" />
              <rect x="184" y="110" width="60" height="58" stroke="#315EFB" strokeWidth="1.35" />
              <rect x="254" y="110" width="60" height="58" />
              <rect x="44" y="178" width="60" height="58" stroke="#171717" />
              <rect x="114" y="178" width="60" height="58" />
              <rect x="184" y="178" width="60" height="58" />
              <rect x="254" y="178" width="60" height="58" stroke="#171717" />
            </g>
            <line x1="126" y1="71" x2="162" y2="71" stroke="#171717" strokeWidth="1.4" />
            <circle cx="214" cy="139" r="10" stroke="#315EFB" strokeWidth="1.25" />
            <circle cx="214" cy="139" r="3" fill="#315EFB" />
            <line x1="56" y1="207" x2="92" y2="207" stroke="#171717" strokeWidth="1.2" />
            <line x1="266" y1="207" x2="302" y2="207" stroke="#171717" strokeWidth="1.2" />
            <rect x="266" y="190" width="12" height="6" fill="#315EFB" />
            <path d="M144 71L214 139L284 207" stroke="#315EFB" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="3 4" />
            <path d="M74 207L144 71" stroke="#171717" strokeWidth="0.85" strokeOpacity="0.22" strokeDasharray="3 4" />
          </svg>
        )}
      </div>
    </div>
  );
}
