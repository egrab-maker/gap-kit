import React from "react";

export type ButtonVariant = "critical" | "primary" | "secondary";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

function Loader({ className }: { className?: string }) {
  return (
    <span className={`gap-button-loader ${className ?? ""}`} aria-hidden="true">
      <span className="gap-button-loader-dot gap-button-loader-dot--1" />
      <span className="gap-button-loader-dot gap-button-loader-dot--2" />
      <span className="gap-button-loader-dot gap-button-loader-dot--3" />
    </span>
  );
}

export function Button({
  variant = "primary",
  loading = false,
  fullWidth = false,
  disabled = false,
  children,
  className,
  ...rest
}: ButtonProps) {
  const classes = [
    "gap-button",
    `gap-button--${variant}`,
    fullWidth && "gap-button--full-width",
    loading && "gap-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Loader /> : <span className="gap-button-label">{children}</span>}
    </button>
  );
}
