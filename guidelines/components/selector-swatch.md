# Selector Swatch

## When to use

Use `SelectorSwatch` to let customers choose a product color. Each swatch is a square button filled with the color value. Wrap multiple swatches in a `SwatchGrid` for proper layout.

```tsx
import { SelectorSwatch, SwatchGrid } from '@stoovles/gap-kit'
```

## Props

### SelectorSwatch

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `string` | — | CSS color value for the square fill |
| `active` | `boolean` | `false` | Whether the swatch is selected |
| `focused` | `boolean` | `false` | Whether the swatch has keyboard focus (thicker ring) |
| `unavailable` | `boolean` | `false` | Shows a diagonal strikethrough over the color |
| `label` | `string` | — | Optional text label below the swatch |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"lg"` | Swatch diameter |
| `aria-label` | `string` | — | Accessible name for the color |
| `onClick` | `() => void` | — | Click handler |
| `className` | `string` | — | Additional CSS class |

### SwatchGrid

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `SelectorSwatch` elements |
| `className` | `string` | — | Additional CSS class |

## Visual reference

| State | Ring | Circle border |
|---|---|---|
| Default (inactive) | Transparent | 1px subtle gray |
| Active (selected) | 1px accent blue | 1px subtle gray |
| Active + Focused | 2px accent blue | 1px subtle gray |
| Unavailable | — | 1px subtle gray + diagonal slash |

### Sizes

| Size | Circle diameter | Total with ring |
|---|---|---|
| `xl` | 36px | 44px |
| `lg` | 32px | 40px |
| `md` | 28px | 36px |
| `sm` | 24px | 32px |
| `xs` | 20px | 28px |

## Examples

```tsx
{/* Color swatch grid */}
<SwatchGrid>
  <SelectorSwatch color="#000" active label="Black" onClick={() => setColor("black")} />
  <SelectorSwatch color="#fff" label="White" onClick={() => setColor("white")} />
  <SelectorSwatch color="#031ba1" label="Navy" onClick={() => setColor("navy")} />
  <SelectorSwatch color="#d00000" unavailable label="Red" />
</SwatchGrid>

{/* Small swatches without labels */}
<SwatchGrid>
  <SelectorSwatch color="#000" size="sm" active />
  <SelectorSwatch color="#595959" size="sm" />
  <SelectorSwatch color="#fff" size="sm" />
</SwatchGrid>
```

## Tips

- Always pass a meaningful `aria-label` or `label` for accessibility
- Use `unavailable` for out-of-stock colors — the slash clearly communicates unavailability
- The `active` ring uses `--color-border-accent` (brand blue in Gap 1.0.0)
- The circle border uses `--color-border-subtle` for a clean, light outline
- Use `SwatchGrid` to wrap swatches — it provides flex-wrap layout with proper spacing
- Swatches render as squares, not circles
