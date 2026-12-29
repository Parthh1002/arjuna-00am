import { HeroGraphic } from './HeroGraphic';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

const HEADLINE_LINES = [
  { text: 'We build digital', accent: false, delay: '160ms' },
  { text: 'experiences that', accent: false, delay: '260ms' },
  { text: 'move businesses', accent: false, delay: '360ms' },
  { text: 'forward.', accent: true, delay: '460ms' },
] as const;

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow eyebrow--accent hero__eyebrow">
            Independent Digital Technology &amp; Creative Solutions
          </p>

          <h1 id="hero-heading" className="hero__title">
            {HEADLINE_LINES.map((line) => (
              <span key={line.text} className="hero__line">
                <span
                  className={`hero__line-inner${line.accent ? ' hero__accent' : ''}`}
                  style={{ ['--line-delay' as string]: line.delay }}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero__subtitle">
            From thoughtfully designed websites and powerful applications to
            intelligent automation, we turn ambitious ideas into meaningful
            digital solutions.
          </p>

          <div className="hero__actions">
            <PrimaryButton href="#contact">Start a Project</PrimaryButton>
            <SecondaryButton href="#services" icon="down">
              Explore What We Do
            </SecondaryButton>
          </div>
        </div>

        <div className="hero__visual">
          <HeroGraphic />
        </div>
      </div>

      <div className="hero__rail">
        <div className="container hero__rail-inner">
          <p className="hero__motto">Design. Develop. Automate. Grow.</p>
          <a href="#about" className="hero__scroll-cue" aria-label="Scroll to our approach">
            <span>Scroll to explore</span>
            <span className="hero__scroll-track" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
