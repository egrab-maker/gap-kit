# Breadcrumb

## When to use

Use the `Breadcrumb` component to show the user's current location within a site hierarchy and provide quick navigation back to parent pages. Common on product detail pages, category pages, and multi-step flows.

```tsx
import { Breadcrumb } from '@stoovles/gap-kit'
```

## Props

### Breadcrumb

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `BreadcrumbItem[]` | — | Ordered list of links from root to current page |
| `className` | `string` | — | Additional CSS class |

### BreadcrumbItem

| Field | Type | Description |
|---|---|---|
| `label` | `string` | Display text for the crumb |
| `href` | `string` | URL the crumb links to |

## Visual reference

| Element | Style |
|---|---|
| Link text | Gap Sans, 16px, weight 400, link color (`--color-type-link`), underlined |
| Last link (multi-level) | Same color, no underline, `aria-current="page"` |
| Separator `/` | Gap Sans, 16px, weight 400, primary color (`--color-type-primary`) |

## Sizing

- Vertical padding: 16px (`--spacing-utk-l`)
- Gap between crumbs and separators: 4px (`--spacing-xs`)
- Font size: 16px (`--text-link-regular-font-size`)
- Letter spacing: 0.32px (`--font-letter-spacing-0`)

## Examples

```tsx
{/* Single-level breadcrumb */}
<Breadcrumb items={[{ label: "Women", href: "/women" }]} />

{/* Two-level breadcrumb */}
<Breadcrumb
  items={[
    { label: "Women", href: "/women" },
    { label: "Dresses", href: "/women/dresses" },
  ]}
/>

{/* Deep navigation */}
<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Women", href: "/women" },
    { label: "Clothing", href: "/women/clothing" },
    { label: "Dresses", href: "/women/clothing/dresses" },
  ]}
/>
```

## Tips

- Always provide at least one item — the component renders nothing for an empty array
- Order items from the broadest category (root) to the most specific (current page)
- The last item in a multi-level breadcrumb receives `aria-current="page"` and no underline
- The component renders inside a `<nav aria-label="Breadcrumb">` with a semantic `<ol>` for accessibility
- Use concise labels — breadcrumb text should match the target page's title or heading
- Breadcrumbs supplement the main navigation — they help users track their location in the hierarchy
