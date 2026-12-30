import { useEffect, useState } from 'react';
import {
  BRAND,
  buildMailtoHref,
  buildWhatsAppHref,
  type ServiceItem,
} from '../data/brand';
import { usePointerSurface } from '../hooks/useInteractiveMotion';
import { useInView } from '../hooks/useInView';
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  GmailIcon,
  WhatsAppIcon,
} from './Icons';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

interface FinalCtaProps {
  selectedService: ServiceItem | null;
  onClearService: () => void;
  eyebrow?: string;
  heading?: string;
  lead?: string;
  ctaLabel?: string;
  primaryCtaHref?: string;
  primaryCtaExternal?: boolean;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  secondaryCtaExternal?: boolean;
}

export function FinalCta({
  selectedService,
  onClearService,
  eyebrow = 'Have Something in Mind?',
  heading = "Let's build something meaningful.",
  lead = "Tell us what you're planning. We'll help you find the right digital solution.",
  ctaLabel = 'Start a Conversation',
  primaryCtaHref,
  primaryCtaExternal = true,
  secondaryCtaLabel,
  secondaryCtaHref,
  secondaryCtaExternal = false,
}: FinalCtaProps) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.16 });
  const spotRef = usePointerSurface<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const setSectionRef = (node: HTMLElement | null) => {
    ref.current = node;
    spotRef.current = node;
  };

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BRAND.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  const whatsappHref = buildWhatsAppHref(selectedService?.label);
  const mailtoHref = buildMailtoHref(selectedService?.label);

  return (
    <section
      id="contact"
      ref={setSectionRef}
      className={`cta-dark${isInView ? ' is-visible' : ''}`}
      aria-labelledby="cta-heading"
    >
      {/* Subtle geometric SVG accent */}
      <svg
        className="cta-dark__bg-svg"
        viewBox="0 0 660 460"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="430"
          cy="230"
          r="210"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1"
          pathLength={1}
          className="cta-dark__stroke"
        />
        <circle
          cx="430"
          cy="230"
          r="146"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          strokeDasharray="4 7"
        />
        <line
          x1="430"
          y1="20"
          x2="430"
          y2="440"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="0.9"
          pathLength={1}
          className="cta-dark__stroke"
        />
        <path
          d="M430 20A210 210 0 0 1 612 125"
          stroke="#315EFB"
          strokeWidth="1.6"
          pathLength={1}
          className="cta-dark__stroke"
        />
        <line
          x1="120"
          y1="230"
          x2="580"
          y2="230"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="0.9"
        />
      </svg>

      <div className="container cta-dark__inner">
        <div>
          <p className={`eyebrow eyebrow--dark cta-dark__eyebrow reveal${isInView ? ' is-visible' : ''}`}>
            {eyebrow}
          </p>

          {selectedService && (
            <div className="cta-dark__topic" role="status" aria-live="polite">
              <span className="cta-dark__topic-label">Enquiry focus:</span>
              <span>{selectedService.label}</span>
              <button
                type="button"
                className="cta-dark__topic-clear"
                aria-label="Clear selected service"
                onClick={onClearService}
              >
                <CloseIcon />
              </button>
            </div>
          )}

          <h2
            id="cta-heading"
            className={`cta-dark__heading reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '90ms' }}
          >
            {heading}
          </h2>

          <p
            className={`cta-dark__lead reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '170ms' }}
          >
            {lead}
          </p>

          <div
            className={`cta-dark__actions reveal${isInView ? ' is-visible' : ''}`}
            style={{ ['--reveal-delay' as string]: '240ms' }}
          >
            <PrimaryButton
              href={primaryCtaHref ?? whatsappHref}
              variant="light"
              external={primaryCtaExternal}
            >
              {ctaLabel}
            </PrimaryButton>
            {secondaryCtaLabel && secondaryCtaHref && (
              <SecondaryButton
                href={secondaryCtaHref}
                variant="outline"
                icon={secondaryCtaExternal ? 'ne' : 'none'}
                external={secondaryCtaExternal}
                className="btn--dark-outline"
              >
                {secondaryCtaLabel}
              </SecondaryButton>
            )}
          </div>
        </div>

        <div
          className={`cta-dark__contact-card reveal${isInView ? ' is-visible' : ''}`}
          style={{ ['--reveal-delay' as string]: '220ms' }}
        >
          <div className="cta-dark__channel">
            <span className="cta-dark__channel-label">Direct Email</span>
            <div className="cta-dark__channel-row">
              <a
                href={mailtoHref}
                className="cta-dark__channel-link contact-inline-link"
              >
                <GmailIcon className="brand-icon--md" />
                <span>{BRAND.email}</span>
              </a>
              <button
                type="button"
                className="cta-dark__copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy business email address"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="cta-dark__channel">
            <span className="cta-dark__channel-label">WhatsApp</span>
            <div className="cta-dark__channel-row">
              <a
                href={whatsappHref}
                className="cta-dark__channel-link contact-inline-link tabular"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="brand-icon--md" />
                <span>{BRAND.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
