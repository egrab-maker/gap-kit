# Slider / Price Filter

## When to use

Use `RangeSlider` for any dual-handle range selection. Use `PriceFilter` as a ready-made composition that pairs the slider with Min/Max text inputs and a Reset link — ideal for filtering product listings by price.

```tsx
import { RangeSlider, PriceFilter } from '@stoovles/gap-kit'
```

## Props

### RangeSlider

| Prop | Type | Default | Description |
|---|---|---|---|
| `min` | `number` | — | Minimum possible value |
| `max` | `number` | — | Maximum possible value |
| `low` | `number` | — | Controlled lower bound |
| `high` | `number` | — | Controlled upper bound |
| `defaultLow` | `number` | `min` | Uncontrolled initial lower bound |
| `defaultHigh` | `number` | `max` | Uncontrolled initial upper bound |
| `step` | `number` | `1` | Step increment |
| `onChange` | `(low, high) => void` | — | Callback when either handle moves |
| `aria-label` | `string` | `"Range"` | Accessible label for the slider group |
| `className` | `string` | — | Additional CSS class |

### PriceFilter

| Prop | Type | Default | Description |
|---|---|---|---|
| `min` | `number` | — | Minimum possible price |
| `max` | `number` | — | Maximum possible price |
| `low` | `number` | — | Controlled lower price |
| `high` | `number` | — | Controlled upper price |
| `defaultLow` | `number` | `min` | Uncontrolled initial lower price |
| `defaultHigh` | `number` | `max` | Uncontrolled initial upper price |
| `step` | `number` | `1` | Price step |
| `onChange` | `(low, high) => void` | — | Callback when range changes |
| `onReset` | `() => void` | — | If provided, shows a "Reset" link |
| `className` | `string` | — | Additional CSS class |

## Visual reference

### RangeSlider

| Element | Style |
|---|---|
| Track | 2px height, gray (`--color-gray-3`) |
| Active fill | 2px height, dark gray (`--slider-default-color`) |
| Handles | 24px white circles with drop shadow |
| Focus ring | Expanded shadow on keyboard focus |

### PriceFilter layout

| Element | Description |
|---|---|
| Slider | Full-width `RangeSlider` |
| Text inputs | Two 96px-wide number fields with "Min"/"Max" floating labels |
| Reset link | Centered below inputs, secondary color |

## Sizing

- Slider height: 48px (touch target)
- Handle: 24px diameter, white, drop shadow
- Focus ring: additional 4px shadow spread
- Text inputs: 44px height, 96px width, 2px focused border
- Floating labels: 10px, positioned above border
- Gap between slider and inputs: 16px
- Gap between inputs row and reset: 24px
- Max width (PriceFilter): 342px

## Examples

```tsx
{/* Standalone range slider */}
<RangeSlider
  min={0}
  max={200}
  defaultLow={25}
  defaultHigh={150}
  onChange={(low, high) => console.log(low, high)}
/>

{/* Full price filter */}
<PriceFilter
  min={0}
  max={500}
  step={5}
  defaultLow={0}
  defaultHigh={500}
  onChange={(low, high) => applyPriceFilter(low, high)}
  onReset={() => clearPriceFilter()}
/>

{/* Controlled price filter */}
const [range, setRange] = useState({ low: 10, high: 100 });
<PriceFilter
  min={0}
  max={200}
  low={range.low}
  high={range.high}
  onChange={(low, high) => setRange({ low, high })}
  onReset={() => setRange({ low: 0, high: 200 })}
/>
```

## Tips

- The low handle cannot exceed the high handle (enforced with a minimum `step` gap)
- The text inputs in `PriceFilter` are synced with the slider — changing one updates the other
- The "Reset" link only renders when `onReset` is provided
- Uses native `<input type="range">` elements for accessibility (keyboard arrows work)
- Each handle has its own `aria-label` ("Minimum value" / "Maximum value")
- Supports both controlled and uncontrolled patterns
- The track and handles use CSS-only styling — no images
