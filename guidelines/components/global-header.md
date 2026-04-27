# Global Header

The top-level navigation bar present on every page. Contains the sister-brand bar, a promotional banner (EDFS — Everyday Free Shipping), and account/bag action icons.

## Usage

```jsx
import { GlobalHeader } from "@stoovles/gap-kit";

<GlobalHeader
  promoText="Free shipping on $50+ for Rewards Members"
  promoLinks={[
    { label: "Sign In or Join", href: "/signin" },
    { label: "Details", href: "/shipping-details" },
  ]}
  bagCount={3}
  onBagClick={() => openBag()}
  onAccountClick={() => openAccount()}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `brands` | `BrandLink[]` | Gap, Gap Factory, Old Navy, Banana Republic, Athleta, Banana Republic Factory | Sister-brand links in the top-left bar |
| `promoText` | `string` | `"Free shipping on $50+ for Rewards Members"` | Promotional text in center |
| `promoLinks` | `{ label, href }[]` | Sign In or Join, Details | Underlined links after promo text |
| `bagCount` | `number` | — | Items in the shopping bag; shows a badge when > 0 |
| `onBagClick` | `() => void` | — | Callback for bag icon click |
| `onAccountClick` | `() => void` | — | Callback for account icon click |
| `onLogoClick` | `() => void` | — | Callback for logo click |

## Visual reference

- **Background:** Solid black (`--global-header-brand-bar-bg`)
- **Brand links:** Gray text at 10px, white on hover
- **Promo area:** White text centered, underlined links
- **Icons:** White 24px person + 18×24px bag outlines
- **Badge:** 16×16px white circle with black count text, positioned inside the bag icon
- **Height:** 48px fixed

## Examples

Minimal header with no bag items:

```jsx
<GlobalHeader bagCount={0} />
```

Custom brands:

```jsx
<GlobalHeader
  brands={[
    { label: "Gap", href: "/gap" },
    { label: "Old Navy", href: "/oldnavy" },
  ]}
/>
```

## Tips

- Always render the header at the very top of every page layout.
- The sister-brand bar scrolls horizontally if the viewport is too narrow.
- The promo text should reflect the current promotion; override via `promoText`.
- The header is designed to span full width
