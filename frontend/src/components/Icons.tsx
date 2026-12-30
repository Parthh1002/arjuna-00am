import type { IndustryItem, ValueItem } from '../data/brand';

interface IconProps {
  className?: string;
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg
      className={className ? `icon-ne ${className}` : 'icon-ne'}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg
      className={className ? `icon-down ${className}` : 'icon-down'}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 3.2V12.8M8 12.8L3.8 8.6M8 12.8L12.2 8.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ArrowUp({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 12.8V3.2M8 3.2L3.8 7.4M8 3.2L12.2 7.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="5.5"
        y="5.5"
        width="8"
        height="8"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M10.5 5.5V2.5H2.5V10.5H5.5"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8.5L6.2 11.7L13 4.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 4.5L6 8L9.5 4.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function FlipCueIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13 6.5A5.2 5.2 0 0 0 3.7 4.8L2.5 6.2"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
      <path d="M2.5 3.2V6.3H5.6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
      <path
        d="M3 9.5A5.2 5.2 0 0 0 12.3 11.2L13.5 9.8"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
      <path d="M13.5 12.8V9.7H10.4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
    </svg>
  );
}

export function ValueIcon({
  iconKey,
  className,
}: {
  iconKey: ValueItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'design':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="20" height="20" stroke="currentColor" strokeWidth="1.25" />
          <path d="M4 14H24M14 4V24" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'engineering':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M4 20L14 25L24 20" stroke="currentColor" strokeWidth="1.25" />
          <path d="M4 14L14 19L24 14" stroke="currentColor" strokeWidth="1.25" />
          <polygon points="14,3 24,8 14,13 4,8" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'execution':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="6" cy="20" r="2.5" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="22" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8.5 18.2L19.5 9.8" stroke="currentColor" strokeWidth="1.25" />
          <path d="M13 8H22" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
          <path d="M6 20H15" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
        </svg>
      );
    case 'support':
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="14" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M14 4.5V9.5M14 18.5V23.5M4.5 14H9.5M18.5 14H23.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
  }
}

export function IndustryIcon({
  iconKey,
  className,
}: {
  iconKey: IndustryItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'education':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M2.5 9.5L12 5L21.5 9.5L12 14L2.5 9.5Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M6 11.4V16.2C6 16.2 8.4 18.2 12 18.2C15.6 18.2 18 16.2 18 16.2V11.4" stroke="currentColor" strokeWidth="1.25" />
          <path d="M21.5 9.5V15.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'healthcare':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" stroke="currentColor" strokeWidth="1.25" />
          <path d="M12 8V16M8 12H16" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'retail':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 8.5H19.5L18.2 20H5.8L4.5 8.5Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8.5 8.5V6.8C8.5 4.9 10 3.5 12 3.5C14 3.5 15.5 4.9 15.5 6.8V8.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'realestate':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 20V9.5L12 4L20 9.5V20H4Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M9.5 20V13.5H14.5V20" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'hospitality':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 17H20" stroke="currentColor" strokeWidth="1.25" />
          <path d="M5.5 17C5.5 12.6 8.4 9.5 12 9.5C15.6 9.5 18.5 12.6 18.5 17" stroke="currentColor" strokeWidth="1.25" />
          <path d="M12 6.5V9.5M9.5 6.5H14.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M3 19.5H21" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'professional':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="7" width="17" height="12.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8.5 7V4.8C8.5 4.35 8.85 4 9.3 4H14.7C15.15 4 15.5 4.35 15.5 4.8V7" stroke="currentColor" strokeWidth="1.25" />
          <path d="M3.5 12H20.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'startups':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 18.5L10.5 12L14 15.5L20 7.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M14.5 7.5H20V13" stroke="currentColor" strokeWidth="1.25" />
          <path d="M4 20.5H20" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
        </svg>
      );
    case 'manufacturing':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3.5 20V11L9.5 14.5V11L15.5 14.5V5H20.5V20H3.5Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M7.5 20V17M12 20V17M16.5 20V17" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
  }
}
