# Link

## When to use

Use the `Link` component for navigational text that routes to another page or section. Renders a semantic `<a>` element.

```tsx
import { Link } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"inline" \| "subtle"` | `"inline"` | Inline is underlined and blue; subtle is plain gray |
| `children` | `ReactNode` | — | Link label text |
| `href` | `string` | — | Destination URL |
| `className` | `string` | — | Additional CSS class |

All standard `<a>` HTML attributes are also supported (e.g. `target`, `rel`, `aria-label`).

## Variant decision tree

```
What context is this link in?

├─ Within body copy, or a primary navigational action?
│  └─ variant="inline" (underlined blue)
│
└─ Secondary or de-emphasized link (footer, breadcrumb, supporting text)?
   └─ variant="subtle" (plain gray, underlines on hover)
```

## Visual reference

| Variant | Default | Hover / Active | Visited |
|---|---|---|---|
| `inline` | Blue text, blue 1px underline | Blue text, blue underline | Gray text (#757575), gray underline |
| `subtle` | Gray text (#757575), no underline | Blue text, blue 1px underline | Gray text, no underline |

## Sizing

- Font: Gap Sans, 16px, weight 400, letter-spacing 0.32px
- Underline: 1px solid bottom border
- Focus ring: 2px blue (#031ba1) outline, 2px offset

## Examples

```tsx
{/* Inline link in body text */}
<p>
  Check our <Link href="/returns">return policy</Link> for details.
</p>

{/* Subtle link in footer */}
<Link variant="subtle" href="/privacy">Privacy Policy</Link>

{/* External link */}
<Link href="https://gap.com" target="_blank" rel="noopener noreferrer">
  Gap.com
</Link>
```

## Tips

- Always use `inline` for links within body copy so they are clearly identifiable
- Use `subtle` only where context already implies navigation (e.g. footer link lists)
- For actions (submit, toggle), prefer `Button`; use `Link` for navigation
- Always provide an `href` — for click-only actions without navigation, use `Button`
- For external links, include `target="_blank"` and `rel="noopener noreferrer"`
