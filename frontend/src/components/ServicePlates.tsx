import type { ServiceDivisionDetail } from '../data/brand';

interface ServicePlateProps {
  plateKey: ServiceDivisionDetail['plateKey'];
  indexNumber: string;
}

/**
 * Bespoke image-free architectural SVG compositions for each service division.
 * Follows the locked ARJUNA 00AM hairline drafting aesthetic.
 */
export function ServicePlate({ plateKey, indexNumber }: ServicePlateProps) {
  return (
    <div className="service-plate" aria-hidden="true">
      <div className="service-plate__meta">
        <span>DIVISION / {indexNumber}</span>
        <span>
          {plateKey === 'web' && 'LAYOUT SYSTEM'}
          {plateKey === 'app' && 'MODULAR BUILD'}
          {plateKey === 'ai' && 'FLOW TOPOLOGY'}
          {plateKey === 'social' && 'CADENCE MATRIX'}
          {plateKey === 'maintenance' && 'CONTINUITY ARC'}
        </span>
      </div>

      <div className="service-plate__canvas">
        {plateKey === 'web' && (
          <svg viewBox="0 0 360 280" fill="none" className="service-plate__svg">
            {/* Outer architectural viewport frame */}
            <rect x="28" y="30" width="304" height="220" stroke="#171717" strokeWidth="1.2" />
            <line x1="28" y1="62" x2="332" y2="62" stroke="#D4D4D0" strokeWidth="0.95" />
            <circle cx="46" cy="46" r="3" fill="#171717" />
            <circle cx="60" cy="46" r="3" stroke="#171717" strokeOpacity="0.4" strokeWidth="1" />
            <circle cx="74" cy="46" r="3" stroke="#171717" strokeOpacity="0.4" strokeWidth="1" />
            <line x1="242" y1="46" x2="314" y2="46" stroke="#315EFB" strokeWidth="1.6" />

            {/* Asymmetric editorial wireframe grid */}
            <line x1="146" y1="62" x2="146" y2="250" stroke="#EAEAEA" strokeWidth="1" />
            <line x1="238" y1="62" x2="238" y2="250" stroke="#EAEAEA" strokeWidth="1" />
            <rect x="46" y="84" width="144" height="10" stroke="#171717" strokeWidth="1" />
            <rect x="46" y="106" width="108" height="10" stroke="#171717" strokeOpacity="0.45" strokeWidth="1" />
            <line x1="46" y1="138" x2="178" y2="138" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="46" y1="150" x2="152" y2="150" stroke="#D4D4D0" strokeWidth="1" />
            <rect x="46" y="176" width="54" height="18" stroke="#315EFB" strokeWidth="1.25" />

            {/* Right composition block */}
            <rect x="212" y="84" width="102" height="110" stroke="#D4D4D0" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="263" cy="139" r="34" stroke="#171717" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="212" y1="194" x2="314" y2="84" stroke="#EAEAEA" strokeWidth="0.9" />
            <circle cx="263" cy="139" r="3.5" fill="#315EFB" />

            {/* Bottom structural bands */}
            <line x1="28" y1="214" x2="332" y2="214" stroke="#EAEAEA" strokeWidth="0.95" />
            <rect x="46" y="226" width="76" height="8" stroke="#D4D4D0" strokeWidth="0.9" />
            <rect x="142" y="226" width="76" height="8" stroke="#D4D4D0" strokeWidth="0.9" />
            <rect x="238" y="226" width="76" height="8" stroke="#D4D4D0" strokeWidth="0.9" />
          </svg>
        )}

        {plateKey === 'app' && (
          <svg viewBox="0 0 360 280" fill="none" className="service-plate__svg">
            {/* Layered precision device frames */}
            <rect x="148" y="34" width="136" height="218" stroke="#D4D4D0" strokeWidth="1" strokeDasharray="3 5" />
            <rect x="86" y="24" width="136" height="232" stroke="#171717" strokeWidth="1.25" fill="#FFFFFF" />
            <line x1="130" y1="38" x2="178" y2="38" stroke="#171717" strokeOpacity="0.4" strokeWidth="1.2" />

            {/* Modular internal screen structure */}
            <rect x="104" y="58" width="100" height="44" stroke="#171717" strokeOpacity="0.3" strokeWidth="1" />
            <circle cx="122" cy="80" r="9" stroke="#315EFB" strokeWidth="1.25" />
            <line x1="140" y1="74" x2="190" y2="74" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="140" y1="86" x2="174" y2="86" stroke="#D4D4D0" strokeWidth="1" />

            <rect x="104" y="116" width="45" height="62" stroke="#D4D4D0" strokeWidth="1" />
            <rect x="159" y="116" width="45" height="62" stroke="#171717" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="181.5" cy="147" r="3.5" fill="#315EFB" />

            <line x1="104" y1="196" x2="204" y2="196" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="104" y1="208" x2="180" y2="208" stroke="#D4D4D0" strokeWidth="1" />

            {/* Bottom bar & external signal arcs */}
            <line x1="104" y1="234" x2="204" y2="234" stroke="#EAEAEA" strokeWidth="1" />
            <rect x="104" y="230" width="22" height="8" fill="#171717" />
            <rect x="143" y="230" width="22" height="8" stroke="#D4D4D0" strokeWidth="0.9" />
            <rect x="182" y="230" width="22" height="8" stroke="#D4D4D0" strokeWidth="0.9" />

            {/* API connector lines to background layer */}
            <path d="M222 104H260V128" stroke="#315EFB" strokeWidth="1.2" />
            <circle cx="260" cy="128" r="3.5" fill="#315EFB" />
            <circle cx="260" cy="168" r="3.5" stroke="#171717" strokeWidth="1.1" fill="#FFFFFF" />
            <line x1="222" y1="168" x2="256" y2="168" stroke="#171717" strokeOpacity="0.35" strokeWidth="1" />
          </svg>
        )}

        {plateKey === 'ai' && (
          <svg viewBox="0 0 360 280" fill="none" className="service-plate__svg">
            {/* Background guide grid */}
            <circle cx="180" cy="140" r="108" stroke="#EAEAEA" strokeWidth="1" strokeDasharray="3 6" />
            <circle cx="180" cy="140" r="64" stroke="#EAEAEA" strokeWidth="0.9" />

            {/* Orthogonal + diagonal workflow vectors */}
            <path d="M56 88H126L180 140" stroke="#171717" strokeOpacity="0.38" strokeWidth="1.1" />
            <path d="M56 192H126L180 140" stroke="#171717" strokeOpacity="0.38" strokeWidth="1.1" />
            <path d="M180 140L234 88H304" stroke="#315EFB" strokeWidth="1.4" />
            <path d="M180 140L234 192H304" stroke="#171717" strokeOpacity="0.38" strokeWidth="1.1" />
            <line x1="180" y1="42" x2="180" y2="238" stroke="#EAEAEA" strokeWidth="0.9" />

            {/* Input nodes */}
            <rect x="42" y="74" width="28" height="28" stroke="#171717" strokeWidth="1.2" fill="#FFFFFF" />
            <rect x="42" y="178" width="28" height="28" stroke="#171717" strokeWidth="1.2" fill="#FFFFFF" />
            <circle cx="56" cy="88" r="3" fill="#171717" />
            <circle cx="56" cy="192" r="3" fill="#171717" />

            {/* Central decision / orchestration node */}
            <polygon points="180,104 216,140 180,176 144,140" stroke="#171717" strokeWidth="1.35" fill="#FFFFFF" />
            <circle cx="180" cy="140" r="14" stroke="#315EFB" strokeWidth="1.1" strokeOpacity="0.35" />
            <circle cx="180" cy="140" r="4.5" fill="#315EFB" />

            {/* Output nodes */}
            <rect x="290" y="74" width="28" height="28" stroke="#315EFB" strokeWidth="1.35" fill="#FFFFFF" />
            <circle cx="304" cy="88" r="3.5" fill="#315EFB" />
            <rect x="290" y="178" width="28" height="28" stroke="#171717" strokeWidth="1.2" fill="#FFFFFF" />
            <circle cx="304" cy="192" r="3" stroke="#171717" strokeWidth="1.1" />

            {/* Vertical anchor dots */}
            <circle cx="180" cy="42" r="3" fill="#D4D4D0" />
            <circle cx="180" cy="238" r="3" fill="#D4D4D0" />
          </svg>
        )}

        {plateKey === 'social' && (
          <svg viewBox="0 0 360 280" fill="none" className="service-plate__svg">
            {/* Editorial content calendar matrix (4 x 3) */}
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

            {/* Scheduled cadence markers */}
            <line x1="126" y1="71" x2="162" y2="71" stroke="#171717" strokeWidth="1.4" />
            <circle cx="214" cy="139" r="10" stroke="#315EFB" strokeWidth="1.25" />
            <circle cx="214" cy="139" r="3" fill="#315EFB" />
            <line x1="56" y1="207" x2="92" y2="207" stroke="#171717" strokeWidth="1.2" />
            <line x1="266" y1="207" x2="302" y2="207" stroke="#171717" strokeWidth="1.2" />
            <rect x="266" y="190" width="12" height="6" fill="#315EFB" />

            {/* Subtle rhythm axis connecting planned milestones */}
            <path d="M144 71L214 139L284 207" stroke="#315EFB" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="3 4" />
            <path d="M74 207L144 71" stroke="#171717" strokeWidth="0.85" strokeOpacity="0.22" strokeDasharray="3 4" />
          </svg>
        )}

        {plateKey === 'maintenance' && (
          <svg viewBox="0 0 360 280" fill="none" className="service-plate__svg">
            {/* Calibrated concentric stability rings */}
            <circle cx="180" cy="140" r="106" stroke="#EAEAEA" strokeWidth="1" />
            <circle cx="180" cy="140" r="82" stroke="#D4D4D0" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="180" cy="140" r="56" stroke="#171717" strokeWidth="1.15" />
            <circle cx="180" cy="140" r="28" stroke="#171717" strokeOpacity="0.4" strokeWidth="1" />

            {/* Cobalt continuity arc */}
            <path d="M180 34A106 106 0 0 1 286 140" stroke="#315EFB" strokeWidth="1.75" strokeLinecap="square" />
            <path d="M180 246A106 106 0 0 1 74 140" stroke="#171717" strokeWidth="1.35" strokeLinecap="square" />

            {/* Precision crosshairs */}
            <line x1="56" y1="140" x2="304" y2="140" stroke="#EAEAEA" strokeWidth="0.9" />
            <line x1="180" y1="16" x2="180" y2="264" stroke="#EAEAEA" strokeWidth="0.9" />

            {/* Cardinal calibration ticks */}
            <line x1="180" y1="24" x2="180" y2="42" stroke="#171717" strokeWidth="1.2" />
            <line x1="180" y1="238" x2="180" y2="256" stroke="#171717" strokeWidth="1.2" />
            <line x1="64" y1="140" x2="82" y2="140" stroke="#171717" strokeWidth="1.2" />
            <line x1="278" y1="140" x2="296" y2="140" stroke="#171717" strokeWidth="1.2" />

            {/* Core anchor node */}
            <circle cx="180" cy="140" r="4.5" fill="#315EFB" />
            <circle cx="286" cy="140" r="3.5" fill="#315EFB" />
            <circle cx="74" cy="140" r="3.5" fill="#171717" />
          </svg>
        )}
      </div>
    </div>
  );
}
