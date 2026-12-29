import type { MouseEventHandler, ReactNode } from 'react';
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
}: SecondaryButtonProps) {
  const variantClass = variant === 'text' ? 'btn--text' : 'btn--secondary';
  const classes = className ? `btn ${variantClass} ${className}` : `btn ${variantClass}`;
  const iconNode =
    icon === 'ne' ? <ArrowUpRight /> : icon === 'down' ? <ArrowDown /> : null;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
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
      onClick={onClick}
    >
      {children}
      {iconNode}
    </button>
  );
}
