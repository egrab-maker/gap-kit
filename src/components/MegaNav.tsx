import React, { useState } from "react";

export interface MegaNavDepartment {
  label: string;
  href?: string;
  /** If true, label renders in sale/red color */
  sale?: boolean;
  /** Category columns shown in the dropdown when hovered */
  categories?: MegaNavCategory[];
  /** Marketing images shown alongside the categories */
  marketingImages?: MegaNavMarketingImage[];
}

export interface MegaNavCategory {
  title: string;
  links: { label: string; href: string }[];
}

export interface MegaNavMarketingImage {
  imageUrl: string;
  alt?: string;
  label: string;
  href: string;
  /** Where to place this image in the dropdown. Defaults to "right". */
  position?: "left" | "right";
}

export interface MegaNavProps {
  /** Logo node (can be GapLogo or any ReactNode) */
  logo?: React.ReactNode;
  /** Callback when logo is clicked */
  onLogoClick?: () => void;
  /** Department links */
  departments: MegaNavDepartment[];
  /** Utility links (top-right: Find a Store, Rewards, etc.) */
  utilityLinks?: { label: string; href: string }[];
  /** Slot for the search input on the far right */
  searchSlot?: React.ReactNode;
  className?: string;
}

export function MegaNav({
  logo,
  onLogoClick,
  departments,
  utilityLinks = [],
  searchSlot,
  className,
}: MegaNavProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeDept =
    activeIndex != null ? departments[activeIndex] : undefined;
  const hasDropdown =
    activeDept &&
    ((activeDept.categories && activeDept.categories.length > 0) ||
      (activeDept.marketingImages && activeDept.marketingImages.length > 0));

  const leftImages = activeDept?.marketingImages?.filter(
    (img) => img.position === "left"
  ) ?? [];
  const rightImages = activeDept?.marketingImages?.filter(
    (img) => img.position !== "left"
  ) ?? [];

  const classes = ["gap-mega-nav", className].filter(Boolean).join(" ");

  return (
    <nav
      className={classes}
      onMouseLeave={() => setActiveIndex(null)}
      aria-label="Main navigation"
    >
      {utilityLinks.length > 0 && (
        <div className="gap-mega-nav-utility">
          {utilityLinks.map((link, i) => (
            <React.Fragment key={i}>
              {i > 0 && (
                <span className="gap-mega-nav-utility-sep" aria-hidden="true">
                  /
                </span>
              )}
              <a href={link.href} className="gap-mega-nav-utility-link">
                {link.label}
              </a>
            </React.Fragment>
          ))}
        </div>
      )}

      <div className="gap-mega-nav-bar">
        {logo && (
          <button
            type="button"
            className="gap-mega-nav-logo"
            onClick={onLogoClick}
            aria-label="Home"
          >
            {logo}
          </button>
        )}

        <div className="gap-mega-nav-departments">
          {departments.map((dept, i) => (
            <a
              key={i}
              href={dept.href ?? "#"}
              className={`gap-mega-nav-dept${dept.sale ? " gap-mega-nav-dept--sale" : ""}${activeIndex === i ? " gap-mega-nav-dept--active" : ""}`}
              onMouseEnter={() => setActiveIndex(i)}
            >
              {dept.label}
            </a>
          ))}
        </div>

        {searchSlot && (
          <div className="gap-mega-nav-search">{searchSlot}</div>
        )}
      </div>

      {hasDropdown && (
        <div
          className="gap-mega-nav-dropdown"
          onMouseEnter={() => {}}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <div className="gap-mega-nav-dropdown-inner">
            <div className="gap-mega-nav-dropdown-slot">
              {leftImages.map((img, mi) => (
                <div key={`l${mi}`} className="gap-mega-nav-marketing">
                  <div className="gap-mega-nav-marketing-img-wrapper">
                    <img
                      src={img.imageUrl}
                      alt={img.alt ?? ""}
                      className="gap-mega-nav-marketing-img"
                    />
                  </div>
                  <a href={img.href} className="gap-mega-nav-marketing-link">
                    {img.label}
                  </a>
                </div>
              ))}
            </div>
            <div className="gap-mega-nav-dropdown-categories">
              {activeDept!.categories?.map((cat, ci) => (
                <div key={ci} className="gap-mega-nav-category">
                  <h3 className="gap-mega-nav-category-title">{cat.title}</h3>
                  <ul className="gap-mega-nav-category-links">
                    {cat.links.map((link, li) => (
                      <li key={li}>
                        <a
                          href={link.href}
                          className="gap-mega-nav-category-link"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="gap-mega-nav-dropdown-slot">
              {rightImages.map((img, mi) => (
                <div key={`r${mi}`} className="gap-mega-nav-marketing">
                  <div className="gap-mega-nav-marketing-img-wrapper">
                    <img
                      src={img.imageUrl}
                      alt={img.alt ?? ""}
                      className="gap-mega-nav-marketing-img"
                    />
                  </div>
                  <a href={img.href} className="gap-mega-nav-marketing-link">
                    {img.label}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
