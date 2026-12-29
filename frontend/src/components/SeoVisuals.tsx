import type { SeoServiceCard } from '../data/seoServices';

/** Original architectural SVG representing search visibility, keyword discovery, and organic momentum. */
export function SeoHeroGraphic() {
  return (
    <div className="web-plate" aria-hidden="true">
      <svg viewBox="0 0 420 400" fill="none" className="web-plate__svg">
        {/* Precision drafting grid */}
        <g stroke="#EAEAEA" strokeWidth="0.8">
          <line x1="105" y1="0" x2="105" y2="400" />
          <line x1="210" y1="0" x2="210" y2="400" />
          <line x1="315" y1="0" x2="315" y2="400" />
          <line x1="0" y1="100" x2="420" y2="100" />
          <line x1="0" y1="200" x2="420" y2="200" />
          <line x1="0" y1="300" x2="420" y2="300" />
        </g>

        {/* Minimal search query bar */}
        <rect
          x="44"
          y="56"
          width="332"
          height="42"
          stroke="#171717"
          strokeWidth="1.25"
          fill="#FFFFFF"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '240ms' }}
        />
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '560ms' }}>
          <line x1="64" y1="77" x2="214" y2="77" stroke="#171717" strokeWidth="1.35" />
          <line x1="224" y1="69" x2="224" y2="85" stroke="#315EFB" strokeWidth="1.5" className="app-pulse" />
          <circle cx="348" cy="75" r="8" stroke="#171717" strokeWidth="1.2" />
          <line x1="354" y1="81" x2="361" y2="88" stroke="#171717" strokeWidth="1.2" />
        </g>

        {/* Ranked organic result strata rising upward toward position 1 */}
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '660ms' }}>
          <rect x="44" y="122" width="212" height="10" stroke="#315EFB" strokeWidth="1.25" />
          <line x1="44" y1="142" x2="188" y2="142" stroke="#D4D4D0" strokeWidth="1" />
          <rect x="44" y="164" width="164" height="8" stroke="#171717" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="44" y1="180" x2="140" y2="180" stroke="#EAEAEA" strokeWidth="1" />
          <rect x="44" y="202" width="128" height="8" stroke="#171717" strokeOpacity="0.25" strokeWidth="1" />
        </g>

        {/* Concentric keyword discovery radar */}
        <circle
          cx="296"
          cy="196"
          r="66"
          stroke="#DCDCD8"
          strokeWidth="0.95"
          strokeDasharray="3 5"
          className="hero-plate__fade"
          style={{ ['--fade-delay' as string]: '600ms' }}
        />
        <circle
          cx="296"
          cy="196"
          r="38"
          stroke="#171717"
          strokeOpacity="0.3"
          strokeWidth="1"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '480ms' }}
        />

        {/* Rising organic trajectory vector */}
        <path
          d="M44 334C112 326 154 294 206 254C244 224 274 206 348 148"
          stroke="#315EFB"
          strokeWidth="1.85"
          pathLength={1}
          className="hero-plate__accent-stroke"
        />
        <path
          d="M44 334H376"
          stroke="#171717"
          strokeOpacity="0.26"
          strokeWidth="0.9"
          pathLength={1}
          className="hero-plate__stroke"
          style={{ ['--draw-delay' as string]: '680ms' }}
        />

        {/* Milestone points along the curve */}
        <g className="hero-plate__fade" style={{ ['--fade-delay' as string]: '880ms' }}>
          <circle cx="44" cy="334" r="3.5" fill="#171717" />
          <circle cx="206" cy="254" r="3.5" fill="#FFFFFF" stroke="#315EFB" strokeWidth="1.5" />
          <circle cx="296" cy="196" r="4" fill="#315EFB" />
          <circle cx="348" cy="148" r="4.5" fill="#315EFB" />
          <path d="M336 148H348V160" stroke="#315EFB" strokeWidth="1.4" />

          <text x="44" y="42" className="hero-plate__label">SEARCH INTENT / DISCOVERY</text>
          <text x="44" y="366" className="hero-plate__label">ORGANIC VISIBILITY</text>
          <text x="376" y="366" textAnchor="end" className="hero-plate__label">LONG-TERM GROWTH</text>
        </g>
      </svg>
    </div>
  );
}

