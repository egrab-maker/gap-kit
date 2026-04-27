# Divider

## When to use

Use the `Divider` component to visually separate sections of content. It renders a semantic `<hr>` element.

```tsx
import { Divider } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"default" \| "subtle"` | `"default"` | Default is dark (#595959), subtle is light (#ccc) |
| `className` | `string` | — | Additional CSS class |

## Variant decision tree

```
How prominent should the separation be?

├─ Clear visual break between major sections?
│  └─ variant="default" (dark line)
│
└─ Gentle separation between related items (e.g. list rows)?
   └─ variant="subtle" (light line)
```

## Sizing

- Width: 100% of parent container
- Border width: 2px (`--divider-border-width`)
- Default color: #595959 (`--divider-color`)
- Subtle color: #ccc (`--color-border-subtle`)

## Examples

```tsx
{/* Default dark divider */}
<Divider />

{/* Subtle divider between list items */}
<Divider variant="subtle" />
```

## Tips

- Use `default` for major section breaks (e.g. between content blocks)
- Use `subtle` for lighter separations (e.g. between list items, accordion rows)
- A single divider between sections is usually sufficient
- Spacing above and below the divider should be controlled by the parent layout, not the divider itself
