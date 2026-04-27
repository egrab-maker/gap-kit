import React, { useState, useEffect } from "react";

export interface FilterChip {
  label: string;
  value: string;
  /** If true, chip has a dropdown chevron */
  hasDropdown?: boolean;
}

export interface ActiveFilter {
  label: string;
  value: string;
}

export interface FilterSection {
  title: string;
  count?: number;
  subtitle?: string;
  children?: React.ReactNode;
}

export interface FilterControlsProps {
  /** Available filter chips (e.g. Category, Size, Color) */
  chips?: FilterChip[];
  /** Currently active chip value */
  activeChip?: string;
  /** Called when a chip is clicked */
  onChipClick?: (value: string) => void;
  /** Active filter tags */
  activeFilters?: ActiveFilter[];
  /** Called when an active filter's X is clicked */
  onRemoveFilter?: (value: string) => void;
  /** Called when "Clear all" is clicked */
  onClearAll?: () => void;
  /** Result count text, e.g. "128 Results" */
  resultCount?: string;
  className?: string;
}

function FilterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseSmall() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M1 1l8 8M9 1l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function FilterControls({
  chips = [],
  activeChip,
  onChipClick,
  activeFilters = [],
  onRemoveFilter,
  onClearAll,
  resultCount,
  className,
}: FilterControlsProps) {
  const classes = ["gap-filter-controls", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      {chips.length > 0 && (
        <div className="gap-filter-chips">
          {chips.map((chip) => {
            const isActive = chip.value === activeChip;
            return (
              <button
                key={chip.value}
                type="button"
                className={`gap-filter-chip${isActive ? " gap-filter-chip--active" : ""}`}
                onClick={() => onChipClick?.(chip.value)}
              >
                {chip.value === "filter-sort" && (
                  <span className="gap-filter-chip-icon">
                    <FilterIcon />
                  </span>
                )}
                <span>{chip.label}</span>
                {chip.hasDropdown && <ChevronDown />}
              </button>
            );
          })}
        </div>
      )}

      {(activeFilters.length > 0 || resultCount) && (
        <div className="gap-filter-active-row">
          {activeFilters.length > 0 && (
            <>
              <button
                type="button"
                className="gap-filter-clear-all"
                onClick={onClearAll}
              >
                Clear all
              </button>
              <div className="gap-filter-active-tags">
                {activeFilters.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    className="gap-filter-active-tag"
                    onClick={() => onRemoveFilter?.(f.value)}
                  >
                    <span>{f.label}</span>
                    <CloseSmall />
                  </button>
                ))}
              </div>
            </>
          )}
          {resultCount && (
            <span className="gap-filter-result-count">{resultCount}</span>
          )}
        </div>
      )}
    </div>
  );
}

export interface FilterDrawerProps {
  /** Whether the drawer is open */
  open: boolean;
  /** Drawer header title */
  title?: string;
  /** Called when the drawer should close */
  onClose: () => void;
  /** Filter sections displayed as accordion rows */
  sections?: FilterSection[];
  /** Index of the section to auto-expand when the drawer opens */
  defaultExpandedIndex?: number;
  /** Label for the apply button */
  applyLabel?: string;
  /** Called when the apply button is clicked */
  onApply?: () => void;
  className?: string;
}

function DrawerChevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`gap-filter-drawer-chevron${expanded ? " gap-filter-drawer-chevron--up" : ""}`}
    >
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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

export function FilterDrawer({
  open,
  title = "Filter & Sort",
  onClose,
  sections = [],
  defaultExpandedIndex,
  applyLabel = "Apply",
  onApply,
  className,
}: FilterDrawerProps) {
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(
    new Set(),
  );

  useEffect(() => {
    if (open) {
      setExpandedIndices(
        defaultExpandedIndex != null ? new Set([defaultExpandedIndex]) : new Set(),
      );
    }
  }, [open, defaultExpandedIndex]);

  if (!open) return null;

  const toggle = (index: number) => {
    setExpandedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const classes = ["gap-filter-drawer-overlay", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div
        className="gap-filter-drawer-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="gap-filter-drawer" role="dialog" aria-label={title}>
        <div className="gap-filter-drawer-header">
          <h2 className="gap-filter-drawer-title">{title}</h2>
          <button
            type="button"
            className="gap-filter-drawer-close"
            aria-label="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="gap-filter-drawer-body">
          {sections.map((section, i) => {
            const isExpanded = expandedIndices.has(i);
            return (
              <div key={i} className="gap-filter-drawer-section">
                <hr className="gap-divider gap-divider--subtle" />
                <button
                  type="button"
                  className="gap-filter-drawer-section-header"
                  aria-expanded={isExpanded}
                  onClick={() => toggle(i)}
                >
                  <div className="gap-filter-drawer-section-title-group">
                    <span className="gap-filter-drawer-section-title">
                      {section.title}
                      {section.count != null && (
                        <span className="gap-filter-drawer-section-count">
                          {" "}
                          ({section.count})
                        </span>
                      )}
                    </span>
                    {!isExpanded && section.subtitle && (
                      <span className="gap-filter-drawer-section-subtitle">
                        {section.subtitle}
                      </span>
                    )}
                  </div>
                  <DrawerChevron expanded={isExpanded} />
                </button>
                {isExpanded && section.children && (
                  <div className="gap-filter-drawer-section-content">
                    {section.children}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {onApply && (
          <div className="gap-filter-drawer-footer">
            <button
              type="button"
              className="gap-filter-drawer-apply"
              onClick={onApply}
            >
              {applyLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
