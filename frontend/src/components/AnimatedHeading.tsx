import type { ReactNode } from 'react';

interface AnimatedHeadingProps {
  lines: readonly string[];
  accentIndex?: number;
  id?: string;
  className?: string;
  as?: 'h1' | 'h2';
  baseDelayMs?: number;
  staggerMs?: number;
  children?: ReactNode;
}

/**
 * Editorial masked line-by-line hero / section headline entrance.
 * Uses pure CSS transforms & clip-path with prefers-reduced-motion fallback.
 */
export function AnimatedHeading({
  lines,
  accentIndex,
  id,
  className,
  as = 'h1',
  baseDelayMs = 130,
  staggerMs = 95,
}: AnimatedHeadingProps) {
  const Tag = as;

  return (
    <Tag id={id} className={className}>
      {lines.map((line, idx) => (
        <span key={line} className="hero__line">
          <span
            className={`hero__line-inner${accentIndex === idx ? ' hero__accent' : ''}`}
            style={{
              ['--line-delay' as string]: `${baseDelayMs + idx * staggerMs}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
