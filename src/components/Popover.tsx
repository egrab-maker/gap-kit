import React from "react";

export type PopoverPosition = "top" | "bottom" | "left" | "right";
export type PopoverAlign = "start" | "center" | "end";

export interface PopoverProps {
  /** Which side the popover appears on (arrow points opposite) */
  position?: PopoverPosition;
  /** Where the arrow sits along the edge */
  align?: PopoverAlign;
  children: React.ReactNode;
  className?: string;
}

export function Popover({
  position = "top",
  align = "center",
  children,
  className,
}: PopoverProps) {
  const classes = [
    "gap-popover",
    `gap-popover--${position}`,
    `gap-popover--align-${align}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="gap-popover-body">{children}</div>
      <span className="gap-popover-arrow" aria-hidden="true" />
    </div>
  );
}
