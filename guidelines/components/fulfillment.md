# Fulfillment

## When to use

Use `Fulfillment` to let customers choose between shipping and in-store pickup. Each option is a `FulfillmentTile` — a card with a title, description, and availability status. Wrap them in a `Fulfillment` container for side-by-side layout.

```tsx
import { Fulfillment, FulfillmentTile } from '@stoovles/gap-kit'
```

## Props

### FulfillmentTile

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | — | Tile heading (e.g. "Free shipping", "In-store pickup") |
| `selected` | `boolean` | `false` | Whether this tile is the active fulfillment method |
| `availability` | `string` | — | Status text (e.g. "In Stock") |
| `children` | `ReactNode` | — | Subtext, links, store name, etc. |
| `onClick` | `() => void` | — | Selection handler |
| `className` | `string` | — | Additional CSS class |

### Fulfillment

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `FulfillmentTile` elements |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Border | Availability color |
|---|---|---|
| Unselected | 1px subtle gray (`--color-border-subtle`) | Primary (#000) |
| Selected | 2px accent blue (`--color-border-accent`) | Success green (`--color-type-success`) |

## Sizing

- Tile min-height: 124px
- Padding: 16px (`--spacing-utk-l`)
- Border radius: 0px (Gap square-corner identity)
- Title: Gap Sans, 16px, weight 400 (`--text-selector-header-tile-font-weight`)
- Subtext / availability: Gap Sans, 16px, weight 400
- Gap between tiles: 8px (`--spacing-utk-s`)
- Tiles are equal-width (flex: 1 1 0)

## Examples

```tsx
{/* Basic shipping vs. pickup */}
<Fulfillment>
  <FulfillmentTile
    title="Free shipping"
    selected={method === "ship"}
    availability="In Stock"
    onClick={() => setMethod("ship")}
  >
    <span>on $50+ for Rewards Members. </span>
    <a href="/rewards">Sign in</a>
  </FulfillmentTile>
  <FulfillmentTile
    title="In-store pickup"
    selected={method === "pickup"}
    onClick={() => setMethod("pickup")}
  >
    <a href="/store-locator">Find a store</a>
  </FulfillmentTile>
</Fulfillment>

{/* With store selected */}
<Fulfillment>
  <FulfillmentTile
    title="Free shipping"
    availability="In Stock"
    onClick={() => setMethod("ship")}
  >
    on $50+ for Rewards Members.
  </FulfillmentTile>
  <FulfillmentTile
    title="In-store pickup"
    selected
    availability="In Stock"
    onClick={() => setMethod("pickup")}
  >
    <span>Walnut Creek</span>
    <br />
    <a href="/change-store">Change store</a>
  </FulfillmentTile>
</Fulfillment>
```

## Tips

- Always provide two tiles: shipping and pickup — they sit side by side
- Use `selected` to highlight the active fulfillment method
- When selected, the "In Stock" availability text turns green (`--color-type-success`)
- Place links (e.g. "Sign in", "Find a store") inside `children`
- The component is a `<button>` for keyboard accessibility
- Each tile flexes to fill available width equally
