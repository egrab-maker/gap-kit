# Selector

## When to use

Use `Selector` for picking a single value from a set of discrete options — most commonly product sizes. Use `SelectorGroup` to add a header label above a set of selectors.

```tsx
import { Selector, SelectorGroup } from '@stoovles/gap-kit'
```

## Props

### Selector

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `SelectorOption[]` | — | Array of selectable options |
| `value` | `string` | — | Controlled selected value |
| `defaultValue` | `string` | — | Uncontrolled initial value |
| `onChange` | `(value: string) => void` | — | Selection change callback |
| `className` | `string` | — | Additional CSS class |

### SelectorOption

| Field | Type | Description |
|---|---|---|
| `label` | `string` | Display text inside the pill |
| `value` | `string` | Unique value |
| `unavailable` | `boolean` | Shows diagonal slash — still clickable |
| `disabled` | `boolean` | Grayed out — not clickable |

### SelectorGroup

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | Group header text (e.g. "Size") |
| `selectedLabel` | `string` | — | Currently selected value shown after header |
| `children` | `ReactNode` | — | A `Selector` or other content |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Background | Border | Text |
|---|---|---|---|
| Default | White | 2px gray (`--selector-size-border-default`) | Black |
| Selected | White | 2px black (`--selector-size-border-selected`) | Black |
| Hover | White | 2px black (`--selector-size-border-hover`) | Black |
| Unavailable | White | 2px gray | Black + diagonal slash |
| Disabled | Gray (`--selector-size-unavailable-disabled`) | 2px light gray | Gray (`--selector-size-font-disabled`) |

## Sizing

- Pill: min-width 44px, min-height 44px
- Padding: 8px vertical, 12px horizontal
- Border radius: 0px (Gap square-corner identity)
- Font: Gap Sans, 16px (`--selector-size-font-size`), weight 400
- Gap between pills: 8px
- Group header: 16px, weight 400 (`--font-weight-base-heavier`)

## Examples

```tsx
{/* Basic size selector */}
<SelectorGroup label="Size" selectedLabel="M">
  <Selector
    value="m"
    onChange={setSize}
    options={[
      { label: "XS", value: "xs" },
      { label: "S", value: "s" },
      { label: "M", value: "m" },
      { label: "L", value: "l" },
      { label: "XL", value: "xl" },
      { label: "XXL", value: "xxl", unavailable: true },
    ]}
  />
</SelectorGroup>

{/* Multi-size selector (e.g. waist + length) */}
<SelectorGroup label="Waist" selectedLabel="32">
  <Selector value="32" onChange={setWaist} options={waistOptions} />
</SelectorGroup>
<SelectorGroup label="Length" selectedLabel="30">
  <Selector value="30" onChange={setLength} options={lengthOptions} />
</SelectorGroup>
```

## Tips

- Use `unavailable` for sizes that are out of stock but still viewable (e.g. for waitlist)
- Use `disabled` for sizes that cannot be interacted with at all
- The selected pill shows a heavier border but keeps a white background in Gap 1.0.0
- `SelectorGroup` uses a `<fieldset>` + `<legend>` for accessibility
- Each pill has `role="radio"` and `aria-checked` for screen readers
- Support both controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) patterns
