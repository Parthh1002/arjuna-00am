/**
 * Pure abstract architectural drafting plate for the Hero section.
 * Uses geometric arcs, precision grid axes, and coordinate ticks—never recreating the brand logo.
 */
export function HeroGraphic() {
  return (
    <div className="hero-plate" aria-hidden="true">
      <svg
        className="hero-plate__svg"
        viewBox="0 0 440 490"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle 8px-proportioned drafting grid */}
        <g stroke="#EAEAEA" strokeWidth="0.8">
          <line x1="110" y1="0" x2="110" y2="490" />
          <line x1="220" y1="0" x2="220" y2="490" />
          <line x1="330" y1="0" x2="330" y2="490" />
          <line x1="0" y1="122" x2="440" y2="122" />
          <line x1="0" y1="245" x2="440" y2="245" />
          <line x1="0" y1="368" x2="440" y2="368" />
        </g>

        {/* Outer circular precision arc */}
        <circle
          cx="220"
          cy="245"
          r="156"
          stroke="#DFDFDB"
          strokeWidth="0.95"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '260ms' }}
        />

        {/* Inner concentric geometry */}
        <circle
          cx="220"
          cy="245"
          r="112"
          stroke="#171717"
          strokeOpacity="0.16"
          strokeWidth="0.9"
          strokeDasharray="3 6"
          className="hero-plate__fade"
          style={{ ['--fade-delay' as string]: '600ms' }}
        />

        <circle
          cx="220"
          cy="245"
          r="64"
          stroke="#171717"
          strokeWidth="1.2"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '480ms' }}
        />

        {/* Tilted architectural frame square */}
        <rect
          x="130"
          y="155"
          width="180"
          height="180"
          stroke="#171717"
          strokeOpacity="0.22"
          strokeWidth="0.95"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '380ms' }}
        />

        {/* Primary diagonal & cardinal construction axes */}
        <line
          x1="44"
          y1="421"
          x2="396"
          y2="69"
          stroke="#E4E4E0"
          strokeWidth="0.9"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '440ms' }}
        />
        <line
          x1="76"
          y1="101"
          x2="364"
          y2="389"
          stroke="#ECECE8"
          strokeWidth="0.85"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '540ms' }}
        />
        <line
          x1="64"
          y1="245"
          x2="376"
          y2="245"
          stroke="#171717"
          strokeOpacity="0.28"
          strokeWidth="0.9"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '660ms' }}
        />
        <line
          x1="220"
          y1="72"
          x2="220"
          y2="418"
          stroke="#171717"
          strokeOpacity="0.28"
          strokeWidth="0.9"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '700ms' }}
        />

        {/* Highlighted cobalt quadrant arc */}
        <path
          d="M220 89A156 156 0 0 1 355 167"
          stroke="#315EFB"
          strokeWidth="1.8"
          strokeLinecap="square"
          pathLength={1}
          className="hero-plate__accent-stroke"
        />

        {/* Secondary cobalt datum line */}
        <line
          x1="220"
          y1="245"
          x2="355"
          y2="167"
          stroke="#315EFB"
          strokeWidth="1"
          strokeOpacity="0.7"
          pathLength={1}
          className="hero-plate__accent-stroke"
        />

        {/* Subtle orbiting indicator point along outer compass circle */}
        <g className="hero-plate__orbit hero-plate__fade" style={{ ['--fade-delay' as string]: '980ms' }}>
          <circle cx="220" cy="89" r="3.5" fill="#171717" />
          <circle cx="220" cy="89" r="7" stroke="#171717" strokeOpacity="0.2" strokeWidth="0.8" />
        </g>

        {/* Central precision cobalt origin node */}
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '900ms' }}>
          <circle cx="220" cy="245" r="14" stroke="#315EFB" strokeOpacity="0.24" strokeWidth="0.9" />
          <circle cx="220" cy="245" r="4.5" fill="#315EFB" className="hero-plate__pulse" />
        </g>

        {/* Technical intersection nodes */}
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '860ms' }}>
          <rect x="127.5" y="152.5" width="5" height="5" fill="#FFFFFF" stroke="#171717" strokeWidth="1.1" />
          <rect x="307.5" y="152.5" width="5" height="5" fill="#FFFFFF" stroke="#171717" strokeWidth="1.1" />
          <rect x="127.5" y="332.5" width="5" height="5" fill="#FFFFFF" stroke="#171717" strokeWidth="1.1" />
          <rect x="307.5" y="332.5" width="5" height="5" fill="#FFFFFF" stroke="#171717" strokeWidth="1.1" />
          <circle cx="355" cy="167" r="3.5" fill="#315EFB" />
        </g>

        {/* Corner registration ticks */}
        <g stroke="#171717" strokeWidth="0.9" className="hero-plate__fade" style={{ ['--fade-delay' as string]: '560ms' }}>
          <line x1="20" y1="24" x2="32" y2="24" />
          <line x1="26" y1="18" x2="26" y2="30" />
          <line x1="408" y1="466" x2="420" y2="466" />
          <line x1="414" y1="460" x2="414" y2="472" />
        </g>

        {/* Architectural typography coordinates */}
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '940ms' }}>
          <text x="42" y="28" className="hero-plate__label">
            00.00 / AM
          </text>
          <text x="398" y="28" textAnchor="end" className="hero-plate__label">
            PLATE 01
          </text>
          <text x="26" y="469" className="hero-plate__label">
            UNIT 08PX
          </text>
          <text x="398" y="469" textAnchor="end" className="hero-plate__label">
            X 440 · Y 490
          </text>
        </g>
      </svg>
    </div>
  );
}
