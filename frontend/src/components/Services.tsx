import type { MouseEvent } from 'react';
import { LIVE_SERVICE_ROUTES, SERVICES, type ServiceItem } from '../data/brand';
import { useInView } from '../hooks/useInView';
import { ArrowUpRight } from './Icons';
import { SectionHeading } from './SectionHeading';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
  onNavigate?: (href: string) => void;
}

export function Services({ onSelectService, onNavigate }: ServicesProps) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.1 });

  const handleRowClick = (
    event: MouseEvent<HTMLAnchorElement>,
    service: ServiceItem,
    isLiveRoute: boolean
  ) => {
    if (!isLiveRoute || !onNavigate) {
      onSelectService(service);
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
    onNavigate(service.plannedRoute);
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
          heading="Digital solutions, thoughtfully built."
          lead="Everything your business needs to build, manage and grow its digital presence."
          isInView={isInView}
        />

        <ul className="services__list">
          {SERVICES.map((service, idx) => {
            const isLiveRoute = LIVE_SERVICE_ROUTES.has(service.plannedRoute);
            return (
              <li
                key={service.id}
                className={`reveal${isInView ? ' is-visible' : ''}`}
                style={{ ['--reveal-delay' as string]: `${140 + idx * 70}ms` }}
              >
                <a
                  href={isLiveRoute ? service.plannedRoute : '#contact'}
                  className="service-row"
                  aria-label={
                    isLiveRoute
                      ? `Explore ${service.label}`
                      : `Enquire about ${service.label}`
                  }
                  onClick={(event) => handleRowClick(event, service, isLiveRoute)}
                >
                  <span className="service-row__number">{service.number}</span>
                  <span className="service-row__title">{service.title}</span>
                  <span className="service-row__desc">{service.description}</span>
                  <span className="service-row__arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
