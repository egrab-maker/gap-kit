import React from "react";

export interface FulfillmentTileProps {
  /** Tile heading text */
  title: string;
  /** Whether this tile is selected */
  selected?: boolean;
  /** Availability text, e.g. "In Stock" */
  availability?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function FulfillmentTile({
  title,
  selected = false,
  availability,
  children,
  onClick,
  className,
}: FulfillmentTileProps) {
  const classes = [
    "gap-fulfillment-tile",
    selected && "gap-fulfillment-tile--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={classes} onClick={onClick}>
      <div className="gap-fulfillment-tile-content">
        <span className="gap-fulfillment-tile-title">{title}</span>
        {children && (
          <div className="gap-fulfillment-tile-body">{children}</div>
        )}
      </div>
      {availability && (
        <span
          className={`gap-fulfillment-tile-availability${selected ? " gap-fulfillment-tile-availability--selected" : ""}`}
        >
          {availability}
        </span>
      )}
    </button>
  );
}

export interface FulfillmentProps {
  children: React.ReactNode;
  className?: string;
}

export function Fulfillment({ children, className }: FulfillmentProps) {
  const classes = ["gap-fulfillment", className].filter(Boolean).join(" ");
  return <div className={classes}>{children}</div>;
}
