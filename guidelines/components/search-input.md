# Search Input

A minimal search bar designed for the global header. Features a bottom-border style, inline clear action, a vertical divider, and a search magnifying-glass icon.

## Usage

```jsx
import { SearchInput } from "@stoovles/gap-kit";

<SearchInput
  placeholder="Search"
  onSubmit={(term) => console.log("Search:", term)}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Controlled value |
| `defaultValue` | `string` | `""` | Initial uncontrolled value |
| `placeholder` | `string` | `"Search"` | Placeholder text |
| `onChange` | `(value: string) => void` | — | Fires on every keystroke |
| `onSubmit` | `(value: string) => void` | — | Fires on Enter or search icon click |
| `onClear` | `() => void` | — | Fires when the Clear button is clicked |

## Visual reference

- **Background:** Semi-transparent light gray (`--search-input-background`)
- **Bottom border:** 1px, shifts to accent blue when focused
- **Caret:** Accent blue (`--search-cursor-color`)
- **Clear action:** 10px helper text + 1px vertical divider + 24×24 search icon
- **Size:** 270×32px default, minimum 228px

## States

| State | Appearance |
|-------|-----------|
| Default (empty) | "Search" placeholder, search icon right |
| Active (empty) | Accent bottom border, dimmed placeholder, blinking caret |
| Active (filled) | Search term + caret, "Clear | 🔍" on right |
| Default (filled) | Search term, "Clear | 🔍" on right |

## Examples

Controlled search:

```jsx
const [term, setTerm] = useState("");

<SearchInput
  value={term}
  onChange={setTerm}
  onSubmit={(t) => navigate(`/search?q=${t}`)}
  onClear={() => setTerm("")}
/>
```

## Tips

- Place the search input inside the Global Header actions area.
- Always provide `onSubmit`; users expect Enter to trigger search.
- The "Clear" button only appears when the field has content.
