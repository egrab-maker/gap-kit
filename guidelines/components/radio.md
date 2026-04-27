# Radio

## When to use

Use `Radio` when the user must select exactly one option from a list of mutually-exclusive choices. For multi-select, use `Checkbox` instead.

```tsx
import { Radio, RadioGroup } from '@stoovles/gap-kit'
```

## Radio Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | Text label displayed next to the radio |
| `error` | `boolean` | `false` | Renders the radio in the error state (red) |
| `disabled` | `boolean` | `false` | Grays out the radio and prevents interaction |
| `checked` | `boolean` | — | Controlled checked state |
| `value` | `string` | — | Value submitted with the form |
| `onChange` | `(e) => void` | — | Change handler |
| `className` | `string` | — | Additional CSS class |

All standard `<input>` HTML attributes are also supported.

## RadioGroup Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `Radio` components |
| `name` | `string` | — | Shared `name` attribute automatically applied to all child radios |
| `label` | `string` | — | Group legend (optional) |
| `error` | `boolean` | `false` | Applies error styling to the group |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Unselected | Selected |
|---|---|---|
| Default | White circle, black 1px border | White circle, black border, dark gray inner dot (#595959) |
| Error | White circle, red border | White circle, red border, red inner dot (#d00000) |
| Disabled | White circle, gray border (#ededed) | White circle, gray border, gray inner dot (#ededed) |

## Sizing

- Outer circle: 20px inside a 24px touch target
- Inner dot (selected): 10px
- Gap between radio and label: 4px
- Group spacing between items: 24px
- Group vertical padding: 16px
- Font: Gap Sans, 16px, weight 400

## Examples

```tsx
{/* RadioGroup with controlled value */}
<RadioGroup name="shipping" label="Shipping method">
  <Radio
    label="Standard (5-7 days)"
    value="standard"
    checked={shipping === 'standard'}
    onChange={() => setShipping('standard')}
  />
  <Radio
    label="Express (2-3 days)"
    value="express"
    checked={shipping === 'express'}
    onChange={() => setShipping('express')}
  />
  <Radio
    label="Next day"
    value="nextday"
    checked={shipping === 'nextday'}
    onChange={() => setShipping('nextday')}
  />
</RadioGroup>

{/* Error state */}
<RadioGroup name="size" label="Select a size" error>
  <Radio label="S" value="s" error />
  <Radio label="M" value="m" error />
  <Radio label="L" value="l" error />
</RadioGroup>
```

## Tips

- Always wrap radios in a `RadioGroup` with a shared `name`
- Provide a `label` on the group via `<legend>` for accessibility
- Always provide a `label` on each radio — if no visible text, use `aria-label`
- Pre-select a default option whenever possible
- For boolean on/off toggles, `Checkbox` or `Switch` are a better fit
- Error and disabled states work best when applied separately
