import { useEffect, useState } from 'react';
import type { BrandingServiceCard } from '../data/brandingServices';

/** Original studio specimen collage representing logo grids, typography, palettes, packaging, and social layouts. */
export function BrandingHeroPlate() {
  return (
    <div className="brand-hero-plate" aria-hidden="true">
      <div className="brand-hero-plate__top">
        <span>STUDIO SPECIMEN / 00</span>
        <span>VISUAL SYSTEMS</span>
      </div>

      <div className="brand-hero-plate__grid">
        {/* Logo exploration grid tile */}
        <div className="specimen-tile specimen-tile--logo">
          <span className="specimen-tile__label">MARK GRID</span>
          <svg viewBox="0 0 140 96" fill="none" className="specimen-tile__svg">
            <circle cx="70" cy="48" r="34" stroke="#EAEAEA" strokeWidth="0.9" />
            <line x1="20" y1="48" x2="120" y2="48" stroke="#EAEAEA" strokeWidth="0.9" />
            <line x1="70" y1="8" x2="70" y2="88" stroke="#EAEAEA" strokeWidth="0.9" />
            <circle cx="58" cy="48" r="18" stroke="#171717" strokeWidth="1.4" />
            <rect x="70" y="30" width="24" height="36" stroke="#315EFB" strokeWidth="1.4" />
          </svg>
        </div>

        {/* Typography specimen tile */}
        <div className="specimen-tile specimen-tile--type">
          <span className="specimen-tile__label">TYPE</span>
          <span className="specimen-tile__aa">Aa</span>
          <span className="specimen-tile__meta">Manrope / Inter</span>
        </div>

        {/* Color palette swatch tile */}
        <div className="specimen-tile specimen-tile--swatches">
          <span className="specimen-tile__label">PALETTE</span>
          <div className="specimen-swatches">
            <span className="specimen-swatch" style={{ background: '#171717' }} />
            <span className="specimen-swatch" style={{ background: '#315EFB' }} />
            <span className="specimen-swatch" style={{ background: '#737373' }} />
            <span className="specimen-swatch" style={{ background: '#EAEAEA' }} />
            <span className="specimen-swatch specimen-swatch--light" style={{ background: '#F7F7F5' }} />
          </div>
        </div>

        {/* Social creative & packaging wireframe tile */}
        <div className="specimen-tile specimen-tile--apps">
          <span className="specimen-tile__label">TOUCHPOINTS</span>
          <svg viewBox="0 0 220 76" fill="none" className="specimen-tile__svg">
            {/* Social post square */}
            <rect x="6" y="10" width="56" height="56" stroke="#171717" strokeWidth="1.15" />
            <circle cx="24" cy="28" r="7" stroke="#315EFB" strokeWidth="1.15" />
            <line x1="14" y1="48" x2="52" y2="48" stroke="#D4D4D0" strokeWidth="1" />
            <line x1="14" y1="56" x2="40" y2="56" stroke="#D4D4D0" strokeWidth="1" />

            {/* Business card */}
            <rect x="78" y="22" width="66" height="44" stroke="#171717" strokeWidth="1.15" fill="#F7F7F5" />
            <line x1="88" y1="36" x2="118" y2="36" stroke="#171717" strokeWidth="1.2" />
            <line x1="88" y1="44" x2="128" y2="44" stroke="#A3A39E" strokeWidth="0.9" />
            <circle cx="132" cy="34" r="3" fill="#315EFB" />

            {/* Packaging box label */}
            <rect x="160" y="10" width="52" height="56" stroke="#171717" strokeWidth="1.15" />
            <line x1="160" y1="22" x2="212" y2="22" stroke="#D4D4D0" strokeWidth="0.9" />
            <rect x="172" y="34" width="28" height="18" stroke="#315EFB" strokeWidth="1.1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/** Unique geometric SVG glyph per creative service card. */
export function BrandingCardGlyph({ cardKey }: { cardKey: BrandingServiceCard['key'] }) {
  switch (cardKey) {
    case 'logo':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <circle cx="14" cy="18" r="8" stroke="currentColor" strokeWidth="1.25" />
          <rect x="18" y="10" width="12" height="16" stroke="#315EFB" strokeWidth="1.35" />
          <circle cx="18" cy="18" r="2" fill="currentColor" />
        </svg>
      );
    case 'identity':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <rect x="4" y="6" width="12" height="24" stroke="currentColor" strokeWidth="1.25" />
          <rect x="16" y="6" width="8" height="12" fill="#315EFB" fillOpacity="0.18" stroke="#315EFB" strokeWidth="1.25" />
          <rect x="24" y="6" width="8" height="12" stroke="currentColor" strokeWidth="1.25" />
          <rect x="16" y="18" width="16" height="12" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'social':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <rect x="5" y="7" width="18" height="22" stroke="currentColor" strokeWidth="1.25" />
          <path d="M23 11H30V25H23" stroke="#315EFB" strokeWidth="1.25" />
          <line x1="9" y1="21" x2="19" y2="21" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="14" cy="14" r="3" stroke="#315EFB" strokeWidth="1.25" />
        </svg>
      );
    case 'marketing':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <rect x="4" y="7" width="28" height="22" stroke="currentColor" strokeWidth="1.25" />
          <path d="M10 23L17 13L22 19L26 14" stroke="#315EFB" strokeWidth="1.4" />
          <line x1="8" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'print':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <rect x="4" y="11" width="22" height="14" stroke="currentColor" strokeWidth="1.25" fill="#FFFFFF" />
          <rect x="10" y="7" width="22" height="14" stroke="#315EFB" strokeWidth="1.15" strokeDasharray="3 3" />
          <line x1="8" y1="16" x2="18" y2="16" stroke="currentColor" strokeWidth="1.2" />
          <line x1="8" y1="20" x2="14" y2="20" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" />
        </svg>
      );
    case 'packaging':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <polygon points="18,4 31,11 18,18 5,11" stroke="currentColor" strokeWidth="1.25" />
          <path d="M5 11V25L18 32V18" stroke="currentColor" strokeWidth="1.25" />
          <path d="M31 11V25L18 32" stroke="currentColor" strokeWidth="1.25" />
          <line x1="18" y1="18" x2="31" y2="11" stroke="#315EFB" strokeWidth="1.4" />
        </svg>
      );
  }
}

