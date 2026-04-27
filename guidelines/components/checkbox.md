# Checkbox

## When to use

Use `Checkbox` when the user needs to select zero or more options from a list, or toggle a single boolean setting (e.g. "Remember me"). For mutually-exclusive choices use a radio group instead.

```tsx
import { Checkbox, CheckboxGroup } from '@stoovles/gap-kit'
```

## Checkbox Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | Text label displayed next to the checkbox |
| `error` | `boolean` | `false` | Renders the checkbox in the error state (red border / fill) |
| `disabled` | `boolean` | `false` | Grays out the checkbox and prevents interaction |
| `checked` | `boolean` | — | Controlled checked state |
| `defaultChecked` | `boolean` | — | Uncontrolled initial checked state |
| `onChange` | `(e) => void` | — | Change handler |
| `className` | `string` | — | Additional CSS class |

All standard `<input>` HTML attributes are also supported (e.g. `name`, `value`, `required`).

## CheckboxGroup Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `Checkbox` components |
| `label` | `string` | — | Group legend (optional) |
| `error` | `boolean` | `false` | Applies error styling to the group wrapper |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Unchecked | Checked |
|---|---|---|
| Default | White fill, black 1px border | Dark gray fill (#595959), black border, white checkmark |
| Error | White fill, red border | Red fill (#d00000), red border, white checkmark |
| Disabled | White fill, gray border (#ededed) | Gray fill (#ededed), gray border, white checkmark |

## Sizing

- Checkbox box: 22×22px inside a 24×24px touch target
- Border radius: 0px (Gap square-corner identity)
- Gap between box and label: 8px
- Group spacing between items: 24px
- Font: Gap Sans, 16px, weight 400

## Examples

```tsx
{/* Single checkbox */}
<Checkbox label="I agree to the terms" />

{/* Controlled checkbox */}
<Checkbox
  label="Subscribe to newsletter"
  checked={subscribed}
  onChange={(e) => setSubscribed(e.target.checked)}
/>

{/* Checkbox group */}
<CheckboxGroup label="Select sizes">
  <Checkbox label="XS" name="size" value="xs" />
  <Checkbox label="S" name="size" value="s" />
  <Checkbox label="M" name="size" value="m" />
  <Checkbox label="L" name="size" value="l" />
  <Checkbox label="XL" name="size" value="xl" />
</CheckboxGroup>

{/* Error state */}
<Checkbox label="Required field" error />

{/* Disabled */}
<Checkbox label="Out of stock" disabled checked />
```

## Tips

- Always provide a `label` — a checkbox without visible text needs an `aria-label`
- Use `CheckboxGroup` with a `label` (rendered as `<legend>`) when presenting related options
- For mutually exclusive choices, consider `RadioGroup` instead
- Place the checkbox to the left of its label
- In error states, validate on form submission or blur, not on every keystroke
- Error and disabled states are best used separately on a checkbox
