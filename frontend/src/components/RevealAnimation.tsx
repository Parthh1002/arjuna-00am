import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface RevealAnimationProps {
  children: ReactNode;
  delayMs?: number;
  mode?: 'fade-up' | 'mask';
  isInView?: boolean;
  className?: string;
}

export function RevealAnimation({
  children,
  delayMs = 0,
  mode = 'fade-up',
  isInView: controlledInView,
  className,
}: RevealAnimationProps) {
  const { ref, isInView: observedInView } = useInView<HTMLDivElement>();
  const isControlled = typeof controlledInView === 'boolean';
  const visible = isControlled ? controlledInView : observedInView;

  const style: CSSProperties | undefined =
    delayMs > 0 ? ({ ['--reveal-delay' as string]: `${delayMs}ms` } as CSSProperties) : undefined;

  if (mode === 'mask') {
    return (
      <span
        ref={isControlled ? undefined : ref}
        className={`reveal-mask${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      >
        <span className="reveal-mask__inner" style={style}>
          {children}
        </span>
      </span>
    );
  }

  return (
    <div
      ref={isControlled ? undefined : ref}
      className={`reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={style}
    >
      {children}
    </div>
  );
}
