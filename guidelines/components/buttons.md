# Button

## When to use

Use the `Button` component for interactive actions — form submissions, confirmations, navigation triggers, and destructive operations.

```tsx
import { Button } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"critical" \| "primary" \| "secondary"` | `"primary"` | Visual style of the button |
| `loading` | `boolean` | `false` | Shows a dot loader and disables interaction |
| `fullWidth` | `boolean` | `false` | Stretches button to fill its container |
| `disabled` | `boolean` | `false` | Grays out the button and prevents clicks |
| `children` | `ReactNode` | — | Button label text |
| `className` | `string` | — | Additional CSS class |

All standard `<button>` HTML attributes are also supported (e.g. `type`, `onClick`, `aria-label`).

## Variant decision tree

```
What action does this button perform?

├─ A destructive or high-stakes action (delete, cancel order, remove)?
│  └─ variant="critical"
│
├─ The primary call-to-action on the page (add to bag, checkout, submit)?
│  └─ variant="primary"
│
└─ A secondary or supporting action (save for later, continue shopping)?
   └─ variant="secondary"
```

## Visual reference

| Variant | Default | Hover | Active | Disabled |
|---|---|---|---|---|
| `critical` | Blue fill (#031ba1), white text | Black fill, white text | Blue fill, white text | Gray fill (#ededed), gray text |
| `primary` | White fill, gray border (#ccc), black text | Blue fill (#031ba1), black border, white text | White fill, black border, black text | White fill, gray border (#ededed), gray text |
| `secondary` | Black fill, black border, white text | Blue fill (#031ba1), blue border, white text | Blue fill, blue border, white text | Gray fill (#ededed), gray text |

## Sizing

- Minimum height: 44px (touch target compliance)
- Horizontal padding: 48px
- Border radius: 0px (Gap's square-corner identity)
- Font: Gap Sans, 16px, weight 400, letter-spacing 0.32px

## Examples

```tsx
{/* Primary CTA */}
<Button variant="primary">Add to Bag</Button>

{/* Secondary action */}
<Button variant="secondary">Save for Later</Button>

{/* Destructive action */}
<Button variant="critical">Remove Item</Button>

{/* Loading state (e.g. during form submission) */}
<Button variant="secondary" loading>
  Processing
</Button>

{/* Disabled */}
<Button variant="primary" disabled>
  Select a Size
</Button>

{/* Full-width in a narrow container */}
<Button variant="secondary" fullWidth>
  Checkout
</Button>
```

## Tips

- Every page should have at most one `critical` button visible at a time
- Prefer `primary` for the main CTA; use `secondary` for supporting actions
- Prefer a single `critical` button per section for clarity
- Always provide a text label — icon-only actions should use a different component
- Use `loading` during async operations instead of manually disabling and re-enabling
- The 44px minimum height ensures comfortable touch targets
- When pairing buttons, place `primary` or `critical` on the right, `secondary` on the left
