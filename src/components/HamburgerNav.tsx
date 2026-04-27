import React from "react";

export interface HamburgerNavItem {
  label: string;
  href?: string;
  /** Whether to show a right chevron indicating sub-navigation */
  hasChildren?: boolean;
  onClick?: () => void;
}

export interface HamburgerNavSection {
  items: HamburgerNavItem[];
  /** If true, section renders on a subtle gray background */
  secondary?: boolean;
}

export interface HamburgerNavProps {
  /** Whether the drawer is open */
  open: boolean;
  /** Called when the drawer should close */
  onClose: () => void;
  /** Primary navigation sections */
  sections: HamburgerNavSection[];
  /** Content rendered above the primary nav (e.g. promo banners) */
  headerSlot?: React.ReactNode;
  /** Search placeholder text */
  searchPlaceholder?: string;
  /** Called when a search is submitted */
  onSearch?: (value: string) => void;
  className?: string;
}

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function HamburgerNav({
  open,
  onClose,
  sections,
  headerSlot,
  searchPlaceholder = "Search Gap",
  onSearch,
  className,
}: HamburgerNavProps) {
  const [searchValue, setSearchValue] = React.useState("");

  if (!open) return null;

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearch?.(searchValue);
    }
  };

  const classes = ["gap-hamburger-nav", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <div
        className="gap-hamburger-nav-overlay"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav className="gap-hamburger-nav-panel" aria-label="Main navigation">
        {headerSlot}

        <div className="gap-hamburger-nav-search">
          <span className="gap-hamburger-nav-search-icon">
            <SearchIcon />
          </span>
          <input
            type="search"
            className="gap-hamburger-nav-search-input"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            aria-label={searchPlaceholder}
          />
        </div>

        <div className="gap-hamburger-nav-body">
          {sections.map((section, si) => (
            <div
              key={si}
              className={`gap-hamburger-nav-section${section.secondary ? " gap-hamburger-nav-section--secondary" : ""}`}
            >
              {section.items.map((item, ii) => (
                <div key={ii} className="gap-hamburger-nav-row">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="gap-hamburger-nav-link"
                      onClick={item.onClick}
                    >
                      <span className="gap-hamburger-nav-label">
                        {item.label}
                      </span>
                      {item.hasChildren && <ChevronRight />}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="gap-hamburger-nav-link"
                      onClick={item.onClick}
                    >
                      <span className="gap-hamburger-nav-label">
                        {item.label}
                      </span>
                      {item.hasChildren && <ChevronRight />}
                    </button>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </nav>
      <button
        type="button"
        className="gap-hamburger-nav-close"
        aria-label="Close navigation"
        onClick={onClose}
      >
        <CloseIcon />
      </button>
    </div>
  );
}