/** Unique geometric inline SVG motif for each of the 6 SEO service cards. */
export function SeoCardGlyph({ cardKey }: { cardKey: SeoServiceCard['key'] }) {
  switch (cardKey) {
    case 'technical':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <rect x="4" y="6" width="12" height="10" stroke="currentColor" strokeWidth="1.25" />
          <rect x="20" y="20" width="12" height="10" stroke="currentColor" strokeWidth="1.25" />
          <path d="M16 11H26V20" stroke="currentColor" strokeWidth="1.25" />
          <path d="M10 16V25H20" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
          <circle cx="26" cy="11" r="2" fill="#315EFB" />
        </svg>
      );
    case 'onpage':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <rect x="5" y="4" width="26" height="28" stroke="currentColor" strokeWidth="1.25" />
          <line x1="10" y1="11" x2="26" y2="11" stroke="#315EFB" strokeWidth="1.5" />
          <line x1="10" y1="17" x2="22" y2="17" stroke="currentColor" strokeWidth="1.25" />
          <line x1="10" y1="22" x2="26" y2="22" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
          <line x1="10" y1="27" x2="19" y2="27" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
        </svg>
      );
    case 'offpage':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <circle cx="18" cy="18" r="5" stroke="#315EFB" strokeWidth="1.35" />
          <circle cx="7" cy="10" r="3" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="29" cy="10" r="3" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="7" cy="26" r="3" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="29" cy="26" r="3" stroke="currentColor" strokeWidth="1.25" />
          <line x1="10" y1="12" x2="14" y2="15" stroke="currentColor" strokeWidth="1.15" />
          <line x1="26" y1="12" x2="22" y2="15" stroke="currentColor" strokeWidth="1.15" />
          <line x1="10" y1="24" x2="14" y2="21" stroke="currentColor" strokeWidth="1.15" />
          <line x1="26" y1="24" x2="22" y2="21" stroke="currentColor" strokeWidth="1.15" />
        </svg>
      );
    case 'local':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <path
            d="M18 31C18 31 28 21.8 28 14.5C28 8.7 23.5 4 18 4C12.5 4 8 8.7 8 14.5C8 21.8 18 31 18 31Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <circle cx="18" cy="14.5" r="4" stroke="#315EFB" strokeWidth="1.35" />
          <line x1="9" y1="31" x2="27" y2="31" stroke="currentColor" strokeWidth="1.15" strokeOpacity="0.4" />
        </svg>
      );
    case 'content':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <circle cx="15" cy="15" r="8" stroke="currentColor" strokeWidth="1.25" />
          <line x1="20.8" y1="20.8" x2="29" y2="29" stroke="currentColor" strokeWidth="1.4" />
          <line x1="11.5" y1="15" x2="18.5" y2="15" stroke="#315EFB" strokeWidth="1.4" />
          <line x1="15" y1="11.5" x2="15" y2="18.5" stroke="#315EFB" strokeWidth="1.4" />
        </svg>
      );
    case 'audit':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="seo-card__glyph" aria-hidden="true">
          <rect x="4" y="5" width="28" height="26" stroke="currentColor" strokeWidth="1.25" />
          <line x1="11" y1="25" x2="11" y2="19" stroke="currentColor" strokeWidth="1.6" />
          <line x1="18" y1="25" x2="18" y2="14" stroke="#315EFB" strokeWidth="1.6" />
          <line x1="25" y1="25" x2="25" y2="10" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 15L17 11L25 8" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" strokeOpacity="0.55" />
        </svg>
      );
  }
}

export function SeoAudienceIcon({
  audienceKey,
}: {
  audienceKey: 'startups' | 'local' | 'ecommerce' | 'education' | 'professional' | 'brands';
}) {
  switch (audienceKey) {
    case 'startups':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M4 18.5L10.5 12L14 15.5L20 7.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M14.5 7.5H20V13" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'local':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <path d="M12 21C12 21 19 14.8 19 10C19 6.1 15.9 3 12 3C8.1 3 5 6.1 5 10C5 14.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.25" />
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
          <path d="M3.5 12H20.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'brands':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="industry-cell__icon" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.25" />
          <line x1="12" y1="3.5" x2="12" y2="8.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
  }
}

