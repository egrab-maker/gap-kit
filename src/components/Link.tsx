import React from "react";

export interface LinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "inline" | "subtle";
  children: React.ReactNode;
}

export function Link({
  variant = "inline",
  children,
  className,
  ...rest
}: LinkProps) {
  const classes = [
    "gap-link",
    `gap-link--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} {...rest}>
      {children}
    </a>
  );
}
