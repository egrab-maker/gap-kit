import React from "react";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  if (items.length === 0) return null;

  const classes = ["gap-breadcrumb", className].filter(Boolean).join(" ");

  return (
    <nav aria-label="Breadcrumb" className={classes}>
      <ol className="gap-breadcrumb-list">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="gap-breadcrumb-item">
              {i > 0 && (
                <span className="gap-breadcrumb-separator" aria-hidden="true">
                  /
                </span>
              )}
              <a
                href={item.href}
                className={`gap-breadcrumb-link${isLast && items.length > 1 ? " gap-breadcrumb-link--current" : ""}`}
                {...(isLast && items.length > 1
                  ? { "aria-current": "page" as const }
                  : {})}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
