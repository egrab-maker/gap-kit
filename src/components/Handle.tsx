import React from "react";

export type HandleSize = "large" | "small";

export interface HandleProps {
  size?: HandleSize;
  className?: string;
}

export function Handle({ size = "large", className }: HandleProps) {
  const classes = [
    "gap-handle",
    `gap-handle--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} role="presentation">
      <span className="gap-handle-ring" />
      <span className="gap-handle-thumb" />
    </span>
  );
}
