# Iconography

## Icon system

All icons in Gap Kit are rendered as inline SVGs via the `Icon` component. Icons are not image files — they scale cleanly and inherit color from `currentColor`.

```tsx
import { Icon } from '@stoovles/gap-kit'

<Icon name="search" size="m" />
```

## Available icons

| Name | Description |
|---|---|
| `arrow-left` | Left arrow / back navigation |
| `arrow-right` | Right arrow / forward navigation |
| `bag` | Shopping bag |
| `check` | Checkmark (confirmations, selected states) |
| `chevron-down` | Downward chevron (dropdowns, accordions) |
| `chevron-left` | Left chevron (pagination, back) |
| `chevron-right` | Right chevron (pagination, forward) |
| `chevron-up` | Upward chevron (collapse) |
| `close` | X mark (close, dismiss, remove) |
| `filter` | Filter funnel |
| `heart` | Favorites / wishlist |
| `info` | Information circle |
| `menu` | Hamburger menu (3 lines) |
| `minus` | Minus / decrease |
| `plus` | Plus / increase |
| `search` | Magnifying glass |
| `star-filled` | Filled star (active rating) |
| `star-half` | Half-filled star (partial rating) |
| `star-empty` | Empty star (inactive rating) |
| `success` | Success checkmark circle |
| `warning` | Warning triangle |
| `error` | Error circle |

## Sizes

| Size | Dimensions | Usage |
|---|---|---|
| `"s"` | 16×16px | Inline with small text, badges, compact UI |
| `"m"` | 24×24px | Default — buttons, navigation, form controls |
| `"l"` | 32×32px | Prominent standalone icons |

## Decision tree

```
What icon size should I use?

├─ Inline with body text or inside a compact element?
│  └─ size="s" (16px)
│
├─ Inside a button, input, navigation item, or standard UI?
│  └─ size="m" (24px) — this is the default
│
└─ Standalone decorative or large touch target?
   └─ size="l" (32px)
```

## Tips

- The `Icon` component is the easiest way to render icons — it handles SVG paths, sizing, and accessibility automatically
- Icons inherit color via `currentColor`, so they match the parent text color by default
- The component adds `aria-hidden="true"` on decorative icons automatically
- For the Gap logo, use the dedicated `GapLogo` component rather than `Icon`
