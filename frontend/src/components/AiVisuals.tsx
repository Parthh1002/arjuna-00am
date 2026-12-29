import type { AiOffering } from '../data/aiAutomation';

/** Original abstract interconnected AI topology & workflow SVG for the hero. */
export function AiHeroPlate() {
  return (
    <div className="web-plate" aria-hidden="true">
      <svg viewBox="0 0 420 400" fill="none" className="web-plate__svg">
        {/* Drafting coordinate grid */}
        <g stroke="#EAEAEA" strokeWidth="0.8">
          <line x1="105" y1="0" x2="105" y2="400" />
          <line x1="210" y1="0" x2="210" y2="400" />
          <line x1="315" y1="0" x2="315" y2="400" />
          <line x1="0" y1="100" x2="420" y2="100" />
          <line x1="0" y1="200" x2="420" y2="200" />
          <line x1="0" y1="300" x2="420" y2="300" />
        </g>

        {/* Orbital reasoning rings */}
        <circle
          cx="210"
          cy="196"
          r="128"
          stroke="#DCDCD8"
          strokeWidth="0.9"
          strokeDasharray="3 6"
          className="hero-plate__fade"
          style={{ ['--fade-delay' as string]: '460ms' }}
        />
        <circle
          cx="210"
          cy="196"
          r="76"
          stroke="#171717"
          strokeOpacity="0.2"
          strokeWidth="1"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '360ms' }}
        />

        {/* Interconnected neural / workflow vectors */}
        <g>
          <path
            d="M72 118L154 146L210 196"
            stroke="#171717"
            strokeOpacity="0.45"
            strokeWidth="1.15"
            pathLength={1}
            className="hero-plate__stroke"
            style={{ ['--draw-delay' as string]: '300ms' }}
          />
          <path
            d="M72 276L154 246L210 196"
            stroke="#171717"
            strokeOpacity="0.45"
            strokeWidth="1.15"
            pathLength={1}
            className="hero-plate__stroke"
            style={{ ['--draw-delay' as string]: '380ms' }}
          />
          <path
            d="M210 196L286 132H348"
            stroke="#315EFB"
            strokeWidth="1.7"
            pathLength={1}
            className="hero-plate__accent-stroke"
          />
          <path
            d="M210 196L286 260H348"
            stroke="#171717"
            strokeOpacity="0.45"
            strokeWidth="1.15"
            pathLength={1}
            className="hero-plate__stroke"
            style={{ ['--draw-delay' as string]: '520ms' }}
          />
          <line
            x1="154"
            y1="146"
            x2="154"
            y2="246"
            stroke="#D4D4D0"
            strokeWidth="0.95"
            strokeDasharray="3 4"
          />
          <line
            x1="286"
            y1="132"
            x2="286"
            y2="260"
            stroke="#D4D4D0"
            strokeWidth="0.95"
            strokeDasharray="3 4"
          />
        </g>

        {/* Input / source panels */}
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '660ms' }}>
          <rect x="44" y="100" width="56" height="36" fill="#FFFFFF" stroke="#171717" strokeWidth="1.15" />
          <line x1="54" y1="114" x2="88" y2="114" stroke="#D4D4D0" strokeWidth="1" />
          <line x1="54" y1="122" x2="78" y2="122" stroke="#D4D4D0" strokeWidth="1" />

          <rect x="44" y="258" width="56" height="36" fill="#FFFFFF" stroke="#171717" strokeWidth="1.15" />
          <line x1="54" y1="272" x2="88" y2="272" stroke="#D4D4D0" strokeWidth="1" />
          <line x1="54" y1="280" x2="78" y2="280" stroke="#D4D4D0" strokeWidth="1" />
        </g>

        {/* Output nodes */}
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '760ms' }}>
          <rect x="322" y="114" width="54" height="36" fill="#FFFFFF" stroke="#315EFB" strokeWidth="1.35" />
          <circle cx="349" cy="132" r="4" fill="#315EFB" />

          <rect x="322" y="242" width="54" height="36" fill="#FFFFFF" stroke="#171717" strokeWidth="1.15" />
          <line x1="334" y1="260" x2="364" y2="260" stroke="#171717" strokeWidth="1.2" />
        </g>

        {/* Central orchestration core */}
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '820ms' }}>
          <polygon
            points="210,162 244,196 210,230 176,196"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="1.4"
          />
          <circle cx="210" cy="196" r="14" stroke="#315EFB" strokeOpacity="0.3" strokeWidth="1" className="ai-core-pulse" />
          <circle cx="210" cy="196" r="5" fill="#315EFB" />

          <circle cx="154" cy="146" r="3.5" fill="#171717" />
          <circle cx="154" cy="246" r="3.5" fill="#FFFFFF" stroke="#171717" strokeWidth="1.3" />
          <circle cx="286" cy="132" r="3.5" fill="#315EFB" />
          <circle cx="286" cy="260" r="3.5" fill="#171717" />

          <text x="44" y="42" className="hero-plate__label">INPUT / KNOWLEDGE</text>
          <text x="376" y="42" textAnchor="end" className="hero-plate__label">AUTOMATED FLOW</text>
          <text x="210" y="366" textAnchor="middle" className="hero-plate__label">
            INTELLIGENCE / ORCHESTRATION
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Six distinct architectural SVG compositions for each AI & Automation offering. */
export function AiOfferingPlate({
  plateKey,
  number,
}: {
  plateKey: AiOffering['key'];
  number: string;
}) {
  return (
    <div className="service-plate" aria-hidden="true">
      <div className="service-plate__meta">
        <span>CAPABILITY / {number}</span>
        <span>
          {plateKey === 'chatbots' && 'CONVERSATIONAL FLOW'}
          {plateKey === 'automation' && 'WORKFLOW PIPELINE'}
          {plateKey === 'integration' && 'API ORCHESTRATION'}
          {plateKey === 'rag' && 'KNOWLEDGE RETRIEVAL'}
          {plateKey === 'analytics' && 'DATA EXTRACTION'}
          {plateKey === 'platforms' && 'INTELLIGENT SYSTEM'}
        </span>
      </div>

      <div className="service-plate__canvas">
        {plateKey === 'chatbots' && (
          <svg viewBox="0 0 360 220" fill="none" className="service-plate__svg">
            <rect x="28" y="34" width="164" height="44" stroke="#171717" strokeWidth="1.2" fill="#FFFFFF" />
            <line x1="46" y1="52" x2="152" y2="52" stroke="#171717" strokeWidth="1.15" />
            <line x1="46" y1="62" x2="120" y2="62" stroke="#D4D4D0" strokeWidth="1" />

            <path d="M110 78V110H150" stroke="#315EFB" strokeWidth="1.3" />
            <rect x="150" y="92" width="182" height="58" stroke="#315EFB" strokeWidth="1.3" fill="#FFFFFF" />
            <circle cx="174" cy="121" r="9" stroke="#315EFB" strokeWidth="1.2" />
            <circle cx="174" cy="121" r="3" fill="#315EFB" />
            <line x1="194" y1="114" x2="310" y2="114" stroke="#171717" strokeWidth="1.15" />
            <line x1="194" y1="126" x2="278" y2="126" stroke="#D4D4D0" strokeWidth="1" />

            <rect x="28" y="162" width="102" height="30" stroke="#D4D4D0" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="130" y1="177" x2="240" y2="177" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="240" y1="177" x2="240" y2="150" stroke="#171717" strokeOpacity="0.4" strokeWidth="1" />
            <circle cx="240" cy="177" r="3" fill="#171717" />
          </svg>
        )}

        {plateKey === 'automation' && (
          <svg viewBox="0 0 360 220" fill="none" className="service-plate__svg">
            <line x1="56" y1="110" x2="304" y2="110" stroke="#EAEAEA" strokeWidth="1" />
            <rect x="24" y="84" width="60" height="52" stroke="#171717" strokeWidth="1.2" fill="#FFFFFF" />
            <path d="M84 110H122" stroke="#171717" strokeWidth="1.25" />
            <polygon points="152,78 184,110 152,142 120,110" stroke="#315EFB" strokeWidth="1.35" fill="#FFFFFF" />
            <path d="M184 110H222V64H256" stroke="#315EFB" strokeWidth="1.3" />
            <path d="M184 110H222V156H256" stroke="#171717" strokeOpacity="0.45" strokeWidth="1.15" />
            <rect x="256" y="42" width="80" height="44" stroke="#315EFB" strokeWidth="1.3" fill="#FFFFFF" />
            <rect x="256" y="134" width="80" height="44" stroke="#171717" strokeWidth="1.15" fill="#FFFFFF" />
            <circle cx="54" cy="110" r="4" fill="#171717" />
            <circle cx="152" cy="110" r="4.5" fill="#315EFB" />
            <circle cx="296" cy="64" r="3.5" fill="#315EFB" />
            <circle cx="296" cy="156" r="3.5" fill="#171717" />
          </svg>
        )}

        {plateKey === 'integration' && (
          <svg viewBox="0 0 360 220" fill="none" className="service-plate__svg">
            <rect x="30" y="34" width="118" height="152" stroke="#171717" strokeWidth="1.25" fill="#FFFFFF" />
            <line x1="30" y1="62" x2="148" y2="62" stroke="#EAEAEA" strokeWidth="1" />
            <line x1="46" y1="88" x2="132" y2="88" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="46" y1="106" x2="112" y2="106" stroke="#D4D4D0" strokeWidth="1" />
            <rect x="46" y="128" width="86" height="36" stroke="#315EFB" strokeWidth="1.25" />

            <line x1="148" y1="110" x2="212" y2="110" stroke="#315EFB" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="180" cy="110" r="5" fill="#315EFB" />

            <rect x="212" y="48" width="118" height="44" stroke="#171717" strokeWidth="1.15" fill="#FFFFFF" />
            <rect x="212" y="128" width="118" height="44" stroke="#171717" strokeWidth="1.15" fill="#FFFFFF" />
            <path d="M180 110V70H212" stroke="#171717" strokeOpacity="0.4" strokeWidth="1.1" />
            <path d="M180 110V150H212" stroke="#171717" strokeOpacity="0.4" strokeWidth="1.1" />
            <circle cx="232" cy="70" r="3" fill="#171717" />
            <circle cx="232" cy="150" r="3" fill="#315EFB" />
          </svg>
        )}

        {plateKey === 'rag' && (
          <svg viewBox="0 0 360 220" fill="none" className="service-plate__svg">
            {/* Stacked source documents */}
            <rect x="24" y="54" width="68" height="92" stroke="#D4D4D0" strokeWidth="1" fill="#F7F7F5" />
            <rect x="34" y="64" width="68" height="92" stroke="#171717" strokeWidth="1.2" fill="#FFFFFF" />
            <line x1="46" y1="88" x2="88" y2="88" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="46" y1="100" x2="80" y2="100" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="46" y1="112" x2="86" y2="112" stroke="#315EFB" strokeWidth="1.3" />

            {/* Retrieval vector */}
            <path d="M102 110H148" stroke="#315EFB" strokeWidth="1.4" />
            <circle cx="180" cy="110" r="32" stroke="#171717" strokeWidth="1.2" fill="#FFFFFF" />
            <circle cx="172" cy="100" r="3" fill="#315EFB" />
            <circle cx="189" cy="106" r="3" fill="#171717" />
            <circle cx="178" cy="122" r="3" fill="#315EFB" />
            <line x1="172" y1="100" x2="189" y2="106" stroke="#D4D4D0" strokeWidth="0.9" />
            <line x1="189" y1="106" x2="178" y2="122" stroke="#D4D4D0" strokeWidth="0.9" />

            {/* Context-grounded output */}
            <path d="M212 110H248" stroke="#315EFB" strokeWidth="1.4" />
            <rect x="248" y="64" width="88" height="92" stroke="#315EFB" strokeWidth="1.3" fill="#FFFFFF" />
            <line x1="264" y1="90" x2="320" y2="90" stroke="#171717" strokeWidth="1.2" />
            <line x1="264" y1="104" x2="312" y2="104" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="264" y1="118" x2="302" y2="118" stroke="#D4D4D0" strokeWidth="1" />
            <rect x="264" y="132" width="26" height="6" fill="#315EFB" />
          </svg>
        )}

        {plateKey === 'analytics' && (
          <svg viewBox="0 0 360 220" fill="none" className="service-plate__svg">
            <rect x="28" y="34" width="304" height="152" stroke="#171717" strokeWidth="1.2" fill="#FFFFFF" />
            <line x1="28" y1="68" x2="332" y2="68" stroke="#EAEAEA" strokeWidth="1" />
            <line x1="130" y1="34" x2="130" y2="186" stroke="#EAEAEA" strokeWidth="1" />
            <line x1="230" y1="34" x2="230" y2="186" stroke="#EAEAEA" strokeWidth="1" />
            <line x1="28" y1="108" x2="332" y2="108" stroke="#EAEAEA" strokeWidth="1" />
            <line x1="28" y1="148" x2="332" y2="148" stroke="#EAEAEA" strokeWidth="1" />

            <line x1="48" y1="88" x2="104" y2="88" stroke="#171717" strokeWidth="1.4" />
            <line x1="150" y1="88" x2="206" y2="88" stroke="#315EFB" strokeWidth="1.6" />
            <line x1="250" y1="88" x2="308" y2="88" stroke="#D4D4D0" strokeWidth="1.2" />

            <line x1="48" y1="128" x2="94" y2="128" stroke="#D4D4D0" strokeWidth="1.2" />
            <rect x="150" y="122" width="52" height="12" fill="#315EFB" fillOpacity="0.16" stroke="#315EFB" strokeWidth="1.1" />
            <line x1="250" y1="128" x2="296" y2="128" stroke="#171717" strokeWidth="1.4" />

            <line x1="48" y1="168" x2="108" y2="168" stroke="#171717" strokeWidth="1.2" />
            <line x1="150" y1="168" x2="196" y2="168" stroke="#D4D4D0" strokeWidth="1.2" />
            <circle cx="280" cy="168" r="5" fill="#315EFB" />
          </svg>
        )}

        {plateKey === 'platforms' && (
          <svg viewBox="0 0 360 220" fill="none" className="service-plate__svg">
            <rect x="52" y="26" width="256" height="168" stroke="#171717" strokeWidth="1.25" fill="#FFFFFF" />
            <rect x="52" y="26" width="58" height="168" fill="#F7F7F5" stroke="#EAEAEA" strokeWidth="1" />
            <circle cx="81" cy="54" r="6" fill="#315EFB" />
            <line x1="68" y1="82" x2="94" y2="82" stroke="#D4D4D0" strokeWidth="1.2" />
            <line x1="68" y1="100" x2="94" y2="100" stroke="#D4D4D0" strokeWidth="1.2" />
            <line x1="68" y1="118" x2="94" y2="118" stroke="#171717" strokeWidth="1.2" />

            <rect x="130" y="48" width="156" height="44" stroke="#315EFB" strokeWidth="1.25" />
            <line x1="146" y1="66" x2="240" y2="66" stroke="#171717" strokeWidth="1.1" />
            <line x1="146" y1="76" x2="210" y2="76" stroke="#D4D4D0" strokeWidth="1" />

            <rect x="130" y="108" width="72" height="64" stroke="#D4D4D0" strokeWidth="1" />
            <rect x="214" y="108" width="72" height="64" stroke="#171717" strokeOpacity="0.4" strokeWidth="1" />
            <path d="M144 156L164 136L176 146L188 128" stroke="#315EFB" strokeWidth="1.4" />
            <circle cx="250" cy="140" r="14" stroke="#171717" strokeWidth="1.1" />
            <circle cx="250" cy="140" r="3.5" fill="#315EFB" />
          </svg>
        )}
      </div>
    </div>
  );
}