export function BrandingAudienceIcon({
  audienceKey,
}: {
  audienceKey: 'startups' | 'smb' | 'ecommerce' | 'education' | 'professional' | 'refresh';
}) {
  switch (audienceKey) {
    case 'startups':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M4 18.5L10.5 12L14 15.5L20 7.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M14.5 7.5H20V13" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'smb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M4 20V9.5L12 4L20 9.5V20H4Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M9.5 20V13.5H14.5V20" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'ecommerce':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M4.5 8.5H19.5L18.2 20H5.8L4.5 8.5Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8.5 8.5V6.8C8.5 4.9 10 3.5 12 3.5C14 3.5 15.5 4.9 15.5 6.8V8.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'education':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M2.5 9.5L12 5L21.5 9.5L12 14L2.5 9.5Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M6 11.4V16.2C6 16.2 8.4 18.2 12 18.2C15.6 18.2 18 16.2 18 16.2V11.4" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'professional':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <rect x="3.5" y="7" width="17" height="12.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8.5 7V4.8C8.5 4.35 8.85 4 9.3 4H14.7C15.15 4 15.5 4.35 15.5 4.8V7" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'refresh':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M19 9A7.5 7.5 0 0 0 6.2 6.8L4 9" stroke="currentColor" strokeWidth="1.25" />
          <path d="M4 4.5V9H8.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M5 15A7.5 7.5 0 0 0 17.8 17.2L20 15" stroke="currentColor" strokeWidth="1.25" />
          <path d="M20 19.5V15H15.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
  }
}

/**
 * Fictional sample brand identity showcase ("KORA — Quiet Utility.")
 * Explicitly labelled as a conceptual demonstration, never presented as client work.
 */
