# Recommendations

A horizontal carousel of product cards used for "You may also like", "Recently viewed", "Complete the look", and other recommendation placements. This is a **composition** — not a standalone component — built from existing atoms.

## Structure

1. **Section header** — Bold title (e.g. "You May Also Like") styled with `--text-header-font-size` and optional "View All" link
2. **Horizontal scroll container** — A flex row with `overflow-x: auto` containing multiple `ProductCard` components
3. **Navigation arrows** (optional) — Left/right buttons using the `Handle` component or simple chevron icons to scroll the carousel

## Example

```jsx
import { ProductCard, Link } from "@stoovles/gap-kit";

function Recommendations({ title, products, viewAllHref }) {
  return (
    <section style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 className="gap-section-title">{title}</h2>
        {viewAllHref && <Link href={viewAllHref}>View All</Link>}
      </div>

      <div style={{
        display: "flex",
        gap: 16,
        overflowX: "auto",
        scrollSnapType: "x mandatory",
        paddingBottom: 8,
      }}>
        {products.map((product) => (
          <div key={product.id} style={{ flex: "0 0 220px", scrollSnapAlign: "start" }}>
            <ProductCard
              imageUrl={product.imageUrl}
              name={product.name}
              originalPrice={product.originalPrice}
              salePrice={product.salePrice}
              discount={product.discount}
              rating={product.rating}
              reviewCount={product.reviewCount}
              colorCount={product.colorCount}
              onClick={() => navigate(product.href)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
```

### Mini variant for recently viewed

```jsx
function RecentlyViewed({ products }) {
  return (
    <section>
      <h3 className="gap-section-title">Recently Viewed</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            variant="mini"
            imageUrl={product.imageUrl}
            name={product.name}
            originalPrice={product.originalPrice}
            salePrice={product.salePrice}
          />
        ))}
      </div>
    </section>
  );
}
```

## Placement guidelines

| Placement | Where | Product card variant |
|-----------|-------|---------------------|
| "You May Also Like" | Below PDP buy box | Default (220px) |
| "Complete the Look" | PDP, below main content | Default (220px) |
| "Recently Viewed" | PDP sidebar or footer | Mini (326px) |
| "Trending Now" | Homepage, PLP | Default (220px) |

## Layout guidelines

- Show 4–6 cards visible on desktop; the rest scroll horizontally.
- Use `scroll-snap-type: x mandatory` for smooth snapping.
- On mobile, show 1.5 cards to hint at scrollability.
- The section header and "View All" link should not scroll — only the card row scrolls.
- Use 16px gap between cards (matching `--spacing-utk-l`).

## Tips

- The Recommendations section is a layout pattern using `ProductCard` components in a horizontal scroll container.
- Each card should be wrapped in a fixed-width container (220px for default, 326px for mini) to prevent flex stretching.
- Always include an `onClick` on each card for navigation.
- Use the mini variant for compact placements like sidebars.
- The horizontal scroll container should hide the scrollbar on desktop (`::-webkit-scrollbar { display: none }`).
