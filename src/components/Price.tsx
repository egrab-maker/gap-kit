import React from "react";

export interface PriceProps {
  amount: string;
  originalAmount?: string;
  discount?: string;
  rangeEnd?: string;
  layout?: "inline" | "stacked";
  className?: string;
}

export function Price({
  amount,
  originalAmount,
  discount,
  rangeEnd,
  layout = "inline",
  className,
}: PriceProps) {
  const isSale = originalAmount != null;
  const classes = [
    "gap-price",
    `gap-price--${layout}`,
    isSale && "gap-price--sale",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (!isSale) {
    return (
      <span className={classes}>
        <span className="gap-price-current">{amount}</span>
      </span>
    );
  }

  return (
    <span className={classes}>
      <span className="gap-price-original">{originalAmount}</span>
      <span className="gap-price-details">
        {discount && (
          <span className="gap-price-discount">{discount}</span>
        )}
        <span className="gap-price-sale">{amount}</span>
      </span>
      {rangeEnd && (
        <span className="gap-price-range">
          <span className="gap-price-range-separator">-</span>
          <span className="gap-price-range-end">{rangeEnd}</span>
        </span>
      )}
    </span>
  );
}
