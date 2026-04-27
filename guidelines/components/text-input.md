# TextInput

## When to use

Use the `TextInput` component for single-line text entry — names, emails, search queries, etc. It features a floating label that rises above the field when focused or filled.

```tsx
import { TextInput } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | Field label (shown as placeholder when empty, floats when focused/filled) |
| `error` | `boolean` | `false` | Renders the field in error state with red border and error text |
| `helperText` | `string` | — | Assistive text below the field (default state) |
| `errorText` | `string` | — | Error message shown below the field when `error` is true |
| `maxLength` | `number` | — | Maximum character count, displays a counter in the helper row |
| `disabled` | `boolean` | `false` | Grays out the field and prevents input |
| `value` | `string` | — | Controlled input value |
| `defaultValue` | `string` | — | Uncontrolled initial value |
| `onChange` | `(e) => void` | — | Change handler |
| `className` | `string` | — | Additional CSS class |

All standard `<input>` HTML attributes are also supported (e.g. `type`, `name`, `placeholder`, `autoComplete`).

## Visual reference

| State | Border | Label | Background |
|---|---|---|---|
| Default (empty) | 1px subtle gray | Inline as placeholder | Light transparent gray |
| Focused (empty) | 2px black | Floating above field | Light transparent gray |
| Filled | 1px subtle gray | Floating above field | Light transparent gray |
| Error | 1px red (#d00000) | Floating, red text | Light transparent gray |
| Error + focus | 2px red (#d00000) | Floating, red text | Light transparent gray |
| Disabled | 1px gray (#ededed) | Grayed out | Gray (#ededed) |

## Sizing

- Height: 44px
- Horizontal padding: 16px
- Border radius: 0px (Gap square-corner identity)
- Input font: Gap Sans, 16px, weight 400, 0.32px letter-spacing
- Floating label: 10px, positioned above the border
- Helper text: 10px, below the field

## Examples

```tsx
{/* Basic text input */}
<TextInput label="First Name" />

{/* With helper text */}
<TextInput label="Email" type="email" helperText="We'll never share your email" />

{/* With character limit */}
<TextInput label="Bio" helperText="Brief description" maxLength={150} />

{/* Controlled with error */}
<TextInput
  label="Zip Code"
  value={zip}
  onChange={(e) => setZip(e.target.value)}
  error={!isValidZip}
  errorText="Please enter a valid zip code"
/>

{/* Disabled */}
<TextInput label="Country" value="United States" disabled />
```

## Tips

- Always provide a `label` — it acts as both placeholder and floating label
- Use `helperText` for guidance and `errorText` for validation messages
- Set `maxLength` when a character limit exists — the counter updates automatically
- When both `helperText` and `errorText` are provided, the error message is shown
- Use `type="password"` for password fields, `type="email"` for email, etc.
- The floating label requires a background color to cover the border — this uses `--text-input-label-fill`
