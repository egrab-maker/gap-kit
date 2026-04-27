import React from "react";

export interface BrandLink {
  label: string;
  href: string;
}

export interface GlobalHeaderProps {
  /** Sister brand links (e.g. Gap, Old Navy, etc.) */
  brands?: BrandLink[];
  /** Promotional banner text */
  promoText?: string;
  /** Links shown after the promo text */
  promoLinks?: { label: string; href: string }[];
  /** Number of items in the shopping bag */
  bagCount?: number;
  /** Callback when bag icon is clicked */
  onBagClick?: () => void;
  /** Callback when account icon is clicked */
  onAccountClick?: () => void;
  /** Callback when the logo is clicked */
  onLogoClick?: () => void;
  className?: string;
}

const defaultBrands: BrandLink[] = [
  { label: "Gap", href: "#" },
  { label: "Gap Factory", href: "#" },
  { label: "Old Navy", href: "#" },
  { label: "Banana Republic", href: "#" },
  { label: "Athleta", href: "#" },
  { label: "Banana Republic Factory", href: "#" },
];

function AccountIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      width="18"
      height="24"
      viewBox="0 0 18 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        className="gap-global-header-bag-icon-body"
        d="M1 7h16v15H1V7Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        className="gap-global-header-bag-icon-handle"
        d="M5 7V5a4 4 0 0 1 8 0v2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GlobalHeader({
  brands = defaultBrands,
  promoText = "Free shipping on $50+ for Rewards Members",
  promoLinks = [
    { label: "Sign In or Join", href: "#" },
    { label: "Details", href: "#" },
  ],
  bagCount,
  onBagClick,
  onAccountClick,
  onLogoClick,
  className,
}: GlobalHeaderProps) {
  const classes = ["gap-global-header", className].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      <div className="gap-global-header-bar">
        <div className="gap-global-header-brands">
          {brands.map((brand, i) => (
            <a key={i} href={brand.href} className="gap-global-header-brand">
              {brand.label}
            </a>
          ))}
        </div>

        <div className="gap-global-header-promo">
          <span className="gap-global-header-promo-text">{promoText}</span>
          {promoLinks.length > 0 && (
            <span className="gap-global-header-promo-links">
              {promoLinks.map((link, i) => (
                <a key={i} href={link.href} className="gap-global-header-promo-link">
                  {link.label}
                </a>
              ))}
            </span>
          )}
        </div>

        <div className="gap-global-header-actions">
          <button
            type="button"
            className="gap-global-header-icon-btn"
            aria-label="Account"
            onClick={onAccountClick}
          >
            <AccountIcon />
          </button>
          <button
            type="button"
            className={`gap-global-header-icon-btn gap-global-header-bag${bagCount != null && bagCount > 0 ? " gap-global-header-bag--has-items" : ""}`}
            aria-label={`Shopping bag${bagCount ? `, ${bagCount} items` : ""}`}
            onClick={onBagClick}
          >
            <BagIcon />
            {bagCount != null && bagCount > 0 && (
              <span className="gap-global-header-badge">{bagCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
