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

/* Official Brand & Contact Symbols */
export function GmailIcon({ className }: IconProps) {
  return (
    <svg
      className={className ? `brand-icon ${className}` : 'brand-icon'}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 6.8V18.2C2.5 19.2 3.3 20 4.3 20H6.5V11.3L12 15.4L17.5 11.3V20H19.7C20.7 20 21.5 19.2 21.5 18.2V6.8C21.5 5.3 19.8 4.4 18.6 5.3L12 10.25L5.4 5.3C4.2 4.4 2.5 5.3 2.5 6.8Z"
        fill="#FFFFFF"
      />
      <path d="M2.5 7.4V18.2C2.5 19.2 3.3 20 4.3 20H6.5V11.2L2.5 8.2V7.4Z" fill="#4285F4" />
      <path d="M21.5 7.4V18.2C21.5 19.2 20.7 20 19.7 20H17.5V11.2L21.5 8.2V7.4Z" fill="#34A853" />
      <path d="M17.5 11.2V5.95L18.6 5.15C19.8 4.28 21.5 5.14 21.5 6.62V8.2L17.5 11.2Z" fill="#FBBC04" />
      <path d="M6.5 11.2V5.95L12 10.05L17.5 5.95V11.2L12 15.3L6.5 11.2Z" fill="#EA4335" />
      <path d="M2.5 6.62C2.5 5.14 4.2 4.28 5.4 5.15L6.5 5.95V11.2L2.5 8.2V6.62Z" fill="#C5221F" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg
      className={className ? `brand-icon ${className}` : 'brand-icon'}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2.25C6.62 2.25 2.25 6.62 2.25 12C2.25 13.78 2.73 15.45 3.57 16.89L2.25 21.75L7.23 20.45C8.63 21.22 10.26 21.75 12 21.75C17.38 21.75 21.75 17.38 21.75 12C21.75 6.62 17.38 2.25 12 2.25Z"
        fill="#25D366"
      />
      <path
        d="M16.95 14.37C16.71 14.25 15.52 13.66 15.3 13.58C15.08 13.5 14.92 13.46 14.76 13.7C14.6 13.94 14.14 14.48 14 14.64C13.86 14.8 13.72 14.82 13.48 14.7C13.24 14.58 12.46 14.32 11.54 13.5C10.82 12.86 10.34 12.07 10.2 11.83C10.06 11.59 10.18 11.46 10.3 11.34C10.41 11.23 10.54 11.06 10.66 10.92C10.78 10.78 10.82 10.68 10.9 10.52C10.98 10.36 10.94 10.22 10.88 10.1C10.82 9.98 10.34 8.8 10.14 8.32C9.95 7.85 9.75 7.91 9.6 7.91H9.14C8.98 7.91 8.72 7.97 8.5 8.21C8.28 8.45 7.66 9.03 7.66 10.21C7.66 11.39 8.52 12.53 8.64 12.69C8.76 12.85 10.33 15.27 12.74 16.31C13.31 16.56 13.76 16.71 14.11 16.82C14.69 17 15.21 16.98 15.63 16.91C16.09 16.84 17.05 16.33 17.25 15.77C17.45 15.21 17.45 14.73 17.39 14.63C17.33 14.53 17.19 14.49 16.95 14.37Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg
      className={className ? `brand-icon ${className}` : 'brand-icon'}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
      <path
        d="M7.65 9.75H5.25V17.75H7.65V9.75ZM6.45 6C5.68 6 5.05 6.63 5.05 7.4C5.05 8.17 5.68 8.8 6.45 8.8C7.22 8.8 7.85 8.17 7.85 7.4C7.85 6.63 7.22 6 6.45 6ZM13.5 9.55C12.33 9.55 11.55 10.19 11.23 10.8H11.2V9.75H8.9V17.75H11.3V13.79C11.3 12.75 11.5 11.74 12.79 11.74C14.06 11.74 14.08 12.93 14.08 13.86V17.75H16.48V13.36C16.48 11.2 16.01 9.55 13.5 9.55Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg
      className={className ? `brand-icon ${className}` : 'brand-icon'}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#16A34A" />
      <path
        d="M16.95 14.78L15.17 14.11C14.75 13.95 14.28 14.07 13.99 14.4L13.26 15.22C11.61 14.37 10.26 13.02 9.41 11.37L10.23 10.64C10.56 10.35 10.68 9.88 10.52 9.46L9.85 7.68C9.65 7.16 9.08 6.89 8.55 7.05L7.12 7.48C6.65 7.62 6.35 8.08 6.4 8.57C6.89 13.35 10.65 17.11 15.43 17.6C15.92 17.65 16.38 17.35 16.52 16.88L16.95 15.45C17.11 14.92 16.84 14.35 16.32 14.15Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <svg
      className={className ? `brand-icon ${className}` : 'brand-icon'}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" fill="#315EFB" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9" stroke="#FFFFFF" strokeWidth="1.4" />
      <path d="M3.2 9H20.8M3.2 15H20.8" stroke="#FFFFFF" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="9.2" stroke="#315EFB" strokeWidth="0.6" />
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
