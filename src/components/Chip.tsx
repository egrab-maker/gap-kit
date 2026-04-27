import React from "react";

export interface ChipProps {
  label: string;
  onDismiss?: () => void;
  swatch?: string;
  className?: string;
}

function DismissIcon() {
  return (
    <svg
      className="gap-chip-dismiss-icon"
      width="9"
      height="9"
      viewBox="0 0 9 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 1L4.5 4.5M4.5 4.5L8 8M4.5 4.5L8 1M4.5 4.5L1 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Chip({ label, onDismiss, swatch, className }: ChipProps) {
  const classes = ["gap-chip", className].filter(Boolean).join(" ");

  return (
    <span className={classes}>
      {swatch != null && (
        <span
          className="gap-chip-swatch"
          style={{ backgroundColor: swatch }}
          aria-hidden="true"
        />
      )}
      <span className="gap-chip-label">{label}</span>
      {onDismiss && (
        <button
          type="button"
          className="gap-chip-dismiss"
          onClick={onDismiss}
          aria-label={`Remove ${label}`}
        >
          <DismissIcon />
        </button>
      )}
    </span>
  );
}

export interface ChipGroupProps {
  children: React.ReactNode;
  onClearAll?: () => void;
  clearAllLabel?: string;
  className?: string;
}

export function ChipGroup({
  children,
  onClearAll,
  clearAllLabel = "Clear all",
  className,
}: ChipGroupProps) {
  const classes = ["gap-chip-group", className].filter(Boolean).join(" ");

  return (
    <div className={classes} role="group">
      {onClearAll && (
        <button
          type="button"
          className="gap-chip-group-clear"
          onClick={onClearAll}
        >
          {clearAllLabel}
        </button>
      )}
      <div className="gap-chip-group-chips">{children}</div>
    </div>
  );
}
