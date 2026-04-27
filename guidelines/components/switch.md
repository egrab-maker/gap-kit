# Switch

## When to use

Use the `Switch` component for binary on/off toggles that take immediate effect — no form submission needed. For boolean choices within a form, prefer `Checkbox`.

```tsx
import { Switch } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | — | Controlled on/off state |
| `defaultChecked` | `boolean` | `false` | Uncontrolled initial state |
| `onChange` | `(checked: boolean) => void` | — | Called with the new state when toggled |
| `showLabel` | `boolean` | `false` | Shows "ON" / "OFF" text inside the track |
| `disabled` | `boolean` | `false` | Prevents interaction |
| `aria-label` | `string` | — | Accessible label (required when no visible label is adjacent) |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Track | Handle |
|---|---|---|
| Off | Gray (#ededed) | Gray circle (#757575), left-aligned |
| On | Gray (#ededed) | Blue circle (#031ba1), right-aligned |

## Sizing

- Track: 54px wide, pill-shaped (999px border-radius)
- Handle: 24px circle with drop shadow
- Padding: 2px
- Label (optional): 10px, 0.2px letter-spacing

## Examples

```tsx
{/* Controlled switch */}
<Switch
  checked={darkMode}
  onChange={setDarkMode}
  aria-label="Dark mode"
/>

{/* With ON/OFF label */}
<Switch
  checked={notifications}
  onChange={setNotifications}
  showLabel
  aria-label="Notifications"
/>

{/* Uncontrolled */}
<Switch defaultChecked aria-label="Auto-save" />
```

## Tips

- Always provide an `aria-label` or an adjacent visible label for accessibility
- Accessibility attributes (`role="switch"`, `aria-checked`) are built in
- The switch takes immediate effect, making it ideal for settings that apply instantly
- Pair with a text label to the left when the context is not obvious

---

# BopisSwitch

## When to use

Use the `BopisSwitch` component for the "Buy Online, Pick Up In Store" toggle on product pages. It combines a `Switch` with a header, description, and optional store link.

```tsx
import { BopisSwitch } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `false` | Whether store pickup is enabled |
| `onChange` | `(checked: boolean) => void` | — | Called when toggled |
| `storeName` | `string` | — | Name of the selected store (shown when on) |
| `storeHref` | `string` | — | Link to store details page |
| `description` | `string` | `"Find items available for pickup"` | Description text shown when off |
| `className` | `string` | — | Additional CSS class |

## Examples

```tsx
{/* Off state — shows description */}
<BopisSwitch onChange={handleToggle} />

{/* On state — shows store link */}
<BopisSwitch
  checked
  onChange={handleToggle}
  storeName="Broadway Plaza, Walnut Creek"
  storeHref="/stores/broadway-plaza"
/>
```

## Tips

- Always provide `storeName` and `storeHref` when `checked` is true
- The component includes a subtle divider at the top for visual separation
- Place below the product price and above the size selector on PDP
