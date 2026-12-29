# ARJUNA 00AM — Global Design System Lock

The existing homepage (`src/App.tsx`) is the master design reference. All future pages must reuse the established tokens, styles, and shared components without redesigning the homepage or introducing a separate visual language.

## Brand Identity & Official Logo
- Authoritative logo file: `public/brand/arjuna-00am-logo.jpg` (`2000 × 1500`, `4:3`).
- Always render via `<BrandLogo />`. Never recreate, redraw, crop, distort, filter, shadow, or replace it with typed text or a generic icon.
- Keep `#FFFFFF` opaque background behind the logo (including sticky scrolled navbar) and `object-fit: contain`.
- Consistent dimensions across desktop (`88px` height), tablet (`82px`), and mobile (`76px`).
- Never fabricate company registration status ("Private Limited"), client counts, testimonials, projects, or achievements. Never display YouTube until available.

## Locked Visual Tokens (`src/styles/tokens.css`)
- Background: `#FFFFFF` (`--bg`)
- Muted Surface: `#F7F7F5` (`--surface`)
- Primary Ink: `#171717` (`--ink`)
- Secondary Ink: `#737373` (`--muted-ink`)
- Hairline Border: `#EAEAEA` (`--border`)
- Accent: `#315EFB` (`--accent`)
- Dark Band: `#171717` (`--dark-bg`)
- Headings: `Manrope` (`--font-display`)
- Body: `Inter` (`--font-sans`)
- Spacing: `8px` scale (`--space-1` to `--space-20`)
- Max Width: `1440px` (`--container-max`)
- Page Padding: `clamp(20px, 4.4vw, 64px)` (`--page-px`)
- Radii: restrained `0px`–`4px`

## Shared Reusable Components (`src/components/index.ts`)
- `Navbar` — sticky header, official `<BrandLogo />`, animated underlines, accessible mobile drawer.
- `Footer` — minimalist 4-column layout with official `<BrandLogo />`, official links, copyright, and back-to-top.
- `BrandLogo` — untouched official logo asset component.
- `PrimaryButton` — dark or light solid button with subtle accent hover and arrow nudge.
- `SecondaryButton` — outline or editorial text button.
- `SectionHeading` — eyebrow + Manrope heading + optional lead paragraph.
- `PageTransition` — subtle route/page mount entrance (wraps page body inside `<main>`).
- `RevealAnimation` — IntersectionObserver scroll reveal (`fade-up` or `mask`).
- `ContactCTA` — dark `#171717` enquiry band wired to WhatsApp (`+91 88660 77505`) and `arjuna00am@gmail.com`.

## Motion & Accessibility Rules
- Animate `transform` and `opacity` with `--ease-out-expo` / `--ease-out-quint`.
- Always respect `prefers-reduced-motion: reduce`.
- Keep keyboard focus indicators (`:focus-visible`), semantic HTML, and zero horizontal overflow (`360px`–`1440px+`).
- No stock images unless explicitly requested.