/** Clearly labelled illustrative-only analytical panels showing how SEO progress is evaluated. */
export function SeoAnalyticsPanels() {
  return (
    <div className="seo-analytics__grid">
      {/* 1. Organic Traffic Trends */}
      <article className="seo-panel">
        <div className="seo-panel__head">
          <h3 className="seo-panel__title">Organic traffic trends</h3>
          <span className="seo-panel__badge">Illustrative</span>
        </div>
        <svg viewBox="0 0 280 120" fill="none" className="seo-panel__svg" aria-hidden="true">
          <line x1="16" y1="24" x2="264" y2="24" stroke="#EAEAEA" strokeWidth="1" />
          <line x1="16" y1="56" x2="264" y2="56" stroke="#EAEAEA" strokeWidth="1" />
          <line x1="16" y1="88" x2="264" y2="88" stroke="#EAEAEA" strokeWidth="1" />
          <path
            d="M20 84L68 78L116 68L164 56L212 38L260 22"
            stroke="#315EFB"
            strokeWidth="1.8"
          />
          <path
            d="M20 84L68 78L116 68L164 56L212 38L260 22V92H20V84Z"
            fill="rgba(49,94,251,0.06)"
          />
          <circle cx="20" cy="84" r="2.8" fill="#171717" />
          <circle cx="116" cy="68" r="2.8" fill="#FFFFFF" stroke="#315EFB" strokeWidth="1.4" />
          <circle cx="260" cy="22" r="3.2" fill="#315EFB" />
          <text x="20" y="109" className="seo-panel__axis">M1</text>
          <text x="68" y="109" textAnchor="middle" className="seo-panel__axis">M2</text>
          <text x="116" y="109" textAnchor="middle" className="seo-panel__axis">M3</text>
          <text x="164" y="109" textAnchor="middle" className="seo-panel__axis">M4</text>
          <text x="212" y="109" textAnchor="middle" className="seo-panel__axis">M5</text>
          <text x="260" y="109" textAnchor="end" className="seo-panel__axis">M6</text>
        </svg>
        <p className="seo-panel__caption">
          Observes direction of non-paid search visits across reporting periods.
        </p>
      </article>

      {/* 2. Keyword Visibility */}
      <article className="seo-panel">
        <div className="seo-panel__head">
          <h3 className="seo-panel__title">Keyword visibility</h3>
          <span className="seo-panel__badge">Illustrative</span>
        </div>
        <div className="seo-bars" aria-hidden="true">
          <div className="seo-bar-row">
            <span className="seo-bar-row__label">Top 3</span>
            <span className="seo-bar-row__track">
              <span className="seo-bar-row__fill seo-bar-row__fill--accent" style={{ width: '28%' }} />
            </span>
          </div>
          <div className="seo-bar-row">
            <span className="seo-bar-row__label">Pos. 4–10</span>
            <span className="seo-bar-row__track">
              <span className="seo-bar-row__fill" style={{ width: '54%' }} />
            </span>
          </div>
          <div className="seo-bar-row">
            <span className="seo-bar-row__label">Pos. 11–20</span>
            <span className="seo-bar-row__track">
              <span className="seo-bar-row__fill seo-bar-row__fill--muted" style={{ width: '72%' }} />
            </span>
          </div>
          <div className="seo-bar-row">
            <span className="seo-bar-row__label">Pos. 21–50</span>
            <span className="seo-bar-row__track">
              <span className="seo-bar-row__fill seo-bar-row__fill--soft" style={{ width: '44%' }} />
            </span>
          </div>
        </div>
        <p className="seo-panel__caption">
          Monitors how priority search terms progress across ranking tiers.
        </p>
      </article>

      {/* 3. Search Impressions & Clicks */}
      <article className="seo-panel">
        <div className="seo-panel__head">
          <h3 className="seo-panel__title">Search impressions &amp; clicks</h3>
          <span className="seo-panel__badge">Illustrative</span>
        </div>
        <svg viewBox="0 0 280 120" fill="none" className="seo-panel__svg" aria-hidden="true">
          <line x1="16" y1="92" x2="264" y2="92" stroke="#D4D4D0" strokeWidth="1" />
          {[
            { x: 28, imp: 34, clk: 12 },
            { x: 68, imp: 42, clk: 16 },
            { x: 108, imp: 50, clk: 22 },
            { x: 148, imp: 60, clk: 27 },
            { x: 188, imp: 68, clk: 34 },
            { x: 228, imp: 78, clk: 41 },
          ].map((b) => (
            <g key={b.x}>
              <rect x={b.x} y={92 - b.imp} width="12" height={b.imp} fill="#E4E4E0" />
              <rect x={b.x + 14} y={92 - b.clk} width="12" height={b.clk} fill="#171717" />
            </g>
          ))}
          <text x="28" y="109" className="seo-panel__axis">Impressions</text>
          <rect x="196" y="101" width="8" height="8" fill="#171717" />
          <text x="210" y="109" className="seo-panel__axis">Clicks</text>
        </svg>
        <p className="seo-panel__caption">
          Compares search appearances with actual visitor clicks over time.
        </p>
      </article>

      {/* 4. Click-Through Rate */}
      <article className="seo-panel">
        <div className="seo-panel__head">
          <h3 className="seo-panel__title">Click-through rate (CTR)</h3>
          <span className="seo-panel__badge">Illustrative</span>
        </div>
        <svg viewBox="0 0 280 120" fill="none" className="seo-panel__svg" aria-hidden="true">
          <path
            d="M72 90A68 68 0 0 1 208 90"
            stroke="#EAEAEA"
            strokeWidth="8"
            strokeLinecap="square"
          />
          <path
            d="M72 90A68 68 0 0 1 182 36"
            stroke="#315EFB"
            strokeWidth="8"
            strokeLinecap="square"
          />
          <line x1="140" y1="90" x2="174" y2="48" stroke="#171717" strokeWidth="1.5" />
          <circle cx="140" cy="90" r="4" fill="#171717" />
          <text x="140" y="111" textAnchor="middle" className="seo-panel__axis">
            SNIPPET RELEVANCE INDEX
          </text>
        </svg>
        <p className="seo-panel__caption">
          Evaluates how effectively titles and descriptions earn clicks from search results.
        </p>
      </article>

      {/* 5. Technical Website Health */}
      <article className="seo-panel">
        <div className="seo-panel__head">
          <h3 className="seo-panel__title">Technical website health</h3>
          <span className="seo-panel__badge">Illustrative</span>
        </div>
        <div className="seo-bars" aria-hidden="true">
          <div className="seo-bar-row">
            <span className="seo-bar-row__label">Crawlability</span>
            <span className="seo-bar-row__track">
              <span className="seo-bar-row__fill" style={{ width: '88%' }} />
            </span>
          </div>
          <div className="seo-bar-row">
            <span className="seo-bar-row__label">Mobile UX</span>
            <span className="seo-bar-row__track">
              <span className="seo-bar-row__fill" style={{ width: '82%' }} />
            </span>
          </div>
          <div className="seo-bar-row">
            <span className="seo-bar-row__label">Performance</span>
            <span className="seo-bar-row__track">
              <span className="seo-bar-row__fill seo-bar-row__fill--accent" style={{ width: '76%' }} />
            </span>
          </div>
          <div className="seo-bar-row">
            <span className="seo-bar-row__label">Schema</span>
            <span className="seo-bar-row__track">
              <span className="seo-bar-row__fill seo-bar-row__fill--muted" style={{ width: '68%' }} />
            </span>
          </div>
        </div>
        <p className="seo-panel__caption">
          Tracks resolved crawl errors, usability checks and structured data coverage.
        </p>
      </article>

      {/* 6. Conversions & Business Outcomes */}
      <article className="seo-panel">
        <div className="seo-panel__head">
          <h3 className="seo-panel__title">Conversions &amp; outcomes</h3>
          <span className="seo-panel__badge">Illustrative</span>
        </div>
        <div className="seo-funnel" aria-hidden="true">
          <div className="seo-funnel__step" style={{ width: '100%' }}>
            <span>01. Search Visibility</span>
          </div>
          <div className="seo-funnel__step seo-funnel__step--mid" style={{ width: '76%' }}>
            <span>02. Qualified Visits</span>
          </div>
          <div className="seo-funnel__step seo-funnel__step--accent" style={{ width: '52%' }}>
            <span>03. Enquiries &amp; Actions</span>
          </div>
        </div>
        <p className="seo-panel__caption">
          Connects organic discovery to meaningful contact, form and enquiry goals.
        </p>
      </article>
    </div>
  );
}
