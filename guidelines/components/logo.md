# GapLogo

## When to use

The `GapLogo` component renders the official Gap wordmark. Import from `@stoovles/gap-kit`.

```tsx
import { GapLogo } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `"dark" \| "light"` | `"dark"` | Dark renders in `--color-type-primary` (#000), Light renders in `--color-type-inverse` (#fff) |
| `height` | `number` | `60` | Height in pixels; width scales proportionally (aspect ratio 81:60) |
| `className` | `string` | — | Additional CSS class |
| `aria-label` | `string` | `"Gap"` | Accessible label |

## Sizing

The logo has a fixed aspect ratio of **81:60** (1.35:1). Only set `height` — width is calculated automatically.

| Context | Recommended height |
|---|---|
| Global header (desktop) | `24` – `32` |
| Global header (mobile) | `20` – `24` |
| Footer | `20` – `24` |
| Hero / splash | `48` – `60` |

## Color decision tree

```
Which logo color should I use?

├─ On a light background (white, gray, subtle)?
│  └─ color="dark" (default)
│
└─ On a dark background (black, brand bar, dark overlay)?
   └─ color="light"
```

## Examples

```tsx
{/* Default logo in header */}
<GapLogo height={24} />

{/* White logo on dark header bar */}
<GapLogo height={24} color="light" />

{/* Large logo for splash screen */}
<GapLogo height={60} />
```

## Tips

- Change `height` to resize — width scales automatically to maintain proportions
- The logo supports `"dark"` (black) and `"light"` (white) color variants
- Always provide sufficient contrast — dark on light backgrounds, light on dark backgrounds
- Minimum recommended height is 20px for legibility