export function KoraIdentityShowcase() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedHex) return;
    const timer = window.setTimeout(() => setCopiedHex(null), 1600);
    return () => window.clearTimeout(timer);
  }, [copiedHex]);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
    } catch {
      setCopiedHex(null);
    }
  };

  const palette = [
    { name: 'Obsidian', hex: '#1E1F1D', role: 'Primary Ink' },
    { name: 'Bone', hex: '#F2EFE9', role: 'Surface' },
    { name: 'Terracotta', hex: '#B85A3A', role: 'Accent' },
    { name: 'Sage', hex: '#5D6B61', role: 'Secondary' },
    { name: 'Mist', hex: '#DCDAD3', role: 'Divider' },
  ];

  return (
    <div className="kora-board">
      {/* 1. Logo System */}
      <article className="kora-panel">
        <div className="kora-panel__head">
          <span className="kora-panel__num tabular">01</span>
          <span className="kora-panel__label">Logo System</span>
        </div>

        <div className="kora-logo-pair">
          <div className="kora-logo-box kora-logo-box--light">
            <svg viewBox="0 0 160 54" fill="none" className="kora-logo-svg" aria-hidden="true">
              <circle cx="24" cy="27" r="14" stroke="#1E1F1D" strokeWidth="2.2" />
              <line x1="24" y1="9" x2="24" y2="45" stroke="#B85A3A" strokeWidth="2" />
              <text
                x="50"
                y="34"
                fill="#1E1F1D"
                fontFamily="Manrope, sans-serif"
                fontSize="24"
                fontWeight="600"
                letterSpacing="0.16em"
              >
                KORA
              </text>
            </svg>
            <span className="kora-logo-box__tag">Primary — Light</span>
          </div>

          <div className="kora-logo-box kora-logo-box--dark">
            <svg viewBox="0 0 160 54" fill="none" className="kora-logo-svg" aria-hidden="true">
              <circle cx="24" cy="27" r="14" stroke="#F2EFE9" strokeWidth="2.2" />
              <line x1="24" y1="9" x2="24" y2="45" stroke="#B85A3A" strokeWidth="2" />
              <text
                x="50"
                y="34"
                fill="#F2EFE9"
                fontFamily="Manrope, sans-serif"
                fontSize="24"
                fontWeight="600"
                letterSpacing="0.16em"
              >
                KORA
              </text>
            </svg>
            <span className="kora-logo-box__tag">Reversed — Dark</span>
          </div>
        </div>
      </article>

      {/* 2. Primary & Secondary Colours */}
      <article className="kora-panel">
        <div className="kora-panel__head">
          <span className="kora-panel__num tabular">02</span>
          <span className="kora-panel__label">Primary &amp; Secondary Colours</span>
        </div>

        <div className="kora-swatches">
          {palette.map((c) => (
            <button
              key={c.hex}
              type="button"
              className="kora-swatch__btn"
              onClick={() => handleCopyHex(c.hex)}
              aria-label={`Copy ${c.name} color hex ${c.hex}`}
            >
              <span
                className="kora-swatch__chip"
                style={{ backgroundColor: c.hex }}
              />
              <span className="kora-swatch__name">{c.name}</span>
              <span className="kora-swatch__hex tabular">
                {copiedHex === c.hex ? 'Copied!' : c.hex}
              </span>
              <span className="kora-swatch__role">{c.role}</span>
            </button>
          ))}
        </div>
      </article>

      {/* 3. Typography System */}
      <article className="kora-panel">
        <div className="kora-panel__head">
          <span className="kora-panel__num tabular">03</span>
          <span className="kora-panel__label">Typography System</span>
        </div>

        <div className="kora-type">
          <div className="kora-type__display">Aa</div>
          <div className="kora-type__scale">
            <div>
              <span className="kora-type__tag">DISPLAY / MANROPE</span>
              <span className="kora-type__sample-h">Quiet Utility.</span>
            </div>
            <div>
              <span className="kora-type__tag">BODY / INTER</span>
              <span className="kora-type__sample-b">
                Everyday objects shaped with proportion, warmth and calm restraint.
              </span>
            </div>
          </div>
        </div>
      </article>

      {/* 4. Graphic Elements */}
      <article className="kora-panel">
        <div className="kora-panel__head">
          <span className="kora-panel__num tabular">04</span>
          <span className="kora-panel__label">Graphic Elements</span>
        </div>

        <svg viewBox="0 0 280 120" fill="none" className="kora-elements-svg" aria-hidden="true">
          <rect x="12" y="14" width="256" height="92" fill="#F2EFE9" stroke="#DCDAD3" strokeWidth="1" />
          <circle cx="72" cy="60" r="30" stroke="#1E1F1D" strokeWidth="1.2" />
          <circle cx="72" cy="60" r="18" stroke="#5D6B61" strokeWidth="1" strokeDasharray="3 4" />
          <line x1="72" y1="22" x2="72" y2="98" stroke="#B85A3A" strokeWidth="1.5" />
          <line x1="128" y1="40" x2="244" y2="40" stroke="#1E1F1D" strokeWidth="1.1" />
          <line x1="128" y1="60" x2="220" y2="60" stroke="#5D6B61" strokeWidth="1.1" />
          <line x1="128" y1="80" x2="244" y2="80" stroke="#DCDAD3" strokeWidth="1.1" />
          <rect x="234" y="55" width="10" height="10" fill="#B85A3A" />
        </svg>
      </article>

      {/* 5. Brand Applications */}
      <article className="kora-panel">
        <div className="kora-panel__head">
          <span className="kora-panel__num tabular">05</span>
          <span className="kora-panel__label">Brand Applications</span>
        </div>

        <svg viewBox="0 0 280 120" fill="none" className="kora-elements-svg" aria-hidden="true">
          {/* Business card */}
          <rect x="10" y="34" width="112" height="66" fill="#1E1F1D" />
          <circle cx="32" cy="67" r="9" stroke="#F2EFE9" strokeWidth="1.4" />
          <line x1="32" y1="54" x2="32" y2="80" stroke="#B85A3A" strokeWidth="1.4" />
          <text x="50" y="71" fill="#F2EFE9" fontFamily="Manrope, sans-serif" fontSize="12" letterSpacing="0.16em">KORA</text>

          {/* Product tag */}
          <rect x="138" y="16" width="54" height="84" fill="#F2EFE9" stroke="#1E1F1D" strokeWidth="1" />
          <circle cx="165" cy="28" r="3" stroke="#1E1F1D" strokeWidth="1" />
          <line x1="150" y1="54" x2="180" y2="54" stroke="#B85A3A" strokeWidth="1.5" />
          <line x1="150" y1="68" x2="176" y2="68" stroke="#5D6B61" strokeWidth="1" />

          {/* Minimal rigid box */}
          <rect x="206" y="24" width="64" height="76" fill="#5D6B61" />
          <rect x="218" y="46" width="40" height="30" fill="#F2EFE9" />
          <text x="238" y="65" textAnchor="middle" fill="#1E1F1D" fontFamily="Manrope, sans-serif" fontSize="8.5" fontWeight="600" letterSpacing="0.16em">KORA</text>
        </svg>
      </article>

      {/* 6. Consistent Visual Language */}
      <article className="kora-panel">
        <div className="kora-panel__head">
          <span className="kora-panel__num tabular">06</span>
          <span className="kora-panel__label">Consistent Visual Language</span>
        </div>

        <ul className="kora-rules">
          <li>Generous margins around every emblem lockup.</li>
          <li>One accent colour reserved strictly for focal cues.</li>
          <li>Consistent display/body hierarchy across web and print.</li>
          <li>Shared geometric rhythm from tags to digital headers.</li>
        </ul>
      </article>
    </div>
  );
}

