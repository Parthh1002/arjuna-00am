import type { MouseEventHandler, ReactNode, RefObject } from 'react';
import { useMagnetic } from '../hooks/useInteractiveMotion';
import { ArrowDown, ArrowUpRight } from './Icons';

interface SecondaryButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'outline' | 'text';
  icon?: 'ne' | 'down' | 'none';
  external?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  magnetic?: boolean;
}

export function SecondaryButton({
  children,
  href,
  variant = 'outline',
  icon = 'ne',
  external = false,
  className,
  onClick,
  type = 'button',
  ariaLabel,
  magnetic = true,
}: SecondaryButtonProps) {
  const useMag = magnetic && variant !== 'text';
  const magneticRef = useMagnetic<HTMLElement>(useMag ? 3.5 : 0);
  const variantClass = variant === 'text' ? 'btn--text' : 'btn--secondary';
  const classes = [
    'btn',
    variantClass,
    useMag ? 'btn--magnetic' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
  const iconNode =
    icon === 'ne' ? <ArrowUpRight /> : icon === 'down' ? <ArrowDown /> : null;

  if (href) {
    return (
      <a
        ref={magneticRef as RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        <span className="btn__label">{children}</span>
        {iconNode}
      </a>
    );
  }

  return (
    <button
      ref={magneticRef as RefObject<HTMLButtonElement>}
      type={type}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className="btn__label">{children}</span>
      {iconNode}
    </button>
  );
}
