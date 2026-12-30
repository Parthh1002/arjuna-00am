import type { MouseEvent } from 'react';
import { type ServiceItem } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { ArrowUpRight } from './Icons';
import { SecondaryButton } from './SecondaryButton';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
  onNavigate?: (href: string) => void;
}

interface VisualServiceCard {
  id: string;
  num: string;
  title: string;
  short: string;
  href: string;
  isLive: boolean;
  span: 4 | 6;
  dark?: boolean;
  image?: string;
  imageAlt?: string;
  svgType?: 'app' | 'social';
}

const VISUAL_SERVICES: VisualServiceCard[] = [
  {
    id: 'web-development',
    num: '01',
    title: 'Web Development',
    short: 'Websites, e-commerce & custom web apps.',
    href: '/services/web-development',
    isLive: true,
    span: 6,
    image: '/visuals/service-web.webp',
    imageAlt: '3D frosted-glass modular web interface panels',
  },
  {
    id: 'ai-business-automation',
    num: '02',
    title: 'AI & Automation',
    short: 'Smart assistants, RAG & workflow automation.',
    href: '/services/ai-business-automation',
    isLive: true,
    span: 6,
    dark: true,
    image: '/visuals/service-ai.webp',
    imageAlt: '3D obsidian neural core with cobalt optical pathways',
  },
  {
    id: 'application-development',
    num: '03',
    title: 'Application Development',
    short: 'Android apps & custom business software.',
    href: '/services/application-development',
    isLive: true,
    span: 4,
    svgType: 'app',
  },
  {
    id: 'seo',
    num: '04',
    title: 'SEO Services',
    short: 'Technical, on-page & local organic growth.',
    href: '/services/seo',
    isLive: true,
    span: 4,
    image: '/visuals/service-seo.webp',
    imageAlt: '3D ascending prism steps with optical magnifying sphere',
  },
  {
    id: 'graphic-design-branding',
    num: '05',
    title: 'Branding & Design',
    short: 'Logos, visual identity & print systems.',
    href: '/services/graphic-design-branding',
    isLive: true,
    span: 4,
    image: '/visuals/service-branding.webp',
    imageAlt: '3D geometric branding objects and glass swatch plates',
  },
  {
    id: 'maintenance-support',
    num: '06',
    title: 'Maintenance & Support',
    short: 'Updates, fixes & ongoing technical care.',
    href: '#contact',
    isLive: false,
    span: 6,
    image: '/visuals/service-maintenance.webp',
    imageAlt: '3D precision concentric gimbal rings around cobalt core',
  },
  {
    id: 'social-media-management',
    num: '07',
    title: 'Social Media Management',
    short: 'Content planning & consistent brand presence.',
    href: '#contact',
    isLive: false,
    span: 6,
    svgType: 'social',
  },
];

function AppDiagram() {
  return (
    <svg viewBox="0 0 280 200" fill="none" style={{ width: '100%', maxWidth: 260, height: 'auto' }} aria-hidden="true">
      <rect x="34" y="18" width="96" height="164" fill="#FFFFFF" stroke="#171717" strokeWidth="1.35" />
      <rect x="46" y="38" width="72" height="36" stroke="#D4D4D0" strokeWidth="1" />
      <circle cx="62" cy="56" r="7" stroke="#315EFB" strokeWidth="1.3" />
      <line x1="76" y1="51" x2="108" y2="51" stroke="#171717" strokeWidth="1" />
      <line x1="76" y1="61" x2="100" y2="61" stroke="#D4D4D0" strokeWidth="1" />
      <rect x="46" y="86" width="32" height="44" stroke="#D4D4D0" strokeWidth="1" />
      <rect x="86" y="86" width="32" height="44" stroke="#171717" strokeOpacity="0.4" strokeWidth="1" />
      <circle cx="102" cy="108" r="3" fill="#315EFB" />
      <rect x="46" y="148" width="72" height="18" fill="#171717" />
      <path d="M130 70H174" stroke="#315EFB" strokeWidth="1.6" />
      <path d="M130 132H174" stroke="#171717" strokeOpacity="0.4" strokeWidth="1.1" />
      <rect x="174" y="36" width="74" height="66" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
      <circle cx="211" cy="69" r="14" stroke="#315EFB" strokeWidth="1.25" />
      <circle cx="211" cy="69" r="4" fill="#315EFB" />
      <rect x="174" y="114" width="74" height="52" fill="#FFFFFF" stroke="#D4D4D0" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="190" y1="134" x2="232" y2="134" stroke="#D4D4D0" strokeWidth="1.1" />
      <line x1="190" y1="146" x2="222" y2="146" stroke="#D4D4D0" strokeWidth="1.1" />
    </svg>
  );
}