const APPLICATION_MOCKUPS = [
  { key: 'brand', title: 'Brand identity', note: 'Stationery, letterheads and mark usage sheets.' },
  { key: 'social', title: 'Social media', note: 'Cohesive square posts, stories and carousel grids.' },
  { key: 'web', title: 'Website graphics', note: 'Editorial hero visuals and modular banner systems.' },
  { key: 'campaign', title: 'Marketing campaigns', note: 'Promotional visuals scaled across digital channels.' },
  { key: 'print', title: 'Print materials', note: 'Business cards, brochures, posters and event flyers.' },
  { key: 'packaging', title: 'Product packaging', note: 'Box labels, sleeves and clean presentation layouts.' },
] as const;

export function CreativeApplicationsGallery() {
  return (
    <div className="apps-gallery__grid">
      {APPLICATION_MOCKUPS.map((item) => (
        <article key={item.key} className="app-mock">
          <div className="app-mock__head">
            <h3 className="app-mock__title">{item.title}</h3>
            <span className="seo-panel__badge">Conceptual Example</span>
          </div>

          <div className="app-mock__canvas" aria-hidden="true">
            {item.key === 'brand' && (
              <svg viewBox="0 0 280 140" fill="none" className="seo-panel__svg">
                <rect x="20" y="20" width="110" height="100" fill="#F7F7F5" stroke="#D4D4D0" strokeWidth="1" />
                <line x1="34" y1="38" x2="90" y2="38" stroke="#171717" strokeWidth="1.4" />
                <line x1="34" y1="54" x2="114" y2="54" stroke="#D4D4D0" strokeWidth="1" />
                <line x1="34" y1="64" x2="104" y2="64" stroke="#D4D4D0" strokeWidth="1" />
                <rect x="148" y="42" width="112" height="68" fill="#171717" />
                <circle cx="170" cy="64" r="7" stroke="#315EFB" strokeWidth="1.5" />
                <line x1="164" y1="88" x2="238" y2="88" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1" />
              </svg>
            )}
            {item.key === 'social' && (
              <svg viewBox="0 0 280 140" fill="none" className="seo-panel__svg">
                <rect x="22" y="26" width="84" height="84" fill="#FFFFFF" stroke="#171717" strokeWidth="1.15" />
                <circle cx="64" cy="58" r="14" stroke="#315EFB" strokeWidth="1.4" />
                <line x1="38" y1="90" x2="90" y2="90" stroke="#171717" strokeWidth="1.2" />
                <rect x="118" y="26" width="60" height="96" fill="#F7F7F5" stroke="#D4D4D0" strokeWidth="1" />
                <line x1="130" y1="52" x2="166" y2="52" stroke="#171717" strokeWidth="1.2" />
                <rect x="190" y="26" width="68" height="84" fill="#171717" />
                <line x1="204" y1="68" x2="244" y2="68" stroke="#315EFB" strokeWidth="2" />
              </svg>
            )}
            {item.key === 'web' && (
              <svg viewBox="0 0 280 140" fill="none" className="seo-panel__svg">
                <rect x="20" y="18" width="240" height="104" stroke="#171717" strokeWidth="1.2" />
                <line x1="20" y1="38" x2="260" y2="38" stroke="#EAEAEA" strokeWidth="1" />
                <rect x="36" y="54" width="96" height="8" fill="#171717" />
                <rect x="36" y="68" width="72" height="6" fill="#D4D4D0" />
                <rect x="36" y="88" width="44" height="14" stroke="#315EFB" strokeWidth="1.25" />
                <rect x="156" y="52" width="88" height="54" fill="#F7F7F5" stroke="#D4D4D0" strokeWidth="1" />
                <circle cx="200" cy="79" r="16" stroke="#315EFB" strokeWidth="1.25" />
              </svg>
            )}
            {item.key === 'campaign' && (
              <svg viewBox="0 0 280 140" fill="none" className="seo-panel__svg">
                <rect x="20" y="24" width="144" height="92" fill="#171717" />
                <rect x="36" y="46" width="80" height="10" fill="#FFFFFF" />
                <rect x="36" y="64" width="54" height="6" fill="#315EFB" />
                <rect x="178" y="24" width="82" height="42" fill="#F7F7F5" stroke="#171717" strokeWidth="1.1" />
                <rect x="178" y="76" width="82" height="40" fill="#315EFB" fillOpacity="0.1" stroke="#315EFB" strokeWidth="1.1" />
              </svg>
            )}
            {item.key === 'print' && (
              <svg viewBox="0 0 280 140" fill="none" className="seo-panel__svg">
                <polygon points="36,24 104,16 104,116 36,124" fill="#F7F7F5" stroke="#171717" strokeWidth="1.1" />
                <polygon points="104,16 172,24 172,124 104,116" fill="#FFFFFF" stroke="#171717" strokeWidth="1.1" />
                <polygon points="172,24 240,16 240,116 172,124" fill="#F7F7F5" stroke="#171717" strokeWidth="1.1" />
                <line x1="118" y1="54" x2="158" y2="54" stroke="#315EFB" strokeWidth="1.8" />
                <line x1="118" y1="68" x2="150" y2="68" stroke="#171717" strokeWidth="1" />
              </svg>
            )}
            {item.key === 'packaging' && (
              <svg viewBox="0 0 280 140" fill="none" className="seo-panel__svg">
                <polygon points="140,18 212,48 140,78 68,48" fill="#F7F7F5" stroke="#171717" strokeWidth="1.2" />
                <polygon points="68,48 140,78 140,122 68,92" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
                <polygon points="212,48 140,78 140,122 212,92" fill="#EAEAEA" stroke="#171717" strokeWidth="1.2" />
                <rect x="88" y="76" width="32" height="16" fill="#315EFB" transform="skewY(22)" />
              </svg>
            )}
          </div>

          <p className="seo-panel__caption">{item.note}</p>
        </article>
      ))}
    </div>
  );
}
