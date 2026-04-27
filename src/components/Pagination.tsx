import React from "react";

export interface PaginationProps {
  /** Number of items currently shown */
  shown: number;
  /** Total number of items */
  total: number;
  /** Number of additional items to load — renders "View N more" button */
  moreCount?: number;
  /** Whether more items are currently loading */
  loading?: boolean;
  /** Callback when "View more" is clicked */
  onLoadMore?: () => void;
  /** Whether to show a "Back to Top" button instead of "View more" */
  showBackToTop?: boolean;
  /** Callback when "Back to Top" is clicked */
  onBackToTop?: () => void;
  className?: string;
}

function Loader() {
  return (
    <span className="gap-pagination-loader" aria-hidden="true">
      <span className="gap-pagination-dot gap-pagination-dot--sm" />
      <span className="gap-pagination-dot gap-pagination-dot--md" />
      <span className="gap-pagination-dot gap-pagination-dot--lg" />
    </span>
  );
}

export function Pagination({
  shown,
  total,
  moreCount,
  loading = false,
  onLoadMore,
  showBackToTop = false,
  onBackToTop,
  className,
}: PaginationProps) {
  const classes = ["gap-pagination", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <span className="gap-pagination-count">
        {shown} of {total} items
      </span>

      {loading && (
        <button
          type="button"
          className="gap-pagination-btn gap-pagination-btn--loading"
          disabled
          aria-busy="true"
        >
          <Loader />
        </button>
      )}

      {!loading && !showBackToTop && moreCount != null && moreCount > 0 && (
        <button
          type="button"
          className="gap-pagination-btn"
          onClick={onLoadMore}
        >
          <span className="gap-pagination-btn-text">
            View {moreCount} more
          </span>
        </button>
      )}

      {!loading && showBackToTop && (
        <button
          type="button"
          className="gap-pagination-btn"
          onClick={onBackToTop}
        >
          <span className="gap-pagination-btn-text">Back to Top</span>
        </button>
      )}
    </div>
  );
}
