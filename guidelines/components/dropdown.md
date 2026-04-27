# Dropdown

## When to use

Use the `Dropdown` component when the user needs to select a single value from a predefined list of options. Appropriate for form fields like country, size, sort order, or any finite set of choices.

```tsx
import { Dropdown } from '@stoovles/gap-kit'
```

## Props

### Dropdown

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | Field label (shown as placeholder when empty, floats when filled) |
| `options` | `DropdownOption[]` | — | List of selectable options |
| `value` | `string` | — | Controlled selected value |
| `defaultValue` | `string` | — | Uncontrolled initial value |
| `onChange` | `(value: string) => void` | — | Callback when selection changes |
| `error` | `boolean` | `false` | Renders the field in error state with red border |
| `disabled` | `boolean` | `false` | Grays out the field and prevents interaction |
| `className` | `string` | — | Additional CSS class |
| `id` | `string` | — | HTML id for the trigger button |

### DropdownOption

| Field | Type | Description |
|---|---|---|
| `label` | `string` | Display text shown in the menu and trigger |
| `value` | `string` | Unique value passed to `onChange` |

## Visual reference

| State | Border | Label | Background |
|---|---|---|---|
| Empty (closed) | 1px gray (`--dropdown-border-color`) | Inline as placeholder (subtle color) | White |
| Open | 2px gray (`--dropdown-border-color`) | Inline or floating | White |
| Filled (closed) | 1px gray | Floating above field | White |
| Error | 1px or 2px red (`--color-border-error`) | Floating, red text | White |
| Disabled | No visible border | Floating, subtle color | Gray (`--color-fill-disabled`) |

### Menu rows

| State | Background | Text color |
|---|---|---|
| Default | White | Primary (`--color-type-primary`) |
| Hover / Active | Light gray (`--color-gray-2`) | Primary |
| Selected | Dark blue (`--dropdown-fill-selected`) | White (`--dropdown-font-color`) |

## Sizing

- Trigger height: 44px
- Horizontal padding: 16px (`--spacing-utk-l`)
- Border radius: 0px (Gap square-corner identity)
- Font: Gap Sans, 16px, weight 400, 0.32px letter-spacing
- Floating label: 10px, positioned above the border
- Menu row height: 42px, padding 12px vertical / 16px horizontal
- Menu max-height: 252px (scrollable)
- Menu shadow: 2px 4px 8px rgba(0,0,0,0.08)

## Examples

```tsx
{/* Basic dropdown */}
<Dropdown
  label="Size"
  options={[
    { label: "Small", value: "s" },
    { label: "Medium", value: "m" },
    { label: "Large", value: "l" },
    { label: "X-Large", value: "xl" },
  ]}
/>

{/* Controlled dropdown */}
const [sort, setSort] = useState("");
<Dropdown
  label="Sort By"
  value={sort}
  onChange={setSort}
  options={[
    { label: "Newest", value: "newest" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
  ]}
/>

{/* Error state */}
<Dropdown
  label="Country"
  options={countries}
  error={!selectedCountry}
/>

{/* Disabled */}
<Dropdown
  label="Region"
  defaultValue="us"
  options={[{ label: "United States", value: "us" }]}
  disabled
/>
```

## Keyboard navigation

| Key | Action |
|---|---|
| `Enter` / `Space` | Open menu or select focused option |
| `ArrowDown` | Open menu or move focus down |
| `ArrowUp` | Move focus up |
| `Escape` | Close menu |
| `Tab` | Close menu and move focus |

## Tips

- Always provide a `label` — it acts as both placeholder and floating label
- Each option must have a unique `value`
- The menu appears directly below the trigger and matches its width
- The selected option is highlighted with the brand blue background
- Use `error` for validation — the border and floating label turn red
- For fewer than 3 options, `RadioGroup` may be simpler; for many options (15+), consider a searchable input
- The component supports both controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) patterns
