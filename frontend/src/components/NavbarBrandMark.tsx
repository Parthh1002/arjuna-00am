/**
 * Bold, ultra-crisp horizontal Navbar brand lockup.
 * Pairs the exact official ARJUNA 00AM symbol artwork (tight-trimmed, crisp 1:1)
 * with razor-sharp display typography matching the original black/grey palette
 * and tagline—so the mark stays unmistakably large, readable, and alive inside
 * the header across desktop, tablet, and mobile.
 */
export function NavbarBrandMark() {
  return (
    <span className="nav-brand">
      <span className="nav-brand__symbol-box">
        <img
          src="/brand/arjuna-symbol.webp"
          alt="ARJUNA 00AM symbol"
          width={512}
          height={512}
          decoding="sync"
          loading="eager"
          fetchPriority="high"
          className="nav-brand__symbol"
        />
        <span className="nav-brand__sheen" aria-hidden="true" />
        <span className="nav-brand__dot" aria-hidden="true" />
      </span>

      <span className="nav-brand__divider" aria-hidden="true" />

      <span className="nav-brand__text">
        <span className="nav-brand__wordmark">
          <span className="nav-brand__arjuna">ARJUNA</span>
          <span className="nav-brand__zero">00AM</span>
        </span>
        <span className="nav-brand__tagline">DREAM. CODE. CREATE.</span>
        <span className="nav-brand__underline" aria-hidden="true" />
      </span>
    </span>
  );
}
