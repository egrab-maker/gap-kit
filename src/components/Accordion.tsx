import React, { useState } from "react";

export interface AccordionItemProps {
  title: string;
  count?: string | number;
  subtitle?: string;
  /** Text shown in expanded header instead of subtitle (e.g. selected filter values) */
  attributes?: string;
  defaultExpanded?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function AccordionItem({
  title,
  count,
  subtitle,
  attributes,
  defaultExpanded = false,
  children,
  className,
}: AccordionItemProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const classes = [
    "gap-accordion-item",
    expanded && "gap-accordion-item--expanded",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <hr className="gap-divider gap-divider--subtle" />
      <div className="gap-accordion-header">
        <button
          type="button"
          className="gap-accordion-trigger"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
        >
          <span className="gap-accordion-title-group">
            <span className="gap-accordion-title">{title}</span>
            {count != null && (
              <span className="gap-accordion-count">({count})</span>
            )}
          </span>
          <svg
            className={`gap-accordion-chevron${expanded ? " gap-accordion-chevron--up" : ""}`}
            width="10"
            height="6"
            viewBox="0 0 10 6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M1 1L5 5L9 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {!expanded && subtitle && (
          <span className="gap-accordion-subtitle">{subtitle}</span>
        )}
        {expanded && attributes && (
          <span className="gap-accordion-subtitle">{attributes}</span>
        )}
      </div>
      {expanded && (
        <div className="gap-accordion-content">{children}</div>
      )}
    </div>
  );
}

export interface AccordionProps {
  children: React.ReactNode;
  className?: string;
}

export function Accordion({ children, className }: AccordionProps) {
  const classes = ["gap-accordion", className].filter(Boolean).join(" ");
  return <div className={classes}>{children}</div>;
}
