# Product Gallery (PLP)

A product listing page layout that displays a browsable, filterable grid of products. This is a **composition** built from existing components — inspired by gap.com's category browse experience (e.g. Women's Dresses).

## Page anatomy

From top to bottom, a product gallery page is composed of:

1. **GlobalHeader** — brand bar with sister brand links, promo text, account and bag icons
2. **MegaNav** — horizontal department navigation with hover dropdowns
3. **Breadcrumb** — hierarchical path (e.g. Home > Women > Dresses)
4. **Category hero** (optional) — a section title with visual wayfinding cards linking to subcategories
5. **FilterControls** — horizontal filter chips, active filter tags, and result count
6. **Product grid** — responsive CSS grid of `ProductCard` components
7. **Pagination** — "View more" progressive loading with item count
8. **SEO / related links** (optional) — a row of text links to related categories
9. **GlobalFooter** — site-wide footer with signup, navigation, social, and legal

## Example

```jsx
import {
  GlobalHeader,
  MegaNav,
  Breadcrumb,
  FilterControls,
  FilterDrawer,
  ProductCard,
  Pagination,
  Link,
  GlobalFooter,
} from "@stoovles/gap-kit";

function ProductGallery({ products, filters, departments, breadcrumbs }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div>
      <GlobalHeader
        brandLinks={[
          { label: "Gap", href: "/", active: true },
          { label: "Old Navy", href: "https://oldnavy.gap.com" },
          { label: "Banana Republic", href: "https://bananarepublic.gap.com" },
          { label: "Athleta", href: "https://athleta.gap.com" },
        ]}
        promoText="Sale Spotlight: extra 40% off markdowns"
      />

      <MegaNav departments={departments} />

      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--spacing-utk-l)" }}>

        {/* Breadcrumb */}
        <div style={{ padding: "var(--spacing-utk-s) 0" }}>
          <Breadcrumb items={breadcrumbs} />
        </div>

        {/* Category hero (optional) */}
        <section style={{ marginBottom: "var(--spacing-xl)" }}>
          <h1 style={{
            fontFamily: "var(--font-family-base)",
            fontSize: "var(--text-title-medium-font-size)",
            fontWeight: "var(--font-weight-base)",
            letterSpacing: "0px",
            marginBottom: "var(--spacing-utk-l)",
          }}>
            The Dress Shop
          </h1>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "var(--spacing-utk-s)",
          }}>
            {/* Subcategory wayfinding cards — image + label */}
            {["Midi & Maxi", "Mini", "Vacation", "Party", "Denim"].map((cat) => (
              <a key={cat} href="#" style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "var(--spacing-utk-xs)",
                textDecoration: "none",
                color: "var(--color-type-primary)",
                fontFamily: "var(--font-family-base)",
                fontSize: "var(--font-size-0)",
                fontWeight: "var(--font-weight-base)",
              }}>
                <div style={{
                  width: "100%",
                  aspectRatio: "3/4",
                  backgroundColor: "var(--color-background-subtle)",
                  borderRadius: "var(--border-radius-hard)",
                }} />
                {cat}
              </a>
            ))}
          </div>
        </section>

        {/* Filter bar */}
        <FilterControls
          chips={filters.chips}
          activeChip={filters.activeChip}
          onChipClick={(val) => val === "filter-sort" && setDrawerOpen(true)}
          activeFilters={filters.active}
          onRemoveFilter={filters.onRemove}
          onClearAll={filters.onClear}
          resultCount={`${products.length} Results`}
        />

        {/* Product grid */}
        <section style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "var(--spacing-xl) var(--spacing-utk-l)",
          marginTop: "var(--spacing-xl)",
        }}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              imageUrl={product.imageUrl}
              name={product.name}
              originalPrice={product.originalPrice}
              salePrice={product.salePrice}
              discount={product.discount}
              badge={product.badge}
              marketingFlag={product.marketingFlag}
              rating={product.rating}
              reviewCount={product.reviewCount}
              colorCount={product.colorCount}
              onClick={() => navigate(product.href)}
            />
          ))}
        </section>

        {/* Pagination */}
        <div style={{ marginTop: "var(--spacing-2xl)" }}>
          <Pagination
            shown={products.length}
            total={280}
            onLoadMore={() => loadMore()}
          />
        </div>

        {/* Related category links (optional) */}
        <nav style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--spacing-utk-s)",
          marginTop: "var(--spacing-3xl)",
          paddingTop: "var(--spacing-xl)",
          borderTop: "1px solid var(--color-border-subtle)",
        }}>
          {["Casual Dresses", "Summer Dresses", "Cotton Dresses", "Pants", "Shorts"].map((cat) => (
            <Link key={cat} href="#">Women's {cat}</Link>
          ))}
        </nav>
      </main>

      {/* Filter drawer */}
      <FilterDrawer
        open={drawerOpen}
        title="Filter & Sort"
        onClose={() => setDrawerOpen(false)}
        sections={filters.sections}
        onApply={() => { applyFilters(); setDrawerOpen(false); }}
      />

      <GlobalFooter {/* ...footer props */} />
    </div>
  );
}
```

## Grid layout

| Viewport | Columns | Card gap | Row gap |
|---|---|---|---|
| Desktop (1024px+) | 4 | `--spacing-utk-l` (16px) | `--spacing-xl` (24px) |
| Tablet (768–1023px) | 3 | `--spacing-utk-l` (16px) | `--spacing-xl` (24px) |
| Mobile (< 768px) | 2 | `--spacing-utk-s` (8px) | `--spacing-utk-l` (16px) |

Use `grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))` as a responsive shorthand, or explicit column counts with media queries for tighter control.

## Category hero section

The optional hero area at the top of a PLP gives visual wayfinding into subcategories. On gap.com this appears as a row of image cards with labels like "Midi & Maxi", "Mini", "Vacation". Structure it as:

- A heading (h1) with the category name using `--text-title-medium-font-size` (24px)
- A responsive grid of image + label cards linking to subcategory PLPs
- Images use a 3:4 aspect ratio with `--border-radius-hard` (0px)

This section is optional — simpler PLPs can skip straight to the filter bar.

## Component usage

| Section | Component(s) | Notes |
|---|---|---|
| Header | `GlobalHeader` | Full width, above everything |
| Navigation | `MegaNav` | Desktop; swap to `HamburgerNav` on mobile |
| Breadcrumb | `Breadcrumb` | Path from Home to current category |
| Filter bar | `FilterControls` | Horizontal chips + active tags + result count |
| Filter drawer | `FilterDrawer` | Slide-out with `Checkbox`, `Selector`, `SelectorSwatch`, `RangeSlider` |
| Product cards | `ProductCard` (default variant) | One per grid cell |
| Load more | `Pagination` | Progressive loading with count |
| Related links | `Link` | Row of category cross-links |
| Footer | `GlobalFooter` | Full width, below everything |

## Tips

- The product grid is the main content — give it the most visual space
- Show the result count (e.g. "128 Results") in the FilterControls so users know the scope
- Cards expand to fill their grid cell — the grid controls sizing, not the card
- On mobile, the category hero cards can become a horizontal scroll row instead of a grid
- Promo banners in the GlobalHeader (sale callouts, card member offers) add authenticity to prototypes
- Related category links at the bottom help with navigation flow and add realistic page weight
- The FilterDrawer sections can use any input component — Checkbox for categories, SelectorSwatch for colors, RangeSlider for price, RadioGroup for sort order
