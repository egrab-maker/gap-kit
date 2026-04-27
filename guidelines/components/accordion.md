# Accordion

## When to use

Use the `Accordion` to present a vertically stacked list of sections that can be individually expanded or collapsed. Common uses include FAQs, filter panels, product detail sections, and settings groups.

```tsx
import { Accordion, AccordionItem } from '@stoovles/gap-kit'
```

## Props

### Accordion

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | One or more `AccordionItem` elements |
| `className` | `string` | — | Additional CSS class |

### AccordionItem

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | — | Header text for the section |
| `count` | `string \| number` | — | Optional count displayed after the title, e.g. `(3)` |
| `subtitle` | `string` | — | Secondary text shown below the title when collapsed |
| `attributes` | `string` | — | Summary text shown below the title when expanded (e.g. selected filter values) |
| `defaultExpanded` | `boolean` | `false` | Whether the item starts expanded |
| `children` | `ReactNode` | — | Content revealed when expanded |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Chevron | Subtitle | Content |
|---|---|---|---|
| Collapsed | Points down | Visible (if provided) | Hidden |
| Expanded | Points up | Hidden | Visible |

Each item is separated by a subtle divider. The chevron rotates 180 degrees with a smooth transition on expand/collapse.

## Sizing

- Item bottom padding: 24px (`--spacing-l`)
- Header-to-content gap: 24px (`--spacing-l`)
- Title-to-subtitle gap: 8px (`--spacing-s`)
- Title font: Gap Sans, 16px (`--text-header-font-size`), weight 700 (`--font-weight-base-heavier`), letter-spacing 0.28px
- Count font: same as title
- Subtitle font: Gap Sans, 14px (`--text-subhead-font-size`), weight 400, secondary color (`--color-type-secondary`)
- Chevron: 10 × 6px, stroked, `currentColor`

## Examples

```tsx
{/* Basic accordion with static content */}
<Accordion>
  <AccordionItem title="Shipping & Returns">
    <p>Free shipping on orders over $50. Returns accepted within 30 days.</p>
  </AccordionItem>
  <AccordionItem title="Size Guide">
    <p>Refer to our size chart for the perfect fit.</p>
  </AccordionItem>
  <AccordionItem title="Product Details">
    <p>100% organic cotton. Machine wash cold.</p>
  </AccordionItem>
</Accordion>

{/* With counts and subtitles (e.g. filter panel) */}
<Accordion>
  <AccordionItem title="Color" count={3} subtitle="Blue, Red, Green">
    {/* Checkbox filters here */}
  </AccordionItem>
  <AccordionItem title="Size" count={2} subtitle="M, L">
    {/* Checkbox filters here */}
  </AccordionItem>
</Accordion>

{/* With expanded attributes summary */}
<Accordion>
  <AccordionItem
    title="Color"
    count={3}
    subtitle="3 selected"
    attributes="Blue, Red, Green"
    defaultExpanded
  >
    {/* Filter chips or checkboxes */}
  </AccordionItem>
</Accordion>
```

## Tips

- Always provide a `title` for each `AccordionItem`
- Use `subtitle` for a brief collapsed-state summary and `attributes` for an expanded-state summary — only one is visible at a time
- Place any content type inside the expanded area: text, form controls, images, other components
- Use `count` to communicate the number of items or selections within a section
- Each item manages its own open/closed state independently — multiple items can be open at once
- The subtle divider at the top of each item comes from the existing `Divider` component styles
- Accordions work best as a single level — nesting tends to confuse navigation
