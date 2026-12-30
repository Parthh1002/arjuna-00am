import { AnimatedHeading } from './AnimatedHeading';
import { InteractivePlate } from './InteractivePlate';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

const HEADLINE_LINES = [
  'We build digital',
  'experiences that',
  'move businesses',
  'forward.',
] as const;

const DISCIPLINES = ['Web', 'Apps', 'AI', 'SEO', 'Branding'] as const;

export function Hero() {
  return (
    <section id="home" className="hero hero--enhanced" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow eyebrow--accent hero__eyebrow">
            Digital Technology &amp; Creative Studio
          </p>

          <AnimatedHeading
            id="hero-heading"
            className="hero__title"
            lines={HEADLINE_LINES}
            accentIndex={3}
            baseDelayMs={150}
            staggerMs={100}
          />

          <ul className="hero-disciplines" aria-label="Core capabilities">
            {DISCIPLINES.map((label) => (
              <li key={label} className="hero-discipline">
                <span className="hero-discipline__dot" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            <PrimaryButton href="#contact">Start a Project</PrimaryButton>
            <SecondaryButton href="#services" icon="down">
              Explore Services
            </SecondaryButton>
          </div>
        </div>

        <div className="hero__visual">
          <InteractivePlate tilt={3.2} parallax={7}>
            <div className="hero-sculpture">
              <img
                src="/visuals/hero-sculpture.webp"
                alt="Minimalist obsidian, brushed titanium, and optical glass geometric sculpture representing ARJUNA 00AM precision engineering"
                width={1024}
                height={1024}
                fetchPriority="high"
                decoding="sync"
                className="hero-sculpture__img"
              />
              <div className="hero-sculpture__bar">
                <span>
                  <span className="hero-sculpture__dot" aria-hidden="true" />
                  ARJUNA 00AM
                </span>
                <span>DREAM · CODE · CREATE</span>
              </div>
            </div>
          </InteractivePlate>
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
