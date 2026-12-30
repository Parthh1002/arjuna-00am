import type { MouseEventHandler, ReactNode, RefObject } from 'react';
import { useMagnetic } from '../hooks/useInteractiveMotion';
import { ArrowUpRight } from './Icons';

interface PrimaryButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'dark' | 'light';
  icon?: 'ne' | 'none';
  external?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  tabIndex?: number;
  magnetic?: boolean;
}

export function PrimaryButton({
  children,
  href,
  variant = 'dark',
  icon = 'ne',
  external = false,
  className,
  onClick,
  type = 'button',
  ariaLabel,
  tabIndex,
  magnetic = true,
}: PrimaryButtonProps) {
  const magneticRef = useMagnetic<HTMLElement>(magnetic ? 4.5 : 0);
  const variantClass = variant === 'light' ? 'btn--light' : 'btn--primary';
  const classes = [
    'btn',
    variantClass,
    magnetic ? 'btn--magnetic' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
  const iconNode = icon === 'ne' ? <ArrowUpRight /> : null;

  if (href) {
    return (
      <a
        ref={magneticRef as RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        aria-label={ariaLabel}
        tabIndex={tabIndex}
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
      tabIndex={tabIndex}
      onClick={onClick}
    >
      <span className="btn__label">{children}</span>
      {iconNode}
    </button>
  );
}
