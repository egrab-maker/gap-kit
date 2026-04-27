# Chip

## When to use

Use `Chip` to display an active filter or attribute that the user can dismiss. Chips are typically shown in a `ChipGroup` after filter selections on product listing and search results pages.

```tsx
import { Chip, ChipGroup } from '@stoovles/gap-kit'
```

## Chip Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | The filter attribute text (e.g. "Blue", "Size M") |
| `onDismiss` | `() => void` | — | Callback when the dismiss (×) button is clicked. Omit to hide the dismiss button. |
| `swatch` | `string` | — | CSS color value for an optional color swatch circle (e.g. `"#031ba1"`) |
| `className` | `string` | — | Additional CSS class |

## ChipGroup Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `Chip` components |
| `onClearAll` | `() => void` | — | Callback for the "Clear all" link. Omit to hide the link. |
| `clearAllLabel` | `string` | `"Clear all"` | Label for the clear-all action |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Appearance |
|---|---|
| Default | Semi-transparent gray background, blue text (#031ba1), no visible border |
| Hover | 1px border appears |
| Focus | Gray background (#ccc), 1px border |
| Active | Darker gray background (#afafaf) |

## Sizing

- Min height: 32px, min width: 48px
- Padding: 8px vertical, 12px horizontal
- Gap between chip elements: 8px
- Border radius: 0px (Gap square-corner identity)
- Font: Gap Sans, 16px, letter-spacing 0.24px
- Dismiss icon: 9×9px × in a 16px touch target
- Swatch: 16px square
- Group chip gap: 12px row, 8px column

## Examples

```tsx
{/* Single dismissible chip */}
<Chip label="Blue" onDismiss={() => removeFilter('blue')} />

{/* Chip with color swatch */}
<Chip label="Navy" swatch="#031ba1" onDismiss={() => removeFilter('navy')} />

{/* Chip without dismiss (read-only display) */}
<Chip label="On Sale" />

{/* ChipGroup with clear-all */}
<ChipGroup onClearAll={() => clearAllFilters()}>
  <Chip label="Size M" onDismiss={() => removeFilter('size-m')} />
  <Chip label="Blue" swatch="#031ba1" onDismiss={() => removeFilter('blue')} />
  <Chip label="Under $50" onDismiss={() => removeFilter('under-50')} />
</ChipGroup>
```

## Tips

- Include a meaningful `label` on each chip for clarity
- Provide `onDismiss` for every chip when the user should be able to remove individual filters
- Use `ChipGroup` with `onClearAll` when displaying 2 or more active filters
- Place the `ChipGroup` above the product grid, below the filter bar
- Use the `swatch` prop only for color-based filters
- Keep labels concise — one or two words maximum
- Chips work best for applied filters and tagging
