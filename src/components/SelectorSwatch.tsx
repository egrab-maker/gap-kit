import React from "react";

export type SwatchSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface SelectorSwatchProps {
  /** CSS color value displayed inside the swatch circle */
  color: string;
  /** Whether this swatch is the active/selected one */
  active?: boolean;
  /** Whether the swatch is keyboard-focused */
  focused?: boolean;
  /** Whether the color is unavailable (shows diagonal strikethrough) */
  unavailable?: boolean;
  /** Optional text label below the swatch */
  label?: string;
  /** Swatch diameter */
  size?: SwatchSize;
  /** Accessible name for the color */
  "aria-label"?: string;
  onClick?: () => void;
  className?: string;
}

export function SelectorSwatch({
  color,
  active = false,
  focused = false,
  unavailable = false,
  label,
  size = "lg",
  "aria-label": ariaLabel,
  onClick,
  className,
}: SelectorSwatchProps) {
  const classes = [
    "gap-swatch",
    `gap-swatch--${size}`,
    active && "gap-swatch--active",
    focused && "gap-swatch--focused",
    unavailable && "gap-swatch--unavailable",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      aria-label={ariaLabel ?? label ?? `Color: ${color}`}
      aria-pressed={active}
      aria-disabled={unavailable || undefined}
      onClick={onClick}
    >
      <span className="gap-swatch-ring">
        <span
          className="gap-swatch-circle"
          style={{ backgroundColor: color }}
        >
          {unavailable && (
            <span className="gap-swatch-slash" aria-hidden="true" />
          )}
        </span>
      </span>
      {label && <span className="gap-swatch-label">{label}</span>}
    </button>
  );
}

export interface SwatchGridProps {
  children: React.ReactNode;
  showLabels?: boolean;
  className?: string;
}

export function SwatchGrid({ children, className }: SwatchGridProps) {
  const classes = ["gap-swatch-grid", className].filter(Boolean).join(" ");
  return (
    <div className={classes} role="radiogroup">
      {children}
    </div>
  );
}
