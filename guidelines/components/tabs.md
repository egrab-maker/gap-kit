# Tabs

## When to use

Use the `Tabs` component to switch between related views or filter categories within the same context — for example, product fit options (Regular, Tall, Petite, Plus) or content sections.

```tsx
import { Tabs } from '@stoovles/gap-kit'
```

## Props

### Tabs

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | — | Optional header text above the tab bar |
| `tabs` | `Tab[]` | — | Array of tab items |
| `value` | `string` | — | Controlled selected tab value |
| `defaultValue` | `string` | First tab | Uncontrolled initial selection |
| `onChange` | `(value: string) => void` | — | Callback when a tab is selected |
| `className` | `string` | — | Additional CSS class |

### Tab

| Field | Type | Description |
|---|---|---|
| `label` | `string` | Display text |
| `value` | `string` | Unique identifier |

## Visual reference

| State | Bottom border | Text color |
|---|---|---|
| Unselected | 1px light gray (`--tabs-border-color`) | Gray (`--tabs-font-color`) |
| Selected | 2px accent blue (`--color-border-accent`) | Accent/primary (`--color-type-accent`) |

## Sizing

- Tab padding: 12px (`--spacing-utk-m`)
- Tabs are equal-width (flex: 1)
- Title-to-tabs gap: 8px (`--spacing-s`)
- Font: Gap Sans, 16px, weight 400, 0.32px letter-spacing
- Title font: 16px, weight 400, primary color
- Background: white for all tabs

## Examples

```tsx
{/* Basic fit tabs */}
<Tabs
  title="Fit"
  tabs={[
    { label: "Regular", value: "regular" },
    { label: "Tall", value: "tall" },
    { label: "Petite", value: "petite" },
    { label: "Plus", value: "plus" },
  ]}
  defaultValue="regular"
  onChange={(fit) => setFit(fit)}
/>

{/* Controlled tabs without title */}
<Tabs
  tabs={[
    { label: "Description", value: "desc" },
    { label: "Reviews", value: "reviews" },
    { label: "Size & Fit", value: "size" },
  ]}
  value={activeTab}
  onChange={setActiveTab}
/>
```

## Tips

- Always provide at least two tabs
- Each tab spans equal width across the container
- The selected tab has a prominent bottom border in the accent color; unselected tabs have a subtle gray underline
- Use `title` for a section label above the tabs when context is needed (e.g. "Fit")
- Each tab has `role="tab"` and `aria-selected` for screen readers
- Only the selected tab is in the tab order (`tabIndex={0}`); others are `tabIndex={-1}`
- Supports both controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) patterns
