import type { MouseEventHandler, ReactNode } from 'react';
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
}: PrimaryButtonProps) {
  const variantClass = variant === 'light' ? 'btn--light' : 'btn--primary';
  const classes = className ? `btn ${variantClass} ${className}` : `btn ${variantClass}`;
  const iconNode = icon === 'ne' ? <ArrowUpRight /> : null;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        tabIndex={tabIndex}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {children}
        {iconNode}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      aria-label={ariaLabel}
      tabIndex={tabIndex}
      onClick={onClick}
    >
      {children}
      {iconNode}
    </button>
  );
}
