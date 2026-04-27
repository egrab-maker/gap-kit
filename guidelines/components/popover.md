# Popover

## When to use

Use the `Popover` component to overlay supplementary content near a trigger element — tooltips, contextual help, short descriptions, or inline guidance. It renders as a white card with a directional arrow pointing toward the trigger.

```tsx
import { Popover } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `position` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Which side of the trigger the popover appears on |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Where the arrow sits along the popover edge |
| `children` | `ReactNode` | — | Content inside the popover body |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| Element | Style |
|---|---|
| Background | White (`--color-background-default-white`) |
| Shadow | 2px 4px 8px rgba(0,0,0,0.08) (`--drop-shadow-high-*`) |
| Arrow | 18 × 9px CSS triangle matching the white background |
| Text | Gap Sans, 12px, weight 400, 0.24px letter-spacing, secondary color (`--color-type-secondary`) |

### Position + Align combinations

| Position | Arrow direction | Align start | Align center | Align end |
|---|---|---|---|---|
| `top` | Points down | Left-aligned arrow | Centered arrow | Right-aligned arrow |
| `bottom` | Points up | Left-aligned arrow | Centered arrow | Right-aligned arrow |
| `left` | Points right | Arrow near top | Arrow centered | Arrow near bottom |
| `right` | Points left | Arrow near top | Arrow centered | Arrow near bottom |

## Sizing

- Width: 280px
- Padding: 12px vertical (`--spacing-utk-m`), 16px horizontal (`--spacing-utk-l`)
- Arrow: 18px wide × 9px tall (CSS border triangle)
- Font: Gap Sans, 12px (`--font-size--1`), weight 400, letter-spacing 0.24px
- Text color: `--color-type-secondary` (#595959)

## Examples

```tsx
{/* Tooltip above, centered arrow */}
<Popover position="top" align="center">
  Free shipping on orders over $50
</Popover>

{/* Below trigger, arrow aligned to start */}
<Popover position="bottom" align="start">
  Select your preferred size for accurate fit recommendations.
</Popover>

{/* Right of trigger, arrow centered */}
<Popover position="right" align="center">
  <p>This item is final sale and cannot be returned.</p>
</Popover>

{/* Left of trigger, arrow at end */}
<Popover position="left" align="end">
  Price shown includes member discount.
</Popover>
```

## Tips

- The `Popover` is a visual-only element — positioning relative to a trigger must be handled by layout or JavaScript
- Use `position` to match where the popover sits relative to its trigger; the arrow automatically points toward the trigger
- Keep content concise — the popover is 280px wide; long text will wrap
- Keep popover content simple — interactive elements inside are supported but work best when minimal
- For dismissible or complex overlays, consider a modal or dialog instead
- The arrow is a pure CSS triangle — no images required