function SocialDiagram() {
  return (
    <svg viewBox="0 0 280 200" fill="none" style={{ width: '100%', maxWidth: 260, height: 'auto' }} aria-hidden="true">
      <g stroke="#D4D4D0" strokeWidth="1">
        <rect x="42" y="28" width="58" height="42" fill="#FFFFFF" />
        <rect x="111" y="28" width="58" height="42" fill="#FFFFFF" stroke="#171717" />
        <rect x="180" y="28" width="58" height="42" fill="#FFFFFF" />
        <rect x="42" y="80" width="58" height="42" fill="#FFFFFF" />
        <rect x="111" y="80" width="58" height="42" fill="#171717" stroke="#171717" />
        <rect x="180" y="80" width="58" height="42" fill="#315EFB" fillOpacity="0.14" stroke="#315EFB" strokeWidth="1.35" />
        <rect x="42" y="132" width="58" height="42" fill="#FFFFFF" stroke="#171717" />
        <rect x="111" y="132" width="58" height="42" fill="#FFFFFF" />
        <rect x="180" y="132" width="58" height="42" fill="#FFFFFF" />
      </g>
      <circle cx="140" cy="101" r="7" stroke="#FFFFFF" strokeWidth="1.4" />
      <circle cx="209" cy="101" r="7" stroke="#315EFB" strokeWidth="1.4" />
      <circle cx="209" cy="101" r="2.5" fill="#315EFB" />
      <line x1="123" y1="49" x2="157" y2="49" stroke="#171717" strokeWidth="1.5" />
      <line x1="54" y1="153" x2="88" y2="153" stroke="#171717" strokeWidth="1.5" />
    </svg>
  );
}

export function Services({ onSelectService, onNavigate }: ServicesProps) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.08 });

  const handleCardClick = (
    event: MouseEvent<HTMLAnchorElement>,
    card: VisualServiceCard
  ) => {
    if (!card.isLive || !onNavigate) {
      onSelectService({
        id: card.id,
        number: card.num,
        title: card.title.toUpperCase(),
        label: card.title,
        description: card.short,
        plannedRoute: card.href,
      });
      return;
    }

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onNavigate(card.href);
  };

  return (
    <section
      id="services"
      ref={ref}
      className="services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <SectionHeading
          id="services-heading"
          eyebrow="What We Do"
          heading="Seven ways we help you build and grow."
          lead="Explore our core services visually—click any card to dive in."
          isInView={isInView}
        />

        <div className="svc-bento">
          {VISUAL_SERVICES.map((card, idx) => (
            <div
              key={card.id}
              className={`svc-bento__cell svc-bento__cell--${card.span} reveal${isInView ? ' is-visible' : ''}`}
              style={{ ['--reveal-delay' as string]: `${80 + idx * 55}ms` }}
            >
              <SpotlightCard
                dark={card.dark}
                tilt={2}
                style={{ width: '100%', height: '100%' }}
              >
                <a
                  href={card.href}
                  className="svc-card"
                  onClick={(event) => handleCardClick(event, card)}
                >
                  <div
                    className={`svc-card__media${card.dark ? ' svc-card__media--dark' : ''}${card.svgType ? ' svc-card__media--svg' : ''}`}
                  >
                    <span className="svc-card__badge">{card.num}</span>
                    {card.image && (
                      <img
                        src={card.image}
                        alt={card.imageAlt ?? card.title}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="svc-card__img"
                      />
                    )}
                    {card.svgType === 'app' && <AppDiagram />}
                    {card.svgType === 'social' && <SocialDiagram />}
                  </div>

                  <div className="svc-card__body">
                    <div className="svc-card__title-row">
                      <h3 className="svc-card__title">{card.title}</h3>
                      <ArrowUpRight className="svc-card__arrow" />
                    </div>
                    <p className="svc-card__short">{card.short}</p>
                  </div>
                </a>
              </SpotlightCard>
            </div>
          ))}
        </div>

        <div className="services-view-all">
          <SecondaryButton
            href="/services"
            variant="text"
            onClick={(event) => {
              if (
                onNavigate &&
                event.button === 0 &&
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              ) {
                event.preventDefault();
                onNavigate('/services');
              }
            }}
          >
            View full services overview
          </SecondaryButton>
        </div>
      </div>
    </section>
  );
}
