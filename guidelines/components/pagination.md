# Pagination

## When to use

Use the `Pagination` component for progressive loading on product listing pages. It shows the user how many items they've seen, offers a button to load more, and optionally provides a "Back to Top" shortcut.

```tsx
import { Pagination } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `shown` | `number` | — | Number of items currently displayed |
| `total` | `number` | — | Total number of items available |
| `moreCount` | `number` | — | Items remaining to load — renders the "View N more" button |
| `loading` | `boolean` | `false` | Shows a loading indicator inside the button |
| `onLoadMore` | `() => void` | — | Callback when "View more" is clicked |
| `showBackToTop` | `boolean` | `false` | Replaces the "View more" button with "Back to Top" |
| `onBackToTop` | `() => void` | — | Callback when "Back to Top" is clicked |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Count text | Button |
|---|---|---|
| View More | "48 of 120 items" | Outlined — "View 24 more" |
| Loading | "48 of 120 items" | Solid black with dot loader |
| Back to Top | "120 of 120 items" | Outlined — "Back to Top" |

### Button states

| State | Background | Border | Text |
|---|---|---|---|
| Default | White | 1px accent (#000) | Accent (#000) |
| Hover | Brand blue (`--button-secondary-hover-fill`) | Brand blue | White, underlined |
| Press | White | Accent (#000) | Accent (#000) |
| Loading | Black (`--button-secondary-fill`) | Black | White dots |

## Sizing

- Vertical padding: 24px (`--spacing-utk-xl`)
- Gap (count to button): 16px (`--spacing-utk-l`)
- Button: min-height 44px, min-width 175px, horizontal padding 24px
- Count font: Gap Sans, 16px, weight 400, 0.32px letter-spacing
- Button font: Gap Sans, 16px (`--text-button-font-size`), weight 400
- Loader dots: 3px / 4.5px / 6px white circles

## Examples

```tsx
{/* Standard "View more" */}
<Pagination
  shown={48}
  total={120}
  moreCount={24}
  onLoadMore={handleLoadMore}
/>

{/* Loading state */}
<Pagination
  shown={48}
  total={120}
  loading
/>

{/* All items loaded — show "Back to Top" */}
<Pagination
  shown={120}
  total={120}
  showBackToTop
  onBackToTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
/>

{/* Count only (no button) */}
<Pagination shown={120} total={120} />
```

## Tips

- Always provide `shown` and `total` — the count text is always visible
- Pass `moreCount` to show the "View more" button; omit it when all items are loaded
- Set `loading` to `true` while fetching to swap the button content to the loader
- Use `showBackToTop` after all items are loaded to offer scroll-to-top navigation
- `showBackToTop` takes priority over `moreCount` — they should not both be active
- Show either a loading state or a 'View more' button, not both at once
- The component is full-width and centers its content
