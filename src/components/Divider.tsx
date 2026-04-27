import React from "react";

export interface DividerProps {
  variant?: "default" | "subtle";
  className?: string;
}

export function Divider({ variant = "default", className }: DividerProps) {
  const classes = [
    "gap-divider",
    `gap-divider--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <hr className={classes} />;
}
