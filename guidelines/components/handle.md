# Handle

## When to use

Use the `Handle` component as a draggable thumb for sliders, range selectors, and similar interactive controls. This is a visual primitive — pair it with your own drag logic.

```tsx
import { Handle } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"large" \| "small"` | `"large"` | Large is 24px, small is 20px |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Ring | Thumb |
|---|---|---|
| Default | 32px invisible ring | White circle with drop shadow |
| Hover | 48px, gray (#757575) at 30% opacity | White circle with drop shadow |
| Press | 48px, gray (#757575) at 50% opacity | White circle with drop shadow |

## Sizing

| Size | Thumb diameter | Default ring | Hover/press ring |
|---|---|---|---|
| `large` | 24px | 32px | 48px |
| `small` | 20px | 32px | 48px |

## Examples

```tsx
{/* Default large handle */}
<Handle />

{/* Small handle for compact sliders */}
<Handle size="small" />
```

## Tips

- Always use within a slider or range control context
- The handle uses `cursor: grab` by default and `cursor: grabbing` when active
- The hover ring provides a generous touch target
- Background is always white; the drop shadow provides visual lift
- The handle uses shadow for visual definition
