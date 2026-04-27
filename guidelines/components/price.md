# Price

## When to use

Use the `Price` component to display product pricing consistently across the site — in product cards, product detail pages, cart, and checkout. It handles regular prices, sale prices with strikethrough, discount percentages, and price ranges.

```tsx
import { Price } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `amount` | `string` | — | Current / sale price (e.g. `"$29.99"`) |
| `originalAmount` | `string` | — | Original price before sale, shown with strikethrough. Omit for non-sale items. |
| `discount` | `string` | — | Discount label (e.g. `"30% off"`). Only shown during sale. |
| `rangeEnd` | `string` | — | Upper bound of a price range (e.g. `"$49.99"`) |
| `layout` | `"inline" \| "stacked"` | `"inline"` | Inline places all elements in a row; stacked arranges vertically |
| `className` | `string` | — | Additional CSS class |

## Layout decision tree

```
Where is this price displayed?

├─ Product card or compact listing?
│  └─ layout="inline"
│
└─ Product detail page or area with more vertical space?
   └─ layout="stacked"
```

## Visual reference

| Scenario | Display |
|---|---|
| Regular price | `$29.99` in black |
| Sale (inline) | ~~`$49.99`~~ gray strikethrough, `30% off` dark gray, `$29.99` red |
| Sale (stacked) | ~~`$49.99`~~ on line 1, `30% off` on line 2, `$29.99` red on line 3 |
| Sale + range | `$29.99` red ` - $39.99` black |

## Color mapping

| Element | Token | Gap value |
|---|---|---|
| Regular price | `--color-type-primary` | #000000 |
| Original (strikethrough) | `--product-price-strikethrough` | #757575 |
| Discount text | `--product-price-percent-off-font` | #595959 |
| Sale price | `--color-type-sale` | #e10000 |

## Examples

```tsx
{/* Regular price */}
<Price amount="$39.95" />

{/* Sale price */}
<Price amount="$29.99" originalAmount="$49.99" discount="40% off" />

{/* Stacked sale */}
<Price
  amount="$29.99"
  originalAmount="$49.99"
  discount="40% off"
  layout="stacked"
/>

{/* Sale with range */}
<Price
  amount="$19.99"
  originalAmount="$39.99"
  discount="50% off"
  rangeEnd="$29.99"
  layout="stacked"
/>
```

## Tips

- Always format prices with a dollar sign and two decimal places (`$0.00`)
- `originalAmount` should be higher than `amount` for the sale display to make sense
- Only show `discount` when `originalAmount` is also provided
- Use `rangeEnd` only with `layout="stacked"` for clarity
- Sale red and strikethrough gray colors are built in via tokens
- Keep the same `layout` for all prices within a product card for consistency
