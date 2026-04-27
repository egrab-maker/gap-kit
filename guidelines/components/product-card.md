# Product Card

A product listing card used on PLP grids, search results, and recommendation carousels. Available in two variants: `default` (vertical) and `mini` (horizontal).

## Usage

```jsx
import { ProductCard } from "@stoovles/gap-kit";

<ProductCard
  imageUrl="/images/denim-jacket.jpg"
  name="Classic Denim Jacket"
  originalPrice="$89.95"
  salePrice="$59.99"
  discount="33% off"
  badge="New"
  marketingFlag="Selling fast"
  rating={4}
  reviewCount={128}
  colorCount={6}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"default" \| "mini"` | `"default"` | Card layout |
| `imageUrl` | `string` | — | Product image URL |
| `imageAlt` | `string` | `""` | Image alt text |
| `name` | `string` | **required** | Product name |
| `badge` | `string` | — | Overlay badge text (default only) |
| `originalPrice` | `string` | — | Strikethrough price |
| `salePrice` | `string` | — | Sale price in red |
| `discount` | `string` | — | Discount text (e.g. "30% off") |
| `marketingFlag` | `string` | — | Marketing callout (default only) |
| `rating` | `number` | — | Star rating 0–5 |
| `reviewCount` | `number` | — | Number of reviews |
| `colorCount` | `number` | — | Number of available colors — renders as "{N} colors" |
| `onClick` | `() => void` | — | Card click handler |

## Visual reference

### Default variant (220px wide)
- Image area: full width, 136:181 aspect ratio
- Badge: bottom-left overlay on image
- Color count: light gray text (e.g. "3 colors")
- Product name: 16px neutral gray
- Price: stacked (original strikethrough → discount → sale)
- Marketing flag: 16px gray
- Star rating: 14px filled/outline stars + review count link

### Mini variant (326px wide)
- 60×80px rounded image thumbnail on the left
- Product name + inline price on the right

## Examples

Mini card for recently viewed:

```jsx
<ProductCard
  variant="mini"
  imageUrl="/thumb.jpg"
  name="Relaxed Fit Jeans"
  originalPrice="$59.95"
  salePrice="$39.99"
  discount="33% off"
/>
```

## Tips

- Always provide `name` — it's the only required field.
- `colorCount` only renders in the default variant.
- If no `imageUrl` is given, a gray placeholder is rendered.
- The card width can be overridden via `className` for responsive grids.
