import React from "react";

export interface ProductCardProps {
  /** Product image URL */
  imageUrl?: string;
  /** Alt text for the product image */
  imageAlt?: string;
  /** Product name */
  name: string;
  /** Badge text (e.g. "New", "Matching set") */
  badge?: string;
  /** Original/strikethrough price */
  originalPrice?: string;
  /** Sale price */
  salePrice?: string;
  /** Discount percentage text (e.g. "30% off") */
  discount?: string;
  /** Marketing flag text */
  marketingFlag?: string;
  /** Star rating 0–5 */
  rating?: number;
  /** Number of reviews */
  reviewCount?: number;
  /** Number of available colors — renders as "{N} colors" text */
  colorCount?: number;
  /** Card variant */
  variant?: "default" | "mini";
  /** Click handler for the entire card */
  onClick?: () => void;
  className?: string;
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 1l1.76 3.57 3.94.57-2.85 2.78.67 3.93L7 10.07l-3.52 1.78.67-3.93L1.3 5.14l3.94-.57L7 1Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarRating({
  rating,
  reviewCount,
}: {
  rating: number;
  reviewCount?: number;
}) {
  return (
    <div className="gap-product-card-rating">
      <div className="gap-product-card-stars" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <StarIcon key={i} filled={i <= Math.round(rating)} />
        ))}
      </div>
      {reviewCount != null && (
        <span className="gap-product-card-review-count">
          {reviewCount.toLocaleString()}
        </span>
      )}
    </div>
  );
}

export function ProductCard({
  imageUrl,
  imageAlt = "",
  name,
  badge,
  originalPrice,
  salePrice,
  discount,
  marketingFlag,
  rating,
  reviewCount,
  colorCount,
  variant = "default",
  onClick,
  className,
}: ProductCardProps) {
  const classes = [
    "gap-product-card",
    `gap-product-card--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (variant === "mini") {
    return (
      <div className={classes} onClick={onClick} role={onClick ? "button" : undefined}>
        <div className="gap-product-card-media gap-product-card-media--mini">
          {imageUrl ? (
            <img src={imageUrl} alt={imageAlt} className="gap-product-card-img" />
          ) : (
            <div className="gap-product-card-placeholder" />
          )}
        </div>
        <div className="gap-product-card-mini-details">
          <span className="gap-product-card-name">{name}</span>
          {(originalPrice || salePrice) && (
            <div className="gap-product-card-price-inline">
              {originalPrice && (
                <span className="gap-product-card-original-price">
                  {originalPrice}
                </span>
              )}
              {discount && (
                <span className="gap-product-card-discount">{discount}</span>
              )}
              {salePrice && (
                <span className="gap-product-card-sale-price">{salePrice}</span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={classes} onClick={onClick} role={onClick ? "button" : undefined}>
      <div className="gap-product-card-media">
        {imageUrl ? (
          <img src={imageUrl} alt={imageAlt} className="gap-product-card-img" />
        ) : (
          <div className="gap-product-card-placeholder" />
        )}
        {badge && <span className="gap-product-card-badge">{badge}</span>}
      </div>

      <div className="gap-product-card-details">
        {colorCount != null && colorCount > 0 && (
          <span className="gap-product-card-color-count">
            {colorCount} {colorCount === 1 ? "color" : "colors"}
          </span>
        )}
        <span className="gap-product-card-name">{name}</span>

        {(originalPrice || salePrice) && (
          <div className="gap-product-card-price-stacked">
            {originalPrice && (
              <span className="gap-product-card-original-price">
                {originalPrice}
              </span>
            )}
            {discount && (
              <span className="gap-product-card-discount">{discount}</span>
            )}
            {salePrice && (
              <span className="gap-product-card-sale-price">{salePrice}</span>
            )}
          </div>
        )}

        {marketingFlag && (
          <span className="gap-product-card-flag">{marketingFlag}</span>
        )}

        {rating != null && (
          <StarRating rating={rating} reviewCount={reviewCount} />
        )}
      </div>
    </div>
  );
}
